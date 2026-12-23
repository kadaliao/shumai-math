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
const CN_DIGIT = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
const CN_UNIT = { 十: 10, 百: 100, 千: 1000 };
const CN_RE = /^[零〇一二两三四五六七八九十百千万]+$/;

/** “十二”“两”“三百零五”“一万二千” → 数；不是中文数字返回 null。只管到亿以下的整数。 */
export function parseChineseNumber(s) {
  const t = String(s ?? '').trim();
  if (!CN_RE.test(t)) return null;
  const section = (str) => {
    let total = 0;
    let digit = null;
    for (const ch of str) {
      if (ch in CN_DIGIT) {
        if (digit !== null && digit !== 0) return null; // “二三” 不是数
        digit = CN_DIGIT[ch];
      } else {
        if (digit === 0) return null;
        total += (digit === null ? 1 : digit) * CN_UNIT[ch];
        digit = null;
      }
    }
    return total + (digit ?? 0);
  };
  const parts = t.split('万');
  if (parts.length > 2 || (parts.length === 2 && !parts[0])) return null;
  const high = parts.length === 2 ? section(parts[0]) : 0;
  const low = section(parts[parts.length - 1]);
  if (high === null || low === null) return null;
  return high * 10000 + low;
}

export function parseNumeric(s) {
  if (/÷/.test(String(s ?? ''))) return null;
  const t = normalizeAnswer(s);
  let m;
  const cn = parseChineseNumber(t);
  if (cn !== null) return cn;
  if ((m = t.match(/^([零〇一二两三四五六七八九十百千万]+)分之([零〇一二两三四五六七八九十百千万]+)$/))) {
    const q = parseChineseNumber(m[1]);
    const p = parseChineseNumber(m[2]);
    return q && p !== null ? p / q : null;
  }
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
  // “四分之二” 同样算没约分；“百分之二十” 是百分数，不在此列。
  const c = t.match(/^([零〇一二两三四五六七八九十百千万]+)分之([零〇一二两三四五六七八九十百千万]+)$/);
  if (c) {
    if (c[1] === '百') return false;
    const q = parseChineseNumber(c[1]);
    const p = parseChineseNumber(c[2]);
    return !q || p === null || q === 1 || gcd(p, q) !== 1;
  }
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

/** 题干里的数都写成判分用的样子：\\frac34 → 3/4，75\\% → 75%，去掉 $ 和空格。 */
function plainStem(stem) {
  const t = String(stem ?? '')
    .replace(/(\d+)\s*\\[dt]?frac/g, '$1又\\frac')
    .replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '$1/$2')
    .replace(/\\[dt]?frac\s*(\d)\s*(\d)/g, '$1/$2')
    .replace(/\\%/g, '%')
    .replace(/\$/g, '');
  return normalizeAnswer(t);
}

/** 输入的数原样出现在题干里（前后不能还连着数字）。 */
function copiedFromStem(input, stem) {
  if (!stem) return false;
  const t = normalizeAnswer(input);
  const s = plainStem(stem);
  if (parseNumeric(input) === null) return false;
  if (parseChineseNumber(t) !== null) return t.length >= 2 && s.includes(t);
  for (let at = s.indexOf(t); at !== -1; at = s.indexOf(t, at + 1)) {
    const before = s[at - 1] ?? '';
    const after = s[at + t.length] ?? '';
    if (!/[\d./又]/.test(before) && !/[\d/%又]/.test(after) && !(after === '.' && /\d/.test(s[at + t.length + 1] ?? ''))) return true;
  }
  return false;
}

/**
 * 判断用户输入是否命中任一标准答案。
 * 会容忍末尾多写的单位（“12厘米”“两个”）和开头多写的 “x=”（标准答案本身不含等号时）。
 * 传入题干时，只靠“数值相等”判对的写法不能是题干里现成的：
 * “把 0.75 化成分数”照抄 0.75、“三百零五写作 ____”照抄“三百零五”，都不算对。
 */
export function checkFill(input, answers, { stem = '' } = {}) {
  const list = Array.isArray(answers) ? answers : [answers];
  const raw = String(input ?? '');
  const tries = [raw];
  const noUnit = raw.replace(/[\u4e00-\u9fa5°㎡]+$/u, '');
  if (noUnit !== raw && noUnit.trim()) tries.push(noUnit);
  const cn = raw.trim().match(/^([零〇一二两三四五六七八九十百千万]+)[\u4e00-\u9fa5]*$/u);
  if (cn && cn[1] !== raw.trim()) tries.push(cn[1]);
  if (!list.some((ans) => /[=＝]/.test(String(ans)))) {
    for (const t of [...tries]) {
      const m = t.match(/^\s*[a-zA-Z]\s*[=＝]\s*(.+)$/);
      if (m) tries.push(m[1]);
    }
  }
  const same = (t, ans) => normalizeAnswer(t) !== '' && normalizeAnswer(t) === normalizeAnswer(ans);
  return tries.some((t) => list.some((ans) => same(t, ans)) || (!copiedFromStem(t, stem) && list.some((ans) => matchOne(t, ans))));
}

/** 没判对时给一句有针对性的提示（值对了但没约分，或只是照抄了题干）；没有可说的返回空串。 */
export function fillHint(input, answers, { stem = '' } = {}) {
  const list = Array.isArray(answers) ? answers : [answers];
  const raw = String(input ?? '').replace(/[\u4e00-\u9fa5°㎡]+$/u, '') || String(input ?? '');
  if (!list.some((ans) => sameValue(raw, ans))) return '';
  if (copiedFromStem(raw, stem)) return '这是题目里原来的写法，要换成题目要求的形式';
  if (isUnreducedFraction(raw)) return '数值对了，但要约成最简分数';
  return '';
}
