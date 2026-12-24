// 三角形的边与角
// 核心画面：绕多边形走一圈，把多边形缩成一个点，所有转弯的角正好围成一圈
export default ({ PI, TAU, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const deg = (r) => (r * 180) / PI;
  const at = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] + r * Math.sin(rad(d))];
  // 由每条边的方向和前几条边的长度造一个能合拢的多边形，中心移到原点
  const ring = (dirs, lens) => {
    const V = [[0, 0]];
    lens.forEach((l, i) => V.push(at(V[i], l, dirs[i])));
    const n = dirs.length;
    const [x, y] = V[n - 2];
    const [a, b] = [rad(dirs[n - 2]), rad(dirs[n - 1])];
    const l = (-x * Math.sin(b) + y * Math.cos(b)) / Math.sin(b - a);
    V.push(at([x, y], l, dirs[n - 2]));
    const c = [0, 1].map((k) => (Math.min(...V.map((p) => p[k])) + Math.max(...V.map((p) => p[k]))) / 2);
    return V.map((p) => [p[0] - c[0], p[1] - c[1]]);
  };
  const five = { turns: [75, 80, 60, 90, 55], dirs: [0, 80, 140, 230, 285], cs: ['gold', 'blue', 'pink', 'green', 'violet'] };
  five.V = ring(five.dirs, [4.2, 3.1, 3.2]);
  const eight = { turns: [45, 40, 55, 35, 60, 45, 30, 50], dirs: [0, 40, 95, 130, 190, 235, 265, 315], cs: ['gold', 'blue', 'pink', 'green', 'violet', 'orange', 'lime', 'red'] };
  eight.V = ring(eight.dirs, [2.1, 1.9, 1.7, 1.9, 2.1, 1.6]);
  // 小车：俯视图，w 的整数部分是第几条边，后三成时间用来原地转弯
  const car = (g, P, w) => g.custom((ctx, { P: to, c }) => {
    const n = P.V.length;
    const k = Math.min(Math.floor(w.v + 1e-9), n);
    const f = w.v - k;
    const i = k % n;
    const go = clamp(f / 0.68);
    const A = P.V[i];
    const B = P.V[(i + 1) % n];
    const q = to([lerp(A[0], B[0], go), lerp(A[1], B[1], go)]);
    const h = P.dirs[i] + clamp((f - 0.7) / 0.28) * P.turns[(i + 1) % n];
    ctx.translate(...q);
    ctx.rotate(-rad(h));
    ctx.fillStyle = c('ink');
    ctx.beginPath();
    ctx.roundRect(-30, -17, 54, 34, 10);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(26, -13);
    ctx.lineTo(48, 0);
    ctx.lineTo(26, 13);
    ctx.fill();
    ctx.fillStyle = '#0b1030';
    ctx.fillRect(4, -11, 9, 22);
    ctx.fillRect(-20, -10, 6, 20);
  });

  return {
    scenes: [
      {
        title: '撕下三个角',
        say: '一张三角形纸片，[tear]把三个角撕下来，[join]顶点挨着顶点拼好。看，[flat]正好拼成一条直边，180 度！小学就是这样相信的。可是，[q]要是差了 0.1 度，你看得出来吗？三角形那么多，又撕得完吗？',
        draw(s) {
          const g = s.plane({ x: [0, 12], y: [0, 6.2], box: [60, 20, 1160, 600], axes: false });
          const [A, B, C] = [[2.1, 5.3], [0.4, 1.2], [5.4, 1.2]];
          const be = deg(Math.atan2(4.1, 1.7));
          const ga = deg(Math.atan2(4.1, 3.3));
          const al = 180 - be - ga;
          const R = 1.42;
          const wave = (r0, a, b, seed) => range(25).map((i) => [R * (1 + 0.05 * Math.sin(i * 1.9 + seed) + 0.04 * Math.sin(i * 0.8 + seed * 2)) * r0, lerp(a, b, i / 24)]);
          // 顶点、起始方向、张角、拼好后的起始方向
          const T = [8.9, 1.5];
          const parts = [
            { V: B, from: 0, size: be, to: 180 - be, c: 'gold', out: [-0.35, -0.3] },
            { V: C, from: 180 - ga, size: ga, to: 0, c: 'blue', out: [0.35, -0.3] },
            { V: A, from: 180 + be, size: al, to: ga - 360 + 360, c: 'pink', out: [0, 0.35] },
          ];
          const rest = g.poly(parts.flatMap(({ V, from, size }, k) => {
            const w = wave(1, from, from + size, k + 1).map(([r, d]) => at(V, r, d));
            return k === 0 ? w.reverse() : w.reverse();
          }), { c: 'dim', fill: 0.12, w: 2.5 });
          const pieces = parts.map((p, k) => {
            const t = s.num(0); // 0 在原处，1 撕开，2 拼好
            const pos = () => {
              const u = clamp(t.v);
              const v = clamp(t.v - 1);
              const X = [p.V[0] + p.out[0] * u, p.V[1] + p.out[1] * u];
              const turn = p.to - p.from;
              const spin = (((turn + 180) % 360) + 360) % 360 - 180;
              return { X: [lerp(X[0], T[0], v), lerp(X[1], T[1], v) + Math.sin(PI * v) * 0.8], a: p.from + spin * v };
            };
            const poly = g.poly(() => {
              const { X, a } = pos();
              return [X, ...wave(1, a, a + p.size, k + 1).map(([r, d]) => at(X, r, d))];
            }, { c: p.c, fill: 0.5, w: 4 });
            return { t, poly };
          });
          s.at(0).group(rest, pieces.map((p) => p.poly)).show(0.5);
          s.at('tear');
          s.stagger(pieces, 0.3, (p) => p.t.to(1, 0.4));
          s.at('join', -0.1);
          s.stagger(pieces, 0.5, (p) => p.t.to(2, 1.1));
          s.at('flat', 0.3);
          const edge = g.line([6.6, 1.5], [11.2, 1.5], { c: 'ink', w: 5 });
          edge.draw(0.7);
          const lab = g.label('$180^\\circ$', [8.9, 3.6], { size: 72 });
          lab.pop();
          s.at('q', 0.2);
          edge.color('red', 0.3);
          edge.pulse(0.9, { by: 1.8 });
          const l2 = lab.set('$179.9^\\circ$？', 0.4, { c: 'red' });
          l2.pulse(0.9, { by: 1.15, delay: 0.8 });
          s.group(pieces.map((p) => p.poly)).pulse(0.7, { by: 1.6, delay: 2.4, gap: 0.3 });
        },
      },
      {
        title: '不许撕',
        say: '要让所有三角形都服气，得靠推理。[same]目标没变，还是把三个角搬到一起，只是不许撕。[aux]过顶点 A，画一条和底边平行的线。[l]左边这个角，和 B 是内错角，一样大；[r]右边这个角，和 C 是内错角，也一样大。[sum]三个角在直线上，正好拼成一个平角。',
        draw(s) {
          const g = s.plane({ x: [-1.6, 8.6], y: [-0.7, 4.9], box: [60, 30, 1160, 600], axes: false });
          const [A, B, C] = [[2.4, 4], [0, 0], [6.6, 0]];
          const T = g.poly([A, B, C], { c: 'ink', w: 6, fill: 0.06 });
          s.at(0);
          T.draw(0.8);
          const R = 92;
          const mk = (a, o, b, c) => g.angle(a, o, b, { c, r: R, fill: 0.5 });
          const [aA, aB, aC] = [mk(B, A, C, 'pink'), mk(A, B, C, 'gold'), mk(A, C, B, 'blue')];
          s.at(0.8).group(aB, aC, aA).draw(0.4, { gap: 0.2 });
          s.group(g.label('$A$', A, { dir: 'up', size: 46, gap: 26 }), g.label('$B$', B, { dir: 'dl', size: 46, gap: 6 }), g.label('$C$', C, { dir: 'dr', size: 46, gap: 6 })).show(0.4);
          s.at('same');
          s.group(aB, aC).pulse(0.8, { by: 1.9, gap: 0.3 });
          s.wait(0.9).group(aA).pulse(0.9, { by: 2 });
          s.at('aux', 0.3);
          const aux = g.line([-1.6, 4], [8.6, 4], { c: 'green', w: 6 });
          aux.draw(1.3);
          aux.signal(1, { c: 'ink', delay: 1.3 });
          const mid = (X, Y) => { const [m, n] = [g.P(X), g.P(Y)]; return [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2]; };
          s.at('l');
          const u = mk(A, B, C, 'gold');
          u.show(0.1);
          u.turn(PI, 1.6, { about: mid(A, B) });
          s.at('r');
          const v = mk(A, C, B, 'blue');
          v.show(0.1);
          v.turn(-PI, 1.6, { about: mid(A, C) });
          s.at('sum');
          s.group(u, aA, v).pulse(0.7, { by: 2, gap: 0.35 });
          const f = s.tex('\\gold{\\angle B}+\\pink{\\angle A}+\\blue{\\angle C}=180^\\circ', [985, 212], { size: 50 });
          f.write(1);
        },
      },
      {
        title: '总量是定的',
        say: '[drag]现在随便拖动顶点。三个角你多我少，争来争去，[c]总量永远是 180 度。[ext]再把底边延长出去，外面这个角叫外角。它和里面的 C 拼成平角，[ab]所以外角正好等于 A 加 B。',
        draw(s) {
          const g = s.plane({ x: [-0.8, 9.8], y: [-0.3, 3.9], box: [80, 20, 1120, 470], axes: false });
          const x = s.num(2.4, { min: 1.8, max: 5.4, step: 0.05, label: '顶点的位置', fmt: (v) => v.toFixed(1) });
          const A = () => [x.v, 3.2];
          const [B, C] = [[0, 0], [7, 0]];
          const b = () => Math.round(deg(Math.atan2(3.2, x.v)));
          const c = () => Math.round(deg(Math.atan2(3.2, 7 - x.v)));
          const a = () => 180 - b() - c();
          s.at(0);
          const T = g.poly(() => [A(), B, C], { c: 'ink', w: 6, fill: 0.06 });
          T.show(0.4);
          const mk = (p, o, q, col, lab) => g.angle(p, o, q, { c: col, r: 62, fill: 0.55, label: lab, lgap: 52, lab: { size: 40 } });
          const aa = mk(B, A, C, 'pink', () => `$${a()}^\\circ$`);
          const ab = mk(A, B, C, 'gold', () => `$${b()}^\\circ$`);
          const ac = mk(A, C, B, 'blue', () => `$${c()}^\\circ$`);
          s.group(aa, ab, ac).show(0.4);
          // 下面一根总长 180 的条
          const X0 = 280;
          const k = 4;
          const seg = (from, len, col) => s.rect(() => X0 + from() * k, 515, () => len() * k, 62, { c: col, fill: 0.5, w: 3, glow: 0 });
          const bars = [seg(() => 0, a, 'pink'), seg(a, b, 'gold'), seg(() => a() + b(), c, 'blue')];
          const nums = [[() => a() / 2, a], [() => a() + b() / 2, b], [() => a() + b() + c() / 2, c]].map(([m, v]) => s.tex(() => `${v()}^\\circ`, () => [X0 + m() * k, 546], { size: 36 }));
          s.at(0.6).group(bars, nums).show(0.4);
          const tot = s.tex('=180^\\circ', [X0 + 180 * k + 20, 546], { size: 44, dir: 'right', gap: 0 });
          tot.show(0.4);
          s.at('drag', 0.3);
          x.to(5.4, 1.8);
          s.wait(1.8);
          x.to(1.8, 2.4);
          s.wait(2.4);
          x.to(3.2, 1.6);
          s.at('c', 0.3);
          tot.pulse(0.9, { by: 1.35 });
          s.group(bars).pulse(0.8, { by: 1.8 });
          s.at('ext', 0.2);
          const more = g.line(C, [9.8, 0], { c: 'green', w: 6 });
          more.draw(0.7);
          const out = g.angle([9.8, 0], C, A, { c: 'green', r: 82, fill: 0.4, label: () => `$${a() + b()}^\\circ$`, lgap: 48, lab: { size: 44 } });
          out.draw(0.6, { delay: 0.7 });
          s.group(ac, out).pulse(0.8, { by: 1.8, delay: 2.4, gap: 0.2 });
          s.at('ab');
          s.line([X0 + 2, 500], () => [X0 + (a() + b()) * k - 2, 500], { c: 'green', w: 9 }).draw(0.8);
          s.group(aa, ab).pulse(0.8, { by: 1.9 });
          out.pulse(0.9, { by: 1.9, delay: 0.9 });
        },
      },
      {
        title: '够不着',
        say: '边也有规矩。[st]三根小棒，长 3、4、8。[try]短的两根一起往下倒，倒到底也碰不着：3 加 4，还不到 8。[ok]把 8 换成 6，它们就握上手了。[rule]所以，任意两边之和，要大于第三边。',
        draw(s) {
          const L = s.num(8, { min: 1.5, max: 8, step: 0.1, label: '底边', fmt: (v) => v.toFixed(1) });
          const u = 100;
          const y0 = 510;
          const l = () => 640 - (L.v * u) / 2;
          const r = () => 640 + (L.v * u) / 2;
          const drop = s.num(0); // 0 立着，1 倒到底或碰上
          const meet = () => {
            const c = L.v;
            if (c >= 7) return [0, 180];
            const p = Math.acos(clamp((9 + c * c - 16) / (6 * c), -1, 1));
            const q = Math.acos(clamp((16 + c * c - 9) / (8 * c), -1, 1));
            return [deg(p), 180 - deg(q)];
          };
          const tip = (i) => {
            const m = meet()[i];
            const d = lerp(i ? 76 : 104, m, drop.v);
            const len = (i ? 4 : 3) * u;
            return [(i ? r() : l()) + len * Math.cos(rad(d)), y0 - len * Math.sin(rad(d)) - (L.v >= 7 ? 9 * drop.v : 0)];
          };
          const base = s.line(() => [l(), y0], () => [r(), y0], { c: 'blue', w: 11 });
          const s3 = s.line(() => [l(), y0], () => tip(0), { c: 'gold', w: 11 });
          const s4 = s.line(() => [r(), y0], () => tip(1), { c: 'pink', w: 11 });
          const lb = s.label(() => String(+L.v.toFixed(1)), () => [640, y0 + 14], { c: 'blue', size: 52, dir: 'down', gap: 10 });
          // 字放在小棒外侧，离开 38 像素
          const mid = (A, B, side) => () => {
            const [p, q] = [A(), B()];
            const n = Math.hypot(q[0] - p[0], q[1] - p[1]);
            return [(p[0] + q[0]) / 2 + (side * 38 * (q[1] - p[1])) / n, (p[1] + q[1]) / 2 - (side * 38 * (q[0] - p[0])) / n];
          };
          const l3 = s.label('3', mid(() => [l(), y0], () => tip(0), 1), { c: 'gold', size: 52, gap: 0 });
          const l4 = s.label('4', mid(() => [r(), y0], () => tip(1), -1), { c: 'pink', size: 52, gap: 0 });
          s.at(0.1);
          base.draw(0.7);
          lb.show(0.4);
          s.at('st').group(s3, s4).draw(0.6, { gap: 0.4 });
          s.group(l3, l4).show(0.4, { gap: 0.4 });
          s.at('try', 0.2);
          drop.to(1, 1.8, { ease: 'in' });
          s.wait(1.9);
          const gap = s.rect(() => tip(0)[0], y0 - 62, () => Math.max(0, tip(1)[0] - tip(0)[0]), 74, { c: 'red', fill: 0.5, w: 0 });
          gap.show(0.3);
          gap.fill(0.8, 0.3, { delay: 0.3 });
          gap.fill(0.5, 0.4, { delay: 0.7 });
          const say = s.label(() => (L.v >= 7 ? '$\\gold{3}+\\pink{4}' + (L.v > 7.04 ? '<' : '=') + '\\blue{' + +L.v.toFixed(1) + '}$　围不成' : '$\\gold{3}+\\pink{4}>\\blue{' + +L.v.toFixed(1) + '}$'), [640, 130], { size: 60 });
          say.show(0.4, { delay: 0.3 });
          s.at('ok');
          L.to(6, 1.3);
          s.wait(1.3);
          const hand = s.dot(() => (L.v < 7 ? tip(0) : [-200, 0]), { c: 'green', r: 15 });
          hand.pop();
          hand.pulse(0.8, { by: 1.8, delay: 0.3 });
          s.at('rule', 0.4);
          say.pulse(0.9, { by: 1.12 });
          L.to(3, 1.5);
          s.wait(1.6);
          L.to(6, 1.3);
        },
      },
      {
        title: '绕着操场转',
        say: '三角形说完了，边数更多呢？一座五边形的操场，[go]小车沿着边开。每到一个路口，就转一个弯，[v1]转过的这个角，正是外角。一直开到出发的地方，[last]再转最后一个弯，车头又朝着原来的方向。这一圈，一共转了多少度？',
        draw(s) {
          const g = s.plane({ x: [-5.4, 5.4], y: [-3.35, 3.3], box: [60, 20, 1160, 615], axes: false });
          s.at(0);
          g.poly(five.V, { c: 'dim', w: 7, fill: 0.06 }).draw(1);
          const w = s.num(0);
          const wedge = (i) => {
            const V = five.V[i];
            const d1 = five.dirs[i];
            const d0 = d1 - five.turns[i];
            const shown = () => clamp((w.v - (i || 5) + 0.3) / 0.28);
            return s.group(
              g.line(V, at(V, 1.05, d0), { c: five.cs[i], w: 4, dash: true }),
              g.sector(V, 0.72, rad(d0), () => rad(lerp(d0, d1, shown())), { c: five.cs[i], fill: 0.6, w: 3 }),
            );
          };
          const ws = range(5).map(wedge);
          const c = car(g, five, w);
          s.at(0.6);
          c.show(0.4);
          // 第一个弯正好在旁白讲到它时转
          s.at('go', 0.1);
          w.to(0.7, s.span('go', 'v1') - 0.1, { ease: 'lin' });
          s.at('v1', -0.1).group(ws[1]).show(0.3);
          s.at('v1');
          w.to(1, 0.9);
          s.wait(0.9);
          ws[1].list[1].pulse(0.7, { by: 2 });
          const left = s.span('v1', 'last') - 1.2;
          s.at('v1', 1.6);
          w.to(4.68, left, { ease: 'lin' });
          [2, 3, 4].forEach((i) => s.at('v1', 1.6 + (left / 3.68) * (i - 1.45)).group(ws[i]).show(0.3));
          s.at('last', -0.2).group(ws[0]).show(0.3);
          s.at('last', 0.6);
          w.to(5, 0.9);
          s.wait(1.3).group(ws.map((x) => x.list[1])).pulse(0.7, { by: 2, gap: 0.22 });
        },
        ask: { q: '绕五边形一圈，一共转过多少度？换成八边形呢？', options: ['边越多，转得越多', '都是 $360^\\circ$，和边数没关系', '五边形 $540^\\circ$，八边形 $1080^\\circ$'], answer: 1, why: '转完一圈，车头又朝着出发时的方向，等于整个人转了一整圈。$540^\\circ$ 和 $1080^\\circ$ 是它们的内角和。' },
      },
      {
        title: '缩成一个点',
        say: '把这五个外角标上，[shrink]再让五边形越缩越小。角的大小一点没变，[pt]缩成一个点，它们刚好围成一圈，360 度！[eight]换成八边形，还是一圈。[in]变的是里面：[cut]五边形能切成 3 个三角形，内角和就是 3 个 180 度。[fin]多一条边，里面多 180 度，外面还是那一圈。',
        draw(s) {
          const g = s.plane({ x: [-4, 4], y: [-3.4, 3.35], box: [10, 20, 760, 615], axes: false });
          const z = s.num(1, { min: 0, max: 1, step: 0.01, label: '多边形的大小', fmt: (v) => `${Math.round(v * 100)}%` });
          const build = (P, R, grow = 1.4) => {
            const V = (i) => () => P.V[i].map((v) => v * z.v);
            const body = g.poly(() => P.V.map((_, i) => V(i)()), { c: 'dim', w: 6, fill: 0.06 });
            const r = () => R + (1 - z.v) * grow;
            const w = P.turns.map((t, i) => g.sector(V(i), r, rad(P.dirs[i] - t), rad(P.dirs[i]), { c: P.cs[i], fill: 0.55, w: 3 }));
            const n = P.turns.map((t, i) => g.tex(`${t}^\\circ`, () => at(V(i)(), r() + 0.42, P.dirs[i] - t / 2), { size: 36, c: P.cs[i] }));
            return { body, w, n, all: s.group(body, w, n) };
          };
          const p5 = build(five, 0.78);
          s.at(0).group(p5.body, p5.w).show(0.4);
          s.at(0.6).group(p5.n).show(0.3, { gap: 0.2 });
          s.at('shrink');
          z.to(0, Math.max(2.4, s.span('shrink', 'pt')));
          s.at('pt', 0.3).group(p5.w).pulse(0.7, { by: 1.8, gap: 0.12 });
          const sum = s.tex('75+80+60+90+55=360', [985, 320], { size: 38 });
          sum.show(0.4, { delay: 0.6 });
          s.at('eight', -0.2);
          p5.all.hide(0.3);
          sum.hide(0.3);
          z.to(1, 0.3);
          const p8 = build(eight, 0.7);
          s.at('eight', 0.15).group(p8.all).show(0.3);
          s.at('eight', 0.6);
          z.to(0, 1.3);
          s.wait(1.3);
          const out = s.group(s.label('外角和', [900, 130], { size: 44, dir: 'right', gap: 0 }), s.tex('360^\\circ', [1060, 130], { size: 52, dir: 'right', gap: 0, c: 'green' }));
          out.show(0.4);
          s.at('in', -0.1);
          p8.all.hide(0.3);
          z.to(1, 0.4);
          const q5 = build(five, 0.6);
          s.at('in', 0.3).group(q5.body).show(0.4);
          s.group(q5.w).show(0.4, { o: 0.4 });
          s.at('cut', 0.2);
          const V = (i) => () => five.V[i].map((v) => v * z.v);
          const tri = [[1, 2], [2, 3], [3, 4]].map(([a, b], k) => g.poly(() => [V(0)(), V(a)(), V(b)()], { c: ['gold', 'pink', 'blue'][k], fill: 0.28, w: 5 }));
          s.group(tri).draw(0.6, { gap: 0.5 });
          s.wait(0.5);
          const inn = s.group(s.label('内角和', [900, 250], { size: 44, dir: 'right', gap: 0 }), s.tex('3\\times180^\\circ', [1060, 250], { size: 52, dir: 'right', gap: 0, c: 'gold' }));
          inn.show(0.4, { delay: 0.8 });
          s.at('fin');
          s.tex('(n-2)\\times180^\\circ', [1055, 400], { size: 60, c: 'gold' }).write(0.8);
          s.group(tri).pulse(0.7, { by: 1.6, gap: 0.2 });
          s.wait(1.6).group(tri).dim(0.35);
          s.group(q5.w).undim();
          s.group(q5.w).pulse(0.8, { by: 2.2, delay: 0.3 });
          out.pulse(0.8, { by: 1.15 });
        },
      },
    ],
  };
};
