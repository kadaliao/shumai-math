#!/usr/bin/env node
// 把课程骨架和内容编译成网页用的数据：web/data/graph.json 与 web/data/nodes/<id>.json，
// 并把 KaTeX / marked / three 复制到 web/vendor。
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import katex from 'katex';
import { loadCurriculum, ROOT, BRANCHES } from './lib/curriculum.mjs';
import { parseNode, validateNode, positionalRef } from './lib/content.mjs';
import { makeLinker } from './lib/links.mjs';
import { buildVideos } from './lib/videos.mjs';

const cur = loadCurriculum();
if (cur.errors.length) {
  console.error('课程骨架有问题，先运行 node tools/validate.mjs --skeleton');
  process.exit(1);
}

const dataDir = path.join(ROOT, 'web', 'data');
const nodesDir = path.join(dataDir, 'nodes');
fs.mkdirSync(nodesDir, { recursive: true });

// 内容没变的知识点直接用上次的结果：校验公式是最慢的一步。工具、课程骨架或 KaTeX 变了就全部重来。
const cacheDir = path.join(ROOT, 'node_modules', '.cache', 'shumai');
fs.mkdirSync(cacheDir, { recursive: true });
const sha = (...parts) => parts.reduce((h, p) => h.update(p).update('\0'), createHash('sha1')).digest('hex');
const tool = (f) => fs.readFileSync(path.join(ROOT, 'tools', f));
const toolKey = sha(...['build.mjs', 'lib/content.mjs', 'lib/curriculum.mjs', 'lib/links.mjs', ...['rich', 'plotexpr', 'geofig', 'answer'].map((f) => `../web/js/core/${f}.js`)].map(tool), katex.version, JSON.stringify(cur.nodes));

const linkRefs = makeLinker(cur.nodes);
/** 编译一个知识点：{ summary, questions, ready, broken, links, body } */
function compile(n, src) {
  const node = validateNode(parseNode(src), { id: n.id, stage: n.stage, katex });
  const out = { summary: '', questions: 0, ready: false, broken: node.errors.length > 0, links: 0, body: '' };
  if (!node.questions.length || !node.lesson) return out;
  const linked = (text) => {
    const r = linkRefs(text, n.id);
    out.links += r.count;
    return r.text;
  };
  out.summary = node.meta.summary || '';
  out.questions = node.questions.length;
  out.ready = true;
  out.body = JSON.stringify({
    id: n.id,
    intuition: linked(node.intuition),
    lesson: linked(node.lesson),
    examples: node.examples.map((e) => ({ ...e, q: linked(e.q), a: linked(e.a) })),
    pitfalls: linked(node.pitfalls),
    // 解析按位置指代选项的题保持原顺序，避免“第一项”指错。
    questions: node.questions.map((q) => ({ ...q, stem: linkRefs(q.stem, n.id, { plain: true }).text, explain: linked(q.explain), ...(positionalRef(q) && { keepOrder: true }) })),
  });
  return out;
}

let ready = 0;
let broken = 0;
let questions = 0;
let links = 0;
const graphNodes = [];
const written = new Set();
const videos = buildVideos(ROOT, dataDir);
for (const n of cur.nodes) {
  const file = path.join(ROOT, 'content', n.domain, n.id + '.md');
  const g = { id: n.id, t: n.title, d: n.domain, p: n.prereqs, h: n.hint, s: '', q: 0, ok: 0 };
  if (fs.existsSync(file)) {
    const src = fs.readFileSync(file, 'utf8');
    const key = sha(toolKey, src);
    const cached = path.join(cacheDir, n.id + '.json');
    let r = null;
    try {
      const c = JSON.parse(fs.readFileSync(cached, 'utf8'));
      if (c.key === key) r = c;
    } catch {
      /* 没有缓存 */
    }
    if (!r) {
      r = compile(n, src);
      fs.writeFileSync(cached, JSON.stringify({ key, ...r }));
    }
    if (r.broken) broken++;
    if (r.ready) {
      g.s = r.summary;
      g.q = r.questions;
      g.ok = 1;
      ready++;
      questions += r.questions;
      links += r.links;
      fs.writeFileSync(path.join(nodesDir, n.id + '.json'), r.body);
      written.add(n.id + '.json');
    }
  }
  if (videos.has(n.id)) g.v = videos.get(n.id); // 1 有视频，2 有视频也有配音
  graphNodes.push(g);
}
for (const f of fs.readdirSync(nodesDir)) if (!written.has(f)) fs.rmSync(path.join(nodesDir, f));

fs.writeFileSync(
  path.join(dataDir, 'graph.json'),
  JSON.stringify({
    builtAt: new Date().toISOString(),
    branches: BRANCHES,
    stages: cur.stages,
    domains: cur.domains.map((d) => ({ id: d.id, name: d.name, branch: d.branch, stage: d.stage, desc: d.desc })),
    nodes: graphNodes,
  }),
);

// 第三方库
const vendor = path.join(ROOT, 'web', 'vendor');
const nm = path.join(ROOT, 'node_modules');
const copy = (from, to) => {
  fs.mkdirSync(path.dirname(path.join(vendor, to)), { recursive: true });
  fs.cpSync(path.join(nm, from), path.join(vendor, to), { recursive: true });
};
for (const lib of ['katex', 'marked', 'three']) copy(`${lib}/LICENSE`, `${lib}/LICENSE`);
copy('katex/dist/katex.mjs', 'katex/katex.mjs');
copy('katex/dist/katex.min.css', 'katex/katex.min.css');
copy('katex/dist/fonts', 'katex/fonts');
copy('marked/lib/marked.esm.js', 'marked/marked.esm.js');
copy('three/build/three.module.js', 'three/three.module.js');
copy('three/build/three.core.js', 'three/three.core.js');
for (const f of [
  'controls/OrbitControls.js',
  'postprocessing/EffectComposer.js',
  'postprocessing/RenderPass.js',
  'postprocessing/ShaderPass.js',
  'postprocessing/UnrealBloomPass.js',
  'postprocessing/OutputPass.js',
  'postprocessing/Pass.js',
  'postprocessing/MaskPass.js',
  'shaders/CopyShader.js',
  'shaders/LuminosityHighPassShader.js',
  'shaders/OutputShader.js',
]) {
  copy('three/examples/jsm/' + f, 'three/addons/' + f);
}

console.log(`构建完成：${cur.nodes.length} 个知识点，其中 ${ready} 个已有内容（${broken} 个仍有校验错误），共 ${questions} 道题，篇目之间的链接 ${links} 处；视频 ${videos.size} 支，其中 ${[...videos.values()].filter((v) => v === 2).length} 支有配音。`);
