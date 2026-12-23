// 富文本渲染：Markdown + LaTeX（KaTeX）。浏览器与 Node 校验工具共用同一份代码，
// 保证“校验通过的内容”和“页面上显示的内容”走的是同一条管线。

const OPEN = '\uE000';
const CLOSE = '\uE001';

/** 把公式从 Markdown 里摘出来，换成占位符，避免 Markdown 把 _ * \ 等符号弄坏。 */
export function extractMath(src) {
  const items = [];
  const errors = [];
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const ch = src[i];
    if (ch === '`') {
      let j = i;
      while (j < n && src[j] === '`') j++;
      const ticks = src.slice(i, j);
      const end = src.indexOf(ticks, j);
      if (end === -1) {
        out += src.slice(i);
        break;
      }
      out += src.slice(i, end + ticks.length);
      i = end + ticks.length;
      continue;
    }
    if (ch === '\\' && src[i + 1] === '$') {
      out += '$';
      i += 2;
      continue;
    }
    if (ch === '$') {
      const display = src[i + 1] === '$';
      const start = i + (display ? 2 : 1);
      let j = start;
      let found = -1;
      while (j < n) {
        const c = src[j];
        if (c === '\\') {
          j += 2;
          continue;
        }
        if (c === '$') {
          if (!display) {
            found = j;
            break;
          }
          if (src[j + 1] === '$') {
            found = j;
            break;
          }
        }
        if (!display && c === '\n' && /^\s*\n/.test(src.slice(j + 1))) break;
        j++;
      }
      if (found === -1) {
        errors.push(`公式没有闭合（缺少 ${display ? '$$' : '$'}）：${src.slice(i, i + 50).replace(/\n/g, ' ')}`);
        out += '&#36;';
        i++;
        continue;
      }
      const tex = src.slice(start, found).trim();
      if (!tex) errors.push('出现了空公式 $$');
      items.push({ tex, display });
      out += OPEN + (items.length - 1) + CLOSE;
      i = found + (display ? 2 : 1);
      continue;
    }
    if (ch === '<') {
      out += '&lt;';
      i++;
      continue;
    }
    out += ch;
    i++;
  }
  return { text: out, items, errors };
}

const KATEX_MACROS = {
  '\\R': '\\mathbb{R}',
  '\\C': '\\mathbb{C}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\N': '\\mathbb{N}',
  '\\F': '\\mathbb{F}',
  '\\dd': '\\mathrm{d}',
};

export function renderTex(katex, tex, display) {
  return katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    strict: 'ignore',
    trust: false,
    macros: { ...KATEX_MACROS },
  });
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * 加粗自己处理：CommonMark 要求 ** 旁边是空格或标点才算边界，中文里
 * “**平行（或重合）**时”这样的写法会原样露出星号。代码片段里的 ** 不动。
 */
export function strongCjk(text) {
  return text.replace(/(`+)[\s\S]*?\1|\*\*(?=[^\s*])((?:(?!\*\*|\n[ \t]*\n)[\s\S])*?[^\s*]|[^\s*])\*\*/g, (m, ticks, body) => (ticks ? m : `<strong>${body}</strong>`));
}

/**
 * 渲染一段富文本。
 * @returns {{html: string, errors: string[]}}
 */
export function renderRich(src, { katex, marked, inline = false } = {}) {
  const { text, items, errors } = extractMath(String(src ?? ''));
  const md = strongCjk(text);
  let html = inline ? marked.parseInline(md, { gfm: true }) : marked.parse(md, { gfm: true });
  html = html.replace(/\uE000(\d+)\uE001/g, (_, k) => {
    const it = items[+k];
    try {
      return renderTex(katex, it.tex, it.display);
    } catch (e) {
      errors.push(`公式无法渲染：${String(e.message).replace(/^KaTeX parse error: /, '')} ← ${it.tex.slice(0, 80)}`);
      return `<code class="math-error">${escapeHtml(it.tex)}</code>`;
    }
  });
  return { html, errors };
}

/** 只检查公式是否都能渲染（校验工具用，比完整渲染快）。 */
export function checkMath(src, katex) {
  const { items, errors } = extractMath(String(src ?? ''));
  for (const it of items) {
    try {
      renderTex(katex, it.tex, it.display);
    } catch (e) {
      errors.push(`公式无法渲染：${String(e.message).replace(/^KaTeX parse error: /, '')} ← ${it.tex.slice(0, 80)}`);
    }
  }
  return { count: items.length, errors };
}
