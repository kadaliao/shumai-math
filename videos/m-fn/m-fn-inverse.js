// 反比例函数
// 核心画面：面积定死是 6 的长方形，一个角在动，角尖划出双曲线；x = 0 是一堵墙，把它隔成两支
export default ({ PI, range, lerp }) => {
  const XC = 'green';
  const YC = 'pink';
  const KC = 'gold'; // 面积，也就是 k
  const LC = 'blue'; // 曲线
  const r2 = (v) => +v.toFixed(2) || 0;
  const r1 = (v) => +v.toFixed(1) || 0;
  const nums = (g, xs, ys) => g.custom((ctx, { P, c, p }) => {
    const t = (v) => String(v).replace('-', '−');
    ctx.fillStyle = c('dim', p);
    ctx.font = '27px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(t(v), P([v, 0])[0], P([v, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(t(v), P([0, v])[0] - 10, P([0, v])[1]);
  });
  /** 只有第一象限的坐标系：放长方形用 */
  const corner = (s) => {
    const g = s.plane({ x: [0, 8.7], y: [0, 8.7], box: [90, 34, 574, 574], equal: true, ticks: false, xstep: 1, ystep: 1 });
    g.all = s.group(g.axes, nums(g, range(1, 9), range(1, 9)), g.label('$x$', [8.7, 0], { dir: 'right', size: 36, c: XC, gap: 8 }), g.label('$y$', [0, 8.7], { dir: 'right', size: 36, c: YC, gap: 14 }));
    return g;
  };
  /** 四个象限都在的坐标系 */
  const full = (s, ys = [-6, -4, -2, 2, 4, 6]) => {
    const g = s.plane({ x: [-10, 10], y: [-7, 7], box: [40, 18, 860, 602], equal: true, ticks: false, xstep: 1, ystep: 1 });
    g.all = s.group(g.axes, nums(g, [-8, -6, -4, -2, 2, 4, 6, 8], ys));
    return g;
  };
  const branch = (g, k, sg, o = {}) => g.curve((x) => k / x, sg > 0 ? [Math.abs(k) / 7.2, 10] : [-10, -Math.abs(k) / 7.2], { c: LC, w: 7, ...o });

  return {
    scenes: [
      {
        title: '越擀越长',
        say: '一块面团，擀成长方形，面积是 6。[two]长 2，宽 3；[three]往长里擀，长 3，宽 2；[six]再擀，长 6，宽只剩 1。[more]要是不停地擀下去，没完没了，[q]宽会不会有一天变成 0？',
        draw(s) {
          const x = s.num(2);
          const U = 95;
          const C = [640, 310];
          const L = () => C[0] - (x.v * U) / 2;
          const T = () => C[1] - (3 / x.v) * U;
          const body = s.rect(L, T, () => x.v * U, () => (6 / x.v) * U, { c: KC, w: 5, fill: 0.35 });
          s.at(0);
          body.pop(0.6);
          s.label('面积 **6**', C, { size: 42, c: KC }).show(0.4, { delay: 0.4 });
          s.at('two', -0.3);
          const lx = s.label(() => `长 **${r1(x.v)}**`, () => [C[0], T() + (6 / x.v) * U], { dir: 'down', size: 48, c: XC, gap: 16 });
          const ly = s.label(() => `宽 **${r1(6 / x.v)}**`, () => [L(), C[1]], { dir: 'left', size: 48, c: YC, gap: 18 });
          lx.show(0.4);
          ly.show(0.4, { delay: 0.5 });
          s.at('three', 0.3);
          x.to(3, 1);
          s.at('six', 0.2);
          x.to(6, 1.3);
          // 擀面杖跟着边走
          const pin = s.custom((ctx, { c }) => {
            const e = L() + x.v * U;
            ctx.strokeStyle = c('orange');
            ctx.lineCap = 'round';
            ctx.lineWidth = 26;
            ctx.beginPath();
            ctx.moveTo(e + 30, C[1] - 90);
            ctx.lineTo(e + 30, C[1] + 90);
            ctx.stroke();
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(e + 30, C[1] - 125);
            ctx.lineTo(e + 30, C[1] + 125);
            ctx.stroke();
          });
          s.at('three', -0.2);
          pin.show(0.3);
          s.at('more');
          x.to(10, Math.max(2.4, s.span('more', 'q') + 0.6), { ease: 'lin' });
          s.at('q', 1);
          s.label('宽 $=0$ ?', [640, 520], { size: 72, c: YC }).pop(0.5);
          ly.pulse(0.9, { by: 1.25, delay: 0.6 });
        },
        ask: { q: '一直拉长，宽会变成 0 吗？', options: ['会，拉得够长就变成 0', '不会，再长也剩一点点'], answer: 1, why: '宽要是 0，面积就成了 0。可面积一直是 6，所以宽再小，也得剩一点。' },
      },
      {
        title: '角尖划出一条线',
        say: '把它靠到坐标系的角落里，[lab]长是 x，宽是 y。[trace]长方形变来变去，盯住这个角尖：它划出了一条弯弯的线。[prod]线上随便停在哪，横乘竖都是 6。[eq]写成式子，{$y=\\frac6x$|y 等于 x 分之 6}。[name]两个量的乘积不变，就叫反比例函数。',
        draw(s) {
          const x = s.num(3, { min: 0.75, max: 8, step: 0.05, label: '长 $x$', fmt: (v) => String(r2(v)) });
          const g = corner(s);
          const y = () => 6 / x.v;
          s.at(0);
          g.all.show(0.4);
          const body = g.rect(0, 0, () => x.v, y, { c: KC, w: 5, fill: 0.3 });
          s.at(0.2);
          body.pop(0.6);
          const area = g.label('**6**', () => [x.v / 2, y() / 2], { size: 48, c: KC });
          area.show(0.4);
          const X = 975;
          s.at('lab', -0.1);
          const bx = g.line([0, 0], () => [x.v, 0], { c: XC, w: 9 });
          const by = g.line([0, 0], () => [0, y()], { c: YC, w: 9 });
          s.group(bx, by).draw(0.6, { gap: 0.6 });
          const tx = s.tex(() => `\\green{x}=${r2(x.v)}`, [X, 130], { size: 58 });
          const ty = s.tex(() => `\\pink{y}=${r2(y())}`, [X, 215], { size: 58 });
          s.group(tx, ty).show(0.4, { gap: 0.6 });
          s.at('trace', -0.2);
          const tip = g.dot(() => [x.v, y()], { c: LC, r: 15 });
          tip.pop(0.4);
          x.to(0.75, 1.2);
          s.at('trace', 1.2);
          const seen = s.num(0.75); // 曲线画到哪里
          const cv = g.param((t) => [t, 6 / t], [0.75, () => Math.max(0.751, seen.v)], { c: LC, w: 7 });
          cv.show(0.2);
          x.to(8, s.span('trace', 'prod') - 1.3, { ease: 'lin' });
          seen.to(8, s.span('trace', 'prod') - 1.3, { ease: 'lin' });
          s.at('prod', 0.1);
          x.to(2, 0.9);
          const pr = s.tex(() => `\\green{${r2(x.v)}}\\times\\pink{${r2(y())}}${Math.abs(r2(x.v) * r2(y()) - 6) < 1e-9 ? '=' : '\\approx'}\\gold{6}`, [X, 325], { size: 54 });
          pr.show(0.4);
          s.at('prod', 1.5);
          x.to(1, 0.8);
          s.wait(1);
          x.to(6, 1);
          s.at('eq');
          const f = s.tex('y=\\dfrac{\\gold{6}}{x}', [X, 480], { size: 84 });
          f.write(0.9);
          s.at('name', 0.2);
          x.to(1.5, 1.4);
          area.pulse(0.8, { by: 1.4, delay: 1.4 });
          s.wait(2.1);
          x.to(4, 1.2);
        },
      },
      {
        title: '先陡后平',
        say: '它可不像直线那样匀匀地降。[a]长从 1 变到 2，宽一下少了 3；[b]长从 3 变到 6，宽才少 1。[far]越往右越平：长到 600，宽还有 0.01，就是碰不到横轴。[zero]往左呢？x 越接近 0，线蹿得越高；[none]x 等于 0，分母是 0，根本没有这个点。',
        draw(s) {
          const g = corner(s);
          s.at(0);
          g.all.show(0.3);
          const cv = g.param((t) => [t, 6 / t], [0.7, 8.6], { c: LC, w: 7 });
          s.at(0.2);
          cv.draw(1);
          const X = 975;
          const drop = (a, b, col) => {
            const h = g.arrow([a, 6 / a], [b, 6 / a], { c: XC, w: 6 });
            const v = g.arrow([b, 6 / a], [b, 6 / b + 0.06], { c: YC, w: 7 });
            return { h, v, all: s.group(h, v), col };
          };
          const chg = (a, b, y) => s.label(`长 $${a}\\to${b}$，宽少 **${r1(6 / a - 6 / b)}**`, [X, y], { size: 46, c: YC });
          s.at('a', 0.2);
          const d1 = drop(1, 2);
          d1.all.draw(0.6, { gap: 0.6 });
          chg(1, 2, 120).show(0.4, { delay: 1.2 });
          s.at('b', 0.2);
          const d2 = drop(3, 6);
          d2.all.draw(0.7, { gap: 0.7 });
          chg(3, 6, 200).show(0.4, { delay: 1.3 });
          s.at('far');
          s.group(d1.all, d2.all).hide(0.4);
          cv.signal(1.5, { c: 'ink' });
          const rows = [['长 $x$', '宽 $y$'], ['$6$', '$1$'], ['$60$', '$0.1$'], ['$600$', '$0.01$']];
          const tb = s.table(rows, { at: [X, 420], cell: [170, 66], lab: { size: 40 }, color: (i, j) => [XC, YC][j] });
          tb.frame(0.4);
          range(4).forEach((i) => tb.row(i).show(0.3, { delay: 0.3 + 0.55 * i }));
          const gap = g.line([8, 0], [8, 0.75], { c: 'red', w: 7 });
          gap.draw(0.5, { delay: 2.2 });
          gap.pulse(0.8, { by: 1.8, delay: 2.9 });
          s.at('zero');
          gap.hide(0.3);
          cv.signal(1.3, { c: 'ink', back: true });
          const m = s.num(3);
          const run = g.dot(() => [m.v, 6 / m.v], { c: LC, r: 15 });
          run.show(0.3);
          m.to(0.705, 1.6);
          s.at('none');
          const wall = g.line([0, 0], [0, 8.6], { c: 'red', w: 10 });
          wall.draw(0.8);
          run.hide(0.4);
          g.label('$x\\ne0$', [0.45, 7.9], { dir: 'right', size: 56, c: 'red', gap: 60 }).pop(0.5, { delay: 0.7 });
        },
      },
      {
        title: '墙那边还有一支',
        say: '面团的长不会是负数，可式子里的 x 能取负数。[neg]x 是负 2，y 就是负 3，负负得正，乘积还是 6。[left]让它也走一趟，左下角又划出一支。[turn]把右边那支绕原点转半圈，正好盖上去。[two]两支合起来，叫双曲线，[wall]中间永远隔着一堵墙。',
        draw(s) {
          const g = full(s);
          s.at(0);
          g.all.show(0.4);
          const R = branch(g, 6, 1);
          s.at(0.2);
          R.draw(0.9);
          const x = s.num(-2);
          const X = 1085;
          s.at('neg', 0.2);
          const body = g.poly([[0, 0], () => [x.v, 0], () => [x.v, 6 / x.v], () => [0, 6 / x.v]], { c: KC, w: 4, fill: 0.25 });
          const tip = g.dot(() => [x.v, 6 / x.v], { c: LC, r: 14 });
          body.show(0.5);
          tip.pop(0.5);
          const tx = s.tex(() => `\\green{x}=${r1(x.v)}`, [X, 90], { size: 52 });
          const ty = s.tex(() => `\\pink{y}=${r1(6 / x.v)}`, [X, 165], { size: 52 });
          const pr = s.tex('\\green{x}\\,\\pink{y}=\\gold{6}', [X, 250], { size: 58 });
          s.group(tx, ty).show(0.4, { gap: 0.6 });
          pr.show(0.4, { delay: 1.8 });
          s.at('left', -0.2);
          x.to(-0.86, 0.8);
          s.at('left', 0.7);
          const seen = s.num(-0.86);
          const Lb = g.param((t) => [t, 6 / t], [() => Math.min(-0.861, seen.v), -0.86], { c: LC, w: 7 });
          Lb.show(0.1);
          x.to(-10, s.span('left', 'turn') - 1, { ease: 'lin' });
          seen.to(-10, s.span('left', 'turn') - 1, { ease: 'lin' });
          s.at('turn', -0.2);
          s.group(body, tip).hide(0.3);
          s.group(tx, ty, pr).dim(0.35);
          s.at('turn');
          const ghost = branch(g, 6, 1, { c: 'violet', w: 9 });
          ghost.show(0.2);
          ghost.turn(PI, 2, { about: [0, 0] });
          g.dot([0, 0], { c: 'violet', r: 11 }).pop(0.4);
          s.at('two');
          ghost.hide(0.4);
          s.group(R, Lb).pulse(0.9, { by: 1.9 });
          s.label('双曲线', [X, 400], { size: 60, c: LC, weight: 700 }).pop(0.5);
          s.at('wall', -0.1);
          const w = g.line([0, -7], [0, 7], { c: 'red', w: 10 });
          w.draw(0.8);
          s.label('$x=0$', [X, 490], { size: 52, c: 'red' }).show(0.4, { delay: 0.4 });
          w.pulse(0.9, { by: 1.7, delay: 1 });
        },
        ask: { q: '$y=\\frac6x$ 里，$x$ 从 $-1$ 增大到 $1$，$y$ 变大还是变小？', options: ['变小：$y$ 随 $x$ 的增大而减小', '变大：从 $-6$ 变成 $6$'], answer: 1, why: '代进去算一算：$x=-1$ 时 $y=-6$，$x=1$ 时 $y=6$。为什么跟“越来越小”对不上？接着看。' },
      },
      {
        title: '别跨过那堵墙',
        say: '常听人说，这里 y 随 x 的增大而减小。[l]沿左边这支走，越走越低，对；[r]沿右边这支走，也越走越低，对。[jump]可是跨过墙呢？x 从负 1 到 1，[up]y 从负 6 一下跳到 6，反而变大了！[each]所以前面一定要加上半句：在每个象限内。',
        draw(s) {
          const g = full(s, [-4, -2, 2, 4, 6]);
          s.at(0);
          g.all.show(0.3);
          const R = branch(g, 6, 1);
          const L = branch(g, 6, -1);
          s.group(R, L).show(0.3);
          const wall = g.line([0, -7], [0, 7], { c: 'red', w: 6 });
          wall.show(0.3);
          const X = 1085;
          s.at(0.6);
          const rule = s.label('$x$ 变大，$y$ 变小', [X, 100], { size: 42 });
          rule.show(0.4);
          const walk = (key, a, b, next) => {
            const m = s.num(a);
            const d = g.dot(() => [m.v, 6 / m.v], { c: XC, r: 16 });
            const tr = g.param((t) => [t, 6 / t], [a, () => m.v], { c: XC, w: 11 });
            const at = s.tex(() => `(\\green{${r1(m.v)}},\\pink{${r1(6 / m.v)}})`, [X, 210], { size: 54 });
            s.at(key, -0.1);
            s.group(tr, d, at).show(0.3);
            m.to(b, s.span(key, next) - 0.7, { ease: 'io' });
            return { all: s.group(tr, d, at), ok: s.label('✓', [X, 300], { size: 66, c: XC, weight: 700 }) };
          };
          const w1 = walk('l', -9, -0.95, 'r');
          s.at('r', -0.7);
          w1.ok.pop(0.3);
          s.at('r', -0.1);
          w1.all.hide(0.2);
          w1.ok.hide(0.2);
          const w2 = walk('r', 0.95, 9, 'jump');
          s.at('jump', -0.7);
          w2.ok.pop(0.3);
          s.at('jump', -0.1);
          w2.all.hide(0.2);
          w2.ok.hide(0.2);
          s.at('jump', 0.2);
          const A = g.dot([-1, -6], { c: KC, r: 15 });
          const B = g.dot([1, 6], { c: KC, r: 15 });
          A.pop(0.4);
          g.label('$(-1,-6)$', [-1, -6], { dir: 'left', size: 44, c: KC, gap: 22 }).show(0.4);
          B.pop(0.4, { delay: 1 });
          g.label('$(1,6)$', [1, 6], { dir: 'right', size: 44, c: KC, gap: 22 }).show(0.4, { delay: 1 });
          s.at('up');
          const j = g.arrow([-1, -5.6], [0.93, 5.55], { c: 'red', w: 8 });
          j.draw(0.7);
          const no = s.label('$y$ 变大了！', [X, 250], { size: 54, c: 'red' });
          no.pop(0.4, { delay: 0.5 });
          s.at('each');
          no.hide(0.3);
          j.dim(0.25);
          rule.pulse(0.8, { by: 1.15 });
          const must = s.label('在每个象限内', [X, 215], { size: 48, c: XC, weight: 700 });
          must.pop(0.5, { delay: 0.5 });
          const q3 = g.poly([[-10, 0], [0, 0], [0, -7], [-10, -7]], { c: XC, w: 0, fill: 0.14 });
          const q1 = g.poly([[0, 0], [10, 0], [10, 7], [0, 7]], { c: XC, w: 0, fill: 0.14 });
          s.at('each', 1);
          s.group(q3, q1).show(0.5, { gap: 0.4 });
          s.group(L, R).signal(1.2, { gap: 0.7, c: 'ink' });
        },
      },
      {
        title: '动一动 k',
        say: '6 换成别的数 k 呢？[big]k 越大，长方形的面积越大，曲线离原点越远；[neg]k 变成负数，横和竖一正一负，两支就搬到了第二、四象限。[area]不管点走到哪，长方形的面积都是 k 的绝对值。[end1]所以那块面团，再长也不会没了宽：有面积撑着呢。',
        draw(s) {
          const k = s.num(6, { min: -10, max: 10, step: 1, label: '$k$', fmt: (v) => String(Math.round(v)).replace('-', '−') });
          const on = () => Math.abs(k.v) > 0.3;
          const g = full(s);
          s.at(0);
          g.all.show(0.3);
          const m = s.num(2);
          const y = () => k.v / m.v;
          const body = g.poly([[0, 0], () => [m.v, 0], () => [m.v, y()], () => [0, y()]], { c: KC, w: 4, fill: 0.3 });
          const wing = (sg) => g.param((t) => {
            const a = Math.max(0.02, Math.abs(k.v));
            const x0 = a / 7;
            const x = x0 * (10 / x0) ** t;
            return on() ? [sg * x, (sg * k.v) / x] : null;
          }, [0, 1], { c: LC, w: 7, clip: true });
          const W = [wing(1), wing(-1)];
          const tip = g.dot(() => (on() ? [m.v, y()] : [99, 99]), { c: LC, r: 15 });
          s.at(0.1).group(W, body, tip).show(0.4);
          const X = 1085;
          const f = s.tex(() => (on() ? `y=\\dfrac{\\gold{${Math.round(k.v)}}}{x}` : '\\gold{k}=0'), [X, 130], { size: 72 });
          f.show(0.4);
          const ar = s.label(() => (on() ? `面积 $=|k|=\\gold{${Math.abs(Math.round(k.v))}}$` : '不是反比例函数'), [X, 290], { size: 40, c: KC });
          s.at('big');
          k.to(10, 1.6);
          ar.show(0.4, { delay: 0.5 });
          s.at('neg');
          k.to(-6, 2);
          s.at('neg', 1.9);
          s.label(() => (k.v > 0.3 ? '第一、三象限' : k.v < -0.3 ? '第二、四象限' : '曲线没了'), [X, 390], { size: 42, c: LC }).show(0.4);
          s.at('area');
          m.to(6, 1.4);
          s.wait(1.6);
          m.to(1, 1.6);
          ar.pulse(0.8, { by: 1.15, delay: 1.6 });
          s.at('end1', -0.3);
          k.to(6, 0.8);
          m.to(2, 0.6);
          s.at('end1', 0.6);
          m.to(9.8, 2.6, { ease: 'lin' });
          const gap = g.line(() => [m.v, 0], () => [m.v, y()], { c: YC, w: 9 });
          gap.show(0.3);
          s.wait(2.8);
          gap.pulse(0.9, { by: 1.8 });
        },
      },
    ],
  };
};
