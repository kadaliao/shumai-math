// 空间向量及其运算
// 核心画面：无人机沿三个方向飞 3、4、12，直飞却只要 13；三个方向全躺在地上，点只能铺满地面，翘起一个才铺满空间
export default ({ PI, TAU, range, lerp, clamp }) => {
  // ── 三维小工具：面会挡住后面的线，挡住的部分自动画成虚线，镜头转到哪里都对 ──
  const val = (f) => (typeof f === 'function' ? f() : f);
  const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
  const sub = (a, b) => add(a, b, -1);
  const mul = (a, k) => a.map((v) => v * k);
  const mid = (a, b, k = 0.5) => add(a, sub(b, a), k);
  const dot = (a, b) => a.reduce((t, v, i) => t + v * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.hypot(...a);
  const unit = (a) => mul(a, 1 / (norm(a) || 1));
  const rad = (d) => (d * PI) / 180;
  /** 两个向量的夹角，单位是度 */
  const between = (a, b) => (Math.acos(clamp(dot(a, b) / (norm(a) * norm(b) || 1), -1, 1)) * 180) / PI;
  /** 顺着 v 的方向看过去，镜头要转到的两个角 */
  const along = (v) => [Math.atan2(v[0], v[1]), -Math.asin(v[2] / norm(v))];
  /** 点 p 绕过 o、方向是 u 的轴转 t */
  const spin = (p, o, u, t) => {
    const [q, k] = [sub(p, o), unit(u)];
    const [c, n] = [Math.cos(t), Math.sin(t)];
    const [w, d] = [cross(k, q), dot(k, q)];
    return o.map((v, i) => v + q[i] * c + w[i] * n + k[i] * d * (1 - c));
  };
  const room = (s, o) => {
    const sp = s.space({ dist: 400, ...o });
    const walls = [];
    const rgba = (x, al) => `rgba(${x.g('c').map(Math.round).join(',')},${al.toFixed(3)})`;
    const trace = (ctx, q, close) => {
      ctx.beginPath();
      q.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
      if (close) ctx.closePath();
    };
    const inside = (x, y, Q) => Q.reduce((odd, [ax, ay], i) => {
      const [bx, by] = Q[(i + 1) % Q.length];
      return ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax) ? !odd : odd;
    }, false);
    /** 这一刻的所有面 → 判断某一点有没有被挡住 */
    const seer = (skip = []) => {
      const W3 = walls.filter((w) => w.on() > 0.3 && !skip.includes(w.id)).flatMap((w) => w.polys().map((Q) => {
        const V = Q.map((q) => sp.view(q));
        const n = unit(cross(sub(V[1], V[0]), sub(V[2], V[0])));
        return { V, n, k: dot(n, V[0]) };
      })).filter((w) => Math.abs(w.n[2]) > 0.02);
      return ([x, y, d]) => W3.some((w) => (w.k - w.n[0] * x - w.n[1] * y) / w.n[2] < d - 0.03 && inside(x, y, w.V));
    };
    /** 一批折线。skip 是不挡它的面，over 表示永远在最前面 */
    const wire = (lists, o = {}) => {
      const x = s.custom((ctx, { a, p }) => {
        const hid = o.over ? () => false : seer(o.skip);
        const w = (o.w ?? 5) * x.g('k');
        ctx.lineJoin = 'round';
        const stroke = (S, h) => {
          trace(ctx, S.map((z) => z.q));
          ctx.lineCap = h || o.dash ? 'butt' : 'round';
          if (!h && !o.dash && o.glow !== 0) {
            ctx.strokeStyle = rgba(x, a * 0.14);
            ctx.lineWidth = w * 3.4;
            ctx.stroke();
          }
          ctx.setLineDash(h ? [w * 1.6 + 3, w * 1.4 + 4] : o.dash ? [w * 2.4, w * 2.2] : []);
          ctx.strokeStyle = rgba(x, a * (h ? (o.ghost ?? 0.5) : (o.a ?? 1)));
          ctx.lineWidth = h ? w * 0.72 : w;
          ctx.stroke();
          ctx.setLineDash([]);
        };
        for (const L of val(lists)) {
          const Q = L.map(val);
          const n = Math.max(1, Math.round((o.n ?? 72) / (Q.length - 1)));
          const all = [Q[0]];
          for (let i = 0; i + 1 < Q.length; i++) for (let j = 1; j <= n; j++) all.push(mid(Q[i], Q[i + 1], j / n));
          const end = (all.length - 1) * p;
          const m = Math.floor(end);
          const cut = all.slice(0, m + 1);
          if (m < all.length - 1 && end > m) cut.push(mid(all[m], all[m + 1], end - m));
          if (cut.length < 2) continue;
          const S = cut.map((q) => ({ q: sp.P(q), h: hid(sp.view(q)) }));
          for (let i = 0; i < S.length - 1;) {
            const h = S[i].h && S[i + 1].h;
            let j = i + 1;
            while (j < S.length - 1 && (S[j].h && S[j + 1].h) === h) j++;
            stroke(S.slice(i, j + 1), h);
            i = j;
          }
          if (o.head) {
            const [t, b] = [S[S.length - 1].q, S[0].q];
            const l = Math.hypot(t[0] - b[0], t[1] - b[1]);
            const g = Math.atan2(t[1] - b[1], t[0] - b[0]);
            const z = Math.min(10 + w * 2.6, l);
            trace(ctx, [[t[0] + Math.cos(g) * w * 0.6, t[1] + Math.sin(g) * w * 0.6], ...[-0.42, 0.42].map((d) => [t[0] - z * Math.cos(g + d), t[1] - z * Math.sin(g + d)])], true);
            ctx.fillStyle = rgba(x, a);
            ctx.fill();
          }
        }
      }, { c: o.c ?? 'ink' });
      return x;
    };
    const line = (a, b, o) => wire(() => [[val(a), val(b)]], o);
    const arrow = (a, b, o) => line(a, b, { head: true, w: 7, ...o });
    /** 半透明的一片平面；w 是边框的粗细，wall:false 表示不挡线 */
    const face = (pts, o = {}) => {
      const x = s.custom((ctx, { a }) => {
        trace(ctx, val(pts).map((q) => sp.P(val(q))), true);
        if (o.solid) {
          ctx.fillStyle = `rgba(5,6,15,${a * o.solid})`;
          ctx.fill();
        }
        ctx.fillStyle = rgba(x, a * val(o.fill ?? 0.16));
        ctx.fill();
      }, { c: o.c ?? 'blue' });
      x.id = x;
      if (o.wall !== false) walls.push({ id: x, on: () => x.g('o'), polys: () => [val(pts).map(val)] });
      if (o.w) x.kids.push((x.rim = wire(() => { const q = val(pts).map(val); return [[...q, q[0]]]; }, { c: o.c ?? 'blue', w: o.w, glow: 0, a: o.edge ?? 0.8, skip: [x] })));
      return x;
    };
    /** 不透明的实物：faces 给出 [{ q: 顶点, c: 颜色, f: 浓淡 }]，自动按远近排序 */
    const block = (faces, o = {}) => {
      const x = s.custom((ctx, { a, c }) => {
        const F = val(faces).map((f) => ({ ...f, d: f.q.reduce((t, q) => t + sp.view(q)[2], 0) / f.q.length })).sort((m, n) => n.d - m.d);
        ctx.lineJoin = 'round';
        for (const f of F) {
          trace(ctx, f.q.map((q) => sp.P(q)), true);
          ctx.fillStyle = `rgba(5,6,15,${a * (o.solid ?? 0.92)})`;
          ctx.fill();
          ctx.fillStyle = c(f.c ?? o.c ?? 'blue', f.f ?? 0.3);
          ctx.fill();
          ctx.strokeStyle = c(f.c ?? o.c ?? 'blue', o.edge ?? 0.9);
          ctx.lineWidth = o.w ?? 2.5;
          ctx.stroke();
        }
      });
      x.id = x;
      if (o.wall !== false) walls.push({ id: x, on: () => x.g('o'), polys: () => val(faces).map((f) => f.q) });
      return x;
    };
    /** 角 AOB：贴着那个平面画的一段弧，fill 是扇形的浓淡 */
    const arc = (A, O, B, o = {}) => {
      const pts = () => {
        const c = val(O);
        const u = unit(sub(val(A), c));
        const v0 = unit(sub(val(B), c));
        const t = Math.acos(clamp(dot(u, v0), -1, 1));
        const v = unit(sub(v0, mul(u, dot(u, v0))));
        const r = val(o.r ?? 0.6);
        return { c, r, u, v, t, at: (k, q = r) => add(add(c, u, q * Math.cos(k * t)), v, q * Math.sin(k * t)) };
      };
      const ring = () => { const g = pts(); return range(33).map((i) => g.at(i / 32)); };
      const x = wire(() => [ring()], { w: 5, over: true, ...o });
      if (o.fill) x.kids.push(face(() => [val(O), ...ring()], { c: o.c, fill: o.fill, wall: false }));
      if (o.label) x.kids.push((x.label = s.label(o.label, () => {
        const g = pts();
        const [p, q] = [sp.P(g.c), sp.P(g.at(0.5))];
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
        const k = 1 + (o.gap ?? 36) / Math.max(l, 14);
        return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
      }, { size: 40, c: o.c, ...o.lab })));
      return x;
    };
    /** 直角标记，贴着那个平面画 */
    const square = (A, O, B, o = {}) => wire(() => {
      const c = val(O);
      const r = o.r ?? 0.32;
      const [u, v] = [A, B].map((q) => mul(unit(sub(val(q), c)), r));
      return [[add(c, u), add(add(c, u), v), add(c, v)]];
    }, { w: 4, over: true, glow: 0, n: 2, ...o });
    /** 点旁边的字：从 from 往外推 gap 个像素 */
    const tag = (text, p, o = {}) => {
      const { from = [0, 0, 0], gap = 32, off, ...rest } = o;
      return s.label(text, () => {
        const a = sp.P(val(p));
        if (off) return add(a.slice(0, 2), val(off));
        const b = sp.P(val(from));
        const k = gap / Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), gap * 0.8);
        return [a[0] + (a[0] - b[0]) * k, a[1] + (a[1] - b[1]) * k];
      }, { size: 38, ...rest });
    };
    const look = (yaw, pitch, d = 1.4, o) => {
      sp.yaw.to(yaw, d, o);
      sp.pitch.to(pitch, d, o);
    };
    return { sp, wire, line, arrow, face, block, arc, square, tag, look, P: (q) => sp.P(q), dot: (p, o) => sp.dot(p, o) };
  };
  /** 正方体（长方体）的 8 个顶点，按 A B C D A₁ B₁ C₁ D₁ 的次序；6 个面；12 条棱 */
  const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  const EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];

  const O = [0, 0, 0];
  /** 无人机：一个机身，四个旋翼 */
  const drone = (s, at) => s.custom((ctx, { c, a, t }) => {
    const [x, y] = at();
    ctx.lineCap = 'round';
    ctx.strokeStyle = c('ink');
    ctx.lineWidth = 5;
    for (const [dx, dy] of [[-34, -8], [34, -8], [-24, 10], [24, 10]]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(x + dx, y + dy - 4, 17 * (0.55 + 0.45 * Math.abs(Math.sin(t * 23 + dx))), 4, 0, 0, TAU);
      ctx.fillStyle = c('dim', 0.75 * a);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.ellipse(x, y, 15, 9, 0, 0, TAU);
    ctx.fillStyle = c('orange');
    ctx.fill();
  });
  const floor = (R, x0, x1, y0, y1) => [
    R.face([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], { c: 'dim', fill: 0.12, w: 2, wall: false }),
    R.wire([...range(x1 - x0 + 1).map((i) => [[x0 + i, y0, 0], [x0 + i, y1, 0]]), ...range(y1 - y0 + 1).map((i) => [[x0, y0 + i, 0], [x1, y0 + i, 0]])], { c: 'dim', w: 1.4, glow: 0, a: 0.35, n: 8 }),
  ];
  // 棱长为 2 的正方体，D 是原点
  const CV = [[2, 0, 0], [2, 2, 0], [0, 2, 0], [0, 0, 0], [2, 0, 2], [2, 2, 2], [0, 2, 2], [0, 0, 2]];
  const NAMES = ['A', 'B', 'C', 'D', 'A_1', 'B_1', 'C_1', 'D_1'];
  const NOFF = [[-32, -14], [6, 34], [16, 32], [-26, -22], [-36, 0], [-30, 24], [20, -26], [-36, -8]];
  const E = [2, 2, 1];
  const F0 = [0, 1, 0];
  const cube = (R) => ({
    faces: FACES.map((q) => R.face(q.map((i) => CV[i]), { c: 'dim', fill: 0.04 })),
    wire: R.wire(EDGES.map((e) => e.map((i) => CV[i])), { c: 'dim', w: 4, glow: 0 }),
    tags: NAMES.map((n, i) => R.tag(`$${n}$`, CV[i], { off: NOFF[i], size: 36, c: [0, 7].includes(i) ? 'ink' : 'dim' })),
  });

  return {
    scenes: [
      {
        title: '直飞有多远',
        say: '无人机从 O 点出发：[x]向东飞 3 米，[y]向北飞 4 米，[z]再升高 12 米，到了 P。[sum]一共飞了 19 米。[q]要是不拐弯，从 O 直飞到 P，有多远？',
        draw(s) {
          const R = room(s, { at: [520, 520], scale: 37, yaw: -0.5, pitch: 0.36 });
          const [x, y, z] = [s.num(0), s.num(0), s.num(0)];
          // 开头凑近看地面，升高的时候镜头退远
          const near = s.num(1);
          Object.defineProperty(R.sp, 'k', { get: () => lerp(37, 88, near.v) });
          R.sp.c = { get 0() { return lerp(520, 400, near.v); }, get 1() { return lerp(520, 400, near.v); } };
          s.at(0).group(floor(R, -2, 7, -2, 6)).show(0.4);
          R.tag('$O$', O, { off: [-28, 14], size: 44 }).show(0.4);
          const lx = R.line(O, () => [x.v, 0, 0], { c: 'pink', w: 9 });
          const ly = R.line([3, 0, 0], () => [3, y.v, 0], { c: 'green', w: 9 });
          const lz = R.line([3, 4, 0], () => [3, 4, z.v], { c: 'blue', w: 9 });
          const d = drone(s, () => { const p = R.P([x.v, y.v, z.v]); return [p[0], p[1] - 8]; });
          lx.show(0.1);
          d.show(0.4);
          s.at('x');
          x.to(3, 1);
          R.tag('东 3', [1.5, 0, 0], { off: [-26, 36], c: 'pink', size: 40 }).show(0.4, { delay: 0.6 });
          s.at('y', -0.1);
          ly.show(0.1);
          y.to(4, 1);
          R.tag('北 4', [3, 2, 0], { off: () => [lerp(62, 74, near.v), 22], c: 'green', size: 40 }).show(0.4, { delay: 0.6 });
          s.at('z', -0.1);
          lz.show(0.1);
          near.to(0, 1.6);
          z.to(12, 1.6);
          R.tag('上 12', [3, 4, 6], { off: [66, 0], c: 'blue', size: 40 }).show(0.4, { delay: 1 });
          R.tag('$P$', [3, 4, 12], { off: [58, 6], size: 46 }).show(0.4, { delay: 1.5 });
          s.at('sum', 0.1);
          s.tex('\\pink{3}+\\green{4}+\\blue{12}=19', [970, 200], { size: 56 }).show();
          s.at('q', 0.4);
          const op = R.line(O, [3, 4, 12], { c: 'gold', w: 7, dash: true, over: true });
          op.draw(1.2);
          s.label('?', [970, 380], { size: 150, c: 'gold' }).pop(0.5, { delay: 1 });
          R.sp.yaw.to(-0.8, 3);
        },
        ask: { q: '从 O 直飞到 P，有多远？', options: ['13 米', '16 米', '19 米'], answer: 0, why: '两个直角三角形就能算出来：一个躺在地面上，一个立在它上面。' },
      },
      {
        title: '两次勾股',
        say: '[top]先从正上方看地面：东 3、北 4，斜着就是 5。[side]再转到侧面：5 是底，12 是高，斜边 13。[eq]两次勾股并成一步：三个坐标各自平方，加起来，再开方。[vec]3、4、12，这三个数，就是这支箭的坐标。[h]高度随便改，公式照样管用。',
        draw(s) {
          const R = room(s, { at: [330, 555], scale: 40, yaw: -0.8, pitch: 0.36 });
          const h = s.num(12, { min: 1, max: 12, step: 0.5, label: '飞多高', fmt: (v) => `${+v.toFixed(1)}` });
          const up = () => clamp((R.sp.pitch.v - 0.36) / (PI / 2 - 0.36));
          Object.defineProperty(R.sp, 'k', { get: () => lerp(40, 88, up()) });
          R.sp.c = { 0: 330, get 1() { return lerp(555, 500, up()); } };
          const [A, H] = [[3, 0, 0], [3, 4, 0]];
          const P = () => [3, 4, h.v];
          s.at(0).group(floor(R, -1, 5, -1, 5)).show(0.3);
          const lx = R.line(O, A, { c: 'pink', w: 9 });
          const ly = R.line(A, H, { c: 'green', w: 9 });
          const lz = R.line(H, P, { c: 'blue', w: 9 });
          const op = R.arrow(O, P, { c: 'gold', w: 9, over: true });
          s.group(lx, ly, lz).show(0.3);
          const slide = (a, b) => () => [lerp(a[0], b[0], up()), lerp(a[1], b[1], up())];
          const tg = [R.tag('$O$', O, { off: [-28, 16], size: 42 }), R.tag('$P$', P, { off: slide([30, -14], [28, -26]), size: 42 })];
          s.group(tg).show(0.3);
          s.at('top', -0.1);
          s.group(lz, tg[1]).hide(0.2);
          R.look(0, PI / 2, 1.5);
          const n3 = R.tag('3', mul(A, 0.5), { off: slide([-10, 32], [0, 34]), c: 'pink', size: 44 });
          const n4 = R.tag('4', mid(A, H), { off: slide([30, 16], [32, 0]), c: 'green', size: 44 });
          s.at('top', 1.5);
          s.group(n3, n4).show(0.3, { gap: 0.5 });
          const sq1 = R.square(O, A, H, { r: 0.35 });
          sq1.show(0.3, { delay: 0.4 });
          const oh = R.line(O, H, { c: 'orange', w: 9 });
          s.at('top', 3.3);
          oh.draw(0.6);
          const n5 = R.tag('5', mul(H, 0.5), { off: slide([0, 32], [-22, -26]), c: 'orange', size: 48 });
          n5.show(0.4, { delay: 0.4 });
          s.at('side', -0.1);
          s.group(sq1).hide(0.3);
          s.group(lx, ly, n3, n4).dim(0.15);
          lz.draw(1, { delay: 0.8 });
          tg[1].show(0.4, { delay: 1.6 });
          R.look(-Math.atan2(4, 3), 0, 1.7);
          R.square(O, H, P, { r: 0.6 }).show(0.3, { delay: 1.6 });
          s.at('side', 2.4);
          R.tag(() => (h.v > 1.6 ? `${+h.v.toFixed(1)}` : ''), () => mid(H, P()), { off: [36, 0], c: 'blue', size: 44 }).show();
          s.at('side', 3.7);
          op.draw(0.7);
          const L = () => Math.hypot(5, h.v);
          R.tag(() => `**${+L().toFixed(1)}**`, () => mul(P(), 0.5), { off: [-46, -14], c: 'gold', size: 52 }).show(0.4, { delay: 0.5 });
          s.at('eq', -0.1);
          R.look(-0.6, 0.3, 1.8);
          s.group(lx, ly, n3, n4).undim(0.5);
          n5.hide(0.3);
          oh.dim(0.5);
          const x = 890;
          s.tex(() => `|OP|=\\sqrt{\\pink{3}^2+\\green{4}^2+\\blue{${+h.v.toFixed(1)}}^2}`, [x, 210], { size: 58 }).show(0.4, { delay: 1.2 });
          const res = s.tex(() => `=\\sqrt{${+(25 + h.v ** 2).toFixed(2)}}${Number.isInteger(+L().toFixed(4)) ? '=' : '\\approx'}${+L().toFixed(1)}`, [x, 330], { size: 58, c: 'gold' });
          res.show(0.4, { delay: 3 });
          s.at('vec', 0.1);
          s.tex(() => `\\overrightarrow{OP}=(\\pink{3},\\green{4},\\blue{${+h.v.toFixed(1)}})`, [x, 480], { size: 58 }).show();
          op.pulse(0.9, { by: 1.5, delay: 0.6 });
          s.at('h', -0.1);
          h.to(2, 1.8);
          s.wait(1.9);
          h.to(9, 1.4);
        },
      },
      {
        title: '哪三个方向才行',
        say: '东、北、上，三个方向各走几步，哪儿都到得了。[any]是不是随便三个方向都行？[flat]让第三支箭也躺到地上，试试看。[try]不管怎么搭配，点全铺在地面，头顶上的 P，永远够不着。[tilt]只要它翘起来一点点，点就离开了地面，铺满整个空间。[name]所以，三支箭不在同一个平面里，才能当基底。',
        draw(s) {
          const R = room(s, { at: [435, 435], scale: 86, yaw: -0.5, pitch: 0.36 });
          const t = s.num(90, { min: 0, max: 90, step: 1, label: '第三支箭翘起', fmt: (v) => `${Math.round(v)}°` });
          const [a, b] = [[1.15, 0, 0], [0, 1.15, 0]];
          const c = () => [0.6 * Math.cos(rad(t.v)), -0.6 * Math.cos(rad(t.v)), 1.25 * Math.sin(rad(t.v))];
          s.at(0);
          R.face([[-3.6, -3.6, 0], [3.6, -3.6, 0], [3.6, 3.6, 0], [-3.6, 3.6, 0]], { c: 'dim', fill: 0.14, w: 2.5, wall: false }).show(0.3);
          const n = s.num(0);
          const cloud = s.custom((ctx, { c: col, a: al }) => {
            // 三个方向各走 −2～2 步，能到的地方
            const list = range(5).flatMap((i) => range(5).flatMap((j) => range(3).map((k) => [i - 2, j - 2, k])));
            // 沿第三支箭的方向连起来，看得出一层一层是怎么抬高的
            ctx.strokeStyle = col('blue', al * 0.3);
            ctx.lineWidth = 2;
            for (const [i, j, k] of list) {
              const g = clamp(n.v * 3 - 2);
              if (k || g <= 0) continue;
              const base = add(mul(a, i), b, j);
              ctx.beginPath();
              ctx.moveTo(...R.P(base).slice(0, 2));
              ctx.lineTo(...R.P(add(base, c(), 2 * g)).slice(0, 2));
              ctx.stroke();
            }
            for (const [i, j, k] of list) {
              const far = Math.max(Math.abs(i), Math.abs(j), k);
              const g = clamp(n.v * 3 - far);
              if (g <= 0) continue;
              const [x, y] = R.P(add(add(mul(a, i * g), b, j * g), c(), k * g));
              if (y < 20 || y > 630) continue;
              ctx.beginPath();
              ctx.arc(x, y, 7.5, 0, TAU);
              ctx.fillStyle = col(k ? 'blue' : 'dim', al * (k ? 0.95 : 0.8));
              ctx.fill();
            }
          });
          const ars = [R.arrow(O, a, { c: 'pink', w: 9, over: true }), R.arrow(O, b, { c: 'green', w: 9, over: true }), R.arrow(O, c, { c: 'blue', w: 9, over: true })];
          s.group(ars).draw(0.6, { gap: 0.35 });
          const Q = [1.15, 0, 2.5];
          const target = R.dot(Q, { c: 'gold', r: 12 });
          const tq = R.tag('$P$', Q, { off: [30, -14], c: 'gold', size: 46 });
          s.at(1.8);
          s.group(target, tq).show(0.4);
          // 走到 P 的路：第一支箭走一步，第三支箭走两步
          const way = R.wire(() => (t.v > 88 ? [[O, a, add(a, c(), 2)]] : []), { c: 'gold', w: 6, over: true });
          way.draw(1.4, { delay: 0.3 });
          s.at(3.4);
          cloud.show(0.1);
          n.to(1, 1.5);
          s.at('any', 0.2);
          s.group(ars).pulse(0.6, { by: 1.5, gap: 0.3 });
          s.at('flat', -0.1);
          n.to(0, 0.7);
          t.to(0, 1.7, { delay: 0.7 });
          const word = s.label(() => (t.v < 0.6 ? '只铺满地面' : '铺满空间'), [1030, 220], { size: 60, c: 'blue', weight: 700 });
          s.at('try', -0.1);
          n.to(1, 1.6);
          word.show(0.4, { delay: 1.4 });
          s.at('try', 2.2);
          R.look(-0.9, 0.08, 1.4);
          target.pulse(0.8, { by: 1.8, delay: 1.4 });
          tq.pulse(0.8, { by: 1.5, delay: 1.4 });
          s.at('tilt', -0.3);
          R.look(-0.5, 0.3, 1.2);
          t.to(14, 1.4);
          s.wait(1.6);
          t.to(90, 2.2);
          s.at('name', 0.2);
          s.label('不共面，才是基底', [1030, 330], { size: 44 }).show();
          R.sp.yaw.to(0.1, 3.4);
          t.to(60, 2.6);
        },
      },
      {
        title: '隔空垂直吗',
        say: '有了坐标，还能判断垂直。[box]正方体棱长是 2，[ae]从 A 到{$BB_1$|B B 1}的中点 E，连一条线；[df]从{$D_1$|D 1}到 CD 的中点 F，再连一条。[q]这两条线，一前一后，根本没碰着。它们垂直吗？',
        draw(s) {
          const R = room(s, { at: [500, 425], scale: 140, yaw: -1.95, pitch: 0.3 });
          s.at(0);
          const Q = cube(R);
          s.group(Q.faces).show(0.2);
          Q.wire.draw(1.4);
          s.group(Q.tags).show(0.3, { delay: 0.6, gap: 0.08 });
          s.at('box', 0.1);
          R.tag('2', mid(CV[1], CV[0]), { off: [-4, 34], size: 40 }).show();
          s.at('ae', 0.2);
          const ae = R.arrow(CV[0], E, { c: 'gold', w: 9 });
          ae.draw(0.9);
          R.dot(E, { c: 'gold', r: 9 }).pop(0.3, { delay: 0.6 });
          R.tag('$E$', E, { off: [30, 6], c: 'gold', size: 42 }).show(0.3, { delay: 0.6 });
          s.at('df', 0.2);
          const df = R.arrow(CV[7], F0, { c: 'violet', w: 10, ghost: 0.95 });
          df.draw(0.9);
          R.dot(F0, { c: 'violet', r: 9 }).pop(0.3, { delay: 0.6 });
          R.tag('$F$', F0, { off: [16, 32], c: 'violet', size: 42 }).show(0.3, { delay: 0.6 });
          s.at('q', -0.1);
          R.look(-2.35, 0.36, 2.8);
          s.label('⊥ ?', [1080, 300], { size: 100 }).pop(0.5, { delay: 2.4 });
        },
        ask: { q: '这两条没碰着的线，垂直吗？', options: ['垂直', '不垂直', '没有交点，谈不上垂直'], answer: 0, why: '异面直线也可以垂直，看的是方向。用眼睛看不准，用坐标一算就知道。' },
      },
      {
        title: '乘一乘就知道',
        say: '以 D 为原点，写坐标。[sub]终点减起点：AE 是 0、2、1；[sub2]{$D_1F$|D 1 F}是 0、1、负 2。[mul]对应的坐标相乘，再加起来：0 加 2 减 2，正好是 0。垂直！[see]转到侧面看，果然是直角。[move]把 F 挪一挪，得数就不是 0 了：[neg]负的，是钝角；[pos]正的，是锐角。',
        draw(s) {
          const R = room(s, { at: [330, 465], scale: 145, yaw: -1.95, pitch: 0.3 });
          const t = s.num(1, { min: 0, max: 2, step: 0.05, label: '$F$ 的位置', fmt: (v) => v.toFixed(2) });
          const F = () => [0, t.v, 0];
          const u = [0, 2, 1];
          const w = () => [0, t.v, -2];
          s.at(0);
          const Q = cube(R);
          s.group(Q.faces, Q.wire).show(0.2);
          s.group(Q.tags).show(0.2);
          const ae = R.arrow(CV[0], E, { c: 'gold', w: 9 });
          const df = R.arrow(CV[7], F, { c: 'violet', w: 10, ghost: 0.95 });
          const te = R.tag('$E$', E, { off: [30, 6], c: 'gold', size: 42 });
          const tf = R.tag('$F$', F, { off: [4, 34], c: 'violet', size: 42 });
          s.group(ae, df, te, tf).show(0.2);
          s.at(0.4);
          const axes = [[2.9, 0, 0], [0, 2.75, 0], [0, 0, 2.6]].map((v, i) => [R.arrow(O, v, { c: 'ink', w: 4, glow: 0 }), R.tag(`$${'xyz'[i]}$`, v, { off: [[-22, 4], [22, 0], [22, -6]][i], size: 36 })]);
          axes.forEach(([l, g], i) => { l.draw(0.5, { delay: i * 0.3 }); g.show(0.3, { delay: i * 0.3 + 0.3 }); });
          const x = 975;
          const num = (v) => `${+v.toFixed(2)}`;
          s.at('sub', 0.2);
          const r0 = s.tex('\\gold{\\overrightarrow{AE}}=(2,2,1)-(2,0,0)', [x, 110], { size: 44 });
          r0.show();
          s.at('sub', 1.7);
          r0.hide(0.25);
          s.tex('\\gold{\\overrightarrow{AE}}=(0,\\ 2,\\ 1)', [x, 110], { size: 52 }).show(0.35, { delay: 0.25 });
          s.at('sub2', 0.6);
          const r2 = s.tex(() => `\\violet{\\overrightarrow{D_1F}}=(0,\\ ${num(t.v)},\\ -2)`, [x, 210], { size: 52 });
          r2.show();
          s.at('mul', 0.2);
          s.tex(() => `0\\times0+2\\times${num(t.v)}+1\\times(-2)`, [x, 330], { size: 42 }).write(1.2);
          const dp = () => 2 * t.v - 2;
          s.at('mul', 4.6);
          const r = s.tex(() => `=${num(dp())}`, [x, 420], { size: 76, c: 'green' });
          r.pop();
          const word = s.label(() => (Math.abs(dp()) < 0.03 ? '垂直' : dp() < 0 ? '钝角' : '锐角'), [x, 530], { size: 66, weight: 700, c: 'green' });
          word.show(0.4, { delay: 0.9 });
          s.at('see', -0.1);
          s.group(axes.map(([l, g]) => [l, g]).flat()).hide(0.3);
          s.group(Q.tags.filter((_, i) => ![0, 7].includes(i))).hide(0.3);
          R.look(-PI / 2, 0, 1.7);
          // 正对侧面时，两支箭看起来交叉的地方
          const K = () => {
            const [a, b, c, d] = [CV[0], E, CV[7], F()].map((p) => R.P(p));
            const [p, q] = [[b[0] - a[0], b[1] - a[1]], [d[0] - c[0], d[1] - c[1]]];
            const k = ((c[0] - a[0]) * q[1] - (c[1] - a[1]) * q[0]) / (p[0] * q[1] - p[1] * q[0]);
            return { o: [a[0] + p[0] * k, a[1] + p[1] * k], p: unit(p), q: unit(q) };
          };
          const mark = s.custom((ctx, { c }) => {
            const { o, p, q } = K();
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 6;
            ctx.beginPath();
            if (Math.abs(dp()) < 0.03) {
              const at = (m, n) => [o[0] + (p[0] * m + q[0] * n) * 34, o[1] + (p[1] * m + q[1] * n) * 34];
              [at(1, 0), at(1, 1), at(0, 1)].forEach((z, i) => ctx[i ? 'lineTo' : 'moveTo'](...z));
            } else ctx.arc(o[0], o[1], 46, Math.atan2(p[1], p[0]), Math.atan2(q[1], q[0]));
            ctx.stroke();
          });
          s.at('see', 1.7);
          mark.show(0.4);
          s.at('move', -0.1);
          t.to(0.3, 1.6);
          s.at('neg', 0.4);
          word.pulse(0.7, { by: 1.25 });
          s.at('pos', -0.9);
          t.to(1.8, 1.3);
          s.at('pos', 0.6);
          word.pulse(0.7, { by: 1.25 });
        },
      },
      {
        title: '三个数，都算得出',
        say: '回到无人机。[d]自己跟自己相乘：9 加 16 加 144，得 169，[r]开方，还是 13。[fin]多长、垂不垂直、夹角多大，三个坐标乘一乘、加一加，就都有了。',
        draw(s) {
          const R = room(s, { at: [290, 540], scale: 36, yaw: -0.6, pitch: 0.34 });
          const k = s.num(0);
          const P = [3, 4, 12];
          s.at(0).group(floor(R, -2, 7, -2, 6)).show(0.3);
          const legs = [R.line(O, [3, 0, 0], { c: 'pink', w: 6 }), R.line([3, 0, 0], [3, 4, 0], { c: 'green', w: 6 }), R.line([3, 4, 0], P, { c: 'blue', w: 6 })];
          s.group(legs).show(0.3);
          const op = R.line(O, () => mul(P, Math.max(0.001, k.v)), { c: 'gold', w: 9, over: true });
          op.show(0.1);
          const d = drone(s, () => { const p = R.P(mul(P, k.v)); return [p[0], p[1] - 8]; });
          d.show(0.3);
          s.at(0.4);
          k.to(1, 3);
          s.at('d', 0.4);
          const sq = s.tex('\\overrightarrow{OP}\\cdot\\overrightarrow{OP}=\\p{a}{\\pink{9}}\\p{b}{{}+\\green{16}}\\p{c}{{}+\\blue{144}}\\p{e}{{}=169}', [915, 200], { size: 46 });
          ['a', 'b', 'c', 'e'].forEach((p) => sq.part(p).hidden());
          sq.show(0.4);
          // 念到哪个数，就出哪个数，对应的那条边跟着亮
          const D = s.span('d', 'r');
          [['a', 0.27], ['b', 0.36], ['c', 0.48]].forEach(([p, at], i) => {
            sq.part(p).show(0.4, { delay: D * at - 0.4 });
            legs[i].pulse(0.8, { by: 1.8, delay: D * at - 0.4 });
          });
          sq.part('e').show(0.4, { delay: D * 0.74 - 0.4 });
          s.at('r', 0.1);
          s.tex('|OP|=\\sqrt{169}=13', [915, 320], { size: 62, c: 'gold' }).show();
          op.pulse(0.9, { by: 1.6, delay: 0.5 });
          s.at('fin', -0.1);
          R.sp.yaw.to(0.5, 5);
          s.group(['长度', '垂直', '夹角'].map((w, i) => s.label(w, [760 + i * 170, 480], { size: 50, c: 'green' }))).show(0.4, { gap: 0.75, delay: 0.2 });
        },
      },
    ],
  };
};
