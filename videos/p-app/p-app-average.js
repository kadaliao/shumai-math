// 平均数
// 核心画面：三杯高低不同的水，底下打通以后自己变得一样高
export default ({ range, lerp, clamp }) => {
  // 河底：从左岸到右岸每一处的水深（米）。平均正好 1 米，最深处两米多
  const bump = (x) => Math.exp(-(((x - 0.6) / 0.2) ** 2)) * clamp((1 - x) * 9);
  const N = 120;
  const mean = range(N).reduce((t, i) => t + bump((i + 0.5) / N), 0) / N;
  const deep = (x) => 0.2 + (0.8 / mean) * bump(x);
  const river = { l: 260, r: 1180, y: 285, m: 128 }; // 水面 y，1 米画 128 像素
  const banks = (s) => [
    s.poly([[0, 270], [river.l, 270], [river.l, 640], [0, 640]], { c: 'faint', fill: 0.3, w: 3 }),
    s.poly([[river.r, 270], [1280, 270], [1280, 640], [river.r, 640]], { c: 'faint', fill: 0.3, w: 3 }),
  ];
  const bed = (s, m) => {
    const X = (i) => lerp(river.l, river.r, i / N);
    const D = (i) => river.y + river.m * lerp(deep(i / N), 1, m.v);
    return {
      water: s.poly(() => [[river.l, river.y], ...range(N + 1).map((i) => [X(i), D(i)]), [river.r, river.y]], { c: 'blue', fill: 0.35, w: 3, glow: 0 }),
      soil: s.poly(() => [[river.l, 640], ...range(N + 1).map((i) => [X(i), D(i)]), [river.r, 640]], { c: 'orange', fill: 0.22, w: 4, glow: 0 }),
    };
  };
  const sign = (s) => [s.line([1080, 270], [1080, 150], { c: 'dim', w: 8 }), s.panel(880, 60, 360, 96, { c: 'gold' }), s.label('平均水深 **1 米**', [1060, 108], { size: 42, c: 'gold' })];

  return {
    scenes: [
      {
        title: '河边的牌子',
        say: '河边立着一块牌子：[sign]平均水深 1 米。[me]小明身高 1 米 4，他心里想，水才到胸口，[ok]走过去肯定没事。[q]先别下水！这块牌子，真的说明他安全吗？',
        draw(s) {
          const b = banks(s);
          const w = s.custom((ctx, { a, t }) => {
            const g = ctx.createLinearGradient(0, river.y, 0, 640);
            g.addColorStop(0, `rgba(76,196,255,${0.42 * a})`);
            g.addColorStop(1, `rgba(10,24,60,${0.9 * a})`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.moveTo(river.l, 640);
            for (let x = river.l; x <= river.r; x += 8) ctx.lineTo(x, river.y + 4 * Math.sin(x / 38 + t * 1.6));
            ctx.lineTo(river.r, 640);
            ctx.fill();
          });
          s.at(0).group(b, w).show(0.5);
          s.at('sign', -0.8);
          s.group(sign(s)).show(0.5, { gap: 0.15 });
          s.at('me');
          const px = s.num(-40);
          const me = s.person(() => [px.v, 268], { h: 1.4 * river.m, c: 'green', walk: px });
          me.show(0.2);
          px.to(190, 1.7, { ease: 'lin' });
          s.label('1 米 4', [82, 190], { size: 38, c: 'green' }).show(0.4, { delay: 1.4 });
          s.at('ok');
          const lev = s.line([river.l, river.y + river.m], [river.r, river.y + river.m], { c: 'gold', w: 4, dash: true });
          lev.draw(0.9);
          s.label('他以为河底是这样', [720, river.y + river.m + 40], { size: 36, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.at('q');
          s.label('?', [720, 540], { size: 120, c: 'pink' }).pop();
        },
        ask: { q: '平均水深 1 米，身高 1 米 4 的小明能放心走过去吗？', options: ['能，水只到胸口', '不一定，有的地方可能很深'], answer: 1, why: '“平均”说的是整条河，没说每一处都是 1 米。河底到底什么样？我们来看看。' },
      },
      {
        title: '河底露出来',
        say: '看，这才是真正的河底。[sh]这边很浅，只到脚踝；[deep]那边却有两米多，比小明还高，太危险了！[flat]要是把河底的土匀一匀，高的填到低的地方，[one]才会处处都是 1 米。平均数，就是匀平以后的那个数。',
        draw(s) {
          const m = s.num(0, { min: 0, max: 1, step: 0.05, label: '匀一匀', fmt: (v) => `${Math.round(v * 100)}%` });
          const b = banks(s);
          const r = bed(s, m);
          s.at(0).group(b, sign(s)).show(0.4);
          s.group(r.water, r.soil).show(0.8);
          const depth = (x) => river.y + river.m * lerp(deep(x), 1, m.v);
          const X = (x) => lerp(river.l, river.r, x);
          s.at('sh');
          const p1 = s.person(() => [X(0.1), depth(0.1)], { h: 1.4 * river.m, c: 'green' });
          p1.show(0.4);
          s.at('deep');
          const p2 = s.person(() => [X(0.545), depth(0.545)], { h: 1.4 * river.m, c: 'pink' });
          p2.show(0.4);
          const ar = s.arrow([X(0.61), river.y], () => [X(0.61), depth(0.6)], { c: 'pink', both: true });
          const al = s.label('2 米多', [X(0.61), river.y - 40], { size: 42, c: 'pink' });
          s.wait(0.5).group(ar, al).show();
          s.at('flat', -0.2);
          s.group(p1, p2, ar, al).hide(0.4);
          s.at('flat');
          m.to(1, 3);
          s.at('one');
          s.label(() => (m.v > 0.98 ? '处处都是 1 米' : '有深有浅'), [720, river.y + 64], { size: 46, c: 'gold' }).show(0.4);
          s.line([river.l, river.y + river.m], [river.r, river.y + river.m], { c: 'gold', w: 6 }).draw(0.9);
        },
      },
      {
        title: '三杯水打通',
        say: '再看三杯水，水高是 7、4、4。[pipe]在底下接一根管子，把它们打通。[go]高的往下落，矮的往上涨，[same]最后一样高，都是 5。[two]7 多出来的 2，正好补给两个 4，一杯补 1。[name]这叫移多补少。[not]注意，原来的三个数里，根本没有 5！',
        draw(s) {
          const xs = [300, 640, 980];
          const h0 = [7, 4, 4];
          const mv = s.num(0);
          const H = 400;
          const base = 540;
          const u = H / 8;
          const lv = xs.map((_, i) => () => lerp(h0[i], 5, mv.v) / 8);
          const pipe = s.custom((ctx, { a, p, c }) => {
            ctx.strokeStyle = c('ink', 0.75);
            ctx.lineWidth = 5;
            ctx.fillStyle = c('blue', 0.45);
            const x1 = lerp(xs[0], xs[2], p);
            ctx.fillRect(xs[0], base + 8, x1 - xs[0], 28);
            ctx.strokeRect(xs[0] - 14, base + 6, x1 - xs[0] + 28, 32);
          });
          const q = xs.map((x, i) => s.beaker({ at: [x, base], w: 190, h: H, level: lv[i], marks: 8, c: 'blue' }));
          s.at(0).group(q).show(0.5, { gap: 0.15 });
          const n0 = xs.map((x, i) => s.label(String(h0[i]), [x - 125, base - h0[i] * u], { size: 58, c: 'blue' }));
          s.at(0.8).group(n0).pop(0.4, { gap: 0.35 });
          s.at('pipe');
          pipe.draw(1);
          s.at('go');
          mv.to(1, 3);
          s.group(n0).dim(0.3);
          s.at('same');
          const ln = s.line([150, base - 5 * u], [1130, base - 5 * u], { c: 'gold', w: 5 });
          ln.draw(0.9);
          s.label('5', [1165, base - 5 * u], { size: 70, c: 'gold' }).pop(0.5, { delay: 0.6 });
          s.at('two');
          const over = s.rect(xs[0] - 92, base - 7 * u, 184, 2 * u, { c: 'pink', fill: 0.35, w: 3, dash: true });
          const lack = [1, 2].map((i) => s.rect(xs[i] - 92, base - 5 * u, 184, u, { c: 'pink', fill: 0.35, w: 3, dash: true }));
          over.show(0.4);
          s.label('多 2', [xs[0], base - 6 * u], { size: 42 }).show(0.4);
          s.wait(1.6).group(lack).show(0.4, { gap: 0.3 });
          s.group([1, 2].map((i) => s.label('补 1', [xs[i], base - 4.5 * u], { size: 38 }))).show(0.4, { gap: 0.3 });
          s.at('name');
          s.label('移多补少', [810, 90], { size: 60, c: 'gold' }).pop();
          s.at('not');
          s.group(n0).undim(0.4);
          s.group(n0).pulse(0.8, { by: 1.4, gap: 0.3 });
        },
      },
      {
        title: '先合起来再分',
        say: '数一多，一个一个搬就太慢了。[sum]干脆先全部合在一起，7 加 4 加 4，一共 15；[div]再平均分成 3 份，每份 5 个。[f]总数除以份数，就是平均数。',
        draw(s) {
          const xs = [380, 640, 900];
          const u = 62;
          const base = 540;
          const own = [...range(7).map((j) => [0, j]), ...range(4).map((j) => [1, j]), ...range(4).map((j) => [2, j])];
          const cs = ['blue', 'green', 'violet'];
          const sq = s.swarm(15, { shape: 'square', r: 28, c: 'blue', layout: (i) => [xs[own[i][0]], base - own[i][1] * u] });
          s.at(0);
          range(3).forEach((g) => sq.paintOnly((i) => own[i][0] === g, cs[g], 0));
          sq.show(0.4);
          const nm = ['7', '4', '4'].map((t, i) => s.label(t, [xs[i], base + 62], { size: 46, c: cs[i] }));
          s.group(nm).show(0.4, { gap: 0.2 });
          s.at('sum');
          s.group(nm).hide(0.3);
          sq.arrange((i) => [640 + (i - 7) * 72, 330], 0.9, { gap: 0.05 });
          const f1 = s.tex('\\blue{7}+\\green{4}+\\violet{4}=15', [640, 180], { size: 76 });
          s.wait(0.8);
          f1.write(1.2);
          s.at('div');
          sq.arrange((i) => [xs[i % 3], base - Math.floor(i / 3) * u], 0.9, { gap: 0.08 });
          f1.hide(0.4);
          const f2 = s.tex('15\\div 3=\\gold{5}', [640, 130], { size: 84 });
          f2.show(0.5, { delay: 0.8 });
          s.at('f');
          s.line([270, base - 4.5 * u], [1010, base - 4.5 * u], { c: 'gold', w: 5 }).draw(0.9);
          f2.hide(0.3);
          s.label('总数 ÷ 份数 = 平均数', [640, 130], { size: 66, c: 'gold' }).show(0.5, { delay: 0.3 });
        },
      },
      {
        title: '哪个队踢得好',
        say: '踢毽子比赛，男生 4 个人，一共踢了 64 个；[g]女生 5 个人，一共踢了 75 个。[q]女生总数多，就算赢吗？人数不一样，这么比不公平。[lev]把每个队匀一匀：[b16]男生平均 16 个，[g15]女生平均 15 个。[win]还是男生队高一点。',
        draw(s) {
          const B = [19, 15, 16, 14];
          const G = [18, 20, 13, 14, 10];
          const base = 520;
          const k = 17;
          const m = s.num(0);
          const col = (arr, avg, x0, c) => arr.map((v, i) => ({
            bar: s.rect(x0 + i * 100, () => base - lerp(v, avg, m.v) * k, 78, () => lerp(v, avg, m.v) * k, { c, fill: 0.42, w: 3, glow: 0 }),
            n: s.label(String(v), [x0 + i * 100 + 39, base - v * k - 26], { size: 34, c }),
          }));
          const b = col(B, 16, 110, 'blue');
          const g = col(G, 15, 690, 'pink');
          const tb = s.label('男生 4 人，共 **64** 个', [299, 575], { size: 40, c: 'blue' });
          const tg = s.label('女生 5 人，共 **75** 个', [929, 575], { size: 40, c: 'pink' });
          s.at(0.1).group(b.map((q) => [q.bar, q.n])).show(0.4, { gap: 0.1 });
          tb.show(0.5, { delay: 0.9 });
          s.at('g');
          s.group(g.map((q) => [q.bar, q.n])).show(0.4, { gap: 0.1 });
          tg.show(0.5, { delay: 0.9 });
          s.at('q');
          tg.pulse(0.8, { by: 1.15 });
          s.at('lev');
          s.group([...b, ...g].map((q) => q.n)).hide(0.4);
          m.to(1, 1.8);
          s.at('b16', 0.3);
          const lb = s.line([90, base - 16 * k], [508, base - 16 * k], { c: 'gold', w: 6 });
          lb.draw(0.6);
          s.label('平均 **16**', [299, base - 16 * k - 48], { size: 54, c: 'gold' }).pop(0.5, { delay: 0.3 });
          s.at('g15', 0.3);
          const lg = s.line([670, base - 15 * k], [1188, base - 15 * k], { c: 'gold', w: 6 });
          lg.draw(0.6);
          s.label('平均 **15**', [929, base - 16 * k - 48], { size: 54, c: 'gold' }).pop(0.5, { delay: 0.3 });
          s.at('win');
          s.line([508, base - 16 * k], [1188, base - 16 * k], { c: 'gold', w: 3, dash: true }).draw(0.9);
          s.group(b.map((q) => q.bar)).pulse(0.8, { by: 1.8 });
        },
      },
      {
        title: '谁都能拉动它',
        say: '改动任何一个数，平均线都会跟着动。[up]来一个特别大的，就把线往上拉；[zero]来一个 0，又把线拽下来，0 也要占一份。[in]不过，它永远跑不出最高和最低的中间。[fin]所以看见平均水深 1 米，要记得问一句：最深的地方，有多深？',
        draw(s) {
          const v = s.num(5, { min: 0, max: 20, step: 1, label: '最后一个数', fmt: (x) => String(Math.round(x)) });
          const fix = [6, 4, 7, 3];
          const base = 560;
          const k = 23;
          const vals = [...fix.map((x) => () => x), () => v.v];
          const X = (i) => 170 + i * 165;
          const bars = vals.map((f, i) => s.rect(X(i), () => base - Math.max(0.12, f()) * k, 110, () => Math.max(0.12, f()) * k, { c: i === 4 ? 'pink' : 'blue', fill: 0.42, w: 3, glow: 0 }));
          const nums = vals.map((f, i) => s.label(() => String(Math.round(f())), () => [X(i) + 55, base + 34], { size: 38, c: i === 4 ? 'pink' : 'blue' }));
          s.at(0).group(bars, nums).show(0.4, { gap: 0.06 });
          const avg = () => (20 + v.v) / 5;
          const line = s.line(() => [130, base - avg() * k], () => [990, base - avg() * k], { c: 'gold', w: 6 });
          s.at(0.9);
          line.draw(0.8);
          const lab = s.label(() => `平均 **${+((20 + Math.round(v.v)) / 5).toFixed(1)}**`, () => [1010, base - avg() * k], { size: 50, c: 'gold', dir: 'right', gap: 0 });
          lab.show(0.4, { delay: 0.5 });
          s.at('up');
          v.to(20, 2);
          s.at('zero');
          v.to(0, 2);
          s.at('in');
          v.to(15, 1.8);
          const top = s.label('最高', () => [X(v.v >= 7 ? 4 : 2) + 55, base - Math.max(7, v.v) * k - 34], { size: 34, c: 'dim' });
          const low = s.label(() => '最低', () => [X(v.v <= 3 ? 4 : 3) + 55, base - Math.min(3, v.v) * k - 34], { size: 34, c: 'dim', bg: true });
          s.group(top, low).show(0.4, { delay: 1.6 });
          s.at('fin');
          s.group(top, low).hide(0.3);
          v.to(5, 1.5);
          line.pulse(1, { by: 1.8, delay: 1.4 });
        },
      },
    ],
  };
};
