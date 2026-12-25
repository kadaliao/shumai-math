// 一元二次不等式
// 核心画面：曲线钉在两颗钉子上，拧旋钮 m，中间坠下去、两头垂下来；m 正好是 0 时绷成一条直线，最容易漏掉
export default ({ range, lerp }) => {
  const f1 = (v) => String(+v.toFixed(1)).replace('-', '−');
  const f2 = (v) => String(+v.toFixed(2)).replace('-', '−');
  const hang = (m) => (x) => m * x * (x + 1) + 1;
  const VIEW = { x: [-3.2, 2.2], y: [-1.5, 4], box: [40, 14, 760, 620], xstep: 1, ystep: 1, grid: false };
  /** 曲线、两颗钉子，和坠到横轴下面的那一段 */
  const rope = (s, g, m) => {
    const cur = g.curve((x) => hang(m.v)(x), [-3.2, 2.2], { c: 'blue', w: 6 });
    const bad = g.path(() => range(241).map((i) => {
      const x = lerp(-3.2, 2.2, i / 240);
      const y = hang(m.v)(x);
      return y <= 0 && y > -1.5 ? [x, y] : null;
    }), { c: 'red', w: 10 });
    const nail = [[-1, 1], [0, 1]].map((p) => g.dot(p, { c: 'gold', r: 13 }));
    return { cur, bad, nail };
  };
  const fine = (v) => v > -1e-6 && v < 4 - 1e-6;

  return {
    scenes: [
      {
        title: '两颗钉子',
        say: '看这条曲线，式子里的 m 是一个旋钮。[nail]不管怎么拧，它总穿过这两颗钉子。[big]m 变大，中间往下坠；[small]m 变小，又拉平了。[axis]下面这条横轴，是一根带电的线。[q]要让整条曲线都悬在它上面，一个点也不碰，m 能拧到哪些位置？',
        draw(s) {
          const g = s.plane(VIEW);
          const m = s.num(1);
          const { cur, nail } = rope(s, g, m);
          const X = 1036;
          s.at(0.1);
          cur.draw(1.2);
          s.at(0.6);
          s.tex('y=\\p{a}{m}x^2+\\p{b}{m}x+1', [X, 110], { size: 46 }).show();
          s.at(1.6);
          const dial = s.tex(() => `m=${f1(m.v)}`, [X, 250], { size: 84, c: 'gold' });
          dial.pop();
          s.at('nail');
          s.group(nail).pop(0.5, { gap: 0.3 });
          s.at('nail', 0.9);
          m.to(1.8, 0.7);
          m.to(1, 0.7, { delay: 0.8 });
          s.at('big');
          m.to(3, 1.5);
          s.at('small');
          m.to(0.5, 1.6);
          s.at('axis');
          const wire = g.line([-3.2, 0], [2.2, 0], { c: 'red', w: 6 });
          wire.draw(1);
          wire.signal(1, { c: 'gold', delay: 1 });
          wire.signal(1, { c: 'gold', delay: 2.4 });
          s.at('q');
          m.to(2, 1.2);
          s.label('$m$ 能取哪些数？', [X, 420], { size: 46 }).show(0.5, { delay: 0.6 });
          wire.pulse(0.9, { by: 1.6, delay: 1.6 });
        },
        ask: { q: '把 m 从很小的负数一路拧到很大的正数，合格的会是哪些位置？', options: ['从某个数开始，再往大全都行', '夹在两个数中间的一段', '全都行，反正有钉子挂着'], answer: 1, why: '往小拧、往大拧，都会出事，只是出事的方式不一样。边界到底在哪里？接着拧。' },
      },
      {
        title: '拧到 4',
        say: '慢慢拧大。[low]最低点一直往下掉，[four]到 4 的时候，刚好碰到横轴；[over]再大一点，就坠穿了，多出两个交点。[delta]会不会碰到，判别式说了算：它小于 0，就碰不着。[eq]列出来，是 m 的平方减 4m 小于 0。[again]未知数带着平方，这种不等式怎么解？',
        draw(s) {
          const g = s.plane(VIEW);
          const m = s.num(1.5, { min: 0.2, max: 6, step: 0.1, label: '$m$', fmt: f1 });
          s.at(0);
          g.show(0.4);
          const { cur, bad, nail } = rope(s, g, m);
          s.group(cur, nail).show(0.4);
          bad.show(0.1);
          const v = () => 1 - m.v / 4;
          const low = g.dot(() => [-0.5, v()], { c: 'pink', r: 12 });
          const X = 1036;
          s.at(0.4);
          s.tex(() => `m=${f1(m.v)}`, [X, 110], { size: 84, c: 'gold' }).show();
          s.at('low');
          low.pop();
          const d1 = Math.max(1.4, s.span('low', 'four') + 0.3);
          m.to(4, d1);
          s.label(() => `最低点 $${f2(v())}$`, [X, 226], { size: 46, c: 'pink' }).show();
          s.at('four', 0.5);
          low.pulse(0.8, { by: 1.8 });
          s.at('over');
          m.to(5.6, 1.6);
          const w = () => Math.sqrt(Math.max(0, 0.25 - 1 / m.v));
          const roots = [-1, 1].map((k) => g.dot(() => (m.v >= 4 ? [-0.5 + k * w(), 0] : [-0.5, -9]), { c: 'red', r: 10 }));
          s.group(roots).show(0.2);
          s.at('delta');
          s.tex(() => `\\Delta=${f2(m.v * m.v - 4 * m.v)}`, [X, 350], { size: 60, c: 'ink' }).show();
          s.label(() => (m.v < 3.95 ? '$\\green{\\text{碰不着}}$' : m.v > 4.05 ? '$\\red{\\text{坠穿了}}$' : '$\\red{\\text{刚好碰到}}$'), [X, 430], { size: 50 }).show(0.5, { delay: 0.4 });
          m.to(2.4, 1.8, { delay: 1.6 });
          s.at('eq');
          const e = s.tex('m^2-4m<0', [X, 556], { size: 62, c: 'green' });
          e.write(1);
          s.at('again');
          e.pulse(0.9, { by: 1.15 });
          m.to(3.6, 2);
        },
      },
      {
        title: '两个因式比符号',
        say: ['拆开，是 m 乘以 m 减 4。[l1]金色的线是第一个因式，过了 0 才变正；[l2]蓝色的是第二个，过了 4 才变正。', '让 m 从左往右走。[z1]最左边，两个都是负，乘出来是正；[z2]过了 0，一个变号，乘积变成负；[z3]过了 4，又一个变号，乘积又是正。[curve]把乘积画出来，就是一条抛物线，[ans]要小于 0，就取两个根的中间。'],
        draw(s) {
          const V = { x: [-2.2, 6.4], y: [-4.6, 5.4], box: [180, 14, 760, 380], xstep: 2, ystep: 2, grid: false };
          const g = s.plane(V);
          const m = s.num(-1.8, { min: -2, max: 6, step: 0.1, label: '$m$', fmt: f1 });
          const X = 1102;
          s.at(0);
          s.tex('m^2-4m<0', [X, 70], { size: 48, c: 'dim' }).show();
          s.at(0.4);
          g.show(0.5);
          const e = s.tex('\\p{a}{\\gold{m}}\\,\\p{b}{\\blue{(m-4)}}<0', [X, 154], { size: 46 });
          e.write(0.9);
          const px = (x) => g.P([x, 0])[0];
          // 三行正负号：绿色是正，粉色是负
          const row = (y, name, cuts, sg) => {
            const seg = cuts.slice(1).map((b, i) => {
              const c = sg[i] > 0 ? 'green' : 'pink';
              const q = s.rect(px(cuts[i]) + 3, y - 24, px(b) - px(cuts[i]) - 6, 48, { c, fill: 0.3, w: 2.5, glow: 0 });
              q.kids.push(s.label(sg[i] > 0 ? '+' : '−', [(px(cuts[i]) + px(b)) / 2, y], { size: 44, c }));
              return q;
            });
            return [s.label(name, [96, y], { size: 40 }), ...seg];
          };
          s.at('l1');
          g.line([-2.2, -2.2], [5.4, 5.4], { c: 'gold', w: 5 }).draw(0.8);
          s.group(row(440, '$\\gold{m}$', [-2.2, 0, 6.4], [-1, 1])).show(0.5, { gap: 0.5, delay: 0.5 });
          s.at('l2');
          g.line([-0.6, -4.6], [6.4, 2.4], { c: 'blue', w: 5 }).draw(0.8);
          s.group(row(506, '$\\blue{m-4}$', [-2.2, 4, 6.4], [-1, 1])).show(0.5, { gap: 0.5, delay: 0.5 });
          const prod = row(586, '乘积', [-2.2, 0, 4, 6.4], [1, -1, 1]);
          s.at('z1', -1.4);
          s.line(() => [px(m.v), 14], () => [px(m.v), 622], { c: 'ink', w: 3, dash: true }).show();
          const on = (y) => [m.v, y > -4.6 && y < 5.5 ? y : 99]; // 跑出坐标框的点不画
          g.dot(() => on(m.v), { c: 'gold', r: 11 }).pop();
          g.dot(() => on(m.v - 4), { c: 'blue', r: 11 }).pop();
          m.to(-0.8, 1.6);
          prod[0].show();
          const r = () => Math.round(m.v * 10) / 10;
          const b = () => (r() < 4 ? `(${f1(r() - 4)})` : f1(r() - 4));
          const eq = s.group(
            s.tex(() => `\\gold{${f1(r())}}\\times\\blue{${b()}}`, [X, 236], { size: 44 }),
            s.tex(() => `=${r() * (r() - 4) < 0 ? '\\pink' : '\\green'}{${f2(r() * (r() - 4))}}`, [X, 300], { size: 50 }),
          );
          eq.show();
          s.at('z1', 1);
          prod[1].show();
          s.at('z2', -0.3);
          m.to(1.5, 1.4);
          prod[2].show(0.5, { delay: 1.4 });
          s.at('z3', -0.3);
          m.to(5, 1.4);
          prod[3].show(0.5, { delay: 1.4 });
          s.at('curve');
          g.curve((x) => x * (x - 4), [-1.1, 5.2], { c: 'green', w: 6 }).draw(1.4);
          g.dot(() => on(m.v * (m.v - 4)), { c: 'green', r: 11 }).show(0.3, { delay: 1 });
          s.at('ans');
          prod[2].pulse(0.9, { by: 1.8 });
          m.to(2, 1.4);
          s.tex('0<m<4', [X, 400], { size: 56, c: 'pink' }).pop(0.5, { delay: 0.5 });
          s.group(g.dot([0, 0], { c: 'pink', r: 10, hollow: true }), g.dot([4, 0], { c: 'pink', r: 10, hollow: true })).pop();
        },
        ask: { q: '回到旋钮：答案就是 0 小于 m 小于 4 吗？', options: ['对，正好是这一段', '不对，漏了一个数', '不对，多了一些数'], answer: 1, why: '判别式管得住每一条抛物线。可是有一个 m，会让它根本不是抛物线。' },
      },
      {
        title: '绷直的那一刻',
        say: '把 m 往回拧，[zero]正好拧到 0。[flat]平方项没了，曲线绷成一条直线，高度是 1，[ok]稳稳悬着，它也合格！[why]判别式是管抛物线的，m 等于 0 的时候，得单独看一眼。[neg]再往下拧成负的，开口朝下，两头就垂了下去。[ans]所以答案是 0 到 4，0 能取，4 不能取。',
        draw(s) {
          const g = s.plane(VIEW);
          const m = s.num(2.6, { min: -2, max: 6, step: 0.1, label: '$m$', fmt: f1 });
          s.at(0);
          g.show(0.4);
          const { cur, bad, nail } = rope(s, g, m);
          s.group(cur, nail).show(0.4);
          bad.show(0.1);
          const X = 1036;
          s.at(0.3);
          const dial = s.tex(() => `m=${Math.abs(m.v) < 0.05 ? 0 : f1(m.v)}`, [X, 110], { size: 84, c: 'gold' });
          dial.show();
          const st = s.label(() => (fine(m.v) ? '$\\green{\\text{全悬着，合格}}$' : m.v > 0 ? '$\\red{\\text{中间碰线了}}$' : '$\\red{\\text{两头垂下去了}}$'), [X, 210], { size: 46 });
          st.show(0.5, { delay: 0.5 });
          m.to(0, Math.max(1.6, s.marks.zero - 0.3 + 0.5));
          s.at('zero', 0.5);
          dial.pulse(0.9, { by: 1.3 });
          s.at('flat');
          const e = s.tex('y=0\\cdot x^2+0\\cdot x+1', [X, 330], { size: 42, c: 'blue' });
          e.show();
          cur.pulse(1, { by: 2, delay: 0.8 });
          s.at('ok', 0.3);
          g.brace([1.2, 0], [1.2, 1], { side: 1, c: 'green', label: '1', lab: { size: 44 } }).draw(0.5).hide(0.4, { delay: Math.max(2, s.span('ok', 'neg') - 0.6) });
          st.pulse(0.9, { by: 1.2 });
          s.at('why');
          e.pulse(0.9, { by: 1.12 });
          s.at('neg');
          e.hide(0.4);
          m.to(-0.8, 2);
          s.at('ans', -0.2);
          m.to(0, 1);
          m.to(3.9, 2, { delay: 1.4 });
          const N = s.numline({ x: [-2, 6], at: [870, 470, 340], step: 2, size: 26 });
          N.show(0.4);
          N.interval(0, 4, { c: 'green', open: 'r', dy: 0, w: 10 }).draw(1);
          s.tex('0\\le m<4', [X, 586], { size: 64, c: 'green' }).show(0.5, { delay: 0.6 });
          N.line(() => [m.v, 14], () => [m.v, 46], { c: 'gold', w: 6 }).show();
        },
      },
      {
        title: '会跑的根',
        say: '字母还会藏在根里。[eq]看这个，两个根是 1 和 a，解应该在中间。[left]a 往左拖，中间越来越窄；[meet]拖到 1，两个根碰在一起，一段也不剩，没有解；[cross]再往左，a 跑到了 1 的左边，解又长了出来，变成 a 到 1。[note]所以得先问谁在左、谁在右，再写中间。',
        draw(s) {
          const g = s.plane({ x: [-3.4, 5.6], y: [-3.4, 6.2], box: [40, 14, 760, 620], xstep: 1, ystep: 2, grid: false });
          const a = s.num(4, { min: -3, max: 5, step: 0.1, label: '$a$', fmt: f1 });
          const lo = () => Math.min(1, a.v);
          const hi = () => Math.max(1, a.v);
          const same = () => Math.abs(a.v - 1) < 0.049;
          s.at(0);
          g.show(0.4);
          const fn = (x) => (x - 1) * (x - a.v);
          g.curve((x) => fn(x), [-3.4, 5.6], { c: 'blue', w: 5 }).draw(1);
          s.at('eq', -0.4);
          const X = 1036;
          s.tex('(x-1)(x-a)<0', [X, 100], { size: 48 }).show();
          g.area((x) => Math.min(0, fn(x)), [lo, hi], { c: 'pink', fill: 0.35 }).show(0.6, { delay: 1 });
          const seg = g.line(() => [lo(), 0], () => [hi(), 0], { c: 'pink', w: 13 });
          seg.show(0.6, { delay: 1 });
          g.dot([1, 0], { c: 'ink', r: 13, hollow: true }).pop(0.4, { delay: 0.4 });
          g.dot(() => [a.v, 0], { c: 'gold', r: 13, hollow: true }).pop(0.4, { delay: 0.9 });
          g.label('$1$', [1, 0], { size: 44, dir: 'up', gap: 20 }).show(0.4, { delay: 0.4 });
          g.label(() => (Math.abs(a.v - 1) < 0.45 ? '' : '$a$'), () => [a.v, 0], { size: 48, c: 'gold', dir: 'up', gap: 20 }).show(0.4, { delay: 0.9 });
          s.at('eq', 0.6);
          s.tex(() => `a=${f1(a.v)}`, [X, 230], { size: 76, c: 'gold' }).show();
          s.label('解集', [X, 360], { size: 38, c: 'dim' }).show(0.4, { delay: 0.6 });
          const ans = s.tex(() => (same() ? '\\varnothing' : a.v > 1 ? '1<x<\\gold{a}' : '\\gold{a}<x<1'), [X, 436], { size: 72, c: 'pink' });
          ans.show(0.5, { delay: 0.6 });
          s.at('left');
          a.to(1.3, Math.max(1.5, s.span('left', 'meet')));
          s.at('meet', 0.1);
          a.to(1, 0.6);
          ans.pulse(0.9, { by: 1.25, delay: 0.7 });
          s.at('cross');
          a.to(-2, 3);
          ans.pulse(0.9, { by: 1.15, delay: 3.2 });
          s.at('note');
          a.to(3.4, 1.7, { delay: 0.6 });
          a.to(-1.5, 1.7, { delay: 2.8 });
        },
      },
      {
        title: '先问三句',
        say: '带字母的二次不等式，先问三句：[c1]平方项的系数会不会是 0？[c2]有没有根？[c3]两个根，谁左谁右？[last]问完，画一条曲线，该取哪一段，一眼就看到了。',
        draw(s) {
          const g = s.plane(VIEW);
          const m = s.num(3);
          s.at(0);
          g.show(0.4);
          const { cur, bad, nail } = rope(s, g, m);
          s.group(cur, nail).show(0.4);
          bad.show(0.1);
          m.to(0.8, 2.4);
          const X = 860;
          const it = (y, n, t) => [s.label(n, [X, y], { size: 56, c: 'gold', weight: 700 }), s.label(t, [X + 40, y], { size: 44, dir: 'right', gap: 0 })];
          s.at('c1');
          s.group(it(140, '1', '系数是 0 吗')).show(0.4);
          m.to(0, 1.3);
          s.at('c2');
          s.group(it(270, '2', '有没有根')).show(0.4);
          m.to(5.4, 1.4);
          s.at('c3');
          s.group(it(400, '3', '谁左，谁右')).show(0.4);
          const w = () => Math.sqrt(Math.max(0, 0.25 - 1 / Math.max(m.v, 0.01)));
          s.group([-1, 1].map((k) => g.dot(() => (m.v >= 4 ? [-0.5 + k * w(), 0] : [-0.5, -9]), { c: 'red', r: 11 }))).show(0.3);
          s.at('last');
          m.to(2, 1.6);
          cur.pulse(1, { by: 1.8, delay: 1.8 });
          s.label('画图，再读图', [1030, 540], { size: 46, c: 'green' }).show(0.5, { delay: 0.8 });
        },
      },
    ],
  };
};
