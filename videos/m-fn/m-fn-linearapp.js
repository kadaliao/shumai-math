// 一次函数与方程、不等式
// 核心画面：两种收费是两条直线，竖线从左往右扫，缺口每次少 10 元，合上以后换人在下面；谁在下面谁便宜
export default ({ range, lerp }) => {
  const A = 'blue'; // 甲馆：10x + 100
  const B = 'pink'; // 乙馆：20x
  const fa = (x) => 10 * x + 100;
  const fb = (x) => 20 * x;
  const nums = (g, xs, ys, o = {}) => g.custom((ctx, { P, c, p }) => {
    const t = (v) => String(v).replace('-', '−');
    ctx.fillStyle = c('dim', p);
    ctx.font = '27px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(t(v), P([v, 0])[0], P([v, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(t(v), P([0, v])[0] - 10, P([0, v])[1]);
  }, o);
  // 次数—花费坐标系
  const bill = (s, box) => {
    const g = s.plane({ x: [0, 16.8], y: [0, 345], box, ticks: false, xstep: 2, ystep: 100 });
    const extra = [nums(g, [2, 4, 6, 8, 10, 12, 14, 16], [100, 200, 300]), g.label('次', [16.8, 0], { dir: 'up', size: 30, c: 'dim', gap: 8 }), g.label('元', [0, 345], { dir: 'right', size: 30, c: 'dim', gap: 14 })];
    g.all = s.group(g.axes, extra);
    return g;
  };
  const hall = (s, x, y, name, col, lines) => {
    const p = s.panel(x, y, 480, 190, { c: col });
    const t = s.label(name, [x + 100, y + 95], { size: 54, c: col, weight: 700 });
    const ls = lines.map((l, i) => s.label(l, [x + 325, y + (lines.length > 1 ? 62 + i * 66 : 95)], { size: 40 }));
    return s.group(p, t, ls);
  };

  // 直线在横轴上方的那一段：一束束往横轴上投，横轴上亮起来的就是解集
  const above = (g, f, o = {}) => g.custom((ctx, { P, c, p }) => {
    const [x0, x1] = g.x;
    ctx.beginPath();
    ctx.rect(g.box[0], g.box[1], g.box[2], g.box[3]);
    ctx.clip();
    ctx.strokeStyle = c('green', 0.55);
    ctx.lineWidth = 3;
    for (let x = x0 + 0.25; x < x1; x += 0.25) {
      const y = f(x);
      if (y < 0.03) continue;
      const [X, Y] = P([x, Math.min(y, g.y[1])]);
      const Z = P([x, 0])[1];
      ctx.beginPath();
      ctx.moveTo(X, Y);
      ctx.lineTo(X, lerp(Y, Z, p));
      ctx.stroke();
    }
    if (p < 0.99) return;
    const N = 200;
    const on = range(N + 1).map((i) => lerp(x0, x1, i / N)).filter((x) => f(x) > 0.01);
    if (!on.length) return;
    ctx.strokeStyle = c('green');
    ctx.lineWidth = 13;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(...P([on[0], 0]));
    ctx.lineTo(...P([on[on.length - 1], 0]));
    ctx.stroke();
  }, o);

  return {
    scenes: [
      {
        title: '两家球馆',
        say: '两家羽毛球馆。[jia]甲馆先收 100 元会员费，以后每次 10 元；[yi]乙馆不收会员费，每次 20 元。[run]去一次，钱就往上加一截。[lead]刚开始，甲馆贵出一大截。[q]可它每次都便宜 10 元，打多少次才能追平？',
        draw(s) {
          const a = hall(s, 110, 40, '甲馆', A, ['会员费 100 元', '每次 10 元']);
          const b = hall(s, 690, 40, '乙馆', B, ['每次 20 元']);
          s.at(0.1);
          s.icon('🏸', [640, 400], { size: 130 }).pop(0.6);
          s.objs[s.objs.length - 1].hide(0.4, { delay: s.marks.run - 0.5 });
          s.at('jia', -0.4);
          a.show(0.4);
          s.at('yi', -0.2);
          b.show(0.4);
          // 两条钱带子：1 元 = 4.4 像素，去一次接上一截
          const n = s.num(0);
          const K = 4.4;
          const strip = (y, col, fee, per) => s.custom((ctx, { c }) => {
            const put = (x, w, fill, al = 1) => {
              if (w < 1) return;
              ctx.fillStyle = c(col, fill * al);
              ctx.strokeStyle = c(col, al);
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.roundRect(150 + x * K, y, w * K - 3, 76, 5);
              ctx.fill();
              ctx.stroke();
            };
            if (fee) put(0, fee, 0.6);
            for (let i = 0; i < Math.ceil(n.v - 1e-6); i++) put(fee + i * per, per * Math.min(1, n.v - i), 0.3);
          });
          const sa = strip(330, A, 100, 10);
          const sb = strip(470, B, 0, 20);
          s.at('run', -0.3);
          s.group(sa, sb).show(0.4);
          const la = s.label('甲', [105, 368], { size: 44, c: A });
          const lb = s.label('乙', [105, 508], { size: 44, c: B });
          s.group(la, lb).show(0.4);
          const ta = s.label(() => `${fa(Math.round(n.v))} 元`, () => [150 + fa(n.v) * K, 368], { dir: 'right', size: 44, c: A, gap: 18 });
          const tb = s.label(() => `${fb(Math.round(n.v))} 元`, () => [150 + fb(n.v) * K, 508], { dir: 'right', size: 44, c: B, gap: 18 });
          s.group(ta, tb).show(0.4);
          const cnt = s.label(() => `去了 **${Math.round(n.v)}** 次`, [1060, 595], { size: 44, c: 'gold' });
          cnt.show(0.4);
          s.at('run', 0.3);
          range(3).forEach((i) => n.to(i + 1, 0.45, { delay: i * 0.75 }));
          s.at('lead', 0.2);
          const gap = s.line(() => [150 + fb(n.v) * K, 440], () => [150 + fa(n.v) * K, 440], { c: 'gold', w: 7 });
          gap.draw(0.7);
          s.at('q', 0.6);
          n.to(4, 0.45);
          n.to(5, 0.45, { delay: 0.9 });
          s.wait(2.2);
          gap.pulse(0.8, { by: 2 });
          s.label('?', [1090, 440], { size: 90, c: 'gold', weight: 700 }).pop(0.5);
        },
        ask: { q: '去多少次，两家花的钱一样多？', options: ['5 次', '10 次', '20 次', '永远追不平'], answer: 1, why: '一开始差 100 元，每去一次追回 10 元，追 10 次。下面把它画出来看。' },
      },
      {
        title: '竖线扫过去',
        say: '横轴放次数，竖轴放花的钱，[two]两家各是一条直线。[sweep]让竖线从左往右扫，盯住两条线中间的缺口：[gap]100，90，80，每去一次，少 10 元。[meet]去 10 次，缺口合上，都是 200 元。[after]再往后，下面那条就换成甲馆了。',
        draw(s) {
          const n = s.num(0, { min: 0, max: 16, step: 1, label: '去了几次', fmt: (v) => `${Math.round(v)} 次` });
          const BY = 590;
          const box = [470, 45, 750, 545];
          const g = bill(s, box);
          const K = box[3] / 345;
          s.at(0);
          g.all.show(0.4);
          const la = g.curve(fa, [0, 16.3], { c: A, w: 7 });
          const lb = g.curve(fb, [0, 16.3], { c: B, w: 7 });
          s.at('two', -0.3);
          s.group(la, lb).draw(0.9, { gap: 0.4 });
          s.at(0.4).group(s.label('甲馆', [125, 617], { size: 38, c: A }), s.label('乙馆', [290, 617], { size: 38, c: B })).show(0.4);
          // 左边：两摞钱，高度和图上对齐
          const pile = (x, col, fee, per) => s.custom((ctx, { c }) => {
            const put = (y, h, fill) => {
              if (h < 0.5) return;
              ctx.fillStyle = c(col, fill);
              ctx.strokeStyle = c(col);
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.rect(x - 55, BY - (y + h) * K, 110, h * K);
              ctx.fill();
              ctx.stroke();
            };
            if (fee) put(0, fee, 0.6);
            for (let i = 0; i < Math.ceil(n.v - 1e-6); i++) put(fee + i * per, per * Math.min(1, n.v - i), 0.28);
          });
          const pa = pile(125, A, 100, 10);
          const pb = pile(290, B, 0, 20);
          const ground = s.line([50, BY], [365, BY], { c: 'dim', w: 4 });
          const ha = s.line(() => [180, BY - fa(n.v) * K], () => g.P([n.v, fa(n.v)]), { c: A, w: 3, dash: true });
          const hb = s.line(() => [345, BY - fb(n.v) * K], () => g.P([n.v, fb(n.v)]), { c: B, w: 3, dash: true });
          const ta = s.label(() => `${fa(Math.round(n.v))}`, () => [125, BY - fa(n.v) * K], { dir: 'up', size: 44, c: A, gap: 6 });
          const tb = s.label(() => `${fb(Math.round(n.v))}`, () => [290, BY - fb(n.v) * K], { dir: 'up', size: 44, c: B, gap: 6 });
          s.at(0.4).group(ground, pa, pb, ta, tb).show(0.4);
          s.at('sweep', -0.3);
          const scan = g.line(() => [n.v, 0], () => [n.v, 340], { c: 'ink', w: 3 });
          const gap = g.line(() => [n.v, fa(n.v)], () => [n.v, fb(n.v)], { c: 'gold', w: 11 });
          s.group(scan, gap, ha, hb).show(0.4);
          const say = g.label(() => {
            const d = 100 - 10 * Math.round(n.v);
            return d > 0 ? `差 **${d}** 元` : d < 0 ? `甲馆便宜 **${-d}** 元` : '一样多';
          }, [4.7, 298], { size: 50, c: 'gold', bg: true });
          say.show(0.4);
          s.at('gap');
          n.to(1, 0.45, { delay: 0.5 });
          n.to(2, 0.45, { delay: 1.2 });
          s.at('gap', 1.9);
          n.to(8, s.span('gap', 'meet') - 2.1, { ease: 'lin' });
          s.at('meet', -0.1);
          n.to(10, 0.8, { ease: 'out' });
          const x = g.dot([10, 200], { c: 'gold', r: 17 });
          x.pop(0.5, { delay: 0.8 });
          s.at('after');
          n.to(16, 2.6, { ease: 'lin' });
          s.wait(2.4);
          la.pulse(0.9, { by: 1.9 });
        },
      },
      {
        title: '一张图，三个问题',
        say: ['这张图能回答三种问题。[eq]什么时候一样贵？这是方程，看交点：x 等于 10。[ineq]什么时候甲馆便宜？这是不等式，找蓝线在下面的那一段，[drop]一束一束投到横轴上：x 大于 10。', '[trap]要到横轴上读，因为问的是次数，不是钱数 200。[sys]要是把交点的两个数一起写下来，就是方程组的解。'],
        draw(s) {
          const g = bill(s, [100, 45, 690, 545]);
          s.at(0);
          g.all.show(0.3);
          const la = g.curve(fa, [0, 16.3], { c: A, w: 6 });
          const lb = g.curve(fb, [0, 16.3], { c: B, w: 6 });
          s.group(la, lb).show(0.3);
          const X = 1030;
          s.at('eq');
          const v = g.line([10, 200], [10, 0], { c: 'gold', w: 5, dash: true });
          const d = g.dot([10, 200], { c: 'gold', r: 16 });
          const e1 = s.tex('\\blue{10x+100}=\\pink{20x}', [X, 90], { size: 52 });
          e1.show(0.4);
          s.at('eq', 1.2);
          d.pop(0.5);
          v.draw(0.7, { delay: 0.4 });
          const e2 = s.tex('x=10', [X, 160], { size: 56, c: 'gold' });
          e2.show(0.4, { delay: 1 });
          s.at('ineq');
          s.group(e1, e2).dim(0.4);
          s.group(lb).dim(0.35);
          const i1 = s.tex('\\blue{10x+100}<\\pink{20x}', [X, 280], { size: 52 });
          i1.show(0.4);
          s.at('ineq', 1.8);
          const low = g.line([10, 200], [16.3, 263], { c: A, w: 13 });
          low.draw(0.9);
          s.at('drop');
          const beams = g.custom((ctx, { P, c, p }) => {
            ctx.strokeStyle = c('green', 0.6);
            ctx.lineWidth = 3;
            for (let x = 10.4; x < 16.3; x += 0.42) {
              const [px, y] = P([x, fa(x)]);
              ctx.beginPath();
              ctx.moveTo(px, y);
              ctx.lineTo(px, lerp(y, P([x, 0])[1], p));
              ctx.stroke();
            }
          });
          beams.draw(1);
          const axis = g.line([10, 0], [16.4, 0], { c: 'green', w: 13 });
          axis.draw(0.8, { delay: 0.8 });
          g.dot([10, 0], { c: 'green', r: 11, hollow: true }).show(0.3, { delay: 0.9 });
          const i2 = s.tex('x>10', [X, 350], { size: 56, c: 'green' });
          i2.show(0.4, { delay: 1.2 });
          s.at('trap', 0.2);
          axis.pulse(1, { by: 1.6 });
          i2.pulse(1, { by: 1.2 });
          const h = g.line([10, 200], [0, 200], { c: 'red', w: 5, dash: true });
          h.draw(0.7, { delay: 1.8 });
          const no = g.label('✕', [0.9, 200], { size: 54, c: 'red', weight: 700 });
          no.pop(0.4, { delay: 2.4 });
          s.at('sys', -0.2);
          s.group(h, no).hide(0.3);
          s.group(i1, i2).dim(0.4);
          beams.dim(0.3);
          s.at('sys');
          lb.undim(0.4);
          d.pulse(0.9, { by: 1.7 });
          s.tex('\\begin{cases}\\blue{y=10x+100}\\\\\\pink{y=20x}\\end{cases}', [X, 475], { size: 46 }).show(0.4);
          s.tex('\\gold{x=10,\\ y=200}', [X, 590], { size: 48 }).show(0.4, { delay: 1.2 });
          g.label('$(10,200)$', [10, 200], { dir: 'ul', size: 44, c: 'gold', gap: 14 }).show(0.4, { delay: 1.2 });
        },
      },
      {
        title: '跟 0 比大小',
        say: '只有一条线也能比，[vs]对手就是横轴，它的高度是 0。[up]{$2x-4>0$|2x 减 4 大于 0}，就找线在横轴上面的那段，[drop]投下来，x 大于 2。[flip]换一条往下斜的：{$-x+3>0$|负 x 加 3 大于 0}，该取哪一边？',
        draw(s) {
          const g = s.plane({ x: [-3, 7], y: [-5, 5], box: [70, 24, 600, 600], equal: true, ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          nums(g, [-2, -1, 1, 2, 3, 4, 5, 6], [-4, -2, 2, 4]).show(0.4);
          const f = (x) => 2 * x - 4;
          const ln = g.curve(f, [-3, 7], { c: A, w: 7 });
          s.at(0.4);
          ln.draw(0.9);
          s.at('vs');
          const ax = g.line([-3, 0], [7, 0], { c: 'ink', w: 8 });
          ax.draw(0.8);
          const zero = g.label('$y=0$', [-2, 0], { dir: 'up', size: 44, gap: 12 });
          zero.show(0.4, { delay: 0.5 });
          s.at('up');
          ax.dim(0.3);
          const X = 970;
          const t1 = s.tex('\\blue{2x-4}>0', [X, 170], { size: 72 });
          t1.show(0.4);
          const hot = g.line([2, 0], [4.5, 5], { c: 'green', w: 12 });
          hot.draw(0.8, { delay: 1.2 });
          s.at('drop');
          const ab = above(g, f);
          ab.draw(0.9);
          const d = g.dot([2, 0], { c: 'green', r: 12, hollow: true });
          d.show(0.3, { delay: 0.8 });
          const t2 = s.tex('x>2', [X, 280], { size: 72, c: 'green' });
          t2.show(0.4, { delay: 0.9 });
          s.at('flip', -0.1);
          s.group(ln, hot, ab, d, t1, t2, zero).hide(0.4);
          s.at('flip', 0.3);
          const l2 = g.curve((x) => 3 - x, [-3, 7], { c: A, w: 7 });
          l2.draw(0.9);
          s.tex('\\blue{-x+3}>0', [X, 170], { size: 72 }).show(0.4, { delay: 0.6 });
          s.at('flip', 1.5);
          g.dot([3, 0], { c: 'green', r: 13, hollow: true }).pop(0.4);
          s.at('flip', 2.4);
          s.group(g.label('左边？', [0.8, -1.2], { size: 48, c: 'green' }), g.label('右边？', [5.2, 1.2], { size: 48, c: 'green' })).pop(0.5, { gap: 0.5 });
          s.tex('x>3\\ ?\\quad x<3\\ ?', [X, 300], { size: 60, c: 'green' }).show(0.4, { delay: 1.2 });
        },
        ask: { q: '$-x+3>0$，该取 $3$ 的哪一边？', options: ['右边，$x>3$：大于就取右边', '左边，$x<3$'], answer: 1, why: '这条线往下斜，在横轴上面的那段在左边。拿 0 试一下：$-0+3=3$，确实大于 0。' },
      },
      {
        title: '看图，别背口诀',
        say: '上面的那一段，跑到左边去了：x 小于 3。[tilt]让这条线绕着交点转一转：[mid]转到躺平，跟横轴重合，没有一点在上面；[r]再往上翘，亮的又换到了右边。[rule]所以别背口诀，先看线往哪边斜。',
        draw(s) {
          const k = s.num(-1, { min: -2, max: 2, step: 0.1, label: '斜度 $k$', fmt: (v) => String(+v.toFixed(1) || 0).replace('-', '−') });
          const g = s.plane({ x: [-3, 7], y: [-5, 5], box: [70, 24, 600, 600], equal: true, ticks: false, xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.3);
          nums(g, [-2, -1, 1, 2, 3, 4, 5, 6], [-4, -2, 2, 4]).show(0.3);
          const kk = () => +k.v.toFixed(1) || 0;
          const f = (x) => k.v * (x - 3);
          const ab = above(g, (x) => (Math.abs(k.v) < 0.04 ? 0 : f(x)));
          const ln = g.curve(f, [-3, 7], { c: A, w: 7 });
          ln.show(0.3);
          s.at(0.4);
          ab.draw(1);
          g.dot([3, 0], { c: 'green', r: 13, hollow: true }).show(0.3);
          const X = 970;
          const co = (v) => (v === 1 ? '' : v === -1 ? '-' : String(v));
          s.tex(() => {
            const K = kk();
            if (!K) return '\\blue{0}>0';
            const c0 = +(-3 * K).toFixed(1);
            return `\\blue{${co(K)}x${c0 > 0 ? '+' : ''}${c0}}>0`;
          }, [X, 170], { size: 72 }).show(0.3);
          const ans = s.label(() => (kk() < 0 ? '$x<3$' : kk() > 0 ? '$x>3$' : '无解'), [X, 300], { size: 80, c: 'green' });
          ans.show(0.4, { delay: 1 });
          const way = s.label(() => (kk() < 0 ? '线往下斜，亮在左边' : kk() > 0 ? '线往上斜，亮在右边' : '跟横轴重合'), [X, 430], { size: 42, c: A });
          s.at('tilt', -0.2);
          way.show(0.4);
          s.at('tilt');
          k.to(-2, 0.9);
          s.at('tilt', 1);
          k.to(0, s.span('tilt', 'mid') - 0.5);
          s.at('r', -0.2);
          k.to(1.5, 1.8);
          ans.pulse(0.8, { by: 1.2, delay: 1.7 });
          s.at('rule', -0.1);
          k.to(-1.5, 2);
          s.wait(2.3);
          k.to(1, 1.6);
        },
      },
      {
        title: '到底选哪家',
        say: '回到球馆。又来了一家丙馆：[bing]先收 40 元会员费，以后每次 20 元。[par]它跟乙馆一样斜，两条线平行，永远没有交点，永远比乙馆贵。[env]想省钱，就沿着最下面的线走：[l]不到 10 次，选乙馆；[r]超过 10 次，办张卡，选甲馆；正好 10 次，都一样。',
        draw(s) {
          const g = bill(s, [100, 45, 1090, 545]);
          s.at(0);
          g.all.show(0.3);
          const la = g.curve(fa, [0, 16.3], { c: A, w: 6 });
          const lb = g.curve(fb, [0, 16.3], { c: B, w: 6 });
          s.at(0.2).group(la, lb).draw(0.8, { gap: 0.2 });
          const na = g.label('甲馆', [15.6, fa(15.6)], { dir: 'dr', size: 42, c: A, gap: 12 });
          const nb = g.label('乙馆', [4.5, fb(4.5)], { dir: 'dr', size: 42, c: B, gap: 12 });
          s.at(0.8).group(na, nb).show(0.4);
          s.at('bing', 0.2);
          const lc = g.curve((x) => 20 * x + 40, [0, 15], { c: 'violet', w: 6 });
          lc.draw(1);
          const nc = g.label('丙馆', [11, 260], { dir: 'ul', size: 42, c: 'violet', gap: 14 });
          nc.show(0.4, { delay: 0.8 });
          s.at('par', 0.2);
          const ties = [1.5, 4.5, 7.5, 13].map((x) => g.line([x, fb(x)], [x, fb(x) + 40], { c: 'gold', w: 6 }));
          s.group(ties).draw(0.3, { gap: 0.25 });
          const f40 = g.label('总差 $40$ 元', [6.1, 215], { size: 42, c: 'gold' });
          f40.show(0.4, { delay: 1.3 });
          s.at('env');
          s.group(ties, f40, lc, nc).hide(0.4);
          s.group(la, lb).dim(0.35);
          const e1 = g.line([0, 0], [10, 200], { c: B, w: 14 });
          const e2 = g.line([10, 200], [16.3, 263], { c: A, w: 14 });
          e1.draw(0.9, { ease: 'in' });
          e2.draw(0.8, { delay: 0.9, ease: 'out' });
          const v = g.line([10, 0], [10, 330], { c: 'gold', w: 4, dash: true });
          const d = g.dot([10, 200], { c: 'gold', r: 17 });
          s.at('env', 1.8).group(d, v).show(0.4);
          s.at('l');
          e1.signal(1, { c: 'ink' });
          g.label('不到 $10$ 次\n**乙馆**', [6.6, 285], { size: 46, c: B }).show(0.4);
          s.at('r');
          e2.signal(1, { c: 'ink' });
          g.label('超过 $10$ 次\n**甲馆**', [13.4, 70], { size: 46, c: A }).show(0.4);
          s.at('r', 3.2);
          d.pulse(0.9, { by: 1.8 });
        },
      },
    ],
  };
};
