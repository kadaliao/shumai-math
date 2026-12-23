#!/usr/bin/env node
// 把课程骨架和内容编译成网页用的数据：web/data/graph.json 与 web/data/nodes/<id>.json，
// 并把 KaTeX / marked / three 复制到 web/vendor。
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { loadCurriculum, ROOT, BRANCHES } from './lib/curriculum.mjs';
import { parseNode, validateNode, positionalRef } from './lib/content.mjs';
import { makeLinker } from './lib/links.mjs';

const cur = loadCurriculum();
if (cur.errors.length) {
  console.error('课程骨架有问题，先运行 node tools/validate.mjs --skeleton');
  process.exit(1);
}

const dataDir = path.join(ROOT, 'web', 'data');
const nodesDir = path.join(dataDir, 'nodes');
fs.rmSync(nodesDir, { recursive: true, force: true });
fs.mkdirSync(nodesDir, { recursive: true });

let ready = 0;
let broken = 0;
let questions = 0;
let links = 0;
const linkRefs = makeLinker(cur.nodes);
const graphNodes = [];
for (const n of cur.nodes) {
  const file = path.join(ROOT, 'content', n.domain, n.id + '.md');
  const g = { id: n.id, t: n.title, d: n.domain, p: n.prereqs, h: n.hint, s: '', q: 0, ok: 0 };
  if (fs.existsSync(file)) {
    const node = validateNode(parseNode(fs.readFileSync(file, 'utf8')), { id: n.id, stage: n.stage, katex });
    if (node.errors.length) broken++;
    if (node.questions.length && node.lesson) {
      g.s = node.meta.summary || '';
      g.q = node.questions.length;
      g.ok = 1;
      ready++;
      questions += node.questions.length;
      const linked = (src) => {
        const r = linkRefs(src, n.id);
        links += r.count;
        return r.text;
      };
      fs.writeFileSync(
        path.join(nodesDir, n.id + '.json'),
        JSON.stringify({
          id: n.id,
          intuition: linked(node.intuition),
          lesson: linked(node.lesson),
          examples: node.examples.map((e) => ({ ...e, q: linked(e.q), a: linked(e.a) })),
          pitfalls: linked(node.pitfalls),
          // 解析按位置指代选项的题保持原顺序，避免“第一项”指错。
          questions: node.questions.map((q) => ({ ...q, stem: linkRefs(q.stem, n.id, { plain: true }).text, explain: linked(q.explain), ...(positionalRef(q) && { keepOrder: true }) })),
        }),
      );
    }
  }
  graphNodes.push(g);
}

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

console.log(`构建完成：${cur.nodes.length} 个知识点，其中 ${ready} 个已有内容（${broken} 个仍有校验错误），共 ${questions} 道题，篇目之间的链接 ${links} 处。`);
