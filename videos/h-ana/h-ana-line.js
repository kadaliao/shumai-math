// 直线的方程
// 核心画面：一块木板绕着钉子转，斜率一路冲上天；竖直那一刻没有斜率，刚一过去就从最底下冒出来
export default ({ PI, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const deg = (t) => (t * 180) / PI;
  const num = (v, n = 1) => {
    const t = Math.abs(v) >= 20 ? Math.abs(v).toFixed(0) : String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  const upright = (a) => Math.abs(a - 90) < 0.3;
  /** 过 P、倾斜角为 a() 度的木板，两头各长 L */
  const board = (g, P, a, L, o = {}) => {
    const end = (k) => () => [P[0] + k * L * Math.cos(rad(a())), P[1] + k * L * Math.sin(rad(a()))];
    return g.line(end(-1), end(1), { c: 'gold', w: 14, glow: 0.4, ...o });
  };

  return {
    scenes: [
      {
        title: '越转越陡',
        say: '一块木板，中间钉一颗钉子，可以绕着它转。[k]往右走 1，往上升多少，就是它的斜率。[up]转陡一点，斜率是 2；[up2]再陡一点，5；[wild]快要竖起来了，57！[q]只要再转一丁点，就越过竖直了。那时候，斜率会变成多少？',
        draw(s) {
          const g = s.plane({ x: [-3.2, 3.2], y: [-2.6, 2.6], box: [30, 15, 760, 620], axes: false });
          const a = s.num(8);
          const k = () => Math.tan(rad(a.v));
          s.at(0.1);
          const flat = g.line([-3.1, 0], [3.1, 0], { c: 'faint', w: 2.5, dash: true });
          flat.draw(0.6);
          const b = board(g, [0, 0], () => a.v, 2.5);
          b.draw(0.7);
          g.dot([0, 0], { c: 'ink', r: 13 }).pop(0.5, { delay: 0.5 });
          s.at(1.4);
          a.to(38, 1.2);
          s.at('k');
          a.to(45, 0.6);
          const run = g.line([0, 0], [1, 0], { c: 'blue', w: 8 });
          const rise = g.line([1, 0], () => [1, k()], { c: 'pink', w: 8, clip: true });
          run.draw(0.5);
          rise.draw(0.6, { delay: 0.8 });
          g.label('1', [0.5, 0], { dir: 'down', c: 'blue', size: 44 }).show(0.4, { delay: 0.3 });
          const big = s.tex(() => `k=\\pink{${num(k())}}`, [1030, 300], { size: 104 });
          big.show(0.5, { delay: 1.2 });
          s.label('斜率', [1030, 190], { size: 40, c: 'dim' }).show(0.5, { delay: 1.2 });
          s.at('up', -0.2);
          a.to(deg(Math.atan(2)), 1);
          s.at('up2', -0.2);
          a.to(deg(Math.atan(5)), 1);
          s.at('wild', -0.4);
          a.to(89, 1.4);
          big.pulse(0.9, { by: 1.25, delay: 1.4 });
          s.at('q', 0.4);
          g.line([0, -2.55], [0, 2.55], { c: 'red', w: 3, dash: true }).draw(1);
          s.at('q', 2);
          big.set('$k=\\,$?', 0.4, { size: 104 }).pulse(0.9, { by: 1.2, delay: 0.6 });
        },
        ask: { q: '木板越过竖直，往另一边倒了一点点。这时的斜率是多少？', options: ['比 57 还要大', '一下子变成负的，像 $-57$', '变回 0'], answer: 1, why: '往右走 1，这回不是往上升，而是往下掉一大截。下面让它慢慢转一圈，看看中间发生了什么。' },
      },
      {
        title: '断开的那一刻',
        say: '从躺平开始，慢慢转，右边记下每一刻的斜率。[ang]木板和横轴正方向夹的角，叫倾斜角。[rise]角变大，斜率一路往上冲。[gone]到了 90 度，往右一步也走不了，[none]斜率没有了，曲线在这里断开。[flip]刚一过去，它从最底下冒出来，是很大的负数，[back]再慢慢爬回 0。[name]这条曲线你认识：斜率，就是倾斜角的正切。',
        draw(s) {
          const g = s.plane({ x: [-2.7, 2.7], y: [-2.6, 2.6], box: [15, 8, 560, 540], axes: false });
          const h = s.plane({ x: [0, 180], y: [-6, 6], box: [690, 30, 540, 560], xstep: 45, ystep: 2, xfmt: (v) => `${v}°`, origin: false });
          const a = s.num(0, { min: 0, max: 179, step: 1, label: '倾斜角 $\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const k = () => Math.tan(rad(a.v));
          s.at(0.1);
          g.line([-2.6, 0], [2.6, 0], { c: 'dim', w: 3 }).draw(0.5);
          const b = board(g, [0, 0], () => a.v, 2.45);
          b.draw(0.5);
          g.dot([0, 0], { c: 'ink', r: 13 }).pop(0.4, { delay: 0.3 });
          h.draw(0.9);
          s.at(1.2);
          h.curve((x) => Math.tan(rad(x)), [0, () => Math.max(0.01, a.v)], { c: 'pink', w: 6, n: 360 }).show(0.2);
          h.line([90, -6], [90, 6], { c: 'red', w: 3, dash: true }).draw(0.8);
          const me = h.custom((ctx, { P, c }) => {
            if (upright(a.v) || Math.abs(k()) > 6) return;
            const [x, y] = P([a.v, k()]);
            for (const [r, al] of [[24, 0.25], [11, 1]]) {
              ctx.fillStyle = c('gold', al);
              ctx.beginPath();
              ctx.arc(x, y, r, 0, 7);
              ctx.fill();
            }
          });
          me.show(0.3);
          const t = Math.max(3, s.marks.rise - 1.2);
          a.to(45, t, { ease: 'lin' });
          s.at('ang');
          const arc = g.path(() => Array.from({ length: 41 }, (_, i) => [0.85 * Math.cos((rad(a.v) * i) / 40), 0.85 * Math.sin((rad(a.v) * i) / 40)]), { c: 'green', w: 5 });
          arc.show(0.4);
          arc.pulse(0.8, { by: 2 });
          s.tex(() => `\\alpha=${upright(a.v) ? 90 : a.v < 90 ? Math.min(89, Math.round(a.v)) : Math.max(91, Math.round(a.v))}^\\circ`, [155, 600], { size: 50, c: 'green' }).show();
          s.at('rise');
          const val = s.tex(() => (upright(a.v) ? '\\red{\\text{没有斜率}}' : `k=${num(k())}`), [430, 600], { size: 50, c: 'pink' });
          val.show(0.4);
          a.to(82, Math.max(1.5, s.span('rise', 'gone') - 0.4), { ease: 'in' });
          s.at('gone', -0.4);
          a.to(90, 1.1, { ease: 'out' });
          s.at('none');
          b.color('red', 0.3);
          val.pulse(0.9, { by: 1.25 });
          s.at('flip', -0.2);
          b.color('gold', 0.4);
          a.to(99, 1.6, { ease: 'io' });
          s.at('back');
          a.to(170, Math.max(1.8, s.span('back', 'name') - 0.2), { ease: 'out' });
          s.at('name');
          h.label('$k=\\tan\\alpha$', [46, -4], { size: 50, c: 'pink' }).show();
          a.to(135, 2, { delay: 0.8 });
        },
      },
      {
        title: '写成方程',
        say: '一颗钉子，一个斜率，直线就定死了。[p]钉子在{$(2,1)$|2 逗号 1}，再从木板上随便挑一点 M。[run]横着差 4，[rise]竖着差 3，比一比，四分之三。[slide]M 滑到别处，两个差都在变，[same]比值就是不变。[eq]把这句话写下来：{$\\frac{y-1}{x-2}=k$|竖着的差，除以横着的差，等于 k}。[ps]去掉分母，就叫点斜式。[turn]k 一变，木板就绕着钉子转。',
        draw(s) {
          const g = s.plane({ x: [-2.6, 7], y: [-2.6, 5], box: [30, 15, 760, 610], equal: true, xstep: 1, ystep: 1 });
          const P = [2, 1];
          const k = s.num(0.75, { min: -4, max: 4, step: 0.25, label: '斜率 $k$', fmt: (v) => num(v, 2) });
          const d = s.num(5);
          const al = () => Math.atan(k.v);
          const M = () => [P[0] + d.v * Math.cos(al()), P[1] + d.v * Math.sin(al())];
          s.at(0.1);
          g.draw(0.7);
          const b = board(g, P, () => deg(al()), 9, { clip: true, w: 11 });
          b.draw(0.8, { delay: 0.3 });
          const nail = g.dot(P, { c: 'ink', r: 13 });
          nail.pop(0.5, { delay: 0.7 });
          s.at('p');
          nail.pulse(0.8, { by: 1.7 });
          g.label('$(2,1)$', P, { dir: 'ul', size: 38, gap: 8 }).show();
          const m = g.dot(M, { c: 'orange', r: 13 });
          m.pop(0.5, { delay: 1.6 });
          const lm = g.label('$M(x,y)$', M, { dir: 'ul', size: 38, c: 'orange', gap: 6 });
          lm.show(0.4, { delay: 1.8 });
          const F = () => [M()[0], P[1]];
          s.at('run');
          g.line(P, F, { c: 'blue', w: 7 }).draw(0.6);
          const lr = s.tex(() => `\\blue{x-2}=${num(M()[0] - 2, 2)}`, [1030, 110], { size: 52 });
          lr.show();
          s.at('rise');
          g.line(F, M, { c: 'pink', w: 7 }).draw(0.6);
          const lh = s.tex(() => `\\pink{y-1}=${num(M()[1] - 1, 2)}`, [1030, 190], { size: 52 });
          lh.show();
          s.at('rise', 1.3);
          const q = s.tex(() => `\\frac{\\pink{${num(M()[1] - 1, 2)}}}{\\blue{${num(M()[0] - 2, 2)}}}=\\green{${num(k.v, 2)}}`, [1030, 320], { size: 60 });
          q.show();
          s.at('slide');
          d.to(2.5, 1.6);
          s.at('same', 0.2);
          d.to(-3.75, 1.8);
          q.pulse(0.9, { by: 1.15, delay: 1.2 });
          s.at('eq');
          d.to(2.5, 1.6);
          const e1 = s.tex('\\frac{\\p{t}{\\pink{y-1}}}{\\p{b}{\\blue{x-2}}}\\p{e}{=}\\p{k}{\\green{k}}', [1030, 500], { size: 66 });
          e1.show(0.6);
          s.at('ps', 0.3);
          const e2 = s.tex('\\p{t}{\\pink{y-1}}\\p{e}{=}\\p{k}{\\green{k}}(\\p{b}{\\blue{x-2}})', [1030, 500], { size: 54 });
          e1.become(e2, 1);
          s.at('turn');
          k.to(-1.5, 1.4);
          k.to(1.5, 1.6, { delay: 1.5 });
          nail.pulse(1, { by: 1.6, delay: 1 });
        },
      },
      {
        title: '光扫过一面墙',
        say: '考试最爱在断开的地方挖坑。[lamp]激光笔钉在 P 点，要让光扫过这面墙。[a]照到 A，斜率是 1；[b]照到 B，斜率是{$-\\sqrt3$|负的根号 3}。[wrong]于是有人写：k 在它们俩中间。[sweep]真按这个范围去扫，光全跑到墙外面去了！[right]正确的扫法，是从 1 出发往上冲，[vert]穿过竖直，[come]再从最底下的负数回来。[ans]所以答案是两头，不是中间。',
        draw(s) {
          const g = s.plane({ x: [-3.2, 5.2], y: [-1.15, 2.5], box: [120, 10, 1040, 445], axes: false });
          const n = s.numline({ x: [-6, 6], at: [190, 545, 900], step: 1, size: 28 });
          const P = [1, 0];
          const A = [2, 1];
          const B = [0, Math.sqrt(3)];
          const a = s.num(20, { min: 0, max: 179, step: 1, label: '光线的倾斜角', fmt: (v) => `${Math.round(v)}°` });
          const k = () => Math.tan(rad(a.v));
          const on = () => a.v >= 44.5 && a.v <= 120.5;
          s.at(0.1);
          g.line([-3, 0], [5, 0], { c: 'faint', w: 2.5 }).draw(0.6);
          const wall = g.line(A, B, { c: 'violet', w: 16, glow: 0.5 });
          wall.draw(0.9, { delay: 0.4 });
          g.dot(P, { c: 'ink', r: 12 }).pop(0.5, { delay: 0.8 });
          g.label('$P$', [1.45, -0.25], { size: 40 }).show(0.4, { delay: 1 });
          s.at('lamp', 0.3);
          const ray = (k) => g.line(P, () => [P[0] + k * 9 * Math.cos(rad(a.v)), P[1] + k * 9 * Math.sin(rad(a.v))], { c: 'gold', clip: true, w: 7 });
          s.group(ray(1), ray(-1)).draw(0.8);
          // 光碰到墙的地方
          const hitT = () => {
            const [u, v] = [Math.cos(rad(a.v)), Math.sin(rad(a.v))];
            const [ex, ey] = [B[0] - A[0], B[1] - A[1]];
            const D = -u * ey + v * ex;
            if (Math.abs(D) < 1e-6) return -1;
            return clamp((u * (A[1] - P[1]) - v * (A[0] - P[0])) / -(u * ey - v * ex), -0.02, 1.02);
          };
          g.custom((ctx, { P: Q, c }) => {
            if (!on()) return;
            const t = clamp(hitT());
            const [x, y] = Q([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]);
            for (const [r, al] of [[34, 0.3], [14, 1]]) {
              ctx.fillStyle = c('gold', al);
              ctx.beginPath();
              ctx.arc(x, y, r, 0, 7);
              ctx.fill();
            }
          }).show(0.2);
          s.at('a', -0.7);
          a.to(45, 0.9);
          s.at('a');
          g.label('$A$', A, { dir: 'right', size: 42, c: 'violet', gap: 18 }).show();
          n.draw(0.7);
          n.label('$k$', [6.35, 26], { size: 38, c: 'dim' }).show(0.4);
          const me = n.custom((ctx, { P: Q, c }) => {
            if (upright(a.v) || Math.abs(k()) > 6.2) return;
            const [x, y] = Q(k());
            for (const [r, al] of [[26, 0.28], [12, 1]]) {
              ctx.fillStyle = c('gold', al);
              ctx.beginPath();
              ctx.arc(x, y, r, 0, 7);
              ctx.fill();
            }
          });
          me.show(0.3, { delay: 0.4 });
          const la = n.label('$1$', [1, 44], { size: 40, c: 'gold' });
          la.show(0.4, { delay: 0.5 });
          s.at('b', -0.5);
          a.to(120, 1.1);
          g.label('$B$', B, { dir: 'left', size: 42, c: 'violet', gap: 18 }).show();
          const lb = n.label('$-\\sqrt3$', [-Math.sqrt(3), 48], { size: 40, c: 'gold' });
          lb.show(0.4, { delay: 1 });
          s.at('wrong');
          const bad = n.interval(-Math.sqrt(3), 1, { c: 'red', w: 10 });
          bad.draw(0.8);
          s.at('sweep', -0.2);
          a.to(179.9, 1.5, { ease: 'in' });
          a.to(0, 0, { delay: 1.51 });
          a.to(44, 1.6, { delay: 1.52, ease: 'out' });
          const x = s.label('照不到墙', [1010, 390], { size: 44, c: 'red', bg: true });
          x.show(0.4, { delay: 0.6 });
          s.at('right', -0.2);
          s.group(bad, x).hide(0.4);
          a.to(45, 0.3);
          a.to(80, Math.max(1.2, s.span('right', 'vert') - 0.6), { delay: 0.5 });
          n.arrow([1, 0], [6.4, 0], { c: 'green', w: 10 }).draw(1.4, { delay: 0.6 });
          s.at('vert', -0.2);
          a.to(100, 1.1, { ease: 'lin' });
          s.at('come');
          a.to(120, 1.4);
          n.arrow([-6.4, 0], [-Math.sqrt(3), 0], { c: 'green', w: 10, head: 1 }).draw(1.4);
          s.at('ans');
          s.tex('k\\ge1\\ \\text{或}\\ k\\le-\\sqrt3', [1000, 400], { size: 54, c: 'green', bg: true }).show();
          a.to(50, 1.8, { delay: 0.6 });
          wall.pulse(1, { by: 1.4, delay: 0.8 });
        },
      },
      {
        title: '竖着的那条',
        say: '竖直的木板，方程怎么写？[pts]它上面的点，横坐标全是 2，[eq]那就写{$x=2$|x 等于 2}。可是点斜式没有这一条，因为 k 不存在。[gen]换个写法，把 x 和 y 一视同仁，都放到左边，[rot]木板随便转，A 和 B 总有数可填；[b0]竖直的时候，不过是 B 等于 0。[fin]所以下次动手设斜率，先问一句：竖着的那条，算不算？',
        draw(s) {
          const g = s.plane({ x: [-2.6, 6], y: [-2.4, 4.4], box: [30, 15, 720, 610], equal: true, xstep: 1, ystep: 1 });
          const P = [2, 1];
          const a = s.num(90, { min: 0, max: 179, step: 1, label: '倾斜角', fmt: (v) => `${Math.round(v)}°` });
          const [A, B] = [() => Math.sin(rad(a.v)), () => -Math.cos(rad(a.v))];
          const two = (v) => (Math.abs(v) < 0.005 ? '0' : v.toFixed(2));
          const term = (v, t) => (v < 0 ? `-\\,${two(-v)}${t}` : `+\\,${two(v)}${t}`);
          s.at(0.1);
          g.draw(0.6);
          board(g, P, () => a.v, 9, { clip: true, w: 11 }).draw(0.7, { delay: 0.2 });
          const nail = g.dot(P, { c: 'ink', r: 13 });
          nail.pop(0.4, { delay: 0.6 });
          s.at('pts');
          const pts = [3, 2, -1, -2].map((y) => g.dot([2, y], { c: 'orange', r: 10, label: `$(2,${y})$`, dir: 'right', lab: { size: 34, gap: 20 } }));
          s.group(pts).pop(0.4, { gap: 0.25 });
          s.at('eq');
          const e = s.tex('x=2', [1010, 130], { size: 84, c: 'gold' });
          e.pop();
          const ps = s.tex(() => (upright(a.v) ? 'y-1=\\red{\\text{?}}\\,(x-2)' : `y-1=\\green{${num(Math.tan(rad(a.v)), 2)}}(x-2)`), [1010, 250], { size: 48 });
          ps.show(0.5, { delay: 1.6 });
          s.at('gen');
          s.group(pts).hide(0.4);
          e.hide(0.4);
          const gen = s.tex('\\p{a}{\\blue{A}}x+\\p{b}{\\pink{B}}y+C=0', [1010, 400], { size: 54 });
          gen.write(1);
          s.at('rot');
          a.to(35, 1.8);
          const live = s.tex(() => `\\blue{A}=${two(A())},\\quad\\pink{B}=${two(B())}`, [1010, 500], { size: 44 });
          live.show(0.4);
          s.label('点斜式', [1010, 185], { size: 32, c: 'dim' }).show(0.4);
          s.label('一般式', [1010, 330], { size: 32, c: 'dim' }).show(0.4);
          a.to(150, 1.6, { delay: 1.9 });
          s.at('b0', -0.8);
          a.to(90, 1.3);
          s.at('b0', 0.5);
          live.pulse(0.9, { by: 1.2 });
          s.at('fin');
          a.to(70, 0.9);
          a.to(90, 1.1, { delay: 1.1 });
          nail.pulse(0.9, { by: 1.7, delay: 2.2 });
        },
      },
    ],
  };
};
