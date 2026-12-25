// 直线与圆、圆与圆的位置关系
// 核心画面：台风拖着大风圈走直线；把圆搬到城市身上，路线就成了切过圆的一条弦，弦有多长，风就刮多久
export default ({ TAU }) => {
  const num = (v, n = 0) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  // 1 格是 50 公里。城市在原点，路线 3x+4y+15=0，朝西北走，离城市 3 格
  const U = [-0.8, 0.6];
  const N = [-0.6, -0.8];
  const F = [-1.8, -2.4];
  const VIEW = { x: [-9.8, 17.8], y: [-8.6, 5.3], box: [20, 5, 1240, 628], axes: false };
  const on = (d, k) => [N[0] * d + U[0] * k, N[1] * d + U[1] * k];
  /** 台风：几条旋臂绕着台风眼转；R 是大风圈半径（格） */
  const storm = (g, at, o = {}) => g.custom((ctx, { t, P, c }) => {
    const [x, y] = P(at());
    const R = o.R ? P([o.R, 0])[0] - P([0, 0])[0] : 0;
    if (R) {
      ctx.fillStyle = c('violet', 0.12);
      ctx.strokeStyle = c('violet', 0.9);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, R, 0, 7);
      ctx.fill();
      ctx.stroke();
    }
    const L = o.r ?? 62;
    ctx.lineCap = 'round';
    for (let j = 0; j < 4; j++) {
      ctx.beginPath();
      for (let i = 0; i <= 26; i++) {
        const q = i / 26;
        const w = (j * TAU) / 4 - t * 2.4 - q * 2.5;
        const r = 9 + q * L;
        ctx[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(w), y + r * Math.sin(w));
      }
      ctx.strokeStyle = c('ink', 0.85);
      ctx.lineWidth = 6;
      ctx.stroke();
    }
    ctx.fillStyle = 'rgb(8,10,28)';
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, 7);
    ctx.fill();
    ctx.strokeStyle = c('ink');
    ctx.lineWidth = 4;
    ctx.stroke();
  });
  /** 几栋楼代表城市 */
  const city = (g, hit = () => false) => g.custom((ctx, { t, P, c }) => {
    const [x, y] = P([0, 0]);
    const bad = hit();
    const sway = bad ? Math.sin(t * 17) * 2.4 : 0;
    for (const [dx, w, h] of [[-26, 20, 30], [-4, 22, 48], [20, 20, 36]]) {
      ctx.fillStyle = 'rgb(20,34,48)';
      ctx.strokeStyle = c(bad ? 'red' : 'green');
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.rect(x + dx - w / 2 + sway, y + 14 - h, w, h);
      ctx.fill();
      ctx.stroke();
    }
  });

  return {
    scenes: [
      {
        title: '台风要来了',
        say: '台风正朝西北方向走。[wind]它的大风圈，半径 250 公里。[city]城市不在路线上，可离路线最近的地方，只有 150 公里。[path]圈子一路扫过来，躲不掉了。[q]这场大风，要刮多久？',
        draw(s) {
          const g = s.plane(VIEW);
          const k = s.num(-15);
          const pos = () => on(3, k.v);
          const hit = () => Math.hypot(...pos()) < 5;
          const R = s.num(0.01);
          s.at(0.1);
          const route = g.line(on(3, -17), on(3, 17), { c: 'gold', w: 5, dash: true, clip: true });
          const T = storm(g, pos, { R: 0 });
          const ring = g.circle(pos, R, { c: 'violet', w: 5, fill: 0.14 });
          T.show(0.4);
          k.to(-9.5, Math.max(1.5, s.marks.wind), { ease: 'lin' });
          s.at('wind');
          ring.show(0.2);
          R.to(5, 1);
          const rl = g.line(pos, () => [pos()[0] - 5, pos()[1]], { c: 'violet', w: 4, label: '250', dir: 'up', lab: { size: 40 } });
          rl.draw(0.7, { delay: 0.7 });
          s.at('city');
          rl.hide(0.4);
          city(g, hit).pop();
          route.draw(1.1, { delay: 0.6 });
          const d = g.line([0, 0], F, { c: 'pink', w: 6, dash: true });
          d.draw(0.8, { delay: 1.6 });
          const dl = g.label('150', [-0.35, -1.75], { size: 40, c: 'pink', dir: 'right', gap: 0 });
          dl.show(0.4, { delay: 2.2 });
          k.to(-7, 1.6);
          s.at('path', -0.2);
          k.to(-3.4, 2.4);
          s.at('q');
          k.to(-1.2, 1.8, { ease: 'out' });
          s.label('刮多久 ?', [985, 150], { size: 70, c: 'red' }).pop(0.5, { delay: 0.6 });
        },
      },
      {
        title: '把圆搬到城市',
        say: ['[swap]换个看法，把圆搬到城市身上。[same]台风眼进了城市的圆，和城市进了台风的圆，是一回事。[cut]这下清楚了：一条直线，切过一个不动的圆。[in]从这里进圆，风就来了；[out]从这里出去，风才停。', '[tri]算算这条弦。半径 250，圆心到直线 150，勾股一下，半条弦是 200。[two]别忘了乘 2，整条 400 公里。[time]每小时走 20 公里，要刮 20 个小时。'],
        draw(s) {
          const g = s.plane(VIEW);
          const k = s.num(-7.5);
          const pos = () => on(3, k.v);
          const inside = () => Math.abs(k.v) < 4;
          const j = s.num(0);
          s.at(0);
          const route = g.line(on(3, -17), on(3, 17), { c: 'gold', w: 5, dash: true, clip: true });
          route.show(0.3);
          city(g, inside).show(0.3);
          const T = storm(g, pos, { r: 46 });
          T.show(0.3);
          const mine = g.circle(() => [pos()[0] * (1 - j.v), pos()[1] * (1 - j.v)], 5, { c: 'violet', w: 5, fill: 0.12 });
          mine.show(0.3);
          s.at('swap', 1.1);
          j.to(1, 1.3);
          mine.color('green', 1.2);
          s.at('same');
          k.to(-4.6, 1);
          const link = g.line([0, 0], pos, { c: 'ink', w: 4, label: () => `${num(50 * Math.hypot(3, k.v))}`, dir: 'up', lab: { size: 38, bg: true } });
          link.draw(0.6);
          k.to(-3.4, 1.8, { delay: 1.4 });
          k.to(-6, 1.4, { delay: 3.4 });
          s.at('cut', 0.4);
          link.hide(0.3);
          const [A, B] = [on(3, -4), on(3, 4)];
          const chord = g.line(A, B, { c: 'orange', w: 10 });
          s.at('in', -0.5);
          k.to(-4, 0.9);
          s.at('in', 0.3);
          const da = g.dot(A, { c: 'orange', r: 13, label: '风来了', dir: 'dl', lab: { size: 38, gap: 12 } });
          da.pop();
          s.at('in', 1);
          const go = Math.max(1.6, s.span('in', 'out') - 0.7);
          k.to(4, go, { ease: 'lin' });
          s.at('out', 0.3);
          const db = g.dot(B, { c: 'orange', r: 13, label: '风停了', dir: 'dl', lab: { size: 38, gap: 12 } });
          db.pop();
          k.to(9, 2, { delay: 0.4 });
          chord.draw(1);
          s.at('tri', 0.6);
          g.line([0, 0], A, { c: 'green', w: 6 }).draw(0.7);
          g.label('250', [2.1, -2.0], { size: 42, c: 'green', dir: 'ur', gap: 6 }).show(0.4, { delay: 0.6 });
          s.at('tri', 2.2);
          g.line([0, 0], F, { c: 'pink', w: 6 }).draw(0.6);
          g.label('150', [-0.9, -1.2], { size: 42, c: 'pink', dir: 'left', gap: 12 }).show(0.4, { delay: 0.5 });
          g.right([0, 0], F, A, { r: 24 }).draw(0.4, { delay: 0.8 });
          const X = 985;
          s.tex('\\sqrt{\\green{250}^2-\\pink{150}^2}=\\orange{200}', [X, 150], { size: 48 }).write(1.2, { delay: 1.6 });
          s.at('two', -0.2);
          s.tex('2\\times\\orange{200}=400', [X, 265], { size: 56 }).pop();
          chord.pulse(1, { by: 1.6, delay: 0.5 });
          s.at('time');
          s.tex('400\\div20=20\\ \\text{小时}', [X, 380], { size: 56, c: 'red' }).show();
        },
        ask: { q: '假如路线离城市近一半，只有 75 公里，大风会刮多久？', options: ['40 小时，正好翻倍', '还不到 25 小时', '还是 20 小时'], answer: 1, why: '弦最长也就是直径 500 公里，25 小时封顶。离圆心越近，弦长得越慢，拖一拖就看见了。' },
      },
      {
        title: '两个数定输赢',
        say: '说了算的只有两个数：半径 r，和圆心到直线的距离 d。[near]d 往小里拖，弦变长，可越靠近圆心，长得越慢。[far]往外拖，弦缩得越来越快。[tan]d 等于 r，两个交点合成一个，相切；[off]再远一点，大风就碰不着城市了。[alg]要是把直线方程代进圆的方程，判别式也跟着变：大于 0，等于 0，小于 0，一回事。',
        draw(s) {
          const g = s.plane({ x: [-6.6, 6.6], y: [-7.2, 5.6], box: [10, 8, 640, 622], axes: false });
          const h = s.plane({ x: [0, 350], y: [0, 560], box: [760, 60, 470, 380], xstep: 100, ystep: 100, grid: true, size: 26 });
          const d = s.num(3, { min: 0, max: 7, step: 0.1, label: '路线到城市的距离', fmt: (v) => `${num(v * 50)} 公里` });
          const half = () => Math.sqrt(Math.max(0, 25 - d.v * d.v));
          s.at(0);
          city(g, () => d.v < 4.99).show(0.3);
          const disc = g.circle([0, 0], 5, { c: 'green', w: 5, fill: 0.08 });
          disc.show(0.3);
          g.line(() => on(d.v, -12), () => on(d.v, 12), { c: 'gold', w: 4, dash: true, clip: true }).show(0.3);
          g.line(() => on(d.v, -half()), () => on(d.v, half()), { c: 'orange', w: 10 }).show(0.3);
          g.custom((ctx, { P, c }) => {
            if (d.v > 5.02) return;
            for (const k of [-1, 1]) {
              const [x, y] = P(on(d.v, k * half()));
              for (const [r, al] of [[24, 0.25], [11, 1]]) {
                ctx.fillStyle = c('orange', al);
                ctx.beginPath();
                ctx.arc(x, y, r, 0, 7);
                ctx.fill();
              }
            }
          }).show(0.3);
          s.at(1.2);
          const rr = g.line([0, 0], [-3.4, 3.666], { c: 'green', w: 5 });
          rr.draw(0.6);
          g.label('$r$', [-1.5, 2.2], { size: 46, c: 'green', dir: 'ur', gap: 4 }).show(0.4, { delay: 0.4 });
          const dd = g.line([0, 0], () => on(Math.max(0.01, d.v), 0), { c: 'pink', w: 7 });
          dd.draw(0.6, { delay: 1.2 });
          g.label('$d$', () => [N[0] * (d.v + 0.8), N[1] * (d.v + 0.8)], { size: 46, c: 'pink' }).show(0.4, { delay: 1.6 });
          s.at('near', -1);
          h.draw(0.7);
          h.label('弦长（公里）', [12, 560], { size: 32, c: 'orange', dir: 'right', gap: 6 }).show();
          h.label('$d$', [350, 0], { size: 38, c: 'pink', dir: 'up', gap: 8 }).show();
          h.curve((x) => (x <= 250 ? 2 * Math.sqrt(250 * 250 - x * x) : NaN), [0, 250], { c: 'orange', w: 5, a: 0.65, n: 700 }).draw(1);
          h.line(() => [50 * d.v, 0], () => [50 * d.v, 100 * half()], { c: 'orange', w: 5 }).show(0.4, { delay: 0.6 });
          h.dot(() => [50 * d.v, 100 * half()], { c: 'orange', r: 12 }).show(0.4, { delay: 0.6 });
          s.at('near');
          d.to(1.5, 1.4);
          d.to(0, 1.2, { delay: 2 });
          const st = s.label(() => (Math.abs(d.v - 5) < 0.03 ? '$d=r$　相切' : d.v < 5 ? `$d<r$　弦长 **${num(100 * half())}**` : '$d>r$　相离'), [995, 520], { size: 48 });
          st.show(0.4, { delay: 0.3 });
          s.at('far');
          d.to(4.6, 1.8);
          s.at('tan', -0.2);
          d.to(5, 0.8);
          disc.pulse(0.9, { by: 1.8, delay: 0.8 });
          s.at('off', -0.2);
          d.to(6.4, 1.2);
          s.at('alg');
          s.tex(() => `\\Delta${Math.abs(d.v - 5) < 0.03 ? '=' : d.v < 5 ? '>' : '<'}0`, [995, 595], { size: 48, c: 'gold' }).show();
          s.at('alg', 1.6);
          d.to(3, 1.6);
          d.to(5, 1.2, { delay: 2.2 });
          d.to(6, 1, { delay: 3.9 });
          d.to(1.5, 1.6, { delay: 6 });
        },
      },
      {
        title: '两个圆碰头',
        say: '圆和圆碰头，也只看距离。一个半径 5，一个半径 3，圆心越走越近。[ext]隔着老远，外离；圆心距缩到 8，也就是 5 加 3，[e2]刚好碰上，外切；[cross]再近，相交；[int]到 2，也就是 5 减 3，贴着里面，内切；[inn]再近，整个装进去，内含。[gate]一条数轴，两道关口。[pit]题目要是只说相切，两道都得算，别只写一个。',
        draw(s) {
          const g = s.plane({ x: [-7.5, 12.5], y: [-5.2, 5.2], box: [20, 5, 1240, 430], axes: false });
          const n = s.numline({ x: [0, 11], at: [170, 545, 900], step: 1, size: 30 });
          const d = s.num(9.4, { min: 0, max: 10.5, step: 0.1, label: '圆心距 $d$', fmt: (v) => num(v, 1) });
          s.at(0.1);
          g.circle([0, 0], 5, { c: 'blue', w: 5, fill: 0.12 }).draw(0.7);
          const c2 = g.circle(() => [d.v, 0], 3, { c: 'pink', w: 5, fill: 0.12 });
          c2.draw(0.7, { delay: 0.3 });
          g.line([0, 0], [-3.54, 3.54], { c: 'blue', w: 4, label: '5', dir: 'ur', lab: { size: 40, gap: 4 } }).draw(0.5, { delay: 0.8 });
          g.line(() => [d.v, 0], () => [d.v + 2.12, 2.12], { c: 'pink', w: 4, label: '3', dir: 'ul', lab: { size: 40, gap: 4 } }).draw(0.5, { delay: 1.1 });
          g.line([0, 0], () => [d.v, 0], { c: 'gold', w: 6 }).draw(0.6, { delay: 1.8 });
          s.group(g.dot([0, 0], { c: 'blue', r: 9 }), g.dot(() => [d.v, 0], { c: 'pink', r: 9 })).show(0.4, { delay: 0.9 });
          s.at(2);
          n.draw(0.8);
          n.label('$d$', [11, 46], { size: 40, c: 'gold' }).show(0.4, { delay: 0.6 });
          const me = n.dot(() => [d.v, 0], { c: 'gold', r: 14 });
          me.pop(0.4, { delay: 0.8 });
          const name = () => (Math.abs(d.v - 8) < 0.06 ? '外切' : Math.abs(d.v - 2) < 0.06 ? '内切' : d.v > 8 ? '外离' : d.v > 2 ? '相交' : '内含');
          const st = s.label(name, [1130, 90], { size: 66, c: 'gold', weight: 700 });
          s.at('ext', -0.1);
          st.show();
          d.to(8.6, 1.6);
          s.at('e2', -0.7);
          d.to(8, 1);
          const gate = (x, txt) => [n.line([x, -14], [x, 56], { c: 'red', w: 5 }), n.label(txt, [x, 82], { size: 38, c: 'red' })];
          s.at('e2', 0.4);
          const g8 = gate(8, '$5+3$');
          s.group(g8).show();
          st.pulse(0.7, { by: 1.2 });
          s.at('cross', -0.1);
          d.to(4.5, 1.6);
          s.at('int', -0.2);
          d.to(2, 1.4);
          const g2 = gate(2, '$5-3$');
          s.group(g2).show(0.5, { delay: 1.4 });
          st.pulse(0.7, { by: 1.2, delay: 1.4 });
          s.at('inn', -0.1);
          d.to(0.8, 1.2);
          s.at('gate');
          d.to(9.6, 3);
          s.group(g2[0], g8[0]).pulse(0.8, { by: 1.8, gap: 0.6 });
          s.at('pit');
          d.to(8, 1);
          g8[1].pulse(0.8, { by: 1.35, delay: 0.9 });
          d.to(2, 1.7, { delay: 2 });
          g2[1].pulse(0.8, { by: 1.35, delay: 3.6 });
        },
      },
      {
        title: '一减，减出一条弦',
        say: '两个圆相交，交点在哪儿？[eqs]把两个方程摆在一起，[sub]上下一减，平方全抵消，只剩一条直线。[why]两个交点，在这个圆上，也在那个圆上，两个方程都满足，相减当然也满足。[line]所以这条直线，一定从两个交点穿过去。[pit]可把圆拉开，直线照样减得出来，却谁的弦也不是了。[fin]台风也好，圆也好，先比距离，再动手算。',
        draw(s) {
          const g = s.plane({ x: [-5.8, 13], y: [-5.6, 5.6], box: [10, 30, 740, 600], axes: false });
          const h = s.num(5, { min: 1, max: 9.5, step: 0.5, label: '两圆心的距离', fmt: (v) => num(v, 1) });
          const x0 = () => (h.v * h.v + 15) / (2 * h.v);
          const meet = () => x0() < 5;
          const Y = () => Math.sqrt(Math.max(0, 25 - x0() ** 2));
          s.at(0.1);
          const a = g.circle([0, 0], 5, { c: 'blue', w: 5, fill: 0.08 });
          const b = g.circle(() => [h.v, 0], Math.sqrt(10), { c: 'pink', w: 5, fill: 0.08 });
          s.group(a, b).draw(0.8, { gap: 0.3 });
          const pts = g.custom((ctx, { P, c }) => {
            if (!meet()) return;
            for (const k of [-1, 1]) {
              const [x, y] = P([x0(), k * Y()]);
              for (const [r, al] of [[24, 0.25], [11, 1]]) {
                ctx.fillStyle = c('gold', al);
                ctx.beginPath();
                ctx.arc(x, y, r, 0, 7);
                ctx.fill();
              }
            }
          });
          pts.show(0.4, { delay: 1.2 });
          const X = 1025;
          s.at('eqs');
          const show = (v, n = 1) => num(v, n);
          const e1 = s.tex('\\p{s}{x^2+y^2}-25=0', [X, 110], { size: 39, c: 'blue' });
          const e2 = s.tex(() => `\\p{s}{x^2+y^2}-${show(2 * h.v)}x+${show(h.v * h.v - 10)}=0`.replace('+-', '-'), [X, 200], { size: 39, c: 'pink' });
          s.group(e1, e2).show(0.5, { gap: 0.8 });
          s.at('sub', 0.2);
          s.line([X - 235, 252], [X + 235, 252], { c: 'dim', w: 3 }).draw(0.5);
          s.tex('-', [X - 243, 155], { size: 60 }).show();
          s.group(e1.part('s'), e2.part('s')).dim(0.25, 0.7, { delay: 0.6 });
          const e3 = s.tex(() => `${show(2 * h.v)}x-${show(h.v * h.v + 15)}=0`, [X, 310], { size: 52, c: 'gold' });
          e3.show(0.5, { delay: 1.1 });
          const e4 = s.tex(() => `x=${num(x0(), 2)}`, [X, 400], { size: 60, c: 'gold' });
          e4.show(0.5, { delay: 2 });
          s.at('why');
          a.pulse(0.9, { by: 1.9, delay: 0.8 });
          b.pulse(0.9, { by: 1.9, delay: 2 });
          s.at('line', -0.2);
          g.line(() => [x0(), -5.5], () => [x0(), 5.5], { c: 'gold', w: 6 }).draw(1.1);
          s.at('pit');
          h.to(9.2, 2.2, { delay: 0.5 });
          s.label(() => (meet() ? '公共弦所在的直线' : '不是谁的弦'), [X, 520], { size: 48, c: 'gold' }).show(0.5, { delay: 0.6 });
          s.at('fin');
          h.to(5, 1.8, { delay: 0.6 });
        },
      },
    ],
  };
};
