// 反函数与复合函数
// 核心画面：两台机器串成一线是复合，球从出口一台台退回去是反函数；把透明纸沿对角线翻面，横竖对调，就得到反函数的图象
export default ({ PI, range, lerp, clamp }) => {
  const IN = 'blue'; // 放进去的数
  const OUT = 'gold'; // 得出来的数
  const M1 = 'green'; // 第一种机器
  const M2 = 'violet'; // 第二种机器
  const n2 = (v) => String(+v.toFixed(2)).replace('-', '−');
  /** 一台机器：不透明的箱子，球从背后穿过去 */
  const machine = (s, x, y, lab, col, w = 230, h = 150, size = 50) => {
    const box = s.custom((ctx, { c }) => {
      ctx.fillStyle = '#0b0e20';
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, 18);
      ctx.fill();
      ctx.fillStyle = c(col, 0.2);
      ctx.fill();
      ctx.strokeStyle = c(col);
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = c(col, 0.8);
      ctx.fillRect(x - w / 2 - 14, y - 34, 14, 68);
      ctx.fillRect(x + w / 2, y - 34, 14, 68);
    });
    return s.group(box, s.label(lab, [x, y], { size, c: col, weight: 700 }));
  };
  const cup = (s, x, y, text, col, r = 52, size = 42) => s.group(s.circle([x, y], r, { c: col, w: 4, fill: 0.22 }), s.label(text, [x, y], { size, c: 'ink' }));
  const runner = (s, px, y, col) => s.circle(() => [px(), y], 30, { c: col, w: 4, fill: 0.7 });
  /** 沿 y=x 翻面：th 从 0 到 π */
  const flipAt = (th, L) => ([x, y]) => {
    const [u, v] = [(x + y) / 2, ((x - y) / 2) * Math.cos(th.v) * (1 + 0.16 * Math.sin(th.v) * Math.sign(x - y) * Math.min(1, Math.abs(x - y) / L))];
    return [u + v, u - v];
  };
  /** 透明纸：范围 lo～hi 的正方形，上面描着 fn 在 dom 上的曲线 */
  const sheet = (s, g, fn, dom, [lo, hi], map, col = OUT) => s.custom((ctx, { c }) => {
    ctx.beginPath();
    [[lo, lo], [hi, lo], [hi, hi], [lo, hi]].forEach((q, i) => (i ? ctx.lineTo(...g.P(map(q))) : ctx.moveTo(...g.P(map(q)))));
    ctx.closePath();
    ctx.fillStyle = c(col, 0.09);
    ctx.fill();
    ctx.strokeStyle = c(col, 0.45);
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const x = lerp(dom[0], dom[1], i / 200);
      const q = g.P(map([x, fn(x)]));
      if (i) ctx.lineTo(...q);
      else ctx.moveTo(...q);
    }
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = c(col, 0.25);
    ctx.lineWidth = 18;
    ctx.stroke();
    ctx.strokeStyle = c(col);
    ctx.lineWidth = 7;
    ctx.stroke();
  });

  return {
    scenes: [
      {
        title: '98.6 度',
        say: '美国朋友说，他今天体温 98.6 度。[q]别急着叫救护车，那是华氏度。[m]摄氏换华氏，要过两台机器：[a]先乘 1.8，[b]再加 32。[run]把 37 放进去，[r1]出来 66.6，[r2]再出来 98.6。原来他好得很。',
        draw(s) {
          const Y = 350;
          s.at(0.1);
          const p = s.person([640, 520], { h: 300, c: 'ink' });
          p.show(0.4);
          const sayb = s.group(s.rect(720, 130, 330, 110, { c: OUT, w: 4, fill: 0.14, r: 20 }), s.label('**98.6** 度', [885, 185], { size: 60, c: OUT }));
          sayb.pop(0.4, { delay: 0.6 });
          s.at('q', 0.2);
          sayb.pulse(0.8);
          const F = s.label('华氏度', [885, 290], { size: 50, c: OUT });
          F.show(0.4, { delay: 1.1 });
          s.at('m', -0.1);
          s.group(p, sayb, F).hide(0.3);
          const x = s.num(120);
          const belt = s.line([60, Y + 42], [1220, Y + 42], { c: 'dim', w: 5 });
          belt.draw(0.7, { delay: 0.2 });
          const ball = runner(s, () => x.v, Y, IN);
          const A = machine(s, 400, Y, '×1.8', M1);
          const B = machine(s, 860, Y, '+32', M2);
          const c0 = s.label('摄氏', [120, 200], { size: 42, c: IN });
          const c1 = s.label('华氏', [1130, 200], { size: 42, c: OUT });
          
          s.group(c0, c1).show(0.4, { gap: 0.5, delay: 0.3 });
          s.at('a', -0.4);
          A.pop(0.4);
          s.at('b', -0.2);
          B.pop(0.4);
          s.at('run', -0.2);
          cup(s, 120, Y, '$37$', IN, 62, 50).pop(0.4);
          ball.show(0.1, { delay: 0.6 });
          x.to(630, Math.max(1.3, s.span('run', 'r1') - 0.4), { delay: 0.6, ease: 'lin' });
          s.at('r1', 0.4);
          cup(s, 630, Y, '$66.6$', 'ink', 62, 46).pop(0.4);
          s.at('r1', 1);
          x.to(1130, Math.max(1.2, s.span('r1', 'r2') - 0.8), { ease: 'lin' });
          s.at('r2', 0.3);
          const end = cup(s, 1130, Y, '$98.6$', OUT, 70, 50);
          end.pop(0.4);
          ball.hide(0.1);
          end.pulse(0.9, { by: 1.25, delay: 0.8 });
          A.pulse(0.6, { delay: 1.6 });
          B.pulse(0.6, { delay: 2 });
        },
        ask: { q: '手里只有 $98.6$，想倒推回 $37$，该怎么算？', options: ['先除以 $1.8$，再减 $32$', '先减 $32$，再除以 $1.8$'], answer: 1, why: '最后加上去的 $32$，倒回来时最先碰到。' },
      },
      {
        title: '倒着走一遍',
        say: '倒着走一遍。[rev]98.6 从出口退回去，先碰到的是后一台：[s]减掉 32，[d]再除以 1.8，回到 37。[shoe]先穿袜子后穿鞋，脱的时候就得先脱鞋。[inv]把每个得数送回原来的数，这就是反函数。[pit]记号右上角有个负 1，可它不是倒数：98.6 分之 1，那不是谁的体温。',
        draw(s) {
          const Y = 230;
          const x = s.num(1130);
          s.at(0);
          s.line([60, Y + 42], [1220, Y + 42], { c: 'dim', w: 5 }).show(0.3);
          const ball = runner(s, () => x.v, Y, OUT);
          const A = machine(s, 400, Y, '×1.8', M1);
          const B = machine(s, 860, Y, '+32', M2);
          s.group(A, B).show(0.3);
          cup(s, 1130, Y, '$98.6$', OUT, 66, 48).show(0.3);
          s.at('rev', 0);
          ball.show(0.1);
          x.to(985, Math.max(1, s.span('rev', 's') - 0.4), { ease: 'lin' });
          s.at('s', -0.3);
          B.hide(0.2);
          const B2 = machine(s, 860, Y, '−32', M2);
          B2.show(0.2);
          B2.pulse(0.6);
          x.to(630, 1.2, { delay: 0.2, ease: 'lin' });
          cup(s, 630, Y, '$66.6$', 'ink', 62, 46).pop(0.3, { delay: 1.3 });
          s.at('d', -0.1);
          A.hide(0.2);
          const A2 = machine(s, 400, Y, '÷1.8', M1);
          A2.show(0.2);
          A2.pulse(0.6);
          x.to(120, 1.3, { delay: 0.2, ease: 'lin' });
          cup(s, 120, Y, '$37$', IN, 66, 50).pop(0.3, { delay: 1.4 });
          ball.hide(0.1, { delay: 1.5 });
          s.at('shoe', 0);
          // 上面一行是穿，下面一行是脱
          const sock = (px, py, k) => s.custom((ctx, { c }) => {
            ctx.save();
            ctx.translate(px, py);
            ctx.lineWidth = 5;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            if (k) {
              [[-44, -30], [-6, -30], [2, -4], [48, 8], [52, 30], [-44, 30]].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
            } else {
              [[-22, -42], [14, -42], [14, 4], [44, 20], [34, 38], [-6, 34], [-22, 14]].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
            }
            ctx.closePath();
            ctx.fillStyle = c(k ? M2 : M1, 0.3);
            ctx.fill();
            ctx.strokeStyle = c(k ? M2 : M1);
            ctx.stroke();
            ctx.restore();
          });
          const rowA = [s.label('穿', [250, 420], { size: 46 }), sock(400, 420, 0), s.arrow([480, 420], [610, 420], { c: 'dim', w: 5 }), sock(700, 420, 1)];
          const rowB = [s.label('脱', [250, 550], { size: 46 }), sock(400, 550, 1), s.arrow([480, 550], [610, 550], { c: 'dim', w: 5 }), sock(700, 550, 0)];
          s.group(rowA).show(0.35, { gap: 0.3 });
          s.group(rowB).show(0.35, { gap: 0.3, delay: 1.9 });
          s.at('inv', -0.1);
          s.group(rowA, rowB).hide(0.3);
          const e = s.tex('\\p{f}{f^{-1}}(\\gold{98.6})=\\blue{37}', [420, 460], { size: 76 });
          e.write(0.9, { delay: 0.3 });
          s.link([1130, Y + 74], [120, Y + 74], { bend: 60, c: 'pink', w: 6, gap: 6 }).draw(1.2, { delay: 0.6 });
          s.at('pit', 0.3);
          e.part('f').pulse(0.8, { by: 1.25 });
          const w = s.tex('\\dfrac{1}{98.6}\\approx0.0101', [980, 460], { size: 58, c: 'red' });
          w.show(0.4, { delay: 1.9 });
          const cr = s.group(s.line([810, 390], [1150, 530], { c: 'red', w: 7 }), s.line([1150, 390], [810, 530], { c: 'red', w: 7 }));
          cr.draw(0.35, { gap: 0.2, delay: 3.2 });
          e.pulse(0.8, { by: 1.12, delay: 4.4 });
        },
      },
      {
        title: '次序能换吗',
        say: '机器接成一串，就叫复合函数。次序能换吗？[x3]放 3 进去。[up]上面先平方，再乘 2 加 1，得 19；[dn]下面反过来，先乘 2 加 1，再平方，得 49。差远了。[read]写出来，谁在括号里面，谁先动手。[try]换别的数试试，只有个别数碰巧相等。',
        draw(s) {
          const x = s.num(3, { min: -3, max: 3, step: 0.5, label: '放进去的数 $x$', fmt: (v) => n2(v) });
          const f = (v) => 2 * v + 1;
          const g = (v) => v * v;
          const rows = [
            { y: 170, m: [['平方', M1], ['×2 +1', M2]], h: [g, f], tex: 'f(\\green{g(x)})', eq: '2x^2+1' },
            { y: 440, m: [['×2 +1', M2], ['平方', M1]], h: [f, g], tex: 'g(\\violet{f(x)})', eq: '(2x+1)^2' },
          ];
          const T = (fn) => () => `$${n2(fn()).replace('−', '-')}$`;
          rows.forEach((r, i) => {
            r.p = s.num(110);
            s.at(0.1 + i * 0.3);
            s.line([50, r.y + 42], [970, r.y + 42], { c: 'dim', w: 5 }).draw(0.5);
            r.ball = runner(s, () => r.p.v, r.y, IN);
            r.a = machine(s, 320, r.y, r.m[0][0], r.m[0][1], 200, 130, 46);
            r.b = machine(s, 690, r.y, r.m[1][0], r.m[1][1], 200, 130, 46);
            s.group(r.a, r.b).pop(0.4, { gap: 0.2 });
            r.i = cup(s, 110, r.y, T(() => x.v), IN, 50, 42);
            r.mid = cup(s, 505, r.y, T(() => r.h[0](x.v)), 'ink', 50, 42);
            r.o = cup(s, 890, r.y, T(() => r.h[1](r.h[0](x.v))), OUT, 58, 44);
          });
          s.at('x3', -0.1);
          s.group(rows[0].i, rows[1].i).pop(0.4);
          const go = (r, m) => {
            s.at(m, 0);
            r.ball.show(0.1);
            r.p.to(505, 1.2, { ease: 'lin' });
            r.mid.pop(0.3, { delay: 1.1 });
            r.p.to(890, 1.3, { delay: 1.6, ease: 'lin' });
            r.o.pop(0.4, { delay: 2.8 });
            r.ball.hide(0.1, { delay: 2.9 });
          };
          go(rows[0], 'up');
          go(rows[1], 'dn');
          const same = () => Math.abs(f(g(x.v)) - g(f(x.v))) < 0.01;
          s.group(s.label(() => (same() ? '' : '不相等'), [890, 306], { size: 44, c: 'red', weight: 700 }), s.label(() => (same() ? '碰巧相等' : ''), [890, 306], { size: 44, c: 'green', weight: 700 })).show(0.4, { delay: 3.6 });
          s.at('read', 0);
          const E = rows.map((r) => s.tex(r.tex, [1120, r.y - 26], { size: 58 }));
          s.group(E).show(0.4, { gap: 0.3 });
          s.group(rows[0].a, rows[1].a).pulse(0.7, { gap: 0.3, delay: 0.9 });
          s.group(rows.map((r) => s.tex(`=${r.eq}`, [1120, r.y + 56], { size: 44, c: 'dim' }))).show(0.4, { gap: 0.4, delay: 2 });
          s.at('try', 0);
          x.to(1, 0.8);
          x.to(0, 0.7, { delay: 1.4 });
          x.to(-1, 0.8, { delay: 3 });
        },
      },
      {
        title: '把纸翻个面',
        say: '再把反函数画出来。[paper]透明纸上，描着{$y=2^x$|2 的 x 次方}。倒过来，就是横轴竖轴对调：[flip]沿着对角线，把纸翻个面。[same]横 0 竖 1，翻成了横 1 竖 0；[p2]2 的平方是 4，翻过来，4 就对着 2。[name]从得数找指数，正是以 2 为底的对数。[drag]原来的得数全是正的，所以翻过来，只能代正数。',
        draw(s) {
          const R = [-2.4, 5.2];
          const g = s.plane({ x: R, y: R, box: [70, 12, 616, 616], ticks: false, grid: false });
          const f = (x) => 2 ** x;
          const th = s.num(0);
          const X = 1000;
          s.at(0.1);
          g.show(0.4);
          const back = g.curve(f, [-2.4, Math.log2(5.2)], { c: IN, w: 7 });
          back.draw(1);
          const map = flipAt(th, 7.6);
          const paper = sheet(s, g, f, [-2.4, Math.log2(5.2)], R, map);
          s.at('paper', 0.2);
          paper.show(0.5);
          s.tex('\\blue{y=2^x}', [X, 100], { size: 70 }).show(0.4);
          const ax = s.group(g.label('$x$', () => map([4.9, -0.45]), { size: 42, c: OUT }), g.label('$y$', () => map([-0.45, 4.9]), { size: 42, c: OUT }));
          ax.show(0.4, { delay: 0.4 });
          const diag = g.line([-2.4, -2.4], [5.2, 5.2], { c: 'ink', w: 4, dash: true });
          diag.draw(0.8, { delay: 1 });
          s.at('flip', 0.2);
          th.to(PI, Math.max(2.2, s.span('flip', 'same') - 0.1));
          s.at('same', 0);
          const a = s.num(0, { min: -2, max: 2.2, step: 0.1, label: '点的横坐标', fmt: (v) => n2(v) });
          const A = g.dot(() => [a.v, f(a.v)], { c: IN, r: 15 });
          const B = g.dot(() => [f(a.v), a.v], { c: OUT, r: 15 });
          const tie = g.line(() => [a.v, f(a.v)], () => [f(a.v), a.v], { c: 'pink', w: 5 });
          A.pop(0.4);
          tie.draw(0.6, { delay: 0.5 });
          B.pop(0.4, { delay: 1 });
          const t = (v) => String(+v.toFixed(1));
          s.tex(() => `\\blue{(${t(a.v)},\\ ${t(f(a.v))})}`, [X - 142, 300], { size: 46 }).show(0.4, { delay: 0.2 });
          s.tex(() => `\\gold{(${t(f(a.v))},\\ ${t(a.v)})}`, [X + 142, 300], { size: 46 }).show(0.4, { delay: 1.1 });
          s.link([X - 100, 258], [X + 100, 258], { bend: 30, both: true, c: 'pink', w: 5, gap: 8 }).draw(0.5, { delay: 0.8 });
          s.at('p2', 0);
          a.to(2, 1.4);
          s.group(A, B).pulse(0.8, { by: 1.5, gap: 0.8, delay: 1.6 });
          s.at('name', 0.1);
          ax.hide(0.3);
          s.group(g.label('$x$', [4.9, -0.45], { size: 42, c: OUT }), g.label('$y$', [-0.45, 4.9], { size: 42, c: OUT })).show(0.4, { delay: 0.4 });
          s.tex('\\gold{y=\\log_2x}', [X, 440], { size: 76 }).write(1);
          s.at('drag', -0.1);
          const up = g.line([0, 0.05], [0, 5.1], { c: 'green', w: 13 });
          up.draw(0.8);
          up.hide(0.4, { delay: 1.9 });
          const rt = g.line([0.05, 0], [5.1, 0], { c: 'green', w: 13 });
          rt.draw(0.8, { delay: 1.9 });
          s.label('$x>0$', [X, 550], { size: 50, c: 'green' }).show(0.4, { delay: 2.4 });
          a.to(-1.6, 1.8);
          a.to(1.4, 1.8, { delay: 2 });
        },
        ask: { q: '把 $y=x^2$ 的整条曲线也沿对角线翻过来，得到的还是某个函数的图象吗？', options: ['是', '不是'], answer: 1, why: '$2$ 和 $-2$ 的平方都是 $4$。$4$ 要倒回去，该回到谁？' },
      },
      {
        title: '剪掉一半再翻',
        say: '平方翻过来一看，[two]4 这里，上下排了两个点：2 和负 2。[why]它们的平方都是 4，4 要倒回去，不知道该回到谁。[cut]办法是剪掉左半边，只留 x 大于等于 0，[ok]再翻，4 就只对着 2，这便是根号 x。[rule]记住：一个得数只来自一个数，才有反函数。',
        draw(s) {
          const R = [-2.4, 5.2];
          const g = s.plane({ x: R, y: R, box: [70, 12, 616, 616], ticks: false, grid: false });
          const f = (x) => x * x;
          const X = 1000;
          const m = Math.sqrt(5.2);
          const th = s.num(0);
          s.at(0);
          g.show(0.3);
          g.line([-2.4, -2.4], [5.2, 5.2], { c: 'dim', w: 3, dash: true }).show(0.3);
          const L = g.curve(f, [-m, 0], { c: IN, w: 7 });
          const Rr = g.curve(f, [0, m], { c: IN, w: 7 });
          s.group(L, Rr).show(0.3);
          s.tex('\\blue{y=x^2}', [X - 70, 90], { size: 66 }).show(0.3);
          const paper = sheet(s, g, f, [-m, m], R, flipAt(th, 7.6));
          paper.show(0.3);
          th.to(PI, 1.6, { delay: 0.4 });
          s.at('two', 0);
          const v = g.line([4, -2.35], [4, 5.1], { c: 'ink', w: 4, dash: true });
          v.draw(0.5);
          const P = [g.dot([4, 2], { c: OUT, r: 15 }), g.dot([4, -2], { c: 'red', r: 15 })];
          s.group(P).pop(0.4, { gap: 0.5, delay: 0.4 });
          const lab = [g.label('$2$', [4, 2], { dir: 'ul', size: 44, c: OUT }), g.label('$-2$', [4, -2], { dir: 'ul', size: 44, c: 'red' }), g.label('$4$', [4, 0], { dir: 'ur', size: 44 })];
          s.group(lab).show(0.3, { gap: 0.4, delay: 0.5 });
          s.at('why', 0.1);
          const src = [g.dot([2, 4], { c: IN, r: 13 }), g.dot([-2, 4], { c: IN, r: 13 })];
          s.group(src).pop(0.4, { gap: 0.3 });
          const four = cup(s, X, 240, '$4$', OUT, 46, 46);
          four.pop(0.3, { delay: 1 });
          const two = [cup(s, X - 150, 420, '$2$', IN, 46, 46), cup(s, X + 150, 420, '$-2$', IN, 46, 46)];
          const ar = [s.arrow([X - 32, 284], [X - 118, 376], { c: 'red', w: 6 }), s.arrow([X + 32, 284], [X + 118, 376], { c: 'red', w: 6 })];
          s.group(two).pop(0.3, { gap: 0.3, delay: 1.5 });
          s.group(ar).draw(0.4, { gap: 0.3, delay: 1.9 });
          const q = s.label('**？**', [X, 360], { size: 60, c: 'red' });
          q.pop(0.4, { delay: 2.6 });
          s.at('cut', 0);
          s.group(paper, v, P, lab, src).hide(0.3);
          L.color('red', 0.3);
          L.hide(0.6, { delay: 0.7 });
          s.group(two[1], ar[1], q).hide(0.4, { delay: 1 });
          ar[0].color('green', 0.4, { delay: 1.2 });
          s.label('$x\\ge0$', [X + 130, 92], { size: 50, c: IN }).show(0.4, { delay: 1.1 });
          s.at('ok', -0.5);
          const t2 = s.num(0);
          const p2 = sheet(s, g, f, [0, m], R, flipAt(t2, 7.6));
          p2.show(0.3);
          t2.to(PI, 1.5, { delay: 0.3 });
          v.show(0.3, { delay: 1.8 });
          s.group(P[0], lab[0], lab[2]).show(0.3, { delay: 1.9 });
          P[0].pulse(0.8, { by: 1.6, delay: 2.2 });
          s.tex('\\gold{y=\\sqrt{x}}', [X, 540], { size: 72 }).write(0.8, { delay: 1.8 });
          s.at('rule', 0.1);
          v.hide(0.2);
          P[0].pulse(0.7, { by: 1.5 });
          s.group(four, two[0]).pulse(0.8, { by: 1.3, gap: 0.4, delay: 0.4 });
          s.label('一个对一个', [X + 120, 380], { size: 46, c: 'green', weight: 700 }).pop(0.4, { delay: 1.2 });
          ar[0].pulse(0.8, { by: 1.5, delay: 2.2 });
        },
      },
      {
        title: '零下 40 度',
        say: '最后把摄氏换华氏画成直线，[inv]沿对角线翻过去，就是华氏换摄氏。[p]37 对着 98.6，98.6 对着 37。[cross]两条线在对角线上碰了头，正是负 40。[end2]也就是说，零下 40 度那天，不用任何换算，两种温度计的读数一模一样。',
        draw(s) {
          const R = [-78, 122];
          const g = s.plane({ x: R, y: R, box: [70, 12, 616, 616], ticks: false, grid: false });
          const f = (x) => 1.8 * x + 32;
          const th = s.num(0);
          s.at(0.1);
          g.show(0.4);
          g.line([-78, -78], [122, 122], { c: 'dim', w: 3, dash: true }).draw(0.6);
          g.curve(f, [-61, 50], { c: IN, w: 7 }).draw(1.1, { delay: 0.2 });
          s.label('摄氏 → 华氏', [980, 90], { size: 48, c: IN }).show(0.4, { delay: 0.6 });
          s.at('inv', -0.3);
          sheet(s, g, f, [-61, 50], R, flipAt(th, 200)).show(0.3);
          th.to(PI, 1.7, { delay: 0.3 });
          s.label('华氏 → 摄氏', [980, 170], { size: 48, c: OUT }).show(0.4, { delay: 1.6 });
          s.at('p', 0);
          const A = g.dot([37, 98.6], { c: IN, r: 14 });
          const B = g.dot([98.6, 37], { c: OUT, r: 14 });
          const T = [g.label('$(37,\\,98.6)$', [37, 98.6], { dir: 'left', size: 36, c: IN, gap: 22 }), g.label('$(98.6,\\,37)$', [98.6, 37], { dir: 'down', size: 36, c: OUT, gap: 22 })];
          A.pop(0.4);
          T[0].show(0.3, { delay: 0.2 });
          g.line([37, 98.6], [98.6, 37], { c: 'pink', w: 4 }).draw(0.6, { delay: 1 });
          B.pop(0.4, { delay: 1.5 });
          T[1].show(0.3, { delay: 1.7 });
          s.at('cross', 0.1);
          const C = g.dot([-40, -40], { c: 'red', r: 17 });
          C.pop(0.5);
          C.pulse(0.9, { by: 1.7, delay: 0.6 });
          g.label('$-40$', [-40, -40], { dir: 'dr', size: 48, c: 'red', gap: 16 }).show(0.4, { delay: 1 });
          s.at('end2', 0);
          const t = s.num(37);
          const therm = (x, fn, lab, col, lo, hi) => {
            const yy = (v) => lerp(560, 270, (v - lo) / (hi - lo));
            return s.group(
              s.rect(x - 20, 256, 40, 316, { c: col, w: 4, r: 20 }),
              s.custom((ctx, { c }) => {
                ctx.fillStyle = c(col, 0.8);
                const y = yy(fn(t.v));
                ctx.fillRect(x - 11, y, 22, 566 - y);
              }),
              s.label(() => `$${+fn(t.v).toFixed(1)}$`, [x + 88, 414], { size: 56, c: col }),
              s.label(lab, [x, 606], { size: 38, c: col }),
            );
          };
          therm(850, (v) => v, '摄氏', IN, -50, 45).show(0.4);
          therm(1090, f, '华氏', OUT, -58, 113).show(0.4, { delay: 0.2 });
          t.to(-40, 3, { delay: 0.7 });
          C.pulse(0.9, { by: 1.7, delay: 3.9 });
        },
      },
    ],
  };
};
