// 实物道具：天平、钟面、量杯、骰子、硬币、卡片、小方格、小人、量角器、图标。
// 都放在画布坐标上，能用 show、pop、move、turn、scale、pulse、dim，位置还能用 to([x,y], d) 改。

const { PI } = Math;
/** 由序号得到的 0～1 的假随机数，拖进度时不会变 */
const hash = (i) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};
const FONT = 'KaTeX_Main, "PingFang SC", "Microsoft YaHei", sans-serif';

export function makeProps({ Obj, Track, val, pt, rgba, hex, COLORS, clamp, lerp }) {
  const ink = (a) => rgba(hex(COLORS.ink), a);
  const night = (a) => rgba([16, 20, 44], a);

  class Prop extends Obj {
    constructor(s, at, o) {
      super(s, o);
      this.src = new Track(at);
    }
    to(p, d = 1, o = {}) {
      this.s.tween(this.src, p, d, o);
      return this;
    }
    pos() {
      const p = pt(this.src.at(this.s.now));
      const mv = this.g('mv');
      return [p[0] + mv[0], p[1] + mv[1]];
    }
    paint(ctx) {
      const a = this.g('o');
      if (a <= 0.003) return;
      ctx.save();
      ctx.translate(...this.pos());
      const r = this.g('r');
      if (r) ctx.rotate(-r);
      const z = this.g('z') * lerp(1, this.g('k'), 0.6);
      if (z !== 1) ctx.scale(z, z);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      this.body(ctx, a, this.g('c'));
      ctx.restore();
    }
  }
  const line = (ctx, pts, style, w) => {
    ctx.strokeStyle = style;
    ctx.lineWidth = w;
    ctx.beginPath();
    pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
    ctx.stroke();
  };
  const disc = (ctx, x, y, r, style) => {
    ctx.fillStyle = style;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fill();
  };

  /** 天平。at 是底座中心；tilt 从 -1（左边沉到底）到 1（右边沉到底），0 是平衡 */
  class Balance extends Prop {
    constructor(s, o = {}) {
      super(s, o.at || [640, 560], { c: 'dim', ...o });
      this.w = o.w ?? 460;
      this.h = o.h ?? 190;
      this.pan = o.pan ?? 190;
    }
    end(side) {
      const th = clamp(val(this.opt.tilt ?? 0), -1, 1) * 0.2;
      return [(side * this.w * Math.cos(th)) / 2, -this.h + (side * this.w * Math.sin(th)) / 2];
    }
    /** 左盘、右盘上的一点：(dx, dy) 从盘面中心量起，dy 往上为负 */
    left(dx = 0, dy = 0) {
      return () => this.on(-1, dx, dy);
    }
    right(dx = 0, dy = 0) {
      return () => this.on(1, dx, dy);
    }
    on(side, dx, dy) {
      const [x, y] = this.pos();
      const e = this.end(side);
      return [x + e[0] + dx, y + e[1] - 34 + dy];
    }
    body(ctx, a, c) {
      line(ctx, [[0, 0], [0, -this.h]], rgba(c, a), 9);
      line(ctx, [[-74, 0], [74, 0]], rgba(c, a), 12);
      const L = this.end(-1);
      const R = this.end(1);
      line(ctx, [L, R], rgba(c, a), 9);
      for (const e of [L, R]) {
        line(ctx, [e, [e[0], e[1] - 28]], rgba(c, a), 6);
        ctx.fillStyle = rgba(c, a);
        ctx.beginPath();
        ctx.roundRect(e[0] - this.pan / 2, e[1] - 34, this.pan, 11, 5);
        ctx.fill();
      }
      const flat = Math.abs(L[1] - R[1]) < 3;
      disc(ctx, 0, -this.h, 13, rgba(hex(flat ? COLORS.green : COLORS.pink), a));
    }
  }

  /** 钟面。time 是从 0 点算起的分钟数，可以是会变的数 */
  class Clock extends Prop {
    constructor(s, o = {}) {
      super(s, o.at || [640, 310], { c: 'dim', ...o });
    }
    /** 某个分钟刻度的位置，k 是半径的倍数 */
    tick(min, k = 1) {
      const t = (min / 60) * 2 * PI - PI / 2;
      const r = (this.opt.r ?? 200) * k;
      return () => {
        const [x, y] = this.pos();
        return [x + r * Math.cos(t), y + r * Math.sin(t)];
      };
    }
    body(ctx, a, c) {
      const r = this.opt.r ?? 200;
      disc(ctx, 0, 0, r, night(0.9 * a));
      ctx.strokeStyle = rgba(c, a);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 7);
      ctx.stroke();
      ctx.font = `${Math.round(r * 0.19)}px ${FONT}`;
      for (let i = 0; i < 60; i++) {
        const t = (i / 60) * 2 * PI - PI / 2;
        const big = i % 5 === 0;
        const [x, y] = [Math.cos(t), Math.sin(t)];
        line(ctx, [[x * r * (big ? 0.9 : 0.94), y * r * (big ? 0.9 : 0.94)], [x * r * 0.97, y * r * 0.97]], rgba(c, a * (big ? 1 : 0.55)), big ? 4 : 2);
        if (big) {
          ctx.fillStyle = ink(a);
          ctx.fillText(String(i / 5 || 12), x * r * 0.76, y * r * 0.76);
        }
      }
      const m = val(this.opt.time ?? 0);
      const hand = (turns, len, w, col) => {
        const t = turns * 2 * PI - PI / 2;
        line(ctx, [[-Math.cos(t) * r * 0.08, -Math.sin(t) * r * 0.08], [Math.cos(t) * r * len, Math.sin(t) * r * len]], rgba(this.s.col(col), a), w);
      };
      hand(m / 720, 0.5, r * 0.055, this.opt.hc || 'gold');
      hand(m / 60, 0.68, r * 0.035, this.opt.mc || 'blue');
      disc(ctx, 0, 0, r * 0.045, ink(a));
    }
  }

  /** 量杯。at 是杯底中心；level 从 0 到 1；marks 是刻度的格数 */
  class Beaker extends Prop {
    constructor(s, o = {}) {
      super(s, o.at || [640, 540], { c: 'blue', ...o });
      this.w = o.w ?? 180;
      this.h = o.h ?? 280;
    }
    /** 液面中心，dy 往上为负 */
    top(dx = 0, dy = 0) {
      return () => {
        const [x, y] = this.pos();
        return [x + dx, y - clamp(val(this.opt.level ?? 0)) * this.h + dy];
      };
    }
    body(ctx, a, c) {
      const { w, h } = this;
      const y = -clamp(val(this.opt.level ?? 0)) * h;
      if (y < -0.5) {
        ctx.fillStyle = rgba(c, a * (val(this.opt.strength) ?? 0.5));
        ctx.beginPath();
        ctx.roundRect(-w / 2, y, w, -y, [0, 0, 16, 16]);
        ctx.fill();
        line(ctx, [[-w / 2 + 2, y], [w / 2 - 2, y]], rgba(c, a), 4);
      }
      ctx.strokeStyle = ink(a * 0.75);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-w / 2 - 8, -h - 12);
      ctx.lineTo(-w / 2, -h);
      ctx.lineTo(-w / 2, -16);
      ctx.quadraticCurveTo(-w / 2, 0, -w / 2 + 16, 0);
      ctx.lineTo(w / 2 - 16, 0);
      ctx.quadraticCurveTo(w / 2, 0, w / 2, -16);
      ctx.lineTo(w / 2, -h);
      ctx.lineTo(w / 2 + 8, -h - 12);
      ctx.stroke();
      const n = this.opt.marks || 0;
      for (let i = 1; i <= n; i++) line(ctx, [[w / 2 - 4, (-h * i) / n], [w / 2 - 30, (-h * i) / n]], ink(a * 0.6), 3);
    }
  }

  const PIPS = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  /** 骰子。roll(点数, d) 滚一下，停在这个点数 */
  class Die extends Prop {
    constructor(s, at, n = 1, o = {}) {
      super(s, at, { c: 'ink', ...o });
      this.n = n;
      this.rolls = [];
    }
    roll(n, d = 1, o = {}) {
      const t0 = this.s.t + (o.delay || 0);
      this.rolls.push({ t0, d, n });
      this.s.touch(t0 + d, t0);
      return this;
    }
    body(ctx, a, c) {
      const u = (this.opt.size ?? 90) / 2;
      const now = this.s.now;
      let n = val(this.n);
      for (const m of this.rolls) {
        if (now >= m.t0 + m.d) n = m.n;
        else if (now >= m.t0) {
          const p = (now - m.t0) / m.d;
          n = 1 + Math.floor(hash(Math.floor((now - m.t0) * 11) + m.t0 * 7) * 6);
          ctx.rotate((1 - p) ** 2 * 7);
          ctx.translate(0, -Math.abs(Math.sin(p * PI * 2.5)) * u * (1 - p));
        }
      }
      ctx.fillStyle = night(0.92 * a);
      ctx.strokeStyle = rgba(c, a);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.roundRect(-u, -u, 2 * u, 2 * u, u * 0.36);
      ctx.fill();
      ctx.stroke();
      for (const [x, y] of PIPS[clamp(Math.round(n), 0, 6)]) disc(ctx, x * u * 0.5, y * u * 0.5, u * 0.17, rgba(c, a));
    }
  }

  /** 硬币。flip('反', d) 抛一次，落下时是这一面 */
  class Coin extends Prop {
    constructor(s, at, face = '正', o = {}) {
      super(s, at, { c: 'gold', ...o });
      this.face = face;
      this.flips = [];
    }
    flip(face, d = 1, o = {}) {
      const t0 = this.s.t + (o.delay || 0);
      this.flips.push({ t0, d, face, up: o.up ?? 90, n: o.n ?? 3 });
      this.s.touch(t0 + d, t0);
      return this;
    }
    body(ctx, a, c) {
      const r = this.opt.r ?? 46;
      const now = this.s.now;
      let face = val(this.face);
      let k = 1;
      for (const m of this.flips) {
        if (now >= m.t0 + m.d) face = m.face;
        else if (now >= m.t0) {
          const p = (now - m.t0) / m.d;
          const w = Math.cos(p * m.n * 2 * PI);
          k = Math.max(0.06, Math.abs(w));
          const other = m.face === '正' ? '反' : '正';
          face = w > 0 ? (p < 0.5 ? face : m.face) : other;
          ctx.translate(0, -Math.sin(p * PI) * m.up);
        }
      }
      ctx.scale(1, k);
      disc(ctx, 0, 0, r, night(0.92 * a));
      const heads = face === '正';
      disc(ctx, 0, 0, r, rgba(c, a * (heads ? 0.75 : 0.16)));
      ctx.strokeStyle = rgba(c, a);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, 7);
      ctx.stroke();
      ctx.fillStyle = heads ? night(a) : rgba(c, a);
      ctx.font = `600 ${Math.round(r * 0.95)}px ${FONT}`;
      ctx.fillText(face, 0, r * 0.05);
    }
  }

  /** 卡片。up: false 时先扣着；flip(d) 翻一面 */
  class Card extends Prop {
    constructor(s, at, text, o = {}) {
      super(s, at, { c: 'blue', ...o });
      this.text = text;
      this.face = new Track(o.up === false ? 0 : 1);
      this.up = o.up !== false;
    }
    flip(d = 0.6, o = {}) {
      this.up = !this.up;
      return this.s.tween(this.face, this.up ? 1 : 0, d, o), this;
    }
    body(ctx, a, c) {
      const w = this.opt.w ?? 96;
      const h = this.opt.h ?? 128;
      const f = this.face.at(this.s.now);
      ctx.scale(Math.max(0.04, Math.abs(f * 2 - 1)), 1);
      ctx.beginPath();
      ctx.roundRect(-w / 2, -h / 2, w, h, 12);
      ctx.fillStyle = night(0.95 * a);
      ctx.fill();
      ctx.fillStyle = rgba(c, a * (f > 0.5 ? 0.22 : 0.5));
      ctx.fill();
      ctx.strokeStyle = rgba(c, a);
      ctx.lineWidth = 4;
      ctx.stroke();
      if (f > 0.5) {
        ctx.fillStyle = ink(a);
        ctx.font = `600 ${this.opt.size ?? 52}px ${FONT}`;
        ctx.fillText(String(val(this.text)), 0, 3);
      } else for (let i = -1; i <= 1; i++) line(ctx, [[-w * 0.24, i * h * 0.2 + 10], [w * 0.24, i * h * 0.2 - 10]], ink(a * 0.35), 4);
    }
  }

  /** 小方格：cols 列 rows 行。n 是点亮几格（从左上起一行一行数），tint(列, 行) 给单格指定颜色 */
  class Cells extends Prop {
    constructor(s, at, cols, rows, o = {}) {
      super(s, at, { c: 'blue', ...o });
      this.cols = cols;
      this.rows = rows;
    }
    /** 第 i 列第 j 行那一格的中心 */
    cell(i, j) {
      return () => {
        const [ux, uy] = [].concat(this.opt.u ?? 30, this.opt.u ?? 30);
        const [x, y] = this.pos();
        return [x + (i + 0.5) * ux, y + (j + 0.5) * uy];
      };
    }
    paint(ctx) {
      // 以整块的中心旋转、缩放
      const [ux, uy] = [].concat(this.opt.u ?? 30, this.opt.u ?? 30);
      this.half = [(val(this.cols) * ux) / 2, (val(this.rows) * uy) / 2];
      ctx.save();
      ctx.translate(...this.half);
      super.paint(ctx);
      ctx.restore();
    }
    body(ctx, a, c) {
      const [ux, uy] = [].concat(this.opt.u ?? 30, this.opt.u ?? 30);
      const gap = this.opt.gap ?? 0;
      const cols = Math.round(val(this.cols));
      const rows = Math.round(val(this.rows));
      const lit = this.opt.n == null ? Infinity : val(this.opt.n);
      const total = cols * rows * this.g('p');
      ctx.lineWidth = this.opt.w ?? 2;
      for (let k = 0; k < cols * rows && k < total; k++) {
        const i = k % cols;
        const j = Math.floor(k / cols);
        const t = this.opt.tint?.(i, j);
        const col = t ? this.s.col(t) : c;
        const on = t ? 1 : clamp(lit - k);
        ctx.beginPath();
        ctx.roundRect(i * ux - this.half[0] + gap / 2, j * uy - this.half[1] + gap / 2, ux - gap, uy - gap, Math.min(ux, uy) * (gap ? 0.16 : 0));
        ctx.fillStyle = rgba(col, a * lerp(0.05, this.opt.fill ?? 0.42, on));
        ctx.fill();
        ctx.strokeStyle = rgba(col, a * lerp(0.35, 0.95, on));
        ctx.stroke();
      }
    }
  }

  /** 小人。at 是脚的位置，h 身高；walk 给走过的像素数，腿会跟着迈 */
  class Person extends Prop {
    constructor(s, at, o = {}) {
      super(s, at, { c: 'gold', ...o });
    }
    /** 头顶上方 dy 处 */
    top(dy = -26) {
      return () => {
        const [x, y] = this.pos();
        return [x, y - (val(this.opt.h) ?? 130) + dy];
      };
    }
    body(ctx, a, c) {
      const h = val(this.opt.h) ?? 130;
      const w = h * 0.055;
      const go = this.opt.walk == null ? null : val(this.opt.walk);
      const q = go == null ? 0 : Math.sin((go / h) * 5.5);
      const f = this.opt.flip ? -1 : 1;
      const st = rgba(c, a);
      const hip = [0, -h * 0.42];
      const neck = [f * h * (go == null ? 0 : 0.03), -h * 0.75];
      const leg = go == null ? 0.1 : 0.2 * q;
      line(ctx, [[-leg * h, 0], hip, [leg * h, 0]], st, w);
      line(ctx, [hip, neck], st, w * 1.35);
      const arm = go == null ? 0.14 : 0.17 * q;
      line(ctx, [[-arm * h, -h * 0.47], [neck[0], -h * 0.7], [arm * h, -h * 0.47]], st, w);
      disc(ctx, neck[0], -h * 0.87, h * 0.125, st);
    }
  }

  /** 量角器。at 是圆心，turn 用来转到任意方向 */
  class Protractor extends Prop {
    constructor(s, o = {}) {
      super(s, o.at || [640, 500], { c: 'blue', ...o });
    }
    body(ctx, a, c) {
      const r = this.opt.r ?? 260;
      ctx.beginPath();
      ctx.arc(0, 0, r, PI, 0);
      ctx.closePath();
      ctx.fillStyle = rgba(c, a * 0.1);
      ctx.fill();
      ctx.strokeStyle = rgba(c, a);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = rgba(c, a);
      ctx.font = `${Math.max(26, Math.round(r * 0.1))}px ${FONT}`;
      for (let d = 0; d <= 180; d += 5) {
        const t = (-d * PI) / 180;
        const [x, y] = [Math.cos(t), Math.sin(t)];
        const k = d % 30 === 0 ? 0.88 : d % 10 === 0 ? 0.92 : 0.96;
        line(ctx, [[x * r * k, y * r * k], [x * r, y * r]], rgba(c, a * 0.8), d % 10 ? 1.6 : 3);
        if (d % 30 === 0 && d % 180) ctx.fillText(String(d), x * r * 0.76, y * r * 0.76);
      }
    }
  }

  /** 图标（emoji）。flip 左右翻转 */
  class Icon extends Prop {
    constructor(s, ch, at, o = {}) {
      super(s, at, o);
      this.ch = ch;
    }
    body(ctx, a) {
      if (this.opt.flip) ctx.scale(-1, 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = ink(1);
      ctx.font = `${this.opt.size ?? 90}px ${FONT}`;
      ctx.fillText(String(val(this.ch)), 0, 0);
    }
  }

  return {
    balance(o) { return new Balance(this, o); },
    clock(o) { return new Clock(this, o); },
    beaker(o) { return new Beaker(this, o); },
    die(at, n, o) { return new Die(this, at, n, o); },
    coin(at, face, o) { return new Coin(this, at, face, o); },
    card(at, text, o) { return new Card(this, at, text, o); },
    cells(at, cols, rows, o) { return new Cells(this, at, cols, rows, o); },
    person(at, o) { return new Person(this, at, o); },
    protractor(o) { return new Protractor(this, o); },
    icon(ch, at, o) { return new Icon(this, ch, at, o); },
  };
}
