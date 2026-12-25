// 点、线、面的位置关系
// 核心画面：两条线在画面上明明交叉，镜头一转，一条在上一条在下，中间空着一大截；四脚桌会晃，三脚架不晃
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

  // 坑坑洼洼的地：h 是起伏的大小。桌子的三个脚踩在平处，第四个脚下面是坑
  const T = 1.5;
  const FEET = [[-T, -T], [T, -T], [T, T], [-T, T]];
  const LUMPS = [[-T, -T, 1.25, -0.42], [0.1, -2.6, 1.2, 0.34], [2.9, 0.3, 1.2, 0.4], [-2.9, 0.6, 1.3, 0.36], [0, 0, 1.2, 0.3], [0.2, 2.9, 1.2, 0.4], [3, -2.9, 1.1, 0.25], [-3.1, 3, 1.1, 0.3]];
  const land = (x, y) => LUMPS.reduce((z, [a, b, r, k]) => { const q = ((x - a) ** 2 + (y - b) ** 2) / (r * r); return q < 1 ? z + k * (1 - q) ** 2 : z; }, 0);
  const slab = (pts, d) => { const n = pts.length; const V = [...pts, ...pts.map((p) => add(p, d))]; return [range(n), range(n, 2 * n), ...range(n).map((i) => [i, (i + 1) % n, ((i + 1) % n) + n, i + n])].map((f) => f.map((i) => V[i])); };
  /** 三条腿不一样长的凳子。k 从 0（端在手里，凳面水平）到 1（三个脚尖都落地） */
  const stool = (R, k, up) => {
    const seat = range(24).map((i) => [1.5 * Math.cos((i / 24) * TAU), 1.5 * Math.sin((i / 24) * TAU), 0]);
    const legs = [[-1.75, 1.7], [0.35, 3], [2.45, 2.35]].map(([g, l]) => [[1.05 * Math.cos(g), 1.05 * Math.sin(g), 0], [1.9 * Math.cos(g), 1.9 * Math.sin(g), -l]]);
    const F = legs.map((l) => l[1]);
    const G = mul(add(add(F[0], F[1]), F[2]), 1 / 3);
    const n = unit(cross(sub(F[1], F[0]), sub(F[2], F[0])));
    const [ax, th] = [cross(n, [0, 0, 1]), Math.acos(Math.abs(n[2])) * Math.sign(n[2])];
    const at = (p) => add(spin(p, G, ax, th * k.v), [0, 0, lerp(up, 0, k.v) - G[2] - 1.6]);
    const legW = R.wire(() => legs.map((l) => l.map(at)), { c: 'orange', w: 11, glow: 0, ghost: 0 });
    const top = R.block(() => slab(seat.map(at), [0, 0, 0.16]).map((q) => ({ q, c: 'orange', f: 0.34 })), { w: 1.5 });
    return { list: [legW, top], foot: (i) => at(F[i]) };
  };
  // 两条异面的线：a 在上，b 在下
  const Z = 1.25;
  const la = (t) => [t, 0, Z];
  const lb = (t) => [0.45 * t, t, -Z];
  const START = [-0.42, 1.22];

  return {
    scenes: [
      {
        title: '晃不晃',
        say: '相机的三脚架，放在坑坑洼洼的地上也站得稳。[four]换成四条腿的桌子，总有一条腿悬着，[rock]一按就晃，非得垫张纸。[leg]那么，三条腿锯得长短不一的凳子，[put]放到平地上呢？',
        draw(s) {
          const R = room(s, { at: [640, 370], scale: 82, yaw: 0.35, pitch: 0.42 });
          const h = s.num(1);
          s.at(0);
          const ground = R.sp.surface((u, v) => [u, v, land(u, v) * h.v - 1.6], [-4.2, 4.2], [-4, 4], { n: [44, 40], c: 'dim', fill: 0.32, wire: 0.16 });
          ground.show(0.4);
          // 三脚架
          const tri = [[-1.9, -1.2], [1.8, -1.7], [0.2, 2.1]].map(([x, y]) => [x, y, land(x, y) - 1.6]);
          const head = [0, -0.2, 1.7];
          const legs = R.wire(tri.map((f) => [head, f]), { c: 'green', w: 10, glow: 0, ghost: 0 });
          const cam = R.block(slab([[-0.5, -0.6, 1.7], [0.5, -0.6, 1.7], [0.5, 0.2, 1.7], [-0.5, 0.2, 1.7]], [0, 0, 0.62]).map((q) => ({ q, c: 'green', f: 0.35 })));
          const lens = R.block(() => slab(range(16).map((i) => [0.22 * Math.cos((i / 16) * TAU), -0.6, 2.01 + 0.22 * Math.sin((i / 16) * TAU)]), [0, -0.3, 0]).map((q) => ({ q, c: 'green', f: 0.5 })), { w: 1.5 });
          s.at(0.3).group(legs, cam, lens).show(0.5);
          R.sp.yaw.to(0.75, 5);
          const td = tri.map((f) => R.dot(f, { c: 'gold', r: 9 }));
          s.at(1.6).group(td).pop(0.4, { gap: 0.35 });
          // 四条腿的桌子，绕对角线来回晃
          const a = s.num(0);
          const ax = [[T, -T, 0], [-T, T, 0]];
          const lim = Math.asin(0.42 / (T * Math.SQRT2)) * 0.97;
          const at = (p) => add(spin(p, ax[0], sub(ax[1], ax[0]), -lim * a.v), [0, 0, -1.6]);
          const tl = R.wire(() => FEET.map(([x, y]) => [at([x, y, 0]), at([x, y, 2.6])]), { c: 'orange', w: 11, glow: 0, ghost: 0 });
          const tt = R.block(() => slab([[-2, -2, 2.6], [2, -2, 2.6], [2, 2, 2.6], [-2, 2, 2.6]].map(at), [0, 0, 0.18]).map((q) => ({ q, c: 'orange', f: 0.34 })));
          s.at('four', -0.4).group(legs, cam, lens, td).hide(0.3);
          s.at('four').group(tl, tt).show(0.4);
          R.look(0.42, 0.24, 1.2);
          const gap = R.wire(() => [[at([-T, -T, 0]), [-T, -T, land(-T, -T) - 1.6]]], { c: 'red', w: 6, over: true });
          const bad = R.dot(() => at([-T, -T, 0]), { c: 'red', r: 10 });
          s.at('four', 1.4);
          bad.pop();
          gap.draw(0.4);
          bad.pulse(0.7, { by: 1.8, delay: 0.5 });
          s.at('rock', -0.1);
          gap.hide(0.2);
          range(5).forEach((i) => a.to(i % 2 ? 0 : 1, 0.42, { delay: i * 0.46 }));
          s.at('leg', -0.3).group(tl, tt, bad).hide(0.3);
          h.to(0, 0.6);
          R.look(0.25, 0.3, 0.8);
          const k = s.num(0);
          const st = stool(R, k, 1.1);
          s.at('leg', 0.1).group(st.list).show(0.4);
          const fd = range(3).map((i) => R.dot(() => st.foot(i), { c: 'gold', r: 10 }));
          const drop = range(3).map((i) => R.line(() => st.foot(i), () => { const f = st.foot(i); return [f[0], f[1], -1.6]; }, { c: 'gold', w: 4, dash: true, over: true, glow: 0 }));
          s.at('leg', 0.8).group(fd).pop(0.4, { gap: 0.3 });
          s.at('leg', 1.1).group(drop).draw(0.4, { gap: 0.3 });
          s.at('put', -0.2);
          R.sp.yaw.to(-0.1, 1.8);
          s.label('?', [1060, 250], { size: 170, c: 'gold' }).pop();
        },
        ask: { q: '三条腿长短不一的凳子，放在平地上会不会晃？', options: ['会晃，腿都不一样长', '不会晃，只是凳面歪了'], answer: 1, why: '三个脚尖总能同时落地。原因就藏在三个点里。' },
      },
      {
        title: '三个点定住一个面',
        say: '[drop]三个脚尖，全落地了。因为过三个点，总有一个平面。[two]那两个点呢？平面就像装在合页上的门，能随便转，有无数个。[third]再钉一个点，门就定住了，只剩一个。[line]可要是第三个点，正好落在合页这条线上，[free]门还是照样转。[so]所以这句话不能省：三个点，不能在一条直线上。',
        draw(s) {
          const R = room(s, { at: [470, 350], scale: 88, yaw: -0.1, pitch: 0.3 });
          const k = s.num(0);
          s.at(0);
          const floor = R.face([[-4, -3.6, -1.6], [4, -3.6, -1.6], [4, 3.6, -1.6], [-4, 3.6, -1.6]], { c: 'blue', fill: 0.14, w: 3, wall: false });
          floor.show(0.3);
          const st = stool(R, k, 1.1);
          s.group(st.list).show(0.3);
          const fd = range(3).map((i) => R.dot(() => st.foot(i), { c: 'gold', r: 11 }));
          s.group(fd).show(0.3);
          s.at('drop', -0.2);
          k.to(1, 0.9);
          s.at('drop', 1.4);
          const tri = R.face(() => range(3).map((i) => st.foot(i)), { c: 'gold', fill: 0.35, w: 5, wall: false });
          tri.show(0.4);
          s.group(fd).pulse(0.7, { by: 1.6, gap: 0.2 });
          s.at('drop', 2.6);
          floor.rim.pulse(0.9, { by: 2.2 });
          // 门：合页是竖线 AB
          s.at('two', -0.4).group(st.list, fd, tri, floor).hide(0.3);
          const th = s.num(-50, { min: -80, max: 100, step: 1, label: '把门转一转', fmt: (v) => `${Math.round(v)}°` });
          const LOCK = 38;
          const dir = (d) => [Math.cos(rad(d)), Math.sin(rad(d)), 0];
          const door = (d) => [[0, 0, -2.3], add([0, 0, -2.3], dir(d), 3.4), add([0, 0, 2.6], dir(d), 3.4), [0, 0, 2.6]];
          const D = R.face(() => door(th.v), { c: 'blue', fill: 0.26, w: 4 });
          const hinge = R.line([0, 0, -2.7], [0, 0, 3], { c: 'dim', w: 4, over: true, glow: 0 });
          const [A, B] = [[0, 0, -1.4], [0, 0, 1.7]];
          const pa = [R.dot(A, { c: 'gold', r: 13 }), R.dot(B, { c: 'gold', r: 13 })];
          const la1 = [R.tag('$A$', A, { off: [-34, 0], c: 'gold' }), R.tag('$B$', B, { off: [-34, 0], c: 'gold' })];
          s.at('two', -0.1);
          R.look(0.18, 0.34, 0.01);
          s.group(hinge, pa, la1).show(0.4);
          D.show(0.4, { delay: 0.5 });
          const ghosts = range(7).map((i) => R.face(door(-60 + i * 24), { c: 'blue', fill: 0.05, w: 1.6, wall: false, edge: 0.4 }));
          s.at('two', 1.4);
          th.to(84, 2.2);
          s.group(ghosts).show(0.3, { gap: 0.28, delay: 0.2 });
          s.wait(2.3);
          th.to(-30, 1.6);
          const C = s.num(0); // 0：在门的外侧；1：落在合页线上
          const c3 = () => mid(add([0, 0, 0.1], dir(LOCK), 2.4), [0, 0, 0.1], C.v);
          const on = () => C.v > 0.98 || Math.abs(th.v - LOCK) < 1.5;
          s.at('third', -0.1);
          const pc = s.custom((ctx, { a, c }) => {
            // 不在门上时是空心的
            const [x, y] = R.P(c3());
            ctx.beginPath();
            ctx.arc(x, y, 13, 0, TAU);
            ctx.fillStyle = on() ? c('gold') : `rgba(5,6,15,${a})`;
            ctx.fill();
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 4;
            ctx.stroke();
          });
          const lc = R.tag('$C$', c3, { off: [36, -4], c: 'gold' });
          s.group(pc, lc).pop();
          s.group(ghosts).hide(0.4, { delay: 0.6 });
          s.at('third', 0.6);
          th.to(LOCK, 1.1, { ease: 'out' });
          D.pulse(0.8, { by: 2, delay: 1.1 });
          D.rim.pulse(0.8, { by: 2, delay: 1.1 });
          const say = s.label(() => (on() ? (C.v > 0.98 ? '三个点都在上面\n还是定不住' : '三个点都在上面\n只有这一个') : '只穿过两个点'), [985, 300], { size: 46, c: 'blue', align: 'center' });
          say.show(0.4, { delay: 1 });
          s.at('line', 0.2);
          C.to(1, 1.6);
          lc.move([0, 0], 0.1);
          s.at('free', -0.2);
          th.to(90, 0.9);
          s.wait(1);
          th.to(-40, 1.1);
          s.at('so', 0.1);
          C.to(0, 1.3);
          th.to(LOCK, 1.6, { delay: 0.8 });
          D.pulse(0.8, { by: 2, delay: 2.4 });
          D.rim.pulse(0.8, { by: 2, delay: 2.4 });
          s.group(pa, pc).pulse(0.8, { by: 1.6, gap: 0.15, delay: 2.5 });
        },
      },
      {
        title: '碰上了吗',
        say: '再来看两条直线。[x]在画面上，它们明明白白地交叉在一起。[q]它们真的碰上了吗？',
        draw(s) {
          const R = room(s, { at: [640, 330], scale: 92, yaw: START[0], pitch: START[1] });
          const a = R.line(la(-4.4), la(4.4), { c: 'gold', w: 13, over: true });
          const b = R.line(lb(-4), lb(4), { c: 'pink', w: 13, over: true });
          s.at(0.2);
          a.draw(1);
          b.draw(1, { delay: 0.8 });
          R.tag('$a$', la(4.4), { gap: 34, c: 'gold', size: 48 }).show(0.4, { delay: 1 });
          R.tag('$b$', lb(4), { gap: 34, c: 'pink', size: 48 }).show(0.4, { delay: 1.7 });
          // 画面上的交点
          const X = () => {
            const [p, q, u, v] = [la(-4), la(4), lb(-4), lb(4)].map((z) => R.P(z));
            const d = (p[0] - q[0]) * (u[1] - v[1]) - (p[1] - q[1]) * (u[0] - v[0]);
            const t = ((p[0] - u[0]) * (u[1] - v[1]) - (p[1] - u[1]) * (u[0] - v[0])) / d;
            return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
          };
          s.at('x', 0.8);
          const ring = s.circle(X, 44, { c: 'ink', w: 5 });
          ring.draw(0.7);
          ring.pulse(0.8, { by: 1.8, delay: 1 });
          s.at('q', -0.1);
          ring.pulse(0.8, { by: 2.2 });
          s.label('?', () => { const p = X(); return [p[0] + 8, p[1] - 120]; }, { size: 130 }).pop(0.5, { delay: 0.3 });
        },
        ask: { q: '这两条直线相交了吗？', options: ['相交了，看得清清楚楚', '没有，它们平行', '只看这一眼，说不准'], answer: 2, why: '屏幕是平的，前后、高低都被压扁了。换个角度再看。' },
      },
      {
        title: '镜头一转',
        say: '[turn]镜头一转，露馅了：一条在上，一条在下，像立交桥，[gap]中间空着一大截。它们不平行，也永远碰不上。[mid]能不能找一个平面，把两条线都装进去？[no]装下这一条，另一条就从中间戳过去，怎么转都装不下。[name]这样的两条直线，叫异面直线。',
        draw(s) {
          const R = room(s, { at: [520, 330], scale: 88, yaw: START[0], pitch: START[1] });
          const yaw = s.num(START[0], { min: -1.2, max: 1.2, step: 0.01, label: '转动镜头', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          R.sp.yaw = yaw;
          const tau = s.num(42);
          const w = () => [0, Math.cos(rad(tau.v)), Math.sin(rad(tau.v))];
          const board = R.face(() => [add(la(-3.9), w(), -3.75), add(la(3.9), w(), -3.75), add(la(3.9), w(), 1.1), add(la(-3.9), w(), 1.1)], { c: 'blue', fill: 0.2, w: 3 });
          const a = R.line(la(-4.4), la(4.4), { c: 'gold', w: 13 });
          const b = R.line(lb(-4), lb(4), { c: 'pink', w: 13 });
          const [na, nb] = [R.tag('$a$', la(4.4), { gap: 34, c: 'gold', size: 48 }), R.tag('$b$', lb(4), { gap: 34, c: 'pink', size: 48 })];
          s.at(0).group(a, b, na, nb).show(0.3);
          s.at('turn', -0.1);
          R.sp.pitch.to(0.16, 1.8);
          yaw.to(0.35, 1.8);
          s.at('gap');
          const g = R.line(la(0), lb(0), { c: 'ink', w: 5, dash: true, over: true });
          g.draw(0.6);
          const gt = R.tag('空的', [0, 0, 0], { off: [56, 0], size: 40 });
          gt.show();
          s.at('gap', 1);
          yaw.to(-0.5, 3.4);
          s.at('mid', -0.1);
          s.group(g, gt).hide(0.3);
          R.sp.pitch.to(0.3, 1.2);
          yaw.to(0.5, 1.4);
          board.show(0.6, { delay: 0.6 });
          a.pulse(0.8, { by: 1.5, delay: 1.2 });
          const hit = () => { const t = (-2 * Z * Math.cos(rad(tau.v))) / Math.sin(rad(tau.v)); return lb(t); };
          const p = R.dot(hit, { c: 'red', r: 14 });
          // 字摆在 b 的旁边，镜头转到哪里都不压线
          const side = () => { const u = unit(sub(R.P(lb(1)), R.P(lb(-1))).slice(0, 2)); const n = u[1] < 0 ? [-u[1], u[0]] : [u[1], -u[0]]; return mul(n, 26 + 92 * Math.abs(n[0]) + 16 * Math.abs(n[1])); };
          const pt = R.tag('戳过去了', hit, { off: side, c: 'red', size: 40 });
          s.at('no');
          s.group(p, pt).pop(0.4, { delay: 0.8 });
          tau.to(135, 2.8, { delay: 0.6 });
          s.wait(3.5);
          tau.to(60, 2.2);
          s.at('name');
          s.label('异面直线', [1090, 440], { size: 60, weight: 700 }).pop();
          s.label('不平行，也不相交', [1090, 510], { size: 36, c: 'dim' }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '到正方体里找',
        say: '到正方体里找一找。[ab]盯住棱 AB。[par]跟它平行的，有 3 条；[meet]跟它相交的，有 4 条；[skew]剩下这 4 条，全跟它异面。[trap]小心！这条棱在顶面，AB 在底面，分在两个面里，算异面吗？[plane]不算。斜着放一个平面，一下就装进去了，它们是平行的。异面的意思是，任何一个平面都装不下。',
        draw(s) {
          const R = room(s, { at: [400, 325], scale: 102, yaw: 0.5, pitch: 0.36 });
          const yaw = s.num(0.5, { min: -0.6, max: 1.2, step: 0.01, label: '转动镜头', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          R.sp.yaw = yaw;
          const h = 1.75;
          const V = [[-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h], [-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h]];
          s.at(0);
          const glass = FACES.map((f) => R.face(f.map((i) => V[i]), { c: 'blue', fill: 0.05 }));
          s.group(glass).show(0.3);
          const cut = R.face([V[0], V[1], V[6], V[7]], { c: 'blue', fill: 0.34, wall: false });
          const base = R.wire(EDGES.map((e) => e.map((i) => V[i])), { c: 'dim', w: 4, glow: 0 });
          base.draw(1);
          yaw.to(0.72, 3);
          const N = ['A', 'B', 'C', 'D', 'A_1', 'B_1', 'C_1', 'D_1'];
          s.group(V.map((v, i) => R.tag(`$${N[i]}$`, v, { gap: 30, size: 34, c: i < 2 ? 'gold' : 'dim', ...(i === 4 && { off: [-34, 16] }) }))).show(0.4, { delay: 0.6 });
          const hot = (list, c, w = 9) => list.map((i) => R.line(V[EDGES[i][0]], V[EDGES[i][1]], { c, w }));
          s.at('ab');
          const ab = hot([0], 'gold', 12);
          s.group(ab).draw(0.6);
          const row = (y, t, n, c) => s.group(s.label(t, [850, y], { size: 46, c }), s.label(`**${n}** 条`, [1040, y], { size: 54, c }));
          s.at('par', 0.3);
          const g1 = hot([2, 4, 6], 'green');
          s.group(g1).draw(0.5, { gap: 0.4 });
          row(180, '平行', 3, 'green').show();
          s.at('meet', 0.3);
          const g2 = hot([1, 3, 8, 9], 'ink');
          s.group(g2).draw(0.4, { gap: 0.3 });
          row(270, '相交', 4, 'ink').show();
          s.at('skew', 0.2);
          s.group(g2).dim(0.25);
          const g3 = hot([10, 11, 5, 7], 'pink');
          s.group(g3).draw(0.4, { gap: 0.3 });
          row(360, '异面', 4, 'pink').show();
          s.at('skew', 1.8);
          yaw.to(0.3, 1.8);
          s.at('trap');
          s.group(g2, g3, g1[0], g1[1]).dim(0.12);
          g1[2].pulse(0.9, { by: 1.8 });
          ab[0].pulse(0.9, { by: 1.8, delay: 0.8 });
          const ask = s.label('算异面吗？', [945, 500], { size: 48, c: 'gold' });
          ask.pop(0.5, { delay: 1.4 });
          s.at('plane', -0.1);
          cut.show(0.6, { delay: 0.3 });
          ask.set('平行，不是异面', 0.4, { c: 'green' }).pulse(0.8, { by: 1.2, delay: 0.5 });
          yaw.to(0.95, 2.4);
          s.wait(2.8);
          yaw.to(0.4, 2.6);
          s.at('plane', 5.2);
          s.group(g3).undim(0.4);
          s.group(g3).pulse(0.9, { by: 1.6, delay: 0.3 });
        },
      },
      {
        title: '不相交也有夹角',
        say: '不相交的两条线，怎么说夹角？[move]把其中一条平移过去，碰上为止，[ang]这个角，就是它们所成的角。[turn]镜头转一转，图上的角忽大忽小，[tri]可它落在一个等边三角形里，真正的角一直是 60 度。[obt]要是你量成了 120 度，要取小的那个，还是 60 度。[fin]纸上看到的会骗人，转过去看，或者讲道理。',
        draw(s) {
          const R = room(s, { at: [400, 325], scale: 102, yaw: 0.35, pitch: 0.36 });
          const yaw = s.num(0.35, { min: -0.6, max: 1.4, step: 0.01, label: '转动镜头', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          R.sp.yaw = yaw;
          const h = 1.75;
          const V = [[-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h], [-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h]];
          const [A, B, C, A1, C1] = [V[0], V[1], V[2], V[4], V[6]];
          s.at(0);
          const glass = FACES.map((f) => R.face(f.map((i) => V[i]), { c: 'blue', fill: 0.05 }));
          s.group(glass).show(0.3);
          const tri = R.face([A1, B, C1], { c: 'green', fill: 0.24, w: 6, wall: false });
          R.wire(EDGES.map((e) => e.map((i) => V[i])), { c: 'dim', w: 3.5, glow: 0 }).show(0.4);
          const a = R.line(A1, B, { c: 'gold', w: 10 });
          const b0 = R.line(A, C, { c: 'pink', w: 10 });
          s.at(0.3);
          a.draw(0.8);
          b0.draw(0.8, { delay: 0.6 });
          const tags = [['$A_1$', A1, [-36, 16]], ['$B$', B], ['$A$', A], ['$C$', C, [30, -18]]].map(([t, p, off]) => R.tag(t, p, { gap: 30, size: 36, off }));
          s.group(tags).show(0.4, { delay: 0.6 });
          const k = s.num(0);
          s.at('move', 0.1);
          b0.dim(0.35);
          const b1 = R.line(() => mid(A, A1, k.v), () => mid(C, C1, k.v), { c: 'pink', w: 10 });
          b1.show(0.2);
          k.to(1, 1.8);
          s.at('ang');
          const arc = R.arc(B, A1, C1, { c: 'green', r: 0.8, fill: 0.4, w: 6 });
          arc.show(0.4);
          arc.pulse(0.8, { by: 1.8, delay: 0.3 });
          const seen = () => { const [o, p, q] = [A1, B, C1].map((z) => R.P(z)); return between([p[0] - o[0], p[1] - o[1]], [q[0] - o[0], q[1] - o[1]]); };
          s.at('turn', -0.2);
          const t1 = s.label('图上看着', [900, 150], { size: 40, c: 'dim' });
          const t2 = s.label(() => `**${Math.round(seen())}°**`, [1090, 150], { size: 64 });
          s.group(t1, t2).show();
          yaw.to(1.2, 2);
          s.wait(2.1);
          yaw.to(-0.3, 2);
          s.at('tri', -0.1);
          tri.show(0.5);
          tri.rim.pulse(0.9, { by: 1.6, delay: 0.4 });
          yaw.to(0.55, 1.8);
          s.group(s.label('真正的角', [900, 260], { size: 40, c: 'green' }), s.label('**60°**', [1090, 260], { size: 64, c: 'green' })).show(0.5, { delay: 1.2 });
          s.at('obt', -0.1);
          const far = add(A1, sub(A1, C1), 0.42);
          const ext = R.line(A1, far, { c: 'red', w: 7, dash: true, over: true });
          ext.draw(0.6);
          const big = R.arc(B, A1, far, { c: 'red', r: 0.55, w: 6 });
          big.show(0.4, { delay: 0.6 });
          const no = s.label('120°', [1090, 370], { size: 64, c: 'red' });
          const arrow = s.link([1090, 412], [1090, 492], { c: 'dim', w: 5 });
          no.pop(0.4, { delay: 0.7 });
          s.at('obt', 2.4);
          arrow.draw(0.4);
          s.label('**60°**', [1090, 530], { size: 64, c: 'green' }).pop(0.4, { delay: 0.3 });
          s.at('fin', -0.1);
          s.group(ext, big).hide(0.3);
          yaw.to(1.1, 2.4);
          s.wait(2.5);
          yaw.to(0.35, 2);
        },
      },
    ],
  };
};
