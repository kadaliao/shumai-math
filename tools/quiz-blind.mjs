#!/usr/bin/env node
// 盲做卷：把若干专题（或知识点）的客观题导出成不带答案的试卷，供独立复核时先做再对。
// 选项按固定的种子打乱（源文件里正确项常常写在最前面，不打乱等于透题），对卷脚本会自动换算回来。
// 用法：node tools/quiz-blind.mjs <专题或知识点 id>... > 试卷.md
import fs from 'node:fs';
import path from 'node:path';
import { loadCurriculum, ROOT } from './lib/curriculum.mjs';
import { parseNode } from './lib/content.mjs';
import { optionOrder } from './lib/shuffle.mjs';

const cur = loadCurriculum();
const args = process.argv.slice(2);
const nodes = cur.nodes.filter((n) => args.includes(n.id) || args.includes(n.domain));
if (!nodes.length) {
  console.error('用法：node tools/quiz-blind.mjs <专题或知识点 id>...');
  process.exit(1);
}
const LETTERS = 'ABCDE';
for (const n of nodes) {
  const file = path.join(ROOT, 'content', n.domain, n.id + '.md');
  if (!fs.existsSync(file)) continue;
  const node = parseNode(fs.readFileSync(file, 'utf8'));
  console.log(`\n# ${n.id}（${n.title}）`);
  node.questions.forEach((q, i) => {
    if (q.type === 'open') return;
    const kind = { choice: '单选', multi: '多选', tf: '判断', fill: '填空' }[q.type];
    console.log(`\nQ${i} [${kind}] ${q.stem}`);
    if (q.options) optionOrder(n.id, i, q.options.length).forEach((oi, k) => console.log(`  ${LETTERS[k]}. ${q.options[oi]}`));
  });
}
