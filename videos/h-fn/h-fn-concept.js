// 函数的概念与表示
// 核心画面：左边每个人都得牵出恰好一根线；数太多时把左边的尺子放倒，每根线折成直角，拐角连起来就是图象
export default ({ PI, range, lerp, clamp }) => {
  const IN = 'blue'; // 输入
  const OUT = 'gold'; // 输出
  const neg = (v) => String(v).replace('-', '−');
  const f1 = (v) => neg((Math.abs(v) < 0.05 ? 0 : v).toFixed(1).replace(/\.0$/, ''));
  /** 微微下垂的一根线 */
  const thread = (s, A, B, o = {}) => {
    const sag = o.sag ?? 16;
    delete o.sag;
    return s.path(() => {
      const [a, b] = [A, B].map((q) => (typeof q === 'function' ? q() : q));
      return range(25).map((i) => {
        const t = i / 24;
        return [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + sag * 4 * t * (1 - t)];
      });
    }, { c: 'violet', w: 5, ...o });
  };
  /** 圆圈里写着一个数 */
  const node = (s, x, y, txt, c) => {
    const ring = s.circle([x, y], 29, { c, w: 3.5, fill: 0.16, glow: 0 });
    const lab = s.label(txt, [x, y], { size: 34, c: 'ink' });
    const g = s.group(ring, lab);
    g.ring = ring;
    return g;
  };
  /** 一块牵线板：左列输入 −2…3，右列输出 −2…3 */
  const VALS = [3, 2, 1, 0, -1, -2];
  const board = (s, cx) => {
    const Y = (v) => 200 + (3 - v) * 74;
    const L = Object.fromEntries(VALS.map((v) => [v, node(s, cx - 170, Y(v), neg(v), IN)]));
    const R = Object.fromEntries(VALS.map((v) => [v, node(s, cx + 170, Y(v), neg(v), OUT)]));
    const line = (v, o) => thread(s, [cx - 140, Y(v)], [cx + 140, Y(v)], { sag: 12, ...o });
    return { L, R, line, Y, all: s.group(...VALS.flatMap((v) => [L[v], R[v]])) };
  };
  const F = (x) => x * x - 2 * x;
  /** 两把尺子。lay 从 0 到 1：左边的尺子放倒，右边的尺子靠过来 */
  const rulers = (s, lay) => {
    const U = 120;
    const O = [250, 440];
    const k = () => (typeof lay === 'number' ? lay : lay.v);
    const outX = () => lerp(700, O[0], k());
    const inP = (x) => {
      const a = (PI / 2) * (1 - k());
      return [O[0] + x * U * Math.cos(a), O[1] - x * U * Math.sin(a)];
    };
    const outP = (y) => [outX(), O[1] - y * U];
    const corner = (x) => {
      const [a, b] = [inP(x), outP(F(x))];
      const q = clamp(k() * 1.25 - 0.25);
      return [lerp((a[0] + b[0]) / 2, a[0], q), lerp((a[1] + b[1]) / 2, b[1], q)];
    };
    const ruler = (P, lo, hi, c0, nums, off) => s.custom((ctx, { c, p }) => {
      const [A, B] = [P(lo), P(lerp(lo, hi, p))];
      ctx.strokeStyle = c(c0, 0.9);
      ctx.fillStyle = c(c0);
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(...A);
      ctx.lineTo(...B);
      ctx.stroke();
      const L = Math.hypot(P(1)[0] - P(0)[0], P(1)[1] - P(0)[1]);
      const n = [-(P(1)[1] - P(0)[1]) / L, (P(1)[0] - P(0)[0]) / L];
      ctx.font = '34px KaTeX_Main, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const v of nums) {
        if (v > lerp(lo, hi, p)) break;
        const [x, y] = P(v);
        ctx.beginPath();
        ctx.moveTo(x - n[0] * 9, y - n[1] * 9);
        ctx.lineTo(x + n[0] * 9, y + n[1] * 9);
        ctx.stroke();
        const [dx, dy, skip] = off();
        if (v || !skip) ctx.fillText(neg(v), x + dx, y + dy);
      }
    });
    const inR = ruler(inP, -0.25, 3.35, IN, [0, 1, 2, 3], () => [lerp(-36, 13, k()), lerp(0, 34, k()), k() > 0.4]);
    const outR = ruler(outP, -1.35, 3.35, OUT, [-1, 0, 1, 2, 3], () => [lerp(38, -46, k()), 0]);
    /** 从 0 牵到 to() 的一排细线 */
    const fan = (to, a = 0.3) => s.custom((ctx, { c }) => {
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = c('violet', a);
      for (let i = 0; i <= 30; i++) {
        const x = i / 10;
        if (x > to() + 1e-6) break;
        ctx.beginPath();
        ctx.moveTo(...inP(x));
        ctx.lineTo(...corner(x));
        ctx.lineTo(...outP(F(x)));
        ctx.stroke();
      }
    });
    const cord = (x, o = {}) => s.path(() => [inP(x()), corner(x()), outP(F(x()))], { c: 'violet', w: 6, ...o });
    return { inP, outP, corner, inR, outR, fan, cord };
  };

  return {
    scenes: [
      {
        title: '约分以后',
        say: '两个函数，[two]一个是 x，一个是{$\\frac{x^2}{x}$|x 的平方除以 x}。[t3]输入 3，两边都牵到 3；[t2]输入负 2，两边都牵到负 2；[t1]输入 1，还是一样。[cut]再说，右边约分以后，明明就是 x。[q]那它们，是同一个函数吗？',
        draw(s) {
          const A = board(s, 330);
          const B = board(s, 950);
          s.at(0.2);
          s.group(VALS.flatMap((v) => [A.L[v], B.L[v]])).pop(0.35, { gap: 0.03 });
          s.group(VALS.flatMap((v) => [A.R[v], B.R[v]])).pop(0.35, { gap: 0.03, delay: 0.5 });
          s.at('two', -0.1);
          const ta = s.tex('y=x', [330, 74], { size: 60 });
          const tb = s.tex('y=\\dfrac{x^2}{x}\\p{e}{\\;=\\;x}', [950, 74], { size: 52 });
          tb.part('e').hidden();
          ta.show(0.4);
          tb.show(0.4, { delay: 1.2 });
          const pull = (v) => {
            for (const b of [A, B]) {
              const d = b === A ? 0.2 : 0.9;
              b.L[v].pulse(0.6, { by: 1.4, delay: d });
              b.line(v).draw(0.6, { delay: d });
              b.R[v].pulse(0.6, { by: 1.4, delay: d + 0.5 });
            }
          };
          s.at('t3');
          pull(3);
          s.at('t2');
          pull(-2);
          s.at('t1');
          pull(1);
          s.at('cut', 0.6);
          tb.part('e').show(0.4);
          tb.part('e').color('green');
          tb.pulse(0.8, { by: 1.12, delay: 0.3 });
          s.at('q');
          s.label('?', [640, 330], { size: 120, c: 'green', weight: 700 }).pop(0.5);
          s.group(ta, tb).pulse(0.8, { by: 1.12, delay: 0.4 });
        },
        ask: { q: '$y=x$ 和 $y=\\dfrac{x^2}{x}$，是同一个函数吗？', options: ['是，约分以后一模一样', '不是，有一处对不上'], answer: 1, why: '刚才有一个数一直没试。先弄清函数到底是什么，再回来找它。' },
      },
      {
        title: '每人恰好一根',
        say: '左边站着人，[men]右边是储物柜。[pull]规矩就一条：每个人都要牵一根线，而且只能牵一根。[same]两个人牵到同一个柜子，可以；[empty]有柜子空着，也可以。[bad]但要是一个人牵出两根，[none]或者有个人没线可牵，就不是函数了。[name]牵线的人合起来，叫定义域；[name2]被牵到的柜子合起来，叫值域。',
        draw(s) {
          const FY = range(4).map((i) => 186 + i * 128);
          const men = FY.map((y) => s.person([200, y], { h: 96, c: IN }));
          const BY = range(4).map((i) => 142 + i * 128);
          const box = BY.map((y, i) => {
            const r = s.rect(700, y - 46, 124, 92, { c: OUT, w: 4, fill: 0.1, glow: 0 });
            const n = s.label(String(i + 1), [762, y], { size: 40, c: OUT });
            const g = s.group(r, n);
            g.r = r;
            return g;
          });
          s.at(0.2);
          s.group(men).pop(0.4, { gap: 0.12 });
          s.at('men', 0.3);
          box.forEach((b, i) => b.pop(0.4, { delay: i * 0.12 }));
          const hand = (i) => [232, FY[i] - 50];
          const door = (j, d = 0) => [694, BY[j] + d];
          const to = [0, 2, 2, 3];
          const T = to.map((j, i) => thread(s, hand(i), door(j, i === 1 ? -12 : i === 2 ? 12 : 0)));
          s.at('pull', 0.6);
          T.forEach((t, i) => t.draw(0.7, { delay: i * 0.55 }));
          const mood = (txt, c) => s.label(txt, [1050, 300], { size: 56, c, weight: 700 });
          const note = (txt, c = 'ink') => s.label(txt, [1050, 390], { size: 38, c });
          const ok = mood('是函数', 'green');
          s.at('same');
          s.group(T[1], T[2]).color('green');
          s.group(T[1], T[2]).pulse(0.8, { by: 1.6 });
          box[2].r.fill(0.45, 0.4);
          ok.show(0.4);
          const n1 = note('两人同一个柜子');
          n1.show(0.4);
          s.at('empty');
          n1.hide(0.2);
          s.group(T[1], T[2]).color('violet');
          box[1].pulse(0.8, { by: 1.4 });
          const n2 = note('柜子空着');
          n2.show(0.4, { delay: 0.2 });
          s.at('bad');
          s.group(ok, n2).hide(0.2);
          const extra = thread(s, hand(0), door(1), { c: 'red', w: 7 });
          extra.draw(0.7);
          men[0].color('red');
          const no1 = mood('不是函数', 'red');
          no1.pop(0.4, { delay: 0.7 });
          const n3 = note('一个人两根');
          n3.show(0.4, { delay: 0.7 });
          s.at('none', -0.15);
          extra.hide(0.3);
          men[0].color(IN);
          n3.hide(0.2);
          T[3].hide(0.4, { delay: 0.2 });
          men[3].color('red', 0.4, { delay: 0.2 });
          men[3].pulse(0.8, { by: 1.4, delay: 0.3 });
          const n4 = note('有人没有线');
          n4.show(0.4, { delay: 0.4 });
          s.at('name', -0.2);
          s.group(no1, n4).hide(0.3);
          men[3].color(IN);
          T[3].show(0.4);
          s.rect(126, 72, 150, 522, { c: IN, w: 4, fill: 0.06 }).draw(0.8, { delay: 0.3 });
          s.label('定义域', [200, 34], { size: 40, c: IN }).show(0.4, { delay: 0.7 });
          s.at('name2');
          const hit = [0, 2, 3].map((j) => box[j].r);
          s.group(hit).fill(0.5, 0.4, { gap: 0.25 });
          s.group(hit).pulse(0.8, { by: 1.6, gap: 0.25 });
          box[1].dim(0.25);
          s.label('值域：$1$、$3$、$4$', [1050, 330], { size: 46, c: OUT }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '少了一根线',
        say: '回到那两个函数，还有[zero]一个数没试：0。[ok]左边好办，0 牵到 0。[bad]右边呢？0 除以 0，算不出来，线断在半路。[miss]这个 0 没线可牵，只能请出去。[diff]来牵线的人不一样，就不是同一个函数。[rule]所以求定义域，要趁化简之前。先约了分，这个缺口就看不见了。',
        draw(s) {
          const A = board(s, 330);
          const B = board(s, 950);
          s.at(0.1);
          s.group(A.all, B.all).show(0.4);
          s.tex('y=x', [330, 74], { size: 60 }).show(0.4);
          const tb = s.tex('y=\\dfrac{x^2}{x}', [950, 74], { size: 52 });
          tb.show(0.4);
          const T = [A, B].map((b) => [3, 2, 1, -1, -2].map((v) => b.line(v)));
          T.forEach((g) => s.group(g).draw(0.5, { gap: 0.08, delay: 0.3 }));
          s.at('zero', 0.8);
          s.group(A.L[0], B.L[0]).pulse(0.9, { by: 1.6 });
          s.at('ok', 0.3);
          const l0 = A.line(0, { c: 'green', w: 7 });
          l0.draw(0.8);
          A.R[0].pulse(0.7, { by: 1.4, delay: 0.7 });
          s.at('bad', 0.3);
          const X = [810, B.Y(0)];
          const half = thread(s, X, [910, B.Y(0) + 26], { c: 'red', w: 7, sag: 14 });
          half.draw(0.7);
          const why = s.tex('\\dfrac{0}{0}', [968, B.Y(0) + 2], { size: 44, c: 'red', bg: true });
          why.pop(0.4, { delay: 0.7 });
          s.at('miss', 0.5);
          half.hide(0.4);
          B.L[0].color('red', 0.3);
          B.L[0].move([-86, 0], 0.9, { delay: 0.3 });
          B.L[0].dim(0.35, 0.5, { delay: 1.1 });
          why.hide(0.4, { delay: 0.6 });
          s.at('diff');
          const fa = s.rect(114, 158, 92, 454, { c: IN, w: 4 });
          const fb1 = s.rect(734, 158, 92, 232, { c: IN, w: 4 });
          const fb2 = s.rect(734, 454, 92, 158, { c: IN, w: 4 });
          s.group(fa, fb1, fb2).draw(0.7, { gap: 0.3 });
          s.tex('\\ne', [640, 270], { size: 100, c: 'red' }).pop(0.5, { delay: 1 });
          s.at('rule', 0.4);
          tb.pulse(0.9, { by: 1.2 });
          s.label('$x\\ne0$', [1130, 74], { size: 44, c: 'red' }).show(0.4, { delay: 0.7 });
          s.at('rule', 3);
          s.group(fb1, fb2).pulse(0.9, { by: 1.8 });
          B.L[0].pulse(0.9, { by: 1.5, delay: 0.9 });
        },
      },
      {
        title: '两头够不够',
        say: '人要是多到数不清呢？[axis]就把人排成一把尺子，柜子也排成一把尺子。[f]牵线的规矩是{$x^2-2x$|x 的平方减 2 x}，[dom]只许 0 到 3 的数来牵。[e0]0 牵到 0，[e3]3 牵到 3，两头都定了。[q]中间那些数，会牵到哪里？',
        draw(s) {
          const r = rulers(s, 0);
          s.at(0.2);
          const crowd = [s.swarm(27, { r: 9, c: IN, layout: (i) => [250 + (((i * 7) % 5) - 2) * 26, 90 + i * 19] }), s.swarm(36, { r: 9, c: OUT, layout: (i) => [700 + (((i * 7) % 5) - 2) * 26, 70 + i * 15] })];
          crowd[0].pour(0.9);
          crowd[1].pour(0.9);
          s.at('axis', 0.2);
          crowd[0].arrange((i) => r.inP(lerp(-0.2, 3.3, 1 - i / 26)), 1);
          crowd[1].arrange((i) => r.outP(lerp(-1.3, 3.3, 1 - i / 35)), 1, { delay: 0.7 });
          r.inR.draw(0.9, { delay: 0.8 });
          r.outR.draw(0.9, { delay: 1.5 });
          s.group(crowd).hide(0.5, { delay: 1.9 });
          s.at('f', 0.2);
          s.tex('f(x)=x^2-2x', [990, 150], { size: 56 }).write(1);
          s.at('dom');
          const bar = s.line(r.inP(0), r.inP(3), { c: IN, w: 16 });
          bar.draw(0.9);
          s.group(s.dot(r.inP(0), { c: IN, r: 13 }), s.dot(r.inP(3), { c: IN, r: 13 })).pop(0.4, { gap: 0.6 });
          s.label('$0\\le x\\le3$', [990, 230], { size: 46, c: IN }).show(0.4, { delay: 0.4 });
          s.at('e0', 0.1);
          const t0 = thread(s, r.inP(0), r.outP(0), { sag: 0, w: 6 });
          const t3 = thread(s, r.inP(3), r.outP(3), { sag: 0, w: 6 });
          t0.draw(0.6);
          s.dot(r.outP(0), { c: OUT, r: 14 }).pop(0.4, { delay: 0.6 });
          s.at('e3', 0.1);
          t3.draw(0.6);
          s.dot(r.outP(3), { c: OUT, r: 14 }).pop(0.4, { delay: 0.6 });
          s.at('q');
          const hole = s.custom((ctx, { c, t }) => {
            ctx.strokeStyle = c('violet', 0.5);
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 10]);
            ctx.lineDashOffset = -t * 26;
            for (const x of [0.5, 1, 1.5, 2, 2.5]) {
              const [X, Y] = r.inP(x);
              ctx.beginPath();
              ctx.moveTo(X, Y);
              ctx.lineTo(X + 130, Y);
              ctx.stroke();
            }
          });
          hole.show(0.5);
          s.label('?', [475, 260], { size: 110, c: 'green', weight: 700 }).pop(0.5, { delay: 0.4 });
        },
        ask: { q: '$f(x)=x^2-2x$，只让 $0$ 到 $3$ 的数来牵。所有线头落在哪个范围？', options: ['$0$ 到 $3$，两头定了中间就定了', '会有线头落到 $0$ 以下'], answer: 1, why: '拿 $1$ 试试：$1-2=-1$，比 $0$ 还低。把线一根一根牵出来看。' },
      },
      {
        title: '把尺子放倒',
        say: '从 0 开始，[go]一根一根牵过去。线头先往下掉，[low]到负 1 才回头，再一路升到 3。[range]线头刷过的地方，才是值域：从负 1 到 3。[lay]现在，把左边的尺子放倒，两个 0 靠在一起。[corner]每根线都折成一个直角，[graph]把拐角连起来，就是函数的图象。[three]牵线、式子、图象，说的是同一件事。',
        draw(s) {
          const lay = s.num(0);
          const sw = s.num(0);
          const x = s.num(0, { min: 0, max: 3, step: 0.1, label: '输入 $x$', fmt: f1 });
          const r = rulers(s, lay);
          const lo = () => (sw.v < 1 ? F(sw.v) : -1);
          const hi = () => Math.max(0, F(sw.v));
          s.at(0);
          const bar = s.line(() => r.inP(0), () => r.inP(3), { c: IN, w: 14, a: 0.55 });
          const paint = s.line(() => r.outP(lo()), () => r.outP(hi()), { c: OUT, w: 18, a: 0.75 });
          const fan = r.fan(() => sw.v);
          s.group(r.inR, r.outR, bar).show(0.3);
          fan.show(0.2);
          const cur = r.cord(() => x.v);
          const tip = s.dot(() => r.outP(F(x.v)), { c: OUT, r: 15 });
          const who = s.dot(() => r.inP(x.v), { c: IN, r: 15 });
          s.group(cur, tip, who).show(0.3);
          const fm = s.tex('f(x)=x^2-2x', [990, 130], { size: 56 });
          fm.show(0.3);
          s.tex(() => `f(\\blue{${f1(x.v).replace('−', '-')}})=\\gold{${neg(+F(+x.v.toFixed(1)).toFixed(2)).replace('−', '-')}}`, [990, 240], { size: 60 }).show(0.4, { delay: 0.3 });
          s.at('go', 0.2);
          paint.show(0.2);
          const d1 = Math.max(1.6, s.span('go', 'low') + 0.3);
          x.to(1, d1, { ease: 'lin' });
          sw.to(1, d1, { ease: 'lin' });
          s.wait(d1);
          tip.pulse(0.6, { by: 1.7 });
          s.wait(0.5);
          const d2 = Math.max(1.6, s.marks.range - s.t);
          x.to(3, d2, { ease: 'io' });
          sw.to(3, d2, { ease: 'io' });
          s.at('range', Math.max(0.4, s.t + d2 - s.marks.range));
          s.label('值域 $[-1,3]$', [990, 360], { size: 54, c: OUT }).show(0.4);
          paint.pulse(0.9, { by: 1.5, delay: 0.3 });
          x.to(1, 1.6, { delay: 0.4 });
          s.at('lay', 0.3);
          lay.to(1, 2.4);
          s.at('corner', 0.2);
          x.to(2.6, 2.4);
          const el = s.custom((ctx, { c, p }) => {
            ctx.fillStyle = c('green');
            for (let i = 0; i <= 30 * p; i++) {
              const [X, Y] = r.corner(i / 10);
              ctx.beginPath();
              ctx.arc(X, Y, 5, 0, 7);
              ctx.fill();
            }
          });
          el.draw(1.8);
          s.at('graph', 0.3);
          const curve = s.path(() => range(61).map((i) => r.corner(i / 20)), { c: 'green', w: 8 });
          curve.draw(1.6);
          fan.dim(0.45, 0.8);
          s.dot(() => r.corner(x.v), { c: 'green', r: 14 }).pop(0.4, { delay: 1 });
          s.label('图象', () => [r.corner(3)[0] + 20, r.corner(3)[1] + 40], { size: 40, c: 'green', dir: 'right' }).show(0.4, { delay: 1.4 });
          s.at('three', 0.1);
          x.to(0.4, 2.4);
          cur.pulse(0.7, { by: 1.8 });
          fm.pulse(0.7, { by: 1.15, delay: 0.7 });
          curve.pulse(0.8, { by: 1.7, delay: 1.4 });
        },
      },
      {
        title: '先问两句话',
        say: '以后见到一个函数，先别管式子长什么样。[who]第一句问：谁能来牵线？[where]第二句问：牵到哪里？[same]两句的答案都一样，才是同一个函数。[end2]开头那两个，就差在 0 身上少了一根线。',
        draw(s) {
          const A = board(s, 330);
          const B = board(s, 950);
          s.at(0.1);
          s.group(A.L[3].list, VALS.map((v) => A.L[v]).slice(1), VALS.filter((v) => v !== 0).map((v) => B.L[v])).show(0.4);
          s.group(VALS.map((v) => A.R[v]), VALS.map((v) => B.R[v])).show(0.4, { delay: 0.3 });
          s.tex('y=x', [330, 74], { size: 60 }).show(0.4);
          s.tex('y=\\dfrac{x^2}{x}', [950, 74], { size: 52 }).show(0.4);
          const ta = VALS.map((v) => A.line(v));
          const tb = VALS.filter((v) => v !== 0).map((v) => B.line(v));
          s.at(0.9);
          s.group(ta, tb).draw(0.5, { gap: 0.06 });
          s.at('who', 0.3);
          const w1 = s.label('谁来牵', [640, 250], { size: 46, c: IN });
          w1.show(0.4);
          s.group(VALS.map((v) => A.L[v])).pulse(0.7, { by: 1.35, gap: 0.05 });
          s.group(VALS.filter((v) => v !== 0).map((v) => B.L[v])).pulse(0.7, { by: 1.35, gap: 0.05, delay: 0.5 });
          s.at('where', 0.3);
          const w2 = s.label('牵到哪', [640, 380], { size: 46, c: OUT });
          w2.show(0.4);
          s.group(ta, tb).signal(1, { c: OUT, gap: 0.05 });
          s.at('same', 0.4);
          s.group(w1, w2).pulse(0.8, { by: 1.2, gap: 0.4 });
          s.at('end2', 0.8);
          ta[3].color('green');
          ta[3].pulse(1, { by: 2 });
          const gap = s.circle([780, B.Y(0)], 34, { c: 'red', w: 5, dash: true });
          gap.pop(0.5, { delay: 0.8 });
          gap.pulse(0.9, { by: 1.6, delay: 1.5 });
        },
      },
    ],
  };
};
