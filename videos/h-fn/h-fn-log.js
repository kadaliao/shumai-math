// 对数与对数函数
// 核心画面：刻度按“每乘 10 走一步”来排的滑尺，把 2 的一段和 3 的一段接起来正好落在 6 上，长度相加就是数相乘
export default ({ range, lerp, clamp }) => {
  const NC = 'gold'; // 尺上的数
  const LC = 'blue'; // 走了几步，也就是对数
  const AC = 'pink'; // 2 那一段
  const BC = 'violet'; // 3 那一段
  const lg = Math.log10;
  const U = 860; // 从 1 到 10 有多少像素
  const TICKS = [...range(1, 10).map((i) => 1 + i / 10), ...range(1, 15).map((i) => 2 + i / 5), ...range(0, 5).map((i) => 5.5 + i)];
  /** 一把对数尺。up 为真时刻度在下边缘（上尺），off() 是往右推了多少像素 */
  const ruler = (s, { x0 = 150, y, h = 96, up = false, off = () => 0, c: col = NC }) => {
    const X = (v) => x0 + U * lg(v) + off();
    const e = up ? y + h : y;
    const d = up ? -1 : 1;
    const body = s.custom((ctx, { c }) => {
      ctx.fillStyle = c(col, 0.13);
      ctx.fillRect(X(1) - 34, y, U + 68, h);
      ctx.strokeStyle = c(col, 0.7);
      ctx.lineWidth = 3;
      ctx.strokeRect(X(1) - 34, y, U + 68, h);
      const tick = (v, len, w) => {
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(X(v), e);
        ctx.lineTo(X(v), e + d * len);
        ctx.stroke();
      };
      ctx.strokeStyle = c(col, 0.75);
      TICKS.forEach((v) => tick(v, 15, 2));
      ctx.strokeStyle = c(col);
      range(1, 11).forEach((v) => tick(v, 34, 4));
    });
    const nums = range(1, 11).map((v) => s.label(() => (X(v) < 1236 ? `$${v}$` : ''), () => [Math.min(X(v), 1236), e + d * 60], { size: 38, c: col }));
    const g = s.group(body, nums);
    g.X = X;
    g.num = (v) => nums[v - 1];
    return g;
  };
  /** 一段长度：从 x() 开始，长 w */
  const seg = (s, x, y, w, col, h = 40) => s.custom((ctx, { c, p }) => {
    const [a, b, L] = [x(), y(), (typeof w === 'function' ? w() : w) * p];
    ctx.fillStyle = c(col, 0.55);
    ctx.fillRect(a, b, L, h);
    ctx.strokeStyle = c(col);
    ctx.lineWidth = 3;
    ctx.strokeRect(a, b, L, h);
  });

  return {
    scenes: [
      {
        title: '一滑就是乘法',
        say: '两把木尺，一滑就能算乘法。[slide]把上面那把往右推，让它的 1 对准下面的 2，[r6]再看上面的 3，正好指着 6：2 乘 3 得 6。[r8]4 指着 8，也对。[old]没有计算器的年代，工程师靠它造桥、造飞机。[q]秘密藏在刻度里：越往右越挤。',
        draw(s) {
          const k = s.num(0);
          s.at(0.1);
          const lo = ruler(s, { x0: 90, y: 372 });
          const hi = ruler(s, { x0: 90, y: 270, up: true, off: () => k.v, c: BC });
          s.group(lo, hi).show(0.5);
          s.at('slide', 0.4);
          k.to(U * lg(2), 1.8);
          const mark = (a, b, y, m, off) => {
            s.at(m, off);
            const l = s.line([lo.X(b), 238], [lo.X(b), 500], { c: 'green', w: 5 });
            l.draw(0.5);
            s.group(hi.num(a), lo.num(b)).pulse(0.8, { by: 1.5, delay: 0.2 });
            const t = s.tex(`\\pink{2}\\times\\violet{${a}}=\\gold{${b}}`, [640, y], { size: 76 });
            t.show(0.4, { delay: 0.4 });
            return s.group(l, t);
          };
          s.at('slide', 2);
          const one = s.line([lo.X(2), 238], [lo.X(2), 500], { c: AC, w: 5 });
          one.draw(0.5);
          s.group(hi.num(1), lo.num(2)).pulse(0.8, { by: 1.5, delay: 0.2 });
          const m1 = mark(3, 6, 130, 'r6', 0);
          s.at('r8', -0.1);
          m1.hide(0.2);
          const m2 = mark(4, 8, 130, 'r8', 0.1);
          s.at('old', 0);
          s.group(m2, one).hide(0.3);
          k.to(U * lg(3), 1.6, { delay: 0.2 });
          k.to(U * lg(1.5), 1.6, { delay: 2 });
          s.at('q', -0.2);
          hi.hide(0.4);
          // 相邻整数刻度之间的空档，一格比一格窄
          const gaps = range(1, 10).map((v) => s.line([lo.X(v) + 5, 336], [lo.X(v + 1) - 5, 336], { c: v % 2 ? 'green' : 'blue', w: 12 }));
          s.group(gaps).draw(0.4, { gap: 0.32, delay: 0.5 });
        },
        ask: { q: '造一把新尺子：每乘 $10$，就往右走一步。$1$ 在第 $0$ 步，$10$ 在第 $1$ 步，那 $1000$ 在哪儿？', options: ['第 $3$ 步', '第 $100$ 步', '第 $1000$ 步'], answer: 0, why: '$1000=10\\times10\\times10$，乘了三次 $10$，所以走三步。' },
      },
      {
        title: '每乘 10 走一步',
        say: '从 0.001 到 1000，[seven]七个数放上普通数轴，[cram]左边五个挤成一团。[log]换个规矩：每乘 10，就往右走一步。[even]七个数立刻排得整整齐齐。[name]从 1 出发走几步，就是它的对数：[k]1000 走 3 步，0.001 往左退 3 步。[def]对数，就是 10 头上的指数。',
        draw(s) {
          const V = [0.001, 0.01, 0.1, 1, 10, 100, 1000];
          const t = s.num(0);
          const Y = 330;
          const at1 = (i) => 640 + (i - 3) * 172;
          const at = (v) => lerp(120 + (v / 1000) * 1040, 640 + lg(v) * 172, t.v);
          s.at(0.1);
          s.line([60, Y], [1220, Y], { c: 'dim', w: 5 }).draw(0.7);
          s.at('seven', -0.2);
          const dots = V.map((v) => s.dot(() => [at(v), Y], { c: NC, r: 13 }));
          s.group(dots).pop(0.3, { gap: 0.18 });
          const n0 = [s.label('$1000$', [1160, Y - 24], { dir: 'up', size: 44, c: NC }), s.label('$100$', [224, Y - 24], { dir: 'up', size: 44, c: NC })];
          s.group(n0).show(0.4, { gap: 0.4, delay: 1 });
          s.at('cram', 0.1);
          const ring = s.circle([124, Y], 38, { c: 'red', w: 5 });
          ring.draw(0.5);
          const five = s.label('五个数都在这里', [240, Y + 96], { size: 42, c: 'red' });
          five.show(0.4, { delay: 0.3 });
          ring.pulse(0.8, { by: 1.4, delay: 1 });
          s.at('log', 0);
          s.group(ring, five, n0).hide(0.3);
          t.to(1, 2.2, { delay: 0.6 });
          const hops = range(0, 6).map((i) => s.link([at1(i), Y - 74], [at1(i + 1), Y - 74], { bend: 34, c: AC, w: 5, gap: 10, label: '$\\times10$', lab: { size: 36 }, lgap: 24 }));
          
          s.at('even', 0);
          const names = V.map((v, i) => s.label(`$${v}$`, [at1(i), Y - 22], { dir: 'up', size: 42, c: NC, gap: 0 }));
          s.group(names).show(0.3, { gap: 0.1 });
          s.group(hops).draw(0.35, { gap: 0.25, delay: 0.5 });
          s.at('name', 0);
          const steps = V.map((v, i) => s.label(`$${i - 3}$`, [at1(i), Y + 26], { dir: 'down', size: 48, c: LC, gap: 0 }));
          [3, 4, 2, 5, 1, 6, 0].forEach((i, j) => steps[i].pop(0.35, { delay: 0.3 + j * 0.28 }));
          const w = s.num(0);
          const walker = s.person(() => [at1(3 + w.v), Y], { h: 92, c: LC, walk: () => w.v * 172 });
          s.at('k', -0.3);
          s.group(hops, names).hide(0.3);
          s.group([6, 0].map((i) => s.label(`$${V[i]}$`, [at1(i), Y - 106], { dir: 'up', size: 46, c: NC, gap: 0 }))).show(0.3, { delay: 0.35 });
          walker.pop(0.3);
          w.to(3, 1.1, { delay: 0.5 });
          steps[6].pulse(0.7, { by: 1.6, delay: 1.5 });
          w.to(-3, 1.5, { delay: 1.9 });
          steps[0].pulse(0.7, { by: 1.6, delay: 3.3 });
          s.at('def', -0.1);
          const e1 = s.tex('10^{\\blue{3}}=\\gold{1000}', [350, 540], { size: 68 });
          const e2 = s.tex('\\lg\\gold{1000}=\\blue{3}', [930, 540], { size: 68 });
          e1.show(0.4);
          s.arrow([560, 540], [710, 540], { c: 'dim', w: 6, both: true }).draw(0.6, { delay: 0.7 });
          e2.show(0.4, { delay: 1 });
          s.group(e1, e2).pulse(0.8, { by: 1.12, gap: 0.5, delay: 2 });
        },
      },
      {
        title: '两段接起来',
        say: '滑尺正是这样刻的。[two]2 离起点 0.301，[three]3 离起点 0.477。[join]把两段接起来，[six]刚好落在 6 上。[why]走一段路，就是乘一个数：乘 2 再乘 3，就是乘 6。[eq]路程相加，数就相乘：{$\\lg(MN)=\\lg M+\\lg N$|乘积的对数，等于两个对数相加}。[ruler]上面那把尺，只是替你搬这一段。',
        draw(s) {
          const lo = ruler(s, { y: 452 });
          s.at(0.1);
          lo.show(0.4);
          const m = s.num(2, { min: 1, max: 5, step: 0.1, label: '推到哪个数', fmt: (v) => v.toFixed(1) });
          const sh = s.num(0);
          const A = seg(s, () => lo.X(1), () => 396, U * lg(2), AC);
          s.at('two', -0.2);
          s.group(lo.num(2)).pulse(0.8, { by: 1.5 });
          A.draw(0.8);
          const la = s.label('$0.301$', [lo.X(1) + (U * lg(2)) / 2, 350], { size: 42, c: AC });
          la.show(0.4, { delay: 0.5 });
          s.at('three', -0.2);
          s.group(lo.num(3)).pulse(0.8, { by: 1.5 });
          const B = seg(s, () => lo.X(1) + sh.v * U * lg(2), () => lerp(280, 396, sh.v), U * lg(3), BC);
          B.draw(0.8);
          const lb = s.label('$0.477$', () => [lo.X(1) + (U * lg(3)) / 2 + sh.v * U * lg(2), lerp(234, 350, sh.v)], { size: 42, c: BC });
          lb.show(0.4, { delay: 0.5 });
          s.at('join', 0.2);
          sh.to(1, 1.4);
          s.at('six', 0);
          const six = s.line([lo.X(6), 330], [lo.X(6), 500], { c: 'green', w: 5 });
          six.draw(0.5);
          s.group(lo.num(6)).pulse(0.9, { by: 1.7, delay: 0.2 });
          const tot = s.label('$0.778$', [lo.X(6) + 20, 350], { dir: 'right', size: 42, c: 'green' });
          tot.show(0.4, { delay: 0.5 });
          s.at('why', 0.3);
          const xm = [s.label('$\\times2$', [lo.X(1) + (U * lg(2)) / 2, 416], { size: 34 }), s.label('$\\times3$', [lo.X(2) + (U * lg(3)) / 2, 416], { size: 34 })];
          s.group(A, xm[0]).show(0.2);
          xm[0].pulse(0.7, { by: 1.6, delay: 1 });
          xm[1].show(0.2, { delay: 1.8 });
          xm[1].pulse(0.7, { by: 1.6, delay: 1.9 });
          s.group(lo.num(6)).pulse(0.8, { by: 1.7, delay: 3 });
          s.at('eq', 0.2);
          s.tex('\\lg(M\\cdot N)=\\pink{\\lg M}+\\violet{\\lg N}', [640, 110], { size: 72 }).write(1.6);
          s.at('ruler', -0.3);
          s.group(A, B, la, lb, tot, six, xm).hide(0.3);
          const hi = ruler(s, { y: 350, up: true, off: () => U * lg(m.v), c: BC });
          hi.show(0.4);
          const tie = (a) => {
            const x = () => lo.X(1) + U * lg(m.v * a);
            const on = () => m.v * a <= 10.001;
            s.custom((ctx, { c }) => {
              if (!on()) return;
              ctx.strokeStyle = c('green');
              ctx.lineWidth = 5;
              ctx.beginPath();
              ctx.moveTo(x(), 318);
              ctx.lineTo(x(), 560);
              ctx.stroke();
            }).show(0.3, { delay: 0.4 });
            s.label(() => (on() ? `$\\pink{${+m.v.toFixed(1)}}\\times\\violet{${a}}=\\gold{${+(+m.v.toFixed(1) * a).toFixed(1)}}$` : ''), () => [clamp(x(), 170, 1110), 284], { size: 42 }).show(0.3, { delay: 0.4 });
          };
          tie(2);
          m.to(3, 1.2, { delay: 0.8 });
          m.to(4, 1, { delay: 2.4 });
          m.to(2.5, 1.4, { delay: 3.8 });
        },
      },
      {
        title: '是乘，不是加',
        say: '考卷上总有人写：2 加 3 的对数，等于两个对数相加。[pit]量一量：接出来是 6，[five]而 5 在这里，差了一截。[minus]接上是乘，退回来就是除：从 6 退掉 2 那一段，回到 3。[pow]同一段连着接 3 次，到了 8：2 的 3 次方，对数是 2 的对数的 3 倍。',
        draw(s) {
          s.at(0.1);
          const e = s.tex('\\lg(2+3)=\\pink{\\lg2}+\\violet{\\lg3}', [640, 100], { size: 72 });
          e.write(1.2);
          const lo = ruler(s, { y: 452 });
          lo.show(0.4, { delay: 0.4 });
          const L2 = U * lg(2);
          const L3 = U * lg(3);
          s.at('pit', 0);
          const A = seg(s, () => lo.X(1), () => 396, L2, AC);
          const B = seg(s, () => lo.X(2), () => 396, L3, BC);
          A.draw(0.6);
          B.draw(0.7, { delay: 0.6 });
          s.group(lo.num(6)).pulse(0.8, { by: 1.7, delay: 1.3 });
          s.at('five', -0.2);
          const F = seg(s, () => lo.X(1), () => 336, U * lg(5), LC);
          F.draw(0.8);
          s.group(lo.num(5)).pulse(0.8, { by: 1.7, delay: 0.6 });
          const lf = s.label('$\\lg5$', [lo.X(1) + (U * lg(5)) / 2, 296], { size: 42, c: LC });
          lf.show(0.3, { delay: 0.4 });
          const gap = s.group(s.line([lo.X(5), 330], [lo.X(5), 500], { c: LC, w: 4, dash: true }), s.line([lo.X(6), 330], [lo.X(6), 500], { c: 'green', w: 4, dash: true }));
          gap.show(0.3, { delay: 0.8 });
          const x = s.line([330, 100], [950, 100], { c: 'red', w: 8 });
          x.draw(0.5, { delay: 1.4 });
          s.at('minus', -0.1);
          s.group(e, x, F, lf, gap, A, B).hide(0.3);
          const back = s.num(0);
          const six = seg(s, () => lo.X(1), () => 396, U * lg(6), 'green');
          six.show(0.3, { delay: 0.3 });
          const cut = seg(s, () => lo.X(6) - L2, () => lerp(396, 330, back.v), L2, AC);
          s.at('minus', 1.6);
          cut.show(0.3);
          back.to(1, 0.8, { delay: 0.5 });
          const rest = seg(s, () => lo.X(1), () => 396, L3, BC);
          six.hide(0.4, { delay: 0.9 });
          rest.show(0.4, { delay: 0.9 });
          s.group(lo.num(3)).pulse(0.8, { by: 1.7, delay: 1.5 });
          const e2 = s.tex('\\lg\\dfrac{6}{2}=\\lg6-\\pink{\\lg2}', [640, 130], { size: 66 });
          e2.show(0.4, { delay: 0.8 });
          s.at('pow', -0.1);
          s.group(e2, cut, rest).hide(0.3);
          const P = range(0, 3).map((i) => seg(s, () => lo.X(1) + i * L2, () => 396, L2, AC));
          P.forEach((p, i) => {
            p.draw(0.5, { delay: 0.3 + i * 0.7 });
            s.group(lo.num(2 ** (i + 1))).pulse(0.6, { by: 1.6, delay: 0.7 + i * 0.7 });
          });
          const e3 = s.tex('\\lg2^{3}=3\\,\\pink{\\lg2}', [640, 130], { size: 72 });
          e3.write(1, { delay: 2.4 });
          s.group(P).pulse(0.6, { gap: 0.3, delay: 4 });
          e3.pulse(0.8, { by: 1.12, delay: 5 });
        },
        ask: { q: '拿 $2$ 那一段当尺子，去量 $5$ 那么长的一段，要量几次？', options: ['正好 $2.5$ 次', '不到 $2.5$ 次', '$3$ 次多'], answer: 1, why: '量两次到 $4$，三次到 $8$，$5$ 只比 $4$ 多出一点。别用 $5\\div2$ 来猜。' },
      },
      {
        title: '拿 2 去量',
        say: '拿 2 那一段当尺子。[e8]量 8，正好 3 次，所以以 2 为底，8 的对数是 3。[go5]量 5 呢？两次到 4，三次就过了头，约 2.32 次。[eq]不用真量：5 的长度除以 2 的长度，就是答案。[name]这就是换底公式。[any]拖一拖，量哪个数都一样。',
        draw(s) {
          const N = s.num(8, { min: 1, max: 10, step: 0.1, label: '量哪个数', fmt: (v) => v.toFixed(1) });
          const lo = ruler(s, { y: 462 });
          const L2 = U * lg(2);
          const cnt = () => Math.log2(Math.max(1, N.v));
          s.at(0.1);
          lo.show(0.4);
          const unit = seg(s, () => lo.X(1), () => 290, L2, AC);
          unit.draw(0.6);
          s.label('$\\lg2$', [lo.X(1) - 66, 310], { size: 40, c: AC }).show(0.4, { delay: 0.3 });
          s.at('e8', -0.3);
          const len = seg(s, () => lo.X(1), () => 406, () => U * lg(N.v), NC);
          len.draw(0.6);
          s.label('$\\lg N$', [lo.X(1) - 66, 426], { size: 40, c: NC }).show(0.4, { delay: 0.3 });
          const on = s.num(0);
          // 一次次搬过去量，最后一次只取用得着的部分
          s.custom((ctx, { c }) => {
            const n = Math.min(cnt(), on.v);
            for (let i = 0; i < Math.ceil(n - 1e-6); i++) {
              const w = Math.min(1, n - i);
              ctx.fillStyle = c(AC, 0.55);
              ctx.fillRect(lo.X(1) + i * L2, 348, w * L2, 40);
              ctx.strokeStyle = c(AC);
              ctx.lineWidth = 3;
              ctx.strokeRect(lo.X(1) + i * L2, 348, w * L2, 40);
              if (w < 0.999 && on.v >= n) {
                ctx.setLineDash([8, 8]);
                ctx.strokeStyle = c(AC, 0.6);
                ctx.strokeRect(lo.X(1) + i * L2, 348, L2, 40);
                ctx.setLineDash([]);
              }
            }
          }).show(0.1);
          const end = s.line(() => [lo.X(N.v), 330], () => [lo.X(N.v), 510], { c: 'green', w: 5 });
          end.show(0.3, { delay: 0.6 });
          on.to(1, 0.5, { delay: 0.6 });
          on.to(2, 0.5, { delay: 1.2 });
          on.to(3, 0.5, { delay: 1.8 });
          const read = s.tex(() => `\\log_{\\pink{2}}\\gold{${+N.v.toFixed(1)}}${[1, 2, 4, 8].includes(+N.v.toFixed(1)) ? '=' : '\\approx'}\\green{${+cnt().toFixed(2)}}`, [330, 130], { size: 76 });
          read.show(0.4, { delay: 2.2 });
          s.at('go5', 0.2);
          read.hide(0.2);
          N.to(5, 1.2);
          on.set(0);
          on.to(1, 0.6, { delay: 1.4 });
          on.to(2, 0.6, { delay: 2.1 });
          on.to(3, 0.6, { delay: 2.8 });
          read.show(0.4, { delay: 3.4 });
          read.pulse(0.8, { by: 1.12, delay: 4 });
          s.at('eq', 0);
          s.group(len).pulse(0.8, { delay: 1.2 });
          s.group(unit).pulse(0.8, { delay: 2 });
          s.tex(() => `=\\dfrac{\\gold{\\lg ${+N.v.toFixed(1)}}}{\\pink{\\lg2}}\\approx\\dfrac{\\gold{${lg(N.v).toFixed(3)}}}{\\pink{0.301}}`, [900, 130], { size: 58 }).show(0.4, { delay: 1 });
          s.at('name', 0.1);
          s.label('换底公式', [900, 240], { size: 46, weight: 700 }).pop(0.4);
          s.at('any', 0);
          on.to(4, 0.1);
          N.to(9.5, 1.8);
          N.to(3, 2, { delay: 2.2 });
        },
      },
      {
        title: '画成图象',
        say: '把对数画成图象。[g1]x 从 1 走到 10，只升高 1；[g2]从 10 到 100，也只升高 1，越走越平。[left]往左呢？0.1 降到负 1，0.01 降到负 2，[zero]一头往下扎，却永远碰不到 0 这条线。所以 0 和负数没有对数。[back]再看两把木尺：接上一段路，就乘上一个数。',
        draw(s) {
          const R = s.num(12);
          const x0 = 210;
          const H = 118;
          const Y = 330;
          const X = (x) => x0 + (x / R.v) * 960;
          const P = (x) => [X(x), Y - lg(x) * H];
          s.at(0.1);
          const ax = [s.arrow([60, Y], [1230, Y], { c: 'dim', w: 4 }), s.arrow([x0, 620], [x0, 40], { c: 'dim', w: 4 })];
          s.group(ax).draw(0.6);
          const cv = s.custom((ctx, { c, p }) => {
            ctx.strokeStyle = c(NC);
            ctx.lineWidth = 7;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            const n = 400;
            for (let i = 0; i <= n * p; i++) {
              const l = lerp(-2.35, lg(R.v * 1.03), i / n);
              const q = P(10 ** l);
              if (i) ctx.lineTo(...q);
              else ctx.moveTo(...q);
            }
            ctx.stroke();
          });
          cv.draw(1.4, { delay: 0.3 });
          const fx = s.tex('y=\\lg x', [1050, 520], { size: 80 });
          fx.show(0.4, { delay: 1 });
          const pt = (v, dir = 'down') => {
            const on = () => X(v) < 1190;
            const d = s.dot(() => (on() ? P(v) : [-90, -90]), { c: LC, r: 13 });
            const l = s.line(() => (on() ? [X(v), Y] : [-90, -90]), () => (on() ? P(v) : [-90, -90]), { c: LC, w: 6 });
            const t = s.label(() => (on() && X(v) - x0 > 26 ? `$${v}$` : ''), () => [Math.min(X(v), 1190), Y], { dir, size: 38, c: 'ink' });
            return s.group(l, d, t);
          };
          s.at('g1', -0.2);
          const p1 = pt(1);
          p1.pop(0.4);
          const p10 = pt(10);
          p10.pop(0.4, { delay: 0.8 });
          const rise = (a, b, lab) => s.group(
            s.line(() => [X(b), P(a)[1]], () => P(b), { c: LC, w: 9 }),
            s.label(() => (X(b) < 1180 ? lab : ''), () => [Math.min(X(b), 1180) + 18, (P(a)[1] + P(b)[1]) / 2], { dir: 'right', size: 42, c: LC }),
          );
          const r1 = rise(1, 10, '$+1$');
          r1.show(0.4, { delay: 1.4 });
          s.at('g2', 0);
          r1.hide(0.3);
          R.to(120, 1.6, { ease: 'io' });
          pt(100).show(0.3, { delay: 1 });
          s.line(() => P(10), () => [X(100), P(10)[1]], { c: 'dim', w: 3, dash: true }).show(0.3, { delay: 1.6 });
          rise(10, 100, '$+1$').show(0.4, { delay: 1.8 });
          s.at('left', -0.2);
          R.to(1.25, 1.6, { ease: 'io' });
          const q = s.num(0);
          const D = s.dot(() => P(10 ** q.v), { c: LC, r: 17 });
          D.show(0.3, { delay: 1.2 });
          const lines = [[0.1, -1], [0.01, -2]].map(([v, y]) => s.group(s.line([x0 - 12, Y - y * H], [x0 + 12, Y - y * H], { c: LC, w: 5 }), s.label(`$${y}$`, [x0 - 20, Y - y * H], { dir: 'left', size: 42, c: LC, bg: true })));
          q.to(-1, 1.1, { delay: 1.6 });
          lines[0].show(0.3, { delay: 2.5 });
          s.label(() => (R.v < 2 ? '$0.1$' : ''), () => [Math.min(1190, X(0.1) + 24), Y + H], { dir: 'right', size: 40 }).show(0.3, { delay: 2.5 });
          q.to(-2, 1.1, { delay: 3.3 });
          lines[1].show(0.3, { delay: 4.2 });
          s.label(() => (R.v < 2 ? '$0.01$' : ''), () => [Math.min(1190, X(0.01) + 24), Y + 2 * H], { dir: 'right', size: 40 }).show(0.3, { delay: 4.2 });
          s.at('zero', 0);
          const wall = s.rect(40, 60, x0 - 40, 555, { c: 'red', w: 0, fill: 0.14 });
          wall.show(0.5);
          s.line([x0, 60], [x0, 615], { c: 'red', w: 5 }).draw(0.7);
          s.label('$x\\le0$', [124, 150], { size: 42, c: 'red' }).show(0.4, { delay: 0.4 });
          s.label('没有对数', [124, 210], { size: 36, c: 'red' }).show(0.4, { delay: 0.6 });
          fx.pulse(0.7, { by: 1.1, delay: 1.6 });
          s.label('$x>0$', [1050, 610], { size: 50, c: 'green' }).show(0.4, { delay: 2 });
          s.at('back', -0.2);
          s.group(s.objs.slice()).hide(0.4);
          const k = s.num(0);
          const lo = ruler(s, { x0: 90, y: 372 });
          const hi = ruler(s, { x0: 90, y: 270, up: true, off: () => k.v, c: BC });
          s.group(lo, hi).show(0.4, { delay: 0.3 });
          const A = seg(s, () => 90, () => 224, () => Math.max(0.01, k.v), AC);
          A.show(0.3, { delay: 0.4 });
          k.to(U * lg(2), 1.6, { delay: 0.8 });
          seg(s, () => 90 + k.v, () => 224, U * lg(3), BC).draw(0.8, { delay: 2.6 });
          s.line([lo.X(6), 216], [lo.X(6), 500], { c: 'green', w: 5 }).draw(0.4, { delay: 3.3 });
          s.tex('\\pink{2}\\times\\violet{3}=\\gold{6}', [640, 120], { size: 84 }).pop(0.5, { delay: 3.7 });
        },
      },
    ],
  };
};
