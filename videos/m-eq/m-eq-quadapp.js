// 一元二次方程的应用
// 核心画面：病人排成一排，每人再往下带出一列，正好站成正方形；花园里的路推到边上，碎草地拼成一整块
export default ({ clamp }) => {
  const n = (v, k = 2) => String(+v.toFixed(k));
  const cross = (s, x, y, r = 24) => s.group(s.line([x - r, y - r], [x + r, y + r], { c: 'red', w: 9 }), s.line([x + r, y - r], [x - r, y + r], { c: 'red', w: 9 }));
  const tick = (s, x, y) => s.path([[x - 26, y], [x - 6, y + 20], [x + 30, y - 24]], { c: 'green', w: 9 });
  /** 花园：32×20 米，两条宽 x 的路；q 从 0 到 1，路推到右边和下边 */
  const garden = (s, X, Y, k, x, q) => {
    const road = s.rect(X, Y, 32 * k, 20 * k, { c: 'dim', fill: 0.3, w: 4, glow: 0 });
    const grass = s.custom((ctx, { c }) => {
      const v = x();
      const w1 = Math.min(12, 32 - v);
      const h1 = Math.min(8, 20 - v);
      const cols = [[0, w1], [w1 + v * (1 - q()), 32 - v - w1]];
      const rows = [[0, h1], [h1 + v * (1 - q()), 20 - v - h1]];
      for (const [gx, w] of cols) {
        for (const [gy, h] of rows) {
          if (w <= 0.01 || h <= 0.01) continue;
          ctx.fillStyle = c('bg', 1);
          ctx.fillRect(X + gx * k, Y + gy * k, w * k, h * k);
          ctx.fillStyle = c('green', 0.5);
          ctx.fillRect(X + gx * k, Y + gy * k, w * k, h * k);
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = c('green', 1);
          ctx.strokeRect(X + gx * k, Y + gy * k, w * k, h * k);
        }
      }
    });
    return { road, grass };
  };

  return {
    scenes: [
      {
        title: '121 个病人',
        say: '有一个人得了流感。[r1]传了一轮，[r2]又传了一轮，[n]一共 121 个人病了。[q]每一轮里，一个病人平均传给几个人？[g]好多人先猜 60，两轮正好 120 个。你觉得呢？',
        draw(s) {
          s.at(0);
          const p = s.person([150, 420], { h: 210, c: 'red' });
          p.show(0.5);
          p.pulse(0.8, { by: 1.15, delay: 0.7 });
          const go = (name, x, t) => {
            s.at(name);
            s.arrow([x, 320], [x + 170, 320], { c: 'dim', w: 6 }).draw(0.5);
            s.label(t, [x + 85, 270], { size: 40, c: 'dim' }).show();
          };
          go('r1', 240, '第一轮');
          go('r2', 450, '第二轮');
          s.at('n', -0.6);
          const sw = s.swarm(121, { r: 9, c: 'red', layout: (i) => [930 + 21 * Math.sqrt(i) * Math.cos(i * 2.4), 300 + 21 * Math.sqrt(i) * Math.sin(i * 2.4)] });
          sw.show(0.3, { gap: 0.012 });
          s.at('n', 0.8);
          s.label('121 人', [930, 580], { size: 60, c: 'red' }).pop();
          s.at('q');
          const qs = [325, 535].map((x) => s.label('?', [x, 380], { size: 80, c: 'gold', weight: 700 }));
          s.group(qs).pop(0.4, { gap: 0.4 });
          s.at('g');
          const g = s.label('$60+60=120$ ？', [430, 520], { size: 58, c: 'gold' });
          g.show(0.5, { delay: 1 });
          s.group(qs).pulse(0.8, { by: 1.3, gap: 0.5, delay: 3 });
          g.pulse(0.8, { by: 1.12, delay: 5 });
        },
        ask: { q: '两轮以后一共 121 人，每轮里一个病人大约传给几个人？', options: ['60 个左右', '30 个左右', '10 个左右'], answer: 2, why: '第一轮被传上的人，第二轮也在往外传。人数是乘上去的，每人传 10 个就够了。' },
      },
      {
        title: '站成正方形',
        say: '先假设每人传 3 个。[one]第一轮后，加上他自己，排成一排，4 个人。[two]第二轮，每人又传 3 个，[col]各自往下带出一列。[sq]正好是个正方形，4 乘 4，16 人。[x]每人传 x 个，就是 {$(1+x)^2$|1 加 x，整个的平方}。[grow]正方形长大，[hit]到 121，每边 11 个人，[ten]每人传 10 个。[neg]另一个根是负 12，人数不能是负的，舍去。',
        draw(s) {
          const x = s.num(3, { min: 1, max: 10, step: 1, label: '每人传 $x$ 个', fmt: (v) => `${Math.round(v)} 个` });
          const [L, T] = [130, 96];
          const pitch = () => Math.min(96, 520 / (1 + x.v));
          const N = () => 1 + Math.round(x.v);
          const r1 = s.num(0);
          const r2 = s.num(0);
          const crowd = s.custom((ctx, { c }) => {
            const p = pitch();
            const R = p * 0.36;
            const one = (i, j, col, a) => {
              if (a <= 0.01) return;
              ctx.fillStyle = c(col, a);
              ctx.beginPath();
              ctx.arc(L + p * (i + 0.5), T + p * (j + 0.5), R, 0, 7);
              ctx.fill();
            };
            for (let j = N() - 1; j > 0; j--) for (let i = 0; i < N(); i++) one(i, j * r2.v, 'pink', clamp(r2.v * 3, 0, 1));
            for (let i = N() - 1; i > 0; i--) one(i * r1.v, 0, 'blue', clamp(r1.v * 3, 0, 1));
            one(0, 0, 'gold', 1);
          });
          s.at(0);
          crowd.show(0.4);
          s.at('one');
          r1.to(1, 0.9);
          const row = s.brace([L, T], () => [L + N() * pitch(), T], { c: 'blue', side: 1, off: 6, label: () => `$1+${N() - 1}$`, lab: { size: 44 } });
          row.show(0.4, { delay: 1 });
          s.at('two', 0.5);
          const col = s.brace([L, T], () => [L, T + N() * pitch()], { c: 'pink', side: -1, off: 6, h: 18, label: () => String(N()), lab: { size: 44 } });
          s.at('col');
          r2.to(1, 1.3);
          s.at('sq');
          col.show(0.4);
          const X = 950;
          const f = s.tex(() => `(1+${N() - 1})^2=${N() ** 2}`, [X, 160], { size: 72 });
          f.pop();
          s.at('x');
          const e = s.tex('(1+x)^2=121', [X, 290], { size: 72, c: 'gold' });
          e.show();
          s.at('grow', -0.2);
          x.to(10, 2);
          s.at('hit', 0.6);
          f.pulse(0.8, { by: 1.12 });
          s.at('ten');
          const a = s.tex('x=10', [X - 160, 430], { size: 64, c: 'green' });
          a.pop();
          s.at('neg');
          const b = s.tex('x=-12', [X + 140, 430], { size: 64 });
          b.show();
          s.at('neg', 2.6);
          s.line([X + 20, 430], [X + 262, 430], { c: 'red', w: 8 }).draw(0.5);
          b.dim(0.5);
          a.pulse(0.8, { by: 1.2, delay: 0.8 });
        },
      },
      {
        title: '多出来的角',
        say: '连着涨两次，也是正方形。[a]产量 100，先涨 10%，再涨 10%，一共涨 20%？[b]第一次，多出一条，变成 110；[c]第二次，连这一条也跟着涨，[d]角上多了一小块，是 121，涨了 21%。[e]所以要乘两次 1 加 x，写成 1 加 2x，就漏了这个角。',
        draw(s) {
          const x = s.num(0.1, { min: 0, max: 0.5, step: 0.05, label: '每次涨', fmt: (v) => `${Math.round(v * 100)}%` });
          const U = 330;
          const [L, T] = [130, 84];
          const g1 = s.num(0);
          const g2 = s.num(0);
          const r = () => Math.round(x.v * 100) / 100;
          const w = () => U * x.v * g1.v;
          const h = () => U * x.v * g2.v;
          s.at(0);
          const A = s.rect(L, T, U, U, { c: 'blue', fill: 0.42, w: 3.5, glow: 0 });
          A.draw(0.7);
          s.at('a');
          s.label('100', [L + U / 2, T + U / 2], { size: 70 }).pop();
          const R = 955;
          const bad = s.tex(() => `100(1+2\\times${n(r())})=${n(100 + 200 * r())}`, [R, 400], { size: 50 });
          bad.show(0.4, { delay: 2 });
          const B = s.rect(L + U, T, w, U, { c: 'green', fill: 0.5, w: 3, glow: 0 });
          const C = s.rect(L, T + U, U, h, { c: 'green', fill: 0.5, w: 3, glow: 0 });
          const K = s.rect(L + U, T + U, w, h, { c: 'gold', fill: 0.85, w: 3, glow: 0 });
          s.at('b');
          B.show(0.1);
          g1.to(1, 0.9);
          const lb = s.label(() => `+${n(100 * r())}`, () => [L + U + w() / 2, T - 34], { size: 46, c: 'green' });
          lb.show(0.4, { delay: 0.6 });
          const good = [s.tex(() => `100(1+${n(r())})=${n(100 * (1 + r()))}`, [R, 130], { size: 50 }), s.tex(() => `100(1+${n(r())})^2=\\gold{${n(100 * (1 + r()) ** 2)}}`, [R, 230], { size: 56 })];
          good[0].show(0.4, { delay: 0.8 });
          s.at('c');
          C.show(0.1);
          K.show(0.1);
          g2.to(1, 0.9);
          s.label(() => `+${n(100 * r())}`, () => [L + U / 2, T + U + h() + 34], { size: 46, c: 'green' }).show(0.4, { delay: 0.6 });
          s.at('d');
          K.pulse(0.8, { by: 2.4 });
          const lk = s.label(() => `+${n(100 * r() * r())}`, () => [L + U + w() + 14, T + U + h() + 20], { size: 50, c: 'gold', dir: 'right', gap: 0 });
          lk.pop();
          good[1].show(0.4, { delay: 0.8 });
          s.at('e');
          x.to(0.4, 1.8);
          s.line([R - 250, 400], [R + 250, 400], { c: 'red', w: 7 }).draw(0.5, { delay: 2.4 });
          s.at('e', 3.6);
          s.label(() => `漏掉角上的 $\\gold{${n(100 * r() * r())}}$`, [R, 490], { size: 46 }).show();
          s.group(K, lk).pulse(0.8, { by: 1.3, delay: 0.4 });
        },
      },
      {
        title: '把路推到边上',
        say: '换一块花园，[len]长 32 米，宽 20 米。[road]修两条一样宽的路，草地要留 540 平方米，路该多宽？[cut]草地被切成四块，不好算。[push]把路推到边上去，[join]四块拼成了一整块！[eq]长和宽，都少了一个 x，[area]乘起来，等于 540。',
        draw(s) {
          const x = s.num(4, { min: 1, max: 20, step: 1, label: '路宽 $x$', fmt: (v) => `${Math.round(v)} 米` });
          const q = s.num(0);
          const k = 19;
          const [X, Y] = [170, 110];
          const live = s.num(0);
          const G = garden(s, X, Y, k, () => x.v * live.v, () => q.v);
          s.at(0).group(G.road, G.grass).show(0.5);
          s.at('len');
          const top = s.brace([X, Y], [X + 32 * k, Y], { c: 'ink', side: 1, off: 8, label: '32', lab: { size: 46 } });
          const left = s.brace([X, Y], [X, Y + 20 * k], { c: 'ink', side: -1, off: 8, label: '20', lab: { size: 46 } });
          s.group(top, left).draw(0.5, { gap: 0.6 });
          s.at('road');
          live.to(1, 1);
          const R = 1022;
          s.at('road', 2);
          s.label('草地 **540** 平方米', [R, 150], { size: 46, c: 'green' }).show();
          s.at('cut');
          const nums = [[6, 4], [22 + 2, 4], [6, 16], [24, 16]].map(([a, b], i) => s.label(String(i + 1), [X + a * k, Y + b * k], { size: 54 }));
          s.group(nums).pop(0.35, { gap: 0.25 });
          s.at('push', -0.1);
          s.group(nums).hide(0.3);
          q.to(1, 1.7);
          s.at('join');
          G.grass.pulse(0.8, { by: 1.3 });
          s.at('eq', -0.2);
          s.group(top, left).hide(0.3);
          const t2 = s.brace([X, Y], () => [X + (32 - x.v) * k, Y], { c: 'green', side: 1, off: 8, label: '$32-x$', lab: { size: 44 } });
          const l2 = s.brace([X, Y + 0.01], () => [X, Y + Math.max(0.5, 20 - x.v) * k], { c: 'green', side: -1, off: 8, label: '$20-x$', lgap: 62, lab: { size: 38 } });
          s.group(t2, l2).show(0.4, { gap: 0.5, delay: 0.2 });
          s.at('area');
          s.tex('(32-x)(20-x)=540', [R, 260], { size: 42, c: 'gold' }).show();
          const V = () => Math.round(x.v);
          const S = () => (32 - V()) * (20 - V());
          s.at('area', 0.8);
          s.tex(() => `${32 - V()}\\times${20 - V()}=${S()}`, [R, 380], { size: 56 }).show();
          const j = s.label(() => (S() === 0 ? '草地没有了' : S() > 540 ? '路太窄' : S() < 540 ? '路太宽' : '正好！'), [R, 470], { size: 48, c: 'gold' });
          j.show();
          s.at('area', 1.8);
          x.to(7, 0.9);
          s.wait(1.4);
          x.to(3, 1);
        },
      },
      {
        title: '50 米宽的路',
        say: '解出来两个根：[two]2，和 50。[w]50 米宽的路？[big]花园才 20 米宽，一棵草都剩不下，舍去。[ok]路宽 2 米，草地 30 乘 18，[yes]正好 540。',
        draw(s) {
          const k = 20;
          const [X, Y] = [130, 100];
          const x = s.num(2);
          const G = garden(s, X, Y, k, () => x.v, () => 1);
          s.at(0).group(G.road, G.grass).show(0.4);
          s.at('two');
          const a = s.tex('x_1=2', [420, 580], { size: 64, c: 'gold' });
          const b = s.tex('x_2=50', [860, 580], { size: 64, c: 'gold' });
          s.group(a, b).pop(0.4, { gap: 0.6 });
          s.at('w');
          b.pulse(0.7, { by: 1.2 });
          const w = s.num(2);
          const road = s.rect(X, Y, () => w.v * k, 20 * k, { c: 'red', fill: 0.4, w: 4, glow: 0 });
          const lw = s.label(() => `${Math.round(w.v)} 米`, () => [X + (w.v * k) / 2 + 20, Y + 200], { size: 60, bg: true });
          road.show(0.2);
          lw.show(0.3);
          w.to(50, 2);
          x.to(20, 1.2);
          const own = s.rect(X, Y, 32 * k, 20 * k, { c: 'ink', w: 6, dash: true });
          s.at('big');
          own.draw(0.8);
          s.label('花园', [X + 90, Y + 48], { size: 44 }).show();
          s.at('big', 3.4);
          cross(s, 1040, 580).draw(0.4);
          b.dim(0.5);
          s.at('ok', -0.3);
          s.group(road, lw, own).hide(0.3);
          x.to(2, 0.9);
          a.pulse(0.7, { by: 1.2, delay: 0.5 });
          s.at('yes', -0.4);
          s.tex('30\\times18=540', [1010, 290], { size: 58, c: 'green' }).pop();
          tick(s, 590, 580).draw(0.4, { delay: 0.6 });
          G.grass.pulse(0.7, { by: 1.3, delay: 1 });
        },
      },
      {
        title: '两个都行',
        say: '也有两个根都行的。[a]衬衫一件赚 40 元，一天卖 20 件，[b]每降 1 元，多卖 2 件，想一天赚 1200 元。[ten]降 10 元，行；[tw]降 20 元，也行，[same]两个长方形，一样大。[pick]选谁，看题目：要尽快清库存，就降 20 元。',
        draw(s) {
          const d = s.num(0, { min: 0, max: 30, step: 1, label: '降价 $x$', fmt: (v) => `${Math.round(v)} 元` });
          const k = 8.8;
          const [X, Y] = [180, 500];
          const V = () => Math.round(d.v);
          const H = () => (40 - d.v) * k;
          const W = () => (20 + 2 * d.v) * k;
          s.at(0);
          const B = s.rect(X, () => Y - H(), W, H, { c: 'blue', fill: 0.42, w: 4, glow: 0 });
          B.show(0.5);
          s.at('a', 0.4);
          s.brace([X, Y], () => [X, Y - H()], { c: 'ink', side: 1, off: 8, label: () => `${40 - V()} 元`, lgap: 54, lab: { size: 42 } }).show(0.4);
          s.brace(() => [X + W(), Y], [X, Y], { c: 'ink', side: 1, off: 8, label: () => `${20 + 2 * V()} 件`, lab: { size: 44 } }).show(0.4, { delay: 1.4 });
          const R = 1070;
          s.at('b');
          s.tex('(40-x)(20+2x)', [R, 110], { size: 46 }).show();
          const m = s.label(() => `赚 **${(40 - V()) * (20 + 2 * V())}** 元`, [R, 190], { size: 56, c: 'gold' });
          m.show(0.4, { delay: 0.4 });
          d.to(5, 1.4, { delay: 0.5 });
          const ghost = (v, c) => s.rect(X, Y - (40 - v) * k, (20 + 2 * v) * k, (40 - v) * k, { c, w: 5, dash: true });
          s.at('ten', -0.4);
          d.to(10, 0.7);
          const g1 = ghost(10, 'green');
          g1.show(0.4, { delay: 0.8 });
          const o1 = s.label('降 10 元：40 件', [R, 330], { size: 42, c: 'green' });
          o1.show(0.4, { delay: 0.8 });
          s.at('tw', -0.4);
          d.to(20, 0.9);
          const g2 = ghost(20, 'pink');
          g2.show(0.4, { delay: 1 });
          const o2 = s.label('降 20 元：60 件', [R, 410], { size: 42, c: 'pink' });
          o2.show(0.4, { delay: 1 });
          s.at('same');
          s.group(g1, g2).pulse(0.8, { by: 1.8, gap: 0.6 });
          m.pulse(0.7, { by: 1.15, delay: 1.2 });
          s.at('pick', 2);
          o1.dim(0.45);
          g1.dim(0.45);
          o2.pulse(0.8, { by: 1.12 });
          tick(s, R, 485).draw(0.4, { delay: 0.6 });
          B.pulse(0.8, { by: 1.7, delay: 1.6 });
        },
      },
      {
        title: '再传一轮',
        say: '所以，列方程，是找谁乘谁；[s2]解完了，再回到题目里挑一挑。[k]那场流感，1 个，11 个，121 个，[m]再传一轮呢？还是乘 11，[boom]1331 个！难怪流感一来，要早点戴口罩。',
        draw(s) {
          s.at(0);
          const rows = [['(1+x)(1+x)', '10', '-12'], ['(32-x)(20-x)', '2', '50'], ['(40-x)(20+2x)', '20', '10']].map(([e, a, b], i) => {
            const y = 150 + i * 120;
            const f = s.tex(e, [360, y], { size: 58 });
            f.show(0.35, { delay: 0.2 + i * 0.4 });
            // 前两个的第二个根要舍去；降价那题两个根都行，按题目的要求挑一个
            const both = i === 2;
            const g = [s.tex(a, [800, y], { size: 62, c: 'green' }), s.tex(b, [1010, y], { size: 62, c: both ? 'green' : 'ink' }), both ? s.label('都行，看要求', [1150, y + 2], { size: 30, c: 'dim' }) : s.line([950, y], [1070, y], { c: 'red', w: 7 })];
            return { f, g };
          });
          s.at('s2');
          rows.forEach(({ g }, i) => {
            s.group(g[0], g[1]).show(0.3, { delay: i * 0.2 });
            if (i === 2) return g[2].show(0.3, { delay: 0.9 });
            g[2].draw(0.4, { delay: 1 + i * 0.3 });
            g[1].dim(0.5, 0.3, { delay: 1 + i * 0.3 });
          });
          s.at('k', -0.4);
          s.group(rows.map((o) => [o.f, o.g])).hide(0.3);
          const step = 18;
          const T = 66;
          const one = s.swarm(1, { r: 7, c: 'gold', layout: () => [150, T + 5 * step] });
          const el = s.swarm(11, { r: 7, c: 'blue', layout: (i) => [420, T + i * step] });
          const sq = s.swarm(121, { r: 7, c: 'pink', layout: (i) => [690 + (i % 11) * step, T + Math.floor(i / 11) * step] });
          const cap = (t, x, c) => s.label(t, [x, 296], { size: 46, c });
          const by = (x) => [s.arrow([x, T + 5 * step], [x + 130, T + 5 * step], { c: 'dim', w: 5 }), s.label('×11', [x + 65, T + 5 * step - 36], { size: 38, c: 'dim' })];
          s.at('k', 0.5);
          one.show(0.3);
          cap('1', 150, 'gold').show(0.3);
          s.wait(0.7);
          s.group(by(210)).show(0.3);
          el.show(0.3, { gap: 0.03 });
          cap('11', 420, 'blue').show(0.3);
          s.wait(0.7);
          s.group(by(490)).show(0.3);
          sq.show(0.3, { gap: 0.004 });
          cap('121', 780, 'pink').show(0.3);
          s.at('m');
          const nx = by(930);
          s.group(nx).show(0.4);
          const q = s.label('?', [1130, T + 5 * step], { size: 80, c: 'red', weight: 700 });
          q.pop(0.4, { delay: 0.3 });
          s.at('boom', -0.4);
          q.hide(0.3);
          const all = s.swarm(1331, { r: 3.4, c: 'red', layout: (i) => {
            const b = Math.floor(i / 121);
            const j = i % 121;
            return [72 + b * 105 + (j % 11) * 8.6, 360 + Math.floor(j / 11) * 8.6];
          } });
          all.show(0.3, { gap: 0.0012 });
          s.at('boom', 0.3);
          const L = s.label('1331', [640, 540], { size: 96, c: 'red', weight: 700 });
          L.pop();
          s.at('boom', 2.6);
          const mk = s.icon('😷', [860, 540], { size: 96 });
          mk.pop();
          mk.pulse(0.8, { by: 1.2, delay: 1 });
          L.pulse(0.8, { by: 1.1, delay: 1.9 });
        },
      },
    ],
  };
};
