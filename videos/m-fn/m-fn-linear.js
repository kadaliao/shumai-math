// 一次函数
// 核心画面：一段楼梯每级都一样宽、一样高，尖角才排成一条直线；往右走 1，就往上走 k，处处一样
export default ({ range, lerp, clamp }) => {
  const KC = 'pink'; // k：每一步升多少
  const BC = 'gold'; // b：从多高出发
  const r1 = (v) => +v.toFixed(1) || 0;
  const signed = (v) => (v < 0 ? `-${Math.abs(v)}` : `+${v}`);
  /** y = kx + b，k 和 b 带颜色；系数是 1、-1、0 时按习惯写 */
  const eq = (k, b) => {
    const K = r1(k);
    const B = r1(b);
    const kx = K === 0 ? '' : `\\pink{${K === 1 ? '' : K === -1 ? '-' : K}}x`;
    if (!kx) return `y=\\gold{${B}}`;
    return `y=${kx}${B ? `\\gold{${signed(B)}}` : ''}`;
  };
  const nums = (g, xs, ys, dx = 10) => g.custom((ctx, { P, c, p }) => {
    const t = (v) => String(v).replace('-', '−');
    ctx.fillStyle = c('dim', p);
    ctx.font = '27px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(t(v), P([v, 0])[0], P([v, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(t(v), P([0, v])[0] - dx, P([0, v])[1]);
  });

  /* 楼梯：6 级，e 是第 4 级多砌出来的高度 */
  const [SX, SY, SW, SH] = [190, 600, 150, 75];
  const nose = (i, e = 0) => [SX + i * SW, SY - (i + 1) * SH - (i === 3 ? e : 0)];
  const stairs = (s, e) => s.path(() => {
    const out = [[SX, SY]];
    for (let i = 0; i < 6; i++) {
      const [x, y] = nose(i, e.v);
      out.push([x, y], [x + SW, y]);
    }
    return [...out, [SX + 6 * SW, SY]];
  }, { c: 'dim', w: 5, fill: 0.16, closed: true, glow: 0 });
  /** 木板所在的直线：贴着第 1 级和第 4 级的尖角 */
  const boardY = (x, e) => {
    const [x0, y0] = nose(0);
    const [x3, y3] = nose(3, e);
    return y0 + ((x - x0) * (y3 - y0)) / (x3 - x0);
  };
  const board = (s, e) => {
    const x0 = () => SX - (SH * 3 * SW) / (3 * SH + e.v);
    const end = () => {
      const a = Math.atan2(3 * SH + e.v, 3 * SW);
      return [x0() + 1050 * Math.cos(a), SY - 6 - 1050 * Math.sin(a)];
    };
    return s.line(() => [x0(), SY - 6], end, { c: 'orange', w: 13, glow: 0.6 });
  };
  const box = (s, k, e) => s.custom((ctx, { c }) => {
    const x = lerp(140, 920, k.v);
    const a = Math.atan2(boardY(x + 100, e.v) - boardY(x, e.v), 100);
    ctx.translate(x, boardY(x, e.v) - 12);
    ctx.rotate(a);
    ctx.fillStyle = 'rgb(60,48,34)';
    ctx.strokeStyle = c('gold');
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(-42, -72, 84, 72, 6);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -72);
    ctx.lineTo(0, -40);
    ctx.stroke();
  });

  return {
    scenes: [
      {
        title: '楼梯上的木板',
        say: '搬家的师傅要把箱子推上楼梯。[board]搭一块木板，每一级的尖角都贴得严严实实，[push]箱子一路推到顶。[bad]换一段楼梯，有一级砌高了一点，[gap]木板就翘起来，旁边几级全都悬空。[q]想让木板级级贴住，楼梯得怎么砌？',
        draw(s) {
          const e = s.num(0);
          const k = s.num(0);
          const st = stairs(s, e);
          s.at(0);
          st.draw(1.3);
          const floor = s.custom((ctx, { c }) => {
            ctx.fillStyle = 'rgb(60,48,34)';
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(64, 528, 84, 72, 6);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(106, 528);
            ctx.lineTo(106, 560);
            ctx.stroke();
          });
          s.at(1);
          floor.show(0.5);
          const bd = board(s, e);
          s.at('board', -0.3);
          floor.hide(0.3);
          s.at('board', -0.2);
          bd.draw(0.9);
          const tips = range(6).map((i) => s.dot(() => nose(i, e.v), { c: 'green', r: 10 }));
          s.at('board', 0.9).group(tips).pop(0.3, { gap: 0.13 });
          const bx = box(s, k, e);
          s.at('push', -0.3);
          bx.show(0.3);
          s.at('push');
          k.to(1, 1.5);
          s.at('bad', -0.4);
          s.group(bx, tips).hide(0.3);
          s.at('bad', 0.7);
          e.to(48, 1);
          s.at('gap', 0.2);
          const gaps = [1, 2, 4, 5].map((i) => s.line(() => nose(i, e.v), () => [nose(i)[0], boardY(nose(i)[0], e.v)], { c: 'red', w: 9 }));
          s.group(gaps).draw(0.4, { gap: 0.2 });
          s.at('q');
          s.group(gaps).pulse(0.8, { by: 1.8, gap: 0.12 });
          s.at('q', 1.3);
          s.label('?', [1160, 330], { size: 130, c: 'green', weight: 700 }).pop(0.5);
        },
        ask: { q: '楼梯怎么砌，木板才能贴住每一级的尖角？', options: ['每一级都砌得矮一些', '每一级都一样宽、一样高', '一级比一级高一点'], answer: 1, why: '往前走一样多，往上升也一样多，尖角才会排成一条直线。这种“每一步都一样”的变化，就是一次函数。' },
      },
      {
        title: '每周 20 元',
        say: '存钱罐里本来有 50 元，以后每周存 20 元。[w]第 1 周 70，第 2 周 90，第 3 周 110。[step]每往右走一周，就往上升 20，级级一样，还是那段楼梯。[line]尖角连起来，一条直线。[eq]第 x 周有多少？50 起步，加上 x 个 20：{$y=20x+50$|y 等于 20x 加 50}。',
        draw(s) {
          const n = s.num(0, { min: 0, max: 5, step: 1, label: '第几周', fmt: (v) => `${Math.round(v)}` });
          const g = s.plane({ x: [-0.6, 6], y: [0, 178], box: [110, 40, 720, 534], ticks: false, grid: false });
          // 每枚硬币 10 元：底下 5 枚是原有的，上面每周多 2 枚
          const coins = g.custom((ctx, { P, c }) => {
            for (let k = 0; k <= 5; k++) {
              const a = clamp(n.v - k + 1);
              if (a <= 0) continue;
              for (let i = 0; i < 5 + 2 * k; i++) {
                const isNew = i >= 5 + 2 * k - 2 && k > 0;
                const [X, Y] = P([k, i * 10]);
                const drop = isNew ? (1 - a) * -70 : 0;
                const col = i < 5 ? BC : KC;
                ctx.fillStyle = c(col, 0.45 * (isNew ? a : Math.min(1, a * 2)));
                ctx.strokeStyle = c(col, isNew ? a : Math.min(1, a * 2));
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.roundRect(X - 36, Y - 28 + drop, 72, 25, 10);
                ctx.fill();
                ctx.stroke();
              }
            }
          });
          s.at(0);
          g.show(0.4);
          nums(g, [1, 2, 3, 4, 5], [50, 100, 150], 46).show(0.4);
          g.label('周', [6, 0], { dir: 'down', size: 32, c: 'dim', gap: 6 }).show(0.4);
          g.label('元', [0, 178], { dir: 'right', size: 32, c: 'dim', gap: 14 }).show(0.4);
          s.at(0.2);
          coins.show(0.4);
          const wk = s.label(() => (Math.round(n.v) ? `第 **${Math.round(n.v)}** 周` : '一开始'), [1050, 330], { size: 46, c: 'dim' });
          const has = s.label(() => `**${50 + 20 * Math.round(n.v)}** 元`, [1050, 410], { size: 76 });
          s.group(wk, has).show(0.4);
          s.at('w', -0.2);
          n.to(1, 0.8);
          s.at('w', 1.1);
          n.to(2, 0.8);
          s.at('w', 2.4);
          n.to(3, 0.8);
          s.at('w', 3.6);
          n.to(5, 1.2, { ease: 'lin' });
          // 台阶：往右 1，往上 20
          s.at('step', 0.3);
          const Y = (k) => 50 + 20 * k;
          const steps = range(5).map((k) => [g.line([k, Y(k)], [k + 1, Y(k)], { c: 'green', w: 7 }), g.line([k + 1, Y(k)], [k + 1, Y(k + 1)], { c: KC, w: 8 })]);
          s.group(steps).draw(0.22, { gap: 0.2 });
          s.at('step', 1.2);
          g.label('$1$', [4.5, 130], { dir: 'down', size: 44, c: 'green', gap: 4 }).show(0.4);
          g.label('$20$', [5, 139], { dir: 'right', size: 44, c: KC, gap: 46 }).show(0.4);
          s.at('line');
          const ln = g.line([-0.35, 43], [5.6, 162], { c: 'blue', w: 7 });
          ln.draw(1);
          s.group(range(6).map((k) => g.dot([k, Y(k)], { c: 'blue', r: 10 }))).pop(0.3, { gap: 0.1 });
          s.at('eq');
          const f = s.tex('y=\\pink{\\p{k}{20}}x+\\gold{\\p{b}{50}}', [1050, 170], { size: 60 });
          f.write(1.2);
          s.at('eq', 1.6);
          f.part('b').pulse(0.8, { by: 1.25 });
          f.part('k').pulse(0.8, { by: 1.25, delay: 1 });
          s.at('eq', 1.4);
          n.to(0, 0.8);
          s.wait(1.2);
          n.to(5, 2.4, { ease: 'lin' });
        },
      },
      {
        title: 'k 管斜不斜',
        say: '这个 20，写成字母就是 k：往右走 1，往上升多少。[big]k 变大，台阶高了，线就陡；[small]k 变小，线就平；[zero]k 等于 0，躺平了，那就不再是一次函数；[neg]k 是负数，往右走 1 反而往下掉，线变成下坡。',
        draw(s) {
          const k = s.num(1, { min: -3, max: 3, step: 0.1, label: '$k$', fmt: (v) => String(r1(v)).replace('-', '−') });
          const g = s.plane({ x: [-6.5, 6.5], y: [-5, 5], box: [40, 24, 780, 600], equal: true, ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          nums(g, [-6, -4, -2, 2, 4, 6], [-4, -2, 2, 4]).show(0.4);
          const f = (x) => k.v * x + 1;
          const steps = range(-6, 6).map((x) => [
            g.line(() => [x, f(x)], () => [x + 1, f(x)], { c: 'green', w: x ? 4 : 8, clip: true, glow: x ? 0 : 1 }),
            g.line(() => [x + 1, f(x)], () => [x + 1, f(x + 1)], { c: KC, w: x ? 4 : 9, clip: true, glow: x ? 0 : 1 }),
          ]);
          const ln = g.curve(f, [-6.5, 6.5], { c: 'blue', w: 7 });
          const o = g.dot([0, 1], { c: BC, r: 13 });
          s.at(0.3);
          ln.draw(0.8);
          o.pop(0.4);
          s.at(1.1).group(steps).draw(0.2, { gap: 0.1 });
          const X = 1040;
          s.at(0.4);
          s.tex(() => eq(k.v, 1), [X, 130], { size: 64 }).show(0.4);
          s.label('往右 $1$', [X, 260], { size: 44, c: 'green' }).show(0.4);
          s.label(() => (r1(k.v) > 0 ? `往上 $${r1(k.v)}$` : r1(k.v) < 0 ? `往下 $${Math.abs(r1(k.v))}$` : '不升也不降'), [X, 330], { size: 44, c: KC }).show(0.4, { delay: 0.3 });
          const st = s.label(() => (r1(k.v) > 0 ? '上坡：$x$ 变大，$y$ 也变大' : r1(k.v) < 0 ? '下坡：$x$ 变大，$y$ 反而小' : '$k=0$，不是一次函数'), [X, 470], { size: 34, c: 'blue' });
          s.at('big');
          st.show(0.4);
          k.to(3, 1.6);
          s.at('small');
          k.to(0.3, 1.5);
          s.at('zero');
          k.to(0, 0.7);
          st.pulse(0.8, { by: 1.12, delay: 0.7 });
          s.at('neg');
          k.to(-1, 1.6);
          s.at('neg', 2.6);
          k.to(-2.5, 1.6);
          s.wait(2);
          k.to(-1, 1.2);
        },
        ask: { q: '$k$ 不动，把 $b$ 从 $1$ 改成 $3$，直线会怎样？', options: ['变得更陡', '整条线往上平移', '绕着原点转一个角度'], answer: 1, why: '$b$ 只是在每个点的高度上多加了一点，每个点抬高得一样多，斜度就不会变。' },
      },
      {
        title: 'b 管高低',
        say: '再来动 b。[up]b 变大，每个点都抬高同样多，整条线往上搬；[down]b 变小，就往下搬。[par]斜度一点没变，所以搬来搬去，都互相平行。[cut]线穿过竖轴的高度，正好就是 b。',
        draw(s) {
          const b = s.num(0, { min: -4, max: 4, step: 0.5, label: '$b$', fmt: (v) => String(r1(v)).replace('-', '−') });
          const g = s.plane({ x: [-6.5, 6.5], y: [-5, 5], box: [40, 24, 780, 600], equal: true, ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          nums(g, [-6, -4, -2, 2, 4, 6], [-4, -2, 2, 4]).show(0.4);
          const old = g.curve((x) => 2 * x, [-3, 3], { c: 'dim', w: 4, dash: true });
          const lifts = range(-2, 3).map((x) => g.custom((ctx, { P, c }) => {
            const A = P([x, 2 * x]);
            const B = P([x, 2 * x + b.v]);
            if (Math.abs(b.v) < 0.15) return;
            const sg = Math.sign(B[1] - A[1]);
            const h = Math.min(18, Math.abs(B[1] - A[1]) * 0.6);
            ctx.save();
            ctx.beginPath();
            ctx.rect(g.box[0], g.box[1], g.box[2], g.box[3]);
            ctx.clip();
            ctx.strokeStyle = ctx.fillStyle = c(BC);
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(...A);
            ctx.lineTo(B[0], B[1] - sg * h);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(...B);
            ctx.lineTo(B[0] - 11, B[1] - sg * h);
            ctx.lineTo(B[0] + 11, B[1] - sg * h);
            ctx.fill();
            ctx.restore();
          }));
          const ln = g.curve((x) => 2 * x + b.v, [-6.5, 6.5], { c: 'blue', w: 7 });
          s.at(0.2);
          old.show(0.3);
          ln.draw(0.7);
          const d = g.dot(() => [0, b.v], { c: BC, r: 14 });
          s.at(0.6);
          s.group(lifts, d).show(0.3);
          const X = 1040;
          s.tex(() => eq(2, b.v), [X, 150], { size: 68 }).show(0.4);
          const st = s.label(() => (Math.abs(b.v) < 0.05 ? '过原点：正比例函数' : `穿过竖轴的高度是 $${r1(b.v)}$`), [X, 300], { size: 38, c: BC });
          s.at('up');
          b.to(3, 1.8);
          s.at('down');
          b.to(-3, 2.2);
          s.at('par');
          const mates = [2, -1].map((v) => g.curve((x) => 2 * x + v, [-6.5, 6.5], { c: 'violet', w: 4 }));
          s.group(mates).draw(0.8, { gap: 0.3 });
          s.label('斜度都是 $2$', [X, 430], { size: 42, c: 'violet' }).show(0.4, { delay: 0.6 });
          s.at('cut');
          s.group(mates).dim(0.25);
          b.to(1.5, 1.2);
          st.show(0.4);
          d.pulse(0.9, { by: 1.8, delay: 1.2 });
          s.wait(2.3);
          b.to(3, 1);
        },
      },
      {
        title: '人往上，线往下',
        say: '山脚下 20 度，每升高 1 千米，降 6 度。[climb]你看，人一步步往上爬，温度这条线却一路往下走。[eq]k 是负 6，b 是 20。[zero]爬过 3 千米，就要到 0 度了。[warn]b 是正的，线照样能下坡：往哪边斜，只听 k 的。',
        draw(s) {
          const x = s.num(0, { min: 0, max: 4, step: 0.1, label: '高度', fmt: (v) => `${v.toFixed(1)} 千米` });
          const temp = () => 20 - 6 * x.v;
          const B = 585;
          const K = 112; // 1 千米画多高
          const slope = [[70, 0], [170, 0.8], [250, 1.7], [330, 2.5], [400, 3.4], [455, 4]];
          const spot = (h) => {
            let i = 0;
            while (i < slope.length - 2 && slope[i + 1][1] < h) i++;
            const [a, b] = [slope[i], slope[i + 1]];
            return [lerp(a[0], b[0], (h - a[1]) / (b[1] - a[1])), B - h * K];
          };
          const hill = s.poly([...slope.map(([px, h]) => [px, B - h * K]), [520, B - 3.5 * K], [590, B - 2 * K], [660, B]], { c: 'violet', w: 4, fill: 0.2 });
          const lines = range(1, 5).map((h) => s.line([70, B - h * K], [spot(h)[0], B - h * K], { c: 'dim', w: 2, dash: true }));
          const marks = range(1, 5).map((h) => s.label(`$${h}$ 千米`, [70, B - h * K], { dir: 'up', size: 28, c: 'dim', gap: 2 }));
          s.at(0);
          hill.show(0.5);
          s.group(lines, marks).show(0.4);
          const man = s.person(() => spot(x.v), { h: 90, c: 'green', walk: () => x.v * 190 });
          const g = s.plane({ x: [0, 4.5], y: [-6, 22], box: [770, 60, 430, 540], ticks: false, xstep: 1, ystep: 5 });
          const nu = nums(g, [1, 2, 3, 4], [-5, 5, 10, 15, 20]);
          s.at(0.2);
          man.show(0.3);
          g.show(0.4);
          nu.show(0.4);
          s.group(g.label('千米', [4.5, 0], { dir: 'up', size: 30, c: 'dim', gap: 10 }), g.label('度', [0, 22], { dir: 'left', size: 30, c: 'dim', gap: 14 })).show(0.4);
          const cv = g.param((t) => [t, 20 - 6 * t], [0, () => Math.max(0.001, x.v)], { c: 'blue', w: 7 });
          const d = g.dot(() => [x.v, temp()], { c: 'blue', r: 15 });
          const now = s.label(() => `$${r1(temp())}$ 度`, () => [spot(x.v)[0] + 22, spot(x.v)[1] - 62], { dir: 'right', size: 44, c: 'blue', gap: 12, bg: true });
          s.group(cv, d, now).show(0.4);
          s.at('climb');
          x.to(3, s.span('climb', 'eq'), { ease: 'lin' });
          s.at('eq');
          const f = s.tex('y=\\pink{\\p{k}{-6}}x+\\gold{\\p{b}{20}}', [1035, 130], { size: 56 });
          f.show(0.4);
          f.part('k').pulse(0.7, { by: 1.4, delay: 0.3 });
          f.part('b').pulse(0.7, { by: 1.4, delay: 1.3 });
          s.at('zero');
          x.to(10 / 3, 1);
          d.pulse(0.8, { by: 1.8, delay: 1 });
          s.at('zero', 2);
          x.to(4, 0.9);
          s.at('warn');
          x.to(0, 1);
          f.part('b').pulse(0.8, { by: 1.4 });
          s.at('warn', 1.6);
          x.to(4, 2.6);
          f.part('k').pulse(0.9, { by: 1.5, delay: 1.2 });
        },
      },
      {
        title: '两点找回式子',
        say: '反过来，只知道两个点，能找回式子吗？[run]从左边走到右边：往右 3 步，[fall]往下掉 6，[k]平均每步掉 2，所以 k 是负 2。[b]从左边的点再走 1 步，到了竖轴，高度是 3，这就是 b。[end1]别忘了那段楼梯：每一步都一样，走出来才是直线。',
        draw(s) {
          const g = s.plane({ x: [-3.5, 4.5], y: [-3, 6.5], box: [70, 26, 505, 600], equal: true, ticks: false, xstep: 1, ystep: 1 });
          const nu = nums(g, [-3, -2, -1, 1, 3, 4], [-2, -1, 1, 2, 4, 6]);
          const A = [-1, 5];
          const B = [2, -1];
          const da = g.dot(A, { c: 'blue', r: 14 });
          const db = g.dot(B, { c: 'blue', r: 14 });
          s.at(0);
          g.show(0.4);
          nu.show(0.4);
          s.at(0.5).group(da, db).pop(0.5, { gap: 0.4 });
          const la = g.label('$(-1,5)$', A, { dir: 'left', size: 40, gap: 20 });
          const lb = g.label('$(2,-1)$', B, { dir: 'right', size: 40, gap: 22 });
          s.at(0.9).group(la, lb).show(0.4, { gap: 0.4 });
          s.at('run');
          const h = g.arrow(A, [2, 5], { c: 'green', w: 7 });
          h.draw(1);
          g.label('$3$', [0.7, 5], { dir: 'up', size: 48, c: 'green', gap: 8 }).show(0.4, { delay: 0.6 });
          s.at('fall');
          const v = g.arrow([2, 5], [2, -0.75], { c: KC, w: 7 });
          v.draw(0.9);
          g.label('$-6$', [2, 2.4], { dir: 'right', size: 48, c: KC, gap: 14 }).show(0.4, { delay: 0.5 });
          s.at('k');
          const ek = s.tex('\\pink{k}=\\dfrac{\\pink{-6}}{\\green{3}}=\\pink{-2}', [960, 150], { size: 62 });
          ek.write(1);
          const st = range(3).map((i) => [g.line([-1 + i, 5 - 2 * i], [i, 5 - 2 * i], { c: 'green', w: 4 }), g.line([i, 5 - 2 * i], [i, 3 - 2 * i], { c: KC, w: 5 })]);
          s.at('k', 0.6).group(h, v).dim(0.35);
          s.group(st).draw(0.3, { gap: 0.22 });
          s.at('b');
          s.group(st[1], st[2]).dim(0.25);
          s.group(st[0]).pulse(0.8, { by: 2 });
          s.at('b', 1.4);
          const d0 = g.dot([0, 3], { c: BC, r: 15 });
          d0.pop(0.5);
          g.label('$3$', [0, 3], { dir: 'left', size: 48, c: BC, gap: 24 }).show(0.4);
          const eb = s.tex('\\gold{b}=\\gold{3}', [960, 290], { size: 62 });
          eb.show(0.5);
          const line = g.curve((x) => 3 - 2 * x, [-1.75, 3], { c: 'blue', w: 7 });
          s.at('b', 2.4);
          line.draw(1);
          const f = s.tex(eq(-2, 3), [960, 440], { size: 88 });
          f.pop(0.5, { delay: 0.7 });
          // 收尾：回到楼梯，木板严丝合缝
          s.at('end1', -0.5);
          s.group(g.axes, nu, da, db, la, lb, line, d0, ek, eb, f, h, v, st, s.labels()).hide(0.4);
          s.at('end1');
          const e = s.num(48);
          const kk = s.num(0);
          const stair = stairs(s, e);
          const bd = board(s, e);
          s.group(stair, bd).show(0.4);
          s.wait(0.5);
          e.to(0, 0.9);
          s.wait(1);
          s.group(range(6).map((i) => s.dot(() => nose(i, e.v), { c: 'green', r: 11 }))).pop(0.3, { gap: 0.12 });
          const bx = box(s, kk, e);
          bx.show(0.3);
          kk.to(1, 1.7);
          s.wait(0.9);
          s.tex('y=\\pink{k}x+\\gold{b}', [330, 170], { size: 88 }).pop(0.6);
        },
      },
    ],
  };
};
