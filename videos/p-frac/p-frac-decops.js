// 小数四则运算
// 核心画面：百格图上横着取 3 行、竖着取 2 列，重叠的只有 6 小格，所以 0.3 乘 0.2 得 0.06
export default ({ PI, range }) => ({
  scenes: [
    {
      title: '点该点在哪',
      say: '[one]1.25 元，买一颗糖。小数点往右挪一步，[two]12.5 元，能吃一碗面。再挪一步，[three]125 元，够买一双鞋了！[same]数字一个都没变，点错一步，就差了十倍。[q]算小数，难就难在：这个点，到底该点在哪里？',
      draw(s) {
        const xs = [300, 470, 640];
        const ds = ['1', '2', '5'].map((d, i) => s.label(d, [xs[i], 210], { size: 190 }));
        const p = s.num(0);
        const dot = s.dot(() => [385 + p.v * 170, 270 - 110 * Math.sin(PI * (p.v % 1))], { r: 18, c: 'pink' });
        const yuan = s.label('元', [() => (p.v > 1.5 ? 850 : 800), 235], { size: 80, c: 'dim' });
        s.at(0).group(ds, dot, yuan).show(0.4);
        const thing = (e, t) => {
          const i = s.icon(e, [1040, 215], { size: 190 });
          i.pop(0.5);
          if (t) i.hide(0.3, { delay: t });
        };
        const { one, two, three } = s.marks;
        s.at('one', 0.3);
        thing('🍬', two - one - 0.6);
        s.at('two', -0.5);
        p.to(1, 0.8);
        s.at('two', 0.2);
        thing('🍜', three - two - 0.4);
        s.at('three', -0.5);
        p.to(2, 0.8);
        s.at('three', 0.2);
        thing('👟');
        s.at('same', 0.2);
        s.group(ds).pulse(0.7, { by: 1.12, gap: 0.12 });
        const nums = ['1.25', '12.5', '125'].map((t, i) => s.label(t, [250 + i * 390, 470], { size: 78, c: 'dim' }));
        s.wait(0.8);
        s.group(nums).show(0.4, { gap: 0.15 });
        s.group([0, 1].map((i) => s.link([345 + i * 390, 470], [545 + i * 390, 470], { c: 'pink', w: 5, label: '×10', lgap: 34, lab: { size: 40 } }))).draw(0.6, { gap: 0.3, delay: 0.7 });
        s.at('q');
        dot.pulse(1, { by: 2 });
      },
    },
    {
      title: '点对齐',
      say: '先看加法：3.5 元加 12 元。[bad]有人把末尾对齐，5 加 2，3 加 1，得 4.7。买两样，倒比一样还便宜？[coin]原来，5 是 5 角，2 是 2 元，它们混到一起去了。[fix]把 12 往左挪，让小数点对齐，[yuan]元加元，角加角，[ans]15.5 元，这才对。',
      draw(s) {
        const col = [190, 330, 500];
        const dig = (t, c, y, o = {}) => s.label(t, [col[c], y], { size: 116, ...o });
        const dot = (y, c = 'pink') => s.dot([415, y + 40], { r: 10, c });
        const top = [dig('3', 1, 130), dig('5', 2, 130), dot(130)];
        const one = dig('1', 1, 270);
        const two = dig('2', 2, 270);
        s.at(0.2).group(top).show(0.4);
        s.group(s.label('+', [75, 270], { size: 90, c: 'dim' }), one, two).show(0.4, { delay: 0.8 });
        s.line([50, 350], [590, 350], { c: 'dim', w: 5 }).draw(0.5, { delay: 1.2 });
        s.at('bad', 1.2);
        const bad = [dig('7', 2, 440, { c: 'red' }), dig('4', 1, 440, { c: 'red' }), dot(440, 'red')];
        s.group(bad).pop(0.4, { gap: 0.7 });
        s.at('coin');
        const jiao = range(5).map((i) => s.coin([720 + i * 92, 170], '角', { r: 38, c: 'blue' }));
        const yu = range(2).map((i) => s.coin([740 + i * 130, 310], '元', { r: 56, c: 'gold' }));
        s.group(jiao).pop(0.35, { gap: 0.08 });
        s.group(yu).pop(0.35, { gap: 0.15, delay: 1 });
        top[1].color('blue');
        two.color('gold', 0.4, { delay: 1 });
        const what = s.label('7 个……什么？', [890, 450], { size: 52, c: 'red' });
        what.show(0.4, { delay: 2 });
        s.at('fix');
        s.group(bad, jiao, yu, what).hide(0.4);
        const guide = s.line([415, 60], [415, 520], { c: 'pink', w: 4, dash: true });
        guide.draw(0.7);
        two.to([col[1], 270], 0.9, { delay: 0.5 });
        one.to([col[0], 270], 0.9, { delay: 0.5 });
        dot(270).show(0.4, { delay: 1.4 });
        s.at('yuan');
        top[0].color('gold');
        one.color('gold');
        const Y = range(15).map((i) => s.coin([690 + (i % 8) * 68, 150 + Math.floor(i / 8) * 76], '元', { r: 30, c: 'gold' }));
        const J = range(5).map((i) => s.coin([690 + i * 68, 370], '角', { r: 30, c: 'blue' }));
        s.group(Y).pop(0.3, { gap: 0.05 });
        s.group(J).pop(0.3, { gap: 0.08, delay: 1 });
        s.at('ans');
        s.group(dig('1', 0, 440, { c: 'green' }), dig('5', 1, 440, { c: 'green' }), dot(440, 'green'), dig('5', 2, 440, { c: 'green' })).pop(0.4, { gap: 0.1 });
      },
      ask: { q: '$0.3\\times0.2$ 等于多少？', options: ['$0.6$，因为 $3\\times2=6$', '$0.06$', '$0.5$'], answer: 1, why: '0.2 倍，就是只取一小部分。取 0.3 的一小部分，怎么会比 0.3 还大？' },
    },
    {
      title: '只有 6 小格',
      say: '乘法，用格子来看。[grid]一大块当作 1。[a]横着取 0.3，是 3 行；[b]竖着取 0.2，是 2 列。[over]两次都取到的，只有这 6 小格。[h]一小格是 0.01，[ans]所以是 0.06，不是 0.6。[small]拿 0.3 的一小部分，当然比 0.3 还小。',
      draw(s) {
        const U = 54;
        const [x0, y0] = [90, 60];
        const n = s.num(0, { min: 1, max: 10, step: 1, label: '竖着取几列', fmt: (v) => `${Math.round(v)} 列` });
        const N = () => Math.round(n.v);
        const rows = s.num(0);
        s.at(0);
        s.rect(x0, y0, 540, 540, { c: 'dim', w: 5, fill: 0.06 }).show(0.4);
        const ra = s.rect(x0, y0, 540, () => rows.v * U, { c: 'gold', fill: 0.35, w: 5 });
        const rb = s.rect(x0, y0, () => n.v * U, 540, { c: 'blue', fill: 0.35, w: 5 });
        const hit = s.rect(x0, y0, () => n.v * U, 3 * U, { c: 'green', fill: 0.55, w: 8 });
        const g = s.cells([x0, y0], 10, 10, { u: U, c: 'ink', n: 0, w: 2 });
        s.at('grid', 0.2);
        g.draw(1);
        const f = s.tex(() => `\\gold{0.3}\\times\\blue{${N() === 10 ? 1 : `0.${N()}`}}`, [940, 130], { size: 96 });
        s.at('a');
        ra.show(0.2);
        rows.to(3, 1);
        s.at('b');
        rb.show(0.2);
        n.to(2, 0.9);
        f.show(0.5, { delay: 0.6 });
        s.at('over');
        hit.show(0.4);
        hit.pulse(0.8, { by: 1.6, delay: 0.4 });
        const cnt = s.label(() => `重叠 **${3 * N()}** 小格`, [940, 270], { size: 56, c: 'green' });
        cnt.show(0.4, { delay: 1 });
        s.at('h');
        const unit = s.label('1 小格 = 0.01', [940, 370], { size: 46, c: 'dim' });
        unit.show();
        s.at('ans');
        const r = s.tex(() => `=\\green{${N() === 10 ? '0.3' : (3 * N() / 100).toFixed(2)}}`, [940, 490], { size: 112 });
        r.pop();
        r.pulse(0.8, { by: 1.12, delay: 0.6 });
        s.at('small');
        ra.pulse(0.9, { by: 2 });
        hit.pulse(0.9, { by: 1.6, delay: 0.9 });
      },
    },
    {
      title: '数一数位数',
      say: '这就有了办法。算 1.2 乘 0.3，[int]先不管小数点，12 乘 3，得 36。[why]可两个数都放大了 10 倍，得数就大了 100 倍，要缩回去。[hop]小数点从最右边，往左跳两步，[ans]0.36。[count]两个数一共有几位小数，就跳几步。',
      draw(s) {
        const f = s.tex('\\p{a}{1.2}\\times\\p{b}{0.3}', [340, 130], { size: 104 });
        s.at(0.2);
        f.show();
        const g = s.tex('12\\times3=\\green{36}', [340, 400], { size: 104 });
        s.at('int', 1);
        g.write(1.2);
        s.at('why', 0.4);
        const down = [185, 460].map((x) => s.arrow([x, 195], [x, 325], { c: 'pink', w: 6, label: '×10', dir: 'right', lab: { size: 42, gap: 16 } }));
        s.group(down).draw(0.6, { gap: 0.5 });
        s.label('大了 100 倍', [560, 500], { size: 44, c: 'pink' }).show(0.4, { delay: 2 });
        // 右边：36 的小数点往左跳两步
        const xs = [820, 950, 1080];
        const d = ['0', '3', '6'].map((t, i) => s.label(t, [xs[i], 250], { size: 170, c: i ? 'green' : 'dim' }));
        s.at('hop', -0.4).group(d.slice(1)).show(0.4);
        const p = s.num(0);
        const dot = s.dot(() => [1146 - 130 * p.v, 305 - 120 * Math.sin(PI * (p.v % 1))], { r: 15, c: 'pink' });
        dot.show(0.3);
        s.at('hop', 0.9);
        p.to(1, 0.6);
        p.to(2, 0.6, { delay: 0.75 });
        const arcs = [0, 1].map((i) => s.link([1140 - i * 130, 385], [1024 - i * 130, 385], { bend: 46, c: 'pink', w: 5, label: String(i + 1), lgap: 30, lab: { size: 40 } }));
        s.at('hop', 0.9).group(arcs).draw(0.5, { gap: 0.75 });
        s.at('ans');
        d[0].pop(0.4);
        s.group(d).pulse(0.7, { by: 1.1, delay: 0.5 });
        s.at('count');
        f.part('a').color('pink');
        f.part('a').pulse(0.7, { by: 1.2 });
        f.part('b').color('pink', 0.4, { delay: 0.6 });
        f.part('b').pulse(0.7, { by: 1.2, delay: 0.6 });
        s.label('一共 2 位小数', [980, 560], { size: 50, c: 'pink' }).show(0.4, { delay: 1.2 });
      },
    },
    {
      title: '换把尺子',
      say: '除法：1.5 米的绳子，每 0.3 米剪一段，能剪几段？[dm]换一把用分米的尺子来量。绳子没变，剪法也没变，[num]可 1.5 变成了 15，0.3 变成了 3。[cut]15 除以 3，5 段！[rule]所以除数是小数时，两个数就一起放大，变成整数再除，得数不变。',
      draw(s) {
        const x0 = 115;
        const k = 210;
        const y = 270;
        const n = s.num(0);
        const seg = range(5).map((i) => s.rect(() => x0 + i * k + 5 * n.v, y, () => k - 10 * n.v, 56, { c: 'gold', fill: 0.55, w: 5 }));
        const whole = s.rect(x0, y, 5 * k, 56, { c: 'gold', fill: 0.55, w: 5 });
        s.at(0);
        whole.draw(0.8);
        const scale = (yy, c, fmt, unit, up) => {
          const ln = s.line([x0, yy], [x0 + 5 * k, yy], { c, w: 5 });
          const ts = range(6).map((i) => s.line([x0 + i * k, yy], [x0 + i * k, yy + (up ? 24 : -24)], { c, w: 5 }));
          const ls = range(6).map((i) => s.label(fmt(i), [x0 + i * k, yy + (up ? -32 : 32)], { size: 46, c }));
          const u = s.label(unit, [x0 + 5 * k - 95, yy + (up ? -32 : 32)], { size: 36, c });
          return s.group(ln, ts, ls, u);
        };
        s.at(0.5);
        const m = scale(210, 'blue', (i) => ['0', '0.3', '0.6', '0.9', '1.2', '1.5'][i], '米', true);
        m.show(0.4, { gap: 0.04 });
        const f1 = s.tex('\\blue{1.5\\div0.3}', [330, 540], { size: 92 });
        s.at(1.6);
        f1.show();
        s.at('dm', 0.4);
        scale(390, 'green', (i) => String(i * 3), '分米', false).show(0.4, { gap: 0.05 });
        s.at('num');
        const ar = s.arrow([535, 540], [695, 540], { c: 'pink', w: 6, label: '都 ×10', lab: { size: 42 } });
        ar.draw(0.7);
        const f2 = s.tex('\\green{15\\div3}', [840, 540], { size: 92 });
        f2.show(0.5, { delay: 0.9 });
        s.at('cut');
        whole.hide(0.1);
        s.group(seg).show(0.1);
        n.to(1, 0.5);
        const cnt = range(5).map((i) => s.label(String(i + 1), [x0 + (i + 0.5) * k, y + 28], { size: 48, weight: 700 }));
        s.group(cnt).pop(0.35, { gap: 0.16 });
        const f3 = s.tex('=5', [985, 540], { size: 100, dir: 'right' });
        f3.pop(0.4, { delay: 1.2 });
        s.at('rule');
        ar.pulse(0.9, { by: 1.6 });
        s.group(f1, f2).pulse(0.9, { by: 1.12, delay: 0.6 });
        f3.pulse(0.9, { by: 1.2, delay: 2.4 });
      },
    },
    {
      title: '三句话',
      say: '点该点在哪里？[p]加减法，点对齐；[t]乘法，数位数；[d]除法，一起挪。[look]算完再瞄一眼：0.3 乘 0.2 要是得了 0.6，[fin]比原来还大，那一定是小数点又走错了门。',
      draw(s) {
        const xs = [230, 640, 1050];
        const cs = ['gold', 'green', 'blue'];
        const box = xs.map((x, i) => s.rect(x - 185, 60, 370, 300, { c: cs[i], w: 4, fill: 0.06 }));
        const heads = ['点对齐', '数位数', '一起挪'].map((t, i) => s.label(t, [xs[i], 310], { size: 52, c: cs[i], weight: 700 }));
        s.at(0.1).group(box).show(0.4, { gap: 0.1 });
        s.at('p');
        const l1 = s.line([xs[0] + 32, 80], [xs[0] + 32, 262], { c: 'pink', w: 4, dash: true });
        s.label('$3\\,.\\,5$', [xs[0] + 90, 120], { size: 72, dir: 'left', gap: 0 }).show();
        s.label('$12\\,.\\,0$', [xs[0] + 90, 215], { size: 72, dir: 'left', gap: 0 }).show();
        l1.draw(0.6, { delay: 0.4 });
        heads[0].pop(0.4, { delay: 0.6 });
        s.at('t');
        s.label('$0.\\pink{3}\\times0.\\pink{2}$', [xs[1], 120], { size: 72 }).show();
        s.label('$0.\\pink{06}$', [xs[1], 215], { size: 72 }).show(0.4, { delay: 0.5 });
        heads[1].pop(0.4, { delay: 0.6 });
        s.at('d');
        s.label('$1.5\\div0.3$', [xs[2], 120], { size: 72 }).show();
        s.label('$15\\div3$', [xs[2], 215], { size: 72 }).show(0.4, { delay: 0.5 });
        heads[2].pop(0.4, { delay: 0.6 });
        s.at('look');
        const w = s.tex('0.3\\times0.2=\\p{r}{\\red{0.6}}', [640, 480], { size: 96 });
        w.write(1.4);
        s.at('fin');
        const b1 = s.rect(300, 560, 180, 34, { c: 'gold', fill: 0.6, w: 3 });
        const b2 = s.rect(620, 560, 360, 34, { c: 'red', fill: 0.6, w: 3 });
        s.group(b1, b2).draw(0.6, { gap: 0.3 });
        s.label('0.3', [270, 577], { size: 40, c: 'gold', dir: 'left', gap: 0 }).show();
        s.label('0.6', [1000, 577], { size: 40, c: 'red', dir: 'right', gap: 0 }).show(0.4, { delay: 0.3 });
        s.wait(1.6);
        s.line([815, 540], [968, 425], { c: 'red', w: 8 }).draw(0.4);
      },
    },
  ],
});
