// 任意角的三角函数
export default ({ PI, TAU, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const f2 = (v) => (Math.abs(v) < 0.005 ? '0' : v.toFixed(2).replace('-', '−'));

  return {
    scenes: [
      {
        title: '三角形不够用了',
        say: '初中的正弦，是[tri]对边比斜边，靠一个直角三角形就能算。可要是角转到 [big]150 度，直角三角形里根本装不下，怎么办？[wheel]换个办法。想象一座半径是 1 的摩天轮，你从最右边上车，逆时针转。[h]不管转到哪里，你总有一个高度，也总有一个左右位置。',
        draw(s) {
          const g = s.plane({ x: [-1.9, 1.9], y: [-1.2, 1.2], box: [140, 15, 1000, 630], axes: false });
          const O = [0, 0];
          const th = s.num(40);
          const P = () => [Math.cos(rad(th.v)), Math.sin(rad(th.v))];
          const F = () => [Math.cos(rad(th.v)), 0];
          const hyp = g.line(O, P, { c: 'ink', w: 6 });
          const opp = g.line(F, P, { c: 'pink', w: 6 });
          const adj = g.line(O, F, { c: 'blue', w: 6 });
          const ang = g.angle([1, 0], O, P, { c: 'gold', r: 58, label: () => `$${Math.round(th.v)}^\\circ$`, lgap: 40, lab: { size: 32 } });
          s.at(0.3).group(adj, opp, hyp).draw(0.6, { gap: 0.25 });
          s.at('tri', 0.4);
          ang.draw(0.5);
          const l1 = g.label('对边', () => [Math.cos(rad(th.v)), Math.sin(rad(th.v)) / 2], { dir: 'right', c: 'pink' });
          const l2 = g.label('斜边', () => [Math.cos(rad(th.v)) / 2, Math.sin(rad(th.v)) / 2], { dir: 'ul' });
          s.group(l1, l2).show(0.4, { gap: 0.4 });
          s.at('big');
          s.group(l1, l2).hide(0.3);
          th.to(150, 1.6);
          s.wait(1.5);
          opp.dim(0.25);
          adj.dim(0.25);
          const q = g.label('?', [-1.35, 0.35], { size: 90, c: 'red', weight: 700 });
          q.pop();
          s.at('wheel');
          q.hide(0.3);
          g.circle(O, 1, { c: 'violet', w: 4 }).draw(1.6);
          th.to(0, 1.2);
          const me = g.dot(P, { c: 'gold', r: 15 });
          me.pop(0.5, { delay: 1.2 });
          const spokes = range(6).map((k) => g.line(O, () => [Math.cos(rad(th.v + k * 60)), Math.sin(rad(th.v + k * 60))], { c: 'violet', w: 1.5, a: 0.5, glow: 0 }));
          s.group(spokes).show(0.4, { gap: 0.05, delay: 1 });
          s.at('wheel', 3.2);
          ang.hide(0.3);
          th.to(150, 3.4, { ease: 'io' });
          s.at('h');
          opp.undim(0.3);
          adj.undim(0.3);
          opp.pulse(0.9, { by: 1.8 });
          adj.pulse(0.9, { by: 1.8, delay: 0.9 });
          th.to(220, 2.4, { delay: 0.6 });
        },
        ask: { q: '座舱转到轮轴的下方时，它的正弦应该是多少？', options: ['还是正的，长度没有负数', '是负的，因为它比轮轴低', '没有意义'], answer: 1, why: '正弦不再是“边长之比”，而是高度。比轮轴低，高度自然就是负数。' },
      },
      {
        title: '坐标就是答案',
        say: '把座舱的位置写成坐标。[y]纵坐标，就叫做正弦；[x]横坐标，就叫做余弦。[q2]转到左上方，横坐标变负，余弦就是负的；[q3]转到左下方，两个都是负的；[q4]转到右下方，余弦又变回正的。[rule]符号不用背，看点在哪儿就行。',
        draw(s) {
          const g = s.plane({ x: [-1.3, 1.3], y: [-1.3, 1.3], box: [60, 20, 620, 620], equal: true, ticks: false, grid: false });
          const O = [0, 0];
          const th = s.num(42, { min: 0, max: 360, step: 1, label: '转过的角 $\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const c = () => Math.cos(rad(th.v));
          const n = () => Math.sin(rad(th.v));
          s.at(0);
          g.show(0.5);
          g.circle(O, 1, { c: 'violet', w: 4 }).draw(0.9);
          g.line(O, () => [c(), n()], { c: 'dim', w: 4 }).draw(0.5, { delay: 0.4 });
          const sinL = g.line(() => [c(), 0], () => [c(), n()], { c: 'pink', w: 9 });
          const cosL = g.line(O, () => [c(), 0], { c: 'blue', w: 9 });
          const p = g.dot(() => [c(), n()], { c: 'gold', r: 13 });
          p.pop(0.4, { delay: 0.6 });
          s.at('y');
          sinL.draw(0.6);
          const t1 = s.tex(() => `\\sin\\alpha=${f2(n())}`, [960, 200], { size: 70, c: 'pink' });
          t1.show();
          s.at('x');
          cosL.draw(0.6);
          const t2 = s.tex(() => `\\cos\\alpha=${f2(c())}`, [960, 320], { size: 70, c: 'blue' });
          t2.show();
          s.at('q2', -0.4);
          th.to(140, 1.5);
          t2.pulse(0.8, { by: 1.15, delay: 1.6 });
          s.at('q3', -0.3);
          th.to(222, 1.4);
          s.group(t1, t2).pulse(0.8, { by: 1.15, delay: 1.4 });
          s.at('q4', -0.3);
          th.to(318, 1.4);
          t2.pulse(0.8, { by: 1.15, delay: 1.4 });
          s.at('rule');
          s.stagger([['＋ ＋', [1.04, 1.06]], ['＋ −', [-1.04, 1.06]], ['− −', [-1.04, -1.06]], ['− ＋', [1.04, -1.06]]], 0.3, ([t, at]) => {
            const [a, b] = t.split(' ');
            g.label(a, [at[0] - 0.13, at[1]], { size: 48, c: 'pink' }).pop();
            g.label(b, [at[0] + 0.13, at[1]], { size: 48, c: 'blue' }).pop();
          });
          s.label('$\\pink{\\sin}$ 看上下，$\\blue{\\cos}$ 看左右', [960, 470], { size: 40 }).show(0.5, { delay: 0.6 });
        },
      },
      {
        title: '转出一条波浪',
        say: '现在让它一直转，[roll]把每一刻的高度，记在右边。一圈转下来，高度就画成了一条波浪。[again]再转一圈，又是一模一样的一段。因为多转一整圈，还是回到同一个点，正弦当然也不变。',
        draw(s) {
          const R = 150;
          const C = [220, 320];
          const g = s.plane({ x: [0, 4 * PI], y: [-1.25, 1.25], box: [450, 132.5, 770, 375], ticks: false, grid: false });
          const th = s.num(0);
          s.at(0);
          s.circle(C, R, { c: 'violet', w: 4 }).draw(0.8);
          g.draw(0.8);
          const P = () => [C[0] + R * Math.cos(th.v), C[1] - R * Math.sin(th.v)];
          s.group(s.line(C, P, { c: 'dim', w: 3.5 }), s.dot(P, { c: 'gold', r: 12 })).show(0.4, { delay: 0.5 });
          s.at('roll');
          const wave = g.curve(Math.sin, [0, () => Math.max(0.001, th.v)], { c: 'pink', w: 6 });
          wave.show(0.2);
          s.line(P, () => g.P([th.v, Math.sin(th.v)]), { c: 'gold', w: 2.5, dash: true }).show(0.3);
          s.group(s.line(() => [P()[0], C[1]], P, { c: 'pink', w: 8 }), g.line(() => [th.v, 0], () => [th.v, Math.sin(th.v)], { c: 'pink', w: 5, a: 0.6 }), g.dot(() => [th.v, Math.sin(th.v)], { c: 'gold', r: 9 })).show(0.3);
          const dur = Math.max(3.5, s.marks.again - s.t);
          th.to(TAU, dur, { ease: 'lin' });
          g.label('$2\\pi$', [TAU, 0], { dir: 'dr', size: 34, c: 'dim' }).show(0.4, { delay: dur });
          s.at('again', Math.max(0, dur - (s.marks.again - s.marks.roll)));
          th.to(2 * TAU, 3.6, { ease: 'lin' });
          g.label('$4\\pi$', [2 * TAU, 0], { dir: 'dl', size: 34, c: 'dim' }).show(0.4, { delay: 3.4 });
          s.wait(2.6);
          s.tex('\\sin(\\alpha+2\\pi)=\\sin\\alpha', [830, 575], { size: 50 }).write(1);
        },
      },
      {
        title: '永远等于 1',
        say: '再盯着这个小三角形。[leg]两条直角边，一条是正弦，一条是余弦，斜边就是半径，等于 1。[py]勾股定理一用：正弦的平方，加上余弦的平方，[one]等于 1。[move]随便怎么转，两块面积此消彼长，加起来始终不变。',
        draw(s) {
          const g = s.plane({ x: [-1.2, 1.2], y: [-1.2, 1.2], box: [60, 40, 560, 580], axes: false });
          const O = [0, 0];
          const th = s.num(rad(38), { min: 0, max: TAU, label: '转过的角 $\\alpha$', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const c = () => Math.cos(th.v);
          const n = () => Math.sin(th.v);
          s.at(0);
          g.circle(O, 1, { c: 'violet', w: 3, a: 0.7 }).draw(0.7);
          const tri = [g.line(O, () => [c(), 0], { c: 'blue', w: 8 }), g.line(() => [c(), 0], () => [c(), n()], { c: 'pink', w: 8 }), g.line(O, () => [c(), n()], { c: 'ink', w: 6 })];
          s.group(tri).draw(0.5, { gap: 0.2, delay: 0.3 });
          const lab = [g.label('$\\cos\\alpha$', () => [c() / 2, 0], { c: 'blue', dir: 'down', size: 32 }), g.label('$\\sin\\alpha$', () => [c(), n() / 2], { c: 'pink', dir: 'right', size: 32 }), g.label('$1$', () => [c() / 2, n() / 2], { dir: 'ul', size: 36, gap: 6 })];
          s.at('leg').group(lab).show(0.4, { gap: 0.8 });
          s.at('py');
          const eq = s.tex('\\p{s}{\\pink{\\sin^2\\alpha}}+\\p{c}{\\blue{\\cos^2\\alpha}}\\p{e}{=1}', [920, 130], { size: 66 });
          eq.part('e').hidden();
          eq.write(1.2);
          // 高度固定的一根柱子，被两块面积分掉
          const X = 860;
          const Y = 560;
          const L = 330;
          const lo = s.rect(X, () => Y - n() ** 2 * L, 120, () => n() ** 2 * L, { c: 'pink', fill: 0.55, w: 2, glow: 0 });
          const hi = s.rect(X, Y - L, 120, () => c() ** 2 * L, { c: 'blue', fill: 0.55, w: 2, glow: 0 });
          s.at('py', 1.2).group(lo, hi).show(0.5, { gap: 0.4 });
          s.at('one');
          eq.part('e').show(0.3);
          eq.part('e').color('gold');
          s.brace([X + 120, Y], [X + 120, Y - L], { side: -1, c: 'gold', label: '1', lab: { size: 48 } }).draw(0.6);
          s.at('move').group(lab).hide(0.3);
          th.to(rad(38) + TAU, Math.max(5, s.marks.end - s.marks.move), { ease: 'io' });
        },
      },
      {
        title: '圆外的点也能算',
        say: '要是给你的点不在圆上呢？比如[p]横坐标负 3，纵坐标 4。[r]它离原点的距离是 5，[scale]那就沿着这条线，缩回单位圆，两个坐标都除以 5。[res]正弦是{$\\frac45$|五分之四}，余弦是{$-\\frac35$|负的五分之三}。[tan]正切呢，是纵坐标除以横坐标，{$-\\frac43$|负的三分之四}。[end2]记住一句话：转到哪里，就看那一点的坐标。',
        draw(s) {
          const g = s.plane({ x: [-4.4, 2.6], y: [-1.6, 4.8], box: [50, 20, 640, 620], equal: true, ticks: true });
          s.at(0);
          g.draw(0.8);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).draw(0.8, { delay: 0.3 });
          const k = s.num(1);
          const P = () => [-3 * k.v, 4 * k.v];
          s.at('p');
          const ghost = g.dot([-3, 4], { c: 'dim', r: 8, label: '$(-3,4)$', dir: 'up' });
          ghost.pop();
          const ray = g.line([0, 0], [-3, 4], { c: 'gold', w: 5 });
          ray.draw(0.7);
          s.at('r');
          const five = g.brace([0, 0], [-3, 4], { side: 1, c: 'gold', label: '5', lab: { size: 44 } });
          five.draw(0.6);
          s.at('scale');
          five.hide(0.3);
          ray.dim(0.35);
          const me = g.dot(P, { c: 'gold', r: 13 });
          me.show(0.1);
          k.to(0.2, 1.6);
          s.group(g.line(() => [P()[0], 0], P, { c: 'pink', w: 6 }), g.line([0, 0], () => [P()[0], 0], { c: 'blue', w: 6 })).show(0.4);
          s.at('res');
          s.tex('\\sin\\alpha=\\frac{4}{5}', [960, 170], { size: 60, c: 'pink' }).show();
          s.tex('\\cos\\alpha=-\\frac{3}{5}', [960, 310], { size: 60, c: 'blue' }).show(0.5, { delay: 1 });
          s.at('tan');
          s.tex('\\tan\\alpha=\\frac{y}{x}=-\\frac{4}{3}', [960, 450], { size: 60, c: 'green' }).show();
          s.at('end2');
          me.pulse(1, { by: 1.8 });
          s.label('转到哪里，就看那一点的坐标', [960, 580], { size: 36, c: 'gold' }).show();
        },
      },
    ],
  };
};
