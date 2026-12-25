"""给 qwen-tts 提速，算法和采样参数不变：
1 不保存每帧所有层的中间结果  2 主模型用预先分配的缓存  3 每帧 15 步的小模型换成编译好的紧凑循环"""
import functools, torch, torch.nn.functional as F

from transformers import StaticCache
class Fixed(StaticCache):
    is_compileable = False   # 不让 generate 提前把遮罩展开成四维，模型自己会处理

def patch(tts, B):
    talker = tts.model.talker; cp = talker.code_predictor; cm = cp.model; dev = next(cp.parameters()).device; dt = next(cp.parameters()).dtype
    # 1
    fwd = talker.forward
    @functools.wraps(fwd)
    def forward(*a, **k):
        k['output_hidden_states'] = False; r = fwd(*a, **k); r.hidden_states = ((r.past_hidden,), r.hidden_states[1]); return r
    talker.forward = forward
    # 2
    gen = talker.generate
    @functools.wraps(gen)
    def generate(*a, inputs_embeds, max_new_tokens, **k):
        c = Fixed(config=talker.model.config, max_cache_len=inputs_embeds.shape[1] + max_new_tokens + 1)
        return gen(*a, inputs_embeds=inputs_embeds, max_new_tokens=max_new_tokens, past_key_values=c, **k)
    talker.generate = generate
    # 3
    N = talker.config.num_code_groups - 1; L = N + 1; layers = list(cm.layers); at = layers[0].self_attn; H, D = cp.config.num_key_value_heads, at.head_dim
    emb = torch.stack([e.weight for e in cm.codec_embedding]).detach(); head = torch.stack([h.weight for h in cp.lm_head]).detach()
    cos, sin = cm.rotary_emb(torch.zeros(1, 1, 1, dtype=dt, device=dev), torch.arange(L, device=dev)[None]); cos, sin = cos[0].clone(), sin[0].clone()
    causal = torch.ones(L, L, dtype=torch.bool, device=dev).tril()
    def rot(x, c, s): a, b = x.chunk(2, -1); return x * c + torch.cat((-b, a), -1) * s
    def run(x, p0, p1, K, V):
        x = cp.small_to_mtp_projection(x); q1 = p1 - p0; c, s = cos[p0:p1], sin[p0:p1]
        for i, l in enumerate(layers):
            y = l.input_layernorm(x); t = l.self_attn; q = t.q_norm(t.q_proj(y).view(B, q1, -1, D)).transpose(1, 2); k = t.k_norm(t.k_proj(y).view(B, q1, H, D)).transpose(1, 2); v = t.v_proj(y).view(B, q1, H, D).transpose(1, 2)
            q, k = rot(q, c, s), rot(k, c, s); K[i] = k if K[i] is None else torch.cat((K[i], k), 2); V[i] = v if V[i] is None else torch.cat((V[i], v), 2); g = q.shape[1] // H
            o = F.scaled_dot_product_attention(q, K[i].repeat_interleave(g, 1), V[i].repeat_interleave(g, 1), attn_mask=causal[p0:p1, :p1][None, None])
            x = x + t.o_proj(o.transpose(1, 2).reshape(B, q1, -1)); x = x + l.mlp(l.post_attention_layernorm(x))
        return cm.norm(x)[:, -1]
    def loop(x, noise, temp):
        K, V, out = [None] * len(layers), [None] * len(layers), []
        h = run(x, 0, 2, K, V)
        for n in range(N):
            z = F.linear(h, head[n]).float() / temp; top, idx = z.topk(50, -1)
            tok = idx.gather(-1, (top + noise[n]).argmax(-1, keepdim=True)); out.append(tok)   # 加 Gumbel 噪声取最大，等价于按概率抽样
            if n < N - 1: h = run(F.embedding(tok, emb[n]), n + 2, n + 3, K, V)
        return torch.cat(out, -1)
    fast = torch.compile(loop, dynamic=False)
    class R: pass
    def predict(inputs_embeds, temperature=0.9, top_k=50, top_p=1.0, do_sample=True, **_):
        assert top_k == 50 and top_p == 1.0 and do_sample
        b = inputs_embeds.shape[0]; x = F.pad(inputs_embeds, (0, 0, 0, 0, 0, B - b)); u = torch.rand(N, B, 50, device=dev).clamp_(1e-9, 1 - 1e-7)
        r = R(); r.sequences = fast(x, -torch.log(-torch.log(u)), float(temperature))[:b].clone(); return r
    cp.generate = predict
