// 四则混合运算的顺序
// 核心画面：2+3×4 的两种算法摆成两堆点，一堆 20 个，一堆 14 个；乘号像胶水，把 3 个 4 粘成一团
export default ({ range, clamp }) => {
  const coin = (ctx, c, x, y, r, col, a = 1) => {
    if (a <= 0.01) return;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = c(col, 0.7 * a);
    ctx.fill();
    ctx.strokeStyle = c(col, a);
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  return {
    scenes: [
      {
        title: '一道题两个答案',
        say: '同一道题，2 加 3 乘 4。[east]小东说是 20，[west]小西说是 14，谁也不服谁。[show]把算法摆出来看看。[a]小东先算 2 加 3，得 5，再乘 4，摆了 4 堆，每堆 5 个。[b]小西先算 3 乘 4，得 12，再添上两个。[diff]同一道题，点数怎么能不一样呢？',
        draw(s) {
          const eq = s.tex('\\blue{2}+\\gold{3}\\times4', [640, 80], { size: 100 });
          s.at(0);
          eq.write(1);
          const wall = s.line([640, 160], [640, 610], { c: 'faint', w: 3, dash: true });
          s.at('east', -0.2);
          wall.draw(0.6);
          const L = s.label('小东：**20**', [320, 190], { size: 60 });
          const R = s.label('小西：**14**', [960, 190], { size: 60 });
          L.pop();
          s.at('west');
          R.pop();
          s.at('show').group(L, R).pulse(0.6, { by: 1.12, gap: 0.2 });
          s.at('a');
          const f1 = s.tex('(\\blue{2}+\\gold{3})\\times4', [320, 280], { size: 54, c: 'dim' });
          f1.show();
          const A = s.swarm(20, { r: 17, c: 'gold', layout: (i) => {
            const g = Math.floor(i / 5);
            const j = i % 5;
            return [320 + (g % 2 ? 125 : -125) + (j < 2 ? (j - 0.5) * 44 : (j - 3) * 44), 375 + Math.floor(g / 2) * 125 + (j < 2 ? 0 : 44)];
          } });
          A.paintOnly((i) => i % 5 < 2, 'blue', 0);
          s.at('a', 0.8);
          A.pour(2.2);
          s.at('b');
          const f2 = s.tex('\\blue{2}+\\gold{(3\\times4)}', [960, 280], { size: 54, c: 'dim' });
          f2.show();
          const B = s.swarm(14, { r: 17, c: 'gold', layout: (i) => (i < 12 ? [900 + (i % 4) * 44, 375 + Math.floor(i / 4) * 62] : [1140 + (i - 12) * 44, 437]) });
          B.paintOnly((i) => i >= 12, 'blue', 0);
          s.at('b', 0.8);
          B.pour(2);
          s.at('diff');
          s.label('≠', [640, 440], { size: 90, c: 'pink', weight: 700, bg: true }).pop();
        },
        ask: { q: '$2+3\\times4$ 到底等于几？', options: ['20，从左往右算', '14，先算乘法', '两个都对'], answer: 1, why: '一道题只能有一个答案。为什么是 14？要看看乘号本来是什么意思。' },
      },
      {
        title: '乘号像胶水',
        say: '乘法，本来就是连加的简写。[exp]3 乘 4，就是 3 个 4：4 加 4 加 4。[put]放回算式里，2 加 4，加 4，再加 4，[ans]等于 14。[glue]所以乘号像胶水，把 3 个 4 粘成一整团。先算清这一团，才能去和 2 相加。[rule]全世界都约好了：先乘除，后加减。',
        draw(s) {
          const e1 = s.tex('\\blue{2}+\\gold{\\p{m}{3\\times4}}', [640, 110], { size: 100 });
          s.at(0);
          e1.show(0.4);
          const x = s.num(0);
          s.at(0.5);
          const dots = s.custom((ctx, { c }) => {
            for (let k = 0; k < 2; k++) coin(ctx, c, 190, 340 + k * 74, 26, 'blue');
            for (let g = 0; g < 3; g++) {
              const gx = 420 + g * (240 - 74 * x.v);
              for (let j = 0; j < 4; j++) coin(ctx, c, gx + (j % 2) * 74, 340 + Math.floor(j / 2) * 74, 26, 'gold');
            }
          });
          dots.show(0.5);
          const rings = range(3).map((g) => s.rect(() => 420 + g * (240 - 74 * x.v) - 42, 298, 158, 158, { c: 'gold', w: 5 }));
          s.at('exp').group(rings).draw(0.5, { gap: 0.45 });
          const four = range(3).map((g) => s.label('4', () => [420 + g * (240 - 74 * x.v) + 37, 510], { size: 60, c: 'gold', font: 'serif' }));
          s.group(four).pop(0.4, { gap: 0.45 });
          s.at('put');
          const e2 = s.tex('\\blue{2}+\\gold{\\p{m}{4+4+4}}', [640, 110], { size: 100 });
          e1.become(e2, 0.9);
          s.at('ans');
          const e3 = s.tex('=14', [1010, 110], { size: 100, c: 'green' });
          e2.move([-110, 0], 0.5);
          e3.pop(0.5, { delay: 0.3 });
          s.at('glue');
          x.to(1, 1.1);
          s.group(rings, four).hide(0.4);
          const blob = s.rect(368, 286, 510, 182, { c: 'pink', w: 9, fill: 0.12 });
          s.wait(0.9);
          blob.draw(0.8);
          s.label('一整团：12', [623, 520], { size: 52, c: 'pink' }).show(0.4, { delay: 0.5 });
          s.wait(2.2);
          blob.pulse(0.8, { by: 1.5 });
          s.at('rule');
          s.label('先 × ÷，后 + −', [1078, 377], { size: 48, c: 'ink', weight: 700 }).pop();
        },
      },
      {
        title: '去文具店',
        say: '到文具店里看一看。[pen]一支笔，两元。[nb]3 本本子，一本 4 元，这是 3 份 4 元。[sum]一共 14 元。[more]多买一本本子，只多出一个 4 元；[pen2]笔还是那支笔，两元没有变。算式和付的钱，正好对得上。',
        draw(s) {
          const n = s.num(3, { min: 0, max: 6, step: 1, label: '本子', fmt: (v) => `${Math.round(v)} 本` });
          const N = () => Math.round(n.v);
          const pen = s.icon('✏️', [150, 90], { size: 80 });
          s.at(0);
          pen.show(0.3);
          const penCoins = s.custom((ctx, { c }) => {
            for (let k = 0; k < 2; k++) coin(ctx, c, 270 + k * 62, 90, 23, 'blue');
          });
          s.at('pen');
          penCoins.show(0.3);
          s.at('nb');
          const books = s.custom((ctx, { c, a, p }) => {
            for (let j = 0; j < 6; j++) {
              const q = clamp(n.v - j) * clamp(p * 3 - Math.min(j, 2));
              if (q <= 0.01) continue;
              const y = 180 + j * 78;
              ctx.globalAlpha = a * q;
              ctx.fillStyle = '#fff';
              ctx.font = '60px "PingFang SC", sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('📒', 150, y);
              ctx.globalAlpha = 1;
              for (let k = 0; k < 4; k++) coin(ctx, c, 270 + k * 62, y, 23, 'gold', q);
            }
          });
          books.draw(1.2);
          s.at('sum');
          const eq = s.tex(() => `\\blue{2}+\\gold{${N()}}\\times4`, [890, 220], { size: 96 });
          eq.show();
          const r1 = s.tex(() => `=\\blue{2}+\\gold{${4 * N()}}`, [890, 350], { size: 84 });
          const r2 = s.tex(() => `=${2 + 4 * N()}`, [890, 480], { size: 110, c: 'green' });
          r1.show(0.4, { delay: 0.4 });
          r2.show(0.4, { delay: 0.8 });
          s.at('more');
          n.to(4, 0.8);
          n.to(5, 0.8, { delay: 1.6 });
          s.at('pen2');
          s.rect(90, 42, 290, 96, { c: 'blue', w: 5 }).draw(0.7);
          pen.pulse(0.8, { by: 1.3 });
          n.to(3, 1.2, { delay: 2 });
        },
      },
      {
        title: '请先算我',
        say: '那要是真想先算加法呢？[ppl]4 个人去公园，每人车票两元，门票 3 元。[each]先算一个人的：2 加 3，5 元。[four]4 个人，20 元。[paren]这时候请括号出场，它举着牌子说：请先算我！[no]忘了写括号，就变成只买一个人的车票，14 元，另外 3 个人上不了车。',
        draw(s) {
          const lost = s.num(0);
          const X = (k) => 130 + k * 165;
          const ps = range(4).map((k) => s.person([X(k), 590], { h: 170, c: 'violet' }));
          s.at(0).group(ps).show(0.4, { gap: 0.1 });
          const tick = s.custom((ctx, { c, p }) => {
            for (let k = 0; k < 4; k++) {
              const q = clamp(p * 4 - k);
              for (let j = 0; j < 2; j++) coin(ctx, c, X(k) - 25 + j * 50, 330, 21, 'blue', q * (k > 0 ? 1 - lost.v : 1));
              for (let j = 0; j < 3; j++) coin(ctx, c, X(k) - 48 + j * 48, 250, 21, 'gold', q);
            }
          });
          s.at('ppl', 0.5);
          tick.draw(2);
          s.group(s.label('门票 3 元', [860, 250], { size: 42, c: 'gold' }), s.label('车票 2 元', [860, 330], { size: 42, c: 'blue' })).show(0.4, { gap: 0.4 });
          s.at('each');
          const one = s.rect(X(0) - 86, 205, 172, 400, { c: 'green', w: 5 });
          one.draw(0.7);
          const five = s.tex('\\blue{2}+\\gold{3}=5', [1090, 110], { size: 60 });
          five.show();
          s.at('four');
          const rest = range(1, 4).map((k) => s.rect(X(k) - 80, 205, 160, 400, { c: 'green', w: 4 }));
          s.group(rest).draw(0.5, { gap: 0.2 });
          s.at('paren');
          const big = s.tex('\\p{p}{(}\\blue{2}+\\gold{3}\\p{q}{)}\\times4=20', [370, 110], { size: 88 });
          big.show();
          big.part('p').color('pink');
          big.part('q').color('pink');
          big.part('p').pulse(0.9, { by: 1.5, delay: 0.3 });
          big.part('q').pulse(0.9, { by: 1.5, delay: 0.3 });
          const say = s.label('请先算我！', [1080, 440], { size: 54, c: 'pink', weight: 700, bg: true });
          s.at('paren', 1.4);
          say.pop();
          s.at('no').group(one, rest, say, five).hide(0.3);
          lost.to(1, 0.9);
          big.hide(0.3);
          s.tex('\\blue{2}+\\gold{3}\\times4=14', [370, 110], { size: 88 }).show(0.4);
          s.group(range(1, 4).map((k) => s.circle([X(k), 330], 46, { c: 'red', w: 5, dash: true }))).show(0.3, { gap: 0.15, delay: 0.8 });
        },
        ask: { q: '车上有 18 人，下去 6 人，又上来 4 人，写成 $18-6+4$。能不能先算 $6+4$？', options: ['能，加法比较好算', '不能，要一步一步来'], answer: 1, why: '上来的 4 个人是多出来的。先算 6 加 4，就把他们也赶下车了。' },
      },
      {
        title: '公交车到站',
        say: '车上 18 个人。[off]到站了，下去 6 个，[twelve]剩 12 个；[on]又上来 4 个，[sixteen]16 个。[wrong]要是先算 6 加 4，就等于下去了 10 个人，[eight]只剩 8 个，乱套啦！[rule]加和减是一家的，从左往右，挨个算。乘和除也一样。',
        draw(s) {
          const seat = (i) => [390 + (i % 6) * 100, 180 + Math.floor(i / 6) * 78];
          s.at(0);
          s.custom((ctx, { c }) => {
            ctx.beginPath();
            ctx.roundRect(310, 120, 680, 290, 40);
            ctx.fillStyle = c('orange', 0.12);
            ctx.fill();
            ctx.strokeStyle = c('orange');
            ctx.lineWidth = 7;
            ctx.stroke();
            for (const x of [450, 850]) {
              ctx.beginPath();
              ctx.arc(x, 420, 44, 0, 7);
              ctx.fillStyle = '#0b1026';
              ctx.fill();
              ctx.stroke();
            }
          }).show(0.4);
          const p = s.swarm(18, { r: 25, c: 'blue', layout: seat });
          p.show(0.4);
          const q = s.swarm(4, { r: 25, c: 'pink', layout: (i) => [1380 + i * 90, 420] });
          q.show(0.1);
          let e = s.tex('18', [640, 560], { size: 96 });
          e.show();
          const step = (t, c = 'ink') => {
            e.hide(0.25);
            e = s.tex(t, [640, 560], { size: 96, c });
            e.show(0.3);
          };
          s.at('off');
          p.arrange((i) => [250 - (i - 12) * 90, 540], 0.8, { only: (i) => i >= 12, gap: 0.05 });
          p.fadeOnly((i) => i >= 12, 0, 0.5, { delay: 1.2 });
          step('18-6');
          s.at('twelve');
          step('18-6=12');
          s.at('on');
          q.arrange((i) => seat(12 + i), 0.9, { gap: 0.1 });
          step('18-6+4');
          s.at('sixteen');
          step('18-6+4=16', 'green');
          s.at('wrong');
          step('18-(6+4)', 'red');
          p.fadeOnly((i) => i >= 8 && i < 12, 0.12, 0.6);
          q.fadeOnly(null, 0.12, 0.6);
          s.at('eight');
          step('18-(6+4)=8', 'red');
          s.at('rule');
          p.fadeOnly((i) => i >= 8 && i < 12, 1, 0.5);
          q.fadeOnly(null, 1, 0.5);
          step('18-6+4=16', 'green');
          const ar = s.arrow([400, 620], [880, 620], { c: 'gold', w: 6 });
          ar.draw(1.2);
          ar.signal(1, { delay: 1.4 });
        },
      },
      {
        title: '一步一步写',
        say: '来道长的：60 减 12 乘 3，加 8。[find]先找胶水，12 乘 3 粘在一起，[m]算出 36，别的原样抄下来。[s1]剩下加和减，从左往右：60 减 36，24；[s2]再加 8，32。[fin]先看括号，再看乘除，最后加减。规矩一样，不管谁来算，都是同一个答案。',
        draw(s) {
          const Y = [110, 230, 350, 470];
          const o = { size: 84 };
          const l1 = s.tex('60-\\p{g}{12\\times3}+8', [430, Y[0]], o);
          s.at(0);
          l1.write(1.2);
          const glue = s.rect(318, Y[0] - 56, 274, 112, { c: 'pink', w: 7, fill: 0.12 });
          s.at('find');
          l1.part('g').color('gold');
          glue.draw(0.7);
          s.at('m');
          const l2 = s.tex('=60-\\gold{36}+8', [410, Y[1]], o);
          l2.write(0.9);
          s.at('s1');
          s.wait(1.4);
          s.line([222, Y[1] + 48], [492, Y[1] + 48], { c: 'blue', w: 6 }).draw(0.5);
          const l3 = s.tex('=\\blue{24}+8', [410, Y[2]], o);
          l3.show(0.4, { delay: 0.7 });
          s.at('s2');
          const l4 = s.tex('=32', [410, Y[3]], { size: 100, c: 'green' });
          l4.pop(0.5, { delay: 0.4 });
          s.at('fin');
          const steps = [['1', '括号', 'pink'], ['2', '乘 除', 'gold'], ['3', '加 减', 'blue']].map(([n, t, c], i) => [s.panel(830, 90 + i * 150, 330, 116, { c }), s.label(n, [885, 148 + i * 150], { size: 56, c, weight: 700 }), s.label(t, [1030, 148 + i * 150], { size: 54, c })]);
          steps.forEach((g, i) => s.group(g).show(0.4, { delay: i * 0.75 }));
          s.group(steps[0][1], steps[1][1], steps[2][1]).pulse(0.6, { by: 1.5, gap: 0.3, delay: 3 });
        },
      },
    ],
  };
};
