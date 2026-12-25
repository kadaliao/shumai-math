// 用空间向量解立体几何
// 核心画面：每个平面垂直插一支箭，平面的角变成箭的角；镜头顺着棱看过去，两个直角、箭的 45 度和二面角 135 度正好拼成一圈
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
  const deg = (v) => `${Math.round(v)}°`;
  // 屋顶：屋脊沿 y 轴，张角 g 度；k = −1 是左边那片，1 是右边那片
  const slope = (g, k) => [k * Math.sin(rad(g / 2)), 0, -Math.cos(rad(g / 2))];
  const out = (g, k) => [k * Math.cos(rad(g / 2)), 0, Math.sin(rad(g / 2))];
  // 四棱锥
  const V = { A: [0, 0, 0], B: [2, 0, 0], C: [2, 1, 0], D: [0, 2, 0], P: [0, 0, 2] };
  const EE = ['AB', 'BC', 'CD', 'DA', 'PA', 'PB', 'PC', 'PD'].map((e) => [V[e[0]], V[e[1]]]);
  const [NN, MM] = [unit([1, 2, 2]), unit([1, 0, 1])];
  const S0 = [-1.95, 0.3];
  const pyramid = (R) => ({
    base: [[V.A, V.B, V.C, V.D], [V.P, V.A, V.B], [V.P, V.D, V.A]].map((q) => R.face(q, { c: 'dim', fill: 0.05 })),
    pcd: R.face([V.P, V.C, V.D], { c: 'blue', fill: 0.22 }),
    pbc: R.face([V.P, V.B, V.C], { c: 'green', fill: 0.22 }),
    wire: R.wire(EE, { c: 'ink', w: 4, glow: 0 }),
  });
  const TOFF = { A: [-26, -20], B: [-34, 16], C: [4, 36], D: [34, 8], P: [-32, -14] };

  return {
    scenes: [
      {
        title: '给屋顶插一支箭',
        say: '两片屋顶，在屋脊上搭出一个角。[hard]要量它，得爬上屋脊去找平面角，太麻烦。[pole]换个办法：每片屋顶上，垂直插一支箭。[use]只要算出两支箭的夹角，不就知道屋顶的角了？[ask]先想一想：屋顶变陡，屋脊的角变小，两支箭的夹角会怎样？',
        draw(s) {
          const R = room(s, { at: [580, 245], scale: 106, yaw: -0.75, pitch: 0.3 });
          const g = 100;
          const L = 2.7;
          const side = (k) => [[0, -2, 0], add([0, -2, 0], slope(g, k), L), add([0, 2, 0], slope(g, k), L), [0, 2, 0]];
          const [w, zz] = [1.75, 1.47];
          const body = R.block(() => [
            { q: [[-w, -1.7, -zz], [w, -1.7, -zz], [w, -1.7, -2.9], [-w, -1.7, -2.9]], c: 'dim', f: 0.14 },
            { q: [[-w, -1.7, -zz], [0, -1.7, 0], [w, -1.7, -zz]], c: 'dim', f: 0.14 },
            { q: [[w, -1.7, -zz], [w, 1.7, -zz], [w, 1.7, -2.9], [w, -1.7, -2.9]], c: 'dim', f: 0.08 },
            { q: [[-w, -1.7, -zz], [-w, 1.7, -zz], [-w, 1.7, -2.9], [-w, -1.7, -2.9]], c: 'dim', f: 0.08 },
          ], { w: 2.5, edge: 0.6 });
          s.at(0);
          body.show(0.4);
          const roof = [R.face(side(-1), { c: 'blue', fill: 0.4, solid: 0.75, w: 4 }), R.face(side(1), { c: 'green', fill: 0.4, solid: 0.75, w: 4 })];
          s.group(roof).show(0.4, { delay: 0.2 });
          R.sp.yaw.to(-0.5, 5);
          s.at(1.2);
          const ridge = R.line([0, -2, 0], [0, 2, 0], { c: 'orange', w: 9 });
          ridge.draw(0.7);
          const arc = R.arc(() => add([0, -2, 0], slope(g, -1)), [0, -2, 0], () => add([0, -2, 0], slope(g, 1)), { r: 0.6, c: 'orange', fill: 0.35 });
          arc.draw(0.6, { delay: 0.8 });
          s.at('hard', 0.3);
          const q = s.label('?', () => { const p = R.P([0, -2, -1]); return [p[0], p[1]]; }, { size: 70, c: 'orange' });
          q.pop();
          s.at('pole', 0.8);
          const M = [-1, 1].map((k) => add([0, -0.4, 0], slope(g, k), 1.4));
          const ar = [-1, 1].map((k, i) => R.arrow(M[i], add(M[i], out(g, k), 1.7), { c: i ? 'pink' : 'gold', w: 11, over: true }));
          ar[0].draw(0.6);
          ar[1].draw(0.6, { delay: 0.7 });
          s.group([-1, 1].map((k, i) => R.square(add(M[i], slope(g, k)), M[i], add(M[i], out(g, k)), { c: i ? 'pink' : 'gold', r: 0.3 }))).show(0.3, { delay: 1.3 });
          s.at('use', 0.3);
          s.group(ar).pulse(0.8, { by: 1.5, gap: 0.5 });
          s.at('ask', 0.2);
          R.sp.yaw.to(-0.9, 4.5);
          s.label('屋顶变陡', [1070, 250], { size: 52, c: 'orange' }).show();
          s.label('箭的夹角 ?', [1070, 340], { size: 52 }).show(0.4, { delay: 2.6 });
        },
        ask: { q: '屋顶变陡，屋脊的角变小，两支箭的夹角会怎样？', options: ['跟着变小', '反而变大', '不变'], answer: 1, why: '屋顶越陡，箭就越往两边倒，张得越开。所以箭的夹角，不一定就是屋顶的角。' },
      },
      {
        title: '互补，还是相等',
        say: '[look]顺着屋脊看过去。[steep]屋顶变陡，箭反而张得更开。[quad]把两支箭往屋里延长，围出一个四边形：[two]两个是直角，剩下两个加起来，正好 180 度。所以，它们互补。[flip]可要是把一支箭掉个头，[same]夹角又变得跟屋顶的角一样大。[rule]两支都朝外，互补；一支朝里、一支朝外，相等。',
        draw(s) {
          const R = room(s, { at: [390, 215], scale: 122, yaw: -0.75, pitch: 0.3 });
          const g = s.num(100, { min: 40, max: 130, step: 1, label: '屋顶的角', fmt: deg });
          const f = s.num(0);
          const L = 2.7;
          const side = (k) => () => [[0, -2, 0], add([0, -2, 0], slope(g.v, k), L), add([0, 2, 0], slope(g.v, k), L), [0, 2, 0]];
          const roof = [R.face(side(-1), { c: 'blue', fill: 0.3, w: 5, wall: false, edge: 1 }), R.face(side(1), { c: 'green', fill: 0.3, w: 5, wall: false, edge: 1 })];
          s.at(0);
          s.group(roof).show(0.3);
          const M = (k) => () => mul(slope(g.v, k), 1.35);
          const d1 = () => out(g.v, -1);
          const d2 = () => { const [a, n] = [out(g.v, 1), slope(g.v, 1)]; const t = f.v * PI; return add(mul(a, Math.cos(t)), n, Math.sin(t)); };
          const a1 = R.arrow(M(-1), () => add(M(-1)(), d1(), 1.35), { c: 'gold', w: 11, over: true });
          const a2 = R.arrow(M(1), () => add(M(1)(), d2(), 1.35), { c: 'pink', w: 11, over: true });
          s.group(a1, a2).show(0.3);
          s.at('look', -0.1);
          R.look(0, 0, 1.6);
          const ang = R.arc(() => slope(g.v, -1), O, () => slope(g.v, 1), { r: 0.55, c: 'orange', fill: 0.35 });
          s.at('look', 1.2);
          ang.show(0.4);
          const x = 1000;
          const t1 = s.label(() => `屋顶 **${deg(g.v)}**`, [x, 90], { size: 54, c: 'orange' });
          t1.show();
          // 右边：两支箭挪到同一个起点
          const K = [x, 395];
          const p2 = (d, r) => [K[0] + d[0] * r, K[1] - d[2] * r];
          s.at('steep', -0.3);
          const c1 = s.line(K, () => p2(d1(), 150), { c: 'gold', w: 9, head: true });
          const c2 = s.line(K, () => p2(d2(), 150), { c: 'pink', w: 9, head: true });
          const cut = s.custom((ctx, { c }) => {
            const [b, e] = [d1(), d2()].map((d) => Math.atan2(-d[2], d[0]));
            const w = ((e - b + 3 * PI) % TAU) - PI;
            ctx.beginPath();
            ctx.moveTo(...K);
            ctx.arc(...K, 58, b, b + w, w < 0);
            ctx.closePath();
            ctx.fillStyle = c('violet', 0.35);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(...K, 58, b, b + w, w < 0);
            ctx.strokeStyle = c('violet');
            ctx.lineWidth = 5;
            ctx.stroke();
          });
          s.group(cut, c1, c2).show(0.4);
          const t2 = s.label(() => `箭 **${deg(between(d1(), d2()))}**`, [x, 165], { size: 54, c: 'violet' });
          t2.show();
          g.to(60, 1.7, { delay: 0.5 });
          t2.pulse(0.8, { by: 1.2, delay: 2.2 });
          s.at('quad', -0.1);
          g.to(100, 1.2);
          const Q = () => [0, 0, -1.35 / Math.cos(rad(g.v / 2))];
          const e1 = R.line(M(-1), Q, { c: 'gold', w: 5, dash: true, over: true });
          const e2 = R.line(M(1), Q, { c: 'pink', w: 5, dash: true, over: true });
          s.group(e1, e2).draw(0.9, { delay: 1 });
          s.at('two', 0.1);
          const sq = [-1, 1].map((k) => R.square(O, M(k), Q, { r: 0.26, c: 'ink', w: 5 }));
          s.group(sq).show(0.3, { gap: 0.4 });
          const aq = R.arc(M(-1), Q, M(1), { r: 0.42, c: 'violet', fill: 0.35 });
          aq.show(0.4, { delay: 1.6 });
          ang.pulse(0.8, { by: 1.6, delay: 1.6 });
          const sum = () => between(d1(), d2()) + g.v;
          const word = s.label(() => (f.v < 0.5 ? '互补：合起来 180°' : '相等'), [x, 580], { size: 48 });
          s.at('two', 4.6);
          word.show();
          s.at('flip', -0.2);
          s.group(e1, e2, sq, aq).hide(0.4);
          f.to(1, 1.6, { delay: 0.4 });
          s.at('same', 0.4);
          t1.pulse(0.8, { by: 1.2 });
          t2.pulse(0.8, { by: 1.2, delay: 0.5 });
          s.at('rule', 0);
          f.to(0, 1.1);
          s.wait(1.5);
          s.at('rule', 2.4);
          f.to(1, 1.1);
          s.at('end', -0.9);
          f.to(0, 0.8);
          s.group(e1, e2, sq, aq).show(0.4, { delay: 0.4 });
        },
      },
      {
        title: '箭怎么算出来',
        say: '来真的。四棱锥里，PA 垂直于底面。[ax]以 A 为原点，把每个点写成坐标。[pcd]平面 PCD 里，取两支箭：PC 和 CD。[eq]法向量 n 跟它俩都垂直，数量积都是 0。[n]解出来，n 是 1、2、2。[chk]代回去验一遍，两个都是 0，对了。[m]平面 PBC 照样做，m 是 1、0、1。',
        draw(s) {
          const R = room(s, { at: [300, 470], scale: 160, yaw: -1.7, pitch: 0.26 });
          s.at(0);
          const Y = pyramid(R);
          s.group(Y.base, Y.pcd, Y.pbc).show(0.3);
          Y.wire.draw(1.3);
          R.look(...S0, 4);
          s.group(Object.entries(V).map(([k, p]) => R.tag(`$${k}$`, p, { off: TOFF[k], size: 40 }))).show(0.3, { delay: 0.5, gap: 0.1 });
          s.at(2.4);
          const pa = R.line(V.P, V.A, { c: 'ink', w: 8, ghost: 0.9 });
          pa.draw(0.6);
          s.at('ax', 0.8);
          const co = [['A', '(0,0,0)', [82, 32]], ['B', '(2,0,0)', [20, 50]], ['C', '(2,1,0)', [78, 44]], ['D', '(0,2,0)', [64, 46]], ['P', '(0,0,2)', [62, -22]]].map(([k, z, off]) => R.tag(`$${z}$`, V[k], { off, size: 32, c: 'orange' }));
          s.group(co).show(0.3, { gap: 0.35 });
          s.at('pcd', -0.1);
          pa.hide(0.3);
          Y.pcd.pulse(0.8);
          const pc = R.arrow(V.P, V.C, { c: 'pink', w: 10, over: true });
          const cd = R.arrow(V.C, V.D, { c: 'pink', w: 10, over: true });
          s.at('pcd', 1.9);
          pc.draw(0.6);
          cd.draw(0.6, { delay: 0.9 });
          const x = 960;
          s.tex('\\pink{\\overrightarrow{PC}}=(2,1,-2)', [x, 90], { size: 46 }).show(0.4, { delay: 0.3 });
          s.tex('\\pink{\\overrightarrow{CD}}=(-2,1,0)', [x, 170], { size: 46 }).show(0.4, { delay: 1.2 });
          s.at('eq', 0.2);
          const e = [s.tex('2x+y-2z=0', [x, 275], { size: 48 }), s.tex('-2x+y=0', [x, 345], { size: 48 })];
          s.group(e).show(0.4, { gap: 1 });
          s.at('n', 0.1);
          const c = mul(add(add(V.P, V.C), V.D), 1 / 3);
          const n = R.arrow(c, add(c, NN, 1.25), { c: 'gold', w: 12, over: true });
          n.draw(0.7);
          R.tag('$n$', add(c, NN, 1.25), { off: [26, -10], c: 'gold', size: 46 }).show(0.4, { delay: 0.4 });
          s.tex('\\gold{n}=(1,2,2)', [x, 445], { size: 56 }).show(0.4, { delay: 0.6 });
          s.at('chk', -0.1);
          s.group(e).hide(0.3);
          const v = [s.tex('2+2-4=0', [x, 275], { size: 48, c: 'violet' }), s.tex('-2+2+0=0', [x, 345], { size: 48, c: 'violet' })];
          s.group(v).show(0.4, { gap: 0.9, delay: 0.3 });
          s.group(pc, cd).pulse(0.7, { by: 1.4, gap: 0.9, delay: 0.3 });
          s.at('m', -0.1);
          s.group(pc, cd).hide(0.3);
          Y.pbc.pulse(0.8);
          const cb = mul(add(add(V.P, V.C), V.B), 1 / 3);
          const m = R.arrow(cb, add(cb, MM, 1.25), { c: 'pink', w: 12, over: true });
          s.at('m', 0.8);
          m.draw(0.7);
          R.tag('$m$', add(cb, MM, 1.25), { off: [-28, 4], c: 'pink', size: 46 }).show(0.4, { delay: 0.4 });
          s.tex('\\pink{m}=(1,0,1)', [x, 545], { size: 56 }).show(0.4, { delay: 0.8 });
        },
      },
      {
        title: '算出 45 度，然后呢',
        say: '把两支箭挪到棱上同一点，算夹角。[dot]数量积，1 加 0 加 2，等于 3。[len]两支箭的长度，是 3 和根号 2。[cos]相除，余弦值是二分之根号二，45 度。[q]那么，二面角{B-PC-D|B P C D}，就是 45 度吗？',
        draw(s) {
          const R = room(s, { at: [300, 470], scale: 160, yaw: S0[0], pitch: S0[1] });
          s.at(0);
          const Y = pyramid(R);
          s.group(Y.base, Y.pcd, Y.pbc, Y.wire).show(0.3);
          s.group(Object.entries(V).map(([k, p]) => R.tag(`$${k}$`, p, { off: TOFF[k], size: 40 }))).show(0.3);
          const k = s.num(0);
          const E = mid(V.P, V.C, 0.55);
          const [c1, c2] = [mul(add(add(V.P, V.C), V.D), 1 / 3), mul(add(add(V.P, V.C), V.B), 1 / 3)];
          const [o1, o2] = [() => mid(c1, E, k.v), () => mid(c2, E, k.v)];
          const n = R.arrow(o1, () => add(o1(), NN, 1.25), { c: 'gold', w: 12, over: true });
          const m = R.arrow(o2, () => add(o2(), MM, 1.25), { c: 'pink', w: 12, over: true });
          const tn = R.tag('$n$', () => add(o1(), NN, 1.25), { off: [28, -14], c: 'gold', size: 46 });
          const tm = R.tag('$m$', () => add(o2(), MM, 1.25), { off: [-32, -16], c: 'pink', size: 46 });
          s.group(n, m, tn, tm).show(0.3);
          s.at(0.7);
          k.to(1, 1.6);
          const arc = R.arc(add(E, NN), E, add(E, MM), { r: 0.55, c: 'violet', fill: 0.35 });
          s.at(2.5);
          arc.draw(0.6);
          const x = 930;
          s.at('dot', 0.2);
          s.tex('\\gold{n}\\cdot\\pink{m}=1+0+2=3', [x, 130], { size: 52 }).write(1.2);
          s.at('len', 0.4);
          s.tex('|\\gold{n}|=3,\\quad|\\pink{m}|=\\sqrt2', [x, 230], { size: 52 }).show();
          s.at('cos', 0.1);
          s.tex('\\frac{3}{3\\times\\sqrt2}=\\frac{\\sqrt2}{2}', [x, 360], { size: 56 }).write(1.2);
          const r = s.tex('45^\\circ', [x, 490], { size: 90, c: 'violet' });
          s.at('q', -0.9);
          r.pop();
          s.at('q', 0.2);
          R.line(V.P, V.C, { c: 'orange', w: 9, over: true }).draw(0.8);
          Y.pbc.pulse(0.8, { delay: 0.8 });
          Y.pcd.pulse(0.8, { delay: 1.6 });
          s.label('?', [x + 160, 490], { size: 100, c: 'orange' }).pop(0.5, { delay: 2 });
        },
        ask: { q: '只凭这个 45°，能断定二面角是多少吗？', options: ['就是 45°', '一定是 135°', '可能是 45°，也可能是 135°，得看图'], answer: 2, why: '45° 只是两支箭的夹角。箭朝里还是朝外，决定了是相等还是互补，公式自己不会说。' },
      },
      {
        title: '顺着棱看一眼',
        say: '让镜头顺着棱 PC 看过去。[look]棱缩成一个点，两个面缩成两条线。[ang]张开的角，明明是钝角！[round]绕着这一点数一圈：两个直角，加上两支箭的 45 度，[res]剩下的二面角，是 135 度。[pit]所以，算出来的只是箭的夹角。二面角是锐是钝，一定要看图。',
        draw(s) {
          const v = sub(V.P, V.C);
          const k = s.num(0, { min: 0, max: 1, step: 0.01, label: '镜头转向棱 PC', fmt: (z) => `${Math.round(z * 100)}%` });
          const S1 = [Math.atan2(v[0], v[1]), -Math.asin(v[2] / norm(v))];
          const R = room(s, { at: [410, 330], scale: 160, yaw: 0, pitch: 0 });
          R.sp.yaw = { get v() { return lerp(S0[0], S1[0], k.v); } };
          R.sp.pitch = { get v() { return lerp(S0[1], S1[1], k.v); } };
          const E = mid(V.P, V.C, 0.55);
          // 让棱上那一点始终停在画面中间
          const mv = (p) => sub(p, E);
          const W = Object.fromEntries(Object.entries(V).map(([n, p]) => [n, mv(p)]));
          s.at(0);
          const faces = [[W.A, W.B, W.C, W.D], [W.P, W.A, W.B], [W.P, W.D, W.A]].map((q) => R.face(q, { c: 'dim', fill: 0.05 }));
          const pcd = R.face([W.P, W.C, W.D], { c: 'blue', fill: 0.24, w: 6, edge: 1, wall: false });
          const pbc = R.face([W.P, W.B, W.C], { c: 'green', fill: 0.24, w: 6, edge: 1, wall: false });
          const wire = R.wire(EE.map((e) => e.map(mv)), { c: 'ink', w: 3, glow: 0, a: 0.6 });
          s.group(faces, pcd, pbc, wire).show(0.3);
          const near = (a, b) => () => [lerp(a[0], b[0], k.v), lerp(a[1], b[1], k.v)];
          const tags = [R.tag('$B$', W.B, { off: near([-34, 16], [-34, 8]), size: 40 }), R.tag('$D$', W.D, { off: [36, 8], size: 40 }), R.tag(() => (k.v < 0.85 ? '$P$' : ''), W.P, { off: near([-32, -14], [30, -40]), size: 40 }), R.tag(() => (k.v < 0.85 ? '$C$' : ''), W.C, { off: [4, 36], size: 40 }), R.tag(() => (k.v < 0.85 ? '' : '$PC$'), O, { off: [-106, -58], size: 40, c: 'orange' })];
          s.group(tags).show(0.3);
          const n = R.arrow(O, mul(NN, 1.35), { c: 'gold', w: 12, over: true });
          const m = R.arrow(O, mul(MM, 1.35), { c: 'pink', w: 12, over: true });
          s.group(n, m, R.tag('$n$', mul(NN, 1.35), { off: [28, 10], c: 'gold', size: 46 }), R.tag('$m$', mul(MM, 1.35), { off: [-32, 6], c: 'pink', size: 46 })).show(0.3);
          const pt = R.line(W.P, W.C, { c: 'orange', w: 10, over: true });
          s.at(0.5);
          pt.draw(0.7);
          s.at('look', -0.9);
          k.to(1, 2.4);
          const dotE = R.dot(O, { c: 'orange', r: 13 });
          s.at('look', 1.5);
          dotE.pop();
          // 两个面里垂直于棱的方向
          const ax = unit(v);
          const perp = (p) => { const q = sub(p, V.P); return unit(add(q, ax, -dot(q, ax))); };
          const [ub, ud] = [perp(V.B), perp(V.D)];
          s.at('ang', -0.1);
          const big = R.arc(ub, O, ud, { r: 0.55, c: 'orange', fill: 0.35 });
          big.draw(0.8);
          s.at('round', 0.9);
          const s1 = R.square(ub, O, MM, { r: 0.4, c: 'ink', w: 5 });
          const s2 = R.square(ud, O, NN, { r: 0.4, c: 'ink', w: 5 });
          s1.show();
          s2.show(0.4, { delay: 0.6 });
          const a45 = R.arc(NN, O, MM, { r: 0.6, c: 'violet', fill: 0.35, label: () => (k.v > 0.85 ? '45°' : ''), gap: 48, lab: { size: 40 } });
          s.at('round', 2.6);
          a45.show(0.4);
          const x = 1010;
          s.tex('360^\\circ-90^\\circ-90^\\circ-\\violet{45^\\circ}', [x, 230], { size: 44 }).show(0.4, { delay: 0.6 });
          s.at('res', 0.4);
          s.tex('=\\orange{135^\\circ}', [x, 330], { size: 80 }).pop();
          big.pulse(0.9, { by: 1.5, delay: 0.4 });
          s.at('pit', -0.1);
          k.to(0.2, 2.2);
          s.wait(2.6);
          k.to(1, 2.2);
          s.label('两支都朝外，要用 180° 去减', [x + 20, 450], { size: 36, c: 'dim' }).show();
        },
      },
      {
        title: '直线和平面，差 90 度',
        say: '直线跟平面，也能靠箭。[arr]地面的箭，笔直朝上。[phi]直线跟箭的夹角，和它跟地面的夹角，[comp]加起来总是 90 度。[sin]所以，跟箭夹角的余弦，就是线面角的正弦。[fin]量屋顶也好，做题也好：建系，写坐标，插箭，算数，最后别忘了：看图。',
        draw(s) {
          const o = [330, 510];
          const h = s.num(35, { min: 0, max: 90, step: 1, label: '线面角', fmt: deg });
          const at = (a, r) => [o[0] + r * Math.cos(rad(a)), o[1] - r * Math.sin(rad(a))];
          s.at(0);
          const gr = s.line([90, o[1]], [725, o[1]], { c: 'blue', w: 8 });
          gr.draw(0.6);
          s.label('$\\alpha$', [700, 550], { size: 44, c: 'blue' }).show();
          const l = s.line(o, () => at(h.v, 400), { c: 'pink', w: 9, head: true });
          l.draw(0.7, { delay: 0.4 });
          s.at('arr', 0.2);
          const n = s.line(o, at(90, 380), { c: 'gold', w: 10, head: true });
          n.draw(0.7);
          s.label('$n$', [o[0] - 34, o[1] - 370], { size: 48, c: 'gold' }).show(0.4, { delay: 0.4 });
          const wedge = (a, b, r, col) => s.custom((ctx, { c }) => {
            const [p, q] = [a(), b()].map((z) => -rad(z));
            ctx.beginPath();
            ctx.moveTo(...o);
            ctx.arc(...o, r, p, q, true);
            ctx.closePath();
            ctx.fillStyle = c(col, 0.3);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(...o, r, p, q, true);
            ctx.strokeStyle = c(col);
            ctx.lineWidth = 5;
            ctx.stroke();
          });
          const wp = wedge(() => h.v, () => 90, 120, 'violet');
          const wt = wedge(() => 0, () => h.v, 150, 'orange');
          const lab = (tex, a, r, c) => s.label(() => (a()[1] > 14 ? tex : ''), () => at(a()[0], r), { size: 44, c });
          const lp = lab('$\\varphi$', () => [(90 + h.v) / 2, 90 - h.v], 158, 'violet');
          const lt = lab('$\\theta$', () => [h.v / 2, h.v], 190, 'orange');
          s.at('phi', 0.2);
          s.group(wp, lp).show();
          const x = 1000;
          s.label(() => `跟箭 **${deg(90 - h.v)}**`, [x, 130], { size: 54, c: 'violet' }).show();
          s.at('phi', 2);
          s.group(wt, lt).show();
          s.label(() => `跟地面 **${deg(h.v)}**`, [x, 215], { size: 54, c: 'orange' }).show();
          s.at('comp', -0.4);
          h.to(65, 1.3);
          s.wait(1.4);
          h.to(30, 1.3);
          s.at('sin', 0.3);
          s.tex('\\sin\\orange{\\theta}=|\\cos\\violet{\\varphi}|', [x, 340], { size: 66 }).write(1);
          h.to(50, 2, { delay: 1 });
          s.at('fin', 0.6);
          s.label('建系 → 坐标 → 插箭 → 算', [x + 12, 465], { size: 40 }).show();
          h.to(20, 2);
          s.at('end', -2.1);
          s.label('看图！', [x, 555], { size: 64, c: 'gold', weight: 700 }).pop();
          h.to(60, 1.6);
        },
      },
    ],
  };
};
