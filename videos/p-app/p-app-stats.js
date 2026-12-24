// 统计图
// 核心画面：同一组数，先围成直条，再点成折线，最后首尾相接卷成一个圆
export default ({ PI, range, lerp, clamp, rnd }) => {
  const V = [3, 4, 3, 8, 6]; // 周一到周五借出的本数，共 24
  const DAY = ['周一', '周二', '周三', '周四', '周五'];
  const CS = ['violet', 'blue', 'green', 'gold', 'pink'];
  const BASE = 550;
  const U = 54; // 一本书多高
  const bx = (i) => 250 + i * 195;
  const own = V.flatMap((v, d) => range(v).map((j) => [d, j]));
  const axis = (s) => s.line([140, BASE], [1140, BASE], { c: 'dim', w: 4 });
  const names = (s) => DAY.map((t, i) => s.label(t, [bx(i), BASE + 36], { size: 36, c: CS[i] }));
  const bar = (s, i, k = 1) => s.rect(bx(i) - 50, () => BASE - V[i] * U * (typeof k === 'number' ? k : k.v), 100, () => V[i] * U * (typeof k === 'number' ? k : k.v), { c: CS[i], fill: 0.4, w: 4, glow: 0 });
  /** 广告里的两根柱子；from 是竖轴起点 */
  const ad = (s, from) => {
    const H = 440;
    const y0 = 560;
    const h = (v) => Math.max(0, ((v - from()) / (100 - from())) * H);
    return {
      H, y0, h,
      bars: [[99, 380, 'red'], [97, 700, 'blue']].map(([v, x, c]) => s.rect(x, () => y0 - h(v), 170, () => h(v), { c, fill: 0.5, w: 4, glow: 0 })),
      names: [s.label('红牌', [465, y0 + 38], { size: 42, c: 'red' }), s.label('蓝牌', [785, y0 + 38], { size: 42, c: 'blue' })],
      floor: s.line([260, y0], [990, y0], { c: 'dim', w: 4 }),
    };
  };

  return {
    scenes: [
      {
        title: '看着差好多',
        say: '两种电池，哪一种更耐用？[ad]广告上是这么画的：[b]蓝牌只有这么矮，[r]红牌一下子窜上去，足足有它的三倍高！[q]红牌真有那么厉害吗？先别急着掏钱。',
        draw(s) {
          const a = ad(s, () => 96);
          s.at(0);
          s.group(s.icon('🔋', [500, 250], { size: 170 }), s.icon('🔋', [780, 250], { size: 170 })).pop(0.5, { gap: 0.2 }).hide(0.3, { delay: 2.4 });
          s.at('ad', 0.2).group(a.floor, a.names).show(0.4);
          const ti = s.label('电池能用多久', [625, 60], { size: 50, c: 'dim' });
          ti.show();
          s.at('b');
          a.bars[1].pop(0.6);
          s.at('r');
          a.bars[0].pop(0.6);
          const mark = range(3).map((i) => s.line([560, 560 - (i + 1) * 110], [600, 560 - (i + 1) * 110], { c: 'red', w: 4 }));
          s.group(mark).draw(0.3, { gap: 0.25, delay: 0.7 });
          s.group(range(3).map((i) => s.label(`${i + 1} 倍`, [612, 560 - (i + 1) * 110], { size: 32, c: 'red', dir: 'right', gap: 0 }))).show(0.3, { gap: 0.25, delay: 0.7 });
          s.at('q');
          s.label('?', [1090, 300], { size: 150, c: 'pink' }).pop();
        },
        ask: { q: '看了这张图，能说红牌电池用的时间是蓝牌的 3 倍吗？', options: ['能，柱子就是 3 倍高', '还不能，图上没写竖轴的数'], answer: 1, why: '柱子的高矮，要配上竖轴的数才算数。这张图缺了点东西，最后我们再来拆穿它。' },
      },
      {
        title: '排好队',
        say: '先看看图是怎么来的。图书角一周借出了好多书，[mess]随手一记，乱成一团。[sort]按星期几排好队，[num]3、4、3、8、6，一共 24 本。[bar]每一列画成一根直条，就是条形图。[see]哪天借得最多？一眼就看到，周四！',
        draw(s) {
          // 先排成 8×3 的格子，打乱次序，再各自歪一点，免得字压着字
          const R = rnd(5);
          const slot = range(24).map((i) => [i, R()]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
          const messy = slot.map((k) => [200 + (k % 8) * 125 + (R() - 0.5) * 60, 130 + Math.floor(k / 8) * 150 + (R() - 0.5) * 90]);
          const dots = s.swarm(24, { shape: 'text', r: 21, c: 'ink', text: (i) => '一二三四五'[own[i][0]], layout: (i) => messy[i] });
          range(5).forEach((d) => dots.paintOnly((i) => own[i][0] === d, CS[d], 0));
          s.at('mess', -1.6);
          s.at(0.2);
          dots.pour(2.2);
          s.at('mess');
          dots.pulse(0.8, { by: 1.25 });
          s.at('sort');
          dots.arrange((i) => [bx(own[i][0]), BASE - 27 - own[i][1] * U], 1, { gap: 0.04 });
          s.group(axis(s), names(s)).show(0.4, { gap: 0.08, delay: 0.3 });
          s.at('num');
          const ns = V.map((v, i) => s.label(String(v), [bx(i), BASE - v * U - 34], { size: 48, c: CS[i] }));
          s.group(ns).pop(0.4, { gap: 0.36 });
          s.at('bar');
          const bs = V.map((_, i) => bar(s, i));
          s.group(bs).draw(0.7, { gap: 0.18 });
          s.at('see');
          s.group(bs.filter((_, i) => i !== 3)).dim(0.35);
          bs[3].pulse(1, { by: 2 });
          ns[3].pulse(1, { by: 1.4 });
          s.label('最多', [bx(3) - 130, BASE - 8 * U - 6], { size: 48, c: 'gold' }).pop();
        },
      },
      {
        title: '连成折线',
        say: '换个问题：这几天借的书，是在变多，还是变少？[dot]在每根直条顶上点一个点，[gone]直条收走，[line]再把点连起来，就成了折线图。[up]线往上，是变多；[down]线往下，是变少；[steep]线越陡，变得越快。周三到周四，一下多了 5 本！',
        draw(s) {
          const bs = V.map((_, i) => bar(s, i));
          s.at(0).group(axis(s), names(s), bs).show(0.4);
          const P = V.map((v, i) => [bx(i), BASE - v * U]);
          const seg = range(4).map((i) => s.line(P[i], P[i + 1], { c: 'ink', w: 7 }));
          s.at('dot');
          const ds = P.map((p, i) => s.dot(p, { r: 14, c: CS[i], label: String(V[i]), dir: 'up', lab: { size: 44 } }));
          s.group(ds).pop(0.4, { gap: 0.14 });
          s.at('gone');
          s.group(bs).hide(0.6);
          s.at('line');
          s.stagger(seg, 0.4, (q) => q.draw(0.45));
          s.at('up', 0.2);
          seg[0].color('green');
          seg[0].signal(0.7);
          seg[2].color('green');
          seg[2].signal(0.7, { delay: 0.3 });
          s.at('down', 0.2);
          s.group(seg[1], seg[3]).color('pink');
          s.group(seg[1], seg[3]).signal(0.7, { gap: 0.3 });
          s.at('steep');
          s.group(seg[0], seg[1], seg[3]).dim(0.3);
          seg[2].pulse(1.2, { by: 2.2 });
          s.wait(1.6);
          const tri = [s.line([bx(2), P[2][1]], [bx(3), P[2][1]], { c: 'green', w: 4, dash: true }), s.line([bx(3), P[2][1]], [bx(3), P[3][1] + 18], { c: 'green', w: 4, dash: true })];
          s.group(tri).show(0.4);
          s.label('多 5 本', [bx(3) + 18, (P[2][1] + P[3][1]) / 2 + 40], { size: 46, c: 'green', dir: 'right', gap: 0 }).pop();
        },
      },
      {
        title: '卷成一个圆',
        say: '再换个问题：周四借的，占全部的多少？[join]把五根直条放倒，首尾接起来，这一长条就是全部 24 本。[curl]把它卷成一个圈，[pie]中间填满，就是扇形图。[all]整个圆是全部，[third]周四这一块最大，正好占了三分之一。',
        draw(s) {
          const st = V.map((_, i) => V.slice(0, i).reduce((a, b) => a + b, 0));
          const mv = range(5).map(() => s.num(0));
          const e = s.num(0);
          const f = s.num(0);
          const u = 42; // 接成长条后一本书多宽
          const cx = 640;
          const at = (b, off) => {
            const kap = (2 * PI * e.v) / (24 * u) + 1e-6;
            const z = lerp(1, 1.55, e.v);
            const q = kap * (b - 12) * u;
            const R = z / kap;
            const yb = lerp(380, 575, e.v);
            const d = Math.min(off, R);
            return [cx + (R - d) * Math.sin(q), yb - R + (R - d) * Math.cos(q)];
          };
          const thick = () => lerp(lerp(84, 70, e.v), (1.55 * 24 * u) / (2 * PI), f.v);
          const M = 40;
          // 直条放倒：从竖着的矩形转成横着的一段
          const piece = V.map((v, i) => s.poly(() => {
            const m = mv[i].v;
            const th = thick();
            const target = [...range(M + 1).map((j) => at(st[i] + (v * j) / M, 0)), ...range(M + 1).map((j) => at(st[i] + (v * (M - j)) / M, th))];
            if (m >= 1) return target;
            const a = (m * PI) / 2;
            const c0 = [bx(i), BASE - (v * U) / 2];
            const c1 = [cx + (st[i] + v / 2 - 12) * u, 380 - 42];
            const c = [lerp(c0[0], c1[0], m), lerp(c0[1], c1[1], m)];
            const L = lerp(v * U, v * u, m) / 2;
            const w = lerp(50, 42, m);
            const rot = (x, y) => [c[0] + x * Math.sin(a) + y * Math.cos(a), c[1] - x * Math.cos(a) + y * Math.sin(a)];
            return [...range(M + 1).map((j) => rot(lerp(-L, L, j / M), w)), ...range(M + 1).map((j) => rot(lerp(L, -L, j / M), -w))];
          }, { c: CS[i], fill: 0.42, w: 4, glow: 0 }));
          const lab = V.map((v, i) => s.label(`${DAY[i]} **${v}**`, () => at(st[i] + v / 2, lerp(thick() / 2, thick() * 0.42, f.v)), { size: 32 }));
          const ax = [axis(s), ...names(s)];
          s.at(0).group(ax, piece).show(0.4);
          s.at('join', -0.3).group(ax).hide(0.4);
          s.at('join');
          s.stagger(range(5), 0.32, (i) => mv[i].to(1, 0.9));
          s.at('join', 2.6).group(lab).show(0.4, { gap: 0.08 });
          const br = s.label('一共 24 本', [640, 250], { size: 48 });
          br.show(0.5, { delay: 0.6 });
          s.at('curl', -0.2);
          br.hide(0.3);
          e.to(1, 2);
          s.at('pie', 0.2);
          f.to(1, 1.1);
          s.at('all');
          const ring = s.circle([640, 575 - (1.55 * 24 * u) / (2 * PI)], (1.55 * 24 * u) / (2 * PI) + 14, { c: 'ink', w: 5 });
          ring.draw(1);
          s.at('third');
          ring.hide(0.4);
          s.group(piece.filter((_, i) => i !== 3)).dim(0.35);
          piece[3].pulse(1, { by: 2.2 });
          s.tex('\\gold{\\frac{8}{24}=\\frac13}', [1090, 200], { size: 72 }).pop(0.5, { delay: 0.5 });
        },
      },
      {
        title: '各有各的本事',
        say: '同一组数，三种画法，各有各的本事。[a]比谁多谁少，用条形图；[b]看怎么变化，用折线图；[c]看占了多少，用扇形图。[tree]比如小树苗，每个月量一次身高，想看它长得快不快？[pick]当然是折线图。',
        draw(s) {
          const cx = [230, 640, 1050];
          const y0 = 330;
          const box = cx.map((x, i) => s.panel(x - 180, 60, 360, 400, { c: ['blue', 'green', 'gold'][i] }));
          s.at(0).group(box).show(0.4, { gap: 0.15 });
          const h = (v) => v * 27;
          const mini = V.map((v, i) => s.rect(cx[0] - 145 + i * 60, y0 - h(v), 48, h(v), { c: CS[i], fill: 0.45, w: 3, glow: 0 }));
          const P = V.map((v, i) => [cx[1] - 130 + i * 65, y0 - h(v)]);
          const ln = s.path(P, { c: 'ink', w: 6 });
          const dt = P.map((p, i) => s.dot(p, { r: 9, c: CS[i] }));
          let t = -PI / 2;
          const pie = V.map((v, i) => {
            const t1 = t + (v / 24) * 2 * PI;
            const q = s.sector([cx[2], 222], 118, t, t1, { c: CS[i], fill: 0.45, w: 3 });
            t = t1;
            return q;
          });
          const tt = ['条形图', '折线图', '扇形图'].map((n, i) => s.label(n, [cx[i], 372], { size: 42 }));
          const ww = ['谁多谁少', '怎么变化', '占了多少'].map((n, i) => s.label(n, [cx[i], 425], { size: 38, c: ['blue', 'green', 'gold'][i] }));
          s.at('a').group(mini).draw(0.4, { gap: 0.08 });
          s.group(tt[0], ww[0]).show();
          s.at('b');
          ln.draw(1);
          s.group(dt).pop(0.3, { gap: 0.16 });
          s.group(tt[1], ww[1]).show();
          s.at('c').group(pie).pop(0.4, { gap: 0.1 });
          s.group(tt[2], ww[2]).show();
          s.at('tree');
          const kk = [20, 26, 35, 47, 50];
          s.stagger(kk, 0.4, (v, i) => s.icon('🌱', [400 + i * 120, 600 - v * 0.9], { size: v * 1.9 }).pop(0.4));
          s.at('pick');
          s.group(box[0], box[2], mini, pie, tt[0], tt[2], ww[0], ww[2]).dim(0.2);
          s.path(kk.map((v, i) => [400 + i * 120, 582 - v * 1.85]), { c: 'green', w: 5 }).draw(1);
        },
        ask: { q: '小明想知道：零花钱里，买零食占了多大一块。画哪种图最合适？', options: ['条形图', '折线图', '扇形图'], answer: 2, why: '问的是“占了多少”，要看部分和整体，整个圆正好代表全部的零花钱。' },
      },
      {
        title: '拆穿那张广告',
        say: '现在回头看那张广告。[ax]把藏起来的竖轴找出来，它竟然是从 96 开始的！[pull]拉回到 0 看看，[same]两根柱子几乎一样高。红牌 99 小时，蓝牌 97 小时，只差 2 小时。[fin]所以看图先看轴：从几开始，一格代表几，再看柱子有多高。',
        draw(s) {
          const from = s.num(96, { min: 0, max: 96, step: 4, label: '竖轴从几开始', fmt: (v) => String(Math.round(v)) });
          const a = ad(s, () => from.v);
          s.at(0).group(a.floor, a.names, a.bars).show(0.4);
          const yx = s.arrow([260, a.y0], [260, 80], { c: 'gold', w: 5 });
          const ticks = range(5).map((i) => [
            s.line([250, a.y0 - (i * a.H) / 4], [990, a.y0 - (i * a.H) / 4], { c: 'faint', w: 2, glow: 0 }),
            s.label(() => String(+(from.v + ((100 - from.v) * i) / 4).toFixed(0)), [236, a.y0 - (i * a.H) / 4], { size: 36, c: i ? 'gold' : 'pink', dir: 'right', gap: -70 }),
          ]);
          s.at('ax');
          yx.draw(0.8);
          s.group(ticks).show(0.4, { gap: 0.1, delay: 0.5 });
          s.wait(2);
          ticks[0][1].pulse(1, { by: 1.8 });
          s.at('pull');
          from.to(0, 2.6);
          const v1 = s.label('**99** 小时', () => [465, a.y0 - a.h(99) - 36], { size: 42, c: 'red' });
          const v2 = s.label('**97** 小时', () => [785, a.y0 - a.h(97) - 36], { size: 42, c: 'blue' });
          s.at('same', 1.4);
          v1.show();
          v2.show(0.5, { delay: 1 });
          s.at('fin');
          yx.pulse(1, { by: 2 });
          ticks[0][1].pulse(1, { by: 1.8, delay: 0.8 });
          s.label('先看轴', [1120, 250], { size: 52, c: 'gold' }).pop();
          s.label('再看柱', [1120, 340], { size: 52 }).pop(0.5, { delay: 2.2 });
        },
      },
    ],
  };
};
