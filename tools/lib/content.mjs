// 解析与校验知识点内容文件 content/<专题>/<id>.md。格式说明见 AUTHORING.md。
import { checkMath } from '../../web/js/core/rich.js';
import { parsePlotSpec } from '../../web/js/core/plotexpr.js';
import { parseGeo, renderGeoSVG } from '../../web/js/core/geofig.js';
import { normalizeAnswer } from '../../web/js/core/answer.js';

export const SECTIONS = ['直觉', '讲解', '例题', '易错点', '题库'];
export const QTYPES = ['choice', 'multi', 'tf', 'fill', 'open'];

// 各学段的最低要求
export const RULES = {
  p: { minLesson: 260, minExamples: 2, minQ: 8, minAuto: 0.6 },
  m: { minLesson: 360, minExamples: 2, minQ: 8, minAuto: 0.6 },
  h: { minLesson: 450, minExamples: 2, minQ: 8, minAuto: 0.6 },
  u: { minLesson: 520, minExamples: 2, minQ: 7, minAuto: 0.5 },
  g: { minLesson: 600, minExamples: 2, minQ: 6, minAuto: 0.5 },
  f: { minLesson: 700, minExamples: 1, minQ: 6, minAuto: 0.5 },
};

/** 按指定层级的标题把正文切段，忽略代码块里的 # 。返回 [{title, body}]，标题前的内容放在 title=null。 */
function splitByHeading(text, level) {
  const marker = '#'.repeat(level) + ' ';
  const out = [];
  let cur = { title: null, lines: [] };
  let fence = false;
  for (const line of text.split('\n')) {
    if (/^\s*```/.test(line)) fence = !fence;
    if (!fence && line.startsWith(marker)) {
      out.push(cur);
      cur = { title: line.slice(marker.length).trim(), lines: [] };
    } else {
      cur.lines.push(line);
    }
  }
  out.push(cur);
  return out.map((s) => ({ title: s.title, body: s.lines.join('\n').trim() }));
}

function textLen(s) {
  return s.replace(/\s+/g, '').length;
}

// 解析里按位置指代选项（“第一项”“前两个”“选项 A”）或题目（“上一题”）的写法。
// 校验时给出警告；构建时命中的题不打乱选项顺序，保证解析与界面对得上。
// “第三条直线”“第三个角”这类说的是数学对象，不算。
const POSITIONAL = /第\s*[一二三四五1-5]\s*[个条](?!直线|射线|线段|边|角|中点|顶点|点|数|球|人|盒|圆|因子|因数|坐标|分量|元素|单位)|第\s*[一二三四五1-5]\s*[项句]|[前后]\s*[两二三四]\s*[个项条句]|最后\s*[一两]\s*[个项条句]|选项\s*[A-Ea-e](?![A-Za-z])|(?<![A-Za-z$\\{^_])[A-E]\s*[、和与]\s*[A-E]\s*(?:两项|都|均)|(?<![A-Za-z$\\{^_])[A-E]\s*(?:项|选项)|[上下前后]\s*一\s*[题问]/;
export function positionalRef(q) {
  if (q.type !== 'choice' && q.type !== 'multi') return null;
  const m = (q.explain || '').match(POSITIONAL);
  return m ? m[0] : null;
}

export function parseNode(src) {
  const errors = [];
  const warnings = [];
  const node = { meta: {}, intuition: '', lesson: '', examples: [], pitfalls: '', questions: [], errors, warnings };

  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffd]/.test(src)) errors.push('文件里有控制字符或乱码（多半是反斜杠被转义掉了）');
  if (/\t/.test(src)) errors.push('文件里有制表符（Tab）：缩进请用空格；如果它出现在公式里，说明 \\t… 被当成转义吃掉了');
  src = src.replace(/\r\n/g, '\n');

  const fm = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) {
    errors.push('缺少文件头（--- id / summary ---）');
    return node;
  }
  for (const line of fm[1].split('\n')) {
    const k = line.indexOf(':');
    if (k === -1) continue;
    node.meta[line.slice(0, k).trim()] = line.slice(k + 1).trim();
  }
  const body = src.slice(fm[0].length);

  const sections = splitByHeading(body, 1);
  const pre = sections.shift();
  if (pre.body) errors.push('第一个 “# 标题” 之前不应有正文');
  const seen = new Map();
  for (const s of sections) {
    if (!SECTIONS.includes(s.title)) {
      errors.push(`不认识的一级标题 “# ${s.title}”（只允许：${SECTIONS.join('、')}）`);
      continue;
    }
    if (seen.has(s.title)) errors.push(`一级标题 “# ${s.title}” 重复`);
    seen.set(s.title, s.body);
  }
  for (const name of SECTIONS) if (!seen.has(name)) errors.push(`缺少 “# ${name}” 部分`);

  node.intuition = seen.get('直觉') || '';
  node.lesson = seen.get('讲解') || '';
  node.pitfalls = seen.get('易错点') || '';

  // 例题
  const exParts = splitByHeading(seen.get('例题') || '', 2);
  const exPre = exParts.shift();
  if (exPre?.body) errors.push('“# 例题” 下应直接以 “## 例 1” 开始');
  for (const ex of exParts) {
    const parts = splitByHeading(ex.body, 3);
    const q = parts.shift().body;
    const sol = parts.find((p) => /^解/.test(p.title || ''));
    if (!q) errors.push(`例题 “${ex.title}” 没有题目`);
    if (!sol || !sol.body) errors.push(`例题 “${ex.title}” 缺少 “### 解”`);
    if (parts.length > 1) errors.push(`例题 “${ex.title}” 里只能有一个三级标题 “### 解”`);
    node.examples.push({ title: ex.title, q, a: sol?.body || '' });
  }

  // 题库
  const qParts = splitByHeading(seen.get('题库') || '', 2);
  const qPre = qParts.shift();
  if (qPre?.body) errors.push('“# 题库” 下应直接以 “## [题型] 难度N” 开始');
  qParts.forEach((qp, idx) => {
    const tag = `第 ${idx + 1} 题`;
    const hm = (qp.title || '').match(/^\[(\w+)\]\s*难度\s*([1-5])$/);
    if (!hm || !QTYPES.includes(hm[1])) {
      errors.push(`${tag} 的标题 “## ${qp.title}” 不合规范，应为 “## [choice|multi|tf|fill|open] 难度1~5”`);
      return;
    }
    const type = hm[1];
    const difficulty = Number(hm[2]);
    const parts = splitByHeading(qp.body, 3);
    const main = parts.shift().body;
    const ex = parts.find((p) => p.title === '解析');
    if (!ex || textLen(ex.body) < 12) errors.push(`${tag} 缺少 “### 解析” 或解析过短`);
    if (parts.length !== 1) errors.push(`${tag} 里应当有且只有一个三级标题 “### 解析”`);
    const q = { type, difficulty, stem: '', explain: ex?.body || '' };

    const lines = main.split('\n');
    const stemLines = [];
    const optLines = [];
    const ansLines = [];
    let fence = false;
    for (const line of lines) {
      if (/^\s*```/.test(line)) fence = !fence;
      if (!fence && /^- \([xX ]\) /.test(line)) optLines.push(line);
      else if (!fence && /^= /.test(line)) ansLines.push(line.slice(2).trim());
      else if (optLines.length || ansLines.length) {
        if (line.trim()) errors.push(`${tag} 的选项/答案行之后不应再有正文：“${line.trim().slice(0, 30)}”`);
      } else stemLines.push(line);
    }
    q.stem = stemLines.join('\n').trim();
    if (textLen(q.stem) < 4) errors.push(`${tag} 题干过短`);

    if (type === 'choice' || type === 'multi') {
      if (ansLines.length) errors.push(`${tag} 是选择题，不应出现 “= 答案” 行`);
      q.options = optLines.map((l) => l.replace(/^- \([xX ]\) /, '').trim());
      q.answer = optLines.map((l, i) => (/^- \([xX]\)/.test(l) ? i : -1)).filter((i) => i >= 0);
      if (q.options.length < 3 || q.options.length > 5) errors.push(`${tag} 应有 4 个选项（现在 ${q.options.length} 个）`);
      if (type === 'choice' && q.answer.length !== 1) errors.push(`${tag} 单选题必须恰有 1 个正确选项（现在 ${q.answer.length} 个）`);
      if (type === 'multi' && q.answer.length < 2) errors.push(`${tag} 多选题至少要有 2 个正确选项`);
      if (new Set(q.options.map((o) => o.replace(/\s+/g, ''))).size !== q.options.length) errors.push(`${tag} 有重复的选项`);
      for (const o of q.options) {
        if (/以上|以下都|[A-E]\s*[和与、]\s*[A-E]|选项\s*[A-E]|^[A-E][.、．:：]/.test(o)) {
          errors.push(`${tag} 选项会被随机打乱，不能写 “以上都对/A 和 B/A.” 这类依赖顺序的内容：“${o.slice(0, 30)}”`);
        }
      }
      if (type === 'choice') q.answer = q.answer[0];
    } else if (type === 'tf') {
      if (optLines.length) errors.push(`${tag} 是判断题，不应有选项`);
      if (ansLines.length !== 1 || !['对', '错'].includes(ansLines[0])) errors.push(`${tag} 判断题需要一行 “= 对” 或 “= 错”`);
      q.answer = ansLines[0] === '对';
    } else if (type === 'fill') {
      if (optLines.length) errors.push(`${tag} 是填空题，不应有选项`);
      if (!/_{3,}/.test(q.stem)) errors.push(`${tag} 填空题题干里要用 ____ 标出空位`);
      if ((q.stem.match(/_{3,}/g) || []).length > 1) errors.push(`${tag} 填空题只能有一个空`);
      if (!ansLines.length) errors.push(`${tag} 填空题需要至少一行 “= 答案”`);
      for (const a of ansLines) {
        if (/[$\\{}]/.test(a)) errors.push(`${tag} 填空答案必须是键盘能直接输入的纯文本，不能含 LaTeX：“${a}”`);
        if (a.length > 24) errors.push(`${tag} 填空答案过长（>24 字符），请改成选择题或解答题：“${a}”`);
        if (!normalizeAnswer(a)) errors.push(`${tag} 填空答案为空`);
      }
      q.answer = ansLines;
    } else if (type === 'open') {
      if (optLines.length || ansLines.length) errors.push(`${tag} 是解答题（自评），不应有选项或 “= 答案” 行`);
      if (textLen(q.explain) < 40) errors.push(`${tag} 解答题的参考解答过短`);
    }
    node.questions.push(q);
  });

  return node;
}

/** 在 parseNode 的基础上做内容质量校验。 */
export function validateNode(node, { id, stage, katex }) {
  const { errors, warnings } = node;
  const rule = RULES[stage];

  if (node.meta.id !== id) errors.push(`文件头 id “${node.meta.id}” 与文件名 “${id}” 不一致`);
  const summary = node.meta.summary || '';
  if (!summary) errors.push('文件头缺少 summary');
  else if (summary.length > 60) errors.push(`summary 过长（${summary.length} 字，上限 60）`);

  const lessonLen = textLen(node.intuition) + textLen(node.lesson);
  if (textLen(node.intuition) < 40) errors.push('“# 直觉” 过短');
  if (lessonLen < rule.minLesson) errors.push(`“直觉+讲解” 共 ${lessonLen} 字，低于本学段要求的 ${rule.minLesson} 字`);
  if (node.examples.length < rule.minExamples) errors.push(`例题 ${node.examples.length} 道，本学段至少 ${rule.minExamples} 道`);
  if (textLen(node.pitfalls) < 30) errors.push('“# 易错点” 过短');
  if (!/^\s*[-*] /m.test(node.pitfalls)) warnings.push('“# 易错点” 建议用列表（- 开头）');

  const qs = node.questions;
  if (qs.length < rule.minQ) errors.push(`题库 ${qs.length} 道，本学段至少 ${rule.minQ} 道`);
  const auto = qs.filter((q) => q.type !== 'open').length;
  if (qs.length && auto / qs.length < rule.minAuto) {
    errors.push(`可自动判分的题（choice/multi/tf/fill）占比 ${(100 * auto / qs.length).toFixed(0)}%，低于要求的 ${rule.minAuto * 100}%`);
  }
  if (qs.length >= 4 && new Set(qs.map((q) => q.difficulty)).size < 3) errors.push('题目难度至少要覆盖 3 个不同等级');
  if (qs.length >= 4 && new Set(qs.map((q) => q.type)).size < 2) errors.push('题型过于单一，至少使用 2 种题型');
  const tfs = qs.filter((q) => q.type === 'tf');
  if (tfs.length >= 3 && new Set(tfs.map((q) => q.answer)).size === 1) warnings.push('判断题答案全部相同，建议对错混排');
  // 界面会打乱选项顺序，解析里不能按位置指代选项；题目顺序也会按难度重排。
  node.questions.forEach((q, i) => {
    const hit = positionalRef(q);
    if (hit) warnings.push(`第 ${i + 1} 题的解析按位置指代选项或题目（“${hit}”），选项和题目顺序会被打乱，请改为按内容指代`);
  });
  const stems = qs.map((q) => q.stem.replace(/\s+/g, ''));
  if (new Set(stems).size !== stems.length) errors.push('题库中有重复的题干');

  // 公式与 plot 块
  const fields = [
    ['summary', summary],
    ['直觉', node.intuition],
    ['讲解', node.lesson],
    ['易错点', node.pitfalls],
    ...node.examples.flatMap((e, i) => [[`例题${i + 1} 题目`, e.q], [`例题${i + 1} 解`, e.a]]),
    ...qs.flatMap((q, i) => [
      [`第${i + 1}题 题干`, q.stem],
      [`第${i + 1}题 解析`, q.explain],
      ...(q.options || []).map((o, k) => [`第${i + 1}题 选项${k + 1}`, o]),
    ]),
  ];
  let formulas = 0;
  for (const [where, text] of fields) {
    const r = checkMath(text, katex);
    formulas += r.count;
    for (const e of r.errors) errors.push(`${where}：${e}`);
    for (const m of text.matchAll(/```(\w*)\n([\s\S]*?)```/g)) {
      try {
        if (m[1] === 'plot') {
          const spec = parsePlotSpec(m[2]);
          const [lo, hi] = spec.x;
          for (const c of spec.curves) {
            let finite = 0;
            for (let k = 0; k <= 60; k++) if (Number.isFinite(c.fn(lo + ((hi - lo) * k) / 60))) finite++;
            if (finite < 5) throw new Error(`曲线 y = ${c.expr} 在给定的 x 范围内几乎没有定义`);
          }
        } else if (m[1] === 'geo') {
          renderGeoSVG(parseGeo(m[2]));
        } else {
          errors.push(`${where}：只支持 \`\`\`plot 与 \`\`\`geo 两种代码块（现在是 “${m[1] || '无语言标记'}”）`);
        }
      } catch (e) {
        errors.push(`${where}：${m[1]} 块有误——${e.message}`);
      }
    }
    if (/(?<!\\)\\[([]/.test(text)) // `\\[2mm]` 是矩阵换行，不算
       errors.push(`${where}：请用 $…$ / $$…$$ 写公式，不要用 \\( \\) 或 \\[ \\]`);
    if (/TODO|待补充|此处省略|（略）|\(略\)/.test(text)) errors.push(`${where}：有未完成的占位内容`);
  }
  node.stats = { lessonLen, examples: node.examples.length, questions: qs.length, formulas };
  return node;
}
