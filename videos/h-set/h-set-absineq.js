// 绝对值不等式与柯西不等式
// 核心画面：站在两家店中间，左边的绳子短多少右边就长多少，加起来一动不动；点在直线上滑，箭头在变，投下的影子不变
export default ({ PI, range, lerp, clamp }) => {
  const f1 = (v) => String(+v.toFixed(1)).replace('-', '−');
  const shop = (s, at, c, name) => {
    const [x, y] = at;
    return [
      s.poly([[x - 46, y], [x + 46, y], [x + 46, y - 60], [x - 46, y - 60]], { c, fill: 0.3, w: 4 }),
      s.poly([[x - 60, y - 60], [x + 60, y - 60], [x, y - 104]], { c, fill: 0.5, w: 4 }),
      s.label(name, [x, y - 30], { size: 36, c: 'ink', weight: 700 }),
    ];
  };
  const dist = (x) => Math.abs(x + 2) + Math.abs(x - 1);

  return {
    scenes: [
      {
        title: '两家店',
        say: '一条笔直的路上有两家店，[a]一家在负 2，[b]一家在 1。你要租个住处，[me]每天两家店各跑一趟。[ropes]从住处往两家店各拉一根绳子，[walk]你可以沿着路挑地方。[q]住在哪里，两根绳子加起来最短？',
        draw(s) {
          const N = s.numline({ x: [-5, 4], at: [130, 420, 1020], step: 1 });
          const x = s.num(-3.6);
          s.at(0).cam(640, 410, 1.22, 0.01);
          s.at(0.1);
          N.draw(0.8);
          s.at('a');
          s.group(shop(s, [N.P(-2)[0], 404], 'gold', 'A')).pop(0.5);
          s.at('b');
          s.group(shop(s, [N.P(1)[0], 404], 'blue', 'B')).pop(0.5);
          s.at('me');
          const me = s.person(() => [N.P(x.v)[0], 418], { h: 150, c: 'ink', walk: () => N.P(x.v)[0] });
          me.show(0.4);
          s.at('ropes', 0.4);
          const r1 = N.line(() => [x.v, -84], () => [-2, -84], { c: 'gold', w: 9 });
          const r2 = N.line(() => [x.v, -120], () => [1, -120], { c: 'blue', w: 9 });
          s.group(r1, r2).draw(0.7, { gap: 0.5 });
          const ends = [[-2, -84, 'gold'], [1, -120, 'blue']].map(([a, d, c]) => N.dot([a, d], { c, r: 9 }));
          s.group(ends).show(0.3, { gap: 0.5 });
          s.at('walk');
          x.to(-4.6, 1);
          x.to(3.4, 2.6, { delay: 1.1 });
          s.at('q', -0.4);
          s.cam(640, 360, 1, 0.8);
          s.at('q');
          x.to(3, 0.5);
          s.group(r1, r2).pulse(0.9, { by: 1.6 });
          s.label('? + ? 最短', [640, 130], { size: 72, c: 'pink', weight: 700 }).pop(0.5, { delay: 0.6 });
        },
        ask: { q: '两根绳子加起来，住在哪里最短？', options: ['只有正中间那一点', '两家店之间，哪里都一样短', '紧挨着其中一家店'], answer: 1, why: '很多人会选正中间。先别急着算，走一走，盯住两根绳子一起看。' },
      },
      {
        title: '一动不动的和',
        say: '把两根绳子接成一条，放在上面。[in]你在两家店中间走，左边长出多少，右边就短掉多少，[same]加起来一直是 3，就是两家店的距离。[out]一走到外面，两根绳子一起变长，每走 1 步，总长多 2。[abs]写成式子，到一个数的距离就是绝对值，所以这个和，最小是 3。',
        draw(s) {
          const N = s.numline({ x: [-5, 4], at: [70, 470, 780], step: 1 });
          const x = s.num(-1.6, { min: -4.5, max: 3.5, step: 0.1, label: '你的位置 $x$', fmt: f1 });
          const u = N.u;
          const d1 = () => Math.abs(x.v + 2);
          const d2 = () => Math.abs(x.v - 1);
          s.at(0);
          N.show(0.4);
          s.group(shop(s, [N.P(-2)[0], 454], 'gold', 'A'), shop(s, [N.P(1)[0], 454], 'blue', 'B')).show(0.4);
          s.person(() => [N.P(x.v)[0], 468], { h: 150, c: 'ink', walk: () => N.P(x.v)[0] }).show(0.4);
          N.line(() => [x.v, -76], () => [-2, -76], { c: 'gold', w: 9 }).show(0.4);
          N.line(() => [x.v, -112], () => [1, -112], { c: 'blue', w: 9 }).show(0.4);
          // 上面那条：两根绳子首尾接起来
          const L = 90;
          const Y = 150;
          const b1 = s.rect(L, Y - 22, () => d1() * u, 44, { c: 'gold', fill: 0.6, w: 3, glow: 0 });
          const b2 = s.rect(() => L + d1() * u, Y - 22, () => d2() * u, 44, { c: 'blue', fill: 0.6, w: 3, glow: 0 });
          s.at(0.8);
          s.group(b1, b2).show(0.5, { gap: 0.4 });
          const X = 1070;
          const e1 = s.tex(() => `\\gold{${f1(d1())}}+\\blue{${f1(d2())}}`, [X, 120], { size: 62 });
          const e2 = s.tex(() => `=${f1(dist(x.v))}`, [X, 210], { size: 80 });
          s.at(1.6);
          e1.show();
          e2.show(0.5, { delay: 0.4 });
          s.at('in');
          const t = Math.max(3.4, s.span('in', 'same') + 1);
          x.to(0.9, t * 0.5, { ease: 'lin' });
          x.to(-1.4, t * 0.5, { ease: 'lin', delay: t * 0.5 });
          s.at('same', 0.2);
          const mark = s.line([L + 3 * u, Y - 60], [L + 3 * u, Y + 60], { c: 'green', w: 5, dash: true });
          mark.draw(0.6);
          s.label('3', [L + 3 * u, Y + 86], { size: 46, c: 'green' }).pop(0.5, { delay: 0.3 });
          s.at('out', Math.max(0, t - s.span('in', 'out')) + 0.1);
          x.to(1, 0.8);
          x.to(3, 2.2, { delay: 0.8, ease: 'lin' });
          e2.pulse(0.9, { by: 1.2, delay: 3 });
          s.at('abs');
          s.tex('\\gold{|x+2|}+\\blue{|x-1|}', [X, 380], { size: 52 }).show();
          s.tex('\\ge \\green{3}', [X, 464], { size: 68 }).show(0.5, { delay: 1 });
          x.to(-0.5, 2.6, { delay: 0.8 });
        },
      },
      {
        title: '平底锅',
        say: '把总长画成高度，就是一口平底锅。[bottom]锅底高 3，[sides]出了两家店，两边斜着往上翘。[five]要让总长不小于 5，比锅底高出 2，[one]每边只要往外走 1 步，[ans]所以 x 小于等于负 3，或者大于等于 2。[trap]记住是两段，用“或”，写成一段就错了。',
        draw(s) {
          const g = s.plane({ x: [-5, 4], y: [0, 8.2], box: [70, 20, 780, 590], xstep: 1, ystep: 1, grid: false });
          const x = s.num(-4.4, { min: -4.4, max: 3.4, step: 0.1, label: '$x$', fmt: f1 });
          s.at(0);
          g.show(0.5);
          const pan = g.path(() => {
            const pts = [[-4.6, dist(-4.6)], [-2, 3], [1, 3], [3.7, dist(3.7)]];
            return pts;
          }, { c: 'violet', w: 7 });
          pan.draw(2);
          s.at('bottom', -0.3);
          const bot = g.line([-2, 3], [1, 3], { c: 'green', w: 12 });
          bot.draw(0.7);
          const three = g.label('$3$', [-0.75, 3], { size: 46, c: 'green', dir: 'down', gap: 12 });
          three.show();
          s.at('sides');
          bot.dim(0.4);
          const up = [g.arrow([1.35, 3.1], [3.05, 6.5], { c: 'gold', w: 6 }), g.arrow([-2.35, 3.1], [-4.05, 6.5], { c: 'gold', w: 6 })];
          s.group(up).draw(0.7, { gap: 0.4 });
          s.at('five');
          s.group(up).hide(0.4);
          g.line([-4.9, 5], [3.9, 5], { c: 'pink', w: 5, dash: true }).draw(0.8);
          const X = 1070;
          s.tex('\\gold{|x+2|}+\\blue{|x-1|}\\ge\\pink{5}', [X, 100], { size: 38 }).show();
          s.at('one', -0.2);
          const h = [g.line([-2, 3], [-3, 3], { c: 'gold', w: 7 }), g.line([1, 3], [2, 3], { c: 'gold', w: 7 })];
          const v = [g.line([-3, 3], [-3, 5], { c: 'gold', w: 5, dash: true }), g.line([2, 3], [2, 5], { c: 'gold', w: 5, dash: true })];
          s.group(h).draw(0.5);
          s.group(v).draw(0.5, { delay: 0.4 });
          s.group(g.label('1', [-2.5, 3], { size: 40, c: 'gold', dir: 'down', gap: 10 }), g.label('1', [1.5, 3], { size: 40, c: 'gold', dir: 'down', gap: 10 })).show(0.4, { delay: 0.3 });
          s.at('ans');
          s.group(g.arrow([-3, 0], [-5, 0], { c: 'green', w: 9 }), g.arrow([2, 0], [4, 0], { c: 'green', w: 9 })).draw(0.8, { gap: 0.6 });
          s.group(g.dot([-3, 0], { c: 'green', r: 11 }), g.dot([2, 0], { c: 'green', r: 11 })).show(0.3, { gap: 0.6 });
          s.group(s.tex('x\\le-3', [X, 230], { size: 60, c: 'green' }), s.label('或', [X, 300], { size: 40, c: 'dim' }), s.tex('x\\ge2', [X, 370], { size: 60, c: 'green' })).show(0.4, { gap: 0.5 });
          s.at('trap');
          const bad = s.tex('2\\le x\\le-3', [X, 500], { size: 56, c: 'red' });
          bad.show();
          s.line([X - 160, 500], [X + 160, 500], { c: 'red', w: 5 }).draw(0.6, { delay: 0.9 });
          s.at('ans', 0.6);
          g.dot(() => [x.v, dist(x.v)], { c: 'ink', r: 13 }).pop();
          s.tex(() => `${f1(dist(x.v))}${dist(x.v) > 4.999 ? '\\ge' : '<'}5`, [X, 590], { size: 48 }).show();
          s.at('trap', 0.6);
          x.to(2.8, 3.6, { ease: 'lin' });
        },
      },
      {
        title: '影子不动',
        say: ['换一个最短的问题。[line]有个点在这条直线上滑，2x 加 3y 等于 13，[arrow]从原点拉一支箭过去，箭最短是多长？', '再放一支定死的箭，横 2 竖 3。[sh]把动的箭往它的方向上投影，[slide]不管点滑到哪里，影子的长度一点不变。[ge]箭总比影子长，[eq]只有两支箭同方向，才一样长，这时点在 2、3，长度的平方是 13。'],
        draw(s) {
          const g = s.plane({ x: [-2.4, 7.4], y: [-1.2, 5.9], box: [30, 20, 850, 610], equal: true, xstep: 1, ystep: 1, grid: false });
          const x = s.num(-1.4, { min: -1.7, max: 5.7, step: 0.1, label: '点的横坐标 $x$', fmt: f1 });
          const P = () => [x.v, (13 - 2 * x.v) / 3]; // 始终满足 2x+3y=13
          s.at(0);
          g.draw(0.8);
          s.at('line', -0.6);
          g.line([-2.3, (13 + 4.6) / 3], [7.4, (13 - 14.8) / 3], { c: 'blue', w: 5 }).draw(1);
          const X = 1070;
          s.tex('\\blue{2x+3y=13}', [X, 90], { size: 52 }).show();
          s.at('arrow');
          const ar = g.arrow([0, 0], P, { c: 'gold', w: 8 });
          ar.draw(0.8);
          g.dot(P, { c: 'gold', r: 12 }).show(0.3, { delay: 0.6 });
          s.label(() => `箭长 $${Math.hypot(...P()).toFixed(2)}$`, [X, 200], { size: 50, c: 'gold' }).show(0.5, { delay: 0.6 });
          x.to(4.7, 2.6, { delay: 1 });
          s.at('sh', -1.6);
          const dir = g.line([0, 0], [3.3, 4.95], { c: 'dim', w: 3, dash: true });
          dir.draw(0.6);
          const w = g.arrow([0, 0], [2, 3], { c: 'ink', w: 5 });
          w.draw(0.7, { delay: 0.2 });
          s.at('sh');
          const sh = g.line([0, 0], [2, 3], { c: 'pink', w: 15, a: 0.75 });
          const drop = g.line(P, [2, 3], { c: 'pink', w: 4, dash: true });
          drop.draw(0.7);
          sh.draw(0.9, { delay: 0.5 });
          const rt = g.right(() => (Math.abs(x.v - 2) > 0.3 ? P() : [5, 1]), [2, 3], [0, 0], { c: 'pink', r: 20 });
          rt.show(0.4, { delay: 0.8 });
          s.tex('\\text{影子 }\\sqrt{13}\\approx3.61', [X, 290], { size: 44, c: 'pink' }).show(0.5, { delay: 0.9 });
          s.at('slide');
          x.to(-1.3, 2);
          x.to(4.1, 1.6, { delay: 2.1 });
          s.at('ge');
          const q = s.tex('\\gold{x^2+y^2}\\ge\\pink{13}', [X, 430], { size: 56 });
          q.show();
          s.at('eq');
          x.to(2, 1.4);
          sh.pulse(0.9, { by: 1.4, delay: 1.5 });
          s.tex(() => (Math.abs(x.v - 2) < 0.05 ? 'x=2,\\ y=3' : '\\text{不同向，箭更长}'), [X, 540], { size: 46, c: 'green' }).show(0.5, { delay: 1.2 });
          x.to(3.5, 1, { delay: 4 });
          x.to(2, 1.2, { delay: 5.2 });
        },
      },
      {
        title: '柯西不等式',
        say: '写成一般的样子：[len]两支箭各有各的长，[prod]可以算出，对应坐标相乘再相加，就是影子乘上另一支箭的长。[le]影子不会比箭长，所以它的平方，不超过两个平方和相乘，这就是柯西不等式。[eqq]两支箭转到同一个方向，才取等号。',
        draw(s) {
          const g = s.plane({ x: [-1.3, 5.4], y: [-1.1, 4.1], box: [30, 20, 780, 610], axes: false });
          const th = s.num(1.35, { min: 0.05, max: 1.5, step: 0.01, label: '箭的方向', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const b = Math.atan2(1.5, 4);
          const B = [4, 1.5];
          const LB = Math.hypot(4, 1.5);
          const LA = 3;
          const A = () => [LA * Math.cos(th.v), LA * Math.sin(th.v)];
          const dot = () => 4 * A()[0] + 1.5 * A()[1];
          const F = () => [(B[0] * dot()) / LB ** 2, (B[1] * dot()) / LB ** 2];
          s.at(0);
          const v2 = g.arrow([0, 0], B, { c: 'ink', w: 7 });
          const v1 = g.arrow([0, 0], A, { c: 'gold', w: 7 });
          s.group(v2, v1).draw(0.7, { gap: 0.4 });
          s.at('len', -0.3);
          s.label('$(a,b)$', () => {
            const [px, py] = g.P(A());
            return [px, py + lerp(46, -48, clamp((th.v - b) / 0.04 + 1))];
          }, { size: 44, c: 'gold' }).show();
          g.label('$(c,d)$', B, { size: 44, dir: 'ur', gap: 10 }).show(0.5, { delay: 0.4 });
          s.group(v1, v2).pulse(0.8, { by: 1.6, delay: 0.6, gap: 0.6 });
          s.at('prod');
          const sh = g.line([0, 0], F, { c: 'pink', w: 15, a: 0.8 });
          const drop = g.line(A, F, { c: 'pink', w: 4, dash: true });
          drop.draw(0.6);
          sh.draw(0.8, { delay: 0.4 });
          const X = 1030;
          s.tex('\\pink{ac+bd}', [X, 120], { size: 62 }).show();
          s.at('le', -0.3);
          th.to(0.75, 1.8);
          s.tex('(\\pink{ac+bd})^2\\le', [X, 250], { size: 54 }).show(0.5, { delay: 0.6 });
          s.tex('\\gold{(a^2+b^2)}(c^2+d^2)', [X, 340], { size: 50 }).show(0.5, { delay: 1.2 });
          const bar = (y, w, c) => s.rect(860, y, w, 34, { c, fill: 0.65, w: 2, glow: 0 });
          const full = 330;
          s.at('le', 2.6);
          s.group(bar(436, full, 'gold'), bar(484, () => full * (dot() / (LA * LB)) ** 2, 'pink')).show(0.5, { gap: 0.4 });
          th.to(1.2, 1.4);
          s.at('eqq', -0.2);
          th.to(b, 1.8);
          s.label(() => (Math.abs(th.v - b) < 0.02 ? '$ad=bc$，相等' : '方向不同，更小'), [X, 580], { size: 44, c: 'green' }).show(0.5, { delay: 0.8 });
          sh.pulse(0.9, { by: 1.4, delay: 1.9 });
          th.to(0.75, 0.7, { delay: 1.9 });
          th.to(b, 0.7, { delay: 2.7 });
        },
      },
      {
        title: '看成距离',
        say: '回到那条路。[home]两家店之间，哪里都一样，不用算，走两步就看出来了。[key]看到绝对值，先想成距离；[key2]看到平方和，先想成箭的长。[last]想清楚谁最短，不等式就写完了一大半。',
        draw(s) {
          const N = s.numline({ x: [-5, 4], at: [70, 330, 1140], step: 1 });
          const x = s.num(-2);
          const u = N.u;
          s.at(0);
          N.show(0.4);
          s.group(shop(s, [N.P(-2)[0], 314], 'gold', 'A'), shop(s, [N.P(1)[0], 314], 'blue', 'B')).show(0.4);
          s.person(() => [N.P(x.v)[0], 328], { h: 140, c: 'ink', walk: () => N.P(x.v)[0] }).show(0.4);
          N.line(() => [x.v, -76], [-2, -76], { c: 'gold', w: 14 }).show(0.4);
          N.line(() => [x.v, -76], [1, -76], { c: 'blue', w: 14 }).show(0.4);
          x.to(1, 3.4);
          s.at('home', 1);
          x.to(-1.2, 2.4);
          x.to(0.4, 2, { delay: 2.5 });
          s.at('key', -0.2);
          const a = [s.tex('|x-a|', [350, 500], { size: 72, c: 'gold' }), s.label('距离', [350, 586], { size: 46 })];
          s.group(a).show(0.5, { gap: 0.5 });
          s.at('key2', -0.2);
          const b = [s.tex('x^2+y^2', [900, 500], { size: 72, c: 'pink' }), s.label('箭长的平方', [900, 586], { size: 46 })];
          s.group(b).show(0.5, { gap: 0.5 });
          s.at('last');
          x.to(-1.6, 2.2);
          s.group(a[0], b[0]).pulse(0.9, { by: 1.15, delay: 0.8 });
        },
      },
    ],
  };
};
