#!/usr/bin/env node
// 把视频脚本里的旁白列成一段一段的，给录音脚本用：node tools/voice/script.mjs [知识点或专题…] → JSON
// 输出按知识图谱的学习顺序排列：[{ id, k, read, h }]
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { listVideos } from '../lib/videos.mjs';
import { loadCurriculum } from '../lib/curriculum.mjs';
import { KIT } from '../../web/js/video/engine.js';
import { parseSay } from '../../web/js/video/timing.js';

export const hash = (read) => createHash('sha1').update(read).digest('hex').slice(0, 8);

/** 一支视频的全部旁白段落 */
export async function paragraphs(v) {
  const def = (await import(pathToFileURL(v.file).href)).default(KIT);
  return def.scenes.flatMap((s) => [].concat(s.say)).map((src, k) => {
    const { read } = parseSay(src);
    return { id: v.id, k, read, h: hash(read) };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const want = process.argv.slice(2);
  const order = new Map(loadCurriculum().nodes.map((n, i) => [n.id, i]));
  const list = listVideos(root).filter((v) => !want.length || want.includes(v.id) || want.includes(v.domain));
  list.sort((a, b) => (order.get(a.id) ?? 1e9) - (order.get(b.id) ?? 1e9));
  const out = [];
  for (const v of list) out.push(...(await paragraphs(v)));
  process.stdout.write(JSON.stringify(out));
}
