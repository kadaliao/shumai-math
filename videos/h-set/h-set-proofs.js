// 推理与证明
// 核心画面：圆上的点两两相连，切出 1、2、4、8、16 块，第六个点却是 31 块；数一数交点，才知道为什么
export default ({ PI, TAU, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  // 点的角度，按加进来的次序；这样摆，任何三条线都不交于一点
  const ANG = [-15.5, 171.5, 83, 283.4, 39.5, 220, 130.8, 308.7];
  const HEX = [-15.5, 164.5, 104.5, 284.5, 44.5, 224.5]; // 正六边形
  const pairs = (n) => range(n).flatMap((i) => range(i).map((j) => [j, i]));
  const areaOf = (z) => Math.abs(z.reduce((t, q, k) => {
    const m = z[(k + 1) % z.length];
    return t + q[0] * m[1] - q[1] * m[0];
  }, 0)) / 2;
  const memo = new Map();
  /** 单位圆被这些弦切成的小块，从外圈往里排 */
  const slice = (ang, links) => {
    const key = `${ang.map((a) => a.toFixed(2)).join()}|${links.join(';')}`;
    if (memo.has(key)) return memo.get(key);
    const at = (a) => [Math.cos(rad(a)), Math.sin(rad(a))];
    let R = [range(180).map((i) => [Math.cos((i / 180) * TAU + 0.003), Math.sin((i / 180) * TAU + 0.003)])];
    const side = (A, B, q) => (B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0]);
    for (const [i, j] of links) {
      const [A, B] = [at(ang[i]), at(ang[j])];
      R = R.flatMap((r) => {
        const l = [];
        const m = [];
        r.forEach((q, k) => {
          const w = r[(k + 1) % r.length];
          const [a, b] = [side(A, B, q), side(A, B, w)];
          if (a >= 0) l.push(q);
          if (a <= 0) m.push(q);
          if (a * b < 0) {
            const t = a / (a - b);
            const x = [lerp(q[0], w[0], t), lerp(q[1], w[1], t)];
            l.push(x);
            m.push(x);
          }
        });
        return l.length > 2 && m.length > 2 && areaOf(l) > 1e-6 && areaOf(m) > 1e-6 ? [l, m] : [r];
      });
    }
    const out = R.map((r) => {
      const c = [0, 1].map((k) => r.reduce((t, q) => t + q[k], 0) / r.length);
      const odd = links.filter(([i, j]) => side(at(ang[i]), at(ang[j]), c) > 0).length % 2;
      return { r, c, odd, out: Math.max(...r.map((q) => Math.hypot(q[0], q[1]))) > 0.99 };
    }).sort((a, b) => b.out - a.out || (a.out ? Math.atan2(a.c[1], a.c[0]) - Math.atan2(b.c[1], b.c[0]) : Math.hypot(b.c[0], b.c[1]) - Math.hypot(a.c[0], a.c[1])));
    if (memo.size > 400) memo.clear();
    memo.set(key, out);
    return out;
  };
  /** 给小块上色，num 为真时写上序号；lit 是点亮了几块 */
  const paint = (s, C, r, get, o = {}) => s.custom((ctx, { p, c }) => {
    const list = get();
    const lit = o.lit ? o.lit() : list.length;
    list.forEach((q, i) => {
      const k = clamp(lit - i) * p;
      if (k <= 0) return;
      ctx.beginPath();
      q.r.forEach(([x, y], n) => (n ? ctx.lineTo(C[0] + r * x, C[1] - r * y) : ctx.moveTo(C[0] + r * x, C[1] - r * y)));
      ctx.closePath();
      ctx.fillStyle = c(q.odd ? 'blue' : 'violet', (q.odd ? 0.5 : 0.28) * k);
      ctx.fill();
      if (o.num) {
        ctx.fillStyle = c('ink', k);
        ctx.font = '27px KaTeX_Main, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(i + 1), C[0] + r * q.c[0], C[1] - r * q.c[1]);
      }
    });
  });
  const spot = (C, r, a) => [C[0] + r * Math.cos(rad(a)), C[1] - r * Math.sin(rad(a))];
  const cross = (a, b, c, d) => {
    const [x1, y1, x2, y2, x3, y3, x4, y4] = [...a, ...b, ...c, ...d];
    const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / ((x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4));
    return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
  };
  /** n 个点里每四个点，配上对角线的交点 */
  const quads = (n) => range(n).flatMap((a) => range(a).flatMap((b) => range(b).flatMap((c) => range(c).map((d) => [a, b, c, d].sort((x, y) => ANG[x] - ANG[y])))));

  return {
    scenes: [
      {
        title: '一直翻倍',
        say: '在圆上点两个点，连起来，[two]圆被切成 2 块。[three]三个点，两两相连，4 块。[four]四个点，8 块。[five]五个点，16 块。[q]1、2、4、8、16，那么六个点，最多能切成多少块？',
        draw(s) {
          const C = [380, 326];
          const R = 285;
          const n = s.num(1);
          s.at(0.1);
          paint(s, C, R, () => slice(ANG.slice(0, Math.round(n.v)), pairs(Math.round(n.v)))).show(0.4);
          s.circle(C, R, { c: 'dim', w: 5 }).draw(0.8);
          const xs = (i) => 822 + i * 78;
          s.group(s.label('点', [742, 230], { size: 42, c: 'gold' }), s.label('块', [742, 350], { size: 42, c: 'green' })).show(0.4, { delay: 0.5 });
          s.line([710, 290], [1250, 290], { c: 'faint', w: 3 }).draw(0.6, { delay: 0.5 });
          const col = (i, t) => {
            s.label(String(i + 1), [xs(i), 230], { size: 46, c: 'gold' }).pop();
            s.label(t, [xs(i), 350], { size: 52, c: t === '?' ? 'red' : 'green', weight: 700 }).pop(0.5, { delay: 0.8 });
          };
          const add = (i) => {
            const P = spot(C, R, ANG[i]);
            const l = range(i).map((j) => s.line(P, spot(C, R, ANG[j]), { c: 'ink', w: 4 }));
            s.dot(P, { c: 'gold', r: 13 }).pop();
            s.group(l).draw(0.6, { delay: 0.25 });
            n.to(i + 1, 0.05, { delay: 0.8 });
          };
          s.at(0.3);
          add(0);
          col(0, '1');
          s.at(1.4);
          add(1);
          s.at('two', -0.6);
          col(1, '2');
          s.at('three', -0.1);
          add(2);
          col(2, '4');
          s.at('four', -0.2);
          add(3);
          col(3, '8');
          s.at('five', -0.2);
          add(4);
          col(4, '16');
          s.at('q', 1.6);
          s.dot(spot(C, R, ANG[5]), { c: 'red', r: 15 }).pop();
          col(5, '?');
        },
        ask: { q: '六个点，两两相连，最多能把圆切成多少块？', options: ['32 块，还是翻倍', '比 32 多', '比 32 少'], answer: 2, why: '“翻倍”连着对了五次，第六次却断了。不信的话，一块一块数。' },
      },
      {
        title: '数一数',
        say: '光猜没有用，来数。[count]从外圈往里，一块一块点亮。[n31]31！比 32 少一块。[move]不是画错了，把点挪一挪，还是 31；[hex]三条线要是挤在一个点上，还会更少。[name]看几个例子就猜规律，叫归纳推理。它擅长发现，却不能保证。',
        draw(s) {
          const C = [380, 326];
          const R = 292;
          const v = s.num(0, { min: 0, max: 1, step: 0.01, label: '挪动六个点', fmt: (x) => `${Math.round(x * 100)}%` });
          const ang = () => range(6).map((i) => lerp(ANG[i], HEX[i], v.v) + 26 * Math.sin(v.v * PI) * [0.3, -0.2, 0.5, 0.3, -0.5, 0.4][i]);
          const list = () => slice(ang(), pairs(6));
          const lit = s.num(0);
          s.at(0.1);
          paint(s, C, R, list, { num: true, lit: () => lit.v }).show(0.2);
          s.circle(C, R, { c: 'dim', w: 5 }).draw(0.6);
          const P = (i) => () => spot(C, R, ang()[i]);
          s.group(pairs(6).map(([j, i]) => s.line(P(i), P(j), { c: 'ink', w: 3, glow: 0 }))).draw(0.6, { gap: 0.05, delay: 0.2 });
          s.group(range(6).map((i) => s.dot(P(i), { c: 'gold', r: 12 }))).pop(0.4, { gap: 0.06 });
          const d = Math.max(4.6, s.span('count', 'n31') + 0.2);
          s.at('count', -0.2);
          lit.to(31, d, { ease: 'lin' });
          const X = 980;
          const big = s.label(() => `**${Math.min(Math.floor(lit.v + 0.02), list().length)}**`, [X, 230], { size: 150, c: 'green' });
          big.show();
          s.label('块', [X + 150, 262], { size: 50, c: 'green' }).show();
          s.at('count', d);
          big.pulse(0.8, { by: 1.2 });
          const g32 = s.label('32', [X, 400], { size: 76, c: 'red' });
          g32.show(0.4, { delay: 0.3 });
          s.line([X - 60, 402], [X + 60, 398], { c: 'red', w: 7 }).draw(0.5, { delay: 0.8 });
          lit.to(40, 0.01, { delay: 0.1 });
          s.at('move', Math.max(0, d - s.span('count', 'move')) + 0.2);
          v.to(0.5, 2.4);
          s.at('hex', 0.3);
          v.to(1, 2);
          big.pulse(0.8, { by: 1.2, delay: 2.1 });
          s.circle(C, 40, { c: 'red', w: 5 }).show(0.4, { delay: 1.9 }).hide(0.4, { delay: 4 });
          s.at('name');
          s.label('归纳：从几个，猜全体', [X, 540], { size: 42, c: 'gold' }).show();
          v.to(0, 2.4, { delay: 1.4 });
        },
      },
      {
        title: '找出原因',
        say: ['想知道真相，得找原因。[one]加一条线，把一块切成两块，多 1 块；[cross]路上每碰到一个交点，就再多切 1 块。[formula]所以块数，等于 1 加线的条数，再加交点的个数。', '[six]六个点，连出 15 条线。[quad]每挑四个点，正好对出一个交点，也是 15 个。[sum]1 加 15 加 15，31。[ded]从原因一步步推出来，叫演绎推理，这才是证明。'],
        draw(s) {
          const C = [370, 326];
          const R = 292;
          const n = s.num(4, { min: 1, max: 8, step: 1, label: '点数', fmt: (v) => String(Math.round(v)) });
          const st = s.num(0); // 四个点时，两条对角线画了几条
          const N = () => Math.round(n.v);
          const S = range(8).map((i) => spot(C, R, ANG[i]));
          const links = () => (N() === 4 && st.v < 2 ? pairs(4).filter(([j, i]) => !(i === 1 && j === 0 && st.v < 1) && !(i === 3 && j === 2)) : pairs(N()));
          s.at(0.1);
          paint(s, C, R, () => slice(ANG, links())).show(0.4);
          s.circle(C, R, { c: 'dim', w: 5 }).show(0.4);
          s.custom((ctx, { c }) => {
            ctx.lineWidth = 3;
            ctx.strokeStyle = c('ink', 0.85);
            for (const [i, j] of links()) {
              ctx.beginPath();
              ctx.moveTo(...S[i]);
              ctx.lineTo(...S[j]);
              ctx.stroke();
            }
          }).show(0.4);
          // 交点
          const K = range(9).map((k) => quads(k).map((q) => cross(S[q[0]], S[q[2]], S[q[1]], S[q[3]])));
          const seen = s.num(99); // 六个点时，已经找到几个交点
          const xs = s.custom((ctx, { c }) => {
            K[N()].forEach(([x, y], i) => {
              if (i >= seen.v) return;
              ctx.fillStyle = c('pink');
              ctx.beginPath();
              ctx.arc(x, y, N() > 6 ? 6 : 9, 0, 7);
              ctx.fill();
            });
          });
          s.group(range(8).map((i) => s.dot(() => (i < N() ? S[i] : [-99, -99]), { c: 'gold', r: 12 }))).show(0.4);
          const d1 = s.line(S[0], S[1], { c: 'green', w: 8 });
          const d2 = s.line(S[2], S[3], { c: 'green', w: 8 });
          const X = 990;
          const num = (f, y, t, c) => [s.tex(f, [X - 90, y], { size: 62, c }), s.label(t, [X + 10, y], { size: 42, c, dir: 'right', gap: 0 })];
          const L = () => (N() * (N() - 1)) / 2;
          const row1 = num('1', 90, '原来的圆', 'ink');
          const row2 = num(() => `+${N() === 4 && st.v < 2 ? 4 + Math.round(st.v) : L()}`, 180, '条线', 'green');
          const row3 = num(() => `+${N() === 4 && st.v < 2 ? 0 : K[N()].length}`, 270, '个交点', 'pink');
          s.at('one', -0.4);
          d1.draw(1);
          st.to(1, 0.05, { delay: 1 });
          s.label('+1', () => [440, 330], { size: 56, c: 'green', weight: 700, bg: true }).pop(0.4, { delay: 1 }).hide(0.4, { delay: 2.2 });
          s.at('cross', -0.3);
          d1.hide(0.4);
          d2.draw(1.6);
          st.to(2, 0.05, { delay: 1.6 });
          xs.show(0.2, { delay: 0.9 });
          s.label('+1', [320, 170], { size: 56, c: 'green', weight: 700, bg: true }).pop(0.4, { delay: 0.9 }).hide(0.4, { delay: 3 });
          s.label('+1', [470, 470], { size: 56, c: 'pink', weight: 700, bg: true }).pop(0.4, { delay: 1.6 }).hide(0.4, { delay: 3 });
          s.at('formula');
          d2.hide(0.4);
          s.group(row1, row2, row3).show(0.5, { gap: 0.3 });
          s.line([X - 160, 326], [X + 220, 326], { c: 'dim', w: 4 }).draw(0.6, { delay: 2 });
          const tot = s.tex(() => `=${1 + (N() === 4 && st.v < 2 ? 4 + Math.round(st.v) : L() + K[N()].length)}`, [X - 90, 392], { size: 76, c: 'gold' });
          tot.show(0.5, { delay: 2.2 });
          s.at('six', -0.2);
          seen.to(0, 0.01);
          n.to(5, 0.01);
          n.to(6, 0.01, { delay: 0.5 });
          row2[0].pulse(0.8, { by: 1.3, delay: 0.7 });
          // 一组一组地挑四个点
          const Q = quads(6);
          const k = s.num(-1);
          s.custom((ctx, { c }) => {
            if (k.v < 0 || k.v > 14.99 || N() !== 6) return;
            const q = Q[Math.floor(k.v)];
            ctx.lineWidth = 7;
            ctx.strokeStyle = c('gold', 0.95);
            ctx.lineJoin = 'round';
            ctx.beginPath();
            q.forEach((i, m) => (m ? ctx.lineTo(...S[i]) : ctx.moveTo(...S[i])));
            ctx.closePath();
            ctx.stroke();
            ctx.lineWidth = 5;
            ctx.strokeStyle = c('pink', 0.95);
            for (const [a, b] of [[0, 2], [1, 3]]) {
              ctx.beginPath();
              ctx.moveTo(...S[q[a]]);
              ctx.lineTo(...S[q[b]]);
              ctx.stroke();
            }
          }).show(0.1);
          s.at('quad');
          const d = Math.max(4.5, s.span('quad', 'sum') + 0.2);
          k.to(0, 0);
          k.to(15, d, { ease: 'lin' });
          seen.to(15, d, { ease: 'lin' });
          s.at('quad', d);
          seen.to(99, 0.01);
          tot.pulse(0.9, { by: 1.3 });
          s.at('ded', 0.2);
          s.label(() => (N() > 1 ? `翻倍猜的是 $${2 ** (N() - 1)}$` : '一个点，还没有线'), [X + 20, 500], { size: 42, c: 'red' }).show();
          s.label('演绎：从原因，推结论', [X + 20, 590], { size: 42, c: 'gold' }).show(0.5, { delay: 0.6 });
          n.to(7, 0.01, { delay: 1.4 });
          n.to(8, 0.01, { delay: 2.5 });
          n.to(6, 0.01, { delay: 3.8 });
        },
      },
      {
        title: '倒着找路',
        say: '不知道从哪儿下手，就倒着找。[s0]要证根号 3 加根号 7，小于 2 倍根号 5。[len]画出来几乎一样长，量不准。[s1]两边都是正数，只需证平方以后的；[s2]只需证根号 21 小于 5；[s3]只需证 21 小于 25。[true]这明摆着对。[back]再顺着往上走，一层推一层，结论就成立了。这叫分析法。',
        draw(s) {
          const X = 500;
          const Y = [90, 242, 394, 546];
          const T = ['\\sqrt3+\\sqrt7<2\\sqrt5', '10+2\\sqrt{21}<20', '\\sqrt{21}<5', '21<25'];
          const box = Y.map((y) => s.rect(X - 270, y - 48, 540, 96, { c: 'dim', w: 3, fill: 0.08, glow: 0 }));
          const tx = T.map((t, i) => s.tex(t, [X, Y[i]], { size: 56 }));
          const q = s.label('?', [X + 330, Y[0]], { size: 76, c: 'red', weight: 700 });
          s.at(0.2);
          box[0].draw(0.8);
          s.group(tx[0]).show(0.5, { delay: 0.4 });
          q.pop(0.5, { delay: 1 });
          // 右上：两种长度；右下：边长 5 的方块里放一个面积 21 的
          const u = 72;
          const x0 = 900;
          const bar = (x, y, len, c, t) => [s.rect(x, y, len * u, 44, { c, fill: 0.45, w: 3, glow: 0 }), s.tex(t, [x + (len * u) / 2, y + 22], { size: 34 })];
          s.at('s0', 0.8);
          s.group(bar(x0, 66, Math.sqrt(3), 'gold', '\\sqrt3'), bar(x0 + Math.sqrt(3) * u, 66, Math.sqrt(7), 'blue', '\\sqrt7')).show(0.5, { gap: 0.25 });
          s.group(bar(x0, 126, Math.sqrt(5), 'green', '\\sqrt5'), bar(x0 + Math.sqrt(5) * u, 126, Math.sqrt(5), 'green', '\\sqrt5')).show(0.5, { gap: 0.25, delay: 1 });
          s.at('len', -0.2);
          s.line([x0 + (Math.sqrt(3) + Math.sqrt(7)) * u, 44], [x0 + (Math.sqrt(3) + Math.sqrt(7)) * u, 192], { c: 'red', w: 3, dash: true }).draw(0.6);
          const v = 58;
          const [bx, by] = [916, 584];
          s.at('s2', 0.5);
          const wide = s.rect(bx, by - 5 * v, 5 * v, 5 * v, { c: 'green', w: 5, fill: 0.14 });
          const small = s.rect(bx, by - Math.sqrt(21) * v, Math.sqrt(21) * v, Math.sqrt(21) * v, { c: 'pink', w: 5, fill: 0.3 });
          small.show(0.5);
          wide.draw(0.8, { delay: 0.6 });
          s.at('s3', 0.6);
          s.label('面积 21', [bx + 130, by - 130], { size: 44, c: 'pink' }).show();
          s.label('面积 25', [bx + 145, by - 5 * v - 32], { size: 40, c: 'green' }).show(0.4, { delay: 0.6 });
          s.at('s0', 0.4);
          tx[0].pulse(0.9, { by: 1.12 });
          range(1, 4).forEach((i) => {
            s.at(`s${i}`, i === 1 ? 0.5 : 0);
            const a = s.arrow([X - 150, Y[i - 1] + 52], [X - 150, Y[i] - 52], { c: 'gold', w: 6 });
            a.draw(0.6);
            s.label('只需证', [X - 60, (Y[i - 1] + Y[i]) / 2], { size: 34, c: 'gold' }).show(0.4);
            box[i].draw(0.6, { delay: 0.5 });
            tx[i].show(0.5, { delay: 0.6 });
          });
          s.at('true');
          box[3].color('green');
          tx[3].color('green');
          tx[3].pulse(0.8, { by: 1.2 });
          s.at('back');
          range(3).forEach((k) => {
            const i = 3 - k;
            const a = s.arrow([X + 150, Y[i] - 52], [X + 150, Y[i - 1] + 52], { c: 'green', w: 9 });
            a.draw(0.6, { delay: k * 1 });
            s.label('推得出', [X + 240, (Y[i - 1] + Y[i]) / 2], { size: 34, c: 'green' }).show(0.4, { delay: k * 1 });
            box[i - 1].color('green', 0.4, { delay: k * 1 + 0.6 });
            tx[i - 1].color('green', 0.4, { delay: k * 1 + 0.6 });
          });
          q.hide(0.3, { delay: 2.6 });
          s.label('✓', [X + 330, Y[0]], { size: 80, c: 'green', weight: 700 }).pop(0.5, { delay: 2.9 });
          small.pulse(0.9, { by: 1.3, delay: 3.4 });
        },
        ask: { q: '有人从要证的结论出发，推出了一句千真万确的话。这能说明结论对吗？', options: ['能，错的东西推不出真话', '不能'], answer: 1, why: '错的东西，也能推出真话。下面就是一个例子。' },
      },
      {
        title: '回不去的一步',
        say: '看这个。[a]从 1 等于负 1 出发，[b]两边平方，得到 1 等于 1，千真万确，可出发点是错的。[c]平方把 1 和负 1 压到了同一个点，[d]再往回走，就分不清是谁了。所以倒着找的时候，每一步都要能走回来。',
        draw(s) {
          const T = s.numline({ x: [-2, 2], at: [90, 250, 620], step: 1 });
          const B = s.numline({ x: [-2, 2], at: [90, 510, 620], step: 1 });
          s.at(0.1);
          T.draw(0.7);
          s.at('a', -0.2);
          s.group(T.dot(1, { c: 'gold', r: 16 }), T.dot(-1, { c: 'pink', r: 16 })).pop(0.5, { gap: 0.4 });
          const X = 990;
          s.tex('\\gold{1}=\\pink{-1}', [X, 150], { size: 84 }).show();
          s.label('×', [X + 200, 150], { size: 80, c: 'red', weight: 700 }).pop(0.5, { delay: 1 });
          s.at('b');
          B.draw(0.6);
          s.arrow([X, 215], [X, 335], { c: 'dim', w: 6 }).draw(0.6);
          s.label('平方', [X + 74, 274], { size: 40, c: 'dim' }).show();
          s.tex('1=1', [X, 400], { size: 84 }).show(0.5, { delay: 0.8 });
          s.label('✓', [X + 200, 400], { size: 80, c: 'green', weight: 700 }).pop(0.5, { delay: 1.4 });
          s.at('c');
          const P = T.P(1);
          const M = T.P(-1);
          const Q = B.P(1);
          const f = [s.arrow([P[0], P[1] + 62], [Q[0], Q[1] - 24], { c: 'gold', w: 7 }), s.arrow([M[0] + 14, M[1] + 62], [Q[0] - 24, Q[1] - 16], { c: 'pink', w: 7 })];
          s.group(f).draw(0.9, { gap: 0.4 });
          B.dot(1, { c: 'ink', r: 17 }).pop(0.5, { delay: 1 });
          s.at('d');
          f[0].signal(1.1, { c: 'ink', back: true });
          f[1].signal(1.1, { c: 'ink', back: true });
          s.label('?', [T.P(0)[0] + 60, 185], { size: 96, c: 'red', weight: 700 }).pop(0.5, { delay: 0.8 });
          s.arrow([X, 560], [X, 460], { c: 'red', w: 6, dash: true }).draw(0.6, { delay: 1.8 });
          s.label('走不回去', [X, 596], { size: 44, c: 'red' }).show(0.5, { delay: 2 });
          s.group(f).pulse(0.9, { by: 1.5, delay: 3.4 });
        },
      },
      {
        title: '还差一个证明',
        say: '有个式子，n 的平方加 n 加 41，[run]从 0 开始，一连 40 个数都是质数，[bad]第 41 个偏偏不是。[last]归纳帮你猜，演绎替你证。对了五次，对了四十次，都还差一个证明。',
        draw(s) {
          const at = (i) => [152 + (i % 14) * 75, 250 + Math.floor(i / 14) * 92];
          s.at(0.1);
          const f = s.tex('n^2+n+41', [640, 110], { size: 80 });
          f.show();
          const dots = s.swarm(41, { r: 22, c: 'dim', layout: at });
          dots.pour(0.9, { delay: 0.3 });
          s.at('run');
          const d = Math.max(2.6, s.span('run', 'bad') - 0.3);
          dots.paintOnly((i) => i < 40, 'green', 0.15, { gap: d / 41 });
          const n = s.num(0);
          n.to(39, d, { ease: 'lin' });
          s.at('bad');
          n.to(40, 0.05);
          dots.paintOnly((i) => i === 40, 'red', 0.2);
          s.circle(at(40), 40, { c: 'red', w: 6 }).draw(0.6);
          const t = s.tex(() => {
            const k = Math.floor(n.v + 1e-6);
            return `n=${k}:\\quad ${k * k + k + 41}${k === 40 ? '=41\\times41' : ''}`;
          }, [640, 560], { size: 60, c: 'gold' });
          s.at('run').group(t).show(0.3);
          s.at('last');
          f.hide(0.4);
          s.label('归纳，帮你猜', [370, 110], { size: 56, c: 'gold', weight: 700 }).pop();
          s.label('演绎，替你证', [910, 110], { size: 56, c: 'green', weight: 700 }).pop(0.5, { delay: 1.1 });
          dots.pulse(0.9, { by: 1.15, delay: 2.4 });
        },
      },
    ],
  };
};
