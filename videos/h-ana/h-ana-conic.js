// 直线与圆锥曲线
// 核心画面：找椭圆盘子的正中心——平行弦的中点乖乖排成一条直线；弦往外平移，两个交点合成一个再消失，下面二次函数的两个零点同步变化
export default ({ PI, TAU }) => {
  const num = (v, n = 1) => {
    const t = String(+Math.abs(v).toFixed(n));
    return (v < 0 && +t !== 0 ? '-' : '') + t;
  };
  // 盘子 x^2/16+y^2/4=1，就是半径 4 的圆竖着压扁一半
  const mix = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const mid = (p, q) => mix(p, q, 0.5);
  /** 圆里方向为 w、离圆心 h 的弦，再把竖直方向乘 k */
  const chord = (w, h, k = 0.5) => {
    const r = Math.sqrt(Math.max(0, 16 - h * h));
    const [c, s] = [Math.cos(w), Math.sin(w)];
    return [-1, 1].map((q) => [-s * h + q * r * c, k * (c * h + q * r * s)]);
  };
  const plate = (g, k = () => 0.5) => g.custom((ctx, { P, c }) => {
    const ring = (m) => {
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const t = (i / 160) * TAU;
        ctx[i ? 'lineTo' : 'moveTo'](...P([4 * m * Math.cos(t), 4 * m * k() * Math.sin(t)]));
      }
      ctx.closePath();
    };
    ring(1);
    ctx.fillStyle = c('gold', 0.09);
    ctx.fill();
    for (const [w, a] of [[20, 0.15], [7, 1]]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = c('gold', a);
      ctx.stroke();
    }
    ring(0.86);
    ctx.lineWidth = 2;
    ctx.strokeStyle = c('gold', 0.25);
    ctx.stroke();
  });
  const spot = (g, pts, col, r = 12) => g.custom((ctx, { P, c }) => {
    for (const p of pts()) {
      const [x, y] = P(p);
      for (const [q, a] of [[r * 2.1, 0.28], [r, 1]]) {
        ctx.fillStyle = c(col, a);
        ctx.beginPath();
        ctx.arc(x, y, q, 0, 7);
        ctx.fill();
      }
    }
  });
  const W0 = -PI / 4;

  return {
    scenes: [
      {
        title: '盘子的正中心',
        say: '一只椭圆形的盘子，手边只有一把直尺，[c]它的正中心在哪儿？[one]先随手画一条弦，量出中点。[par]尺子挪一挪，再画几条平行的。[q]把它们的中点也标出来，会排成什么样子？',
        draw(s) {
          const g = s.plane({ x: [-6.6, 6.6], y: [-3.34, 3.34], box: [20, 5, 1240, 628], axes: false });
          s.at(0.1);
          plate(g).show(0.6);
          s.at('c', -0.2);
          const q = s.num(0);
          const ask = g.label('?', () => [1.5 * Math.cos(q.v), 0.75 * Math.sin(q.v)], { size: 90, c: 'green', weight: 700 });
          ask.pop();
          q.to(TAU, 2.6, { delay: 0.3 });
          s.at('one', -0.2);
          ask.hide(0.3);
          const H = [1.2, 2.7, -0.4, -1.8, -3.1];
          const ruler = (h, d) => {
            const [a, b] = chord(W0, h);
            const l = g.line(a, b, { c: 'blue', w: 6 });
            l.draw(0.8, { delay: d });
            return l;
          };
          ruler(H[0], 0.4);
          spot(g, () => [mid(...chord(W0, H[0]))], 'pink').pop(0.4, { delay: 1.6 });
          s.at('par');
          const ls = [1, 2, 3, 4].map((i) => ruler(H[i], 0.3 + (i - 1) * 0.95));
          s.at('q', 0.4);
          s.group(ls).pulse(0.8, { by: 1.5, gap: 0.35 });
          s.label('中点排成 ?', [1090, 90], { size: 46, c: 'pink' }).pop(0.5, { delay: 0.6 });
        },
        ask: { q: '一组平行弦的中点，会排成什么？', options: ['一条直线', '一条和盘子一样弯的弧', '一个小椭圆'], answer: 0, why: '盘子边是弯的，很容易猜中点也排成弯的。标出来看看。' },
      },
      {
        title: '中点排成一队',
        say: '[go]标出来，竟是一条直线！[why]道理藏在圆里。把盘子竖着拉开，拉成一个圆：[cir]圆里平行的弦，中点都在一条直径上。[flat]再压扁回去，直线还是直线，中点还是中点。[two]换个方向，再画一组平行弦，中点又排成一条直线。[cross]两条线碰头的地方，就是盘子的正中心。',
        draw(s) {
          const g = s.plane({ x: [-8.6, 8.6], y: [-4.35, 4.35], box: [20, 5, 1240, 628], axes: false });
          const k = s.num(0.5);
          const w = s.num(W0, { min: -PI / 2, max: PI / 2, step: PI / 60, label: '平行弦的方向', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const HS = [-3.1, -1.8, -0.4, 1.2, 2.7];
          const V = 0.95;
          const fam = (ang, col) => HS.map((h) => g.line(() => chord(ang(), h, k.v)[0], () => chord(ang(), h, k.v)[1], { c: col, w: 5 }));
          const mids = (ang) => () => HS.map((h) => mid(...chord(ang(), h, k.v)));
          const axis = (ang) => [() => [4 * Math.sin(ang()), -4 * k.v * Math.cos(ang())], () => [-4 * Math.sin(ang()), 4 * k.v * Math.cos(ang())]];
          s.at(0);
          plate(g, () => k.v).show(0.2);
          const f1 = s.group(fam(() => w.v, 'blue'));
          f1.show(0.2);
          s.at('go', -0.2);
          const m1 = spot(g, mids(() => w.v), 'pink', 11);
          m1.pop();
          const a1 = g.line(...axis(() => w.v), { c: 'green', w: 7 });
          a1.draw(1, { delay: 0.7 });
          s.at('why', 1.6);
          k.to(1, 1.8);
          s.at('cir', 0.2);
          const sq = g.right(() => mix(mids(() => w.v)()[3], [0, 0], 0.4), () => mids(() => w.v)()[3], () => chord(w.v, HS[3], k.v)[1], { r: 26 });
          sq.draw(0.5, { delay: 0.5 });
          a1.pulse(0.9, { by: 1.6, delay: 1.2 });
          s.at('flat', -0.1);
          sq.hide(0.2);
          k.to(0.5, 1.6);
          s.at('two');
          f1.dim(0.2, 0.5);
          m1.dim(0.35, 0.5);
          const f2 = s.group(fam(() => V, 'violet'));
          f2.draw(0.5, { gap: 0.2, delay: 0.4 });
          const m2 = spot(g, mids(() => V), 'pink', 11);
          m2.pop(0.4, { delay: 1.8 });
          const a2 = g.line(...axis(() => V), { c: 'green', w: 7 });
          a2.draw(0.9, { delay: 2.3 });
          s.at('cross', -0.1);
          f2.dim(0.2, 0.5);
          m2.dim(0.35, 0.5);
          const o = g.dot([0, 0], { c: 'gold', r: 18 });
          s.label('正中心', [640, 540], { size: 54, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.arrow([640, 505], [640, 350], { c: 'gold', w: 4 }).draw(0.5, { delay: 0.6 });
          o.pop();
          o.pulse(0.9, { by: 1.6, delay: 0.7 });
          s.at('cross', 1.9);
          f1.show(0.3);
          m1.show(0.3);
          w.to(-1.25, 1.3);
          w.to(-0.3, 1.6, { delay: 1.4 });
        },
      },
      {
        title: '两个交点合成一个',
        say: '再盯住一条弦，让它往外平移。[near]两个交点越靠越近，[one]合成一个，[none]再往外，就没有了。[sub]把直线代进椭圆，消去 y，剩下一个 x 的二次方程，[down]它的两个根，就是两个交点的横坐标。[delta]有几个交点，问判别式就行。[mid]再看中点，它是两根之和的一半，用韦达定理一步就到，根都不必解出来。',
        draw(s) {
          const g = s.plane({ x: [-6.2, 6.2], y: [-2.75, 2.75], box: [10, 5, 760, 337], axes: false });
          const h = s.plane({ x: [-6.2, 6.2], y: [-10.5, 13], box: [10, 350, 760, 285], origin: false, xstep: 2, ystep: 100, grid: false, size: 24, xl: '', yl: '' });
          const m = s.num(0.8, { min: -2.6 * Math.SQRT2, max: 2.6 * Math.SQRT2, step: Math.SQRT2 / 10, label: '直线 $y=-\\frac12x+m$ 里的 $m$', fmt: (v) => num(v, 2) });
          const r = () => 8 - m.v * m.v;
          const xs = () => (r() < -0.02 ? [] : [m.v - Math.sqrt(Math.max(0, r())), m.v + Math.sqrt(Math.max(0, r()))]);
          const on = (x) => [x, -x / 2 + m.v];
          s.at(0);
          plate(g).show(0.3);
          g.line(() => on(-6.2), () => on(6.2), { c: 'blue', w: 5, clip: true }).show(0.3);
          spot(g, () => xs().map(on), 'orange').show(0.4);
          s.at(0.4);
          m.to(1.6, 1.8);
          const X = 1012;
          s.at('near', -0.2);
          const cnt = s.label(() => (Math.abs(r()) < 0.06 ? '一个交点，相切' : r() > 0 ? '两个交点' : '没有交点'), [X, 330], { size: 50, c: 'orange' });
          cnt.show();
          m.to(2.6, 1.7);
          s.at('one', -0.4);
          m.to(Math.sqrt(8), 0.7);
          s.at('none', 0);
          m.to(3.5, 1.1);
          s.at('sub', 0.2);
          m.to(1, 1.6);
          s.tex(() => `x^2${Math.abs(m.v) < 0.03 ? '' : `${m.v < 0 ? '+' : '-'}${num(Math.abs(2 * m.v))}x`}${Math.abs(2 * m.v * m.v - 8) < 0.02 ? '' : `${2 * m.v * m.v - 8 < 0 ? '-' : '+'}${num(Math.abs(2 * m.v * m.v - 8), 2)}`}=0`, [X, 110], { size: 46, c: 'violet' }).write(1.2, { delay: 1.4 });
          s.at('down', -0.8);
          h.draw(0.6);
          h.curve((x) => x * x - 2 * m.v * x + 2 * m.v * m.v - 8, [-6.2, 6.2], { c: 'violet', w: 5 }).draw(1, { delay: 0.3 });
          s.at('down', 0.6);
          s.custom((ctx, { c, p }) => {
            ctx.strokeStyle = c('orange', 0.7);
            ctx.lineWidth = 3.5;
            ctx.setLineDash([8, 9]);
            for (const x of xs()) {
              const [u, v] = g.P(on(x));
              const [, w] = h.P([x, 0]);
              ctx.beginPath();
              ctx.moveTo(u, v);
              ctx.lineTo(u, v + (w - v) * p);
              ctx.stroke();
            }
            ctx.setLineDash([]);
          }).draw(0.8);
          spot(h, () => xs().map((x) => [x, 0]), 'orange').pop(0.4, { delay: 0.7 });
          s.at('delta', -0.1);
          const st = s.tex(() => `\\Delta${Math.abs(r()) < 0.06 ? '=0' : r() > 0 ? '>0' : '<0'}`, [X, 245], { size: 76, c: 'orange' });
          st.pop();
          m.to(3.4, 1.6, { delay: 0.5 });
          s.at('mid', -0.2);
          m.to(2, 1.5);
          s.at('mid', 1);
          spot(g, () => (r() < 0 ? [] : [on(m.v)]), 'pink').pop();
          s.tex(() => `\\frac{x_1+x_2}{2}=\\pink{${r() < -0.06 ? '\\text{无}' : num(m.v, 2)}}`, [X, 480], { size: 60 }).show(0.5, { delay: 1 });
          m.to(-2, 2, { delay: 1.9 });
          m.to(1, 1.6, { delay: 4.1 });
        },
      },
      {
        title: '哪条弦被它平分',
        say: '题目常常反过来问：[m]盘子里有一点{$M(2,1)$|M，坐标 2 逗号 1}，哪条弦正好被它平分？[rot]绕着 M 转，两段一长一短，[need]只有一个角度，刚好一样长。[two]两个端点都在椭圆上，各写一个方程，[minus]上下一减，平方差一拆，[sum]横坐标的和是 4，纵坐标的和是 2，[k]剩下的就是斜率：负二分之一。端点在哪儿，根本不用管。',
        draw(s) {
          const g = s.plane({ x: [-4.9, 5.1], y: [-4, 3.6], box: [10, 5, 790, 628], axes: false });
          const w = s.num(1.35, { min: -PI / 2, max: PI / 2, step: PI / 180, label: '弦的倾斜程度', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const M = [2, 1];
          const ends = () => {
            const [c, q] = [Math.cos(w.v), Math.sin(w.v)];
            const A = c * c + 4 * q * q;
            const B = 2 * (2 * c + 4 * q);
            const D = Math.sqrt(B * B + 32 * A);
            return [(-B - D) / (2 * A), (-B + D) / (2 * A)].map((t) => [2 + t * c, 1 + t * q]);
          };
          const L = (i) => Math.hypot(ends()[i][0] - 2, ends()[i][1] - 1);
          const same = () => Math.abs(L(0) - L(1)) < 0.03;
          s.at(0);
          plate(g).show(0.3);
          s.at('m', -0.4);
          const l1 = g.line(M, () => ends()[0], { c: 'blue', w: 8 });
          const l2 = g.line(M, () => ends()[1], { c: 'violet', w: 8 });
          const dm = g.dot(M, { c: 'pink', r: 15, label: '$M$', dir: 'ur', lab: { size: 48, gap: 10 } });
          dm.pop();
          s.at('m', 1.8);
          s.group(l1, l2).draw(0.7);
          spot(g, ends, 'orange').show(0.4, { delay: 0.6 });
          const X = 1025;
          const eq = s.label(() => (same() ? '一样长' : '不一样长'), [X, 185], { size: 46, c: 'green' });
          s.at('rot', -0.4);
          const lens = s.tex(() => `\\blue{${L(0).toFixed(2)}}\\qquad\\violet{${L(1).toFixed(2)}}`, [X, 100], { size: 64 });
          lens.show();
          eq.show();
          w.to(0.2, 2.2);
          s.at('need', -0.3);
          w.to(Math.atan(-0.5), 1.5);
          eq.pulse(0.8, { by: 1.25, delay: 1.6 });
          s.at('two', -0.2);
          const e1 = s.tex('\\frac{x_1^2}{16}+\\frac{y_1^2}{4}=1', [X, 285], { size: 46 });
          const e2 = s.tex('\\frac{x_2^2}{16}+\\frac{y_2^2}{4}=1', [X, 370], { size: 46 });
          e1.write(0.9);
          e2.write(0.9, { delay: 1 });
          s.at('minus', 0.2);
          s.line([X - 200, 418], [X + 200, 418], { c: 'dim', w: 3 }).draw(0.5);
          s.tex('-', [X - 215, 328], { size: 60 }).show();
          s.at('minus', 1.4);
          const e3 = s.tex('\\frac{\\p{a}{x_1+x_2}}{16}+\\frac{\\p{b}{y_1+y_2}}{4}\\,k=0', [X, 475], { size: 50 });
          e3.show(0.6);
          s.at('sum', 0.4);
          e3.become(s.tex('\\frac{\\p{a}{\\pink{4}}}{16}+\\frac{\\p{b}{\\pink{2}}}{4}\\,k=0', [X, 475], { size: 50 }), 1.2, { delay: 1 });
          dm.pulse(0.8, { by: 1.5, delay: 0.4 });
          s.at('k', 0.3);
          s.tex('k=-\\frac12', [X, 580], { size: 60, c: 'green' }).pop();
          s.group(l1, l2).pulse(0.9, { by: 1.6, delay: 1 });
        },
      },
      {
        title: '算出来的假弦',
        say: '这招有个陷阱。[hyp]换成双曲线，中点定在{$(1,1)$|1 逗号 1}，[calc]照样一减，斜率是 2。[draw]可画出来一看，直线从两支中间溜过去了，一个交点也没有！[why]相减的时候，早就默认了两个端点都在。[check]所以算完一定要代回去，判别式是负 8，这条弦是假的。[ok]直线再往外挪，判别式变正了，弦才是真的。',
        draw(s) {
          const g = s.plane({ x: [-6.1, 6.1], y: [-4.86, 4.86], box: [10, 5, 790, 628], axes: false });
          // x^2-y^2/2=1 与 y=2x+m
          const m = s.num(-1, { min: -1.6 * Math.SQRT2, max: 1.6 * Math.SQRT2, step: Math.SQRT2 / 10, label: '直线 $y=2x+m$ 里的 $m$', fmt: (v) => num(v, 2) });
          const D = () => 8 * m.v * m.v - 16;
          const pts = () => (D() < -0.01 ? [] : [-1, 1].map((q) => {
            const x = (-4 * m.v + q * Math.sqrt(Math.max(0, D()))) / 4;
            return [x, 2 * x + m.v];
          }));
          s.at(0.1);
          s.group(g.line([-6, 0], [6, 0], { c: 'dim', w: 2, glow: 0 }), g.line([0, -4.75], [0, 4.75], { c: 'dim', w: 2, glow: 0 })).show(0.4);
          const T = Math.asinh(4.8 / Math.SQRT2);
          const hy = [-1, 1].map((q) => g.param((t) => [q * Math.cosh(t), Math.SQRT2 * Math.sinh(t)], [-T, T], { c: 'gold', w: 7 }));
          s.group(hy).draw(1.2, { delay: 0.2 });
          s.at('hyp', 0.8);
          const dm = g.custom((ctx, { P, c }) => {
            const [x, y] = P([-m.v, -m.v]);
            ctx.strokeStyle = c('pink');
            ctx.fillStyle = D() >= 0 ? c('pink') : 'rgb(8,10,28)';
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(x, y, 13, 0, 7);
            ctx.fill();
            ctx.stroke();
          });
          dm.pop();
          const lm = g.label('$(1,1)$', [1.55, 1], { size: 42, c: 'pink', dir: 'right', gap: 34, bg: true });
          lm.show(0.4, { delay: 0.3 });
          const X = 1025;
          s.at('calc', 0.2);
          const e = s.tex('\\frac{\\pink{2}}{1}-\\frac{\\pink{2}}{2}\\,k=0', [X, 110], { size: 52 });
          e.write(1);
          s.tex('k=2', [X, 220], { size: 64, c: 'green' }).pop(0.5, { delay: 1.3 });
          s.at('draw', 0.3);
          const line = g.line(() => [(-4.8 - m.v) / 2, -4.8], () => [(4.8 - m.v) / 2, 4.8], { c: 'blue', w: 7 });
          line.draw(1.4);
          spot(g, pts, 'orange').show(0.1);
          s.at('draw', 2.8);
          line.pulse(0.9, { by: 1.6 });
          const st = s.label(() => (D() > 0.05 ? '两个交点' : D() > -0.05 ? '相切' : '没有交点'), [X, 330], { size: 50, c: 'orange' });
          st.show(0.4, { delay: 0.4 });
          s.at('why', 0.4);
          s.group(hy).pulse(1, { by: 1.4, gap: 0.6 });
          s.at('check');
          s.tex(() => `\\Delta=${num(D(), 1)}`, [X, 450], { size: 72, c: 'orange' }).show(0.5, { delay: 1.2 });
          s.at('ok', -0.2);
          lm.hide(0.3);
          m.to(-2, 1.8);
          m.to(2, 2.2, { delay: 2.4 });
        },
      },
      {
        title: '一把尺子就够',
        say: '回到那只盘子。[a]画一组平行弦，连起中点；[b]换个方向，再来一组。[x]两条线碰头的地方，就是正中心。[turn]盘子歪着放，转着放，照样灵。[fin]不用列方程，也不用找长轴，一把尺子就够。',
        draw(s) {
          const g = s.plane({ x: [-7.6, 7.6], y: [-4.2, 4.2], box: [20, 5, 1240, 700], axes: false });
          const u = s.num(0, { min: -75, max: 75, step: 5, label: '盘子歪多少', fmt: (v) => `${num(v, 0)}°` });
          const rot = ([x, y]) => {
            const [c, q] = [Math.cos((u.v * PI) / 180), Math.sin((u.v * PI) / 180)];
            return [x * c - y * q, x * q + y * c + 0.38];
          };
          s.at(0);
          g.custom((ctx, { P, c }) => {
            for (const [m, w, a] of [[1, 20, 0.15], [1, 7, 1], [0.86, 2, 0.25]]) {
              ctx.beginPath();
              for (let i = 0; i <= 160; i++) {
                const t = (i / 160) * TAU;
                ctx[i ? 'lineTo' : 'moveTo'](...P(rot([4 * m * Math.cos(t), 2 * m * Math.sin(t)])));
              }
              ctx.closePath();
              if (w === 7) {
                ctx.fillStyle = c('gold', 0.09);
                ctx.fill();
              }
              ctx.lineWidth = w;
              ctx.strokeStyle = c('gold', a);
              ctx.stroke();
            }
          }).show(0.3);
          s.at(0.5);
          u.to(18, 1.4);
          const HS = [-3, -1.7, -0.4, 1.1, 2.6];
          const fam = (w, col) => {
            const ls = HS.map((h) => g.line(() => rot(chord(w, h)[0]), () => rot(chord(w, h)[1]), { c: col, w: 5 }));
            const ms = spot(g, () => HS.map((h) => rot(mid(...chord(w, h)))), 'pink', 10);
            const e = [4 * Math.sin(w), -2 * Math.cos(w)];
            const ax = g.line(() => rot(e), () => rot([-e[0], -e[1]]), { c: 'green', w: 7 });
            s.group(ls).draw(0.5, { gap: 0.18 });
            ms.pop(0.4, { delay: 1.3 });
            ax.draw(0.8, { delay: 1.7 });
            s.group(ls).dim(0.3, 0.5, { delay: 2.4 });
          };
          s.at('a', -0.2);
          fam(W0, 'blue');
          s.at('b', -0.2);
          fam(0.95, 'violet');
          s.at('x');
          const o = g.dot(() => rot([0, 0]), { c: 'gold', r: 18 });
          o.pop();
          o.pulse(0.9, { by: 1.8, delay: 0.7 });
          s.label('正中心', [1100, 120], { size: 60, c: 'gold' }).show(0.5, { delay: 0.6 });
          s.at('turn', -0.2);
          u.to(75, 1.6);
          u.to(-35, 2.2, { delay: 1.7 });
          s.at('fin');
          u.to(0, 1.8, { delay: 0.8 });
          o.pulse(0.9, { by: 1.8, delay: 2.4 });
        },
      },
    ],
  };
};
