// 锐角三角函数
// 核心画面：角不变，三角形随便放大，对边除以斜边的得数一动不动
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const sin = (d) => Math.sin(rad(d));
  const cos = (d) => Math.cos(rad(d));
  const tan = (d) => Math.tan(rad(d));
  const A37 = (Math.atan2(3, 4) * 180) / PI;

  // 角很小时把度数往外挪，免得压到边
  const angLabel = (s, A, th) => s.label(() => `$${Math.round(th.v)}^\\circ$`, () => {
    const q = Math.max(114, 27 / sin(th.v / 2));
    return [A[0] + q * cos(th.v / 2), A[1] - q * sin(th.v / 2)];
  }, { size: 40, c: 'green' });

  // 两架滑梯：立柱高 h、滑板长 len，板的一头搭在柱子上 v 高的地方
  const GY = 584;
  const U = 64;
  const slide = (s, x0, h, len, v, c) => {
    const foot = () => x0 + Math.sqrt(len * len - v.v * v.v) * U;
    return {
      foot,
      pole: s.line([x0, GY], [x0, GY - h * U], { c: 'pink', w: 12 }),
      polel: s.label(`${h} 米`, [x0, GY - (h * U) / 2], { size: 42, c: 'pink', dir: 'left', gap: 18 }),
      board: s.line(() => [x0, GY - v.v * U], () => [foot(), GY], { c: 'gold', w: 12 }),
      boardl: s.label(`${len} 米`, () => {
        const [a, b] = [foot() - x0, v.v * U];
        const L = Math.hypot(a, b);
        return [x0 + a / 2 + (b / L) * 62, GY - b / 2 - (a / L) * 44];
      }, { size: 42, c: 'gold' }),
      ang: s.angle([x0, GY], () => [foot(), GY], () => [x0, GY - v.v * U], { r: 72, c, w: 5, label: `$${Math.round((Math.asin(h / len) * 180) / PI)}^\\circ$`, lgap: 58, lab: { size: 38 } }),
    };
  };

  return {
    scenes: [
      {
        title: '哪架滑梯更陡',
        say: '两架滑梯还没装好。[one]左边这架，柱子高 3 米，滑板长 5 米。[two]右边这架，高 4 米，滑板长 8 米。[ask]凭这几个数，猜猜哪一架更陡？',
        draw(s) {
          s.at(0);
          s.line([40, GY + 8], [1240, GY + 8], { c: 'dim', w: 4 }).draw(0.6);
          const a = slide(s, 140, 3, 5, s.num(0));
          const b = slide(s, 690, 4, 8, s.num(0));
          s.at('one', -0.4);
          a.pole.draw(0.6);
          a.polel.show(0.4, { delay: 0.5 });
          s.at('one', 1.4);
          a.board.draw(0.7);
          a.boardl.show(0.4, { delay: 0.5 });
          s.at('two', -0.2);
          b.pole.draw(0.6);
          b.polel.show(0.4, { delay: 0.5 });
          s.at('two', 1.6);
          b.board.draw(0.7);
          b.boardl.show(0.4, { delay: 0.5 });
          s.at('ask');
          const q = [s.label('?', [330, 300], { size: 130, c: 'ink' }), s.label('?', [960, 270], { size: 130, c: 'ink' })];
          s.group(q).pop(0.5, { gap: 0.3 });
          s.wait(1.4).group(q).pulse(0.9, { by: 1.2, gap: 0.2 });
        },
        ask: { q: '柱高 3 米、板长 5 米；柱高 4 米、板长 8 米。哪架滑梯更陡？', options: ['高 4 米的，它更高', '高 3 米的', '一样陡'], answer: 1, why: '高的不一定陡，板子也更长呢。装起来看就明白了。' },
      },
      {
        title: '比的是占几分之几',
        say: '装起来看。[up]矮的这架，反而更陡！[why]不能只看高，也不能只看长，要看高占板长的几分之几。[r1]3 除以 5，是 0.6；[r2]4 除以 8，只有 0.5。[deg]这个数越大，滑梯就越陡。',
        draw(s) {
          s.line([40, GY + 8], [1240, GY + 8], { c: 'dim', w: 4 }).show(0.3);
          const va = s.num(0);
          const vb = s.num(0);
          const a = slide(s, 140, 3, 5, va, 'green');
          const b = slide(s, 690, 4, 8, vb, 'blue');
          s.at(0).group(a.pole, a.polel, a.board, a.boardl, b.pole, b.polel, b.board, b.boardl).show(0.3);
          s.at(0.8);
          va.to(3, 1.5);
          vb.to(4, 1.5);
          s.at('up', 0.2).group(a.board).pulse(0.9, { by: 1.6 });
          s.at('why', 0.4).group(a.pole, b.pole).pulse(0.8, { by: 1.6, gap: 0.2 });
          s.at('why', 1.6).group(a.board, b.board).pulse(0.8, { by: 1.5, gap: 0.2 });
          s.at('r1');
          s.tex('\\dfrac{\\pink{3}}{\\gold{5}}=0.6', [330, 120], { size: 60 }).show();
          a.pole.signal(0.8, { c: 'ink' });
          s.at('r2');
          s.tex('\\dfrac{\\pink{4}}{\\gold{8}}=0.5', [930, 120], { size: 60 }).show();
          b.pole.signal(0.8, { c: 'ink' });
          s.at('deg').group(a.ang, b.ang).draw(0.6, { gap: 0.4 });
          s.wait(1.4).group(a.ang, b.ang).pulse(0.8, { by: 1.8, gap: 0.3 });
        },
      },
      {
        title: '放大也不变',
        say: '把 0.6 的这架单独拿出来，角固定在 37 度。[grow]整个放大，对边长了，斜边也长了，[same]可两个数一除，还是 0.6！[shrink]缩小呢？照样是 0.6。[why]因为角一样的直角三角形，全都相似。[name]这个比只认角，不认大小，它就叫角 A 的正弦。',
        draw(s) {
          const c = s.num(5, { min: 3, max: 10, step: 0.5, label: '斜边', fmt: (v) => v.toFixed(1) });
          const u = 63;
          const O = [80, 584];
          const P = (k) => [O[0] + 0.8 * k * u, O[1]];
          const Q = (k) => [O[0] + 0.8 * k * u, O[1] - 0.6 * k * u];
          const nest = [3, 5, 7, 9].map((k) => s.poly([O, P(k), Q(k)], { c: 'violet', w: 2.5, fill: 0.05 }));
          const fill = s.poly(() => [O, P(c.v), Q(c.v)], { c: 'violet', w: 0, fill: 0.22 });
          const adj = s.line(O, () => P(c.v), { c: 'dim', w: 6 });
          const opp = s.line(() => P(c.v), () => Q(c.v), { c: 'pink', w: 9 });
          const hyp = s.line(O, () => Q(c.v), { c: 'gold', w: 9 });
          const rt = s.right(O, () => P(c.v), () => Q(c.v), { r: 24 });
          s.at(0).group(fill, adj, opp, hyp).draw(0.7);
          rt.show(0.4, { delay: 0.6 });
          s.at(1.2);
          s.angle(() => P(c.v), O, () => Q(c.v), { r: 74, c: 'green', w: 5, label: '$37^\\circ$', lgap: 44, lab: { size: 40 } }).draw(0.5);
          s.at('grow', -0.5);
          const rows = [
            s.label(() => `对边 **${(0.6 * c.v).toFixed(1)}**`, [1000, 130], { size: 50, c: 'pink' }),
            s.label(() => `斜边 **${c.v.toFixed(1)}**`, [1000, 210], { size: 50, c: 'gold' }),
          ];
          s.group(rows).show();
          s.at('grow');
          c.to(9.5, 2.2);
          s.at('same');
          const r = s.label(() => `对边 ÷ 斜边 = **${((0.6 * c.v) / c.v).toFixed(2)}**`, [985, 330], { size: 50 });
          r.pop();
          r.pulse(0.9, { by: 1.15, delay: 0.6 });
          s.at('shrink');
          c.to(3.5, 1.6);
          s.at('why');
          s.group(nest).show(0.4, { gap: 0.25 });
          c.to(7, 1.6);
          s.at('name', 1.6);
          s.tex('\\sin A=\\dfrac{\\pink{\\text{对边}}}{\\gold{\\text{斜边}}}', [990, 490], { size: 56 }).write(1.2);
          s.label('$A$', [O[0] - 6, O[1] + 4], { size: 46, dir: 'left', gap: 14 }).show();
          c.to(5, 1.6, { delay: 1 });
        },
      },
      {
        title: '站在谁的位置看',
        say: '直角三角形能配出三个比。站在角 A 这儿看，[opp]正对面的是对边，[adj]挨着你的是邻边，[hyp]最长的是斜边。[sin]对比斜，是正弦；[cos]邻比斜，是余弦；[tan]对比邻，是正切。[flip]站到角 B 去看呢？对面和身边换了位置，[swap]B 的正弦，就是 A 的余弦。',
        draw(s) {
          const u = 100;
          const A = [120, 545];
          const C = [120 + 4 * u, 545];
          const B = [120 + 4 * u, 545 - 3 * u];
          const beam = (from, p, q) => s.poly([from, p, q], { c: 'green', w: 0, fill: 0.16 });
          const b1 = beam(A, B, C);
          const ac = s.line(A, C, { c: 'ink', w: 9 });
          const bc = s.line(C, B, { c: 'ink', w: 9 });
          const ab = s.line(A, B, { c: 'ink', w: 9 });
          s.at(0).group(ac, bc, ab).draw(0.6, { gap: 0.15 });
          s.right(A, C, B, { r: 26 }).show(0.4, { delay: 0.7 });
          s.at(0.7).group(s.label('$A$', A, { size: 46, dir: 'left', gap: 14 }), s.label('$B$', B, { size: 46, dir: 'up', gap: 10 }), s.label('$C$', C, { size: 46, dir: 'dr', gap: 6 })).show();
          const eye = s.icon('👀', [A[0] - 20, A[1] + 62], { size: 62 });
          s.at('opp', -1.6);
          eye.pop();
          const tag = (t, p, dir, c) => s.label(t, p, { size: 40, c, dir, gap: 16 });
          s.at('opp');
          b1.show(0.4);
          bc.color('pink');
          bc.pulse(0.8, { by: 1.6 });
          const t1 = tag('对边 3', [C[0], (B[1] + C[1]) / 2], 'right', 'pink');
          t1.show();
          s.at('adj');
          b1.hide(0.5);
          ac.color('blue');
          ac.pulse(0.8, { by: 1.6 });
          const t2 = tag('邻边 4', [(A[0] + C[0]) / 2, A[1]], 'down', 'blue');
          t2.show();
          s.at('hyp');
          ab.color('gold');
          ab.pulse(0.8, { by: 1.6 });
          tag('斜边 5', [(A[0] + B[0]) / 2 - 10, (A[1] + B[1]) / 2], 'ul', 'gold').show();
          const f = (name, fn, at, p, q, cp, cq, v, y) => {
            s.at(at);
            const t = s.tex(`\\${fn} A=\\dfrac{\\${cp}{${p}}}{\\${cq}{${q}}}=${v}`, [980, y], { size: 52 });
            t.show(0.4);
            return t;
          };
          const fs = [f('正弦', 'sin', 'sin', 3, 5, 'pink', 'gold', '0.6', 110), f('余弦', 'cos', 'cos', 4, 5, 'blue', 'gold', '0.8', 250), f('正切', 'tan', 'tan', 3, 4, 'pink', 'blue', '0.75', 390)];
          s.at('flip');
          s.group(fs[0], fs[2]).dim(0.25);
          eye.to([B[0] + 76, B[1] - 34], 1.2);
          s.group(t1, t2).hide(0.3);
          s.at('flip', 1.3);
          const b2 = beam(B, A, C);
          b2.show(0.4);
          ac.color('pink');
          bc.color('blue');
          tag('对边 4', [(A[0] + C[0]) / 2, A[1]], 'down', 'pink').show();
          tag('邻边 3', [C[0], (B[1] + C[1]) / 2], 'right', 'blue').show();
          s.at('swap');
          const g = s.tex('\\sin B=\\dfrac{\\pink{4}}{\\gold{5}}=0.8', [980, 530], { size: 52 });
          g.show();
          s.group(fs[1], g).pulse(0.9, { by: 1.15, delay: 0.5 });
        },
      },
      {
        title: '角一变，全都变',
        say: '现在斜边不动，让角慢慢变大。[rise]正弦往上涨，[fall]余弦往下落。[eq]到 45 度，对边和邻边一样长，正切正好是 1。[over]再抬高，正切冲过 1，越涨越猛；[cap]正弦却永远到不了 1，因为直角边，总比斜边短。',
        draw(s) {
          const th = s.num(15, { min: 15, max: 70, step: 1, label: '角 A', fmt: (v) => `${Math.round(v)}°` });
          const L = 470;
          const A = [70, 560];
          const C = () => [A[0] + L * cos(th.v), A[1]];
          const B = () => [A[0] + L * cos(th.v), A[1] - L * sin(th.v)];
          const adj = s.line(A, C, { c: 'blue', w: 9 });
          const opp = s.line(C, B, { c: 'pink', w: 9 });
          const hyp = s.line(A, B, { c: 'gold', w: 8 });
          s.at(0).group(hyp, adj, opp).draw(0.6);
          s.right(A, C, B, { r: 22 }).show(0.4, { delay: 0.5 });
          s.at(0.6);
          s.angle(C, A, B, { r: 66, c: 'green', w: 5 }).draw(0.4);
          angLabel(s, A, th).show(0.4);
          const y0 = 566;
          const u = 180;
          const bar = (x, f, c, name) => s.group(
            s.rect(x - 60, () => y0 - f(th.v) * u, 120, () => f(th.v) * u, { c, fill: 0.5, w: 3, glow: 0 }),
            s.label(() => `${name} **${f(th.v).toFixed(2)}**`, [x, y0 + 32], { size: 36, c }),
          );
          const b1 = bar(730, sin, 'pink', '正弦');
          const b2 = bar(920, cos, 'blue', '余弦');
          const b3 = bar(1110, tan, 'green', '正切');
          s.at(1).group(b1, b2, b3).show(0.4, { gap: 0.05 });
          const one = s.line([640, y0 - u], [1200, y0 - u], { c: 'ink', w: 3, dash: true });
          one.draw(0.6, { delay: 0.6 });
          s.label('1', [632, y0 - u], { size: 38, dir: 'left', gap: 6 }).show(0.4, { delay: 0.6 });
          s.at('rise', -0.8);
          th.to(34, 3);
          s.at('rise', 0.3);
          opp.pulse(0.8, { by: 1.6 });
          s.at('fall', 0.3);
          adj.pulse(0.8, { by: 1.6 });
          s.at('eq');
          th.to(45, 1.1);
          s.at('eq', 1.7).group(adj, opp).pulse(0.9, { by: 1.8 });
          s.at('eq', 3.4).group(b3).pulse(0.9, { by: 1.3 });
          one.pulse(0.9, { by: 2 });
          s.at('over');
          th.to(68, 2.6);
          s.at('cap');
          s.group(b1).pulse(0.9, { by: 1.25 });
          s.wait(1.6).group(opp, hyp).signal(1, { gap: 0.7, c: 'ink' });
        },
        ask: { q: '角从 30 度翻一倍，变成 60 度，它的正弦也翻一倍吗？', options: ['也翻一倍', '涨了，但不到一倍'], answer: 1, why: '$\\sin30^\\circ=\\frac12$，翻倍就成了 1，可是正弦到不了 1。准确的值，折一折就能看出来。' },
      },
      {
        title: '折出来的准确值',
        say: '拿一个边长是 2 的正三角形，[fold]从中间剪开。底边剩一半，是 1；[thirty]顶上的角也剩一半，30 度，它对着 1，斜边是 2，[half]正弦正好是{$\\frac12$|二分之一}。[sixty]60 度对着的高是{$\\sqrt3$|根号 3}，正弦约 0.87，没有翻倍。[sq]正方形斜着剪开，两条直角边一样长，[one]45 度的正切就是 1。',
        draw(s) {
          const u = 185;
          const P = [70, 580];
          const M = [P[0] + u, P[1]];
          const Q = [P[0] + 2 * u, P[1]];
          const T = [P[0] + u, P[1] - Math.sqrt(3) * u];
          const L = s.poly([P, M, T], { c: 'violet', fill: 0.28, w: 5 });
          const R = s.poly([M, Q, T], { c: 'violet', fill: 0.28, w: 5 });
          s.at(0).cam(410, 437, 1.4, 0.01);
          s.group(L, R).show(0.5);
          const two = s.label('2', [P[0] + u / 2, (P[1] + T[1]) / 2], { size: 46, c: 'gold', dir: 'left', gap: 22 });
          s.at(0.8);
          two.show();
          s.at('fold');
          s.line([M[0], T[1] - 30], [M[0], P[1] + 24], { c: 'ink', w: 3, dash: true }).draw(0.5).hide(0.4, { delay: 1.1 });
          R.move([90, 0], 0.8, { delay: 0.6 });
          R.hide(0.7, { delay: 1.1 });
          s.right(P, M, T, { r: 22 }).show(0.4, { delay: 1.2 });
          const one = s.line(P, M, { c: 'pink', w: 10 });
          one.draw(0.5, { delay: 1.1 });
          const l1 = s.label('1', [P[0] + u / 2, P[1]], { size: 46, c: 'pink', dir: 'down', gap: 4 });
          l1.show(0.4, { delay: 1.3 });
          s.at('thirty');
          const a30 = s.angle(P, T, M, { r: 84, c: 'green', w: 5, label: '$30^\\circ$', lgap: 34, lab: { size: 36 } });
          a30.draw(0.5);
          one.pulse(0.9, { by: 1.7, delay: 1.2 });
          s.line(P, T, { c: 'gold', w: 9 }).draw(0.6, { delay: 1.9 });
          s.at('half');
          s.tex('\\sin30^\\circ=\\dfrac{\\pink{1}}{\\gold{2}}', [590, 330], { size: 52 }).pop();
          s.at('sixty', -0.2).cam(640, 360, 1, 1.2);
          s.at('sixty');
          s.group(one, l1, a30).dim(0.35);
          s.angle(M, P, T, { r: 46, c: 'green', w: 5, label: '$60^\\circ$', lgap: 34, lab: { size: 36 } }).draw(0.5);
          s.line(M, T, { c: 'blue', w: 10 }).draw(0.7, { delay: 0.4 });
          s.label('$\\sqrt3$', [M[0], (M[1] + T[1]) / 2 + 40], { size: 46, c: 'blue', dir: 'right', gap: 14 }).show(0.4, { delay: 0.8 });
          s.tex('\\sin60^\\circ=\\dfrac{\\blue{\\sqrt3}}{\\gold{2}}\\approx0.87', [610, 480], { size: 46 }).show(0.4, { delay: 2.2 });
          s.at('sq');
          const w = 260;
          const [x, y] = [930, 580];
          const s1 = s.poly([[x, y], [x + w, y], [x + w, y - w]], { c: 'violet', fill: 0.28, w: 5 });
          const s2 = s.poly([[x, y], [x + w, y - w], [x, y - w]], { c: 'violet', fill: 0.28, w: 5 });
          s.group(s1, s2).pop(0.5);
          s2.move([-46, -46], 0.7, { delay: 0.8 });
          s2.dim(0.15, 0.5, { delay: 1.4 });
          const legs = [s.line([x, y], [x + w, y], { c: 'blue', w: 10 }), s.line([x + w, y], [x + w, y - w], { c: 'pink', w: 10 })];
          s.group(legs).draw(0.5, { gap: 0.3, delay: 1.5 });
          s.right([x, y], [x + w, y], [x + w, y - w], { r: 22 }).show(0.4, { delay: 1.5 });
          s.at('one');
          s.angle([x + w, y], [x, y], [x + w, y - w], { r: 60, c: 'green', w: 5, label: '$45^\\circ$', lgap: 40, lab: { size: 36 } }).draw(0.5);
          s.tex('\\tan45^\\circ=1', [1040, 170], { size: 52 }).pop(0.5, { delay: 0.5 });
          s.group(legs).pulse(0.8, { by: 1.6, delay: 0.9 });
        },
      },
      {
        title: '风筝飞多高',
        say: '风筝线放出 100 米，和地面成 30 度。[mul]100 乘 0.5，它在 50 米高。[up]线抬到 60 度，也只升到 87 米。[fin]角一定，比就定了。所以不用爬上去，也能算出有多高。',
        draw(s) {
          const th = s.num(12, { min: 15, max: 70, step: 1, label: '线和地面的角', fmt: (v) => `${Math.round(v)}°` });
          const L = 540;
          const G = 580;
          const A = [130, G];
          const K = () => [A[0] + L * cos(th.v), G - L * sin(th.v)];
          const F = () => [A[0] + L * cos(th.v), G];
          s.at(0);
          s.line([40, G], [1240, G], { c: 'dim', w: 4 }).show(0.3);
          s.person([A[0] - 22, G], { h: 104, c: 'violet' }).show(0.3);
          const hl = s.line(F, K, { c: 'pink', w: 7 });
          const str = s.line(A, K, { c: 'gold', w: 5 });
          str.draw(0.7);
          s.icon('🪁', K, { size: 84, flip: true }).pop(0.5, { delay: 0.6 });
          th.to(30, 1.6, { delay: 0.9 });
          s.at(1.4);
          s.angle(F, A, K, { r: 76, c: 'green', w: 5 }).draw(0.5);
          angLabel(s, A, th).show(0.4);
          s.label('100 米', () => [A[0] + (L / 2) * cos(th.v) - 78 * sin(th.v), G - (L / 2) * sin(th.v) - 34 * cos(th.v) - 14], { size: 40, c: 'gold' }).show(0.4);
          s.at('mul', -0.3);
          hl.draw(0.7);
          s.right(A, F, K, { r: 20 }).show(0.4, { delay: 0.5 });
          s.label(() => `${(100 * sin(th.v)).toFixed(0)} 米`, () => [F()[0], (F()[1] + K()[1]) / 2], { size: 46, c: 'pink', dir: 'right', gap: 18 }).show(0.4, { delay: 0.5 });
          const f = s.tex(() => `100\\times\\sin${Math.round(th.v)}^\\circ\\approx${(100 * sin(th.v)).toFixed(0)}`.replace('30^\\circ\\approx', '30^\\circ='), [980, 130], { size: 54 });
          s.at('mul');
          f.show();
          s.at('up');
          th.to(60, 1.8);
          s.at('fin');
          f.pulse(0.9, { by: 1.12 });
          s.wait(1.4);
          th.to(45, 1.4);
          s.wait(1.8);
          th.to(60, 1.4);
        },
      },
    ],
  };
};
