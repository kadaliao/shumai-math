// 命题、定理与证明
// 核心画面：64 格剪成四块，重拼成 65 格；把边线画细，中间藏着一条面积正好是 1 格的缝
export default ({ PI, TAU, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const at = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] + r * Math.sin(rad(d))];
  // 8×8 剪成两个三角形、两个梯形，重新拼成 13×5
  const pieces = [
    { v: [[0, 0], [8, 0], [8, 3]], turn: 0, by: [0, 0], c: 'gold' },
    { v: [[0, 0], [8, 3], [0, 3]], turn: 0, by: [5, 2], c: 'pink' },
    { v: [[0, 3], [5, 3], [3, 8], [0, 8]], turn: 90, by: [16, 0], c: 'blue' },
    { v: [[5, 3], [8, 3], [8, 8], [3, 8]], turn: 90, by: [8, -3], c: 'green' },
  ];
  /** 第 i 块在进度 u 时的变换：u=0 在正方形里，u=1 在长方形里 */
  const place = ({ v, turn, by }, u) => {
    const c = [0, 1].map((k) => v.reduce((t, p) => t + p[k], 0) / v.length);
    const w = rad(turn);
    const end = [c[0] * Math.cos(w) - c[1] * Math.sin(w) + by[0], c[0] * Math.sin(w) + c[1] * Math.cos(w) + by[1]];
    const now = [lerp(c[0], end[0], u), lerp(c[1], end[1], u)];
    const a = w * u;
    return (p) => {
      const [x, y] = [p[0] - c[0], p[1] - c[1]];
      return [now[0] + x * Math.cos(a) - y * Math.sin(a), now[1] + x * Math.sin(a) + y * Math.cos(a)];
    };
  };
  const board = (g, i, u, w, grid = 0.45) => {
    const P = pieces[i];
    return g.custom((ctx, { P: px, c }) => {
      const T = place(P, u.v);
      const path = () => { ctx.beginPath(); P.v.forEach((p, k) => ctx[k ? 'lineTo' : 'moveTo'](...px(T(p)))); ctx.closePath(); };
      ctx.save();
      path();
      ctx.fillStyle = c(P.c, 0.3);
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = c('ink', grid);
      ctx.lineWidth = 1.4;
      for (let k = 0; k <= 8; k++) for (const [a, b] of [[[k, 0], [k, 8]], [[0, k], [8, k]]]) {
        ctx.beginPath();
        ctx.moveTo(...px(T(a)));
        ctx.lineTo(...px(T(b)));
        ctx.stroke();
      }
      ctx.restore();
      path();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = c(P.c);
      ctx.lineWidth = w.v;
      ctx.stroke();
    });
  };
  // 圆上取 n 个点两两相连，求出每一块的形状
  const spots = [96, 158, 214, 291, 338, 32, 64];
  const chop = (n) => {
    let R = [range(120).map((i) => at([0, 0], 1, i * 3))];
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) {
      const [a, b] = [at([0, 0], 1, spots[i]), at([0, 0], 1, spots[j])];
      const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
      R = R.flatMap((poly) => {
        const out = [[], []];
        poly.forEach((p, k) => {
          const q = poly[(k + 1) % poly.length];
          const [s, t] = [side(p), side(q)];
          if (s >= -1e-9) out[0].push(p);
          if (s <= 1e-9) out[1].push(p);
          if ((s > 1e-9 && t < -1e-9) || (s < -1e-9 && t > 1e-9)) {
            const m = [lerp(p[0], q[0], s / (s - t)), lerp(p[1], q[1], s / (s - t))];
            out[0].push(m);
            out[1].push(m);
          }
        });
        const area = (o) => Math.abs(o.reduce((t, p, k) => t + p[0] * o[(k + 1) % o.length][1] - p[1] * o[(k + 1) % o.length][0], 0)) / 2;
        return out.filter((o) => o.length > 2 && area(o) > 1e-5);
      });
    }
    const cen = (o) => o.reduce((t, p) => t + p[1], 0) / o.length;
    return R.sort((p, q) => cen(q) - cen(p));
  };
  const cut = range(0, 8).map((n) => (n < 2 ? [] : chop(n)));
  const HUE = ['gold', 'blue', 'pink', 'green', 'violet', 'orange', 'lime'];
  /** 画出 n 个点切成的块，lit 是已经数到第几块 */
  const disc = (s, C, R, n, lit) => s.custom((ctx, { c }) => {
    const k = Math.round(n.v);
    const xy = (p) => [C[0] + R * p[0], C[1] - R * p[1]];
    (cut[k] || []).forEach((poly, i) => {
      const on = clamp(lit.v - i);
      ctx.beginPath();
      poly.forEach((p, m) => ctx[m ? 'lineTo' : 'moveTo'](...xy(p)));
      ctx.closePath();
      ctx.fillStyle = c(HUE[i % 7], 0.5 * on);
      ctx.fill();
    });
    ctx.lineWidth = 3;
    ctx.strokeStyle = c('ink', 0.85);
    ctx.beginPath();
    for (let i = 0; i < k; i++) for (let j = 0; j < i; j++) {
      ctx.moveTo(...xy(at([0, 0], 1, spots[i])));
      ctx.lineTo(...xy(at([0, 0], 1, spots[j])));
    }
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.strokeStyle = c('dim');
    ctx.beginPath();
    ctx.arc(...C, R, 0, TAU);
    ctx.stroke();
    for (let i = 0; i < k; i++) {
      ctx.fillStyle = c('ink');
      ctx.beginPath();
      ctx.arc(...xy(at([0, 0], 1, spots[i])), 11, 0, TAU);
      ctx.fill();
    }
  });

  return {
    scenes: [
      {
        title: '多出来一格',
        say: '一张方格纸，8 乘 8，[n64]一共 64 格。[cut]剪成四块，[move]换个拼法，正好拼成一个长方形。[n65]长 13，宽 5，[q]一共 65 格！一格没添，怎么凭空多出来一格？',
        draw(s) {
          const g = s.plane({ x: [-0.6, 13.6], y: [-1.1, 8.3], box: [36, 14, 950, 620], axes: false });
          const u = range(4).map(() => s.num(0));
          const w = s.num(0);
          const ps = range(4).map((i) => board(g, i, u[i], w));
          const sq = g.rect(0, 0, 8, 8, { c: 'ink', w: 6 });
          s.at(0).group(ps).show(0.4);
          sq.draw(0.8);
          s.at('n64', -0.2);
          const t1 = s.tex('8\\times8=64', [1110, 100], { size: 54 });
          t1.show(0.4);
          s.at('cut');
          sq.hide(0.4);
          w.to(9, 0.5);
          s.group(ps).pulse(0.5, { by: 1 });
          s.at('move', 0.1);
          s.stagger([3, 2, 1, 0], 0.35, (i) => u[i].to(1, 1.3));
          s.at('n65', 0.1);
          s.group(g.brace([0, 0], [13, 0], { side: -1, c: 'dim', label: '13', off: 12, h: 16, lgap: 22, lab: { size: 40 } }), g.brace([13, 0], [13, 5], { side: -1, c: 'dim', label: '5', off: 12, h: 16, lgap: 20, lab: { size: 40 } })).draw(0.5, { gap: 0.4 });
          s.at('q', -0.2);
          const t2 = s.tex('13\\times5=65', [1110, 200], { size: 54, c: 'pink' });
          t2.pop();
          t2.pulse(0.8, { by: 1.2, delay: 0.8 });
          s.wait(1.6).group(t1, t2).pulse(0.8, { by: 1.15, gap: 0.5 });
        },
        ask: { q: '多出来的那一格，是从哪儿来的？', options: ['重新拼过，面积本来就会变', '拼缝里藏着一条看不出来的空隙', '四块里有一块被拉长了'], answer: 1, why: '剪下来再拼，面积不会变，所以一定有地方没有盖住，只是眼睛没看出来。' },
      },
      {
        title: '藏起来的缝',
        say: '把边线[thin]画细一点，凑近了看。[gap]沿着斜边，藏着一条细长的缝！三角形的斜边，[s1]走 8 格升 3 格；梯形的斜边，[s2]走 5 格升 2 格，坡度根本不一样。[one]这条缝的面积，正好是 1 格。看着拼得上，不算数。',
        draw(s) {
          const g = s.plane({ x: [-0.4, 13.4], y: [-1.6, 5.6], box: [40, 14, 1200, 620], axes: false });
          const u = s.num(1);
          const w = s.num(9);
          const gap = g.poly([[0, 0], [8, 3], [13, 5], [5, 2]], { c: 'red', w: 0, fill: 0.95 });
          s.group(range(4).map((i) => board(g, i, u, w, 0.3))).show(0.01);
          s.at('thin', -0.1);
          w.to(1.2, 1);
          const mid = g.P([6.5, 2.5]);
          s.at('thin', 0.7).cam(mid[0], mid[1], 2.3, 1.6);
          s.at('gap', 0.1);
          gap.show(0.3);
          gap.fill(0.45, 0.35, { delay: 0.5 });
          gap.fill(0.95, 0.35, { delay: 0.9 });
          s.at('gap', 1.7).cam(640, 360, 1, 1.2);
          const step = (O, a, b, c, t) => {
            const X = [O[0] + a, O[1]];
            const Y = [O[0] + a, O[1] + b];
            return s.group(g.path([O, X, Y], { c, w: 6 }), g.label(`${a}`, [O[0] + a / 2, O[1]], { size: 44, c, dir: 'down', gap: t }), g.label(`${b}`, [O[0] + a, O[1] + b / 2], { size: 44, c, dir: 'right', gap: 12 }), g.line(O, Y, { c, w: 6 }));
          };
          s.at('s1', -0.1);
          step([0, 0], 8, 3, 'gold', 12).draw(0.7);
          s.at('s2', -0.1);
          step([8, 3], 5, 2, 'blue', 12).draw(0.7);
          const cmp = s.tex('\\gold{\\tfrac38}=0.375\\qquad\\blue{\\tfrac25}=0.4', [985, 580], { size: 46 });
          cmp.show(0.4, { delay: 1 });
          s.at('one', 0.1);
          gap.fill(0.45, 0.3);
          gap.fill(1, 0.4, { delay: 0.35 });
          const eq = g.label('缝的面积 $=1$ 格', [2.4, 4.1], { size: 46, c: 'red', bg: true });
          eq.pop(0.5, { delay: 0.3 });
          gap.fill(0.4, 0.4, { delay: 1.6 });
          gap.fill(1, 0.4, { delay: 2.1 });
        },
      },
      {
        title: '前面几次全对',
        say: '眼睛靠不住，那多试几次总行吧？在圆上[p2]点 2 个点，连起来，切成 2 块。[p3]3 个点，4 块；[p4]4 个点，8 块；[p5]5 个点，16 块。每次都翻一倍！[six]那么 6 个点，最多切成几块？',
        draw(s) {
          const n = s.num(0);
          const lit = s.num(0);
          s.at(0.1);
          disc(s, [360, 325], 270, n, lit).show(0.5);
          const row = (k, i, v, c = 'ink') => s.group(s.label(`${k} 个点`, [770, 95 + i * 98], { size: 44, dir: 'right', gap: 0, c: 'dim' }), s.label(`**${v}** 块`, [990, 95 + i * 98], { size: 50, dir: 'right', gap: 0, c }));
          [[2, 'p2'], [3, 'p3'], [4, 'p4'], [5, 'p5']].forEach(([k, m], i) => {
            const d = k === 5 ? 1.5 : 0.9;
            s.at(m, 0.05);
            lit.set(0);
            n.set(k);
            lit.to(cut[k].length, d, { delay: 0.25, ease: 'lin' });
            row(k, i, cut[k].length).show(0.4, { delay: d * 0.8 });
          });
          s.at('six');
          lit.set(0);
          n.set(6);
          row(6, 4, '？', 'pink').pop(0.5, { delay: 0.4 });
        },
        ask: { q: '6 个点两两相连，最多切成多少块？', options: ['32 块', '31 块'], answer: 1, why: '不是 32！“每次翻一倍”碰巧对了四次，第五次就露馅了。我们一块一块数给你看。' },
      },
      {
        title: '一个反例就够',
        say: '一块一块数：[c]只有 31 块！前面全对，到这里翻了车。[ex]一个反例，就能推翻一句话；可是例子再多，也证明不了一句话。[inf]因为你永远不知道，下一个会不会翻车。',
        draw(s) {
          const n = s.num(6, { min: 2, max: 7, step: 1, label: '点的个数', fmt: (v) => `${Math.round(v)}` });
          const p = s.num(0);
          const lit = { get v() { return p.v * cut[Math.round(n.v)].length; } };
          s.at(0);
          disc(s, [360, 325], 270, n, lit).show(0.3);
          s.at(0.4);
          p.to(1, Math.max(2.2, s.span('start', 'c') + 0.3), { ease: 'lin' });
          const now = s.label(() => `**${Math.round(lit.v)}** 块`, [1000, 190], { size: 96, c: 'gold' });
          now.show(0.3);
          const guess = s.label(() => `翻倍的话：${2 ** (Math.round(n.v) - 1)} 块`, [1000, 330], { size: 46, c: 'dim' });
          s.at('c', 0.6);
          guess.show(0.4);
          now.pulse(0.9, { by: 1.25 });
          const tag = s.group(s.label(() => (Math.round(n.v) < 6 ? '' : '反例！'), [1000, 450], { size: 64, c: 'red' }), s.label(() => (Math.round(n.v) < 6 ? '碰巧对了' : ''), [1000, 450], { size: 64, c: 'green' }));
          s.at('ex');
          tag.pop();
          tag.pulse(0.9, { by: 1.2, delay: 0.7 });
          s.at('inf', 0.1);
          p.to(0, 0.3);
          n.to(7, 0, { delay: 0.35 });
          p.to(1, 2, { delay: 0.4, ease: 'lin' });
        },
      },
      {
        title: '每一步都有凭据',
        say: '所以要证明：从公认的事实出发，每一步都说得出凭什么。[v1]角 1 加角 2，是平角；[v2]角 3 加角 2，也是平角；[v3]所以角 1 一定等于角 3。这叫对顶角相等，[any]不管两条线怎么摆。[rev]不过，话倒过来说就不一定对：[no]相等的角，不一定是对顶角。',
        draw(s) {
          const g = s.plane({ x: [-3.6, 3.6], y: [-3, 3], box: [20, 20, 740, 612], axes: false });
          const th = s.num(52, { min: 30, max: 130, step: 1, label: '两条线的夹角', fmt: (v) => `${Math.round(v)}°` });
          const O = [0, 0];
          const l1 = g.line([-3.5, 0], [3.5, 0], { c: 'ink', w: 6 });
          const l2 = g.line(() => at(O, -3.1, th.v), () => at(O, 3.1, th.v), { c: 'ink', w: 6 });
          s.at(0).group(l1, l2).draw(0.8, { gap: 0.3 });
          const mk = (a, b, c, t, r) => g.angle(() => at(O, 1, a()), O, () => at(O, 1, b()), { c, r, fill: 0.55, label: `$${t}$`, lgap: 38, lab: { size: 46 } });
          const a1 = mk(() => 0, () => th.v, 'gold', 1, 92);
          const a2 = mk(() => th.v, () => 180, 'blue', 2, 76);
          const a3 = mk(() => 180, () => 180 + th.v, 'gold', 3, 92);
          s.at(1.2).group(a1, a2, a3).draw(0.4, { gap: 0.35 });
          const rows = [
            ['\\gold{\\angle1}+\\blue{\\angle2}=180^\\circ', '平角'],
            ['\\gold{\\angle3}+\\blue{\\angle2}=180^\\circ', '平角'],
            ['\\gold{\\angle1}=\\gold{\\angle3}', '减去同一个角'],
          ].map(([t, why], i) => s.group(s.tex(t, [780, 130 + i * 118], { size: 48, dir: 'right', gap: 0 }), s.label(`（${why}）`, [780, 184 + i * 118], { size: 32, c: 'dim', dir: 'right', gap: 0 })));
          s.at('v1', -0.1);
          rows[0].show(0.4);
          s.group(a1, a2).pulse(0.8, { by: 2 });
          s.at('v2', -0.1);
          rows[1].show(0.4);
          s.group(a3, a2).pulse(0.8, { by: 2 });
          s.at('v3', -0.1);
          rows[2].show(0.4);
          s.group(a1, a3).pulse(0.8, { by: 2, delay: 0.2 });
          s.at('any', -0.2);
          s.group(rows).hide(0.3);
          s.tex(() => `\\gold{\\angle1}=\\gold{\\angle3}=${Math.round(th.v)}^\\circ`, [1000, 110], { size: 54 }).show(0.4, { delay: 0.2 });
          th.to(118, 1);
          th.to(52, 1, { delay: 1.1 });
          s.at('rev', 0.3);
          const back = s.group(s.label('对顶角 → 相等', [1000, 210], { size: 40, c: 'green' }), s.label('相等 → 对顶角？', [1000, 270], { size: 40, c: 'pink' }));
          back.show(0.4, { gap: 0.6 });
          s.at('no', -0.2);
          const [ox, oy] = g.P(O);
          const copy = g.angle([1, 0], O, () => at(O, 1, th.v), { c: 'pink', r: 92, fill: 0.55 });
          const arms = [g.line(O, [2, 0], { c: 'pink', w: 6 }), g.line(O, () => at(O, 2, th.v), { c: 'pink', w: 6 })];
          const go = [960 - ox, 540 - oy];
          s.group(copy, arms).show(0.2);
          copy.move(go, 1.2);
          s.group(arms).move([go[0] / g.u, -go[1] / g.uy], 1.2);
          s.label('一样大，却不是对顶角', [1000, 592], { size: 38, c: 'pink' }).show(0.4, { delay: 1.2 });
          a1.pulse(0.8, { by: 2, delay: 1.5 });
          copy.pulse(0.8, { by: 2, delay: 1.9 });
        },
      },
      {
        title: '走到撞墙',
        say: '还有一招，叫反证法。要证明三角形里至少有一个角不超过 60 度，[as]先假装它不对：三个角全都大于 60 度。[g1]顺着假话往下走，放进一个，[g2]再放一个，[crash]第三个，撞墙了！三角形只有 180 度，根本装不下。[so]所以假话站不住。[fin]眼睛会骗人，例子会漏网，推理不会。',
        draw(s) {
          const g = s.plane({ x: [-6.2, 6.2], y: [-1.6, 4.8], box: [40, 14, 1200, 620], axes: false });
          const a = s.num(65, { min: 53, max: 67, step: 1, label: '三个角都是', fmt: (v) => `${Math.round(v)}°` });
          const O = [0, 0];
          const R = 3.5;
          const wall = g.rect(-6.2, -0.42, 12.4, 0.42, { c: 'dim', w: 0, fill: 0.35 });
          const top = g.line([-6.2, 0], [6.2, 0], { c: 'ink', w: 7 });
          s.at(0).group(wall, top).show(0.4);
          const half = g.arc(O, R + 0.5, 0, PI, { c: 'dim', w: 4, dash: true });
          const top180 = g.tex('180^\\circ', [0, R + 0.5], { size: 50, dir: 'up', gap: 10 });
          // 先看一个会变形的三角形：不超过 60 度的角亮起来
          const ax = s.num(-1.6);
          const T = [() => [-2.6, 0.5], () => [2.6, 0.5], () => [ax.v, 3.6]];
          const size = (i) => {
            const [o, p, q] = [T[i](), T[(i + 1) % 3](), T[(i + 2) % 3]()];
            const [u, v] = [[p[0] - o[0], p[1] - o[1]], [q[0] - o[0], q[1] - o[1]]];
            return (Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180) / PI;
          };
          const tri = g.poly(() => T.map((f) => f()), { c: 'dim', w: 6 });
          const near = (i, k) => () => { const o = T[i](); const m = [ax.v / 3, 4.6 / 3]; return [lerp(o[0], m[0], k), lerp(o[1], m[1], k)]; };
          const tags = range(3).map((i) => g.tex(() => (size(i) <= 60.5 ? `\\green{${Math.round(size(i))}^\\circ}` : `${Math.round(size(i))}^\\circ`), near(i, i === 2 ? 0.52 : 0.36), { size: 46 }));
          s.at(0.4);
          tri.draw(0.7);
          s.group(tags).show(0.4, { delay: 0.5 });
          ax.to(1.9, Math.max(2, s.span('start', 'as') - 1.6), { delay: 0.9 });
          s.at('as', -0.1);
          s.group(tri, tags).hide(0.3);
          half.draw(0.8);
          top180.show(0.4, { delay: 0.4 });
          const cs = ['gold', 'blue', 'pink'];
          const p = range(3).map(() => s.num(0)); // 0 在上方，1 落到位
          const wedge = (i) => {
            const c = () => [0, (1 - p[i].v) * 1.4];
            const from = () => rad(a.v * i);
            return g.sector(c, R, from, () => from() + rad(a.v), { c: cs[i], fill: 0.45, w: 4 });
          };
          const ws = range(3).map(wedge);
          const ls = range(3).map((i) => g.tex(() => `${Math.round(a.v)}^\\circ`, () => { const q = at([0, (1 - p[i].v) * 1.4], 2.2, a.v * (i + 0.5)); return q; }, { size: 48 }));
          const sum = s.tex(() => `3\\times${Math.round(a.v)}^\\circ=${3 * Math.round(a.v)}^\\circ`, [1060, 90], { size: 50 });
          s.at('as', 0.5);
          sum.show(0.4);
          const put = (i, d = 0.7) => { s.group(ws[i], ls[i]).show(0.25); p[i].to(1, d, { ease: 'in' }); };
          s.at('g1', 0.4);
          put(0);
          s.at('g2', -0.2);
          put(1);
          s.at('crash', -0.1);
          put(2, 0.6);
          // 伸进墙里的那一截
          const over = g.sector(O, () => (a.v > 60 ? R : 0.001), PI, () => rad(Math.max(180, 3 * a.v)), { c: 'red', fill: 0.85, w: 5 });
          s.at('crash', 0.5);
          over.show(0.15);
          over.pulse(0.7, { by: 2.4 });
          top.color('red', 0.3);
          top.pulse(0.7, { by: 1.8 });
          const word = s.label(() => (a.v > 60 ? '装不下！' : a.v < 60 ? '还有空' : '刚刚好'), [1060, 180], { size: 54, c: 'red' });
          word.pop(0.5, { delay: 0.3 });
          s.at('so', 0.1);
          a.to(60, 1.1);
          top.color('ink', 0.5, { delay: 0.8 });
          a.to(65, 0.8, { delay: 1.6 });
          s.at('fin', 0.3);
          s.group(ws).pulse(0.7, { by: 1.8, gap: 0.6 });
          over.pulse(0.8, { by: 2.2, delay: 2 });
          word.pulse(0.8, { by: 1.2, delay: 2 });
        },
      },
    ],
  };
};
