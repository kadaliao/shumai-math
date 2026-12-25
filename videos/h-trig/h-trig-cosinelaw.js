// 余弦定理
// 核心画面：三条边上各画一个正方形，三条高把它们切成六块；夹角合拢，角 C 旁边就多出两块用不上，张开就得往外补两块，每块正好是 ab·cosC
export default ({ PI, range }) => {
  const rad = (d) => (d * PI) / 180;
  const S = (d) => Math.sin(rad(d));
  const K = (d) => Math.cos(rad(d));
  const f1 = (v) => String(+v.toFixed(1) || 0);

  // 三角形：C 在下，a=3 往右上，b=4 往左上，夹角 g 会变；三条边上各有一个朝外的正方形
  const figure = (s, g, { x = 330, U = 46 } = {}) => {
    const [a, b] = [3, 4];
    const c = () => Math.sqrt(a * a + b * b - 2 * a * b * K(g.v));
    const C = () => [x + (g.v - 90) * 0.4, 622 - U * (2.3 + (2.3 * (g.v - 60)) / 60)];
    const go = (p, d, n) => [p[0] + U * n * K(d), p[1] - U * n * S(d)];
    const da = () => 90 - g.v / 2;
    const db = () => 90 + g.v / 2;
    const B = () => go(C(), da(), a);
    const A = () => go(C(), db(), b);
    // 边 pq 上从 p 起 t0 到 t1 的一条，往外伸 h
    const strip = (p, q, o, t0, t1, h) => {
      const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
      const u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
      let n = [u[1], -u[0]];
      if (n[0] * (o[0] - p[0]) + n[1] * (o[1] - p[1]) > 0) n = [-n[0], -n[1]];
      const at = (t, k) => [p[0] + U * (u[0] * t + n[0] * k), p[1] + U * (u[1] * t + n[1] * k)];
      return [at(t0, 0), at(t1, 0), at(t1, h), at(t0, h)];
    };
    const mid = (q) => [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2];
    const cut = () => b * K(g.v); // A 的高落在 CB 上，离 C 多远
    const cut2 = () => a * K(g.v); // B 的高落在 CA 上，离 C 多远
    const cb = () => (c() ** 2 + a * a - b * b) / (2 * c()); // C 的高落在 AB 上，离 B 多远
    const area = {
      pa: () => strip(C(), B(), A(), Math.max(0, cut()), a, a),
      ga: () => strip(C(), B(), A(), 0, cut(), a),
      pb: () => strip(C(), A(), B(), Math.max(0, cut2()), b, b),
      gb: () => strip(C(), A(), B(), 0, cut2(), b),
      cp: () => strip(B(), A(), C(), 0, cb(), c()),
      cq: () => strip(B(), A(), C(), cb(), c(), c()),
    };
    const P = (k, col, fill = 0.42) => s.poly(area[k], { c: col, w: 3, fill, glow: 0 });
    // 金色的两块只在锐角时有；钝角时缩成一点
    const block = (k) => s.poly(() => (g.v > 90 ? [C(), C(), C()] : area[k]()), { c: 'gold', w: 3, fill: 0.6, glow: 0 });
    return {
      a, b, c, C, B, A, area, mid,
      tri: s.poly(() => [A(), B(), C()], { c: 'ink', w: 6, fill: 0.08 }),
      sa: P('pa', 'pink'), sb: P('pb', 'blue'), cp: P('cp', 'pink'), cq: P('cq', 'blue'),
      ga: block('ga'), gb: block('gb'),
      names: [
        s.label('$C$', () => [C()[0], C()[1] + 32], { size: 38 }),
      ],
      // 三条高，一直画到正方形的外沿
      hc: s.line(C, () => { const q = area.cp(); return [(q[2][0]), (q[2][1])]; }, { c: 'ink', w: 3, dash: true }),
      ha: s.line(A, () => area.ga()[2], { c: 'ink', w: 3, dash: true }),
      hb: s.line(B, () => area.gb()[2], { c: 'ink', w: 3, dash: true }),
      num: (k, fn, o = {}) => s.label(fn, () => mid(area[k]()), { size: 40, ...o }),
    };
  };

  // 钟面：分针 4 朝上，时针 3 转到夹角 g
  const clock = (s, g, O = [310, 312], U = 58) => {
    const m = [O[0], O[1] - 4 * U];
    const h = () => [O[0] + 3 * U * S(g.v), O[1] - 3 * U * K(g.v)];
    const at = (r, d) => [O[0] + r * S(d), O[1] - r * K(d)];
    return {
      m, h,
      face: s.group(
        s.circle(O, 285, { c: 'violet', w: 5, fill: 0.06 }),
        ...range(12).map((i) => s.line(at(i % 3 ? 266 : 258, i * 30), at(278, i * 30), { c: 'violet', w: i % 3 ? 3 : 7, glow: 0 })),
      ),
      hm: s.line(O, m, { c: 'blue', w: 11 }),
      hh: s.line(O, h, { c: 'pink', w: 14 }),
      pin: s.dot(O, { c: 'ink', r: 11 }),
      gap: s.line(m, h, { c: 'gold', w: 7 }),
      l4: s.label('4', [O[0], O[1] - 2 * U], { size: 44, c: 'blue', dir: 'left', gap: 18 }),
      l3: s.label('3', () => [O[0] + 1.6 * U * S(g.v) + 30 * K(g.v), O[1] - 1.6 * U * K(g.v) + 30 * S(g.v)], { size: 44, c: 'pink' }),
      ang: s.angle(h, O, m, { c: 'orange', r: 52, w: 5, fill: 0.35 }),
    };
  };

  return {
    scenes: [
      {
        title: '针尖的距离',
        say: '一只钟，分针长 4，时针长 3。[three]三点整，两根针垂直，针尖相距多远？勾股定理，[five]正好 5。[four]四点整，夹角张大到 120 度，[q]针尖又相距多远？这回没有直角，勾股定理用不上了。',
        draw(s) {
          const g = s.num(20);
          s.at(0);
          const T = clock(s, g);
          T.face.show(0.5);
          s.group(T.hm, T.hh).draw(0.6, { gap: 0.2, delay: 0.2 });
          T.pin.show(0.3, { delay: 0.3 });
          s.group(T.l4, T.l3).show(0.4, { delay: 0.9, gap: 0.3 });
          g.to(90, 2.2, { delay: 1 });
          s.at('three', 0.4);
          s.right(T.m, [310, 312], () => T.h(), { c: 'orange', r: 32 }).draw(0.4).hide(0.3, { delay: s.marks.four - s.t - 0.3 });
          T.gap.draw(0.8, { delay: 0.8 });
          const X = 960;
          s.at('five', -0.8);
          const e = s.tex('\\gold{c}=\\sqrt{\\pink{3}^2+\\blue{4}^2}=5', [X, 180], { size: 60 });
          e.write(1.2);
          s.at('four', -0.1);
          e.dim(0.35);
          g.to(120, 1.5);
          T.ang.draw(0.5, { delay: 0.8 });
          s.label('120°', [X, 330], { size: 56, c: 'orange' }).show(0.4, { delay: 1 });
          s.at('q');
          const q = s.tex('\\gold{c}=\\;?', [X, 450], { size: 72 });
          q.pop();
          T.gap.pulse(0.9, { by: 1.8, delay: 0.5 });
          q.pulse(0.8, { by: 1.2, delay: 1.6 });
          T.gap.pulse(0.9, { by: 1.8, delay: 2.8 });
        },
        ask: { q: '三点整时 $c^2=9+16=25$。四点整，夹角是 120°，$c^2$ 是多少？', options: ['还是 25', '31', '37'], answer: 2, why: '不多不少，正好多出 12。这 12 是哪里来的，在三条边上画正方形就看见了。' },
      },
      {
        title: '先看直角',
        say: '先看直角的时候。[sq]三条边上，各画一个正方形。[cut]从直角顶点作一条高，把大正方形切成两块。[p]粉的这块，跟边长 3 的一样大，[b]蓝的这块，跟边长 4 的一样大。[ok]所以 9 加 16 等于 25，这就是勾股定理。[close]接下来，把夹角慢慢合拢。',
        draw(s) {
          const g = s.num(90);
          const F = figure(s, g, { U: 50 });
          s.at(0);
          F.tri.show(0.6);
          s.group(F.names).show(0.4, { delay: 0.3 });
          s.at('sq', -0.1);
          s.group(F.sa, F.sb).show(0.5, { gap: 0.5 });
          const whole = s.poly(() => [...F.area.cp().slice(0, 1), F.area.cq()[1], F.area.cq()[2], F.area.cp()[3]], { c: 'ink', w: 5 });
          whole.draw(0.9, { delay: 1 });
          const [n9, n16] = [F.num('pa', '$9$'), F.num('pb', '$16$')];
          s.group(n9, n16).show(0.4, { delay: 0.6, gap: 0.5 });
          s.at('cut', 0.2);
          F.hc.draw(1.1);
          s.at('p', -0.1);
          F.cp.show(0.5);
          s.group(F.sa, F.cp).pulse(0.8, { by: 1.8, delay: 0.5 });
          const c9 = F.num('cp', '$9$');
          c9.show(0.4, { delay: 0.6 });
          s.at('b', -0.1);
          F.cq.show(0.5);
          s.group(F.sb, F.cq).pulse(0.8, { by: 1.8, delay: 0.5 });
          const c16 = F.num('cq', '$16$');
          c16.show(0.4, { delay: 0.6 });
          s.at('ok', 0.1);
          s.tex('\\pink{9}+\\blue{16}=25', [970, 250], { size: 70 }).write(1.2);
          s.at('close', 0.2);
          s.group(n9, n16, c9, c16, F.hc).hide(0.3);
          whole.hide(0.2);
          s.group(F.ga, F.gb).show(0.1);
          g.to(60, 2.8);
        },
      },
      {
        title: '合拢：多出两块',
        say: '夹角 60 度。[alt]三条高，把三个正方形都切成了两块。[pair]同一个角两旁的两块一样大：都是两条边相乘，再乘夹角的余弦。[up]粉的、蓝的，拼成了上面的大正方形。[gold]角 C 旁边这两块金色的，没用上。[six]每块是 3 乘 4 乘二分之一，等于 6。[res]25 减去两个 6，剩下 13。',
        draw(s) {
          const g = s.num(60);
          const F = figure(s, g, { U: 56, x: 330 });
          s.at(0);
          F.tri.show(0.3);
          s.group(F.sa, F.sb, F.cp, F.cq, F.ga, F.gb).show(0.3);
          s.group(F.names).show(0.3);
          F.tri.pulse(0.8, { by: 1.5, delay: 0.7 });
          s.at('alt', 0);
          s.group(F.hc, F.ha, F.hb).draw(0.7, { gap: 0.35 });
          s.at('pair', 0.1);
          s.group(F.sa, F.cp).pulse(0.8, { by: 2 });
          s.group(F.sb, F.cq).pulse(0.8, { by: 2, delay: 1 });
          s.group(F.ga, F.gb).pulse(0.8, { by: 2, delay: 2 });
          const X = 970;
          const rule = s.tex('\\text{边}\\times\\text{边}\\times\\cos', [X, 110], { size: 54 });
          rule.show(0.4, { delay: 1.8 });
          s.at('up', 0.1);
          s.group(F.ga, F.gb).dim(0.25);
          const ns = [F.num('pa', '$3$'), F.num('cp', '$3$'), F.num('pb', '$10$'), F.num('cq', '$10$')];
          s.group(ns).show(0.3, { gap: 0.4 });
          s.at('gold', -0.1);
          s.group(F.ga, F.gb).undim(0.3);
          s.group(F.ga, F.gb).pulse(0.8, { by: 2, delay: 0.3 });
          s.at('six', -0.1);
          rule.hide(0.3);
          s.tex('\\pink{3}\\times\\blue{4}\\times\\cos60^\\circ=\\gold{6}', [X, 160], { size: 56 }).write(1.1);
          s.group(F.num('ga', '$6$'), F.num('gb', '$6$')).show(0.4, { delay: 1.2 });
          s.at('res', -0.1);
          s.tex('c^2=\\pink{9}+\\blue{16}-\\gold{6}-\\gold{6}=13', [X - 5, 310], { size: 48 }).write(1.3);
          s.group(F.ga, F.gb).pulse(0.8, { by: 1.8, delay: 1.2 });
          s.group(F.cp, F.cq).pulse(0.9, { by: 1.8, delay: 2.2 });
        },
      },
      {
        title: '张开：得补两块',
        say: '再把夹角张开。[ninety]过 90 度的那一刻，两块刚好是 0。[out]再张大，余弦成了负数，两块得往外补。[n]120 度，每边补 6，25 加 12，就是 37。[f]合拢、张开，写成同一个式子：{$c^2=a^2+b^2-2ab\\cos C$|c 方等于 a 方加 b 方，减去 2 倍 a b 余弦 C}。[drag]它就是余弦定理。',
        draw(s) {
          const g = s.num(60, { min: 55, max: 125, step: 1, label: '夹角 $C$', fmt: (v) => `${Math.round(v)}°` });
          const F = figure(s, g);
          const ang = () => Math.round(g.v);
          s.at(0);
          F.tri.show(0.3);
          s.group(F.sa, F.sb, F.cp, F.cq).show(0.3);
          // 锐角时是金色（多出来的），钝角时是红色（要补的）
          const gold = [F.ga, F.gb];
          s.group(gold).show(0.3);
          const red = ['ga', 'gb'].map((k) => s.poly(() => (g.v > 90 ? F.area[k]() : [F.C(), F.C(), F.C()]), { c: 'red', w: 4, fill: 0.5 }));
          s.group(red).show(0.1);
          F.hc.show(0.3);
          const X = 970;
          const block = () => +(12 * K(ang())).toFixed(1) || 0;
          s.tex(() => `C=\\orange{${ang()}^\\circ}`, [X, 75], { size: 54 }).show(0.4, { delay: 0.3 });
          s.tex(() => `ab\\cos C=${block() < 0 ? '\\red' : '\\gold'}{${f1(block())}}`, [X, 175], { size: 54 }).show(0.4, { delay: 0.6 });
          s.at(1);
          g.to(90, Math.max(1.6, s.marks.ninety + 0.6 - 1));
          s.at('ninety', 0.8);
          F.tri.pulse(0.8, { by: 1.6 });
          s.at('out', -0.1);
          g.to(120, 2.6);
          s.at('out', 2.6);
          s.group(red).pulse(0.8, { by: 1.8 });
          s.at('n', 0.1);
          s.tex(() => `c^2=25${block() < 0 ? '+\\red' : '-\\gold'}{${f1(Math.abs(2 * block()))}}=${f1(25 - 2 * block())}`, [X, 290], { size: 58 }).show(0.4);
          s.at('f', 0.3);
          s.tex('c^2=a^2+b^2-\\gold{2ab\\cos C}', [X - 15, 440], { size: 50 }).write(2);
          s.at('f', 3.2);
          g.to(62, 2.2);
          s.at('drag', 0);
          g.to(120, 2.6);
        },
        ask: { q: '三角形三边长 3、5、7。因为 $3^2+7^2>5^2$，所以它是锐角三角形。对吗？', options: ['对', '不对'], answer: 1, why: '这只说明 5 对着的角是锐角。要判断整个三角形，得看最大的边对着的角。' },
      },
      {
        title: '看最大的边',
        say: '倒过来用：知道三条边，就能算角。[t]3、5、7，[wrong]9 加 49 比 25 大，只说明 5 对着的角是锐角。[big]最大的角，对着最大的边 7。[cmp]9 加 25 只有 34，比 49 小，[neg]余弦就是负的。[calc]差的 15，除以两倍的 3 乘 5，[half]是负二分之一。[ans]120 度，明明是钝角三角形。',
        draw(s) {
          const U = 78;
          const C = [310, 440];
          const B = [C[0] + 3 * U, C[1]];
          const A = [C[0] + 5 * U * K(120), C[1] - 5 * U * S(120)];
          s.at(0);
          const tr = s.poly([A, B, C], { c: 'ink', w: 5, fill: 0.1 });
          tr.draw(1.2);
          const [l3, l5, l7] = [s.line(C, B, { c: 'pink', w: 8 }), s.line(C, A, { c: 'blue', w: 8 }), s.line(A, B, { c: 'orange', w: 8 })];
          s.at('t', -0.3);
          s.group(l3, l5, l7).draw(0.5, { gap: 0.4 });
          s.group(
            s.label('3', [(C[0] + B[0]) / 2, C[1]], { size: 50, c: 'pink', dir: 'down', gap: 14 }),
            s.label('5', [(C[0] + A[0]) / 2, (C[1] + A[1]) / 2], { size: 50, c: 'blue', dir: 'dl', gap: 10 }),
            s.label('7', [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], { size: 50, c: 'orange', dir: 'ur', gap: 12 }),
          ).show(0.4, { gap: 0.4, delay: 0.3 });
          const X = 970;
          s.at('wrong', 0.1);
          const e1 = s.tex('\\pink{9}+\\orange{49}>\\blue{25}', [X, 90], { size: 58 });
          e1.show(0.4);
          const ab = s.angle(A, B, C, { c: 'blue', r: 70, w: 5, fill: 0.4 });
          ab.draw(0.6, { delay: 1.6 });
          s.at('big', 0);
          e1.dim(0.3);
          ab.dim(0.3);
          l7.pulse(0.9, { by: 2 });
          const an = s.angle(B, C, A, { c: 'gold', r: 62, w: 6, fill: 0.45 });
          an.draw(0.8, { delay: 0.8 });
          an.pulse(0.8, { by: 1.6, delay: 1.7 });
          s.at('cmp', 0);
          s.tex('\\pink{9}+\\blue{25}=34<\\orange{49}', [X, 195], { size: 58 }).write(1);
          s.at('neg', 0);
          s.tex('\\cos\\gold{C}<0', [X, 295], { size: 54, c: 'red' }).show(0.4);
          s.at('calc', 0);
          s.tex('\\cos\\gold{C}=\\frac{\\pink{9}+\\blue{25}-\\orange{49}}{2\\times\\pink{3}\\times\\blue{5}}', [X - 80, 425], { size: 50 }).write(1.6);
          s.at('half', -0.2);
          s.tex('=-\\tfrac12', [X + 195, 425], { size: 50 }).show(0.4);
          s.at('ans', 0);
          s.label('120°', [C[0] - 40, C[1] + 48], { size: 50, c: 'gold' }).pop();
          s.label('钝角三角形', [X, 560], { size: 52, c: 'gold', weight: 700 }).pop(0.4, { delay: 0.6 });
          an.pulse(0.9, { by: 1.8, delay: 1 });
          tr.pulse(0.9, { by: 1.8, delay: 1.8 });
        },
      },
      {
        title: '每个钟点都能算',
        say: '回到那只钟。[two]两点整，{$c^2$|c 方}是 13，约 3.6。[three]三点整，5。[four]四点整，37 开方，约 6.1。[drag]两根针并拢，只剩 1；拉成一条直线，就是 7。[all]知道两条边和夹角，第三条边就跑不掉。[last]勾股定理，不过是余弦定理走到 90 度的那一瞬间。',
        draw(s) {
          const g = s.num(20, { min: 0, max: 180, step: 5, label: '夹角', fmt: (v) => `${Math.round(v)}°` });
          const T = clock(s, g);
          const X = 950;
          const p = s.plane({ x: [0, 190], y: [0, 7.8], box: [720, 215, 500, 370], xstep: 60, ystep: 1, xfmt: (v) => `${v}°`, yfmt: (v) => (v === 1 || v === 5 || v === 7 ? String(v) : ''), size: 28, grid: false });
          const dist = (d) => Math.sqrt(Math.max(0, 25 - 24 * K(d)));
          s.at(0);
          T.face.show(0.4);
          s.group(T.hm, T.hh, T.pin, T.gap, T.ang).show(0.4);
          s.group(T.l4).show(0.4);
          s.tex(() => `\\gold{c}=\\sqrt{25-24\\cos${Math.round(g.v)}^\\circ}=\\gold{${f1(dist(Math.round(g.v)))}}`, [X, 95], { size: 46 }).show(0.4, { delay: 0.2 });
          p.show(0.5, { delay: 0.4 });
          g.to(60, 1.4, { delay: 0.3 });
          p.curve(dist, [0, 180], { c: 'gold', w: 6, a: 0.75 }).draw(1.4, { delay: 0.6 });
          p.dot(() => [g.v, dist(g.v)], { c: 'pink', r: 14 }).show(0.4, { delay: 0.8 });
          const mk = (d, at) => {
            s.at(at, 0.2);
            p.dot([d, dist(d)], { c: 'ink', r: 9 }).pop(0.4, { delay: 0.5 });
          };
          mk(60, 'two');
          s.at('three', -0.6);
          g.to(90, 1);
          mk(90, 'three');
          s.at('four', -0.6);
          g.to(120, 1);
          mk(120, 'four');
          s.at('drag', -0.2);
          g.to(0, 1.7);
          g.to(180, 2.2, { delay: 2.4 });
          s.at('all', 0.6);
          g.to(50, 2);
          s.at('last', 0);
          g.to(90, 2.2);
          s.right(T.m, [310, 312], T.h, { c: 'orange', r: 60 }).draw(0.5, { delay: 2.2 }).hide(0.4, { delay: 4.4 });
          T.gap.pulse(1, { by: 1.8, delay: 2.6 });
        },
      },
    ],
  };
};
