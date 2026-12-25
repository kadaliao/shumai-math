"""显卡录完以后用：每段从几遍里挑最好的一遍，再列出仍不理想、值得多录几遍的段落。
  python pick.py [知识点或专题…]
看三样：念错没有（听写比对）、音高离平时差几个半音、语速。结果写进 state.json，要补录的写进 redo.json。"""
import json, os, sys, wave
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from check import listen
from common import *


def pitch(f):
    """一段录音的音高中位数（赫兹）"""
    w = wave.open(str(f))
    sr = w.getframerate()
    a = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float32) / 32768
    n, hop = int(0.043 * sr), int(0.02 * sr)
    win, out = np.hanning(n), []
    for i in range(0, len(a) - n, hop):
        x = a[i:i + n] * win
        if np.sqrt((x**2).mean()) < 0.015:
            continue
        c = np.fft.irfft(np.abs(np.fft.rfft(x, 2 * n))**2)[:n]
        lo, hi = sr // 520, sr // 110
        k = lo + int(np.argmax(c[lo:hi]))
        if c[k] > 0.45 * c[0]:
            out.append(sr / k)
    return float(np.median(out)) if out else 0.0


def cost(r, st):
    rate = r['rate']
    return 100 * (r['err'] > 0.08) + 100 * r['err'] + 20 * r['sil'] + 3 * max(0, abs(st) - 2) + 6 * max(0, 2.9 - rate) + 6 * max(0, rate - 5.8)


st = state()
P = paragraphs(sys.argv[1:])
todo = [p for p in P if len(takes(p['uid'])) > st.get(p['uid'], {}).get('takes', 0)]
with ThreadPoolExecutor(6) as ex:
    got = list(ex.map(lambda p: [(listen(f, p)[2], pitch(f)) for f in takes(p['uid'])], todo))
MED = float(os.environ.get('VOICE_F0') or np.median([h for g in got for _, h in g if h] or [1]))
redo = []
for p, g in zip(todo, got):
    score = lambda x: 12 * np.log2(x[1] / MED) if x[1] else 99
    r, h = best = min(g, key=lambda x: cost(x[0], score(x)))
    s, short = score(best), len(p['say']) < 40
    good = r['err'] <= 0.08 and r['sil'] == 0 and (2 if short else 2.5) <= r['rate'] <= 6.5
    st[p['uid']] = dict(r, ok=bool(good), takes=len(g), pitch=round(float(s), 1))
    if not good or abs(s) > 3.5 or r['rate'] < (2.4 if short else 2.9) or r['err'] > 0.03:
        redo.append(p['uid'])
        print('还行' if good else '不行', r['wav'], f"音高{s:+.1f} 语速{r['rate']} 差异{r['err'] * 100:.0f}%", ' '.join(r['diff'][:6]))
save(st)
(TAKES / 'redo.json').write_text(json.dumps(redo, ensure_ascii=False))
print(f"听了 {len(todo)} 段，音高中位 {MED:.0f}Hz；值得补录 {len(redo)} 段；还没录 {sum(not takes(p['uid']) for p in P)} 段；没通过 {sum(not st.get(p['uid'], {}).get('ok') for p in P)} 段")
