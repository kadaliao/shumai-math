// 平面向量基本定理与坐标运算
// 核心画面：两支箭织出一张斜网，到任何目标都只有一种走法；让两支箭靠拢，网越压越扁，塌成一条线，目标就够不着了
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const f1 = (v) => String(+v.toFixed(1)).replace('-', '−');
  const add = (p, q, k = 1) => [p[0] + k * q[0], p[1] + k * q[1]];
  const mul = (k, p) => [k * p[0], k * p[1]];
  /** 两支箭织出的网：E1、E2 返回两支箭，n 是往每边织几格 */
  const net = (s, g, E1, E2, n = 9) => s.custom((ctx, { c, p }) => {
    const [l, t, w, h] = g.box;
    ctx.beginPath();
    ctx.rect(l, t, w, h);
    ctx.clip();
    ctx.lineWidth = 2;
    const e1 = E1();
    const e2 = E2();
    const m = Math.ceil(n * p);
    for (let k = -m; k <= m; k++)
      for (const [u, v, name] of [[e1, e2, 'blue'], [e2, e1, 'gold']]) {
        const A = g.P(add(mul(k, u), v, -n));
        const B = g.P(add(mul(k, u), v, n));
        ctx.strokeStyle = c(name, k ? 0.36 : 0.6);
        ctx.beginPath();
        ctx.moveTo(A[0], A[1]);
        ctx.lineTo(B[0], B[1]);
        ctx.stroke();
      }
  });
  const E1 = [2.1, 0.5];
  const E2 = [0.9, 1.9];
  const mix2 = (p, q) => add(mul(p, E1), mul(q, E2));
  const RED = { c: 'red' };

  return {
    scenes: [
      {
        title: '两个按钮',
        say: '一个机器人，身上只有两个按钮。[r1]按黄的，它顺着黄箭走一步；[r2]按蓝的，顺着蓝箭走一步。[half]按半下，走半步；[back]倒着按，往回走。[q]光凭这两个按钮，平面上任意一个地方，它都能走到吗？',
        draw(s) {
          const g = s.plane({ x: [-1.6, 7.4], y: [-1.2, 5.6], box: [20, 20, 860, 610], axes: false });
          const p = s.num(0);
          const q = s.num(0);
          const btn = (y, e, c) => {
            const L = Math.hypot(...e);
            const d = [(e[0] / L) * 44, (-e[1] / L) * 44];
            return [s.circle([1060, y], 78, { c, w: 5, fill: 0.18 }), s.arrow([1060 - d[0], y - d[1]], [1060 + d[0], y + d[1]], { c, w: 8 })];
          };
          const by = btn(200, E1, 'gold');
          const bb = btn(420, E2, 'blue');
          s.at(0.1);
          const w1 = g.arrow([0, 0], () => mul(p.v, E1), { c: 'gold', w: 7 });
          const w2 = g.arrow(() => mul(p.v, E1), () => mix2(p.v, q.v), { c: 'blue', w: 7 });
          const me = s.icon('🤖', () => { const P = g.P(mix2(p.v, q.v)); return [P[0], P[1] - 6]; }, { size: 78 });
          me.pop(0.5);
          s.at(0.8).group(by, bb).pop(0.4, { gap: 0.15 });
          const press = (b, n, to, d = 0.9) => {
            b[0].pulse(0.5, { by: 2.4 });
            b[1].pulse(0.5, { by: 1.6 });
            n.to(to, d, { delay: 0.2 });
          };
          s.at('r1');
          w1.show(0.1, { delay: 0.25 });
          press(by, p, 1);
          s.at('r2');
          w2.show(0.1, { delay: 0.25 });
          press(bb, q, 1);
          s.at('half');
          press(by, p, 1.5, 0.6);
          s.at('back');
          press(bb, q, 0.25, 0.8);
          s.at('q');
          const T = [[4.95, 4.55], [-0.9, 3.4], [6.6, 0.4], [1.2, 5], [2.5, -0.8], [6.7, 3]];
          s.stagger(T, 0.45, (at) => s.icon('🚩', g.P(at), { size: 62 }).pop(0.4));
          me.pulse(0.8, { by: 1.25, delay: 0.6 });
        },
        ask: { q: '两个按钮，两个斜着的方向，机器人能走到哪里？', options: ['只能走到其中一部分地方', '平面上哪里都能走到'], answer: 1, why: '可以按半下，也可以倒着按，这就够了。接下来看看，去一个地方要各按多少下。' },
      },
      {
        title: '织一张斜网',
        say: '把两支箭[net]一遍一遍接下去，就织出一张斜网。[t]目标在这里。[par]过它顺着两个方向各画一条线，围出一个平行四边形。[n]两条边，正好是 1.5 支黄箭，和 2 支蓝箭。[move]目标挪到哪里，都能这样量出两个数。[only]会不会有别的走法？黄的多走一点，[miss]蓝的不管走多远，都碰不到目标。所以走法只有一种。',
        draw(s) {
          const g = s.plane({ x: [-2.4, 7.4], y: [-1.4, 5.6], box: [20, 20, 870, 610], axes: false });
          const a = s.num(1.5);
          const b = s.num(2);
          const T = () => mix2(a.v, b.v);
          const O = [0, 0];
          const mesh = net(s, g, () => E1, () => E2);
          s.at(0.1);
          const e1 = g.arrow(O, E1, { c: 'gold', w: 8 });
          const e2 = g.arrow(O, E2, { c: 'blue', w: 8 });
          s.group(e1, e2).draw(0.7, { gap: 0.3 });
          s.at('net');
          mesh.tw('p', 0, 0).show(0.3);
          mesh.tw('p', 1, 2, { ease: 'lin' });
          const l1 = g.line(() => mul(a.v, E1), T, { c: 'blue', w: 4, dash: true });
          const l2 = g.line(() => mul(b.v, E2), T, { c: 'gold', w: 4, dash: true });
          const s1 = g.arrow(O, () => mul(a.v, E1), { c: 'gold', w: 9 });
          const s2 = g.arrow(O, () => mul(b.v, E2), { c: 'blue', w: 9 });
          const aim = g.dot(T, { c: 'pink', r: 14 });
          const goal = g.arrow(O, T, { c: 'pink', w: 7 });
          s.at('t');
          aim.pop();
          goal.draw(0.8, { delay: 0.3 });
          s.at('par');
          s.group(l1, l2).draw(0.9, { gap: 0.6 });
          s.at('n');
          s1.draw(0.8);
          s2.draw(0.8, { delay: 0.8 });
          const n1 = s.tex(() => `\\gold{${f1(a.v)}\\,\\vec e_1}`, [1070, 200], { size: 72 });
          const n2 = s.tex(() => `\\blue{${f1(b.v)}\\,\\vec e_2}`, [1070, 330], { size: 72 });
          const pl = s.tex('+', [1070, 265], { size: 54 });
          const eq = s.tex('=\\pink{\\vec a}', [1070, 440], { size: 72 });
          n1.show(0.4, { delay: 0.3 });
          s.group(pl, n2).show(0.4, { delay: 1.1 });
          eq.show(0.4, { delay: 1.6 });
          s.at('move');
          a.to(-0.6, 1.2);
          b.to(1.3, 1.2);
          a.to(2.7, 1.3, { delay: 1.4 });
          b.to(0.6, 1.3, { delay: 1.4 });
          s.at('only', -0.2);
          a.to(1.5, 0.9);
          b.to(2, 0.9);
          s.at('only', 0.9);
          s.group(s1, s2, l2, goal).dim(0.25);
          const over = g.arrow(O, mul(2, E1), { c: 'gold', w: 9 });
          over.draw(0.9, { delay: 0.6 });
          s.at('miss');
          const k = s.num(0);
          const tr = g.line(mix2(2, -0.4), mix2(2, 2.5), { ...RED, w: 3, dash: true });
          tr.draw(0.6);
          g.arrow(() => mul(2, E1), () => mix2(2, k.v), { c: 'blue', w: 8 }).show(0.2);
          k.to(2.4, 1.5, { delay: 0.2 });
          k.to(1.3, 1, { delay: 1.8 });
          aim.pulse(0.9, { by: 1.7, delay: 1.2 });
          s.wait(3).group(s1, s2, l2, goal).undim(0.5);
          s.group(over, tr).hide(0.5);
        },
      },
      {
        title: '网塌了',
        say: '现在让两支箭[turn]慢慢靠拢。网越压越扁，要去同一个目标，蓝的得走很多步，[more]黄的还得倒着走。[flat]等它们转到一条线上，网就塌成了一条线，[no]目标再也够不着了。[rule]所以两支箭不能共线。能织成网的一对，叫做一组基底，[rule2]任何向量，都由它们唯一地拼出来。',
        draw(s) {
          const th = s.num(70, { min: 0, max: 180, step: 1, label: '两支箭的夹角', fmt: (v) => `${Math.round(v)}°` });
          const g = s.plane({ x: [-3, 7.6], y: [-2, 5.2], box: [20, 20, 880, 610], axes: false });
          const L = 1.6;
          const e1 = () => [L, 0];
          const e2 = () => [L * Math.cos(rad(th.v)), L * Math.sin(rad(th.v))];
          const T = [4.4, 2.6];
          const flat = () => Math.abs(Math.sin(rad(th.v))) < 0.012;
          const kb = () => T[1] / (L * Math.sin(rad(th.v)));
          const ka = () => (T[0] - T[1] / Math.tan(rad(th.v))) / L;
          const O = [0, 0];
          const mesh = net(s, g, e1, e2, 8);
          s.at(0.1);
          mesh.show(0.5);
          const w1 = g.arrow(O, () => (flat() ? null : mul(ka(), e1())), { c: 'gold', w: 6, clip: true, a: 0.75 });
          const w2 = g.arrow(() => (flat() ? null : mul(ka(), e1())), () => (flat() ? null : T), { c: 'blue', w: 6, clip: true, a: 0.75 });
          s.group(w1, w2).show(0.5, { gap: 0.4 });
          s.group(g.arrow(O, e1, { c: 'gold', w: 10 }), g.arrow(O, e2, { c: 'blue', w: 10 })).draw(0.6, { gap: 0.2 });
          const aim = s.icon('🚩', [g.P(T)[0] + 14, g.P(T)[1] - 24], { size: 62 });
          aim.pop(0.5, { delay: 0.6 });
          const n1 = s.label(() => (flat() ? '黄 ?' : `黄 ${f1(ka())} 步`), [1080, 190], { size: 54, c: 'gold' });
          const n2 = s.label(() => (flat() ? '蓝 ?' : `蓝 ${f1(kb())} 步`), [1080, 290], { size: 54, c: 'blue' });
          s.group(n1, n2).show(0.4, { gap: 0.3, delay: 0.7 });
          s.at('turn');
          th.to(25, Math.max(2, s.span('turn', 'more')), { ease: 'lin' });
          s.at('more');
          th.to(12, 1.6);
          s.group(n1, n2).pulse(0.8, { by: 1.2, gap: 0.3, delay: 0.3 });
          s.at('flat', 0.2);
          th.to(0, 1.4);
          s.at('no');
          aim.pulse(0.9, { by: 1.5 });
          const no = s.label(() => (flat() ? '够不着' : '够得着'), [1080, 410], { size: 56, c: 'pink' });
          no.pop();
          s.at('rule', 0.4);
          th.to(60, 1.6);
          s.at('rule2');
          no.set(() => (flat() ? '共线，不能当基底' : '基底 $\\{\\vec e_1,\\vec e_2\\}$'), 0.4, { size: 44 });
          th.to(105, 2.2);
          th.to(75, 1.4, { delay: 2.4 });
        },
      },
      {
        title: '掰成横平竖直',
        say: '基底有无数种，最省事的，[ij]是一支横着，一支竖着，长度都是 1。[xy]这时候拼出一支箭要用的两个数，就叫它的坐标。[go]横着 3，竖着 2，写成{$(3,2)$|3，2}。[add]再接上一支{$(2,1)$|2，1}，[sum]横的跟横的加，竖的跟竖的加，得到{$(5,3)$|5，3}。画图，变成了算数。',
        draw(s) {
          const g = s.plane({ x: [-1.3, 6.3], y: [-1.1, 4.5], box: [20, 20, 800, 610], axes: false });
          const m = s.num(0);
          const from1 = [1.6, 0];
          const from2 = [1.6 * Math.cos(rad(75)), 1.6 * Math.sin(rad(75))];
          const e1 = () => [lerp(from1[0], 1, m.v), 0];
          const e2 = () => [lerp(from2[0], 0, m.v), lerp(from2[1], 1, m.v)];
          const O = [0, 0];
          s.at(0.1);
          net(s, g, e1, e2, 8).show(0.5);
          const a1 = g.arrow(O, e1, { c: 'gold', w: 10 });
          const a2 = g.arrow(O, e2, { c: 'blue', w: 10 });
          s.group(a1, a2).draw(0.6, { gap: 0.2 });
          s.at('ij');
          m.to(1, 1.8);
          s.group(g.label('1', [0.5, 0], { dir: 'down', size: 40, c: 'gold', gap: 10 }), g.label('1', [0, 0.5], { dir: 'left', size: 40, c: 'blue', gap: 10 })).show(0.4, { gap: 0.2, delay: 1.7 });
          s.at('xy');
          const v = g.arrow(O, [3, 2], { c: 'pink', w: 8 });
          v.draw(0.9);
          const what = s.tex('(\\gold{?},\\blue{?})', [1050, 170], { size: 80 });
          what.show(0.4, { delay: 0.8 });
          s.at('go');
          what.hide(0.3, { delay: 1.2 });
          const h1 = g.line(O, [3, 0], { c: 'gold', w: 12 });
          const v1 = g.line([3, 0], [3, 2], { c: 'blue', w: 12 });
          h1.draw(0.7);
          g.label('3', [2, 0], { dir: 'down', size: 46, c: 'gold', gap: 12 }).show(0.4, { delay: 0.4 });
          v1.draw(0.7, { delay: 0.8 });
          const l2 = g.label('2', [3, 1], { dir: 'right', size: 46, c: 'blue', gap: 12 });
          l2.show(0.4, { delay: 1.2 });
          s.tex('(\\gold{3},\\blue{2})', [1050, 170], { size: 80 }).show(0.4, { delay: 1.4 });
          s.at('add');
          const w = g.arrow([3, 2], [5, 3], { c: 'violet', w: 8 });
          w.draw(0.9);
          s.tex('+\\,(\\gold{2},\\blue{1})', [1026, 280], { size: 80 }).show(0.4, { delay: 0.3 });
          s.at('sum');
          const h2 = g.line([3, 0], [5, 0], { c: 'gold', w: 12 });
          h2.draw(0.6);
          g.label('2', [4, 0], { dir: 'down', size: 46, c: 'gold', gap: 12 }).show(0.4, { delay: 0.3 });
          v1.move([2, 0], 0.8, { delay: 1 });
          l2.move([2, 0], 0.8, { delay: 1 });
          g.line([5, 2], [5, 3], { c: 'blue', w: 12 }).draw(0.6, { delay: 1.8 });
          g.label('1', [5, 2.5], { dir: 'right', size: 46, c: 'blue', gap: 12 }).show(0.4, { delay: 2 });
          s.line([920, 345], [1180, 345], { c: 'ink', w: 4 }).draw(0.5, { delay: 2.2 });
          const r = s.tex('(\\gold{5},\\blue{3})', [1050, 420], { size: 80 });
          r.pop(0.5, { delay: 2.6 });
          const t = g.arrow(O, [5, 3], { c: 'pink', w: 8 });
          v.dim(0.4, 0.4, { delay: 2.8 });
          t.draw(1, { delay: 2.8 });
        },
      },
      {
        title: '不是终点的坐标',
        say: '有个坑。从 A 点{$(1,2)$|1，2}，[ab]走到 B 点{$(4,6)$|4，6}，这支箭的坐标是多少？[wrong]不是{$(4,6)$|4，6}，[sub]是终点减起点，{$(3,4)$|3，4}。[slide]把箭搬来搬去，两头的点一直在变，[same]它自己的坐标一动不动。[zero]只有把起点放到原点，箭的坐标才和终点一样。',
        draw(s) {
          const k = s.num(1, { min: -1, max: 1.5, step: 0.1, label: '起点的横坐标', fmt: (v) => v.toFixed(1).replace('-', '−') });
          const g = s.plane({ x: [-2.2, 6.6], y: [-3.3, 7.3], box: [30, 15, 600, 620], equal: true, xstep: 1, ystep: 1, ticks: false });
          const A = () => [k.v, 2 * k.v];
          const B = () => [k.v + 3, 2 * k.v + 4];
          const xy = ([x, y]) => `(${f1(x)},\\,${f1(y)})`;
          s.at(0.1);
          g.show(0.5);
          const pa = g.dot(A, { c: 'green', r: 12, label: '$A$', dir: 'left', lab: { size: 42 } });
          const pb = g.dot(B, { c: 'orange', r: 12, label: '$B$', dir: 'right', lab: { size: 42 } });
          pa.pop(0.5, { delay: 0.5 });
          const ta = s.tex(() => `\\green{A${xy(A())}}`, [950, 230], { size: 56 });
          const tb = s.tex(() => `\\orange{B${xy(B())}}`, [950, 130], { size: 56 });
          s.at(1.4);
          ta.show(0.4);
          s.at('ab');
          pb.pop(0.5);
          tb.show(0.4, { delay: 0.4 });
          const v = g.arrow(A, B, { c: 'pink', w: 8 });
          v.draw(1, { delay: 0.3 });
          s.at('wrong');
          tb.pulse(0.7, { by: 1.15 });
          s.at('sub');
          s.label('−', [716, 230], { size: 62 }).show(0.3);
          s.line([695, 290], [1150, 290], { c: 'ink', w: 4 }).draw(0.5, { delay: 0.2 });
          const r = s.tex('\\pink{\\overrightarrow{AB}}=(\\gold{3},\\blue{4})', [930, 370], { size: 72 });
          r.show(0.4, { delay: 0.6 });
          g.line(A, () => [B()[0], A()[1]], { c: 'gold', w: 7 }).draw(0.6, { delay: 1 });
          g.line(() => [B()[0], A()[1]], B, { c: 'blue', w: 7 }).draw(0.6, { delay: 1.5 });
          g.label('3', () => [A()[0] + 1.5, A()[1]], { dir: 'down', size: 40, c: 'gold', gap: 6 }).show(0.4, { delay: 1.3 });
          g.label('4', () => [B()[0], A()[1] + 1.5], { dir: 'right', size: 40, c: 'blue', gap: 10 }).show(0.4, { delay: 1.8 });
          s.at('slide');
          k.to(-1, 1.6);
          k.to(1.5, 1.8, { delay: 1.7 });
          s.at('same');
          r.pulse(0.9, { by: 1.2 });
          s.at('zero', 0.3);
          k.to(0, 1.2);
          tb.pulse(0.9, { by: 1.15, delay: 1.4 });
          r.pulse(0.9, { by: 1.15, delay: 1.9 });
        },
      },
      {
        title: '算出该按几下',
        say: '回到机器人。这回黄箭是{$(2,1)$|2，1}，蓝箭是{$(-3,4)$|负 3，4}，[goal]要去{$(7,-2)$|7，负 2}。[eq]横的凑成 7，竖的凑成负 2，两个方程一解：[sol]黄的按 2 下，蓝的倒着按 1 下。[walk]走走看，到了！[cross]想知道两支箭能不能织成网，就交叉相乘再相减，[no0]不是 0 就行。[fin]两个方向，两个数，整个平面都到得了。',
        draw(s) {
          const g = s.plane({ x: [-4.2, 8.4], y: [-3.4, 5], box: [15, 20, 800, 610], equal: true, xstep: 1, ystep: 1, ticks: false });
          const a = [2, 1];
          const b = [-3, 4];
          const O = [0, 0];
          const m = s.num(0);
          const n = s.num(0);
          const at = () => add(mul(m.v, a), mul(n.v, b));
          s.at(0.1);
          g.show(0.5);
          const va = g.arrow(O, a, { c: 'gold', w: 8 });
          const vb = g.arrow(O, b, { c: 'blue', w: 8 });
          const w1 = g.arrow(O, () => mul(m.v, a), { c: 'gold', w: 8 });
          const w2 = g.arrow(() => mul(m.v, a), at, { c: 'blue', w: 8 });
          const me = s.icon('🤖', () => { const P = g.P(at()); return [P[0], P[1] - 4]; }, { size: 62 });
          me.pop(0.5, { delay: 0.3 });
          s.at(1.5);
          va.draw(0.7);
          g.label('$(2,1)$', [2, 1], { dir: 'dr', size: 38, c: 'gold', gap: 4 }).show(0.4, { delay: 0.5 });
          vb.draw(0.8, { delay: 1.4 });
          g.label('$(-3,4)$', [-3, 4], { dir: 'right', size: 38, c: 'blue', gap: 20 }).show(0.4, { delay: 1.8 });
          s.at('goal');
          s.icon('🚩', [g.P([7, -2])[0] + 40, g.P([7, -2])[1] - 26], { size: 56 }).pop();
          g.label('$(7,-2)$', [7, -2.1], { dir: 'down', size: 38, c: 'pink', gap: 8 }).show(0.4, { delay: 0.3 });
          s.at('eq');
          const e1 = s.tex('\\gold{2m}\\blue{{}-3n}=7', [1050, 130], { size: 60 });
          const e2 = s.tex('\\gold{m}\\blue{{}+4n}=-2', [1050, 220], { size: 60 });
          e1.write(0.8);
          e2.write(0.8, { delay: 1.1 });
          s.at('sol');
          s.tex('\\gold{m=2}', [925, 330], { size: 58 }).pop();
          s.tex('\\blue{n=-1}', [1155, 330], { size: 58 }).pop(0.5, { delay: 1 });
          s.at('walk');
          vb.dim(0.35);
          w1.show(0.1);
          m.to(2, 0.9);
          w2.show(0.1, { delay: 1 });
          n.to(-1, 1.1, { delay: 1 });
          me.pulse(0.7, { by: 1.35, delay: 2.2 });
          s.at('cross');
          const c = s.tex('\\gold{2}\\times\\blue{4}-\\blue{(-3)}\\times\\gold{1}=11', [1048, 450], { size: 40 });
          c.write(1.4);
          s.at('no0');
          s.tex('\\neq 0', [1048, 530], { size: 60, c: 'green' }).pop();
          s.at('fin');
          const wide = net(s, g, () => a, () => b, 7);
          wide.tw('p', 0, 0).show(0.3);
          wide.tw('p', 1, 2.2, { ease: 'lin' });
        },
      },
    ],
  };
};
