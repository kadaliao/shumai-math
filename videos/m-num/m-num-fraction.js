// 分式
// 核心画面：车越开越慢，时间冲出屏幕，速度为 0 的地方一个点也没有；约分以后的直线，在分母为 0 的位置缺了一个洞
export default ({ range, lerp }) => ({
  scenes: [
    {
      title: '永远到不了',
      say: '100 千米的路。[v50]时速 50，2 小时开到。[v10]时速 10，要 10 小时。[v1]时速 1，慢得像蜗牛，要 100 小时。[f]速度是 v，时间就是 100 除以 v。[v0]那么，v 等于 0 呢？',
      draw(s) {
        const X0 = 330;
        const X1 = 960;
        const Y = [130, 240, 350, 460];
        const V = [50, 10, 1, 0];
        const road = Y.map((y) => s.line([X0, y + 32], [X1, y + 32], { c: 'faint', w: 5 }));
        const flag = Y.map((y) => s.label('🏁', [X1 + 32, y + 4], { size: 46 }));
        s.at(0);
        s.group(road[0]).draw(0.7);
        flag[0].show(0.4, { delay: 0.4 });
        s.brace([X0, 92], [X1, 92], { side: 1, c: 'dim', label: '100 千米', lab: { size: 38 } }).draw(0.6, { delay: 0.3 });
        const car = V.map((v, i) => {
          const p = s.num(0);
          const c = s.custom((ctx, { a }) => {
            ctx.save();
            ctx.globalAlpha = a;
            ctx.translate(X0 + 34 + (X1 - X0 - 60) * p.v, Y[i]);
            ctx.scale(-1, 1);
            ctx.font = '58px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🚗', 0, 0);
            ctx.restore();
          });
          return { p, c };
        });
        // 四辆车按真实的快慢比例开
        const run = (i, mark, off, hours, d) => {
          s.at(mark, off);
          if (i) {
            road[i].draw(0.4);
            flag[i].show(0.3);
          }
          car[i].c.show(0.3);
          s.label(`时速 ${V[i]}`, [180, Y[i]], { size: 46, c: i === 3 ? 'pink' : 'blue' }).show();
          if (d) car[i].p.to(Math.min(1, 9 / d), Math.min(d, 9), { ease: 'lin', delay: 0.4 });
          return s.label(hours, [1140, Y[i]], { size: 50, c: i === 3 ? 'pink' : 'gold' });
        };
        run(0, 'v50', -0.3, '2 小时', 1.3).show(0.4, { delay: 1.6 });
        run(1, 'v10', -0.3, '10 小时', 6.5).show(0.4, { delay: 1.6 });
        run(2, 'v1', -0.3, '100 小时', 65).show(0.4, { delay: 3 });
        s.at('f', 0.8);
        s.tex('\\text{时间}=\\frac{100}{v}', [640, 575], { size: 64 }).show();
        const h = run(3, 'v0', 0, '?', 0);
        h.pop(0.5, { delay: 0.6 });
      },
      ask: { q: '$v=0$ 的时候，$\\dfrac{100}{v}$ 是多少？', options: ['0', '100', '没有意义，算不出来'], answer: 2, why: '车一动不动，永远到不了，没有哪个小时数能填进去。画成图，更吓人。' },
    },
    {
      title: '冲出屏幕',
      say: '横着是速度，竖着是时间。[curve]速度从 50 慢慢降下来，[mid]时间越拖越长。[near]越靠近 0，它蹿得越高，[out]直接冲出了屏幕。[hole]而 0 的正上方，一个点也没有。[def]分母里有字母的式子，叫分式。[rule]分母不能是 0，是它的铁规矩。',
      draw(s) {
        const v = s.num(50, { min: 1, max: 50, step: 1, label: '$v$', fmt: (q) => `${Math.round(q)}` });
        const O = [150, 540];
        const px = (a, t) => [O[0] + a * 15.4, O[1] - t * 8];
        const ax = [s.arrow([O[0] - 20, O[1]], [975, O[1]], { c: 'dim', w: 4 }), s.arrow([O[0], O[1] + 20], [O[0], 40], { c: 'dim', w: 4 })];
        s.at(0);
        s.group(ax).draw(0.7);
        s.group(
          [10, 20, 30, 40, 50].map((q) => s.label(String(q), [px(q, 0)[0], O[1] + 32], { size: 34, c: 'dim' })),
          [20, 40].map((q) => s.label(String(q), [O[0] - 40, px(0, q)[1]], { size: 34, c: 'dim' })),
          s.label('速度 v', [1055, O[1]], { size: 40, c: 'dim' }),
          s.label('时间', [O[0] - 72, 60], { size: 40, c: 'dim' }),
        ).show(0.4, { gap: 0.04 });
        const seen = s.num(50);
        const trail = s.path(() => range(161).map((i) => {
          const q = 50 * (seen.v / 50) ** (i / 160);
          return px(q, 100 / q);
        }), { c: 'blue', w: 7 });
        const drop = s.line(() => px(v.v, 0), () => px(v.v, 100 / v.v), { c: 'gold', w: 5 });
        const p = s.dot(() => px(v.v, 100 / v.v), { c: 'gold', r: 13 });
        const read = s.tex(() => `\\frac{100}{\\blue{${Math.round(v.v)}}}\\approx\\gold{${+(100 / Math.round(v.v)).toFixed(1)}}`.replace('\\approx', Number.isInteger((1000 / Math.round(v.v))) ? '=' : '\\approx'), [820, 160], { size: 92 });
        s.at('curve', -0.4);
        s.group(drop, p, read, trail).show(0.3);
        const go = (to, d, o) => {
          v.to(to, d, o);
          seen.to(to, d, o);
        };
        s.at('curve', 0.2);
        go(20, 1.6);
        s.at('mid', 0.1);
        go(5, 1.8);
        s.at('near', 0.1);
        go(2, 1.8);
        s.at('out', 0);
        go(1, 1.2);
        s.at('hole', 0.2);
        const z = s.line(px(0, 0), [O[0], 20], { c: 'red', w: 8, dash: true });
        z.draw(0.8);
        const zero = s.circle([O[0], O[1]], 15, { c: 'red', w: 6 });
        zero.draw(0.4);
        s.at('hole', 1.6);
        v.to(4, 1);
        s.at('def', 0.4);
        read.pulse(0.9, { by: 1.12 });
        s.at('rule', 0.2);
        s.label('分母 $\\ne0$', [820, 330], { size: 64, c: 'red' }).pop();
      },
    },
    {
      title: '约掉以后，缺一个点',
      say: '再看一个分式。[fac]分子能拆开，[cut]上下都有 x 加 2，约掉，剩下 x 减 2。[line]x 减 2 是一条直线，处处都有值。[go]可原来的分式呢？顺着描过去，[hole]走到负 2，分母成了 0，这一点是空的。[rule]约分没有错，但是 x 不等于负 2，这句话得跟着写上。',
      draw(s) {
        const x = s.num(-5, { min: -5, max: 5, step: 0.5, label: '$x$', fmt: (v) => String(+v.toFixed(1)).replace('-', '−') });
        const pl = s.plane({ x: [-5.4, 5.6], y: [-7.4, 3.6], box: [70, 60, 520, 520], xstep: 2, ystep: 2 });
        s.at(0);
        const f1 = s.tex('\\frac{x^2-4}{x+2}', [765, 160], { size: 68 });
        f1.show();
        pl.show(0.6);
        s.at('fac');
        const f2 = s.tex('=\\frac{\\p{a}{(x+2)}(x-2)}{\\p{b}{x+2}}', [1025, 160], { size: 62 });
        f2.write(1);
        s.at('cut', 1);
        f2.part('a').color('red', 0.3);
        f2.part('b').color('red', 0.3);
        f2.part('a').dim(0.3, 0.4, { delay: 0.5 });
        f2.part('b').dim(0.3, 0.4, { delay: 0.5 });
        const f3 = s.tex('=\\ x-2', [850, 300], { size: 74, c: 'green' });
        f3.show(0.4, { delay: 1.4 });
        s.at('line');
        const ln = pl.line([-5.2, -7.2], [5.2, 3.2], { c: 'green', w: 5, op: 0.55 });
        ln.draw(1.2);
        s.at('go');
        const bad = () => Math.abs(x.v + 2) < 0.12;
        const trail = pl.path(() => [[-5, -7], [Math.max(-4.999, Math.min(x.v, -2.14)), Math.max(-6.999, Math.min(x.v, -2.14) - 2)]], { c: 'gold', w: 9 });
        const trail2 = pl.path(() => {
          const e = Math.max(x.v, -1.86);
          return [[-1.86, -3.86], [e + 0.001, e - 2 + 0.001]];
        }, { c: 'gold', w: 9 });
        const pt = pl.dot(() => [x.v, x.v - 2], { c: 'gold', r: 13 });
        const r2 = (v) => +v.toFixed(1);
        const val = s.tex(() => (bad() ? 'x=-2:\\quad\\red{\\frac{0}{0}\\ ?}' : `x=${r2(x.v)}:\\quad\\gold{${r2(x.v - 2)}}`), [930, 430], { size: 62 });
        s.group(trail, pt).show(0.2);
        val.show();
        x.to(-2, 2.2);
        s.at('hole', 0.6);
        pt.hide(0.3);
        const cover = pl.dot([-2, -4], { r: 13, c: 'red', hollow: true });
        cover.pop(0.5);
        cover.signal(1.2);
        s.at('hole', 2.8);
        trail2.show(0.1);
        const pt2 = pl.dot(() => (bad() ? [0, 99] : [x.v, x.v - 2]), { c: 'gold', r: 13 });
        x.to(1, 1.4);
        s.wait(0.25);
        pt2.show(0.2);
        s.at('rule', 1.4);
        s.tex('(x\\ne-2)', [1130, 300], { size: 52, c: 'red' }).pop();
      },
      ask: { q: '$x$ 取几时，$\\dfrac{x^2-4}{x+2}$ 的值是 0？', options: ['2 和 −2', '只有 2', '只有 −2'], answer: 1, why: '让分子等于 0 的有 2 和 −2 两个。可是 −2 那里是个洞，根本没有值。' },
    },
    {
      title: '切成一样大的格子',
      say: '加减和分数一回事。[third]三分之一，加五分之一：[grid]都切成 3 乘 5 的格子。[a]三分之一占 5 格，[b]五分之一占 3 格，[sum]格子一样大了，才能合起来数：[r]8 格，十五分之八。[let]换成字母，切成 a 乘 b 格，[la]一个占 b 格，[lb]一个占 a 格，[eq]一共 a 加 b 格，分母是 a 乘 b。',
      draw(s) {
        const u = 58;
        const G = [130, 500, 880];
        const Y = 90;
        const grid = (x) => s.group(
          s.rect(x, Y, 3 * u, 5 * u, { c: 'dim', w: 4 }),
        );
        const inner = (x) => s.group(range(1, 5).map((i) => s.line([x, Y + i * u], [x + 3 * u, Y + i * u], { c: 'dim', w: 2 })), range(1, 3).map((i) => s.line([x + i * u, Y], [x + i * u, Y + 5 * u], { c: 'dim', w: 2 })));
        const k = s.num(0);
        const A = range(5).map((j) => [[G[0], Y + j * u], [G[2], Y + j * u], 'blue']);
        // 第三块里：先放一整列，再把 3 格接在第二列
        const B = range(3).map((i) => [[G[1] + i * u, Y], [G[2] + u, Y + i * u], 'gold']);
        const cell = ([p, q, c]) => s.rect(() => lerp(p[0], q[0], k.v), () => lerp(p[1], q[1], k.v), u, u, { c, fill: 0.55, w: 3 });
        const big = [s.rect(G[0], Y, u, 5 * u, { c: 'blue', fill: 0.55, w: 3 }), s.rect(G[1], Y, 3 * u, u, { c: 'gold', fill: 0.55, w: 3 })];
        const F = [s.tex('\\blue{\\frac13}', [G[0] + 22, 445], { size: 66 }), s.tex('+', [415, 445], { size: 66 }), s.tex('\\gold{\\frac15}', [G[1] + 22, 445], { size: 66 })];
        s.at(0.2);
        const outline = [grid(G[0]), grid(G[1])];
        s.group(outline).show(0.4);
        s.at('third', -0.1);
        big[0].show(0.4);
        F[0].show();
        s.at('third', 1.3);
        F[1].show();
        big[1].show(0.4);
        F[2].show();
        s.at('grid', 0.3);
        const ins = [inner(G[0]), inner(G[1])];
        s.group(ins).show(0.4, { gap: 0.05 });
        const cells = [...A, ...B].map(cell);
        s.at('a');
        s.group(cells).show(0.2);
        s.group(big).hide(0.2);
        s.group(cells.slice(0, 5)).pulse(0.5, { by: 1.8, gap: 0.14 });
        const F2 = [s.tex('=\\frac{\\blue{5}}{15}', [G[0] + 132, 445], { size: 66 }), s.tex('=\\frac{\\gold{3}}{15}', [G[1] + 132, 445], { size: 66 })];
        F2[0].show(0.4, { delay: 0.6 });
        s.at('b');
        s.group(cells.slice(5)).pulse(0.5, { by: 1.8, gap: 0.18 });
        F2[1].show(0.4, { delay: 0.6 });
        s.at('sum', -0.1);
        grid(G[2]).show(0.4);
        inner(G[2]).show(0.4);
        k.to(1, 1.2, { delay: 0.3 });
        s.at('r', -0.1);
        const eq = s.tex('=', [790, 445], { size: 66 });
        const res = s.tex('\\frac{8}{15}', [G[2] + 1.5 * u, 445], { size: 66 });
        s.group(eq, res).show();
        s.at('let', 0.2);
        const g = s.tex('\\blue{\\frac1a}+\\gold{\\frac1b}=\\frac{\\p{b}{\\blue{b}}}{ab}+\\frac{\\p{a}{\\gold{a}}}{ab}=\\frac{a+b}{ab}', [640, 575], { size: 60 });
        g.write(3);
        s.at('la', 0.1);
        g.part('b').pulse(0.8, { by: 1.5 });
        s.at('lb', 0.1);
        g.part('a').pulse(0.8, { by: 1.5 });
        s.at('eq', 0.2);
        g.pulse(0.9, { by: 1.06 });
      },
    },
    {
      title: '能约的，不能约的',
      say: '约分能约掉什么？拿二分之一试。[mul]上下同乘 2，是每份再切一刀，[same]涂色的长度没变。[add]上下同加 2 呢？成了四分之三，[diff]凭空长出一截！[sl]数再大一点：乘的一动不动，加的越跑越远。[rule]所以能约的只有相乘的因式，加号旁边的，一个也不能划掉。',
      draw(s) {
        const k = s.num(2, { min: 1, max: 8, step: 1, label: '上下同乘、同加的数', fmt: (v) => `${Math.round(v)}` });
        const n = () => Math.round(k.v);
        const X = 130;
        const L = 640;
        const bar = (y, num, den, name) => s.custom((ctx, { c, p }) => {
          const d = den();
          const w = (L / d) * p;
          for (let i = 0; i < d; i += 1) {
            ctx.fillStyle = c(name, i < num() ? 0.55 : 0.08);
            ctx.fillRect(X + (i * L) / d, y, w, 84);
            ctx.strokeStyle = c(name, 1);
            ctx.lineWidth = 3;
            ctx.strokeRect(X + (i * L) / d, y, w, 84);
          }
        });
        const Y = [85, 230, 385];
        const b0 = bar(Y[0], () => 1, () => 2, 'gold');
        const b1 = bar(Y[1], () => n(), () => 2 * n(), 'green');
        const b2 = bar(Y[2], () => 1 + n(), () => 2 + n(), 'pink');
        s.at(0.3);
        b0.show(0.5);
        s.tex('\\frac12', [880, Y[0] + 42], { size: 64, c: 'gold' }).show();
        s.at('mul', 0.2);
        b1.show(0.5);
        const f1 = s.tex(() => `\\frac{1\\times${n()}}{2\\times${n()}}=\\frac{${n()}}{${2 * n()}}`, [960, Y[1] + 42], { size: 60, c: 'green' });
        f1.show();
        s.at('same');
        const half = s.line([X + L / 2, Y[0] - 20], [X + L / 2, Y[2] + 110], { c: 'ink', w: 5, dash: true });
        half.draw(0.8);
        s.at('add', 0.2);
        b2.show(0.5);
        const f2 = s.tex(() => `\\frac{1+${n()}}{2+${n()}}=\\frac{${1 + n()}}{${2 + n()}}`, [960, Y[2] + 42], { size: 60, c: 'pink' });
        f2.show();
        s.at('diff', -0.1);
        const end = () => X + (L * (1 + n())) / (2 + n());
        const more = s.arrow(() => [X + L / 2 + 4, Y[2] + 112], () => [end(), Y[2] + 112], { c: 'red', w: 8 });
        more.draw(0.7);
        s.at('sl', 0.4);
        k.to(8, 2.4);
        s.wait(3);
        k.to(2, 1);
        s.at('rule', 0.4);
        s.tex('\\frac{a\\cdot m}{b\\cdot m}=\\frac ab', [330, 575], { size: 54, c: 'green' }).show();
        s.at('rule', 2.4);
        s.tex('\\frac{a+1}{b+1}\\ne\\frac ab', [780, 575], { size: 54, c: 'pink' }).show();
      },
    },
    {
      title: '挑数，要看原式',
      say: '最后是化简求值。[box]化简以后，挑个数代进去。[n3]3 可以，得 5。[n0]0 也可以，得负 1。[n2]2 呢？[out]化简前的分母成了 0，直接弹回来。[why]所以挑数要对着原来的式子看。[last]分式就是带字母的分数，只多一条规矩：底下永远不能是 0。',
      draw(s) {
        const box = s.panel(400, 110, 480, 250, { c: 'violet' });
        const f = s.tex('\\frac{x^2-4}{\\p{d}{x^2-4x+4}}', [640, 235], { size: 74 });
        s.at(0);
        box.show();
        f.show();
        s.at('box', -0.2);
        const g = s.tex('=\\frac{(x+2)(x-2)}{(x-2)^2}=\\frac{x+2}{x-2}', [640, 440], { size: 56, c: 'green' });
        g.write(1.4);
        const send = (n, mark, y, out) => {
          s.at(mark, -0.5);
          const c = s.card([170, y], n, { w: 92, h: 92, size: 58, c: out ? 'gold' : 'red' });
          c.show();
          s.at(mark, 0.1);
          c.move([out ? 340 : 200, 235 - y], 0.8);
          if (out) {
            c.hide(0.3, { delay: 0.7 });
            const r = s.tex(out, [1075, y], { size: 58, c: 'gold' });
            s.at(mark, 1.1);
            r.pop();
          }
          return c;
        };
        send('3', 'n3', 150, 'x=3:\\ 5');
        send('0', 'n0', 240, 'x=0:\\ {-1}');
        const bad = send('2', 'n2', 330, '');
        s.at('out', 0.5);
        f.part('d').color('red', 0.3);
        f.part('d').pulse(0.7, { by: 1.12 });
        box.color('red', 0.2);
        s.at('out', 1.5);
        bad.move([0, 60], 0.7, { ease: 'out' });
        box.color('violet', 0.6);
        s.tex('x=2:', [1005, 330], { size: 58, c: 'red' }).show();
        s.label('不行', [1175, 330], { size: 54, c: 'red' }).show();
        s.at('why', 0.3);
        f.pulse(0.9, { by: 1.12 });
        s.at('last', 0.5);
        s.label('分母 $\\ne0$', [640, 565], { size: 66, c: 'red' }).show();
      },
    },
  ],
});
