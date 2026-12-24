"""在显卡上把录音听写一遍，结果存在录音旁边的 .json，拿回本机给 check.py 用。
和 record.py 同时跑：录好一段听一段，全部听完就退出。可以开几个进程分着听：--part 0/3"""
import argparse, json, os, time
from pathlib import Path
import whisper

a = argparse.ArgumentParser()
a.add_argument('jobs')
a.add_argument('--part', default='0/1')
a = a.parse_args()
k, n = map(int, a.part.split('/'))
pt = next((Path(__file__).parent / 'whisper').glob('*.pt'))
model = whisper.load_model(str(pt), device='cuda')
left = {j['out']: j for j in json.load(open(a.jobs))[k::n] if not Path(j['out'] + '.json').exists()}
print(f'要听 {len(left)} 段', flush=True)
quiet = time.time()
while left:
    ready = [o for o in left if Path(o + '.wav').exists()]
    if not ready:
        if time.time() - quiet > 1800:
            raise SystemExit(f'半小时没有新录音了，还剩 {len(left)} 段没听')
        time.sleep(3)
        continue
    for o in ready:
        # 参数和本机的 check.py 一样
        r = model.transcribe(o + '.wav', language='zh', initial_prompt=left[o]['prompt'], condition_on_previous_text=False, word_timestamps=True)
        words = [{'word': w['word'], 'start': round(float(w['start']), 2), 'end': round(float(w['end']), 2)} for s in r['segments'] for w in s.get('words', [])]
        Path(o + '.tmp').write_text(json.dumps({'text': r['text'], 'words': words}, ensure_ascii=False))
        os.replace(o + '.tmp', o + '.json')
        del left[o]
        quiet = time.time()
print('听完了', flush=True)
