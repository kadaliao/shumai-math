#!/bin/bash
# 在租来的显卡机器上跑一次：装环境、下模型。要求 Linux、NVIDIA 显卡、conda、git 和 gcc，大约 5 分钟。
# 装好后用 env.sh 里的 PATH 运行：. ./env.sh && python record.py …
set -eo pipefail
cd "$(dirname "$0")"
FORGE=${FORGE:-https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge}
export PIP_INDEX_URL=${PIP_INDEX_URL:-https://pypi.tuna.tsinghua.edu.cn/simple}
# 模型从 ModelScope 下，和装包同时进行
python3 -m venv dl && dl/bin/pip install -q modelscope
dl/bin/python - <<'P' &
from modelscope import snapshot_download
snapshot_download('OpenBMB/VoxCPM2', local_dir='VoxCPM2')
snapshot_download('iic/Whisper-large-v3-turbo', local_dir='whisper')
P
models=$!
# conda-forge 有编译好的 flash-attn，不用自己编译
CONDA_OVERRIDE_CUDA=${CUDA:-12.8} conda create -y -q -p "$PWD/env" --override-channels -c "$FORGE" python=3.12 'pytorch=*=cuda*' flash-attn torchaudio torchcodec 'transformers>=4.51' triton librosa pysoundfile pydantic tqdm numpy ffmpeg
echo 'export PATH="'"$PWD"'/env/bin:$PATH"' > env.sh
. ./env.sh
pip install -q xxhash openai-whisper
pip install -q --no-deps nano-vllm-voxcpm
# conda 的 triton 不带 cuda.h 和 ptxas，换成 PyPI 上同版本的完整包
v=$(python -c 'import importlib.metadata as m; print(m.version("triton"))')
pip install -q --no-deps --force-reinstall "triton==$v"
wait $models
ls VoxCPM2/*.safetensors VoxCPM2/config.json whisper/*.pt
python -c 'import torch, flash_attn, nanovllm_voxcpm, whisper; assert torch.cuda.is_available(); print("torch", torch.__version__, torch.cuda.get_device_name(0))'
echo 装好了
