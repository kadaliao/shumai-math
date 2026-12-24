// 一元一次方程及其解法
// 核心画面：两条一样长的彩带并排放，一刀下去两边剪掉同一截，剩下的还是一样长，剪到只剩 x
export default ({ range, lerp, clamp }) => {
  const HH = 88; // 彩带的高
  /** 一截彩带：红的是 x，绿的是米数 */
  const piece = (s, x, y, w, text, c, o = {}) => {
    const r = s.rect(x, y, w, HH, { c, fill: 0.42, w: 3, glow: 0, ...o });
    const l = s.label(text, () => [val(x) + val(w) / 2, val(y) + HH / 2], { size: 42 });
    return Object.assign(s.group(r, l), { r, l });
  };
  const val = (v) => (typeof v === 'function' ? v() : v);
  /** 一刀：剪刀沿着虚线从上走到下 */
  const cut = (s, x, y0, y1) => {
    const l = s.line([x, y0], [x, y1], { c: 'ink', w: 3.5, dash: true });
    const k = s.icon('✂️', [x, y0], { size: 58 });
    k.turn(-Math.PI / 2, 0);
    return {
      go(d) {
        l.draw(d);
        k.show(0.1);
        k.move([0, y1 - y0], d);
        k.hide(0.3, { delay: d });
        l.hide(0.4, { delay: d + 0.3 });
      },
    };
  };

  return {
    scenes: [
      {
        title: '两条彩带',
        say: '两条彩带，并排一放，[same]正好一样长。[top]上面这条，是三段红的，再接 2 米绿的；[bot]下面这条，是一段红的，再接 8 米绿的。[red]每段红的都一样长，可是到底多长，没有写。[q]手边没有尺子，你能算出来吗？',
        draw(s) {
          const U = 80;
          const X = 200;
          const [A, B] = [140, 330];
          s.at(0.1);
          const top = [0, 3, 6].map((k) => piece(s, X + k * U, A, 3 * U, '$x$', 'pink'));
          const t2 = piece(s, X + 9 * U, A, 2 * U, '2 米', 'green');
          const b1 = piece(s, X, B, 3 * U, '$x$', 'pink');
          const b2 = piece(s, X + 3 * U, B, 8 * U, '8 米', 'green');
          const rects = [...top.map((p) => p.r), t2.r, b1.r, b2.r];
          s.group(rects.slice(0, 4)).draw(0.7);
          s.group(rects.slice(4)).draw(0.7, { delay: 0.35 });
          s.at('same');
          const ends = [X, X + 11 * U].map((x) => s.line([x, 90], [x, 470], { c: 'gold', w: 4, dash: true }));
          s.group(ends).draw(0.6);
          s.at('top');
          s.stagger(top, 0.4, (p) => p.r.pulse(0.6, { by: 2 }));
          s.at('top', 1.6);
          t2.l.show();
          t2.r.pulse(0.6, { by: 2 });
          s.at('bot');
          b1.r.pulse(0.6, { by: 2 });
          s.at('bot', 1.4);
          b2.l.show();
          b2.r.pulse(0.6, { by: 2 });
          s.at('red');
          const xs = [...top.map((p) => p.l), b1.l];
          const asks = [[1.5, A], [4.5, A], [7.5, A], [1.5, B]].map(([k, y]) => s.label('?', [X + k * U, y + HH / 2], { size: 54, weight: 700 }));
          s.group(asks).pop(0.4, { gap: 0.15 });
          s.at('q');
          s.group(asks).hide(0.3);
          s.group(xs).show(0.4);
          s.label('$x$ 是几米？', [640, 555], { size: 58, c: 'pink' }).pop();
          s.group(xs).pulse(0.8, { gap: 0.2, delay: 0.7 });
        },
        ask: { q: '两条带子一样长。剪一刀，想让剩下的还一样长，该怎么剪？', options: ['从长得多的那种颜色上剪', '两条都剪掉同样长的一截', '随便剪，反正本来就一样长'], answer: 1, why: '一样长的两条，去掉一样长的两截，剩下的才还是一样长。这就是等式的性质。' },
      },
      {
        title: '一刀剪两条',
        say: '先用式子记下来：[eq]{$3x+2=x+8$|三 x 加 2，等于 x 加 8}。[c1]一刀下去，两条都剪掉一段红的。[r1]去掉的一样多，剩下的还是一样长。[c2]再来一刀，两条都剪掉 2 米绿的，[r2]还是一样长。[left]看，上面只剩两段红的，下面是 6 米。[half]从中间分开，[ans]一段红的，就是 3 米！',
        draw(s) {
          const U = 80;
          const X = 200;
          const [A, B] = [120, 280];
          const top = [0, 3, 6].map((k) => piece(s, X + k * U, A, 3 * U, '$x$', 'pink'));
          const t2 = piece(s, X + 9 * U, A, 2 * U, '2', 'green');
          const b1 = piece(s, X, B, 3 * U, '$x$', 'pink');
          const b8 = piece(s, X + 3 * U, B, 8 * U, '8', 'green');
          const b6 = piece(s, X + 3 * U, B, 6 * U, '6', 'green');
          const b2 = piece(s, X + 9 * U, B, 2 * U, '2', 'green');
          s.at(0).group(top, t2, b1, b8).show(0.4);
          const at = [640, 520];
          const e1 = s.tex('\\p{a}{\\pink{3x}}\\p{b}{+\\green{2}}=\\p{c}{\\pink{x}}+\\p{d}{\\green{8}}', at, { size: 76 });
          const e2 = s.tex('\\p{a}{\\pink{2x}}\\p{b}{+\\green{2}}=\\p{d}{\\green{8}}', at, { size: 76 });
          const e3 = s.tex('\\p{a}{\\pink{2x}}=\\p{d}{\\green{6}}', at, { size: 76 });
          const e4 = s.tex('\\p{a}{\\pink{x}}=\\p{d}{\\green{3}}', at, { size: 96 });
          s.at('eq');
          e1.write(1.2);
          s.at('c1');
          cut(s, X + 3 * U, 70, 410).go(1);
          s.at('c1', 1.2);
          s.group(top[0], b1).move([-90, 0], 0.7);
          s.group(top[0], b1).hide(0.7, { delay: 0.5 });
          s.at('r1');
          e1.become(e2, 0.9);
          s.at('c2');
          cut(s, X + 9 * U, 70, 410).go(1);
          s.at('c2', 1.1);
          b8.hide(0.15);
          s.group(b6, b2).show(0.15);
          s.at('c2', 1.3);
          s.group(t2, b2).move([90, 0], 0.7);
          s.group(t2, b2).hide(0.7, { delay: 0.5 });
          s.at('r2');
          e2.become(e3, 0.9);
          s.at('left');
          s.group(top[1].r, top[2].r).pulse(0.7, { by: 2 });
          b6.r.pulse(0.7, { by: 2, delay: 0.7 });
          s.at('half');
          cut(s, X + 6 * U, 70, 410).go(0.8);
          s.wait(0.9);
          const h = [3, 6].map((k) => piece(s, X + k * U, B, 3 * U, '3', 'green'));
          b6.hide(0.2);
          s.group(h).show(0.2);
          s.at('ans');
          e3.become(e4, 0.8);
          s.group(top[2], h[1]).dim(0.2);
          s.group(top[1].r, h[0].r).pulse(0.9, { by: 2.4, delay: 0.4 });
        },
      },
      {
        title: '搬过去要变号',
        say: '再看式子里发生了什么。[x]右边的 x 剪掉了，[mx]左边也得减去一个 x；[two]左边的 2 剪掉了，[m2]右边也得减去 2。[name]看上去，就像把它搬过等号，还换了个号。这叫移项。[bad]要是忘了变号呢？那是把剪下来的 x，又接到了上面，[long]一条变短，一条变长，早就不相等了。',
        draw(s) {
          const U = 62;
          const X = 206;
          const [A, B] = [290, 430];
          const top = [0, 3, 6].map((k) => piece(s, X + k * U, A, 3 * U, '$x$', 'pink'));
          const t2 = piece(s, X + 9 * U, A, 2 * U, '2', 'green');
          const b1 = piece(s, X, B, 3 * U, '$x$', 'pink');
          const b8 = piece(s, X + 3 * U, B, 8 * U, '8', 'green');
          s.at(0).group(top, t2, b1, b8).show(0.4);
          const at = [640, 140];
          const e1 = s.tex('\\pink{3x}\\p{t}{+\\green{2}}=\\p{x}{\\pink{x}}+\\green{8}', at, { size: 84 });
          const e2 = s.tex('\\pink{3x}\\p{x}{-\\pink{x}}\\p{t}{+\\green{2}}=\\green{8}', at, { size: 84 });
          const e3 = s.tex('\\pink{3x}\\p{x}{-\\pink{x}}=\\green{8}\\p{t}{-\\green{2}}', at, { size: 84 });
          e1.show(0.5);
          const hole = (k, w, y) => s.rect(X + k * U, y, w * U, HH, { c: 'dim', w: 2.5, dash: true });
          const holes = [hole(0, 3, A), hole(0, 3, B), hole(9, 2, A), hole(9, 2, B)];
          const b6 = piece(s, X + 3 * U, B, 6 * U, '6', 'green');
          s.at('x');
          b1.hide(0.5);
          holes[1].show(0.4);
          s.at('mx');
          top[0].hide(0.5);
          holes[0].show(0.4);
          e1.become(e2, 1);
          s.at('two');
          t2.hide(0.5);
          holes[2].show(0.4);
          s.at('m2');
          b8.hide(0.4);
          b6.show(0.2);
          holes[3].show(0.4);
          e2.become(e3, 1);
          s.at('name');
          e3.part('x').pulse(0.8, { by: 1.35 });
          e3.part('t').pulse(0.8, { by: 1.35, delay: 0.8 });
          s.at('bad');
          e3.hide(0.3);
          s.group(holes, b6).hide(0.3);
          s.group(top[0], t2, b8).show(0.3);
          b1.show(0.3);
          const w = s.tex('\\pink{3x}\\red{+x}=\\green{8}-\\green{2}', at, { size: 84 });
          w.show(0.5);
          s.at('bad', 1.6);
          b1.move([11 * U, A - B], 1.5);
          s.at('long');
          b8.move([-3 * U, 0], 0.7);
          s.wait(0.5);
          const ends = [[X + 14 * U, A], [X + 8 * U, B]].map(([x, y]) => s.line([x, y - 26], [x, y + HH + 26], { c: 'red', w: 6 }));
          s.group(ends).draw(0.4, { gap: 0.4 });
          s.line([260, 194], [1020, 86], { c: 'red', w: 8 }).draw(0.6, { delay: 0.7 });
        },
      },
      {
        title: '缺一截就补上',
        say: '式子里有减号，也不用怕。[gap]两段红的，被剪走了 3 米，[bot]正好等于一段红的加 4 米。[fill]那就给两条都补上 3 米：[top]上面补齐了，[seven]下面变成 7 米。[c]再各剪掉一段红的，[x]x 就是 7。[so]减 3 搬过去，变成加 3，还是同一个道理。',
        draw(s) {
          const U = 62;
          const X = 206;
          const [A, B] = [130, 290];
          const top = [0, 7].map((k) => piece(s, X + k * U, A, 7 * U, '$x$', 'pink'));
          const lost = s.rect(X + 11 * U, A, 3 * U, HH, { c: 'dim', fc: 'bg', fill: 0.9, w: 3, dash: true });
          const m3 = s.label('$-3$', [X + 12.5 * U, A + HH / 2], { size: 44, c: 'dim' });
          const b1 = piece(s, X, B, 7 * U, '$x$', 'pink');
          const b4 = piece(s, X + 7 * U, B, 4 * U, '4', 'green');
          s.at(0).group(top).show(0.4);
          s.at('gap', 0.6);
          s.group(lost, m3).show(0.4);
          top[1].l.to([X + 9 * U, A + HH / 2], 0.4);
          s.at('bot');
          s.group(b1, b4).show(0.5, { gap: 0.2 });
          const at = [640, 520];
          const e1 = s.tex('\\pink{2x}\\p{t}{-\\green{3}}=\\p{x}{\\pink{x}}+\\green{4}', at, { size: 76 });
          const e2 = s.tex('\\pink{2x}=\\p{x}{\\pink{x}}+\\green{4}\\p{t}{+\\green{3}}', at, { size: 76 });
          const e3 = s.tex('\\pink{x}=\\green{7}', at, { size: 92 });
          s.at('bot', 0.8);
          e1.show(0.5);
          s.at('fill');
          const adds = [[A, 560], [B, 560]].map(([y]) => piece(s, X + 11 * U, y, 3 * U, '3', 'gold'));
          adds.forEach((p) => {
            p.move([210, 0], 0);
            p.show(0.3);
            p.move([0, 0], 1);
          });
          m3.hide(0.3, { delay: 0.3 });
          e1.become(e2, 1.1, { delay: 0.5 });
          s.at('top');
          adds[0].hide(0.4);
          lost.hide(0.3);
          top[1].l.to([X + 10.5 * U, A + HH / 2], 0.4);
          top[1].r.pulse(0.7, { by: 2 });
          s.at('seven');
          const b7 = piece(s, X + 7 * U, B, 7 * U, '7', 'green');
          s.group(b4, adds[1]).hide(0.3);
          b7.show(0.3);
          s.at('c');
          cut(s, X + 7 * U, 80, 420).go(0.8);
          s.wait(0.9);
          s.group(top[0], b1).move([-90, 0], 0.6);
          s.group(top[0], b1).hide(0.6, { delay: 0.3 });
          s.at('x', -0.1);
          e2.become(e3, 0.7);
          s.at('so');
          const law = s.tex('\\pink{2x}\\p{t}{-\\green{3}}=\\cdots\\ \\Rightarrow\\ \\pink{2x}=\\cdots\\p{q}{+\\green{3}}', at, { size: 68 });
          e3.hide(0.3);
          law.show(0.4);
          law.part('t').pulse(0.8, { by: 1.3, delay: 0.5 });
          law.part('q').pulse(0.8, { by: 1.3, delay: 1.3 });
        },
      },
      {
        title: '去分母，一段不漏',
        say: '要是有分数呢？[eq]二分之 x 加 1，等于三分之 x 加 2。[k]把两条带子都拉长到 6 倍，还是一样长：[a]分母没了，变成 {$3x+6=2x+12$|三 x 加 6，等于二 x 加 12}。[miss]可要是忘了拉那个 1，[short]上面就短了一截。[all]所以去分母的时候，每一段都要乘，一段也不能漏。',
        draw(s) {
          const U = 43;
          const X = 124;
          const [A, B] = [120, 280];
          const k = s.num(1, { min: 1, max: 6, step: 1, label: '两条都拉长到', fmt: (v) => `${Math.round(v)} 倍` });
          const slip = s.num(0); // 1 时那个 1 忘了乘
          const x = 6;
          const K = () => k.v;
          const n = () => Math.round(k.v);
          const fx = (q) => () => {
            const [a, b] = [n(), q];
            const g = a % b === 0 ? b : b % a === 0 ? a : b === 2 && a % 2 === 0 ? 2 : 1;
            const [p, d] = [a / g, b / g];
            return d === 1 ? `$${p === 1 ? '' : p}x$` : `$\\frac{${p === 1 ? '' : p}x}{${d}}$`;
          };
          const one = () => lerp(k.v, 1, slip.v);
          const a1 = piece(s, X, A, () => (x / 2) * K() * U, fx(2), 'pink');
          const a2 = piece(s, () => X + (x / 2) * K() * U, A, () => one() * U, () => String(Math.round(one())), 'green');
          const b1 = piece(s, X, B, () => (x / 3) * K() * U, fx(3), 'pink');
          const b2 = piece(s, () => X + (x / 3) * K() * U, B, () => 2 * K() * U, () => String(2 * n()), 'green');
          s.at(0.1).group(a1, a2, b1, b2).show(0.5);
          const f = s.tex(() => `${fx(2)().slice(1, -1)}+${Math.round(one())}${slip.v > 0.5 ? '\\ne ' : '='}${fx(3)().slice(1, -1)}+${2 * n()}`, [640, 510], { size: 72 });
          s.at('eq');
          f.show(0.5);
          s.at('k');
          k.to(6, 2.4);
          s.at('a', 0.6);
          s.group(a1.r, a2.r, b1.r, b2.r).pulse(0.6, { by: 1.8, gap: 0.3 });
          s.at('miss');
          slip.to(1, 0.9);
          s.at('short');
          const lack = s.rect(() => X + (3 * K() + one()) * U, A, () => (4 * K() - 3 * K() - one()) * U, HH, { c: 'red', w: 4, dash: true });
          lack.show(0.4);
          lack.pulse(0.8, { by: 1.6, delay: 0.3 });
          s.at('all');
          lack.hide(0.3);
          slip.to(0, 0.9);
          s.group(a1.r, a2.r, b1.r, b2.r).pulse(0.7, { by: 2, gap: 0.35, delay: 1 });
        },
      },
      {
        title: '两头对齐才算数',
        say: '回到开头那两条彩带。x 真的是 3 米吗？放回去量一量。[lo]太短，上面的不够长；[hi]太长，上面的又冒出头；[ok]只有 3 米，两头才对齐，都是 11 米。[name]能让两边相等的这个数，叫做方程的解。[all]不管方程多长，都是一刀一刀，两边剪同一截，剪到只剩一个 x。',
        draw(s) {
          const U = 58;
          const X = 150;
          const [A, B] = [140, 300];
          const x = s.num(3, { min: 1, max: 5, step: 0.1, label: '一段红的 $x$', fmt: (v) => `${(+v).toFixed(1).replace('.0', '')} 米` });
          const w = () => x.v * U;
          const top = [0, 1, 2].map((k) => piece(s, () => X + k * w(), A, w, '$x$', 'pink'));
          const t2 = piece(s, () => X + 3 * w(), A, 2 * U, '2', 'green');
          const b1 = piece(s, X, B, w, '$x$', 'pink');
          const b2 = [[0, 3], [3, 3], [6, 2]].map(([k, n]) => s.rect(() => X + w() + k * U, B, n * U, HH, { c: 'green', fill: 0.42, w: 0 }));
          const frame = s.rect(() => X + w(), B, 8 * U, HH, { c: 'green', w: 3, glow: 0 });
          const eight = s.label('8', () => [X + w() + 4 * U, B + HH / 2], { size: 42 });
          s.at(0).group(top, t2, b1, b2, frame, eight).show(0.4);
          const num = (v) => String(+v.toFixed(1));
          const same = () => Math.abs(x.v - 3) < 0.04;
          const endA = () => X + 3 * w() + 2 * U;
          const endB = () => X + w() + 8 * U;
          const gap = s.custom((ctx, { c }) => {
            ctx.strokeStyle = c(same() ? 'gold' : 'red', 1);
            ctx.lineWidth = 5;
            ctx.setLineDash([12, 10]);
            for (const [e, y0, y1] of [[endA(), A - 34, B + HH + 34], [endB(), A - 34, B + HH + 34]]) {
              ctx.beginPath();
              ctx.moveTo(e, y0);
              ctx.lineTo(e, y1);
              ctx.stroke();
            }
          });
          gap.show(0.4);
          s.label(() => `$\\pink{3x}+\\green{2}=${num(3 * x.v + 2)}$`, [360, 500], { size: 58 }).show(0.4);
          s.label(() => `$\\pink{x}+\\green{8}=${num(x.v + 8)}$`, [900, 500], { size: 58 }).show(0.4);
          s.label(() => (same() ? '$=$' : x.v < 3 ? '$<$' : '$>$'), [634, 500], { size: 74, c: 'gold' }).show(0.4);
          s.at('lo', -0.4);
          x.to(1.5, 1.2);
          s.at('hi', -0.2);
          x.to(4.5, 1.4);
          s.at('ok');
          x.to(3, 1);
          // 收尾：三刀，剪到只剩一个 x
          s.at('all', 0.6);
          s.group(frame, eight).hide(0.3);
          [[3, [top[0], b1]], [9, [t2, b2[2]]], [6, [top[2], b2[1]]]].forEach(([k, gone]) => {
            cut(s, X + k * U, 96, 440).go(0.8);
            s.wait(0.8).group(gone).dim(0.38);
            s.wait(0.55);
          });
          s.label('3', () => [X + w() + 1.5 * U, B + HH / 2], { size: 42 }).show(0.3);
          top[1].r.pulse(0.8, { by: 2.4, delay: 0.2 });
          s.at('name');
          s.label(() => (same() ? '$\\pink{x}=3$ 是方程的解' : '两头没对齐，不是解'), [640, 590], { size: 42, c: 'gold' }).show(0.4);
        },
      },
    ],
  };
};
