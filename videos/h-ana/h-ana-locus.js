// 轨迹方程与定点定值
// 核心画面：梯子贴着墙往下滑，正中间的灯在黑屋子里划出一段往外鼓的圆弧；直角三角板绕着顶点转，连线乱晃，却总穿过同一个点
export default ({ PI, range }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  const RAD = PI / 180;
  const LEN = 6;
  const top = (a) => [0, LEN * Math.sin(a * RAD)];
  const foot = (a) => [LEN * Math.cos(a * RAD), 0];
  /** 离梯脚 d 的那一点 */
  const lampAt = (a, d) => [(LEN - d) * Math.cos(a * RAD), d * Math.sin(a * RAD)];
  /** 墙和地：两条粗线，外侧画斜纹 */
  const room = (g, X = 8, Y = 6.5) => g.custom((ctx, { P, c }) => {
    const [ox, oy] = P([0, 0]);
    const [ex] = P([X, 0]);
    const [, ey] = P([0, Y]);
    ctx.strokeStyle = c('dim', 0.35);
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let y = ey; y < oy; y += 26) {
      ctx.moveTo(ox - 5, y);
      ctx.lineTo(ox - 25, y + 20);
    }
    for (let x = ox + 6; x < ex; x += 26) {
      ctx.moveTo(x, oy + 5);
      ctx.lineTo(x - 20, oy + 25);
    }
    ctx.stroke();
    ctx.strokeStyle = c('dim');
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(ox, ey);
    ctx.lineTo(ox, oy);
    ctx.lineTo(ex, oy);
    ctx.stroke();
  });
  /** 梯子：两根边、几道横档 */
  const ladder = (g, a) => g.custom((ctx, { P, c }) => {
    const [A, B] = [P(top(a.v)), P(foot(a.v))];
    const m = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const n = [(-(B[1] - A[1]) / m) * 13, ((B[0] - A[0]) / m) * 13];
    ctx.strokeStyle = c('ink', 0.85);
    ctx.lineCap = 'round';
    ctx.lineWidth = 6;
    ctx.beginPath();
    for (const k of [-1, 1]) {
      ctx.moveTo(A[0] + n[0] * k, A[1] + n[1] * k);
      ctx.lineTo(B[0] + n[0] * k, B[1] + n[1] * k);
    }
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 1; i < 12; i++) {
      const [x, y] = [A[0] + ((B[0] - A[0]) * i) / 12, A[1] + ((B[1] - A[1]) * i) / 12];
      ctx.moveTo(x - n[0], y - n[1]);
      ctx.lineTo(x + n[0], y + n[1]);
    }
    ctx.stroke();
  });
  const VIEW = { x: [-1.05, 8.2], y: [-0.62, 6.65], box: [15, 5, 800, 628], axes: false };
  // y^2=4x 上，直角边斜率是 k 时的两个交点
  const pa = (k) => [4 / (k * k), 4 / k];
  const pb = (k) => [4 * k * k, -4 * k];

  return {
    scenes: [
      {
        title: '梯子滑下去',
        say: '一架梯子靠在墙上，[lamp]正中间绑了一盏小灯。[slip]梯脚往外一滑，整架梯子贴着墙，溜到了地上。[again]扶起来，关掉屋里的灯，再滑一次。[q]黑暗里，这盏小灯会划出一条什么样的亮线？',
        draw(s) {
          const g = s.plane({ ...VIEW, x: [-4.2, 10.1], box: [20, 5, 1240, 628] });
          const a = s.num(78);
          s.at(0.1);
          const rm = room(g, 9.2);
          const ld = ladder(g, a);
          s.group(rm, ld).show(0.6, { gap: 0.3 });
          s.at('lamp');
          const lamp = g.dot(() => lampAt(a.v, 3), { c: 'gold', r: 17 });
          lamp.pop();
          lamp.pulse(0.9, { by: 1.6, delay: 0.8 });
          s.at('slip', 0.2);
          a.to(4, Math.max(2, s.span('slip', 'again') - 0.6), { ease: 'in' });
          s.at('again');
          a.to(78, 1.3);
          s.group(rm, ld).dim(0.16, 0.8, { delay: 1.5 });
          s.at('q', 0.2);
          a.to(66, 2.6, { ease: 'in' });
          s.label('什么线 ?', [1010, 130], { size: 64, c: 'gold' }).pop(0.5, { delay: 0.5 });
        },
        ask: { q: '梯子滑到底，中间那盏灯划出的亮线是什么样？', options: ['朝墙角凹进去的弯线', '一条直直的斜线', '往外鼓出来的弯线'], answer: 2, why: '梯子扫过的边缘是凹的，很容易把灯也猜成凹的。放完再看。' },
      },
      {
        title: '往外鼓的弧',
        say: '[go]往外鼓的！而且是一段圆弧。[why]梯子、墙和地，围出一个直角三角形，[half]灯在斜边的中点，它到墙角的距离，正好是斜边的一半。[const]梯子长 6，一直不变，这一半就一直是 3，[circ]离墙角永远 3，可不就是圆。[range]不过要小心，方程写成整个圆，就画多了：灯可不会穿墙入地，[only]真正的轨迹，只有这四分之一圈。',
        draw(s) {
          const g = s.plane({ x: [-3.35, 6.45], y: [-0.95, 6.65], box: [15, 5, 810, 628], axes: false });
          const a = s.num(66, { min: 0, max: 90, step: 1, label: '梯子和地面的角', fmt: (v) => `${num(v, 0)}°` });
          const M = () => lampAt(a.v, 3);
          s.at(0);
          const rm = room(g, 6.3);
          const ld = ladder(g, a);
          s.group(rm, ld).show(0.01);
          s.group(rm, ld).dim(0.16, 0.01);
          const from = s.num(66);
          const trail = g.param((t) => lampAt(t, 3), [() => a.v, () => from.v], { c: 'gold', w: 9 });
          trail.show(0.01);
          const lamp = g.dot(M, { c: 'gold', r: 15 });
          lamp.show(0.1);
          s.at('go', -0.2);
          from.to(90, 0.4);
          a.to(0, 2.6, { ease: 'lin' });
          s.at('go', 2.5);
          const arc = g.param((t) => lampAt(t, 3), [0, 90], { c: 'gold', w: 9 });
          arc.show(0.1);
          trail.hide(0.1);
          s.at('why', -0.1);
          s.group(rm, ld).show(0.6);
          a.to(50, 1.6);
          const tri = g.poly(() => [[0, 0], foot(a.v), top(a.v)], { c: 'blue', w: 4, fill: 0.16 });
          tri.draw(1.2, { delay: 1.4 });
          g.right(() => foot(a.v), [0, 0], () => top(a.v), { r: 24 }).draw(0.4, { delay: 2.2 });
          s.at('half', 0.6);
          const om = g.line([0, 0], M, { c: 'green', w: 8 });
          om.draw(0.8);
          const lo = g.label('3', () => {
            const k = a.v < 45 ? -0.36 : 0.36;
            return [M()[0] / 2 + k * Math.sin(a.v * RAD), M()[1] / 2 - k * Math.cos(a.v * RAD)];
          }, { size: 48, c: 'green' });
          lo.show(0.4, { delay: 2 });
          const X = 1050;
          s.at('const', -0.2);
          tri.hide(0.4);
          s.tex('\\green{OM}=\\frac{6}{2}=\\green{3}', [X, 130], { size: 58 }).write(1);
          a.to(20, 1.4);
          a.to(75, 2, { delay: 1.5 });
          s.at('circ', 0.4);
          s.tex('\\gold{x^2+y^2=9}', [X, 270], { size: 58 }).show();
          s.at('range', 0.4);
          const more = g.arc([0, 0], 3, PI / 2, PI + 0.3, { c: 'red', w: 7 });
          more.draw(1.3);
          const low = g.arc([0, 0], 3, 0, -0.3, { c: 'red', w: 7 });
          low.draw(0.4, { delay: 1.3 });
          s.at('range', 3);
          const x1 = g.line([-2.6, 2.65], [-1.7, 1.75], { c: 'red', w: 8 });
          const x2 = g.line([-2.6, 1.75], [-1.7, 2.65], { c: 'red', w: 8 });
          s.group(x1, x2).draw(0.3, { gap: 0.2 });
          a.to(35, 2);
          s.at('only', -0.1);
          s.group(more, low, x1, x2).hide(0.5);
          s.tex('x\\ge0,\\ y\\ge0', [X, 360], { size: 50, c: 'red' }).show(0.5, { delay: 0.4 });
          arc.pulse(1, { by: 1.6, delay: 0.8 });
          a.to(60, 1.6, { delay: 0.6 });
        },
      },
      {
        title: '灯往下挪',
        say: '灯不绑在正中间呢？[move]往下挪一挪，弧线就被压扁，成了一段椭圆。[up]灯上面那截长 4，横坐标就是 4 倍{$\\cos\\theta$|余弦西塔}；[lo]下面那截长 2，纵坐标就是 2 倍{$\\sin\\theta$|正弦西塔}。[elim]正弦余弦，平方一加等于 1，角就消掉了，[eq]剩下的正是椭圆方程。[rule]谁带着点动，就用谁来表示它，再把它消掉，这是求轨迹最常用的一招。',
        draw(s) {
          const g = s.plane(VIEW);
          const a = s.num(60);
          const d = s.num(3, { min: 1, max: 5, step: 0.5, label: '灯离梯脚多远', fmt: (v) => num(v) });
          const M = () => lampAt(a.v, d.v);
          const e = () => LEN - d.v;
          s.at(0);
          room(g).show(0.3);
          const ld = ladder(g, a);
          ld.show(0.3);
          const old = g.param((t) => lampAt(t, 3), [0, 90], { c: 'dim', w: 4, dash: true });
          old.show(0.3);
          const cv = g.param((t) => lampAt(t, d.v), [0, 90], { c: 'gold', w: 8 });
          cv.show(0.3);
          const lamp = g.dot(M, { c: 'gold', r: 16 });
          lamp.show(0.3);
          s.at(0.6);
          a.to(40, 1.4);
          s.at('move', -0.2);
          d.to(2, 1.5);
          a.to(15, 1.2, { delay: 1.6 });
          a.to(52, 1.4, { delay: 2.9 });
          s.at('up', -0.1);
          ld.dim(0.3, 0.4);
          old.hide(0.6);
          g.line(() => top(a.v), M, { c: 'blue', w: 9 }).draw(0.7);
          g.label(() => num(e()), () => [M()[0] / 2 + 0.36, (top(a.v)[1] + M()[1]) / 2 + 0.36], { size: 44, c: 'blue' }).show(0.4, { delay: 0.4 });
          g.line(() => [0, M()[1]], M, { c: 'blue', w: 5, dash: true }).draw(0.6, { delay: 1.1 });
          const X = 1050;
          s.tex(() => `x=\\blue{${num(e())}}\\cos\\theta`, [X, 110], { size: 56 }).show(0.5, { delay: 1.6 });
          s.at('lo', -0.1);
          g.line(M, () => foot(a.v), { c: 'pink', w: 9 }).draw(0.7);
          g.label(() => num(d.v), () => [(foot(a.v)[0] + M()[0]) / 2 + 0.36, M()[1] / 2 + 0.36], { size: 44, c: 'pink' }).show(0.4, { delay: 0.4 });
          g.line(() => [M()[0], 0], M, { c: 'pink', w: 5, dash: true }).draw(0.6, { delay: 1.1 });
          s.tex(() => `y=\\pink{${num(d.v)}}\\sin\\theta`, [X, 200], { size: 56 }).show(0.5, { delay: 1.6 });
          g.angle(() => top(a.v), () => foot(a.v), [0, 0], { r: 46, c: 'green', label: '$\\theta$', lab: { size: 38 } }).draw(0.5, { delay: 0.6 });
          s.at('elim');
          s.tex('\\cos^2\\theta+\\sin^2\\theta=1', [X, 320], { size: 46, c: 'green' }).write(1.2);
          a.to(25, 2.4);
          s.at('eq');
          s.tex(() => `\\frac{x^2}{\\blue{${num(e() * e(), 2)}}}+\\frac{y^2}{\\pink{${num(d.v * d.v, 2)}}}=1`, [X, 460], { size: 58, c: 'gold' }).show();
          s.at('rule');
          a.to(70, 2.4);
          d.to(4.5, 1.8, { delay: 2.6 });
          a.to(45, 1.6, { delay: 4.4 });
        },
      },
      {
        title: '总穿过同一个点',
        say: '再看一件怪事。[par]一条抛物线，[sq]一块直角三角板，直角顶在原点上。[ab]两条直角边，和抛物线各碰一个点，连起来。[turn]三角板一转，这条连线跟着乱晃，忽陡忽平。[trail]把它晃过的影子都留下来看看，[fix]全都穿过同一个点！',
        draw(s) {
          const g = s.plane({ x: [-1.3, 14.4], y: [-6.3, 6.3], box: [10, 5, 860, 632], equal: true, xstep: 2, ystep: 2, size: 26 });
          const w = s.num(52, { min: 32, max: 58, step: 1, label: '三角板转到', fmt: (v) => `${num(v, 0)}°` });
          const k = () => Math.tan(w.v * RAD);
          const A = () => pa(k());
          const B = () => pb(k());
          s.at(0.1);
          g.show(0.4);
          s.at('par', -0.4);
          g.param((t) => [(t * t) / 4, t], [-6.2, 6.2], { c: 'gold', w: 7 }).draw(1.2);
          s.at('sq', 0.2);
          const set = g.poly(() => {
            const [c, q] = [Math.cos(w.v * RAD), Math.sin(w.v * RAD)];
            return [[0, 0], [3.4 * c, 3.4 * q], [3.4 * q, -3.4 * c]];
          }, { c: 'violet', w: 4, fill: 0.25 });
          set.show(0.5);
          const l1 = g.line([0, 0], A, { c: 'violet', w: 5 });
          const l2 = g.line([0, 0], B, { c: 'violet', w: 5 });
          s.group(l1, l2).draw(0.8, { delay: 0.7 });
          g.right(A, [0, 0], B, { r: 30 }).draw(0.4, { delay: 1.2 });
          s.at('ab', 0.2);
          s.group(g.dot(A, { c: 'orange', r: 13 }), g.dot(B, { c: 'orange', r: 13 })).pop(0.4, { gap: 0.4 });
          const ab = g.line(A, B, { c: 'blue', w: 8 });
          ab.draw(0.9, { delay: 1.6 });
          s.at('turn', -0.2);
          w.to(36, 1.6);
          w.to(56, 1.8, { delay: 1.7 });
          const ghosts = range(33, 58, 2.5).map((v) => {
            const q = Math.tan(v * RAD);
            return g.line(pa(q), pb(q), { c: 'blue', w: 3, a: 0.5, glow: 0 });
          });
          s.at('trail', -0.2);
          s.group(set, l1, l2).dim(0.25, 0.5);
          s.group(ghosts).show(0.25, { gap: 0.18 });
          w.to(34, 2.2);
          s.at('fix');
          const f = g.dot([4, 0], { c: 'green', r: 16 });
          f.pop();
          f.pulse(1, { by: 2, delay: 0.6 });
          s.tex('\\green{(4,\\,0)}', [1060, 200], { size: 90 }).pop(0.5, { delay: 0.6 });
          w.to(50, 1.6, { delay: 0.6 });
          s.label('A、B 怎么跑都行', [1060, 330], { size: 38, c: 'orange' }).show(0.4, { delay: 1.6 });
        },
      },
      {
        title: '先猜，再证',
        say: '考试碰上它，先猜：[sym]三角板摆正，两点上下对称，连线竖直，正好在 4。[prove]猜出来还得证。[n]设连线是{$x=ty+n$|x 等于 t 乘 y，加 n}，代进抛物线，[prod]两个纵坐标的积是负 4n，两个横坐标的积是 n 的平方。[perp]要成直角，两个积加起来得是 0，n 只能是 4。[t]连线怎么歪，全由 t 管，可 t 早就消没了。[fin]滑梯子，转三角板，看着都在动，找到那个不动的，题就解开了。',
        draw(s) {
          const g = s.plane({ x: [-1.3, 14.4], y: [-6.3, 6.3], box: [10, 5, 860, 632], equal: true, xstep: 2, ystep: 2, size: 26 });
          const n = s.num(4, { min: 1, max: 7, step: 0.5, label: '$n$（穿过横轴的位置）', fmt: (v) => num(v) });
          const t = s.num(0.35);
          const ys = () => {
            const q = Math.sqrt(4 * t.v * t.v + 4 * n.v);
            return [2 * t.v + q, 2 * t.v - q];
          };
          const A = () => [ys()[0] ** 2 / 4, ys()[0]];
          const B = () => [ys()[1] ** 2 / 4, ys()[1]];
          const deg = () => {
            const [a, b] = [A(), B()];
            return ((Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])) * 180) / PI;
          };
          s.at(0);
          g.show(0.3);
          g.param((q) => [(q * q) / 4, q], [-6.2, 6.2], { c: 'gold', w: 6 }).show(0.3);
          const l1 = g.line([0, 0], A, { c: 'violet', w: 5 });
          const l2 = g.line([0, 0], B, { c: 'violet', w: 5 });
          const ab = g.line(A, B, { c: 'blue', w: 8 });
          const dots = [g.dot(A, { c: 'orange', r: 13 }), g.dot(B, { c: 'orange', r: 13 })];
          s.group(l1, l2, ab, ...dots).show(0.3);
          s.at('sym', -0.2);
          t.to(0, 1.5);
          const f = g.dot(() => [n.v, 0], { c: 'green', r: 14 });
          f.pop(0.4, { delay: 2.4 });
          s.at('sym', 2.6);
          g.label(() => `$${num(n.v)}$`, () => [n.v + (t.v > 0.02 ? -0.5 : 0.5), 0.55], { size: 44, c: 'green' }).show();
          const X = 1060;
          s.at('prove');
          ab.pulse(0.8, { by: 1.5 });
          s.at('n', 0.1);
          s.tex('x=\\pink{t}\\,y+\\green{n}', [X, 90], { size: 58 }).write(1);
          t.to(0.5, 1.4, { delay: 1 });
          s.at('prod');
          s.tex('y_1y_2=-4\\green{n}', [X, 190], { size: 50 }).show(0.5, { delay: 0.6 });
          s.tex('x_1x_2=\\green{n}^2', [X, 265], { size: 50 }).show(0.5, { delay: 2.6 });
          s.at('perp', -0.3);
          n.to(1.5, 1.2);
          const sum = s.tex(() => `\\green{n}^2-4\\green{n}=${num(n.v * n.v - 4 * n.v, 2)}`, [X, 370], { size: 50 });
          sum.show(0.4);
          const st = s.label(() => `∠AOB = ${Math.round(deg())}°`, [X, 450], { size: 44, c: 'violet' });
          st.show(0.4, { delay: 0.3 });
          n.to(6.5, 1.4, { delay: 1.4 });
          n.to(4, 1, { delay: 3 });
          sum.pulse(0.8, { by: 1.2, delay: 4 });
          s.at('t', -0.1);
          t.to(-0.5, 1.6);
          t.to(0.45, 1.7, { delay: 1.8 });
          s.tex(() => (Math.abs(n.v - 4) < 0.02 ? '\\green{\\text{总过 }(4,\\,0)}' : '\\red{\\text{不是直角}}'), [X, 550], { size: 58 }).pop();
          s.at('fin', -0.2);
          // 右下角把梯子也请回来：绿的都是不动的
          const h = s.plane({ x: [-0.6, 6.6], y: [-0.5, 6.5], box: [590, 395, 230, 224], axes: false });
          const a = s.num(75);
          const mini = [room(h, 6.4, 6.3), h.param((q) => lampAt(q, 3), [0, 90], { c: 'gold', w: 5 }), h.line(() => top(a.v), () => foot(a.v), { c: 'ink', w: 6 }), h.line([0, 0], () => lampAt(a.v, 3), { c: 'green', w: 6 }), h.dot(() => lampAt(a.v, 3), { c: 'gold', r: 9 })];
          s.group(mini).show(0.5);
          a.to(15, 2.2, { delay: 0.4 });
          a.to(60, 1.8, { delay: 4.4 });
          s.at('fin', 0.6);
          t.to(-0.35, 2, { delay: 1 });
          t.to(0.3, 2, { delay: 3.4 });
          f.pulse(1, { by: 1.8, delay: 4 });
        },
      },
    ],
  };
};
