// 复数的概念与四则运算
// 核心画面：抛物线往上抬，两个根在数轴上撞到一起，然后转个 90 度离开数轴，一上一下飞进平面里
export default ({ PI, TAU, range, lerp }) => {
  const I = '\\mathrm i';
  const num = (v, d = 1) => String(+v.toFixed(d)).replace('-', '−');

  return {
    scenes: [
      {
        title: '找一个数',
        say: '有没有一个数，[sq]自己乘自己，等于负 1？[pos]正数乘自己，落在 0 的右边。[neg]负数乘自己，负负得正，还在右边。[walk]让它来回跑，平方一次也没到过左边。[hole]可是负 1，偏偏就在左边。[q]这样的数，该去哪里找？',
        draw(s) {
          const x = s.num(1.5, { min: -2.1, max: 2.1, step: 0.1, label: '这个数 $x$', fmt: (v) => num(v) });
          const n = s.numline({ x: [-2.6, 4.7], at: [110, 370, 1050], step: 1, size: 38 });
          s.at(0.1);
          n.draw(0.7);
          s.at('sq');
          const e = s.tex('x\\cdot x=-1\\ ?', [640, 90], { size: 80 });
          e.write(1);
          const mark = s.circle(n.P(-1), 20, { c: 'red', w: 6 });
          mark.draw(0.6, { delay: 1 });
          mark.pulse(0.8, { by: 2, delay: 1.6 });
          s.at('pos', -0.2);
          mark.dim(0.45);
          // 从 x 跳到 x²，弧线总在数轴上方
          const lk = s.path(() => {
            const [a, b] = [n.P(x.v)[0], n.P(x.v * x.v)[0]];
            const h = Math.min(74, Math.abs(b - a) * 0.45);
            return range(25).map((i) => [lerp(a, b, i / 24), 370 - 18 - 4 * h * (i / 24) * (1 - i / 24)]);
          }, { c: 'dim', w: 4 });
          const a = n.dot(() => x.v, { c: 'gold', r: 15 });
          const b = n.dot(() => x.v * x.v, { c: 'pink', r: 15 });
          a.pop();
          n.label(() => `$x=${num(x.v)}$`, () => [x.v, -96], { size: 44, c: 'gold' }).show(0.4, { delay: 0.2 });
          lk.draw(0.7, { delay: 0.7 });
          b.pop(0.4, { delay: 1.2 });
          n.label(() => `$x^2=${num(x.v * x.v, 2)}$`, () => [x.v * x.v, -160], { size: 44, c: 'pink' }).show(0.4, { delay: 1.3 });
          s.at('neg');
          x.to(-1.5, 1.4);
          b.pulse(0.8, { by: 1.6, delay: 1.8 });
          s.at('walk');
          const no = s.rect(76, 320, n.P(0)[0] - 78, 100, { c: 'red', w: 0, fill: 0.16 });
          no.show(0.6);
          x.to(-2, 0.6);
          x.to(2, 2.4, { delay: 0.6 });
          x.to(0.6, 1.2, { delay: 3.1 });
          s.at('hole');
          mark.undim();
          mark.pulse(0.9, { by: 2.2, delay: 0.3 });
          s.at('q');
          s.label('?', [n.P(-1)[0], 262], { size: 100, c: 'red', weight: 700 }).pop();
          x.to(-1, 1.4, { delay: 0.4 });
          x.to(1.3, 1.1, { delay: 1.8 });
        },
        ask: { q: '数轴上没有哪个数的平方是 −1。那还能去哪里找？', options: ['没有就是没有，别找了', '在数轴上再找细一点', '离开这条数轴去找'], answer: 2, why: '初中学过，乘 −1 是转半圈。要两次才转够半圈的数，不可能留在这条线上。' },
      },
      {
        title: '转四分之一圈',
        say: '还记得吗？[half]乘负 1，就是绕着 0 转半圈。[split]要是乘两次才凑够半圈，那乘一次，[quarter]就是转四分之一圈！[up]1 离开数轴，站到了正上方。[name]这个新的数，叫 i。[again]再乘一次 i，又转四分之一圈，落在负 1。[eq]i 的平方，等于负 1。[more]接着乘，四次一个轮回。',
        draw(s) {
          const n = s.num(0, { min: 0, max: 8, step: 1, label: `$${I}$ 的几次方`, fmt: (v) => `${Math.round(v)}` });
          const g = s.plane({ x: [-2.1, 2.1], y: [-1.7, 1.7], box: [15, 15, 770, 620], axes: false });
          const O = [0, 0];
          const at = (k) => [Math.cos((k * PI) / 2), Math.sin((k * PI) / 2)];
          s.at(0.1);
          g.arrow([-2, 0], [2, 0], { c: 'dim', w: 4 }).draw(0.7);
          const vax = g.arrow([0, -1.65], [0, 1.65], { c: 'dim', w: 4 });
          s.group(g.label('$1$', [1, 0], { dir: 'dr', size: 46, gap: 12 }), g.label('$-1$', [-1, 0], { dir: 'dl', size: 46, gap: 12 })).show(0.4, { delay: 0.5 });
          const me = g.arrow(O, () => at(n.v), { c: 'gold', w: 10 });
          me.draw(0.7, { delay: 0.7 });
          g.dot(() => at(n.v), { c: 'gold', r: 14 }).show(0.4, { delay: 1.2 });
          s.at('half');
          const t = s.tex('\\times(-1)', [1030, 130], { size: 76, c: 'pink' });
          t.pop();
          const arc = g.arc(O, 1, 0, PI, { c: 'pink', w: 4, dash: true });
          arc.draw(1.2);
          n.to(2, 1.2);
          s.at('split', -0.2);
          n.to(0, 0.7);
          s.at('split', 0.6);
          const t2 = s.tex('\\times\\ ?\\ \\times\\ ?', [1030, 240], { size: 76, c: 'green' });
          t2.pop();
          const cut = g.line([0, 0.82], [0, 1.18], { c: 'green', w: 6 });
          cut.draw(0.4, { delay: 1 });
          s.at('quarter', 0.1);
          n.to(1, 1.1);
          s.at('up');
          g.right([1, 0], O, [0, 1], { c: 'green', r: 44, w: 5 }).draw(0.5);
          me.pulse(0.8, { by: 1.6, delay: 0.5 });
          s.at('name');
          cut.hide(0.3);
          vax.draw(0.8);
          g.label(`$${I}$`, [0, 1], { dir: 'ur', size: 66, c: 'green', gap: 14 }).pop();
          t2.set(`$\\times ${I}\\ \\times ${I}$`);
          s.at('again');
          n.to(2, 1.3, { delay: 0.3 });
          s.at('eq', -0.2);
          const e = s.tex(`${I}^2=-1`, [1030, 380], { size: 100, c: 'gold' });
          e.pop();
          e.pulse(0.8, { by: 1.15, delay: 0.8 });
          s.at('more');
          g.arc(O, 1, PI, TAU, { c: 'pink', w: 4, dash: true }).draw(1.8);
          n.to(3, 1);
          g.label(`$-${I}$`, [0, -1], { dir: 'dr', size: 52, c: 'green', gap: 12 }).show(0.4, { delay: 0.8 });
          n.to(4, 1, { delay: 1.3 });
          s.tex(() => `${I}^{${Math.round(n.v)}}=${['1', I, '-1', `-${I}`][((Math.round(n.v) % 4) + 4) % 4]}`, [1030, 540], { size: 72 }).show(0.4, { delay: 0.3 });
        },
      },
      {
        title: '铺满一张平面',
        say: '有了 i，数就不只站在线上了。[re]往右 4，[im]再往上 3 个 i，就是{$4+3\\mathrm i$|4 加 3 i}。[name]4 叫实部，3 叫虚部。[trap]注意，虚部是 3，不是{$3\\mathrm i$|3 i}。[len]它离原点有多远，叫做模，勾股一算，是 5。[all]平面上每个点都是一个复数；[line]原来的实数，只是中间这条横线。',
        draw(s) {
          const g = s.plane({ x: [-5.3, 5.3], y: [-3.5, 4], box: [15, 15, 850, 620], equal: true, xstep: 1, ystep: 1, ticks: false });
          const O = [0, 0];
          const Z = [4, 3];
          s.at(0.1);
          g.draw(0.8);
          s.group(g.label('实轴', [5.2, 0], { dir: 'dl', size: 34, c: 'dim' }), g.label('虚轴', [0, 3.9], { dir: 'dr', size: 34, c: 'dim' })).show(0.4, { delay: 0.6, gap: 0.2 });
          s.at('re');
          const h = g.line(O, [4, 0], { c: 'gold', w: 11 });
          h.draw(0.8);
          g.label('4', [2, 0], { dir: 'down', size: 48, c: 'gold', gap: 10 }).show(0.4, { delay: 0.4 });
          s.at('im');
          const v = g.line([4, 0], Z, { c: 'blue', w: 11 });
          v.draw(0.8);
          g.label(`$3\\,${I}$`, [4, 1.5], { dir: 'right', size: 48, c: 'blue', gap: 12 }).show(0.4, { delay: 0.4 });
          const z = g.dot(Z, { c: 'pink', r: 15 });
          z.pop(0.5, { delay: 0.8 });
          const X = 1070;
          const e = s.tex(`z=\\p{a}{\\gold{4}}+\\p{b}{\\blue{3}}\\,${I}`, [X, 120], { size: 74 });
          e.show(0.4, { delay: 1 });
          s.at('name');
          s.label('实部 **4**', [X, 230], { size: 48, c: 'gold' }).show();
          h.pulse(0.7, { by: 1.6 });
          s.label('虚部 **3**', [X, 305], { size: 48, c: 'blue' }).show(0.4, { delay: 0.9 });
          v.pulse(0.7, { by: 1.6, delay: 0.9 });
          s.at('trap', 0.4);
          const bad = s.label(`虚部 $3\\,${I}$`, [X, 385], { size: 48, c: 'red' });
          bad.show();
          const st = s.line([X - 100, 395], [X + 100, 375], { c: 'red', w: 6 });
          st.draw(0.5, { delay: 1 });
          s.at('len');
          s.group(bad, st).hide(0.4);
          const r = g.arrow(O, Z, { c: 'pink', w: 9 });
          r.draw(1);
          s.tex('|z|=\\sqrt{\\gold{4^2}+\\blue{3^2}}=\\pink{5}', [1070, 430], { size: 42 }).write(1.2, { delay: 0.6 });
          s.at('all');
          const P = range(-5, 6).flatMap((x) => range(-3, 4).map((y) => [x, y]));
          const dots = g.swarm(P.length, { r: 6, c: 'violet', layout: (i) => P[i] });
          dots.pour(1.6);
          s.at('line', 0.2);
          g.line([-5.2, 0], [5.2, 0], { c: 'green', w: 8 }).draw(1);
          s.label('实数', [g.P([-4, 0])[0], g.P([0, 0])[1] - 40], { size: 44, c: 'green', bg: true }).show(0.4, { delay: 0.7 });
          dots.fadeOnly((i) => P[i][1] === 0, 0, 0.5);
        },
      },
      {
        title: '乘法也是接箭',
        say: '加法，就是把两支箭接起来。乘法呢？[z]拿{$3+\\mathrm i$|3 加 i}，去乘{$2+\\mathrm i$|2 加 i}。[two]乘 2，拉长一倍；[i]乘 i，原地转四分之一圈；[sum]两份接起来，就到了{$5+5\\mathrm i$|5 加 5 i}。[calc]动笔算也一样：照多项式展开，[i2]碰到 i 的平方，换成负 1。',
        draw(s) {
          const g = s.plane({ x: [-2, 7.4], y: [-0.9, 6], box: [15, 15, 820, 620], equal: true, xstep: 1, ystep: 1, ticks: false });
          const O = [0, 0];
          const k = s.num(1);
          const th = s.num(0);
          const m = s.num(0);
          s.at(0.1);
          g.show(0.5);
          const X = 1050;
          const z = g.arrow(O, [3, 1], { c: 'gold', w: 9 });
          s.at('z', -1.6);
          z.draw(0.8);
          g.label(`$3+${I}$`, [3, 1], { dir: 'dr', size: 46, c: 'gold', gap: 4 }).show(0.4, { delay: 0.5 });
          s.at('z');
          const e = s.tex(`(\\gold{3+${I}})(\\p{t}{2}+\\p{i}{${I}})`, [X, 110], { size: 68 });
          e.write(1.2);
          s.at('two');
          e.part('t').color('orange');
          e.part('t').pulse(0.8, { by: 1.6 });
          const a = g.arrow(O, () => [3 * k.v, k.v], { c: 'orange', w: 9 });
          a.show(0.1);
          k.to(2, 1.1);
          g.label('$\\times 2$', [5.4, 1.9], { dir: 'dr', size: 44, c: 'orange', gap: 6 }).show(0.4, { delay: 0.7 });
          s.at('i');
          e.part('i').color('green');
          e.part('i').pulse(0.8, { by: 1.6 });
          const rot = () => [3 * Math.cos(th.v) - Math.sin(th.v), 3 * Math.sin(th.v) + Math.cos(th.v)];
          const from = () => [6 * m.v, 2 * m.v];
          const b = g.arrow(from, () => [from()[0] + rot()[0], from()[1] + rot()[1]], { c: 'green', w: 9 });
          b.show(0.1);
          th.to(PI / 2, 1.3);
          const lb = g.label(`$\\times ${I}$`, [-1, 3], { dir: 'up', size: 44, c: 'green', gap: 6 });
          lb.show(0.4, { delay: 1.1 });
          s.at('sum');
          lb.hide(0.3);
          m.to(1, 1.1);
          g.label(`$\\times ${I}$`, [5.5, 3.5], { dir: 'right', size: 44, c: 'green', gap: 14 }).show(0.4, { delay: 1 });
          const c = g.arrow(O, [5, 5], { c: 'pink', w: 9 });
          c.draw(1, { delay: 1.1 });
          g.label(`$5+5\\,${I}$`, [5, 5], { dir: 'up', size: 50, c: 'pink', gap: 8 }).show(0.4, { delay: 1.8 });
          s.at('calc');
          const e2 = s.tex(`=6+3\\,${I}+2\\,${I}+\\p{q}{${I}^2}`, [X, 240], { size: 46 });
          e2.write(1.6);
          s.at('i2');
          e2.part('q').color('red');
          e2.part('q').pulse(0.9, { by: 1.5 });
          s.tex(`=6+5\\,${I}\\,\\red{-\\,1}`, [X, 335], { size: 46 }).show(0.4, { delay: 1 });
          const r = s.tex(`=\\pink{5+5\\,${I}}`, [X, 450], { size: 72 });
          r.pop(0.5, { delay: 2.2 });
        },
      },
      {
        title: '照镜子做除法',
        say: '除法怕的是分母里有 i。[den]比如分母是{$2-\\mathrm i$|2 减 i}。[mir]对着横轴照照镜子，得到{$2+\\mathrm i$|2 加 i}，这叫共轭。[mul]两个相乘，一下一上抵消，[land]落回横轴，是实数 5。[div]所以上下同乘这个共轭。分子刚算过，{$5+5\\mathrm i$|5 加 5 i}，[res]除以 5，就是{$1+\\mathrm i$|1 加 i}。',
        draw(s) {
          const g = s.plane({ x: [-0.8, 5.8], y: [-2.6, 2.6], box: [15, 30, 760, 590], equal: true, xstep: 1, ystep: 1, ticks: false });
          const O = [0, 0];
          const X = 1040;
          s.at(0.1);
          g.show(0.5);
          const e1 = s.tex(`\\dfrac{3+${I}}{\\gold{2-${I}}}`, [X, 110], { size: 58 });
          e1.show(0.4, { delay: 0.5 });
          s.at('den', -0.3);
          const a = g.arrow(O, [2, -1], { c: 'gold', w: 9 });
          a.draw(0.8);
          const la = g.label(`$2-${I}$`, [2, -1], { dir: 'down', size: 46, c: 'gold', gap: 8 });
          la.show(0.4, { delay: 0.5 });
          s.at('mir');
          const f = s.num(-1);
          g.line([-0.7, 0], [5.6, 0], { c: 'violet', w: 7, a: 0.7 }).draw(0.6);
          const b = g.arrow(O, () => [2, f.v], { c: 'green', w: 9 });
          b.show(0.1, { delay: 0.5 });
          f.to(1, 1.1, { delay: 0.5 });
          const lb = g.label(`$2+${I}$`, [2, 1], { dir: 'up', size: 46, c: 'green', gap: 8 });
          lb.show(0.4, { delay: 1.5 });
          s.at('mul');
          la.hide(0.3);
          s.group(a, b).dim(0.35);
          const p = g.arrow(O, [4, -2], { c: 'orange', w: 9 });
          const q = g.arrow([4, -2], [5, 0], { c: 'blue', w: 9 });
          p.draw(0.8);
          g.label('$\\times 2$', [3.3, -1.65], { dir: 'dl', size: 44, c: 'orange', gap: 6 }).show(0.4, { delay: 0.4 });
          q.draw(0.8, { delay: 0.9 });
          g.label(`$\\times ${I}$`, [4.5, -1], { dir: 'right', size: 44, c: 'blue', gap: 16 }).show(0.4, { delay: 1.2 });
          s.at('land');
          const five = g.dot([5, 0], { c: 'pink', r: 16 });
          five.pop();
          g.label('$5$', [5, 0], { dir: 'up', size: 60, c: 'pink' }).pop();
          five.pulse(0.8, { by: 1.6, delay: 0.6 });
          s.at('div');
          const e2 = s.tex(`=\\dfrac{(3+${I})(\\green{2+${I}})}{\\gold{(2-${I})}(\\green{2+${I}})}`, [X, 260], { size: 52 });
          e2.show(0.5);
          s.tex(`=\\dfrac{5+5\\,${I}}{\\pink{5}}`, [X, 415], { size: 52 }).show(0.5, { delay: 2.4 });
          s.at('res');
          const r = s.tex(`=1+${I}`, [X, 555], { size: 76, c: 'gold' });
          r.pop();
          r.pulse(0.8, { by: 1.15, delay: 0.8 });
        },
      },
      {
        title: '根飞离了数轴',
        say: '最后看抛物线{$x^2+2x+c$|x 的平方，加 2x，加 c}。[move]c 变大，抛物线往上抬，两个根越靠越近，[hit]撞到一起。[off]再抬呢？初中说，没根了。[fly]其实它们转了 90 度，飞离了数轴。[five]c 等于 5 时，根是{$-1\\pm2\\mathrm i$|负 1 加减 2 i}，互为共轭。[fin]平方等于负 1 的数，就藏在这里。别急着写无解，那只是实数里无解。',
        draw(s) {
          const c = s.num(-3, { min: -3, max: 5, step: 0.1, label: '$c$', fmt: (v) => num(v) });
          const g = s.plane({ x: [-6.2, 4.2], y: [-4.6, 7.4], box: [30, 12, 700, 300], ticks: false, grid: false });
          const h = s.plane({ x: [-6.2, 4.2], y: [-2.3, 2.3], box: [30, 325, 700, 309.6], ticks: false, xstep: 1, ystep: 1 });
          const D = () => 1 - c.v;
          const root = (sg) => () => (D() >= 0 ? [-1 + sg * Math.sqrt(D()), 0] : [-1, sg * Math.sqrt(-D())]);
          const real = () => D() >= 0;
          s.at(0.1);
          g.show(0.5);
          h.show(0.5, { delay: 0.3 });
          g.curve((x) => x * x + 2 * x + c.v, [-6.2, 4.2], { c: 'blue', w: 6 }).draw(1.2, { delay: 0.3 });
          s.group(h.label('复平面', [-6.05, 2.2], { dir: 'dr', size: 32, c: 'dim', gap: 4 })).show(0.4, { delay: 0.9 });
          const trail = [-1, 1].map((sg) => h.path(() => [[-1 + 2 * sg, 0], real() ? root(sg)() : [-1, 0], root(sg)()], { c: sg < 0 ? 'gold' : 'pink', w: 5, a: 0.6 }));
          s.group(trail).show(0.4, { delay: 1.4 });
          const dots = [-1, 1].map((sg) => h.dot(root(sg), { c: sg < 0 ? 'gold' : 'pink', r: 14 }));
          s.group(dots).pop(0.5, { gap: 0.2, delay: 1.3 });
          const up = [-1, 1].map((sg) => g.dot(() => (real() ? root(sg)() : [99, 0]), { c: sg < 0 ? 'gold' : 'pink', r: 11 }));
          s.group(up).pop(0.5, { gap: 0.2, delay: 1.1 });
          const drop = [-1, 1].map((sg) => s.line(() => g.P(real() ? root(sg)() : [-1, 0]), () => h.P(real() ? root(sg)() : [-1, 0]), { c: 'dim', w: 2.5, dash: true }));
          s.group(drop).show(0.4, { delay: 1.6 });
          const X = 1010;
          s.tex(() => `x^2+2x${c.v < -0.049 ? '-' : '+'}${num(Math.abs(c.v))}=0`, [X, 130], { size: 60 }).show(0.4, { delay: 0.8 });
          const w = () => Math.sqrt(Math.abs(D()));
          s.at('move', -0.2);
          const eq = (v) => (Math.abs(v - +v.toFixed(1)) < 1e-6 ? '=' : '\\approx');
          const say = s.tex(() => {
            if (w() < 0.02) return 'x=-1';
            if (real()) return `x${eq(w())}${num(-1 - w()).replace('−', '-')},\\ ${num(-1 + w()).replace('−', '-')}`;
            return `x${eq(w())}-1\\pm${num(w())}\\,${I}`;
          }, [X, 250], { size: 60, c: 'gold' });
          say.show(0.4);
          c.to(1, Math.max(2.4, s.span('move', 'hit')), { ease: 'lin' });
          s.at('hit', 0.3);
          s.group(dots).pulse(0.8, { by: 1.7 });
          s.group(up).pulse(0.8, { by: 1.7 });
          s.at('off');
          const no = s.label('没根了？', [X, 400], { size: 54, c: 'red' });
          no.show(0.4, { delay: 1 });
          dots[0].pulse(0.8, { by: 1.5, delay: 1.6 });
          s.at('fly', -0.2);
          no.hide(0.3);
          c.to(5, 3.2);
          s.at('five', 0.3);
          say.pulse(0.9, { by: 1.15 });
          s.group(dots).pulse(0.9, { by: 1.7, delay: 1 });
          s.at('fin');
          c.to(2, 1.8, { delay: 0.3 });
          c.to(5, 1.8, { delay: 3.6 });
          s.label(() => (D() < -1e-6 ? '实数里：无解' : D() < 1e-6 ? '实数里：重根' : '实数里：两个根'), [X, 400], { size: 46, c: 'red' }).show();
          s.label(() => (D() < -1e-6 ? '复数里：一对共轭的根' : D() < 1e-6 ? '复数里：重根' : '复数里：两个根'), [X, 480], { size: 46, c: 'green' }).show(0.4, { delay: 1.4 });
        },
      },
    ],
  };
};
