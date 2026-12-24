// 乘法公式
// 核心画面：长方形切下一条，转个身塞到底下，差一角就是正方形；方块往外长出一圈，多的正是两条 ab 和一个角
export default ({ PI, range, lerp }) => {
  /** 一块 w×h（格）的板，中心在 c()（像素），转过 r() 弧度；grid 画出单位格线 */
  const plate = (s, w, h, c, r, u, o = {}) => {
    const at = (x, y) => {
      const [cx, cy] = c();
      const a = r();
      return [cx + (x * Math.cos(a) - y * Math.sin(a)) * u, cy + (x * Math.sin(a) + y * Math.cos(a)) * u];
    };
    const W = typeof w === 'function' ? w : () => w;
    const H = typeof h === 'function' ? h : () => h;
    const body = s.poly(() => [at(-W() / 2, -H() / 2), at(W() / 2, -H() / 2), at(W() / 2, H() / 2), at(-W() / 2, H() / 2)], { fill: 0.38, w: 4, ...o });
    if (!o.grid) return s.group(body);
    const g = { c: o.c, w: 1.5, op: 0.45, glow: 0 };
    return s.group(
      body,
      range(1, w).map((i) => s.line(() => at(i - w / 2, -h / 2), () => at(i - w / 2, h / 2), g)),
      range(1, h).map((i) => s.line(() => at(-w / 2, i - h / 2), () => at(w / 2, i - h / 2), g)),
    );
  };
  /** 从 A 绕过 B 到 C 的弧线 */
  const bend = (A, B, C, t) => [0, 1].map((i) => (1 - t) * (1 - t) * A[i] + 2 * t * (1 - t) * B[i] + t * t * C[i]);

  return {
    scenes: [
      {
        title: '张口就来',
        say: '98 乘 102，有人张口就来：[ans]9996。[small]先看个小的，12 乘 8。[cut]右边切下宽 2 的一条，[turn]转个身，塞到底下。[corner]差一点就是边长 10 的正方形，只缺一角，2 乘 2。[so]100 减 4，96。[big]98 乘 102 也是这样：[r]10000 减 4。',
        draw(s) {
          const u = 40;
          const O = [150, 100];
          const px = (p) => [O[0] + p[0] * u, O[1] + p[1] * u];
          const h = s.tex('98\\times102', [420, 270], { size: 130 });
          s.at(0).group(h).show();
          s.at('ans', -0.1);
          const h2 = s.tex('=9996', [870, 270], { size: 130, c: 'gold' });
          h2.pop();
          s.at('small', -0.2).group(h, h2).hide(0.3);
          const t = s.num(0);
          const main = plate(s, 10, 8, () => px([5, 4]), () => 0, u, { c: 'blue', grid: true });
          const strip = plate(s, 2, 8, () => px(bend([11, 4], [14, 12], [4, 9], t.v)), () => (t.v * PI) / 2, u, { c: 'green', grid: true });
          s.at('small', 0.2);
          s.group(main, strip).show(0.4);
          const l12 = s.brace(px([0, 0]), px([12, 0]), { side: 1, c: 'ink', label: '12', lab: { size: 44 } });
          const l8 = s.label('8', px([-0.8, 4]), { size: 44 });
          s.group(l12, l8).show(0.4, { delay: 0.3 });
          s.at('cut', 0.3);
          const knife = s.line(px([10, -0.6]), px([10, 8.6]), { c: 'ink', w: 6 });
          knife.draw(0.5);
          s.at('turn', -0.1);
          s.group(knife, l12, l8).hide(0.3);
          t.to(1, 1.5);
          s.at('corner', 0.3);
          const l10 = s.brace(px([0, 0]), px([10, 0]), { side: 1, c: 'ink', label: '10', lab: { size: 44 } });
          const l10b = s.label('10', px([-0.9, 5]), { size: 44 });
          s.group(l10, l10b).show(0.4);
          s.at('corner', 2);
          const miss = s.rect(...px([8, 8]), 2 * u, 2 * u, { c: 'pink', w: 5, dash: true, fill: 0.1 });
          miss.draw(0.5);
          s.tex('2\\times2', px([9, 10.8]), { size: 46, c: 'pink' }).show(0.4, { delay: 0.3 });
          s.at('so', -0.1);
          s.tex('12\\times8=10^2-\\pink{2^2}=96', [935, 200], { size: 54 }).write(1);
          s.at('big', 0.2);
          s.tex('102\\times98', [935, 340], { size: 68 }).show();
          s.at('r', -0.2);
          s.tex('=100^2-\\pink{2^2}=9996', [935, 440], { size: 60 }).write(1);
        },
      },
      {
        title: '剪一刀，接一下',
        say: '换成字母，倒着放。边长 a 的正方形，[hole]挖掉一角，b 的平方。[cut]横着剪一刀，[turn]下面这条转上去，接在右边。[long]长是 a 加 b，[wide]宽是 a 减 b。[eq]面积没变，这就是平方差公式。[slide]角挖大挖小，都能拼得严丝合缝。再换一个：a 加 b 的平方，等于 a 方加 b 方吗？',
        draw(s) {
          const b = s.num(3, { min: 1, max: 7, step: 1, label: '$b$', fmt: (v) => `${+v.toFixed(1)}` });
          const a = 8;
          const u = 44;
          const O = [200, 120];
          const px = (x, y) => [O[0] + x * u, O[1] + y * u];
          const t = s.num(0);
          const n = () => Math.round(b.v * 10) / 10;
          const r2 = (v) => +v.toFixed(2);
          const box = s.rect(...px(0, 0), a * u, a * u, { c: 'dim', w: 3, dash: true });
          const top = plate(s, a, () => a - b.v, () => px(a / 2, (a - b.v) / 2), () => 0, u, { c: 'blue' });
          const low = plate(s, () => a - b.v, () => b.v, () => px(...bend([(a - b.v) / 2, a - b.v / 2], [a + 4, a + 2.5], [a + b.v / 2, (a - b.v) / 2], t.v)), () => (-t.v * PI) / 2, u, { c: 'green' });
          const hole = s.rect(() => px(a - b.v, 0)[0], () => px(0, a - b.v)[1], () => b.v * u, () => b.v * u, { c: 'pink', fill: 0.45, w: 4 });
          const full = s.rect(...px(0, 0), a * u, a * u, { c: 'blue', fill: 0.38, w: 4 });
          s.at(0.2);
          full.draw(0.8);
          const la = s.tex('a', px(-0.7, a / 2), { size: 52 });
          la.show(0.4, { delay: 0.4 });
          s.at('hole');
          s.group(box, top, low).show(0.05);
          full.hide(0.1);
          hole.show(0.4);
          const lb = [s.tex('b', () => px(a - b.v / 2, a + 0.6), { size: 50, c: 'pink' }), s.tex('b', () => px(a + 0.5, a - b.v / 2), { size: 50, c: 'pink' })];
          s.group(lb).show();
          s.at('hole', 1.3);
          hole.move([170, 0], 0.7, { ease: 'in' });
          hole.hide(0.4, { delay: 0.5 });
          s.at('cut', 0.1);
          const knife = s.line(() => px(-0.4, a - b.v), () => px(a + 0.4, a - b.v), { c: 'ink', w: 6 });
          knife.draw(0.5);
          s.at('turn');
          s.group(knife, lb, la).hide(0.3);
          t.to(1, 1.6);
          s.at('long');
          s.brace(() => px(0, 0), () => px(a + b.v, 0), { side: 1, c: 'gold', label: '$a+b$', lab: { size: 46 } }).draw(0.5);
          s.at('wide');
          s.brace(() => px(0, 0), () => px(0, a - b.v), { side: -1, c: 'gold' }).draw(0.5);
          s.tex('a-b', () => px(-2.2, (a - b.v) / 2), { size: 46, c: 'gold' }).show();
          s.at('eq');
          s.tex('a^2-b^2=(a+b)(a-b)', [520, 575], { size: 72 }).write(1.3);
          s.at('slide', -0.1);
          s.tex(() => `8^2-${n()}^2=${r2(64 - n() * n())}`, [1020, 400], { size: 50 }).show();
          s.tex(() => `${r2(8 + n())}\\times${r2(8 - n())}=${r2(64 - n() * n())}`, [1020, 475], { size: 50, c: 'gold' }).show();
          b.to(6, 1.3);
          s.wait(1.5);
          b.to(2, 1.3);
          s.wait(1.5);
          b.to(3, 0.7);
        },
        ask: { q: '拿 $a=3,\\ b=2$ 试一试：$(a+b)^2$ 和 $a^2+b^2$ 一样大吗？', options: ['一样大', '$a^2+b^2$ 小了', '$a^2+b^2$ 大了'], answer: 1, why: '$5^2=25$，可是 $3^2+2^2=13$，差了 12。这 12 跑到哪儿去了？' },
      },
      {
        title: '丢掉的两条地',
        say: '5 的平方，摆成 25 颗。[nine]3 的平方是这 9 颗，[four]2 的平方是那 4 颗，[gap]空着的，正是两块 3 乘 2。[grow]换成字母：边长 a 的方块，往外长出 b，[s1]右边多一条 {$ab$|a b}，[s2]下面多一条 {$ab$|a b}，[s3]角上还有一个 b 方。[eq]所以中间要加 {$2ab$|2 a b}。[miss]漏掉它，就丢了两条地。',
        draw(s) {
          const dots = s.swarm(25, { r: 24, c: 'faint', layout: (i) => [130 + (i % 5) * 72, 140 + Math.floor(i / 5) * 72] });
          const X = (i) => i % 5;
          const Y = (i) => Math.floor(i / 5);
          const nine = (i) => X(i) < 3 && Y(i) < 3;
          const four = (i) => X(i) > 2 && Y(i) > 2;
          s.at(0);
          dots.pour(0.9);
          s.at('nine');
          dots.paintOnly(nine, 'blue', 0.4);
          s.at('four');
          dots.paintOnly(four, 'gold', 0.4);
          s.at('gap', 0.2);
          dots.paintOnly((i) => !nine(i) && !four(i), 'pink', 0.4);
          const g = [s.rect(130 + 3 * 72 - 34, 106, 140, 212, { c: 'pink', w: 4 }), s.rect(96, 140 + 3 * 72 - 34, 212, 140, { c: 'pink', w: 4 })];
          s.group(g).draw(0.6);
          s.tex('25=9+4+\\pink{12}', [275, 520], { size: 50 }).show(0.4, { delay: 0.8 });
          const a = 5;
          const b = s.num(0, { min: 0, max: 3, step: 0.5, label: '$b$', fmt: (v) => `${+v.toFixed(1)}` });
          const u = 50;
          const O = [640, 100];
          const gap = 5;
          const e = () => (b.v > 0.02 ? gap : 0);
          const R = {
            a: s.rect(O[0], O[1], a * u, a * u, { c: 'blue', fill: 0.4, w: 4 }),
            r: s.rect(() => O[0] + a * u + e(), O[1], () => b.v * u, a * u, { c: 'pink', fill: 0.4, w: 4 }),
            d: s.rect(O[0], () => O[1] + a * u + e(), a * u, () => b.v * u, { c: 'pink', fill: 0.4, w: 4 }),
            c: s.rect(() => O[0] + a * u + e(), () => O[1] + a * u + e(), () => b.v * u, () => b.v * u, { c: 'gold', fill: 0.4, w: 4 }),
          };
          const mid = 0.9;
          const vis = (t) => () => (b.v < mid ? '\\,' : t);
          const L = {
            a: s.tex('a^2', [O[0] + 125, O[1] + 125], { size: 60 }),
            r: s.tex(vis('ab'), () => [O[0] + a * u + e() + (b.v * u) / 2, O[1] + 125], { size: 42 }),
            d: s.tex(vis('ab'), () => [O[0] + 125, O[1] + a * u + e() + (b.v * u) / 2], { size: 42 }),
            c: s.tex(vis('b^2'), () => [O[0] + a * u + e() + (b.v * u) / 2, O[1] + a * u + e() + (b.v * u) / 2], { size: 42 }),
          };
          const top = [s.tex('a', [O[0] + 125, O[1] - 36], { size: 46 }), s.tex(vis('b'), () => [O[0] + a * u + e() + (b.v * u) / 2, O[1] - 36], { size: 46 })];
          s.at('grow', -0.1);
          R.a.pop(0.5);
          s.group(L.a, top[0]).show();
          s.at('grow', 1.9);
          s.group(R.r, R.d, R.c).show(0.1);
          b.to(2, 1.2);
          top[1].show(0.4, { delay: 0.7 });
          ['s1', 's2', 's3'].forEach((m, i) => {
            const k = 'rdc'[i];
            s.at(m, 0.2);
            L[k].pop(0.4);
            R[k].pulse(0.7, { by: 2 });
          });
          s.at('eq', -0.2);
          const f = s.tex('(a+b)^2=\\blue{a^2}+\\p{m}{\\pink{2ab}}+\\gold{b^2}', [860, 575], { size: 64 });
          f.write(1.2);
          s.at('miss');
          s.group(R.r, R.d, L.r, L.d).dim(0.15, 0.4);
          s.at('miss', 1.7);
          s.group(R.r, R.d, L.r, L.d).undim(0.3);
          f.part('m').pulse(0.9, { by: 1.35 });
        },
      },
      {
        title: '不够切，先补一块',
        say: '减号的呢？[a]边长 a 的方块，[r]右边切走一条 {$ab$|a b}。[b]下面也要切走一条 {$ab$|a b}，可角没了，不够长。[back]那就先补上一块 b 方，[go]再整条切走。[left]剩下的，正是 a 减 b 的平方。[eq]减两次，补一次。[check]拿 5 减 2 试试：25 减 20 加 4，等于 9。',
        draw(s) {
          const u = 58;
          const O = [170, 90];
          const px = (x, y) => [O[0] + x * u, O[1] + y * u];
          const r = s.num(0);
          const d = s.num(0);
          const k = s.num(1);
          const core = plate(s, 3, 3, () => px(1.5, 1.5), () => 0, u, { c: 'blue', grid: true });
          const right = plate(s, 2, 5, () => px(4 + r.v * 2.1, 2.5), () => 0, u, { c: 'pink', grid: true });
          const down = plate(s, 3, 2, () => px(1.5, 4 + d.v * 1), () => 0, u, { c: 'pink', grid: true });
          const fill = plate(s, 2, 2, () => px(4 + k.v * 3, 4 + k.v * 2.2 + d.v * 1), () => 0, u, { c: 'gold', grid: true });
          const full = plate(s, 5, 5, () => px(2.5, 2.5), () => 0, u, { c: 'blue', grid: true });
          s.at(0);
          full.show(0.5);
          s.at('a', -0.2);
          const la = s.brace(px(0, 0), px(5, 0), { side: 1, c: 'ink', label: '$a$', lab: { size: 46 } });
          la.draw(0.5);
          s.at('r', -0.1);
          s.group(core, down, right).show(0.2);
          full.hide(0.3, { delay: 0.1 });
          la.hide(0.3, { delay: 0.3 });
          r.to(1, 1, { delay: 0.4 });
          s.tex('ab', px(6.1, 2.5), { size: 50 }).show(0.4, { delay: 1.2 });
          s.at('b', 0.5);
          const need = s.rect(...px(0, 3), 5 * u, 2 * u, { c: 'pink', w: 6, dash: true });
          need.draw(0.8);
          s.at('b', 2.2);
          const no = s.label('缺', px(4, 4), { size: 50, c: 'pink' });
          no.pop();
          s.at('back');
          no.hide(0.2);
          fill.show(0.3);
          k.to(0, 1);
          const lb = s.tex('b^2', () => px(4 + k.v * 3, 4 + k.v * 2.2 + d.v), { size: 48 });
          lb.show(0.3);
          s.at('go', 0.1);
          need.hide(0.3);
          d.to(1, 0.9);
          s.brace(px(0, 6), px(5, 6), { side: -1, c: 'pink', label: '$ab$', lab: { size: 50 } }).draw(0.5, { delay: 0.8 });
          s.at('left', 0.1);
          core.pulse(0.8, { by: 1.8 });
          s.tex('(a-b)^2', px(1.5, 1.5), { size: 44 }).show();
          s.at('eq', -0.2);
          const f = s.tex('(a-b)^2=\\blue{a^2}\\pink{-2ab}\\gold{+b^2}', [925, 200], { size: 56 });
          f.write(1.4);
          s.at('check', 0.4);
          s.tex('(5-2)^2=\\blue{25}\\pink{-20}\\gold{+4}=9', [925, 330], { size: 50 }).write(1.6);
        },
        ask: { q: '$a+b=5$，$ab=3$，$(a-b)^2$ 等于几？', options: ['19', '13', '要先解出 $a$ 和 $b$'], answer: 1, why: '不用求出 $a$ 和 $b$。把两个公式画进同一张图，答案就露出来了。' },
      },
      {
        title: '中间的洞',
        say: '四块一样的长方形，[w]长 a，宽 b，围成一圈。[out]外圈是 a 加 b 的平方，[in]中间的洞，边长刚好是 a 减 b。[diff]里外只差四块 {$ab$|a b}。[know]a 加 b 是 5，外圈就是 25；[four]四块 {$ab$|a b} 是 12，[ans]洞里剩下 13。[sum]要算 a 方加 b 方，就只减两块 {$ab$|a b}，得 19。',
        draw(s) {
          const S = 5;
          const bb = (5 - Math.sqrt(13)) / 2;
          const aa = S - bb;
          const u = 80;
          const O = [150, 120];
          const px = (x, y) => [O[0] + x * u, O[1] + y * u];
          const defs = [
            [0, 0, aa, bb, -1.6, 0],
            [aa, 0, bb, aa, 0, -1.2],
            [bb, aa, aa, bb, 1.6, 0],
            [0, bb, bb, aa, 0, 1],
          ];
          const R = defs.map(([x, y, w, h, dx, dy], i) => {
            const t = s.num(1);
            const r = s.rect(() => px(x + dx * t.v, 0)[0], () => px(0, y + dy * t.v)[1], w * u, h * u, { c: ['pink', 'orange', 'pink', 'orange'][i], fill: 0.4, w: 4 });
            const l = s.tex('ab', () => px(x + dx * t.v + w / 2, y + dy * t.v + h / 2), { size: 38 });
            return { r, l, t };
          });
          s.at(0.1);
          s.stagger(R, 0.35, (q) => {
            q.r.show(0.4);
            q.l.show(0.4);
            q.t.to(0, 0.9);
          });
          s.at('w', 0.2);
          const la = s.tex('a', px(aa / 2, -0.4), { size: 48 });
          const lb = s.tex('b', px(-0.4, bb / 2), { size: 48 });
          s.group(la, lb).show(0.4, { gap: 0.5 });
          s.at('out', 0.1);
          s.group(la, lb).hide(0.3);
          const outer = s.rect(...px(0, 0), S * u, S * u, { c: 'ink', w: 8 });
          outer.draw(1);
          s.brace(px(0, 0), px(S, 0), { side: 1, c: 'ink', label: '$a+b$', lab: { size: 46 } }).draw(0.6);
          s.at('in', 0.1);
          const hole = s.rect(...px(bb, bb), (aa - bb) * u, (aa - bb) * u, { c: 'green', fill: 0.3, w: 5 });
          hole.show();
          hole.pulse(0.8, { by: 1.8, delay: 0.3 });
          const hl = s.tex('(a-b)^2', px(S / 2, S / 2), { size: 56, c: 'green' });
          hl.show(0.4, { delay: 1.2 });
          s.at('diff', -0.1);
          s.tex('(a+b)^2-\\green{(a-b)^2}=\\pink{4ab}', [920, 170], { size: 56 }).write(1.2);
          s.at('know', 0.6);
          const n = [s.tex('25', [745, 300], { size: 88 }), s.tex('-\\pink{12}', [900, 300], { size: 88 }), s.tex('=\\green{13}', [1100, 300], { size: 88 })];
          n[0].pop();
          outer.pulse(0.8, { by: 1.5 });
          s.at('four', 0.5);
          n[1].pop();
          s.group(R.map((q) => q.r)).pulse(0.7, { by: 1.7, gap: 0.15 });
          s.at('ans');
          n[2].pop();
          hole.pulse(0.8, { by: 1.8 });
          s.at('sum', 0.4);
          s.tex('a^2+b^2=(a+b)^2-2ab', [920, 440], { size: 56 }).write(1.1);
          s.at('sum', 2.6);
          s.tex('=25-6=19', [920, 525], { size: 56 }).show();
        },
      },
      {
        title: '画个正方形',
        say: '最后考考你：[t]2023 的平方，减 2022 乘 2024，要按计算器吗？[p]把多出来的那一条转到底下，[e]只差 1 乘 1 的一角。答案就是 1。[last]公式记不清的时候，画个正方形，切一刀、补一块，它自己会告诉你。',
        draw(s) {
          const f = s.tex('2023^2-2022\\times2024', [930, 180], { size: 58 });
          s.at('t', -0.4);
          f.show();
          const O = [150, 120];
          const N = 370;
          const w = 34;
          const t = s.num(0);
          const main = plate(s, N, N - w, () => [O[0] + N / 2, O[1] + (N - w) / 2], () => 0, 1, { c: 'blue' });
          const strip = plate(s, w, N - w, () => bend([O[0] + N + w / 2, O[1] + (N - w) / 2], [O[0] + N + 130, O[1] + N + 90], [O[0] + (N - w) / 2, O[1] + N - w / 2], t.v), () => (t.v * PI) / 2, 1, { c: 'green' });
          s.at('t', 0.8);
          s.group(main, strip).show();
          const l1 = s.label('2024', [O[0] + (N + w) / 2, O[1] - 38], { size: 44 });
          const l2 = s.label('2022', [O[0] - 66, O[1] + (N - w) / 2], { size: 44 });
          s.group(l1, l2).show();
          s.at('p', 0.6);
          s.group(l1, l2).hide(0.3);
          t.to(1, 1.6);
          const l3 = s.label('2023', [O[0] + N / 2, O[1] - 38], { size: 44 });
          const l4 = s.label('2023', [O[0] - 66, O[1] + N / 2], { size: 44 });
          s.group(l3, l4).show(0.4, { delay: 1.5 });
          s.at('e');
          const c = s.rect(O[0] + N - w, O[1] + N - w, w, w, { c: 'pink', fill: 0.6, w: 4 });
          c.pop();
          s.tex('1\\times1', [O[0] + N - w / 2, O[1] + N + 40], { size: 44, c: 'pink' }).show(0.4, { delay: 0.3 });
          s.at('e', 1.7);
          s.tex('=1', [930, 290], { size: 90, c: 'gold' }).pop();
          s.at('last', 0.8);
          s.tex('(a+b)(a-b)=a^2-b^2', [930, 430], { size: 50 }).show();
          s.at('last', 2);
          s.tex('(a\\pm b)^2=a^2\\pm2ab+b^2', [930, 515], { size: 50 }).show();
        },
      },
    ],
  };
};
