// 定积分与微积分基本定理
// 核心画面：速度曲线下的面积就是走过的路；把右边界往前推一点，多出来的细条有多高，面积就涨得有多快
export default ({ PI, range, clamp, lerp }) => {
  const CUR = 'blue'; // 速度、被积的曲线
  const AREA = 'green'; // 面积、路程
  const STRIP = 'gold'; // 刚多出来的细条
  const BACK = 'orange'; // 倒车、负的面积
  const num = (v, d = 2) => String(+v.toFixed(d) || 0);

  /** 潜艇。p 是中心，k 大小，spin 螺旋桨转过的弧度 */
  const sub = (s, p, k = 1, spin = () => 0) => s.custom((ctx, { c }) => {
    const [x, y] = p();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.fillStyle = c('dim', 0.95);
    ctx.beginPath();
    ctx.roundRect(-22, -62, 54, 40, 10);
    ctx.fill();
    ctx.fillRect(12, -84, 7, 26);
    ctx.fillRect(12, -84, 20, 7);
    ctx.fillStyle = c('ink', 0.92);
    ctx.beginPath();
    ctx.ellipse(0, 0, 112, 33, 0, 0, PI * 2);
    ctx.fill();
    ctx.fillStyle = c('dim', 0.55);
    ctx.beginPath();
    ctx.ellipse(0, 11, 104, 22, 0, 0, PI);
    ctx.fill();
    ctx.fillStyle = c('dim');
    ctx.beginPath();
    ctx.moveTo(-96, 0);
    ctx.lineTo(-126, -28);
    ctx.lineTo(-112, 0);
    ctx.lineTo(-126, 28);
    ctx.fill();
    const h = 30 * Math.abs(Math.cos(spin())) + 5;
    ctx.fillStyle = c('gold', 0.9);
    ctx.beginPath();
    ctx.ellipse(-132, 0, 6, h, 0, 0, PI * 2);
    ctx.fill();
  }, { c: 'ink' });

  /** 海水和海底；off 是船走过的像素，海底往后退 */
  const sea = (s, h, off) => s.custom((ctx, { c }) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, c('blue', 0.3));
    g.addColorStop(1, c('blue', 0.06));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1280, h);
    ctx.fillStyle = c('dim', 0.4);
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= 1280; x += 16) {
      const u = x + off();
      ctx.lineTo(x, h - 26 - 15 * Math.sin(u / 90) - 9 * Math.sin(u / 37 + 1));
    }
    ctx.lineTo(1280, h);
    ctx.fill();
    ctx.fillStyle = c('ink', 0.3);
    for (let i = 0; i < 26; i++) {
      const x = ((((i * 173 - off() * 1.2) % 1340) + 1340) % 1340) - 30;
      ctx.beginPath();
      ctx.arc(x, 24 + ((i * 67) % (h - 90)), 2 + (i % 3) * 1.4, 0, PI * 2);
      ctx.fill();
    }
  }, { c: 'blue' });

  // 一段起伏的速度，原函数写得出来
  const f = (x) => 2 + Math.sin(1.2 * x);
  const S = (x) => 2 * x + (1 - Math.cos(1.2 * x)) / 1.2;
  const F3 = (x) => x ** 3 / 3;
  /** t² 在 0 到 1 上切 n 条、取右端点的和 */
  const sum = (n) => ((n + 1) * (2 * n + 1)) / (6 * n * n);

  return {
    scenes: [
      {
        title: '没有窗的潜艇',
        say: '潜艇潜在水下，没有窗户，也收不到卫星。[dash]船长手里只有一块速度表和一个钟。[const]要是速度一直不变，好办：速度乘时间，正好是这个长方形的面积。[vary]可是速度忽快忽慢，[q]光看这条速度曲线，能知道开了多远吗？',
        draw(s) {
          const H1 = 250;
          const go = s.num(0);
          const T = s.num(0); // 匀速时的钟
          const Q = s.num(0); // 忽快忽慢时的钟
          const off = () => go.v + 90 * S(Q.v);
          s.at(0);
          sea(s, H1, off).show(0.3);
          sub(s, () => [330, 125 + 5 * Math.sin(off() / 60)], 0.95, () => off() / 14).show(0.3);
          go.to(165 * s.marks.vary, s.marks.vary, { ease: 'lin' });
          const g = s.plane({ x: [0, 6.6], y: [0, 3.5], box: [90, 285, 1080, 300], ticks: false, xstep: 1, ystep: 1, xl: '时间', yl: '速度', size: 30 });
          s.at(1.6);
          g.show(0.5);
          s.at('dash', -0.2);
          const v = s.num(2);
          const mode = s.num(0); // 0 匀速，1 忽快忽慢
          const now = () => lerp(2, f(Q.v), mode.v);
          s.label(() => `速度 $${num(now(), 1)}$`, [760, 70], { size: 48, c: CUR }).show(0.4);
          s.label(() => `时间 $${num(mode.v > 0.5 ? Q.v : T.v, 1)}$`, [1050, 70], { size: 48 }).show(0.4, { delay: 0.4 });
          s.at('const', -0.3);
          const flat = g.line([0, 2], () => [T.v, 2], { c: CUR, w: 6 });
          const box = g.rect(0, 0, () => Math.max(0.001, T.v), () => v.v, { c: AREA, w: 0, fill: 0.4 });
          s.group(box, flat).show(0.3);
          const d = Math.max(3, s.span('const', 'vary') - 1.4);
          T.to(5, d, { ease: 'lin' });
          s.at('const', d - 0.6);
          const w = g.label('$2\\times5=10$', [2.5, 1], { size: 56 });
          w.show(0.4);
          s.at('vary', -0.4);
          s.group(box, flat, w).hide(0.3);
          mode.to(1, 0.3);
          s.at('vary', 0.1);
          g.curve(f, [0, () => Math.max(0.01, Q.v)], { c: CUR, w: 6 }).show(0.2);
          g.dot(() => [Q.v, f(Q.v)], { c: 'ink', r: 11 }).show(0.2);
          Q.to(6.4, 7.4, { ease: 'lin' });
          s.at('q', 0.9);
          const m = g.label('？', [1.35, 1.35], { size: 120, weight: 700, c: AREA });
          m.pop(0.5);
          m.pulse(0.9, { by: 1.25, delay: 1.1 });
        },
      },
      {
        title: '切成细条',
        say: '把时间切碎。[small]每一小段里，速度几乎没变，就当它没变，又是长方形。[five]拿{$t^2$|t 的平方}从 0 到 1 来试：切 5 条，加起来 0.44。[ten]切 10 条，0.385。[hun]切 100 条，0.338。[fit]越切越细，台阶贴住了曲线，[lim]加起来的数，稳稳靠向一个值。这个值，就叫定积分。',
        draw(s) {
          const n = s.num(5, { min: 1, max: 100, step: 1, label: '切几条', fmt: (v) => String(Math.round(v)) });
          const N = () => Math.max(1, Math.round(n.v));
          const g = s.plane({ x: [0, 1.08], y: [0, 1.12], box: [70, 25, 690, 550], xstep: 0.2, ystep: 0.2, xl: 't', size: 28 });
          s.at(0);
          g.show(0.4);
          const c1 = g.curve((x) => x * x, [0, 1], { c: CUR, w: 6 });
          c1.draw(1);
          const bars = s.custom((ctx, { c, p }) => {
            const k = N();
            for (let i = 0; i < k; i++) {
              const show = clamp(p * k - i, 0, 1);
              if (show <= 0) continue;
              const x1 = (i + 1) / k;
              const [l, b] = g.P([i / k, 0]);
              const [r0, t0] = g.P([x1, x1 * x1 * show]);
              ctx.fillStyle = c(AREA, 0.42);
              ctx.fillRect(l, t0, r0 - l, b - t0);
              if (k <= 60) {
                ctx.strokeStyle = c(AREA, 0.95);
                ctx.lineWidth = k > 25 ? 1.2 : 2.5;
                ctx.strokeRect(l, t0, r0 - l, b - t0);
              }
            }
          }, { c: AREA });
          s.at('small', -0.3);
          bars.draw(2.2);
          const c2 = g.curve((x) => x * x, [0, 1], { c: CUR, w: 6 });
          c2.show(0.3);
          s.at('five', -0.2);
          s.tex('\\blue{v=t^2}', [1020, 80], { size: 60 }).show(0.4);
          s.label(() => `切 $${N()}$ 条`, [1020, 200], { size: 50 }).show(0.4, { delay: 0.8 });
          s.tex(() => `\\green{${num(sum(N()), 4)}}`, [1020, 290], { size: 84 }).show(0.4, { delay: 1.8 });
          s.at('ten', -0.1);
          n.to(10, 0.9);
          s.at('hun', -0.1);
          n.to(100, 1.6);
          s.at('fit', 0.3);
          n.to(7, 1.2);
          n.to(100, Math.max(2, s.span('fit', 'lim') - 0.8), { delay: 1.3 });
          s.at('lim', 1.6);
          s.tex('\\to\\;\\green{\\displaystyle\\int_0^1}\\blue{t^2}\\,dt', [1020, 450], { size: 68 }).write(1);
          s.at('lim', 3.4);
          n.to(40, 1);
          n.to(100, 1.4, { delay: 1.2 });
        },
        ask: { q: '一条起伏的曲线，把右边界匀速往右推。它下面的面积，什么时候涨得最快？', options: ['曲线往上冲得最陡的时候', '曲线最高的时候', '匀速推，面积也匀速涨'], answer: 1, why: '每推一步，多出来的是一条细条。细条有多高，这一步就加多少。' },
      },
      {
        title: '推一点点',
        say: '把右边界往右推一点点，[strip]多出来一条细条，宽是推的这一点，高就是曲线在这里的高度。[rate]细条的面积除以宽，剩下的就是高，条越窄越准。[high]曲线高的地方，每一步加得多，面积往上猛涨；[low]曲线低的地方，加得少，涨得慢。[ftc]所以，面积的变化率就是曲线自己。这就是微积分基本定理的核心。',
        draw(s) {
          const x = s.num(2, { min: 0.2, max: 6.2, step: 0.05, label: '右边界 $x$', fmt: (v) => num(v) });
          const h = s.num(0.5);
          const pushd = s.num(0);
          const g = s.plane({ x: [0, 6.9], y: [0, 3.9], box: [60, 15, 740, 290], ticks: false, xstep: 1, ystep: 1 });
          const k = s.plane({ x: [0, 6.9], y: [0, 15.5], box: [60, 335, 740, 290], ticks: false, xstep: 1, ystep: 5 });
          s.at(0);
          g.show(0.3);
          g.area(f, [0, () => x.v], { c: AREA, fill: 0.4 }).show(0.3);
          const strip = g.poly(() => {
            const w = h.v * pushd.v;
            const pts = range(9).map((i) => [x.v + (w * i) / 8, f(x.v + (w * i) / 8)]);
            return [[x.v, 0], ...pts, [x.v + w, 0]];
          }, { c: STRIP, w: 2.5, fill: 0.75 });
          strip.show(0.2);
          g.curve(f, [0, 6.75], { c: CUR, w: 6 }).show(0.3);
          g.label('$f$', [6.7, f(6.7)], { dir: 'up', size: 44, c: CUR, gap: 14 }).show(0.3);
          const edge = g.line(() => [x.v, 0], () => [x.v, f(x.v)], { c: 'ink', w: 5 });
          edge.show(0.3);
          s.at(0.5);
          pushd.to(1, 1.1);
          s.at('strip', 0.6);
          s.label(() => `细条高 $${num(f(x.v))}$`, [1035, 80], { size: 54, c: STRIP }).show(0.4, { delay: 1.8 });
          const br = g.brace(() => [x.v, 0], () => [x.v + h.v * pushd.v, 0], { side: -1, c: 'ink' });
          br.show(0.4, { delay: 0.4 });
          br.hide(0.4, { delay: 3.4 });
          edge.pulse(0.9, { by: 3, delay: 1.9 });
          s.at('rate', -0.4);
          k.show(0.4);
          k.label('面积 $S$', [0, 14.4], { dir: 'right', size: 40, c: AREA, gap: 16 }).show(0.4);
          k.curve(S, [0, () => x.v], { c: AREA, w: 6 }).draw(0.8);
          k.poly(() => [[x.v, S(x.v)], [x.v + h.v * pushd.v, S(x.v)], [x.v + h.v * pushd.v, S(x.v + h.v * pushd.v)]], { c: STRIP, w: 4, fill: 0.5 }).show(0.4, { delay: 0.6 });
          const tan = k.line(() => [x.v - 0.9, S(x.v) - 0.9 * f(x.v)], () => [x.v + 1.1, S(x.v) + 1.1 * f(x.v)], { c: STRIP, w: 4, clip: true });
          k.dot(() => [x.v, S(x.v)], { c: 'ink', r: 9 }).show(0.4);
          s.at('rate', 0.8);
          s.tex(() => {
            const w = h.v * pushd.v || 0.001;
            return `\\dfrac{\\gold{\\Delta S}}{\\Delta x}\\approx${num((S(x.v + w) - S(x.v)) / w)}`;
          }, [1035, 205], { size: 54 }).show(0.4);
          h.to(0.12, 1.6, { delay: 0.6 });
          tan.draw(0.5, { delay: 2.2 });
          s.at('high', -0.6);
          x.to(1.3, 1.2);
          const w1 = s.label(() => (f(x.v) > 2.5 ? '加得多，涨得快' : f(x.v) < 1.5 ? '加得少，涨得慢' : ''), [1035, 420], { size: 50, c: AREA });
          w1.show(0.4);
          s.at('low', -0.7);
          x.to(3.9, 1.8);
          s.at('ftc', 0.2);
          const e = s.tex("\\green{S'(x)}=\\blue{f(x)}", [1035, 550], { size: 72 });
          e.show(0.5);
          x.to(0.4, 1.4, { delay: 0.3 });
          x.to(6.1, Math.max(3, s.span('ftc', 'end') - 2.2), { delay: 1.9, ease: 'lin' });
        },
      },
      {
        title: '一减就行',
        say: '倒过来用，就不必再切条了。[who]谁的变化率是{$x^2$|x 的平方}？三分之一乘{$x^3$|x 的立方}，它就像一本面积的账。[shift]账从多少记起，都不要紧：[slide]整条曲线上下挪，一头一尾一起挪，差始终不变。[calc]1 处的数减去 0 处的数，正好三分之一，[same]和切成无数条加出来的一模一样。',
        draw(s) {
          const C = s.num(0, { min: -0.3, max: 0.5, step: 0.05, label: '账从多少记起', fmt: (v) => num(v) });
          const g = s.plane({ x: [0, 1.15], y: [0, 1.12], box: [50, 40, 480, 455], xstep: 1, ystep: 1, size: 30 });
          const k = s.plane({ x: [0, 1.3], y: [-0.42, 1.12], box: [640, 40, 470, 455], ticks: false, xstep: 1, ystep: 0.2 });
          s.at(0);
          g.show(0.3);
          const ar = g.area((x) => x * x, [0, 1], { c: AREA, fill: 0.4 });
          ar.show(0.4);
          g.curve((x) => x * x, [0, 1.05], { c: CUR, w: 6 }).draw(0.7);
          g.label('$x^2$', [0.62, 0.55], { dir: 'ul', size: 46, c: CUR, gap: 0 }).show(0.4);
          s.at('who', 0.2);
          k.show(0.4);
          const G = (x) => F3(x) + C.v;
          k.curve(G, [0, 1.2], { c: AREA, w: 6 }).draw(1.2, { delay: 1 });
          s.at('who', 2.2);
          s.label(() => `$\\green{\\dfrac{x^3}{3}}${Math.abs(C.v) < 0.005 ? '' : C.v > 0 ? `+${num(C.v)}` : num(C.v)}$`, [810, 95], { size: 46 }).show(0.4);
          const A = k.dot(() => [0, G(0)], { c: 'ink', r: 11 });
          const B = k.dot(() => [1, G(1)], { c: 'ink', r: 11 });
          s.at('shift', 0.2);
          s.group(A, B).pop(0.4, { gap: 0.3 });
          const base = k.line(() => [0, G(0)], () => [1.12, G(0)], { c: 'dim', w: 3, dash: true });
          base.draw(0.6, { delay: 0.8 });
          const dif = k.line(() => [1, G(0)], () => [1, G(1)], { c: STRIP, w: 10 });
          dif.draw(0.6, { delay: 1.3 });
          s.at('slide', -0.1);
          C.to(0.45, 1.6);
          C.to(-0.28, 2, { delay: 1.8 });
          s.at('slide', 0.8);
          k.label('差 $\\frac13$', () => [1, G(0) + 1 / 6], { dir: 'right', size: 48, c: STRIP, gap: 16 }).show(0.4);
          s.at('calc', -0.4);
          C.to(0.2, 1.2);
          s.tex(() => {
            const c = num(C.v);
            const [one, zero] = c === '0' ? ['\\tfrac13', '0'] : C.v > 0 ? [`(\\tfrac13+${c})`, c] : [`(\\tfrac13${c})`, `(${c})`];
            return `\\green{${one}}-\\green{${zero}}=\\gold{\\tfrac13}`;
          }, [880, 570], { size: 56 }).show(0.4, { delay: 1 });
          s.at('same', -0.2);
          s.tex('\\displaystyle\\int_0^1\\blue{x^2}\\,dx=\\gold{\\tfrac13}', [290, 575], { size: 46 }).show(0.4);
          ar.pulse(0.9, { by: 1.6 });
          dif.pulse(0.9, { by: 1.8, delay: 0.9 });
          C.to(0, 1.2, { delay: 1.9 });
        },
        ask: { q: '潜艇也会倒车。倒车时速度是负的，速度曲线钻到横轴下面。直接求定积分，得到的是什么？', options: ['一共开过的路程', '离出发点多远（倒车会抵消）'], answer: 1, why: '横轴下面的面积算负的，倒回去的路会把前进的路抵掉。' },
      },
      {
        title: '倒车的陷阱',
        say: '看这艘船：[fwd]先前进{$\\frac43$|三分之四}；[rev]速度钻到横轴下面，倒车，又退了{$\\frac43$|三分之四}，回到原点；[again]再前进{$\\frac43$|三分之四}。[disp]直接积分，正负相抵，只剩{$\\frac43$|三分之四}，这叫位移。[path]题目要是问路程，就得把下面那块翻上来，三块全加，是 4。[back]所以船长不用看窗外：速度曲线下的面积，会告诉他开到了哪里。',
        draw(s) {
          const v = (t) => t * t - 4 * t + 3;
          const P = (t) => t ** 3 / 3 - 2 * t * t + 3 * t;
          const path = (t) => (t <= 1 ? P(t) : t <= 3 ? 8 / 3 - P(t) : 8 / 3 + P(t));
          const t = s.num(0, { min: 0, max: 4, step: 0.05, label: '时间 $t$', fmt: (u) => num(u) });
          const flip = s.num(0);
          const X = (p) => 330 + p * 360;
          s.at(0);
          sea(s, 215, () => 0).show(0.3);
          s.line([X(0), 172], [X(4 / 3), 172], { c: 'dim', w: 4 }).show(0.3);
          s.group([0, 4 / 3].map((p) => s.line([X(p), 160], [X(p), 184], { c: 'dim', w: 4 }))).show(0.3);
          s.label('$0$', [X(0), 172], { dir: 'left', size: 36, gap: 12 }).show(0.3);
          s.label('$\\frac43$', [X(4 / 3), 168], { dir: 'right', size: 48, gap: 12 }).show(0.3);
          sub(s, () => [X(P(t.v)), 105], 0.78, () => path(t.v) * 22).show(0.3);
          const g = s.plane({ x: [0, 4.25], y: [-1.35, 3.3], box: [60, 235, 720, 395], ticks: false, xstep: 1, ystep: 1 });
          g.show(0.4);
          s.group(g.label('$1$', [1, 0], { dir: 'dl', size: 34, c: 'dim', gap: 6 }), g.label('$3$', [3, 0], { dir: 'dr', size: 34, c: 'dim', gap: 6 }), g.label('$4$', [4, 0], { dir: 'down', size: 34, c: 'dim', gap: 6 })).show(0.4);
          const col = [AREA, BACK, AREA];
          [[0, 1], [1, 3], [3, 4]].forEach(([a, b], i) => {
            const w = i === 1 ? (u) => v(u) * (1 - 2 * flip.v) : v;
            g.area(w, [a, () => clamp(t.v, a, b)], { c: col[i], fill: 0.5 }).show(0.3);
          });
          g.curve(v, [0, 4.05], { c: CUR, w: 6 }).draw(0.9);
          g.dot(() => [t.v, v(t.v)], { c: 'ink', r: 11 }).show(0.3);
          s.label(() => `位移 $${num(P(t.v))}$`, [1030, 290], { size: 54 }).show(0.4);
          s.at('fwd', -0.1);
          t.to(1, 1.9, { ease: 'lin' });
          const tag = (tx, p, c, m, off) => { s.at(m, off); g.label(tx, p, { size: 48, c }).show(0.4); };
          tag('$+\\frac43$', [0.36, 0.75], 'ink', 'fwd', 1.9);
          s.at('rev', -0.1);
          t.to(3, Math.max(3, s.span('rev', 'again') - 0.9), { ease: 'lin' });
          s.at('rev', 3.2);
          const neg = g.label('$-\\frac43$', [2, -0.45], { size: 48, c: 'ink' });
          neg.show(0.4);
          s.at('again', -0.1);
          t.to(4, 1.7, { ease: 'lin' });
          tag('$+\\frac43$', [3.7, 0.62], 'ink', 'again', 1.7);
          s.at('disp', 0);
          s.tex('\\green{\\tfrac43}\\orange{-\\tfrac43}\\green{+\\tfrac43}=\\tfrac43', [1030, 370], { size: 52 }).show(0.5);
          s.at('path', 0.9);
          neg.hide(0.3);
          flip.to(1, 1.3);
          const pos = g.label('$\\frac43$', [2, 0.45], { size: 48, c: 'ink' });
          pos.show(0.4, { delay: 1.2 });
          s.at('path', 0.2);
          s.label(() => `路程 $${num(path(t.v))}$`, [1030, 480], { size: 54 }).show(0.4, { delay: 1.6 });
          s.tex('\\green{\\tfrac43}+\\orange{\\tfrac43}+\\green{\\tfrac43}=4', [1030, 560], { size: 52 }).show(0.4, { delay: 2.6 });
          s.at('back', 0);
          t.to(0, 1.2);
          t.to(4, 4.6, { delay: 1.4, ease: 'lin' });
        },
      },
    ],
  };
};
