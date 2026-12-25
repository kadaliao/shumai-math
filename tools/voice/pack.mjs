#!/usr/bin/env node
// 把核对过的录音按时间轴拼成一支视频一个 m4a，并写好 videos/<专题>/<知识点>.voice.json。
//   node tools/voice/pack.mjs [知识点或专题…] [--best]
// --best：没通过核对的也用最好的一遍
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { listVideos, audioFile } from '../lib/videos.mjs';
import { KIT } from '../../web/js/video/engine.js';
import { planVideo } from '../../web/js/video/plan.js';
import { paragraphs } from './script.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// 单独运行时也按 media/voice.env 找录音，不然会拿到上一个音色的
const env = path.join(ROOT, 'media', 'voice.env');
const TAKES = process.env.VOICE_TAKES || (fs.existsSync(env) && fs.readFileSync(env, 'utf8').match(/^VOICE_TAKES=(.+)$/m)?.[1]) || path.join(ROOT, 'media', 'takes');
const args = process.argv.slice(2);
const best = args.includes('--best');
const want = args.filter((a) => !a.startsWith('--'));
const state = JSON.parse(fs.readFileSync(path.join(TAKES, 'state.json'), 'utf8'));

function readWav(file) {
  const b = fs.readFileSync(file);
  let p = 12;
  let rate = 0;
  while (p + 8 <= b.length) {
    const id = b.toString('ascii', p, p + 4);
    const n = b.readUInt32LE(p + 4);
    if (id === 'fmt ') rate = b.readUInt32LE(p + 12);
    if (id === 'data') return { rate, pcm: new Int16Array(b.buffer.slice(b.byteOffset + p + 8, b.byteOffset + p + 8 + Math.min(n, b.length - p - 8))) };
    p += 8 + n + (n % 2);
  }
  throw new Error(`读不了 ${file}`);
}

let done = 0;
let skip = 0;
let missing = 0;
for (const v of listVideos(ROOT)) {
  if (want.length && !want.includes(v.id) && !want.includes(v.domain)) continue;
  const ps = await paragraphs(v);
  const rec = ps.map((p) => state[`${v.id}.${p.h}`]);
  if (!rec.every((r) => r && (r.ok || best))) {
    missing++;
    continue;
  }
  const paras = rec.map((r, i) => ({ h: ps[i].h, n: ps[i].read.length, d: r.d, a: r.a }));
  const def = (await import(pathToFileURL(v.file).href)).default(KIT);
  const tl = planVideo(def, { paras }, '#4cc4ff');
  const starts = tl.paras.map((p) => +p.start.toFixed(3));
  const key = createHash('sha1').update(JSON.stringify([paras, starts, rec.map((r) => r.wav)])).digest('hex').slice(0, 8);
  const old = fs.existsSync(v.voiceFile) ? JSON.parse(fs.readFileSync(v.voiceFile, 'utf8')) : null;
  const audio = audioFile(ROOT, v.id, key);
  if (old?.v === key && fs.existsSync(audio)) {
    skip++;
    continue;
  }
  const wavs = rec.map((r) => readWav(path.join(TAKES, r.wav)));
  const rate = wavs[0].rate;
  const buf = new Int16Array(Math.ceil(tl.total * rate));
  wavs.forEach((w, i) => {
    if (w.rate !== rate) throw new Error(`${v.id} 各段采样率不一致`);
    const at = Math.round(starts[i] * rate);
    const fade = Math.round(rate * 0.008);
    for (let k = 0; k < w.pcm.length && at + k < buf.length; k++) buf[at + k] = w.pcm[k] * Math.min(1, k / fade, (w.pcm.length - 1 - k) / fade);
  });
  fs.mkdirSync(path.dirname(audio), { recursive: true });
  const raw = `${audio}.pcm`;
  const part = `${audio}.part.m4a`;
  fs.writeFileSync(raw, Buffer.from(buf.buffer));
  const input = ['-hide_banner', '-f', 's16le', '-ar', String(rate), '-ac', '1', '-i', raw];
  // 响度统一到 -18 LUFS：先量一遍，再线性调整
  const m = spawnSync('ffmpeg', [...input, '-af', 'loudnorm=I=-18:TP=-2:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const q = JSON.parse(m.slice(m.lastIndexOf('{'), m.lastIndexOf('}') + 1));
  const af = `loudnorm=I=-18:TP=-2:linear=true:measured_I=${q.input_i}:measured_TP=${q.input_tp}:measured_LRA=${q.input_lra}:measured_thresh=${q.input_thresh}`;
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...input.slice(1), '-af', af, '-ar', String(Math.min(rate, 32000)), '-ac', '1', '-c:a', 'aac_at', '-b:a', '56k', '-map_metadata', '-1', '-movflags', '+faststart', part]);
  fs.renameSync(part, audio);
  if (old && old.v !== key) fs.rmSync(audioFile(ROOT, v.id, old.v), { force: true });
  fs.rmSync(raw);
  fs.writeFileSync(v.voiceFile, JSON.stringify({ v: key, starts, paras }) + '\n');
  done++;
  console.log(`${v.id}  ${tl.total.toFixed(0)} 秒  ${(fs.statSync(audio).size / 1024).toFixed(0)} KB`);
}
console.log(`打包 ${done} 支，已是最新 ${skip} 支，还缺录音 ${missing} 支`);
