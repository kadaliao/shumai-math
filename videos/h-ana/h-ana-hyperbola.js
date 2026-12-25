// 双曲线
// 核心画面：两台录音机听见同一声鸟叫，前后差 0.6 秒；两圈一起长大，碰头的地方画出一支双曲线，鸟就藏在线上
export default ({ TAU, range, clamp, rnd }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  // 1 格是 34 米，声音走 1 格要 0.1 秒
  const F1 = [-5, 0];
  const F2 = [5, 0];
  const F3 = [-1, -3.3];
  const BIRD = [4.5, 4 * Math.sqrt(1.25)];
  const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const VIEW = { x: [-9.6, 9.6], y: [-4.15, 5.57], box: [20, 5, 1240, 628], axes: false };
  const R0 = rnd(11);
  const TREES = range(34).map(() => [-9.4 + 18.8 * R0(), -3.6 + 9 * R0(), 0.7 + 0.6 * R0()]);

  const forest = (g) => g.custom((ctx, { P, c }) => {
    for (const [x, y, k] of TREES) {
      const [u, v] = P([x, y]);
      ctx.fillStyle = c('green', 0.1);
      for (const j of [0, 1]) {
        ctx.beginPath();
        ctx.moveTo(u, v - (34 + j * 16) * k);
        ctx.lineTo(u - 17 * k, v - j * 16 * k);
        ctx.lineTo(u + 17 * k, v - j * 16 * k);
        ctx.closePath();
        ctx.fill();
      }
    }
  });
  /** 录音机：一个小盒子，两个转盘 */
  const rec = (g, p, col, k = 1) => g.custom((ctx, { P, c, t }) => {
    const [x, y] = P(typeof p === 'function' ? p() : p);
    const [w, h] = [66 * k, 42 * k];
    ctx.fillStyle = 'rgb(14,18,40)';
    ctx.strokeStyle = c(col);
    ctx.lineWidth = 5 * k;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, 9 * k);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 3.5 * k;
    for (const s of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(x + s * 15 * k, y, 9 * k, t * 2, t * 2 + 4.6);
      ctx.stroke();
    }
  });
  const bird = (g, p) => g.custom((ctx, { P, c }) => {
    const [x, y] = P(typeof p === 'function' ? p() : p);
    ctx.fillStyle = c('ink');
    ctx.beginPath();
    ctx.ellipse(x, y, 20, 13, -0.35, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + 15, y - 14, 10, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 12, y + 1);
    ctx.lineTo(x - 38, y + 16);
    ctx.lineTo(x - 10, y + 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c('gold');
    ctx.beginPath();
    ctx.moveTo(x + 23, y - 19);
    ctx.lineTo(x + 36, y - 13);
    ctx.lineTo(x + 23, y - 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgb(8,10,28)';
    ctx.beginPath();
    ctx.arc(x + 17, y - 16, 2.6, 0, 7);
    ctx.fill();
  });
  /** 到 A 比到 B 远 diff 的点：以 A、B 为焦点、靠近 B 的那一支 */
  const branch = (A, B, diff, L = 22) => {
    const c = len(A, B) / 2;
    const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const u = [(B[0] - A[0]) / (2 * c), (B[1] - A[1]) / (2 * c)];
    const a = clamp(diff / 2, -c, c);
    const b = Math.sqrt(Math.max(0, c * c - a * a));
    const T = Math.min(Math.acosh(Math.max(1, L / Math.max(1e-6, Math.abs(a)))), Math.asinh(L / Math.max(1e-6, b)));
    return (q) => {
      const t = (q * 2 - 1) * T;
      const [h, v] = [a * Math.cosh(t), b * Math.sinh(t)];
      return [m[0] + u[0] * h - u[1] * v, m[1] + u[1] * h + u[0] * v];
    };
  };

  return {
    scenes: [
      {
        title: '一声鸟叫',
        say: '夜里的林子，放着两台录音机，相距 340 米。[cry]一只鸟叫了一声，声音一圈圈散开。[hear1]右边这台先录到，[hear2]0.6 秒以后，左边那台才录到。[q]要是没看见鸟，只凭这 0.6 秒，能知道它藏在哪儿吗？',
        draw(s) {
          const g = s.plane(VIEW);
          const D = s.num(0);
          s.at(0.1);
          forest(g).show(0.6);
          const r1 = rec(g, F1, 'orange');
          const r2 = rec(g, F2, 'blue');
          s.group(r1, r2).pop(0.5, { gap: 0.3, delay: 0.3 });
          s.at(2.6);
          const base = g.line([-4.1, 0], [4.1, 0], { c: 'dim', w: 3, dash: true, label: '340 米', dir: 'down', lab: { size: 38 } });
          base.draw(0.8);
          s.at('cry');
          const b = bird(g, BIRD);
          b.pop();
          const waves = g.custom((ctx, { P, c }) => {
            const [x, y] = P(BIRD);
            const u = P([BIRD[0] + 1, BIRD[1]])[0] - x;
            for (let i = 0; i < 4; i++) {
              const r = D.v - i * 0.5;
              if (r <= 0) continue;
              ctx.strokeStyle = c('green', [1, 0.5, 0.28, 0.14][i]);
              ctx.lineWidth = i ? 3 : 5;
              ctx.beginPath();
              ctx.arc(x, y, r * u, 0, 7);
              ctx.stroke();
            }
          });
          waves.show(0.1);
          s.at('cry', 0.6);
          const hold = Math.max(1.4, s.span('cry', 'hear1') - 0.6);
          D.to(4.5, hold, { ease: 'lin' });
          s.at('hear1', 0.02);
          const f2 = g.circle(F2, 1, { c: 'blue', w: 6 });
          f2.show(0.2);
          f2.pulse(0.8, { by: 2 });
          s.tex(() => `${clamp((D.v - 4.5) / 10, 0, 0.6).toFixed(1)}\\ \\text{秒}`, [330, 110], { size: 76, c: 'gold' }).show(0.3);
          D.to(10.5, Math.max(1.2, s.span('hear1', 'hear2') - 0.1), { ease: 'lin' });
          s.at('hear2');
          const f1 = g.circle(F1, 1, { c: 'orange', w: 6 });
          f1.show(0.2);
          f1.pulse(0.8, { by: 2 });
          D.to(24, 3, { ease: 'lin', delay: 0.05 });
          s.at('q', -0.3);
          s.group(b, waves, f1, f2).hide(0.6);
          const q = [[700, 90], [850, 190], [980, 80], [1130, 170], [1000, 290]].map((p) => s.label('?', p, { size: 60, c: 'dim' }));
          s.group(q).pop(0.4, { gap: 0.4, delay: 0.8 });
        },
        ask: { q: '只知道两台前后差 0.6 秒，能定出鸟的位置吗？', options: ['能，正好定出一个点', '不能，一点线索也没有', '定不出一个点，但它一定在某条线上'], answer: 2, why: '一个时间差只给出一个条件，满足它的点有无数个，可它们会乖乖排成一条线。' },
      },
      {
        title: '两圈碰头',
        say: '声音每秒跑 340 米，0.6 秒就是 204 米。[diff]所以鸟到左边，比到右边远 204 米。[ring]拿右边当圆心，画一圈；[ring2]拿左边当圆心，画一圈大 204 米的，[meet]两圈一碰头，就是一个可能的位置。[grow]两圈一起长大，碰头的地方一路往外跑，[curve]跑出来的弯线，就是双曲线的一支。鸟，一定藏在这条线上。',
        draw(s) {
          const g = s.plane(VIEW);
          const r = s.num(3, { min: 2, max: 5, step: 0.25, label: '鸟到右边的距离', fmt: (v) => `${num(34 * v, 0)} 米` });
          const far = s.num(3);
          const X = () => (3 * (r.v + 3)) / 5;
          const Y = () => 4 * Math.sqrt(Math.max(0, (X() / 3) ** 2 - 1));
          const M = () => [X(), Y()];
          s.at(0);
          forest(g).show(0.2);
          s.group(rec(g, F1, 'orange'), rec(g, F2, 'blue')).show(0.2);
          s.at(0.5);
          const e = s.tex('340\\times0.6=\\gold{204}\\ \\text{米}', [330, 90], { size: 52 });
          e.write(1.6);
          s.at('diff', 0.4);
          e.pulse(0.7, { by: 1.12 });
          s.at('ring');
          const c2 = g.circle(F2, r, { c: 'blue', w: 5 });
          c2.draw(0.9);
          s.at('ring2', 0.2);
          const c1 = g.circle(F1, () => r.v + 6, { c: 'orange', w: 5 });
          c1.draw(1.4);
          s.at('meet');
          const l1 = g.line(F1, M, { c: 'orange', w: 5, label: () => `${num(34 * r.v + 204, 0)}`, dir: 'up', lab: { size: 38, bg: true } });
          const l2 = g.line(F2, M, { c: 'blue', w: 5 });
          const t2 = g.label(() => `${num(34 * r.v, 0)}`, () => [(X() + 5) / 2 + (0.95 * Y()) / r.v, Y() / 2 + (0.7 * (5 - X())) / r.v], { size: 38, c: 'blue', bg: true });
          t2.show(0.4, { delay: 1.2 });
          const two = g.custom((ctx, { P, c }) => {
            for (const k of [1, -1]) {
              const [x, y] = P([X(), k * Y()]);
              for (const [q, al] of [[24, 0.3], [11, 1]]) {
                ctx.fillStyle = c('gold', al);
                ctx.beginPath();
                ctx.arc(x, y, q, 0, 7);
                ctx.fill();
              }
            }
          });
          two.pop(0.4);
          s.group(l1, l2).draw(0.6, { delay: 0.5, gap: 0.3 });
          s.at('grow', -0.1);
          const T = (v) => Math.acosh(Math.max(1, (v + 3) / 5));
          r.to(2, 0.9);
          r.to(5, Math.max(2.6, s.span('grow', 'curve') + 0.4), { delay: 1 });
          far.to(2, 0.01);
          far.to(5, Math.max(2.6, s.span('grow', 'curve') + 0.4), { delay: 1 });
          s.at('grow', 1);
          const cv = g.param((t) => [3 * Math.cosh(t), 4 * Math.sinh(t)], [() => -T(far.v), () => T(far.v)], { c: 'gold', w: 8, n: 120 });
          cv.show(0.1);
          s.at('curve', 0.6);
          far.to(12, 1);
          s.group(c1, c2).dim(0.3, 0.6);
          cv.pulse(0.9, { by: 1.6, delay: 0.7 });
          r.to(4.5, 1.8, { delay: 1.7 });
          s.at('curve', 3.2);
          bird(g, () => [X() + 0.05, Y() + 0.3]).pop();
        },
      },
      {
        title: '时间差说了算',
        say: '时间差换一个，曲线也跟着换。[zero]两边同时录到，鸟就在正中间这条直线上。[big]差得越多，弯得越紧。[one]差到 1 秒，声音正好走完两台的间距，弯线并成一条射线，再多就不可能了。[left]要是左边先录到，曲线就换到左边。[abs]课本的定义带着绝对值，谁减谁都行，所以是两支。[pit]题目要是没写绝对值，那就只有一支，别多画。',
        draw(s) {
          const g = s.plane(VIEW);
          const d = s.num(0.6, { min: -1, max: 1, step: 0.05, label: '左边晚几秒', fmt: (v) => `${num(v, 2)} 秒` });
          s.at(0);
          forest(g).show(0.2);
          s.group(rec(g, F1, 'orange'), rec(g, F2, 'blue')).show(0.2);
          const other = g.param((q) => branch(F1, F2, -10 * d.v)(q), [0, 1], { c: 'gold', w: 6, dash: true, a: 0.7, n: 200 });
          const main = g.param((q) => branch(F1, F2, 10 * d.v)(q), [0, 1], { c: 'gold', w: 8, n: 200 });
          main.show(0.3);
          s.at(0.2);
          s.tex(() => `${num(d.v, 2)}\\ \\text{秒}`, [165, 80], { size: 56, c: 'gold' }).show();
          const st = s.label(() => (Math.abs(d.v) < 0.02 ? '同时录到' : `${d.v > 0 ? '右边' : '左边'}先录到`), [165, 150], { size: 38, c: 'ink' });
          st.show();
          d.to(0.35, 1.6, { delay: 0.5 });
          s.at('zero', -0.3);
          d.to(0, 1.1);
          const m = s.num(3.6);
          const M = () => [0, m.v];
          const eq = [g.line(F1, M, { c: 'orange', w: 5 }), g.line(F2, M, { c: 'blue', w: 5 }), g.dot(M, { c: 'ink', r: 11 })];
          s.at('zero', 0.9);
          s.group(eq).show(0.4);
          m.to(-2.4, Math.max(1.6, s.span('zero', 'big') - 1.3), { ease: 'io' });
          s.at('big', -0.4).group(eq).hide(0.3);
          s.at('big', -0.1);
          d.to(0.85, 1.8);
          s.at('one', 0.2);
          d.to(1, 1.8);
          main.pulse(0.8, { by: 1.5, delay: 2.2 });
          s.at('left', -0.3);
          d.to(-0.6, 2.2);
          s.at('abs', -0.1);
          d.to(0.6, 1.3);
          // 公式放在两支中间；拖到中垂线附近时让到右边
          const at = (y) => () => [Math.abs(d.v) < 0.3 ? 990 : 640, y];
          s.tex('\\big|\\,\\orange{PF_1}-\\blue{PF_2}\\,\\big|=2a', at(518), { size: 45 }).write(1.2, { delay: 1.4 });
          other.draw(1, { delay: 1.6 });
          s.at('pit', 0.2);
          s.tex('\\orange{PF_1}-\\blue{PF_2}=2a', at(590), { size: 42, c: 'red' }).show(0.5, { delay: 0.6 });
          other.hide(0.7, { delay: 1.6 });
          main.pulse(0.8, { by: 1.5, delay: 2.2 });
        },
      },
      {
        title: '永远贴不上的直线',
        say: '给它配上方程。[v]顶点离中心 3 格，这是 a；[f]焦点离中心 5 格，这是 c。[box]从顶点往上取一段 b，让框的半条对角线正好是 c，勾股一算，b 是 4。[eq]方程里，加号换成了减号，[big]而且这回 c 最大，和椭圆相反。[asym]把对角线拉长，曲线越走离它越近，却永远碰不上，这叫渐近线。[zoom]镜头拉远，整条双曲线，看着就是两条交叉的直线。',
        draw(s) {
          const g = s.plane({ x: [-7.6, 7.6], y: [-6.3, 6.3], box: [10, 5, 762, 632], axes: false });
          const z = s.num(1, { min: 1, max: 15, step: 0.5, label: '镜头拉远', fmt: (v) => `${num(v)} 倍` });
          const S = (p) => () => [p[0] / z.v, p[1] / z.v];
          s.at(0);
          s.group(g.line([-7.6, 0], [7.6, 0], { c: 'dim', w: 2, glow: 0 }), g.line([0, -6.3], [0, 6.3], { c: 'dim', w: 2, glow: 0 })).show(0.3);
          const half = (k) => g.param((t) => [(k * 3 * Math.cosh(t)) / z.v, (4 * Math.sinh(t)) / z.v], [() => -Math.asinh((6.3 * z.v) / 4), () => Math.asinh((6.3 * z.v) / 4)], { c: 'gold', w: 7, n: 240 });
          s.group(half(1), half(-1)).show(0.3);
          const k = () => Math.max(0.35, 1 / Math.sqrt(z.v));
          g.custom((ctx, { P, c }) => {
            for (const [p, col] of [[F1, 'orange'], [F2, 'blue']]) {
              const [x, y] = P(S(p)());
              ctx.fillStyle = c(col);
              ctx.beginPath();
              ctx.arc(x, y, 13 * k(), 0, 7);
              ctx.fill();
            }
          }).show(0.3);
          const X = 1010;
          s.at('v', -0.2);
          const la = g.line([0, 0], S([3, 0]), { c: 'violet', w: 9 });
          la.draw(0.6);
          const ta = g.label('$a=3$', [1.5, -0.65], { size: 42, c: 'violet' });
          ta.show(0.4, { delay: 0.4 });
          s.at('f');
          const lc = g.line([0, 0], S([5, 0]), { c: 'green', w: 9 });
          lc.draw(0.7);
          la.dim(0.5, 0.3);
          const tc = g.label('$c=5$', [4.6, -0.65], { size: 42, c: 'green' });
          tc.show(0.4, { delay: 0.5 });
          s.at('box', -0.1);
          const lb = g.line(S([3, 0]), S([3, 4]), { c: 'pink', w: 9 });
          lb.draw(0.8);
          // c 从横着的位置竖起来，正好够到框角
          const w = s.num(0);
          g.line([0, 0], () => S([5 * Math.cos(w.v), 5 * Math.sin(w.v)])(), { c: 'green', w: 7 }).show(0.1, { delay: 0.8 });
          w.to(Math.atan2(4, 3), 1.5, { delay: 1.1 });
          const box = g.poly(() => [[3, 4], [-3, 4], [-3, -4], [3, -4]].map((p) => S(p)()), { c: 'ink', w: 3, a: 0.6 });
          box.draw(1.2, { delay: 2.3 });
          const tb = g.label('$b=4$', [3.15, 1.9], { size: 42, c: 'pink', dir: 'right', gap: 8, bg: true });
          tb.show(0.4, { delay: 3 });
          s.at('eq');
          s.tex('\\frac{x^2}{\\violet{9}}-\\frac{y^2}{\\pink{16}}=1', [X, 130], { size: 64 }).write(1.3);
          s.at('big');
          s.tex('\\green{c}^2=\\violet{a}^2+\\pink{b}^2', [X, 265], { size: 54 }).show(0.5, { delay: 0.4 });
          s.at('asym', 0.2);
          const as = [1, -1].map((q) => g.line([-4.725, -6.3 * q], [4.725, 6.3 * q], { c: 'blue', w: 4, dash: true }));
          s.group(as).draw(1.3);
          s.tex('y=\\pm\\frac{\\pink{4}}{\\violet{3}}x', [X, 385], { size: 56, c: 'blue' }).show(0.5, { delay: 1.4 });
          s.at('asym', 3);
          const gap = () => {
            const y = 6 * z.v;
            return 3 * Math.sqrt(1 + (y * y) / 16) - (3 * y) / 4;
          };
          s.label('画面边上，还差', [X - 10, 490], { size: 36, c: 'dim' }).show();
          s.tex(() => `${gap().toFixed(2)}\\ \\text{格}`, [X, 560], { size: 60, c: 'gold' }).show();
          z.to(1.25, 1.6);
          s.at('zoom', -0.1);
          s.group(ta, tb, tc).hide(0.4);
          z.to(15, 4, { ease: 'io' });
        },
      },
      {
        title: '再放一台',
        say: '可是鸟还没找到，一条线上有无数个点。[third]那就再放一台录音机。[c2]它和右边那台，也有一个时间差，又画出一支双曲线。[meet]两条线一交，鸟就在这儿！[move]鸟飞到哪儿，两条线就追到哪儿。[fin]到两点的距离，和不变，是椭圆；差不变，是双曲线。0.6 秒，藏着一条线；再听一耳朵，就抓住了一个点。',
        draw(s) {
          const g = s.plane(VIEW);
          const u = s.num(4.5, { min: 1, max: 7.4, step: 0.1, label: '鸟往右飞', fmt: (v) => num(v) });
          // 鸟沿一条弧线飞，u=4.5 时正好在开头那个位置
          const B = () => [u.v, BIRD[1] - 0.17 * (u.v - 4.5) ** 2];
          const d1 = () => len(B(), F1) - len(B(), F2);
          const d3 = () => len(B(), F3) - len(B(), F2);
          s.at(0);
          forest(g).show(0.2);
          s.group(rec(g, F1, 'orange'), rec(g, F2, 'blue')).show(0.2);
          const c1 = g.param((q) => branch(F1, F2, d1())(q), [0, 1], { c: 'gold', w: 7, n: 200 });
          c1.show(0.3);
          const run = s.num(0);
          s.at(0.6);
          const probe = g.custom((ctx, { P, c }) => {
            for (let i = 0; i < 5; i++) {
              const [x, y] = P(branch(F1, F2, 6)(0.5 + 0.27 * Math.sin(run.v + i * 1.25)));
              ctx.fillStyle = c('ink', 0.9);
              ctx.beginPath();
              ctx.arc(x, y, 9, 0, 7);
              ctx.fill();
            }
          });
          probe.show(0.4);
          run.to(5, 4, { ease: 'lin' });
          s.at('third');
          probe.hide(0.4);
          rec(g, F3, 'pink').pop();
          s.at('c2', -0.1);
          s.group(g.line(F3, F2, { c: 'pink', w: 3, dash: true, a: 0.7 })).draw(0.8);
          const c2 = g.param((q) => branch(F3, F2, d3())(q), [0, 1], { c: 'pink', w: 7, n: 200 });
          c2.draw(1.8, { delay: 0.8 });
          s.at('meet');
          const ring = g.circle(B, 0.75, { c: 'green', w: 6 });
          ring.pop();
          ring.pulse(0.8, { by: 1.8, delay: 0.4 });
          bird(g, B).pop(0.5, { delay: 0.2 });
          s.at('meet', 0.8);
          s.tex(() => `\\gold{${(d1() / 10).toFixed(2)}}\\ \\text{秒}\\quad\\pink{${(d3() / 10).toFixed(2)}}\\ \\text{秒}`, [300, 90], { size: 54 }).show();
          s.at('move', -0.1);
          u.to(7.4, 1.4);
          u.to(2, 2.2, { delay: 1.5 });
          s.at('fin');
          u.to(4.5, 1.6, { delay: 0.2 });
          s.tex('\\orange{PF_1}+\\blue{PF_2}', [250, 200], { size: 44 }).show(0.5, { delay: 1 });
          s.label('椭圆', [450, 200], { size: 40 }).show(0.4, { delay: 1.4 });
          s.tex('\\orange{PF_1}-\\blue{PF_2}', [250, 270], { size: 44 }).show(0.5, { delay: 2.6 });
          s.label('双曲线', [465, 270], { size: 40, c: 'gold' }).show(0.4, { delay: 3 });
          s.at('fin', 5);
          s.group(c1, c2).pulse(1, { by: 1.5, gap: 1.6 });
        },
      },
    ],
  };
};
