// 百分数及其应用
// 核心画面：一把写着 0% 到 100% 的尺子，先量 100 元，再被拉长去量 110 元，同样的 10% 变宽了
export default ({ range }) => {
  const HAN = '零一二三四五六七八九';
  const zhe = (p) => (p >= 100 ? '不打折' : `${HAN[Math.floor(p / 10)]}${p % 10 ? HAN[p % 10] : ''}折`);

  return {
    scenes: [
      {
        title: '一涨一降',
        say: '一个书包，原价 100 元。[up]店主先涨价 10%，没人买；[down]又赶紧降价 10%。[eq]涨了 10%，降了 10%，一来一回，正好抵消。[q]现在的价钱，还是 100 元吗？',
        draw(s) {
          const bag = s.icon('🎒', [330, 320], { size: 330 });
          s.at(0);
          bag.pop(0.5);
          const pivot = [760, 90];
          const tag = s.poly([[640, 190], [760, 110], [880, 190], [880, 400], [640, 400]], { c: 'gold', w: 6, fill: 0.16, pivot });
          const hole = s.circle([760, 160], 12, { c: 'gold', w: 5 });
          s.group(tag, hole).show(0.4);
          const p0 = s.label('100', [760, 300], { size: 92, weight: 700 });
          p0.show(0.4, { delay: 0.3 });
          s.label('元', [760, 370], { size: 36, c: 'dim' }).show(0.4, { delay: 0.3 });
          s.at('up');
          const a = s.label('涨 $10\\%$', [1110, 205], { size: 64, c: 'green' });
          a.show();
          s.arrow([950, 260], [950, 150], { c: 'green', w: 9 }).draw(0.6);
          const p1 = p0.set('?', 0.3, { c: 'green' });
          s.at('down');
          const b = s.label('降 $10\\%$', [1110, 395], { size: 64, c: 'pink' });
          b.show();
          s.arrow([950, 340], [950, 450], { c: 'pink', w: 9 }).draw(0.6);
          const p2 = p1.set('??', 0.3, { c: 'pink' });
          s.at('eq');
          s.group(a, b).pulse(0.8, { by: 1.15, gap: 0.8 });
          s.at('q');
          p2.pulse(1, { by: 1.35 });
          bag.pulse(0.9, { by: 1.15 });
        },
        ask: { q: '涨 10%，再降 10%，现在多少钱？', options: ['正好 100 元', '比 100 元便宜', '比 100 元贵'], answer: 1, why: '两次的 10%，不是同一个东西的 10%。先弄清百分数在说什么，再回来算账。' },
      },
      {
        title: '每 100 个里',
        say: '两个人比投篮。[m]小明投 20 个，中 13 个；[h]小华投 25 个，中 16 个。谁更准？投的次数不一样，不好比。[same]那就都按投 100 个来算。[m5]小明的 20 个，照样子来 5 遍，中 65 个；[h4]小华来 4 遍，中 64 个。[pct]每 100 个里中 65 个，就是 65%。[cmp]这回能比了，小明准一点点。',
        draw(s) {
          const g = 42;
          const make = (ox, oy, per, cols, blocks, hit, c) => {
            // 每一遍占一块；最后整理成 10 列，投中的排在前面
            const rows = per / cols;
            const across = 10 / cols;
            const home = (i) => {
              const j = i % per;
              return [ox + (j % cols) * g, oy + Math.floor(j / cols) * g];
            };
            const spread = (i) => {
              const b = Math.floor(i / per);
              const j = i % per;
              return [ox + ((b % across) * cols + (j % cols)) * g, oy + (Math.floor(b / across) * rows + Math.floor(j / cols)) * g];
            };
            const rank = (i) => {
              const b = Math.floor(i / per);
              const j = i % per;
              return j < hit ? b * hit + j : blocks * hit + b * (per - hit) + (j - hit);
            };
            const tidy = (i) => [ox + (rank(i) % 10) * g, oy + Math.floor(rank(i) / 10) * g];
            const w = s.swarm(100, { r: 18, shape: 'square', c: 'faint', layout: home });
            s.at(0);
            w.paintOnly((i) => i % per < hit, c, 0);
            w.fadeOnly((i) => i >= per, 0, 0);
            return { w, spread, tidy, per };
          };
          const M = make(150, 150, 20, 10, 5, 13, 'gold');
          const H = make(750, 150, 25, 5, 4, 16, 'blue');
          s.at(0.1);
          s.label('小明', [339, 80], { size: 46, c: 'gold' }).show();
          s.label('小华', [939, 80], { size: 46, c: 'blue' }).show();
          s.icon('🏀', [230, 80], { size: 56 }).pop();
          s.icon('🏀', [830, 80], { size: 56 }).pop();
          s.at('m');
          M.w.show(0.5);
          const lm = s.label('$\\frac{13}{20}$', [339, 595], { size: 56, c: 'gold' });
          lm.show(0.4, { delay: 1 });
          s.at('h');
          H.w.show(0.5);
          const lh = s.label('$\\frac{16}{25}$', [939, 595], { size: 56, c: 'blue' });
          lh.show(0.4, { delay: 1 });
          s.at('same');
          s.group(lm, lh).pulse(0.8, { by: 1.2 });
          const copy = (o) => {
            o.w.fadeOnly((i) => i >= o.per, 1, 0.3);
            o.w.arrange(o.spread, 1.1);
            o.w.arrange(o.tidy, 0.9, { delay: 1.5 });
          };
          s.at('m5', 0.6);
          copy(M);
          s.at('h4', 0.2);
          copy(H);
          s.at('pct');
          const pm = lm.set('$\\frac{65}{100}=65\\%$', 0.4, { size: 58 });
          s.at('pct', 1.2);
          lh.set('$\\frac{64}{100}=64\\%$', 0.4, { size: 58 });
          s.at('cmp', 0.4);
          s.label('$>$', [639, 595], { size: 72 }).pop();
          pm.pulse(0.9, { by: 1.15 });
        },
      },
      {
        title: '打八折',
        say: '再看打折。[bad]打八折，是便宜了 80% 吗？[no]可不是！八折，是按原价的 80% 卖，[save]只便宜 20%。[price]240 元的衣服，八折是 192 元。[s75]七五折呢？就是原价的 75%，[pay]只要 180 元。[all]这里的 100%，永远是原价。',
        draw(s) {
          const x0 = 110;
          const L = 1060;
          const y = 230;
          const h = 130;
          const p = s.num(100, { min: 10, max: 100, step: 5, label: '按原价的百分之几卖', fmt: (v) => `${Math.round(v)}%` });
          const P = () => Math.round(p.v);
          s.at(0);
          const old = s.rect(x0, y, L, h, { c: 'dim', w: 4, fill: 0.08 });
          old.show(0.3);
          const pay = s.rect(x0, y, () => (L * p.v) / 100, h, { c: 'gold', fill: 0.5, w: 5 });
          pay.show(0.3);
          const save = s.rect(() => x0 + (L * p.v) / 100, y, () => L * (1 - p.v / 100), h, { c: 'pink', fill: 0.22, w: 4 });
          save.show(0.3);
          const ticks = range(0, 11).map((i) => s.line([x0 + (i * L) / 10, y + h + 14], [x0 + (i * L) / 10, y + h + (i % 5 ? 32 : 44)], { c: 'dim', w: 4 }));
          const nums = [0, 50, 100].map((v) => s.label(`$${v}\\%$`, [x0 + (v * L) / 100, y + h + 72], { size: 38, c: 'dim' }));
          s.group(ticks, nums).show(0.3, { gap: 0.03 });
          const top = s.label('一件衣服 **240 元**', [640, 180], { size: 48 });
          top.show();
          const name = s.label(() => zhe(P()), [640, 100], { size: 76, weight: 700 });
          s.at('bad');
          top.hide(0.3);
          name.show(0.3);
          p.to(80, 1);
          s.at('no', 1);
          s.label(() => `付 $${P()}\\%$`, [x0, 185], { size: 52, c: 'gold', dir: 'right', gap: 0 }).show();
          pay.pulse(0.9, { by: 1.6 });
          s.at('save');
          s.label(() => `省 $${100 - P()}\\%$`, [x0 + L, 185], { size: 52, c: 'pink', dir: 'left', gap: 0 }).show();
          save.pulse(0.9, { by: 1.8 });
          s.at('price');
          s.label(() => `$240\\times\\gold{${P()}\\%}=${+((240 * P()) / 100).toFixed(1)}$ 元`, [640, 540], { size: 80 }).show();
          s.at('s75');
          p.to(75, 0.9);
          s.at('pay');
          name.pulse(0.8, { by: 1.2 });
          s.at('all');
          old.pulse(0.9, { by: 2 });
          nums[2].color('gold');
          nums[2].pulse(0.9, { by: 1.4 });
        },
      },
      {
        title: '100% 换人了',
        say: '回头看那个书包。[r1]涨价的时候，100% 是 100 元。[ten]它的 10%，是 10 元，[add]涨到了 110 元。[r2]轮到降价，尺子拉长了：现在的 100%，变成 110 元！[elv]它的 10%，是 11 元，[sub]砍掉 11 元，[res]只剩 99 元。[why]涨的时候加 10 元，降的时候减 11 元，当然回不去。',
        draw(s) {
          const x0 = 90;
          const u = 10; // 1 元 = 10 像素
          const y = 300;
          const h = 130;
          const X = (v) => x0 + v * u;
          const base = s.num(100);
          const bar = s.rect(x0, y, 1000, h, { c: 'gold', fill: 0.42, w: 5 });
          s.at(0);
          bar.draw(0.7);
          const price = s.label('100 元', [X(50), y + h / 2], { size: 56 });
          price.show();
          // 百分尺
          const rul = [
            s.line([x0, 200], () => [X(base.v), 200], { c: 'blue', w: 6 }),
            ...range(11).map((i) => s.line(() => [X((base.v * i) / 10), 200], () => [X((base.v * i) / 10), 200 - (i % 5 ? 20 : 34)], { c: 'blue', w: 5 })),
            ...[0, 50, 100].map((v) => s.label(`$${v}\\%$`, () => [X((base.v * v) / 100), 134], { size: 42, c: 'blue' })),
          ];
          s.at('r1').group(rul).show(0.4, { gap: 0.03 });
          s.at('ten');
          const seg = s.rect(x0, 206, () => base.v, 40, { c: 'blue', fill: 0.6, w: 0 });
          seg.show(0.3);
          const lt = s.label(() => `$10\\%$ 是 ${base.v > 105 ? 11 : 10} 元`, () => [X(base.v / 10) + 18, 250], { size: 42, dir: 'right', gap: 0, c: 'blue' });
          lt.show();
          s.at('add');
          const plus = s.rect(X(0), y, 100, h, { c: 'green', fill: 0.5, w: 5 });
          plus.show(0.2);
          plus.move([1000, 0], 1);
          s.group(seg, lt).hide(0.3, { delay: 0.8 });
          const lp = s.label('$+10$', [X(105), y + h + 40], { size: 50, c: 'green' });
          lp.show(0.4, { delay: 0.9 });
          const p110 = price.set('110 元', 0.4);
          s.at('r2', 0.8);
          base.to(110, 1.2);
          const ring = s.rect(x0, y, 1100, h, { c: 'blue', w: 7 });
          ring.draw(1, { delay: 1 });
          s.at('elv');
          ring.hide(0.3);
          s.group(seg, lt).show(0.3);
          seg.pulse(0.7, { by: 1.4 });
          s.at('sub');
          const cut = s.rect(X(0), y, 110, h, { c: 'pink', fill: 0.6, w: 5 });
          cut.show(0.2);
          cut.move([990, 0], 1);
          const lm = s.label('$-11$', [X(104.5), y + h + 96], { size: 50, c: 'pink' });
          lm.show(0.4, { delay: 0.9 });
          s.at('res', -0.1);
          plus.hide(0.2);
          bar.hide(0.2);
          s.rect(x0, y, 990, h, { c: 'gold', fill: 0.42, w: 5 }).show(0.2);
          cut.move([990, 210], 0.8);
          cut.hide(0.6, { delay: 0.5 });
          s.group(lp, lm).hide(0.4, { delay: 0.3 });
          p110.set('99 元', 0.4).pulse(0.8, { by: 1.3, delay: 0.4 });
          const line = s.line([X(100), y - 20], [X(100), y + h + 120], { c: 'ink', w: 4, dash: true });
          line.draw(0.5, { delay: 0.6 });
          s.label('原来的 100 元', [X(100) - 16, y + h + 96], { size: 38, dir: 'left', gap: 0, c: 'dim' }).show(0.4, { delay: 0.8 });
          s.at('why');
          s.label('加的 10，按 100 算；减的 11，按 110 算', [560, 600], { size: 42 }).show();
        },
      },
      {
        title: '问一句是谁',
        say: '再练一个。[y1]图书馆去年 4000 本书，[y2]今年 4600 本，多了百分之几？[more]多出来 600 本，[div]要跟去年比：600 除以 4000，是 15%。[who]比谁多，谁就是 100%。[fin]以后看见百分数，先问一句：它说的 100%，是谁？',
        draw(s) {
          const x0 = 230;
          const u = 880 / 4600;
          const bar = (y, a, b, c, f = 0.42) => s.rect(x0 + a * u, y, (b - a) * u, 110, { c, fill: f, w: 5 });
          s.at('y1');
          s.label('去年', [x0 - 30, 125], { size: 48, c: 'dim', dir: 'left', gap: 0 }).show();
          const b1 = bar(70, 0, 4000, 'gold');
          b1.draw(0.6);
          s.label('4000 本', [x0 + 2000 * u, 125], { size: 50 }).show(0.4, { delay: 0.4 });
          s.at(0);
          s.icon('📚', [110, 520], { size: 130 }).pop();
          s.at('y2');
          s.label('今年', [x0 - 30, 295], { size: 48, c: 'dim', dir: 'left', gap: 0 }).show();
          bar(240, 0, 4000, 'gold', 0.2).draw(0.6);
          s.label('4600 本', [x0 + 2000 * u, 295], { size: 50 }).show(0.4, { delay: 0.4 });
          const ex = bar(240, 4000, 4600, 'green', 0.55);
          ex.show(0.4, { delay: 0.5 });
          s.at('more');
          ex.pulse(0.9, { by: 1.8 });
          s.label('多 600', [x0 + 4300 * u, 385], { size: 46, c: 'green' }).show();
          s.at('div');
          b1.pulse(0.9, { by: 1.8 });
          s.tex('\\green{600}\\div\\gold{4000}=15\\%', [680, 490], { size: 86 }).write(1.6);
          s.at('who');
          s.label('$100\\%$', [x0 + 4000 * u + 24, 125], { size: 60, c: 'gold', dir: 'right', gap: 0 }).pop();
          b1.fill(0.65, 0.4);
          s.at('fin', 1.2);
          s.label('$100\\%$ 是谁？', [680, 595], { size: 56, c: 'gold', weight: 700 }).pop();
        },
      },
    ],
  };
};
