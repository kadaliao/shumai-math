// 尺规作图
// 核心画面：圆规张口变大变小，两段弧的交点始终走在一条直线上；再把藏在弧里的两个全等三角形亮出来
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const deg = (r) => (r * 180) / PI;
  const at = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] + r * Math.sin(rad(d))];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  /** 平放在纸上的圆规：针尖在 c，笔尖在 tip，两条腿一样长 */
  const compass = (s, g, c, tip, { side = 1, leg = 250 } = {}) => s.custom((ctx, { c: col }) => {
    const [a, b] = [c, tip].map((p) => g.P(typeof p === 'function' ? p() : p));
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const h = Math.sqrt(Math.max(900, leg * leg - (d * d) / 4));
    const n = [((b[1] - a[1]) / d) * side, (-(b[0] - a[0]) / d) * side];
    const top = [(a[0] + b[0]) / 2 + n[0] * h, (a[1] + b[1]) / 2 + n[1] * h];
    ctx.lineCap = 'round';
    const line = (p, q, st, w) => { ctx.strokeStyle = st; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); };
    const near = (p, t) => [lerp(top[0], p[0], t), lerp(top[1], p[1], t)];
    line(top, [top[0] + n[0] * 34, top[1] + n[1] * 34], col('dim'), 11);
    line(top, a, col('dim', 0.9), 9);
    line(top, near(b, 0.86), col('dim', 0.9), 9);
    line(near(b, 0.8), b, col('orange'), 11);
    ctx.fillStyle = col('ink');
    for (const [p, r] of [[top, 13], [a, 7]]) { ctx.beginPath(); ctx.arc(...p, r, 0, 7); ctx.fill(); }
  });
  /** 圆规画一段弧：从光标处开始，画 d 秒 */
  const sweep = (s, g, c, r, a0, a1, d = 1, o = {}) => {
    const p = s.num(0);
    const now = () => lerp(a0, a1, p.v);
    const arc = g.arc(c, r, rad(a0), () => rad(now()), { c: 'orange', w: o.w ?? 5 });
    const tool = compass(s, g, c, () => at(c, r, now()), o);
    tool.show(0.25);
    arc.show(0.01, { delay: 0.25 });
    p.to(1, d, { delay: 0.3 });
    tool.hide(0.25, { delay: d + 0.45 });
    return arc;
  };
  // 藏宝图：两条路夹 50 度，两棵树，宝藏在 P
  const O = [0, 0];
  const M = [3.5, 3];
  const N = [6, 2];
  const P = (() => {
    const k = Math.tan(rad(25));
    const [mx, my] = [(M[0] + N[0]) / 2, (M[1] + N[1]) / 2];
    const [dx, dy] = [M[1] - N[1], N[0] - M[0]];
    const t = (k * mx - my) / (dy - k * dx);
    return [mx + dx * t, my + dy * t];
  })();
  const land = (s) => {
    const g = s.plane({ x: [-0.7, 9.3], y: [-1.1, 6.1], box: [150, 14, 980, 626], axes: false });
    const roads = [0, 50].map((d) => [g.line(at(O, -0.6, d), at(O, d ? 7.6 : 9, d), { c: '#39405f', w: 38, glow: 0 }), g.line(at(O, -0.6, d), at(O, d ? 7.6 : 9, d), { c: 'dim', w: 2.5, dash: true })]);
    const trees = [M, N].map((p) => {
      const q = g.P(p);
      return s.group(s.icon('🌳', [q[0], q[1] - 34], { size: 78 }), g.dot(p, { c: 'green', r: 9 }));
    });
    return { g, roads, trees };
  };

  return {
    scenes: [
      {
        title: '一张藏宝图',
        say: '一张藏宝图上写着：宝藏离[road]两条路一样远，[tree]离两棵大树也一样远。可是手边只有[tool]一把没有刻度的直尺，和一个圆规。什么长度都量不出来，[q]怎么把这个点准确地找出来？',
        draw(s) {
          const { g, roads, trees } = land(s);
          s.at(0).group(roads).draw(1.1, { gap: 0.15 });
          s.at('road');
          s.group(roads.map((r) => r[1])).signal(1.1, { c: 'ink', gap: 0.3 });
          s.at('tree', -0.1).group(trees).pop(0.5, { gap: 0.3 });
          // 没有刻度的直尺，和一个圆规
          s.at('tool', -0.1);
          const ruler = s.rect(880, 408, 350, 44, { c: 'blue', w: 4, fill: 0.2 });
          ruler.draw(0.7);
          const tool = compass(s, { P: (p) => p }, [1000, 320], [1120, 320], { side: 1, leg: 210 });
          s.wait(1.7);
          tool.show(0.4);
          s.at('q', 0.2);
          const xs = [[2.6, 1.7], [6.8, 3.6], [4.6, 4.4], P];
          xs.forEach((p, i) => {
            const m = g.label('?', p, { size: 80, c: 'pink', gap: 0 });
            m.pop(0.35, { delay: i * 0.55 });
            m.hide(0.25, { delay: i * 0.55 + 0.5 });
          });
          const all = s.group(xs.slice(0, 3).map((p) => g.label('?', p, { size: 80, c: 'pink', gap: 0 })));
          all.pop(0.4, { delay: 2.3, gap: 0.15 });
        },
      },
      {
        title: '圆规的本事',
        say: '圆规凭什么管用？[open]两只脚张开，距离就锁住了。[arc]转一圈，画出的每一点，到圆心都一样远。[two]换到另一头，张口不变，再画一圈。[x]两个圆的交点，到两个圆心就一样远。[ask]要是把张口慢慢变大，交点会往哪儿跑？',
        draw(s) {
          const g = s.plane({ x: [-7.6, 7.6], y: [-4.35, 4.35], box: [60, 12, 1160, 626], axes: false });
          const [A, B] = [[-3, 0], [3, 0]];
          const dots = [g.dot(A, { c: 'ink', r: 11, label: '$A$', dir: 'dl', lab: { size: 48 } }), g.dot(B, { c: 'ink', r: 11, label: '$B$', dir: 'dr', lab: { size: 48 } })];
          s.at(0.1);
          dots[0].pop();
          dots[1].pop(0.5, { delay: 0.3 });
          const r = 3.9;
          const open = s.num(0.6);
          const a = s.num(0);
          const tip = () => at(A, open.v, a.v);
          const t1 = compass(s, g, A, tip);
          s.at('open', -0.3);
          t1.show(0.3);
          open.to(r, 1.2);
          const rod = g.line(A, tip, { c: 'gold', w: 6 });
          rod.show(0.4, { delay: 0.6 });
          s.at('arc');
          const c1 = g.arc(A, r, 0, () => rad(a.v), { c: 'orange', w: 5 });
          c1.show(0.05);
          a.to(360, 2.2);
          s.wait(2.3);
          t1.hide(0.3);
          rod.hide(0.3);
          s.at('two');
          const b = s.num(180);
          const t2 = compass(s, g, B, () => at(B, r, b.v), { side: -1 });
          t2.show(0.3);
          const c2 = g.arc(B, r, rad(180), () => rad(b.v), { c: 'orange', w: 5 });
          c2.show(0.05, { delay: 0.3 });
          b.to(540, 1.7, { delay: 0.3 });
          t2.hide(0.3, { delay: 2.1 });
          s.at('x', 0.2);
          const h = Math.sqrt(r * r - 9);
          const X = g.dot([0, h], { c: 'pink', r: 14 });
          X.pop();
          s.group(g.line(A, [0, h], { c: 'gold', w: 6 }), g.line(B, [0, h], { c: 'gold', w: 6 })).draw(0.8, { gap: 0.2, delay: 0.3 });
          g.dot([0, -h], { c: 'pink', r: 14 }).pop(0.5, { delay: 1.1 });
          s.at('ask', 0.3);
          X.pulse(0.8, { by: 1.8 });
          g.label('往哪儿跑？', [0, 3.72], { size: 38, c: 'pink', gap: 0 }).show(0.4, { delay: 0.3 });
          X.pulse(0.8, { by: 1.8, delay: 1.2 });
        },
        ask: { q: '两个圆的张口一起变大，它们的交点会怎么移动？', options: ['沿着一条直线走', '绕着弯走', '左右乱跳，没有规律'], answer: 0, why: '不管张口多大，交点到 $A$、$B$ 总是一样远。这样的点全排在一条直线上，马上演给你看。' },
      },
      {
        title: '交点走成一条线',
        say: '看，[grow]张口变大变小，交点上上下下，[line]全落在一条直线上！它从正中间穿过线段，还和线段垂直，叫垂直平分线。[small]只有一点要当心：张口小于一半，两个圆就碰不着了。[how]所以画两段弧，得到两个交点，直尺一连，就成了。',
        draw(s) {
          const g = s.plane({ x: [-7.6, 7.6], y: [-4.35, 4.35], box: [60, 12, 1160, 626], axes: false });
          const [A, B] = [[-3, 0], [3, 0]];
          const r = s.num(3.9, { min: 2, max: 4.5, step: 0.05, label: '圆规的张口', fmt: (v) => v.toFixed(1) });
          const ok = () => r.v >= 3;
          const h = () => Math.sqrt(Math.max(0, r.v * r.v - 9));
          const seg = g.line(A, B, { c: 'ink', w: 6 });
          const cs = [A, B].map((c) => g.circle(c, r, { c: 'orange', w: 4.5, clip: true }));
          const legs = [A, B].map((c) => g.line(c, () => (ok() ? [0, h()] : at(c, r.v, c === A ? 0 : 180)), { c: 'gold', w: 6 }));
          const bis = g.line([0, -4.3], [0, 4.3], { c: 'green', w: 7 });
          const xs = [1, -1].map((k) => g.dot(() => (ok() ? [0, k * h()] : [90, 0]), { c: 'pink', r: 14 }));
          const dots = [g.dot(A, { c: 'ink', r: 11, label: '$A$', dir: 'dl', lab: { size: 48 } }), g.dot(B, { c: 'ink', r: 11, label: '$B$', dir: 'dr', lab: { size: 48 } })];
          s.at(0).group(cs, legs, xs, dots).show(0.3);
          const T = Math.max(2.4, s.span('grow', 'line'));
          s.at('grow', -0.1);
          r.to(4.5, T * 0.45);
          r.to(3.15, T * 0.55, { delay: T * 0.45 });
          // 交点走过的地方留下印子
          const marks = range(-3.6, 3.7, 0.6).map((y) => g.dot([0, y], { c: 'green', r: 6 }));
          s.group(marks.filter((_, i) => i > 3 && i < 9)).show(0.2, { delay: T * 0.75, gap: 0.08 });
          s.group(marks.filter((_, i) => i <= 3 || i >= 9)).show(0.2, { delay: T * 0.2, gap: 0.06 });
          s.at('line');
          bis.draw(1);
          r.to(4.5, 1.6);
          r.to(3.8, 1.2, { delay: 1.7 });
          s.wait(1.6);
          seg.draw(0.7);
          g.right([1, 0], [0, 0], [0, 1], { r: 30, w: 5 }).draw(0.5, { delay: 0.7 });
          s.group(legs).pulse(0.7, { by: 1.6, delay: 1.6 });
          s.at('small', 0.6);
          r.to(2.3, 1.4);
          const no = g.label('张口不到一半，碰不着', [0, 3.6], { size: 44, c: 'red', bg: true });
          no.show(0.3, { delay: 1.3 });
          s.at('how', -0.2);
          no.hide(0.3);
          r.to(3.8, 0.9);
          s.group(xs).pulse(0.8, { by: 1.8, delay: 1, gap: 0.3 });
          bis.signal(1.2, { c: 'ink', delay: 1.9 });
          bis.pulse(0.8, { by: 1.6, delay: 3 });
        },
      },
      {
        title: '平分一个角',
        say: ['再来平分一个角。[a1]以顶点为圆心画弧，两条边上各得一点，离顶点一样远。[a2]再以这两点为圆心，用同样的张口画弧，[p]交在 P 点。[ray]连上顶点和 P，就是角平分线。', '凭什么？[tri]把藏着的两个三角形亮出来。[e1]这两条边，一次画的，相等；[e2]这两条边，同一个张口，也相等；[e3]中间这条，公用。[fold]三边对应相等，全等！两个角当然一样大。'],
        draw(s) {
          const g = s.plane({ x: [-0.5, 8.2], y: [-0.9, 5.6], box: [170, 12, 940, 626], axes: false });
          const W = 56;
          const [r1, r2] = [3.5, 2.75];
          const m = at(O, r1, 0);
          const n = at(O, r1, W);
          const half = r1 * Math.sin(rad(W / 2));
          const p = at(O, r1 * Math.cos(rad(W / 2)) + Math.sqrt(r2 * r2 - half * half), W / 2);
          const sides = [g.line(O, [7.8, 0], { c: 'ink', w: 7 }), g.line(O, at(O, 6.6, W), { c: 'ink', w: 7 })];
          s.at(0).group(sides).draw(0.7, { gap: 0.15 });
          g.label('$O$', O, { size: 46, dir: 'dl', gap: 4 }).show(0.4);
          s.at('a1', -0.1);
          const arc0 = sweep(s, g, O, r1, -9, W + 9, 1.5);
          const [dm, dn] = [m, n].map((q) => g.dot(q, { c: 'pink', r: 12 }));
          s.at('a1', 0.7);
          dm.pop();
          dn.pop(0.5, { delay: 1 });
          s.group(g.label('$M$', m, { size: 46, dir: 'dl', gap: 12 }), g.label('$N$', n, { size: 46, dir: 'ul', gap: 12 })).show(0.4, { gap: 1 });
          s.at('a2', -0.1);
          const T = Math.max(1, (s.span('a2', 'p') - 0.9) / 2);
          const dir = (c) => deg(Math.atan2(p[1] - c[1], p[0] - c[0]));
          const arc1 = sweep(s, g, m, r2, dir(m) - 22, dir(m) + 22, T);
          s.at('a2', T + 0.35);
          const arc2 = sweep(s, g, n, r2, dir(n) + 22, dir(n) - 22, T, { side: -1 });
          s.at('p', 0.25);
          const dp = g.dot(p, { c: 'pink', r: 13 });
          dp.pop();
          s.label('$P$', [g.P(p)[0] + 66, g.P(p)[1] + 8], { size: 48 }).show(0.4);
          s.at('ray');
          const ray = g.line(O, at(O, 8.2, W / 2), { c: 'green', w: 7 });
          ray.draw(1.1);
          s.at('tri', -0.2);
          s.group(arc0, arc1, arc2).dim(0.22);
          s.group(sides, ray).dim(0.35);
          const low = g.poly([O, m, p], { c: 'violet', w: 4, fill: 0.34 });
          const f = s.num(1); // 1 是原位，-1 是翻到对面
          const ax = [Math.cos(rad(W / 2)), Math.sin(rad(W / 2))];
          const mir = (q) => () => {
            const u = q[0] * ax[0] + q[1] * ax[1];
            const v = -q[0] * ax[1] + q[1] * ax[0];
            return [u * ax[0] - v * f.v * ax[1], u * ax[1] + v * f.v * ax[0]];
          };
          const high = g.poly(() => [O, mir(n)(), p], { c: 'violet', w: 4, fill: 0.34 });
          s.group(low, high).show(0.5, { gap: 0.3 });
          s.at('e1');
          const e1 = [g.line(O, m, { c: 'gold', w: 10 }), g.line(O, mir(n), { c: 'gold', w: 10 })];
          s.group(e1).draw(0.6, { gap: 0.2 });
          s.at('e2');
          const e2 = [g.line(m, p, { c: 'blue', w: 10 }), g.line(mir(n), p, { c: 'blue', w: 10 })];
          s.group(e2).draw(0.6, { gap: 0.2 });
          s.at('e3');
          const e3 = g.line(O, p, { c: 'green', w: 10 });
          e3.draw(0.6);
          s.at('fold', 0.2);
          f.to(-1, 1.4);
          f.to(1, 1.1, { delay: 1.9 });
          const angs = [g.angle(m, O, p, { c: 'pink', r: 92, fill: 0.55 }), g.angle(p, O, mir(n), { c: 'pink', r: 92, fill: 0.55 })];
          s.wait(3).group(angs).draw(0.4);
          s.group(angs).pulse(0.8, { by: 2, delay: 0.5 });
        },
      },
      {
        title: '抄一个角',
        say: '抄一个角，也不用量角器。[c1]用同样的张口，在两边各画一段弧。[c2]再让圆规量住这两个点，[c3]原样搬过去，画一笔。[c4]连起来，角就抄好了。[sss]道理一点没变：三边对应相等，SSS。',
        draw(s) {
          const g = s.plane({ x: [-0.4, 12], y: [-0.9, 5.2], box: [50, 14, 1180, 620], axes: false });
          const W = 48;
          const Q = [6.3, 0];
          const r = 3.4;
          const [c, d] = [at(O, r, 0), at(O, r, W)];
          const [c2, d2] = [at(Q, r, 0), at(Q, r, W)];
          s.at(0).group(g.line(O, [5, 0], { c: 'ink', w: 7 }), g.line(O, at(O, 5.6, W), { c: 'ink', w: 7 }), g.line(Q, [Q[0] + 5.2, 0], { c: 'ink', w: 7 })).draw(0.7, { gap: 0.15 });
          s.at('c1', -0.2);
          sweep(s, g, O, r, -8, W + 10, 1);
          s.at('c1', 1.1);
          sweep(s, g, Q, r, -8, W + 24, 1);
          s.at('c1', 0.9);
          const ds = [c, d].map((p) => g.dot(p, { c: 'pink', r: 12 }));
          s.group(ds).pop(0.4, { gap: 0.2 });
          const e = g.dot(c2, { c: 'pink', r: 12 });
          e.pop(0.4, { delay: 1.2 });
          // 量住 CD，搬到右边
          const u = s.num(0);
          const w0 = deg(Math.atan2(d[1] - c[1], d[0] - c[0]));
          const L = dist(c, d);
          const spin = s.num(0);
          const from = () => [lerp(c[0], c2[0], u.v), lerp(c[1], c2[1], u.v)];
          const tip = () => at(from(), L, w0 - 22 * spin.v);
          const tool = compass(s, g, from, tip, { side: 1 });
          s.at('c2', -0.1);
          tool.show(0.4);
          const cd = g.line(c, d, { c: 'blue', w: 7, dash: true });
          cd.draw(0.7, { delay: 0.3 });
          s.at('c3');
          u.to(1, 1.1);
          spin.to(1, 0.3, { delay: 1.05 });
          const p = s.num(0);
          const arc = g.arc(c2, L, rad(w0 - 22), () => rad(w0 - 22 + 44 * p.v), { c: 'orange', w: 5 });
          s.at('c3', 1.4);
          arc.show(0.05);
          p.to(1, 0.7);
          spin.to(-1, 0.7);
          s.wait(0.9);
          tool.hide(0.3);
          const dd = g.dot(d2, { c: 'pink', r: 13 });
          dd.pop(0.4);
          s.at('c4', 0.1);
          const ray = g.line(Q, at(Q, 5.6, W), { c: 'green', w: 7 });
          ray.draw(0.8);
          s.at('sss', -0.3);
          const T = [[O, c, d], [Q, c2, d2]].map((t) => g.poly(t, { c: 'violet', w: 5, fill: 0.34 }));
          s.group(T).show(0.4, { gap: 0.4 });
          const A = [[c, O, d], [c2, Q, d2]].map(([a, o, b]) => g.angle(a, o, b, { c: 'green', r: 80, fill: 0.55 }));
          s.label('**SSS**', [640, 110], { size: 68 }).pop(0.5, { delay: 0.6 });
          s.group(A).draw(0.4, { gap: 0.3, delay: 1 });
          s.group(A).pulse(0.8, { by: 2, delay: 1.8 });
        },
      },
      {
        title: '宝藏在这里',
        say: '回到藏宝图。[b]离两条路一样远？画角平分线。[m]离两棵树一样远？画垂直平分线。[x]两条线只交在一点，挖吧！一个数都没量，却分毫不差，[fin]因为每一笔背后，都有一对全等三角形作担保。',
        draw(s) {
          const { g, roads, trees } = land(s);
          s.at(0).group(roads, trees).show(0.4);
          s.at('b', 0.1);
          const r = 2.2;
          const [m0, n0] = [at(O, r, 0), at(O, r, 50)];
          const small = [
            [O, r, -8, 58],
            [m0, 1.6, 47, 83],
            [n0, 1.6, 3, -33],
          ];
          const arcs = small.map(([c, q, a, b]) => g.arc(c, q, rad(a), rad(b), { c: 'orange', w: 4 }));
          s.group(arcs).draw(0.45, { gap: 0.35 });
          const bis = g.line(O, at(O, 9, 25), { c: 'green', w: 6 });
          bis.draw(1, { delay: 1.3 });
          s.at('m', 0.1);
          const R = 1.95;
          const w = deg(Math.atan2(N[1] - M[1], N[0] - M[0]));
          const t = deg(Math.acos(dist(M, N) / 2 / R));
          const more = [[M, w + t], [M, w - t], [N, w + 180 - t], [N, w + 180 + t]].map(([c, a]) => g.arc(c, R, rad(a - 17), rad(a + 17), { c: 'orange', w: 4 }));
          s.group(more).draw(0.4, { gap: 0.25 });
          const k = [M[1] - N[1], N[0] - M[0]];
          const mid = [(M[0] + N[0]) / 2, (M[1] + N[1]) / 2];
          const perp = g.line([mid[0] - k[0] * 1.15, mid[1] - k[1] * 1.15], [mid[0] + k[0] * 1.2, mid[1] + k[1] * 1.2], { c: 'blue', w: 6 });
          perp.draw(0.9, { delay: 1.3 });
          s.at('x', 0.2);
          const X = g.dot(P, { c: 'pink', r: 16 });
          X.pop();
          X.pulse(0.8, { by: 2, delay: 0.4 });
          const q = g.P(P);
          s.at('x', 2.4);
          const foot = [[P[0], 0], at(O, P[0] * Math.cos(rad(50)) + P[1] * Math.sin(rad(50)), 50)];
          const d1 = foot.map((f) => g.line(P, f, { c: 'gold', w: 6 }));
          const d2 = [M, N].map((f) => g.line(P, f, { c: 'pink', w: 6 }));
          s.group(d1).draw(0.5);
          s.group(foot.map((f) => g.right(P, f, O, { r: 18, c: 'gold' }))).draw(0.3, { delay: 0.5 });
          s.group(d2).draw(0.5, { delay: 1 });
          const gem = s.icon('💎', [q[0], q[1]], { size: 78 });
          s.at('x', 1.4);
          gem.pop(0.5);
          s.at('fin', 0.4);
          s.group(d1).pulse(0.8, { by: 1.8 });
          s.group(d2).pulse(0.8, { by: 1.8, delay: 1 });
          gem.pulse(0.8, { by: 1.3, delay: 2 });
        },
      },
    ],
  };
};
