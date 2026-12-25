// 函数的奇偶性、周期性与对称性
// 核心画面：同一张描着曲线的透明纸，对折重合是偶函数，转半圈重合是奇函数，平移重合是周期函数；两面镜子各翻一次，等于平移一次
export default ({ PI, range, lerp, clamp }) => {
  const LC = 'blue'; // 原来的曲线
  const PC = 'gold'; // 透明纸和纸上的曲线
  const OK = 'green';
  const neg = (v) => String(v).replace('-', '−');
  /** 侧面站着的人，手指着前方：dir 是 1 朝右，-1 朝左 */
  const face = (ctx, c, x, y, dir, col, k = 1) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * k, k);
    ctx.strokeStyle = c(col);
    ctx.fillStyle = c(col);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-24, 98);
    ctx.lineTo(0, 34);
    ctx.lineTo(22, 98);
    ctx.moveTo(0, 34);
    ctx.lineTo(0, -40);
    ctx.moveTo(0, -20);
    ctx.lineTo(28, -6);
    ctx.lineTo(62, -22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -70, 27, 0, 7);
    ctx.fill();
    // 帽檐朝前
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-22, -86);
    ctx.lineTo(48, -80);
    ctx.stroke();
    ctx.restore();
  };
  const mirror = (s, x, y0, y1) => s.custom((ctx, { c, p }) => {
    const b = lerp(y0, y1, p);
    ctx.strokeStyle = c('ink', 0.9);
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.lineTo(x, b);
    ctx.stroke();
    ctx.strokeStyle = c('ink', 0.18);
    ctx.lineWidth = 22;
    ctx.stroke();
  });
  /** 透明纸：rect 是 [x0, x1, y0, y1]，map 把纸上的点送到新的位置 */
  const sheet = (s, g, fn, dom, rect, map) => s.custom((ctx, { c, P }) => {
    const [x0, x1, y0, y1] = rect;
    ctx.save();
    ctx.beginPath();
    [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach((q, i) => (i ? ctx.lineTo(...g.P(map(q))) : ctx.moveTo(...g.P(map(q)))));
    ctx.closePath();
    ctx.fillStyle = c(PC, 0.1);
    ctx.fill();
    ctx.strokeStyle = c(PC, 0.55);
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
    ctx.strokeStyle = c(PC, 0.25);
    ctx.lineWidth = 18;
    ctx.stroke();
    ctx.strokeStyle = c(PC);
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.restore();
  });
  /** 沿竖线 x=0 对折：角度从 0 到 π，加一点近大远小 */
  const fold = (th, X) => ([x, y]) => [x * Math.cos(th.v), y * (1 + 0.2 * Math.sin(th.v) * (x / X))];
  const wave = (x) => Math.sin(PI * x) + 0.45 * Math.sin(2 * PI * x + 0.5);

  return {
    scenes: [
      {
        title: '两面镜子',
        say: '坐在理发店里，[m]前面一面镜子，后面一面镜子。[rep]你会看见一长排自己，排到没有尽头。[flip]相邻的两个，方向相反；[same]隔一个，又一模一样。[q]明明只是照镜子，怎么会照出一段一段的重复？',
        draw(s) {
          const [a, b, p] = [545, 745, 652];
          const Y = 300;
          s.at(0.1);
          s.custom((ctx, { c }) => face(ctx, c, p, Y, 1, PC)).pop(0.5);
          s.at('m', 0.1);
          mirror(s, b, 170, 430).draw(0.6);
          mirror(s, a, 170, 430).draw(0.6, { delay: 1.3 });
          const X = (k) => (k % 2 ? 2 * (k > 0 ? b : a) - p + (k > 0 ? (k - 1) * 200 : (k + 1) * 200) : p + k * 200);
          const imgs = range(1, 5).flatMap((k) => [k, -k]).filter((k) => X(k) > -80 && X(k) < 1360);
          s.at('rep', 0);
          const F = imgs.map((k) => {
            const o = s.custom((ctx, { c }) => face(ctx, (n, al = 1) => c(n, al * (1 - Math.abs(k) * 0.13)), X(k), Y, k % 2 ? -1 : 1, k % 2 ? LC : PC));
            o.k = k;
            return o;
          });
          F.forEach((o) => o.show(0.4, { delay: (Math.abs(o.k) - 1) * 0.7 + 0.2 }));
          range(-3, 4).filter((k) => k !== 0 && k !== -1).forEach((k) => {
            const x = 545 + (k + 1) * 200 - (k < 0 ? 0 : 0);
            if (x !== a && x !== b) s.line([x, 180], [x, 420], { c: 'dim', w: 3, dash: true, a: 0.5 }).show(0.4, { delay: 1 + Math.abs(k) * 0.3 });
          });
          s.at('flip', 0.6);
          s.link([p, 176], [X(1), 176], { bend: 40, c: LC, label: '翻面', lab: { size: 36 } }).draw(0.8);
          s.at('same', 0.1);
          s.link([p, 420], [X(2), 420], { bend: -50, c: PC, label: '一模一样', flip: true, lab: { size: 36 }, lgap: 34 }).draw(0.9);
          s.at('q', 0.2);
          s.group(F).pulse(0.8, { gap: 0.1 });
          const strip = s.custom((ctx, { c, p: q }) => {
            ctx.strokeStyle = c('ink', 0.8);
            ctx.lineWidth = 6;
            ctx.beginPath();
            for (let x = 40; x <= 40 + 1200 * q; x += 4) {
              const u = (x - 45) / 200;
              const m = Math.abs(((u % 2) + 2) % 2 - 1);
              const y = 575 - 42 * Math.sin(m * 2.6 - 0.4);
              if (x > 40) ctx.lineTo(x, y);
              else ctx.moveTo(x, y);
            }
            ctx.stroke();
          });
          s.at('q', 1.2);
          strip.draw(3.6);
        },
      },
      {
        title: '第一种：对折',
        say: '拿一张[sheet]透明纸，把{$y=x^2-2$|x 的平方减 2}的图象描上去。[fold]沿中间对折，右半边翻过去，[hit]跟左半边严丝合缝。[pt]翻折把 x 变成了负 x，高度却没变，[eq]{$f(-x)=f(x)$|f 负 x 等于 f x}。这叫偶函数。',
        draw(s) {
          const f = (x) => x * x - 2;
          const g = s.plane({ x: [-2.7, 2.7], y: [-2.7, 3.2], box: [70, 24, 700, 600], ticks: false, grid: false });
          s.at(0);
          g.show(0.4);
          const L = g.curve(f, [-2.2, 0], { c: LC, w: 7 });
          const R = g.curve(f, [0, 2.2], { c: LC, w: 7 });
          s.group(L, R).draw(0.8);
          const th = s.num(0);
          s.at('sheet', -0.1);
          const paper = sheet(s, g, f, [-2.2, 0], [-2.55, 0, -2.6, 3.1], (q) => q);
          const flap = sheet(s, g, f, [0, 2.2], [0, 2.55, -2.6, 3.1], fold(th, 2.55));
          s.group(paper, flap).show(0.6);
          s.tex('y=x^2-2', [1030, 120], { size: 60 }).show(0.4, { delay: 0.6 });
          s.at('fold', 0.2);
          g.line([0, -2.6], [0, 3.1], { c: PC, w: 5, dash: true }).show(0.3);
          R.dim(0.3, 0.6);
          th.to(PI, Math.max(2, s.span('fold', 'hit')));
          s.at('hit', 0.3);
          s.label('重合', [1030, 230], { size: 60, c: OK, weight: 700 }).pop(0.4);
          L.color(OK, 0.3);
          s.at('pt', 0);
          th.to(0, 1.6);
          const a = 1.8;
          const A = g.dot([a, f(a)], { c: PC, r: 15 });
          const la = g.line([a, 0], [a, f(a)], { c: PC, w: 5 });
          A.pop(0.4);
          la.draw(0.4);
          const lx = g.label('$x$', [a, 0], { dir: 'down', size: 40, c: PC });
          lx.show(0.3);
          s.wait(0.9);
          const B = g.dot([-a, f(a)], { c: OK, r: 15 });
          const arc = g.link([a, f(a)], [-a, f(a)], { bend: 60, c: 'ink', gap: 20 });
          arc.draw(0.9, { delay: 0.6 });
          B.pop(0.4, { delay: 1.3 });
          g.line([-a, 0], [-a, f(a)], { c: OK, w: 5 }).draw(0.4, { delay: 1.4 });
          g.label('$-x$', [-a, 0], { dir: 'down', size: 40, c: OK }).show(0.3, { delay: 1.4 });
          s.at('eq', 0);
          const eq = s.tex('f(\\green{-x})=f(\\gold{x})', [1030, 370], { size: 64 });
          eq.write(1);
          s.label('偶函数', [1030, 470], { size: 56, weight: 700 }).show(0.4, { delay: 1.8 });
          s.group(A, B).pulse(0.8, { by: 1.6, delay: 2.4 });
        },
      },
      {
        title: '第二种：转半圈',
        say: '再看{$y=x^3-3x$|x 的立方减 3 x}。对折？[no]对不上。[turn]那就钉住原点，把纸转起来，[half]转到半圈，重合了！[pt]右边这个点到了左边：x 变号，高度也变号，[eq]{$f(-x)=-f(x)$|f 负 x 等于负的 f x}，这叫奇函数。[zero]0 要是能代，转完还得是它自己，所以{$f(0)$|f 0}只能是 0。',
        draw(s) {
          const f = (x) => x ** 3 - 3 * x;
          const g = s.plane({ x: [-3, 3], y: [-3, 3], box: [80, 16, 612, 612], ticks: false, grid: false, equal: true });
          const D = 2.1;
          s.at(0);
          g.show(0.4);
          const cv = g.curve(f, [-D, D], { c: LC, w: 7 });
          cv.draw(0.9);
          s.tex('y=x^3-3x', [1010, 100], { size: 60 }).show(0.4, { delay: 0.4 });
          const th = s.num(0);
          const flap = sheet(s, g, f, [0, D], [0, 2.7, -2.95, 2.95], fold(th, 2.7));
          s.at('no', -1);
          flap.show(0.3);
          th.to(PI, 1.4);
          s.at('no', 0.8);
          flap.hide(0.4);
          const deg = s.num(0, { min: 0, max: 180, step: 5, label: '纸转过的角', fmt: (v) => `${Math.round(v)}°` });
          const spin = ([x, y]) => {
            const t = (deg.v * PI) / 180;
            return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
          };
          const paper = sheet(s, g, f, [-D, D], [-2.35, 2.35, -2.95, 2.95], spin);
          s.at('turn', -0.1);
          paper.show(0.4);
          g.dot([0, 0], { c: 'red', r: 11 }).pop(0.4, { delay: 0.3 });
          s.at('turn', 0.8);
          deg.to(180, Math.max(2.4, s.span('turn', 'half')));
          const on = () => Math.abs(deg.v - 180) < 0.6 || deg.v < 0.6;
          s.label(() => `转了 **${Math.round(deg.v)}°**`, [1010, 200], { size: 48, c: PC }).show(0.4);
          s.label(() => (on() ? '重合' : ''), [1010, 280], { size: 60, c: OK, weight: 700 }).show(0.3);
          s.label(() => (on() ? '' : '没对上'), [1010, 280], { size: 52, c: 'dim' }).show(0.3);
          s.at('pt', 0);
          deg.to(0, 0.8);
          const A = g.dot(() => spin([2, 2]), { c: PC, r: 16 });
          A.pop(0.4, { delay: 0.7 });
          deg.to(180, 2, { delay: 1.4 });
          const legs = (p, c, nx) => s.group(g.line([p[0], 0], p, { c, w: 5 }), g.label(nx, [p[0], 0], { dir: p[1] > 0 ? 'down' : 'ul', size: 38, c, gap: 8 }));
          legs([2, 2], PC, '$x$').show(0.4, { delay: 0.8 });
          legs([-2, -2], OK, '$-x$').show(0.4, { delay: 3.2 });
          s.at('eq', 0);
          s.tex('f(\\green{-x})=-f(\\gold{x})', [1010, 400], { size: 60 }).write(1);
          s.label('奇函数', [1010, 490], { size: 56, weight: 700 }).show(0.4, { delay: 1.6 });
          s.at('zero', 0.4);
          const O = g.dot([0, 0], { c: 'red', r: 14 });
          O.show(0.1);
          O.pulse(1, { by: 2.2 });
          s.tex('f(0)=0', [1010, 580], { size: 50, c: 'red' }).show(0.4, { delay: 1.8 });
          O.pulse(1, { by: 2.2, delay: 2.4 });
        },
        ask: { q: '$f(x)=x^2$，但只取 $-1\\le x\\le2$ 这一段。它是偶函数吗？', options: ['是，$x^2$ 当然是偶函数', '不是'], answer: 1, why: '别背“平方就是偶”，把这一段描到纸上折一折，马上露馅。' },
      },
      {
        title: '折过去是空的',
        say: '折一折就知道。[fold]右边长，左边短，[lone]从 1 到 2 这一截翻过去，底下什么也没有。[why]2 能代，负 2 却不能代。[rule]所以判断奇偶，先看定义域左右对不对称。不对称，就不用算了。',
        draw(s) {
          const f = (x) => x * x;
          const g = s.plane({ x: [-2.7, 2.7], y: [-0.9, 4.5], box: [70, 20, 720, 560], ticks: false, grid: false });
          const th = s.num(0);
          s.at(0);
          g.show(0.3);
          s.group([-2, -1, 1, 2].map((v) => g.label(neg(v), [v, 0], { dir: 'down', size: 34, c: 'dim' }))).show(0.3);
          const L = g.curve(f, [-1, 0], { c: LC, w: 8 });
          const R = g.curve(f, [0, 2], { c: LC, w: 8 });
          s.group(L, R).draw(0.7);
          s.tex('y=x^2', [1040, 110], { size: 60 }).show(0.4);
          s.label('$-1\\le x\\le2$', [1040, 190], { size: 46 }).show(0.4, { delay: 0.3 });
          const flap = sheet(s, g, f, [0, 2], [0, 2.4, -0.6, 4.4], fold(th, 2.4));
          s.at('fold', -0.8);
          flap.show(0.3);
          g.line([0, -0.6], [0, 4.4], { c: PC, w: 5, dash: true }).show(0.3);
          s.at('fold', -0.1);
          R.dim(0.3);
          th.to(PI, 2.2);
          s.at('lone', 0.3);
          const lone = g.curve((x) => x * x, [-2, -1], { c: 'red', w: 14 });
          lone.draw(0.9);
          s.label('没有伴', [1040, 320], { size: 56, c: 'red', weight: 700 }).pop(0.4, { delay: 0.9 });
          s.at('why', 0.1);
          const d2 = g.dot([2, 0], { c: OK, r: 15 });
          d2.pop(0.4);
          const m2 = g.dot([-2, 0], { c: 'red', r: 15, hollow: true });
          m2.pop(0.4, { delay: 1 });
          s.at('rule', 0.2);
          const dom = [g.line([-1, 0], [0, 0], { c: OK, w: 14 }), g.line([0, 0], [2, 0], { c: OK, w: 14 })];
          s.group(dom).draw(0.8);
          s.label('先看定义域', [1040, 450], { size: 52, c: OK }).show(0.4, { delay: 0.5 });
          s.at('rule', 2.6);
          s.group(dom[1], d2).pulse(0.9, { by: 1.6 });
          s.group(m2).pulse(0.9, { by: 1.8, delay: 0.7 });
        },
      },
      {
        title: '第三种：平移',
        say: '第三种动作：[slide]把纸往右推。推 1 格，没对上；[two]推 2 格，全重合了；[four]推 4 格，又重合。[eq]每隔 2 就重来一遍，{$f(x+2)=f(x)$|f x 加 2 等于 f x}，2 就叫它的周期。[min]4 也是周期，最小的那个是 2。',
        draw(s) {
          const g = s.plane({ x: [-0.4, 10.4], y: [-1.9, 1.9], box: [60, 24, 1160, 366], ystep: 5, xstep: 1, ticks: false });
          s.at(0);
          g.show(0.4);
          s.group(range(0, 11).map((v) => g.label(String(v), [v, -1.9], { dir: 'down', size: 30, c: 'dim', gap: 2 }))).show(0.4);
          g.curve(wave, [0, 10.2], { c: LC, w: 7, n: 500 }).draw(1.2);
          const T = s.num(0, { min: 0, max: 6, step: 0.1, label: '往右推多少格', fmt: (v) => v.toFixed(1) });
          const paper = sheet(s, g, wave, [0, 4], [0, 4, -1.75, 1.75], ([x, y]) => [x + T.v, y]);
          s.at('slide', -1.2);
          paper.show(0.4);
          s.at('slide', 0);
          T.to(1, 1.4);
          const hit = () => Math.abs(T.v - 2 * Math.round(T.v / 2)) < 0.05;
          s.label(() => `推了 **${T.v.toFixed(1)}** 格`, [270, 500], { size: 52, c: PC }).show(0.4);
          s.label(() => (hit() ? '重合' : ''), [560, 500], { size: 60, c: OK, weight: 700 }).show(0.3);
          s.label(() => (hit() ? '' : '没对上'), [560, 500], { size: 52, c: 'dim' }).show(0.3);
          s.at('two', -0.4);
          T.to(2, 1.2);
          s.at('four', -0.4);
          T.to(4, 1.4);
          s.at('eq', 0.2);
          s.tex('f(x+\\gold{2})=f(x)', [960, 500], { size: 62 }).write(1);
          T.to(0, 1, { delay: 0.4 });
          const jumps = range(0, 5).map((k) => g.link([k * 2 + 0.5, wave(0.5)], [k * 2 + 2.5, wave(0.5)], { bend: 34, c: OK, w: 5, gap: 8 }));
          s.at('eq', 1.6);
          s.group(jumps.slice(0, 4)).draw(0.5, { gap: 0.4 });
          s.at('min', 0);
          T.to(4, 1.2);
          T.to(2, 1, { delay: 2 });
          s.label('最小正周期 $2$', [960, 592], { size: 46, c: OK }).show(0.4, { delay: 2.2 });
        },
      },
      {
        title: '两个长得像的式子',
        say: '两个式子最容易弄混。[a]第一个，两个人隔着 2，一前一后，[a2]一起往前走，脚下总一样高：这是周期。[b]第二个，两个人都从 1 出发，[b2]背对背走，也总一样高：这是对称，对称轴是 x 等于 1。[rule]看 x 的符号：同号是周期，异号是对称。',
        draw(s) {
          const g = s.plane({ x: [-0.3, 7.6], y: [-1.8, 2.6], box: [50, 14, 720, 296], ticks: false, grid: false });
          const h = (x) => 1.5 * Math.cos(1.9 * (x - 1)) * Math.exp(-((x - 1) ** 2) / 14) + 0.1;
          const k = s.plane({ x: [-3.3, 5.3], y: [-1.6, 2.6], box: [50, 322, 720, 290], ticks: false, grid: false });
          const walker = (p, x, fn, o = {}) => s.person(() => p.P([x(), fn(x())]), { h: 66, c: PC, walk: () => x() * 84, ...o });
          const level = (p, x1, x2, fn) => p.line(() => [x1(), fn(x1())], () => [x2(), fn(x2())], { c: OK, w: 4, dash: true });
          s.at(0.1);
          g.show(0.4);
          g.curve(wave, [-0.2, 7.4], { c: LC, w: 6, n: 420 }).draw(1);
          k.show(0.4, { delay: 0.6 });
          k.curve(h, [-3.2, 5.2], { c: LC, w: 6 }).draw(1, { delay: 0.6 });
          const x = s.num(1.4);
          const t = s.num(0);
          s.at('a', -0.1);
          const e1 = s.tex('f(\\gold{x}+1)=f(\\gold{x}-1)', [1022, 90], { size: 46 });
          e1.show(0.4);
          s.group(walker(g, () => x.v - 1, wave), walker(g, () => x.v + 1, wave)).pop(0.4, { gap: 0.4 });
          level(g, () => x.v - 1, () => x.v + 1, wave).show(0.4, { delay: 0.8 });
          const gapl = g.link(() => [x.v - 1, -1.6], () => [x.v + 1, -1.6], { c: 'ink', w: 4, both: true, label: '$2$', flip: true, lab: { size: 34, bg: true }, lgap: 0 });
          gapl.draw(0.5, { delay: 0.9 });
          s.at('a2', 0);
          x.to(5.6, Math.max(3, s.span('a2', 'b') - 0.3), { ease: 'lin' });
          s.label('一起走：周期 $2$', [1022, 190], { size: 44, c: OK }).show(0.4, { delay: 2 });
          s.at('b', -0.1);
          const e2 = s.tex('f(1+\\gold{x})=f(1-\\gold{x})', [1022, 396], { size: 46 });
          e2.show(0.4);
          s.group(walker(k, () => 1 + t.v, h), walker(k, () => 1 - t.v, h, { flip: true })).pop(0.4);
          level(k, () => 1 + t.v, () => 1 - t.v, h).show(0.4, { delay: 0.6 });
          k.line([1, -1.5], [1, 2.5], { c: OK, w: 4, dash: true }).show(0.4, { delay: 0.6 });
          k.label('$1$', [1, 0], { dir: 'dr', size: 34, c: OK, gap: 8 }).show(0.4, { delay: 0.6 });
          s.at('b2', 0);
          t.to(3.8, Math.max(3, s.span('b2', 'rule') - 1.6), { ease: 'io' });
          s.label('背对背：对称轴 $x=1$', [1022, 496], { size: 42, c: OK }).show(0.4, { delay: 2 });
          s.at('rule', 0.4);
          e1.pulse(0.9, { by: 1.15, delay: 0.9 });
          e2.pulse(0.9, { by: 1.15, delay: 2.1 });
          x.to(1.6, 3, { ease: 'io' });
          t.to(0.8, 2.6, { delay: 0.6 });
        },
      },
      {
        title: '翻两次等于平移',
        say: '回到两面镜子。[d1]先照左边，翻一次；[d2]再照右边，又翻一次。方向转回来了，[res]人却挪了一大截，正好是镜子间距的 2 倍。[move]站在哪里都一样。[eq2]所以，一条曲线要是有两根对称轴，就必定是周期函数。[end2]那一排没有尽头的你，就是这么来的。',
        draw(s) {
          const [a, b] = [440, 640];
          const p = s.num(560, { min: 500, max: 580, step: 5, label: '你站的位置', fmt: (v) => `离左镜 ${Math.round(v - a)}` });
          const Y = 172;
          const F = (x, dir, col) => s.custom((ctx, { c }) => face(ctx, c, x(), Y, dir, col, 0.86));
          s.at(0);
          const me = F(() => p.v, 1, PC);
          me.show(0.3);
          s.group(mirror(s, a, 70, 300), mirror(s, b, 70, 300)).show(0.3);
          s.at('d1', 0.2);
          const one = F(() => 2 * a - p.v, -1, LC);
          one.show(0.6, { delay: 0.6 });
          s.link(() => [p.v, 270], () => [2 * a - p.v, 270], { bend: -30, c: LC, w: 5 }).draw(0.8);
          s.at('d2', 0.2);
          const two = F(() => 4 * 0 + p.v + 2 * (b - a), 1, PC);
          s.link(() => [2 * a - p.v, 74], () => [p.v + 2 * (b - a), 74], { bend: 44, c: LC, w: 5 }).draw(1);
          two.show(0.6, { delay: 0.8 });
          s.at('res', -0.2);
          s.brace([a, 312], [b, 312], { side: -1, c: 'ink', off: 4, h: 14, label: '$200$', lab: { size: 34 }, lgap: 18 }).draw(0.5);
          const far = s.link(() => [p.v, 404], () => [p.v + 400, 404], { c: OK, w: 7, label: '$400$', lab: { size: 40 }, lgap: 28 });
          far.draw(0.9, { delay: 0.9 });
          s.at('move', -0.2);
          p.to(505, 0.9);
          p.to(575, 1.1, { delay: 0.9 });
          p.to(550, 0.7, { delay: 2 });
          s.at('eq2', 0);
          const base = (u) => 520 + 52 * Math.cos(u * 3.4 + 0.5) - 26 * u;
          const at = (x) => {
            const u = (((x - a) / 200) % 2 + 2) % 2;
            return base(u > 1 ? 2 - u : u);
          };
          const seg = (x0, x1, c, w = 7) => s.path(() => range(51).map((i) => [lerp(x0, x1, i / 50), at(lerp(x0, x1, i / 50))]), { c, w });
          seg(a, b, PC, 9).draw(0.8);
          s.group([a, b].map((x) => s.line([x, 440], [x, 610], { c: 'ink', w: 4, dash: true }))).show(0.4);
          s.at('eq2', 1.4);
          range(1, 4).forEach((i) => {
            seg(b + (i - 1) * 200, Math.min(1260, b + i * 200), i % 2 ? LC : PC).draw(0.7, { delay: (i - 1) * 0.6 });
            if (i < 3) seg(a - (i - 1) * 200, Math.max(20, a - i * 200), i % 2 ? LC : PC).draw(0.7, { delay: (i - 1) * 0.6 });
          });
          s.at('end2', 0.2);
          const rep = s.link([a + 8, 620], [a + 408, 620], { c: OK, w: 6, both: true });
          rep.draw(0.8);
          far.pulse(0.9, { by: 1.6, delay: 0.9 });
          s.group(me, two).pulse(0.9, { delay: 1.4 });
        },
      },
    ],
  };
};
