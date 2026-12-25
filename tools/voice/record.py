"""用本地模型录旁白。随时可以中断，再跑就从断点接着录。
设了 VOICE_SPEAKER 就用 Qwen3-TTS 自带的说话人（VOICE_STYLE 写语气），否则用 VoxCPM2 照着 VOICE_REF 的声音念。
退出码：0 录了一批，7 让路，8 被 STOP 文件叫停，9 全部录完。"""
import os, sys, time, wave
import numpy as np
from common import *

want = sys.argv[1:]
batch = todo(want, 6)
if not batch:
    sys.exit(9)
if STOP.exists():
    sys.exit(8)
why = busy(6.5, 28)
if why:
    print(time.strftime('%m-%d %H:%M'), '等待：' + why, flush=True)
    sys.exit(7)

import mlx.core as mx
from mlx_audio.tts.utils import load

mx.set_cache_limit(256 << 20)
model = load(os.environ['VOICE_MODEL'])
speaker = os.environ.get('VOICE_SPEAKER')


def low_memory(m, chunk=40, ctx=40):
    """分段解码，内存峰值小一半。一帧 40 毫秒；解码器是因果卷积，带上前文就和整段解码一致。"""
    vae = m.audio_vae
    full, hop = vae.decode, vae.decode_chunk_size

    def decode(z, sr_cond=None):
        out = []
        for i in range(0, z.shape[1], chunk):
            j = max(0, i - ctx)
            y = full(z[:, j:i + chunk], sr_cond)[:, (i - j) * hop:]
            if i + chunk < z.shape[1]:
                y = y[:, :chunk * hop]  # 每次解码尾部会多出几个采样点
            mx.eval(y)
            out.append(y)
            mx.clear_cache()
        return mx.concatenate(out, axis=1)

    vae.decode = decode


if not speaker:
    low_memory(model)


def say(text):
    if speaker:
        return model.generate_custom_voice(text=text, speaker=speaker, language='Chinese', instruct=os.environ.get('VOICE_STYLE'))
    return model.generate(text=text, ref_audio=os.environ['VOICE_REF'], inference_timesteps=20, max_tokens=1400)


st = state()
for p in batch:
    if STOP.exists():
        sys.exit(8)
    why = busy(4.5, 12)
    if why:
        print(time.strftime('%m-%d %H:%M'), '让路：' + why, flush=True)
        sys.exit(7)
    have = takes(p['uid'])
    if len(have) > st.get(p['uid'], {}).get('takes', 0):
        continue  # 录过但还没核对
    seed = 11 + len(have)
    f = TAKES / f"{p['uid']}.s{seed}.wav"
    mx.random.seed(seed)
    t = time.time()
    rs = list(say(p['say']))
    sr = rs[0].sample_rate
    a = np.concatenate([np.array(r.audio, dtype=np.float32).reshape(-1) for r in rs])
    TAKES.mkdir(parents=True, exist_ok=True)
    part = f.with_suffix('.part')
    with wave.open(str(part), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((np.clip(a, -1, 1) * 32767).astype('<i2').tobytes())
    os.replace(part, f)
    mx.clear_cache()
    print(time.strftime('%m-%d %H:%M'), '录好', f.name, f"{len(p['say'])} 字 {len(a) / sr:.1f} 秒，用时 {time.time() - t:.0f} 秒", flush=True)
