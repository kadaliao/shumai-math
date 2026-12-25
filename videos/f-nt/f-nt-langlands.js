// 朗兰兹纲领
// 核心画面：一行是方程在每个质数下的解数，一行是模形式的系数，抬高 1 格就完全重合
export default ({ PI, TAU, range, lerp, clamp }) => {
  const isPrime = (n) => n > 1 && range(2, Math.floor(Math.sqrt(n)) + 1).every((d) => n % d);
  const primes = (a, b) => { const out = []; for (let n = a; n <= b; n++) if (isPrime(n)) out.push(n); return out; };
  const count = (f, p) => { let n = 0; for (let x = 0; x < p; x++) if (((f(x) % p) + p) % p === 0) n++; return n; };
  const quad = (x) => x * x + 1;
  const cubic = (x) => x * x * x - x - 1;

  /* 模形式 g = q∏(1−qⁿ)(1−q²³ⁿ) 的系数 */
  const count3 = {};
  const N = 1000;
  const A = new Array(N + 1).fill(0);
  A[1] = 1;
  for (let n = 1; n <= N; n++) for (const k of [n, 23 * n]) for (let i = N; i >= k; i--) A[i] -= A[i - k];

  const KIND = { 0: 'dim', 1: 'blue', 2: 'gold', 3: 'gold' };
  /** 质数小牌，按除以 m 的余数分堆。u：0 排成几行，1 分好堆 */
  const tiles = (s, { list, f, m, u, base = 560, box = [60, 1220] }) => {
    const info = list.map((p) => ({ p, k: count(f, p) }));
    const memo = {};
    const place = (M) => (memo[M] ??= (() => {
      const cols = [...new Set(info.map((t) => t.p % M))].sort((a, b) => a - b);
      const h = {};
      const w = Math.min(M <= 4 ? 400 : 170, (box[1] - box[0]) / cols.length);
      const deep = Math.max(...cols.map((c) => info.filter((t) => t.p % M === c).length));
      const per = w > 200 ? 5 : w > 130 ? 2 : 1;
      const sz = Math.min(76, (w - 12) / per, 400 / Math.ceil(deep / per));
      const x0 = (box[0] + box[1]) / 2 - (w * cols.length) / 2;
      const pos = info.map((t) => {
        const c = t.p % M;
        const i = (h[c] = (h[c] ?? -1) + 1);
        const ci = cols.indexOf(c);
        return [x0 + w * (ci + 0.5) + ((i % per) - (per - 1) / 2) * sz, base - (Math.floor(i / per) + 0.5) * sz, sz];
      });
      const mixed = cols.filter((c) => new Set(info.filter((t) => t.p % M === c).map((t) => t.k)).size > 1);
      return { cols, w, x0, pos, mixed };
    })());
    const per = 12;
    const row = info.map((t, i) => [640 + ((i % per) - (per - 1) / 2) * 74, 190 + Math.floor(i / per) * 74, 62]);
    const seen = s.num(0);
    const body = s.custom((ctx, { c }) => {
      const a = place(Math.floor(m.v));
      const b = place(Math.ceil(m.v));
      const e = m.v - Math.floor(m.v);
      info.forEach((t, i) => {
        const al = clamp(seen.v - i);
        if (al <= 0) return;
        const q = [0, 1, 2].map((j) => lerp(row[i][j], lerp(a.pos[i][j], b.pos[i][j], e), u.v));
        const z = q[2] - 5;
        ctx.beginPath();
        ctx.roundRect(q[0] - z / 2, q[1] - z / 2, z, z, 8);
        ctx.fillStyle = c(KIND[t.k], (t.k ? 0.62 : 0.2) * al);
        ctx.fill();
        ctx.strokeStyle = c(KIND[t.k], 0.9 * al);
        ctx.lineWidth = 2;
        ctx.stroke();
        if (z > 27) {
          ctx.fillStyle = c('ink', al);
          ctx.font = `600 ${Math.round(z * (t.p > 99 ? 0.4 : 0.46))}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(t.p), q[0], q[1] + 1);
        }
      });
      if (u.v > 0.6 && e < 0.02) {
        const al = clamp((u.v - 0.6) / 0.4);
        a.cols.forEach((r, i) => {
          const x = a.x0 + a.w * (i + 0.5);
          ctx.fillStyle = c('dim', al);
          const fs = Math.min(34, a.w * 0.62);
          ctx.font = `500 ${fs}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(a.w > 160 ? `余 ${r}` : String(r), x, base + 34);
          ctx.fillRect(x - a.w * 0.46, base + 4, a.w * 0.92, 3);
        });
      }
    });
    return { body, seen, place, n: info.length };
  };

  /* 模形式的大小 |g|·√y，画在圆盘上，圆心是对称中心 1/2 + i/(2√23)。先用对称性把点搬到高处再算 */
  let cache = null;
  const portrait = () => {
    if (cache || typeof document === 'undefined') return cache;
    const S = 560;
    const cv = document.createElement('canvas');
    cv.width = cv.height = S;
    const g = cv.getContext('2d');
    const im = g.createImageData(S, S);
    const size = (x, y) => {
      for (let i = 0; i < 60; i++) {
        x -= Math.round(x);
        const r = 23 * (x * x + y * y);
        if (r < 0.9999) {
          x = -x / r;
          y /= r;
          continue;
        }
        const X = x < 0 ? x + 1 : x;
        const [a, b] = [46 * X - 23, 46 * y];
        const q = a * a + b * b;
        if (q >= 23 * 0.9999) break;
        [x, y] = [((23 * X - 12) * a + 23 * y * b) / q, (23 * y * a - (23 * X - 12) * b) / q];
      }
      const R = Math.exp(-TAU * y);
      let sum = -TAU * y + 0.5 * Math.log(y);
      for (const k of [1, 23]) {
        const [cr, ci] = [R ** k * Math.cos(TAU * k * x), R ** k * Math.sin(TAU * k * x)];
        let [a, b] = [cr, ci];
        for (let n = 0; n < 260 && a * a + b * b > 1e-7; n++) {
          sum += 0.5 * Math.log((1 - a) ** 2 + b * b);
          [a, b] = [a * cr - b * ci, a * ci + b * cr];
        }
      }
      return sum;
    };
    const y0 = 1 / (2 * Math.sqrt(23));
    const V = [];
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const u = ((i + 0.5) / S) * 2 - 1;
      const v = 1 - ((j + 0.5) / S) * 2;
      const r2 = u * u + v * v;
      if (r2 > 0.99) continue;
      const d = (1 - u) ** 2 + v * v;
      V.push([j * S + i, size(0.5 - (2 * v * y0) / d, ((1 - r2) * y0) / d)]);
    }
    V.sort((a, b) => a[1] - b[1]);
    const stops = [[10, 8, 34], [64, 40, 150], [186, 66, 168], [255, 146, 120], [255, 226, 140]];
    V.forEach(([at, v], i) => {
      const e = (i / V.length) * 3.999;
      const n = Math.floor(e);
      const band = 0.74 + 0.26 * Math.abs(Math.cos(v * 5));
      im.data.set([0, 1, 2].map((q) => lerp(stops[n][q], stops[n + 1][q], e - n) * band).concat(255), at * 4);
    });
    g.putImageData(im, 0, 0);
    return (cache = cv);
  };

  const LIST = primes(2, 67).filter((p) => p !== 23);
  /** 上面一行：解的个数；下面一行：系数。k 是下面抬高几格，j 是两行合拢 */
  const rows = (s, { k, j, y1 = 250, y2 = 470, h = 44 }) => {
    const X = (i) => 640 + (i - (LIST.length - 1) / 2) * 64;
    const base = s.custom((ctx, { c }) => {
      LIST.forEach((p, i) => {
        const n = count(cubic, p);
        ctx.fillStyle = c('dim', 0.6);
        ctx.fillRect(X(i) - 24, y1, 48, 3);
        for (let q = 0; q < n; q++) {
          ctx.fillStyle = c(KIND[n], 0.6);
          ctx.fillRect(X(i) - 22, y1 - (q + 1) * h + 2, 44, h - 4);
        }
        ctx.fillStyle = c('dim', 1);
        ctx.font = '500 26px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(p), X(i), y1 + 26);
      });
    });
    const low = s.custom((ctx, { c }) => {
      const y0 = lerp(y2, y1, j.v);
      ctx.strokeStyle = c('dim', 0.55 * (1 - j.v));
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(X(0) - 30, y0);
      ctx.lineTo(X(LIST.length - 1) + 30, y0);
      ctx.stroke();
      LIST.forEach((p, i) => {
        const y = y0 - (A[p] + k.v) * h;
        ctx.fillStyle = c('pink', 0.22 * (1 - j.v));
        ctx.fillRect(X(i) - 22, Math.min(y, y0), 44, Math.abs(y - y0));
        ctx.fillStyle = c('pink', 1);
        ctx.fillRect(X(i) - 26, y - 4, 52, 8);
      });
    });
    return { base, low };
  };

  return {
    scenes: [
      {
        title: '看余数就知道',
        say: '拿一道小题：{$x^2+1$|x 的平方加 1}，能不能被质数 p 整除？[five]p 是 5，把 x 从 0 试到 4，有两个能行。[seven]p 是 7，一个也不行。[line]质数一个一个试下去，有的有两个解，有的没有。[sort]按除以 4 的余数，分成两堆：[ok]余 1 的，全有两个；余 3 的，全没有！不用试，看余数就知道答案。',
        draw(s) {
          s.at(0.05);
          const f = s.tex('x^2+1', [640, 76], { size: 76 });
          f.show(0.5);
          const table = (p, y, col) => {
            const X = (i) => 640 + (i - (p - 1) / 2) * 104 + 60;
            const x0 = X(0) - 130;
            return s.group(
              s.label(`p = ${p}`, [x0 - 70, y + 54], { size: 42, c: col }),
              range(p).map((i) => s.tex(String(i), [X(i), y], { size: 44, c: 'dim' })),
              range(p).map((i) => s.tex(String(quad(i)), [X(i), y + 60], { size: 50, c: quad(i) % p ? 'ink' : 'gold' })),
              range(p).map((i) => (quad(i) % p ? s.label('✗', [X(i), y + 120], { size: 36, c: 'dim' }) : s.label('✓', [X(i), y + 120], { size: 46, c: 'gold' }))),
            );
          };
          s.at('five', -0.3);
          const a = table(5, 190, 'ink');
          a.show(0.3, { gap: 0.09 });
          s.at('seven', -0.2);
          const b = table(7, 430, 'ink');
          b.show(0.3, { gap: 0.05 });
          s.at('line', -0.3);
          s.group(a, b).hide(0.3);
          const m = s.num(4);
          const u = s.num(0);
          const T = tiles(s, { list: primes(3, 113), f: quad, m, u, base: 540 });
          T.body.show(0.1);
          T.seen.to(T.n + 1, 2.2, { ease: 'lin' });
          const key = s.group(s.label('两个解', [1010, 76], { size: 36, c: 'gold' }), s.label('没有解', [1160, 76], { size: 36, c: 'dim' }));
          key.show(0.4, { delay: 0.4 });
          s.at('sort');
          u.to(1, 1.6);
          s.at('ok', 0.5);
          T.body.pulse(0.9, { by: 1.04 });
        },
      },
      {
        title: '余数失灵了',
        say: '换一道难一点的：{$x^3-x-1$|x 的立方，减 x，减 1}。[c]这回，有的质数没有解，有的 1 个，有的 3 个。[m4]按除以 4 的余数分，颜色全混在一起；[m12]除以 12，还是混的；[more]除以 20，除以 30，照样分不开。余数这一招，彻底失灵了。',
        draw(s) {
          s.at(0.05);
          s.tex('x^3-x-1', [330, 70], { size: 72 }).show(0.5);
          const m = s.num(4, { min: 2, max: 30, step: 1, label: '除以几', fmt: (v) => String(Math.round(v)) });
          const u = s.num(0);
          const T = tiles(s, { list: primes(3, 199).filter((p) => p !== 23), f: cubic, m, u, base: 566 });
          T.body.show(0.1);
          T.seen.to(T.n + 1, 2.6, { ease: 'lin', delay: 0.6 });
          s.at('c', 0.8);
          s.group(s.label('没有解', [760, 70], { size: 36, c: 'dim' }), s.label('1 个', [900, 70], { size: 36, c: 'blue' }), s.label('3 个', [1010, 70], { size: 36, c: 'gold' })).show(0.4, { gap: 0.6 });
          s.label('23 要另算，没放进来', [1130, 124], { size: 26, c: 'dim' }).show(0.4, { delay: 2 });
          s.at('m4', -0.1);
          u.to(1, 1.2);
          const mix = s.label(() => { const q = T.place(Math.round(m.v)); return `除以 ${Math.round(m.v)}：${q.cols.length} 堆里，${q.mixed.length} 堆混色`; }, [330, 140], { size: 36, c: 'pink' });
          mix.show(0.4, { delay: 1 });
          s.at('m12', -0.1);
          m.to(12, 1.6);
          s.at('more', -0.1);
          m.to(20, 1.2);
          m.to(30, 1.5, { delay: 1.6 });
          mix.pulse(0.8, { by: 1.15, delay: 3.4 });
        },
        ask: { q: '再找一个更巧的除数，能不能让每一堆都只有一种颜色？', options: ['能，只是还没找到', '不能，哪个除数都不行'], answer: 1, why: '数学家已经证明：没有哪个除数能做到。规律藏在别的地方。' },
      },
      {
        title: '另一个世界',
        say: '规律藏在一个毫不相干的地方。写一个无穷长的乘积，乘开，[coef]读出每一项前面的系数：1，负 1，负 1，0，0，又是 1。[pic]再把它的大小画成一张图：[turn]转半圈，和自己重合；[flip]翻过来，也重合；越往边上，花纹越密。[name]对称到这种程度的函数，叫做模形式。',
        draw(s) {
          const c0 = [960, 320];
          const R = 270;
          s.at(0.05);
          s.tex('g=q\\prod_{n\\ge1}(1-q^n)(1-q^{23n})', [335, 130], { size: 46 }).draw(1.6);
          s.at('coef', -0.4);
          const L = range(1, 11);
          const X = (i) => 62 + i * 61;
          s.group(
            L.map((n, i) => s.tex(`q^{${n}}`, [X(i), 260], { size: 32, c: 'dim' })),
          ).show(0.3, { gap: 0.1 });
          const nums = L.map((n, i) => s.tex(String(A[n]), [X(i), 330], { size: 38, c: 'pink' }));
          s.group(nums).pop(0.35, { gap: 0.45 });
          const ang = s.num(0);
          const fl = s.num(1);
          const pic = s.custom((ctx, { c }) => {
            const im = portrait();
            if (!im) return;
            const put = (al, turn, flip) => {
              ctx.save();
              ctx.globalAlpha *= al;
              ctx.translate(...c0);
              ctx.rotate(turn);
              ctx.scale(flip, 1);
              ctx.drawImage(im, -R, -R, 2 * R, 2 * R);
              ctx.restore();
            };
            put(1, 0, 1);
            if (Math.abs(Math.sin(ang.v)) > 1e-3 || fl.v < 0.999) put(0.6, ang.v, fl.v);
            ctx.beginPath();
            ctx.arc(c0[0], c0[1], R + 1, 0, TAU);
            ctx.strokeStyle = c('violet', 0.8);
            ctx.lineWidth = 3;
            ctx.stroke();
          });
          s.at('pic', -0.4);
          pic.show(0.8);
          s.at('turn', -0.1);
          ang.to(PI, 1.8);
          s.at('flip', -0.1);
          ang.set?.(0);
          fl.to(-1, 1.5);
          s.at('name');
          s.label('模形式', [345, 470], { size: 76, c: 'gold', weight: 700 }).show(0.5, { delay: Math.max(0.6, s.span('name', 'end') * 0.6) });
        },
      },
      {
        title: '两行数对上了',
        say: '把两串数摆在一起。[top]上面，是那道难题在每个质数下的解数；[bot]下面，是模形式里，排在质数位置上的系数。[lift]把下面每个数都加上 1，[match]完全重合！[all]1000 以内的质数，一个不差。[why]一边在解方程，一边在画对称的图，互不相干，却报出了同一串数。',
        draw(s) {
          const k = s.num(0, { min: 0, max: 2, step: 0.05, label: '下面一行抬高几格', fmt: (v) => v.toFixed(1).replace('.0', '') });
          const j = s.num(0);
          s.at(0.05);
          const r = rows(s, { k, j });
          r.base.show(0.5);
          const t1 = s.tex('x^3-x-1\\text{ 的解数}', [210, 56], { size: 40 });
          s.at('top', 0.3);
          t1.show(0.4);
          s.at('bot', -0.3);
          r.low.show(0.5);
          const t2 = s.label('模形式的系数', [178, 590], { size: 38, c: 'pink' });
          t2.show(0.4, { delay: 0.4 });
          s.at('lift', -0.1);
          k.to(1, 1.2);
          const plus = s.tex('+1', [640, 590], { size: 60, c: 'pink' });
          plus.pop(0.4, { delay: 0.3 });
          s.at('match', -0.7);
          j.to(1, 0.8);
          s.group(t2, plus).hide(0.3);
          s.at('match', 0.3);
          r.low.pulse(0.7, { by: 1.05 });
          s.tex('\\text{解数}=\\pink{a_p}+1', [640, 56], { size: 56 }).show(0.4);
          s.at('all', -0.2);
          const P = primes(2, 1000).filter((p) => p !== 23 && count(cubic, p) === A[p] + 1);
          const n = s.num(0);
          s.custom((ctx, { c }) => {
            P.forEach((p, i) => {
              const al = clamp(n.v - i);
              if (!al) return;
              const q = count3[p] ?? (count3[p] = count(cubic, p));
              ctx.fillStyle = c(q ? (q === 1 ? 'blue' : 'gold') : 'dim', al * (q ? 0.8 : 0.4));
              ctx.fillRect(90 + (i % 56) * 19.7, 380 + Math.floor(i / 56) * 24, 15, 18);
            });
          }).show(0.1);
          n.to(P.length + 1, 2.4, { ease: 'lin' });
          s.label(() => `${Math.min(P.length, Math.floor(n.v))} 个质数，全部对上`, [640, 500], { size: 44, c: 'green' }).show(0.4);
          s.label('23 另算', [1180, 560], { size: 26, c: 'dim' }).show(0.4, { delay: 1 });
          s.at('why', 2.4);
          r.low.pulse(0.8, { by: 1.06 });
        },
      },
      {
        title: '两岸之间',
        say: '1967 年，朗兰兹写信给韦伊：这不是巧合。[left]一岸是方程的对称，[right]一岸是函数的对称，左岸的每一种，右岸都该有搭档。[b1]{$x^2+1$|x 平方加 1}这座桥早就有了，叫类域论；[b2]{$x^3-x-1$|x 立方减 x 减 1}这座，你刚刚看见；[b3]椭圆曲线那座，怀尔斯 1995 年修通了关键的一段，费马大定理就此证完。',
        draw(s) {
          const land = (side) => {
            const X = (x) => (side ? 1280 - x : x);
            return s.poly([[-10, 40], [250, 40], [318, 130], [296, 260], [350, 380], [300, 500], [330, 630], [-10, 630]].map(([x, y]) => [X(x), y]), { c: side ? 'pink' : 'gold', w: 3, fill: 0.1 });
          };
          const bridge = (y, col, o = {}) => {
            const top = (t) => [lerp(330, 950, t), y - 74 * Math.sin(PI * t)];
            const deck = s.path(range(41).map((i) => top(i / 40)), { c: col, w: 9, ...o });
            const legs = range(1, 8).map((i) => { const [x, v] = top(i / 8); return s.line([x, v + 6], [x, y + 20], { c: col, w: 3, glow: 0 }); });
            return { deck, legs };
          };
          s.at(0.1);
          s.label('1967', [640, 90], { size: 88, c: 'ink', weight: 700 }).show(0.5).hide(0.4, { delay: Math.max(3, s.span('start', 'b1') - 0.8) });
          const water = s.custom((ctx, { c, t }) => {
            for (let i = 0; i < 7; i++) {
              ctx.beginPath();
              for (let x = 350; x <= 930; x += 10) {
                const y = 170 + i * 72 + 5 * Math.sin(x * 0.03 + i * 1.7 + t * 1.2);
                x === 350 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
              }
              ctx.strokeStyle = c('blue', 0.16);
              ctx.lineWidth = 3;
              ctx.stroke();
            }
          });
          water.show(0.8);
          const l = land(0);
          const r = land(1);
          s.group(l, r).show(0.6, { delay: 0.6 });
          s.at('left', -0.1);
          s.label('方程的对称', [150, 90], { size: 38, c: 'gold' }).show(0.4);
          l.pulse(0.8, { by: 1.3 });
          s.at('right', -0.1);
          s.label('函数的对称', [1130, 90], { size: 38, c: 'pink' }).show(0.4);
          r.pulse(0.8, { by: 1.3 });
          const items = [
            ['b1', 245, s.tex('x^2+1', [160, 245], { size: 48 }), s.label('除以 4 的余数', [1120, 245], { size: 36 }), '类域论', 'green'],
            ['b2', 395, s.tex('x^3-x-1', [160, 395], { size: 48 }), s.label('模形式 g', [1120, 395], { size: 38 }), '解数 = 系数 + 1', 'green'],
            ['b3', 555, s.label('椭圆曲线', [160, 555], { size: 42 }), s.label('模形式', [1120, 555], { size: 38 }), '1995：费马大定理', 'green'],
          ];
          items.forEach(([mark, y, a, b, name, col]) => {
            s.at(mark, -0.1);
            a.show(0.4);
            const B = bridge(y, col);
            B.deck.draw(1.4, { delay: 0.3 });
            s.group(B.legs).show(0.2, { gap: 0.16, delay: 0.5 });
            b.show(0.4, { delay: 1.5 });
            s.label(name, [640, y + 4], { size: 36, c: col, bg: true }).show(0.4, { delay: 1.7 });
          });
        },
      },
      {
        title: '修到哪儿了',
        say: '整座桥修到哪儿了？[loc]局部的版本，函数域的版本，对最基本的一类群，都已经证明。[geo]几何的版本，2024 年，九位数学家公布了证明。[num]而我们最熟悉的整数这边，除了最矮的一层，大部分河面还空着。[fin]方程的账，和对称的账，记的是同一件事：这就是朗兰兹纲领。',
        draw(s) {
          const Y = [110, 240, 370, 500];
          const name = ['局部域', '函数域', '几何版本', '整数这边'];
          const note = ['已证明', '已证明', '2024 年公布', '远没有修完'];
          const span = (y, p, col, dash) => s.path(range(41).map((i) => [lerp(360, 860, (i / 40) * p), y + 22 - 56 * Math.sin(PI * (i / 40) * p)]), { c: col, w: dash ? 4 : 9, dash, glow: dash ? 0 : undefined });
          s.at(0.05);
          const ghosts = Y.map((y) => span(y, 1, 'dim', true));
          s.group(ghosts).draw(0.8, { gap: 0.15 });
          const names = name.map((w, i) => s.label(w, [200, Y[i]], { size: 46 }));
          s.group(names).show(0.4, { gap: 0.2, delay: 0.3 });
          const done = (i, p, col, delay = 0) => {
            const b = span(Y[i], p, col);
            b.draw(1.2, { delay });
            const t = s.label(note[i], [1050, Y[i]], { size: 42, c: col });
            t.show(0.4, { delay: delay + 0.9 });
            return [b, t];
          };
          s.at('loc');
          const all = [done(0, 1, 'green'), done(1, 1, 'green', 1.3)];
          s.at('geo');
          all.push(done(2, 1, 'green'));
          s.at('num', 0.4);
          all.push(done(3, 0.22, 'pink', 0.6));
          s.at('fin', -0.4);
          s.group(all, ghosts, names).hide(0.4);
          const k = s.num(0);
          const j = s.num(0);
          const r = rows(s, { k, j, y1: 320, y2: 520, h: 62 });
          r.base.show(0.4, { delay: 0.3 });
          r.low.show(0.4, { delay: 0.5 });
          k.to(1, 0.9, { delay: 1.4 });
          j.to(1, 0.9, { delay: 2.5 });
          s.label('两本账，记的是同一件事', [640, 480], { size: 54, c: 'gold', weight: 700 }).show(0.5, { delay: 3.4 });
        },
      },
    ],
  };
};
