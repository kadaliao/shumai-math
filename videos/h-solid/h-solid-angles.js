// 空间角与距离
// 核心画面：在张开的笔记本上斜着量，角度乱跳；镜头顺着转轴看过去，两片板缩成两条线，110 度才看得清清楚楚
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

  // 转轴在 x 轴上，键盘朝 −y 方向铺开，屏幕从键盘那边张开 f 度
  const [LW, LD] = [2.1, 2.7];
  const key = () => [0, -1, 0];
  const scr = (f) => [0, -Math.cos(rad(f)), Math.sin(rad(f))];
  const X = [1, 0, 0];
  const at = (t, u, k = 1) => add([t, 0, 0], u, k);
  const laptop = (R, f) => {
    const sheet = (dir, x, d0, d1) => { const u = val(dir); return [at(-x, u, d0), at(x, u, d0), at(x, u, d1), at(-x, u, d1)]; };
    const up = () => scr(f.v);
    return [
      R.face(() => sheet(key, LW, 0, LD), { c: 'dim', fill: 0.14, w: 4, wall: false }),
      R.face(() => sheet(up, LW, 0, LD), { c: 'dim', fill: 0.14, w: 4, wall: false }),
      R.face(() => sheet(up, LW - 0.2, 0.25, LD - 0.2), { c: 'blue', fill: 0.2, wall: false }),
      R.wire(range(4).flatMap((i) => range(10).map((j) => { const [x, y] = [-LW + 0.32 + j * 0.39, -0.35 - i * 0.36]; return [[x, y, 0], [x + 0.27, y, 0], [x + 0.27, y - 0.22, 0], [x, y - 0.22, 0], [x, y, 0]]; })), { c: 'dim', w: 1.6, glow: 0, a: 0.55, n: 4 }),
    ];
  };
  /** 板上的一条线，跟转轴成 x 度 */
  const ray = (dir, x) => add(mul(X, Math.cos(rad(x))), dir, Math.sin(rad(x)));
  const deg = (v) => `${Math.round(v)}°`;

  return {
    scenes: [
      {
        title: '越量越乱',
        say: '笔记本张开了多大？[m1]键盘上画一条线，屏幕上画一条线，量一量，64 度。[m2]换两条线，再量，137 度！[wob]笔记本动都没动，角度却乱跳。[ask]两条线到底该怎么画，量出来的，才是张开的角度？',
        draw(s) {
          const R = room(s, { at: [500, 440], scale: 108, yaw: 0.5, pitch: 0.42 });
          const f = s.num(35);
          const [a, b] = [s.num(40), s.num(40)];
          s.at(0).group(laptop(R, f)).show(0.4);
          f.to(110, 1.4);
          const [u, v] = [() => ray(key(), a.v), () => ray(scr(f.v), b.v)];
          const O = [-0.2, 0, 0];
          const tip = (w) => () => add(O, w(), 2.3);
          s.at('m1', 0.2);
          const lu = R.line(O, tip(u), { c: 'pink', w: 10 });
          const lv = R.line(O, tip(v), { c: 'green', w: 10 });
          lu.draw(0.6);
          lv.draw(0.6, { delay: 1.3 });
          const arc = R.arc(tip(u), O, tip(v), { r: 0.9, c: 'gold', fill: 0.3 });
          s.at('m1', 3);
          arc.draw(0.5);
          const n = s.label(() => `**${deg(between(u(), v()))}**`, [1030, 250], { size: 110, c: 'gold' });
          n.show(0.4, { delay: 0.3 });
          s.at('m2', 0.1);
          b.to(140, 1.4);
          n.pulse(0.7, { by: 1.2, delay: 1.5 });
          s.at('wob', 0.2);
          a.to(120, 1.1);
          s.wait(1.1);
          b.to(60, 1.1);
          s.wait(1.2);
          a.to(50, 1.1);
          s.at('ask', 0.1);
          b.to(130, 1.2);
          s.label('?', [1030, 440], { size: 150, c: 'gold' }).pop(0.5, { delay: 0.4 });
        },
        ask: { q: '两条线该怎么画，量到的才是笔记本张开的角度？', options: ['两条线都跟转轴垂直', '两条线画得一样长', '随便画，取量到的最大的'], answer: 0, why: '斜着画，会量到 64 度，也会量到 137 度，大小都不可靠。下一场转到转轴的正前方，一眼就看明白了。' },
      },
      {
        title: '顺着转轴看',
        say: '把镜头转到正对着转轴。[look]转轴缩成一个点，两片板缩成两条线：[ang]张开的角度，清清楚楚，110 度。[def]转回来看，这两条边，都垂直于转轴。[slide]顶点沿着转轴挪到哪儿，都是 110 度。[bad]可只要两条线一歪，数字立刻就变。[name]这就是二面角：棱上取一点，两个面里各画一条垂直于棱的线，再量。',
        draw(s) {
          const R = room(s, { at: [430, 430], scale: 106, yaw: 0.5, pitch: 0.42 });
          const f = s.num(110);
          const x = s.num(90, { min: 20, max: 90, step: 1, label: '两条线与棱的夹角', fmt: deg });
          const t = s.num(0);
          s.at(0).group(laptop(R, f)).show(0.3);
          const ax = R.line([-LW - 0.5, 0, 0], [LW + 0.5, 0, 0], { c: 'orange', w: 9 });
          ax.show(0.3, { delay: 0.3 });
          s.at(0.9);
          R.look(PI / 2, 0, Math.max(1.8, s.marks.look - 0.9 + 0.8));
          const pt = R.dot([0, 0, 0], { c: 'orange', r: 15 });
          s.at('look', 0.7);
          pt.pop(0.4);
          pt.pulse(0.7, { by: 1.5, delay: 0.6 });
          const O = () => [t.v, 0, 0];
          const [u, v] = [() => ray(key(), x.v), () => ray(scr(f.v), x.v)];
          const [pu, pv] = [() => add(O(), u(), 2.4), () => add(O(), v(), 2.4)];
          s.at('look', 2.2);
          const lu = R.line(O, pu, { c: 'pink', w: 11 });
          const lv = R.line(O, pv, { c: 'green', w: 11 });
          s.group(lu, lv).draw(0.7);
          s.at('ang', -0.1);
          const arc = R.arc(pu, O, pv, { r: 0.9, c: 'gold', fill: 0.3 });
          arc.draw(0.7);
          const n = s.label(() => `**${deg(between(u(), v()))}**`, [1040, 210], { size: 110, c: 'gold' });
          n.pop(0.5, { delay: 0.6 });
          s.at('def', -0.1);
          pt.hide(0.3);
          R.look(0.5, 0.42, 1.7);
          const right = () => clamp((x.v - 88) / 1.5);
          const qs = [pu, pv].map((p, i) => R.wire(() => {
            const [e, u] = [mul(X, 0.34), mul(unit(sub(p(), O())), 0.34)];
            return right() > 0.5 ? [[add(O(), e), add(add(O(), e), u), add(O(), u)]] : [];
          }, { c: i ? 'green' : 'pink', w: 5, over: true, glow: 0, n: 2 }));
          s.at('def', 1.6);
          s.group(qs).show(0.4, { gap: 0.4 });
          s.at('slide', -0.1);
          t.to(1.4, 1.2);
          s.wait(1.2);
          t.to(-1.2, 1.7);
          s.at('bad', -0.1);
          s.group(qs).hide(0.3);
          x.to(38, 1.8);
          n.pulse(0.7, { by: 1.2, delay: 1.8 });
          s.at('name', -0.1);
          x.to(90, 1.5);
          t.to(0, 1.5);
          s.label('棱', () => { const p = R.P([LW + 0.5, 0, 0]); return [p[0] + 34, p[1] - 6]; }, { size: 44, c: 'orange' }).show();
          const say = s.label(() => (right() > 0.5 ? '两边都垂直于棱' : '斜着，不算数'), [1040, 340], { size: 44, c: 'dim' });
          say.show(0.4, { delay: 1.5 });
          s.at('name', 1.5);
          s.group(qs).show(0.4, { gap: 0.3 });
          s.at('name', 3);
          lu.pulse(0.9, { by: 1.5 });
          lv.pulse(0.9, { by: 1.5, delay: 1 });
          s.label(() => (right() > 0.5 ? '二面角' : ''), [1040, 440], { size: 64, weight: 700, c: 'gold' }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '跟哪条线量',
        say: '一根竹竿斜插在地上，长 6 米，顶端离地 3 米。[which]它跟地面成多少度？地上有无数条线，跟哪条量？[turn]转着量一圈。[min]角度最小的那条，正好是竹竿的影子。[def]竹竿跟影子的夹角，才叫线面角。[num]对边是 3，斜边是 6，正弦值二分之一，30 度。',
        draw(s) {
          const R = room(s, { at: [300, 440], scale: 92, yaw: -0.35, pitch: 0.4 });
          const q = s.num(75, { min: -90, max: 90, step: 1, label: '地上的线转到', fmt: deg });
          const [c30, s30] = [Math.cos(PI / 6), 0.5];
          const LP = 4.4;
          const T = [LP * c30, 0, LP * s30];
          const F = [T[0], 0, 0];
          const O = [0, 0, 0];
          const g = R.face([[-1.4, -2.6, 0], [4.6, -2.6, 0], [4.6, 2.6, 0], [-1.4, 2.6, 0]], { c: 'blue', fill: 0.16, w: 3 });
          s.at(0);
          g.show(0.3);
          const pole = R.line(O, T, { c: 'gold', w: 12 });
          pole.draw(0.8, { delay: 0.2 });
          const h = R.line(T, F, { c: 'ink', w: 5, dash: true, over: true });
          s.at(1.9);
          R.tag('6', mid(O, T), { off: [-16, -32], c: 'gold', size: 44 }).show();
          h.draw(0.6, { delay: 0.9 });
          R.tag('3', mid(T, F), { off: [28, 0], size: 44 }).show(0.4, { delay: 1.3 });
          const d = () => [Math.cos(rad(q.v)), Math.sin(rad(q.v)), 0];
          const E = () => mul(d(), 2.7);
          s.at('which', 1.6);
          const fan = R.wire(range(13).map((i) => [O, mul([Math.cos(rad(-90 + i * 15)), Math.sin(rad(-90 + i * 15)), 0], 2.5)]), { c: 'pink', w: 3, glow: 0, a: 0.6 });
          fan.draw(1);
          s.at('turn', -0.2);
          fan.dim(0.25);
          const l = R.line(O, E, { c: 'pink', w: 10 });
          l.draw(0.5);
          const arc = R.arc(E, O, T, { r: 1.25, c: 'green', fill: 0.3 });
          arc.show(0.4, { delay: 0.4 });
          const th = (z) => (Math.acos(c30 * Math.cos(rad(z))) * 180) / PI;
          const A = s.plane({ x: [-95, 95], y: [0, 100], box: [840, 90, 390, 330], ticks: false, grid: false, xl: '', yl: '' });
          A.show(0.4);
          s.label('夹角', [930, 78], { size: 34, c: 'green' }).show();
          s.label('线的方向', [1150, 452], { size: 32, c: 'pink' }).show();
          const cv = A.curve(th, [-90, () => q.v], { c: 'green', w: 5 });
          const cb = A.curve(th, null, { c: 'green', w: 5 });
          const dt = A.dot(() => [q.v, th(q.v)], { c: 'gold', r: 11 });
          const n = s.label(() => `**${deg(th(q.v))}**`, [1035, 540], { size: 84, c: 'green' });
          s.at('turn', 0.3);
          q.to(-90, 0.4);
          s.wait(0.4);
          cv.show(0.1);
          s.group(dt, n).show(0.3);
          q.to(90, Math.max(2, s.marks.min - s.t + 0.2), { ease: 'lin' });
          s.at('min', 0.3);
          cb.show(0.1);
          cv.hide(0.1);
          q.to(0, 1.5);
          const sh = R.line(O, F, { c: 'orange', w: 9, over: true });
          s.at('min', 2);
          sh.draw(0.6);
          const y30 = A.line([-95, 30], [95, 30], { c: 'dim', w: 3, dash: true });
          y30.draw(0.5, { delay: 0.3 });
          s.at('def', 0.1);
          s.group(fan).hide(0.3);
          pole.pulse(0.8, { by: 1.5 });
          sh.pulse(0.8, { by: 1.6, delay: 0.8 });
          const sq = R.square(O, F, T, { r: 0.34 });
          sq.show(0.3, { delay: 1.6 });
          s.at('num', 0.4);
          h.pulse(0.7, { by: 1.8 });
          pole.pulse(0.7, { by: 1.4, delay: 1 });
          s.at('num', 2.4);
          s.tex('\\sin\\theta=\\frac{3}{6}', [300, 90], { size: 56 }).write(0.8);
          n.pulse(0.9, { by: 1.25, delay: 1.6 });
          s.wait(2);
          q.to(38, 1.2);
          s.wait(1.2);
          q.to(0, 1.2);
        },
      },
      {
        title: '翻个身就好量',
        say: '再量距离。[cut]从墙角切下一块，三条棱两两垂直，长 3、3、6。[q]角尖 P 到斜面 ABC 有多远？这条垂线，不好找。[v]先拿小直角三角形当底，高是 6，体积是 9。[flip]翻个身，让斜面贴着地，体积还是 9。[area]斜面的面积是 13.5，[h]要的距离，就是现在的高：3 乘 9 再除以 13.5，等于 2。',
        draw(s) {
          const R = room(s, { at: [110, 495], scale: 66, yaw: -0.35, pitch: 0.5 });
          const V0 = { P: [0, 0, 0], A: [3, 0, 0], B: [0, 3, 0], C: [0, 0, 6] };
          const t = s.num(0);
          const T1 = PI - Math.acos(1 / 3);
          const v = (n) => () => spin(V0[n], V0.A, sub(V0.B, V0.A), t.v * T1);
          const [P, A, B, C] = ['P', 'A', 'B', 'C'].map(v);
          s.at(0);
          R.face([[-0.6, -1.6, 0], [7.6, -1.6, 0], [7.6, 7.6, 0], [-0.6, 7.6, 0]].map(([x, y]) => [x, y, -0.01]), { c: 'blue', fill: 0.08, wall: false }).show(0.4);
          const fs = [[[P, A, B], 'gold', 0.3], [[P, A, C], 'dim', 0.12], [[P, B, C], 'dim', 0.12], [[A, B, C], 'violet', 0.22]].map(([q, c, fill]) => R.face(q, { c, fill }));
          s.at(0.5).group(fs).show(0.4);
          const E = R.wire(() => [[P, A], [P, B], [P, C], [A, B], [B, C], [C, A]], { c: 'ink', w: 5, glow: 0 });
          E.draw(1);
          const off = (a, b) => () => [lerp(a[0], b[0], t.v), lerp(a[1], b[1], t.v)];
          const tg = [R.tag('$P$', P, { off: off([-30, 10], [-6, -34]), size: 42, c: 'gold' }), R.tag('$A$', A, { off: [2, 36], size: 42 }), R.tag('$B$', B, { off: off([22, -28], [-20, -30]), size: 42 }), R.tag('$C$', C, { off: off([0, -34], [34, 4]), size: 42 })];
          s.group(tg).show(0.4, { delay: 0.6 });
          s.at('cut', 1.8);
          const sq = [R.square(A, P, C, { r: 0.45 }), R.square(B, P, C, { r: 0.45 }), R.square(A, P, B, { r: 0.45 })];
          s.group(sq).show(0.3, { gap: 0.25 });
          const nm = [R.tag('3', () => mid(P(), A()), { off: [-14, 28], size: 38 }), R.tag('3', () => mid(P(), B(), 0.72), { off: [-22, -14], size: 38 }), R.tag('6', () => mid(P(), C()), { off: [-24, 0], size: 38 })];
          s.at('cut', 3.4);
          s.group(nm).show(0.3, { gap: 0.45 });
          s.at('q', 0.3);
          fs[3].pulse(0.9, { by: 1.12 });
          const known = s.num(0);
          const foot = () => { const nn = unit(cross(sub(B(), A()), sub(C(), A()))); return add(P(), nn, dot(nn, sub(A(), P()))); };
          const d = R.line(P, foot, { c: 'pink', w: 9, over: true });
          const dq = R.tag(() => (known.v > 0.5 ? '**2**' : '?'), () => mid(P(), foot(), lerp(1, 0.6, t.v)), { off: () => [lerp(34, -26, t.v), lerp(-6, 4, t.v)], c: 'pink', size: 50 });
          d.draw(0.8, { delay: 0.8 });
          s.at('v', -0.1);
          d.dim(0.25);
          s.group(fs[0]).pulse(0.9);
          const x = 1010;
          s.label('$\\gold{底}=3\\times3\\div2=4.5$', [x, 120], { size: 40 }).show(0.4, { delay: 0.4 });
          const v1 = s.tex('V=\\frac13\\times\\gold{4.5}\\times6=9', [x, 215], { size: 50 });
          v1.show(0.4, { delay: 2.2 });
          s.at('q', 2.2);
          dq.show(0.3);
          s.at('flip', -0.4);
          s.group(sq, nm).hide(0.3);
          t.to(1, 2.4);
          v1.pulse(0.8, { by: 1.15, delay: 2.6 });
          s.at('area', -0.1);
          d.undim(0.3);
          fs[3].pulse(0.8);
          const v2 = s.tex('\\frac13\\times\\violet{13.5}\\times\\pink{h}=9', [x, 370], { size: 50 });
          v2.show(0.4, { delay: 0.8 });
          const sq2 = R.square(P, foot, C, { c: 'pink', r: 0.4 });
          s.at('h', 0.2);
          sq2.show();
          d.pulse(1, { by: 1.8 });
          s.at('h', 2.6);
          s.tex('\\pink{h}=\\frac{3\\times9}{\\violet{13.5}}=\\pink{2}', [x, 520], { size: 58 }).write(1);
          known.to(1, 0.05, { delay: 1.5 });
          dq.pulse(0.8, { by: 1.3, delay: 1.6 });
          R.sp.yaw.to(-0.15, 3);
        },
      },
      {
        title: '小心钝角',
        say: '最后一个坑。[dih]笔记本张到 110 度，二面角就写 110 度，钝角照写。[lin]可两条直线相交，夹角只取小的那个：量出 120 度，得写成 60 度。[pl]线面角也一样，最大 90 度。[back]所以量角之前，先想清楚量的是谁。量笔记本，就找准转轴，两边都垂直于它。',
        draw(s) {
          const R = room(s, { at: [330, 400], scale: 78, yaw: 0.5, pitch: 0.42 });
          const f = s.num(40, { min: 5, max: 175, step: 1, label: '张开的角度', fmt: deg });
          s.at(0).group(laptop(R, f)).show(0.3);
          const O = [0, 0, 0];
          const [pu, pv] = [() => mul(key(), 2.3), () => mul(scr(f.v), 2.3)];
          const lu = R.line(O, pu, { c: 'pink', w: 9 });
          const lv = R.line(O, pv, { c: 'green', w: 9 });
          s.group(lu, lv).show(0.3);
          const ar = R.arc(pu, O, pv, { r: 0.8, c: 'gold', fill: 0.3 });
          ar.show(0.3);
          const n1 = s.label(() => `二面角 **${deg(f.v)}**`, [330, 580], { size: 56, c: 'gold' });
          n1.show();
          s.at(0.5);
          f.to(110, 1.6);
          s.at('dih', 1.6);
          n1.pulse(0.9, { by: 1.2 });
          s.at('lin', -0.1);
          const K = [940, 320];
          const u = (a, r) => [K[0] + r * Math.cos(rad(a)), K[1] - r * Math.sin(rad(a))];
          // 两条相交直线，张角跟笔记本一样大
          const l1 = s.line(() => u(180, 250), () => u(0, 250), { c: 'pink', w: 8 });
          const l2 = s.line(() => u(f.v + 180, 220), () => u(f.v, 220), { c: 'green', w: 8 });
          s.group(l1, l2).draw(0.7);
          const wedge = s.custom((ctx, { c, a }) => {
            const obt = f.v > 90;
            const [g0, g1] = obt ? [f.v, 180] : [0, f.v];
            const draw = (x, y, col, r, fill) => {
              ctx.beginPath();
              ctx.moveTo(K[0], K[1]);
              ctx.arc(K[0], K[1], r, -rad(x), -rad(y), true);
              ctx.closePath();
              ctx.fillStyle = c(col, fill);
              ctx.fill();
              ctx.beginPath();
              ctx.arc(K[0], K[1], r, -rad(x), -rad(y), true);
              ctx.strokeStyle = c(col, a);
              ctx.lineWidth = 5;
              ctx.stroke();
            };
            if (obt) draw(0, f.v, 'dim', 60, 0.12);
            draw(g0, g1, 'gold', 92, 0.32);
          });
          wedge.show(0.4, { delay: 0.7 });
          f.to(120, 0.8, { delay: 0.8 });
          const n2 = s.label(() => `直线夹角 **${deg(Math.min(f.v, 180 - f.v))}**`, [K[0], 580], { size: 56, c: 'gold' });
          n2.show(0.4, { delay: 1.2 });
          const was = s.label(() => (f.v > 90.5 ? `不写 ${deg(f.v)}` : ''), [K[0], 60], { size: 40, c: 'red' });
          was.show(0.4, { delay: 2.6 });
          n2.pulse(0.9, { by: 1.2, delay: 4 });
          s.at('pl', 0.1);
          f.to(90, 1.2);
          s.wait(1.4);
          f.to(150, 1.2);
          s.at('back', 0.6);
          s.group(l1, l2, wedge, n2, was).dim(0.3);
          f.to(110, 1.4);
          s.at('back', 3.2);
          R.look(PI / 2, 0, 2.2);
          n1.pulse(0.9, { by: 1.2, delay: 2.2 });
          s.at('end', -1.2);
          R.look(0.7, 0.42, 1.2);
          s.group(l1, l2, wedge, n2, was).undim(0.6);
        },
      },
    ],
  };
};
