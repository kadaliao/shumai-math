// 直线与圆的位置关系
// 核心画面：太阳跃出海面，两个交点靠拢、合成一个、消失，那一瞬圆心离海面正好一个半径
export default ({ PI, TAU, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  /** 只在条件成立时画的点 */
  const dots = (s, list, col) => s.custom((ctx, { c }) => {
    for (const q of list()) {
      ctx.fillStyle = c(col, 0.25);
      ctx.beginPath();
      ctx.arc(q[0], q[1], 24, 0, TAU);
      ctx.fill();
      ctx.fillStyle = c(col);
      ctx.beginPath();
      ctx.arc(q[0], q[1], 11, 0, TAU);
      ctx.fill();
    }
  });
  const SEA = 430;
  const SR = 150;
  /** 海面：从 SEA 往下盖一层蓝，加几道波纹 */
  const sea = (s) => s.custom((ctx, { t, c }) => {
    ctx.fillStyle = c('blue', 0.3);
    ctx.fillRect(0, SEA, 1280, 720 - SEA);
    ctx.lineWidth = 3;
    for (let j = 1; j < 7; j++) {
      ctx.strokeStyle = c('blue', 0.4);
      ctx.beginPath();
      for (let x = 0; x <= 1280; x += 10) {
        const y = SEA + 14 + j * j * 5 + 4 * Math.sin(x / (30 + j * 9) + t * (1.2 + j * 0.13) + j * 2);
        ctx[x ? 'lineTo' : 'moveTo'](x, y);
      }
      ctx.stroke();
    }
  });

  return {
    scenes: [
      {
        title: '太阳跳出海面',
        say: '太阳从海上升起来。[two]海平线穿过太阳，和它有两个交点。[close]越升越高，两个点就越靠越近，[one]合成了一个，[gone]然后一下子，一个也没了。[ask]刚好只碰着一个点的那一瞬，太阳中心离海面多高？',
        draw(s) {
          const h = s.num(-70);
          const O = () => [640, SEA - h.v];
          const rays = s.custom((ctx, { t, c }) => {
            const [x, y] = O();
            ctx.strokeStyle = c('gold', 0.5);
            ctx.lineWidth = 6;
            ctx.lineCap = 'round';
            for (let i = 0; i < 16; i++) {
              const g = (i / 16) * TAU + t * 0.12;
              const [p, q] = [SR + 24, SR + 52 + 8 * Math.sin(t * 2 + i)];
              ctx.beginPath();
              ctx.moveTo(x + p * Math.cos(g), y + p * Math.sin(g));
              ctx.lineTo(x + q * Math.cos(g), y + q * Math.sin(g));
              ctx.stroke();
            }
          });
          const sun = s.circle(O, SR, { c: 'gold', w: 5, fill: 0.55 });
          s.at(0).group(rays, sun, sea(s)).show(0.4);
          const hor = s.line([0, SEA], [1280, SEA], { c: 'blue', w: 5 });
          hor.show(0.3);
          h.to(10, 2);
          const pts = dots(s, () => {
            const q = SR * SR - h.v * h.v;
            if (q < 0) return [];
            const w = Math.sqrt(q);
            return w < 1.5 ? [[640, SEA]] : [[640 - w, SEA], [640 + w, SEA]];
          }, 'pink');
          s.at('two', 0.4);
          pts.show(0.3);
          s.at('close');
          h.to(128, 2.6);
          s.at('one', -0.3);
          h.to(SR, 0.6);
          s.at('gone', 0.4);
          h.to(215, 0.9);
          s.at('ask', 0.3);
          h.to(SR, 1.5);
          s.at('ask', 2.6);
          s.dot(O, { r: 10, c: 'ink' }).pop();
          const v = s.line(O, () => [640, SEA], { c: 'ink', w: 6, dash: true });
          v.draw(0.7, { delay: 0.3 });
          const q = s.label('?', () => [688, SEA - h.v / 2], { size: 70, c: 'ink' });
          q.pop(0.4, { delay: 0.8 });
          q.pulse(0.9, { by: 1.4, delay: 1.5 });
        },
        ask: { q: '太阳和海平线刚好只碰着一个点。这时太阳的中心离海面多高？', options: ['正好一个半径', '正好一个直径', '说不准，要看太阳多大'], answer: 0, why: '再低一点，海平线就切进太阳里；再高一点，就分开了。分界正好在一个半径。' },
      },
      {
        title: '比一比 d 和 r',
        say: '换成一条直线，慢慢落向圆。盯住两个量：[r]半径 r，[d]还有圆心到直线的距离 d。[more]d 比 r 大，够不着，叫相离。[eq]落到 d 等于 r，只碰一个点，叫相切，这条线叫切线。[less]d 比 r 小，直线穿过圆，两个交点，叫相交。',
        draw(s) {
          const U = 34;
          const O = [370, 380];
          const d = s.num(8.4, { min: 1.4, max: 8.4, step: 0.1, label: '距离 d', fmt: (v) => v.toFixed(1) });
          const y = () => O[1] - d.v * U;
          const near = () => Math.abs(d.v - 5) < 0.04;
          s.at(0);
          s.circle(O, 5 * U, { c: 'gold', w: 5, fill: 0.14 }).show(0.4);
          s.dot(O, { r: 10, c: 'ink' }).show(0.3);
          s.label('$O$', O, { size: 42, dir: 'dl', gap: 8 }).show(0.3);
          s.line(() => [60, y()], () => [700, y()], { c: 'blue', w: 6 }).draw(0.8);
          const base = 590;
          const bar = (x, v, c, name) => s.group(s.rect(x - 55, () => base - v() * 44, 110, () => v() * 44, { c, fill: 0.45, w: 3, glow: 0 }), s.label(() => `${name} = ${+v().toFixed(1)}`, [x, base + 28], { size: 42, c }));
          s.at('r');
          s.line(O, [O[0] + 5 * U * Math.cos(rad(-28)), O[1] - 5 * U * Math.sin(rad(-28))], { c: 'gold', w: 7 }).draw(0.6);
          s.label('$r$', [O[0] + 88, O[1] + 14], { size: 46, c: 'gold' }).show(0.4, { delay: 0.3 });
          bar(900, () => 5, 'gold', '$r$').show();
          s.at('d');
          s.line(O, () => [O[0], y()], { c: 'pink', w: 7 }).draw(0.6);
          s.right(O, () => [O[0], y()], () => [O[0] + 100, y()], { r: 20 }).show(0.4, { delay: 0.5 });
          s.label('$d$', () => [O[0] - 28, O[1] - (d.v * U) / 2 - 8], { size: 46, c: 'pink' }).show(0.4, { delay: 0.3 });
          bar(1090, () => d.v, 'pink', '$d$').show();
          s.line([820, base - 5 * 44], [1180, base - 5 * 44], { c: 'gold', w: 3, dash: true }).draw(0.5, { delay: 0.6 });
          const state = s.label(() => (near() ? '相切：1 个交点' : d.v > 5 ? '相离：没有交点' : '相交：2 个交点'), [990, 66], { size: 54, c: 'blue' });
          s.at('more', 0.4);
          state.show();
          s.at('more', -0.2);
          d.to(6.6, 1.6);
          dots(s, () => {
            if (near()) return [[O[0], y()]];
            if (d.v > 5) return [];
            const w = Math.sqrt(25 - d.v * d.v) * U;
            return [[O[0] - w, y()], [O[0] + w, y()]];
          }, 'green').show(0.2);
          s.at('eq', -0.3);
          d.to(5, 1.3);
          s.at('eq', 1.4);
          state.pulse(0.9, { by: 1.15 });
          s.at('less', -0.2);
          d.to(2.4, 1.8);
          s.wait(3);
          d.to(5, 1.4);
        },
      },
      {
        title: '切线为什么垂直',
        say: '碰着的那一点叫切点 T，[ot]连上半径 OT。[q]在切线上另找一点 Q，它一定在圆外，[long]所以 OQ 比半径长。[slide]Q 往哪边挪都一样，[short]整条线上，T 离圆心最近。[perp]而从一点到直线，最近的路是垂直的那条。所以切线垂直于这条半径。',
        draw(s) {
          const U = 40;
          const O = [420, 290];
          const T = [O[0], O[1] + 5 * U];
          const q = s.num(8, { min: -7, max: 13, step: 0.1, label: 'Q 的位置', fmt: (v) => (Math.abs(v) < 0.05 ? '就在 T' : `离 T ${Math.abs(v).toFixed(1)}`) });
          const Q = () => [T[0] + q.v * U, T[1]];
          const len = () => Math.hypot(5, q.v);
          s.at(0);
          s.circle(O, 5 * U, { c: 'gold', w: 5, fill: 0.12 }).show(0.4);
          s.line([60, T[1]], [1230, T[1]], { c: 'blue', w: 6 }).draw(0.8);
          s.dot(O, { r: 10, c: 'ink' }).show(0.3);
          s.label('$O$', O, { size: 44, dir: 'up', gap: 10 }).show(0.3);
          s.at(1.2);
          s.dot(T, { r: 12, c: 'green' }).pop();
          s.label('$T$', T, { size: 44, c: 'green', dir: 'down', gap: 14 }).show();
          s.at('ot');
          const ot = s.line(O, T, { c: 'gold', w: 8 });
          ot.draw(0.6);
          s.label('$r=5$', [O[0], O[1] + 2.6 * U], { size: 40, c: 'gold', dir: 'left', gap: 14 }).show(0.4, { delay: 0.3 });
          s.at('q');
          s.dot(Q, { r: 12, c: 'pink' }).pop();
          s.label(() => (Math.abs(q.v) < 1.2 ? '' : '$Q$'), () => [Q()[0], T[1] + 38], { size: 44, c: 'pink' }).show();
          const oq = s.line(O, Q, { c: 'pink', w: 7 });
          s.at('long', -0.4);
          oq.draw(0.7);
          const l = s.label(() => `$OQ$ = **${(+len().toFixed(1)).toString()}**`, [970, 160], { size: 58, c: 'pink' });
          l.show(0.4, { delay: 0.3 });
          s.at('slide');
          q.to(11, 1);
          s.wait(1.1);
          q.to(-6, 1.7);
          s.at('short', -0.1);
          q.to(0.0, 1.5);
          s.at('short', 1.5);
          l.pulse(0.9, { by: 1.2 });
          s.at('perp', 1.4);
          const sq = s.right(O, T, [T[0] + 100, T[1]], { r: 34, c: 'ink' });
          sq.draw(0.5);
          sq.pulse(0.9, { by: 1.8, delay: 0.6 });
          s.at('perp', 3.6);
          q.to(9, 2.4);
        },
      },
      {
        title: '两个条件缺一不可',
        say: '反过来，怎么认出一条切线？[both]要过半径的外端，还要和半径垂直。[bad]只过外端、不垂直，就会斜着切进去，冒出第二个交点。[back]转到垂直，第二个点才和 T 合到一起。[bad2]只垂直、不过外端呢？[cut]不是切进圆里，[miss]就是根本够不着。',
        draw(s) {
          const O = [380, 340];
          const r = 215;
          const w = 28; // 半径的方向
          const th = s.num(90, { min: 50, max: 130, step: 1, label: '和半径的夹角', fmt: (v) => `${Math.round(v)}°` });
          const k = s.num(1);
          const dir = (g) => [Math.cos(rad(g)), -Math.sin(rad(g))];
          const at = (g, m) => [O[0] + m * r * dir(g)[0], O[1] + m * r * dir(g)[1]];
          const T = at(w, 1);
          const u = () => dir(w + th.v);
          const F = () => at(w, k.v);
          const end = (m) => () => [F()[0] + m * u()[0], F()[1] + m * u()[1]];
          s.at(0);
          s.circle(O, r, { c: 'gold', w: 5, fill: 0.12 }).show(0.4);
          s.dot(O, { r: 10, c: 'ink' }).show(0.3);
          s.label('$O$', O, { size: 44, dir: 'dl', gap: 8 }).show(0.3);
          const ot = s.line(O, T, { c: 'gold', w: 8 });
          ot.draw(0.7);
          const ext = s.line(O, at(w, 1.5), { c: 'gold', w: 3, dash: true });
          s.at('both');
          s.label('$T$', at(w, 1), { size: 44, c: 'green', dir: 'right', gap: 24 }).show();
          const ln = s.line(end(-330), end(330), { c: 'blue', w: 7 });
          ln.draw(0.8, { delay: 0.5 });
          const sq = s.right(O, F, end(-100), { r: 32, c: 'ink' });
          sq.draw(0.4, { delay: 1.4 });
          const hit = () => {
            const [m, c0] = [u(), [F()[0] - O[0], F()[1] - O[1]]];
            const b = m[0] * c0[0] + m[1] * c0[1];
            const D = b * b - (c0[0] ** 2 + c0[1] ** 2 - r * r);
            if (D < -30) return [];
            const e = Math.sqrt(Math.max(0, D));
            return e < 3 ? [F()] : [-b - e, -b + e].map((v) => [F()[0] + v * m[0], F()[1] + v * m[1]]);
          };
          dots(s, hit, 'green').show(0.3);
          const cnt = s.label(() => ['没有交点', '1 个交点', '2 个交点'][hit().length], [990, 250], { size: 64, c: 'green' });
          const an = s.label(() => `夹角 **${Math.round(th.v)}°**`, [990, 150], { size: 54, c: 'blue' });
          const arc = s.angle(O, F, end(-100), { r: 46, c: 'ink', w: 5 });
          s.at('bad', -0.2).group(cnt, an).show();
          sq.hide(0.2);
          arc.show(0.3);
          th.to(62, 1.6);
          s.at('back', -0.1);
          th.to(90, 1.6);
          s.at('back', 1.7);
          arc.hide(0.2);
          sq.show(0.3);
          cnt.pulse(0.8, { by: 1.15 });
          s.at('bad2');
          ext.draw(0.5);
          s.at('cut', -0.5);
          k.to(0.55, 1);
          s.at('miss', -0.2);
          k.to(1.35, 1.2);
          s.wait(2);
          k.to(1, 0.9);
          s.wait(1);
          sq.hide(0.2);
          arc.show(0.3);
          ext.hide(0.3);
          th.to(75, 1);
        },
        ask: { q: '圆外有一点 P，从它能向圆引两条切线。这两条切线，从 P 到切点的长度一样吗？', options: ['总是一样长', '要看 P 在哪儿'], answer: 0, why: '想象沿着 P 和圆心的连线对折。圆的两半重合，两条切线也跟着重合。' },
      },
      {
        title: '一对一样长的切线',
        say: '从圆外一点 P 引两条切线，像个甜筒。[fold]沿着 PO 对折，[eq]两条切线严丝合缝，一样长。[why]两个直角三角形，斜边共用，半径相等，所以全等。[len]半径 5，PO 是 13，切线长就是 12。[move]P 挪到哪儿，两条总是同长同短。',
        draw(s) {
          const U = 34;
          const O = [330, 325];
          const d = s.num(13, { min: 7, max: 16.5, step: 0.1, label: 'PO', fmt: (v) => v.toFixed(1) });
          const w = s.num(0);
          const at = (p, q) => {
            const [c0, s0] = [Math.cos(rad(w.v)), Math.sin(rad(w.v))];
            return [O[0] + U * (p * c0 - q * s0), O[1] - U * (p * s0 + q * c0)];
          };
          const P = () => at(d.v, 0);
          const L = () => Math.sqrt(d.v * d.v - 25);
          const ft = (sgn) => at(25 / d.v, (sgn * 5 * L()) / d.v);
          const A = () => ft(1);
          const B = () => ft(-1);
          s.at(0);
          s.circle(O, 5 * U, { c: 'gold', w: 5, fill: 0.16 }).show(0.4);
          const pa = s.line(P, A, { c: 'pink', w: 7 });
          const pb = s.line(P, B, { c: 'blue', w: 7 });
          s.at(0.4).group(pa, pb).draw(0.9, { gap: 0.2 });
          s.dot(P, { r: 11, c: 'ink' }).pop(0.4);
          s.group(s.label('$P$', () => at(d.v + 1, 0), { size: 44 }), s.label('$A$', () => at((25 / d.v) * 1.22, (6.1 * L()) / d.v), { size: 44, c: 'pink' }), s.label('$B$', () => at((25 / d.v) * 1.22, (-6.1 * L()) / d.v), { size: 44, c: 'blue' }), s.label('$O$', () => at(-0.9, 0), { size: 44 })).show(0.4, { gap: 0.1 });
          s.at('fold', -0.3);
          const ax = s.line(O, P, { c: 'ink', w: 4, dash: true });
          ax.draw(0.6);
          const f = s.num(0);
          const fly = s.poly(() => [P(), at(25 / d.v, (5 * L() * Math.cos(f.v)) / d.v), O], { c: 'pink', fill: 0.3, w: 5 });
          s.at('fold', 0.5);
          fly.show(0.2);
          f.to(PI, 1.7, { delay: 0.2 });
          s.at('eq', 0.6);
          pb.pulse(0.9, { by: 2 });
          s.at('why', -0.3);
          fly.hide(0.4);
          const t1 = s.poly(() => [P(), A(), O], { c: 'pink', fill: 0.18, w: 0 });
          const t2 = s.poly(() => [P(), B(), O], { c: 'blue', fill: 0.18, w: 0 });
          s.group(t1, t2).show(0.4);
          const rs = [s.line(O, A, { c: 'gold', w: 6 }), s.line(O, B, { c: 'gold', w: 6 })];
          s.group(rs).draw(0.5);
          const sq = [s.right(O, A, P, { r: 24 }), s.right(O, B, P, { r: 24 })];
          s.group(sq).draw(0.4, { delay: 0.5 });
          s.at('why', 1.5);
          ax.pulse(0.8, { by: 2 });
          s.group(rs).pulse(0.8, { by: 1.8, delay: 0.9 });
          s.at('len');
          s.label(() => `$PO$ = ${+d.v.toFixed(1)}`, [1080, 110], { size: 48 }).show();
          s.label(() => `$PA$ = **${+L().toFixed(1)}**`, [1080, 190], { size: 52, c: 'pink' }).show(0.4, { delay: 1.4 });
          s.label(() => `$PB$ = **${+L().toFixed(1)}**`, [1080, 270], { size: 52, c: 'blue' }).show(0.4, { delay: 1.7 });
          s.at('move', -0.2);
          d.to(9, 1.6);
          w.to(-18, 1.6);
          s.wait(1.8);
          d.to(15, 1.8);
          w.to(8, 1.8);
          s.wait(2);
          w.to(0, 1);
        },
      },
      {
        title: '三角形里最大的圆',
        say: '三角形里塞一个最大的圆，三条边都碰着，叫内切圆。[pair]每个顶点，都伸出两条一样长的切线。[x]从 A 出发的叫 x，[b]AB 长 9，B 这边就是 9 减 x；[c]AC 长 13，C 那边就是 13 减 x。[sum]合起来是底边 14，[ans]一解，x 等于 4。',
        draw(s) {
          const U = 52;
          const [bx, by] = [150, 565];
          const pt = ([x, y]) => [bx + x * U, by - y * U];
          const a = [27 / 7, Math.sqrt(81 - (27 / 7) ** 2)];
          const [A, B, C] = [a, [0, 0], [14, 0]].map(pt);
          const I = pt([5, Math.sqrt(10)]);
          const D = pt([5, 0]);
          const mix = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
          const E = mix(C, A, 9 / 13);
          const F = mix(B, A, 5 / 9);
          s.at(0);
          s.poly([A, B, C], { c: 'dim', w: 5, fill: 0.05 }).draw(0.9);
          s.group(s.label('$A$', A, { size: 44, dir: 'up', gap: 8 }), s.label('$B$', B, { size: 44, dir: 'left', gap: 12 }), s.label('$C$', C, { size: 44, dir: 'right', gap: 12 })).show(0.4, { delay: 0.5 });
          const g = s.num(0.2);
          const cir = s.circle(() => [I[0], by - (by - I[1]) * g.v], () => Math.sqrt(10) * U * g.v, { c: 'gold', w: 5, fill: 0.16 });
          s.at(0.9);
          cir.show(0.2);
          g.to(1, 1.3);
          s.at('pair', -0.9).group([D, E, F].map((p) => s.dot(p, { r: 10, c: 'gold' }))).pop(0.4, { gap: 0.15 });
          s.at('pair');
          const seg = (p, q, r, c) => [s.line(p, q, { c, w: 10 }), s.line(p, r, { c, w: 10 })];
          const sa = seg(A, F, E, 'pink');
          const sb = seg(B, F, D, 'green');
          const sc = seg(C, D, E, 'blue');
          [sa, sb, sc].forEach((g0, i) => s.group(g0).draw(0.6, { delay: 0.5 + i * 0.8 }));
          const lab = (p, q, side, t, c) => {
            const m = mix(p, q, 0.5);
            const n = [q[1] - p[1], p[0] - q[0]];
            const l = Math.hypot(...n);
            return s.label(t, [m[0] + (side * n[0] * 52) / l, m[1] + (side * n[1] * 36) / l], { size: 44, c });
          };
          s.at('x');
          const xs = [lab(A, F, -1, '$x$', 'pink'), lab(A, E, 1, '$x$', 'pink')];
          s.group(xs).pop(0.4, { gap: 0.3 });
          s.at('b', 1.2);
          const ys = [s.label('$9-x$', [(B[0] + F[0]) / 2 - 78, (B[1] + F[1]) / 2 - 20], { size: 44, c: 'green' }), lab(B, D, -1, '$9-x$', 'green')];
          s.group(ys).pop(0.4, { gap: 0.4 });
          s.at('c', 1.2);
          const zs = [s.label('$13-x$', [(C[0] + E[0]) / 2 + 84, (C[1] + E[1]) / 2 - 22], { size: 44, c: 'blue' }), lab(C, D, 1, '$13-x$', 'blue')];
          s.group(zs).pop(0.4, { gap: 0.4 });
          s.at('sum');
          s.group(sb[1], sc[0]).pulse(0.9, { by: 1.8, gap: 0.4 });
          s.tex('(\\green{9-x})+(\\blue{13-x})=14', [960, 110], { size: 50 }).show(0.4, { delay: 0.4 });
          s.at('ans', 0.4);
          s.tex('\\pink{x=4}', [960, 200], { size: 64 }).pop();
          s.at('ans', 1.3);
          xs.forEach((l) => l.set('4', 0.3));
          ys.forEach((l) => l.set('5', 0.3));
          zs.forEach((l) => l.set('9', 0.3));
          s.wait(0.5).group(sa, sb, sc).pulse(0.9, { by: 1.6, gap: 0.12 });
        },
      },
      {
        title: '从太阳到车轮',
        say: '再看那轮太阳。刚碰着海面的一瞬，[r]圆心离海面正好一个半径。[wheel]把海面换成马路，太阳换成车轮，[roll]滚到哪儿都和路面相切，圆心总是一样高，车才走得稳。[fin]直线和圆什么关系，比一比 d 和 r 就知道。',
        draw(s) {
          const x = s.num(640);
          const h = s.num(120);
          const O = () => [x.v, SEA - h.v];
          const sun = s.circle(O, SR, { c: 'gold', w: 6, fill: 0.4 });
          const sp = s.custom((ctx, { c }) => {
            const [cx, cy] = O();
            ctx.strokeStyle = c('gold', 0.8);
            ctx.lineWidth = 5;
            for (let i = 0; i < 8; i++) {
              const g = (i / 8) * TAU + PI / 8 + (x.v - 640) / SR;
              ctx.beginPath();
              ctx.moveTo(cx, cy);
              ctx.lineTo(cx + SR * Math.cos(g), cy + SR * Math.sin(g));
              ctx.stroke();
            }
          });
          const sw = sea(s);
          s.at(0).group(sun, sw).show(0.4);
          const road = s.line([0, SEA], [1280, SEA], { c: 'blue', w: 6 });
          road.show(0.3);
          h.to(SR, 1.8);
          s.at('r', -0.8);
          dots(s, () => [[x.v, SEA]], 'pink').show(0.3);
          s.at('r');
          s.dot(O, { r: 11, c: 'ink' }).pop(0.3);
          s.line(O, () => [x.v, SEA], { c: 'pink', w: 8 }).draw(0.7);
          s.right(O, () => [x.v, SEA], () => [x.v + 100, SEA], { r: 28, c: 'ink' }).draw(0.4, { delay: 0.7 });
          const lb = s.label('$d=r$', () => [x.v + 24, SEA - SR / 2 - 8], { size: 48, c: 'pink', dir: 'right', gap: 4, bg: true });
          lb.show(0.4, { delay: 0.8 });
          s.at('wheel');
          sw.hide(0.8);
          road.color('dim', 0.8);
          sp.show(0.6, { delay: 0.8 });
          lb.hide(0.4, { delay: 1.1 });
          s.at('roll', -0.5);
          const tr = s.line([190, SEA - SR], [1090, SEA - SR], { c: 'green', w: 4, dash: true });
          x.to(190, 1.4);
          s.wait(1.5);
          tr.draw(3.6, { ease: 'lin' });
          x.to(1090, 3.6, { ease: 'lin' });
          s.at('fin', 0.6);
          x.to(640, 2.6);
          s.tex('\\pink{d}=\\gold{r}\\ \\Leftrightarrow\\ \\text{相切}', [640, 540], { size: 60 }).show(0.5, { delay: 1 });
        },
      },
    ],
  };
};
