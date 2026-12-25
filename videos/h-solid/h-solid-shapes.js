// 空间几何体
// 核心画面：硬币推斜了体积不变；半球和挖掉圆锥的圆柱并排放，同一高度切开，一个是圆，一个是圆环，面积始终相等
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

  const ring = (r, z, x = 0, y = 0, n = 60) => range(n).map((i) => [x + r * Math.cos((i / n) * TAU), y + r * Math.sin((i / n) * TAU), z]);
  const trace = (ctx, q, close = true) => {
    ctx.beginPath();
    q.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
    if (close) ctx.closePath();
  };
  const hull = (pts) => {
    const P = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const half = (list) => list.reduce((h, p) => {
      while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (p[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (p[0] - h[h.length - 2][0]) <= 0) h.pop();
      return [...h, p];
    }, []);
    return [...half(P).slice(0, -1), ...half(P.reverse()).slice(0, -1)];
  };
  /** 一叠起来的一层：lo、hi 是上下两圈的点。solid 是垫底的黑色有多浓 */
  const layer = (R, ctx, { a, c }, lo, hi, o = {}) => {
    const { col = 'gold', fill = 0.3, solid = 0.9, w = 2, top = fill * 1.4 } = o;
    const [L, H] = [lo, hi].map((l) => l.map((q) => R.P(q)));
    const paint = (q, f) => {
      trace(ctx, q);
      if (solid) {
        ctx.fillStyle = `rgba(5,6,15,${a * solid})`;
        ctx.fill();
      }
      ctx.fillStyle = c(col, f);
      ctx.fill();
      ctx.strokeStyle = c(col, o.edge ?? 0.9);
      ctx.lineWidth = w;
      ctx.stroke();
    };
    ctx.lineJoin = 'round';
    paint(hull([...L, ...H]), fill);
    paint(H, top);
  };
  /** 看不见的后半圈，画成虚线 */
  const backRing = (R, ctx, c, col, pts) => {
    const v = pts.map((q) => ({ p: R.P(q), d: R.sp.view(q)[2] }));
    const m = v.reduce((t, q) => t + q.d, 0) / v.length;
    const i0 = v.findIndex((q, i) => q.d > m && v[(i + v.length - 1) % v.length].d <= m);
    const arc = range(v.length).map((i) => v[(i0 + i) % v.length]).filter((q) => q.d > m).map((q) => q.p);
    trace(ctx, arc, false);
    ctx.setLineDash([9, 8]);
    ctx.strokeStyle = c(col, 0.5);
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.setLineDash([]);
  };
  // 一摞硬币：底面积 18，高 8，一共 16 枚；方片每张面积也是 18
  const [N, H, S0] = [16, 8, 18];
  const RC = Math.sqrt(S0 / PI);
  const coins = (R, m, lit, o = {}) => s_(R, (ctx, k) => {
    for (const i of range(N)) {
      const z = (i * H) / N;
      const x = (m.v * (z + H / N / 2)) / H + (o.x ?? 0) - m.v / 2;
      const on = lit && lit() === i;
      layer(R, ctx, k, ring(RC, z - H / 2, x), ring(RC, z + H / N - H / 2, x), { col: on ? 'pink' : 'gold', fill: on ? 0.55 : 0.28, w: 2 });
    }
  });
  const cards = (R, tw, lit, o = {}) => s_(R, (ctx, k) => {
    const q = Math.sqrt(S0 / 2);
    const sq = (g, z) => range(4).map((j) => [(o.x ?? 0) + q * Math.cos(g + (j * PI) / 2), q * Math.sin(g + (j * PI) / 2), z]);
    for (const i of range(N)) {
      const z = (i * H) / N - H / 2;
      const g = PI / 4 + (tw.v * i) / N;
      const on = lit && lit() === i;
      layer(R, ctx, k, sq(g, z), sq(g, z + H / N), { col: on ? 'pink' : 'blue', fill: on ? 0.55 : 0.28, w: 2 });
    }
  });
  const s_ = (R, fn) => R.s.custom(fn);
  const pis = (v) => { const t = Math.round(v * 10) / 10; return `${Number.isInteger(t) ? t : t.toFixed(1)}\\pi`; };
  // 半球和挖空的圆柱，半径和高都是 3
  const Q = 3;
  const dome = (R, cx) => s_(R, (ctx, k) => {
    ctx.lineJoin = 'round';
    const base = ring(Q, 0, cx);
    trace(ctx, hull(range(13).flatMap((i) => { const g = (i / 12) * (PI / 2); return ring(Math.max(0.01, Q * Math.cos(g)), Q * Math.sin(g), cx, 0, 40); }).map((q) => R.P(q))));
    ctx.fillStyle = k.c('gold', 0.16);
    ctx.fill();
    ctx.strokeStyle = k.c('gold', 0.95);
    ctx.lineWidth = 4;
    ctx.stroke();
    backRing(R, ctx, k.c, 'gold', base);
  });
  const drilled = (R, cx, dug) => s_(R, (ctx, k) => {
    ctx.lineJoin = 'round';
    layer(R, ctx, k, ring(Q, 0, cx), ring(Q, Q, cx), { col: 'blue', fill: 0.15, solid: 0, w: 4, top: 0.08 });
    backRing(R, ctx, k.c, 'blue', ring(Q, 0, cx));
    const d = dug.v;
    if (d < 0.01) return;
    // 从上往下挖：锥尖慢慢降到底面的中心
    const cone = hull([...ring(Q * 1, Q, cx), [cx, 0, Q - Q * d]].map((q) => R.P(q)));
    trace(ctx, cone);
    ctx.fillStyle = `rgba(5,6,15,${k.a * 0.6})`;
    ctx.fill();
    ctx.strokeStyle = k.c('blue', 0.9);
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
    trace(ctx, ring(Q, Q, cx).map((q) => R.P(q)));
    ctx.lineWidth = 4;
    ctx.stroke();
  });
  /** 切面：圆环（内圈半径 r0），r0 为 0 就是一个圆 */
  const cutAt = (R, cx, h, r1, r0) => s_(R, (ctx, k) => {
    const put = (r) => ring(r, h.v, cx, 0, 72).map((q) => R.P(q));
    ctx.beginPath();
    for (const r of [r1(), r0()]) if (r > 0.02) put(r).forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1])), ctx.closePath();
    ctx.fillStyle = k.c('pink', 0.62);
    ctx.fill('evenodd');
    ctx.strokeStyle = k.c('pink');
    ctx.lineWidth = 4;
    ctx.stroke();
  });
  const flat = (s, [x, y], u, r1, r0) => s.custom((ctx, { c }) => {
    ctx.beginPath();
    for (const r of [r1(), r0()]) if (r > 0.02) ctx.moveTo(x + r * u, y), ctx.arc(x, y, r * u, 0, TAU);
    ctx.fillStyle = c('pink', 0.55);
    ctx.fill('evenodd');
    ctx.strokeStyle = c('pink');
    ctx.lineWidth = 4;
    ctx.stroke();
  });
  const rc = (h) => Math.sqrt(Math.max(0, Q * Q - h * h));

  return {
    scenes: [
      {
        title: '推斜的硬币',
        say: '一摞硬币，整整齐齐，高是 8。[push]从旁边一推，斜了。[long]侧面这条边，从 8 变成了 10。[q]要算这个斜柱子的体积，底面积该乘哪一个？',
        draw(s) {
          const R = room(s, { at: [600, 330], scale: 47, yaw: 0, pitch: 0.3 });
          R.s = s;
          const m = s.num(0);
          s.at(0);
          coins(R, m).show(0.4);
          const [z0, z1] = [-H / 2, H / 2];
          const x0 = () => -RC - m.v / 2;
          const x1 = () => x0() + m.v;
          const tall = R.line(() => [x0() - 2, 0, z0], () => [x0() - 2, 0, z1], { c: 'green', w: 7, over: true });
          const tl = R.tag('高 **8**', () => [x0() - 2, 0, 0], { off: [-66, 0], c: 'green', size: 44 });
          s.at(1.4);
          tall.draw(0.8);
          tl.show(0.4, { delay: 0.5 });
          s.at('push', -0.6);
          const hand = s.icon('👉', () => { const p = R.P([x1(), 0, z1 - 0.5]); return [p[0] - 42, p[1]]; }, { size: 80 });
          hand.show(0.3);
          s.at('push', 0.2);
          m.to(6, 1.7);
          R.sp.yaw.to(0.12, 2);
          hand.hide(0.3, { delay: 2 });
          s.at('long', -0.1);
          const side = R.line(() => [x0(), -0.05, z0], () => [x1(), -0.05, z1], { c: 'pink', w: 9, over: true });
          side.draw(1);
          const len = R.tag(() => `**${(+Math.hypot(H, m.v).toFixed(1))}**`, () => [0 - RC, 0, 0], { off: [-46, -34], c: 'pink', size: 52 });
          len.show(0.4, { delay: 0.8 });
          s.at('q', 0.4);
          tall.pulse(0.9, { by: 1.8 });
          tl.pulse(0.9, { by: 1.2 });
          side.pulse(0.9, { by: 1.8, delay: 1.2 });
          len.pulse(0.9, { by: 1.3, delay: 1.2 });
          const f = s.label('底面积 × ?', [1050, 330], { size: 56 });
          f.show(0.4, { delay: 0.4 });
        },
        ask: { q: '推斜以后，体积等于底面积乘哪一个？', options: ['斜着的边长，10', '竖直的高，8'], answer: 1, why: '硬币一枚没多，一枚没少，层数没变，高也没变。边变长，是一层层错开造成的。' },
      },
      {
        title: '每一层都一样大',
        say: '硬币没多没少，体积当然没变。[two]再来一摞方片，每一片的面积跟硬币一样，摞得一样高，还拧弯了。[cut]在同一个高度切一刀，两边的切面一样大。[sweep]从上到下，每一层都一样大，总体积就相等。[name]这叫{祖暅原理|祖亘原理}。[so]所以不管怎么推，体积都是 18 乘 8，144，不是 18 乘 10。',
        draw(s) {
          const R = room(s, { at: [440, 315], scale: 42, yaw: 0, pitch: 0.3 });
          R.s = s;
          const m = s.num(6);
          const tw = s.num(0);
          const h = s.num(5.75, { min: 0.25, max: 7.75, step: 0.5, label: '切在多高', fmt: (v) => v.toFixed(1) });
          const on = s.num(0);
          const lit = () => (on.v > 0.5 ? clamp(Math.floor((h.v / H) * N), 0, N - 1) : -1);
          s.at(0);
          const A = coins(R, m, lit, { x: -4.6 });
          A.show(0.3);
          s.at(0.5);
          m.to(0, 1.3);
          s.wait(1.4);
          m.to(4, 1.2);
          s.at('two', -0.1);
          const B = cards(R, tw, lit, { x: 5 });
          B.show(0.5);
          tw.to(1.9, 2.4, { delay: 1.8 });
          s.at('cut', 0.1);
          on.to(1, 0.1);
          const knife = R.wire(() => { const z = h.v - H / 2; return [[[-9.6, -RC, z], [9, -RC, z]]]; }, { c: 'pink', w: 4, dash: true, over: true });
          knife.draw(0.8);
          const area = s.group(s.label('每层面积', [1080, 130], { size: 40, c: 'pink' }), s.label('**18 = 18**', [1080, 192], { size: 58, c: 'pink' }));
          area.show(0.4, { delay: 0.6 });
          s.at('sweep', -0.1);
          h.to(0.25, Math.max(2, s.span('sweep', 'name')));
          s.at('name');
          h.to(4.25, 1.4);
          s.label('祖暅原理', [1080, 290], { size: 48 }).show();
          s.at('so', 0.4);
          m.to(-3.4, 1.4);
          s.label('$18\\times\\green{8}=144$', [1080, 410], { size: 52 }).show(0.4, { delay: 0.8 });
          s.wait(1.8);
          m.to(5, 1.6);
          const bad = s.label('$18\\times10$', [1080, 500], { size: 48, c: 'dim' });
          s.at('end', -1.2);
          bad.show(0.3);
          s.line([1000, 505], [1160, 495], { c: 'red', w: 6 }).draw(0.4, { delay: 0.4 });
        },
      },
      {
        title: '柱锥台是一家',
        say: '再看尖的。[cone]这个圆锥，底面半径 3，高 4，[slant]斜着的母线是 5。[v]体积只用高：三分之一乘底面积再乘高，{$12\\pi$|12 派}。母线 5 是算侧面积用的，别拿错。[grow]把尖顶撑开，变成一个小圆，就是圆台；[cyl]撑到跟底面一样大，就成了圆柱，体积{$36\\pi$|36 派}。[one]三个公式，其实是一家。',
        draw(s) {
          const R = room(s, { at: [360, 350], scale: 74, yaw: 0, pitch: 0.28 });
          R.s = s;
          const r = s.num(0, { min: 0, max: 3, step: 0.1, label: '上面的半径', fmt: (v) => v.toFixed(1) });
          s.at(0);
          const body = s_(R, (ctx, k) => {
            layer(R, ctx, k, ring(3, -2), ring(Math.max(0.01, r.v), 2), { col: 'gold', fill: 0.2, solid: 0, w: 5, top: 0.3 });
            backRing(R, ctx, k.c, 'gold', ring(3, -2));
          });
          body.show(0.5);
          s.at('cone', 0.5);
          const rad3 = R.line([0, 0, -2], [3, 0, -2], { c: 'ink', w: 6, over: true });
          rad3.draw(0.6);
          R.tag('3', [1.5, 0, -2], { off: [0, 28], size: 44 }).show(0.4, { delay: 0.4 });
          const ht = R.line([0, 0, -2], [0, 0, 2], { c: 'green', w: 7, over: true });
          ht.draw(0.6, { delay: 1.2 });
          R.tag('**4**', [0, 0, -0.4], { off: [-30, 0], c: 'green', size: 48 }).show(0.4, { delay: 1.6 });
          R.square([3, 0, -2], [0, 0, -2], [0, 0, 2], { c: 'green' }).show(0.3, { delay: 1.6 });
          s.at('slant');
          const sl = R.line([3, 0, -2], () => [r.v, 0, 2], { c: 'pink', w: 8, over: true });
          sl.draw(0.7);
          R.tag(() => `**${+Math.hypot(4, 3 - r.v).toFixed(1)}**`, () => [(3 + r.v) / 2, 0, 0], { off: [54, -10], c: 'pink', size: 48 }).show(0.4, { delay: 0.5 });
          const name = s.label(() => (r.v < 0.05 ? '圆锥' : r.v > 2.95 ? '圆柱' : '圆台'), [940, 100], { size: 60, c: 'gold', weight: 700 });
          s.at('v', -0.2);
          name.show();
          const V = () => (4 / 3) * (r.v ** 2 + 3 * r.v + 9);
          s.at('v', 0.5);
          const one = s.tex('V=\\frac13\\cdot\\gold{9\\pi}\\cdot\\green{4}', [930, 250], { size: 56 });
          one.write(1);
          const two = [s.tex("V=\\frac13\\cdot\\green{4}\\cdot(\\blue{S'}+\\sqrt{S'S}+\\gold{S})", [930, 230], { size: 46 }), s.tex(() => `=\\tfrac43(${pis(r.v ** 2)}+${pis(3 * r.v)}+9\\pi)`, [930, 340], { size: 46 })];
          s.at('v', 2.4);
          const res = s.tex(() => `=${pis(V())}`, [930, 440], { size: 66, c: 'gold' });
          res.show(0.4, { delay: 0.9 });
          res.pulse(0.7, { by: 1.2, delay: 1.4 });
          s.at('v', 6.6);
          sl.pulse(1, { by: 2 });
          s.label('母线：只算侧面积', [930, 550], { size: 40, c: 'pink' }).show(0.4, { delay: 0.3 }).hide(0.3, { delay: Math.max(2, s.marks.grow - s.t) });
          s.at('grow', -0.2);
          one.hide(0.3);
          two[0].show(0.5, { delay: 0.8 });
          two[1].show(0.5, { delay: 1.6 });
          r.to(1.2, 2.2);
          const tn = R.line([0, 0, 2], () => [Math.max(0.001, r.v), 0, 2], { c: 'blue', w: 6, over: true });
          tn.show(0.4, { delay: 0.6 });
          s.at('cyl', -0.2);
          r.to(3, 2);
          res.pulse(0.8, { by: 1.25, delay: 2.4 });
          s.at('one', -0.1);
          r.to(0, 1.8);
          s.wait(1.9);
          r.to(1.5, 1.4);
        },
      },
      {
        title: '球怎么办',
        say: '最难的是球。[sph]它没有平平的底，也没法摊开。[half]先拿半个球，半径是 3。[cyl]旁边放一个圆柱，半径是 3，高也是 3，[dig]从里面挖掉一个倒着的圆锥。[cut]在同一个高度切一刀：[c1]左边切出一个圆，[c2]右边切出一个圆环。[q]哪个面积大？',
        draw(s) {
          const R = room(s, { at: [640, 420], scale: 72, yaw: 0, pitch: 0.36 });
          R.s = s;
          const h = s.num(1.6);
          const X = 4.2;
          s.at(0);
          const ball = s_(R, (ctx, k) => {
            const p = R.P([0, 0, 1.2]);
            const g = ctx.createRadialGradient(p[0] - 70, p[1] - 90, 20, p[0], p[1], 216);
            g.addColorStop(0, k.c('gold', 0.75));
            g.addColorStop(1, k.c('gold', 0.16));
            ctx.beginPath();
            ctx.arc(p[0], p[1], 216, 0, TAU);
            ctx.fillStyle = g;
            ctx.fill();
            ctx.strokeStyle = k.c('gold');
            ctx.lineWidth = 4;
            ctx.stroke();
          });
          ball.show(0.5);
          const eq = R.wire(() => [[...ring(3, 1.2), ring(3, 1.2)[0]]], { c: 'gold', w: 3, over: true, glow: 0 });
          s.at('sph', 0.6);
          eq.draw(1.2);
          s.at('half', -0.3).group(ball, eq).hide(0.4);
          const d = dome(R, -X);
          d.show(0.6);
          const nn = [R.line([-X, 0, 0], [-X + 3, 0, 0], { c: 'ink', w: 5, over: true }), R.tag('3', [-X + 1.6, 0, 0], { off: [0, -28], size: 40 })];
          s.at('half', 0.8);
          nn[0].draw(0.6);
          nn[1].show(0.4, { delay: 0.3 });
          s.at('cyl', -0.1);
          const dug = s.num(0);
          const cy = drilled(R, X, dug);
          cy.show(0.5);
          const nc = [R.line([X, 0, 0], [X + 3, 0, 0], { c: 'ink', w: 5, over: true }), R.tag('3', [X + 1.6, 0, 0], { off: [0, -28], size: 40 }), R.line([X + 3.3, 0, 0], [X + 3.3, 0, 3], { c: 'ink', w: 5, over: true }), R.tag('3', [X + 3.3, 0, 1.5], { off: [28, 0], size: 40 })];
          s.at('cyl', 0.7);
          nc[0].draw(0.5);
          nc[1].show(0.3, { delay: 0.3 });
          nc[2].draw(0.5, { delay: 1 });
          nc[3].show(0.3, { delay: 1.3 });
          s.at('dig', 0.2);
          s.group(nc[0], nc[1]).hide(0.3);
          dug.to(1, 1.8);
          s.at('cut', -0.1);
          s.group(nn, nc).hide(0.3);
          const plane = R.wire(() => [[[-X - 3.9, 0, h.v], [X + 3.9, 0, h.v]]], { c: 'pink', w: 4, dash: true, over: true });
          plane.draw(0.9);
          s.at('c1', -0.1);
          const c1 = cutAt(R, -X, h, () => rc(h.v), () => 0);
          c1.show(0.5);
          s.label('圆', [640 - X * 72, 560], { size: 52, c: 'pink' }).show(0.4, { delay: 0.3 });
          s.at('c2', -0.1);
          const c2 = cutAt(R, X, h, () => 3, () => h.v);
          c2.show(0.5);
          s.label('圆环', [640 + X * 72, 560], { size: 52, c: 'pink' }).show(0.4, { delay: 0.3 });
          s.at('q');
          s.label('?', [640, 560], { size: 110, c: 'pink' }).pop();
        },
        ask: { q: '同一个高度切开，圆和圆环，哪个面积大？', options: ['圆大', '圆环大', '切在哪儿都一样大', '要看切在多高'], answer: 2, why: '一个越往上越小，一个越往上越细，看着毫不相干，其实一层一层都相等。马上算给你看。' },
      },
      {
        title: '一层一层都相等',
        say: '切在高度 h。[a1]左边圆的半径，用勾股定理，平方是 9 减 h 的平方。[a2]右边圆环，外圈半径 3，圆锥的半径和高一样长，所以挖掉的圆，半径正好是 h。[same]面积一模一样！[sweep]从下扫到上，圆越来越小，环越来越细，两边始终相等。[vol]所以，半球就等于圆柱减圆锥：{$27\\pi$|27 派}减{$9\\pi$|9 派}，{$18\\pi$|18 派}。[full]整个球是{$36\\pi$|36 派}，正是{$\\frac43\\pi R^3$|三分之四派 R 的立方}。',
        draw(s) {
          const R = room(s, { at: [470, 270], scale: 54, yaw: 0, pitch: 0.36 });
          R.s = s;
          const h = s.num(1.6, { min: 0, max: 3, step: 0.05, label: '切在多高 $h$', fmt: (v) => v.toFixed(2) });
          const X = 4.3;
          const dug = s.num(1);
          s.at(0);
          dome(R, -X).show(0.3);
          drilled(R, X, dug).show(0.3);
          cutAt(R, -X, h, () => rc(h.v), () => 0).show(0.3);
          cutAt(R, X, h, () => 3, () => h.v).show(0.3);
          // 高 h、半径 3、切面半径，三条边围成直角三角形
          const up = R.line([-X, 0, 0], () => [-X, 0, h.v], { c: 'green', w: 7, over: true });
          const up2 = R.line([X, 0, 0], () => [X, 0, h.v], { c: 'green', w: 7, over: true });
          s.at(0.5).group(up, up2).draw(0.6);
          const u = 27;
          const [F1, F2] = [[470 - X * 54, 460], [470 + X * 54, 460]];
          s.at('a1', -0.1);
          const hyp = R.line([-X, 0, 0], () => [-X + rc(h.v), 0, h.v], { c: 'gold', w: 6, over: true });
          const leg = R.line(() => [-X, 0, h.v], () => [-X + rc(h.v), 0, h.v], { c: 'ink', w: 6, over: true });
          hyp.draw(0.6);
          leg.draw(0.6, { delay: 0.6 });
          R.tag('3', () => [-X + rc(h.v) / 2, 0, h.v / 2], { off: [18, 24], c: 'gold', size: 38 }).show(0.4, { delay: 0.4 });
          R.tag(() => (h.v > 0.7 ? '$h$' : ''), () => [-X, 0, h.v / 2], { off: [-24, 0], c: 'green', size: 38 }).show(0.4);
          flat(s, F1, u, () => rc(h.v), () => 0).show(0.4, { delay: 1 });
          s.at('a1', 2);
          s.tex('\\pi(9-\\green{h^2})', [F1[0], 585], { size: 44, c: 'pink' }).show();
          s.at('a2', 0.2);
          flat(s, F2, u, () => 3, () => h.v).show(0.4);
          const inn = R.line(() => [X, 0, h.v], () => [X + h.v, 0, h.v], { c: 'green', w: 6, over: true });
          s.at('a2', 5);
          inn.draw(0.6);
          R.tag(() => (h.v > 0.7 ? '$h$' : ''), () => [X + h.v / 2, 0, h.v], { off: [0, -24], c: 'green', size: 38 }).show(0.4, { delay: 0.3 });
          s.tex('9\\pi-\\pi\\green{h^2}', [F2[0], 585], { size: 44, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('same');
          const e = s.tex('=', [470, 460], { size: 80, c: 'pink' });
          e.pop();
          const num = s.tex(() => `${(9 - h.v ** 2).toFixed(1).replace(/\.0$/, '')}\\pi`, [470, 540], { size: 46, c: 'pink' });
          num.show(0.4, { delay: 0.2 });
          s.at('sweep', -0.2);
          h.to(0, 1);
          s.wait(1.1);
          h.to(3, Math.max(2.6, s.marks.vol - s.t - 0.3), { ease: 'lin' });
          s.at('vol', 0.1);
          h.to(1.2, 1.6);
          const x = 1090;
          s.label('半球', [x, 90], { size: 44, c: 'gold' }).show();
          s.label('= 圆柱 − 圆锥', [x, 160], { size: 42 }).show(0.4, { delay: 0.7 });
          s.tex('=27\\pi-9\\pi', [x, 235], { size: 44 }).show(0.4, { delay: 2.2 });
          s.tex('=18\\pi', [x, 310], { size: 52, c: 'gold' }).show(0.4, { delay: 3.6 });
          s.at('full', 0.2);
          s.label('球 $=36\\pi$', [x, 420], { size: 50, c: 'gold' }).show();
          s.at('full', 1.8);
          s.tex('\\frac43\\pi R^3', [x, 535], { size: 64, c: 'gold' }).write(0.9);
          h.to(2.4, 2.4);
        },
      },
      {
        title: '一层没变',
        say: '[a]硬币推斜了，方片拧弯了，[b]半球换成了挖空的圆柱。形状怎么变都行，[fin]只要每一层的面积不变，体积就不变。',
        draw(s) {
          const R = room(s, { at: [640, 320], scale: 33, yaw: 0.1, pitch: 0.32 });
          R.s = s;
          const m = s.num(0);
          const tw = s.num(0);
          s.at(0);
          coins(R, m, null, { x: -14 }).show(0.4);
          cards(R, tw, null, { x: -5 }).show(0.4, { delay: 0.2 });
          m.to(5, 1.6, { delay: 0.6 });
          tw.to(2, 1.8, { delay: 1 });
          s.at('a', 2.6);
          m.to(-4, 1.8);
          const R2 = room(s, { at: [640, 365], scale: 42, yaw: 0, pitch: 0.36 });
          R2.s = s;
          const h = s.num(0);
          s.at('b', -0.3);
          dome(R2, 4).show(0.5);
          drilled(R2, 11.2, { v: 1 }).show(0.5, { delay: 0.6 });
          cutAt(R2, 4, h, () => rc(h.v), () => 0).show(0.4, { delay: 0.8 });
          cutAt(R2, 11.2, h, () => 3, () => h.v).show(0.4, { delay: 0.8 });
          h.to(2.9, 2.6, { delay: 1 });
          s.at('fin', -0.1);
          h.to(0.6, 2.6);
          tw.to(-1.6, 2.6);
          m.to(5, 2.6);
          s.label('每层面积不变，体积就不变', [640, 575], { size: 46, c: 'pink' }).show(0.5, { delay: 0.4 });
        },
      },
    ],
  };
};
