// 成对数据与线性回归
// 核心画面：拖动一条直线的倾斜程度，每个点到线的竖直误差长出一个正方形，把五块面积拼成一个大正方形，拼得最小的那条就是回归直线
export default ({ range, lerp, clamp, rnd, PI }) => {
  const XS = [2, 4, 5, 6, 8];
  const YS = [25, 40, 45, 55, 60];
  const fit = (x, b) => 45 + b * (x - 5);
  const err = (i, b) => YS[i] - fit(XS[i], b);
  const Q = (b) => range(5).reduce((t, i) => t + err(i, b) ** 2, 0);
  const corr = (pts) => {
    const n = pts.length;
    const mx = pts.reduce((t, p) => t + p[0], 0) / n;
    const my = pts.reduce((t, p) => t + p[1], 0) / n;
    let a = 0;
    let b = 0;
    let c = 0;
    for (const [x, y] of pts) {
      a += (x - mx) * (y - my);
      b += (x - mx) ** 2;
      c += (y - my) ** 2;
    }
    return a / Math.sqrt(b * c);
  };
  const board = (s, w = 640) => {
    const g = s.plane({ x: [0, 10], y: [0, 80], box: [100, 50, w, 500], xstep: 2, ystep: 20, size: 28 });
    const xl = s.label('广告费（万元）', [w - 40, 614], { size: 30, c: 'dim' });
    const yl = s.label('销售额（万元）', [230, 40], { size: 30, c: 'dim' });
    return { g, xl, yl };
  };
  // 每个月的平均气温，和跟着气温走的两样东西
  const T = [2, 4, 10, 16, 22, 27, 30, 29, 24, 17, 10, 4];
  const ICE = [36, 32, 80, 88, 134, 167, 164, 173, 130, 114, 61, 42];
  const DROWN = [2.4, 2.4, 4.5, 9, 9.7, 13.8, 15.5, 13.3, 12.8, 8.1, 6.2, 2.5];

  return {
    scenes: [
      {
        title: '冰淇淋害人？',
        say: '有人把一年十二个月的数据画成点：[pts]往右，冰淇淋卖得多；往上，溺水的人多。[line]看，这些点斜斜往上排，冰淇淋卖得多，溺水的也多！[ban]那该把冰淇淋禁掉吗？[q]先别急，这串点到底说明了什么？',
        draw(s) {
          const g = s.plane({ x: [0, 200], y: [0, 18], box: [240, 60, 820, 500], ticks: false, xstep: 40, ystep: 3 });
          s.at(0.1);
          g.draw(1);
          s.icon('🍦', [1130, 550], { size: 90 }).pop(0.4, { delay: 0.6 });
          s.icon('🌊', [150, 100], { size: 90 }).pop(0.4, { delay: 1 });
          s.label('冰淇淋销量', [870, 600], { size: 36, c: 'dim' }).show(0.3, { delay: 0.8 });
          s.label('溺水人数', [150, 175], { size: 36, c: 'dim' }).show(0.3, { delay: 1.2 });
          s.label('示意数据', [330, 100], { size: 30, c: 'dim' }).show(0.3, { delay: 1.6 });
          s.at('pts', 0.1);
          const dots = T.map((t, i) => g.dot([ICE[i], DROWN[i]], { r: 12, c: 'blue' }));
          s.group(dots).pop(0.35, { gap: 0.3 });
          s.at('line', 0.3);
          const r = g.line([15, 0.9], [185, 15.6], { c: 'gold', w: 7 });
          r.draw(1.2);
          s.group(dots).pulse(0.5, { by: 1.4, gap: 0.12, delay: 1.2 });
          s.at('ban', 0.5);
          const no = s.circle([1130, 550], 62, { c: 'red', w: 9 });
          const bar = s.line([1087, 593], [1173, 507], { c: 'red', w: 9 });
          no.draw(0.4);
          bar.draw(0.3, { delay: 0.4 });
          s.at('q', 0.3);
          s.group(dots).pulse(0.5, { by: 1.5, gap: 0.1 });
          s.label('?', [560, 180], { size: 130, c: 'gold', weight: 700 }).pop(0.5, { delay: 1.4 });
        },
        ask: { q: '冰淇淋卖得多的月份，溺水的人也多。最合理的解释是？', options: ['吃冰淇淋容易溺水', '溺水的人多了，大家爱吃冰淇淋', '背后有另一样东西，同时影响两边'], answer: 2, why: '先记住你的答案。咱们先学会怎么给一堆点配一条线，最后再回来审它。' },
      },
      {
        title: '穿哪一条',
        say: '换一组正经数据。五个月，每月的广告费和销售额，[pts]五个点。[no]它们大致排成一条线，可没有哪条直线能全穿过去。[many]这条也行，那条也像，[q]到底哪条最好？[err]得有个标准：看每个点离线有多远，只量竖直方向，这段差叫残差。',
        draw(s) {
          const { g, xl, yl } = board(s, 1080);
          s.at(0.1);
          g.draw(0.9);
          s.group(xl, yl).show(0.4, { delay: 0.5 });
          s.at('pts', -2.6);
          const dots = XS.map((x, i) => g.dot([x, YS[i]], { r: 12, c: 'blue' }));
          s.group(dots).pop(0.35, { gap: 0.5 });
          s.at('pts', 0.2).group(dots).pulse(0.5, { by: 1.4, gap: 0.08 });
          const b = s.num(3);
          const a = s.num(45);
          const L = (x) => a.v + b.v * (x - 5);
          const ln = g.line(() => [0.4, L(0.4)], () => [9.4, L(9.4)], { c: 'gold', w: 6 });
          s.at('no', 0.4);
          ln.draw(0.8);
          b.to(5.5, 1.2, { delay: 1.1 });
          a.to(39, 1, { delay: 2.5 });
          s.at('many', -0.1);
          // 试过的几条留个影子
          const ghost = [[5.5, 39], [3.5, 47], [8, 44]].map(([k, m]) => g.line([0.4, m + k * -4.6], [9.4, m + k * 4.4], { c: 'gold', w: 4, o: 0.35, dash: [12, 10], glow: 0 }));
          s.group(ghost).show(0.3, { gap: 0.9 });
          b.to(3.5, 0.9);
          a.to(47, 0.9);
          b.to(8, 0.9, { delay: 1.3 });
          a.to(44, 0.9, { delay: 1.3 });
          s.at('q', 0);
          const which = s.label('哪条最好？', [930, 450], { size: 64, c: 'gold', weight: 700 });
          which.pop(0.5);
          s.at('err', -0.3);
          s.group(ghost).hide(0.4);
          b.to(4, 0.6);
          a.to(45, 0.6);
          s.at('err', 1.6);
          const rs = XS.map((x, i) => g.line([x, YS[i]], () => [x, L(x)], { c: 'pink', w: 7 }));
          s.group(rs).draw(0.35, { gap: 0.3 });
          s.at('err', 3.8);
          which.hide(0.3);
          s.label('残差', [930, 420], { size: 64, c: 'pink', weight: 700 }).pop(0.4, { delay: 0.2 });
          s.label('点的高 − 线的高', [930, 495], { size: 42, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.group(rs).pulse(0.6, { by: 1.5, gap: 0.08, delay: 0.3 });
        },
      },
      {
        title: '五个正方形',
        say: ['残差有正有负，直接加会抵消，那就平方：[sq]每段差长出一个正方形，[sum]把五块面积加起来，拼成一个大的。[turn]转动这条直线，偏了，正方形就鼓起来；[back]转回来，又缩小。', '[low]总面积最小的那一条，就是要找的线，[lsq]这叫最小二乘法。斜率是 6，总面积 30，[cen]它还一定穿过中心，两个平均数那一点。'],
        draw(s) {
          const b = s.num(3, { min: 2, max: 10, step: 0.1, label: '斜率', fmt: (v) => v.toFixed(1) });
          const { g, xl, yl } = board(s);
          s.at(0);
          s.group(g.axes, xl, yl).show(0.2);
          const U = g.uy;
          const sq = s.custom((ctx, { p, c }) => {
            XS.forEach((x, i) => {
              const e = err(i, b.v);
              const [X, Y] = g.P([x, YS[i]]);
              const w = Math.abs(e) * U;
              const q = clamp(p * 5 - i);
              if (!q) return;
              ctx.fillStyle = c('pink', 0.38);
              ctx.strokeStyle = c('pink');
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.rect(e > 0 ? X - w * q : X, e > 0 ? Y : Y - w, w * q, w);
              ctx.fill();
              ctx.stroke();
            });
          });
          const ln = g.line(() => [0.4, fit(0.4, b.v)], () => [9.6, fit(9.6, b.v)], { c: 'gold', w: 6 });
          const rs = XS.map((x, i) => g.line([x, YS[i]], () => [x, fit(x, b.v)], { c: 'pink', w: 6 }));
          const dots = XS.map((x, i) => g.dot([x, YS[i]], { r: 11, c: 'blue' }));
          s.group(ln, rs, dots).show(0.2);
          s.at(1.4);
          s.group(rs).pulse(0.5, { by: 1.5, gap: 0.25 });
          s.at('sq', 0.1).group(sq).draw(1.6);
          // 五块拼成的大正方形
          const side = () => Math.sqrt(Q(b.v)) * U;
          const big = s.rect(() => 1010 - side() / 2, () => 250 - side(), side, side, { c: 'pink', w: 4, fill: 0.45 });
          s.at('sum', 0.5);
          big.pop(0.6);
          const val = s.label(() => `总面积 ${Q(b.v).toFixed(0)}`, [1010, 295], { size: 46, c: 'pink', weight: 700 });
          val.show(0.4, { delay: 0.4 });
          const h = s.plane({ x: [1, 11], y: [0, 400], box: [820, 350, 380, 210], ticks: false, grid: false });
          s.at('turn', -0.2);
          h.show(0.4);
          s.label('斜率', [1185, 590], { size: 28, c: 'dim' }).show(0.3);
          const trail = s.num(3);
          const lo = s.num(3);
          h.curve(Q, [() => lo.v, () => Math.max(lo.v + 0.01, trail.v)], { c: 'pink', w: 5 }).show(0.2);
          h.dot(() => [b.v, Q(b.v)], { r: 10, c: 'gold' }).show(0.3);
          b.to(2, 0.9);
          lo.to(2, 0.9);
          b.to(10, 2.6, { delay: 1.1 });
          trail.to(10, 2.6, { delay: 1.1, ease: 'io' });
          s.at('back', 0.1);
          b.to(6.6, 1);
          s.at('low', 0.2);
          b.to(6, 0.8);
          big.pulse(0.7, { by: 1.4, delay: 0.9 });
          s.at('lsq', 0);
          h.line([6, 30], [6, 0], { c: 'gold', w: 4, dash: [8, 6] }).draw(0.3);
          h.label('6', [6, -38], { size: 38, c: 'gold', weight: 700 }).pop(0.4);
          s.at('cen', 0.2);
          const m = g.dot([5, 45], { r: 17, c: 'green', ring: true });
          m.pop(0.4);
          g.label('$(\\bar x,\\bar y)$', [6.15, 37], { size: 44, c: 'green' }).show(0.4, { delay: 0.3 });
          b.to(8.5, 0.9, { delay: 0.9 });
          b.to(4, 1.2, { delay: 1.9 });
          b.to(6, 0.9, { delay: 3.2 });
        },
      },
      {
        title: '别往外伸',
        say: '写出来，就是{$\\hat y=6x+15$|y 等于 6x 加 15}。[six]广告费每多 1 万，销售额平均多 6 万。[p7]投 7 万呢？代进去，大约 57 万，这是估计，不是保证。[far]那投 50 万呢？线说，315 万。[doubt]可谁也没在那么远的地方量过，很可能早就涨不动了。[ok]回归直线，只在有数据的这一段才靠得住。',
        draw(s) {
          const z = s.num(0);
          const XM = () => 10 * 5.6 ** z.v;
          const YM = () => 80 * 4.5 ** z.v;
          const P = (x, y) => [130 + (x / XM()) * 780, 560 - (y / YM()) * 480];
          s.at(0.05);
          s.arrow([130, 560], [960, 560], { c: 'dim', w: 3.5, glow: 0 }).draw(0.5);
          s.arrow([130, 560], [130, 60], { c: 'dim', w: 3.5, glow: 0 }).draw(0.5);
          const dots = XS.map((x, i) => s.dot(() => P(x, YS[i]), { r: 10, c: 'blue' }));
          s.group(dots).show(0.2);
          const f = (x) => 6 * x + 15;
          const end = s.num(9.6);
          const ln = s.line(() => P(0, 15), () => P(end.v, f(end.v)), { c: 'gold', w: 6 });
          ln.draw(0.7);
          const eq = s.tex('\\hat y=6x+15', [1100, 260], { size: 58, c: 'gold' });
          eq.write(0.9, { delay: 0.6 });
          s.at('six', 0.1);
          const st = [s.line(() => P(2, 27), () => P(3, 27), { c: 'green', w: 6 }), s.arrow(() => P(3, 27), () => P(3, 33), { c: 'green', w: 6 })];
          s.group(st).draw(0.4, { gap: 0.5 });
          const l1 = [s.label('1', () => { const q = P(2.5, 27); return [q[0], q[1] + 26]; }, { size: 34, c: 'green' }), s.label('6', () => { const q = P(3, 30); return [q[0] + 26, q[1]]; }, { size: 34, c: 'green' })];
          s.group(l1).show(0.3, { gap: 0.5, delay: 0.4 });
          s.group(st).pulse(0.6, { by: 1.4, delay: 1.8 });
          s.at('p7', 0.1);
          s.group(st, l1).hide(0.3);
          const up = [s.line(() => P(7, 0), () => P(7, 57), { c: 'pink', w: 5, dash: [10, 8] }), s.line(() => P(7, 57), () => P(0, 57), { c: 'pink', w: 5, dash: [10, 8] })];
          s.group(up).draw(0.7, { gap: 0.7 });
          const l7 = [s.label('7', () => { const q = P(7, 0); return [q[0], q[1] + 30]; }, { size: 38, c: 'pink' }), s.label('57', () => { const q = P(0, 57); return [q[0] - 42, q[1]]; }, { size: 38, c: 'pink' })];
          s.group(l7).show(0.3, { gap: 1.2 });
          s.tex('6\\times7+15=57', [1085, 350], { size: 42, c: 'pink' }).write(0.8, { delay: 1.4 }).hide(0.3, { delay: s.span('p7', 'far') - 0.1 });
          s.at('far', -0.1);
          s.group(up, l7).hide(0.3);
          z.to(1, 1.5);
          end.to(50, 1.4, { delay: 1 });
          const q50 = s.label('50', () => { const q = P(50, 0); return [q[0], q[1] + 30]; }, { size: 38, c: 'red' });
          q50.show(0.3, { delay: 1.6 });
          s.line(() => P(50, 0), () => P(50, 315), { c: 'red', w: 4, dash: [10, 8] }).draw(0.6, { delay: 1.8 });
          s.label('315 ?', () => { const q = P(50, 315); return [q[0] + 90, q[1]]; }, { size: 48, c: 'red', weight: 700 }).pop(0.4, { delay: 2.2 });
          s.at('doubt', 0.8);
          const real = (x) => (x < 8 ? f(x) : 63 + 40 * (1 - Math.exp(-(x - 8) * 0.15)));
          s.path(() => range(8, 53).map((x) => P(x, real(x))), { c: 'violet', w: 5, dash: [6, 10] }).draw(1.6);
          s.label('也许是这样？', () => { const q = P(42, 60); return q; }, { size: 38, c: 'violet' }).show(0.4, { delay: 1.4 });
          s.at('ok', 0);
          const zone = s.rect(() => P(2, 0)[0] - 8, 90, () => P(8, 0)[0] - P(2, 0)[0] + 16, 470, { c: 'green', w: 4, fill: 0.16, glow: 0 });
          zone.show(0.5);
          zone.pulse(0.8, { by: 1.1, delay: 1 });
          s.label('有数据', () => [P(5, 0)[0] + 10, 595], { size: 36, c: 'green', weight: 700 }).show(0.3, { delay: 0.4 });
        },
        ask: { q: '一组点整整齐齐排在一条抛物线上，左右对称。它们的相关系数 r 是多少？', options: ['接近 1，排得多整齐', '0', '算不出来'], answer: 1, why: 'r 量的不是整齐不整齐，是像不像一条直线。看看它是怎么算的。' },
      },
      {
        title: 'r 只认直线',
        say: '点有多像一条直线，用相关系数 r 来量。[cross]从中心划个十字，[pos]落在右上和左下的，记正；[neg]落在另外两块的，记负。[r1]这组几乎全是正的，r 接近 1；[r2]这组多半是负的，r 小于 0。[r3]这组排成抛物线，左右两边一正一负，刚好抵消，r 是 0！不是没关系，是没有直线关系。',
        draw(s) {
          const R = rnd(11);
          const sets = [
            range(12).map((i) => {
              const x = -1.65 + i * 0.3;
              return [x, 0.85 * x + (R() - 0.5) * 0.75];
            }),
            range(12).map((i) => {
              const x = -1.65 + i * 0.3;
              return [x, -0.6 * x + (R() - 0.5) * 2.2];
            }),
            range(13).map((i) => {
              const x = -1.8 + i * 0.3;
              return [x, 0.95 * x * x - 1.45];
            }),
          ].map((pts) => {
            const mx = pts.reduce((t, p) => t + p[0], 0) / pts.length;
            const my = pts.reduce((t, p) => t + p[1], 0) / pts.length;
            return pts.map((p) => [p[0] - mx, p[1] - my]);
          });
          const CX = [225, 640, 1055];
          const CY = 280;
          const U = 88;
          const at = (k, [x, y]) => [CX[k] + x * U, CY - y * U];
          const dots = sets.map((pts, k) => pts.map((p) => s.dot(at(k, p), { r: 9, c: 'blue' })));
          s.at(0.1);
          dots.forEach((d, k) => s.group(d).pop(0.3, { gap: 0.04, delay: k * 0.5 }));
          s.at('cross', -0.2);
          const cr = CX.map((x) => [s.line([x - 175, CY], [x + 175, CY], { c: 'dim', w: 3, glow: 0 }), s.line([x, CY - 205], [x, CY + 205], { c: 'dim', w: 3, glow: 0 })]);
          s.group(cr).draw(0.5, { gap: 0.08 });
          const boxes = sets.map((pts, k) => pts.map((p) => {
            const [x, y] = at(k, p);
            const pos = p[0] * p[1] > 0;
            return { pos, r: s.rect(Math.min(x, CX[k]), Math.min(y, CY), Math.max(2, Math.abs(x - CX[k])), Math.max(2, Math.abs(y - CY)), { c: pos ? 'gold' : 'pink', w: 2, fill: 0.16, glow: 0 }) };
          }));
          const sign = [[1, 1, '+'], [-1, -1, '+'], [-1, 1, '−'], [1, -1, '−']].map(([a, b, t]) => s.label(t, [CX[0] + a * 140, CY - b * 170], { size: 64, c: t === '+' ? 'gold' : 'pink', weight: 700 }));
          s.at('pos', 0);
          s.group(sign.slice(0, 2)).pop(0.4, { gap: 0.4 });
          s.at('neg', 0);
          s.group(sign.slice(2)).pop(0.4, { gap: 0.4 });
          const show = (name, k) => {
            s.at(name, -0.2);
            s.group(boxes[k].map((b) => b.r)).show(0.3, { gap: 0.1 });
            s.group(dots[k]).pulse(0.4, { by: 1.4, gap: 0.1 });
            const v = corr(sets[k]);
            return s.label(`r = ${(Math.abs(v) < 1e-9 ? 0 : v).toFixed(2).replace('-', '−')}`, [CX[k], 555], { size: 64, c: k === 0 ? 'gold' : k === 1 ? 'pink' : 'green', weight: 700 });
          };
          show('r1', 0).pop(0.4, { delay: 1.5 });
          show('r2', 1).pop(0.4, { delay: 1.5 });
          const z = show('r3', 2);
          s.at('r3', 2.2);
          s.group(boxes[2].filter((b) => !b.pos).map((b) => b.r)).pulse(0.6, { by: 1.15 });
          s.group(boxes[2].filter((b) => b.pos).map((b) => b.r)).pulse(0.6, { by: 1.15, delay: 0.8 });
          z.pop(0.5, { delay: 2 });
          const para = s.path(range(61).map((i) => {
            const x = -1.8 + i * 0.06;
            const m = sets[2][0][1] - (0.95 * 1.8 * 1.8 - 1.45);
            return at(2, [x, 0.95 * x * x - 1.45 + m]);
          }), { c: 'green', w: 5 });
          para.draw(1, { delay: 3.4 });
        },
      },
      {
        title: '真正的推手',
        say: '回到冰淇淋。[t]把气温调一调：天一热，[up]冰淇淋卖得多，下河游泳的人也多；[down]天一冷，两样一起掉。是气温在推着它们走。[ban]不信，把冰淇淋全禁了，[same]溺水的人一个也不会少。[fin]点排成一条线，只说明两样东西一起变，不说明谁害了谁。',
        draw(s) {
          const t = s.num(8, { min: 0, max: 35, step: 1, label: '气温', fmt: (v) => `${Math.round(v)} 度` });
          const ban = s.num(0);
          const ice = () => (20 + 5 * t.v) * (1 - ban.v);
          const drown = () => 1 + 0.45 * t.v;
          const Y0 = 540;
          const tube = s.custom((ctx, { c }) => {
            const [x, y0, y1] = [640, 170, 470];
            ctx.fillStyle = c('ink', 0.1);
            ctx.strokeStyle = c('ink', 0.8);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.roundRect(x - 24, y0 - 20, 48, y1 - y0 + 30, 24);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = c('orange');
            ctx.beginPath();
            ctx.arc(x, y1 + 32, 48, 0, 7);
            ctx.fill();
            const h = 40 + (t.v / 35) * (y1 - y0 - 40);
            ctx.fillRect(x - 13, y1 - h, 26, h + 10);
          });
          s.at(0.05).group(tube).show(0.3);
          s.label(() => `${Math.round(t.v)}°C`, [640, 90], { size: 60, c: 'orange', weight: 700 }).show(0.3);
          const bars = [s.rect(270, () => Y0 - ice() * 1.95, 130, () => Math.max(1, ice() * 1.95), { c: 'blue', w: 4, fill: 0.45, glow: 0 }), s.rect(880, () => Y0 - drown() * 22, 130, () => drown() * 22, { c: 'violet', w: 4, fill: 0.45, glow: 0 })];
          s.group(s.line([220, Y0], [450, Y0], { c: 'dim', w: 3.5, glow: 0 }), s.line([830, Y0], [1060, Y0], { c: 'dim', w: 3.5, glow: 0 })).draw(0.5);
          s.group(bars).show(0.4, { gap: 0.2 });
          s.label('冰淇淋', [335, Y0 + 38], { size: 40, c: 'blue', weight: 700 }).show(0.3);
          s.label('溺水', [945, Y0 + 38], { size: 40, c: 'violet', weight: 700 }).show(0.3);
          s.at('t', 0);
          const push = [s.arrow([595, 330], [425, 330], { c: 'orange', w: 9 }), s.arrow([685, 330], [855, 330], { c: 'orange', w: 9 })];
          s.group(push).draw(0.7, { gap: 0.3 });
          s.at('up', -0.6);
          t.to(33, 1.8);
          s.group(push).signal(0.8, { gap: 0.15, delay: 1 });
          s.at('down', -0.1);
          t.to(3, 1.6);
          s.group(push).signal(0.8, { gap: 0.15, delay: 1.8 });
          t.to(30, 1.3, { delay: 2.6 });
          s.at('ban', 0.6);
          const cross = [s.line([280, 275], [390, 385], { c: 'red', w: 10 }), s.line([390, 275], [280, 385], { c: 'red', w: 10 })];
          s.group(cross).draw(0.25, { gap: 0.2 });
          ban.to(1, 0.8, { delay: 0.5 });
          push[0].dim(0.15, 0.4, { delay: 0.5 });
          s.at('same', 0.2);
          bars[1].pulse(0.8, { by: 1.12 });
          s.label('没变', [945, 110], { size: 46, c: 'violet', weight: 700 }).pop(0.4, { delay: 0.5 }).hide(0.4, { delay: s.span('same', 'fin') + 0.3 });
          s.at('fin', 0.2);
          s.group(cross).hide(0.3);
          ban.to(0, 0.7);
          push[0].undim(0.4);
          t.to(6, 1.3, { delay: 0.6 });
          t.to(32, 1.5, { delay: 2.1 });
          s.at('fin', 2.6);
          s.label('相关 ≠ 因果', [1030, 80], { size: 58, c: 'gold', weight: 700 }).pop(0.5);
        },
      },
    ],
  };
};
