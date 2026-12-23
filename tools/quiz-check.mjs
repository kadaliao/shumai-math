#!/usr/bin/env node
// 对卷：把盲做的答案和题库里的标准答案逐题比较，列出不一致的题。
// 用法：node tools/quiz-check.mjs <答案.json>
// 答案文件格式：{ "知识点id": { "题号": "A" | "ACD" | "对" | "错" | "填空答案" } }，题号用盲做卷里的 Q 编号。
import fs from 'node:fs';
import path from 'node:path';
import { loadCurriculum, ROOT } from './lib/curriculum.mjs';
import { parseNode } from './lib/content.mjs';
import { optionOrder } from './lib/shuffle.mjs';
import { checkFill } from '../web/js/core/answer.js';

const file = process.argv[2];
if (!file) {
  console.error('用法：node tools/quiz-check.mjs <答案.json>');
  process.exit(1);
}
const mine = JSON.parse(fs.readFileSync(file, 'utf8'));
const cur = loadCurriculum();
const LETTERS = 'ABCDE';
let total = 0;
let same = 0;
let missing = 0;
for (const [id, answers] of Object.entries(mine)) {
  const n = cur.byId.get(id);
  if (!n) {
    console.log(`? 未知的知识点 ${id}`);
    continue;
  }
  const node = parseNode(fs.readFileSync(path.join(ROOT, 'content', n.domain, id + '.md'), 'utf8'));
  node.questions.forEach((q, i) => {
    if (q.type === 'open') return;
    total++;
    const a = answers[i] ?? answers[String(i)];
    if (a == null) {
      missing++;
      console.log(`- ${id} Q${i} 没有作答`);
      return;
    }
    let ok;
    let key;
    // 卷面上的第 k 个选项是源文件里的第 order[k] 个。
    const order = q.options ? optionOrder(id, i, q.options.length) : [];
    const letterOf = (src) => LETTERS[order.indexOf(src)];
    if (q.type === 'choice') {
      key = letterOf(q.answer);
      ok = String(a).trim().toUpperCase() === key;
    } else if (q.type === 'multi') {
      key = q.answer.map(letterOf).sort().join('');
      ok = [...String(a).toUpperCase().replace(/[^A-E]/g, '')].sort().join('') === key;
    } else if (q.type === 'tf') {
      key = q.answer ? '对' : '错';
      ok = String(a).trim() === key;
    } else {
      key = q.answer.join(' / ');
      ok = checkFill(String(a), q.answer, { stem: q.stem });
    }
    if (ok) same++;
    else console.log(`✗ ${id} Q${i} [${q.type}] 标准答案（按卷面字母）：${key}　盲做答案：${a}\n    题干：${q.stem.replace(/\n+/g, ' ').slice(0, 120)}`);
  });
}
console.log(`\n共 ${total} 道客观题：一致 ${same}，不一致 ${total - same - missing}，未作答 ${missing}。`);
