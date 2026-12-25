// 空间中的垂直
// 核心画面：正面看笔直的旗杆，镜头绕到侧面才发现正在倒；跟地上两条相交的线都成直角，它才立得住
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

  const HI = 3.5;
  const O = [0, 0, 0];
  const G = 3.2;
  const ground = (R, o = {}) => {
    const g = R.face([[-G, -G, 0], [G, -G, 0], [G, G, 0], [-G, G, 0]], { c: 'blue', fill: 0.17, w: 3, ...o });
    const net = R.wire(range(7).flatMap((i) => { const k = -G + ((i + 1) * G) / 4; return [[[k, -G, 0], [k, G, 0]], [[-G, k, 0], [G, k, 0]]]; }), { c: 'blue', w: 1.5, glow: 0, a: 0.35, n: 24 });
    return [g, net];
  };
  const pole = (R, top, o = {}) => R.line(O, top, { c: 'gold', w: 13, ...o });
  const flag = (R, top) => R.face(() => { const t = top(); const d = mul(unit(t), -0.85); return [t, add(t, [1.35, 0, 0]), add(add(t, [1.35, 0, 0]), d), add(t, d)]; }, { c: 'red', fill: 0.6, w: 3, wall: false });
  const deg = (v) => `${Math.round(v)}°`;

  return {
    scenes: [
      {
        title: '旗杆立直了吗',
        say: '立一根旗杆。[front]站在正面看，笔直，一点儿没歪。[side]绕到侧面再看，[oh]糟糕，它正朝着你刚才站的地方倒！[ask]那要从几个方向检查，才能保证它真的立直了？',
        draw(s) {
          const R = room(s, { at: [640, 500], scale: 112, yaw: 0, pitch: 0.16 });
          const L = s.num(27);
          const top = () => [0, -HI * Math.sin(rad(L.v)), HI * Math.cos(rad(L.v))];
          s.at(0).group(ground(R)).show(0.4);
          const p = pole(R, top);
          p.draw(0.8);
          const f = flag(R, top);
          f.show(0.4, { delay: 0.6 });
          s.at('front', 0.6);
          const plumb = s.line([640, 500], [640, 120], { c: 'dim', w: 4, dash: true });
          plumb.draw(0.7);
          const ok = s.label('看着很直', [420, 250], { size: 52, c: 'gold' });
          ok.show(0.4, { delay: 0.7 });
          s.at('side', -0.3);
          s.group(ok, plumb).hide(0.3);
          R.look(PI / 2, 0.16, 2.2);
          s.at('oh', 0.3);
          const v = R.line(O, [0, 0, HI], { c: 'dim', w: 4, dash: true });
          v.draw(0.5);
          const a = R.arc([0, 0, 1], O, top, { r: 1.5, c: 'red', fill: 0.25 });
          a.draw(0.5, { delay: 0.3 });
          s.label('歪了！', [960, 330], { size: 60, c: 'red', weight: 700 }).pop(0.5, { delay: 0.4 });
          L.to(33, 0.8, { delay: 1.2 });
          s.at('ask', 0.2);
          R.look(PI / 2 + 0.75, 0.3, 3.2);
          s.label('?', [250, 260], { size: 170, c: 'gold' }).pop();
        },
        ask: { q: '至少从几个方向检查，都不歪，才能放心？', options: ['一个方向就够', '两个不同的方向', '每个方向都得查一遍'], answer: 1, why: '一个方向看不出前后歪。可两个方向都不歪，就没有别的方向可歪了。为什么？往下看。' },
      },
      {
        title: '一条线管不住',
        say: '在地上画一条线 a，旗杆 l 跟它成 90 度。[tip]可杆还能前后倒，倒到哪儿，跟 a 都是 90 度。[par]再画多少条跟 a 平行的线，也管不住，它们查的是同一个方向。[b]换一条跟 a 相交的线 b。[bad]杆一歪，这个角就不是直角了。[ok]跟 a、跟 b 都是 90 度，杆才真的立直。[rule]这就是判定定理：两条相交的线，就够了。',
        draw(s) {
          const R = room(s, { at: [430, 455], scale: 94, yaw: 0.55, pitch: 0.34 });
          const L = s.num(27, { min: -50, max: 50, step: 1, label: '旗杆歪了多少', fmt: deg });
          const top = () => [0, -HI * Math.sin(rad(L.v)), HI * Math.cos(rad(L.v))];
          const B = [Math.cos(rad(60)), -Math.sin(rad(60)), 0];
          s.at(0).group(ground(R)).show(0.3);
          const a = R.line([-3.1, 0, 0], [3.1, 0, 0], { c: 'pink', w: 9 });
          const p = pole(R, top);
          p.show(0.3);
          s.at(0.6);
          a.draw(0.8);
          const ta = R.tag('$a$', [3.1, 0, 0], { off: [26, 18], c: 'pink', size: 46 });
          const tl = R.tag('$l$', top, { off: [-28, -10], c: 'gold', size: 46 });
          s.group(ta, tl).show(0.4, { delay: 0.5 });
          s.at(2);
          const sq = R.square([1, 0, 0], O, top, { c: 'pink', r: 0.5, w: 5 });
          sq.show();
          const ra = s.label('与 $a$ 成 **90°**', [1050, 130], { size: 50, c: 'pink' });
          ra.show();
          s.at('tip', 0.2);
          L.to(-40, 1.6);
          s.wait(1.7);
          L.to(38, 1.8);
          ra.pulse(0.8, { by: 1.2, delay: 0.6 });
          s.at('par', -0.1);
          const more = R.wire([-2.6, -1.95, -1.3, -0.65, 0.65, 1.3, 1.95, 2.6].map((y) => [[-3.1, y, 0], [3.1, y, 0]]), { c: 'pink', w: 5, glow: 0 });
          more.draw(1);
          s.at('par', 1.8);
          L.to(-35, 1.5);
          s.wait(1.6);
          L.to(30, 1.4);
          s.at('b', -0.1);
          more.hide(0.4);
          const b = R.line(mul(B, -3.1), mul(B, 3.1), { c: 'green', w: 9 });
          b.draw(0.8);
          R.tag('$b$', mul(B, 3.1), { off: [28, 14], c: 'green', size: 46 }).show(0.4, { delay: 0.5 });
          s.at('bad', -0.4);
          // 两条线的夹角取小的那个，弧总画在锐角那边
          const side = () => (L.v >= 0 ? B : mul(B, -1));
          const ang = R.arc(side, O, top, { r: 0.95, c: 'green', fill: 0.25 });
          ang.draw(0.5);
          const rb = s.label(() => `与 $b$ 成 **${deg(between(top(), side()))}**`, [1050, 220], { size: 50, c: 'green' });
          rb.show();
          L.to(44, 1.2, { delay: 0.6 });
          const say = s.label(() => (Math.abs(L.v) < 0.7 ? '立直了' : '歪的'), [1050, 330], { size: 66, c: 'gold', weight: 700 });
          say.show(0.4, { delay: 0.8 });
          s.at('ok', -0.1);
          L.to(0, 2);
          say.pulse(0.8, { by: 1.3, delay: 2 });
          s.at('rule', 0.1);
          s.tex('\\left.\\begin{aligned}l&\\perp\\pink{a}\\\\l&\\perp\\green{b}\\end{aligned}\\right\\}\\Rightarrow l\\perp\\blue{\\alpha}', [1075, 480], { size: 46 }).show();
          R.tag('$\\alpha$', [-2.7, -2.5, 0], { off: [0, 0], c: 'blue', size: 44 }).show();
          R.sp.yaw.to(0.78, 3.2);
        },
      },
      {
        title: '凭什么两条就够',
        say: '地上的线有无数条，凭什么只查两条？[c]随便拿一条线 c，沿着 a 走一段，再沿着 b 走一段，总能拼出来。[no]杆在 a、b 两个方向上都没歪，拼出来的方向，自然也不歪。[door]给旗杆装一扇门，转上一圈，底边扫过每个方向，全是 90 度。[wall]这扇门转到哪儿，也都垂直于地面。面跟面垂直，看的就是里面有没有这样一根旗杆。',
        draw(s) {
          const R = room(s, { at: [430, 425], scale: 90, yaw: 0.55, pitch: 0.5 });
          const t = s.num(20, { min: 0, max: 360, step: 1, label: '底边转到', fmt: deg });
          const [A, B] = [[1, 0, 0], [Math.cos(rad(60)), -Math.sin(rad(60)), 0]];
          const Lc = 2.7;
          const c = () => [Lc * Math.cos(rad(t.v)), Lc * Math.sin(rad(t.v)), 0];
          const kb = () => c()[1] / B[1];
          const ka = () => c()[0] - kb() * B[0];
          s.at(0).group(ground(R)).show(0.3);
          const la = R.line(mul(A, -3.1), mul(A, 3.1), { c: 'pink', w: 4, glow: 0, a: 0.7 });
          const lb = R.line(mul(B, -3.1), mul(B, 3.1), { c: 'green', w: 4, glow: 0, a: 0.7 });
          const p = pole(R, [0, 0, HI], { over: true });
          s.group(la, lb, p).show(0.3);
          s.group(R.tag('$a$', mul(A, 3.1), { off: [26, 16], c: 'pink', size: 44 }), R.tag('$b$', mul(B, 3.1), { off: [28, 14], c: 'green', size: 44 })).show(0.3);
          const rays = R.wire(range(24).map((i) => [O, [Lc * Math.cos((i / 24) * TAU), Lc * Math.sin((i / 24) * TAU), 0]]), { c: 'dim', w: 3, glow: 0, a: 0.7 });
          s.at(0.9);
          rays.draw(1.2);
          s.at('c', -0.1);
          rays.hide(0.5);
          const lc = R.line(O, c, { c: 'orange', w: 10, head: true });
          lc.draw(0.6);
          R.tag('$c$', c, { off: [30, -14], c: 'orange', size: 44 }).show(0.4, { delay: 0.3 });
          s.at('c', 2.1);
          const va = R.line(O, () => mul(A, ka()), { c: 'pink', w: 9, head: true });
          const vb = R.line(() => mul(A, ka()), c, { c: 'green', w: 9, head: true });
          va.draw(0.7);
          vb.draw(0.7, { delay: 1 });
          const sg = (v) => `${v < -0.05 ? '-' : '+'}${Math.abs(v).toFixed(1)}`;
          const f = s.tex(() => `\\orange{c}=${ka().toFixed(1)}\\pink{a}${sg(kb())}\\green{b}`, [1050, 170], { size: 52 });
          f.show(0.4, { delay: 1.6 });
          s.at('no', -0.2);
          t.to(75, 2.2);
          s.at('no', 2.6);
          const sq = R.square(c, O, [0, 0, 1], { c: 'orange', r: 0.5, w: 5 });
          sq.show();
          s.label('$l$ 与 $\\orange{c}$ 成 **90°**', [1050, 280], { size: 50 }).show();
          s.at('door', -0.1);
          s.group(va, vb).dim(0.35);
          const door = R.face(() => [O, c(), add(c(), [0, 0, 2.9]), [0, 0, 2.9]], { c: 'violet', fill: 0.32, w: 4, wall: false });
          door.show(0.5);
          t.to(320, Math.max(3.5, s.span('door', 'wall') - 0.6), { delay: 0.5, ease: 'lin' });
          rays.show(0.6, { delay: 1 });
          s.at('wall', 0.2);
          s.label('门 ⊥ 地面', [1050, 400], { size: 56, c: 'violet' }).show();
          t.to(200, 2.4);
          s.wait(2.6);
          t.to(290, 2);
          p.pulse(1, { by: 1.6, delay: 0.5 });
        },
      },
      {
        title: '拉绳和影子',
        say: '从杆顶拉一根绳，钉在地上的 A 点。[sun]中午太阳在头顶，绳子的影子，就是 OA。[line]在地上过 A 画一条线，跟影子垂直。那它跟斜着的绳子呢？[yes]也垂直！[move]杆变高变矮，绳子变陡变平，影子没动，直角也没变。[why]因为这条线垂直于杆，又垂直于影子，[pl]就垂直于它俩撑起的整个面，绳子正好躺在这个面里。',
        draw(s) {
          const R = room(s, { at: [470, 480], scale: 96, yaw: -0.6, pitch: 0.36 });
          // 俯视的时候把地面挪到正中，免得伸出画面
          const lift = () => clamp((R.sp.pitch.v - 0.36) / (PI / 2 - 0.36));
          R.sp.c = { 0: 470, get 1() { return lerp(480, 335, lift()); } };
          Object.defineProperty(R.sp, 'k', { get: () => lerp(96, 76, lift()) });
          const h = s.num(3.2, { min: 0.6, max: 4, step: 0.1, label: '旗杆的高', fmt: (v) => v.toFixed(1) });
          const [F, A] = [[-1.7, 0, 0], [1.6, 0, 0]];
          const P = () => [F[0], 0, h.v];
          const up = [A[0], 2.7, 0];
          const dn = [A[0], -2.7, 0];
          s.at(0).group(ground(R)).show(0.3);
          const tri = R.face(() => [F, A, P()], { c: 'violet', fill: 0.3, wall: false });
          const p = R.line(F, P, { c: 'gold', w: 13 });
          p.show(0.3);
          s.at(0.8);
          const rope = R.line(P, A, { c: 'violet', w: 9 });
          rope.draw(0.9);
          // 俯视的时候 P 和 O 叠在一起，字母错开
          const slide = (a, b) => () => { const k = lift(); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
          s.group(R.tag('$P$', P, { off: slide([-32, -8], [-34, -26]), size: 42 }), R.tag('$O$', F, { off: slide([-34, 10], [-34, 26]), size: 42 }), R.tag('$A$', A, { off: [6, 40], size: 42 })).show(0.4, { gap: 0.3 });
          s.at('sun', -0.1);
          const sun = range(6).map((i) => R.line(() => add(mid(P(), A, (i + 0.5) / 6), [0, 0, 1.2]), () => add(mid(F, A, (i + 0.5) / 6), [0, 0, 0.06]), { c: 'orange', w: 3, dash: true, over: true }));
          s.group(sun).draw(0.7, { gap: 0.08 });
          const sh = R.line(F, A, { c: 'ink', w: 9, over: true });
          sh.draw(1, { delay: 0.6 });
          s.at('sun', 1.9);
          s.group(sun).hide(0.4);
          R.look(-0.6, PI / 2, 1.2);
          s.at('line', -0.1);
          R.look(-0.6, 0.36, 1.2);
          const l = R.line(dn, up, { c: 'pink', w: 9, over: true });
          l.draw(0.8, { delay: 0.5 });
          const q1 = R.square(F, A, up, { c: 'ink', r: 0.42, w: 5 });
          q1.show(0.3, { delay: 1.5 });
          const q = s.label('?', () => { const z = R.P(A); return [z[0] + 60, z[1] - 90]; }, { size: 90, c: 'violet' });
          s.at('yes', -1.6);
          q.pop();
          s.at('yes', -0.1);
          q.hide(0.2);
          const q2 = R.square(P, A, dn, { c: 'violet', r: 0.42, w: 5 });
          q2.show();
          const r1 = s.label(() => `绳与地面 **${deg(between(sub(P(), A), sub(F, A)))}**`, [1060, 200], { size: 42, c: 'dim' });
          const r2 = s.label('绳与粉线 **90°**', [1060, 280], { size: 48, c: 'violet' });
          r2.show();
          s.at('move', -0.1);
          r1.show();
          h.to(4, 1.2);
          s.wait(1.3);
          h.to(0.8, 1.8);
          r2.pulse(0.8, { by: 1.2, delay: 0.6 });
          s.wait(2);
          h.to(3, 1.2);
          s.at('why', 0.4);
          p.pulse(0.9, { by: 1.6 });
          sh.pulse(0.9, { by: 1.8, delay: 1.1 });
          s.at('pl', -0.1);
          tri.show(0.6);
          R.look(0, 0.05, 1.8);
          rope.pulse(1, { by: 1.6, delay: 2.6 });
          s.at('end', -1.5);
          R.look(-0.45, 0.3, 1.5);
        },
      },
      {
        title: '正方体里试一次',
        say: '正方体里，{$A_1C$|A 1 C}和 BD，看着一点不像垂直。[top]别急着算，把镜头抬到正上方：[sh]它的影子就是 AC，[sq]AC 和 BD，是正方形的两条对角线，当然垂直。[so]跟影子垂直，就跟它自己垂直。',
        draw(s) {
          const R = room(s, { at: [440, 335], scale: 104, yaw: 0.38, pitch: 0.3 });
          const f = s.num(0.3, { min: 0.15, max: PI / 2, step: 0.01, label: '镜头抬高', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          R.sp.pitch = f;
          const h = 1.5;
          const V = range(8).map((i) => [[-h, -h], [h, -h], [h, h], [-h, h]][i % 4].concat(i < 4 ? -h : h));
          const [A, B, C, D, A1] = V;
          s.at(0);
          const box = [...FACES.map((q) => R.face(q.map((i) => V[i]), { c: 'dim', fill: 0.04 })), R.wire(EDGES.map((e) => e.map((i) => V[i])), { c: 'dim', w: 4, glow: 0 })];
          s.group(box).show(0.4);
          const slide = (a, b) => () => { const k = clamp((f.v - 0.3) / 1.2); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
          const tags = [['$A$', A, slide([-28, 20], [22, 30])], ['$A_1$', A1, slide([-34, -6], [-42, 0])], ['$B$', B, [10, 34]], ['$C$', C, [34, 4]], ['$D$', D, slide([-34, 0], [-26, -26])]].map(([t, p, off]) => R.tag(t, p, { off, size: 40 }));
          s.group(tags).show(0.4, { gap: 0.1 });
          s.at(1);
          const d1 = R.line(A1, C, { c: 'violet', w: 10, over: true });
          d1.draw(0.8);
          const d2 = R.line(B, D, { c: 'pink', w: 10, over: true });
          d2.draw(0.8, { delay: 1 });
          s.at('top', -0.1);
          f.to(PI / 2, Math.max(1.8, s.span('top', 'sh') - 0.3));
          s.at('sh', 0.1);
          const ac = R.line(A, C, { c: 'ink', w: 6 });
          d1.pulse(0.9, { by: 1.8 });
          ac.show(0.3);
          s.at('sq', 0.6);
          const sq = R.square(A, mid(A, C), B, { c: 'ink', r: 0.4, w: 5 });
          sq.show();
          s.tex('AC\\perp\\pink{BD}', [1030, 230], { size: 58 }).show();
          s.at('so', -0.1);
          f.to(0.42, 2);
          s.tex("\\violet{A_1C}\\perp\\pink{BD}", [1030, 350], { size: 66 }).show(0.4, { delay: 0.8 });
          d1.pulse(0.9, { by: 1.6, delay: 2.2 });
          d2.pulse(0.9, { by: 1.6, delay: 2.2 });
        },
      },
      {
        title: '两个方向，管住全部',
        say: '再立一次旗杆。[f1]正面看，扶直；[f2]绕到侧面，再扶直。[fin]两个方向都不歪，它就跟地上的每一条线都垂直了。',
        draw(s) {
          const R = room(s, { at: [640, 455], scale: 100, yaw: 0, pitch: 0.2 });
          const p1 = s.num(24);
          const p2 = s.num(24);
          const top = () => mul(unit([Math.tan(rad(p1.v)), -Math.tan(rad(p2.v)), 1]), HI);
          s.at(0).group(ground(R)).show(0.3);
          pole(R, top).show(0.3);
          flag(R, top).show(0.3);
          s.at(0.5);
          p1.to(30, 0.6);
          s.at('f1', -0.1);
          p1.to(0, 1.1);
          s.at('f2', -0.2);
          R.look(PI / 2, 0.2, 1.3);
          s.at('f2', 1.2);
          p2.to(0, 1);
          s.at('fin', 0.1);
          const rays = R.wire(range(24).map((i) => [O, [3 * Math.cos((i / 24) * TAU), 3 * Math.sin((i / 24) * TAU), 0]]), { c: 'green', w: 5 });
          rays.draw(1.4);
          R.look(PI / 2 + 0.8, 0.42, 3.4);
        },
      },
    ],
  };
};
