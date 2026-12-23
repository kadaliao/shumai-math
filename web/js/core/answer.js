// 填空题判分（浏览器与校验工具共用）。

/** 统一写法：全角转半角、去空格、统一运算符号。÷ 保持原样：它表示算式，不能和分数线混同。 */
export function normalizeAnswer(s) {
  let t = String(s ?? '').trim().toLowerCase();
  t = t.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
  t = t
    .replace(/[×·∙⋅]/g, '*')
    .replace(/[−–—]/g, '-')
    .replace(/[，、]/g, ',')
    .replace(/；/g, ';')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .replace(/[。.]$/, '');
  t = t.replace(/\s+/g, '');
  return t;
}

/**
 * 把 “3/4”“0.75”“75%”“-2”“1又1/2” 这类写法解析成数，解析不了返回 null。
 * 带 ÷ 的是算式而不是数（否则把题目里的 “48÷6” 照抄一遍也会被当成 8）。
 */
export function parseNumeric(s) {
  if (/÷/.test(String(s ?? ''))) return null;
  const t = normalizeAnswer(s);
  let m;
  if ((m = t.match(/^(-?\d+(?:\.\d+)?)%$/))) return Number(m[1]) / 100;
  if ((m = t.match(/^(-?)(\d+)又(\d+)\/(\d+)$/))) {
    const v = Number(m[2]) + Number(m[3]) / Number(m[4]);
    return m[1] ? -v : v;
  }
  if ((m = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/))) {
    const d = Number(m[2]);
    return d === 0 ? null : Number(m[1]) / d;
  }
  if (/^-?\d+(?:\.\d+)?$/.test(t)) return Number(t);
  return null;
}

function gcd(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

/** 输入是分数（或带分数）但没有约到最简、或分子分母不是整数时返回 true。 */
export function isUnreducedFraction(s) {
  if (/÷/.test(String(s ?? ''))) return false;
  const t = normalizeAnswer(s);
  const m = t.match(/^-?(?:\d+又)?(\d+(?:\.\d+)?)\/-?(\d+(?:\.\d+)?)$/);
  if (!m) return false;
  if (m[1].includes('.') || m[2].includes('.')) return true;
  const p = Number(m[1]);
  const q = Number(m[2]);
  return q === 0 || q === 1 || gcd(p, q) !== 1;
}

function sameValue(input, answer) {
  const na = parseNumeric(input);
  const nb = parseNumeric(answer);
  return na !== null && nb !== null && Math.abs(na - nb) <= 1e-9 * Math.max(1, Math.abs(nb));
}

function matchOne(input, answer) {
  const a = normalizeAnswer(input);
  const b = normalizeAnswer(answer);
  if (!a) return false;
  if (a === b) return true;
  // 数值相等即可，但分数要写成最简分数：“6/8” 不能当作 “3/4”，“48/6” 不能当作 “8”。
  return sameValue(input, answer) && !isUnreducedFraction(input);
}

/**
 * 判断用户输入是否命中任一标准答案。
 * 会容忍末尾多写的单位（“12厘米”）和开头多写的 “x=”（标准答案本身不含等号时）。
 */
export function checkFill(input, answers) {
  const list = Array.isArray(answers) ? answers : [answers];
  const raw = String(input ?? '');
  const tries = [raw];
  const noUnit = raw.replace(/[\u4e00-\u9fa5°㎡]+$/u, '');
  if (noUnit !== raw && noUnit.trim()) tries.push(noUnit);
  if (!list.some((ans) => /[=＝]/.test(String(ans)))) {
    for (const t of [...tries]) {
      const m = t.match(/^\s*[a-zA-Z]\s*[=＝]\s*(.+)$/);
      if (m) tries.push(m[1]);
    }
  }
  return tries.some((t) => list.some((ans) => matchOne(t, ans)));
}

/** 没判对时给一句有针对性的提示（值对了但分数没约分）；没有可说的返回空串。 */
export function fillHint(input, answers) {
  const list = Array.isArray(answers) ? answers : [answers];
  const raw = String(input ?? '').replace(/[\u4e00-\u9fa5°㎡]+$/u, '');
  if (isUnreducedFraction(raw) && list.some((ans) => sameValue(raw, ans))) return '数值对了，但要约成最简分数';
  return '';
}
