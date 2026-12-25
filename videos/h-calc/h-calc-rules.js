// 导数的运算
// 核心画面：长方形两条边同时长，多出来两条长条和一个小到可以不管的角；三个咬合的齿轮，转速一级一级相乘
export default ({ PI, TAU, range, clamp, lerp }) => {
  const F = 'blue'; // f、长
  const G = 'green'; // g、宽
  const S1 = 'gold'; // f' g 那一条
  const S2 = 'violet'; // f g' 那一条
  const BAD = 'red'; // 小角、写错的
  const num = (v, d = 2) => String(+v.toFixed(d));

  /** 齿轮：n 个齿，中心 at，m 是每个齿占的半径；turn() 是逆时针转过的弧度 */
  const gear = (s, at, n, m, turn, col, phase = 0) => s.custom((ctx, { c }) => {
    const r = (n * m) / 2;
    const th = turn() + phase;
    ctx.translate(at[0], at[1]);
    ctx.beginPath();
    for (let k = 0; k < n; k++) {
      for (const [d, q] of [[-0.29, -1.15], [-0.15, 0.95], [0.15, 0.95], [0.29, -1.15]]) {
        const a = -(th + ((k + d) * TAU) / n);
        const R = r + q * m * 0.9;
        ctx.lineTo(R * Math.cos(a), R * Math.sin(a));
      }
    }
    ctx.closePath();
    ctx.fillStyle = 'rgb(12,16,36)';
    ctx.fill();
    ctx.fillStyle = c(col, 0.2);
    ctx.fill();
    ctx.strokeStyle = c(col);
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    ctx.stroke();
    // 一根指针，看得清转了几圈
    const a = -turn() - PI / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(r * 0.74 * Math.cos(a), r * 0.74 * Math.sin(a));
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.fillStyle = c(col);
    ctx.beginPath();
    ctx.arc(r * 0.74 * Math.cos(a), r * 0.74 * Math.sin(a), 10, 0, 7);
    ctx.arc(0, 0, 11, 0, 7);
    ctx.fill();
  }, { c: col });

  /** 左下角在 (X, Y) 的长方形，往右往上长 */
  const block = (s, x, y, w, h, o) => s.rect(x, () => (typeof y === 'function' ? y() : y) - (typeof h === 'function' ? h() : h), w, h, { glow: 0, w: 3, fill: 0.3, ...o });

  return {
    scenes: [
      {
        title: '两条边一起长',
        say: '屏幕上一张图，[size]长 6，宽 4，面积 24。手指往外拉，[grow]长每秒多 2，宽每秒多 1。[q]开始这一刻，面积涨得有多快？[guess]最顺口的答案是：2 乘 1，等于 2。',
        draw(s) {
          const U = 82;
          const X = 120;
          const Y = 555;
          const h = s.num(0);
          const W = () => (6 + 2 * h.v) * U;
          const H = () => (4 + h.v) * U;
          s.at(0.1);
          const pic = s.custom((ctx, { c }) => {
            const [w, k] = [W(), H()];
            ctx.save();
            ctx.beginPath();
            ctx.rect(X, Y - k, w, k);
            ctx.clip();
            ctx.fillStyle = c('blue', 0.2);
            ctx.fillRect(X, Y - k, w, k);
            ctx.fillStyle = c('gold', 0.8);
            ctx.beginPath();
            ctx.arc(X + w * 0.76, Y - k * 0.72, k * 0.1, 0, 7);
            ctx.fill();
            for (const [a, b, t, al] of [[-0.1, 0.62, 0.62, 0.5], [0.34, 1.1, 0.46, 0.8]]) {
              ctx.fillStyle = c('violet', al);
              ctx.beginPath();
              ctx.moveTo(X + w * a, Y);
              ctx.lineTo(X + (w * (a + b)) / 2, Y - k * t);
              ctx.lineTo(X + w * b, Y);
              ctx.fill();
            }
            ctx.restore();
            ctx.strokeStyle = c('ink');
            ctx.lineWidth = 5;
            ctx.strokeRect(X, Y - k, w, k);
          });
          pic.show(0.4);
          const lf = s.label(() => `$${num(6 + 2 * h.v, 1)}$`, () => [X + W() / 2, Y], { dir: 'down', size: 50, c: F });
          const lg = s.label(() => `$${num(4 + h.v, 1)}$`, () => [X, Y - H() / 2], { dir: 'left', size: 50, c: G });
          s.at('size');
          s.group(lf, lg).show(0.4, { gap: 0.8 });
          s.label(() => `面积 $${Math.round((6 + 2 * h.v) * (4 + h.v))}$`, [1020, 120], { size: 60 }).show(0.5, { delay: 1.7 });
          s.at('grow', -0.9);
          const d1 = s.dot(() => [X + W() + 16, Y - H() - 16], { c: 'ink', r: 20 });
          const d2 = s.dot(() => [X + W() * 0.5, Y - H() * 0.5], { c: 'ink', r: 20 });
          s.group(d1, d2).pop(0.4);
          s.at('grow');
          h.to(1, Math.max(2.4, s.span('grow', 'q')), { ease: 'lin' });
          s.label('长：每秒 $+2$', [1020, 250], { size: 48, c: F }).show(0.4);
          s.label('宽：每秒 $+1$', [1020, 330], { size: 48, c: G }).show(0.4, { delay: 1.3 });
          s.at('q', 0.4);
          h.to(0, 1);
          s.group(d1, d2).hide(0.4, { delay: 1 });
          s.at('guess', 0.4);
          const gs = s.tex('2\\times1=2\\;?', [1020, 480], { size: 72, c: BAD });
          gs.write(1);
          s.at('guess', 2.4);
          gs.pulse(0.9, { by: 1.15 });
        },
        ask: { q: '这一刻，面积每秒涨多少？', options: ['2，两个速度乘起来', '3，两个速度加起来', '14，比这两个都大得多'], answer: 2, why: '不用急着算。下面把多出来的那一圈拆开，看看是由哪几块拼成的。' },
      },
      {
        title: '两条长条一个角',
        say: '过了 h 秒，看多出来的部分。[right]右边这条，高还是 4，厚 {$2h$|2 h}；[top]上面这条，长还是 6，厚 h。[corner]角上还剩一小块。[shrink]让 h 变小，长条越来越细，角却缩得快得多：[tiny]h 是 0.1 时，长条一共 1.4，角只有 0.02。[rate]角可以不管了，每秒涨的就是 8 加 6，14。',
        draw(s) {
          const U = 78;
          const X = 110;
          const Y = 565;
          const h = s.num(1, { min: 0, max: 1, step: 0.01, label: '过了 $h$ 秒', fmt: (v) => v.toFixed(2) });
          const w1 = () => 2 * h.v * U;
          const h1 = () => h.v * U;
          s.at(0);
          block(s, X, Y, 6 * U, 4 * U, { c: 'dim', fill: 0.14, w: 4 }).show(0.4);
          s.label('$6\\times4$', [X + 3 * U, Y - 2 * U], { size: 54, c: 'dim' }).show(0.4);
          s.label('$6$', [X + 3 * U, Y], { dir: 'down', size: 44, c: F, gap: 6 }).show(0.4);
          s.label('$4$', [X, Y - 2 * U], { dir: 'left', size: 44, c: G }).show(0.4);
          s.at('right', -0.2);
          const A = block(s, X + 6 * U, Y, w1, 4 * U, { c: S1, fill: 0.5 });
          A.show(0.5);
          const e1 = s.tex(() => `2h\\times\\green{4}=\\gold{${num(8 * h.v)}}`, [990, 110], { size: 54 });
          e1.show(0.4, { delay: 0.8 });
          s.at('top', -0.1);
          const B = block(s, X, Y - 4 * U, 6 * U, h1, { c: S2, fill: 0.5 });
          B.show(0.5);
          const e2 = s.tex(() => `\\blue{6}\\times h=\\violet{${num(6 * h.v)}}`, [990, 200], { size: 54 });
          e2.show(0.4, { delay: 0.8 });
          s.at('corner');
          const C = block(s, X + 6 * U, Y - 4 * U, w1, h1, { c: BAD, fill: 0.6 });
          C.pop(0.5);
          const e3 = s.tex(() => `2h\\times h=\\red{${num(2 * h.v * h.v, 4)}}`, [990, 290], { size: 54 });
          e3.show(0.4, { delay: 0.4 });
          s.at('shrink');
          h.to(0.1, Math.max(3.4, s.span('shrink', 'tiny') - 0.3));
          s.at('tiny', 0.2);
          s.group(A, B).pulse(0.8, { by: 2 });
          s.group(e1, e2).pulse(0.8, { by: 1.12 });
          s.at('tiny', 2.8);
          e3.pulse(0.9, { by: 1.2 });
          C.pulse(0.9, { by: 3 });
          s.at('rate');
          s.label('平均每秒涨', [990, 410], { size: 38, c: 'dim' }).show(0.4);
          s.tex(() => `\\gold{8}+\\violet{6}+\\red{${num(2 * h.v)}}=${num(14 + 2 * h.v)}`, [990, 485], { size: 58 }).show(0.4);
          h.to(0.01, 2, { delay: 0.6 });
          s.tex('\\to 14', [990, 580], { size: 80 }).pop(0.5, { delay: 2.2 });
        },
      },
      {
        title: '乘法法则',
        say: '换成字母：长是 f，宽是 g，都随着 x 变。[one]右边这条，是 f 的导数乘 g；[two]上面这条，是 f 乘 g 的导数。[law]加起来，就是乘积的导数。[wrong]只把两个导数相乘，算到的是那个小角，正好该扔掉。[test]拿 x 乘 x 一试就露馅：1 乘 1 是 1，可它的导数是{$2x$|2 x}。',
        draw(s) {
          const X = 110;
          const Y = 560;
          const w = s.num(400);
          const h = s.num(290);
          const a = s.num(64);
          const b = s.num(46);
          s.at(0);
          block(s, X, Y, () => w.v, () => h.v, { c: 'dim', fill: 0.12, w: 4 }).show(0.4);
          const lf = s.label('$f$', () => [X + w.v / 2, Y], { dir: 'down', size: 56, c: F, gap: 4 });
          const lg = s.label('$g$', () => [X, Y - h.v / 2], { dir: 'left', size: 56, c: G });
          s.at(1).group(lf, lg).show(0.4, { gap: 0.9 });
          const A = block(s, () => X + w.v, Y, () => a.v, () => h.v, { c: S1, fill: 0.5 });
          const B = block(s, X, () => Y - h.v, () => w.v, () => b.v, { c: S2, fill: 0.5 });
          const C = block(s, () => X + w.v, () => Y - h.v, () => a.v, () => b.v, { c: BAD, fill: 0.15, dash: true });
          C.show(0.4);
          const law = s.tex("(fg)'=\\p{a}{\\gold{f'g}}+\\p{b}{\\violet{fg'}}", [930, 150], { size: 76 });
          law.part('a').hidden();
          law.part('b').hidden();
          s.at('one', -0.1);
          A.show(0.4);
          const la = s.label("$f'g$", () => [X + w.v + a.v, Y - h.v / 2], { dir: 'right', size: 46, c: S1, gap: 10 });
          la.show(0.4, { delay: 0.5 });
          s.at('two', -0.1);
          B.show(0.4);
          const lb = s.label("$fg'$", () => [X + w.v / 2, Y - h.v - b.v], { dir: 'up', size: 46, c: S2, gap: 4 });
          lb.show(0.4, { delay: 0.5 });
          s.at('law', -0.2);
          law.show(0.4);
          A.pulse(0.7, { by: 2 });
          B.pulse(0.7, { by: 2, delay: 0.6 });
          law.part('a').show(0.4, { delay: 0.2 });
          law.part('b').show(0.4, { delay: 0.8 });
          s.at('wrong');
          s.group(A, B, la, lb).dim(0.3);
          C.fill(BAD, 0.3, { a: 0.7 });
          C.pulse(0.9, { by: 2.4, delay: 0.3 });
          const no = s.tex("(fg)'=\\p{x}{f'g'}\\;?", [930, 290], { size: 60, c: BAD });
          no.show(0.4, { delay: 0.3 });
          s.at('test', -0.2);
          s.group(A, B, la, lb).undim(0.4);
          w.to(320, 0.9);
          h.to(320, 0.9);
          a.to(50, 0.9);
          b.to(50, 0.9);
          s.at('test', 0.5);
          s.group(lf, lg).hide(0.2);
          s.group(s.label('$x$', () => [X + w.v / 2, Y], { dir: 'down', size: 56, c: F, gap: 4 }), s.label('$x$', () => [X, Y - h.v / 2], { dir: 'left', size: 56, c: G })).show(0.4);
          const la2 = s.label('$1\\cdot x$', () => [X + w.v + a.v, Y - h.v / 2], { dir: 'right', size: 46, c: S1, gap: 10 });
          const lb2 = s.label('$x\\cdot 1$', () => [X + w.v / 2, Y - h.v - b.v], { dir: 'up', size: 46, c: S2, gap: 4 });
          s.group(la, lb).hide(0.3);
          s.group(la2, lb2).show(0.4, { delay: 0.3 });
          const bad = s.tex('1\\times1=1', [930, 400], { size: 56, c: BAD });
          bad.show(0.4, { delay: 1.8 });
          s.at('end', -1.8);
          s.tex('(x\\cdot x)\'=\\gold{x}+\\violet{x}=2x', [930, 510], { size: 60 }).write(1.1);
          s.at('end');
          s.group(A, B).pulse(0.8, { by: 2 });
        },
      },
      {
        title: '一条是负的',
        say: '来一个真的：{$x^2\\sin x$|x 的平方乘正弦 x}。[len]长是{$x^2$|x 的平方}，以{$2x$|2 x}的速度变长；[wid]宽是正弦，它的变化速度是余弦。[peak]x 走过二分之派，正弦开始往下掉，余弦成了负数，[neg]上面这条不是多出来的，是削掉的，要减。公式一个字都不用改。',
        draw(s) {
          const x = s.num(1, { min: 0.3, max: 3, step: 0.01, label: '$x$', fmt: (v) => v.toFixed(2) });
          const X = 170;
          const Y = 570;
          const U = 58;
          const V = 420;
          const D = 0.12; // 示意用的一小步
          const wd = () => x.v ** 2 * U;
          const ht = () => Math.sin(x.v) * V;
          s.at(0);
          block(s, X, Y, wd, ht, { c: 'dim', fill: 0.14, w: 4 }).show(0.4);
          s.tex("\\left(\\blue{x^2}\\,\\green{\\sin x}\\right)'", [900, 66], { size: 58 }).show(0.4);
          const A = block(s, () => X + wd(), Y, () => 2 * x.v * D * U, ht, { c: S1, fill: 0.55 });
          const B = s.rect(X, () => Y - ht() - Math.max(0, Math.cos(x.v)) * D * V, wd, () => Math.abs(Math.cos(x.v)) * D * V, { c: S2, fill: 0.55, w: 3, glow: 0 });
          const B2 = s.rect(X, () => Y - ht(), wd, () => Math.max(0, -Math.cos(x.v)) * D * V, { c: BAD, fill: 0.55, w: 3, glow: 0 });
          s.at(1);
          s.label(() => `$x=${x.v.toFixed(2)}${x.v > PI / 2 ? '>\\frac{\\pi}{2}' : '<\\frac{\\pi}{2}'}$`, [960, 480], { size: 56, c: 'dim' }).show(0.4);
          s.at('len');
          s.label('$x^2$', () => [X + wd() / 2, Y], { dir: 'down', size: 46, c: F, gap: 4 }).show(0.4);
          A.show(0.4, { delay: 0.8 });
          const t1 = s.tex(() => `\\gold{2x\\sin x}=${num(2 * x.v * Math.sin(x.v))}`, [960, 170], { size: 50 });
          t1.show(0.4, { delay: 1 });
          x.to(1.45, Math.max(1.5, s.span('len', 'wid') - 0.6), { delay: 0.4 });
          s.at('wid');
          s.label('$\\sin x$', () => [X, Y - ht() / 2], { dir: 'left', size: 46, c: G }).show(0.4);
          B.show(0.4, { delay: 0.8 });
          B2.show(0.4, { delay: 0.8 });
          const t2 = s.tex(() => `${Math.cos(x.v) < 0 ? '\\red{x^2\\cos x}' : '\\violet{x^2\\cos x}'}=${num(x.v ** 2 * Math.cos(x.v))}`, [960, 250], { size: 50 });
          t2.show(0.4, { delay: 1 });
          const sum = s.tex(() => `${num(2 * x.v * Math.sin(x.v))}${Math.cos(x.v) < 0 ? '-' : '+'}${num(Math.abs(x.v ** 2 * Math.cos(x.v)))}=${num(+num(2 * x.v * Math.sin(x.v)) + +num(x.v ** 2 * Math.cos(x.v)))}`, [960, 340], { size: 50 });
          s.at('peak', -1.4);
          sum.show(0.4);
          s.at('peak', 0.2);
          x.to(2.35, 3.2);
          s.at('neg', 0.4);
          B2.pulse(0.9, { by: 2 });
          t2.pulse(0.9, { by: 1.12 });
          s.at('end', -2.2);
          x.to(1, 1.4);
          x.to(2.4, 1.6, { delay: 1.5 });
        },
      },
      {
        title: '咬合的齿轮',
        say: '再看套在一起的函数。[x]x 是主动轮，[u]它转 1 圈，中间的小齿轮要转 3 圈。[y]同一根轴上的大齿轮，又带着 y 转，快 2 倍。[one]现在 x 转 1 圈，[count]y 转几圈？3 乘 2，6 圈。[law]快慢一级级往外传，倍数就一级级相乘：链式法则。',
        draw(s) {
          const t = s.num(0, { min: 0, max: 2, step: 0.01, label: '$x$ 转的圈数', fmt: (v) => v.toFixed(2) });
          const m = 12;
          const CX = [238, 316];
          const CU = [CX[0] + 24 * m, 316];
          const CY = [CU[0] + 18 * m, 316];
          const th = () => -t.v * TAU; // 顺时针
          const tu = () => 3 * t.v * TAU;
          const ty = () => -6 * t.v * TAU;
          const big = gear(s, CU, 24, m, tu, F, 0);
          const gy = gear(s, CY, 12, m, ty, S2, PI - PI / 12);
          const gx = gear(s, CX, 36, m, th, 'ink', 0);
          const small = gear(s, CU, 12, m, tu, F, PI - PI / 12);
          s.at(0.2);
          gx.show(0.5);
          s.at('x');
          s.label('$x$', [CX[0], 88], { dir: 'up', size: 50, gap: 0 }).show(0.3);
          s.at('x', -0.3);
          s.at('u', -0.2);
          small.show(0.4);
          s.label('$u$', [CU[0], 160], { dir: 'up', size: 50, c: F, gap: 0 }).show(0.3);
          const r1 = s.label(() => `$x$ 转 $${num(t.v)}$ 圈`, [1040, 110], { size: 46 });
          const r2 = s.label(() => `$u$ 转 $${num(3 * t.v)}$ 圈`, [1040, 190], { size: 46, c: F });
          s.group(r1, r2).show(0.4, { gap: 0.3 });
          s.at('u', 0.4);
          t.to(1, 2.6, { ease: 'io' });
          s.at('y', -0.1);
          s.group(big, gy).show(0.5);
          s.label('$y$', [CY[0], 232], { dir: 'up', size: 50, c: S2, gap: 0 }).show(0.3);
          s.at('y', 1.4);
          s.label(() => `$y$ 转 $${num(6 * t.v)}$ 圈`, [1040, 270], { size: 46, c: S2 }).show(0.4, { delay: 1.2 });
          t.to(0, 0.9, { delay: 0.2 });
          s.at('one', -0.1);
          t.to(1, Math.max(2.6, s.span('one', 'law') - 1), { ease: 'io' });
          s.at('count', 1.2);
          const e = s.tex('\\violet{2}\\times\\blue{3}=6', [1040, 400], { size: 68 });
          e.show(0.4);
          s.at('law', 0.2);
          const law = s.tex("\\p{y}{y'_x}=\\p{a}{\\violet{y'_u}}\\cdot\\p{b}{\\blue{u'_x}}", [1040, 530], { size: 76 });
          law.show(0.5);
          t.to(2, 4, { ease: 'io', delay: 0.4 });
          law.part('b').pulse(0.8, { by: 1.3, delay: 1 });
          law.part('a').pulse(0.8, { by: 1.3, delay: 1.9 });
        },
        ask: { q: '正弦 $x$ 在 0 处的切线斜率是 1。换成 $\\sin 2x$，在 0 处的斜率是多少？', options: ['还是 1，都是正弦', '2，变陡了一倍', '一半，波浪变窄了'], answer: 1, why: '里面先快了 2 倍，外面再照着转。下面把波浪压窄，你就看见坡变陡了。' },
      },
      {
        title: '别漏了里面',
        say: '{$\\sin x$|正弦 x}在 0 处，斜率是 1。[squeeze]改成{$\\sin 2x$|正弦 2 x}，波浪被压窄一半，[steep]一半的路就爬到同样高，坡陡了一倍。[wrong]考试最常漏的，就是里面这个 2。[right]外面求一次，里面也求一次，再乘起来。[end2]相乘看长条，套着看齿轮，再复杂的函数也能拆开算。',
        draw(s) {
          const w = s.num(1, { min: 1, max: 4, step: 0.1, label: '里面的倍数', fmt: (v) => num(v, 1) });
          const g = s.plane({ x: [-1.7, 6.6], y: [-1.6, 1.75], box: [40, 20, 1200, 400], ticks: false, grid: false });
          s.at(0);
          g.show(0.4);
          g.curve(Math.sin, [-1.7, 6.4], { c: 'dim', w: 4, a: 0.7 }).draw(0.8);
          g.line([-1.5, -1.5], [1.5, 1.5], { c: 'dim', w: 3, dash: true }).draw(0.6, { delay: 0.6 });
          s.at('squeeze', -0.3);
          const wave = g.curve((x) => Math.sin(w.v * x), [-1.7, 6.4], { c: F, w: 6, n: 500 });
          wave.show(0.3);
          const tg = g.line(() => [-1.5 / w.v, -1.5], () => [1.5 / w.v, 1.5], { c: S1, w: 6 });
          tg.show(0.3);
          g.dot([0, 0], { c: 'ink', r: 11 }).pop(0.4);
          w.to(2, 1.6, { delay: 0.3 });
          s.at('steep', -0.3);
          const k = s.label(() => `在 $0$ 处斜率 $\\gold{${num(w.v, 1)}}$`, [990, 60], { size: 46, bg: true });
          k.show(0.4);
          tg.pulse(0.9, { by: 1.8, delay: 0.6 });
          s.at('wrong', -0.2);
          const no = s.tex(() => `(\\sin ${num(w.v, 1)}x)'=\\cos ${num(w.v, 1)}x\\;?`, [640, 480], { size: 56, c: BAD });
          no.show(0.5);
          s.at('right', 0.1);
          no.dim(0.35);
          const ok = s.tex(() => `(\\sin \\blue{${num(w.v, 1)}}x)'=\\p{o}{\\cos \\blue{${num(w.v, 1)}}x}\\cdot\\p{i}{\\blue{${num(w.v, 1)}}}`, [640, 570], { size: 68 });
          ok.show(0.4);
          ok.part('o').pulse(0.7, { by: 1.12, delay: 0.5 });
          ok.part('i').pulse(0.8, { by: 1.5, delay: 1.5 });
          s.at('end2');
          w.to(4, 2.2);
          w.to(2, 2.2, { delay: 2.4 });
          s.at('end2', 5);
          tg.pulse(0.9, { by: 1.8 });
        },
      },
    ],
  };
};
