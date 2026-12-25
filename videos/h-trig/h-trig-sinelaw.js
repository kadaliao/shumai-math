// 正弦定理
// 核心画面：三角形的顶点沿着圆跑，一条边跑到穿过圆心时露出直径；三条边各除以对角的正弦，量出来的都是同一条直径
export default ({ PI, range }) => {
  const rad = (d) => (d * PI) / 180;
  const S = (d) => Math.sin(rad(d));
  const K = (d) => Math.cos(rad(d));
  const on = (c, r, d) => [c[0] + r * K(d), c[1] - r * S(d)];
  // 碎盘子：圆心 c、半径 R，外沿从 -32° 到 172°，里边是断口
  const jag = [[0.62, 187], [0.42, 205], [0.5, 222], [0.28, 238], [0.44, 262], [0.36, 283], [0.6, 296], [0.66, 314]];
  const shard = (s, c, R) => {
    const rim = range(69).map((i) => on(c, R, -32 + 3 * i));
    const inner = range(60).map((i) => on(c, R * 0.86, -29 + 3.32 * i));
    return s.group(
      s.poly([...rim, ...jag.map(([k, d]) => on(c, R * k, d))], { c: 'violet', w: 5, fill: 0.2 }),
      s.path(inner, { c: 'violet', w: 2.5, glow: 0, a: 0.6 }),
    );
  };
  const C0 = [400, 318];
  const R0 = 270;

  return {
    scenes: [
      {
        title: '碎盘子',
        say: '考古队挖出一块碎盘子。[want]它原来有多大？圆心在哪儿，谁也不知道。[m]在盘子边上找两个点，量一量，相距 12 厘米。[c]再在边上挑第三个点，朝这两点看过去，张角 30 度。[q]就凭这两个数，能不能算出盘子的直径？',
        draw(s) {
          s.at(0);
          const sh = shard(s, C0, R0);
          sh.show(0.7);
          s.at('want', -0.2);
          const ghost = s.circle(C0, R0, { c: 'dim', w: 4, dash: true });
          ghost.draw(1.8);
          const q = s.label('直径 ?', [980, 300], { size: 60, c: 'gold' });
          q.pop(0.4, { delay: 0.8 });
          ghost.hide(0.6, { delay: 2.4 });
          const [P, Q, V] = [on(C0, R0, 100), on(C0, R0, 160), on(C0, R0, 10)];
          s.at('m', 0.2);
          const dp = s.dot(P, { c: 'blue', r: 14 });
          const dq = s.dot(Q, { c: 'blue', r: 14 });
          dp.pop();
          dq.pop(0.4, { delay: 0.3 });
          s.line(P, Q, { c: 'blue', w: 8 }).draw(0.7, { delay: 0.8 });
          s.label('12 厘米', on(C0, R0 * 1.04, 130), { size: 44, c: 'blue', dir: 'ul', gap: 6 }).show(0.4, { delay: 1.3 });
          s.at('c', 0.2);
          s.dot(V, { c: 'pink', r: 14 }).pop();
          s.line(V, P, { c: 'pink', w: 5 }).draw(0.6, { delay: 0.6 });
          s.line(V, Q, { c: 'pink', w: 5 }).draw(0.6, { delay: 0.8 });
          s.angle(P, V, Q, { c: 'pink', r: 92, w: 4, fill: 0.35, label: '30°', lgap: 60, lab: { size: 44 } }).draw(0.6, { delay: 1.4 });
          s.at('q');
          q.pulse(0.8, { by: 1.25 });
          ghost.show(0.8, { delay: 0.8 });
        },
        ask: { q: '盘子边上两点相距 12 厘米，从边上第三个点看它们，张角 30°。直径是多少？', options: ['12 厘米', '24 厘米', '条件不够，算不出来'], answer: 1, why: '让第三个点沿着盘子边走一走。走到一个特别的位置，直径自己就露出来了。' },
      },
      {
        title: '走到直径上',
        say: '让第三个点沿着边走。[run]张角一直是 30 度，因为它对着的，是同一段弧。[dia]走到这里，有一条线正好穿过圆心，它就是直径。[right]直径对着的角，是直角。[sin]在这个直角三角形里，12 除以直径，就是{$\\sin30^\\circ$|正弦 30 度}。[ans]倒过来，直径等于 12 除以{$\\sin30^\\circ$|正弦 30 度}，24 厘米。',
        draw(s) {
          const th = s.num(10, { min: -100, max: 45, step: 1, label: '第三个点', fmt: () => '张角 30°' });
          const [P, Q] = [on(C0, R0, 100), on(C0, R0, 160)];
          const V = () => on(C0, R0, th.v);
          s.at(0);
          shard(s, C0, R0).show(0.3).dim(0.55);
          s.circle(C0, R0, { c: 'violet', w: 4, dash: true, a: 0.7 }).show(0.3);
          s.line(P, Q, { c: 'blue', w: 8 }).show(0.3);
          s.label('12', on(C0, R0 * 0.99, 130), { size: 48, c: 'blue', dir: 'ul', gap: 6 }).show(0.3);
          const l1 = s.line(V, P, { c: 'pink', w: 5 });
          const l2 = s.line(V, Q, { c: 'pink', w: 5 });
          const an = s.angle(P, V, Q, { c: 'pink', r: 92, w: 4, fill: 0.35, label: '30°', lgap: 60, lab: { size: 44 } });
          s.group(l1, l2, an).show(0.3);
          s.dot(V, { c: 'pink', r: 14 }).show(0.3);
          s.group(s.dot(P, { c: 'blue', r: 12 }), s.dot(Q, { c: 'blue', r: 12 })).show(0.3);
          s.at(0.7);
          th.to(45, 1.6);
          th.to(-60, Math.max(2.4, s.marks.dia - 3.1), { delay: 1.7 });
          s.at('run', 0.2);
          const arc = s.path(range(21).map((i) => on(C0, R0, 100 + 3 * i)), { c: 'gold', w: 12 });
          arc.draw(0.9, { delay: 1 });
          s.at('dia', -0.5);
          th.to(-20, 0.9);
          s.dot(C0, { c: 'gold', r: 12 }).pop(0.4, { delay: 0.8 });
          const D = on(C0, R0, -20);
          const dl = s.line(Q, D, { c: 'gold', w: 10 });
          dl.draw(0.9, { delay: 0.9 });
          s.label('直径', on(C0, 30, 250), { size: 44, c: 'gold', dir: 'down', gap: 4 }).show(0.4, { delay: 1.6 });
          s.at('right', 0.1);
          const ra = s.right(Q, P, D, { c: 'green', r: 30 });
          s.line(P, D, { c: 'green', w: 5 }).draw(0.5);
          ra.draw(0.5, { delay: 0.3 });
          ra.pulse(0.9, { by: 1.6, delay: 0.9 });
          s.at('sin', 0.1);
          const X = 985;
          s.tex('\\pink{\\sin30^\\circ}=\\frac{\\blue{12}}{\\gold{\\text{直径}}}', [X, 150], { size: 62 }).write(1.2);
          s.at('ans');
          s.tex('\\gold{\\text{直径}}=\\frac{\\blue{12}}{\\pink{\\sin30^\\circ}}=24', [X, 350], { size: 62 }).write(1.2);
          dl.pulse(0.9, { by: 1.6, delay: 1 });
          th.to(30, 1.6, { delay: 1.6 });
          th.to(-20, 1.6, { delay: 3.4 });
        },
      },
      {
        title: '三条边都一样',
        say: '随便一个三角形，画出它的外接圆。[a]边 a 除以{$\\sin A$|正弦 A}，得到直径。[b]换边 b，[c]换边 c，量的都是同一个圆，[same]结果当然一样。这就是正弦定理。[drag]拖动顶点，边和角都在变，三个比值一动不动。[pit]当心，它等于直径，不是半径。',
        draw(s) {
          const c = [300, 318];
          const R = 235;
          const th = s.num(110, { min: 50, max: 140, step: 1, label: '顶点 $A$', fmt: (v) => `${Math.round(v)}°` });
          const [B, D] = [on(c, R, 215), on(c, R, 325)];
          const A = () => on(c, R, th.v);
          // 直径取 10，三条边和三个角都由弧算出来
          const aA = 55;
          const aB = () => (th.v + 35) / 2;
          const aC = () => (215 - th.v) / 2;
          const len = (d) => (10 * S(d)).toFixed(1);
          const sn = (d) => S(d).toFixed(2);
          s.at(0);
          const ring = s.circle(c, R, { c: 'violet', w: 5 });
          const out = (d) => on(c, R + 36, d);
          const ea = s.line(B, D, { c: 'pink', w: 7 });
          const eb = s.line(A, D, { c: 'orange', w: 7 });
          const ec = s.line(A, B, { c: 'blue', w: 7 });
          s.group(ea, eb, ec).draw(0.6, { gap: 0.2 });
          ring.draw(1.1, { delay: 0.9 });
          s.group(s.label('$A$', () => out(th.v), { size: 46, c: 'pink' }), s.label('$B$', out(215), { size: 46, c: 'orange' }), s.label('$C$', out(325), { size: 46, c: 'blue' })).show(0.4, { delay: 0.3 });
          // 边 pq 上从 p 起 t 处，往三角形外面（离开 o）挪 k
          const beside = (p, q, o, t, k) => {
            const [dx, dy] = [q[0] - p[0], q[1] - p[1]];
            const n = Math.hypot(dx, dy) || 1;
            const m = [p[0] + dx * t, p[1] + dy * t];
            const w = Math.sign((o[0] - p[0]) * dy - (o[1] - p[1]) * dx) || 1;
            return [m[0] - (w * k * dy) / n, m[1] + (w * k * dx) / n];
          };
          s.group(
            s.label('$a$', [c[0], B[1] + 28], { size: 42, c: 'pink' }),
            s.label('$b$', () => beside(D, A(), B, 0.36, 26), { size: 42, c: 'orange' }),
            s.label('$c$', () => beside(A(), B, D, 0.36, 26), { size: 42, c: 'blue' }),
          ).show(0.4, { delay: 0.6 });
          const X = 930;
          const row = (y, name, big, col, ang) => s.tex(() => `\\frac{\\${col}{${name}}}{\\${col}{\\sin ${big}}}=\\frac{${len(ang())}}{${sn(ang())}}`, [X - 80, y], { size: 50 });
          const res = (y) => s.tex('=\\gold{10}', [X + 185, y], { size: 58 });
          const rows = [row(95, 'a', 'A', 'pink', () => aA), row(225, 'b', 'B', 'orange', aB), row(355, 'c', 'C', 'blue', aC)];
          const rs = [res(95), res(225), res(355)];
          const dia = s.line(on(c, R, 215), on(c, R, 35), { c: 'gold', w: 6, dash: true });
          s.at('a', 0.1);
          ea.pulse(0.8, { by: 1.6 });
          rows[0].show(0.4, { delay: 0.2 });
          rs[0].show(0.4, { delay: 1.1 });
          dia.draw(0.8, { delay: 1.1 });
          s.at('b', -0.1);
          eb.pulse(0.8, { by: 1.6 });
          rows[1].show(0.4);
          rs[1].show(0.4, { delay: 0.6 });
          s.at('c', -0.1);
          ec.pulse(0.8, { by: 1.6 });
          rows[2].show(0.4);
          rs[2].show(0.4, { delay: 0.6 });
          s.at('same', 0.2);
          s.group(rs).pulse(0.8, { by: 1.3, gap: 0.15 });
          s.tex('\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}=\\p{r}{\\gold{2R}}', [X, 510], { size: 56 }).write(1.3, { delay: 0.6 });
          s.at('drag', -0.2);
          th.to(52, 1.8);
          th.to(138, 2.4, { delay: 1.9 });
          s.at('pit', 0.1);
          th.to(100, 1.4);
          dia.pulse(0.9, { by: 2 });
          s.label('$2R$ 是直径', [X, 606], { size: 42, c: 'gold' }).pop();
        },
        ask: { q: '一块三角板，三个角是 30°、60°、90°，角的比是 1:2:3。三条边的比是多少？', options: ['1 : 2 : 3', '$1:\\sqrt3:2$', '1 : 1 : 2'], answer: 1, why: '边不跟着角走，跟着角的正弦走。下面用三根木棍试一试。' },
      },
      {
        title: '边不跟着角翻倍',
        say: '角是一比二比三，边要是也这样，[flat]1 加 2 正好等于 3，三根棍子只能趴在一条直线上，根本围不成三角形。[sin]真正跟边成比例的，是角的正弦：[v]二分之一、{$\\frac{\\sqrt3}{2}$|二分之根号 3}、1。[r]放大两倍，1 比{$\\sqrt3$|根号 3}比 2，这才立得起来。',
        draw(s) {
          const x0 = 110;
          const U = 170;
          const y = 300;
          const k = s.num(52);
          const L = [x0, y];
          const Rr = [x0 + 3 * U, y];
          s.at(0);
          const s3 = s.line(L, Rr, { c: 'blue', w: 14 });
          s3.draw(0.6);
          const s1 = s.line(L, () => on(L, U, k.v), { c: 'pink', w: 14 });
          const s2 = s.line(Rr, () => on(Rr, 2 * U, 180 - k.v * 0.55), { c: 'orange', w: 14 });
          s1.draw(0.4, { delay: 0.3 });
          s2.draw(0.5, { delay: 0.6 });
          const l3 = s.label('3', [x0 + 1.5 * U, y + 14], { size: 46, c: 'blue', dir: 'down', gap: 10 });
          const l1 = s.label('1', () => [(L[0] + on(L, U, k.v)[0]) / 2, (L[1] + on(L, U, k.v)[1]) / 2 - 10], { size: 46, c: 'pink', dir: 'up', gap: 12 });
          const l2 = s.label('2', () => [(Rr[0] + on(Rr, 2 * U, 180 - k.v * 0.55)[0]) / 2, (Rr[1] + on(Rr, 2 * U, 180 - k.v * 0.55)[1]) / 2 - 10], { size: 46, c: 'orange', dir: 'up', gap: 12 });
          s.group(l3, l1, l2).show(0.4, { delay: 0.8 });
          s.at('flat', 0.2);
          k.to(4, 2.4, { ease: 'in' });
          const no = s.label('趴平了', [x0 + 1.5 * U, 440], { size: 50, c: 'red', weight: 700 });
          no.pop(0.4, { delay: 2.4 });
          s.at('sin', -0.2);
          s.group(s1, s2, s3, l1, l2, l3, no).hide(0.4);
          const c = [330, 320];
          const R = 235;
          const [A, B, D] = [on(c, R, 180), on(c, R, 0), on(c, R, 120)];
          const ring = s.circle(c, R, { c: 'violet', w: 4 });
          const tri = [s.line(A, D, { c: 'pink', w: 9 }), s.line(D, B, { c: 'orange', w: 9 }), s.line(A, B, { c: 'blue', w: 9 })];
          s.group(tri).draw(0.6, { gap: 0.15, delay: 0.4 });
          ring.draw(0.9, { delay: 0.8 });
          s.group(
            s.angle(D, B, A, { c: 'pink', r: 80, w: 4, label: '30°', lgap: 44, lab: { size: 38 } }),
            s.angle(B, A, D, { c: 'orange', r: 46, w: 4, label: '60°', lgap: 40, lab: { size: 38 } }),
            s.right(A, D, B, { c: 'blue', r: 26 }),
          ).draw(0.5, { gap: 0.2, delay: 1.2 });
          s.at('v', -0.1);
          const X = [800, 960, 1120];
          const cols = ['pink', 'orange', 'blue'];
          const h = [0.5, Math.sqrt(3) / 2, 1];
          const z = s.num(1);
          const bars = h.map((v, i) => s.rect(X[i] - 45, () => 470 - 170 * v * z.v, 90, () => 170 * v * z.v, { c: cols[i], fill: 0.5, w: 2.5, glow: 0 }));
          const a = ['$\\tfrac12$', '$\\tfrac{\\sqrt3}{2}$', '$1$'].map((t, i) => s.label(t, () => [X[i], 470 - 170 * h[i] * z.v], { size: 48, c: cols[i], dir: 'up', gap: 8 }));
          const n = ['$\\sin30^\\circ$', '$\\sin60^\\circ$', '$\\sin90^\\circ$'].map((t, i) => s.label(t, [X[i], 500], { size: 34, c: cols[i] }));
          range(3).forEach((i) => s.group(bars[i], a[i], n[i]).show(0.4, { delay: i * 0.8 }));
          s.at('r', 0.1);
          s.group(a).hide(0.3);
          z.to(2, 1.2);
          const b = ['$1$', '$\\sqrt3$', '$2$'].map((t, i) => s.label(t, () => [X[i], 470 - 170 * h[i] * z.v], { size: 56, c: cols[i], dir: 'up', gap: 8 }));
          s.group(b).show(0.4, { delay: 1 });
          const e = ['$1$', '$\\sqrt3$', '$2$'].map((t, i) => s.label(t, [[A, D], [D, B], [A, B]][i].reduce((m, p) => [m[0] + p[0] / 2, m[1] + p[1] / 2], [0, 0]), { size: 50, c: cols[i], dir: ['right', 'ur', 'down'][i], gap: 14 }));
          s.group(e).show(0.4, { delay: 1.6, gap: 0.2 });
          range(3).forEach((i) => tri[i].pulse(0.7, { by: 1.6, delay: 2.2 + 0.4 * i }));
        },
      },
      {
        title: '两个都成立',
        say: '最容易丢分的在这里。[g]已知 B 是 30 度，b 等于 2，c 等于{$2\\sqrt3$|2 倍根号 3}，求角 C。[calc]算出来，{$\\sin C$|正弦 C}是{$\\frac{\\sqrt3}{2}$|二分之根号 3}。[stop]很多人写下 60 度，就停笔了。[big]看圆上：边 c 不动，C 在上面的大弧，是 60 度；[small]跑到下面的小弧，是 120 度，正弦一样大。[ok]加上 30 度都没超过 180，两个三角形都要写。',
        draw(s) {
          const c = [330, 315];
          const R = 235;
          const [A, B, C1, C2] = [on(c, R, 210), on(c, R, 330), on(c, R, 150), on(c, R, 270)];
          s.at(0);
          const ring = s.circle(c, R, { c: 'violet', w: 4 });
          ring.draw(1);
          const lc = s.line(A, B, { c: 'blue', w: 9 });
          lc.draw(0.6, { delay: 0.7 });
          s.label('$A$', on(c, R + 34, 210), { size: 44 }).show(0.4, { delay: 1 });
          s.label('$B$', on(c, R + 34, 330), { size: 44, c: 'orange' }).show(0.4, { delay: 1 });
          s.at('g', 0.3);
          const X = 960;
          const g1 = s.tex('\\orange{B=30^\\circ}', [X - 210, 60], { size: 46 });
          const g2 = s.tex('\\orange{b=2}', [X - 10, 60], { size: 46 });
          const g3 = s.tex('\\blue{c=2\\sqrt3}', [X + 185, 60], { size: 46 });
          s.group(g1, g2, g3).show(0.4, { gap: 0.9 });
          const lcl = s.label('$2\\sqrt3$', [c[0], A[1]], { size: 42, c: 'blue', dir: 'up', gap: 10 });
          lcl.show(0.4, { delay: 1.8 });
          s.at('calc');
          s.tex('\\sin C=\\frac{\\blue{2\\sqrt3}\\sin\\orange{30^\\circ}}{\\orange{2}}=\\gold{\\frac{\\sqrt3}{2}}', [X, 185], { size: 52 }).write(1.4);
          s.at('stop', 0.1);
          const a1 = s.tex('C=60^\\circ', [X, 320], { size: 58, c: 'pink' });
          a1.show(0.4);
          const st = s.label('停笔？', [X + 210, 320], { size: 44, c: 'red', weight: 700 });
          st.pop(0.4, { delay: 1 });
          s.at('big', 0.2);
          st.hide(0.3);
          const mk = (C, col, txt) => [
            s.poly([A, B, C], { c: col, w: 5, fill: 0.2 }),
            s.angle(A, C, B, { c: col, r: 50, w: 4, label: txt, lgap: 42, lab: { size: 40 } }),
          ];
          const t1 = mk(C1, 'pink', '60°');
          const big = s.path(range(49).map((i) => on(c, R, -30 + 5 * i)), { c: 'pink', w: 9 });
          big.draw(0.8);
          s.group(t1).show(0.5, { delay: 1.4 });
          s.label('$C$', on(c, R + 34, 150), { size: 44, c: 'pink' }).show(0.4, { delay: 1.4 });
          s.at('small', 0.1);
          s.group(big, t1).dim(0.35);
          const sm = s.path(range(25).map((i) => on(c, R, 210 + 5 * i)), { c: 'green', w: 9 });
          sm.draw(0.7);
          const t2 = mk(C2, 'green', '120°');
          s.group(t2).show(0.5, { delay: 0.8 });
          s.label('$C$', on(c, R + 32, 270), { size: 44, c: 'green' }).show(0.4, { delay: 0.8 });
          a1.move([-130, 0], 0.5, { delay: 1 });
          s.tex('C=120^\\circ', [X + 150, 320], { size: 58, c: 'green' }).show(0.4, { delay: 1.2 });
          s.at('ok', -0.1);
          s.group(big, t1).undim(0.3);
          s.tex('30^\\circ+\\pink{60^\\circ}<180^\\circ\\ \\green{\\checkmark}', [X, 440], { size: 50 }).show(0.4);
          s.tex('30^\\circ+\\green{120^\\circ}<180^\\circ\\ \\green{\\checkmark}', [X, 530], { size: 50 }).show(0.4, { delay: 0.9 });
          t1[0].pulse(0.8, { by: 1.8, delay: 1.8 });
          t2[0].pulse(0.8, { by: 1.8, delay: 2.6 });
        },
      },
      {
        title: '补全盘子',
        say: '所以，只要有一条边，和它对着的角，[one]外接圆就定死了。[drag]边还是 12 厘米，看过去的角越大，圆就越小。[back]角是 30 度的时候，直径 24 厘米。[full]碎盘子放上去，边沿严丝合缝。[rest]有了这个圆，别的边乘上正弦，一个一个都能算出来。',
        draw(s) {
          const [P, Q] = [on(C0, R0, 100), on(C0, R0, 160)];
          const M = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
          const half = R0 * S(30);
          const al = s.num(58, { min: 30, max: 80, step: 1, label: '看过去的角', fmt: (v) => `${Math.round(v)}°` });
          const Rr = () => half / S(al.v);
          const c = () => {
            const h = Rr() * K(al.v);
            return [M[0] + h * K(-50), M[1] - h * S(-50)];
          };
          const V = () => on(c(), Rr(), -50);
          s.at(0);
          s.line(P, Q, { c: 'blue', w: 9 }).draw(0.6);
          s.group(s.dot(P, { c: 'blue', r: 12 }), s.dot(Q, { c: 'blue', r: 12 })).show(0.3, { delay: 0.3 });
          s.label('12', M, { size: 46, c: 'blue', dir: 'dr', gap: 10 }).show(0.4, { delay: 0.5 });
          const l1 = s.line(V, P, { c: 'pink', w: 5 });
          const l2 = s.line(V, Q, { c: 'pink', w: 5 });
          const an = s.angle(P, V, Q, { c: 'pink', r: 58, w: 4, fill: 0.35 });
          s.group(l1, l2, an).show(0.4, { delay: 1 });
          s.dot(V, { c: 'pink', r: 13 }).show(0.4, { delay: 1 });
          s.at('one', -0.1);
          const ring = s.circle(c, Rr, { c: 'gold', w: 7 });
          ring.draw(1);
          s.at('one', 0.8);
          const X = 990;
          s.tex(() => `\\text{角}=\\pink{${Math.round(al.v)}^\\circ}`, [X, 130], { size: 58 }).show(0.4);
          s.tex(() => `\\text{直径}=\\frac{\\blue{12}}{\\pink{\\sin${Math.round(al.v)}^\\circ}}=\\gold{${+(12 / S(Math.round(al.v))).toFixed(1)}}`, [X, 270], { size: 56 }).show(0.4, { delay: 0.4 });
          s.at('drag', 0.2);
          al.to(80, 2);
          al.to(40, 1.8, { delay: 2.1 });
          s.at('back', -0.2);
          al.to(30, 1);
          s.at('full', -0.1);
          const sh = shard(s, [C0[0] + 60, C0[1] + 110], R0);
          sh.show(0.3);
          sh.move([-60, -110], 1.3, { delay: 0.3 });
          ring.pulse(0.9, { by: 1.8, delay: 1.7 });
          s.at('rest', 0.3);
          s.tex('b=\\gold{2R}\\sin B', [X, 430], { size: 56 }).show(0.4);
          s.tex('c=\\gold{2R}\\sin C', [X, 530], { size: 56 }).show(0.4, { delay: 0.7 });
          ring.signal(2, { delay: 1, c: 'ink' });
        },
      },
    ],
  };
};
