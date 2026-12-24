// 轴对称、平移与旋转
// 核心画面：红纸对折剪半边，打开是一整个；平移时盯住一个点数格子，走了 5 格，中间却只空 3 格；三角形绕一个点转 90 度
export default ({ PI, range }) => {
  /** 爱心右半边的轮廓：从上面的凹处走到下面的尖，最宽的地方正好 4 格 */
  const heart = (k) => range(61).map((i) => { const t = (i / 60) * PI; return [k * 16 * Math.sin(t) ** 3, -k * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; });
  const trace = (ctx, pts, close = true) => { ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1])); if (close) ctx.closePath(); };
  /** 方格纸：左下角 (x,y)，cols 列 rows 行，每格 u */
  const sheet = (s, x, y, cols, rows, u) => s.custom((ctx, { c }) => {
    ctx.strokeStyle = c('faint', 0.7);
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const i of range(cols + 1)) { ctx.moveTo(x + i * u, y); ctx.lineTo(x + i * u, y - rows * u); }
    for (const j of range(rows + 1)) { ctx.moveTo(x, y - j * u); ctx.lineTo(x + cols * u, y - j * u); }
    ctx.stroke();
  });
  const turn = (p, o, d) => { const t = (d * PI) / 180; const [x, y] = [p[0] - o[0], p[1] - o[1]]; return [o[0] + x * Math.cos(t) - y * Math.sin(t), o[1] + x * Math.sin(t) + y * Math.cos(t)]; };

  return {
    scenes: [
      {
        title: '对折，剪一半',
        say: '拿一张红纸，[fold]对折。[cut]从折痕这边下剪刀，弯弯地剪过去，剪下来这么半个东西。[off]多余的纸拿走。[q]先别打开！猜一猜，打开以后是什么？',
        draw(s) {
          const f = s.num(0);
          const k = s.num(0);
          const gone = s.num(0);
          const [X, Y] = [640, 330];
          const H = heart(13).map(([x, y]) => [X - x, Y + y - 20]);
          const paper = s.custom((ctx, { c }) => {
            const w = 260;
            const [t, b] = [70, 600];
            const box = (a, d, col, al) => { ctx.fillStyle = c(col, al); ctx.strokeStyle = c('red', al > 0 ? 1 - gone.v : 0); ctx.lineWidth = 5; trace(ctx, [[a, t], [d, t], [d, b], [a, b]]); ctx.fill(); ctx.stroke(); };
            const a = 0.5 * (1 - gone.v);
            box(X - w - gone.v * 260, X - gone.v * 260, 'red', a);
            if (f.v < 1) {
              // 右半边翻过来，盖到左半边上
              const e = Math.cos(f.v * PI);
              const lift = 26 * Math.sin(f.v * PI);
              ctx.fillStyle = c('red', f.v > 0.5 ? 0.7 : 0.5);
              ctx.strokeStyle = c('red');
              trace(ctx, [[X, t], [X + w * e, t - lift], [X + w * e, b + lift], [X, b]]);
              ctx.fill();
              ctx.stroke();
            }
            if (gone.v > 0) { ctx.fillStyle = c('red', 0.62); ctx.strokeStyle = c('red'); trace(ctx, H); ctx.fill(); ctx.stroke(); }
            if (k.v > 0 && gone.v < 1) {
              ctx.strokeStyle = c('ink', 1 - gone.v);
              ctx.lineWidth = 6;
              ctx.setLineDash([16, 12]);
              trace(ctx, H.slice(0, Math.max(2, Math.round(k.v * 60) + 1)), false);
              ctx.stroke();
              ctx.setLineDash([]);
            }
          });
          s.at(0).group(paper).show(0.4);
          s.at('fold', -0.2);
          f.to(1, 1.4);
          const crease = s.line([X, 60], [X, 610], { c: 'gold', w: 5, dash: true });
          s.at('cut', -0.1).group(crease).draw(0.5);
          s.label('折痕', [X + 24, 110], { size: 46, c: 'gold', dir: 'right', gap: 0 }).show();
          const sc = s.icon('✂️', () => H[Math.round(k.v * 60)], { size: 84 });
          s.at('cut', 0.2).group(sc).show(0.3);
          k.to(1, 3.2, { ease: 'lin', delay: 0.3 });
          s.at('off', -0.1).group(sc).hide(0.2);
          gone.to(1, 0.9);
          s.at('q').group(s.label('?', [960, 330], { size: 220, c: 'gold' })).pop();
        },
        ask: { q: '打开以后是什么？', options: ['两个分开的半边爱心', '一个完整的爱心'], answer: 1, why: '折痕那一边没有剪断，两层纸在那里连着。' },
      },
      {
        title: '翻过去，正好盖住',
        say: '[open]打开，一个完整的爱心！[fold]再合上：翻过去，两边正好盖住，一点儿不多，一点儿不少。这就叫轴对称。[axis]中间的折痕，叫对称轴。[pts]两边的点，是一对一对的：[four]左边这个，离对称轴 4 格，右边这个，也是 4 格；[two]左边 2 格，右边也是 2 格。',
        draw(s) {
          const f = s.num(180, { min: 0, max: 180, step: 2, label: '翻过去', fmt: (v) => `${Math.round(v)}°` });
          const [X, Y, u] = [640, 330, 52];
          const h = heart(13).map(([x, y]) => [x, y - 20]);
          const grid = sheet(s, X - 6 * u, 330 - 20 - 4 * 13 + 6 * u, 12, 11, u);
          const L = s.custom((ctx, { c }) => { ctx.fillStyle = c('red', 0.5); ctx.strokeStyle = c('red'); ctx.lineWidth = 6; trace(ctx, h.map(([x, y]) => [X - x, Y + y])); ctx.fill(); ctx.stroke(); });
          const R = s.custom((ctx, { c }) => {
            const e = Math.cos((f.v * PI) / 180);
            const lift = 0.09 * Math.sin((f.v * PI) / 180);
            ctx.fillStyle = c(f.v > 90 ? 'orange' : 'red', 0.5);
            ctx.strokeStyle = c(f.v > 90 ? 'orange' : 'red');
            ctx.lineWidth = 6;
            trace(ctx, h.map(([x, y]) => [X + x * e, Y + y * (1 + (lift * x) / 208)]));
            ctx.fill();
            ctx.stroke();
          });
          s.at(0).group(L, R).show(0.3);
          s.at('open', -0.1);
          f.to(0, 1.3);
          s.at('fold', 0.4);
          f.to(180, 1.8);
          f.to(0, 1.6, { delay: 3.4 });
          const ax = s.line([X, 50], [X, 610], { c: 'gold', w: 6, dash: true });
          s.at('axis', -0.2).group(ax).draw(0.8);
          s.label('对称轴', [X + 22, 78], { size: 46, c: 'gold', dir: 'right', gap: 0 }).show();
          s.at('pts', -0.1).group(grid).show(0.5);
          const pair = (n, t, col, m) => {
            const y = Y - 20 - 13 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
            const e = () => Math.cos((f.v * PI) / 180); // 右边的点跟着纸一起翻
            const o = { size: n > 3 ? 42 : 36, c: col, dir: 'down', gap: 8 };
            const d = [s.dot([X - n * u, y], { c: col, r: 14 }), s.dot(() => [X + n * u * e(), y], { c: col, r: 14 })];
            const w = [s.line([X, y], [X - n * u, y], { c: col, w: 7 }), s.line([X, y], () => [X + n * u * e(), y], { c: col, w: 7 })];
            const l = [s.label(`${n} 格`, [X - (n * u) / 2, y], o), s.label(() => (e() > 0.7 ? `${n} 格` : ''), [X + (n * u) / 2, y], o)];
            s.at(m, 0.1).group(d[0], w[0], l[0]).show(0.4);
            s.at(m, n > 3 ? 2.2 : 1.1).group(d[1], w[1], l[1]).show(0.4);
          };
          pair(4, PI / 2, 'ink', 'four');
          pair(2, PI - Math.asin(Math.cbrt(0.5)), 'green', 'two');
        },
      },
      {
        title: '翘出来的角',
        say: '长方形有几条对称轴？[lr]左右对折，盖住了；[ud]上下对折，也盖住了。[di]那斜着对折呢？[bad]两边明明一样大，可翻过去一看，一个角翘在外面！[rule]所以只看一条：对折以后，能不能完全盖住。[sq]正方形有 4 条对称轴，圆呢，有无数条！',
        draw(s) {
          const [cx, cy, w, h] = [400, 275, 260, 165];
          const box = [[cx - w, cy + h], [cx + w, cy + h], [cx + w, cy - h], [cx - w, cy - h]];
          const f = range(3).map(() => s.num(0));
          const kinds = [
            { a: [cx, cy - h], b: [cx, cy + h], stay: [[cx, cy - h], box[2], box[1], [cx, cy + h]], move: [[cx, cy - h], box[3], box[0], [cx, cy + h]] },
            { a: [cx - w, cy], b: [cx + w, cy], stay: [[cx - w, cy], box[0], box[1], [cx + w, cy]], move: [[cx - w, cy], box[3], box[2], [cx + w, cy]] },
            { a: box[0], b: box[2], stay: [box[0], box[1], box[2]], move: [box[0], box[3], box[2]] },
          ];
          const flip = (p, a, b, e) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const [ux, uy] = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; const t = (p[0] - a[0]) * ux + (p[1] - a[1]) * uy; const F = [a[0] + t * ux, a[1] + t * uy]; return [F[0] + (p[0] - F[0]) * e, F[1] + (p[1] - F[1]) * e]; };
          const on = s.num(0);
          const shape = s.custom((ctx, { c }) => {
            const q = kinds[Math.round(on.v)];
            const v = f[Math.round(on.v)].v;
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.setLineDash([10, 10]);
            ctx.strokeStyle = c('faint');
            trace(ctx, box);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.fillStyle = c('blue', 0.4);
            ctx.strokeStyle = c('blue');
            trace(ctx, q.stay);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = c(v > 0.5 ? 'pink' : 'blue', 0.4);
            ctx.strokeStyle = c(v > 0.5 ? 'pink' : 'blue');
            trace(ctx, q.move.map((p) => flip(p, q.a, q.b, Math.cos(v * PI))));
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 6;
            ctx.setLineDash([16, 12]);
            trace(ctx, [q.a, q.b], false);
            ctx.stroke();
            ctx.setLineDash([]);
          });
          s.at(0).group(shape).show(0.4);
          const note = [['左右对折 ✓', 'green', 200], ['上下对折 ✓', 'green', 310], ['斜着对折 ✗', 'red', 420]].map(([t, c, y]) => s.label(t, [800, y], { size: 58, c, dir: 'right', gap: 0 }));
          s.at('lr', -0.2);
          f[0].to(1, 1.2);
          s.at('lr', 1.1).group(note[0]).show(0.3);
          s.at('lr', 1.7);
          f[0].to(0, 0.5);
          s.at('ud', -0.1);
          on.to(1, 0.01);
          f[1].to(1, 1.2);
          s.at('ud', 1.2).group(note[1]).show(0.3);
          s.at('di', -0.4);
          f[1].to(0, 0.4);
          s.at('di', 0.2);
          on.to(2, 0.01);
          s.at('bad', 0.9);
          f[2].to(1, 1.6);
          s.at('bad', 2.9).group(note[2]).show(0.3);
          const tip = flip(box[3], box[0], box[2], -1);
          const ring = s.circle([tip[0] - 10, tip[1] - 18], 52, { c: 'red', w: 6 });
          s.at('bad', 3.1).group(ring).draw(0.5);
          ring.pulse(0.8, { by: 1.6, delay: 0.5 });
          s.at('rule', 1).group(note).pulse(0.7, { by: 1.12, gap: 0.3 });
          s.at('sq', -0.3).group(shape, ring, note).hide(0.3);
          const [Q, C, r] = [[360, 320], [900, 320], 170];
          const sq = s.rect(Q[0] - r, Q[1] - r, 2 * r, 2 * r, { c: 'blue', w: 6, fill: 0.3 });
          const ci = s.circle(C, r, { c: 'pink', w: 6, fill: 0.3 });
          s.at('sq', 0).group(sq, ci).show(0.3);
          const rays = (o, n, len) => range(n).map((i) => { const t = (i * PI) / n; const m = len(t); return s.line([o[0] - m * Math.cos(t), o[1] - m * Math.sin(t)], [o[0] + m * Math.cos(t), o[1] + m * Math.sin(t)], { c: 'gold', w: 4, dash: true }); });
          s.at('sq', 0.3).group(rays(Q, 4, (t) => (r / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)))) * 1.13)).draw(0.4, { gap: 0.25 });
          s.label('4 条', [Q[0], 580], { size: 60, c: 'blue' }).pop(0.4, { delay: 1 });
          s.at('sq', 2).group(rays(C, 18, () => r * 1.13)).draw(0.3, { gap: 0.07 });
          s.label('无数条', [C[0], 580], { size: 60, c: 'pink' }).pop(0.4, { delay: 1 });
        },
      },
      {
        title: '挪了几格',
        say: '再看第二种动法。[lift]电梯上上下下，[win]推拉窗左右滑动，只挪地方，不转身，这叫平移。[tri]方格纸上有个三角形，[go]往右一挪，到了这里。[q]数一数，它向右平移了几格？',
        draw(s) {
          const up = s.num(0);
          const wn = s.num(0);
          const shaft = s.rect(260, 60, 190, 540, { c: 'dim', w: 5, fill: 0.05 });
          const cab = s.rect(268, () => 420 - 340 * up.v, 174, 172, { c: 'gold', w: 6, fill: 0.3 });
          const door = s.line(() => [355, 424 - 340 * up.v], () => [355, 588 - 340 * up.v], { c: 'gold', w: 4 });
          const frame = s.rect(660, 130, 420, 330, { c: 'dim', w: 8, fill: 0.05 });
          const pane = s.rect(() => 670 + 200 * wn.v, 140, 200, 310, { c: 'blue', w: 6, fill: 0.3 });
          const fixed = s.rect(870, 140, 200, 310, { c: 'dim', w: 4, fill: 0.12 });
          s.at(0).group(shaft, cab, door, frame, fixed, pane).show(0.4);
          s.at('lift', -0.8);
          up.to(1, 1.4);
          up.to(0, 1.2, { delay: 1.6 });
          s.at('win', -0.2);
          wn.to(1, 1);
          wn.to(0, 1, { delay: 1.2 });
          s.at('tri', -0.3).group(shaft, cab, door, frame, fixed, pane).hide(0.3);
          const [X, Y, u] = [145, 550, 110];
          const g = sheet(s, X, Y, 9, 4, u);
          const n = s.num(0);
          const T = (d) => [[1, 1], [3, 1], [1, 3]].map(([a, b]) => [X + (a + d) * u, Y - b * u]);
          const A = s.poly(T(0), { c: 'blue', w: 7, fill: 0.3 });
          const B = s.poly(() => T(n.v), { c: 'gold', w: 7, fill: 0.35 });
          s.at('tri', -0.2).group(g, A).show(0.3);
          s.at('go', -0.1).group(B).show(0.1);
          n.to(5, 1.7);
          s.at('q', 0.3).group(A, B).pulse(0.8, { by: 1.3, gap: 0.4 });
        },
        ask: { q: '三角形向右平移了几格？', options: ['3 格', '5 格', '7 格'], answer: 1, why: '中间空了几格，说的是两个三角形隔得多远。要知道它自己走了多远，得盯住它身上的一个点。' },
      },
      {
        title: '盯住一个点',
        say: '盯住这个尖角，看它怎么走：[n]一格，两格，三格，四格，五格，走了 5 格！[b]换这个角，也是 5 格；[a]再换一个，还是 5 格。[gap]中间空着的，只有 3 格，好多人就上了它的当。[any]换个走法，走 4 格，中间只空 2 格。[rule]所以数平移，只盯一个点。',
        draw(s) {
          const [X, Y, u] = [145, 520, 110];
          const n = s.num(0, { min: 0, max: 6, step: 1, label: '向右平移', fmt: (v) => `${Math.round(v)} 格` });
          const N = () => Math.round(n.v);
          const P = [[1, 1], [3, 1], [1, 3]];
          const at = (i, d) => [X + (P[i][0] + d) * u, Y - P[i][1] * u];
          const g = sheet(s, X, Y, 9, 4, u);
          const A = s.poly(range(3).map((i) => at(i, 0)), { c: 'blue', w: 7, fill: 0.3 });
          const gap = s.rect(X + 3 * u, () => Y - 3 * u, () => Math.max(0.01, (n.v - 2) * u), 2 * u, { c: 'red', w: 0, fill: 0.22 });
          const gl = s.label(() => `空 ${Math.max(0, N() - 2)} 格`, () => [X + 3 * u + (Math.max(0, n.v - 2) * u) / 2, Y - 2.2 * u], { size: 44, c: 'red' });
          const B = s.poly(() => range(3).map((i) => at(i, n.v)), { c: 'gold', w: 7, fill: 0.35 });
          const COL = ['pink', 'orange', 'green'];
          const way = (i) => s.custom((ctx, { c }) => {
            ctx.strokeStyle = c(COL[i]);
            ctx.lineWidth = 7;
            ctx.beginPath();
            for (const k of range(Math.ceil(n.v - 0.001))) {
              const e = Math.min(1, n.v - k);
              const [x, y] = at(i, k);
              ctx.moveTo(x, y);
              for (const j of range(13)) { const t = (j / 12) * e; ctx.lineTo(x + t * u, y - 34 * Math.sin(PI * t)); }
            }
            ctx.stroke();
          });
          const W = range(3).map(way);
          const D = range(3).map((i) => [s.dot(at(i, 0), { c: COL[i], r: 13 }), s.dot(() => at(i, n.v), { c: COL[i], r: 13 })]);
          s.at(0).group(g, A, B).show(0.4);
          s.at(0.6).group(D[2]).pop();
          D[2][0].pulse(0.7, { by: 1.8, delay: 0.2 });
          s.group(W[2]).show(0.1);
          s.at('n', -0.1);
          for (const k of range(5)) n.to(k + 1, 0.42, { delay: k * 0.62 });
          const big = s.label(() => `平移 ${N()} 格`, [640, 590], { size: 62, c: 'gold' });
          s.at('n', 0.1).group(big).show(0.3);
          s.at('b', -0.1).group(D[1], W[1]).show(0.4);
          D[1][1].pulse(0.7, { by: 1.8, delay: 0.3 });
          s.at('a', -0.1).group(D[0], W[0]).show(0.4);
          D[0][1].pulse(0.7, { by: 1.8, delay: 0.3 });
          s.at('gap', -0.1).group(gap, gl).show(0.4);
          gl.pulse(0.8, { by: 1.3, delay: 0.5 });
          s.at('any', 0.5);
          n.to(4, 1.2);
          s.at('rule', 0.2).group(W[0], W[1], D[0], D[1]).dim(0.2);
          n.to(5, 1.2);
        },
      },
      {
        title: '绕着一个点转',
        say: '第三种动法：风车呼呼地转，叫旋转。[o]中间这个点一动不动，叫旋转中心。[tri]换个三角形来转，[cw]跟钟表指针走的方向一样，是顺时针；[deg]转了四分之一圈，就是 90 度。[leg]原来横着的边，变成竖着的了，长短一点儿没变。',
        draw(s) {
          const w = s.num(0);
          const O = [500, 320];
          const u = 88;
          const mill = s.custom((ctx, { c }) => {
            for (const i of range(4)) {
              const pts = [[0, 0], [0, -230], [130, -130]].map(([x, y]) => turn([O[0] + x, O[1] + y], O, w.v + i * 90));
              const col = ['red', 'gold', 'green', 'blue'][i];
              ctx.fillStyle = c(col, 0.45);
              ctx.strokeStyle = c(col);
              ctx.lineWidth = 5;
              ctx.lineJoin = 'round';
              trace(ctx, pts);
              ctx.fill();
              ctx.stroke();
            }
          });
          s.at(0).group(mill).show(0.4);
          w.to(560, 6.2, { ease: 'lin' });
          const c0 = s.dot(O, { c: 'ink', r: 15 });
          s.at('o', -0.1).group(c0).pop();
          c0.pulse(0.8, { by: 1.8, delay: 0.4 });
          s.at('tri', -0.2).group(mill).hide(0.3);
          const d = s.num(0, { min: 0, max: 360, step: 5, label: '顺时针转', fmt: (v) => `${Math.round(v)}°` });
          const g = s.custom((ctx, { c }) => {
            ctx.strokeStyle = c('faint', 0.7);
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (const i of range(-5, 6)) { ctx.moveTo(O[0] + i * u, O[1] - 3.4 * u); ctx.lineTo(O[0] + i * u, O[1] + 3.4 * u); }
            for (const j of range(-3, 4)) { ctx.moveTo(O[0] - 5 * u, O[1] + j * u); ctx.lineTo(O[0] + 5 * u, O[1] + j * u); }
            ctx.stroke();
          });
          const Q = [O, [O[0] + 3 * u, O[1]], [O[0] + 3 * u, O[1] - 2 * u]];
          const old = s.poly(Q, { c: 'blue', w: 6, fill: 0.2, dash: true });
          const T = s.poly(() => Q.map((p) => turn(p, O, d.v)), { c: 'gold', w: 7, fill: 0.35 });
          const arc = s.custom((ctx, { c }) => {
            if (d.v < 4) return;
            const t = (d.v * PI) / 180;
            const r = 1.5 * u;
            ctx.strokeStyle = c('pink');
            ctx.fillStyle = c('pink');
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.arc(O[0], O[1], r, 0, Math.max(0, t - 0.12));
            ctx.stroke();
            const p = [O[0] + r * Math.cos(t), O[1] + r * Math.sin(t)];
            trace(ctx, [p, [p[0] + 30 * Math.cos(t - PI / 2 + 0.45), p[1] + 30 * Math.sin(t - PI / 2 + 0.45)], [p[0] + 30 * Math.cos(t - PI / 2 - 0.45), p[1] + 30 * Math.sin(t - PI / 2 - 0.45)]]);
            ctx.fill();
          });
          s.at('tri', 0).group(g, old, T).show(0.3);
          s.group(c0).show(0.1);
          const top = s.dot(O, { c: 'ink', r: 15 });
          s.at('cw', -0.1).group(arc, top).show(0.2);
          d.to(90, 2.6);
          s.label('顺时针', [1000, 200], { size: 58, c: 'pink', dir: 'right', gap: 0 }).show(0.4, { delay: 0.6 });
          s.at('deg', 0.2).group(s.label(() => `$${Math.round(d.v)}^\\circ$`, [1000, 310], { size: 88, c: 'pink', dir: 'right', gap: 0 })).show();
          const legs = [s.line(Q[0], Q[1], { c: 'green', w: 12 }), s.line(() => turn(Q[0], O, d.v), () => turn(Q[1], O, d.v), { c: 'green', w: 12 })];
          s.at('leg', -0.1).group(legs[0]).draw(0.6);
          s.at('leg', 1.2).group(legs[1]).draw(0.6);
          s.at('leg', 2.4).group(s.label('3 格', [O[0] + 1.5 * u, O[1] - 34], { size: 42, c: 'green' }), s.label('3 格', () => turn([O[0] + 1.5 * u, O[1] + 58], O, d.v), { size: 42, c: 'green' })).show();
        },
      },
      {
        title: '三种动法',
        say: '同一个三角形，也是顺时针转 90 度，[other]换个中心，[go]跑到的地方就不一样了。所以说旋转，得讲清三件事：绕哪个点，朝哪边转，转了多少。[fin]翻折、平移、旋转，[pos]图形的位置变了，[same]形状和大小，一点儿也没变。',
        draw(s) {
          const u = 78;
          const at = (o) => ([a, b]) => [o[0] + a * u, o[1] - b * u];
          const O1 = at([230, 330]);
          const O2 = at([800, 330]);
          const T = [[0, 0], [3, 0], [3, 2]];
          const d1 = s.num(0);
          const d2 = s.num(0);
          const mk = (F, piv, d) => [
            s.poly(T.map(F), { c: 'blue', w: 5, fill: 0.18, dash: true }),
            s.poly(() => T.map((p) => turn(F(p), F(piv), d.v)), { c: 'gold', w: 7, fill: 0.35 }),
            s.dot(F(piv), { c: 'pink', r: 16 }),
          ];
          const L = mk(O1, [0, 0], d1);
          const R = mk(O2, [3, 0], d2);
          s.at(0).group(L).show(0.3);
          s.at(1);
          d1.to(90, 1.8);
          s.at('other', -0.1).group(R).show(0.3);
          s.group(R[2]).pulse(0.8, { by: 1.8 });
          s.at('go', -0.1);
          d2.to(90, 1.6);
          s.at('go', 2.2).group(s.label('绕这个点', O1([0, 0]), { size: 40, c: 'pink', dir: 'left', gap: 26 }), s.label('绕这个点', O2([3, 0]), { size: 40, c: 'pink', dir: 'down', gap: 26 })).show();
          s.at('go', 4.6);
          d1.to(0, 0.8);
          d2.to(0, 0.8);
          d1.to(90, 1.4, { delay: 1 });
          d2.to(90, 1.4, { delay: 1 });
          const old = s.objs.slice();
          s.at('fin', -0.3).group(old).hide(0.3);
          // 三个小舞台：翻折、平移、旋转
          const k = s.num(0);
          const S = [[0, 0], [0, -170], [100, -120], [0, -80]];
          const stage = [230, 640, 1050];
          const flag = (pts, c, dash) => s.poly(pts, { c, w: 6, fill: dash ? 0.12 : 0.4, dash });
          const foot = [[stage[0] - 120, 400], [stage[1] - 130, 400], [stage[2] - 20, 370]];
          const put = (i) => S.map(([x, y]) => [foot[i][0] + x, foot[i][1] + y]);
          const g0 = range(3).map((i) => flag(put(i), 'blue', true));
          const mv = [
            flag(() => put(0).map(([x, y]) => [stage[0] + (x - stage[0]) * Math.cos(PI * k.v), y]), 'gold'),
            flag(() => put(1).map(([x, y]) => [x + 170 * k.v, y]), 'gold'),
            flag(() => put(2).map((p) => turn(p, foot[2], 90 * k.v)), 'gold'),
          ];
          const aux = [s.line([stage[0], 190], [stage[0], 440], { c: 'pink', w: 5, dash: true }), s.arrow([stage[1] - 130, 450], [stage[1] + 40, 450], { c: 'pink', w: 6 }), s.dot([stage[2] - 20, 370], { c: 'pink', r: 14 })];
          const names = ['翻折', '平移', '旋转'].map((t, i) => s.label(t, [stage[i], 100], { size: 60 }));
          s.at('fin', 0).group(g0, mv, names, aux).show(0.4, { gap: 0.03 });
          k.to(1, 1.6, { delay: 0.5 });
          s.at('pos', 0.2);
          k.to(0, 1);
          s.at('same', -0.2);
          k.to(1, 1.6);
          s.label('形状不变，大小不变', [640, 570], { size: 62, c: 'green' }).show(0.4, { delay: 0.4 });
        },
      },
    ],
  };
};
