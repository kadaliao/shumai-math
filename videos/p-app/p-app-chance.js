// 可能性
// 核心画面：换掉袋子里的球，可能性在 0 和 1 之间跟着滑动
export default ({ range, lerp, clamp, rnd }) => {
  /** 布袋：中心 x，口在 y0，底在 y1 */
  const sack = (s, x, y0, y1, w) => s.path(() => {
    const L = [];
    const R = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const half = w * (0.62 + 0.38 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.62)) * (t > 0.86 ? Math.sqrt(Math.max(0, 1 - ((t - 0.86) / 0.14) ** 2)) * 0.45 + 0.55 : 1);
      L.push([x - half, lerp(y0, y1, t)]);
      R.push([x + half, lerp(y0, y1, t)]);
    }
    return [...L, ...R.reverse()];
  }, { c: 'violet', w: 6, fill: 0.12 });

  return {
    scenes: [
      {
        title: '连出五次正面',
        say: '来抛硬币。[c1]正面！[c2]又是正面！[c3]第三次，正面！[c4]第四次、第五次，全是正面！[q]马上要抛第 6 次了。这一回，是不是该轮到反面了？',
        draw(s) {
          const xs = range(6).map((i) => 165 + i * 190);
          const y = 330;
          const cs = xs.slice(0, 5).map((x) => s.coin([x, y], '反', { r: 72 }));
          const slot = xs.map((x) => s.circle([x, y], 78, { c: 'faint', w: 3, dash: true }));
          s.at(0).group(slot).show(0.4, { gap: 0.08 });
          const nm = xs.map((x, i) => s.label(`第 ${i + 1} 次`, [x, y + 125], { size: 34, c: 'dim' }));
          s.group(nm).show(0.4, { gap: 0.08 });
          const toss = (i, delay = 0) => {
            cs[i].show(0.15, { delay });
            cs[i].flip('正', 0.8, { up: 170, delay });
          };
          s.at('c1', -0.75);
          toss(0);
          s.at('c2', -0.7);
          toss(1);
          s.at('c3', -0.1);
          toss(2);
          s.at('c4');
          toss(3);
          toss(4, 0.9);
          s.at('q');
          s.group(slot[5]).color('pink');
          const q = s.label('?', [xs[5], y], { size: 100, c: 'pink' });
          q.pop();
          q.pulse(0.9, { by: 1.3, delay: 1.2 });
          nm[5].color('pink');
        },
        ask: { q: '前面连着 5 次都是正面，第 6 次最可能是什么？', options: ['反面，该轮到它了', '正面，今天运气就是正面', '正面、反面机会一样大'], answer: 2, why: '硬币没有记性，它不知道自己前面出过什么。我们让电脑多抛一些，看个明白。' },
      },
      {
        title: '硬币没有记性',
        say: '让电脑一口气抛 600 次，[pour]金色是正面，灰色是反面。[find]现在专门找连着 5 个正面的地方，[next]再看紧跟在后面的那一个。[heap]把它们收集到一起，[cmp]正面 11 次，反面 10 次，差不多一样多。[so]前面出过什么，后面根本不管。',
        draw(s) {
          const R = rnd(11);
          const T = range(600).map(() => R() < 0.5);
          const at = (i) => [96 + (i % 50) * 22.2, 76 + Math.floor(i / 50) * 27];
          const hit = range(5, 600).filter((i) => T.slice(i - 5, i).every(Boolean));
          const inRun = new Set(hit.flatMap((i) => range(i - 5, i)));
          const heads = hit.filter((i) => T[i]);
          const tails = hit.filter((i) => !T[i]);
          const lit = s.num(1);
          const show = s.num(0);
          const field = s.custom((ctx, { c }) => {
            const n = show.v;
            for (let i = 0; i < n; i++) {
              const [x, y] = at(i);
              ctx.fillStyle = c(T[i] ? 'gold' : 'faint', inRun.has(i) ? 1 : lit.v);
              ctx.beginPath();
              ctx.arc(x, y, 7.5, 0, 7);
              ctx.fill();
            }
          });
          s.at(0);
          field.show(0.1);
          show.to(600, 4, { ease: 'lin' });
          s.at('pour');
          s.group(s.dot([470, 470], { r: 12, c: 'gold' }), s.label('正面', [495, 470], { size: 38, c: 'gold', dir: 'right', gap: 0 }), s.dot([690, 470], { r: 12, c: 'faint' }), s.label('反面', [715, 470], { size: 38, c: 'dim', dir: 'right', gap: 0 })).show().hide(0.3, { delay: s.span('pour', 'find') });
          s.at('find');
          lit.to(0.18, 0.8);
          const bars = hit.map((i) => {
            const rows = [];
            let a = i - 5;
            for (let j = i - 5; j < i; j++) if (j === i - 1 || Math.floor((j + 1) / 50) !== Math.floor(j / 50)) {
              rows.push(s.line(at(a), at(j), { c: 'gold', w: 17, a: 0.45, glow: 0 }));
              a = j + 1;
            }
            return rows;
          });
          s.group(bars).show(0.3, { gap: 0.03 });
          const pick = [...heads.map((i, k) => [i, k, 0]), ...tails.map((i, k) => [i, k, 1])];
          const go = s.num(0);
          s.at('next');
          const px = pick.map(([i, k, side]) => {
            const to = [330 + k * 58, side ? 580 : 505];
            return s.dot(() => {
              const p = go.v;
              const q = at(i);
              return [lerp(q[0], to[0], p), lerp(q[1], to[1], p)];
            }, { r: 13, c: side ? 'blue' : 'pink' });
          });
          s.group(px).pop(0.3, { gap: 0.05 });
          s.at('heap');
          go.to(1, 1.5);
          const nm = [s.label('正面', [230, 505], { size: 42, c: 'pink' }), s.label('反面', [230, 580], { size: 42, c: 'blue' })];
          s.group(nm).show(0.4, { delay: 0.6 });
          s.at('cmp');
          s.stagger([[heads.length, 505, 'pink'], [tails.length, 580, 'blue']], 1.2, ([n, y, c]) => s.label(`**${n}** 次`, [1060, y], { size: 52, c }).pop());
          s.at('so');
          s.group(px).pulse(0.8, { by: 1.3, gap: 0.03 });
        },
      },
      {
        title: '多半，不是一定',
        say: '再来摸球。袋子里 9 个红球，1 个白球，闭上眼睛摸一个。[same]每个球被摸到的机会都一样，可红球多，所以多半是红的。[draw]摸一个，放回去，再摸，一共 50 次。[yet]看，几乎都是红的，可白的也会冒出来！[word]可能性大，不等于一定。',
        draw(s) {
          const bag = sack(s, 300, 150, 560, 170);
          const spots = [[-80, 500], [0, 508], [80, 500], [-105, 428], [-35, 436], [36, 436], [106, 428], [-70, 362], [2, 366], [74, 362]];
          const balls = spots.map(([dx, y], i) => s.dot([300 + dx, y], { r: 28, c: i === 5 ? 'ink' : 'red' }));
          s.at(0);
          bag.show(0.5);
          s.group(balls).pop(0.4, { gap: 0.09 });
          s.at('same');
          s.group(balls).pulse(0.5, { by: 1.25, gap: 0.12 });
          const R = rnd(6);
          const W = range(50).map(() => R() < 0.1);
          const d = s.span('draw', 'yet') + 0.8;
          const got = range(50).map((i) => s.dot([610 + (i % 10) * 58, 130 + Math.floor(i / 10) * 62], { r: 19, c: W[i] ? 'ink' : 'red' }));
          s.at('draw').group(got).pop(0.25, { gap: d / 50 });
          const k = s.num(0);
          k.to(50, d, { ease: 'lin' });
          const cnt = (f) => W.slice(0, Math.floor(k.v + 0.001)).filter(f).length;
          const c1 = s.label(() => `红 **${cnt((x) => !x)}** 次`, [735, 480], { size: 52, c: 'red' });
          const c2 = s.label(() => `白 **${cnt((x) => x)}** 次`, [1010, 480], { size: 52 });
          s.at('draw', 0.2).group(c1, c2).show();
          s.at('yet', 1);
          s.group(got.filter((_, i) => W[i])).pulse(1, { by: 1.6, gap: 0.15 });
          s.at('word');
          s.label('可能性大 ≠ 一定', [870, 575], { size: 56, c: 'gold' }).write(1);
        },
      },
      {
        title: '给可能性一个数',
        say: '到底有多大？用分数说最清楚。[five]袋子里 5 个球，3 个红的，[frac]摸到红球的可能性，就是{$\\frac35$|五分之三}。[den]分母是一共几个，可别写成白球的个数。[up]红球越多，它越靠近 1；[all]全是红的，就是 1，一定！[none]一个红的都没有，就是 0，不可能。',
        draw(s) {
          const r = s.num(3, { min: 0, max: 5, step: 1, label: '红球', fmt: (v) => `${Math.round(v)} 个` });
          const N = () => Math.round(r.v);
          const bag = sack(s, 300, 40, 380, 190);
          const spot = [[-100, 312], [0, 320], [100, 312], [-52, 232], [52, 232]];
          s.at(0);
          bag.show(0.5);
          const cc = s.custom((ctx, { a, c }) => {
            spot.forEach(([dx, y], i) => {
              const q = clamp(r.v - i);
              ctx.beginPath();
              ctx.arc(300 + dx, y, 40, 0, 7);
              ctx.fillStyle = c('ink');
              ctx.fill();
              ctx.fillStyle = c('red', q);
              ctx.fill();
            });
          });
          cc.show(0.5);
          const n = s.numline({ x: [0, 1], at: [160, 520, 960], step: 0.2, size: 34, arrow: false, fmt: (v) => (v === 0 || v === 1 ? String(v) : '') });
          s.at('five');
          n.draw(1);
          s.at('frac');
          const F = () => (N() === 0 ? '\\frac{\\red{0}}{\\blue{5}}=0' : N() === 5 ? '\\frac{\\red{5}}{\\blue{5}}=1' : `\\frac{\\red{${N()}}}{\\blue{5}}`);
          const f = s.tex(F, [820, 210], { size: 130 });
          f.pop();
          const me = n.dot(() => r.v / 5, { r: 18, c: 'red' });
          me.pop();
          const word = n.label(() => (N() === 0 ? '不可能' : N() === 5 ? '一定' : '可能'), () => [clamp(r.v / 5, 0.02, 0.98), 58], { size: 50, c: 'red' });
          word.show();
          s.at('den');
          const t = s.label('一共 5 个', [1060, 268], { size: 40, c: 'blue' });
          const t2 = s.label('红球几个', [1060, 158], { size: 40, c: 'red' });
          t.show();
          t2.show(0.4, { delay: 1.2 });
          s.at('up');
          r.to(4, 1);
          s.at('all');
          r.to(5, 0.9);
          s.group(t, t2).hide(0.3);
          s.at('none');
          r.to(0, 1.8);
        },
        ask: { q: '掷骰子：比 3 大，小明赢；比 3 小，小红赢；正好是 3 就重掷。这个游戏公平吗？', options: ['公平', '小明占便宜', '小红占便宜'], answer: 1, why: '把六个点数一个一个摆出来，数一数每个人占几个，就知道了。' },
      },
      {
        title: '公平吗',
        say: '把六种结果都摆出来，每一种机会都一样。[big]比 3 大的，4、5、6，三种，归小明；[small]比 3 小的，1、2，只有两种，归小红。[no]小明占了便宜，不公平！[fix]改一改：比 4 小的都归小红。[ok]三种对三种，这才公平。',
        draw(s) {
          const x0 = range(6).map((i) => 190 + i * 180);
          const box = [s.panel(130, 270, 480, 230, { c: 'pink' }), s.panel(670, 270, 480, 230, { c: 'blue' })];
          const die = range(6).map((i) => s.die([x0[i], 130], i + 1, { size: 120, c: 'ink' }));
          s.at(0).group(die).pop(0.5, { gap: 0.15 });
          const nm = [s.label('小红', [370, 555], { size: 50, c: 'pink' }), s.label('小明', [910, 555], { size: 50, c: 'blue' })];
          s.at('big', -0.3).group(box, nm).show(0.4);
          s.at('big', 0.3);
          s.stagger([3, 4, 5], 0.35, (i) => {
            die[i].to([760 + (i - 3) * 150, 385], 0.8);
            die[i].color('blue');
          });
          s.at('small', 0.3);
          s.stagger([0, 1], 0.35, (i) => {
            die[i].to([220 + i * 150, 385], 0.8);
            die[i].color('pink');
          });
          s.at('no');
          const v = s.label('2 种 < 3 种', [910, 130], { size: 66, c: 'red' });
          v.pop();
          s.at('fix');
          v.hide(0.3);
          die[2].to([520, 385], 1);
          die[2].color('pink');
          s.at('ok');
          s.label('3 种 = 3 种', [640, 110], { size: 72, c: 'green' }).pop();
          s.group(die).pulse(0.7, { by: 1.25, gap: 0.08 });
        },
      },
      {
        title: '第六次',
        say: '回到那枚硬币，第 6 次，[go]抛！[res]这回是反面。[but]可这不是因为轮到它了，[half]而是因为，它本来就有一半的机会。[fin]可能性说的是机会有多大，不是下一次一定会怎样。',
        draw(s) {
          const c = s.coin([400, 340], '正', { r: 130 });
          s.at(0);
          c.pop(0.5);
          s.at('go');
          c.flip('反', 1.3, { up: 170, n: 4 });
          s.at('res', 0.6);
          c.pulse(0.7, { by: 1.15 });
          s.at('half');
          const X = 720;
          const two = [
            s.rect(X, 180, 420, 100, { c: 'gold', fill: 0.4, w: 4 }),
            s.rect(X, 380, 420, 100, { c: 'violet', fill: 0.4, w: 4 }),
          ];
          s.group(two).draw(0.6, { gap: 0.2 });
          s.group(s.label('正面 $\\frac12$', [X + 210, 230], { size: 48 }), s.label('反面 $\\frac12$', [X + 210, 430], { size: 48 })).show(0.4, { gap: 0.2, delay: 0.4 });
          s.at('but');
          const w = s.label('轮到它了？', [930, 330], { size: 56, c: 'red' });
          w.show();
          w.hide(0.4, { delay: Math.max(0.8, s.span('but', 'half') - 0.4) });
          s.at('fin');
          s.group(two).pulse(0.9, { by: 1.8, gap: 0.5 });
          c.flip('正', 1.1, { up: 170, n: 4, delay: 1.2 });
          c.flip('反', 1.1, { up: 170, n: 4, delay: 2.9 });
        },
      },
    ],
  };
};
