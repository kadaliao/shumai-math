// 和差倍问题
// 核心画面：两根左边对齐的条子，一剪刀剪掉长出来的一截，剩下两份一样长；说几倍，就画几份
export default ({ range, lerp }) => {
  const cross = (s, x, y, r = 24) => s.group(s.line([x - r, y - r], [x + r, y + r], { c: 'red', w: 8 }), s.line([x + r, y - r], [x - r, y + r], { c: 'red', w: 8 }));

  return {
    scenes: [
      {
        title: '我来猜数',
        say: '来变个魔术。这里扣着两张卡片，写着两个数，我没看过。[sum]你只要告诉我，它们加起来是 20，[dif]相差 4。[think]嗯，让我想想……[flip]是 12 和 8，对不对？[how]我可没有偷看，秘密是一把剪刀。',
        draw(s) {
          const A = s.card([470, 270], '12', { w: 200, h: 270, up: false, c: 'gold', size: 110 });
          const B = s.card([810, 270], '8', { w: 200, h: 270, up: false, c: 'gold', size: 110 });
          s.at(0).group(A, B).pop(0.5, { gap: 0.3 });
          s.at(4);
          s.group(A, B).pulse(0.7, { by: 1.1, gap: 0.5 });
          s.at('sum', 1.6);
          s.label('加起来 **20**', [440, 510], { size: 60, c: 'green' }).pop();
          s.at('dif');
          s.label('相差 **4**', [840, 510], { size: 60, c: 'pink' }).pop();
          s.at('think');
          s.group(A, B).pulse(0.6, { by: 1.08, gap: 0.4 });
          s.at('flip', 0.1);
          A.flip(0.7);
          B.flip(0.7, { delay: 0.7 });
          s.at('how', 1.4);
          const c = s.icon('✂️', [1110, 270], { size: 150 });
          c.pop();
          c.turn(0.4, 0.4, { delay: 0.7 });
          c.turn(-0.2, 0.4, { delay: 1.2 });
          c.turn(0, 0.4, { delay: 1.7 });
        },
      },
      {
        title: '一剪刀',
        say: '把两个数画成两根条子，左边对齐，一共是 20。[more]长出来的这一截，就是相差的 4。[cut]咔嚓，剪掉它！[same]两根一样长了，还剩 16。[half]两根一样长，平分，一根就是 8。[back]再把剪掉的 4 接回去，8 加 4，大的是 12。',
        draw(s) {
          const d = s.num(4, { min: 0, max: 18, step: 2, label: '相差', fmt: (v) => String(Math.round(v)) });
          const D = () => Math.round(d.v);
          const lo = () => (20 - d.v) / 2;
          const x0 = 210;
          const U = 50;
          const h = 104;
          const y1 = 110;
          const y2 = 250;
          const off = s.num(0);
          const known = s.num(0);
          const big = s.rect(x0, y1, () => lo() * U, h, { c: 'blue', fill: 0.42, w: 4 });
          const small = s.rect(x0, y2, () => lo() * U, h, { c: 'blue', fill: 0.42, w: 4 });
          const px = () => x0 + lo() * U + 40 * off.v;
          const py = () => y1 + 140 * off.v;
          const extra = s.rect(() => (d.v < 0.05 ? -900 : px()), py, () => d.v * U, h, { c: 'pink', fill: 0.42, w: 4 });
          const n1 = s.label('大的', [x0 - 24, y1 + h / 2], { size: 46, dir: 'left', gap: 0 });
          const n2 = s.label('小的', [x0 - 24, y2 + h / 2], { size: 46, dir: 'left', gap: 0 });
          s.at(0).group(n1, n2).show(0.3);
          s.group(big, small, extra).draw(0.9);
          const v1 = s.label(() => (known.v > 0.5 ? `**${10 - D() / 2}**` : ''), () => [x0 + (lo() * U) / 2, y1 + h / 2], { size: 58 });
          const v2 = s.label(() => (known.v > 0.5 ? `**${10 - D() / 2}**` : ''), () => [x0 + (lo() * U) / 2, y2 + h / 2], { size: 58 });
          s.group(v1, v2).show(0.1);
          s.at('more');
          extra.pulse(0.8, { by: 1.8 });
          const v3 = s.label(() => (D() ? `**${D()}**` : ''), () => [px() + (d.v * U) / 2, py() + h / 2], { size: 58, c: 'pink' });
          v3.pop(0.5, { delay: 0.8 });
          s.at('cut', -0.5);
          const sc = s.icon('✂️', [x0 + 8 * U, y1 - 70], { size: 100 });
          sc.show(0.3);
          sc.move([0, 130], 0.7, { delay: 0.4 });
          sc.hide(0.3, { delay: 1.2 });
          s.at('cut', 0.6);
          off.to(1, 0.8);
          s.at('same', 0.8);
          const f1 = s.tex(() => `20-\\pink{${D()}}=${20 - D()}`, [640, 440], { size: 76 });
          f1.write(0.8);
          s.at('half', 1.2);
          const f2 = s.tex(() => `${20 - D()}\\div 2=\\blue{${10 - D() / 2}}`, [640, 555], { size: 76 });
          f2.write(0.8);
          known.set(1);
          s.at('back');
          off.to(0, 0.9);
          s.group(f1, f2).hide(0.3);
          s.at('back', 1);
          const w = [s.label(() => `小的 (20 − ${D()}) ÷ 2 = **${10 - D() / 2}**`, [640, 440], { size: 54, c: 'blue' }), s.label(() => `大的 ${10 - D() / 2} + ${D()} = **${10 + D() / 2}**`, [640, 545], { size: 54, c: 'gold' })];
          s.group(w).show(0.4, { gap: 1.2 });
        },
      },
      {
        title: '不剪也行，补',
        say: '不想剪？那就补。[add]给短的补上 4，两根也一样长了，不过这回都跟大的一样长。[sum]20 加 4，24，[half]平分，一根是 12，先得到大的。[key]剪也好，补也好，都是一个主意：先让它们一样多。',
        draw(s) {
          const x0 = 210;
          const U = 62;
          const h = 110;
          const y1 = 100;
          const y2 = 250;
          s.at(0);
          const L = [s.label('大的', [x0 - 24, y1 + h / 2], { size: 46, dir: 'left', gap: 0 }), s.label('小的', [x0 - 24, y2 + h / 2], { size: 46, dir: 'left', gap: 0 })];
          const big = [s.rect(x0, y1, 8 * U, h, { c: 'blue', fill: 0.42, w: 4 }), s.rect(x0 + 8 * U, y1, 4 * U, h, { c: 'pink', fill: 0.42, w: 4 })];
          const small = s.rect(x0, y2, 8 * U, h, { c: 'blue', fill: 0.42, w: 4 });
          s.group(L, big, small).show(0.4);
          const patch = s.rect(x0 + 8 * U, y2 + 230, 4 * U, h, { c: 'green', fill: 0.42, w: 4 });
          const pt = s.label('**4**', [x0 + 10 * U, y2 + 230 + h / 2], { size: 58, c: 'green' });
          s.at(1.2);
          s.group(patch, pt).pop();
          s.at('add', 0.3);
          s.group(patch, pt).move([0, -230], 1);
          s.at('add', 3);
          s.line([x0 + 12 * U, y1 - 20], [x0 + 12 * U, y2 + h + 20], { c: 'gold', w: 5, dash: true }).draw(0.7);
          s.at('sum');
          s.tex('20+\\green{4}=24', [370, 470], { size: 76 }).write(0.8);
          s.at('half');
          s.tex('24\\div 2=\\gold{12}', [940, 470], { size: 76 }).write(0.8);
          s.at('key', 1.5);
          const g = [s.label('剪：先得小的', [370, 580], { size: 52, c: 'blue' }), s.label('补：先得大的', [940, 580], { size: 52, c: 'gold' })];
          s.group(g).show(0.4, { gap: 0.7 });
          s.group(big, small, patch).pulse(0.8, { by: 1.5, delay: 2 });
        },
      },
      {
        title: '几倍就是几份',
        say: '换一种题。书架两层，一共 96 本书，[tri]上层是下层的 3 倍。[one]别急着算，先画条子。下层少，画 1 份；[three]上层是它的 3 倍，就画同样长的 3 份。[q]好，这 96 本，一共是几份？',
        draw(s) {
          const x0 = 120;
          const U = 255;
          s.at(0);
          const shelf = [s.line([330, 260], [950, 260], { c: 'dim', w: 8 }), s.line([330, 470], [950, 470], { c: 'dim', w: 8 })];
          const books = [...range(15).map((i) => s.rect(340 + i * 40, 260 - 118 - (i * 7) % 26, 34, 114 + ((i * 7) % 26), { c: 'gold', fill: 0.4, w: 3, glow: 0 })), ...range(5).map((i) => s.rect(340 + i * 40, 470 - 118 - (i * 11) % 24, 34, 114 + ((i * 11) % 24), { c: 'blue', fill: 0.4, w: 3, glow: 0 }))];
          s.group(shelf).draw(0.4);
          s.group(books).pop(0.25, { gap: 0.06, delay: 0.3 });
          const all = s.label('一共 **96** 本', [900, 425], { size: 60, c: 'green' });
          s.at(2.2);
          all.pop();
          s.at('tri', 0.2);
          s.group(books.slice(0, 15)).pulse(0.4, { by: 1.6, gap: 0.05 });
          s.at('one', -0.1);
          s.group(shelf, books).hide(0.5);
          const nm = [s.label('上层', [x0, 90], { size: 48, c: 'gold', dir: 'right', gap: 0 }), s.label('下层', [x0, 330], { size: 48, c: 'blue', dir: 'right', gap: 0 })];
          s.group(nm).show(0.4, { delay: 0.6 });
          s.at('one', 2);
          s.rect(x0, 370, U, 110, { c: 'blue', fill: 0.42, w: 4 }).draw(0.6);
          s.label('1 份', [x0 + U / 2, 425], { size: 46 }).show(0.4, { delay: 0.4 });
          s.at('three', 1);
          s.group(range(3).map((i) => s.rect(x0 + i * U, 130, U, 110, { c: 'gold', fill: 0.42, w: 4 }))).draw(0.5, { gap: 0.4 });
          s.group(range(3).map((i) => s.label('1 份', [x0 + (i + 0.5) * U, 185], { size: 46 }))).show(0.3, { gap: 0.4, delay: 0.3 });
          s.at('q');
          all.pulse(1, { by: 1.3 });
        },
        ask: { q: '上层是下层的 3 倍，两层一共 96 本。这 96 本一共是几份？', options: ['3 份', '4 份'], answer: 1, why: '上层 3 份，下层自己也占 1 份，合起来是 4 份。' },
      },
      {
        title: '一共四份',
        say: '把下层这一份，接到上层后面，[four]一共 4 份，是 96 本。[div]96 除以 4，一份是 24 本。[res]所以下层 24 本，上层 3 个 24，72 本。[bad]要是用 96 除以 3，就把下层自己那一份给忘了。',
        draw(s) {
          const k = s.num(3, { min: 1, max: 3, step: 1, label: '上层是下层的', fmt: (v) => `${Math.round(v)} 倍` });
          const K = () => Math.round(k.v);
          const m = s.num(0);
          const show = s.num(0);
          const x0 = 130;
          const U = 255;
          const one = () => 96 / (K() + 1);
          const low = () => [lerp(x0, x0 + K() * U, m.v), lerp(330, 130, m.v)];
          const G = s.custom((ctx, { a, c }) => {
            const box = (x, y, col) => {
              ctx.globalAlpha = a;
              ctx.beginPath();
              ctx.rect(x, y, U, 110);
              ctx.fillStyle = c(col, 0.42);
              ctx.fill();
              ctx.strokeStyle = c(col);
              ctx.lineWidth = 4;
              ctx.stroke();
              ctx.fillStyle = c('ink');
              ctx.font = '600 50px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(show.v > 0.5 ? String(one()) : '1 份', x + U / 2, y + 58);
            };
            for (let i = 0; i < K(); i++) box(x0 + i * U, 130, 'gold');
            box(...low(), 'blue');
          });
          s.at(0);
          G.show(0.4);
          const nm = [s.label('上层', () => [x0, lerp(92, 278, m.v)], { size: 46, c: 'gold', dir: 'right', gap: 0 }), s.label('下层', () => [low()[0], low()[1] + lerp(-38, 148, m.v)], { size: 46, c: 'blue', dir: 'right', gap: 0 })];
          s.group(nm).show(0.4);
          s.at(1.2);
          m.to(1, 1.1);
          s.at('four', -0.2);
          const br = s.brace([x0, 116], [x0 + 4 * U, 116], { c: 'green', side: 1, label: '96 本', lab: { size: 48 } });
          br.draw(0.6);
          s.at('div');
          const f = s.tex(() => `96\\div ${K() + 1}=\\blue{${one()}}`, [640, 420], { size: 88 });
          f.write(1);
          s.at('div', 2);
          show.set(1);
          s.at('res', -0.2);
          br.hide(0.3);
          f.hide(0.3);
          m.to(0, 0.9);
          s.at('res', 0.7);
          const r = [s.label(() => `96 ÷ ${K() + 1} = **${one()}** 本`, [850, 390], { size: 54, c: 'blue' }), s.label(() => `${one()} × ${K()} = **${one() * K()}** 本`, [850, 480], { size: 54, c: 'gold' })];
          r[0].show();
          r[1].show(0.4, { delay: 1.5 });
          s.at('bad', 0.2);
          s.label('96 ÷ 倍数', [560, 585], { size: 52, c: 'red' }).show();
          cross(s, 760, 585).draw(0.3, { delay: 0.8, gap: 0.2 });
        },
        ask: { q: '妈妈比女儿大 24 岁，妈妈的年龄正好是女儿的 4 倍。相差的 24 岁，是几份？', options: ['5 份', '4 份', '3 份'], answer: 2, why: '女儿 1 份，妈妈 4 份，妈妈比女儿多出来的是 3 份。画出来看看。' },
      },
      {
        title: '多出来几份',
        say: '女儿 1 份，妈妈 4 份，还是左边对齐。[diff]多出来的是 3 份，这 3 份就是 24 岁。[one]24 除以 3，一份 8 岁。[ans]女儿 8 岁，妈妈 4 个 8，32 岁。[rule]告诉你和，份数就加；告诉你差，份数就减。',
        draw(s) {
          const x0 = 210;
          const U = 235;
          const y1 = 110;
          const y2 = 300;
          const h = 110;
          const kid = s.rect(x0, y2, U, h, { c: 'blue', fill: 0.42, w: 4 });
          const mom = range(4).map((i) => s.rect(x0 + i * U, y1, U, h, { c: 'gold', fill: 0.42, w: 4 }));
          s.at(0).group(s.label('女儿', [x0 - 24, y2 + h / 2], { size: 48, c: 'blue', dir: 'left', gap: 0 }), kid).show(0.4);
          s.at(1.3);
          s.label('妈妈', [x0 - 24, y1 + h / 2], { size: 48, c: 'gold', dir: 'left', gap: 0 }).show(0.3);
          s.group(mom).draw(0.4, { gap: 0.3 });
          s.at('diff', -0.3);
          s.line([x0 + U, y1 - 20], [x0 + U, y2 + h + 10], { c: 'ink', w: 4, dash: true }).draw(0.5);
          s.at('diff', 0.4);
          s.group(mom.slice(1)).pulse(0.7, { by: 1.8, gap: 0.2 });
          s.brace([x0 + U + 8, y1 + h + 12], [x0 + 4 * U, y1 + h + 12], { c: 'pink', side: -1, label: '3 份 = 24 岁', lab: { size: 48 } }).draw(0.7, { delay: 1 });
          s.at('one');
          const f = s.tex('24\\div 3=8', [840, 400], { size: 80 });
          f.write(0.9);
          const v = [[kid, x0 + U / 2, y2 + h / 2], ...range(4).map((i) => [0, x0 + (i + 0.5) * U, y1 + h / 2])].map(([, x, y]) => s.label('8', [x, y], { size: 56 }));
          s.group(v).pop(0.3, { gap: 0.1, delay: 1.4 });
          s.at('ans', 0.2);
          s.label('女儿 **8** 岁', [380, 500], { size: 54, c: 'blue' }).pop();
          s.label('妈妈 **32** 岁', [840, 500], { size: 54, c: 'gold' }).pop(0.5, { delay: 1.8 });
          s.at('rule', 0.4);
          s.label('知道和：倍数 + 1', [380, 595], { size: 46, c: 'green' }).show();
          s.label('知道差：倍数 − 1', [840, 595], { size: 46, c: 'pink' }).show(0.4, { delay: 1.7 });
        },
      },
      {
        title: '轮到你猜',
        say: '还有个小陷阱：甲给乙 5 本，两人就一样多了，原来差几本？[move]你看，甲少了 5，乙多了 5，[ten]原来差的是 10 本！[me]现在轮到你变魔术：两个数加起来 30，相差 6。[fin]是 18 和 12，猜对了吗？',
        draw(s) {
          const x0 = 200;
          const U = 32;
          const h = 100;
          const y1 = 130;
          const y2 = 300;
          const base = [s.rect(x0, y1, 15 * U, h, { c: 'blue', fill: 0.42, w: 4 }), s.rect(x0, y2, 15 * U, h, { c: 'blue', fill: 0.42, w: 4 })];
          const nm = [s.label('甲', [x0 - 26, y1 + h / 2], { size: 54, dir: 'left', gap: 0 }), s.label('乙', [x0 - 26, y2 + h / 2], { size: 54, dir: 'left', gap: 0 })];
          const p1 = s.rect(x0 + 15 * U, y1, 5 * U, h, { c: 'pink', fill: 0.42, w: 4 });
          const p2 = s.rect(x0 + 20 * U, y1, 5 * U, h, { c: 'pink', fill: 0.42, w: 4 });
          const t1 = s.label('5', [x0 + 17.5 * U, y1 + h / 2], { size: 54 });
          const t2 = s.label('5', [x0 + 22.5 * U, y1 + h / 2], { size: 54 });
          s.at(0).group(nm, base, p1, p2).show(0.4);
          s.at(1.4);
          t2.pop();
          s.group(p2, t2).move([-5 * U, y2 - y1], 1, { delay: 0.4 });
          s.at('move', 0.5);
          p1.pulse(0.7, { by: 1.6 });
          p2.pulse(0.7, { by: 1.6, delay: 1.2 });
          s.at('ten', -0.4);
          s.group(p2, t2).move([0, 0], 0.7);
          t1.pop(0.4, { delay: 0.5 });
          const br = s.brace([x0 + 15 * U, y1 - 14], [x0 + 25 * U, y1 - 14], { c: 'pink', side: 1, label: '10', lab: { size: 58 } });
          br.draw(0.6, { delay: 0.5 });
          s.at('me', -0.1);
          s.group(nm, base, p1, p2, t1, t2, br).hide(0.4);
          const A = s.card([470, 260], '18', { w: 200, h: 270, up: false, c: 'gold', size: 110 });
          const B = s.card([810, 260], '12', { w: 200, h: 270, up: false, c: 'gold', size: 110 });
          s.group(A, B).pop(0.5, { delay: 0.4, gap: 0.2 });
          s.at('me', 2);
          s.label('加起来 **30**', [440, 500], { size: 60, c: 'green' }).pop();
          s.label('相差 **6**', [840, 500], { size: 60, c: 'pink' }).pop(0.5, { delay: 1.3 });
          s.at('fin', 1);
          A.flip(0.7);
          B.flip(0.7, { delay: 0.7 });
        },
      },
    ],
  };
};
