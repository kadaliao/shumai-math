// 勾股定理
export default ({ PI, range, lerp, layout }) => ({
  scenes: [
    {
      title: '一根绳子',
      say: '木工师傅要在地上放一个标准的直角，可是手边没有角尺，[rope]只有一根绳子。他在绳子上打结，分成 12 等份，[tri]围成一个三角形：[l3]3 份，[l4]4 份，[l5]5 份。[right]看，直角就出来了！为什么偏偏是 3、4、5？',
      draw(s) {
        const g = s.plane({ x: [-3, 7], y: [-1.2, 4.6], box: [140, 40, 1000, 580], axes: false });
        const tri = (k) => (k <= 4 ? [k, 0] : k <= 9 ? [4 - ((k - 4) * 4) / 5, ((k - 4) * 3) / 5] : [0, 3 - (k - 9)]);
        const flat = range(13).map((k) => [-2.4 + k * 0.74, 1.6]);
        const bent = range(13).map(tri);
        const rope = g.path(flat, { c: 'gold', w: 7 });
        const m = s.num(0);
        const knots = range(13).map((k) => g.dot(() => [lerp(flat[k][0], bent[k][0], m.v), lerp(flat[k][1], bent[k][1], m.v)], { c: 'ink', r: 7 }));
        // 开场：地上要一个标准的直角
        s.at(0.2);
        const want = [g.line([1, 0.4], [1, 3.6], { c: 'dim', w: 5, dash: true }), g.line([1, 0.4], [5, 0.4], { c: 'dim', w: 5, dash: true })];
        s.group(want).draw(0.9, { gap: 0.4 });
        const ask = g.label('$90^\\circ$ ?', [1.35, 0.7], { dir: 'ur', size: 76, c: 'pink', gap: 10 });
        s.wait(1);
        ask.pop();
        ask.pulse(0.9, { by: 1.15, delay: 1 });
        s.at('rope');
        s.group(want, ask).hide(0.5);
        rope.draw(1.2);
        s.at('rope', 1.4).group(knots).pop(0.3, { gap: 0.09 });
        s.at('tri');
        rope.become(bent, 1.6);
        m.to(1, 1.6);
        s.cam(560, 375, 1.35, 1.8);
        s.at('l3');
        g.label('3', [0, 1.5], { dir: 'left', size: 54, c: 'green', gap: 22 }).pop();
        s.at('l4');
        g.label('4', [2, 0], { dir: 'down', size: 54, c: 'blue', gap: 18 }).pop();
        s.at('l5');
        g.label('5', [2, 1.5], { dir: 'ur', size: 54, c: 'pink', gap: 12 }).pop();
        s.at('right');
        const r = g.right([1, 0], [0, 0], [0, 1], { c: 'ink', r: 38, w: 4 });
        r.draw(0.6);
        r.pulse(0.9, { by: 2, delay: 0.6 });
      },
      ask: { q: '3、4、5 能围出直角，秘密最可能藏在哪里？', options: ['它们是三个连续的数', '它们的平方之间有关系', '它们加起来是 12'], answer: 1, why: '4、5、6 也是连续的数，却围不出直角。真正的秘密，要把边长变成面积才看得见。' },
    },
    {
      title: '把边长变成面积',
      say: '光看长度看不出门道。那就在每条边上，[sq]画一个正方形，数一数格子。[n9]这个 9 格，[n16]这个 16 格，[n25]最大的这个能放 25 格。[fly]把两个小正方形里的格子搬过去，[sum]一格不多，一格不少！9 加 16，正好是 25。',
      draw(s) {
        const g = s.plane({ x: [-3.4, 7.4], y: [-4.3, 7.3], box: [40, 10, 640, 640], axes: false });
        const A = [0, 0];
        const B = [4, 0];
        const C = [0, 3];
        const T = g.poly([A, B, C], { c: 'ink', w: 5, fill: 0.1 });
        s.at(0);
        T.draw(0.8);
        const sa = g.poly([A, C, [-3, 3], [-3, 0]], { c: 'green', fill: 0.1 });
        const sb = g.poly([A, B, [4, -4], [0, -4]], { c: 'blue', fill: 0.1 });
        const sc = g.poly([B, C, [3, 7], [7, 4]], { c: 'pink', fill: 0.1 });
        s.at('sq').group(sa, sb, sc).draw(0.9, { gap: 0.25 });
        const home = (i) => (i < 9 ? [-2.5 + (i % 3), 0.5 + Math.floor(i / 3)] : [0.5 + ((i - 9) % 4), -3.5 + Math.floor((i - 9) / 4)]);
        const big = (i) => {
          const u = (i % 5) + 0.5;
          const v = Math.floor(i / 5) + 0.5;
          return [4 - 0.8 * u + 0.6 * v, 0.6 * u + 0.8 * v];
        };
        const cells = g.swarm(25, { r: 15, c: 'green', layout: home });
        s.at('n9');
        cells.paintOnly((i) => i >= 9, 'blue', 0);
        cells.fadeOnly((i) => i >= 9, 0, 0);
        cells.show(0.5);
        const t = [s.label('$3^2=9$', [960, 170], { size: 58, c: 'green' }), s.label('$4^2=16$', [960, 280], { size: 58, c: 'blue' }), s.label('$5^2=25$', [960, 390], { size: 58, c: 'pink' })];
        t[0].show();
        s.at('n16');
        cells.fadeOnly((i) => i >= 9, 1, 0.5);
        t[1].show();
        s.at('n25');
        sc.pulse(0.9, { by: 2.2 });
        t[2].show();
        s.at('fly');
        cells.arrange(big, 0.9, { gap: 0.06 });
        s.at('sum');
        s.label('$\\green{9}+\\blue{16}=\\pink{25}$', [960, 530], { size: 66 }).write(1);
      },
    },
    {
      title: '赵爽弦图',
      say: ['可这会不会只是凑巧？[four]拿四个一模一样的直角三角形，短边 a，长边 b，斜边 c，[frame]拼成一个风车。外圈是个正方形，边长是 c，所以它的面积，[c2]就是 c 的平方。', '接下来看仔细。[m1]这个三角形，平移到对面；[m2]这个，也平移到对面。现在是什么形状？[b2]一个边长是 b 的正方形，[a2]加上一个边长是 a 的正方形！[same]面积一点没变，三国时的赵爽，就是用这样一张图讲清楚的。'],
      draw(s) {
        const a = 2;
        const b = 3.4;
        const d = b - a;
        const g = s.plane({ x: [-2.6, 4.4], y: [-2.6, 4], box: [60, 20, 720, 620], axes: false });
        const T = [
          [[-a, 0], [d, 0], [d, -a]],
          [[d, -a], [d, d], [b, d]],
          [[b, d], [0, d], [0, b]],
          [[0, b], [0, 0], [-a, 0]],
        ].map((p, i) => g.poly(p, { c: ['gold', 'violet', 'violet', 'gold'][i], fill: 0.34, w: 3.5 }));
        const mid = g.poly([[0, 0], [d, 0], [d, d], [0, d]], { c: 'violet', fill: 0.2, w: 3 });
        const ring = g.poly([[-a, 0], [d, -a], [b, d], [0, b]], { c: 'pink', w: 6 });
        s.at(0.1);
        const luck = [s.tex('3^2+4^2=5^2', [640, 270], { size: 100 }), s.label('凑巧？', [640, 410], { size: 60, c: 'pink' })];
        s.group(luck).show(0.5, { gap: 0.7 });
        s.at('four', -0.4).group(luck).hide(0.3);
        s.at('four').group(T).pop(0.5, { gap: 0.2 });
        s.at('four', 1);
        mid.show();
        const la = g.label('$a$', [d, -a / 2], { dir: 'left', size: 40, gap: 8 });
        const lb = g.label('$b$', [d / 2 - a / 2 - 0.3, 0], { dir: 'up', size: 40, gap: 6 });
        const lc = g.label('$c$', [(d - a) / 2, -a / 2], { dir: 'dl', size: 44, c: 'pink', gap: 6 });
        s.group(la, lb, lc).show(0.4, { gap: 0.4 });
        s.at('frame', 0.8);
        ring.draw(1.4);
        s.at('c2');
        const eq = s.tex('\\pink{\\p{c}{c^2}}', [1010, 300], { size: 92 });
        eq.pop();
        s.at('m1', -0.3).group(la, lb, lc).hide(0.3);
        s.at('m1');
        T[0].pulse(0.6, { by: 1.8 });
        T[0].move([a, b], 1.5, { delay: 0.2 });
        s.at('m2');
        T[3].pulse(0.6, { by: 1.8 });
        T[3].move([b, -a], 1.4);
        ring.dim(0.35, 0.6);
        s.at('b2');
        const B2 = g.poly([[0, 0], [b, 0], [b, b], [0, b]], { c: 'blue', w: 6 });
        B2.draw(1);
        g.label('$b^2$', [b / 2, b / 2], { size: 62, c: 'ink' }).show(0.5, { delay: 0.6 });
        s.at('a2');
        const A2 = g.poly([[d, 0], [b, 0], [b, -a], [d, -a]], { c: 'green', w: 6 });
        A2.draw(0.8);
        g.label('$a^2$', [d + a / 2, -a / 2], { size: 54, c: 'ink' }).show(0.5, { delay: 0.5 });
        s.at('same');
        const eq2 = s.tex('\\green{a^2}+\\blue{b^2}=\\pink{\\p{c}{c^2}}', [1000, 300], { size: 74 });
        eq.become(eq2, 1);
      },
    },
    {
      title: '只认直角',
      say: '这个等式只认直角。[open]把直角撑大，斜边变长，{$c^2$|c 的平方}就超出来了；[close]把它压小，{$c^2$|c 的平方}又不够了。[back]只有正好 90 度，两边才相等。[conv]所以反过来也行：三条边算一算平方，[ok]对得上，它就一定是直角。[rope]绳子的秘密，就是{$3^2+4^2=5^2$|三的平方加四的平方，等于五的平方}。',
      draw(s) {
        const th = s.num(90, { min: 40, max: 145, step: 1, label: '夹角', fmt: (v) => `${Math.round(v)}°` });
        const a = 3;
        const b = 4;
        const g = s.plane({ x: [-3, 5], y: [-1, 4], box: [50, 60, 700, 520], axes: false });
        const O = [0, 0];
        const B = [b, 0];
        const A = () => [a * Math.cos((th.v * PI) / 180), a * Math.sin((th.v * PI) / 180)];
        const c2 = () => a * a + b * b - 2 * a * b * Math.cos((th.v * PI) / 180);
        const la = g.line(O, A, { c: 'green', w: 7, label: '$a$', dir: 'left', lab: { size: 46 } });
        const lb = g.line(O, B, { c: 'blue', w: 7, label: '$b$', dir: 'down', lab: { size: 46 } });
        const lc = g.line(A, B, { c: 'pink', w: 7, label: '$c$', dir: 'ur', lab: { size: 46 } });
        s.at(0).group(la, lb, lc).draw(0.7);
        const ang = g.angle(B, O, A, { r: 52, c: 'gold', label: () => `$${Math.round(th.v)}^\\circ$`, lgap: 42 });
        s.at(0.5);
        ang.draw(0.5);
        // 右侧：两根柱子比高低
        const y0 = 560;
        const k = 9;
        const bar = (x, h, c, base = () => 0) => s.rect(x, () => y0 - (base() + h()) * k, 120, () => h() * k, { c, fill: 0.5, w: 2.5, glow: 0 });
        const bars = [bar(860, () => 9, 'green'), bar(860, () => 16, 'blue', () => 9), bar(1040, c2, 'pink')];
        s.at(0.9).group(bars).show(0.5, { gap: 0.15 });
        s.group(s.label('$a^2+b^2$', [920, 595], { size: 34 }), s.label('$c^2$', [1100, 595], { size: 34, c: 'pink' })).show();
        const lvl = s.line([840, y0 - 25 * k], [1190, y0 - 25 * k], { c: 'ink', w: 2.5, dash: true });
        lvl.show(0.4, { delay: 0.6 });
        const sign = s.label(() => (Math.abs(th.v - 90) < 0.6 ? '$c^2=a^2+b^2$' : th.v > 90 ? '$c^2>a^2+b^2$' : '$c^2<a^2+b^2$'), [1015, 110], { size: 46 });
        sign.show();
        s.at('open');
        th.to(135, 1.8);
        s.at('close');
        th.to(50, 2.2);
        s.at('back');
        th.to(90, 1.4);
        // 90 度时是直角标记，拖开以后变成普通的角
        const sq = g.path(() => {
          const t = (th.v * PI) / 180;
          if (Math.round(th.v) === 90) return [[0.42, 0], [0.42, 0.42], [0, 0.42]];
          return range(17).map((i) => [0.5 * Math.cos((t * i) / 16), 0.5 * Math.sin((t * i) / 16)]);
        }, { w: 5, c: 'gold' });
        s.wait(1.3);
        sq.draw(0.4);
        ang.hide(0.3);
        sign.pulse(0.9, { by: 1.2 });
        s.at('conv', 1).group(la, lb, lc).signal(1.1, { gap: 0.4, c: 'ink' });
        s.at('ok');
        s.group(bars).pulse(0.8, { by: 1.8 });
        sq.pulse(0.9, { by: 1.8, delay: 0.4 });
        s.at('rope');
        const on = (p, q, t) => () => [p()[0] + (q()[0] - p()[0]) * t, p()[1] + (q()[1] - p()[1]) * t];
        const [Oo, Bb] = [() => O, () => B];
        const knots = [...range(4).map((k) => on(Oo, A, k / 3)), ...range(1, 5).map((k) => on(Oo, Bb, k / 4)), ...range(1, 5).map((k) => on(Bb, A, k / 5))];
        s.group(knots.map((p) => g.dot(p, { c: 'ink', r: 8 }))).pop(0.3, { gap: 0.07 });
        // 演完以后可以拖动夹角：结跟着边走，斜边和等号也跟着变
        la.label.set('3', 0.3);
        lb.label.set('4', 0.3);
        lc.label.set(() => `${+Math.sqrt(c2()).toFixed(1)}`, 0.3);
        sign.set(() => `$\\green{3^2}+\\blue{4^2}${['>', '=', '<'][Math.sign(Math.round(th.v) - 90) + 1]}\\pink{${+Math.sqrt(c2()).toFixed(1)}^2}$`, 0.4, { size: 58 });
      },
    },
    {
      title: '梯子能够多高',
      say: '有了它，长度不用量，能算出来。[lad]一架 5 米长的梯子，[foot]底端离墙 3 米，顶端能够到多高？[calc]5 的平方减去 3 的平方，等于 16，[root]开方，4 米。[any]知道任意两条边，第三条就跑不掉。[eq]形状里的直角，变成了数字里的等式。',
      draw(s) {
        const g = s.plane({ x: [-1, 5], y: [-0.6, 5], box: [80, 40, 560, 580], axes: false });
        const wall = g.line([0, 0], [0, 4.8], { c: 'dim', w: 6 });
        const floor = g.line([-0.8, 0], [4.8, 0], { c: 'dim', w: 6 });
        s.at(0).group(wall, floor).draw(0.6);
        const f = s.num(1.4);
        const top = () => [0, Math.sqrt(25 - f.v * f.v)];
        const lad = g.line(() => [f.v, 0], top, { c: 'gold', w: 9, label: '5', dir: 'ur', lab: { size: 48 } });
        s.at('lad');
        lad.draw(0.9);
        s.at('foot');
        f.to(3, 1.4);
        const base = g.brace([3, 0], [0, 0], { c: 'green', side: -1, label: '3', lab: { size: 44 }, off: 8, h: 14 });
        base.draw(0.6, { delay: 1.2 });
        const h = g.brace([0, 4], [0, 0], { c: 'pink', side: 1, label: '?', lab: { size: 48 }, h: 16 });
        h.draw(0.6, { delay: 1.6 });
        g.right([1, 0], [0, 0], [0, 1], { r: 26 }).draw(0.4);
        const e1 = s.tex('\\p{h}{h^2}=\\p{five}{5^2}-\\p{three}{3^2}', [930, 220], { size: 66 });
        s.at('calc');
        e1.write(1);
        e1.part('five').color('gold');
        e1.part('three').color('green');
        e1.part('h').color('pink');
        const e2 = s.tex('\\pink{\\p{h}{h^2}}=16', [930, 330], { size: 66 });
        s.at('calc', 1.6);
        e2.show();
        s.at('root');
        const e3 = s.tex('\\pink{h}=4', [930, 450], { size: 80 });
        e3.pop();
        h.label.set('4', 0.3);
        s.at('any').group(lad, base, h).signal(1.1, { gap: 0.5, c: 'ink' });
        s.at('eq').group(e1, e2, e3).hide(0.4);
        const all = s.tex('a^2+b^2=\\pink{c^2}', [930, 320], { size: 92 });
        s.wait(0.3);
        all.pop();
        all.pulse(0.9, { by: 1.1, delay: 0.8 });
      },
    },
  ],
});
