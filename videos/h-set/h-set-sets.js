// 集合及其运算
// 核心画面：25 张表加 18 张表发给 40 个人，多出 3 张；拖动重叠处的人数，圈里圈外的人跟着换位置，并集始终等于 43 减去重叠
export default ({ PI, range, lerp, clamp }) => {
  // 两个圈，和圈里圈外能站人的位置
  const CA = [330, 292];
  const CB = [548, 292];
  const RA = 212;
  const RB = 196;
  const far = (p, c) => Math.hypot(p[0] - c[0], p[1] - c[1]);
  const spots = [];
  for (let j = -6; j <= 6; j++) for (let i = -12; i <= 14; i++) spots.push([448 + (i + (j % 2 ? 0.5 : 0)) * 45, 292 + j * 41]);
  const inA = (p, m) => far(p, CA) < RA - m;
  const inB = (p, m) => far(p, CB) < RB - m;
  const outA = (p, m) => far(p, CA) > RA + m;
  const outB = (p, m) => far(p, CB) > RB + m;
  const near = (list, c, n) => list.sort((a, b) => far(a, c) - far(b, c)).slice(0, n);
  const LENS = near(spots.filter((p) => inA(p, 19) && inB(p, 19)), [441, 292], 18);
  const ONLYA = near(spots.filter((p) => inA(p, 22) && outB(p, 19)), [235, 292], 22).sort((a, b) => b[0] - a[0]);
  const ONLYB = near(spots.filter((p) => inB(p, 22) && outA(p, 19)), [650, 292], 15).sort((a, b) => b[0] - a[0]);
  const OUT = range(15).map((i) => [108 + i * 47, 578]);
  /** 重叠 k 人时，第 i 个学生在哪一块、站在哪里。前 25 人参加数学 */
  const where = (i, k) => {
    if (i < k) return ['ab', LENS[i]];
    if (i < 25) return ['a', ONLYA[i - 3]];
    const q = i - 25;
    return q < 18 - k ? ['b', ONLYB[q]] : ['', OUT[14 - q]];
  };
  /** 全班 40 个人：左半边金色是数学的牌子，右半边蓝色是物理的牌子 */
  const crowd = (s, k) => s.custom((ctx, { p, c }) => {
    const v = clamp(k(), 3, 18);
    const lo = Math.floor(v + 1e-6);
    const f = v - lo;
    range(40).forEach((i) => {
      if (i / 40 >= p) return;
      const [z0, a] = where(i, lo);
      const [z1, b] = where(i, Math.min(18, lo + 1));
      const e = f < 0.5 ? 2 * f * f : 1 - 2 * (1 - f) ** 2;
      const x = lerp(a[0], b[0], e);
      const y = lerp(a[1], b[1], e);
      const z = f < 0.5 ? z0 : z1;
      const r = 14;
      ctx.fillStyle = c('dim', 0.45);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
      for (const [name, col, from] of [['a', 'gold', PI / 2], ['b', 'blue', -PI / 2]]) {
        if (!z.includes(name)) continue;
        ctx.fillStyle = c(col);
        ctx.beginPath();
        if (z === 'ab') ctx.arc(x, y, r, from, from + PI);
        else ctx.arc(x, y, r, 0, 7);
        ctx.fill();
      }
    });
  });
  /** 圆弧上的点，屏幕角度 */
  const arc = (c, r, a0, a1) => range(49).map((i) => [c[0] + r * Math.cos(lerp(a0, a1, i / 48)), c[1] + r * Math.sin(lerp(a0, a1, i / 48))]);
  const D = CB[0] - CA[0];
  const x0 = (D * D + RA * RA - RB * RB) / (2 * D);
  const ta = Math.acos(x0 / RA);
  const tb = Math.acos((D - x0) / RB);
  const lens = [...arc(CA, RA, -ta, ta), ...arc(CB, RB, PI - tb, PI + tb)];
  const union = [...arc(CA, RA, ta, 2 * PI - ta), ...arc(CB, RB, -(PI - tb), PI - tb)];
  const rings = (s) => [s.circle(CA, RA, { c: 'gold', w: 5 }), s.circle(CB, RB, { c: 'blue', w: 5 })];
  const room = (s) => s.rect(56, 36, 764, 592, { c: 'dim', w: 3, fill: 0.05, glow: 0 });
  const num = (v) => String(+v.toFixed(1)).replace('-', '−');

  return {
    scenes: [
      {
        title: '多出来的 3 张',
        say: '一个班 40 个人。[math]数学小组收到 25 张报名表，[phy]物理小组收到 18 张，[sum]一共 43 张。[seat]现在给每个人发一张，[left]居然还多出 3 张！没有人乱填，也没有外班的人。[q]多出来的这几张，是从哪儿来的？',
        draw(s) {
          const seat = (i) => [128 + (i % 8) * 64, 190 + Math.floor(i / 8) * 76];
          const kids = s.swarm(40, { r: 17, c: 'dim', layout: seat });
          s.at(0.2);
          kids.pour(1.3);
          s.label('全班 **40** 人', [352, 100], { size: 44 }).show(0.5, { delay: 0.3 });
          const home = (i) => (i < 25 ? [716 + (i % 9) * 56, 180 + Math.floor(i / 9) * 52] : [716 + ((i - 25) % 9) * 56, 428 + Math.floor((i - 25) / 9) * 52]);
          const card = s.swarm(43, { r: 19, c: 'gold', shape: 'square', layout: home });
          card.paintOnly((i) => i >= 25, 'blue', 0);
          card.fadeOnly(null, 0, 0);
          card.show(0.01);
          s.at('math');
          const l1 = s.label('数学 **25** 张', [940, 112], { size: 40, c: 'gold' });
          l1.show();
          card.fadeOnly((i) => i < 25, 1, 0.2, { gap: 0.05 });
          s.at('phy');
          const l2 = s.label('物理 **18** 张', [940, 360], { size: 40, c: 'blue' });
          l2.show();
          card.fadeOnly((i) => i >= 25, 1, 0.2, { gap: 0.03 });
          s.at('sum');
          const eq = s.tex('\\gold{25}+\\blue{18}=43', [940, 585], { size: 58 });
          eq.write(1);
          s.at('seat');
          s.group(l1, l2).hide(0.4, { gap: 0.8 });
          card.arrange((i) => (i < 40 ? seat(i) : [884 + (i - 40) * 56, 300]), 0.9, { gap: 0.045 });
          s.at('left', 0.6);
          s.circle([940, 300], 108, { c: 'red', w: 5 }).draw(0.8);
          eq.pulse(0.8, { by: 1.2 });
          s.at('q');
          s.label('?', [1130, 300], { size: 110, c: 'red', weight: 700 }).pop();
          card.pulse(0.8, { by: 1.12, delay: 0.7 });
        },
        ask: { q: '只凭这几个数，你能断定什么？', options: ['统计一定出了错', '正好有 3 个人两个小组都报了', '至少有 3 个人两个小组都报了'], answer: 2, why: '43 张表发给 40 个人，至少有 3 张是重复的。可也许有人一个都没报，那重复的就更多，所以只能说“至少”。' },
      },
      {
        title: '画两个圈',
        say: '把参加数学小组的人圈起来，[a]这个整体就是一个集合，叫 A；[b]参加物理小组的，圈成集合 B。[both]重叠的地方，站着两边都报了的人，叫做交集。[tag]他们身上有两张牌子，所以被数了两遍。[union]只要进了一个圈就算数，合起来叫并集。[comp]两个圈外面的，就是并集的补集。',
        draw(s) {
          s.at(0);
          room(s).show(0.4);
          const [ra, rb] = rings(s);
          const zone = s.poly(lens, { c: 'green', w: 5, fill: 0.3 });
          const all = s.poly(union, { c: 'green', w: 8, fill: 0.1 });
          s.at(0.2);
          crowd(s, () => 8).draw(1.4);
          s.label('全班', [104, 64], { size: 32, c: 'dim' }).show();
          s.at('a', -0.6);
          ra.draw(1);
          const la = s.tex('A', [126, 128], { size: 60, c: 'gold' });
          la.pop(0.5, { delay: 0.7 });
          s.at('b');
          rb.draw(1);
          const lb = s.tex('B', [754, 128], { size: 60, c: 'blue' });
          lb.pop(0.5, { delay: 0.7 });
          const X = 1040;
          s.at('both');
          zone.show(0.5);
          zone.pulse(0.8, { by: 1.8 });
          const t1 = s.tex('A\\cap B', [X, 140], { size: 72, c: 'green' });
          const n1 = s.label('两边都在', [X, 212], { size: 36, c: 'dim' });
          s.group(t1, n1).show(0.5, { gap: 0.3 });
          s.at('tag');
          const [lx, ly] = LENS[0];
          s.circle([lx, ly], 24, { c: 'ink', w: 4 }).draw(0.6);
          const tags = [s.label('数学', [938, 300], { size: 36, c: 'gold' }), s.label('物理', [1142, 300], { size: 36, c: 'blue' })];
          const half = [s.sector([X, 300], 34, PI / 2, PI * 1.5, { c: 'gold', fill: 1, w: 0 }), s.sector([X, 300], 34, -PI / 2, PI / 2, { c: 'blue', fill: 1, w: 0 })];
          s.group(half).pop(0.4, { delay: 0.3 });
          s.group(tags).pop(0.4, { gap: 0.6, delay: 0.5 });
          s.at('union');
          zone.hide(0.4);
          s.group(t1, n1, tags, half).dim(0.35);
          all.draw(1.6);
          s.group(s.tex('A\\cup B', [X, 392], { size: 72, c: 'green' }), s.label('至少在一个里', [X, 464], { size: 36, c: 'dim' })).show(0.5, { gap: 0.3 });
          s.at('comp');
          s.rect(84, 548, 292, 60, { c: 'pink', w: 5 }).draw(0.8);
          s.label('圈外：补集', [X, 578], { size: 42, c: 'pink' }).show(0.5, { delay: 0.3 });
        },
      },
      {
        title: '重叠的减一次',
        say: '算算看。[plus]25 加 18，重叠的 8 个人数了两遍，[minus]减掉一遍，剩 35，还有 5 个人谁也没报。[more]重叠的人变多，并集就变小。[sub]到 18 的时候，B 里的人全在 A 里，这时说 B 是 A 的子集。[less]往回拖，最少只能到 3，再少，全班就站不下了。',
        draw(s) {
          const k = s.num(8, { min: 3, max: 18, step: 1, label: '两个都报的人数', fmt: (v) => String(Math.round(v)) });
          const n = () => Math.round(k.v);
          s.at(0);
          room(s).show(0.3);
          s.group(rings(s)).show(0.3);
          crowd(s, () => k.v).show(0.4);
          s.group(s.tex('A', [126, 128], { size: 60, c: 'gold' }), s.tex('B', [754, 128], { size: 60, c: 'blue' })).show(0.4);
          const X = 1040;
          s.at(0.8);
          s.label(() => `重叠 **${n()}** 人`, [X, 96], { size: 42, c: 'green' }).show();
          s.at('plus');
          const e1 = s.tex('\\gold{25}+\\blue{18}', [X, 220], { size: 62 });
          e1.show();
          s.at('minus');
          const e2 = s.tex(() => `-\\,\\green{${n()}}=${43 - n()}`, [X, 300], { size: 62 });
          e2.show();
          s.label('并集的人数', [X, 366], { size: 32, c: 'dim' }).show();
          s.at('minus', 2);
          s.label(() => `圈外 **${n() - 3}** 人`, [X, 566], { size: 42, c: 'pink' }).show();
          s.at('more');
          k.to(13, 2.2, { ease: 'lin' });
          s.at('sub', -0.6);
          k.to(18, 1.6, { ease: 'lin' });
          const sub = s.tex(() => (n() === 18 ? 'B\\subseteq A' : 'B\\not\\subseteq A'), [X, 466], { size: 62, c: 'gold' });
          s.at('sub', 1.4);
          sub.pop();
          s.at('less');
          k.to(3, 3, { ease: 'lin' });
          e2.pulse(0.8, { by: 1.15, delay: 3.1 });
        },
      },
      {
        title: '缩没了的 B',
        say: '集合也可以是一段数。[A]A 从负 2 到 5；[B]B 的左端是 m 加 1，右端是 2m 减 1。要让 B 装进 A，m 能取多少？[big]m 太大，右端就戳出去了，[three]退到 3，刚好不出界。[small]再往小拖，B 越来越短，[pt]到 2，缩成一个点，[gone]再小，左端反而跑到了右端的右边，一个数也不剩，B 成了空集。',
        draw(s) {
          const L = s.numline({ x: [-3, 8], at: [130, 400, 1000], step: 1 });
          const m = s.num(2.6, { min: 0, max: 4.4, step: 0.1, label: '$m$', fmt: num });
          s.at(0);
          L.draw(0.8);
          s.at('A');
          L.interval(-2, 5, { c: 'gold', dy: 34 }).draw(1);
          L.label('$A$', [-2, 34], { dir: 'left', size: 50, c: 'gold', gap: 22 }).show();
          const l = () => m.v + 1;
          const r = () => 2 * m.v - 1;
          const ok = () => r() >= l() - 1e-6;
          const Y = 130;
          const bar = L.line(() => [l(), Y], () => [ok() ? r() : l(), Y], { c: 'blue', w: 14 });
          L.path(() => (ok() && r() > 5.001 ? [[Math.max(5, l()), Y], [r(), Y]] : [null, null]), { c: 'red', w: 16 }).show(0.1, { delay: 1.4 });
          const mk = (x, side) => L.path(() => {
            const w = 0.18 * side;
            return [[x() + w, Y + 30], [x(), Y + 30], [x(), Y - 30], [x() + w, Y - 30]];
          }, { c: 'blue', w: 6 });
          const ends = [mk(l, 1), mk(r, -1)];
          s.at('B');
          s.group(ends).show(0.4, { gap: 0.9 });
          bar.show(0.5, { delay: 1.4 });
          const drop = [L.line(() => [l(), 0], () => [l(), Y - 34], { c: 'blue', w: 2.5, dash: true }), L.line(() => [r(), 0], () => [r(), Y - 34], { c: 'blue', w: 2.5, dash: true })];
          s.group(drop).show(0.4, { gap: 0.9 });
          const tl = L.label(() => `左端 $m+1=${num(l())}$`, [0, 268], { size: 40, c: 'blue' });
          const tr = L.label(() => `右端 $2m-1=${num(r())}$`, [5, 268], { size: 40, c: 'blue' });
          s.group(tl, tr).show(0.4, { gap: 0.9 });
          s.label(() => `$m=${num(m.v)}$`, [640, 66], { size: 56 }).show(0.4, { delay: 0.4 });
          const st = s.label(() => (!ok() ? '$B=\\varnothing$' : r() > 5.001 ? '出界了' : '$B\\subseteq A$'), [640, 552], { size: 62 });
          s.at('big');
          m.to(4, 1.6);
          st.pop(0.5, { delay: 1 });
          s.at('three', -0.3);
          m.to(3, 1.2);
          st.pulse(0.8, { by: 1.2, delay: 1.3 });
          s.at('small');
          m.to(2, Math.max(1.5, s.span('small', 'pt')));
          s.at('pt');
          s.group(ends).pulse(0.8, { by: 1.8 });
          s.at('gone');
          m.to(0.6, 2.6);
          st.pulse(0.9, { by: 1.25, delay: 2 });
        },
        ask: { q: 'B 变成了空集。它还算 A 的子集吗？', options: ['不算，里面什么都没有，谈不上装进去', '算，照样是 A 的子集'], answer: 1, why: '反过来想：要说 B 不是 A 的子集，得找出一个在 B 里、却不在 A 里的数。你找得到吗？' },
      },
      {
        title: '空集也算',
        say: '算。子集是说，[each]B 里的每个数都在 A 里。B 里一个数也没有，[no]自然挑不出毛病。所以，空集是任何集合的子集。[left]m 小于 2 全都可以，[right]再接上 2 到 3，答案是 m 小于等于 3。[miss]要是忘了空集，左边这一大段就全丢了。',
        draw(s) {
          const N = s.numline({ x: [-3, 6], at: [130, 476, 1000], step: 1 });
          const m = s.num(0, { min: -2.6, max: 5, step: 0.1, label: '$m$', fmt: num });
          s.at(0).cam(640, 232, 1.4, 0.01);
          s.at(0.1);
          const def = s.tex('\\varnothing\\subseteq A', [640, 150], { size: 110 });
          def.pop();
          s.at('each');
          def.move([0, -40], 0.8);
          const box = s.rect(400, 208, 480, 116, { c: 'gold', w: 5, fill: 0.08 });
          box.draw(0.9);
          s.label('$A$', [360, 266], { size: 48, c: 'gold' }).show();
          const dots = s.swarm(8, { r: 11, c: 'gold', layout: (i) => [432 + i * 44 + (i > 3 ? 108 : 0), 266 + (i % 2 ? 22 : -22)] });
          dots.pour(0.8, { delay: 0.3 });
          s.at('no');
          const bag = s.circle([640, 266], 40, { c: 'blue', w: 5, fill: 0.12 });
          bag.pop();
          bag.pulse(0.8, { by: 1.5, delay: 0.8 });
          s.at('left', -0.9);
          s.cam(640, 360, 1, 0.8);
          N.draw(0.7);
          N.label('$m$', [6, 0], { dir: 'ur', size: 40, gap: 16 }).show();
          s.at('left');
          const left = N.line([-3.2, 40], [2, 40], { c: 'pink', w: 12 });
          left.kids.push(N.dot([2, 40], { r: 9, c: 'pink', hollow: true }));
          left.draw(1.1);
          m.to(1.9, 1.3);
          const dot = N.dot(() => [m.v, 0], { c: 'ink', r: 12 });
          dot.pop();
          N.label(() => (m.v < 1.999 ? '$B=\\varnothing$，可以' : m.v < 3.001 ? '$B\\subseteq A$，可以' : '$B$ 出界，不行'), () => [Math.min(4.4, Math.max(-1.5, m.v)), 88], { size: 38 }).show();
          s.at('right');
          N.interval(2, 3, { c: 'blue', dy: 40, w: 12 }).draw(0.7);
          m.to(3, 1);
          const ans = s.tex('m\\le 3', [640, 588], { size: 72 });
          ans.show(0.5, { delay: 1.4 });
          s.at('miss');
          left.pulse(0.9, { by: 1.8 });
          left.dim(0.12, 0.6, { delay: 1.1 });
          left.undim(0.6, { delay: 2.9 });
        },
      },
      {
        title: '先圈，再数',
        say: '回到那个班。[back]43 张表，40 个人，只要画两个圈，[one]谁在里面，[two]谁两边都在，[three]谁在外面，一眼就清楚。[last]集合，就是先把谁算谁不算说清楚。',
        draw(s) {
          const k = s.num(4);
          s.at(0).cam(440, 360, 1, 0.01);
          s.at(0.1);
          room(s).show(0.4);
          crowd(s, () => k.v).draw(1);
          k.to(8, 2.4, { ease: 'lin', delay: 0.9 });
          s.at('back');
          const [ra, rb] = rings(s);
          s.group(ra, rb).draw(1, { gap: 0.4 });
          s.at('one', -0.2);
          s.poly(union, { c: 'green', w: 8, fill: 0.08 }).draw(0.9);
          s.at('two', -0.2);
          s.poly(lens, { c: 'green', w: 5, fill: 0.35 }).show(0.5);
          s.at('three', -0.2);
          s.rect(84, 548, 292, 60, { c: 'pink', w: 5 }).draw(0.7);
          s.at('last');
          s.cam(640, 360, 1, 1.2);
          s.tex('\\gold{17}+\\green{8}+\\blue{10}+\\pink{5}', [1050, 250], { size: 48 }).show(0.5, { delay: 0.8 });
          s.tex('=40', [1050, 340], { size: 80 }).pop(0.6, { delay: 1.6 });
        },
      },
    ],
  };
};
