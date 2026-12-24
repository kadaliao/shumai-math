// 弧长、扇形与圆锥
// 核心画面：圆锥纸帽剪开摊平成扇形，蚂蚁绕圆锥一圈的最短路，摊平以后就是一条直线
export default ({ PI, TAU, range, lerp, clamp }) => {
  const L = 4; // 母线长
  const f2 = (v) => (+v.toFixed(2)).toString();
  /**
   * 可以剪开摊平的圆锥侧面。r 底面半径，open 从 0（纸帽）到 1（摊平）。
   * 中间每一刻都是一张没有拉伸的扇形纸，只是卷得松一些
   */
  const cone = (s, o) => {
    const { r, open, at, scale, yaw } = o;
    const sp = s.space({ at, scale, yaw: 0, pitch: 0.3, dist: 200 });
    sp.pitch = { get v() { return lerp(0.32, PI / 2, open.v); } };
    if (yaw) sp.yaw = yaw;
    const Th = () => (TAU * r.v) / L;
    const Rs = () => lerp(r.v, L, open.v);
    const pos = (p, t) => {
      const R = Rs();
      const H = Math.sqrt(Math.max(0, L * L - R * R));
      const g = PI / 2 + ((t - Th() / 2) * L) / R;
      const k = p / L;
      return [k * R * Math.cos(g), k * R * Math.sin(g) - 2 * open.v, H * (1 - k) - H / 2];
    };
    const px = (p, t) => sp.P(pos(p, t)).slice(0, 2);
    const near = (t) => (L * Math.cos(Th() / 2)) / Math.cos(t - Th() / 2); // 直线上的点离尖顶多远
    // 转到背面的那一段先画，再盖上纸，看着才有前后；摊平以后不分前后
    const split = (sgn) => {
      const R = Rs();
      const H = Math.sqrt(Math.max(1e-6, L * L - R * R));
      const al = Math.asin(Math.min(1, (R / H) * Math.tan(Math.min(1.5, sp.pitch.v))));
      return lerp(0.5 + (sgn * (PI / 2 - al) - sp.yaw.v) / TAU, 0.5, Math.min(1, open.v * 5));
    };
    const cutPath = (at3, c) => {
      const part = (a, b) => sp.param((u) => at3(lerp(a(), b(), u)), [0, 1], { c, w: 7, n: 80 });
      return [() => part(() => split(-1), () => split(1)), () => [part(() => 0, () => split(-1)), part(() => split(1), () => 1)]];
    };
    const [rimB, rimF] = cutPath((u) => pos(L, u * Th()), 'pink');
    const [wayB, wayF] = cutPath((u) => pos(near(u * Th()), u * Th()), 'blue');
    const back = [rimB(), wayB()];
    const skin = sp.surface((u, v) => pos(v * L, u * Th()), [0, 1], [0.001, 1], { n: [60, 8], c: 'orange', fill: 0.5, wire: 0.12 });
    const front = [rimF(), wayF()];
    // 三段接着画，看起来是一笔
    const whole = (i) => {
      const parts = [front[i][0], back[i], front[i][1]];
      const g = s.group(parts);
      g.run = (d, flat) => {
        const [a, b] = flat ? [0.5, 0.5] : [0.26, 0.74];
        parts[0].draw(d * a, { ease: 'lin' });
        parts[1].draw(d * (b - a) + 0.02, { delay: d * a, ease: 'lin' });
        parts[2].draw(d * (1 - b), { delay: d * b, ease: 'lin' });
      };
      return g;
    };
    const [rim, way] = [whole(0), whole(1)];
    return {
      sp, Th, pos, px, near, skin,
      cut: [sp.param((u) => pos(u * L, 0), [0, 1], { c: 'green', w: 6, n: 8 }), sp.param((u) => pos(u * L, Th()), [0, 1], { c: 'green', w: 6, n: 8 })],
      rim, way,
    };
  };
  /** 蚂蚁。f(t) 给出它在路上第 t 段的像素位置，face 为 -1 时掉头 */
  const bug = (s, f, t, face) => s.custom((ctx, { t: now, c }) => {
    const [p, q, m] = [f(clamp(t.v - 0.01, 0, 1)), f(clamp(t.v + 0.01, 0, 1)), f(t.v)];
    ctx.save();
    ctx.translate(m[0], m[1]);
    ctx.rotate(Math.atan2(q[1] - p[1], q[0] - p[0]) + (face && face.v < 0 ? PI : 0));
    ctx.strokeStyle = c('ink');
    ctx.fillStyle = c('ink');
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const x of [-7, 0, 7])
      for (const d of [-1, 1]) {
        const w = 4 * Math.sin(now * 14 + x + d);
        ctx.beginPath();
        ctx.moveTo(x * 0.6, 0);
        ctx.lineTo(x * 1.3 + w * 0.5, d * 10);
        ctx.lineTo(x * 1.9 + w, d * 17);
        ctx.stroke();
      }
    for (const [x, rx, ry] of [[-14, 11, 8], [0, 6, 5], [12, 8, 7]]) {
      ctx.beginPath();
      ctx.ellipse(x, 0, rx, ry, 0, 0, TAU);
      ctx.fill();
    }
    for (const d of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(17, d * 3);
      ctx.lineTo(27, d * 9);
      ctx.stroke();
    }
    ctx.restore();
  });
  const ring = (C, R, a, b) => range(73).map((i) => {
    const g = lerp(a, b, i / 72);
    return [C[0] + R * Math.cos(g), C[1] - R * Math.sin(g)];
  });

  return {
    scenes: [
      {
        title: '蚂蚁绕圆锥',
        say: '一只蚂蚁趴在圆锥形的山脚下，[go]想绕山一圈，再回到原地。[base]贴着山脚走，路平，也好认。[up]可它琢磨：要是先往上爬一点，绕过去再下来，会不会反而更近？',
        draw(s) {
          const r = s.num(1);
          const open = s.num(0);
          const yaw = s.num(0);
          const k = cone(s, { r, open, at: [640, 308], scale: 120, yaw });
          s.at(0);
          k.skin.show(0.5);
          k.rim.run(0.9);
          const t = s.num(0);
          const up = s.num(0);
          s.dot(() => k.px(L, 0), { r: 11, c: 'green' }).pop(0.4, { delay: 0.4 });
          const ant = bug(s, (v) => k.px(up.v ? k.near(v * k.Th()) : L, v * k.Th()), t);
          ant.show(0.4, { delay: 0.5 });
          s.label('$A$', () => { const q = k.px(L, 0); return [q[0], q[1] + 38]; }, { size: 44, c: 'green' }).show(0.4, { delay: 0.6 });
          s.at('go');
          t.to(1, 3.6);
          s.at('base', 0.4);
          k.rim.pulse(1, { by: 1.8 });
          s.at('up', -0.1);
          t.to(0, 0.01);
          up.to(1, 0.01);
          s.at('up', 1);
          k.way.run(3.4);
          t.to(1, 3.4);
          s.wait(3.6);
          yaw.to(0.8, 1.6);
          s.wait(1.7);
          yaw.to(-0.5, 1.8);
        },
        ask: { q: '从 A 出发绕圆锥一圈，再回到 A，哪条路更短？', options: ['贴着底边走一圈', '先往上爬，绕过去再下来'], answer: 1, why: '往上看着像绕远，可是越往上，圆锥越细。到底近多少，剪开摊平，拿尺子一量就知道。' },
      },
      {
        title: '先看一块披萨',
        say: '先看平的。一块披萨，[cut]切成 8 份，每份的尖角是 45 度，占一整圈的八分之一。[arc]弧形的饼边，占整圈饼边的八分之一；[area]面积，也占整张饼的八分之一。[slide]角占几分之几，弧长和面积就占几分之几。弧长、面积公式，说的都是这句话。',
        draw(s) {
          const n = s.num(45, { min: 30, max: 345, step: 15, label: '圆心角', fmt: (v) => `${Math.round(v)}°` });
          const C = [350, 335];
          const R = 245;
          const g0 = PI / 2;
          const end = () => g0 - (n.v / 180) * PI;
          s.at(0);
          s.circle(C, R, { c: 'dim', w: 4, fill: 0.12 }).show(0.4);
          s.at('cut', -0.6);
          const cuts = range(8).map((i) => s.line(C, [C[0] + R * Math.cos((i * PI) / 4), C[1] - R * Math.sin((i * PI) / 4)], { c: 'dim', w: 3.5 }));
          s.group(cuts).draw(0.4, { gap: 0.08 });
          const sec = s.poly(() => [C, ...ring(C, R, g0, end())], { c: 'gold', fill: 0.4, w: 4 });
          s.at('cut', 0.6);
          sec.show(0.4);
          const ang = s.path(() => ring(C, 54, g0, end()), { c: 'green', w: 6 });
          ang.draw(0.5, { delay: 0.6 });
          s.label(() => `**${Math.round(n.v)}°**`, () => {
            const [q, h] = [Math.max(100, 38 / Math.sin(Math.min(PI / 2, (n.v / 360) * PI))), g0 - (n.v / 360) * PI];
            return [C[0] + q * Math.cos(h), C[1] - q * Math.sin(h)];
          }, { size: 38, c: 'green' }).show(0.4, { delay: 0.7 });
          const frac = () => {
            const [a, b] = [Math.round(n.v), 360];
            const h = (x, y) => (y ? h(y, x % y) : x);
            const d = h(a, b);
            return `\\dfrac{${a / d}}{${b / d}}`;
          };
          s.at('cut', 2.6);
          s.tex(() => `\\text{角：}\\green{\\dfrac{${Math.round(n.v)}}{360}}=${frac()}`, [930, 130], { size: 52 }).show();
          s.at('arc');
          const arc = s.path(() => ring(C, R, g0, end()), { c: 'pink', w: 12 });
          arc.draw(0.8);
          s.tex(() => `\\pink{\\text{弧长}}=${frac()}\\times2\\pi R`, [930, 285], { size: 52 }).show(0.4, { delay: 0.6 });
          s.at('area');
          sec.pulse(0.9, { by: 1.6 });
          s.tex(() => `\\gold{\\text{面积}}=${frac()}\\times\\pi R^2`, [930, 440], { size: 52 }).show(0.4, { delay: 0.5 });
          s.at('slide', -0.2);
          s.group(cuts).hide(0.4);
          n.to(120, 1.8);
          s.wait(2.2);
          n.to(270, 2.2);
          s.wait(2.6);
          n.to(90, 1.8);
        },
        ask: { q: '圆锥的侧面剪开摊平，是一个扇形。这个扇形的半径，是圆锥的哪一段？', options: ['底面圆的半径', '圆锥的高', '从尖顶到底边的斜长'], answer: 2, why: '剪刀是从尖顶沿着侧面一路剪到底边的，剪开的口子就是扇形的半径。这段斜长叫母线。' },
      },
      {
        title: '剪开，摊平',
        say: '拿一顶圆锥纸帽，[cut]沿着一条母线剪开，[open]慢慢摊平，[flat]真是一个扇形！[edge]两条直边，是同一道剪口，长度就是母线。[rim]外面这条弧，就是原来底面那一圈，一点没多，一点没少。[slide]卷起来是帽子，摊开是扇形，纸还是那张纸。',
        draw(s) {
          const r = s.num(1.35);
          const open = s.num(0, { min: 0, max: 1, step: 0.01, label: '摊开', fmt: (v) => `${Math.round(v * 100)}%` });
          const k = cone(s, { r, open, at: [430, 325], scale: 112 });
          s.at(0);
          k.skin.show(0.5);
          k.rim.run(0.8);
          s.at('cut', -0.2);
          s.group(k.cut).draw(1);
          s.icon('✂️', () => k.px(L, 0).map((v, i) => v + (i ? 26 : 34)), { size: 54 }).pop(0.4).hide(0.4, { delay: 1.4 });
          s.at('open', -0.1);
          open.to(1, 3.2);
          s.at('flat', 0.5);
          k.skin.pulse(0.9, { by: 1.3 });
          s.at('edge');
          s.group(k.cut).pulse(0.9, { by: 1.8, gap: 0.3 });
          // 字放在剪口外侧，跟着剪口转
          const beside = (t, sgn) => () => {
            const [p, q] = [k.px(L * 0.15, t()), k.px(L * 0.95, t())];
            const e = [q[0] - p[0], q[1] - p[1]];
            const l = Math.hypot(...e);
            // 垂直于剪口的方向，取水平分量朝 sgn 的那一侧
            const n = e[1] * sgn >= 0 ? [e[1] / l, -e[0] / l] : [-e[1] / l, e[0] / l];
            return [(p[0] + q[0]) / 2 + n[0] * 62, (p[1] + q[1]) / 2 + n[1] * 40];
          };
          s.label('母线', beside(() => k.Th(), -1), { size: 44, c: 'green' }).show();
          s.label('母线', beside(() => 0, 1), { size: 44, c: 'green' }).show(0.4, { delay: 0.3 });
          s.at('rim');
          k.rim.signal(1.3, { c: 'ink' });
          s.label('弧长 = 底面周长', [1055, 170], { size: 50, c: 'pink' }).show(0.4, { delay: 0.8 });
          s.label('半径 = 母线', [1055, 260], { size: 50, c: 'green' }).show(0.4, { delay: 1.6 });
          s.at('slide', -0.3);
          open.to(0, 2.2);
          s.wait(2.5);
          open.to(1, 2.2);
        },
      },
      {
        title: '扇形张多大',
        say: '母线长 4，底面半径 1，摊开是多大的角？[full]半径是 4 的整个圆，一圈有 2π 乘 4 那么长；[only]可弧长只有 2π 乘 1，[q]正好四分之一，所以是 90 度。[gen]底面半径除以母线，就是扇形占的份额。[area]侧面积也占这么多，算下来就是 π r l。[slide]帽子越矮胖，扇形张得越开。',
        draw(s) {
          const r = s.num(1, { min: 0.5, max: 3.4, step: 0.1, label: '底面半径', fmt: (v) => v.toFixed(1) });
          const k = cone(s, { r, open: s.num(0), at: [270, 330], scale: 72 });
          s.at(0).group(k.skin, k.rim, k.cut[0]).show(0.4);
          s.label('母线 4', () => { const q = k.px(L * 0.5, 0); return [Math.max(78, q[0] - r.v * 36 - 78), 250]; }, { size: 40, c: 'green' }).show(0.4, { delay: 0.3 });
          s.label(() => `半径 ${+r.v.toFixed(1)}`, [270, 560], { size: 40, c: 'pink' }).show(0.4, { delay: 0.5 });
          const C = [740, 340];
          const R = 190;
          const half = () => (PI * r.v) / L;
          const sec = s.poly(() => [C, ...ring(C, R, PI / 2 - half(), PI / 2 + half())], { c: 'orange', fill: 0.35, w: 3 });
          s.at(1.4);
          sec.show(0.5);
          s.group(s.line(C, () => ring(C, R, PI / 2 - half(), 0)[0], { c: 'green', w: 6 }), s.line(C, () => ring(C, R, PI / 2 + half(), 0)[0], { c: 'green', w: 6 })).draw(0.6);
          s.at('full');
          const whole = s.circle(C, R, { c: 'dim', w: 5, dash: true });
          whole.draw(1.2);
          s.label('整圈 $2\\pi\\times4$', [C[0], C[1] + R + 38], { size: 40, c: 'dim' }).show(0.4, { delay: 0.8 });
          s.at('only');
          const arc = s.path(() => ring(C, R, PI / 2 - half(), PI / 2 + half()), { c: 'pink', w: 11 });
          arc.draw(0.8);
          k.rim.pulse(0.9, { by: 1.8 });
          s.label(() => `弧 $2\\pi\\times${+r.v.toFixed(1)}$`, [C[0], C[1] - R - 40], { size: 40, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('q', 0.4);
          const a = s.label(() => `**${Math.round((360 * r.v) / L)}°**`, [1100, 130], { size: 80, c: 'gold' });
          s.path(() => ring(C, 44, PI / 2 - half(), PI / 2 + half()), { c: 'gold', w: 6 }).draw(0.5);
          a.pop();
          s.at('gen');
          s.tex(() => `\\dfrac{\\pink{r}}{\\green{l}}=\\dfrac{\\pink{${+r.v.toFixed(1)}}}{\\green{4}}`, [1100, 280], { size: 54 }).show();
          s.at('area');
          sec.pulse(0.9, { by: 1.6 });
          s.tex('S_{\\text{侧}}=\\pi \\pink{r}\\green{l}', [1100, 430], { size: 54 }).show(0.4, { delay: 0.6 });
          s.label(() => `= ${+(r.v * 4).toFixed(1)}π`, [1130, 510], { size: 46 }).show(0.4, { delay: 1.2 });
          s.at('slide', -0.3);
          r.to(3, 2.4);
          s.wait(2.7);
          r.to(1.6, 1.4);
        },
      },
      {
        title: '一条直线',
        say: '回到蚂蚁那座山，也剪开摊平。[two]出发点 A 成了扇形的两个角，其实是同一个地方。[rim]贴着山脚走，走的是这条弧，约 6.28。[line]可在平面上，两点之间直线最短，只有 5.66！[roll]再卷回去，这条直线，就成了先爬高、再下来的弯路。',
        draw(s) {
          const r = s.num(1);
          const open = s.num(0);
          const k = cone(s, { r, open, at: [460, 312], scale: 118 });
          s.at(0).group(k.skin, k.rim).show(0.3);
          open.to(1, 2.4, { delay: 0.5 });
          s.at('two');
          const A = () => k.px(L, 0);
          const A2 = () => k.px(L, k.Th());
          s.group(s.dot(A, { r: 13, c: 'green' }), s.dot(A2, { r: 13, c: 'green' })).pop(0.4, { gap: 0.4 });
          s.label('$A$', () => { const q = A(); return [q[0] + 38, q[1] + lerp(30, -6, open.v)]; }, { size: 48, c: 'green' }).show();
          const la2 = s.label('$A$', () => { const q = A2(); return [q[0] - 38, q[1] - 6]; }, { size: 48, c: 'green' });
          la2.show(0.4, { delay: 0.4 });
          s.at('rim');
          const t = s.num(0);
          const st = s.num(0);
          const face = s.num(1);
          const ant = bug(s, (v) => k.px(st.v ? k.near(v * k.Th()) : L, v * k.Th()), t, face);
          ant.show(0.3);
          k.rim.pulse(0.8, { by: 1.6 });
          t.to(1, 2.4, { delay: 0.3 });
          s.label('弧 **6.28**', [1040, 200], { size: 54, c: 'pink' }).show(0.4, { delay: 1.6 });
          s.at('line', -0.2);
          t.to(0, 0.01);
          st.to(1, 0.01);
          s.at('line', 0.6);
          k.way.run(2.4, true);
          t.to(1, 2.4);
          const w = s.label('直线 **5.66**', [1040, 300], { size: 54, c: 'blue' });
          w.show(0.4, { delay: 2 });
          w.pulse(0.9, { by: 1.15, delay: 2.5 });
          s.at('roll', -0.2);
          la2.hide(0.4);
          open.to(0, 2.6);
          s.wait(2.8);
          face.to(-1, 0.01);
          t.to(0, 2.6);
        },
      },
      {
        title: '胖山和瘦山',
        say: '换几座山试试。[thin]山又瘦又尖，扇形很窄，近路只省一点点。[fat]山又矮又胖，扇形张得开，弧往外鼓得厉害，近路就省下一大截。[fin]曲面上看不清的路，摊平了，一条直线就说明白。蚂蚁的琢磨，是对的。',
        draw(s) {
          const r = s.num(1, { min: 0.5, max: 1.8, step: 0.05, label: '底面半径', fmt: (v) => v.toFixed(2) });
          const a = cone(s, { r, open: s.num(0), at: [225, 320], scale: 88 });
          const b = cone(s, { r, open: s.num(1), at: [690, 310], scale: 68 });
          s.at(0).group(a.skin, a.rim, b.skin, b.rim).show(0.4);
          const t = s.num(0);
          const face = s.num(1);
          const ants = [a, b].map((k) => bug(s, (v) => k.px(k.near(v * k.Th()), v * k.Th()), t, face));
          s.at(0.5);
          a.way.run(1.2);
          b.way.run(1.2, true);
          s.group(ants).show(0.3);
          const arc = () => TAU * r.v;
          const way = () => 2 * L * Math.sin((PI * r.v) / L);
          s.at(1);
          s.label(() => `弧 **${f2(arc())}**`, [1120, 170], { size: 50, c: 'pink' }).show();
          s.label(() => `直线 **${f2(way())}**`, [1120, 260], { size: 50, c: 'blue' }).show();
          s.label(() => `省下 **${f2(arc() - way())}**`, [1120, 370], { size: 56, c: 'gold' }).show();
          s.at('thin', -0.3);
          r.to(0.55, 1.4);
          t.to(1, 3);
          s.at('fat', -0.3);
          r.to(1.75, 2);
          face.to(-1, 0.01);
          t.to(0, 3.4);
          s.at('fin');
          r.to(1.2, 1.8);
          s.group(a.way, b.way).pulse(1, { by: 1.6, delay: 0.5 });
          s.wait(1);
          face.to(1, 0.01);
          t.to(1, 5);
        },
      },
    ],
  };
};
