// 分数的基本性质、约分与通分
// 核心画面：同一条巧克力越切越碎，块数变多、每块变小，涂色的那条边纹丝不动
export default ({ range, clamp }) => {
  const X = 130;
  const LEN = 860;
  /** 一条巧克力：big 大块，每块再切成 k() 小块，前 take 大块涂色；cut 是切刀落下的进度 */
  const choc = (s, y, h, big, take, k, o = {}) =>
    s.custom((ctx, { a, c }) => {
      const m = Math.max(1, Math.round(typeof k === 'function' ? k() : k));
      const n = big * m;
      const u = LEN / n;
      for (let i = 0; i < n; i++) {
        const on = i < take * m;
        const col = on ? o.c || 'gold' : 'dim';
        ctx.fillStyle = c(col, on ? 0.42 : 0.1);
        ctx.fillRect(X + i * u, y, u, h);
        if (u > 26) {
          ctx.strokeStyle = c(col, on ? 0.35 : 0.18);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(X + i * u + 9, y + 9, u - 18, h - 18, 7);
          ctx.stroke();
        }
      }
      for (let i = 0; i <= n; i++) {
        ctx.strokeStyle = c(i <= take * m ? o.c || 'gold' : 'dim', i % m ? 0.75 : 1);
        ctx.lineWidth = i % m ? 2.5 : 4.5;
        ctx.beginPath();
        ctx.moveTo(X + i * u, y);
        ctx.lineTo(X + i * u, y + h);
        ctx.stroke();
      }
      ctx.strokeStyle = c(o.c || 'gold', 1);
      ctx.lineWidth = 4;
      ctx.strokeRect(X, y, (LEN * take) / big, h);
      ctx.strokeStyle = c('dim', 0.8 * clamp(a));
      ctx.strokeRect(X + (LEN * take) / big, y, LEN * (1 - take / big), h);
    });
  const F = (a, b) => `\\frac{${a}}{${b}}`;

  return {
    scenes: [
      {
        title: '弟弟要四块',
        say: '一条巧克力，[cut]妈妈平均切成 3 块，[give]给了弟弟 2 块。弟弟嚷了起来：[no]才两块？我要 4 块！妈妈笑了笑，[back]拿回去又切了几刀，[four]给了他 4 块。[happy]弟弟这下满意了。可是，他真的多吃到了吗？',
        draw(s) {
          const L = 900;
          const x0 = 190;
          const y0 = 90;
          const h = 150;
          const whole = s.rect(x0, y0, L, h, { c: 'gold', fill: 0.3 });
          const big = range(3).map((i) => s.rect(x0 + (i * L) / 3, y0, L / 3, h, { c: 'gold', fill: 0.3 }));
          const small = range(6).map((i) => s.rect(x0 + (i * L) / 6, y0, L / 6, h, { c: 'gold', fill: 0.3 }));
          s.at(0);
          whole.show(0.5);
          const kid = s.icon('👦', [150, 480], { size: 130 });
          kid.pop(0.5, { delay: 0.3 });
          s.at('cut');
          whole.hide(0.1);
          s.group(big).show(0.1);
          big.forEach((b, i) => b.move([(i - 1) * 22, 0], 0.6));
          s.at('give');
          s.stagger([0, 1], 0.25, (i) => big[i].move([170 + i * 40, 300], 0.8));
          s.at('no');
          const face = s.icon('😠', [150, 480], { size: 130 });
          kid.hide(0.2);
          face.pop(0.4);
          face.pulse(0.7, { by: 1.4, delay: 0.5 });
          s.at('back');
          s.group(big.slice(0, 2)).move([0, 0], 0.6);
          big[2].move([0, 0], 0.6);
          s.wait(0.7);
          s.group(big).hide(0.1);
          s.group(small).show(0.1);
          small.forEach((b, i) => b.move([(i - 2.5) * 12, 0], 0.5));
          s.at('four');
          s.stagger([0, 1, 2, 3], 0.2, (i) => small[i].move([120 + i * 62, 300], 0.7));
          s.at('happy');
          face.hide(0.2);
          const glad = s.icon('😋', [150, 480], { size: 130 });
          glad.pop(0.4);
          glad.pulse(0.7, { by: 1.4, delay: 0.5 });
        },
        ask: { q: '从 2 块变成 4 块，弟弟多吃到了吗？', options: ['多了，4 块比 2 块多', '一样多', '反而少了'], answer: 1, why: '块数多了一倍，可每一块只有原来的一半大。把两次的巧克力对齐，看得最清楚。' },
      },
      {
        title: '纹丝不动',
        say: '把两次拿到的[two]上下对齐。上面是 3 块里的 2 块，下面是 6 块里的 4 块。[edge]看右边这条边，正好对上，一样多！[k3]接着切，每块切成 3 小块，变成{$\\frac69$|九分之六}；[k4]切成 4 小块，变成{$\\frac8{12}$|十二分之八}。[still]块数越来越多，每块越来越小，可涂色的这一段，纹丝不动。',
        draw(s) {
          const k = s.num(1, { min: 1, max: 6, step: 1, label: '每块再切成几小块', fmt: (v) => `${Math.round(v)} 小块` });
          const m = () => Math.round(k.v);
          const one = choc(s, 90, 150, 3, 2, 1);
          const two = choc(s, 320, 150, 3, 2, m);
          const f1 = s.tex(F(2, 3), [1120, 165], { size: 72, c: 'gold' });
          const f2 = s.tex(() => F(2 * m(), 3 * m()), [1120, 395], { size: 72, c: 'gold' });
          s.at(0).group(one, f1).show(0.5);
          s.at('two').group(two, f2).show(0.5);
          s.at('two', 2.2);
          k.to(2, 0);
          s.at('edge');
          const e = X + (LEN * 2) / 3;
          const edge = s.line([e, 60], [e, 530], { c: 'pink', w: 6 });
          edge.draw(0.9);
          edge.pulse(0.8, { by: 1.8, delay: 0.9 });
          const word = s.label(() => `每块切成 ${m()} 小块`, [X + LEN / 3, 555], { size: 40, c: 'dim' });
          s.at('k3', 0.6);
          k.to(3, 0);
          word.show();
          f2.pulse(0.6, { by: 1.2 });
          s.at('k4', 0.4);
          k.to(4, 0);
          f2.pulse(0.6, { by: 1.2 });
          s.at('still');
          k.to(6, 1.6, { ease: 'lin' });
          edge.signal(1.4);
          edge.pulse(1, { by: 1.8, delay: 2.2 });
        },
      },
      {
        title: '为什么不变',
        say: '道理很简单。[half]每块切成两半，[den]一共的份数翻一倍，3 变成 6；[num]拿到的份数也翻一倍，2 变成 4。[eq]上面乘几，下面也乘几，正好抵消。[div]倒过来，上下同时除以一个数，也一样。这就是分数的基本性质。',
        draw(s) {
          const q = s.num(1);
          const bar = choc(s, 60, 130, 3, 2, () => q.v);
          s.at(0);
          bar.show();
          const f = s.tex(`${F('\\p{a}{2}', '\\p{b}{3}')}`, [400, 420], { size: 110 });
          f.show();
          s.at('half', 0.3);
          const cuts = [1, 3, 5].map((i) => s.line([X + (i * LEN) / 6, 30], [X + (i * LEN) / 6, 222], { c: 'pink', w: 5 }));
          s.group(cuts).draw(0.35, { gap: 0.2 });
          s.at('half', 1.1);
          q.to(2, 0);
          s.group(cuts).hide(0.5);
          const g = s.tex(`=${F('\\p{a}{2}\\p{n}{\\times2}', '\\p{b}{3}\\p{d}{\\times2}')}`, [620, 420], { size: 110 });
          const r = s.tex(`=${F('\\p{n}{4}', '\\p{d}{6}')}`, [940, 420], { size: 110 });
          g.part('n').hidden();
          g.part('d').hidden();
          r.part('n').hidden();
          r.part('d').hidden();
          s.at('den', -0.4);
          s.group(g, r).show(0.4);
          s.at('den', 0.4);
          g.part('d').show(0.3);
          g.part('d').color('blue');
          s.wait(1.4);
          r.part('d').show(0.4);
          r.part('d').pulse(0.7, { by: 1.4 });
          s.at('num', 0.4);
          g.part('n').show(0.3);
          g.part('n').color('blue');
          s.wait(1.4);
          r.part('n').show(0.4);
          r.part('n').pulse(0.7, { by: 1.4 });
          s.at('eq');
          s.group(g.part('n'), g.part('d')).pulse(0.8, { by: 1.35 });
          s.at('div');
          const back = s.link([960, 555], [360, 555], { bend: 44, c: 'green', w: 5 });
          back.draw(0.9);
          s.label('上下都 $\\div2$', [660, 552], { size: 40, c: 'green' }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '擦掉刀痕',
        say: '有的分数切得太碎了，像{$\\frac{12}{18}$|十八分之十二}。[e2]每两块并成一块，上下都除以 2，是{$\\frac69$|九分之六}；[e3]每三块再并成一块，上下都除以 3，就是{$\\frac23$|三分之二}。[stop]2 和 3 除了 1，再没有别的公因数，并不动了，这叫最简分数。[name]这样越写越简单，就叫约分。',
        draw(s) {
          const k = s.num(6);
          const bar = choc(s, 80, 170, 3, 2, () => k.v);
          s.at(0);
          bar.show();
          const xs = [250, 640, 1030];
          const f = [s.tex(F(12, 18), [xs[0], 430], { size: 96 }), s.tex(F(6, 9), [xs[1], 430], { size: 96 }), s.tex(F(2, 3), [xs[2], 430], { size: 96, c: 'gold' })];
          s.at(0.4);
          f[0].show();
          const arrow = (i, t) => s.link([xs[i] + 80, 430], [xs[i + 1] - 80, 430], { c: 'green', w: 5, label: t, lgap: 40, lab: { size: 46 } });
          const a1 = arrow(0, '$\\div2$');
          const a2 = arrow(1, '$\\div3$');
          s.at('e2', 0.3);
          k.to(3, 0);
          a1.draw(0.7);
          s.wait(1.4);
          f[1].show();
          s.at('e3', 0.3);
          k.to(1, 0);
          a2.draw(0.7);
          s.wait(1.4);
          f[2].show();
          s.at('stop');
          f[2].pulse(0.8, { by: 1.3 });
          s.label('最简分数', [xs[2], 322], { size: 44, c: 'gold' }).show(0.4, { delay: 2.2 });
          s.at('name');
          s.brace([xs[2], 516], [xs[0], 516], { c: 'green', w: 4, off: 0, h: 26, label: '约分', lgap: 36, lab: { size: 54 } }).draw(0.8);
        },
      },
      {
        title: '加一行不行',
        say: '那上下同时加 1，行不行？[half]{$\\frac12$|二分之一}，涂到正中间。[add]上下都加 1，变成{$\\frac23$|三分之二}。[jump]看，涂色的边跑掉了！[no]分数变大了，这个办法不对。[only]所以只能同时乘，或者同时除，不能同时加。',
        draw(s) {
          const cells = (y, n, m, c) => range(n).map((i) => s.rect(X + (i * LEN) / n, y, LEN / n, 140, { c: i < m ? c : 'dim', fill: i < m ? 0.42 : 0.08, glow: 0 }));
          const a = cells(80, 2, 1, 'gold');
          const b = cells(320, 3, 2, 'red');
          const f1 = s.tex(F(1, 2), [1120, 150], { size: 76, c: 'gold' });
          const f2 = s.tex(`${F('1+1', '2+1')}`, [1120, 390], { size: 62, c: 'red' });
          s.at(0).group(a).show(0.5);
          s.at('half');
          f1.pop();
          const e = s.num(X + LEN / 2);
          const edge = s.line(() => [e.v, 50], () => [e.v, 520], { c: 'pink', w: 6 });
          edge.draw(0.8, { delay: 0.8 });
          s.at('add');
          f2.show();
          s.wait(1);
          s.group(b).show(0.4, { gap: 0.1 });
          s.at('jump');
          f2.set(`$${F(2, 3)}$`, 0.4, { size: 76 });
          const old = s.line([X + LEN / 2, 50], [X + LEN / 2, 520], { c: 'pink', w: 3, dash: true });
          old.show(0.2);
          e.to(X + (LEN * 2) / 3, 0.9);
          const gap = s.rect(X + LEN / 2, 320, LEN / 6, 140, { c: 'pink', fill: 0.5, w: 0 });
          s.wait(1);
          gap.show();
          s.at('no');
          s.label('$\\frac12\\ne\\frac23$', [X + LEN / 2 - 170, 560], { size: 56, c: 'red' }).show();
          s.at('only');
          s.label('同乘、同除，**才不变**', [X + LEN / 2 + 260, 568], { size: 44 }).show();
        },
        ask: { q: '$\\frac23$ 和 $\\frac34$，哪个大？', options: ['$\\frac23$ 大', '$\\frac34$ 大', '一样大，都只差 1 块'], answer: 1, why: '都差 1 块，可差的那块不一样大：一个差 $\\frac13$，一个只差 $\\frac14$。接下来换个更可靠的办法。' },
      },
      {
        title: '切成一样大',
        say: '{$\\frac23$|三分之二}和{$\\frac34$|四分之三}，[size]块的大小不一样，光数块数没用。[cut]那就都切成一样大的小块。3 和 4 的最小公倍数是 12，[a]上面每块切成 4 份，是{$\\frac8{12}$|十二分之八}；[b]下面每块切成 3 份，是{$\\frac9{12}$|十二分之九}。[win]9 块比 8 块多，{$\\frac34$|四分之三}大！[name]这叫通分。[fin]分数能换很多件衣服，大小从来不变。',
        draw(s) {
          const ka = s.num(1);
          const kb = s.num(1);
          const A = choc(s, 70, 150, 3, 2, () => ka.v);
          const B = choc(s, 330, 150, 4, 3, () => kb.v, { c: 'blue' });
          const fa = s.tex(() => F(2 * ka.v, 3 * ka.v), [1120, 145], { size: 76, c: 'gold' });
          const fb = s.tex(() => F(3 * kb.v, 4 * kb.v), [1120, 405], { size: 76, c: 'blue' });
          s.at(0).group(A, B, fa, fb).show(0.5);
          s.at('size');
          const ra = s.rect(X, 70, LEN / 3, 150, { c: 'ink', w: 6 });
          const rb = s.rect(X, 330, LEN / 4, 150, { c: 'ink', w: 6 });
          s.group(ra, rb).draw(0.7, { gap: 0.3 });
          s.at('cut').group(ra, rb).hide(0.4);
          s.at('cut', 1.6);
          const way = s.label('都切成 12 份', [X + LEN / 2, 545], { size: 46, c: 'pink' });
          way.show();
          s.at('a', 0.4);
          ka.to(4, 0);
          fa.pulse(0.8, { by: 1.25, delay: 0.2 });
          s.at('b', 0.4);
          kb.to(3, 0);
          fb.pulse(0.8, { by: 1.25, delay: 0.2 });
          s.at('win');
          const extra = s.rect(X + (LEN * 8) / 12, 330, LEN / 12, 150, { c: 'pink', fill: 0.55, w: 5 });
          extra.pop();
          extra.pulse(0.8, { by: 1.8, delay: 0.5 });
          const drop = s.line([X + (LEN * 8) / 12, 220], [X + (LEN * 8) / 12, 330], { c: 'pink', w: 4, dash: true });
          drop.draw(0.5);
          fb.pulse(0.8, { by: 1.25 });
          s.at('name');
          const nm = way.set('通分', 0.3, { size: 60 });
          s.at('fin');
          s.group(extra, drop, nm).hide(0.3);
          s.stagger([1, 2, 3, 5, 6], 0.55, (m) => {
            ka.to(m, 0);
            kb.to(m, 0);
          });
        },
      },
    ],
  };
};
