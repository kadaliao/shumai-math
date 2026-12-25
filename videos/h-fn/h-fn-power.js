// 幂函数
// 核心画面：根号 x、x、x²、x³ 四个人赛跑，第 1 秒并排站在 1 米线上，前后名次整个反过来；再把指数当旋钮拧，曲线绕着 (1,1) 这颗钉子摆
export default ({ PI, range, lerp, clamp }) => {
  const RUN = [
    { tex: '\\sqrt x', c: 'green', f: (t) => Math.sqrt(t) },
    { tex: 'x', c: 'blue', f: (t) => t },
    { tex: 'x^2', c: 'gold', f: (t) => t * t },
    { tex: 'x^3', c: 'pink', f: (t) => t ** 3 },
  ];
  const n2 = (v) => String(+v.toFixed(2));
  const X0 = 210;
  const LY = [150, 278, 406, 534]; // 四条跑道
  /** 跑道：u 是一米多少像素 */
  const track = (s, u, marks) => {
    const lanes = LY.map((y) => s.line([X0, y + 4], [1240, y + 4], { c: 'faint', w: 4, glow: 0 }));
    const names = RUN.map((r, i) => s.tex(r.tex, [116, LY[i] - 44], { size: 56, c: r.c }));
    const ticks = marks.map((m) => s.group(s.line([X0 + m * u, 44], [X0 + m * u, 548], { c: 'dim', w: 2.5, dash: true, a: 0.45 }), s.label(`$${m}$ 米`, [X0 + m * u, 556], { dir: 'down', size: 30, c: 'dim', gap: 4 })));
    return { lanes: s.group(lanes), names, ticks, X: (m) => X0 + m * u };
  };

  return {
    scenes: [
      {
        title: '四个选手',
        say: '四个选手赛跑，[names]名字叫{$\\sqrt x$|根号 x}、x、{$x^2$|x 的平方}、{$x^3$|x 的立方}。[rule]规则是：把秒数代进自己的名字，算出来是几，就站到几米。[ex]比如第 2 秒，平方选手站到 4 米，[ex2]立方选手站到 8 米。[q]那么第 0.5 秒，谁跑在最前面？',
        draw(s) {
          const U = 122;
          const k = track(s, U, [0, 2, 4, 6, 8]);
          s.at(0.1);
          k.lanes.draw(0.9);
          s.group(k.ticks).show(0.4, { gap: 0.1, delay: 0.4 });
          s.at('names', -0.1);
          k.names.forEach((n, i) => n.pop(0.4, { delay: i * 0.6 }));
          const me = RUN.map((r, i) => s.person([X0, LY[i]], { h: 96, c: r.c }));
          me.forEach((m, i) => m.pop(0.4, { delay: 0.2 + i * 0.6 }));
          s.at('rule', 0.6);
          const clock = s.num(0);
          const cl = s.label(() => `第 **${n2(clock.v)}** 秒`, [1090, 60], { size: 50, bg: true });
          cl.show(0.4);
          s.group(k.names).pulse(0.7, { by: 1.25, gap: 0.3, delay: 0.8 });
          const ghost = (i, d) => {
            const x = k.X(RUN[i].f(2));
            const g = s.person([x, LY[i]], { h: 96, c: RUN[i].c });
            const l = s.line([X0 + 24, LY[i] - 48], [x - 34, LY[i] - 48], { c: RUN[i].c, w: 5, dash: true });
            const t = s.label(`$${n2(RUN[i].f(2))}$ 米`, [i === 3 ? x - 116 : x + 84, LY[i] - 84], { size: 36, c: RUN[i].c, bg: true });
            l.draw(0.7, { delay: d });
            g.pop(0.4, { delay: d + 0.6 });
            t.show(0.4, { delay: d + 0.7 });
            return [g, l, t];
          };
          s.at('ex', -0.4);
          clock.to(2, 0.8);
          const g01 = [ghost(0, 0.6), ghost(1, 0.7)];
          const g2 = ghost(2, 0.8);
          s.at('ex2');
          const g3 = ghost(3, 0.1);
          s.at('q', -0.1);
          s.group(g01, g2, g3).hide(0.4);
          clock.to(0.5, 0.8);
          cl.pulse(0.9, { by: 1.25, delay: 0.7 });
          s.group(me).pulse(0.7, { by: 1.3, gap: 0.15, delay: 1.2 });
        },
        ask: { q: '第 $0.5$ 秒，谁跑在最前面？', options: ['$x^3$，次数最高', '$x$，老老实实匀速', '$\\sqrt x$'], answer: 2, why: '$0.5$ 自己乘自己，会越乘越小；开平方却会变大。跑起来看看。' },
      },
      {
        title: '名次倒过来',
        say: '开跑，先停在[half]第 0.5 秒。[r0]根号选手到了 0.71 米，领先；[r2]平方选手才到 0.25，[r3]立方选手垫底，只有 0.125 米。[go]接着跑。[one]第 1 秒，四个人并排站在 1 米线上！[after]一过这条线，名次整个倒过来：[win]立方选手一骑绝尘，根号选手落到最后。',
        draw(s) {
          const U = 262;
          const t = s.num(0, { min: 0, max: 1.5, step: 0.05, label: '跑了几秒', fmt: (v) => v.toFixed(2) });
          const k = track(s, U, [0, 1, 2, 3]);
          s.at(0);
          s.group(k.lanes, k.ticks, k.names).show(0.3);
          const line = s.line([k.X(1), 44], [k.X(1), 548], { c: 'ink', w: 5 });
          line.draw(0.6);
          const at = (i) => k.X(RUN[i].f(t.v));
          const trail = RUN.map((r, i) => s.line([X0, LY[i] + 4], () => [at(i), LY[i] + 4], { c: r.c, w: 9 }));
          const me = RUN.map((r, i) => s.person(() => [at(i), LY[i]], { h: 96, c: r.c, walk: () => at(i) - X0 }));
          const num = RUN.map((r, i) => s.label(() => `$${i === 3 && t.v < 0.75 ? String(+RUN[i].f(t.v).toFixed(3)) : n2(RUN[i].f(t.v))}$`, () => [at(i) + 34, LY[i] - 60], { size: 38, c: r.c, dir: 'right', gap: 0, bg: true }));
          s.group(trail, me).show(0.3);
          s.label(() => `第 **${t.v.toFixed(2)}** 秒`, [1090, 58], { size: 50, bg: true }).show(0.4);
          s.at('half', -0.9);
          t.to(0.5, 1.4, { ease: 'lin' });
          num.forEach((n) => n.show(0.4, { delay: 1 }));
          s.at('r0', 0.1);
          s.group(me[0], num[0]).pulse(0.9, { by: 1.4 });
          s.at('r2', 0.1);
          s.group(me[2], num[2]).pulse(0.9, { by: 1.4 });
          s.at('r3', 0.1);
          s.group(me[3], num[3]).pulse(0.9, { by: 1.4 });
          s.at('go', 0);
          t.to(1, Math.max(1.2, s.span('go', 'one') + 0.2), { ease: 'lin' });
          s.at('one', 0.5);
          line.color('red');
          line.pulse(1, { by: 2.2 });
          s.group(me).pulse(0.8, { by: 1.3, gap: 0.12, delay: 0.5 });
          s.at('after', 0.2);
          line.color('ink');
          t.to(1.5, Math.max(2.4, s.span('after', 'win') + 0.4), { ease: 'lin' });
          s.at('win', 0.6);
          s.group(me[3], num[3]).pulse(0.9, { by: 1.4 });
          s.group(me[0], num[0]).pulse(0.9, { by: 1.4, delay: 1.3 });
        },
      },
      {
        title: '脚印画成线',
        say: '为什么？[small]比 1 小的数，越乘自己越小；[big]比 1 大的数，越乘自己越大；1 怎么乘都是 1。[turn]现在把秒数横着排，米数竖起来，[curve]四个人的脚印，就成了四条曲线。[cross]它们都穿过同一个点，在那里交换名次。[name]像这样，指数固定、底数在变的，就叫幂函数。',
        draw(s) {
          const B = 575;
          const u = 132;
          const bars = (x0, v, c) => range(3).map((i) => {
            const h = v ** (i + 1) * u;
            const x = x0 + i * 130;
            return s.group(s.rect(x, B - h, 86, h, { c, w: 3, fill: 0.45, glow: 0 }), s.label(`$${+(v ** (i + 1)).toFixed(3)}$`, [x + 43, B - h], { dir: 'up', size: 36, c, gap: 6 }));
          });
          const one = s.line([90, B - u], [1190, B - u], { c: 'ink', w: 4, dash: true });
          const lone = s.label('$1$', [66, B - u], { size: 40 });
          s.at(0.1);
          const base = s.line([90, B], [1190, B], { c: 'dim', w: 4 });
          s.group(base, one).draw(0.7);
          lone.show(0.4);
          const all = [one, lone, base];
          const sm = bars(170, 0.5, 'blue');
          const bg = bars(740, 1.5, 'pink');
          const step = (gs, d) => gs.forEach((g, i) => g.show(0.4, { delay: d + i * 0.55 }));
          s.at('small', 0.2);
          step(sm, 0);
          s.label('$\\times0.5$', [350, 250], { size: 52, c: 'blue' }).show(0.4).hide(0.3, { delay: Math.max(1, s.marks.turn - s.t - 0.1) });
          s.at('big', 0.2);
          step(bg, 0);
          s.label('$\\times1.5$', [800, 190], { size: 52, c: 'pink' }).show(0.4).hide(0.3, { delay: Math.max(1, s.marks.turn - s.t - 0.1) });
          s.at('turn', -0.1);
          s.group(all, sm, bg).hide(0.4);
          const g = s.plane({ x: [0, 1.62], y: [0, 3.5], box: [130, 30, 700, 550], xstep: 0.5, ystep: 1, size: 28 });
          s.at('turn', 0.3);
          g.draw(0.9);
          s.group(g.label('秒', [1.62, 0], { dir: 'ur', size: 32, c: 'dim' }), g.label('米', [0, 3.5], { dir: 'right', size: 32, c: 'dim', gap: 18 })).show(0.4, { delay: 0.8 });
          const t = s.num(0);
          const cv = RUN.map((r) => g.param((q) => [q, r.f(q)], [0, () => Math.max(0.001, t.v)], { c: r.c, w: 7 }));
          const dots = RUN.map((r) => g.dot(() => [t.v, r.f(t.v)], { c: r.c, r: 13 }));
          const scan = g.line(() => [t.v, 0], () => [t.v, 3.5], { c: 'dim', w: 3, dash: true });
          s.at('curve', -0.3);
          s.group(cv, dots, scan).show(0.3);
          const D = Math.max(2.8, s.span('curve', 'cross') + 0.1);
          t.to(1.5, D, { ease: 'lin' });
          s.group(RUN.map((r, i) => g.label(`$${r.tex}$`, [1.5, r.f(1.5)], { dir: 'right', size: 42, c: r.c, gap: 22 }))).show(0.4, { delay: D - 0.2 });
          s.at('cross', 0.3);
          scan.hide(0.3);
          const pin = g.dot([1, 1], { c: 'ink', r: 17 });
          pin.pop(0.5);
          g.label('$(1,1)$', [1, 1], { dir: 'dr', size: 42 }).show(0.4, { delay: 0.3 });
          pin.pulse(0.9, { by: 1.6, delay: 0.8 });
          s.at('name', 0.2);
          s.tex('y=x^{\\p{a}{\\alpha}}', [1070, 230], { size: 96 }).write(0.8);
          s.label('幂函数', [1070, 350], { size: 52, weight: 700 }).show(0.4, { delay: 0.8 });
        },
        ask: { q: '要是把指数换成负数，比如 $-1$，曲线还会从原点出发吗？', options: ['会，幂函数都从原点出发', '不会'], answer: 1, why: '$x^{-1}=\\dfrac1x$，$0$ 根本代不进去。拧一拧指数，看它怎么离开原点。' },
      },
      {
        title: '拧指数',
        say: '把指数当成旋钮来拧，[pin]这个点像颗钉子，怎么拧都不松。[a3]指数大于 1，曲线越走越陡；[a1]等于 1，是直线；[ah]在 0 和 1 之间，越走越平；[a0]拧到 0，成了一条横线。[neg]再往下拧，变成负数，曲线就掉了头：[down]往右一路下降，往左翘上了天，不再经过原点。',
        draw(s) {
          const a = s.num(3, { min: -2, max: 3, step: 0.1, label: '指数 $\\alpha$', fmt: (v) => (Math.abs(v) < 0.05 ? '0' : v.toFixed(1).replace('-', '−')) });
          const A = () => (Math.abs(a.v) < 0.02 ? 0 : a.v);
          const g = s.plane({ x: [0, 3.3], y: [0, 3.3], box: [90, 20, 590, 590], xstep: 1, ystep: 1, size: 30 });
          s.at(0.1);
          g.show(0.4);
          // 几条淡淡的参考线
          const ref = s.group([3, 2, 1, 0.5, 0, -1, -2].map((p) => g.curve((x) => x ** p, [p < 0 ? 0.3 : 0, 3.3], { c: 'dim', w: 2.5, a: 0.28, glow: 0 })));
          const cv = g.curve((x) => Math.max(x, 1e-4) ** A(), [0.0005, 3.3], { c: 'gold', w: 8, n: 500 });
          cv.draw(1);
          s.at('pin', 0.1);
          const pin = g.dot([1, 1], { c: 'ink', r: 17 });
          pin.pop(0.5);
          const X = 970;
          s.tex(() => `y=x^{\\gold{${(Math.abs(a.v) < 0.05 ? 0 : a.v).toFixed(1).replace(/\.0$/, '')}}}`, [X, 170], { size: 110 }).show(0.4, { delay: 0.4 });
          const kind = () => {
            const v = Math.round(a.v * 10) / 10;
            return v > 1 ? '越走越陡' : v === 1 ? '直线' : v > 0 ? '越走越平' : v === 0 ? '横线，缺 $x=0$ 一点' : '一路下降';
          };
          const kl = s.label(kind, [X, 320], { size: 56, weight: 700 });
          const org = s.label(() => (a.v > 0.04 ? '经过原点' : ''), [X, 420], { size: 46, c: 'green' });
          const org2 = s.label(() => (a.v > 0.04 ? '' : '不经过原点'), [X, 420], { size: 46, c: 'red' });
          s.at('a3', -0.6);
          a.to(1.4, 0.8);
          kl.show(0.4, { delay: 0.6 });
          a.to(3, 1.5, { delay: 0.9 });
          s.group(org, org2).show(0.4, { delay: 1.2 });
          const go = (m, v, d, off = -0.4) => {
            s.at(m, off);
            a.to(v, d);
          };
          go('a1', 1, 1.1);
          go('ah', 0.4, 1.1);
          go('a0', 0, 1);
          const hole = g.dot([0, 1], { c: 'gold', r: 11, hollow: true });
          hole.show(0.2, { delay: 1 });
          s.at('neg', -0.1);
          hole.hide(0.2);
          a.to(-1, 1.8);
          ref.show(0.6, { delay: 1.4 });
          s.at('down', 0.2);
          a.to(-2, 1.6);
          const ar = [g.arrow([1.9, 1.35], [2.9, 0.75], { c: 'ink', w: 5 }), g.arrow([1.05, 2.1], [0.75, 3], { c: 'ink', w: 5 })];
          ar[0].draw(0.7, { delay: 0.2 });
          ar[1].draw(0.7, { delay: 1.6 });
          s.group(ar).hide(0.4, { delay: 3.8 });
          org2.pulse(0.9, { by: 1.25, delay: 2.6 });
          a.to(-1, 1.4, { delay: 2.8 });
        },
      },
      {
        title: '补上左半边',
        say: '刚才只看了右半边，左边呢？[sq]平方，负数代进去得数不变，对折过去；[cu]立方，得数跟着变号，转半圈；[inv]{$\\frac1x$|x 分之 1}，也转半圈；[rt]根号，负数开不了平方，左边空着。[low]再看右下角这一块，[none]谁也没进去过：正数的幂，永远是正数。',
        draw(s) {
          const items = [
            { tex: 'x^2', f: (x) => x * x, dom: [0, 1.45], c: 'gold', kind: 'fold', m: 'sq' },
            { tex: 'x^3', f: (x) => x ** 3, dom: [0, 1.28], c: 'pink', kind: 'spin', m: 'cu' },
            { tex: '\\dfrac1x', f: (x) => 1 / x, dom: [0.47, 2.1], c: 'violet', kind: 'spin', m: 'inv' },
            { tex: '\\sqrt x', f: (x) => Math.sqrt(x), dom: [0, 2.1], c: 'green', kind: 'none', m: 'rt' },
          ];
          const R = 2.15;
          const low = [];
          items.forEach((it, i) => {
            const g = s.plane({ x: [-R, R], y: [-R, R], box: [22 + i * 314, 170, 294, 294], ticks: false, grid: false, equal: true });
            const right = g.curve(it.f, it.dom, { c: it.c, w: 7 });
            s.at(0.1 + i * 0.12);
            g.show(0.4);
            right.draw(0.7);
            s.tex(it.tex, [169 + i * 314, 90], { size: 58, c: it.c }).show(0.4);
            low.push(g.rect(0, -R, R, R, { c: 'red', w: 0, fill: 0.22 }));
            const q = s.num(0);
            const map = it.kind === 'fold' ? (x, y) => [x * Math.cos(PI * q.v), y] : (x, y) => {
              const t = PI * q.v;
              return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
            };
            s.at(it.m, 0.3);
            right.pulse(0.7, { by: 1.5 });
            if (it.kind === 'none') {
              g.label('空着', [-R / 2, R / 2], { size: 40, c: 'dim' }).pop(0.4, { delay: 1 });
            } else {
              g.path(() => range(61).map((j) => {
                const x = lerp(it.dom[0], it.dom[1], j / 60);
                return map(x, it.f(x));
              }), { c: it.c, w: 7 }).show(0.1, { delay: 0.4 });
              q.to(1, 1.5, { delay: 0.5 });
              s.label(it.kind === 'fold' ? '对折' : '转半圈', [169 + i * 314, 510], { size: 42 }).show(0.4, { delay: 1.4 });
            }
          });
          s.at('low', 0.2);
          s.group(low).show(0.5, { gap: 0.25 });
          s.at('none', 0.1);
          s.group(low).pulse(0.6);
          s.group(low).dim(0.45, 0.5);
          s.group(low).undim(0.5, { delay: 0.6 });
          s.label('$x>0$ 时，$x^\\alpha>0$', [640, 590], { size: 46, c: 'red' }).show(0.4, { delay: 0.4 });
        },
      },
      {
        title: '拿钉子验一验',
        say: '练练眼力：[c1]{$2x^2$|2 倍 x 的平方}，[c2]{$x^2+1$|x 的平方加 1}，[c3]{$2^x$|2 的 x 次方}，哪个是幂函数？[test]拿钉子一验：x 等于 1 时，它们全是 2，没钉在这个点上，[no]一个都不是。[back]回到赛跑：下次比 x 的几次方谁大，[end2]先看 x 在 1 的哪一边，两边的名次正好相反。',
        draw(s) {
          const g = s.plane({ x: [0, 2.05], y: [0, 3.5], box: [90, 24, 640, 570], xstep: 1, ystep: 1, size: 30 });
          s.at(0);
          g.show(0.4);
          const pin = g.dot([1, 1], { c: 'ink', r: 17 });
          pin.pop(0.4, { delay: 0.3 });
          const bad = [
            ['c1', '2x^2', (x) => 2 * x * x, [0, 1.32], 'gold', 130],
            ['c2', 'x^2+1', (x) => x * x + 1, [0, 1.58], 'blue', 230],
            ['c3', '2^x', (x) => 2 ** x, [0, 1.8], 'green', 330],
          ].map(([m, tex, f, d, c, y]) => {
            s.at(m, -0.1);
            const cv = g.curve(f, d, { c, w: 6 });
            cv.draw(0.9);
            const l = s.tex(`y=${tex}`, [960, y], { size: 62, c });
            l.show(0.4);
            return [cv, l, y];
          });
          s.at('test', 0.3);
          const v = g.line([1, 0], [1, 3.4], { c: 'ink', w: 3, dash: true });
          v.draw(0.7);
          pin.pulse(0.8, { by: 1.5, delay: 0.5 });
          const two = g.dot([1, 2], { c: 'violet', r: 15, label: '$(1,2)$', dir: 'left', lab: { size: 40 } });
          two.pop(0.4, { delay: 1.8 });
          s.at('no', 0.1);
          const X = bad.map(([, , y]) => s.line([800, y], [1120, y], { c: 'red', w: 7 }));
          s.group(X).draw(0.4, { gap: 0.2 });
          s.at('back', -0.1);
          s.group(bad.map((b) => b.slice(0, 2)), X, two).hide(0.4);
          const cv = RUN.map((r) => g.curve(r.f, [0, r.f(2) > 3.5 ? (r.tex === 'x^3' ? 1.5 : 1.85) : 2], { c: r.c, w: 6 }));
          s.group(cv).draw(1.2, { gap: 0.15, delay: 0.2 });
          s.at('end2', 0);
          const order = (list, x, title, c) => {
            const g0 = [s.label(title, [x, 110], { size: 42, c: 'ink' })];
            list.forEach((i, k) => g0.push(s.tex(RUN[i].tex, [x, 200 + k * 92], { size: 58, c: RUN[i].c })));
            return s.group(g0);
          };
          const zone = [g.rect(0, 0, 1, 3.4, { c: 'ink', w: 0, fill: 0.08 }), g.rect(1, 0, 0.98, 3.4, { c: 'ink', w: 0, fill: 0.08 })];
          zone[0].show(0.4);
          order([0, 1, 2, 3], 860, '$0<x<1$').show(0.4, { gap: 0.15 });
          zone[1].show(0.4, { delay: 1.3 });
          order([3, 2, 1, 0], 1110, '$x>1$').show(0.4, { gap: 0.15, delay: 1.3 });
          s.arrow([985, 500], [985, 190], { c: 'dim', w: 5 }).draw(0.6, { delay: 0.6 });
          s.label('大', [985, 160], { size: 38, c: 'dim' }).show(0.4, { delay: 1 });
        },
      },
    ],
  };
};
