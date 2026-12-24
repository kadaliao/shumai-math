// 中位线与梯形
// 核心画面：外面的四边形怎么乱拖，四边中点连成的总是平行四边形；把小三角形绕中点转半圈，秘密就露出来
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const spin = (p, O, d) => {
    const [x, y, c, s] = [p[0] - O[0], p[1] - O[1], Math.cos(rad(d)), Math.sin(rad(d))];
    return [O[0] + x * c - y * s, O[1] + x * s + y * c];
  };
  // 乱四边形：D 沿一条斜线走，k=0 在外面，k=1 凹进去
  const [A, B] = [[0.6, 3.6], [3, 0.1]];
  const C = [0.6 + Math.sqrt(64 - 1.9 ** 2), 1.7]; // 对角线 AC 正好长 8
  const DD = (k) => [lerp(3.3, 4.7, k), lerp(5.75, 1.5, k)];
  const frame = [[-0.3, 9.5], [-0.5, 6]];

  return {
    scenes: [
      {
        title: '随便点四个点',
        say: '闭上眼睛，[pts]随便点四个点，[conn]连成一个四边形，歪歪扭扭，毫无规律。[mid]再把四条边的正中间都找出来。[q]要是把这四个中点依次连起来，里面会是个什么形状？',
        draw(s) {
          const g = s.plane({ x: frame[0], y: frame[1], box: [160, 10, 960, 626], axes: false });
          const D = DD(0.12);
          const V = [A, B, C, D];
          s.at(0);
          const eye = s.icon('😑', [640, 300], { size: 120 });
          eye.pop();
          s.at('pts', -0.1);
          eye.hide(0.3);
          const dots = V.map((p) => g.dot(p, { c: 'ink', r: 14 }));
          s.stagger([0, 2, 1, 3], 0.35, (i) => { dots[i].pop(); });
          s.at('conn', -0.1);
          const E = range(4).map((i) => g.line(V[i], V[(i + 1) % 4], { c: 'dim', w: 7 }));
          s.group(E).draw(0.4, { gap: 0.25 });
          s.at('mid', 0);
          const M = range(4).map((i) => mid(V[i], V[(i + 1) % 4]));
          s.stagger(range(4), 0.6, (i) => {
            const p = V[i];
            const q = V[(i + 1) % 4];
            const h = [g.line(p, M[i], { c: 'gold', w: 10 }), g.line(q, M[i], { c: 'blue', w: 10 })];
            s.group(h).draw(0.35);
            s.group(h).hide(0.3, { delay: 0.75 });
            g.dot(M[i], { c: 'pink', r: 15 }).pop(0.4, { delay: 0.25 });
          });
          s.at('q', 0.3);
          const m = g.label('?', [4, 2.75], { size: 130, c: 'pink' });
          m.pop();
          range(4).forEach((i) => g.line(M[i], () => { const q = M[(i + 1) % 4]; return [lerp(M[i][0], q[0], 0.14), lerp(M[i][1], q[1], 0.14)]; }, { c: 'pink', w: 7 }).draw(0.5, { delay: 0.6 + i * 0.3 }));
          m.pulse(0.8, { by: 1.2, delay: 2 });
        },
        ask: { q: '四边形是乱点出来的。四个中点依次连起来，会得到什么？', options: ['跟着乱，什么形状都有可能', '一定是平行四边形', '一定是长方形'], answer: 1, why: '外面随便乱，里面偏偏很整齐。先亲眼看看，再把原因找出来。' },
      },
      {
        title: '怎么拖都是它',
        say: '[inner]是一个平行四边形！[drag]拖动一个角，外面变了样，里面的对边还是两两相等。[dent]哪怕把这个角推得凹进去，也照样成立。[why]外面这么乱，是谁在管着里面？要弄明白，得先看三角形。',
        draw(s) {
          const g = s.plane({ x: frame[0], y: frame[1], box: [20, 10, 880, 626], axes: false });
          const k = s.num(0.12, { min: 0, max: 1, step: 0.01, label: '把顶上的角往里推', fmt: (v) => `${Math.round(v * 100)}%` });
          const V = [A, B, C, () => DD(k.v)];
          const at = (i) => (typeof V[i % 4] === 'function' ? V[i % 4]() : V[i % 4]);
          const M = range(4).map((i) => () => mid(at(i), at(i + 1)));
          const E = range(4).map((i) => g.line(V[i], V[(i + 1) % 4], { c: 'dim', w: 6 }));
          const body = g.poly(() => M.map((f) => f()), { c: 'violet', w: 0, fill: 0.36 });
          const S = range(4).map((i) => g.line(M[i], M[(i + 1) % 4], { c: i % 2 ? 'blue' : 'gold', w: 9 }));
          const dots = V.map((p) => g.dot(p, { c: 'ink', r: 13 }));
          const md = M.map((p) => g.dot(p, { c: 'pink', r: 12 }));
          s.at(0).group(E, dots, md).show(0.2);
          s.at('inner', 0.2);
          s.group(S).draw(0.35, { gap: 0.15 });
          body.show(0.5, { delay: 0.8 });
          const len = (i) => dist(M[i](), M[(i + 1) % 4]()).toFixed(1);
          s.at('inner', 1.6);
          s.group(s.label('对边一样长', [1080, 150], { size: 44 }), s.label(() => `**${len(0)}** 和 **${len(2)}**`, [1080, 240], { size: 54, c: 'gold' }), s.label(() => `**${len(1)}** 和 **${len(3)}**`, [1080, 325], { size: 54, c: 'blue' })).show(0.4, { gap: 0.2 });
          s.at('drag', 0);
          dots[3].pulse(0.7, { by: 2 });
          k.to(0, 0.9, { delay: 0.4 });
          k.to(0.5, 2, { delay: 1.5 });
          s.at('dent', 0);
          k.to(1, 1.8);
          k.to(0.86, 0.7, { delay: 2.1 });
          k.to(1, 0.7, { delay: 2.9 });
          s.at('why', 0.4);
          k.to(0.12, 2.2);
          body.pulse(0.8, { by: 1.5, delay: 2.4 });
          s.group(S).pulse(0.8, { by: 1.6, delay: 3 });
        },
      },
      {
        title: '剪下来，转半圈',
        say: '三角形两条边的中点连起来，叫中位线。[cut]沿着它剪开，[turn]上面的小三角形，绕着右边的中点转半圈，[fit]正好补到旁边。[side]左右两边，本来就是同一条边的两半，平行又相等，所以拼成了平行四边形。[two]底边，就等于两条中位线接起来。[so]中位线和底边平行，正好是它的一半！',
        draw(s) {
          const g = s.plane({ x: [-0.8, 10.4], y: [-1.1, 7.3], box: [20, 8, 860, 628], axes: false });
          const [T, L, R] = [[3, 6], [0, 0], [8, 0]];
          const [D, E] = [[1.5, 3], [5.5, 3]];
          const th = s.num(0);
          const r = (p) => () => spin(p, E, th.v);
          const low = g.poly([D, L, R, E], { c: 'violet', w: 5, fill: 0.24 });
          const top = g.poly(() => [T, D, E].map((p) => spin(p, E, th.v)), { c: 'violet', w: 5, fill: 0.4 });
          s.at(0).group(low, top).show(0.4);
          const md = [g.dot(D, { c: 'pink', r: 13 }), g.dot(E, { c: 'pink', r: 13 })];
          s.at(0.8).group(md).pop(0.4, { gap: 0.25 });
          const line = g.line(r(D), r(E), { c: 'gold', w: 11 });
          s.at(1.7);
          line.draw(0.6);
          const tag = g.label('中位线', [3.5, 3], { size: 44, c: 'gold', dir: 'down', gap: 14 });
          tag.show(0.3, { delay: 0.4 });
          const fix = g.line(D, E, { c: 'gold', w: 11 });
          s.at('cut', 0);
          fix.show(0.05);
          const sc = s.num(0);
          const cut = s.icon('✂️', () => { const q = g.P([lerp(1.1, 5.9, sc.v), 3]); return [q[0], q[1]]; }, { size: 60 });
          cut.show(0.15);
          sc.to(1, 0.9);
          cut.hide(0.2, { delay: 0.9 });
          s.at('turn', 0);
          tag.hide(0.2);
          md[1].pulse(0.7, { by: 1.8 });
          th.to(-180, Math.max(1.8, s.span('turn', 'fit') - 0.3), { delay: 0.3 });
          s.at('fit', 0.2);
          top.pulse(0.7, { by: 1.6 });
          s.at('side', -0.1);
          const sides = [g.line(D, L, { c: 'blue', w: 11 }), g.line(r(D), r(T), { c: 'blue', w: 11 })];
          s.group(sides).draw(0.6, { gap: 0.4 });
          // 右边这一段转回去看看，本来就在左边那条边上
          const gh = s.num(-180);
          const ghost = s.group(g.poly(() => [T, D, E].map((p) => spin(p, E, gh.v)), { c: 'dim', w: 4, fill: 0.14 }), g.line(() => spin(D, E, gh.v), () => spin(T, E, gh.v), { c: 'blue', w: 11 }));
          s.at('side', 1.5);
          ghost.show(0.1);
          gh.to(0, 1.3);
          ghost.hide(0.3, { delay: 1.8 });
          s.at('two', -0.1);
          s.group(sides).dim(0.4);
          const base = g.line(L, R, { c: 'pink', w: 12 });
          base.draw(0.7);
          s.group(fix, line).pulse(0.8, { by: 1.7, gap: 0.4, delay: 0.6 });
          s.at('so', -0.1);
          s.label('中位线', [1080, 170], { size: 48, c: 'gold' }).show(0.3);
          s.tex('\\parallel\\ \\text{底边}', [1080, 270], { size: 52 }).show(0.4, { delay: 0.3 });
          s.tex('=\\tfrac12\\ \\text{底边}', [1080, 370], { size: 52 }).show(0.4, { delay: 1.3 });
          th.to(0, 1.5, { delay: 0.6 });
          s.wait(2.3).group(fix, base).pulse(0.8, { by: 1.7, gap: 0.4 });
        },
      },
      {
        title: '量不到的池塘',
        say: '这一招能量够不着的距离。[pond]池塘两边各有一棵树，皮尺拉不过去。[c]在岸上随便找一点 C，[de]再找出两条线的中点，量一量，15 米。[ab]那么两棵树，就相距 30 米！[any]换个地方站，中点跟着跑，量出来还是 15 米。',
        draw(s) {
          const g = s.plane({ x: [-5, 35], y: [-2.6, 27], box: [10, 8, 880, 628], axes: false });
          const [P, Q] = [[0, 20], [30, 20]];
          const x = s.num(12, { min: 4, max: 26, step: 1, label: '你站的地方', fmt: (v) => `${Math.round(v)}` });
          const Cc = () => [x.v, 0];
          const D = () => mid(P, Cc());
          const E = () => mid(Q, Cc());
          const pond = g.custom((ctx, { t, P: px, c }) => {
            const [cx, cy] = px([15, 20.8]);
            ctx.fillStyle = c('blue', 0.3);
            ctx.strokeStyle = c('blue', 0.8);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.ellipse(cx, cy, 12.2 * g.u, 5 * g.u, 0, 0, 7);
            ctx.fill();
            ctx.stroke();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = c('blue', 0.6);
            for (let k = 0; k < 3; k++) {
              ctx.beginPath();
              for (let i = -60; i <= 60; i += 6) ctx.lineTo(cx + i + (k - 1) * 90, cy + 46 * (k % 2 ? 1 : -0.6) + 4 * Math.sin(i / 11 + t * 2 + k));
              ctx.stroke();
            }
          });
          s.at(0);
          pond.show(0.4);
          s.at('pond', -0.3);
          const trees = [P, Q].map((p) => { const q = g.P(p); return s.icon('🌳', [q[0], q[1] - 34], { size: 84 }); });
          s.group(trees).pop(0.5, { gap: 0.25 });
          s.group(g.dot(P, { c: 'green', r: 10 }), g.dot(Q, { c: 'green', r: 10 })).show(0.3);
          s.group(g.label('$A$', P, { size: 46, dir: 'left', gap: 26 }), g.label('$B$', Q, { size: 46, dir: 'right', gap: 26 })).show(0.4, { delay: 0.3 });
          const ab = g.line(P, Q, { c: 'pink', w: 7, dash: true });
          ab.draw(1, { delay: 0.8 });
          s.at('c', -0.1);
          const legs = [g.line(Cc, P, { c: 'dim', w: 7 }), g.line(Cc, Q, { c: 'dim', w: 7 })];
          s.group(legs).draw(0.8, { gap: 0.2, delay: 0.4 });
          g.dot(Cc, { c: 'ink', r: 13 }).pop();
          g.label('$C$', Cc, { size: 46, dir: 'right', gap: 24 }).show(0.4);
          s.at('de', -0.1);
          const md = [g.dot(D, { c: 'pink', r: 12 }), g.dot(E, { c: 'pink', r: 12 })];
          s.group(md).pop(0.4, { gap: 0.3 });
          const de = g.line(D, E, { c: 'gold', w: 11 });
          de.draw(0.7, { delay: 0.8 });
          const n = g.label(() => `${Math.round(dist(D(), E()))} 米`, () => mid(D(), E()), { size: 48, c: 'gold', dir: 'down', gap: 16 });
          n.show(0.3, { delay: 1.8 });
          s.at('ab', -0.1);
          s.group(s.label('两棵树之间', [1080, 210], { size: 44, c: 'pink' }), s.tex('\\gold{15}\\times2=\\pink{30}', [1080, 300], { size: 60 })).show(0.4, { gap: 0.4 });
          ab.pulse(0.8, { by: 1.8, delay: 0.8 });
          s.at('any', -0.1);
          x.to(25, 1.5);
          x.to(5, 2, { delay: 1.7 });
          x.to(17, 1.2, { delay: 3.9 });
        },
      },
      {
        title: '梯形也来一遍',
        say: '梯形也有中位线，还是用转半圈的办法。[copy]复制一个，绕着腰的中点转过去，[fit]拼成一个大平行四边形。[sum]它的底边，是上底加下底，3 加 7；[two]中间这条，是两条中位线接起来，也是 10。[so]所以梯形的中位线，等于两底之和的一半，5。',
        draw(s) {
          const g = s.plane({ x: [-0.7, 12.7], y: [-1.35, 7.9], box: [20, 6, 1240, 630], axes: false });
          const V = [[2, 3.4], [0, 0], [7, 0], [5, 3.4]];
          const [M, N] = [[1, 1.7], [6, 1.7]];
          const th = s.num(0);
          const r = (p) => () => spin(p, N, th.v);
          const t1 = g.poly(V, { c: 'violet', w: 6, fill: 0.24 });
          s.at(0);
          t1.draw(0.6);
          const top = g.line(V[0], V[3], { c: 'blue', w: 11 });
          const bot = g.line(V[1], V[2], { c: 'pink', w: 11 });
          const ml = g.line(M, N, { c: 'gold', w: 10 });
          s.at(0.7).group(top, bot).draw(0.5, { gap: 0.2 });
          s.group(g.label('3', mid(V[0], V[3]), { size: 48, c: 'blue', dir: 'up', gap: 12 }), g.label('7', mid(V[1], V[2]), { size: 48, c: 'pink', dir: 'down', gap: 12 })).show(0.3, { gap: 0.3, delay: 0.3 });
          s.at(1.9);
          ml.draw(0.6);
          s.group(g.dot(M, { c: 'ink', r: 11 }), g.dot(N, { c: 'ink', r: 11 })).pop();
          s.at('copy', -0.1);
          const t2 = g.poly(() => V.map((p) => spin(p, N, th.v)), { c: 'violet', w: 6, fill: 0.34 });
          const top2 = g.line(r(V[0]), r(V[3]), { c: 'blue', w: 11 });
          const bot2 = g.line(r(V[1]), r(V[2]), { c: 'pink', w: 11 });
          const ml2 = g.line(r(M), r(N), { c: 'gold', w: 10 });
          s.group(t2, top2, bot2, ml2).show(0.2);
          th.to(-180, Math.max(1.8, s.span('copy', 'fit') - 0.2), { delay: 0.4 });
          s.at('sum', -0.1);
          s.group(bot, top2).pulse(0.8, { by: 1.8, gap: 0.5 });
          g.label('3', [8.5, 0], { size: 48, c: 'blue', dir: 'down', gap: 12 }).show(0.3, { delay: 0.6 });
          s.tex('\\blue{3}+\\pink{7}=10', [640, 90], { size: 58 }).show(0.4, { delay: 1 });
          s.at('two', -0.1);
          s.group(ml, ml2).pulse(0.8, { by: 1.8, gap: 0.5 });
          s.tex('2\\times\\gold{\\text{中位线}}=10', [640, 180], { size: 54 }).show(0.4, { delay: 0.6 });
          s.at('so', 0);
          s.group(t2, top2, bot2, ml2).dim(0.25);
          const five = g.label('5', [3.5, 1.7], { size: 56, c: 'gold', dir: 'up', gap: 10 });
          five.pop(0.5, { delay: 1.2 });
          ml.pulse(0.8, { by: 1.8, delay: 1.4 });
          five.pulse(0.8, { by: 1.3, delay: 2.3 });
        },
      },
      {
        title: '谁在管着里面',
        say: '回到那个乱四边形。[diag]连一条对角线，切成两个三角形。[up]上面这条，是上面三角形的中位线；[low]下面这条，是下面三角形的中位线。[both]它俩都平行于对角线，都是对角线的一半。[so]一组对边平行又相等，不管怎么拖，里面都只能是平行四边形！',
        draw(s) {
          const g = s.plane({ x: frame[0], y: frame[1], box: [20, 10, 880, 626], axes: false });
          const k = s.num(0.12, { min: 0, max: 1, step: 0.01, label: '把顶上的角往里推', fmt: (v) => `${Math.round(v * 100)}%` });
          const D = () => DD(k.v);
          const M = [mid(A, B), mid(B, C), () => mid(C, D()), () => mid(D(), A)];
          const t1 = g.poly(() => [A, D(), C], { c: 'orange', w: 0, fill: 0.3 });
          const t2 = g.poly([A, B, C], { c: 'green', w: 0, fill: 0.3 });
          const E = [[A, B], [B, C], [C, D], [D, A]].map(([p, q]) => g.line(p, q, { c: 'dim', w: 6 }));
          const S = range(4).map((i) => g.line(M[i], M[(i + 1) % 4], { c: 'violet', w: 7 }));
          const dots = [A, B, C, D].map((p) => g.dot(p, { c: 'ink', r: 12 }));
          const md = M.map((p) => g.dot(p, { c: 'pink', r: 11 }));
          s.at(0).group(E, S, dots, md).show(0.4);
          s.at('diag', -0.1);
          const ac = g.line(A, C, { c: 'ink', w: 9, dash: true });
          ac.draw(0.9);
          s.at('up', -0.1);
          t1.show(0.3);
          const hg = g.line(M[2], M[3], { c: 'gold', w: 12 });
          hg.draw(0.6, { delay: 0.5 });
          t1.fill(0.1, 0.4, { delay: 2 });
          s.at('low', -0.1);
          t2.show(0.3);
          const ef = g.line(M[0], M[1], { c: 'gold', w: 12 });
          ef.draw(0.6, { delay: 0.5 });
          t2.fill(0.1, 0.4, { delay: 2 });
          s.at('both', -0.1);
          const ln = (p, q) => dist(p, q).toFixed(1);
          s.group(s.label(`对角线　**${ln(A, C)}**`, [1075, 160], { size: 46 }), s.label(() => `上面　**${ln(M[2](), M[3]())}**`, [1075, 250], { size: 46, c: 'gold' }), s.label(`下面　**${ln(M[0], M[1])}**`, [1075, 340], { size: 46, c: 'gold' })).show(0.4, { gap: 0.4 });
          ac.pulse(0.8, { by: 1.7, delay: 0.5 });
          s.group(hg, ef).pulse(0.8, { by: 1.7, gap: 0.3, delay: 1.3 });
          s.at('so', 0);
          const body = g.poly(() => [M[0], M[1], M[2](), M[3]()], { c: 'violet', w: 0, fill: 0.4 });
          body.show(0.4);
          s.at('so', 1);
          k.to(1, 2.2);
          k.to(0, 2, { delay: 2.4 });
          k.to(0.2, 0.8, { delay: 4.5 });
        },
      },
    ],
  };
};
