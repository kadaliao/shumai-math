// 层与层上同调
// 核心画面：三段坡道围成一圈，随便抬高降低，三个缺口加起来永远是 12
export default ({ PI, TAU, range, lerp }) => {
  const COL = ['green', 'blue', 'violet'];
  const whole = (v) => (Math.abs(v - Math.round(v)) < 0.06 ? String(Math.round(v)) : v.toFixed(1)).replace('-', '−').replace(/^−0$/, '0');

  /* 走不完的楼梯：四条边是 4、4、2、2 级，每级升 h。升 12 级正好等于图上往下走的 2u，所以首尾相接 */
  const path12 = [];
  {
    let [x, y] = [0, 0];
    for (const [dx, dy, n] of [[1, 0, 4], [0, 1, 4], [-1, 0, 2], [0, -1, 2]]) for (let i = 0; i < n; i++) {
      path12.push([x, y]);
      x += dx;
      y += dy;
    }
  }
  const stairs = (s, { cx, cy, u, alpha = () => 1, color = () => 'blue' }) => {
    const h = u / 6;
    const C = Math.cos(PI / 6);
    const P = (x, y, z) => [cx + (x - y) * u * C, cy + (x + y) * u * 0.5 - z];
    const order = range(12).sort((a, b) => path12[a][0] + path12[a][1] - path12[b][0] - path12[b][1]);
    const D = u * 0.62;
    const body = s.custom((ctx, { c }) => {
      const quad = (pts, col, al) => {
        ctx.beginPath();
        pts.forEach(([X, Y], i) => (i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y)));
        ctx.closePath();
        ctx.fillStyle = `rgba(6,6,18,${al})`;
        ctx.fill();
        ctx.fillStyle = c(col[0], col[1] * al);
        ctx.fill();
        ctx.strokeStyle = c(col[0], 0.9 * al);
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.stroke();
      };
      for (const i of order) {
        const [x, y] = path12[i];
        const z = i * h;
        const al = alpha(i);
        if (al < 0.01) continue;
        const k = color(i);
        const q = 0.5;
        quad([P(x + q, y - q, z), P(x + q, y + q, z), P(x + q, y + q, z - D), P(x + q, y - q, z - D)], [k, 0.22], al);
        quad([P(x - q, y + q, z), P(x + q, y + q, z), P(x + q, y + q, z - D), P(x - q, y + q, z - D)], [k, 0.36], al);
        quad([P(x - q, y - q, z), P(x + q, y - q, z), P(x + q, y + q, z), P(x - q, y + q, z)], [k, 0.62], al);
      }
    });
    /** 走了 w 级以后，小球在哪里 */
    const at = (w) => {
      const m = ((w % 12) + 12) % 12;
      const i = Math.floor(m);
      const f = m - i;
      const [x, y] = path12[i];
      const [X, Y] = P(x, y, i * h);
      const n = (i + 1) % 12;
      const [x2, y2] = path12[n];
      const [X2, Y2] = P(x2, y2, n * h);
      return [lerp(X, X2, f), lerp(Y, Y2, f) - 16 - 34 * Math.sin(PI * f)];
    };
    return { body, at };
  };

  /* 三段坡道，每段 4 级，占 120° */
  const T0 = -PI / 2;
  const STEP = 0.2;
  const ramps = (s, sp, o, r0 = () => 1.25, r1 = () => 2.15) =>
    sp.custom((ctx, { P, c }) => {
      const F = [];
      range(3).forEach((i) =>
        range(4).forEach((j) => {
          const a = T0 + ((i * 4 + j) * TAU) / 12;
          const b = a + TAU / 12;
          const z = (o[i].v + j) * STEP;
          const q = (r, t, zz) => [r * Math.cos(t), r * Math.sin(t), zz];
          const m = (a + b) / 2;
          const face = (pts, fill) => {
            const V = pts.map(P);
            F.push({ V, i, fill, d: V.reduce((t, v) => t + v[2], 0) / V.length });
          };
          face([q(r0(), a, z), q(r0(), m, z), q(r0(), b, z), q(r1(), b, z), q(r1(), m, z), q(r1(), a, z)], 0.6);
          face([q(r1(), a, z), q(r1(), m, z), q(r1(), b, z), q(r1(), b, z - STEP), q(r1(), m, z - STEP), q(r1(), a, z - STEP)], 0.32);
          face([q(r0(), a, z), q(r0(), m, z), q(r0(), b, z), q(r0(), b, z - STEP), q(r0(), m, z - STEP), q(r0(), a, z - STEP)], 0.24);
          if (j) face([q(r0(), a, z), q(r1(), a, z), q(r1(), a, z - STEP), q(r0(), a, z - STEP)], 0.44);
        }),
      );
      F.sort((m, n) => n.d - m.d);
      for (const { V, i, fill } of F) {
        ctx.beginPath();
        V.forEach(([X, Y], n) => (n ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y)));
        ctx.closePath();
        ctx.fillStyle = 'rgba(6,6,18,0.85)';
        ctx.fill();
        ctx.fillStyle = c(COL[i], fill);
        ctx.fill();
        ctx.strokeStyle = c(COL[i], 0.9);
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    });
  /** 第 i 段末尾比下一段开头高出几级 */
  const gaps = (o) => [0, 1, 2].map((i) => () => o[i].v + 4 - o[(i + 1) % 3].v);
  const seam = (sp, o, i, r = 1.7) => {
    const a = T0 + ((i + 1) * TAU) / 3;
    const e = () => [r * Math.cos(a), r * Math.sin(a), (o[i].v + 3) * STEP];
    const b = () => [r * Math.cos(a), r * Math.sin(a), (o[(i + 1) % 3].v - 1) * STEP];
    return sp.line(e, () => { const q = b(); const p = e(); return Math.abs(q[2] - p[2]) < 1e-3 ? [q[0], q[1], q[2] + 1e-3] : q; }, { c: 'pink', w: 9 });
  };
  const ledger = (s, o, y, size = 44) => s.tex(() => {
    const g = gaps(o).map((f) => whole(f()).replace('−', '-'));
    return `${g[0]}+${g[1].startsWith('-') ? `(${g[1]})` : g[1]}+${g[2].startsWith('-') ? `(${g[2]})` : g[2]}=\\pink{12}`;
  }, [1010, y], { size });

  const ridge = (x) => 0.9 * Math.sin(1.1 * x + 0.4) + 0.5 * Math.sin(2.7 * x) + 0.22 * Math.sin(6.1 * x + 1);

  return {
    scenes: [
      {
        title: '走不完的楼梯',
        say: '一圈楼梯。[walk]顺着它往上走，一级，又一级，每一步都在升高。拐个弯，还是往上；再拐，还是往上。[back]走完一圈，你却回到了出发的地方！[part]遮住一半看，没有毛病；[p2]遮住另一半，也没有毛病。[q]毛病到底藏在哪一级？',
        draw(s) {
          const w = s.num(0, { min: 0, max: 24, step: 0.05, label: '走了几级', fmt: (v) => String(Math.floor(v)) });
          const h1 = s.num(1);
          const h2 = s.num(1);
          const S = stairs(s, { cx: 335, cy: 150, u: 114, alpha: (i) => (i < 6 ? h1.v : h2.v) });
          s.at(0.05);
          S.body.show(0.6);
          const ball = s.dot(() => S.at(w.v), { c: 'gold', r: 17 });
          ball.pop(0.4, { delay: 0.7 });
          s.at('walk');
          s.label('往上走了', [1010, 230], { size: 40, c: 'dim' }).show(0.4);
          s.tex(() => String(Math.floor(w.v + 1e-6)), [980, 340], { size: 130, c: 'gold' }).show(0.4);
          s.label('级', [1100, 360], { size: 44, c: 'dim' }).show(0.4);
          w.to(12, Math.max(5, s.span('walk', 'back') - 0.1), { ease: 'lin' });
          s.at('back', 0.2);
          ball.pulse(0.9, { by: 1.9 });
          s.label('回到原处', [1010, 470], { size: 48, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('part', -0.2);
          h2.to(0.06, 0.5);
          s.at('p2', -0.2);
          h2.to(1, 0.4);
          h1.to(0.06, 0.4);
          s.at('q', -0.2);
          h1.to(1, 0.5);
          w.to(24, 4.5, { ease: 'lin', delay: 0.3 });
        },
        ask: { q: '把画坏的那一级找出来修好，行不行？', options: ['行，总有一级画错了', '不行，哪一级单独看都没错'], answer: 1, why: '每一小段都是合格的楼梯。毛病只在绕完一整圈时才露面。' },
      },
      {
        title: '拼全景',
        say: '先看不出毛病的情形。[p]三张照片，各拍了一段山脊。[ov]重叠的地方，拍到的一模一样，[glue]就能拼成一整幅，而且只有一种拼法。[name]能裁小了看，又能这样拼起来的数据，叫做层。[ex]温度，高度，连续函数，都是这样的东西。',
        draw(s) {
          const m = s.num(1, { min: 0, max: 1, step: 0.01, label: '拉开多少', fmt: (v) => `${Math.round(v * 100)}%` });
          const R = [[0, 3.6], [2.6, 6.4], [5.4, 9]];
          const X = (x) => 145 + x * 110;
          const Y = (x) => 330 - ridge(x) * 78;
          const off = [() => [-46 * m.v, -92 * m.v], () => [0, 78 * m.v], () => [46 * m.v, -92 * m.v]];
          const photo = R.map(([a, b], i) => {
            const mv = ([x, y]) => [x + off[i]()[0], y + off[i]()[1]];
            const xs = range(61).map((k) => lerp(a, b, k / 60));
            return [
              s.poly(() => [[X(a), 200], [X(b), 200], [X(b), 480], [X(a), 480]].map(mv), { c: COL[i], w: 4, fill: 0.08 }),
              s.poly(() => [...xs.map((x) => mv([X(x), Y(x)])), mv([X(b), 480]), mv([X(a), 480])], { c: COL[i], w: 0, fill: 0.3, glow: 0 }),
              s.path(() => xs.map((x) => mv([X(x), Y(x)])), { c: COL[i], w: 6 }),
            ];
          });
          s.at(0.1);
          const ghost = s.path(range(181).map((k) => [X(k / 20), Y(k / 20)]), { c: 'dim', w: 3, dash: true });
          ghost.draw(1.3);
          s.at('p', -0.2);
          ghost.hide(0.4);
          photo.forEach((p, i) => s.group(p).show(0.4, { delay: i * 0.55 }));
          s.at('ov');
          const laps = [[2.6, 3.6, 0, 1], [5.4, 6.4, 1, 2]];
          const mark = laps.flatMap(([a, b, i, j]) => [i, j].map((q) => s.path(() => range(31).map((k) => { const x = lerp(a, b, k / 30); return [X(x) + off[q]()[0], Y(x) + off[q]()[1]]; }), { c: 'gold', w: 10 })));
          s.group(mark).draw(0.5, { gap: 0.35 });
          s.at('glue', -0.2);
          m.to(0, 1.4);
          s.group(mark).pulse(0.8, { by: 1.4, delay: 1.5 });
          s.at('name');
          s.label('层', [640, 82], { size: 84, c: 'gold', weight: 700 }).show(0.5, { delay: Math.max(0.5, s.span('name', 'ex') * 0.72) });
          s.group(photo.map((p) => p[0])).pulse(0.8, { by: 1.5, gap: 0.3 });
          s.at('ex');
          m.to(1, 1);
          m.to(0, 1.2, { delay: 1.5 });
        },
      },
      {
        title: '三段坡道',
        say: '回到楼梯，把它拆成三段坡道，围成一圈。[one]每一段都往上升 4 级。[lift]整段抬高，整段降低，都不算改动。[s12]把第二段抬起来，接上第一段；[s23]再把第三段抬起来，接上第二段。[gap]坏了：第三段的末尾，比第一段的开头高出 12 级！',
        draw(s) {
          const sp = s.space({ at: [375, 450], scale: 142, yaw: 0.35, pitch: 0.5 });
          const o = [s.num(0), s.num(0), s.num(0)];
          s.at(0.05);
          const R = ramps(s, sp, o);
          R.show(0.6);
          sp.yaw.to(0.6, 3);
          const nm = range(3).map((i) => {
            const a = T0 + ((i + 0.5) * TAU) / 3;
            return sp.label(String(i + 1), () => [2.55 * Math.cos(a), 2.62 * Math.sin(a), (o[i].v + 1) * STEP], { size: 46, c: COL[i] });
          });
          s.group(nm).show(0.4, { gap: 0.3, delay: 0.8 });
          s.at('one');
          s.label('每段升 4 级', [1030, 150], { size: 46 }).show(0.4);
          s.at('lift');
          o[1].to(2.4, 0.8);
          o[1].to(-1.6, 1, { delay: 0.9 });
          o[1].to(0, 0.7, { delay: 2 });
          s.at('s12');
          o[1].to(4, 1.2, { delay: 0.3 });
          s.label('1 接 2 ✓', [1030, 260], { size: 44, c: 'blue' }).show(0.4, { delay: 1.4 });
          s.at('s23');
          o[2].to(8, 1.4, { delay: 0.4 });
          s.label('2 接 3 ✓', [1030, 340], { size: 44, c: 'violet' }).show(0.4, { delay: 1.8 });
          s.at('gap');
          const g = seam(sp, o, 2);
          g.draw(0.8);
          g.pulse(0.9, { by: 1.6, delay: 1.4 });
          s.label('3 接 1，差 12 级', [1030, 450], { size: 50, c: 'pink' }).show(0.4, { delay: 1 });
          sp.yaw.to(0.25, 2.2, { delay: 0.6 });
        },
        ask: { q: '继续抬高降低，能不能让三处接缝全都对上？', options: ['能，多试几次就行', '不能，总会差一点什么'], answer: 1, why: '抬高一段，一头的缺口变小，另一头的缺口就变大同样多。' },
      },
      {
        title: '挪得走，去不掉',
        say: '再挪挪看。[a]把第三段降下来，缺口跑到了第二段和第三段之间；[b]三处平摊，每处差 4 级。[move]随你怎么抬，怎么降，[sum]三个缺口加起来，永远是 12。[name]层上同调记下的，就是这种怎么挪也去不掉的数。[zero]它等于 0，局部才拼得成整体。',
        draw(s) {
          const sp = s.space({ at: [380, 440], scale: 142, yaw: 0.25, pitch: 0.5 });
          const o = [s.num(0), s.num(4), s.num(8, { min: -5, max: 9, step: 0.5, label: '第三段抬高几级', fmt: (v) => whole(v) })];
          s.at(0);
          ramps(s, sp, o).show(0.3);
          const G = [0, 1, 2].map((i) => seam(sp, o, i));
          s.group(G).show(0.3);
          const L = ledger(s, o, 250);
          s.at(0.6);
          s.label('三个缺口', [1000, 160], { size: 40, c: 'dim' }).show(0.4);
          L.show(0.4);
          s.at('a', 0.3);
          o[2].to(-4, 1.8);
          sp.yaw.to(-0.6, 2);
          s.at('b', 0.2);
          o[1].to(0, 1);
          o[2].to(0, 1);
          s.at('move');
          o[0].to(-1.5, 0.7);
          o[1].to(3, 0.9, { delay: 0.2 });
          o[2].to(6, 0.9, { delay: 0.5 });
          sp.yaw.to(0.3, 2.4);
          o[1].to(-2, 0.9, { delay: 1.4 });
          o[0].to(0, 0.6, { delay: 1.6 });
          s.at('sum');
          o[2].to(2, 1);
          o[1].to(1, 1, { delay: 0.6 });
          L.pulse(0.9, { by: 1.15, delay: 0.8 });
          s.at('name');
          s.label('层上同调', [1000, 380], { size: 40, c: 'dim' }).show(0.4);
          s.tex('H^1(\\text{○},\\,\\mathbb Z)\\ni\\pink{12}', [1000, 465], { size: 58 }).show(0.4, { delay: 0.7 });
          o[1].to(4, 1.2, { delay: 1 });
          s.at('zero');
          s.label('等于 0，才拼得起来', [1000, 560], { size: 38, c: 'green' }).show(0.4, { delay: 0.3 });
          o[2].to(8, 1.4);
        },
      },
      {
        title: '对数上不去',
        say: '数学里真有这样的楼梯。[pl]平面上挖掉原点，剩下的每一小块，都能给 z 取对数。[turn]可是绕着原点走一圈，对数的虚部长高了{$2\\pi$|二派}，对不上原来的值。[hel]局部的对数到处都有，整体的对数，一个也没有。[int]绕一圈差几个{$2\\pi$|二派}，这个整数，就是障碍。',
        draw(s) {
          const sp = s.space({ at: [410, 470], scale: 135, yaw: 0.5, pitch: 0.5 });
          const th = s.num(0, { min: 0, max: TAU, step: 0.02, label: '绕过的角度', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const H = 0.42;
          s.at(0.1);
          const disk = sp.custom((ctx, { P, c }) => {
            for (const r of [0.7, 1.4, 2.1]) {
              ctx.beginPath();
              range(73).forEach((i) => { const [X, Y] = P([r * Math.cos((i * TAU) / 72), r * Math.sin((i * TAU) / 72), 0]); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
              if (r > 2) {
                ctx.fillStyle = c('dim', 0.1);
                ctx.fill();
              }
              ctx.strokeStyle = c('dim', 0.5);
              ctx.lineWidth = 1.6;
              ctx.stroke();
            }
            range(12).forEach((i) => {
              const a = (i * TAU) / 12;
              const [X, Y] = P([0.12 * Math.cos(a), 0.12 * Math.sin(a), 0]);
              const [U, V] = P([2.1 * Math.cos(a), 2.1 * Math.sin(a), 0]);
              ctx.beginPath();
              ctx.moveTo(X, Y);
              ctx.lineTo(U, V);
              ctx.stroke();
            });
          });
          disk.show(0.6);
          const hole = sp.circle([0, 0, 0], 0.12, { c: 'pink', w: 5 });
          s.at('pl');
          hole.draw(0.6);
          s.tex('\\log z', [1010, 130], { size: 76, c: 'gold' }).show(0.4, { delay: 1.6 });
          const patch = [0.7, 2.6, 4.6].map((a) => sp.surface((r, t) => [r * Math.cos(t), r * Math.sin(t), H * (t - a) + 0.35], [0.6, 1.8], [a - 0.45, a + 0.45], { c: 'green', n: [4, 8] }));
          s.group(patch).show(0.4, { gap: 0.35, delay: 1.4 });
          s.at('turn', -0.2);
          s.group(patch).hide(0.4);
          const p = (t, r = 1.5) => [r * Math.cos(t), r * Math.sin(t), H * t];
          const hel = sp.surface((r, u) => [r * Math.cos(u * th.v), r * Math.sin(u * th.v), H * u * th.v], [0.25, 2.1], [0, 1], { c: 'gold', n: [5, 60] });
          hel.show(0.3);
          const ball = sp.dot(() => p(th.v), { c: 'ink', r: 13 });
          ball.pop(0.3);
          th.to(TAU, Math.max(3, s.span('turn', 'hel') - 0.8), { ease: 'lin' });
          s.label('虚部', [920, 240], { size: 40, c: 'dim' }).show(0.4, { delay: 0.4 });
          s.tex(() => (th.v > TAU - 0.01 ? '2\\pi' : th.v.toFixed(2)), [1080, 240], { size: 66, c: 'gold' }).show(0.4, { delay: 0.4 });
          s.at('hel');
          const jump = sp.line(() => p(0), () => p(th.v), { c: 'pink', w: 8 });
          jump.draw(0.8);
          sp.yaw.to(1, 3);
          s.label('整体的对数，没有', [1010, 380], { size: 42, c: 'pink' }).show(0.4, { delay: 1.8 });
          s.at('int');
          s.tex('2\\pi\\times\\pink{1}', [1010, 480], { size: 72 }).show(0.4, { delay: 0.6 });
          jump.pulse(0.9, { by: 1.5, delay: 0.8 });
          sp.yaw.to(0.4, 3);
        },
      },
      {
        title: '填上那个洞',
        say: '障碍是哪儿来的？[hole]是中间那个洞。[fill]要是洞里也铺满楼梯，[shrink]就可以让这一圈慢慢缩小。总差额是个整数，没法一点一点变，只能一直不动；[zero]等缩成一个点，它是 0，所以原来就是 0。[last]拼不起来的差额，量出了空间里有洞。[stairs]那圈楼梯没有画错，它只是绕着一个洞。',
        draw(s) {
          const r = s.num(1, { min: 0.03, max: 1, step: 0.01, label: '圈有多大', fmt: (v) => `${Math.round(v * 100)}%` });
          const S = stairs(s, { cx: 268, cy: 165, u: 84 });
          s.at(0.05);
          S.body.show(0.5);
          s.at('hole', -0.1);
          const hx = 268;
          const hy = 165 + 84 * 1.36;
          const ring = s.path(range(49).map((i) => [hx + 52 * Math.cos((i * TAU) / 48), hy + 27 * Math.sin((i * TAU) / 48)]), { c: 'pink', w: 6 });
          ring.draw(0.8);
          // 铺满的一片：高度处处说得清，绕一圈总差额是 0
          s.at('fill', -0.2);
          const g = [955, 335];
          const tile = s.custom((ctx, { c, p }) => {
            const hgt = (x, y) => 24 * Math.sin(x * 0.8 + 0.5) + 20 * Math.cos(y * 0.9);
            const Q = (x, y) => [g[0] + (x - y) * 36, g[1] + (x + y) * 21 - hgt(x, y)];
            for (let k = -10; k <= 10; k++)
              for (let x = -5; x <= 5; x++) {
                const y = k - x;
                if (Math.abs(y) > 5 || Math.hypot(x, y) > 5.3 * p) continue;
                ctx.beginPath();
                [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].forEach(([a, b], i) => { const [X, Y] = Q(x + a, y + b); i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); });
                ctx.closePath();
                ctx.fillStyle = c('blue', 0.34);
                ctx.fill();
                ctx.strokeStyle = c('blue', 0.7);
                ctx.lineWidth = 1.4;
                ctx.stroke();
              }
          });
          tile.show(0.2);
          tile.draw(1.2);
          const loop = s.path(() => range(97).map((i) => {
            const a = (i * TAU) / 96;
            const x = 4 * r.v * Math.cos(a);
            const y = 4 * r.v * Math.sin(a);
            return [g[0] + (x - y) * 36, g[1] + (x + y) * 21 - 24 * Math.sin(x * 0.8 + 0.5) - 20 * Math.cos(y * 0.9)];
          }), { c: 'gold', w: 7 });
          loop.draw(1, { delay: 0.8 });
          s.at('shrink');
          s.label('绕一圈的总差额', [880, 70], { size: 38, c: 'dim' }).show(0.4);
          const num = s.tex('?', [1090, 70], { size: 72, c: 'pink' });
          num.show(0.4);
          r.to(0.03, Math.max(4, s.span('shrink', 'zero') - 0.2), { ease: 'lin' });
          s.at('zero', 0.8);
          num.set('$0$', 0.4);
          num.pulse(0.8, { by: 1.4, delay: 0.5 });
          r.to(1, 1.6, { delay: 1.8 });
          s.at('last');
          s.label('没有洞：0', [950, 580], { size: 44, c: 'green' }).show(0.4);
          s.label('有洞：12', [268, 580], { size: 44, c: 'pink' }).show(0.4, { delay: 0.8 });
          s.at('stairs');
          const w = s.num(0);
          const ball = s.dot(() => S.at(w.v), { c: 'gold', r: 14 });
          ball.pop(0.3);
          w.to(12, 4.6, { ease: 'lin' });
          ring.pulse(0.9, { by: 1.6, delay: 1.6 });
        },
      },
    ],
  };
};
