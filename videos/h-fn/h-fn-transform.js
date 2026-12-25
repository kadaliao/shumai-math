// 函数图象的变换
// 核心画面：把图象当成一段跳跃录像的记录，f(x-2) 是晚 2 秒开演，f(2x) 是两倍速，录像带先接黑屏还是先加速，开演时间不一样
export default ({ range, lerp, clamp }) => {
  const AC = 'blue'; // 原来的录像
  const BC = 'gold'; // 改过的录像
  /** 录像里的人离地多高：先高后低跳两下，前 2 秒一下，后 2 秒一下 */
  const f = (t) => (t <= 0 || t >= 4 ? 0 : t < 2 ? 2 * (1 - (t - 1) ** 2) : 1 - (t - 3) ** 2);
  const n2 = (v) => String(+v.toFixed(1)).replace('-', '−');
  const FLOOR = 520;
  const PX = 104; // 一格高度的像素
  /** 时间轴，和左边跳的人同一个高度比例 */
  const board = (s, o = {}) => {
    const [x0, x1] = o.x ?? [0, 8.4];
    const box = o.box ?? [420, FLOOR - 4.3 * PX, 810, 4.3 * PX];
    const g = s.plane({ x: [x0, x1], y: [0, 4.3], box, ticks: false, grid: false });
    const nums = range(Math.max(0, Math.ceil(x0)), Math.floor(x1) + 1, o.step ?? 1).map((v) => g.label(`$${v}$`, [v, 0], { dir: 'down', size: 36, c: 'dim', gap: 10 }));
    g.nums = s.group(nums);
    return g;
  };
  const jumper = (s, x, h, col) => s.person(() => [x, FLOOR - h() * PX], { h: 118, c: col });
  const floor = (s, a, b) => s.line([a, FLOOR + 3], [b, FLOOR + 3], { c: 'dim', w: 5 });
  /** 把录像的第 q 秒画到 map(q)，只画到 until */
  const trace = (s, g, map, amp, col, until, w = 7) => s.custom((ctx, { c, p }) => {
    ctx.strokeStyle = c(col);
    ctx.lineWidth = w;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    let on = false;
    for (let i = 0; i <= 160 * p; i++) {
      const q = (4 * i) / 160;
      const x = map(q);
      if (until && x > until()) break;
      const P = g.P([x, amp() * f(q)]);
      if (on) ctx.lineTo(...P);
      else ctx.moveTo(...P);
      on = true;
    }
    ctx.stroke();
  });
  const one = () => 1;

  return {
    scenes: [
      {
        title: '减 2，往哪边',
        say: '把 x 换成 x 减 2，图象往哪边走？看段录像。[jump]有人原地跳了两下，先高后低，每一秒离地多高，画成了这条线。[copy]旁边又来一个人，晚 2 秒才开始，动作一模一样。[q]后来这个人画出的线，该在左边，还是右边？',
        draw(s) {
          s.at(0.1);
          const e = s.tex('f(x)\\ \\to\\ f(x\\pink{-2})', [640, 170], { size: 88 });
          e.show(0.4);
          e.pulse(0.8, { by: 1.12, delay: 1.2 });
          s.at('jump', -0.4);
          e.hide(0.3);
          const g = board(s);
          g.show(0.4, { delay: 0.2 });
          g.nums.show(0.4, { delay: 0.2 });
          floor(s, 40, 380).show(0.3, { delay: 0.2 });
          const t = s.num(0);
          const A = jumper(s, 130, () => f(t.v), AC);
          A.pop(0.4, { delay: 0.2 });
          const ln = trace(s, g, (q) => q, one, AC, () => t.v);
          ln.show(0.1, { delay: 0.5 });
          const pen = g.dot(() => [t.v, f(t.v)], { c: AC, r: 13 });
          const lk = s.line(() => [160, FLOOR - f(t.v) * PX - 4], () => g.P([t.v, f(t.v)]), { c: AC, w: 3, dash: true, a: 0.5 });
          s.group(pen, lk).show(0.2, { delay: 0.5 });
          t.to(4, 4, { delay: 0.7, ease: 'lin' });
          s.group(pen, lk).hide(0.3, { delay: 4.8 });
          g.label('秒', [8.4, 0], { dir: 'up', size: 34, c: 'dim' }).show(0.3, { delay: 1 });
          s.at('copy', 0);
          const B = jumper(s, 280, () => 0, BC);
          B.pop(0.4);
          s.label('晚 $2$ 秒', [280, 300], { size: 42, c: BC }).show(0.4, { delay: 1 });
          B.pulse(0.7, { by: 1.2, delay: 2 });
          s.at('q', 0);
          const L = s.arrow([770, 210], [560, 210], { c: BC, w: 7 });
          const R = s.arrow([900, 210], [1110, 210], { c: BC, w: 7 });
          s.label('**？**', [835, 210], { size: 70, c: BC }).pop(0.4);
          L.draw(0.5, { delay: 0.9 });
          R.draw(0.5, { delay: 1.7 });
          s.group(L, R).pulse(0.7, { gap: 0.5, delay: 2.4 });
        },
        ask: { q: '后来的人晚 $2$ 秒开始，画出的线在原来那条的哪一边？', options: ['左边，因为是减 $2$', '右边'], answer: 1, why: '每个动作都晚 $2$ 秒才出现，时间轴上晚就是靠右。' },
      },
      {
        title: '晚两秒的人',
        say: '两个人一起上场。[go]第一个跳起来的时候，第二个还站着；[late]过了 2 秒，第二个才起跳。[same]同样的高度，都晚 2 秒出现，整条线就靠右 2 格。[ask3]第二个人第 3 秒多高？去查第一个人的第 1 秒，3 减 2。[eq]所以写成{$y=f(x-2)$|f x 减 2}：减 2，是倒回去查。',
        draw(s) {
          const g = board(s);
          const h = s.num(2, { min: -1, max: 4, step: 0.5, label: '晚几秒', fmt: (v) => n2(v) });
          const t = s.num(0);
          s.at(0);
          g.show(0.3);
          g.nums.show(0.3);
          floor(s, 40, 380).show(0.3);
          jumper(s, 130, () => f(t.v), AC).show(0.3);
          jumper(s, 280, () => f(t.v - h.v), BC).show(0.3);
          const now = g.line(() => [t.v, 0], () => [t.v, 4], { c: 'dim', w: 3, dash: true });
          const la = trace(s, g, (q) => q, one, AC, () => t.v);
          const lb = trace(s, g, (q) => q + h.v, one, BC, () => t.v);
          s.group(now, la, lb).show(0.2);
          s.at('go', -0.2);
          t.to(2.02, Math.max(2, s.span('go', 'late')), { ease: 'lin' });
          s.at('late', 0);
          t.to(6.6, Math.max(3.2, s.span('late', 'same') + 1.2), { ease: 'lin' });
          s.at('same', 1.2);
          now.hide(0.3);
          const hop = [[1, 2], [3, 1]].map(([q, y]) => g.arrow([q + 0.12, y], () => [q + h.v - 0.12, y], { c: 'pink', w: 6 }));
          s.group(hop).draw(0.6, { gap: 0.5 });
          const l2 = g.label(() => (Math.abs(h.v) > 0.4 ? `${h.v > 0 ? '晚' : '早'} $${n2(Math.abs(h.v))}$ 秒` : ''), () => [1 + h.v / 2, 2.05], { dir: 'up', size: 42, c: 'pink', bg: true });
          l2.show(0.3, { delay: 0.6 });
          s.at('ask3', 0);
          const X = s.num(3);
          const lb3 = g.line(() => [X.v, 0], () => [X.v, f(X.v - h.v)], { c: BC, w: 8 });
          const la1 = g.line(() => [X.v - h.v, 0], () => [X.v - h.v, f(X.v - h.v)], { c: AC, w: 8 });
          lb3.draw(0.5);

          const back = s.link(() => [g.P([X.v, 0])[0], FLOOR + 62], () => [g.P([X.v - h.v, 0])[0], FLOOR + 62], { bend: 30, c: 'pink', w: 6, gap: 8 });
          const m2 = s.label('$-2$', [g.P([3, 0])[0] + 56, FLOOR + 80], { size: 42, c: 'pink' });
          m2.show(0.3, { delay: 1.6 });
          back.draw(0.7, { delay: 1.4 });
          la1.draw(0.5, { delay: 2 });
          s.group(la1, lb3).pulse(0.7, { gap: 0.2, delay: 2.7 });
          s.at('eq', 0);
          s.group(back, m2).hide(0.3);
          t.to(8.4, 0.3);
          s.tex(() => `y=f(x${h.v > 0.01 ? `\\pink{-${n2(h.v)}}` : h.v < -0.01 ? `\\pink{+${n2(-h.v)}}` : ''})`, [930, 110], { size: 84, c: BC }).show(0.4);
          s.group(la1, lb3).hide(0.3, { delay: 1 });
          h.to(3.5, 1.2, { delay: 1.4 });
          h.to(-1, 1.6, { delay: 3 });
          h.to(2, 1.2, { delay: 4.9 });
        },
      },
      {
        title: '两倍速',
        say: '换一招，两倍速播放。[fast]4 秒的录像，2 秒放完，图象横着压掉一半。[look]第 1 秒看到的，是原来第 2 秒，所以写成{$f(2x)$|f 2 x}。[slow]乘 0.5 是慢放，反而拉长一倍。[out]要是把 2 乘在外面，高度就老老实实翻倍。[rule]里面改的是时间，反着来；外面改的是高度，照着来。',
        draw(s) {
          const g = board(s);
          const k = s.num(1, { min: 0.5, max: 3, step: 0.1, label: '几倍速', fmt: (v) => n2(v) });
          const a = s.num(1);
          const t = s.num(0);
          s.at(0);
          g.show(0.3);
          g.nums.show(0.3);
          floor(s, 40, 380).show(0.3);
          jumper(s, 130, () => f(t.v), AC).show(0.3);
          jumper(s, 280, () => a.v * f(t.v * k.v), BC).show(0.3);
          trace(s, g, (q) => q, one, AC).show(0.3);
          const lb = trace(s, g, (q) => q / k.v, () => a.v, BC);
          lb.show(0.3);
          const eq = s.tex(() => {
            const K = +k.v.toFixed(1);
            const A = +a.v.toFixed(1);
            return `y=${A === 1 ? '' : `\\green{${A}}`}f(${K === 1 ? '' : `\\pink{${K}}`}x)`;
          }, [930, 80], { size: 84, c: BC });
          eq.show(0.4, { delay: 0.4 });
          s.at('fast', -0.4);
          k.to(2, 1.3);
          t.to(4.2, 4.2, { delay: 0.9, ease: 'lin' });
          const wd = (col, y, w) => s.link(() => g.P([0, y]), () => g.P([w(), y]), { c: col, w: 5, both: true });
          const w1 = wd(BC, 2.5, () => 4 / k.v);
          w1.draw(0.6, { delay: 1.6 });
          const w0 = wd(AC, 3, () => 4);
          w0.draw(0.6, { delay: 2.2 });
          s.at('look', 0.2);
          s.group(w0, w1).hide(0.3);
          const m = [g.line([1, 0], [1, 3.2], { c: BC, w: 4, dash: true }), g.line([2, 0], [2, 3.2], { c: AC, w: 4, dash: true })];
          m[0].show(0.3);
          m[1].show(0.3, { delay: 1.1 });
          const ar = g.arrow([1.1, 2.9], [1.9, 2.9], { c: 'pink', w: 6 });
          ar.draw(0.5, { delay: 1.4 });
          const x2 = g.label('$\\times2$', [1.5, 3], { dir: 'up', size: 40, c: 'pink' });
          x2.show(0.3, { delay: 1.6 });
          eq.pulse(0.8, { by: 1.12, delay: 2.4 });
          s.at('slow', -0.2);
          s.group(m, ar, x2).hide(0.3);
          k.to(0.5, 1.8, { delay: 0.2 });
          t.set(0);
          t.to(4, 3.4, { delay: 0.6, ease: 'lin' });
          s.at('out', -0.1);
          k.to(1, 0.9);
          a.to(2, 1.4, { delay: 1.1 });
          t.set(0);
          t.to(4, 3.2, { delay: 1.4, ease: 'lin' });
          s.at('rule', 0);
          a.to(1, 0.8);
          k.to(2, 1.1, { delay: 0.8 });
          s.label('里面：时间', [1100, 200], { size: 42, c: 'pink' }).show(0.4, { delay: 0.6 });
          k.to(1, 0.8, { delay: 2.8 });
          a.to(2, 1.1, { delay: 3.2 });
          s.label('外面：高度', [1100, 270], { size: 42, c: 'green' }).show(0.4, { delay: 3 });
          a.to(1, 0.9, { delay: 5 });
          k.to(1.6, 0.9, { delay: 5 });
        },
        ask: { q: '甲：片头先接 $1$ 秒黑屏，再整盘两倍速。乙：先调成两倍速，再在片头接 $1$ 秒黑屏。谁先开演？', options: ['甲先', '乙先', '同时开演'], answer: 0, why: '甲的黑屏也被加速了，只剩半秒。把两条录像带摊开看看。' },
      },
      {
        title: '先加速还是先接黑屏',
        say: '把录像带摊开。[a1]上面这条，先接 1 秒黑屏，[a2]再整条两倍速，黑屏也被压成半秒，[a3]0.5 秒就开演。[b1]下面这条，先两倍速，[b2]再接 1 秒黑屏，[b3]第 1 秒才开演。[eq]上面写成{$f(2x-1)$|f 2 x 减 1}，下面是{$f(2x-2)$|f 2 x 减 2}。两步都一样，次序一换，图就不同。',
        draw(s) {
          const X0 = 130;
          const U = 208;
          const strip = (y, lead, map, col) => s.custom((ctx, { c }) => {
            const H = 116;
            const x = (tau) => X0 + U * map(tau);
            const L = lead();
            if (L > 0.001) {
              ctx.fillStyle = '#000';
              ctx.fillRect(x(0), y, x(L) - x(0), H);
              ctx.strokeStyle = c('ink', 0.7);
              ctx.lineWidth = 3;
              ctx.strokeRect(x(0), y, x(L) - x(0), H);
            }
            for (let i = 0; i < 8; i++) {
              const [a, b] = [x(L + i / 2), x(L + (i + 1) / 2)];
              ctx.fillStyle = c(col, 0.16);
              ctx.fillRect(a, y, b - a, H);
              ctx.strokeStyle = c(col, 0.8);
              ctx.lineWidth = 2.5;
              ctx.strokeRect(a, y, b - a, H);
              const m = (a + b) / 2;
              const fy = y + H - 14 - f(i / 2 + 0.25) * 24;
              ctx.strokeStyle = c(col);
              ctx.fillStyle = c(col);
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.arc(m, fy - 40, 7, 0, 7);
              ctx.fill();
              ctx.beginPath();
              ctx.moveTo(m, fy - 34);
              ctx.lineTo(m, fy - 16);
              ctx.lineTo(m - 8, fy);
              ctx.moveTo(m, fy - 16);
              ctx.lineTo(m + 8, fy);
              ctx.moveTo(m - 10, fy - 24);
              ctx.lineTo(m + 10, fy - 24);
              ctx.stroke();
            }
          });
          s.at(0.1);
          const axis = s.line([X0, 320], [X0 + 5.2 * U, 320], { c: 'dim', w: 4 });
          axis.draw(0.6);
          s.group(range(0, 6).map((v) => s.group(s.line([X0 + v * U, 308], [X0 + v * U, 332], { c: 'dim', w: 4 }), s.label(v ? `$${v}$` : '$0$', [X0 + v * U + 26, 344], { size: 34, c: 'dim' })))).show(0.3, { gap: 0.08 });
          const [ka, la] = [s.num(1), s.num(0)];
          const [kb, db] = [s.num(1), s.num(0)];
          const A = strip(170, () => la.v, (tau) => tau / ka.v, AC);
          const B = strip(392, () => db.v, (tau) => (tau <= db.v ? tau : db.v + (tau - db.v) / kb.v), BC);
          s.group(A, B).show(0.4, { gap: 0.3, delay: 0.3 });
          s.at('a1', 0);
          la.to(1, 1.2);
          const na = s.label('接 $1$ 秒黑屏', [280, 110], { size: 40, c: AC });
          na.show(0.4);
          s.at('a2', 0.2);
          s.label('整条两倍速', [620, 110], { size: 40, c: AC }).show(0.4);
          s.arrow([420, 110], [490, 110], { c: 'dim', w: 5 }).draw(0.4);
          ka.to(2, 1.6, { delay: 0.3 });
          const half = s.label('半秒', [X0 + U / 4, 228], { size: 36 });
          half.show(0.3, { delay: 2.2 });
          half.pulse(0.8, { by: 1.3, delay: 2.6 });
          s.at('a3', 0);
          const sa = s.line([X0 + U / 2, 150], [X0 + U / 2, 340], { c: 'pink', w: 6 });
          sa.draw(0.4);
          const ta = s.label('$0.5$ 秒开演', [X0 + 2.5 * U + 160, 228], { size: 48, c: 'pink' });
          ta.show(0.4, { delay: 0.3 });
          s.at('b1', 0);
          s.label('整条两倍速', [250, 566], { size: 40, c: BC }).show(0.4);
          kb.to(2, 1.3, { delay: 0.2 });
          s.at('b2', 0);
          s.arrow([364, 566], [434, 566], { c: 'dim', w: 5 }).draw(0.4);
          s.label('接 $1$ 秒黑屏', [574, 566], { size: 40, c: BC }).show(0.4);
          db.to(1, 1.2, { delay: 0.2 });
          s.at('b3', 0);
          const sb = s.line([X0 + U, 306], [X0 + U, 528], { c: 'pink', w: 6 });
          sb.draw(0.4);
          const tb = s.label('$1$ 秒开演', [X0 + 3 * U + 150, 450], { size: 48, c: 'pink' });
          tb.show(0.4, { delay: 0.3 });
          s.at('eq', -0.1);
          s.group(ta, tb).hide(0.3);
          const ea = s.tex('y=f(2x\\pink{-1})', [X0 + 2.5 * U + 260, 228], { size: 64, c: AC });
          const eb = s.tex('y=f(2x\\pink{-2})', [X0 + 3 * U + 230, 450], { size: 64, c: BC });
          ea.show(0.4, { delay: 0.2 });
          eb.show(0.4, { delay: 1.8 });
          s.group(sa, sb).pulse(0.8, { gap: 0.5, delay: 3.4 });
          s.group(ea, eb).pulse(0.8, { by: 1.12, gap: 0.5, delay: 4.4 });
        },
      },
      {
        title: '到底挪几格',
        say: '考试爱这么问：从{$f(2x)$|f 2 x}变到{$f(2x-1)$|f 2 x 减 1}，要往右挪几格？[one]很多人张口就说 1 格。挪过头了，[over]那样得到的是减 2。[fac]先把 2 提到括号外：2x 减 1，是 2 乘以 x 减二分之一。[half]所以只挪半格，正好对上。[rule]挪几格，要看 x 自己减了多少。',
        draw(s) {
          const g = board(s, { x: [-0.4, 4.4], box: [70, FLOOR - 4.3 * PX, 720, 4.3 * PX] });
          const h = s.num(0, { min: 0, max: 2, step: 0.1, label: '往右挪几格', fmt: (v) => n2(v) });
          s.at(0.1);
          g.show(0.3);
          g.nums.show(0.3);
          const goal = trace(s, g, (q) => q / 2 + 0.5, one, 'green', null, 20);
          goal.show(0.1);
          goal.dim(0.1, 0.35);
          goal.hide(0);
          const mov = trace(s, g, (q) => q / 2 + h.v, one, BC);
          mov.draw(0.8);
          const X = 1030;
          s.at(1.5);
          goal.dim(0.5, 0.35);
          s.tex('\\green{f(2x-1)}', [X, 90], { size: 66 }).show(0.4);
          const t2 = (v) => String(+v.toFixed(1));
          const e = s.tex(() => (h.v < 0.05 ? 'f(2x)' : `f(2x-${t2(2 * +h.v.toFixed(1))})`), [X, 190], { size: 66, c: BC });
          e.show(0.4, { delay: 0.3 });
          s.at('one', 0);
          h.to(1, 1.6, { delay: 0.5 });
          s.at('over', -0.3);
          const bad = s.label(() => (h.v > 0.55 ? '过头了' : h.v < 0.45 ? '还没到' : ''), [X, 440], { size: 56, c: 'red', weight: 700 });
          bad.pop(0.4);
          e.pulse(0.9, { by: 1.15, delay: 0.7 });
          s.at('fac', 0.2);
          s.tex('2x-1=2\\left(x\\pink{-\\tfrac12}\\right)', [X, 320], { size: 50 }).write(1.2);
          s.at('half', -0.2);
          h.to(0.5, 1.4);
          s.label(() => (h.v <= 0.55 && h.v >= 0.45 ? '重合' : ''), [X, 440], { size: 56, c: 'green', weight: 700 }).show(0.3);
          mov.pulse(0.8, { delay: 1.8 });
          s.at('rule', 0);
          h.to(0, 1);
          h.to(0.5, 1.3, { delay: 1.4 });
          mov.pulse(0.8, { delay: 2.9 });
        },
      },
      {
        title: '减的是时间',
        say: '录像还能倒着放：[rev]把 x 换成负 x，从后往前演，图象左右翻个面。[neg]负号写在外面，就上下翻个面。[back]再看开头那个问题：x 减 2，为什么往右走？[why]减去的不是图的位置，而是要倒回去查的时间。[end2]晚 2 秒的人，永远站在右边 2 格的地方。',
        draw(s) {
          const g = s.plane({ x: [-4.6, 7], y: [-2.3, 2.5], box: [50, 24, 1180, 560], ticks: false, grid: false });
          s.at(0);
          g.show(0.3);
          trace(s, g, (q) => q, one, AC).show(0.3);
          const cell = (v) => g.label(`$${v}$`, [v, 0], { dir: 'down', size: 32, c: 'dim', gap: 8 });
          const nums = s.group([-4, -2, 2, 4, 6].map(cell));
          nums.show(0.3);
          const m = s.num(1);
          const am = s.num(1);
          const h = s.num(0);
          const B = trace(s, g, (q) => q * m.v + h.v, () => am.v, BC);
          B.show(0.3);
          const eq = (tex, d = 0) => {
            const e = s.tex(tex, [1010, 520], { size: 72, c: BC });
            e.show(0.4, { delay: d });
            return e;
          };
          const run = g.dot(() => [0, 0], { c: BC, r: 1 });
          run.hide(0);
          s.at('rev', 0);
          m.to(-1, 1.8);
          const e1 = eq('y=f(\\pink{-}x)', 0.4);
          const q = s.num(4);
          const D = g.dot(() => [q.v * m.v + h.v, am.v * f(q.v)], { c: BC, r: 16 });
          D.show(0.2, { delay: 1.8 });
          q.to(0, 2.2, { delay: 2, ease: 'lin' });
          s.at('neg', -0.2);
          e1.hide(0.3);
          D.hide(0.2);
          m.to(1, 0.9);
          am.to(-1, 1.4, { delay: 1 });
          const e2 = eq('y=\\green{-}f(x)', 0.6);
          s.at('back', -0.1);
          e2.hide(0.3);
          am.to(1, 1);
          const e3 = eq('y=f(x\\pink{-2})', 0.6);
          h.to(2, 1.4, { delay: 1.4 });
          s.at('why', 0.2);
          q.set(0);
          const top = [g.dot(() => [q.v, f(q.v)], { c: AC, r: 15 }), g.dot(() => [q.v + 2, f(q.v)], { c: BC, r: 15 })];
          s.group(top).show(0.3);
          const tie = g.link(() => [q.v + 2, f(q.v)], () => [q.v, f(q.v)], { c: 'pink', w: 6, gap: 18 });
          tie.draw(0.5, { delay: 0.2 });
          const len = Math.max(5, s.span('why', 'end2') + 3.2);
          q.to(4, len, { delay: 0.5, ease: 'lin' });
          g.label('$2$ 秒', () => [q.v + 1, f(q.v) + 0.12], { dir: 'up', size: 42, c: 'pink' }).show(0.3, { delay: 0.6 });
          s.at('end2', 0.2);
          e3.pulse(0.9, { by: 1.15 });
        },
      },
    ],
  };
};
