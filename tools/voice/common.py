"""录音和核对共用的部分：段落清单、状态文件、让路规则。"""
import json, os, re, shutil, subprocess
from pathlib import Path
from say import speak

ROOT = Path(__file__).resolve().parents[2]
TAKES = Path(os.environ.get('VOICE_TAKES') or ROOT / 'media' / 'takes')  # 换音色时换一个文件夹，旧录音还在
STATE = TAKES / 'state.json'
STOP = TAKES / 'STOP'
MAX = 4  # 一段最多录几遍


def paragraphs(want=()):
    """全部旁白段落，按学习顺序"""
    out = json.loads(subprocess.run(['node', str(ROOT / 'tools/voice/script.mjs'), *want], capture_output=True, text=True, check=True).stdout)
    for p in out:
        p['say'], p['src'] = speak(p['read'])
        p['uid'] = f"{p['id']}.{p['h']}"
    return out


def state():
    return json.loads(STATE.read_text()) if STATE.exists() else {}


def save(s):
    TAKES.mkdir(parents=True, exist_ok=True)
    t = STATE.with_suffix('.tmp')
    t.write_text(json.dumps(s, ensure_ascii=False, indent=0))
    os.replace(t, STATE)


def takes(uid):
    return sorted(TAKES.glob(f'{uid}.s*.wav'), key=lambda f: int(re.search(r'\.s(\d+)\.wav$', f.name)[1]))


def todo(want, videos):
    """还没录好的段落，只取前 videos 支视频"""
    st = state()
    left = [p for p in paragraphs(want) if not st.get(p['uid'], {}).get('ok') and st.get(p['uid'], {}).get('takes', 0) < MAX]
    ids = list(dict.fromkeys(p['id'] for p in left))[:videos]
    return [p for p in left if p['id'] in ids]


def busy(disk, mem):
    """磁盘、内存吃紧，或者这台机器上另有录音在跑，就先让路。返回原因，空串表示可以跑"""
    other = os.environ.get('VOICE_YIELD_TO', '')
    if other and subprocess.run(['pgrep', '-f', other], capture_output=True).returncode == 0:
        return '另一个录音任务还没结束'
    free = shutil.disk_usage('/System/Volumes/Data').free / 1e9
    ram = int(subprocess.run(['memory_pressure', '-Q'], capture_output=True, text=True).stdout.split()[-1].rstrip('%'))
    return f'启动盘剩 {free:.1f}GB，内存空闲 {ram}%' if free < disk or ram < mem else ''
