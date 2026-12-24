// 不等式及一元一次不等式
// 核心画面：岸上越高的塔，水里的倒影越深；两个点乘着乘着挤过 0，左右次序对调，不等号就得掉头
export default ({ range }) => {
  const W0 = 330; // 水面的高度
  const TU = 78; // 塔的单位长度
  /** 一座塔：k 是高度的倍数，负的就画到水里 */
  const tower = (s, x, h, c, k = () => 1, o = {}) => s.poly(() => {
    const H = h * TU * k();
    return [[x - 62, W0], [x - 44, W0 - H * 0.8], [x - 58, W0 - H * 0.8], [x, W0 - H], [x + 58, W0 - H * 0.8], [x + 44, W0 - H * 0.8], [x + 62, W0]];
  }, { c, fill: 0.4, w: 4, ...o });
  const water = (s) => s.custom((ctx, { t, c }) => {
    ctx.fillStyle = c('blue', 0.1);
    ctx.fillRect(60, W0, 1160, 306);
    ctx.lineWidth = 3;
    for (let j = 0; j < 7; j++) {
      ctx.strokeStyle = c('blue', j ? 0.16 : 0.85);
      ctx.beginPath();
      for (let x = 60; x <= 1220; x += 10) ctx.lineTo(x, W0 + j * 44 + (j ? 4 : 2.5) * Math.sin(x / 38 + t * 1.6 + j * 2));
      ctx.stroke();
    }
  });
  const num = (v) => String(+v.toFixed(1));

  return {
    scenes: [
      {
        title: '两座塔',
        say: '湖边有两座塔，[a]矮的高 2，[b]高的高 3。[lt]2 小于 3，这没什么好说的。[mist]水面上起了雾，看不见倒影。[q]猜一猜，等雾散了，哪一座塔的塔尖，在水里更靠下？',
        draw(s) {
          s.at(0);
          water(s).show(0.5);
          const A = tower(s, 420, 2, 'green');
          const B = tower(s, 820, 3, 'pink');
          s.at(0.2).group(A, B).draw(0.9, { gap: 0.3 });
          s.at('a');
          const la = s.tex('2', [520, W0 - 2 * TU], { size: 64, c: 'green' });
          la.pop();
          A.pulse(0.7, { by: 1.8 });
          s.at('b');
          const lb = s.tex('3', [920, W0 - 3 * TU + 10], { size: 64, c: 'pink' });
          lb.pop();
          B.pulse(0.7, { by: 1.8 });
          s.at('lt');
          s.tex('\\green{2}<\\pink{3}', [1080, 200], { size: 84 }).pop();
          s.at('mist');
          const fog = s.custom((ctx, { t, c, p }) => {
            for (let i = 0; i < 26; i++) {
              const x = 90 + ((i * 173 + t * 14) % 1100);
              const y = W0 + 50 + ((i * 97) % 220);
              const g = ctx.createRadialGradient(x, y, 0, x, y, 150 * p);
              g.addColorStop(0, c('dim', 0.34));
              g.addColorStop(1, c('dim', 0));
              ctx.fillStyle = g;
              const [x0, x1] = [Math.max(60, x - 150), Math.min(1220, x + 150)];
              ctx.fillRect(x0, Math.max(W0, y - 150), x1 - x0, Math.min(636, y + 150) - Math.max(W0, y - 150));
            }
          });
          fog.draw(1.4);
          s.at('q');
          const qs = [420, 820].map((x, i) => s.label('?', [x, 480], { size: 96, c: ['green', 'pink'][i], weight: 700 }));
          s.group(qs).pop(0.5, { gap: 0.3 });
          s.group(qs).pulse(0.8, { by: 1.25, gap: 0.4, delay: 1.4 });
        },
        ask: { q: '两座塔的倒影，哪一个塔尖更靠下？', options: ['矮的那座', '高的那座', '一样深'], answer: 1, why: '塔越高，倒影扎得越深。岸上在上面的，到了水里反而在下面。' },
      },
      {
        title: '倒影掉了个头',
        say: '雾散了。[ra]高 2 的塔，塔尖落在负 2；[rb]高 3 的塔，塔尖扎到负 3。[cmp]岸上 3 在 2 的上面，水里负 3 却在负 2 的下面。[gt]所以负 2 大于负 3，不等号掉了个头！[why]乘负 1，就是照一次倒影，谁在上谁在下，全反过来。',
        draw(s) {
          s.at(0);
          water(s).show(0.4);
          const A = tower(s, 420, 2, 'green');
          const B = tower(s, 760, 3, 'pink');
          const ax = s.line([200, 600], [200, 50], { c: 'dim', w: 3.5 });
          const ticks = range(-3, 4).map((v) => s.label(String(v).replace('-', '−'), [186, W0 - v * TU], { size: 32, c: 'dim', dir: 'left', gap: 8 }));
          const marks = range(-3, 4).map((v) => s.line([190, W0 - v * TU], [210, W0 - v * TU], { c: 'dim', w: 3, glow: 0 }));
          s.group(A, B, ax, ticks, marks).show(0.5);
          const [ka, kb] = [s.num(0), s.num(0)];
          const RA = tower(s, 420, 2, 'green', () => ka.v, { fill: 0.22, a: 0.75 });
          const RB = tower(s, 760, 3, 'pink', () => kb.v, { fill: 0.22, a: 0.75 });
          const lv = (h, x, c) => s.line([204, W0 - h * TU], [x, W0 - h * TU], { c, w: 3, dash: true });
          s.at('ra', -0.2);
          RA.show(0.1);
          ka.to(-1, 1.1);
          s.at('ra', 1.1);
          lv(-2, 420, 'green').draw(0.5);
          s.tex('-2', [522, W0 + 2 * TU], { size: 56, c: 'green' }).pop();
          s.at('rb', -0.2);
          RB.show(0.1);
          kb.to(-1, 1.1);
          s.at('rb', 1.1);
          lv(-3, 760, 'pink').draw(0.5);
          s.tex('-3', [866, W0 + 3 * TU - 14], { size: 56, c: 'pink' }).pop();
          s.at('cmp');
          s.group(lv(2, 420, 'green'), lv(3, 760, 'pink')).draw(0.5, { gap: 0.3 });
          const up = s.tex('\\green{2}<\\pink{3}', [1060, 200], { size: 80 });
          up.pop(0.5, { delay: 0.4 });
          s.group(A, B).pulse(0.7, { by: 1.7, gap: 0.3 });
          s.group(RA, RB).pulse(0.7, { by: 1.7, gap: 0.3, delay: 1.8 });
          s.at('gt');
          const dn = s.tex('\\green{-2}\\gold{>}\\pink{-3}', [1060, 460], { size: 80 });
          dn.pop();
          dn.pulse(0.9, { by: 1.2, delay: 0.8 });
          s.at('why');
          const ar = s.arrow([1060, 262], [1060, 398], { c: 'gold', w: 6 });
          ar.draw(0.6);
          s.tex('\\times(-1)', [1086, 296], { size: 48, c: 'gold', dir: 'right', gap: 0 }).show();
          s.group(RA, RB).pulse(0.8, { by: 1.8, delay: 1.4 });
        },
      },
      {
        title: '挤过 0，就对调',
        say: '把水面立起来，变成数轴。两个点，[pts]绿的 1，红的 2，绿的在左。两边同乘一个数，看它们谁在左、谁在右。[big]乘 2，拉开了，次序没变；[half]乘 0.5，靠拢了，次序也没变。[zero]乘到 0，两个点撞在一起。[neg]再往下，乘负数，它们穿过 0，[swap]左右对调！[rule]所以乘正数，不等号不动；乘负数，一定要掉头。',
        draw(s) {
          const k = s.num(1, { min: -2.5, max: 2.5, step: 0.1, label: '两边都乘', fmt: (v) => num(+v).replace('-', '−') });
          const K = () => Math.round(k.v * 20) / 20;
          const g = s.numline({ x: [-5, 5], at: [130, 330, 1010], step: 1, size: 32 });
          s.at(0);
          g.draw(0.7);
          const zero = g.line([0, -15], [0, 15], { c: 'blue', w: 8 });
          zero.show(0.5, { delay: 0.4 });
          const mk = (a, c, h) => {
            const l = g.line(() => [a * k.v, 14], () => [a * k.v, h], { c, w: 5 });
            const d = g.dot(() => [a * k.v, 0], { c, r: 17 });
            const t = g.tex(() => num(a * K()), () => [a * k.v, h + 34], { size: 54, c });
            return s.group(l, d, t);
          };
          const [A, B] = [mk(1, 'green', 60), mk(2, 'pink', 130)];
          s.at('pts');
          A.show(0.4);
          B.show(0.4, { delay: 0.7 });
          const zo = () => Math.abs(K()) < 0.02;
          const f = s.tex(() => {
            const c = Math.abs(K() - Math.round(K() * 10) / 10) > 0.01 ? Math.round(K() * 10) / 10 : K();
            const q = K() < 0 ? `(${num(c)})` : num(c);
            return `\\green{1}\\times${q}\\ \\gold{${zo() ? '=' : K() > 0 ? '<' : '>'}}\\ \\pink{2}\\times${q}`;
          }, [640, 480], { size: 76 });
          s.at('pts', 1.4);
          f.show();
          const say = s.label(() => (zo() ? '撞在一起，分不出大小' : K() > 0 ? '绿的在左，不等号不变' : '绿的在右，不等号掉头'), [640, 585], { size: 42, c: 'gold' });
          say.show();
          s.at('big', -0.1);
          k.to(2, 0.9);
          s.at('half', -0.1);
          k.to(0.5, 1);
          s.at('zero', -0.1);
          k.to(0, 1);
          zero.pulse(0.8, { by: 1.8, delay: 0.9 });
          s.at('neg');
          k.to(-1, Math.max(1.2, s.span('neg', 'swap') - 0.4));
          s.at('swap', 0.4);
          s.group(f, say).pulse(0.8, { by: 1.12 });
          s.at('rule');
          k.to(1.5, 1.2);
          s.wait(2.4);
          k.to(-1.5, 1.6);
        },
      },
      {
        title: '解是一大片',
        say: '用它来解负 2x 小于 4。[mv]两边除以负 2，[turn]不等号掉头，x 大于负 2。[test]不放心？挨个试。[t1]0 放进去，0 小于 4，对，亮；[t2]负 3 放进去，6 小于 4？不对。[all]全部试完，亮的是一大片：负 2 右边的数，都行。[hole]负 2 自己呢？4 小于 4，不成立，画个空心圈。[set]这一大片，叫做解集。',
        draw(s) {
          const g = s.numline({ x: [-5, 5], at: [130, 370, 1010], step: 1, size: 32 });
          s.at(0);
          const e1 = s.tex('-2\\gold{x}\\p{s}{<}4', [330, 110], { size: 80 });
          e1.show();
          s.at('mv');
          const ar = s.arrow([520, 110], [700, 110], { c: 'dim' });
          ar.draw(0.5);
          s.tex('\\div(-2)', [610, 62], { size: 44, c: 'red' }).show();
          const e2 = s.tex('\\gold{x}\\p{s}{>}-2', [880, 110], { size: 80 });
          s.at('turn', -0.2);
          e2.show();
          e2.part('s').color('red');
          e2.part('s').pulse(0.9, { by: 1.7, delay: 0.3 });
          s.at('test', -0.6);
          g.draw(0.8);
          const val = (v) => s.label(`$-2\\times${v < 0 ? `(${v})` : v}=${-2 * v || 0}$`, [470, 545], { size: 58 });
          const xs = range(-5, 5.01, 0.25).filter((v) => v !== -2);
          const sw = g.swarm(xs.length, { r: 9, c: 'faint', layout: (i) => [xs[i], 0] });
          s.at('test');
          sw.show(0.4);
          const lamp = (v, ok) => g.dot([v, 0], { r: 18, c: ok ? 'green' : 'red' });
          const sign = (t, c) => s.label(t, [890, 545], { size: 54, c });
          s.at('t1');
          const v0 = val(0);
          v0.show(0.3);
          lamp(0, true).pop(0.4, { delay: 0.6 });
          const s0 = sign('$0<4$　对', 'green');
          s0.show(0.3, { delay: 0.6 });
          s.at('t2');
          v0.hide(0.2);
          s0.hide(0.2);
          const v3 = val(-3);
          v3.show(0.3, { delay: 0.15 });
          lamp(-3, false).pop(0.4, { delay: 0.8 });
          const s3 = sign('$6<4$？不对', 'red');
          s3.show(0.3, { delay: 0.8 });
          s.at('all');
          s.group(v3, s3).hide(0.3);
          sw.paintOnly((i) => xs[i] > -2, 'green', 0.2, { gap: 0.045 });
          const ray = g.arrow([-2, 86], [4.9, 86], { c: 'green', w: 7 });
          const wall = g.line([-2, 0], [-2, 86], { c: 'green', w: 7 });
          s.at('all', 2);
          wall.draw(0.3);
          ray.draw(1.2, { delay: 0.3 });
          s.at('hole');
          const v2 = val(-2);
          v2.show(0.3);
          const s2 = sign('$4<4$？不对', 'red');
          s2.show(0.3, { delay: 0.8 });
          const h = g.dot([-2, 0], { r: 17, c: 'green', hollow: true });
          h.pop(0.5, { delay: 1.4 });
          s.at('set');
          s.group(v2, s2).hide(0.3);
          s.label('解集：$\\gold{x}>-2$', [640, 545], { size: 62, c: 'green' }).pop(0.5, { delay: 0.2 });
          h.pulse(0.7, { by: 1.4, delay: 0.8 });
        },
      },
      {
        title: '至少答对几道',
        say: '来个真的。知识竞赛 20 道题，[pt]答对一题得 10 分，答错或不答扣 5 分。[goal]想超过 90 分，至少答对几道？[try]答对 12 道，120 减 40，80 分，不够；[th]13 道，130 减 35，95 分，过线！[solve]列成不等式，解出来 x 大于 12 又三分之二。题数得是整数，所以是 13，[not]可不是四舍五入。',
        draw(s) {
          const x = s.num(8, { min: 0, max: 20, step: 1, label: '答对 $x$ 道', fmt: (v) => `${Math.round(v)} 道` });
          const N = () => Math.round(x.v);
          const cells = s.cells([240, 60], 10, 2, { u: 80, gap: 10, tint: (i, j) => (i + 10 * j < N() ? 'green' : 'red'), fill: 0.45 });
          s.at(0);
          cells.show(0.5);
          s.at('pt');
          const calc = s.tex(() => `\\green{10\\times${N()}}-\\red{5\\times${20 - N()}}=${15 * N() - 100}`, [640, 300], { size: 66 });
          calc.show();
          calc.pulse(0.8, { by: 1.12, delay: 0.8 });
          // 分数条
          const u = 3;
          const X = 440;
          const score = () => 15 * x.v - 100;
          const base = s.line([X - 100 * u, 440], [X + 200 * u, 440], { c: 'faint', w: 3 });
          const bar = s.rect(X, 392, () => score() * u, 48, { c: 'blue', fill: 0.5, w: 3, glow: 0 });
          const z = s.line([X, 380], [X, 452], { c: 'dim', w: 4 });
          s.at('pt', 0.6).group(base, bar, z).show(0.4);
          s.label('0', [X, 476], { size: 32, c: 'dim' }).show();
          s.at('goal');
          s.line([X + 90 * u, 368], [X + 90 * u, 456], { c: 'gold', w: 6, dash: true }).draw(0.5);
          s.label('90 分', [X + 90 * u, 484], { size: 38, c: 'gold' }).show();
          const ok = s.label(() => (score() > 90 ? '超过了！' : '不够'), [1070, 484], { size: 48, c: 'gold' });
          s.at('try', -0.2);
          x.to(12, 1);
          ok.show(0.4, { delay: 1 });
          s.at('th', -0.1);
          x.to(13, 0.4);
          ok.pulse(0.8, { by: 1.25, delay: 0.6 });
          s.at('solve');
          s.tex('10x-5(20-x)>90', [390, 575], { size: 54 }).show();
          s.tex('\\Rightarrow\\ x>12\\tfrac23', [890, 575], { size: 60, c: 'gold' }).show(0.4, { delay: 1.4 });
          s.at('not');
          x.to(12, 0.4);
          s.wait(0.9);
          x.to(13, 0.4);
        },
      },
      {
        title: '再看一眼湖面',
        say: '所以解不等式，几乎和解方程一样。[add]加一个数，减一个数，两座塔一起升高，次序不变；[pos]乘正数，一起拉长，次序也不变。[neg]只有乘或除以负数，整个翻进水里，[flip]高的变成低的，不等号跟着掉头。',
        draw(s) {
          s.at(0);
          water(s).show(0.4);
          const up = s.num(0);
          const k = s.num(0.8);
          const mk = (x, h, c) => s.poly(() => {
            const H = h * TU * k.v;
            const b = W0 - up.v;
            return [[x - 62, b], [x - 44, b - H * 0.8], [x - 58, b - H * 0.8], [x, b - H], [x + 58, b - H * 0.8], [x + 44, b - H * 0.8], [x + 62, b]];
          }, { c, fill: 0.4, w: 4 });
          const [A, B] = [mk(330, 2, 'green'), mk(620, 3, 'pink')];
          s.group(A, B).show(0.5);
          const sign = s.tex(() => `\\green{\\blacksquare}\\,\\gold{${k.v < 0 ? '>' : '<'}}\\,\\pink{\\blacksquare}`, [980, 190], { size: 92 });
          sign.show(0.5);
          const name = (t) => s.label(t, [980, 420], { size: 50, bg: true });
          s.at('add');
          const n1 = name('加、减同一个数');
          n1.show();
          up.to(80, 0.9);
          s.wait(1.4);
          up.to(0, 0.7);
          s.at('pos');
          const n2 = n1.set('乘、除以正数', 0.3);
          k.to(1.12, 0.9);
          s.at('neg');
          n2.set('乘、除以负数', 0.3, { c: 'red' });
          k.to(-1.12, 1.6, { delay: 0.3 });
          s.at('flip');
          sign.pulse(1, { by: 1.35 });
          s.group(A, B).pulse(0.8, { by: 1.8, gap: 0.4, delay: 1 });
        },
      },
    ],
  };
};
