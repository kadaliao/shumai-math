// 函数列与一致收敛
// 核心画面：给断开的极限套上带子，中间是空当，连续的线穿不过去
export default ({ range, clamp }) => {
  const E = 0.2; // 带子的半宽
  const BOX = { x: [0, 1.06], y: [-0.08, 1.14], box: [70, 30, 760, 590], xstep: 0.5, ystep: 0.5, grid: false };
  /** 刻度“1” */
  const ones = (g) => [g.label('1', [1, 0], { size: 30, c: 'dim', dir: 'down', gap: 16 }), g.label('1', [0, 1], { size: 30, c: 'dim', dir: 'left', gap: 12 })];
  const pow = (n) => (x) => x ** n.v;
  const int = (n) => Math.round(n.v);
  /** 逐点极限：贴着地面，只有右端一个点在高处 */
  const limit = (g, o = {}) => [g.line([0, 0], [1, 0], { c: 'gold', w: 7, ...o }), g.circle([1, 0], 0.013, { c: 'gold', w: 4 }), g.dot([1, 1], { c: 'gold', r: 13 })];

  return {
    scenes: [
      {
        title: '没断过的线',
        say: '画一条线，从 0 到 1，一笔画成，没有断开。[n]把它往下压一点，还是一笔画成。[go]再压，再压，压上无穷多次。[lim]最后，它贴住了地面，只剩最右边一个点，孤零零留在高处。[cut]每一步都没断，终点却断了。[q]到底是哪一步，把它弄断的？',
        draw(s) {
          const g = s.plane(BOX);
          const n = s.num(1, { min: 1, max: 300, step: 1, label: '$n$', fmt: (v) => String(Math.round(v)) });
          s.at(0.1);
          g.show(0.5);
          s.group(ones(g)).show(0.5);
          const cv = g.curve(pow(n), [0, 1], { c: 'blue', w: 7, n: 500 });
          cv.draw(1.8, { delay: 0.3 });
          const e = s.tex(() => `y=x^{${int(n)}}`, [1050, 170], { size: 84, c: 'blue' });
          s.at('n');
          n.to(3, 1.4);
          e.show(0.5);
          s.at('go');
          n.to(40, 1.8);
          n.to(300, 1.6, { delay: 1.8 });
          s.at('lim');
          const L = limit(g);
          L[0].draw(1.1);
          s.group(L[1], L[2]).pop(0.5, { delay: 1.2, gap: 0.5 });
          cv.dim(0.35, 0.6);
          L[2].pulse(0.9, { by: 1.8, delay: 2.4 });
          s.at('cut');
          s.tex('\\gold{f}=\\begin{cases}0,&x<1\\\\1,&x=1\\end{cases}', [1050, 330], { size: 48 }).show();
          s.at('q');
          n.to(1, 0.8);
          cv.undim(0.3);
          n.to(300, 3, { delay: 0.9 });
        },
        ask: { q: '0.99 连乘 100 次，还剩多少？', options: ['几乎是 0 了', '还有三分之一以上', '还在 0.9 左右'], answer: 1, why: '大约是 0.366。越靠近 1 的点，掉得越慢，毛病就出在这里。' },
      },
      {
        title: '各跑各的',
        say: '挑三个点，看它们往下掉。[a]0.5 这一点，乘上 3 次，就掉进了地面这条窄带。[b]0.9 呢？要 16 次。[c]0.99，要 161 次。[more]再往右，0.999，要一千六百多次。[all]每个点迟早都会进来，这叫逐点收敛。[but]可是不管等到哪一步，总有靠右的点，还在外面。',
        draw(s) {
          const g = s.plane({ ...BOX, xstep: 1 });
          const n = s.num(1);
          s.at(0).group(g).show(0.3);
          g.rect(0, 0, 1, E, { c: 'gold', fill: 0.2, w: 2, glow: 0 }).show(0.4);
          const cv = g.curve(pow(n), [0, 1], { c: 'blue', w: 4, n: 700, a: 0.6 });
          cv.show(0.4);
          const X = [0.5, 0.9, 0.99];
          const N = [3, 16, 161];
          const rows = [...X.map((x, i) => [x, N[i]]), [0.999, 1609]];
          const dots = X.map((x) => g.dot(() => [x, x ** n.v], { c: 'pink', r: 14 }));
          s.at(0.6).group(dots).pop(0.4, { gap: 0.35 });
          X.forEach((x, i) => g.label(String(x), [x - (i === 1 ? 0.035 : 0), 0], { size: 32, c: 'dim', dir: 'down', gap: 14 }).show(0.4, { delay: 0.35 * i }));
          const cnt = s.tex(() => `n=${int(n)}`, [1050, 110], { size: 76, c: 'blue' });
          cnt.show(0.4);
          const row = (i) => s.tex(`${rows[i][0]}^{${rows[i][1]}}<0.2`, [1050, 240 + i * 92], { size: 54, c: 'green' }).show(0.4, { delay: 1.2 });
          ['a', 'b', 'c'].forEach((m, i) => {
            s.at(m);
            n.to(N[i], 1.2);
            dots[i].color('green', 0.3, { delay: 1.1 });
            dots[i].pulse(0.7, { by: 1.6, delay: 1.2 });
            row(i);
          });
          s.at('more');
          n.to(1609, 1.4);
          row(3);
          s.at('all');
          s.group(dots).pulse(0.8, { by: 1.5, gap: 0.3 });
          s.at('but');
          n.to(40, 1.2);
          const out = g.path(() => range(41).map((i) => { const a = E ** (1 / n.v); const x = a + ((1 - a) * i) / 40; return [x, x ** n.v]; }), { c: 'pink', w: 9 });
          out.show(0.3, { delay: 1 });
          n.to(1609, 2.6, { delay: 1.8 });
        },
      },
      {
        title: '一条带子',
        say: '换个问法：不盯着点，盯着整条线。[band]在极限上下套一条带子，多窄都行。[test]从某一步起，整条线都钻进去，再也不出来，才叫一致收敛。[n]你看，n 加到 80，加到 500，右边总有一截翘在外面。[cut]要是只看 0 到 0.9 呢？[in]第 16 步，整条线都进来了。',
        draw(s) {
          const g = s.plane({ ...BOX, y: [-0.26, 1.14] });
          const n = s.num(4, { min: 1, max: 500, step: 1, label: '$n$', fmt: (v) => String(Math.round(v)) });
          const end = s.num(1);
          s.at(0).group(g).show(0.3);
          s.group(limit(g, { w: 5 }), g.label('1', [0, 1], { size: 30, c: 'dim', dir: 'left', gap: 12 })).show(0.3);
          const all = g.curve(pow(n), [0, 1], { c: 'blue', w: 3, a: 0.35, n: 600, glow: 0 });
          all.show(0.3);
          const cv = g.curve(pow(n), [0, () => end.v], { c: 'blue', w: 7, n: 600 });
          cv.show(0.3);
          cv.pulse(0.9, { by: 1.6, delay: 1 });
          s.at('band');
          const band = g.poly(() => [[0, -E], [end.v, -E], [end.v, E], [0, E]], { c: 'gold', fill: 0.22, w: 2, glow: 0 });
          band.show(0.6);
          band.pulse(0.8, { by: 1.5, delay: 0.7 });
          s.at('test');
          const from = () => Math.min(end.v, E ** (1 / n.v));
          const out = g.path(() => range(61).map((i) => { const x = from() + ((end.v - from()) * i) / 60; return [x, x ** n.v]; }), { c: 'pink', w: 9 });
          out.show(0.4, { delay: 0.6 });
          s.label('离极限最远的一点，差', [1050, 200], { size: 34, c: 'dim' }).show(0.4, { delay: 1.4 });
          s.tex(() => (end.v ** n.v > 0.9995 ? '1' : (end.v ** n.v).toFixed(3)), [1050, 280], { size: 92, c: 'pink' }).show(0.4, { delay: 1.4 });
          s.tex(() => `n=${int(n)}`, [1050, 90], { size: 60, c: 'blue' }).show(0.4);
          n.to(12, 1.6, { delay: 2.2 });
          s.at('n');
          n.to(80, 1.6);
          n.to(500, 1.6, { delay: 2 });
          s.at('cut');
          n.to(2, 0.8);
          end.to(0.9, 0.9);
          g.line([0.9, -0.26], [0.9, 1.1], { c: 'green', w: 3, dash: true }).draw(0.6, { delay: 0.7 });
          g.label('0.9', [0.9, 1.1], { size: 34, c: 'green', dir: 'left' }).show(0.4, { delay: 0.9 });
          s.at('in', -0.6);
          n.to(16, 1.6);
          s.tex('0.9^{16}\\approx0.185<0.2', [1050, 420], { size: 46, c: 'green' }).show(0.5, { delay: 1.5 });
          band.pulse(0.9, { by: 1.6, delay: 1.6 });
        },
      },
      {
        title: '空当过不去',
        say: '现在可以抓凶手了。[lim]看一条断开的极限，左边是 0，右边是 1。[band]套上带子：一截贴着地，一截挂在高处，[gap]带子够窄，中间就有空当。[line]连续的线要从下面走到上面，[cross]非得穿过空当不可，那一下就出了带子。[so]反过来，带子多窄都装得下，极限就绝不会断。',
        draw(s) {
          const g = s.plane({ x: [0, 2], y: [-0.32, 1.36], box: [60, 24, 860, 600], xstep: 1, ystep: 1, grid: false });
          const n = s.num(1.6, { min: 1.2, max: 30, step: 0.1, label: '线有多陡', fmt: (v) => v.toFixed(1) });
          s.at(0.1);
          g.show(0.4);
          const lo = g.line([0, 0], [1, 0], { c: 'gold', w: 7 });
          const hi = g.line([1, 1], [2, 1], { c: 'gold', w: 7 });
          s.at('lim', -0.3).group(lo, hi).draw(0.8, { gap: 0.6 });
          const ends = [g.circle([1, 0], 0.024, { c: 'gold', w: 4 }), g.dot([1, 1], { c: 'gold', r: 12 })];
          s.group(ends).pop(0.4, { delay: 0.8, gap: 0.5 });
          s.at('band');
          const b1 = g.rect(0, -E, 1, 2 * E, { c: 'gold', fill: 0.22, w: 2, glow: 0 });
          const b2 = g.rect(1, 1 - E, 1, 2 * E, { c: 'gold', fill: 0.22, w: 2, glow: 0 });
          s.group(b1, b2).show(0.5, { gap: 1 });
          s.at('gap');
          const br = g.line([1, E], [1, 1 - E], { c: 'pink', w: 4, dash: true });
          br.draw(0.5);
          const w = g.label('空当', [1.04, 0.5], { size: 44, c: 'pink', dir: 'right' });
          w.show(0.4);
          s.at('line');
          const f = (x) => clamp(1 + n.v * (x - 1));
          const cv = g.path(() => [[0, 0], [1 - 1 / n.v, 0], [1, 1], [2, 1]], { c: 'blue', w: 7 });
          cv.draw(1.6);
          s.at('cross');
          const out = g.path(() => [[1 - (1 - E) / n.v, f(1 - (1 - E) / n.v)], [1, 1]], { c: 'pink', w: 11 });
          out.show(0.3);
          out.pulse(0.7, { by: 1.6, delay: 0.3 });
          n.to(4, 1.2, { delay: 0.8 });
          n.to(24, 1.8, { delay: 2.2 });
          s.at('so');
          s.label('线都连续', [1090, 190], { size: 42, c: 'blue' }).show(0.4);
          s.label('一致收敛', [1090, 270], { size: 42, c: 'gold' }).show(0.4, { delay: 0.7 });
          s.tex('\\Downarrow', [1090, 345], { size: 54 }).show(0.4, { delay: 1.4 });
          s.label('极限也连续', [1090, 420], { size: 46, c: 'green' }).show(0.4, { delay: 1.7 });
          n.to(3, 1.6, { delay: 1 });
        },
      },
      {
        title: '溜走的面积',
        say: '步调不齐，丢的还不只是连续。[b]看这个鼓包，底下的面积差不多是 1。[go]它越挤越窄，越长越高，往左边挪。[pt]盯住任何一个点，鼓包总会走过去，高度归零。[zero]于是极限处处是 0，面积也是 0。[one]可一路上，面积从来没掉下来过。[so]先取极限，还是先算面积，答案不一样。',
        draw(s) {
          const g = s.plane({ x: [0, 1.04], y: [0, 7.4], box: [70, 30, 760, 590], xstep: 0.5, ystep: 2, grid: false });
          const n = s.num(2, { min: 1, max: 8, step: 0.1, label: '$n$', fmt: (v) => v.toFixed(1) });
          const f = (x) => 2 * n.v ** 2 * x * Math.exp(-((n.v * x) ** 2));
          s.at(0.1);
          g.show(0.4);
          const ar = g.area(f, [0, 1], { c: 'violet', fill: 0.4 });
          const cv = g.curve(f, [0, 1], { c: 'blue', w: 6, n: 400 });
          cv.draw(1, { delay: 0.3 });
          s.at('b');
          ar.show(0.6);
          s.label('面积', [960, 130], { size: 40, c: 'violet' }).show(0.4);
          s.tex(() => (1 - Math.exp(-(n.v ** 2))).toFixed(2), [1110, 130], { size: 80, c: 'violet' }).show(0.4);
          s.at('go');
          n.to(4.2, Math.max(2, s.span('go', 'pt') - 0.6));
          s.at('pt');
          const x0 = 0.4;
          const d = g.dot(() => [x0, f(x0)], { c: 'green', r: 14 });
          n.to(1.8, 0.9);
          d.pop(0.4, { delay: 0.6 });
          n.to(8, 2.6, { delay: 1.4 });
          s.label('这一点的高度', [960, 260], { size: 36, c: 'green' }).show(0.4, { delay: 0.8 });
          s.tex(() => f(x0).toFixed(2), [1150, 260], { size: 60, c: 'green' }).show(0.4, { delay: 0.8 });
          s.at('zero');
          const z = g.line([0, 0], [1, 0], { c: 'gold', w: 8 });
          z.draw(0.9);
          s.tex('\\int_0^1\\gold{\\lim f_n}=\\gold{0}', [1050, 410], { size: 50 }).show(0.4, { delay: 0.5 });
          s.at('one');
          ar.pulse(0.9, { by: 1.6 });
          n.to(3, 1.6);
          s.tex('\\lim\\violet{\\int_0^1 f_n}=\\violet{1}', [1050, 530], { size: 50 }).show(0.4, { delay: 0.5 });
          s.at('so');
          n.to(8, 2.4);
        },
      },
      {
        title: '差在次序',
        say: '两种收敛，差别只在一句话的次序。[pw]逐点收敛：先挑一个点，再问它要等几步。[un]一致收敛：先定好步数，[all]所有的点一起到齐。[back]回到开头那条线，没有哪一步把它弄断，[last]是大家步调不齐，等得再久，也凑不齐。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 60, step: 1, label: '$n$', fmt: (v) => String(Math.round(v)) });
          const side = (x0, val, xs) => {
            const g = s.plane({ x: [0, 1], y: [0, 1.05], box: [x0, 210, 520, 400], axes: false, equal: false });
            const band = g.rect(0, 0, 1, E, { c: 'gold', fill: 0.22, w: 2, glow: 0 });
            const pts = g.custom((ctx, { a, P, c }) => {
              xs.forEach((x, i) => {
                const y = val(x);
                const [X, Y] = P([(i + 0.6) / (xs.length + 0.2), y]);
                const [, Y1] = P([0, 1.03]);
                ctx.strokeStyle = c('dim', 0.25);
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(X, Y1);
                ctx.lineTo(X, Y);
                ctx.stroke();
                ctx.fillStyle = c(y < E ? 'green' : 'pink');
                ctx.beginPath();
                ctx.arc(X, Y, 12, 0, 7);
                ctx.fill();
              });
              void a;
            });
            return [band, pts];
          };
          const xs = [0.2, 0.5, 0.7, 0.8, 0.86, 0.9, 0.93, 0.95, 0.97, 0.98, 0.99, 0.996];
          const A = side(70, (x) => x ** n.v, xs);
          const B = side(690, (x) => x / n.v ** 0.9, range(12).map((i) => 0.45 + 0.05 * i));
          s.at(0.1).group(A).show(0.5);
          s.group(B).show(0.5, { delay: 0.6 });
          s.at('pw');
          s.label('逐点收敛', [330, 60], { size: 46, c: 'ink' }).show(0.4);
          const p = s.tex('\\p{x}{\\forall\\,x}\\ \\ \\p{n}{\\exists\\,\\blue{N}}', [330, 140], { size: 62 });
          p.show(0.4, { delay: 0.3 });
          p.part('x').pulse(0.7, { by: 1.3, delay: 1 });
          p.part('n').pulse(0.7, { by: 1.3, delay: 2 });
          s.at('un');
          s.label('一致收敛', [950, 60], { size: 46, c: 'ink' }).show(0.4);
          const q = s.tex('\\p{n}{\\exists\\,\\blue{N}}\\ \\ \\p{x}{\\forall\\,x}', [950, 140], { size: 62 });
          q.show(0.4, { delay: 0.3 });
          q.part('n').pulse(0.7, { by: 1.3, delay: 0.9 });
          s.at('all');
          q.part('x').pulse(0.7, { by: 1.3 });
          n.to(7, Math.max(2, s.span('all', 'back') - 0.3));
          s.at('back');
          s.group(B).dim(0.35);
          n.to(24, 2.4);
          s.at('last');
          n.to(60, 3);
          A[1].pulse(0.8);
        },
      },
    ],
  };
};
