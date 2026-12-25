#!/bin/bash
# 批量录旁白：录一批、听一批、不过关的重录，直到全部录完。随时可以停，再跑就接着录。
#   tools/voice/run.sh [知识点或专题…]
# 暂停：在录音文件夹里放一个名叫 STOP 的空文件　　继续：删掉它再运行
# 本机的模型和环境写在 media/voice.env（不进 git）：
#   VOICE_PY  VOICE_MODEL                   录音用的 Python、模型目录
#   VOICE_SPEAKER  VOICE_STYLE              Qwen3-TTS：说话人和语气
#   VOICE_REF                               VoxCPM2：参考声音（没设 VOICE_SPEAKER 时用）
#   VOICE_TAKES                             可选：录音放哪里，默认 media/takes；换音色时换一个
#   WHISPER_PY  WHISPER_MODEL  VOICE_PINYIN 核对用的 Python、模型目录、拼音小工具
#   VOICE_YIELD_TO                          可选：这个名字的进程在跑时先让路
set -a; cd "$(dirname "$0")/../.."; . media/voice.env; set +a
export HF_HUB_OFFLINE=1 PYTHONDONTWRITEBYTECODE=1
fail=0
while :; do
  nice "$VOICE_PY" tools/voice/record.py "$@" 2>&1 | grep --line-buffered -E '录好|等待|让路|Error|Traceback'; c=${PIPESTATUS[0]}
  case $c in
    9) break ;;
    8) echo '已暂停'; exit 0 ;;
    7) sleep 240; continue ;;
    0) fail=0 ;;
    *) fail=$((fail + 1)); echo "录音出错 $c（第 $fail 次）"; [ $fail -ge 5 ] && exit 1; sleep 20; continue ;;
  esac
  nice "$WHISPER_PY" tools/voice/check.py "$@" 2>&1 | grep --line-buffered -E '^通过|^重录|Error|Traceback'
  [ "${PIPESTATUS[0]}" = 0 ] || { fail=$((fail + 1)); [ $fail -ge 5 ] && exit 1; }
done
echo '录完了'
node tools/voice/pack.mjs "$@"
