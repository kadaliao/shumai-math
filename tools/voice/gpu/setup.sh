#!/bin/bash
# 在租来的显卡机器上跑一次：装环境、下模型。要求 Linux + CUDA，Python 3.10–3.12。
#   bash setup.sh          用 nano-vllm（快，要编译 flash-attn）
#   bash setup.sh torch    编译不过时用官方 PyTorch 版（慢几倍）
set -eo pipefail
cd "$(dirname "$0")"
PY=${PY:-python3}
[ -d env ] || $PY -m venv --system-site-packages env   # 镜像自带的 torch 直接用
. env/bin/activate
export PIP_INDEX_URL=${PIP_INDEX_URL:-https://pypi.tuna.tsinghua.edu.cn/simple}
python -c 'import sys, torch; print("python", sys.version.split()[0], "torch", torch.__version__, "cuda", torch.version.cuda, torch.cuda.get_device_name(0))'
pip install -q -U pip setuptools wheel ninja packaging psutil modelscope openai-whisper soundfile
# 模型和听写用的 Whisper 从 ModelScope 下，和装包同时进行
python - <<'P' &
from modelscope import snapshot_download
snapshot_download('OpenBMB/VoxCPM2', local_dir='VoxCPM2')
snapshot_download('iic/Whisper-large-v3-turbo', local_dir='whisper')
P
dl=$!
if [ "$1" = torch ]; then
  pip install -q voxcpm
else
  # 只编译 40 系用得到的那一份内核，省掉大半时间
  FLASH_ATTN_CUDA_ARCHS=80 MAX_JOBS=$(nproc) pip install -q flash-attn --no-build-isolation
  pip install -q nano-vllm-voxcpm
fi
wait $dl
ls VoxCPM2/*.safetensors VoxCPM2/config.json whisper/*.pt
echo 装好了
