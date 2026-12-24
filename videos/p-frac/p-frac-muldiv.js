// 分数乘除法
// 核心画面：一张方纸横着剪、竖着剪，两次都留下的小格就是积；拿八分之一的小段去量四分之三，数出 6 段
export default ({ range }) => {
  const F = (a, b) => `\\frac{${a}}{${b}}`;
  /** q 个四分之一写成整数或带分数 */
  const quarters = (q) => {
    const w = Math.floor(q / 4);
    const r = ['', F(1, 4), F(1, 2), F(3, 4)][q % 4];
    return w || !r ? `${w}${r}` : r;
  };
  const U = 84;

  return {
    scenes: [
      {
        title: '一台怪机器',
        say: '这台机器会做乘法。[in]放进去 6 米彩带，[x2]乘 2，出来 12 米。[x1]乘 1，进去多长，出来还是多长。[half]那要是乘{$\\frac12$|二分之一}呢？[q]都说乘法越乘越大，这回也会变长吗？',
        draw(s) {
          const y0 = 60;
          const y1 = 480;
          const inn = s.cells([640 - 3 * U, y0], 6, 1, { u: [U, 80], c: 'gold', fill: 0.55 });
          s.at(0);
          inn.pop(0.5);
          const lab = s.label('6 米', [640 - 3 * U - 24, y0 + 40], { size: 42, c: 'gold', dir: 'left', gap: 0 });
          lab.show(0.4, { delay: 0.2 });
          const out = (n, c = 'green') => s.cells([640 - (n * U) / 2, y1], n, 1, { u: [U, 80], c, fill: 0.55 });
          const o12 = out(12);
          const o6 = out(6);
          const box = s.rect(430, 215, 420, 180, { c: 'dim', w: 6, fill: 0.12 });
          const gears = [470, 810].map((x) => s.circle([x, 305], 22, { c: 'dim', w: 6, dash: true }));
          s.at(0.3).group(box, gears).show(0.5);
          const t2 = s.label('$\\times2$', [640, 305], { size: 110, c: 'blue' });
          s.at('in', 0.5);
          t2.show(0.3);
          const run = (first) => {
            inn.move([0, 0], 0);
            if (!first) inn.show(0.3);
            inn.move([0, 200], 0.9, { delay: 0.35 });
            inn.hide(0.35, { delay: 0.8 });
            s.group(gears).turn(first ? 6 : 12, 1.4, { delay: 0.4 });
            box.pulse(0.6, { by: 1.6, delay: 1 });
          };
          s.at('x2', -0.6);
          run(true);
          s.at('x2', 0.7);
          o12.pop(0.6);
          const l12 = s.label('12 米', [640, 600], { size: 42, c: 'green' });
          l12.show(0.4, { delay: 0.3 });
          s.at('x1', -0.2);
          s.group(o12, l12).hide(0.3);
          const t1 = t2.set('$\\times1$', 0.3);
          run(false);
          s.at('x1', 1.5);
          o6.pop(0.6);
          const l6 = s.label('6 米', [640, 600], { size: 42, c: 'green' });
          l6.show(0.4, { delay: 0.3 });
          s.at('half', -0.2);
          s.group(o6, l6).hide(0.3);
          const th = t1.set(`$\\times${F(1, 2)}$`, 0.3, { size: 84 });
          th.pulse(0.8, { by: 1.25, delay: 0.5 });
          run(false);
          s.at('q');
          s.label('?', [640, 520], { size: 110, c: 'green', weight: 700 }).pop();
        },
        ask: { q: '6 米彩带，乘 $\\frac12$，出来多长？', options: ['12 米', '3 米', '还是 6 米'], answer: 1, why: '乘 2 是取 2 份，乘 $\\frac12$ 就是只取半份。6 米的一半，当然是 3 米。' },
      },
      {
        title: '取几份',
        say: '乘 2，是取 2 份 6 米。[half]乘{$\\frac12$|二分之一}，就是取半份，只有 3 米。[slide]把乘的数慢慢变大，看下面这条。[less]没到 1，总比 6 米短；[one]正好是 1，一样长；[more]超过 1，才会变长。[so]变长还是变短，要看乘的数和 1 比。',
        draw(s) {
          const q = s.num(8, { min: 0, max: 8, step: 1, label: '乘几', fmt: (x) => ['0', '四分之一', '二分之一', '四分之三', '1', '1 又四分之一', '1 又二分之一', '1 又四分之三', '2'][Math.round(x)] });
          const Q = () => Math.round(q.v);
          const x0 = 130;
          const a = s.cells([x0, 90], 6, 1, { u: [U, 100], c: 'gold', fill: 0.55 });
          s.at(0);
          a.show(0.4);
          s.label('6 米', [x0 + 6 * U + 20, 140], { size: 44, c: 'gold', dir: 'right', gap: 0 }).show();
          const ghost = s.cells([x0, 290], 12, 1, { u: [U, 100], c: 'dim', n: 0 });
          ghost.show(0.4);
          const bar = s.rect(x0, 290, () => (q.v / 4) * 6 * U, 100, { c: 'green', fill: 0.55, w: 5 });
          bar.show(0.4);
          const one = s.line([x0 + 6 * U, 80], [x0 + 6 * U, 420], { c: 'pink', w: 5, dash: true });
          const f = s.tex(() => `\\gold{6}\\times\\blue{${quarters(Q())}}=\\green{${Q() % 2 ? `${Math.floor((Q() * 3) / 2) || ''}${F(1, 2)}` : (Q() * 3) / 2}}`, [640, 520], { size: 92 });
          s.at(0.5);
          f.show();
          s.at('half', 0.3);
          q.to(2, 1);
          s.at('slide');
          q.to(1, 0.8);
          one.draw(0.7);
          s.at('less', 0.4);
          q.to(3, 1);
          s.at('one', 0.2);
          q.to(4, 0.7);
          one.pulse(0.8, { by: 1.8, delay: 0.7 });
          s.at('more', 0.2);
          q.to(7, 1.4);
          s.at('so');
          one.pulse(0.9, { by: 1.8 });
        },
      },
      {
        title: '横剪一刀竖剪一刀',
        say: '两个分数相乘呢？{$\\frac34\\times\\frac25$|四分之三乘五分之二}，就是求{$\\frac34$|四分之三}的{$\\frac25$|五分之二}。[sq]拿一张方纸当作 1。[h]横着分 4 行，剪掉 1 行，剩下{$\\frac34$|四分之三}。[v]再竖着分 5 列，只留 2 列。[left]剩下的，就是答案。[all]原来一共 4 乘 5，20 小格；[six]留下 3 乘 2，6 小格。[ans]所以是{$\\frac6{20}$|二十分之六}，约成{$\\frac3{10}$|十分之三}。',
        draw(s) {
          const [cw, ch] = [100, 120];
          const [x0, y0] = [90, 70];
          const at = (i, j) => [x0 + i * cw, y0 + j * ch];
          const ghost = s.cells([x0, y0], 5, 4, { u: [cw, ch], c: 'dim', n: 0 });
          const sheet = range(20).map((k) => {
            const [i, j] = [k % 5, Math.floor(k / 5)];
            const r = s.rect(...at(i, j), cw, ch, { c: 'gold', fill: 0.4, w: 0 });
            return Object.assign(r, { i, j });
          });
          const pick = (f) => s.group(sheet.filter(f));
          const f1 = s.tex(`\\gold{${F(3, 4)}}\\times\\blue{${F(2, 5)}}`, [930, 130], { size: 88 });
          s.at(0.2);
          f1.show();
          s.at('sq', -1.5);
          s.rect(x0, y0, 5 * cw, 4 * ch, { c: 'dim', w: 4 }).show(0.4);
          pick(() => true).show(0.4);
          s.at('h');
          const hs = [1, 2, 3].map((j) => s.line(at(0, j), at(5, j), { c: 'ink', w: 4 }));
          s.group(hs).draw(0.4, { gap: 0.2 });
          s.wait(1.5);
          pick((r) => r.j === 0).move([60, -40], 0.7);
          pick((r) => r.j === 0).hide(0.7);
          s.at('v');
          const vs = [1, 2, 3, 4].map((i) => s.line(at(i, 0), at(i, 4), { c: 'blue', w: 4 }));
          s.group(vs).draw(0.4, { gap: 0.15 });
          s.wait(1.4);
          pick((r) => r.j > 0 && r.i > 1).move([70, 0], 0.7);
          pick((r) => r.j > 0 && r.i > 1).hide(0.7);
          s.at('left');
          const keep = s.rect(...at(0, 1), 2 * cw, 3 * ch, { c: 'green', w: 7, fill: 0.25 });
          keep.draw(0.8);
          keep.pulse(0.7, { by: 1.6, delay: 0.8 });
          s.at('all');
          ghost.show(0.3);
          const f2 = s.tex(`=${F('\\p{n}{\\gold{3}\\times\\blue{2}}', '\\p{d}{\\gold{4}\\times\\blue{5}}')}`, [900, 330], { size: 88 });
          f2.part('n').hidden();
          f2.show();
          f2.part('d').pulse(0.8, { by: 1.3, delay: 0.5 });
          s.at('six');
          f2.part('n').show();
          s.stagger(range(6), 0.18, (k) => s.label(String(k + 1), [x0 + (k % 2) * cw + cw / 2, y0 + (1 + Math.floor(k / 2)) * ch + ch / 2], { size: 54 }).pop(0.3));
          s.at('ans');
          s.tex(`=${F(6, 20)}=\\green{${F(3, 10)}}`, [945, 525], { size: 88 }).write(1.2);
        },
        ask: { q: '$\\frac34$ 米彩带，每 $\\frac18$ 米剪一段。$\\frac34\\div\\frac18$ 的得数会比 $\\frac34$ 大还是小？', options: ['小，除法越除越小', '大'], answer: 1, why: '除法在问“里面有几个”。小段很短，剪出来的段数反而很多。' },
      },
      {
        title: '里面有几个',
        say: '一条彩带，长{$\\frac34$|四分之三}米，每{$\\frac18$|八分之一}米做一朵花，能做几朵？[m]拿小段去量：1、2、3、4、5、6，[six]正好 6 朵。[why]为什么？整整 1 米里，有 8 个{$\\frac18$|八分之一}；[part]彩带只有{$\\frac34$|四分之三}米，那就是 8 的{$\\frac34$|四分之三}，6 个。[eq]看，除以{$\\frac18$|八分之一}，变成了乘 8。',
        draw(s) {
          const x0 = 100;
          const L = 1080;
          const y = 120;
          const h = 110;
          const u = L / 8;
          s.at(0);
          const full = s.rect(x0, y, L, h, { c: 'dim', w: 3, dash: true });
          full.show(0.4);
          s.brace([x0, y], [x0 + L, y], { c: 'dim', side: 1, off: 8, h: 18, label: '1 米', lgap: 22, lab: { size: 36 } }).show(0.4);
          const rib = s.rect(x0, y, L * 0.75, h, { c: 'gold', fill: 0.45, w: 5 });
          rib.draw(0.8);
          const lr = s.label(`$${F(3, 4)}$ 米`, [x0 + (L * 3) / 8, y + h / 2], { size: 52 });
          lr.show(0.4, { delay: 0.5 });
          const p = s.num(0);
          const block = s.rect(() => x0 + p.v * u, y + h + 16, u, 60, { c: 'blue', fill: 0.6, w: 4 });
          s.at('m', -1.2);
          lr.hide(0.4);
          block.pop(0.4);
          s.label(`$${F(1, 8)}$`, () => [x0 + (p.v + 0.5) * u, y + h + 122], { size: 44, c: 'blue' }).show();
          s.at('m', 0.95);
          range(6).forEach((i) => {
            if (i) {
              s.wait(0.36);
              p.to(i, 0.26);
            }
            s.line([x0 + (i + 1) * u, y], [x0 + (i + 1) * u, y + h], { c: 'blue', w: 5 }).draw(0.2, { delay: 0.15 });
            s.label(String(i + 1), [x0 + (i + 0.5) * u, y + h / 2], { size: 58 }).pop(0.3, { delay: 0.1 });
          });
          s.at('six', -0.2);
          s.group(range(6).map((i) => s.icon('🌸', [x0 + (i + 0.5) * u, y + h + 212], { size: 84 }))).pop(0.4, { gap: 0.07 });
          s.at('why', 0.6);
          const rest = [6, 7].map((i) => s.rect(x0 + i * u, y, u, h, { c: 'dim', fill: 0.15, w: 4 }));
          s.group(rest).show(0.4, { gap: 0.2 });
          s.group([7, 8].map((n, i) => s.label(String(n), [x0 + (6.5 + i) * u, y + h / 2], { size: 58, c: 'dim' }))).show(0.4, { gap: 0.2 });
          s.at('part');
          s.group(rest).dim(0.3);
          rib.pulse(0.9, { by: 1.8 });
          s.at('eq');
          s.tex(`\\gold{${F(3, 4)}}\\div\\blue{${F(1, 8)}}=\\gold{${F(3, 4)}}\\times\\blue{8}=\\green{6}`, [640, 572], { size: 72 }).write(1.4);
        },
      },
      {
        title: '两个两个捆',
        say: '除数上面不是 1 呢？比如 4 除以{$\\frac23$|三分之二}。[third]先数 4 里面有几个{$\\frac13$|三分之一}：每个 1 切 3 份，[mul]4 乘 3，12 份。[pair]可{$\\frac23$|三分之二}是 2 份捆在一起，两个两个捆，[six]12 除以 2，6 捆。[rec]先乘 3，再除以 2，合起来，就是乘{$\\frac32$|二分之三}。',
        draw(s) {
          const W1 = 255;
          const g = 27;
          const y = 90;
          const h = 130;
          const gap = s.num(g); // 四个 1 之间的缝，捆之前先并拢
          const at = (i, k = 0) => 640 - (4 * W1 + 3 * gap.v) / 2 + i * (W1 + gap.v) + (k * W1) / 3;
          const X = (k) => 640 - 2 * W1 + (k * W1) / 3;
          const bars = range(4).map((i) => s.rect(() => at(i), y, W1, h, { c: 'gold', fill: 0.4, w: 5 }));
          s.at(0).group(bars).pop(0.5, { gap: 0.1 });
          const e = s.tex(`\\gold{4}\\div\\blue{${F(2, 3)}}`, [245, 460], { size: 92 });
          s.at(0.6);
          e.show();
          s.at('third', 1.8);
          s.group(range(4).flatMap((i) => [1, 2].map((k) => s.line(() => [at(i, k), y], () => [at(i, k), y + h], { c: 'pink', w: 5 })))).draw(0.3, { gap: 0.12 });
          s.at('mul');
          const t1 = s.tex('=\\gold{4}\\pink{\\times3}', [366, 460], { size: 92, dir: 'right' });
          t1.show();
          // 四条并拢，再两份一捆
          s.at('pair', 0.5);
          gap.to(0, 0.7);
          s.at('pair', 1.5);
          const packs = range(6).map((i) => {
            const a = X(2 * i);
            const b = X(2 * i + 1) + W1 / 3;
            return s.group(
              s.rect(a + 5, y + 5, b - a - 10, h - 10, { c: 'blue', fill: 0.4, w: 6 }),
              s.label(String(i + 1), [(a + b) / 2, y + h + 46], { size: 56, c: 'blue' }),
            );
          });
          s.stagger(packs, 0.32, (p) => p.pop(0.35));
          s.at('six');
          const t2 = s.tex('\\blue{\\div2}', [716, 460], { size: 92, dir: 'right', gap: 0 });
          t2.show();
          const t3 = s.tex('=\\green{6}', [866, 460], { size: 92, dir: 'right', gap: 0 });
          t3.pop(0.4, { delay: 0.9 });
          s.at('rec');
          s.group(t1, t2).pulse(0.8, { by: 1.15 });
          s.at('rec', 1.6);
          s.group(t1, t2, t3).hide(0.3);
          s.tex(`=\\gold{4}\\times${F('\\pink{3}', '\\blue{2}')}=\\green{6}`, [366, 460], { size: 92, dir: 'right' }).show(0.4, { delay: 0.3 });
        },
      },
      {
        title: '翻个跟头',
        say: '{$\\frac23$|三分之二}[flip]翻个跟头，成了{$\\frac32$|二分之三}，这就叫倒数。除以一个数，等于乘它的倒数。[only]注意，只翻除数，前面的数不能动。[fin]再看那台机器：6 乘{$\\frac12$|二分之一}，剩 3；[div]6 除以{$\\frac12$|二分之一}，倒有 12。乘法不一定变大，除法也不一定变小。',
        draw(s) {
          const c = [330, 180];
          const p = s.num(0);
          const spot = (k) => () => [c[0] + 74 * Math.sin(p.v * Math.PI) * k, c[1] + 66 * k * -Math.cos(p.v * Math.PI)];
          const d2 = s.label('2', spot(1), { size: 110, c: 'blue', gap: 0 });
          const d3 = s.label('3', spot(-1), { size: 110, c: 'pink', gap: 0 });
          const bar = s.line([c[0] - 46, c[1]], [c[0] + 46, c[1]], { c: 'ink', w: 6 });
          s.at(0).group(d2, d3, bar).show(0.4);
          s.at('flip');
          p.to(1, 1.2);
          s.at('flip', 1.5);
          s.label('倒数', [c[0] + 150, c[1]], { size: 50, dir: 'right', gap: 0 }).show();
          const r = s.tex(`\\p{a}{\\gold{4}}\\div${F('\\blue{2}', '\\pink{3}')}=\\p{b}{\\gold{4}}\\times${F('\\pink{3}', '\\blue{2}')}`, [900, 180], { size: 84 });
          s.at('flip', 3);
          r.show();
          s.at('only');
          s.group(r.part('a'), r.part('b')).pulse(0.9, { by: 1.5 });
          const u = 76;
          const x0 = 330;
          const row = (y, n) => s.cells([x0, y], n, 1, { u: [u, 70], c: 'green', fill: 0.55 });
          s.at('fin', 1);
          const b1 = row(360, 3);
          s.tex(`\\gold{6}\\times${F(1, 2)}`, [x0 - 30, 395], { size: 56, dir: 'left', gap: 0 }).show();
          b1.draw(0.6);
          s.label('3', [x0 + 3 * u + 20, 395], { size: 52, c: 'green', dir: 'right', gap: 0 }).show();
          s.at('div');
          const b2 = row(500, 12);
          s.tex(`\\gold{6}\\div${F(1, 2)}`, [x0 - 30, 535], { size: 56, dir: 'left', gap: 0 }).show();
          b2.draw(1.2);
          s.label('12', [x0 + 6 * u, 602], { size: 48, c: 'green' }).show(0.4, { delay: 0.9 });
        },
      },
    ],
  };
};
