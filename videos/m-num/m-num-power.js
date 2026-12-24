// 幂的运算与整式乘法
// 核心画面：8、4、2、1、二分之一、四分之一，指数每减 1 就砍掉一半，0 次方和负指数自己从台阶上走出来
export default ({ range, lerp }) => ({
  scenes: [
    {
      title: '拿走最后一个 2',
      say: '3 个 2 相乘，[p3]写成 2 的 3 次方，等于 8。[t2]拿走一个 2，是 2 的 2 次方，4。[t1]再拿走一个，2 的 1 次方，2。[t0]最后一个也拿走，一个 2 都不剩。[q]那 2 的 0 次方，等于几？',
      draw(s) {
        const xs = [370, 640, 910];
        const cards = xs.map((x) => s.card([x, 240], '2', { w: 170, h: 170, size: 110, c: 'gold' }));
        const mul = [505, 775].map((x) => s.tex('\\times', [x, 240], { size: 80, c: 'dim' }));
        s.at(0.1).group(cards).pop(0.5, { gap: 0.25 });
        s.group(mul).show(0.4, { delay: 0.5 });
        const mk = (n, v) => s.tex(`\\gold{2}^{\\p{n}{${n}}}=\\p{v}{${v}}`, [640, 490], { size: 120 });
        s.at('p3');
        const f = [mk(3, '8'), mk(2, '4'), mk(1, '2'), mk(0, '\\pink{?}')];
        f[0].pop();
        ['t2', 't1', 't0'].forEach((m, i) => {
          s.at(m);
          const k = 2 - i;
          cards[k].move([0, -330], 0.9, { ease: 'in' });
          cards[k].hide(0.3, { delay: 0.6 });
          if (k) mul[k - 1].hide(0.3);
          s.at(m, 0.9);
          f[i].hide(0.3);
          f[i + 1].show(0.4, { delay: 0.2 });
          f[i + 1].part('n').pulse(0.8, { by: 1.5, delay: 0.4 });
        });
        s.at('q', 0.4);
        f[3].pulse(1, { by: 1.2 });
      },
      ask: { q: '一个 2 都没有了，$2^0$ 等于几？', options: ['0，什么都没有', '1', '没有意义'], answer: 1, why: '别急着猜“没有就是 0”。看看 8、4、2 是怎么变下来的，再往下走一步。' },
    },
    {
      title: '一级一级往下走',
      say: '把结果画成柱子：[b2]8、4、2，[half]指数每减 1，就砍掉一半。[s0]照这样再走一步：2 的一半，是 1。所以 2 的 0 次方，就是 1。[go]别停，还能往下：[m1]一半，{$\\frac12$|二分之一}，是 2 的负 1 次方；[m2]再一半，{$\\frac14$|四分之一}，负 2 次方。[neg]越来越小，可始终在 0 上面。负指数，算出来不是负数。',
      draw(s) {
        const n = s.num(3, { min: -3, max: 3, step: 1, label: '指数', fmt: (v) => String(Math.round(v)).replace('-', '−') });
        const U = 52;
        const Y = 510;
        const X = (e) => 150 + (3 - e) * 163;
        const base = s.line([70, Y], [1210, Y], { c: 'dim', w: 4 });
        s.at(0);
        base.draw(0.5);
        const name = (e) => (e >= 0 ? String(2 ** e) : `\\frac1{${2 ** -e}}`);
        const col = (e) => (e > 0 ? 'blue' : e === 0 ? 'gold' : 'green');
        const bar = (e) => {
          const h = s.num(e === 3 ? 0 : 2 ** (e + 1));
          const top = s.rect(X(e) - 46, () => Y - 2 ** (e + 1) * U, 92, 2 ** e * U, { c: 'pink', fill: 0.35, w: 3, dash: true });
          const b = s.rect(X(e) - 46, () => Y - h.v * U, 92, () => h.v * U, { c: col(e), fill: 0.5, w: 3 });
          const lab = s.tex(`2^{${e}}`, [X(e), Y + 46], { size: 52, c: col(e) });
          const val = s.tex(name(e), [X(e), Y - 2 ** e * U - (e < 0 ? 66 : 46)], { size: e < 0 ? 48 : 54 });
          const half = s.label('÷2', [X(e) - 81, Y - 26], { size: 32, c: 'pink' });
          return () => {
            b.show(0.15);
            lab.show(0.3);
            if (e === 3) h.to(8, 0.7);
            else {
              h.to(2 ** e, 0.01, { delay: 0.55 });
              top.show(0.05, { delay: 0.5 });
              top.hide(0.5, { delay: 0.75 });
              half.show(0.3, { delay: 0.5 });
              n.to(e, 0.5, { delay: 0.2 });
            }
            val.show(0.4, { delay: e === 3 ? 0.4 : 1 });
          };
        };
        const go = Object.fromEntries(range(-3, 4).map((e) => [e, bar(e)]));
        const mark = s.dot(() => [X(n.v), Y - 2 ** n.v * U], { c: 'pink', r: 12 });
        const read = s.tex(() => {
          const e = Math.round(n.v);
          return `2^{${e}}=${name(e)}`;
        }, [900, 150], { size: 104 });
        s.at(0.4);
        go[3]();
        s.at('b2', 0.5);
        go[2]();
        s.at('b2', 1.4);
        go[1]();
        s.at('half', 0.5);
        mark.show();
        read.show();
        s.at('s0', 0.7);
        go[0]();
        read.pulse(0.9, { by: 1.2, delay: 1.6 });
        s.at('go');
        read.pulse(0.8, { by: 1.12 });
        s.at('m1', -0.2);
        go[-1]();
        s.at('m2', -0.2);
        go[-2]();
        s.at('neg', -0.2);
        go[-3]();
        s.at('neg', 1.2);
        base.signal(1.4, { c: 'ink' });
        base.pulse(1, { by: 1.8 });
      },
      ask: { q: '$2^{10}\\times2^{10}$ 等于多少？', options: ['$2^{20}$', '$2^{100}$', '$4^{20}$'], answer: 0, why: '指数到底该相加还是相乘？不用背，把每个 2 都摆出来数一数就行。' },
    },
    {
      title: '数一数有几个',
      say: '10 个 2 相乘，[r2]再乘上 10 个 2。[join]连成一串，数一数：20 个 2。[add]所以同底数相乘，指数是相加。[kb]一个 {MB|M B}，正是这么多个字节。[pow]那什么时候才相乘呢？[g1]2 的 3 次方，是一排 3 个；[g2]把它再平方，就是这样的 2 排，[mul]2 乘 3，一共 6 个。',
      draw(s) {
        const chips = (n, c, layout) => {
          const a = s.swarm(n, { r: 23, shape: 'square', c, layout });
          const t = s.swarm(n, { r: 17, shape: 'text', c: 'bg', text: () => '2', layout });
          const each = (m) => (...args) => (a[m](...args), t[m](...args));
          return { a, show: each('show'), pour: each('pour'), arrange: each('arrange'), paint: (f, k) => a.paintOnly(f, k, 0) };
        };
        const two = chips(20, 'blue', (i) => [640 + ((i % 10) - 4.5) * 54, i < 10 ? 120 : 220]);
        two.paint((i) => i >= 10, 'green');
        s.at(0.1);
        two.show(0.4);
        two.a.fadeOnly((i) => i >= 10, 0, 0);
        const hide = s.objs[s.objs.indexOf(two.a) + 1];
        hide.fadeOnly((i) => i >= 10, 0, 0);
        const l1 = s.tex('\\blue{2^{10}}', [270, 120], { size: 62 });
        l1.show();
        s.at('r2', 0.2);
        two.a.fadeOnly((i) => i >= 10, 1, 0.4);
        hide.fadeOnly((i) => i >= 10, 1, 0.4);
        const l2 = s.tex('\\times\\,\\green{2^{10}}', [255, 220], { size: 62 });
        l2.show();
        s.at('join');
        s.group(l1, l2).hide(0.3);
        two.arrange((i) => [640 + (i - 9.5) * 56, 120], 0.9, { gap: 0.03 });
        s.at('join', 1.6);
        s.brace([80, 150], [1200, 150], { side: -1, c: 'gold', label: '20 个', lab: { size: 40 } }).draw(0.7);
        s.at('add', -0.2);
        const f = s.tex('\\blue{2^{10}}\\times\\green{2^{10}}=2^{\\blue{10}+\\green{10}}=2^{20}', [640, 285], { size: 64 });
        f.write(1.2);
        s.at('kb', 0.3);
        s.label('1 MB', [1140, 285], { size: 46, c: 'gold' }).show();
        f.pulse(0.8, { by: 1.06 });
        s.at('pow');
        const g = chips(6, 'orange', (i) => [330 + (i % 3) * 58, 440 + Math.floor(i / 3) * 90]);
        s.at('g1', -0.1);
        g.a.fadeOnly((i) => i > 2, 0, 0);
        const gt = s.objs[s.objs.indexOf(g.a) + 1];
        gt.fadeOnly((i) => i > 2, 0, 0);
        g.show(0.4);
        s.tex('2^3', [215, 440], { size: 56, c: 'orange' }).show();
        s.at('g2', 0.4);
        g.a.fadeOnly((i) => i > 2, 1, 0.4);
        gt.fadeOnly((i) => i > 2, 1, 0.4);
        s.tex('2^3', [215, 530], { size: 56, c: 'orange' }).show();
        s.at('g2', 0.9);
        s.tex('(2^3)^2', [600, 485], { size: 76 }).show();
        s.at('mul');
        s.tex('=2^{3\\times2}=2^6', [925, 485], { size: 76 }).show();
      },
    },
    {
      title: '一对一对地约',
      say: '再用除法核对一遍。[d1]分子 3 个 a，分母 3 个 a，[c1]一对一对约掉，剩下 1。[z]按指数相减，是 a 的 0 次方，果然只能是 1。[d2]分子 2 个 a，分母 5 个 a，[c2]约掉两对，底下还剩 3 个；[n]按指数相减，是 a 的负 3 次方。[rule]负号的意思，是“在分母上”。[zero]只有一条要求：a 不能是 0。',
      draw(s) {
        const row = (n, y, m = n) => {
          const at = (i) => [180 + i * 98, y];
          const a = s.swarm(n, { r: 34, shape: 'square', c: 'blue', layout: at });
          const t = s.swarm(n, { r: 26, shape: 'text', c: 'bg', text: () => 'a', layout: at });
          return { list: [a, t], cancel: (k, yy) => [a, t].forEach((w) => {
            w.paintOnly((i) => i < k && w === a, 'pink', 0.3);
            w.arrange((i) => [180 + i * 98, yy], 0.6, { only: (i) => i < k, gap: 0.35, ease: 'in' });
            w.fadeOnly((i) => i < k, 0, 0.25, { gap: 0.35, delay: 0.45 });
          }) };
        };
        const act = (p, q, m1, m2) => {
          s.at(m1, m1 === 'd1' ? -2.2 : -0.2);
          const T = row(p, 200);
          const B = row(q, 400);
          const bar = s.line([110, 300], [180 + (q - 1) * 98 + 70, 300], { c: 'ink', w: 6 });
          s.group(T.list, bar, B.list).show(0.4);
          s.at(m2);
          T.cancel(Math.min(p, q), 285);
          B.cancel(Math.min(p, q), 315);
          const one = s.tex('1', [180 + (q - 1) * 49, 205], { size: 92 });
          one.show(0.4, { delay: 0.6 + Math.min(p, q) * 0.35 });
          return s.group(T.list, B.list, bar, one);
        };
        const g = act(3, 3, 'd1', 'c1');
        const L = s.tex('\\frac{a^3}{a^3}=1', [920, 130], { size: 66 });
        s.at('c1', 1.5);
        L.show();
        s.at('z', 0.2);
        const L2 = s.tex('a^{3-3}=\\gold{a^0=1}', [920, 260], { size: 72 });
        L2.write(1);
        s.at('d2', -0.6);
        g.hide(0.3);
        act(2, 5, 'd2', 'c2');
        s.at('c2', 1.6);
        const M = s.tex('\\frac{a^2}{a^5}=\\frac1{a^3}', [920, 400], { size: 66 });
        M.show();
        s.at('n', 0.2);
        const M2 = s.tex('a^{2-5}=\\green{a^{-3}=\\frac1{a^3}}', [920, 540], { size: 66 });
        M2.write(1);
        s.at('rule', 0.4);
        M2.pulse(0.9, { by: 1.12 });
        s.at('zero', 0.2);
        s.tex('a\\ne0', [350, 540], { size: 76, c: 'red' }).pop();
      },
    },
    {
      title: '变大的方块',
      say: '边长是 a 的方块，体积是{$a^3$|a 的立方}。[ask]把边长变成 2a，体积也是 2 倍吗？[x]长翻一倍，2 块；[y]宽翻一倍，4 块；[zz]高也翻一倍，8 块！[eq]所以括号里的 2，也要跟着乘方，得 8 倍，不是 2 倍。[miss]漏掉系数，是这里最常见的错。',
      draw(s) {
        const sp = s.space({ at: [390, 345], scale: 118, yaw: 0.62, pitch: 0.42 });
        const L = 1.3;
        // 先画远的，后画近的
        const order = [[1, 1, 0], [1, 0, 0], [0, 1, 0], [0, 0, 0], [1, 1, 1], [1, 0, 1], [0, 1, 1], [0, 0, 1]];
        const cube = ([i, j, k]) => {
          const d = s.num(1);
          const g = 1.05;
          const base = [i, j, k].map((v) => (v - 1) * L * g);
          const far = k ? [0, 0, 1.2] : j ? [0, 1.2, 0] : i ? [1.2, 0, 0] : [0, 0, 0];
          const c = sp.cuboid([0, 1, 2].map((q) => () => base[q] + far[q] * d.v), [L, L, L], { c: k ? 'pink' : j ? 'green' : i ? 'blue' : 'gold', fill: 0.42, w: 3 });
          return { c, go: (delay) => {
            c.show(0.4, { delay });
            d.to(0, 0.7, { delay });
          } };
        };
        const made = order.map(cube);
        const cs = [3, 1, 2, 0, 7, 5, 6, 4].map((i) => made[i]);
        s.at(0);
        cs[0].go(0);
        sp.yaw.to(0.78, 16, { ease: 'lin' });
        const cnt = s.label('1 块', [980, 190], { size: 80, c: 'gold' });
        cnt.show();
        const f0 = s.tex('a^3', [980, 330], { size: 80 });
        f0.show();
        s.at('ask');
        f0.hide(0.3);
        const f1 = s.tex('(2a)^3=\\,?', [980, 340], { size: 80 });
        f1.show(0.4, { delay: 0.3 });
        s.at('x', 0.2);
        cs[1].go(0);
        const c2 = cnt.set('2 块', 0.3, { c: 'blue' });
        s.at('y', 0.2);
        [2, 3].forEach((i, n) => cs[i].go(n * 0.15));
        const c4 = c2.set('4 块', 0.3, { c: 'green' });
        s.at('zz', 0.2);
        [4, 5, 6, 7].forEach((i, n) => cs[i].go(n * 0.12));
        const c8 = c4.set('8 块', 0.3, { c: 'pink' });
        c8.pulse(0.9, { by: 1.25, delay: 0.8 });
        s.at('eq', 0.2);
        f1.hide(0.2);
        const f2 = s.tex('(2a)^3=\\pink{2^3}a^3=\\pink{8}a^3', [960, 340], { size: 66 });
        f2.write(1.2);
        s.at('miss', 0.2);
        const bad = s.tex('(2a)^3=2a^3', [960, 490], { size: 66, c: 'red' });
        bad.show();
        s.line([775, 490], [1145, 490], { c: 'red', w: 8 }).draw(0.5, { delay: 0.8 });
      },
    },
    {
      title: '一刀变四块',
      say: '最后看多项式相乘。小学算 23 乘 14，[cut]其实是横一刀、竖一刀，切成四块：[p1]200、[p2]80、[p3]30、[p4]12，[sum]加起来 322。[abc]换成字母，一样是四块，[each]前面的每一项，都要乘到后面的每一项。[lost]少乘一次，就少一块地。[done]数因数，数面积，这些法则就不用死背了。',
      draw(s) {
        const u = 25;
        const O = [130, 120];
        const g = s.num(0);
        const defs = [
          [0, 0, 20, 10, 'blue', '200', 'am'],
          [0, 10, 20, 4, 'green', '80', 'an'],
          [20, 0, 3, 10, 'orange', '30', 'bm'],
          [20, 10, 3, 4, 'pink', '12', 'bn'],
        ];
        const at = (x, y) => () => [O[0] + x * u + (x >= 20 ? g.v : 0), O[1] + y * u + (y >= 10 ? g.v : 0)];
        const R = defs.map(([x, y, w, h, c]) => s.rect(() => at(x, y)()[0], () => at(x, y)()[1], w * u, h * u, { c, fill: 0.35, w: 4 }));
        const mid = ([x, y, w, h]) => () => {
          const p = at(x, y)();
          return [p[0] + (w * u) / 2, p[1] + (h * u) / 2];
        };
        const whole = s.rect(O[0], O[1], 23 * u, 14 * u, { c: 'blue', fill: 0.3, w: 5 });
        s.at(0).group(whole).draw(0.8);
        const side = (t, x, y) => s.tex(t, () => [O[0] + x * u + (x >= 20 ? g.v : 0), O[1] + y * u + (y >= 10 ? g.v : 0)], { size: 46 });
        const w0 = [side('23', 11.5, -1.6), side('14', -1.9, 7)];
        s.at(1).group(w0).show();
        s.at('cut', 0.2);
        const kn = [s.line([O[0] - 20, O[1] + 10 * u], [O[0] + 23 * u + 20, O[1] + 10 * u], { c: 'ink', w: 4, dash: true }), s.line([O[0] + 20 * u, O[1] - 20], [O[0] + 20 * u, O[1] + 14 * u + 20], { c: 'ink', w: 4, dash: true })];
        s.group(kn).draw(0.5, { gap: 0.6 });
        s.wait(1.2);
        s.group(w0, kn, whole).hide(0.3);
        s.group(R).show(0.2);
        g.to(24, 0.6);
        const s1 = [side('20', 10, -1.6), side('3', 21.5, -1.6), side('10', -1.9, 5), side('4', -1.9, 12)];
        s.group(s1).show();
        const nums = defs.map((d) => s.tex(d[5], mid(d), { size: d[2] < 5 ? 42 : 52 }));
        const col = defs.map((d, i) => s.tex(`${i ? '+' : ''}${d[5]}`, [960, 130 + i * 72], { size: 60, c: d[4] }));
        ['p1', 'p2', 'p3', 'p4'].forEach((m, i) => {
          s.at(m, -0.1);
          nums[i].pop(0.4);
          col[i].show(0.4);
        });
        s.at('sum', 0.2);
        const line = s.line([870, 390], [1050, 390], { c: 'dim', w: 4 });
        const tot = s.tex('322', [960, 435], { size: 72 });
        line.draw(0.4);
        tot.pop();
        s.at('abc', 0.1);
        s.group(nums, s1, col, line, tot).hide(0.3);
        const s2 = [side('a', 10, -1.6), side('b', 21.5, -1.6), side('m', -1.9, 5), side('n', -1.9, 12)];
        s.group(s2).show(0.4, { delay: 0.2 });
        const ab = defs.map((d) => s.tex(d[6], mid(d), { size: d[2] < 5 ? 38 : 52 }));
        s.group(ab).show(0.4, { delay: 0.4, gap: 0.2 });
        s.at('each', -0.1);
        const f = s.tex('(a+b)(m+n)', [980, 180], { size: 66 });
        f.show();
        const t = defs.map((d, i) => s.tex(`${i ? '+' : '='}${d[6]}`, [860 + (i % 2) * 190, 290 + Math.floor(i / 2) * 90], { size: 66, c: d[4] }));
        s.stagger(t, 0.5, (l, i) => {
          l.show(0.3);
          R[i].pulse(0.7, { by: 2 });
        });
        s.at('lost', 0.2);
        s.group(R[2], ab[2], t[2]).dim(0.12, 0.4);
        s.at('done');
        s.group(R[2], ab[2], t[2]).undim(0.4);
        s.group(R).pulse(0.9, { by: 1.6, gap: 0.12, delay: 0.4 });
      },
    },
  ],
});
