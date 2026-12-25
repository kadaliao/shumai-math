// 基本不等式
// 核心画面：半圆的直径由 a、b 两段接成，接头处的杆子高是根号 ab，怎么滑都高不过半径；接头被卡住时，等号就取不到
export default ({ PI, range, lerp }) => {
  const f1 = (v) => String(+v.toFixed(1));
  const f2 = (v) => v.toFixed(2);
  const half = (c, r) => (g, o) => g.path(() => range(97).map((i) => {
    const t = (PI * i) / 96;
    const R = r();
    const x = c();
    return [x + R * Math.cos(t), R * Math.sin(t)];
  }), o);

  return {
    scenes: [
      {
        title: '一多一少',
        say: '一架旧天平，[arm]左臂短，右臂长。[buy]你要买 2 公斤糖，店里只有一个 1 公斤的砝码。[one]老板把砝码放左边，右边称出一份；[two]再把砝码放右边，左边称出一份。[sum]他说：一少一多，正好抵消。[q]真的正好是 2 公斤吗？',
        draw(s) {
          const O = [470, 130];
          const LA = 210;
          const LB = 315; // 臂长 2 比 3
          const th = s.num(0);
          const L = () => [O[0] - LA * Math.cos(th.v), O[1] - LA * Math.sin(th.v)];
          const R = () => [O[0] + LB * Math.cos(th.v), O[1] + LB * Math.sin(th.v)];
          const D = 250;
          const KG = 92;
          const pan = (P) => s.path(() => {
            const [x, y] = P();
            return [[x - 80, y + D], [x, y], [x + 80, y + D], [x - 80, y + D]];
          }, { c: 'dim', w: 4 });
          const post = s.path([O, [O[0], 560], [O[0] - 110, 560], [O[0] + 110, 560]], { c: 'dim', w: 9 });
          const beamL = s.line(L, O, { c: 'gold', w: 13 });
          const beamR = s.line(O, R, { c: 'blue', w: 13 });
          const hub = s.dot(O, { c: 'ink', r: 13 });
          s.at(0.1);
          post.draw(0.6);
          s.group(beamL, beamR).draw(0.6, { delay: 0.2 });
          s.group(pan(L), pan(R)).show(0.5, { delay: 0.6 });
          hub.show(0.3, { delay: 0.3 });
          s.at('arm', -0.3);
          const la = s.label('短', [372, 190], { size: 42, c: 'gold' });
          const lb = s.label('长', [628, 190], { size: 42, c: 'blue' });
          la.pop();
          beamL.pulse(0.7, { by: 1.5 });
          lb.pop(0.5, { delay: 0.8 });
          beamR.pulse(0.7, { by: 1.5, delay: 0.8 });
          // 砝码先在左盘，再到右盘
          const side = s.num(0);
          const wAt = () => {
            const [a, b] = [L(), R()];
            const u = side.v;
            return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + D - Math.sin(u * PI) * 190];
          };
          const w = s.poly(() => {
            const [x, y] = wAt();
            return [[x - 38, y - 4], [x + 38, y - 4], [x + 26, y - 78], [x - 26, y - 78]];
          }, { c: 'ink', fill: 0.35, w: 4 });
          const wl = s.label('1', () => [wAt()[0], wAt()[1] - 40], { size: 46, weight: 700 });
          s.at('buy');
          s.label('糖 **2** 公斤', [1070, 92], { size: 46, c: 'green' }).show();
          s.at('buy', 1.6);
          s.group(w, wl).show(0.4);
          th.to(-0.14, 0.7, { delay: 0.2 });
          // 两份糖：重量按杠杆平衡算，2/3 公斤和 3/2 公斤
          const m1 = s.num(0);
          const m2 = s.num(0);
          const go1 = s.num(0);
          const go2 = s.num(0);
          const sugar = (P, m, go, c, X) => s.poly(() => {
            const [x, y] = P();
            const cx = lerp(x, X, go.v);
            const by = lerp(y + D - 3, 556, go.v) - Math.sin(go.v * PI) * 120;
            const h = KG * m.v;
            return [[cx - 44, by], [cx + 44, by], [cx + 44, by - h], [cx - 44, by - h]];
          }, { box: true, c, fill: 0.7, w: 3 });
          const b1 = sugar(R, m1, go1, 'pink', 1000);
          const b2 = sugar(L, m2, go2, 'orange', 1136);
          s.at('one', 0.6);
          b1.show(0.1);
          m1.to(2 / 3, 1.5);
          th.to(0, 0.7, { delay: 0.9 });
          s.line([930, 560], [1206, 560], { c: 'dim', w: 5 }).draw(0.6, { delay: 1.4 });
          go1.to(1, 0.9, { delay: 1.8 });
          s.at('two', -0.2);
          th.to(0.14, 0.7, { delay: 0.5 });
          side.to(1, 1);
          s.at('two', 0.9);
          b2.show(0.1);
          m2.to(1.5, 1.4);
          th.to(0, 0.7, { delay: 0.8 });
          s.at('sum');
          go2.to(1, 1);
          s.label('少', [1000, 456], { size: 42, c: 'pink' }).pop(0.5, { delay: 1.3 });
          s.label('多', [1136, 384], { size: 42, c: 'orange' }).pop(0.5, { delay: 1.8 });
          s.at('q');
          s.label('= 2 ?', [1070, 220], { size: 84, c: 'red', weight: 700 }).pop();
        },
        ask: { q: '两份糖加起来，到底是多少？', options: ['正好 2 公斤，一多一少抵消了', '不到 2 公斤，你亏了', '超过 2 公斤，老板亏了'], answer: 2, why: '不管两条臂差多少，老板总是给多。想知道为什么，先来看一个半圆。' },
      },
      {
        title: '半圆里的杆子',
        say: '把两个数画成两段，[a]一段 2，[b]一段 8，接起来当直径，画个半圆。[r]半径是总长的一半，5，正是两个数的平均。[h]在接头处竖一根杆子，顶到圆上。有多高呢？[tri]左边这个三角形，转个身，再放大，正好盖住右边那个，它们相似。[sq]所以高的平方，等于两段相乘，[num]高是 4，比半径矮。',
        draw(s) {
          const g = s.plane({ x: [-0.4, 10.4], y: [-1.1, 5.6], box: [40, 20, 850, 600], axes: false });
          const X = 1070;
          s.at(0.3);
          const A = g.line([0, 0], [2, 0], { c: 'gold', w: 10 });
          const B = g.line([2, 0], [10, 0], { c: 'blue', w: 10 });
          s.group(A, B).draw(0.6, { gap: 0.4 });
          s.at('a');
          g.label('2', [1, 0], { size: 50, c: 'gold', dir: 'down', gap: 12 }).pop();
          s.at('b');
          g.label('8', [6, 0], { size: 50, c: 'blue', dir: 'down', gap: 12 }).pop();
          half(() => 5, () => 5)(g, { c: 'violet', w: 5 }).draw(1.4, { delay: 0.7 });
          s.at('r');
          const rr = g.line([5, 0], [5, 5], { c: 'green', w: 7 });
          rr.draw(0.7);
          g.dot([5, 0], { c: 'green', r: 8 }).show(0.3);
          const rl = g.label('5', [5, 2.6], { size: 50, c: 'green', dir: 'right' });
          rl.pop(0.5, { delay: 0.5 });
          s.at('r', 1.4);
          s.tex('\\frac{\\gold{2}+\\blue{8}}{2}=\\green{5}', [X, 110], { size: 56 }).show();
          s.at('h');
          s.group(rr, rl).dim(0.45);
          const h = g.line([2, 0], [2, 4], { c: 'pink', w: 9 });
          h.draw(0.8);
          const hl = g.label('?', [2, 2.1], { size: 60, c: 'pink', dir: 'left' });
          hl.pop(0.5, { delay: 0.6 });
          s.at('tri', -0.5);
          s.group(rr, rl).hide(0.4);
          const big = g.poly([[2, 0], [2, 4], [10, 0]], { c: 'blue', w: 4, fill: 0.14 });
          const tri = g.poly([[2, 0], [0, 0], [2, 4]], { c: 'gold', w: 4, fill: 0.4 });
          const still = g.poly([[2, 0], [0, 0], [2, 4]], { c: 'gold', w: 4, fill: 0.14 });
          s.group(still, tri, big).show(0.5, { gap: 0.3 });
          s.at('tri', 1.5);
          tri.turn(-PI / 2, 1.4, { about: [2, 0] });
          tri.scale(2, 1.2, { about: [2, 0], delay: 1.6 });
          s.at('sq', -0.1);
          tri.fill(0.18, 0.4);
          s.tex('\\frac{\\gold{2}}{\\pink{h}}=\\frac{\\pink{h}}{\\blue{8}}', [X, 290], { size: 56 }).show();
          s.tex('\\pink{h}^2=\\gold{2}\\times\\blue{8}', [X, 430], { size: 54 }).show(0.5, { delay: 1 });
          s.at('num');
          s.tex('\\pink{h}=\\sqrt{16}=4', [X, 540], { size: 54 }).show();
          hl.set('4');
          h.pulse(0.9, { by: 1.7, delay: 0.3 });
        },
      },
      {
        title: '高不过半径',
        say: '总长不变，拖动接头。[left]往边上走，杆子矮下去；[mid]往中间走，杆子长高，[top]到正中间，两段都是 5，杆子和半径一样高，到头了。[ineq]这就是基本不等式：两个正数，{$\\sqrt{ab}$|根号 a b}不超过它们的平均数，[eq]只有 a 等于 b 才相等。[max]和固定的时候，相等，乘积就最大。',
        draw(s) {
          const g = s.plane({ x: [-0.4, 10.4], y: [-1.1, 5.6], box: [40, 20, 850, 600], axes: false });
          const a = s.num(2, { min: 0.2, max: 9.8, step: 0.1, label: '$a$（$a+b=10$）', fmt: f1 });
          const h = () => Math.sqrt(a.v * (10 - a.v));
          const X = 1070;
          s.at(0);
          half(() => 5, () => 5)(g, { c: 'violet', w: 5 }).show(0.4);
          g.line([0, 0], () => [a.v, 0], { c: 'gold', w: 10 }).show(0.4);
          g.line(() => [a.v, 0], [10, 0], { c: 'blue', w: 10 }).show(0.4);
          g.label(() => f1(a.v), () => [Math.max(0.15, a.v / 2), 0], { size: 46, c: 'gold', dir: 'down', gap: 12 }).show(0.4);
          g.label(() => f1(10 - a.v), () => [Math.min(9.85, (10 + a.v) / 2), 0], { size: 46, c: 'blue', dir: 'down', gap: 12 }).show(0.4);
          g.line([-0.2, 5], [10.2, 5], { c: 'green', w: 4, dash: true }).draw(0.8, { delay: 0.3 });
          const rr = g.line([5, 0], [5, 5], { c: 'green', w: 5, a: 0.6 });
          rr.show(0.4);
          const rod = g.line(() => [a.v, 0], () => [a.v, h()], { c: 'pink', w: 11 });
          rod.show(0.4);
          g.dot(() => [a.v, h()], { c: 'pink', r: 12 }).show(0.4);
          s.at(0.6);
          s.label(() => `半径 **5**`, [X, 90], { size: 48, c: 'green' }).show();
          s.label(() => `杆高 **${f2(h())}**`, [X, 164], { size: 48, c: 'pink' }).show();
          s.at('left', -0.5);
          a.to(0.4, 1.8);
          s.at('mid');
          a.to(5, Math.max(1.6, s.span('mid', 'top') + 0.4));
          s.at('top', 0.7);
          rod.pulse(0.9, { by: 1.6 });
          a.to(6.4, 0.8, { delay: 1.6 });
          a.to(5, 0.8, { delay: 2.6 });
          s.at('ineq');
          const e = s.tex('\\pink{\\sqrt{ab}}\\le\\green{\\frac{a+b}{2}}', [X, 320], { size: 66 });
          e.write(1);
          a.to(8, 2.4, { delay: 0.6 });
          s.at('eq', -0.3);
          a.to(5, 1.4);
          s.tex(() => (Math.abs(a.v - 5) < 0.049 ? 'a=b' : 'a\\ne b'), [X, 434], { size: 52 }).show();
          s.at('max');
          const pr = s.label(() => `乘积 $${String(+(a.v * (10 - a.v)).toFixed(2))}$`, [X, 550], { size: 48 });
          pr.show();
          pr.pulse(0.9, { by: 1.2, delay: 0.6 });
          a.to(3, 1, { delay: 1 });
          a.to(5, 1.2, { delay: 2.1 });
        },
      },
      {
        title: '乘积固定',
        say: '反过来，把杆子的高定死，就是 1，[fix]也就是两段乘起来等于 1。[pull]两段越悬殊，半圆就撑得越大；[same]两段都是 1，直径最短，是 2。[scale]天平上那两份糖，一份是三分之二，一份是二分之三，乘起来也是 1。[gain]不相等，加起来就一定超过 2，[boss]老板每回都亏。',
        draw(s) {
          const g = s.plane({ x: [-1.62, 1.62], y: [-0.36, 1.9], box: [40, 16, 850, 612], axes: false });
          const t = s.num(1.3, { min: 0.4, max: 2.5, step: 0.01, label: '第一段的长', fmt: f2 });
          const D = () => t.v + 1 / t.v;
          const F = () => -D() / 2 + t.v;
          const X = 1070;
          s.at(0);
          half(() => 0, () => D() / 2)(g, { c: 'violet', w: 5 }).draw(0.8);
          const s1 = g.line(() => [-D() / 2, 0], () => [F(), 0], { c: 'orange', w: 11 });
          const s2 = g.line(() => [F(), 0], () => [D() / 2, 0], { c: 'pink', w: 11 });
          s.group(s1, s2).show(0.4);
          g.label(() => f2(t.v), () => [-D() / 2 + t.v / 2, 0], { size: 44, c: 'orange', dir: 'down', gap: 12 }).show(0.4);
          g.label(() => f2(1 / t.v), () => [F() + 1 / t.v / 2, 0], { size: 44, c: 'pink', dir: 'down', gap: 12 }).show(0.4);
          const lid = g.line([-1.55, 1], [1.55, 1], { c: 'dim', w: 3, dash: true });
          lid.draw(0.8, { delay: 0.3 });
          const rod = g.line(() => [F(), 0], () => [F(), 1], { c: 'ink', w: 10 });
          rod.show(0.4);
          g.label('$1$', () => [F(), 0.5], { size: 50, dir: 'right' }).show(0.4, { delay: 0.3 });
          s.at('fix');
          rod.pulse(0.9, { by: 1.6 });
          s.tex(() => `\\orange{${f2(t.v)}}\\times\\pink{${f2(1 / t.v)}}=1`, [X, 100], { size: 48 }).show();
          s.at('pull');
          t.to(2.4, 1.8);
          const tot = s.tex(() => `\\orange{${f2(t.v)}}+\\pink{${f2(1 / t.v)}}`, [X, 270], { size: 48 });
          const sum = s.tex(() => `=${f2(D())}`, [X, 350], { size: 72, c: 'gold' });
          s.group(tot, sum).show(0.5, { gap: 0.3 });
          s.at('same', -0.4);
          t.to(1, 1.6);
          sum.pulse(0.9, { by: 1.25, delay: 1.6 });
          s.at('scale');
          t.to(1.5, 1.8);
          s1.pulse(0.8, { by: 1.6, delay: 1.9 });
          s2.pulse(0.8, { by: 1.6, delay: 2.4 });
          s.at('gain');
          const ge = s.tex('x+\\frac1x\\ge 2', [X, 516], { size: 66, c: 'green' });
          ge.show();
          sum.pulse(0.9, { by: 1.25 });
          s.at('boss');
          t.to(2.2, 1);
          t.to(1.5, 1, { delay: 1.2 });
        },
        ask: { q: '$\\sqrt{x^2+4}+\\dfrac{1}{\\sqrt{x^2+4}}$ 的两项乘起来也是 1。它的最小值是 2 吗？', options: ['是，套上刚才的结论就行', '不是，最小值比 2 大'], answer: 1, why: '要等于 2，两段都得正好是 1。这里的第一段，能变成 1 吗？' },
      },
      {
        title: '卡住的接头',
        say: '看第一段。[root]x 平方加 4，再开根号，最小也有 2，[jam]它缩到 2 就卡住了，缩不到 1。[ghost]那个直径是 2 的半圆，看得见，够不着。[move]拖一拖 x，直径变大又变小，[real]最小是 2.5，在 x 等于 0 的时候。[rule]写完不等号，一定要问：等号取得到吗？',
        draw(s) {
          const g = s.plane({ x: [-2.05, 2.05], y: [-0.42, 2.45], box: [40, 16, 850, 612], axes: false });
          const x = s.num(2.6, { min: -3, max: 3, step: 0.1, label: '$x$', fmt: (v) => f1(v).replace('-', '−') });
          const t = () => Math.sqrt(x.v * x.v + 4);
          const D = () => t() + 1 / t();
          const F = () => -D() / 2 + t();
          const X = 1070;
          s.at(0);
          half(() => 0, () => D() / 2)(g, { c: 'violet', w: 5 }).draw(0.8);
          const s1 = g.line(() => [-D() / 2, 0], () => [F(), 0], { c: 'orange', w: 11 });
          const s2 = g.line(() => [F(), 0], () => [D() / 2, 0], { c: 'pink', w: 11 });
          s.group(s1, s2).show(0.4);
          g.line([-2, 1], [2, 1], { c: 'dim', w: 3, dash: true }).draw(0.7, { delay: 0.2 });
          g.line(() => [F(), 0], () => [F(), 1], { c: 'ink', w: 10 }).show(0.4);
          g.label(() => f2(t()), () => [-D() / 2 + t() / 2, 0], { size: 44, c: 'orange', dir: 'down', gap: 12 }).show(0.4);
          g.label(() => f2(1 / t()), () => [F() + 0.5 / t(), 0], { size: 44, c: 'pink', dir: 'down', gap: 12 }).show(0.4);
          s.at('root', -0.6);
          s1.pulse(0.8, { by: 1.6 });
          s.tex(() => `\\orange{\\sqrt{x^2+4}}=${f2(t())}`, [X, 110], { size: 48 }).show();
          s.tex(() => `x=${f1(x.v).replace('-', '−')}`, [X, 190], { size: 48 }).show(0.4, { delay: 0.4 });
          s.at('root', 0.6);
          x.to(0, Math.max(1.6, s.span('root', 'jam') - 0.4));
          s.at('jam', 0.3);
          const stop = g.rect(() => F() - 0.1, 0.03, 0.06, 0.5, { c: 'red', w: 4, fill: 0.7 });
          stop.pop();
          stop.pulse(0.9, { by: 1.6, delay: 0.5 });
          s.at('ghost');
          half(() => 0, () => 1)(g, { c: 'green', w: 4, dash: true }).draw(1.2);
          g.label('直径 2', [0, 0.42], { size: 40, c: 'green' }).show(0.5, { delay: 0.8 });
          stop.hide(0.4, { delay: 1.4 });
          s.at('move');
          s.label(() => `直径 $${f2(D())}$`, [X, 280], { size: 58, c: 'gold' }).show();
          x.to(-2.4, 2);
          s.at('real', -0.3);
          x.to(0, 1.3);
          s.tex('\\text{最小值 }2.5', [X, 400], { size: 56, c: 'gold' }).pop(0.5, { delay: 1.2 });
          s.at('rule');
          s.label('等号取得到吗 ?', [X, 546], { size: 48, c: 'red' }).show();
          x.to(1.8, 1.8, { delay: 0.6 });
          x.to(0, 1.6, { delay: 2.8 });
        },
      },
      {
        title: '抵不掉',
        say: '回到那架天平，秤杆就是直径。[off]支点越偏，老板多给的越多；[mid]只有支点在正中间，才正好是 2 公斤。[three]用它之前，先查三样：[p1]两个数都是正的，[p2]和或者积固定，[p3]还有，真的能相等。',
        draw(s) {
          const a = s.num(4);
          const u = 48;
          const [X0, Y0] = [130, 316];
          const px = () => X0 + a.v * u;
          const h = () => Math.sqrt(a.v * (10 - a.v)) * u;
          const D = 170;
          s.at(0);
          s.line([X0 - 20, Y0 - 5 * u], [X0 + 10 * u + 20, Y0 - 5 * u], { c: 'green', w: 4, dash: true }).draw(0.7, { delay: 0.8 });
          s.path(() => range(97).map((i) => [X0 + 5 * u + 5 * u * Math.cos((PI * i) / 96), Y0 - 5 * u * Math.sin((PI * i) / 96)]), { c: 'violet', w: 5 }).draw(1, { delay: 0.4 });
          const pan = (x) => s.path([[x - 62, Y0 + D], [x, Y0], [x + 62, Y0 + D], [x - 62, Y0 + D]], { c: 'dim', w: 4 });
          s.group(pan(X0), pan(X0 + 10 * u)).show(0.4);
          s.line(() => [px(), Y0], () => [px(), 580], { c: 'dim', w: 9 }).show(0.3);
          s.line(() => [px() - 90, 580], () => [px() + 90, 580], { c: 'dim', w: 9 }).show(0.3);
          s.line([X0, Y0], () => [px(), Y0], { c: 'gold', w: 12 }).show(0.3);
          s.line(() => [px(), Y0], [X0 + 10 * u, Y0], { c: 'blue', w: 12 }).show(0.3);
          const rod = s.line(() => [px(), Y0], () => [px(), Y0 - h()], { c: 'pink', w: 11 });
          rod.draw(0.7, { delay: 1 });
          s.dot(() => [px(), Y0], { c: 'ink', r: 12 }).show(0.3);
          // 右边是称出来的两份糖：臂长之比，和它的倒数
          const KG = 78;
          const base = 420;
          const m1 = () => a.v / (10 - a.v);
          const sack = (x, m, c) => [
            s.rect(x - 46, () => base - KG * m(), 92, () => KG * m(), { c, fill: 0.6, w: 3 }),
            s.label(() => f2(m()), () => [x, base - KG * m() - 28], { size: 38, c }),
          ];
          s.at(0.6);
          s.line([850, base + 3], [1230, base + 3], { c: 'dim', w: 5 }).draw(0.5);
          s.group(sack(950, m1, 'pink'), sack(1130, () => 1 / m1(), 'orange')).show(0.5, { gap: 0.2 });
          const sum = s.label(() => `一共 **${f2(m1() + 1 / m1())}** 公斤`, [1040, 70], { size: 50, c: 'gold' });
          sum.show(0.5, { delay: 0.6 });
          s.at('off', -0.3);
          a.to(2.6, 1.8);
          s.at('mid');
          a.to(5, 1.5);
          sum.pulse(0.9, { by: 1.2, delay: 1.6 });
          s.at('three', 0.4);
          a.to(3.6, 2.2);
          const it = (x, t) => s.label(t, [x, 540], { size: 72, c: 'gold', weight: 700 });
          [['p1', 900, '正'], ['p2', 1040, '定'], ['p3', 1180, '等']].forEach(([m, x, t]) => {
            s.at(m, -0.1);
            it(x, t).pop();
          });
          s.at('p3', 0.2);
          a.to(5, 1.6);
          rod.pulse(0.9, { by: 1.6, delay: 1.7 });
        },
      },
    ],
  };
};
