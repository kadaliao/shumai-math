// 矩形、菱形与正方形
// 核心画面：推一个歪门框，两条对角线一短一长；它们一样长的那一刻，四个角正好全是直角
export default ({ PI, range, lerp, clamp }) => {
  const rad = (d) => (d * PI) / 180;
  const deg = (r) => (r * 180) / PI;
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const WOOD = '#c58a4e';
  // 门框：宽 3.2、高 4.4，左下角的角度是 d
  const [WW, HH] = [3.2, 4.4];
  const door = (g, d) => {
    const up = () => [HH * Math.cos(rad(d.v)), HH * Math.sin(rad(d.v))];
    const V = [() => [0, 0], () => [WW, 0], () => { const [x, y] = up(); return [WW + x, y]; }, up];
    const bars = range(4).map((i) => g.line(V[i], V[(i + 1) % 4], { c: WOOD, w: 20, glow: 0 }));
    const nails = V.map((p) => g.dot(p, { c: 'ink', r: 7 }));
    return { V, bars, nails, d1: () => dist(V[0](), V[2]()), d2: () => dist(V[1](), V[3]()) };
  };
  const PLANK = 5.4;

  return {
    scenes: [
      {
        title: '歪没歪，怎么查',
        say: '木工做好一个门框。[w]上下两根一样长，[h]左右两根也一样长。[skew]可是轻轻一推，它就歪了，四根木条的长度一点没变。[q]手里只有一把卷尺，没有直角尺，怎么查出门框方不方正？',
        draw(s) {
          const g = s.plane({ x: [-2.6, 6], y: [-0.5, 5], box: [60, 14, 900, 620], axes: false });
          const d = s.num(90);
          const f = door(g, d);
          s.at(0).group(f.bars).draw(0.5, { gap: 0.12 });
          s.group(f.nails).show(0.3, { delay: 0.7 });
          s.at('w', -0.2);
          s.group(f.bars[0], f.bars[2]).pulse(0.8, { by: 1.5 });
          const m1 = [g.label('一样长', [WW / 2, 0], { size: 38, c: 'gold', dir: 'up', gap: 20 }), g.label('一样长', [WW / 2, HH], { size: 38, c: 'gold', dir: 'down', gap: 20 })];
          s.group(m1).show(0.3);
          s.at('h', -0.2);
          s.group(f.bars[1], f.bars[3]).pulse(0.8, { by: 1.5 });
          const m2 = [g.label('一样长', [-0.2, HH / 2], { size: 38, c: 'blue', dir: 'left', gap: 14 }), g.label('一样长', [WW + 0.2, HH / 2], { size: 38, c: 'blue', dir: 'right', gap: 14 })];
          s.group(m2).show(0.3);
          s.at('skew', 0.1);
          s.group(m1, m2).hide(0.3);
          const hand = s.icon('👉', () => { const p = g.P(f.V[3]()); return [p[0] - 66, p[1] + 4]; }, { size: 74 });
          hand.show(0.3);
          d.to(66, 1.2, { delay: 0.5 });
          d.to(78, 0.8, { delay: 2 });
          d.to(70, 0.8, { delay: 2.9 });
          s.at('q', -0.4);
          hand.hide(0.3);
          // 卷尺
          const u = s.num(0);
          const box = s.circle([1050, 300], 62, { c: 'gold', w: 6, fill: 0.35 });
          const tape = s.rect(1050, 344, () => 10 + 150 * u.v, 18, { c: 'gold', w: 3, fill: 0.6 });
          s.group(tape, box).show(0.4);
          u.to(1, 0.9, { delay: 0.3 });
          const ask = s.label('量哪里？', [1080, 450], { size: 50, c: 'pink' });
          ask.show(0.4, { delay: 1 });
          d.to(100, 1.1, { delay: 1 });
          d.to(74, 1.2, { delay: 2.2 });
          ask.pulse(0.8, { by: 1.15, delay: 2.6 });
        },
        ask: { q: '只有卷尺，量哪里才能知道门框歪没歪？', options: ['把四条边再仔细量一遍', '量两条对角线', '量门框的周长'], answer: 1, why: '不管怎么歪，四条边都不变，量多少遍也看不出来。对角线会变，边推边看。' },
      },
      {
        title: '一样长的那一刻',
        say: '拉上两条对角线，[push]慢慢推。[d]一条越来越短，另一条越来越长。[eq]停！它们一样长的这一刻，四个角正好都是直角。[over]再推过头，又不一样长了。所以，对角线相等的平行四边形，就是矩形，[fin]也就是方方正正的长方形。',
        draw(s) {
          const g = s.plane({ x: [-2.6, 6], y: [-0.5, 5], box: [10, 14, 740, 620], axes: false });
          const d = s.num(62, { min: 60, max: 120, step: 1, label: '左下角', fmt: (v) => `${Math.round(v)}°` });
          const f = door(g, d);
          s.at(0).group(f.bars, f.nails).show(0.3);
          const a = g.line(f.V[0], f.V[2], { c: 'gold', w: 8 });
          const b = g.line(f.V[1], f.V[3], { c: 'blue', w: 8 });
          s.at(0.3).group(a, b).draw(0.7, { gap: 0.3 });
          const [x0, k] = [780, 54];
          const bars = [[a, f.d1, 'gold', 190], [b, f.d2, 'blue', 280]].map(([, len, c, y]) => s.group(s.rect(x0, y, () => len() * k, 40, { c, w: 3, fill: 0.55 }), s.label(() => len().toFixed(1), [1205, y + 20], { size: 48, c })));
          s.group(bars).show(0.4, { delay: 0.9 });
          const T = s.span('push', 'eq');
          s.at('push', -0.1);
          d.to(90, T + 0.2, { ease: 'lin' });
          s.at('d', -0.1);
          a.pulse(0.7, { by: 1.6 });
          b.pulse(0.7, { by: 1.6, delay: 0.9 });
          const near = () => Math.abs(d.v - 90) < 0.6;
          // 四个直角的记号，只在方正的时候出现
          const k4 = 0.42;
          const four = range(4).map((i) => g.poly(() => {
            const [p, q, o] = [f.V[(i + 3) % 4](), f.V[(i + 1) % 4](), f.V[i]()];
            if (!near()) return [o, o, o];
            const to = (m, n) => { const e = dist(m, n); return [((n[0] - m[0]) / e) * k4, ((n[1] - m[1]) / e) * k4]; };
            const [a1, b1] = [to(o, p), to(o, q)];
            return [o, [o[0] + a1[0], o[1] + a1[1]], [o[0] + a1[0] + b1[0], o[1] + a1[1] + b1[1]], [o[0] + b1[0], o[1] + b1[1]]];
          }, { c: 'green', w: 4, fill: 0.5 }));
          s.at('eq', 0.1);
          s.group(four).show(0.3, { gap: 0.1 });
          const ok = s.group(s.label(() => (near() ? '一样长，方正！' : ''), [990, 420], { size: 56, c: 'green' }), s.label(() => (near() ? '' : '不一样长，歪的'), [990, 420], { size: 56, c: 'red' }));
          ok.show(0.3);
          s.group(four).pulse(0.8, { by: 2, delay: 0.7 });
          s.at('over', -0.1);
          d.to(114, 1.3);
          d.to(74, 1.8, { delay: 2 });
          s.at('fin', -0.6);
          d.to(90, 1.2);
          s.wait(1.3).group(a, b).pulse(0.8, { by: 1.6 });
          s.group(four).pulse(0.8, { by: 2, delay: 0.6 });
        },
      },
      {
        title: '剪掉一半',
        say: '矩形的对角线相等，又互相平分，所以[four]中心到四个角都一样远。[cut]剪掉一半，剩下一个直角三角形。[med]从直角顶点连到斜边中点，这条线正好是斜边的一半。[plank]考考你：一块木板靠着墙往下滑，[cat]正中间坐着一只猫，它会划出一条什么路线？',
        draw(s) {
          const g = s.plane({ x: [-0.8, 7.2], y: [-0.7, 4.7], box: [180, 14, 920, 620], axes: false });
          const [A, B, C, D] = [[0, 4], [0, 0], [6.4, 0], [6.4, 4]];
          const O = [3.2, 2];
          const t1 = g.poly([A, B, C], { c: 'violet', w: 6, fill: 0.24 });
          const t2 = g.poly([C, D, A], { c: 'violet', w: 6, fill: 0.24 });
          s.at(0).group(t1, t2).show(0.4);
          const ds = [g.line(A, C, { c: 'gold', w: 7 }), g.line(B, D, { c: 'blue', w: 7 })];
          s.at(0.3).group(ds).draw(0.6, { gap: 0.3 });
          s.at('four', -0.1);
          const sp = [A, B, C, D].map((p) => g.line(O, p, { c: 'pink', w: 10 }));
          s.group(ds).hide(0.3);
          s.group(sp).draw(0.45, { gap: 0.2 });
          const dot = g.dot(O, { c: 'ink', r: 13 });
          dot.pop();
          s.at('cut', 0);
          s.group(t2, sp[3]).move([1.1, 0.9], 0.9);
          s.group(t2, sp[3]).hide(0.5, { delay: 0.8 });
          const rt = g.right(A, B, C, { r: 34, w: 5 });
          rt.draw(0.4, { delay: 1.2 });
          s.at('med', -0.1);
          s.group(sp[0], sp[2]).color('gold', 0.3);
          s.group(sp[1]).pulse(0.9, { by: 1.8 });
          const ls = [[mid(A, O), 'ur', 'gold'], [mid(O, C), 'ur', 'gold'], [mid(B, O), 'dr', 'pink']].map(([p, dir, c]) => g.label('一半', p, { size: 42, c, dir, gap: 12 }));
          s.group(ls).show(0.3, { gap: 0.3, delay: 0.8 });
          // 木板靠墙
          s.at('plank', -0.3);
          s.group(t1, sp.slice(0, 3), dot, rt, ls).hide(0.4);
          const q = s.plane({ x: [-0.7, 6.6], y: [-0.5, 5.7], box: [180, 14, 920, 620], axes: false });
          const w = s.num(76);
          const top = () => [0, PLANK * Math.sin(rad(w.v))];
          const foot = () => [PLANK * Math.cos(rad(w.v)), 0];
          const wall = q.path([[0, 5.7], [0, 0], [6.6, 0]], { c: 'dim', w: 9 });
          const pl = q.line(top, foot, { c: WOOD, w: 18, glow: 0 });
          const cat = s.icon('🐱', () => { const p = q.P(mid(top(), foot())); return [p[0] + 26 * Math.sin(rad(w.v)), p[1] - 26 * Math.cos(rad(w.v)) - 14]; }, { size: 72 });
          wall.draw(0.6, { delay: 0.3 });
          s.group(pl, cat).show(0.4, { delay: 0.7 });
          s.at('cat', 0);
          cat.pulse(0.8, { by: 1.35 });
          w.to(70, 0.9, { delay: 1 });
          q.label('?', [4.9, 3.6], { size: 110, c: 'pink' }).pop(0.5, { delay: 1.4 });
          w.to(68, 0.5, { delay: 2.4 });
          w.to(70, 0.5, { delay: 3 });
        },
        ask: { q: '木板贴着墙角往下滑，坐在正中间的猫，划出的路线是？', options: ['一条直的斜线', '一条向墙角凹进去的弯线', '一段向外鼓的圆弧'], answer: 2, why: '很多人凭感觉选凹进去的。想想刚才那条“斜边的一半”，再看猫离墙角有多远。' },
      },
      {
        title: '猫划出一段圆弧',
        say: '墙角是直角，木板就是斜边，猫在斜边中点。[r]它到墙角的距离，[half]永远是半块木板。[slide]木板往下滑，这个距离一点不变，[arc]猫走的，就是一段圆弧！',
        draw(s) {
          const q = s.plane({ x: [-0.7, 6.6], y: [-0.5, 5.7], box: [20, 14, 860, 620], axes: false });
          const w = s.num(70, { min: 10, max: 80, step: 1, label: '木板的坡度', fmt: (v) => `${Math.round(v)}°` });
          const T = () => [0, PLANK * Math.sin(rad(w.v))];
          const F = () => [PLANK * Math.cos(rad(w.v)), 0];
          const M = () => mid(T(), F());
          s.at(0);
          const whole = q.arc([0, 0], PLANK / 2, 0, PI / 2, { c: 'pink', w: 4, dash: true });
          const rect = q.path(() => [T(), [F()[0], T()[1]], F()], { c: 'dim', w: 4, dash: true });
          const other = q.line(M, () => [F()[0], T()[1]], { c: 'dim', w: 4, dash: true });
          q.path([[0, 5.7], [0, 0], [6.6, 0]], { c: 'dim', w: 9 }).show(0.3);
          const pl = q.line(T, F, { c: WOOD, w: 18, glow: 0 });
          pl.show(0.3);
          q.right([1, 0], [0, 0], [0, 1], { r: 32, w: 5 }).draw(0.5, { delay: 0.5 });
          pl.pulse(0.8, { by: 1.4, delay: 1.4 });
          const trail = q.arc([0, 0], PLANK / 2, () => rad(Math.min(w.v, 70)), rad(70), { c: 'pink', w: 9 });
          const kept = q.arc([0, 0], PLANK / 2, rad(12), rad(70), { c: 'pink', w: 9 });
          const arm = q.line([0, 0], M, { c: 'pink', w: 9 });
          const cat = s.icon('🐱', () => q.P(M()), { size: 74 });
          cat.show(0.3);
          s.at('r', -0.1);
          arm.draw(0.6);
          s.at('half', -0.1);
          s.group(rect, other).show(0.4);
          const t = [s.label('猫到墙角', [1070, 180], { size: 42, c: 'pink' }), s.label('**2.7**', [1070, 245], { size: 70, c: 'pink' }), s.label('木板的一半', [1070, 360], { size: 42, c: 'gold' }), s.label('$5.4\\div2=2.7$', [1070, 425], { size: 48, c: 'gold' })];
          s.group(t).show(0.4, { gap: 0.25 });
          s.at('slide', -0.1);
          trail.show(0.1);
          w.to(12, Math.max(2.6, s.span('slide', 'arc') + 0.2));
          s.at('arc', 0.15);
          trail.hide(0.05);
          kept.show(0.05);
          s.at('arc', 0.3);
          whole.show(0.4);
          w.to(78, 1.8);
          s.wait(1.2);
          w.to(35, 1.4, { delay: 0.8 });
          arm.pulse(0.8, { by: 1.6, delay: 2.2 });
        },
      },
      {
        title: '换成四边一样长',
        say: '换个改法：角度不管，[pull]只调底边。[eq]底边和邻边一样长的那一刻，两条对角线互相垂直！这就是菱形，四条边全相等。[box]给它套个长方形，[half]四个角上的三角形，和里面四个一模一样，[area]所以面积是对角线乘积的一半，6 乘 8 除以 2，等于 24。',
        draw(s) {
          const g = s.plane({ x: [-2.1, 8.9], y: [-2.6, 7.4], box: [10, 8, 760, 624], axes: false });
          const w = Math.acos(0.28);
          const b = s.num(7.2, { min: 3, max: 7.2, step: 0.1, label: '底边', fmt: (v) => v.toFixed(1) });
          const up = [5 * Math.cos(w), 5 * Math.sin(w)];
          const V = [() => [0, 0], () => [b.v, 0], () => [b.v + up[0], up[1]], () => up];
          const E = range(4).map((i) => g.line(V[i], V[(i + 1) % 4], { c: i % 2 ? 'blue' : 'gold', w: 9 }));
          const body = g.poly(() => V.map((f) => f()), { c: 'violet', w: 0, fill: 0.2 });
          const dg = [g.line(V[0], V[2], { c: 'pink', w: 6 }), g.line(V[1], V[3], { c: 'pink', w: 6 })];
          s.at(0).group(body, E).show(0.4);
          s.at(0.8).group(dg).draw(0.6, { gap: 0.2 });
          const O = () => mid(V[0](), V[2]());
          const gap = () => { const [p, q] = [V[2](), V[3]()]; const o = O(); return deg(Math.atan2(q[1] - o[1], q[0] - o[0]) - Math.atan2(p[1] - o[1], p[0] - o[0])); };
          const ang = g.angle(V[2], O, V[3], { c: 'green', r: 46, fill: 0.55 });
          ang.draw(0.4, { delay: 0.8 });
          const rows = [s.label(() => `底边　**${b.v.toFixed(1)}**`, [1030, 110], { size: 46, c: 'gold' }), s.label('邻边　**5.0**', [1030, 185], { size: 46, c: 'blue' }), s.label(() => `对角线夹角　**${Math.round(gap())}°**`, [1030, 260], { size: 46, c: 'green' })];
          s.at(1.2).group(rows).show(0.4, { gap: 0.2 });
          s.at('pull', -0.1);
          b.to(3.4, Math.max(1.3, s.span('pull', 'eq') * 0.55));
          s.at('eq', -0.2);
          b.to(5, 1.4);
          s.wait(1.6).group(E).pulse(0.8, { by: 1.7 });
          ang.pulse(0.8, { by: 2.2, delay: 0.8 });
          rows[2].pulse(0.8, { by: 1.15, delay: 0.8 });
          s.group(dg).pulse(0.8, { by: 1.7, delay: 1.8 });
          // 沿对角线方向套长方形
          const R = () => {
            const [p, q, r, t] = V.map((f) => f());
            const o = O();
            const add = (m, n) => [m[0] + n[0] - o[0], m[1] + n[1] - o[1]];
            return [add(p, q), add(q, r), add(r, t), add(t, p)];
          };
          s.at('box', -0.1);
          const box = g.poly(() => (Math.abs(b.v - 5) < 0.03 ? R() : [O(), O(), O()]), { c: 'ink', w: 5 });
          box.draw(0.9);
          s.at('half', 0);
          const tri = (f, c, o) => g.poly(() => (Math.abs(b.v - 5) < 0.03 ? f() : [O(), O(), O()]), { c, w: 0, fill: o });
          const outer = range(4).map((i) => tri(() => [V[i](), V[(i + 1) % 4](), R()[i]], 'orange', 0.6));
          const inner = range(4).map((i) => tri(() => [V[i](), V[(i + 1) % 4](), O()], 'orange', 0.6));
          s.stagger([0, 1, 2, 3], 0.45, (i) => { s.group(outer[i], inner[i]).show(0.2); s.group(outer[i], inner[i]).fill(0.22, 0.3, { delay: 0.45 }); });
          s.at('area', -0.1);
          const near = () => Math.abs(b.v - 5) < 0.03;
          const [d1, d2] = [g.label(() => (near() ? '6' : ''), () => { const r = R(); return mid(r[1], r[2]); }, { size: 50, dir: 'ur', gap: 10 }), g.label(() => (near() ? '8' : ''), () => { const r = R(); return mid(r[0], r[1]); }, { size: 50, dir: 'dr', gap: 10 })];
          s.group(d1, d2).show(0.4);
          s.tex(() => (near() ? '6\\times8\\div2=24' : '\\,'), [1030, 420], { size: 58 }).show(0.4, { delay: 0.8 });
          body.fill(0.5, 0.4, { delay: 1.4 });
          body.fill(0.25, 0.5, { delay: 2.2 });
          s.group(E).pulse(0.8, { by: 1.6, delay: 2.4 });
        },
      },
      {
        title: '木工的两步',
        say: '又是矩形，又是菱形，那就是正方形。回到门框。[one]第一步，量对边，两两相等，保证是平行四边形。[two]第二步，量对角线，一样长，门框就方正了！[no]第一步可不能省：[trap]像这个等腰梯形，对角线也相等，却没有一个直角。',
        draw(s) {
          const g = s.plane({ x: [-3, 6.2], y: [-0.5, 5], box: [10, 14, 780, 620], axes: false });
          const d = s.num(72);
          // 先看一眼正方形
          const c0 = [WW / 2, 2.25];
          const sq = g.poly([[-1.9, -1.9], [1.9, -1.9], [1.9, 1.9], [-1.9, 1.9]].map(([x, y]) => [c0[0] + x, c0[1] + y]), { c: 'violet', w: 7, fill: 0.26 });
          const sd = [g.line([c0[0] - 1.9, c0[1] - 1.9], [c0[0] + 1.9, c0[1] + 1.9], { c: 'pink', w: 6 }), g.line([c0[0] + 1.9, c0[1] - 1.9], [c0[0] - 1.9, c0[1] + 1.9], { c: 'pink', w: 6 })];
          s.at(0);
          sq.show(0.3);
          s.group(sd).draw(0.5, { gap: 0.2, delay: 0.3 });
          const say = s.group(s.label('对角线一样长', [1030, 200], { size: 46, c: 'pink' }), s.label('还互相垂直', [1030, 275], { size: 46, c: 'pink' }));
          say.show(0.3, { gap: 0.6, delay: 0.9 });
          s.at('one', -1.3);
          s.group(sq, sd, say).hide(0.3);
          const f = door(g, d);
          s.group(f.bars, f.nails).show(0.4, { delay: 0.2 });
          s.at('one', 0.2);
          s.label('**1**　对边两两相等', [1030, 160], { size: 46 }).show(0.4);
          s.group(f.bars[0], f.bars[2]).pulse(0.8, { by: 1.5 });
          s.group(f.bars[1], f.bars[3]).pulse(0.8, { by: 1.5, delay: 0.9 });
          s.at('two', -0.1);
          const step2 = s.label('**2**　对角线一样长', [1030, 250], { size: 46 });
          step2.show(0.4);
          const dg = [g.line(f.V[0], f.V[2], { c: 'gold', w: 8 }), g.line(f.V[1], f.V[3], { c: 'blue', w: 8 })];
          s.group(dg).draw(0.5, { gap: 0.2 });
          d.to(90, 1.4, { delay: 0.7 });
          const ok = range(4).map((i) => g.angle(f.V[(i + 3) % 4], f.V[i], f.V[(i + 1) % 4], { c: 'green', r: 44, fill: 0.6 }));
          s.wait(2.1).group(ok).draw(0.3, { gap: 0.1 });
          s.at('no', 0.2);
          s.group(f.bars, f.nails, dg, ok).hide(0.4);
          const T = [[-1.6, 0.5], [4.8, 0.5], [3.1, 4.1], [0.1, 4.1]];
          const tr = g.poly(T, { c: 'red', w: 8, fill: 0.16 });
          tr.draw(0.8, { delay: 0.4 });
          s.at('trap', 0.2);
          const td = [g.line(T[0], T[2], { c: 'gold', w: 8 }), g.line(T[1], T[3], { c: 'blue', w: 8 })];
          s.group(td).draw(0.6, { gap: 0.2 });
          const L = dist(T[0], T[2]).toFixed(1);
          s.group(s.label(`**${L}** 和 **${L}**`, [1030, 420], { size: 50, c: 'gold' }), s.label('一样长，却不方正', [1030, 495], { size: 44, c: 'red' })).show(0.4, { gap: 0.5, delay: 0.6 });
          s.group(td).pulse(0.8, { by: 1.6, delay: 1.5 });
          s.group(s.label('✗', [1222, 160], { size: 50, c: 'red' }), s.label('✓', [1222, 250], { size: 50, c: 'green' })).pop(0.4, { gap: 0.4, delay: 1.4 });
          tr.pulse(0.8, { by: 1.6, delay: 2.4 });
        },
      },
    ],
  };
};
