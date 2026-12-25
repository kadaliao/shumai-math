// 导数与函数零点
// 核心画面：一束水平的光上下移动，照在起伏的曲线上，光点从一个变三个再变一个；光点两两并掉的那一刻，正好擦过山顶或谷底
export default ({ PI, range, clamp, lerp }) => {
  const CUR = 'blue'; // 曲线
  const RAY = 'gold'; // 水平线
  const HIT = 'orange'; // 交点
  const GATE = 'pink'; // 关口
  const f = (x) => x ** 3 - 3 * x;
  const E = Math.E;
  const num = (v, d = 2) => String(+v.toFixed(d) || 0);

  /** x³−3x=a 的实根，从小到大（公式解） */
  const roots = (a) => {
    if (Math.abs(a) > 2) {
      const q = Math.sqrt(a * a / 4 - 1);
      return [Math.cbrt(a / 2 + q) + Math.cbrt(a / 2 - q)];
    }
    const t = Math.acos(clamp(a / 2, -1, 1)) / 3;
    return [2 * Math.cos(t + (2 * PI) / 3), 2 * Math.cos(t - (2 * PI) / 3), 2 * Math.cos(t)].sort((x, y) => x - y);
  };
  const count = (a) => (Math.abs(Math.abs(a) - 2) < 0.006 ? 2 : Math.abs(a) < 2 ? 3 : 1);

  const q = (x) => Math.log(x) / x;
  const bis = (fn, lo, hi) => {
    const s = Math.sign(fn(lo));
    for (let i = 0; i < 80; i++) {
      const m = (lo + hi) / 2;
      if (Math.sign(fn(m)) === s) lo = m;
      else hi = m;
    }
    return (lo + hi) / 2;
  };
  const TOP = 1 / E;
  /** ln x / x = a 的根：左边一个、右边一个（没有就是 null） */
  const left = (a) => (a > TOP + 1e-9 ? null : bis((x) => q(x) - a, 0.05, E));
  const right = (a) => (a > TOP + 1e-9 || a <= 0 ? null : bis((x) => q(x) - a, E, 1e7));
  const count2 = (a) => (Math.abs(a - TOP) < 0.0006 ? 1 : a > TOP ? 0 : a > 0 ? 2 : 1);

  /** 光线左端的灯 */
  const lamp = (s, p) => s.custom((ctx, { c }) => {
    const [x, y] = p();
    ctx.fillStyle = c(RAY, 0.25);
    ctx.beginPath();
    ctx.arc(x + 6, y, 24, 0, PI * 2);
    ctx.fill();
    ctx.fillStyle = c(RAY);
    ctx.beginPath();
    ctx.roundRect(x - 34, y - 13, 36, 26, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + 2, y - 13);
    ctx.lineTo(x + 14, y - 19);
    ctx.lineTo(x + 14, y + 19);
    ctx.lineTo(x + 2, y + 13);
    ctx.fill();
  }, { c: RAY });

  /** 一组最多 3 个交点 */
  const hits = (g, a, r = 13) => range(3).map((i) => g.dot(() => {
    const z = roots(a());
    return [z[Math.min(i, z.length - 1)], a()];
  }, { c: HIT, r }));

  return {
    scenes: [
      {
        title: '数一数光点',
        say: '{$x^3$|x 的立方}减 3 x 等于 1，有几个实数根？先别急着解。[road]把左边画成一条起伏的山路，[ray]右边是高度为 1 的一束光。[hit]光碰到山路几次，就有几个根：一、二、三。[up]现在把光束慢慢往上抬。[q]抬得够高，光点只剩一个。变的那一刻，会发生什么？',
        draw(s) {
          const g = s.plane({ x: [-2.7, 2.7], y: [-3.7, 3.7], box: [70, 20, 760, 610], xstep: 1, ystep: 1 });
          const a = s.num(1);
          s.at(0);
          const eq = s.tex('\\blue{x^3-3x}=\\gold{1}', [640, 270], { size: 76 });
          eq.show(0.4);
          s.at(2.2);
          const w = s.label('几个根？', [640, 410], { size: 60 });
          w.pop(0.4);
          w.pulse(0.8, { by: 1.2, delay: 1.2 });
          s.at('road', -1);
          w.hide(0.3);
          eq.move([410, -160], 0.9);
          eq.scale(0.8, 0.9);
          g.show(0.4, { delay: 0.3 });
          s.at('road', -0.1);
          g.curve(f, [-2.3, 2.3], { c: CUR, w: 7 }).draw(1.8);
          s.at('ray', -0.1);
          lamp(s, () => g.P([-2.62, a.v])).show(0.3);
          g.line(() => [-2.5, a.v], () => [2.7, a.v], { c: RAY, w: 5 }).draw(0.8, { delay: 0.2 });
          s.at('hit', 1.6);
          const d = hits(g, () => a.v);
          s.group(d).pop(0.4, { gap: 0.45 });
          const n = s.num(0);
          range(3).forEach((i) => n.to(i + 1, 0.05, { delay: 0.2 + i * 0.45 }));
          s.tex(() => `\\orange{${Math.round(n.v)}}`, [1050, 380], { size: 150 }).show(0.3);
          s.label('个光点', [1050, 490], { size: 44, c: HIT }).show(0.3);
          s.at('up', -0.1);
          eq.dim(0.3);
          a.to(1.5, Math.max(2, s.span('up', 'q')), { ease: 'io' });
          s.at('q', 0.6);
          a.to(1.72, 3.4, { ease: 'io' });
          s.at('q', 2.4);
          s.label('？', [1050, 230], { size: 100, weight: 700, c: GATE }).pop(0.5);
        },
        ask: { q: '光束继续往上抬，三个光点怎么变成一个？', options: ['左边那个先单独消失', '右边那个先单独消失', '左边两个撞到一起，再一同消失', '三个同时撞到一起'], answer: 2, why: '光束从山头的两侧往上爬，两侧的光点在山顶碰头。' },
      },
      {
        title: '两道关口',
        say: '往上抬，[close]左边两个光点越靠越近，[two]到高度 2，在山顶撞成一个。[one]再高一点，只剩右边一个。[down]往下放，[neg]到负 2，右边两个在谷底撞上。[gate]山顶和谷底的高度，就是两道关口：[in3]夹在中间，三个根；[on2]正好擦上，两个；[out1]跑到外面，一个。',
        draw(s) {
          const g = s.plane({ x: [-2.7, 2.7], y: [-3.7, 3.7], box: [70, 20, 760, 610], xstep: 1, ystep: 1 });
          const a = s.num(1.5, { min: -3.4, max: 3.4, step: 0.05, label: '光束的高度 $a$', fmt: (v) => num(v) });
          s.at(0);
          g.show(0.3);
          g.curve(f, [-2.33, 2.33], { c: CUR, w: 7 }).show(0.3);
          // 右侧的计数条
          const B = 940;
          const bar = (lo, hi, k, off, m) => {
            s.at(m, off);
            const p = [B, g.P([0, hi])[1]];
            s.rect(p[0], p[1], 56, (hi - lo) * (g.uy ?? g.u), { c: k === 3 ? 'green' : 'dim', fill: k === 3 ? 0.5 : 0.25, w: 2, glow: 0 }).show(0.5);
            s.label(`$${k}$ 个`, [B + 106, g.P([0, (lo + hi) / 2])[1]], { size: 42, c: k === 3 ? 'green' : 'dim' }).show(0.5);
          };
          const gates = [2, -2].map((y) => g.line([-2.4, y], [2.7, y], { c: GATE, w: 3, dash: true }));
          const tops = [[-1, 2], [1, -2]].map((p) => g.dot(p, { c: GATE, r: 20 }));
          lamp(s, () => g.P([-2.62, a.v])).show(0.3);
          g.line(() => [-2.5, a.v], () => [2.7, a.v], { c: RAY, w: 5 }).show(0.3);
          s.group(hits(g, () => a.v)).show(0.3);
          s.line(() => g.P([2.7, a.v]), () => [B + 56, g.P([0, a.v])[1]], { c: RAY, w: 3, dash: true, a: 0.6 }).show(0.3);
          const cnt = s.label(() => `$${count(a.v)}$ 个根`, () => [1182, clamp(g.P([0, a.v])[1], 50, 600)], { size: 54, c: HIT });
          s.at(0.1);
          cnt.show(0.3);
          s.at('close', -0.8);
          a.to(1.9, 1.7);
          s.at('two', 0);
          a.to(2, 0.9);
          tops[0].pop(0.5, { delay: 0.9 });
          gates[0].draw(0.8, { delay: 1 });
          s.at('one', -0.1);
          a.to(2.7, 1.2);
          s.at('down', -0.2);
          a.to(-1.3, Math.max(1.2, s.span('down', 'neg')));
          s.at('neg', 0.1);
          a.to(-2, 0.9);
          tops[1].pop(0.5, { delay: 0.9 });
          gates[1].draw(0.8, { delay: 1 });
          s.at('gate', 0);
          s.group(tops).pulse(0.9, { by: 1.6 });
          s.at('gate', 1.3);
          s.label('$2$', [B - 20, g.P([0, 2])[1]], { dir: 'left', size: 40, c: GATE, gap: 6 }).show(0.4);
          s.label('$-2$', [B - 20, g.P([0, -2])[1]], { dir: 'left', size: 40, c: GATE, gap: 6 }).show(0.4);
          a.to(-0.4, 1.4);
          bar(-1.97, 1.97, 3, 0, 'in3');
          s.at('in3');
          a.to(1.2, 1.4);
          s.at('on2', -0.2);
          a.to(2, 0.9);
          s.group([2, -2].map((y) => s.label('$2$ 个', [B + 106, g.P([0, y])[1]], { size: 40, c: GATE }))).show(0.4);
          bar(2.03, 3.6, 1, 0, 'out1');
          bar(-3.6, -2.03, 1, 0.1, 'out1');
          s.at('out1', -0.2);
          a.to(3, 1);
          a.to(0.3, 1.6, { delay: 1.4 });
        },
      },
      {
        title: '剪成三段',
        say: '关口不用猜，[der]让导数等于 0：x 是正负 1，高度是负 2 和 2。[cut]在这两处剪开，山路成了三段，[mono]每段只升或只降。[once]光束和同一段，最多碰一次。[cross]一头在光束下面，一头在上面，中间连着，就一定碰上。[sum]三段加起来，就是根的个数。',
        draw(s) {
          const a = s.num(0.8, { min: -3.2, max: 3.2, step: 0.05, label: '光束的高度 $a$', fmt: (v) => num(v) });
          const gap = s.num(0);
          const U = 70; // 纵向每单位像素
          const UX = 150;
          const cy = 320;
          const Y = (y) => cy - y * U;
          const segs = [
            { r: [-2.2, -1], off: -150, c: 'green', name: '升' },
            { r: [-1, 1], off: 0, c: 'violet', name: '降' },
            { r: [1, 2.2], off: 150, c: 'green', name: '升' },
          ];
          const X = (i, x) => 640 + x * UX + segs[i].off * gap.v;
          s.at(0);
          const paths = segs.map((sg, i) => s.path(() => range(61).map((k) => {
            const x = lerp(sg.r[0], sg.r[1], k / 60);
            return [X(i, x), Y(f(x))];
          }), { c: CUR, w: 7 }));
          s.group(paths).show(0.4);
          const ends = [[0, -1], [1, -1], [1, 1], [2, 1]].map(([i, x]) => s.dot(() => [X(i, x), Y(f(x))], { c: GATE, r: 13 }));
          s.at('der', -0.2);
          const e1 = s.tex("f'(x)=3x^2-3=0", [290, 66], { size: 48 });
          e1.show(0.4);
          s.group(ends).pop(0.4, { delay: 1.6 });
          const tg = [s.line([640 - UX - 90, Y(2)], [640 - UX + 90, Y(2)], { c: GATE, w: 5 }), s.line([640 + UX - 90, Y(-2)], [640 + UX + 90, Y(-2)], { c: GATE, w: 5 })];
          s.group(tg).draw(0.6, { delay: 1.8, gap: 0.3 });
          const lb = [s.label('$(-1,2)$', [640 - UX, Y(2)], { dir: 'up', size: 40, c: GATE, gap: 18 }), s.label('$(1,-2)$', [640 + UX, Y(-2)], { dir: 'down', size: 40, c: GATE, gap: 18 })];
          s.group(lb).show(0.4, { delay: 2.4 });
          s.at('cut', -0.1);
          s.group(tg, lb, e1).hide(0.4);
          gap.to(1, 1.2, { delay: 0.2 });
          s.at('mono', -0.1);
          paths.forEach((p, i) => p.color(segs[i].c, 0.4, { delay: i * 0.3 }));
          const names = segs.map((sg, i) => s.label(sg.name, () => [X(i, [-1.45, 0, 1.45][i]), 52], { size: 52, c: sg.c }));
          s.group(names).show(0.4, { gap: 0.3 });
          s.at('once', -0.3);
          lamp(s, () => [80, Y(a.v)]).show(0.3);
          s.line(() => [96, Y(a.v)], () => [1230, Y(a.v)], { c: RAY, w: 5 }).draw(0.7);
          // 每段的光点与记号
          const has = [() => a.v <= 2, () => Math.abs(a.v) < 1.999, () => a.v >= -2];
          const pick = [(z) => z[0], (z) => z[1] ?? z[0], (z) => z[z.length - 1]];
          segs.forEach((sg, i) => {
            const on = () => has[i]();
            s.custom((ctx, { c }) => {
              if (!on()) return;
              const x = X(i, clamp(pick[i](roots(a.v)), sg.r[0], sg.r[1]));
              ctx.fillStyle = c(HIT, 0.3);
              ctx.beginPath();
              ctx.arc(x, Y(a.v), 24, 0, PI * 2);
              ctx.fill();
              ctx.fillStyle = c(HIT);
              ctx.beginPath();
              ctx.arc(x, Y(a.v), 13, 0, PI * 2);
              ctx.fill();
            }, { c: HIT }).show(0.4, { delay: 0.6 + i * 0.2 });
            s.label(() => (on() ? '碰到一次' : ''), () => [X(i, [-1.45, 0, 1.5][i]), 602], { size: 42, c: HIT }).show(0.4, { delay: 0.8 + i * 0.2 });
            s.label(() => (on() ? '' : '没碰到'), () => [X(i, [-1.45, 0, 1.5][i]), 602], { size: 42, c: 'dim' }).show(0.4, { delay: 0.8 + i * 0.2 });
          });
          s.at('once', 1.6);
          a.to(-1.4, 1.6);
          s.at('cross', 0);
          a.to(1.3, 1.6);
          ends.slice(1, 3).forEach((e, i) => e.pulse(0.8, { by: 1.9, delay: 1.6 + i * 0.6 }));
          paths[1].pulse(0.9, { by: 1.8, delay: 2.9 });
          s.at('sum', -0.2);
          a.to(2.8, 1.8);
          a.to(0.4, 1.5, { delay: 2.4 });
        },
      },
      {
        title: '只碰到一次？',
        say: '换一个：{$\\ln x$|自然对数 x}等于 a 乘 x，有几个根？[sep]两边除以 x，让 a 单独站一边，又是一条曲线、一束光。[peak]求导一算，山顶在 x 等于 e，[h]高约 0.37。[ray]光束放在 0.2，比山顶低，[hit]左边碰到一次。[q]真的只有一个根吗？',
        draw(s) {
          const g = s.plane({ x: [0, 8.6], y: [-0.42, 0.56], box: [90, 150, 1120, 480], xstep: 1, ystep: 0.2 });
          const a = s.num(0.46);
          s.at(0);
          g.show(0.4);
          const e1 = s.tex('\\ln x=\\gold{a}x', [640, 80], { size: 72 });
          e1.show(0.4);
          s.at('sep', 0.6);
          const e2 = s.tex('\\blue{\\dfrac{\\ln x}{x}}=\\gold{a}', [640, 76], { size: 56 });
          e1.hide(0.3);
          e2.show(0.5, { delay: 0.3 });
          s.at('sep', 2.6);
          g.curve(q, [0.72, 8.6], { c: CUR, w: 7 }).draw(1.6);
          s.at('peak', 0.6);
          g.dot([E, TOP], { c: GATE, r: 15 }).pop(0.4);
          g.line([E - 0.8, TOP], [E + 0.8, TOP], { c: GATE, w: 5 }).draw(0.5, { delay: 0.3 });
          g.line([E, 0], [E, TOP], { c: GATE, w: 3, dash: true }).draw(0.6, { delay: 0.8 });
          g.label('$e$', [E, 0], { dir: 'dr', size: 44, c: GATE, gap: 8 }).show(0.4, { delay: 1 });
          s.at('h', 0);
          g.label('$\\frac1e\\approx0.37$', [E, TOP], { dir: 'up', size: 48, c: GATE, gap: 20 }).show(0.4);
          s.at('ray', -0.3);
          lamp(s, () => g.P([0.03, a.v])).show(0.3);
          g.line(() => [0.15, a.v], () => [8.6, a.v], { c: RAY, w: 5 }).draw(0.7);
          a.to(0.2, 1.3, { delay: 0.6 });
          s.at('hit');
          const d = g.dot(() => [left(a.v) ?? E, a.v], { c: HIT, r: 14 });
          d.pop(0.4);
          g.label('$1.3$', [left(0.2), 0.2], { dir: 'dr', size: 44, c: HIT, gap: 16 }).show(0.4, { delay: 0.3 });
          s.at('q');
          const w = s.label('？', [1150, 225], { size: 90, weight: 700, c: HIT });
          w.pop(0.5);
          w.pulse(0.9, { by: 1.3, delay: 0.9 });
        },
        ask: { q: '$\\dfrac{\\ln x}{x}=0.2$ 有几个根？', options: ['1 个，图上只碰到一次', '2 个，另一个在画面外面', '3 个', '没法判断'], answer: 1, why: '画面右边的边框，不是曲线的尽头。把画面拉远看看。' },
      },
      {
        title: '尾巴在画面外',
        say: '[zoom]把画面往右拉远。[found]第二个光点，躲在 12.7。[low]光束放低到 0.1，它跑到 35.8。[tail]这条尾巴越垂越低，却永远在 0 上面，光束只要比 0 高一丝，迟早再碰一次。[zero]降到 0 或者更低，就只剩左边一个。[trap]光算山顶不够，还得看清两头往哪里走。',
        draw(s) {
          const g = s.plane({ x: [0, 1], y: [-0.42, 0.56], box: [90, 60, 1120, 570], ticks: false, grid: false, xstep: 2, ystep: 0.2 });
          const a = s.num(0.2, { min: -0.2, max: 0.5, step: 0.01, label: '光束的高度 $a$', fmt: (v) => num(v) });
          const R = s.num(8.6);
          const X = (x) => x / R.v;
          s.at(0);
          g.show(0.3);
          range(8).forEach((i) => {
            const x = (i + 1) * 5;
            g.line(() => [X(x), -0.012], () => [X(x), 0.012], { c: 'dim', w: 3, clip: true }).show(0.3);
            g.label(() => (X(x) <= 0.985 ? `$${x}$` : ''), () => [Math.min(1, X(x)), 0], { dir: 'down', size: 30, c: 'dim', gap: 14 }).show(0.3);
          });
          const cur = g.path(() => range(220).map((i) => {
            const x = 0.72 * (R.v / 0.72) ** (i / 219);
            return [X(x), q(x)];
          }), { c: CUR, w: 7 });
          cur.show(0.3);
          g.dot(() => [X(E), TOP], { c: GATE, r: 12 }).show(0.3);
          g.label('$\\frac1e$', () => [X(E), TOP], { dir: 'up', size: 44, c: GATE, gap: 30 }).show(0.3);
          lamp(s, () => g.P([0.004, a.v])).show(0.3);
          g.line(() => [0.018, a.v], () => [1, a.v], { c: RAY, w: 5 }).show(0.3);
          s.label(() => `$a=${num(a.v, Math.abs(a.v) < 0.01 ? 4 : 2)}$`, [1120, 40], { size: 46, c: RAY }).show(0.3);
          const mark = (z) => s.custom((ctx, { c, p }) => {
            const x = z();
            if (x == null || x > R.v) return;
            const [u, v] = g.P([X(x), a.v]);
            ctx.fillStyle = c(HIT, 0.3);
            ctx.beginPath();
            ctx.arc(u, v, 25, 0, PI * 2);
            ctx.fill();
            ctx.fillStyle = c(HIT);
            ctx.beginPath();
            ctx.arc(u, v, 14, 0, PI * 2);
            ctx.fill();
          }, { c: HIT });
          mark(() => left(a.v)).show(0.3);
          mark(() => right(a.v)).show(0.3);
          s.at('zoom', -0.1);
          R.to(16, 2.2);
          s.at('found', 0.2);
          const say = () => {
            const n = count2(a.v);
            const r = right(a.v);
            if (n === 2) return r > R.v ? `$2$ 个：另一个在 $${Math.round(r)}$，画面外` : `$2$ 个：另一个在 $${r.toFixed(1)}$`;
            return n ? '只有 $1$ 个' : '一个也没有';
          };
          s.label(say, [740, 585], { size: 56, c: HIT }).show(0.4);
          s.at('low', -0.2);
          R.to(42, 2.4);
          a.to(0.1, 2, { delay: 0.9 });
          s.at('tail', -0.2);
          cur.pulse(1, { by: 1.6 });
          a.to(0.03, 3, { delay: 1.4 });
          a.to(0.01, 1.8, { delay: 4.8 });
          s.at('zero', 0);
          a.to(0, 0.9);
          a.to(-0.2, 1.5, { delay: 1.6 });
          s.at('trap', 0.2);
          a.to(0.45, 1.9);
          a.to(0.15, 2, { delay: 2.7 });
        },
      },
      {
        title: '转着的直线',
        say: '要是不除以 x，[rot]右边的光束，就成了左边绕原点转的直线，[same]两边的光点一起多、一起少。[tan]刚好擦过时，左边是切线，右边是山顶，a 都是 e 分之一。[ans]再大，没有根；[mid]在 0 和它之间，两个。[back]数根就这么数：找准关口，看清两头，再数光点。',
        draw(s) {
          const a = s.num(0.2, { min: -0.15, max: 0.55, step: 0.01, label: '$a$', fmt: (v) => num(v) });
          const M = 21;
          const L = s.plane({ x: [-0.6, M], y: [-1.8, 4.4], box: [40, 100, 580, 520], ticks: false, xstep: 5, ystep: 1 });
          const G = s.plane({ x: [-0.6, M], y: [-0.36, 0.62], box: [670, 100, 580, 520], ticks: false, xstep: 5, ystep: 0.2 });
          s.at(0);
          G.show(0.3);
          G.curve(q, [0.765, M], { c: CUR, w: 6 }).show(0.3);
          G.line(() => [0, a.v], () => [M, a.v], { c: RAY, w: 5 }).show(0.3);
          s.at(0.8);
          L.show(0.4);
          const ln = L.curve(Math.log, [0.166, M], { c: CUR, w: 6 });
          ln.draw(1);
          s.at('rot', -0.1);
          L.line([0, 0], () => {
            const k = a.v > 4.4 / M ? 4.4 / a.v : a.v < -1.8 / M ? -1.8 / a.v : M;
            return [k, k * a.v];
          }, { c: RAY, w: 5 }).draw(0.7);
          L.dot([0, 0], { c: RAY, r: 9 }).show(0.3);
          s.label('$\\blue{\\ln x}$ 和 $\\gold{ax}$', [330, 60], { size: 46 }).show(0.4, { delay: 0.4 });
          s.label('$\\blue{\\dfrac{\\ln x}{x}}$ 和 $\\gold{a}$', [960, 52], { size: 40 }).show(0.4, { delay: 0.4 });
          a.to(0.3, 1.2, { delay: 0.8 });
          s.at('same', -0.2);
          const pt = (g, fy, z) => s.custom((ctx, { c }) => {
            const x = z();
            if (x == null || x > M) return;
            const [u, v] = g.P([x, fy(x)]);
            ctx.fillStyle = c(HIT, 0.3);
            ctx.beginPath();
            ctx.arc(u, v, 23, 0, PI * 2);
            ctx.fill();
            ctx.fillStyle = c(HIT);
            ctx.beginPath();
            ctx.arc(u, v, 13, 0, PI * 2);
            ctx.fill();
          }, { c: HIT });
          s.group([[L, Math.log], [G, q]].flatMap(([g, fy]) => [pt(g, fy, () => left(a.v)), pt(g, fy, () => right(a.v))])).show(0.4);
          a.to(0.19, 1.1, { delay: 0.4 });
          a.to(0.32, 1.2, { delay: 1.7 });
          s.label(() => {
            const n = count2(a.v);
            return n === 2 && right(a.v) > M ? '$2$ 个根，一个在画面外' : n ? `$${n}$ 个根` : '没有根';
          }, [975, 575], { size: 48, c: HIT, bg: true }).show(0.4);
          s.at('tan', -0.1);
          a.to(TOP, 1.2);
          const tp = [L.dot([E, 1], { c: GATE, r: 20 }), G.dot([E, TOP], { c: GATE, r: 20 })];
          s.group(tp).pop(0.5, { delay: 1.2, gap: 0.8 });
          G.label('$\\frac1e$', [E, TOP], { dir: 'up', size: 44, c: GATE, gap: 34 }).show(0.4, { delay: 2.4 });
          s.at('ans', -0.3);
          a.to(0.52, 1);
          s.at('mid', -0.3);
          a.to(0.22, 1.2);
          s.at('back', -0.3);
          a.to(TOP, 1.4);
          s.group(tp).pulse(0.9, { by: 1.5, delay: 1.6 });
          a.to(0.55, 1.4, { delay: 2.8 });
          a.to(0.25, 1.8, { delay: 4.4 });
        },
      },
    ],
  };
};
