// 两直线的位置关系与距离
// 核心画面：把走一步的小三角形转 90 度，横的竖起来、竖的躺下去还掉了头，斜率上下颠倒再变号；量距离时同一块面积算两次
export default ({ PI }) => {
  const rad = (d) => (d * PI) / 180;
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  const rot = ([x, y], t) => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t)];
  /** 扫地机器人：圆身子，前面有一道缝指着前进方向 */
  const robot = (g, pos, dir, r = 34) => g.custom((ctx, { P, c }) => {
    const [x, y] = P(pos());
    const t = -dir();
    ctx.translate(x, y);
    ctx.rotate(t);
    ctx.fillStyle = c('violet', 0.28);
    ctx.beginPath();
    ctx.arc(0, 0, r + 9, 0, 7);
    ctx.fill();
    ctx.fillStyle = 'rgb(22,24,56)';
    ctx.strokeStyle = c('violet');
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.62, -0.75, 0.75);
    ctx.stroke();
    ctx.fillStyle = c('gold');
    ctx.beginPath();
    ctx.arc(-r * 0.25, 0, r * 0.2, 0, 7);
    ctx.fill();
  });
  /** ax+by+c=0 在方框里的两个端点（画得很长，靠裁剪） */
  const lineOf = (f, k) => () => {
    const [a, b, c] = f();
    const q = a * a + b * b;
    return [(-a * c) / q + k * 30 * (b / Math.sqrt(q)), (-b * c) / q - k * 30 * (a / Math.sqrt(q))];
  };

  return {
    scenes: [
      {
        title: '左转 90 度',
        say: '扫地机器人沿着一条斜线往前走，[step]每一步，往右 3 格，往上 2 格。[wall]前面有堵墙，它得往左拐个直角弯。[q]拐弯以后，每一步该走右几格、上几格？',
        draw(s) {
          const g = s.plane({ x: [-7.4, 8.4], y: [-3.8, 4.2], box: [20, 5, 1240, 625], axes: false });
          const dots = g.swarm(16 * 8, { r: 3, c: 'faint', layout: (i) => [-7 + (i % 16), -3 + Math.floor(i / 16)] });
          s.at(0.1);
          dots.show(0.4);
          const u = [3, 2];
          const S = [-5, -3];
          const at = s.num(-0.4);
          const pos = () => [S[0] + u[0] * at.v, S[1] + u[1] * at.v];
          const h = Math.atan2(2, 3);
          const turn = s.num(0);
          g.line([S[0] - 1.2, S[1] - 0.8], pos, { c: 'gold', w: 6 }).show(0.3);
          const me = robot(g, pos, () => h + turn.v);
          me.show(0.5);
          at.to(0, 2, { ease: 'lin' });
          s.at('step');
          at.to(1, 1.7, { delay: 0.3 });
          const leg = (k) => [g.line([S[0] + 3 * k, S[1] + 2 * k], [S[0] + 3 * k + 3, S[1] + 2 * k], { c: 'blue', w: 7, label: '3', dir: 'down', lab: { size: 46 } }), g.line([S[0] + 3 * k + 3, S[1] + 2 * k], [S[0] + 3 * k + 3, S[1] + 2 * k + 2], { c: 'pink', w: 7, label: '2', dir: 'right', lab: { size: 46 } })];
          s.group(leg(0)).draw(0.7, { gap: 0.9, delay: 0.3 });
          s.at('wall', -0.2);
          at.to(2, 1.4);
          s.group(leg(1)).draw(0.5, { gap: 0.6 });
          // 墙和前进方向垂直，挡在正前方
          const w0 = [S[0] + 2.62 * 3, S[1] + 2.62 * 2];
          const n = [-2 / Math.sqrt(13), 3 / Math.sqrt(13)];
          g.line([w0[0] - 1.6 * n[0], w0[1] - 1.6 * n[1]], [w0[0] + 1.5 * n[0], w0[1] + 1.5 * n[1]], { c: 'red', w: 16 }).draw(0.6);
          const O = pos;
          g.line(O, () => [O()[0] + 2.4 * n[0], O()[1] + 2.4 * n[1]], { c: 'green', w: 5, dash: true, clip: true }).draw(0.9, { delay: 1.5 });
          g.right([w0[0], w0[1]], [1, 1], [1 + n[0], 1 + n[1]], { r: 58, c: 'ink' }).draw(0.5, { delay: 2.1 });
          s.at('q', -0.2);
          turn.to(PI / 2, 1);
          s.label('右 ?　上 ?', [960, 500], { size: 64, c: 'green' }).pop(0.5, { delay: 0.8 });
          me.pulse(0.6, { delay: 1 });
        },
        ask: { q: '原来每步是右 3、上 2。往左转 90 度以后，每一步是多少？', options: ['右 2，上 3', '左 2，上 3', '左 3，上 2'], answer: 1, why: '右 2、上 3 只是把两个数对调，画出来还是朝右上方，根本没转够 90 度。把小三角形整个转过去，就看清了。' },
      },
      {
        title: '把三角形转过去',
        say: '把走一步的小三角形抠出来，[spin]整个转 90 度。[h]原来横着的 3，竖了起来；[v]原来竖着的 2，躺了下去，还掉了个头，朝左。[res]所以新的一步，是左 2，上 3。[k]再看斜率：三分之二，变成负的二分之三，上下颠倒，再变个号。[prod]两个一乘，正好是负 1。[any]随便换个方向，乘积还是负 1。[none]只有横平竖直那一对例外：竖着的，压根没有斜率。',
        draw(s) {
          const g = s.plane({ x: [-4.1, 4.1], y: [-1.5, 4.4], box: [15, 15, 760, 610], axes: false });
          const R = Math.sqrt(13);
          const a0 = (Math.atan2(2, 3) * 180) / PI;
          const a = s.num(a0, { min: 0, max: 90, step: 1, label: '第一条直线的倾斜角', fmt: (v) => `${Math.round(v)}°` });
          const f = s.num(0);
          const u = () => [R * Math.cos(rad(a.v)), R * Math.sin(rad(a.v))];
          const O = [0, 0];
          const q = (p) => () => rot(p(), f.v);
          const [H, T] = [() => [u()[0], 0], u];
          s.at(0.1);
          const base = [g.line(() => u().map((v) => -0.42 * v), () => u().map((v) => 1.16 * v), { c: 'gold', w: 5 }), g.line(O, H, { c: 'blue', w: 8 }), g.line(H, T, { c: 'pink', w: 8 })];
          s.group(base).draw(0.6, { gap: 0.25 });
          const len = (v) => num(Math.abs(v));
          const l3 = g.label(() => (u()[0] < 0.3 ? '' : len(u()[0])), () => [u()[0] / 2, 0], { c: 'blue', dir: 'down', size: 44 });
          const l2 = g.label(() => (u()[1] < 0.3 ? '' : len(u()[1])), () => [u()[0], u()[1] / 2], { c: 'pink', dir: 'right', size: 44 });
          s.group(l3, l2).show(0.4, { delay: 0.7 });
          s.at('spin', -0.1);
          const big = [g.line(() => rot(u().map((v) => -0.36 * v), f.v), () => rot(u().map((v) => 1.16 * v), f.v), { c: 'green', w: 5 }), g.line(O, q(H), { c: 'blue', w: 8 }), g.line(q(H), q(T), { c: 'pink', w: 8 })];
          s.group(big).show(0.2);
          f.to(PI / 2, 2);
          s.group(base.slice(1)).dim(0.4, 0.5, { delay: 0.5 });
          g.right(T, O, () => rot(u(), PI / 2), { r: 34, c: 'ink' }).draw(0.5, { delay: 2 });
          s.at('h');
          big[1].pulse(1, { by: 1.9 });
          const m3 = g.label(() => (u()[0] < 0.3 ? '' : len(u()[0])), () => [0, u()[0] / 2], { c: 'blue', dir: 'right', size: 44 });
          m3.show();
          s.at('v');
          big[2].pulse(1, { by: 1.9 });
          const m2 = g.label(() => (u()[1] < 0.3 ? '' : `-${len(u()[1])}`.replace('-', '−')), () => [-u()[1] / 2, u()[0]], { c: 'pink', dir: 'up', size: 44 });
          m2.show(0.4, { delay: 0.9 });
          s.at('res');
          const r = s.label('左 2，上 3', [1010, 110], { size: 56 });
          r.pop();
          const start = () => Math.abs(a.v - a0) < 0.05;
          const k1 = s.tex(() => `\\gold{k_1}=${start() ? '\\frac{\\pink{2}}{\\blue{3}}' : a.v > 89.7 ? '\\text{不存在}' : num(Math.tan(rad(a.v)), 2)}`, [1010, 240], { size: 56 });
          const k2 = s.tex(() => `\\green{k_2}=${start() ? '\\frac{\\blue{3}}{\\pink{-2}}' : a.v < 0.3 ? '\\text{不存在}' : num(-1 / Math.tan(rad(a.v)), 2)}`, [1010, 370], { size: 56 });
          s.at('k');
          k1.show();
          k2.show(0.4, { delay: 1.6 });
          s.at('prod');
          const e = s.tex(() => (a.v < 0.3 || a.v > 89.7 ? '\\text{谈不上乘积}' : '\\gold{k_1}\\cdot\\green{k_2}=-1'), [1010, 510], { size: 64 });
          e.pop();
          s.at('any');
          r.hide(0.3);
          a.to(60, 1.3);
          a.to(18, 1.4, { delay: 1.4 });
          s.at('none', -0.2);
          a.to(0, 1.5);
          k2.pulse(0.9, { by: 1.2, delay: 1.6 });
          big[0].pulse(0.9, { by: 1.8, delay: 1.6 });
        },
      },
      {
        title: '平行，还是重合',
        say: '再看平行：方向一样，永远不碰头。这两条直线，系数里都藏着一个数 a。[slide]a 一变，两条线都在转。[m1]交点越跑越远，a 等于负 1，交点没了，平行！[go]接着变，a 等于 2，[m2]方向又一样了。[over]可这回，连和 y 轴的交点也并到一起，两条叠成了一条，这叫重合。[chk]所以算出两个 a，都得代回去看看，把重合的那个划掉。',
        draw(s) {
          const g = s.plane({ x: [-7.2, 7.2], y: [-6, 5.4], box: [20, 15, 770, 610], equal: true, xstep: 2, ystep: 2 });
          const a = s.num(0.4, { min: -2, max: 3, step: 0.1, label: '$a$', fmt: (v) => num(v) });
          const f1 = () => [a.v, 2, 6];
          const f2 = () => [1, a.v - 1, a.v * a.v - 1];
          const is = (v) => Math.abs(a.v - v) < 0.03;
          s.at(0.1);
          g.draw(0.6);
          const l1 = g.line(lineOf(f1, -1), lineOf(f1, 1), { c: 'gold', w: 9, clip: true });
          const l2 = g.line(lineOf(f2, -1), lineOf(f2, 1), { c: 'green', w: 5, clip: true });
          s.group(l1, l2).show(0.6, { gap: 0.4, delay: 0.3 });
          g.custom((ctx, { P, c }) => {
            if (is(-1) || is(2)) return;
            const [x, y] = [(2 * (a.v - 1)) / (a.v + 1), -(a.v * a.v + 2 * a.v + 3) / (a.v + 1)];
            if (Math.abs(x) > 7.2 || y > 5.4 || y < -6) return;
            const [X, Y] = P([x, y]);
            for (const [r, al] of [[26, 0.28], [12, 1]]) {
              ctx.fillStyle = c('pink', al);
              ctx.beginPath();
              ctx.arc(X, Y, r, 0, 7);
              ctx.fill();
            }
          }).show(0.4, { delay: 1 });
          // 两条线各自和 y 轴碰在哪儿：平行时隔着一段，重合时并成一个点
          const cut = () => -(a.v + 1);
          const gap = g.line([0, -3], () => [0, cut()], { c: 'violet', w: 12 });
          const c1 = g.dot([0, -3], { c: 'gold', r: 13 });
          const c2 = g.dot(() => [0, cut()], { c: 'green', r: 10 });
          const X = 1025;
          const y1 = s.tex('\\gold{ax+2y+6=0}', [X, 80], { size: 42 });
          const y2 = s.tex('\\green{x+(a-1)y+a^2-1=0}', [X, 150], { size: 37 });
          y1.show(0.4, { delay: 0.6 });
          y2.show(0.4, { delay: 1.2 });
          s.at(2.6);
          s.group(l1, l2).pulse(0.8, { by: 1.6, gap: 0.4 });
          s.at('slide', -2.6);
          s.group(y1, y2).pulse(0.8, { by: 1.12, gap: 0.7 });
          // 把 a 的值代进去以后的样子
          const term = (k, v, first) => (Math.abs(k) < 0.005 ? '' : `${k < 0 ? '-' : first ? '' : '+'}${v && Math.abs(Math.abs(k) - 1) < 0.005 ? '' : num(Math.abs(k), 2)}${v}`);
          const eq = (f) => {
            const [p, q, k] = f();
            const x = term(p, 'x', true);
            const y = term(q, 'y', !x);
            return `${x}${y}${term(k, '', false)}=0`;
          };
          s.at('slide', -0.2);
          s.tex(() => `a=${num(a.v, 2)}`, [X, 250], { size: 68 }).show();
          a.to(-0.6, Math.max(1.4, s.span('slide', 'm1') + 1));
          const n1 = s.tex(() => `\\gold{${eq(f1)}}`, [X, 335], { size: 46 });
          const n2 = s.tex(() => `\\green{${eq(f2)}}`, [X, 400], { size: 46 });
          s.group(n1, n2).show(0.4, { gap: 0.2, delay: 0.5 });
          s.group(y1, y2).dim(0.45, 0.5, { delay: 0.5 });
          const st = s.label(() => (is(-1) ? '平行' : is(2) ? '重合' : '相交'), [X, 485], { size: 60, c: 'pink' });
          st.show(0.4, { delay: 0.8 });
          s.at('m1', 1.2);
          a.to(-1, 1.2, { ease: 'out' });
          s.wait(1.2);
          st.pulse(0.8, { by: 1.3 });
          s.group(c1, c2).pop(0.4, { gap: 0.2 });
          gap.draw(0.6, { delay: 0.5 });
          const t1 = s.tex('a=-1', [900, 580], { size: 56 });
          t1.show();
          s.at('go');
          a.to(2, Math.max(1.5, s.span('go', 'm2')));
          s.at('m2', 0.3);
          const t2 = s.tex('a=2', [1150, 580], { size: 56 });
          t2.show();
          s.at('over', 0.6);
          s.group(c1, c2).pulse(0.9, { by: 2, gap: 0.3 });
          s.at('over', 2.6);
          st.pulse(0.9, { by: 1.3 });
          s.group(l1, l2).pulse(1, { by: 1.7, gap: 0.5 });
          s.at('chk', 0.4);
          s.group(n1, n2).pulse(0.9, { by: 1.15, gap: 0.4 });
          s.at('chk', 1.8);
          a.to(-1, 1.8);
          s.at('chk', 3.3);
          s.line([1085, 600], [1215, 560], { c: 'red', w: 7 }).draw(0.5);
          t2.dim(0.4);
          t1.color('green');
          t1.pulse(0.8, { by: 1.2, delay: 0.4 });
        },
      },
      {
        title: '面积算两次',
        say: '机器人要去墙边，离墙有多远？[perp]垂直过去最短，可这条斜线，坐标读不出来。[hor]那就先横着走到墙，好数，4 格；[ver]再竖着走到墙，3 格。[rs]墙上这一段，勾股一算，是 5。[a1]看这个直角三角形，用两条直角边算面积，3 乘 4 的一半；[a2]放倒了，用斜边算，5 乘 d 的一半。[d]同一块面积，所以 d 等于 12 除以 5，2.4。',
        draw(s) {
          const g = s.plane({ x: [-1.6, 6.4], y: [1.5, 7.3], box: [20, 15, 800, 610], axes: false });
          const P = [0, 3];
          const Rr = [4, 3];
          const Q = [0, 6];
          const F = [1.44, 4.92];
          s.at(0.1);
          const grid = g.swarm(9 * 6, { r: 3, c: 'faint', layout: (i) => [-1 + (i % 9) * 1, 2 + Math.floor(i / 9)] });
          grid.show(0.4);
          const wall = g.line([-1.5, 7.125], [6.4, 1.2], { c: 'gold', w: 11, clip: true });
          wall.draw(0.8);
          g.label('$3x+4y-24=0$', [4.55, 4.2], { size: 40, c: 'gold' }).show(0.4, { delay: 0.7 });
          robot(g, () => P, () => 0.93, 30).show(0.4, { delay: 0.3 });
          s.at('perp');
          const d = g.line(P, F, { c: 'green', w: 7 });
          d.draw(0.8);
          const rt = g.right(P, F, Rr, { r: 24, c: 'green' });
          rt.draw(0.4, { delay: 0.8 });
          g.label('$d$', [0.98, 3.92], { size: 48, c: 'green' }).show(0.4, { delay: 0.8 });
          s.at('hor');
          const h = g.line(P, Rr, { c: 'blue', w: 8 });
          h.draw(0.9);
          g.label('4', [2, 3], { size: 48, c: 'blue', dir: 'down' }).show(0.4, { delay: 0.8 });
          s.at('ver');
          const v = g.line(P, Q, { c: 'pink', w: 8 });
          v.draw(0.8);
          g.label('3', [0, 4.6], { size: 48, c: 'pink', dir: 'left' }).show(0.4, { delay: 0.7 });
          s.at('rs');
          const hy = g.line(Q, Rr, { c: 'violet', w: 11 });
          hy.draw(0.8);
          g.label('5', [2.35, 4.45], { size: 48, c: 'violet', dir: 'ur' }).show(0.4, { delay: 0.7 });
          s.at('a1');
          const T = g.poly([P, Rr, Q], { c: 'ink', w: 0, fill: 0 });
          T.show(0.1);
          T.fill(0.2, 0.5);
          s.group(h, v).pulse(0.9, { by: 1.8 });
          const e1 = s.tex('\\frac12\\cdot\\pink{3}\\cdot\\blue{4}', [1030, 200], { size: 62 });
          e1.show(0.5, { delay: 0.4 });
          s.at('a2');
          s.group(hy, d).pulse(0.9, { by: 1.8 });
          const e2 = s.tex('\\p{eq}{=}\\;\\frac12\\cdot\\violet{5}\\cdot\\green{d}', [1006, 330], { size: 62 });
          e2.part('eq').hidden();
          e2.show(0.5, { delay: 0.4 });
          s.at('d', -0.2);
          e2.part('eq').show(0.3);
          e2.part('eq').pulse(0.8, { by: 1.6 });
          const e = s.tex('\\green{d}=\\frac{12}{5}=2.4', [1030, 500], { size: 62 });
          s.at('d', 0.8);
          e.write(1);
          d.pulse(1, { by: 2, delay: 1 });
        },
      },
      {
        title: '代进去就知道',
        say: '这条路，可以一劳永逸。[sub]方程一边留 0，把 P 的坐标代进另一边，得到负 12。[div]再除以系数 3 和 4 凑出来的 5，大小就是距离。[near]P 往墙边靠，这个数跟着缩小；[zero]踩在墙上，正好是 0；[cross]穿过去，它变成了正的。[abs]正负只说在墙的哪一边，距离得取绝对值。[fin]转弯看系数，量距离，也看系数。',
        draw(s) {
          const g = s.plane({ x: [-2.6, 7.4], y: [-0.7, 7.1], box: [20, 15, 780, 610], equal: true, xstep: 1, ystep: 1 });
          const m = s.num(-2.4, { min: -3.6, max: 1.8, step: 0.1, label: '机器人的位置' });
          const F = [2.4, 4.2];
          const P = () => [F[0] + 0.6 * m.v, F[1] + 0.8 * m.v];
          const v = () => 3 * P()[0] + 4 * P()[1] - 24;
          s.at(0.1);
          g.draw(0.6);
          g.line([-2.6, 7.95], [7.4, 0.45], { c: 'gold', w: 9, clip: true }).draw(0.7, { delay: 0.2 });
          const dl = g.line(P, F, { c: 'green', w: 8 });
          dl.show(0.4, { delay: 0.6 });
          g.right(() => [F[0] - 0.6, F[1] - 0.8], F, [F[0] + 4, F[1] - 3], { r: 22, c: 'green' }).draw(0.4, { delay: 0.9 });
          robot(g, P, () => 0.927, 28).show(0.4, { delay: 0.3 });
          s.at('sub');
          g.label(() => `$(${num(P()[0], 2)},\\,${num(P()[1], 2)})$`, () => [P()[0], P()[1] + (m.v > 0.02 ? 0.85 : -0.85)], { size: 36, bg: true }).show();
          const t1 = s.tex('\\gold{3x+4y-24}', [1035, 110], { size: 56 });
          t1.show(0.4, { delay: 0.4 });
          const t2 = s.tex(() => `=${num(v(), 1)}`, [1035, 200], { size: 64, c: 'pink' });
          t2.show(0.4, { delay: 1.8 });
          s.at('div');
          const t3 = s.tex(() => `d=\\frac{|${num(v(), 1)}|}{\\sqrt{3^2+4^2}}=${num(Math.abs(v()) / 5, 2)}`, [1035, 370], { size: 52, c: 'green' });
          t3.show(0.5, { delay: 0.4 });
          dl.pulse(0.9, { by: 1.9, delay: 1.6 });
          s.at('near');
          m.to(-0.8, 1.6);
          s.at('zero', -0.2);
          m.to(0, 0.9);
          t2.pulse(0.7, { by: 1.25, delay: 0.9 });
          s.at('cross');
          m.to(1.6, 1.4);
          t2.pulse(0.7, { by: 1.25, delay: 1.3 });
          s.at('abs');
          m.to(-1.6, 2.2, { delay: 0.6 });
          const f = s.tex('d=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}', [1035, 545], { size: 50 });
          f.write(1.2, { delay: 0.8 });
          s.at('fin');
          s.group(t1, f).pulse(0.9, { by: 1.12 });
          m.to(-2.4, 1.6, { delay: 0.5 });
        },
      },
    ],
  };
};
