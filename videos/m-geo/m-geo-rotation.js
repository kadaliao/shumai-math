// 平移、旋转与中心对称
// 核心画面：三个方向的水管，把一个三角形绕村子转 60 度，就首尾接成一条折线，拉直时最短
export default ({ PI, range, lerp }) => {
  const rot = (p, o, deg) => {
    const t = (deg * PI) / 180;
    const [x, y] = [p[0] - o[0], p[1] - o[1]];
    return [o[0] + x * Math.cos(t) - y * Math.sin(t), o[1] + x * Math.sin(t) + y * Math.cos(t)];
  };
  const len = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // 三个村子，以及让总长最短的井的位置（费马点）
  const A = [2, 4.5];
  const B = [0, 0];
  const C = [6, 0];
  const A1 = rot(A, B, 60);
  const L = len(A1, C);
  const u = [(C[0] - A1[0]) / L, (C[1] - A1[1]) / L];
  const t0 = (B[0] - A1[0]) * u[0] + (B[1] - A1[1]) * u[1];
  const foot = [A1[0] + t0 * u[0], A1[1] + t0 * u[1]];
  const half = len(B, foot) / Math.sqrt(3);
  const best = [foot[0] + half * u[0], foot[1] + half * u[1]];
  const map = (s) => s.plane({ x: [-3.8, 7.2], y: [-0.75, 5.35], box: [60, 24, 1160, 600], axes: false });
  const village = (s, g) => [
    [A, 'A', 'up'],
    [B, 'B', 'left'],
    [C, 'C', 'right'],
  ].map(([p, name, dir]) => [s.icon('🏡', g.P(p), { size: 54 }), g.label(`$${name}$`, p, { dir, size: 40, gap: 34 })]);

  return {
    scenes: [
      {
        title: '一口井，三个村',
        say: '三个村子合打一口井，每个村拉一根水管。[left]井往左挪，这根短了，那两根又长了；[up]往上挪，也是一样。[sum]三根管子加起来，井打在哪儿最省？[mess]难就难在，它们朝着三个方向，没法放在一起看。',
        draw(s) {
          const g = map(s);
          const x = s.num(3.9);
          const y = s.num(1.5);
          const P = () => [x.v, y.v];
          const pa = g.line(A, P, { c: 'green', w: 7 });
          const pb = g.line(B, P, { c: 'gold', w: 7 });
          const pc = g.line(C, P, { c: 'blue', w: 7 });
          const vs = village(s, g);
          s.at(0).group(vs).pop(0.5, { gap: 0.12 });
          const well = g.dot(P, { r: 14, c: 'pink' });
          const wl = g.label('井', P, { dir: 'dr', size: 36, c: 'pink', gap: 16 });
          s.at(1.1);
          well.pop();
          wl.show();
          s.at(1.9).group(pa, pb, pc).draw(0.7, { gap: 0.25 });
          s.at('left');
          x.to(1.2, 1.9);
          y.to(0.5, 1.9);
          pb.pulse(1, { by: 1.6, delay: 0.7 });
          s.at('up');
          x.to(1.9, 1.8);
          y.to(3.3, 1.8);
          pa.pulse(1, { by: 1.6, delay: 0.7 });
          s.at('sum');
          const tot = s.label(() => `总长 **${(len(A, P()) + len(B, P()) + len(C, P())).toFixed(2)}** 千米`, [1010, 120], { size: 46 });
          tot.show();
          x.to(3.6, 1.2);
          y.to(0.7, 1.2);
          s.wait(1.3);
          x.to(1.9, 1.3);
          y.to(1.0, 1.3);
          s.at('mess');
          x.to(2.9, 1);
          y.to(2.1, 1);
          s.wait(0.8).group(pa, pb, pc).signal(0.9, { gap: 0.55, c: 'ink' });
        },
      },
      {
        title: '旋转时谁没变',
        say: '办法是旋转。先看清它的脾气。[pin]钉住一点 O，[go]把三角形转 60 度。每个顶点都走自己的圆弧，[same]离 O 多远，转完还是多远；[ang]转过的角，个个都是 60 度。[eq]所以 O、A、{$A\'$|A 撇}，正好围成一个正三角形。',
        draw(s) {
          const g = s.plane({ x: [-5.6, 5.6], y: [-0.55, 5.15], box: [40, 26, 1200, 600], axes: false });
          const th = s.num(0, { min: 0, max: 150, step: 1, label: '转过的角', fmt: (v) => `${Math.round(v)}°` });
          const O = [0, 0];
          const T = [[2.7, 0.35], [4.9, 0.3], [3.9, 1.9]];
          const at = (k) => () => rot(T[k], O, th.v);
          const from = g.poly(T, { c: 'dim', w: 3.5, fill: 0.08 });
          s.at(0);
          from.draw(0.8);
          const now = g.poly(() => T.map((_, k) => at(k)()), { c: 'green', fill: 0.3, w: 4 });
          s.at('pin');
          const o = g.dot(O, { r: 12, c: 'pink' });
          o.pop();
          g.label('$O$', O, { dir: 'down', size: 42, c: 'pink', gap: 14 }).show();
          const arcs = T.map((p) => g.arc(O, len(O, p), Math.atan2(p[1], p[0]), () => Math.atan2(p[1], p[0]) + (th.v * PI) / 180, { c: 'violet', w: 3, dash: true }));
          s.at('go', -0.1).group(now, arcs).show(0.2);
          s.at('go', 0.2);
          th.to(60, 2);
          const oa = g.line(O, T[0], { c: 'gold', w: 6 });
          const oa1 = g.line(O, at(0), { c: 'gold', w: 6 });
          s.at('same').group(oa, oa1).draw(0.7, { gap: 0.3 });
          g.label('$A$', T[0], { dir: 'down', size: 40, gap: 8 }).show();
          g.label("$A'$", () => rot([T[0][0] - 0.42, T[0][1] + 0.3], O, th.v), { size: 40, gap: 0 }).show();
          s.wait(0.9).group(oa, oa1).signal(0.9, { c: 'ink' });
          s.at('ang');
          g.angle(T[0], O, at(0), { r: 74, c: 'pink', label: () => (th.v > 2 ? `$${Math.round(th.v)}^\\circ$` : ''), lgap: 40 }).draw(0.6);
          s.group(g.line(O, T[1], { c: 'dim', w: 2.5 }), g.line(O, at(1), { c: 'dim', w: 2.5 })).draw(0.5, { gap: 0.25, delay: 0.5 });
          arcs.forEach((a) => a.pulse(0.8, { by: 1.8 }));
          s.at('eq');
          const tri = g.poly(() => [O, T[0], at(0)()], { c: 'gold', fill: 0.3, w: 6 });
          tri.draw(0.8);
          tri.pulse(0.9, { by: 1.7, delay: 0.7 });
          const name = () => {
            const v = Math.round(th.v);
            return v === 60 ? '正三角形' : v === 90 ? '等腰直角三角形' : v < 1 ? '一条线段' : '等腰三角形';
          };
          s.label(() => `$OAA'$：${name()}`, [44, 64], { size: 42, c: 'gold', dir: 'right', gap: 0 }).show();
        },
        ask: { q: '图形已经转走了，旋转中心却没留下记号。怎么把它找回来？', options: ['连接一对对应点，取中点', '作两组对应点连线的垂直平分线', '再转一次才知道'], answer: 1, why: '中点只在转半圈时才对。旋转中心到 $A$ 和 $A\'$ 一样远，到 $C$ 和 $C\'$ 也一样远，这才是线索。' },
      },
      {
        title: '找回中心',
        say: '只剩下转之前和转之后。中心到 A 和 {$A\'$|A 撇} 一样远，[one]所以它躲在这条连线的垂直平分线上。[two]再拿一对点，照样画一条。[x]两条线只有一个交点，抓到了！[check]绕着它转一转，严丝合缝。',
        draw(s) {
          const g = s.plane({ x: [-4.2, 6], y: [-2.2, 4.35], box: [60, 24, 1160, 600], axes: false });
          const pol = (r, d) => [r * Math.cos((d * PI) / 180), r * Math.sin((d * PI) / 180)];
          const T = [pol(3.4, -30), pol(4.5, 2), pol(2.7, 34)];
          const O = [0, 0];
          const R = T.map((p) => rot(p, O, 110));
          const a = g.poly(T, { c: 'dim', fill: 0.1, w: 4 });
          const b = g.poly(R, { c: 'green', fill: 0.3, w: 4 });
          s.at(0);
          a.draw(0.7);
          b.draw(0.7, { delay: 0.5 });
          const names = [g.label('$A$', T[0], { dir: 'down', size: 40, gap: 8 }), g.label("$A'$", R[0], { dir: 'right', size: 40, gap: 14 })];
          s.at(1.4).group(names).show(0.4, { gap: 0.3 });
          const bis = (p, q, c, k0, k1) => {
            const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
            const d = len(p, q);
            const n = [-(q[1] - p[1]) / d, (q[0] - p[0]) / d];
            const far = [m[0] + n[0] * k0, m[1] + n[1] * k0];
            const near = [m[0] + n[0] * k1, m[1] + n[1] * k1];
            return [g.line(p, q, { c, w: 3, dash: true }), g.right(p, m, far, { c, r: 18 }), g.line(near, far, { c, w: 5 })];
          };
          const l1 = bis(T[0], R[0], 'gold', 3.4, -1.7);
          const l2 = bis(T[2], R[2], 'blue', 3.1, -1.9);
          s.at('one');
          l1[0].draw(0.5);
          l1[2].draw(1, { delay: 0.6 });
          l1[1].show(0.3, { delay: 1.1 });
          s.at('two');
          const names2 = [g.label('$C$', T[2], { dir: 'up', size: 40, gap: 8 }), g.label("$C'$", R[2], { dir: 'left', size: 40, gap: 12 })];
          s.group(names2).show();
          l2[0].draw(0.5);
          l2[2].draw(1, { delay: 0.6 });
          l2[1].show(0.3, { delay: 1.1 });
          s.at('x');
          const o = g.dot(O, { r: 14, c: 'pink' });
          o.pop();
          o.pulse(0.9, { by: 1.8, delay: 0.4 });
          g.label('$O$', O, { dir: 'dr', size: 46, c: 'pink', gap: 12 }).show();
          s.at('check', -0.2).group(l1, l2, names, names2).dim(0.25);
          const th = s.num(0);
          const spin = g.poly(() => T.map((p) => rot(p, O, th.v)), { c: 'pink', fill: 0.25, w: 5 });
          const rays = range(3).map((k) => g.line(O, () => rot(T[k], O, th.v), { c: 'pink', w: 2.5 }));
          s.at('check').group(spin, rays).show(0.2);
          th.to(110, 1.7);
          s.wait(1.7);
          b.pulse(0.8, { by: 2 });
        },
      },
      {
        title: '接成一条线',
        say: ['回到那口井。[tri]把这个三角形，绕着 B 村转 60 度。[ga]A 村的管子搬到这儿，长短没变；[gb]B 村的管子转 60 度，围出一个正三角形，所以这条边也和它一样长。', '[chain]看，三根管子首尾相接，成了一条折线！[ends]两头是钉死的，折线怎样才最短？[pull]拉直。[ang]这时候，三根管子两两的夹角，都是 120 度。'],
        draw(s) {
          const g = map(s);
          const k = s.num(1, { min: -1, max: 1, step: 0.02, label: '挪动井', fmt: (v) => v.toFixed(2) });
          const th = s.num(0);
          const P = () => [best[0] + 0.98 * k.v, best[1] + 0.94 * k.v];
          const P1 = () => rot(P(), B, 60);
          const pa = g.line(A, P, { c: 'green', w: 7 });
          const pb = g.line(B, P, { c: 'gold', w: 7 });
          const pc = g.line(P, C, { c: 'blue', w: 7 });
          const vs = village(s, g);
          s.at(0).group(vs, pa, pb, pc).show(0.4);
          const well = g.dot(P, { r: 13, c: 'pink' });
          well.show(0.4);
          const wl = g.label('井', P, { dir: 'ur', size: 34, c: 'pink', gap: 14 });
          wl.show(0.4);
          s.at('tri');
          const still = g.poly(() => [A, B, P()], { c: 'green', fill: 0.12, w: 0 });
          still.show(0.4);
          const mov = g.poly(() => [rot(A, B, th.v), B, rot(P(), B, th.v)], { c: 'green', fill: 0.26, w: 3 });
          mov.show(0.3, { delay: 0.3 });
          s.wait(0.9);
          th.to(60, 1.9);
          s.at('ga');
          const ga = g.line(A1, P1, { c: 'green', w: 9 });
          ga.draw(0.7);
          s.group(pa, ga).signal(1, { c: 'ink', delay: 0.6 });
          const end = g.dot(A1, { r: 10, c: 'green' });
          end.pop();
          const el = g.label("$A'$", A1, { dir: 'up', size: 40, gap: 12 });
          el.show();
          s.at('gb');
          const eq = g.poly(() => [B, P(), P1()], { c: 'gold', fill: 0.28, w: 3 });
          eq.draw(0.8);
          const deg = g.angle(P, B, P1, { r: 56, c: 'gold', label: '$60^\\circ$', lgap: 34 });
          deg.draw(0.5, { delay: 0.3 });
          const gb = g.line(P1, P, { c: 'gold', w: 9 });
          gb.draw(0.8, { delay: 1.8 });
          s.at('chain');
          s.group(still, mov, eq, deg).hide(0.5);
          s.group(pa, pb).dim(0.28, 0.5);
          s.group(ga, gb, pc).signal(0.7, { gap: 0.6, c: 'ink' });
          const sum = s.label(() => `总长 **${(len(A, P()) + len(B, P()) + len(C, P())).toFixed(2)}** 千米`, [1010, 120], { size: 46 });
          sum.show(0.5, { delay: 1.2 });
          s.at('ends').group(end, vs[2]).pulse(0.9, { by: 1.6 });
          s.at('pull');
          k.to(0, 1.6);
          s.wait(1.6);
          sum.pulse(0.9, { by: 1.15 });
          s.at('ang').group(pa, pb).undim(0.4);
          s.group(ga, gb, end, el).dim(0.3, 0.4);
          wl.hide(0.3);
          const an = (a, b, c) => g.angle(a, P, b, { r: 46, c, label: () => {
            const [p, q] = [a, b].map((v) => Math.atan2(v[1] - P()[1], v[0] - P()[0]));
            const d = Math.abs(((p - q + 3 * PI) % (2 * PI)) - PI);
            return `$${Math.round((d * 180) / PI)}^\\circ$`;
          }, lgap: 44, lab: { bg: true, size: 30 } });
          s.group(an(A, B, 'ink'), an(B, C, 'ink'), an(C, A, 'ink')).draw(0.5, { gap: 0.3 });
        },
      },
      {
        title: '再试一次 90 度',
        say: '换成正方形，就转 90 度。[f45]中间这个角是 45 度，[two]BE 和 DF，一段在下，一段在右，隔得老远。[spin]把右边的三角形，绕着 A 转 90 度，DF 就接在了 BE 的旁边。[fold]再沿着 AE 一折，正好盖住 EF。[sum]原来 EF 就等于 BE 加 DF！',
        draw(s) {
          const g = s.plane({ x: [-3.3, 4.7], y: [-0.75, 4.7], box: [30, 24, 800, 600], axes: false });
          const e = s.num(2, { min: 0.6, max: 3.4, step: 0.02, label: '$BE$ 的长', fmt: (v) => v.toFixed(2) });
          const df = () => (4 * (4 - e.v)) / (4 + e.v);
          const Q = [[0, 4], [0, 0], [4, 0], [4, 4]];
          const [a, b, c, d] = Q;
          const E = () => [e.v, 0];
          const F = () => [4, 4 - df()];
          const sq = g.poly(Q, { c: 'dim', w: 4 });
          s.at(0);
          sq.draw(0.8);
          s.at(0.5).group(g.label('$A$', a, { dir: 'ul', size: 38, gap: 6 }), g.label('$B$', b, { dir: 'down', size: 38, gap: 8 }), g.label('$C$', c, { dir: 'dr', size: 38, gap: 6 }), g.label('$D$', d, { dir: 'ur', size: 38, gap: 6 })).show();
          const ae = g.line(a, E, { c: 'ink', w: 4 });
          const af = g.line(a, F, { c: 'ink', w: 4 });
          s.at('f45', -0.3).group(ae, af).draw(0.6);
          s.group(g.label('$E$', E, { dir: 'down', size: 38, gap: 8 }), g.label('$F$', F, { dir: 'right', size: 38, gap: 12 })).show();
          s.at('f45', 0.3);
          g.angle(E, a, F, { r: 62, c: 'ink', label: '$45^\\circ$', lgap: 42 }).draw(0.6);
          s.at('two');
          const be = g.line(b, E, { c: 'gold', w: 10 });
          const dd = g.line(d, F, { c: 'pink', w: 10 });
          s.group(be, dd).draw(0.6, { gap: 0.6 });
          s.at('spin');
          const th = s.num(0);
          const tri = g.poly(() => [a, rot(d, a, -th.v), rot(F(), a, -th.v)], { c: 'pink', fill: 0.3, w: 3.5 });
          tri.show(0.3);
          s.wait(0.5);
          th.to(90, 1.8);
          s.wait(1.8);
          const gb = g.line(() => [-df(), 0], b, { c: 'pink', w: 10 });
          gb.show(0.3);
          s.at('fold', -0.2);
          tri.fill(0.12, 0.4);
          s.at('fold');
          const m = s.num(1);
          const flip = (p) => {
            const w = [E()[0], -4];
            const q = [p[0], p[1] - 4];
            const t = (q[0] * w[0] + q[1] * w[1]) / (w[0] ** 2 + w[1] ** 2);
            const f = [t * w[0], 4 + t * w[1]];
            return [f[0] + (p[0] - f[0]) * m.v, f[1] + (p[1] - f[1]) * m.v];
          };
          const fold = g.poly(() => [a, flip([-df(), 0]), E()], { c: 'blue', fill: 0.34, w: 4 });
          fold.show(0.4);
          m.to(-1, 1.8, { delay: 0.6 });
          s.wait(2.3);
          const ef = g.line(E, F, { c: 'blue', w: 10 });
          ef.draw(0.5);
          s.at('sum');
          const T1 = s.tex('\\blue{EF}=\\gold{BE}+\\pink{DF}', [1035, 250], { size: 52 });
          T1.write(0.8);
          s.tex(() => `\\blue{${(e.v + df()).toFixed(2)}}=\\gold{${e.v.toFixed(2)}}+\\pink{${df().toFixed(2)}}`, [1035, 350], { size: 42 }).show(0.4, { delay: 0.8 });
          s.group(be, dd, ef).pulse(0.9, { by: 1.6, delay: 1.2 });
        },
        ask: { q: '正三角形转半圈，也就是 180 度，能和原来的自己重合吗？', options: ['能，它那么对称', '不能，转半圈会头朝下'], answer: 1, why: '正三角形转 120 度能重合，转 180 度不能。左右对折能重合，不等于转半圈能重合。' },
      },
      {
        title: '转半圈',
        say: '最后转 180 度。[par]平行四边形转半圈，稳稳落回原处，它是中心对称图形。[tri]正三角形转半圈，头朝下，对不上，它就不是。[keep]旋转只管搬家，不改长短。[last]条件东一处西一处的时候，就转一转，让它们碰到一起。',
        draw(s) {
          const g = s.plane({ x: [-6.4, 6.4], y: [-3, 3], box: [20, 40, 1240, 560], axes: false });
          const M = [-3.2, 0.3];
          const pg = [[-2.4, -1.2], [1, -1.2], [2.4, 1.2], [-1, 1.2]].map(([x, y]) => [M[0] + x, M[1] + y]);
          const N = [3.2, 0.3];
          const eq = range(3).map((k) => [N[0] + 1.95 * Math.cos(PI / 2 + (k * 2 * PI) / 3), N[1] + 1.95 * Math.sin(PI / 2 + (k * 2 * PI) / 3)]);
          const a1 = s.num(0);
          const a2 = s.num(0);
          const base = [g.poly(pg, { c: 'dim', w: 4, dash: true }), g.poly(eq, { c: 'dim', w: 4, dash: true })];
          s.at(0).group(base).show(0.5, { gap: 0.3 });
          const p1 = g.poly(() => pg.map((p) => rot(p, M, a1.v)), { c: 'green', fill: 0.3, w: 5 });
          const p2 = g.poly(() => eq.map((p) => rot(p, N, a2.v)), { c: 'orange', fill: 0.3, w: 5 });
          const o1 = g.dot(M, { r: 10, c: 'pink' });
          const o2 = g.dot(N, { r: 10, c: 'pink' });
          s.at(0.3).group(p1, p2, o1, o2).show(0.5);
          const m1 = g.dot(() => rot(pg[2], M, a1.v), { r: 10, c: 'ink' });
          const m2 = g.dot(() => rot(eq[0], N, a2.v), { r: 10, c: 'ink' });
          s.group(m1, m2).show();
          s.at('par');
          a1.to(180, 2.1);
          s.wait(2.2);
          p1.pulse(0.9, { by: 2 });
          const y = g.label('中心对称图形', [M[0], -2.15], { size: 40, c: 'green' });
          y.show();
          s.at('tri');
          a2.to(180, 1.8);
          s.wait(1.9);
          p2.color('red', 0.3);
          const n = g.label('对不上', [N[0], -2.45], { size: 40, c: 'red' });
          n.show();
          s.at('keep').group(p1, p2, m1, m2, o1, o2, n, y, base).hide(0.4);
          // 回到开头的井：转一次，三根管子接成一条直线
          const w = map(s);
          const vs = village(s, w);
          const pa = w.line(A, best, { c: 'green', w: 7 });
          const pb = w.line(B, best, { c: 'gold', w: 7 });
          const pc = w.line(best, C, { c: 'blue', w: 7 });
          const q = s.num(0);
          s.wait(0.2).group(vs).show(0.4);
          s.group(pa, pb, pc).draw(0.6, { gap: 0.15 });
          const well = w.dot(best, { r: 13, c: 'pink' });
          well.pop(0.5, { delay: 0.6 });
          s.at('last');
          const tri = w.poly(() => [rot(A, B, q.v), B, rot(best, B, q.v)], { c: 'green', fill: 0.24, w: 3 });
          tri.show(0.3);
          q.to(60, 2, { delay: 0.3 });
          s.wait(2.4);
          const P1 = rot(best, B, 60);
          const chain = [w.line(A1, P1, { c: 'green', w: 11 }), w.line(P1, best, { c: 'gold', w: 11 }), w.line(best, C, { c: 'blue', w: 11 })];
          s.group(chain).draw(0.5, { gap: 0.35 });
          tri.hide(0.5, { delay: 0.6 });
          s.group(pa, pb).dim(0.3, 0.5, { delay: 0.6 });
          s.wait(1.3).group(chain).signal(0.6, { gap: 0.45, c: 'ink' });
        },
      },
    ],
  };
};
