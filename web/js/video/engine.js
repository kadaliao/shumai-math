// 视频动画引擎。
//
// 每个场景的 draw(s) 只运行一次，把“什么时刻发生什么”记到时间轨道上；
// 之后任意时刻 t 的画面都由轨道直接算出，所以可以随意拖动进度、暂停和逐帧导出。
// 几何图形画在 canvas 上，文字和公式是叠在上面的 DOM。画布的设计尺寸固定为 1280×720。
import katex from 'katex';

import { makeProps } from './props.js';

export const W = 1280;
export const H = 720;

/* ───────────── 小工具 ───────────── */

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const range = (n, m, step = 1) => {
  const [a, b] = m == null ? [0, n] : [n, m];
  const out = [];
  for (let v = a; step > 0 ? v < b - 1e-9 : v > b + 1e-9; v += step) out.push(+v.toFixed(10));
  return out;
};
/** 固定种子的随机数：rnd(7) 返回一个函数，每次调用给出 [0,1) 里的下一个数 */
export const rnd = (seed = 1) => {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const EASE = {
  lin: (p) => p,
  io: (p) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2),
  out: (p) => 1 - (1 - p) ** 3,
  in: (p) => p * p * p,
  back: (p) => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2,
};

export const COLORS = {
  ink: '#eceeff',
  dim: '#aab0d4',
  faint: '#5d6488',
  violet: '#b497ff',
  green: '#35f0b0',
  blue: '#4cc4ff',
  gold: '#ffd35c',
  pink: '#ff5f9e',
  orange: '#ff9950',
  lime: '#c6f25a',
  red: '#ff6f86',
  bg: '#05060f',
};

const hex = (c) => {
  const h = c.length === 4 ? c.replace(/[0-9a-f]/gi, '$&$&') : c;
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
};
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${+a.toFixed(3)})`;

/** 函数、可变数、普通值都取成当前的值 */
const val = (v) => (v instanceof Num ? v.v : typeof v === 'function' ? val(v()) : v);
const pt = (p) => {
  const q = val(p);
  return Array.isArray(q) ? q.map(val) : q;
};
const mix = (a, b, p) => {
  a = val(a);
  b = val(b);
  if (typeof a === 'number') return a + (b - a) * p;
  if (Array.isArray(a)) return a.map((v, i) => mix(v, b[i], p));
  return p < 0.5 ? a : b;
};

/** 一条时间轨道：初值加上一串按时间排开的过渡 */
class Track {
  constructor(base) {
    this.base = base;
    this.segs = [];
  }
  add(t0, d, to, ease = 'io') {
    this.segs.push({ t0, t1: t0 + d, to, ease: EASE[ease] || EASE.io });
    this.ready = false;
    return this;
  }
  upto(n, t) {
    let v = this.base;
    for (let i = 0; i < n; i++) {
      const s = this.segs[i];
      if (t < s.t0) break;
      v = t >= s.t1 ? s.to : mix(s.from, s.to, s.ease((t - s.t0) / (s.t1 - s.t0)));
    }
    return v;
  }
  at(t) {
    if (!this.ready) {
      this.segs = this.segs.map((s, i) => [s, i]).sort((a, b) => a[0].t0 - b[0].t0 || a[1] - b[1]).map((x) => x[0]);
      this.segs.forEach((s, i) => (s.from = this.upto(i, s.t0)));
      this.ready = true;
    }
    return this.upto(this.segs.length, t);
  }
}

/** 会随时间变化的数。图形的坐标、半径、函数里都可以直接用它 */
export class Num {
  constructor(s, v, knob) {
    this.s = s;
    this.track = new Track(v);
    this.knob = knob || null;
    this.over = null;
  }
  get v() {
    return this.over ?? this.track.at(this.s.now);
  }
  to(v, d = 1, o = {}) {
    this.s.tween(this.track, v, d, o);
    return this;
  }
  set(v) {
    return this.to(v, 0);
  }
}

/* ───────────── 图形的共同行为 ───────────── */

class Obj {
  constructor(s, o = {}) {
    this.s = s;
    this.opt = o;
    this.kids = [];
    this.sig = [];
    this.tr = {
      o: new Track(0), // 不透明度
      p: new Track(1), // 画出的比例
      c: new Track(s.col(o.c ?? 'ink')),
      k: new Track(1), // 强调时的放大
      z: new Track(1), // 缩放
      r: new Track(0), // 旋转（弧度）
      mv: new Track([0, 0, 0]), // 平移（所在坐标系的单位）
    };
    s.objs.push(this);
  }
  g(name) {
    return this.tr[name].at(this.s.now);
  }
  tw(name, to, d, o) {
    this.s.tween(this.tr[name], to, d, o);
    return this;
  }
  each(fn) {
    this.kids.forEach(fn);
    return this;
  }
  /** 淡入 */
  show(d = 0.5, o = {}) {
    this.tw('o', o.o ?? 1, d, { ease: 'out', ...o });
    return this.each((k) => k.show(d, o));
  }
  /** 淡出 */
  hide(d = 0.4, o = {}) {
    this.tw('o', 0, d, { ease: 'out', ...o });
    return this.each((k) => k.hide(d, o));
  }
  /** 沿着线条画出来 */
  draw(d = 1, o = {}) {
    this.tw('p', 0, 0, o).tw('o', 1, 0, o).tw('p', 1, d, { ease: 'io', ...o });
    return this.each((k) => k.show(Math.min(0.5, d), { ...o, delay: (o.delay || 0) + d * 0.7 }));
  }
  /** 弹出来 */
  pop(d = 0.5, o = {}) {
    this.tw('z', 0.3, 0, o).tw('o', 1, d * 0.4, { ease: 'out', ...o }).tw('z', 1, d, { ease: 'back', ...o });
    return this.each((k) => k.show(d, { ...o, delay: (o.delay || 0) + d * 0.4 }));
  }
  /** 变暗，让别的东西成为主角 */
  dim(v = 0.25, d = 0.4, o = {}) {
    this.tw('o', v, d, o);
    return this.each((k) => k.dim(v, d, o));
  }
  undim(d = 0.4, o = {}) {
    return this.dim(1, d, o);
  }
  color(c, d = 0.4, o = {}) {
    this.tw('c', this.s.col(c), d, o);
    return this;
  }
  /** 放大一下再回来 */
  pulse(d = 0.7, o = {}) {
    const big = o.by ?? 1.3;
    const delay = o.delay || 0;
    return this.tw('k', big, d * 0.4, { ease: 'out', delay }).tw('k', 1, d * 0.6, { delay: delay + d * 0.4 });
  }
  /** 平移 [dx, dy]，相对最初的位置 */
  move(v, d = 1, o = {}) {
    this.tw('mv', [v[0], v[1], v[2] || 0], d, o);
    return this;
  }
  /** 绕 pivot 旋转到某个角度（弧度，数学坐标系里逆时针为正） */
  turn(a, d = 1, o = {}) {
    if (o.about) this.pivot = o.about;
    return this.tw('r', a, d, o);
  }
  scale(v, d = 1, o = {}) {
    if (o.about) this.pivot = o.about;
    return this.tw('z', v, d, o);
  }
  /** 一个光点沿着线条跑过去 */
  signal(d = 0.9, o = {}) {
    const t0 = this.s.t + (o.delay || 0);
    this.sig.push({ t0, d, c: o.c ? hex(this.s.col(o.c, true)) : null, back: o.back });
    this.s.touch(t0 + d, t0);
    return this;
  }
}

/** 把几个对象当成一个来操作；gap 让它们依次出场 */
class Group {
  constructor(s, list) {
    this.s = s;
    this.list = list.flat(9);
  }
}
for (const m of ['show', 'hide', 'draw', 'pop', 'dim', 'undim', 'color', 'pulse', 'move', 'turn', 'scale', 'signal', 'fill']) {
  Group.prototype[m] = function (...a) {
    const lastObj = a[a.length - 1];
    const o = lastObj && typeof lastObj === 'object' && !Array.isArray(lastObj) ? a.pop() : {};
    // 省略掉的位置参数保持默认
    this.list.forEach((x, i) => {
      const oo = { ...o, delay: (o.delay || 0) + (o.gap || 0) * i };
      if (typeof x[m] === 'function') callWithOpts(x, m, a, oo);
    });
    return this;
  };
}
const ARITY = { show: 1, hide: 1, draw: 1, pop: 1, dim: 2, undim: 1, color: 2, pulse: 1, move: 2, turn: 2, scale: 2, signal: 1, fill: 2 };
function callWithOpts(x, m, a, o) {
  const args = [...a];
  while (args.length < ARITY[m]) args.push(undefined);
  x[m](...args, o);
}

/* ───────────── 画线 ───────────── */

function strokePath(ctx, pts, p, c, a, w, dash, glow = 1) {
  if (pts.length < 2 || a <= 0.003 || p <= 0) return null;
  let run = pts;
  if (p < 1) {
    let L = 0;
    const seg = [];
    for (let i = 1; i < pts.length; i++) {
      const d = pts[i] && pts[i - 1] ? Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) : 0;
      seg.push(d);
      L += d;
    }
    let left = L * p;
    run = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const d = seg[i - 1];
      if (left >= d) run.push(pts[i]);
      else {
        if (pts[i] && pts[i - 1] && d > 0) run.push([lerp(pts[i - 1][0], pts[i][0], left / d), lerp(pts[i - 1][1], pts[i][1], left / d)]);
        break;
      }
      left -= d;
    }
  }
  ctx.beginPath();
  let pen = false;
  for (const q of run) {
    if (!q) pen = false;
    else if (pen) ctx.lineTo(q[0], q[1]);
    else {
      ctx.moveTo(q[0], q[1]);
      pen = true;
    }
  }
  ctx.lineCap = dash ? 'butt' : 'round';
  ctx.lineJoin = 'round';
  if (glow > 0 && !dash) {
    ctx.strokeStyle = rgba(c, a * 0.14 * glow);
    ctx.lineWidth = w * 3.6;
    ctx.stroke();
  }
  ctx.setLineDash(dash ? [w * 2.6, w * 2.6] : []);
  ctx.strokeStyle = rgba(c, a);
  ctx.lineWidth = w;
  ctx.stroke();
  ctx.setLineDash([]);
  return run;
}

function glowDot(ctx, x, y, r, c, a) {
  if (a <= 0.003) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
  g.addColorStop(0, rgba(c, 0.42 * a));
  g.addColorStop(1, rgba(c, 0));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.4, 0, 7);
  ctx.fill();
  ctx.fillStyle = rgba(c, a);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${0.55 * a})`;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.45, 0, 7);
  ctx.fill();
}

function arrowHead(ctx, run, c, a, w, size) {
  const n = run.length;
  const tip = run[n - 1];
  let j = n - 2;
  while (j > 0 && Math.hypot(tip[0] - run[j][0], tip[1] - run[j][1]) < size * 0.6) j--;
  const an = Math.atan2(tip[1] - run[j][1], tip[0] - run[j][0]);
  ctx.fillStyle = rgba(c, a);
  ctx.beginPath();
  ctx.moveTo(tip[0] + Math.cos(an) * w, tip[1] + Math.sin(an) * w);
  ctx.lineTo(tip[0] - size * Math.cos(an - 0.42), tip[1] - size * Math.sin(an - 0.42));
  ctx.lineTo(tip[0] - size * Math.cos(an + 0.42), tip[1] - size * Math.sin(an + 0.42));
  ctx.closePath();
  ctx.fill();
}

/** 由一串点构成的图形：线段、折线、多边形、圆、曲线都是它 */
class Path extends Obj {
  constructor(f, pts, o = {}) {
    super(f.s, o);
    this.f = f;
    this.src = new Track(pts);
    this.pivot = o.pivot || null;
  }
  raw() {
    const p = val(this.src.at(this.s.now));
    return p.map((q) => (q == null ? null : pt(q)));
  }
  /** 套上自己的平移、旋转、缩放，再变成屏幕坐标 */
  pixels(raw = this.raw()) {
    const r = this.g('r');
    const z = this.g('z');
    const mv = this.g('mv');
    const plain = !r && z === 1 && !mv[0] && !mv[1] && !mv[2];
    if (plain) return raw.map((q) => q && this.f.P(q));
    let c = this.pivot && pt(this.pivot);
    if (!c) {
      const ok = raw.filter(Boolean);
      c = ok[0].map((_, i) => (Math.min(...ok.map((q) => q[i])) + Math.max(...ok.map((q) => q[i]))) / 2);
    }
    const sn = Math.sin(this.f.flip ? -r : r);
    const cs = Math.cos(r);
    return raw.map((q) => {
      if (!q) return null;
      const x = (q[0] - c[0]) * z;
      const y = (q[1] - c[1]) * z;
      const out = [c[0] + x * cs - y * sn + mv[0], c[1] + x * sn + y * cs + mv[1]];
      if (q.length > 2) out.push(c[2] + (q[2] - c[2]) * z + mv[2]);
      return this.f.P(out);
    });
  }
  /** 填充：给数字就改浓淡，给颜色就换色并填满一些 */
  fill(v, d = 0.4, o = {}) {
    if (!this.tr.f) this.tr.f = new Track(typeof this.opt.fill === 'number' ? this.opt.fill : this.opt.fill ? 0.2 : 0);
    if (typeof v !== 'number') this.color(v, d, o);
    return this.tw('f', typeof v === 'number' ? v : (o.a ?? 0.5), d, o);
  }
  /** 变形成另一组点（点数要相同） */
  become(pts, d = 1, o = {}) {
    this.s.tween(this.src, pts, d, o);
    return this;
  }
  paint(ctx) {
    const a = this.g('o');
    if (a <= 0.003) return;
    const o = this.opt;
    const c = this.g('c');
    const p = this.g('p');
    const w = (o.w ?? 4) * this.g('k');
    const pts = this.pixels();
    if (o.closed && pts.length > 2) {
      // 宽或高拖到 0 的长方形不画，免得剩一条线
      if (o.box && [0, 1].some((k) => Math.max(...pts.map((q) => q[k])) - Math.min(...pts.map((q) => q[k])) < 0.6)) return;
      pts.push(pts[0]);
    }
    ctx.save();
    if (o.clip && this.f.box) {
      const b = this.f.box;
      ctx.beginPath();
      ctx.rect(b[0] - 3, b[1] - 3, b[2] + 6, b[3] + 6);
      ctx.clip();
    }
    const fill = this.tr.f ? this.g('f') : val(o.fill);
    if (fill) {
      ctx.beginPath();
      let pen = false;
      for (const q of pts) {
        if (!q) pen = false;
        else if (pen) ctx.lineTo(q[0], q[1]);
        else {
          ctx.moveTo(q[0], q[1]);
          pen = true;
        }
      }
      ctx.closePath();
      ctx.fillStyle = rgba(o.fc ? hex(this.s.col(o.fc, true)) : c, a * (fill === true ? 0.2 : fill) * clamp(p * 1.6 - 0.6 + (p >= 1 ? 1 : 0)));
      ctx.fill();
    }
    if (o.w !== 0) {
      const run = strokePath(ctx, pts, p, c, a * (o.a ?? 1), w, o.dash, o.glow ?? 1);
      if (o.head && run && run.length > 1 && run[run.length - 1]) {
        arrowHead(ctx, run, c, a, w, o.head === true ? 9 + w * 2.6 : o.head);
        if (o.both) arrowHead(ctx, [...run].reverse(), c, a, w, 9 + w * 2.6);
      }
    }
    this.paintSignals(ctx, pts.filter(Boolean), c, a, w);
    ctx.restore();
  }
  paintSignals(ctx, pts, c, a, w) {
    for (const s of this.sig) {
      const p = (this.s.now - s.t0) / s.d;
      if (p < 0 || p > 1) continue;
      const q = EASE.io(s.back ? 1 - p : p);
      const L = [0];
      for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      const total = L[L.length - 1];
      const at = (u) => {
        const l = clamp(u) * total;
        let i = 1;
        while (i < L.length - 1 && L[i] < l) i++;
        const k = (l - L[i - 1]) / (L[i] - L[i - 1] || 1);
        return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
      };
      const fade = Math.min(1, p * 8, (1 - p) * 8) * a;
      for (let j = 9; j >= 0; j--) {
        const [x, y] = at(q - (s.back ? -1 : 1) * j * 0.012);
        glowDot(ctx, x, y, Math.max(3, w * 1.5) * (1 - j * 0.07), s.c || c, fade * (1 - j / 10) ** 1.6);
      }
    }
  }
}

class Dot extends Obj {
  constructor(f, p, o = {}) {
    super(f.s, o);
    this.f = f;
    this.src = new Track(p);
  }
  pos() {
    const q = pt(this.src.at(this.s.now));
    const mv = this.g('mv');
    return this.f.P(Array.isArray(q) ? q.map((v, i) => v + (mv[i] || 0)) : q + mv[0]);
  }
  /** 移到新的位置 */
  to(p, d = 1, o = {}) {
    this.s.tween(this.src, p, d, o);
    return this;
  }
  paint(ctx) {
    const a = this.g('o');
    if (a <= 0.003) return;
    const [x, y] = this.pos();
    const r = (this.opt.r ?? 8) * this.g('k') * this.g('z');
    if (this.opt.hollow) {
      ctx.fillStyle = COLORS.bg;
      ctx.strokeStyle = rgba(this.g('c'), a);
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
      ctx.stroke();
    } else glowDot(ctx, x, y, r, this.g('c'), a);
  }
}

/* ───────────── 文字与公式 ───────────── */

const TEX_MACROS = {
  '\\R': '\\mathbb{R}',
  '\\C': '\\mathbb{C}',
  '\\Z': '\\mathbb{Z}',
  '\\Q': '\\mathbb{Q}',
  '\\N': '\\mathbb{N}',
  '\\F': '\\mathbb{F}',
  '\\dd': '\\mathrm{d}',
  '\\p': '\\htmlClass{vp-#1}{#2}', // \p{名字}{内容}：给公式的一部分起名
};
// \gold{…}、\pink{…} 这类颜色命令
const tint = (tex) => tex.replace(/\\(violet|green|blue|gold|pink|orange|lime|red)(?=\s*\{)/g, (_, n) => `\\textcolor{${COLORS[n]}}`);

export const renderTex = (tex, display = false) =>
  katex.renderToString(tint(tex), { displayMode: display, throwOnError: true, strict: 'ignore', trust: true, macros: { ...TEX_MACROS } });

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** “文字 $公式$ **粗体**” → HTML */
export function labelHTML(str) {
  return String(str)
    .split(/(\$[^$]+\$)/)
    .map((s) => (s.length > 2 && s[0] === '$' ? renderTex(s.slice(1, -1)) : esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>')))
    .join('');
}

const DIR = { c: [0, 0], up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0], ul: [-1, -1], ur: [1, -1], dl: [-1, 1], dr: [1, 1] };

class Label extends Obj {
  constructor(f, str, p, o = {}) {
    super(f.s, o);
    this.f = f;
    this.str = str;
    this.src = new Track(p);
    this.parts = new Map();
    this.dir = DIR[o.dir || 'c'];
    this.size = o.size ?? 34;
    if (typeof this.size !== 'number') throw new Error('文字的 size 要是固定的数，想变大变小用 scale');
    this.el = null;
  }
  /** 公式里用 \p{名字}{…} 标出的一部分 */
  part(name) {
    if (!this.parts.has(name)) this.parts.set(name, new Part(this, name));
    return this.parts.get(name);
  }
  to(p, d = 1, o = {}) {
    this.s.tween(this.src, p, d, o);
    return this;
  }
  /** 从左往右写出来 */
  write(d = 1.2, o = {}) {
    return this.tw('p', 0, 0, o).tw('o', 1, 0, o).tw('p', 1, d, { ease: 'lin', ...o });
  }
  draw(d, o) {
    return this.write(d, o);
  }
  /** 换成别的文字，返回新的文字对象 */
  set(str, d = 0.4, o = {}) {
    const n = new Label(this.f, str, () => this.src.at(this.s.now), { ...this.opt, ...o });
    this.hide(d);
    n.show(d);
    return n;
  }
  /** 公式变形：同名的部分飞到新位置，其余的淡出淡入 */
  become(next, d = 1.1, o = {}) {
    const t0 = this.s.t + (o.delay || 0);
    this.morphOut = { t0, d, to: next };
    next.morphIn = { t0, d, from: this };
    next.tr.o.add(t0, 0, 1);
    this.tr.o.add(t0 + d, 0, 0);
    this.s.touch(t0 + d, t0);
    return next;
  }
  mount(root) {
    const el = document.createElement('div');
    el.className = `v-label ${this.opt.font ? 'is-' + this.opt.font : ''} ${this.opt.bg ? 'has-bg' : ''}`;
    el.style.fontSize = this.size + 'px';
    if (this.opt.width) {
      el.style.width = this.opt.width + 'px';
      el.style.whiteSpace = 'normal';
    }
    if (this.opt.align) el.style.textAlign = this.opt.align;
    if (this.opt.weight) el.style.fontWeight = this.opt.weight;
    this.el = el;
    this.html = null;
    this.write_(val(this.str));
    root.append(el);
  }
  write_(str) {
    if (str === this.html) return;
    this.html = str;
    this.el.innerHTML = labelHTML(str);
    this.partEls = new Map();
    for (const e of this.el.querySelectorAll('[class*="vp-"]')) {
      const name = [...e.classList].find((c) => c.startsWith('vp-')).slice(3);
      e.style.display = 'inline-block';
      if (!this.partEls.has(name)) this.partEls.set(name, []);
      this.partEls.get(name).push(e);
    }
    this.tinted = [...this.el.querySelectorAll('[style*="color"]')].filter((e) => !e.closest('[class*="vp-"]'));
    this.box = null;
  }
  /** 量出自己和各部分的大小、位置（设计坐标，相对自己的中心） */
  measure(scale) {
    const old = this.el.style.transform;
    this.el.style.transform = 'none';
    const R = this.el.getBoundingClientRect();
    this.box = { w: R.width / scale, h: R.height / scale, parts: new Map() };
    for (const [name, els] of this.partEls)
      this.box.parts.set(name, els.map((e) => {
        const t = e.style.transform;
        e.style.transform = 'none';
        const q = e.getBoundingClientRect();
        e.style.transform = t;
        return [(q.left + q.width / 2 - R.left - R.width / 2) / scale, (q.top + q.height / 2 - R.top - R.height / 2) / scale];
      }));
    this.el.style.transform = old;
  }
  anchor() {
    let q = pt(this.src.at(this.s.now));
    const mv = this.g('mv');
    q = Array.isArray(q) ? q.map((v, i) => v + (mv[i] || 0)) : q + mv[0];
    const [x, y] = this.f.P(q);
    const gap = this.opt.gap ?? 14;
    return [x + this.dir[0] * gap, y + this.dir[1] * gap];
  }
  /** 中心的屏幕坐标 */
  center() {
    const [x, y] = this.anchor();
    return [x + (this.dir[0] * this.box.w) / 2, y + (this.dir[1] * this.box.h) / 2];
  }
  paintDOM(scale) {
    const el = this.el;
    const a = this.g('o');
    if (a <= 0.003) {
      if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden';
      return;
    }
    el.style.visibility = 'visible';
    if (typeof this.str === 'function' || this.str instanceof Num) this.write_(val(this.str));
    if (!this.box) this.measure(scale);
    const [x, y] = this.center();
    const k = this.g('k') * this.g('z');
    const r = this.g('r');
    el.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) translate(-50%,-50%)${r ? ` rotate(${(-r).toFixed(4)}rad)` : ''}${k !== 1 ? ` scale(${k.toFixed(4)})` : ''}`;
    el.style.opacity = a.toFixed(3);
    const p = this.g('p');
    el.style.clipPath = p < 1 ? `inset(-20% ${((1 - p) * 100).toFixed(1)}% -20% -5%)` : '';
    // 变形
    const now = this.s.now;
    const c = this.g('c');
    let body = 1;
    const away = new Map();
    const mi = this.morphIn;
    const mo = this.morphOut;
    if (mi && now < mi.t0 + mi.d && mi.from.el) {
      const q = clamp((now - mi.t0) / mi.d);
      const e = EASE.io(q);
      body = clamp(q * 2.2 - 1.2);
      if (!mi.from.box) mi.from.measure(scale);
      const fc = mi.from.center();
      const zf = mi.from.size / this.size;
      for (const [name, at] of this.box.parts) {
        const src = mi.from.box.parts.get(name);
        if (!src) continue;
        away.set(name, at.map((v, i) => {
          const s = src[Math.min(i, src.length - 1)];
          return { x: (fc[0] + s[0] - x - v[0]) * (1 - e), y: (fc[1] + s[1] - y - v[1]) * (1 - e), z: lerp(zf, 1, e) };
        }));
      }
    } else if (mo && now >= mo.t0) {
      const q = clamp((now - mo.t0) / mo.d);
      body = clamp(1 - q * 2.4);
      for (const name of this.box.parts.keys()) if (mo.to.partEls?.has(name)) away.set(name, null);
    }
    el.style.color = rgba(c, body);
    for (const e of this.tinted) e.style.opacity = body < 1 ? body : '';
    for (const [name, els] of this.partEls) {
      const P = this.parts.get(name);
      const fly = away.get(name);
      els.forEach((e, i) => {
        const pc = P?.color_();
        const po = fly === null ? 0 : (P ? P.g('o') : 1) * (away.has(name) ? 1 : body);
        const pk = P ? P.g('k') : 1;
        e.style.color = rgba(pc || c, 1);
        e.style.opacity = po;
        const f = fly && fly[i];
        e.style.transform = f || pk !== 1 ? `translate(${(f ? f.x : 0).toFixed(2)}px,${(f ? f.y : 0).toFixed(2)}px) scale(${((f ? f.z : 1) * pk).toFixed(4)})` : '';
      });
    }
  }
  paint() {}
}

class Part extends Obj {
  constructor(label, name) {
    super(label.s, {});
    this.label = label;
    this.name = name;
    this.tr.o = new Track(1);
    this.tr.c = new Track(null);
  }
  color_() {
    return this.g('c');
  }
  color(c, d = 0.4, o = {}) {
    // 第一次上色：从公式本身的颜色过渡过去
    if (!this.tr.c.segs.length) this.tr.c.base = this.label.tr.c.base;
    return super.color(c, d, o);
  }
  /** 一开始就藏起来，之后用 show() 显示 */
  hidden() {
    this.tr.o.base = 0;
    return this;
  }
  paint() {}
}

/* ───────────── 坐标系 ───────────── */

const circlePts = (c, r, a0 = 0, a1 = Math.PI * 2, n = 96) => () => {
  const [x, y] = pt(c);
  const R = val(r);
  const A = val(a0);
  const B = val(a1);
  return range(n + 1).map((i) => {
    const t = lerp(A, B, i / n);
    return [x + R * Math.cos(t), y + R * Math.sin(t)];
  });
};

/** 坐标系的公共部分：把数学坐标变成屏幕坐标，并提供各种图形 */
class Frame {
  constructor(s) {
    this.s = s;
  }
  P(p) {
    return typeof p === 'number' ? [p, H / 2] : [p[0], p[1]];
  }
  /** 折线 */
  path(pts, o = {}) {
    return new Path(this, pts, o);
  }
  line(a, b, o = {}) {
    return this.withLabel(new Path(this, () => [pt(a), pt(b)], o), o, () => mix(pt(a), pt(b), 0.5));
  }
  arrow(a, b, o = {}) {
    return this.withLabel(new Path(this, () => [pt(a), pt(b)], { head: true, w: 4.5, ...o }), o, () => mix(pt(a), pt(b), 0.5));
  }
  /** 多边形；pts 里的坐标可以是会变的数 */
  poly(pts, o = {}) {
    return new Path(this, pts, { closed: true, ...o });
  }
  /** 左下角 (x,y)、宽 w、高 h 的矩形 */
  rect(x, y, w, h, o = {}) {
    return this.poly(() => {
      const [X, Y, A, B] = [x, y, w, h].map(val);
      return [[X, Y], [X + A, Y], [X + A, Y + B], [X, Y + B]];
    }, { box: true, ...o });
  }
  circle(c, r, o = {}) {
    return new Path(this, circlePts(c, r), { pivot: c, ...o });
  }
  arc(c, r, a0, a1, o = {}) {
    return new Path(this, circlePts(c, r, a0, a1), { pivot: c, ...o });
  }
  /** 扇形 */
  sector(c, r, a0, a1, o = {}) {
    const arc = circlePts(c, r, a0, a1, 48);
    return new Path(this, () => [pt(c), ...arc()], { closed: true, fill: 0.35, w: 3, ...o });
  }
  dot(p, o = {}) {
    const d = new Dot(this, p, o);
    if (o.label) d.kids.push((d.label = this.label(o.label, () => pt(d.src.at(this.s.now)), { size: 36, dir: 'ur', gap: 10, c: o.c, ...o.lab, dir: o.dir || 'ur' })));
    return d;
  }
  label(str, p, o = {}) {
    return new Label(this, str, p, o);
  }
  /** 纯公式，不用写 $ */
  tex(tex, p, o = {}) {
    const wrap = (t) => (t ? `$${t}$` : '');
    const f = typeof tex === 'function' ? () => wrap(tex()) : wrap(tex);
    return new Label(this, f, p, { size: 44, ...o });
  }
  withLabel(obj, o, mid) {
    if (o.label) obj.kids.push((obj.label = this.label(o.label, mid, { size: 36, dir: 'up', c: o.c, ...o.lab, ...(o.dir && { dir: o.dir }) })));
    return obj;
  }
  /** 角 AOB 的弧，label 写在角平分线上 */
  angle(a, o, b, opt = {}) {
    const R = opt.r ?? 42;
    const geo = () => {
      const [A, O, B] = [a, o, b].map((q) => this.P(pt(q)));
      const t0 = Math.atan2(A[1] - O[1], A[0] - O[0]);
      let d = Math.atan2(B[1] - O[1], B[0] - O[0]) - t0;
      d = ((((d + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
      if (opt.big) d -= Math.sign(d || 1) * 2 * Math.PI;
      return { O, t0, d };
    };
    const px = this.s.px;
    const arc = new Path(px, () => {
      const { O, t0, d } = geo();
      const arcPts = range(33).map((i) => [O[0] + R * Math.cos(t0 + (d * i) / 32), O[1] + R * Math.sin(t0 + (d * i) / 32)]);
      return opt.fill ? [O, ...arcPts, O] : arcPts;
    }, { w: 3.5, ...opt });
    if (opt.label) arc.kids.push((arc.label = px.label(opt.label, () => {
      const { O, t0, d } = geo();
      const m = t0 + d / 2;
      const q = R + (opt.lgap ?? 26);
      return [O[0] + q * Math.cos(m), O[1] + q * Math.sin(m)];
    }, { size: 34, c: opt.c, ...opt.lab })));
    return arc;
  }
  /** 直角标记 */
  right(a, o, b, opt = {}) {
    const R = opt.r ?? 20;
    return new Path(this.s.px, () => {
      const [A, O, B] = [a, o, b].map((q) => this.P(pt(q)));
      const u = unit(O, A);
      const v = unit(O, B);
      return [[O[0] + u[0] * R, O[1] + u[1] * R], [O[0] + (u[0] + v[0]) * R, O[1] + (u[1] + v[1]) * R], [O[0] + v[0] * R, O[1] + v[1] * R]];
    }, { w: 3, ...opt });
  }
  /** 大括号，side=1 在 a→b 的左侧，-1 在右侧 */
  brace(a, b, o = {}) {
    const side = o.side ?? 1;
    const h = o.h ?? 20;
    const off = o.off ?? 10;
    const geo = () => {
      const A = this.P(pt(a));
      const B = this.P(pt(b));
      const u = unit(A, B);
      const n = [u[1] * side, -u[0] * side];
      return { A, B, u, n, L: Math.hypot(B[0] - A[0], B[1] - A[1]) };
    };
    const br = new Path(this.s.px, () => {
      const { A, u, n, L } = geo();
      return range(61).map((i) => {
        const t = i / 60;
        const e = Math.min(t, 1 - t) * L;
        const m = Math.abs(t - 0.5) * L;
        const y = off + h * 0.5 * Math.min(1, Math.sqrt(e / 14)) + h * 0.5 * Math.exp(-m / 6);
        return [A[0] + u[0] * L * t + n[0] * y, A[1] + u[1] * L * t + n[1] * y];
      });
    }, { w: 3, ...o });
    if (o.label) br.kids.push((br.label = this.s.px.label(o.label, () => {
      const { A, B, n } = geo();
      const q = off + h + (o.lgap ?? 24);
      return [(A[0] + B[0]) / 2 + n[0] * q, (A[1] + B[1]) / 2 + n[1] * q];
    }, { size: 36, c: o.c, ...o.lab })));
    return br;
  }
  /** 连接两点的箭头线：可弯曲，两端各留出空隙 */
  link(a, b, o = {}) {
    const mid = () => {
      const A = this.P(pt(a));
      const B = this.P(pt(b));
      const u = unit(A, B);
      const n = [u[1], -u[0]];
      const bend = o.bend ?? 0;
      return { A, B, u, M: [(A[0] + B[0]) / 2 + n[0] * bend, (A[1] + B[1]) / 2 + n[1] * bend], n };
    };
    const l = new Path(this.s.px, () => {
      const { A, B, M } = mid();
      const [ga, gb] = [].concat(o.gap ?? 0, o.gap ?? 0);
      const at = (t) => [0, 1].map((i) => (1 - t) ** 2 * A[i] + 2 * t * (1 - t) * (2 * M[i] - (A[i] + B[i]) / 2) + t * t * B[i]);
      const L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
      return range(33).map((i) => at(lerp(ga / L, 1 - gb / L, i / 32)));
    }, { head: true, w: 3.5, ...o });
    if (o.label) l.kids.push((l.label = this.s.px.label(o.label, () => {
      const { M, n } = mid();
      const q = (o.lgap ?? 24) * (o.flip ? -1 : 1);
      return [M[0] + n[0] * q, M[1] + n[1] * q];
    }, { size: 34, c: o.c, ...o.lab })));
    return l;
  }
  /** 一群东西：n 个点（或方块、文字），layout(i) 给出第 i 个的位置 */
  swarm(n, o = {}) {
    return new Swarm(this, n, o);
  }
  /** 自由绘制：fn(ctx, {t 场景内秒数, a 不透明度, p 画出比例, P 坐标变换, c 颜色字符串函数}) */
  custom(fn, o = {}) {
    const x = new Obj(this.s, o);
    x.paint = (ctx) => {
      const a = x.g('o');
      if (a <= 0.003) return;
      ctx.save();
      fn(ctx, { t: this.s.now, a, p: x.g('p'), P: (q) => this.P(pt(q)), c: (name, al = 1) => rgba(hex(this.s.col(name, true)), al * a) });
      ctx.restore();
    };
    return x;
  }
}
const unit = (a, b) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
};

const nice = (span, target) => {
  const raw = span / target;
  const m = 10 ** Math.floor(Math.log10(raw));
  const n = raw / m;
  return (n < 1.5 ? 1 : n < 3.5 ? 2 : n < 7.5 ? 5 : 10) * m;
};

/** 平面直角坐标系。axes:false 时就是一块用来画几何图形的平面 */
/** 写错的参数要报出来，不悄悄忽略 */
const only = (what, o, keys) => {
  for (const k of Object.keys(o)) if (!keys.split(' ').includes(k)) throw new Error(`${what} 没有参数 ${k}，能用的有：${keys}`);
};

class Plane extends Frame {
  constructor(s, o = {}) {
    super(s);
    only('plane', o, 'x y box equal axes c o xstep ystep ticks grid xl yl xfmt yfmt size origin');
    const [x0, x1] = (this.x = o.x || [-5, 5]);
    const [y0, y1] = (this.y = o.y || [-3, 3]);
    let [l, t, w, h] = o.box || [120, 60, 1040, 560];
    let ux = w / (x1 - x0);
    let uy = h / (y1 - y0);
    if (o.equal ?? o.axes === false) {
      ux = uy = Math.min(ux, uy);
      l += (w - ux * (x1 - x0)) / 2;
      t += (h - uy * (y1 - y0)) / 2;
      w = ux * (x1 - x0);
      h = uy * (y1 - y0);
    }
    this.box = [l, t, w, h];
    this.u = ux;
    this.uy = uy;
    if (o.axes !== false) {
      this.axes = new Axes(this, { ...o, c: o.c || 'dim' });
      for (const m of ['show', 'hide', 'draw', 'dim', 'undim']) this[m] = (...a) => (this.axes[m](...a), this);
    }
  }
  P(p) {
    const q = typeof p === 'number' ? [p, 0] : p;
    return [this.box[0] + (q[0] - this.x[0]) * this.u, this.box[1] + (this.y[1] - q[1]) * this.uy];
  }
  /** 函数图像 */
  curve(fn, dom, o = {}) {
    const [a, b] = dom || this.x;
    const c = new Path(this, null, { clip: true, w: 5, c: 'blue', ...o });
    c.fns = [fn];
    c.mix = new Track(0);
    const N = o.n ?? 260;
    c.src = new Track(() => {
      const m = c.mix.at(this.s.now);
      const f0 = c.fns[Math.floor(m)];
      const f1 = c.fns[Math.ceil(m)];
      const k = m - Math.floor(m);
      const [A, B] = [val(a), val(b)];
      let prev = null;
      const out = [];
      for (let i = 0; i <= N; i++) {
        const x = lerp(A, B, i / N);
        const y = k ? lerp(f0(x), f1(x), k) : f0(x);
        if (!Number.isFinite(y)) {
          out.push(null);
          prev = null;
          continue;
        }
        if (prev != null && Math.abs(y - prev) * this.uy > this.box[3] * 0.9) out.push(null);
        out.push([x, clamp(y, this.y[0] - 4 * (this.y[1] - this.y[0]), this.y[1] + 4 * (this.y[1] - this.y[0]))]);
        prev = y;
      }
      return out;
    });
    /** 图像变形成另一个函数的图像 */
    c.become = (f, d = 1, oo = {}) => {
      c.fns.push(f);
      this.s.tween(c.mix, c.fns.length - 1, d, oo);
      return c;
    };
    return this.withLabel(c, { ...o, label: o.label }, o.at != null ? () => [val(o.at), fn(val(o.at))] : () => [val(b), fn(val(b))]);
  }
  /** 参数曲线 t → [x, y] */
  param(fn, dom, o = {}) {
    const N = o.n ?? 260;
    return new Path(this, () => range(N + 1).map((i) => pt(fn(lerp(val(dom[0]), val(dom[1]), i / N)))), { w: 5, c: 'blue', ...o });
  }
  /** 曲线与 x 轴（或另一条曲线 base）之间的面积 */
  area(fn, dom, o = {}) {
    const N = 160;
    const base = typeof o.base === 'function' ? o.base : () => o.base ?? 0;
    const p = new Path(this, () => {
      const A = val(dom[0]);
      const B = lerp(A, val(dom[1]), p.g('p'));
      const xs = range(N + 1).map((i) => lerp(A, B, i / N));
      return [...xs.map((x) => [x, fn(x)]), ...xs.reverse().map((x) => [x, base(x)])];
    }, { clip: true, w: 0, fill: 0.28, closed: true, c: 'blue', ...o });
    return p;
  }
  /** 矩形和：n 可以是会变的数，mode: left | right | mid */
  riemann(fn, dom, n, o = {}) {
    const at = { left: 0, right: 1, mid: 0.5 }[o.mode || 'mid'];
    return this.custom((ctx, { a, p, P }) => {
      const N = Math.max(1, Math.round(val(n)));
      const [A, B] = dom.map(val);
      const dx = (B - A) / N;
      const c = hex(this.s.col(o.c || 'gold', true));
      for (let i = 0; i < N; i++) {
        const q = clamp(p * N * 1.0 - i);
        if (q <= 0) break;
        const x = A + i * dx;
        const y = fn(x + at * dx) * q;
        const [X0, Y0] = P([x, 0]);
        const [X1, Y1] = P([x + dx, y]);
        ctx.fillStyle = rgba(c, 0.28 * a);
        ctx.fillRect(X0, Math.min(Y0, Y1), X1 - X0, Math.abs(Y1 - Y0));
        ctx.strokeStyle = rgba(c, (N > 60 ? 0.35 : 0.8) * a);
        ctx.lineWidth = N > 60 ? 1 : 2;
        ctx.strokeRect(X0, Math.min(Y0, Y1), X1 - X0, Math.abs(Y1 - Y0));
      }
    }, o);
  }
  /** 向量场 (x,y) → [u,v] */
  field(fn, o = {}) {
    const step = o.step ?? 1;
    const max = o.max ?? step * 0.85;
    return this.custom((ctx, { a, p, P }) => {
      const c = hex(this.s.col(o.c || 'blue', true));
      for (let x = Math.ceil(this.x[0] / step) * step; x <= this.x[1] + 1e-9; x += step)
        for (let y = Math.ceil(this.y[0] / step) * step; y <= this.y[1] + 1e-9; y += step) {
          const [u, v] = pt(fn(x, y));
          const m = Math.hypot(u, v);
          if (!(m > 1e-6)) continue;
          const L = (max * Math.tanh((m / max) * (o.gain ?? 0.8)) * p) / m;
          const A = P([x - (u * L) / 2, y - (v * L) / 2]);
          const B = P([x + (u * L) / 2, y + (v * L) / 2]);
          const al = a * (0.35 + 0.6 * Math.tanh(m / (o.bright ?? 2)));
          strokePath(ctx, [A, B], 1, c, al, 2.4, null, 0);
          arrowHead(ctx, [A, B], c, al, 2, 9);
        }
    }, o);
  }
  /** 竖条：x 处宽 w、高 h（可以是会变的数） */
  bar(x, h, o = {}) {
    const w = o.width ?? 0.8;
    return this.poly(() => {
      const X = val(x);
      const Y = val(h);
      return [[X - w / 2, 0], [X + w / 2, 0], [X + w / 2, Y], [X - w / 2, Y]];
    }, { fill: 0.45, w: 2.5, c: 'blue', glow: 0, ...o });
  }
}

class Axes extends Obj {
  constructor(f, o) {
    super(f.s, o);
    this.f = f;
    if (o.xl) this.kids.push(f.label(`$${o.xl}$`, [f.x[1], clamp(0, ...f.y)], { size: 32, dir: 'dl', gap: 12, c: 'dim' }));
    if (o.yl) this.kids.push(f.label(`$${o.yl}$`, [clamp(0, ...f.x), f.y[1]], { size: 32, dir: 'dr', gap: 10, c: 'dim' }));
  }
  paint(ctx) {
    const a = this.g('o');
    if (a <= 0.003) return;
    const p = this.g('p');
    const f = this.f;
    const o = this.opt;
    const c = this.g('c');
    const [x0, x1] = f.x;
    const [y0, y1] = f.y;
    const sx = o.xstep ?? nice(x1 - x0, 9);
    const sy = o.ystep ?? nice(y1 - y0, 6);
    const ox = clamp(0, x0, x1);
    const oy = clamp(0, y0, y1);
    const seg = (A, B, al, w) => strokePath(ctx, [f.P(A), f.P(B)], p, c, al, w, null, 0);
    const xs = [];
    const ys = [];
    for (let v = Math.ceil(x0 / sx - 1e-9) * sx; v <= x1 + 1e-9; v += sx) xs.push(+v.toFixed(9));
    for (let v = Math.ceil(y0 / sy - 1e-9) * sy; v <= y1 + 1e-9; v += sy) ys.push(+v.toFixed(9));
    if (o.grid !== false) {
      for (const v of xs) seg([v, y0], [v, y1], a * 0.13, 1.5);
      for (const v of ys) seg([x0, v], [x1, v], a * 0.13, 1.5);
    }
    const run = seg([x0, oy], [x1, oy], a * 0.85, 2.5);
    const run2 = seg([ox, y0], [ox, y1], a * 0.85, 2.5);
    if (p >= 1) {
      if (run) arrowHead(ctx, run, c, a * 0.85, 2, 14);
      if (run2) arrowHead(ctx, run2, c, a * 0.85, 2, 14);
    }
    if (o.ticks === false) return;
    ctx.fillStyle = rgba(c, a * p * 0.9);
    ctx.font = `${o.size ?? 26}px KaTeX_Main, serif`;
    const name = (v, fmt) => (fmt ? fmt(v) : String(+v.toFixed(6)).replace('-', '−'));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) if (Math.abs(v - ox) > 1e-9 && x1 - v > sx * 0.3) ctx.fillText(name(v, o.xfmt), f.P([v, oy])[0], f.P([v, oy])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) if (Math.abs(v - oy) > 1e-9 && y1 - v > sy * 0.3) ctx.fillText(name(v, o.yfmt), f.P([ox, v])[0] - 9, f.P([ox, v])[1]);
    if (o.origin !== false && x0 <= 0 && x1 >= 0 && y0 <= 0 && y1 >= 0) {
      ctx.textBaseline = 'top';
      ctx.fillText('0', f.P([0, 0])[0] - 8, f.P([0, 0])[1] + 6);
    }
  }
}

/** 数轴。点写成数 x，或 [x, 向上偏移的像素] */
class Numline extends Frame {
  constructor(s, o = {}) {
    super(s);
    only('numline', o, 'x at step fmt size nums arrow c o');
    this.x = o.x || [-5, 5];
    this.at = o.at || [140, 360, 1000];
    this.u = this.at[2] / (this.x[1] - this.x[0]);
    this.axis = new Obj(s, { c: 'dim', ...o });
    for (const m of ['show', 'hide', 'draw', 'dim', 'undim']) this[m] = (...a) => (this.axis[m](...a), this);
    const step = o.step ?? nice(this.x[1] - this.x[0], 10);
    const fmt = o.fmt || ((v) => String(+v.toFixed(6)).replace('-', '−'));
    this.axis.paint = (ctx) => {
      const a = this.axis.g('o');
      if (a <= 0.003) return;
      const p = this.axis.g('p');
      const c = this.axis.g('c');
      const y = this.at[1];
      const run = strokePath(ctx, [[this.at[0] - 26, y], [this.at[0] + this.at[2] + 34, y]], p, c, a * 0.9, 3, null, 0);
      if (o.arrow !== false && p >= 1) arrowHead(ctx, run, c, a * 0.9, 2, 16);
      ctx.font = `${o.size ?? 28}px KaTeX_Main, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      for (let v = Math.ceil(this.x[0] / step - 1e-9) * step; v <= this.x[1] + 1e-9; v += step) {
        const X = this.P(v)[0];
        if ((X - this.at[0]) / this.at[2] > p + 1e-6) break;
        strokePath(ctx, [[X, y - 9], [X, y + 9]], 1, c, a * 0.8, 2.5, null, 0);
        ctx.fillStyle = rgba(c, a);
        if (o.nums !== false) ctx.fillText(fmt(v), X, y + 18);
      }
    };
  }
  P(p) {
    const [x, dy] = typeof p === 'number' ? [p, 0] : p;
    return [this.at[0] + (x - this.x[0]) * this.u, this.at[1] - (dy || 0)];
  }
  /** 从 a 跳到 b 的弧形箭头 */
  jump(a, b, o = {}) {
    const h = o.h ?? 60;
    return this.link(() => [val(a), 12], () => [val(b), 12], { bend: h * (o.under ? -1 : 1), c: 'gold', lgap: 26, ...o });
  }
  /** 区间 [a,b]：open: 'l' | 'r' | 'lr' 表示哪一端取不到 */
  interval(a, b, o = {}) {
    const open = o.open || '';
    const bar = new Path(this, () => [[val(a), o.dy || 0], [val(b), o.dy || 0]], { w: 9, c: 'gold', ...o });
    bar.kids.push(this.dot(() => [val(a), o.dy || 0], { r: 9, c: o.c || 'gold', hollow: open.includes('l') }), this.dot(() => [val(b), o.dy || 0], { r: 9, c: o.c || 'gold', hollow: open.includes('r') }));
    return bar;
  }
}

/* ───────────── 三维 ───────────── */

class Space extends Frame {
  constructor(s, o = {}) {
    super(s);
    only('space', o, 'at scale yaw pitch dist');
    const [cx, cy] = o.at || [W / 2, 350];
    this.c = [cx, cy];
    this.k = o.scale ?? 90;
    this.yaw = new Num(s, o.yaw ?? 0.6);
    this.pitch = new Num(s, o.pitch ?? 0.45);
    this.D = o.dist ?? 14;
  }
  view(p) {
    const y = this.yaw.v;
    const f = this.pitch.v;
    const [a, b, z = 0] = p;
    const x1 = a * Math.cos(y) - b * Math.sin(y);
    const y1 = a * Math.sin(y) + b * Math.cos(y);
    return [x1, z * Math.cos(f) + y1 * Math.sin(f), y1 * Math.cos(f) - z * Math.sin(f)];
  }
  P(p) {
    const [x, u, d] = this.view(p);
    const m = (this.k * this.D) / (this.D + d);
    return [this.c[0] + x * m, this.c[1] - u * m, d];
  }
  /** 坐标轴 */
  axes(r = 3, o = {}) {
    const mk = (v, name) => this.arrow([0, 0, 0], v, { c: 'dim', w: 2.5, label: name && `$${name}$`, ...o });
    const L = o.names ?? ['x', 'y', 'z'];
    const list = [mk([r, 0, 0], L[0]), mk([0, r, 0], L[1]), mk([0, 0, r], L[2])];
    list.forEach((a, i) => {
      if (a.label) a.label.src = new Track([[r * 1.08, 0, 0], [0, r * 1.08, 0], [0, 0, r * 1.08]][i]);
      if (a.label) a.label.dir = [0, 0];
    });
    return new Group(this.s, list);
  }
  /** 曲面 (u,v) → [x,y,z]。c 可以是颜色，也可以是 (u,v) => 颜色 */
  surface(fn, U, V, o = {}) {
    const [nu, nv] = o.n || [36, 24];
    const x = new Obj(this.s, o);
    x.f = this;
    x.fns = [fn];
    x.mix = new Track(0);
    x.become = (f, d = 1, oo = {}) => {
      x.fns.push(f);
      this.s.tween(x.mix, x.fns.length - 1, d, oo);
      return x;
    };
    x.paint = (ctx) => {
      const a = x.g('o');
      if (a <= 0.003) return;
      const p = x.g('p');
      const m = x.mix.at(this.s.now);
      const f0 = x.fns[Math.floor(m)];
      const f1 = x.fns[Math.ceil(m)];
      const k = m - Math.floor(m);
      const at = (u, v) => (k ? mix(pt(f0(u, v)), pt(f1(u, v)), k) : pt(f0(u, v)));
      const [u0, u1, v0, v1] = [...U, ...V].map(val);
      const cols = Math.max(1, Math.round(nu * p));
      const grid = [];
      for (let i = 0; i <= cols; i++) {
        const row = [];
        for (let j = 0; j <= nv; j++) {
          const q = at(lerp(u0, u1, i / nu), lerp(v0, v1, j / nv));
          row.push([this.P(q), this.view(q)]);
        }
        grid.push(row);
      }
      const quads = [];
      const base = x.g('c');
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < nv; j++) {
          const q = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]];
          const [A, B, D] = [q[0][1], q[1][1], q[3][1]];
          const e = B.map((v, n) => v - A[n]);
          const g = D.map((v, n) => v - A[n]);
          const nrm = [e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]];
          const L = Math.hypot(...nrm) || 1;
          const light = 0.35 + 0.65 * Math.abs((nrm[0] * -0.35 + nrm[1] * 0.75 + nrm[2] * -0.56) / L);
          quads.push({ d: q.reduce((t, r) => t + r[0][2], 0), q, light, i, j });
        }
      quads.sort((m1, m2) => m2.d - m1.d);
      const fill = o.fill ?? 0.62;
      for (const { q, light, i, j } of quads) {
        let c = base;
        if (typeof o.paint === 'function') c = hex(this.s.col(o.paint(lerp(u0, u1, (i + 0.5) / nu), lerp(v0, v1, (j + 0.5) / nv)), true));
        ctx.beginPath();
        q.forEach(([r], n) => (n ? ctx.lineTo(r[0], r[1]) : ctx.moveTo(r[0], r[1])));
        ctx.closePath();
        ctx.fillStyle = rgba(c.map((v) => v * light), a * fill);
        ctx.fill();
        // 不画网格线时用填充色描边，免得小块之间露出细缝
        if (o.wire !== 0) ctx.strokeStyle = rgba(c, a * (o.wire ?? 0.28));
        else if (fill >= 1) ctx.strokeStyle = ctx.fillStyle;
        else continue;
        ctx.lineWidth = o.wire === 0 ? 2.5 : 1;
        ctx.stroke();
      }
    };
    return x;
  }
  /** 球面 */
  sphere(c = [0, 0, 0], r = 1, o = {}) {
    return this.surface((u, v) => {
      const C = pt(c);
      const R = val(r);
      return [C[0] + R * Math.sin(v) * Math.cos(u), C[1] + R * Math.sin(v) * Math.sin(u), C[2] + R * Math.cos(v)];
    }, [0, Math.PI * 2], [0, Math.PI], { n: [36, 18], c: 'blue', ...o });
  }
  param(fn, dom, o = {}) {
    const N = o.n ?? 240;
    return new Path(this, () => range(N + 1).map((i) => pt(fn(lerp(val(dom[0]), val(dom[1]), i / N)))), { w: 4.5, c: 'gold', ...o });
  }
  /** 多面体：verts 顶点，faces 每个面的顶点序号；自动按远近排序 */
  solid(verts, faces, o = {}) {
    const x = new Obj(this.s, { c: 'blue', ...o });
    x.paint = (ctx) => {
      const a = x.g('o');
      if (a <= 0.003) return;
      const z = x.g('z');
      const mv = x.g('mv');
      const V = val(verts).map((q) => this.P(pt(q).map((v, i) => v * z + mv[i])));
      const c = x.g('c');
      const F = faces.map((f) => ({ f, d: f.reduce((t, i) => t + V[i][2], 0) / f.length })).sort((m, n) => n.d - m.d);
      for (const { f } of F) {
        ctx.beginPath();
        f.forEach((i, n) => (n ? ctx.lineTo(V[i][0], V[i][1]) : ctx.moveTo(V[i][0], V[i][1])));
        ctx.closePath();
        ctx.fillStyle = rgba(c, a * (o.fill ?? 0.16));
        ctx.fill();
        strokePath(ctx, [...f, f[0]].map((i) => V[i]), x.g('p'), c, a * 0.9, (o.w ?? 3) * x.g('k'), null, 0.6);
      }
    };
    return x;
  }
  /** 长方体：一个角在 [x,y,z]，三边长 [a,b,c] */
  cuboid([x, y, z], [a, b, c], o = {}) {
    const v = () => {
      const [X, Y, Z, A, B, D] = [x, y, z, a, b, c].map(val);
      return [[X, Y, Z], [X + A, Y, Z], [X + A, Y + B, Z], [X, Y + B, Z], [X, Y, Z + D], [X + A, Y, Z + D], [X + A, Y + B, Z + D], [X, Y + B, Z + D]];
    };
    return this.solid(v, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], o);
  }
}

/* ───────────── 成群的点、表格、网络 ───────────── */

/** 排列方式，给 swarm 用。都以 at 为中心（像素或所在坐标系的单位） */
export const LAYOUT = {
  grid: ({ cols, gap = 44, at = [W / 2, H / 2 - 20], n }) => (i, N) => {
    const total = n ?? N;
    const rows = Math.ceil(total / cols);
    const [gx, gy] = [].concat(gap, gap);
    return [at[0] + ((i % cols) - (Math.min(cols, total) - 1) / 2) * gx, at[1] + (Math.floor(i / cols) - (rows - 1) / 2) * gy];
  },
  row: ({ gap = 44, at = [W / 2, H / 2 - 20] }) => (i, N) => [at[0] + (i - (N - 1) / 2) * gap, at[1]],
  ring: ({ r = 200, at = [W / 2, H / 2 - 20], from = -Math.PI / 2 }) => (i, N) => [at[0] + r * Math.cos(from + (i / N) * 2 * Math.PI), at[1] + r * Math.sin(from + (i / N) * 2 * Math.PI)],
  heap: ({ r = 26, at = [W / 2, H / 2 - 20] }) => (i) => [at[0] + r * Math.sqrt(i) * Math.cos(i * 2.39996), at[1] + r * Math.sqrt(i) * Math.sin(i * 2.39996)],
  scatter: ({ box = [140, 80, 1000, 520], seed = 1 }) => {
    const R = rnd(seed);
    const pts = range(4000).map(() => [box[0] + R() * box[2], box[1] + R() * box[3]]);
    return (i) => pts[i % pts.length];
  },
};

class Swarm extends Obj {
  constructor(f, n, o) {
    super(f.s, { c: 'blue', ...o });
    this.f = f;
    this.n = n;
    this.lay = o.layout || LAYOUT.heap({});
    this.arr = [];
    this.tints = [];
    this.fades = [];
  }
  sel(which) {
    return typeof which === 'function' ? which : Array.isArray(which) ? (i) => which.includes(i) : which == null ? () => true : (i) => i === which;
  }
  /** 重新排队：layout(i, n) 给出新位置，gap 是一个接一个出发的间隔 */
  arrange(layout, d = 1, o = {}) {
    const t0 = this.s.t + (o.delay || 0);
    const gap = o.gap ?? 0;
    this.arr.push({ t0, d, gap, fn: layout, on: this.sel(o.only), ease: EASE[o.ease || 'io'] });
    this.s.touch(t0 + d + gap * this.n, t0);
    return this;
  }
  /** 给其中一部分上色。which：序号、序号数组或 i => 真假 */
  paintOnly(which, c, d = 0.4, o = {}) {
    const t0 = this.s.t + (o.delay || 0);
    this.tints.push({ t0, d, gap: o.gap ?? 0, on: this.sel(which), c: this.s.col(c) });
    this.s.touch(t0 + d + (o.gap ?? 0) * this.n, t0);
    return this;
  }
  /** 让其中一部分变成某个不透明度 */
  fadeOnly(which, a, d = 0.4, o = {}) {
    const t0 = this.s.t + (o.delay || 0);
    this.fades.push({ t0, d, gap: o.gap ?? 0, on: this.sel(which), a });
    this.s.touch(t0 + d + (o.gap ?? 0) * this.n, t0);
    return this;
  }
  /** 一个接一个地出现 */
  pour(d = 1.2, o = {}) {
    this.fades.push({ t0: -1, d: 0, gap: 0, on: () => true, a: 0 });
    this.tr.o.add(this.s.t + (o.delay || 0), 0, 1);
    return this.fadeOnly(null, 1, 0.25, { gap: d / this.n, ...o });
  }
  pos(i) {
    const now = this.s.now;
    let v = pt(this.lay(i, this.n));
    for (const m of this.arr) {
      if (!m.on(i)) continue;
      const p = clamp((now - m.t0 - m.gap * i) / (m.d || 1e-6));
      if (p > 0) v = mix(v, pt(m.fn(i, this.n)), m.ease(p));
    }
    const mv = this.g('mv');
    return this.f.P([v[0] + mv[0], v[1] + mv[1]]);
  }
  paint(ctx) {
    const a0 = this.g('o');
    if (a0 <= 0.003) return;
    const now = this.s.now;
    const o = this.opt;
    const base = this.g('c');
    const k = this.g('k') * this.g('z');
    const p = this.g('p');
    for (let i = 0; i < this.n; i++) {
      if (i / this.n > p) break;
      let c = base;
      let a = a0;
      for (const m of this.tints) if (m.on(i)) c = mix(c, m.c, clamp((now - m.t0 - m.gap * i) / (m.d || 1e-6)));
      let f = 1;
      for (const m of this.fades) if (m.on(i)) f = lerp(f, m.a, now < m.t0 ? 0 : clamp((now - m.t0 - m.gap * i) / (m.d || 1e-6)));
      a *= f;
      if (a <= 0.003) continue;
      const [x, y] = this.pos(i);
      const r = val(o.r ?? 11) * k;
      if (o.shape === 'square') {
        ctx.fillStyle = rgba(c, a * 0.8);
        ctx.beginPath();
        ctx.roundRect(x - r, y - r, 2 * r, 2 * r, r * 0.22);
        ctx.fill();
        ctx.strokeStyle = rgba(c.map((v) => v + (255 - v) * 0.4), a);
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (o.shape === 'text') {
        ctx.fillStyle = rgba(c, a);
        ctx.font = `${r * 2}px KaTeX_Main, "PingFang SC", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(o.text(i)), x, y);
      } else if (r > 5) glowDot(ctx, x, y, r, c, a);
      else {
        ctx.fillStyle = rgba(c, a);
        ctx.beginPath();
        ctx.arc(x, y, r, 0, 7);
        ctx.fill();
      }
    }
  }
}

class Cell extends Label {
  constructor(tb, str, at, o) {
    super(tb.s.px, str, at, o);
    this.fo = new Track(0);
    this.fc = new Track(this.s.col('gold'));
  }
  /** 给格子铺上底色 */
  fill(c, d = 0.35, o = {}) {
    if (!this.fo.segs.length) this.fc.base = this.s.col(c);
    this.s.tween(this.fc, this.s.col(c), d, o);
    this.s.tween(this.fo, o.a ?? 0.3, d, o);
    return this;
  }
  unfill(d = 0.35, o = {}) {
    this.s.tween(this.fo, 0, d, o);
    return this;
  }
}

/** 表格或矩阵 */
class Table extends Obj {
  constructor(s, rows, o = {}) {
    super(s, { c: 'faint', ...o });
    const nc = Math.max(...rows.map((r) => r.length));
    const [cw, ch] = o.cell || [90, 64];
    const [cx, cy] = o.at || [W / 2, 340];
    this.geo = { l: cx - (nc * cw) / 2, t: cy - (rows.length * ch) / 2, cw, ch, nc, nr: rows.length };
    this.cells = rows.map((r, i) => r.map((v, j) => new Cell(this, typeof v === 'function' ? v : String(v), [this.geo.l + (j + 0.5) * cw, this.geo.t + (i + 0.5) * ch], { size: 32, gap: 0, ...o.lab, c: (o.color && o.color(i, j)) || 'ink' })));
  }
  cell(i, j) {
    return this.cells[i][j];
  }
  row(i) {
    return this.s.group(this.cells[i]);
  }
  col(j) {
    return this.s.group(this.cells.map((r) => r[j]).filter(Boolean));
  }
  all() {
    return this.s.group(this.cells);
  }
  /** 只显示框线；格子里的字用 cell/row/col/all 单独显示 */
  frame(d = 0.6, o = {}) {
    return super.show(d, o);
  }
  show(d = 0.5, o = {}) {
    super.show(d, o);
    this.all().show(d, { gap: 0.03, ...o });
    return this;
  }
  hide(d = 0.4, o = {}) {
    super.hide(d, o);
    this.all().hide(d, o);
    return this;
  }
  dim(v = 0.25, d = 0.4, o = {}) {
    super.dim(v, d, o);
    this.all().dim(v, d, o);
    return this;
  }
  paint(ctx) {
    const { l, t, cw, ch, nc, nr } = this.geo;
    this.cells.forEach((r, i) =>
      r.forEach((c, j) => {
        const f = c.fo.at(this.s.now);
        if (f > 0.003) {
          ctx.fillStyle = rgba(c.fc.at(this.s.now), f);
          ctx.beginPath();
          ctx.roundRect(l + j * cw + 3, t + i * ch + 3, cw - 6, ch - 6, 7);
          ctx.fill();
        }
      }),
    );
    const a = this.g('o');
    if (a <= 0.003) return;
    const c = this.g('c');
    const o = this.opt;
    if (o.brackets) {
      const b = o.brackets === 'det' ? 0 : 14;
      for (const [x, d] of [[l - 6, 1], [l + nc * cw + 6, -1]])
        strokePath(ctx, [[x + b * d, t - 2], [x, t - 2], [x, t + nr * ch + 2], [x + b * d, t + nr * ch + 2]], this.g('p'), hex(COLORS.ink), a * 0.9, 3.5, null, 0);
    } else if (o.lines !== false) {
      for (let i = 0; i <= nr; i++) strokePath(ctx, [[l, t + i * ch], [l + nc * cw, t + i * ch]], this.g('p'), c, a * 0.8, 1.8, null, 0);
      for (let j = 0; j <= nc; j++) strokePath(ctx, [[l + j * cw, t], [l + j * cw, t + nr * ch]], this.g('p'), c, a * 0.8, 1.8, null, 0);
    }
  }
}

/** 结点与连线：图论、树、流程、交换图都可以用 */
class Net extends Group {
  constructor(f, nodes, edges, o = {}) {
    super(f.s, []);
    this.f = f;
    const r = o.r ?? 26;
    this.n = {};
    this.e = new Map();
    const at = {};
    for (const [id, v] of Object.entries(nodes)) at[id] = Array.isArray(v) ? { at: v, label: v[2] } : v;
    for (const e of edges) {
      const [a, b, eo = {}] = e;
      const opt = typeof eo === 'string' ? { label: eo } : eo;
      const bare = o.shape === 'none';
      const l = f.link(() => pt(at[a].at).slice(0, 2), () => pt(at[b].at).slice(0, 2), { head: o.directed ?? bare, c: 'dim', gap: bare ? (o.pad ?? 44) : r + 6, ...opt });
      this.e.set(`${a}>${b}`, l);
      this.list.push(l);
    }
    for (const [id, v] of Object.entries(at)) {
      const P = () => pt(v.at).slice(0, 2);
      const g = [];
      if (o.shape !== 'none') g.push(new Ring(f, P, { r: v.r ?? r, c: v.c || o.c || 'blue' }));
      const lab = v.label ?? (o.labels === false ? null : id);
      if (lab != null) g.push(f.label(lab, P, { size: o.size ?? 30, gap: o.out ? r + 8 : 0, dir: o.out || 'c', c: 'ink' }));
      const grp = f.s.group(g);
      grp.ring = g[0];
      grp.label = g[g.length - 1];
      this.n[id] = grp;
      this.list.push(...g);
    }
  }
  node(id) {
    return this.n[id];
  }
  edge(a, b) {
    const e = this.e.get(`${a}>${b}`) || this.e.get(`${b}>${a}`);
    if (!e) throw new Error(`没有这条边：${a}-${b}`);
    return e;
  }
  nodes() {
    return this.s.group(Object.values(this.n).flatMap((g) => g.list));
  }
  edges() {
    return this.s.group([...this.e.values()]);
  }
}

/** 圆形结点 */
class Ring extends Dot {
  constructor(f, p, o) {
    super(f, p, o);
    this.fo = new Track(0.16);
  }
  fill(c, d = 0.4, o = {}) {
    if (c) this.color(c, d, o);
    this.s.tween(this.fo, o.a ?? 0.75, d, o);
    return this;
  }
  paint(ctx) {
    const a = this.g('o');
    if (a <= 0.003) return;
    const [x, y] = this.pos();
    const r = this.opt.r * this.g('z') * lerp(1, this.g('k'), 0.6);
    const c = this.g('c');
    const f = this.fo.at(this.s.now);
    const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 2);
    g.addColorStop(0, rgba(c, a * (0.1 + f * 0.35)));
    g.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 2, 0, 7);
    ctx.fill();
    ctx.fillStyle = rgba(hex(COLORS.bg), a);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
    ctx.fillStyle = rgba(c, a * f);
    ctx.fill();
    ctx.strokeStyle = rgba(c, a);
    ctx.lineWidth = 3;
    ctx.stroke();
  }
}

/* ───────────── 场景 ───────────── */

export class Scene {
  constructor(marks, main) {
    this.marks = marks;
    this.main = main;
    this.objs = [];
    this.nums = [];
    this.now = 0;
    this.t = 0; // 光标：接下来的动画从这一刻开始
    this.maxT = 0;
    this.spans = [];
    this.px = new Frame(this);
    this.px.flip = true;
    this.cam_ = { x: new Track(W / 2), y: new Track(H / 2), z: new Track(1) };
  }
  col(c, raw) {
    const h = c === 'main' ? this.main : COLORS[c] || c;
    if (!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) throw new Error(`不认识的颜色：${c}`);
    return raw ? h : hex(h);
  }
  tween(track, to, d = 0, o = {}) {
    const t0 = this.t + (o.delay || 0);
    if (!Number.isFinite(t0) || !Number.isFinite(d)) throw new Error('动画的时间不是有限的数');
    track.add(t0, Math.max(0, d), to, o.ease);
    this.touch(t0 + d, t0);
  }
  /** 记下 [from, t] 这段时间画面在动，用来算场景时长、检查画面有没有长时间静止 */
  touch(t, from = t) {
    if (t > this.maxT) this.maxT = t;
    this.spans.push([from, t]);
  }
  /** 把光标移到旁白的某个标记（或场景内的第几秒），off 是提前或推后的秒数 */
  at(name, off = 0) {
    if (typeof name === 'number') this.t = Math.max(0, name + off);
    else {
      if (!(name in this.marks)) throw new Error(`旁白里没有标记 [${name}]`);
      this.t = Math.max(0, this.marks[name] + off);
    }
    return this;
  }
  /** 光标往后移 d 秒 */
  wait(d) {
    this.t += d;
    return this;
  }
  /** 旁白两个标记之间有多少秒，用来决定动画的快慢 */
  span(a, b) {
    return this.marks[b] - this.marks[a];
  }
  num(v, knob) {
    const n = new Num(this, v, knob);
    this.nums.push(n);
    return n;
  }
  group(...list) {
    return new Group(this, list.flatMap((x) => (x instanceof Group ? x.list : x)));
  }
  /** 依次对列表里的每一项做动画，彼此隔 gap 秒；做完光标停在最后一项开始的时刻 */
  stagger(list, gap, fn) {
    list.forEach((x, i) => {
      if (i) this.wait(gap);
      fn(x, i);
    });
    return this;
  }
  plane(o) {
    return new Plane(this, o);
  }
  numline(o) {
    return new Numline(this, o);
  }
  space(o) {
    return new Space(this, o);
  }
  table(rows, o) {
    return new Table(this, rows, o);
  }
  net(nodes, edges, o) {
    return new Net(this.px, nodes, edges, o);
  }
  /** 半透明的圆角底板 */
  panel(x, y, w, h, o = {}) {
    const p = new Obj(this, { c: 'dim', ...o });
    p.paint = (ctx) => {
      const a = p.g('o');
      if (a <= 0.003) return;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14);
      ctx.fillStyle = `rgba(16,20,44,${0.82 * a})`;
      ctx.fill();
      ctx.strokeStyle = rgba(p.g('c'), a * 0.4);
      ctx.lineWidth = 1.6;
      ctx.stroke();
    };
    return p;
  }
  /** 镜头：移到以 [x,y] 为中心、放大 z 倍 */
  cam(x, y, z = 1, d = 1, o = {}) {
    this.tween(this.cam_.x, x, d, o);
    this.tween(this.cam_.y, y, d, o);
    this.tween(this.cam_.z, z, d, o);
    return this;
  }
  labels() {
    return this.objs.filter((x) => x instanceof Label);
  }
}
for (const m of ['path', 'line', 'arrow', 'poly', 'rect', 'circle', 'arc', 'sector', 'dot', 'label', 'tex', 'angle', 'right', 'brace', 'link', 'swarm', 'custom'])
  Scene.prototype[m] = function (...a) {
    return this.px[m](...a);
  };

// 天平、钟面、骰子这些实物道具
Object.assign(Scene.prototype, makeProps({ Obj, Track, val, pt, rgba, hex, COLORS, clamp, lerp }));

/** 传给视频脚本的工具箱 */
export const KIT = { W, H, PI: Math.PI, TAU: Math.PI * 2, clamp, lerp, range, rnd, C: COLORS, layout: LAYOUT };

export function buildScene(def, marks, main) {
  const s = new Scene(marks, main);
  def.draw(s);
  return s;
}
