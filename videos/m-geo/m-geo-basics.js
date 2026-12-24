// 几何图形初步
// 核心画面：两块三角板直角对齐叠在一起，转动一块，重叠的角在变，两边露出来的角始终一样大
export default ({ PI, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const at = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] + r * Math.sin(rad(d))];
  return {
    scenes: [
      {
        title: '草坪上的小路',
        say: '公园里有条[road]修好的路，先直走，再拐一个直角弯。可是草坪上，[cut]偏偏被踩出一条斜斜的小路。[go]两个人同时出发：走弯道的要 70 步，[fifty]抄近路的 50 步就到了。[line]两点之间，线段最短。这句大白话，就是几何的一条基本事实。',
        draw(s) {
          const u = 13;
          const A = [330, 554];
          const K = [330 + 40 * u, 554];
          const B = [K[0], 554 - 30 * u];
          const lawn = s.rect(200, 90, 619, 433, { c: 'green', w: 0, fill: 0.13 });
          const road = s.path([A, K, B], { c: '#3c4266', w: 62, glow: 0 });
          const edge = s.path([A, K, B], { c: 'dim', w: 2.5, dash: true });
          const worn = s.line(A, B, { c: '#6b5a2c', w: 26, glow: 0 });
          const best = s.line(A, B, { c: 'gold', w: 8 });
          const dots = [s.dot(A, { c: 'ink', r: 11 }), s.dot(B, { c: 'ink', r: 11 })];
          s.at(0).group(lawn).show(0.4);
          s.at(0.2).group(dots).pop(0.4, { gap: 0.3 });
          s.at('road').group(road, edge).draw(1.4);
          s.at('cut');
          worn.draw(1.4);
          const n1 = s.num(0);
          const n2 = s.num(0);
          const p1 = s.person(() => (n1.v < 40 ? [A[0] + n1.v * u, A[1]] : [K[0] + clamp((n1.v - 55) / 12) * 30, K[1] - (n1.v - 40) * u]), { h: 104, c: 'blue', walk: () => n1.v * u });
          const p2 = s.person(() => [A[0] + n2.v * u * 0.8 - clamp((n2.v - 44) / 6) * 14, A[1] - n2.v * u * 0.6], { h: 104, c: 'gold', walk: () => n2.v * u });
          s.at('go', -0.4).group(p1, p2).show(0.3);
          const T = Math.max(3.6, s.span('go', 'fifty') + 0.9);
          s.at('go', 0.1);
          n1.to(70, T, { ease: 'lin' });
          n2.to(50, (T * 5) / 7, { ease: 'lin' });
          s.wait(0.5);
          s.label(() => `**${Math.round(n1.v)}** 步`, () => { const q = p1.pos(); return [q[0] + 44, q[1] - 62]; }, { c: 'blue', size: 42, dir: 'right' }).show(0.3);
          s.label(() => `**${Math.round(n2.v)}** 步`, () => { const q = p2.pos(); return [q[0] - 34, q[1] - 76]; }, { c: 'gold', size: 42, dir: 'left' }).show(0.3);
          s.at('line');
          best.draw(1);
          best.signal(1.2, { c: 'ink', delay: 1.1 });
          s.label('两点之间，线段最短', [240, 150], { size: 44, dir: 'right', gap: 0 }).write(1);
          best.signal(1.2, { c: 'ink', delay: 3.2 });
        },
      },
      {
        title: '一折就是一半',
        say: '一条纸带，[strip]不用尺子，怎么找正中间？[fold]两头对齐，一折，[mid]折痕就是中点。一个纸角，[ang]没有量角器，怎么平分？[fold2]一样：两条边对齐，折过去，再打开。[bis]折痕把角分成一样大的两半，它叫角平分线。[same]中点和角平分线，是一对双胞胎。',
        draw(s) {
          const sp = s.space({ at: [640, 330], scale: 100, yaw: 0, pitch: 1.12, dist: 60 });
          // 纸带：右半边绕折痕翻起来
          const f1 = s.num(0);
          const X = -3.75;
          const half = 2;
          const strip = sp.poly([[X - half, -0.42, 0], [X, -0.42, 0], [X, 0.42, 0], [X - half, 0.42, 0]], { c: 'gold', fill: 0.3, w: 0 });
          const flap = sp.poly(() => [[0, -0.42], [half, -0.42], [half, 0.42], [0, 0.42]].map(([a, y]) => [X + a * Math.cos(f1.v), y, a * Math.sin(f1.v)]), { c: 'gold', fill: 0.3, w: 0 });
          const rimL = sp.path([[X, 0.42, 0], [X - half, 0.42, 0], [X - half, -0.42, 0], [X, -0.42, 0]], { c: 'gold', w: 3.5 });
          const rimR = sp.path(() => [[0, 0.42], [half, 0.42], [half, -0.42], [0, -0.42]].map(([a, y]) => [X + a * Math.cos(f1.v), y, a * Math.sin(f1.v)]), { c: 'gold', w: 3.5 });
          const crease = sp.line([X, -0.42, 0], [X, 0.42, 0], { c: 'pink', w: 7 });
          s.at('strip', -0.6).group(strip, flap, rimL, rimR).draw(0.8);
          s.at('fold');
          f1.to(PI, 1.1);
          s.at('mid');
          f1.to(0, 0.9);
          crease.show(0.3, { delay: 0.5 });
          const b1 = sp.brace([X - half, -0.42, 0], [X, -0.42, 0], { c: 'gold', side: -1, h: 18, off: 12 });
          const b2 = sp.brace([X, -0.42, 0], [X + half, -0.42, 0], { c: 'gold', side: -1, h: 18, off: 12 });
          s.wait(0.9).group(b1, b2).draw(0.5);
          s.label('中点', () => sp.P([X, 0.42, 0]).slice(0, 2), { c: 'pink', size: 40, dir: 'up' }).show(0.4);
          // 纸角：上半边绕角平分线翻过去
          const f2 = s.num(0);
          const O = [0.7, -2.1];
          const R = 4.7;
          const [d0, dm, d1] = [12, 45, 78];
          const flip = ([x, y]) => {
            const [a, b] = [Math.cos(rad(dm)), Math.sin(rad(dm))];
            const [p, q] = [(x - O[0]) * a + (y - O[1]) * b, -(x - O[0]) * b + (y - O[1]) * a];
            const c = q * Math.cos(f2.v);
            return [O[0] + p * a - c * b, O[1] + p * b + c * a, q * Math.sin(f2.v)];
          };
          const fan = (a, b) => [O, ...range(25).map((i) => at(O, R, lerp(a, b, i / 24)))];
          const low = sp.poly(fan(d0, dm).map((q) => [...q, 0]), { c: 'blue', fill: 0.26, w: 0 });
          const e0 = sp.line([...O, 0], [...at(O, R, d0), 0], { c: 'ink', w: 7 });
          const up = sp.poly(() => fan(dm, d1).map(flip), { c: 'blue', fill: 0.26, w: 0 });
          const a0 = sp.path(fan(d0, dm).slice(1).map((q) => [...q, 0]), { c: 'blue', w: 3 });
          const a1 = sp.path(() => fan(dm, d1).slice(1).map(flip), { c: 'blue', w: 3 });
          const e1 = sp.line(() => flip(O), () => flip(at(O, R, d1)), { c: 'ink', w: 7 });
          s.at('ang', -0.2).group(low, up, a0, a1).draw(0.8);
          s.group(e0, e1).draw(0.8);
          s.at('fold2', 0.4);
          f2.to(PI, 1.5);
          s.wait(1.5).group(e0, e1).pulse(0.7, { by: 1.8 });
          s.at('bis', -0.7);
          f2.to(0, 1);
          sp.pitch.to(PI / 2, 1.2);
          s.at('bis', 0.2);
          sp.line([...O, 0], [...at(O, R + 0.55, dm), 0], { c: 'pink', w: 7 }).draw(0.8);
          const arcs = [[d0, dm, 78], [dm, d1, 92]].map(([a, b, r]) => sp.angle([...at(O, 1, a), 0], [...O, 0], [...at(O, 1, b), 0], { c: 'blue', r, w: 5 }));
          s.wait(0.6).group(arcs).draw(0.5);
          s.label('角平分线', () => sp.P([...at(O, R + 0.55, dm), 0]).slice(0, 2), { c: 'pink', size: 40, dir: 'ur', gap: 4 }).show(0.4);
          s.at('same');
          s.tex('AM=MB=\\tfrac12AB', [265, 520], { size: 42, c: 'gold' }).show(0.4);
          s.group([['A', X - half], ['M', X], ['B', X + half]].map(([n, x]) => s.label(`$${n}$`, () => { const q = sp.P([x, -0.42, 0]); return [q[0], q[1] + 58]; }, { size: 38, c: n === 'M' ? 'pink' : 'ink' }))).show(0.3);
          s.group(crease, b1, b2).pulse(0.9, { by: 1.8 });
          s.wait(0.9).group(arcs).pulse(0.9, { by: 1.8 });
        },
      },
      {
        title: '一度有多小',
        say: '角的大小用度来量。[deg]一圈平均分成 360 份，[one]一份就是 1 度。它有多小？[far]两条边伸到 57 米外，才张开大约 1 米。[zoom]飞到那一头去看：1 度，[min]还能再分成 60 分；[sec]1 分，还能再分成 60 秒。',
        draw(s) {
          const c = [640, 325];
          const ring = s.custom((ctx, { p, c: col }) => {
            for (let i = 0; i < 360 * p; i++) {
              const t = rad(i - 0.5);
              const r = i % 30 === 0 ? 226 : i % 10 === 0 ? 240 : 252;
              ctx.strokeStyle = col('blue', i % 10 ? 0.6 : 1);
              ctx.lineWidth = i % 10 ? 1.4 : 3;
              ctx.beginPath();
              ctx.moveTo(c[0] + r * Math.cos(t), c[1] - r * Math.sin(t));
              ctx.lineTo(c[0] + 275 * Math.cos(t), c[1] - 275 * Math.sin(t));
              ctx.stroke();
            }
          });
          const rim = s.circle(c, 275, { c: 'blue', w: 3 });
          const big = s.tex('360^\\circ', c, { size: 92 });
          s.at(0.1).group(rim).draw(0.7);
          big.show(0.4, { delay: 0.3 });
          s.at('deg', 0.2);
          ring.draw(1.3);
          const L = 1010;
          const O = [96, 325];
          const len = s.num(275);
          const ox = s.num(640);
          s.at('one', -0.2);
          big.hide(0.3);
          const one = s.poly(() => [[ox.v, 325], [ox.v + len.v * Math.cos(rad(0.5)), 325 - len.v * Math.sin(rad(0.5))], [ox.v + len.v * Math.cos(rad(0.5)), 325 + len.v * Math.sin(rad(0.5))]], { c: 'gold', fill: 0.75, w: 2.5 });
          one.show(0.4);
          const t1 = s.tex('1^\\circ', [815, 270], { size: 60, c: 'gold' });
          t1.pop();
          s.at('far', -0.1).group(ring, rim).hide(0.6);
          ox.to(O[0], 1);
          t1.to([300, 270], 1);
          len.to(L, 1.8, { delay: 0.3 });
          const w57 = s.label('57 米', [600, 325], { size: 44, dir: 'down', gap: 26 });
          const w1 = s.label('1 米', [1120, 325], { size: 44, dir: 'right', gap: 14, c: 'pink' });
          const gapBar = s.line([1108, 325 - L * Math.sin(rad(0.5))], [1108, 325 + L * Math.sin(rad(0.5))], { c: 'pink', w: 6 });
          s.wait(1.2).group(w57).show();
          s.wait(0.9).group(gapBar, w1).show();
          // 飞到远端：两条边之间画出 60 份，再对着其中一份飞进去
          const z = s.num(0);
          const K = () => Math.exp(z.v);
          const F = [O[0] + L, 325 - L * Math.sin(rad(1 / 120))];
          const px = (r, deg) => {
            const k = K();
            const m = clamp(z.v / 3.2);
            const C = [lerp(F[0], 640, m), 325];
            return [C[0] + (O[0] + r * Math.cos(rad(deg)) - F[0]) * k, C[1] + (325 - r * Math.sin(rad(deg)) - F[1]) * k];
          };
          const back = () => Math.max(0, L - 700 / K());
          const strands = s.custom((ctx, { c: col }) => {
            const line = (deg, style, w) => {
              const [a, b] = [px(back(), deg), px(L, deg)];
              if (Math.max(a[1], b[1]) < -20 || Math.min(a[1], b[1]) > 660) return;
              ctx.strokeStyle = style;
              ctx.lineWidth = w;
              ctx.beginPath();
              ctx.moveTo(...a);
              ctx.lineTo(...b);
              ctx.stroke();
            };
            const k = K();
            const fine = clamp((z.v - 1.6) / 1.4);
            const far = clamp((z.v - 5.2) / 1.2);
            for (let i = 0; i <= 60; i++) line((i - 30) / 60, col('blue', (i % 60 ? fine * 0.75 : 1)), i % 60 ? 2 : 5);
            for (let i = 1; i < 60; i++) line(i / 3600, col('green', far), 2);
            const lim = Math.min(0.5, (320 / (L * k)) * (180 / PI));
            ctx.strokeStyle = col('pink');
            ctx.lineWidth = 5;
            ctx.beginPath();
            range(21).forEach((i) => ctx[i ? 'lineTo' : 'moveTo'](...px(L, lerp(-lim, lim, i / 20) + (lim < 0.5 ? 1 / 120 : 0))));
            ctx.stroke();
          });
          const slice = s.poly(() => [px(back(), 0), px(L, 0), px(L, 1 / 60), px(back(), 1 / 60)], { c: 'gold', w: 0, fill: 0.5 });
          s.at('zoom', -0.1).group(one, t1, w57, w1, gapBar).hide(0.4);
          strands.show(0.3);
          z.to(3.2, 1.9);
          s.at('min');
          s.tex('\\blue{1^\\circ}=\\gold{60\'}', [960, 210], { size: 78 }).show(0.4);
          slice.show(0.4);
          slice.pulse(0.6);
          s.at('sec', -0.3);
          z.to(7.15, 1.7);
          slice.fill(0.2, 1);
          s.at('sec', 0.6);
          s.tex('\\gold{1\'}=\\green{60\'\'}', [960, 390], { size: 78 }).show(0.4);
        },
      },
      {
        title: '满 60 才进 1',
        say: '所以角度相加，[a]满 60 才进 1。39 分加 31 分，[sum]一共 70 分；[carry]拿出 60 分，换成 1 度，[left]还剩 10 分。',
        draw(s) {
          const eq = [s.tex("48^\\circ\\blue{39'}+67^\\circ\\green{31'}", [900, 170], { size: 60 }), s.tex("=115^\\circ\\gold{70'}", [900, 300], { size: 66 }), s.tex("=\\pink{116^\\circ}\\gold{10'}", [900, 430], { size: 76 })];
          s.at(0.1);
          eq[0].write(1);
          const cell = s.swarm(70, { r: 17, c: 'blue', shape: 'square', layout: (i) => (i < 39 ? [120 + (i % 10) * 44, 100 + Math.floor(i / 10) * 44] : [120 + ((i - 39) % 10) * 44, 330 + Math.floor((i - 39) / 10) * 44]) });
          s.at('a', -0.4);
          cell.paintOnly((i) => i >= 39, 'green', 0);
          cell.pour(1.4);
          s.at('sum', -0.2);
          cell.arrange((i) => [120 + (i % 10) * 44, 150 + Math.floor(i / 10) * 44], 0.8, { gap: 0.006 });
          eq[1].show(0.4, { delay: 0.5 });
          s.at('carry');
          const box = s.rect(94, 124, 448, 272, { c: 'pink', w: 5 });
          box.draw(0.7);
          s.wait(0.8);
          box.hide(0.3, { delay: 0.3 });
          cell.arrange(() => [318, 262], 0.6, { only: (i) => i < 60 });
          cell.fadeOnly((i) => i < 60, 0, 0.25, { delay: 0.45 });
          const deg = s.tex('1^\\circ', [318, 262], { size: 130, c: 'pink' });
          s.wait(0.55);
          deg.pop(0.5);
          s.at('left', -0.2);
          cell.paintOnly((i) => i >= 60, 'gold', 0.3);
          cell.arrange((i) => [120 + (i % 10) * 44, 430], 0.4, { only: (i) => i >= 60 });
          eq[2].pop(0.5);
          deg.pulse(0.8, { by: 1.2, delay: 0.5 });
        },
      },
      {
        title: '叠起来的三角板',
        say: '再玩一个叠角的游戏。两块三角板，直角的顶点对齐，[over]叠在一起。[mid]中间重叠了一个角，[out]左右两边，又各露出一个角。要是转动上面那块，[ask]让重叠的角变大，露出来的两个角会怎样？',
        draw(s) {
          const g = s.plane({ x: [-6.2, 6.2], y: [-0.7, 6], box: [100, 40, 1080, 580], axes: false });
          const O = [0, 0];
          const al = s.num(38);
          const R = 5.7;
          const base = s.num(0);
          const plate = (from, c) => g.poly(() => [O, at(O, R, from()), at(O, R, from() + 90)], { c, w: 5, fill: 0.16 });
          const from2 = () => 90 - al.v * base.v;
          const A = [plate(() => 0, 'dim')];
          const B = [plate(from2, 'violet')];
          s.at(0.2).group(A).draw(0.9);
          s.wait(1.1).group(B).draw(0.8);
          const r1 = g.right([1, 0], O, [0, 1], { r: 30, w: 4 });
          const r2 = g.right(() => at(O, 1, from2()), O, () => at(O, 1, from2() + 90), { r: 30, w: 4, c: 'violet' });
          s.wait(0.8).group(r1, r2).draw(0.4);
          s.at('over');
          base.to(1, 1.1);
          s.at('mid', -0.1).group(r1, r2).hide(0.3);
          const mid = g.angle(() => at(O, 1, 90 - al.v), O, [0, 1], { c: 'blue', r: 150, fill: 0.6 });
          mid.draw(0.5);
          mid.pulse(0.8, { by: 1.8, delay: 0.5 });
          s.at('out');
          const L = [g.angle([1, 0], O, () => at(O, 1, 90 - al.v), { c: 'gold', r: 150, fill: 0.6 }), g.angle([0, 1], O, () => at(O, 1, 180 - al.v), { c: 'gold', r: 150, fill: 0.6 })];
          s.group(L).draw(0.5, { gap: 0.4 });
          s.at('ask');
          const way = g.path(range(13).map((i) => at(O, 5.75, lerp(49, 28, i / 12))), { c: 'violet', w: 7, head: 26 });
          way.draw(0.8);
          way.signal(0.9, { c: 'ink', delay: 1 });
          s.group(L.map((x, i) => g.label('?', at(O, 3.05, i ? 116 : 26), { size: 64, c: 'gold' }))).pop(0.4, { gap: 0.2 });
        },
        ask: { q: '重叠的角变大时，左右两边露出来的角会怎样？', options: ['一个变大，一个变小', '一起变小，而且始终一样大', '一起变小，但不一定一样大'], answer: 1, why: '每一边都是“一个直角，减去同一块重叠”。减去的一样多，剩下的也就一样多。' },
      },
      {
        title: '同一个角的余角',
        say: '转给你看。[big]重叠变大，两边一起变小；[small]重叠变小，两边一起变大，永远一样。[why]因为右边那块的直角，等于重叠加上右边；[why2]左边那块的直角，等于同一块重叠加上左边。[name]加起来是 90 度的两个角，叫互为余角。所以，同一个角的余角相等。[sup]要是加起来 180 度，就叫补角，道理一模一样。',
        draw(s) {
          const g = s.plane({ x: [-5.9, 5.9], y: [-0.5, 5.9], box: [20, 60, 800, 540], axes: false });
          const O = [0, 0];
          const al = s.num(38, { min: 20, max: 72, step: 1, label: '重叠的角', fmt: (v) => `${Math.round(v)}°` });
          const n = () => Math.round(al.v);
          const R = 5.7;
          const plate = (from, c) => g.poly(() => [O, at(O, R, from()), at(O, R, from() + 90)], { c, w: 5, fill: 0.16 });
          const from2 = () => 90 - al.v;
          const A = plate(() => 0, 'dim');
          const B = plate(from2, 'violet');
          const mk = (a, b, c, lab) => g.angle(() => at(O, 1, a()), O, () => at(O, 1, b()), { c, r: 130, fill: 0.6, label: lab, lgap: 52, lab: { size: 40 } });
          const mid = mk(() => 90 - al.v, () => 90, 'blue', () => `$${n()}^\\circ$`);
          const ri = mk(() => 0, () => 90 - al.v, 'gold', () => `$${90 - n()}^\\circ$`);
          const le = mk(() => 90, () => 180 - al.v, 'gold', () => `$${90 - n()}^\\circ$`);
          s.at(0).group(A, B, mid, ri, le).show(0.4);
          s.at('big', -0.2);
          al.to(70, 1.5);
          s.at('small');
          al.to(22, 1.8);
          s.wait(1.9);
          al.to(38, 1.2);
          s.at('why');
          B.dim(0.25);
          s.group(A).pulse(0.8, { by: 1.6 });
          const e1 = s.tex(() => `\\blue{${n()}^\\circ}+\\gold{${90 - n()}^\\circ}=90^\\circ`, [1030, 190], { size: 50 });
          e1.show(0.4);
          s.group(mid, ri).pulse(0.8, { by: 1.8, delay: 0.3 });
          s.at('why2');
          B.undim();
          A.dim(0.25);
          B.pulse(0.8, { by: 1.6 });
          const e2 = s.tex(() => `\\blue{${n()}^\\circ}+\\gold{${90 - n()}^\\circ}=90^\\circ`, [1030, 290], { size: 50 });
          e2.show(0.4);
          s.group(mid, le).pulse(0.8, { by: 1.8, delay: 0.3 });
          s.at('name');
          A.undim();
          s.label('互为余角', [1030, 390], { size: 46, c: 'gold' }).show(0.4);
          s.group(le, ri).pulse(0.8, { by: 1.8, delay: 1.6 });
          s.at('sup');
          s.group(A, B, mid, ri, le).hide(0.4);
          const flat = mk(() => 0, () => al.v, 'blue', () => `$${n()}^\\circ$`);
          const rest = mk(() => al.v, () => 180, 'pink', () => `$${180 - n()}^\\circ$`);
          s.wait(0.3).group(flat, rest).show(0.4);
          s.group(g.line([-5, 0], [5, 0], { c: 'ink', w: 6 }), g.line(O, () => at(O, 5, al.v), { c: 'ink', w: 6 })).draw(0.7);
          s.tex(() => `\\blue{${n()}^\\circ}+\\pink{${180 - n()}^\\circ}=180^\\circ`, [1030, 490], { size: 48 }).show(0.4);
          s.label('互为补角', [1030, 565], { size: 40, c: 'pink' }).show(0.4, { delay: 0.3 });
        },
      },
      {
        title: '拆到底',
        say: '回头看草坪上的近路：[seg]三条线段，[ang]三个角，两个尖角正好互余。[all]再复杂的图形，拆到底，也只剩下线段和角。',
        draw(s) {
          const u = 13;
          const A = [380, 520];
          const K = [380 + 40 * u, 520];
          const B = [K[0], 520 - 30 * u];
          const lines = [s.line(A, K, { c: 'blue', w: 7, label: '40', dir: 'down', lab: { size: 44 } }), s.line(K, B, { c: 'blue', w: 7, label: '30', dir: 'right', lab: { size: 44 } }), s.line(A, B, { c: 'gold', w: 8, label: '50', dir: 'ul', lab: { size: 48 } })];
          s.at(0.1).group(lines).draw(0.7, { gap: 0.25 });
          s.at('seg').group(lines).pulse(0.6, { by: 1.9, gap: 0.25 });
          s.at('ang');
          const r = s.right(A, K, B, { r: 34, w: 5 });
          const a1 = s.angle(K, A, B, { c: 'green', r: 88, fill: 0.4, label: "$36^\\circ52'$", lgap: 78, lab: { size: 38 } });
          const a2 = s.angle(A, B, K, { c: 'green', r: 74, fill: 0.4, label: "$53^\\circ8'$", lgap: 58, lab: { size: 38 } });
          s.group(a1, a2, r).draw(0.5, { gap: 0.3 });
          s.wait(1.5).group(a1, a2).pulse(0.8, { by: 1.9 });
          s.at('all', 0.6);
          [[0, 44], [54, 0], [-36, -40]].forEach((v, i) => { lines[i].move(v, 0.9); lines[i].label.move(v, 0.9); });
          s.wait(0.9);
          s.group(lines).signal(1.2, { c: 'ink', gap: 0.5 });
          s.wait(1.2).group(a1, a2, r).pulse(0.8, { by: 1.8, gap: 0.2 });
        },
      },
    ],
  };
};
