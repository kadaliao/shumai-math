// 乘法与乘法口诀
// 核心画面：方阵每多一排就多 4 个；整个方阵转过来，4 个一排变成 3 个一排，一个点都没少
export default ({ PI, range, lerp, clamp }) => {
  // 从上往下看的小汽车，四个角上是轮子
  const CORNERS = [[-52, -46], [52, -46], [-52, 46], [52, 46]];
  const car = (ctx, c, x, y, a, n = 4) => {
    if (a <= 0.01) return;
    for (const [dx, dy] of CORNERS.slice(0, n)) {
      ctx.beginPath();
      ctx.roundRect(x + dx - 21, y + dy - 10, 42, 20, 8);
      ctx.fillStyle = c('gold', a);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.roundRect(x - 92, y - 38, 184, 76, 28);
    ctx.fillStyle = '#0d1330';
    ctx.globalAlpha = a;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = c('blue', 0.35 * a);
    ctx.fill();
    ctx.strokeStyle = c('blue', a);
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(x - 40, y - 26, 82, 52, 12);
    ctx.fillStyle = c('blue', 0.45 * a);
    ctx.fill();
  };
  // 一面写满 4 + 4 + 4 + … 的黑板
  const PER = 15;
  const wall = (ctx, c, n, k = 1) => {
    ctx.font = '58px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 100; i++) {
      const a = clamp(n - i);
      if (a <= 0) break;
      const x = 640 + ((i % PER) * 80 - 580) * k;
      const y = 330 + (Math.floor(i / PER) * 82 - 246) * k;
      ctx.fillStyle = c('gold', a * k);
      ctx.fillText('4', x, y);
      if (i < 99) {
        ctx.fillStyle = c('dim', a * k * clamp(n - i - 1));
        ctx.fillText('+', x + 40 * k, y);
      }
    }
  };

  return {
    scenes: [
      {
        title: '写不下的算式',
        say: '一辆小汽车，[w]4 个轮子。[c2]两辆车，4 加 4。[c3]三辆车，4 加 4 加 4。[many]那要是 100 辆呢？4 加 4，再加 4，再加 4……[off]写满一黑板，还没算出来呢！[q]有没有短一点的写法？',
        draw(s) {
          const k = s.num(0);
          const seen = s.num(0);
          const cars = s.custom((ctx, { c, a }) => {
            for (let i = 0; i < 3; i++) {
              const q = clamp(k.v - i);
              car(ctx, c, lerp(-150, 280 + i * 360, 1 - (1 - q) ** 3), 240, a);
            }
          });
          s.at(0);
          cars.show(0.2);
          k.to(1, 0.9, { ease: 'lin' });
          s.at('w');
          const rings = [0, 1, 2].map((i) => s.group(CORNERS.map(([dx, dy]) => s.circle([280 + i * 360 + dx, 240 + dy], 30, { c: 'gold', w: 4 }))));
          rings[0].draw(0.3, { gap: 0.15 });
          const nums = [0, 1, 2].map((i) => s.label('4', [280 + i * 360, 420], { size: 90, c: 'gold', font: 'serif' }));
          const plus = [0, 1].map((i) => s.label('+', [460 + i * 360, 420], { size: 80, c: 'dim', font: 'serif' }));
          s.at('w', 0.4);
          nums[0].pop();
          s.at('c2', -0.2);
          k.to(2, 0.8, { ease: 'lin' });
          s.at('c2', 0.6).group(plus[0], nums[1]).pop(0.4);
          s.at('c3', -0.2);
          k.to(3, 0.8, { ease: 'lin' });
          s.at('c3', 0.6).group(plus[1], nums[2]).pop(0.4);
          s.at('many').group(cars, rings, nums, plus).hide(0.4);
          const board = s.custom((ctx, { c }) => wall(ctx, c, seen.v));
          board.show(0.2);
          s.at('many', 0.4);
          seen.to(100, s.span('many', 'off') + 0.4, { ease: 'in' });
          s.at('off');
          board.pulse(0.5);
          s.at('q');
          board.dim(0.3);
          s.label('短一点？', [640, 330], { size: 110, c: 'pink', weight: 700, bg: true }).pop();
        },
      },
      {
        title: '几个几',
        say: '办法有了：100 个 4 相加，[x]就写成 4 乘 100。[three]三辆车是 3 个 4，写成 4 乘 3，[twelve]一共 12 个轮子。[same]记住，每一份都要一样多，才能这样写。[bad]要是最后来了一辆三轮车，只有 3 个轮子，[no]就不能说是 4 个 4 啦。',
        draw(s) {
          const k = s.num(1);
          s.at(0);
          const board = s.custom((ctx, { c }) => wall(ctx, c, 100, k.v));
          board.show(0.2);
          s.at('x', -0.5);
          k.to(0, 0.8);
          s.at('x');
          const big = s.tex('\\gold{4}\\times 100', [640, 330], { size: 150 });
          big.pop();
          s.at('three', -0.3);
          big.hide(0.3);
          const Y = (i) => 100 + i * 135;
          const inn = s.num(0);
          const last = s.num(0);
          s.custom((ctx, { c }) => {
            for (let i = 0; i < 3; i++) car(ctx, c, 190, Y(i), clamp(inn.v * 3 - i));
            car(ctx, c, 190, Y(3), last.v, 3);
          }).show(0.1);
          s.at('three');
          inn.to(1, 0.9, { ease: 'lin' });
          const dots = s.swarm(12, { r: 21, c: 'gold', layout: (i) => [190 + CORNERS[i % 4][0], Y(Math.floor(i / 4)) + CORNERS[i % 4][1]] });
          s.at('three', 0.8);
          dots.show(0.2);
          dots.arrange((i) => [420 + (i % 4) * 84, Y(Math.floor(i / 4))], 0.8, { gap: 0.04 });
          const eq = s.tex('\\gold{4}\\times\\blue{3}', [990, 230], { size: 88 });
          s.at('three', 1.2);
          eq.pop();
          s.at('twelve');
          const eq2 = s.tex('\\gold{4}\\times\\blue{3}=12', [990, 230], { size: 88 });
          eq.hide(0.2);
          eq2.show(0.3);
          s.at('same');
          s.group(range(3).map((i) => s.rect(376, Y(i) - 42, 340, 84, { c: 'blue', w: 4 }))).draw(0.5, { gap: 0.2 });
          s.at('bad');
          last.to(1, 0.5);
          const odd = s.swarm(3, { r: 21, c: 'pink', layout: (i) => [190 + CORNERS[i][0], Y(3) + CORNERS[i][1]] });
          s.wait(0.5);
          odd.show(0.2);
          odd.arrange((i) => [420 + i * 84, Y(3)], 0.8);
          s.wait(0.7);
          const hole = s.circle([420 + 3 * 84, Y(3)], 24, { c: 'red', w: 4 });
          hole.draw(0.4);
          s.at('no');
          s.tex('\\gold{4}\\times\\blue{4}', [990, 450], { size: 88 }).show();
          s.group(s.line([880, 495], [1100, 405], { c: 'red', w: 8 })).draw(0.4, { delay: 0.4 });
        },
      },
      {
        title: '一排一排地加',
        say: '把点排成方阵。[r1]一排，4 个。[r2]再来一排，多 4 个，8 个。[r3]又一排，又多 4 个，12 个。[go]接着排下去，每多一排，得数就往上跳 4。[zero]要是一排也没有呢？那就是 0 个。',
        draw(s) {
          const n = s.num(0, { min: 0, max: 9, step: 1, label: '几排', fmt: (v) => `${Math.round(v)} 排` });
          const N = () => Math.round(n.v);
          const D = 62;
          s.custom((ctx, { c, a }) => {
            for (let j = 0; j < 9; j++) {
              const q = clamp(n.v - j);
              const slide = (1 - q) * 60;
              for (let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.arc(200 + i * 96, 66 + j * D + slide, 22, 0, 7);
                ctx.fillStyle = c(j === N() - 1 ? 'pink' : 'gold', a * q);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(200 + i * 96, 66 + j * D, 22, 0, 7);
                ctx.strokeStyle = c('faint', a * (1 - q) * 0.6);
                ctx.lineWidth = 2;
                ctx.stroke();
              }
            }
          }).show(0.4);
          s.at(0.1);
          const eq = s.tex(() => `\\gold{4}\\times\\blue{${N()}}=${4 * N()}`, [860, 240], { size: 120 });
          s.at('r1');
          n.to(1, 0.5);
          eq.show();
          const steps = s.label(() => (N() ? range(N()).map(() => '4').join(' + ') : '0'), [860, 400], { size: 44, c: 'dim', font: 'serif' });
          steps.show();
          s.at('r2');
          n.to(2, 0.5);
          s.at('r3');
          n.to(3, 0.5);
          s.at('go');
          n.to(9, s.span('go', 'zero') - 0.4, { ease: 'lin' });
          s.at('zero');
          n.to(0, 1);
          n.to(3, 1, { delay: s.marks.end - s.marks.zero });
        },
        ask: { q: '3 排、每排 4 个，把整个方阵转过来变成 4 排、每排 3 个。点的个数会变吗？', options: ['会变多，排数变多了', '会变少，每排变少了', '一个都不变'], answer: 2, why: '转的时候没有点进来，也没有点出去。我们转给你看。' },
      },
      {
        title: '转过来看看',
        say: '这是 3 排，每排 4 个。[turn]把它整个转过来，[now]变成 4 排，每排 3 个。[count]数一数，12 个，一个都没少！[eq]所以 4 乘 3，和 3 乘 4，得数一样。两个数交换位置，没有关系。',
        draw(s) {
          const c = [380, 320];
          const th = s.num(0);
          const at = (i) => {
            const x = ((i % 4) - 1.5) * 118;
            const y = (Math.floor(i / 4) - 1) * 118;
            return () => [c[0] + x * Math.cos(th.v) - y * Math.sin(th.v), c[1] + x * Math.sin(th.v) + y * Math.cos(th.v)];
          };
          const tray = s.poly(() => [[-240, -180], [240, -180], [240, 180], [-240, 180]].map(([x, y]) => [c[0] + x * Math.cos(th.v) - y * Math.sin(th.v), c[1] + x * Math.sin(th.v) + y * Math.cos(th.v)]), { c: 'dim', w: 4, fill: 0.06 });
          const dots = range(12).map((i) => s.dot(at(i), { r: 27, c: ['gold', 'pink', 'green'][Math.floor(i / 4)] }));
          s.at(0).group(tray, dots).show(0.4);
          const e1 = s.tex('4\\times 3', [900, 190], { size: 120 });
          s.at(0.8);
          e1.show();
          s.at('turn');
          th.to(PI / 2, 1.8);
          s.at('now');
          const e2 = s.tex('3\\times 4', [900, 440], { size: 120 });
          e2.pop();
          s.at('count').group(dots).pulse(0.4, { gap: 0.11, by: 1.5 });
          s.at('eq').group(e1, e2).hide(0.3);
          const all = s.tex('4\\times3=3\\times4', [945, 300], { size: 78 });
          s.wait(0.2);
          all.pop();
          s.at('eq', 1.6);
          th.to(0, 1.4);
          th.to(PI / 2, 1.4, { delay: 1.8 });
        },
      },
      {
        title: '口诀只背一半',
        say: '这可省事了。看这张口诀表，[a]三七二十一，[b]七乘三也是二十一。[fold]沿着斜线对折，两边的数一模一样，[half]所以只要背一半。',
        draw(s) {
          const [U, V] = [68, 58];
          const L = 640 - 4.5 * U;
          const T = 74;
          const f = s.num(0);
          s.custom((ctx, { c, a }) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '32px KaTeX_Main, serif';
            for (let i = 1; i <= 9; i++) {
              for (let j = 1; j <= 9; j++) {
                const x = L + (j - 1) * U;
                const y = T + (i - 1) * V;
                const up = j > i;
                const al = up ? 1 - 0.85 * f.v : 1;
                ctx.beginPath();
                ctx.roundRect(x + 3, y + 3, U - 6, V - 6, 8);
                ctx.fillStyle = c(i === j ? 'violet' : up ? 'blue' : 'gold', a * al * 0.2);
                ctx.fill();
                ctx.fillStyle = c('ink', a * al);
                ctx.fillText(String(i * j), x + U / 2, y + V / 2 + 1);
              }
            }
            ctx.fillStyle = c('dim', a);
            for (let i = 1; i <= 9; i++) {
              ctx.fillText(String(i), L + (i - 0.5) * U, T - 26);
              ctx.fillText(String(i), L - 28, T + (i - 0.5) * V);
            }
          }).show(0.5);
          const box = (i, j, c) => s.rect(L + (j - 1) * U + 2, T + (i - 1) * V + 2, U - 4, V - 4, { c, w: 6 });
          s.at('a');
          const a = box(3, 7, 'pink');
          a.draw(0.5);
          s.label('$3\\times7$', [1090, T + 2.5 * V], { size: 56, c: 'blue' }).show();
          s.at('b');
          const b = box(7, 3, 'pink');
          b.draw(0.5);
          s.label('$7\\times3$', [180, T + 6.5 * V], { size: 56, c: 'gold' }).show();
          s.at('fold');
          s.line([L, T], [L + 9 * U, T + 9 * V], { c: 'violet', w: 6 }).draw(0.9);
          const fly = s.rect(() => lerp(L + 6 * U, L + 2 * U, f.v) + 2, () => lerp(T + 2 * V, T + 6 * V, f.v) + 2, U - 4, V - 4, { c: 'pink', w: 6 });
          fly.show(0.1);
          s.at('fold', 0.9);
          f.to(1, 1.6);
          s.at('half');
          a.hide(0.3);
          b.pulse(0.8, { by: 1.6 });
        },
      },
      {
        title: '忘了就问邻居',
        say: '还有一招。[q]7 乘 8 忘了，怎么办？去问问它的邻居：[seven]7 个 7，四十九，这句好记。[add]再添一排，又是 7 个。[res]49 加 7，56！[tip]口诀不用死记，忘了就从旁边走一步。',
        draw(s) {
          const D = 64;
          const at = (i) => [140 + (i % 7) * D, 72 + Math.floor(i / 7) * D];
          const eq = s.tex('7\\times8=\\;?', [900, 130], { size: 96 });
          const dots = s.swarm(49, { r: 20, c: 'gold', layout: at });
          s.at(0.2);
          dots.pour(1.4);
          s.at('q');
          eq.pop();
          s.at('seven');
          s.brace([140 + 6 * D + 24, 48], [140 + 6 * D + 24, 72 + 6 * D + 24], { c: 'gold', side: 1, h: 26 }).draw(0.6);
          const a = s.tex('7\\times7=\\gold{49}', [900, 270], { size: 80 });
          a.show();
          s.at('add');
          const row = s.swarm(7, { r: 20, c: 'pink', layout: (i) => [1400 + i * D, 72 + 7 * D] });
          row.show(0.1);
          row.arrange((i) => [140 + i * D, 72 + 7 * D], 0.8, { gap: 0.07 });
          s.tex('+\\;\\pink{7}', [900, 370], { size: 80 }).show(0.4, { delay: 0.8 });
          s.at('res');
          s.line([760, 425], [1040, 425], { c: 'dim', w: 4 }).draw(0.4);
          s.tex('7\\times8=56', [900, 500], { size: 96 }).pop();
          eq.hide(0.3);
          s.at('tip');
          row.pulse(0.9, { by: 1.4 });
          s.wait(0.8);
          row.fadeOnly(null, 0.15, 0.5);
          row.fadeOnly(null, 1, 0.5, { delay: 0.9 });
        },
      },
      {
        title: '一口气加完',
        say: '回到停车场。[all]100 辆车，就是 100 个 4，[res]400 个轮子，一口气说完。[fin]好多个一样的数要加在一起，就请乘法来帮忙。',
        draw(s) {
          const k = s.num(0);
          const wave = s.num(-4);
          s.at(0);
          s.custom((ctx, { c }) => {
            for (let i = 0; i < 100; i++) {
              const q = clamp(k.v * 100 - i);
              if (q <= 0) break;
              const x = 110 + (i % 20) * 56;
              const y = 90 + Math.floor(i / 20) * 74;
              for (const [dx, dy] of CORNERS) {
                const on = 1 + 1.1 * Math.max(0, 1 - Math.abs(wave.v - (i % 20)) / 2.5);
                ctx.beginPath();
                ctx.roundRect(x + dx * 0.27 - 6 * on, y + dy * 0.36 - 4 * on, 12 * on, 8 * on, 3);
                ctx.fillStyle = c('gold', q);
                ctx.fill();
              }
              ctx.beginPath();
              ctx.roundRect(x - 22, y - 13, 44, 26, 9);
              ctx.fillStyle = c('blue', 0.55 * q);
              ctx.fill();
            }
          }).show(0.1);
          k.to(1, 2.2, { ease: 'lin' });
          s.at('all');
          const e = s.tex('\\gold{4}\\times\\blue{100}', [640, 540], { size: 120 });
          e.pop();
          s.at('res');
          e.hide(0.2);
          const f = s.tex('\\gold{4}\\times\\blue{100}=400', [640, 540], { size: 120 });
          f.show(0.3);
          wave.to(24, 2.4, { ease: 'lin' });
          s.at('fin');
          wave.to(-4, 0);
          wave.to(24, 2.2, { ease: 'lin', delay: 0.2 });
          f.pulse(0.9, { by: 1.12 });
        },
      },
    ],
  };
};
