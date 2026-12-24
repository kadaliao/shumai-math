// 圆的性质
// 核心画面：球沿着圆弧一路跑，望向两根门柱的角一度不变，总是圆心角的一半
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const R = 235;
  const on = (O, r = R) => (d, k = 1) => [O[0] + k * r * Math.cos(rad(d)), O[1] - k * r * Math.sin(rad(d))];
  /** 角 APB 的度数，按坐标现算 */
  const deg = (A, P, B) => {
    const [u, v] = [[A[0] - P[0], A[1] - P[1]], [B[0] - P[0], B[1] - P[1]]];
    return (Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / PI;
  };
  /** 从 a 度逆时针到 b 度的一段弧 */
  const arc = (s, O, r, a, b, o) => s.path(() => {
    const [p, q] = [typeof a === 'function' ? a() : a, typeof b === 'function' ? b() : b];
    const at = on(O, r);
    return range(61).map((i) => at(lerp(p, q, i / 60)));
  }, o);
  const goal = (s, A, B) => {
    const y = A[1];
    const net = [...range(7).map((i) => s.line([lerp(A[0], B[0], i / 6), y], [lerp(A[0], B[0], i / 6), y - 46], { c: 'dim', w: 2 })), ...[23, 46].map((h) => s.line([A[0], y - h], [B[0], y - h], { c: 'dim', w: 2 }))];
    return s.group(net, s.line(A, B, { c: 'ink', w: 9 }));
  };

  return {
    scenes: [
      {
        title: '谁的角度最好',
        say: '三个人练射门，[p]甲站在正中，乙偏左，丙偏到了最右边。[arc]恰好都在同一条圆弧上。[wedge]从脚下向两根门柱连线，夹出的角越大，球越好进。[ask]谁的角最大？',
        draw(s) {
          const O = [640, 340];
          const at = on(O);
          const [A, B] = [at(130), at(50)];
          s.at(0);
          goal(s, A, B).draw(0.7);
          s.line([170, A[1]], [1110, A[1]], { c: 'dim', w: 3 }).draw(0.7);
          const who = [['甲', 270, 'gold', 'dr'], ['乙', 208, 'pink', 'left'], ['丙', 355, 'blue', 'right']];
          s.at('p', -0.2);
          who.forEach(([n, d, c, dir], i) => {
            s.icon('⚽', at(d), { size: 40 }).pop(0.4, { delay: i * 0.8 });
            s.label(n, at(d), { size: 46, c, dir, gap: dir === 'dr' ? 14 : 28 }).show(0.4, { delay: i * 0.8 });
          });
          s.at('arc');
          arc(s, O, R, 130, 410, { c: 'violet', w: 5 }).draw(1.3);
          s.at('wedge');
          const w = who.map(([, d, c]) => s.poly([at(d), A, B], { c, fill: 0.14, w: 4 }));
          s.group(w).draw(0.8, { gap: 0.7 });
          const an = who.map(([, d, c]) => s.angle(A, at(d), B, { r: 58, c, w: 6 }));
          s.at('wedge', 2.6).group(an).draw(0.5, { gap: 0.3 });
          s.at('ask').group(an).pulse(0.8, { by: 1.8, gap: 0.3 });
        },
        ask: { q: '甲在正中但离得远，丙离门柱近但站得偏。谁望向球门的角最大？', options: ['甲', '丙', '三个人一样大'], answer: 2, why: '拿量角器量一量，三个角一度不差。这不是凑巧，秘密就在那条圆弧上。' },
      },
      {
        title: '跑来跑去都是 40 度',
        say: '量出来，全是 40 度！[run]让球沿着圆弧一直跑，角纹丝不动。[name]顶点在圆上、两边都和圆相交的角，叫圆周角。[o]两根门柱连到圆心 O，夹出来的叫圆心角，[half]80 度，圆周角正好是它的一半。',
        draw(s) {
          const O = [400, 355];
          const at = on(O);
          const [A, B] = [at(130), at(50)];
          const p = s.num(270, { min: 172, max: 368, step: 1, label: '球的位置', fmt: (v) => `${Math.round(((v - 172) / 196) * 100)}%` });
          const P = () => at(p.v);
          goal(s, A, B).show(0.3);
          arc(s, O, R, 130, 410, { c: 'violet', w: 5 }).show(0.3);
          s.label('$A$', A, { size: 42, dir: 'left', gap: 14 }).show(0.3);
          s.label('$B$', B, { size: 42, dir: 'right', gap: 14 }).show(0.3);
          const w = s.poly(() => [P(), A, B], { c: 'gold', fill: 0.16, w: 5 });
          const an = s.angle(A, P, B, { r: 62, c: 'gold', w: 6, label: () => `$${Math.round(deg(A, P(), B))}^\\circ$`, lgap: 60, lab: { size: 40 } });
          s.at(0).group(w, an).show(0.3);
          s.icon('⚽', P, { size: 40 }).show(0.3);
          s.at(0.8).group(an).pulse(0.8, { by: 1.5 });
          s.at('run', -0.4);
          p.to(200, 1.5);
          s.wait(1.6);
          p.to(345, 2.6);
          s.at('name');
          const t1 = s.label(() => `圆周角 **${Math.round(deg(A, P(), B))}°**`, [960, 250], { size: 58, c: 'gold' });
          t1.show();
          p.to(290, 1.6);
          s.at('name', 1.2).group(an).pulse(0.9, { by: 1.6 });
          s.at('o');
          const c0 = s.dot(O, { r: 11, c: 'green' });
          c0.pop();
          s.label('$O$', O, { size: 42, c: 'green', dir: 'dl', gap: 8 }).show();
          s.group(s.line(O, A, { c: 'green', w: 5 }), s.line(O, B, { c: 'green', w: 5 })).draw(0.7, { gap: 0.2 });
          const ao = s.angle(A, O, B, { r: 46, c: 'green', w: 6, label: '$80^\\circ$', lgap: 40, lab: { size: 42 } });
          ao.draw(0.5, { delay: 0.8 });
          const t2 = s.label('圆心角 **80°**', [960, 350], { size: 58, c: 'green' });
          t2.show(0.4, { delay: 1.2 });
          s.at('half').group(ao, an).pulse(0.9, { by: 1.7, gap: 0.6 });
          s.wait(1.4);
          p.to(246, 1.8);
        },
      },
      {
        title: '为什么是一半',
        say: '为什么是一半？[big]把角张大一点看。[rad]圆的脾气是，圆心到圆上处处一样长。[aux]那就从 P 穿过圆心，画一条直径。[iso]左边出现一个等腰三角形，两个底角都是 a，[ext]外角是它俩的和，2a。[right]右边也一样，b 和 b，外角 2b。[sum]上面合起来，正好是下面的两倍。',
        draw(s) {
          const O = [400, 335];
          const at = on(O, 250);
          const h = s.num(40);
          const p = 280;
          const P = at(p);
          const A = () => at(90 + h.v);
          const B = () => at(90 - h.v);
          const D = at(p - 180);
          s.at(0);
          s.circle(O, 250, { c: 'violet', w: 4 }).show(0.3);
          const PA = s.line(P, A, { c: 'gold', w: 5 });
          const PB = s.line(P, B, { c: 'gold', w: 5 });
          const OA = s.line(O, A, { c: 'green', w: 5 });
          const OB = s.line(O, B, { c: 'green', w: 5 });
          s.group(PA, PB, OA, OB, s.dot(O, { r: 10, c: 'green' }), s.dot(P, { r: 10, c: 'gold' })).show(0.3);
          s.group(s.label('$A$', A, { size: 42, dir: 'ul', gap: 8 }), s.label('$B$', B, { size: 42, dir: 'ur', gap: 8 }), s.label('$P$', P, { size: 42, dir: 'dr', gap: 6 }), s.label('$O$', O, { size: 38, c: 'green', dir: 'right', gap: 16 })).show(0.3);
          s.at('big');
          h.to(60, 1.1);
          s.at('rad');
          const OP = s.line(O, P, { c: 'green', w: 5 });
          s.group(OA, OB).pulse(0.8, { by: 1.8, gap: 0.3 });
          OP.draw(0.6, { delay: 0.7 });
          s.at('aux');
          const dm = s.line(P, D, { c: 'ink', w: 4, dash: true });
          dm.draw(1);
          s.label('$D$', D, { size: 42, dir: 'up', gap: 8 }).show(0.4, { delay: 0.8 });
          s.at('iso');
          const t1 = s.poly(() => [P, O, A()], { c: 'pink', fill: 0.26, w: 0 });
          t1.show(0.5);
          const a = [s.angle(O, A, P, { r: 64, c: 'pink', w: 5, label: '$a$', lgap: 34, lab: { size: 38 } }), s.angle(O, P, A, { r: 84, c: 'pink', w: 5, label: '$a$', lgap: 34, lab: { size: 38 } })];
          s.at('iso', 0.9).group(a).draw(0.5, { gap: 0.4 });
          s.at('ext');
          const a2 = s.angle(D, O, A, { r: 62, c: 'pink', w: 6, label: '$2a$', lgap: 34, lab: { size: 42 } });
          a2.draw(0.6);
          s.group(a).pulse(0.8, { by: 1.6, delay: 0.6 });
          s.at('right');
          const t2 = s.poly(() => [P, O, B()], { c: 'blue', fill: 0.26, w: 0 });
          t2.show(0.5);
          const b = [s.angle(O, B, P, { r: 64, c: 'blue', w: 5, label: '$b$', lgap: 34, lab: { size: 38 } }), s.angle(O, P, B, { r: 84, c: 'blue', w: 5, label: '$b$', lgap: 34, lab: { size: 38 } })];
          s.group(b).draw(0.5, { gap: 0.3, delay: 0.3 });
          const b2 = s.angle(D, O, B, { r: 62, c: 'blue', w: 6, label: '$2b$', lgap: 34, lab: { size: 42 } });
          b2.draw(0.6, { delay: 1.4 });
          s.at('sum');
          s.tex('\\text{圆心角}=\\pink{2a}+\\blue{2b}', [970, 260], { size: 54 }).show();
          s.group(a2, b2).pulse(0.9, { by: 1.6 });
          s.at('sum', 1.3);
          s.tex('\\text{圆周角}=\\pink{a}+\\blue{b}', [970, 370], { size: 54 }).show();
          s.group(a[1], b[1]).pulse(0.9, { by: 1.6 });
        },
      },
      {
        title: '半圆里全是直角',
        say: '既然总是一半，[grow]就让 A、B 越分越开。圆心角张到 180 度，[line]AB 成了一条直径，[ninety]圆周角正好 90 度！[any]P 在半圆上怎么跑，都是直角。[use]反过来，圆周角是直角，它对着的弦就一定是直径。',
        draw(s) {
          const O = [400, 335];
          const at = on(O, 255);
          const t = s.num(80, { min: 50, max: 250, step: 2, label: '圆心角', fmt: (v) => `${Math.round(v)}°` });
          const p = s.num(290);
          const P = () => at(p.v);
          const A = () => at(90 + t.v / 2);
          const B = () => at(90 - t.v / 2);
          s.at(0);
          s.circle(O, 255, { c: 'violet', w: 4 }).show(0.3);
          const tri = s.poly(() => [P(), A(), B()], { c: 'gold', fill: 0.16, w: 5 });
          const rs = [s.line(O, A, { c: 'green', w: 5 }), s.line(O, B, { c: 'green', w: 5 })];
          const ao = arc(s, O, 46, () => 90 - t.v / 2, () => 90 + t.v / 2, { c: 'green', w: 6 });
          const an = s.angle(A, P, B, { r: 56, c: 'gold', w: 6 });
          s.group(tri, rs, ao, an, s.dot(O, { r: 10, c: 'green' }), s.dot(P, { r: 11, c: 'gold' })).show(0.3);
          s.group(s.label('$A$', () => at(90 + t.v / 2, 1.12), { size: 42 }), s.label('$B$', () => at(90 - t.v / 2, 1.12), { size: 42 }), s.label('$P$', () => at(p.v, 1.12), { size: 42, c: 'gold' })).show(0.3);
          const l1 = s.label(() => `圆心角 **${Math.round(t.v)}°**`, [960, 230], { size: 58, c: 'green' });
          const l2 = s.label(() => `圆周角 **${+(t.v / 2).toFixed(t.v % 2 && Math.abs(t.v - Math.round(t.v)) < 1e-6 ? 1 : 0)}°**`, [960, 330], { size: 58, c: 'gold' });
          s.at(0.5).group(l1, l2).show(0.4, { gap: 0.2 });
          s.at('grow', 0.2);
          t.to(180, 3);
          s.at('line', 0.3);
          const dia = s.line(A, B, { c: 'pink', w: 9 });
          dia.draw(0.7);
          s.at('ninety');
          const sq = s.right(A, P, B, { r: 34, c: 'ink' });
          l2.pulse(0.9, { by: 1.15 });
          an.hide(0.3);
          sq.show(0.4);
          s.at('any');
          p.to(215, 1.5);
          s.wait(1.6);
          p.to(325, 1.8);
          s.at('use', -0.2);
          p.to(235, 1.4);
          s.at('use', 0.6).group(sq).pulse(0.9, { by: 1.6 });
          s.at('use', 2.3).group(dia).signal(1, { c: 'ink' });
          s.at('use', 3.9);
          sq.hide(0.2);
          an.show(0.3);
          p.to(285, 0.8);
        },
        ask: { q: '门柱不动，圆心角还是 80 度。球要是跑到 AB 的另一侧，圆周角变成多少？', options: ['还是 40 度', '140 度', '80 度'], answer: 1, why: '换到另一侧，它对着的就不再是那段 80 度的弧，而是剩下的 280 度，一半是 140 度。' },
      },
      {
        title: '两边合起来 180 度',
        say: '看它对着哪段弧。[low]球在下面，对着上面这段 80 度的弧，是 40 度。[cross]跑到上面，对着的是下面那段大弧，[big]280 度的一半，140 度。[all]两段弧合起来是一整圈，360 度，一半就是 180。[quad]所以四个顶点都在圆上的四边形，对角和总是 180 度。',
        draw(s) {
          const O = [400, 335];
          const at = on(O, 250);
          const t = s.num(80, { min: 72, max: 220, step: 2, label: '上面那段弧', fmt: (v) => `${Math.round(v)}°` });
          const P = at(262);
          const Q = at(82);
          const A = () => at(90 + t.v / 2);
          const B = () => at(90 - t.v / 2);
          s.at(0);
          s.circle(O, 250, { c: 'dim', w: 4 }).show(0.3);
          const ab = s.line(A, B, { c: 'ink', w: 5 });
          s.group(ab, s.label('$A$', () => at(90 + t.v / 2, 1.13), { size: 42 }), s.label('$B$', () => at(90 - t.v / 2, 1.13), { size: 42 })).show(0.3);
          s.at('low');
          const up = arc(s, O, 250, () => 90 - t.v / 2, () => 90 + t.v / 2, { c: 'gold', w: 11 });
          const t1 = s.poly(() => [P, A(), B()], { c: 'gold', fill: 0.14, w: 5 });
          t1.draw(0.6);
          up.draw(0.7, { delay: 0.5 });
          const a1 = s.angle(A, P, B, { r: 60, c: 'gold', w: 6, label: () => `$${Math.round(t.v / 2)}^\\circ$`, lgap: 58, lab: { size: 40 } });
          a1.draw(0.5, { delay: 0.6 });
          s.icon('⚽', P, { size: 38 }).pop();
          const n1 = s.label(() => `弧 ${Math.round(t.v)}°，角 **${Math.round(t.v / 2)}°**`, [960, 190], { size: 50, c: 'gold' });
          n1.show(0.4, { delay: 1 });
          s.at('cross');
          const t2 = s.poly(() => [Q, A(), B()], { c: 'pink', fill: 0.2, w: 5 });
          s.group(t1, a1, up).dim(0.3);
          t2.draw(0.6);
          s.icon('⚽', Q, { size: 38 }).pop();
          const dn = arc(s, O, 250, () => 90 + t.v / 2, () => 450 - t.v / 2, { c: 'pink', w: 11 });
          dn.draw(1.1, { delay: 0.7 });
          s.at('big');
          const a2 = s.angle(A, Q, B, { r: 42, c: 'pink', w: 6 });
          a2.draw(0.5);
          const n2 = s.label(() => `弧 ${360 - Math.round(t.v)}°，角 **${180 - Math.round(t.v / 2)}°**`, [960, 280], { size: 50, c: 'pink' });
          n2.show();
          s.at('all').group(t1, a1, up).undim(0.4);
          s.group(up, dn).signal(1.1, { gap: 0.9, c: 'ink' });
          s.at('all', 1.6);
          const n3 = s.label(() => `**${Math.round(t.v / 2)}°** + **${180 - Math.round(t.v / 2)}°** = **180°**`, [960, 400], { size: 58 });
          n3.show();
          s.at('quad');
          ab.dim(0.3);
          t.to(150, 1.8);
          s.wait(2);
          t.to(80, 1.8);
          s.wait(1.9);
          t.to(110, 1);
        },
      },
      {
        title: '对折一张圆纸',
        say: '圆还有个本事：对折。[chord]在圆纸片上画一条弦，[fold]沿着垂直于它的直径一折，[meet]两边严丝合缝，A 正好落在 B 上。[half]所以垂直于弦的直径，一定平分这条弦。[tri]半径、半条弦、圆心到弦的距离，就围成直角三角形：[num]半径 5，半条弦 4，距离就是 3。',
        draw(s) {
          const U = 51;
          const O = [390, 325];
          const r = 5 * U;
          const d = s.num(3, { min: 1, max: 4.6, step: 0.1, label: '圆心到弦', fmt: (v) => v.toFixed(1) });
          const half = () => Math.sqrt(25 - d.v * d.v);
          const y = () => O[1] + d.v * U;
          const A = () => [O[0] - half() * U, y()];
          const B = () => [O[0] + half() * U, y()];
          const M = () => [O[0], y()];
          const f = s.num(0); // 左半边翻过去的角度
          const kx = () => Math.cos(f.v);
          const disc = (sgn, sq) => () => range(41).map((i) => {
            const g = -PI / 2 + (PI * i) / 40;
            return [O[0] + sgn * r * Math.cos(g) * sq(), O[1] + r * Math.sin(g)];
          });
          s.at(0);
          const R1 = s.poly(disc(1, () => 1), { c: 'violet', fill: 0.22, w: 4 });
          const L1 = s.poly(disc(-1, kx), { c: 'violet', fill: 0.3, w: 4 });
          s.group(R1, L1).show(0.4);
          s.at('chord');
          const mb = s.line(M, B, { c: 'pink', w: 8 });
          const am = s.line(() => [O[0] - half() * U * kx(), y()], M, { c: 'gold', w: 8 });
          am.draw(0.4);
          mb.draw(0.4, { delay: 0.35 });
          const la = s.label('$A$', () => [O[0] - (half() * U + 34) * kx(), y() + 22], { size: 44, c: 'gold' });
          la.show(0.4, { delay: 0.2 });
          s.label('$B$', () => [B()[0] + 32, y() + 22], { size: 44, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('fold', -0.2);
          const ax = s.line([O[0], O[1] - r - 26], [O[0], O[1] + r + 20], { c: 'ink', w: 4, dash: true });
          ax.draw(0.7);
          s.right(B, M, [O[0], O[1]], { r: 24 }).show(0.4, { delay: 0.5 });
          la.hide(0.3, { delay: 1.1 });
          f.to(PI, 2, { delay: 1 });
          s.at('meet', 0.6);
          s.dot(B, { r: 13, c: 'gold' }).pop(0.4).hide(0.3, { delay: 1.8 });
          s.at('half', -0.2);
          f.to(0, 1.4);
          la.show(0.3, { delay: 1.2 });
          s.at('half', 1.4).group(am, mb).pulse(0.9, { by: 1.8, gap: 0.3 });
          s.at('tri');
          s.dot(O, { r: 10, c: 'green' }).pop();
          s.label('$O$', O, { size: 42, c: 'green', dir: 'ul', gap: 8 }).show();
          const ob = s.line(O, B, { c: 'green', w: 7 });
          ob.draw(0.6);
          const om = s.line(O, M, { c: 'blue', w: 8 });
          s.poly(() => [O, M(), B()], { c: 'ink', fill: 0.12, w: 0 }).show(0.4, { delay: 0.5 });
          mb.pulse(0.8, { by: 1.6, delay: 1 });
          om.draw(0.6, { delay: 1.9 });
          s.at('num');
          s.label('半径 **5**', [960, 160], { size: 50, c: 'green' }).show();
          s.label(() => `半条弦 **${+half().toFixed(2)}**`, [960, 240], { size: 50, c: 'pink' }).show(0.4, { delay: 0.8 });
          s.label(() => `圆心到弦 **${+d.v.toFixed(1)}**`, [960, 320], { size: 50, c: 'blue' }).show(0.4, { delay: 1.8 });
          const e = s.tex(() => `\\green{5}^2${Math.abs(half() - Math.round(half())) < 0.004 ? '=' : '\\approx'}\\pink{${+half().toFixed(2)}}^2+\\blue{${+d.v.toFixed(1)}}^2`, [960, 430], { size: 54 });
          e.show(0.4, { delay: 2.4 });
        },
        ask: { q: '反过来想：一条直径平分了另一条弦，它俩一定垂直吗？', options: ['一定垂直', '不一定'], answer: 1, why: '要是那条弦自己也是直径，两条直径总在圆心互相平分，斜着交叉也行。除了这种情况，才一定垂直。' },
      },
      {
        title: '圈里，圈外',
        say: '回到球场。[three]三个人在同一个圆上，机会一样大。[in]想要更大的角？别绕着圆跑，往圈里带，[grow]角立刻变大；[out]退到圈外，角就变小。[on]只有踩着圆走，它才不变。[fin]场地上没人画过这个圆，可它一直都在。',
        draw(s) {
          const O = [430, 335];
          const at = on(O, 228);
          const [A, B] = [at(130), at(50)];
          const dir = 296;
          const k = s.num(1, { min: 0.3, max: 1.3, step: 0.01, label: '球离圆心', fmt: (v) => (Math.abs(v - 1) < 0.006 ? '在圆上' : v < 1 ? '圈里' : '圈外') });
          const p = s.num(dir);
          const P = () => at(p.v, k.v);
          s.at(0);
          goal(s, A, B).show(0.3);
          s.line([60, A[1]], [800, A[1]], { c: 'dim', w: 3 }).show(0.3);
          const ring = arc(s, O, 228, 130, 410, { c: 'violet', w: 5 });
          ring.show(0.3);
          const who = [[270, 'gold'], [208, 'pink'], [355, 'blue']].map(([d, c]) => s.poly([at(d), A, B], { c, fill: 0.12, w: 4 }));
          s.at('three', -0.2).group(who).draw(0.6, { gap: 0.3 });
          s.at('in', -0.3).group(who).hide(0.5);
          const w = s.poly(() => [P(), A, B], { c: 'gold', fill: 0.2, w: 5 });
          const an = s.angle(A, P, B, { r: 44, c: 'gold', w: 6 });
          const ball = s.icon('⚽', P, { size: 42 });
          s.at('in').group(w, an, ball).show(0.4);
          const v = () => deg(A, P(), B);
          const lab = s.label(() => `**${Math.round(v())}°**`, [990, 230], { size: 110, c: 'gold' });
          lab.show();
          const note = s.label(() => (Math.abs(k.v - 1) < 0.006 ? '在圆上' : k.v < 1 ? '圈里：更大' : '圈外：更小'), [990, 350], { size: 54, c: 'violet' });
          note.show();
          s.at('grow', -0.8);
          k.to(0.4, 1.6);
          s.at('out', -0.2);
          k.to(1.28, 1.8);
          s.at('on', -0.3);
          k.to(1, 0.9);
          s.at('on', 0.7);
          p.to(200, 1.5);
          s.at('fin', -0.1);
          p.to(340, 2);
          ring.signal(1.6, { c: 'ink', delay: 0.6 });
          s.wait(2.2);
          p.to(dir, 1.2);
        },
      },
    ],
  };
};
