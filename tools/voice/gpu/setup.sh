#!/bin/bash
# 显卡机器上跑一次：装环境、下模型
set -eo pipefail; cd "$(dirname "$0")"
export PIP_INDEX_URL=${PIP_INDEX_URL:-https://pypi.tuna.tsinghua.edu.cn/simple}
python3 -m venv dl && dl/bin/pip install -q modelscope
dl/bin/python - <<'P' &
from modelscope import snapshot_download
snapshot_download('Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice', local_dir='tts')
snapshot_download('iic/Whisper-large-v3-turbo', local_dir='whisper')
P
models=$!
conda create -y -q -p "$PWD/env" --override-channels -c https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge python=3.12 ffmpeg sox
echo 'export PATH="'"$PWD"'/env/bin:$PATH"' > env.sh; . ./env.sh
pip install -q qwen-tts openai-whisper
wait $models; ls tts whisper
python -c 'import torch, qwen_tts, whisper; assert torch.cuda.is_available(); print(torch.__version__, torch.cuda.get_device_name(0))'
echo 装好了
