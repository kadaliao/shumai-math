// 和差角公式
// 核心画面：两个直角三角形叠在一个长方形里，左右两边一样高、上下两边一样长，公式自己写出来
export default ({ PI, range }) => {
  const rad = (d) => (d * PI) / 180;
  const S = (d) => Math.sin(rad(d));
  const K = (d) => Math.cos(rad(d));
  const f2 = (v) => (Math.abs(v) < 0.005 ? '0.00' : v.toFixed(2));

  // 长方形里的两个直角三角形。al、be 是会变的角度，长为 1 的斜边画成 U 像素
  const figure = (s, al, be, { O = [225, 592], U = 470 } = {}) => {
    const at = (x, y) => [O[0] + x * U, O[1] - y * U];
    const o = () => O;
    const p = () => at(K(al.v) * K(be.v), S(al.v) * K(be.v));
    const q = () => at(K(al.v + be.v), S(al.v + be.v));
    const br = () => at(K(al.v) * K(be.v), 0);
    const tr = () => at(K(al.v) * K(be.v), S(al.v + be.v));
    const tl = () => at(0, S(al.v + be.v));
    const seg = (a, b, c, w = 5, x = {}) => s.line(a, b, { c, w, ...x });
    const mid = (a, b) => () => [(a()[0] + b()[0]) / 2, (a()[1] + b()[1]) / 2];
    const word = (str, a, b, dir, c, size = 40) => s.label(str, mid(a, b), { size, c, dir, gap: 16 });
    return {
      o, p, q, br, tr, tl, seg, word,
      f1: s.poly(() => [o(), br(), p()], { c: 'blue', w: 0, fill: 0.2 }),
      f2: s.poly(() => [o(), p(), q()], { c: 'violet', w: 0, fill: 0.24 }),
      f3: s.poly(() => [p(), tr(), q()], { c: 'blue', w: 0, fill: 0.2 }),
      box: s.poly(() => [o(), br(), tr(), tl()], { c: 'dim', w: 3 }),
      op: seg(o, p, 'violet'),
      pq: seg(p, q, 'violet'),
      oq: seg(o, q, 'ink', 7),
      sq: s.right(o, p, q, { c: 'violet', r: 22 }),
      a1: s.angle(br, o, p, { c: 'lime', r: 74, w: 4, label: '$\\alpha$', lgap: 26, lab: { size: 38 } }),
      b1: s.angle(p, o, q, { c: 'orange', r: 92, w: 4, label: '$\\beta$', lgap: 26, lab: { size: 38 } }),
      a2: s.angle(tr, p, q, { c: 'lime', r: 52, w: 4, label: '$\\alpha$', lgap: 26, lab: { size: 34 } }),
    };
  };
  const base = (F) => [F.f1, F.f2, F.f3, F.box, F.op, F.pq, F.oq, F.sq];

  return {
    scenes: [
      {
        title: '抬两次',
        say: '一根 1 米长的杆子，一头固定在地上。[a]抬起 30 度，顶端高 0.5 米。[b]换成抬 60 度，顶端高 0.87 米。[c]现在先抬 30 度，再接着抬 60 度，[q]顶端会有多高？能不能把刚才两个高度加起来？',
        draw(s) {
          const O = [180, 590];
          const U = 400;
          const th = s.num(0);
          const P = () => [O[0] + U * K(th.v), O[1] - U * S(th.v)];
          s.at(0);
          s.line([60, 594], [1220, 594], { c: 'faint', w: 4 }).draw(0.6);
          const rod = s.line(O, P, { c: 'ink', w: 11 });
          rod.draw(0.7, { delay: 0.2 });
          s.dot(O, { c: 'dim', r: 11 }).show(0.3, { delay: 0.2 });
          const one = s.label('1 米', () => [(O[0] + P()[0]) / 2, (O[1] + P()[1]) / 2], { size: 42, dir: 'ul', gap: 12 });
          one.show(0.4, { delay: 0.8 });
          const h = s.line(() => [P()[0], O[1]], P, { c: 'pink', w: 7 });
          h.show(0.2);
          const bar = (x, d, c, txt) => {
            const r = s.rect(x, () => O[1] - U * S(d), 100, U * S(d), { c, fill: 0.5, w: 2.5, glow: 0 });
            const l = s.label(txt, [x + 50, O[1] - U * S(d)], { size: 44, c, dir: 'up', gap: 10 });
            return [r, l];
          };
          s.at('a', -0.2);
          th.to(30, 1.2);
          s.at('a', 1.4);
          const b1 = bar(740, 30, 'pink', '0.5');
          s.group(b1).show(0.5);
          s.label('30°', [790, 545], { size: 38 }).show(0.4);
          s.at('b', -0.1);
          th.to(60, 1.2);
          s.at('b', 1.5);
          const b2 = bar(900, 60, 'orange', '0.87');
          s.group(b2).show(0.5);
          s.label('60°', [950, 545], { size: 38 }).show(0.4);
          s.at('c');
          th.to(0, 0.7);
          const wedge = (a0, a1, c, r) => s.poly(() => [O, ...range(25).map((i) => {
            const d = a0() + ((a1() - a0()) * i) / 24;
            return [O[0] + r * K(d), O[1] - r * S(d)];
          })], { c, w: 0, fill: 0.5 });
          wedge(() => 0, () => Math.min(th.v, 30), 'pink', 90).show(0.1, { delay: 0.8 });
          th.to(30, 0.9, { delay: 0.9 });
          wedge(() => 30, () => Math.max(30, th.v), 'orange', 115).show(0.1, { delay: 1.9 });
          th.to(43, 1.4, { delay: 2, ease: 'out' });
          s.at('q', 0.2);
          s.label('0.5 + 0.87 ?', [980, 130], { size: 64, c: 'gold' }).pop();
          s.group(b1[0], b2[0]).pulse(0.8, { by: 1.8, delay: 0.8, gap: 0.5 });
        },
        ask: { q: '先抬 30 度，再抬 60 度，杆子顶端有多高？', options: ['1.37 米，两个高度相加', '1 米', '0.87 米'], answer: 1, why: '一共抬了 90 度，杆子竖直，高度就是它自己的长度 1 米。1.37 米比杆子还长，不可能。' },
      },
      {
        title: '比杆子还高',
        say: '30 加 60 是 90 度，[up]杆子竖直了，高度就是 1 米。[stack]要是把两个高度摞起来，1.37 米，比杆子自己还长！[drag]换别的角也一样，摞起来总是偏高。[no]所以正弦不能拆括号，不能各算各的再相加。[so]正确的算法，藏在一张图里。',
        draw(s) {
          const O = [180, 592];
          const U = 400;
          const be = s.num(13, { min: 5, max: 60, step: 1, label: '第二次抬 $\\beta$', fmt: (v) => `${Math.round(v)}°` });
          const t = () => 30 + be.v;
          const P = () => [O[0] + U * K(t()), O[1] - U * S(t())];
          s.at(0);
          s.line([60, 596], [1220, 596], { c: 'faint', w: 4 }).show(0.3);
          const wedge = (a0, a1, c, r) => s.poly(() => [O, ...range(25).map((i) => {
            const d = a0() + ((a1() - a0()) * i) / 24;
            return [O[0] + r * K(d), O[1] - r * S(d)];
          })], { c, w: 0, fill: 0.5 });
          s.group(wedge(() => 0, () => 30, 'pink', 90), wedge(() => 30, t, 'orange', 115)).show(0.3);
          s.line(O, P, { c: 'ink', w: 11 }).show(0.3);
          s.at(0.6);
          be.to(60, 1.8);
          const bar = (x, y0, h, c) => s.rect(x, () => O[1] - U * (y0() + h()), 110, () => U * h(), { c, fill: 0.5, w: 2.5, glow: 0 });
          s.at('up', 0.2);
          const real = bar(660, () => 0, () => S(t()), 'gold');
          real.show(0.5);
          s.line(P, () => [660, P()[1]], { c: 'gold', w: 3, dash: true }).draw(0.5);
          s.label(() => f2(S(t())), () => [715, O[1] - U * S(t())], { size: 46, c: 'gold', dir: 'up', gap: 12 }).show(0.4);
          s.at('stack');
          const s1 = bar(940, () => 0, () => 0.5, 'pink');
          const s2 = bar(940, () => 0.5, () => S(be.v), 'orange');
          s1.show(0.4);
          s2.show(0.4, { delay: 0.6 });
          s.label('$\\sin30^\\circ$', [1070, O[1] - U * 0.25], { size: 40, c: 'pink', dir: 'right', gap: 0 }).show(0.4, { delay: 0.2 });
          s.label(() => `$\\sin${Math.round(be.v)}^\\circ$`, () => [1070, O[1] - U * (0.5 + S(be.v) / 2)], { size: 40, c: 'orange', dir: 'right', gap: 0 }).show(0.4, { delay: 0.8 });
          s.label(() => f2(0.5 + S(be.v)), () => [925, O[1] - U * (0.5 + S(be.v))], { size: 46, c: 'red', dir: 'left', gap: 0 }).show(0.4, { delay: 1 });
          s.line([936, O[1] - U], [1060, O[1] - U], { c: 'ink', w: 3, dash: true }).draw(0.6, { delay: 1.2 });
          s.at('stack', 2.4);
          s2.pulse(0.8, { by: 1.8 });
          s.at('drag', -0.1);
          be.to(20, 1.5);
          be.to(45, 1.6, { delay: 1.6 });
          s.at('no', 0.1);
          be.to(60, 0.8);
          const eq = s.tex('\\sin(\\alpha+\\beta)\\ne\\sin\\alpha+\\sin\\beta', [345, 60], { size: 48, c: 'red' });
          eq.write(1.1);
          s.at('so', 0.2);
          eq.pulse(0.9, { by: 1.12 });
          s.group(real, s1, s2).pulse(0.9, { by: 1.7, delay: 0.8 });
        },
      },
      {
        title: '叠在一起',
        say: '[t1]放一个直角三角形，底角是{$\\alpha$|阿尔法}。[t2]沿着它的斜边，再叠一个，角是{$\\beta$|贝塔}，斜边长 1。[sum]这条长 1 的线，一共抬起了{$\\alpha+\\beta$|阿尔法加贝塔}。[box]外面套上一个长方形。[small]右上角多出一个小三角形，跟底下那个一样，有个角是{$\\alpha$|阿尔法}。',
        draw(s) {
          const al = s.num(35, { min: 20, max: 50, step: 1, label: '$\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const be = s.num(30);
          const F = figure(s, al, be, { O: [430, 592], U: 545 });
          s.at('t1');
          F.f1.show(0.5);
          const b = F.seg(F.o, F.br, 'blue', 5);
          const r = F.seg(F.br, F.p, 'blue', 5);
          s.group(b, r, F.op).draw(0.6, { gap: 0.25 });
          s.right(F.o, F.br, F.p, { c: 'blue', r: 22 }).draw(0.4, { delay: 0.9 });
          F.a1.draw(0.5, { delay: 1 });
          s.at('t2');
          F.f2.show(0.5, { delay: 0.4 });
          s.group(F.pq, F.oq).draw(0.6, { gap: 0.4, delay: 0.3 });
          F.sq.draw(0.4, { delay: 1.2 });
          F.b1.draw(0.5, { delay: 1.4 });
          s.label('$1$', () => [(F.o()[0] + F.q()[0]) / 2, (F.o()[1] + F.q()[1]) / 2], { size: 54, dir: 'ul', gap: 10 }).show(0.4, { delay: 2.2 });
          s.at('t2', 3.2);
          s.label('$\\cos\\beta$', () => [(F.o()[0] + F.p()[0] * 2) / 3, (F.o()[1] + F.p()[1] * 2) / 3], { size: 38, c: 'violet', dir: 'dr', gap: 8 }).show(0.4);
          s.label('$\\sin\\beta$', () => [(F.p()[0] + F.q()[0]) / 2, (F.p()[1] + F.q()[1]) / 2], { size: 38, c: 'violet', dir: 'dl', gap: 2 }).show(0.4, { delay: 0.4 });
          s.at('sum');
          F.oq.pulse(0.9, { by: 1.7 });
          const whole = s.angle(F.br, F.o, F.q, { c: 'gold', r: 172, w: 6 });
          whole.draw(0.9, { delay: 0.3 });
          const wl = s.label('$\\alpha+\\beta$', [290, 500], { size: 50, c: 'gold' });
          wl.show(0.4, { delay: 1 });
          s.at('box');
          s.group(whole, wl).dim(0.3);
          F.box.draw(1.3);
          s.at('small', 0.1);
          F.f3.show(0.5);
          F.a2.draw(0.5, { delay: 1 });
          s.at('small', 2.2);
          s.group(F.a1, F.a2).pulse(0.9, { by: 1.8 });
          al.to(48, 1.4, { delay: 0.8 });
          al.to(35, 1.3, { delay: 2.4 });
        },
      },
      {
        title: '左边等于右边',
        say: '看左边，[l]高度就是{$\\sin(\\alpha+\\beta)$|正弦阿尔法加贝塔}。[r1]再看右边，下面这截，是底下三角形的高，[p1]斜边乘上正弦。[r2]上面这截，是小三角形的直角边，[p2]斜边乘上余弦。[eq]长方形左右一样高，两截接起来，正好是它。[drag]拖动角，两边一起长，一起矮。',
        draw(s) {
          const al = s.num(35, { min: 15, max: 55, step: 1, label: '$\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const be = s.num(30);
          const F = figure(s, al, be, { O: [215, 592], U: 450 });
          s.at(0);
          s.group(base(F)).show(0.4);
          s.group(F.a1, F.b1, F.a2).show(0.4);
          s.at('l');
          const L = F.seg(F.o, F.tl, 'gold', 11);
          L.draw(0.8);
          const down = s.line(F.q, () => [F.q()[0], F.o()[1]], { c: 'gold', w: 3, dash: true });
          down.draw(0.6, { delay: 0.8 });
          F.word('$\\sin(\\alpha+\\beta)$', F.o, F.tl, 'left', 'gold', 38).show(0.4, { delay: 0.5 });
          const e1 = s.tex('\\gold{\\sin(\\alpha+\\beta)}', [1030, 110], { size: 62 });
          e1.show(0.5, { delay: 1 });
          s.at('r1');
          down.hide(0.3);
          s.group(F.f2, F.f3).dim(0.35);
          const R1 = F.seg(F.br, F.p, 'pink', 11);
          R1.draw(0.7);
          F.op.pulse(0.9, { by: 2, delay: 0.7 });
          s.at('p1', 0.2);
          F.word('$\\sin\\alpha\\cos\\beta$', F.br, F.p, 'right', 'pink', 38).show(0.4);
          s.tex('=\\ \\pink{\\sin\\alpha\\cos\\beta}', [1030, 215], { size: 62 }).show(0.5, { delay: 0.5 });
          s.at('r2');
          F.f1.dim(0.35);
          F.f3.undim(0.3);
          const R2 = F.seg(F.p, F.tr, 'orange', 11);
          R2.draw(0.7);
          F.pq.pulse(0.9, { by: 2, delay: 0.7 });
          s.at('p2', 0.2);
          F.word('$\\cos\\alpha\\sin\\beta$', F.p, F.tr, 'right', 'orange', 38).show(0.4);
          s.tex('+\\ \\orange{\\cos\\alpha\\sin\\beta}', [1030, 320], { size: 62 }).show(0.5, { delay: 0.5 });
          s.at('eq');
          s.group(F.f1, F.f2).undim(0.3);
          s.group(R1, R2).pulse(0.8, { by: 1.6, gap: 0.4 });
          L.pulse(0.9, { by: 1.6, delay: 1.2 });
          s.tex(() => `\\gold{${f2(S(al.v + be.v))}}=\\pink{${f2(S(al.v) * K(be.v))}}+\\orange{${f2(+f2(S(al.v + be.v)) - +f2(S(al.v) * K(be.v)))}}`, [1025, 455], { size: 46 }).show(0.5, { delay: 1.4 });
          s.at('drag');
          al.to(16, 1.5);
          al.to(54, 2, { delay: 1.6 });
          al.to(35, 1.2, { delay: 3.7 });
        },
        ask: { q: '余弦也有一条：$\\cos(\\alpha+\\beta)$ 由 $\\cos\\alpha\\cos\\beta$ 和 $\\sin\\alpha\\sin\\beta$ 组成。中间是加号还是减号？', options: ['加号，跟正弦一样', '减号'], answer: 1, why: '不用死记。看长方形的上下两条边，答案就写在上面。' },
      },
      {
        title: '下边减一截',
        say: '再看上下两条边。[bot]底边是{$\\cos\\alpha\\cos\\beta$|余弦乘余弦}。[top]上边被顶点分成两截：[m]右边多出来的，是{$\\sin\\alpha\\sin\\beta$|正弦乘正弦}；[c]左边剩下的，才是{$\\cos(\\alpha+\\beta)$|余弦阿尔法加贝塔}。[minus]从底边里去掉一截，当然是减号。[pit]考试常有人写成加号。想一想，角变大，余弦要变小，加上去就反了。',
        draw(s) {
          const al = s.num(35);
          const be = s.num(30, { min: 18, max: 45, step: 1, label: '$\\beta$', fmt: (v) => `${Math.round(v)}°` });
          const F = figure(s, al, be, { O: [200, 540], U: 440 });
          s.at(0);
          s.group(base(F)).show(0.4);
          s.group(F.a1, F.b1, F.a2).show(0.4);
          s.at('bot');
          const B = F.seg(F.o, F.br, 'blue', 11);
          B.draw(0.8);
          F.word('$\\cos\\alpha\\cos\\beta$', F.o, F.br, 'down', 'blue', 40).show(0.4, { delay: 0.5 });
          s.at('top', 0.2);
          const v = s.dot(F.q, { c: 'ink', r: 13 });
          v.pop();
          s.at('m');
          const M = F.seg(F.q, F.tr, 'green', 11);
          M.draw(0.7);
          s.label('$\\sin\\alpha\\sin\\beta$', () => [Math.max(F.q()[0] + 92, (F.q()[0] + F.tr()[0]) / 2), F.q()[1]], { size: 36, c: 'green', dir: 'up', gap: 18 }).show(0.4, { delay: 0.5 });
          s.at('c');
          const Cc = F.seg(F.tl, F.q, 'gold', 11);
          Cc.draw(0.7);
          const drop = s.line(F.q, () => [F.q()[0], F.o()[1]], { c: 'gold', w: 3, dash: true });
          drop.draw(0.6, { delay: 0.6 });
          s.label('$\\cos(\\alpha+\\beta)$', () => [Math.min(F.q()[0] - 100, (F.q()[0] + F.tl()[0]) / 2), F.q()[1]], { size: 36, c: 'gold', dir: 'up', gap: 18 }).show(0.4, { delay: 0.5 });
          s.at('minus', -0.6);
          s.tex('\\gold{\\cos(\\alpha+\\beta)}', [960, 130], { size: 64 }).show(0.4);
          s.tex('=\\ \\blue{\\cos\\alpha\\cos\\beta}', [960, 240], { size: 64 }).show(0.4, { delay: 0.5 });
          const neg = s.tex('\\p{m}{-}\\ \\green{\\sin\\alpha\\sin\\beta}', [960, 350], { size: 64 });
          neg.show(0.4, { delay: 1 });
          neg.part('m').color('red', 0.3, { delay: 1.4 });
          neg.part('m').pulse(0.9, { by: 1.8, delay: 1.5 });
          const cut = s.line(() => [F.q()[0], F.o()[1]], F.br, { c: 'green', w: 11 });
          cut.draw(0.7, { delay: 1.4 });
          s.at('pit', 0.1);
          s.tex(() => `\\gold{${f2(K(al.v + be.v))}}=\\blue{${f2(K(al.v) * K(be.v))}}-\\green{${f2(+f2(K(al.v) * K(be.v)) - +f2(K(al.v + be.v)))}}`, [960, 480], { size: 54 }).show(0.4);
          s.at('pit', 1.8);
          be.to(18, 1.4);
          be.to(45, 2.4, { delay: 1.6 });
          be.to(35, 1.2, { delay: 4.2 });
        },
      },
      {
        title: '拼出新角',
        say: '有了它，75 度就能拆成 45 加 30，[v]算出来约 0.97。[minus]把{$\\beta$|贝塔}换成负的，就是差角公式，符号反过来。[rev]倒着用也行：看见正弦乘余弦、余弦乘正弦这一长串，[one]合起来就是一个{$\\sin45^\\circ$|正弦 45 度}。[back]最后回到那根杆子：30 加 60，一截 0.25，一截 0.75，[fin]接起来，正好 1 米。',
        draw(s) {
          const al = s.num(45);
          const be = s.num(30, { min: 12, max: 60, step: 1, label: '$\\beta$', fmt: (v) => `${Math.round(v)}°` });
          const F = figure(s, al, be, { O: [130, 592], U: 500 });
          s.at(0);
          s.group(base(F)).show(0.4);
          s.group(F.a1, F.b1).show(0.4);
          const L = F.seg(F.o, F.tl, 'gold', 11);
          const R1 = F.seg(F.br, F.p, 'pink', 11);
          const R2 = F.seg(F.p, F.tr, 'orange', 11);
          s.group(L, R1, R2).draw(0.7, { gap: 0.4, delay: 0.4 });
          const num = (a, b, c) => s.label(() => f2(c()), () => [a()[0], (a()[1] + b()[1]) / 2], { size: 42, dir: 'right', gap: 18 });
          const n1 = num(F.br, F.p, () => S(al.v) * K(be.v));
          const n2 = num(F.p, F.tr, () => +f2(S(al.v + be.v)) - +f2(S(al.v) * K(be.v)));
          n1.color('pink', 0);
          n2.color('orange', 0);
          s.group(n1, n2).show(0.4, { delay: 1.4 });
          const X = 960;
          const e = [
            s.tex('\\sin75^\\circ=\\sin(45^\\circ+30^\\circ)', [X, 110], { size: 52 }),
            s.tex('=\\frac{\\sqrt6+\\sqrt2}{4}\\approx\\gold{0.97}', [X, 220], { size: 56 }),
          ];
          e[0].write(0.9, { delay: 0.4 });
          s.at('v');
          e[1].show(0.5);
          L.pulse(0.8, { by: 1.6 });
          s.at('minus');
          s.group(e).hide(0.4);
          const d = [
            s.tex('\\sin(\\alpha-\\beta)', [X - 20, 90], { size: 52, c: 'gold' }),
            s.tex('=\\sin\\alpha\\cos\\beta\\ \\red{-}\\ \\cos\\alpha\\sin\\beta', [X - 20, 165], { size: 46 }),
            s.tex('\\cos(\\alpha-\\beta)', [X - 20, 285], { size: 52, c: 'gold' }),
            s.tex('=\\cos\\alpha\\cos\\beta\\ \\red{+}\\ \\sin\\alpha\\sin\\beta', [X - 20, 360], { size: 46 }),
          ];
          s.group(d[0], d[1]).show(0.5, { delay: 0.3 });
          s.group(d[2], d[3]).show(0.5, { delay: 1.8 });
          s.at('rev');
          s.group(d).hide(0.4);
          al.to(20, 1.6);
          be.to(25, 1.6);
          const long = [
            s.tex('\\pink{\\sin20^\\circ\\cos25^\\circ}', [X, 110], { size: 56 }),
            s.tex('+\\ \\orange{\\cos20^\\circ\\sin25^\\circ}', [X, 200], { size: 56 }),
          ];
          s.group(long).show(0.4, { gap: 0.8, delay: 0.3 });
          s.at('one', 0.2);
          const r = s.tex('=\\gold{\\sin45^\\circ}', [X, 310], { size: 68 });
          r.pop();
          L.pulse(0.9, { by: 1.6 });
          s.at('back', -0.1);
          s.group(long, r).hide(0.4);
          al.to(30, 1.8);
          be.to(60, 1.8);
          s.tex(() => `\\sin(${Math.round(al.v)}^\\circ+${Math.round(be.v)}^\\circ)`, [X, 160], { size: 62 }).show(0.4, { delay: 0.4 });
          s.at('back', 2.3);
          R1.pulse(0.8, { by: 1.7 });
          R2.pulse(0.8, { by: 1.7, delay: 1.4 });
          s.at('fin', -0.2);
          s.tex(() => `=\\pink{${f2(S(al.v) * K(be.v))}}+\\orange{${f2(+f2(S(al.v + be.v)) - +f2(S(al.v) * K(be.v)))}}=\\gold{${f2(S(al.v + be.v))}}`, [X, 280], { size: 56 }).write(0.9);
          F.oq.pulse(1, { by: 1.8, delay: 0.8 });
          L.pulse(1, { by: 1.6, delay: 0.8 });
        },
      },
    ],
  };
};
