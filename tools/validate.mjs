#!/usr/bin/env node
// 校验内容文件。用法：
//   node tools/validate.mjs                 校验全部
//   node tools/validate.mjs h-trig u-la     只校验这些专题
//   node tools/validate.mjs h-trig-addition 只校验这个知识点
//   加 --quiet 只看汇总；加 --skeleton 只检查课程骨架
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { loadCurriculum, ROOT } from './lib/curriculum.mjs';
import { parseNode, validateNode } from './lib/content.mjs';
import { danglingRefs } from './lib/links.mjs';

const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const skeletonOnly = args.includes('--skeleton');
const targets = args.filter((a) => !a.startsWith('--'));

const cur = loadCurriculum();
if (cur.errors.length) {
  console.log('✗ 课程骨架有问题：');
  for (const e of cur.errors) console.log('  - ' + e);
  process.exit(1);
}
if (skeletonOnly) {
  const edges = cur.nodes.reduce((s, n) => s + n.prereqs.length, 0);
  console.log(`✓ 课程骨架正常：${cur.stages.length} 个学段，${cur.domains.length} 个专题，${cur.nodes.length} 个知识点，${edges} 条依赖`);
  for (const st of cur.stages) {
    const ds = cur.domains.filter((d) => d.stage === st.id);
    console.log(`  ${st.name}：${ds.map((d) => `${d.id}(${cur.nodes.filter((n) => n.domain === d.id).length})`).join(' ')}`);
  }
  process.exit(0);
}

const domainIds = new Set(cur.domains.map((d) => d.id));
for (const t of targets) {
  if (!domainIds.has(t) && !cur.byId.has(t)) {
    console.log(`✗ “${t}” 既不是专题 id 也不是知识点 id`);
    process.exit(1);
  }
}
const selected = cur.nodes.filter((n) => !targets.length || targets.includes(n.domain) || targets.includes(n.id));

let ok = 0;
let bad = 0;
let missing = 0;
let warnCount = 0;
const totals = { questions: 0, examples: 0, formulas: 0 };
const missingIds = [];

const allIds = new Set(cur.nodes.map((n) => n.id));
const allDomains = new Set(cur.domains.map((d) => d.id));
for (const n of selected) {
  const file = path.join(ROOT, 'content', n.domain, n.id + '.md');
  if (!fs.existsSync(file)) {
    missing++;
    missingIds.push(n.id);
    continue;
  }
  const src = fs.readFileSync(file, 'utf8');
  const node = validateNode(parseNode(src), { id: n.id, stage: n.stage, katex });
  for (const id of danglingRefs(src, allIds, allDomains)) node.errors.push(`引用了不存在的知识点 ${id}`);
  warnCount += node.warnings.length;
  if (node.errors.length) {
    bad++;
    console.log(`✗ ${n.id}（${n.title}）`);
    for (const e of node.errors) console.log('    - ' + e);
  } else {
    ok++;
    if (!quiet && targets.length) console.log(`✓ ${n.id}（${n.title}）  讲解${node.stats.lessonLen}字 例题${node.stats.examples} 题目${node.stats.questions} 公式${node.stats.formulas}`);
  }
  if (!quiet) for (const w of node.warnings) console.log(`    ⚠ ${n.id}：${w}`);
  if (node.stats) for (const k of Object.keys(totals)) totals[k] += node.stats[k];
}

// 多余的文件（id 不在骨架里，或放错了目录）
const stray = [];
const contentDir = path.join(ROOT, 'content');
if (fs.existsSync(contentDir)) {
  for (const d of fs.readdirSync(contentDir)) {
    const dir = path.join(contentDir, d);
    if (!fs.statSync(dir).isDirectory()) continue;
    if (targets.length && !targets.includes(d) && !targets.some((t) => cur.byId.get(t)?.domain === d)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md')) continue;
      const n = cur.byId.get(f.slice(0, -3));
      if (!n || n.domain !== d) stray.push(path.join('content', d, f));
    }
  }
}
for (const s of stray) console.log(`✗ 多余或放错目录的文件：${s}`);

if (missingIds.length && (!quiet || targets.length)) console.log(`… 尚未编写（${missing}）：${missingIds.join(' ')}`);
console.log(
  `\n汇总：共 ${selected.length} 个知识点 → 通过 ${ok}，有错误 ${bad}，未编写 ${missing}；警告 ${warnCount}。` +
    `已有例题 ${totals.examples} 道、题目 ${totals.questions} 道、公式 ${totals.formulas} 处。`,
);
process.exit(bad || stray.length ? 1 : 0);
