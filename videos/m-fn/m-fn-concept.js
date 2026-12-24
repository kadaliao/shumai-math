// 函数的概念
// 核心画面：往不同形状的瓶子里匀速倒水，水位和曲线同时往上走；一条竖线扫过去，每次只碰到一个点
export default ({ range, lerp, clamp }) => {
  const T = 10; // 灌满要 10 秒
  const TOP = 20; // 瓶高 20 厘米

  // 瓶子：r(h) 是高度 h（0～1）处的粗细；level(v) 是灌进去 v（0～1）这么多水时的水位
  const vessel = (r) => {
    const N = 400;
    const acc = [0];
    for (let i = 0; i < N; i++) acc.push(acc[i] + r((i + 0.5) / N) ** 2);
    const all = acc[N];
    const vol = (h) => {
      const k = clamp(h) * N;
      const i = Math.min(N - 1, Math.floor(k));
      return lerp(acc[i], acc[i + 1], k - i) / all;
    };
    const level = (v) => {
      const q = clamp(v) * all;
      let i = 0;
      while (i < N - 1 && acc[i + 1] < q) i++;
      return clamp((i + (q - acc[i]) / (acc[i + 1] - acc[i])) / N);
    };
    return { r, vol, level, y: (t) => TOP * level(t / T) };
  };
  const tube = vessel(() => 0.898);
  const vee = vessel((h) => 0.35 + h); // 底下细、上面粗
  const cone = vessel((h) => 1.35 - h); // 底下粗、上面细
  const flask = vessel((h) => 0.36 + 0.98 * Math.exp(-(((h - 0.4) / 0.2) ** 2))); // 中间鼓、两头细

  // 画瓶子和里面的水。at 是瓶底中心，u 是粗细的单位，H 是瓶高（像素），t 是倒了几秒
  const bottle = (s, v, at, u, H, t, col) => s.custom((ctx, { c }) => {
    const side = (sg, h) => [at[0] + sg * u * v.r(h), at[1] - h * H];
    const hs = range(61).map((i) => i / 60);
    const lv = v.level(t() / T);
    if (lv > 0.001) {
      const w = hs.map((h) => h * lv);
      ctx.beginPath();
      [...w.map((h) => side(-1, h)), ...w.reverse().map((h) => side(1, h))].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
      ctx.closePath();
      ctx.fillStyle = c(col, 0.5);
      ctx.fill();
      ctx.strokeStyle = c(col);
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(...side(-1, lv));
      ctx.lineTo(...side(1, lv));
      ctx.stroke();
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = c('ink', 0.9);
    ctx.lineWidth = 5;
    ctx.beginPath();
    [...hs.map((h) => side(-1, 1 - h)), ...hs.map((h) => side(1, h))].forEach((q, i) => (i ? ctx.lineTo(...q) : ctx.moveTo(...q)));
    ctx.stroke();
  });
  // 水龙头和水柱：on 是 0～1 的开合，fall 是水柱落到的高度（像素 y）
  const tap = (s, x, y, on, fall) => s.custom((ctx, { c }) => {
    if (on() > 0.02) {
      ctx.fillStyle = c('blue', 0.75);
      ctx.fillRect(x - 4 * on(), y + 14, 8 * on(), Math.max(0, fall() - y - 14));
    }
    ctx.strokeStyle = c('dim');
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x - 52, y - 18);
    ctx.lineTo(x, y - 18);
    ctx.lineTo(x, y + 6);
    ctx.stroke();
    ctx.lineWidth = 7;
    const k = 16 - 8 * on();
    ctx.beginPath();
    ctx.moveTo(x - 26, y - 20);
    ctx.lineTo(x - 26, y - 40);
    ctx.moveTo(x - 26 - k, y - 40);
    ctx.lineTo(x - 26 + k, y - 40);
    ctx.stroke();
  });
  const nums = (g, xs, ys) => g.custom((ctx, { P, c, p }) => {
    ctx.fillStyle = c('dim', p);
    ctx.font = '28px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(String(v), P([v, 0])[0], P([v, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(String(v), P([0, v])[0] - 10, P([0, v])[1]);
  });
  // 时间—水位坐标系；左边瓶子的高度和纵轴的 0～20 对齐
  const chart = (s, box, o = {}) => {
    const g = s.plane({ x: [0, 11], y: [0, 22], box, ticks: false, xstep: 1, ystep: 5, ...o });
    const extra = [nums(g, [2, 4, 6, 8, 10], [10, 20]), g.label('时间/秒', [11, 0], { dir: 'dl', size: 30, c: 'dim', gap: 33 }), g.label('水位/厘米', [0, 22], { dir: 'right', size: 30, c: 'dim', gap: 16 })];
    g.all = s.group(g.axes, extra);
    return g;
  };

  return {
    scenes: [
      {
        title: '三个瓶子',
        say: '三个瓶子，一样高，装得也一样多，只是形状不同。[tap]三个水龙头一样快，[same]一起开，一定一起灌满。[stop]先别急着放水！猜一猜：灌到一半的时候，三个水位也一样高吗？',
        draw(s) {
          const xs = [260, 640, 1020];
          const t = s.num(0);
          const on = s.num(0);
          const drop = s.num(150);
          const vs = [tube, vee, cone].map((v, i) => bottle(s, v, [xs[i], 600], 92, 380, () => t.v, ['blue', 'gold', 'pink'][i]));
          s.at(0).group(vs).show(0.5, { gap: 0.25 });
          const y = s.line([90, 220], [1190, 220], { c: 'ink', w: 3, dash: true });
          s.at(1.6);
          y.draw(0.9);
          y.hide(0.5, { delay: 2.2 });
          const ls = xs.map((x) => s.label('1 升', [x, 410], { size: 44, c: 'dim' }));
          s.at(2.6).group(ls).show(0.4, { gap: 0.15 });
          s.at('tap');
          const taps = xs.map((x) => tap(s, x, 110, () => on.v, () => drop.v));
          s.group(taps).pop(0.5, { gap: 0.15 });
          s.at('same');
          on.to(0.5, 0.4);
          drop.to(196, 1.6);
          s.at('stop');
          s.group(ls).hide(0.3);
          const half = s.label('一半时间', [450, 110], { size: 42, c: 'green' });
          half.show(0.4, { delay: 1.2 });
          s.at('stop', 1.6);
          const qs = s.group(xs.map((x) => s.label('?', [x, 410], { size: 96, c: 'green', weight: 700 })));
          qs.pop(0.5, { gap: 0.25 });
          s.wait(2.2);
          qs.pulse(0.8, { by: 1.25, gap: 0.35 });
        },
        ask: { q: '灌到一半时间，哪个瓶子的水位最高？', options: ['三个一样高', '上下一样粗的', '底下细、上面粗的', '底下粗、上面细的'], answer: 2, why: '底下细，倒进去一点点水，就能涨起一大截。放水看看！' },
      },
      {
        title: '水位画成线',
        say: '放水！[half]时间过半，底下细的已经冲到高处，底下粗的还在慢慢爬；[full]最后一起灌满。[again]再来一遍，把每一刻的水位记成一个点。直筒的，画出一条直线；底下细的，先快后慢；底下粗的，先慢后快。',
        draw(s) {
          const xs = [125, 320, 515];
          const B = 560;
          const H = 360;
          const cs = ['blue', 'gold', 'pink'];
          const V = [tube, vee, cone];
          const t = s.num(0, { min: 0, max: 10, step: 0.1, label: '时间', fmt: (v) => `${v.toFixed(1)} 秒` });
          const on = s.num(0);
          const bs = V.map((v, i) => bottle(s, v, [xs[i], B], 62, H, () => t.v, cs[i]));
          const taps = V.map((v, i) => tap(s, xs[i], 130, () => on.v, () => B - H * v.level(t.v / T)));
          s.at(0).group(bs, taps).show(0.3);
          const g = chart(s, [700, B - H * 1.1, 480, H * 1.1]);
          s.at(0.2);
          g.all.show(0.4);
          on.to(1, 0.2);
          s.at(0.5);
          t.to(5, s.marks.half - 0.5, { ease: 'lin' });
          s.at('half', 0.1);
          on.to(0, 0.2);
          const mk = V.map((v, i) => s.label(() => `${(v.y(t.v)).toFixed(0)}`, () => [xs[i], B - H * v.level(t.v / T)], { dir: 'up', size: 44, c: cs[i], gap: 8, weight: 700 }));
          s.group(mk).pop(0.4, { gap: 0.2 });
          s.at('full', -0.4);
          s.group(mk).hide(0.2);
          on.to(1, 0.2);
          t.to(10, 1.8, { ease: 'lin' });
          s.at('full', 1.4);
          on.to(0, 0.2);
          s.at('again');
          t.to(0, 0.6);
          s.wait(0.8);
          const curves = V.map((v, i) => g.param((k) => [k, v.y(k)], [0, () => Math.max(0.001, t.v)], { c: cs[i], w: 6 }));
          const dots = V.map((v, i) => g.dot(() => [t.v, v.y(t.v)], { c: cs[i], r: 12 }));
          const now = g.line(() => [t.v, 0], () => [t.v, 21], { c: 'green', w: 3, dash: true });
          s.group(curves, dots, now).show(0.2);
          on.to(1, 0.2);
          t.to(10, Math.max(5, s.marks.end - s.marks.again - 3), { ease: 'lin' });
          s.wait(Math.max(5, s.marks.end - s.marks.again - 3));
          on.to(0, 0.2);
        },
      },
      {
        title: '时间定，水位就定',
        say: '只看一个瓶子。[pick]时间随你挑：[t3]第 3 秒，水位只有一个；[t7]第 7 秒，也只有一个。[def]每给一个时间，水位都有唯一的一个值，就说水位是时间的函数。[var]时间叫自变量，它自己变；水位只能跟着变。',
        draw(s) {
          const B = 570;
          const H = 400;
          const t = s.num(0.5, { min: 0, max: 10, step: 0.1, label: '时间', fmt: (v) => `${v.toFixed(1)} 秒` });
          const g = chart(s, [480, B - H * 1.1, 680, H * 1.1]);
          const b = bottle(s, vee, [230, B], 118, H, () => t.v, 'gold');
          const cv = g.param((k) => [k, vee.y(k)], [0, 10], { c: 'gold', w: 6 });
          s.at(0);
          b.show(0.4);
          g.all.show(0.4);
          s.at(0.3);
          cv.draw(1);
          const lv = () => vee.y(t.v);
          const up = g.line(() => [t.v, 0], () => [t.v, lv()], { c: 'green', w: 6 });
          const across = s.line(() => [230 + 118 * vee.r(vee.level(t.v / T)), B - (H * lv()) / TOP], () => [480 + (680 / 11) * t.v, B - (H * lv()) / TOP], { c: 'pink', w: 4, dash: true });
          const d = g.dot(() => [t.v, lv()], { c: 'pink', r: 15 });
          s.at('pick');
          s.group(up, across, d).show(0.4);
          const read = [s.label(() => `时间 **${t.v.toFixed(1)}** 秒`, [660, 62], { size: 50, c: 'green' }), s.label(() => `水位 **${lv().toFixed(1)}** 厘米`, [1000, 62], { size: 50, c: 'pink' })];
          s.group(read).show(0.4);
          t.to(3, 0.9);
          s.at('t3', 0.3);
          up.pulse(0.7, { by: 2 });
          d.pulse(0.7, { by: 1.7, delay: 0.8 });
          s.at('t7', -0.2);
          t.to(7, 1);
          s.at('t7', 1);
          d.pulse(0.7, { by: 1.7 });
          s.at('def');
          t.to(1, 1);
          s.wait(1.2);
          t.to(9, s.span('def', 'var') - 1.4, { ease: 'lin' });
          s.at('var');
          read[0].pulse(0.9, { by: 1.2 });
          read[1].pulse(0.9, { by: 1.2, delay: 2.4 });
          t.to(5, 2, { delay: 1 });
          s.wait(3);
        },
      },
      {
        title: '一条竖线',
        say: ['怎么从图上认函数？[scan]拿一条竖线扫过去，不管停在哪里，都只碰到一个点。[circ]换成圆呢？[two]碰到两个点！同一个时刻，两个水位？不可能，[no]圆不是函数的图象。', '[flat]那这样呢？灌一会儿，停一会儿，再放掉。[ok]不同的时刻，水位可以一样；竖线还是只碰到一个点，没问题。'],
        draw(s) {
          const g = chart(s, [220, 110, 840, 460]);
          const x = s.num(0.2, { min: 0.2, max: 9.8, step: 0.1, label: '竖线停在', fmt: (v) => `${v.toFixed(1)} 秒` });
          s.at(0);
          g.all.show(0.4);
          const f3 = (t) => (t < 3 ? (16 / 3) * t : t < 6.5 ? 16 : 16 - (t - 6.5) * 4);
          const [cx, cy, rx] = [5, 11, 2.5];
          const ry = (rx * g.u) / g.uy;
          const round = (t) => {
            const q = 1 - ((t - cx) / rx) ** 2;
            return q <= 0 ? [] : [cy + ry * Math.sqrt(q), cy - ry * Math.sqrt(q)];
          };
          const stage = (shape, ys, col) => {
            const hit = g.custom((ctx, { P, c }) => {
              for (const y of ys(x.v)) {
                const [X, Y] = P([x.v, y]);
                ctx.fillStyle = c(col, 0.35);
                ctx.beginPath();
                ctx.arc(X, Y, 30, 0, 7);
                ctx.fill();
                ctx.fillStyle = c(col);
                ctx.beginPath();
                ctx.arc(X, Y, 14, 0, 7);
                ctx.fill();
              }
            });
            const say = s.label(() => `碰到 **${ys(x.v).length}** 个点`, [640, 52], { size: 48, c: col });
            return { shape, hit, say, all: s.group(shape, hit, say) };
          };
          const scan = g.line(() => [x.v, 0], () => [x.v, 20.8], { c: 'ink', w: 5 });
          const A = stage(g.param((k) => [k, vee.y(k)], [0, 10], { c: 'gold', w: 7 }), (t) => [vee.y(t)], 'green');
          const C = stage(g.param((a) => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)], [0, 2 * Math.PI], { c: 'gold', w: 7 }), round, 'red');
          const F = stage(g.path([[0, 0], [3, 16], [6.5, 16], [10, 2]], { c: 'gold', w: 7 }), (t) => [f3(t)], 'green');
          s.at(0.3);
          A.shape.draw(1);
          s.at('scan', -0.2);
          s.group(scan, A.hit).show(0.3);
          A.say.show(0.4, { delay: 0.6 });
          x.to(9.7, s.span('scan', 'circ') - 0.4, { ease: 'io' });
          s.at('circ', -0.1);
          A.all.hide(0.3);
          x.to(1.2, 0.8);
          s.at('circ', 0.1);
          C.shape.draw(0.9);
          s.at('two', -0.5);
          s.group(C.hit, C.say).show(0.3);
          x.to(4.2, 0.9);
          s.at('two', 1.2);
          x.to(6, 2, { ease: 'lin' });
          s.at('no');
          const cross = s.label('✕', [235 + 840 * 0.83, 330], { size: 110, c: 'red', weight: 700 });
          cross.pop(0.5);
          s.at('flat', -0.3);
          C.all.hide(0.3);
          cross.hide(0.3);
          x.to(0.4, 0.6);
          s.at('flat');
          F.shape.draw(s.span('flat', 'ok') - 0.4, { ease: 'lin' });
          s.at('ok', -0.2);
          s.group(F.hit, F.say).show(0.3);
          x.to(3.4, 0.7);
          s.wait(0.9);
          x.to(6, 1.6);
          s.wait(1.9);
          x.to(9, 2);
        },
        ask: { q: '气象站记下了一天的气温，可谁也找不到公式来算它。气温是时间的函数吗？', options: ['不是，函数一定得有公式', '是，每个时刻只有一个气温'], answer: 1, why: '函数只要求“给一个时刻，就有唯一的一个气温”，有没有公式都行。' },
      },
      {
        title: '一支蜡烛',
        say: '有的函数写得出式子。蜡烛长 20 厘米，每小时烧掉 4 厘米。[burn]烧掉一截，点就往下走一截。[tab]可以列成表，可以画成图象，[eq]也可以写成{$y=20-4x$|y 等于 20 减 4x}，说的都是同一件事。[range]5 小时就烧完，所以 x 只能从 0 取到 5。',
        draw(s) {
          const B = 570;
          const K = 21; // 1 厘米画成几个像素
          const x = s.num(0, { min: 0, max: 5, step: 0.1, label: '烧了', fmt: (v) => `${v.toFixed(1)} 小时` });
          const y = () => 20 - 4 * x.v;
          const candle = s.custom((ctx, { c, t }) => {
            const h = y() * K;
            ctx.fillStyle = c('orange', 0.55);
            ctx.strokeStyle = c('orange');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(130, B - h, 80, Math.max(2, h), [8, 8, 0, 0]);
            ctx.fill();
            ctx.stroke();
            if (y() > 0.05) {
              const w = Math.sin(t * 9) * 3;
              ctx.strokeStyle = c('ink');
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(170, B - h);
              ctx.lineTo(170, B - h - 14);
              ctx.stroke();
              ctx.fillStyle = c('gold');
              ctx.beginPath();
              ctx.moveTo(170 + w, B - h - 62);
              ctx.quadraticCurveTo(194, B - h - 26, 170, B - h - 10);
              ctx.quadraticCurveTo(146, B - h - 26, 170 + w, B - h - 62);
              ctx.fill();
            }
          });
          const base = s.line([90, B], [250, B], { c: 'dim', w: 6 });
          const g = s.plane({ x: [0, 5.6], y: [0, 22], box: [350, B - 22 * K, 440, 22 * K], ticks: false, xstep: 1, ystep: 4 });
          const nu = nums(g, [1, 2, 3, 4, 5], [4, 8, 12, 16, 20]);
          s.at(0).group(candle, base).show(0.4);
          s.at(0.8);
          g.show(0.4);
          nu.show(0.4);
          s.group(g.label('$x$/时', [5.6, 0], { dir: 'right', size: 32, c: 'green', gap: 8 }), g.label('$y$/厘米', [0, 22], { dir: 'right', size: 32, c: 'pink', gap: 16 })).show(0.4);
          const lv = s.line(() => [212, B - y() * K], () => [350 + (440 / 5.6) * x.v, B - y() * K], { c: 'pink', w: 4, dash: true });
          const cv = g.param((k) => [k, 20 - 4 * k], [0, () => Math.max(0.001, x.v)], { c: 'gold', w: 7 });
          const d = g.dot(() => [x.v, y()], { c: 'gold', r: 15 });
          s.at('burn', -0.6).group(lv, cv, d).show(0.4);
          s.at('burn');
          x.to(5, s.span('burn', 'eq'), { ease: 'lin' });
          s.at('burn', 0.3);
          const rows = [['$x$', '$y$'], ...range(6).map((k) => [`$${k}$`, `$${20 - 4 * k}$`])];
          const tb = s.table(rows, { at: [1040, 385], cell: [120, 58], lab: { size: 38 }, color: (i, j) => (i ? 'ink' : ['green', 'pink'][j]) });
          s.at('tab', -0.4);
          tb.frame(0.5);
          tb.row(0).show(0.3);
          range(6).forEach((k) => tb.row(k + 1).show(0.3, { delay: 0.2 + k * 0.28 }));
          s.at('eq');
          const eq = s.tex('\\pink{y}=20-4\\green{x}', [1040, 105], { size: 68 });
          eq.write(0.9);
          x.to(2, 1.2);
          s.at('eq', 1.3);
          tb.cell(3, 0).fill('gold');
          tb.cell(3, 1).fill('gold');
          s.at('range', -0.3);
          tb.cell(3, 0).unfill();
          tb.cell(3, 1).unfill();
          x.to(5, 1.4);
          s.at('range', 0.8);
          const seg = g.line([0, 0], [5, 0], { c: 'green', w: 12 });
          x.to(0, 1.6);
          seg.draw(1);
          g.label('$0\\le \\green{x}\\le5$', [3.75, 15.5], { size: 46 }).show(0.4, { delay: 0.4 });
          s.wait(1.8);
          x.to(2, 1);
        },
      },
      {
        title: '看线猜瓶子',
        say: '反过来玩一把。有人倒水，[line]只留下这条线：[a]先陡，[b]中间平缓，[c]后面又陡。[q]瓶子藏在布后面，它长什么样？',
        draw(s) {
          const B = 570;
          const H = 400;
          const g = chart(s, [480, B - H * 1.1, 680, H * 1.1]);
          s.at(0);
          g.all.show(0.4);
          const cloth = s.custom((ctx, { c, t }) => {
            ctx.fillStyle = c('violet', 0.35);
            ctx.strokeStyle = c('violet');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(80, B - H - 30);
            ctx.lineTo(380, B - H - 30);
            ctx.lineTo(380, B + 6);
            for (let i = 0; i <= 30; i++) ctx.lineTo(380 - i * 10, B + 6 + 8 * Math.sin(i * 0.9 + t * 2));
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          cloth.show(0.4);
          const t1 = flask.vol(0.21) * T;
          const t2 = flask.vol(0.62) * T;
          const cv = g.param((k) => [k, flask.y(k)], [0, 10], { c: 'gold', w: 7 });
          s.at('line');
          cv.draw(1.3);
          const seg = (a, b, col) => g.param((k) => [k, flask.y(k)], [a, b], { c: col, w: 12 });
          s.at('a');
          seg(0.01, t1, 'pink').draw(0.5);
          g.label('陡', [t1, 3], { dir: 'right', size: 46, c: 'pink', gap: 20 }).show(0.3);
          s.at('b');
          seg(t1, t2, 'green').draw(0.8);
          g.label('缓', [(t1 + t2) / 2, flask.y((t1 + t2) / 2)], { dir: 'dr', size: 46, c: 'green', gap: 22 }).show(0.3);
          s.at('c');
          seg(t2, 10, 'pink').draw(0.6);
          g.label('陡', [(t2 + 10) / 2, 17], { dir: 'left', size: 46, c: 'pink', gap: 34 }).show(0.3);
          s.at('q');
          const m = s.label('?', [230, 360], { size: 150, c: 'ink', weight: 700 });
          m.pop(0.5);
          m.pulse(1, { by: 1.2, delay: 0.8 });
        },
        ask: { q: '布后面是哪种瓶子？', options: ['上下一样粗', '中间细、两头粗', '中间鼓、两头细'], answer: 2, why: '线陡，水位涨得快，说明那里细；线缓，涨得慢，说明那里粗。细、粗、细，就是中间鼓的瓶子。' },
      },
      {
        title: '揭开布',
        say: '揭开！[thin]底下细，水位蹭蹭往上涨；[fat]到了大肚子，半天才涨一点；[neck]进了瓶口，又快了。[end1]所以函数说的就是：一个量定下来，另一个量就跟着定下来，而且只有一个。',
        draw(s) {
          const B = 570;
          const H = 400;
          const t = s.num(0, { min: 0, max: 10, step: 0.1, label: '时间', fmt: (v) => `${v.toFixed(1)} 秒` });
          const g = chart(s, [480, B - H * 1.1, 680, H * 1.1]);
          s.at(0);
          g.all.show(0.3);
          const cv = g.param((k) => [k, flask.y(k)], [0, 10], { c: 'gold', w: 7 });
          cv.show(0.3);
          const b = bottle(s, flask, [230, B], 112, H, () => t.v, 'gold');
          b.show(0.2);
          const off = s.num(0);
          const cloth = s.custom((ctx, { c }) => {
            const y = -off.v * 700;
            ctx.globalAlpha = 1 - off.v;
            ctx.fillStyle = 'rgb(66,56,110)';
            ctx.strokeStyle = c('violet');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.rect(80, B - H - 30 + y, 300, H + 36);
            ctx.fill();
            ctx.stroke();
          });
          cloth.show(0.2);
          s.at(0.4);
          off.to(1, 0.9);
          const t1 = flask.vol(0.21) * T;
          const t2 = flask.vol(0.62) * T;
          const lv = () => B - H * flask.level(t.v / T);
          const across = s.line(() => [230 + 112 * flask.r(flask.level(t.v / T)), lv()], () => [480 + (680 / 11) * t.v, lv()], { c: 'pink', w: 4, dash: true });
          const d = g.dot(() => [t.v, flask.y(t.v)], { c: 'pink', r: 15 });
          s.at('thin', -0.4).group(across, d).show(0.3);
          s.at('thin');
          t.to(t1, s.span('thin', 'fat'), { ease: 'lin' });
          s.at('fat');
          t.to(t2, s.span('fat', 'neck'), { ease: 'lin' });
          s.at('neck');
          t.to(10, s.span('neck', 'end1'), { ease: 'lin' });
          s.at('end1', 0.3);
          t.to(2, 1.2);
          s.wait(1.6);
          t.to(7, 2.4);
          const w = [g.label('一个 $x$', [5.3, 4.4], { size: 50, c: 'green' }), g.label('$\\to$', [7.15, 4.4], { size: 50 }), g.label('一个 $y$', [9, 4.4], { size: 50, c: 'pink' })];
          s.at('end1', 1.4).group(w).show(0.4, { gap: 0.6 });
        },
      },
    ],
  };
};
