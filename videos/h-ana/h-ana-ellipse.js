// 椭圆
// 核心画面：在椭圆形大厅的一点小声说话，声音四散撞墙，又同时挤到另一点；因为每条路都是同一根绳子的长度
export default ({ PI, TAU, range }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  const F1 = [-3, 0];
  const F2 = [3, 0];
  const E = (t, a = 5, b = 4) => [a * Math.cos(t), b * Math.sin(t)];
  const mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  /** 从左焦点朝 w 方向出发，撞到墙的那一点 */
  const wall = (w) => {
    const r = 16 / (5 - 3 * Math.cos(w));
    return [F1[0] + r * Math.cos(w), r * Math.sin(w)];
  };
  /** 走了 D 那么远以后，这束声音在哪儿 */
  const ray = (w, D) => {
    const P = wall(w);
    const r = len(F1, P);
    return D <= r ? mix(F1, P, D / r) : mix(P, F2, Math.min(1, (D - r) / (10 - r)));
  };
  const DIRS = range(120).map((i) => ((i + 0.5) / 120) * TAU);
  /** 一圈声音：每束一个亮点，拖一小段尾巴 */
  const sound = (g, D) => g.custom((ctx, { P, c }) => {
    ctx.lineCap = 'round';
    for (const w of DIRS) {
      const d = D.v;
      if (d <= 0) continue;
      const [x, y] = P(ray(w, d));
      const [u, v] = P(ray(w, Math.max(0, d - 0.45)));
      ctx.strokeStyle = c('green', 0.35);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(u, v);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.fillStyle = c('green');
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, 7);
      ctx.fill();
    }
  });
  /** 小人 */
  const man = (g, p, col) => g.custom((ctx, { P, c }) => {
    const [x, y] = P(p);
    ctx.fillStyle = c(col);
    ctx.beginPath();
    ctx.arc(x, y - 20, 15, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - 25, y + 28);
    ctx.quadraticCurveTo(x - 25, y, x, y);
    ctx.quadraticCurveTo(x + 25, y, x + 25, y + 28);
    ctx.closePath();
    ctx.fill();
  });
  const HALL = { x: [-6.6, 6.6], y: [-4.3, 4.3], box: [20, 5, 1240, 628], axes: false };

  return {
    scenes: [
      {
        title: '一句悄悄话',
        say: '一座椭圆形的大厅，墙是光溜溜的。[man]有个人站在这一点，小声说了一句话。[go]声音往四面八方散开，[wall]有的马上撞墙，有的走了老远才撞上，各自弹回来。[q]这些声音，最后会跑到哪儿去？',
        draw(s) {
          const g = s.plane(HALL);
          const D = s.num(0);
          s.at(0.1);
          const w = g.param((t) => E(t), [0, TAU], { c: 'gold', w: 14 });
          w.draw(1.8);
          s.at('man', 0.2);
          man(g, F1, 'orange').pop();
          sound(g, D).show(0.1);
          s.at('go', 0.2);
          D.to(1.9, Math.max(1.6, s.span('go', 'wall') - 0.2), { ease: 'lin' });
          s.at('wall');
          D.to(4.1, Math.max(3, s.span('wall', 'q')), { ease: 'lin' });
          s.at('q');
          D.to(4.7, 3, { ease: 'out' });
          s.label('去哪儿 ?', [1138, 320], { size: 54, c: 'green' }).pop(0.5, { delay: 0.5 });
        },
        ask: { q: '声音撞墙弹回来以后，会怎么样？', options: ['越弹越散，到处都是', '全都回到说话的人那里', '同时挤到另外一个点上'], answer: 2, why: '接着放一放：弹得早的路后半段长，弹得晚的路后半段短，偏偏凑得刚刚好。' },
      },
      {
        title: '一根绳，两颗钉',
        say: '[go]全都挤到了另一个点上，而且同时到！[nail]先看看椭圆是怎么画的。两颗钉，系一根绳，绳长 10。笔尖把绳绷紧，绕一圈。[sum]到左边的钉子近了，到右边就远了，加起来总是 10。[def]到两个定点的距离之和不变，画出来的就是椭圆，这两颗钉，叫焦点。',
        draw(s) {
          const g = s.plane({ ...HALL, box: [20, 5, 850, 628], x: [-5.6, 5.6], y: [-4.3, 4.3] });
          const D = s.num(4.7);
          const t = s.num(2.3, { min: 0, max: TAU, step: PI / 90, label: '笔尖的位置', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const P = () => E(t.v);
          s.at(0);
          const w = g.param((q) => E(q), [0, TAU], { c: 'gold', w: 12 });
          const m = man(g, F1, 'orange');
          const snd = sound(g, D);
          s.group(w, m, snd).show(0.2);
          s.at('go');
          D.to(10, 2.2, { ease: 'lin' });
          const hit = g.circle(F2, 0.5, { c: 'green', w: 6 });
          hit.show(0.2, { delay: 2.1 });
          hit.pulse(0.9, { by: 1.8, delay: 2.2 });
          s.at('nail', -0.2);
          s.group(w, m, snd, hit).hide(0.4);
          const n1 = g.dot(F1, { c: 'orange', r: 15 });
          const n2 = g.dot(F2, { c: 'blue', r: 15 });
          s.group(n1, n2).pop(0.4, { gap: 0.3, delay: 0.6 });
          s.at('nail', 2.6);
          const l1 = g.line(F1, P, { c: 'orange', w: 6 });
          const l2 = g.line(P, F2, { c: 'blue', w: 6 });
          l1.draw(0.5);
          l2.draw(0.5, { delay: 0.5 });
          const pen = g.dot(P, { c: 'gold', r: 13 });
          pen.pop(0.4, { delay: 0.8 });
          s.at('nail', 4);
          const t0 = 2.3;
          const trace = g.param((q) => E(q), [() => t0, () => Math.max(t0, t.v)], { c: 'gold', w: 6 });
          trace.show(0.1);
          const T = Math.max(3.4, s.span('nail', 'sum') - 4.2);
          t.to(t0 + TAU, T);
          s.at('nail', 4 + T + 0.05);
          g.param((q) => E(q), [0, TAU], { c: 'gold', w: 6 }).show(0.1);
          t.set(t0);
          // 两段绳子接成一根
          const [X, Y, K] = [1060, 560, 45];
          const p1 = () => len(P(), F1);
          s.at('sum', -0.3);
          const b1 = s.rect(X - 40, () => Y - K * p1(), 80, () => K * p1(), { c: 'orange', fill: 0.5, w: 2.5, glow: 0 });
          const b2 = s.rect(X - 40, Y - K * 10, 80, () => K * (10 - p1()), { c: 'blue', fill: 0.5, w: 2.5, glow: 0 });
          s.group(b1, b2).show(0.5);
          s.label(() => num(p1()), () => [X - 85, Y - (K * p1()) / 2], { size: 42, c: 'orange' }).show();
          s.label(() => num(10 - p1()), () => [X - 85, Y - K * p1() - (K * (10 - p1())) / 2], { size: 42, c: 'blue' }).show();
          s.brace([X + 42, Y], [X + 42, Y - K * 10], { side: -1, c: 'ink', label: '10', lab: { size: 56 }, lgap: 44 }).draw(0.6, { delay: 0.6 });
          s.at('sum', 0.3);
          t.to(PI, 1.6);
          t.to(0.35, 2.6, { delay: 1.8 });
          s.at('def');
          t.to(2.3, 3.2, { delay: 0.4 });
          s.at('def', 3.6);
          s.group(n1, n2).pulse(0.9, { by: 1.8, gap: 0.3 });
          g.label('$F_1$', F1, { dir: 'down', gap: 24, size: 44, c: 'orange' }).show();
          g.label('$F_2$', F2, { dir: 'down', gap: 24, size: 44, c: 'blue' }).show();
        },
      },
      {
        title: '停在最高点',
        say: '笔尖停在最高点，两段绳一样长，[five]各是 5。[tri]半个钉距是 3，勾股一算，高是 4。[abc]这三个数就是 a、c、b：a 是半根绳，在椭圆里它是斜边，最大。[eq]方程也就有了：x 的平方比 25，加 y 的平方比 16，等于 1。[swap]要是把 25 和 16 对调呢？椭圆站起来了，焦点跑到了 y 轴上。[rule]所以找焦点，别看谁写在前面，要看谁的分母大。',
        draw(s) {
          const g = s.plane({ x: [-5.9, 5.9], y: [-5.6, 5.6], box: [10, 5, 720, 632], equal: true, xstep: 1, ystep: 1, xfmt: () => '', yfmt: () => '' });
          const turn = s.num(0);
          const rot = (p) => {
            const [c, q] = [Math.cos((turn.v * PI) / 2), Math.sin((turn.v * PI) / 2)];
            return [p[0] * c - p[1] * q, p[0] * q + p[1] * c];
          };
          const at = (p) => () => rot(p);
          s.at(0);
          g.show(0.3);
          g.param((t) => rot(E(t)), [0, TAU], { c: 'gold', w: 6, n: 160 }).show(0.3);
          const t = s.num(2.3);
          const P = () => rot(E(t.v));
          s.group(g.line(at(F1), P, { c: 'orange', w: 5 }), g.line(P, at(F2), { c: 'blue', w: 5 })).show(0.3);
          s.group(g.dot(at(F1), { c: 'orange', r: 13 }), g.dot(at(F2), { c: 'blue', r: 13 }), g.dot(P, { c: 'gold', r: 12 })).show(0.3);
          s.at(0.3);
          t.to(PI / 2, 1.4);
          s.at('five', -0.2);
          const f1 = g.label('5', () => rot([-1.9, 2.3]), { size: 46, c: 'orange' });
          const f2 = g.label('5', () => rot([1.9, 2.3]), { size: 46, c: 'blue' });
          s.group(f1, f2).pop(0.4, { gap: 0.2 });
          s.at('tri');
          const c = g.line([0, 0], at(F2), { c: 'green', w: 9 });
          c.draw(0.6);
          const lc = g.label('3', () => rot([1.5, -0.55]), { size: 46, c: 'green' });
          lc.show(0.4, { delay: 0.4 });
          const b = g.line([0, 0], at([0, 4]), { c: 'pink', w: 9 });
          b.draw(0.7, { delay: 1.8 });
          const lb = g.label('4', () => rot([-0.45, 1.5]), { size: 46, c: 'pink' });
          lb.show(0.4, { delay: 2.3 });
          const X = 1000;
          s.at('abc');
          const abc = s.tex('\\p{a}{\\violet{a=5}}\\quad\\p{c}{\\green{c=3}}\\quad\\p{b}{\\pink{b=4}}', [X, 110], { size: 50 });
          abc.show(0.5);
          const hyp = g.line(at([0, 4]), at(F2), { c: 'violet', w: 11 });
          s.at('abc', 1.8);
          hyp.draw(0.8);
          f2.color('violet', 0.4);
          s.tex('\\violet{a}^2=\\pink{b}^2+\\green{c}^2', [X, 205], { size: 52 }).show(0.5, { delay: 1.2 });
          s.at('eq');
          const e1 = s.tex('\\frac{x^2}{\\violet{25}}+\\frac{y^2}{\\pink{16}}=1', [X, 350], { size: 62 });
          e1.write(1.5);
          s.at('swap', 0.2);
          const e2 = s.tex('\\frac{x^2}{\\pink{16}}+\\frac{y^2}{\\violet{25}}=1', [X, 350], { size: 62 });
          e1.become(e2, 1);
          turn.to(1, 1.8, { delay: 0.9 });
          s.at('rule');
          s.label('谁的分母大，焦点在谁的轴上', [X, 500], { size: 38, c: 'gold' }).show(0.5, { delay: 1 });
          turn.to(0, 1.6, { delay: 1.8 });
          s.at('rule', 1.5);
          e2.become(s.tex('\\frac{x^2}{\\violet{25}}+\\frac{y^2}{\\pink{16}}=1', [X, 350], { size: 62 }), 1);
        },
      },
      {
        title: '把钉子拉开',
        say: '绳子还是 10，把两颗钉子拉开，[flat]椭圆越拉越扁。[round]往回合，合成一颗，就是个圆。[e]有多扁，看 c 和 a 的比，它叫离心率：[zero]靠近 0 就圆，[one]靠近 1 就扁。[line]再使劲拉，钉距正好是 10，绳子绷成一条直线，笔尖只能在线段上走。[none]再远，绳子就够不着了。所以绳长一定要大于钉距，漏了这一条，画出来的就不是椭圆。',
        draw(s) {
          const g = s.plane({ x: [-7.4, 7.4], y: [-5.2, 5.2], box: [10, 5, 850, 632], axes: false });
          const c = s.num(3, { min: 0, max: 6, step: 0.1, label: '$c$（半个钉距）', fmt: (v) => num(v) });
          const b = () => Math.sqrt(Math.max(0, 25 - c.v * c.v));
          const ok = () => c.v <= 5.001;
          const L = () => [-c.v, 0];
          const R = () => [c.v, 0];
          const P = () => E(1.15, 5, b());
          s.at(0);
          g.line([-7.2, 0], [7.2, 0], { c: 'dim', w: 2, glow: 0 }).show(0.3);
          g.custom((ctx, { P: at, c: col }) => {
            if (!ok()) return;
            ctx.beginPath();
            for (let i = 0; i <= 160; i++) ctx[i ? 'lineTo' : 'moveTo'](...at(E((i / 160) * TAU, 5, b())));
            ctx.closePath();
            ctx.lineJoin = 'round';
            for (const [w, a] of [[20, 0.15], [6, 1]]) {
              ctx.lineWidth = w;
              ctx.strokeStyle = col('gold', a);
              ctx.stroke();
            }
          }).show(0.3);
          // 绳子：够得着就绷在笔尖上，够不着就从左钉伸出去、断在半路
          g.line(L, () => (ok() ? P() : [-c.v + 5, 0]), { c: 'orange', w: 6 }).show(0.3);
          g.line(R, () => (ok() ? P() : [c.v - 5, 0]), { c: 'blue', w: 6 }).show(0.3);
          g.dot(L, { c: 'orange', r: 14 }).show(0.3);
          g.dot(R, { c: 'blue', r: 14 }).show(0.3);
          const X = 1065;
          s.at(0.4);
          c.to(4, 1.8, { delay: 0.8 });
          s.at('flat');
          c.to(4.7, 1.4);
          s.at('round', -0.1);
          c.to(0, 2.2);
          s.at('e', 0.2);
          s.tex(() => `e=\\frac{\\green{c}}{\\violet{a}}=\\frac{\\green{${num(c.v)}}}{\\violet{5}}`, [X, 130], { size: 56 }).show();
          s.tex(() => (ok() ? num(c.v / 5, 2) : '\\text{—}'), [X, 270], { size: 84, c: 'gold' }).show(0.5, { delay: 0.6 });
          c.to(2.5, 1.6, { delay: 0.6 });
          s.at('zero', -0.2);
          c.to(0.5, 1);
          s.at('one', -0.2);
          c.to(4.8, 1.3);
          s.at('line', 0.5);
          c.to(5, 1.6);
          const st = s.label(() => (!ok() ? '绳子不够长' : c.v > 4.99 ? '只剩线段' : c.v < 0.01 ? '圆' : '椭圆'), [X, 430], { size: 60, c: 'gold' });
          st.show();
          s.at('none', -0.1);
          c.to(5.8, 1.1);
          s.tex(() => (ok() ? (c.v > 4.99 ? '\\gold{2a=2c}' : '\\gold{2a>2c}') : '\\red{2a<2c}'), [X, 540], { size: 62 }).show(0.5, { delay: 1.8 });
          c.to(3.6, 1.8, { delay: 4 });
        },
      },
      {
        title: '每条路都是 10',
        say: '回到那座大厅。[go]不管声音朝哪边出发，先到墙，再到另一个焦点，两段一加，[ten]都是绳子那么长。[same]路一样长，跑得一样快，当然同时到。[turn]而墙的弧度，又正好把每一束都拨向那个焦点。[exam]考试里也一样：椭圆上一点，到这个焦点是 3，到另一个马上就知道是 7，不用算坐标。[fin]见到焦点，先想那根绳。',
        draw(s) {
          const g = s.plane({ ...HALL, box: [20, 5, 850, 628], x: [-5.6, 5.6], y: [-4.3, 4.3] });
          const w = s.num(1.1, { min: 0, max: TAU, step: PI / 90, label: '声音出发的方向', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const D = s.num(0);
          const P = () => wall(w.v);
          const r = () => len(F1, P());
          s.at(0);
          g.param((t) => E(t), [0, TAU], { c: 'gold', w: 12 }).show(0.3);
          man(g, F1, 'orange').show(0.3);
          man(g, F2, 'blue').pop(0.5, { delay: 0.6 });
          const l1 = g.line(F1, P, { c: 'orange', w: 6 });
          const l2 = g.line(P, F2, { c: 'blue', w: 6 });
          s.at('go', 0.2);
          l1.draw(0.8);
          l2.draw(0.8, { delay: 0.8 });
          const X = 1065;
          s.at('go', 1.4);
          s.tex(() => `\\orange{${num(r())}}+\\blue{${num(10 - +r().toFixed(1))}}`, [X, 130], { size: 64 }).show();
          w.to(2.4, 2.2, { delay: 0.6 });
          s.at('ten', -0.2);
          const ten = s.tex('=10', [X, 230], { size: 84 });
          ten.pop();
          s.at('same', -0.3);
          s.group(l1, l2).dim(0.25, 0.4);
          const snd = sound(g, D);
          snd.show(0.1);
          D.to(10, Math.max(2.4, s.span('same', 'turn') - 0.3), { ease: 'lin' });
          s.at('turn', -0.1);
          snd.hide(0.3);
          s.group(l1, l2).show(0.4);
          // 切线：和两段路夹的角相等
          const tan = () => {
            const [x, y] = P();
            const q = [-y / 16, x / 25];
            const m = Math.hypot(...q);
            return [q[0] / m, q[1] / m];
          };
          g.line(() => mix(P(), [P()[0] + tan()[0], P()[1] + tan()[1]], -1.5), () => mix(P(), [P()[0] + tan()[0], P()[1] + tan()[1]], 1.5), { c: 'ink', w: 5 }).draw(0.7);
          const ang = (v) => Math.atan2(v[1], v[0]);
          const wedge = (F, sg) => g.custom((ctx, { P: at, c }) => {
            const [x, y] = at(P());
            const u = ang([F[0] - P()[0], F[1] - P()[1]]);
            const T = tan();
            // 选朝着这个焦点那一侧的切线方向
            const k = T[0] * (F[0] - P()[0]) + T[1] * (F[1] - P()[1]) > 0 ? 1 : -1;
            const v = ang([T[0] * k, T[1] * k]);
            const d = ((v - u + 3 * PI) % TAU) - PI;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.arc(x, y, 58, -u, -(u + d), d > 0);
            ctx.closePath();
            ctx.fillStyle = c('green', 0.5 * sg);
            ctx.fill();
          });
          s.group(wedge(F1, 1), wedge(F2, 1)).show(0.5, { delay: 0.7 });
          w.to(1.2, 2.2, { delay: 1.4 });
          s.at('exam', 0.6);
          w.to(Math.acos((5 - 16 / 3) / 3), 1.6);
          s.tex('\\orange{3}\\,+\\,\\blue{?}=10', [X, 390], { size: 56 }).show(0.5, { delay: 1.6 });
          s.tex('\\blue{?=7}', [X, 480], { size: 64 }).pop(0.5, { delay: 4 });
          s.at('fin');
          w.to(0.5, 1.8, { delay: 0.4 });
          ten.pulse(0.9, { by: 1.3, delay: 0.6 });
        },
      },
    ],
  };
};
