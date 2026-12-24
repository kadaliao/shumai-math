// 二次函数的图象与性质
// 核心画面：正方形的边一变，面积就是点的高度，划出抛物线；括号什么时候等于 0，最低点就在哪；抛出去的球沿对称轴对折，两边重合
export default ({ range, lerp }) => {
  const LC = 'blue'; // 抛物线
  const VC = 'gold'; // 顶点
  const AC = 'pink'; // a
  const HC = 'green'; // 括号里的
  const r1 = (v) => +v.toFixed(1) || 0;
  const neg = (v) => String(v).replace('-', '−');
  const nums = (g, xs, ys) => g.custom((ctx, { P, c, p }) => {
    ctx.fillStyle = c('dim', p);
    ctx.font = '27px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(neg(v), P([v, 0])[0], P([v, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(neg(v), P([0, v])[0] - 10, P([0, v])[1]);
  });
  const fly = (x) => 5 - ((x - 4) ** 2) / 4; // 球的路线：从 (0,1) 出发，(4,5) 最高，(8,1) 回到同样高度

  return {
    scenes: [
      {
        title: '停在最高点',
        say: '一个球，从 1 米高的手里抛出去。[fly]它越升越慢，[top]往前飞了 4 米，到了最高点，离地 5 米。[q]就让它停在这一刻。要落回 1 米的高度，还得往前飞多远？',
        draw(s) {
          const g = s.plane({ x: [-1.2, 10], y: [0, 5.7], box: [60, 24, 1120, 570], equal: true, ticks: false, axes: false, grid: false });
          s.at(0);
          const floor = g.line([-1.2, 0], [10, 0], { c: 'dim', w: 5 });
          floor.show(0.3);
          const man = s.person(g.P([-0.42, 0]), { h: 158, c: 'violet' });
          man.show(0.4);
          const x = s.num(0);
          const arm = g.line([-0.36, 0.98], [-0.08, 1], { c: 'violet', w: 9 });
          arm.show(0.4);
          const trail = g.param((t) => [t, fly(t)], [0, () => Math.max(0.001, x.v)], { c: LC, w: 6, dash: true });
          const ball = g.dot(() => [x.v, fly(x.v)], { c: 'orange', r: 20 });
          s.at(0.4).group(ball).pop(0.4);
          const one = g.line([0, 0], [0, 0.82], { c: 'dim', w: 4 });
          one.draw(0.5);
          g.label('$1$ 米', [0, 0.45], { dir: 'right', size: 40, gap: 12 }).show(0.4);
          s.at('fly', -0.3);
          trail.show(0.1);
          x.to(4, s.span('fly', 'top') + 0.5, { ease: 'lin' });
          s.at('top', 0.5);
          const h = g.line([4, 0], [4, 4.75], { c: VC, w: 5, dash: true });
          const across = g.arrow([0, 0.18], [4, 0.18], { c: HC, w: 6 });
          across.draw(0.8);
          g.label('$4$ 米', [2, 0.18], { dir: 'up', size: 46, c: HC, gap: 12 }).show(0.4, { delay: 0.4 });
          s.at('top', 2.2);
          h.draw(0.8);
          g.label('$5$ 米', [4, 2.9], { dir: 'right', size: 46, c: VC, gap: 14 }).show(0.4, { delay: 0.4 });
          s.at('q', 0.2);
          ball.pulse(0.8, { by: 1.4 });
          s.at('q', 1.8);
          const lvl = g.line([0, 1], [9.8, 1], { c: 'dim', w: 4, dash: true });
          lvl.draw(0.9);
          const go = g.arrow([4, 1], [9.4, 1], { c: HC, w: 6 });
          s.at('q', 3.2);
          go.draw(0.9);
          g.label('?', [6.7, 1], { dir: 'up', size: 90, c: HC, weight: 700, gap: 8 }).pop(0.5, { delay: 0.5 });
        },
        ask: { q: '从最高点落回 $1$ 米高，还要往前飞多远？', options: ['不到 $4$ 米：下落更快', '正好 $4$ 米', '超过 $4$ 米'], answer: 1, why: '上去的样子和下来的样子一模一样，两边都是 4 米。为什么会这样？先从最简单的式子看起。' },
      },
      {
        title: '面积画成高度',
        say: '最简单的式子是 {$y=x^2$|y 等于 x 的平方}。左边一个正方形，边长是 x；[area]它的面积有多大，右边的点就有多高。[grow]边长 1，2，3，面积 1，4，9，越涨越快，线就弯上去了。[neg]x 是负数呢？负 2 的平方也是 4，[sym]左右一模一样。这条线叫抛物线。',
        draw(s) {
          const x = s.num(1, { min: -3, max: 3, step: 0.1, label: '$x$', fmt: (v) => neg(r1(v)) });
          const hi = s.num(1);
          const lo = s.num(1);
          const g = s.plane({ x: [-3.5, 3.5], y: [0, 10], box: [600, 30, 620, 560], ticks: false, xstep: 1, ystep: 1 });
          const U = 105;
          const B = [110, 500];
          const S = () => Math.abs(x.v);
          s.at(0);
          const sq = s.rect(() => B[0], () => B[1] - S() * U, () => Math.max(1, S() * U), () => Math.max(1, S() * U), { c: LC, w: 6, fill: 0.3 });
          sq.pop(0.5);
          s.tex('y=x^2', [265, 90], { size: 76 }).show(0.4, { delay: 0.3 });
          // 小方格，看得见面积有几块
          const cells = s.custom((ctx, { c }) => {
            ctx.strokeStyle = c(LC, 0.7);
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let i = 1; i < S() - 0.02; i++) {
              ctx.moveTo(B[0] + i * U, B[1]);
              ctx.lineTo(B[0] + i * U, B[1] - S() * U);
              ctx.moveTo(B[0], B[1] - i * U);
              ctx.lineTo(B[0] + S() * U, B[1] - i * U);
            }
            ctx.stroke();
          });
          cells.show(0.3);
          const side = s.label(() => `边长 **${r1(S())}**`, () => [B[0] + (S() * U) / 2, B[1]], { dir: 'down', size: 44, c: HC, gap: 16 });
          side.show(0.4);
          s.at(1.6);
          g.show(0.5);
          nums(g, [-3, -2, -1, 1, 2, 3], [1, 4, 9]).show(0.5);
          s.at('area', -0.2);
          const area = s.label(() => `面积 **${+(r1(x.v) ** 2).toFixed(2)}**`, () => [B[0] + S() * U, B[1] - (S() * U) / 2], { dir: 'right', size: 44, c: LC, gap: 18 });
          area.show(0.4);
          const bar = g.line(() => [x.v, 0], () => [x.v, Math.max(0.01, x.v * x.v)], { c: LC, w: 12 });
          const pt = g.dot(() => [x.v, x.v * x.v], { c: VC, r: 16 });
          s.at('area', 1.2);
          bar.draw(0.8);
          pt.pop(0.4, { delay: 0.6 });
          const cv = g.param((t) => [t, t * t], [() => Math.min(lo.v, hi.v - 0.001), () => hi.v], { c: LC, w: 6 });
          s.at('grow', -0.6);
          cv.show(0.1);
          const step = (v, d, o) => { x.to(v, d, o); };
          s.at('grow', 0.9);
          step(2, 0.7);
          hi.to(2, 0.7);
          s.at('grow', 1.9);
          step(3, 0.8);
          hi.to(3, 0.8);
          s.at('neg', -0.2);
          step(0, 1, { ease: 'lin' });
          lo.to(0, 1, { ease: 'lin' });
          s.at('neg', 0.9);
          step(-2, 1, { ease: 'out' });
          lo.to(-2, 1, { ease: 'out' });
          s.at('sym', -0.3);
          step(-3, 0.7);
          lo.to(-3, 0.7);
          s.at('sym', 0.8);
          const axis = g.line([0, 0], [0, 9.9], { c: VC, w: 5, dash: true });
          axis.draw(0.7);
          s.wait(0.9);
          cv.pulse(0.9, { by: 1.8 });
          s.wait(1);
          x.to(2, 1.2);
        },
      },
      {
        title: '前面乘一个 a',
        say: '前面乘上一个数 a，[mul]每一处的高度就都乘 a。[two]a 是 2，处处高一倍，线变瘦了；[half]a 是二分之一，处处矮一半，线变胖了。[neg]a 变成负数，整条翻个身，开口朝下，[top]最低点成了最高点。',
        draw(s) {
          const a = s.num(1, { min: -2, max: 2, step: 0.5, label: '$a$', fmt: (v) => neg(r1(v)) });
          const g = s.plane({ x: [-4, 4], y: [-9, 9], box: [50, 18, 760, 604], ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          nums(g, [-3, -2, -1, 1, 2, 3], [-8, -6, -4, -2, 2, 4, 6, 8]).show(0.4);
          const base = g.curve((x) => x * x, [-4, 4], { c: 'dim', w: 4, dash: true });
          base.show(0.4);
          const f = (x) => a.v * x * x;
          const X = 1050;
          const co = () => (r1(a.v) === 1 ? '' : r1(a.v) === -1 ? '-' : r1(a.v));
          s.at(0.3);
          const cv = g.curve(f, [-4, 4], { c: LC, w: 7 });
          cv.draw(0.8);
          const fm = s.tex(() => (r1(a.v) === 0 ? 'y=\\pink{0}' : `y=\\pink{${co()}}x^2`), [X, 130], { size: 72 });
          fm.show(0.4);
          s.at('mul', -0.1);
          const bars = [-2, -1, 1, 2].map((x) => g.line([x, 0], () => [x, f(x)], { c: AC, w: 10 }));
          s.group(bars).draw(0.5, { gap: 0.15 });
          const word = s.label(() => {
            const v = Math.abs(r1(a.v));
            return v === 0 ? '成了一条直线' : v === 1 ? '跟 $y=x^2$ 一样胖' : v > 1 ? '比 $y=x^2$ 瘦' : '比 $y=x^2$ 胖';
          }, [X, 270], { size: 46, c: AC });
          const dir = s.label(() => (r1(a.v) === 0 ? '不是二次函数' : a.v > 0 ? '开口朝上' : '开口朝下'), [X, 355], { size: 46, c: LC });
          s.at('two', -0.1);
          a.to(2, 1.1);
          word.show(0.4, { delay: 0.7 });
          s.at('half', -0.1);
          a.to(0.5, 1.3);
          s.at('neg', -0.1);
          dir.show(0.4);
          a.to(-1, 1.9);
          s.at('top', -0.1);
          const v = g.dot(() => (r1(a.v) === 0 ? [0, 99] : [0, 0]), { c: VC, r: 16 });
          v.pop(0.4);
          s.label(() => (r1(a.v) === 0 ? '没有顶点' : a.v > 0 ? '顶点最低' : '顶点最高'), [X, 440], { size: 46, c: VC }).show(0.4, { delay: 0.3 });
          a.to(-2, 1.2, { delay: 0.9 });
        },
      },
      {
        title: '减 2，往哪边',
        say: '再来动一动括号里面。把 x 换成 x 减 2，[move]胖瘦不变，整条线会平移。[q]减 2，是往左挪，还是往右挪？',
        draw(s) {
          const g = s.plane({ x: [-6, 6], y: [-1, 8.3], box: [40, 16, 780, 604], equal: true, ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          nums(g, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], [2, 4, 6, 8]).show(0.4);
          const d = s.num(0);
          const cv = g.param((t) => [t + d.v, t * t], [-2.95, 2.95], { c: LC, w: 7, clip: true });
          s.at(0.2);
          cv.draw(0.8);
          const v = g.dot(() => [d.v, 0], { c: VC, r: 15 });
          v.pop(0.4, { delay: 0.6 });
          const X = 1050;
          const f0 = s.tex('y=x^2', [X, 150], { size: 66 });
          f0.show(0.4);
          s.at(2.2);
          f0.dim(0.4);
          const f1 = s.tex('y=(\\green{x-2})^2', [X, 270], { size: 66 });
          f1.write(0.8);
          s.at('move', 0.6);
          d.to(-2, 0.8);
          d.to(2, 1.1, { delay: 0.9 });
          d.to(0, 0.7, { delay: 2.1 });
          s.at('q', 0.4);
          const aL = g.arrow([-0.35, 7.6], [-3.4, 7.6], { c: HC, w: 9 });
          const aR = g.arrow([0.35, 7.6], [3.4, 7.6], { c: HC, w: 9 });
          aL.draw(0.5, { delay: 0.6 });
          aR.draw(0.5, { delay: 1.7 });
          g.label('?', [-4.1, 7.6], { size: 70, c: HC, weight: 700 }).pop(0.4, { delay: 1 });
          g.label('?', [4.1, 7.6], { size: 70, c: HC, weight: 700 }).pop(0.4, { delay: 2.1 });
        },
        ask: { q: '$y=(x-2)^2$ 是把 $y=x^2$ 往哪边平移？', options: ['往左 2 格：减就是往左', '往右 2 格'], answer: 1, why: '往右。别背“左加右减”，去找最低点：x 是几的时候，括号里才是 0？' },
      },
      {
        title: '括号什么时候是 0',
        say: '盯住最低点。平方最小就是 0，[zero]要看括号里什么时候是 0。[walk]x 从 0 走起，括号里是负 2，再走一步，负 1；[hit]走到 2，才等于 0，最低点就落在这儿。[h]减几，就要往右多走几步。[plus]换成加 1 呢？x 到负 1 就已经是 0 了，所以往左。',
        draw(s) {
          const h = s.num(2, { min: -4, max: 4, step: 1, label: '最低点的 $x$', fmt: (v) => neg(Math.round(v)) });
          const g = s.plane({ x: [-6, 6], y: [-1, 8.3], box: [40, 16, 780, 604], equal: true, ticks: false, xstep: 1, ystep: 1 });
          const X = 1050;
          s.at(0);
          g.show(0.3);
          nums(g, [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], [2, 4, 6, 8]).show(0.3);
          const base = g.curve((x) => x * x, [-3, 3], { c: 'dim', w: 4, dash: true });
          base.show(0.3);
          const inside = (v) => { const k = Math.round(v); return k === 0 ? 'x' : k > 0 ? `x-${k}` : `x+${-k}`; };
          const fm = s.tex(() => (Math.round(h.v) === 0 ? 'y=\\green{x}^2' : `y=(\\green{${inside(h.v)}})^2`), [X, 110], { size: 66 });
          fm.show(0.3);
          s.at('zero', -0.2);
          const z = s.tex(() => `\\green{${inside(h.v)}}=0`, [X, 225], { size: 58 });
          z.show(0.4);
          // 让 x 一步一步走过去，曲线跟着画出来
          const x = s.num(0);
          s.at('walk', -0.3);
          const rows = s.group(
            s.tex(() => `x=${r1(x.v)}`, [X, 340], { size: 56 }),
            s.tex(() => `\\green{x-2}=\\green{${r1(x.v - 2)}}`, [X, 420], { size: 56 }),
            s.tex(() => `y=\\blue{${+(r1(x.v - 2) ** 2).toFixed(2)}}`, [X, 500], { size: 56 }),
          );
          rows.show(0.4);
          const cv = g.param((t) => [t, (t - h.v) ** 2], [() => h.v - 2.95, () => h.v + 2.95], { c: LC, w: 7, clip: true });
          const seen = g.param((t) => [t, (t - 2) ** 2], [0, () => Math.max(0.001, x.v)], { c: LC, w: 7 });
          const foot = g.line(() => [x.v, 0], () => [x.v, Math.max(0.01, (x.v - 2) ** 2)], { c: HC, w: 5 });
          const pt = g.dot(() => [x.v, (x.v - 2) ** 2], { c: VC, r: 16 });
          s.group(seen, foot, pt).show(0.3);
          s.at('walk', 2.9);
          x.to(1, 0.8);
          s.at('hit', -0.1);
          x.to(2, 0.8);
          const v = g.dot(() => [h.v, 0], { c: VC, r: 17 });
          s.at('hit', 0.8);
          v.pop(0.4);
          v.pulse(0.8, { by: 1.6, delay: 0.5 });
          s.at('hit', 1.8);
          x.to(4.8, 1.2, { ease: 'lin' });
          cv.draw(1.2);
          s.at('h', -0.1);
          s.group(rows, seen, foot, pt).hide(0.3);
          const ans = s.tex(() => `x=\\gold{${Math.round(h.v)}}`, [X, 325], { size: 64 });
          ans.show(0.4);
          const way = s.label(() => { const k = Math.round(h.v); return k > 0 ? `往右 **${k}** 格` : k < 0 ? `往左 **${-k}** 格` : '没有动'; }, [X, 440], { size: 54, c: VC });
          way.show(0.4);
          const arr = g.arrow(() => [0, Math.abs(h.v) < 0.15 ? 99 : 7.7], () => [h.v, Math.abs(h.v) < 0.15 ? 98 : 7.7], { c: VC, w: 8 });
          const ax = g.line(() => [h.v, 0], () => [h.v, 8.1], { c: VC, w: 4, dash: true });
          s.group(ax, arr).show(0.4);
          s.at('h', 0.5);
          h.to(3, 0.9);
          s.at('plus', -0.1);
          h.to(-1, 1.7);
          s.wait(2.3);
          z.pulse(0.8, { by: 1.2 });
          s.wait(1.2);
          way.pulse(0.8, { by: 1.2 });
        },
      },
      {
        title: '顶点写在式子里',
        say: '括号外面再加一个数，[k]整条线上下搬。[vertex]这样写，顶点一眼就能读出来：横着看括号，竖着看外面。[gen]要是拆开写成 {$2x^2-8x+5$|2 x 平方减 8 x 加 5}，就看不出了。[do]办法是把它重新凑成平方，[same]线还是那条线，顶点又露出来了。',
        draw(s) {
          const k = s.num(0, { min: -4, max: 3, step: 1, label: '括号外的数', fmt: (v) => neg(Math.round(v)) });
          const K = () => Math.round(k.v);
          const tail = (v) => (v === 0 ? '' : v > 0 ? `+${v}` : `${v}`);
          const g = s.plane({ x: [-3, 7], y: [-4.6, 5.4], box: [50, 18, 602, 602], equal: true, ticks: false, xstep: 1, ystep: 1 });
          const X = 965;
          s.at(0);
          g.show(0.3);
          nums(g, [-2, -1, 1, 2, 3, 4, 5, 6], [-4, -2, 2, 4]).show(0.3);
          const cv = g.curve((x) => 2 * (x - 2) ** 2 + k.v, [-3, 7], { c: LC, w: 7 });
          cv.show(0.3);
          const v = g.dot(() => [2, k.v], { c: VC, r: 16 });
          v.show(0.3);
          const f = s.tex(() => `y=2(\\green{x-2})^2\\gold{${tail(K())}}`, [X, 90], { size: 66 });
          f.show(0.4);
          s.at('k', -0.4);
          k.to(3, 0.9);
          s.at('k', 0.7);
          k.to(-3, 1.3);
          s.at('vertex', 0.1);
          const vl = g.label(() => `$(\\green{2},\\gold{${K()}})$`, () => [3.05, k.v + 0.55], { dir: 'right', size: 50, gap: 4 });
          vl.show(0.4);
          const h1 = g.line([2, 5.3], () => [2, k.v], { c: HC, w: 4, dash: true });
          h1.draw(0.8, { delay: 1.8 });
          f.pulse(0.8, { by: 1.1, delay: 1.8 });
          v.pulse(0.8, { by: 1.6, delay: 3 });
          s.at('gen', 0.1);
          s.group(f, vl, v, h1).dim(0.2);
          const g1 = s.tex(() => `y=2x^2-8x${tail(8 + K())}`, [X, 220], { size: 60 });
          g1.write(0.9);
          s.at('do', -0.1);
          const g2 = s.tex(() => `y=2(x^2-4x+\\pink{4})-\\pink{8}${tail(8 + K())}`, [X, 325], { size: 46 });
          g2.write(1);
          const g3 = s.tex(() => `y=2(\\green{x-2})^2\\gold{${tail(K())}}`, [X, 430], { size: 66 });
          g3.write(0.9, { delay: 1.7 });
          s.at('same', -0.1);
          cv.signal(1.2, { c: 'ink' });
          s.group(f, vl, v, h1).undim(0.4);
          v.pulse(0.8, { by: 1.7, delay: 1.1 });
          s.label(() => `顶点 $(2,${K()})$`, [X, 540], { size: 52, c: VC }).show(0.4, { delay: 1.1 });
        },
      },
      {
        title: '把球的路线对折',
        say: '回到那个球，它的路线能写成这个式子。[a]前面是负数，开口朝下；[v]括号是 0，x 等于 4，这时最高，5 米。[fold]沿着这条竖线对折，两边正好重合：[ans]上去走了 4 米，下来也是 4 米，到 8 米远的地方，又回到 1 米高。[last]认准顶点和对称轴，整条线就都知道了。',
        draw(s) {
          const g = s.plane({ x: [-0.7, 9.1], y: [0, 5.8], box: [24, 76, 823, 487], equal: true, ticks: false, xstep: 1, ystep: 1 });
          const X = 1066;
          s.at(0);
          g.show(0.4);
          nums(g, range(1, 10), [1, 2, 3, 4, 5]).show(0.4);
          const m = s.num(0);
          const cv = g.param((t) => [t, fly(t)], [0, () => Math.max(0.001, m.v)], { c: LC, w: 7 });
          const ball = g.dot(() => [m.v, fly(m.v)], { c: 'orange', r: 18 });
          s.at(0.2).group(cv, ball).show(0.3);
          m.to(4, 1.4, { ease: 'out' });
          const f = s.tex('y=\\p{a}{\\pink{-\\tfrac14}}(\\p{h}{\\green{x-4}})^2+\\p{k}{\\gold{5}}', [X, 130], { size: 44 });
          f.write(1.1, { delay: 0.8 });
          s.at('a', 0.1);
          f.part('a').pulse(0.8, { by: 1.4 });
          s.label('开口朝下', [X, 240], { size: 46, c: AC }).show(0.4, { delay: 0.6 });
          s.at('v', -0.1);
          f.part('h').pulse(0.8, { by: 1.3 });
          const ax = g.line([4, 0], [4, 5.7], { c: VC, w: 5, dash: true });
          ax.draw(0.8, { delay: 0.5 });
          s.label('$x=4$ 时最高', [X, 325], { size: 46, c: HC }).show(0.4, { delay: 0.8 });
          f.part('k').pulse(0.8, { by: 1.4, delay: 2.2 });
          g.label('$(4,5)$', [4, 5], { dir: 'ur', size: 46, c: VC, gap: 18 }).show(0.4, { delay: 2.4 });
          // 左半边像翻书页一样翻到右边
          s.at('fold', -0.1);
          const t = s.num(-1);
          const half = g.param((u) => [4 + (4 - u) * t.v, fly(u)], [0, 4], { c: 'violet', w: 8 });
          half.show(0.3);
          t.to(1, 1.9, { delay: 0.3 });
          s.at('ans', 0.1);
          const lvl = g.line([0, 1], [8, 1], { c: 'dim', w: 4, dash: true });
          lvl.show(0.3);
          const L = g.arrow([0, 1], [4, 1], { c: HC, w: 7 });
          const R = g.arrow([4, 1], [8, 1], { c: HC, w: 7 });
          L.draw(0.7);
          g.label('$4$', [2, 1], { dir: 'up', size: 54, c: HC, gap: 10 }).show(0.3, { delay: 0.4 });
          s.at('ans', 1.6);
          half.hide(0.5);
          m.to(8, 1.7, { ease: 'in' });
          R.draw(0.8, { delay: 0.3 });
          g.label('$4$', [6, 1], { dir: 'up', size: 54, c: HC, gap: 10 }).show(0.3, { delay: 0.8 });
          const drop = g.line([8, 1], [8, 0], { c: 'orange', w: 5, dash: true });
          drop.draw(0.4, { delay: 1.8 });
          s.label('$x=8$ 时回到 $1$ 米', [X, 410], { size: 40, c: 'orange' }).show(0.4, { delay: 2 });
          s.at('last', 0.2);
          g.dot([4, 5], { c: VC, r: 17 }).pop(0.4);
          ax.pulse(0.9, { by: 1.8, delay: 0.6 });
          cv.signal(1.3, { c: 'ink', delay: 1.6 });
        },
      },
    ],
  };
};
