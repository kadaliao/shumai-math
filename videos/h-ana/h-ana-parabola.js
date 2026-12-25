// 抛物线
// 核心画面：把纸的底边一次次折到同一个点上，几十条折痕围出一条抛物线；折痕就是镜面，天上来的信号全都弹到这个点
export default ({ PI, range }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  // 纸：底边是准线 y=-1，点 F(0,1)，折痕围出 x^2=4y
  const F = [0, 1];
  const [L, R, B, T] = [-4.7, 4.7, -1, 5.3];
  const RECT = [[L, B], [R, B], [R, T], [L, T]];
  const crease = (q, x) => (q * x) / 2 - (q * q) / 4;
  const side = (q, [x, y]) => y - crease(q, x);
  /** 用折痕把纸切开，keep=1 留上面那块，-1 留带底边的那块 */
  const cut = (q, keep) => {
    const out = [];
    RECT.forEach((a, i) => {
      const b = RECT[(i + 1) % 4];
      const [u, v] = [side(q, a) * keep, side(q, b) * keep];
      if (u >= 0) out.push(a);
      if (u * v < 0) out.push([a[0] + ((b[0] - a[0]) * u) / (u - v), a[1] + ((b[1] - a[1]) * u) / (u - v)]);
    });
    return out;
  };
  /** 折痕在纸上的两个端点 */
  const seg = (q) => cut(q, 1).filter((p) => Math.abs(side(q, p)) < 1e-9);
  /** 绕折痕翻过去：phi 从 0 到 PI */
  const flip = (q, phi, p) => {
    const m = Math.hypot(1, q / 2);
    const d = side(q, p) / m;
    const k = (1 - Math.cos(phi)) * d;
    return [p[0] + (k * q) / 2 / m, p[1] - k / m];
  };
  /** marks：已经压出来的折痕，画在纸上、翻起来那块的下面 */
  const paper = (g, q, phi, marks = []) => g.custom((ctx, { P, c }) => {
    const face = (pts, fill, stroke, w = 3) => {
      if (pts.length < 3) return;
      ctx.beginPath();
      pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...P(p)));
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineJoin = 'round';
      ctx.strokeStyle = stroke;
      ctx.lineWidth = w;
      ctx.stroke();
    };
    const flat = phi.v < 0.01;
    const rest = flat ? RECT : cut(q.v, 1);
    face(rest, 'rgb(30,38,74)', c('dim'));
    ctx.save();
    ctx.beginPath();
    rest.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...P(p)));
    ctx.clip();
    for (const [m, on] of marks) {
      if (on.v < 0.01) continue;
      const [a, b] = seg(m);
      ctx.strokeStyle = c('green', Math.min(1, on.v));
      ctx.lineWidth = 6 * Math.max(1, on.v);
      ctx.beginPath();
      ctx.moveTo(...P(a));
      ctx.lineTo(...P(b));
      ctx.stroke();
    }
    ctx.restore();
    if (flat) return;
    face(cut(q.v, -1).map((p) => flip(q.v, phi.v, p)), phi.v > PI / 2 ? 'rgba(86,104,168,0.82)' : 'rgb(40,50,92)', c('ink', 0.8));
  });
  const lines = (g, qs, o = {}) => g.custom((ctx, { P, c, p }) => {
    ctx.strokeStyle = c('green', o.a ?? 0.75);
    ctx.lineWidth = o.w ?? 3;
    const n = qs.length * p;
    qs.forEach((q, i) => {
      if (i >= n) return;
      const [a, b] = seg(q);
      ctx.beginPath();
      ctx.moveTo(...P(a));
      ctx.lineTo(...P(b));
      ctx.stroke();
    });
  });
  const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

  return {
    scenes: [
      {
        title: '一张纸',
        say: '拿一张纸，[dot]在底边上方点一个点。[fold]把底边折上来，让它碰到这个点，压出一道折痕。[again]展开，换个地方再折，又是一道。[more]还是让底边碰到这个点，接着折。[q]要是折上几十道，这些折痕会围出什么形状？',
        draw(s) {
          const g = s.plane({ x: [-7.15, 7.15], y: [-1.6, 5.62], box: [20, 5, 1240, 628], axes: false });
          const q = s.num(2.6);
          const phi = s.num(0);
          s.at(0.1);
          const marks = [2.6, -1.7, -3.4, 0.6].map((m) => [m, s.num(0)]);
          paper(g, q, phi, marks).show(0.6);
          const edge = g.line([L, B], [R, B], { c: 'blue', w: 7 });
          s.at('dot', -0.6);
          edge.draw(0.8);
          s.at('dot', 0.3);
          const f = g.dot(F, { c: 'orange', r: 14 });
          f.pop();
          s.at('fold', -0.2);
          edge.hide(0.3);
          const Q = g.dot(() => flip(q.v, phi.v, [q.v, B]), { c: 'blue', r: 11 });
          Q.show(0.3);
          phi.to(PI, 1.6, { delay: 0.4 });
          s.at('fold', 2);
          f.pulse(0.7, { by: 1.6 });
          marks[0][1].to(1, 0.4, { delay: 0.6 });
          s.at('again', -0.3);
          phi.to(0, 0.9);
          q.to(-1.7, 0.7, { delay: 1 });
          phi.to(PI, 1.1, { delay: 1.8 });
          marks[1][1].to(1, 0.3, { delay: 2.9 });
          s.at('more', 0.1);
          phi.to(0, 0.6);
          q.to(-3.4, 0.4, { delay: 0.6 });
          phi.to(PI, 0.8, { delay: 1 });
          marks[2][1].to(1, 0.2, { delay: 1.8 });
          phi.to(0, 0.6, { delay: 2 });
          q.to(0.6, 0.4, { delay: 2.6 });
          phi.to(PI, 0.8, { delay: 3 });
          marks[3][1].to(1, 0.2, { delay: 3.8 });
          s.at('q', 0.2);
          phi.to(0, 0.9);
          Q.hide(0.3);
          marks.forEach(([, on], i) => {
            on.to(2, 0.4, { delay: 1 + i * 0.35 });
            on.to(1, 0.4, { delay: 1.45 + i * 0.35 });
          });
          s.label('?', [1180, 320], { size: 120, c: 'green', weight: 700 }).pop(0.5, { delay: 0.8 });
        },
        ask: { q: '折上几十道，折痕会围出什么形状？', options: ['一个尖尖的三角形', '一段圆弧', '一条抛物线'], answer: 2, why: '折痕每一道都是直的，围出来的边却是弯的，而且越往上越敞开。接着折折看。' },
      },
      {
        title: '折痕围出来的',
        say: '[go]一口气折四十道。[see]弯弯的一条，正是抛物线。[why]为什么？只看一道折痕。底边上的 Q，折过来盖住 F，[eq]所以折痕上随便哪点，到 Q 和到 F 都一样远。[p]从 Q 竖直往上，碰到折痕的这一点叫 P。[pq]PQ 就是 P 到底边的距离，[same]所以 P 到点 F，和到底边，一样远。[run]Q 沿着底边走，P 就把整条抛物线走了一遍。',
        draw(s) {
          const g = s.plane({ x: [-4.95, 4.95], y: [-1.6, 5.62], box: [10, 5, 860, 628], axes: false });
          const q = s.num(3, { min: -4.2, max: 4.2, step: 0.1, label: '折的位置', fmt: (v) => num(v) });
          const phi = s.num(0);
          const Q = () => [q.v, B];
          const P = () => [q.v, (q.v * q.v) / 4];
          s.at(0);
          const pp = paper(g, q, phi);
          pp.show(0.2);
          const many = lines(g, range(41).map((i) => -4.6 + i * 0.23), { w: 2.5, a: 0.6 });
          s.at('go');
          many.draw(2.4, { ease: 'lin' });
          s.at('see');
          const cv = g.curve((x) => (x * x) / 4, [-4.6, 4.6], { c: 'gold', w: 8 });
          cv.draw(1.3);
          s.at('why', 0.2);
          many.dim(0.1, 0.5);
          cv.dim(0.3, 0.5);
          const one = g.line(() => seg(q.v)[0], () => seg(q.v)[1], { c: 'green', w: 6 });
          one.draw(0.6, { delay: 0.3 });
          g.line([L, B], [R, B], { c: 'blue', w: 6 }).show(0.4);
          g.dot(F, { c: 'orange', r: 14, label: '$F$', dir: 'left', lab: { size: 44 } }).show();
          const dq = g.dot(() => flip(q.v, phi.v, Q()), { c: 'blue', r: 13 });
          dq.pop(0.4, { delay: 0.9 });
          const tq = g.label('$Q$', () => [q.v + 0.35, B + 0.38], { size: 44, c: 'blue' });
          tq.show(0.4, { delay: 1 });
          s.at('why', 2.6);
          phi.to(PI, 1.3);
          phi.to(0, 1, { delay: 2 });
          s.at('eq', -0.1);
          const m = s.num(1);
          const M = () => {
            const [a, b] = seg(q.v);
            return [a[0] + (b[0] - a[0]) * m.v, a[1] + (b[1] - a[1]) * m.v];
          };
          const w1 = g.line(M, F, { c: 'orange', w: 5 });
          const w2 = g.line(M, Q, { c: 'blue', w: 5 });
          const wm = g.dot(M, { c: 'ink', r: 11 });
          m.to(0.86, 0.01);
          s.group(w1, w2, wm).show(0.4);
          m.to(0.12, 2, { delay: 0.5 });
          m.to(0.5, 1.2, { delay: 2.6 });
          s.at('p', -0.2);
          s.group(w1, w2, wm).hide(0.3);
          g.line(Q, P, { c: 'blue', w: 7 }).draw(0.8, { delay: 0.3 });
          const dp = g.dot(P, { c: 'gold', r: 14 });
          dp.pop(0.4, { delay: 1 });
          g.label('$P$', () => [q.v + 0.45, (q.v * q.v) / 4 + (q.v < 0 ? 0.42 : 0.05)], { size: 46, c: 'gold' }).show(0.4, { delay: 1.1 });
          const X = 1070;
          s.at('pq', 0.3);
          s.tex(() => `\\blue{PQ}=${num((q.v * q.v) / 4 + 1, 2)}`, [X, 180], { size: 58 }).show();
          s.at('same');
          g.line(P, F, { c: 'orange', w: 7 }).draw(0.7);
          s.tex(() => `\\orange{PF}=${num(len(P(), F), 2)}`, [X, 290], { size: 58 }).show(0.4, { delay: 0.5 });
          cv.show(0.5);
          s.at('run', -0.2);
          q.to(-3.8, 3.4);
          q.to(2, 2, { delay: 3.6 });
        },
      },
      {
        title: '离两边一样远',
        say: '到一个定点，和到一条定直线，距离相等，这样的点连成抛物线。[f]定点叫焦点，[l]定直线叫准线。[o]原点放在正中间，离它们各一格，[eq]方程就是 x 的平方等于 4y。[num]看{$(4,4)$|4 逗号 4}这个点，到焦点多远？[down]别急着套距离公式，往下看，到准线是 5，[five]到焦点当然也是 5。[tip]见到焦点的距离，就换成准线的距离。',
        draw(s) {
          const g = s.plane({ x: [-4.95, 4.95], y: [-1.6, 5.62], box: [10, 5, 860, 628], equal: true, xstep: 1, ystep: 1, size: 26 });
          s.at(0.1);
          g.show(0.5);
          const cv = g.curve((x) => (x * x) / 4, [-4.6, 4.6], { c: 'gold', w: 7 });
          cv.draw(1.4, { delay: 0.2 });
          const u = s.num(-3.6, { min: -4, max: 4, step: 0.1, label: '点的横坐标', fmt: (v) => num(v) });
          const P = () => [u.v, (u.v * u.v) / 4];
          const Q = () => [u.v, B];
          s.at(1.2);
          const two = [g.line(P, F, { c: 'orange', w: 6 }), g.line(P, Q, { c: 'blue', w: 6 }), g.dot(P, { c: 'gold', r: 13 })];
          s.group(two).show(0.4);
          u.to(3, 3.4, { delay: 0.3 });
          s.at('f');
          const f = g.dot(F, { c: 'orange', r: 14, label: '焦点', dir: 'left', lab: { size: 40, gap: 16 } });
          f.pop();
          s.at('l', 0.2);
          g.line([-4.9, B], [4.9, B], { c: 'blue', w: 6 }).draw(0.6);
          g.label('准线', [-2.6, B], { size: 38, c: 'blue', dir: 'down', gap: 10 }).show(0.4, { delay: 0.3 });
          s.at('o', -0.2);
          s.group(two).hide(0.3);
          const up = g.brace([0, 0], F, { side: -1, c: 'orange', label: '1', lab: { size: 38 } });
          const dn = g.brace([0, B], [0, 0], { side: -1, c: 'blue', label: '1', lab: { size: 38 } });
          s.group(up, dn).draw(0.6, { gap: 0.4, delay: 0.3 });
          s.at('eq');
          s.group(up, dn).hide(0.3, { delay: 1.2 });
          const X = 1070;
          s.tex('x^2=4y', [X, 110], { size: 64, c: 'gold' }).write(1);
          s.at('num', -0.1);
          u.set(4);
          two[2].pop();
          g.label(() => `$(${num(u.v)},\\,${num(P()[1], 2)})$`, () => [u.v - 0.95 * Math.sign(u.v || 1), P()[1] + 0.5], { size: 40, c: 'gold' }).show(0.4, { delay: 0.2 });
          two[0].draw(0.7, { delay: 0.7 });
          const ask = s.tex('\\orange{?}', [X, 250], { size: 84 });
          ask.pop(0.4, { delay: 1.2 });
          s.at('down', 1);
          two[1].draw(0.9);
          s.at('down', 2.4);
          const e1 = s.tex(() => `\\blue{${num(P()[1], 2)}+1=${num(P()[1] + 1, 2)}}`, [X, 380], { size: 48 });
          e1.show();
          s.at('five', -0.1);
          ask.hide(0.2);
          s.tex(() => `\\orange{${num(P()[1] + 1, 2)}}`, [X, 250], { size: 90 }).pop();
          s.at('tip');
          s.tex('\\orange{PF}\\ \\Rightarrow\\ \\blue{PQ}', [X, 500], { size: 58 }).show(0.5, { delay: 0.5 });
          two[0].pulse(0.8, { by: 1.6, delay: 0.8 });
          two[1].pulse(0.8, { by: 1.6, delay: 2 });
        },
      },
      {
        title: '换一条路走',
        say: '这一招能省大力气。[a]碗口里再放一个点 A，P 在曲线上跑，[sum]到 A 的路，加上到焦点的路，什么时候最短？[hard]两段都在变，看不出来。[swap]把到焦点的那段，换成到准线的那段，[line]这下一目了然：从 A 走到底下这条线，直直落下去最近。[ans]一共 4 格，P 就在 A 的正下方。',
        draw(s) {
          const g = s.plane({ x: [-4.95, 4.95], y: [-1.6, 5.62], box: [10, 5, 860, 628], equal: true, xstep: 1, ystep: 1, size: 26, grid: false });
          const A = [2, 3];
          const u = s.num(-2.6, { min: -3, max: 4, step: 0.1, label: 'P 的横坐标', fmt: (v) => num(v) });
          const P = () => [u.v, (u.v * u.v) / 4];
          const Q = () => [u.v, B];
          s.at(0);
          g.show(0.3);
          g.curve((x) => (x * x) / 4, [-4.6, 4.6], { c: 'gold', w: 6, a: 0.8 }).show(0.3);
          g.line([-4.9, B], [4.9, B], { c: 'blue', w: 6 }).show(0.3);
          g.dot(F, { c: 'orange', r: 14, label: '$F$', dir: 'ul', lab: { size: 44, gap: 8 } }).show(0.3);
          s.at('a', 0.4);
          g.dot(A, { c: 'pink', r: 14, label: '$A$', dir: 'up', lab: { size: 46, gap: 14 } }).pop();
          const pa = g.line(P, A, { c: 'pink', w: 7 });
          const pf = g.line(P, F, { c: 'orange', w: 7 });
          const pq = g.line(P, Q, { c: 'blue', w: 7 });
          const dp = g.dot(P, { c: 'gold', r: 14 });
          s.at('a', 1.7);
          dp.pop();
          u.to(-1.4, 1.2);
          s.at('sum');
          pa.draw(0.7);
          pf.draw(0.7, { delay: 1 });
          const X = 1070;
          const tot = () => len(P(), A) + P()[1] + 1;
          s.label('一共走', [X, 110], { size: 38, c: 'dim' }).show(0.4, { delay: 1.4 });
          s.tex(() => tot().toFixed(2), [X, 200], { size: 92, c: 'green' }).show(0.4, { delay: 1.4 });
          s.at('hard', -0.6);
          u.to(3.4, 2.4);
          u.to(-0.6, 1.6, { delay: 2.5 });
          s.at('swap', 0.4);
          pf.pulse(0.6, { by: 1.6 });
          pq.draw(0.9, { delay: 0.7 });
          pf.dim(0.22, 0.6, { delay: 1.2 });
          s.tex('\\orange{PF}=\\blue{PQ}', [X, 340], { size: 56 }).show(0.5, { delay: 1 });
          s.at('line', 0.6);
          const plumb = g.line(A, [2, B], { c: 'green', w: 14, a: 0.35 });
          plumb.draw(1.1);
          u.to(2, Math.max(2.2, s.span('line', 'ans') - 1), { delay: 0.6 });
          s.at('ans');
          s.tex('3+1=4', [X, 470], { size: 64, c: 'green' }).pop();
          dp.pulse(0.8, { by: 1.6, delay: 0.6 });
        },
      },
      {
        title: '一口锅',
        say: '抛物线绕着轴转一圈，就是卫星锅。[ray]信号从天上直直落下来，碰到锅面一弹，[focus]全都奔向焦点，还是同时到。[deep]锅越深，焦点越低。[pit]那{$y=2x^2$|y 等于 2 倍 x 的平方}，焦点在哪儿？[bad]张口就说二分之一，可信号不在那儿碰头。[fix]得先把 x 的平方单独放一边，y 前面的系数再除以 4，八分之一。[fin]一张纸，一个点，折几十道，折出来的就是这口锅。',
        draw(s) {
          const g = s.plane({ x: [-2.72, 2.72], y: [-0.4, 3.6], box: [10, 5, 860, 632], axes: false });
          const a = s.num(0.25, { min: 0.15, max: 2, step: 0.05, label: '$y=ax^2$ 里的 $a$', fmt: (v) => num(v, 2) });
          const D = s.num(0);
          const h = () => 1 / (4 * a.v);
          const TOP = 3.55;
          const wide = () => Math.min(2.5, Math.sqrt(3.2 / a.v));
          s.at(0);
          g.curve((x) => a.v * x * x, [() => -wide(), wide], { c: 'gold', w: 12, n: 160 }).draw(1.1);
          g.dot(() => [0, h()], { c: 'orange', r: 15 }).pop(0.4, { delay: 0.8 });
          const path = (x, d) => {
            const y = a.v * x * x;
            const l1 = TOP - y;
            const l2 = y + h();
            if (d <= l1) return [x, TOP - Math.max(0, d)];
            const k = Math.min(1, (d - l1) / l2);
            return [x * (1 - k), y + (h() - y) * k];
          };
          const RAY = range(12).map((i) => ((i + 0.5) / 12) * 2 - 1);
          const rays = g.custom((ctx, { P, c }) => {
            ctx.lineJoin = 'round';
            for (const r of RAY) {
              const x = r * wide() * 0.94;
              const y = a.v * x * x;
              const now = path(x, D.v);
              ctx.strokeStyle = c('green', 0.55);
              ctx.lineWidth = 3.5;
              ctx.beginPath();
              ctx.moveTo(...P([x, TOP]));
              if (D.v > TOP - y) ctx.lineTo(...P([x, y]));
              ctx.lineTo(...P(now));
              ctx.stroke();
              ctx.fillStyle = c('green');
              ctx.beginPath();
              ctx.arc(...P(now), 7, 0, 7);
              ctx.fill();
            }
          });
          s.at('ray', 0.1);
          rays.show(0.1);
          D.to(4.55, Math.max(3, s.span('ray', 'deep') - 0.8), { ease: 'lin' });
          // 都到焦点以后，路程往大里放，拖动时才不会有光停在半路
          const X = 1070;
          s.at('focus', 0.6);
          s.tex(() => `y=${num(a.v, 2)}\\,x^2`, [X, 90], { size: 56, c: 'gold' }).show();
          s.at('deep', -0.1);
          D.to(12, 0.01);
          a.to(0.8, 1.6);
          s.at('pit', 0.2);
          a.to(2, 1.8);
          s.at('bad', 0.3);
          const wrong = g.dot([0, 0.5], { c: 'red', r: 13 });
          wrong.pop();
          const tw = g.label('$\\frac12$', [0.95, 0.5], { size: 56, c: 'red' });
          const lw = g.line([0.12, 0.5], [0.8, 0.5], { c: 'red', w: 3, dash: true });
          s.group(lw, tw).show(0.4, { gap: 0.2, delay: 0.2 });
          const x1 = g.line([-0.13, 0.37], [0.13, 0.63], { c: 'red', w: 7 });
          const x2 = g.line([-0.13, 0.63], [0.13, 0.37], { c: 'red', w: 7 });
          s.group(x1, x2).draw(0.4, { delay: 1.6, gap: 0.2 });
          s.at('fix', 0.2);
          s.tex(() => `x^2=\\blue{${num(1 / a.v, 2)}}\\,y`, [X, 220], { size: 60 }).write(1);
          s.at('fix', 2.4);
          s.tex(() => `\\blue{${num(1 / a.v, 2)}}\\div4=\\orange{${num(h(), 3)}}`, [X, 345], { size: 46 }).show();
          const tr = g.label('$\\frac18$', [-0.8, 0.14], { size: 56, c: 'orange' });
          const lr = g.line([-0.1, 0.125], [-0.65, 0.125], { c: 'orange', w: 3, dash: true });
          s.group(lr, tr).show(0.4, { gap: 0.2, delay: 1 });
          s.tex(() => `\\orange{F\\left(0,\\,${num(h(), 3)}\\right)}`, [X, 460], { size: 56 }).show(0.5, { delay: 1.2 });
          s.at('fin', -0.1);
          s.group(wrong, x1, x2, tw, lw, tr, lr).hide(0.3);
          a.to(0.25, 1.8);
          D.to(0, 0.01, { delay: 1.8 });
          D.to(4.55, 3, { delay: 1.9, ease: 'lin' });
          D.to(12, 0.01, { delay: 4.92 });
        },
      },
    ],
  };
};
