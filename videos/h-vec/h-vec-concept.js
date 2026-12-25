// 向量的概念与线性运算
// 核心画面：划船的箭和水推的箭首尾相接，从起点直指终点的那支，就是船真正走的路；转动其中一支，和的长短跟着变
export default ({ PI, range, lerp, rnd }) => {
  const rad = (d) => (d * PI) / 180;
  const f1 = (v) => String(+v.toFixed(1)).replace('-', '−');
  const eq1 = (v) => `${Math.abs(v - +v.toFixed(1)) < 1e-6 ? '=' : '\\approx '}${f1(v)}`;
  /** 倍数写在向量前面：1 和 −1 不写数字 */
  const times = (v) => (Math.abs(v - 1) < 0.05 ? '' : Math.abs(v + 1) < 0.05 ? '-' : f1(v).replace('−', '-') + '\\,');
  /** 一段河：两岸在 y0 和 y1，水一直往右流 */
  const river = (s, y0, y1) => {
    const R = rnd(5);
    const ws = range(30).map(() => [R() * 1400, y0 + 24 + R() * (y1 - y0 - 48), 60 + R() * 45]);
    return s.custom((ctx, { t, c }) => {
      ctx.fillStyle = c('blue', 0.09);
      ctx.fillRect(0, y0, 1280, y1 - y0);
      ctx.fillStyle = c('green', 0.35);
      ctx.fillRect(0, y0 - 10, 1280, 10);
      ctx.fillRect(0, y1, 1280, 10);
      ctx.strokeStyle = c('blue', 0.32);
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (const [x, y, v] of ws) {
        const X = ((x + t * v) % 1400) - 60;
        ctx.beginPath();
        ctx.moveTo(X, y);
        ctx.lineTo(X + 44, y);
        ctx.stroke();
      }
    });
  };
  /** 小船：pos 是船的中心（像素），head 是船头往左偏的角度（弧度） */
  const boat = (s, pos, head = () => 0) => s.poly(() => {
    const [x, y] = pos();
    const h = head();
    return [[0, -36], [13, -18], [17, 6], [13, 28], [-13, 28], [-17, 6], [-13, -18]].map(([a, b]) => [x + a * Math.cos(h) + b * Math.sin(h), y - a * Math.sin(h) + b * Math.cos(h)]);
  }, { c: 'orange', fill: 0.55, w: 4 });

  return {
    scenes: [
      {
        title: '船被冲歪了',
        say: '一条小船，[go]船头正对着对岸划。可是靠岸的时候，[off]却偏到了下游。[push]因为水也在推它。[v1]船每秒往前划 4 米，[v2]水每秒往旁边推 3 米。[q]那船实际每秒走多少米？',
        draw(s) {
          const u = s.num(0);
          const A = [430, 530];
          const pos = () => [A[0] + 300 * u.v, A[1] - 400 * u.v];
          s.at(0.1);
          river(s, 90, 604).show(0.4);
          const flag = s.icon('🚩', [444, 46], { size: 60 });
          flag.show(0.4);
          const want = s.line(A, [430, 100], { c: 'dim', w: 3, dash: true });
          const trail = s.line(A, pos, { c: 'pink', w: 5, a: 0.75 });
          const va = s.arrow(pos, () => [pos()[0], pos()[1] - 200], { c: 'gold', w: 7 });
          const vb = s.arrow(pos, () => [pos()[0] + 150, pos()[1]], { c: 'blue', w: 7 });
          const la = s.label('划 4', () => [pos()[0] - 14, pos()[1] - 120], { dir: 'left', size: 42, c: 'gold' });
          const lb = s.label('推 3', () => [pos()[0] + 95, pos()[1] + 6], { dir: 'down', size: 42, c: 'blue', gap: 6 });
          const me = boat(s, pos);
          me.pop(0.5);
          s.at(0.6);
          want.draw(0.8);
          s.at('go');
          trail.show(0.1);
          u.to(1, 3.2, { ease: 'lin' });
          s.at('off', 0.2);
          const off = s.arrow([446, 128], [702, 128], { c: 'red', w: 6 });
          off.draw(0.7);
          const lo = s.label('下游', [574, 150], { dir: 'down', c: 'red', size: 38, gap: 6 });
          lo.show();
          s.at('push', 0.6).group(off, lo, trail).hide(0.4);
          u.to(0, 0.7, { delay: 0.2 });
          s.at('v1');
          va.draw(0.7);
          la.show(0.4, { delay: 0.3 });
          s.at('v2');
          vb.draw(0.7);
          lb.show(0.4, { delay: 0.3 });
          s.at('q');
          trail.show(0.1);
          u.to(0.46, 2.4);
          s.label('?', [400 + 45, 400], { size: 84, c: 'pink', weight: 700, dir: 'left', gap: 40 }).pop(0.5, { delay: 1 });
        },
        ask: { q: '划 4 米，推 3 米，同时发生。船实际每秒走多少米？', options: ['7 米，4 加 3', '5 米', '1 米，被抵消了一些'], answer: 1, why: '一个往前，一个往旁边，方向不同，长度不能直接加。把两支箭接起来量一量，就看见 5 了。' },
      },
      {
        title: '把箭接起来',
        say: '想象船和水轮流出力：[s1]先划一秒，往前 4 米；[s2]再让水推一秒，往旁边 3 米。[fine]轮流得越来越快，锯齿就贴成一条斜线，[real]这才是真正走的路。[five]直角边是 4 和 3，斜边是 5，不是 7。[name]又有大小、又有方向的量，叫向量。[law]两支箭首尾相接，从起点指向终点，就是它们的和。',
        draw(s) {
          const g = s.plane({ x: [-1.2, 4.2], y: [-0.5, 4.7], box: [60, 20, 640, 610], axes: false });
          const O = [0, 0];
          const T = [0, 4];
          const E = [3, 4];
          s.at(0.1);
          g.line([-1, 0], [4, 0], { c: 'green', w: 6, a: 0.5 }).draw(0.6);
          const m = s.num(0);
          const at = () => (m.v <= 1 ? [0, 4 * m.v] : [3 * (m.v - 1), 4]);
          const n = s.num(1);
          const cut = (up) => () => {
            const N = Math.round(n.v);
            return range(N).flatMap((k) => (up ? [[(3 * k) / N, (4 * k) / N], [(3 * k) / N, (4 * (k + 1)) / N], null] : [[(3 * k) / N, (4 * (k + 1)) / N], [(3 * (k + 1)) / N, (4 * (k + 1)) / N], null]));
          };
          const a = g.arrow(O, T, { c: 'gold', w: 8 });
          const b = g.arrow(T, E, { c: 'blue', w: 8 });
          const zig = [g.path(cut(true), { c: 'gold', w: 5 }), g.path(cut(false), { c: 'blue', w: 5 })];
          const c = g.arrow(O, E, { c: 'pink', w: 8 });
          const la = g.label('4', [0, 2], { dir: 'left', size: 50, c: 'gold' });
          const lb = g.label('3', [1.5, 4], { dir: 'up', size: 50, c: 'blue', gap: 8 });
          const me = boat(s, () => g.P(at()));
          me.pop(0.4);
          s.at('s1');
          a.draw(1);
          m.to(1, 1);
          la.show(0.4, { delay: 0.5 });
          s.at('s2');
          b.draw(1);
          m.to(2, 1);
          lb.show(0.4, { delay: 0.5 });
          s.at('fine');
          me.hide(0.3);
          s.group(a, b).dim(0.18);
          s.group(zig).show(0.2);
          s.stagger([2, 4, 8, 16, 40], 0.62, (k) => n.to(k, 0));
          s.at('real');
          c.draw(1);
          s.group(zig).hide(0.8, { delay: 0.6 });
          s.at('five');
          s.group(a, b).undim(0.4);
          g.right([0, 3], T, [1, 4], { c: 'ink', r: 30 }).draw(0.5);
          g.label('5', [1.5, 2], { dir: 'dr', size: 60, c: 'pink', gap: 10 }).pop(0.5, { delay: 0.9 });
          const no = s.tex('\\gold{4}+\\blue{3}=7', [960, 150], { size: 66 });
          no.show(0.4, { delay: 0.6 });
          s.line([835, 165], [1085, 135], { c: 'red', w: 6 }).draw(0.5, { delay: 2 });
          s.at('name');
          const nm = s.label('向量：有大小，有方向', [960, 300], { size: 42 });
          nm.write(1);
          s.group(a, b, c).pulse(0.8, { by: 1.7, gap: 0.35 });
          s.at('law');
          a.signal(0.9, { c: 'ink' });
          b.signal(0.8, { c: 'ink', delay: 0.9 });
          c.signal(1.2, { c: 'ink', delay: 2 });
          g.label('$\\vec a$', [0, 2.75], { dir: 'left', size: 50, c: 'gold' }).show();
          g.label('$\\vec b$', [2.35, 4], { dir: 'up', size: 50, c: 'blue', gap: 8 }).show(0.5, { delay: 0.6 });
          s.tex('\\gold{\\vec a}+\\blue{\\vec b}=\\pink{\\vec c}', [960, 450], { size: 88 }).write(1.4, { delay: 1.6 });
        },
      },
      {
        title: '搬到哪里都是它',
        say: '向量只认大小和方向，不认地方。[mv]把这支箭搬到这里，搬到那里，[same]还是同一个向量。[turn]可要是转了个角度，[diff]哪怕一样长，也不再是它了。[swap]先走 a 再走 b，[two]或者先走 b 再走 a，[par]正好围成一个平行四边形，到的是同一个地方。',
        draw(s) {
          const g = s.plane({ x: [0, 12.4], y: [0, 6.1], box: [20, 15, 1240, 610], axes: false });
          const L = 2.9;
          const t0 = rad(36);
          const px = s.num(0.9);
          const py = s.num(1);
          const th = s.num(t0);
          const to = (p, t = t0) => [p[0] + L * Math.cos(t), p[1] + L * Math.sin(t)];
          const spots = [[0.9, 1], [4.6, 3.5], [8.6, 1.2]];
          const ghosts = spots.slice(0, 2).map((p) => g.arrow(p, to(p), { c: 'gold', w: 6 }));
          const me = g.arrow(() => [px.v, py.v], () => to([px.v, py.v], th.v), { c: 'gold', w: 8 });
          s.at(0.2);
          me.draw(0.8);
          const la = g.label('$\\vec a$', () => { const p = to([px.v, py.v], th.v); return [(px.v + p[0]) / 2, (py.v + p[1]) / 2]; }, { dir: 'ul', size: 52, c: 'gold', gap: 10 });
          la.show();
          s.at('mv');
          ghosts[0].show(0.1);
          px.to(4.6, 1.1);
          py.to(3.5, 1.1);
          s.wait(1.4);
          ghosts[1].show(0.1);
          px.to(8.6, 1.1);
          py.to(1.2, 1.1);
          s.at('same', 0.3);
          s.group(ghosts, me).pulse(0.8, { by: 1.6, gap: 0.2 });
          const eq = s.label('一样长，一样的方向', [300, 90], { size: 40 });
          eq.show();
          s.at('turn');
          la.hide(0.3);
          th.to(rad(118), 1.4);
          me.color('red', 1);
          s.group(ghosts).dim(0.35);
          s.at('diff');
          const ne = g.label('$\\neq\\vec a$', [8.9, 3.2], { size: 64, c: 'red', dir: 'right' });
          ne.pop();
          s.at('swap').group(ghosts, me, eq, ne).hide(0.3);
          s.at('swap', 0.1);
          const O = [0.9, 0.7];
          const A = [2.3, 4];
          const B = [6, 1.8];
          const C = [7.4, 5.1];
          const fill = g.poly([O, A, C, B], { c: 'violet', w: 0, fill: 0.16 });
          const a1 = g.arrow(O, A, { c: 'gold', w: 8, label: '$\\vec a$', dir: 'left', lab: { size: 48 } });
          const b1 = g.arrow(A, C, { c: 'blue', w: 8, label: '$\\vec b$', dir: 'up', lab: { size: 48 } });
          const b2 = g.arrow(O, B, { c: 'blue', w: 8, label: '$\\vec b$', dir: 'down', lab: { size: 48 } });
          const a2 = g.arrow(B, C, { c: 'gold', w: 8, label: '$\\vec a$', dir: 'right', lab: { size: 48 } });
          a1.draw(0.8);
          b1.draw(0.9, { delay: 0.9 });
          s.at('two');
          b2.draw(0.8);
          a2.draw(0.9, { delay: 0.8 });
          s.at('par');
          fill.show(0.6);
          const d = g.arrow(O, C, { c: 'pink', w: 8 });
          d.draw(1, { delay: 0.5 });
          s.tex('\\gold{\\vec a}+\\blue{\\vec b}=\\blue{\\vec b}+\\gold{\\vec a}', [1040, 300], { size: 66 }).write(1.2, { delay: 0.6 });
          const end = g.dot(C, { c: 'ink', r: 13 });
          end.pop(0.5, { delay: 1.6 });
          end.pulse(0.9, { by: 1.8, delay: 2.2 });
        },
      },
      {
        title: '4 和 3 有多长',
        say: '一支长 4，一支长 3，[open]合起来多长？得看夹角。[zero]方向相同，才真的是 7；[wide]夹角张大，和就缩短；[ninety]直角时是 5；[opp]完全相反，只剩 1。[so]从 1 到 7，哪个数都有可能。[trap]看见两个长度就直接相加，多半是错的。',
        draw(s) {
          const th = s.num(60, { min: 0, max: 180, step: 1, label: '夹角', fmt: (v) => `${Math.round(v)}°` });
          const g = s.plane({ x: [-0.3, 7.5], y: [-0.7, 3.4], box: [50, 20, 780, 410], axes: false });
          const O = [0, 0];
          const A = [4, 0];
          const C = () => [4 + 3 * Math.cos(rad(th.v)), 3 * Math.sin(rad(th.v))];
          const len = () => Math.sqrt(25 + 24 * Math.cos(rad(th.v)));
          s.at(0.1);
          const arc = g.arc(A, 3, 0, PI, { c: 'blue', w: 2.5, a: 0.4, glow: 0 });
          const ext = g.line(A, [5.1, 0], { c: 'faint', w: 3, dash: true });
          const a = g.arrow(O, A, { c: 'gold', w: 8 });
          const b = g.arrow(A, C, { c: 'blue', w: 8 });
          const c = g.arrow(O, C, { c: 'pink', w: 8 });
          a.draw(0.7);
          g.label('4', [2, 0], { dir: 'down', size: 46, c: 'gold', gap: 8 }).show(0.4, { delay: 0.3 });
          b.draw(0.7, { delay: 0.8 });
          g.label('3', () => [4 + 1.5 * Math.cos(rad(th.v)) + 0.32 * Math.sin(rad(th.v)), 1.5 * Math.sin(rad(th.v)) - 0.32 * Math.cos(rad(th.v))], { size: 46, c: 'blue', gap: 0 }).show(0.4, { delay: 1.1 });
          s.at('open');
          c.draw(0.8);
          arc.draw(0.8);
          ext.show(0.4);
          const ang = g.angle([5, 0], A, C, { r: 46, c: 'ink', w: 4 });
          ang.show(0.4);
          const n = s.numline({ x: [0, 7], at: [g.P(O)[0], 520, 7 * g.u], step: 1, size: 30 });
          n.show(0.4);
          const bar = n.line(0, len, { c: 'pink', w: 12 });
          bar.show(0.4, { delay: 0.3 });
          n.dot(len, { c: 'pink', r: 12 }).show(0.4, { delay: 0.3 });
          s.label(() => `夹角 $${Math.round(th.v)}^\\circ$`, [1050, 130], { size: 46 }).show();
          s.tex(() => `|\\gold{\\vec a}+\\blue{\\vec b}|${eq1(len())}`, [1050, 250], { size: 66, c: 'pink' }).show(0.5, { delay: 0.4 });
          s.at('zero', -0.3);
          th.to(0, 1);
          s.at('wide');
          th.to(75, 1.6);
          s.at('ninety', -0.3);
          th.to(90, 0.6);
          c.pulse(0.7, { by: 1.6, delay: 0.7 });
          s.at('opp', -0.2);
          th.to(180, 1.3);
          s.at('so');
          th.to(0, 1.8);
          th.to(120, 1.8, { delay: 1.9 });
          s.at('trap', 0.3);
          const w = s.tex(() => (th.v < 0.5 ? '=4+3' : '<4+3'), [1050, 390], { size: 70, c: 'red' });
          w.pop();
          w.pulse(0.9, { by: 1.2, delay: 1.4 });
        },
      },
      {
        title: '减法朝哪边',
        say: '减法呢？[o]让两支箭从同一点出发。a 减 b，问的是：[q]b 再加上哪一支，才等于 a？[go]那就从 b 的箭头，走到 a 的箭头。[bad]反过来画，就成了 b 减 a，考试最爱考这个。',
        draw(s) {
          const g = s.plane({ x: [0, 6.8], y: [0, 5.4], box: [40, 20, 730, 600], axes: false });
          const O = [0.6, 0.6];
          const A = [6, 1.7];
          const B = [2.1, 4.8];
          const e0 = s.tex('\\gold{\\vec a}-\\blue{\\vec b}=\\,?', [1000, 150], { size: 80 });
          s.at(0.1);
          e0.show();
          s.at('o');
          g.dot(O, { c: 'ink', r: 11 }).pop();
          const a = g.arrow(O, A, { c: 'gold', w: 8, label: '$\\vec a$', dir: 'down', lab: { size: 52 } });
          const b = g.arrow(O, B, { c: 'blue', w: 8, label: '$\\vec b$', dir: 'left', lab: { size: 52 } });
          a.draw(0.8);
          b.draw(0.8, { delay: 0.7 });
          s.at('q');
          const e1 = s.tex('\\blue{\\vec b}\\;+\\;\\pink{?}\\;=\\gold{\\vec a}', [1000, 290], { size: 80 });
          e1.write(1);
          b.signal(1, { c: 'ink', delay: 0.8 });
          s.at('go');
          const d = g.arrow(B, A, { c: 'pink', w: 8 });
          d.draw(1.1);
          g.label('$\\vec a-\\vec b$', [3.75, 3.1], { dir: 'dl', size: 48, c: 'pink', gap: 6 }).show(0.5, { delay: 0.7 });
          e0.hide(0.3);
          e1.set('$\\blue{\\vec b}+\\pink{(\\vec a-\\vec b)}=\\gold{\\vec a}$', 0.5, { size: 66 });
          g.dot(A, { c: 'gold', r: 14 }).pop(0.5, { delay: 1.2 });
          s.at('bad');
          const off = [0.42, 0.53];
          const f = s.num(0);
          const M = [(A[0] + B[0]) / 2 + off[0], (A[1] + B[1]) / 2 + off[1]];
          const half = Math.hypot(A[0] - B[0], A[1] - B[1]) / 2;
          const t0 = Math.atan2(A[1] - B[1], A[0] - B[0]);
          const end = (k) => () => [M[0] + k * half * Math.cos(t0 + f.v), M[1] + k * half * Math.sin(t0 + f.v)];
          const r = g.arrow(end(-1), end(1), { c: 'red', w: 6 });
          r.show(0.4);
          f.to(PI, 1.3, { delay: 0.5 });
          const lr = g.label('$\\vec b-\\vec a$', [M[0] + 0.1, M[1] + 0.1], { dir: 'ur', size: 48, c: 'red', gap: 6 });
          lr.show(0.4, { delay: 1.8 });
          s.group(r, lr).pulse(0.8, { by: 1.4, delay: 3 });
          s.label('从减去的那支，指向被减的那支', [1012, 420], { size: 34 }).show(0.5, { delay: 3.4 });
          d.signal(1.1, { c: 'ink', delay: 3.6 });
        },
      },
      {
        title: '伸长和掉头',
        say: '向量还能乘一个数。[two]乘 2，长一倍；[half]乘二分之一，短一半；[neg]乘负 1，掉个头。[line]让这个数一路变，箭头就画出一整条直线。[col]所以两支箭平行，就是说，一支是另一支的若干倍。',
        draw(s) {
          const k = s.num(1, { min: -2.5, max: 2.5, step: 0.1, label: '倍数 $\\lambda$', fmt: (v) => v.toFixed(1).replace('-', '−') });
          const g = s.plane({ x: [-6, 6], y: [-3, 3], box: [30, 20, 1220, 610], axes: false });
          const v = [1.9, 0.75];
          const O = [0, 0];
          const up = [-0.2, 0.52];
          const line = g.line([-2.8 * v[0], -2.8 * v[1]], [2.8 * v[0], 2.8 * v[1]], { c: 'violet', w: 3, a: 0.7 });
          const tip = () => [k.v * v[0], k.v * v[1]];
          const a = g.arrow(up, [up[0] + v[0], up[1] + v[1]], { c: 'gold', w: 7, label: '$\\vec a$', dir: 'ul', lab: { size: 50, gap: 8 } });
          const b = g.arrow(O, () => (Math.abs(k.v) < 0.05 ? null : tip()), { c: 'pink', w: 9 });
          s.at(0.1);
          a.draw(0.8);
          b.show(0.4, { delay: 0.7 });
          g.dot(O, { c: 'ink', r: 9 }).show(0.4, { delay: 0.7 });
          g.label(() => `$${times(k.v)}\\vec a$`, () => [tip()[0] + 0.15, tip()[1] - 0.12], { dir: 'dr', size: 54, c: 'pink', gap: 6 }).show(0.4, { delay: 0.8 });
          s.at('two', -0.2);
          k.to(2, 0.9);
          s.at('half', -0.2);
          k.to(0.5, 0.9);
          s.at('neg', -0.2);
          k.to(-1, 1);
          s.at('line');
          line.draw(1.4);
          k.to(-2.5, 0.9);
          k.to(2.5, 2.6, { delay: 1 });
          s.at('col');
          const e = s.tex('\\pink{\\vec b}=\\lambda\\,\\gold{\\vec a}', [300, 130], { size: 84 });
          e.write(0.9);
          s.tex('(\\vec a\\neq\\vec 0)', [300, 220], { size: 44, c: 'dim' }).show(0.4, { delay: 0.9 });
          k.to(1.5, 1.2, { delay: 0.6 });
          s.group(a, b).signal(1.1, { c: 'ink', gap: 0.3, delay: 2 });
        },
        ask: { q: '水还是那样流。想正对着对岸靠岸，船头该朝哪边？', options: ['还是正对着，用力划就行', '往上游偏一点', '往下游偏一点'], answer: 1, why: '划船的箭加上水推的箭，和要笔直朝前。水往下游推，船头就得往上游偏，才能抵消掉。' },
      },
      {
        title: '船头朝哪边',
        say: '回到河边。[want]想笔直过河，两支箭的和得指向正前方。[w]先画水推的，[b]再接上划船的，[swing]转动它，直到终点落在正前方。[go]船头往上游偏一点，船就笔直过去了，[slow]只是每秒才前进 2.6 米。[fin]带方向的量，别急着加大小，先把箭接起来。',
        draw(s) {
          const best = (Math.asin(3 / 4) * 180) / PI;
          const ph = s.num(0, { min: 0, max: 70, step: 1, label: '船头往上游偏', fmt: (v) => `${Math.round(v)}°` });
          const U = 105;
          const O = [430, 540];
          const at = ([x, y]) => [O[0] + x * U, O[1] - y * U];
          const tip = () => [3 - 4 * Math.sin(rad(ph.v)), 4 * Math.cos(rad(ph.v))];
          const go = s.num(0);
          const pos = () => at([(tip()[0] / tip()[1]) * 4.05 * go.v, 4.05 * go.v]);
          s.at(0.1);
          river(s, 90, 604).show(0.4);
          s.icon('🚩', [444, 46], { size: 60 }).show(0.4);
          const me = boat(s, pos, () => rad(ph.v));
          const want = s.line(O, [430, 96], { c: 'dim', w: 4, dash: true });
          s.at('want');
          want.draw(1);
          const b = s.arrow(O, at([3, 0]), { c: 'blue', w: 8 });
          const a = s.arrow(at([3, 0]), () => at(tip()), { c: 'gold', w: 8 });
          const c = s.arrow(O, () => at(tip()), { c: 'pink', w: 8 });
          s.at('w');
          b.draw(0.8);
          s.label('推 3', at([1.8, 0]), { dir: 'down', size: 40, c: 'blue', gap: 8 }).show(0.4, { delay: 0.4 });
          s.at('b');
          a.draw(0.8);
          s.label('划 4', () => at([(3 + tip()[0]) / 2 + 0.55 * Math.cos(rad(ph.v)), tip()[1] / 2 + 0.42 * Math.sin(rad(ph.v))]), { size: 40, c: 'gold' }).show(0.4, { delay: 0.4 });
          c.show(0.4, { delay: 0.9 });
          const t1 = s.label(() => `往前 ${f1(tip()[1])} 米`, [1060, 210], { size: 44, c: 'pink' });
          const t2 = s.label(() => {
            const x = tip()[0];
            return Math.abs(x) < 0.05 ? '不偏了' : `往${x > 0 ? '下' : '上'}游偏 ${f1(Math.abs(x))} 米`;
          }, [1060, 290], { size: 44 });
          s.group(t1, t2).show(0.4, { gap: 0.2, delay: 0.6 });
          s.at('swing');
          ph.to(best, Math.max(1.6, s.span('swing', 'go') - 0.4));
          s.at('go', -0.3);
          me.show(0.4);
          s.at('go', 0.2);
          go.to(1, 3, { ease: 'lin' });
          s.at('slow');
          t1.pulse(1, { by: 1.25 });
          s.at('fin');
          b.signal(0.8, { c: 'ink' });
          a.signal(1, { c: 'ink', delay: 0.8 });
          c.signal(1, { c: 'ink', delay: 1.8 });
          s.tex('\\gold{\\vec a}+\\blue{\\vec b}=\\pink{\\vec c}', [1060, 430], { size: 72 }).write(1.2, { delay: 0.6 });
        },
      },
    ],
  };
};
