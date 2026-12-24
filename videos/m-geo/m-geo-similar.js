// 相似三角形
// 核心画面：平行线从顶点往下扫，切出一串相似三角形，三条边的占比始终一样
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  // 放大镜：把圆圈里的东西以镜心为中心放大 m 倍。things 是 [{ pts, c, w }]，坐标是画布像素
  const lens = (s, x, y, m, things, R = 190) => s.custom((ctx, { c }) => {
    const [X, Y] = [x.v, y.v];
    ctx.lineCap = 'round';
    ctx.strokeStyle = c('dim', 1);
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(X + R * 0.72, Y + R * 0.72);
    ctx.lineTo(X + R * 1.28, Y + R * 1.28);
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.arc(X, Y, R, 0, 7);
    ctx.fillStyle = 'rgb(14,22,40)';
    ctx.fill();
    ctx.clip();
    for (const o of things) {
      ctx.beginPath();
      o.pts.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](X + m * (a - X), Y + m * (b - Y)));
      ctx.strokeStyle = c(o.c, 1);
      ctx.lineWidth = o.w * 1.5;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = c('ink', 1);
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(X, Y, R, 0, 7);
    ctx.stroke();
  });
  const V = [930, 370];
  const arm = (d, r) => [V[0] + r * Math.cos(rad(d)), V[1] - r * Math.sin(rad(d))];
  const angleThings = [
    { pts: [arm(30, 170), V, arm(0, 170)], c: 'gold', w: 6 },
    { pts: range(21).map((i) => arm(i * 1.5, 52)), c: 'pink', w: 4 },
  ];
  const drawThings = (s, list) => list.map((o) => s.path(o.pts, { c: o.c, w: o.w }));

  // 三边是 2、3、4 的三角形：左下角在原点，底边长 4
  const apex = [1.375, Math.sqrt(4 - 1.375 ** 2)];
  // A 型图：AB = 6，BC = 9
  const A = [3, Math.sqrt(27)];
  const B = [0, 0];
  const C = [9, 0];
  const mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];

  return {
    scenes: [
      {
        title: '放大 3 倍的镜子',
        say: '这面放大镜，能放大 3 倍。[seg]罩住一条 1 厘米的线段，[three]看上去就是 3 厘米。[ang]旁边还有一个 30 度的角。[go]把镜子挪过去，在镜子里，它会是几度？',
        draw(s) {
          const seg = [{ pts: [[258, 300], [342, 300]], c: 'blue', w: 7 }];
          const x = s.num(700);
          const y = s.num(230);
          const sg = drawThings(s, seg);
          s.at(0).group(sg).draw(0.5);
          const l1 = s.label('1 厘米', [300, 346], { size: 38, c: 'blue' });
          l1.show();
          const an = drawThings(s, angleThings);
          s.at('ang').group(an).draw(0.7);
          const la = s.label('$30^\\circ$', [1020, 346], { size: 38, c: 'pink' });
          la.show();
          const L = lens(s, x, y, 3, [...seg, ...angleThings]);
          s.at(0.4);
          L.show(0.5);
          s.at('seg', -0.2);
          l1.hide(0.3);
          x.to(300, 1.1);
          y.to(300, 1.1);
          s.at('three');
          const l3 = s.label('3 厘米', [300, 550], { size: 50, c: 'blue' });
          l3.pop();
          l3.pulse(0.8, { by: 1.2, delay: 0.5 });
          s.at('ang').group(an).pulse(0.9, { by: 1.7, delay: 0.6 });
          s.at('go');
          l3.hide(0.3);
          x.to(660, 1.6);
          y.to(300, 1.6);
          s.wait(1.7);
          s.label('?', [660, 300], { size: 150, c: 'pink' }).pop();
        },
        ask: { q: '用 3 倍的放大镜看一个 30 度的角，看到的是几度？', options: ['90 度', '30 度', '看放多近'], answer: 1, why: '镜子把两条边都拉长了，可它们张开的程度没有动。马上把镜子盖上去看。' },
      },
      {
        title: '角不动，边一起变',
        say: '还是 30 度！[lens]边伸长了，张开的大小却没动。[tri]换成整个三角形来看，[k]放大到 3 倍，2、3、4 变成 6、9、12，三条边一起乘 3；[arc]三个角，一个都没变。[name]形状一样，大小可以不同，这就叫相似。边一起乘的那个倍数，叫相似比。',
        draw(s) {
          const x = s.num(660);
          const y = s.num(300);
          const an = drawThings(s, angleThings);
          const la = s.label('还是 $30^\\circ$', [600, 300], { size: 60, c: 'pink' });
          s.at(0).group(an).show(0.2);
          const L = lens(s, x, y, 3, angleThings);
          L.show(0.2);
          x.to(985, 1);
          y.to(345, 1);
          s.wait(0.9);
          la.pop();
          s.at('lens', 0.9);
          x.to(965, 0.8);
          y.to(330, 0.8);
          s.at('tri', -0.4).group(an, L, la).hide(0.3);
          const k = s.num(1, { min: 1, max: 3, step: 0.1, label: '放大', fmt: (v) => `${v.toFixed(1)} 倍` });
          const cs = ['green', 'blue', 'gold']; // 边 2、3、4
          const T = (ox, oy, u, name) => {
            const at = (p) => () => [ox + p[0] * u(), oy - p[1] * u()];
            const [P, Q, R] = [at([0, 0]), at([4, 0]), at(apex)];
            const f = (n) => () => String(+(n * name()).toFixed(1));
            return {
              fill: s.poly(() => [P(), Q(), R()], { w: 0, fill: 0.1, c: 'ink' }),
              sides: [
                s.line(P, R, { c: cs[0], w: 6, label: f(2), dir: 'ul', lab: { size: 42, gap: 6 } }),
                s.line(R, Q, { c: cs[1], w: 6, label: f(3), dir: 'ur', lab: { size: 42, gap: 6 } }),
                s.line(P, Q, { c: cs[2], w: 6, label: f(4), dir: 'down', lab: { size: 42, gap: 10 } }),
              ],
              arcs: [
                s.angle(Q, P, R, { r: 34, c: 'pink', w: 5 }),
                s.angle(P, Q, R, { r: 44, c: 'pink', w: 5 }),
                s.angle(P, R, Q, { r: 26, c: 'pink', w: 5 }),
              ],
            };
          };
          const u = 62;
          const small = T(60, 555, () => u, () => 1);
          const big = T(410, 555, () => u * k.v, () => k.v);
          s.at('tri', -0.1).group(small.fill, small.sides).show(0.4);
          s.at('tri', 0.6).group(big.fill, big.sides).show(0.5);
          s.at('k');
          k.to(3, 2.2);
          s.at('k', 2.4).group(big.sides).pulse(0.8, { by: 1.6, gap: 0.3 });
          const row = s.label(() => `边：都乘 **${+k.v.toFixed(1)}**`, [150, 100], { size: 48, dir: 'right', gap: 0 });
          row.show(0.5);
          s.at('arc');
          s.group(small.arcs).draw(0.5, { gap: 0.3 });
          s.group(big.arcs).draw(0.5, { gap: 0.3, delay: 0.15 });
          s.label('角：$47^\\circ$、$29^\\circ$、$104^\\circ$，没变', [150, 180], { size: 48, c: 'pink', dir: 'right', gap: 0 }).show(0.5, { delay: 0.4 });
          s.at('name');
          s.group(small.fill, big.fill).fill(0.34, 0.6);
          s.wait(2);
          k.to(1.6, 1.8);
          s.wait(2.2);
          k.to(3, 1.8);
        },
      },
      {
        title: '平行线扫下来',
        say: '怎么一口气造出一串相似三角形？从顶点 A，[sweep]让一条平行于底边的线，慢慢往下扫。它切出来的小三角形，[ang]底下两个角永远和大三角形一样，所以个个都相似。[one]小三角形的左边，占整条 AB 的几分之几，[two]右边就占 AC 的几分之几，[three]横着的 DE，也占 BC 的几分之几。',
        draw(s) {
          const g = s.plane({ x: [-0.6, 9.6], y: [-0.75, 5.75], box: [20, 26, 760, 600], axes: false });
          const t = s.num(0.18, { min: 0.18, max: 0.9, step: 0.01, label: '扫到', fmt: (v) => `${Math.round(v * 100)}%` });
          const D = () => mix(A, B, t.v);
          const E = () => mix(A, C, t.v);
          const big = g.poly([A, B, C], { c: 'dim', w: 4 });
          s.at(0);
          big.draw(1);
          s.at(0.6).group(g.label('$A$', A, { dir: 'up', size: 42, gap: 4 }), g.label('$B$', B, { dir: 'dl', size: 42, gap: 2 }), g.label('$C$', C, { dir: 'dr', size: 42, gap: 2 })).show();
          const trail = [0.25, 0.5, 0.75].map((q) => g.line(mix(A, B, q), mix(A, C, q), { c: 'violet', w: 2.5 }));
          const fill = g.poly(() => [A, D(), E()], { c: 'violet', fill: 0.3, w: 0 });
          const de = g.line(D, E, { c: 'gold', w: 8 });
          s.at('sweep', -0.3);
          fill.show(0.4);
          de.draw(0.5);
          s.group(g.label('$D$', D, { dir: 'left', size: 42, gap: 12 }), g.label('$E$', E, { dir: 'right', size: 42, gap: 12 })).show();
          s.at('sweep', 0.2);
          t.to(0.88, 3.4, { ease: 'lin' });
          trail.forEach((l, i) => l.show(0.3, { delay: ([0.25, 0.5, 0.75][i] - 0.18) / 0.7 * 3.4 }));
          s.at('ang');
          const right = (p) => [p()[0] + 1, p()[1]];
          s.group(
            g.angle(C, B, A, { r: 40, c: 'pink', w: 5 }),
            g.angle(() => right(D), D, A, { r: 40, c: 'pink', w: 5 }),
            g.angle(B, C, A, { r: 54, c: 'pink', w: 5 }),
            g.angle(D, E, A, { r: 54, c: 'pink', w: 5 }),
          ).draw(0.5, { gap: 0.3 });
          t.to(0.5, 1.6, { delay: 1.4 });
          // 右边三根条：整条边和小三角形那一段
          const bar = (y, L, c, name, seg, note) => {
            const X = 856;
            const u = 34;
            return s.group(
              s.rect(X, y, L * u, 44, { c: 'faint', w: 2.5, fill: 0.06, glow: 0 }),
              s.rect(X, y, () => L * u * t.v, 44, { c, w: 2.5, fill: 0.55, glow: 0 }),
              s.label(`$\\dfrac{${seg}}{${name}}$`, [X - 16, y + 22], { size: 32, c, dir: 'left', gap: 0 }),
              s.label(() => note(), [X + L * u + 14, y + 22], { size: 32, c, dir: 'right', gap: 0 }),
            );
          };
          const pct = () => (t.v).toFixed(2);
          const lad = g.line(A, D, { c: 'green', w: 8 });
          const lae = g.line(A, E, { c: 'blue', w: 8 });
          s.at('one');
          bar(120, 6, 'green', 'AB', 'AD', pct).show(0.4);
          lad.draw(0.6);
          s.at('two');
          bar(270, 7.94, 'blue', 'AC', 'AE', pct).show(0.4);
          lae.draw(0.6);
          s.at('three');
          bar(420, 9, 'gold', 'BC', 'DE', pct).show(0.4);
          de.pulse(0.9, { by: 1.6 });
          s.wait(1.2);
          t.to(0.8, 1.4);
          s.wait(1.6);
          t.to(2 / 3, 1.2);
        },
        ask: { q: '$DE\\parallel BC$，$AD=4$，$DB=2$，$DE=6$。底边 $BC$ 是多少？', options: ['$4:2=6:BC$，所以是 $3$', '$4:6=6:BC$，所以是 $9$'], answer: 1, why: '先想一眼：底边在下面，肯定比 DE 长。算出 3 的那一步，错在拿谁去比。' },
      },
      {
        title: '跟整条边去比',
        say: '拿 4 比 2 去算，BC 等于 3。[bad]把 3 画上去看看，底边比上面的 6 还短，两头都够不着！[whole]错在哪儿？小三角形要跟大三角形比，大三角形的边是整条 AB，4 加 2，是 6。[ok]4 比 6，等于 6 比 BC，[nine]BC 是 9，正好接上。',
        draw(s) {
          const g = s.plane({ x: [-0.9, 9.9], y: [-1.05, 5.6], box: [20, 26, 780, 596], axes: false });
          const D = mix(A, B, 2 / 3);
          const E = mix(A, C, 2 / 3);
          s.at(0);
          const legs = [g.line(A, B, { c: 'dim', w: 4 }), g.line(A, C, { c: 'dim', w: 4 })];
          s.group(legs).show(0.4);
          const ad = g.line(A, D, { c: 'green', w: 8 });
          const db = g.line(D, B, { c: 'orange', w: 8 });
          const de = g.line(D, E, { c: 'gold', w: 8 });
          s.group(ad, db, de).draw(0.5, { gap: 0.25 });
          s.group(g.label('4', mix(A, D, 0.5), { dir: 'left', size: 46, c: 'green', gap: 18 }), g.label('2', mix(D, B, 0.5), { dir: 'left', size: 46, c: 'orange', gap: 18 }), g.label('6', mix(D, E, 0.5), { dir: 'up', size: 46, c: 'gold', gap: 8 })).show(0.4, { gap: 0.25 });
          s.group(g.label('$A$', A, { dir: 'up', size: 40, gap: 2 }), g.label('$B$', B, { dir: 'dl', size: 40, gap: 2 }), g.label('$C$', C, { dir: 'dr', size: 40, gap: 2 }), g.label('$D$', D, { dir: 'ul', size: 40, gap: 2 }), g.label('$E$', E, { dir: 'ur', size: 40, gap: 2 })).show();
          const wrong = s.tex('\\dfrac{4}{\\orange{2}}=\\dfrac{6}{BC}', [1010, 180], { size: 58 });
          s.at(1.2);
          wrong.show();
          s.at('bad');
          const sh = g.line([3, 0], [6, 0], { c: 'red', w: 9 });
          sh.draw(0.6);
          const s3 = g.label('3', [4.5, 0], { dir: 'down', size: 46, c: 'red', gap: 8 });
          s3.show();
          const gaps = [g.line([0.15, 0], [2.85, 0], { c: 'red', w: 3, dash: true }), g.line([6.15, 0], [8.85, 0], { c: 'red', w: 3, dash: true })];
          s.group(gaps).draw(0.6, { delay: 1.3 });
          sh.pulse(0.8, { by: 1.6, delay: 0.8 });
          const x = s.group(s.line([820, 105], [1200, 255], { c: 'red', w: 6 }), s.line([1200, 105], [820, 255], { c: 'red', w: 6 }));
          x.draw(0.3, { gap: 0.2, delay: 1.8 });
          s.at('whole');
          s.group(sh, s3, gaps).hide(0.4);
          s.group(wrong, x).hide(0.4);
          const br = g.brace(B, A, { c: 'pink', side: 1, off: 64, h: 18, label: '6', lab: { size: 50 }, lgap: 26 });
          s.wait(2.6);
          br.draw(0.8);
          s.at('ok');
          const f = s.tex('\\dfrac{\\green{4}}{\\pink{6}}=\\dfrac{\\gold{6}}{\\p{q}{BC}}', [1010, 220], { size: 64 });
          f.write(0.9);
          s.at('nine');
          const bc = g.line(B, C, { c: 'blue', w: 9 });
          bc.draw(1);
          g.label('9', [4.5, 0], { dir: 'down', size: 50, c: 'blue', gap: 8 }).show(0.4, { delay: 0.6 });
          s.tex('BC=\\blue{9}', [1010, 390], { size: 72 }).pop();
          s.wait(1.2).group(ad, db, bc).pulse(0.8, { by: 1.4 });
        },
      },
      {
        title: '两个角就够了',
        say: '想知道两个三角形像不像，三条边都得量吗？不用。[base]底边随便画，[ray]两头各定好一个角，边往上一伸，就碰到了一起。[third]剩下那个角没得选，只能是 65 度。[pull]底边拉长、缩短，也只是整个放大、缩小。[ok]所以，两个角分别相等，就相似。',
        draw(s) {
          const g = s.plane({ x: [-1.6, 10.6], y: [-0.7, 5.75], box: [20, 26, 1240, 600], axes: false });
          const w = s.num(5, { min: 3.4, max: 7.6, step: 0.1, label: '底边', fmt: (v) => v.toFixed(1) });
          const [p, q] = [Math.tan(rad(40)), Math.tan(rad(75))];
          const X0 = 0.6;
          const P = [X0, 0];
          const Q = () => [X0 + w.v, 0];
          const top = () => [X0 + (w.v * q) / (p + q), (w.v * p * q) / (p + q)];
          const fill = g.poly(() => [P, Q(), top()], { c: 'violet', w: 0, fill: 0.22 });
          s.at(0.2);
          const ghost = [[1.2, 0.9, 1.1], [5.2, 0.9, 1.7]].map(([x, y, k]) => g.poly([[0, 0], [4, 0], apex].map(([a, b]) => [x + a * k * 0.8, y + b * k * 0.8 + 0.6]), { c: 'dim', w: 4, fill: 0.08 }));
          s.group(ghost).show(0.5, { gap: 0.4 });
          s.at('base', -0.4).group(ghost).hide(0.4);
          s.at('base');
          const base = g.line(P, Q, { c: 'gold', w: 7 });
          base.draw(0.7);
          s.at('ray');
          const a1 = g.angle(Q, P, top, { r: 58, c: 'pink', w: 5, label: '$40^\\circ$', lgap: 44, lab: { size: 40 } });
          const a2 = g.angle(P, Q, top, { r: 46, c: 'pink', w: 5, label: '$75^\\circ$', lgap: 40, lab: { size: 40 } });
          s.group(a1, a2).draw(0.5, { gap: 0.5 });
          const l1 = g.line(P, top, { c: 'green', w: 7 });
          const l2 = g.line(Q, top, { c: 'blue', w: 7 });
          s.wait(1.2).group(l1, l2).draw(1.3);
          fill.show(0.5, { delay: 1.2 });
          s.at('third');
          g.angle(P, top, Q, { r: 44, c: 'gold', w: 5, label: '$65^\\circ$', lgap: 42, lab: { size: 40 } }).draw(0.6);
          s.at('pull');
          w.to(7.5, 1.3);
          s.wait(1.5);
          w.to(3.5, 1.5);
          s.at('ok');
          w.to(6, 1.6);
          fill.pulse(0.9, { by: 1.4 });
        },
        ask: { q: '一个三角形，每条边都放大到 2 倍，面积是原来的几倍？', options: ['2 倍', '4 倍', '6 倍，三条边都要乘'], answer: 1, why: '别急着套公式，拿原来的小三角形往里铺，数一数就知道。' },
      },
      {
        title: '铺一铺，数一数',
        say: '边放大到 2 倍，[four]拿原来那块往里铺，中间一块倒过来，不多不少，4 块！[nine]放大到 3 倍呢？要铺 9 块。[why]底乘一次，高再乘一次，所以面积的倍数，是边的倍数的平方。[lens]再想想那面 3 倍的镜子：[l1]线段看成 3 倍，[l2]面积看成 9 倍，[l3]而角，一度也不变。',
        draw(s) {
          const k = s.num(1, { min: 1, max: 4, step: 1, label: '边放大', fmt: (v) => `${Math.round(v)} 倍` });
          const u = 71;
          const O = [70, 606];
          const at = (i, j) => [O[0] + (4 * i + apex[0] * j) * u, O[1] - apex[1] * j * u];
          const tiles = [];
          for (let j = 0; j < 4; j++) {
            for (let i = 0; i + j < 4; i++) tiles.push({ lvl: i + j + 1, pts: [at(i, j), at(i + 1, j), at(i, j + 1)], c: 'violet' });
            for (let i = 0; i + j < 3; i++) tiles.push({ lvl: i + j + 2, pts: [at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], c: 'gold' });
          }
          // 第 lvl 圈在倍数到了 lvl 时才铺上，由中心长到满格
          tiles.sort((a, b) => a.lvl - b.lvl).forEach((o) => {
            const m = [0, 1].map((n) => (o.pts[0][n] + o.pts[1][n] + o.pts[2][n]) / 3);
            const same = tiles.filter((x) => x.lvl === o.lvl);
            const i = same.indexOf(o);
            const f = () => {
              const v = (k.v - (o.lvl - 1)) * (same.length + 1) - i;
              return o.lvl === 1 ? 1 : Math.max(0, Math.min(1, v));
            };
            const p = s.poly(() => o.pts.map((q) => [m[0] + (q[0] - m[0]) * f(), m[1] + (q[1] - m[1]) * f()]), { c: o.c, fill: () => (f() > 0.02 ? 0.32 : 0), w: 3, glow: 0 });
            s.at(0);
            p.show(0.5);
          });
          const edge = s.poly(() => {
            const n = Math.max(1, Math.round(k.v));
            return [at(0, 0), at(n, 0), at(0, n)];
          }, { c: 'ink', w: 5 });
          s.at(0.3);
          edge.draw(0.8);
          const cnt = s.label(() => {
            const n = Math.round(k.v);
            return `边 ${n} 倍，面积 **${n * n}** 倍`;
          }, [900, 96], { size: 52 });
          s.at(1);
          cnt.show();
          s.at('four', 0.2);
          k.to(2, 1.7, { ease: 'lin' });
          s.at('nine', 0.3);
          k.to(3, 2, { ease: 'lin' });
          s.at('why');
          const h = s.line(at(0, 0), at(3, 0), { c: 'green', w: 10 });
          const hx = O[0] + apex[0] * 3 * u;
          const v = s.line([hx, O[1]], [hx, O[1] - 3 * apex[1] * u], { c: 'pink', w: 8 });
          h.draw(0.8);
          v.draw(0.8, { delay: 0.9 });
          s.at('lens').group(h, v).hide(0.4);
          const put = (name, txt, x, c) => {
            s.at(name);
            s.label(txt, [x, 196], { size: 42, c }).pop();
          };
          put('l1', () => `线段 ×${Math.round(k.v)}`, 700, 'blue');
          put('l2', () => `面积 ×${Math.round(k.v) ** 2}`, 900, 'gold');
          put('l3', '角 不变', 1100, 'pink');
        },
      },
    ],
  };
};
