// 特征值与特征向量
export default ({ PI, range, lerp }) => {
  const A = [[2, 1], [1, 2]];
  const mul = (M, [x, y]) => [M[0][0] * x + M[0][1] * y, M[1][0] * x + M[1][1] * y];
  /** 从“不动”连续变到矩阵 M */
  const part = (M, t) => [[1 + (M[0][0] - 1) * t, M[0][1] * t], [M[1][0] * t, 1 + (M[1][1] - 1) * t]];
  /** 会被拉扯的网格 */
  const mesh = (g, map, o = {}) => {
    const R = o.R ?? 7;
    return range(-R, R + 1).flatMap((k) => [
      g.line(() => map([k, -R]), () => map([k, R]), { c: 'blue', w: 1.6, a: k ? 0.32 : 0.8, glow: 0, clip: true }),
      g.line(() => map([-R, k]), () => map([R, k]), { c: 'blue', w: 1.6, a: k ? 0.32 : 0.8, glow: 0, clip: true }),
    ]);
  };
  const BOX = { x: [-5.2, 5.2], y: [-2.95, 2.95], box: [20, 20, 1240, 620], axes: false };
  const dirs = range(16).map((k) => (k * PI) / 8);

  return {
    scenes: [
      {
        title: '一次拉扯',
        say: '一个矩阵，就是对整个平面的一次拉扯。[go]看，格子歪了，所有的点都跟着跑。[arrows]画上一圈箭头，再来一遍：[again]有的变长，有的变短，几乎每一个，都被转到了别的方向。',
        draw(s) {
          const g = s.plane(BOX);
          const t = s.num(0);
          const map = (p) => mul(part(A, t.v), p);
          s.at(0).group(mesh(g, map)).show(0.6);
          const m = s.tex('A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}', [170, 90], { size: 40, bg: true });
          m.show();
          s.at('go');
          t.to(1, 2.2);
          s.at('arrows', -0.4);
          t.to(0, 1.2);
          const fan = dirs.map((a) => g.arrow([0, 0], () => map([Math.cos(a), Math.sin(a)]), { c: 'dim', w: 4 }));
          s.at('arrows', 0.4).group(fan).draw(0.4, { gap: 0.05 });
          s.at('again');
          t.to(1, 2.6);
        },
        ask: { q: '被这样拉扯以后，还有没有箭头保持原来的方向？', options: ['没有，全都被转动了', '有，藏在某些特殊的方向上'], answer: 1, why: '再放一遍，这次把转动的箭头变暗，你会看到有几个始终留在自己的直线上。' },
      },
      {
        title: '不转的方向',
        say: '再放一遍，[go]盯住这两条直线。[v]右上方这一支，拉长到了 3 倍，可是没有离开自己的直线；[w]右下方这一支，干脆一动不动。[name]这种只伸缩、不转向的非零向量，叫做特征向量；[lam]伸缩的倍数，叫做特征值。',
        draw(s) {
          const g = s.plane(BOX);
          const t = s.num(0, { min: 0, max: 1, step: 0.01, label: '拉扯的程度' });
          const map = (p) => mul(part(A, t.v), p);
          s.at(0).group(mesh(g, map)).show(0.4, { o: 0.6 });
          const fan = dirs.map((a, k) => g.arrow([0, 0], () => map([Math.cos(a), Math.sin(a)]), { c: k % 8 === 2 ? 'gold' : k % 8 === 6 ? 'pink' : 'dim', w: k % 4 === 2 ? 6 : 3.5 }));
          s.group(fan).show(0.4);
          s.group(fan.filter((_, k) => k % 4 !== 2)).dim(0.28, 0.6, { delay: 0.6 });
          const l1 = g.line([-2.95, -2.95], [2.95, 2.95], { c: 'gold', w: 2.5, dash: true });
          const l2 = g.line([-2.95, 2.95], [2.95, -2.95], { c: 'pink', w: 2.5, dash: true });
          s.at(0.7).group(l1, l2).draw(0.8, { gap: 0.3 });
          s.at('go');
          t.to(1, 2.4);
          s.at('v');
          const v = fan[2];
          v.pulse(1, { by: 1.9 });
          const e1 = s.tex('A\\,\\p{v}{\\gold{v}}=\\p{l}{3}\\,\\p{v2}{\\gold{v}}', [1050, 130], { size: 54, bg: true });
          e1.show();
          s.at('w');
          const w = fan[14];
          w.pulse(1, { by: 1.9 });
          s.tex('A\\,\\pink{w}=1\\cdot\\pink{w}', [1050, 470], { size: 54, bg: true }).show();
          s.at('name');
          s.group(v, w).pulse(1, { by: 1.8 });
          s.at('lam');
          const e2 = s.tex('A\\,\\p{v}{\\gold{v}}=\\p{l}{\\lambda}\\,\\p{v2}{\\gold{v}}', [230, 130], { size: 66, bg: true });
          e2.show();
          e2.part('l').color('green');
          e2.part('l').pulse(1, { by: 1.6, delay: 0.3 });
          e1.part('l').color('green');
        },
      },
      {
        title: '拆开来算',
        say: '找到它们有什么用？[x]随便拿一个向量 x，[split]沿着这两个方向拆成两份。[go]变换的时候，一份乘 3，另一份不动，[join]再拼起来，就是结果。[pow]要是连续变换一百次呢？第一份乘上 3 的一百次方，第二份还是不动。[easy]本来要乘一百次矩阵，现在一步就写出来了。',
        draw(s) {
          const g = s.plane({ ...BOX, x: [-2.6, 7.8], y: [-1.7, 4.2] });
          s.at(0).group(mesh(g, (p) => p, { R: 9 })).show(0.4, { o: 0.45 });
          s.group(g.line([-2, -2], [4.4, 4.4], { c: 'gold', w: 2, dash: true, a: 0.7 }), g.line([-2, 2], [3, -3], { c: 'pink', w: 2, dash: true, a: 0.7 })).show(0.5);
          const k = s.num(1);
          const a = 0.9;
          const x = g.arrow([0, 0], () => [a * k.v + a, a * k.v - a], { c: 'ink', w: 7 });
          s.at('x');
          x.draw(0.8);
          const xl = g.label('$x$', () => [a * k.v + a, a * k.v - a], { size: 48, dir: 'right' });
          xl.show();
          s.at('split');
          const p = g.arrow([0, 0], () => [a * k.v, a * k.v], { c: 'gold', w: 6 });
          const q = g.arrow([0, 0], [a, -a], { c: 'pink', w: 6 });
          s.group(p, q).draw(0.7, { gap: 0.4 });
          const side = [g.line(() => [a * k.v, a * k.v], () => [a * k.v + a, a * k.v - a], { c: 'dim', w: 2, dash: true }), g.line([a, -a], () => [a * k.v + a, a * k.v - a], { c: 'dim', w: 2, dash: true })];
          s.group(side).show(0.4, { delay: 0.8 });
          s.at('go');
          k.to(3, 1.6);
          g.label('$\\times 3$', () => [a * k.v * 0.62, a * k.v * 0.62], { size: 42, c: 'gold', dir: 'ul' }).show(0.4);
          g.label('不动', [a / 2, -a / 2], { size: 32, c: 'pink', dir: 'dl' }).show(0.4, { delay: 0.9 });
          s.at('join');
          x.pulse(1, { by: 1.7 });
          xl.set('$Ax$');
          s.at('pow');
          const e = s.tex('A^{100}x=\\gold{3^{100}}\\,(\\gold{av})+\\pink{bw}', [900, 540], { size: 52, bg: true });
          e.write(1.4);
          s.at('easy');
          e.pulse(1, { by: 1.12 });
        },
      },
      {
        title: '怎么找到它们',
        say: ['那怎么算出特征值？[eq]把等式右边移过来：{$(A-\\lambda I)\\,v=0$|A 减去兰布达 I，再乘 v，等于零}。[flat]一个非零的向量被压成了零，说明这个矩阵会把平面压扁。', '[look]看左边，小方块变成了平行四边形。[slide]让{$\\lambda$|兰布达}慢慢变大，[one]到 1 的时候，它被压成一条线，面积是 0；[three]到 3 的时候，又压扁一次。[det]面积就是行列式，让它等于 0，特征值就出来了。'],
        draw(s) {
          const lam = s.num(0, { min: -0.4, max: 4.2, step: 0.01, label: '$\\lambda$' });
          const on = s.num(0);
          const M = () => part([[2 - lam.v, 1], [1, 2 - lam.v]], on.v);
          const g = s.plane({ x: [-2.4, 3.4], y: [-2, 3.4], box: [30, 130, 560, 510], equal: true, ticks: false });
          const h = s.plane({ x: [-0.6, 4.4], y: [-1.6, 4], box: [700, 150, 530, 470], xl: '\\lambda', ystep: 1, xstep: 1 });
          s.at(0.1);
          const e0 = s.tex('\\p{A}{A}\\,\\p{v}{v}=\\p{l}{\\lambda}\\,\\p{w}{v}', [640, 280], { size: 96 });
          e0.show();
          e0.part('l').color('green');
          e0.part('v').color('gold');
          e0.part('w').color('gold');
          s.at('eq');
          const e = s.tex('(\\p{A}{A}-\\p{l}{\\lambda} I)\\,\\p{v}{v}=0', [640, 74], { size: 60 });
          e0.become(e, 1.4);
          e.part('l').color('green');
          e.part('v').color('gold');
          s.at('flat');
          g.show(0.5);
          const sq = g.poly(() => [[0, 0], [1, 0], [1, 1], [0, 1]].map((p) => mul(M(), p)), { c: 'gold', fill: 0.35, w: 5 });
          sq.draw(0.9);
          e.part('v').pulse(0.8, { delay: 1.2 });
          s.at('look');
          on.to(1, 1.6);
          sq.pulse(0.8, { by: 1.8, delay: 1.7 });
          s.at('slide');
          h.show(0.5);
          const det = (x) => (2 - x) ** 2 - 1;
          h.curve(det, [-0.6, 4.4], { c: 'dim', w: 3, dash: false, a: 0.5 }).draw(0.6);
          h.curve(det, [0, () => Math.max(0.01, lam.v)], { c: 'pink', w: 6 }).show(0.2);
          const dot = h.dot(() => [lam.v, det(lam.v)], { c: 'gold', r: 12 });
          dot.pop();
          s.label(() => `$\\lambda=${lam.v.toFixed(2)}$`, [430, 180], { size: 40, c: 'green', bg: true }).show();
          const d1 = Math.max(1, s.span('slide', 'one'));
          lam.to(1, d1, { ease: 'lin' });
          s.at('one', Math.max(0, d1 - s.span('slide', 'one')));
          sq.pulse(0.9, { by: 2.2 });
          h.dot([1, 0], { c: 'green', r: 11, label: '$1$', dir: 'dl' }).pop();
          s.at('three', -1.7);
          lam.to(3, 1.7);
          s.at('three', 0.1);
          sq.pulse(0.9, { by: 2.2 });
          h.dot([3, 0], { c: 'green', r: 11, label: '$3$', dir: 'dr' }).pop();
          s.at('det');
          h.label('$\\det(A-\\lambda I)=\\lambda^2-4\\lambda+3$', [1.9, 3.5], { size: 36, c: 'pink', bg: true }).show();
        },
      },
      {
        title: '也有找不到的时候',
        say: '不是每个矩阵都这么听话。[rot]旋转 90 度，每个箭头都转走了，在实数里，一个特征向量也没有。[shear]再看这种剪切，[push]水平方向不动，别的方向全被推歪，只剩这一条线。[end2]找到不变的方向，复杂的变换就拆成了简单的伸缩，[last]这就是特征向量的本事。',
        draw(s) {
          const g = s.plane({ ...BOX, x: [-4.2, 4.2], y: [-2.4, 2.4] });
          const r = s.num(0);
          const k = s.num(0);
          const map = ([x, y]) => {
            const X = x + k.v * y;
            return [X * Math.cos(r.v) - y * Math.sin(r.v), X * Math.sin(r.v) + y * Math.cos(r.v)];
          };
          s.at(0).group(mesh(g, map)).show(0.5, { o: 0.6 });
          const fan = dirs.map((a, i) => g.arrow([0, 0], () => map([1.3 * Math.cos(a), 1.3 * Math.sin(a)]), { c: 'dim', w: i % 8 === 0 ? 6 : 4 }));
          s.group(fan).show(0.5);
          s.at('rot');
          r.to(PI / 2, 2);
          const n1 = s.label('旋转 90°：没有实特征向量', [330, 70], { size: 34, bg: true, c: 'red' });
          n1.show(0.5, { delay: 1.8 });
          s.at('shear');
          n1.hide(0.3);
          r.to(0, 0.9);
          s.at('push');
          k.to(1, 1.8);
          s.group(fan[0], fan[8]).color('gold');
          s.group(fan.filter((_, i) => i % 8)).dim(0.35);
          g.line([-4.2, 0], [4.2, 0], { c: 'gold', w: 2.5, dash: true }).draw(0.8);
          const n2 = s.label('剪切：只有一个方向', [290, 70], { size: 34, bg: true, c: 'gold' });
          n2.show(0.5, { delay: 1.2 });
          s.at('end2');
          k.to(0, 1.2);
          k.to(1, 1.6, { delay: 1.4 });
          s.at('last');
          s.group(fan[0], fan[8]).signal(1.1, { c: 'ink', gap: 0.2 });
          s.tex('A\\,\\gold{v}=\\green{\\lambda}\\,\\gold{v}', [1040, 80], { size: 62, bg: true }).show();
        },
      },
    ],
  };
};
