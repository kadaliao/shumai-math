// 一元一次不等式组
// 核心画面：两束光照在同一条数轴上，重叠的地方才是解；挪动其中一盏灯，重叠的部分变窄、变成一点、消失
export default ({ range, lerp }) => {
  const AX = [150, 470, 980];
  /** 数轴上的一段灯光：从 a 照向一边。dir 从 1（往右）变到 -1（往左） */
  const stage = (s, x, step, o = {}) => {
    const n = s.numline({ x, at: AX, step, size: 32, ...o });
    const X = (v) => AX[0] + ((v - x[0]) / (x[1] - x[0])) * AX[2];
    const [L, R] = [AX[0] - 26, AX[0] + AX[2] + 30];
    const Y = AX[1];
    const lamp = (a, c, top, dir = s.num(1)) => {
      const far = () => (dir.v >= 0 ? lerp(X(a()), R, dir.v) : lerp(X(a()), L, -dir.v));
      const on = s.num(0);
      const beam = s.poly(() => {
        const f = lerp(X(a()), far(), on.v);
        return [[X(a()), top], [X(a()), Y], [f, Y], [f, top + 70 * Math.min(1, Math.abs(f - X(a())) / 200)]];
      }, { c, fill: 0.2, w: 0 });
      const post = s.line(() => [X(a()), top], () => [X(a()), Y], { c, w: 4 });
      const bulb = s.dot(() => [X(a()), top], { c, r: 15 });
      const solid = s.dot(() => [X(a()), Y], { c, r: 13 });
      const hollow = s.dot(() => [X(a()), Y], { c, r: 13, hollow: true });
      return { a, c, dir, on, beam, post, bulb, solid, hollow, range: () => [Math.min(X(a()), far()), Math.max(X(a()), far())] };
    };
    /** 两束光都照到的地方；point 为真时单独一点也算 */
    const common = (p, q, point = () => true) => s.custom((ctx, { c }) => {
      const [u, v] = [p.range(), q.range()];
      const lo = Math.max(u[0], v[0]);
      const hi = Math.min(u[1], v[1]);
      if (hi > lo + 1) {
        const g = ctx.createLinearGradient(0, Y - 190, 0, Y);
        g.addColorStop(0, c('gold', 0));
        g.addColorStop(1, c('gold', 0.42));
        ctx.fillStyle = g;
        ctx.fillRect(lo, Y - 190, hi - lo, 190);
        ctx.fillStyle = c('gold', 1);
        ctx.fillRect(lo, Y - 6, hi - lo, 12);
      } else if (hi > lo - 1.5 && point()) {
        ctx.fillStyle = c('gold', 0.35);
        ctx.beginPath();
        ctx.arc(X(p.a()), Y, 46, 0, 7);
        ctx.fill();
      }
    });
    return { n, X, lamp, common };
  };
  /** 对勾和叉 */
  const tick = (s, x, y, k = 1) => s.path([[x - 24 * k, y], [x - 6 * k, y + 20 * k], [x + 28 * k, y - 24 * k]], { c: 'green', w: 9 });
  const cross = (s, x, y) => s.group(s.line([x - 19, y - 19], [x + 19, y + 19], { c: 'red', w: 9 }), s.line([x + 19, y - 19], [x - 19, y + 19], { c: 'red', w: 9 }));
  const FL = 572; // 地面
  const people = [[230, 1], [435, 1.2], [640, 1.5], [845, 1.8], [1050, 2]];
  const hy = (m) => FL - m * 200;
  const crowd = (s) => people.map(([x, m]) => ({ x, m, man: s.person([x, FL], { h: m * 200, c: 'dim' }), tag: s.label(`${m === 1 || m === 2 ? `${m}.0` : m}`, [x, FL + 32], { size: 36, c: 'dim' }), g: s.circle([x - 34, 96], 21, { c: 'green', fill: 0.05, w: 4, glow: 0 }), b: s.circle([x + 34, 96], 21, { c: 'blue', fill: 0.05, w: 4, glow: 0 }) }));

  return {
    scenes: [
      {
        title: '两道关',
        say: '坐过山车，门口有两条规定。[a]第一条，身高不低于 1.2 米；[b]第二条，不超过 1.9 米。[test]过了第一条，亮绿灯，过了第二条，亮蓝灯，[both]两盏灯都亮，才能上车。[who]这个小朋友，不高不矮，正好 1.2 米。他的绿灯，亮不亮？',
        draw(s) {
          s.at(0);
          s.line([110, FL], [1170, FL], { c: 'dim', w: 5 }).draw(0.5);
          const P = crowd(s);
          s.group(P.map((p) => p.man)).show(0.4, { gap: 0.15 });
          s.group(P.map((p) => p.tag)).show(0.4, { gap: 0.15, delay: 0.3 });
          s.at('a');
          s.line([110, hy(1.2)], [1140, hy(1.2)], { c: 'green', w: 5, dash: true }).draw(0.8);
          s.label('1.2', [1150, hy(1.2)], { size: 42, c: 'green', dir: 'right', gap: 6 }).show();
          s.at('b');
          s.line([110, hy(1.9)], [1140, hy(1.9)], { c: 'blue', w: 5, dash: true }).draw(0.8);
          s.label('1.9', [1150, hy(1.9)], { size: 42, c: 'blue', dir: 'right', gap: 6 }).show();
          s.at('test', -0.2);
          s.group(P.map((p) => [p.g, p.b])).show(0.3);
          s.group([2, 3, 4].map((i) => P[i].g)).fill(0.95, 0.3, { gap: 0.3, delay: 0.5 });
          s.group([0, 1, 2, 3].map((i) => P[i].b)).fill(0.95, 0.3, { gap: 0.25, delay: 2.4 });
          s.at('both');
          [2, 3].forEach((i, k) => {
            P[i].man.color('gold', 0.4, { delay: k * 0.4 });
            P[i].man.pulse(0.6, { by: 1.2, delay: k * 0.4 });
          });
          [0, 4].forEach((i) => P[i].man.dim(0.35, 0.4, { delay: 1 }));
          s.at('who');
          P[1].man.color('ink');
          P[1].man.pulse(0.9, { by: 1.3 });
          const q = s.label('?', [P[1].x - 34, 96], { size: 40, c: 'ink', weight: 700 });
          q.pop(0.4, { delay: 1.8 });
          P[1].g.pulse(0.8, { by: 2, delay: 2.4 });
          q.pulse(0.8, { by: 1.4, delay: 3.2 });
        },
        ask: { q: '规定是“不低于 1.2 米”，正好 1.2 米的人能过第一关吗？', options: ['能，“不低于”包括正好 1.2', '不能，得比 1.2 高'], answer: 0, why: '不低于，就是大于或者等于，写成 $x\\geqslant1.2$，端点也算数。' },
      },
      {
        title: '两束光',
        say: '把两条规定，画到同一条数轴上。[l1]第一条，像一盏绿灯，从 1.2 往右照；[l2]第二条，像一盏蓝灯，从 1.9 往左照。[both]两束光都照到的这一段，才能上车。[name]这就是不等式组的解集：几个解集的公共部分。[dot]端点有等号，画实心；没有等号，就画空心。',
        draw(s) {
          const T = stage(s, [0.8, 2.4], 0.2, { fmt: (v) => v.toFixed(1) });
          s.at(0);
          T.n.draw(0.7);
          const A = T.lamp(() => 1.2, 'green', 110);
          const B = T.lamp(() => 1.9, 'blue', 170, s.num(-1));
          const f1 = s.tex('x\\geqslant1.2', [470, 66], { size: 58, c: 'green' });
          const f2 = s.tex('x\\leqslant1.9', [950, 118], { size: 58, c: 'blue' });
          const light = (l, f, name) => {
            s.at(name);
            s.group(l.post, l.bulb).show(0.3);
            f.show(0.4);
            l.beam.show(0.1);
            l.on.to(1, 1.2, { delay: 0.5 });
            l.solid.pop(0.4, { delay: 0.5 });
          };
          light(A, f1, 'l1');
          light(B, f2, 'l2');
          s.at('both');
          const M = T.common(A, B);
          M.show(0.5);
          s.group(A.solid, B.solid).pulse(0.8, { by: 1.5, delay: 0.5 });
          s.at('name');
          const ans = s.tex('1.2\\leqslant x\\leqslant1.9', [640, 575], { size: 72, c: 'gold' });
          ans.pop();
          s.at('dot');
          s.group(A.solid, B.solid).pulse(0.8, { by: 1.7 });
          const keys = [s.dot([1010, 330], { r: 13, c: 'ink' }), s.label('$\\geqslant\\ \\leqslant$', [1036, 330], { size: 40, dir: 'right' }), s.dot([1010, 390], { r: 13, c: 'ink', hollow: true }), s.label('$>\\ \\ <$', [1036, 390], { size: 40, dir: 'right' })];
          const kp = s.panel(972, 286, 206, 148);
          kp.show(0.3);
          s.group(keys.slice(0, 2)).show(0.4, { delay: 0.2 });
          s.group(keys.slice(2)).show(0.4, { delay: 1.8 });
          keys[2].pulse(0.7, { by: 1.6, delay: 2.4 });
        },
      },
      {
        title: '四种照法',
        say: '两盏灯，一盏在 1，一盏在 3。[r]要是都朝右照呢？都照到的地方，从 3 开始，取大的。[l]都朝左照，就到 1 为止，取小的。[mid]面对面照，中间这一段最亮。[none]背对背照呢？中间一片黑，两束光碰不着，没有解。[tip]不用死背口诀，画一画，重叠在哪里，一眼就看见。',
        draw(s) {
          const T = stage(s, [-2, 6], 1);
          s.at(0);
          T.n.draw(0.6);
          const da = s.num(1);
          const db = s.num(1);
          const A = T.lamp(() => 1, 'green', 110, da);
          const B = T.lamp(() => 3, 'blue', 170, db);
          s.group(A.post, A.bulb, B.post, B.bulb).show(0.4);
          s.at('r', -0.3);
          s.group(A.beam, B.beam, A.hollow, B.hollow).show(0.2);
          s.group([A, B].map((l) => l.on)).list.forEach((o, i) => o.to(1, 1, { delay: i * 0.3 }));
          const M = T.common(A, B);
          M.show(0.4, { delay: 0.9 });
          const res = (name, off, t, c = 'gold') => {
            s.at(name, off);
            const l = s.label(t, [640, 575], { size: 58, c });
            l.show(0.3);
            return l;
          };
          const r1 = res('r', 1.4, '$x>1$ 且 $x>3$：　$x>3$');
          s.at('l', -0.3);
          r1.hide(0.3);
          da.to(-1, 1.1);
          db.to(-1, 1.1);
          const r2 = res('l', 0.9, '$x<1$ 且 $x<3$：　$x<1$');
          s.at('mid', -0.3);
          r2.hide(0.3);
          da.to(1, 1);
          const r3 = res('mid', 0.8, '$x>1$ 且 $x<3$：　$1<x<3$');
          s.at('none', -0.3);
          r3.hide(0.3);
          da.to(-1, 1);
          db.to(1, 1);
          const r4 = res('none', 0.8, '$x<1$ 且 $x>3$：　无解', 'red');
          const dark = s.rect(T.X(1), 240, T.X(3) - T.X(1), 230, { c: 'red', w: 3, dash: true });
          dark.show(0.4);
          dark.pulse(0.8, { by: 1.6, delay: 0.6 });
          s.at('tip');
          dark.hide(0.3);
          r4.hide(0.3);
          da.to(1, 0.9);
          db.to(1, 0.9);
          s.wait(1.5);
          da.to(-1, 0.9);
          db.to(-1, 0.9);
          s.wait(1.5);
          da.to(1, 0.9);
        },
      },
      {
        title: '挪一挪绿灯',
        say: '现在挪动绿灯。[go]它往右走，重叠的部分越来越窄，[pt]走到 2，只剩一个点！两边都有等号，2 自己还算数，[one]所以有解，x 等于 2。[hol]要是没有等号，两头都是空心，这最后一个点也没了，无解。[pass]再往右，两束光彻底分开。[tip]所以碰到端点，一定要单独拿出来试一试。',
        draw(s) {
          const T = stage(s, [-3, 5], 1);
          const a = s.num(-1, { min: -3, max: 4, step: 0.1, label: '绿灯的位置 $a$', fmt: (v) => String(+(+v).toFixed(1)).replace('-', '−') });
          const eq = s.num(1); // 1 有等号，0 没有等号
          const A = T.lamp(() => a.v, 'green', 110);
          const B = T.lamp(() => 2, 'blue', 170, s.num(-1));
          s.at(0);
          T.n.show(0.4);
          A.on.to(1, 0);
          B.on.to(1, 0);
          const M = T.common(A, B, () => eq.v > 0.5);
          s.group(A.post, A.bulb, A.beam, B.post, B.bulb, B.beam, M).show(0.5);
          const has = () => eq.v > 0.5;
          const same = () => Math.abs(a.v - 2) < 0.03;
          const dots = [[A, 'green'], [B, 'blue']].map(([l, c]) => s.custom((ctx, { c: col }) => {
            const x = T.X(l.a());
            const gold = same() && has();
            ctx.beginPath();
            ctx.arc(x, AX[1], 14, 0, 7);
            ctx.fillStyle = has() ? col(gold ? 'gold' : c, 1) : col('bg', 1);
            ctx.fill();
            ctx.lineWidth = 4.5;
            ctx.strokeStyle = col(gold ? 'gold' : c, 1);
            ctx.stroke();
          }));
          s.group(dots).show(0.4);
          const n = () => String(+a.v.toFixed(1));
          const [ge, le] = [() => (has() ? '\\geqslant' : '>'), () => (has() ? '\\leqslant' : '<')];
          s.tex(() => `\\begin{cases}\\green{x${ge()}${n()}}\\\\ \\blue{x${le()}2}\\end{cases}`, [250, 580], { size: 40 }).show(0.4);
          const out = s.label(() => {
            if (same()) return has() ? '只剩一个点：$x=2$' : '一个点也没有：无解';
            if (a.v > 2) return '没有重叠：无解';
            return has() ? `解集：$${n()}\\leqslant x\\leqslant2$` : `解集：$${n()}<x<2$`;
          }, [780, 570], { size: 58, c: 'gold' });
          out.show(0.4);
          s.at('go', 0.2);
          a.to(1.3, 1.6);
          s.at('pt', -0.2);
          a.to(2, 0.7);
          s.at('one');
          out.pulse(0.9, { by: 1.15 });
          s.at('hol', 0.5);
          eq.to(0, 0.1);
          s.group(A.bulb, B.bulb).pulse(0.8, { by: 1.5 });
          out.pulse(0.8, { by: 1.12, delay: 1.6 });
          s.at('pass', -0.2);
          a.to(3.4, 1.4);
          s.at('tip');
          eq.to(1, 0);
          a.to(2, 1);
          s.at('tip', 1.8);
          out.pulse(0.8, { by: 1.15 });
        },
      },
      {
        title: '恰好 5 个整数',
        say: '再出个难题。蓝灯照着小于 2 的数，绿灯从 a 往右照。[int]想让照亮的整数，恰好 5 个，绿灯该放在哪儿？[m3]放在负 3，亮着的是负 3、负 2、负 1、0 和 1，正好 5 个。[left]往左挪一点，没碰到新的整数，还是 5 个；[m4]一碰到负 4，它也亮了，变成 6 个。[ans]所以 a 比负 4 大，最大到负 3。',
        draw(s) {
          const T = stage(s, [-6, 4], 1);
          const a = s.num(-1, { min: -5.5, max: 1.5, step: 0.1, label: '绿灯的位置 $a$', fmt: (v) => String(+(+v).toFixed(1)).replace('-', '−') });
          const A = T.lamp(() => a.v, 'green', 110);
          const B = T.lamp(() => 2, 'blue', 170, s.num(-1));
          s.at(0);
          T.n.show(0.4);
          A.on.to(1, 0);
          B.on.to(1, 0);
          s.group(A.post, A.bulb, A.beam, B.post, B.bulb, B.beam, T.common(A, B)).show(0.5);
          s.group(A.solid, B.hollow).show(0.4);
          const at = () => Math.round(a.v * 10) / 10;
          const lit = (k) => k >= at() && k < 2;
          const ints = range(-6, 5);
          const bulbs = s.custom((ctx, { c }) => {
            for (const k of ints) {
              const x = T.X(k);
              const on = lit(k);
              ctx.beginPath();
              ctx.arc(x, 380, 21, 0, 7);
              ctx.fillStyle = on ? c('gold', 0.95) : c('bg', 0.85);
              ctx.fill();
              ctx.lineWidth = 3.5;
              ctx.strokeStyle = c(on ? 'gold' : 'faint', 1);
              ctx.stroke();
            }
          });
          s.at('int', -0.4);
          bulbs.show(0.5);
          const cnt = () => ints.filter(lit).length;
          const out = s.label(() => `$\\green{a}=${at() + 0}$，照亮 **${cnt()}** 个整数${cnt() === 5 ? '，正好！' : ''}`, [640, 570], { size: 54, c: 'gold' });
          out.show(0.4, { delay: 0.3 });
          s.at('int', 1.2);
          a.to(0.5, 1);
          s.wait(1.3);
          a.to(-2, 1.2);
          s.at('m3', -0.2);
          a.to(-3, 0.7);
          // 念到哪个整数，就圈一下哪盏灯
          const rings = range(-3, 2).map((k) => s.circle([T.X(k), 380], 32, { c: 'gold', w: 5 }));
          rings.forEach((g, i) => s.at('m3', 2.6 + i * 0.85).group(g).pop(0.3));
          s.at('left', -0.6).group(rings).hide(0.4);
          s.at('left');
          a.to(-3.7, 1.8);
          s.at('m4', 0.1);
          a.to(-4, 0.5);
          out.pulse(0.8, { by: 1.12, delay: 0.7 });
          s.at('ans');
          a.to(-3.5, 0.6);
          out.to([375, 570], 0.5);
          const res = s.tex('-4<\\green{a}\\leqslant-3', [985, 570], { size: 62, c: 'gold' });
          out.scale(0.8, 0.5);
          res.pop(0.5, { delay: 0.5 });
          const span = s.line([T.X(-4), 326], [T.X(-3), 326], { c: 'gold', w: 9 });
          span.draw(0.6, { delay: 0.8 });
          s.dot([T.X(-4), 326], { r: 12, c: 'gold', hollow: true }).pop(0.4, { delay: 0.8 });
          s.dot([T.X(-3), 326], { r: 12, c: 'gold' }).pop(0.4, { delay: 1.2 });
        },
      },
      {
        title: '两盏灯都亮',
        say: '所以解不等式组，就三步：[s1]各自解开，[s2]照到同一条数轴上，[s3]找重叠的地方。[back]回到过山车门口：[lamp]不能只亮一盏灯，[two]两盏都亮，才放行。',
        draw(s) {
          s.at(0);
          s.line([110, FL], [1170, FL], { c: 'dim', w: 5 }).draw(0.5);
          const P = crowd(s);
          s.group(P.map((p) => [p.man, p.tag])).show(0.4);
          s.group(P.map((p) => [p.g, p.b])).show(0.4);
          s.at('s1');
          s.line([110, hy(1.2)], [1140, hy(1.2)], { c: 'green', w: 5, dash: true }).draw(0.6);
          s.line([110, hy(1.9)], [1140, hy(1.9)], { c: 'blue', w: 5, dash: true }).draw(0.6, { delay: 0.5 });
          s.at('s2');
          s.group([1, 2, 3, 4].map((i) => P[i].g)).fill(0.95, 0.3, { gap: 0.12 });
          s.group([0, 1, 2, 3].map((i) => P[i].b)).fill(0.95, 0.3, { gap: 0.12, delay: 0.7 });
          s.at('s3');
          const band = s.rect(110, hy(1.9), 1030, hy(1.2) - hy(1.9), { c: 'gold', fill: 0.16, w: 0 });
          band.show(0.5);
          band.pulse(0.5);
          s.at('back');
          s.group(P.map((p) => p.man)).pulse(0.6, { by: 1.15, gap: 0.12 });
          s.at('lamp');
          [0, 4].forEach((i, k) => {
            P[i].man.color('red', 0.3, { delay: k * 0.5 });
            cross(s, P[i].x, 42).show(0.3, { delay: k * 0.5 });
          });
          s.at('two');
          [1, 2, 3].forEach((i, k) => {
            P[i].man.color('gold', 0.3, { delay: k * 0.35 });
            P[i].man.pulse(0.7, { by: 1.25, delay: k * 0.35 });
            tick(s, P[i].x, 42, 0.9).draw(0.4, { delay: k * 0.35 });
          });
        },
      },
    ],
  };
};
