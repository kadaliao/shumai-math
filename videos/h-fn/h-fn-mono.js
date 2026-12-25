// 函数的单调性与最值
// 核心画面：曲线上架一根杆子，右头高是绿的，右头低是粉的；每试一对就在记分板上记一个点，粉和绿自己分出一条界线
export default ({ range, lerp, rnd }) => {
  const UP = 'green';
  const DOWN = 'pink';
  const LC = 'blue';
  const FT = 'gold';
  const neg = (v) => String(v).replace('-', '−');
  const n2 = (v) => String(+(+v).toFixed(2) || 0);
  const f = (x) => x + 4 / x;
  /** 架在曲线上的杆子：颜色由两头的高低决定 */
  const rod = (s, g, fn, a, b, o = {}) => s.custom((ctx, { c, p }) => {
    const [x1, x2] = [a, b].map((v) => (typeof v === 'number' ? v : v.v));
    const [A, B0] = [[x1, fn(x1)], [x2, fn(x2)]].map((q) => g.P(q));
    const B = [lerp(A[0], B0[0], p), lerp(A[1], B0[1], p)];
    const col = fn(x2) > fn(x1) ? UP : DOWN;
    ctx.lineCap = 'round';
    ctx.strokeStyle = c(col, 0.2);
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(...A);
    ctx.lineTo(...B);
    ctx.stroke();
    ctx.strokeStyle = c(col);
    ctx.lineWidth = o.w ?? 10;
    ctx.stroke();
    for (const q of p > 0.95 ? [A, B] : [A]) {
      ctx.fillStyle = c(FT);
      ctx.beginPath();
      ctx.arc(q[0], q[1], 14, 0, 7);
      ctx.fill();
    }
  });
  /** 从两只脚垂到横轴的虚线 */
  const legs = (g, fn, a, b) => [a, b].map((v) => g.line(() => [v.v ?? v, 0], () => [v.v ?? v, fn(v.v ?? v)], { c: FT, w: 3, dash: true, a: 0.7 }));
  /** 记分板：横着是左脚，竖着是右脚，只有对角线上方有意义 */
  const board = (s, lo, hi, box, ticks) => {
    const b = s.plane({ x: [lo, hi], y: [lo, hi], box, axes: false });
    const frame = b.poly([[lo, lo], [hi, hi], [lo, hi]], { c: 'dim', w: 3, fill: 0.05, glow: 0 });
    const marks = s.group(
      ticks.map((v) => b.label(neg(v), [v, lo], { dir: 'down', size: 28, c: 'dim', gap: 6 })),
      ticks.map((v) => b.label(neg(v), [lo, v], { dir: 'left', size: 28, c: 'dim', gap: 8 })),
    );
    const names = s.group(
      s.label('左脚 $x_1$', [box[0] + box[2] * 0.62, box[1] + box[3] + 54], { size: 30, c: FT }),
      s.label('右脚 $x_2$', [box[0] + 86, box[1] - 26], { size: 30, c: FT }),
    );
    return { b, frame, marks, names, all: s.group(frame, marks, names) };
  };
  // 一批随机的“左脚、右脚”
  const pairs = (n, seed, lo, hi, bad = () => false) => {
    const R = rnd(seed);
    const out = [];
    while (out.length < n) {
      const [p, q] = [lo + R() * (hi - lo), lo + R() * (hi - lo)].sort((u, v) => u - v);
      if (q - p > 0.05 && !bad(p) && !bad(q)) out.push([p, q]);
    }
    return out;
  };
  const FIRST = [[1, 3], [3, 5], [1, 5], [0.8, 1.6]];
  const PA = [...FIRST, ...pairs(420, 5, 0.4, 6)];
  const cloud = (b, ps, fn, o = {}) => {
    const w = b.swarm(ps.length, { r: 4.6, c: DOWN, layout: (i) => ps[i], ...o });
    w.paintOnly((i) => fn(ps[i][1]) > fn(ps[i][0]), UP, 0);
    return w;
  };

  return {
    scenes: [
      {
        title: '图会骗人',
        say: '这条线，是不是[walk]一路往上？[zoom]可是放大 24 倍再看，[dip]里面全是小坑，走几步就要往下掉一截。[so]图只能画个大概，拿它当证明，靠不住。那么，要保证一段路[q]全是上坡，该怎么检查呢？',
        draw(s) {
          const w = (x) => 0.5 * x + 0.01 * Math.sin(120 * x);
          const z = s.num(1);
          const at = s.num(0.6);
          const S = (x) => [640 + (x - 3) * 170 * z.v, 330 - (w(x) - w(3)) * 170 * z.v];
          const line = s.custom((ctx, { c, p }) => {
            const R = 660 / (170 * z.v);
            const [a, b] = [Math.max(0, 3 - R), Math.min(6, 3 + R)];
            const N = 700;
            const pts = range(N + 1).map((i) => lerp(a, lerp(a, b, p), i / N));
            const seg = (test, col, width) => {
              ctx.strokeStyle = c(col);
              ctx.lineWidth = width;
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              ctx.beginPath();
              let pen = false;
              for (const x of pts) {
                if (!test(x)) {
                  pen = false;
                  continue;
                }
                const [X, Y] = S(x);
                if (pen) ctx.lineTo(X, Y);
                else ctx.moveTo(X, Y);
                pen = true;
              }
              ctx.stroke();
            };
            seg(() => true, LC, 11);
            if (hot.v > 0.01) {
              ctx.globalAlpha *= hot.v;
              seg((x) => Math.cos(120 * x) < -0.4167, DOWN, 13);
            }
          });
          const hot = s.num(0);
          s.at(0.1);
          line.draw(0.9);
          const ball = s.dot(() => {
            const [X, Y] = S(at.v);
            return [X, Y - 24];
          }, { c: FT, r: 17 });
          s.at('walk', -0.3);
          ball.pop(0.3);
          at.to(3, 2.4, { ease: 'lin' });
          s.at('zoom', 0.2);
          z.to(24, 2.2);
          s.label(() => `放大 **${Math.round(z.v)}** 倍`, [230, 90], { size: 48 }).show(0.4);
          s.at('dip', 0.3);
          hot.to(1, 0.6);
          at.to(3.16, 3.6, { ease: 'lin' });
          s.at('so', 0.4);
          z.to(1, 2);
          hot.to(0, 1);
          at.to(5.4, 2.6, { delay: 1.6 });
          s.at('q', 0.4);
          s.label('?', [900, 420], { size: 130, c: 'violet', weight: 700 }).pop(0.5);
        },
        ask: { q: '要保证一段路全是上坡，该怎么检查？', options: ['看起点比终点低就行', '每隔一米量一次，越来越高就行', '随便挑两点，总是右边那个更高'], answer: 2, why: '前两种都会漏掉中间的小坑。“随便挑”三个字，才把漏洞全堵死。' },
      },
      {
        title: '架一根杆子',
        say: '在路上随便挑两个点，[rod]架一根杆子。[up]右头高，杆子就是绿的。[slide]在这段坡上，两头随便挪，它一直是绿的，这就叫[inc]单调递增。[cross]可要是右脚翻过山顶，[down]杆子一歪，变粉了。[dec]在下坡这一段，怎么放都是粉的，叫单调递减。[seg]所以说增减，一定要说清是哪一段。',
        draw(s) {
          const T = (x) => 0.8 + 4 * Math.exp(-((x - 3) ** 2) / 2.6);
          const g = s.plane({ x: [0, 6.4], y: [0, 5.4], box: [70, 40, 760, 530], ticks: false, grid: false });
          const a = s.num(0.9);
          const b = s.num(2.1, { min: 1.8, max: 6, step: 0.1, label: '右脚的位置', fmt: (v) => v.toFixed(1) });
          const X1 = { get v() { return Math.min(a.v, b.v - 0.1); } };
          s.at(0.1);
          g.show(0.4);
          g.curve(T, [0, 6.2], { c: LC, w: 7 }).draw(1.1);
          s.at('rod', -0.3);
          s.group(legs(g, T, X1, b)).show(0.4);
          rod(s, g, T, X1, b).draw(0.7);
          s.group(g.label('$x_1$', () => [X1.v, 0], { dir: 'down', size: 36, c: FT }), g.label('$x_2$', () => [b.v, 0], { dir: 'down', size: 36, c: FT })).show(0.4, { delay: 0.3 });
          s.at('up');
          const isUp = () => T(b.v) > T(X1.v);
          s.tex(() => `f(x_1)=${T(X1.v).toFixed(2)}`, [1050, 150], { size: 46 }).show(0.4);
          s.tex(() => `f(x_2)=${T(b.v).toFixed(2)}`, [1050, 225], { size: 46 }).show(0.4, { delay: 0.2 });
          s.label(() => (isUp() ? '右头高' : ''), [1050, 320], { size: 58, c: UP, weight: 700 }).show(0.4, { delay: 0.5 });
          s.label(() => (isUp() ? '' : '右头低'), [1050, 320], { size: 58, c: DOWN, weight: 700 }).show(0.4, { delay: 0.5 });
          s.at('slide', 0.1);
          a.to(0.2, 1.1);
          b.to(1.2, 1.1);
          s.wait(1.3);
          a.to(1.9, 1.3);
          b.to(2.9, 1.3);
          s.wait(1.5);
          a.to(0.5, 1.2);
          s.at('inc');
          s.tex(() => `f(x_1)${isUp() ? '\\green{<}' : '\\pink{>}'}f(x_2)`, [1050, 420], { size: 50 }).show(0.4);
          const hi = g.curve(T, [0, 3], { c: UP, w: 13, a: 0.75 });
          hi.draw(1);
          const t1 = g.label('递增', [1.05, 3.6], { size: 44, c: UP });
          t1.show(0.4, { delay: 0.4 });
          s.at('cross');
          a.to(2, 0.8);
          b.to(4.8, Math.max(1.6, s.span('cross', 'down') + 0.3), { delay: 0.2 });
          s.at('dec');
          a.to(3.4, 0.9);
          b.to(5.8, 0.9);
          g.curve(T, [3, 6.2], { c: DOWN, w: 13, a: 0.75 }).draw(1);
          g.label('递减', [5.1, 3.6], { size: 44, c: DOWN }).show(0.4, { delay: 0.4 });
          s.wait(1.1);
          b.to(4.2, 1.1);
          a.to(3.1, 1.1);
          s.at('seg');
          s.group(g.line([0.05, 0], [3, 0], { c: UP, w: 14, a: 0.8 }), g.line([3, 0], [6.1, 0], { c: DOWN, w: 14, a: 0.8 })).draw(0.8, { gap: 0.6 });
          a.to(1.2, 1.2, { delay: 1.6 });
          b.to(2.6, 1.2, { delay: 1.6 });
        },
      },
      {
        title: '每一对都记下来',
        say: '换一条线：{$x+\\frac4x$|x 加上 x 分之 4}。[try]每试一对，就在右边的记分板上点一个点：横着看左脚，竖着看右脚。[p1]1 和 3，右头低，点粉的；[p2]3 和 5，右头高，点绿的。[pour]接着试上几百对。[edge]你看，粉和绿没有混在一起，中间自己分出了一条界线！[which]它是什么线？',
        draw(s) {
          const g = s.plane({ x: [0, 6.3], y: [0, 9.6], box: [60, 40, 520, 540], xstep: 1, ystep: 2, size: 26 });
          const B = board(s, 0, 6, [730, 70, 480, 480], [2, 4, 6]);
          s.at(0.1);
          g.show(0.4);
          g.curve(f, [0.42, 6.2], { c: LC, w: 7 }).draw(1.1);
          s.at(1.2);
          g.label('$y=x+\\dfrac4x$', [3.6, 8.2], { size: 42, c: LC }).show(0.4);
          s.at('try', 0.3);
          B.frame.show(0.5);
          B.marks.show(0.4, { delay: 0.3 });
          s.at('try', 2.6);
          B.names.show(0.4, { gap: 0.9 });
          const a = s.num(1);
          const b = s.num(3);
          s.at('p1', -0.3);
          s.group(legs(g, f, a, b)).show(0.3);
          rod(s, g, f, a, b).draw(0.6);
          const put = (p, col, d) => {
            const v = B.b.line([p[0], 0], p, { c: FT, w: 3, dash: true });
            const h = B.b.line([0, p[1]], p, { c: FT, w: 3, dash: true });
            s.group(v, h).draw(0.5, { delay: d });
            B.b.dot(p, { c: col, r: 13 }).pop(0.4, { delay: d + 0.5 });
            s.group(v, h).hide(0.3, { delay: d + 1.3 });
          };
          put([1, 3], DOWN, 0.5);
          s.at('p2', -0.2);
          a.to(3, 0.7);
          b.to(5, 0.7);
          put([3, 5], UP, 0.7);
          s.at('pour', 0);
          const w = cloud(B.b, PA, f);
          const D = Math.max(3, s.span('pour', 'edge') + 1.2);
          w.pour(D);
          range(11).forEach((i) => {
            const [p, q] = PA[2 + i];
            const o = { delay: 0.1 + i * 0.33, ease: 'lin' };
            a.to(p, 0.16, o);
            b.to(q, 0.16, o);
          });
          s.at('edge', 1.6);
          B.b.curve((x) => 4 / x, [4 / 6, 2], { c: 'ink', w: 7 }).draw(1.2);
          s.at('which');
          B.b.label('?', [2.2, 3.2], { size: 80, c: 'ink', weight: 700, bg: true }).pop(0.5);
        },
      },
      {
        title: '谁比 4 大',
        say: ['分界线上，两只脚的位置[prod]一乘，正好是 4。[alg]把两个高度相减，再因式分解：[sign]谁高谁低，全看乘积跟 4 比。', '[sq]在 0 到 2 里随便挑两个，乘积都不到 4，这一块全是粉的，递减。[grow]右端一超过 2，绿的就混进来了。[inc]从 2 往右，全是绿的，递增。[min]先减后增，拐弯的地方最低：x 等于 2，最小值是 4。'],
        draw(s) {
          const d = s.num(2, { min: 0.6, max: 6, step: 0.1, label: '区间 $(0,d]$ 的右端 $d$', fmt: (v) => v.toFixed(1) });
          const g = s.plane({ x: [0, 6.3], y: [0, 9.6], box: [60, 40, 520, 400], xstep: 1, ystep: 2, size: 26 });
          const B = board(s, 0, 6, [730, 70, 480, 480], [2, 4, 6]);
          s.at(0);
          g.show(0.3);
          const cv = g.curve(f, [0.42, 6.2], { c: LC, w: 7 });
          cv.show(0.3);
          B.all.show(0.3);
          const w = cloud(B.b, PA, f);
          w.show(0.3);
          const hyp = B.b.curve((x) => 4 / x, [4 / 6, 2], { c: 'ink', w: 7 });
          hyp.show(0.3);
          const t = s.num(0.8);
          const T1 = () => Math.round(t.v * 10) / 10;
          const run = B.b.dot(() => [t.v, 4 / t.v], { c: FT, r: 14 });
          s.at('prod', -0.8);
          run.pop(0.3);
          t.to(1.6, 2.4);
          const pl = B.b.label(() => `$${n2(T1())}\\times${n2(4 / T1())}${Math.abs(+n2(4 / T1()) * T1() - 4) < 1e-9 ? '=' : '\\approx'}4$`, [4.4, 1.6], { size: 40, c: FT, bg: true });
          pl.show(0.3);
          s.at('alg', 0.2);
          const eq = s.tex('f(x_1)-f(x_2)=\\dfrac{(x_1-x_2)(\\p{k}{x_1x_2-4})}{x_1x_2}', [326, 544], { size: 36 });
          eq.write(1.6);
          t.to(0.9, 2.4);
          s.at('sign', 0.2);
          eq.part('k').color(FT);
          eq.part('k').pulse(1, { by: 1.35 });
          hyp.pulse(1, { by: 1.8, delay: 0.5 });
          s.at('sq', -0.2);
          s.group(run, pl).hide(0.3);
          const sq = B.b.poly(() => [[0, 0], [d.v, d.v], [0, d.v]], { c: FT, w: 7, fill: 0.12 });
          sq.draw(0.9);
          const piece = g.curve(f, [0.42, () => Math.max(0.43, d.v)], { c: FT, w: 15, a: 0.55 });
          piece.draw(0.9);
          const note = B.b.label(() => (d.v < 2.04 ? '**全是粉的：递减**' : '**有粉有绿：不单调**'), [4.35, 1.6], { size: 34, c: FT, bg: true });
          note.show(0.4, { delay: 0.6 });
          s.at('grow', 0.2);
          d.to(3.6, 1.6);
          s.at('inc', -0.1);
          d.to(2, 0.5);
          s.group(sq, piece, note).dim(0.3, 0.5);
          const sq2 = B.b.poly([[2, 2], [6, 6], [2, 6]], { c: 'ink', w: 7 });
          sq2.draw(0.9);
          const p2 = g.curve(f, [2, 6.2], { c: UP, w: 15, a: 0.5 });
          p2.draw(0.9);
          s.at('min', 0.2);
          s.group(sq2).dim(0.5);
          s.group(sq, piece, note).undim(0.5);
          const low = g.dot([2, 4], { c: 'ink', r: 15 });
          low.pop(0.4);
          g.label('最低点 $(2,4)$', [2.1, 2.3], { size: 38, c: 'ink' }).show(0.4, { delay: 0.3 });
          low.pulse(0.9, { by: 1.7, delay: 1.6 });
        },
      },
      {
        title: '两支都往下',
        say: '再看{$\\frac1x$|x 分之 1}。[left]先在左边这支上架杆子，怎么挪都是粉的，递减。[right]再到右边这支上，也全是粉的，递减。[q]那么两支合起来，它在整个定义域上，是减函数吗？',
        draw(s) {
          const h = (x) => 1 / x;
          const g = s.plane({ x: [-3.6, 3.6], y: [-3, 3], box: [200, 24, 880, 600], xstep: 1, ystep: 1, size: 28 });
          s.at(0.1);
          g.show(0.4);
          const L = g.curve(h, [-3.6, -0.32], { c: LC, w: 7 });
          const R = g.curve(h, [0.32, 3.6], { c: LC, w: 7 });
          L.draw(1);
          R.draw(1, { delay: 0.6 });
          const a = s.num(-3);
          const b = s.num(-1.4);
          s.at('left', 0.2);
          const r1 = rod(s, g, h, a, b);
          r1.draw(0.6);
          s.wait(0.8);
          a.to(-1.5, 1.3);
          b.to(-0.5, 1.3);
          s.wait(1.5);
          a.to(-3.2, 1.2);
          b.to(-0.8, 1.2);
          s.at('left', 2.4);
          const t1 = g.label('递减', [-2.4, -1.5], { size: 46, c: DOWN });
          t1.show(0.4);
          s.at('right', 0.1);
          const c = s.num(0.5);
          const d = s.num(1.4);
          rod(s, g, h, c, d).draw(0.6);
          s.wait(0.8);
          c.to(1.2, 1.1);
          d.to(3.1, 1.1);
          s.wait(1.2);
          c.to(0.6, 1);
          g.label('递减', [2.4, 1.5], { size: 46, c: DOWN }).show(0.4);
          s.at('q', 0.2);
          s.group(L, R).pulse(0.9, { by: 1.7, gap: 0.6 });
          s.at('q', 2.6);
          a.to(-1.6, 1.4);
          c.to(1, 1.4);
          d.to(2.4, 1.4);
          g.label('?', [-1.6, 1.5], { size: 120, c: 'violet', weight: 700 }).pop(0.5, { delay: 0.6 });
        },
        ask: { q: '$y=\\dfrac1x$ 在整个定义域上是减函数吗？', options: ['是，两支都减，合起来当然减', '不是，合起来就不减了'], answer: 1, why: '定义说的是“任意两点”。两只脚可没规定要站在同一支上。' },
      },
      {
        title: '一脚跨过去',
        say: '左脚站在[l]负 1，右脚[r]跨到 1。左边高度是负 1，右边是 1，[green]杆子朝上，绿了！[board]看记分板：两块粉的，是两支各自的；[mid]中间这块绿的，全是跨过去的。[word]所以只能说，在左边递减，在右边也递减，中间写“和”，不能写并集。[end2]开头那条线也一样：看着像不算，任意两点都过关，才算。',
        draw(s) {
          const h = (x) => 1 / x;
          const g = s.plane({ x: [-3.3, 3.3], y: [-3.2, 3.2], box: [40, 40, 560, 543], xstep: 1, ystep: 1, size: 26 });
          const B = board(s, -3, 3, [740, 116, 440, 440], [-3, 0, 3]);
          s.at(0);
          g.show(0.3);
          s.group(g.curve(h, [-3.3, -0.3], { c: LC, w: 7 }), g.curve(h, [0.3, 3.3], { c: LC, w: 7 })).show(0.3);
          const a = s.num(-1);
          const b = s.num(1);
          s.at('l', -0.2);
          g.dot([-1, -1], { c: FT, r: 15, label: '$(-1,-1)$', dir: 'dl', lab: { size: 34 } }).pop(0.4);
          s.at('r', 0.1);
          g.dot([1, 1], { c: FT, r: 15, label: '$(1,1)$', dir: 'ur', lab: { size: 34 } }).pop(0.4);
          s.at('green', -0.9);
          const rd = rod(s, g, h, a, b);
          rd.draw(0.8);
          s.at('board', -0.2);
          B.all.show(0.4);
          const PB = pairs(420, 9, -3, 3, (x) => Math.abs(x) < 0.12);
          const w = cloud(B.b, PB, h, { r: 5 });
          w.pour(1.6);
          s.at('board', 1.7);
          s.group(B.b.poly([[-3, -3], [0, 0], [-3, 0]], { c: DOWN, w: 6 }), B.b.poly([[0, 0], [3, 3], [0, 3]], { c: DOWN, w: 6 })).draw(0.8, { gap: 0.4 });
          s.at('mid', 0.1);
          B.b.rect(-3, 0, 3, 3, { c: UP, w: 8, fill: 0.14 }).draw(0.9);
          B.b.dot([-1, 1], { c: FT, r: 13 }).pop(0.4, { delay: 0.7 });
          s.at('word', 0.3);
          const t = s.tex('(-\\infty,0)\\;\\p{w}{\\text{和}}\\;(0,+\\infty)', [960, 60], { size: 46 });
          s.group(B.names).hide(0.3);
          t.show(0.4);
          t.part('w').color(FT);
          s.wait(2.2);
          t.part('w').pulse(0.9, { by: 1.5 });
          s.at('end2', 0.3);
          a.to(-2.4, 1.4);
          b.to(0.6, 1.4);
          s.wait(1.6);
          a.to(-0.6, 1.4);
          b.to(2.6, 1.4);
          s.wait(1.6);
          a.to(-1, 1.2);
          b.to(1, 1.2);
        },
      },
    ],
  };
};
