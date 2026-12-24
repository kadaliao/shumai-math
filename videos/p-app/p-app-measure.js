// 量与单位
// 核心画面：1 平方分米里一行行铺满 100 个小方格，再一层层往上叠成 1000 个小方块
/** 红叉：打在错误的写法旁边 */
const cross = (s, x, y, r = 22) => s.group(s.line([x - r, y - r], [x + r, y + r], { c: 'red', w: 8 }), s.line([x + r, y - r], [x - r, y + r], { c: 'red', w: 8 }));

export default ({ range, lerp, clamp }) => ({
  scenes: [
    {
      title: '135 什么',
      say: '小明告诉别人，我身高 135。[q]135 什么？[m]要是 135 米，他比四十层的大楼还高！[mm]要是 135 毫米，他只有一支铅笔那么长。[cm]说成 135 厘米，别人才听得明白。[so]一个数，后面一定要跟上单位。',
      draw(s) {
        const base = 610;
        const ground = s.line([420, base + 4], [1200, base + 4], { c: 'faint', w: 4 });
        s.at(0).group(ground).draw(0.5);
        const z = s.num(1.6);
        const me = s.custom((ctx, { a, c }) => {
          const h = 110 * z.v;
          const X = 580;
          const w = h * 0.055;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = c('gold');
          const ln = (pts, lw) => {
            ctx.lineWidth = lw;
            ctx.beginPath();
            pts.forEach((p, i) => (i ? ctx.lineTo(X + p[0] * h, base - w / 2 + p[1] * h) : ctx.moveTo(X + p[0] * h, base - w / 2 + p[1] * h)));
            ctx.stroke();
          };
          ln([[-0.1, 0], [0, -0.42], [0.1, 0]], w);
          ln([[0, -0.42], [0, -0.75]], w * 1.35);
          ln([[-0.14, -0.47], [0, -0.7], [0.14, -0.47]], w);
          ctx.fillStyle = c('gold');
          ctx.beginPath();
          ctx.arc(X, base - w / 2 - h * 0.85, h * 0.12, 0, 7);
          ctx.fill();
        });
        me.show(0.4);
        const n0 = s.label('135', [230, 290], { size: 110, weight: 700 });
        n0.pop();
        s.at('q');
        const u0 = s.label('?', [230, 410], { size: 90, c: 'pink' });
        u0.pop();
        // 135 米：旁边是一座四十层的楼（约 120 米）
        s.at('m');
        const u1 = u0.set('米', 0.3, { c: 'gold' });
        z.to(4.5, 1.3);
        const tower = s.cells([800, base - 440], 8, 40, { u: [28, 11], c: 'blue', fill: 0.3, w: 1 });
        tower.show(0.5);
        const lt = s.label('40 层大楼', [1130, base - 230], { c: 'blue', size: 34 });
        lt.show();
        // 135 毫米：旁边是一支铅笔
        s.at('mm');
        const u2 = u1.set('毫米', 0.3);
        s.group(tower, lt).hide(0.4);
        z.to(1.1, 1.1);
        const px = 700;
        const pen = [
          s.poly([[px - 13, base], [px + 13, base], [px + 13, base - 88], [px - 13, base - 88]], { c: 'green', fill: 0.5, w: 3 }),
          s.poly([[px - 13, base - 88], [px + 13, base - 88], [px, base - 121]], { c: 'ink', fill: 0.3, w: 3 }),
          s.label('一支铅笔', [px + 40, base - 60], { c: 'green', size: 34, dir: 'right' }),
        ];
        s.at('mm', 0.6).group(pen).show(0.5);
        s.at('mm', 1.3).cam(600, 430, 1.35, 1);
        // 135 厘米：旁边是一扇 2 米高的门，门高 400 像素，人高 270
        s.at('cm');
        u2.set('厘米', 0.3, { c: 'green' });
        s.group(pen).hide(0.4);
        s.cam(640, 360, 1, 1);
        z.to(270 / 107, 1.1);
        const door = [s.rect(760, base - 400, 190, 400, { c: 'violet', fill: 0.14 }), s.circle([785, base - 190], 9, { c: 'violet', fill: 0.6 }), s.label('门高 2 米', [980, base - 210], { c: 'violet', size: 34, dir: 'right' })];
        s.group(door).show(0.6);
        s.at('so');
        n0.pulse(0.9, { by: 1.12 });
      },
    },
    {
      title: '十个拼一个',
      say: '先看长度。这是 1 米长的绳子，[dm]平均分成 10 段，一段是 1 分米，差不多是你张开手的一拃。[cm]1 分米再分 10 段，一段是 1 厘米，和手指差不多宽。[mm]1 厘米再分 10 段，就是 1 毫米。[up]10 个小的，拼成 1 个大的，每一级都是乘 10。',
      draw(s) {
        const X = 250;
        const L = 900;
        const H = 78;
        const ys = [70, 262, 454];
        const cs = ['gold', 'green', 'pink'];
        const names = ['1 米', '1 分米', '1 厘米'];
        const strip = (i) => s.rect(X, ys[i], L, H, { c: cs[i], fill: 0.22, w: 4 });
        const lab = (i) => s.label(names[i], [X - 30, ys[i] + H / 2], { c: cs[i], size: 42, dir: 'left' });
        const cuts = (i) => s.group(range(1, 10).map((k) => s.line([X + (k * L) / 10, ys[i]], [X + (k * L) / 10, ys[i] + H], { c: cs[i], w: 3 })));
        // 取第 5 段放大：从这一小段拉到下一条的两头
        const zoom = (i) => [s.rect(X + (4 * L) / 10, ys[i], L / 10, H, { c: cs[i + 1], fill: 0.5, w: 4 }), s.line([X + (4 * L) / 10, ys[i] + H], [X, ys[i + 1]], { c: 'faint', w: 2.5, dash: true }), s.line([X + (5 * L) / 10, ys[i] + H], [X + L, ys[i + 1]], { c: 'faint', w: 2.5, dash: true })];
        const st = [0, 1, 2].map(strip);
        const lb = [0, 1, 2].map(lab);
        const ct = [0, 1, 2].map(cuts);
        const zm = [0, 1].map(zoom);
        s.at(0.1);
        st[0].draw(0.9);
        lb[0].show();
        s.at('dm');
        ct[0].draw(0.25, { gap: 0.08 });
        s.wait(1.1).group(zm[0]).show(0.4, { gap: 0.15 });
        s.wait(0.5);
        st[1].draw(0.8);
        lb[1].show();
        s.at('cm');
        ct[1].draw(0.25, { gap: 0.08 });
        s.wait(1).group(zm[1]).show(0.4, { gap: 0.15 });
        s.wait(0.5);
        st[2].draw(0.8);
        lb[2].show();
        s.at('mm');
        ct[2].draw(0.25, { gap: 0.08 });
        s.wait(1);
        const one = s.rect(X, ys[2], L / 10, H, { c: 'blue', fill: 0.6, w: 4 });
        one.show();
        s.label('1 毫米', [X + L / 20, ys[2] + H + 34], { c: 'blue', size: 36 }).show();
        s.at('up');
        const t = [1, 0].map((i) => s.label('×10', [X + L + 65, ys[i] + H + 58], { size: 44 }));
        s.group(t).pop(0.5, { gap: 0.5 });
      },
      ask: { q: '1 分米等于 10 厘米。那 1 平方分米，等于多少平方厘米？', options: ['10 平方厘米', '100 平方厘米', '1000 平方厘米'], answer: 1, why: '面积有长和宽两个方向，只乘一次 10 不够。铺一铺就看见了。' },
    },
    {
      title: '铺满一块地',
      say: '这个大正方形，边长 1 分米，就是 1 平方分米。[one]拿边长 1 厘米的小方块来铺，[row]沿着边铺一行，正好 10 个。[thin]可是你看，才盖住薄薄一条！[rows]接着铺，第二行，第三行……[full]铺满 10 行，才全部盖住。[sum]10 行，每行 10 个，一共 100 个。',
      draw(s) {
        const u = 54;
        const [x0, y0] = [130, 60];
        const rows = s.num(0, { min: 0, max: 10, step: 1, label: '铺了几行', fmt: (v) => `${Math.round(v)} 行` });
        const big = s.rect(x0, y0, 10 * u, 10 * u, { c: 'violet', w: 6 });
        s.at(0);
        big.draw(1);
        const side = [s.label('1 分米', [x0 + 5 * u, y0 - 28], { c: 'violet', size: 32 }), s.label('1 分米', [x0 - 20, y0 + 5 * u], { c: 'violet', size: 32, dir: 'left', gap: 0 })];
        s.at(0.6).group(side).show();
        const g = s.cells([x0, y0], 10, 10, { u, n: () => rows.v * 10, c: 'green', fill: 0.55, gap: 3 });
        s.at('one', -0.2);
        g.show(0.4);
        s.at('one', 0.2);
        rows.to(0.1, 0.4);
        s.at('row');
        rows.to(1, 1.6, { ease: 'lin' });
        const cnt = s.label(() => `${Math.floor(rows.v * 10 + 0.05)} 个`, [960, 250], { size: 110, c: 'green', weight: 700 });
        s.at('one', 0.2);
        cnt.show();
        s.at('thin');
        const rest = s.rect(x0 + 4, y0 + u + 4, 10 * u - 8, 9 * u - 8, { c: 'pink', w: 5, dash: true, fill: 0.1 });
        const gap = s.label('这里还空着', [x0 + 5 * u, y0 + 5.5 * u], { c: 'pink', size: 44 });
        s.group(rest, gap).show(0.4);
        s.at('rows');
        s.group(rest, gap).hide(0.3);
        rows.to(10, s.span('rows', 'full') + 0.5, { ease: 'lin' });
        s.at('sum');
        s.tex(() => `10\\times ${Math.floor(rows.v + 0.005)}=\\green{${Math.floor(rows.v + 0.005) * 10}}`, [960, 400], { size: 70 }).write(0.8);
        s.label('1 平方分米 = 100 平方厘米', [960, 510], { size: 36, c: 'violet' }).show(0.5, { delay: 1.2 });
      },
    },
    {
      title: '再往上叠',
      say: '要是不光铺，还往上叠呢？[box]这个方盒子，长、宽、高都是 1 分米，就是 1 立方分米。[lay]铺满底下一层，要 100 个小方块。[up]一层一层往上叠，[full]叠满 10 层，10 个 100，[k]一共 1000 个！[dir]一个方向乘一次 10，两个方向乘两次，三个方向乘三次。',
      draw(s) {
        const lay = s.num(0, { min: 0, max: 10, step: 1, label: '叠了几层', fmt: (v) => `${Math.round(v)} 层` });
        const sp = s.space({ at: [350, 325], scale: 36, yaw: 0.62, pitch: 0.5, dist: 60 });
        s.at(0);
        sp.yaw.to(0.95, 20, { ease: 'lin' });
        const P5 = (q) => q.map((v) => v - 5);
        const edge = (a, b) => sp.line(P5(a), P5(b), { c: 'violet', w: 4 });
        const back = [edge([10, 10, 0], [10, 10, 10]), edge([0, 10, 0], [10, 10, 0]), edge([10, 0, 0], [10, 10, 0])];
        s.at(0.2).group(back).draw(0.8);
        const stack = sp.custom((ctx, { P, c }) => {
          const h = lay.v;
          if (h < 0.02) return;
          const face = (at, U, V, light) => {
            const q = [at(0, 0), at(U, 0), at(U, V), at(0, V)].map((v) => P(P5(v)));
            ctx.beginPath();
            q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1])));
            ctx.closePath();
            ctx.fillStyle = '#0a1626';
            ctx.fill();
            ctx.fillStyle = c('green', light);
            ctx.fill();
            ctx.strokeStyle = c('green', 0.85);
            ctx.lineWidth = 1.6;
            const seg = (a, b) => {
              const [m, n] = [P(P5(a)), P(P5(b))];
              ctx.beginPath();
              ctx.moveTo(m[0], m[1]);
              ctx.lineTo(n[0], n[1]);
              ctx.stroke();
            };
            for (let i = 0; i <= U + 1e-6; i++) seg(at(i, 0), at(i, V));
            for (let j = 0; j <= V + 1e-6; j++) seg(at(0, j), at(U, j));
            seg(at(0, V), at(U, V));
          };
          face((i, j) => [i, 0, j], 10, h, 0.42);
          face((i, j) => [0, i, j], 10, h, 0.28);
          face((i, j) => [i, j, h], 10, 10, 0.6);
        });
        s.at(0.2);
        stack.show(0.1);
        const front = [edge([0, 0, 0], [10, 0, 0]), edge([0, 0, 0], [0, 10, 0]), edge([0, 0, 0], [0, 0, 10]), edge([10, 0, 0], [10, 0, 10]), edge([0, 10, 0], [0, 10, 10]), edge([0, 0, 10], [10, 0, 10]), edge([10, 0, 10], [10, 10, 10]), edge([10, 10, 10], [0, 10, 10]), edge([0, 10, 10], [0, 0, 10])];
        s.at('box', -0.6).group(front).draw(0.9);
        s.at('lay');
        lay.to(1, 0.9);
        const cnt = s.label(() => `${Math.round(lay.v) * 100} 个`, [950, 200], { size: 100, c: 'green', weight: 700 });
        s.at('lay', 0.4);
        cnt.show();
        s.at('up');
        lay.to(10, s.span('up', 'full') + 1, { ease: 'lin' });
        s.at('k');
        cnt.pulse(0.8, { by: 1.15 });
        s.at('dir');
        const rows = [['长度', '10', 'gold'], ['面积', '10\\times10=100', 'pink'], ['体积', '10\\times10\\times10=1000', 'green']].map(([n, f, c], i) => [
          s.label(n, [760, 350 + i * 82], { size: 40, c }),
          s.tex(f, [820, 350 + i * 82], { size: 44, dir: 'right' }),
        ]);
        s.stagger(rows, 1.45, (r) => s.group(r).show(0.5));
      },
    },
    {
      title: '单位小，数就大',
      say: '同一根绳子，[m]用 1 米的尺子量，量了 3 次。[cm]换成 1 厘米的小格子去量，要量 300 次！[rule]单位变小了，数就变大，所以用乘；倒过来就用除。[five]再接上 5 厘米呢？300 加 5，是 305 厘米，[no]可别写成 35。',
      draw(s) {
        const X = 130;
        const U = 330; // 1 米
        const y = 250;
        const rope = s.line([X, y], [X + 3 * U, y], { c: 'gold', w: 14 });
        s.at(0);
        rope.draw(0.9);
        s.at('m');
        const ms = range(3).map((k) => s.rect(X + k * U, y - 100, U, 56, { c: 'violet', fill: 0.3, w: 4 }));
        const mt = range(3).map((k) => s.label('1 米', [X + (k + 0.5) * U, y - 72], { size: 34 }));
        s.stagger(ms, 0.45, (r, k) => s.group(r, mt[k]).show(0.4));
        const n1 = s.label('**3** 米', [440, 470], { size: 76, c: 'violet' });
        s.at('m', 1);
        n1.pop();
        s.at('cm');
        const go = s.num(0);
        go.to(300, 2.2, { ease: 'lin' });
        const ticks = s.custom((ctx, { c }) => {
          ctx.lineWidth = 1.4;
          for (let i = 0; i <= go.v; i++) {
            const h = i % 10 ? 26 : 46;
            ctx.strokeStyle = c('green', i % 10 ? 0.75 : 1);
            ctx.beginPath();
            ctx.moveTo(X + (i * U) / 100, y + 30);
            ctx.lineTo(X + (i * U) / 100, y + 30 + h);
            ctx.stroke();
          }
        });
        ticks.show(0.1);
        const eq = s.label('=', [600, 470], { size: 76 });
        const n2 = s.label(() => `**${Math.round(go.v)}** 厘米`, [810, 470], { size: 76, c: 'green' });
        s.group(eq, n2).show(0.4);
        s.at('rule');
        const ar = s.arrow([400, 560], [850, 560], { c: 'dim', w: 5 });
        ar.draw(0.7);
        const mul = s.label('×100', [625, 595], { size: 40, c: 'gold' });
        mul.show();
        s.at('five');
        s.group(ar, mul, eq, n1, n2).hide(0.4);
        const ext = s.line([X + 3 * U, y], [X + 3.05 * U, y], { c: 'pink', w: 14 });
        ext.draw(0.4);
        s.arrow([X + 3.03 * U, y + 180], [X + 3.03 * U, y + 90], { c: 'pink' }).draw(0.4);
        s.label('5 厘米', [X + 3.03 * U, y + 212], { c: 'pink', size: 36 }).show();
        const sum = s.tex('300+\\pink{5}=305', [500, 470], { size: 84 });
        s.wait(0.6);
        sum.write(1);
        s.at('no');
        const bad = s.tex('35', [500, 580], { size: 70, c: 'red' });
        bad.show(0.3);
        cross(s, 595, 580).draw(0.3, { delay: 0.5, gap: 0.2 });
      },
    },
    {
      title: '三种邻居',
      say: '记住三种邻居。[a]米、分米、厘米，差 10 倍。[b]平方米、平方分米、平方厘米，差 100 倍。[c]立方米、立方分米、立方厘米，差 1000 倍。[odd]小心，千米和米是个例外，它们也差 1000 倍。[fin]先把单位说清楚，数才有意思。',
      draw(s) {
        const cx = [230, 610, 1010];
        const cs = ['gold', 'pink', 'green'];
        const y = 250;
        const seg = [s.line([cx[0] - 100, y], [cx[0] + 100, y], { c: cs[0], w: 9 }), ...range(11).map((k) => s.line([cx[0] - 100 + k * 20, y - 14], [cx[0] - 100 + k * 20, y + 14], { c: cs[0], w: 3 }))];
        const sq = s.cells([cx[1] - 100, y - 100], 10, 10, { u: 20, c: cs[1], fill: 0.4, w: 1.5 });
        const sp = s.space({ at: [cx[2], y], scale: 16.5, yaw: 0.7, pitch: 0.5, dist: 60 });
        const cube = sp.custom((ctx, { P, c }) => {
          const f = (at, al) => {
            const q = [at(0, 0), at(10, 0), at(10, 10), at(0, 10)].map((v) => P(v.map((t) => t - 5)));
            ctx.beginPath();
            q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1])));
            ctx.closePath();
            ctx.fillStyle = c(cs[2], al);
            ctx.fill();
            ctx.strokeStyle = c(cs[2], 0.9);
            ctx.lineWidth = 1.3;
            for (let i = 0; i <= 10; i++)
              for (const [m, n] of [[at(i, 0), at(i, 10)], [at(0, i), at(10, i)]]) {
                const [A, B] = [P(m.map((t) => t - 5)), P(n.map((t) => t - 5))];
                ctx.beginPath();
                ctx.moveTo(A[0], A[1]);
                ctx.lineTo(B[0], B[1]);
                ctx.stroke();
              }
          };
          f((i, j) => [i, 0, j], 0.4);
          f((i, j) => [0, i, j], 0.25);
          f((i, j) => [i, j, 10], 0.55);
        });
        const nm = ['长度', '面积', '体积'].map((t, i) => s.label(t, [cx[i], 75], { size: 44, c: cs[i] }));
        const v = ['10', '100', '1000'].map((t, i) => s.tex(`\\times ${t}`, [cx[i], 440], { size: 72, c: cs[i] }));
        s.at(0).group(nm).show(0.4, { gap: 0.2 });
        s.at('a').group(seg).draw(0.5, { gap: 0.03 });
        v[0].pop(0.5, { delay: 0.8 });
        s.at('b');
        sq.draw(1);
        v[1].pop(0.5, { delay: 1 });
        s.at('c');
        cube.show(0.6);
        sp.yaw.to(1.05, 6, { ease: 'lin' });
        v[2].pop(0.5, { delay: 1 });
        s.at('odd');
        const box = s.panel(300, 515, 680, 90, { c: 'orange' });
        box.show();
        s.label('1 千米 = 1000 米', [640, 560], { size: 48, c: 'orange' }).write(0.9);
        s.at('fin').group(v).pulse(0.8, { by: 1.15, gap: 0.2 });
      },
    },
  ],
});
