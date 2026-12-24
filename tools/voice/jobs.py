"""把还没录好的段落写成任务单，交给显卡上的 gpu/record.py：python jobs.py 输出.json [知识点或专题…]"""
import json, sys
from common import *

st = state()
out = []
for p in paragraphs(sys.argv[2:]):
    have = len(takes(p['uid']))
    if st.get(p['uid'], {}).get('ok') or have > st.get(p['uid'], {}).get('takes', 0):
        continue
    out.append(dict(out=f"out/math/{p['uid']}.s{11 + have}", text=p['say'], seed=11 + have, prompt='以下是普通话的数学讲解。'))
Path(sys.argv[1]).write_text(json.dumps(out, ensure_ascii=False, indent=0))
print(len(out), '段', sum(len(j['text']) for j in out), '字')
