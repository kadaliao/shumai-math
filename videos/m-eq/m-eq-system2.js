// 二元一次方程组
// 核心画面：两张小票叠起来，一样的东西成对抵掉，只剩一杯咖啡，两个未知数变成一个
export default ({ range }) => {
  const CUP = '☕';
  const CAKE = '🍰';
  /** 小票的纸：圆角底板，下边是锯齿 */
  const paper = (s, x, y, w, h, o = {}) => {
    const n = Math.round(w / 24);
    const teeth = range(n * 2 + 1).map((i) => [x + w - (i * w) / (n * 2), y + h + (i % 2 ? 14 : 0)]);
    return s.poly([[x, y], [x + w, y], ...teeth], { c: 'dim', fill: 0.12, w: 3, glow: 0, ...o });
  };
  const items = (s, spec, pos, size = 78) => [...spec].map((ch, i) => s.icon(ch === 'c' ? CUP : CAKE, pos(i), { size }));

  return {
    scenes: [
      {
        title: '单价糊掉了',
        say: '桌上有一张小票。[item]2 杯咖啡，2 块蛋糕，[sum]一共 66 元，单价糊掉了。[a]咖啡要是 20 元，蛋糕就是 13 元；[b]咖啡要是 10 元，蛋糕就是 23 元。[many]一个贵了，另一个就便宜，总能凑成 66。[so]光有一张小票，答案多得数不清。',
        draw(s) {
          const x = s.num(20, { min: 3, max: 30, step: 1, label: '一杯咖啡 $x$', fmt: (v) => `${Math.round(v)} 元` });
          const X = () => x.v;
          const Y = () => 33 - x.v;
          const n = (f) => () => String(f === X ? Math.round(x.v) : 33 - Math.round(x.v));
          s.at(0);
          paper(s, 110, 66, 360, 500).show(0.5);
          const cups = items(s, 'cc', (i) => [190 + i * 92, 170]);
          const cakes = items(s, 'kk', (i) => [190 + i * 92, 310]);
          const blur = [170, 310].map((y) => s.custom((ctx, { c }) => {
            ctx.fillStyle = c('faint', 0.55);
            for (let i = 0; i < 6; i++) {
              ctx.beginPath();
              ctx.ellipse(366 + i * 11, y + (i % 2 ? 6 : -5), 17, 12, i, 0, 7);
              ctx.fill();
            }
          }));
          s.at('item');
          s.group(cups).pop(0.4, { gap: 0.25 });
          s.group(cakes).pop(0.4, { gap: 0.25, delay: 0.9 });
          s.at('sum');
          s.line([140, 408], [440, 408], { c: 'dim', w: 3, dash: true }).draw(0.4);
          const tot = s.label('合计 66 元', [290, 482], { size: 50 });
          tot.show();
          s.at('sum', 1.5);
          s.group(blur).show(0.5, { gap: 0.3 });
          // 右边：总长不变的一条，里面怎么分都行
          const L = 540;
          const u = 640 / 66;
          const seg = (from, w, c) => {
            const r = s.rect(() => L + from() * u, 380, () => w() * u, 92, { c, fill: 0.42, w: 3, glow: 0 });
            const l = s.label(n(w), () => [L + (from() + w() / 2) * u, 426], { size: 40 });
            return s.group(r, l);
          };
          const bar = [seg(() => 0, X, 'gold'), seg(X, X, 'gold'), seg(() => 2 * X(), Y, 'pink'), seg(() => 2 * X() + Y(), Y, 'pink')];
          s.at('a');
          const tag = [s.icon(CUP, [600, 170], { size: 96 }), s.label(() => `${n(X)()} 元`, [664, 170], { size: 58, c: 'gold', dir: 'right' }), s.icon(CAKE, [940, 170], { size: 96 }), s.label(() => `${n(Y)()} 元`, [1004, 170], { size: 58, c: 'pink', dir: 'right' })];
          s.group(tag.slice(0, 2)).pop(0.4);
          s.group(tag.slice(2)).pop(0.4, { delay: 1 });
          s.group(bar).show(0.4, { gap: 0.15, delay: 1.2 });
          s.brace([L, 372], [L + 640, 372], { c: 'ink', side: 1, off: 4, label: '66', lab: { size: 44 } }).draw(0.6, { delay: 2 });
          s.at('b', -0.2);
          x.to(10, 1.2);
          s.at('many');
          x.to(26, 1.8);
          s.wait(1.8);
          x.to(6, 1.6);
          s.at('so');
          s.tex(() => `2\\times\\gold{${n(X)()}}+2\\times\\pink{${n(Y)()}}=66`, [L + 320, 560], { size: 54 }).show();
          s.at('so', 0.8);
          x.to(24, 1.8);
        },
      },
      {
        title: '第二张小票',
        say: '又翻出一张！[r2]3 杯咖啡，2 块蛋糕，84 元。[eq]设咖啡 x 元，蛋糕 y 元：[e1]第一张是 {$2x+2y=66$|2x 加 2y 等于 66}，[e2]第二张是 {$3x+2y=84$|3x 加 2y 等于 84}。[both]价钱是同一份，所以两个式子要同时成立，这就是方程组。[q]对着看，你看出什么了吗？',
        draw(s) {
          const P = [[90, 'cckk', 66], [660, 'ccckk', 84]].map(([x, spec, sum], j) => {
            const ps = paper(s, x, 60, 530, 300);
            const it = items(s, spec, (i) => [x + 76 + i * 94, 160], 80);
            const l = s.line([x + 30, 246], [x + 500, 246], { c: 'dim', w: 3, dash: true });
            const t = s.label(`合计 ${sum} 元`, [x + 265, 300], { size: 46 });
            return { ps, it, l, t, j };
          });
          const show = (p) => {
            p.ps.show(0.4);
            s.group(p.it).pop(0.35, { gap: 0.18, delay: 0.3 });
            s.group(p.l, p.t).show(0.4, { delay: 0.6 });
          };
          s.at(0);
          show(P[0]);
          s.at('r2');
          show(P[1]);
          s.at('eq');
          s.group(s.label(`${CUP} $=\\gold{x}$ 元`, [355, 440], { size: 46 }), s.label(`${CAKE} $=\\pink{y}$ 元`, [925, 440], { size: 46 })).show(0.4, { gap: 0.9 });
          const e = [s.tex('2\\gold{x}+2\\pink{y}=66', [355, 540], { size: 62 }), s.tex('3\\gold{x}+2\\pink{y}=84', [925, 540], { size: 62 })];
          s.at('e1');
          e[0].write(0.9);
          s.at('e2');
          e[1].write(0.9);
          s.at('both');
          // 两个方程搬到中间，上下对齐，再用大括号括起来
          e[0].to([660, 514], 0.8);
          e[1].to([660, 592], 0.8);
          const br = s.path([[452, 491], [434, 491], [434, 539], [418, 553], [434, 567], [434, 615], [452, 615]], { c: 'ink', w: 4 });
          br.draw(0.6, { delay: 0.8 });
          s.group(e).pulse(0.7, { by: 1.1, gap: 0.4, delay: 1.3 });
          s.at('q');
          s.group(P[0].it).pulse(0.6, { by: 1.3, gap: 0.2 });
          s.group(P[1].it).pulse(0.6, { by: 1.3, gap: 0.2, delay: 1 });
        },
        ask: { q: '对着看两张小票，一杯咖啡多少钱？', options: ['18 元', '21 元', '有两个未知数，算不出来'], answer: 0, why: '两张差多少东西，就差多少钱。差了什么，差了几元？下面叠起来看。' },
      },
      {
        title: '叠起来一减',
        say: '把两张上下对齐。[c]咖啡对咖啡，抵掉两杯；[k]蛋糕对蛋糕，全部抵掉。[one]只剩一杯咖啡！[m]钱也减一减：84 减 66，18 元。[eq]写成式子，左边减左边，右边减右边，y 就没了。[back]放回第一张：66 减 36，还剩 30 元，一块蛋糕 15 元。[name]让一个未知数消失，这一招叫消元。',
        draw(s) {
          const px = (i) => 170 + i * 128;
          const [A, B] = [120, 280];
          const top = items(s, 'ccckk', (i) => [px(i), A], 92);
          const bot = items(s, 'cckk', (i) => [px(i + 1), B], 92);
          const box = [paper(s, 90, 50, 1100, 130), paper(s, 90, 212, 1100, 130)];
          const sums = [s.label('84 元', [1000, A], { size: 56 }), s.label('66 元', [1000, B], { size: 56 })];
          s.at(0).group(box, top, bot, sums).show(0.4);
          const meet = (i, d) => {
            const [p, q] = [top[i + 1], bot[i]];
            p.move([0, 80], 0.55, { delay: d });
            q.move([0, -80], 0.55, { delay: d });
            s.group(p, q).hide(0.35, { delay: d + 0.5 });
          };
          s.at('c');
          meet(0, 0.2);
          meet(1, 0.7);
          s.at('k');
          meet(2, 0.2);
          meet(3, 0.7);
          s.at('one');
          top[0].pulse(0.9, { by: 1.6 });
          s.at('m');
          s.group(box[1], sums[1]).hide(0.4, { delay: 0.8 });
          sums[1].move([0, -160], 0.8);
          const m18 = s.label('$84-66=$ 18 元', [930, A], { size: 52, c: 'gold' });
          sums[0].hide(0.3, { delay: 0.7 });
          m18.show(0.4, { delay: 0.9 });
          s.at('eq');
          m18.hide(0.3);
          s.label('18 元', [240, A], { size: 60, c: 'gold', dir: 'right' }).show(0.4);
          const at = [640, 410];
          const e1 = s.tex('(\\p{a}{3\\gold{x}}\\p{b}{+2\\pink{y}})-(\\p{c}{2\\gold{x}}\\p{d}{+2\\pink{y}})=\\p{e}{84-66}', at, { size: 62 });
          e1.write(1.6);
          s.at('eq', 2.4);
          s.group(e1.part('b'), e1.part('d')).pulse(0.8, { by: 1.12 });
          const e2 = s.tex('\\p{a}{\\gold{x}}=\\p{e}{18}', at, { size: 84 });
          s.at('eq', 3.6);
          e1.become(e2, 1);
          s.at('back');
          const f1 = s.tex('2\\times\\gold{18}+2\\pink{y}=66', [420, 540], { size: 60 });
          f1.show();
          const f2 = s.tex('\\pink{y}=15', [900, 540], { size: 84 });
          s.at('back', 3.6);
          f2.pop();
          s.at('name');
          e2.pulse(0.8, { by: 1.2 });
          f2.pulse(0.8, { by: 1.2, delay: 0.5 });
          const k = s.icon(CAKE, [560, A], { size: 92 });
          k.pop(0.4);
          s.label('15 元', [630, A], { size: 60, c: 'pink', dir: 'right' }).show(0.4, { delay: 0.2 });
        },
      },
      {
        title: '再买一遍',
        say: '要是两张对不齐呢？[a]一张是 1 杯咖啡、2 块蛋糕，48 元；[b]一张是 3 杯咖啡、1 块蛋糕，69 元。[copy]那就照第二张，再买一遍！[al]6 杯咖啡，2 块蛋糕，138 元。[sub]蛋糕一样多了，一减，剩 5 杯咖啡，90 元，一杯还是 18 元。[miss]当心，东西买两遍，钱也得付两遍。',
        draw(s) {
          const px = (i) => 160 + i * 100;
          const Y = [110, 270, 430];
          const box = Y.map((y) => paper(s, 90, y - 62, 1100, 122));
          const a = items(s, 'ckk', (i) => [px([0, 6, 7][i]), Y[0]], 82);
          const b = items(s, 'ccck', (i) => [px([0, 1, 2, 6][i]), Y[1]], 82);
          const b2 = items(s, 'ccck', (i) => [px([0, 1, 2, 6][i]), Y[1]], 82);
          const sa = s.label('48 元', [1080, Y[0]], { size: 50 });
          const sb = s.label('69 元', [1080, Y[1]], { size: 50 });
          s.at(0).group(box[0]).show(0.5);
          s.at('a', -0.5);
          s.group(a, sa).pop(0.35, { gap: 0.2 });
          s.at('b', -0.2);
          box[1].show(0.4);
          s.group(b, sb).pop(0.35, { gap: 0.2 });
          s.at('copy');
          box[2].show(0.4);
          s.group(b2).show(0.1);
          s.group(b2).move([0, Y[2] - Y[1]], 0.8, { gap: 0.1 });
          const sc = s.label('69 元', [1080, Y[2]], { size: 50 });
          sc.show(0.4, { delay: 0.9 });
          s.at('al');
          // 两张并成一张
          [3, 4, 5, 7].forEach((k, i) => b2[i].move([px(k) - px([0, 1, 2, 6][i]), 0], 0.8, { delay: i * 0.08 }));
          box[2].hide(0.4, { delay: 0.5 });
          sc.hide(0.3);
          const s138 = sb.set('138 元', 0.4);
          s138.pulse(0.7, { by: 1.3, delay: 0.5 });
          s.at('al', 1.9);
          s.group(b[3], b2[3], a[1], a[2]).pulse(0.7, { by: 1.3 });
          s.at('sub');
          const meet = (p, q, d) => {
            p.move([0, 80], 0.5, { delay: d });
            const mv = q === b2[3] ? [px(7) - px(6), -80] : [0, -80];
            q.move(mv, 0.5, { delay: d });
            s.group(p, q).hide(0.3, { delay: d + 0.45 });
          };
          meet(a[0], b[0], 0);
          meet(a[1], b[3], 0.3);
          meet(a[2], b2[3], 0.6);
          s.group(sa, box[0]).hide(0.4, { delay: 1.1 });
          const s90 = s138.set('90 元', 0.4, { c: 'gold' });
          s.at('sub', 2.4);
          s.group(b[1], b[2], b2[0], b2[1], b2[2]).pulse(0.6, { by: 1.3, gap: 0.15 });
          const at = [640, 430];
          const e = s.tex('5\\gold{x}=90,\\quad \\gold{x}=18', at, { size: 72 });
          s.at('sub', 1.6);
          e.show();
          s.at('miss');
          e.hide(0.3);
          s90.pulse(0.6, { by: 1.2 });
          const q1 = s.tex('3\\gold{x}+\\pink{y}=69', [280, 440], { size: 54 });
          const q2 = s.tex('\\blue{2\\times}(3\\gold{x}+\\pink{y})=\\blue{2\\times}69', [830, 440], { size: 54 });
          const ar = s.arrow([452, 440], [524, 440], { c: 'dim' });
          s.wait(0.3);
          q1.show();
          ar.draw(0.4, { delay: 0.5 });
          q2.show(0.4, { delay: 0.8 });
          const no = s.label('写成 $6\\gold{x}+2\\pink{y}=69$ 就错了', [640, 560], { size: 46, c: 'red' });
          no.show(0.4, { delay: 2 });
          no.pulse(0.8, { by: 1.12, delay: 2.6 });
        },
      },
      {
        title: '换成一样的东西',
        say: '还有一招，不减，改成换。[c]店员说，一块蛋糕比一杯咖啡便宜 3 元。[y]这就是 {$y=x-3$|y 等于 x 减 3}。[sw]把小票上的蛋糕换成咖啡，换一块，找回 3 元；[two]两块都换，找回 6 元，所以代进去要加括号。[five]现在只剩咖啡：5 杯减 6 元，等于 84。[ans]一杯，18 元。',
        draw(s) {
          const px = (i) => 170 + i * 140;
          const Y = 130;
          paper(s, 90, 50, 1100, 160).show(0.4);
          s.at(0);
          const it = items(s, 'ccckk', (i) => [px(i), Y], 96);
          const sum = s.label('84 元', [1050, Y], { size: 58 });
          s.group(it, sum).pop(0.35, { gap: 0.1 });
          s.at('c');
          const tag = s.panel(300, 262, 680, 110, { c: 'pink' });
          tag.show();
          const rule = [s.icon(CAKE, [400, 317], { size: 74 }), s.tex('=', [500, 317], { size: 62 }), s.icon(CUP, [600, 317], { size: 74 }), s.label('$-$ 3 元', [770, 317], { size: 50 })];
          s.group(rule).show(0.4, { gap: 0.35 });
          s.at('y');
          const at = [640, 450];
          const e0 = s.tex('\\pink{y}=\\gold{x}-3', at, { size: 66 });
          e0.show();
          s.at('sw');
          const cups = [3, 4].map((i) => s.icon(CUP, [px(i), Y], { size: 96 }));
          const refunds = [3, 4].map((i) => s.label('$-3$', [px(i) + 56, Y + 44], { size: 40, c: 'red', bg: true }));
          const swap = (k, d) => {
            it[3 + k].move([0, -90], 0.5, { delay: d });
            it[3 + k].hide(0.4, { delay: d + 0.1 });
            cups[k].move([0, 120], 0);
            cups[k].show(0.2, { delay: d + 0.2 });
            cups[k].move([0, 0], 0.6, { delay: d + 0.2 });
            refunds[k].pop(0.4, { delay: d + 0.8 });
          };
          swap(0, 1.4);
          s.at('two');
          swap(1, 0);
          const e1 = s.tex('3\\gold{x}+2(\\p{s}{\\gold{x}-3})=84', at, { size: 66 });
          s.at('two', 1.2);
          s.group(refunds).pulse(0.7, { by: 1.4, gap: 0.3 });
          e0.hide(0.3);
          e1.show(0.4, { delay: 0.3 });
          e1.part('s').pulse(0.8, { by: 1.2, delay: 1.6 });
          s.at('five');
          const e2 = s.tex('5\\gold{x}-6=84', [640, 560], { size: 66 });
          s.group(it.slice(0, 3), cups).pulse(0.6, { by: 1.3, gap: 0.15 });
          e2.show(0.4, { delay: 1 });
          s.at('ans');
          e2.hide(0.3);
          const e3 = s.tex('5\\gold{x}=90,\\quad\\gold{x}=18', [640, 560], { size: 76 });
          e3.show(0.4, { delay: 0.2 });
          e3.pulse(0.8, { by: 1.15, delay: 0.7 });
        },
      },
      {
        title: '两张都对得上',
        say: '减也好，换也好，都是为了一件事：[one]让两个未知数，变成一个。[put]把 18 和 15 放回两张小票：[k1]第一张，36 加 30，对！[k2]第二张，54 加 30，也对！[pair]两张都对得上的这一对数，才是方程组的解。',
        draw(s) {
          const nodes = [s.tex('\\gold{x},\\ \\pink{y}', [360, 100], { size: 84 }), s.arrow([500, 100], [760, 100], { c: 'dim', w: 5 }), s.tex('\\gold{x}', [880, 100], { size: 96 }), s.label('消元', [630, 56], { size: 40, c: 'dim' })];
          s.at(0);
          nodes[0].show();
          s.at('one', -0.3);
          nodes[1].draw(0.7);
          s.group(nodes[2], nodes[3]).pop(0.5, { gap: 0.4 });
          const rows = [['cckk', 66, 36, 250], ['ccckk', 84, 54, 400]].map(([spec, sum, cup, y]) => {
            const b = paper(s, 90, y - 66, 1100, 124);
            const nc = [...spec].filter((q) => q === 'c').length;
            const it = items(s, spec, (i) => [160 + (i < nc ? i : i + (3 - nc)) * 104, y - 20], 66);
            const f = s.tex(`\\gold{${cup}}+\\pink{30}=${sum}`, [840, y], { size: 60 });
            const ok = s.path([[1080, y + 2], [1104, y + 28], [1150, y - 30]], { c: 'green', w: 11 });
            return { b, it, f, ok, nc };
          });
          s.at('put', -0.2);
          rows.forEach((r, j) => s.group(r.b, r.it).show(0.4, { delay: j * 0.3 }));
          rows.forEach((r, j) => {
            const y = [250, 400][j];
            r.it.forEach((ic, i) => {
              const cup = i < r.nc;
              s.label(cup ? '18' : '15', [160 + (cup ? i : i + (3 - r.nc)) * 104, y + 34], { size: 36, c: cup ? 'gold' : 'pink' }).pop(0.35, { delay: 1 + j * 0.5 + i * 0.1 });
            });
          });
          s.at('k1');
          rows[0].f.show();
          rows[0].ok.draw(0.5, { delay: 1.2 });
          s.at('k2');
          rows[1].f.show();
          rows[1].ok.draw(0.5, { delay: 1.2 });
          s.at('pair');
          const sol = s.tex('\\begin{cases}\\gold{x}=18\\\\ \\pink{y}=15\\end{cases}', [640, 556], { size: 46 });
          sol.pop(0.5);
          sol.pulse(0.9, { by: 1.12, delay: 0.7 });
          s.group(rows.map((r) => r.ok)).pulse(0.7, { by: 1.5, gap: 0.3, delay: 1.4 });
        },
      },
    ],
  };
};
