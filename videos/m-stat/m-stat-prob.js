// 概率初步
// 核心画面：把所有机会一样大的结果摆成一格一格，概率就是亮着的格子占几分之几；一正一反独占两格
export default ({ PI, range, lerp, clamp, rnd }) => {
  const N = 100;
  // 真抛 100 次，每次两枚
  const Q = rnd(3);
  const TOSS = range(N).map(() => [Q() < 0.5, Q() < 0.5]);
  const KIND = TOSS.map(([a, b]) => (a && b ? 0 : a !== b ? 1 : 2));
  const RANK = KIND.map((k, i) => KIND.slice(0, i).filter((x) => x === k).length);
  const TALLY = [0, 1, 2].map((k) => KIND.filter((x) => x === k).length);
  // 真转 60 次，每次停在哪个角度
  const S = rnd(5);
  const SPIN = range(60).map(() => S() * 360);
  const ZONE = SPIN.map((d) => (d < 180 ? 0 : d < 300 ? 1 : 2));
  const HITS = [0, 1, 2].map((k) => ZONE.filter((x) => x === k).length);
  // 真抛 4 组，每组 10 次
  const T = rnd(5);
  const ROWS = range(4).map(() => range(10).map(() => T() < 0.5));

  const NAME = ['两个正面', '一正一反', '两个反面'];
  const WHO = ['小明', '小刚', '小红'];
  const TINT = ['green', 'pink', 'violet'];
  const COLX = [250, 640, 1030];
  const face = (b) => (b ? '正' : '反');

  return {
    scenes: [
      {
        title: '三个人的游戏',
        say: '一次抛两枚硬币，[toss]看看结果。[a]两个正面，算小明赢；[b]一正一反，算小刚赢；[c]两个反面，算小红赢。[three]结果有三种，正好三个人，一人一种。[fair]这个游戏公平吗？',
        draw(s) {
          const c1 = s.coin([540, 160], '正', { r: 74, c: 'dim' });
          const c2 = s.coin([740, 160], '反', { r: 74, c: 'dim' });
          s.at(0).group(c1, c2).pop(0.4);
          s.at('toss', -0.2);
          c1.flip('反', 1.1, { up: 60 });
          c2.flip('正', 1.3, { up: 60 });
          const pair = [['正', '正'], ['正', '反'], ['反', '反']];
          const cards = range(3).map((i) => ({
            p: s.panel(COLX[i] - 160, 290, 320, 330, { c: TINT[i] }),
            coins: pair[i].map((f, j) => s.coin([COLX[i] - 44 + j * 88, 366], f, { r: 38, c: 'dim' })),
            man: s.person([COLX[i] - 60, 600], { h: 150, c: TINT[i] }),
            name: s.label(WHO[i], [COLX[i] + 62, 520], { size: 48, c: TINT[i], weight: 700 }),
          }));
          ['a', 'b', 'c'].forEach((m, i) => {
            s.at(m, -0.2).group(cards[i].p, cards[i].coins).show(0.4);
            s.at(m, 1).group(cards[i].man, cards[i].name).pop(0.4);
          });
          s.at('three', 0.2).group(cards.map((x) => x.p)).pulse(0.6, { gap: 0.4 });
          s.group(cards.map((x) => x.name)).pulse(0.7, { by: 1.25, gap: 0.45 });
          s.at('fair', 0);
          c1.flip('正', 1.6, { up: 70, n: 4 });
          c2.flip('反', 1.8, { up: 70, n: 4 });
          s.label('公平吗？', [1010, 150], { size: 64, c: 'gold', weight: 700 }).pop(0.5, { delay: 0.3 });
        },
        ask: { q: '三个人赢的机会一样大吗？', options: ['一样大，各占三分之一', '不一样，小刚更容易赢', '不一样，小明更容易赢'], answer: 1, why: '光靠想容易吵架，不如真抛 100 次，看看谁赢得多。' },
      },
      {
        title: '真抛一百次',
        say: '不争了，真抛 100 次。[race]每赢一次，就在自己这边码一块砖。小刚的砖，一路领先。[res]数一数，小明 26 次，小刚 53 次，小红 21 次。[why]小刚赢的次数，差不多是别人的两倍。凭什么？',
        draw(s) {
          const k = s.marks;
          const t0 = k['race'];
          const d = k['res'] - t0 - 0.2;
          const at = (t) => Math.max(0, (t - t0) / d) * N;
          const U = 30;
          const Y = 548;
          s.at(0);
          s.line([90, Y + 4], [1190, Y + 4], { c: 'dim', w: 5 }).draw(0.6);
          NAME.forEach((n, i) => s.label(`${WHO[i]}：${n}`, [COLX[i], Y + 48], { size: 38, c: TINT[i] }).show(0.4, { delay: i * 0.1 }));
          const now = () => clamp(Math.floor(at(s.now)), 0, N - 1);
          const c1 = s.coin([590, 74], () => face(TOSS[now()][0]), { r: 44, c: 'dim' });
          const c2 = s.coin([690, 74], () => face(TOSS[now()][1]), { r: 44, c: 'dim' });
          s.at(0.3).group(c1, c2).show();
          const w = s.custom((ctx, { t, c }) => {
            for (let i = 0; i < N; i++) {
              const p = clamp((at(t) - i) / 4);
              if (p <= 0) break;
              const x = COLX[KIND[i]] + ((RANK[i] % 6) - 2.5) * (U + 2);
              const y = Y - (Math.floor(RANK[i] / 6) + 0.5) * (U + 2);
              const yy = lerp(130, y, p * p);
              ctx.fillStyle = c(TINT[KIND[i]], 0.5);
              ctx.strokeStyle = c(TINT[KIND[i]], 1);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(x - U / 2, yy - U / 2, U, U, 5);
              ctx.fill();
              ctx.stroke();
            }
          });
          w.show(0.1);
          const cnt = s.label(() => `第 ${now() + 1} 次`, [1090, 74], { size: 40, c: 'dim' });
          s.at('race').group(cnt).show(0.3);
          s.at('res', -0.1).group(c1, c2).hide(0.3);
          const num = TALLY.map((n, i) => s.label(`${n} 次`, [COLX[i], Y - Math.ceil(n / 6) * (U + 2) - 42], { size: 54, c: TINT[i], weight: 700 }));
          s.at('res', 0.9).group(num).pop(0.4, { gap: 1.1 });
          s.at('why', 0.3).group(num[1]).pulse(1, { by: 1.35 });
          s.group(num[0], num[2]).dim(0.4, 0.5);
          s.label('差不多两倍', [880, 176], { size: 46, c: 'pink' }).pop(0.4, { delay: 1.6 });
        },
      },
      {
        title: '其实是四格',
        say: '给两枚硬币[color]涂上颜色，一枚金，一枚蓝。再看一正一反，[split]原来是两种：金正蓝反，和金反蓝正。[grid]把结果摆成格子，不多不少是四格，[same]每一格的机会一样大。[two]小刚一个人占了两格，当然赢得多。',
        draw(s) {
          const P = [['正', '正'], ['正', '反'], ['反', '正'], ['反', '反']];
          const G = 214;
          const L = 130;
          const Tp = 164;
          const cell = (i) => [L + ((P[i][1] === '正' ? 0 : 1) + 0.5) * G, Tp + ((P[i][0] === '正' ? 0 : 1) + 0.5) * G];
          const st = [250, 640, 640, 1030];
          const sp = [250, 540, 740, 1030];
          const boxes = range(4).map((i) => s.rect(cell(i)[0] - G / 2 + 5, cell(i)[1] - G / 2 + 5, G - 10, G - 10, { c: 'dim', fill: 0.08, w: 3, glow: 0 }));
          const pairs = P.map(([f, g], i) => [s.coin([st[i] - 42, 300], f, { r: 38, c: 'dim' }), s.coin([st[i] + 42, 300], g, { r: 38, c: 'dim' })]);
          const nm = NAME.map((n, i) => s.label(n, [COLX[i], 392], { size: 40, c: TINT[i] }));
          s.at(0).group(pairs, nm).pop(0.4, { gap: 0.03 });
          s.at('color', 0.1);
          pairs.forEach(([a, b], i) => {
            a.color('gold', 0.5, { delay: i * 0.1 });
            b.color('blue', 0.5, { delay: i * 0.1 + 0.5 });
          });
          s.at('split', 0.1);
          [1, 2].forEach((i) => {
            pairs[i][0].to([sp[i] - 42, 300], 0.8);
            pairs[i][1].to([sp[i] + 42, 300], 0.8);
          });
          const ex = [s.label('金正蓝反', [540, 212], { size: 34 }), s.label('金反蓝正', [740, 212], { size: 34 })];
          s.at('split', 1.5).group(ex[0]).pop();
          s.at('split', 2.7).group(ex[1]).pop();
          s.at('grid', -0.2).group(ex, nm).hide(0.3);
          pairs.forEach(([a, b], i) => {
            const [x, y] = cell(i);
            a.to([x - 42, y], 1, { delay: i * 0.12 });
            b.to([x + 42, y], 1, { delay: i * 0.12 });
          });
          s.at('grid', 0.4).group(boxes).show(0.4, { gap: 0.15 });
          s.at('grid', 0.8);
          s.label('蓝正', [L + G / 2, 126], { size: 36, c: 'blue' }).show();
          s.label('蓝反', [L + G * 1.5, 126], { size: 36, c: 'blue' }).show();
          s.label('金正', [74, Tp + G / 2], { size: 36, c: 'gold' }).show();
          s.label('金反', [74, Tp + G * 1.5], { size: 36, c: 'gold' }).show();
          s.at('same', 0.1).group(boxes).pulse(0.6, { by: 2.4, gap: 0.3 });
          s.at('two', -0.1);
          boxes[1].fill('pink', 0.5);
          boxes[2].fill('pink', 0.5);
          boxes[0].fill('green', 0.5, { a: 0.3 });
          boxes[3].fill('violet', 0.5, { a: 0.3 });
          const res = ['小明 $\\dfrac14$', '小刚 $\\dfrac24$', '小红 $\\dfrac14$'].map((t, i) => s.label(t, [920, 206 + i * 152], { size: 54, c: TINT[i], weight: 700 }));
          s.at('two', 0.2).group(res[1]).pop();
          s.at('two', 1).group(res[0], res[2]).show();
          s.group(boxes[1], boxes[2]).pulse(0.9, { by: 2.4, delay: 0.6 });
        },
      },
      {
        title: '亮着的占几分之几',
        say: '这个几分之几，就叫概率。[die]掷一颗骰子，六格，每格机会一样大。[four]点数大于 4，亮两格，概率是六分之二。[all]大于 0 呢，全亮，概率是 1，一定发生。[none]大于 6 呢，一格都不亮，概率是 0，不可能发生。[mid]可能发生、也可能不发生的，都在 0 和 1 之间。',
        draw(s) {
          const k = s.num(4, { min: 0, max: 6, step: 1, label: '点数大于', fmt: (v) => String(Math.round(v)) });
          const K = () => Math.round(k.v);
          const m = () => 6 - K();
          const X = (i) => 165 + i * 190;
          const on = s.num(0);
          const cells = s.custom((ctx, { c }) => {
            for (let i = 0; i < 6; i++) {
              const lit = on.v > 0.5 && i + 1 > K();
              ctx.beginPath();
              ctx.roundRect(X(i) - 84, 162, 168, 168, 12);
              ctx.fillStyle = c(lit ? 'gold' : 'dim', lit ? 0.5 : 0.07);
              ctx.fill();
              ctx.strokeStyle = c(lit ? 'gold' : 'dim', lit ? 1 : 0.5);
              ctx.lineWidth = lit ? 6 : 3;
              ctx.stroke();
            }
          });
          s.at('die', -0.6).group(cells).show(0.4);
          const big = s.group(
            s.tex('P=\\dfrac{\\gold{m}}{n}', [470, 300], { size: 120 }),
            s.label('亮着几格', [650, 238], { size: 48, c: 'gold', dir: 'right' }),
            s.label('一共几格', [650, 366], { size: 48, dir: 'right' }),
          );
          s.at(0).group(big).pop(0.4, { gap: 0.6 });
          s.at('die', -0.7).group(big).hide(0.3);
          const dice = range(6).map((i) => s.die([X(i), 246], i + 1, { size: 96 }));
          s.at('die', -0.4).group(dice).pop(0.4, { gap: 0.12 });
          s.at('four', 0.1);
          const ev = s.label(() => `点数大于 ${K()}`, [360, 78], { size: 54, c: 'gold', weight: 700 });
          ev.show();
          on.to(1, 0.2);
          const f = s.tex(() => `P=\\dfrac{${m()}}{6}${m() === 6 ? '=1' : m() === 0 ? '=0' : ''}`, [880, 74], { size: 50 });
          s.at('four', 1.4).group(f).pop();
          // 0 到 1 的尺子
          const at = (p) => 200 + p * 880;
          const Y = 500;
          const ruler = s.line([at(0), Y], [at(1), Y], { c: 'dim', w: 8 });
          const ends = [0, 1].map((v) => s.line([at(v), Y - 18], [at(v), Y + 18], { c: 'dim', w: 6 }));
          const t = [s.label('0', [at(0), Y + 48], { size: 40 }), s.label('1', [at(1), Y + 48], { size: 40 }), s.label('不可能', [at(0), Y + 98], { size: 38, c: 'dim' }), s.label('一定', [at(1), Y + 98], { size: 38, c: 'dim' })];
          s.at('four', 2.2);
          ruler.draw(0.6);
          s.group(ends, t[0], t[1]).show(0.4, { delay: 0.4 });
          const q = () => (6 - k.v) / 6;
          const pin = s.custom((ctx, { c }) => {
            const x = at(q());
            ctx.fillStyle = c('gold', 1);
            ctx.beginPath();
            ctx.moveTo(x, Y - 12);
            ctx.lineTo(x - 26, Y - 62);
            ctx.lineTo(x + 26, Y - 62);
            ctx.closePath();
            ctx.fill();
            ctx.fillRect(at(0), Y - 4, x - at(0), 8);
          });
          pin.show(0.4, { delay: 0.8 });
          s.at('all', 0.1);
          k.to(0, 1.2);
          t[3].show(0.4, { delay: 1.4 });
          s.at('none', 0.1);
          k.to(6, 1.6);
          t[2].show(0.4, { delay: 1.8 });
          s.at('mid', 0.2);
          const between = s.label('随机事件', [640, Y + 98], { size: 42, c: 'gold' });
          k.to(3, 1);
          between.pop(0.5, { delay: 1 });
          k.to(5, 0.8, { delay: 1.8 });
          k.to(2, 1, { delay: 2.8 });
        },
      },
      {
        title: '格子要一样大',
        say: '换个转盘。[wrong]红、黄、蓝三种颜色，是不是各占三分之一？又上当了，三块不一样大。[cut]把它切成六块一样大的，[r]红占三块，[y]黄占两块，[b]蓝只有一块。[spin]真转 60 次，把停的位置点在边上：[res]红 32 次，黄 19 次，蓝 9 次。',
        draw(s) {
          const O = [330, 326];
          const R = 216;
          const cols = ['red', 'gold', 'blue'];
          const edge = [0, 180, 300, 360];
          const rot = s.num(0); // 转过的角度
          const k = s.marks;
          const A = (d) => -PI / 2 + (d * PI) / 180;
          const lit = [s.num(0.42), s.num(0.42), s.num(0.42)];
          const cut = s.num(0);
          const wheel = s.custom((ctx, { t, c }) => {
            const r0 = rot.v;
            cols.forEach((col, i) => {
              ctx.beginPath();
              ctx.moveTo(...O);
              ctx.arc(O[0], O[1], R, A(edge[i] + r0), A(edge[i + 1] + r0));
              ctx.closePath();
              ctx.fillStyle = c(col, lit[i].v);
              ctx.fill();
              ctx.strokeStyle = c(col, 1);
              ctx.lineWidth = 4;
              ctx.stroke();
            });
            if (cut.v > 0)
              for (let j = 0; j < 6; j++) {
                const p = clamp(cut.v * 6 - j);
                ctx.strokeStyle = c('ink', 0.95);
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(...O);
                ctx.lineTo(O[0] + R * p * Math.cos(A(j * 60 + r0)), O[1] + R * p * Math.sin(A(j * 60 + r0)));
                ctx.stroke();
              }
            const d = k['res'] - k['spin'] - 1.4;
            SPIN.forEach((g, i) => {
              if (t < k['spin'] + 1.2 + (i / 60) * d) return;
              const rr = R + 18 + (i % 2) * 15;
              ctx.fillStyle = c(cols[ZONE[i]], 1);
              ctx.beginPath();
              ctx.arc(O[0] + rr * Math.cos(A(g + r0)), O[1] + rr * Math.sin(A(g + r0)), 7, 0, 7);
              ctx.fill();
            });
            ctx.fillStyle = c('ink', 1);
            ctx.beginPath();
            ctx.arc(O[0], O[1], 13, 0, 7);
            ctx.fill();
          });
          s.at(0).group(wheel).show(0.4);
          s.at(0.2);
          rot.to(-360, 1.3, { ease: 'out' });
          const bad = s.tex('\\dfrac13,\\ \\dfrac13,\\ \\dfrac13\\ ?', [930, 200], { size: 66, c: 'dim' });
          s.at('wrong', 1.6).group(bad).pop();
          s.at('wrong', 4.4).group(bad).hide(0.4);
          s.at('cut', -0.1);
          cut.to(1, 1.2, { ease: 'lin' });
          const Y = [150, 310, 470];
          const tx = ['\\red{\\dfrac36=\\dfrac12}', '\\gold{\\dfrac26=\\dfrac13}', '\\blue{\\dfrac16}'];
          const f = tx.map((z, i) => s.tex(z, [850, Y[i]], { size: 50 }));
          ['r', 'y', 'b'].forEach((mk, i) => {
            s.at(mk, 0);
            lit[i].to(0.85, 0.3);
            lit[i].to(0.42, 0.5, { delay: 0.6 });
            f[i].pop(0.4, { delay: 0.3 });
          });
          s.at('spin', 0.1);
          rot.to(-360 * 3, 1.1, { ease: 'out' });
          const ptr = s.poly([[O[0], O[1] - R - 40], [O[0] - 18, O[1] - R - 74], [O[0] + 18, O[1] - R - 74]], { c: 'ink', fill: 0.9, w: 3 });
          ptr.pop(0.3);
          ptr.hide(0.3, { delay: 1.2 });
          const n = HITS.map((h, i) => s.label(`${h} 次`, [1080, Y[i]], { size: 54, c: cols[i], weight: 700 }));
          s.at('res', 0).group(n).pop(0.4, { gap: 0.9 });
          s.at('res', 2.8);
          s.label('共 60 次', [1080, 566], { size: 38, c: 'dim' }).show();
        },
      },
      {
        title: '不打包票',
        say: '还有一个误会。正面的概率是二分之一，[ten]那抛 10 次，就一定有 5 次正面吗？[go]抛四组看看：[n]7 次，2 次，5 次，又是 7 次。[say]概率说的是机会有多大，不给哪几次打包票。',
        draw(s) {
          const k = s.marks;
          const X = (i) => 170 + i * 82;
          const Y = (r) => 106 + r * 134;
          const half = s.tex('P(\\text{正})=\\dfrac12', [640, 280], { size: 92, c: 'gold' });
          s.at(0.3).group(half).pop();
          s.at('ten', -0.1).group(half).hide(0.3);
          const cs = ROWS.map((row, r) => row.map((f, i) => {
            const q = s.coin([X(i), Y(r)], '正', { r: 34, c: 'gold' });
            return q;
          }));
          s.at('ten', 0.2).group(cs).pop(0.3, { gap: 0.03 });
          const gap = Math.max(0.35, (k['n'] - k['go']) / 4);
          ROWS.forEach((row, r) => row.forEach((f, i) => {
            s.at('go', r * gap + i * 0.05);
            cs[r][i].flip(face(f), 0.9, { up: 34, n: 2 });
          }));
          const res = ROWS.map((row, r) => s.label(`${row.filter(Boolean).length} 次正`, [1110, Y(r)], { size: 54, c: 'ink', weight: 700 }));
          res.forEach((l, r) => {
            s.at('n', Math.max(0, r * 0.95 - 0.1));
            l.pop();
          });
          s.at('say', 0.2);
          // 反面的硬币退下去，只留正面，长短一目了然
          ROWS.forEach((row, r) => {
            let j = 0;
            row.forEach((f, i) => (f ? cs[r][i].to([X(j++), Y(r)], 0.9) : cs[r][i].hide(0.4)));
          });
          const five = s.line([X(4.5), 46], [X(4.5), 566], { c: 'pink', w: 5, dash: true });
          five.draw(0.8, { delay: 1 });
          s.label('5 次', [X(4.5), 600], { size: 36, c: 'pink' }).show(0.4, { delay: 1.5 });
        },
      },
      {
        title: '改公平',
        say: '最后，把那个游戏改公平。[g]四格里，[same]两枚一样的占两格，[diff]一正一反的也占两格。[two]那就两个人玩，一人两格，机会一样大。[last]算概率以前，先问一句：这些格子，一样大吗？',
        draw(s) {
          const P = [['正', '正'], ['正', '反'], ['反', '正'], ['反', '反']];
          const G = 214;
          const O = [430, 326];
          const sz = s.num(0); // 格子被拉歪的程度
          const X = () => [O[0] - G, O[0] + sz.v * 110, O[0] + G];
          const Yy = () => [O[1] - G, O[1] + sz.v * 90, O[1] + G];
          const box = (i) => {
            const cx = i % 2;
            const cy = Math.floor(i / 2);
            return () => [[X()[cx] + 6, Yy()[cy] + 6], [X()[cx + 1] - 6, Yy()[cy] + 6], [X()[cx + 1] - 6, Yy()[cy + 1] - 6], [X()[cx] + 6, Yy()[cy + 1] - 6]];
          };
          const mid = (i) => () => {
            const b = box(i)();
            return [(b[0][0] + b[2][0]) / 2, (b[0][1] + b[2][1]) / 2];
          };
          const cells = range(4).map((i) => s.poly(box(i), { c: 'dim', fill: 0.08, w: 4, glow: 0 }));
          const coins = P.map(([f, g], i) => [s.coin(() => [mid(i)()[0] - 42, mid(i)()[1]], f, { r: 38, c: 'gold' }), s.coin(() => [mid(i)()[0] + 42, mid(i)()[1]], g, { r: 38, c: 'blue' })]);
          s.at(0.1).group(cells).show(0.4, { gap: 0.1 });
          s.at(0.4).group(coins).pop(0.4, { gap: 0.06 });
          s.at('g', 0.1).group(cells).pulse(0.5, { by: 2, gap: 0.12 });
          s.at('same', 0.1);
          cells[0].fill('green', 0.4);
          cells[3].fill('green', 0.4);
          const a = s.label('两枚一样  $\\dfrac24$', [950, 210], { size: 54, c: 'green', weight: 700 });
          a.pop(0.4, { delay: 0.4 });
          s.at('diff', 0.1);
          cells[1].fill('pink', 0.4);
          cells[2].fill('pink', 0.4);
          const b = s.label('一正一反  $\\dfrac24$', [950, 400], { size: 54, c: 'pink', weight: 700 });
          b.pop(0.4, { delay: 0.4 });
          s.at('two', 0.3);
          s.group(a, b).pulse(0.9, { by: 1.15, gap: 0.5 });
          s.at('last', 0.6);
          sz.to(0.8, 0.9);
          const q = s.label('一样大吗？', [950, 306], { size: 56, c: 'gold', weight: 700 });
          s.group(a, b).dim(0.2, 0.4);
          q.pop(0.5, { delay: 0.8 });
          s.at('end', -0.6);
          sz.to(0, 1);
          s.group(a, b).undim(0.6);
          q.hide(0.3);
        },
      },
    ],
  };
};
