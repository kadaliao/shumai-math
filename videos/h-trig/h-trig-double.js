// 倍角公式与辅助角公式
// 核心画面：两支转动的箭焊成直角、首尾相接，影子就是两个波；从起点直接拉到末端的第三支箭，影子就是它们的和
export default ({ PI, TAU, range }) => {
  const S = Math.sin;
  const K = Math.cos;
  const rad = (d) => (d * PI) / 180;
  const f1 = (v) => String(+v.toFixed(1) || 0);
  const names = { 3: 'π/2', 6: 'π', 9: '3π/2', 12: '2π' };
  const xfmt = (v) => names[Math.round((v / PI) * 6)] ?? '';
  const phi = Math.atan2(4, 3);

  // 左边的箭：a 从圆心出发，b 焊在它末端、转过 90 度；th 是 a 的方向
  const arrows = (s, c, U, a, b, th) => {
    const O = () => c;
    const A = () => [c[0] + a() * U * K(th()), c[1] - a() * U * S(th())];
    const B = () => {
      const p = A();
      return [p[0] - b() * U * S(th()), p[1] - b() * U * K(th())];
    };
    return {
      O, A, B,
      a: s.arrow(O, A, { c: 'pink', w: 8 }),
      b: s.arrow(A, B, { c: 'blue', w: 8 }),
      r: s.arrow(O, B, { c: 'gold', w: 9 }),
      sq: s.right(O, A, B, { c: 'dim', r: 20 }),
    };
  };

  return {
    scenes: [
      {
        title: '两个波相加',
        say: '两个波，快慢一样，一个最高到 3，[b]一个最高到 4。[sum]让它们同时推同一片水面，[add]每一处的高度都加起来。[q]加出来的波，最高能到多少？',
        draw(s) {
          const g = s.plane({ x: [-0.15, 9.6], y: [-7.6, 7.6], box: [60, 18, 1160, 590], xstep: PI / 6, ticks: false, size: 26, grid: false });
          const p = s.num(0);
          const X = 9.55;
          const k = s.num(0);
          s.at(0);
          g.show(0.4);
          const wa = g.curve((x) => 3 * S(x - p.v), [0, X], { c: 'pink', w: 6 });
          const wb = g.curve((x) => 4 * K(x - p.v), [0, X], { c: 'blue', w: 6 });
          wa.draw(1);
          p.to(TAU * 1.0, Math.max(4, s.marks.sum - 0.2), { ease: 'lin' });
          s.at(0.8);
          const la = s.label('最高 3', [1130, 60], { size: 42, c: 'pink' });
          la.show(0.4);
          s.at('b', -0.2);
          wb.draw(1);
          const lb = s.label('最高 4', [1130, 120], { size: 42, c: 'blue' });
          lb.show(0.4, { delay: 0.5 });
          s.at('sum');
          // 竖条：每一处两个高度首尾相接
          const xs = range(26).map((i) => 0.25 + i * 0.37);
          const bars = xs.map((x) => [
            g.line([x, 0], () => [x, 3 * S(x - p.v)], { c: 'pink', w: 5, glow: 0 }),
            g.line(() => [x, 3 * S(x - p.v) * k.v], () => [x, 3 * S(x - p.v) * k.v + 4 * K(x - p.v)], { c: 'blue', w: 5, glow: 0 }),
          ]);
          s.group(bars).show(0.5);
          s.at('add', -0.2);
          s.group(wa, wb).dim(0.25);
          k.to(1, 1.4);
          const sum = g.curve((x) => (3 * S(x - p.v) + 4 * K(x - p.v)) * 1, [0, X], { c: 'gold', w: 8 });
          sum.draw(1.4, { delay: 1.2 });
          s.at('q', -0.1);
          s.group(bars).dim(0.3);
          p.to(TAU * 1.0 + PI, 3.2, { ease: 'lin' });
          const q = s.label('最高 ?', [1130, 60], { size: 58, c: 'gold', weight: 700 });
          s.group(la, lb).hide(0.2);
          q.pop(0.4, { delay: 0.3 });
          q.pulse(0.8, { by: 1.2, delay: 1.2 });
        },
        ask: { q: '一个波最高 3，另一个最高 4，快慢相同。加起来最高多少？', options: ['7', '5', '3.5'], answer: 1, why: '两个波不会同时到最高点，所以到不了 7。为什么偏偏是 5，看两支箭就明白了。' },
      },
      {
        title: '首尾相接的箭',
        say: '3 倍{$\\sin x$|正弦 x}，是一支长 3 的箭转起来的高度。[b]4 倍{$\\cos x$|余弦 x}，是一支长 4 的箭，永远比它超前 90 度。[weld]相加，就是首尾相接，焊成一个直角一起转。[c]从起点直接拉一支箭到末端，它的高度，就是和。[five]它的长度，勾三股四，正好 5！',
        draw(s) {
          const U = 48;
          const c = [285, 300];
          const th = s.num(rad(10));
          const g = s.plane({ x: [0, 7.4], y: [-5.6, 5.6], box: [600, 300 - 5.6 * U, 640, 11.2 * U], xstep: 20, ystep: 20, size: 26, grid: false, ticks: false });
          const k = s.num(1);
          s.at(0);
          g.show(0.4);
          const wave = (fn, col, w) => g.curve((x) => fn(th.v - x), [0, 7.4], { c: col, w });
          const Ar = arrows(s, c, U, () => 3, () => 4, () => th.v);
          // 第二支箭先从圆心出发，再搬到第一支的末端
          const base = () => [c[0] + (1 - k.v) * (Ar.A()[0] - c[0]), c[1] + (1 - k.v) * (Ar.A()[1] - c[1])];
          const tip = () => [base()[0] + Ar.B()[0] - Ar.A()[0], base()[1] + Ar.B()[1] - Ar.A()[1]];
          const b0 = s.arrow(base, tip, { c: 'blue', w: 8 });
          const wa = wave((t) => 3 * S(t), 'pink', 5);
          const wb = wave((t) => 4 * K(t), 'blue', 5);
          const link = (q, col) => s.line(q, () => [g.P([0, 0])[0], q()[1]], { c: col, w: 2.5, dash: true });
          const ka = link(Ar.A, 'pink');
          const kb = link(tip, 'blue');
          s.dot(c, { c: 'dim', r: 9 }).show(0.2);
          s.group(Ar.a, wa, ka).show(0.5);
          s.label('$3$', () => [(c[0] + Ar.A()[0]) / 2 + 26 * S(th.v), (c[1] + Ar.A()[1]) / 2 + 26 * K(th.v)], { size: 40, c: 'pink' }).show(0.4);
          const T1 = Math.max(6, s.marks.weld - 0.1);
          th.to(rad(10) + TAU, T1, { ease: 'lin' });
          s.at('b', 0.2);
          s.group(b0, wb, kb).show(0.5);
          s.label('$4$', () => [(base()[0] + tip()[0]) / 2 + 28 * K(th.v), (base()[1] + tip()[1]) / 2 - 28 * S(th.v)], { size: 40, c: 'blue' }).show(0.4);
          s.at('weld', 0.4);
          k.to(0, 1.3);
          ka.hide(0.3);
          s.group(wa, wb).dim(0.35);
          kb.hide(0.3);
          Ar.sq.draw(0.4, { delay: 1.3 });
          s.at('weld', 2.2);
          const t2 = s.marks.five - 0.3;
          th.to(rad(10) + TAU + TAU, Math.max(4, t2 - s.t), { ease: 'lin' });
          s.at('c', 0.2);
          Ar.r.draw(0.8);
          const kr = link(Ar.B, 'gold');
          kr.show(0.3, { delay: 0.8 });
          const wr = wave((t) => 3 * S(t) + 4 * K(t), 'gold', 7);
          wr.draw(1.2, { delay: 0.8 });
          s.at('five', 0.1);
          Ar.r.pulse(0.9, { by: 1.8 });
          s.label('$5$', () => [(c[0] + Ar.B()[0]) / 2 - 30 * S(th.v + phi), (c[1] + Ar.B()[1]) / 2 - 30 * K(th.v + phi)], { size: 56, c: 'gold' }).pop();
          s.tex('\\sqrt{3^2+4^2}=\\gold{5}', [935, 600], { size: 54 }).write(0.9, { delay: 0.4 });
          s.at('five', 1.6);
          th.to(rad(10) + 2 * TAU + PI, 3.4, { ease: 'lin' });
        },
      },
      {
        title: '合成一个波',
        say: '所以，两个快慢相同的波加起来，还是一个波。[amp]振幅是{$\\sqrt{a^2+b^2}$|根号下 a 方加 b 方}，[phi]提前的角{$\\varphi$|斐}，就是合成的箭比第一支箭超前的角。[drag]把第二支箭拉长、缩短，波高跟着变，提前的角也跟着变。[neg]拉到反方向，角就成了负的，波变成落后。',
        draw(s) {
          const U = 56;
          const c = [150, 330];
          const b = s.num(4, { min: -4, max: 4, step: 0.5, label: '第二支箭 $b$', fmt: (v) => f1(v) });
          const R = () => Math.hypot(3, b.v);
          const ph = () => Math.atan2(b.v, 3);
          const g = s.plane({ x: [-1.6, 7], y: [-5.6, 5.6], box: [560, 14, 680, 460], xstep: PI / 6, xfmt, ystep: 20, size: 26, grid: false });
          s.at(0);
          g.show(0.4);
          const Ar = arrows(s, c, U, () => 3, () => b.v || 0.001, () => 0);
          s.dot(c, { c: 'dim', r: 9 }).show(0.2);
          s.group(Ar.a, Ar.b, Ar.r).show(0.4);
          Ar.sq.show(0.4);
          s.label('$a=3$', () => [c[0] + 1.5 * U, c[1] + (b.v >= 0 ? 34 : -34)], { size: 38, c: 'pink' }).show(0.4);
          s.label(() => `$b=${f1(b.v)}$`, () => [c[0] + 3 * U + 14, c[1] - (b.v * U) / 2], { size: 38, c: 'blue', dir: 'right', gap: 4 }).show(0.4);
          const wa = g.curve((x) => 3 * S(x), [-1.6, 7], { c: 'pink', w: 4, a: 0.6 });
          const wb = g.curve((x) => b.v * K(x), [-1.6, 7], { c: 'blue', w: 4, a: 0.6 });
          const wr = g.curve((x) => 3 * S(x) + b.v * K(x), [-1.6, 7], { c: 'gold', w: 8 });
          s.group(wa, wb).show(0.4);
          wr.draw(1.4, { delay: 0.4 });
          s.at('amp', 0.1);
          const top = g.line([-1.6, () => R()], [7, () => R()], { c: 'gold', w: 3, dash: true });
          g.arrow(() => [PI / 2 - ph(), 0], () => [PI / 2 - ph(), R()], { c: 'gold', w: 6 }).draw(0.7);
          Ar.r.pulse(0.9, { by: 1.6 });
          const eq = s.tex(() => `3\\sin x${b.v < 0 ? '-' : '+'}${f1(Math.abs(b.v))}\\cos x=\\gold{${f1(R())}}\\sin(x${ph() < 0 ? '-' : '+'}\\orange{${Math.abs((ph() * 180) / PI).toFixed(0)}^\\circ})`, [800, 555], { size: 50 });
          eq.show(0.5, { delay: 0.6 });
          s.at('phi', 0.2);
          const wedge = s.poly(() => [c, ...range(21).map((i) => [c[0] + 74 * K((ph() * i) / 20), c[1] - 74 * S((ph() * i) / 20)])], { c: 'orange', w: 0, fill: 0.6 });
          wedge.show(0.4);
          s.label(() => (Math.abs(ph()) < 0.42 ? ' ' : '$\\varphi$'), () => [c[0] + 96 * K(ph() / 2), c[1] - 96 * S(ph() / 2)], { size: 38, c: 'orange' }).show(0.4);
          g.dot(() => [-ph(), 0], { c: 'orange', r: 13 }).pop(0.4, { delay: 0.6 });
          g.arrow([0, -5.1], () => [-ph() || 0.001, -5.1], { c: 'orange', w: 7 }).draw(0.6, { delay: 0.8 });
          top.hide(0.01);
          s.at('drag', 0.1);
          b.to(1, 1.8);
          b.to(4, 1.6, { delay: 2.2 });
          s.at('neg', -0.5);
          b.to(-3, 2.2);
          s.at('neg', 3);
          wr.pulse(0.9, { by: 1.5 });
        },
      },
      {
        title: '别把角认反',
        say: '有个坑。{$\\sin x+\\sqrt3\\cos x$|正弦 x 加根号 3 倍余弦 x}，振幅是 2，[q]提前的角是 30 度还是 60 度？别背，画箭。[a]正弦前面的数横着走，1。[b]余弦前面的数竖着走，{$\\sqrt3$|根号 3}。[ang]夹角一眼看出，60 度，也就是{$\\frac{\\pi}{3}$|三分之派}。[chk]再代个 0 检查一下，两边都是{$\\sqrt3$|根号 3}，对上了。',
        draw(s) {
          const c = [215, 545];
          const U = 235;
          const r3 = Math.sqrt(3);
          s.at(0);
          s.tex('\\pink{1}\\cdot\\sin x+\\blue{\\sqrt3}\\cos x', [900, 100], { size: 62 }).write(1);
          const e2 = s.tex('=\\gold{2}\\sin(x\\,+\\,\\orange{?})', [900, 220], { size: 62 });
          e2.show(0.5, { delay: 1.6 });
          s.line([90, c[1]], [600, c[1]], { c: 'faint', w: 3 }).show(0.4, { delay: 0.8 });
          s.line([c[0], 600], [c[0], 40], { c: 'faint', w: 3 }).show(0.4, { delay: 0.8 });
          s.dot(c, { c: 'dim', r: 9 }).show(0.4, { delay: 0.8 });
          s.at('q');
          // 两个候选方向先都摆出来，画完箭再淘汰一个
          const guess = [30, 60].map((d) => {
            const q = [c[0] + 2 * U * K(rad(d)), c[1] - 2 * U * S(rad(d))];
            const f = s.num(0);
            const tip = () => [c[0] + 2 * U * K(rad(d * f.v)), c[1] - 2 * U * S(rad(d * f.v))];
            return { f, l: s.line(c, tip, { c: 'orange', w: 5, dash: true }), t: s.label(`${d}° ?`, q, { size: 44, c: 'orange', dir: d === 30 ? 'right' : 'up', gap: 14 }) };
          });
          guess.forEach((o, i) => {
            o.l.show(0.3, { delay: i * 0.9 });
            o.f.to(1, 0.8, { delay: i * 0.9 });
            o.t.pop(0.4, { delay: i * 0.9 + 0.7 });
          });
          s.group(guess.map((o) => o.t)).pulse(0.8, { by: 1.25, delay: 2.4, gap: 0.5 });
          s.at('a', 0.1);
          const A = [c[0] + U, c[1]];
          const B = [c[0] + U, c[1] - r3 * U];
          s.arrow(c, A, { c: 'pink', w: 9 }).draw(0.8);
          s.label('$1$', [c[0] + U / 2, c[1]], { size: 48, c: 'pink', dir: 'down', gap: 14 }).show(0.4, { delay: 0.4 });
          s.at('b', 0.1);
          s.arrow(A, B, { c: 'blue', w: 9 }).draw(0.9);
          s.label('$\\sqrt3$', [A[0], c[1] - (r3 * U) / 2], { size: 48, c: 'blue', dir: 'right', gap: 18 }).show(0.4, { delay: 0.4 });
          s.right(c, A, B, { c: 'dim', r: 24 }).draw(0.3, { delay: 0.9 });
          s.arrow(c, B, { c: 'gold', w: 10 }).draw(0.8, { delay: 1.1 });
          s.label('$2$', [c[0] + U / 2, c[1] - (r3 * U) / 2], { size: 52, c: 'gold', dir: 'ul', gap: 12 }).show(0.4, { delay: 1.6 });
          s.at('ang', -0.1);
          s.group(guess[1].t, guess[1].l).hide(0.3);
          s.group(guess[0].l, guess[0].t).color('red', 0.3);
          s.group(guess[0].l, guess[0].t).hide(0.6, { delay: 1.1 });
          s.angle(A, c, B, { c: 'orange', r: 78, w: 6, fill: 0.4, label: '60°', lgap: 44, lab: { size: 44 } }).draw(0.7);
          const e3 = s.tex('=\\gold{2}\\sin(x+\\orange{\\tfrac{\\pi}{3}})', [900, 220], { size: 62 });
          e2.hide(0.3, { delay: 1 });
          e3.show(0.5, { delay: 1.3 });
          s.at('chk', 0.1);
          s.tex('x=0:', [900, 350], { size: 50, c: 'dim' }).show(0.4);
          s.tex('0+\\blue{\\sqrt3}=\\sqrt3', [900, 430], { size: 54 }).show(0.4, { delay: 0.7 });
          s.tex('2\\sin\\tfrac{\\pi}{3}=\\sqrt3\\ \\green{\\checkmark}', [900, 530], { size: 54 }).show(0.4, { delay: 1.6 });
          s.at('chk', 2.8);
          e3.pulse(0.9, { by: 1.12 });
        },
        ask: { q: '下面哪一个等于 $\\sin2\\alpha$？', options: ['$2\\sin\\alpha$', '$2\\sin\\alpha\\cos\\alpha$', '$\\sin^2\\alpha$'], answer: 1, why: '拿 30° 试：$\\sin60°$ 约 0.87，而 $2\\sin30°=1$，所以 2 不能直接提出来。下面用面积看。' },
      },
      {
        title: '角翻一倍',
        say: '和角公式里，两个角取成一样，就是倍角。[t]一个直角三角形，斜边是 1，尖角是{$\\alpha$|阿尔法}。[mir]照镜子翻一个，尖角变成{$2\\alpha$|二阿尔法}。[area]它的面积，用两条长 1 的边和夹角算，是{$\\frac12\\sin2\\alpha$|二分之一正弦二阿尔法}；[two]直接算这两块，是{$\\sin\\alpha\\cos\\alpha$|正弦乘余弦}。[eq]所以{$\\sin2\\alpha$|正弦二阿尔法}，等于 2 倍正弦乘余弦。',
        draw(s) {
          const al = s.num(30, { min: 25, max: 45, step: 1, label: '$\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const O = [70, 310];
          const U = 410;
          const A = () => rad(al.v);
          const M = () => [O[0] + U * K(A()), O[1]];
          const P = () => [O[0] + U * K(A()), O[1] - U * S(A())];
          const m = s.num(-1);
          const Q = () => [O[0] + U * K(A()), O[1] + m.v * U * S(A())];
          s.at(0);
          s.line([40, 310], [560, 310], { c: 'faint', w: 3, dash: true }).draw(0.7);
          s.dot(O, { c: 'ink', r: 9 }).show(0.3);
          s.at('t', -0.4);
          const T1 = s.poly(() => [O, M(), P()], { c: 'pink', w: 5, fill: 0.25 });
          T1.show(0.6);
          s.label('$1$', () => [(O[0] + P()[0]) / 2, (O[1] + P()[1]) / 2], { size: 48, dir: 'ul', gap: 10 }).show(0.4, { delay: 0.6 });
          s.angle(M, () => O, P, { c: 'lime', r: 58, w: 4, label: '$\\alpha$', lgap: 32, lab: { size: 40 } }).draw(0.5, { delay: 0.8 });
          s.right(() => O, M, P, { c: 'pink', r: 20 }).draw(0.3, { delay: 0.8 });
          s.label('$\\sin\\alpha$', () => [P()[0], (P()[1] + O[1]) / 2], { size: 42, c: 'pink', dir: 'right', gap: 14 }).show(0.4, { delay: 1.4 });
          s.at('mir', -0.2);
          const T2 = s.poly(() => [O, M(), Q()], { c: 'orange', w: 5, fill: 0.25 });
          T2.show(0.2);
          m.to(1, 1.3);
          s.label('$1$', () => [(O[0] + Q()[0]) / 2, (O[1] + Q()[1]) / 2], { size: 48, dir: 'dl', gap: 10 }).show(0.4, { delay: 1.3 });
          s.angle(() => [M()[0], O[1] + U * S(A())], () => O, M, { c: 'lime', r: 58, w: 4, label: '$\\alpha$', lgap: 32, lab: { size: 40 } }).draw(0.4, { delay: 1.3 });
          s.angle(() => [M()[0], O[1] + U * S(A())], () => O, P, { c: 'gold', r: 122, w: 6 }).draw(0.8, { delay: 1.7 });
          s.label('$2\\alpha$', () => [O[0] + 160, O[1] + 34], { size: 44, c: 'gold' }).show(0.4, { delay: 2.1 });
          s.at('area', 0.1);
          s.group(T1, T2).pulse(0.9, { by: 1.6 });
          const X = 960;
          s.tex('\\tfrac12\\cdot1\\cdot1\\cdot\\gold{\\sin2\\alpha}', [X, 100], { size: 56 }).show(0.5, { delay: 0.6 });
          s.at('two', 0.1);
          s.label('$\\cos\\alpha$', () => [O[0] + U * K(A()) * 0.76, O[1]], { size: 42, c: 'blue', dir: 'up', gap: 10 }).show(0.4);
          s.line(O, M, { c: 'blue', w: 7 }).draw(0.6);
          s.tex('=\\ \\pink{\\sin\\alpha}\\,\\blue{\\cos\\alpha}', [X, 200], { size: 56 }).show(0.5, { delay: 0.7 });
          s.at('eq', 0.1);
          s.tex('\\gold{\\sin2\\alpha}=2\\pink{\\sin\\alpha}\\blue{\\cos\\alpha}', [X - 20, 330], { size: 58 }).write(1.1);
          s.tex(() => `\\gold{${S(2 * A()).toFixed(2)}}=2\\times\\pink{${S(A()).toFixed(2)}}\\times\\blue{${K(A()).toFixed(2)}}`, [X, 440], { size: 46 }).show(0.4, { delay: 1.2 });
          al.to(25, 1.2, { delay: 1.4 });
          al.to(45, 1.8, { delay: 2.8 });
        },
      },
      {
        title: '先降幂再合成',
        say: '考试常把两招连着用。[sq]{$2\\cos^2x$|2 倍余弦方 x}看着是平方，[wave]画出来却是一条干净的波，快了一倍，整体抬高 1，[f]也就是{$1+\\cos2x$|1 加余弦二 x}。[add]再加上{$\\sin2x$|正弦二 x}，两支箭都长 1，[res]合成一支长{$\\sqrt2$|根号 2}的箭。所以最高是 1 加{$\\sqrt2$|根号 2}。[last]快慢相同的波，不管怎么加，最后都只剩一支箭在转。',
        draw(s) {
          const g = s.plane({ x: [-0.15, 6.7], y: [-1.5, 3], box: [440, 20, 800, 440], xstep: PI / 6, xfmt, ystep: 1, size: 26, grid: false });
          const p = s.num(0, { min: 0, max: PI, step: PI / 24, label: '$x$', fmt: (v) => `${(v / PI).toFixed(2)}π` });
          s.at(0);
          g.show(0.4);
          const cosw = g.curve(K, [0, 6.6], { c: 'dim', w: 4, dash: true });
          cosw.draw(1, { delay: 0.3 });
          const e0 = s.tex('\\cos x', [220, 130], { size: 56, c: 'dim' });
          e0.show(0.4, { delay: 0.4 });
          s.at('sq', -0.1);
          e0.hide(0.2);
          const e1 = s.tex('\\blue{2\\cos^2x}', [220, 130], { size: 66 });
          e1.show(0.4);
          const sq = g.curve((x) => 2 * K(x) ** 2, [0, 6.6], { c: 'blue', w: 7 });
          sq.draw(1.8);
          s.at('wave', 1.6);
          const mid = g.line([0, 1], [6.6, 1], { c: 'green', w: 4, dash: true });
          mid.draw(0.8);
          cosw.hide(0.4);
          s.at('f', 0);
          const e2 = s.tex('=\\green{1}+\\blue{\\cos2x}', [220, 230], { size: 58 });
          e2.show(0.5);
          s.at('add', -0.1);
          s.group(e1, e2).hide(0.3);
          const c = [195, 270];
          const U = 120;
          const D = () => 2 * p.v;
          const Ar = arrows(s, c, U, () => 1, () => 1, D);
          s.dot(c, { c: 'dim', r: 8 }).show(0.3);
          s.group(Ar.a, Ar.b).draw(0.6, { gap: 0.3, delay: 0.2 });
          Ar.sq.show(0.3, { delay: 1 });
          s.tex('\\green{1}+\\blue{\\cos2x}+\\pink{\\sin2x}', [250, 550], { size: 50 }).show(0.4, { delay: 0.3 });
          sq.dim(0.35);
          const both = g.curve((x) => 1 + K(2 * x) + S(2 * x), [0, 6.6], { c: 'gold', w: 8 });
          both.draw(1.6, { delay: 0.8 });
          s.at('res', -0.1);
          Ar.r.draw(0.7);
          s.label('$\\sqrt2$', () => [(c[0] + Ar.B()[0]) / 2 - 36 * S(D() + PI / 4), (c[1] + Ar.B()[1]) / 2 - 36 * K(D() + PI / 4)], { size: 46, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.tex('=\\green{1}+\\gold{\\sqrt2\\sin(2x+\\tfrac{\\pi}{4})}', [850, 550], { size: 56 }).show(0.5, { delay: 0.6 });
          const tp = g.line([0, 1 + Math.SQRT2], [6.6, 1 + Math.SQRT2], { c: 'gold', w: 3, dash: true });
          tp.draw(0.7, { delay: 1.6 });
          g.label('$1+\\sqrt2$', [5.3, 1 + Math.SQRT2], { size: 40, c: 'gold', dir: 'up', gap: 8 }).show(0.4, { delay: 2 });
          s.at('last', -0.4);
          const dot = g.dot(() => [p.v, 1 + K(D()) + S(D())], { c: 'ink', r: 13 });
          dot.pop();
          p.to(PI, 4.6, { ease: 'lin', delay: 0.4 });
        },
      },
    ],
  };
};
