// 填空题判分（浏览器与校验工具共用）。

/** 统一写法：全角转半角、去空格、统一运算符号。 */
export function normalizeAnswer(s) {
  let t = String(s ?? '').trim().toLowerCase();
  t = t.replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u3000/g, ' ');
  t = t
    .replace(/[×·∙⋅]/g, '*')
    .replace(/÷/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/[，、]/g, ',')
    .replace(/；/g, ';')
    .replace(/π/g, 'pi')
    .replace(/√/g, 'sqrt')
    .replace(/[。.]$/, '');
  t = t.replace(/\s+/g, '');
  return t;
}

/** 把 “3/4”“0.75”“75%”“-2”“1又1/2” 这类写法解析成数，解析不了返回 null。 */
export function parseNumeric(s) {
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

function matchOne(input, answer) {
  const a = normalizeAnswer(input);
  const b = normalizeAnswer(answer);
  if (!a) return false;
  if (a === b) return true;
  const na = parseNumeric(a);
  const nb = parseNumeric(b);
  if (na !== null && nb !== null) return Math.abs(na - nb) <= 1e-9 * Math.max(1, Math.abs(nb));
  return false;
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
