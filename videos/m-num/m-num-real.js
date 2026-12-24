// 平方根与实数
// 核心画面：两个单位正方形剪拼成面积 2 的正方形，把它的边转到数轴上，一层层放大，永远踩不到刻度
export default ({ PI, range, lerp, clamp }) => {
  const R2 = Math.SQRT2;
  return {
    scenes: [
      {
        title: '缺了一个数',
        say: '面积是 1 的正方形，[s1]边长是 1；面积是 4 的，[s4]边长是 2。[s2]那面积正好是 2 的正方形，边长是多少？[mid]1 和 2 的正中间，1.5？[test]1.5 乘 1.5，是 2.25，大了。[down]1.4 呢？1.96，又小了。[q]这样的正方形，真的有吗？',
        draw(s) {
          const U = 170;
          const Y = 480;
          const sq = (cx, side, c, area, len) => {
            const v = () => (typeof side === 'number' ? side : side.v);
            return [
              s.rect(() => cx - (v() * U) / 2, () => Y - v() * U, () => v() * U, () => v() * U, { c, fill: 0.25, w: 5 }),
              s.label(area, () => [cx, Y - (v() * U) / 2], { size: 44, c: 'ink' }),
              s.label(len, [cx, Y + 48], { size: 48, c }),
            ];
          };
          const a = sq(190, 1, 'blue', '面积 1', '$1$');
          const x = s.num(1.42);
          const b = sq(560, x, 'pink', '面积 2', '$?$');
          const c = sq(1010, 2, 'green', '面积 4', '$2$');
          s.at(0).group(a[0], a[1]).pop(0.5);
          s.at('s1');
          a[2].pop();
          s.at('s4', -1.3).group(c[0], c[1]).pop(0.5);
          s.at('s4');
          c[2].pop();
          s.at('s2').group(b).pop(0.5);
          b[2].pulse(1, { by: 1.5, delay: 1.6 });
          s.at('mid').group(b[1], b[2]).hide(0.3);
          x.to(1.5, 0.8);
          const len = s.label(() => `$${x.v.toFixed(x.v < 1.42 ? 1 : 2).replace(/0$/, '')}$`, [560, Y + 48], { size: 48, c: 'pink' });
          const area = s.label(() => `面积 $${(x.v * x.v).toFixed(2)}$`, () => [560, Y - (x.v * U) / 2], { size: 40 });
          len.show();
          s.at('test');
          area.show();
          const t = s.label('大了', [560, 130], { size: 46, c: 'red' });
          t.show(0.4, { delay: 1 });
          s.at('down');
          t.hide(0.2);
          x.to(1.4, 0.6);
          s.label('小了', [560, 130], { size: 46, c: 'red' }).show(0.4, { delay: 1 });
          s.at('q');
          b[0].pulse(1, { by: 2 });
        },
        ask: { q: '用两个面积是 1 的正方形，能剪拼成一个面积正好是 2 的正方形吗？', options: ['能，剪两刀就行', '不能，边长都写不出来'], answer: 0, why: '拼的时候不多不少，面积就一定是 2。边长写不写得出来，是另一回事。动手剪给你看。' },
      },
      {
        title: '剪两刀',
        say: '两个面积是 1 的正方形，[cut]各沿对角线剪一刀，得到四个一样的三角形。[move]把四个直角拼到一起，[big]一个新的正方形！不多不少，面积正好是 2。[turn]转正了看，[side]它的边，就是小正方形的对角线。[name]这条边，叫它根号 2。',
        draw(s) {
          const U = 220;
          const O = [640, 325];
          const go = range(4).map(() => s.num(0));
          const gap = s.num(0);
          const spin = s.num(0);
          // 三角形由直角顶点和第一条直角边的方向决定；第二条在它逆时针 90 度处
          const from = [[[210, 435], 0, -1], [[430, 215], PI, 1], [[850, 435], 0, -1], [[1070, 215], PI, 1]];
          const to = [0, PI, PI / 2, PI * 1.5];
          const tri = (i) => () => {
            const [v, f, g] = from[i];
            const m = go[i].v;
            const vx = lerp(v[0] + g * gap.v, O[0], m);
            const vy = lerp(v[1] - g * gap.v, O[1], m);
            const a = lerp(f, to[i], m) + spin.v;
            return [[vx, vy], [vx + U * Math.cos(a), vy - U * Math.sin(a)], [vx - U * Math.sin(a), vy - U * Math.cos(a)]];
          };
          const T = range(4).map((i) => s.poly(tri(i), { c: i < 2 ? 'blue' : 'green', fill: 0.35, w: 4 }));
          s.at(0).group(T).show(0.5);
          const n1 = [s.label('$1$', [320, 478], { size: 44, c: 'blue' }), s.label('$1$', [960, 478], { size: 44, c: 'green' })];
          s.group(n1).show(0.4, { delay: 0.4 });
          s.at('cut', -0.2);
          const kn = [s.line([210, 215], [430, 435], { c: 'ink', w: 4, dash: true }), s.line([850, 215], [1070, 435], { c: 'ink', w: 4, dash: true })];
          s.group(kn).draw(0.7, { gap: 0.5 });
          s.wait(1.3).group(kn, n1).hide(0.3);
          gap.to(16, 0.6);
          s.at('move');
          s.stagger(range(4), 0.4, (i) => go[i].to(1, 1.1));
          s.at('big');
          const pt = (i) => () => {
            const a = to[i] + spin.v;
            return [O[0] + U * Math.cos(a), O[1] - U * Math.sin(a)];
          };
          const ring = s.path(() => [pt(0)(), pt(2)(), pt(1)(), pt(3)(), pt(0)()], { c: 'pink', w: 8 });
          ring.draw(1);
          s.label('面积 $1+1=2$', [1075, 325], { size: 48 }).show(0.4, { delay: 0.8 });
          s.at('turn', -0.2);
          spin.to(PI / 4, 1.1);
          s.at('side', 0.3);
          ring.dim(0.35);
          const edge = s.line([640 - U * R2 / 2, 325 + U * R2 / 2], [640 + U * R2 / 2, 325 + U * R2 / 2], { c: 'pink', w: 11 });
          edge.draw(0.8);
          const ghost = s.rect(110, 270, 160, 160, { c: 'blue', w: 4, fill: 0.12 });
          ghost.show(0.4);
          s.line([110, 430], [270, 270], { c: 'pink', w: 9 }).draw(0.8, { delay: 0.3 });
          s.at('name', 0.4);
          s.tex('\\sqrt2', [640, 540], { size: 84, c: 'pink' }).pop();
        },
      },
      {
        title: '搬到数轴上',
        say: '根号 2 在哪儿？[sq]在数轴上立一个边长 1 的正方形，[diag]画出对角线，长度就是根号 2。[arc]以 0 为圆心，把它转下来，[land]落在 1 和 2 之间，一个实实在在的点。[left]往左转，落在负根号 2，它的平方也是 2。[both]2 的平方根有两个，[pos]根号 2 只表示正的那个。',
        draw(s) {
          const n = s.numline({ x: [-2, 2], at: [120, 500, 1040], step: 1, size: 38 });
          const U = 260;
          s.at(0);
          n.draw(0.8);
          s.at('sq');
          const q = s.rect(640, 500 - U, U, U, { c: 'blue', fill: 0.15, w: 4 });
          q.draw(0.9);
          s.at('diag');
          const L = U * R2;
          const tip = (t) => [640 + L * Math.cos(t), 500 - L * Math.sin(t)];
          s.line([640, 500], tip(PI / 4), { c: 'pink', w: 9 }).draw(0.8);
          s.label('$\\sqrt2$', [724, 322], { size: 52, c: 'pink' }).show(0.4, { delay: 0.6 });
          const swing = (name, t1, d) => {
            s.at(name);
            const t = s.num(PI / 4);
            const arm = s.line([640, 500], () => tip(t.v), { c: 'gold', w: 9 });
            const tr = s.path(() => range(65).map((i) => tip(lerp(PI / 4, t.v, i / 64))), { c: 'gold', w: 3.5 });
            s.group(arm, tr).show(0.2);
            t.to(t1, d);
          };
          swing('arc', 0, 1.6);
          s.at('land');
          s.dot([640 + L, 500], { c: 'gold', r: 16 }).pop();
          s.label('$\\sqrt2$', [640 + L, 446], { size: 54, c: 'gold', dir: 'right', gap: 10 }).show();
          swing('left', PI, 2);
          s.at('left', 2);
          s.dot([640 - L, 500], { c: 'gold', r: 16 }).pop();
          s.label('$-\\sqrt2$', [640 - L, 446], { size: 54, c: 'gold', dir: 'left', gap: 10 }).show();
          s.at('both', 0.2);
          s.tex('(\\pm\\sqrt2)^2=2', [185, 105], { size: 60 }).show();
          s.at('pos');
          s.tex('\\sqrt2>0', [1100, 105], { size: 60, c: 'gold' }).pop();
        },
      },
      {
        title: '放大，再放大',
        say: '它到底是多少？[z1]在 1.4 和 1.5 之间。[z2]放大十倍，在 1.41 和 1.42 之间。[z3]再放大十倍，1.414 和 1.415 之间。[go]一层一层放下去，夹得越来越紧，[never]它却始终落在两条刻度线中间，从不踩在线上。[dec]写成小数，没有尽头，也不循环。',
        draw(s) {
          const z = s.num(0, { min: 0, max: 4, step: 1, label: '放大', fmt: (v) => `${10 ** Math.round(v)} 倍` });
          const Y = 350;
          const half = () => 0.6 / 10 ** z.v;
          const X = (v) => 640 + ((v - R2) / half()) * 520;
          const lev = () => 1 + Math.floor(z.v + 0.5);
          const lo = () => Math.floor(R2 * 10 ** lev());
          const axis = s.custom((ctx, { c, p }) => {
            ctx.strokeStyle = c('dim');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(640 - 560 * p, Y);
            ctx.lineTo(640 + 560 * p, Y);
            ctx.stroke();
            if (p < 1) return;
            for (let k = 0; k <= 6; k++) {
              const u = 10 ** -k;
              const gap = (u / half()) * 520;
              const al = clamp((gap - 8) / 30);
              if (al <= 0) continue;
              const a = Math.ceil((R2 - half() * 1.07) / u);
              const b = Math.floor((R2 + half() * 1.07) / u);
              const len = 10 + 12 * clamp((gap - 60) / 300);
              ctx.strokeStyle = c('dim', al);
              ctx.lineWidth = 3;
              for (let i = a; i <= b && b - a < 200; i++) {
                ctx.beginPath();
                ctx.moveTo(X(i * u), Y - len);
                ctx.lineTo(X(i * u), Y + len);
                ctx.stroke();
              }
            }
          });
          s.at(0);
          axis.draw(0.8);
          const me = s.dot([640, Y], { c: 'pink', r: 13 });
          s.at(0.6);
          me.pop();
          s.label('$\\sqrt2$', [640, Y + 66], { size: 58, c: 'pink' }).show();
          const cut = (d) => s.line(() => [X((lo() + d) / 10 ** lev()), Y - 50], () => [X((lo() + d) / 10 ** lev()), Y + 28], { c: 'gold', w: 5 });
          const name = (d) => s.label(() => `$${((lo() + d) / 10 ** lev()).toFixed(lev())}$`, () => [X((lo() + d) / 10 ** lev()) + (d ? 6 : -6), Y - 84], { size: 52, c: 'gold', dir: d ? 'right' : 'left', gap: 0 });
          const band = s.rect(() => X(lo() / 10 ** lev()), Y - 14, () => X((lo() + 1) / 10 ** lev()) - X(lo() / 10 ** lev()), 28, { c: 'gold', fill: 0.3, w: 0 });
          const square = (d) => () => {
            const k = lev();
            const m = String((lo() + d) ** 2).padStart(2 * k + 1, '0');
            return `$\\gold{${((lo() + d) / 10 ** k).toFixed(k)}}^2=${m.slice(0, -2 * k)}.${m.slice(-2 * k)}${d ? '>' : '<'}2$`;
          };
          s.at('z1', -0.1).group(band, cut(0), cut(1), name(0), name(1)).show(0.4);
          const eq = [s.label(square(0), [318, 110], { size: 40 }), s.label(square(1), [962, 110], { size: 40 })];
          s.at('z1', 0.9).group(eq).show(0.4, { gap: 0.4 });
          s.at('z2', -0.2);
          z.to(1, 1.5);
          s.at('z3', -0.2);
          z.to(2, 1.5);
          s.at('go');
          z.to(3, 1.5);
          s.wait(1.9);
          z.to(4, 1.5);
          s.at('never', 0.4);
          me.pulse(0.9, { by: 1.6 });
          s.at('dec', -0.2);
          s.tex('\\sqrt2=1.41421356\\cdots', [640, 550], { size: 70 }).write(1.8);
        },
        ask: { q: '换成分数呢？能不能找到一个分数，平方正好等于 2？', options: ['能，只要分子分母够大', '不能，多大都不行'], answer: 1, why: '小数写不完，不等于没有分数，比如三分之一。所以这件事要单独查一查。' },
      },
      {
        title: '总也拼不上',
        say: '试试{$\\frac75$|五分之七}。要是它的平方正好是 2，[a1]两个 5 乘 5 的方阵，就该[a2]正好拼成一个 7 乘 7。[d1]不行，多了一颗。[b1]换大一点，两个 12 乘 12，去拼 17 乘 17，[d2]又缺一颗！[c1]29 和 41 呢？[d3]还是差一颗。[proof]数学上能证明：不管换成多大的数，永远拼不上。',
        draw(s) {
          const block = (cx, cy, m, g) => (i) => [cx + ((i % m) - (m - 1) / 2) * g, cy + (Math.floor(i / m) - (m - 1) / 2) * g];
          const run = (q, p, g, r) => {
            const N = 2 * q * q;
            const A = block(175, 185, q, g);
            const B = block(175, 445, q, g);
            const T = block(465, 315, p, g);
            const w = s.swarm(N, { r, c: 'blue', layout: (i) => (i < q * q ? A(i) : B(i - q * q)) });
            w.paintOnly((i) => i >= q * q, 'green', 0);
            const box = s.rect(465 - (p * g) / 2 - 4, 315 - (p * g) / 2 - 4, p * g + 8, p * g + 8, { c: 'dim', w: 3, dash: true });
            const goal = (i) => (i < p * p ? T(i) : [465, 315 + (p * g) / 2 + 50]);
            return { w, box, goal, T };
          };
          const row = (y, l, r) => [s.tex(l, [818, y], { size: 36 }), s.tex(r, [1062, y], { size: 36 })];
          const less = (y) => s.label('差 1', [1205, y], { size: 42, c: 'pink' });
          s.at(0.2);
          const frac = (p, q) => `$\\left(\\frac{${p}}{${q}}\\right)^2=2\\ ?$`;
          const f = s.label(frac(7, 5), [980, 110], { size: 60 });
          f.show();
          const one = run(5, 7, 38, 13);
          s.at('a1', -0.2);
          one.w.show(0.5);
          s.at('a2', -0.2);
          one.box.show(0.4);
          one.w.arrange(one.goal, 0.8, { gap: 0.02 });
          const r1 = row(250, '2\\times5^2=50', '7^2=49');
          s.at('d1', -0.3).group(r1).show();
          s.at('d1', 0.3);
          one.w.paintOnly(49, 'pink', 0.3);
          less(250).pop();
          const ring = s.circle([465, 315 + 133 + 50], 30, { c: 'pink', w: 5 });
          ring.draw(0.5);
          s.at('b1', -0.2).group(one.w, one.box, ring).hide(0.3);
          s.at('b1', 0.2);
          const g = f.set(frac(17, 12));
          const two = run(12, 17, 17.5, 6);
          two.w.show(0.4);
          two.box.show(0.4);
          s.at('b1', 1.4);
          two.w.arrange(two.goal, 0.8, { gap: 0.005 });
          const r2 = row(350, '2\\times12^2=288', '17^2=289');
          s.at('d2', -0.4).group(r2).show();
          s.at('d2', 0.2);
          less(350).pop();
          s.circle(two.T(288), 19, { c: 'pink', w: 5, fill: 0.2 }).draw(0.5);
          s.at('c1', 0.2);
          g.set(frac(41, 29));
          s.group(row(450, '2\\times29^2=1682', '41^2=1681')).show(0.5, { gap: 0.4 });
          s.at('d3');
          less(450).pop();
          s.at('proof', 0.6);
          s.tex('\\sqrt2\\ne\\frac pq', [980, 555], { size: 66 }).pop();
        },
      },
      {
        title: '把缝填上',
        say: '这样的数，叫无理数：小数无限，又不循环。[rat]有理数在数轴上挤得密密麻麻，[gap]却还留着看不见的缝。[irr]根号 2、根号 3、圆周率，把缝填上，[real]合起来才是完整的数轴：实数。[trap]不过，带根号的不都是无理数，根号 4，就是 2。[back]至于那个面积 2 的正方形，边长就是根号 2，一点不差。',
        draw(s) {
          const n = s.numline({ x: [0, 4], at: [130, 510, 1020], step: 1, size: 36 });
          s.at(0);
          n.draw(0.8);
          const irr = [[R2, '\\sqrt2'], [Math.sqrt(3), '\\sqrt3'], [PI, '\\pi']];
          const set = new Set();
          for (const d of range(1, 14)) for (let i = 0; i <= 4 * d; i++) set.add(+(i / d).toFixed(6));
          const xs = [...set].filter((x) => irr.every(([v]) => Math.abs(x - v) > 0.03)).sort((a, b) => ((a * 7919) % 1) - ((b * 7919) % 1));
          const rat = n.swarm(xs.length, { r: 4.5, c: 'blue', layout: (i) => [xs[i], 0] });
          s.at('rat', -0.2);
          rat.pour(2);
          const lr = s.label('有理数', [280, 400], { size: 46, c: 'blue' });
          lr.show();
          s.at('gap');
          const gaps = irr.map(([v]) => s.circle(n.P(v), 26, { c: 'pink', w: 4 }));
          s.group(gaps).draw(0.5, { gap: 0.3 });
          s.at('irr');
          let first;
          irr.forEach(([v, name], i) => {
            const h = s.num(200);
            const d = n.dot(() => [v, h.v], { c: 'pink', r: 12 });
            s.at('irr', i * 0.85);
            d.show(0.2);
            h.to(0, 0.6);
            const l = n.label(`$${name}$`, [v, 74], { size: 50, c: 'pink' });
            l.show(0.4, { delay: 0.5 });
            if (!i) first = l;
          });
          s.at('real', -0.2);
          s.group(gaps).hide(0.4);
          n.line([0, 0], [4, 0], { c: 'gold', w: 12 }).draw(1.4);
          s.label('$\\blue{\\text{有理数}}+\\pink{\\text{无理数}}=\\gold{\\text{实数}}$', [810, 110], { size: 54 }).write(1.4);
          s.at('trap', 1.4);
          const four = n.label('$\\sqrt4=2$', [2, 172], { size: 50, c: 'blue' });
          n.line([2, 138], [2, 16], { c: 'blue', w: 3, dash: true }).draw(0.4, { delay: 0.6 });
          four.show(0.4, { delay: 0.6 });
          four.pulse(0.8, { by: 1.3, delay: 1.2 });
          s.at('back');
          s.group(lr, first).hide(0.3);
          const [x0, y0] = n.P(0);
          const L = R2 * 255;
          const q = s.rect(x0, y0 - L, L, L, { c: 'pink', fill: 0.14, w: 5 });
          q.draw(1.2);
          s.label('面积 $2$', [x0 + L / 2, y0 - L / 2], { size: 48 }).show(0.4, { delay: 0.8 });
          s.label('$\\sqrt2$', [x0 + L / 2, y0 + 76], { size: 58, c: 'pink' }).pop(0.5, { delay: 1.4 });
        },
      },
    ],
  };
};
