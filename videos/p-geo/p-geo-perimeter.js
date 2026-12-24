// 周长
// 核心画面：蚂蚁绕一圈，走过的边拉直成一条线；把凹进去的两条边推出去，一圈的长度一点没变
export default ({ PI, range, lerp, clamp }) => {
  /** 沿一圈折线走 d 个单位到了哪里 */
  const walk = (pts, d) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= L || i === pts.length - 1) return [lerp(a[0], b[0], clamp(d / L)), lerp(a[1], b[1], clamp(d / L))];
      d -= L;
    }
    return pts[0];
  };
  /** 从起点走到 d 的那一段路 */
  const trail = (pts, d) => {
    const out = [pts[0]];
    let left = d;
    for (let i = 0; i < pts.length && left > 0; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      out.push(left >= L ? b : [lerp(a[0], b[0], left / L), lerp(a[1], b[1], left / L)]);
      left -= L;
    }
    return out.length > 1 ? out : [pts[0], pts[0]];
  };
  /** 小蚂蚁：头朝着走的方向 */
  const ant = (s, P, N) => s.custom((ctx, { c }) => {
    const p = P();
    const q = N ? N() : [p[0] + 1, p[1]];
    ctx.translate(...p);
    ctx.rotate(Math.atan2(q[1] - p[1], q[0] - p[0]));
    ctx.strokeStyle = c('pink');
    ctx.fillStyle = c('pink');
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    const w = Math.sin((p[0] + p[1]) / 7) * 5;
    for (const [i, x] of [-7, 1, 9].entries())
      for (const k of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + (i % 2 ? w : -w) * k + (i - 1) * 7, k * 21);
        ctx.stroke();
      }
    for (const [x, r] of [[-17, 12], [0, 8], [15, 10]]) {
      ctx.beginPath();
      ctx.arc(x, 0, r, 0, 7);
      ctx.fill();
    }
  });

  return {
    scenes: [
      {
        title: '两只蚂蚁赛跑',
        say: '两块一样大的饼干。[bite]右边这块，被人咬掉了一个角。[ants]两只蚂蚁，一左一右，从同一个地方出发，[run]沿着饼干的边爬一圈。[q]哪一只走的路更长？',
        draw(s) {
          const U = 76;
          const g = (x0) => (p) => [x0 + p[0] * U, 480 - p[1] * U];
          const full = [[0, 0], [6, 0], [6, 4], [0, 4]];
          const cut = [[0, 0], [6, 0], [6, 2], [3, 2], [3, 4], [0, 4]];
          const A = full.map(g(110));
          const B = cut.map(g(710));
          const whole = s.poly(full.map(g(710)), { c: 'orange', w: 5, fill: 0.3 });
          const left = s.poly(A, { c: 'orange', w: 5, fill: 0.3 });
          const right = s.poly(B, { c: 'orange', w: 5, fill: 0.3 });
          const piece = s.poly([[3, 2], [6, 2], [6, 4], [3, 4]].map(g(710)), { c: 'orange', w: 5, fill: 0.3 });
          s.at(0).group(left, whole).pop(0.5, { gap: 0.2 });
          s.at('bite').group(whole).hide(0.05);
          s.at('bite').group(right, piece).show(0.05);
          piece.move([70, -60], 0.7);
          piece.hide(0.4, { delay: 0.6 });
          const d = [s.num(0), s.num(0)];
          const paths = [A, B].map((p, i) => s.path(() => trail(p, d[i].v), { c: 'gold', w: 9 }));
          const bugs = [A, B].map((p, i) => ant(s, () => walk(p, d[i].v), () => walk(p, d[i].v + 3)));
          s.at('ants').group(paths).show(0.2);
          s.at('ants').group(bugs).show(0.4, { gap: 0.3 });
          s.at('ants', 0.8).group(paths).pulse(0.6);
          s.at('run');
          // 先走一小半，答案留到后面
          d[0].to(8.2 * U, 3.6, { ease: 'in' });
          d[1].to(8.2 * U, 3.6, { ease: 'in' });
          s.at('q').group(s.label('?', [338, 328], { size: 110, c: 'gold' }), s.label('?', [820, 390], { size: 110, c: 'gold' })).pop();
        },
        ask: { q: '绕饼干爬一圈，哪只蚂蚁走得远？', options: ['左边的，饼干完整', '右边的，要拐更多弯', '一样远'], why: '先记住你的答案。要比一圈有多长，得有个好办法。' },
      },
      {
        title: '一圈有多长',
        say: '绕着边走一圈，一共有多长，就叫[name]周长。怎么量呢？[peel]把这一圈边，从角上剪开，[flat]拉直，铺成一条线。[r1]长，6 厘米；宽，4 厘米；[r2]又一条长，又一条宽。[sum]一共 20 厘米。',
        draw(s) {
          const U = 56;
          const x0 = 80;
          const X = 472;
          const Y = 300;
          const cols = ['gold', 'blue', 'gold', 'blue'];
          const len = [6, 4, 6, 4];
          const start = [0, 6, 10, 16];
          // 每条边从长方形上的位置，变到直线上的位置
          const home = [[[0, 4], [6, 4]], [[6, 4], [6, 0]], [[6, 0], [0, 0]], [[0, 0], [0, 4]]];
          const m = s.num(0);
          const at = (i, k) => {
            const h = home[i][k];
            const from = [X + h[0] * U, Y - h[1] * U];
            const to = [x0 + (start[i] + k * len[i]) * U, 470];
            // 边长不变：先转平，再落到直线上
            const ang = [0, PI / 2, PI, -PI / 2][i] * (1 - m.v);
            const mid = (n) => [lerp((X + ((home[i][0][0] + home[i][1][0]) / 2) * U), x0 + (start[i] + len[i] / 2) * U, m.v), lerp(Y - ((home[i][0][1] + home[i][1][1]) / 2) * U, 470, m.v)][n];
            const r = (k - 0.5) * len[i] * U;
            return m.v === 0 ? from : m.v === 1 ? to : [mid(0) + r * Math.cos(ang), mid(1) + r * Math.sin(ang)];
          };
          const body = s.poly([[0, 0], [6, 0], [6, 4], [0, 4]].map(([a, b]) => [X + a * U, Y - b * U]), { c: 'orange', w: 0, fill: 0.25 });
          const bars = range(4).map((i) => s.line(() => at(i, 0), () => at(i, 1), { c: cols[i], w: 11 }));
          s.at(0).group(body).show();
          s.at(0).group(bars).draw(0.55, { gap: 0.45 });
          const nm = s.label('周长：一圈的长度', [640, 370], { size: 50 });
          s.at('name').group(nm).show();
          s.at('peel').group(nm).hide(0.3);
          s.at('peel');
          bars[0].pulse(0.6, { by: 1.7 });
          s.at('flat');
          m.to(1, 1.7);
          const lab = (i, t) => s.label(t, [x0 + (start[i] + len[i] / 2) * U, 425], { size: 40, c: cols[i] });
          s.at('r1').group(lab(0, '长 6'), lab(1, '宽 4')).pop(0.4, { gap: 0.9 });
          s.at('r2').group(lab(2, '长 6'), lab(3, '宽 4')).pop(0.4, { gap: 0.7 });
          s.at('sum');
          s.brace([x0, 485], [x0 + 20 * U, 485], { side: -1, c: 'green', label: '周长 20 厘米', lab: { size: 46 }, h: 26, lgap: 34 }).draw(0.9);
        },
      },
      {
        title: '弯的也能量',
        say: '边是弯的怎么办？[wrap]拿一根线，沿着树叶绕上一圈，[pull]再把线拉直，[ruler]拿尺子一量，14 厘米，这就是树叶的周长。[gap]不过要当心：图形得是封口的。这里有个缺口，[stop]蚂蚁走到头就断了路，走不成一圈，也就没有周长。',
        draw(s) {
          const N = 160;
          const L = 840; // 一圈的长度：60 像素是 1 厘米，正好 14 厘米
          // 树叶的轮廓，先按弧长重新取点，再缩放到周长正好是 L
          const raw = (t) => { const u = t < 0.5 ? t * 2 : 2 - t * 2; return [Math.cos(PI * u) * -1.9, (t < 0.5 ? 1 : -1) * Math.sin(PI * u) ** 1.25 * 1.05]; };
          const fine = range(4001).map((i) => raw(i / 4000));
          const acc = [0];
          for (let i = 1; i < fine.length; i++) acc.push(acc[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
          const K = L / acc[4000];
          let j = 0;
          const leaf = range(N + 1).map((i) => {
            while (j < 4000 && acc[j] < (i / N) * acc[4000]) j++;
            return [640 + fine[j][0] * K, 215 - fine[j][1] * K];
          });
          // 每一小段的方向，慢慢都转成水平：线的长度始终不变
          const dir = [];
          for (let i = 0; i < N; i++) {
            let a = Math.atan2(leaf[i + 1][1] - leaf[i][1], leaf[i + 1][0] - leaf[i][0]);
            if (i) while (a - dir[i - 1] > PI) a -= 2 * PI;
            if (i) while (a - dir[i - 1] < -PI) a += 2 * PI;
            dir.push(a);
          }
          const m = s.num(0);
          const string = () => {
            const p = [[0, 0]];
            for (const a of dir) p.push([p[p.length - 1][0] + (L / N) * Math.cos(a * (1 - m.v)), p[p.length - 1][1] + (L / N) * Math.sin(a * (1 - m.v))]);
            const at = [lerp(leaf[0][0], 220, m.v), lerp(leaf[0][1], 460, m.v)];
            return p.map(([x, y]) => [x + at[0], y + at[1]]);
          };
          const body = s.poly(leaf, { c: 'green', w: 3, fill: 0.3 });
          const vein = s.group(s.line(leaf[0], leaf[N / 2], { c: 'green', w: 3 }), [-1, 0, 1].flatMap((k) => [-1, 1].map((d) => s.line([640 + k * 80, 215], [690 + k * 80, 215 + d * 55], { c: 'green', w: 2 }))));
          const thread = s.path(string, { c: 'gold', w: 8 });
          s.at(0).group(body, vein).show(0.4);
          s.at('wrap');
          thread.draw(1.8);
          s.at('pull');
          m.to(1, 1.6);
          s.at('ruler');
          const ruler = s.custom((ctx, { c, p }) => {
            ctx.fillStyle = c('blue', 0.12);
            ctx.strokeStyle = c('blue');
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(190, 480, 900, 74, 8);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = c('blue');
            ctx.font = '28px KaTeX_Main, sans-serif';
            ctx.textAlign = 'center';
            for (let i = 0; i <= 28 * p; i++) {
              ctx.beginPath();
              ctx.moveTo(220 + i * 30, 480);
              ctx.lineTo(220 + i * 30, 480 + (i % 2 ? 14 : 24));
              ctx.stroke();
              if (i % 2 === 0) ctx.fillText(String(i / 2), 220 + i * 30, 536);
            }
          });
          ruler.draw(1);
          const n = s.label('14 厘米', [640, 400], { size: 50, c: 'gold' });
          n.pop(0.4, { delay: 1 });
          s.at('gap', -0.2).group(body, vein, thread, ruler, n).hide(0.4);
          const open = [[760, 170], [900, 170], [900, 500], [380, 500], [380, 170], [620, 170]];
          const d = s.num(0);
          s.at('gap', 0.3).group(s.path(open, { c: 'orange', w: 9 })).draw(1.2);
          s.at('gap', 1.6).group(s.arc([690, 170], 90, 0, PI * 2, { c: 'red', w: 4, dash: true })).show();
          const tour = s.path(() => trail(open, Math.max(0.1, d.v)), { c: 'gold', w: 10 });
          const total = 140 + 330 + 520 + 330 + 240;
          const bug = ant(s, () => walk(open, d.v), () => (d.v > total - 4 ? [walk(open, d.v)[0] + 5, 170] : walk(open, d.v + 3)));
          s.at('stop', -2).group(tour, bug).show(0.3);
          d.to(total, 4.4, { ease: 'io', delay: 0.2 });
          s.at('stop', 2.6).group(s.label('没有周长', [640, 335], { size: 60, c: 'red' })).pop();
        },
      },
      {
        title: '先算半圈',
        say: '不用每次都加四回。[half]从这个角，走到对面的角，正好是半圈：[lw]一条长，加一条宽。[other]剩下的半圈，一模一样。[f]所以，长方形的周长，等于长加宽的和，再乘 2。[drag]长变一变，这个办法照样管用。[sq]要是四条边一样长，那就是边长乘 4。',
        draw(s) {
          const U = 72;
          const n = s.num(6, { min: 4, max: 9, step: 1, label: '长', fmt: (v) => `${Math.round(v)} 厘米` });
          const a = { get v() { return Math.round(n.v); } }; // 只取整厘米，图和数一起跳
          const b = 4;
          const O = [80, 520];
          const P = (x, y) => [O[0] + x * U, O[1] - y * U];
          const body = s.poly(() => [P(0, 0), P(a.v, 0), P(a.v, b), P(0, b)], { c: 'orange', w: 0, fill: 0.22 });
          const ghost = s.poly(() => [P(0, 0), P(a.v, 0), P(a.v, b), P(0, b)], { c: 'dim', w: 4 });
          const h1 = s.path(() => [P(0, b), P(a.v, b), P(a.v, 0)], { c: 'gold', w: 11 });
          const h2 = s.path(() => [P(a.v, 0), P(0, 0), P(0, b)], { c: 'blue', w: 11 });
          s.at(0).group(body, ghost).show(0.4);
          s.at('half').group(h1).draw(1.6);
          s.at('lw').group(s.label(() => `长 ${a.v}`, () => P(a.v / 2, b), { size: 42, c: 'gold', dir: 'up', gap: 16 }), s.label('宽 4', () => P(a.v, b / 2), { size: 42, c: 'gold', dir: 'right', gap: 20 })).pop(0.4, { gap: 0.8 });
          s.at('other').group(h2).draw(1.4);
          s.at('f');
          const f = s.label('（长 + 宽）× 2', [985, 130], { size: 54 });
          f.show();
          const e = s.label(() => `(${a.v} + ${b}) × 2 = **${(a.v + b) * 2}**`, [985, 215], { size: 44, c: 'green' });
          e.show(0.4, { delay: 1.2 });
          s.at('drag');
          n.to(9, 1.3, { ease: 'lin' });
          n.to(4, 1.5, { delay: 1.5, ease: 'lin' });
          s.at('sq', 0.2).group(h1, h2).pulse(0.8, { by: 1.7 });
          s.label('正方形：边长 × 4', [985, 540], { size: 46 }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '把凹边推出去',
        say: '现在回到被咬掉一角的饼干。[up]把这条凹进去的横边，往上推，推到顶；[right]再把这条竖边，往右推，推到头。[same]边一点没变长，也没变短，可它拼成了原来的长方形！[ans]所以两只蚂蚁，走得一样远，都是 20 厘米。[less]饼干少了一块，一圈的长度却没少。',
        draw(s) {
          const U = 100;
          const O = [120, 540];
          const P = (x, y) => [O[0] + x * U, O[1] - y * U];
          const body = s.poly([[0, 0], [6, 0], [6, 2], [3, 2], [3, 4], [0, 4]].map((q) => P(...q)), { c: 'orange', w: 0, fill: 0.28 });
          const fixed = s.path([P(3, 4), P(0, 4), P(0, 0), P(6, 0), P(6, 2)], { c: 'gold', w: 9 });
          const h = s.line(P(3, 2), P(6, 2), { c: 'pink', w: 12 });
          const v = s.line(P(3, 4), P(3, 2), { c: 'blue', w: 12 });
          const gh = [s.line(P(3, 2), P(6, 2), { c: 'pink', w: 4, dash: true }), s.line(P(3, 4), P(3, 2), { c: 'blue', w: 4, dash: true })];
          s.at(0).group(body, fixed).show(0.4);
          s.at(0.2).group(h, v).show(0.4);
          s.at(1.4).group(h, v).pulse(0.8, { by: 1.7, gap: 0.3 });
          s.at('up').group(gh[0]).show(0.2);
          h.pulse(0.5, { by: 1.6 });
          const a1 = [s.arrow(P(4.5, 2.35), P(4.5, 3.6), { c: 'pink', w: 6 }), s.arrow(P(3.35, 3), P(5.6, 3), { c: 'blue', w: 6 })];
          s.at('up', 0.5).group(a1[0]).draw(0.6);
          h.move([0, -2 * U], 1.6, { delay: 0.3 });
          s.at('right').group(a1[0]).hide(0.3);
          s.at('right').group(gh[1]).show(0.2);
          v.pulse(0.5, { by: 1.6 });
          s.at('right', 0.4).group(a1[1]).draw(0.6);
          v.move([3 * U, 0], 1.6, { delay: 0.3 });
          s.at('same').group(a1[1]).hide(0.3);
          s.at('same', 0.3).group(fixed, h, v).pulse(0.9, { by: 1.6 });
          s.group(s.label('6', P(3, 0), { size: 46, dir: 'down', c: 'gold' }), s.label('4', P(0, 2), { size: 46, dir: 'left', c: 'gold', gap: 18 })).show();
          s.at('ans');
          const f = s.label('(6 + 4) × 2 = 20', [980, 260], { size: 56, c: 'green' });
          f.show();
          s.label('一样远', [980, 370], { size: 72, c: 'gold' }).pop(0.5, { delay: 0.7 });
          s.at('less').group(body).pulse(0.8);
          body.fill(0.5, 0.4);
          body.fill(0.28, 0.6, { delay: 0.6 });
          fixed.signal(1.4, { c: 'ink' });
        },
        ask: { q: '要是饼干不是缺一个角，而是从上边的**正中间**咬掉一块，像个“凹”字，一圈的长度会怎样？', options: ['还是不变', '变长了', '变短了'], answer: 1, why: '缺口在中间，把底下的横边推上去，刚好补平。可是缺口左右的两条竖边，没有地方可以去。' },
      },
      {
        title: '缺口在中间',
        say: '看这个“凹”字。[u]缺口底下的横边，推上去，正好补平。[two]可是缺口里还剩两条竖边，[left]推不出去，也得走。每条 2 厘米，[plus]所以要在 20 厘米上，再加两个 2 厘米，一共 24 厘米。[tour]算周长，就跟着蚂蚁走一圈，每条边，都别落下。',
        draw(s) {
          const U = 100;
          const O = [120, 540];
          const P = (x, y) => [O[0] + x * U, O[1] - y * U];
          const ptsU = [[0, 4], [0, 0], [6, 0], [6, 4], [4, 4], [4, 2], [2, 2], [2, 4]].map((q) => P(...q));
          const body = s.poly(ptsU, { c: 'orange', w: 0, fill: 0.28 });
          const outer = s.path([P(2, 4), P(0, 4), P(0, 0), P(6, 0), P(6, 4), P(4, 4)], { c: 'gold', w: 9 });
          const h = s.line(P(2, 2), P(4, 2), { c: 'pink', w: 12 });
          const v = [s.line(P(2, 4), P(2, 2), { c: 'blue', w: 12 }), s.line(P(4, 4), P(4, 2), { c: 'blue', w: 12 })];
          s.at(0).group(body, outer, h, v).show(0.4);
          s.at('u');
          h.pulse(0.5, { by: 1.6 });
          s.line(P(2, 2), P(4, 2), { c: 'pink', w: 4, dash: true }).show(0.2);
          h.move([0, -2 * U], 1.4, { delay: 0.4 });
          s.at('two').group(v).pulse(0.9, { by: 1.9, gap: 0.25 });
          s.at('left').group(s.label('2', P(2, 3), { size: 46, c: 'blue', dir: 'left', gap: 18 }), s.label('2', P(4, 3), { size: 46, c: 'blue', dir: 'right', gap: 18 })).pop(0.4, { gap: 0.3 });
          s.at('plus');
          const f = s.label('20 + 2 + 2 = 24', [985, 270], { size: 58, c: 'green' });
          f.show();
          f.pulse(0.8, { by: 1.12, delay: 1.6 });
          s.at('tour');
          const d = s.num(0);
          s.path(() => trail(ptsU, d.v), { c: 'lime', w: 12 }).show(0.1);
          ant(s, () => walk(ptsU, d.v), () => (d.v > 24 * U - 4 ? P(0, 5) : walk(ptsU, d.v + 3))).show(0.4);
          h.hide(0.4);
          d.to(24 * U, 5, { ease: 'io', delay: 0.3 });
        },
      },
    ],
  };
};
