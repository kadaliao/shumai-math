// 多边形的面积
// 核心画面：平行四边形剪下一角平移过去，变成长方形；两个一样的三角形（梯形）拼成平行四边形
export default ({ PI, range, lerp }) => {
  return {
    scenes: [
      {
        title: '铺不整齐的花坛',
        say: '花坛有多大？铺上小方砖数一数。[r1]长方形的好办，一块一块铺过去，[n]一行 6 块，铺 3 行，18 块。[name]一个面有多大，就叫它的面积。[p]可这个花坛是歪的，[bad]小方砖一铺，两头不是缺一角，就是多一块。[q]它到底有多大呢？',
        draw(s) {
          const U = 70;
          const g = s.cells([80, 190], 6, 3, { u: U, c: 'gold', fill: 0.4 });
          const edge = s.rect(80, 190, 6 * U, 3 * U, { c: 'gold', w: 6 });
          s.at(0.1).group(edge).draw(0.8);
          s.at('r1').group(g).show(0.05);
          g.draw(1.8);
          const t = s.label('6 × 3 = 18 块', [80 + 3 * U, 465], { size: 46, c: 'gold' });
          const nm = s.label('面积', [80 + 3 * U, 120], { size: 56, c: 'gold' });
          s.at('name').group(nm).pop();
          s.at('name', 0.2).group(edge).pulse(0.8, { by: 2 });
          s.at('n', 1).group(t).show();
          // 歪的花坛：底 6，高 3，斜过去 2 格
          const X = 640;
          const P = (x, y) => [X + x * U, 400 - y * U];
          const par = [P(0, 0), P(6, 0), P(8, 3), P(2, 3)];
          const body = s.poly(par, { c: 'pink', w: 6, fill: 0.12 });
          s.at('p').group(g, edge, t, nm).dim(0.22);
          s.at('p').group(body).draw(0.9);
          const inside = (x, y) => { const l = (y * 2) / 3; return x >= l && x <= 6 + l; };
          const whole = [];
          const part = [];
          for (let j = 0; j < 3; j++)
            for (let i = 0; i < 8; i++) {
              const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].filter(([a, b]) => inside(a, b)).length;
              const tile = (o) => s.poly([P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], { w: 2, glow: 0, ...o });
              if (c === 4) whole.push(tile({ c: 'gold', fill: 0.35 }));
              else if (inside(i + 0.5, j + 0.5) || c > 0) part.push(tile({ c: 'red', fill: 0.25 }));
            }
          s.at('bad').group(whole).show(0.3, { gap: 0.05 });
          s.at('bad', 0.9).group(part).show(0.3, { gap: 0.08 });
          s.at('q').group(s.label('有多大？', [X + 4 * U, 465], { size: 56, c: 'pink' })).pop();
          s.at('q', 0.6).group(part).pulse(0.8, { by: 1.8 });
        },
        ask: { q: '这个平行四边形，底是 6，斜边比 3 长一点，高是 3。猜猜它有几块砖那么大？', options: ['正好 18 块', '比 18 块多，因为它的边更长', '比 18 块少，因为它歪了'], why: '光看很难说准。要是能把它变成长方形，就好数了。' },
      },
      {
        title: '剪一刀，移过去',
        say: '办法就藏在它自己身上。[h]沿着高剪一刀，[cut]剪下这个三角形，[mv]平平地移到右边去。[fit]严丝合缝，变成了一个长方形！[same]一点没多，一点没少，大小没变。[l]长方形的长，就是原来的底；[w]宽，就是原来的高。[f]所以，平行四边形的面积，等于底乘高。',
        draw(s) {
          const U = 88;
          const P = (x, y) => [120 + x * U, 440 - y * U];
          const tri = [P(0, 0), P(2, 0), P(2, 3)];
          const rest = [P(2, 0), P(6, 0), P(8, 3), P(2, 3)];
          const grid = s.cells(P(2, 3), 6, 3, { u: U, c: 'dim', fill: 0.02, w: 2 });
          const a = s.poly(rest, { c: 'pink', w: 5, fill: 0.3 });
          const b = s.poly(tri, { c: 'pink', w: 5, fill: 0.3 });
          s.at(0).group(a, b).show(0.4);
          s.at('h');
          const hh = s.line(P(2, 3.5), P(2, -0.4), { c: 'ink', w: 4, dash: true });
          hh.draw(0.7);
          const ra = s.right(P(3, 0), P(2, 0), P(2, 1), { r: 26, w: 4 });
          ra.show(0.4, { delay: 0.5 });
          s.at('cut');
          b.color('gold');
          b.move([-26, 0], 0.4);
          s.at('mv').group(hh, ra).hide(0.4);
          b.move([6 * U, 0], 1.7);
          s.at('fit').group(a, b).pulse(0.8, { by: 1.8 });
          s.at('same').group(grid).show(0.4);
          s.label('18 块', P(5, 1.5), { size: 72, bg: true }).pop(0.5, { delay: 0.5 });
          const l1 = s.brace(P(2, 0), P(8, 0), { side: -1, c: 'blue', label: '底 6', lab: { size: 46 }, lgap: 32 });
          const l2 = s.brace(P(8, 0), P(8, 3), { side: -1, c: 'green', label: '高 3', lab: { size: 46 }, lgap: 56 });
          s.at('l').group(l1).draw(0.6);
          s.at('w').group(l2).draw(0.6);
          s.at('f');
          s.label('平行四边形的面积 = $\\blue{\\textsf{底}}$ × $\\green{\\textsf{高}}$', [640, 85], { size: 56 }).write(1.2);
        },
      },
      {
        title: '斜边不管用',
        say: '有人偏要拿底去乘斜边，行不行？[tilt]来，把它推歪一点，再推歪一点。[side]斜边的长短一点没变，[low]可它越来越扁，里面的地方越来越小。[so]管用的是高，不是斜边：[h]高变小了，面积就跟着变小。',
        draw(s) {
          const L = 3.4;
          const U = 100;
          const th = s.num(90, { min: 15, max: 90, step: 1, label: '推歪', fmt: (v) => `${Math.round(v)}°` });
          const O = [130, 520];
          const c = () => Math.cos((th.v * PI) / 180) * L;
          const h = () => Math.sin((th.v * PI) / 180) * L;
          const P = (x, y) => [O[0] + x * U, O[1] - y * U];
          const B = 5;
          const body = s.poly(() => [P(0, 0), P(B, 0), P(B + c(), h()), P(c(), h())], { c: 'pink', w: 0, fill: 0.3 });
          const base = [s.line(P(0, 0), P(B, 0), { c: 'blue', w: 9 }), s.line(() => P(c(), h()), () => P(B + c(), h()), { c: 'blue', w: 9 })];
          const sides = [s.line(P(0, 0), () => P(c(), h()), { c: 'orange', w: 9 }), s.line(P(B, 0), () => P(B + c(), h()), { c: 'orange', w: 9 })];
          s.at(0).group(body, base, sides).show(0.4);
          s.label('底', P(B / 2, 0), { size: 44, c: 'blue', dir: 'down' }).show(0.4);
          s.label('斜边', () => P(c() / 2 - (0.7 * h()) / L, h() / 2 + (0.45 * c()) / L), { size: 44, c: 'orange' }).show(0.4);
          s.at('tilt');
          th.to(62, 1.3);
          th.to(38, 1.5, { delay: 1.6 });
          s.at('side').group(sides).pulse(0.9, { by: 1.8 });
          const hl = s.line(() => P(c(), 0), () => P(c(), h()), { c: 'green', w: 7, dash: true });
          s.at('low').group(hl).show(0.5);
          th.to(18, 1.6);
          s.label('高', () => P(c(), h() / 2), { size: 44, c: 'green', dir: 'right', gap: 14 }).show(0.4);
          // 右边：面积条，和图同步
          const area = () => B * h();
          const bar = s.rect(1080, () => 520 - area() * 22, 100, () => area() * 22, { c: 'pink', fill: 0.5, w: 3 });
          const box = s.rect(1080, 520 - B * L * 22, 100, B * L * 22, { c: 'dim', w: 3, dash: true });
          s.at('tilt', -0.4).group(box, bar).show(0.4);
          s.label('面积', [1130, 540], { size: 42, c: 'pink', dir: 'down', gap: 4 }).show(0.4);
          s.at('so').group(hl).pulse(0.8, { by: 2 });
          s.at('h');
          th.to(75, 1.4);
          th.to(35, 1.4, { delay: 1.6 });
        },
      },
      {
        title: '两个三角形',
        say: '三角形呢？剪不成长方形，那就[copy]再请一个一模一样的来帮忙。[turn]把它倒过来，[join]拼上去，又是一个平行四边形！[bh]底还是那个底，高还是那个高。[two]不过，这里面有两个三角形，[half]一个只占一半。所以三角形的面积，等于底乘高，再除以 2。',
        draw(s) {
          const U = 88;
          const P = (x, y) => [130 + x * U, 500 - y * U];
          const T = [P(0, 0), P(6, 0), P(2, 4)];
          const t1 = s.poly(T, { c: 'pink', w: 5, fill: 0.32 });
          const mid = [(P(6, 0)[0] + P(2, 4)[0]) / 2, (P(6, 0)[1] + P(2, 4)[1]) / 2];
          s.at(0).group(t1).draw(0.8);
          // 副本：先平移到右边，再绕公共边的中点转半圈
          const go = s.num(0);
          const rot = s.num(0);
          const t2 = s.poly(() => T.map(([x, y]) => {
            const [dx, dy] = [x - mid[0], y - mid[1]];
            const [co, si] = [Math.cos(rot.v), Math.sin(rot.v)];
            const off = 430 * Math.sin(Math.min(1, go.v) * PI);
            return [mid[0] + dx * co - dy * si + off, mid[1] + dx * si + dy * co];
          }), { c: 'gold', w: 5, fill: 0.32 });
          s.at('copy').group(t2).show(0.3);
          go.to(0.5, 0.9);
          s.at('turn');
          rot.to(PI, 1);
          s.at('join');
          go.to(1, 0.8);
          s.at('join', 0.9).group(t1, t2).pulse(0.7, { by: 1.8 });
          s.at('bh');
          s.brace(P(0, 0), P(6, 0), { side: -1, c: 'blue', label: '底', lab: { size: 46 }, lgap: 28, off: 6, h: 16 }).draw(0.6);
          s.line(P(2, 0), P(2, 4), { c: 'green', w: 6, dash: true }).draw(0.6, { delay: 0.9 });
          s.label('高', P(2, 1.7), { size: 46, c: 'green', dir: 'right', gap: 10 }).show(0.4, { delay: 1 });
          s.right(P(3, 0), P(2, 0), P(2, 1), { r: 24, w: 4, c: 'green' }).show(0.4, { delay: 1.2 });
          const f1 = s.label('$\\blue{\\textsf{底}}$ × $\\green{\\textsf{高}}$', [1040, 330], { size: 62 });
          s.at('two').group(f1).show();
          s.at('two').group(t1, t2).pulse(0.7, { by: 1.8, gap: 0.4 });
          s.at('half').group(t2).dim(0.25);
          f1.set('$\\blue{\\textsf{底}}$ × $\\green{\\textsf{高}}$ ÷ 2', 0.4).pulse(0.8, { by: 1.15, delay: 1 });
        },
        ask: { q: '一个三角形，底是 6 厘米，高是 4 厘米，它的面积是多少？', options: ['24 平方厘米', '12 平方厘米'], answer: 1, why: '6 乘 4 得 24，那是两个三角形拼成的平行四边形。一个三角形，要再除以 2。' },
      },
      {
        title: '两个梯形',
        say: '梯形也一样，[copy]请来一个双胞胎，[turn]倒过来，[join]拼在一起，还是平行四边形！[top]这一回，拼出来的底，是上底加下底；[h]高没有变。[half]梯形只占一半，[f]所以是上底加下底的和，乘高，再除以 2。[fin]不会算的图形，剪一剪，拼一拼，就变成会算的了。',
        draw(s) {
          const U = 78;
          const P = (x, y) => [70 + x * U, 480 - y * U];
          const T = [P(0, 0), P(7, 0), P(5, 3), P(2, 3)];
          const t1 = s.poly(T, { c: 'pink', w: 5, fill: 0.32 });
          const mid = [(P(7, 0)[0] + P(5, 3)[0]) / 2, (P(7, 0)[1] + P(5, 3)[1]) / 2];
          s.at(0).group(t1).draw(0.7);
          const la = s.label('上底', P(3.2, 3), { size: 42, c: 'orange', dir: 'up' });
          const lb = s.label('下底', P(3.5, 0), { size: 42, c: 'blue', dir: 'down' });
          s.at(0.5).group(la, lb).show(0.4, { gap: 0.2 });
          const go = s.num(0);
          const rot = s.num(0);
          const t2 = s.poly(() => T.map(([x, y]) => {
            const [dx, dy] = [x - mid[0], y - mid[1]];
            const [co, si] = [Math.cos(rot.v), Math.sin(rot.v)];
            const w = Math.sin(Math.min(1, go.v) * PI);
            return [mid[0] + dx * co - dy * si + 260 * w, mid[1] + dx * si + dy * co - 180 * w];
          }), { c: 'gold', w: 5, fill: 0.32 });
          s.at('copy').group(t2).show(0.3);
          go.to(0.5, 0.8);
          s.at('turn');
          rot.to(PI, 1);
          s.at('join');
          go.to(1, 0.8);
          s.at('join', 0.9).group(t1, t2).pulse(0.7, { by: 1.8 });
          s.at('top').group(lb).hide(0.2);
          const e1 = s.line(P(0, 0), P(7, 0), { c: 'blue', w: 10 });
          const e2 = s.line(P(7, 0), P(10, 0), { c: 'orange', w: 10 });
          s.group(e1, e2).draw(0.8, { gap: 0.5 });
          s.group(s.label('下底 7', P(3.5, 0), { size: 42, c: 'blue', dir: 'down' }), s.label('上底 3', P(8.5, 0), { size: 42, c: 'orange', dir: 'down' })).show(0.4, { gap: 0.5 });
          s.at('h');
          s.line(P(2, 0), P(2, 3), { c: 'green', w: 6, dash: true }).draw(0.6);
          s.label('高 3', P(2, 1.4), { size: 42, c: 'green', dir: 'right', gap: 10 }).show(0.4);
          s.at('half').group(t2).dim(0.25);
          s.at('f');
          s.label('（$\\orange{\\textsf{上底}}$ + $\\blue{\\textsf{下底}}$）× $\\green{\\textsf{高}}$ ÷ 2', [640, 90], { size: 60 }).write(1.4);
          s.at('fin').group(t2).undim(0.4);
          s.at('fin', 0.4).group(t1, t2).pulse(0.9, { by: 2, gap: 0.3 });
        },
      },
    ],
  };
};
