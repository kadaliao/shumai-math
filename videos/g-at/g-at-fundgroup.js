// 基本群的计算与 van Kampen 定理
export default ({ PI, TAU, range, lerp, clamp }) => {
  const mix = (p, q, t) => p.map((x, i) => lerp(x, q[i], t));

  // 8 字形：左圈 a，右圈 b，都从中间的粘合点出发
  const near = (u) => Math.sin((PI / 2) * clamp(Math.min(u, 1 - u) * 9)); // 靠近粘合点时，橡皮筋收回到点上
  const eight = (cx, cy, R) => ({
    a: (u, d = 0) => [cx - R + (R + d * near(u)) * Math.cos(TAU * u), cy - (R + d * near(u)) * Math.sin(TAU * u)],
    b: (u, d = 0) => [cx + R - (R + d * near(u)) * Math.cos(TAU * u), cy + (R + d * near(u)) * Math.sin(TAU * u)],
  });

  // 所有约化字：一步 a 是左右，一步 b 是上下，步长逐层减半，就是一棵不打结的树
  const TREE = { x: 470, y: 320, lx: 205, ly: 148, g: 60 };
  const edges = [];
  const grow = (word, tx, ty, gx, gy) => {
    const k = word.length;
    if (k === 5) return;
    for (const [n, dx, dy] of [['a', 1, 0], ['b', 0, -1], ['A', -1, 0], ['B', 0, 1]]) {
      const last = word[k - 1];
      if (last && last !== n && last.toLowerCase() === n.toLowerCase()) continue;
      const m = 0.5 ** k;
      const to = [tx + dx * TREE.lx * m, ty + dy * TREE.ly * m, gx + dx * TREE.g, gy + dy * TREE.g];
      edges.push({ k, c: dx ? 'gold' : 'blue', p: [tx, ty], q: [to[0], to[1]], gp: [gx, gy], gq: [to[2], to[3]] });
      grow(word + n, ...to);
    }
  };
  grow('', TREE.x, TREE.y, TREE.x, TREE.y);
  const W = 3.4;
  const treeLines = (s, f = () => 0) => range(5).map((k) => edges.filter((e) => e.k === k).map((e) => s.line(() => mix(e.p, e.gp, f()), () => mix(e.q, e.gq, f()), { c: e.c, w: Math.max(1.4, W - k * 0.5), a: 0.9 - k * 0.1, glow: 0 })));
  const { x: X0, y: Y0, lx: LX, ly: LY, g: GG } = TREE;
  const PAB = [[X0, Y0], [X0 + LX, Y0], [X0 + LX, Y0 - LY / 2]];
  const PBA = [[X0, Y0], [X0, Y0 - LY], [X0 + LX / 2, Y0 - LY]];
  const GAB = [[X0, Y0], [X0 + GG, Y0], [X0 + GG, Y0 - GG]];
  const GBA = [[X0, Y0], [X0, Y0 - GG], [X0 + GG, Y0 - GG]];

  // 方布：中心 c，半边长 h
  const onSquare = (c, h) => (t) => {
    const k = h / Math.max(Math.abs(Math.cos(t)), Math.abs(Math.sin(t)));
    return [c[0] + k * Math.cos(t), c[1] - k * Math.sin(t)];
  };
  const onCircle = (c, r) => (t) => [c[0] + r * Math.cos(t), c[1] - r * Math.sin(t)];
  const around = range(97).map((i) => (i * TAU) / 96);
  /** 带洞的布：外圈是方的，内圈由 hole(θ) 给出 */
  const cloth = (s, out, hole, o = {}) => s.poly(() => [...around.map(out), ...around.map((t) => hole(-t))], { c: 'violet', fill: 0.3, w: 0, glow: 0, ...o });
  /** 四条边：下 a、右 b、上 a、左 b */
  const corners = ([x, y], h) => [[x - h, y + h], [x + h, y + h], [x + h, y - h], [x - h, y - h]];
  const sides = (s, c, h, o = {}) => {
    const [p, q, r, t] = corners(c, h);
    return [s.arrow(p, q, { c: 'gold', w: 6, ...o }), s.arrow(q, r, { c: 'blue', w: 6, ...o }), s.arrow(t, r, { c: 'gold', w: 6, ...o }), s.arrow(p, t, { c: 'blue', w: 6, ...o })];
  };
  const names = (s, [x, y], h, size = 46) => [
    s.label('$a$', [x, y + h], { dir: 'down', size, c: 'gold', gap: 10 }),
    s.label('$b$', [x + h, y], { dir: 'right', size, c: 'blue', gap: 14 }),
    s.label('$a$', [x, y - h], { dir: 'up', size, c: 'gold', gap: 10 }),
    s.label('$b$', [x - h, y], { dir: 'left', size, c: 'blue', gap: 14 }),
  ];

  return {
    scenes: [
      {
        title: '两根橡皮筋',
        say: '两个圆圈粘在一点，像一个 8 字。[ab]一只蚂蚁先绕左圈 a，再绕右圈 b，身后拖着一根橡皮筋。[ba]另一只反过来，先 b 后 a。[pin]橡皮筋头尾钉死，只能贴着轨道滑，不能剪断。[q]第一根，能慢慢变成第二根吗？',
        draw(s) {
          const E = eight(640, 320, 195);
          s.at(0);
          const track = [s.path(range(97).map((i) => E.a(i / 96)), { c: 'dim', w: 10, a: 0.45, glow: 0 }), s.path(range(97).map((i) => E.b(i / 96)), { c: 'dim', w: 10, a: 0.45, glow: 0 })];
          s.group(track).draw(1.2);
          const pin = s.dot([640, 320], { c: 'ink', r: 13 });
          pin.pop(0.5, { delay: 0.8 });
          s.group(s.label('$a$', [445, 320], { size: 80, c: 'gold' }), s.label('$b$', [835, 320], { size: 80, c: 'blue' })).show(0.5, { gap: 0.3, delay: 1.4 });
          const run = (first, second, d, c) => {
            const u = s.num(0);
            const at = (x) => (x <= 1 ? first(x, d) : second(x - 1, d));
            const band = s.path(() => range(Math.max(2, Math.ceil(u.v * 80) + 1)).map((i, _, all) => at((u.v * i) / (all.length - 1))), { c, w: 6 });
            return { u, band, ant: s.dot(() => at(u.v), { c, r: 12 }) };
          };
          const one = run(E.a, E.b, 20, 'pink');
          const two = run(E.b, E.a, -20, 'green');
          s.at('ab', 0.3);
          s.group(one.band, one.ant).show(0.2);
          const d1 = Math.max(3, s.span('ab', 'ba') - 1);
          one.u.to(2, d1, { ease: 'lin' });
          const w1 = s.tex('\\pink{\\p{x}{a}\\,\\p{y}{b}}', [640, 62], { size: 76 });
          w1.part('y').hidden();
          w1.show(0.4, { delay: d1 * 0.45 });
          w1.part('y').show(0.4, { delay: d1 * 0.95 });
          s.at('ba', 0.1);
          s.group(two.band, two.ant).show(0.2);
          two.u.to(2, 2.6, { ease: 'lin' });
          const w2 = s.tex('\\green{\\p{x}{b}\\,\\p{y}{a}}', [640, 580], { size: 76 });
          w2.part('y').hidden();
          w2.show(0.4, { delay: 1.2 });
          w2.part('y').show(0.4, { delay: 2.5 });
          s.at('pin', 0.4);
          s.group(one.ant, two.ant).hide(0.3);
          pin.pulse(0.9, { by: 1.9 });
          s.at('pin', 1.8).group(one.band, two.band).signal(1.8, { c: 'ink', gap: 0.6 });
          s.at('q');
          s.group(w1, w2).pulse(0.9, { by: 1.25, gap: 0.5 });
        },
        ask: { q: '在 8 字形的轨道上，$ab$ 能慢慢变成 $ba$ 吗？', options: ['能，反正两个圈都绕了一遍', '不能，先后顺序改不掉'], answer: 1, why: '在 8 字形上，顺序抹不掉。奇怪的是，换到甜甜圈的表面，同样两个圈，顺序又无所谓了。差别在哪里？' },
      },
      {
        title: '给绕法记账',
        say: '先给绕法记账。[one]一个圈，记圈数就够，是个整数。[two]两个圈，要记成一串字母，[inv]一正一反挨着才抵消。[tree]把所有记法画成一张图：左右是 a，上下是 b，步步分岔，永远绕不回来。[ends]先 a 后 b，先 b 后 a，停在两个不同的地方。[free]没有规则能让它们相等，这叫自由群。',
        draw(s) {
          const C = [640, 320];
          const R = 190;
          s.at(0);
          const ring = s.circle(C, R, { c: 'gold', w: 7 });
          ring.draw(0.9);
          const n = s.num(0);
          const me = s.dot(() => [C[0] + R * Math.cos(TAU * n.v), C[1] - R * Math.sin(TAU * n.v)], { c: 'ink', r: 14 });
          me.pop(0.4, { delay: 0.6 });
          s.at('one', -0.2);
          const cnt = s.tex(() => `a^{${Math.floor(n.v + 0.01)}}`, C, { size: 120, c: 'gold' });
          cnt.show();
          n.to(3, Math.max(3, s.span('one', 'two') - 0.4), { ease: 'lin' });
          s.at('two', -0.1).group(ring, me, cnt).hide(0.3);
          const w1 = s.tex('\\p{x}{\\gold{a}\\,\\blue{b}}\\,\\p{y}{\\blue{b^{-1}}\\blue{b}}\\,\\p{z}{\\gold{a}}', C, { size: 120 });
          s.at('two', 0.2);
          w1.write(1.4);
          s.at('inv');
          w1.part('y').pulse(0.8, { by: 1.2 });
          const w2 = s.tex('\\p{x}{\\gold{a}\\,\\blue{b}}\\,\\p{z}{\\gold{a}}', C, { size: 120 });
          s.at('inv', 1.1);
          w1.become(w2, 0.9);
          s.at('tree', -0.5);
          w2.hide(0.4);
          s.at('tree');
          const T = treeLines(s);
          const step = Math.max(0.6, (s.span('tree', 'ends') - 1.2) / 5);
          T.forEach((l, k) => s.group(l).draw(0.7, { delay: k * step }));
          s.dot([X0, Y0], { c: 'ink', r: 9 }).pop();
          const key = [s.arrow([990, 210], [1170, 210], { c: 'gold', w: 6, label: '$a$', dir: 'up', lab: { size: 56 } }), s.arrow([1080, 470], [1080, 320], { c: 'blue', w: 6, label: '$b$', dir: 'right', lab: { size: 56 } })];
          s.wait(0.6).group(key).draw(0.6, { gap: 1.2 });
          s.at('free', -0.3).group(key).hide(0.3);
          s.at('ends', -0.2);
          T.slice(1).forEach((l) => s.group(l).dim(0.3));
          const pab = s.path(PAB, { c: 'pink', w: 9 });
          const pba = s.path(PBA, { c: 'green', w: 9 });
          pab.draw(1.2);
          s.dot(PAB[2], { c: 'pink', r: 14, label: '$ab$', dir: 'right', lab: { size: 48, bg: true } }).pop(0.4, { delay: 1.1 });
          s.at('ends', 1.8);
          pba.draw(1.2);
          s.dot(PBA[2], { c: 'green', r: 14, label: '$ba$', dir: 'ur', lab: { size: 48, bg: true } }).pop(0.4, { delay: 1.1 });
          s.at('free');
          s.tex('\\pink{ab}\\ne\\green{ba}', [1080, 260], { size: 76 }).pop();
          s.label('自由群 $F_2$', [1080, 380], { size: 50 }).show(0.5, { delay: s.span('free', 'end') * 0.6 });
        },
      },
      {
        title: '摊平甜甜圈',
        say: '再看甜甜圈。[cut]沿着 b 剪一刀，掰直；[cut2]再沿着 a 剪开，摊平，就是一块方布。[edge]上下两条边都是 a，左右都是 b。[hole]在布上戳一个洞，[push]把洞撑大，布全被挤到边上。[eight]把一样的边粘回去，正好是 8 字形！[inv]这样连续地压扁，账本不变。',
        draw(s) {
          const C = [640, 320];
          const H = 225;
          // 环面：κ 管大圈的弯，μ 管小圈的弯，都减到 0 就摊平了
          const ka = s.num(1);
          const mu = s.num(1);
          const R = 2;
          const r = 0.85;
          const pos = (f, v) => {
            const m = Math.max(mu.v, 1e-3);
            const k = Math.max(ka.v, 1e-3);
            const y = ((r * Math.sin(m * v)) / m) * lerp(H / 105 / (PI * r), 1, m);
            const z = (r * (1 - Math.cos(m * v))) / m - r * m;
            const rad = R / k + y;
            return [rad * Math.sin(k * f) * lerp(H / 105 / (PI * R), 1, k), rad * Math.cos(k * f) - R / k + R * k, z];
          };
          const sp = s.space({ at: C, scale: 105, yaw: 0, pitch: 0.75 });
          const skin = sp.surface(pos, [-PI, PI], [-PI, PI], { c: 'violet' });
          const la = [PI, -PI].map((v) => sp.param((f) => pos(f, v), [-PI, PI], { c: 'gold', w: 7 }));
          const lb = [PI, -PI].map((f) => sp.param((v) => pos(f, v), [-PI, PI], { c: 'blue', w: 7 }));
          s.at(0);
          skin.show(0.6);
          s.group(la, lb).draw(1, { delay: 0.5 });
          s.at('cut', 0.6);
          ka.to(0, 2);
          s.at('cut2', 0.4);
          mu.to(0, 2);
          sp.pitch.to(PI / 2, 2);
          // 摊平以后，换成平面上的方布
          const rad = s.num(0.01);
          const p = s.num(0);
          const out = onSquare(C, H);
          const hole = (a) => mix(onCircle(C, rad.v)(a), out(a), p.v);
          const web = [cloth(s, out, hole), ...range(24).map((i) => s.line(() => hole((i * TAU) / 24), out((i * TAU) / 24), { c: 'violet', w: 2, a: 0.6, glow: 0 })), ...[0.25, 0.5, 0.75].map((k) => s.path(() => around.map((a) => mix(hole(a), out(a), k)), { c: 'violet', w: 2, a: 0.6, glow: 0 }))];
          const rim = s.path(() => around.map(hole), { c: 'violet', w: 4 });
          const box = sides(s, C, H);
          const nm = names(s, C, H, 52);
          s.at('edge', -0.2);
          s.group(web).show(0.4);
          s.group(box).show(0.4);
          s.group(skin, la, lb).hide(0.5, { delay: 0.2 });
          s.at('edge', 0.2).group(nm[0], nm[2]).pop(0.4);
          s.group(box[0], box[2]).pulse(0.8, { by: 1.8 });
          s.at('edge', 0.2 + s.span('edge', 'hole') / 2).group(nm[1], nm[3]).pop(0.4);
          s.group(box[1], box[3]).pulse(0.8, { by: 1.8 });
          s.at('hole', 0.4);
          rim.show(0.2);
          rad.to(46, 0.6);
          s.at('push', 0.2);
          p.to(1, 2.2);
          rim.hide(0.3, { delay: 2 });
          // 相同的边粘回去：四条边合成两个圈
          const E = eight(640, 320, 165);
          const [P, Q, Rr, T] = corners(C, H);
          const m = s.num(0);
          const roll = [[P, Q, E.a], [Q, Rr, E.b], [T, Rr, E.a], [P, T, E.b]].map(([a, b, f], i) => s.path(() => range(49).map((k) => mix(mix(a, b, k / 48), f(k / 48), m.v)), { c: i % 2 ? 'blue' : 'gold', w: 7 }));
          const pins = [P, Q, Rr, T].map((q) => s.dot(() => mix(q, [640, 320], m.v), { c: 'ink', r: 12 }));
          s.at('eight', -0.5);
          s.group(roll, pins).show(0.2);
          s.group(web, box, nm).hide(0.3, { delay: 0.1 });
          s.at('eight');
          m.to(1, 2);
          s.group(s.label('$a$', [475, 320], { size: 72, c: 'gold' }), s.label('$b$', [805, 320], { size: 72, c: 'blue' })).show(0.4, { delay: 1.9 });
          s.at('inv', 0.3);
          s.label('带洞的甜甜圈，账本也是 $F_2$', [640, 565], { size: 44 }).show();
        },
      },
      {
        title: '一根绳子两种说法',
        say: '把甜甜圈拆成两块：带洞的布，[v]和盖住洞口的圆片，[ov]两块搭着一圈边。[c]沿着搭边绕一圈，叫它 c。[vs]在圆片里，c 一缩就没了，等于没走。[us]在布上，把它推到边上，念一遍：[read]a，b，倒着的 a，倒着的 b。[same]同一根绳子，两边的说法必须相等，这就是{van Kampen|范坎彭}定理。',
        draw(s) {
          const C = [330, 268];
          const D = [935, 268];
          const H = 185;
          const out = onSquare(C, H);
          const web = cloth(s, out, onCircle(C, 52));
          const box = sides(s, C, H);
          s.at(0);
          s.group(web, box).show(0.5);
          s.group(names(s, C, H, 44)).show(0.5);
          const q = s.num(0);
          const Rv = () => lerp(78, 155, q.v);
          const disc = s.circle(() => mix(C, D, q.v), Rv, { c: 'orange', fill: 0.35, w: 4 });
          disc.pop(0.5, { delay: 0.5 });
          s.at('v');
          q.to(1, 1.4);
          const ovU = cloth(s, onCircle(C, 78), onCircle(C, 52), { c: 'red', fill: 0.4 });
          const ovV = cloth(s, onCircle(D, 155), onCircle(D, 103), { c: 'red', fill: 0.4 });
          s.at('ov').group(ovU, ovV).show(0.5);
          const tU = s.num(0);
          const tV = s.num(0);
          const small = onCircle(C, 65);
          const far = onSquare(C, H - 14);
          const cU = s.path(() => around.map((a) => mix(small(a), far(a), tU.v)), { c: 'red', w: 7 });
          const cV = s.path(() => around.map(onCircle(D, lerp(129, 3, tV.v))), { c: 'red', w: 7 });
          s.at('c').group(cU, cV).draw(1);
          s.group(ovU, ovV).dim(0.35, 0.5, { delay: 0.6 });
          const lc = [s.label('$c$', () => [C[0], C[1]], { size: 48, c: 'red' }), s.label('$c$', D, { size: 60, c: 'red' })];
          s.group(lc).show(0.4, { delay: 0.6 });
          s.at('vs');
          lc[1].hide(0.3);
          tV.to(1, 1.6);
          const eV = s.tex('\\red{c}=1', [935, 575], { size: 64 });
          eV.show(0.5, { delay: 1.5 });
          s.at('us', 0.4);
          lc[0].hide(0.3);
          tU.to(1, 1.8);
          const u = s.num(0);
          const pts = corners(C, H - 14);
          const at = (x) => {
            const k = Math.min(3, Math.floor(x));
            return mix(pts[k], pts[(k + 1) % 4], clamp(x - k));
          };
          const runner = s.dot(() => at(u.v), { c: 'ink', r: 14 });
          const eU = s.tex('\\red{c}=\\p{w}{\\gold{a}}\\,\\p{x}{\\blue{b}}\\,\\p{y}{\\gold{a^{-1}}}\\,\\p{z}{\\blue{b^{-1}}}', [330, 575], { size: 64 });
          for (const k of 'wxyz') eU.part(k).hidden();
          s.at('read', -0.3);
          runner.pop(0.3);
          eU.show(0.3);
          const d = Math.max(3.2, s.span('read', 'same') - 0.2);
          s.at('read');
          u.to(4, d, { ease: 'lin' });
          [...'wxyz'].forEach((k, i) => eU.part(k).show(0.3, { delay: (i + 0.4) * (d / 4) }));
          s.at('same', Math.max(0.2, d - s.span('read', 'same') + 0.2));
          runner.hide(0.3);
          s.group(eU, eV).hide(0.3);
          const e = s.tex('\\gold{a}\\,\\blue{b}\\,\\gold{a^{-1}}\\,\\blue{b^{-1}}=1', [640, 572], { size: 80 });
          s.wait(0.3);
          e.pop(0.6);
          e.pulse(0.9, { by: 1.15, delay: 1.2 });
          s.group(cU, cV).pulse(1, { by: 1.8, delay: 1.2 });
        },
      },
      {
        title: '滑过去了',
        say: '[rule]这串字母等于 1，也就是{$ab=ba$|a b 等于 b a}。[lay]在布上看：橡皮筋先走 a，再走 b。[hole]有洞的时候，它被卡住，过不去。[fill]补上圆片，[slide]它就滑了过去，变成先 b 后 a！',
        draw(s) {
          const C = [360, 320];
          const H = 225;
          const web = cloth(s, onSquare(C, H), onCircle(C, 62));
          const rim = s.circle(C, 62, { c: 'violet', w: 4 });
          const box = sides(s, C, H);
          const nm = names(s, C, H, 48);
          s.at(0);
          const e1 = s.tex('\\gold{a}\\,\\blue{b}\\,\\gold{a^{-1}}\\,\\blue{b^{-1}}=1', [940, 130], { size: 64 });
          e1.show(0.4);
          s.group(web, rim, box, nm).show(0.6);
          const e2 = s.tex('\\gold{a}\\,\\blue{b}=\\blue{b}\\,\\gold{a}', [940, 130], { size: 76 });
          s.at('rule', 1.8);
          e1.become(e2, 1);
          // 橡皮筋：两头钉在角上，中间的折点从右下角滑到左上角
          const shut = s.num(0);
          const t = s.num(0, { min: 0, max: 1, step: 0.01, label: '橡皮筋的位置' });
          const pos = () => (shut.v > 0.5 ? t.v : Math.min(t.v, 0.385));
          const [P, , Rr] = corners(C, H);
          const disc = s.circle(C, 78, { c: 'orange', fill: 0.35, w: 4 });
          const band = s.path(() => [P, [C[0] - H + 2 * H * (1 - pos()), C[1] + H - 2 * H * pos()], Rr], { c: 'pink', w: 10 });
          const ends = [P, Rr].map((q) => s.dot(q, { c: 'ink', r: 13 }));
          s.at('lay');
          s.group(ends).pop(0.4);
          band.draw(Math.max(1.4, s.span('lay', 'hole') - 1), { delay: 0.6 });
          s.at('hole');
          e2.dim(0.3);
          t.to(0.385, 0.9);
          t.to(0.3, 0.4, { delay: 1 });
          t.to(0.385, 0.5, { delay: 1.5 });
          rim.color('red', 0.3, { delay: 0.8 });
          rim.pulse(0.6, { by: 2, delay: 0.9 });
          rim.pulse(0.6, { by: 2, delay: 1.9 });
          const no = s.label('有洞：$\\pink{ab}\\ne\\green{ba}$', [940, 300], { size: 54 });
          no.show(0.5, { delay: 1 });
          s.at('fill');
          disc.pop(0.6);
          rim.hide(0.3);
          shut.to(1, 0.1, { delay: 0.5 });
          s.at('slide', 0.2);
          t.to(1, 2);
          band.color('green', 0.5, { delay: 1.8 });
          e2.undim(0.4, { delay: 1.9 });
          const ok = s.label('补上：$\\pink{ab}=\\green{ba}$', [940, 410], { size: 54 });
          ok.show(0.5, { delay: 1.9 });
          s.at('end', -0.2);
          s.group(band, ok).pulse(0.9, { by: 1.2 });
        },
      },
      {
        title: '树变成网',
        say: '再看那棵树。[fold]膜一补，枝杈就并到一起，成了一张方格网。[ends]先 a 后 b，先 b 后 a，这回停在同一点。[z2]甜甜圈的账，只剩两个整数：几次 a，几次 b。',
        draw(s) {
          // 步长不再减半，重合的顶点并到一起，树就成了方格网
          const f = s.num(0, { min: 0, max: 1, step: 0.01, label: '枝杈并拢的程度' });
          const F = () => f.v;
          s.at(0);
          s.group(treeLines(s, F)).show(0.5);
          const film = s.rect(X0, Y0 - GG, GG, GG, { c: 'orange', fill: 0.6, w: 0, glow: 0 });
          const far = (i) => Math.max(Math.abs(i), Math.abs(i + 1));
          const films = range(-4, 4).flatMap((i) => range(-4, 4).filter((j) => far(i) + far(j) <= 5 && !(i === 0 && j === -1)).map((j) => s.rect(X0 + i * GG, Y0 + j * GG, GG, GG, { c: 'orange', fill: 0.2, w: 0, glow: 0 })));
          const route = (a, b, c) => s.path(() => a.map((q, i) => mix(q, b[i], f.v)), { c, w: 9 });
          const tip = (a, b, c) => s.dot(() => mix(a[2], b[2], f.v), { c, r: 13 });
          s.group(route(PAB, GAB, 'pink'), route(PBA, GBA, 'green'), tip(PAB, GAB, 'pink'), tip(PBA, GBA, 'green'), s.dot([X0, Y0], { c: 'ink', r: 9 })).show(0.4, { delay: 0.3 });
          s.at('fold');
          f.to(1, Math.max(2.5, s.span('fold', 'ends') - 0.6));
          s.at('ends', -0.4);
          film.show(0.5);
          s.group(films).show(0.4, { gap: 0.03, delay: 0.3 });
          s.at('ends', 0.8);
          s.tex('\\pink{ab}=\\green{ba}', [1040, 240], { size: 76 }).pop();
          s.at('z2', 0.6);
          s.label('甜甜圈：$\\mathbb{Z}\\times\\mathbb{Z}$', [1040, 370], { size: 50 }).show();
          // 随便走到一点，只要记横着几步、竖着几步
          const [m, n] = [3, 2];
          s.at('z2', 1.8);
          const way = s.path([[X0, Y0], [X0 + m * GG, Y0], [X0 + m * GG, Y0 + n * GG]], { c: 'ink', w: 7 });
          way.draw(1.2);
          s.dot([X0 + m * GG, Y0 + n * GG], { c: 'ink', r: 12 }).pop(0.4, { delay: 1.1 });
          s.tex('\\gold{a^{3}}\\,\\blue{b^{-2}}\\;\\to\\;(\\gold{3},\\blue{-2})', [1030, 490], { size: 50 }).show(0.5, { delay: 1.3 });
        },
      },
      {
        title: '搭边不能断',
        say: '不过有个条件：搭边必须连成一片。[circ]把一个圆[arcs]拆成两段弧，[shrink]每段都能缩成一点。硬套定理，[wrong]圆上就没有绕不掉的圈了，显然不对：[gap]搭边断成了两处。[back]回到开头，8 字形的两根橡皮筋变不过去，是因为缺一片膜。[last]每补一片膜，账本就多一条规则。',
        draw(s) {
          const C = [360, 320];
          const R = 200;
          const h = s.num(1);
          const g = s.num(0);
          const arc = (mid, k, c) => s.path(() => range(61).map((i) => {
            const a = mid + lerp(-1, 1, i / 60) * ((112 * PI) / 180) * h.v;
            return [C[0] + (R + k * 16 * g.v) * Math.cos(a), C[1] - (R + k * 16 * g.v) * Math.sin(a)];
          }), { c, w: 13 });
          // 上一场的两块搭着一整圈
          s.at(0);
          const old = [s.circle([640, 320], 205, { c: 'violet', w: 4 }), cloth(s, onCircle([640, 320], 290), onCircle([640, 320], 150), { fill: 0.3 }), s.circle([640, 320], 205, { c: 'orange', fill: 0.28, w: 4 }), cloth(s, onCircle([640, 320], 205), onCircle([640, 320], 150), { c: 'red', fill: 0.5 })];
          s.group(old.slice(1, 3)).show(0.5);
          old[3].show(0.5, { delay: 1 });
          old[3].pulse(1, { by: 1.6, delay: 1.6 });
          s.at('circ', -0.3).group(old).hide(0.3);
          s.at('circ');
          const O = s.circle(C, R, { c: 'dim', w: 6 });
          O.draw(0.8);
          s.at('arcs');
          O.dim(0.25);
          const up = arc(PI / 2, 1, 'violet');
          const lo = arc(-PI / 2, -1, 'orange');
          s.group(up, lo).draw(0.8);
          g.to(1, 0.6, { delay: 0.5 });
          s.at('shrink', 0.1);
          h.to(0.02, 1.4);
          s.at('wrong', -0.4);
          h.to(1, 0.9, { delay: 0.8 });
          const w1 = s.label('硬套：平凡群', [940, 220], { size: 54, c: 'red' });
          w1.show();
          const w2 = s.label('其实：$\\mathbb{Z}$', [940, 320], { size: 54 });
          s.at('wrong', 1.6);
          w2.show();
          s.at('gap');
          const lap = [0, PI].map((m) => s.path(range(21).map((i) => onCircle(C, R)(m + lerp(-1, 1, i / 20) * ((22 * PI) / 180))), { c: 'red', w: 52, a: 0.45, glow: 0 }));
          s.group(lap).pop(0.5, { gap: 0.4 });
          s.group(lap).pulse(0.8, { by: 1.4, delay: 1.2 });
          const w3 = s.label('搭边断成两处', [940, 420], { size: 54, c: 'red' });
          w3.show(0.5, { delay: 0.8 });
          s.at('back', -0.2).group(O, up, lo, lap, w1, w2, w3).hide(0.4);
          s.at('back', 0.2);
          const E = eight(330, 290, 125);
          s.group(s.path(range(97).map((i) => E.a(i / 96)), { c: 'gold', w: 7 }), s.path(range(97).map((i) => E.b(i / 96)), { c: 'blue', w: 7 })).draw(0.9);
          s.dot([330, 290], { c: 'ink', r: 12 }).pop(0.4, { delay: 0.6 });
          s.label('$\\pink{ab}\\ne\\green{ba}$', [330, 500], { size: 60 }).show(0.5, { delay: 1 });
          const D = [930, 270];
          const box = sides(s, D, 145);
          s.wait(0.9).group(box).draw(0.5, { gap: 0.2 });
          s.at('last');
          const film = cloth(s, onSquare(D, 145), onCircle(D, 0.01), { c: 'orange', fill: 0.5 });
          film.show(0.8);
          s.group(box).pulse(0.9, { by: 1.6, delay: 0.4 });
          s.label('$\\pink{ab}=\\green{ba}$', [930, 500], { size: 60 }).pop(0.5, { delay: 0.8 });
          s.label('补一片膜，多一条规则', [640, 595], { size: 44, c: 'ink' }).show(0.5, { delay: 1.4 });
        },
      },
    ],
  };
};
