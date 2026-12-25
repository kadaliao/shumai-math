// 用导数证明不等式
// 核心画面：两条图象之间竖着拉一根弹簧，左右一挪就伸缩；弹簧的长度是一个新函数，它最短时也不小于 0，不等式就证完了
export default ({ PI, range, clamp, lerp }) => {
  const TOP = 'blue'; // e^x
  const LOW = 'green'; // x+1
  const LN = 'pink'; // ln x
  const LOW2 = 'violet'; // x-1
  const SPR = 'gold'; // 弹簧、差
  const E = Math.exp;
  const num = (v, d = 2) => String(+v.toFixed(d) || 0);

  /** 从 a 拉到 b 的弹簧（屏幕坐标），圈数固定，拉长了就稀 */
  const spring = (s, a, b, o = {}) => s.custom((ctx, { c, p }) => {
    const [x0, y0] = a();
    const [x1, y1] = b();
    const L = Math.hypot(x1 - x0, y1 - y0) * p;
    const an = Math.atan2(y1 - y0, x1 - x0);
    const n = o.n ?? 9;
    const w = Math.min(o.w ?? 17, 3 + L * 0.35);
    ctx.translate(x0, y0);
    ctx.rotate(an);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const e = Math.min(12, L * 0.12);
    ctx.lineTo(e, 0);
    for (let i = 0; i < n * 2; i++) ctx.lineTo(e + ((L - 2 * e) * (i + 0.5)) / (n * 2), i % 2 ? -w : w);
    ctx.lineTo(L - e, 0);
    ctx.lineTo(L, 0);
    for (const [lw, al] of [[14, 0.13], [Math.min(4.5, 1.6 + L * 0.03), 1]]) {
      ctx.strokeStyle = c(o.c ?? SPR, al);
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }, { c: o.c ?? SPR });

  const h = (x) => E(x) - x - 1;

  return {
    scenes: [
      {
        title: '试不完',
        say: '有人说：不管 x 是几，{$e^x$|e 的 x 次方}都不会比 x 加 1 小。[t1]试试 1：2.72 比 2，对。[t2]试试负 1：0.37 比 0，也对。[t3]试试 0.1：1.105 比 1.1，只差一丝。[inf]数有无穷多个，永远试不完。[q]会不会在哪个没试到的地方，就反过来了？',
        draw(s) {
          const g = s.plane({ x: [-2.6, 2], y: [-1.4, 5.4], box: [50, 20, 720, 610], xstep: 1, ystep: 1 });
          s.at(0);
          const eq = s.tex('\\blue{e^x}\\ge\\green{x+1}\\;?', [640, 300], { size: 110 });
          eq.show(0.4);
          eq.pulse(0.9, { by: 1.15, delay: 2.4 });
          s.at('t1', -1.1);
          eq.move([370, -200], 0.9);
          eq.scale(0.7, 0.9);
          g.show(0.4, { delay: 0.3 });
          const pair = (x, big = true) => [
            g.line([x, x + 1], [x, E(x)], { c: 'dim', w: big ? 4 : 2.5 }),
            g.dot([x, x + 1], { c: LOW, r: big ? 12 : 7 }),
            g.dot([x, E(x)], { c: TOP, r: big ? 12 : 7 }),
          ];
          const test = (m, x, a, b, y) => {
            s.at(m, 0.2);
            s.group(pair(x)).pop(0.4, { gap: 0.12 });
            s.at(m, 0.9);
            s.tex(`x=${x}:\\;\\blue{${a}}>\\green{${b}}`, [1010, y], { size: 50 }).show(0.4);
          };
          test('t1', 1, '2.72', '2', 230);
          test('t2', -1, '0.37', '0', 320);
          test('t3', 0.1, '1.105', '1.1', 410);
          s.at('inf', -0.1);
          const xs = [-2.4, -2.05, -1.7, -1.35, -0.7, 0.5, 0.75, 1.25, 1.45];
          xs.forEach((x, i) => s.group(pair(x, false)).show(0.3, { delay: i * 0.22 }));
          s.at('q');
          const band = g.rect(-0.55, -1.4, 0.5, 6.8, { c: 'red', w: 2, fill: 0.16, glow: 0 });
          band.show(0.5);
          s.label('？', [1010, 530], { size: 90, c: 'red', weight: 700 }).pop(0.5, { delay: 0.6 });
          band.pulse(1, { by: 2.5, delay: 1 });
        },
        ask: { q: '在没试到的地方，$e^x$ 会不会比 $x+1$ 小？', options: ['会，0 附近挨得这么近，总有地方交叉', '不会，最多碰一下', '说不准，只能一个一个试下去'], answer: 1, why: '光靠试，谁也不敢打包票。下面换一个问法，不用试就能说清楚。' },
      },
      {
        title: '拉一根弹簧',
        say: '把两边都画成图象，[spring]中间竖着拉一根弹簧。[len]它的长度，就是上面减下面，记作 h。[slide]左右挪一挪，弹簧跟着伸缩。[plot]把每一处的长度记到下面，就是一个新函数。[turn]原来要比两条曲线，现在只看一条：[low]它最低的地方，有没有掉到 0 下面？',
        draw(s) {
          const x = s.num(1.4, { min: -2.2, max: 1.5, step: 0.01, label: '弹簧的位置 $x$', fmt: (v) => v.toFixed(2) });
          const g = s.plane({ x: [-2.5, 1.8], y: [-1.5, 4.8], box: [60, 14, 740, 380], ticks: false, xstep: 1, ystep: 1 });
          const k = s.plane({ x: [-2.5, 1.8], y: [-0.55, 2.4], box: [60, 420, 740, 200], ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          g.curve(E, [-2.5, 1.56], { c: TOP, w: 6 }).draw(0.9);
          g.line([-2.5, -1.5], [1.8, 2.8], { c: LOW, w: 6 }).draw(0.9, { delay: 0.4 });
          g.label('$e^x$', [1.05, 3.9], { dir: 'left', size: 46, c: TOP, gap: 0 }).show(0.4, { delay: 0.7 });
          g.label('$x+1$', [1.25, 1.75], { dir: 'right', size: 46, c: LOW, gap: 4 }).show(0.4, { delay: 1 });
          s.at('spring', -0.2);
          const sp = spring(s, () => g.P([x.v, x.v + 1]), () => g.P([x.v, E(x.v)]));
          sp.draw(0.6);
          s.group(g.dot(() => [x.v, x.v + 1], { c: LOW, r: 10 }), g.dot(() => [x.v, E(x.v)], { c: TOP, r: 10 })).show(0.3);
          s.at('len', 0.1);
          s.tex('\\gold{h(x)}=\\blue{e^x}-(\\green{x+1})', [1040, 110], { size: 48 }).write(0.9);
          s.tex(() => `\\gold{h}=${num(h(x.v))}`, [1040, 220], { size: 64 }).show(0.4, { delay: 1 });
          s.at('slide', -0.2);
          x.to(0.4, 1.1);
          x.to(-2.2, 1.7, { delay: 1.2 });
          const far = s.num(-2.2);
          s.at('plot', -0.4);
          k.show(0.4);
          k.label('$h$', [0, 2.4], { dir: 'dr', size: 36, c: SPR, gap: 4 }).show(0.4);
          k.curve(h, [-2.2, () => Math.max(-2.19, far.v)], { c: SPR, w: 6 }).show(0.2);
          s.line(() => k.P([x.v, 0]), () => k.P([x.v, h(x.v)]), { c: SPR, w: 5 }).show(0.3);
          k.dot(() => [x.v, h(x.v)], { c: 'ink', r: 10 }).show(0.3);
          const d = Math.max(3.2, s.span('plot', 'turn') - 0.4);
          s.at('plot', 0.2);
          x.to(1.45, d, { ease: 'lin' });
          far.to(1.45, d, { ease: 'lin' });
          s.at('low', -0.4);
          x.to(-0.4, 1.5);
          s.at('low', 0.4);
          s.label('最低处 $\\ge0$？', [1040, 520], { size: 54, c: SPR }).pop(0.5);
          k.line([-2.5, 0], [1.8, 0], { c: 'red', w: 5 }).draw(1);
        },
      },
      {
        title: '两头赛跑',
        say: '弹簧什么时候最短？盯住两头。[low]下面这头走直线，往右 1，就升高 1。[up]上面这头走曲线，升得多快，要看导数，[der]还是{$e^x$|e 的 x 次方}。[neg]在 0 的左边，上头爬得慢，弹簧越缩越短；[pos]过了 0，上头爬得快，弹簧越拉越长。[zero]正好在 0 处最短，长度是 0。[ans]最短都不小于 0，别处更不会。这就证完了。',
        draw(s) {
          const x = s.num(-1.8, { min: -2.2, max: 1.4, step: 0.01, label: '弹簧的位置 $x$', fmt: (v) => v.toFixed(2) });
          const g = s.plane({ x: [-2.5, 1.9], y: [-1.5, 5], box: [50, 20, 720, 610], ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          g.curve(E, [-2.5, 1.6], { c: TOP, w: 5 }).show(0.4);
          g.line([-2.5, -1.5], [1.9, 2.9], { c: LOW, w: 5 }).show(0.4);
          spring(s, () => g.P([x.v, x.v + 1]), () => g.P([x.v, E(x.v)])).show(0.4);
          s.group(g.dot(() => [x.v, x.v + 1], { c: LOW, r: 11 }), g.dot(() => [x.v, E(x.v)], { c: TOP, r: 11 })).show(0.3);
          s.at(0.7);
          x.to(-1.3, 1.6);
          // 速度：往右走 1 会升高多少，画成右边两根柱子和图上的箭头
          const BY = 500;
          const U = 78;
          const pole = (cx, v, c, name, m, off) => {
            s.at(m, off);
            s.rect(cx - 62, () => BY - v() * U, 124, () => v() * U, { c, fill: 0.5, w: 3, glow: 0 }).show(0.5);
            s.label(() => `$${num(v())}$`, () => [cx, BY - v() * U], { dir: 'up', size: 44, c, gap: 4 }).show(0.4);
            s.label(name, [cx, BY], { dir: 'down', size: 34, c, gap: 8 }).show(0.4);
          };
          s.at('low', -0.1);
          s.line([850, BY], [1230, BY], { c: 'dim', w: 3 }).show(0.4);
          g.arrow(() => [x.v, x.v + 1], () => [x.v + 0.62, x.v + 1.62], { c: LOW, w: 8 }).draw(0.5);
          pole(945, () => 1, LOW, '下头', 'low', 0.4);
          g.arrow(() => [x.v, E(x.v)], () => [x.v + 0.62, E(x.v) * 1.62], { c: TOP, w: 8 }).draw(0.5, { delay: Math.max(0.1, s.span('low', 'up') - 0.5) });
          pole(1135, () => E(x.v), TOP, '上头 $e^x$', 'up', 0.4);
          s.at('der', 0.2);
          s.tex("h'(x)=\\blue{e^x}-\\green{1}", [1040, 66], { size: 54 }).show(0.4);
          s.at('neg', -0.2);
          x.to(-2, 0.7);
          x.to(-0.25, Math.max(2, s.span('neg', 'pos') - 0.9), { delay: 0.8, ease: 'lin' });
          const word = s.label(() => (Math.abs(x.v) < 0.03 ? '一样快：最短' : x.v < 0 ? '上头慢：在缩短' : '上头快：在拉长'), [1040, 595], { size: 46, c: SPR });
          word.show(0.4);
          s.at('pos', 0);
          x.to(1.35, Math.max(1.8, s.span('pos', 'zero') - 0.4), { ease: 'lin' });
          s.at('zero', -0.2);
          x.to(0, 1.3);
          s.at('zero', 1.3);
          const o = g.dot([0, 1], { c: SPR, r: 17 });
          o.pop(0.5);
          g.label('$h=0$', [0, 1], { dir: 'dr', size: 48, c: SPR, gap: 20 }).show(0.4);
          s.at('ans', 0.2);
          x.to(-1.7, 1.2);
          x.to(1.2, 1.7, { delay: 1.3 });
          x.to(0, 1.1, { delay: 3.1 });
        },
      },
      {
        title: '一条走廊',
        say: '把整张图沿着这条斜线翻过来，[ln]曲线成了自然对数，直线成了 x 减 1。[le]谁高谁低也跟着翻：{$\\ln x$|自然对数 x}不超过 x 减 1。[corr]两条直线摆在一起，像一条走廊，竖着量，处处宽 2。[out]一条曲线在走廊上面，一条在走廊下面，[big]从这头拉到那头的弹簧，起码也有 2 那么长。',
        draw(s) {
          const g = s.plane({ x: [-2.7, 4.3], y: [-2.7, 4.3], box: [50, 12, 620, 620], equal: true, ticks: false, xstep: 1, ystep: 1 });
          const k = s.num(0);
          const x = s.num(1.2, { min: 0.1, max: 1.4, step: 0.01, label: '弹簧的位置 $x$', fmt: (v) => v.toFixed(2) });
          s.at(0);
          g.show(0.4);
          const c1 = g.curve(E, [-2.7, 1.459], { c: TOP, w: 6 });
          const l1 = g.line([-2.7, -1.7], [3.3, 4.3], { c: LOW, w: 5 });
          s.group(c1, l1).show(0.4);
          const mir = g.line([-2.7, -2.7], [4.3, 4.3], { c: 'dim', w: 3, dash: true });
          s.at(0.8);
          mir.draw(0.8);
          // 对折：每个点沿垂直于镜子的方向走到对面
          const flip = (p) => [lerp(p[0], p[1], k.v), lerp(p[1], p[0], k.v)];
          const c2 = g.path(() => range(121).map((i) => { const u = -2.7 + (4.159 * i) / 120; return flip([u, E(u)]); }), { c: LN, w: 6, clip: true });
          const l2 = g.path(() => [flip([-2.7, -1.7]), flip([3.3, 4.3])], { c: LOW2, w: 5, clip: true });
          s.at('ln', -1.6);
          s.group(c2, l2).show(0.3);
          k.to(1, 1.9, { delay: 0.2 });
          s.at('ln', 0.6);
          g.label('$\\ln x$', [3.9, 1.36], { dir: 'down', size: 40, c: LN, gap: 8 }).show(0.4);
          g.label('$e^x$', [1.05, 2.86], { dir: 'left', size: 40, c: TOP, gap: 18 }).show(0.4);
          s.at('ln', 1.6);
          g.label('$x-1$', [3.62, 1.95], { size: 36, c: LOW2 }).show(0.4);
          s.at('le', -0.1);
          const e1 = s.tex('\\blue{e^x}\\ge\\green{x+1}', [980, 90], { size: 56 });
          const e2 = s.tex('\\pink{\\ln x}\\le\\violet{x-1}', [980, 180], { size: 56 });
          s.group(e1, e2).show(0.5, { gap: 0.7 });
          s.at('corr', -0.1);
          mir.hide(0.3);
          const hall = g.poly([[-1.7, -0.7], [3.3, 4.3], [4.3, 4.3], [4.3, 3.3], [-1.7, -2.7]], { w: 0, fill: 0.16, c: 'ink' });
          hall.show(0.6);
          s.at('corr', 1.8);
          const w1 = s.num(-1);
          const rod = g.line(() => [w1.v, w1.v - 1], () => [w1.v, w1.v + 1], { c: 'ink', w: 6 });
          rod.show(0.3);
          const two = g.label('$2$', () => [w1.v, w1.v], { dir: 'left', size: 46, gap: 12 });
          two.show(0.3);
          w1.to(2.6, 2);
          s.at('out', 0.3);
          s.group(rod, two).hide(0.4);
          c1.pulse(0.8, { by: 1.8 });
          c2.pulse(0.8, { by: 1.8, delay: 1.5 });
          s.at('big', -0.2);
          spring(s, () => g.P([x.v, Math.log(x.v)]), () => g.P([x.v, E(x.v)])).draw(0.6);
          s.group(g.dot(() => [x.v, Math.log(x.v)], { c: LN, r: 10 }), g.dot(() => [x.v, E(x.v)], { c: TOP, r: 10 })).show(0.3);
          s.tex('\\blue{e^x}-\\pink{\\ln x}', [980, 320], { size: 60 }).show(0.4, { delay: 0.4 });
          s.tex(() => `=\\gold{${num(E(x.v) - Math.log(x.v))}}`, [980, 420], { size: 72 }).show(0.4, { delay: 0.4 });
          x.to(0.2, 1.8, { delay: 0.5 });
          x.to(1.1, 1.4, { delay: 2.4 });
        },
        ask: { q: '这根弹簧，最短能不能正好等于 2？', options: ['能，两头都贴住墙就行', '不能，两头没法同时贴墙'], answer: 1, why: '上面的曲线只在一个地方贴墙，下面的也是。去看看它们各自贴在哪里。' },
      },
      {
        title: '必须是同一个 x',
        say: '[p0]上头只在 0 处贴墙，[p1]下头只在 1 处贴墙。[both]弹簧是竖着的，两头是同一个 x，顾得了这边，顾不了那边，所以总比 2 长。[skew]最常见的错，就是斜着拉：拿上面最低的，去比下面最高的。[bad]0.14 比 2.5 小，难道不等式就错了？[why2]没错，它们根本不在同一个 x。[end2]要证谁高谁低，就竖着拉根弹簧，找它最短的一刻。',
        draw(s) {
          const g = s.plane({ x: [-2.7, 4.3], y: [-2.7, 4.3], box: [50, 12, 620, 620], equal: true, ticks: false, xstep: 1, ystep: 1 });
          const x = s.num(1.1);
          s.at(0);
          g.show(0.3);
          const lnc = g.curve(Math.log, [0.067, 4.3], { c: LN, w: 6 });
          const l2 = g.line([-1.7, -2.7], [4.3, 3.3], { c: LOW2, w: 5 });
          const hall = g.poly([[-1.7, -0.7], [3.3, 4.3], [4.3, 4.3], [4.3, 3.3], [-1.7, -2.7]], { w: 0, fill: 0.13, c: 'ink' });
          const c1 = g.curve(E, [-2.7, 1.459], { c: TOP, w: 6 });
          const l1 = g.line([-2.7, -1.7], [3.3, 4.3], { c: LOW, w: 5 });
          s.group(lnc, l2, hall, c1, l1).show(0.4);
          const sp = spring(s, () => g.P([x.v, Math.log(x.v)]), () => g.P([x.v, E(x.v)]));
          sp.show(0.4);
          const ln = s.tex('\\blue{e^x}-\\pink{\\ln x}', [980, 100], { size: 60 });
          const ln2 = s.tex(() => `=\\gold{${num(E(x.v) - Math.log(x.v))}}`, [980, 200], { size: 72 });
          s.group(ln, ln2).show(0.4);
          s.at('p0', 0.4);
          const a = g.dot([0, 1], { c: TOP, r: 15 });
          a.pop(0.5);
          a.pulse(0.8, { by: 1.6, delay: 0.5 });
          const la = g.label('$x=0$', [0, 1], { dir: 'ul', size: 40, c: TOP, gap: 14 });
          la.show(0.4, { delay: 0.3 });
          s.at('p1', 0.2);
          const b = g.dot([1, 0], { c: LN, r: 15 });
          b.pop(0.5);
          b.pulse(0.8, { by: 1.6, delay: 0.5 });
          const lb = g.label('$x=1$', [1, 0], { dir: 'dr', size: 40, c: LN, gap: 14 });
          lb.show(0.4, { delay: 0.3 });
          s.at('both', -0.1);
          x.to(0.12, 1.2);
          x.to(1, 1.4, { delay: 1.4 });
          x.to(0.57, 1, { delay: 3 });
          s.at('both', 3.6);
          const gt = s.tex('>2', [980, 300], { size: 80, c: SPR });
          gt.pop(0.5);
          // 斜着比
          s.at('skew', -0.2);
          s.group(lnc, l2, hall, a, b, la, lb, sp).hide(0.4);
          s.group(ln, ln2, gt).hide(0.4);
          const seg = s.label('$x$ 从 $-2$ 到 $1.5$', [980, 240], { size: 44, c: 'dim' });
          seg.show(0.4, { delay: 0.5 });
          const lo = g.dot([-2, E(-2)], { c: TOP, r: 13 });
          lo.pop(0.4, { delay: 1.2 });
          const hi = g.dot([1.5, 2.5], { c: LOW, r: 13 });
          hi.pop(0.4, { delay: 2.4 });
          const sk = spring(s, () => g.P([-2, E(-2)]), () => g.P([1.5, 2.5]), { c: 'red' });
          sk.draw(0.9, { delay: 2.7 });
          s.at('bad', -0.1);
          const w = s.tex('\\blue{0.14}<\\green{2.5}\\;?', [980, 120], { size: 64, c: 'red' });
          w.show(0.4);
          s.at('why2', -0.1);
          sk.color('red');
          const v1 = g.line([-2, -2.7], [-2, 4.3], { c: 'dim', w: 3, dash: true });
          const v2 = g.line([1.5, -2.7], [1.5, 4.3], { c: 'dim', w: 3, dash: true });
          s.group(v1, v2).draw(0.6, { gap: 0.3 });
          const n1 = g.label('$x=-2$', [-2, -1.9], { dir: 'right', size: 38, gap: 10, bg: true });
          const n2 = g.label('$x=1.5$', [1.5, -1.9], { dir: 'right', size: 38, gap: 10, bg: true });
          s.group(n1, n2).show(0.4, { gap: 0.3 });
          // 收尾：竖直的弹簧回来
          s.at('end2', -0.2);
          s.group(sk, lo, hi, v1, v2, n1, n2, w, seg).hide(0.4);
          const y = s.num(-2, { min: -2.2, max: 1.4, step: 0.01, label: '弹簧的位置 $x$', fmt: (v) => v.toFixed(2) });
          spring(s, () => g.P([y.v, y.v + 1]), () => g.P([y.v, E(y.v)])).show(0.4, { delay: 0.3 });
          s.group(g.dot(() => [y.v, y.v + 1], { c: LOW, r: 10 }), g.dot(() => [y.v, E(y.v)], { c: TOP, r: 10 })).show(0.3, { delay: 0.3 });
          y.to(1.3, 1.8, { delay: 0.5 });
          y.to(0, 1.5, { delay: 2.4 });
          s.tex(() => `\\gold{h}=${num(h(y.v))}`, [980, 170], { size: 72 }).show(0.4, { delay: 0.5 });
          s.tex('\\blue{e^x}\\ge\\green{x+1}', [980, 310], { size: 72 }).show(0.5, { delay: 2.8 });
        },
      },
    ],
  };
};
