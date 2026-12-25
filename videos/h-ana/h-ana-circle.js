// 圆的方程
// 核心画面：满屏的点挨个代进方程报数，报出 0 的亮灯，亮成一个圆；常数一变，圆缩成一个点，再也没有灯亮
export default ({ PI, TAU, range, rnd }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  const f = (x, y) => x * x + y * y - 8 * x + 6 * y;
  const GRID = range(-2, 11).flatMap((x) => range(-8, 3).map((y) => [x, y]));
  const VIEW = { x: [-2.7, 10.9], y: [-8.7, 2.8], box: [20, 12, 745, 618], equal: true, xstep: 2, ystep: 2 };
  const C = [4, -3];
  const lamp = (ctx, x, y, c, col, k = 1) => {
    ctx.fillStyle = c(col, 0.25 * k);
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, 7);
    ctx.fill();
    ctx.fillStyle = c(col, k);
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, 7);
    ctx.fill();
  };
  /** 整数格点：lit(x, y) 给出这盏灯亮几分 */
  const field = (g, lit) => g.custom((ctx, { P, c }) => {
    for (const [x, y] of GRID) {
      const [X, Y] = P([x, y]);
      const k = lit(x, y);
      if (k < 1) {
        ctx.fillStyle = c('dim', 0.55 * (1 - k));
        ctx.beginPath();
        ctx.arc(X, Y, 4.5, 0, 7);
        ctx.fill();
      }
      if (k > 0) lamp(ctx, X, Y, c, 'gold', k);
    }
  });

  return {
    scenes: [
      {
        title: '给点出道题',
        say: '屏幕上站满了点，出道题：[f]把自己的坐标，代进{$x^2+y^2-8x+6y$|x 的平方加 y 的平方，减 8x，加 6y}，报出得数。[p1]这个点，负 17；[p2]这个点，4；[p3]原点，正好是 0。[lamp]谁报 0，谁亮灯。[q]要是所有的点都报一遍，亮着的灯会排成什么样子？',
        draw(s) {
          const g = s.plane(VIEW);
          const on = s.num(0);
          s.at(0.1);
          g.show(0.5);
          field(g, (x, y) => (x === 0 && y === 0 ? on.v : 0)).show(0.6);
          s.at('f');
          const e = s.tex('\\p{a}{x^2+y^2}\\p{b}{-8x}\\p{c}{+6y}', [1020, 120], { size: 54 });
          e.write(1.6);
          const D = s.span('f', 'p1');
          [['a', 0.42], ['b', 0.62], ['c', 0.75]].forEach(([p, at]) => e.part(p).pulse(0.8, { by: 1.25, delay: D * at }));
          const X = 1020;
          const test = (name, p, txt, val, col) => {
            s.at(name);
            const m = g.circle(p, 0.42, { c: col, w: 5 });
            m.draw(0.4);
            const t = s.tex(txt, [X, 250], { size: 44 });
            t.show(0.4);
            const r = s.tex(`=${val}`, [X, 335], { size: 64, c: col });
            r.pop(0.35, { delay: 0.5 });
            return [m, t, r];
          };
          const a = test('p1', [2, -1], '4+1-16-6', '-17', 'blue');
          s.at('p2', -0.35).group(a).hide(0.3);
          const b = test('p2', [6, 2], '36+4-48+12', '4', 'blue');
          s.at('p3', -0.25).group(b).hide(0.2);
          const c = test('p3', [0, 0], '0+0-0+0', '0', 'gold');
          s.at('lamp', 0.3);
          on.to(1, 0.5);
          c[2].pulse(0.8, { by: 1.3 });
          s.label('得数是 0，亮灯', [X, 450], { size: 40, c: 'gold' }).show(0.4, { delay: 0.4 });
          s.at('q');
          const scan = g.line([-2.6, -8.6], [-2.6, 2.7], { c: 'pink', w: 5 });
          scan.show(0.3);
          s.tex('x^2+y^2-8x+6y=0', [X, 560], { size: 46 }).show(0.4, { delay: 0.8 });
          scan.pulse(0.9, { by: 2, delay: 1.2 });
        },
        ask: { q: '得数是 0 的灯全亮起来，会排成什么样子？', options: ['一条直线', '一条抛物线', '一个圆'], answer: 2, why: '式子里 x 的平方和 y 的平方一样重，哪个方向都不偏心。让它们真的报一遍看看。' },
      },
      {
        title: '全体报数',
        say: '全体报数，[go]亮了 12 盏。[dense]格点中间的点也来报，[ring]一个圆，清清楚楚。[why]为什么是圆？圆规只管一件事：笔尖到针尖，距离不变。[leg]横着差一段，竖着差一段，勾股一算，就是半径。[eq]所以圆的方程就是一句话：横差的平方，加竖差的平方，等于半径的平方。[run]点绕着跑，两块此消彼长，合起来总是 25。',
        draw(s) {
          const g = s.plane(VIEW);
          const x = s.num(-2.6);
          s.at(0);
          g.show(0.3);
          const all = field(g, (a, b) => (f(a, b) === 0 && a <= x.v ? 1 : 0));
          all.show(0.3);
          const scan = g.line(() => [x.v, -8.6], () => [x.v, 2.7], { c: 'pink', w: 5 });
          s.at('go', -0.3);
          scan.show(0.2);
          x.to(10.8, 2.3, { ease: 'lin' });
          scan.hide(0.3, { delay: 2.3 });
          const R = rnd(4);
          const angs = range(220).map(() => R() * TAU);
          s.at('dense');
          const mid = g.custom((ctx, { p, P, c }) => {
            for (let i = 0; i < angs.length * p; i++) {
              const [X, Y] = P([C[0] + 5 * Math.cos(angs[i]), C[1] + 5 * Math.sin(angs[i])]);
              ctx.fillStyle = c('gold');
              ctx.beginPath();
              ctx.arc(X, Y, 5, 0, 7);
              ctx.fill();
            }
          });
          mid.draw(2.2, { ease: 'in' });
          s.at('ring', 0.3);
          const ring = g.circle(C, 5, { c: 'gold', w: 5 });
          ring.draw(1.1);
          s.at('why');
          s.group(all, mid).dim(0.18, 0.6);
          const th = s.num(-0.6435, { min: -PI, max: PI, step: PI / 180, label: '笔尖转到的角度', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const M = () => [C[0] + 5 * Math.cos(th.v), C[1] + 5 * Math.sin(th.v)];
          const F = () => [M()[0], C[1]];
          g.dot(C, { c: 'ink', r: 12 }).pop();
          const rad = g.line(C, M, { c: 'green', w: 7 });
          rad.draw(0.6, { delay: 0.3 });
          const pen = g.dot(M, { c: 'orange', r: 14 });
          pen.pop(0.4, { delay: 0.7 });
          s.at('why', 1.4);
          th.to(0.9273, Math.max(1.5, s.span('why', 'leg') - 1.6));
          s.at('leg');
          g.line(C, F, { c: 'blue', w: 8 }).draw(0.7);
          g.line(F, M, { c: 'pink', w: 8 }).draw(0.7, { delay: 0.8 });
          const l5 = g.label('5', () => [(C[0] + M()[0]) / 2, (C[1] + M()[1]) / 2], { size: 46, c: 'green', dir: 'ul', gap: 6 });
          l5.show(0.4, { delay: 1.6 });
          s.at('eq');
          const E = s.tex('\\blue{(x-4)^2}+\\pink{(y+3)^2}=\\green{5^2}', [1028, 130], { size: 41 });
          E.write(1.6);
          // 两块面积叠成一根高度固定的柱子
          const [X, Y, L] = [935, 560, 310];
          const a = () => Math.cos(th.v) ** 2;
          const cols = [s.rect(X, () => Y - L * a(), 150, () => L * a(), { c: 'blue', fill: 0.5, w: 2.5, glow: 0 }), s.rect(X, Y - L, 150, () => L * (1 - a()), { c: 'pink', fill: 0.5, w: 2.5, glow: 0 })];
          s.at('eq', 1.7).group(cols).show(0.5);
          const n1 = s.label(() => num(25 * a()), () => [X - 60, Y - (L * a()) / 2], { size: 40, c: 'blue' });
          const n2 = s.label(() => num(25 - 25 * a()), () => [X - 60, Y - L * a() - (L * (1 - a())) / 2], { size: 40, c: 'pink' });
          s.group(n1, n2).show();
          s.brace([X + 150, Y], [X + 150, Y - L], { side: -1, c: 'green', label: '25', lab: { size: 44 }, lgap: 34 }).draw(0.6, { delay: 0.5 });
          s.at('run');
          th.to(-2.4, 3.2);
          th.to(0.9273, 1.8, { delay: 3.3 });
        },
      },
      {
        title: '把方程抚平',
        say: '可开头那个式子里看不见圆心，因为括号被拆开、揉皱了。[flat]抚平它，要配方。[x]x 这两项，补上 16，就是{$(x-4)^2$|x 减 4 的平方}，[lx]圆心在这条竖线上。[y]y 这两项，补上 9，就是{$(y+3)^2$|y 加 3 的平方}，[ly]圆心又在这条横线上。[c]两条线一碰头，圆心抓到了。[r]左边补了多少，右边也补多少，25。[sqrt]半径是 5，可不是 25。',
        draw(s) {
          const g = s.plane({ ...VIEW, box: [10, 12, 600, 618], x: [-1.9, 9.9] });
          s.at(0.1);
          const X = 940;
          const e0 = s.tex('\\p{x}{\\blue{x^2-8x}}\\p{p}{+}\\p{y}{\\pink{y^2+6y}}\\p{e}{=0}', [X, 110], { size: 56 });
          e0.show(0.5);
          g.show(0.5);
          const ring = g.circle(C, 5, { c: 'gold', w: 5 });
          ring.draw(1, { delay: 0.4 });
          const q = g.label('?', C, { size: 90, c: 'green', weight: 700 });
          q.pop(0.5, { delay: 1.6 });
          q.pulse(0.8, { delay: 2.6 });
          s.at('flat');
          e0.part('x').pulse(0.8, { by: 1.15 });
          e0.part('y').pulse(0.8, { by: 1.15, delay: 0.5 });
          s.at('x');
          const e1 = s.tex('\\blue{x^2-8x}+\\p{n}{16}', [X - 130, 230], { size: 48 });
          e1.write(0.8, { delay: 0.4 });
          s.tex('=\\blue{(x-4)^2}', [X + 165, 230], { size: 48 }).show(0.5, { delay: 1.8 });
          s.at('lx');
          const lx = g.line([4, -8.7], [4, 2.8], { c: 'blue', w: 5, dash: true });
          lx.draw(0.8);
          g.label('$x=4$', [4.25, 2.35], { size: 36, c: 'blue', dir: 'right', gap: 0, bg: true }).show(0.4, { delay: 0.6 });
          s.at('y');
          const e2 = s.tex('\\pink{y^2+6y}+\\p{n}{9}', [X - 130, 330], { size: 48 });
          e2.write(0.8, { delay: 0.4 });
          s.tex('=\\pink{(y+3)^2}', [X + 165, 330], { size: 48 }).show(0.5, { delay: 1.8 });
          s.at('ly');
          const ly = g.line([-1.9, -3], [9.9, -3], { c: 'pink', w: 5, dash: true });
          ly.draw(0.8);
          g.label('$y=-3$', [-1.7, -3.6], { size: 36, c: 'pink', dir: 'right', gap: 0, bg: true }).show(0.4, { delay: 0.6 });
          s.at('c');
          q.hide(0.2);
          const o = g.dot(C, { c: 'green', r: 15 });
          o.pop();
          o.pulse(0.8, { by: 1.6, delay: 0.5 });
          g.label('$(4,-3)$', C, { size: 40, c: 'green', dir: 'dr', gap: 10 }).show(0.4, { delay: 0.4 });
          s.at('r');
          const e = s.tex('\\blue{(x-4)^2}+\\pink{(y+3)^2}=\\p{r}{\\green{25}}', [X, 465], { size: 52 });
          e.write(1.4);
          for (const q of [e1, e2]) {
            q.part('n').color('green');
            q.part('n').pulse(0.9, { by: 1.5 });
          }
          s.at('sqrt', -0.2);
          e.part('r').pulse(0.9, { by: 1.5 });
          g.line(C, [8, 0], { c: 'green', w: 7 }).draw(0.7);
          g.label('5', [6.1, -1.6], { size: 48, c: 'green', dir: 'ul', gap: 6 }).show(0.4, { delay: 0.6 });
          s.tex('\\green{r=5}', [X, 570], { size: 60 }).pop(0.5, { delay: 0.8 });
        },
      },
      {
        title: '灯全灭了',
        say: '再动一动后面的常数。[f]加上一个 F，配方以后，右边是 25 减 F。[shrink]F 变大，圆一圈圈缩小；[point]等于 25，缩成一个点；[gone]再大一点呢？[neg]右边成了负数，可两个平方加起来，怎么会是负的？[none]没有一个点报得出 0，灯全灭了。[rule]所以这种方程不一定是圆，先配方，右边大于 0 才算数。',
        draw(s) {
          const g = s.plane(VIEW);
          const F = s.num(0, { min: -11, max: 40, step: 1, label: '$F$', fmt: (v) => num(v, 0) });
          const r2 = () => 25 - F.v;
          const r = () => Math.sqrt(Math.max(0, r2()));
          s.at(0);
          g.show(0.3);
          field(g, () => 0).show(0.3);
          const ghost = g.circle(C, 5, { c: 'gold', w: 2.5, dash: true, a: 0.5 });
          ghost.show(0.3);
          const ring = g.custom((ctx, { P, c }) => {
            if (r2() < -0.01) return;
            const [x, y] = P(C);
            const R = P([C[0] + r(), C[1]])[0] - x;
            if (R < 6) return lamp(ctx, x, y, c, 'gold');
            for (const [w, al] of [[20, 0.15], [6, 1]]) {
              ctx.strokeStyle = c('gold', al);
              ctx.lineWidth = w;
              ctx.beginPath();
              ctx.arc(x, y, R, 0, 7);
              ctx.stroke();
            }
          });
          ring.show(0.3);
          const X = 1020;
          s.at('f', -0.2);
          s.tex(() => `x^2+y^2-8x+6y${Math.abs(F.v) < 0.05 ? '+F' : F.v < 0 ? `\\orange{-${num(-F.v, 0)}}` : `\\orange{+${num(F.v, 0)}}`}=0`, [1028, 110], { size: 36 }).show();
          s.tex(() => `(x-4)^2+(y+3)^2=${r2() < -0.01 ? '\\red' : '\\green'}{${num(r2(), 0)}}`, [1028, 220], { size: 38 }).show(0.5, { delay: 1.4 });
          const st = s.label(() => (r2() > 0.3 ? `半径 $${num(r())}$` : r2() > -0.01 ? '一个点' : '没有图形'), [X, 370], { size: 60, c: 'gold' });
          st.show(0.5, { delay: 2.2 });
          s.at('shrink', -0.2);
          F.to(16, Math.max(1.4, s.span('shrink', 'point') - 0.5));
          s.at('point', -0.6);
          F.to(25, 1.2);
          st.pulse(0.8, { by: 1.2, delay: 1.2 });
          s.at('gone', 0.2);
          F.to(34, 1.4);
          s.at('neg');
          s.tex('\\text{平方}+\\text{平方}\\ge0', [X, 500], { size: 48, c: 'red' }).show(0.5, { delay: 1 });
          s.at('none', 0.4);
          st.pulse(0.9, { by: 1.25 });
          s.at('rule');
          F.to(9, 1.8);
          F.to(0, 1.4, { delay: 2.4 });
        },
      },
      {
        title: '最近和最远',
        say: '圆心和半径一到手，很多题不用硬算。[o]这个圆，圆心在{$(3,4)$|3 逗号 4}，半径是 2。从原点看，圆上哪一点最近，哪一点最远？[run]牵一根皮筋绕着圆跑，忽长忽短。[line]穿过圆心拉一条直线，答案就在线上：[near]5 减 2，最近是 3；[far]5 加 2，最远是 7。[fin]看见圆的方程，先别急着算，配方，把圆心和半径请出来。',
        draw(s) {
          const g = s.plane({ x: [-1.4, 7], y: [-1, 6.6], box: [20, 12, 740, 618], equal: true, xstep: 1, ystep: 1 });
          const O = [0, 0];
          const Q = [3, 4];
          const t0 = Math.atan2(4, 3);
          const th = s.num(t0 - 1.9, { min: -PI, max: PI, step: PI / 180, label: '点在圆上的位置', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const M = () => [Q[0] + 2 * Math.cos(th.v), Q[1] + 2 * Math.sin(th.v)];
          const d = () => Math.hypot(...M());
          s.at(0.1);
          g.draw(0.7);
          const ring = g.circle(Q, 2, { c: 'gold', w: 6 });
          ring.draw(0.9, { delay: 0.4 });
          s.at('o');
          g.dot(Q, { c: 'green', r: 11, label: '$(3,4)$', dir: 'right', lab: { size: 38 } }).pop();
          const eye = g.dot(O, { c: 'ink', r: 12 });
          eye.pop(0.4, { delay: 1.6 });
          const wait = s.span('o', 'run');
          eye.pulse(0.8, { by: 1.8, delay: wait * 0.52 });
          ring.pulse(0.9, { by: 1.8, delay: wait * 0.6 });
          const near = s.label('最近？', [1010, 340], { size: 50, c: 'green' });
          const far = s.label('最远？', [1010, 450], { size: 50, c: 'green' });
          near.pop(0.4, { delay: wait * 0.7 });
          far.pop(0.4, { delay: wait * 0.85 });
          s.at('run', -0.4);
          const band = g.line(O, M, { c: 'orange', w: 5 });
          band.draw(0.5);
          g.dot(M, { c: 'orange', r: 13 }).pop(0.4, { delay: 0.3 });
          const X = 1010;
          s.label('皮筋的长度', [X, 110], { size: 36, c: 'dim' }).show();
          s.tex(() => num(d(), 2), [X, 190], { size: 84, c: 'orange' }).show();
          s.at('run', 0.3);
          th.to(t0 + 1.7, Math.max(2, s.span('run', 'line') - 0.4));
          s.at('line');
          g.line(O, [4.95, 6.6], { c: 'ink', w: 3, dash: true }).draw(0.9);
          s.at('near', -0.3);
          near.hide(0.3, { delay: 1.1 });
          th.to(t0 + PI, 1.6);
          s.tex('\\green{5}-2=3', [X, 340], { size: 64 }).show(0.5, { delay: 1.6 });
          s.at('far', -0.1);
          far.hide(0.3, { delay: 0.3 });
          th.to(t0, 1.5);
          s.tex('\\green{5}+2=7', [X, 450], { size: 64 }).show(0.5, { delay: 0.8 });
          s.at('fin');
          th.to(t0 + 0.9, 1.5, { delay: 0.6 });
          th.to(t0 - 2, 2.4, { delay: 2.3 });
          s.label('先配方，再说话', [X, 570], { size: 44, c: 'gold' }).show(0.5, { delay: 1.4 });
        },
      },
    ],
  };
};
