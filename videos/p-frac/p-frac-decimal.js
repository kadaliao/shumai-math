// 小数的意义与性质
// 核心画面：镜头推进 0 和 1 之间，切成十份；再推进去，又切成十份，每推一次就多写一位小数
export default ({ range, lerp, clamp }) => {
  const L = 110;
  const LEN = 1060;
  const Y = 440;
  // 能放大的尺子：左端 lo，宽 w；刻度从 1、0.1 到 0.01，挤在一起的自动淡掉
  const ruler = (s, lo, w, deep) => {
    const X = (v) => L + ((v - lo()) / w()) * LEN;
    const body = s.custom((ctx, { p, c }) => {
      ctx.fillStyle = c('dim', 0.1);
      ctx.fillRect(L, Y, LEN * p, 62);
      ctx.strokeStyle = c('dim', 0.8);
      ctx.lineWidth = 3;
      ctx.strokeRect(L, Y, LEN * p, 62);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.font = '34px KaTeX_Main, serif';
      for (const [u, k] of [[100, 0], [10, 1], [1, 2]]) {
        const gap = (u / 100 / w()) * LEN;
        const on = clamp((gap - 30) / 60) * (k ? clamp(deep.v - k + 1) : 1);
        if (on <= 0) continue;
        for (let m = 0; m <= 100; m += u) {
          if (k && m % (u * 10) === 0) continue;
          const x = X(m / 100);
          if (x < L - 1 || x > L + LEN + 1) continue;
          ctx.strokeStyle = c(['ink', 'green', 'pink'][k], on);
          ctx.lineWidth = k === 2 ? 3 : 4;
          ctx.beginPath();
          ctx.moveTo(x, Y);
          ctx.lineTo(x, Y + [62, 46, 32][k]);
          ctx.stroke();
          ctx.fillStyle = c(['ink', 'green', 'pink'][k], on);
          ctx.fillText((m / 100).toFixed(k), x, Y + 74);
        }
      }
    });
    return { X, body };
  };
  const racer = (s, X, pos, y, c) => {
    const track = s.line(() => [clamp(X(0), L, L + LEN), y + 40], () => [clamp(X(pos.v), L, L + LEN), y + 40], { c, w: 8 });
    const drop = s.line(() => [X(pos.v), y + 44], () => [X(pos.v), Y], { c, w: 3, dash: true });
    const bug = s.icon('🐌', () => [X(pos.v), y - 8], { size: 88 });
    return { track, drop, bug };
  };

  return {
    scenes: [
      {
        title: '蜗牛赛跑',
        say: '两只蜗牛赛跑，[go]一起钻进了草丛。[a]上面这只爬了 0.3 米，[b]下面这只爬了 0.25 米。[q]草丛挡着，看不见它们。你说，谁爬得更远？25 比 3 大那么多，[sure]应该是 0.25 吧？',
        draw(s) {
          const x = s.num(150);
          const ys = [190, 430];
          const cs = ['gold', 'blue'];
          const lanes = ys.map((y) => s.line([150, y + 46], [1190, y + 46], { c: 'faint', w: 5 }));
          const start = s.line([150, 110], [150, 540], { c: 'dim', w: 4, dash: true });
          const bugs = ys.map((y) => s.icon('🐌', () => [x.v, y], { size: 96 }));
          const grass = s.custom((ctx, { c }) => {
            ctx.fillStyle = '#071a16';
            ctx.beginPath();
            ctx.roundRect(270, 100, 930, 460, 20);
            ctx.fill();
            ctx.lineCap = 'round';
            for (let i = 0; i < 150; i++) {
              const gx = 284 + ((i * 61.8) % 902);
              const gy = 180 + ((i * 97.3) % 372);
              ctx.strokeStyle = c('green', 0.16 + ((i * 37) % 10) * 0.018);
              ctx.lineWidth = 5;
              ctx.beginPath();
              ctx.moveTo(gx, gy);
              ctx.quadraticCurveTo(gx + 4, gy - 34, gx + ((i * 13) % 27) - 13, gy - 66);
              ctx.stroke();
            }
          });
          s.at(0).group(lanes, start).draw(0.6);
          s.group(grass).show(0.5);
          s.at(0.3).group(bugs).pop(0.5, { gap: 0.15 });
          s.at('go');
          x.to(420, 2.4, { ease: 'lin' });
          s.at('go', 1.5).group(bugs).hide(0.7);
          s.at('a');
          const la = s.label('0.3 米', [735, 190], { size: 84, c: 'gold', weight: 700 });
          la.pop();
          s.at('b');
          const lb = s.label('0.25 米', [735, 430], { size: 84, c: 'blue', weight: 700 });
          lb.pop();
          s.at('q', 1.8);
          s.label('谁更远？', [735, 310], { size: 48, c: 'ink' }).show();
          s.at('sure');
          lb.pulse(0.9, { by: 1.25 });
        },
        ask: { q: '0.3 米和 0.25 米，哪个更远？', options: ['0.25 米，因为 25 比 3 大', '0.3 米更远', '一样远'], answer: 1, why: '3 和 25 数的不是一样大的格子，不能直接拿来比。把尺子放大，马上就能看清楚。' },
      },
      {
        title: '切成十份',
        say: '拿一把 1 米长的尺子，[cut]平均切成 10 份。每份是{$\\frac1{10}$|十分之一}米，写成 0.1。[walk]第一只爬过了 3 份，正好停在 0.3。[b]第二只呢？过了 0.2，还没到 0.3，[stuck]卡在两条线中间。[need]这把尺子，还不够细。',
        draw(s) {
          const deep = s.num(0);
          const { X, body } = ruler(s, () => 0, () => 1, deep);
          const a = s.num(0);
          const b = s.num(0);
          const A = racer(s, X, a, 130, 'gold');
          const B = racer(s, X, b, 290, 'blue');
          s.at(0);
          body.draw(0.8);
          s.group(A.bug, B.bug).show(0.5);
          s.at('cut');
          deep.to(1, 0.8);
          const one = s.brace([X(0), Y], [X(0.1), Y], { c: 'green', off: 4, h: 16, label: '$\\frac{1}{10}$ 米', lgap: 26, lab: { size: 34 } });
          s.at('cut', 1.4);
          one.draw(0.5);
          s.at('walk', -0.2);
          one.hide(0.3);
          s.at('walk');
          s.group(A.track).show(0.2);
          a.to(0.3, 1.9);
          s.wait(1.9).group(A.drop).draw(0.5);
          s.label('0.3', [X(0.3) + 60, 120], { size: 60, c: 'gold', dir: 'right', gap: 6 }).pop(0.4, { delay: 0.3 });
          s.at('b');
          s.group(B.track).show(0.2);
          b.to(0.25, 1.7);
          s.wait(1.7).group(B.drop).draw(0.5);
          s.at('stuck');
          const q = s.label('?', [X(0.3) + 60, 280], { size: 76, c: 'blue', dir: 'right', gap: 6 });
          q.pop();
          B.drop.pulse(0.9, { by: 2.2 });
          s.at('need');
          const lens = s.rect(X(0.2) - 34, Y - 12, 174, 136, { c: 'pink', w: 6 });
          lens.draw(0.7);
          lens.pulse(0.7, { by: 1.6, delay: 0.7 });
        },
      },
      {
        title: '再切十份',
        say: '那就把 0.2 到 0.3 这一小段，[zoom]放大！[cut]再平均切成 10 份。这下一份只有{$\\frac1{100}$|百分之一}米，写成 0.01。[five]从 0.2 往后数 5 小份，就是 0.25。[far]再看 0.3，还远远在它前面呢！[digit]原来，每放大一次，小数点后面就多写一位。',
        draw(s) {
          const deep = s.num(1);
          const z = s.num(0); // 0：整把尺子；1：只看 0.2 到 0.3
          const w = () => 10 ** -z.v;
          const lo = () => (0.2 / 0.9) * (1 - w());
          const { X, body } = ruler(s, lo, w, deep);
          const a = s.num(0.3);
          const b = s.num(0.25);
          const A = racer(s, X, a, 130, 'gold');
          const B = racer(s, X, b, 290, 'blue');
          const lens = s.rect(() => X(0.2) - 34, Y - 12, () => X(0.3) - X(0.2) + 68, 136, { c: 'pink', w: 6 });
          s.at(0);
          body.show(0.3);
          s.group(A.track, A.drop, A.bug, B.track, B.drop, B.bug, lens).show(0.3);
          s.at('zoom');
          z.to(1, 1.8);
          lens.hide(0.5, { delay: 1.6 });
          s.at('cut', 0.3);
          deep.to(2, 0.9);
          s.at('cut', 2);
          const u = s.brace([L, Y], [L + LEN / 10, Y], { c: 'pink', off: 4, h: 16, label: '$\\frac{1}{100}$ 米', lgap: 28, lab: { size: 34 } });
          u.draw(0.5);
          s.at('five', -0.3);
          u.hide(0.3);
          s.at('five');
          const hops = range(5).map((i) => s.link([L + (i * LEN) / 10, Y - 6], [L + ((i + 1) * LEN) / 10, Y - 6], { bend: 34, c: 'pink', w: 4 }));
          s.group(hops).draw(0.3, { gap: 0.26 });
          const lb = s.label('0.25', [L + LEN / 2 + 64, 280], { size: 60, c: 'blue', dir: 'right', gap: 6 });
          s.wait(1.4);
          lb.pop();
          s.at('far');
          A.bug.pulse(0.8, { by: 1.4 });
          const la = s.label('0.3', [L + LEN - 56, 120], { size: 60, c: 'gold', dir: 'left', gap: 6 });
          la.pop();
          s.at('digit');
          const num = s.tex('0.\\green{\\p{x}{2}}\\pink{\\p{y}{5}}', [640, 596], { size: 76 });
          num.show();
          s.label('放大一次', [566, 596], { size: 32, c: 'green', dir: 'left', gap: 10 }).show(0.4, { delay: 0.8 });
          s.label('放大两次', [714, 596], { size: 32, c: 'pink', dir: 'right', gap: 10 }).show(0.4, { delay: 1.5 });
        },
      },
      {
        title: '数一数格子',
        say: '换个样子再比。[grid]一大块当作 1，切成 100 小格，一格就是 0.01。[a]0.3 是 3 条，也就是 30 格。[b]0.25 是 25 格。[win]谁大，一眼就看出来了。[zero]3 条和 30 格是同一块地方，所以 0.3 等于 0.30，[tail]末尾添个 0，大小不变。',
        draw(s) {
          const U = 38;
          const na = s.num(0);
          const n = s.num(0, { min: 0, max: 100, step: 1, label: '右边点亮几格', fmt: (v) => `${Math.round(v)} 格` });
          const lit = (m, c) => (i, j) => (i * 10 + j < Math.round(m.v) ? c : null);
          const ga = s.cells([150, 60], 10, 10, { u: U, c: 'dim', n: 0, tint: lit(na, 'gold'), fill: 0.6 });
          const gb = s.cells([750, 60], 10, 10, { u: U, c: 'dim', n: 0, tint: lit(n, 'blue'), fill: 0.6 });
          s.at(0.1);
          const one = s.rect(150, 60, 380, 380, { c: 'dim', w: 4, fill: 0.12 });
          const two = s.rect(750, 60, 380, 380, { c: 'dim', w: 4, fill: 0.12 });
          s.group(one, two).draw(0.6);
          s.at('grid', 1);
          s.group(ga, gb).show(0.6);
          s.at('a');
          na.to(30, 1.1, { ease: 'lin' });
          const la = s.label('0.3', [340, 510], { size: 80, c: 'gold' });
          la.show();
          s.at('b');
          n.to(25, 1, { ease: 'lin' });
          s.label(() => (n.v / 100).toFixed(2), [940, 510], { size: 80, c: 'blue' }).show();
          s.at('win');
          const sign = s.label(() => (Math.round(n.v) < 30 ? '$>$' : Math.round(n.v) > 30 ? '$<$' : '$=$'), [640, 510], { size: 88 });
          sign.pop();
          sign.pulse(0.8, { by: 1.4, delay: 0.5 });
          s.at('zero');
          const bars = range(3).map((i) => s.rect(150 + i * U, 60, U, 380, { c: 'ink', w: 5 }));
          s.group(bars).draw(0.5, { gap: 0.25 });
          s.group(bars).pulse(0.7, { by: 1.8, delay: 1.3 });
          s.at('tail');
          const l2 = la.set('0.30');
          l2.pulse(0.8, { by: 1.2, delay: 0.4 });
        },
      },
      {
        title: '不能丢的 0',
        say: '中间的 0，可就不能乱动了。[five]0.5，5 在十分位，点亮 50 格。[in]往中间塞一个 0，5 被挤到百分位，[drop]一下子只剩 5 小格！[why]这个 0 虽然什么都没有，却在替别人占位置。',
        draw(s) {
          const U = 48;
          const n = s.num(0);
          const g = s.cells([90, 70], 10, 10, { u: U, c: 'dim', n: 0, tint: (i, j) => (i * 10 + j < Math.round(n.v) ? 'gold' : null), fill: 0.6 });
          s.at(0);
          g.show(0.5);
          const xs = [740, 920, 1100];
          const boxes = xs.map((x) => s.panel(x - 68, 230, 136, 170));
          const names = ['个位', '十分位', '百分位'].map((t, i) => s.label(t, [xs[i], 190], { size: 36, c: ['dim', 'green', 'pink'][i] }));
          s.at(0.3).group(boxes, names).show(0.5, { gap: 0.06 });
          const zero = s.label('0', [xs[0], 315], { size: 120 });
          const pt = s.dot([830, 372], { r: 8, c: 'ink' });
          const five = s.label('5', [xs[1], 315], { size: 120, c: 'gold' });
          s.at(0.8).group(zero, pt).show();
          s.at('five');
          five.pop();
          n.to(50, 1.3, { ease: 'lin', delay: 0.5 });
          s.at('in');
          five.to([xs[2], 315], 0.8);
          const z2 = s.label('0', [xs[1], 315], { size: 120, c: 'orange' });
          z2.pop(0.5, { delay: 0.7 });
          s.at('drop');
          n.to(5, 1.1);
          const eq = s.label('$\\gold{0.05}<\\gold{0.5}$', [920, 510], { size: 66 });
          eq.show(0.5, { delay: 1 });
          s.at('why');
          z2.pulse(0.9, { by: 1.3 });
        },
      },
      {
        title: '一起升一级',
        say: '要是让每个数字都[up]往左搬一格呢？3.25 就成了 32.5。每个数字都升了一级，[ten]整个数变成原来的 10 倍，就像小数点往右跑了一步。[m]1.35 米变成 135 厘米呢？[two]就是往右跑两步。',
        draw(s) {
          const xs = [220, 500, 780, 1060];
          const names = ['十位', '个位', '十分位', '百分位'].map((t, i) => s.label(t, [xs[i], 90], { size: 38, c: 'dim' }));
          const boxes = xs.map((x) => s.panel(x - 110, 130, 220, 210));
          const pt = s.dot([640, 306], { r: 11, c: 'red' });
          s.at(0).group(boxes, names).show(0.4, { gap: 0.05 });
          const cs = ['orange', 'lime', 'violet'];
          const ds = ['3', '2', '5'].map((d, i) => s.label(d, [xs[i + 1], 235], { size: 140, c: cs[i] }));
          s.at(0.4).group(ds, pt).show(0.4);
          s.at('up');
          const arrows = [0, 1, 2].map((i) => s.link([xs[i + 1] - 20, 356], [xs[i] + 20, 356], { bend: 44, c: cs[i], w: 5 }));
          s.group(arrows).draw(0.6, { gap: 0.15 });
          s.stagger(ds, 0.15, (d, i) => d.to([xs[i], 235], 1.1));
          s.at('ten');
          const t = s.label('$3.25\\times10=32.5$', [640, 480], { size: 70 });
          t.show();
          pt.pulse(0.9, { by: 1.8, delay: 1.6 });
          s.at('m', -0.3);
          t.hide(0.3);
          s.group(arrows, ds, pt).dim(0.35);
          s.at('m');
          const hop = s.num(0);
          const ms = ['1', '3', '5'].map((d, i) => s.label(d, [420 + i * 110, 500], { size: 100, c: cs[i] }));
          const dot = s.dot(() => [475 + hop.v * 110, 540 - 70 * Math.sin(Math.PI * (hop.v % 1))], { r: 11, c: 'red' });
          s.group(ms, dot).show(0.4);
          const unit = s.label('米', [790, 500], { size: 64 });
          unit.show();
          s.wait(1.3);
          unit.hide(0.3);
          s.label('厘米', [820, 500], { size: 64 }).show(0.4, { delay: 0.3 });
          s.at('two');
          hop.to(1, 0.7);
          hop.to(2, 0.7, { delay: 0.75 });
        },
      },
      {
        title: '谁赢了',
        say: '掀开草丛。[open]0.3 米的这只，赢了！[cmp]比小数，别数它有几位，要从高位比起：十分位上，[top]3 比 2 大，胜负就定了。[fin]位数多，只说明量得细，不说明数大。',
        draw(s) {
          const X = (v) => 150 + v * 1050;
          const ys = [170, 370];
          const cs = ['gold', 'blue'];
          const v = [0.3, 0.25];
          const rest = ys.map((y) => s.line([150, y + 46], [760, y + 46], { c: 'faint', w: 4 }));
          const tr = ys.map((y, i) => s.line([150, y + 46], [X(v[i]), y + 46], { c: cs[i], w: 9 }));
          const start = s.line([150, 90], [150, 480], { c: 'dim', w: 4, dash: true });
          s.at(0).group(rest, start).show(0.4);
          s.at('open').group(tr).draw(1.1);
          const bugs = ys.map((y, i) => s.icon('🐌', [X(v[i]), y], { size: 96 }));
          s.at('open', 0.8).group(bugs).pop(0.5, { gap: 0.15 });
          const lead = s.line([X(0.3), 90], [X(0.3), 480], { c: 'gold', w: 3, dash: true });
          s.at('open', 1.6);
          lead.draw(0.6);
          const T = (a, b, y, c) => s.tex(`0.\\p{t}{${a}}${b ? `\\p{h}{${b}}` : ''}`, [850, y + 10], { size: 120, c, dir: 'right', gap: 0 });
          const na = T(3, '', 165, 'gold');
          const nb = T(2, 5, 365, 'blue');
          s.at('cmp').group(na, nb).show();
          s.at('top');
          na.part('t').pulse(0.9, { by: 1.4 });
          nb.part('t').pulse(0.9, { by: 1.4 });
          nb.part('h').color('faint');
          const box = s.rect(950, 95, 72, 370, { c: 'green', w: 5 });
          box.draw(0.7);
          s.label('十分位', [986, 510], { size: 38, c: 'green' }).show();
          s.at('fin');
          bugs[0].pulse(0.9, { by: 1.5 });
        },
      },
    ],
  };
};
