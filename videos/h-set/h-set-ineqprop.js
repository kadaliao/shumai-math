// 不等式的性质
// 核心画面：糖水是坐标纸上的一个点，加糖就是沿 45 度往右上走；线在 45 度的下面会被抬高，在上面反而被压低
export default ({ PI, range, lerp, clamp }) => {
  const f1 = (v) => String(+v.toFixed(1)).replace('-', '−');
  const f2 = (v) => String(+v.toFixed(2)).replace('-', '−');

  return {
    scenes: [
      {
        title: '都加 1',
        say: '一个分数，[f]三分之二。给分子加上 1，[add]分母也加上 1，[g]变成四分之三。[cmp]比一比，变大了。[q]要是换成别的分数，也这样上下都加 1，它一定会变大吗？',
        draw(s) {
          const X = 330;
          const W0 = 720;
          const u = s.num(0);
          const bar = (y, n, on, from, w) => range(n).map((i) => s.rect(() => from() + i * w() + 4, y, () => w() - 8, 120, { c: i < on ? 'gold' : 'dim', fill: i < on ? 0.55 : 0.08, w: 3, glow: 0 }));
          s.at(0.2);
          const top = bar(120, 3, 2, () => X, () => W0 / 3);
          s.group(top).show(0.5, { gap: 0.2 });
          s.at('f');
          const t1 = s.tex('\\frac{\\gold{2}}{3}', [1160, 180], { size: 76 });
          t1.show();
          s.group(top.slice(0, 2)).pulse(0.7, { by: 1.6 });
          s.at('add', -0.4);
          const from = () => lerp(X - W0 / 3, X, u.v);
          const low = bar(370, 4, 3, from, () => lerp(W0 / 3, W0 / 4, u.v));
          s.group(low.slice(1)).show(0.4);
          low[0].pop(0.6, { delay: 0.9 });
          const plus = s.label('+1', () => [from() + lerp(W0 / 6, W0 / 8, u.v), 536], { size: 48, c: 'gold' });
          plus.pop(0.5, { delay: 1 });
          s.at('g');
          u.to(1, 1.2);
          s.tex('\\frac{\\gold{2+1}}{3+1}', [1160, 430], { size: 64 }).show();
          s.at('cmp');
          plus.hide(0.3);
          const a = X + (W0 * 2) / 3;
          const b = X + (W0 * 3) / 4;
          s.line([a, 96], [a, 520], { c: 'ink', w: 4, dash: true }).draw(0.7);
          s.line([b, 340], [b, 520], { c: 'green', w: 4, dash: true }).draw(0.5, { delay: 0.5 });
          s.arrow([a, 540], [b, 540], { c: 'green', w: 7 }).draw(0.6, { delay: 0.9 });
          s.label('多出一截', [b + 14, 540], { size: 40, c: 'green', dir: 'right' }).show(0.5, { delay: 1.2 });
          s.at('q');
          s.tex('\\frac{b+1}{a+1}', [400, 574], { size: 60 }).show();
          s.label('?', [510, 572], { size: 96, c: 'red', weight: 700 }).pop(0.5, { delay: 0.5 });
        },
        ask: { q: '分子、分母同时加上 1，分数一定会变大吗？', options: ['一定变大', '一定变小', '要看原来是什么分数'], answer: 2, why: '试试 $\\frac52$：上下都加 1，变成 $\\frac63$，也就是从 2.5 掉到了 2。同样加 1，差别在哪里？' },
      },
      {
        title: '糖水是一个点',
        say: '拿糖水来想。[pt]横着是整杯几克，竖着是里面的糖几克，一杯糖水就是一个点。[slope]和原点连起来，线越陡，水越甜。[add]加 1 克糖，整杯多 1，糖也多 1，点就往右上斜着走一步。[many]接着加，线越抬越高，[limit]却永远够不到这条 45 度线，那是纯糖。',
        draw(s) {
          const g = s.plane({ x: [0, 12.6], y: [0, 9], box: [70, 20, 830, 593], equal: true, xstep: 2, ystep: 2 });
          const m = s.num(0, { min: 0, max: 6, step: 0.1, label: '加糖 $m$ 克', fmt: f1 });
          const P = () => [6 + m.v, 2 + m.v];
          s.at(0);
          g.draw(0.8);
          s.at('pt');
          const drop = [g.line([0, 2], [6, 2], { c: 'blue', w: 4, dash: true }), g.line([6, 0], [6, 2], { c: 'gold', w: 6 })];
          s.group(drop).draw(0.7, { gap: 1 });
          s.group(g.label('整杯', [12.5, 0.5], { size: 34, c: 'blue', dir: 'left', gap: 0 }), g.label('糖', [0.3, 8.5], { size: 34, c: 'gold', dir: 'right', gap: 0 })).show(0.5, { gap: 1 });
          const ray = g.line([0, 0], () => [P()[0] * 1.0, P()[1]], { c: 'green', w: 7 });
          const ghost = g.line([0, 0], [6, 2], { c: 'green', w: 3, a: 0.4, glow: 0 });
          const d = g.dot(P, { c: 'ink', r: 13 });
          s.at('pt', 2);
          d.pop();
          s.at('slope');
          ghost.show(0.1);
          ray.draw(0.9);
          const X = 1080;
          const pc = s.tex(() => `\\frac{\\gold{${f1(2 + m.v)}}}{\\blue{${f1(6 + m.v)}}}`, [X, 190], { size: 76 });
          const big = s.label(() => `甜度 **${Math.round((100 * (2 + m.v)) / (6 + m.v))}%**`, [X, 330], { size: 50, c: 'green' });
          s.group(pc, big).show(0.5, { gap: 0.5 });
          s.at('add', 0.4);
          s.group(drop).hide(0.4);
          const st = [g.arrow([6, 2], [7, 2], { c: 'blue', w: 5 }), g.arrow([7, 2], [7, 3], { c: 'gold', w: 5 })];
          s.group(st).draw(0.5, { gap: 1 });
          m.to(1, 1, { delay: 2.4 });
          const trail = g.line([6, 2], P, { c: 'ink', w: 3, dash: true });
          trail.show(0.2, { delay: 2.4 });
          s.at('many');
          s.group(st).hide(0.4);
          m.to(6, Math.max(2, s.span('many', 'limit') + 0.4), { ease: 'lin' });
          s.at('limit', 0.5);
          const pure = g.line([0, 0], [9, 9], { c: 'pink', w: 5 });
          pure.draw(1);
          g.label('$45^\\circ$ 纯糖', [6.4, 7.6], { size: 38, c: 'pink', dir: 'left', gap: 6 }).show(0.5, { delay: 0.5 });
        },
      },
      {
        title: '线的另一边',
        say: '那要是点在 45 度线的上面呢？[up]二分之五就在这儿。[go]同样往右上走，线却被压低，分数变小了。[diff]把前后两个分数相减，[top]分子里藏着一个 a 减 b。[pos]a 比 b 大，差是正的；[neg]a 比 b 小，差是负的。[way]比大小，就看差的正负，这叫作差法。',
        draw(s) {
          const g = s.plane({ x: [0, 9.8], y: [-0.7, 9.5], box: [50, 14, 620, 624], equal: true, xstep: 2, ystep: 2 });
          const a = 2;
          const b = s.num(5, { min: 0.4, max: 6, step: 0.1, label: '$b$（$a=2$，$m=3$）', fmt: f1 });
          const k = s.num(0);
          const P = () => [a, b.v];
          const Q = () => [a + 3 * k.v, b.v + 3 * k.v];
          s.at(0);
          g.show(0.4);
          g.line([0, 0], [9.5, 9.5], { c: 'pink', w: 5 }).draw(0.8);
          g.label('$45^\\circ$', [8.6, 7.7], { size: 34, c: 'pink' }).show();
          s.at('up', -0.4);
          const r1 = g.line([0, 0], P, { c: 'dim', w: 6 });
          r1.draw(0.7);
          g.dot(P, { c: 'dim', r: 11 }).pop();
          // 标签跟着点换边，免得压住线
          const side = () => clamp((a - b.v) / 0.5 + 0.5);
          const by = (p, up, low) => () => {
            const [x, y] = g.P(p());
            return [x + lerp(up[0], low[0], side()), y + lerp(up[1], low[1], side())];
          };
          const l1 = s.label('$\\frac ba$', () => { const q = by(P, [-36, -8], [62, 4])(); return [q[0], Math.min(q[1], 552)]; }, { size: 46, c: 'dim' });
          l1.show();
          s.at('go');
          const r2 = g.line([0, 0], Q, { c: 'green', w: 7 });
          r2.show(0.2);
          g.line(P, Q, { c: 'ink', w: 3, dash: true }).show(0.2);
          g.dot(Q, { c: 'green', r: 13 }).pop();
          k.to(1, 1.8, { delay: 0.2 });
          s.label('$\\frac{b+m}{a+m}$', by(Q, [-82, -2], [84, 14]), { size: 46, c: 'green' }).show(0.5, { delay: 1.8 });
          const X = 950;
          s.at('diff');
          s.tex('\\green{\\frac{b+m}{a+m}}-\\frac ba', [X, 120], { size: 58 }).show();
          s.at('top', -0.3);
          const e = s.tex('=\\frac{m\\,(\\p{d}{a-b})}{a\\,(a+m)}', [X, 268], { size: 58 });
          e.show();
          e.part('d').color('gold', 0.4, { delay: 0.6 });
          e.part('d').pulse(0.9, { by: 1.3, delay: 0.7 });
          const sgn = () => (Math.abs(a - b.v) < 0.049 ? 0 : a > b.v ? 1 : -1);
          s.at('pos', -0.5);
          s.tex(() => `\\gold{a-b=${f1(a - b.v)}}`, [X, 410], { size: 54 }).show();
          const st = s.label(() => ['$\\red{\\text{差是负的，变小}}$', '$\\text{差是 0，不变}$', '$\\green{\\text{差是正的，变大}}$'][sgn() + 1], [X, 500], { size: 50 });
          st.show(0.5, { delay: 0.4 });
          b.to(0.6, 1.4);
          s.at('neg', -0.2);
          b.to(5, 1.6);
          s.at('way');
          st.pulse(0.9, { by: 1.15 });
          b.to(1, 2.6, { delay: 0.6 });
        },
      },
      {
        title: '能加，不能减',
        say: '再看一条容易想当然的。[have]你的钱比我多，[more]又各添一笔，你添得也比我多，[sum]那你当然还是多。[back]可要是换成花钱呢？你有 5 块，我有 3 块，[me]我花掉 1 块，[you]你花掉 4 块，[rest]剩下的反倒是我多。[rule]大的加大的，一定更大；大的减大的，就说不准了。',
        draw(s) {
          const U = 58;
          const Y = 566;
          const XA = 270;
          const XB = 530;
          const cost = s.num(4, { min: 1, max: 5, step: 1, label: '你花掉几块', fmt: (v) => String(Math.round(v)) });
          const gone = s.num(0); // 花掉的那几块飞走多远
          const mine = s.num(0);
          const cell = (x, i, c) => s.rect(x - 78, Y - (i + 1) * U + 4, 156, U - 8, { c, fill: 0.5, w: 3, glow: 0 });
          s.at(0);
          s.line([110, Y + 4], [690, Y + 4], { c: 'dim', w: 5 }).draw(0.5);
          s.group(s.label('你', [XA, 606], { size: 44, c: 'gold' }), s.label('我', [XB, 606], { size: 44, c: 'blue' })).show(0.4, { delay: 0.2 });
          // 你的 5 块、我的 3 块；花掉的部分变淡
          const pile = (x, n, col, spent) => s.custom((ctx, { p, c }) => {
            for (let i = 0; i < n; i++) {
              const q = clamp(p * n - i);
              if (q <= 0) break;
              const out = clamp(i - (n - 1 - spent()) + 0);
              const al = q * (1 - 0.86 * out);
              ctx.fillStyle = c(col, 0.6 * al);
              ctx.strokeStyle = c(col, q * (1 - 0.55 * out));
              ctx.lineWidth = 3;
              ctx.setLineDash(out > 0.5 ? [9, 9] : []);
              ctx.beginPath();
              ctx.roundRect(x - 78, Y - (i + 1) * U + 4 - (1 - q) * 60, 156, U - 8, 8);
              ctx.fill();
              ctx.stroke();
            }
            ctx.setLineDash([]);
          });
          s.at('have');
          const A = pile(XA, 5, 'gold', () => cost.v * gone.v);
          const B = pile(XB, 3, 'blue', () => mine.v);
          A.draw(0.9);
          B.draw(0.7, { delay: 0.4 });
          const X = 970;
          const R = (t, y, o = {}) => s.tex(t, [X, y], { size: 62, ...o });
          s.at('have', 0.8);
          const h1 = R('\\gold{5}>\\blue{3}', 110);
          h1.show();
          s.at('more', 0.5);
          const plusA = range(4).map((i) => cell(XA, 5 + i, 'gold'));
          const plusB = [cell(XB, 3, 'blue')];
          s.group(plusA).pop(0.4, { gap: 0.15 });
          s.group(plusB).pop(0.4, { delay: 0.7 });
          const h2 = R('\\gold{4}>\\blue{1}', 195);
          h2.show(0.5, { delay: 0.8 });
          s.at('sum');
          const h3 = R('\\gold{5+4}>\\blue{3+1}', 290, { c: 'ink' });
          const yes = s.label('✓', [1210, 290], { size: 60, c: 'green', weight: 700 });
          h3.show();
          yes.pop(0.4, { delay: 0.5 });
          s.at('back');
          s.group(plusA, plusB).hide(0.5);
          s.group(h1, h2, h3, yes).dim(0.35);
          s.at('me');
          mine.to(1, 0.7);
          s.at('you');
          gone.to(1, 1.4, { ease: 'lin' });
          const n = () => 5 - Math.round(cost.v);
          s.at('rest');
          const rest = s.tex(() => `\\gold{5-${Math.round(cost.v)}}\\;${n() > 2 ? '>' : n() < 2 ? '<' : '='}\\;\\blue{3-1}`, [X, 400], { size: 62 });
          rest.show();
          rest.pulse(0.9, { by: 1.2, delay: 0.7 });
          s.at('rule');
          cost.to(2, 1.3, { delay: 2 });
          cost.to(3, 0.8, { delay: 3.8 });
          cost.to(4, 0.8, { delay: 5 });
          s.label(() => (n() > 2 ? '你剩得多' : n() < 2 ? '我剩得多' : '剩得一样多'), [X, 506], { size: 50 }).show(0.5, { delay: 1.4 });
        },
      },
      {
        title: '倒数要看同号',
        say: '取倒数也有条件。[map]上面是一个数，下面是它的倒数，用线连起来。[pos]1 和 4，两根线交叉，大小颠倒了。[cake]就像分蛋糕，人越多，每人越少。[drag]把 1 往左拖，还是交叉；[zero]一过 0，它的倒数忽然甩到了左边，[un]线不再交叉，大小也就没有颠倒。[rule]所以取倒数要变号，前提是两个数同号。',
        draw(s) {
          const T = s.numline({ x: [-3, 6], at: [140, 170, 1000], step: 1 });
          const B = s.numline({ x: [-1.5, 3], at: [140, 450, 1000], step: 0.5 });
          const a = s.num(1, { min: -3, max: 6, step: 0.1, label: '左边那个数', fmt: f1 });
          const live = () => Math.abs(a.v) > 0.049;
          const inv = () => (live() ? 1 / a.v : 0);
          const low = () => clamp(inv(), -1.66, 3.13);
          s.at(0);
          T.draw(0.8);
          B.draw(0.8, { delay: 0.3 });
          s.at('map');
          s.group(s.label('$x$', [78, 170], { size: 48 }), s.label('$\\frac1x$', [78, 450], { size: 48 })).show(0.4, { gap: 0.6 });
          const p4 = T.dot(4, { c: 'blue', r: 14 });
          const q4 = B.dot(0.25, { c: 'blue', r: 14 });
          const l4 = s.line(T.P(4), B.P(0.25), { c: 'blue', w: 5 });
          s.at('map', 0.9);
          p4.pop();
          l4.draw(1);
          q4.pop(0.4, { delay: 0.8 });
          s.at('pos', -0.5);
          const p1 = T.dot(() => a.v, { c: 'gold', r: 14 });
          const l1 = s.path(() => (live() ? [T.P(a.v), B.P(low())] : [null, null]), { c: 'gold', w: 5 });
          const q1 = B.dot(low, { c: 'gold', r: 14 });
          p1.pop();
          l1.draw(0.9);
          q1.pop(0.4, { delay: 0.8 });
          const rel = (x, y) => (Math.abs(x - y) < 1e-6 ? '=' : x < y ? '<' : '>');
          s.tex(() => `\\gold{${f1(a.v)}}${rel(a.v, 4)}\\blue{4}`, [640, 78], { size: 60 }).show(0.4, { delay: 0.8 });
          s.tex(() => (live() ? `\\gold{${f2(inv())}}${rel(inv(), 0.25)}\\blue{0.25}` : '\\text{0 没有倒数}'), [640, 570], { size: 60 }).show(0.4, { delay: 1.4 });
          s.at('cake');
          s.group(l1, l4).pulse(0.9, { by: 1.8 });
          a.to(2, 1.1, { delay: 0.6 });
          a.to(1, 0.8, { delay: 1.9 });
          s.at('drag');
          a.to(0.4, 1.4);
          s.at('zero', -0.2);
          a.to(-0.7, 1.4, { ease: 'lin' });
          s.at('un', -0.2);
          a.to(-2, 1.4);
          s.at('un', 1.4);
          s.group(l1, l4).pulse(0.9, { by: 1.8 });
          s.at('rule', 0.4);
          a.to(2, 2.6);
        },
      },
      {
        title: '先看条件',
        say: '每条性质后面，都跟着一个条件。[c1]同乘一个数，先看它是正是负；[c2]取倒数，先看是不是同号；[c3]相减，先变成加上相反数。[back]上下都加 1 呢？[ans]先看这个点，在 45 度线的哪一边。',
        draw(s) {
          const g = s.plane({ x: [0, 9.5], y: [0, 9.5], box: [50, 20, 600, 600], equal: true, ticks: false });
          const m = s.num(0);
          s.at(0);
          g.show(0.4);
          g.line([0, 0], [9.5, 9.5], { c: 'pink', w: 5 }).draw(0.9);
          const go = (a, b, c) => {
            const l = g.line([0, 0], () => [a + m.v, b + m.v], { c, w: 6 });
            const d = g.dot(() => [a + m.v, b + m.v], { c, r: 13 });
            return [l, d];
          };
          g.label('$45^\\circ$', [8.6, 7.7], { size: 34, c: 'pink' }).show();
          const hi = go(1, 4, 'blue');
          const lo = go(4, 1, 'green');
          s.at(0.6);
          s.group(hi, lo).show(0.5);
          const X = 700;
          const it = (y, a, b) => [s.tex(a, [X + 60, y], { size: 56, c: 'gold' }), s.label(b, [X + 140, y], { size: 42, dir: 'right', gap: 0 })];
          s.at('c1');
          s.group(it(130, '\\times c', '看 $c$ 的正负')).show(0.4, { gap: 0.4 });
          s.at('c2');
          s.group(it(260, '\\frac1x', '看是不是同号')).show(0.4, { gap: 0.4 });
          s.at('c3');
          s.group(it(390, '-', '变号，再相加')).show(0.4, { gap: 0.4 });
          s.at('back');
          m.to(5, 4.6);
          s.group(it(520, '+1', '看在哪一边')).show(0.4, { gap: 0.4 });
          s.at('ans');
          s.group(hi[1], lo[1]).pulse(0.9, { by: 1.6 });
        },
      },
    ],
  };
};
