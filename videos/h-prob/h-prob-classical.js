// 古典概型与概率的性质
// 核心画面：两颗骰子的全部结果是一张 36 格的地图，事件就是地图上的一块地盘；和为 7 是最长的那条斜线，概率就是数格子
export default ({ range, lerp, clamp, rnd }) => {
  const U = 82;
  const L = 170;
  const T = 112;
  const six = range(6);
  const cen = (r, c) => [L + (c + 0.5) * U, T + (r + 0.5) * U];
  const cellsOf = (test) => six.flatMap((r) => six.filter((c) => test(r + 1, c + 1)).map((c) => [r, c]));
  const SUM = (n) => cellsOf((a, b) => a + b === n);
  const ONE6 = cellsOf((a, b) => a === 6 || b === 6);

  // 地图：格子、每格的点数和、两边的骰子
  const board = (s, { t = 0.1, quick = true } = {}) => {
    const grid = s.custom((ctx, { p, c }) => {
      six.forEach((r) => six.forEach((k) => {
        const q = clamp(p * 11 - r - k);
        if (!q) return;
        ctx.strokeStyle = c('dim', 0.7 * q);
        ctx.fillStyle = c('ink', 0.045 * q);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.rect(L + k * U + 2, T + r * U + 2, U - 4, U - 4);
        ctx.fill();
        ctx.stroke();
      }));
    });
    const rows = six.map((r) => s.die([L - 48, T + (r + 0.5) * U], r + 1, { size: 56, c: 'gold' }));
    const cols = six.map((k) => s.die([L + (k + 0.5) * U, T - 46], k + 1, { size: 56, c: 'blue' }));
    if (quick) {
      s.at(t);
      s.group(rows, cols).show(0.3);
      grid.draw(0.7);
    }
    return { grid, rows, cols };
  };
  const sums = (s) => six.flatMap((r) => six.map((c) => s.label(String(r + c + 2), cen(r, c), { size: 34, c: 'dim' })));
  /** 一块地盘：几个格子涂上颜色 */
  const land = (s, list, col, o = {}) => list.map(([r, c]) => s.rect(L + c * U + 3, T + r * U + 3, U - 6, U - 6, { c: col, w: 3, fill: 0.42, glow: 0, ...o }));

  return {
    scenes: [
      {
        title: '押 7 还是押 8',
        say: '两颗骰子一起掷，[roll]猜点数的和，押 7 还是押 8？[s7]7 可以是 1 加 6、2 加 5、3 加 4，三种凑法。[s8]8 可以是 2 加 6、3 加 5、4 加 4，也是三种。[q]看起来一样多，那押哪个，都无所谓？',
        draw(s) {
          const d = [s.die([560, 190], 3, { size: 130, c: 'ink' }), s.die([720, 190], 5, { size: 130, c: 'ink' })];
          s.at(0.1).group(d).pop(0.4, { gap: 0.15 });
          s.at('roll', -0.2);
          d[0].roll(4, 1.1);
          d[1].roll(3, 1.1);
          const head = [s.label('7', [320, 190], { size: 130, c: 'green', weight: 700 }), s.label('8', [960, 190], { size: 130, c: 'pink', weight: 700 })];
          s.at('roll', 1.5).group(head).pop(0.5, { gap: 0.6 });
          const pair = (a, b, x, y) => s.group(s.die([x - 62, y], a, { size: 78, c: 'ink' }), s.label('+', [x, y], { size: 44, c: 'dim' }), s.die([x + 62, y], b, { size: 78, c: 'ink' }));
          const put = (name, list, x) => list.forEach(([a, b], i) => {
            s.at(name, 0.9 + i * 0.75);
            pair(a, b, x, 340 + i * 105).pop(0.35, { gap: 0.05 });
          });
          put('s7', [[1, 6], [2, 5], [3, 4]], 320);
          put('s8', [[2, 6], [3, 5], [4, 4]], 960);
          s.at('q');
          s.label('3 种', [530, 445], { size: 56, c: 'green', weight: 700 }).pop(0.4);
          s.label('3 种', [750, 445], { size: 56, c: 'pink', weight: 700 }).pop(0.4, { delay: 0.4 });
          s.label('=', [640, 445], { size: 56, c: 'dim' }).pop(0.4, { delay: 0.8 });
          d[0].roll(6, 1, { delay: 1.6 });
          d[1].roll(2, 1, { delay: 1.6 });
        },
        ask: { q: '猜两颗骰子的点数和，押 7 还是押 8？', options: ['都一样，各有三种凑法', '押 7', '押 8'], answer: 1, why: '三种凑法，并不是一样容易出现的。给两颗骰子染上不同的颜色，就看出来了。' },
      },
      {
        title: '36 格地图',
        say: '把两颗骰子染成金色和蓝色。[row]金的决定哪一行，[col]蓝的决定哪一列，正好 36 格，[eq]每一格的机会一样大。[a]金 3 蓝 4，是这一格；[b]金 4 蓝 3，是另一格。[c]可是两个 4，只有这一格！[d]和是 7 的，占 6 格；[e]和是 8 的，只有 5 格。[win]押 7，更划算。',
        draw(s) {
          const g = board(s, { quick: false });
          const big = [s.die([1010, 190], 2, { size: 120, c: 'gold' }), s.die([1160, 190], 5, { size: 120, c: 'blue' })];
          s.at(0.1).group(big).pop(0.4, { gap: 0.2 });
          s.at('row', -0.1).group(g.rows).pop(0.3, { gap: 0.12 });
          s.at('col', -0.1).group(g.cols).pop(0.3, { gap: 0.12 });
          s.at('col', 1).group(g.grid).draw(1.4);
          const R = rnd(7);
          const rain = s.swarm(360, { r: 4, c: 'ink', layout: () => [L + 8 + R() * (6 * U - 16), T + 8 + R() * (6 * U - 16)] });
          s.at('eq', 0.1);
          rain.pour(1.2);
          rain.dim(0, 0.6, { delay: 2 });
          const see = (name, a, b, col) => {
            s.at(name);
            big[0].roll(a, 0.5);
            big[1].roll(b, 0.5);
            const x = land(s, [[a - 1, b - 1]], col, { fill: 0.6 })[0];
            x.pop(0.4, { delay: 0.5 });
            const t = s.label(`${a}+${b}`, cen(a - 1, b - 1), { size: 34, weight: 700 });
            t.show(0.3, { delay: 0.6 });
            return [x, t];
          };
          const x1 = see('a', 3, 4, 'green');
          const x2 = see('b', 4, 3, 'green');
          const x3 = see('c', 4, 4, 'pink');
          s.at('c', 1.4);
          x3[0].pulse(0.7, { by: 1.5 });
          s.at('d', -0.2);
          s.group(land(s, SUM(7).filter(([r]) => r !== 2 && r !== 3), 'green', { fill: 0.6 })).pop(0.35, { gap: 0.12 });
          s.tex('P(\\text{7})=\\frac{6}{36}', [1000, 380], { size: 62, c: 'green' }).write(0.9, { delay: 0.4 });
          s.at('e', -0.2);
          s.group(land(s, SUM(8).filter(([r]) => r !== 3), 'pink', { fill: 0.6 })).pop(0.35, { gap: 0.12 });
          s.tex('P(\\text{8})=\\frac{5}{36}', [1000, 530], { size: 62, c: 'pink' }).write(0.9, { delay: 0.4 });
          s.at('win');
          s.group(x1[0], x2[0]).pulse(0.8, { by: 1.3 });
        },
      },
      {
        title: '斜线有长有短',
        say: '别的和呢？[s2]和是 2，只有一格。[up]往大走，斜线越来越长，[s7]到 7 最长，[down]再往后又缩回去，[s12]到 12，又剩一格。[pit]和虽然有 11 种，机会可绝不都是 11 分之一。[f]要数，就数一样大的小格子：占了几格，除以总格数，这就是古典概型。',
        draw(s) {
          const n = s.num(2, { min: 2, max: 12, step: 1, label: '点数和', fmt: (v) => String(Math.round(v)) });
          const N = () => Math.round(n.v);
          const ways = (k) => 6 - Math.abs(7 - k);
          board(s);
          const num = sums(s);
          s.at(0.6).group(num).show(0.3, { gap: 0.02 });
          const paint = s.custom((ctx, { c }) => {
            six.forEach((r) => six.forEach((k) => {
              if (r + k + 2 !== N()) return;
              ctx.fillStyle = c('green', 0.45);
              ctx.strokeStyle = c('green');
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.rect(L + k * U + 3, T + r * U + 3, U - 6, U - 6);
              ctx.fill();
              ctx.stroke();
            }));
          });
          const X = (k) => 745 + (k - 2) * 47;
          const bars = s.custom((ctx, { c }) => {
            for (let k = 2; k <= 12; k++) {
              for (let i = 0; i < ways(k); i++) {
                const on = k === N();
                ctx.fillStyle = c(on ? 'green' : 'dim', on ? 0.75 : 0.25);
                ctx.fillRect(X(k) - 19, 350 - i * 34, 38, 30);
              }
            }
          });
          const lab = range(11).map((i) => s.label(() => (N() === i + 2 ? `**${i + 2}**` : `${i + 2}`), [X(i + 2), 408], { size: 30, c: 'dim' }));
          s.at('s2', -0.2).group(paint, bars).show(0.4);
          s.group(lab).show(0.3, { gap: 0.04 });
          const f = s.tex(() => `P=\\green{\\frac{${ways(N())}}{36}}`, [980, 515], { size: 74 });
          f.show(0.4);
          s.at('up', 0.2);
          n.to(6, 2, { ease: 'lin' });
          s.at('s7', -0.1);
          n.to(7, 0.3);
          paint.pulse(0.7, { by: 1.5, delay: 0.4 });
          s.at('down', 0.1);
          n.to(11, 1.6, { ease: 'lin' });
          s.at('s12', -0.1);
          n.to(12, 0.3);
          s.at('pit', 1.2);
          const wrong = s.tex('\\frac{1}{11}\\;?', [880, 110], { size: 66, c: 'red' });
          wrong.pop(0.4);
          const bad = s.line([800, 145], [905, 75], { c: 'red', w: 6 });
          bad.draw(0.4, { delay: 1.6 });
          s.group(lab).pulse(0.4, { by: 1.4, gap: 0.09 });
          s.at('f');
          s.group(wrong, bad).hide(0.4);
          n.to(7, 1.2, { delay: 0.6 });
          s.at('f', 2.6);
          s.group(num.filter((x, i) => Math.floor(i / 6) + (i % 6) === 5)).pulse(0.5, { by: 1.5, gap: 0.22 });
          f.pulse(0.8, { by: 1.2, delay: 1.6 });
        },
        ask: { q: '“至少有一个 6”，在这张地图上占几格？', options: ['11 格', '12 格', '6 格'], answer: 0, why: '一整行 6 格，一整列 6 格，可是角上那格被数了两次。' },
      },
      {
        title: '两块地盘',
        say: '至少有一个 6，[r]是这一行，[c]加这一列，[o]角上那格只算一次，11 格。[seven]再叠上和是 7 的斜线，6 格。[or]那“和是 7 或者有 6”，是 6 加 11，17 格吗？[twice]有两格被踩了两遍！[minus]减掉重复的，剩 15 格，[p]概率是 12 分之 5。',
        draw(s) {
          board(s);
          const row = land(s, six.map((c) => [5, c]), 'violet');
          const col = land(s, range(5).map((r) => [r, 5]), 'violet');
          s.at('r', -0.1).group(row).pop(0.3, { gap: 0.08 });
          s.at('c', -0.1).group(col).pop(0.3, { gap: 0.08 });
          s.at('o').group(row[5]).pulse(0.8, { by: 1.35 });
          const a = s.label('有 6：11 格', [1000, 150], { size: 48, c: 'violet', weight: 700 });
          a.pop(0.4, { delay: 1.2 });
          s.at('seven', 0.2);
          const seven = SUM(7).map(([r, c]) => s.circle(cen(r, c), 27, { c: 'green', w: 5, fill: 0.35, glow: 0 }));
          s.group(seven).pop(0.35, { gap: 0.15 });
          s.label('和是 7：6 格', [1000, 225], { size: 48, c: 'green', weight: 700 }).pop(0.4, { delay: 1 });
          s.at('or', 1.6);
          const w = s.tex('\\green{6}+\\violet{11}=17\\;?', [1000, 350], { size: 66 });
          w.write(0.8);
          s.at('twice', -0.1);
          const both = [seven[0], seven[5]];
          s.group(both, row[0], col[0]).pulse(0.7, { by: 1.4 });
          const mark = [[0, 5], [5, 0]].map(([r, c]) => s.label('2 次', cen(r, c), { size: 32, weight: 700 }));
          s.group(mark).pop(0.4, { gap: 0.3, delay: 0.4 });
          s.at('minus', -0.1);
          w.hide(0.3);
          s.tex('\\green{6}+\\violet{11}-\\orange{2}=15', [1000, 350], { size: 66 }).write(0.9, { delay: 0.2 });
          s.group(both).color('orange', 0.4, { delay: 0.6 });
          s.at('p');
          s.tex('\\frac{15}{36}=\\gold{\\frac{5}{12}}', [1000, 500], { size: 74 }).write(1);
          s.group(row, col, seven.slice(1, 5)).pulse(0.4, { by: 1.2, gap: 0.09, delay: 0.8 });
        },
      },
      {
        title: '碰不上，和铺满',
        say: '两块地盘要是不重叠呢？[ex]和是 7，和是 8，一格都不重，这叫互斥，[add]概率直接相加。[opp]再看有 6，和没有 6，不但不重叠，还正好铺满整张图，这叫对立。[use]对立最省事：[sq]没有 6 的，是 5 乘 5，25 格；[one]用 1 减去它，剩下的就是有 6 的，36 分之 11。',
        draw(s) {
          const g = board(s);
          const A = land(s, SUM(7), 'green');
          const B = land(s, SUM(8), 'pink');
          s.at('ex', -0.1).group(A).pop(0.3, { gap: 0.08 });
          s.at('ex', 1.2).group(B).pop(0.3, { gap: 0.08 });
          const h = s.label('互斥', [1000, 150], { size: 72, weight: 700 });
          h.pop(0.4, { delay: 1.6 });
          s.at('add', -0.1);
          const sum = s.tex('\\green{\\frac{6}{36}}+\\pink{\\frac{5}{36}}=\\frac{11}{36}', [1000, 320], { size: 60 });
          sum.write(1);
          s.at('opp', -0.1);
          s.group(A, B, sum).hide(0.4);
          h.hide(0.3);
          const six6 = land(s, ONE6, 'violet');
          const no6 = land(s, cellsOf((a, b) => a < 6 && b < 6), 'orange', { fill: 0.25 });
          s.at('opp', 0.6).group(six6).pop(0.3, { gap: 0.05 });
          s.at('opp', 2.1).group(no6).pop(0.3, { gap: 0.03 });
          s.at('use', -1.2);
          s.label('对立', [1000, 150], { size: 72, weight: 700 }).pop(0.4);
          s.at('sq', 0.2);
          s.group(no6).pulse(0.4, { by: 1.25, gap: 0.05 });
          s.label('没有 6：25 格', [1000, 260], { size: 48, c: 'orange' }).show(0.4, { delay: 0.8 });
          s.at('one', -0.1);
          s.tex('1-\\orange{\\frac{25}{36}}=\\violet{\\frac{11}{36}}', [1000, 410], { size: 76 }).write(1.1);
          s.group(no6).dim(0.2, 0.6, { delay: 0.6 });
          s.group(six6).pulse(0.4, { by: 1.3, gap: 0.08, delay: 1.4 });
          g.grid.pulse(0.1);
        },
      },
      {
        title: '真掷 3600 次',
        say: '回到开头，押 7 还是押 8？真掷 3600 次看看。[go]按地图算，7 该来 600 次左右，8 该来 500 次左右。[res]果然差不多。[fin]往后算概率，先问自己一句：[eq]我数的这些，机会一样大吗？',
        draw(s) {
          const R = rnd(15);
          const rolls = range(3600).map(() => 2 + Math.floor(R() * 6) + Math.floor(R() * 6));
          const k = s.num(0);
          const X = (n) => 190 + (n - 2) * 90;
          const Y0 = 560;
          const H = 0.62;
          const count = (n, m) => {
            let c = 0;
            for (let i = 0; i < m; i++) if (rolls[i] === n) c++;
            return c;
          };
          const hist = s.custom((ctx, { c }) => {
            const m = Math.round(k.v);
            for (let n = 2; n <= 12; n++) {
              const h = count(n, m) * H;
              const col = n === 7 ? 'green' : n === 8 ? 'pink' : 'dim';
              ctx.fillStyle = c(col, n === 7 || n === 8 ? 0.6 : 0.3);
              ctx.fillRect(X(n) - 34, Y0 - h, 68, h);
              ctx.strokeStyle = c(col);
              ctx.lineWidth = 2;
              ctx.strokeRect(X(n) - 34, Y0 - h, 68, h);
            }
          });
          s.at(0.1);
          s.line([130, Y0], [1150, Y0], { c: 'dim', w: 3, glow: 0 }).draw(0.5);
          s.group(range(11).map((i) => s.label(String(i + 2), [X(i + 2), Y0 + 34], { size: 36, c: i === 5 ? 'green' : i === 6 ? 'pink' : 'dim', weight: 700 }))).show(0.3, { gap: 0.05 });
          hist.show(0.2);
          s.at(1.6);
          k.to(3600, s.marks.res - 1.7, { ease: 'lin' });
          s.label(() => `${Math.round(k.v)} 次`, [225, 130], { size: 56, weight: 700 }).show(0.4);
          s.at('go', 0.2);
          const want = range(11).map((i) => {
            const y = Y0 - (6 - Math.abs(5 - i)) * 100 * H;
            return s.line([X(i + 2) - 40, y], [X(i + 2) + 40, y], { c: 'gold', w: 5, glow: 0 });
          });
          s.group(want).draw(0.3, { gap: 0.08 });
          s.label('金线：按格子算', [260, 205], { size: 36, c: 'gold' }).show(0.4);
          s.at('res', 0.1);
          s.label(String(count(7, 3600)), [X(7), Y0 - 650 * H - 28], { size: 40, c: 'green', weight: 700 }).pop(0.4);
          s.label(String(count(8, 3600)), [X(8), Y0 - 545 * H - 28], { size: 40, c: 'pink', weight: 700 }).pop(0.4, { delay: 0.3 });
          s.at('fin', 0.2);
          s.tex('P=\\frac{\\text{占的格数}}{\\text{总格数}}', [1050, 190], { size: 64 }).write(1);
          s.at('eq', 0.2);
          s.group(want).pulse(0.4, { by: 2, gap: 0.12 });
        },
      },
    ],
  };
};
