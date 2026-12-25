// 参数方程与极坐标
// 核心画面：两个旋钮的画板，左手只管左右、右手只管上下，听着同一个时间一起动，笔尖就画出圆和椭圆；换成会伸缩、会转的笔杆，又画出一朵花
export default ({ PI, TAU }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  const RAD = PI / 180;
  /** 画板的旋钮：一个圆盘，跟着数值转 */
  const dial = (s, at, val, col) => s.custom((ctx, { c }) => {
    const [x, y] = at;
    ctx.fillStyle = 'rgb(18,24,52)';
    ctx.strokeStyle = c(col);
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, 42, 0, 7);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const w = val() * 1.5 + (i / 12) * TAU;
      ctx.moveTo(x + 30 * Math.cos(w), y + 30 * Math.sin(w));
      ctx.lineTo(x + 37 * Math.cos(w), y + 37 * Math.sin(w));
    }
    const w = val() * 1.5 - PI / 2;
    ctx.moveTo(x, y);
    ctx.lineTo(x + 26 * Math.cos(w), y + 26 * Math.sin(w));
    ctx.stroke();
  });
  const deg = (v) => `${Math.round(v / RAD)}°`;

  return {
    scenes: [
      {
        title: '两个旋钮',
        say: '有一种画板，笔尖由两个旋钮管着。[x]左边这个，只管左右；[y]右边这个，只管上下。[one]拧一个，画出横线；拧另一个，画出竖线。[step]轮流拧，就画出一级一级的台阶。[q]要是两只手一起拧，能画出一个圆吗？',
        draw(s) {
          const g = s.plane({ x: [-6, 6], y: [-3.05, 3.05], box: [170, 20, 940, 478], axes: false });
          const x = s.num(-4.4);
          const y = s.num(-2);
          s.at(0.1);
          s.rect(150, 14, 980, 490, { c: 'dim', w: 6, r: 26, fill: 0.05 }).draw(0.9);
          const P = () => [x.v, y.v];
          // 笔走过的路：按画的先后一段段接起来
          const legs = [];
          const go = (nx, ny, d, o = {}) => {
            const from = legs.length ? legs[legs.length - 1] : [-4.4, -2];
            legs.push([nx, ny]);
            const l = g.line(from, [nx, ny], { c: 'gold', w: 6 });
            l.draw(d, { ease: 'io', ...o });
            if (nx !== from[0]) x.to(nx, d, o);
            else y.to(ny, d, o);
          };
          s.at(0.8);
          const dx = dial(s, [240, 570], () => x.v, 'blue');
          const dy = dial(s, [1040, 570], () => y.v, 'pink');
          s.group(dx, dy).pop(0.4, { gap: 0.3 });
          const pen = g.dot(P, { c: 'gold', r: 13 });
          pen.pop(0.4, { delay: 0.6 });
          s.at('x', -0.1);
          dx.pulse(0.7, { by: 1.2 });
          s.label('左右', [345, 570], { size: 42, c: 'blue' }).show();
          s.at('y', -0.1);
          dy.pulse(0.7, { by: 1.2 });
          s.label('上下', [935, 570], { size: 42, c: 'pink' }).show();
          s.at('one', -0.1);
          go(-1.6, -2, 1.3);
          s.at('one', 1.9);
          go(-1.6, -0.4, 1.1);
          s.at('step', -0.2);
          for (const [i, [a, b]] of [[-0.4, -0.4], [-0.4, 0.8], [0.8, 0.8], [0.8, 2]].entries()) go(a, b, 0.55, { delay: i * 0.6 });
          s.at('q', 0.3);
          const c = g.circle([3.4, 0], 1.7, { c: 'green', w: 5, dash: true });
          c.draw(1.3);
          g.label('?', [3.4, 0], { size: 90, c: 'green', weight: 700 }).pop(0.4, { delay: 0.9 });
        },
        ask: { q: '一个旋钮只管左右，一个只管上下，能画出圆吗？', options: ['不能，只能画出直来直去的线', '能，两只手配合好就行', '最多画出斜线'], answer: 1, why: '两只手同时动，笔尖就能朝任意方向走。关键是两只手各按什么节奏来。' },
      },
      {
        title: '听同一个时间',
        say: '能！左手来回推，按余弦走；[y]右手上下推，按正弦走，两只手差四分之一拍。[go]一起动，笔尖画出来，正是一个圆。[t]左手不管右手在哪儿，它俩只听同一个时间 t，[name]这个幕后的 t，就叫参数。[amp]左手的幅度拉到 3，右手还是 2，圆就成了椭圆。[elim]想要 x 和 y 的方程，平方一加，t 就消掉了。',
        draw(s) {
          const g = s.plane({ x: [-4.75, 4.05], y: [-3.35, 3.35], box: [15, 5, 826, 628], axes: false });
          const t = s.num(0);
          const a = s.num(2, { min: 0.5, max: 3.6, step: 0.1, label: '左右的幅度', fmt: (v) => num(v) });
          const M = () => [a.v * Math.cos(t.v), 2 * Math.sin(t.v)];
          const X0 = () => [M()[0], -2.95];
          const Y0 = () => [-4.3, M()[1]];
          s.at(0);
          s.group(g.line([-3.7, 0], [3.7, 0], { c: 'dim', w: 2, glow: 0 }), g.line([0, -2.5], [0, 2.5], { c: 'dim', w: 2, glow: 0 })).show(0.4);
          g.line(() => [-a.v, -2.95], () => [a.v, -2.95], { c: 'blue', w: 4, a: 0.5 }).show(0.4);
          const px = g.dot(X0, { c: 'blue', r: 15 });
          px.pop();
          const end = s.marks.elim + 9;
          t.to((end / 4.4) * TAU, end, { ease: 'lin' });
          const X = 1050;
          s.tex(() => `x=\\blue{${num(a.v)}}\\cos t`, [X, 110], { size: 60 }).show(0.4, { delay: 1 });
          s.at('y', -0.1);
          g.line([-4.3, -2], [-4.3, 2], { c: 'pink', w: 4, a: 0.5 }).show(0.4);
          g.dot(Y0, { c: 'pink', r: 15 }).pop();
          s.tex('y=\\pink{2}\\sin t', [X, 205], { size: 60 }).show(0.4, { delay: 0.8 });
          s.at('go', -0.1);
          const h1 = g.line(X0, M, { c: 'blue', w: 4, dash: true });
          const h2 = g.line(Y0, M, { c: 'pink', w: 4, dash: true });
          s.group(h1, h2).show(0.4);
          s.at('go', 0.3);
          const tg = ((s.marks.go + 0.3) / 4.4) * TAU;
          const cv = g.param((q) => [a.v * Math.cos(q), 2 * Math.sin(q)], [() => Math.max(tg, t.v - TAU), () => Math.max(tg, t.v)], { c: 'gold', w: 8, n: 200 });
          cv.show(0.1);
          g.dot(M, { c: 'gold', r: 15 }).pop();
          s.at('t', 0.6);
          const tt = s.tex(() => `t=${t.v.toFixed(1)}`, [X, 330], { size: 72, c: 'green' });
          tt.pop();
          s.at('name', 0.2);
          tt.pulse(0.9, { by: 1.25 });
          s.at('amp', -0.1);
          a.to(3, 1.8);
          s.at('elim', 0.2);
          s.tex(() => `\\frac{x^2}{\\blue{${num(a.v * a.v, 2)}}}+\\frac{y^2}{\\pink{4}}=1`, [X, 480], { size: 62, c: 'gold' }).write(1.4);
        },
      },
      {
        title: '它不是倾斜角',
        say: '椭圆的参数，藏着一个坑。[two]外面套一个半径 3 的圆，里面套一个半径 2 的圆，[ray]一条射线，转到{$\\varphi$|斐}。[x]碰到大圆，取横坐标；[y]碰到小圆，取纵坐标，[m]拼起来，正是椭圆上的点。[bad]{$\\varphi$|斐}是 45 度，可把这个点和中心连起来，[deg]只有 34 度！[rule]把{$\\varphi$|斐}当成这条连线的倾斜角，就全错了。',
        draw(s) {
          const g = s.plane({ x: [-3.75, 4.1], y: [-3.15, 3.15], box: [15, 5, 800, 632], axes: false });
          const w = s.num(20 * RAD, { min: 0, max: TAU, step: RAD * 5, label: '射线转到的角 $\\varphi$', fmt: deg });
          const at = (r) => () => [r * Math.cos(w.v), r * Math.sin(w.v)];
          const M = () => [3 * Math.cos(w.v), 2 * Math.sin(w.v)];
          const O = [0, 0];
          s.at(0);
          s.group(g.line([-3.6, 0], [3.9, 0], { c: 'dim', w: 2, glow: 0 }), g.line([0, -3.1], [0, 3.1], { c: 'dim', w: 2, glow: 0 })).show(0.3);
          const el = g.param((q) => [3 * Math.cos(q), 2 * Math.sin(q)], [0, TAU], { c: 'gold', w: 7 });
          el.show(0.4);
          s.at(0.8);
          el.pulse(0.9, { by: 1.5 });
          s.at('two', -0.1);
          g.circle(O, 3, { c: 'blue', w: 4 }).draw(1.1);
          g.circle(O, 2, { c: 'pink', w: 4 }).draw(1.1, { delay: 1.6 });
          s.at('ray', -0.1);
          g.line(O, at(3.35), { c: 'green', w: 5 }).draw(0.7);
          g.arc(O, 0.62, 0, () => w.v, { c: 'green', w: 5 }).show(0.4, { delay: 0.5 });
          g.label('$\\varphi$', () => (w.v < 40 * RAD ? [0.78, -0.32] : [0.98 * Math.cos(w.v / 2), 0.98 * Math.sin(w.v / 2)]), { size: 44, c: 'green' }).show(0.4, { delay: 0.6 });
          w.to(65 * RAD, 1.4, { delay: 0.6 });
          s.at('x', -0.1);
          g.dot(at(3), { c: 'blue', r: 12 }).pop();
          g.line(at(3), M, { c: 'blue', w: 5, dash: true }).draw(0.8, { delay: 0.4 });
          s.at('y', -0.1);
          g.dot(at(2), { c: 'pink', r: 12 }).pop();
          g.line(at(2), M, { c: 'pink', w: 5, dash: true }).draw(0.8, { delay: 0.4 });
          s.at('m');
          const dm = g.dot(M, { c: 'gold', r: 16 });
          dm.pop();
          dm.pulse(0.7, { by: 1.6, delay: 0.5 });
          w.to(45 * RAD, 1.2, { delay: 0.6 });
          const X = 1040;
          s.at('bad', -0.1);
          s.tex(() => `\\varphi=${Math.round(w.v / RAD)}^\\circ`, [X, 150], { size: 72, c: 'green' }).pop();
          s.at('bad', 1.5);
          g.line(O, M, { c: 'red', w: 8 }).draw(0.8);
          s.at('deg', -0.1);
          const tilt = () => ((Math.atan2(M()[1], M()[0]) / RAD) + 360) % 360;
          s.label('连线的倾斜角', [X, 270], { size: 38, c: 'red' }).show();
          s.tex(() => `${Math.round(w.v > TAU - 0.01 ? 360 : tilt())}^\\circ`, [X, 350], { size: 88, c: 'red' }).pop();
          s.at('rule', 0.2);
          w.to(75 * RAD, 1.6);
          w.to(25 * RAD, 2, { delay: 1.8 });
          s.tex('\\tan\\text{倾斜角}=\\frac{\\pink{2}}{\\blue{3}}\\tan\\varphi', [X, 500], { size: 44 }).show(0.5, { delay: 1 });
        },
      },
      {
        title: '会伸缩的笔杆',
        say: '再换一块画板：[arm]一根笔杆，绕着一点转，还能伸能缩。[th]朝哪个方向，[rho]伸出多长，两个数也能定住一个点，这就是极坐标。[rule]让长度听方向的，等于 4 倍{$\\cos\\theta$|余弦西塔}，[draw]笔杆从朝下转到朝上，画出来的，又是一个圆！[why]因为直径 4 对着的是直角，笔杆这条直角边，正好就是 4 倍余弦。',
        draw(s) {
          const g = s.plane({ x: [-2.1, 5.1], y: [-2.8, 2.8], box: [15, 5, 806, 628], axes: false });
          const w = s.num(20 * RAD, { min: -90 * RAD, max: 90 * RAD, step: RAD * 5, label: '笔杆的方向 $\\theta$', fmt: deg });
          const r = s.num(1.2);
          const mode = s.num(0);
          const rho = () => (mode.v ? 4 * Math.cos(w.v) : r.v);
          const M = () => [rho() * Math.cos(w.v), rho() * Math.sin(w.v)];
          const O = [0, 0];
          s.at(0.1);
          for (const q of [1, 2, 3, 4]) g.circle(O, q, { c: 'faint', w: 2, glow: 0 }).show(0.4, { delay: q * 0.1 });
          g.line(O, [4.95, 0], { c: 'dim', w: 4 }).draw(0.7);
          s.at('arm', -0.1);
          g.line(O, () => [4.6 * Math.cos(w.v), 4.6 * Math.sin(w.v)], { c: 'dim', w: 3, dash: true }).show();
          const arm = g.line(O, M, { c: 'violet', w: 11 });
          arm.draw(0.5);
          g.dot(O, { c: 'ink', r: 12 }).pop();
          const pen = g.dot(M, { c: 'gold', r: 16 });
          pen.pop(0.4, { delay: 0.4 });
          w.to(75 * RAD, 1.1, { delay: 0.5 });
          r.to(2.4, 0.8, { delay: 1.7 });
          const X = 1040;
          s.at('th', -0.1);
          g.arc(O, 0.6, 0, () => w.v, { c: 'green', w: 5 }).show();
          g.label('$\\theta$', () => [0.95 * Math.cos(w.v / 2), 0.95 * Math.sin(w.v / 2)], { size: 42, c: 'green' }).show();
          w.to(40 * RAD, 1);
          s.tex(() => `\\theta=${Math.round(w.v / RAD)}^\\circ`, [X, 110], { size: 60, c: 'green' }).show();
          s.at('rho', -0.1);
          s.tex(() => `\\rho=${num(rho(), 2)}`, [X, 200], { size: 60, c: 'violet' }).show();
          r.to(3.4, 1);
          r.to(4 * Math.cos(40 * RAD), 1, { delay: 2.2 });
          s.at('rule', 0.4);
          const e = s.tex('\\violet{\\rho}=4\\cos\\green{\\theta}', [X, 330], { size: 66 });
          e.write(1.2);
          mode.to(1, 0.01, { delay: 0.4 });
          w.to(-90 * RAD, 1.4, { delay: 1.4 });
          s.at('draw', -0.1);
          const T = Math.max(3, s.span('draw', 'why') - 0.6);
          const from = [-90 * RAD];
          const cv = g.param((q) => [4 * Math.cos(q) ** 2, 4 * Math.cos(q) * Math.sin(q)], [from[0], () => Math.max(w.v, from[0])], { c: 'gold', w: 8, n: 160 });
          cv.show(0.1);
          w.to(90 * RAD, T, { ease: 'lin' });
          s.at('draw', T);
          cv.hide(0.05);
          g.circle([2, 0], 2, { c: 'gold', w: 8 }).show(0.05);
          s.at('why', -0.1);
          w.to(35 * RAD, 1.3);
          const dia = g.line(O, [4, 0], { c: 'blue', w: 8, label: '4', dir: 'down', lab: { size: 48 } });
          dia.draw(0.7, { delay: 0.9 });
          g.line(M, [4, 0], { c: 'pink', w: 5 }).draw(0.6, { delay: 1.6 });
          g.right(O, M, [4, 0], { r: 24 }).draw(0.4, { delay: 2.2 });
          s.tex('(x-2)^2+y^2=4', [X, 470], { size: 50, c: 'gold' }).show(0.5, { delay: 2.6 });
          w.to(55 * RAD, 2, { delay: 3 });
        },
      },
      {
        title: '画一朵花',
        say: '让笔杆伸缩得勤快些：[three]余弦里的角，先乘一个 3。[draw]转一圈，伸缩三回，画出三片花瓣。[neg]算出负数怎么办？长度没有负的，笔就抬起来。[more]乘 5，五片；乘 8，八片。[fin]回头看两个旋钮的画板，也画得出这朵花：左手管 x，右手管 y，只要听同一个参数，再绕的曲线，也只是两只手各走各的。',
        draw(s) {
          const g = s.plane({ x: [-5, 4.3], y: [-3.55, 3.55], box: [15, 5, 822, 628], axes: false });
          const n = s.num(3, { min: 1, max: 9, step: 1, label: '角先乘几', fmt: (v) => num(v, 0) });
          const w = s.num(-30 * RAD);
          const seen = s.num(-30 * RAD);
          const K = () => Math.round(n.v);
          const rho = (q) => 3 * Math.cos(K() * q);
          const pt = (q) => [Math.max(0, rho(q)) * Math.cos(q), Math.max(0, rho(q)) * Math.sin(q)];
          const M = () => pt(w.v);
          const O = [0, 0];
          s.at(0.1);
          for (const q of [1, 2, 3]) g.circle(O, q, { c: 'faint', w: 2, glow: 0 }).show(0.4);
          const guide = g.line(O, () => [3.4 * Math.cos(w.v), 3.4 * Math.sin(w.v)], { c: 'dim', w: 3, dash: true });
          guide.show(0.4);
          const cv = g.custom((ctx, { P, c }) => {
            const from = -30 * RAD;
            const to = Math.min(seen.v, from + TAU);
            const line = () => {
              ctx.beginPath();
              let up = true;
              const N = 720;
              for (let i = 0; i <= N; i++) {
                const q = from + ((to - from) * i) / N;
                if (rho(q) < -0.02) {
                  up = true;
                  continue;
                }
                const [x, y] = P(pt(q));
                ctx[up ? 'moveTo' : 'lineTo'](x, y);
                up = false;
              }
            };
            ctx.lineJoin = 'round';
            for (const [lw, al] of [[20, 0.14], [7, 1]]) {
              line();
              ctx.lineWidth = lw;
              ctx.strokeStyle = c('gold', al);
              ctx.stroke();
            }
          });
          cv.show(0.1);
          g.line(O, M, { c: 'violet', w: 10 }).show(0.4);
          g.dot(O, { c: 'ink', r: 11 }).show(0.4);
          const pen = g.custom((ctx, { P, c }) => {
            const up = rho(w.v) < -0.02;
            const [x, y] = P(M());
            ctx.lineWidth = 5;
            ctx.strokeStyle = c('gold');
            ctx.fillStyle = up ? 'rgb(8,10,28)' : c('gold');
            ctx.beginPath();
            ctx.arc(x, y, 14, 0, 7);
            ctx.fill();
            ctx.stroke();
          });
          pen.show(0.4);
          const X = 1050;
          s.at('three', -0.1);
          s.tex(() => `\\rho=3\\cos ${K() === 1 ? '' : `\\orange{${K()}}`}\\theta`, [X, 120], { size: 68 }).write(1);
          s.at('draw', -0.4);
          const T = Math.max(6, s.span('draw', 'more') - 0.5);
          w.to(330 * RAD, T, { ease: 'lin' });
          seen.to(330 * RAD, T, { ease: 'lin' });
          s.at('neg');
          const st = s.label(() => (rho(w.v) < -0.02 ? '负数，抬笔' : '落笔'), [X, 230], { size: 46, c: 'violet' });
          st.show();
          s.at('more', -0.1);
          st.hide(0.3);
          n.to(5, 0.5);
          s.label(() => `${K()} 片花瓣`, [X, 240], { size: 56, c: 'orange' }).show(0.4, { delay: 0.3 });
          s.at('more', 1.8);
          n.to(8, 0.8);
          s.at('fin', -0.1);
          n.to(3, 0.8);
          const XB = () => [M()[0], -3.3];
          const YB = () => [-4.6, M()[1]];
          s.group(g.line([-3, -3.3], [3, -3.3], { c: 'blue', w: 4, a: 0.5 }), g.line([-4.6, -3], [-4.6, 3], { c: 'pink', w: 4, a: 0.5 })).show(0.5, { delay: 0.6 });
          s.group(g.line(XB, M, { c: 'blue', w: 4, dash: true }), g.line(YB, M, { c: 'pink', w: 4, dash: true }), g.dot(XB, { c: 'blue', r: 14 }), g.dot(YB, { c: 'pink', r: 14 })).show(0.5, { delay: 0.8 });
          const d1 = dial(s, [960, 430], () => M()[0] * 1.2, 'blue');
          const d2 = dial(s, [1140, 430], () => M()[1] * 1.2, 'pink');
          s.group(d1, d2).pop(0.4, { gap: 0.3, delay: 1 });
          s.label('$x$', [960, 510], { size: 48, c: 'blue' }).show(0.4, { delay: 1.2 });
          s.label('$y$', [1140, 510], { size: 48, c: 'pink' }).show(0.4, { delay: 1.5 });
          w.to(600 * RAD, 10, { ease: 'lin' });
        },
      },
    ],
  };
};
