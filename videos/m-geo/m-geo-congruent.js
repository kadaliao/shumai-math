// 全等三角形
// 核心画面：一条边像钟摆一样垂下来，摆过去碰到底边两次，造出两个不一样的三角形
export default ({ PI, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const deg = (r) => (r * 180) / PI;
  const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  // 那块玻璃：两道裂缝把它分成上、中、下三块
  const A = [2.9, 5];
  const B = [0, 0];
  const C = [7, 0];
  const crack = (t1, t2, jag) => {
    const [p, q] = [mix(B, A, t1), mix(C, A, t2)];
    return [p, ...jag.map((d, i) => { const m = mix(p, q, (i + 1) / (jag.length + 1)); return [m[0], m[1] + d]; }), q];
  };
  const up = crack(0.66, 0.6, [0.22, -0.2, 0.18, -0.12]);
  const low = crack(0.3, 0.27, [-0.2, 0.24, -0.18, 0.2, -0.14]);
  const G1 = [A, ...up];
  const G2 = [...up, ...[...low].reverse()];
  const G3 = [...low, C, B];

  return {
    scenes: [
      {
        title: '碎了一块玻璃',
        say: '一块三角形的玻璃，[crash]掉在地上，碎成三块。要去店里配一块一模一样的。[three]三块全带去当然行，可是太麻烦。[one]要是只准带一块，带哪一块就够了？',
        draw(s) {
          const g = s.plane({ x: [-2.2, 9.2], y: [-0.9, 5.9], box: [60, 20, 1160, 620], axes: false });
          const ps = [G1, G2, G3].map((p) => g.poly(p, { c: 'blue', w: 4.5, fill: 0.24 }));
          const rim = g.poly([A, B, C], { c: 'blue', w: 5, fill: 0.24 });
          const floor = g.line([-2.2, -0.35], [9.2, -0.35], { c: 'dim', w: 4 });
          const drop = [0, 1.0];
          s.at(0).group(floor).draw(0.5);
          s.at(0).group(rim).move(drop, 0);
          rim.show(0.5);
          s.at('crash', -0.1);
          rim.move([0, 0], 0.45, { ease: 'in' });
          s.wait(0.45);
          rim.hide(0.05);
          s.group(ps).show(0.05);
          const go = [[[-0.95, 0.46], 0.13], [[0.55, 0.12], -0.07], [[-0.15, -0.22], 0]];
          ps.forEach((p, i) => { p.move(go[i][0], 0.5, { ease: 'out' }); p.turn(go[i][1], 0.5, { ease: 'out' }); });
          s.at('three');
          s.group(ps).pulse(0.6, { by: 1.9, gap: 0.35 });
          s.at('one', -0.1);
          const at = [[2.98, 4.02], [3.95, 2.3], [3.5, 0.55]];
          s.stagger([0, 1, 2], 0.55, (i) => {
            s.group(ps.filter((_, j) => j !== i)).dim(0.35, 0.25);
            ps[i].undim(0.25);
            ps[i].pulse(0.6, { by: 2 });
            g.label(`**${i + 1}**`, [at[i][0] + go[i][0][0], at[i][1] + go[i][0][1]], { size: 62 }).pop();
          });
          s.wait(0.7).group(ps).undim(0.4);
          s.group(ps).pulse(0.7, { by: 1.6, gap: 0.3, delay: 0.5 });
        },
        ask: { q: '只带一块去，带哪一块，师傅就能配出原来的玻璃？', options: ['第 1 块，它有一个完整的角', '第 2 块，它在正中间，左右两边都沾着', '第 3 块，它有一条完整的边和两个角'], answer: 2, why: '第 3 块上有“两个角，和夹在中间的一条边”。凭什么这三样就够？我们一样一样试。' },
      },
      {
        title: '三根棍子锁死了',
        say: '三角形有三条边、三个角，[six]一共六个量。能不能只对上三个，就保证完全重合？[sss]先试三条边。三根棍子两头钉牢，[push]怎么推都推不动，形状锁死了。[quad]四根棍子呢？一推就歪。[lock]所以三边对应相等，两个三角形一定全等，记作 SSS。',
        draw(s) {
          const g = s.plane({ x: [0, 12], y: [-0.6, 5.4], box: [40, 20, 1200, 610], axes: false });
          const T = [[0.9, 0.5], [5.3, 0.5], [2.4, 4.1]];
          const wob = s.num(0);
          const V = T.map((p, i) => () => [p[0] + (i === 2 ? wob.v : 0), p[1]]);
          const side = [[0, 1], [1, 2], [2, 0]].map(([a, b], i) => g.line(V[a], V[b], { c: ['gold', 'pink', 'blue'][i], w: 13 }));
          const pins = V.map((p) => g.dot(p, { c: 'ink', r: 12 }));
          s.at(0).group(side).draw(0.5, { gap: 0.2 });
          s.at(0.8).group(pins).pop(0.3, { gap: 0.1 });
          const ang = [[1, 0, 2], [2, 1, 0], [0, 2, 1]].map(([a, o, b]) => g.angle(V[a], V[o], V[b], { c: 'green', r: 66, fill: 0.4 }));
          const six = s.label('3 条边 ＋ 3 个角', [900, 150], { size: 48 });
          s.at('six', -0.4);
          six.show(0.4);
          s.group(side).pulse(0.5, { by: 1.5, gap: 0.2 });
          s.wait(0.8).group(ang).draw(0.4, { gap: 0.2 });
          s.at('sss', -0.2).group(ang, six).hide(0.4);
          const tag = g.label('SSS', [3, 1.6], { size: 60 });
          const hand = s.icon('👉', () => { const p = g.P(V[2]()); return [p[0] - 62 + hx.v, p[1]]; }, { size: 70 });
          const hx = s.num(-90);
          s.at('push', -0.4);
          hand.show(0.2);
          hx.to(0, 0.4);
          s.wait(0.5);
          range(4).forEach((i) => { wob.to(i % 2 ? 0 : 0.05, 0.16, { delay: i * 0.17 }); });
          s.wait(0.9);
          hx.to(-80, 0.3);
          hx.to(0, 0.25, { delay: 0.35 });
          range(4).forEach((i) => { wob.to(i % 2 ? 0 : 0.05, 0.16, { delay: 0.6 + i * 0.17 }); });
          // 四根棍子
          const th = s.num(90);
          const L = 3;
          const Q = [[6.5, 0.5], [9.4, 0.5]];
          const top = (i) => () => [Q[i][0] + L * Math.cos(rad(th.v)), Q[i][1] + L * Math.sin(rad(th.v))];
          const four = [g.line(Q[0], Q[1], { c: 'gold', w: 13 }), g.line(Q[1], top(1), { c: 'pink', w: 13 }), g.line(top(1), top(0), { c: 'violet', w: 13 }), g.line(top(0), Q[0], { c: 'blue', w: 13 })];
          const pin4 = [Q[0], Q[1], top(1), top(0)].map((p) => g.dot(p, { c: 'ink', r: 12 }));
          s.at('quad', -0.3);
          hand.hide(0.2);
          s.group(four, pin4).show(0.4);
          const hand2 = s.icon('👉', () => { const p = g.P(top(0)()); return [p[0] - 62, p[1]]; }, { size: 70 });
          hand2.show(0.3);
          s.wait(0.7);
          th.to(48, 1);
          s.wait(1.2);
          th.to(78, 0.6);
          s.wait(0.6);
          th.to(40, 0.9);
          s.at('lock', 0.2);
          s.group(four, pin4, hand2).dim(0.25);
          s.group(side).pulse(0.8, { by: 1.5, gap: 0.2 });
          tag.pop();
          tag.pulse(0.9, { by: 1.2, delay: 1.2 });
        },
      },
      {
        title: '一个张口',
        say: '再试两条边。[two]两条边连在一起，像一把剪刀。[swing]张口一开一合，第三条边就跟着变长变短。[fix]可一旦把张口的角度定住，[third]两个端点就钉死了，第三条边没得选。两边和它们的夹角，也够用，记作 SAS。',
        draw(s) {
          const g = s.plane({ x: [-3.4, 7], y: [-0.6, 5.2], box: [40, 20, 820, 610], axes: false });
          const th = s.num(50, { min: 30, max: 120, step: 1, label: '夹角', fmt: (v) => `${Math.round(v)}°` });
          const O = [0, 0];
          const Y = [6, 0];
          const X = () => [5 * Math.cos(rad(th.v)), 5 * Math.sin(rad(th.v))];
          const d = () => Math.sqrt(25 + 36 - 60 * Math.cos(rad(th.v)));
          const third = g.line(X, Y, { c: 'pink', w: 8, dash: true });
          const a = g.line(O, Y, { c: 'gold', w: 11 });
          const b = g.line(O, X, { c: 'blue', w: 11 });
          const dots = [O, Y, X].map((p) => g.dot(p, { c: 'ink', r: 12 }));
          s.at(0.1).group(a, b).draw(0.7, { gap: 0.2 });
          s.group(dots).pop(0.3, { gap: 0.15, delay: 0.5 });
          const ang = g.angle(Y, O, X, { c: 'green', r: 80, fill: 0.45, label: () => `$${Math.round(th.v)}^\\circ$`, lgap: 52, lab: { size: 42 } });
          s.at('two');
          ang.draw(0.5);
          const row = s.group(s.label('两条边　**5、6**', [1050, 150], { size: 44 }), s.label(() => `夹角　$\\green{${Math.round(th.v)}^\\circ}$`, [1050, 250], { size: 44 }));
          row.show(0.4, { gap: 0.5 });
          s.at('swing');
          third.show(0.3);
          const len = s.label(() => `第三边　**${d().toFixed(1)}**`, [1050, 350], { size: 44, c: 'pink' });
          len.show(0.4);
          const T = Math.max(3, s.span('swing', 'fix') - 0.3);
          th.to(108, T * 0.42);
          th.to(32, T * 0.33, { delay: T * 0.42 });
          th.to(50, T * 0.25, { delay: T * 0.75 });
          s.at('fix', 0.6);
          ang.pulse(0.9, { by: 2.2 });
          ang.fill('green', 0.4);
          s.at('third');
          s.group(dots.slice(1)).pulse(0.8, { by: 1.8, gap: 0.3 });
          third.signal(1, { c: 'ink', delay: 0.8 });
          third.pulse(0.9, { by: 1.6, delay: 1.6 });
          s.wait(3.2);
          s.label('**SAS**', [1050, 490], { size: 76 }).pop();
          s.group(a, ang, b).pulse(0.7, { by: 1.6, gap: 0.3, delay: 0.5 });
        },
      },
      {
        title: '垂下来的边',
        say: '可要是给的角，不在两条边中间呢？[ab]角 B 是 30 度，AB 长 6。[ac]从 A 点垂下另一条边，长 4，像钟摆一样挂着。[ask]让它从右边往左边摆过去，会碰到底边几次？',
        draw(s) {
          const g = s.plane({ x: [-6, 6], y: [-1.4, 4.1], box: [40, 20, 1200, 610], axes: false });
          const h = 3;
          const bx = -6 * Math.cos(rad(30));
          s.at(0);
          g.line([-6, 0], [6, 0], { c: 'dim', w: 7 }).draw(0.8);
          s.at('ab', -0.2);
          g.line([bx, 0], [0, h], { c: 'gold', w: 10 }).draw(0.8);
          g.label('6', [bx / 2, h / 2], { size: 54, c: 'gold', dir: 'ul', gap: 14 }).show(0.4, { delay: 0.4 });
          g.angle([6, 0], [bx, 0], [0, h], { c: 'green', r: 96, fill: 0.45, label: '$30^\\circ$', lgap: 54, lab: { size: 44 } }).draw(0.5, { delay: 0.6 });
          s.group(g.label('$B$', [bx, 0], { size: 50, dir: 'dl', gap: 8 }), g.label('$A$', [0, h], { size: 50, dir: 'up', gap: 14 })).show(0.4, { delay: 0.3 });
          s.group(g.dot([bx, 0], { r: 10 }), g.dot([0, h], { r: 12 })).pop();
          const f = s.num(8);
          const tip = () => [4 * Math.sin(rad(f.v)), h - 4 * Math.cos(rad(f.v))];
          const rod = g.line([0, h], tip, { c: 'pink', w: 10 });
          const bob = g.dot(tip, { c: 'pink', r: 20 });
          s.at('ac', -0.1);
          f.to(76, 0.01);
          rod.draw(0.8);
          bob.pop(0.4, { delay: 0.6 });
          g.label('4', () => [2.15 * Math.sin(rad(f.v + 9)), h - 2.15 * Math.cos(rad(f.v + 9)) + 0.1], { size: 54, c: 'pink', dir: 'up', gap: 10 }).show(0.4, { delay: 0.5 });
          s.wait(1.2);
          range(6).forEach((i) => f.to(i % 2 ? 76 : 70, 0.4, { delay: i * 0.42 }));
          s.at('ask', 0.4);
          range(8).forEach((i) => f.to(i % 2 ? 76 : 72, 0.35, { delay: i * 0.38 }));
          g.label('?', [3.1, 0], { size: 70, c: 'pink', dir: 'down', gap: 14 }).pop(0.4, { delay: 1 });
        },
        ask: { q: '长 4 的这条边，从右边摆到左边，会碰到底边几次？', options: ['一次', '两次', '一次也碰不到'], answer: 1, why: '摆锤先从右边落到底边，穿过去，又在左边钻上来。两次都算数，麻烦就出在这里。' },
      },
      {
        title: '两个三角形',
        say: '放手。[hit1]碰到一次，这是一个三角形。[hit2]又碰到一次，又是一个！[cmp]AB 一样，AC 一样，角 B 也一样，却一大一小。两边和其中一边的对角，靠不住。[hl]除非角 B 是直角：左右两次碰出来的一模一样，那就够了，这叫 HL。',
        draw(s) {
          const g = s.plane({ x: [-6, 6], y: [-1.4, 4.1], box: [40, 20, 1200, 610], axes: false });
          const h = 3;
          const r = s.num(4, { min: 2.4, max: 5.6, step: 0.1, label: '摆的长度', fmt: (v) => v.toFixed(1) });
          const bx = s.num(-6 * Math.cos(rad(30)));
          const f = s.num(76);
          const hit = () => r.v > h + 1e-9;
          const x = () => Math.sqrt(Math.max(0, r.v * r.v - h * h));
          const Bp = () => [bx.v, 0];
          const top = [0, h];
          const off = [[-90, 0], [-90, 1], [-91, 0]];
          const t1 = g.poly(() => (hit() ? [Bp(), top, [x(), 0]] : off), { c: 'violet', w: 6, fill: 0.26 });
          const t2 = g.poly(() => (hit() ? [Bp(), top, [-x(), 0]] : off), { c: 'orange', w: 6, fill: 0.4 });
          const base = g.line([-6, 0], [6, 0], { c: 'dim', w: 7 });
          const ab = g.line(Bp, top, { c: 'gold', w: 10 });
          const bAng = g.angle([60, 0], Bp, top, { c: 'green', r: 82, fill: 0.45 });
          const lA = g.label('$A$', top, { size: 50, dir: 'up', gap: 14 });
          const lB = g.label('$B$', Bp, { size: 50, dir: 'dl', gap: 8 });
          const l6 = g.label(() => String(+Math.hypot(bx.v, h).toFixed(1)), () => [bx.v / 2, h / 2], { size: 54, c: 'gold', dir: 'ul', gap: 20 });
          s.at(0).group(base, ab, bAng, lA, lB, l6).show(0.3);
          const len = () => (hit() ? r.v : Math.min(r.v, h));
          const tip = () => [len() * Math.sin(rad(f.v)), h - len() * Math.cos(rad(f.v))];
          const path = g.path(() => range(41).map((i) => { const a = lerp(76, Math.min(76, f.v), i / 40); return [r.v * Math.sin(rad(a)), h - r.v * Math.cos(rad(a))]; }), { c: 'pink', w: 4, dash: true, a: 0.7 });
          const rod = g.line(top, tip, { c: 'pink', w: 10 });
          const bob = g.dot(tip, { c: 'pink', r: 20 });
          s.group(rod, bob, path).show(0.3);
          const hitAt = deg(Math.acos(h / 4));
          s.at(0.45);
          f.to(hitAt, Math.max(0.6, s.span('start', 'hit1') - 0.35), { ease: 'in' });
          s.at('hit1', 0.1);
          const c1 = g.dot(() => (hit() ? [x(), 0] : [-90, 0]), { c: 'violet', r: 14 });
          c1.pop();
          t1.show(0.4);
          t1.pulse(0.8, { by: 1.8 });
          f.to(-hitAt, s.span('hit1', 'hit2') - 0.1, { ease: 'lin' });
          s.at('hit2', 0.05);
          const c2 = g.dot(() => (hit() ? [-x(), 0] : [-90, 0]), { c: 'orange', r: 14 });
          c2.pop();
          t2.show(0.4);
          t2.pulse(0.8, { by: 1.8 });
          f.to(-76, 0.6, { delay: 0.5 });
          s.at('cmp', -0.2).group(rod, bob, path).hide(0.4);
          const why = s.label(() => {
            if (!hit()) return Math.abs(r.v - h) < 0.05 ? '刚好碰到，只有一个' : '够不着，一个也没有';
            return Math.abs(bx.v) < 0.05 ? '左右对称，两个全等' : '碰到两次，两个不全等';
          }, [905, 90], { size: 46 });
          s.at('cmp');
          ab.pulse(0.7, { by: 1.8 });
          const legs = [g.line(top, () => (hit() ? [x(), 0] : [0, h - r.v]), { c: 'pink', w: 10 }), g.line(top, () => (hit() ? [-x(), 0] : [0, h - r.v]), { c: 'pink', w: 10 })];
          s.group(legs).show(0.4, { delay: 0.8 });
          s.group(legs).pulse(0.7, { by: 1.6, delay: 0.9 });
          const lr = [1, -1].map((k) => g.label(() => (hit() || k > 0 ? String(+r.v.toFixed(1)) : ''), () => (hit() ? [(k * x()) / 2 + k * 0.36, h / 2 + 0.22] : [k * 0.6, h / 2]), { size: 44, c: 'pink', gap: 0 }));
          s.group(lr).show(0.4, { delay: 0.8 });
          bAng.pulse(0.8, { by: 2, delay: 1.9 });
          s.wait(3);
          why.show(0.4);
          s.group(t1, t2).pulse(0.7, { by: 1.8, gap: 0.5 });
          s.at('hl', 0.3);
          bx.to(0, 1.6);
          s.wait(1.8).group(t1, t2).pulse(0.8, { by: 2, gap: 0.5 });
          why.pulse(0.9, { by: 1.12, delay: 1.2 });
        },
      },
      {
        title: '带第三块去',
        say: '回到玻璃店。[p3]第 3 块上，有一条完整的边和两头的角。[ext]顺着两边往上延长，它们只能在一个地方相遇，[apex]顶点就定死了。两角夹一边，记作 ASA，够了！[p1]第 1 块只有一个角，两边该伸多长，谁也不知道。[aaa]就算三个角全知道也不行：形状一样，大小却没定。',
        draw(s) {
          const g = s.plane({ x: [-0.6, 7.6], y: [-0.6, 5.7], box: [20, 20, 720, 610], axes: false });
          const p3 = g.poly(G3, { c: 'blue', w: 5, fill: 0.3 });
          s.at(0.1);
          p3.pop(0.6);
          s.at('p3');
          const base = g.line(B, C, { c: 'gold', w: 9 });
          base.draw(0.6);
          const a = [g.angle(C, B, A, { c: 'green', r: 74, fill: 0.55 }), g.angle(A, C, B, { c: 'green', r: 74, fill: 0.55 })];
          s.group(a).draw(0.4, { gap: 0.4, delay: 0.7 });
          s.at('ext', 0.2);
          const over = (P, t) => mix(P, A, t);
          const k = s.num(0.3);
          const rays = [g.line(B, () => over(B, k.v), { c: 'ink', w: 5, dash: true }), g.line(C, () => over(C, k.v), { c: 'ink', w: 5, dash: true })];
          s.group(rays).show(0.2);
          k.to(1.12, Math.max(1.6, s.span('ext', 'apex') - 0.3));
          s.at('apex');
          const dot = g.dot(A, { c: 'pink', r: 15 });
          dot.pop();
          dot.pulse(0.8, { by: 1.9, delay: 0.4 });
          const full = g.poly([A, B, C], { c: 'blue', w: 6, fill: 0.28 });
          full.show(0.6, { delay: 0.5 });
          const ok = g.label('**ASA**', [3.4, 2.1], { size: 66 });
          ok.pop(0.5, { delay: 1.4 });
          // 右边：第 1 块，底边可以停在任何一处
          const q = s.plane({ x: [0, 7], y: [-0.2, 5.4], box: [740, 60, 520, 520], axes: false });
          const h = s.num(0.45);
          const cut = (P) => () => mix(A, P, h.v);
          s.at('p1', -0.2).group(p3, base, a, rays, dot, full, ok).dim(0.3, 0.4);
          const p1 = q.poly(G1, { c: 'blue', w: 5, fill: 0.35 });
          p1.show(0.4);
          q.angle(B, A, C, { c: 'green', r: 56, fill: 0.55 }).draw(0.5, { delay: 0.4 });
          const legs = [q.line(A, () => mix(A, B, Math.max(0.42, h.v)), { c: 'ink', w: 5, dash: true }), q.line(A, () => mix(A, C, Math.max(0.42, h.v)), { c: 'ink', w: 5, dash: true })];
          const bar = q.line(cut(B), cut(C), { c: 'pink', w: 8 });
          s.at('p1', 0.8).group(legs, bar).show(0.3);
          h.to(1, 1.3);
          h.to(0.6, 0.9, { delay: 1.35 });
          s.at('aaa');
          const t3 = [q.angle(C, cut(B), A, { c: 'green', r: 46, fill: 0.55 }), q.angle(A, cut(C), () => [cut(C)()[0] - 1, cut(C)()[1]], { c: 'green', r: 46, fill: 0.55 })];
          s.group(t3).show(0.3);
          h.to(1, 1.6, { delay: 0.3 });
          h.to(0.55, 1.4, { delay: 2 });
          h.to(0.9, 1.2, { delay: 3.4 });
          s.label('谁大谁小？', [1000, 605], { size: 38, c: 'pink' }).show(0.4, { delay: 1 });
        },
      },
      {
        title: '对上三样，白送三样',
        say: '全等好用就好用在这里：[mark]三样对上了，[fly]搬过去就完全重合，[free]剩下的三样，全是白送的。以后要证明两条线段相等，就找两个三角形，把它们装进去。',
        draw(s) {
          const g = s.plane({ x: [0, 12], y: [0, 6.2], box: [40, 15, 1200, 620], axes: false });
          const T = [[0.7, 1.2], [5.2, 1.2], [2.3, 4.6]];
          const cen = [2.95, 2.9];
          const u = s.num(1); // 1 在右边歪着，0 和左边重合
          const M = (p) => () => {
            const w = rad(-75) * u.v;
            const [x, y] = [p[0] - cen[0], p[1] - cen[1]];
            return [cen[0] + x * Math.cos(w) - y * Math.sin(w) + 5.9 * u.v, cen[1] + x * Math.sin(w) + y * Math.cos(w) + 0.15 * u.v + Math.sin(PI * u.v) * 0.7];
          };
          const N = T.map(M);
          const t1 = g.poly(T, { c: 'dim', w: 6, fill: 0.1 });
          const t2 = g.poly(() => N.map((f) => f()), { c: 'violet', w: 6, fill: 0.22 });
          s.at(0).group(t1, t2).draw(0.8, { gap: 0.3 });
          const know = (V) => [g.line(V[0], V[1], { c: 'gold', w: 11 }), g.angle(V[1], V[0], V[2], { c: 'green', r: 70, fill: 0.6 }), g.line(V[0], V[2], { c: 'blue', w: 11 })];
          const gift = (V) => [g.line(V[1], V[2], { c: 'pink', w: 11 }), g.angle(V[2], V[1], V[0], { c: 'pink', r: 62, fill: 0.55 }), g.angle(V[0], V[2], V[1], { c: 'pink', r: 62, fill: 0.55 })];
          const [k1, k2] = [know(T), know(N)];
          s.at('mark', -0.2);
          s.stagger([0, 1, 2], 0.4, (i) => s.group(k1[i], k2[i]).draw(0.35));
          s.at('fly', 0.1);
          u.to(0, 1.4);
          s.at('free', -0.1);
          const [g1, g2] = [gift(T), gift(N)];
          s.stagger([0, 1, 2], 0.4, (i) => s.group(g1[i], g2[i]).draw(0.35));
          s.wait(1.1);
          u.to(1, 1.6);
          s.wait(1.8).group(g1[0], g2[0]).pulse(0.8, { by: 1.8 });
          s.group(g1[0], g2[0]).signal(1.2, { c: 'ink', delay: 0.9 });
          s.group(g1[1], g2[1], g1[2], g2[2]).pulse(0.8, { by: 1.8, delay: 2.2 });
        },
      },
    ],
  };
};
