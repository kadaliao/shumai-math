// 代数式与规律
// 核心画面：同一排火柴棒，三种数法染出三种颜色，写出三个样子不同的式子，拖动 n 却永远相等
export default ({ PI, range, lerp, clamp }) => {
  /**
   * 一排火柴搭的正方形。n 个数（可以是会变的数），u 边长，at() 给出左上角。
   * look(i, side) 给出第 i 个正方形的 T、B、L、R 边怎么画：{ c, dx, dy, a }；L 只有第 0 个有（own 时每个都有）
   */
  const matches = (s, { n, u, at, look = () => ({}), own = false }) => s.custom((ctx, { c }) => {
    const N = typeof n === 'number' ? n : n.v;
    const U = typeof u === 'number' ? u : u.v;
    const [X, Y] = at();
    const w = clamp(U * 0.085, 1.6, 11);
    ctx.lineCap = 'round';
    for (let i = 0; i < Math.ceil(N - 1e-6); i++) {
      const k = clamp(N - i);
      for (const side of i && !own ? ['T', 'B', 'R'] : ['T', 'B', 'L', 'R']) {
        const o = look(i, side) || {};
        if (o.a === 0) continue;
        const x = X + i * U + (o.dx || 0);
        const y = Y + (o.dy || 0) - (1 - k) * 60;
        const m = U * 0.07;
        const [A, B] = { T: [[x + m, y], [x + U - m, y]], B: [[x + m, y + U], [x + U - m, y + U]], L: [[x, y + U - m], [x, y + m]], R: [[x + U, y + U - m], [x + U, y + m]] }[side];
        ctx.strokeStyle = c(o.c || 'gold', (o.a ?? 1) * k);
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(...A);
        ctx.lineTo(...B);
        ctx.stroke();
        if (U < 30) continue;
        ctx.fillStyle = c('red', (o.a ?? 1) * k);
        ctx.beginPath();
        ctx.arc(...B, w * 0.8, 0, 7);
        ctx.fill();
      }
    }
  });

  return {
    scenes: [
      {
        title: '一百个正方形',
        say: '用火柴棒搭正方形。[one]搭 1 个，要 4 根。[two]挨着再搭一个，[share]中间这根两家共用，所以 2 个只要 7 根。[three]3 个，10 根。[hund]那要是一口气搭 100 个呢？总不能一根一根地数吧。',
        draw(s) {
          const n = s.num(0);
          const u = s.num(200);
          const row = matches(s, { n, u, at: () => [640 - (Math.max(1, n.v) * u.v) / 2, 330 - u.v / 2 - 30] });
          s.at(0.1);
          row.show(0.2);
          n.to(1, 0.8);
          const cap = s.label(() => {
            const k = Math.round(n.v);
            return k > 3 ? `${k} 个：$?$ 根` : `${k} 个：**${3 * k + 1} 根**`;
          }, [640, 530], { size: 60 });
          s.at('one', 0.6);
          cap.show();
          s.at('two');
          n.to(2, 0.9);
          s.at('share', 0.2);
          const ring = s.path(range(65).map((i) => [640 + 46 * Math.cos((i / 32) * PI), 300 + 132 * Math.sin((i / 32) * PI)]), { c: 'pink', w: 5 });
          ring.draw(0.7);
          const only = s.label('共用', [640, 118], { size: 46, c: 'pink' });
          only.show();
          s.at('three', -0.3).group(ring, only).hide(0.3);
          s.at('three');
          n.to(3, 0.9);
          s.at('hund', 0.6);
          n.to(100, 3, { ease: 'io' });
          u.to(11.4, 2.6, { ease: 'out' });
        },
        ask: { q: '一排搭 100 个正方形，要多少根火柴？', options: ['400 根', '300 根', '301 根'], answer: 2, why: '400 把共用的那些根数了两遍，300 又漏了一根。怎么数才不多不少？往下看三种数法。' },
      },
      {
        title: '两种数法',
        say: '先拿 4 个来找窍门。第一种数法：[first]第一个正方形，4 根；[then]后面每多一个，只添 3 根。[fa]n 个正方形，就添了 n 减 1 次。第二种数法：[stick]先立起最左边这一根，[c3]再一组一组往上接，每组 3 根。[fb]n 个正方形，正好 n 组。[trap]要是忘了最左边这根，就少 1。',
        draw(s) {
          const U = 118;
          const open = [s.num(0), s.num(0)];
          const on = range(2).map(() => range(5).map(() => s.num(0.2)));
          const lookA = (i) => ({ c: i ? 'blue' : 'gold', dx: i * 34 * open[0].v, a: on[0][i].v });
          const lookB = (i, side) => ({ c: side === 'L' ? 'pink' : 'green', dx: side === 'L' ? 0 : (i + 1) * 30 * open[1].v, a: on[1][side === 'L' ? 4 : i].v });
          const A = matches(s, { n: 4, u: U, at: () => [90, 100], look: lookA });
          const B = matches(s, { n: 4, u: U, at: () => [90, 400], look: lookB });
          s.at(0);
          A.show(0.5);
          s.at('first', -0.9);
          open[0].to(1, 0.8);
          s.at('first');
          on[0][0].to(1, 0.3);
          const tag = (x, y, t, c) => s.label(t, [x, y], { size: 42, c });
          tag(90 + U / 2, 100 + U / 2, '4', 'gold').pop();
          s.at('then');
          s.stagger([1, 2, 3], 0.55, (i) => {
            on[0][i].to(1, 0.3);
            tag(90 + i * (U + 34) + U / 2, 100 + U / 2, '$+3$', 'blue').pop();
          });
          s.at('fa', -0.2);
          s.tex('\\gold{4}+\\blue{3}(n-1)', [990, 160], { size: 78 }).write(1.2);
          s.at('stick', -1.5);
          B.show(0.4);
          open[1].to(1, 0.8);
          s.at('stick');
          on[1][4].to(1, 0.3);
          const one = tag(58, 400 + U / 2, '1', 'pink');
          one.pop();
          s.at('c3');
          s.stagger([0, 1, 2, 3], 0.5, (i) => {
            on[1][i].to(1, 0.3);
            tag(90 + i * U + (i + 1) * 30 + U / 2, 400 + U / 2, '3', 'green').pop();
          });
          s.at('fb', -0.2);
          const f = s.tex('\\p{a}{\\pink{1}}+\\green{3}n', [990, 460], { size: 78 });
          f.write(1);
          s.at('trap', 0.4);
          one.pulse(0.9, { by: 1.7 });
          f.part('a').pulse(0.9, { by: 1.7 });
          s.wait(1.2);
          f.part('a').pulse(0.9, { by: 1.7 });
          one.pulse(0.9, { by: 1.7 });
        },
      },
      {
        title: '先多数，再减掉',
        say: '第三种更干脆：[four]管它共不共用，每个都按 4 根算，[f4]n 个就是 4n 根。[join]可是一靠拢，相邻两个之间，都有一根[over]数了两遍。[minus]中间的接缝有 n 减 1 处，减掉就对了。[q]三种数法，三个式子，样子差得远。谁算错了？',
        draw(s) {
          const U = 170;
          const gap = s.num(1);
          const hot = s.num(0);
          const look = (i, side) => ({ c: (side === 'L' && i) || (side === 'R' && i < 3) ? (hot.v > 0.5 ? 'red' : 'orange') : 'orange', dx: i * 62 * gap.v });
          const row = matches(s, { n: 4, u: U, own: true, look, at: () => [640 - 2 * U - 93 * gap.v, 130] });
          s.at(0);
          row.show(0.5);
          s.at('four');
          const X = (i) => 640 - 2 * U - 93 + i * (U + 62) + U / 2;
          const tags = range(4).map((i) => s.label('4', [X(i), 130 + U / 2], { size: 60, c: 'orange' }));
          s.group(tags).pop(0.4, { gap: 0.3 });
          s.at('f4', -0.2);
          const f1 = s.tex('\\p{a}{\\orange{4n}}', [640, 420], { size: 96 });
          f1.pop();
          s.at('join');
          s.group(tags).hide(0.2);
          gap.to(0, 1.2);
          s.at('over');
          hot.to(1, 0.1);
          const x2 = range(1, 4).map((i) => s.label('×2', [640 - 2 * U + i * U, 90], { size: 42, c: 'red' }));
          s.group(x2).pop(0.4, { gap: 0.2 });
          s.at('minus', 0.3);
          const f2 = s.tex('\\p{a}{\\orange{4n}}-\\red{(n-1)}', [640, 420], { size: 96 });
          f1.become(f2, 0.8);
          s.group(x2).pulse(0.9, { by: 1.3, delay: 1 });
          s.at('q', -0.1);
          f2.hide(0.3);
          s.group(x2, row).hide(0.3);
          s.wait(0.3);
          s.stagger(['\\gold{4}+\\blue{3}(n-1)', '\\pink{1}+\\green{3}n', '\\orange{4n}-\\red{(n-1)}'], 0.45, (t, i) => s.tex(t, [640, 160 + i * 150], { size: 88 }).pop());
        },
      },
      {
        title: '其实是一家',
        say: '谁都没错，数的是同一排火柴嘛。[n2]n 是 2，三个都得 7；[n5]n 是 5，三个都得 16。[n8]n 是 8，都是 25。[simp]化简一下，它们全是 3n 加 1。[hund]现在 100 个也不怕了：[put]把 100 放到 n 的位置，301 根。[law]一个式子，管住了无数种情况。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 8, step: 1, label: '正方形个数 $n$', fmt: (v) => `${Math.round(v)}` });
          const U = 122;
          const row = matches(s, { n, u: U, at: () => [640 - (n.v * U) / 2, 50] });
          s.at(0);
          row.show(0.4);
          const k = () => Math.round(n.v);
          const col = (x, a, b, val) => [
            s.tex(a, [x, 265], { size: 56 }),
            s.tex(() => b(k()), [x, 345], { size: 44, c: 'dim' }),
            s.tex(() => `=${val(k())}`, [x, 425], { size: 66 }),
          ];
          const cs = [
            col(230, '\\gold{4}+\\blue{3}(n-1)', (m) => `4+3\\times${m - 1}`, (m) => 4 + 3 * (m - 1)),
            col(640, '\\pink{1}+\\green{3}n', (m) => `1+3\\times${m}`, (m) => 1 + 3 * m),
            col(1050, '\\orange{4n}-\\red{(n-1)}', (m) => `4\\times${m}-${m - 1}`, (m) => 4 * m - (m - 1)),
          ];
          s.at(0.4).group(cs).show(0.5, { gap: 0.06 });
          const go = (name, v) => {
            s.at(name, -0.2);
            n.to(v, 1.1);
            s.at(name, 1.2).group(cs.map((c) => c[2])).pulse(0.7, { by: 1.25 });
          };
          go('n2', 2);
          go('n5', 5);
          go('n8', 8);
          s.at('simp', 0.2);
          const f = s.tex('3\\p{n}{n}+1', [640, 555], { size: 96 });
          f.pop();
          const ties = cs.map((c, i) => s.arrow([230 + i * 410, 465], [560 + i * 80, 512], { c: 'dim', w: 3.5 }));
          s.group(ties).draw(0.5);
          s.at('hund', 0.4);
          f.part('n').color('pink');
          f.part('n').pulse(0.8, { by: 1.6 });
          s.at('put', 0.2);
          const g = s.tex('3\\times\\p{n}{100}+1', [640, 555], { size: 96 });
          g.part('n').color('pink', 0);
          f.become(g, 0.8);
          s.at('put', 1.5);
          const h = s.tex('3\\times\\p{n}{100}+1=301', [640, 555], { size: 96 });
          h.part('n').color('pink', 0);
          g.become(h, 0.6);
          s.at('law', 0.3);
          row.pulse(0.5);
          n.to(3, 1.2);
          s.wait(1.4);
          n.to(7, 1.4);
        },
      },
      {
        title: '字母是个盒子',
        say: '代入，就是把字母当成一个盒子，[box]里面装的是数。[drop]a 等于负 3，就把负 3 放进每一个盒子里。[paren]盒子的两壁别扔，它就是括号。[calc]负 3 的平方是 9，减 2 乘负 3，加 6，得 15。[wrong]要是把括号丢了，平方就管不到负号，变成负 9，全错了。',
        draw(s) {
          const Y = 190;
          const bx = [390, 880];
          const boxes = bx.map((x) => s.rect(x - 85, Y - 62, 170, 124, { c: 'gold', w: 6, fill: 0.12 }));
          const as = bx.map((x) => s.tex('a', [x, Y], { size: 88, c: 'gold' }));
          const rest = [s.tex('2', [505, Y - 60], { size: 58 }), s.tex('-', [580, Y], { size: 88 }), s.tex('2', [660, Y], { size: 88 })];
          s.at(0).group(boxes, as, rest).show(0.6);
          s.at('box').group(boxes).pulse(0.8, { by: 1.8 });
          s.at('drop');
          s.group(as).hide(0.4);
          const val = s.tex('a=-3', [1100, 70], { size: 60, c: 'gold' });
          val.show();
          const cards = bx.map((x) => s.tex('-3', [x, -10], { size: 84, c: 'gold' }));
          s.at('drop', 0.9);
          s.stagger(cards, 0.5, (c, i) => {
            c.show(0.1);
            c.to([bx[i], Y], 0.8);
          });
          s.at('paren', 0.3);
          s.group(boxes).hide(0.7);
          const pr = bx.flatMap((x) => [s.tex('(', [x - 80, Y], { size: 104, c: 'gold' }), s.tex(')', [x + 80, Y], { size: 104, c: 'gold' })]);
          s.group(pr).show(0.7);
          s.group(pr).pulse(0.9, { by: 1.4, delay: 0.8 });
          const mul = s.tex('\\times', [728, Y], { size: 64 });
          mul.show(0.4, { delay: 0.3 });
          s.at('calc');
          const e1 = s.tex('9', [430, 360], { size: 92, c: 'green' });
          const e2 = s.tex('+\\,6', [790, 360], { size: 92, c: 'green' });
          s.link([430, Y + 75], [430, 315], { c: 'green', w: 5 }).draw(0.4);
          e1.pop(0.5, { delay: 0.3 });
          s.at('calc', 2.2);
          s.link([790, Y + 75], [790, 315], { c: 'green', w: 5 }).draw(0.4);
          e2.pop(0.5, { delay: 0.3 });
          s.at('calc', 3.7);
          s.tex('=15', [995, 360], { size: 92, c: 'green' }).pop();
          s.at('wrong', 0.3);
          const bad = s.tex('-3^2=-9', [600, 545], { size: 88, c: 'red' });
          bad.show();
          const cross = [s.line([860, 510], [930, 580], { c: 'red', w: 10 }), s.line([930, 510], [860, 580], { c: 'red', w: 10 })];
          s.at('wrong', 3);
          s.group(cross).draw(0.3, { gap: 0.25 });
        },
        ask: { q: '已知 $x^2+3x=5$，但不知道 $x$ 是几。能算出 $2x^2+6x-3$ 吗？', options: ['不能，得先求出 $x$', '能'], answer: 1, why: '盒子里装的不一定是一个数，也可以是一整个式子。看看 $2x^2+6x$ 和 $x^2+3x$ 有什么关系。' },
      },
      {
        title: '整袋整袋地算',
        say: '大糖每颗{$x^2$|x 的平方}元，小糖每颗 x 元。[bag]一颗大的，三颗小的，装成一袋，[five]一袋 5 元。单颗多少钱？不知道，也不用知道。[two]现在有两颗大的，六颗小的，[sort]正好装成两袋，[ten]10 元，[minus]再减 3，得 7。[whole]把一个式子当成整体来看，这一招，就叫整体代入。',
        draw(s) {
          const candy = (n, big, layout) => {
            const w = s.swarm(n, { r: big ? 46 : 27, c: big ? 'pink' : 'blue', layout });
            const t = s.swarm(n, { r: big ? 27 : 21, shape: 'text', c: 'bg', text: () => (big ? 'x²' : 'x'), layout });
            return [w, t];
          };
          const all = (g, m, ...a) => g.forEach((x) => x[m](...a));
          const inBag = (cx) => ({ big: () => [cx, 205], small: (j) => [cx + (j - 1) * 62, 295] });
          const bag = (cx, c) => s.path([[cx - 80, 105], [cx - 62, 128], [cx - 118, 178], [cx - 112, 340], [cx + 112, 340], [cx + 118, 178], [cx + 62, 128], [cx + 80, 105]], { c, w: 6, fill: 0.08, closed: true });
          const b0 = inBag(640);
          const B0 = candy(1, true, () => [640, 190]);
          const S0 = candy(3, false, (j) => [530 + j * 110, 330]);
          s.at(0);
          all(B0, 'show', 0.4);
          s.at(1.5);
          all(S0, 'show', 0.4);
          s.at('bag', 0.4);
          all(B0, 'arrange', b0.big, 0.7);
          all(S0, 'arrange', b0.small, 0.7);
          const sack = bag(640, 'gold');
          sack.draw(1.1, { delay: 0.3 });
          s.at('five', -0.2);
          const know = s.tex('x^2+3x=\\gold{5}', [640, 415], { size: 56 });
          know.show();
          s.at('two', -0.4).group(B0, S0, sack, know).move([-430, 0], 0.8);
          s.at('two', 0.4);
          const cs = [720, 1040].map(inBag);
          const loose = [[640, 150], [1090, 270]];
          const B = candy(2, true, (i) => loose[i]);
          const S = candy(6, false, (i) => [[760, 250], [870, 140], [960, 210], [830, 320], [1000, 120], [700, 310]][i]);
          all(B, 'pour', 0.4);
          s.at('two', 0.9);
          all(S, 'pour', 1);
          const f = s.tex('2x^2+6x', [880, 415], { size: 56 });
          f.show();
          s.at('sort');
          all(B, 'arrange', (i) => cs[i].big(), 0.9);
          all(S, 'arrange', (i) => cs[i % 2].small(Math.floor(i / 2)), 0.9, { gap: 0.06 });
          s.group(bag(720, 'gold'), bag(1040, 'gold')).draw(0.9, { delay: 0.8, gap: 0.2 });
          f.set('$2x^2+6x=2(\\gold{x^2+3x})$', 0.4, {}).pulse(0.7, { by: 1.08, delay: 0.5 });
          s.at('ten', -0.1);
          const price = [720, 1040].map((x) => s.tex('5', [x, 68], { size: 64, c: 'gold' }));
          s.group(price).pop(0.4, { gap: 0.2 });
          s.at('ten', 0.3);
          const g = s.tex('2\\times\\gold{5}', [640, 550], { size: 84 });
          g.show();
          s.at('minus');
          g.hide(0.2);
          s.tex('2\\times\\gold{5}-3=7', [640, 550], { size: 84 }).show(0.3);
          s.at('whole', 0.4);
          s.group(price).pulse(0.9, { by: 1.4 });
        },
      },
    ],
  };
};
