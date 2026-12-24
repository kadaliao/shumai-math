// 因式分解
// 核心画面：1 块大方砖、5 根长条、6 个小方块，一块不剩地拼成一个长方形；6 个小方块摆成 2 乘 3，长条才刚好用完
export default ({ PI, range, lerp }) => {
  const COL = { b: 'pink', s: 'blue', o: 'gold' };
  /** 一块砖。poses：几个位置 [中心x, 中心y, 转角]，go(k) 走到第 k 个 */
  const brick = (s, kind, X, u, poses) => {
    const w = kind === 'b' ? X : u;
    const h = kind === 'o' ? u : X;
    const k = s.num(0);
    const now = () => {
      const i = Math.min(poses.length - 1, Math.floor(k.v + 1e-9));
      const j = Math.min(poses.length - 1, i + 1);
      return [0, 1, 2].map((q) => lerp(poses[i][q], poses[j][q], k.v - i));
    };
    const obj = s.poly(() => {
      const [cx, cy, a] = now();
      return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => {
        const x = (p * w) / 2;
        const y = (q * h) / 2;
        return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)];
      });
    }, { c: COL[kind], fill: 0.42, w: 3, glow: 0.5 });
    return { obj, kind, go: (v, d = 1, o) => k.to(v, d, o) };
  };
  const Q = PI / 2;

  return {
    scenes: [
      {
        title: '一块不剩',
        say: '给你一堆砖：[b]1 块大方砖，[s]5 根长条，[o]6 个小方块。[task]要求是：一块不剩，拼成一个长方形。[try]先试试，5 根长条全靠在右边。[tail]剩下 6 个小方块，放在哪儿都拖着尾巴。[q]看来得先把小方块摆好，再用长条去补。怎么摆才刚刚好？',
        draw(s) {
          const u = 46;
          const X = 200;
          const O = [420, 130];
          const B = brick(s, 'b', X, u, [[230, 260, 0], [O[0] + X / 2, O[1] + X / 2, 0]]);
          const S = range(5).map((i) => brick(s, 's', X, u, [[640, 170 + i * 58, Q], [O[0] + X + (i + 0.5) * u, O[1] + X / 2, 0]]));
          const T = range(6).map((i) => brick(s, 'o', X, u, [[960 + (i % 3) * 66, 235 + Math.floor(i / 3) * 66, 0], [O[0] + (i + 0.5) * u, O[1] + X + u / 2, 0]]));
          const lab = [s.tex('x^2', [230, 260], { size: 68 }), s.tex('5x', [640, 480], { size: 64, c: 'blue' }), s.tex('6', [1026, 480], { size: 64, c: 'gold' })];
          const size = [s.tex('x', [230, 390], { size: 44, c: 'dim' }), s.tex('x', [102, 260], { size: 44, c: 'dim' }), s.tex('1', [510, 170], { size: 40, c: 'dim' }), s.tex('x', [640, 125], { size: 40, c: 'dim' })];
          s.at('b', -0.6);
          B.obj.pop();
          s.group(size.slice(0, 2), lab[0]).show(0.4, { delay: 0.5 });
          s.at('s');
          s.stagger(S, 0.12, (q) => q.obj.pop(0.4));
          s.group(size.slice(2), lab[1]).show(0.4, { delay: 0.6 });
          s.at('o');
          s.stagger(T, 0.1, (q) => q.obj.pop(0.4));
          lab[2].show(0.4, { delay: 0.6 });
          s.at('task');
          const f = s.tex('x^2+5x+6=\\,?\\times?', [640, 560], { size: 72 });
          f.show(0.5, { delay: 0.8 });
          s.at('try', 0.2);
          s.group(lab, size).hide(0.3);
          B.go(1, 0.9);
          s.stagger(S, 0.12, (q) => q.go(1, 0.9));
          s.at('tail', 0.2);
          s.stagger(T, 0.12, (q) => q.go(1, 0.8));
          s.wait(1.6);
          const gap = s.rect(O[0] + 6 * u, O[1] + X, X - u, u, { c: 'red', w: 5, dash: true });
          gap.draw(0.6);
          s.at('q', 0.2);
          s.group(T.map((q) => q.obj)).pulse(0.8, { by: 1.8, gap: 0.08 });
        },
        ask: { q: '6 个小方块摆成哪一种，长条刚好用完？', options: ['1 排，每排 6 个', '2 排，每排 3 个'], answer: 1, why: '小方块右下角一放，它的长和宽都要用长条接上。数数各要几根。' },
      },
      {
        title: '刚好 5 根',
        say: '大方砖放左上，小方块放右下。[one]摆成 1 乘 6：上面要 6 根，左边要 1 根，[need]一共 7 根，不够。[two]换成 2 乘 3：[r]上面 3 根，[d]左边 2 根，[fit]正好 5 根，严丝合缝！[side]量一量，长是 x 加 3，宽是 x 加 2。[eq]一堆砖的和，变成两条边的积，这就是因式分解。',
        draw(s) {
          const u = 52;
          const X = 215;
          const O = [170, 130];
          const V = (i) => [O[0] + X + (i + 0.5) * u, O[1] + X / 2, 0];
          const Hz = (i) => [O[0] + X / 2, O[1] + X + (i + 0.5) * u, Q];
          const B = brick(s, 'b', X, u, [[O[0] + X / 2, O[1] + X / 2, 0]]);
          const S = range(5).map((i) => brick(s, 's', X, u, [[1000, 190 + i * 64, Q], V(i), i < 3 ? V(i) : Hz(i - 3)]));
          const T = range(6).map((i) => brick(s, 'o', X, u, [[960 + (i % 3) * 64, 540 + Math.floor(i / 3) * 0, 0], [O[0] + X + (i + 0.5) * u, O[1] + X + u / 2, 0], [O[0] + X + ((i % 3) + 0.5) * u, O[1] + X + (Math.floor(i / 3) + 0.5) * u, 0]]));
          s.at(0);
          B.obj.show();
          s.tex('x^2', [O[0] + X / 2, O[1] + X / 2], { size: 64 }).show();
          s.group(S.map((q) => q.obj)).show(0.4, { gap: 0.06 });
          s.at(1.5);
          s.group(T.map((q) => q.obj)).show(0.3);
          s.stagger(T, 0.08, (q) => q.go(1, 0.8));
          s.at('one', 0.4);
          s.stagger(S, 0.25, (q) => q.go(1, 0.7));
          s.at('need', -0.3);
          const miss = [s.rect(O[0] + X + 5 * u, O[1], u, X, { c: 'red', w: 5, dash: true, fill: 0.1 }), s.rect(O[0], O[1] + X, X, u, { c: 'red', w: 5, dash: true, fill: 0.1 })];
          s.group(miss).draw(0.6, { gap: 0.3 });
          const t1 = s.tex('6+1=7', [980, 260], { size: 80, c: 'red' });
          t1.show(0.4, { delay: 0.5 });
          s.at('two', -0.1);
          s.group(miss, t1).hide(0.3);
          s.stagger(T, 0.06, (q) => q.go(2, 0.9));
          s.at('r', 0.1);
          s.group(S.slice(0, 3).map((q) => q.obj)).pulse(0.7, { by: 1.8, gap: 0.12 });
          s.at('d', -0.1);
          s.stagger(S.slice(3), 0.2, (q) => q.go(2, 0.9));
          s.at('fit', 0.3);
          const t2 = s.tex('3+2=5', [980, 260], { size: 80, c: 'green' });
          t2.pop();
          const ring = s.rect(O[0], O[1], X + 3 * u, X + 2 * u, { c: 'green', w: 8 });
          ring.draw(1);
          s.at('side', 0.8);
          s.brace([O[0], O[1]], [O[0] + X + 3 * u, O[1]], { side: 1, c: 'ink', label: '$x+3$', lab: { size: 46 } }).draw(0.5);
          s.at('side', 2.4);
          s.brace([O[0], O[1]], [O[0], O[1] + X + 2 * u], { side: -1, c: 'ink' }).draw(0.5);
          s.tex('x+2', [O[0] - 95, O[1] + X / 2 + u], { size: 46 }).show();
          s.at('eq', 0.2);
          s.tex('x^2+5x+6=(x+3)(x+2)', [800, 560], { size: 64 }).write(1.5);
        },
      },
      {
        title: '拖着尾巴的不算',
        say: 'x 不是固定的数。[pull]把它拉长、缩短，照样是完整的长方形，[num]两种算法永远相等。[bad]再看开头那种摆法：x 乘 x 加 5，外面再加 6。[tail]拖着一截尾巴，[not]最后一步还是加法，不算因式分解。[rule]写成几个整式相乘，才算分好。',
        draw(s) {
          const x = s.num(4, { min: 2, max: 6, step: 0.5, label: '$x$', fmt: (v) => `${+v.toFixed(1)}` });
          const u = 42;
          const n = () => Math.round(x.v * 10) / 10;
          const r = (v) => +v.toFixed(2);
          const shape = (O, V, Hn, small) => {
            const X = () => x.v * u;
            const o = { fill: 0.42, w: 3, glow: 0.4 };
            return [
              s.rect(O[0], O[1], X, X, { c: 'pink', ...o }),
              range(V).map((i) => s.rect(() => O[0] + X() + i * u, O[1], u, X, { c: 'blue', ...o })),
              range(Hn).map((i) => s.rect(O[0], () => O[1] + X() + i * u, X, u, { c: 'blue', ...o })),
              small.map(([i, j, tail]) => s.rect(() => O[0] + (tail ? 0 : X()) + i * u, () => O[1] + X() + j * u, u, u, { c: 'gold', ...o })),
            ].flat();
          };
          const good = shape([110, 110], 3, 2, range(6).map((i) => [i % 3, Math.floor(i / 3)]));
          s.at(0);
          s.group(good).show(0.4);
          s.at('pull', 0.1);
          x.to(6, 1.2);
          s.wait(1.3);
          x.to(2, 1.4);
          s.at('num', -0.3);
          x.to(4, 1);
          const eq = s.tex(() => `${n()}^2+5\\times${n()}+6=${r(n() * n() + 5 * n() + 6)}`, [320, 510], { size: 48 });
          const eq2 = s.tex(() => `${r(n() + 3)}\\times${r(n() + 2)}=${r((n() + 3) * (n() + 2))}`, [320, 585], { size: 48, c: 'green' });
          eq.show();
          eq2.show(0.4, { delay: 0.8 });
          s.at('bad', 0.2);
          const O2 = [700, 110];
          const bad = shape(O2, 5, 0, range(6).map((i) => [i, 0, true]));
          s.group(bad.slice(0, 6)).show(0.4);
          s.group(bad.slice(6)).show(0.4, { gap: 0.1, delay: 1.8 });
          const f = s.tex('x(x+5)+\\gold{6}', [930, 510], { size: 62 });
          f.show(0.4, { delay: 1.2 });
          s.at('tail', 0.2);
          s.group(bad.slice(6)).pulse(0.8, { by: 2 });
          s.at('not', 0.3);
          s.label('不算', [930, 585], { size: 50, c: 'red' }).pop();
          s.at('rule', 0.2);
          s.group(good).pulse(0.8, { by: 1.6 });
          eq2.pulse(0.8, { by: 1.15 });
        },
      },
      {
        title: '找两个数',
        say: '所以关键是找两个数：[mul]乘起来是常数项，[add]加起来是 x 的系数。[case]试试这个：乘起来要负 14，加起来要负 5。[p1]1 和负 14，和是负 13；[p2]负 1 和 14，是 13；[p3]负 2 和 7，是 5，差个符号；[p4]2 和负 7，负 5，中了！[ans]答案是 x 加 2 乘 x 减 7。',
        draw(s) {
          const L = s.numline({ x: [-15, 15], at: [130, 480, 1020], step: 5, size: 34 });
          const T = s.tex('x^2\\p{b}{\\green{{}-5}}x\\p{c}{\\gold{{}-14}}', [330, 130], { size: 88 });
          s.at(0);
          const g = s.tex('x^2+5x+6=(x+3)(x+2)', [640, 100], { size: 64 });
          g.show();
          s.at('mul', -0.2);
          const m = s.tex('3\\times2=6', [440, 230], { size: 66, c: 'gold' });
          m.show();
          s.at('add', -0.2);
          const a = s.tex('3+2=5', [860, 230], { size: 66, c: 'green' });
          a.show();
          s.at('case', -0.1);
          s.group(g, m, a).hide(0.3);
          T.show(0.4, { delay: 0.2 });
          L.show(0.5);
          s.at('case', 1.9);
          T.part('c').pulse(0.8, { by: 1.12 });
          s.at('case', 3.4);
          T.part('b').pulse(0.8, { by: 1.12 });
          const tx = L.P(-5)[0];
          const target = s.arrow([tx, 385], [tx, 455], { c: 'green', w: 7 });
          target.draw(0.5);
          s.label('要 $-5$', [tx, 355], { size: 46, c: 'green' }).show();
          [[1, -14, 'p1'], [-1, 14, 'p2'], [-2, 7, 'p3'], [2, -7, 'p4']].forEach(([p, q, mk], i) => {
            const ok = i === 3;
            const y = 90 + i * 72;
            const c = ok ? 'green' : 'dim';
            s.at(mk, -0.1);
            const n = (v) => (v < 0 ? `(${v})` : v);
            const l = s.tex(`${p < 0 ? n(p) : p}+${n(q)}=${p + q}`, [930, y], { size: 54, c });
            l.show();
            const k = s.num(0);
            const P = L.P(p + q);
            const d = s.dot(() => [lerp(800, P[0], k.v), lerp(y, P[1], k.v * k.v)], { c: ok ? 'green' : 'pink', r: 13 });
            d.show(0.2, { delay: 0.7 });
            k.to(1, 0.9, { delay: 0.7 });
            if (ok) {
              s.at(mk, 1.7);
              l.pulse(0.8, { by: 1.2 });
              target.pulse(0.9, { by: 1.6 });
            }
          });
          s.at('ans', -0.1);
          s.tex('=(x+2)(x-7)', [330, 245], { size: 76, c: 'green' }).show();
        },
      },
      {
        title: '一样高的，直接推到一起',
        say: '有时候不用这么费劲。[three]三块长方形，[same]高都是 3x，[push]直接推到一起，[w]宽是 x 加 2y 加 1。[eq]共同的高叫公因式，提到括号外面。[one]注意最后这一块：高 3x，宽是 1，不是 0。[miss]要是漏写这个 1，就白白丢了一块。',
        draw(s) {
          const x = 122;
          const y = 100;
          const H = 3 * x;
          const W = [x, 2 * y, 58];
          const Y = 130;
          const k = s.num(0);
          const far = [140, 380, 700];
          const near = [230, 230 + W[0], 230 + W[0] + W[1]];
          const X = (i) => lerp(far[i], near[i], k.v);
          const C = ['pink', 'blue', 'gold'];
          const R = W.map((w, i) => s.rect(() => X(i), Y, w, H, { c: C[i], fill: 0.42, w: 4 }));
          const N = ['3x^2', '6xy', '3x'].map((t, i) => s.tex(t, () => [X(i) + W[i] / 2, Y + H / 2], { size: i === 2 ? 40 : 56 }));
          s.at(0.2);
          s.group(R).pop(0.4, { gap: 0.2 });
          s.at('three', 0.2);
          s.group(N).show(0.4, { gap: 0.2 });
          s.at('same');
          const hs = W.map((w, i) => s.line(() => [X(i) - 14, Y], () => [X(i) - 14, Y + H], { c: 'green', w: 7 }));
          const hl = W.map((w, i) => s.tex('3x', () => [X(i) - 56, Y + H / 2], { size: 46, c: 'green' }));
          s.group(hs, hl).show(0.4, { gap: 0.12 });
          s.at('push', -0.1);
          s.group(hs.slice(1), hl.slice(1)).hide(0.3);
          k.to(1, 1.1);
          s.at('w', -0.1);
          const wl = ['x', '2y', '1'].map((t, i) => s.tex(t, [near[i] + W[i] / 2, Y - 34], { size: 48, c: C[i] }));
          s.group(wl).show(0.4, { gap: 0.45 });
          s.at('eq', -0.1);
          s.tex('3x^2+6xy+3x', [935, 250], { size: 60 }).show();
          const f = s.tex('=\\green{3x}(\\pink{x}+\\blue{2y}+\\p{o}{\\gold{1}})', [935, 360], { size: 66 });
          f.write(1.3, { delay: 0.6 });
          s.at('one', 0.2);
          R[2].pulse(0.9, { by: 2 });
          wl[2].pulse(0.9, { by: 1.5, delay: 1.6 });
          s.at('miss');
          s.group(R[2], N[2], wl[2], f.part('o')).dim(0.12, 0.4);
          s.at('miss', 2.2);
          s.group(R[2], N[2], wl[2], f.part('o')).undim(0.4);
          f.part('o').pulse(0.8, { by: 1.4, delay: 0.3 });
        },
      },
      {
        title: '拆到底',
        say: '分解要拆到底，[t0]就像 12 拆成 3 乘 2 乘 2。[t1]{$2x^2-8$|2 x 方减 8}，[t2]先提出 2，[t3]剩下的是平方差，还能再拆。[no]x 方加 4，就拆不动了。拆成积，好处看得见：[n1]57 方减 43 方，[n2]变成 100 乘 14，[n3]一眼就是 1400。[last]给一堆砖找到长和宽，难题就矮了一截。',
        draw(s) {
          const node = (t, p, o = {}) => s.tex(t, p, { size: 58, ...o });
          const leg = (a, b, c = 'dim') => s.line([lerp(a[0], b[0], 0.28), lerp(a[1], b[1], 0.33)], [lerp(a[0], b[0], 0.72), lerp(a[1], b[1], 0.67)], { c, w: 5 });
          const split = (from, kids, names, col) => {
            const L = kids.map((k) => leg(from, k));
            s.group(L).draw(0.4);
            const N = kids.map((k, i) => node(names[i], k, { c: col[i] }));
            s.group(N).pop(0.4, { delay: 0.3 });
          };
          s.at('t0', -0.6);
          node('12', [250, 85]).show();
          s.at('t0', 0.6);
          split([250, 85], [[160, 215], [340, 215]], ['3', '4'], ['gold', 'ink']);
          s.at('t0', 1.6);
          split([340, 215], [[270, 345], [410, 345]], ['2', '2'], ['gold', 'gold']);
          s.at('t1', -0.2);
          node('2x^2-8', [700, 85]).show();
          s.at('t2', 0.1);
          split([700, 85], [[590, 215], [810, 215]], ['2', 'x^2-4'], ['green', 'ink']);
          s.at('t3', 1.2);
          split([810, 215], [[700, 345], [920, 345]], ['x+2', 'x-2'], ['green', 'green']);
          s.at('no', -0.1);
          const q = node('x^2+4', [1110, 85], { c: 'dim' });
          q.show();
          const bx = s.rect(1015, 40, 190, 92, { c: 'red', w: 5 });
          bx.draw(0.6, { delay: 0.8 });
          s.at('n1', -0.2);
          const f = [s.tex('57^2-43^2', [215, 490], { size: 62 }), s.tex('=(57+43)(57-43)', [680, 490], { size: 62 }), s.tex('=\\gold{100}\\times14', [560, 580], { size: 62 }), s.tex('=\\green{1400}', [850, 580], { size: 70 })];
          f[0].show();
          s.at('n1', 1.2);
          f[1].write(1);
          s.at('n2', 0.2);
          f[2].show();
          s.at('n3', 0.2);
          f[3].pop();
          s.at('last', 0.3);
          f[3].pulse(0.9, { by: 1.15 });
        },
      },
    ],
  };
};
