// 富文本渲染成 DOM，并把 ```plot / ```geo 代码块换成函数图像和几何示意图。
import katex from 'katex';
import { marked } from 'marked';
import { renderRich } from '../core/rich.js';
import { parsePlotSpec } from '../core/plotexpr.js';
import { parseGeo, renderGeoSVG } from '../core/geofig.js';

const CURVE_COLORS = ['#4cc4ff', '#ffd35c', '#ff5f9e', '#35f0b0'];

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style') el.setAttribute('style', v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) {
    if (c == null || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

/** 把一段 Markdown+LaTeX 渲染成 <div class="rich">。 */
export function rich(src, { inline = false, cls = '' } = {}) {
  const { html } = renderRich(src, { katex, marked, inline });
  const el = h(inline ? 'span' : 'div', { class: `rich ${cls}`.trim(), html });
  if (!inline) hydrate(el);
  return el;
}

function hydrate(root) {
  for (const code of root.querySelectorAll('pre > code.language-plot, pre > code.language-geo')) {
    const pre = code.parentElement;
    const fig = h('div', { class: 'fig' });
    try {
      if (code.classList.contains('language-plot')) {
        const canvas = h('canvas');
        fig.append(canvas);
        pre.replaceWith(fig);
        drawPlot(canvas, parsePlotSpec(code.textContent));
      } else {
        fig.innerHTML = renderGeoSVG(parseGeo(code.textContent));
        pre.replaceWith(fig);
      }
    } catch (e) {
      pre.replaceWith(h('p', { class: 'math-error' }, `图形无法显示：${e.message}`));
    }
  }
}

function niceStep(span, target = 7) {
  const raw = span / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  return (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
}
const fmt = (v) => String(Math.abs(v) < 1e-9 ? 0 : +v.toFixed(6));

/** a、b 之间是不是跳跃间断：不断对分，落差始终缩不小就是断开的，不能连竖线。 */
function isBreak(fn, a, b) {
  let ya = fn(a);
  let yb = fn(b);
  const gap = Math.abs(yb - ya);
  for (let i = 0; i < 24; i++) {
    const m = (a + b) / 2;
    const ym = fn(m);
    if (!Number.isFinite(ym)) return true;
    if (Math.abs(ym - ya) > Math.abs(yb - ym)) {
      b = m;
      yb = ym;
    } else {
      a = m;
      ya = ym;
    }
  }
  return Math.abs(yb - ya) > gap * 0.4;
}

/**
 * 曲线在 bad（无定义）与 good（有定义）之间断开时，找出定义域的边缘，
 * 返回从边缘走向 good 的一串加密的点，让 log、sqrt 这类曲线画到头。
 */
function towardEdge(fn, bad, good) {
  let edge = good;
  for (let i = 0; i < 40; i++) {
    const m = (bad + edge) / 2;
    if (Number.isFinite(fn(m))) edge = m;
    else bad = m;
  }
  const xs = [edge];
  for (let k = 30; k >= 1; k--) xs.push(edge + (good - edge) * 2 ** -k);
  return xs.filter((x) => Number.isFinite(fn(x)));
}

export function drawPlot(canvas, spec) {
  const W = 500;
  const H = 300;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.aspectRatio = `${W} / ${H}`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const [x0, x1] = spec.x;
  const STEPS = 480;
  const samples = spec.curves.map((c) => {
    const ys = new Float64Array(STEPS + 1);
    for (let i = 0; i <= STEPS; i++) ys[i] = c.fn(x0 + ((x1 - x0) * i) / STEPS);
    return ys;
  });
  let [y0, y1] = spec.y || [0, 0];
  if (!spec.y) {
    const all = samples.flatMap((ys) => [...ys].filter(Number.isFinite)).sort((a, b) => a - b);
    y0 = all[Math.floor(all.length * 0.03)] ?? -1;
    y1 = all[Math.ceil(all.length * 0.97) - 1] ?? 1;
    for (const p of spec.points) {
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    if (y1 - y0 < 1e-9) {
      y0 -= 1;
      y1 += 1;
    }
    const pad = (y1 - y0) * 0.12;
    y0 -= pad;
    y1 += pad;
  }
  const m = { l: 36, r: 12, t: 12, b: 24 };
  const X = (x) => m.l + ((x - x0) / (x1 - x0)) * (W - m.l - m.r);
  const Y = (y) => H - m.b - ((y - y0) / (y1 - y0)) * (H - m.t - m.b);

  ctx.font = '11px KaTeX_Main, "Times New Roman", serif';
  ctx.lineWidth = 1;
  const sx = niceStep(x1 - x0);
  const sy = niceStep(y1 - y0, 5);
  ctx.strokeStyle = 'rgba(165,178,255,0.12)';
  ctx.fillStyle = '#8087ad';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  for (let x = Math.ceil(x0 / sx) * sx; x <= x1 + 1e-9; x += sx) {
    ctx.beginPath();
    ctx.moveTo(X(x), m.t);
    ctx.lineTo(X(x), H - m.b);
    ctx.stroke();
    ctx.fillText(fmt(x), X(x), H - m.b + 5);
  }
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let y = Math.ceil(y0 / sy) * sy; y <= y1 + 1e-9; y += sy) {
    ctx.beginPath();
    ctx.moveTo(m.l, Y(y));
    ctx.lineTo(W - m.r, Y(y));
    ctx.stroke();
    ctx.fillText(fmt(y), m.l - 6, Y(y));
  }
  ctx.strokeStyle = 'rgba(200,208,255,0.55)';
  if (y0 <= 0 && y1 >= 0) {
    ctx.beginPath();
    ctx.moveTo(m.l, Y(0));
    ctx.lineTo(W - m.r, Y(0));
    ctx.stroke();
  }
  if (x0 <= 0 && x1 >= 0) {
    ctx.beginPath();
    ctx.moveTo(X(0), m.t);
    ctx.lineTo(X(0), H - m.b);
    ctx.stroke();
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(m.l, m.t, W - m.l - m.r, H - m.t - m.b);
  ctx.clip();
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  const jump = (y1 - y0) * 1.5;
  const xAt = (i) => x0 + ((x1 - x0) * i) / STEPS;
  samples.forEach((ys, k) => {
    ctx.strokeStyle = CURVE_COLORS[k % CURVE_COLORS.length];
    ctx.beginPath();
    const fn = spec.curves[k].fn;
    let pen = false;
    const go = (x, y) => {
      const py = Y(Math.max(y0 - (y1 - y0), Math.min(y1 + (y1 - y0), y)));
      if (pen) ctx.lineTo(X(x), py);
      else ctx.moveTo(X(x), py);
      pen = true;
    };
    for (let i = 0; i <= STEPS; i++) {
      const y = ys[i];
      const defined = Number.isFinite(y);
      const before = i > 0 && Number.isFinite(ys[i - 1]);
      if (i > 0 && defined !== before) {
        const xs = defined ? towardEdge(fn, xAt(i - 1), xAt(i)) : towardEdge(fn, xAt(i), xAt(i - 1)).reverse();
        for (const x of xs) go(x, fn(x));
      }
      if (!defined || (before && Math.abs(y - ys[i - 1]) > jump)) {
        pen = false;
        continue;
      }
      if (before && Math.abs(y - ys[i - 1]) > (y1 - y0) * 0.02 && isBreak(fn, xAt(i - 1), xAt(i))) pen = false;
      go(xAt(i), y);
    }
    ctx.stroke();
  });
  ctx.restore();

  const LEGEND_FONT = 'italic 12px KaTeX_Main, "Times New Roman", serif';
  const LABEL_FONT = '12px "PingFang SC", sans-serif';
  ctx.textBaseline = 'middle';
  // 已被占用的矩形 [左, 上, 右, 下]：图例、所有的点、已经放好的标签
  ctx.font = LEGEND_FONT;
  const taken = spec.curves.map((c, k) => [m.l + 6, m.t + 2 + k * 16, m.l + 36 + ctx.measureText('y = ' + c.expr).width, m.t + 18 + k * 16]);
  for (const p of spec.points) taken.push([X(p.x) - 4, Y(p.y) - 4, X(p.x) + 4, Y(p.y) + 4]);
  ctx.font = LABEL_FONT;
  for (const p of spec.points) {
    const px = X(p.x);
    const py = Y(p.y);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(px, py, 3.5, 0, Math.PI * 2);
    ctx.fill();
    if (!p.label) continue;
    const w = ctx.measureText(p.label).width;
    const sides = px < W * 0.6 ? [8, -8 - w] : [-8 - w, 8];
    const spots = [-10, 12].flatMap((dy) => sides.map((dx) => [px + dx, py + dy]));
    const box = ([x, y]) => [x - 1, y - 7, x + w + 1, y + 7];
    const cost = (spot) => {
      const [a, b, c, d] = box(spot);
      const outside = Math.max(0, 2 - a) + Math.max(0, c - W + 2) + Math.max(0, 2 - b) + Math.max(0, d - H + m.b);
      return outside * 20 + taken.reduce((sum, [l, t, r, u]) => sum + Math.max(0, Math.min(c, r) - Math.max(a, l)) * Math.max(0, Math.min(d, u) - Math.max(b, t)), 0);
    };
    const best = spots.reduce((x, y) => (cost(y) < cost(x) ? y : x));
    taken.push(box(best));
    ctx.textAlign = 'left';
    ctx.fillText(p.label, best[0], best[1]);
  }
  // 图例
  ctx.font = LEGEND_FONT;
  ctx.textAlign = 'left';
  spec.curves.forEach((c, k) => {
    const yy = m.t + 10 + k * 16;
    const text = 'y = ' + c.expr;
    const w = ctx.measureText(text).width;
    ctx.fillStyle = 'rgba(4,5,13,0.72)';
    ctx.fillRect(m.l + 6, yy - 8, w + 30, 16);
    ctx.fillStyle = CURVE_COLORS[k % CURVE_COLORS.length];
    ctx.fillRect(m.l + 10, yy - 1, 14, 2);
    ctx.fillText(text, m.l + 30, yy);
  });
}
