// 任意角与弧度制
// 核心画面：一根和半径一样长的绳子贴着圆弯过去，撑开的角就是 1 弧度；圆放大缩小，角一动不动
export default ({ PI, TAU, range, lerp }) => {
  // 从 (x0,y0) 出发、朝 h 方向、弯曲程度 k（向左弯为正）的一根绳子，长度 L 始终不变
  const rope = (x0, y0, h, k, L, n = 48) => range(n + 1).map((i) => {
    const t = (L * i) / n;
    if (Math.abs(k) < 1e-5) return [x0 + t * Math.cos(h), y0 + t * Math.sin(h)];
    return [x0 + (Math.sin(h + k * t) - Math.sin(h)) / k, y0 - (Math.cos(h + k * t) - Math.cos(h)) / k];
  });
  const on = (a, r = 1) => [r * Math.cos(a), r * Math.sin(a)];
  // 度数写成几分之几 π
  const piOf = (deg) => {
    const n = Math.round(deg / 30);
    if (Math.abs(deg - n * 30) > 0.6) return `${(deg / 180).toFixed(2)}\\pi`;
    if (!n) return '0';
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const g = gcd(Math.abs(n), 6);
    const [a, b] = [Math.abs(n) / g, 6 / g];
    const top = a === 1 ? '\\pi' : `${a}\\pi`;
    return `${n < 0 ? '-' : ''}${b === 1 ? top : `\\frac{${top}}{${b}}`}`;
  };

  return {
    scenes: [
      {
        title: '为什么是 360',
        say: '一圈是 360 度。[why]可为什么偏偏是 360？这是人定下来的，[n400]分成 400 份、[n100]100 份，也没什么不行。[alien]要是给外星人写信，告诉它转多大一个角，[deg]写 90 度，它肯定看不懂。[q]有没有一种量角的办法，只要有圆，谁都能懂？',
        draw(s) {
          const c = [350, 325];
          const N = s.num(360);
          const ring = s.circle(c, 230, { c: 'violet', w: 4 });
          const ticks = s.custom((ctx, { p, c: col }) => {
            const n = Math.max(1, Math.round(N.v));
            ctx.lineWidth = n > 150 ? 1.6 : 2.6;
            for (let i = 0; i < n * p; i++) {
              const a = -(i / n) * TAU;
              const r0 = i % 10 ? 206 : 188;
              ctx.strokeStyle = col(i % 10 ? 'dim' : 'ink', i % 10 ? 0.55 : 0.9);
              ctx.beginPath();
              ctx.moveTo(c[0] + r0 * Math.cos(a), c[1] + r0 * Math.sin(a));
              ctx.lineTo(c[0] + 228 * Math.cos(a), c[1] + 228 * Math.sin(a));
              ctx.stroke();
            }
          });
          s.at(0.1);
          ring.draw(1);
          ticks.draw(1.4);
          const num = s.label(() => `${Math.round(N.v)}`, [350, 325], { size: 96, c: 'gold' });
          num.show(0.5, { delay: 0.4 });
          s.at('why', 0.2);
          num.pulse(0.9, { by: 1.25 });
          s.at('n400', -0.6);
          N.to(400, 0.9);
          s.at('n100', -0.5);
          N.to(100, 0.8);
          s.at('alien');
          const et = s.icon('👽', [960, 400], { size: 190 });
          et.pop(0.6);
          N.to(360, 1.2);
          s.at('alien', 1.2);
          num.hide(0.4);
          const ray = [s.line(c, [580, 325], { c: 'ink', w: 5 }), s.line(c, [350, 95], { c: 'ink', w: 5 })];
          s.group(ray).draw(0.7, { gap: 0.3 });
          s.sector(c, 90, -PI / 2, 0, { c: 'gold', fill: 0.3, w: 4 }).show(0.4, { delay: 0.8 });
          s.at('deg');
          s.label('$90^\\circ$', [455, 220], { size: 56, c: 'gold' }).pop();
          s.at('deg', 0.6);
          s.panel(820, 90, 280, 150, { c: 'gold' }).show(0.4);
          const huh = s.label('$90^\\circ$ ???', [960, 165], { size: 58, c: 'gold' });
          huh.show(0.4);
          s.at('q');
          et.turn(0.18, 0.4);
          et.turn(-0.18, 0.5, { delay: 0.5 });
          et.turn(0, 0.4, { delay: 1.1 });
          huh.set('$\\bigcirc$ ?', 0.4, { c: 'violet' }).pulse(0.9, { by: 1.2, delay: 1 });
          ring.pulse(1, { by: 2, delay: 1.4 });
        },
      },
      {
        title: '圆自带的尺子',
        say: '有。圆自己就带着一把尺子，[r]就是半径。剪一根和半径一样长的软绳子，[up]立起来，[bend]贴着圆边弯过去。[ang]它撑开的这个角，就叫 1 弧度。[big]圆变大，绳子跟着变长，[same]角却一点没动。[small]圆变小，也一样。[so]所以量角只看一件事：弧长是半径的几倍。',
        draw(s) {
          const g = s.plane({ x: [-1.62, 1.62], y: [-1.55, 1.55], box: [30, 15, 650, 622], axes: false });
          const O = [0, 0];
          const R = s.num(1, { min: 0.5, max: 1.5, step: 0.05, label: '半径', fmt: (v) => (v * 10).toFixed(1) });
          const p = s.num(0); // 绳子从半径上立起来
          const k = s.num(0); // 绳子弯过去
          s.at(0);
          g.circle(O, R, { c: 'violet', w: 4 }).draw(0.9);
          g.dot(O, { c: 'ink', r: 7 }).show(0.3, { delay: 0.3 });
          s.at('r');
          const rad = g.line(O, () => [R.v, 0], { c: 'blue', w: 7 });
          rad.draw(0.6);
          const cord = g.path(() => rope(R.v, 0, PI - (p.v * PI) / 2, k.v / R.v, R.v), { c: 'gold', w: 9 });
          s.at('r', 1.4);
          cord.draw(0.9);
          s.at('up');
          p.to(1, 0.8);
          s.at('bend');
          k.to(1, 1.4);
          s.at('ang');
          const end = () => on(1, R.v);
          const side = g.line(O, end, { c: 'blue', w: 7 });
          side.draw(0.6);
          const ang = g.angle([1, 0], O, () => on(1), { c: 'pink', r: 62, w: 5, fill: 0.3 });
          ang.draw(0.6, { delay: 0.4 });
          g.label('1 弧度', () => on(0.5, R.v), { size: 44, c: 'pink', dir: 'right', gap: 36 }).show(0.4, { delay: 0.7 });
          const t = [
            s.label(() => `半径 ${(R.v * 10).toFixed(1)}`, [960, 150], { size: 46, c: 'blue' }),
            s.label(() => `弧长 ${(R.v * 10).toFixed(1)}`, [960, 225], { size: 46, c: 'gold' }),
          ];
          s.group(t).show(0.5, { gap: 0.4, delay: 1 });
          s.at('big');
          R.to(1.5, 1.6);
          s.at('same', 0.2);
          ang.pulse(0.9, { by: 1.8 });
          s.at('small', -0.1);
          R.to(0.6, 1.8);
          s.at('so');
          R.to(1, 1.2);
          const f = s.tex('\\frac{\\gold{弧长}}{\\blue{半径}}=\\pink{1}', [960, 390], { size: 68 });
          f.write(1.1);
          s.label('角 = 弧长是半径的几倍', [960, 540], { size: 38, c: 'pink' }).show(0.5, { delay: 1.6 });
        },
        ask: { q: '用这样的绳子，一根接一根贴着圆绕一整圈，要几根？', options: ['正好 6 根', '6 根多一点', '正好 3 根'], answer: 1, why: '圆的一圈是半径的 $2\\pi$ 倍，大约 6.28。下面真的绕一圈看看。' },
      },
      {
        title: '绕一圈几根',
        say: '一根，[r2]两根，三根，[r4]四根，五根，六根，[gap]还差一小段！整圈是 6.28 根，也就是{$2\\pi$|二派}弧度。[half]半圈就是{$\\pi$|派}弧度，等于 180 度。[one]一除，1 弧度大约是 57.3 度。[hex]为什么不是 60 度？绳子绷直了，六根正好围成六边形，一根占 60 度；[arc]弯着贴在圆上，就够不到那么远。',
        draw(s) {
          const g = s.plane({ x: [-1.3, 1.3], y: [-1.22, 1.22], box: [50, 15, 660, 620], axes: false });
          const O = [0, 0];
          s.at(0);
          g.circle(O, 1, { c: 'violet', w: 3, a: 0.6 }).show(0.4);
          const first = g.line(O, [1, 0], { c: 'dim', w: 3 });
          first.show(0.3);
          const n = s.num(0);
          const count = s.label(() => `${Math.round(n.v)} 根`, [960, 130], { size: 76, c: 'gold' });
          count.show(0.3);
          const cords = range(6).map((i) => g.arc(O, 1, i, i + 1, { c: i % 2 ? 'orange' : 'gold', w: 10 }));
          const joints = range(1, 7).map((i) => g.line(on(i, 0.93), on(i, 1.07), { c: 'ink', w: 4 }));
          const put = (i) => {
            cords[i].draw(0.45);
            joints[i].show(0.2, { delay: 0.4 });
            n.set(i + 1);
          };
          s.at(0.35);
          put(0);
          s.at('r2');
          s.stagger([1, 2], 0.7, put);
          s.at('r4');
          s.stagger([3, 4, 5], 0.6, put);
          s.at('gap', 0.1);
          const rest = g.arc(O, 1, 6, TAU, { c: 'pink', w: 12 });
          rest.draw(0.6);
          rest.pulse(0.8, { by: 1.8, delay: 0.6 });
          s.at('gap', 1.4);
          const c2 = count.set('$6.28$ 根 $=2\\pi$', 0.4, { size: 64 });
          s.at('half');
          s.group(cords.slice(3), rest, joints.slice(3)).dim(0.18, 0.5);
          cords[3].dim(0.18, 0.5);
          const halfArc = g.arc(O, 0.42, 0, PI, { c: 'green', w: 6, head: 20 });
          halfArc.draw(1);
          g.line([-1, 0], O, { c: 'dim', w: 3 }).draw(0.5);
          const t1 = s.tex('\\green{\\pi}\\text{ 弧度}=180^\\circ', [960, 270], { size: 60 });
          t1.write(1);
          s.at('one');
          halfArc.hide(0.4);
          const l1 = g.line(O, on(1), { c: 'gold', w: 5 });
          l1.draw(0.5);
          g.angle([1, 0], O, on(1), { c: 'gold', r: 74, w: 4, fill: 0.2 }).draw(0.5, { delay: 0.3 });
          const t2 = s.tex('\\gold{1}\\text{ 弧度}\\approx\\gold{57.3^\\circ}', [960, 400], { size: 60 });
          t2.write(1, { delay: 0.3 });
          s.at('hex', 0.8);
          const hex = range(6).map((i) => g.line(on((i * PI) / 3), on(((i + 1) * PI) / 3), { c: 'blue', w: 5 }));
          s.group(hex).draw(0.45, { gap: 0.3 });
          s.at('hex', 3);
          g.line(O, on(PI / 3), { c: 'blue', w: 4, dash: true }).draw(0.5);
                    s.at('arc');
          s.group(hex.slice(1)).dim(0.3);
          hex[0].pulse(0.9, { by: 1.7 });
          cords[0].pulse(0.9, { by: 1.7, delay: 0.9 });
          const A = g.P(on(1));
          s.group(c2, t1, t2).hide(0.4);
          s.cam(A[0] + 20, A[1] + 90, 1.9, 1.5, { delay: 0.4 });
          s.label('$57.3^\\circ$', [A[0] + 22, A[1] - 6], { size: 38, c: 'gold', dir: 'right' }).show(0.5, { delay: 1 });
          s.label('$60^\\circ$', [A[0] - 14, A[1] - 22], { size: 38, c: 'blue', dir: 'ul' }).show(0.5, { delay: 1.4 });
        },
      },
      {
        title: '转过头，往回转',
        say: '角还能更大。跳水运动员翻腾两周半，[div]是 900 度，也就是{$5\\pi$|五派}弧度。[dir]方向也算数：逆时针转，是正的；[neg]顺时针转，是负的。[clk]所以把分针拨快 10 分钟，是负 60 度。[same]从这里再转一整圈，到 300 度，[k]再来一圈，660 度，停的都是同一条边，只差整数圈。',
        draw(s) {
          const g = s.plane({ x: [-1.5, 1.5], y: [-1.45, 1.45], box: [30, 15, 660, 622], axes: false });
          const O = [0, 0];
          const th = s.num(0, { min: -720, max: 900, step: 30, label: '转过的角', fmt: (v) => `${Math.round(v)}°` });
          const rad = () => (th.v * PI) / 180;
          s.at(0);
          g.line(O, [1.42, 0], { c: 'dim', w: 4 }).draw(0.5);
          const ghost = g.line(O, on(-PI / 3, 1.4), { c: 'pink', w: 4, dash: true });
          g.line(O, () => on(rad(), 1.4), { c: 'gold', w: 7 }).draw(0.5);
          g.dot(O, { c: 'ink', r: 7 }).show(0.3);
          const coil = g.path(() => {
            const a = rad();
            return range(161).map((i) => on((a * i) / 160, 0.45 + (0.2 * Math.abs(a) * i) / 160 / TAU));
          }, { c: 'green', w: 5, head: 20 });
          coil.show(0.2, { delay: 0.6 });
          const diver = s.icon('🤸', [960, 200], { size: 170 });
          diver.pop(0.5);
          const deg = s.tex(() => `${Math.round(th.v)}^\\circ`, [960, 420], { size: 84, c: 'gold' });
          const pis = s.tex(() => `=${piOf(th.v)}`, [960, 535], { size: 64, c: 'green' });
          deg.show(0.4, { delay: 0.4 });
          s.at(0.8);
          const spin = Math.max(2.2, s.marks.div + 0.6 - s.t);
          th.to(900, spin);
          diver.turn(TAU * 2.5, spin);
          s.at('div', 0.7);
          deg.pulse(0.7, { by: 1.15 });
          pis.show(0.4);
          s.at('dir');
          diver.hide(0.4);
          th.to(0, 0.7);
          th.to(150, 1.6, { delay: 0.9 });
          s.at('neg', -0.2);
          th.to(-150, 1.8);
          s.at('clk', -0.5);
          th.to(0, 0.6);
          const clk = s.clock({ at: [960, 200], r: 150, time: s.num(0).to(10, 1.6, { delay: 1.2 }) });
          clk.show(0.4);
          th.to(-60, 1.6, { delay: 1.2 });
          s.at('clk', 2.8);
          ghost.show(0.4);
          deg.pulse(0.7, { by: 1.2 });
          s.at('same', 0.2);
          clk.hide(0.4);
          th.to(300, 2);
          const f = s.tex('-60^\\circ', [960, 120], { size: 56, c: 'dim' });
          f.show(0.4, { delay: 0.5 });
          s.tex('300^\\circ', [960, 200], { size: 56, c: 'dim' }).show(0.4, { delay: 2 });
          s.at('k', -0.1);
          th.to(660, 1.9);
          s.tex('660^\\circ', [960, 280], { size: 56, c: 'dim' }).show(0.4, { delay: 1.9 });
          ghost.pulse(0.9, { by: 1.9, delay: 2.1 });
        },
      },
      {
        title: '弧度好在哪里',
        say: '弧度好在哪里？算弧长，[l]角乘半径就行，因为角说的就是几个半径。[ex]半径 3，圆心角 60 度，化成弧度再乘，弧长 3.14。[bad]要是直接拿 60 乘 3，弧长 180？整个圆一圈还不到 19！[area]面积也好算：把一层层的弧都拉直，[tri]成了一个三角形，底是弧长，高是半径。',
        draw(s) {
          const X = 340;
          const Y = 70;
          const U = 133; // 每个单位 133 像素，半径 3 就是 399
          const al = s.num(PI / 3, { min: 0.3, max: 1.5, step: 0.05, label: '圆心角（弧度）', fmt: (v) => v.toFixed(2) });
          const k = s.num(0); // 0 是扇形，1 是拉直以后
          // 离顶点 r 的那一层，长度 r·α 不变，弯曲程度越来越小
          const layer = (r) => {
            const h = (r * al.v) / 2;
            const q = (1 - k.v) / r;
            return range(33).map((i) => {
              const t = lerp(-h, h, i / 32);
              return Math.abs(q) < 1e-6 ? [X + t, Y + r] : [X + Math.sin(q * t) / q, Y + r - (1 - Math.cos(q * t)) / q];
            });
          };
          const R = 3 * U;
          const body = s.custom((ctx, { p, c }) => {
            const n = 22;
            for (let j = 1; j <= n * p; j++) {
              const pts = layer((R * (j - 0.5)) / n);
              ctx.strokeStyle = c(j % 2 ? 'blue' : 'violet', 0.42);
              ctx.lineWidth = R / n;
              ctx.beginPath();
              pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])));
              ctx.stroke();
            }
          });
          const edge = (e) => s.path(() => [[X, Y], ...range(1, 21).map((j) => layer((R * j) / 20)[e])], { c: 'blue', w: 6 });
          const sides = [edge(0), edge(32)];
          const out = s.path(() => layer(R), { c: 'gold', w: 9 });
          s.at(0);
          s.group(sides).draw(0.7, { gap: 0.2 });
          out.draw(0.9, { delay: 0.6 });
          const ang = s.path(() => layer(74), { c: 'pink', w: 5 });
          const la = s.label('$\\alpha$', [X, Y + 104], { size: 42, c: 'pink' });
          s.at('l');
          s.group(ang, la).show(0.4);
          const f = s.tex('\\gold{l}=\\pink{\\alpha}\\,\\blue{r}', [960, 100], { size: 84 });
          f.write(0.8);
          out.pulse(0.9, { by: 1.6, delay: 0.8 });
          s.at('ex');
          const lr = s.label('$r=3$', () => [layer(R / 2)[32][0], layer(R / 2)[32][1]], { size: 42, c: 'blue', dir: 'right', gap: 34 });
          lr.show(0.4);
          const isT = () => Math.abs(al.v - PI / 3) < 0.004;
          const val = s.tex(() => `\\pink{${isT() ? '\\frac{\\pi}{3}' : al.v.toFixed(2)}}\\times\\blue{3}=\\gold{${(al.v * 3).toFixed(2)}}`, [960, 220], { size: 60 });
          val.show(0.5, { delay: 1.6 });
          s.at('bad');
          const no = s.tex('60\\times3=180\\ ?', [960, 340], { size: 60, c: 'red' });
          no.write(0.7);
          const far = s.line([30, 560], [1310, 560], { c: 'red', w: 9 });
          far.draw(1.4, { delay: 0.7 });
          s.at('bad', 2.6);
          const lap = s.label('一整圈 $2\\pi\\times3\\approx18.8$', [960, 440], { size: 42 });
          lap.show(0.5);
          s.at('area', -0.2);
          s.group(no, far, lap).hide(0.4);
          s.group(ang, la, lr).hide(0.4);
          body.draw(1.2);
          s.at('area', 2);
          const until = Math.max(1.8, s.marks.tri + 0.6 - s.t);
          k.to(1, until);
          s.at('tri', 0.7);
          s.brace(() => layer(R)[0], () => layer(R)[32], { c: 'gold', side: -1, label: () => `$l=${(al.v * 3).toFixed(2)}$`, lab: { size: 40 }, off: 12, h: 18 }).draw(0.6);
          s.line([X, Y], [X, Y + R], { c: 'ink', w: 4, dash: true, label: '$r=3$', dir: 'right', lab: { size: 40, bg: true, gap: 10 } }).draw(0.6, { delay: 0.9 });
          s.tex(() => `S=\\frac12\\gold{l}\\,\\blue{r}\\approx${(al.v * 4.5).toFixed(2)}`, [960, 400], { size: 66 }).write(1, { delay: 0.8 });
        },
      },
      {
        title: '给外星人回信',
        say: '现在这封信好写了：[m]画一个圆，从这里出发，沿着边走 1.57 个半径。[ok]不用懂 360，它也能画出一个分毫不差的直角。[end2]弧度说的就是：沿着圆，走了几个半径。',
        draw(s) {
          const g = s.plane({ x: [-1.25, 1.25], y: [-1.2, 1.2], box: [50, 15, 640, 620], axes: false });
          const O = [0, 0];
          const a = s.num(0.001, { min: 0, max: 6.28, step: 0.01, label: '走了几个半径', fmt: (v) => v.toFixed(2) });
          s.at(0.1);
          const et = s.icon('👽', [960, 440], { size: 170 });
          et.pop(0.5);
          s.at('m');
          g.circle(O, 1, { c: 'violet', w: 4 }).draw(0.8);
          g.line(O, [1, 0], { c: 'blue', w: 7 }).draw(0.5, { delay: 0.5 });
          const me = g.dot(() => on(a.v), { c: 'gold', r: 14 });
          me.pop(0.4, { delay: 0.9 });
          const way = g.arc(O, 1, 0, () => a.v, { c: 'gold', w: 10 });
          way.show(0.1, { delay: 1 });
          const v = s.tex(() => `${a.v.toFixed(2)}\\,\\blue{r}`, [960, 170], { size: 92, c: 'gold' });
          v.show(0.4, { delay: 1 });
          s.at('m', 1.6);
          a.to(PI / 2, Math.max(1.6, s.marks.ok - 0.4 - s.t));
          s.at('ok', 0.4);
          g.line(O, () => on(a.v), { c: 'blue', w: 7 }).draw(0.6);
          // 正好 90 度时是直角标记，拖开以后换成普通的角
          g.path(() => (Math.abs(a.v - PI / 2) < 0.012 ? [[0.16, 0], [0.16, 0.16], [0, 0.16]] : range(41).map((i) => on((a.v * i) / 40, 0.2))), { c: 'pink', w: 5 }).draw(0.5, { delay: 0.6 });
          et.scale(1.25, 0.5, { delay: 1 });
          et.scale(1, 0.5, { delay: 1.6 });
          s.at('end2');
          way.pulse(1.2, { by: 1.7 });
          s.label('沿着圆，走了几个半径', [960, 290], { size: 42 }).show(0.6);
          me.pulse(0.9, { by: 1.6, delay: 1.2 });
        },
      },
    ],
  };
};
