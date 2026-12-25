"""把要录的段落写成任务单，交给显卡上的 gpu/record.py
  python jobs.py 输出.json [知识点或专题…]          还没录的段落，各录一遍
  python jobs.py 输出.json --redo                 pick.py 挑出来的段落（redo.json），各再录三遍"""
import json, sys
from common import *

args = [a for a in sys.argv[2:] if a != '--redo']
redo = set(json.loads((TAKES / 'redo.json').read_text())) if '--redo' in sys.argv else None
st = state()
out = []
for p in paragraphs(args):
    have = len(takes(p['uid']))
    if redo is None:
        if have or st.get(p['uid'], {}).get('ok'):
            continue
        seeds = [11]
    else:
        if p['uid'] not in redo:
            continue
        seeds = range(11 + have, 14 + have)
    out += [dict(out=f"out/math/{p['uid']}.s{n}", text=p['say'], seed=n, prompt='以下是普通话的数学讲解。') for n in seeds]
Path(sys.argv[1]).write_text(json.dumps(out, ensure_ascii=False, indent=0))
print(len(out), '段', sum(len(j['text']) for j in out), '字')
