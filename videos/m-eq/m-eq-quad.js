// 一元二次方程及其解法
// 核心画面：一个方块接一条边，边剪成两半贴在两侧，只缺一个角；补上 9，就是完整的正方形
export default ({ PI }) => {
  const box = (s, x, y, w, h, c, o = {}) => s.rect(x, y, w, h, { c, fill: 0.42, w: 3.5, glow: 0, ...o });
  const v = (q) => (typeof q === 'function' ? q() : q);
  /** 拼好的图：方块 x、两条宽 h 的边、一个角。返回各块和标注 */
  const puzzle = (s, L, T, X, h, names, size = 44) => {
    const A = box(s, L, T, X, X, 'blue');
    const R = box(s, L + X, T, h, X, 'green');
    const D = box(s, L, T + X, X, h, 'green');
    const K = box(s, L + X, T + X, h, h, 'gold');
    const at = (t, fx, fy, sz) => s.label(t, () => [fx(), fy()], { size: sz });
    const la = at(names[0], () => L + X / 2, () => T + X / 2, size + 6);
    const lr = at(names[1], () => L + X + v(h) / 2, () => T + X / 2, size);
    const ld = at(names[1], () => L + X / 2, () => T + X + v(h) / 2, size);
    const lk = at(names[2], () => L + X + v(h) / 2, () => T + X + v(h) / 2, size);
    return { A, R, D, K, la, lr, ld, lk };
  };

  return {
    scenes: [
      {
        title: '算不动的地',
        say: '一块长方形的地，[len]长比宽多 6 米，[area]面积 40 平方米，宽是多少？[eq]设宽 x 米，它就是一块 x 的平方，再接一条 {$6x$|6x}。[no]平方和一次，合不到一起。[sq]要是正方形就好了，[e49]面积 49，边长一眼就是 7。[q]能不能把这块地，改成正方形呢？',
        draw(s) {
          const u = 56;
          const [L, T] = [110, 130];
          s.at(0);
          const all = box(s, L, T, 10 * u, 4 * u, 'dim', { fill: 0.14 });
          all.draw(0.9);
          s.at('len');
          s.brace([L, T], [L, T + 4 * u], { c: 'blue', side: -1, off: 8, label: '$x$', lab: { size: 46 } }).draw(0.5);
          const lb = s.brace([L, T], [L + 10 * u, T], { c: 'ink', side: 1, off: 8, label: '$x+6$', lab: { size: 46 } });
          lb.draw(0.5, { delay: 0.4 });
          s.at('area');
          const ar = s.label('40', [L + 5 * u, T + 2 * u], { size: 72 });
          ar.pop();
          s.at('eq');
          ar.hide(0.3);
          const A = box(s, L, T, 4 * u, 4 * u, 'blue');
          const B = box(s, L + 4 * u, T, 6 * u, 4 * u, 'green');
          A.show(0.5);
          s.tex('x^2', [L + 2 * u, T + 2 * u], { size: 64 }).show(0.4, { delay: 0.2 });
          s.at('eq', 2);
          B.show(0.5);
          s.tex('6x', [L + 7 * u, T + 2 * u], { size: 64 }).show(0.4, { delay: 0.2 });
          const e = s.tex('\\blue{x^2}+\\green{6x}=40', [L + 5 * u, 450], { size: 68 });
          e.show(0.4, { delay: 0.7 });
          s.at('no');
          A.pulse(0.7, { by: 1.8 });
          B.pulse(0.7, { by: 1.8, delay: 0.7 });
          s.at('sq');
          const S = box(s, 830, T, 294, 294, 'gold');
          S.draw(0.9);
          s.at('e49');
          s.label('49', [977, T + 147], { size: 72 }).pop();
          s.brace([830, T + 294], [1124, T + 294], { c: 'gold', side: -1, off: 8, label: '7', lab: { size: 52 } }).draw(0.5, { delay: 1 });
          s.at('q');
          s.group(A, B).pulse(0.7, { by: 1.7 });
          const go = s.arrow([700, T + 150], [804, T + 150], { c: 'pink', w: 7 });
          go.draw(0.7);
          s.label('?', [752, T + 98], { size: 60, c: 'pink', weight: 700 }).pop(0.4, { delay: 0.4 });
          S.pulse(0.8, { by: 1.8, delay: 1.2 });
        },
      },
      {
        title: '剪开，拼过去',
        say: '办法是有的。[cut]把宽 6 的这条，从中间剪开，变成两条宽 3 的。[mv]一条不动，另一条转过来，贴到方块下面。[look]看，马上就是一个正方形了！[hole]只差右下角这一块。',
        draw(s) {
          const u = 58;
          const [L, T] = [360, 100];
          const X = 4 * u;
          const A = box(s, L, T, X, X, 'blue');
          const R = box(s, L + X, T, 3 * u, X, 'green');
          const M = box(s, L + 7 * u, T, 3 * u, X, 'green');
          const la = s.tex('x^2', [L + X / 2, T + X / 2], { size: 60 });
          const six = s.tex('6x', [L + 7 * u, T + X / 2], { size: 56 });
          const lr = s.tex('3x', [L + X + 1.5 * u, T + X / 2], { size: 54 });
          const lm = s.tex('3x', [L + 8.5 * u, T + X / 2], { size: 54 });
          s.at(0).group(A, R, M, la, six).show(0.4);
          const br = s.brace([L + X, T], [L + 10 * u, T], { c: 'green', side: 1, off: 6, label: '6', lab: { size: 44 } });
          br.draw(0.4);
          s.at('cut');
          const knife = s.line([L + 7 * u, T - 24], [L + 7 * u, T + X + 30], { c: 'ink', w: 4, dash: true });
          const sc = s.icon('✂️', [L + 7 * u, T - 24], { size: 54 });
          sc.turn(-PI / 2, 0);
          br.hide(0.3);
          six.hide(0.3);
          knife.draw(1);
          sc.show(0.1);
          sc.move([0, X + 54], 1);
          s.group(knife, sc).hide(0.3, { delay: 1.1 });
          s.group(lr, lm).show(0.4, { delay: 1.2 });
          s.group(M, lm).move([34, 0], 0.5, { delay: 1.2 });
          const b3 = [s.brace([L + X, T], [L + 7 * u, T], { c: 'green', side: 1, off: 6, label: '3', lab: { size: 44 } }), s.brace([L + 7 * u + 34, T], [L + 10 * u + 34, T], { c: 'green', side: 1, off: 6, label: '3', lab: { size: 44 } })];
          s.group(b3).draw(0.4, { gap: 0.3, delay: 1.9 });
          s.at('mv', 0.8);
          b3[1].hide(0.3);
          // 从右边转 90 度，落到方块下面
          const d = [L + X / 2 - (L + 8.5 * u), T + X + 1.5 * u - (T + X / 2)];
          M.turn(-PI / 2, 1.6);
          M.move(d, 1.6);
          lm.move(d, 1.6);
          s.at('look');
          const ring = s.path([[L + X, T + 7 * u], [L, T + 7 * u], [L, T], [L + 7 * u, T], [L + 7 * u, T + X]], { c: 'pink', w: 7 });
          b3[0].hide(0.3);
          ring.draw(1.3);
          s.at('hole');
          const hole = s.rect(L + X, T + X, 3 * u, 3 * u, { c: 'gold', w: 5, dash: true, fill: 0.08 });
          hole.show(0.4);
          const q = s.label('?', [L + X + 1.5 * u, T + X + 1.5 * u], { size: 84, c: 'gold', weight: 700 });
          q.pop(0.5, { delay: 0.3 });
          q.pulse(0.9, { by: 1.3, delay: 1 });
          hole.pulse(0.8, { by: 1.6, delay: 1 });
        },
        ask: { q: '右下角缺的这一块，面积是多少？', options: ['3', '6', '9'], answer: 2, why: '它挨着的两条边，宽都是 3，所以缺口是 3 乘 3，补 9。' },
      },
      {
        title: '补上这个角',
        say: ['缺口长 3，宽 3，[nine]补上 9！[both]左边多了 9，右边也加 9，40 变成 49。[side]成了正方形，边长 x 加 3，[sqrt]所以 x 加 3 等于 7，[x4]x 等于 4。[name]这就叫配方。', '[neg]还没完：负 7 的平方也是 49，[ten]x 还可以等于负 10。[two]宽不能是负数，可方程的根有两个，开平方，别丢了负的那个。'],
        draw(s) {
          const u = 58;
          const [L, T] = [110, 76];
          const X = 4 * u;
          const P = puzzle(s, L, T, X, 3 * u, ['$x^2$', '$3x$', '9'], 50);
          s.at(0).group(P.A, P.R, P.D, P.la, P.lr, P.ld).show(0.4);
          const hole = s.rect(L + X, T + X, 3 * u, 3 * u, { c: 'gold', w: 4, dash: true });
          hole.show(0.4);
          const at = (y) => [890, y];
          const o = { size: 62 };
          const e0 = s.tex('\\blue{x^2}+\\green{6x}\\p{n}{}=40', at(130), o);
          e0.show(0.4);
          s.at('nine');
          P.K.move([150, 90], 0);
          P.K.show(0.2);
          P.K.move([0, 0], 0.8);
          P.lk.show(0.3, { delay: 0.8 });
          hole.hide(0.3, { delay: 0.8 });
          P.K.pulse(0.7, { by: 2, delay: 0.9 });
          s.at('both');
          const e1 = s.tex('\\blue{x^2}+\\green{6x}+\\gold{9}=40+\\gold{9}', at(130), o);
          e0.hide(0.3);
          e1.show(0.4, { delay: 0.2 });
          s.at('side');
          const sides = [s.brace([L, T + 7 * u], [L + 7 * u, T + 7 * u], { c: 'pink', side: -1, off: 6, label: '$x+3$', lab: { size: 48 } }), s.brace([L, T], [L, T + 7 * u], { c: 'pink', side: -1, off: 6 })];
          s.group(sides).draw(0.6);
          const e2 = s.tex('(x+3)^2=49', at(230), { size: 68, c: 'pink' });
          e2.show(0.5, { delay: 0.6 });
          s.at('sqrt');
          const e3 = s.tex('x+3=7', at(350), o);
          e3.show();
          s.at('x4');
          const e4 = s.tex('x=4', at(460), { size: 76, c: 'gold' });
          e4.pop();
          s.at('name');
          s.group(P.A, P.R, P.D, P.K).pulse(0.7, { by: 1.8, gap: 0.2 });
          s.at('neg');
          e3.to([720, 350], 0.6);
          e4.to([720, 460], 0.6);
          s.group(P.A, P.R, P.D, P.K, P.la, P.lr, P.ld, P.lk).dim(0.45);
          const f3 = s.tex('x+3=-7', [1070, 350], o);
          f3.show(0.4, { delay: 1 });
          
          s.at('ten');
          const f4 = s.tex('x=-10', [1070, 460], { size: 76, c: 'gold' });
          f4.pop();
          s.at('two');
          const roots = s.tex('x+3=\\red{\\pm}7', [900, 575], { size: 70 });
          f4.pulse(0.7, { by: 1.15, delay: 0.5 });
          roots.show(0.4, { delay: 2.4 });
          roots.pulse(0.8, { by: 1.15, delay: 3.4 });
        },
      },
      {
        title: '一半的平方',
        say: '换一条边试试。[b2]宽 2，剪成两条 1，补 1；[b8]宽 8，两条 4，补 16；[b5]宽 5，两条 2.5，补 2.5 的平方。[rule]不管多宽，先剪一半，再补上一半的平方。',
        draw(s) {
          const b = s.num(6, { min: 1, max: 10, step: 1, label: '边的宽度 $b$', fmt: (q) => String(Math.round(q)) });
          const k = 48;
          const h = () => (b.v / 2) * k;
          const [L, T] = [130, 90];
          const X = 250;
          const B = () => Math.round(b.v);
          const n = (q) => String(+q.toFixed(2));
          const P = puzzle(s, L, T, X, h, ['$x^2$', '', ''], 44);
          s.at(0).group(P.A, P.R, P.D, P.K, P.la).show(0.4);
          s.brace([L + X, T], () => [L + X + h(), T], { c: 'green', side: 1, off: 4, h: 16, label: () => n(B() / 2), lab: { size: 40 }, lgap: 20 }).show(0.4);
          s.brace([L, T + X], () => [L, T + X + h()], { c: 'green', side: -1, off: 4, h: 16, label: () => n(B() / 2), lab: { size: 40 }, lgap: 30 }).show(0.4);
          const mid = s.tex(() => `\\blue{x^2}+\\green{${B() === 1 ? '' : B()}x}+\\gold{${n((B() / 2) ** 2)}}`, [930, 190], { size: 64 });
          const sq = s.tex(() => `=\\left(x+${n(B() / 2)}\\right)^2`, [930, 300], { size: 68 });
          s.at(0.3).group(mid, sq).show(0.4);
          s.at('b2', -0.2);
          b.to(2, 0.9);
          s.at('b8', -0.2);
          b.to(8, 1.1);
          s.at('b5', -0.2);
          b.to(5, 0.9);
          s.at('rule');
          const g = s.label('补 $\\gold{\\left(\\frac b2\\right)^2}$：一半的平方', [930, 470], { size: 54 });
          g.show(0.5, { delay: 1 });
          b.to(9, 1.6);
          s.wait(2);
          b.to(6, 1.2);
          s.wait(1.2);
          P.K.pulse(0.8, { by: 2 });
          g.pulse(0.8, { by: 1.12 });
        },
      },
      {
        title: '把数换成字母',
        say: '把数全换成字母，照样来一遍。[a]先除以 a，x 平方的系数变成 1。[cut]边剪一半，是 {$\\frac{b}{2a}$|2a 分之 b}；[k]补上缺角，两边都加；[sq]拼成正方形。[f]开平方，移项，这就是求根公式。[same]看着吓人，其实还是那张图。',
        draw(s) {
          const [L, T] = [120, 100];
          const X = 240;
          const h = 160;
          const half = '\\dfrac{b}{2a}';
          const P = puzzle(s, L, T, X, h, ['$x^2$', `$${half}x$`, `$\\left(${half}\\right)^2$`], 42);
          const at = (y) => [900, y];
          s.at(0);
          const e0 = s.tex('a\\blue{x^2}+\\green{b}x+c=0', at(110), { size: 62 });
          e0.show(0.4);
          P.A.show(0.4);
          P.la.show(0.4);
          s.at('a');
          const e1 = s.tex('\\blue{x^2}+\\green{\\frac{b}{a}}x=-\\frac{c}{a}', at(110), { size: 58 });
          e0.hide(0.3);
          e1.show(0.4, { delay: 0.2 });
          s.at('cut');
          const whole = box(s, L + X, T, 2 * h, X, 'green', { a: 0.8 });
          whole.show(0.2);
          whole.hide(0.4, { delay: 0.8 });
          P.R.show(0.3, { delay: 0.6 });
          P.D.show(0.5, { delay: 0.9 });
          s.group(P.lr, P.ld).show(0.4, { delay: 1.2 });
          s.at('k');
          P.K.show(0.4);
          P.lk.show(0.4);
          P.K.pulse(0.8, { by: 2, delay: 0.4 });
          s.at('sq');
          const e2 = s.tex(`\\left(x+${half}\\right)^2=\\frac{b^2-4ac}{4a^2}`, at(270), { size: 58 });
          e2.show();
          const ring = s.rect(L, T, X + h, X + h, { c: 'pink', w: 7 });
          ring.draw(1);
          s.at('f');
          const f = s.tex('x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', at(470), { size: 78, c: 'gold' });
          f.write(1.4);
          const pan = s.panel(620, 380, 560, 182, { c: 'gold' });
          pan.show(0.4, { delay: 1.4 });
          s.at('same');
          s.group(P.A, P.R, P.D, P.K).pulse(0.7, { by: 1.8, gap: 0.3 });
          f.pulse(0.9, { by: 1.06, delay: 1.6 });
        },
      },
      {
        title: '别把 0 丢了',
        say: '有的方程用不着配方，比如 {$x^2=2x$|x 的平方等于 2x}。[bad]两边除以 x，x 等于 2，对吗？[pic]蓝的是 x 乘 x，绿的是 2 乘 x。[two]x 是 2，一样大；[zero]x 缩到 0，都没了，也一样大！除以 x，就把 0 丢了。[fac]应该移到一边，分解成 {$x(x-2)=0$|x 乘 x 减 2 等于 0}，[or]乘积是 0，总有一个是 0，[ans]两个根都在。',
        draw(s) {
          const x = s.num(3, { min: 0, max: 3, step: 0.1, label: '$x$', fmt: (q) => String(+(+q).toFixed(1)) });
          const k = 108;
          const Y = 470;
          const n = (q) => String(+q.toFixed(2));
          const Q = () => Math.round(x.v * 10) / 10;
          s.at(0);
          const e = s.tex('\\blue{x^2}=\\green{2x}', [330, 66], { size: 66 });
          e.show(0.4);
          s.at('bad');
          const bad = s.tex('x=2\\ ?', [760, 66], { size: 62, c: 'red' });
          bad.show(0.4);
          const div = s.arrow([480, 66], [610, 66], { c: 'red', w: 4 });
          div.draw(0.4);
          s.at('pic', -0.3);
          s.group(bad, div).hide(0.3);
          s.line([90, Y], [900, Y], { c: 'dim', w: 4 }).draw(0.5);
          const A = s.rect(130, () => Y - x.v * k, () => x.v * k, () => x.v * k, { c: 'blue', fill: 0.42, w: 3.5, glow: 0 });
          const B = s.rect(530, () => (x.v < 0.02 ? Y : Y - 2 * k), () => x.v * k, () => (x.v < 0.02 ? 0 : 2 * k), { c: 'green', fill: 0.42, w: 3.5, glow: 0 });
          A.show(0.4);
          B.show(0.4, { delay: 0.8 });
          const same = () => Math.abs(Q() * Q() - 2 * Q()) < 0.005;
          const t = [s.tex(() => `\\blue{x^2=${n(Q() * Q())}}`, [270, Y + 62], { size: 54 }), s.tex(() => `\\green{2x=${n(2 * Q())}}`, [670, Y + 62], { size: 54 })];
          const sg = s.tex(() => (same() ? '=' : Q() * Q() > 2 * Q() ? '>' : '<'), [470, Y + 62], { size: 72, c: 'gold' });
          s.group(t, sg).show(0.4, { delay: 0.6 });
          s.at('two', -0.2);
          x.to(2, 0.8);
          sg.pulse(0.8, { by: 1.5, delay: 0.8 });
          s.at('zero', -0.1);
          x.to(0, 1.6);
          sg.pulse(0.8, { by: 1.5, delay: 1.7 });
          s.at('fac');
          const f = s.tex('x(x-2)=0', [1050, 180], { size: 56 });
          f.show();
          s.at('or', 0.4);
          f.pulse(0.7, { by: 1.12 });
          s.at('ans');
          const r0 = s.tex('x=0', [1050, 300], { size: 66, c: 'gold' });
          const r2 = s.tex('x=2', [1050, 400], { size: 66, c: 'gold' });
          r0.pop();
          s.at('ans', 1);
          x.to(2, 0.9);
          r2.pop();
        },
      },
      {
        title: '又变回正方形',
        say: '三种解法，都是一条路：[down]把二次拆成两个一次，这叫降次。[back]再看那块地，[cut]剪一刀，拼过去，[fill]补个角，[ans]宽 4 米，长 10 米，正好 40。',
        draw(s) {
          const u = 54;
          const [L, T] = [130, 206];
          const X = 4 * u;
          s.at(0);
          const chain = [s.tex('(x+3)^2=49', [330, 90], { size: 60 }), s.arrow([540, 90], [640, 90], { c: 'dim', w: 5 }), s.tex('x+3=7', [800, 70], { size: 52 }), s.tex('x+3=-7', [800, 134], { size: 52 }), s.label('降次', [590, 52], { size: 38, c: 'gold' })];
          chain[0].show(0.4);
          s.at('down');
          chain[1].draw(0.5);
          s.group(chain.slice(2)).show(0.4, { gap: 0.4, delay: 0.3 });
          const A = box(s, L, T, X, X, 'blue');
          const R = box(s, L + X, T, 3 * u, X, 'green');
          const M = box(s, L + 7 * u, T, 3 * u, X, 'green');
          const K = box(s, L + X, T + X, 3 * u, 3 * u, 'gold');
          s.at('back');
          s.group(A, R, M).show(0.5);
          s.at('cut');
          M.move([X / 2 - 8.5 * u, X / 2 + 1.5 * u], 1.1, { delay: 0.3 });
          M.turn(-PI / 2, 1.1, { delay: 0.3 });
          s.at('fill');
          K.pop(0.5);
          s.at('ans', -0.1);
          K.hide(0.4);
          M.move([0, 0], 1);
          M.turn(0, 1);
          s.brace([L, T], [L, T + X], { c: 'blue', side: -1, off: 6, label: '4', lab: { size: 46 } }).draw(0.5, { delay: 0.9 });
          s.brace([L, T + X], [L + 10 * u, T + X], { c: 'ink', side: -1, off: 6, label: '10', lab: { size: 46 } }).draw(0.5, { delay: 1.5 });
          const f = s.tex('\\blue{4}\\times 10=40', [950, 330], { size: 76 });
          f.pop(0.5, { delay: 2 });
          f.pulse(0.8, { by: 1.12, delay: 2.8 });
        },
      },
    ],
  };
};
