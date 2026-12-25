// 诱导公式
// 核心画面：单位圆里的小三角形照镜子、转半圈、沿 45 度线对折，坐标只是变号和换位置，一张图管住所有公式
export default ({ PI, TAU, range }) => {
  const rad = (d) => (d * PI) / 180;
  const at = (d, r = 1) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
  const f2 = (v) => (Math.abs(v) < 0.005 ? '0.00' : v.toFixed(2));
  // 单位圆里的小三角形：横边蓝（余弦）、竖边粉（正弦），M 把它翻过去或转过去
  const tri = (g, th, M = (p) => p, o = {}) => {
    const O = [0, 0];
    const F = () => M([Math.cos(rad(th.v)), 0]);
    const P = () => M(at(th.v));
    const face = g.poly(() => [O, F(), P()], { c: o.c || 'gold', w: 0, fill: o.fill ?? 0.16 });
    const x = g.line(O, F, { c: 'blue', w: o.w ?? 8 });
    const y = g.line(F, P, { c: 'pink', w: o.w ?? 8 });
    const r = g.line(O, P, { c: 'ink', w: 4 });
    const d = g.dot(P, { c: o.c || 'gold', r: 13 });
    return { face, x, y, r, d, all: [face, r, x, y, d] };
  };
  const stage = (s, o = {}) => s.plane({ x: [-1.4, 1.4], y: [-1.31, 1.31], box: [38, 14, 640, 616], equal: true, ticks: false, grid: false, ...o });
  // 写在圆外、不碰到点的角的名字；hw、hh 是文字宽高的一半
  const tag = (g, str, d, c, hw = 14, hh = 16) => g.label(str, () => {
    const [x, y] = at(typeof d === 'function' ? d() : d);
    const q = 1 + Math.min((hw + 22) / Math.max(Math.abs(x), 1e-6), (hh + 18) / Math.max(Math.abs(y), 1e-6)) / g.u;
    return [x * q, y * q];
  }, { size: 40, c });

  return {
    scenes: [
      {
        title: '2010 度',
        say: '{$\\sin30^\\circ$|正弦 30 度}等于二分之一，你会背。[big]那{$\\sin2010^\\circ$|正弦 2010 度}呢？不许按计算器。[spin]让点在单位圆上转起来，[five]转满五圈，是 1800 度，[stop]再走 210 度，停在左下方。[q]难道 150 度、210 度、330 度，每一个都要重新背一遍？',
        draw(s) {
          const g = stage(s);
          const th = s.num(30, { min: 0, max: 2160, step: 1, label: '转过的角', fmt: (v) => `${Math.round(v)}°` });
          s.at(0);
          g.show(0.3);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).draw(0.8);
          const t = tri(g, th);
          s.group(t.r, t.d).show(0.4, { delay: 0.4 });
          t.y.draw(0.6, { delay: 0.8 });
          const a = s.tex('\\sin30^\\circ=\\frac12', [960, 160], { size: 74 });
          a.write(0.9, { delay: 0.6 });
          s.at('big');
          a.dim(0.35);
          const b = s.tex('\\sin2010^\\circ=\\ ?', [960, 320], { size: 84, c: 'gold' });
          b.pop();
          s.at('spin', -0.5);
          t.y.hide(0.3);
          th.to(0, 0.7);
          s.at('spin', 0.3);
          const cnt = s.label(() => `${Math.round(th.v)}°`, [960, 480], { size: 80 });
          const lap = s.label(() => `满 ${Math.floor(th.v / 360 + 1e-6)} 圈`, [960, 570], { size: 40, c: 'dim' });
          s.group(cnt, lap).show(0.3);
          const go = Math.max(2.4, s.marks.five + 1.6 - s.t);
          th.to(1800, go, { ease: 'io' });
          s.at('stop', -0.2);
          th.to(2010, 1.3, { delay: Math.max(0, s.marks.spin + 0.3 + go - s.t) });
          s.at('stop', 1.6);
          t.y.draw(0.6);
          s.at('q', 0.2);
          s.stagger([150, 210, 330], 0.75, (d) => {
            const e = g.dot(at(d), { c: 'orange', r: 11 });
            e.pop();
            tag(g, `$${d}^\\circ$`, d, 'orange', 36, 20).show(0.3);
          });
        },
        ask: { q: '150 度的正弦，和 30 度的正弦，谁大？', options: ['150 度的大，因为角更大', '一样大', '30 度的大'], answer: 1, why: '正弦看的是高度。30 度和 150 度的点一右一左，高度一模一样。' },
      },
      {
        title: '照镜子',
        say: '看 30 度的这个点。[legs]竖着的是正弦，横着的是余弦。[mir]沿着竖轴立一面镜子，[flip]整个翻过去，落在 150 度，也就是{$\\pi-\\alpha$|派减阿尔法}。[same]高度没变，正弦就不变；[neg]左右反了，余弦变号。[any]角换一个，镜子两边还是这样。',
        draw(s) {
          const g = stage(s);
          const th = s.num(30, { min: 8, max: 80, step: 1, label: '角 $\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const m = s.num(1);
          s.at(0);
          g.show(0.3);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).show(0.4);
          const im = tri(g, th, ([x, y]) => [x * m.v, y], { c: 'orange' });
          const t = tri(g, th);
          s.group(t.r, t.face, t.d).show(0.5, { delay: 0.3 });
          tag(g, '$\\alpha$', () => th.v, 'gold').show(0.4, { delay: 0.6 });
          s.at('legs');
          t.y.draw(0.6);
          t.x.draw(0.6, { delay: 1.3 });
          s.at('mir');
          const mirror = g.line([0, -1.25], [0, 1.25], { c: 'green', w: 9 });
          mirror.draw(0.8);
          s.at('flip', -0.2);
          s.group(im.all).show(0.1);
          m.to(-1, 1.6);
          tag(g, '$\\pi-\\alpha$', () => 180 - th.v, 'orange', 44).show(0.4, { delay: 1.5 });
          s.at('same');
          t.y.pulse(0.9, { by: 1.8 });
          im.y.pulse(0.9, { by: 1.8 });
          s.tex('\\sin(\\orange{\\pi-\\alpha})=\\pink{\\sin\\alpha}', [955, 170], { size: 54 }).write(0.9);
          s.tex(() => `\\sin${180 - Math.round(th.v)}^\\circ=${f2(Math.sin(rad(th.v)))}`, [955, 255], { size: 50, c: 'pink' }).show(0.5, { delay: 0.8 });
          s.at('neg');
          t.x.pulse(0.9, { by: 1.8 });
          im.x.pulse(0.9, { by: 1.8 });
          s.tex('\\cos(\\orange{\\pi-\\alpha})=\\blue{-\\cos\\alpha}', [955, 390], { size: 54 }).write(0.9);
          s.tex(() => `\\cos${180 - Math.round(th.v)}^\\circ=${f2(-Math.cos(rad(th.v)))}`, [955, 475], { size: 50, c: 'blue' }).show(0.5, { delay: 0.8 });
          s.at('any');
          th.to(68, 1.5);
          th.to(40, 1.4, { delay: 1.8 });
        },
      },
      {
        title: '长方形的四个角',
        say: '再放一面横着的镜子，[down]翻到下面，这是{$-\\alpha$|负阿尔法}：左右没变，余弦不变；上下反了，正弦变号。[half]要是转半圈，[pi]就到了{$\\pi+\\alpha$|派加阿尔法}，两个都反了，全变号。[rect]四个点，正好是一个长方形的四个角。[abs]大小只有一份，要看的只是正负号。',
        draw(s) {
          const g = stage(s);
          const th = s.num(40, { min: 10, max: 80, step: 1, label: '角 $\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const S = () => Math.sin(rad(th.v));
          const K = () => Math.cos(rad(th.v));
          const m = s.num(1);
          const w = s.num(0);
          s.at(0);
          g.show(0.3);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).show(0.3);
          const left = tri(g, th, ([x, y]) => [-x, y], { c: 'orange', fill: 0.1 });
          const down = tri(g, th, ([x, y]) => [x, y * m.v], { c: 'orange' });
          const spin = tri(g, th, ([x, y]) => [x * Math.cos(w.v) - y * Math.sin(w.v), x * Math.sin(w.v) + y * Math.cos(w.v)], { c: 'orange' });
          const t = tri(g, th);
          s.group(t.all).show(0.4);
          const tb = s.table([['', '$\\sin$', '$\\cos$'],
            ['$\\alpha$', () => f2(S()), () => f2(K())],
            ['$\\pi-\\alpha$', () => f2(S()), () => f2(-K())],
            ['$-\\alpha$', () => f2(-S()), () => f2(K())],
            ['$\\pi+\\alpha$', () => f2(-S()), () => f2(-K())]], { at: [980, 300], cell: [150, 84], lab: { size: 42 }, color: (i, j) => (j === 1 ? 'pink' : j === 2 ? 'blue' : i > 1 ? 'orange' : 'gold') });
          const name = (str, k, d) => tag(g, str, () => k * th.v + d, d || k < 0 ? 'orange' : 'gold', d ? 44 : k < 0 ? 26 : 14);
          s.at(0.4);
          name('$\\alpha$', 1, 0).show(0.4);
          tb.frame(0.5);
          s.group(tb.row(0), tb.row(1)).show(0.4);
          s.group(left.all, name('$\\pi-\\alpha$', -1, 180)).show(0.4, { delay: 0.6 });
          s.group(tb.row(2)).show(0.4, { delay: 0.6 });
          s.at(1.5);
          const mirror = g.line([-1.3, 0], [1.3, 0], { c: 'green', w: 9 });
          mirror.draw(0.6);
          s.at('down', -0.2);
          s.group(left.all).dim(0.3);
          s.group(down.all).show(0.1);
          m.to(-1, 1.2);
          name('$-\\alpha$', -1, 0).show(0.4, { delay: 1.1 });
          s.at('down', 2);
          tb.cell(3, 0).show(0.4);
          tb.cell(3, 2).show(0.4, { delay: 0.6 });
          s.group(down.x).pulse(0.8, { by: 1.7, delay: 0.6 });
          tb.cell(3, 1).show(0.4, { delay: 2.6 });
          s.group(down.y).pulse(0.8, { by: 1.7, delay: 2.6 });
          s.at('half', -0.1);
          mirror.hide(0.4);
          s.group(down.all).dim(0.3);
          s.group(spin.all).show(0.1);
          w.to(PI, 1.7);
          s.at('pi', 0.4);
          name('$\\pi+\\alpha$', 1, 180).show(0.4);
          s.group(tb.row(4)).show(0.4, { delay: 0.8, gap: 0.5 });
          s.at('rect');
          s.group(left.all, down.all, spin.all).undim(0.4);
          const box = g.poly(() => [[K(), S()], [-K(), S()], [-K(), -S()], [K(), -S()]], { c: 'gold', w: 5, fill: 0.04 });
          box.draw(1.2);
          s.at('abs');
          th.to(66, 1.4);
          th.to(24, 1.8, { delay: 1.5 });
        },
      },
      {
        title: '对角一折',
        say: '还有一种翻法：[line]沿着 45 度线，[fold]对角一折。横的站了起来，竖的躺了下去。[new]新的点，转角是{$\\frac{\\pi}{2}-\\alpha$|二分之派减阿尔法}。[swap]它的高，正是原来的横，所以正弦变余弦，余弦变正弦，名字对调。[odd]碰到直角的单数倍，名字要换；[even]碰到双数倍，像{$\\pi$|派}和{$2\\pi$|二派}，名字不换。',
        draw(s) {
          const g = stage(s);
          const th = s.num(25, { min: 5, max: 38, step: 1, label: '角 $\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const m = s.num(1);
          s.at(0);
          g.show(0.3);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).show(0.3);
          // 沿 y = x 翻：和这条线垂直的那一半变号
          const im = tri(g, th, ([x, y]) => {
            const u = (x + y) / 2;
            const v = ((x - y) / 2) * m.v;
            return [u + v, u - v];
          }, { c: 'orange' });
          const t = tri(g, th);
          s.group(t.all).show(0.4);
          tag(g, '$\\alpha$', () => th.v, 'gold').show(0.4, { delay: 0.3 });
          s.at('line', -0.3);
          const diag = g.line([-0.82, -0.82], [0.82, 0.82], { c: 'green', w: 8 });
          diag.draw(0.9);
          s.at('fold');
          s.group(im.all).show(0.1);
          m.to(-1, 1.8);
          s.at('fold', 1.9);
          im.x.pulse(0.8, { by: 1.8 });
          im.y.pulse(0.8, { by: 1.8, delay: 0.9 });
          s.at('new', 0.4);
          tag(g, '$\\tfrac{\\pi}{2}-\\alpha$', () => 90 - th.v, 'orange', 44, 22).show(0.4);
          s.at('swap');
          im.x.pulse(0.9, { by: 1.9 });
          t.x.pulse(0.9, { by: 1.9, delay: 0.8 });
          s.tex('\\sin(\\orange{\\tfrac{\\pi}{2}-\\alpha})=\\blue{\\cos\\alpha}', [965, 130], { size: 58 }).write(0.9, { delay: 1.6 });
          s.tex('\\cos(\\orange{\\tfrac{\\pi}{2}-\\alpha})=\\pink{\\sin\\alpha}', [965, 230], { size: 58 }).write(0.9, { delay: 3 });
          s.at('odd', 0.2);
          s.tex('\\tfrac{\\pi}{2}\\quad\\tfrac{3\\pi}{2}', [860, 370], { size: 60, c: 'green' }).show(0.4);
          s.label('换名', [1080, 370], { size: 46, c: 'green' }).show(0.4, { delay: 0.8 });
          th.to(8, 1.8);
          s.at('even', 0.2);
          s.tex('\\pi\\quad2\\pi', [860, 480], { size: 60, c: 'violet' }).show(0.4);
          s.label('不换名', [1080, 480], { size: 46, c: 'violet' }).show(0.4, { delay: 0.8 });
          th.to(33, 2, { delay: 0.6 });
        },
        ask: { q: '$\\cos(\\frac{\\pi}{2}+\\alpha)$ 等于什么？', options: ['$\\sin\\alpha$', '$-\\sin\\alpha$', '$-\\cos\\alpha$'], answer: 1, why: '名字换成正弦，这一步大多数人都会。符号是坑，下面把它画出来。' },
      },
      {
        title: '符号看谁的',
        say: '[turn]把三角形转一个直角：横的朝上了，竖的倒向了左边。名字换成正弦，没问题。[wrong]有人接着想，第二象限正弦是正的，所以填正号。错了！[look]题目求的是余弦，要看横坐标。[neg]点在左边，横坐标是负的，所以答案是负的{$\\sin\\alpha$|正弦阿尔法}。[any]这里的角也不必是锐角，拖到哪儿，两个数都一样。',
        draw(s) {
          const g = stage(s);
          const th = s.num(32, { min: 0, max: 360, step: 1, label: '角 $\\alpha$', fmt: (v) => `${Math.round(v)}°` });
          const w = s.num(0);
          s.at(0);
          g.show(0.3);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).show(0.3);
          const im = tri(g, th, ([x, y]) => [x * Math.cos(w.v) - y * Math.sin(w.v), x * Math.sin(w.v) + y * Math.cos(w.v)], { c: 'orange' });
          const t = tri(g, th);
          s.group(t.all).show(0.3);
          tag(g, '$\\alpha$', () => th.v, 'gold').show(0.3);
          const q = s.tex('\\cos(\\orange{\\tfrac{\\pi}{2}+\\alpha})=\\ ?', [965, 130], { size: 66 });
          q.show(0.5);
          s.at('turn', 0.3);
          s.group(im.all).show(0.1);
          w.to(PI / 2, 1.7);
          tag(g, '$\\tfrac{\\pi}{2}+\\alpha$', () => 90 + th.v, 'orange', 44, 22).show(0.4, { delay: 1.7 });
          s.at('turn', 2.4);
          im.x.pulse(0.8, { by: 1.7 });
          im.y.pulse(0.8, { by: 1.7, delay: 1 });
          s.at('wrong', 0.8);
          s.group(t.all).dim(0.3);
          const quad = g.poly([[0, 0], [0, 1.25], [-1.3, 1.25], [-1.3, 0]], { c: 'red', w: 0, fill: 0.14 });
          quad.show(0.4);
          const bad = s.tex('=+\\sin\\alpha', [965, 250], { size: 66, c: 'red' });
          bad.show(0.4, { delay: 1 });
          s.at('look', -0.7);
          const cross = s.line([850, 285], [1080, 215], { c: 'red', w: 7 });
          cross.draw(0.4);
          s.at('look', 0.2);
          quad.hide(0.4);
          s.group(t.all).undim(0.3);
          const down = g.line(() => at(90 + th.v), () => [at(90 + th.v)[0], 0], { c: 'dim', w: 3, dash: true });
          const foot = g.line([0, 0], () => [at(90 + th.v)[0], 0], { c: 'green', w: 11 });
          down.draw(0.5);
          foot.draw(0.6, { delay: 0.6 });
          s.at('neg');
          foot.pulse(0.9, { by: 1.7 });
          s.group(q, bad, cross).hide(0.4);
          s.tex('\\cos(\\orange{\\tfrac{\\pi}{2}+\\alpha})=\\pink{-\\sin\\alpha}', [975, 150], { size: 56 }).write(1, { delay: 0.3 });
          s.at('neg', 1.6);
          s.tex(() => `\\cos${Math.round(90 + th.v)}^\\circ=${f2(at(90 + th.v)[0])}`, [965, 320], { size: 58, c: 'green' }).show(0.4);
          s.tex(() => `-\\sin${Math.round(th.v)}^\\circ=${f2(-Math.sin(rad(th.v)))}`, [965, 420], { size: 58, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('any');
          th.to(200, 3);
          th.to(320, 2.4, { delay: 3.2 });
        },
      },
      {
        title: '回到 2010 度',
        say: '再看 2010 度。[five]扔掉五整圈，剩 210 度。[split]210 等于 180 加 30，[half]就是把 30 度转半圈。[val]高度一样，方向朝下，答案是负的二分之一。[end2]角再大，也只是圆上的一个点。翻一翻，转一转，就回到你会背的那个角。',
        draw(s) {
          const g = stage(s);
          const th = s.num(2010);
          const w = s.num(0, { min: 0, max: 180, step: 1, label: '把 30° 转过', fmt: (v) => `${Math.round(v)}°` });
          const k = s.num(30);
          s.at(0);
          g.show(0.3);
          g.circle([0, 0], 1, { c: 'violet', w: 4 }).show(0.3);
          const ray = g.line([0, 0], () => at(th.v), { c: 'dim', w: 4 });
          const coil = g.path(() => range(241).map((i) => at((th.v * i) / 240, 0.18 + (0.66 * i * th.v) / 240 / 2010)), { c: 'orange', w: 4 });
          s.group(ray, coil).draw(0.9);
          g.dot(() => at(210), { c: 'orange', r: 13 }).pop(0.4, { delay: 0.6 });
          const e = [
            s.tex('\\sin2010^\\circ', [965, 120], { size: 66 }),
            s.tex('=\\sin\\orange{210^\\circ}', [965, 235], { size: 66 }),
            s.tex('=\\sin(180^\\circ+\\gold{30^\\circ})', [965, 350], { size: 62 }),
            s.tex('=-\\gold{\\sin30^\\circ}=\\pink{-\\tfrac12}', [965, 475], { size: 66 }),
          ];
          e[0].show(0.5, { delay: 0.3 });
          s.at('five');
          th.to(210, 1.7);
          e[1].write(0.7, { delay: 1.2 });
          s.at('split');
          coil.hide(0.5);
          const im = tri(g, k, ([x, y]) => {
            const a = rad(w.v);
            return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
          }, { c: 'gold' });
          const home = tri(g, k, (p) => p, { c: 'gold', fill: 0.08, w: 5 });
          s.group(home.all).show(0.4);
          tag(g, '$30^\\circ$', 30, 'gold', 30, 18).show(0.4);
          e[2].write(0.8, { delay: 0.4 });
          s.at('half');
          s.group(home.all).dim(0.35);
          s.group(im.all).show(0.1);
          w.to(180, 1.5);
          s.at('val');
          im.y.pulse(1, { by: 1.9 });
          e[3].write(1.1, { delay: 0.6 });
          s.at('end2');
          s.group(e.slice(0, 3)).dim(0.4);
          e[3].pulse(0.9, { by: 1.12 });
          s.at('end2', 2.4);
          w.to(0, 1.3);
          w.to(180, 1.3, { delay: 1.8 });
        },
      },
    ],
  };
};
