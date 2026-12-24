// 正比例与反比例
// 核心画面：两根条一起伸长，点排成一条直线；面积不变的长方形越长越矮，右上角划出一条弯线
export default ({ range }) => ({
  scenes: [
    {
      title: '六米巨人',
      say: '小明 5 岁，身高 1 米 1。[ten]照这么算，10 岁就是 2 米 2，[thirty]30 岁呢？6 米 6！比房子还高。[no]当然不会。[q]可买苹果，1 千克 6 元，10 千克就是 60 元，这么算又一点不错。差别在哪？',
      draw(s) {
        const U = 82; // 1 米 = 82 像素
        const y0 = 615;
        s.at(0);
        s.line([40, y0], [1240, y0], { c: 'dim', w: 5 }).show(0.2);
        const man = (x, m, age, c) => {
          const p = s.person([x, y0], { h: m * U, c });
          p.show(0.4);
          const t = s.label(`${age} 岁`, [x, y0 - m * U - 82], { size: 44, c });
          const h = s.label(`${m} 米`, [x, y0 - m * U - 36], { size: 44 });
          return s.group(p, t, h);
        };
        s.at(0.1);
        man(130, 1.1, 5, 'blue').show(0.4);
        s.at('ten');
        man(330, 2.2, 10, 'blue').show(0.5);
        s.at('thirty', 0.3);
        const big = s.person([640, y0], { h: 6.6 * U, c: 'pink' });
        big.show(0.6);
        const bl = s.label('30 岁，6.6 米！', [985, 120], { size: 60, c: 'pink' });
        bl.show(0.4, { delay: 0.5 });
        const house = s.icon('🏠', [1060, y0 - 150], { size: 300 });
        house.pop(0.5, { delay: 1.2 });
        s.at('no');
        big.hide(0.6);
        bl.set('才不会呢', 0.4, { c: 'red' });
        s.at('q');
        house.hide(0.3);
        s.icon('🍎', [740, 320], { size: 90 }).pop();
        s.label('1 千克 → 6 元', [1000, 320], { size: 52 }).show(0.4, { delay: 0.6 });
        s.icon('🍎', [740, 480], { size: 160 }).pop(0.4, { delay: 1.8 });
        s.label('10 千克 → 60 元', [1035, 480], { size: 52, c: 'gold' }).show(0.4, { delay: 2.2 });
      },
    },
    {
      title: '一起长',
      say: '先看苹果。[one]1 千克，6 元；[two]2 千克，12 元；[three]3 千克，18 元。[both]重量变成 2 倍，总价也变成 2 倍，总是一起伸、一起缩。[div]总价除以重量，不管买多少，都得 6。[name]像这样，商不变的两个量，就叫成正比例。',
      draw(s) {
        const kg = s.num(0, { min: 0.5, max: 5, step: 0.5, label: '买几千克', fmt: (v) => `${+v.toFixed(1)} 千克` });
        const n = (v) => String(+v.toFixed(1));
        const yuan = () => n(+kg.v.toFixed(1) * 6);
        const x0 = 170;
        const u = 165;
        s.at(0);
        s.line([x0, 70], [x0, 400], { c: 'dim', w: 5 }).show(0.3);
        s.icon('🍎', [90, 140], { size: 90 }).pop();
        s.icon('💰', [90, 320], { size: 90 }).pop();
        // 每千克一格，两根条共用
        range(1, 6).forEach((i) => s.line([x0 + i * u, 190], [x0 + i * u, 270], { c: 'dim', w: 3, dash: true }).show(0.3));
        s.rect(x0, 90, () => kg.v * u, 100, { c: 'green', fill: 0.5, w: 5 }).show(0.2);
        s.rect(x0, 270, () => kg.v * u, 100, { c: 'gold', fill: 0.5, w: 5 }).show(0.2);
        const l1 = s.label(() => `${n(kg.v)} 千克`, () => [x0 + kg.v * u + 14, 140], { size: 46, c: 'green', dir: 'right', gap: 0 });
        const l2 = s.label(() => `${yuan()} 元`, () => [x0 + kg.v * u + 14, 320], { size: 46, c: 'gold', dir: 'right', gap: 0 });
        s.at('one');
        kg.to(1, 0.6);
        s.group(l1, l2).show(0.3);
        s.at('two');
        kg.to(2, 0.6);
        s.at('three');
        kg.to(3, 0.6);
        s.at('both', -0.3);
        kg.to(2, 0.5);
        s.at('both', 0.8);
        kg.to(4, 0.9);
        s.at('both', 3.6);
        kg.to(5, 0.7);
        kg.to(1, 1, { delay: 1 });
        kg.to(3, 0.8, { delay: 2.2 });
        s.at('div');
        s.tex(() => `\\gold{${yuan()}}\\div\\green{${n(kg.v)}}=6`, [370, 520], { size: 92 }).show();
        s.at('div', 1.6);
        kg.to(5, 0.6);
        kg.to(2, 0.6, { delay: 1 });
        s.at('name');
        s.label('商不变 → 正比例', [965, 520], { size: 54, weight: 700 }).pop();
      },
    },
    {
      title: '排成直线',
      say: '把每一回的重量和总价，标成一个点。[dots]1 千克、2 千克、3 千克……[line]它们排成了一条直线，从零出发！[read]有了这条线，不用算也能查：买 2.5 千克，往上碰到线，再往左看，[ans]15 元。',
      draw(s) {
        const g = s.plane({ x: [0, 5.6], y: [0, 34], box: [160, 40, 900, 530], xstep: 1, ystep: 6, xl: '千克', yl: '元' });
        s.at(0);
        g.show(0.5);
        const k = s.num(0);
        const [x0, y0] = g.P([0, 0]);
        // 重量横着放，总价竖着放，条的两头定出一个点
        const hx = s.line([x0, y0], () => g.P([k.v, 0]), { c: 'green', w: 14 });
        const vy = s.line(() => g.P([k.v, 0]), () => g.P([k.v, k.v * 6]), { c: 'gold', w: 14 });
        s.at(1);
        s.group(hx, vy).show(0.2);
        k.to(1, 0.8);
        s.at('dots', -0.3);
        const dots = range(1, 6).map((i) => g.dot([i, i * 6], { r: 13, c: 'pink' }));
        dots.forEach((d, i) => d.pop(0.35, { delay: 0.75 * i + 0.3 }));
        range(2, 6).forEach((i) => k.to(i, 0.45, { delay: 0.75 * (i - 1) - 0.1 }));
        s.at('line', -0.1);
        s.group(hx, vy).hide(0.3);
        g.line([0, 0], [5.5, 33], { c: 'pink', w: 6 }).draw(1.2);
        g.dot([0, 0], { r: 13, c: 'pink' }).pop(0.4, { delay: 1.6 });
        s.at('read', 2);
        g.line([2.5, 0], [2.5, 15], { c: 'green', w: 7, dash: true }).draw(0.7);
        s.label('2.5', g.P([2.5, 0]).map((v, i) => v + (i ? -34 : 48)), { size: 44, c: 'green' }).show();
        s.at('read', 3.4);
        g.line([2.5, 15], [0, 15], { c: 'gold', w: 7, dash: true }).draw(0.7);
        s.at('ans');
        s.label('15 元', [g.P([0, 15])[0] + 85, g.P([0, 15])[1] - 40], { size: 56, c: 'gold' }).pop();
      },
      ask: { q: '同一段路，速度变成原来的 2 倍，时间会怎样？', options: ['也变成 2 倍', '变成一半', '少用 2 小时'], answer: 1, why: '跑得越快，用时越短。这一回，两个量是反着来的。' },
    },
    {
      title: '去奶奶家',
      say: '去 120 千米外的奶奶家。[v20]骑车，一小时 20 千米，得走 6 小时。[v40]坐公交，一小时 40 千米，3 小时。[v60]开车，一小时 60 千米，2 小时就到。[half]速度变成 2 倍，时间反倒只剩一半。',
      draw(s) {
        const x0 = 190;
        const L = 800;
        s.at(0);
        s.icon('🏡', [x0 + L + 80, 62], { size: 110 }).pop();
        s.line([x0 + L, 20], [x0 + L, 560], { c: 'pink', w: 5, dash: true }).draw(0.6);
        const road = [130, 310, 490].map((y) => s.line([x0, y + 46], [x0 + L, y + 46], { c: 'dim', w: 5 }));
        s.group(road).draw(0.6, { gap: 0.15 });
        s.label('一共 120 千米', [x0 + L / 2, 36], { size: 42, c: 'dim' }).show();
        const trip = (m, e, y, h, v, c) => {
          s.at(m);
          const k = s.num(0);
          // 每小时跳一段
          const hop = range(h).map((i) => s.link([x0 + (i * L) / h, y + 42], [x0 + ((i + 1) * L) / h, y + 42], { bend: 44, c, w: 5, head: false, label: '1 小时', lab: { size: 28 }, lgap: 24 }));
          const car = s.icon(e, () => [x0 + k.v * L, y + 8], { size: 78, flip: true });
          car.pop(0.3);
          s.label(`${v}`, [100, y - 6], { size: 56, c: 'green' }).show();
          s.label('千米/时', [100, y + 42], { size: 30, c: 'green' }).show();
          const step = 2.2 / h;
          hop.forEach((a, i) => {
            a.draw(step * 0.8, { delay: 0.5 + i * step });
            k.to((i + 1) / h, step * 0.8, { delay: 0.5 + i * step });
          });
          const t = s.label(`${h} 小时`, [1140, y + 14], { size: 60, c: 'gold' });
          return { t, hop: s.group(hop) };
        };
        const A = trip('v20', '🚴', 130, 6, 20, 'blue');
        A.t.show(0.4, { delay: 2.4 });
        const B = trip('v40', '🚌', 310, 3, 40, 'blue');
        B.t.show(0.4, { delay: 2.4 });
        const D = trip('v60', '🚗', 490, 2, 60, 'blue');
        D.t.show(0.4, { delay: 2.4 });
        s.at('half');
        A.hop.pulse(0.8, { by: 1.6 });
        A.t.pulse(0.8, { by: 1.3 });
        B.hop.pulse(0.8, { by: 1.6, delay: 1.4 });
        B.t.pulse(0.8, { by: 1.3, delay: 1.4 });
      },
    },
    {
      title: '越长越矮',
      say: '把它画成长方形，[rect]底是速度，高是时间。[area]面积就是路程，一直是 120。[squash]往右一拉，底长了，高就得矮下去。[curve]盯住右上角，它划出一条弯弯的线，[never]越来越低，可永远碰不到底。[name]积不变的两个量，叫成反比例。',
      draw(s) {
        const v = s.num(20, { min: 20, max: 120, step: 10, label: '速度', fmt: (x) => `每小时 ${Math.round(x)} 千米` });
        const n = (x) => String(+x.toFixed(1));
        const pl = s.plane({ x: [0, 146], y: [0, 6.8], box: [90, 40, 800, 530], xstep: 20, ystep: 1, xl: '速度', yl: '时间' });
        const T = () => 120 / v.v;
        const V = () => Math.round(v.v);
        const X = () => pl.P([v.v, 0])[0];
        const Y = () => pl.P([0, T()])[1];
        const [x0, y0] = pl.P([0, 0]);
        s.at(0);
        pl.show(0.5);
        const R = s.rect(x0, Y, () => X() - x0, () => y0 - Y(), { c: 'blue', fill: 0.35, w: 6 });
        s.at(1);
        R.show(0.6);
        s.at('rect');
        s.line([x0, y0], () => [X(), y0], { c: 'green', w: 14 }).draw(0.6);
        s.line([x0, y0], () => [x0, Y()], { c: 'gold', w: 14 }).draw(0.6, { delay: 1 });
        const f = s.tex(() => `\\green{${V()}}\\times\\gold{${n(120 / V())}}`, [1085, 170], { size: 78 });
        f.show(0.4, { delay: 1.2 });
        s.at('area');
        R.pulse(0.9, { by: 1.6 });
        s.tex(() => `${Number.isInteger(1200 / V()) ? '=' : '\\approx'}\\blue{120}`, [1085, 290], { size: 78 }).show(0.4, { delay: 0.5 });
        s.at('squash');
        v.to(120, 2);
        s.at('curve', -0.5);
        v.to(20, 0.5);
        const corner = pl.dot(() => [v.v, T()], { r: 16, c: 'pink' });
        corner.pop(0.4);
        corner.pulse(0.6, { by: 1.6, delay: 0.4 });
        const trace = s.num(20);
        s.at('curve', 1);
        pl.curve((x) => 120 / x, [20, () => trace.v], { c: 'pink', w: 7 }).show(0.05);
        trace.to(120, 2.4);
        v.to(120, 2.4);
        s.at('never', 0.8);
        corner.pulse(0.9, { by: 1.6 });
        s.at('name', -0.4);
        v.to(40, 1.2);
        s.label('积不变', [1080, 430], { size: 56, weight: 700 }).show(0.4, { delay: 0.4 });
        s.label('反比例', [1080, 510], { size: 56, weight: 700 }).show(0.4, { delay: 1.4 });
      },
    },
    {
      title: '这个不算',
      say: '小心，一多一少，不一定就是反比例。[book]一本书 100 页，读了 20 页，剩 80 页；[more]读了 40 页，剩 60 页。[chk]读的变成了 2 倍，剩下的可没变成一半。[sum]不变的是和，不是积，所以不成比例。',
      draw(s) {
        const r = s.num(0);
        const x0 = 120;
        const L = 1040;
        const bar = (y, val) => {
          const a = s.rect(x0, y, () => (val() / 100) * L, 110, { c: 'green', fill: 0.5, w: 5 });
          const b = s.rect(() => x0 + (val() / 100) * L, y, () => L * (1 - val() / 100), 110, { c: 'violet', fill: 0.35, w: 5 });
          const la = s.label(() => `读了 ${Math.round(val())}`, () => [x0 + (val() / 200) * L, y + 55], { size: 40 });
          const lb = s.label(() => `剩 ${100 - Math.round(val())}`, () => [x0 + ((100 + val()) / 200) * L, y + 55], { size: 44 });
          return { a, b, la, lb };
        };
        s.at(0);
        s.icon('📖', [640, 80], { size: 120 }).pop();
        const A = bar(170, () => Math.max(r.v, 0.01));
        s.at('book', 0.2);
        s.group(A.a, A.b).show(0.4);
        r.to(20, 0.8, { delay: 0.6 });
        A.la.show(0.3, { delay: 1.3 });
        A.lb.show(0.3, { delay: 1.3 });
        const q = s.num(20);
        const B = bar(330, () => q.v);
        s.at('more', -0.2);
        s.group(B.a, B.b, B.la, B.lb).show(0.3);
        q.to(40, 0.9, { delay: 0.3 });
        s.at('chk');
        s.group(A.a, B.a).pulse(0.8, { by: 1.6 });
        s.group(A.b, B.b).pulse(0.8, { by: 1.6, delay: 1.6 });
        s.label('80 的一半是 40，不是 60', [840, 490], { size: 44, c: 'red' }).show(0.4, { delay: 1.8 });
        s.at('sum');
        s.label('$20+80=40+60=100$', [640, 585], { size: 62 }).show();
      },
    },
    {
      title: '先找不变的',
      say: '所以，别光看谁变大、谁变小，[find]要找什么没变。[q]商不变，是正比例；[p]积不变，是反比例。[man]回头看身高，用它除以年龄，得数一直在变。[fin]它压根不成比例，六米巨人，就是这么冒出来的。',
      draw(s) {
        const y0 = 610;
        s.at(0);
        const c1 = s.panel(60, 50, 560, 260);
        const c2 = s.panel(660, 50, 560, 260);
        s.group(c1, c2).show(0.4);
        s.at('find');
        const h = ['?', '?'].map((t, i) => s.label(t, [340 + i * 600, 180], { size: 120, c: 'gold' }));
        s.group(h).pop(0.4, { gap: 0.3 });
        s.at('q');
        h[0].hide(0.2);
        s.line([100, 270], [270, 90], { c: 'pink', w: 7 }).draw(0.6);
        s.label('商不变', [440, 130], { size: 54, c: 'gold' }).show();
        s.label('正比例', [440, 225], { size: 60, weight: 700 }).show(0.4, { delay: 0.6 });
        s.at('p');
        h[1].hide(0.2);
        s.path(range(40).map((i) => {
          const x = 0.35 + (i / 39) * 2.2;
          return [690 + x * 80, 275 - 65 / x];
        }), { c: 'pink', w: 7 }).draw(0.6);
        s.label('积不变', [1060, 130], { size: 54, c: 'gold' }).show();
        s.label('反比例', [1060, 225], { size: 60, weight: 700 }).show(0.4, { delay: 0.6 });
        s.at('man');
        s.line([40, y0], [1240, y0], { c: 'dim', w: 5 }).show(0.2);
        const U = 100;
        s.person([200, y0], { h: 1.1 * U, c: 'blue' }).show();
        s.label('5 岁，1.1 米', [250, 560], { size: 42, c: 'blue', dir: 'right', gap: 0 }).show();
        s.person([640, y0], { h: 1.7 * U, c: 'blue' }).show(0.4, { delay: 0.8 });
        s.label('30 岁，1.7 米', [690, 560], { size: 42, c: 'blue', dir: 'right', gap: 0 }).show(0.4, { delay: 0.8 });
        s.at('man', 2.6);
        s.label('$1.1\\div5=0.22$', [250, 480], { size: 46, dir: 'right', gap: 0 }).show();
        s.label('$1.7\\div30\\approx0.06$', [690, 480], { size: 46, dir: 'right', gap: 0 }).show(0.4, { delay: 0.4 });
        s.at('fin');
        s.label('不成比例', [1130, 400], { size: 54, c: 'red', weight: 700 }).pop();
      },
    },
  ],
});
