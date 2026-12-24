#!/usr/bin/env node
// 检查视频并生成总览图。
//   node tools/video.mjs <知识点>...            检查，并把总览图写到 media/sheets/<知识点>.jpg
//   node tools/video.mjs <知识点> --scene 3 --per 6   只看第 3 场，取 6 个时刻
//   node tools/video.mjs <知识点> --at 12.5,14   只看整支视频的这几个时刻
//   node tools/video.mjs <知识点> --knobs      把每个滑块拖到两头和中间，看画面会不会坏
//   node tools/video.mjs --all --no-sheet       检查全部，不出图
//   node tools/video.mjs --all --quick          只做不需要浏览器的检查，几秒钟就完
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listVideos } from './lib/videos.mjs';
import { openChrome } from './lib/chrome.mjs';
import { checkVideo } from './lib/videocheck.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const flagged = new Set(['--scene', '--per', '--at', '--cols', '--w', '--out']);
const ids = args.filter((a, i) => !a.startsWith('--') && !flagged.has(args[i - 1]));
const all = listVideos(ROOT);
const wanted = args.includes('--all') ? all : all.filter((v) => ids.includes(v.id) || ids.includes(v.domain));
const missing = ids.filter((i) => !all.some((v) => v.id === i || v.domain === i));
if (missing.length || !wanted.length) {
  console.error(`找不到视频脚本：${missing.join('、') || '（没有指定）'}`);
  process.exit(1);
}

/** 多人同时检查时排队，最多两个浏览器一起跑，免得把机器拖垮 */
async function takeSlot(n = 2) {
  const dir = path.join(ROOT, 'media');
  fs.mkdirSync(dir, { recursive: true });
  const t0 = Date.now();
  for (;;) {
    for (let i = 0; i < n; i++) {
      const f = path.join(dir, `.slot-${i}`);
      try {
        const pid = +fs.readFileSync(f, 'utf8');
        try { process.kill(pid, 0); } catch { fs.rmSync(f, { force: true }); }
      } catch { /* 没人占 */ }
      try {
        fs.writeFileSync(f, String(process.pid), { flag: 'wx' });
        return () => fs.rmSync(f, { force: true });
      } catch { /* 被占了，看下一个 */ }
    }
    if (Date.now() - t0 > 240e3) throw new Error('排队超过 4 分钟，稍后再试');
    await new Promise((r) => setTimeout(r, 700));
  }
}

// 先做快速检查，有错误的不必再开浏览器
let failed = 0;
const good = [];
for (const v of wanted) {
  const r = await checkVideo(v);
  if (r.errors.length || r.warnings.length || args.includes('--quick')) console.log(`${r.errors.length ? '✗' : '✓'} ${v.id}  ${r.tl ? r.tl.total.toFixed(0) + ' 秒，' : ''}旁白 ${r.chars} 字`);
  for (const e of r.errors) console.log(`    错误 ${e}`);
  for (const e of r.warnings) console.log(`    注意 ${e}`);
  if (r.errors.length) failed++;
  else good.push(v);
}
if (args.includes('--quick') || !good.length) process.exit(failed ? 1 : 0);

// 直接从源码目录提供文件：视频脚本改完就能看，不用重新构建
const src = new Map(all.map((v) => [`/data/videos/${v.id}.js`, v.file]));
for (const v of all) {
  if (fs.existsSync(v.voiceFile)) src.set(`/data/voice/${v.id}.json`, v.voiceFile);
}
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = src.get(p) || path.join(ROOT, 'web', p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return void res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}/`;
if (!fs.existsSync(path.join(ROOT, 'web/data/graph.json'))) {
  console.error('请先运行 npm run build');
  process.exit(1);
}

const sheets = opt('--out', path.join(ROOT, 'media', 'sheets'));
fs.mkdirSync(sheets, { recursive: true });
const cols = +opt('--cols', 3);
const w = +opt('--w', 480);
const params = {
  cols, w,
  per: +opt('--per', 3),
  only: args.includes('--scene') ? +opt('--scene') - 1 : null,
  knobs: args.includes('--knobs'),
  times: args.includes('--at') ? opt('--at').split(',').map(Number) : null,
};
const release = await takeSlot();
const chrome = await openChrome({ width: cols * (w + 6) + 12, height: 900 });
let bad = failed;
try {
  await chrome.goto(`${base}video.html?sheet=1`, 'window.__ready === true');
  for (const v of good) {
    try {
      const r = await chrome.run(`window.__sheet(${JSON.stringify(v.id)}, ${JSON.stringify({ ...params, ...(args.includes('--no-sheet') && { times: [] }) })})`);
      console.log(`${r.issues.length ? '✗' : '✓'} ${v.id}  ${r.total.toFixed(0)} 秒，旁白 ${r.chars} 字，${r.scenes.length} 场`);
      for (const i of r.issues) console.log(`    ${i.scene} ${i.t}s：${i.msg}`);
      if (args.includes('--marks')) for (const s of r.scenes) console.log(`    ${s.title} ${s.start.toFixed(1)}s +${s.dur.toFixed(1)}s`, JSON.stringify(s.marks, (k, x) => (typeof x === 'number' ? +x.toFixed(2) : x)));
      if (r.issues.length) bad++;
      if (!args.includes('--no-sheet')) {
        const f = path.join(sheets, `${v.id}${params.knobs ? '-knobs' : params.only != null ? `-${params.only + 1}` : ''}.jpg`);
        await chrome.shot(f, { width: r.size[0], height: r.size[1], quality: 86 });
        console.log(`    总览图 ${path.relative(process.cwd(), f)}`);
      }
    } catch (e) {
      bad++;
      console.log(`✗ ${v.id}  出错：${e.message}`);
    }
  }
} finally {
  await chrome.close();
  server.close();
  release();
}
process.exit(bad ? 1 : 0);
