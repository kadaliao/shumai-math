// 负数的初步认识
// 核心画面：温度计掉到 0 还在往下掉；把温度计放倒，就成了一条有左有右的数轴
export default ({ range, clamp, lerp, PI }) => {
  const sgn = (v) => (v < 0 ? `−${-v}` : String(v));
  // 温度计：o 是 0 度的位置，u 是一格的长度，th 是转过的角（0 竖着，PI/2 放倒）
  const therm = (ctx, c, T, o = {}) => {
    const { at = [330, 320], u = 26, th = 0, lo = -10, hi = 10, every = 5, a = 1, size = 40, side = 1, bulb = 1 } = o;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(at[0], at[1]);
    ctx.rotate(th);
    const w = 20;
    ctx.lineJoin = 'round';
    // 玻璃管
    ctx.strokeStyle = c('ink');
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(-w, -hi * u - 30, 2 * w, (hi - lo) * u + 60, w);
    ctx.stroke();
    // 红线
    ctx.fillStyle = c(T < 0 ? 'blue' : 'red');
    ctx.fillRect(-w + 8, -T * u, 2 * w - 16, (T - lo) * u + 24);
    if (bulb > 0.01) {
      ctx.globalAlpha = a * bulb;
      ctx.beginPath();
      ctx.arc(0, -lo * u + 40, 34, 0, 7);
      ctx.fill();
      ctx.stroke();
      ctx.globalAlpha = a;
    }
    // 刻度
    for (let v = lo; v <= hi; v++) {
      const big = v % every === 0;
      ctx.strokeStyle = c(v === 0 ? 'gold' : 'dim');
      ctx.lineWidth = v === 0 ? 7 : big ? 4 : 2.5;
      ctx.beginPath();
      ctx.moveTo(side * (w + 6), -v * u);
      ctx.lineTo(side * (w + (big ? 34 : 20)), -v * u);
      ctx.stroke();
    }
    ctx.restore();
    // 数字不跟着转
    ctx.save();
    ctx.globalAlpha = a;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${size}px KaTeX_Main, serif`;
    for (let v = lo; v <= hi; v++) {
      if (v % every) continue;
      const X = side * (w + 34 + size * 0.85);
      const Y = -v * u;
      ctx.fillStyle = c(v === 0 ? 'gold' : v < 0 ? 'blue' : 'red');
      ctx.fillText(o.text ? o.text(v) : sgn(v), at[0] + X * Math.cos(th) - Y * Math.sin(th), at[1] + X * Math.sin(th) + Y * Math.cos(th));
    }
    ctx.restore();
  };

  return {
    scenes: [
      {
        title: '掉到 0 还在掉',
        say: '冬天的夜里，温度计一直往下掉。[d5]5 度，[d3]3 度，[d0]0 度，不能再低了吧？[below]咦，它还在掉！[q]0 的下面，明明还有格子。可我们学过的数里，0 最小。这些格子，该写什么数呢？',
        draw(s) {
          const T = s.num(8);
          s.at(0);
          s.custom((ctx, { c }) => therm(ctx, c, T.v, { at: [440, 310], u: 24, text: (v) => (v < 0 ? '?' : String(v)), size: 48 })).show(0.4);
          s.custom((ctx, { t, c }) => {
            for (let i = 0; i < 26; i++) {
              const x = (i * 197 + 30 * Math.sin(t * 0.6 + i)) % 1280;
              const y = (i * 131 + t * (38 + (i % 5) * 9)) % 640;
              if (Math.abs(x - 470) < 110) continue;
              ctx.beginPath();
              ctx.arc(x, y, 3 + (i % 3), 0, 7);
              ctx.fillStyle = c('ink', 0.45);
              ctx.fill();
            }
          }).show(0.6);
          const big = s.label(() => (T.v > -0.4 ? `${Math.max(0, Math.round(T.v))} 度` : '？'), [860, 270], { size: 150, c: 'red', weight: 700 });
          big.show(0.4);
          s.at('d5', -0.7);
          T.to(5, 0.8);
          s.at('d3', -0.6);
          T.to(3, 0.7);
          s.at('d0', -0.6);
          T.to(0, 0.8);
          s.at('below');
          T.to(-5, 1.8);
          big.color('blue', 0.6);
          s.at('q');
          s.rect(368, 342, 200, 232, { c: 'pink', w: 5, dash: true }).draw(0.8);
          s.label('写什么？', [860, 450], { size: 68, c: 'pink', weight: 700 }).pop(0.5, { delay: 5 });
        },
      },
      {
        title: '戴上小横杠',
        say: '办法很简单：前面加一道小横杠。[m]0 下面 5 格，写成 {−5|负五}，读作负五，它是负数。[up]0 上面 5 格，还是 5，也可以写成 {+5|正五}，它是正数。[zero]0 站在正中间，两边都不算，它是分界线。',
        draw(s) {
          const T = s.num(-5);
          s.at(0);
          s.custom((ctx, { c }) => therm(ctx, c, T.v, { at: [330, 310], u: 24, size: 48 })).show(0.4);
          s.at('m');
          const m = s.label('−5', [740, 430], { size: 150, font: 'serif', c: 'blue' });
          m.pop();
          s.arrow([640, 430], [478, 430], { c: 'blue', w: 5 }).draw(0.5);
          s.label('负五', [930, 430], { size: 56, c: 'blue' }).show(0.4, { delay: 1.6 });
          s.label('负数', [1110, 430], { size: 64, c: 'blue', weight: 700 }).pop(0.4, { delay: 2.8 });
          s.at('up');
          T.to(5, 1.2);
          s.label('+5', [740, 190], { size: 150, font: 'serif', c: 'red' }).pop(0.5, { delay: 0.8 });
          s.arrow([640, 190], [478, 190], { c: 'red', w: 5 }).draw(0.5, { delay: 0.8 });
          s.label('正五', [930, 190], { size: 56, c: 'red' }).show(0.4, { delay: 2 });
          s.label('正数', [1110, 190], { size: 64, c: 'red', weight: 700 }).pop(0.4, { delay: 3.4 });
          s.at('zero');
          T.to(0, 1);
          const z = s.line([460, 310], [1200, 310], { c: 'gold', w: 6, dash: true });
          z.draw(1);
          s.label('0：分界线', [830, 310], { size: 54, c: 'gold', bg: true }).pop(0.4, { delay: 0.8 });
        },
      },
      {
        title: '海面当作 0',
        say: '量高低也用得上。[sea]把海面当作 0。[mt]珠穆朗玛峰，比海面高 8849 米，是正的。[tu]吐鲁番盆地最低的地方，比海面还低 155 米，写成 {−155|负一百五十五}。[q]说回天气：{−5|负五} 度和 {−2|负二} 度，两个数，哪个大？',
        draw(s) {
          const Y = 370;
          s.at(0);
          const land = [[0, 330], [120, 300], [230, 190], [300, 210], [390, 70], [470, 180], [540, 230], [650, 330], [760, 390], [840, 470], [930, 490], [1010, 440], [1090, 360], [1180, 320], [1280, 335]];
          const g = s.poly([...land, [1280, 600], [0, 600]], { c: 'dim', w: 5, fill: 0.18 });
          g.show(0.5);
          s.at('sea');
          const sea = s.line([0, Y], [1280, Y], { c: 'gold', w: 6, dash: true });
          sea.draw(1);
          const l0 = s.label('海面 0 米', [150, Y + 44], { size: 44, c: 'gold' });
          l0.show(0.4, { delay: 0.4 });
          s.at('mt');
          const up = s.arrow([390, Y], [390, 84], { c: 'red', w: 6 });
          up.draw(0.8);
          const top = s.label('+8849 米', [560, 80], { size: 60, c: 'red', weight: 700 });
          top.pop(0.4, { delay: 1.6 });
          const note = s.label('（示意图，没按比例画）', [1080, 625], { size: 26, c: 'dim' });
          note.show(0.4);
          s.at('tu');
          const down = s.arrow([930, Y], [930, 482], { c: 'blue', w: 6 });
          down.draw(0.8);
          const low = s.label('−155 米', [930, 300], { size: 60, c: 'blue', weight: 700 });
          low.pop(0.4, { delay: 3 });
          s.at('q');
          s.group(g, sea, l0, up, top, down, low, note).hide(0.4);
          const card = (x, v) => s.group(s.panel(x - 210, 130, 420, 320, { c: 'blue' }), s.icon('❄️', [x, 210], { size: 80 }), s.label(`${v} 度`, [x, 345], { size: 110, c: 'blue', weight: 700 }));
          s.at('q', 1.3);
          card(330, '−5').show(0.4);
          card(950, '−2').show(0.4, { delay: 0.9 });
          s.label('哪个大？', [640, 550], { size: 68, c: 'pink', weight: 700 }).pop(0.5, { delay: 2.2 });
        },
        ask: { q: '$-5$ 和 $-2$，哪个数大？', options: ['$-5$ 大，因为 5 比 2 大', '$-2$ 大'], answer: 1, why: '零下 5 度比零下 2 度更冷，在温度计上也更低，所以负五更小。' },
      },
      {
        title: '把温度计放倒',
        say: '把温度计轻轻放倒，[lie]冷的在左边，热的在右边，就成了一条数轴。[cmp]{−5|负五} 在 {−2|负二} 的左边，所以 {−5|负五} 更小。[rule]越往右越大，越往左越小。[debt]好比欠 5 元，比欠两元更穷，横杠后面的数越大，反倒越小。',
        draw(s) {
          const th = s.num(0);
          const T = s.num(2);
          s.at(0);
          s.custom((ctx, { c }) => {
            const q = th.v;
            therm(ctx, c, T.v, { at: [640, lerp(320, 250, q)], u: lerp(44, 96, q), th: (PI / 2) * q, lo: -5, hi: 5, every: 1, size: 48, side: 1, a: 1, bulb: 1 - q });
          }).show(0.4);
          s.at('lie', -0.6);
          th.to(1, 1.9);
          const X = (v) => 640 + v * 96;
          s.at('cmp');
          T.to(-5, 0.8);
          const d5 = s.dot([X(-5), 250], { r: 17, c: 'blue' });
          const d2 = s.dot([X(-2), 250], { r: 17, c: 'gold' });
          d5.pop();
          d2.pop(0.4, { delay: 0.9 });
          const lt = s.tex('-5\\;<\\;-2', [640, 470], { size: 110 });
          lt.show(0.4, { delay: 2 });
          s.at('rule');
          const ar = s.arrow([X(-5), 140], [X(5), 140], { c: 'green', w: 8 });
          ar.draw(1);
          s.label('越来越大', [640, 90], { size: 52, c: 'green', weight: 700 }).show(0.4, { delay: 0.4 });
          ar.signal(1.4, { delay: 1.2 });
          s.at('debt');
          lt.hide(0.3);
          const card = (x, t, k, c) => s.group(s.panel(x - 190, 410, 380, 170, { c }), s.label(t, [x, 455], { size: 48, c }), range(k).map((i) => s.circle([x + (i - (k - 1) / 2) * 62, 530], 25, { c, w: 4, dash: true })));
          card(330, '欠 5 元：−5', 5, 'blue').show(0.4, { delay: 0.3 });
          card(950, '欠 2 元：−2', 2, 'gold').show(0.4, { delay: 0.9 });
        },
      },
      {
        title: '从家出发',
        say: '数轴还能记路。家在 0，向东是正，向西是负。[e]先向东走 30 步，到了 30。[w]再向西走 50 步：走 30 步，刚好到家，[pass]还得再走 20 步，[stop]停在 {−20|负二十}，家的西边。往西多走点、少走点，会停在哪儿？',
        draw(s) {
          const w = s.num(0, { min: 0, max: 70, step: 5, label: '向西走', fmt: (v) => `${Math.round(v)} 步` });
          const e = s.num(0);
          const pos = () => e.v - w.v;
          const X = (v) => 640 + v * 13;
          const Y = 380;
          s.at(0);
          s.arrow([70, Y], [1196, Y], { c: 'dim', w: 5 }).draw(0.6);
          s.group(range(-4, 5).map((k) => [s.line([X(k * 10), Y - 10], [X(k * 10), Y + 10], { c: k ? 'dim' : 'gold', w: 4 }), s.label(sgn(k * 10), [X(k * 10), Y + 44], { size: 40, font: 'serif', c: k < 0 ? 'blue' : k ? 'red' : 'gold' })])).show(0.4, { gap: 0.03 });
          s.line([X(0), 190], [X(0), Y - 14], { c: 'faint', w: 3, dash: true }).show(0.4);
          const home = s.icon('🏠', [X(0), 140], { size: 90 }).show(0.4);
          const [west, east] = [s.label('西', [40, Y], { size: 48, c: 'blue' }), s.label('东', [1226, Y], { size: 48, c: 'red' })];
          s.group(west, east).show(0.4);
          // 念到“家”“东”“西”时依次强调
          s.at('e', -5.2).group(home).pulse(0.8);
          s.at('e', -3.6).group(east).pulse(0.8, { by: 1.4 });
          s.at('e', -1.8).group(west).pulse(0.8, { by: 1.4 });
          s.at(0);
          s.person(() => [X(pos()), Y - 14], { h: 140, c: 'violet' }).show(0.4);
          // 走过的路：东去的一条、西去的一条
          s.custom((ctx, { c }) => {
            const run = (a, b, y, col) => {
              if (Math.abs(b - a) < 0.3) return;
              const d = Math.sign(b - a);
              ctx.strokeStyle = c(col);
              ctx.fillStyle = c(col);
              ctx.lineWidth = 8;
              ctx.beginPath();
              ctx.moveTo(X(a), y);
              ctx.lineTo(X(b) - d * 14, y);
              ctx.stroke();
              ctx.beginPath();
              ctx.moveTo(X(b), y);
              ctx.lineTo(X(b) - d * 24, y - 13);
              ctx.lineTo(X(b) - d * 24, y + 13);
              ctx.fill();
            };
            run(0, e.v, 470, 'red');
            run(e.v, e.v - w.v, 505, 'blue');
          }).show(0.1);
          const where = () => {
            const p = Math.round(pos());
            return p > 0 ? `在 ${p}，家的东边` : p < 0 ? `在 ${sgn(p)}，家的西边` : '在 0，到家了';
          };
          s.at('e');
          e.to(30, 1.6);
          const wl = s.label(where, [640, 580], { size: 60, c: 'ink', weight: 700 });
          wl.show(0.4);
          s.at('w', 1);
          w.to(30, s.span('w', 'pass') - 1.3);
          s.at('pass');
          w.to(50, 1.6);
          s.at('stop');
          wl.pulse(0.7, { by: 1.15 });
          w.to(65, 1.2, { delay: 2.6 });
          w.to(40, 1.6, { delay: 4.2 });
          w.to(50, 0.8, { delay: 6.2 });
        },
      },
      {
        title: '升了几度',
        say: '早上 {−3|负三} 度，中午 5 度，升了几度？[bad]5 减 3，两度？不对！[one]先从 {−3|负三} 爬到 0，3 格；[two]再从 0 爬到 5，又是 5 格。[sum]一共 8 度。[fin]有了负数，0 的上面、0 的下面，都有了自己的名字。',
        draw(s) {
          const T = s.num(-3);
          const u = 42;
          const O = [330, 335];
          const y = (v) => O[1] - v * u;
          s.at(0);
          s.custom((ctx, { c }) => therm(ctx, c, T.v, { at: O, u, lo: -5, hi: 6, every: 1, size: 40, bulb: 0 })).show(0.4);
          const am = s.label('早上 −3 度', [980, 110], { size: 56, c: 'blue' });
          const pm = s.label('中午 5 度', [980, 190], { size: 56, c: 'red' });
          am.show(0.4);
          pm.show(0.4, { delay: 1.6 });
          s.at('bad');
          const no = s.tex('5-3=2', [980, 320], { size: 84, c: 'dim' });
          no.show(0.4);
          const x = s.line([850, 350], [1110, 290], { c: 'red', w: 9 });
          x.draw(0.4, { delay: 1.7 });
          s.at('one').group(no, x).hide(0.3);
          s.wait(0.3);
          T.to(0, 1.3);
          s.arrow([530, y(-3)], [530, y(0) + 4], { c: 'blue', w: 9 }).draw(1.3);
          s.label('3 格', [620, y(-1.5)], { size: 56, c: 'blue' }).show(0.4, { delay: 0.6 });
          s.at('two', 0.3);
          T.to(5, 1.5);
          s.arrow([530, y(0) - 4], [530, y(5)], { c: 'red', w: 9 }).draw(1.5);
          s.label('5 格', [620, y(2.5)], { size: 56, c: 'red' }).show(0.4, { delay: 0.7 });
          s.at('sum');
          s.tex('\\blue{3}+\\red{5}=8', [980, 330], { size: 96 }).pop();
          s.at('fin');
          const g = s.group(s.label('正数', [980, 460], { size: 56, c: 'red' }), s.label('0', [980, 520], { size: 56, font: 'serif', c: 'gold' }), s.label('负数', [980, 582], { size: 56, c: 'blue' }));
          g.show(0.4, { gap: 0.8, delay: 0.8 });
          T.to(-4, 2.2, { delay: 1.2 });
          T.to(5, 2.2, { delay: 3.6 });
        },
      },
    ],
  };
};
