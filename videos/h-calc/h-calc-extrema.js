// 极值与最值
// 核心画面：正方形纸剪掉四个角折成盒子，再多剪一点，顶上多一层、四面墙各薄一层；底面和四面墙一样大的那一刻，装得最多
export default ({ PI, range, clamp }) => {
  const BOX = 'blue';
  const VOL = 'gold'; // 容积
  const GAIN = 'green'; // 多出来的一层
  const LOSS = 'pink'; // 削掉的一层
  const num = (v, d = 0) => String(+v.toFixed(d) || 0);
  const V = (x) => x * (60 - 2 * x) ** 2;

  /** 由 60 厘米见方的纸折成的盒子。x 剪掉的边长（厘米），fold 折起的角度；1 个单位是 10 厘米 */
  const box = (sp, x, fold = () => PI / 2, o = {}) => sp.solid(() => {
    const b = (60 - 2 * x()) / 20;
    const h = x() / 10;
    const [c, z] = [h * Math.cos(fold()), h * Math.sin(fold())];
    return [
      [-b, -b, 0], [b, -b, 0], [b, b, 0], [-b, b, 0],
      [b + c, -b, z], [b + c, b, z],
      [b, b + c, z], [-b, b + c, z],
      [-b - c, b, z], [-b - c, -b, z],
      [-b, -b - c, z], [b, -b - c, z],
    ];
  }, [[0, 1, 2, 3], [1, 4, 5, 2], [2, 6, 7, 3], [3, 8, 9, 0], [0, 10, 11, 1]], { c: BOX, fill: 0.2, w: 4, ...o });

  /** 盒子里装的东西 */
  const stuff = (sp, x, o = {}) => sp.cuboid([() => -(60 - 2 * x()) / 20, () => -(60 - 2 * x()) / 20, 0], [() => (60 - 2 * x()) / 10, () => (60 - 2 * x()) / 10, () => x() / 10], { c: VOL, fill: 0.2, w: 1.5, ...o });

  return {
    scenes: [
      {
        title: '剪多大',
        say: '一张 60 厘米见方的纸，[cut]四个角各剪掉一个小方块，[fold]四边折起来，就是一个没盖的盒子。[small]剪得少，盒子又大又浅；[big]剪得多，又高又瘦。[q]同一张纸，剪多大的角，盒子装得最多？',
        draw(s) {
          const sp = s.space({ at: [640, 335], scale: 74, yaw: 0.55, pitch: 1.15 });
          const x = s.num(10);
          const fold = s.num(0);
          const off = s.num(0);
          s.at(0);
          const b = box(sp, () => x.v, () => fold.v, { w: 5 });
          b.show(0.4);
          const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([i, j]) => sp.solid(() => {
            const a = (60 - 2 * x.v) / 20;
            const h = x.v / 10;
            const m = off.v * 0.8;
            return [[a, a], [a + h, a], [a + h, a + h], [a, a + h]].map(([p, q]) => [i * (p + m), j * (q + m), off.v * 0.4]);
          }, [[0, 1, 2, 3]], { c: BOX, fill: 0.2, w: 5 }));
          s.group(corners).show(0.4);
          const t = sp.label('60 厘米', [3.1, -0.9, 0], { dir: 'right', size: 46, gap: 20 });
          t.show(0.4);
          s.at('cut', -0.1);
          s.group(corners).color('red', 0.4);
          off.to(1, 1.5, { delay: 0.8 });
          s.group(corners).hide(0.6, { delay: 1.7 });
          s.at('fold', -0.2);
          t.hide(0.3);
          fold.to(PI / 2, 1.6);
          sp.pitch.to(0.62, 1.8);
          s.cam(640, 350, 1.25, 1.8);
          s.at('small', -0.2);
          const r = s.label(() => `剪掉 $${num(x.v)}$ 厘米`, [640, 112], { size: 44, c: 'red' });
          r.show(0.4);
          x.to(3, 1.3);
          s.at('big', -0.1);
          x.to(24, 1.8);
          s.at('q', -0.1);
          x.to(5, 1.6);
          x.to(16, 1.8, { delay: 1.8 });
          sp.yaw.to(1.1, 3.4);
        },
        ask: { q: '四个角剪多大，盒子装得最多？', options: ['5 厘米，底面越大越好', '10 厘米', '15 厘米，底和高各让一半', '20 厘米，越高越能装'], answer: 1, why: '底大的太浅，高的太瘦，最好的在中间，却不是正中间。下面把每一种剪法都试一遍。' },
      },
      {
        title: '容积是一座山',
        say: '剪掉 x 厘米，高就是 x，底边剩下 60 减{$2x$|2 x}。[run]让 x 从 0 慢慢变大，容积先涨后跌，[curve]画出来是一座山。[top]装得最多，就在山顶。[flat]山顶那一点，坡是平的，导数等于 0。[sol]一解，在 0 到 30 之间，只有 x 等于 10，[ans]能装 16000 立方厘米。',
        draw(s) {
          const x = s.num(4, { min: 0, max: 30, step: 0.5, label: '剪掉的边长 $x$', fmt: (v) => `${num(v, 1)} 厘米` });
          const sp = s.space({ at: [300, 350], scale: 64, yaw: 0.6, pitch: 0.55 });
          const g = s.plane({ x: [0, 34], y: [0, 18500], box: [690, 90, 530, 480], xstep: 10, ystep: 4000, yfmt: (v) => `${v}`, size: 26 });
          s.at(0);
          stuff(sp, () => x.v).show(0.4);
          box(sp, () => x.v).show(0.4);
          s.label(() => `高 $${num(x.v, 1)}$，底边 $${num(60 - 2 * x.v, 1)}$`, [290, 70], { size: 44 }).show(0.4, { delay: 0.6 });
          s.at(2.4);
          g.show(0.5);
          s.at('run', -0.6);
          x.to(0, 0.8);
          const hot = s.num(0);
          s.at('run', 0.3);
          const hill = g.curve(V, [0, () => Math.max(0.01, hot.v)], { c: VOL, w: 6 });
          hill.show(0.2);
          const d = Math.max(3.6, s.span('run', 'top') - 0.8);
          x.to(30, d, { ease: 'lin' });
          hot.to(30, d, { ease: 'lin' });
          const P = () => [x.v, V(x.v)];
          g.dot(P, { c: 'ink', r: 12 }).show(0.3);
          s.label(() => `$V=${num(V(x.v))}$`, [955, 46], { size: 50, c: VOL }).show(0.3);
          s.at('curve', 0.6);
          hill.pulse(0.9, { by: 1.8 });
          s.at('top', -0.2);
          x.to(10, 1.6);
          s.at('flat', -0.3);
          // 切线：在横向 ±6 厘米的范围里画
          const k = (u) => (60 - 2 * u) * (60 - 6 * u);
          const tg = g.line(() => [x.v - 6, V(x.v) - 6 * k(x.v)], () => [x.v + 6, V(x.v) + 6 * k(x.v)], { c: GAIN, w: 6, clip: true });
          tg.draw(0.7);
          tg.pulse(0.9, { by: 1.7, delay: 0.9 });
          s.at('sol', -0.1);
          s.tex("V'=(60-2x)(60-6x)", [330, 590], { size: 46, c: GAIN }).show(0.5);
          const drop = g.line([10, 0], [10, 16000], { c: 'dim', w: 3, dash: true });
          drop.draw(0.7, { delay: 1 });
          s.at('ans');
          g.dot([10, 16000], { c: VOL, r: 15 }).pop(0.5);
          s.at('ans', 1.8);
          x.to(18, 1.1);
          x.to(10, 1.1, { delay: 1.3 });
        },
      },
      {
        title: '为什么偏偏是 10',
        say: '为什么偏偏是 10？再多剪一点点：[gain]盒子高了，顶上多出一层，和底面一样大；[loss]四面墙往里缩，各削掉一层，加起来和四面墙一样大。[less]剪得少，底面大，多剪就赚；[more]剪过了头，墙面大，多剪就亏。[eq]剪到 10，底面 1600，四面墙也是 1600，[still]一赚一亏刚好抵消，这就是山顶。',
        draw(s) {
          const x = s.num(6, { min: 2, max: 28, step: 0.5, label: '剪掉的边长 $x$', fmt: (v) => `${num(v, 1)} 厘米` });
          const ex = s.num(0);
          const sp = s.space({ at: [330, 420], scale: 76, yaw: 0.6, pitch: 0.55 });
          const b = () => (60 - 2 * x.v) / 20;
          const h = () => x.v / 10;
          const D = 0.16;
          s.at(0);
          stuff(sp, () => x.v, { fill: 0.24, w: 3 }).show(0.4);
          const top = sp.cuboid([() => -b(), () => -b(), () => h() + ex.v * 0.35], [() => 2 * b(), () => 2 * b(), D], { c: GAIN, fill: 0.5, w: 3 });
          const T = () => Math.min(D, b());
          const slab = (i, j) => sp.cuboid(
            [() => (i ? (i > 0 ? b() - T() + ex.v * 0.3 : -b() - ex.v * 0.3) : -b()), () => (j ? (j > 0 ? b() - T() + ex.v * 0.3 : -b() - ex.v * 0.3) : -b()), 0],
            [() => (i ? T() : 2 * b()), () => (j ? T() : 2 * b()), h], { c: LOSS, fill: 0.42, w: 3 });
          const back = [slab(1, 0), slab(0, 1)];
          const front = [slab(-1, 0), slab(0, -1)];
          s.at('gain', -0.2);
          top.show(0.4);
          ex.to(1, 1);
          const S = 370 / 3400;
          const BY = 565;
          const A1 = () => (60 - 2 * x.v) ** 2;
          const A2 = () => 4 * x.v * (60 - 2 * x.v);
          const bar = (cx, v, c, name, m) => {
            s.at(m, 0.6);
            s.rect(cx - 80, () => BY - v() * S, 160, () => v() * S, { c, fill: 0.5, w: 3, glow: 0 }).show(0.5);
            s.label(() => `$${num(v())}$`, () => [cx, BY - v() * S], { dir: 'up', size: 46, c, gap: 4 }).show(0.5);
            s.label(name, [cx, BY], { dir: 'down', size: 38, c, gap: 8 }).show(0.5);
          };
          bar(860, A1, GAIN, '底面', 'gain');
          s.line([740, BY], [1220, BY], { c: 'dim', w: 3 }).show(0.4);
          s.at('loss', -0.2);
          s.group(back, front).show(0.4, { gap: 0.18 });
          bar(1100, A2, LOSS, '四面墙', 'loss');
          s.at('less', -0.4);
          x.to(4, 1.3);
          const gapV = () => A1() - A2();
          const st = s.label(() => (Math.abs(gapV()) < 1 ? '不赚不亏' : gapV() > 0 ? '再多剪一点：赚' : '再多剪一点：亏'), [980, 60], { size: 54 });
          st.show(0.4, { delay: 0.8 });
          s.at('more', -0.3);
          x.to(20, 1.8);
          s.at('eq', -0.2);
          x.to(10, 1.8);
          s.at('eq', 2);
          s.line([780, BY - 1600 * S], [1180, BY - 1600 * S], { c: 'ink', w: 4, dash: true }).draw(0.8);
          s.at('still');
          s.group(top, back, front).pulse(1, { by: 1.7 });
          s.tex("V'=\\green{(60-2x)^2}-\\pink{4x(60-2x)}", [958, 128], { size: 38 }).write(1);
          s.at('still', 1.4);
          ex.to(0.2, 0.9);
          ex.to(1, 0.9, { delay: 1 });
        },
        ask: { q: '换一条起伏的山路：只看其中一段，最高的山头，一定是这一段的最高处吗？', options: ['一定，山头就是最高', '不一定，还要看路的两头'], answer: 1, why: '山头只比附近高。路要是一直往上爬，尽头可能比山头还高。' },
      },
      {
        title: '别只盯着山头',
        say: '看这条路。[peak]比附近都高的，叫极大值；[valley]比附近都低的，叫极小值。[win]只看这一段，到右端点为止，哪里最高？[slide]右端点还低，山头最高。把它往右拖，[over]一过 4，端点反超了！[rule]所以求闭区间上的最大值，[cmp]要把里面导数为 0 的地方，和两个端点，放在一起比。',
        draw(s) {
          const f = (x) => x ** 3 / 3 - 4 * x + 4;
          const A = -3;
          const b = s.num(3, { min: 0, max: 4.4, step: 0.05, label: '右端点', fmt: (v) => num(v, 2) });
          const g = s.plane({ x: [-4, 5], y: [-3.6, 15.4], box: [40, 20, 800, 610], xstep: 1, ystep: 3, size: 26 });
          s.at(0);
          g.show(0.4);
          g.curve(f, [-3.85, 4.45], { c: 'dim', w: 5 }).draw(1);
          const span = g.curve(f, [A, () => b.v], { c: BOX, w: 8 });
          const pk = g.dot([-2, f(-2)], { c: 'ink', r: 12 });
          const vy = g.dot([2, f(2)], { c: 'ink', r: 12 });
          s.at('peak', -0.2);
          pk.pop(0.4);
          g.line([-3, f(-2)], [-1, f(-2)], { c: GAIN, w: 5 }).draw(0.5, { delay: 0.3 });
          g.label('极大值 $\\approx9.33$', [-2, f(-2)], { dir: 'up', size: 38, c: GAIN, gap: 24, bg: true }).show(0.4, { delay: 0.5 });
          s.at('valley', -0.2);
          vy.pop(0.4);
          g.line([1, f(2)], [3, f(2)], { c: LOSS, w: 5 }).draw(0.5, { delay: 0.3 });
          g.label('极小值 $\\approx-1.33$', [2, f(2)], { dir: 'down', size: 38, c: LOSS, gap: 18 }).show(0.4, { delay: 0.5 });
          s.at('win', -0.1);
          span.draw(0.8);
          const wall = (x) => g.line(() => [x(), -3.6], () => [x(), 15.4], { c: 'dim', w: 3, dash: true });
          s.group(wall(() => A), wall(() => b.v)).show(0.4);
          const ends = [g.dot([A, f(A)], { c: BOX, r: 11 }), g.dot(() => [b.v, f(b.v)], { c: BOX, r: 11 })];
          s.group(ends).pop(0.4, { gap: 0.2 });
          s.at('win', 1.6);
          const cand = () => [[A, f(A), '左端点'], ...(b.v > -2 ? [[-2, f(-2), '山头']] : []), [b.v, f(b.v), '右端点']];
          const best = () => cand().reduce((m, c) => (c[1] > m[1] + 1e-6 ? c : m));
          const list = [['左端点', () => f(A)], ['山头', () => f(-2)], ['山谷', () => (b.v >= 2 ? f(2) : null)], ['右端点', () => f(b.v)]];
          s.label('比一比', [1050, 90], { size: 44, c: 'dim' }).show(0.4);
          const top = (n) => n === best()[2] || (n === '右端点' && Math.abs(f(b.v) - f(-2)) < 1e-6);
          list.forEach(([n, v], i) => {
            s.label(() => (v() == null ? '' : `${n}　$${top(n) ? '\\gold{' : '{'}${num(v(), 2)}}$`), [1050, 175 + i * 76], { size: 48 }).show(0.4, { delay: i * 0.25 });
          });
          s.at('slide', -0.5);
          const crown = g.dot(() => best().slice(0, 2), { c: VOL, r: 17 });
          crown.pop(0.5, { delay: 0.6 });
          const hi = g.line(() => [-4, best()[1]], () => [best()[0], best()[1]], { c: VOL, w: 4, dash: true });
          hi.draw(0.6, { delay: 0.6 });
          const res = s.label(() => `最大：${best()[2]}`, [1050, 530], { size: 56, c: VOL });
          res.show(0.4, { delay: 0.9 });
          s.at('slide', 2.4);
          b.to(4, Math.max(1.6, s.span('slide', 'over') - 2.2), { ease: 'lin' });
          s.at('over', 0.2);
          b.to(4.35, 1.2);
          res.pulse(0.9, { by: 1.2, delay: 0.8 });
          s.at('rule', 0.4);
          b.to(1.2, 2.2);
          s.at('cmp', 0.3);
          b.to(4.2, 3);
        },
      },
      {
        title: '跟邻居比',
        say: '极大、极小，只跟邻居比。[f]看 x 加{$\\frac1x$|x 分之一}：[a]左边的山头，高度是负 2；[b]右边的山谷，高度倒是 2，山头还比山谷低。[zero]导数等于 0 也只是候选，[t1]先升后降才是山头，[t2]先降后升才是山谷，[t3]一直升，什么都不是。[back]回到盒子：剪 0 和剪 30，都装不了东西，[last]中间只有一座山头，它就是最大。',
        draw(s) {
          const F = (x) => x + 1 / x;
          const g = s.plane({ x: [-4, 4], y: [-5, 5], box: [50, 20, 620, 605], xstep: 1, ystep: 1, size: 26 });
          s.at(0);
          g.show(0.4);
          s.at('f', -0.6);
          s.group(g.curve(F, [-3.95, -0.206], { c: BOX, w: 6 }), g.curve(F, [0.206, 3.95], { c: BOX, w: 6 })).draw(1.1, { gap: 0.4 });
          const fx = s.tex('f(x)=x+\\dfrac1x', [985, 180], { size: 64 });
          fx.show(0.4);
          s.at('zero', -0.3);
          fx.hide(0.3);
          s.at('a', -0.1);
          g.dot([-1, -2], { c: GAIN, r: 13 }).pop(0.4);
          g.label('极大值 $-2$', [-1, -2], { dir: 'ul', size: 40, c: GAIN, gap: 12 }).show(0.4, { delay: 0.4 });
          s.at('b', -0.1);
          g.dot([1, 2], { c: LOSS, r: 13 }).pop(0.4);
          g.label('极小值 $2$', [1, 2], { dir: 'dr', size: 40, c: LOSS, gap: 12 }).show(0.4, { delay: 0.4 });
          s.at('b', 1.8);
          s.group(g.line([-4, -2], [4, -2], { c: GAIN, w: 3, dash: true }), g.line([-4, 2], [4, 2], { c: LOSS, w: 3, dash: true })).draw(0.8);
          // 三种候选
          const pic = (y, fn, col, sg, word, m) => {
            s.at(m, -0.1);
            const p = s.plane({ x: [-1, 1], y: [-1, 1], box: [760, y, 190, 130], axes: false, equal: false });
            p.curve(fn, [-1, 1], { c: col, w: 6 }).draw(0.7);
            p.dot([0, fn(0)], { c: 'ink', r: 10 }).pop(0.4, { delay: 0.3 });
            s.label(sg, [1040, y + 65], { size: 46 }).show(0.4, { delay: 0.3 });
            s.label(word, [1185, y + 65], { size: 42, c: col }).show(0.4, { delay: 0.6 });
          };
          s.at('zero', 0.1);
          s.tex("f'(x_0)=0", [985, 70], { size: 54 }).show(0.4);
          pic(130, (u) => 0.8 - 1.6 * u * u, GAIN, '$+\\;0\\;-$', '山头', 't1');
          pic(300, (u) => 1.6 * u * u - 0.8, LOSS, '$-\\;0\\;+$', '山谷', 't2');
          pic(470, (u) => 0.9 * u ** 3, 'orange', '$+\\;0\\;+$', '都不是', 't3');
          // 收尾
          s.at('back', -0.4);
          s.group([...s.objs]).hide(0.4);
          const x = s.num(0);
          const sp = s.space({ at: [300, 350], scale: 64, yaw: 0.6, pitch: 0.55 });
          const h = s.plane({ x: [0, 34], y: [0, 18500], box: [690, 90, 530, 480], xstep: 10, ystep: 4000, size: 26 });
          s.at('back', -0.1);
          stuff(sp, () => x.v).show(0.4);
          box(sp, () => x.v).show(0.4);
          h.show(0.4);
          h.curve(V, [0, 30], { c: VOL, w: 6 }).draw(0.8);
          const z = [h.dot([0, 0], { c: 'red', r: 13 }), h.dot([30, 0], { c: 'red', r: 13 })];
          z[0].pop(0.4, { delay: 0.6 });
          x.to(30, 1.3, { delay: 1 });
          z[1].pop(0.4, { delay: 2 });
          s.at('last', -0.3);
          x.to(10, 1.2);
          h.dot(() => [x.v, V(x.v)], { c: 'ink', r: 11 }).show(0.3);
          const top = h.dot([10, 16000], { c: VOL, r: 15 });
          top.pop(0.5, { delay: 1.2 });
          s.label('$x=10$，最大 $16000$', [330, 590], { size: 48, c: VOL }).show(0.4, { delay: 1.3 });
          top.pulse(0.9, { by: 1.8, delay: 1.9 });
          sp.yaw.to(1.1, 2.4);
        },
      },
    ],
  };
};
