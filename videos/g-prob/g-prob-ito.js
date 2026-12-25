// Itô 积分与 Itô 公式
// 核心画面：正方形的边长在抖，每一步留下一个小角，小角攒起来正好是走过的时间
export default ({ range, lerp, clamp, rnd }) => {
  /** 布朗轨迹：先定两头，再一层层在中间加抖动，共 2^L 段 */
  const walk = (seed, L) => {
    const r = rnd(seed);
    const g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
    const N = 2 ** L;
    const B = new Float64Array(N + 1);
    B[N] = g();
    for (let st = N; st > 1; st /= 2) {
      const sd = Math.sqrt(st / N / 4);
      for (let i = st / 2; i < N; i += st) B[i] = (B[i - st / 2] + B[i + st / 2]) / 2 + sd * g();
    }
    return B;
  };
  const L = 14;
  const N = 2 ** L;
  const B = walk(308, L);
  const calm = (t) => 1.05 * Math.sin(2.3 * t); // 平常的光滑曲线
  const Sm = Float64Array.from({ length: N + 1 }, (_, i) => calm(i / N));
  const steps = (F, n) => range(n).map((i) => F[((i + 1) * N) / n] - F[(i * N) / n]);
  const quad = (F, n) => steps(F, n).reduce((q, d) => q + d * d, 0);

  /** 一条轨迹、它的分段和小方块；右边一个杯子，装着全部平方 */
  const lab = (s, F, k, { box, y, c, jar }) => {
    const g = s.plane({ x: [0, 1], y, box, axes: false, equal: false });
    const n = () => 2 ** Math.round(k.v);
    const line = g.path(() => range(1025).map((i) => [i / 1024, F[(i * N) / 1024]]), { c: 'dim', w: 2.5, glow: 0, a: 0.8 });
    const sq = g.custom((ctx, { P, c: col }) => {
      const m = n();
      const u = box[3] / (y[1] - y[0]); // 一个单位等于多少像素
      steps(F, m).forEach((d, i) => {
        const [X, Y] = P([i / m, F[(i * N) / m]]);
        const h = -d * u;
        const w = Math.abs(d) * u;
        ctx.fillStyle = col(c, 0.4);
        ctx.fillRect(X, Math.min(Y, Y + h), w, Math.abs(h));
        if (m <= 64) {
          ctx.strokeStyle = col(c, 0.9);
          ctx.lineWidth = 1.6;
          ctx.strokeRect(X, Math.min(Y, Y + h), w, Math.abs(h));
        }
      });
    });
    const U = 400; // 杯子里 1 的高度
    const cup = s.custom((ctx, { c: col }) => {
      const m = n();
      let h = 0;
      ctx.lineWidth = 1;
      steps(F, m).forEach((d) => {
        const dh = d * d * U;
        ctx.fillStyle = col(c, 0.6);
        ctx.fillRect(jar[0] - 60, jar[1] - h - dh, 120, dh);
        if (dh > 3) {
          ctx.strokeStyle = 'rgba(5,5,16,0.8)';
          ctx.strokeRect(jar[0] - 60, jar[1] - h - dh, 120, dh);
        }
        h += dh;
      });
    });
    const glass = s.path([[jar[0] - 64, jar[1] - 520], [jar[0] - 64, jar[1] + 4], [jar[0] + 64, jar[1] + 4], [jar[0] + 64, jar[1] - 520]], { c: 'dim', w: 4 });
    const sum = s.tex(() => quad(F, n()).toFixed(n() > 100 && F === Sm ? 3 : 2), [jar[0] - 150, jar[1] - 210], { size: 62, c });
    return { g, n, line, sq, cup, glass, sum, one: jar[1] - U };
  };
  const pieces = (s, k) => s.num(k, { min: 2, max: 10, step: 1, label: '切成几段', fmt: (v) => String(2 ** Math.round(v)) });

  return {
    scenes: [
      {
        title: '越放越陡',
        say: '[a]上面这条，是平常的曲线。下面这条，是布朗运动，像花粉在水里那样乱抖。[zoom]盯住一点，一起放大。[flat]上面的，越放越像直线，所以它有切线，有导数。[steep]下面的，越放越陡，没有一处像直线。[q]微积分那一套，用在它身上还灵吗？',
        draw(s) {
          const z = s.num(1, { min: 1, max: 24, step: 0.1, label: '放大倍数', fmt: (v) => `${v.toFixed(1)} 倍` });
          const view = (F, i0, cy, c) => {
            const S = 150;
            return s.custom((ctx, { p, c: col }) => {
              ctx.beginPath();
              ctx.rect(60, cy - 145, 1160, 290);
              ctx.clip();
              const half = Math.floor(N / 2 / z.v);
              const st = Math.max(1, Math.floor(half / 600));
              const far = lerp(-half, half, p);
              ctx.beginPath();
              for (let j = -Math.floor(half / st) * st; j <= far; j += st) {
                const i = clamp(i0 + j, 0, N);
                const X = 640 + (j / N) * z.v * 1160;
                const Y = cy - (F[i] - F[i0]) * S * z.v;
                j === -Math.floor(half / st) * st ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y);
              }
              ctx.strokeStyle = col(c);
              ctx.lineWidth = 3.4;
              ctx.lineJoin = 'round';
              ctx.stroke();
            });
          };
          const frames = [165, 475].map((y) => s.rect(60, y - 145, 1160, 290, { c: 'dim', w: 2, fill: 0.03, glow: 0 }));
          s.at(0).group(frames).show(0.3);
          s.at('a', 0.1);
          const u = view(Sm, N / 2 - 1600, 165, 'green');
          const v = view(B, N / 2 - 260, 475, 'blue');
          u.draw(1.4);
          u.show(0.1);
          const d = Math.max(1.8, s.span('a', 'zoom') * 0.36);
          v.draw(2.2, { delay: d });
          v.show(0.1, { delay: d });
          const pts = [165, 475].map((y) => s.dot([640, y], { c: 'gold', r: 10 }));
          s.at('zoom', -0.3).group(pts).pop(0.4, { gap: 0.2 });
          const lb = s.label(() => `放大 ${z.v < 10 ? z.v.toFixed(1) : Math.round(z.v)} 倍`, [1110, 50], { size: 34, c: 'gold', bg: true });
          lb.show(0.3);
          z.to(16, Math.max(3, s.span('zoom', 'steep') - 0.2));
          s.at('flat', 0.6);
          s.label('有切线', [180, 60], { size: 40, c: 'green', bg: true }).show(0.4);
          s.at('steep', 0.2);
          z.to(5, 1);
          z.to(24, 1.8, { delay: 1.1 });
          s.label('没有切线', [180, 370], { size: 40, c: 'blue', bg: true }).show(0.4, { delay: 1.6 });
          s.at('q');
          z.to(1, 1.6);
        },
      },
      {
        title: '小到可以不管',
        say: '微积分有个习惯：[cut]把时间切成小段，每段都有一点变化，[sq]这点变化的平方，小得可以扔掉。[jar]不信就把平方全倒进杯子：4 段，有这么高；[n]16 段，64 段，1024 段，[gone]杯子空了。平常的曲线，扔掉它们，一点不亏。',
        draw(s) {
          const k = pieces(s, 2);
          const A = lab(s, Sm, k, { box: [70, 90, 720, 500], y: [-0.05, 1.2], c: 'green', jar: [1130, 600] });
          s.at(0.1);
          A.line.draw(1.2);
          s.at('cut');
          const bars = s.custom((ctx, { c, p }) => {
            const m = A.n();
            ctx.strokeStyle = c('gold', m > 200 ? 0.04 : m > 32 ? 0.25 : 0.6);
            ctx.lineWidth = m > 64 ? 1 : 2;
            for (let i = 0; i <= m * p; i++) {
              const X = 70 + (720 * i) / m;
              ctx.beginPath();
              ctx.moveTo(X, 70);
              ctx.lineTo(X, 600);
              ctx.stroke();
            }
          });
          bars.show(0.2);
          bars.draw(0.9);
          s.at('sq', -0.2);
          A.sq.show(0.5);
          s.at('jar');
          A.glass.draw(0.7);
          A.cup.show(0.5, { delay: 0.6 });
          A.sum.show(0.4, { delay: 1 });
          s.label('平方的总和', [952, 300], { size: 34, c: 'dim' }).show(0.4, { delay: 1 });
          const lb = s.label(() => `切成 ${A.n()} 段`, [430, 36], { size: 40, c: 'gold' });
          lb.show(0.4);
          s.at('n');
          k.to(4, 0.7);
          k.to(6, 0.8, { delay: 1.1 });
          k.to(10, 1.2, { delay: 2.3 });
          s.at('gone');
          A.glass.pulse(0.9, { by: 1.6, delay: 0.3 });
          k.to(2, 0.8, { delay: 2.2 });
          k.to(10, 2, { delay: 3.2 });
        },
        ask: { q: '换成布朗运动，切得越来越细，平方的总和会怎样？', options: ['一样趋于 0', '停在一个固定的数', '越来越大，没有尽头'], answer: 1, why: '每段的变化大约是段长的平方根，平方以后正好是段长。加起来，就是走过的时间。' },
      },
      {
        title: '平方不肯消失',
        say: '现在切布朗运动。[n4]先切 4 段，[n16]再切 16 段，64 段，[n1k]一直切到 1024 段。[stay]小方块越来越碎，杯子里的水，却停在 1 附近，不肯下去。[why]这个 1，正是走过的时间。[rule]每一小步的平方，都抵得上那一小段时间：{$(\\dd B)^2=\\dd t$|d B 的平方，等于 d t}。',
        draw(s) {
          const k = pieces(s, 2);
          const A = lab(s, B, k, { box: [70, 60, 720, 550], y: [-0.42, 1.36], c: 'blue', jar: [1130, 600] });
          s.at(0.1);
          A.line.draw(1.4);
          A.glass.show(0.4);
          s.label(() => `切成 ${A.n()} 段`, [230, 36], { size: 40, c: 'gold' }).show(0.4);
          s.at('n4', 0.2);
          A.sq.show(0.4);
          A.cup.show(0.5, { delay: 0.4 });
          A.sum.show(0.4, { delay: 0.6 });
          s.at('n16');
          k.to(4, 0.7);
          k.to(6, 0.8, { delay: 1.4 });
          s.at('n1k');
          k.to(10, 1.6);
          s.at('stay');
          k.to(3, 1);
          k.to(10, 3, { delay: 1.2 });
          s.at('why');
          s.line([1046, A.one], [1214, A.one], { c: 'gold', w: 5, dash: true }).draw(0.5);
          s.label('$t=1$', [1236, A.one - 34], { size: 40, c: 'gold', dir: 'left' }).show(0.4);
          s.at('rule', -0.2);
          s.group(A.line, A.sq).dim(0.3);
          const f = s.tex('(\\blue{\\dd B})^2=\\gold{\\dd t}', [430, 330], { size: 100, bg: true });
          f.show(0.5);
          f.pulse(0.8, { by: 1.1, delay: 1.6 });
        },
      },
      {
        title: '那个小角',
        say: '这会惹出什么事？[side]看一个正方形，边长跟着 B 抖动。[grow]边长多出一点，面积多出两条边，[cor]外加一个小角。[old]平常算导数，小角扔掉不管。[keep]现在不行：每抖一步，都留下一个小角，[sum]攒起来，正好是时间 t。[eq]所以{$B^2$|B 的平方}的变化里，凭空多出了一项{$\\dd t$|d t}。',
        draw(s) {
          const x0 = 90;
          const y0 = 566;
          const a = s.num(330);
          const d = s.num(0);
          const sq = s.poly(() => [[x0, y0], [x0 + a.v, y0], [x0 + a.v, y0 - a.v], [x0, y0 - a.v]], { c: 'blue', fill: 0.3, w: 5 });
          s.at(0.1);
          sq.show(0.5);
          s.at('side', -0.4);
          s.label('$B$', () => [x0 + a.v / 2, y0], { size: 44, c: 'blue', dir: 'down', gap: 10 }).show(0.4);
          const wob = [348, 318, 340, 322, 330];
          wob.forEach((v, i) => a.to(v, 0.32, { delay: 0.7 + i * 0.38 }));
          s.at('grow');
          const D = 84;
          d.to(D, 0.8);
          const s1 = s.poly(() => [[x0 + a.v, y0], [x0 + a.v + d.v, y0], [x0 + a.v + d.v, y0 - a.v], [x0 + a.v, y0 - a.v]], { c: 'green', fill: 0.4, w: 3 });
          const s2 = s.poly(() => [[x0, y0 - a.v], [x0 + a.v, y0 - a.v], [x0 + a.v, y0 - a.v - d.v], [x0, y0 - a.v - d.v]], { c: 'green', fill: 0.4, w: 3 });
          s.group(s1, s2).show(0.2);
          s.label('$\\dd B$', [x0 + 330 + D / 2, y0], { size: 38, c: 'green', dir: 'down', gap: 10 }).show(0.4, { delay: 0.6 });
          s.at('cor');
          const c1 = s.poly(() => [[x0 + a.v, y0 - a.v], [x0 + a.v + d.v, y0 - a.v], [x0 + a.v + d.v, y0 - a.v - d.v], [x0 + a.v, y0 - a.v - d.v]], { c: 'gold', fill: 0.75, w: 4 });
          c1.pop(0.5);
          c1.pulse(0.8, { by: 1.7, delay: 0.7 });
          s.at('old', -0.2);
          const f = s.tex('\\dd(B^2)=\\p{m}{\\green{2B\\,\\dd B}}\\p{t}{{}+\\gold{\\dd t}}', [900, 110], { size: 72 });
          f.part('t').hidden();
          f.show(0.5);
          c1.dim(0.25, 0.5, { delay: 0.8 });
          s.at('keep');
          c1.undim(0.3);
          // 64 步，每一步的小角依次落进右边的杯子
          const q = s.num(0);
          const n = 256;
          const E = steps(B, n).map((v) => v * v);
          const H = 330;
          const jar = s.path([[846, 210], [846, 594], [954, 594], [954, 210]], { c: 'dim', w: 4 });
          jar.draw(0.6);
          const pile = s.custom((ctx, { c }) => {
            let h = 0;
            E.forEach((e, i) => {
              if (i >= Math.floor(q.v)) return;
              ctx.fillStyle = c('gold', 0.75);
              ctx.fillRect(850, 590 - h - e * H, 100, e * H > 3 ? e * H - 1 : e * H + 0.3);
              h += e * H;
            });
            if (q.v < n - 1) {
              const i = Math.floor(q.v / 8); // 飞着的那个只是示意，每 8 步画一个
              const u = q.v / 8 - i;
              const w = 12 + 120 * Math.sqrt(E[i * 8]);
              const sx = x0 + 330 + D / 2;
              const sy = y0 - 330 - D / 2;
              const X = lerp(sx, 900, u);
              const Y = lerp(sy, 590 - h, u) - 130 * Math.sin(Math.PI * u);
              ctx.fillStyle = c('gold');
              ctx.fillRect(X - w / 2, Y - w / 2, w, w);
            }
          });
          pile.show(0.2, { delay: 0.4 });
          const T = Math.max(3.4, s.span('keep', 'sum') + 0.9);
          q.to(n, T, { ease: 'lin', delay: 0.4 });
          range(Math.floor(T / 0.3)).forEach((i) => a.to(330 + steps(B, 32)[i % 32] * 60, 0.22, { delay: 0.4 + i * 0.3 }));
          s.at('sum', 0.9);
          s.line([840, 590 - H], [1010, 590 - H], { c: 'gold', w: 4, dash: true }).draw(0.5);
          s.label('时间 $t$', [1024, 590 - H], { size: 46, c: 'gold', dir: 'right' }).show(0.4);
          s.at('eq', 0.3);
          f.part('t').show(0.5);
          f.part('t').pulse(0.9, { by: 1.4, delay: 1.2 });
        },
      },
      {
        title: '弯出来的一截',
        say: '换成别的函数呢？[par]小球停在一条弯线上，左右各抖一步。[avg]两边一平均，比原来高出一截。[flat]直线上，没有这一截；[bend]弯得越厉害，高得越多。[ito]所以链式法则要补上一项：二分之一，乘二阶导，再乘{$\\dd t$|d t}。这就是{Itô|伊藤}公式。',
        draw(s) {
          const g = s.plane({ x: [-2.1, 2.1], y: [-0.55, 3.1], box: [40, 40, 780, 580], axes: false, equal: false });
          const k = s.num(1.1, { min: 0, max: 1.6, step: 0.02, label: '有多弯', fmt: (v) => v.toFixed(2) });
          const m = 0.28;
          const f = (x) => 0.35 + m * x + (k.v * x * x) / 2;
          const h = s.num(0);
          s.at(0.1);
          g.curve(f, [-2, 2], { c: 'ink', w: 5, clip: true }).draw(1);
          s.at('par');
          const ghost = g.dot(() => [0, f(0)], { c: 'dim', r: 13 });
          ghost.pop(0.4);
          const balls = [-1, 1].map((q) => g.dot(() => [q * h.v, f(q * h.v)], { c: 'blue', r: 15 }));
          s.group(balls).pop(0.3, { delay: 0.6 });
          h.to(1.35, 0.9, { delay: 1.4 });
          s.at('avg');
          const ch = g.line(() => [-h.v, f(-h.v)], () => [h.v, f(h.v)], { c: 'blue', w: 3, dash: true });
          ch.draw(0.6);
          const mid = () => (f(h.v) + f(-h.v)) / 2;
          const up = g.line(() => [0, f(0)], () => [0, mid() + 1e-4], { c: 'gold', w: 10 });
          up.draw(0.6, { delay: 0.6 });
          const md = g.dot(() => [0, mid()], { c: 'gold', r: 13 });
          md.pop(0.4, { delay: 1 });
          s.label(() => `高出 ${(mid() - f(0)).toFixed(2)}`, [1060, 170], { size: 52, c: 'gold' }).show(0.4, { delay: 1.1 });
          s.at('flat');
          k.to(0, 1);
          s.at('bend');
          k.to(1.5, 1.6);
          s.at('ito', -0.2);
          k.to(1.1, 1);
          s.label('Itô 公式', [1050, 330], { size: 40, c: 'dim' }).show(0.4);
          const e = s.tex('\\dd f=f\'\\,\\dd B+\\p{x}{\\gold{\\tfrac12 f\'\'\\,\\dd t}}', [1035, 430], { size: 48 });
          e.part('x').hidden();
          e.show(0.4);
          e.part('x').show(0.5, { delay: 1.8 });
          e.part('x').pulse(0.9, { by: 1.4, delay: 2.6 });
          up.pulse(0.9, { by: 1.6, delay: 2.6 });
          h.to(0.6, 1.2, { delay: 4 });
          h.to(1.35, 1.4, { delay: 5.4 });
        },
      },
      {
        title: '先下注，再开盘',
        say: '还有一个坑。[bet]把 B 的涨跌当成一场赌局，手里的 B 就是赌注。[left]用每段开头的值下注，大家平均下来不输不赢；[right]偷看了结尾再下注，[gain]平均稳赚，答案凭空多出一个 t。[last]伊藤规定：只准用开头。抖动的世界里，先下注，再开盘，最后记得补上那一项。',
        draw(s) {
          const M = 128;
          const K = 1500;
          const r = rnd(77);
          const paths = range(K).map(() => {
            let b = 0;
            let l = 0;
            let q = 0;
            const Lf = [0];
            const Rt = [0];
            for (let i = 0; i < M; i++) {
              const dB = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()) / Math.sqrt(M);
              l += b * dB;
              q += (b + dB) * dB;
              b += dB;
              Lf.push(l);
              Rt.push(q);
            }
            return [Lf, Rt];
          });
          const mean = [0, 1].map((w) => range(M + 1).map((i) => paths.reduce((a, p) => a + p[w][i], 0) / K));
          const side = (x, w, c) => {
            const g = s.plane({ x: [0, 1.04], y: [-1.05, 2.1], box: [x, 110, 540, 510], ticks: false, grid: false });
            const fan = g.custom((ctx, { P, c: col, p }) => {
              const [X0, Y0] = P([0, 2.1]);
              const [X1, Y1] = P([1.03, -1.05]);
              ctx.beginPath();
              ctx.rect(X0, Y0, X1 - X0, Y1 - Y0);
              ctx.clip();
              ctx.lineWidth = 1.4;
              ctx.strokeStyle = col('dim', 0.3);
              for (const q of paths.slice(0, 60)) {
                ctx.beginPath();
                for (let i = 0; i <= M * p; i++) ctx.lineTo(...P([i / M, q[w][i]]));
                ctx.stroke();
              }
            });
            const avg = g.path(mean[w].map((v, i) => [i / M, v]), { c, w: 8 });
            return { g, fan, avg };
          };
          const A = side(70, 0, 'green');
          const Z = side(690, 1, 'pink');
          s.at('bet', -0.9);
          const b1 = s.plane({ x: [0, 1], y: [-0.4, 1.3], box: [140, 60, 1000, 500], axes: false, equal: false });
          const seg = b1.path(range(1025).map((i) => [i / 1024, B[(i * N) / 1024]]), { c: 'dim', w: 3 });
          seg.draw(1.4);
          const n = 8;
          const bets = range(n).map((i) => b1.poly([[i / n, 0], [(i + 1) / n, 0], [(i + 1) / n, B[(i * N) / n]], [i / n, B[(i * N) / n]]], { c: 'green', fill: 0.35, w: 2 }));
          const dots = range(n).map((i) => b1.dot([i / n, B[(i * N) / n]], { c: 'green', r: 10 }));
          s.at('bet', 1.2).group(dots).pop(0.3, { gap: 0.1 });
          s.group(bets.slice(1)).show(0.3, { gap: 0.12, delay: 0.5 });
          s.at('left', -0.2).group([seg, ...bets, ...dots]).hide(0.4);
          s.at('left', 0.2);
          A.g.show(0.4);
          s.label('用开头的值', [330, 60], { size: 42, c: 'green' }).show(0.4);
          A.fan.show(0.2);
          A.fan.draw(2.2);
          A.avg.draw(1.6, { delay: 1.8 });
          s.label('平均', [600, 430], { size: 34, c: 'green', bg: true }).show(0.4, { delay: 3 });
          s.at('right');
          Z.g.show(0.4);
          s.label('用结尾的值', [950, 60], { size: 42, c: 'pink' }).show(0.4);
          Z.fan.show(0.2);
          Z.fan.draw(1.8);
          Z.avg.draw(1.6, { delay: 1.4 });
          s.at('gain', 0.6);
          s.label('平均 $=t$', [1170, 250], { size: 38, c: 'pink', bg: true }).show(0.4);
          Z.avg.pulse(0.8, { by: 1.5, delay: 0.5 });
          s.at('last');
          s.group(Z.fan, Z.avg).dim(0.3);
          A.avg.pulse(0.9, { by: 1.6, delay: 0.3 });
          s.tex('\\int_0^t B\\,\\dd B=\\tfrac12\\left(B_t^2-\\gold{t}\\right)', [960, 480], { size: 54, bg: true }).show(0.5, { delay: 1.8 });
        },
      },
    ],
  };
};
