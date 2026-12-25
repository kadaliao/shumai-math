// 复数的三角形式
// 核心画面：乘上一个复数，整张平面绕原点转过它的角、放大它的长度，三角形跟着转过去，角度就加在了一起；长度是 1 时只剩转圈，一圈点站成正多边形
export default ({ PI, TAU, range, lerp }) => {
  const I = '\\mathrm i';
  const rad = (d) => (d * PI) / 180;
  /** (1+i) 的 0 到 10 次方 */
  const POW = ['1', `1+${I}`, `2\\,${I}`, `-2+2\\,${I}`, '-4', `-4-4\\,${I}`, `-8\\,${I}`, `8-8\\,${I}`, '16', `16+16\\,${I}`, `32\\,${I}`];
  /** 从 1 出发，每次乘 1+i 的螺线；k 是乘过的次数，镜头跟着往后退 */
  const spiral = (s, O, k, { far = 268 } = {}) => {
    const U = () => Math.min(150, far / 2 ** (k.v / 2));
    const pt = (j) => {
      const r = 2 ** (j / 2) * U();
      return [O[0] + r * Math.cos(rad(45 * j)), O[1] - r * Math.sin(rad(45 * j))];
    };
    const back = s.custom((ctx, { c }) => {
      ctx.strokeStyle = c('dim', 0.35);
      ctx.lineWidth = 2;
      range(-2, 13).forEach((e) => {
        const r = 2 ** (e / 2) * U();
        if (e % 2 || r > 320 || r < 8) return;
        ctx.beginPath();
        ctx.arc(O[0], O[1], r, 0, TAU);
        ctx.stroke();
      });
    });
    const ax = [s.line([O[0] - 325, O[1]], [O[0] + 325, O[1]], { c: 'dim', w: 3 }), s.line([O[0], 12], [O[0], 632], { c: 'dim', w: 3 })];
    const curve = s.path(() => range(Math.max(2, Math.ceil(k.v * 12) + 1)).map((i, _, all) => pt((k.v * i) / (all.length - 1))), { c: 'violet', w: 6 });
    const dots = s.custom((ctx, { c }) => {
      range(Math.floor(k.v + 0.02) + 1).forEach((j) => {
        ctx.fillStyle = c('ink');
        ctx.beginPath();
        ctx.arc(...pt(j), 8, 0, TAU);
        ctx.fill();
      });
    });
    const arrow = s.arrow(O, () => pt(k.v), { c: 'gold', w: 8 });
    return { back, ax, curve, dots, arrow, pt };
  };

  return {
    scenes: [
      {
        title: '一乘就转',
        say: '从 1 出发，每次都乘{$1+\\mathrm i$|1 加 i}。[go]一次，两次，三次，点越甩越远，甩出一条螺线。[calc]可是翻开算式，里面只有加减乘，[q]没有一个字提到转圈。它为什么偏偏会转？',
        draw(s) {
          const k = s.num(0);
          const O = [370, 322];
          s.at(0.1);
          const p = spiral(s, O, k);
          s.group(p.back, p.ax).show(0.4);
          p.curve.show(0.2, { delay: 0.3 });
          p.dots.show(0.3, { delay: 0.3 });
          p.arrow.draw(0.6, { delay: 0.3 });
          const e = s.tex(`\\times(1+${I})`, [985, 120], { size: 76, c: 'gold' });
          e.show(0.4, { delay: 1 });
          const v = s.tex(() => POW[Math.round(k.v)], [985, 270], { size: 90, c: 'pink' });
          v.show(0.4, { delay: 0.6 });
          s.at('go', -0.2);
          const step = Math.max(0.75, (s.span('go', 'calc') + 0.2) / 8);
          range(8).forEach((i) => k.to(i + 1, step * 0.75, { delay: i * step }));
          s.at('calc');
          s.tex(`(a+b\\,${I})(c+d\\,${I})`, [985, 420], { size: 54 }).write(0.9);
          s.tex(`=(ac-bd)+(ad+bc)\\,${I}`, [985, 500], { size: 46 }).write(1.2, { delay: 0.8 });
          s.at('q');
          p.arrow.pulse(0.9, { by: 1.5 });
          k.to(0, 1.8, { delay: 0.5 });
          k.to(8, 2.1, { delay: 2.4 });
        },
        ask: { q: '两个复数相乘，它们各自的方向角会怎么样？', options: ['两个角相乘', '两个角相加', '没有规律，得算出来才知道'], answer: 1, why: '螺线每次都多转 45 度，而 1 加 i 自己正好朝着 45 度的方向。这可不是巧合。' },
      },
      {
        title: '多远，朝哪',
        say: '先换一种报位置的办法。{$1+\\sqrt3\\,\\mathrm i$|1 加根号 3 i}，本来是往右 1，往上根号 3。[r]现在改报离原点多远，是 2，叫模；[th]再报方向，60 度，叫辐角。[form]往右那段是 2 乘余弦，往上那段是 2 乘正弦，[tri]合起来就是三角形式。[turn]角度一变，它就绕着圈走。',
        draw(s) {
          const th = s.num(60, { min: 0, max: 360, step: 1, label: '辐角 $\\theta$', fmt: (v) => `${Math.round(v)}°` });
          const g = s.plane({ x: [-2.45, 2.45], y: [-2.35, 2.35], box: [20, 12, 660, 624], axes: false });
          const O = [0, 0];
          const Z = () => [2 * Math.cos(rad(th.v)), 2 * Math.sin(rad(th.v))];
          s.at(0.1);
          s.group(g.arrow([-2.4, 0], [2.42, 0], { c: 'dim', w: 3 }), g.arrow([0, -2.3], [0, 2.32], { c: 'dim', w: 3 })).draw(0.6);
          const X = 985;
          const R3 = `\\sqrt3`;
          const EX = { 0: '2', 30: `${R3}+${I}`, 60: `1+${R3}\\,${I}`, 90: `2\\,${I}`, 120: `-1+${R3}\\,${I}`, 150: `-${R3}+${I}`, 180: '-2', 210: `-${R3}-${I}`, 240: `-1-${R3}\\,${I}`, 270: `-2\\,${I}`, 300: `1-${R3}\\,${I}`, 330: `${R3}-${I}` };
          s.tex(() => {
            const d = Math.round(th.v) % 360;
            const [a, b] = [2 * Math.cos(rad(d)), 2 * Math.sin(rad(d))];
            return EX[d] ?? `\\approx ${a.toFixed(1)}${b < 0 ? '-' : '+'}${Math.abs(b).toFixed(1)}\\,${I}`;
          }, [X, 100], { size: 68, c: 'pink' }).show(0.4, { delay: 0.8 });
          const h = g.line(O, () => [Z()[0], 0], { c: 'green', w: 9 });
          const v = g.line(() => [Z()[0], 0], Z, { c: 'orange', w: 9 });
          h.draw(0.6, { delay: 2.6 });
          v.draw(0.6, { delay: 3.8 });
          const l1 = g.label('$1$', [0.5, 0], { dir: 'down', size: 44, c: 'green' });
          const l2 = g.label('$\\sqrt3$', [1, 0.8], { dir: 'right', size: 44, c: 'orange' });
          l1.show(0.4, { delay: 3 });
          l2.show(0.4, { delay: 4.2 });
          const z = g.dot(Z, { c: 'pink', r: 14 });
          z.pop(0.5, { delay: 4.5 });
          s.at('r');
          const a = g.arrow(O, Z, { c: 'gold', w: 9 });
          a.draw(0.9);
          s.label('模 $r=2$', [X, 215], { size: 52, c: 'gold' }).show(0.4, { delay: 1.6 });
          s.at('th');
          const arc = g.path(() => [O, ...range(41).map((i) => [0.5 * Math.cos(rad((th.v * i) / 40)), 0.5 * Math.sin(rad((th.v * i) / 40))]), O], { c: 'blue', w: 5, fill: 0.25 });
          arc.show(0.5);
          s.label(() => `辐角 $\\theta=${Math.round(th.v)}^\\circ$`, [X, 295], { size: 52, c: 'blue' }).show(0.4, { delay: 0.8 });
          s.at('form');
          h.pulse(0.8, { by: 1.6 });
          s.group(l1, l2).hide(0.3);
          s.tex('\\green{2\\cos\\theta}', [X - 130, 400], { size: 56 }).show(0.4, { delay: 0.4 });
          v.pulse(0.8, { by: 1.6, delay: 2 });
          s.tex('\\orange{2\\sin\\theta}', [X + 130, 400], { size: 56 }).show(0.4, { delay: 2.2 });
          s.at('tri');
          const e = s.tex(`\\gold{2}(\\green{\\cos\\theta}+${I}\\,\\orange{\\sin\\theta})`, [X, 520], { size: 62 });
          e.write(1.2);
          s.at('turn');
          g.circle(O, 2, { c: 'pink', w: 3, a: 0.5 }).draw(1);
          th.to(330, 2);
          th.to(60, 1.1, { delay: 2.1 });
        },
      },
      {
        title: '先看象限',
        say: '找方向有个坑。[two]看{$-1+\\mathrm i$|负 1 加 i}和{$1-\\mathrm i$|1 减 i}，[tan]竖的除以横的，都是负 1，正切一模一样。[opp]可它俩一个在左上，一个在右下，[arg]135 度和 315 度，差了半圈。[rule]所以先看第几象限，再定角。',
        draw(s) {
          const g = s.plane({ x: [-1.75, 1.75], y: [-1.6, 1.6], box: [20, 15, 690, 620], axes: false });
          const O = [0, 0];
          const fan = (deg, r, o) => {
            const q = s.num(0);
            const f = g.path(() => range(61).map((i) => [r * Math.cos(rad((q.v * i) / 60)), r * Math.sin(rad((q.v * i) / 60))]), { w: 6, ...o });
            f.show(0.05);
            q.to(deg, 1.4);
            return f;
          };
          s.at(0.1);
          s.group(g.arrow([-1.7, 0], [1.72, 0], { c: 'dim', w: 3 }), g.arrow([0, -1.55], [0, 1.57], { c: 'dim', w: 3 })).draw(0.6);
          s.at('two');
          const a = g.arrow(O, [-1, 1], { c: 'gold', w: 9 });
          const b = g.arrow(O, [1, -1], { c: 'blue', w: 9 });
          a.draw(0.7);
          const la = g.label(`$-1+${I}$`, [-1.04, 0.96], { dir: 'dl', size: 46, c: 'gold', gap: 6 });
          la.show(0.4, { delay: 0.4 });
          b.draw(0.7, { delay: 1.6 });
          const lb = g.label(`$1-${I}$`, [1.04, -0.96], { dir: 'ur', size: 46, c: 'blue', gap: 6 });
          lb.show(0.4, { delay: 2 });
          s.at('tan');
          const X = 1000;
          const ea = s.tex('\\gold{\\dfrac{1}{-1}}=-1', [X, 110], { size: 52 });
          const eb = s.tex('\\blue{\\dfrac{-1}{1}}=-1', [X, 265], { size: 52 });
          ea.show(0.4, { delay: 0.6 });
          eb.show(0.4, { delay: 1.2 });
          g.line([-1.5, 1.5], [1.5, -1.5], { c: 'red', w: 4, dash: true }).draw(0.9, { delay: 2 });
          s.at('opp');
          a.pulse(0.8, { by: 1.6, delay: 0.5 });
          b.pulse(0.8, { by: 1.6, delay: 1.7 });
          s.at('arg', -0.1);
          fan(135, 0.42, { c: 'gold' });
          s.label('$135^\\circ$', [X, 410], { size: 60, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.at('arg', 1.6);
          fan(315, 0.62, { c: 'blue' });
          s.label('$315^\\circ$', [X, 500], { size: 60, c: 'blue' }).show(0.4, { delay: 0.5 });
          s.at('rule');
          const q2 = g.rect(-1.7, 0.02, 1.68, 1.5, { c: 'gold', w: 0, fill: 0.14 });
          const q4 = g.rect(0.02, -1.52, 1.68, 1.5, { c: 'blue', w: 0, fill: 0.14 });
          q2.show(0.4);
          q4.show(0.4, { delay: 0.6 });
          s.group(a, b).pulse(0.8, { by: 1.4, gap: 0.5, delay: 1.2 });
        },
      },
      {
        title: '整张平面一起转',
        say: '现在来乘。[z1]一个长 2，30 度；[z2]一个长 1.5，45 度。[tri]把原点、1 和{$z_1$|z 1}连成三角形。[mul]乘{$z_2$|z 2}，就是把整张平面转 45 度，放大 1.5 倍。1 跑到{$z_2$|z 2}，[land]{$z_1$|z 1}跑到哪？[len]长度，2 乘 1.5，是 3；[ang]角度，30 加 45，75 度。[rule]长度相乘，角度相加！',
        draw(s) {
          const ph = s.num(45, { min: 0, max: 150, step: 1, label: '$z_2$ 的辐角', fmt: (v) => `${Math.round(v)}°` });
          const p = s.num(0);
          const g = s.plane({ x: [-3.3, 3.3], y: [-0.55, 3.45], box: [15, 70, 850, 540], axes: false });
          const O = [0, 0];
          const pol = (r, d) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
          const k = () => 1 + 0.5 * p.v;
          const rot = () => ph.v * p.v;
          s.at(0.1);
          // 跟着转、跟着放大的那张平面
          const sheet = s.custom((ctx, { c }) => {
            const [ox, oy] = g.P(O);
            ctx.beginPath();
            ctx.rect(15, 20, 850, 615);
            ctx.clip();
            ctx.translate(ox, oy);
            ctx.rotate(-rad(rot()));
            ctx.scale(k(), k());
            ctx.strokeStyle = c('violet', 0.32);
            ctx.lineWidth = 2;
            const u = g.u;
            range(-10, 11).forEach((i) => {
              ctx.beginPath();
              ctx.moveTo(i * u, -10 * u);
              ctx.lineTo(i * u, 10 * u);
              ctx.moveTo(-10 * u, i * u);
              ctx.lineTo(10 * u, i * u);
              ctx.stroke();
            });
          });
          sheet.show(0.5);
          s.group(g.arrow([-3.25, 0], [3.28, 0], { c: 'dim', w: 3 }), g.arrow([0, -0.5], [0, 3.42], { c: 'dim', w: 3 })).draw(0.6);
          const X = 1075;
          s.at('z1');
          const a = g.arrow(O, pol(2, 30), { c: 'gold', w: 8 });
          a.draw(0.7);
          g.label('$z_1$', pol(2, 30), { dir: 'dr', size: 46, c: 'gold', gap: 4 }).show(0.4, { delay: 0.4 });
          s.label('$z_1$：长 2，$30^\\circ$', [X, 95], { size: 42, c: 'gold' }).show(0.4, { delay: 0.4 });
          s.at('z2');
          const b = g.arrow(O, () => pol(1.5, ph.v), { c: 'blue', w: 8 });
          b.draw(0.7);
          g.label('$z_2$', () => pol(1.77, ph.v - 3), { size: 46, c: 'blue' }).show(0.4, { delay: 0.4 });
          s.label(() => `$z_2$：长 1.5，$${Math.round(ph.v)}^\\circ$`, [X, 165], { size: 42, c: 'blue' }).show(0.4, { delay: 0.4 });
          s.at('tri');
          g.dot([1, 0], { c: 'ink', r: 10 }).pop();
          g.label('$1$', [1, 0], { dir: 'down', size: 44 }).show();
          const T = (z) => () => { const c = Math.cos(rad(rot())) * k(); const d = Math.sin(rad(rot())) * k(); return [z[0] * c - z[1] * d, z[0] * d + z[1] * c]; };
          g.poly([O, [1, 0], pol(2, 30)], { c: 'dim', w: 4, dash: true }).draw(0.7, { delay: 0.3 });
          const tri = g.poly([() => O, T([1, 0]), T(pol(2, 30))], { c: 'pink', w: 6, fill: 0.28 });
          tri.show(0.5, { delay: 0.8 });
          s.at('mul', 0.6);
          p.to(1, 2.6);
          s.at('land', -0.2);
          const z = g.dot(T(pol(2, 30)), { c: 'pink', r: 15 });
          z.pop();
          g.label('$z_1z_2$', () => { const q = T(pol(2, 30))(); return [Math.max(-2.85, q[0]), q[1]]; }, { dir: 'up', size: 48, c: 'pink', gap: 10 }).show(0.4, { delay: 0.3 });
          const c = g.arrow(O, T(pol(2, 30)), { c: 'pink', w: 9 });
          c.draw(0.7, { delay: 0.3 });
          s.at('len');
          s.tex('\\gold{2}\\times\\blue{1.5}=\\pink{3}', [X, 300], { size: 56 }).write(1);
          c.pulse(0.8, { by: 1.5, delay: 0.8 });
          s.at('ang');
          const wedge = (from, to, col) => g.poly(() => [O, ...range(25).map((i) => pol(0.72, lerp(from(), to(), i / 24)))], { c: col, w: 0, fill: 0.6 });
          s.group(wedge(() => 0, () => ph.v, 'blue'), wedge(() => ph.v, () => ph.v + 30, 'gold')).show(0.4, { gap: 0.5 });
          s.tex(() => `\\gold{30^\\circ}+\\blue{${Math.round(ph.v)}^\\circ}=\\pink{${Math.round(ph.v) + 30}^\\circ}`, [X, 400], { size: 42 }).show(0.4, { delay: 0.5 });
          s.at('rule');
          s.label('长度**相乘**，角度**相加**', [X, 520], { size: 42 }).pop();
          ph.to(100, 1.1, { delay: 0.3 });
          ph.to(45, 0.9, { delay: 1.5 });
        },
      },
      {
        title: '绕圈站成多边形',
        say: '要是长度正好是 1 呢？怎么乘都不变长，只剩转圈。[step]比如 60 度，平方转两份，立方转三份，[six]六次方，正好回到 1。[root]反过来，{$z^6=1$|z 的 6 次方等于 1}的根，就是这六个点，站成正六边形。[more]72 度，正五边形；[sq]90 度，正方形。[n]几次方等于 1，就有几个根，均匀站一圈。',
        draw(s) {
          const th = s.num(60, { min: 15, max: 180, step: 1, label: '每次转 $\\theta$', fmt: (v) => `${Math.round(v)}°` });
          const n = s.num(0);
          const O = [380, 325];
          const R = 235;
          const at = (d, r = R) => [O[0] + r * Math.cos(rad(d)), O[1] - r * Math.sin(rad(d))];
          s.at(0.1);
          s.group(s.line([70, O[1]], [690, O[1]], { c: 'dim', w: 3 }), s.line([O[0], 14], [O[0], 636], { c: 'dim', w: 3 })).draw(0.6);
          s.circle(O, R, { c: 'violet', w: 4, a: 0.7 }).draw(1, { delay: 0.3 });
          const web = s.path(() => {
            const m = Math.floor(n.v + 1e-6);
            const pts = range(m + 1).map((j) => at(j * th.v));
            const f = n.v - m;
            if (f > 1e-6) pts.push([0, 1].map((i) => lerp(at(m * th.v)[i], at((m + 1) * th.v)[i], f)));
            return pts.length > 1 ? pts : [at(0), at(0)];
          }, { c: 'pink', w: 6 });
          web.show(0.1);
          const dots = s.custom((ctx, { c }) => {
            range(Math.floor(n.v + 0.02) + 1).forEach((j) => {
              ctx.fillStyle = c('gold');
              ctx.beginPath();
              ctx.arc(...at(j * th.v), 12, 0, TAU);
              ctx.fill();
            });
          });
          dots.show(0.4, { delay: 1 });
          s.label('$1$', [O[0] + R + 34, O[1] - 32], { size: 48 }).show(0.4, { delay: 1 });
          const hand = s.arrow(O, () => at(n.v * th.v), { c: 'gold', w: 8 });
          hand.draw(0.6, { delay: 1 });
          const X = 985;
          s.tex(() => `\\theta=${Math.round(th.v)}^\\circ`, [X, 110], { size: 66, c: 'blue' }).show(0.4, { delay: 1.8 });
          s.at('step', -0.4);
          n.to(1, 0.8);
          const labs = range(1, 6).map((j) => s.label(j === 1 ? '$z$' : `$z^${j}$`, (j === 3 ? [O[0] - R - 38, O[1] - 32] : at(60 * j, R + 44)), { size: 46, c: 'gold' }));
          labs[0].show(0.3, { delay: 0.6 });
          const span = s.span('step', 'six');
          s.at('step', 1);
          const gap = Math.max(0.6, (span - 1) / 4);
          range(4).forEach((i) => {
            n.to(i + 2, 0.5, { delay: i * gap });
            labs[i + 1].show(0.3, { delay: i * gap + 0.4 });
          });
          s.at('six');
          n.to(6, 0.7);
          const e = s.tex('z^6=1', [X, 250], { size: 90, c: 'pink' });
          e.pop(0.5, { delay: 0.5 });
          s.at('root');
          n.to(24, 3.2, { delay: 0.4, ease: 'lin' });
          const back = () => range(1, 25).find((j) => (j * Math.round(th.v)) % 360 === 0);
          const NAME = { 2: '1 和 −1', 3: '正三角形', 4: '正方形', 5: '正五边形', 6: '正六边形', 8: '正八边形' };
          s.label(() => (back() ? `${back()} 个根，${NAME[back()] ?? `正 ${back()} 边形`}` : '走了 24 步，还没回到 1'), [X, 370], { size: 46, c: 'green' }).show(0.4, { delay: 2 });
          s.at('more', -0.3);
          s.group(labs, hand).hide(0.3);
          e.hide(0.3);
          s.at('more');
          s.arrow(O, () => at(th.v), { c: 'gold', w: 8 }).show(0.4);
          s.tex(() => (back() ? `z^{${back()}}=1` : 'z^{24}\\ne1'), [X, 250], { size: 90, c: 'pink' }).show(0.4, { delay: 0.2 });
          th.to(72, 0.9);
          s.at('sq', -0.1);
          th.to(90, 0.9);
          s.at('n');
          th.to(120, 0.9, { delay: 0.4 });
          th.to(45, 1.2, { delay: 2.6 });
        },
      },
      {
        title: '口算十次方',
        say: '回到那条螺线。[v]{$1+\\mathrm i$|1 加 i}长根号 2，朝着 45 度，每乘一次，就多转 45 度，再拉长一点。[pow]10 次方呢？[len]长度乘方，根号 2 的 10 次方，是 32，别忘了这步。[ang]角度乘 10，450 度，也就是 90 度。[ans]笔直朝上，{$32\\mathrm i$|32 i}！[fin]乘法为什么会转？它本来就是转一转，伸一伸。',
        draw(s) {
          const k = s.num(1, { min: 0, max: 10, step: 1, label: '乘了几次', fmt: (v) => `${Math.round(v)}` });
          const O = [370, 322];
          const m = () => Math.round(k.v);
          const len = () => (m() % 2 ? `${m() > 1 ? 2 ** ((m() - 1) / 2) : ''}\\sqrt2` : `${2 ** (m() / 2)}`);
          s.at(0.1);
          const p = spiral(s, O, k);
          s.group(p.back, p.ax).show(0.4);
          p.curve.show(0.2, { delay: 0.2 });
          p.dots.show(0.3, { delay: 0.2 });
          p.arrow.draw(0.6, { delay: 0.2 });
          const X = 985;
          s.tex(() => `(1+${I})^{${m()}}`, [X, 110], { size: 80, c: 'gold' }).show(0.4, { delay: 0.8 });
          s.at('v');
          const el = s.tex(() => `(\\sqrt2)^{${m()}}=\\pink{${len()}}`, [X, 260], { size: 62 });
          el.show();
          const ea = s.tex(() => (m() < 9 ? `${m()}\\times45^\\circ=\\blue{${45 * m()}^\\circ}` : `${45 * m()}^\\circ-360^\\circ=\\blue{${45 * m() - 360}^\\circ}`), [X, 370], { size: 56 });
          ea.show(0.4, { delay: 1.4 });
          k.to(2, 0.8, { delay: 3 });
          k.to(3, 0.8, { delay: 4.4 });
          s.at('pow', -0.2);
          range(3, 10).forEach((j, i) => k.to(j + 1, 0.34, { delay: i * 0.38 }));
          s.at('len', 1.4);
          el.pulse(0.9, { by: 1.2 });
          p.arrow.pulse(0.8, { by: 1.6, delay: 0.8 });
          s.at('ang', 0.4);
          ea.pulse(0.9, { by: 1.2 });
          p.curve.pulse(0.9, { by: 1.8, delay: 1.2 });
          s.at('ans', -0.1);
          const r = s.tex(() => `=${POW[m()]}`, [X, 520], { size: 92, c: 'gold' });
          r.pop();
          r.pulse(0.8, { by: 1.15, delay: 0.8 });
          s.at('fin');
          k.to(0, 1.8, { delay: 0.2 });
          k.to(10, 2.6, { delay: 2.1 });
        },
      },
    ],
  };
};
