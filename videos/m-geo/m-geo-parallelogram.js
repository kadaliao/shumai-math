// 平行四边形
// 核心画面：在对角线的交点钉一颗图钉，转半圈正好盖住自己，对边、对角、对角线的性质一次全出来
export default ({ PI, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const at = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] + r * Math.sin(rad(d))];
  const spin = (p, O, d) => {
    const [x, y, c, s] = [p[0] - O[0], p[1] - O[1], Math.cos(rad(d)), Math.sin(rad(d))];
    return [O[0] + x * c - y * s, O[1] + x * s + y * c];
  };
  // 飞毯：两根立柱上的转轴 U、V，胳膊长 ARM，座位和两轴一样宽
  const [U, V, ARM, SEAT] = [[-2.1, 2.9], [2.1, 2.9], 2.1, 4.2];
  /** 两条胳膊的末端；右胳膊长 r2 时，由座位的长度反推右端在哪里 */
  const tips = (d, r2 = ARM) => {
    const p = at(U, ARM, d);
    const [dx, dy] = [V[0] - p[0], V[1] - p[1]];
    const D = Math.hypot(dx, dy);
    if (Math.abs(r2 - ARM) < 1e-3) return [p, [p[0] + SEAT, p[1]]];
    const a = (SEAT * SEAT - r2 * r2 + D * D) / (2 * D);
    const h = Math.sqrt(Math.max(0, SEAT * SEAT - a * a));
    const m = [p[0] + (a * dx) / D, p[1] + (a * dy) / D];
    const two = [1, -1].map((k) => [m[0] - (k * h * dy) / D, m[1] + (k * h * dx) / D]);
    const want = [p[0] + SEAT, p[1]];
    const far = (q) => Math.hypot(q[0] - want[0], q[1] - want[1]);
    return [p, far(two[0]) < far(two[1]) ? two[0] : two[1]];
  };
  const ride = (s, g, d, r2) => {
    const L = () => tips(d.v, r2?.v)[0];
    const R = () => tips(d.v, r2?.v)[1];
    const ground = g.line([-6.6, 0], [6.6, 0], { c: 'dim', w: 6 });
    const posts = [U, V].map((p) => g.line([p[0], 0], p, { c: '#4a5075', w: 14, glow: 0 }));
    const arms = [g.line(U, L, { c: 'blue', w: 11 }), g.line(V, R, { c: 'blue', w: 11 })];
    const seat = g.line(L, R, { c: 'gold', w: 16 });
    const kids = ['👦', '👧', '👦'].map((e, i) => s.icon(e, () => { const [a, b] = [g.P(L()), g.P(R())]; const t = 0.2 + 0.3 * i; return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - 40]; }, { size: 58 }));
    const pins = [g.dot(U, { c: 'ink', r: 11 }), g.dot(V, { c: 'ink', r: 11 }), g.dot(L, { c: 'ink', r: 9 }), g.dot(R, { c: 'ink', r: 9 })];
    return { all: s.group(ground, posts, arms, seat, kids, pins), arms, seat, ground, kids, L, R };
  };
  const [A, B, C, D, O] = [[2, 4], [0, 0], [6, 0], [8, 4], [4, 2]];

  return {
    scenes: [
      {
        title: '不会翻的飞毯',
        say: '游乐园里的飞毯，两条胳膊带着座位转大圈。[top]转到最高处，座位是平的；[low]转到最低处，座位还是平的。没有人扶，[q]也没有谁在里面调，它凭什么一直不翻？',
        draw(s) {
          const g = s.plane({ x: [-6.6, 6.6], y: [-0.2, 6.2], box: [20, 10, 1240, 624], axes: false });
          const d = s.num(215);
          const r = ride(s, g, d);
          s.at(0);
          r.all.show(0.4);
          const T1 = s.span('start', 'top');
          s.at(0.3);
          d.to(90, T1 + 0.2, { ease: 'io' });
          const level = g.line(() => [-6.2, r.L()[1]], () => [6.2, r.L()[1]], { c: 'green', w: 3, dash: true });
          s.at('top', 0.5);
          level.show(0.3);
          r.seat.pulse(0.8, { by: 1.5 });
          s.at('low', -0.7);
          d.to(-90, 1.6);
          s.at('low', 1);
          r.seat.pulse(0.8, { by: 1.5 });
          s.at('q', -0.6);
          d.to(-450, Math.max(4, s.span('q', 'end') + 0.4), { ease: 'io' });
        },
        ask: { q: '飞毯的座位，为什么转到哪儿都是平的？', options: ['座位很重，会自己垂平', '两条胳膊一样长，座位又和两个转轴的间距一样长', '转得够快，来不及翻'], answer: 1, why: '对面的两条边两两相等，这个形状叫平行四边形。它的本事，转半圈就能全看见。' },
      },
      {
        title: '钉住中心，转半圈',
        say: '两组对边分别平行，就是平行四边形。[pin]在两条对角线交叉的地方，钉一颗图钉，[turn]转半圈。正好盖住自己！[r1]这条边落到对面，所以对边相等。[r2]这个角落到对面，所以对角相等。[r3]这半截落到那半截，所以对角线互相平分。',
        draw(s) {
          const g = s.plane({ x: [-0.9, 8.9], y: [-2.55, 6.55], box: [40, 10, 700, 626], axes: false });
          const base = g.poly([A, B, C, D], { c: 'dim', w: 5, fill: 0.12 });
          s.at(0);
          base.draw(0.9);
          const nm = [['A', A, 'ul'], ['B', B, 'dl'], ['C', C, 'dr'], ['D', D, 'ur']].map(([t, p, dir]) => g.label(`$${t}$`, p, { size: 46, dir, gap: 12 }));
          s.group(nm).show(0.3, { gap: 0.1, delay: 0.5 });
          const par = [[g.line(A, D, { c: 'gold', w: 8 }), g.line(B, C, { c: 'gold', w: 8 })], [g.line(A, B, { c: 'blue', w: 8 }), g.line(D, C, { c: 'blue', w: 8 })]];
          s.at(1);
          par.forEach((p, i) => { s.group(p).draw(0.6, { delay: i * 0.9 }); s.group(p).hide(0.4, { delay: 2 + i * 0.4 }); });
          const diag = [g.line(A, C, { c: 'dim', w: 4, dash: true }), g.line(B, D, { c: 'dim', w: 4, dash: true })];
          s.at('pin', -0.2);
          s.group(diag).draw(0.7, { gap: 0.2 });
          const th = s.num(0);
          const copy = g.poly(() => [A, B, C, D].map((p) => spin(p, O, th.v)), { c: 'violet', w: 6, fill: 0.34 });
          copy.show(0.4, { delay: 0.8 });
          const pin = g.dot(O, { c: 'pink', r: 15, label: '$O$', dir: 'down', gap: 18, lab: { size: 44 } });
          pin.pop(0.5, { delay: 0.9 });
          s.at('turn', 0);
          th.to(180, 1.9);
          copy.pulse(0.8, { by: 1.8, delay: 2 });
          const row = (t, i) => s.label(t, [1010, 170 + i * 130], { size: 50 });
          const go = (m, i, text, make) => {
            const k = s.num(0);
            s.at(m, -0.1);
            const parts = make((p) => () => spin(p, O, k.v));
            s.group(parts).show(0.25);
            k.to(180, 1.5, { delay: 0.6 });
            row(text, i).show(0.4, { delay: 1.8 });
            s.group(parts).pulse(0.7, { by: 1.7, delay: 2.1 });
            return parts;
          };
          const e = go('r1', 0, '对边相等', (r) => [g.line(r(A), r(B), { c: 'blue', w: 11 }), g.line(r(A), r(D), { c: 'gold', w: 11 })]);
          s.at('r2', -0.2).group(e).hide(0.2);
          const w = go('r2', 1, '对角相等', (r) => [g.angle(r(B), r(A), r(D), { c: 'pink', r: 62, fill: 0.6 }), g.angle(r(C), r(B), r(A), { c: 'green', r: 62, fill: 0.6 })]);
          s.at('r3', -0.2).group(w).hide(0.2);
          go('r3', 2, '对角线互相平分', (r) => [g.line(O, r(A), { c: 'gold', w: 11 }), g.line(O, r(B), { c: 'blue', w: 11 })]);
        },
      },
      {
        title: '凭什么盖得严',
        say: '凭什么盖得这么严？[cut]沿对角线剪开，变成两个三角形。[a1]上下平行，送来一对相等的内错角；[a2]左右平行，又送来一对。[mid]中间这条边公用，两角夹一边，[full]全等！所以研究四边形，常常先连一条对角线，把它变成三角形。',
        draw(s) {
          const g = s.plane({ x: [-1, 9], y: [-1.1, 5.1], box: [140, 14, 1000, 620], axes: false });
          const u = s.num(0); // 剪开的距离
          const th = s.num(0);
          const n = [2 / Math.hypot(1, 1) * 0.35, 2 / Math.hypot(1, 1) * 0.35];
          const lo = (p) => () => { const q = spin(p, O, th.v); return [q[0] - n[0] * u.v, q[1] - n[1] * u.v]; };
          const up = (p) => () => [p[0] + n[0] * u.v, p[1] + n[1] * u.v];
          const t1 = g.poly(() => [A, B, C].map((p) => lo(p)()), { c: 'blue', w: 6, fill: 0.28 });
          const t2 = g.poly(() => [C, D, A].map((p) => up(p)()), { c: 'violet', w: 6, fill: 0.28 });
          s.at(0).group(t1, t2).show(0.4);
          s.group(t1, t2).pulse(0.7, { by: 1.4, delay: 0.7 });
          s.at('cut', 0.1);
          u.to(1, 0.9);
          const ang = (a, o, b, c) => g.angle(a, o, b, { c, r: 78, fill: 0.6 });
          s.at('a1', -0.1);
          const x1 = [ang(lo(B), lo(C), lo(A), 'green'), ang(up(D), up(A), up(C), 'green')];
          const h = [g.line(lo(B), lo(C), { c: 'gold', w: 9 }), g.line(up(A), up(D), { c: 'gold', w: 9 })];
          s.group(h).show(0.3);
          s.group(x1).draw(0.4, { gap: 0.4, delay: 0.7 });
          s.at('a2', -0.1);
          s.group(h).hide(0.3);
          const x2 = [ang(lo(B), lo(A), lo(C), 'pink'), ang(up(D), up(C), up(A), 'pink')];
          const v = [g.line(lo(A), lo(B), { c: 'gold', w: 9 }), g.line(up(C), up(D), { c: 'gold', w: 9 })];
          s.group(v).show(0.3);
          s.group(x2).draw(0.4, { gap: 0.4, delay: 0.7 });
          s.at('mid', -0.1);
          s.group(v).hide(0.3);
          const m = [g.line(lo(A), lo(C), { c: 'ink', w: 9 }), g.line(up(A), up(C), { c: 'ink', w: 9 })];
          s.group(m).draw(0.5);
          s.label('**ASA**', [1120, 560], { size: 64 }).pop(0.5, { delay: 1.4 });
          s.at('full', 0.1);
          th.to(180, 1.3);
          u.to(0, 0.6, { delay: 1.2 });
          s.wait(2.4);
          s.group(t1, t2).pulse(0.7, { by: 1.6 });
          th.to(0, 1.4, { delay: 1 });
          u.to(1, 0.5, { delay: 1.1 });
          u.to(0, 0.8, { delay: 2.8 });
        },
      },
      {
        title: '两根棍子造一个',
        say: '反过来，怎么造一个平行四边形？[st]两根棍子，在各自的正中间钉在一起，[conn]四个端头连起来。[open]随便怎么张合，它一直都是！够用的条件还有：[l1]两组对边分别相等，[l2]一组对边平行而且相等，[l3]两组对角分别相等。[q]那么，一组对边平行，另一组对边相等，够不够？',
        draw(s) {
          const g = s.plane({ x: [-4.2, 4.2], y: [-3.1, 3.1], box: [30, 10, 780, 622], axes: false });
          const d = s.num(62, { min: 25, max: 155, step: 1, label: '两根棍子的夹角', fmt: (v) => `${Math.round(v)}°` });
          const Z = [0, 0];
          const [p, r] = [at(Z, 3.7, 8), at(Z, 3.7, 188)];
          const q = (k) => () => at(Z, 2.6, 8 + d.v + 180 * k);
          const V4 = [q(0), () => r, q(1), () => p];
          const s1 = [g.line(Z, p, { c: 'gold', w: 12 }), g.line(Z, r, { c: 'gold', w: 12 })];
          const s2 = [g.line(Z, q(0), { c: 'blue', w: 12 }), g.line(Z, q(1), { c: 'blue', w: 12 })];
          s.at(0.2);
          s.group(s1).draw(0.8);
          s.at('st', -0.2);
          s.group(s2).draw(0.8);
          const nail = g.dot(Z, { c: 'pink', r: 16 });
          nail.pop(0.5, { delay: 0.9 });
          s.group(s1).pulse(0.7, { by: 1.5, gap: 0.3, delay: 1.3 });
          s.at('conn', -0.1);
          const E = range(4).map((i) => g.line(V4[i], V4[(i + 1) % 4], { c: 'violet', w: 7 }));
          const body = g.poly(() => V4.map((f) => f()), { c: 'violet', w: 0, fill: 0.2 });
          s.group(E).draw(0.4, { gap: 0.15 });
          body.show(0.4, { delay: 0.8 });
          s.at('open', -0.1);
          d.to(130, 1.2);
          d.to(35, 1.4, { delay: 1.25 });
          d.to(72, 1, { delay: 2.7 });
          const row = (t, i) => s.label(t, [1030, 110 + i * 92], { size: 42 });
          row('对角线互相平分', 0).show(0.4, { delay: 1 });
          s.at('l1', -0.1);
          s.group(s1, s2).dim(0.3);
          row('两组对边分别相等', 1).show(0.4);
          s.group(E[0], E[2]).pulse(0.7, { by: 1.9 });
          s.group(E[1], E[3]).pulse(0.7, { by: 1.9, delay: 0.7 });
          s.at('l2', -0.1);
          row('一组对边平行且相等', 2).show(0.4);
          s.group(E[1], E[3]).color('gold', 0.3);
          s.group(E[1], E[3]).pulse(0.7, { by: 1.9, delay: 0.3 });
          s.group(E[1], E[3]).color('violet', 0.3, { delay: 1.7 });
          s.at('l3', -0.1);
          row('两组对角分别相等', 3).show(0.4);
          const ang = (i, c) => g.angle(V4[(i + 3) % 4], V4[i], V4[(i + 1) % 4], { c, r: 56, fill: 0.6 });
          s.group(ang(0, 'pink'), ang(2, 'pink'), ang(1, 'green'), ang(3, 'green')).draw(0.35, { gap: 0.15 });
          s.at('q', 0.2);
          const ask = s.group(s.label('一组对边平行', [1030, 505], { size: 42, c: 'pink' }), s.label('另一组对边相等？', [1030, 565], { size: 42, c: 'pink' }));
          ask.show(0.4, { gap: 0.8 });
          ask.pulse(0.8, { by: 1.12, delay: 2 });
        },
        ask: { q: '一组对边平行，另一组对边相等，这个四边形一定是平行四边形吗？', options: ['一定是', '不一定'], answer: 1, why: '有一条边可以偷偷“摆”到另一边去，长度没变，形状却变了。看看它怎么摆。' },
      },
      {
        title: '偷偷摆过去的边',
        say: '上下两条线平行，左右两条边相等。[swing]把右边这条往外一摆，长度一点没变，[trap]上下也还平行，却成了等腰梯形！[fix]所以“平行”和“相等”，说的必须是同一组对边。[slide]一条边整条平移过去，又平行又相等，这才够。',
        draw(s) {
          const g = s.plane({ x: [-5.4, 5.4], y: [-1.2, 4.5], box: [40, 14, 1200, 620], axes: false });
          const h = 3.4;
          const k = 1.3;
          const [b, a, d] = [[-3.6, 0], [-3.6 + k, h], [2.2, h]];
          const L = Math.hypot(k, h);
          const w0 = Math.atan(k / h);
          const w = s.num(-1); // -1 平行四边形，1 等腰梯形
          const c = () => [d[0] + L * Math.sin(w0 * w.v), h - L * Math.cos(w0 * w.v)];
          const rails = [g.line([-5.4, h], [5.4, h], { c: 'dim', w: 4 }), g.line([-5.4, 0], [5.4, 0], { c: 'dim', w: 4 })];
          s.at(0).group(rails).draw(0.7, { gap: 0.2 });
          const left = g.line(a, b, { c: 'pink', w: 11 });
          const right = g.line(d, c, { c: 'pink', w: 11 });
          const top = g.line(a, d, { c: 'gold', w: 10 });
          const bot = g.line(b, () => [c()[0], 0], { c: 'gold', w: 10 });
          s.at(0.7).group(top, bot).draw(0.5);
          s.at(1.9).group(left, right).draw(0.5, { gap: 0.3 });
          const body = g.poly(() => [a, b, [c()[0], 0], d], { c: 'violet', w: 0, fill: 0.22 });
          body.show(0.5, { delay: 0.6 });
          s.at('swing', 0.1);
          const arc = g.path(() => range(21).map((i) => { const t = lerp(-1, w.v, i / 20) * w0; return [d[0] + L * Math.sin(t), h - L * Math.cos(t)]; }), { c: 'pink', w: 4, dash: true });
          arc.show(0.1);
          w.to(1, 1.8);
          s.wait(1.9).group(left, right).pulse(0.8, { by: 1.7 });
          s.at('trap', 0.1);
          s.group(top, bot).pulse(0.8, { by: 1.7 });
          const name = g.label('等腰梯形', [-0.35, 1.7], { size: 56 });
          name.pop(0.5, { delay: 1 });
          s.at('fix', 0);
          s.group(name, arc).hide(0.3);
          w.to(-1, 1.2);
          s.group(left, right).color('dim', 0.4);
          s.at('slide', -0.1);
          const t = s.num(0);
          const mv = g.line(() => [a[0] - k * t.v, h * (1 - t.v)], () => [d[0] - k * t.v, h * (1 - t.v)], { c: 'green', w: 12 });
          mv.show(0.2);
          t.to(1, 1.7, { delay: 0.2 });
          s.group(left, right).color('green', 0.4, { delay: 1.9 });
          g.label('平行又相等', [-0.75, 1.7], { size: 56, c: 'green' }).pop(0.5, { delay: 2.1 });
          mv.pulse(0.8, { by: 1.6, delay: 2.4 });
        },
      },
      {
        title: '飞毯为什么不翻',
        say: '再看飞毯。[arm]两条胳膊一样长，[seat]座位和两个转轴的间距一样长，两组对边分别相等。[any]转到哪儿都是平行四边形，座位永远平行于地面。[bad]要是右边的胳膊短一截呢？座位马上就歪了。[fix]升降台、伸缩门，走得那么稳，靠的也是这四条边。',
        draw(s) {
          const g = s.plane({ x: [-6.6, 6.6], y: [-0.2, 6.2], box: [20, 10, 1240, 624], axes: false });
          const d = s.num(60, { min: 20, max: 160, step: 1, label: '胳膊转到', fmt: (v) => `${Math.round(v)}°` });
          const r2 = s.num(ARM);
          const body = g.poly(() => [U, V, ...tips(d.v, r2.v).reverse()], { c: 'violet', w: 0, fill: 0.34 });
          const r = ride(s, g, d, r2);
          s.at(0);
          r.all.show(0.3);
          s.at('arm', -0.1);
          s.group(r.arms).pulse(0.9, { by: 1.9 });
          s.at('seat', -0.1);
          const axle = g.line(U, V, { c: 'gold', w: 9, dash: true });
          axle.draw(0.5);
          s.group(r.seat, axle).pulse(0.9, { by: 1.6, delay: 0.6 });
          body.show(0.5, { delay: 1.8 });
          s.at('any', -0.1);
          d.to(140, 1.6);
          d.to(40, 1.8, { delay: 1.7 });
          d.to(75, 1, { delay: 3.6 });
          s.at('bad', 0.4);
          r2.to(1.35, 0.8);
          s.group(r.arms[1], body).color('red', 0.3);
          d.to(125, 1.1, { delay: 0.9 });
          d.to(60, 1.1, { delay: 2.1 });
          s.at('fix', -0.1);
          r2.to(ARM, 0.7);
          r.arms[1].color('blue', 0.4);
          body.color('violet', 0.4);
          d.to(150, 2, { delay: 0.8 });
          d.to(30, 2.2, { delay: 2.9 });
          d.to(90, 1.2, { delay: 5.2 });
        },
      },
    ],
  };
};
