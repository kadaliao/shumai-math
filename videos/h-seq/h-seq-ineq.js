// 数列与不等式综合
// 核心画面：每一块小方块化成水，倒进一个比它稍大的抽屉，次次倒不满；抽屉一个挨一个，全挤在面积是 2 的盒子里
export default ({ range, lerp, clamp }) => {
  const sum = (n) => range(1, n + 1).reduce((t, k) => t + 1 / (k * k), 0);
  const cols = ['gold', 'blue', 'green', 'violet', 'orange', 'lime'];
  const col = (k) => cols[(k - 1) % 6];

  // 盒子：宽 2、高 1。左半边放第一块，右半边分抽屉，第 k 个从 1−1/(k−1) 到 1−1/k
  const box = (s, bx, by, U, { open, fill, one = () => 1, cut = () => 0 }) => {
    const dr = (k) => [bx + U * (2 - 1 / (k - 1)), bx + U * (2 - 1 / k)];
    const base = by + U;
    const pic = s.custom((ctx, { c }) => {
      const o1 = one();
      if (o1 > 0) {
        ctx.fillStyle = c('gold', 0.5);
        ctx.fillRect(bx, base - U * o1, U, U * o1);
      }
      for (let k = 2; k <= 60; k++) {
        const [x0, x1] = dr(k);
        const f = clamp(fill() - k + 1);
        const o = clamp(open() - k + 1);
        if (f > 0) {
          const h = U * (1 - 1 / k) * f;
          ctx.fillStyle = c(col(k), 0.62);
          ctx.fillRect(x0, base - h, x1 - x0, h);
        }
        if (o > 0) {
          ctx.strokeStyle = c('ink', 0.75 * o);
          ctx.lineWidth = k > 14 ? 0.7 : k > 7 ? 1.5 : 3;
          ctx.beginPath();
          ctx.moveTo(x1, base);
          ctx.lineTo(x1, base - U * o);
          ctx.stroke();
        }
      }
      // 外框；cut 把第二个抽屉空着的上半截削掉
      const y2 = by + (U / 2) * cut();
      ctx.strokeStyle = c('ink');
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + U, by);
      if (cut() > 0) {
        ctx.lineTo(bx + U, y2);
        ctx.lineTo(bx + 1.5 * U, y2);
        ctx.lineTo(bx + 1.5 * U, by);
      }
      ctx.lineTo(bx + 2 * U, by);
      ctx.lineTo(bx + 2 * U, base);
      ctx.lineTo(bx, base);
      ctx.closePath();
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bx + U, by);
      ctx.lineTo(bx + U, base);
      ctx.stroke();
    });
    return { pic, dr, base };
  };

  return {
    scenes: [
      {
        title: '装得下吗',
        say: '一串方块，边长是 1，二分之一，三分之一，四分之一，[on]一直排下去，没有尽头。[area]面积就是 1，四分之一，九分之一，十六分之一。[box]现在有个盒子，面积是 2，[q]把它们全倒进去，会不会溢出来？',
        draw(s) {
          const u = 300;
          const n = s.num(0);
          const Yb = 330;
          const X = (k) => 40 + u * range(1, k).reduce((t, j) => t + 1 / j, 0) + (k - 1) * 8;
          s.at(0.05);
          s.custom((ctx, { c }) => {
            for (let k = 1; k <= 24; k++) {
              const v = clamp(n.v - k + 1);
              if (v <= 0) break;
              const w = (u / k) * v;
              ctx.fillStyle = c(col(k), 0.5);
              ctx.strokeStyle = c(col(k));
              ctx.lineWidth = 3;
              ctx.fillRect(X(k), Yb - w, w, w);
              ctx.strokeRect(X(k), Yb - w, w, w);
            }
          }).show(0.1);
          n.to(1, 0.4);
          s.at(1.6);
          n.to(4, 3, { ease: 'lin' });
          s.at('on');
          n.to(24, 2.6, { ease: 'lin' });
          s.at('area');
          const t = ['1', '\\frac14', '\\frac19', '\\frac{1}{16}'].map((q, i) => s.tex(q, [X(i + 1) + u / (i + 1) / 2, Yb - u / (i + 1) / 2], { size: [84, 58, 42, 34][i] }));
          s.group(t).show(0.35, { gap: 0.8 });
          s.at('box', 0.2);
          s.rect(130, 390, 440, 220, { c: 'ink', w: 6, glow: 0 }).draw(1);
          s.label('面积 **2**', [350, 500], { size: 54 }).show(0.4, { delay: 0.7 });
          s.at('q');
          s.tex('1+\\frac14+\\frac19+\\frac{1}{16}+\\cdots', [900, 440], { size: 60 }).write(1.2);
          s.label('装得下吗？', [900, 560], { size: 54, c: 'gold' }).pop(0.5, { delay: 1.4 });
        },
        ask: { q: '无穷多块方块，倒进面积是 2 的盒子，会怎样？', options: ['迟早溢出来，块数没有尽头', '刚好装满', '永远装不满'], answer: 2, why: '块数没有尽头，可是一块比一块小得多。怎么证明呢？给每一块分一个抽屉。' },
      },
      {
        title: '一块一个抽屉',
        say: ['[one]第一块占掉左半边。[left]右半边还剩 1，分成抽屉。[d2]第二个抽屉，从 0 到二分之一，[w2]把方块化成水倒进去，只到一半高。', '[d3]第三个，从二分之一到三分之二，[w3]水到三分之二高。[d4]第四个，[w4]水到四分之三高。[all]每一块都有自己的抽屉，每个抽屉都倒不满。[fin]抽屉全在盒子里，所以加多少块，都不到 2。'],
        draw(s) {
          const U = 480;
          const op = s.num(1);
          const fl = s.num(1);
          const one = s.num(0);
          const B = box(s, 40, 95, U, { open: () => op.v, fill: () => fl.v, one: () => one.v });
          s.at(0);
          B.pic.show(0.2);
          s.at('one', 0.1);
          one.to(1, 0.9);
          s.tex('1', [40 + U / 2, 95 + U / 2], { size: 110 }).show(0.4, { delay: 0.7 });
          // 方块先停在盒子外面，再等面积地变窄变高，落进抽屉
          const sq = (k, m0, m1, dly) => {
            const g = s.num(0);
            const [x0, x1] = B.dr(k);
            const side = U / k;
            const w = () => lerp(side, x1 - x0, g.v);
            const h = () => side ** 2 / w();
            const cx = () => lerp(1140, (x0 + x1) / 2, clamp(g.v * 1.3));
            const bot = () => lerp(430, B.base, g.v);
            const r = s.rect(() => cx() - w() / 2, () => bot() - h(), w, h, { c: col(k), fill: 0.55, w: 4 });
            const l = s.tex(`\\frac{1}{${k * k}}`, () => [cx(), bot() - h() / 2], { size: [56, 48, 34][k - 2] });
            s.at(m0, dly);
            op.to(k, 0.7);
            s.group(r, l).show(0.4);
            s.tex(`\\frac{${k - 1}}{${k}}`, [x1 + (k === 4 ? 12 : 0), B.base + 38], { size: 42 }).show(0.3, { delay: 0.6 });
            s.at(m1);
            g.to(1, 1.2);
            fl.to(k, 0.05, { delay: 1.2 });
            r.hide(0.1, { delay: 1.25 });
            if (k > 3) l.hide(0.4, { delay: 1.2 });
          };
          s.at('left', 0.2);
          const br = s.brace([40 + U, 88], [40 + 2 * U, 88], { side: 1, c: 'ink' });
          const one1 = s.label('1', [40 + 1.5 * U, 38], { size: 44 });
          s.group(br, one1).show(0.4);
          s.at('d2', -0.2);
          s.group(br, one1).hide(0.3);
          s.tex('0', [40 + U, B.base + 38], { size: 42 }).show(0.3);
          sq(2, 'd2', 'w2', 0.1);
          sq(3, 'd3', 'w3', 0.1);
          sq(4, 'd4', 'w4', 0.1);
          s.at('all', 0.3);
          op.to(60, 3, { ease: 'in' });
          fl.to(60, 3, { ease: 'in', delay: 0.4 });
          s.at('fin');
          s.tex('<\\,2', [1130, 320], { size: 110, c: 'gold' }).pop(0.5, { delay: 1.6 });
        },
      },
      {
        title: '写成算式',
        say: '写成算式：[k]第 k 块的面积，总比抽屉小一点。[split]抽屉的宽，是相邻两个分数的差，[sum]一加就抵掉，只剩 2 减 n 分之一。[slide]加 10 块，方块约是 1.55，抽屉是 1.9；[far]加 60 块，抽屉是 1.98，还是没到 2。',
        draw(s) {
          const n = s.num(4, { min: 1, max: 60, step: 1, label: '加几块', fmt: (v) => `${Math.round(v)} 块` });
          const N = () => Math.round(n.v);
          const B = box(s, 40, 60, 330, { open: () => n.v, fill: () => n.v });
          s.at(0);
          B.pic.show(0.2);
          s.at('k');
          const f = s.tex('\\p{a}{\\frac{1}{k^2}}\\p{b}{{}<\\frac{1}{k(k-1)}}\\p{c}{{}=\\frac{1}{k-1}-\\frac1k}', [560, 530], { size: 70 });
          ['a', 'b', 'c'].forEach((p) => f.part(p).hidden());
          f.show(0.1);
          f.part('a').show(0.4);
          f.part('b').show(0.5, { delay: 1.1 });
          s.tex('k\\ge2', [1140, 530], { size: 46, c: 'dim' }).show(0.4, { delay: 1.6 });
          s.at('split', 0.4);
          f.part('c').show(0.5);
          f.part('c').pulse(0.8, { by: 1.15, delay: 0.8 });
          s.at('sum');
          s.tex(() => `2-\\frac{1}{${N()}}${N() < 2 ? '=1' : `${100 % N() && N() > 1 ? '\\approx' : '='}${+(2 - 1 / N()).toFixed(3)}`}`, [990, 310], { size: 62, c: 'gold' }).write(1);
          s.label('抽屉加到', [990, 235], { size: 36, c: 'dim' }).show();
          s.at('slide', -0.2);
          s.label('方块加到', [990, 75], { size: 36, c: 'dim' }).show();
          s.tex(() => `S_{${N()}}${N() < 3 ? '=' : '\\approx'}${+sum(N()).toFixed(3)}`, [990, 145], { size: 62 }).show();
          n.to(10, 1.2);
          s.at('far', -0.1);
          n.to(60, 2.4);
        },
      },
      {
        title: '卡得更紧',
        say: '能不能卡得更紧？[waste]最浪费的是第二个抽屉，空了一半。[keep]那就不放大它，原样留着四分之一，[from]从第三块起再放大。[tot]1 加四分之一，再加二分之一，总和不到四分之七。[real]其实它越来越靠近 1.645，放大一点就够，别放过头。',
        draw(s) {
          const cut = s.num(0);
          const B = box(s, 40, 50, 330, { open: () => 60, fill: () => 60, cut: () => cut.v });
          s.at(0);
          B.pic.show(0.2);
          s.at('waste', 0.4);
          const [x0, x1] = B.dr(2);
          const w = s.rect(x0 + 3, 53, x1 - x0 - 6, 162, { c: 'red', fill: 0.35, w: 4 });
          w.show(0.4);
          w.pulse(0.9, { by: 1.6, delay: 0.6 });
          s.at('keep');
          w.hide(0.8);
          cut.to(1, 1);
          s.tex('1', [205, 215], { size: 80 }).show(0.3);
          s.tex('\\frac14', [(x0 + x1) / 2, 297], { size: 54 }).show(0.4, { delay: 0.8 });
          s.at('from');
          const g = s.rect(x1, 47, 165, 336, { c: 'green', w: 6 });
          g.draw(0.9);
          const hf = s.tex('\\green{\\frac12}', [x1 + 230, 215], { size: 64 });
          hf.show(0.4, { delay: 0.7 });
          s.at('tot', 0.2);
          hf.hide(0.3);
          s.tex('1+\\frac14+\\green{\\frac12}=\\gold{\\frac74}', [990, 215], { size: 74 }).write(1.6);
          // 数轴：上界从 2 挪到 7/4，和停在 1.645
          const X = (v) => 90 + (v - 1) * 1100;
          const L = s.numline({ x: [1, 2], at: [90, 540, 1100], step: 0.25, size: 34, arrow: false, fmt: (v) => String(v) });
          s.at('waste', -0.8);
          L.draw(0.8);
          const lim = s.num(2);
          const mk = s.arrow(() => [X(lim.v), 456], () => [X(lim.v), 528], { c: 'gold', w: 7 });
          mk.draw(0.4, { delay: 0.7 });
          s.label('上界', () => [X(lim.v), 428], { size: 36, c: 'gold' }).show(0.3, { delay: 0.8 });
          s.at('tot', 1.4);
          lim.to(1.75, 1.2);
          s.at('real', 0.2);
          const m = s.num(2);
          s.dot(() => [X(sum(Math.round(m.v))), 540], { c: 'blue', r: 14 }).pop(0.3);
          s.label(() => `$S_{${Math.round(m.v)}}\\approx${sum(Math.round(m.v)).toFixed(3)}$`, () => [X(sum(Math.round(m.v))) - 30, 482], { size: 42, c: 'blue' }).show(0.3);
          m.to(60, 4.2, { ease: 'io' });
        },
        ask: { q: '要证一个和小于 2，把每一项换成小一点的数再求和，行不行？', options: ['行，反正差不多', '不行'], answer: 1, why: '小抽屉装得下，不等于大方块也装得下。看看水会怎样。' },
      },
      {
        title: '方向别反',
        say: '给每一块配个小一点的抽屉。[ov]水一倒，全溢出来了。[sm]这些抽屉加起来不到 1，可水比它多，多多少不知道，什么也没证明。[up]要证小于，就得放大；[dn]要证大于，才是缩小。',
        draw(s) {
          // 第 k 个抽屉宽 1/k − 1/(k+1)，水高 (k+1)/k
          const x0 = 60;
          const WW = 620;
          const H = 240;
          const base = 590;
          const X = (k) => x0 + WW * (1 - 1 / k);
          const fl = s.num(0);
          s.at(0);
          s.custom((ctx, { c }) => {
            for (let k = 1; k <= 40; k++) {
              const f = clamp(fl.v - (k - 1) * 0.15);
              const [a, b] = [X(k), X(k + 1)];
              const h = ((k + 1) / k) * H * f;
              ctx.fillStyle = c(col(k), 0.6);
              ctx.fillRect(a, base - Math.min(h, H), b - a, Math.min(h, H));
              if (h > H) {
                ctx.fillStyle = c('red', 0.75);
                ctx.fillRect(a, base - h, b - a, h - H);
              }
              ctx.strokeStyle = c('ink', 0.8);
              ctx.lineWidth = k > 12 ? 0.8 : 3;
              ctx.strokeRect(a, base - H, b - a, H);
            }
            ctx.lineWidth = 5;
            ctx.strokeStyle = c('ink');
            ctx.strokeRect(x0, base - H, WW, H);
          }).show(0.3);
          const f = s.tex('\\frac{1}{k(k+1)}<\\frac{1}{k^2}', [980, 110], { size: 66 });
          f.write(1.2, { delay: 0.8 });
          s.at('ov', -0.1);
          fl.to(7, 2.8, { ease: 'lin' });
          s.at('ov', 1);
          s.label('溢出来了', [555, 180], { size: 48, c: 'red' }).pop();
          s.at('sm', 0.2);
          s.brace([x0, base + 6], [x0 + WW, base + 6], { side: -1, c: 'ink' }).show(0.4);
          s.label('不到 1', [790, 575], { size: 46 }).show(0.4);
          s.at('up');
          s.label('证 **小于**，放大', [980, 290], { size: 52, c: 'green' }).show(0.5);
          s.at('dn');
          s.label('证 **大于**，缩小', [980, 400], { size: 52, c: 'pink' }).show(0.5);
        },
      },
      {
        title: '哪一项最大',
        say: '还有一类题，问哪一项最大。[bars]比如这个数列，{$n+1$|n 加 1}在变大，后面乘的数在变小。[diff]看后一项减前一项，[sign]正负只由 9 减 n 决定：[up]前面都在涨，[pk]到第 9 项，差是 0，[dn]往后全在跌。[two]所以第 9、第 10 项一样大，都是最大。',
        draw(s) {
          const a = (i) => (i + 1) * (10 / 11) ** i;
          const n = s.num(1, { min: 1, max: 19, step: 1, label: '第几项 $n$', fmt: (v) => `第 ${Math.round(v)} 项` });
          const N = () => Math.round(n.v);
          const up = s.num(0);
          const base = 585;
          const X = (i) => 60 + (i - 1) * 58;
          const Y = (v) => base - v * 84;
          s.at(0.1);
          s.line([40, base], [1240, base], { c: 'dim', w: 3 }).draw(0.6);
          s.tex('a_n=(n+1)\\left(\\frac{10}{11}\\right)^{\\!n}', [285, 85], { size: 54 }).write(1.2, { delay: 0.5 });
          const hl = s.num(0);
          s.custom((ctx, { c }) => {
            for (let i = 1; i <= 20; i++) {
              const v = clamp(up.v - i + 1);
              if (v <= 0) break;
              const on = hl.v > 0 && (i === N() || i === N() + 1);
              const top = hl.v > 1.5 && (i === 9 || i === 10);
              const h = a(i) * 84 * v;
              ctx.fillStyle = c(top ? 'gold' : 'blue', on || top ? 0.8 : 0.28);
              ctx.fillRect(X(i), base - h, 44, h);
              ctx.strokeStyle = c(top ? 'gold' : 'blue');
              ctx.lineWidth = 2.5;
              ctx.strokeRect(X(i), base - h, 44, h);
            }
          }).show(0.1);
          s.label(() => (hl.v > 0 ? `${N()}` : ''), () => [X(N()) + 22, 613], { size: 34 }).show(0.2);
          s.label(() => (hl.v > 0 ? `${N() + 1}` : ''), () => [X(N() + 1) + 22, 613], { size: 34 }).show(0.2);
          s.at('bars');
          up.to(20, 3, { ease: 'lin' });
          s.at('diff');
          hl.to(1, 0.3);
          s.tex('a_{n+1}-a_n', [665, 85], { size: 54 }).write(0.8);
          s.at('sign');
          s.label('正负看', [846, 85], { size: 36, c: 'dim' }).show();
          s.at('sign', 0.4);
          s.tex(() => {
            const d = 9 - N();
            const cc = d > 0 ? 'green' : d < 0 ? 'red' : 'gold';
            return `9-n=\\${cc}{${d}}`;
          }, [1070, 85], { size: 56 }).show();
          s.at('up', -0.3);
          n.to(8, 1.6, { ease: 'lin' });
          s.at('pk', 0.3);
          n.to(9, 0.4);
          s.line([X(9) - 10, Y(a(9))], [X(10) + 54, Y(a(10))], { c: 'gold', w: 6 }).draw(0.6, { delay: 0.5 });
          s.at('dn');
          n.to(16, 1.7, { ease: 'lin' });
          s.at('two');
          n.to(9, 1);
          hl.to(2, 0.2, { delay: 1 });
          s.label('$a_9=a_{10}\\approx4.24$', [X(9) + 52, Y(a(9)) - 40], { size: 46, c: 'gold', bg: true }).pop(0.5, { delay: 1.1 });
        },
      },
      {
        title: '装不满的盒子',
        say: '回到盒子。[b]求不出的和，就换成稍大一点、又求得出的。[c]大的都装得下，小的当然装得下。',
        draw(s) {
          const U = 480;
          const op = s.num(1);
          const fl = s.num(1);
          const B = box(s, 40, 80, U, { open: () => op.v, fill: () => fl.v });
          s.at(0);
          B.pic.show(0.2);
          s.at(0.4);
          op.to(60, 3, { ease: 'in' });
          s.at('b', 0.6);
          fl.to(60, 3.6, { ease: 'in' });
          s.at('b', 0.2);
          s.tex('1+\\frac14', [1140, 180], { size: 58 }).show();
          s.tex('+\\frac19+\\cdots', [1140, 290], { size: 58 }).show(0.4, { delay: 0.5 });
          s.at('c', 0.8);
          s.tex('<2', [1140, 420], { size: 110, c: 'gold' }).pop();
        },
      },
    ],
  };
};
