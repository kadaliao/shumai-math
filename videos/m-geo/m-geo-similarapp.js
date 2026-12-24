// 相似的应用与位似
// 核心画面：太阳一动，竿影和树影一起伸缩，算出来的树高却始终是 6 米
export default ({ PI, range, lerp }) => {
  const GY = 560; // 地面
  const U = 58; // 1 米的像素数
  const TX = 230; // 大树
  const PX = 930; // 竿子
  const H = 6; // 树高
  const M = '米';
  /** 太阳下的一棵树和一根竿。r 是影长与物高的比 */
  const yard = (s, r) => {
    const top = [TX, GY - H * U];
    const dir = () => {
      const L = Math.hypot(r.v, 1);
      return [r.v / L, 1 / L];
    };
    const sunAt = () => [top[0] - 168 * dir()[0], top[1] - 168 * dir()[1]];
    const tri = (y0, y1, w) => s.poly([[TX, y0], [TX + w, y1], [TX - w, y1]], { c: 'green', fill: 0.35, w: 3 });
    const tree = [s.line([TX, GY], [TX, GY - 60], { c: 'orange', w: 18 }), tri(GY - 190, GY - 40, 92), tri(GY - 275, GY - 140, 74), tri(top[1], GY - 225, 54)];
    const ptop = [PX, GY - U];
    return {
      ground: s.line([40, GY], [1240, GY], { c: 'dim', w: 4 }),
      sun: s.icon('☀️', sunAt, { size: 92 }),
      tree,
      ray: s.line(sunAt, () => [TX + H * U * r.v, GY], { c: 'gold', w: 3.5, dash: true }),
      sh: s.line([TX, GY + 5], () => [TX + H * U * r.v, GY + 5], { c: 'blue', w: 13 }),
      shl: s.label(() => `${+(H * r.v).toFixed(1)} ${M}`, () => [TX + (H * U * r.v) / 2, GY + 42], { size: 40, c: 'blue' }),
      pole: s.line([PX, GY], ptop, { c: 'pink', w: 11 }),
      polel: s.label(`1 ${M}`, [PX - 14, GY - U / 2], { size: 38, c: 'pink', dir: 'left', gap: 8 }),
      pray: s.line(() => [ptop[0] - 44 * dir()[0], ptop[1] - 44 * dir()[1]], () => [PX + U * r.v, GY], { c: 'gold', w: 3.5, dash: true }),
      psh: s.line([PX, GY + 5], () => [PX + U * r.v, GY + 5], { c: 'blue', w: 13 }),
      pshl: s.label(() => `${+r.v.toFixed(2)} ${M}`, () => [PX + (U * r.v) / 2, GY + 42], { size: 40, c: 'blue' }),
      t1: s.poly(() => [[TX, GY], top, [TX + H * U * r.v, GY]], { c: 'gold', fill: 0.2, w: 4 }),
      t2: s.poly(() => [[PX, GY], ptop, [PX + U * r.v, GY]], { c: 'gold', fill: 0.4, w: 4 }),
      brace: s.brace([TX - 96, GY], [TX - 96, top[1]], { c: 'ink', side: 1, off: 0, h: 20, label: '?', lab: { size: 56 }, lgap: 20 }),
    };
  };
  // 字母 F，用来看清楚正反
  const F = [[0, 0], [0.3, 0], [0.3, 0.7], [0.8, 0.7], [0.8, 1], [0.3, 1], [0.3, 1.4], [1, 1.4], [1, 1.7], [0, 1.7]];

  return {
    scenes: [
      {
        title: '会伸缩的尺子',
        say: '这棵大树有多高？树顶够不着，[sh]影子倒是老老实实躺在地上，随便量。[move]可是太阳一动，影子就跟着变，早晨长，中午短。[rub]一把会伸缩的尺子，怎么用？[pole]别急，在旁边立一根 1 米的竿子，[half]量一量，它的影子现在是半米。',
        draw(s) {
          const r = s.num(1.45);
          const y = yard(s, r);
          s.at(0).group(y.ground).draw(0.5);
          s.group(y.tree).show(0.5, { gap: 0.12 });
          s.at(1).group(y.brace).draw(0.7);
          s.at(1.4).group(y.sun).pop();
          s.at('sh', -0.2);
          y.ray.draw(0.7);
          y.sh.draw(0.8, { delay: 0.5 });
          s.at('move');
          r.to(0.45, 2.4);
          s.at('rub', -0.2);
          r.to(1.3, 1.3);
          s.wait(1.4);
          r.to(0.5, 1.3);
          s.at('pole');
          y.pole.draw(0.6);
          y.polel.show(0.4, { delay: 0.4 });
          s.at('half', -0.5);
          y.pray.draw(0.5);
          y.psh.draw(0.5, { delay: 0.3 });
          s.at('half', 0.4);
          y.pshl.show();
          y.psh.pulse(0.9, { by: 1.6, delay: 0.3 });
        },
        ask: { q: '过了一会儿，竿影从 0.5 米变成 1 米，长了 0.5 米。树影会怎样？', options: ['也长 0.5 米', '也变成原来的 2 倍'], answer: 1, why: '同一束阳光，斜的程度一样。东西越高，影子变得越多，一起变的是倍数，不是米数。' },
      },
      {
        title: '树高藏在比里',
        say: ['竿影变成 2 倍，[two]树影也变成 2 倍。为什么总是同步？[par]太阳光一条条互相平行，竿子和影子、大树和影子，[tri]是两个相似的直角三角形。', '[r15]所以竿影是竿高的 1.5 倍时，树影也是树高的 1.5 倍。[calc]量出树影 9 米，9 除以 1.5，[six]树高 6 米！[slide]太阳再怎么走，算出来都是 6。'],
        draw(s) {
          const r = s.num(0.5, { min: 0.4, max: 1.6, step: 0.05, label: '竿影', fmt: (v) => `${v.toFixed(2)} 米` });
          const y = yard(s, r);
          s.at(0).group(y.ground, y.tree, y.brace, y.sun, y.ray, y.sh, y.pole, y.polel, y.pray, y.psh, y.pshl).show(0.3);
          s.at(0.6);
          r.to(1, 1.4);
          s.at('two');
          y.shl.show();
          s.group(y.sh, y.psh).pulse(0.9, { by: 1.7 });
          s.at('par');
          s.group(y.ray, y.pray).signal(1, { gap: 0.2 });
          const more = [380, 560, 1080].map((x) => s.line(() => {
            const d = [r.v, 1];
            const k = 200;
            return [x - d[0] * k, GY - k * 1];
          }, [x, GY], { c: 'gold', w: 2.5, dash: true, a: 0.5 }));
          s.group(more).draw(0.7, { gap: 0.15 });
          s.at('tri').group(more).hide(0.4);
          s.group(y.t1, y.t2).draw(0.8, { gap: 0.3 });
          s.at('r15', -0.3);
          r.to(1.5, 1.2);
          const f1 = s.label(() => `竿影 ÷ 竿高 = ${+r.v.toFixed(2)}`, [960, 90], { size: 42, c: 'pink' });
          const f2 = s.label(() => `树影 ÷ 树高 = ${+r.v.toFixed(2)}`, [960, 160], { size: 42, c: 'green' });
          s.at('r15', 0.5);
          f1.show();
          f2.show(0.5, { delay: 1.3 });
          s.at('calc');
          y.sh.pulse(0.8, { by: 1.6 });
          const f3 = s.label(() => `${+(H * r.v).toFixed(1)} ÷ ${+r.v.toFixed(2)} = **6** 米`, [960, 270], { size: 60, c: 'gold' });
          f3.write(1.2);
          s.at('six', 0.3);
          y.brace.label.set('6', 0.3, { c: 'gold' });
          y.brace.pulse(0.9, { by: 1.8 });
          s.at('slide');
          r.to(0.6, 1.5);
          s.wait(1.7);
          r.to(1.5, 1.5);
        },
      },
      {
        title: '路灯下不灵了',
        say: '夜里，换成路灯行不行？[two]两个人一样高，[near]离灯近的，影子短；[far]离灯远的，影子长。[why]灯光是从一点散开的，不平行，不能再拿影子直接去比。[walk]同一个人越走越远，影子就越拖越长。所以量之前先问一句：光，是从哪儿来的？',
        draw(s) {
          const u = 52;
          const X0 = 110;
          const g0 = 570;
          const L = [X0, g0 - 8 * u];
          const d = s.num(12, { min: 7, max: 16, step: 1, label: '离灯多远', fmt: (v) => `${v} 米` });
          s.at(0).group(s.line([40, g0], [1240, g0], { c: 'dim', w: 4 }), s.line([X0, g0], L, { c: 'dim', w: 9 })).draw(0.5);
          const lamp = s.dot(L, { c: 'gold', r: 20 });
          s.at(0.5);
          lamp.pop();
          s.at(0.9);
          const one = (dist, c) => {
            const x = () => X0 + dist() * u;
            const tip = () => [X0 + dist() * 1.25 * u, g0];
            return {
              cone: s.poly(() => [L, tip(), [x(), g0], [x(), g0 - 1.6 * u]], { c: 'gold', w: 0, fill: 0.1 }),
              ray: s.line(L, tip, { c: 'gold', w: 3, dash: true }),
              sh: s.line(() => [x(), g0 + 5], () => [tip()[0], g0 + 5], { c: 'blue', w: 13 }),
              man: s.person(() => [x(), g0], { h: 1.6 * u, c, walk: () => dist() * u }),
              lab: s.label(() => `${+(dist() / 4).toFixed(2)} 米`, () => [x() + (dist() * u) / 8, g0 + 44], { size: 40, c: 'blue' }),
            };
          };
          const a = one(() => 4, 'pink');
          const b = one(() => d.v, 'green');
          s.at('two');
          s.group(a.man, b.man).pop(0.5, { gap: 0.35 });
          const lv = s.line([X0 + 3.2 * u, g0 - 1.6 * u], [X0 + 13 * u, g0 - 1.6 * u], { c: 'ink', w: 2.5, dash: true });
          lv.draw(0.7, { delay: 0.8 });
          s.at('near');
          lv.hide(0.4);
          a.ray.draw(0.6);
          a.sh.draw(0.5, { delay: 0.4 });
          a.lab.show(0.4, { delay: 0.7 });
          s.at('far');
          b.ray.draw(0.6);
          b.sh.draw(0.5, { delay: 0.4 });
          b.lab.show(0.4, { delay: 0.7 });
          s.at('why');
          const fan = range(9).map((i) => {
            const t = lerp(-0.12, 1.3, i / 8);
            return s.line(L, [L[0] + 330 * Math.cos(t), L[1] + 330 * Math.sin(t)], { c: 'gold', w: 3 });
          });
          s.group(fan).draw(0.6, { gap: 0.08 });
          lamp.pulse(1, { by: 1.6 });
          s.group(fan).hide(0.5, { delay: 2.2 });
          s.at('walk');
          b.cone.show(0.4);
          d.to(7, 1.2);
          s.wait(1.4);
          d.to(16, 3.2, { ease: 'lin' });
        },
      },
      {
        title: '从一点放大',
        say: '一点散开的光，也有大用处。[film]胶片上有个小小的 F，[ray]灯光从 O 点射出，穿过它的每个角，[big]投出一个大大的 F。[line]O 点、小图上的点、大图上的点，总在一条直线上，[k]幕布拉远，图形就更大，[par]可是每条边都和原来平行。这样的放大，叫位似，O 就是位似中心。',
        draw(s) {
          const g = s.plane({ x: [-0.7, 9.1], y: [-2.35, 3.35], box: [20, 26, 1240, 600], axes: false });
          const k = s.num(1, { min: 1.4, max: 3, step: 0.05, label: '放大', fmt: (v) => `${v.toFixed(2)} 倍` });
          const at = ([x, y]) => [1.75 + x, -0.7 + y];
          const O = [0, 0];
          const lamp = g.dot(O, { r: 16, c: 'gold' });
          s.at(0);
          lamp.pop();
          g.label('$O$', O, { dir: 'down', size: 44, c: 'gold', gap: 20 }).show(0.4, { delay: 0.3 });
          const keys = [0, 1, 7, 8, 9];
          const rays = keys.map((i) => g.line(O, () => at(F[i]).map((v) => v * Math.max(1, k.v)), { c: 'gold', w: 3 }));
          const big = g.poly(() => F.map((p) => at(p).map((v) => v * k.v)), { c: 'pink', fill: 0.32, w: 5 });
          const small = g.poly(F.map(at), { c: 'green', fill: 0.5, w: 4 });
          s.at('film');
          small.pop();
          s.at('ray').group(rays).draw(0.6, { gap: 0.12 });
          s.at('big', -0.2);
          big.show(0.3);
          k.to(2.4, 1.5);
          s.at('line');
          const dots = keys.flatMap((i) => [g.dot(at(F[i]), { r: 7, c: 'ink' }), g.dot(() => at(F[i]).map((v) => v * k.v), { r: 9, c: 'ink' })]);
          s.group(dots).pop(0.3, { gap: 0.06 });
          s.group(rays).signal(1, { gap: 0.25, c: 'ink' });
          s.at('k');
          k.to(3, 1.3);
          const num = s.label(() => `边长 ×${k.v.toFixed(1)}　面积 ×${(Math.round(k.v * 10) ** 2 / 100).toFixed(1)}`, [330, 82], { size: 42 });
          num.show();
          s.at('par');
          const sides = [[9, 0], [8, 9], [2, 3]];
          sides.forEach(([i, j], n) => {
            s.group(g.line(at(F[i]), at(F[j]), { c: 'blue', w: 8 }), g.line(() => at(F[i]).map((v) => v * k.v), () => at(F[j]).map((v) => v * k.v), { c: 'blue', w: 10 })).draw(0.5, { delay: n * 0.6 });
          });
          s.wait(2.4);
          k.to(1.8, 1.2);
          s.wait(1.4);
          k.to(2.6, 1.2);
        },
        ask: { q: '如果光线穿过 O 点，继续往前走，在另一边也投出一个像，它会是什么样？', options: ['和原来一样正', '上下颠倒，左右也颠倒', '只有上下颠倒'], answer: 1, why: '高处的光穿过一点会跑到低处，左边的光会跑到右边，两个方向一起反过来。' },
      },
      {
        title: '穿过去，倒过来',
        say: '让光线穿过 O，走到另一边。[thru]高处的跑到低处，右边的跑到左边，[flip]F 整个转了半圈，照相机里的像就是这样倒着的。[xy]把 O 放在原点，点 P 的坐标是 2 和 1。[pos]同侧放大 2 倍，两个坐标都乘 2；[neg]异侧放大 2 倍，都乘负 2。所以位似图形，两边各有一个。',
        draw(s) {
          const g = s.plane({ x: [-6.6, 6.6], y: [-3.05, 3.05], box: [30, 22, 1220, 604], xl: 'x', yl: 'y', xstep: 1, ystep: 1, ticks: false, equal: true });
          const k = s.num(-0.02, { min: -2.4, max: -0.5, step: 0.1, label: '异侧的倍数', fmt: (v) => `−${Math.abs(v).toFixed(1)}` });
          const at = ([x, y]) => [1 + x, -0.7 + y];
          const O = [0, 0];
          const lamp = g.dot(O, { r: 12, c: 'gold' });
          const small = g.poly(F.map(at), { c: 'green', fill: 0.5, w: 4 });
          s.at(0).group(lamp, small).show(0.4);
          const keys = [0, 1, 7, 8];
          const rays = keys.map((i) => g.line(at(F[i]), () => at(F[i]).map((v) => v * k.v), { c: 'gold', w: 3 }));
          const inv = g.poly(() => F.map((p) => at(p).map((v) => v * k.v)), { c: 'pink', fill: 0.32, w: 5 });
          s.at(0.6).group(rays, inv).show(0.3);
          s.at('thru', -0.4);
          k.to(-1.5, 2.2);
          s.at('flip');
          inv.pulse(0.9, { by: 1.8 });
          k.to(-2, 1.4);
          s.at('xy').group(rays, small, inv).dim(0.22);
          g.show(0.5);
          const P = g.dot([2, 1], { r: 12, c: 'green' });
          P.pop();
          g.label('$P(2,\\,1)$', [2, 1], { dir: 'dr', size: 38, c: 'green', gap: 6 }).show();
          s.at('pos');
          const l1 = g.line([2, 1], [4, 2], { c: 'blue', w: 5 });
          const l0 = g.line(O, [2, 1], { c: 'green', w: 5 });
          l0.draw(0.5);
          l1.draw(0.6, { delay: 0.4 });
          g.dot([4, 2], { r: 12, c: 'blue' }).pop(0.4, { delay: 0.9 });
          g.label('$(4,\\,2)$', [4, 2], { dir: 'up', size: 42, c: 'blue', gap: 12 }).show(0.4, { delay: 0.9 });
          s.at('neg');
          const Q = () => [2 * k.v, k.v];
          g.line(O, Q, { c: 'pink', w: 5 }).draw(0.8);
          g.dot(Q, { r: 12, c: 'pink' }).pop(0.4, { delay: 0.7 });
          const f = (v) => String(+v.toFixed(1)).replace('-', '-');
          g.label(() => `$(${f(2 * k.v)},\\,${f(k.v)})$`, Q, { dir: 'down', size: 42, c: 'pink', gap: 12 }).show(0.4, { delay: 0.7 });
          s.wait(2);
          s.group(inv, small).undim(0.5);
          s.group(rays).dim(0.6, 0.5);
        },
      },
      {
        title: '一根木棍量金字塔',
        say: '相传两千多年前，泰勒斯就这样，用一根木棍量出了金字塔。[stick]量木棍和它的影子，[pyr]再量塔的影子，从塔底正中算起，[same]两个三角形一样斜，一比就出来了。[bye]够不着的，换成够得着的，这就是相似的本事。',
        draw(s) {
          const g0 = 545;
          const X = 400;
          const h = 330;
          const half = 259; // 胡夫金字塔高约 147 米，底边一半约 115 米
          const r = 1.45;
          s.at(0);
          s.line([40, g0], [1240, g0], { c: 'dim', w: 4 }).draw(0.5);
          const pyr = s.poly([[X - half, g0], [X, g0 - h], [X + half, g0]], { c: 'gold', fill: 0.22, w: 5 });
          pyr.draw(1);
          s.icon('☀️', [X - r * 115, g0 - h - 115], { size: 84 }).pop(0.5, { delay: 0.8 });
          const px = 990;
          const ph = 110;
          s.at('stick');
          s.line([px, g0], [px, g0 - ph], { c: 'pink', w: 11 }).draw(0.5);
          s.line([px - r * 60, g0 - ph - 60], [px + ph * r, g0], { c: 'gold', w: 3.5, dash: true }).draw(0.6, { delay: 0.4 });
          const s1 = s.line([px, g0 + 5], [px + ph * r, g0 + 5], { c: 'blue', w: 13 });
          s1.draw(0.6, { delay: 0.7 });
          s.at('pyr');
          s.line([X, g0], [X, g0 - h], { c: 'pink', w: 6, dash: true }).draw(0.7);
          s.line([X - r * 80, g0 - h - 80], [X + h * r, g0], { c: 'gold', w: 3.5, dash: true }).draw(0.8, { delay: 0.4 });
          const s2 = s.line([X, g0 + 5], [X + h * r, g0 + 5], { c: 'blue', w: 13 });
          s2.draw(0.8, { delay: 0.8 });
          s.dot([X, g0 + 5], { r: 9, c: 'ink' }).pop(0.4, { delay: 0.7 });
          s.at('same');
          const t1 = s.poly([[X, g0], [X, g0 - h], [X + h * r, g0]], { c: 'green', fill: 0.3, w: 5 });
          const t2 = s.poly([[px, g0], [px, g0 - ph], [px + ph * r, g0]], { c: 'green', fill: 0.5, w: 5 });
          t2.draw(0.7);
          t1.draw(0.9, { delay: 0.5 });
          s.at('bye');
          // 小三角形放大，正好盖住大三角形
          const m = s.num(0);
          const fly = s.poly(() => {
            const k = lerp(1, h / ph, m.v);
            const x = lerp(px, X, m.v);
            return [[x, g0], [x, g0 - ph * k], [x + ph * r * k, g0]];
          }, { c: 'pink', fill: 0.3, w: 5 });
          fly.show(0.2);
          m.to(1, 2.2, { delay: 0.3 });
          s.wait(2.6).group(fly, t1).pulse(0.9, { by: 1.8 });
        },
      },
    ],
  };
};
