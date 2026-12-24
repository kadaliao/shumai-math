// 有理数、数轴与绝对值
// 核心画面：0 处立一面镜子，每个数和它的相反数隔镜相望；绝对值是拴在 0 上的那根绳子有多长
export default ({ PI, range, lerp }) => {
  const minus = (v) => String(+v.toFixed(1)).replace('-', '−');

  // 镜子：右边走一个人，左边是他的影子。a 是人站的位置
  const mirror = (s, a, d) => {
    const n = s.numline({ x: [-5, 5], at: [140, 470, 1000], step: 1, size: 32 });
    const glass = s.rect(632, 110, 16, 360, { c: 'violet', fill: 0.35, w: 3 });
    const X = (v) => 640 + v * 100;
    const walk = () => a.v * 100;
    const img = s.person(() => [X(-a.v), 466], { h: 190, c: 'violet', walk: () => -walk(), flip: true });
    const me = s.person(() => [X(a.v), 466], { h: 190, c: 'gold', walk });
    const la = s.label(() => `$a=${+a.v.toFixed(1)}$`, () => [X(a.v), 215], { size: 46, c: 'gold', bg: true });
    const lb = s.label(() => `$-a=${+(-a.v).toFixed(1) || 0}$`, () => [X(-a.v), Math.abs(a.v) < 1.3 ? 130 : 215], { size: 46, c: 'violet', bg: true });
    const da = s.line(() => [X(0), 565], () => [X(a.v), 565], { c: 'gold', w: 6 });
    const db = s.line(() => [X(0), 565], () => [X(-a.v), 565], { c: 'violet', w: 6 });
    s.at(0);
    n.draw(d);
    glass.show(d);
    return { n, glass, img, me, la, lb, da, db };
  };

  return {
    scenes: [
      {
        title: '同一天的两座城',
        say: '冬天的同一天，[hb]哈尔滨零下 18 度，[hk]海口零上 18 度。[same]数字一模一样，差的却是一整件羽绒服。[turn]把温度计放倒，0 度摆在中间，[axis]它就成了一条数轴。[q]那么，负 3 和负 18，哪个数更大？',
        draw(s) {
          const m = s.num(0); // 0：两支竖着的温度计；1：合成一条横着的数轴
          const level = [s.num(-21), s.num(-21)];
          const at = (side) => (v, off = 0) => {
            const q = m.v;
            const ph = (PI / 2) * (1 - q);
            const u = lerp(12.2, 26, q);
            return [lerp(640 + side * 250, 640, q) + v * u * Math.cos(ph) + off * Math.sin(ph), lerp(322, 330, q) - v * u * Math.sin(ph) + off * Math.cos(ph)];
          };
          const tube = (side, i, col) => s.custom((ctx, { c }) => {
            const G = at(side);
            const q = m.v;
            const seg = (a, b, w, style) => {
              ctx.strokeStyle = style;
              ctx.lineWidth = w;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(...a);
              ctx.lineTo(...b);
              ctx.stroke();
            };
            seg(G(-21), G(21), lerp(40, 4, q), c('faint', lerp(0.5, 1, q)));
            if (q < 0.98) {
              seg(G(-21), G(21), lerp(30, 0.1, q), c('bg', 1));
              seg(G(-21), G(level[i].v), lerp(20, 0.1, q), c(col, 1 - q));
              ctx.fillStyle = c(col, 1 - q);
              ctx.beginPath();
              ctx.arc(...G(-21.4), lerp(27, 0.1, q), 0, 7);
              ctx.fill();
            }
            for (const v of range(-20, 21, 5)) seg(G(v, lerp(28, -9, q)), G(v, lerp(v % 10 ? 40 : 48, 9, q)), 3, c('dim', 0.9));
          });
          const L = tube(-1, 0, 'blue');
          const R = tube(1, 1, 'orange');
          const nums = (side) => range(-20, 21, 10).map((v) => s.label(`$${v}$`, () => at(side)(v, lerp(84, 36, m.v)), { size: 30, c: 'dim' }));
          const nl = nums(-1);
          const nr = nums(1);
          s.at(0).group(L, R, nl, nr).show(0.5);
          s.at('hb');
          level[0].to(-18, 0.9);
          const spot = (side, v) => () => {
            const p = at(side)(v);
            return [p[0] - 135 * (1 - m.v), p[1] - 92 * m.v];
          };
          const a = s.label('哈尔滨\n$-18^\\circ\\mathrm C$', spot(-1, -18), { size: 42, c: 'blue', align: 'center' });
          a.show(0.5, { delay: 0.3 });
          s.at('hk');
          level[1].to(18, 1.2);
          const b = s.label('海口\n$18^\\circ\\mathrm C$', spot(1, 18), { size: 42, c: 'orange', align: 'center' });
          b.show(0.5, { delay: 0.5 });
          s.at('same').group(a, b).pulse(0.8, { by: 1.2 });
          s.at('turn').group(nl).hide(0.3);
          m.to(1, 1.8);
          s.at('turn', 1.9);
          L.hide(0.2);
          const da = s.dot(() => at(0)(-18), { c: 'blue', r: 13 });
          const db = s.dot(() => at(0)(18), { c: 'orange', r: 13 });
          s.group(da, db).pop(0.4);
          s.at('axis', 0.3);
          s.arrow([1186, 330], [1214, 330], { c: 'dim', w: 4 }).show(0.3);
          R.pulse(0.5);
          s.at('q');
          const dc = s.dot(() => at(0)(-3), { c: 'blue', r: 13 });
          dc.pop();
          s.label('$-3$', () => [at(0)(-3)[0], 262], { size: 46, c: 'blue' }).show();
          const q = s.label('$-3$ 和 $-18$，谁大？', [640, 510], { size: 56 });
          q.pop(0.5, { delay: 0.5 });
          s.group(da, dc).pulse(0.8, { by: 1.6, delay: 1 });
        },
        ask: { q: '$-3$ 和 $-18$，哪个数更大？', options: ['$-18$ 更大，因为 18 比 3 大', '$-3$ 更大'], answer: 1, why: '零下 3 度比零下 18 度暖和。负数越往左越冷，也越小，我们走一遍就明白了。' },
      },
      {
        title: '往左走，越来越小',
        say: '在数轴上，[rule]越往右越大，越往左越小。我们从右往左走一趟：[g3]18 度，走到 3 度，[g0]走到 0 度；[m3]零下 3 度，还能忍，[m18]零下 18 度，冻僵了。[so]负 18 更靠左，所以它更小。',
        draw(s) {
          const v = s.num(18, { min: -20, max: 20, step: 1, label: '位置', fmt: (x) => minus(Math.round(x)) });
          const band = s.custom((ctx, { c, p }) => {
            const g = ctx.createLinearGradient(120, 0, 1160, 0);
            g.addColorStop(0, c('blue', 0.95));
            g.addColorStop(0.5, c('dim', 0.5));
            g.addColorStop(1, c('orange', 0.95));
            ctx.fillStyle = g;
            ctx.fillRect(120, 384, 1040 * p, 10);
          });
          const n = s.numline({ x: [-20, 20], at: [120, 389, 1040], step: 5, size: 32 });
          s.at(0);
          band.draw(0.8);
          n.draw(0.8);
          const me = s.person(() => [640 + v.v * 26, 380], { h: 150, c: 'gold', walk: () => (18 - v.v) * 26, flip: true });
          const tag = s.label(() => `$${Math.round(v.v)}^\\circ\\mathrm C$`, () => [640 + v.v * 26, 185], { size: 54, c: 'gold' });
          s.at(0.4).group(me, tag).show();
          s.at('rule');
          const big = s.arrow([700, 530], [1110, 530], { c: 'orange', w: 6 });
          const small = s.arrow([580, 530], [170, 530], { c: 'blue', w: 6 });
          big.draw(0.8);
          s.label('越来越大', [905, 575], { size: 38, c: 'orange' }).show(0.5, { delay: 0.3 });
          s.at('rule', 1.3);
          small.draw(0.8);
          s.label('越来越小', [375, 575], { size: 38, c: 'blue' }).show(0.5, { delay: 0.3 });
          const mark = (x, c) => n.dot([x, 0], { c, r: 12 }).pop(0.4);
          s.at('g3', -0.2);
          mark(18, 'orange');
          v.to(3, 1.7);
          s.wait(1.7);
          mark(3, 'orange');
          s.at('g0');
          v.to(0, 0.7);
          s.wait(0.7);
          mark(0, 'ink');
          s.at('m3');
          v.to(-3, 0.7);
          s.wait(0.7);
          mark(-3, 'blue');
          s.at('m18');
          v.to(-18, 1.8);
          s.wait(1.8);
          mark(-18, 'blue');
          s.at('so', 0.3);
          const t = s.tex('-18<-3', [640, 90], { size: 84, c: 'blue' });
          t.pop();
          t.pulse(0.8, { by: 1.12, delay: 1 });
        },
      },
      {
        title: '每个数都有位置',
        say: '两个整数之间，也住着数。[half]二又二分之一，在 2 和 3 的正中间；[neg]负 1.5，就在负 1 和负 2 的正中间；[third]三分之一，把一格分成三份就找到。[all]整数和分数，合起来叫有理数，[each]每一个都有自己的位置。',
        draw(s) {
          const n = s.numline({ x: [-3, 3], at: [140, 380, 1000], step: 1, size: 38 });
          s.at(0);
          n.draw(0.8);
          const drop = (x, name, y = 118) => {
            const h = s.num(250);
            const d = n.dot(() => [x, h.v], { c: 'pink', r: 13 });
            d.show(0.2);
            h.to(0, 0.7);
            n.label(name, [x, y], { size: 52, c: 'pink' }).show(0.4, { delay: 0.6 });
          };
          const gapOf = (a, b) => n.interval(a, b, { c: 'gold', open: 'lr', dy: 0, w: 7 });
          s.at('half', -0.3);
          const g1 = gapOf(2, 3);
          g1.show(0.4);
          s.at('half', 0.2);
          drop(2.5, '$2\\frac12$');
          s.at('neg', -0.1);
          g1.hide(0.3);
          const g2 = gapOf(-2, -1);
          g2.show(0.4);
          s.at('neg', 0.4);
          drop(-1.5, '$-1.5=-\\frac32$');
          s.at('third');
          g2.hide(0.3);
          const g3 = gapOf(0, 1);
          g3.show(0.4);
          const cuts = [1 / 3, 2 / 3].map((x) => n.line([x, -18], [x, 18], { c: 'gold', w: 5 }));
          s.group(cuts).draw(0.3, { gap: 0.25 });
          s.at('third', 1.2);
          drop(1 / 3, '$\\frac13$');
          s.at('all');
          s.group(g3, cuts).hide(0.3);
          const ints = range(-3, 4).map((x) => n.dot([x, 0], { c: 'green', r: 13 }));
          s.group(ints).pop(0.35, { gap: 0.07 });
          s.label('$\\green{\\text{整数}}+\\pink{\\text{分数}}=\\text{有理数}$', [640, 110], { size: 62 }).write(1.2, { delay: 0.6 });
          s.at('each');
          s.group(range(-2.75, 3, 0.25).filter((x) => x % 1 && Math.abs(x - 2.5) > 0.1 && Math.abs(x + 1.5) > 0.1 && Math.abs(x - 0.4) > 0.2).map((x) => n.dot([x, 0], { c: 'pink', r: 6 }))).pop(0.3, { gap: 0.05 });
        },
      },
      {
        title: '0 处一面镜子',
        say: '现在，在 0 的位置立一面镜子。[me]一个人站在 3，[img]镜子里，他的影子站在负 3。[far]他走远，影子也走远；[near]他走近，影子也走近。[eq]到镜子的距离，永远一样。[name]这样的一对数，互为相反数。a 的相反数，记作负 a。[q]那么，负 a 一定是负数吗？',
        draw(s) {
          const a = s.num(3, { min: 0, max: 5, step: 0.5, label: '人的位置 $a$', fmt: (x) => minus(x) });
          const { me, img, la, lb, da, db, glass } = mirror(s, a, 0.8);
          s.at('me', -0.2);
          me.show();
          la.show();
          s.at('img');
          img.show(0.8);
          lb.show(0.6, { delay: 0.2 });
          glass.pulse(0.8, { by: 2 });
          s.at('far');
          a.to(4.5, 1.2);
          s.at('near');
          a.to(1.5, 1.4);
          s.at('eq', -0.1);
          s.group(da, db).draw(0.8);
          s.wait(0.8);
          a.to(3.5, 1.2);
          s.at('name', 0.2);
          s.group(la, lb).pulse(0.8, { by: 1.25 });
          s.at('q');
          lb.pulse(0.9, { by: 1.4 });
          glass.pulse(0.9, { by: 2 });
        },
        ask: { q: '$-a$ 一定是负数吗？', options: ['一定是，前面带着负号', '不一定'], answer: 1, why: '$a$ 前面没有写负号，不等于 $a$ 就是正数。让这个人穿过镜子试试看。' },
      },
      {
        title: '穿过镜子',
        say: '让他穿过镜子，[cross]走到左边的负 2。影子呢？[flip]跑到右边来了，站在 2。[so]a 是负 2，负 a 就是 2，是正数！[two]负号的意思，不是“变成负的”，而是“照一下镜子”。[zero]只有 0 站在镜面上，它的相反数，就是它自己。',
        draw(s) {
          const a = s.num(3, { min: -5, max: 5, step: 0.5, label: '人的位置 $a$', fmt: (x) => minus(x) });
          const { me, img, la, lb, da, db, glass } = mirror(s, a, 0.01);
          s.at(0).group(me, img, la, lb, da, db).show(0.3);
          s.at('cross', -0.6);
          a.to(-2, 2.2);
          s.at('flip', 0.6).group(img, lb).pulse(0.9, { by: 1.35 });
          s.at('so', 0.3);
          const f = s.tex('-(\\gold{-2})=\\violet{2}', [1035, 80], { size: 66 });
          f.write(1);
          s.at('two', 1);
          glass.pulse(0.9, { by: 2.4 });
          s.at('two', 1.4);
          a.to(-3.5, 1.2);
          s.wait(1.2);
          f.hide(0.3);
          s.at('zero', -0.2);
          a.to(0, 1.4);
          s.wait(1.4);
          glass.pulse(0.9, { by: 2.2 });
        },
      },
      {
        title: '拴在 0 上的绳子',
        say: '再换一样东西。在 0 处钉个桩，[rope]拴一根绳子，拉到 3，绳长是 3。[swing]把它甩到左边，落在负 3，绳长还是 3。[abs]这个长度，叫绝对值，它不分左右。[len]拉长、缩短，[zero]最短就是 0，绝不会是负的。[back]反过来，绳长是 3，[both]另一头可能在左，也可能在右，两个答案。',
        draw(s) {
          const n = s.numline({ x: [-5, 5], at: [140, 470, 1000], step: 1, size: 34 });
          s.at(0);
          n.draw(0.8);
          const x = s.num(0, { min: -5, max: 5, step: 0.5, label: '绳子的另一头 $x$', fmt: (v) => minus(v) });
          const th = s.num(0);
          const E = () => [640 + x.v * 100 * Math.cos(th.v), 470 - Math.abs(x.v) * 100 * Math.sin(th.v)];
          const both = [s.arc([640, 470], 300, 0, -PI, { c: 'dim', w: 3, dash: true }), s.dot([340, 470], { c: 'blue', r: 14 }), s.dot([940, 470], { c: 'orange', r: 14 })];
          const rope = s.line([640, 470], E, { c: 'gold', w: 10 });
          const post = s.dot([640, 470], { c: 'ink', r: 15 });
          const end = s.dot(E, { c: 'gold', r: 13 });
          s.at(0.5);
          post.pop();
          s.at('rope').group(rope, end).show(0.2);
          x.to(3, 1.2);
          const len = s.label(() => `$${+Math.abs(x.v).toFixed(1)}$`, () => [(640 + E()[0]) / 2, 414], { size: 60, c: 'gold' });
          len.show(0.4, { delay: 0.8 });
          s.at('swing');
          len.hide(0.25);
          th.to(PI, 1.8);
          s.wait(1.85);
          th.to(0, 0);
          x.to(-3, 0);
          len.show(0.3);
          len.pulse(0.8, { by: 1.3, delay: 0.1 });
          s.at('abs');
          const f = s.tex(() => `\\lvert{${+x.v.toFixed(1)}}\\rvert=\\gold{${+Math.abs(x.v).toFixed(1)}}`, [640, 95], { size: 80 });
          f.show();
          s.at('abs', 1).group(rope).signal(1, { c: 'ink' });
          s.at('len');
          x.to(-4.5, 0.8);
          s.wait(0.85);
          x.to(0, 0.9);
          s.at('zero', 0.3);
          f.pulse(0.9, { by: 1.2 });
          s.at('back', -0.2);
          x.to(3, 1);
          s.at('both', -0.3);
          both[0].draw(1.1);
          s.at('both', 0.3);
          both[1].pop();
          s.wait(0.7);
          both[2].pop();
          s.at('both', 1);
          s.tex('|x|=\\gold{3}\\ \\Rightarrow\\ x=\\orange{3}\\ \\text{或}\\ \\blue{{-3}}', [640, 590], { size: 50 }).show();
        },
      },
      {
        title: '位置和距离',
        say: '回到两座冷城市。[r3]从 0 到负 3，绳子短；[r18]从 0 到负 18，绳子长。[left]两根都朝左，绳子越长，跑得越左，数反而越小。所以记住两件事：[big]谁大谁小，看左右；[abs]绝对值，看远近。',
        draw(s) {
          const n = s.numline({ x: [-20, 2], at: [120, 430, 1040], step: 2, size: 32 });
          const X = (v) => n.P(v)[0];
          s.at(0);
          n.draw(0.7);
          s.dot([X(0), 430], { c: 'ink', r: 15 }).pop(0.4, { delay: 0.4 });
          const rope = (v, y, name) => {
            const e = s.num(0);
            const g = [s.line([X(0), 430], [X(0), y], { c: 'ink', w: 4 }), s.line([X(0), y], () => [X(e.v), y], { c: 'gold', w: 10 }), s.line(() => [X(e.v), y], () => [X(e.v), 430], { c: 'dim', w: 3, dash: true })];
            s.group(g).show(0.2);
            e.to(v, 1.2);
            const d = s.dot([X(v), 430], { c: 'blue', r: 14 });
            s.wait(1.1);
            d.pop();
            s.label(name, v < -9 ? [X(v / 2), y - 42] : [X(v), y], { size: 46, c: 'gold', ...(v > -9 && { dir: 'left', gap: 18 }) }).show();
            return d;
          };
          s.at('r3');
          const a = rope(-3, 335, '$\\lvert{-3}\\rvert=3$');
          s.at('r18');
          const b = rope(-18, 225, '$\\lvert{-18}\\rvert=18$');
          s.at('left', 0.4);
          s.arrow([X(-3) - 30, 530], [X(-18), 530], { c: 'blue', w: 6 }).draw(1.2);
          s.at('left', 2.6);
          const t = s.tex('-18<-3', [640, 585], { size: 60, c: 'blue' });
          t.show();
          s.at('big', 0.2).group(a, b, t).pulse(0.9, { by: 1.4 });
          s.at('big', 0.1);
          s.label('大小看**左右**', [330, 90], { size: 50, c: 'blue' }).show();
          s.at('abs');
          s.label('绝对值看**远近**', [900, 90], { size: 50, c: 'gold' }).show();
        },
      },
    ],
  };
};
