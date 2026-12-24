// 黎曼猜想
export default ({ PI, range, lerp, clamp, rnd }) => {
  // 前 30 个非平凡零点的虚部
  const Z = [14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832, 52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158, 75.704691, 77.14484, 79.337375, 82.910381, 84.735493, 87.425275, 88.809111, 92.491899, 94.651344, 95.870634, 98.831194, 101.317851];
  const N = 10000;
  const isP = new Uint8Array(N + 1).fill(1);
  isP[0] = isP[1] = 0;
  for (let i = 2; i * i <= N; i++) if (isP[i]) for (let j = i * i; j <= N; j += i) isP[j] = 0;
  const cnt = new Uint16Array(N + 1);
  for (let i = 1; i <= N; i++) cnt[i] = cnt[i - 1] + isP[i];
  const pi = (x) => cnt[clamp(Math.floor(x), 0, N)];
  /** 对数积分，用收敛级数算 */
  const li = (x) => {
    if (x <= 1.01) return 0;
    const L = Math.log(x);
    let sum = 0.5772156649 + Math.log(L);
    let t = 1;
    for (let k = 1; k < 60; k++) {
      t *= L / k;
      sum += t / k;
    }
    return sum;
  };
  /** 切比雪夫函数 ψ：在素数幂处上台阶 */
  const psiAt = [];
  let acc = 0;
  for (let n = 0; n <= 60; n++) {
    if (n > 1) for (let p = 2; p <= n; p++) if (isP[p]) {
      let q = p;
      while (q < n) q *= p;
      if (q === n) acc += Math.log(p);
    }
    psiAt.push(acc);
  }
  const psi = (x) => psiAt[clamp(Math.floor(x), 0, 60)];
  /** 第 k 个零点（连同它的共轭）贡献的波：-2·Re(x^ρ/ρ) */
  const wave = (x, g, b = 0.5) => {
    const a = g * Math.log(x);
    return (-2 * x ** b * (b * Math.cos(a) + g * Math.sin(a))) / (b * b + g * g);
  };
  const smooth = (x) => x - Math.log(2 * PI) - 0.5 * Math.log(1 - 1 / (x * x));

  return {
    scenes: [
      {
        title: '数素数',
        say: '素数 [p]2、3、5、7、11，东一个，西一个，看上去毫无规律。[stair]我们来数一数：每碰到一个素数，就上一级台阶。[zoom]奇怪的是，退远了看，这些台阶变成了一条光滑的曲线。[li]有一个叫对数积分的公式，几乎和它贴在一起。[err]数到一百万，真实的个数是 78498，公式给出的大约是 78628，只差 130。',
        draw(s) {
          const X = s.num(Math.log(32));
          const g = s.plane({ x: [0, 1], y: [0, 1.08], box: [130, 60, 1060, 500], ticks: false, grid: false });
          const top = () => li(Math.exp(X.v)) * 1.02;
          s.at(0);
          g.draw(0.8);
          const ps = range(2, 32).filter((n) => isP[n]);
          const dots = ps.map((n) => g.dot([n / 32, 0], { c: 'gold', r: 9, label: String(n), dir: 'down', lab: { size: 26, c: 'gold' } }));
          s.at('p').group(dots).pop(0.3, { gap: 0.16 });
          s.at('stair');
          const st = g.curve((u) => pi(u * Math.exp(X.v)) / top(), [0, 1], { c: 'gold', w: 5, n: 900 });
          st.draw(2);
          s.at('zoom', -0.3).group(dots).hide(0.4);
          const xl = s.label(() => `数到 ${Math.round(Math.exp(X.v)).toLocaleString('en')}`, [1070, 600], { size: 34, c: 'dim' });
          xl.show();
          X.to(Math.log(10000), 3.6);
          s.at('li');
          const cv = g.curve((u) => li(u * Math.exp(X.v)) / top(), [0.0005, 1], { c: 'blue', w: 4 });
          cv.draw(1.4);
          g.label('$\\operatorname{li}(x)=\\int_0^x\\frac{\\dd t}{\\ln t}$', [0.5, 0.86], { c: 'blue', size: 42 }).show();
          s.at('err');
          s.group(st, cv).dim(0.3);
          s.group(s.label('数到 1,000,000', [900, 330], { size: 30, c: 'dim' }), s.label('真实个数  **78,498**', [900, 390], { size: 42, c: 'gold' })).show();
          s.label('公式给出  **78,628**', [900, 450], { size: 42, c: 'blue' }).show(0.4, { delay: s.span('err', 'end') * 0.55 });
        },
        ask: { q: '数到 $x$，公式的误差大概会有多大？', options: ['和 $x$ 是一个量级', '和 $\\sqrt x$ 差不多', '完全没有规律'], answer: 1, why: '一百万的平方根是 1000，而误差只有 130。黎曼猜想说的就是：误差始终压在平方根这个量级，最多再乘上一点对数。' },
      },
      {
        title: '一排零点',
        say: '误差从哪里来？1859 年，黎曼发现，答案藏在一个函数里，叫 [zeta]{$\\zeta$|泽塔}函数。它在复平面上有一串零点，[band]要紧的那些，都落在这条竖直的带子里。[pts]数学家把它们一个一个算出来，[line]结果全都排在正中间这条线上，实部正好是{$\\frac12$|二分之一}。',
        draw(s) {
          const g = s.plane({ x: [-0.55, 1.55], y: [0, 64], box: [90, 24, 560, 590], xstep: 0.5, ystep: 10, grid: false, xfmt: (v) => (v === 0.5 ? '½' : String(v).replace('-', '−')) });
          s.at(0.2);
          const year = s.label('1859', [640, 250], { size: 170, c: 'gold', weight: 700 });
          const who = s.label('黎曼，《论小于给定数值的素数个数》', [640, 400], { size: 44, c: 'dim' });
          year.show(0.8);
          who.show(0.8, { delay: 0.8 });
          s.at('zeta', -1).group(year, who).hide(0.4);
          s.at('zeta', -0.6);
          const z = s.tex('\\zeta(s)=\\sum_{n=1}^{\\infty}\\frac{1}{n^{s}}', [950, 170], { size: 58 });
          z.write(1.2);
          g.show(0.6, { delay: 0.6 });
          s.at('band');
          g.rect(0, 0, 1, 64, { c: 'violet', fill: 0.16, w: 2, glow: 0 }).show(0.6);
          g.label('临界带', [1.04, 58], { c: 'violet', size: 34, dir: 'right', gap: 4 }).show(0.6);
          s.at('pts');
          const pts = Z.slice(0, 14).map((y) => g.dot([0.5, y], { c: 'gold', r: 9 }));
          s.group(pts).pop(0.4, { gap: 0.2 });
          const names = Z.slice(0, 3).map((y, i) => s.tex(`\\tfrac12+${y.toFixed(4)}\\ldots\\, i`, [950, 330 + i * 70], { size: 40, c: 'gold' }));
          s.group(names).show(0.4, { gap: 0.6 });
          s.at('line');
          g.line([0.5, 0], [0.5, 64], { c: 'pink', w: 4 }).draw(1.4);
          s.label('实部都是 $\\frac12$', [950, 570], { c: 'pink', size: 42 }).show(0.5, { delay: 0.8 });
        },
      },
      {
        title: '零点会唱歌',
        say: '零点排在哪里，为什么要紧？[wave]因为每个零点，都贡献一列波。先从一条平滑的线开始，[sum]加上第一列波，第二列，第三列，[grow]一直加到第三十列。[steps]你看，台阶自己长出来了！[prime]每一级，都正好落在素数，或者素数的幂上。[redo]素数的位置，原来就写在这些零点里。',
        draw(s) {
          const K = s.num(0, { min: 0, max: 30, step: 1, label: '叠加几列波', fmt: (v) => String(Math.round(v)) });
          const g = s.plane({ x: [2, 32], y: [0, 33], box: [110, 40, 1100, 540], ystep: 10, xstep: 5, origin: false });
          const approx = (x) => {
            let y = smooth(x);
            for (let k = 0; k < 30; k++) {
              const w = clamp(K.v - k);
              if (w <= 0) break;
              y += w * wave(x, Z[k]);
            }
            return y;
          };
          s.at(0);
          g.show(0.6);
          const line = g.curve(approx, [2, 32], { c: 'blue', w: 5, n: 620 });
          s.at('wave');
          line.draw(1.4);
          const mini = [0, 1, 2].map((k) => s.path(() => range(121).map((i) => [200 + i * 2.6, 110 + k * 62 + wave(lerp(2, 32, i / 120), Z[k]) * 26]), { c: ['gold', 'pink', 'green'][k], w: 3.5 }));
          s.at('sum', -0.8).group(mini).draw(0.8, { gap: 0.7 });
          s.at('sum');
          K.to(3, 2.2, { ease: 'lin' });
          const lab = s.label(() => `${Math.round(K.v)} 列波`, [1080, 510], { size: 44, c: 'blue' });
          lab.show();
          s.at('grow').group(mini).hide(0.4);
          K.to(30, 3.2);
          s.at('steps');
          const real = g.curve(psi, [2, 31.99], { c: 'gold', w: 3, n: 900, a: 0.9 });
          real.draw(1.6);
          s.at('prime');
          const pp = [2, 3, 4, 5, 7, 8, 9, 11, 13, 16, 17, 19, 23, 25, 27, 29, 31];
          s.group(pp.map((n) => g.line([n, 0], () => [n, psi(n)], { c: 'pink', w: 2, dash: true, a: 0.7 }))).show(0.3, { gap: 0.06 });
          s.at('redo');
          real.dim(0.25);
          K.to(0, 0.9);
          K.to(30, 2.4, { delay: 1.1 });
        },
      },
      {
        title: '为什么是二分之一',
        say: '波能长多高，由零点的实部决定。[half]实部是{$\\frac12$|二分之一}，波的高度，就跟着{$\\sqrt{x}$|根号 x}走。[off]要是有一个零点，跑到了线外，[big]它的波会越长越高，把别的全都盖过去，素数的分布就会出现巨大的偏差。[rh]黎曼猜想说的就是：一个都没有跑出去。',
        draw(s) {
          const b = s.num(0.5, { min: 0.5, max: 0.95, step: 0.01, label: '这个零点的实部', fmt: (v) => v.toFixed(2) });
          const g = s.plane({ x: [1, 200], y: [-11, 11], box: [420, 60, 800, 540], ticks: false, grid: false });
          const h = s.plane({ x: [0, 1], y: [0, 40], box: [70, 60, 250, 520], ticks: false, grid: false, xstep: 0.5 });
          s.at(0);
          g.show(0.5);
          h.show(0.5);
          h.rect(0, 0, 1, 40, { c: 'violet', fill: 0.12, w: 1.5, glow: 0 }).show();
          h.line([0.5, 0], [0.5, 40], { c: 'pink', w: 3 }).show();
          h.label('$\\frac12$', [0.5, 0], { dir: 'down', size: 32, c: 'pink', gap: 6 }).show();
          s.group([Z[1], Z[2], Z[3], Z[4], Z[5]].map((y) => h.dot([0.5, y], { c: 'gold', r: 8 }))).show();
          const me = h.dot(() => [b.v, Z[0]], { c: 'gold', r: 12 });
          me.pop();
          const amp = (x, e) => (2 * x ** e) / 6;
          const w = g.curve((x) => amp(x, b.v) * Math.sin(Z[0] * Math.log(x)), [1, 200], { c: 'blue', w: 4, n: 700 });
          s.at('half', -0.8);
          w.draw(1.8);
          s.at('half', 0.6);
          const env = [g.curve((x) => amp(x, 0.5), [1, 200], { c: 'pink', w: 3 }), g.curve((x) => -amp(x, 0.5), [1, 200], { c: 'pink', w: 3 })];
          s.group(env).draw(1);
          g.label('$\\sqrt{x}$ 量级', [165, 7.4], { c: 'pink', size: 38, dir: 'up', bg: true }).show(0.5, { delay: 0.6 });
          s.at('off');
          me.color('red');
          me.pulse(0.8, { by: 1.7 });
          b.to(0.74, 1.6);
          s.at('big');
          w.color('red');
          b.to(0.86, 1.6);
          s.at('rh');
          b.to(0.5, 1.2);
          me.color('gold');
          w.color('blue');
          s.label('所有非平凡零点的实部都是 $\\frac12$', [820, 590], { size: 40, c: 'gold', bg: true }).show(0.5, { delay: 1 });
        },
      },
      {
        title: '走到了哪一步',
        say: ['人们验证过，[num]虚部不超过三万亿的零点，全都在这条线上。[coin]要是猜想成立，素数的起伏就小得像抛硬币：抛 N 次，正反面之差，大约只有{$\\sqrt N$|根号 N}。', '[proof]2026 年 11 月，出现了一份形式化证明，每一步都写成机器能检查的代码。[ok]第三方的机器核对，[pass]通过了；[wait]可是还没有经过同行评议，数学家也还在读懂它。[end2]眼下最准确的说法是：机器已经验证，人类还在理解。'],
        draw(s) {
          const g = s.plane({ x: [0, 400], y: [-46, 46], box: [90, 50, 1100, 380], ticks: false, grid: false });
          const M = 400;
          const walks = range(6).map((k) => {
            const R = rnd(k + 3);
            let y = 0;
            return range(M + 1).map((i) => [i, i ? (y += R() < 0.5 ? -1 : 1) : 0]);
          });
          s.at('num', -0.7);
          const big = s.label('$3\\times10^{12}$', [640, 230], { size: 120, c: 'gold' });
          big.pop();
          s.at('coin');
          big.hide(0.3);
          g.show(0.5);
          const paths = s.group(walks.map((w, k) => g.path(w, { c: ['blue', 'gold', 'green', 'violet', 'orange', 'lime'][k], w: 2.5, glow: 0 })));
          paths.draw(3, { gap: 0.15 });
          const e = [g.curve((x) => 2 * Math.sqrt(x), [0, 400], { c: 'pink', w: 4 }), g.curve((x) => -2 * Math.sqrt(x), [0, 400], { c: 'pink', w: 4 })];
          s.wait(1.4).group(e).draw(1.6);
          g.label('$\\pm2\\sqrt N$', [385, 40], { dir: 'up', size: 34, c: 'pink', gap: 2 }).show(0.5, { delay: 0.8 });
          const steps = [['机器核对', 'green', '通过'], ['同行评议', 'gold', '还没有完成'], ['人类读懂证明', 'gold', '正在进行']];
          const row = steps.map(([a, c, t], i) => {
            const x = 250 + i * 390;
            return [s.dot([x, 500], { c, r: 13 }), s.label(a, [x, 545], { size: 32 }), s.label(t, [x, 592], { size: 30, c })];
          });
          const link = [0, 1].map((i) => s.line([285 + i * 390, 500], [605 + i * 390, 500], { c: 'dim', w: 3 }));
          s.at('proof');
          paths.dim(0.18);
          s.group(e).dim(0.25);
          s.group(s.label('2026 年 11 月', [640, 185], { size: 40, c: 'dim', bg: true }), s.label('一份形式化证明', [640, 265], { size: 60, bg: true })).pop(0.6, { gap: 0.4 });
          s.at('ok').group(row[0].slice(0, 2)).show(0.5);
          s.at('pass');
          row[0][2].pop();
          row[0][0].pulse(0.8, { by: 1.8 });
          s.at('wait');
          link[0].draw(0.5);
          s.group(row[1]).show(0.5, { delay: 0.4 });
          s.wait(2);
          link[1].draw(0.5);
          s.group(row[2]).show(0.5, { delay: 0.4 });
          s.at('end2');
          row[0][0].pulse(1, { by: 1.8 });
          row[2][0].pulse(1, { by: 1.8, delay: 1.2 });
        },
      },
    ],
  };
};
