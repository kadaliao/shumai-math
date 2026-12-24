// 最大公因数与最小公倍数
// 核心画面：18×12 的地面，砖一点点变大，边长 6 正好铺满；两盏灯各闪各的，第 12 秒一起亮
export default ({ range, clamp }) => {
  const U = 34;
  const [FX, FY] = [70, 90];
  // 用边长 k 的砖铺 18×12 的地，铺不到的地方画成红色
  const floor = (ctx, c, k, o = {}) => {
    const { x = FX, y = FY, u = U, n = 1e9 } = o;
    const cols = Math.floor(18 / k);
    const rows = Math.floor(12 / k);
    const ok = 18 % k === 0 && 12 % k === 0;
    ctx.fillStyle = c('red', ok ? 0.05 : 0.38);
    ctx.fillRect(x, y, 18 * u, 12 * u);
    for (let i = 0; i < Math.min(cols * rows, Math.floor(n)); i++) {
      const tx = x + (i % cols) * k * u;
      const ty = y + Math.floor(i / cols) * k * u;
      ctx.fillStyle = '#0b1026';
      ctx.fillRect(tx, ty, k * u, k * u);
      ctx.fillStyle = c(ok ? 'gold' : 'blue', (i + Math.floor(i / cols) * (cols % 2 ? 0 : 1)) % 2 ? 0.5 : 0.32);
      ctx.fillRect(tx, ty, k * u, k * u);
      ctx.strokeStyle = c(ok ? 'gold' : 'blue');
      ctx.lineWidth = k > 1 ? 3 : 1.5;
      ctx.strokeRect(tx, ty, k * u, k * u);
    }
    ctx.strokeStyle = c('ink');
    ctx.lineWidth = 5;
    ctx.strokeRect(x, y, 18 * u, 12 * u);
  };
  // 两盏灯和下面的时间轴；T 是走到第几秒
  const lamps = (ctx, c, T, o = {}) => {
    const { y = 200, x = [400, 880], r = 88, L = 90, step = 30, ty = 470, upto = 36 } = o;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    [[4, 'red'], [6, 'blue']].forEach(([p, col], i) => {
      const since = T % p;
      const g = o.g ? o.g[i] : Math.max(0, 1 - since / 1.1);
      const grad = ctx.createRadialGradient(x[i], y, 10, x[i], y, r * 2);
      grad.addColorStop(0, c(col, 0.75 * g));
      grad.addColorStop(1, c(col, 0));
      ctx.fillStyle = grad;
      ctx.fillRect(x[i] - r * 2, y - r * 2, r * 4, r * 4);
      ctx.beginPath();
      ctx.arc(x[i], y, r, 0, 7);
      ctx.fillStyle = c(col, 0.12 + 0.85 * g);
      ctx.fill();
      ctx.strokeStyle = c(col);
      ctx.lineWidth = 6;
      ctx.stroke();
    });
    ctx.strokeStyle = c('dim');
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(L - 20, ty);
    ctx.lineTo(L + upto * step + 20, ty);
    ctx.stroke();
    ctx.font = '40px KaTeX_Main, serif';
    [[4, 'red', -1], [6, 'blue', 1]].forEach(([p, col, side]) => {
      for (let v = p; v <= upto; v += p) {
        if (T < v - 0.02) break;
        ctx.beginPath();
        ctx.arc(L + v * step, ty, 10, 0, 7);
        ctx.fillStyle = c(v % 12 === 0 ? 'gold' : col);
        ctx.fill();
        ctx.fillStyle = c(v % 12 === 0 ? 'gold' : col);
        ctx.fillText(String(v), L + v * step, ty + side * 48);
      }
    });
    if (o.g) return;
    ctx.beginPath();
    ctx.moveTo(L + Math.min(T, upto) * step, ty - 16);
    ctx.lineTo(L + Math.min(T, upto) * step, ty + 16);
    ctx.strokeStyle = c('ink');
    ctx.lineWidth = 5;
    ctx.stroke();
  };

  return {
    scenes: [
      {
        title: '地砖不许切',
        say: '给小房间铺地砖。地长 18，宽 12。[rule]砖要正方形，块块一样大，还不许切。[t5]边长 5 的试一试？[bad]不行，右边和下面都露出一条缝。[q]能正好铺满的砖里，最大的，边长是几？',
        draw(s) {
          const n = s.num(0);
          s.at(0);
          s.custom((ctx, { c }) => {
            ctx.fillStyle = c('dim', 0.12);
            ctx.fillRect(FX, FY, 18 * U, 12 * U);
            ctx.strokeStyle = c('ink');
            ctx.lineWidth = 5;
            ctx.strokeRect(FX, FY, 18 * U, 12 * U);
            ctx.strokeStyle = c('faint', 0.35);
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let i = 1; i < 18; i++) (ctx.moveTo(FX + i * U, FY), ctx.lineTo(FX + i * U, FY + 12 * U));
            for (let j = 1; j < 12; j++) (ctx.moveTo(FX, FY + j * U), ctx.lineTo(FX + 18 * U, FY + j * U));
            ctx.stroke();
          }).show(0.4);
          s.group(s.label('18', [FX + 9 * U, 46], { size: 56 }), s.label('12', [FX + 18 * U + 48, FY + 6 * U], { size: 56 })).show(0.4, { gap: 0.6, delay: 0.6 });
          s.at('rule');
          const r1 = s.label('正方形、一样大', [1020, 130], { size: 46 });
          const r2 = s.label('不许切！', [1020, 210], { size: 56, c: 'pink', weight: 700 });
          r1.show(0.4);
          r2.pop(0.5, { delay: 1.6 });
          s.at('t5');
          const five = s.custom((ctx, { c }) => {
            for (let i = 0; i < Math.floor(n.v); i++) {
              const [x, y] = [FX + (i % 3) * 5 * U, FY + Math.floor(i / 3) * 5 * U];
              ctx.fillStyle = c('blue', 0.45);
              ctx.fillRect(x, y, 5 * U, 5 * U);
              ctx.strokeStyle = c('blue');
              ctx.lineWidth = 4;
              ctx.strokeRect(x, y, 5 * U, 5 * U);
            }
          });
          five.show(0.1);
          n.to(6.5, 1.6, { ease: 'lin' });
          s.at('bad');
          s.group(s.rect(FX + 15 * U, FY, 3 * U, 12 * U, { c: 'red', w: 5, fill: 0.4 }), s.rect(FX, FY + 10 * U, 15 * U, 2 * U, { c: 'red', w: 5, fill: 0.4 })).show(0.4, { gap: 0.5 });
          s.at('q');
          s.label('最大是几？', [1020, 390], { size: 66, c: 'gold', weight: 700 }).pop();
        },
        ask: { q: '18×12 的地，正好铺满、不许切，正方形砖最大边长是几？', options: ['4', '6', '12，和宽一样长'], answer: 1, why: '砖的边长既要把 18 分完，又要把 12 分完。12 分不完 18，4 也分不完 18。' },
      },
      {
        title: '砖慢慢变大',
        say: '从小往大试。[k1]1，行。[k2]2，行。[k3]3，也行。[k4]4 呢？12 分得完，18 剩一条。[k6]6，两边都正好！[k7]再往上，一个也不行。[both]能铺满的 1、2、3、6，既是 18 的因数，又是 12 的因数，叫公因数。[max]最大的 6，就是最大公因数。',
        draw(s) {
          const k = s.num(1, { min: 1, max: 12, step: 1, label: '砖的边长', fmt: (v) => String(Math.round(v)) });
          const K = () => clamp(Math.round(k.v), 1, 12);
          s.at(0);
          s.custom((ctx, { c }) => floor(ctx, c, K(), { x: 90, y: 50, u: 31 })).show(0.4);
          s.label(() => `边长 **${K()}**`, [1010, 90], { size: 72, c: 'gold' }).show(0.4);
          const part = (N, y) => s.label(() => (N % K() ? `${N}：多出 ${N % K()}` : `${N}：正好 ${N / K()} 块`), [1010, y], { size: 50 }).show(0.4);
          part(18, 190);
          part(12, 260);
          const go = (m, v, off = -0.1) => {
            s.at(m, off);
            k.to(v, 0.02);
          };
          s.at('k1');
          go('k2', 2);
          go('k3', 3);
          go('k4', 4);
          go('k6', 6);
          s.at('k7');
          const T = s.span('k7', 'both') - 0.2;
          range(7, 13).forEach((v, i) => k.to(v, 0.02, { delay: (i * T) / 6 }));
          s.at('both', -0.1);
          k.to(6, 0.02);
          const row = (list, y, t) => s.group(s.label(t, [130, y], { size: 40, c: 'dim' }), list.map((v, i) => s.label(String(v), [260 + i * 88, y], { size: 54, font: 'serif' })));
          const A = [1, 2, 3, 6, 9, 18];
          const B = [1, 2, 3, 4, 6, 12];
          row(A, 490, '18 的').show(0.3, { gap: 0.05 });
          row(B, 568, '12 的').show(0.3, { gap: 0.05, delay: 0.5 });
          const ring = (list, y, v, c = 'gold') => s.circle([260 + list.indexOf(v) * 88, y], 31, { c, w: 5 });
          [1, 2, 3, 6].forEach((v, i) => s.group(ring(A, 490, v), ring(B, 568, v)).draw(0.4, { delay: 1.4 + i * 0.4 }));
          s.at('max');
          s.label('最大公因数：**6**', [1010, 528], { size: 56, c: 'gold' }).pop();
        },
      },
      {
        title: '两盏灯',
        say: '再看另一件事。红灯每 4 秒闪一下，蓝灯每 6 秒闪一下。[same]现在，它俩一起亮了。[go]接着各闪各的：4 秒，红的；6 秒，蓝的；8 秒，又是红的。[q]它俩下一次一起亮，是第几秒？',
        draw(s) {
          const T = s.num(0);
          const demo = (t, a) => Math.max(0, 1 - Math.abs(t - a - 0.3) / 0.7);
          s.at(0);
          s.custom((ctx, { c, t }) => lamps(ctx, c, T.v, t < s.marks.same ? { g: [demo(t, 1.7), demo(t, 3.5)] } : {})).show(0.4);
          s.group(s.label('每 4 秒', [400, 345], { size: 50, c: 'red' }), s.label('每 6 秒', [880, 345], { size: 50, c: 'blue' })).show(0.4, { gap: 1.2, delay: 0.6 });
          s.at('same');
          T.to(0, 0.02);
          T.to(1.5, 1.5, { ease: 'lin', delay: 0.1 });
          s.at('go');
          T.to(9.4, s.span('go', 'q') + 0.6, { ease: 'lin' });
          s.at('q', 0.8);
          s.label('? 秒', [640, 200], { size: 90, c: 'gold', weight: 700 }).pop();
        },
        ask: { q: '红灯每 4 秒、蓝灯每 6 秒闪一下。下一次一起亮是第几秒？', options: ['第 10 秒，4 + 6', '第 12 秒', '第 24 秒，4 × 6'], answer: 1, why: '第 24 秒也会一起亮，可是在它前面，第 12 秒就已经碰上一回了。' },
      },
      {
        title: '第一次碰上',
        say: '接着看。[run]10 秒，12 秒，一起亮了！[next]24 秒又一次，36 秒又一次，以后还多着呢。[list]12、24、36，既是 4 的倍数，又是 6 的倍数，叫公倍数。[min]头一个，12，就是最小公倍数。[no]没有最大的，因为永远等得到下一回。',
        draw(s) {
          const T = s.num(9.4);
          s.at(0);
          s.custom((ctx, { c }) => lamps(ctx, c, T.v)).show(0.3);
          s.group(s.label('每 4 秒', [400, 345], { size: 50, c: 'red' }), s.label('每 6 秒', [880, 345], { size: 50, c: 'blue' })).show(0.3);
          s.at(0.3);
          T.to(12, s.marks.run + 1.5, { ease: 'lin' });
          s.at('run', 1.8);
          const b = s.label('第 12 秒！', [640, 60], { size: 76, c: 'gold', weight: 700 });
          b.pop();
          s.at('next');
          b.hide(0.3);
          T.to(36, s.span('next', 'list') - 0.2, { ease: 'lin' });
          s.at('list');
          const rs = [12, 24, 36].map((v) => s.circle([90 + v * 30, 470], 22, { c: 'gold', w: 6 }));
          s.group(rs).draw(0.4, { gap: 0.6 });
          s.at('min');
          s.label('最小公倍数：**12**', [640, 590], { size: 60, c: 'gold' }).pop();
          rs[0].pulse(0.8, { by: 1.5 });
          s.at('no');
          s.label('…', [1228, 470], { size: 60, c: 'dim' }).show(0.4);
          T.to(48, 4, { ease: 'lin' });
        },
      },
      {
        title: '拆开就看见',
        say: '18 和 24，两个都想要，怎么找？拆开看。[a]18 是 6 乘 3，[b]24 是 6 乘 4。[g]两边都有的 6，就是最大公因数。[l]要凑一个数，两边都装得下，6 只用拿一次，再带上 3 和 4，[ans]72。[ck]72 里有 4 个 18，也有 3 个 24，正好。',
        draw(s) {
          const [cx, cy, d, r] = [440, 290, 130, 220];
          s.at(0);
          const A = s.circle([cx - d, cy], r, { c: 'green', w: 7, fill: 0.14 });
          const B = s.circle([cx + d, cy], r, { c: 'orange', w: 7, fill: 0.14 });
          s.group(A, B).draw(0.9, { gap: 0.3 });
          s.group(s.label('18', [cx - d - 195, 70], { size: 70, font: 'serif', c: 'green' }), s.label('24', [cx + d + 185, 70], { size: 70, font: 'serif', c: 'orange' })).show(0.4, { gap: 0.4 });
          const n3 = s.label('3', [cx - d - 90, cy], { size: 110, font: 'serif', c: 'green' });
          const n4 = s.label('4', [cx + d + 90, cy], { size: 110, font: 'serif', c: 'orange' });
          const n6 = s.label('6', [cx, cy], { size: 130, font: 'serif', c: 'gold' });
          s.at('a');
          s.group(n6, n3).pop(0.4, { gap: 0.5 });
          const e1 = s.tex('\\green{18}=\\gold{6}\\times\\green{3}', [1030, 90], { size: 70 });
          e1.show();
          s.at('b');
          n4.pop(0.4, { delay: 0.7 });
          n6.pulse(0.6, { by: 1.3 });
          const e2 = s.tex('\\orange{24}=\\gold{6}\\times\\orange{4}', [1030, 180], { size: 70 });
          e2.show();
          s.at('g');
          n6.pulse(0.8, { by: 1.5 });
          s.label('最大公因数 **6**', [1030, 300], { size: 52, c: 'gold' }).pop();
          s.at('l');
          const e3 = s.tex('\\gold{6}\\times\\green{3}\\times\\orange{4}', [1030, 420], { size: 78 });
          e3.show(0.4, { delay: 1.2 });
          n6.pulse(0.6, { by: 1.4, delay: 1.6 });
          s.group(n3, n4).pulse(0.6, { by: 1.4, gap: 0.5, delay: 3.2 });
          s.at('ans');
          s.label('最小公倍数 **72**', [1030, 520], { size: 52, c: 'pink' }).pop();
          s.at('ck');
          s.group(s.tex('72=\\green{18}\\times4', [250, 575], { size: 54 }), s.tex('72=\\orange{24}\\times3', [640, 575], { size: 54 })).show(0.4, { gap: 1.4 });
        },
      },
      {
        title: '该找哪一个',
        say: '最后分清楚。[cut]要把东西分光，不许剩，找因数，它不会比原来的数大；[meet]要等两件事碰到一起，找倍数，它不会比原来的数小。[fin]铺地砖，往小里找最大的；等闪灯，往大里找最小的。',
        draw(s) {
          const T = s.num(0);
          const k = s.num(1);
          s.at(0);
          s.line([640, 50], [640, 600], { c: 'faint', w: 3, dash: true }).draw(0.5);
          s.at('cut', -0.6);
          s.custom((ctx, { c }) => floor(ctx, c, [1, 2, 3, 6][clamp(Math.floor(k.v), 0, 3)], { x: 105, y: 80, u: 23 })).show(0.4);
          range(4).forEach((i) => k.to(i + 0.1, 0.02, { delay: 0.8 + i * 0.7 }));
          s.label('分光，不许剩', [312, 420], { size: 52, c: 'gold', weight: 700 }).show(0.4);
          s.at('meet', -0.4);
          s.custom((ctx, { c }) => lamps(ctx, c, T.v, { x: [830, 1090], y: 180, r: 62, L: 710, step: 36, ty: 320, upto: 12 })).show(0.4);
          T.to(12, 4, { ease: 'lin' });
          s.label('等着碰到一起', [960, 420], { size: 52, c: 'violet', weight: 700 }).show(0.4);
          s.at('fin');
          s.label('找**最大**公因数', [312, 520], { size: 56, c: 'gold' }).pop();
          s.at('fin', s.span('fin', 'end') * 0.5);
          s.label('找**最小**公倍数', [960, 520], { size: 56, c: 'violet' }).pop();
        },
      },
    ],
  };
};
