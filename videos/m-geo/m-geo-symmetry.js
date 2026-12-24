// 轴对称与等腰三角形
// 核心画面：把河岸当折痕，营地翻到对岸；拖动喝水的地方，弯路拉直的那一刻最短
export default ({ PI, range, lerp, clamp }) => {
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const A = [1, 2]; // 马棚
  const B = [7, 4]; // 营地
  const tot = (x) => dist(A, [x, 0]) + dist([x, 0], B);
  const trip = (x, u) => {
    const P = [x, 0];
    const [a, b] = [dist(A, P), dist(P, B)];
    const d = u * (a + b);
    return d <= a ? [lerp(A[0], P[0], d / a), lerp(A[1], P[1], d / a)] : [lerp(P[0], B[0], (d - a) / b), lerp(P[1], B[1], (d - a) / b)];
  };
  // 半棵小树：贴着折痕剪出来的那一刀
  const HALF = [[0, 2.5], [1.05, 1.15], [0.55, 1.15], [1.65, -0.25], [0.85, -0.25], [2.3, -1.7], [0.4, -1.7], [0.4, -2.5], [0, -2.5]];
  const river = (g, y0) => g.custom((ctx, { t, P, c }) => {
    const [x0, y] = P([-3, 0]);
    const [x1, y1] = P([12, y0]);
    ctx.fillStyle = c('blue', 0.22);
    ctx.fillRect(x0, y, x1 - x0, y1 - y);
    ctx.strokeStyle = c('blue', 0.55);
    ctx.lineWidth = 3;
    for (let k = 0; k < 2; k++) {
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 8) ctx.lineTo(x, y + (y1 - y) * (0.36 + 0.34 * k) + 5 * Math.sin(x / 34 + t * 1.6 + k * 2));
      ctx.stroke();
    }
  });

  return {
    scenes: [
      {
        title: '去河边喝水',
        say: '一匹马从马棚出发，[go]先去河边喝口水，再回营地。[t1]直奔离马棚最近的河岸，一共要走 9.2。[t2]去离营地最近的河岸，要走 10.3，更远了。[q]到底在哪一点喝水，整条路才最短？',
        draw(s) {
          const g = s.plane({ x: [-1.4, 9.4], y: [-1.05, 5], box: [20, 14, 1240, 622], axes: false });
          s.at(0);
          river(g, -1).show(0.4);
          g.line([-3, 0], [12, 0], { c: 'blue', w: 7 }).show(0.4);
          const up = (p, dy) => { const q = g.P(p); return [q[0], q[1] + dy]; };
          s.group(s.icon('🛖', up(A, -46), { size: 84 }), g.dot(A, { r: 10 })).pop();
          s.group(s.icon('⛺', up(B, -40), { size: 84 }), g.dot(B, { r: 10 })).pop(0.5, { delay: 0.3 });
          s.group(s.label('马棚', up(A, -112), { size: 38 }), s.label('营地', [up(B, 0)[0] + 96, up(B, -36)[1]], { size: 38 })).show(0.4, { delay: 0.5 });
          const run = (x, c, m, off, d, say) => {
            const u = s.num(0);
            const trail = g.path(() => {
              const k = dist(A, [x, 0]) / tot(x);
              return u.v < k ? [A, trip(x, u.v)] : [A, [x, 0], trip(x, u.v)];
            }, { c, w: 8 });
            const horse = s.icon('🐴', () => { const p = g.P(trip(x, u.v)); return [p[0], p[1] - 4]; }, { size: 66 });
            s.at(m, off);
            trail.show(0.05);
            horse.show(0.2);
            u.to(1, d, { delay: 0.15 });
            horse.hide(0.2, { delay: d + 0.2 });
            const n = g.label(() => `${(tot(x) * u.v).toFixed(1)}`, [x, -0.52], { size: 54, c, bg: true });
            n.show(0.3, { delay: say });
            return s.group(trail, n);
          };
          const r1 = run(1, 'gold', 'go', -0.1, 2.6, 2.3);
          s.at('t1', 1.6);
          r1.pulse(0.8, { by: 1.3 });
          s.at('t2', -0.1);
          r1.dim(0.45);
          run(7, 'pink', 't2', 0, 2.4, 0.3);
          s.at('q', 0.1);
          const x = s.num(1.6);
          const m = g.label('?', () => [x.v, -0.02], { size: 78, dir: 'up', gap: 10 });
          m.pop();
          x.to(6.4, 1.3, { delay: 0.3 });
          x.to(1.6, 1.3, { delay: 1.7 });
          x.to(4, 0.8, { delay: 3.1 });
        },
        ask: { q: '总路程最短的那个喝水的地方，在哪儿？', options: ['两头的正中间', '偏马棚一些', '偏营地一些'], answer: 1, why: '马棚离河近，营地离河远，所以不在正中间。准确的位置怎么找？要靠折纸的一个秘密。' },
      },
      {
        title: '折一下，剪一刀',
        say: '拿一张纸，对折，[cut]剪一刀，[open]展开，左右一模一样。这叫轴对称，折痕就是对称轴。[pair]挑一对能重合的点连起来，折痕总是垂直穿过它的正中间。[any]所以折痕上随便哪一点，到这两个点都一样远。',
        draw(s) {
          const g = s.plane({ x: [-3.2, 3.2], y: [-2.9, 2.9], box: [60, 16, 700, 616], axes: false });
          const u = s.num(0); // 剪到哪儿了
          const f = s.num(1); // 1 叠着，-1 展开
          const paper = g.poly([[0, 2.8], [2.9, 2.8], [2.9, -2.8], [0, -2.8]], { c: 'dim', w: 4, fill: 0.2 });
          const fold = g.line([0, -2.85], [0, 2.85], { c: 'ink', w: 4, dash: true });
          s.at(0);
          paper.show(0.3);
          fold.draw(0.7);
          const L = HALF.slice(1).map((p, i) => dist(p, HALF[i]));
          const all = L.reduce((a, b) => a + b, 0);
          const cutTo = () => {
            let d = u.v * all;
            const out = [HALF[0]];
            for (let i = 0; i < L.length; i++) {
              if (d <= L[i]) { out.push([lerp(HALF[i][0], HALF[i + 1][0], d / L[i]), lerp(HALF[i][1], HALF[i + 1][1], d / L[i])]); break; }
              d -= L[i];
              out.push(HALF[i + 1]);
            }
            return out;
          };
          const slit = g.path(cutTo, { c: 'gold', w: 6 });
          const sc = s.icon('✂️', () => { const p = cutTo(); const q = g.P(p[p.length - 1]); return [q[0] + 20, q[1] + 4]; }, { size: 62 });
          s.at('cut', -0.4);
          s.group(slit, sc).show(0.2);
          u.to(1, Math.max(1.3, s.span('cut', 'open') + 0.2), { ease: 'lin' });
          s.at('open', -0.1);
          s.group(paper, sc, slit).hide(0.3);
          const right = g.poly(HALF, { c: 'green', w: 5, fill: 0.34 });
          const left = g.poly(() => HALF.map(([x, y]) => [x * f.v, y]), { c: 'green', w: 5, fill: 0.34 });
          s.group(right, left).show(0.25);
          f.to(-1, 1.5, { delay: 0.3 });
          s.label('对称轴', [g.P([0, 0])[0] + 110, 46], { size: 38 }).show(0.4, { delay: 2.6 });
          s.at('pair', -0.1);
          s.group(right, left).fill(0.14, 0.4);
          const [a, b] = [[-2.3, -1.7], [2.3, -1.7]];
          const ends = [g.dot(a, { c: 'pink', r: 14 }), g.dot(b, { c: 'pink', r: 14 })];
          s.group(ends).pop(0.4, { gap: 0.2 });
          const la = [g.label('$A$', a, { size: 46, dir: 'dl', gap: 10 }), g.label("$A'$", b, { size: 46, dir: 'dr', gap: 10 })];
          s.group(la).show(0.4, { delay: 0.3 });
          const link = g.line(a, b, { c: 'pink', w: 6 });
          link.draw(0.7, { delay: 0.6 });
          g.right([1, -1.7], [0, -1.7], [0, 0], { r: 28, w: 5, c: 'ink' }).draw(0.4, { delay: 1.8 });
          const two = [g.line([-2.3, -1.7], [0, -1.7], { c: 'gold', w: 9 }), g.line([2.3, -1.7], [0, -1.7], { c: 'gold', w: 9 })];
          s.group(two).draw(0.5, { delay: 2.5 });
          s.group(two).hide(0.4, { delay: 3.6 });
          s.at('any', -0.1);
          const y = s.num(-1, { min: -1.2, max: 2.6, step: 0.1, label: '点在折痕上的位置', fmt: (v) => (v + 1.7).toFixed(1) });
          const P = () => [0, y.v];
          const legs = [g.line(a, P, { c: 'gold', w: 8 }), g.line(b, P, { c: 'blue', w: 8 })];
          s.group(legs).show(0.3);
          g.dot(P, { c: 'ink', r: 15 }).pop();
          const len = () => dist(a, P()).toFixed(1);
          s.tex(() => `\\gold{PA}=${len()}`, [1000, 230], { size: 62 }).show(0.4, { delay: 0.3 });
          s.tex(() => `\\blue{PA'}=${len()}`, [1000, 340], { size: 62 }).show(0.4, { delay: 0.5 });
          y.to(2.4, 1.7, { delay: 0.6 });
          y.to(0.4, 1.4, { delay: 2.5 });
          y.to(1.8, 1.2, { delay: 4.1 });
        },
      },
      {
        title: '一条折痕，身兼三职',
        say: '还是折着剪，这回只剪一条斜线。[tri]展开，两条腰一样长，这是等腰三角形。[fold]再合上，两个底角也重合，所以相等。[v1]折痕平分顶角，[v2]平分底边，[v3]还垂直于底边，这叫三线合一。[q]考你一个：等腰三角形有一个角是 70 度，顶角多少度？',
        draw(s) {
          const g = s.plane({ x: [-3.6, 3.6], y: [-0.7, 5.3], box: [60, 14, 740, 620], axes: false });
          const [T, L, R, D] = [[0, 4.9], [-2.7, 0], [2.7, 0], [0, 0]];
          const f = s.num(1);
          const paper = g.poly([[0, 5.15], [3, 5.15], [3, 0], [0, 0]], { c: 'dim', w: 4, fill: 0.2 });
          const axis = g.line([0, -0.35], [0, 5.25], { c: 'ink', w: 4, dash: true });
          s.at(0).group(paper, axis).show(0.4);
          const slit = g.line(T, R, { c: 'gold', w: 7 });
          s.at(1.4);
          slit.draw(0.9);
          s.at('tri', -0.1);
          s.group(paper, slit).hide(0.3);
          const M = () => [2.7 * f.v, 0];
          const right = g.poly([T, D, R], { c: 'violet', w: 5, fill: 0.3 });
          const left = g.poly(() => [T, D, M()], { c: 'violet', w: 5, fill: 0.3 });
          s.group(right, left).show(0.2);
          f.to(-1, 1.2, { delay: 0.15 });
          const legs = [g.line(T, R, { c: 'gold', w: 9 }), g.line(T, M, { c: 'gold', w: 9 })];
          s.at('tri', 1.5);
          s.group(legs).draw(0.6);
          s.at('fold', -0.1);
          const base = [g.angle(T, R, D, { c: 'green', r: 74, fill: 0.55 }), g.angle(T, M, D, { c: 'green', r: 74, fill: 0.55 })];
          s.group(base).draw(0.4);
          f.to(1, 1, { delay: 0.4 });
          f.to(-1, 1, { delay: 1.9 });
          const row = (t, i) => s.label(t, [1020, 150 + i * 105], { size: 50 });
          s.at('v1', -0.1);
          const v1 = [g.angle(L, T, D, { c: 'pink', r: 104, fill: 0.55 }), g.angle(D, T, R, { c: 'pink', r: 104, fill: 0.55 })];
          s.group(v1).draw(0.4, { gap: 0.2 });
          row('平分顶角', 0).show(0.4);
          s.at('v2', -0.1);
          const v2 = [g.line(L, D, { c: 'blue', w: 10 }), g.line(D, R, { c: 'blue', w: 10 })];
          s.group(v2).draw(0.4, { gap: 0.2 });
          row('平分底边', 1).show(0.4);
          s.at('v3', -0.1);
          const v3 = g.right(R, D, T, { r: 34, w: 6, c: 'ink' });
          v3.draw(0.5);
          row('垂直底边', 2).show(0.4);
          axis.color('orange', 0.5);
          axis.pulse(0.9, { by: 2.2, delay: 0.6 });
          s.at('q', 0.2);
          s.group(v1).pulse(0.8, { by: 1.9 });
          s.group(base).pulse(0.8, { by: 1.9, delay: 1 });
          s.label('有一个角是 $70^\\circ$，哪一个？', [1000, 520], { size: 44, c: 'pink' }).show(0.4, { delay: 0.6 });
        },
        ask: { q: '等腰三角形有一个角是 $70^\\circ$，它的顶角是多少度？', options: ['$70^\\circ$', '$40^\\circ$', '两种都有可能'], answer: 2, why: '题目没说这个 $70^\\circ$ 是顶角还是底角。画出来，是两个不一样的三角形。' },
      },
      {
        title: '两种都要算',
        say: '[a]70 度是顶角，两个底角平分剩下的 110 度，各 55 度。[b]70 度是底角，另一个底角也是 70 度，顶角只剩 40 度。[c]可要是给的是 100 度呢？[d]两个 100 度，早就超过 180 度了，所以它只能是顶角。',
        draw(s) {
          const g = s.plane({ x: [-6, 6], y: [-0.7, 5.4], box: [30, 14, 1220, 620], axes: false });
          const iso = (cx, base, top) => {
            const h = base / 2 / Math.tan((top / 360) * PI);
            const V = [[cx - base / 2, 0], [cx + base / 2, 0], [cx, h]];
            const m = (90 - top / 2).toFixed(0);
            return {
              tri: g.poly(V, { c: 'violet', w: 6, fill: 0.24 }),
              top: g.angle(V[0], V[2], V[1], { c: 'pink', r: 70, fill: 0.55, label: `$${top}^\\circ$`, lgap: 82, lab: { size: 44 } }),
              low: [g.angle(V[1], V[0], V[2], { c: 'green', r: 58, fill: 0.55, label: `$${m}^\\circ$`, lgap: 62, lab: { size: 42 } }), g.angle(V[2], V[1], V[0], { c: 'green', r: 58, fill: 0.55, label: `$${m}^\\circ$`, lgap: 62, lab: { size: 42 } })],
            };
          };
          const a = iso(-2.9, 5, 70);
          const b = iso(3.1, 3.6, 40);
          s.at('a', -0.1);
          a.tri.draw(0.6);
          s.group(a.top).draw(0.4, { delay: 0.5 });
          s.at('a', 2.6);
          s.group(a.low).draw(0.4, { gap: 0.4 });
          s.at('b', -0.1);
          b.tri.draw(0.6);
          s.group(b.low).draw(0.4, { gap: 0.8, delay: 0.5 });
          s.at('b', 3.6);
          s.group(b.top).draw(0.4);
          s.at('c', -0.2);
          s.group(a.tri, a.top, a.low, b.tri, b.top, b.low).hide(0.4);
          // 两个 100 度立在底边两头，往外张开，合不拢
          const w = (100 * PI) / 180;
          const [p, q] = [[-1.7, 0], [1.7, 0]];
          const k = s.num(0.2);
          const base = g.line(p, q, { c: 'violet', w: 7 });
          const arms = [g.line(p, () => [p[0] + 4.4 * k.v * Math.cos(w), 4.4 * k.v * Math.sin(w)], { c: 'violet', w: 7 }), g.line(q, () => [q[0] - 4.4 * k.v * Math.cos(w), 4.4 * k.v * Math.sin(w)], { c: 'violet', w: 7 })];
          const ang = [g.angle([9, 0], p, [p[0] + Math.cos(w), Math.sin(w)], { c: 'red', r: 70, fill: 0.5, label: '$100^\\circ$', lgap: 50, lab: { size: 42 } }), g.angle([q[0] - Math.cos(w), Math.sin(w)], q, [-9, 0], { c: 'red', r: 70, fill: 0.5, label: '$100^\\circ$', lgap: 50, lab: { size: 42 } })];
          s.group(base, arms).show(0.4, { delay: 0.3 });
          s.group(ang).draw(0.4, { delay: 0.7 });
          k.to(1, 1.8, { delay: 0.8 });
          s.at('d', 0.4);
          const no = g.label('永远碰不到一起', [0, 4.75], { size: 44, c: 'red' });
          no.pop();
          const ok = iso(0, 6.2, 100);
          s.at('d', 2.9);
          s.group(base, arms, ang, no).hide(0.3);
          ok.tri.draw(0.6, { delay: 0.2 });
          s.group(ok.top, ok.low).draw(0.4, { delay: 0.6 });
        },
      },
      {
        title: '翻过去，凑成一个等边',
        say: '再翻一次。直角三角形，[t]一个角 30 度，斜边长 10。[flip]沿着这条直角边翻过去，[sixty]三个角都成了 60 度，是等边三角形！[half]三条边都是 10，底边又被折痕平分，[ans]所以 30 度对着的那条边是 5，正好是斜边的一半。',
        draw(s) {
          const g = s.plane({ x: [-6.6, 6.6], y: [-1.3, 9.3], box: [60, 14, 800, 620], axes: false });
          const h = 5 * Math.sqrt(3);
          const [T, D, R] = [[0, h], [0, 0], [5, 0]];
          const f = s.num(1);
          const M = () => [5 * f.v, 0];
          const tri = g.poly([T, D, R], { c: 'violet', w: 6, fill: 0.3 });
          const twin = g.poly(() => [T, D, M()], { c: 'violet', w: 6, fill: 0.3 });
          s.at(0);
          tri.draw(0.8);
          g.right(R, D, T, { r: 30, w: 5 }).draw(0.4, { delay: 0.6 });
          s.at('t', -0.1);
          const a = g.angle(D, T, R, { c: 'pink', r: 104, fill: 0.55 });
          a.draw(0.4);
          const t30 = s.tex('30^\\circ', [g.P(T)[0] + 130, g.P(T)[1] + 26], { size: 46, c: 'pink' });
          t30.show(0.3, { delay: 0.2 });
          const hyp = g.line(T, R, { c: 'gold', w: 10 });
          hyp.draw(0.6, { delay: 1 });
          const n10 = g.label('10', [2.5, h / 2], { size: 52, c: 'gold', dir: 'ur', gap: 14 });
          n10.show(0.3, { delay: 1.2 });
          s.at('flip', -0.1);
          twin.show(0.1);
          f.to(-1, 1.6);
          s.at('sixty', 0);
          const low = [g.angle(T, R, D, { c: 'green', r: 62, fill: 0.55, label: '$60^\\circ$', lgap: 58, lab: { size: 42 } }), g.angle(D, [-5, 0], T, { c: 'green', r: 62, fill: 0.55, label: '$60^\\circ$', lgap: 58, lab: { size: 42 } })];
          s.group(low).draw(0.4, { gap: 0.25 });
          t30.hide(0.2, { delay: 0.5 });
          a.hide(0.2, { delay: 0.5 });
          const top = g.angle([-5, 0], T, R, { c: 'green', r: 104, fill: 0.55 });
          top.draw(0.4, { delay: 0.7 });
          s.tex('30^\\circ+30^\\circ=60^\\circ', [1020, 110], { size: 50, c: 'green' }).show(0.4, { delay: 0.8 });
          s.at('half', -0.1);
          const rest = [g.line(T, [-5, 0], { c: 'gold', w: 10 }), g.line([-5, 0], R, { c: 'gold', w: 10 })];
          s.group(rest).draw(0.6, { gap: 0.3 });
          const b1 = g.brace([-5, 0], [0, 0], { side: -1, c: 'dim', label: '5', off: 14, h: 16, lgap: 20, lab: { size: 44 } });
          const b2 = g.brace([0, 0], [5, 0], { side: -1, c: 'pink', label: '5', off: 14, h: 16, lgap: 20, lab: { size: 48 } });
          s.at('half', 1.7);
          s.group(b1, b2).draw(0.4, { gap: 0.2 });
          s.at('ans', -0.1);
          s.group(rest).dim(0.25);
          twin.dim(0.3);
          const short = g.line(D, R, { c: 'pink', w: 12 });
          short.draw(0.5);
          s.tex('\\pink{5}=\\tfrac12\\times\\gold{10}', [1020, 330], { size: 62 }).pop(0.5, { delay: 0.6 });
          short.pulse(0.8, { by: 1.7, delay: 1.2 });
          hyp.pulse(0.8, { by: 1.7, delay: 2 });
        },
      },
      {
        title: '弯路拉直',
        say: '回到河边。[flip]把河岸当成折痕，营地翻到对岸去。[same]不管在哪儿喝水，到营地和到它的影子，都一样远。[slide]那么总路程，就是从马棚拐个弯到影子的路。[line]什么时候最短？拉成一条直线的时候！[p]直线穿过河岸的那一点，就是答案。照一下镜子，弯路就变直了。',
        draw(s) {
          const g = s.plane({ x: [-0.7, 8.7], y: [-4.75, 4.95], box: [20, 12, 680, 624], axes: false });
          const x = s.num(5.4, { min: 1, max: 7, step: 0.1, label: '在哪里喝水', fmt: (v) => v.toFixed(1) });
          const f = s.num(1);
          const P = () => [x.v, 0];
          const B2 = () => [7, 4 * f.v];
          s.at(0);
          const water = g.rect(-0.7, -0.6, 9.4, 0.6, { c: 'blue', w: 0, fill: 0.25 });
          s.group(water, g.line([-0.7, 0], [8.7, 0], { c: 'blue', w: 7 })).show(0.3);
          const at = (p, dy) => { const q = g.P(p); return [q[0], q[1] + dy]; };
          const pa = g.line(A, P, { c: 'gold', w: 8 });
          const pb = g.line(P, B, { c: 'pink', w: 8 });
          s.group(pa, pb).show(0.4);
          s.group(s.icon('🛖', at(A, -36), { size: 66 }), s.icon('⛺', at(B, -32), { size: 66 }), g.dot(A, { r: 9 }), g.dot(B, { r: 9 })).show(0.4);
          const horse = g.dot(P, { c: 'ink', r: 14 });
          horse.show(0.3);
          s.at('flip', 0.8);
          const drop = g.line(B, B2, { c: 'dim', w: 3, dash: true });
          drop.show(0.2);
          const tent = s.icon('⛺', () => { const q = g.P(B2()); return [q[0], q[1] - 32 * f.v]; }, { size: 66 });
          tent.show(0.2, { o: 0.6 });
          const pd = g.line(P, B2, { c: 'pink', w: 8 });
          const dd = g.dot(B2, { c: 'pink', r: 11 });
          s.group(pd, dd).show(0.2);
          f.to(-1, 1.5);
          s.label('影子', [g.P([7, 0])[0] + 74, g.P([7, -4])[1] + 4], { size: 34, c: 'pink' }).show(0.4, { delay: 1.5 });
          s.at('same', 0);
          x.to(2.2, 1.6);
          x.to(6.3, 1.8, { delay: 1.7 });
          const s1 = g.label(() => dist(P(), B).toFixed(1), () => [(x.v + 7) / 2, 2], { size: 40, c: 'pink', bg: true });
          const s2 = g.label(() => dist(P(), B).toFixed(1), () => [(x.v + 7) / 2, -2], { size: 40, c: 'pink', bg: true });
          s.group(s1, s2).show(0.3);
          s.at('slide', -0.1);
          s.group(s1, s2).hide(0.3);
          pb.dim(0.25);
          const [x0, k, y0] = [738, 47, 300];
          const len = () => [dist(A, P()), dist(P(), B)];
          const bar = [s.rect(x0, y0, () => len()[0] * k, 44, { c: 'gold', w: 3, fill: 0.6 }), s.rect(() => x0 + len()[0] * k, y0, () => len()[1] * k, 44, { c: 'pink', w: 3, fill: 0.6 })];
          const all = s.label(() => `总路程 **${tot(x.v).toFixed(1)}**`, [980, 215], { size: 58 });
          s.group(bar, all).show(0.4);
          x.to(1.4, 1.5, { delay: 0.8 });
          x.to(5, 1.3, { delay: 2.4 });
          s.at('line', 0.4);
          x.to(3, 1.6);
          const best = tot(3);
          const mark = s.line([x0 + best * k, y0 - 22], [x0 + best * k, y0 + 90], { c: 'green', w: 5, dash: true });
          const mt = s.label('最短 8.5', [x0 + best * k, y0 + 120], { size: 42, c: 'green' });
          s.at('line', 2.1);
          s.group(mark, mt).show(0.3);
          const straight = g.line(A, [7, -4], { c: 'green', w: 5 });
          straight.draw(0.8);
          s.at('p', 0.2);
          horse.color('green', 0.3);
          horse.pulse(0.8, { by: 1.9 });
          x.to(5.6, 1.1, { delay: 1.6 });
          x.to(3, 1.1, { delay: 2.9 });
          s.wait(4.1);
          straight.signal(1, { c: 'ink' });
        },
      },
    ],
  };
};
