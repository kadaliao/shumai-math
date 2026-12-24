// 相交线与平行线
// 核心画面：转动其中一条线，交点越跑越远，同位角相等的那一刻，交点没有了
export default ({ PI, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const at = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] + r * Math.sin(rad(d))];
  // 两条线相距 2，截线与它们成 60 度
  const Q = [0, 0];
  const P = [2 / Math.tan(rad(60)), 2];
  return {
    scenes: [
      {
        title: '看着像平行',
        say: '这两条直线，[two]平行吗？看着挺像。可是平行的意思是，永远不相交。[back]那就一直往后退，看到远处去。[meet]你看，在很远很远的地方，它们撞上了！直线没有尽头，[q]总不能每次都追到天边去检查吧？',
        draw(s) {
          const z = s.num(0); // 0 是眼前，1 是退到最远
          const far = 220 / Math.tan(rad(1));
          const k = () => Math.exp(-z.v * Math.log(15));
          const M = ([x, y]) => {
            const m = (1 - k()) / (1 - 1 / 15);
            return [lerp(0, 150, m) + x * k(), lerp(330, 320, m) + (y - 330) * k()];
          };
          const b = (x) => 440 - x * Math.tan(rad(1));
          const la = s.line(() => M([-3000, 220]), () => M([18000, 220]), { c: 'gold', w: 6 });
          const lb = s.line(() => M([-3000, b(-3000)]), () => M([18000, b(18000)]), { c: 'blue', w: 6 });
          s.at(0).group(la, lb).draw(1, { gap: 0.3 });
          const ask = s.label('平行吗？', [640, 330], { size: 64 });
          s.at('two').group(ask).pop();
          s.at('back', -0.2);
          ask.hide(0.3);
          const frame = s.poly(() => [[0, 0], [1280, 0], [1280, 660], [0, 660]].map(M), { c: 'ink', w: 3, fill: 0.08 });
          frame.show(0.3);
          z.to(1, Math.max(2.6, s.span('back', 'meet') + 0.2));
          s.at('meet');
          const X = s.dot(() => M([far, 220]), { c: 'pink', r: 13 });
          X.pop();
          X.pulse(0.9, { by: 2, delay: 0.4 });
          s.label('相交了', () => M([far, 220]), { c: 'pink', size: 44, dir: 'up', gap: 34 }).show(0.4);
          s.label('刚才只看到这么一小块', () => M([0, 0]), { size: 34, c: 'dim', dir: 'ur', gap: 18 }).show(0.4, { delay: 0.8 });
          s.brace(() => M([0, 660]), () => M([far, 660]), { c: 'pink', side: -1, off: 26, h: 30, label: '大约 10 个画面那么远', lgap: 34, lab: { size: 40 } }).draw(1, { delay: 1.6 });
          s.at('q');
          s.group(la, lb).signal(1.6, { c: 'ink', gap: 0.2 });
        },
      },
      {
        title: '第三条线来作证',
        say: '办法是：[c]再画一条直线，把它们都截住。截出来的角就在眼前，量得到。[pair]这两个角位置一样，都在右上方，叫同位角。[turn]慢慢转动下面这条线，两个角越来越接近，[run]交点也越跑越远。[par]正好相等的一刻，交点消失了。同位角相等，两直线平行。',
        draw(s) {
          const g = s.plane({ x: [-4.5, 8.2], y: [-2.1, 4], box: [40, 40, 1200, 590], axes: false });
          const th = s.num(40, { min: 40, max: 80, step: 1, label: '下面的角', fmt: (v) => `${Math.round(v)}°` });
          const d = () => 60 - th.v;
          const gone = () => Math.abs(d()) < 0.5;
          const a = g.line([-4.5, 2], [8.2, 2], { c: 'dim', w: 6 });
          const b = g.line(() => at(Q, -10, d()), () => at(Q, 10, d()), { c: 'violet', w: 6, clip: true });
          const X = g.dot(() => (gone() ? [90, 2] : [2 / Math.tan(rad(d())), 2]), { c: 'pink', r: 13 });
          s.at(0).group(a, b).draw(0.8, { gap: 0.2 });
          s.at(0.9);
          X.pop();
          s.at('c');
          g.line(at(Q, -2.4, 60), at(Q, 4.6, 60), { c: 'ink', w: 6 }).draw(0.9);
          const w1 = g.angle([9, 2], P, at(P, 1, 60), { c: 'gold', r: 78, fill: 0.5, label: '$60^\\circ$', lgap: 46, lab: { size: 42 } });
          const w2 = g.angle(() => at(Q, 1, d()), Q, at(Q, 1, 60), { c: 'blue', r: 78, fill: 0.5, label: () => `$${Math.round(th.v)}^\\circ$`, lgap: 46, lab: { size: 42 } });
          s.at('pair').group(w1, w2).draw(0.5, { gap: 0.5 });
          s.wait(1.2).group(w1, w2).pulse(0.8, { by: 1.8 });
          const where = s.label(() => {
            const n = Math.round(Math.abs(2 / Math.tan(rad(d()))));
            return gone() ? '没有交点' : `交点在${d() > 0 ? '右' : '左'}边 **${n}** 步`;
          }, [1000, 110], { c: 'pink', size: 44 });
          s.at('turn', -0.2).group(where).show(0.4);
          s.at('turn', 0.2);
          th.to(52, s.span('turn', 'run'), { ease: 'lin' });
          s.at('run', 0.2);
          th.to(59, Math.max(1.6, s.span('run', 'par') - 0.4), { ease: 'out' });
          s.at('par', -0.1);
          th.to(60, 0.5);
          s.wait(0.5).group(w1, w2).pulse(0.8, { by: 2 });
          where.pulse(0.8, { by: 1.2 });
          s.wait(1.6);
          a.signal(1.4, { c: 'ink' });
          b.signal(1.4, { c: 'ink' });
        },
      },
      {
        title: '滑下去，正好盖住',
        say: ['反过来，已经知道平行，[slide]上面的角沿着截线滑下去，严丝合缝：同位角相等。[z]再把它转半圈，转到对面，还是这么大，所以内错角也相等。[u]旁边剩下的这个角，和它拼成平角，所以同旁内角加起来 180 度。', '可是，两条线要是[bad]不平行，[nofit]滑下去就盖不住了。这三句话，全靠平行撑着。[two]由角推出平行，叫判定；[pro]由平行推出角，叫性质，别用反了。'],
        draw(s) {
          const g = s.plane({ x: [-3, 3.6], y: [-1.7, 3.7], box: [30, 30, 760, 600], axes: false });
          const tilt = s.num(0);
          const a = g.line([-3, 2], [3.6, 2], { c: 'dim', w: 6 });
          const b = g.line(() => at(Q, -3, tilt.v), () => at(Q, 3.6, tilt.v), { c: 'dim', w: 6 });
          const c = g.line(at(Q, -1.8, 60), at(Q, 4.1, 60), { c: 'ink', w: 6 });
          s.at(0).group(a, b, c).draw(0.7, { gap: 0.15 });
          const R = 105;
          const bot = g.angle(() => at(Q, 1, tilt.v), Q, at(Q, 1, 60), { c: 'blue', r: R, w: 5 });
          const top = g.angle([9, 2], P, at(P, 1, 60), { c: 'gold', r: R, fill: 0.5 });
          s.at(0.8).group(top, bot).draw(0.4, { gap: 0.2 });
          const [p, q] = [g.P(P), g.P(Q)];
          const down = [q[0] - p[0], q[1] - p[1]];
          const go = g.angle([9, 2], P, at(P, 1, 60), { c: 'gold', r: R, fill: 0.5 });
          s.at('slide');
          go.show(0.1);
          go.move(down, 1.5);
          s.wait(1.5);
          go.pulse(0.7, { by: 1.8 });
          const row = (y, a1, a2, col) => s.group(s.label(a1, [850, y], { size: 44, c: col, dir: 'right', gap: 0 }), s.tex(a2, [1050, y], { size: 44, dir: 'right', gap: 0 }));
          const r1 = row(150, '同位角', '\\angle1=\\angle2', 'gold');
          r1.show(0.4);
          const n1 = s.label('$1$', [p[0] + 74, p[1] - 38], { size: 40 });
          const n2 = s.label('$2$', [q[0] + 74, q[1] - 38], { size: 40 });
          s.group(n1, n2).show(0.3);
          s.at('z');
          const half = g.angle([9, 2], P, at(P, 1, 60), { c: 'gold', r: R, fill: 0.5 });
          half.show(0.1);
          half.turn(PI, 1.3, { about: p });
          const Z = g.path([[-2, 2], P, Q, [3, 0]], { c: 'green', w: 14, a: 0.55 });
          s.wait(1.4);
          const n3 = s.label('$3$', [p[0] - 74, p[1] + 38], { size: 40 });
          n3.show(0.3);
          Z.draw(0.8);
          const r2 = row(290, '内错角', '\\angle3=\\angle2', 'green');
          r2.show(0.4, { delay: 0.6 });
          s.at('u', -0.1);
          Z.hide(0.3);
          const rest = g.angle([9, 2], P, at(P, 1, 240), { c: 'pink', r: R - 14, fill: 0.45 });
          rest.draw(0.6);
          const n4 = s.label('$4$', [p[0] + 40, p[1] + 58], { size: 40 });
          n4.show(0.3, { delay: 0.3 });
          const U = g.path([[3, 2], P, Q, [3, 0]], { c: 'pink', w: 14, a: 0.55 });
          s.wait(1.9);
          U.draw(0.8);
          const r3 = row(430, '同旁内角', '\\angle4+\\angle2=180^\\circ', 'pink');
          r3.list[1].src.base = [850, 494];
          r3.show(0.4, { delay: 0.6 });
          s.at('bad', -0.3);
          U.hide(0.3);
          s.group(go, half, rest, n3, n4).hide(0.3);
          tilt.to(18, 0.9);
          b.color('red', 0.5);
          s.at('nofit');
          const miss = g.angle([9, 2], P, at(P, 1, 60), { c: 'red', r: R + 24, fill: 0.35 });
          miss.show(0.1);
          miss.move(down, 1.1);
          s.wait(1.1);
          miss.pulse(0.8, { by: 1.8 });
          s.wait(0.3).group(r1, r2, r3).dim(0.25, 0.5, { gap: 0.2 });
          s.at('two', -0.3).group(r1, r2, r3).hide(0.3);
          tilt.to(0, 0.8);
          b.color('dim', 0.5);
          miss.hide(0.4);
          const two = (y, name, f, c) => s.group(s.label(name, [850, y], { size: 48, c, dir: 'right', gap: 0 }), s.label(f, [850, y + 72], { size: 44, dir: 'right', gap: 0 }));
          s.at('two', 0.2).group(two(150, '判定', '角相等 $\\Rightarrow$ 平行', 'gold')).show(0.4, { gap: 0.3 });
          s.at('two', 0.4).group(top, bot).pulse(0.8, { by: 2 });
          s.at('pro', 0.1).group(two(340, '性质', '平行 $\\Rightarrow$ 角相等', 'green')).show(0.4, { gap: 0.3 });
          s.group(a, b).pulse(0.8, { by: 1.8 });
          s.wait(0.9).group(top, bot).pulse(0.8, { by: 2 });
        },
      },
      {
        title: '折断的线',
        say: '来一道难的。两条平行线之间，[br]夹着一条折断的线。[b]上面的角是 30 度，[d]下面的角是 40 度，[e]中间这个拐角，是多少度？',
        draw(s) {
          const g = s.plane({ x: [-0.6, 7.6], y: [-0.6, 4.6], box: [160, 30, 960, 600], axes: false });
          const w = 4 / (Math.tan(rad(30)) + Math.tan(rad(40)));
          const [B, D, E] = [[6, 4], [6, 0], [6 - w, w * Math.tan(rad(40))]];
          s.at(0).group(g.line([-0.6, 4], [7.6, 4], { c: 'dim', w: 6 }), g.line([-0.6, 0], [7.6, 0], { c: 'dim', w: 6 })).draw(0.8, { gap: 0.2 });
          s.at('br');
          g.path([B, E, D], { c: 'violet', w: 7 }).draw(1.2);
          s.at('b');
          g.angle([0, 4], B, E, { c: 'gold', r: 120, fill: 0.5, label: '$30^\\circ$', lgap: 48, lab: { size: 44 } }).draw(0.5);
          s.at('d');
          g.angle([0, 0], D, E, { c: 'blue', r: 120, fill: 0.5, label: '$40^\\circ$', lgap: 48, lab: { size: 44 } }).draw(0.5);
          s.at('e');
          const e = g.angle(B, E, D, { c: 'pink', r: 96, fill: 0.4, label: '?', lgap: 48, lab: { size: 72 } });
          e.draw(0.5);
          e.pulse(0.9, { by: 1.8, delay: 0.6 });
          e.label.pulse(0.9, { by: 1.3, delay: 0.6 });
        },
        ask: { q: '上面 $30^\\circ$，下面 $40^\\circ$，中间的拐角是多少度？', options: ['$110^\\circ$', '$70^\\circ$', '只知道这两个角，求不出来'], answer: 1, why: '看着好像缺条件，其实两条平行线已经把答案定死了。只差一条线，就能看出来。' },
      },
      {
        title: '补一条平行线',
        say: '拐角的两条边，一条只碰到上面，一条只碰到下面，没有谁同时截住两条线。[aux]那就过拐点，自己补一条平行线。[up]上面这一块，和 30 度是内错角，一样大。[dn]下面这一块，和 40 度一样大。[sum]合起来，70 度。',
        draw(s) {
          const g = s.plane({ x: [-0.6, 7], y: [-0.6, 4.6], box: [30, 30, 810, 600], axes: false });
          const w = 4 / (Math.tan(rad(30)) + Math.tan(rad(40)));
          const [B, D, E] = [[6, 4], [6, 0], [6 - w, w * Math.tan(rad(40))]];
          const la = g.line([-0.6, 4], [7, 4], { c: 'dim', w: 6 });
          const lb = g.line([-0.6, 0], [7, 0], { c: 'dim', w: 6 });
          const e1 = g.line(B, E, { c: 'violet', w: 7 });
          const e2 = g.line(E, D, { c: 'violet', w: 7 });
          const aB = g.angle([0, 4], B, E, { c: 'gold', r: 112, fill: 0.5, label: '$30^\\circ$', lgap: 46, lab: { size: 42 } });
          const aD = g.angle([0, 0], D, E, { c: 'blue', r: 112, fill: 0.5, label: '$40^\\circ$', lgap: 46, lab: { size: 42 } });
          s.at(0).group(la, lb, e1, e2, aB, aD).show(0.4);
          s.at(1.2);
          e1.signal(1, { c: 'ink', back: true });
          la.pulse(0.8, { by: 1.6, delay: 0.7 });
          s.at(2.9);
          e2.signal(1, { c: 'ink' });
          lb.pulse(0.8, { by: 1.6, delay: 0.7 });
          s.at('aux', 0.2);
          const aux = g.line([-0.6, E[1]], [7, E[1]], { c: 'green', w: 6, dash: true });
          aux.draw(1.2);
          aux.pulse(0.8, { by: 1.5, delay: 1.2 });
          const mid = (X, Y) => { const [m, n] = [g.P(X), g.P(Y)]; return [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2]; };
          const fly = (V, side, c) => g.angle([0, side], V, E, { c, r: 112, fill: 0.5 });
          s.at('up');
          const u1 = fly(B, 4, 'gold');
          u1.show(0.1);
          u1.turn(PI, 1.5, { about: mid(B, E) });
          const pe = g.P(E);
          const tag = (d, t, c) => s.tex(t, [pe[0] + 162 * Math.cos(rad(d)), pe[1] - 162 * Math.sin(rad(d))], { size: 40, c });
          tag(14, '30^\\circ', 'gold').show(0.4, { delay: 1.5 });
          s.at('dn');
          const u2 = fly(D, 0, 'blue');
          u2.show(0.1);
          u2.turn(-PI, 1.5, { about: mid(D, E) });
          tag(-19, '40^\\circ', 'blue').show(0.4, { delay: 1.5 });
          s.at('sum');
          const f = s.tex('\\gold{30^\\circ}+\\blue{40^\\circ}=\\pink{70^\\circ}', [1060, 315], { size: 52 });
          f.write(0.8);
          s.group(u1, u2).pulse(0.8, { by: 1.8, delay: 0.6 });
        },
      },
      {
        title: '拖动拐点',
        say: '不信就[drag]拖动这个拐点：三个角全在变，可是拐角永远等于上下两个角的和。[fin]天边的事看不见；眼前的角，替我们看见了。',
        draw(s) {
          const g = s.plane({ x: [-0.6, 7], y: [-0.6, 4.6], box: [30, 30, 810, 600], axes: false });
          const x = s.num(3.2, { min: 2.2, max: 4.4, step: 0.05, label: '拐点的位置', fmt: (v) => v.toFixed(1) });
          const [B, D] = [[6, 4], [6, 0]];
          const Y = (4 * Math.tan(rad(40))) / (Math.tan(rad(30)) + Math.tan(rad(40)));
          const E = () => [x.v, Y];
          const up = () => Math.round((Math.atan((4 - Y) / (6 - x.v)) * 180) / PI);
          const dn = () => Math.round((Math.atan(Y / (6 - x.v)) * 180) / PI);
          const la = g.line([-0.6, 4], [7, 4], { c: 'dim', w: 6 });
          const lb = g.line([-0.6, 0], [7, 0], { c: 'dim', w: 6 });
          const aux = g.line([-0.6, Y], [7, Y], { c: 'green', w: 5, dash: true });
          const br = g.path(() => [B, E(), D], { c: 'violet', w: 7 });
          const F = () => [x.v + 1, Y];
          const mk = (a, o, b, c, label) => g.angle(a, o, b, { c, r: 88, fill: 0.5, label, lgap: 54, lab: { size: 38 } });
          const angs = [mk([0, 4], B, E, 'gold', () => `$${up()}^\\circ$`), mk([0, 0], D, E, 'blue', () => `$${dn()}^\\circ$`), mk(F, E, B, 'gold', () => `$${up()}^\\circ$`), mk(F, E, D, 'blue', () => `$${dn()}^\\circ$`)];
          const dot = g.dot(E, { c: 'pink', r: 13 });
          s.at(0).group(la, lb, aux, br, angs, dot).show(0.4);
          const f = s.tex(() => `\\gold{${up()}^\\circ}+\\blue{${dn()}^\\circ}=\\pink{${up() + dn()}^\\circ}`, [1060, 315], { size: 50 });
          f.show(0.4);
          s.at('drag');
          dot.pulse(0.7, { by: 1.6 });
          x.to(4.4, 1.8);
          s.wait(1.8);
          x.to(2.2, 2.6);
          s.wait(2.6);
          x.to(3.2, 1.6);
          s.at('fin');
          s.group(la, aux, lb).signal(1.8, { c: 'ink', gap: 0.25 });
          s.wait(2.1).group(angs).pulse(0.8, { by: 1.8 });
        },
      },
    ],
  };
};
