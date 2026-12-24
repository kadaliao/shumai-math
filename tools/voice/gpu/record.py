"""在显卡上批量录旁白。随时可以中断，再跑就接着录。
  python record.py jobs.json ref.wav [--engine nano|torch] [--at 16] [--part 0/3]
jobs.json：[{"out": "存到哪里，不带后缀", "text": "要念的文字", "seed": 11, "prompt": "给听写的提示"}]
模型、参考声音、步数都和本机的 record.py 一样，只是算得快。"""
import argparse, asyncio, json, os, time, wave
from pathlib import Path
import numpy as np

STEPS, CFG = 20, 2.0
MODEL = str(Path(__file__).parent / 'VoxCPM2')

a = argparse.ArgumentParser()
a.add_argument('jobs')
a.add_argument('ref')
a.add_argument('--engine', default='nano', choices=['nano', 'torch'])
a.add_argument('--at', type=int, default=16, help='同时录几段（nano）')
a.add_argument('--part', default='0/1', help='第几份/共几份，torch 版开几个进程分着录')
a.add_argument('--mem', type=float, default=0.6, help='nano 占用的显存比例，留一些给听写')
a = a.parse_args()
k, n = map(int, a.part.split('/'))
wav = lambda j: Path(j['out'] + '.wav')
jobs = [j for j in json.load(open(a.jobs))[k::n] if not wav(j).exists()]
jobs.sort(key=lambda j: -len(j['text']))  # 长的先录，收尾时不会只剩一段在跑
total, done, t0 = len(jobs), [0, 0.0], time.time()


def save(j, x, sr):
    f = wav(j)
    f.parent.mkdir(parents=True, exist_ok=True)
    part = f.with_suffix('.part')
    with wave.open(str(part), 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    os.replace(part, f)
    done[0] += 1
    done[1] += len(x) / sr
    if done[0] % 25 == 0 or done[0] == total:
        s = time.time() - t0
        print(f'{done[0]}/{total}，声音 {done[1] / 60:.1f} 分钟，用时 {s / 60:.1f} 分钟，{done[1] / s:.0f} 倍速', flush=True)


def ref_wav(sr=16000, block=2560):
    """参考声音，末尾补静音凑满整块。引擎自己会补在开头，那样录出来比本机慢一成多"""
    import io
    import librosa
    import soundfile
    x, _ = librosa.load(a.ref, sr=sr)
    x = np.concatenate([x, np.zeros(-len(x) % block, dtype=np.float32)])
    f = io.BytesIO()
    soundfile.write(f, x, sr, format='WAV', subtype='PCM_16')
    return f.getvalue()


async def nano():
    from nanovllm_voxcpm import VoxCPM
    pool = VoxCPM.from_pretrained(MODEL, inference_timesteps=STEPS, max_num_batched_tokens=8192, max_num_seqs=a.at, gpu_memory_utilization=a.mem, devices=[0])
    await pool.wait_for_ready()
    info = await pool.get_model_info()
    sr = int(info['sample_rate'] if isinstance(info, dict) else info.sample_rate)
    ref = await pool.encode_latents(ref_wav(), 'wav')
    gate = asyncio.Semaphore(a.at)

    async def one(j):
        async with gate:
            x = [c async for c in pool.generate(target_text=j['text'], ref_audio_latents=ref, cfg_value=CFG, max_generate_length=1400, seed=j['seed'])]
        save(j, np.concatenate([np.asarray(c, dtype=np.float32).reshape(-1) for c in x]), sr)

    bad = [r for r in await asyncio.gather(*map(one, jobs), return_exceptions=True) if isinstance(r, BaseException)]
    await pool.stop()
    if bad:
        raise SystemExit(f'{len(bad)} 段没录成，再跑一次会补上。第一个错误：{bad[0]!r}')


def plain():
    import torch
    from voxcpm import VoxCPM
    m = VoxCPM.from_pretrained(MODEL, load_denoiser=False)
    for j in jobs:
        torch.manual_seed(j['seed'])
        save(j, np.asarray(m.generate(text=j['text'], reference_wav_path=a.ref, cfg_value=CFG, inference_timesteps=STEPS), dtype=np.float32).reshape(-1), m.tts_model.sample_rate)


if __name__ == '__main__':
    print(f'要录 {total} 段', flush=True)
    if total:
        asyncio.run(nano()) if a.engine == 'nano' else plain()
    print('录完了', flush=True)
