// 数列的概念与递推
// 核心画面：上楼梯的最后一步只能从前一级或前两级迈上来，两股走法汇到一起，长出 1、2、3、5、8
export default ({ range, lerp, clamp }) => {
  // 楼梯：第 i 级踏面的中心
  const SX = 50;
  const SY = 585;
  const DX = 118;
  const DY = 78;
  const tread = (i) => [SX + DX * (i + 0.5), SY - DY * i];
  const stairs = (s, n = 5) => {
    const pts = [[SX, SY]];
    for (let i = 0; i <= n; i++) pts.push([SX + DX * i, SY - DY * i], [SX + DX * (i + 1), SY - DY * i]);
    pts.push([SX + DX * (n + 1), SY]);
    return s.poly(pts, { c: 'dim', w: 4, fill: 0.12, glow: 0 });
  };
  const levelNames = (s, n = 5) => range(1, n + 1).map((i) => s.label(`第 ${i} 级`, [tread(i)[0], SY + 24], { size: 27, c: 'dim' }));
  const count = (s, i, v, o = {}) => s.label(String(v), [tread(i)[0], tread(i)[1] + 40], { size: 50, c: 'gold', weight: 700, ...o });
  /** 沿着给出的几级一跳一跳往上走，u 走过几跳 */
  const hop = (levels, u) => {
    const k = Math.min(levels.length - 2, Math.floor(u));
    const f = clamp(u - k);
    const [A, B] = [tread(levels[k]), tread(levels[k + 1])];
    return [lerp(A[0], B[0], f), lerp(A[1], B[1], f) - 200 * f * (1 - f)];
  };
  const walker = (s, levels) => {
    const u = s.num(0);
    const p = s.person(() => hop(levels, u.v), { h: 92, c: 'ink' });
    return (d, delay = 0, keep = false) => {
      p.show(0.15, { delay });
      u.to(levels.length - 1, d, { ease: 'lin', delay: delay + 0.15 });
      if (!keep) p.hide(0.2, { delay: delay + d + 0.3 });
    };
  };
  /** 一条走法：迈一级是短砖，迈两级是长砖 */
  const strip = (s, x, y, list, cs, U = 74) => {
    let at = x;
    return s.group(list.map((v, i) => {
      const c = cs[i] || 'dim';
      const g = [s.rect(at, y - 23, v * U - 8, 46, { c, fill: c === 'dim' ? 0.16 : 0.5, w: 2.5, glow: 0 }), s.label(String(v), [at + (v * U - 8) / 2, y], { size: 32 })];
      at += v * U;
      return g;
    }).flat());
  };
  const f = (n) => n * n - 5 * n + 4;
  const neg = (v) => String(v).replace('-', '−');

  return {
    scenes: [
      {
        title: '上楼梯',
        say: '上楼梯，一次可以迈一级，也可以迈两级。[one]上到第 1 级，只有 1 种走法。[two]第 2 级，2 种。[three]第 3 级，数一数，3 种。[q]那么上到第 4 级，有几种？',
        draw(s) {
          s.at(0.1);
          stairs(s).draw(0.9);
          s.group(levelNames(s)).show(0.4, { gap: 0.08, delay: 0.3 });
          s.at(0.5);
          walker(s, [0, 1, 3])(2.4, 0.3);
          const X = 930;
          const head = (t, y) => s.label(t, [X - 26, y], { size: 32, c: 'dim', dir: 'left', gap: 0 });
          s.at('one');
          walker(s, [0, 1])(0.8);
          head('第 1 级', 95).show();
          strip(s, X, 95, [1], []).show(0.4, { delay: 0.6 });
          count(s, 1, 1).pop(0.5, { delay: 1 });
          s.at('two');
          walker(s, [0, 1, 2])(0.9);
          walker(s, [0, 2])(0.6, 1.1);
          head('第 2 级', 190).show();
          strip(s, X, 190, [1, 1], []).show(0.4, { delay: 0.5 });
          strip(s, X, 246, [2], []).show(0.4, { delay: 1.4 });
          count(s, 2, 2).pop(0.5, { delay: 1.6 });
          s.at('three');
          walker(s, [0, 1, 2, 3])(1);
          walker(s, [0, 1, 3])(0.8, 1);
          walker(s, [0, 2, 3])(0.8, 1.9);
          head('第 3 级', 341).show();
          strip(s, X, 341, [1, 1, 1], []).show(0.4, { delay: 0.6 });
          strip(s, X, 397, [1, 2], []).show(0.4, { delay: 1.4 });
          strip(s, X, 453, [2, 1], []).show(0.4, { delay: 2.3 });
          count(s, 3, 3).pop(0.5, { delay: 2.6 });
          s.at('q', 0.3);
          const m = count(s, 4, '?', { c: 'pink', size: 62 });
          m.pop();
          m.pulse(0.9, { by: 1.4, delay: 0.9 });
          head('第 4 级', 548).show();
          s.label('?', [X + 14, 548], { size: 52, c: 'pink', dir: 'right', gap: 0 }).pop();
        },
        ask: { q: '上到第 4 级，一共有几种走法？', options: ['4 种', '5 种', '6 种'], answer: 1, why: '1、2、3 后面不一定是 4。别忙着一种一种凑，先想想：最后一步是从哪儿迈上来的？' },
      },
      {
        title: '最后一步',
        say: '站在第 4 级往回看，最后一步只有两种可能。[a]从第 3 级迈一级上来，走到第 3 级有 3 种走法；[b]从第 2 级迈两级上来，走到第 2 级有 2 种。[sum]合起来，5 种。[five]第 5 级也一样，5 加 3，8 种。[rule]每一项由前面的项推出来，这样的式子，叫递推公式。',
        draw(s) {
          s.at(0);
          stairs(s).show(0.3);
          s.group(levelNames(s)).show(0.3);
          const cs = [1, 2, 3].map((v) => count(s, v, v));
          s.group(cs).show(0.3);
          const me = s.person(tread(4), { h: 92, c: 'ink' });
          me.pop(0.4, { delay: 0.3 });
          me.pulse(0.8, { by: 1.2, delay: 1.2 });
          const jump = (i, j, bend, c) => s.link([tread(i)[0], tread(i)[1] - 12], [tread(j)[0] - 24, tread(j)[1] - 14], { bend, c, w: 6 });
          const j1 = jump(3, 4, 46, 'blue');
          const j2 = jump(2, 4, 96, 'pink');
          const X = 830;
          const Y = [95, 155, 215, 330, 390];
          s.at('a');
          j1.draw(0.7);
          cs[2].pulse(0.8, { by: 1.5 });
          const A = [[1, 1, 1], [1, 2], [2, 1]].map((q, i) => strip(s, X, Y[i], [...q, 1], q.map(() => 'dim').concat('blue')));
          s.at('a', 0.9);
          A.forEach((g, i) => g.show(0.35, { delay: i * 0.45 }));
          const ta = s.label('3 种', [X + 330, Y[1]], { size: 48, c: 'blue', dir: 'right', gap: 0 });
          ta.show(0.4, { delay: 1.6 });
          s.at('b');
          j2.draw(0.8);
          cs[1].pulse(0.8, { by: 1.5 });
          const B = [[1, 1], [2]].map((q, i) => strip(s, X, Y[3 + i], [...q, 2], q.map(() => 'dim').concat('pink')));
          s.at('b', 0.9);
          B.forEach((g, i) => g.show(0.35, { delay: i * 0.5 }));
          const tb = s.label('2 种', [X + 330, (Y[3] + Y[4]) / 2], { size: 48, c: 'pink', dir: 'right', gap: 0 });
          tb.show(0.4, { delay: 1.5 });
          s.at('sum');
          const e = s.tex('\\blue{3}+\\pink{2}=\\gold{5}', [1000, 515], { size: 74 });
          e.write(0.7);
          const c4 = count(s, 4, 5);
          c4.pop(0.5, { delay: 0.6 });
          s.at('five', -0.3);
          s.group(...A, ...B, ta, tb, e, j1, j2).hide(0.4);
          me.hide(0.3);
          s.at('five', 0.2);
          s.group(jump(4, 5, 46, 'blue')).draw(0.7);
          s.group(jump(3, 5, 96, 'pink')).draw(0.7, { delay: 0.6 });
          c4.pulse(0.7, { by: 1.4 });
          cs[2].pulse(0.7, { by: 1.4, delay: 0.6 });
          const e2 = s.tex('\\blue{5}+\\pink{3}=\\gold{8}', [1000, 210], { size: 74 });
          e2.write(0.8, { delay: 0.8 });
          const c5 = count(s, 5, 8);
          c5.pop(0.5, { delay: 1.8 });
          s.at('rule');
          const r = s.tex('\\p{n}{\\gold{a_{n}}}=\\p{a}{\\blue{a_{n-1}}}+\\p{b}{\\pink{a_{n-2}}}', [1018, 360], { size: 54 });
          r.write(1.2);
          s.label('递推公式', [1018, 445], { size: 40, c: 'dim' }).show(0.5, { delay: 1.2 });
          s.at('rule', 2);
          s.group(cs[0], cs[1], cs[2], c4, c5).pulse(0.5, { by: 1.4, gap: 0.3 });
        },
      },
      {
        title: '一步到位',
        say: '有了递推，就能[go]一项一项往后走。可是想要第 100 项，还得走九十多步。[jump]有的数列能一步到位：[sq]1，4，9，16，[gen]第 n 项就是{$n^2$|n 的平方}。[hund]想要第 100 项，直接代进去，一万。[nm]给个位置就算出那个数，这叫通项公式。',
        draw(s) {
          const fib = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89];
          const X = (i) => 92 + i * 112;
          const cards = fib.map((v, i) => s.card([X(i), 150], String(v), { w: 88, h: 88, size: 42, c: 'gold' }));
          s.at(0.2);
          s.label('递推：一项推一项', [48, 58], { size: 34, c: 'gold', dir: 'right', gap: 0 }).show();
          s.group(cards.slice(0, 2)).pop(0.4, { gap: 0.2 });
          const u = s.num(1);
          const ball = s.dot(() => {
            const k = Math.min(8, Math.floor(u.v));
            const q = u.v - k;
            return [lerp(X(k), X(k + 1), q), 92 - 130 * q * (1 - q)];
          }, { c: 'ink', r: 10 });
          s.at('go');
          ball.show(0.2);
          u.to(9, 4.8, { ease: 'lin' });
          cards.slice(2).forEach((c, i) => c.pop(0.35, { delay: 0.5 + i * 0.6 }));
          s.label('$\\cdots$', [1196, 150], { size: 50, c: 'dim' }).show(0.5, { delay: 4.9 });
          s.at('jump');
          s.group(cards).dim(0.35);
          ball.hide(0.3);
          const n = s.num(1, { min: 1, max: 100, step: 1, label: '第几项 $n$', fmt: (v) => `n = ${Math.round(v)}` });
          const N = () => Math.max(1, Math.round(n.v));
          const L = 330;
          const sx = 150;
          const sy = 270;
          s.label('通项：一步到位', [48, 240], { size: 34, c: 'blue', dir: 'right', gap: 0 }).show();
          const sq = s.custom((ctx, { a, c }) => {
            const k = N();
            const u1 = L / Math.max(k, 4);
            const w = k * u1;
            ctx.fillStyle = c('blue', 0.32);
            ctx.fillRect(sx, sy + L - w, w, w);
            ctx.strokeStyle = c('blue', k > 40 ? 0.45 : 0.95);
            ctx.lineWidth = k > 40 ? 0.7 : k > 15 ? 1.2 : 2.5;
            ctx.beginPath();
            for (let i = 0; i <= k; i++) {
              ctx.moveTo(sx + i * u1, sy + L - w);
              ctx.lineTo(sx + i * u1, sy + L);
              ctx.moveTo(sx, sy + L - i * u1);
              ctx.lineTo(sx + w, sy + L - i * u1);
            }
            ctx.stroke();
          });
          s.at('sq', -0.2);
          sq.show(0.3);
          const row = s.label(() => `第 **${N()}** 项`, [860, 330], { size: 48, c: 'dim' });
          row.show(0.3);
          const val = s.tex(() => `\\blue{${N() * N()}}`, [860, 440], { size: 104 });
          val.show(0.3);
          n.to(2, 0.3, { delay: 0.7 });
          n.to(3, 0.3, { delay: 1.3 });
          n.to(4, 0.3, { delay: 1.9 });
          s.at('gen');
          const g = s.tex('\\p{a}{a_n}=\\p{n}{n^2}', [860, 565], { size: 72 });
          g.write(0.8);
          s.at('hund');
          n.to(100, 1.5);
          val.pulse(0.8, { by: 1.2, delay: 1.6 });
          s.at('nm', 0.4);
          g.part('n').pulse(0.8, { by: 1.4 });
          s.at('nm', 2.2);
          n.to(12, 1.4);
        },
      },
      {
        title: '数列是函数',
        say: '位置定了，数就定了，这不就是函数吗？[f]比如这一个，[curve]当成抛物线画出来，[low]最低点在 2.5 的位置，高度是{$-\\frac94$|负的四分之九}。[q]那么数列里最小的一项，就是它了？',
        draw(s) {
          const g = s.plane({ x: [0, 7], y: [-4, 11.5], box: [50, 20, 760, 610], xstep: 1, ystep: 2, yfmt: neg, xl: 'n', yl: 'a_n' });
          s.at(0.1);
          g.draw(0.9);
          s.at('f', -0.2);
          s.tex('a_n=n^2-5n+4', [1035, 150], { size: 54 }).write(0.9);
          s.at('curve');
          g.curve(f, [0.2, 6.2], { c: 'blue', w: 5 }).draw(1.5);
          s.at('low');
          const p = g.dot([2.5, f(2.5)], { c: 'pink', r: 13 });
          p.pop();
          g.line([2.5, 0], [2.5, f(2.5)], { c: 'pink', w: 3, dash: true }).draw(0.4);
          s.label('最低点', [1035, 300], { size: 40, c: 'pink' }).show(0.4, { delay: 0.3 });
          s.tex('\\left(2.5,\\,-\\tfrac94\\right)', [1035, 380], { size: 56, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('q');
          p.pulse(1, { by: 1.7 });
          s.label('最小的一项？', [1035, 510], { size: 44, c: 'gold' }).pop(0.5, { delay: 0.6 });
        },
        ask: { q: '数列最小的一项，就是抛物线最低点的 $-\\dfrac94$ 吗？', options: ['就是它', '不是，数列里没有这一项'], answer: 1, why: '最低点在第 2.5 个位置。可是数列里只有第 2 项、第 3 项，哪来的第 2.5 项？' },
      },
      {
        title: '没有第 2.5 项',
        say: '数列里没有第 2.5 项。[pts]位置只能取 1、2、3，图象是一个个孤立的点。[min]离 2.5 最近的，是第 2 项和第 3 项，都是负 2，它们才最小。[drag]把数列当函数看，时刻记着：位置只能是正整数。',
        draw(s) {
          const g = s.plane({ x: [0, 7], y: [-4, 11.5], box: [50, 20, 760, 610], xstep: 1, ystep: 2, yfmt: neg, xl: 'n', yl: 'a_n' });
          s.at(0);
          g.show(0.2);
          const cv = g.curve(f, [0.2, 6.2], { c: 'blue', w: 5 });
          cv.show(0.2);
          const p = g.dot([2.5, f(2.5)], { c: 'pink', r: 13 });
          p.show(0.2);
          s.at(1);
          p.hide(0.6);
          s.tex('a_n=n^2-5n+4', [1035, 130], { size: 54 }).show(0.3);
          s.at('pts', 0.2);
          cv.dim(0.13, 0.8);
          const n = s.num(1, { min: 1, max: 6, step: 1, label: '第几项 $n$', fmt: (v) => `n = ${Math.round(v)}` });
          const N = () => Math.round(n.v);
          const dots = range(1, 7).map((k) => g.dot([k, f(k)], { c: 'gold', r: 12 }));
          s.group(dots).pop(0.4, { gap: 0.28 });
          s.group(range(5, 7).map((k) => g.line([k, 0], [k, f(k)], { c: 'gold', w: 2.5, dash: true, a: 0.6 }))).show(0.4, { gap: 0.28, delay: 1.1 });
          const mark = s.circle(() => g.P([N(), f(N())]), 24, { c: 'ink', w: 4 });
          s.at('min');
          s.group(dots[1], dots[2]).pulse(0.9, { by: 1.7 });
          s.group(dots[1], dots[2]).color('green', 0.4);
          g.line([0, -2], [6.6, -2], { c: 'green', w: 3, dash: true }).draw(0.9, { delay: 0.5 });
          s.tex('\\green{a_2=a_3=-2}', [1035, 265], { size: 62 }).write(0.9, { delay: 0.9 });
          s.at('drag');
          mark.show(0.3);
          s.tex(() => `a_{${N()}}=${neg(f(N()))}`, [1035, 430], { size: 76, c: 'gold' }).show(0.3);
          n.to(6, 3.6, { ease: 'lin' });
          s.wait(3.8);
          n.to(3, 1, { ease: 'lin' });
        },
      },
      {
        title: '第一项要单看',
        say: '从头加到第 n 项的和，记作{$S_n$|S n}。[bars]比如这些和：2，5，10，17。[d]每根比前一根高出来的那截，就是新加进来的一项：[vals]3，5，7。[first]可第一根左边没有柱子，整根都是第一项，是 2。[bad]照后面的规律往回套，会写成 1，就错了。',
        draw(s) {
          const S = [2, 5, 10, 17];
          const k = 27;
          const base = 585;
          const X = (i) => 120 + i * 165;
          const Wd = 112;
          s.at(0.3);
          const def = s.tex('S_n=a_1+a_2+\\cdots+a_n', [1010, 120], { size: 46 });
          def.write(1.4);
          s.line([80, base], [770, base], { c: 'dim', w: 3 }).draw(0.6);
          s.at('bars');
          const bars = S.map((v, i) => s.rect(X(i), base - v * k, Wd, v * k, { c: 'blue', fill: 0.4, w: 3, glow: 0 }));
          s.group(bars).show(0.35, { gap: 0.6 });
          const num = S.map((v, i) => s.label(String(v), [X(i) + Wd / 2, base - v * k - 32], { size: 44, c: 'blue' }));
          s.group(num).show(0.35, { gap: 0.6 });
          def.hide(0.4, { delay: 1.6 });
          s.tex('S_n=n^2+1', [1010, 120], { size: 62, c: 'blue' }).show(0.5, { delay: 2 });
          s.at('d');
          const top = [1, 2, 3].map((i) => s.rect(X(i), base - S[i] * k, Wd, (S[i] - S[i - 1]) * k, { c: 'gold', fill: 0.55, w: 4 }));
          const lv = [1, 2, 3].map((i) => s.line([X(i - 1) + Wd, base - S[i - 1] * k], [X(i), base - S[i - 1] * k], { c: 'gold', w: 3, dash: true }));
          s.group(lv).draw(0.5, { gap: 0.5 });
          s.group(top).show(0.4, { gap: 0.5, delay: 0.3 });
          s.at('vals', -0.1);
          const add = [1, 2, 3].map((i) => s.label(`+${S[i] - S[i - 1]}`, [X(i) + Wd / 2, base - ((S[i] + S[i - 1]) / 2) * k], { size: 44, weight: 700 }));
          s.group(add).pop(0.4, { gap: 0.55 });
          s.tex('a_n=S_n-S_{n-1}', [1010, 230], { size: 54, c: 'gold' }).write(0.8, { delay: 0.3 });
          s.tex('=2n-1\\quad(n\\ge2)', [1010, 312], { size: 46, c: 'gold' }).show(0.5, { delay: 1.6 });
          s.at('first');
          const q = s.rect(X(0) - 60, base - 11 * k, 46, 11 * k, { c: 'red', w: 3, dash: true });
          q.show(0.4);
          s.label('?', [X(0) - 37, base - 5.5 * k], { size: 44, c: 'red' }).show(0.4);
          bars[0].color('green', 0.5, { delay: 0.9 });
          bars[0].pulse(0.8, { by: 1.8, delay: 0.9 });
          s.tex('a_1=S_1=\\green{2}', [1010, 435], { size: 60 }).write(0.8, { delay: 1.6 });
          s.at('bad');
          s.tex('2\\times1-1=\\red{1}', [990, 555], { size: 54 }).write(0.9);
          s.line([830, 590], [1150, 520], { c: 'red', w: 6 }).draw(0.5, { delay: 2.2 });
        },
      },
      {
        title: '起点和规则',
        say: '回到楼梯。前两项是 1 和 2，[climb]一路加上去，[ten]上到第 10 级，有 89 种走法。[change]规则不改，只把第一项换成 3，[all]后面全变了。[fin]所以递推公式，一定要带着起点。',
        draw(s) {
          const a = s.num(1, { min: 1, max: 5, step: 1, label: '第 1 项', fmt: (v) => String(Math.round(v)) });
          const seq = () => {
            const q = [Math.round(a.v), 2];
            while (q.length < 10) q.push(q[q.length - 1] + q[q.length - 2]);
            return q;
          };
          const X = (i) => 50 + i * 118;
          const Y = (i) => 560 - i * 47;
          const u = s.num(1);
          s.at(0.1);
          const st = range(10).map((i) => s.rect(X(i), () => Y(i), 118, () => 610 - Y(i), { c: 'dim', fill: 0.12, w: 3, glow: 0 }));
          s.group(st).show(0.25, { gap: 0.07 });
          const t = range(10).map((i) => s.label(() => String(seq()[i]), [X(i) + 59, 606 - (610 - Y(i)) / 2 + 2], { size: 42, c: i < 2 ? 'green' : 'gold', weight: 700 }));
          s.at(1.1).group(t.slice(0, 2)).pop(0.4, { gap: 0.4 });
          const me = s.person(() => {
            const k = Math.min(8, Math.floor(u.v));
            const q = u.v - k;
            return [lerp(X(k), X(k + 1), q) + 59, lerp(Y(k), Y(k + 1), q) - 110 * q * (1 - q)];
          }, { h: 92, c: 'ink' });
          me.pop(0.4, { delay: 0.6 });
          s.at('climb');
          const dur = Math.max(2.4, s.span('climb', 'ten') + 0.9);
          u.to(9, dur, { ease: 'lin' });
          s.group(t.slice(2)).pop(0.35, { gap: dur / 8, delay: 0.1 });
          s.at('ten', 1.2);
          t[9].pulse(0.9, { by: 1.5 });
          s.at('change', 1.8);
          a.to(3, 0.4);
          t[0].pulse(0.9, { by: 1.7 });
          s.at('all');
          s.group(t.slice(2)).pulse(0.45, { by: 1.45, gap: 0.14 });
          s.at('fin', 0.3);
          s.tex('a_n=a_{n-1}+a_{n-2}', [330, 130], { size: 54 }).show(0.4);
          s.label(() => `起点 **${seq()[0]}** 和 **2**`, [330, 215], { size: 44, c: 'green' }).pop(0.5, { delay: 0.8 });
        },
      },
    ],
  };
};
