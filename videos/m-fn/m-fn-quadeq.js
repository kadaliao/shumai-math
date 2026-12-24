// 二次函数与方程、不等式
// 核心画面：窗户的高度是一条水平线，往上挪，跟抛物线的两个交点靠拢、合成一个、没有了；把横轴当水面，泡在水里的那段就是“小于 0”的解
export default ({ lerp }) => {
  const LC = 'blue'; // 抛物线
  const MC = 'pink'; // 水平线
  const RC = 'gold'; // 交点、根
  const IN = 'green'; // 解集
  const H = (t) => 20 * t - 5 * t * t; // 球第 t 秒的高度
  const r2 = (v) => +v.toFixed(2) || 0;
  const r1 = (v) => +v.toFixed(1) || 0;
  const neg = (v) => String(v).replace('-', '−');
  const FAR = [0, 9999];
  const nums = (g, xs, ys, y0 = 0) => g.custom((ctx, { P, c, p }) => {
    ctx.fillStyle = c('dim', p);
    ctx.font = '27px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(neg(v), P([v, y0])[0], P([v, y0])[1] + 10);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(neg(v), P([0, v])[0] - 10, P([0, v])[1]);
  });
  /** 时间—高度坐标系 */
  const sky = (s, box) => {
    const g = s.plane({ x: [0, 4.5], y: [0, 27.5], box, ticks: false, xstep: 1, ystep: 5 });
    g.all = s.group(g.axes, nums(g, [1, 2, 3, 4], [5, 10, 15, 20, 25]), g.label('秒', [4.5, 0], { dir: 'up', size: 32, c: 'dim', gap: 8 }), g.label('米', [0, 27.5], { dir: 'right', size: 32, c: 'dim', gap: 14 }));
    return g;
  };
  /** 横轴以下灌满水，水面轻轻起伏 */
  const water = (g) => g.custom((ctx, { P, c, t, p }) => {
    const [l, , w] = g.box;
    const y = P([0, 0])[1];
    const b = P([0, g.y[0]])[1];
    ctx.fillStyle = c('blue', 0.18 * p);
    ctx.beginPath();
    ctx.moveTo(l, b);
    for (let i = 0; i <= 80; i++) ctx.lineTo(l + (w * i) / 80, y + 2.5 * Math.sin(i * 0.55 + t * 2.4));
    ctx.lineTo(l + w, b);
    ctx.closePath();
    ctx.fill();
  });
  /** 从曲线往横轴（或某个高度）投影的一排细线 */
  const beams = (g, f, a, b, col, y0 = 0) => g.custom((ctx, { P, c, p }) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(...g.box);
    ctx.clip();
    ctx.strokeStyle = c(col, 0.55);
    ctx.lineWidth = 3;
    const n = Math.max(3, Math.round((Math.abs(P([b, 0])[0] - P([a, 0])[0])) / 22));
    for (let i = 1; i < n; i++) {
      const x = lerp(a, b, i / n);
      const [X, Y] = P([x, f(x)]);
      ctx.beginPath();
      ctx.moveTo(X, Y);
      ctx.lineTo(X, lerp(Y, P([x, y0])[1], p));
      ctx.stroke();
    }
    ctx.restore();
  });

  return {
    scenes: [
      {
        title: '同一个球，看见两次',
        say: '你站在窗边，离地 15 米。[up]楼下有人把球竖直往上抛，第 1 秒，它从窗前飞上去；[down]第 3 秒，又从窗前掉下来。同一个球，看见两次。[q]要是换到 20 米高的窗口，会看见几次？[q25]25 米呢？',
        draw(s) {
          const Y = (h) => 606 - h * 20.5;
          const T = s.num(0);
          const wall = s.custom((ctx, { c }) => {
            ctx.fillStyle = 'rgb(28,34,58)';
            ctx.strokeStyle = c('dim');
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.rect(70, 40, 220, 566);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(40, 606);
            ctx.lineTo(424, 606);
            ctx.stroke();
          });
          const pane = (h, c) => s.rect(190, Y(h) - 32, 78, 64, { c, w: 4, fill: 0.35 });
          const w15 = pane(15, MC);
          const w20 = pane(20, 'dim');
          const w25 = pane(25, 'dim');
          const tag = (h, c) => s.label(`$${h}$ 米`, [128, Y(h)], { size: 40, c });
          s.at(0);
          s.group(wall, w20, w25).show(0.4);
          w15.pop(0.5);
          const t15 = tag(15, MC);
          t15.show(0.4, { delay: 0.3 });
          // 从屋里往窗外看：窗口上下各看得到 2.2 米
          const V = [640, 60, 540, 440];
          const view = s.custom((ctx, { c }) => {
            const [l, t, w, h] = V;
            ctx.save();
            ctx.beginPath();
            ctx.rect(l, t, w, h);
            ctx.clip();
            const g = ctx.createLinearGradient(0, t, 0, t + h);
            g.addColorStop(0, 'rgb(30,62,110)');
            g.addColorStop(1, 'rgb(70,112,150)');
            ctx.fillStyle = g;
            ctx.fillRect(l, t, w, h);
            const y = t + h / 2 - (H(T.v) - 15) * 100;
            ctx.fillStyle = c('orange');
            ctx.beginPath();
            ctx.arc(l + w * 0.68, y, 44, 0, 7);
            ctx.fill();
            ctx.restore();
            ctx.strokeStyle = 'rgb(196,170,130)';
            ctx.lineWidth = 16;
            ctx.strokeRect(l, t, w, h);
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.moveTo(l + w * 0.4, t);
            ctx.lineTo(l + w * 0.4, t + h);
            ctx.stroke();
          });
          view.show(0.6);
          s.at(1);
          s.person([352, 606], { h: 62, c: 'orange' }).show(0.4);
          s.at(1.4);
          const ball = s.dot(() => [400, Y(H(T.v)) - 14], { c: 'orange', r: 17 });
          ball.pop(0.4);
          const track = s.line([400, Y(0)], [400, Y(20) - 14], { c: 'dim', w: 3, dash: true });
          const sec = s.label(() => `第 **${T.v.toFixed(1)}** 秒`, () => [430, Y(H(T.v)) - 14], { dir: 'right', size: 38, c: 'orange', gap: 6 });
          s.at('up', 0.5);
          sec.show(0.3);
          track.show(0.4);
          // 旁白说到“第 1 秒”时，球正好经过窗口
          const t1 = s.marks.up + 3.5;
          const t3 = s.marks.down + 0.9;
          s.at(t1 - 1.5);
          T.to(1, 1.5, { ease: 'lin' });
          s.at(t1);
          T.to(3, t3 - t1, { ease: 'lin' });
          s.at(t3);
          T.to(4, 1.4, { ease: 'lin' });
          const pass = (x, a, b, n) => [s.arrow([x, a], [x, b], { c: 'orange', w: 9 }), s.label(`第 **${n}** 秒`, [x, 425], { size: 38, c: 'ink' })];
          s.at(t1 + 0.35);
          s.group(pass(940, 370, 130, 1)).show(0.4);
          s.at(t3 + 0.35);
          s.group(pass(1090, 130, 370, 3)).show(0.4);
          const c1 = s.label('看见 **1** 次', [910, 565], { size: 52, c: RC });
          s.at(t1);
          c1.pop(0.4);
          s.at(t3);
          c1.hide(0.15);
          s.label('看见 **2** 次', [910, 565], { size: 52, c: RC }).pop(0.4, { delay: 0.15 });
          s.at('q', 0.2);
          w20.color(RC, 0.3);
          w20.pulse(0.8, { by: 1.3 });
          tag(20, RC).show(0.4);
          s.at('q25', -0.1);
          w25.color('violet', 0.3);
          w25.pulse(0.8, { by: 1.3 });
          tag(25, 'violet').show(0.4);
        },
        ask: { q: '第 $x$ 秒，球高 $-5x^2+20x$ 米。站在 $20$ 米的窗口，会看见它几次？', options: ['两次', '一次', '一次也看不见'], answer: 1, why: '20 米正好是它的最高点，只到一次。25 米它就飞不到了。把高度画成图，一眼就能看出来。' },
      },
      {
        title: '水平线往上挪',
        say: '球是直上直下的。[plot]把每一刻的高度按时间排开，就成了抛物线。[line]窗户的高度是一条水平线，[two]跟抛物线碰两次：第 1 秒，第 3 秒。[rise]窗户往上挪，两个交点越靠越近；[one]到 20 米，合成一个；[none]再往上，一个也没有。[eq]碰几次，方程就有几个解。',
        draw(s) {
          const m = s.num(15, { min: 0, max: 26, step: 1, label: '窗户高度', fmt: (v) => `${Math.round(v)} 米` });
          const M = () => (Math.abs(m.v - 20) < 0.12 ? 20 : m.v);
          const g = sky(s, [270, 36, 610, 552]);
          const PY = (h) => g.P([0, h])[1];
          s.at(0);
          g.all.show(0.4);
          const T = s.num(0);
          const track = s.line([110, PY(0)], [110, PY(20)], { c: 'dim', w: 3, dash: true });
          const ball = s.dot(() => [110, PY(H(T.v))], { c: 'orange', r: 17 });
          const ground = s.line([50, PY(0)], [170, PY(0)], { c: 'dim', w: 5 });
          s.group(track, ground, ball).show(0.4);
          s.at('plot', 0.1);
          const cv = g.param((t) => [t, H(t)], [0, () => Math.max(0.001, T.v)], { c: LC, w: 7 });
          const pen = g.dot(() => [T.v, H(T.v)], { c: 'orange', r: 13 });
          const tie = s.line(() => [128, PY(H(T.v))], () => g.P([T.v, H(T.v)]), { c: 'orange', w: 3, dash: true });
          s.group(cv, pen, tie).show(0.3);
          T.to(4, Math.max(2.4, s.span('plot', 'line') - 0.7), { ease: 'lin' });
          s.at('line', -0.2);
          s.group(pen, tie).hide(0.3);
          const ln = g.line(() => [0, m.v], () => [4.4, m.v], { c: MC, w: 6 });
          const win = s.rect(72, () => PY(m.v) - 26, 76, 52, { c: MC, w: 5, fill: 0.25 });
          win.pop(0.4);
          ln.draw(0.8, { delay: 0.3 });
          const X = 1082;
          const eq = s.tex(() => `-5x^2+20x=\\pink{${Math.round(M())}}`, [X, 130], { size: 46 });
          eq.show(0.4, { delay: 0.8 });
          const d = () => Math.sqrt(Math.max(0, 4 - M() / 5));
          const has = () => M() <= 20;
          const A = g.dot(() => (has() ? [2 - d(), M()] : FAR), { c: RC, r: 16 });
          const B = g.dot(() => (has() ? [2 + d(), M()] : FAR), { c: RC, r: 16 });
          const dropA = g.line(() => (has() ? [2 - d(), M()] : FAR), () => (has() ? [2 - d(), 0] : FAR), { c: RC, w: 4, dash: true });
          const dropB = g.line(() => (has() ? [2 + d(), M()] : FAR), () => (has() ? [2 + d(), 0] : FAR), { c: RC, w: 4, dash: true });
          s.at('two', 0);
          A.pop(0.4);
          B.pop(0.4, { delay: 0.4 });
          s.at('two', 1.2);
          s.group(dropA, dropB).draw(0.5, { gap: 0.7 });
          const root = s.tex(() => {
            const h = Math.round(M());
            if (h > 20) return '\\text{没有解}';
            if (h === 20) return '\\gold{x=2}';
            const e = Math.sqrt(4 - h / 5);
            const [a, b] = [r1(2 - e), r1(2 + e)];
            const ex = Math.abs(H(a) - h) < 1e-6;
            return `\\gold{x${ex ? '=' : '\\approx'}${a}}\\text{ 或 }\\gold{${b}}`;
          }, [X, 220], { size: 50 });
          root.show(0.4);
          const cnt = s.label(() => ['**没有**交点', '**一个**交点', '**两个**交点'][Math.sign(20 - Math.round(M())) + 1], [X, 340], { size: 56, c: RC });
          cnt.show(0.4, { delay: 0.6 });
          s.at('rise', 0);
          m.to(20, Math.max(2, s.span('rise', 'one') + 0.4), { ease: 'lin' });
          s.at('one', 0.9);
          A.pulse(0.7, { by: 1.6 });
          s.at('none', -0.1);
          m.to(25, 1.6);
          s.at('eq', 0.1);
          m.to(15, 1.6);
          s.group(eq, cnt).pulse(0.8, { by: 1.12, gap: 0.9, delay: 1.6 });
        },
      },
      {
        title: '判别式量的是距离',
        say: '反过来，线不动，动抛物线。[axis]拿横轴当那条线，[root]交点的 x，就是方程等于 0 时的解。[gap]两个交点隔多远？正好是根号下的判别式。[up]抛物线往上抬，判别式从 16 往下掉，[zero]掉到 0，两个点合一；[neg]再抬就成了负数，根号开不出来，图上也碰不着了。',
        draw(s) {
          const k = s.num(-3, { min: -5, max: 4, step: 1, label: '常数项 $c$', fmt: (v) => neg(Math.round(v)) });
          const C = () => (Math.abs(k.v - 1) < 0.03 ? 1 : k.v);
          const g = s.plane({ x: [-3, 5], y: [-6.5, 7.5], box: [40, 18, 770, 604], ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          nums(g, [-2, -1, 1, 2, 3, 4], [-6, -4, -2, 2, 4, 6]).show(0.4);
          const cv = g.curve((x) => x * x - 2 * x + k.v, [-3, 5], { c: LC, w: 7 });
          s.at(0.2);
          cv.draw(1);
          const X = 1045;
          const tail = () => { const v = Math.round(k.v); return v === 0 ? '' : v > 0 ? `+${v}` : `${v}`; };
          const fm = s.tex(() => `x^2-2x${tail()}=0`, [X, 100], { size: 58 });
          s.at('axis', -0.1);
          const ax = g.line([-3, 0], [5, 0], { c: MC, w: 7 });
          ax.draw(0.8);
          fm.show(0.4, { delay: 0.6 });
          const D = () => 4 - 4 * Math.round(C());
          const d = () => Math.sqrt(Math.max(0, 1 - C()));
          const has = () => C() <= 1;
          const A = g.dot(() => (has() ? [1 - d(), 0] : FAR), { c: RC, r: 16 });
          const B = g.dot(() => (has() ? [1 + d(), 0] : FAR), { c: RC, r: 16 });
          s.at('root', 0);
          A.pop(0.4);
          B.pop(0.4, { delay: 0.4 });
          const root = s.tex(() => {
            if (D() < 0) return '\\text{没有解}';
            if (D() === 0) return '\\gold{x=1}';
            const e = Math.sqrt(D()) / 2;
            const [a, b] = [r1(1 - e), r1(1 + e)];
            const ex = e === Math.round(e);
            return `\\gold{x${ex ? '=' : '\\approx'}${a}}\\text{ 或 }\\gold{${b}}`;
          }, [X, 195], { size: 52 });
          root.show(0.4, { delay: 1 });
          s.at('gap', 0);
          const bar = g.line(() => (has() ? [1 - d(), 0] : FAR), () => (has() ? [1 + d(), 0] : FAR), { c: RC, w: 14 });
          bar.draw(0.8);
          const dl = s.tex(() => `\\Delta=${D()}`, [X, 330], { size: 66, c: IN });
          const gl = s.tex(() => (D() >= 0
            ? `\\text{相隔 }\\sqrt{\\green{${D()}}}${Math.sqrt(D()) % 1 ? '\\approx' : '='}\\gold{${r2(Math.sqrt(D()))}}`
            : `\\sqrt{\\green{${D()}}}\\ \\text{开不出}`), [X, 430], { size: 54 });
          dl.show(0.4, { delay: 1 });
          gl.show(0.4, { delay: 2 });
          s.label('（前面 $a=1$ 时）', [X, 500], { size: 34, c: 'dim' }).show(0.4, { delay: 2.2 });
          s.at('up', 0);
          k.to(1, Math.max(2, s.span('up', 'zero') + 0.5), { ease: 'lin' });
          s.at('zero', 0.8);
          A.pulse(0.8, { by: 1.6 });
          s.at('neg', -0.1);
          k.to(3, 1.6);
          s.wait(2);
          gl.pulse(0.8, { by: 1.12 });
          s.wait(1.2);
          k.to(4, 0.9);
        },
      },
      {
        title: '把横轴当成水面',
        say: '不等式呢？把横轴当成水面。[below]{$x^2-2x-3<0$|x 平方减 2 x 减 3 小于 0}，找的就是泡在水里的那一段。[proj]对到水面上，是从负 1 到 3。[above]要是大于 0，就找露出水面的两头：x 小于负 1，或者大于 3。',
        draw(s) {
          const x = s.num(0, { min: -2.4, max: 4.4, step: 0.1, label: '$x$', fmt: (v) => neg(r1(v)) });
          const f = (t) => t * t - 2 * t - 3;
          const g = s.plane({ x: [-3, 5], y: [-6, 8], box: [40, 18, 770, 604], ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.3);
          const W = water(g);
          W.draw(1.2);
          nums(g, [-2, -1, 1, 2, 3, 4], [-4, -2, 2, 4, 6]).show(0.3);
          const cv = g.curve(f, [-3, 5], { c: LC, w: 7 });
          s.at(0.4);
          cv.draw(0.9);
          const X = 1045;
          const pt = g.dot(() => [x.v, f(x.v)], { c: 'ink', r: 14 });
          pt.show(0.3, { delay: 0.8 });
          const val = s.tex(() => `x=${r1(x.v)},\\ y=${r2(f(r1(x.v)))}`, [X, 480], { size: 44 });
          const st = s.label(() => { const y = r2(f(r1(x.v))); return y < 0 ? '在水里：小于 $0$' : y > 0 ? '在水上：大于 $0$' : '正好在水面：等于 $0$'; }, [X, 560], { size: 42, c: 'blue' });
          s.at(1.5).group(val, st).show(0.4);
          s.at('below', -0.1);
          s.tex('x^2-2x-3<0', [X, 90], { size: 56 }).show(0.4);
          x.to(-0.8, 0.8);
          x.to(2.8, 2.6, { delay: 1 });
          const low = g.curve(f, [-1, 3], { c: IN, w: 13 });
          s.at('below', 1);
          low.draw(2.6);
          s.at('proj', 0);
          const bm = beams(g, f, -1, 3, IN);
          bm.draw(0.8);
          const seg = g.line([-1, 0], [3, 0], { c: IN, w: 13 });
          seg.draw(0.8, { delay: 0.6 });
          const hs = s.group(g.dot([-1, 0], { c: IN, r: 12, hollow: true }), g.dot([3, 0], { c: IN, r: 12, hollow: true }));
          hs.show(0.3, { delay: 0.7 });
          s.tex('-1<x<3', [X, 180], { size: 64, c: IN }).show(0.4, { delay: 0.9 });
          s.at('above', -0.1);
          s.group(bm, low).hide(0.3);
          seg.dim(0.25);
          s.tex('x^2-2x-3>0', [X, 290], { size: 56 }).show(0.4);
          x.to(4.4, 1.2);
          x.to(-2.4, 2.4, { delay: 2.2 });
          s.at('above', 0.6);
          const R = [g.curve(f, [3, 4.32], { c: RC, w: 13 }), g.line([3, 0], [5, 0], { c: RC, w: 13 })];
          const La = g.line([-1, 0], [-3, 0], { c: RC, w: 13 });
          const Lc = g.param((t) => [-1 - t, f(-1 - t)], [0, 1.32], { c: RC, w: 13 });
          s.group(R).draw(0.9);
          s.at('above', 2.8);
          s.group(Lc, La).draw(0.9);
          s.tex('x<-1\\text{ 或 }x>3', [X, 380], { size: 52, c: RC }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '口诀靠得住吗',
        say: '于是有人背了口诀：[k1]大于 0 取两边，[k2]小于 0 取中间。[q]那这一个呢？{$-x^2+x+6\\ge0$|负 x 平方加 x 加 6，大于等于 0}，[ends]它等于 0 的时候，x 是负 2 和 3。也取两边吗？',
        draw(s) {
          const f = (t) => t * t - 2 * t - 3;
          const g = s.plane({ x: [-3.2, 5.2], y: [-5, 7], box: [90, 40, 440, 380], ticks: false, grid: false });
          s.at(0);
          g.show(0.4);
          const cv = g.curve(f, [-3.2, 5.2], { c: LC, w: 7 });
          cv.draw(0.8);
          s.at('k1', 0);
          const hi1 = g.param((t) => [-1 - t, f(-1 - t)], [0, 1.27], { c: RC, w: 13 });
          const hi2 = g.param((t) => [3 + t, f(3 + t)], [0, 1.27], { c: RC, w: 13 });
          s.group(hi1, hi2).draw(0.7);
          s.label('大于 $0$，取**两边**', [900, 130], { size: 56, c: RC }).show(0.4);
          s.at('k2', 0);
          g.curve(f, [-1, 3], { c: IN, w: 13 }).draw(0.7);
          s.label('小于 $0$，取**中间**', [900, 220], { size: 56, c: IN }).show(0.4);
          s.at('q', 0.2);
          s.tex('\\pink{-}x^2+x+6\\ge0', [900, 360], { size: 76 }).write(1);
          s.at('ends', -0.1);
          const n = s.plane({ x: [-6, 7], y: [-1, 1], box: [110, 440, 1060, 150], ticks: false, grid: false, axes: false });
          const ax = n.line([-6, 0], [7, 0], { c: 'dim', w: 5 });
          ax.draw(0.6);
          const ds = [-2, 3].map((v) => s.group(n.dot([v, 0], { c: 'ink', r: 13 }), n.label(neg(v), [v, 0], { dir: 'down', size: 44, gap: 20 })));
          ds[0].pop(0.4, { delay: 1.2 });
          ds[1].pop(0.4, { delay: 1.8 });
          s.at('ends', 3);
          const out = s.group(n.line([-2, 0], [-5.8, 0], { c: RC, w: 13 }), n.line([3, 0], [6.8, 0], { c: RC, w: 13 }));
          out.draw(0.6);
          s.group(n.label('?', [-4, 0], { dir: 'up', size: 60, c: RC, weight: 700, gap: 10 }), n.label('?', [5, 0], { dir: 'up', size: 60, c: RC, weight: 700, gap: 10 })).show(0.4);
          s.at('ends', 4.2);
          n.line([-2, 0], [3, 0], { c: IN, w: 13 }).draw(0.6);
          n.label('?', [0.5, 0], { dir: 'up', size: 60, c: IN, weight: 700, gap: 10 }).show(0.4);
        },
        ask: { q: '$-x^2+x+6\\ge0$ 的解是哪一段？', options: ['两边：$x\\le-2$ 或 $x\\ge3$', '中间：$-2\\le x\\le3$'], answer: 1, why: '拿 0 试一下：$-0+0+6=6$，确实大于 0，而 0 在中间。口诀为什么不灵了？看图。' },
      },
      {
        title: '先画图，再回答',
        say: '画出来就清楚了。[flip]前面是负号，抛物线倒扣过来，[isl]露出水面的是中间，像一座小岛，从负 2 到 3。[end2]两头正好在水面上，有等号，也算进去。[back]窗外那个球也一样。[ball]它高过 15 米的时候，就是中间这一段：第 1 秒到第 3 秒。[last]别背口诀，先画图，看谁在上面。',
        draw(s) {
          const X = 1045;
          const k = s.num(1);
          const f = (t) => k.v * (t * t - t - 6);
          const up = (t) => 6 + t - t * t;
          const g = s.plane({ x: [-4, 5], y: [-7.5, 7.5], box: [40, 18, 770, 604], ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          const nn = nums(g, [-3, -2, -1, 1, 2, 3, 4], [-6, -4, -2, 2, 4, 6]);
          const W = water(g);
          s.group(g.axes, W, nn).show(0.4);
          const cv = g.curve(f, [-4, 5], { c: LC, w: 7 });
          s.at(0.2);
          cv.draw(0.8);
          s.at('flip', 0);
          k.to(-1, 1.7);
          const e1 = s.tex('\\pink{-}x^2+x+6\\ge0', [X, 130], { size: 54 });
          e1.show(0.4);
          s.at('isl', 0);
          const land = g.area(up, [-2, 3], { c: IN, fill: 0.35 });
          land.show(0.6);
          const hill = g.curve(up, [-2, 3], { c: IN, w: 13 });
          hill.draw(0.9);
          const seg = g.line([-2, 0], [3, 0], { c: IN, w: 13 });
          seg.draw(0.8, { delay: 1.2 });
          const e2 = s.tex('-2\\p{l}{\\le}x\\p{r}{\\le}3', [X, 240], { size: 66, c: IN });
          e2.show(0.4, { delay: 1.8 });
          s.at('end2', 0.2);
          const ds = s.group(g.dot([-2, 0], { c: RC, r: 16 }), g.dot([3, 0], { c: RC, r: 16 }));
          ds.pop(0.4, { gap: 0.4 });
          s.at('end2', 1.4);
          e2.part('l').pulse(0.7, { by: 1.4 });
          e2.part('r').pulse(0.7, { by: 1.4, delay: 0.3 });
          s.at('back', -0.4);
          s.group(g.axes, W, nn, cv, land, hill, seg, ds, e1, e2).hide(0.3);
          const h = sky(s, [100, 36, 700, 552]);
          s.at('back', 0);
          h.all.show(0.4);
          h.curve(H, [0, 4], { c: LC, w: 7 }).draw(0.9);
          const ln = h.line([0, 15], [4.4, 15], { c: MC, w: 6 });
          ln.draw(0.7, { delay: 0.6 });
          const T = s.num(0);
          s.at('ball', 0);
          const b = h.dot(() => [T.v, H(T.v)], { c: 'orange', r: 18 });
          b.show(0.3);
          T.to(4, 4.4, { ease: 'lin' });
          s.tex('-5x^2+20x>\\pink{15}', [X, 130], { size: 50 }).show(0.4);
          const cap = h.param((t) => [t, H(t)], [1, () => Math.max(1.001, Math.min(3, T.v))], { c: IN, w: 13 });
          cap.show(0.1, { delay: 1.1 });
          s.at('ball', 3.5);
          const bm = beams(h, H, 1, 3, IN);
          bm.draw(0.8);
          h.line([1, 0], [3, 0], { c: IN, w: 13 }).draw(0.6, { delay: 0.6 });
          s.tex('1<x<3', [X, 240], { size: 66, c: IN }).show(0.4, { delay: 0.8 });
          s.at('last', 0.3);
          ln.pulse(0.9, { by: 1.6 });
          cap.pulse(0.9, { by: 1.5, delay: 1.2 });
        },
      },
    ],
  };
};
