// 函数图像小组件用的表达式编译器（浏览器与校验工具共用）。
// 支持： + - * / ^ 、括号、隐式乘法（2x、2(x+1)、x sin(x)）、常数 pi/π/e、
// 函数 sin cos tan asin acos atan sinh cosh tanh exp ln lg log2 sqrt cbrt abs floor ceil sign，以及 min(a,b) max(a,b)。

const FUNCS = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan,
  asin: Math.asin, acos: Math.acos, atan: Math.atan,
  arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
  exp: Math.exp, ln: Math.log, lg: Math.log10, log2: Math.log2,
  sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
  floor: Math.floor, ceil: Math.ceil, sign: Math.sign,
};
const FUNCS2 = { min: Math.min, max: Math.max };
const CONSTS = { pi: Math.PI, 'π': Math.PI, e: Math.E };

function tokenize(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      const v = Number(src.slice(i, j));
      if (Number.isNaN(v)) throw new Error(`无法识别的数字 “${src.slice(i, j)}”`);
      tokens.push({ t: 'num', v });
      i = j;
      continue;
    }
    if (/[a-zA-Zπ]/.test(c)) {
      let j = i;
      while (j < src.length && /[a-zA-Z0-9π]/.test(src[j])) j++;
      let word = src.slice(i, j);
      // 把 “xsin” 之类拆开：优先匹配函数名，否则按单个字母处理
      while (word.length) {
        let matched = null;
        for (const name of [...Object.keys(FUNCS), ...Object.keys(FUNCS2), 'pi']) {
          if (word.startsWith(name) && (!matched || name.length > matched.length)) matched = name;
        }
        if (matched && (matched in FUNCS || matched in FUNCS2)) {
          tokens.push({ t: 'fn', v: matched });
          word = word.slice(matched.length);
        } else if (matched === 'pi') {
          tokens.push({ t: 'const', v: 'pi' });
          word = word.slice(2);
        } else {
          const ch = word[0];
          if (ch === 'x') tokens.push({ t: 'x' });
          else if (ch in CONSTS) tokens.push({ t: 'const', v: ch });
          else if (word.startsWith('log')) throw new Error('log 有歧义，请写 ln（自然对数）、lg（常用对数）或 log2');
          else throw new Error(`无法识别的符号 “${word}”（自变量只能是 x）`);
          word = word.slice(1);
        }
      }
      i = j;
      continue;
    }
    if ('+-*/^(),'.includes(c)) {
      tokens.push({ t: c });
      i++;
      continue;
    }
    throw new Error(`无法识别的字符 “${c}”`);
  }
  return tokens;
}

/** 把表达式编译成 x => number。 */
export function compileExpr(src) {
  const tokens = tokenize(src);
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];
  const expect = (t) => {
    const tk = next();
    if (!tk || tk.t !== t) throw new Error(`这里应该是 “${t}”`);
  };

  function parseExpr() {
    let left = parseTerm();
    while (peek() && (peek().t === '+' || peek().t === '-')) {
      const op = next().t;
      const right = parseTerm();
      const l = left;
      left = op === '+' ? (x) => l(x) + right(x) : (x) => l(x) - right(x);
    }
    return left;
  }
  function startsFactor(tk) {
    return tk && (tk.t === 'num' || tk.t === 'x' || tk.t === 'const' || tk.t === 'fn' || tk.t === '(');
  }
  function parseTerm() {
    let left = parseUnary();
    for (;;) {
      const tk = peek();
      if (tk && (tk.t === '*' || tk.t === '/')) {
        next();
        const right = parseUnary();
        const l = left;
        left = tk.t === '*' ? (x) => l(x) * right(x) : (x) => l(x) / right(x);
      } else if (startsFactor(tk)) {
        const right = parsePower();
        const l = left;
        left = (x) => l(x) * right(x);
      } else break;
    }
    return left;
  }
  function parseUnary() {
    if (peek() && peek().t === '-') {
      next();
      const v = parseUnary();
      return (x) => -v(x);
    }
    if (peek() && peek().t === '+') {
      next();
      return parseUnary();
    }
    return parsePower();
  }
  function parsePower() {
    const base = parseAtom();
    if (peek() && peek().t === '^') {
      next();
      const exp = parseUnary();
      return (x) => Math.pow(base(x), exp(x));
    }
    return base;
  }
  function parseAtom() {
    const tk = next();
    if (!tk) throw new Error('表达式不完整');
    if (tk.t === 'num') return () => tk.v;
    if (tk.t === 'x') return (x) => x;
    if (tk.t === 'const') return () => CONSTS[tk.v];
    if (tk.t === '(') {
      const v = parseExpr();
      expect(')');
      return v;
    }
    if (tk.t === 'fn') {
      expect('(');
      const a = parseExpr();
      if (tk.v in FUNCS2) {
        expect(',');
        const b = parseExpr();
        expect(')');
        const f2 = FUNCS2[tk.v];
        return (x) => f2(a(x), b(x));
      }
      expect(')');
      const f = FUNCS[tk.v];
      return (x) => f(a(x));
    }
    throw new Error(`这里不应该出现 “${tk.t}”`);
  }

  const fn = parseExpr();
  if (pos < tokens.length) throw new Error('表达式末尾有多余内容');
  return fn;
}

/**
 * 解析 ```plot 代码块：
 *   y = x^2 - 2x - 3
 *   y = 2x + 1
 *   x: -3, 5
 *   y: -5, 8          （可省略，自动取范围）
 *   点: (1, -4) 顶点   （可省略，可多行）
 */
export function parsePlotSpec(src) {
  const spec = { curves: [], points: [], x: [-5, 5], y: null };
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    let m;
    if ((m = line.match(/^y\s*=\s*(.+)$/i))) {
      spec.curves.push({ expr: m[1].trim(), fn: compileExpr(m[1]) });
    } else if ((m = line.match(/^([xy])\s*[:：]\s*(-?[\d.]+)\s*[,，]\s*(-?[\d.]+)$/i))) {
      const lo = Number(m[2]);
      const hi = Number(m[3]);
      if (!(lo < hi)) throw new Error(`范围写反了：${line}`);
      spec[m[1].toLowerCase()] = [lo, hi];
    } else if ((m = line.match(/^点\s*[:：]\s*[(（]\s*(-?[\d.]+)\s*[,，]\s*(-?[\d.]+)\s*[)）]\s*(.*)$/))) {
      spec.points.push({ x: Number(m[1]), y: Number(m[2]), label: m[3].trim() });
    } else {
      throw new Error(`看不懂这一行：${line}`);
    }
  }
  if (!spec.curves.length) throw new Error('plot 块里至少要有一条 y = … 曲线');
  if (spec.curves.length > 4) throw new Error('一个 plot 块最多 4 条曲线');
  return spec;
}
