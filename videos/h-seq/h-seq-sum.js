// 数列求和方法
// 核心画面：99 个分数是 1 和 1/100 之间一节接一节的望远镜筒，收拢时中间的接头全消失，只剩头和尾
export default ({ range, lerp, clamp }) => {
  const fr = (k) => (k === 1 ? '1' : `\\frac{1}{${k}}`);
  // 数轴 [0,1] 和上面的镜筒：第 k 节从 1/(k+1) 到 1/k
  const LX = 80;
  const LW = 1120;
  const AX = (v) => LX + v * LW;
  const CY = 285;
  const tubeH = (k) => 34 + 126 * 0.8 ** (k - 1);
  const cols = ['blue', 'green', 'violet', 'orange'];

  return {
    scenes: [
      {
        title: '九十九个分数',
        say: '二分之一，加六分之一，加十二分之一，[go]一直加到九千九百分之一。[den]分母是 1 乘 2，2 乘 3，3 乘 4，[n]一共 99 个分数。[lcm]硬通分的话，公分母有 41 位数。[q]猜猜看，加起来有多大？',
        draw(s) {
          s.at(0.2);
          const base = 520;
          const N = s.num(0);
          s.line([40, base], [1240, base], { c: 'dim', w: 3 }).draw(0.6);
          s.custom((ctx, { c }) => {
            for (let k = 1; k <= 99; k++) {
              const v = clamp(N.v - k + 1);
              if (v <= 0) break;
              const h = Math.max(1.5, (560 / (k * (k + 1))) * v);
              ctx.fillStyle = c(cols[(k - 1) % 4], 0.8);
              ctx.fillRect(48 + (k - 1) * 12, base - h, 10, h);
            }
          }).show(0.1);
          const f1 = s.tex('\\p{a}{\\frac12}\\p{b}{{}+\\frac16}\\p{c}{{}+\\frac{1}{12}}\\p{d}{{}+\\cdots+\\frac{1}{9900}}', [690, 130], { size: 64 });
          ['a', 'b', 'c', 'd'].forEach((p) => f1.part(p).hidden());
          f1.show(0.1);
          s.at(0.4);
          f1.part('a').show(0.4);
          N.to(1, 0.6);
          s.at(1.4);
          f1.part('b').show(0.4);
          N.to(2, 0.6);
          s.at(2.6);
          f1.part('c').show(0.4);
          N.to(3, 0.6);
          s.at('go');
          f1.part('d').show(0.4, { delay: 0.6 });
          N.to(99, 2.4, { ease: 'io' });
          s.at('den');
          f1.hide(0.4);
          const f2 = s.tex('\\frac{1}{1\\times2}+\\frac{1}{2\\times3}+\\frac{1}{3\\times4}+\\cdots+\\frac{1}{99\\times100}', [700, 130], { size: 58 });
          f2.write(1.6, { delay: 0.3 });
          s.at('n');
          s.label('**99** 个', [700, 270], { size: 48, c: 'gold' }).pop();
          s.at('lcm');
          s.tex('69720375229712477164533808935312303556800', [700, 370], { size: 34, c: 'red' }).write(1.8);
          s.at('q');
          s.label('加起来 = ?', [640, 590], { size: 50, c: 'gold' }).pop(0.5, { delay: 0.5 });
        },
        ask: { q: '这 99 个分数加起来，大概有多大？', options: ['超过 10', '3 左右', '不到 1'], answer: 2, why: '有 99 个，可是越往后越小。到底是多少？把它们搬到数轴上，一眼就能看出来。' },
      },
      {
        title: '望远镜',
        say: '看数轴。[g1]从二分之一到 1，这一段长二分之一，正是第一个数。[g2]从三分之一到二分之一，是六分之一，第二个数。[g3]再往左一段，十二分之一。[all]99 个分数，一节接一节，中间没有缝。[col]像望远镜一样收拢，接头全部消失，只剩头和尾：[ans]从一百分之一到 1，总共是一百分之九十九。',
        draw(s) {
          const n = s.num(0, { min: 1, max: 99, step: 1, label: '加几个分数', fmt: (v) => `${Math.round(v)} 个` });
          const N = () => Math.max(1, Math.round(n.v));
          const cl = s.num(0);
          const L = s.numline({ x: [0, 1], at: [LX, 430, LW], step: 1, nums: false, arrow: false });
          s.at(0.1);
          L.draw(0.8);
          s.label('0', [LX - 38, 480], { size: 34, c: 'dim' }).show(0.4, { delay: 0.3 });
          const tick = [1, 2, 3, 4, 5].map((k) => s.tex(fr(k), [AX(1 / k), 487], { size: 42, c: 'ink' }));
          const tl = [1, 2, 3, 4, 5].map((k) => s.line([AX(1 / k), 416], [AX(1 / k), 444], { c: 'ink', w: 4 }));
          s.group(tick).show(0.4, { gap: 0.12, delay: 0.6 });
          s.group(tl).show(0.4, { gap: 0.12, delay: 0.6 });
          s.custom((ctx, { c }) => {
            const w = cl.v;
            for (let k = Math.ceil(n.v); k >= 1; k--) {
              const v = clamp(n.v - k + 1);
              const [x1, x0] = [AX(1 / k), AX(1 / (k + 1))];
              const h = lerp(tubeH(k), 70, w) * (0.4 + 0.6 * v);
              ctx.fillStyle = c(w > 0.5 ? 'gold' : cols[(k - 1) % 4], 0.45 * v);
              ctx.fillRect(x0, CY - h / 2, x1 - x0 + (w > 0.5 ? 0.6 : 0), h);
              ctx.strokeStyle = c(cols[(k - 1) % 4], v * (1 - w));
              ctx.lineWidth = k > 12 ? 1 : 3;
              ctx.strokeRect(x0, CY - h / 2, x1 - x0, h);
            }
            if (w > 0) {
              const [x0, x1] = [AX(1 / (N() + 1)), AX(1)];
              ctx.strokeStyle = c('gold', w);
              ctx.lineWidth = 5;
              ctx.strokeRect(x0, CY - 35, x1 - x0, 70);
            }
          }).show(0.1);
          const drop = (k) => s.line([AX(1 / k), CY + 20], [AX(1 / k), 414], { c: 'dim', w: 2, dash: true });
          const drops = [];
          const nm = [['g1', 1, 2], ['g2', 2, 6], ['g3', 3, 12]].map(([m, k, d]) => {
            s.at(m, 0.2);
            n.to(k, 0.7);
            const ds = k === 1 ? [drop(1), drop(2)] : [drop(k + 1)];
            s.group(ds).show(0.3);
            drops.push(...ds);
            const t = s.tex(`\\frac{1}{${d}}`, [(AX(1 / k) + AX(1 / (k + 1))) / 2, CY], { size: [76, 56, 42][k - 1] });
            t.show(0.4, { delay: 0.6 });
            const e = s.tex(`${fr(k)}-${fr(k + 1)}`, [640, 90], { size: 70 });
            e.show(0.4, { delay: 1 });
            return [t, e];
          });
          s.at('g2', -0.2);
          nm[0][1].hide(0.3);
          s.at('g3', -0.2);
          nm[1][1].hide(0.3);
          s.at('all', -0.1);
          nm[2][1].hide(0.3);
          n.to(99, 3.2, { ease: 'in' });
          const row = s.tex('\\left(1-\\p{m}{\\frac12}\\right)+\\left(\\p{m}{\\frac12}-\\p{m}{\\frac13}\\right)+\\left(\\p{m}{\\frac13}-\\p{m}{\\frac14}\\right)+\\cdots+\\left(\\p{m}{\\frac{1}{99}}-\\frac{1}{100}\\right)', [640, 90], { size: 46 });
          row.write(2.6, { delay: 0.4 });
          s.at('col');
          s.group(nm.map((q) => q[0]), drops).hide(0.4);
          cl.to(1, 1.6, { delay: 0.3 });
          row.part('m').color('red', 0.4, { delay: 0.6 });
          row.part('m').dim(0.18, 0.7, { delay: 1.4 });
          s.at('ans');
          row.hide(0.4, { delay: 0.4 });
          s.tex(() => `1-\\frac{1}{${N() + 1}}=\\gold{\\frac{${N()}}{${N() + 1}}}`, [640, 100], { size: 72 }).show(0.5, { delay: 0.7 });
          s.label(() => (N() > 4 ? `$\\frac{1}{${N() + 1}}$` : ''), () => [AX(1 / (N() + 1)) + 4, CY + 78], { size: 38, c: 'gold' }).show(0.4);
          s.at('ans', 1.8);
          n.to(9, 0.9);
          s.wait(1.7);
          n.to(99, 0.8);
        },
      },
      {
        title: '隔一个呢',
        say: '分母要是隔一个呢？1 乘 3，2 乘 4，3 乘 5。[split]拆开试试：1 减三分之一，等于三分之二，[two]比原来的三分之一大了一倍，所以前面要补二分之一。[rows]加的数排上面，[dn]减的数排下面，[al]一样的数，上下对齐。',
        draw(s) {
          s.at(0.1);
          const f1 = s.tex('\\frac{1}{1\\times3}+\\frac{1}{2\\times4}+\\frac{1}{3\\times5}+\\cdots', [640, 100], { size: 64 });
          f1.write(1.6);
          // 一根长 2/3 的条，从中间切开才是 1/3
          const [x0, x1] = [240, 1040];
          const xm = (x0 + x1) / 2;
          const bar = s.rect(x0, 290, x1 - x0, 90, { c: 'violet', fill: 0.4, w: 4 });
          const half = s.rect(x0, 290, (x1 - x0) / 2, 90, { c: 'gold', fill: 0.4, w: 4 });
          const h1 = s.tex('\\frac{1}{1\\times3}', [(x0 + xm) / 2, 335], { size: 48 });
          const h2 = s.tex('\\frac13', [(x1 + xm) / 2, 335], { size: 48 });
          s.at(2.4);
          half.draw(0.9);
          h1.show(0.4, { delay: 0.6 });
          s.at('split');
          bar.draw(0.9);
          const e = s.tex('1-\\frac13=\\frac23', [640, 218], { size: 56, c: 'violet' });
          e.show(0.4, { delay: 0.6 });
          s.at('two');
          const cut = s.line([xm, 278], [xm, 392], { c: 'gold', w: 6 });
          cut.draw(0.4);
          half.pulse(0.7, { by: 1.8, delay: 0.3 });
          h2.show(0.4, { delay: 0.7 });
          const g = s.tex('\\frac{1}{n(n+2)}=\\gold{\\frac12}\\left(\\frac1n-\\frac{1}{n+2}\\right)', [640, 510], { size: 60 });
          g.write(1.4, { delay: 1.6 });
          s.at('rows', -0.3);
          s.group(f1, bar, e, cut, half, h1, h2).hide(0.3);
          g.to([640, 90], 0.7);
          const X = (j) => 108 + (j - 1) * 118;
          const cell = (j, y, c) => s.group(s.rect(X(j) - 48, y - 52, 96, 104, { c, fill: 0.3, w: 3, glow: 0 }), s.tex(fr(j), [X(j), y], { size: 46 }));
          s.at('rows');
          s.label('加', [78, 188], { size: 34, c: 'blue' }).show();
          range(1, 7).forEach((j, i) => cell(j, 270, 'blue').show(0.3, { delay: 0.2 + i * 0.18 }));
          s.at('dn');
          s.label('减', [X(3) - 74, 470], { size: 34, c: 'pink' }).show();
          range(3, 9).forEach((j, i) => cell(j, 440, 'pink').show(0.3, { delay: 0.2 + i * 0.18 }));
          s.at('al');
          range(3, 7).forEach((j, i) => s.line([X(j), 326], [X(j), 384], { c: 'green', w: 6 }).draw(0.35, { delay: i * 0.3 }));
          s.label('前 6 项', [1140, 270], { size: 38, c: 'dim' }).show();
          s.label('抵完还剩几个？', [640, 580], { size: 46, c: 'gold' }).pop(0.5, { delay: 1.4 });
        },
        ask: { q: '对齐的一对一对抵掉以后，还剩下几个数？', options: ['2 个：一头一尾', '4 个：头两个，尾两个', '一个都不剩'], answer: 1, why: '这次错开的是两格，不是一格。看看哪些数上下找不到伴。' },
      },
      {
        title: '剩下几个',
        say: '[cancel]一对一对抵掉。[left]上面剩 1 和二分之一，下面也剩两个，一共四个。[slide]拖一拖：错开几格，头上就剩几个，尾上也剩几个。[pit]只留一头一尾，或者忘了补那个二分之一，是这类题最常见的错。',
        draw(s) {
          const m = s.num(2, { min: 1, max: 4, step: 1, label: '分母相差几', fmt: (v) => String(Math.round(v)) });
          const M = () => Math.round(m.v);
          const gone = s.num(0);
          const X = (j) => 108 + (j - 1) * 118;
          const hit = (j) => j > M() && j <= 6;
          const F = s.custom((ctx, { c, a }) => {
            const cell = (x, y, k, col, al) => {
              ctx.globalAlpha = a;
              ctx.fillStyle = c(col, 0.3 * al);
              ctx.strokeStyle = c(col, al);
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.rect(x - 48, y - 52, 96, 104);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = c('ink', al);
              ctx.strokeStyle = c('ink', al);
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.font = '40px KaTeX_Main, serif';
              if (k === 1) ctx.fillText('1', x, y + 2);
              else {
                ctx.fillText('1', x, y - 22);
                ctx.fillText(String(k), x, y + 26);
                ctx.beginPath();
                ctx.moveTo(x - 24, y + 1);
                ctx.lineTo(x + 24, y + 1);
                ctx.stroke();
              }
            };
            for (let j = 1; j <= 6; j++) {
              cell(X(j), 270, j, 'blue', hit(j) ? 1 - 0.88 * clamp(gone.v * 6 - (j - M()) * 0.8) : 1);
              cell(X(j + m.v), 440, j + M(), 'pink', hit(j + M()) ? 1 - 0.88 * clamp(gone.v * 6 - j * 0.8) : 1);
            }
            for (let j = M() + 1; j <= 6; j++) {
              ctx.strokeStyle = c('green', 1 - 0.85 * gone.v);
              ctx.lineWidth = 6;
              ctx.beginPath();
              ctx.moveTo(X(j), 326);
              ctx.lineTo(X(j), 384);
              ctx.stroke();
            }
          });
          s.at(0);
          F.show(0.2);
          s.tex(() => `\\frac{1}{n(n+${M()})}=${M() > 1 ? `\\gold{\\frac{1}{${M()}}}` : ''}\\left(\\frac1n-\\frac{1}{n+${M()}}\\right)`, [640, 90], { size: 60 }).show(0.2);
          s.label('加', [78, 188], { size: 34, c: 'blue' }).show(0.2);
          s.label('减', () => [X(1 + m.v) - 74, 470], { size: 34, c: 'pink' }).show(0.2);
          s.at('cancel', 0.2);
          gone.to(1, 1.6, { ease: 'lin' });
          s.at('left');
          const ringA = s.rect(X(1) - 56, 210, () => (M() - 1) * 118 + 112, 120, { c: 'gold', w: 5 });
          const ringB = s.rect(() => X(7) - 56, 380, () => (M() - 1) * 118 + 112, 120, { c: 'gold', w: 5 });
          ringA.draw(0.8);
          ringB.draw(0.8, { delay: 1.4 });
          const value = () => range(1, 7).reduce((t, k) => t + 1 / (k * (k + M())), 0);
          const res = s.tex(() => {
            const k = M();
            const head = range(1, k + 1).map(fr).join('+');
            const tail = range(7, 7 + k).map((j) => `-${fr(j)}`).join('');
            return `S_6=${k > 1 ? `\\gold{\\frac{1}{${k}}}` : ''}\\left(\\blue{${head}}\\pink{${tail}}\\right)\\approx${value().toFixed(3)}`;
          }, [640, 575], { size: 46 });
          res.write(1.4, { delay: 1.8 });
          s.at('slide', 0.5);
          m.to(3, 0.8);
          s.wait(2.2);
          m.to(1, 1);
          s.wait(2);
          m.to(2, 0.8);
          s.at('pit');
          s.group(ringA, ringB).pulse(0.9, { by: 2 });
          res.pulse(0.9, { by: 1.12, delay: 2.4 });
        },
      },
      {
        title: '错开一格再减',
        say: ['再看这种：1 个 2，2 个 4，3 个 8，4 个 16。[tow]摞起来，一摞比一摞高。[dbl]整个乘 2，2 变成 4，4 变成 8，[mv]等于往右挪了一格。', '[sub]两份一减，每一摞都只剩一块，[thin]2，4，8，16，是等比数列，会求。[last]右边还多出 4 个 32，要减掉。[nm]这叫错位相减，专治等差乘等比。'],
        draw(s) {
          const two = s.num(0);
          const dbl = s.num(0);
          const mv = s.num(0);
          const gone = s.num(0);
          const drop = s.num(0);
          const up = s.num(0);
          const X = (k) => 60 + (k - 1) * 236;
          const base = 500;
          const TW = 104;
          const TH = 66;
          const tile = (ctx, c, x, y, v, col, al) => {
            if (al <= 0.01) return;
            ctx.fillStyle = c(col, 0.42 * al);
            ctx.strokeStyle = c(col, al);
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(x, y, TW - 6, TH - 6, 7);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = c('ink', al);
            ctx.font = '600 34px KaTeX_Main, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(v), x + (TW - 6) / 2, y + (TH - 6) / 2 + 2);
          };
          s.at(0.1);
          const line = s.tex('S=1\\cdot2+2\\cdot4+3\\cdot8+4\\cdot16', [640, 75], { size: 56 });
          line.write(2.6);
          s.line([40, base + 4], [1240, base + 4], { c: 'dim', w: 3 }).draw(0.6);
          s.custom((ctx, { c }) => {
            for (let k = 1; k <= 4; k++) {
              for (let i = 0; i < k; i++) {
                const v = clamp(up.v - (k - 1) - i * 0.15);
                if (v <= 0) continue;
                // 第 k 摞下面 k-1 块和挪过来的那摞抵掉，最上面一块落下来
                const lone = i === k - 1;
                const y = base - (i + 1) * TH + (lone ? i * TH * drop.v : 0);
                tile(ctx, c, X(k), y - (1 - v) * 60, 2 ** k, 'blue', v * (lone ? 1 : 1 - gone.v));
                if (two.v > 0) {
                  const kk = k + mv.v;
                  const left = k === 4 ? 1 : 1 - gone.v;
                  tile(ctx, c, X(kk) + TW, base - (i + 1) * TH, 2 ** (dbl.v > 0.5 ? k + 1 : k), 'pink', two.v * left);
                }
              }
            }
          }).show(0.1);
          s.at(1.2);
          up.to(4.6, s.marks.tow - 0.4, { ease: 'lin' });
          s.at('tow', 0.8);
          line.pulse(0.7, { by: 1.08 });
          s.at('dbl');
          two.to(1, 0.5);
          dbl.to(1, 0.4, { delay: 1.2 });
          const l2 = s.label('$2S$', [160, 200], { size: 48, c: 'pink' });
          const l1 = s.label('$S$', [70, 200], { size: 48, c: 'blue' });
          s.group(l1, l2).show(0.4, { delay: 0.2 });
          s.at('mv');
          mv.to(1, 1.3);
          s.at('sub');
          gone.to(1, 1.2, { delay: 0.6 });
          s.at('thin');
          drop.to(1, 1);
          s.group(l1, l2).hide(0.4);
          s.tex('S-2S=\\blue{2+4+8+16}', [350, 575], { size: 50 }).write(1.4);
          s.at('last');
          s.tex('-\\,\\pink{4\\cdot32}', [775, 575], { size: 50 }).write(0.7);
          s.rect(X(5) + TW - 9, base - 4 * TH - 9, TW + 12, 4 * TH + 12, { c: 'gold', w: 5 }).draw(0.9, { delay: 0.3 });
          s.at('nm', 0.2);
          s.tex('S=98', [1090, 575], { size: 66, c: 'gold' }).pop();
          line.pulse(0.8, { by: 1.1, delay: 1.2 });
        },
      },
      {
        title: '先看样子',
        say: '还有更省事的：[mix]1 加 2，3 加 4，5 加 8，7 加 16，[sort]每一项都是两样东西拼的，那就分成两堆，各加各的。[fin]所以遇到求和，先看清每一项的样子：[a]能拆成差，就让它抵；[b]等差乘等比，就错开一格减；[c]能分开，就分开加。[back]那 99 个分数，也就一眼看穿了。',
        draw(s) {
          const go = s.num(0);
          const up = s.num(0);
          const base = 575;
          const U = 17;
          s.at(0.1);
          const axis = s.line([40, base], [1240, base], { c: 'dim', w: 3 });
          axis.draw(0.6);
          const A = [1, 3, 5, 7];
          const B = [2, 4, 8, 16];
          const pic = s.custom((ctx, { c }) => {
            const bar = (x, y0, v, col, al) => {
              ctx.fillStyle = c(col, 0.45 * al);
              ctx.strokeStyle = c(col, al);
              ctx.lineWidth = 3;
              ctx.fillRect(x, y0 - v * U, 92, v * U);
              ctx.strokeRect(x, y0 - v * U, 92, v * U);
              ctx.fillStyle = c('ink', al);
              ctx.font = '600 32px KaTeX_Main, serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(String(v), v === 1 ? lerp(x - 20, x + 46, go.v) : x + 46, v === 1 ? y0 - 9 - 28 * go.v : y0 - (v * U) / 2 + 2);
            };
            for (let i = 0; i < 4; i++) {
              const v = clamp(up.v - i);
              if (v <= 0) continue;
              const x = lerp(400 + i * 125, 80 + i * 118, go.v);
              const x2 = lerp(400 + i * 125, 700 + i * 125, go.v);
              bar(x, base, A[i], 'blue', v);
              bar(x2, base - lerp(A[i] * U, 0, go.v), B[i], 'orange', v);
            }
          });
          pic.show(0.1);
          s.at('mix', -0.2);
          up.to(4, 3.2, { ease: 'lin' });
          s.at('sort', 0.6);
          go.to(1, 1.6);
          const t1 = s.tex('\\blue{1+3+5+7=16}', [310, 400], { size: 46 });
          const t2 = s.tex('\\orange{2+4+8+16=30}', [900, 250], { size: 46 });
          s.group(t1, t2).show(0.4, { gap: 0.6, delay: 1.8 });
          s.at('fin');
          s.group(t1, t2, axis).hide(0.4);
          pic.hide(0.4);
          const head = s.label('先看每一项的样子', [640, 75], { size: 48, c: 'gold' });
          head.show(0.4, { delay: 0.4 });
          const rows = [
            ['a', 205, '\\frac{1}{n(n+1)}', '裂项相消', 'violet'],
            ['b', 350, 'n\\cdot2^n', '错位相减', 'pink'],
            ['c', 495, '\\blue{(2n-1)}+2^n', '分组求和', 'orange'],
          ];
          const pans = rows.map(([, y, f, , c]) => [s.panel(90, y - 62, 1100, 124, { c }), s.tex(f, [290, y], { size: 54, c })]);
          pans.forEach(([q, f], i) => {
            q.show(0.3, { delay: 0.6 + i * 0.6 });
            f.show(0.4, { delay: 0.7 + i * 0.6 });
          });
          // 每一行中间放一个会动的小图：抵掉、挪一格、分两堆
          const mini = (y, draw) => {
            const v = s.num(0);
            s.custom((ctx, { c }) => {
              ctx.lineWidth = 3;
              const box = (x, yy, w, h, col, al = 1) => {
                if (al < 0.02) return;
                ctx.fillStyle = c(col, 0.4 * al);
                ctx.strokeStyle = c(col, al);
                ctx.fillRect(x, yy, w, h);
                ctx.strokeRect(x, yy, w, h);
              };
              draw(box, y, v.v);
            }).show(0.2);
            v.to(1, 1.1, { delay: 0.5 });
          };
          const pics = {
            // 四节镜筒收成一根
            a: (box, y, v) => {
              [110, 70, 50, 40].reduce((x, w, i) => {
                const h = lerp(84 - i * 14, 50, v);
                box(x - w, y - h / 2, w, h, 'violet', 1 - v);
                return x - w;
              }, 800);
              box(530, y - 25, 270, 50, 'violet', v);
            },
            b: (box, y, v) => [1, 2, 3].forEach((k) => {
              range(k).forEach((i) => box(530 + k * 60, y + 26 - i * 28, 24, 24, 'blue', i === k - 1 ? 1 : 1 - 0.85 * v));
              range(k).forEach((i) => box(556 + (k - 1 + v) * 60, y + 26 - i * 28, 24, 24, 'pink', k === 3 ? 1 : 1 - 0.85 * v));
            }),
            c: (box, y, v) => [1, 2, 3].forEach((k) => {
              box(lerp(600 + k * 36, 520 + k * 36, v), y + 46 - k * 14, 28, k * 14, 'blue');
              box(lerp(600 + k * 36, 660 + k * 36, v), y + 46 - lerp(k * 14, 0, v) - 2 ** k * 5, 28, 2 ** k * 5, 'orange');
            }),
          };
          const names = rows.map(([m, y, , name]) => {
            s.at(m);
            mini(y, pics[m]);
            const l = s.label(name, [1010, y], { size: 46 });
            l.show(0.4, { delay: 0.6 });
            return l;
          });
          s.at('back', 0.2);
          head.hide(0.3);
          names[0].pulse(0.9, { by: 1.25 });
          s.tex('\\violet{\\frac12+\\frac16+\\frac{1}{12}+\\cdots+\\frac{1}{9900}}=\\gold{\\frac{99}{100}}', [640, 78], { size: 50 }).write(1.2, { delay: 0.3 });
        },
      },
    ],
  };
};
