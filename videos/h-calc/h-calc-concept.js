// 导数的概念与几何意义
// 核心画面：割线的一端沿曲线滑过来，割线转成切线；把曲线对着一点不停放大，它就变直了
export default ({ range, clamp }) => {
  const CURVE = 'blue';
  const SEC = 'gold'; // 割线、平均变化率
  const TAN = 'green'; // 切线、导数
  const DX = 'violet';
  const DY = 'pink';
  const f2 = (v) => v.toFixed(2).replace('-', '−');
  const fx = (v) => String(+v.toFixed(2));

  /** 侧面看的小汽车，at 是两轮之间贴地的一点 */
  const car = (s, at, c, k = 1) => s.custom((ctx, { c: col }) => {
    const [x, y] = at();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.lineJoin = 'round';
    ctx.fillStyle = 'rgb(16,20,44)';
    ctx.strokeStyle = col(c);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-105, -22);
    ctx.lineTo(-105, -52);
    ctx.quadraticCurveTo(-104, -62, -92, -64);
    ctx.lineTo(-62, -67);
    ctx.lineTo(-38, -100);
    ctx.lineTo(28, -100);
    ctx.lineTo(60, -66);
    ctx.lineTo(96, -58);
    ctx.quadraticCurveTo(108, -54, 108, -40);
    ctx.lineTo(108, -22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col(c, 0.35);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-44, -68);
    ctx.lineTo(-28, -90);
    ctx.lineTo(-6, -90);
    ctx.lineTo(-6, -68);
    ctx.closePath();
    ctx.moveTo(6, -68);
    ctx.lineTo(6, -90);
    ctx.lineTo(24, -90);
    ctx.lineTo(44, -68);
    ctx.closePath();
    ctx.stroke();
    for (const wx of [-60, 62]) {
      ctx.beginPath();
      ctx.arc(wx, -20, 20, 0, 7);
      ctx.fillStyle = 'rgb(16,20,44)';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(wx, -20, 6, 0, 7);
      ctx.fillStyle = col(c);
      ctx.fill();
    }
  }, { c });

  /** 往后退的路面和路灯，go 是车走过的像素 */
  const road = (s, y, go) => s.custom((ctx, { c }) => {
    ctx.strokeStyle = c('dim', 0.9);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
    ctx.fillStyle = c('dim', 0.6);
    for (let i = -1; i < 9; i++) ctx.fillRect(i * 180 - (go() % 180), y + 34, 90, 7);
    ctx.strokeStyle = c('faint', 0.9);
    ctx.lineWidth = 5;
    for (let i = -1; i < 5; i++) {
      const x = i * 420 + 300 - ((go() * 0.8) % 420);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - 230);
      ctx.lineTo(x + 46, y - 230);
      ctx.stroke();
    }
  });

  /** 相片：框外面全部压暗，只留框里的车 */
  const photo = (s, x, y, w, h) => s.group(
    s.custom((ctx, { c }) => {
      ctx.beginPath();
      ctx.rect(0, 0, 1280, 720);
      ctx.rect(x, y, w, h);
      ctx.fillStyle = c('bg', 0.95);
      ctx.fill('evenodd');
    }),
    s.rect(x, y, w, h, { c: 'ink', w: 10, glow: 0.4 }),
  );

  return {
    scenes: [
      {
        title: '测速照片',
        say: '这辆车一小时跑了 60 千米，[avg]平均速度就是 60。可是路边的测速仪[shot]咔嚓一拍，写的是 96。[still]看这张照片：车一动不动，走了 0 米，用了 0 秒。[zero]0 除以 0，没法算。那 96 是从哪来的？',
        draw(s) {
          const go = s.num(0);
          const km = s.num(0);
          s.at(0);
          road(s, 470, () => go.v).show(0.3);
          const me = car(s, () => [560, 470], 'gold', 1.5);
          me.show(0.3);
          // 路边的测速仪，从右边迎面过来
          const beam = s.num(0);
          s.custom((ctx, { t: now, c }) => {
            const x = 1060 + (s.marks.shot - now) * 416;
            if (x > 1400) return;
            ctx.lineCap = 'round';
            ctx.strokeStyle = c('ink');
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.moveTo(x, 335);
            ctx.lineTo(x - 26, 470);
            ctx.moveTo(x, 335);
            ctx.lineTo(x + 26, 470);
            ctx.stroke();
            ctx.fillStyle = 'rgb(16,20,44)';
            ctx.beginPath();
            ctx.roundRect(x - 44, 270, 88, 66, 10);
            ctx.fill();
            ctx.lineWidth = 5;
            ctx.stroke();
            ctx.fillStyle = c('red');
            ctx.beginPath();
            ctx.arc(x - 22, 303, 12, 0, 7);
            ctx.fill();
            if (beam.v > 0.01) {
              ctx.strokeStyle = c('red', beam.v);
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(x - 34, 305);
              ctx.lineTo(724, 385);
              ctx.stroke();
            }
          }).show(0.3);
          s.at('shot', -0.7);
          beam.to(1, 0.2, { delay: 0.25 });
          const pic = photo(s, 340, 215, 450, 325);
          s.at(0);
          const T = s.marks.shot;
          go.to(T * 520, T, { ease: 'lin' });
          km.to(60, Math.max(1.5, s.marks.avg - 0.2), { ease: 'lin' });
          s.at(0.2);
          const r1 = s.label(() => `${Math.round(km.v)} 千米`, [250, 70], { size: 50 });
          const r2 = s.label(() => `${Math.round(km.v)} 分钟`, [250, 140], { size: 50, c: 'dim' });
          s.group(r1, r2).show(0.4);
          s.at('avg', 0.2);
          const av = s.label('平均 **60** 千米/时', [640, 105], { size: 50, c: 'blue' });
          av.show();
          // 闪光，画面定住
          s.at('shot');
          const flash = s.custom((ctx, { c }) => {
            ctx.fillStyle = c('ink', 0.9);
            ctx.fillRect(0, 0, 1280, 720);
          });
          flash.show(0.06).hide(0.5, { delay: 0.1 });
          pic.show(0.1, { delay: 0.1 });
          const sp = s.label('**96** 千米/时', [1035, 300], { size: 66, c: 'red' });
          sp.pop(0.5, { delay: 0.5 });
          s.at('still');
          s.group(r1, r2, av).dim(0.25);
          me.pulse(0.6);
          const z1 = s.label('走了 0 米', [1035, 410], { size: 46 });
          const z2 = s.label('用了 0 秒', [1035, 480], { size: 46 });
          z1.show(0.4, { delay: Math.max(0.4, s.span('still', 'zero') * 0.55) });
          z2.show(0.4, { delay: Math.max(0.9, s.span('still', 'zero') * 0.78) });
          s.at('zero', 0.1);
          s.group(z1, z2).hide(0.3);
          const q = s.tex('\\frac{0}{0}=\\;?', [1035, 455], { size: 90, c: 'red' });
          q.pop(0.5, { delay: 0.3 });
          s.at('zero', 2.2);
          sp.pulse(0.9, { by: 1.15 });
        },
        ask: { q: '激光测速仪量的到底是什么？', options: ['按下快门的那一瞬间，车走了多远', '极短的一小段时间里，车走了多远', '从出发到现在，车一共走了多远'], answer: 1, why: '一瞬间里车没有动，什么也量不出来。它在零点几秒里连量好几次距离，算的是极短一段时间里的平均速度。' },
      },
      {
        title: '时间越缩越短',
        say: '换辆玩具车：[car]t 秒跑{$t^2$|t 的平方}米。1 秒到 1 米，[two]2 秒到 4 米。[a]这 1 秒里跑了 3 米，平均速度是 3。[b]只看半秒，是 2.5；[c]只看 0.1 秒，是 2.1；[d]0.01 秒，2.01。[lim]时间越短，平均速度越贴着 2，2 就是第 1 秒那一刻的速度。',
        draw(s) {
          const t = s.num(0);
          const road1 = s.numline({ x: [0, 4.6], at: [90, 200, 1080], step: 1, size: 30, fmt: (v) => `${v} 米` });
          s.at(0);
          road1.draw(0.7);
          const X = (v) => 90 + (v * 1080) / 4.6;
          const ghost = car(s, () => [X(1), 196], 'dim', 0.62);
          const me = car(s, () => [X(t.v * t.v), 196], 'gold', 0.62);
          me.show(0.4);
          s.at('car', -0.2);
          const clock = s.label(() => `$t=${t.v.toFixed(2)}$ 秒`, [1080, 60], { size: 44 });
          clock.show(0.4);
          s.tex('s=t^2', [200, 60], { size: 56, c: CURVE }).show(0.4);
          s.at('car', 1);
          t.to(1, 1.6, { ease: 'lin' });
          s.at('two', -0.9);
          ghost.show(0.4, { o: 0.6 });
          s.at('two', -0.5);
          t.to(2, 1.3, { ease: 'lin' });
          // 下面：每一段的平均速度画成一根柱子，越来越贴着 2
          const base = 580;
          const U = 88;
          s.at('a');
          s.line([150, base], [1130, base], { c: 'dim', w: 3 }).draw(0.5);
          const cols = [[1, '1 秒', 3, 'a'], [0.5, '0.5 秒', 2.5, 'b'], [0.1, '0.1 秒', 2.1, 'c'], [0.01, '0.01 秒', 2.01, 'd']];
          const seg = s.line(() => [X(1), 262], () => [X(t.v * t.v), 262], { c: DY, w: 9 });
          seg.show(0.3);
          cols.forEach(([h, name, v, m], i) => {
            const x = 250 + i * 235;
            s.at(m, i ? -0.3 : 0);
            if (i) t.to(1 + h, 0.6);
            const g = s.num(0);
            s.at(m, i ? 0.3 : 0.4);
            const bar = s.rect(x - 60, () => base - g.v * U, 120, () => g.v * U, { c: SEC, fill: 0.4, w: 3, glow: 0 });
            bar.show(0.1);
            g.to(v, 0.7);
            s.label(`$${v}$`, [x, base - v * U], { dir: 'up', size: 46, c: SEC, gap: 6 }).show(0.4, { delay: 0.5 });
            s.label(name, [x, base], { dir: 'down', size: 32, c: 'dim', gap: 8 }).show(0.4);
          });
          s.at('lim');
          const two = s.line([150, base - 2 * U], [1130, base - 2 * U], { c: TAN, w: 5 });
          two.draw(1);
          s.label('$2$', [1140, base - 2 * U], { dir: 'right', size: 56, c: TAN }).pop(0.5, { delay: 0.8 });
          s.at('lim', 2.4);
          two.signal(1.2, { c: 'ink' });
          two.pulse(1.2, { by: 1.9, delay: 0.6 });
        },
        ask: { q: '画成图象：曲线上两点连一条直线，斜率就是平均速度。一个点滑向另一个点，直线会怎么样？', options: ['越来越陡，最后竖起来', '转着转着，靠向一条确定的直线', '两点一碰头，直线就没了着落'], answer: 1, why: '平均速度奔着 2 去，直线的斜率也就奔着 2 去。下面亲眼看它转过去。' },
      },
      {
        title: '割线变切线',
        say: '[pq]P 不动，Q 在右边，连起来是一条割线。[slope]升高的比上走过的，就是斜率，现在是 3。[slide]让 Q 沿着曲线滑下来，割线跟着转，[tan]越来越靠近这条直线：切线，斜率是 2。[left]从左边滑过来，也奔着 2 去。[def]这个 2，叫做函数在 1 处的导数，也就是切线的斜率。',
        draw(s) {
          const g = s.plane({ x: [-0.6, 2.5], y: [-1.2, 4.8], box: [50, 20, 700, 610], xstep: 1, ystep: 1 });
          const d = s.num(1, { min: -1, max: 1, step: 0.01, label: '$\\Delta x$', fmt: (v) => f2(v) });
          const f = (x) => x * x;
          const near = () => Math.abs(d.v) < 0.005;
          s.at(0);
          g.draw(0.6);
          g.curve(f, [-0.6, 2.2], { c: CURVE, w: 6 }).draw(1, { delay: 0.2 });
          const Q = () => [1 + d.v, f(1 + d.v)];
          const k = () => 2 + d.v;
          const tan = g.line([-0.6, -2.2], [2.5, 4], { c: TAN, w: 5, clip: true });
          const run = g.line([1, 1], () => [1 + d.v, 1], { c: DX, w: 6 });
          const rise = g.line(() => [1 + d.v, 1], Q, { c: DY, w: 6 });
          const sec = g.path(() => (near() ? [null, null] : [[-0.6, 1 - 1.6 * k()], [2.5, 1 + 1.5 * k()]]), { c: SEC, w: 5, clip: true });
          s.at('pq');
          const p = g.dot([1, 1], { c: 'ink', r: 12 });
          p.pop();
          g.label('$P$', [1, 1], { dir: 'ul', size: 42 }).show();
          const q = g.dot(Q, { c: SEC, r: 12 });
          q.pop(0.5, { delay: 0.7 });
          const ql = g.label(() => (Math.abs(d.v) < 0.24 ? '' : '$Q$'), Q, { dir: 'ul', size: 42, c: SEC });
          ql.show(0.4, { delay: 0.7 });
          sec.draw(0.8, { delay: 1.1 });
          s.at('slope', -0.2);
          s.group(run, rise).draw(0.6, { gap: 0.6 });
          const eq = s.tex(() => (near() ? '\\frac{\\pink{\\Delta y}}{\\violet{\\Delta x}}=\\frac{0}{0}' : `\\frac{\\pink{\\Delta y}}{\\violet{\\Delta x}}=\\gold{${(2 + d.v).toFixed(2)}}`), [1010, 170], { size: 72 });
          eq.show(0.5, { delay: 0.6 });
          const note = s.label(() => (near() ? '不能代入 0，只能靠近' : `$\\violet{\\Delta x=${fx(d.v)}}$`), [1010, 290], { size: 42 });
          note.show(0.5, { delay: 0.6 });
          s.at('slide');
          d.to(0.5, 1);
          d.to(0.1, 1.3, { delay: 1.2 });
          s.at('tan', -0.4);
          d.to(0.01, 1);
          s.at('tan', 0.3);
          tan.draw(1);
          const kt = s.label('切线斜率 $2$', [1010, 420], { size: 56, c: TAN });
          kt.show(0.5, { delay: 0.8 });
          s.at('left', -0.3);
          s.group(q, ql, sec).hide(0.2);
          d.to(-1, 0, { delay: 0.25 });
          s.group(q, ql, sec).show(0.3, { delay: 0.4 });
          d.to(-0.1, 1.7, { delay: 0.8 });
          s.at('def');
          d.to(-0.01, 0.8);
          kt.hide(0.3);
          s.tex("f'(1)=2", [1010, 430], { size: 92, c: TAN }).pop(0.5, { delay: 0.2 });
          s.at('def', 2);
          tan.signal(1.2, { c: 'ink' });
          s.at('def', 3.2);
          d.to(0.8, 1.2);
          d.to(0.3, 1.4, { delay: 1.3 });
        },
      },
      {
        title: '先约掉，再靠近',
        say: '为什么正好是 2？[num]从 1 往右走一小步，升高的比上走过的。[cancel]上下约掉一个{$\\Delta x$|德尔塔 x}，[rest]剩下 2 加{$\\Delta x$|德尔塔 x}，再让它靠近 0，就只剩 2。[bad]一上来就代 0，只会得到 0 比 0。[gen]换成别的点照样算，导数是{$2x$|2 x}，[move]每个点都有自己的斜率。',
        draw(s) {
          const g = s.plane({ x: [-2.3, 2.3], y: [-1.6, 4.6], box: [50, 20, 560, 610], xstep: 1, ystep: 1 });
          const x = s.num(1, { min: -2, max: 2, step: 0.01, label: '切点 $x$', fmt: (v) => f2(v) });
          s.at(0);
          g.show(0.4);
          g.curve((u) => u * u, [-2.15, 2.15], { c: CURVE, w: 6 }).draw(0.8);
          const T = (u) => x.v * x.v + 2 * x.v * (u - x.v);
          g.line(() => [-2.3, T(-2.3)], () => [2.3, T(2.3)], { c: TAN, w: 5, clip: true }).draw(0.8, { delay: 0.4 });
          g.dot(() => [x.v, x.v * x.v], { c: 'ink', r: 12 }).pop(0.4, { delay: 0.6 });
          const h = s.num(0.7);
          const step = s.group(g.line([1, 1], () => [1 + h.v, 1], { c: DX, w: 7 }), g.line(() => [1 + h.v, 1], () => [1 + h.v, (1 + h.v) ** 2], { c: DY, w: 7 }));
          s.at('num');
          step.draw(0.6, { gap: 0.5 });
          const e1 = s.tex('\\dfrac{\\p{a}{(1+\\Delta x)^2-1}}{\\p{d}{\\Delta x}}', [940, 120], { size: 54 });
          e1.show(0.5);
          e1.part('a').color(DY);
          e1.part('d').color(DX);
          s.at('num', 2.2);
          const e2 = s.tex('=\\dfrac{\\p{a}{2\\,\\p{y}{\\Delta x}+(\\Delta x)^2}}{\\p{d}{\\Delta x}}', [930, 285], { size: 54 });
          e2.show(0.5);
          e2.part('d').color(DX);
          s.at('cancel');
          e2.part('a').pulse(0.8, { by: 1.12 });
          e2.part('d').pulse(0.8, { by: 1.4 });
          s.at('rest');
          s.group(e1, e2).dim(0.3);
          const e3 = s.tex('=\\p{two}{2}+\\p{dx}{\\Delta x}', [930, 430], { size: 76 });
          e3.show(0.4);
          e3.part('dx').color(DX);
          s.at('rest', 1.6);
          h.to(0.02, 1.4);
          e3.part('dx').pulse(0.9, { by: 0.4 });
          e3.part('dx').dim(0.15, 0.9);
          e3.part('two').color(TAN);
          e3.part('two').pulse(0.9, { by: 1.5, delay: 0.6 });
          s.at('bad');
          const no = s.tex('\\dfrac{0}{0}\\;?', [930, 560], { size: 54, c: 'red' });
          no.pop(0.5, { delay: 0.5 });
          s.at('gen');
          step.hide(0.3);
          s.group(e1, e2, e3, no).hide(0.4);
          const k = s.tex("(x^2)'=2x", [940, 180], { size: 84, c: TAN });
          k.show(0.5, { delay: 0.4 });
          s.tex(() => `x=${fx(x.v)}`, [940, 340], { size: 56 }).show(0.4, { delay: 0.9 });
          s.label(() => `切线斜率 $${fx(2 * x.v)}$`, [940, 440], { size: 56, c: TAN }).show(0.4, { delay: 0.9 });
          s.at('move', -0.6);
          x.to(-1.6, 2.2);
          x.to(1.8, 2.2, { delay: 2.3 });
        },
      },
      {
        title: '放大到变直',
        say: '切线凭什么能代表曲线？[zoom]拿放大镜对准 P 点，一直放大。曲线[flat]越来越直，最后和切线分不开。[abs]不是每个点都这么听话。绝对值 x 在 0 处有个尖角，[corner]放大多少倍都是尖的：左边斜率负 1，右边正 1，这里就没有导数。',
        draw(s) {
          const m = s.num(0, { min: 0, max: 2, step: 0.01, label: '放大倍数', fmt: (v) => `${Math.round(10 ** v)} 倍` });
          const R = 235;
          const lens = (cx, fn, c, extra) => {
            const g = s.plane({ x: [-1, 1], y: [-1, 1], box: [cx - R, 310 - R, 2 * R, 2 * R], axes: false });
            const cut = (f) => () => range(-1, 1.0001, 0.01).map((u) => {
              const y = f(u);
              return u * u + y * y <= 1 ? [u, y] : null;
            });
            const grid = s.custom((ctx, { c: col }) => {
              // 每放大 10 倍，换一层更细的格子
              ctx.beginPath();
              ctx.arc(cx, 310, R, 0, 7);
              ctx.fillStyle = 'rgba(20,26,58,0.75)';
              ctx.fill();
              ctx.clip();
              const w = 3 / 10 ** m.v;
              for (let j = 0; j < 5; j++) {
                const gap = (10 ** -j / w) * R;
                if (gap < 14 || gap > 3 * R) continue;
                ctx.strokeStyle = col('dim', clamp((gap - 14) / 60) * 0.32);
                ctx.lineWidth = 1.6;
                for (let i = -40; i <= 40; i++) {
                  if (Math.abs(i * gap) > R) continue;
                  ctx.beginPath();
                  ctx.moveTo(cx + i * gap, 310 - R);
                  ctx.lineTo(cx + i * gap, 310 + R);
                  ctx.moveTo(cx - R, 310 + i * gap);
                  ctx.lineTo(cx + R, 310 + i * gap);
                  ctx.stroke();
                }
              }
            });
            const more = extra ? extra(g, cut) : [];
            const cv = g.path(cut(fn), { c, w: 7 });
            const rim = s.circle([cx, 310], R, { c: 'dim', w: 7, glow: 0.5 });
            return { g, grid, cv, rim, more, all: s.group(grid, more, cv, rim) };
          };
          const W = () => 3 / 10 ** m.v;
          const L = lens(290, (u) => 2 * u + W() * u * u, CURVE, (g, cut) => [g.path(cut((u) => 2 * u), { c: TAN, w: 4 })]);
          s.at(0);
          L.all.show(0.5);
          const n1 = s.label('$y=x^2$，在 $P$ 点', [290, 592], { size: 36, c: CURVE });
          n1.show(0.4);
          const dp = L.g.dot([0, 0], { c: 'ink', r: 9 });
          dp.show(0.4);
          const big = s.label(() => `× ${Math.round(10 ** m.v)}`, [640, 300], { size: 60 });
          big.show(0.4);
          // 右边先放整条曲线，圈出镜头看的地方
          const g = s.plane({ x: [-2.2, 3.2], y: [-1.2, 5.4], box: [800, 60, 420, 513], ticks: false, xstep: 1, ystep: 1, equal: true });
          const map = s.group(g.axes, g.curve((x) => x * x, [-2.2, 2.32], { c: CURVE, w: 5 }), g.circle([1, 1], () => Math.max(0.04, W()), { c: 'ink', w: 4, clip: true }), g.label(() => (W() < 0.2 ? '$P$' : ''), [1, 1], { dir: 'right', size: 38, gap: 28 }));
          map.show(0.5);
          s.at('zoom', 0.6);
          m.to(1, 2.2);
          s.at('flat', -0.2);
          m.to(2, 2.2);
          s.at('abs', -0.2);
          m.to(0, 1);
          map.hide(0.4);
          const A = lens(990, (u) => Math.abs(u), 'orange');
          s.at('abs', 0.9);
          A.all.show(0.5);
          s.label('$y=|x|$，在 $0$ 处', [990, 592], { size: 36, c: 'orange' }).show(0.4);
          s.at('corner', 0.2);
          m.to(2, 3);
          s.at('corner', 2);
          A.g.label('$-1$', [-0.62, 0.2], { size: 46, c: 'red', bg: true }).pop(0.4);
          A.g.label('$1$', [0.62, 0.2], { size: 46, c: 'red', bg: true }).pop(0.4, { delay: 1.1 });
          s.at('end', -1.6);
          m.to(0.6, 0.8);
          m.to(2, 1.4, { delay: 0.8 });
        },
        ask: { q: '一条切线，除了切点，还会和曲线在别处相交吗？', options: ['不会，切线只碰曲线一次', '会，切线只管切点附近'], answer: 1, why: '“只碰一次”是圆的切线留下的印象。放大镜里只看得见切点附近，远处撞不撞上，它管不着。' },
      },
      {
        title: '两个误会',
        say: '{$x^3$|x 的三次方}在 1 处的切线，[hit]往左走，又撞上了曲线，它照样是切线。[vert]反过来，这条竖线和抛物线只碰一次，[no]却不是切线。[back]回到那张照片：时间越缩越短，平均速度奔着谁去，[last]谁就是那一刻的速度。这就是求导数。',
        draw(s) {
          const g = s.plane({ x: [-2.6, 2.2], y: [-10, 6], box: [40, 20, 580, 600], xstep: 1, ystep: 2, size: 26 });
          const h = s.plane({ x: [-2.2, 2.2], y: [-1.4, 4.8], box: [700, 20, 540, 600], xstep: 1, ystep: 1, size: 26 });
          s.at(0);
          g.show(0.4);
          const cv = g.curve((x) => x ** 3, [-2.15, 1.82], { c: CURVE, w: 6 });
          cv.draw(0.8);
          const tg = g.line([1.9, 3.7], [-2.6, -9.8], { c: TAN, w: 5 });
          const p = g.dot([1, 1], { c: 'ink', r: 11 });
          p.pop(0.4, { delay: 0.7 });
          s.at(1.4);
          tg.draw(Math.max(1.2, s.marks.hit - 1.2));
          s.at('hit', 0.5);
          const h1 = g.dot([-2, -8], { c: 'red', r: 13 });
          h1.pop();
          h1.pulse(0.9, { by: 1.8, delay: 0.6 });
          g.label('$(-2,-8)$', [-2, -8], { dir: 'right', size: 36, c: 'red', gap: 28 }).show(0.4, { delay: 0.3 });
          s.at('vert', -0.2);
          h.show(0.4);
          h.curve((x) => x * x, [-2.15, 2.15], { c: CURVE, w: 6 }).draw(0.7);
          const v = h.line([1, -1.4], [1, 4.8], { c: 'orange', w: 5 });
          v.draw(0.8, { delay: 0.8 });
          h.dot([1, 1], { c: 'ink', r: 11 }).pop(0.4, { delay: 1.4 });
          s.at('no', 0.1);
          h.label('不是切线', [0.9, 4.1], { dir: 'left', size: 38, c: 'red' }).pop(0.4);
          h.line([-0.1, -1.2], [2.2, 3.4], { c: TAN, w: 4, dash: true }).draw(0.6, { delay: 0.4 });
          // 回到照片
          s.at('back', -0.3);
          s.group([...s.objs]).hide(0.4);
          const go = s.num(0);
          const w = s.num(1);
          road(s, 440, () => go.v).show(0.5, { delay: 0.3 });
          car(s, () => [390, 440], 'gold', 1.35).show(0.5, { delay: 0.3 });
          photo(s, 180, 200, 430, 300).show(0.4, { delay: 0.3 });
          s.at('back', 0.8);
          const v1 = s.label(() => `$\\Delta t=${w.v.toFixed(2)}$`, [930, 200], { size: 46 });
          v1.show(0.4);
          go.to(1500, 1.4, { ease: 'out' });
          w.to(0.01, Math.max(2, s.span('back', 'last') - 1));
          const eq = s.tex('\\frac{\\Delta s}{\\Delta t}\\;\\to\\;\\p{r}{96}', [930, 330], { size: 78 });
          eq.show(0.5, { delay: 0.6 });
          eq.part('r').color('red');
          s.at('last');
          eq.part('r').pulse(0.9, { by: 1.4 });
          s.tex("v=s'(t)", [930, 480], { size: 84, c: TAN }).pop(0.5, { delay: 0.6 });
        },
      },
    ],
  };
};
