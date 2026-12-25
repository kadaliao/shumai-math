"""在显卡上批量录旁白。随时可以中断，再跑就接着录。
  python record.py jobs.json [--batch 192] [--budget 200000] [--part 0/2]
jobs.json：[{"out": "存到哪里，不带后缀", "text": "要念的文字", "seed": 11, "prompt": "给听写的提示"}]
长度相近的放在同一批，种子按批设。budget 是一批的“段数 × 最长帧数”上限，24 GB 显存用默认值，小一些的就调低。"""
import argparse, json, os, time, wave
from pathlib import Path
import numpy as np
import torch
from qwen_tts import Qwen3TTSModel
import fast

SPEAKER = os.environ.get('VOICE_SPEAKER', 'serena')
STYLE = os.environ.get('VOICE_STYLE', '像一位很会讲课的老师，亲切自然，有起伏，讲到关键处稍微加重')
a = argparse.ArgumentParser()
a.add_argument('jobs')
a.add_argument('--batch', type=int, default=192)
a.add_argument('--budget', type=int, default=200000)
a.add_argument('--part', default='0/1', help='第几份/共几份，开几个进程分着录')
a = a.parse_args()
k, n = map(int, a.part.split('/'))
jobs = [j for j in json.load(open(a.jobs)) if not Path(j['out'] + '.wav').exists()]
jobs.sort(key=lambda j: (j['seed'], -len(j['text'])))


def cap(j):
    """最多生成多少帧：每秒 12.5 帧，按最慢 2.6 字/秒算，防止停不下来"""
    return int(len(j['text']) * 12.5 / 2.6) + 50


batches, cur = [], []
for j in jobs:
    if cur and (cur[0]['seed'] != j['seed'] or len(cur) >= a.batch or (len(cur) + 1) * (cap(cur[0]) + 300) > a.budget):
        batches.append(cur)
        cur = []
    cur.append(j)
batches = (batches + [cur] if cur else batches)[k::n]

m = Qwen3TTSModel.from_pretrained(str(Path(__file__).parent / 'tts'), device_map='cuda:0', dtype=torch.bfloat16, attn_implementation='sdpa')
fast.patch(m, a.batch)
decode_all = m.model.speech_tokenizer.decode


def decode(xs):
    """一次只还原 8 段声音，省显存"""
    out = []
    for i in range(0, len(xs), 8):
        w, sr = decode_all(xs[i:i + 8])
        out += w
    return out, sr


m.model.speech_tokenizer.decode = decode
total, done, sec, t0 = sum(map(len, batches)), 0, 0.0, time.time()
print('要录', total, flush=True)


def save(j, x, sr):
    f = Path(j['out'] + '.wav')
    f.parent.mkdir(parents=True, exist_ok=True)
    part = f.with_suffix('.part')
    with wave.open(str(part), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    os.replace(part, f)


def go(b):
    global done, sec
    torch.manual_seed(b[0]['seed'] * 1000 + len(b[0]['text']))
    r = None
    try:
        r = m.generate_custom_voice(text=[j['text'] for j in b], language=['Chinese'] * len(b), speaker=[SPEAKER] * len(b), instruct=[STYLE] * len(b), max_new_tokens=max(map(cap, b)))
    except torch.cuda.OutOfMemoryError:
        if len(b) == 1:
            raise
    if r is None:  # 出了 except 再重试，显存才放得掉
        torch.cuda.empty_cache()
        h = len(b) // 2
        print('显存不够，减半', h, flush=True)
        go(b[:h])
        go(b[h:])
        return
    xs, sr = r
    for j, x in zip(b, xs):
        x = np.asarray(x, dtype=np.float32).reshape(-1)
        save(j, x, sr)
        sec += len(x) / sr
        done += 1
    del xs, r
    torch.cuda.empty_cache()
    s = time.time() - t0
    print(f'{done}/{total}，声音 {sec / 60:.1f} 分钟，用时 {s / 60:.1f} 分钟，{sec / s:.0f} 倍速', flush=True)


for b in batches:
    go(b)
print('录完了', flush=True)
