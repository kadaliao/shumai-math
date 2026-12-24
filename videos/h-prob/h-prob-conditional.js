// 条件概率
export default ({ PI, range, lerp, clamp, rnd }) => {
  // 2000 个人：前 20 个是病人（前 19 个测出阳性），其余健康（紧跟着的 99 个被误报）
  const N = 2000;
  const R = rnd(11);
  const seat = range(N);
  for (let i = N - 1; i > 0; i--) {
    const j = Math.floor(R() * (i + 1));
    [seat[i], seat[j]] = [seat[j], seat[i]];
  }
  const cell = (i) => [48 + (seat[i] % 50) * 16.8, 36 + Math.floor(seat[i] / 50) * 14.4];
  const pct = (v) => `${Math.round(v * 100)}%`;

  return {
    scenes: [
      {
        title: '阳性',
        say: '假设你做了一次检测，[pos]结果是阳性。这种检测挺准：[hit]真有病的人，95% 会测出阳性；[err]没病的人，只有 5% 会被误报。[rare]不过这个病很少见，100 个人里只有 1 个病人。[q]那么，你真的得病的可能性，有多大？',
        draw(s) {
          // 左边一条试纸
          const strip = s.panel(110, 60, 210, 440, { c: 'dim' });
          const win = s.rect(165, 130, 100, 230, { c: 'dim', fill: 0.12, w: 3, glow: 0 });
          const l1 = s.line([178, 195], [252, 195], { c: 'ink', w: 9 });
          const l2 = s.line([178, 290], [252, 290], { c: 'gold', w: 9 });
          s.at(0).cam(215, 304, 1.25, 0.01);
          s.at(0.1).group(strip, win).show(0.4);
          s.at(0.8);
          l1.draw(0.6);
          s.at('pos', -0.3);
          l2.draw(1);
          s.at('pos', 0.5);
          const yes = s.label('阳性', [215, 430], { size: 52, c: 'gold', weight: 700 });
          yes.pop();
          // 右边三行小人
          const row = (y, c, lit) => {
            const w = s.swarm(20, { r: 10, c, layout: (i) => [500 + i * 36, y] });
            return { w, lit };
          };
          s.at('hit', -0.6);
          s.cam(640, 360, 1, 0.9);
          s.at('hit', 0.2);
          const a = row(150, 'red');
          s.label('有病的人', [500, 92], { size: 36, c: 'red', dir: 'right', gap: 0 }).show();
          a.w.show(0.4);
          a.w.fadeOnly((i) => i === 19, 0.18, 0.5, { delay: 0.8 });
          s.label('95% 阳性', [1184, 92], { size: 40, c: 'red', dir: 'left', gap: 0 }).show(0.5, { delay: 0.8 });
          s.at('err');
          const b = row(310, 'blue');
          s.label('没病的人', [500, 252], { size: 36, c: 'blue', dir: 'right', gap: 0 }).show();
          b.w.show(0.4);
          b.w.fadeOnly((i) => i !== 7, 0.18, 0.5, { delay: 0.8 });
          s.label('5% 阳性', [1184, 252], { size: 40, c: 'blue', dir: 'left', gap: 0 }).show(0.5, { delay: 0.8 });
          s.at('rare');
          const all = s.swarm(100, { r: 7, c: 'blue', layout: (i) => [500 + (i % 25) * 28.5, 470 + Math.floor(i / 25) * 28] });
          s.label('100 个人里', [500, 412], { size: 36, dir: 'right', gap: 0 }).show();
          s.label('1 个病人', [1184, 412], { size: 40, c: 'red', dir: 'left', gap: 0 }).show(0.5, { delay: 0.8 });
          all.show(0.5);
          all.paintOnly((i) => i === 38, 'red', 0.4, { delay: 0.8 });
          s.at('q');
          yes.pulse(0.8, { by: 1.25 });
          l2.pulse(0.8, { by: 1.8 });
          s.label('真有病？', [215, 560], { size: 46, c: 'ink', weight: 700 }).pop(0.5, { delay: 0.6 });
        },
        ask: { q: '检测结果是阳性。你真的得病的可能性，大约是多少？', options: ['95% 左右', '一半一半', '16% 左右'], answer: 2, why: '很多人脱口而出 95%。先别急着信，下面把人一个一个请出来数。' },
      },
      {
        title: '两千个人',
        say: '请来 2000 个人。[sick]按百分之一算，得病的有 20 个，剩下 1980 个都健康。挨个去测：[t1]病人里，测出 19 个阳性；[t2]健康的人只误报 5%，可是人多，一下子就有 99 个！[known]你已经知道自己是阳性，那么阴性的人全部退场。[gather]剩下的 118 个里，[ans]真有病的只有 19 个，大约 16%。',
        draw(s) {
          const crowd = s.swarm(N, { r: 4.5, c: 'blue', layout: cell });
          s.at(0);
          crowd.pour(1.6);
          s.label('2000 人', [1075, 80], { size: 46 }).show(0.5, { delay: 0.5 });
          s.at('sick');
          crowd.paintOnly((i) => i < 20, 'red', 0.5);
          s.label('病人 20', [1075, 175], { size: 40, c: 'red' }).show();
          s.label('健康 1980', [1075, 325], { size: 40, c: 'blue' }).show(0.5, { delay: 1.6 });
          // 阳性的人变大变亮
          const who = (i) => (i < 19 ? i : i + 1);
          const plus = s.swarm(118, { r: 11, c: 'blue', layout: (i) => cell(who(i)) });
          s.at('t1', -0.5);
          crowd.fadeOnly(() => true, 0.35, 0.4);
          s.at('t1');
          plus.paintOnly((i) => i < 19, 'red', 0);
          plus.fadeOnly((i) => i >= 19, 0, 0);
          plus.show(0.5);
          s.label('阳性 **19**', [1075, 232], { size: 46, c: 'red' }).pop(0.5, { delay: 0.4 });
          s.at('t2', 1.2);
          plus.fadeOnly((i) => i >= 19, 1, 0.6);
          s.label('阳性 **99**', [1075, 382], { size: 46, c: 'blue' }).pop(0.5, { delay: 0.8 });
          s.at('known', 1.6);
          crowd.hide(1.2);
          s.at('gather');
          const home = (i) => (i < 19 ? [110 + Math.floor(i / 10) * 60, 90 + (i % 10) * 54] : [260 + Math.floor((i - 19) / 10) * 60, 90 + ((i - 19) % 10) * 54]);
          plus.arrange(home, 0.9, { gap: 0.006 });
          s.rect(66, 48, 780, 572, { c: 'gold', fill: 0.05, w: 4 }).draw(1.1, { delay: 0.8 });
          s.at('ans');
          s.tex('\\frac{\\red{19}}{\\gold{118}}\\approx16\\%', [1075, 530], { size: 64 }).write(1);
        },
      },
      {
        title: '世界缩小了',
        say: ['知道了一件事，就划掉不可能的情况，在剩下的里面重新数，这叫条件概率。换个小例子：[cards]3 道选择题，2 道填空题，[draw]依次抽两道，不放回。', '[grid]一格是一种抽法，共 20 种。[a]第一道是选择题的，12 格；[b]两道都是的，6 格。[cut]已经知道第一道是选择题，下面两行就作废，[ratio]6 除以 12，等于一半。[wrong]要是还拿 20 当分母，算的就是“两道都是选择题”，那是另一个问题。'],
        draw(s) {
          const kind = ['选', '选', '选', '填', '填'];
          const say0 = s.tex('P(\\p{b}{B}\\mid \\p{a}{A})', [640, 300], { size: 130 });
          s.at(0.1);
          say0.show(0.6);
          say0.part('b').color('green');
          say0.part('a').color('gold');
          s.at(1.2);
          say0.part('a').pulse(0.9, { by: 1.3 });
          s.at('cards', -1.6);
          say0.hide(0.4);
          const card = kind.map((k, i) => [s.rect(265 + i * 155, 220, 130, 180, { c: 'dim', fill: 0.14, w: 3, glow: 0 }), s.label(k, [330 + i * 155, 310], { size: 60 })]);
          s.at('cards', -0.8);
          card.forEach((c, i) => s.group(c).pop(0.4, { delay: i * 0.18 }));
          s.at('draw');
          s.group(card[1]).move([0, -90], 0.7);
          s.group(card[1]).color('gold');
          s.label('第一道', [485, 370], { size: 34, c: 'gold' }).show(0.4, { delay: 0.6 }).hide(0.3, { delay: Math.max(1.5, s.span('draw', 'grid') - 0.3) });
          s.group(card[3]).move([0, -90], 0.7, { delay: 1 });
          s.group(card[3]).color('green', 0.4, { delay: 1 });
          s.label('第二道', [795, 370], { size: 34, c: 'green' }).show(0.4, { delay: 1.6 }).hide(0.3, { delay: Math.max(1.5, s.span('draw', 'grid') - 0.3) });
          s.at('grid', -0.3);
          card.forEach((c) => s.group(c).hide(0.3));
          // 行：第一道；列：第二道
          const S = 96;
          const X = 205;
          const Y = 130;
          const box = (i, j) => s.rect(X + j * S + 4, Y + i * S + 4, S - 8, S - 8, { c: 'dim', fill: 0.16, w: 2, glow: 0 });
          const all = range(5).map((i) => range(5).map((j) => (i === j ? null : box(i, j))));
          const flat = (f) => all.flatMap((r, i) => r.filter((x, j) => x && f(i, j)));
          s.at('grid');
          const colH = kind.map((k, j) => s.label(k, [X + j * S + S / 2, Y - 34], { size: 36, c: j < 3 ? 'green' : 'dim' }));
          const rowH = kind.map((k, i) => s.label(k, [X - 32, Y + i * S + S / 2], { size: 36, c: i < 3 ? 'gold' : 'dim' }));
          s.group(s.label('第二道', [X + 2.5 * S, 44], { size: 32, c: 'green' }), s.label('第一道', [72, Y + 1.5 * S], { size: 32, c: 'gold' })).show(0.4);
          s.group(rowH).show(0.3);
          s.group(colH).show(0.3);
          s.group(flat(() => true)).pop(0.3, { gap: 0.05 });
          s.at('a');
          s.group(flat((i) => i < 3)).color('gold');
          s.group(flat((i) => i < 3)).pulse(0.7, { by: 1.5 });
          const ta = s.label('第一道选择题：**12** 格', [970, 150], { size: 40, c: 'gold' });
          ta.show();
          s.at('b');
          const ab = flat((i, j) => i < 3 && j < 3);
          s.group(ab).fill('green', 0.6);
          s.group(ab).pulse(0.7, { by: 1.6 });
          const tb = s.label('两道都是：**6** 格', [970, 225], { size: 40, c: 'green' });
          tb.show();
          s.at('cut');
          const dead = [...flat((i) => i > 2), rowH[3], rowH[4]];
          s.group(dead).dim(0.08, 0.8, { delay: 0.6 });
          s.rect(X - 6, Y - 6, 5 * S + 12, 3 * S + 12, { c: 'gold', w: 6 }).draw(1.2, { delay: 0.8 });
          const f0 = s.tex('P(\\green{B}\\mid\\gold{A})=\\frac{n(\\gold{A}\\green{B})}{n(\\gold{A})}', [970, 325], { size: 52 });
          f0.show(0.6, { delay: 2 });
          s.at('ratio');
          const f = s.tex('=\\frac{\\green{6}}{\\gold{12}}=\\frac12', [1010, 435], { size: 56 });
          f.write(1);
          s.at('wrong');
          s.group(dead).dim(0.6, 0.5);
          s.group(f0, f).dim(0.4);
          s.tex('P(\\gold{A}\\green{B})=\\frac{\\green{6}}{20}', [970, 560], { size: 56 }).show(0.5, { delay: 0.8 });
        },
        ask: { q: '两件事互斥，就是不可能同时发生。它们算不算互不影响？', options: ['算，井水不犯河水', '不算，影响其实很大'], answer: 1, why: '想一想：一件发生了，另一件的可能性会变成多少？下面用一张图来看。' },
      },
      {
        title: '条件要不要紧',
        say: '把所有可能铺成一个正方形。[w]左边这条的宽，是 A 的概率；[h]绿色的高，是 A 发生时 B 的概率。[area]宽乘高，这块面积，就是 A、B 都发生的概率。[right]右边，是 A 没发生的时候。[eq]要是两边一样高，知不知道 A，对 B 都没影响，这叫独立。[zero]互斥呢？A 一发生，左边的绿色全没了，[note]影响再大不过。',
        draw(s) {
          const g = s.plane({ x: [0, 1], y: [0, 1], box: [205, 30, 510, 510], axes: false });
          const pa = 0.4;
          const h2 = 0.35;
          const h = s.num(0.8, { min: 0, max: 1, step: 0.01, label: 'A 发生时，B 的概率', fmt: (v) => v.toFixed(2) });
          s.at(0);
          g.rect(0, 0, 1, 1, { c: 'dim', w: 4, fill: 0.06, glow: 0 }).draw(1);
          s.at('w');
          const colA = g.rect(0, 0, pa, 1, { c: 'gold', w: 5, fill: 0.08 });
          colA.draw(0.9);
          g.brace([0, 0], [pa, 0], { side: -1, c: 'gold', label: '$P(A)$', lab: { size: 38 } }).draw(0.6, { delay: 0.5 });
          s.at('h');
          const L = g.rect(0, 0, pa, () => h.v, { c: 'green', w: 3, fill: 0.55, glow: 0 });
          L.show(0.5);
          const hb = g.brace([0, 0], () => [0, Math.max(h.v, 0.001)], { side: 1, c: 'green' });
          g.label('$P(B\\mid A)$', () => [0, h.v / 2], { dir: 'left', gap: 34, size: 32, c: 'green' }).show(0.5, { delay: 0.6 });
          hb.draw(0.6, { delay: 0.3 });
          s.at('area');
          L.pulse(0.9, { by: 1.6 });
          s.tex('P(\\gold{A}\\green{B})=\\p{x}{P(\\gold{A})}\\,\\p{y}{P(\\green{B}\\mid\\gold{A})}', [990, 110], { size: 44 }).write(1);
          s.at('right');
          const Rr = g.rect(pa, 0, 1 - pa, h2, { c: 'green', w: 3, fill: 0.3, glow: 0 });
          Rr.show(0.5);
          g.label('$\\overline{A}$', [0.7, 0.9], { size: 44, c: 'dim' }).show();
          g.label('$A$', [0.2, 0.9], { size: 44, c: 'gold' }).show();
          const pb = () => pa * h.v + (1 - pa) * h2;
          s.at('right', 0.8);
          s.group(s.tex(() => `P(\\green{B}\\mid\\gold{A})=${h.v.toFixed(2)}`, [990, 260], { size: 50 }), s.tex(() => `P(\\green{B})=${pb().toFixed(2)}`, [990, 340], { size: 50 })).show(0.5, { gap: 0.4 });
          s.at('eq');
          h.to(h2, 1.4);
          g.line([0, h2], [1, h2], { c: 'ink', w: 3, dash: true }).draw(1, { delay: 1.3 });
          const st = s.label(() => (Math.abs(h.v - h2) < 0.006 ? '一样高：独立' : h.v < 0.006 ? '互斥，不独立' : '不一样高：不独立'), [990, 470], { size: 48, c: 'ink' });
          st.show(0.5, { delay: 1 });
          s.at('zero', 0.5);
          h.to(0, 1.6);
          s.at('note');
          st.pulse(0.9, { by: 1.2 });
          colA.pulse(0.9, { by: 1.8 });
        },
      },
      {
        title: '再看那张试纸',
        say: ['回到开头。[thin]病人只占细细一条，几乎全是阳性；[flat]健康人的阳性只有薄薄一层，可是它很宽。[sum]两块加起来，就是所有的阳性，这是全概率公式。[bayes]红色占其中几成，就是贝叶斯公式。', '[slide]假如这个病变得常见，红色变宽，同样一张阳性，分量就重多了。[back]别把 95% 和 16% 弄混：[end2]检测没有变，变的是你在哪一群人里数。'],
        draw(s) {
          const g = s.plane({ x: [0, 1], y: [0, 1], box: [60, 70, 530, 530], axes: false });
          const p = s.num(0.01, { min: 0.01, max: 0.6, step: 0.01, label: '患病率', fmt: pct });
          s.at(0);
          g.rect(0, 0, 1, 1, { c: 'dim', w: 3, fill: 0.05, glow: 0 }).draw(0.8);
          s.at('thin', 0.4);
          const sick = g.rect(0, 0, () => p.v, 0.95, { c: 'red', w: 3, fill: 0.8 });
          sick.draw(0.9);
          const ls = g.label(() => `病人 ${pct(p.v)}`, [0, 1], { dir: 'ur', size: 34, c: 'red', gap: 10 });
          ls.show();
          s.at('flat');
          const lh = g.label(() => `健康人 ${pct(1 - p.v)}`, [1, 1], { dir: 'ul', size: 34, c: 'blue', gap: 10 });
          lh.show();
          const well = g.rect(() => p.v, 0, () => 1 - p.v, 0.05, { c: 'blue', w: 3, fill: 0.7 });
          well.draw(1.2);
          // 右边：把两块阳性排成一条，看红色占几成
          const post = () => (0.95 * p.v) / (0.95 * p.v + 0.05 * (1 - p.v));
          const e1 = s.tex(() => `${p.v.toFixed(2)}\\times0.95`, [790, 80], { size: 46, c: 'red' });
          const e3 = s.tex(() => `+\\;${(1 - p.v).toFixed(2)}\\times0.05`, [1082, 80], { size: 46, c: 'blue' });
          s.at('thin', 1.4);
          e1.show();
          s.at('flat', 1.4);
          e3.show(0.5);
          s.at('sum');
          s.group(sick, well).pulse(1, { by: 1.8 });
          const e2 = s.tex(() => `=${(0.95 * p.v + 0.05 * (1 - p.v)).toFixed(3)}`, [945, 146], { size: 48, c: 'gold' });
          e2.show(0.5, { delay: 0.5 });
          const BX = 700;
          const BW = 490;
          const bar = [s.rect(BX, 260, () => BW * post(), 90, { c: 'red', w: 2, fill: 0.75, glow: 0 }), s.rect(() => BX + BW * post(), 260, () => BW * (1 - post()), 90, { c: 'blue', w: 2, fill: 0.6, glow: 0 })];
          s.at('sum', 1.6);
          s.group(bar).show(0.6);
          const frame = s.rect(BX - 8, 252, BW + 16, 106, { c: 'gold', w: 4 });
          frame.draw(0.8, { delay: 0.3 });
          s.label('所有的阳性', [945, 222], { size: 34, c: 'gold' }).show(0.4, { delay: 0.4 });
          s.at('bayes');
          bar[0].pulse(0.9, { by: 2 });
          const big = s.label(() => `病人占 **${pct(post())}**`, [945, 425], { size: 60, c: 'red' });
          big.pop();
          s.at('slide');
          s.group(e1, e2, e3).hide(0.3);
          p.to(0.3, 3);
          s.at('back');
          p.to(0.01, 1);
          big.hide(0.3);
          const u1 = s.label('在病人里数：阳性占 **95%**', [945, 440], { size: 42, c: 'red' });
          const u2 = s.label(() => `在阳性里数：病人占 **${pct(post())}**`, [945, 530], { size: 42, c: 'gold' });
          s.group(u1, u2).show(0.5, { gap: 1 });
          s.at('end2');
          s.group(u1, sick).pulse(1, { by: 1.12 });
          s.at('end2', 1.6);
          s.group(u2, frame).pulse(1, { by: 1.12 });
        },
      },
    ],
  };
};
