// 函数 y=Asin(ωx+φ)
// 核心画面：三个旋钮把一条波拧到跟陌生的波重合；先挪再挤，挪出去的那一段也被挤掉一半
export default ({ PI, TAU, range, clamp }) => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  // 弧度写成几分之几 π（分母最多 12），写不成就用小数
  const piT = (v) => {
    const n = Math.round((v / PI) * 12);
    if (Math.abs((v / PI) * 12 - n) > 0.04) return `${(v / PI).toFixed(2)}\\pi`;
    if (!n) return '0';
    const g = gcd(Math.abs(n), 12);
    const [a, b] = [Math.abs(n) / g, 12 / g];
    const top = a === 1 ? '\\pi' : `${a}\\pi`;
    return `${n < 0 ? '-' : ''}${b === 1 ? top : `\\frac{${top}}{${b}}`}`;
  };
  const tidy = (v) => String(+v.toFixed(1));
  const names = { 3: 'π/2', 6: 'π', 9: '3π/2', 12: '2π' };
  const xfmt = (v) => names[Math.round((v / PI) * 6)] ?? '';
  // 旋钮：k 从 0 到 1，指针从左下转到右下
  const dial = (s, at, k, c, text) => {
    const body = s.custom((ctx, { c: col }) => {
      const [x, y] = at;
      ctx.strokeStyle = col(c);
      ctx.fillStyle = col(c, 0.14);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(x, y, 38, 0, 7);
      ctx.fill();
      ctx.stroke();
      for (let i = 0; i <= 10; i++) {
        const a = ((-225 + 27 * i) * PI) / 180;
        ctx.strokeStyle = col('dim', 0.8);
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(x + 45 * Math.cos(a), y + 45 * Math.sin(a));
        ctx.lineTo(x + 53 * Math.cos(a), y + 53 * Math.sin(a));
        ctx.stroke();
      }
      const a = ((-225 + 270 * clamp(k())) * PI) / 180;
      ctx.strokeStyle = col('ink');
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + 8 * Math.cos(a), y + 8 * Math.sin(a));
      ctx.lineTo(x + 30 * Math.cos(a), y + 30 * Math.sin(a));
      ctx.stroke();
    });
    const lab = s.label(text, [at[0] + 66, at[1]], { size: 46, c, dir: 'right', gap: 0 });
    return { body, lab, all: [body, lab] };
  };

  return {
    scenes: [
      {
        title: '陌生的波',
        say: '示波器上有一条陌生的波。[mine]你手里只有最朴素的一条，{$y=\\sin x$|正弦 x}。[knob]给你三个旋钮，能不能把它拧得跟那条一模一样？[k1]这三个旋钮，叫 A、[k2]{$\\omega$|欧米伽}、[k3]{$\\varphi$|斐}。先弄清楚它们各管什么。',
        draw(s) {
          const g = s.plane({ x: [-1.45, 7.6], y: [-3.6, 3.6], box: [50, 18, 1180, 405], xstep: PI / 6, xfmt, ystep: 1, size: 26, grid: false });
          s.at(0);
          g.draw(0.6);
          const aim = g.curve((x) => 3 * Math.sin(2 * x + PI / 3), [-1.45, 7.6], { c: 'gold', w: 7 });
          aim.draw(1.8, { delay: 0.2 });
          s.at('mine', -0.2);
          aim.dim(0.45);
          const me = g.curve(Math.sin, [-1.45, 7.6], { c: 'blue', w: 6 });
          me.draw(1.2);
          s.tex('y=\\sin x', [640, 590], { size: 52, c: 'blue' }).show(0.4, { delay: 0.6 });
          const [a, b, c] = [s.num(0.2), s.num(0.25), s.num(0.5)];
          const ds = [
            dial(s, [230, 492], () => a.v, 'pink', '$A$'),
            dial(s, [590, 492], () => b.v, 'green', '$\\omega$'),
            dial(s, [950, 492], () => c.v, 'orange', '$\\varphi$'),
          ];
          s.at('knob');
          ds.forEach((d, i) => d.body.pop(0.5, { delay: i * 0.25 }));
          aim.undim(0.4);
          aim.signal(1.6, { delay: 1, c: 'ink' });
          s.at('k1', -0.2);
          [a, b, c].forEach((n, i) => {
            s.at(`k${i + 1}`, -0.2);
            ds[i].lab.pop(0.4);
            const v0 = n.v;
            n.to(v0 + 0.35, 0.5);
            n.to(v0, 0.5, { delay: 0.6 });
          });
        },
      },
      {
        title: '高矮和快慢',
        say: '还是看圆上转着的那个点。[r]A 是圆的半径，半径变成 3，波就高到 3。[w]{$\\omega$|欧米伽}是转得多快。快一倍，同样的时间里就转了两圈，波被挤窄一半。[T]别弄反：{$\\omega$|欧米伽}越大，周期越小，等于{$2\\pi$|二派}除以{$\\omega$|欧米伽}。',
        draw(s) {
          const U = 60;
          const C = [222, 270];
          const g = s.plane({ x: [-0.15, 6.7], y: [-3.7, 3.7], box: [440, 270 - 3.7 * U, 810, 7.4 * U], xstep: PI / 6, xfmt, ystep: 1, size: 26, grid: false });
          const A = s.num(1);
          const w = s.num(1, { min: 1, max: 4, step: 0.1, label: '$\\omega$', fmt: (v) => tidy(v) });
          const x = s.num(0);
          const P = () => [C[0] + A.v * U * Math.cos(w.v * x.v), C[1] - A.v * U * Math.sin(w.v * x.v)];
          s.at(0);
          g.show(0.5);
          s.circle(C, () => A.v * U, { c: 'violet', w: 4 }).draw(0.7);
          const wave = g.curve((t) => A.v * Math.sin(w.v * t), [0, () => Math.max(0.003, x.v)], { c: 'blue', w: 6 });
          const ghost = g.curve(Math.sin, [0, TAU], { c: 'dim', w: 3, dash: true });
          const ray = s.line(C, P, { c: 'pink', w: 6 });
          const dot = s.dot(P, { c: 'blue', r: 13 });
          const link = s.line(P, () => g.P([x.v, A.v * Math.sin(w.v * x.v)]), { c: 'dim', w: 2.5, dash: true });
          s.group(ray, dot, link, wave).show(0.3, { delay: 0.3 });
          s.at(0.6);
          x.to(TAU, Math.max(2, s.marks.r - 0.8), { ease: 'lin' });
          s.at('r', 0.2);
          ghost.show(0.3);
          A.to(3, 1.6);
          const ta = s.tex(() => `\\pink{A}=${tidy(A.v)}`, [230, 590], { size: 54 });
          ta.show(0.4);
          s.at('w');
          x.to(0, 0.5);
          const tw = s.tex(() => `\\green{\\omega}=${tidy(w.v)}`, [580, 590], { size: 54 });
          tw.show(0.4);
          w.to(2, 0.8, { delay: 0.7 });
          s.at('w', 1.7);
          x.to(TAU, Math.max(3, s.marks.T - 0.5 - s.t), { ease: 'lin' });
          s.at('T', 0.3);
          const span = g.arrow([0, -3.35], () => [TAU / w.v, -3.35], { c: 'green', w: 5, both: true });
          span.draw(0.6);
          s.tex(() => `T=\\frac{2\\pi}{\\green{\\omega}}=${piT(TAU / w.v)}`, [985, 590], { size: 54 }).show(0.4, { delay: 0.3 });
          w.to(4, 1.6, { delay: 1 });
          w.to(2, 1.5, { delay: 3.2 });
        },
      },
      {
        title: '起点在哪里',
        say: '{$\\varphi$|斐}管的是起点。[s]开始计时的时候，点不在最右边，已经先转过了{$\\frac{\\pi}{3}$|三分之派}。[wave]整条波就提前了，往左挪{$\\frac{\\pi}{3}$|三分之派}，这就是左加右减。[two]换一条挤窄的波，{$\\sin2x$|正弦二 x}，要变成{$\\sin(2x+\\frac{\\pi}{3})$|正弦二 x 加三分之派}，[q]该往左挪多少？',
        draw(s) {
          const R = 145;
          const C = [180, 225];
          const g = s.plane({ x: [-1.5, 6.6], y: [-1.35, 1.35], box: [365, 225 - 1.35 * R, 885, 2.7 * R], xstep: PI / 6, xfmt, ystep: 1, size: 26, grid: false });
          const f = s.num(0, { min: -PI / 3, max: PI / 3, step: PI / 12, label: '$\\varphi$', fmt: (v) => `${(v / PI).toFixed(2)}π` });
          const P = () => [C[0] + R * Math.cos(f.v), C[1] - R * Math.sin(f.v)];
          s.at(0);
          g.show(0.5);
          s.circle(C, R, { c: 'violet', w: 4 }).draw(0.7);
          s.line(C, [C[0] + R, C[1]], { c: 'dim', w: 3 }).show(0.3);
          const ghost = g.curve(Math.sin, [-1.5, 6.6], { c: 'dim', w: 3, dash: true });
          const wave = g.curve((t) => Math.sin(t + f.v), [-1.5, 6.6], { c: 'blue', w: 6 });
          ghost.show(0.3, { delay: 0.4 });
          wave.draw(1, { delay: 0.4 });
          const wedge = s.poly(() => [C, ...range(25).map((i) => [C[0] + 62 * Math.cos((f.v * i) / 24), C[1] - 62 * Math.sin((f.v * i) / 24)])], { c: 'orange', w: 0, fill: 0.6 });
          wedge.show(0.3);
          s.line(C, P, { c: 'orange', w: 6 }).show(0.3, { delay: 0.4 });
          s.dot(P, { c: 'blue', r: 13 }).show(0.3, { delay: 0.4 });
          const h0 = g.dot(() => [0, Math.sin(f.v)], { c: 'blue', r: 12 });
          h0.show(0.3, { delay: 1 });
          s.at('s', 1.4);
          f.to(PI / 3, 1.8);
          const t = s.tex(() => `y=\\sin(x${Math.abs(f.v) < 0.02 ? '' : (f.v > 0 ? '+' : '') + piT(f.v)})`, [760, 520], { size: 60, c: 'blue' });
          t.show(0.4, { delay: 0.3 });
          s.at('wave', 0.4);
          const zero = g.dot(() => [-f.v, 0], { c: 'orange', r: 13 });
          zero.pop();
          g.arrow([0, -1.15], () => [-f.v || 0.001, -1.15], { c: 'orange', w: 7 }).draw(0.8, { delay: 0.3 });
          g.label(() => (Math.abs(f.v) < 0.02 ? ' ' : `$${piT(Math.abs(f.v))}$`), () => [-f.v / 2, -1.2], { size: 40, c: 'orange', dir: 'down', gap: 8 }).show(0.4, { delay: 0.9 });
          s.at('wave', 2.4);
          f.to(0, 0.9);
          f.to(PI / 3, 1.2, { delay: 1.1 });
          s.at('two', -0.1);
          t.to([220, 590], 0.7);
          t.scale(0.82, 0.7);
          t.dim(0.5);
          s.tex('\\sin2x', [560, 590], { size: 60, c: 'blue' }).show(0.4, { delay: 0.8 });
          s.arrow([680, 590], [820, 590], { c: 'ink', w: 6 }).draw(0.6, { delay: 2 });
          s.tex('\\sin(2x+\\orange{\\tfrac{\\pi}{3}})', [1010, 590], { size: 60, c: 'gold' }).show(0.4, { delay: 2.2 });
          s.at('q');
          const q = s.label('左移 ?', [750, 535], { size: 46, c: 'orange', weight: 700 });
          q.pop();
          q.pulse(0.8, { by: 1.2, delay: 0.7 });
        },
        ask: { q: '由 $y=\\sin2x$ 得到 $y=\\sin(2x+\\frac{\\pi}{3})$，应该向左平移多少？', options: ['$\\frac{\\pi}{3}$', '$\\frac{\\pi}{6}$', '$\\frac{2\\pi}{3}$'], answer: 1, why: '挤窄以后，横着挪一点点，相位就变得快一倍，所以只要挪一半。下面先挪错给你看。' },
      },
      {
        title: '挪过头了',
        say: '金色的是目标。照着括号里的数，[m1]挪{$\\frac{\\pi}{3}$|三分之派}试试。[over]过头了！[back]退回一半，{$\\frac{\\pi}{6}$|六分之派}，[fit]严丝合缝。[why]为什么只要一半？点转得快一倍，要多转{$\\frac{\\pi}{3}$|三分之派}的角，只需要一半的时间。[eq]先把 2 提到括号外面，挪多少，就明明白白写在里面。',
        draw(s) {
          const g = s.plane({ x: [-1.45, 6.6], y: [-1.35, 1.35], box: [50, 18, 1180, 390], xstep: PI / 6, xfmt, ystep: 1, size: 28, grid: false });
          const m = s.num(0, { min: 0, max: PI / 2, step: PI / 12, label: '往左挪', fmt: (v) => `${(v / PI).toFixed(2)}π` });
          s.at(0);
          g.show(0.4);
          const aim = g.curve((x) => Math.sin(2 * x + PI / 3), [-1.45, 6.6], { c: 'gold', w: 11, a: 0.55 });
          aim.draw(1);
          const me = g.curve((x) => Math.sin(2 * (x + m.v)), [-1.45, 6.6], { c: 'blue', w: 5 });
          me.draw(1, { delay: 0.8 });
          const z = g.dot(() => [-m.v, 0], { c: 'blue', r: 13 });
          const goal = g.dot([-PI / 6, 0], { c: 'gold', r: 17 });
          s.group(goal, z).show(0.3, { delay: 1.6 });
          g.label('$-\\frac{\\pi}{6}$', [-PI / 6 + 0.13, 0], { size: 38, c: 'gold', dir: 'down', gap: 18 }).show(0.3, { delay: 1.6 });
          g.arrow([0, -1.15], () => [-m.v || 0.001, -1.15], { c: 'orange', w: 7 }).show(0.2, { delay: 1.8 });
          const l1 = s.tex(() => `\\text{左移 }\\orange{${piT(m.v)}}`, [300, 500], { size: 56 });
          const l2 = s.tex(() => `\\sin(2x${m.v < 0.02 ? '' : `+${piT(2 * m.v)}`})`, [800, 500], { size: 62, c: 'blue' });
          s.at('m1', -0.2);
          s.group(l1, l2).show(0.4);
          m.to(PI / 3, 1.4);
          s.at('over', 0.2);
          const far = g.label('$-\\frac{\\pi}{3}$', [-PI / 3, 0], { size: 38, c: 'blue', dir: 'ul', gap: 14 });
          far.show(0.3);
          const bad = s.label('过头', [1130, 500], { size: 50, c: 'red', weight: 700 });
          bad.pop();
          goal.pulse(0.8, { by: 1.6 });
          s.at('back');
          s.group(bad, far).hide(0.3);
          m.to(PI / 6, 1.4);
          s.at('fit', 0.2);
          s.label(() => (Math.abs(m.v - PI / 6) < 0.02 ? '重合' : '对不上'), [1130, 500], { size: 50, c: 'green', weight: 700 }).pop();
          me.pulse(0.8, { by: 1.8 });
          s.at('why', 1.2);
          m.to(0, 0.8);
          m.to(PI / 6, 2.4, { delay: 1.2, ease: 'lin' });
          s.at('eq', 0.2);
          s.tex('\\sin(2x+\\tfrac{\\pi}{3})=\\sin2(x+\\orange{\\tfrac{\\pi}{6}})', [640, 598], { size: 56, c: 'gold' }).write(1.4);
        },
      },
      {
        title: '两条路',
        say: '其实两条路都能走。[t1]上面这条，先挪{$\\frac{\\pi}{3}$|三分之派}，[t2]再挤窄。看，挪出去的那一段，也跟着被挤掉一半。[b1]下面这条，先挤窄，[b2]再挪，就只能挪{$\\frac{\\pi}{6}$|六分之派}。[same]终点是同一条波。先挤后挪，挪的量要除以{$\\omega$|欧米伽}。',
        draw(s) {
          const mk = (top) => {
            const g = s.plane({ x: [-1.75, 5], y: [-1.3, 1.3], box: [40, top, 820, 285], xstep: PI / 6, xfmt, ystep: 1, size: 26, ticks: true, grid: false });
            const w = s.num(1);
            const f = s.num(0);
            const base = g.curve(Math.sin, [-1.75, 5], { c: 'dim', w: 3, dash: true });
            const c = g.curve((x) => Math.sin(w.v * x + f.v), [-1.75, 5], { c: 'blue', w: 6 });
            const z = g.dot(() => [-f.v / w.v, 0], { c: 'orange', r: 13 });
            const ar = g.arrow([0, -1.1], () => [-f.v / w.v || 0.001, -1.1], { c: 'orange', w: 7 });
            ar.kids.push(g.label(() => (f.v < 0.02 || piT(f.v / w.v).includes('.') ? ' ' : `$${piT(-f.v / w.v)}$`), () => [-f.v / w.v, 0], { size: 42, c: 'orange', dir: 'ul', gap: 14 }));
            return { g, w, f, c, z, ar, base };
          };
          const A = mk(12);
          const B = mk(335);
          s.at(0);
          A.g.show(0.4);
          B.g.show(0.4);
          s.group(A.base, B.base).show(0.3);
          s.group(A.c, B.c).draw(0.9, { gap: 0.2 });
          s.group(A.z, B.z).show(0.3, { delay: 0.8 });
          const step = (str, y, c) => s.label(str, [900, y], { size: 42, c, dir: 'right', gap: 0 });
          s.at('t1', 1);
          s.group(B.c, B.z).dim(0.35);
          A.ar.show(0.2);
          A.f.to(PI / 3, 1.3);
          step('1  左移 $\\frac{\\pi}{3}$', 100, 'orange').show(0.4);
          s.at('t2');
          A.w.to(2, 2.4);
          step('2  挤窄一半', 190, 'green').show(0.4);
          s.at('t2', 2.6);
          A.z.pulse(0.8, { by: 1.7 });
          s.at('b1', 0.6);
          s.group(B.c, B.z).undim(0.3);
          B.w.to(2, 1.2);
          step('1  挤窄一半', 405, 'green').show(0.4);
          s.at('b2');
          B.ar.show(0.2);
          B.f.to(PI / 3, 1.3);
          step('2  左移 $\\frac{\\pi}{6}$', 485, 'orange').show(0.4);
          s.at('same', 0.2);
          s.group(A.c, B.c).color('gold');
          s.group(A.c, B.c).signal(1.6, { c: 'ink' });
          s.at('same', 2.4);
          s.label('先挤后挪：$\\dfrac{\\varphi}{\\omega}$', [900, 598], { size: 44, c: 'gold', dir: 'right', gap: 0 }).pop();
          s.group(A.ar, B.ar).pulse(0.9, { by: 1.6, delay: 0.6 });
        },
      },
      {
        title: '三个旋钮到位',
        say: '回到那条陌生的波。[A]最高到 3，A 就是 3。[half]从山峰到相邻的山谷，是{$\\frac{\\pi}{2}$|二分之派}，[T]小心，这只是半个周期。整个周期是{$\\pi$|派}，所以{$\\omega$|欧米伽}是 2。[phi]往上穿过横轴的点在负的{$\\frac{\\pi}{6}$|六分之派}，所以{$\\varphi$|斐}是{$\\frac{\\pi}{3}$|三分之派}。[ok]重合了！[real]家里的交流电，也是这样一条波：每秒起伏 50 次。',
        draw(s) {
          const g = s.plane({ x: [-1.45, 7.6], y: [-3.6, 3.6], box: [50, 18, 1180, 405], xstep: PI / 6, xfmt, ystep: 1, size: 26, grid: false });
          const A = s.num(1);
          const w = s.num(1);
          const f = s.num(0, { min: -PI, max: PI, step: PI / 12, label: '$\\varphi$', fmt: (v) => `${(v / PI).toFixed(2)}π` });
          s.at(0);
          g.show(0.4);
          const aim = g.curve((x) => 3 * Math.sin(2 * x + PI / 3), [-1.45, 7.6], { c: 'gold', w: 11, a: 0.5 });
          aim.draw(0.9);
          const me = g.curve((x) => A.v * Math.sin(w.v * x + f.v), [-1.45, 7.6], { c: 'blue', w: 5 });
          me.draw(0.9, { delay: 0.5 });
          const ds = [
            dial(s, [230, 492], () => 0.1 + (A.v - 1) * 0.3, 'pink', () => `$A=${tidy(A.v)}$`),
            dial(s, [570, 492], () => 0.1 + (w.v - 1) * 0.4, 'green', () => `$\\omega=${tidy(w.v)}$`),
            dial(s, [910, 492], () => 0.5 + f.v / TAU, 'orange', () => `$\\varphi=${piT(f.v)}$`),
          ];
          ds.forEach((d) => s.group(d.all).show(0.4, { delay: 0.4 }));
          const pk = [PI / 12, 3];
          const tr = [(7 * PI) / 12, -3];
          s.at('A', 0.2);
          const lv = g.line([-1.45, 3], [7.6, 3], { c: 'pink', w: 3, dash: true });
          lv.draw(0.7);
          A.to(3, 1.2, { delay: 0.6 });
          ds[0].body.pulse(0.8);
          s.at('half', -0.1);
          lv.hide(0.3);
          const d1 = g.dot(pk, { c: 'green', r: 13 });
          const d2 = g.dot(tr, { c: 'green', r: 13 });
          d1.pop();
          d2.pop(0.4, { delay: 0.8 });
          const v1 = g.line(pk, [pk[0], -3.4], { c: 'green', w: 3, dash: true });
          v1.draw(0.5, { delay: 1 });
          const ar = g.arrow([pk[0], -3.3], [tr[0], -3.3], { c: 'green', w: 6, both: true });
          ar.draw(0.6, { delay: 1.3 });
          const hl = g.label('$\\frac{T}{2}=\\frac{\\pi}{2}$', [tr[0] + 0.3, -3.05], { size: 40, c: 'green', dir: 'right', gap: 6, bg: true });
          s.at('T', 0.6);
          hl.show(0.4);
          s.at('T', 2.4);
          w.to(2, 1.6);
          ds[1].body.pulse(0.8);
          s.at('phi', 0.2);
          s.group(d1, d2, v1, ar, hl).hide(0.3);
          const z = g.dot([-PI / 6, 0], { c: 'orange', r: 15 });
          z.pop();
          g.label('$-\\frac{\\pi}{6}$', [-PI / 6, 0], { size: 40, c: 'orange', dir: 'ul', gap: 16 }).show(0.4, { delay: 0.4 });
          f.to(PI / 3, 1.8, { delay: 1.8 });
          ds[2].body.pulse(0.8, { delay: 1.8 });
          s.at('ok');
          me.pulse(1, { by: 2 });
          aim.pulse(1, { by: 1.5 });
          const eq = s.tex(() => `y=3\\sin(2x${Math.abs(f.v) < 0.02 ? '' : (f.v > 0 ? '+' : '') + piT(f.v)})`, [370, 598], { size: 56, c: 'blue' });
          eq.show(0.4);
          s.at('real', 0.3);
          s.tex('i=5\\sin(100\\pi t+\\tfrac{\\pi}{3})', [910, 598], { size: 50, c: 'violet' }).write(1.2);
          me.signal(2, { delay: 1, c: 'ink' });
        },
      },
    ],
  };
};
