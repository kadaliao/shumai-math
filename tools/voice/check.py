"""用本地 Whisper 把录音听一遍：按拼音和原文比对，查漏读、读错、语速和长停顿；通过的顺便算出每个字的时刻。"""
import difflib, os, re, subprocess, sys, wave
from common import *

HAN = re.compile('[\u4e00-\u9fff]')


GREEK = {'omega': 'ω', 'alpha': 'α', 'beta': 'β', 'gamma': 'γ', 'delta': 'δ', 'theta': 'θ', 'lambda': 'λ', 'sigma': 'σ', 'phi': 'φ', 'fay': 'φ'}


def greek(words):
    """听写有时把“欧米伽”写成 Omega，还拆成几块。拼回去换成符号再比对"""
    out, i = [], 0
    while i < len(words):
        for n in range(4, 0, -1):
            g = words[i:i + n]
            name = re.sub(r'\W', '', ''.join(w['word'] for w in g)).lower()
            if len(g) == n and name in GREEK:
                out.append(dict(word=GREEK[name], start=g[0]['start'], end=g[-1]['end']))
                i += n
                break
        else:
            out.append(words[i])
            i += 1
    return out


def whole(words):
    """听写常把一个数拆开：“39”“8”、“80”“%”。拼回去再换成汉字，不然会当成念错"""
    out = []
    for w in words:
        a, b = out[-1]['word'].rstrip() if out else '', w['word']
        if re.search(r'[\d./]$', a) and re.match(r'[\d./%]', b) and len(b.strip()) == len(b):
            out[-1] = dict(word=a + b, start=out[-1]['start'], end=w['end'])
        else:
            out.append(dict(word=b, start=w['start'], end=w['end']))
    return out


def hear(f):
    """听写 → 一个个带时刻的词。显卡上录的已经在那边听写过，结果就在录音旁边"""
    done = f.with_suffix('.json')
    if done.exists():
        return whole(greek(json.loads(done.read_text())['words']))
    import mlx_whisper
    r = mlx_whisper.transcribe(str(f), path_or_hf_repo=os.environ['WHISPER_MODEL'], language='zh', initial_prompt='以下是普通话的数学讲解。', condition_on_previous_text=False, word_timestamps=True)
    return whole(greek([x for seg in r['segments'] for x in seg.get('words', [])]))


def pinyin(chars):
    """一串汉字 → 每个字的无声调拼音"""
    if not chars:
        return []
    return subprocess.run([os.environ['VOICE_PINYIN']], input=''.join(chars) + '\n', capture_output=True, text=True).stdout.split()


def units(text, at=None):
    """汉字一个一个，字母一个一个；返回 (用来比对的串, 位置)"""
    keep = [(c, i) for i, c in enumerate(text) if HAN.match(c) or re.match('[A-Za-z]', c)]
    han = iter(pinyin([c for c, _ in keep if HAN.match(c)]))
    return [next(han) if HAN.match(c) else c.lower() for c, _ in keep], [i if at is None else at[i] for _, i in keep]


def listen(f, p):
    w = wave.open(str(f))
    dur = w.getnframes() / w.getframerate()
    # 每个听到的字的开始时刻
    text, when = '', []
    for x in hear(f):
        said, src = speak(x['word'])
        n = max(1, len(said))
        text += said
        when += [x['start'] + (x['end'] - x['start']) * k / n for k in range(len(said))]
    A, pos = units(p['say'], p['src'])
    B, sec = units(text, when)
    m = difflib.SequenceMatcher(None, A, B, autojunk=False)
    ops = [o for o in m.get_opcodes() if o[0] != 'equal']
    err = 1 - m.ratio()
    lost = max([o[2] - o[1] for o in ops if o[0] == 'delete'] + [0])
    rate = len(A) / dur
    sil = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(f), '-af', 'silencedetect=n=-45dB:d=1.6', '-f', 'null', '-'], capture_output=True, text=True).stderr.count('silence_start')
    low = 2.2 if len(A) < 40 else 2.8
    bad = int(err > 0.08) + int(not low <= rate <= 6) + int(sil > 0) + int(lost >= 4)
    # 对齐点：连续对上两个字以上的地方，大约每 4 个字留一个，时刻只能往后走
    pts, last_k, last_s = [], -9, 0.0
    for i, j, n in m.get_matching_blocks():
        if n < 2:
            continue
        for q in range(n):
            k, s = pos[i + q], sec[j + q]
            if k - last_k >= 4 and s > last_s + 0.05 and s < dur - 0.05:
                pts.append([k, round(s, 2)])
                last_k, last_s = k, s
    diff = [f"{''.join(A[a:b]) or '∅'}→{''.join(B[c:d]) or '∅'}" for _, a, b, c, d in ops]
    return bad, err, dict(ok=bad == 0, wav=f.name, d=round(dur, 3), a=pts, rate=round(rate, 2), err=round(err, 3), sil=sil, diff=diff[:12])


if __name__ == '__main__':
    st = state()
    for p in paragraphs(sys.argv[1:]):
        files = takes(p['uid'])
        old = st.get(p['uid'], {})
        if old.get('ok') or len(files) <= old.get('takes', 0):
            continue
        best = min((listen(f, p) for f in files), key=lambda r: (r[0], r[1] + abs(r[2]['rate'] - 4.5) * 0.02))[2]
        st[p['uid']] = dict(best, takes=len(files))
        save(st)
        print('通过' if best['ok'] else '重录', best['wav'], f"{best['rate']} 字/秒，差异 {best['err'] * 100:.0f}%", ' '.join(best['diff']), flush=True)
