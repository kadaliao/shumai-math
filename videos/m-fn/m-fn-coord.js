// 平面直角坐标系
// 核心画面：“离旗杆 5 步”是一整圈；往东几步是一条竖线，往北几步是一条横线，两条线一碰头，才钉住一个点
export default ({ PI, range, lerp }) => {
  const U = 50;
  const O = [640, 325];
  const X = 'blue';
  const Y = 'pink';
  const n1 = (v) => +v.toFixed(1) || 0;
  const pair = (x, y) => `$(\\blue{${n1(x)}},\\pink{${n1(y)}})$`;
  const mixP = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

  // 整个操场就是坐标平面：旗杆在原点，一步是一个单位
  const yard = (s) => s.plane({ x: [-12, 12], y: [-6, 6], box: [O[0] - 12 * U, O[1] - 6 * U, 24 * U, 12 * U], equal: true, ticks: false, xstep: 1, ystep: 1 });
  const nums = (g, o = {}) => g.custom((ctx, { P, c, p }) => {
    ctx.fillStyle = c('dim', p);
    ctx.font = '26px KaTeX_Main, serif';
    const t = (v) => String(v).replace('-', '−');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of range(-10, 11)) if (v && !(o.skipX || []).includes(v)) ctx.fillText(t(v), P([v, 0])[0], P([v, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of range(-5, 6)) if (v && !(o.skipY || []).includes(v)) ctx.fillText(t(v), P([0, v])[0] - 9, P([0, v])[1]);
  });
  const names = (g) => [g.label('$x$', [11.7, 0], { dir: 'down', size: 38, c: X, gap: 6 }), g.label('$y$', [0, 5.85], { dir: 'left', size: 36, c: Y, gap: 14 })];
  const flag = (s, at = O) => s.custom((ctx, { c }) => {
    ctx.lineCap = 'round';
    ctx.strokeStyle = c('ink');
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(at[0], at[1]);
    ctx.lineTo(at[0], at[1] - 74);
    ctx.stroke();
    ctx.fillStyle = c('red');
    ctx.beginPath();
    ctx.moveTo(at[0] + 2, at[1] - 74);
    ctx.lineTo(at[0] + 48, at[1] - 57);
    ctx.lineTo(at[0] + 2, at[1] - 40);
    ctx.fill();
    ctx.fillStyle = c('ink');
    ctx.beginPath();
    ctx.arc(at[0], at[1], 8, 0, 7);
    ctx.fill();
  });

  return {
    scenes: [
      {
        title: '只记了一句话',
        say: '五年前，你在操场上埋了一个时间胶囊，只记下一句话：[note]离旗杆 5 步。[walk]从旗杆走出 5 步，挖！没有。[more]换个方向，再挖，还是没有。[ring]原来离旗杆 5 步的地方，是整整一圈。[q]要把它钉死在一个点上，该怎么记？',
        draw(s) {
          const R = 5 * U;
          const a = s.num(-0.35);
          const tip = (k = 5) => () => [O[0] + k * U * Math.cos(a.v), O[1] + k * U * Math.sin(a.v)];
          const pole = flag(s);
          s.at(0);
          pole.show(0.5);
          const gift = s.icon('🎁', [1000, 200], { size: 96 });
          s.at(0.5);
          gift.pop(0.6);
          s.at('note', -0.5);
          gift.scale(0.2, 0.5);
          gift.hide(0.5);
          s.at('note');
          s.label('离旗杆 **5** 步', [1065, 110], { size: 48, c: 'gold' }).write(0.8);
          s.at('walk');
          const len = s.num(0);
          const rope = s.line(O, () => [O[0] + len.v * Math.cos(a.v), O[1] + len.v * Math.sin(a.v)], { c: 'gold', w: 6 });
          rope.show(0.1);
          len.to(R, 1.1);
          const feet = range(1, 6).map((k) => s.dot(tip(k), { c: 'gold', r: 8 }));
          s.group(feet).pop(0.25, { gap: 0.2 });
          const bad = (ang) => s.label('✕', [O[0] + R * Math.cos(ang), O[1] + R * Math.sin(ang)], { size: 50, c: 'red', weight: 700 });
          s.at('walk', 1.35);
          bad(-0.35).pop(0.4);
          s.at('more');
          a.to(-1.25, 0.6);
          s.wait(0.65);
          bad(-1.25).pop(0.4);
          s.wait(0.45);
          a.to(-2.5, 0.6);
          s.wait(0.65);
          bad(-2.5).pop(0.4);
          s.at('ring');
          const t0 = -2.5;
          const ring = s.path(() => range(121).map((i) => {
            const t = lerp(t0, Math.min(a.v, t0), i / 120);
            return [O[0] + R * Math.cos(t), O[1] + R * Math.sin(t)];
          }), { c: 'gold', w: 5 });
          ring.show(0.1);
          a.to(t0 - 2 * PI, 2.2, { ease: 'io' });
          s.at('q');
          s.group(range(12).map((i) => s.label('?', [O[0] + (R + 48) * Math.cos((i * PI) / 6 + 0.26), O[1] + (R + 40) * Math.sin((i * PI) / 6 + 0.26)], { size: 44, c: 'gold', weight: 700 }))).pop(0.4, { gap: 0.09 });
        },
        ask: { q: '想让别人一次就挖到，最少要写下几个数？', options: ['1 个就够', '2 个', '4 个，东南西北各一个'], answer: 1, why: '一个数只能圈出一条线。再来一个数，圈出第二条线，两条线才会碰出一个点。' },
      },
      {
        title: '两条线一碰头',
        say: '换一种记法。从旗杆出发，[e]往东 3 步：符合的地方是一条竖线，还是太多。[n]再加一条，往北 4 步：又是一条横线。[x]两条线一碰头，只剩一个点！[axes]把东西、南北两条路画成数轴，[tag]就有了平面直角坐标系。[name]这个点叫{$(3,4)$|三，四}：横的写前面，竖的写后面。',
        draw(s) {
          const g = yard(s);
          const num = nums(g, { skipX: [3], skipY: [4] });
          const ring = g.circle([0, 0], 5, { c: 'gold', w: 4 });
          s.at(0);
          ring.show(0.4);
          const pole = flag(s);
          pole.show(0.3);
          const x = s.num(0);
          const y = s.num(0);
          const vx = g.line(() => [x.v, -5.8], () => [x.v, 5.8], { c: X, w: 6 });
          const hy = g.line(() => [-11.6, y.v], () => [11.6, y.v], { c: Y, w: 6 });
          s.at('e', -0.3);
          ring.dim(0.35);
          vx.show(0.3);
          s.at('e');
          x.to(3, 1);
          const le = g.label('往东 3 步', [3, -4.6], { dir: 'right', size: 42, c: X, gap: 18 });
          le.show(0.5, { delay: 0.8 });
          vx.signal(1.2, { delay: 1.6 });
          s.at('n', -0.2);
          hy.show(0.3);
          s.at('n', 0.2);
          y.to(4, 1);
          const ln = g.label('往北 4 步', [-8, 4], { dir: 'up', size: 42, c: Y, gap: 12 });
          ln.show(0.5, { delay: 0.9 });
          s.at('x');
          const p = g.dot([3, 4], { c: 'gold', r: 15 });
          p.pop(0.5);
          p.pulse(0.9, { by: 1.8, delay: 0.5 });
          s.at('axes');
          s.group(le, ln).hide(0.3);
          s.group(vx, hy).dim(0.3);
          ring.hide(0.4);
          g.draw(1.1);
          num.draw(1);
          s.at('axes', 0.9);
          s.group(names(g)).show();
          s.at('tag');
          pole.hide(0.4);
          g.dot([0, 0], { c: 'ink', r: 9 }).pop(0.4);
          g.label('原点 $O$', [-1.95, -1.4], { size: 36 }).show(0.4);
          s.at('name');
          s.group(vx, hy).hide(0.4);
          const dx = g.line([3, 0], [3, 4], { c: Y, w: 5, dash: true });
          const dy = g.line([0, 4], [3, 4], { c: X, w: 5, dash: true });
          s.group(dx, dy).draw(0.6);
          g.label('3', [3, 0], { dir: 'down', size: 40, c: X, gap: 4, weight: 700 }).pop(0.4);
          g.label('4', [0, 4], { dir: 'left', size: 40, c: Y, gap: 10, weight: 700 }).pop(0.4, { delay: 0.3 });
          const nm = g.label('$(\\p{a}{3},\\p{b}{4})$', [3, 4], { dir: 'ur', size: 62, gap: 14 });
          nm.show(0.4);
          nm.part('a').color(X);
          nm.part('b').color(Y);
          s.at('name', 1.7);
          nm.part('a').pulse(0.7, { by: 1.4 });
          nm.part('b').pulse(0.7, { by: 1.4, delay: 0.9 });
        },
      },
      {
        title: '写反了会怎样',
        say: '顺序能不能换？[three]先横着走 3，再竖着走 4，挖到了。[four]要是写成{$(4,3)$|四，三}，就得先横着走 4，再竖着走 3，[wrong]挖空了！[both]同样两个数，换个顺序，就是另一个点。',
        draw(s) {
          const g = yard(s);
          s.at(0);
          g.show(0.4);
          nums(g).show(0.4);
          s.group(names(g)).show(0.4);
          const pole = flag(s);
          pole.show(0.3);
          // 沿着“先横后竖”的折线走过去
          const go = (x, y, col, dur) => {
            const k = s.num(0);
            const me = () => {
              const d = k.v * (x + y);
              return d <= x ? [d, 0] : [x, d - x];
            };
            const h = g.line([0, 0], () => [Math.min(k.v * (x + y), x), 0], { c: X, w: 8 });
            const v = g.line([x, 0], () => (k.v * (x + y) < x ? [x, 0] : me()), { c: Y, w: 8 });
            const d = g.dot(me, { c: col, r: 15 });
            h.show(0.05);
            v.show(0.05, { delay: (dur * x) / (x + y) });
            d.pop(0.3);
            k.to(1, dur, { ease: 'lin' });
            return { h, v, d };
          };
          s.at('three');
          const a = go(3, 4, 'gold', s.span('three', 'four') - 1.1);
          s.at('four', -1);
          s.icon('🎁', [O[0] + 3 * U, O[1] - 4 * U - 46], { size: 66 }).pop(0.5);
          const la = g.label(pair(3, 4), [3, 4], { dir: 'left', size: 46, gap: 24 });
          la.show(0.4);
          s.at('four');
          s.group(a.h, a.v).dim(0.3);
          s.at('four', 0.9);
          const b = go(4, 3, 'red', s.span('four', 'wrong') - 1.1);
          const lb = g.label(pair(4, 3), [4, 3], { dir: 'right', size: 46, gap: 26 });
          s.at('four', 0.5);
          lb.show(0.4);
          s.at('wrong');
          b.d.hide(0.2);
          g.label('✕', [4, 3], { size: 60, c: 'red', weight: 700 }).pop(0.5);
          s.at('both');
          const ln = g.label('$\\ne$', [-6, -3], { size: 72, c: 'ink' });
          const ca = g.label(pair(3, 4), [-8.8, -3], { size: 72 });
          const cb = g.label(pair(4, 3), [-3.2, -3], { size: 72 });
          ca.show(0.4);
          cb.show(0.4, { delay: 0.4 });
          ln.pop(0.5, { delay: 0.8 });
          a.d.pulse(0.8, { by: 1.6, delay: 1.2 });
        },
        ask: { q: '要是胶囊埋在旗杆**往西** 3 步、往北 4 步，用哪两个数来记？', options: ['$(3,4)$，反正都是 3 步和 4 步', '$(-3,4)$', '$(3,-4)$'], answer: 1, why: '东西方向归横坐标管。往西和往东相反，横坐标就用负数，往北还是正的 4。' },
      },
      {
        title: '翻过竖轴',
        say: ['跟数轴一样，反方向就用负数。[go]让点一直往左走：3，2，1，[zero]踩在竖轴上，横坐标是 0；[neg]翻过去，就成了负的。', '[quad]两条轴把平面切成四块，叫四个象限，[signs]每一块的正负号都不一样。[mirror]再看{$(3,4)$|三，四}和{$(-3,4)$|负三，四}，隔着竖轴照镜子：高低不变，只有横坐标变号。'],
        draw(s) {
          const g = yard(s);
          const sx = [1, -1, -1, 1];
          const sy = [1, 1, -1, -1];
          const cs = ['gold', 'violet', 'green', 'orange'];
          const zones = cs.map((c, i) => g.poly([[0, 0], [11.8 * sx[i], 0], [11.8 * sx[i], 5.8 * sy[i]], [0, 5.8 * sy[i]]], { c, w: 0, fill: 0.13 }));
          s.at(0);
          g.show(0.4);
          nums(g).show(0.4);
          s.group(names(g)).show(0.4);
          const x = s.num(3, { min: -5, max: 5, step: 0.5, label: '横坐标', fmt: (v) => String(n1(v)).replace('-', '−') });
          const me = () => [x.v, 4];
          const im = () => [-x.v, 4];
          const drop = g.line(() => [x.v, 0], me, { c: Y, w: 5, dash: true });
          const run = g.line([0, 0], () => [x.v, 0], { c: X, w: 9 });
          const tie = g.line(me, im, { c: 'ink', w: 3, dash: true });
          const ghost = g.dot(im, { c: 'ink', r: 13 });
          const d = g.dot(me, { c: 'gold', r: 16 });
          // 点靠近竖轴时，名字往右让一让，别压在轴上
          const name = g.label(() => pair(x.v, 4), () => [x.v + 1.7 * Math.exp(-((x.v / 1.3) ** 2)), 4], { dir: 'up', size: 48, gap: 11 });
          s.at(0.3).group(run, drop, d, name).show(0.4);
          s.at('go');
          x.to(0, s.span('go', 'zero') + 0.3, { ease: 'lin' });
          s.at('zero', 0.4);
          name.pulse(0.8, { by: 1.25 });
          s.at('neg');
          x.to(-3, 1.6);
          name.pulse(0.8, { by: 1.25, delay: 1.5 });
          s.at('quad');
          s.group(zones).show(0.4, { gap: 0.3 });
          const at = range(4).map((i) => [8 * sx[i], i < 2 ? 2.7 : -2.3]);
          s.group(['第一象限', '第二象限', '第三象限', '第四象限'].map((t, i) => g.label(t, at[i], { size: 36, c: cs[i] }))).show(0.4, { gap: 0.3 });
          s.at('signs');
          s.group(range(4).map((i) => g.label(`$(\\blue{${sx[i] > 0 ? '+' : '-'}},\\pink{${sy[i] > 0 ? '+' : '-'}})$`, [at[i][0], at[i][1] - 1.1], { size: 50 }))).pop(0.4, { gap: 0.35 });
          s.at('mirror');
          const gn = g.label(() => (Math.abs(x.v) < 1.7 ? '' : pair(-x.v, 4)), im, { dir: 'up', size: 48, gap: 11 });
          s.group(ghost, gn).show(0.4);
          tie.draw(0.8);
          s.wait(2.6);
          x.to(-4.5, 1.1);
          s.wait(1.2);
          x.to(-3, 1);
        },
      },
      {
        title: '离哪条轴远',
        say: '有个地方特别容易上当。[p]点{$(-5,3)$|负五，三}，离横轴有多远？[d1]从横轴往上数，3 步，看的是纵坐标。[d2]离竖轴呢？5 步，才是看横坐标。[abs]而且坐标可以是负 5，距离只能是 5。',
        draw(s) {
          const g = yard(s);
          s.at(0);
          g.show(0.4);
          nums(g).show(0.4);
          s.group(names(g)).show(0.4);
          const P = [-5, 3];
          const xax = g.line([-11.8, 0], [11.8, 0], { c: 'ink', w: 7 });
          const yax = g.line([0, -5.8], [0, 5.8], { c: 'ink', w: 7 });
          const v = g.line([-5, 0], P, { c: Y, w: 9 });
          const h = g.line([0, 3], P, { c: X, w: 9 });
          const d = g.dot(P, { c: 'gold', r: 17 });
          s.at('p', -0.6);
          d.pop(0.5);
          s.at('p');
          g.label(pair(...P), P, { dir: 'ul', size: 62, gap: 14 }).show(0.4);
          s.at('p', 1.6);
          xax.draw(0.6);
          s.at('d1');
          v.draw(1);
          s.group(range(1, 3).map((k) => g.line([-5.3, k], [-4.7, k], { c: Y, w: 5 }))).draw(0.2, { gap: 0.3 });
          g.label('到横轴 **3**', [-5, 1.5], { dir: 'left', size: 44, c: Y, gap: 24 }).show(0.4, { delay: 0.8 });
          s.at('d2', -0.2);
          xax.hide(0.4);
          yax.draw(0.6);
          s.at('d2', 0.6);
          h.draw(1);
          s.group(range(1, 5).map((k) => g.line([-k, 2.7], [-k, 3.3], { c: X, w: 5 }))).draw(0.2, { gap: 0.18 });
          g.label('到竖轴 **5**', [-2.4, 3], { dir: 'up', size: 44, c: X, gap: 18 }).show(0.4, { delay: 0.8 });
          s.at('abs', -0.3);
          yax.hide(0.4);
          s.at('abs');
          const t = s.table([['坐标', '$-5$', '$3$'], ['距离', '$5$', '$3$']], { at: [1000, 170], cell: [130, 88], lab: { size: 46 }, color: (i, j) => ['ink', X, Y][j] });
          t.show(0.5);
          s.wait(0.9);
          t.cell(0, 1).pulse(0.7, { by: 1.4 });
          t.cell(1, 1).pulse(0.7, { by: 1.4, delay: 0.9 });
          t.cell(1, 1).fill(X, 0.4, { delay: 0.9 });
        },
      },
      {
        title: '整个搬走',
        say: '最后，把一整架纸飞机搬走。[right]往右 5 步，每个点的横坐标都加 5；[down]往下 2 步，纵坐标都减 2。[all]不管它有几个角，改法全一样。[back]回到操场：一个数，只圈出一条线；[nail]两个数，才钉得住一个点。',
        draw(s) {
          const g = yard(s);
          s.at(0);
          g.show(0.4);
          nums(g, { skipY: [-2] }).show(0.4);
          s.group(names(g)).show(0.4);
          const x = s.num(0);
          const y = s.num(0);
          const V = [[-8, 3], [-4, 5], [-7, 1], [-6.5, 3]];
          const at = (i) => () => [V[i][0] + x.v, V[i][1] + y.v];
          const old = g.poly(V, { c: 'dim', w: 3, dash: true });
          const body = g.poly(V.map((_, i) => at(i)), { c: 'gold', w: 5, fill: 0.25 });
          const fold = g.line(at(3), at(1), { c: 'gold', w: 4 });
          s.at(0.2).group(body, fold).draw(0.8);
          const lab = (i, dir, gap) => g.label(() => pair(...at(i)()), at(i), { dir, size: 44, gap });
          const D = [0, 1, 2].map((i) => g.dot(at(i), { c: 'ink', r: 9 }));
          const L = [lab(0, 'up', 26), lab(1, 'right', 18), lab(2, 'down', 1)];
          s.at(0.8).group(D, L).show(0.4, { gap: 0.1 });
          s.at('right');
          old.show(0.3);
          x.to(5, 1.6);
          const r1 = s.label('横坐标 $+5$', [230, 520], { size: 46, c: X });
          r1.show(0.4, { delay: 0.8 });
          s.at('down');
          y.to(-2, 1.4);
          const r2 = s.label('纵坐标 $-2$', [230, 585], { size: 46, c: Y });
          r2.show(0.4, { delay: 0.6 });
          s.at('all');
          const tr = [0, 1, 2].map((i) => g.arrow(V[i], () => mixP(V[i], at(i)(), 0.93), { c: 'green', w: 4 }));
          s.group(tr).draw(0.9, { gap: 0.2 });
          s.at('back', -0.3).group(old, body, fold, L, D, r1, r2, tr).hide(0.4);
          s.at('back');
          const ring = g.circle([0, 0], 5, { c: 'gold', w: 5 });
          flag(s).show(0.3);
          ring.draw(1.3);
          s.at('nail', -0.2);
          ring.dim(0.4);
          const v = g.line([3, -5.8], [3, 5.8], { c: X, w: 6 });
          const h = g.line([-11.6, 4], [11.6, 4], { c: Y, w: 6 });
          s.group(v, h).draw(0.7, { gap: 0.3 });
          s.at('nail', 0.9);
          s.icon('🎁', [O[0] + 3 * U, O[1] - 4 * U], { size: 84 }).pop(0.6);
          g.label(pair(3, 4), [3.7, 4], { dir: 'dr', size: 60, gap: 14 }).show(0.4);
        },
      },
    ],
  };
};
