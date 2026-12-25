// 解三角形综合应用
// 核心画面：岸边一条基线、两头各看一眼，两条视线一交，对岸的塔就被钉死；少一个数，顶点就会沿着圆弧滑，这时求的是范围
export default ({ PI, TAU, range }) => {
  const rad = (d) => (d * PI) / 180;
  const S = (d) => Math.sin(rad(d));
  const K = (d) => Math.cos(rad(d));
  const f1 = (v) => String(+v.toFixed(1));

  // 河：俯视图，水纹一直在动
  const U = 88;
  const O = [100, 566];
  const at = (x, y) => [O[0] + x * U, O[1] - y * U];
  const river = (s, w = 680) => s.custom((ctx, { t, c }) => {
    ctx.fillStyle = c('blue', 0.13);
    ctx.fillRect(30, 372, w, 110);
    ctx.strokeStyle = c('blue', 0.45);
    ctx.lineWidth = 3;
    range(3).forEach((i) => {
      ctx.beginPath();
      range(Math.floor(w / 8) + 1).forEach((k) => {
        const x = 30 + k * 8;
        const y = 398 + i * 29 + 5 * Math.sin(x / 34 + i * 2 - t * 1.6);
        if (k) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      });
      ctx.stroke();
    });
  });
  const tower = (s, p, name, side = 1) => {
    const q = typeof p === 'function' ? p : () => p;
    return s.group(
      s.icon('🗼', () => [q()[0], q()[1] - 34], { size: 66 }),
      s.label(name, () => [q()[0] + 34 * side, q()[1] - 46], { size: 42, c: 'gold', dir: side > 0 ? 'right' : 'left', gap: 0 }),
    );
  };
  const [C, D, A, B] = [at(0, 0), at(4, 0), at(2, 2 * Math.sqrt(3)), at(6, 2 * Math.sqrt(3))];
  const banks = (s) => [
    s.dot(C, { c: 'green', r: 13 }), s.dot(D, { c: 'green', r: 13 }),
    s.label('$C$', C, { size: 42, c: 'green', dir: 'left', gap: 18 }), s.label('$D$', D, { size: 42, c: 'green', dir: 'right', gap: 18 }),
  ];

  // 一条边 a=2 和它对着的 60 度角：顶点 P 沿圆弧滑，be 是左下角的度数
  const slide = (s, be) => {
    const V = 192;
    const [L, R] = [[140, 520], [140 + 2 * V, 520]];
    const c = [140 + V, 520 - V / Math.sqrt(3)];
    const r = (2 * V) / Math.sqrt(3);
    const pos = (b) => {
      const n = (2 * V * S(120 - b)) / S(60);
      return [L[0] + n * K(b), L[1] - n * S(b)];
    };
    const P = () => pos(be.v);
    return {
      L, R, c, r, pos, P,
      arc: s.path(range(61).map((i) => pos(2 * i)), { c: 'violet', w: 5 }),
      base: s.line(L, R, { c: 'pink', w: 9 }),
      la: s.label('2', [c[0], 520], { size: 46, c: 'pink', dir: 'down', gap: 14 }),
      fill: s.poly(() => [L, R, P()], { c: 'blue', w: 0, fill: 0.2 }),
      l1: s.line(L, P, { c: 'blue', w: 7 }),
      l2: s.line(R, P, { c: 'orange', w: 7 }),
      ang: s.angle(() => L, P, () => R, { c: 'gold', r: 54, w: 5, fill: 0.35 }),
      dot: s.dot(P, { c: 'gold', r: 14 }),
      name: s.label('60°', () => [P()[0] + 0.24 * (P()[0] - c[0]), P()[1] - 34], { size: 42, c: 'gold' }),
    };
  };
  const chart = (s) => s.plane({ x: [0, 128], y: [0, 4.6], box: [690, 170, 530, 380], xstep: 30, ystep: 1, xfmt: (v) => `${v}°`, yfmt: (v) => (v % 2 ? '' : String(v)), size: 28, grid: false });
  const sum = (b) => 4 * S(b + 30);

  return {
    scenes: [
      {
        title: '隔着一条河',
        say: '河对岸有两座塔，人过不去。[tool]你手里只有一把皮尺，一个量角器。[base]在自己这边，量一段 100 米的线，叫基线。[look]再站到两头，各朝两座塔看一眼，记下四个角。[q]两座塔相距多远？',
        draw(s) {
          s.at(0);
          river(s, 1220).show(0.5);
          const [ta, tb] = [tower(s, A, '$A$'), tower(s, B, '$B$')];
          ta.show(0.4, { delay: 0.2 });
          tb.show(0.4, { delay: 0.5 });
          s.at('tool', -0.1);
          const X = 985;
          s.label('皮尺', [X, 120], { size: 50, c: 'green' }).show(0.4, { delay: 0.7 });
          s.label('量角器', [X, 200], { size: 50, c: 'orange' }).show(0.4, { delay: 1.4 });
          s.at('base', 0.1);
          s.group(banks(s)).show(0.4);
          s.line(C, D, { c: 'green', w: 9 }).draw(1.1, { delay: 0.3 });
          s.label('100 米', at(2, 0), { size: 42, c: 'green', dir: 'down', gap: 14 }).show(0.4, { delay: 1 });
          s.at('look', 0);
          const rays = [[C, A], [C, B], [D, A], [D, B]].map(([p, q]) => s.line(p, q, { c: 'orange', w: 4, dash: true }));
          rays.forEach((l, i) => l.draw(0.7, { delay: 0.5 + i * 0.7 }));
          s.at('q', -0.2);
          s.line(A, B, { c: 'gold', w: 8 }).draw(0.9);
          const q = s.label('?', [(A[0] + B[0]) / 2, A[1]], { size: 72, c: 'gold', dir: 'up', gap: 14 });
          q.pop(0.4, { delay: 0.6 });
          q.pulse(0.9, { by: 1.4, delay: 1.4 });
          s.group(rays).pulse(0.8, { by: 1.6, delay: 2.2, gap: 0.3 });
        },
        ask: { q: '量到手的只有一条 100 米的基线和四个角。够不够算出两座塔的距离？', options: ['够', '不够，还得过河量一次', '不够，还得在岸边再量一条线'], answer: 0, why: '一条边加两个角，三角形就定死了。先从一座塔看起。' },
      },
      {
        title: '两眼钉死一座塔',
        say: '先看一座塔。站在 C，只知道它在这条线上，[slide]是远是近，说不准。[d]走到 D 再看一眼，[pin]两条线一交，塔就钉死了。[tri]一条边、两个角，三角形不能再动，没量过的边也跟着定了。[drag]角度变一点，塔就跑到别处，所以角要量得准。',
        draw(s) {
          const d = s.num(60, { min: 48, max: 76, step: 1, label: '$D$ 处的角', fmt: (v) => `${Math.round(v)}°` });
          const len = (v) => (4 * S(v)) / S(120 - v);
          const P = () => at(len(d.v) * K(60), len(d.v) * S(60));
          s.at(0);
          river(s, 1220).show(0.4);
          s.group(banks(s)).show(0.3);
          s.line(C, D, { c: 'green', w: 9 }).show(0.3);
          s.label('100', at(2, 0), { size: 42, c: 'green', dir: 'down', gap: 14 }).show(0.3);
          const ray = s.line(C, at(6.1 * K(60), 6.1 * S(60)), { c: 'orange', w: 4, dash: true });
          ray.draw(0.9, { delay: 0.5 });
          const T = tower(s, P, '$A$', -1);
          T.show(0.4, { delay: 0.8 });
          s.angle(D, C, () => at(K(60), S(60)), { c: 'orange', r: 50, w: 5, fill: 0.4, label: '60°', lgap: 40, lab: { size: 38 } }).draw(0.5, { delay: 1.2 });
          s.at('slide', -0.4);
          d.to(76, 1);
          d.to(48, 1.3, { delay: 1 });
          s.at('d', -0.1);
          d.to(60, 0.8);
          const r2 = s.line(D, P, { c: 'pink', w: 4, dash: true });
          r2.draw(0.8, { delay: 0.6 });
          s.angle(P, () => D, C, { c: 'pink', r: 50, w: 5, fill: 0.4 }).draw(0.5, { delay: 1.2 });
          s.label(() => `${Math.round(d.v)}°`, () => [D[0] - 92 * K(d.v / 2), D[1] - 92 * S(d.v / 2)], { size: 38, c: 'pink' }).show(0.4, { delay: 1.3 });
          s.at('pin', 0.4);
          const hit = s.dot(P, { c: 'gold', r: 15 });
          hit.pop();
          hit.pulse(0.9, { by: 1.8, delay: 0.5 });
          s.at('tri', 0);
          const tri = s.poly(() => [C, D, P()], { c: 'gold', w: 6, fill: 0.12 });
          tri.draw(1);
          const X = 985;
          s.tex(() => `\\frac{AC}{\\pink{\\sin${Math.round(d.v)}^\\circ}}=\\frac{100}{\\sin${120 - Math.round(d.v)}^\\circ}`, [X, 180], { size: 54 }).show(0.5, { delay: 1.2 });
          s.tex(() => `AC=\\gold{${Math.round(25 * len(Math.round(d.v)))}}`, [X, 330], { size: 62 }).show(0.4, { delay: 2.2 });
          s.at('drag', 0);
          d.to(72, 1.4);
          d.to(50, 1.8, { delay: 1.5 });
          d.to(60, 1, { delay: 3.4 });
        },
      },
      {
        title: '借一条边过来',
        say: '两座塔的距离，不在这个三角形里，得搭桥。[a]看 A 塔，两个角都是 60 度，AC 就是 100。[b]看 B 塔，30 度和 120 度，正弦定理算出 BC 约 173。[c]好，现在盯住 A、B、C 这个三角形：两条边有了，[ang]夹角是 60 减 30，30 度。[cos]余弦定理一算，[ans]两塔相距 100 米。',
        draw(s) {
          s.at(0);
          river(s).show(0.4);
          s.group(banks(s)).show(0.3);
          const base = s.line(C, D, { c: 'green', w: 9 });
          base.show(0.3);
          s.group(tower(s, A, '$A$'), tower(s, B, '$B$')).show(0.3);
          const gap = s.line(A, B, { c: 'gold', w: 7, dash: true });
          gap.draw(0.9, { delay: 0.7 });
          gap.pulse(0.8, { by: 1.8, delay: 2 });
          const X = 985;
          s.at('a', -0.1);
          const t1 = s.poly([C, D, A], { c: 'blue', w: 5, fill: 0.2 });
          t1.show(0.5);
          const mk = (a, o, b, c, r, txt) => s.angle(a, o, b, { c, r, w: 5, fill: 0.4, label: txt, lgap: 38, lab: { size: 36 } });
          const g1 = [mk(D, C, A, 'blue', 46, '60°'), mk(A, D, C, 'blue', 46, '60°')];
          s.group(g1).draw(0.5, { gap: 0.3, delay: 0.5 });
          const ac = s.line(C, A, { c: 'blue', w: 9 });
          ac.draw(0.6, { delay: 1.4 });
          s.tex('\\blue{AC}=100', [X, 80], { size: 54 }).show(0.4, { delay: 1.7 });
          s.at('b', -0.1);
          s.group(t1, g1).hide(0.4);
          const t2 = s.poly([C, D, B], { c: 'pink', w: 5, fill: 0.2 });
          t2.show(0.5);
          const g2 = [mk(D, C, B, 'pink', 86, '30°'), mk(B, D, C, 'pink', 40, '120°')];
          s.group(g2).draw(0.5, { gap: 0.3, delay: 0.5 });
          const bc = s.line(C, B, { c: 'pink', w: 9 });
          bc.draw(0.6, { delay: 1.8 });
          s.tex('\\pink{BC}=\\frac{100\\sin120^\\circ}{\\sin30^\\circ}\\approx173', [X, 195], { size: 46 }).show(0.4, { delay: 2.2 });
          s.at('c', 0.2);
          s.group(t2, g2).hide(0.4);
          base.dim(0.4);
          const t3 = s.poly([C, A, B], { c: 'gold', w: 6, fill: 0.16 });
          t3.draw(1);
          s.group(ac, bc).pulse(0.8, { by: 1.6, delay: 1.2, gap: 0.4 });
          s.at('ang', 0);
          mk(B, C, A, 'orange', 96, '30°').draw(0.6);
          s.at('cos', -0.1);
          s.tex('AB^2=\\blue{100^2}+\\pink{173^2}', [X, 330], { size: 48 }).show(0.4);
          s.tex('{}-2\\times\\blue{100}\\times\\pink{173}\\times\\cos30^\\circ', [X, 405], { size: 44 }).show(0.4, { delay: 0.7 });
          s.at('ans', -0.2);
          s.tex('\\gold{AB}=100\\text{ 米}', [X, 525], { size: 64 }).pop();
          gap.pulse(0.9, { by: 2.2, delay: 0.5 });
          t3.pulse(0.9, { by: 1.8, delay: 1.4 });
        },
      },
      {
        title: '少一个数就会滑',
        say: '要是少一个数呢？考试第二问常这样：只知道一条边是 2，对着的角是 60 度。[run]顶点能沿着圆弧滑，三角形锁不住了。[area]面积看高，滑到正中间最高，面积最大是{$\\sqrt3$|根号 3}。[sum]另外两边的和呢？画出来是一段波，[top]也是正中间最大，等于 4。[low]滑到两头，接近 2，但到不了。',
        draw(s) {
          const be = s.num(60, { min: 6, max: 114, step: 1, label: '左下角 $B$', fmt: (v) => `${Math.round(v)}°` });
          const F = slide(s, be);
          s.at(0);
          s.group(F.fill, F.l1, F.l2).show(0.4, { delay: 0.2 });
          F.base.draw(0.5);
          s.at(3);
          F.la.show(0.4, { delay: 0.8 });
          F.ang.draw(0.5, { delay: 1.8 });
          F.name.show(0.4, { delay: 2 });
          s.at('run', -0.6);
          F.dot.pop();
          F.arc.draw(1.2);
          be.to(20, 1.2);
          be.to(100, 2, { delay: 1.3 });
          s.at('area', 0);
          const h = s.line(F.P, () => [F.P()[0], 520], { c: 'green', w: 5, dash: true });
          h.draw(0.5);
          be.to(60, 1.4, { delay: 0.5 });
          h.pulse(0.8, { by: 1.8, delay: 2 });
          const X = 960;
          const area = s.tex(() => `S=\\green{${(0.5 * 2 * (sum(be.v) > 0 ? (2 * S(120 - be.v) * S(be.v)) / S(60) : 0)).toFixed(2)}}`, [X, 90], { size: 60 });
          area.show(0.4, { delay: 0.5 });
          const mx = s.tex('\\le\\sqrt3', [X + 205, 90], { size: 60 });
          mx.show(0.4, { delay: 2.6 });
          s.at('sum', 0);
          s.group(area, mx, h).hide(0.3);
          s.tex(() => `\\blue{c}+\\orange{b}=\\gold{${sum(be.v).toFixed(2)}}`, [X, 90], { size: 60 }).show(0.4, { delay: 0.3 });
          s.group(F.l1, F.l2).pulse(0.8, { by: 1.6, gap: 0.3 });
          const g = chart(s);
          g.show(0.4, { delay: 0.4 });
          be.to(8, 1);
          g.curve(sum, [0, 120], { c: 'gold', w: 6 }).draw(1.6, { delay: 1 });
          g.dot(() => [be.v, sum(be.v)], { c: 'pink', r: 14 }).show(0.3, { delay: 0.8 });
          s.at('top', -0.4);
          be.to(60, 1.2);
          const t4 = g.line([0, 4], [120, 4], { c: 'dim', w: 3, dash: true });
          t4.draw(0.7, { delay: 0.6 });
          s.at('low', -0.1);
          be.to(6, 1.3);
          be.to(114, 2.4, { delay: 1.5 });
          s.group(g.dot([0, 2], { c: 'red', r: 11 }), g.dot([120, 2], { c: 'red', r: 11 })).pop(0.4, { gap: 0.3, delay: 0.8 });
        },
        ask: { q: '一个角是 60°。题目再加一句“这是锐角三角形”，另一个角 $B$ 能取多少？', options: ['0° 到 90° 之间', '30° 到 90° 之间', '0° 到 120° 之间'], answer: 1, why: '三个角都要小于 90°。只盯着 $B$，会忘了第三个角 $C=120°-B$ 也得小于 90°。' },
      },
      {
        title: '两边都要卡住',
        say: '锐角三角形，顶点就不能乱滑了。[r]滑过右边这条竖线，C 就成了钝角；[l]滑过左边这条，B 就成了钝角。[mid]只能待在两条竖线中间，也就是 B 在 30 度到 90 度之间。[wrong]只写小于 90 度，就漏了一头。[cut]波也只剩中间这一段，[rng]两边的和，从大于{$2\\sqrt3$|2 倍根号 3}，到 4。',
        draw(s) {
          const be = s.num(60, { min: 8, max: 112, step: 1, label: '左下角 $B$', fmt: (v) => `${Math.round(v)}°` });
          const F = slide(s, be);
          const ok = () => be.v > 30 && be.v < 90;
          s.at(0);
          s.group(F.arc).show(0.3);
          s.group(F.fill, F.base, F.l1, F.l2, F.ang, F.dot).show(0.3);
          s.label('$B$', F.L, { size: 44, c: 'blue', dir: 'left', gap: 14 }).show(0.3);
          s.label('$C$', F.R, { size: 44, c: 'orange', dir: 'right', gap: 14 }).show(0.3);
          be.to(75, 1, { delay: 0.8 });
          const wall = (p) => s.line([p[0], 520], [p[0], 60], { c: 'green', w: 4, dash: true });
          const bad = (o, p) => s.angle(() => (o === F.R ? F.L : F.R), () => o, p, { c: 'red', r: 58, w: 6, fill: 0.45 });
          s.at('r', -0.7);
          const [wl, wr] = [wall(F.L), wall(F.R)];
          wr.draw(0.6);
          be.to(14, 1.6, { delay: 0.7 });
          const xc = bad(F.R, F.P);
          xc.draw(0.4, { delay: 1.7 });
          s.at('l', -0.3);
          xc.hide(0.2);
          wl.draw(0.6);
          be.to(107, 1.7, { delay: 0.3 });
          const xb = bad(F.L, F.P);
          xb.draw(0.4, { delay: 1.9 });
          s.at('mid', -0.3);
          xb.hide(0.2);
          be.to(60, 1);
          s.path(range(31).map((i) => F.pos(30 + 2 * i)), { c: 'green', w: 12 }).draw(0.9, { delay: 0.6 });
          const X = 960;
          s.tex(() => `B=${ok() ? '\\green' : '\\red'}{${Math.round(be.v)}^\\circ}`, [X - 130, 60], { size: 50 }).show(0.4);
          s.tex(() => `C=${ok() ? '\\green' : '\\red'}{${120 - Math.round(be.v)}^\\circ}`, [X + 130, 60], { size: 50 }).show(0.4, { delay: 0.2 });
          const rg = s.tex('30^\\circ<B<90^\\circ', [X, 140], { size: 56, c: 'green' });
          rg.show(0.4, { delay: 1.4 });
          s.at('wrong', 0);
          be.to(12, 1.4);
          rg.pulse(0.9, { by: 1.15, delay: 1 });
          be.to(60, 1.2, { delay: 2 });
          s.at('cut', -0.2);
          const g = s.plane({ x: [0, 128], y: [0, 4.6], box: [690, 215, 530, 335], xstep: 30, ystep: 1, xfmt: (v) => `${v}°`, yfmt: (v) => (v % 2 ? '' : String(v)), size: 28, grid: false });
          g.show(0.3);
          g.curve(sum, [0, 120], { c: 'dim', w: 4, dash: true }).show(0.3);
          g.curve(sum, [30, 90], { c: 'green', w: 9 }).draw(0.9, { delay: 0.4 });
          g.dot(() => [be.v, sum(be.v)], { c: 'pink', r: 14 }).show(0.3, { delay: 0.6 });
          s.at('rng', -0.2);
          s.group(g.line([30, 0], [30, 2 * Math.sqrt(3)], { c: 'green', w: 3, dash: true }), g.line([90, 0], [90, 2 * Math.sqrt(3)], { c: 'green', w: 3, dash: true })).draw(0.5);
          be.to(31, 1.2);
          s.tex('2\\sqrt3<b+c\\le4', [950, 616], { size: 44, c: 'gold' }).show(0.4, { delay: 1 });
          be.to(60, 1.4, { delay: 1.6 });
          be.to(89, 1.4, { delay: 3.2 });
        },
      },
      {
        title: '一条边传到天边',
        say: '回到河边。为什么没过河，也能知道两塔相距 100 米？[base]因为基线量死了，角也量死了，塔没地方可跑。[chain]算出来的边，又能当下一个三角形的基线，一个接一个，传到很远。[peak]从前测量大地，量高山，就是这么做的：真正用尺子量过的，常常只有第一条边。',
        draw(s) {
          const pts = [[150, 475], [240, 567], [285, 427], [400, 550], [450, 390], [575, 523], [630, 345], [770, 490], [820, 300], [965, 445], [1010, 250], [1165, 165]];
          s.at(0);
          const land = river(s, 1220);
          land.show(0.4);
          const near = [s.line(C, D, { c: 'green', w: 9 }), s.dot(C, { c: 'green', r: 13 }), s.dot(D, { c: 'green', r: 13 })];
          s.group(near).show(0.4);
          const sight = [[C, A], [D, A], [C, B], [D, B]].map(([p, q]) => s.line(p, q, { c: 'orange', w: 4, dash: true }));
          s.group(sight).show(0.4);
          const two = [tower(s, A, '$A$'), tower(s, B, '$B$')];
          s.group(two).show(0.4);
          const ab = s.line(A, B, { c: 'gold', w: 8 });
          ab.draw(0.8, { delay: 0.8 });
          const m = s.label('100 米', [(A[0] + B[0]) / 2, A[1]], { size: 48, c: 'gold', dir: 'up', gap: 14 });
          m.show(0.4, { delay: 1.4 });
          s.at('base', 0.1);
          s.group(near[0]).pulse(0.9, { by: 1.8 });
          s.group(sight).pulse(0.8, { by: 2, delay: 1, gap: 0.25 });
          ab.pulse(0.8, { by: 1.8, delay: 2.4 });
          s.at('chain', -0.5);
          s.group(land, near, sight, two, ab, m).hide(0.4);
          const first = s.line(pts[0], pts[1], { c: 'green', w: 11 });
          first.draw(0.6, { delay: 0.3 });
          s.group(s.dot(pts[0], { c: 'green', r: 11 }), s.dot(pts[1], { c: 'green', r: 11 })).show(0.4, { delay: 0.3 });
          const peak = s.icon('⛰️', [1175, 122], { size: 150 });
          peak.show(0.5, { delay: 0.4 });
          s.at('chain', 0.6);
          const span = Math.max(4, s.marks.peak - s.t + 0.6);
          const tris = range(pts.length - 2).map((i) => s.poly([pts[i], pts[i + 1], pts[i + 2]], { c: i % 2 ? 'violet' : 'blue', w: 4, fill: 0.16 }));
          tris.forEach((t, i) => t.draw(0.7, { delay: (i * (span - 0.7)) / (tris.length - 1) }));
          range(pts.length - 2).forEach((i) => s.dot(pts[i + 2], { c: 'gold', r: 9 }).pop(0.3, { delay: (i * (span - 0.7)) / (tris.length - 1) + 0.4 }));
          s.at('peak', 0.8);
          peak.pulse(0.9, { by: 1.25 });
          s.group(tris).pulse(0.6, { by: 1.6, gap: 0.12, delay: 0.8 });
          s.at('peak', 4.2);
          first.pulse(1, { by: 2 });
          s.label('只量过这一条', [240, 567], { size: 40, c: 'green', dir: 'down', gap: 24 }).show(0.4);
          first.signal(1.4, { delay: 1, c: 'ink' });
        },
      },
    ],
  };
};
