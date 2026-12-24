// 整式的加减
// 核心画面：大方砖、长条、小方块各归各堆；减去一整包时，多剪掉的那一段要补回来
export default ({ range, lerp }) => {
  const COL = { b: 'pink', s: 'blue', o: 'gold' };
  /** 一块砖：b 大方砖，s 长条（横放），o 小方块。at 是左上角（可以是函数），X 是 x 的长度，u 是 1 的长度 */
  const tile = (s, kind, at, X, u, o = {}) => {
    const p = typeof at === 'function' ? at : () => at;
    return s.rect(() => p()[0], () => p()[1], kind === 'o' ? u : X, kind === 'b' ? X : u, { c: COL[kind], fill: 0.4, w: 3, glow: 0.5, ...o });
  };

  return {
    scenes: [
      {
        title: '笔本子',
        say: '第一次买了 3 支笔、2 个本子，[again]第二次又买了 2 支笔、5 个本子。[sum]一共多少？5 支笔，7 个本子，谁都会算。[abs]没有人会说：我买了 12 个“笔本子”。[alg]可一换成字母，3a 加 2b，就有人写成了{$5ab$|5 a b}。[q]这到底错在哪儿？',
        draw(s) {
          const box = [s.panel(110, 90, 470, 330, { c: 'blue' }), s.panel(700, 90, 470, 330, { c: 'green' })];
          s.at(0);
          box[0].show(0.3);
          const pens = s.swarm(5, { r: 42, shape: 'text', text: () => '✏️', layout: (i) => (i < 3 ? [225 + i * 120, 180] : [865 + (i - 3) * 130, 180]) });
          const books = s.swarm(7, { r: 42, shape: 'text', text: () => '📘', layout: (i) => (i < 2 ? [285 + i * 120, 325] : [755 + (i - 2) * 90, 325]) });
          s.group(pens, books).show(0.4);
          pens.fadeOnly((i) => i >= 3, 0, 0);
          books.fadeOnly((i) => i >= 2, 0, 0);
          s.at('again');
          box[1].show(0.3);
          pens.fadeOnly((i) => i >= 3, 1, 0.4);
          books.fadeOnly((i) => i >= 2, 1, 0.4);
          s.at('sum');
          s.group(box).hide(0.4);
          pens.arrange((i) => [260 + i * 110, 170], 0.9, { gap: 0.05 });
          books.arrange((i) => [260 + i * 110, 320], 0.9, { gap: 0.05 });
          const n1 = s.label('5 支笔', [1120, 170], { size: 52, c: 'gold' });
          const n2 = s.label('7 个本子', [1120, 320], { size: 52, c: 'blue' });
          n1.show(0.4, { delay: 1 });
          n2.show(0.4, { delay: 1.5 });
          s.at('abs', 0.8);
          const no = s.label('12 个“笔本子”', [640, 500], { size: 60, c: 'dim' });
          no.show();
          const x = s.line([425, 500], [855, 500], { c: 'red', w: 9 });
          x.draw(0.5, { delay: 1.1 });
          s.at('alg', -0.2).group(no, x).hide(0.3);
          s.at('alg', 0.4);
          const f = s.tex('\\gold{3a}+\\blue{2b}', [500, 510], { size: 92 });
          f.show();
          s.at('alg', 2.6);
          s.tex('=5ab', [850, 510], { size: 92, c: 'red' }).pop();
          s.at('q');
          s.group(pens, books).pulse(0.8, { by: 1.15 });
        },
        ask: { q: '$3a+2b$ 能写成 $5ab$ 吗？', options: ['能，把数字加起来，字母抄下来', '不能，$3a+2b$ 就是最后的样子'], answer: 1, why: '$ab$ 是 $a$ 乘 $b$，和“把笔和本子放在一起”是两回事。换成砖块看，更清楚。' },
      },
      {
        title: '三种砖',
        say: '认识三种砖。[b]边长 x 的大方砖，面积是{$x^2$|x 的平方}；[s]长 x、宽 1 的长条，面积是 x；[o]边长 1 的小方块，面积是 1。[pile]现在有两堆砖要合起来。[sort]一样的归到一起：[c1]大方砖 3 块，[c2]长条 5 根，[c3]小方块 5 粒。[rule]合并的是块数，砖的样子一点没变。这样的项，叫同类项。',
        draw(s) {
          // 先看单个
          const demo = [
            [tile(s, 'b', [180, 170], 200, 56), s.label('$x$', [280, 400], { size: 46 }), s.label('$x$', [150, 270], { size: 46 }), s.label('$x^2$', [280, 270], { size: 72 })],
            [tile(s, 's', [560, 242], 200, 56), s.label('$x$', [660, 335], { size: 46 }), s.label('$1$', [532, 270], { size: 46 }), s.label('$x$', [660, 268], { size: 52 })],
            [tile(s, 'o', [990, 242], 200, 56), s.label('$1$', [1018, 335], { size: 46 }), s.label('$1$', [962, 270], { size: 46 }), s.label('$1$', [1018, 270], { size: 46 })],
          ];
          s.at(0.3).group(demo.map((d) => d[0])).pop(0.4, { gap: 0.2 });
          ['b', 's', 'o'].forEach((m, i) => {
            s.at(m, 0.1);
            demo[i][0].pulse(0.7, { by: 1.8 });
            s.group(demo[i].slice(1, 3)).show(0.4);
            demo[i][3].pop(0.4, { delay: 1.1 });
          });
          s.at('pile', -0.3).group(demo).hide(0.3);
          // 两堆：2x²+3x+1 和 x²+2x+4
          const X = 112;
          const u = 32;
          const go = { b: s.num(0), s: s.num(0), o: s.num(0) };
          const from = {
            b: [[90, 150], [330, 300], [760, 210]],
            s: [[230, 170], [100, 330], [360, 210], [930, 160], [960, 380]],
            o: [[240, 270], [700, 380], [920, 260], [1130, 220], [870, 420]],
          };
          const to = {
            b: (i) => [80 + i * 126, 215],
            s: (i) => [600, 175 + i * 42],
            o: (i) => [920 + i * 46, 255],
          };
          const all = {};
          for (const k of ['b', 's', 'o']) all[k] = from[k].map((p, i) => tile(s, k, () => [lerp(p[0], to[k](i)[0], go[k].v), lerp(p[1], to[k](i)[1], go[k].v)], X, u));
          const sep = s.line([640, 130], [640, 470], { c: 'faint', w: 3, dash: true });
          s.at('pile');
          s.group(all.b, all.s, all.o).pop(0.4, { gap: 0.05 });
          sep.show();
          const f = s.tex('(\\pink{2x^2}+\\blue{3x}+\\gold1)+(\\pink{x^2}+\\blue{2x}+\\gold4)'.replace(/\\gold(\d)/g, '\\gold{$1}'), [640, 70], { size: 58 });
          f.show(0.5, { delay: 0.3 });
          s.at('sort');
          sep.hide(0.3);
          s.stagger(['b', 's', 'o'], 0.35, (k) => go[k].to(1, 1.1));
          const res = [['c1', 'b', '3x^2', 262], ['c2', 's', '5x', 656], ['c3', 'o', '5', 1028]].map(([m, k, t, x]) => {
            s.at(m, 0.2);
            s.group(all[k]).pulse(0.6, { gap: 0.1, by: 1.8 });
            const l = s.tex(t, [x, 455], { size: 76, c: COL[k] });
            l.pop(0.5, { delay: 0.3 });
            return l;
          });
          s.at('rule', 0.4);
          s.group([460, 850].map((x) => s.tex('+', [x, 455], { size: 76 }))).show();
          s.group(res).pulse(0.9, { by: 1.2, delay: 0.6 });
          s.at('rule', 3);
          s.label('字母相同，指数也相同：**同类项**', [640, 570], { size: 46 }).show();
        },
      },
      {
        title: '拉一拉 x',
        say: '为什么不同的砖不能混着加？[one]x 是 1 的时候，三块看着一样大。[grow]把 x 拉长：[big]到 3，大方砖胀成 9 倍，[strip]长条只有 3 倍，[small]小方块一动不动。[mix]脾气不一样，硬捏成一项，换个 x 就露馅了。[q]会加了，再看减：要减去的是一整包，括号怎么去？',
        draw(s) {
          const x = s.num(1, { min: 0.5, max: 3, step: 0.1, label: '$x$', fmt: (v) => v.toFixed(1) });
          const u = 100;
          const Y = 430;
          const mk = (cx, w, h, c) => s.rect(() => cx - (w() * u) / 2, () => Y - h() * u, () => w() * u, () => h() * u, { c, fill: 0.4, w: 5 });
          const X = () => x.v;
          const I = () => 1;
          const T = [mk(240, X, X, 'pink'), mk(680, I, X, 'blue'), mk(1050, I, I, 'gold')];
          const base = s.line([60, Y], [1220, Y], { c: 'faint', w: 3 });
          s.at(0);
          base.draw(0.5);
          s.at(0.2).group(T).pop(0.5, { gap: 0.2 });
          const n = (v) => +v.toFixed(2);
          const L = [
            s.tex(() => `x^2=${n(x.v * x.v)}`, [240, Y + 55], { size: 58, c: 'pink' }),
            s.tex(() => `x=${n(x.v)}`, [680, Y + 55], { size: 58, c: 'blue' }),
            s.tex('1', [1050, Y + 55], { size: 58, c: 'gold' }),
          ];
          s.at('one', 0.2).group(L).show(0.5, { gap: 0.15 });
          s.group(T).pulse(0.8, { by: 1.6, delay: 0.8 });
          s.at('grow');
          x.to(3, 1.9);
          const hit = (m, i) => {
            s.at(m, 0.5);
            T[i].pulse(0.8, { by: 2 });
            L[i].pulse(0.8, { by: 1.3 });
          };
          hit('big', 0);
          hit('strip', 1);
          hit('small', 2);
          s.at('mix');
          x.to(0.6, 1.7);
          s.wait(1.9);
          x.to(2, 1.3);
          s.at('q');
          s.tex('P-(a-b)=\\,?', [700, 575], { size: 72 }).pop();
        },
        ask: { q: '$P-(a-b)$，去掉括号是哪一个？', options: ['$P-a-b$', '$P-a+b$'], answer: 1, why: '拿 10 减去“5 减 2”试一试：10 减 3 是 7；10 减 5 再减 2，只有 3。看看差在哪里。' },
      },
      {
        title: '剪多了，补回来',
        say: '一根木条，长 10。[pack]要剪掉的，是 5 减 2 这一整包。[cut]先别管那么多，一刀剪掉 5。[over]剪多了！多剪了 2，[back]接回去。[eq]所以去掉括号，是减 5，加 2。[five]包里的 5，要减掉；[two]包里的减 2，反而成了加 2。[rule]括号前面是减号，里面每一项都要变号。',
        draw(s) {
          const P = 10;
          const A = 5;
          const b = s.num(2, { min: 0, max: 5, step: 0.5, label: '$b$', fmt: (v) => `${+v.toFixed(1)}` });
          const d = s.num(0);
          const r = s.num(0);
          const U = 96;
          const X0 = 160;
          const Y = 170;
          const n = (v) => +v.toFixed(1);
          const bar = (from, len, dy, c, fill) => s.rect(() => X0 + from() * U, () => Y + dy(), () => Math.max(0.001, len() * U), 76, { c, fill, w: 4, glow: 0.4 });
          const whole = s.label('长 10', [X0 + 5 * U, Y - 46], { size: 46, c: 'green' });
          const keep = bar(() => 0, () => P - A, () => 0, 'green', 0.4);
          const good = bar(() => P - A + b.v, () => A - b.v, () => 175 * d.v, 'pink', 0.4);
          const back = bar(() => P - A, () => b.v, () => 175 * (d.v - r.v), 'gold', 0.55);
          const full = bar(() => 0, () => P, () => 0, 'green', 0.4);
          s.at(0);
          full.draw(0.7);
          whole.show();
          s.at('pack');
          const e = s.tex('10-(\\pink{5}-\\gold{2})', [640, 560], { size: 84 });
          e.show();
          s.at('cut', 0.3);
          s.group(keep, good, back).show(0.05);
          full.hide(0.3);
          whole.hide(0.3);
          const knife = s.line([X0 + 5 * U, Y - 40], [X0 + 5 * U, Y + 116], { c: 'ink', w: 5 });
          knife.draw(0.35);
          s.at('cut', 0.9);
          d.to(1, 0.9);
          knife.hide(0.3);
          const cut5 = s.brace([X0 + 5 * U, Y + 251], [X0 + 10 * U, Y + 251], { c: 'pink', side: -1, label: '剪掉 5', lab: { size: 40 }, h: 16, off: 6 });
          cut5.draw(0.5, { delay: 0.7 });
          s.at('over');
          const more = s.label(() => (b.v < 0.45 ? '' : `$${n(b.v)}$`), () => [X0 + (5 + b.v / 2) * U, Y + 38 + 175 * (d.v - r.v)], { size: 46 });
          more.show();
          back.pulse(0.9, { by: 1.9 });
          s.at('back', -0.1);
          cut5.hide(0.3);
          e.hide(0.3);
          r.to(1, 1);
          const kl = s.label('$5$', [X0 + 2.5 * U, Y + 38], { size: 46 });
          kl.show();
          const gone = s.label(() => (b.v > 4.4 ? '' : `$5-${n(b.v)}$`), () => [X0 + (7.5 + b.v / 2) * U, Y + 213], { size: 42 });
          gone.show(0.4, { delay: 0.6 });
          s.at('back', 0.8);
          const left = s.brace([X0, Y], () => [X0 + (5 + b.v) * U, Y], { c: 'green', side: 1, label: () => `剩下 $${n(5 + b.v)}$`, lab: { size: 42 }, h: 16, off: 8 });
          left.draw(0.6);
          s.at('eq');
          const f = s.tex(() => `10-(\\pink{5}-\\gold{${n(b.v)}})=10\\pink{-5}\\gold{+${n(b.v)}}=${n(5 + b.v)}`, [640, 490], { size: 68 });
          f.write(1.4);
          s.at('five').group(keep, good).pulse(0.8, { by: 1.7 });
          s.at('two');
          back.pulse(0.9, { by: 2 });
          more.pulse(0.9, { by: 1.4 });
          s.at('rule', 0.4);
          b.to(3.5, 1);
          s.wait(1.4);
          b.to(2, 0.9);
          s.at('rule', 0.4);
          s.tex('P-(\\pink{a}-\\gold{b})=P\\pink{-a}\\gold{+b}', [640, 590], { size: 68 }).pop();
        },
      },
      {
        title: '三包一模一样',
        say: '括号前要是个数呢？[three]3 乘这一包，就是一模一样的 3 包。[open]拆开来数：大方砖 3 块，[s6]长条 6 根，[o3]小方块 3 粒。[bad]要是只把第一项乘 3，后面照抄，[lost]就等于弄丢了这么多砖。[every]所以每一项，都要乘。',
        draw(s) {
          const X = 116;
          const u = 34;
          const box = [150, 505, 860];
          const panels = box.map((x) => s.panel(x, 100, 270, 215, { c: 'violet' }));
          const g = s.num(0);
          const parts = box.flatMap((x, k) => [
            ['b', [x + 22, 150], [140 + k * 128, 180], k],
            ['s', [x + 144, 150], [600, 130 + 2 * k * 40], k],
            ['s', [x + 144, 194], [600, 130 + (2 * k + 1) * 40], k],
            ['o', [x + 144, 238], [960 + k * 52, 220], k],
          ].map(([kind, p, q, id]) => ({ kind, id, obj: tile(s, kind, () => [lerp(p[0], q[0], g.v), lerp(p[1], q[1], g.v)], X, u) })));
          const f = s.tex('x^2+2x+1', [285, 385], { size: 56 });
          s.at(0);
          panels[0].show(0.3);
          s.group(parts.filter((p) => p.id === 0).map((p) => p.obj)).pop(0.4, { gap: 0.1 });
          f.show();
          s.at('three', 0.2);
          s.group(panels.slice(1)).show(0.4, { gap: 0.4 });
          s.group(parts.filter((p) => p.id > 0).map((p) => p.obj)).pop(0.4, { gap: 0.1, delay: 0.2 });
          const e = s.tex('3(\\pink{x^2}+\\blue{2x}+\\gold{1})', [320, 545], { size: 72 });
          e.show(0.4, { delay: 0.6 });
          s.at('open', -0.2);
          s.group(panels, f).hide(0.3);
          g.to(1, 1.1);
          const sum = [['open', 1.2, '3x^2', 330, 'pink'], ['s6', 0.3, '6x', 658, 'blue'], ['o3', 0.3, '3', 1029, 'gold']].map(([m, dt, t, x, c]) => {
            s.at(m, dt);
            const l = s.tex(t, [x, 420], { size: 72, c });
            l.pop();
            return l;
          });
          s.at('bad', 0.2);
          const w = s.tex('=3x^2+2x+1\\ ?', [880, 545], { size: 72, c: 'red' });
          w.show();
          s.at('lost');
          s.group(parts.filter((p) => p.kind !== 'b' && p.id > 0).map((p) => p.obj)).color('red', 0.3);
          s.group(parts.filter((p) => p.kind !== 'b' && p.id > 0).map((p) => p.obj)).dim(0.22, 0.6, { delay: 0.6 });
          s.at('every', 0.2);
          w.hide(0.3);
          parts.filter((p) => p.kind !== 'b' && p.id > 0).forEach((p) => {
            p.obj.color(COL[p.kind], 0.3);
            p.obj.undim(0.3);
          });
          s.tex('=\\pink{3x^2}+\\blue{6x}+\\gold{3}', [850, 545], { size: 72 }).show(0.4, { delay: 0.2 });
          s.group(sum).pulse(0.8, { by: 1.25, delay: 0.5 });
        },
      },
      {
        title: '收拾干净',
        say: '来一道完整的。[ex1]第一包每项乘 3；[ex2]第二包每项乘负 2，负负得正，别漏了符号。[sort]再把同类的排到一起：[c1]6 个减 2 个，剩 4 个；[c2]负 3 加 6，是 3；[c3]负 2 没有伴，自己留着。[back]到这儿就停。就像笔和本子，摆在一起，已经是最后的答案。',
        draw(s) {
          const top = s.tex('3(\\p{a}{2x^2-xy})-2(\\p{b}{x^2-3xy+1})', [640, 80], { size: 64 });
          s.at(0);
          top.show();
          const cols = [280, 640, 1000];
          const T = [
            ['6x^2', 250, 'pink', 0, 0],
            ['-3xy', 420, 'green', 1, 0],
            ['-2x^2', 640, 'pink', 0, 1],
            ['+6xy', 830, 'green', 1, 1],
            ['-2', 1000, 'gold', 2, 0],
          ].map(([t, x, c, col, row]) => ({ l: s.tex(t, [x, 195], { size: 66, c }), to: [cols[col], 300 + row * 78] }));
          const panels = cols.map((x, i) => s.panel(x - 145, 245, 290, 190, { c: ['pink', 'green', 'gold'][i] }));
          s.at('ex1', 0.3);
          top.part('a').pulse(0.8, { by: 1.15 });
          s.stagger(T.slice(0, 2), 0.6, (q) => q.l.pop());
          s.at('ex2', 0.3);
          top.part('b').pulse(0.8, { by: 1.15 });
          s.stagger(T.slice(2), 0.8, (q) => q.l.pop());
          s.at('sort');
          s.group(panels).show(0.4);
          s.stagger(T, 0.18, (q) => q.l.to(q.to, 0.9));
          [['c1', '4x^2', 'pink', 280], ['c2', '+3xy', 'green', 640], ['c3', '-2', 'gold', 1000]].forEach(([m, t, c, x], i) => {
            s.at(m, 0.2);
            s.group(T.filter((q) => q.to[0] === cols[i]).map((q) => q.l)).pulse(0.7, { by: 1.25 });
            s.link([x, 440], [x, 490], { c, w: 5 }).draw(0.4, { delay: 0.6 });
            s.tex(t, [x, 535], { size: 84, c }).pop(0.5, { delay: 1 });
          });
          s.at('back', 1);
          s.group(panels, T.map((q) => q.l), top).dim(0.3);
          s.swarm(5, { r: 38, shape: 'text', text: (i) => (i < 3 ? '✏️' : '📘'), layout: (i) => [350 + i * 95 + (i > 2 ? 30 : 0), 190] }).pour(0.8, { delay: 0.3 });
          s.tex('\\gold{3a}+\\blue{2b}', [985, 190], { size: 68 }).show(0.4, { delay: 1 });
        },
      },
    ],
  };
};
