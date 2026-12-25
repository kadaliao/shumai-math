// 函数的零点与二分法
// 核心画面：中间一段被挡住，绳子一头在地下一头在地上，怎么抖都得穿过地面；再把穿过的地方一刀一刀砍半，几步就夹住
export default ({ PI, range, lerp, clamp }) => {
  const UP = 'gold'; // 地面以上，得数为正
  const DN = 'blue'; // 地面以下，得数为负
  const HIT = 'green'; // 穿过地面的地方
  const f = (x) => x ** 3 + x - 3;
  const sg = (v) => (v < 0 ? '-' : '+');
  /** 二分到第 n 步的区间 */
  const cut = (n) => {
    let [a, b] = [1, 2];
    for (let i = 0; i < n; i++) {
      const m = (a + b) / 2;
      if (f(m) < 0) a = m;
      else b = m;
    }
    return [a, b];
  };

  return {
    scenes: [
      {
        title: '挡住的一段',
        say: '一根绳子，左头埋在地下，右头露在地上，[hide]中间一段被木板挡住了。[ask1]看不见中间，你敢不敢说：绳子一定在某个地方穿过了地面？[w1]它可以慢慢爬上来，[w2]可以突然蹿上来，[w3]也可以上上下下好几回。',
        draw(s) {
          const Y = 330;
          const [L, R] = [330, 950];
          s.at(0.1);
          const ground = s.line([40, Y], [1240, Y], { c: 'dim', w: 6 });
          ground.draw(0.6);
          s.label('地面', [90, Y - 30], { size: 36, c: 'dim' }).show(0.4, { delay: 0.3 });
          const rope = (x0, x1, y) => s.custom((ctx, { c, p }) => {
            ctx.lineWidth = 9;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            const n = 160;
            for (let i = 0; i < n * p; i++) {
              const [xa, xb] = [lerp(x0, x1, i / n), lerp(x0, x1, (i + 1) / n)];
              const [ya, yb] = [y(xa), y(xb)];
              ctx.strokeStyle = c((ya + yb) / 2 > Y ? DN : UP);
              ctx.beginPath();
              ctx.moveTo(xa, ya);
              ctx.lineTo(xb, yb);
              ctx.stroke();
            }
          });
          const lf = (x) => 480 + 26 * Math.sin((x - 60) / 60);
          const rf = (x) => 180 + 22 * Math.sin((x - 950) / 55);
          rope(150, L, lf).draw(0.8, { delay: 0.2 });
          rope(R, 1130, rf).draw(0.8, { delay: 1.3 });
          const A = s.dot([150, lf(150)], { c: DN, r: 16 });
          const B = s.dot([1130, rf(1130)], { c: UP, r: 16 });
          A.pop(0.4, { delay: 0.2 });
          B.pop(0.4, { delay: 2 });
          s.at('hide', 0);
          const board = s.rect(L, 60, R - L, 540, { c: 'dim', w: 4, fill: 0.3 });
          board.show(0.5);
          const q = s.label('**？**', [640, 200], { size: 110, c: 'ink' });
          s.at('ask1', 0.2);
          q.pop(0.5);
          s.at('ask1', 2.6);
          const g = s.line([L, Y], [R, Y], { c: 'red', w: 7 });
          g.draw(0.8);
          // 三种猜法，用虚影在木板上晃一下
          const mid = (fn) => (x) => {
            const u = (x - L) / (R - L);
            return lerp(lf(L), rf(R), fn(u));
          };
          const st = (u) => u * u * (3 - 2 * u);
          const ways = [st, (u) => st(clamp((u - 0.55) / 0.16, 0, 1)) + 0.05 * Math.sin(u * 18) * u * (1 - u) * 4, (u) => st(u) + 0.75 * Math.sin(u * PI * 5) * Math.sin(u * PI)];
          const W = ways.map((w) => rope(L, R, mid(w)));
          s.at('w1', -0.3);
          q.hide(0.3);
          g.hide(0.3);
          W[0].draw(1.3, { delay: 0.2 });
          s.at('w2', 0);
          W[0].hide(0.3);
          W[1].draw(1.3, { delay: 0.2 });
          s.at('w3', 0);
          W[1].hide(0.3);
          W[2].draw(1.6, { delay: 0.2 });
        },
        ask: { q: '左头在地下，右头在地上，绳子中间没有断。它一定会穿过地面吗？', options: ['一定', '不一定，看中间怎么走'], answer: 0, why: '不管中间怎么拐，从下面到上面，总要经过正好等于地面的高度。' },
      },
      {
        title: '不断就得穿过',
        say: '随你怎么甩这根绳子，[shake]穿过地面的点会跑来跑去，会一个变三个，就是不会没有。[name]函数图象也一样：[f1]一头小于 0，[f2]一头大于 0，中间又没有断，就必定有一处正好等于 0。[zero]让函数等于 0 的那个 x，叫零点。[num]它是横轴上的一个数，不是一个点。',
        draw(s) {
          const g = s.plane({ x: [0, 10], y: [-3.2, 3.4], box: [70, 20, 1140, 590], ticks: false, grid: false });
          s.at(0);
          g.line([0, 0], [10, 0], { c: 'dim', w: 6 }).show(0.3);
          const w = s.num(0.15); // 甩动的大小
          const ph = s.num(0);
          const h = (x) => {
            const u = (x - 1) / 8;
            const env = Math.sin(PI * u);
            return lerp(-2, 2, u) + env * w.v * 2.9 * Math.sin(u * 2 * PI * 1.5 + ph.v) - env * 0.3;
          };
          s.custom((ctx, { c }) => {
            ctx.lineWidth = 9;
            ctx.lineCap = 'round';
            const n = 240;
            for (let i = 0; i < n; i++) {
              const [a, b] = [1 + (8 * i) / n, 1 + (8 * (i + 1)) / n];
              ctx.strokeStyle = c(h((a + b) / 2) < 0 ? DN : UP);
              ctx.beginPath();
              ctx.moveTo(...g.P([a, h(a)]));
              ctx.lineTo(...g.P([b, h(b)]));
              ctx.stroke();
            }
          }).show(0.3);
          // 所有穿过横轴的地方
          s.custom((ctx, { c }) => {
            const n = 400;
            for (let i = 0; i < n; i++) {
              const [a, b] = [1 + (8 * i) / n, 1 + (8 * (i + 1)) / n];
              if (h(a) * h(b) > 0) continue;
              const [X, Y] = g.P([(a + b) / 2, 0]);
              ctx.fillStyle = c(HIT, 0.25);
              ctx.beginPath();
              ctx.arc(X, Y, 34, 0, 7);
              ctx.fill();
              ctx.fillStyle = c(HIT);
              ctx.beginPath();
              ctx.arc(X, Y, 15, 0, 7);
              ctx.fill();
            }
          }).show(0.3, { delay: 0.4 });
          const [A, B] = [g.dot([1, -2], { c: DN, r: 16 }), g.dot([9, 2], { c: UP, r: 16 })];
          s.group(A, B).show(0.3);
          w.to(0.45, 1.6);
          s.at('shake', 0);
          const D = Math.max(4, s.span('shake', 'name') - 0.4);
          w.to(1, D * 0.4);
          ph.to(5.6, D, { ease: 'io' });
          w.to(0.62, D * 0.5, { delay: D * 0.5 });
          s.at('name', 0);
          w.to(0.1, 1.3);
          ph.to(6.28, 1.3);
          s.at('f1', -0.1);
          A.pulse(0.7, { by: 1.6 });
          g.label('$f(a)<0$', [1, -2], { dir: 'down', size: 48, c: DN, gap: 22 }).show(0.4);
          s.at('f2', -0.1);
          B.pulse(0.7, { by: 1.6 });
          g.label('$f(b)>0$', [9, 2], { dir: 'up', size: 48, c: UP, gap: 22 }).show(0.4);
          s.at('zero', 0);
          const z = 5.3;
          const root = () => {
            let [a, b] = [1, 9];
            for (let i = 0; i < 30; i++) {
              const m = (a + b) / 2;
              if (h(m) < 0) a = m;
              else b = m;
            }
            return a;
          };
          const tag = g.label('$f(x_0)=0$', () => [root(), 0.35], { dir: 'ul', size: 54, c: HIT });
          tag.show(0.5, { delay: 0.8 });
          s.at('num', 0);
          const x0 = g.label('$x_0$', () => [root(), 0], { dir: 'down', size: 60, c: HIT, gap: 34 });
          x0.pop(0.5);
          x0.pulse(0.8, { by: 1.4, delay: 0.8 });
          w.to(0.3, 1.2, { delay: 1.4 });
          w.to(0.1, 1.2, { delay: 2.7 });
        },
      },
      {
        title: '断开的绳子',
        say: '漏看“没有断”三个字，就会掉坑。[inv]看{$y=\\frac1x$|x 分之 1}，负 1 处是负 1，1 处是正 1，一负一正，[jump]可它在 0 那里断开了，从地下一跃就到了地上，一次也没碰到 0。[both]反过来，[same]两头都在地上，也不等于没有零点：绳子可以钻下去再钻上来。[rule]所以一负一正，说的是一定有；两头同号，什么也说不准。',
        draw(s) {
          const g = s.plane({ x: [-2.6, 2.6], y: [-3.1, 3.1], box: [40, 20, 560, 545], ticks: false, grid: false });
          const k = s.plane({ x: [-2.6, 2.6], y: [-3.1, 3.1], box: [680, 20, 560, 545], ticks: false, grid: false });
          s.at(0.1);
          g.show(0.4);
          s.at('inv', -0.6);
          const L = g.curve((x) => 1 / x, [-2.5, -0.325], { c: DN, w: 8 });
          const R = g.curve((x) => 1 / x, [0.325, 2.5], { c: UP, w: 8 });
          L.draw(0.8);
          R.draw(0.8, { delay: 0.8 });
          const A = g.dot([-1, -1], { c: DN, r: 15, label: '$-1$', dir: 'dl', lab: { size: 44 } });
          const B = g.dot([1, 1], { c: UP, r: 15, label: '$1$', dir: 'ur', lab: { size: 44 } });
          A.pop(0.4, { delay: 1.9 });
          B.pop(0.4, { delay: 3.2 });
          s.at('jump', 0);
          const gapL = g.line([0, -3], [0, 3], { c: 'red', w: 6, dash: true });
          gapL.draw(0.6);
          const u = s.num(0);
          const D = g.dot(() => (u.v < 1 ? [lerp(-1, -0.33, u.v), 1 / lerp(-1, -0.33, u.v)] : [lerp(0.33, 1, u.v - 1), 1 / lerp(0.33, 1, u.v - 1)]), { c: 'ink', r: 14 });
          D.show(0.2, { delay: 0.6 });
          u.to(0.999, 1.3, { delay: 0.7, ease: 'in' });
          u.to(1.001, 0.05, { delay: 2.05 });
          u.to(2, 1.3, { delay: 2.15, ease: 'out' });
          g.label('断开', [0, 0], { dir: 'dr', size: 46, c: 'red', gap: 16 }).show(0.4, { delay: 2.3 });
          s.at('both', 0);
          k.show(0.3);
          const h = s.num(0);
          const P = (x) => 1.7 + 0.35 * Math.cos(x * 2) * 0 - h.v * 2.6 * Math.exp(-((x) ** 2) / 0.9);
          s.custom((ctx, { c, p }) => {
            ctx.lineWidth = 8;
            ctx.lineCap = 'round';
            const n = 160;
            for (let i = 0; i < n * p; i++) {
              const [a, b] = [-2.3 + (4.6 * i) / n, -2.3 + (4.6 * (i + 1)) / n];
              ctx.strokeStyle = c(P((a + b) / 2) < 0 ? DN : UP);
              ctx.beginPath();
              ctx.moveTo(...k.P([a, P(a)]));
              ctx.lineTo(...k.P([b, P(b)]));
              ctx.stroke();
            }
          }).draw(0.7, { delay: 0.2 });
          s.group(k.dot([-2.3, 1.7], { c: UP, r: 15 }), k.dot([2.3, 1.7], { c: UP, r: 15 })).pop(0.4, { gap: 0.2, delay: 0.3 });
          s.at('same', 1.2);
          h.to(1, 1.6);
          const zr = () => Math.sqrt(-0.9 * Math.log(clamp(1.7 / (2.6 * Math.max(h.v, 0.01)), 0.0001, 1)));
          const Z = [-1, 1].map((q) => k.dot(() => [q * zr(), 0], { c: HIT, r: 15 }));
          s.group(Z).pop(0.4, { delay: 1.5 });
          s.at('rule', 0.1);
          s.label('一负一正，还得不断', [320, 606], { size: 42, c: HIT }).show(0.4);
          s.at('rule', 2.4);
          s.label('同号：说不准', [960, 606], { size: 42, c: UP }).show(0.4);
          h.to(0, 1.2);
          s.group(Z).hide(0.3);
          h.to(1, 1.2, { delay: 1.5 });
          s.group(Z).show(0.3, { delay: 2.6 });
        },
        ask: { q: '我在 $1$ 到 $1000$ 里想好一个整数。你每猜一次，我只说“大了”或“小了”。最多猜几次，保证能猜中？', options: ['$10$ 次', '$50$ 次', '$500$ 次'], answer: 0, why: '每次猜正中间，剩下的就少一半。$10$ 次对半砍，能分清 $1024$ 种情况。' },
      },
      {
        title: '一刀砍一半',
        say: '零点到底是几，也用这一招来猜。[eq]解{$x^3+x-3=0$|x 的立方，加 x，减 3，等于 0}，这种方程可没有顺手的公式。[ab]1 处是负 1，2 处是 7，零点夹在中间。[m1]取中点 1.5，得数是正的，右半边扔掉；[m2]再取 1.25，还是正的，再扔；[m3]1.125 是负的，这回扔左半边。[go]每一刀，范围都只剩一半。',
        draw(s) {
          const g = s.plane({ x: [0.93, 2.07], y: [-3.4, 7.8], box: [60, 76, 1160, 440], ticks: false, grid: false });
          const n = s.num(0, { min: 0, max: 10, step: 1, label: '砍了几刀', fmt: (v) => String(Math.round(v)) });
          const I = () => {
            const k = Math.floor(n.v + 1e-6);
            const [p, q] = [cut(k), cut(Math.min(10, k + 1))];
            const u = clamp(n.v - k, 0, 1);
            return [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
          };
          s.at(0.1);
          const ax = g.line([0.93, 0], [2.07, 0], { c: 'dim', w: 5 });
          ax.draw(0.5);
          s.at('eq', -0.2);
          const e = s.tex('x^3+x-3=0', [300, 60], { size: 64 });
          e.show(0.4);
          const qx = s.num(1.05);
          const who = g.label('**？**', () => [qx.v, 1], { size: 80, c: HIT });
          who.pop(0.4, { delay: 0.8 });
          qx.to(1.95, 2, { delay: 1.2 });
          qx.to(1.4, Math.max(0.6, s.span('eq', 'ab') - 3.4), { delay: 3.3 });
          who.hide(0.4, { delay: s.span('eq', 'ab') + 2.2 });
          // 曲线先藏着，只知道量过的几个点
          s.at('ab', 0);
          const bar = (x, d, lab) => {
            const col = f(x) < 0 ? DN : UP;
            const grp = s.group(
              g.line([x, 0], [x, f(x)], { c: col, w: 7 }),
              g.dot([x, f(x)], { c: col, r: 13 }),
              g.label(lab, [x, f(x)], { dir: f(x) < 0 ? 'down' : 'up', size: 40, c: col, gap: 12 }),
            );
            grp.show(0.4, { delay: d });
            return grp;
          };
          bar(1, 0.1, '$-1$');
          bar(2, 1.3, '$7$');
          const band = s.custom((ctx, { c }) => {
            const [a, b] = I();
            const [xa, y0] = g.P([a, 0]);
            const xb = g.P([b, 0])[0];
            ctx.fillStyle = c(HIT, 0.18);
            ctx.fillRect(xa, 130, xb - xa, 386);
            ctx.fillStyle = c(HIT);
            ctx.fillRect(xa, y0 - 7, Math.max(3, xb - xa), 14);
          });
          band.show(0.4, { delay: 2 });
          const iv = s.label(() => {
            const [a, b] = cut(Math.round(n.v));
            return `$${+a.toFixed(4)}$ ～ $${+b.toFixed(4)}$`;
          }, [900, 60], { size: 52, c: HIT });
          iv.show(0.4, { delay: 2.3 });
          // 底下一排长度条：一刀短一半
          const lens = range(0, 11).map((k) => s.custom((ctx, { c }) => {
            if (k > n.v + 0.02) return;
            ctx.fillStyle = c(HIT, k + 0.5 > n.v ? 1 : 0.35);
            ctx.fillRect(g.P([cut(k)[0], 0])[0], 540 + k * 9, Math.max(3, 1160 / 1.14 / 2 ** k), 6);
          }));
          s.group(lens).show(0.3, { delay: 2.3 });
          const step = (m, x, lab, k) => {
            s.at(m, 0);
            const cutl = g.line([x, -3.2], [x, 7], { c: 'red', w: 5, dash: true });
            cutl.draw(0.5);
            bar(x, 0.6, lab);
            n.to(k, 0.9, { delay: 1.9 });
            cutl.hide(0.3, { delay: 2.4 });
          };
          step('m1', 1.5, '$1.875$', 1);
          step('m2', 1.25, '$0.203$', 2);
          step('m3', 1.125, '$-0.451$', 3);
          s.at('go', 0);
          n.to(4, 0.7);
          n.to(5, 0.6, { delay: 0.9 });
          n.to(6, 0.6, { delay: 1.7 });
          n.to(7, 0.6, { delay: 2.4 });
        },
      },
      {
        title: '准到什么程度',
        say: '砍到什么时候停？看要多准。[zoom]一路放大盯着看：[z4]砍 4 刀，剩下 0.0625，已经不到 0.1，零点约 1.2；[z7]砍 7 刀，不到 0.01；[z10]砍 10 刀，不到 0.001。[only]还差一问：会不会漏掉别的零点？[mono]这条曲线一路上升，穿过一次就回不来。[back]所以，两头一负一正，中间不断，又一路上升：木板不用掀开，[last]也知道只穿了一次。',
        draw(s) {
          const n = s.num(0, { min: 0, max: 10, step: 1, label: '砍了几刀', fmt: (v) => String(Math.round(v)) });
          const Y = 200;
          const N = () => Math.round(n.v);
          s.at(0);
          // 放大镜：当前区间永远占满同样的宽度
          const lens = s.rect(140, Y - 74, 1000, 148, { c: HIT, w: 5, fill: 0.08, r: 16 });
          lens.show(0.3);
          const root = 1.2134116627622296;
          const view = () => {
            const k = Math.floor(n.v + 1e-6);
            const u = clamp(n.v - k, 0, 1);
            const [p, q] = [cut(k), cut(Math.min(10, k + 1))];
            return [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
          };
          const X = (x) => {
            const [a, b] = view();
            return 140 + ((x - a) / (b - a)) * 1000;
          };
          s.custom((ctx, { c }) => {
            ctx.save();
            ctx.beginPath();
            ctx.rect(140, Y - 74, 1000, 148);
            ctx.clip();
            ctx.lineWidth = 5;
            ctx.strokeStyle = c(DN);
            ctx.beginPath();
            ctx.moveTo(140, Y);
            ctx.lineTo(X(root), Y);
            ctx.stroke();
            ctx.strokeStyle = c(UP);
            ctx.beginPath();
            ctx.moveTo(X(root), Y);
            ctx.lineTo(1140, Y);
            ctx.stroke();
            // 每一刀留下的刀口
            for (let k = 0; k <= 10; k++) {
              for (const e of cut(k)) {
                ctx.strokeStyle = c('ink', 0.5);
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(X(e), Y - 26);
                ctx.lineTo(X(e), Y + 26);
                ctx.stroke();
              }
            }
            ctx.restore();
          }).show(0.3);
          s.dot(() => [X(root), Y], { c: HIT, r: 15 }).show(0.3);
          s.label(() => `$${+cut(N())[0].toFixed(5)}$`, [150, Y + 110], { size: 46, c: DN }).show(0.3);
          s.label(() => `$${+cut(N())[1].toFixed(5)}$`, [1130, Y + 110], { size: 46, c: UP }).show(0.3);
          s.label(() => `砍了 **${N()}** 刀，放大 ${2 ** N()} 倍`, [640, 70], { size: 46 }).show(0.4, { delay: 0.3 });
          const res = s.tex(() => `\\left(\\dfrac12\\right)^{${N()}}${N() > 5 ? '\\approx' : '='}${N() > 5 ? +(0.5 ** N()).toFixed(5) : 0.5 ** N()}`, [390, 440], { size: 60, c: HIT });
          s.at('zoom', 0);
          res.show(0.4);
          const D4 = Math.max(1.4, s.span('zoom', 'z4'));
          range(1, 5).forEach((k, i) => n.to(k, (D4 / 4) * 0.8, { delay: 0.1 + (i * D4) / 4 }));
          const ok = (t, y, m, d) => {
            const o = s.label(t, [930, y], { size: 48 });
            s.at(m, d);
            o.show(0.4);
            return o;
          };
          const o1 = ok('准到 $0.1$：约 $1.2$', 380, 'z4', 2.2);
          s.at('z7', -0.4);
          range(5, 8).forEach((k, i) => n.to(k, 0.4, { delay: i * 0.45 }));
          const o2 = ok('准到 $0.01$：约 $1.21$', 450, 'z7', 1.2);
          s.at('z10', -0.4);
          range(8, 11).forEach((k, i) => n.to(k, 0.4, { delay: i * 0.45 }));
          const o3 = ok('准到 $0.001$：约 $1.213$', 520, 'z10', 1.2);
          s.at('only', 0);
          s.group(o1, o2, o3, res).hide(0.3);
          n.to(0, 1.8);
          s.at('only', 1.4);
          const g = s.plane({ x: [-1.2, 2.6], y: [-4.5, 3.4], box: [330, 336, 620, 290], ticks: false, grid: false });
          g.show(0.4);
          s.at('mono', -0.2);
          const cv = [g.curve(f, [-0.75, root], { c: DN, w: 7 }), g.curve(f, [root, 1.62], { c: UP, w: 7 })];
          cv[0].draw(1.3);
          cv[1].draw(0.7, { delay: 1.3 });
          const D = g.dot([root, 0], { c: HIT, r: 14 });
          D.pop(0.4, { delay: 1.5 });
          s.label('一路上升', [1080, 440], { size: 46 }).show(0.4, { delay: 0.8 });
          D.pulse(0.9, { by: 1.7, delay: 2.4 });
          s.at('back', 0);
          s.group(g.dot([-0.75, f(-0.75)], { c: DN, r: 14 }), g.dot([1.62, f(1.62)], { c: UP, r: 14 })).pop(0.4, { gap: 0.6 });
          const [bx0, by0] = g.P([-0.45, 3.3]);
          const [bx1, by1] = g.P([1.45, -3.3]);
          const bd = s.custom((ctx, { c, a }) => {
            ctx.fillStyle = `rgba(40,44,70,${a * 0.96})`;
            ctx.fillRect(bx0, by0, bx1 - bx0, by1 - by0);
            ctx.strokeStyle = c('dim');
            ctx.lineWidth = 4;
            ctx.strokeRect(bx0, by0, bx1 - bx0, by1 - by0);
          });
          bd.show(0.5, { delay: 1.6 });
          s.label('只穿一次', [1080, 520], { size: 46, c: HIT }).show(0.4, { delay: Math.max(3, s.span('back', 'last')) });
          s.at('last', 0.3);
          bd.hide(0.8);
          D.pulse(0.9, { by: 1.8, delay: 0.9 });
        },
      },
    ],
  };
};
