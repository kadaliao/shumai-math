// 分式方程
// 核心画面：去分母乘的式子一旦是 0，就把一扇锁着的门推开了，混进来一个假根；出口再验一次票，把它拦下
export default ({ range }) => {
  /** 一扇门：l 左边，b 底边；open 从 0（关）到 1（开） */
  const door = (s, l, b, w, h, open, c = 'blue') => {
    const hole = s.rect(l, b - h, w, h, { c: 'faint', w: 4, fc: 'bg', fill: 0.95, glow: 0 });
    const leaf = s.poly(() => {
      const a = open.v * 1.25;
      const x = l + w * Math.cos(a);
      const d = 26 * Math.sin(a);
      return [[l, b - h], [x, b - h + d], [x, b + d * 0.9], [l, b]];
    }, { c, fill: 0.32, w: 4, glow: 0 });
    const lock = s.icon('🔒', () => [l + w / 2, b - h * 0.46], { size: w * 0.5 });
    return { hole, leaf, lock, all: s.group(hole, leaf, lock), close: s.group(leaf, lock) };
  };

  return {
    scenes: [
      {
        title: '步步都对',
        say: '来解这个方程。[m]两边同乘 {$(x-1)(x+1)$|x 减 1 乘 x 加 1}，[e2]分母没了，剩下 {$x+1=2$|x 加 1 等于 2}，[e3]x 等于 1。每一步都挑不出毛病。[back]可是把 1 放回去，[boom]糟了，分母全是 0，没法算！[q]步步都对，答案却是假的。它是从哪儿混进来的？',
        draw(s) {
          const at = [640, 150];
          const o = { size: 84 };
          const e1 = s.tex('\\frac{1}{\\p{u}{\\gold{x}}-1}=\\frac{2}{\\p{v}{\\gold{x}}^2-1}', at, o);
          s.at(0.1);
          e1.show(0.5);
          s.at('m');
          const mul = [s.tex('(x-1)(x+1)\\,\\times', [232, 150], { size: 44, c: 'blue' }), s.tex('\\times\\,(x-1)(x+1)', [1048, 150], { size: 44, c: 'blue' })];
          s.group(mul).show(0.5);
          s.group(mul).pulse(0.8, { by: 1.1, delay: 0.7 });
          s.at('e2');
          const e2 = s.tex('\\gold{x}+1=2', [640, 330], { size: 76 });
          e2.show();
          s.at('e3');
          const e3 = s.tex('\\gold{x}=1', [640, 470], { size: 92 });
          e3.pop();
          s.group(mul).hide(0.4, { delay: 0.4 });
          s.group(range(3).map((i) => s.path([[900, 150 + i * 160 + 60], [918, 150 + i * 160 + 80], [954, 150 + i * 160 + 36]].map(([x, y]) => [x, y - 60]), { c: 'green', w: 9 }))).draw(0.4, { gap: 0.3, delay: 0.9 });
          const ticks = s.objs.slice(-3);
          s.at('back');
          s.group(ticks).hide(0.3);
          e2.dim(0.2);
          const one = s.tex('\\gold{1}', [682, 470], { size: 92 });
          one.show(0.1);
          one.to([640, 210], 0.9);
          one.hide(0.2, { delay: 0.85 });
          s.at('back', 0.9);
          const f1 = s.tex('\\frac{1}{\\p{u}{\\gold{1}}-1}=\\frac{2}{\\p{v}{\\gold{1}}^2-1}', at, o);
          e1.hide(0.25);
          f1.show(0.25);
          s.at('boom');
          const f2 = s.tex('\\frac{1}{\\red{0}}\\ ?\\ \\frac{2}{\\red{0}}', at, { size: 104 });
          f1.hide(0.3);
          f2.pop(0.5, { delay: 0.2 });
          const flash = s.rect(30, 24, 1220, 600, { c: 'red', w: 8, fill: 0.05 });
          flash.show(0.15);
          flash.hide(0.5, { delay: 0.3 });
          f2.pulse(0.7, { by: 1.2, delay: 0.7 });
          s.at('q');
          e2.undim(0.3);
          s.group(ticks.slice(1)).draw(0.4, { gap: 0.35 });
          const fake = s.label('假的？', [1000, 470], { size: 54, c: 'red', dir: 'right' });
          fake.pop(0.4, { delay: 1.4 });
          e3.pulse(0.8, { by: 1.2, delay: 1.6 });
          fake.pulse(0.8, { by: 1.25, delay: 3 });
        },
        ask: { q: '假答案最可能是哪一步混进来的？', options: ['最后一步，解错了 $x$', '去分母，两边同乘的那一步', '抄方程的时候'], answer: 1, why: '后面的计算都没错。问题出在两边同乘的那个式子，它里面有 $x$，不知道是几。' },
      },
      {
        title: '乘 0 会压平一切',
        say: '先做个试验。3 和 5，明明不相等。[k2]两边都乘 2，6 和 10，不相等；[km]都乘负 1，还是不相等。[k0]可要是都乘 0 呢？[flat]两边全压成 0，突然相等了！[so]乘 0，会把所有差别抹平，假的也能变成真的。所以，等式两边同乘的数，不能是 0。',
        draw(s) {
          const k = s.num(1, { min: -1, max: 2, step: 0.1, label: '两边都乘', fmt: (v) => String(+(+v).toFixed(1)).replace('-', '−') });
          const Y = 400;
          const U = 30;
          const n = (v) => String(+v.toFixed(1));
          s.at(0);
          s.line([260, Y], [1020, Y], { c: 'dim', w: 4 }).draw(0.5);
          const q = () => Math.round(k.v * 10) / 10 + 0;
          const mk = (x, a, c) => {
            const r = s.rect(x - 80, () => Y - a * k.v * U, 160, () => a * k.v * U, { c, fill: 0.45, w: 4 });
            const l = s.tex(() => (q() === 1 ? String(a) : `${a}\\times${q() < 0 ? `(${n(q())})` : n(q())}=${n(a * q())}`), () => [x, k.v >= -0.02 ? Y - a * k.v * U - 40 : Y - a * k.v * U + 36], { size: 52, c });
            return s.group(r, l);
          };
          const bars = [mk(420, 3, 'green'), mk(860, 5, 'pink')];
          s.at(0.2).group(bars).show(0.5);
          const flat = () => q() === 0;
          const sign = s.tex(() => (flat() ? '=' : '\\ne'), [640, 300], { size: 120, c: 'gold' });
          s.at(1.2);
          sign.pop();
          s.at('k2', -0.1);
          k.to(2, 0.9);
          s.at('km', -0.1);
          k.to(-1, 1.2);
          s.at('k0', 0.6);
          k.to(0, 1.4);
          s.at('flat', 0.4);
          sign.pulse(0.9, { by: 1.5 });
          s.at('so');
          sign.pulse(0.8, { by: 1.25, delay: 1.2 });
          s.at('so', 3);
          k.to(1, 1.1);
          s.wait(1.6);
          k.to(0, 1.1);
        },
      },
      {
        title: '两扇锁着的门',
        say: '回头看，我们乘的是 {$(x-1)(x+1)$|x 减 1 乘 x 加 1}。它是几，得看 x。[go]x 是 3，它是 8；[two]x 是 2，它是 3；[one]x 走到 1，它成了 0！[door]在原来的方程里，1 和负 1 让分母是 0，门是锁着的。[open]一去分母，两扇门都被推开了，[in]1 就从这儿混了进来。',
        draw(s) {
          const g = s.numline({ x: [-3, 3], at: [190, 400, 900], step: 1, size: 32 });
          const X = (v) => 190 + ((v + 3) / 6) * 900;
          const x = s.num(3, { min: -3, max: 3, step: 0.1, label: '$x$ 走到', fmt: (v) => String(+(+v).toFixed(1)).replace('-', '−') });
          const M = () => (x.v - 1) * (x.v + 1);
          const n = (v) => String(+v.toFixed(1)).replace('-0', '0');
          s.at(0);
          g.draw(0.6);
          const op = s.num(0);
          const ds = [-1, 1].map((v) => door(s, X(v) - 46, 392, 92, 170, op));
          // 上面的读数：乘的那个式子是几
          const mt = s.tex(() => `\\blue{(x-1)(x+1)}=${zero() ? '\\red{0}' : Math.abs(M()) < 0.05 ? '0' : n(M())}`, [640, 66], { size: 62 });
          const zero = () => Math.abs(M()) < 0.02;
          mt.show(0.4);
          const bar = s.rect(640, 118, () => M() * 60, 36, { c: 'blue', fill: 0.5, w: 3, glow: 0 });
          const mid = s.line([640, 106], [640, 166], { c: 'dim', w: 4 });
          s.at(0.4).group(bar, mid).show(0.4);
          const me = s.person(() => [X(x.v), 398], { h: 128, c: 'gold', walk: () => X(x.v), flip: true });
          s.at('go');
          me.pop(0.5);
          s.at('two', -0.3);
          x.to(2, 0.8);
          s.at('one', -0.1);
          x.to(1, 1);
          s.at('one', 1.1);
          mt.pulse(0.9, { by: 1.2 });
          s.at('door', -0.1);
          x.to(0, 0.8);
          ds.forEach((d, i) => d.all.show(0.4, { delay: 0.6 + i * 0.4 }));
          s.group(ds.map((d) => d.lock)).pulse(0.8, { by: 1.4, delay: 2.2 });
          s.at('door', 3);
          s.group([-1, 1].map((v) => s.label('分母 $=0$', [X(v), 200], { size: 34, c: 'red' }))).show(0.4, { gap: 0.3 });
          s.at('open');
          s.group(ds.map((d) => d.lock)).hide(0.3);
          op.to(1, 0.9, { delay: 0.2 });
          const box = s.tex('\\gold{x}+1=2', [640, 545], { size: 68 });
          box.show(0.4, { delay: 0.8 });
          s.at('in');
          const imp = s.tex('\\red{1}', [X(1), 312], { size: 78 });
          imp.pop(0.4);
          imp.to([822, 545], 1, { delay: 0.6 });
          const eq = s.tex('\\Rightarrow\\ \\gold{x}=', [668, 545], { size: 68 });
          box.to([345, 545], 0.7, { delay: 0.5 });
          eq.show(0.3, { delay: 1.2 });
          imp.pulse(0.8, { by: 1.35, delay: 1.7 });
        },
      },
      {
        title: '出口验票',
        say: '混进来不要紧，出口再查一次票：[rule]把解出来的数，代进最简公分母。[ok]不是 0，放行；[zero]是 0，就是假的，叫增根，拦下。[ex]试试这个方程，[nine]去分母，解出 9。[chk]9 乘 6，54，放行！[one]再看刚才那个 1，[no]0 乘 2，是 0，拦下！舍掉它，原来的方程就没有解。',
        draw(s) {
          const F = 540; // 地面
          const GX = 700;
          s.at(0);
          s.line([90, F], [1190, F], { c: 'dim', w: 5 }).draw(0.6);
          const post = s.rect(GX - 20, F - 150, 40, 150, { c: 'dim', fill: 0.35, w: 4 });
          const arm = s.num(0);
          const pole = s.line([GX, F - 118], () => [GX + 210 * Math.cos(arm.v), F - 118 - 210 * Math.sin(arm.v)], { c: 'orange', w: 14 });
          const screen = s.panel(50, 258, 580, 106, { c: 'blue' });
          s.at(0.3).group(post, pole, screen).show(0.4);
          const lamp = s.circle([672, 311], 26, { c: 'faint', fill: 0.9, w: 3 });
          lamp.show(0.4);
          const read = (t, c = 'ink') => s.tex(t, [340, 312], { size: 44, c });
          const r0 = s.label('最简公分母 $=\\ ?$', [340, 312], { size: 46, c: 'blue' });
          s.at('rule');
          r0.show();
          r0.pulse(0.8, { by: 1.1, delay: 0.6 });
          s.at('ok');
          const r1 = r0.set('$\\ne 0$　放行', 0.3, { c: 'green', size: 50 });
          lamp.fill('green', 0.3, { a: 0.9 });
          arm.to(1.2, 0.6);
          s.at('zero');
          const r2 = r1.set('$=0$　增根，拦下', 0.3, { c: 'red', size: 50 });
          lamp.fill('red', 0.3, { a: 0.9 });
          arm.to(0, 0.5);
          s.at('ex');
          r2.hide(0.3);
          lamp.fill('faint', 0.3, { a: 0.9 });
          const q1 = s.tex('\\frac{2}{\\gold{x}-3}=\\frac{3}{\\gold{x}}', [270, 130], { size: 64 });
          q1.show();
          s.at('nine');
          const q2 = s.tex('2\\gold{x}=3(\\gold{x}-3)', [650, 130], { size: 60 });
          q2.show();
          const q3 = s.tex('\\gold{x}=9', [1020, 130], { size: 68 });
          q3.show(0.4, { delay: 1 });
          const t9 = s.card([1020, 130], '9', { w: 104, h: 132, c: 'gold', size: 66 });
          s.at('nine', 1.7);
          t9.show(0.2);
          t9.to([360, F - 74], 0.9);
          s.at('chk', -0.2);
          t9.to([GX - 84, F - 74], 0.7);
          const c1 = read('x(x-3)=9\\times 6=\\green{54}');
          s.at('chk', 0.3);
          c1.show(0.3);
          s.at('chk', 1.7);
          lamp.fill('green', 0.3, { a: 0.9 });
          arm.to(1.2, 0.5);
          t9.to([1080, F - 74], 1, { delay: 0.4 });
          s.at('one');
          s.group(q1, q2, q3, c1).hide(0.3);
          lamp.fill('faint', 0.3, { a: 0.9 });
          arm.to(0, 0.5);
          const p1 = s.tex('\\frac{1}{\\gold{x}-1}=\\frac{2}{\\gold{x}^2-1}', [400, 130], { size: 64 });
          p1.show(0.4, { delay: 0.2 });
          const t1 = s.card([180, F - 74], '1', { w: 104, h: 132, c: 'gold', size: 66 });
          t1.show(0.3);
          t1.to([GX - 84, F - 74], 0.9, { delay: 0.2 });
          s.at('no');
          const c2 = read('(x-1)(x+1)=0\\times 2=\\red{0}');
          c2.show(0.3);
          s.at('no', 1.3);
          lamp.fill('red', 0.2, { a: 0.9 });
          pole.pulse(0.7, { by: 1.6 });
          t1.color('red');
          t1.to([360, F - 74], 0.7, { delay: 0.5 });
          t1.turn(0.35, 0.5, { delay: 0.6 });
          s.at('no', 3);
          const none = s.label('原方程无解', [920, 130], { size: 60, c: 'red' });
          none.pop();
          none.pulse(0.8, { by: 1.15, delay: 1 });
        },
      },
      {
        title: '省下 1 小时',
        say: '分母里的 x，是从哪儿来的呢？[road]180 千米的路，[old]原来每小时跑 x 千米；[new]修了高速，快了一半，[one]省下 1 小时。[eq]时间是路程除以速度，x 就掉进了分母。[mul]两边同乘 x，右边的 1 也要乘，[ans]得 x 等于 60。[chk]换别的速度，差得都不对；只有 60，3 小时变 2 小时。分母不是 0，放行！',
        draw(s) {
          const x = s.num(60, { min: 30, max: 120, step: 5, label: '原来的速度 $x$', fmt: (v) => `${Math.round(v)} 千米/时` });
          const X = 330;
          const U = 130;
          const n = (v) => String(+v.toFixed(2));
          const ta = () => 180 / x.v;
          const tb = () => 120 / x.v;
          const [A, B] = [96, 226];
          const HH = 84;
          s.at(0.1);
          s.group(s.label('原来', [215, A + HH / 2], { size: 42, c: 'orange' }), s.label('现在', [215, B + HH / 2], { size: 42, c: 'green' })).show(0.4);
          s.at('road');
          const cars = [s.icon('🚗', [130, A + HH / 2], { size: 62, flip: true }), s.icon('🚙', [130, B + HH / 2], { size: 62, flip: true })];
          s.group(cars).pop(0.4, { gap: 0.2 });
          const ra = s.rect(X, A, () => ta() * U, HH, { c: 'orange', fill: 0.42, w: 3, glow: 0 });
          const rb = s.rect(X, B, () => tb() * U, HH, { c: 'green', fill: 0.42, w: 3, glow: 0 });
          s.at('old');
          ra.draw(0.8);
          const la = s.tex('\\frac{180}{x}', () => [X + (ta() * U) / 2, A + HH / 2], { size: 52 });
          la.show(0.4, { delay: 0.6 });
          s.at('new');
          rb.draw(0.8);
          const lb = s.tex('\\frac{180}{1.5x}', () => [X + (tb() * U) / 2, B + HH / 2], { size: 52 });
          lb.show(0.4, { delay: 0.6 });
          s.at('one');
          const gap = s.rect(() => X + tb() * U, B, () => (ta() - tb()) * U, HH, { c: 'gold', w: 4, dash: true, fill: 0.12 });
          gap.show(0.4);
          gap.pulse(0.7, { by: 1.6 });
          const gl = s.label(() => (Math.abs(ta() - tb() - 1) < 0.01 ? '1 小时' : `${n(ta() - tb())} 小时`), () => [X + tb() * U + ((ta() - tb()) * U) / 2, B + HH + 34], { size: 38, c: 'gold' });
          gl.show();
          const at = [640, 425];
          const e1 = s.tex('\\p{a}{\\frac{\\orange{180}}{x}}\\p{m}{-}\\p{b}{\\frac{\\green{180}}{1.5x}}=\\p{c}{\\gold{1}}', at, { size: 64 });
          s.at('eq');
          e1.show();
          s.at('mul');
          const e2 = s.tex('\\p{a}{\\orange{180}}\\p{m}{-}\\p{b}{\\green{120}}=\\p{c}{\\gold{1}\\times x}', at, { size: 68 });
          e1.become(e2, 1);
          e2.part('c').pulse(0.8, { by: 1.3, delay: 1.2 });
          s.at('ans');
          const e3 = s.tex(() => `x=${Math.round(x.v)}`, at, { size: 84 });
          e2.hide(0.3);
          e3.show(0.4, { delay: 0.2 });
          s.at('chk');
          s.tex(() => `\\orange{${n(ta())}}-\\green{${n(tb())}}${Math.abs(ta() - tb() - 1) < 0.01 ? `=\\gold{1}` : `=${n(ta() - tb())}\\ne\\gold{1}`}`, [640, 550], { size: 62 }).show(0.4);
          x.to(40, 0.8);
          s.wait(1.1);
          x.to(120, 1.1);
          s.wait(1.5);
          x.to(60, 1);
          s.wait(1.4);
          s.group(ra, rb).pulse(0.7, { by: 2, gap: 0.6 });
        },
      },
      {
        title: '开了门，记得关',
        say: '别的方程，检验是好习惯；分式方程，检验是必须的一步。[open]去分母，是把门打开；[chk]检验，是把不该进来的，请回去，[shut]再把门锁好。[end1]开头那个 1，每一步都没算错，可它站的地方，本来就不许站人。',
        draw(s) {
          const op = s.num(0);
          const d = door(s, 460, 560, 300, 440, op);
          s.at(0);
          d.all.show(0.5);
          s.at('open');
          d.lock.hide(0.3);
          op.to(1, 1, { delay: 0.2 });
          const one = s.tex('\\red{1}', [620, 350], { size: 150 });
          one.show(0.3, { delay: 0.9 });
          one.to([1010, 360], 0.9, { delay: 1.1 });
          s.label('去分母', [270, 230], { size: 60, c: 'blue' }).pop(0.5);
          s.at('chk');
          s.label('检验', [270, 370], { size: 60, c: 'green' }).pop(0.5);
          const c = s.tex('(1-1)(1+1)=\\red{0}', [1020, 230], { size: 48 });
          c.show(0.4, { delay: 0.3 });
          one.to([620, 350], 0.9, { delay: 1.4 });
          s.at('shut', -0.3);
          one.hide(0.3, { delay: 0.6 });
          op.to(0, 0.8, { delay: 0.3 });
          d.lock.show(0.3, { delay: 1.1 });
          d.lock.pulse(0.8, { by: 1.35, delay: 1.3 });
          s.at('end1');
          s.label('分母 $=0$，不许站人', [1020, 480], { size: 44, c: 'red' }).show(0.5, { delay: 1 });
          d.leaf.pulse(0.8, { by: 1.8, delay: 2.6 });
          d.lock.pulse(0.8, { by: 1.25, delay: 3.4 });
        },
      },
    ],
  };
};
