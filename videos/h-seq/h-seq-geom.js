// 等比数列
// 核心画面：整排彩条放大 q 倍，往右挪一格，中间一段一段全部对上抵掉，只剩开头一段和末尾多出的一段
export default ({ range, clamp }) => {
  /** 第 d 天领多少元：第一天 1 分，每天翻倍 */
  const pay = (d) => 2 ** (d - 1) / 100;
  const yuan = (v) => (v < 10000 ? `${v.toFixed(2)} 元` : `${(v / 10000).toFixed(v < 1e5 ? 2 : 1)} 万元`);
  const n2 = (v) => String(+v.toFixed(2)).replace('-', '−');

  // 两排彩条。上排是 a1、a1q、…（首项取 1），下排是它的 z 倍，往右挪了 sh 段首项
  const LX = 90;
  const FULL = 1100;
  const T = 4;
  const sum = (q, k) => range(k).reduce((t, i) => t + q ** i, 0);
  const strips = (s, { q, z, sh, two, cut, y1 = 200, y2 = 330, h = 78 }) => {
    const u = () => FULL / sum(q(), T + 1);
    const at = (k) => sum(q(), k);
    const seg = (ctx, c, x, y, w, col, al) => {
      if (w < 0.5) return;
      ctx.fillStyle = c(col, 0.45 * al);
      ctx.strokeStyle = c(col, al);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.rect(x + 1.5, y, w - 3, h);
      ctx.fill();
      ctx.stroke();
    };
    const box = s.custom((ctx, { c }) => {
      const gone = 1 - 0.86 * cut();
      for (let k = 0; k < T; k++) seg(ctx, c, LX + at(k) * u(), y1, q() ** k * u(), 'blue', k ? gone : 1);
      if (two() > 0) for (let k = 0; k < T; k++) seg(ctx, c, LX + (at(k) * z() + sh()) * u(), y2, q() ** k * z() * u(), 'pink', two() * (k < T - 1 ? gone : 1));
    });
    const mid1 = (k) => () => [LX + (at(k) + q() ** k / 2) * u(), y1 + h / 2];
    const mid2 = (k) => () => [LX + ((at(k) + q() ** k / 2) * z() + sh()) * u(), y2 + h / 2];
    return { box, mid1, mid2, u, at, y1, y2, h };
  };

  // 纸：第 k 次涂掉剩下的一半
  const halves = (x, y, L, m) => {
    const out = [];
    let [a, b, w, h] = [x, y, L, L];
    for (let k = 0; k < m; k++) {
      if (k % 2 === 0) {
        out.push([a, b, w / 2, h]);
        a += w / 2;
        w /= 2;
      } else {
        out.push([a, b + h / 2, w, h / 2]);
        h /= 2;
      }
    }
    out.rest = [a, b, w, h];
    return out;
  };

  return {
    scenes: [
      {
        title: '两种工资',
        say: '干 30 天的活，工资有两种领法。[a]第一种，每天一万块。[b]第二种，第一天 1 分钱，[dbl]每天翻一倍。[ten]到第 10 天，才领 5 块 1 毛 2。[q]你选哪一种？',
        draw(s) {
          const d = s.num(0);
          const D = () => Math.floor(d.v + 1e-6);
          s.at(0.1);
          s.panel(50, 90, 500, 530).show(0.4);
          s.panel(620, 90, 610, 530).show(0.4);
          const day = s.label(() => (D() < 1 ? '30 天，怎么领？' : `第 **${D()}** 天`), [640, 46], { size: 44 });
          day.show(0.4);
          s.at('a');
          s.label('每天 **1 万元**', [300, 140], { size: 44, c: 'blue' }).show();
          const bill = s.custom((ctx, { c, a }) => {
            const m = Math.max(1, D());
            for (let i = 0; i < m; i++) {
              ctx.globalAlpha = a;
              ctx.fillStyle = c('blue', 0.35);
              ctx.strokeStyle = c('blue');
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.roundRect(150, 552 - i * 36, 300, 31, 6);
              ctx.fill();
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(300, 567.5 - i * 36, 9, 0, 7);
              ctx.stroke();
            }
          });
          bill.show(0.5, { delay: 0.3 });
          s.at('b');
          s.label('**1 分**，每天翻倍', [925, 140], { size: 44, c: 'gold' }).show();
          d.to(1, 0.1, { delay: 0.9 });
          s.custom((ctx, { c }) => {
            const m = D() < 1 ? 0 : 2 ** (D() - 1);
            for (let i = 0; i < m; i++) {
              const col = i % 32;
              const row = Math.floor(i / 32);
              ctx.fillStyle = c('gold', i >= m / 2 && m > 1 ? 1 : 0.7);
              ctx.beginPath();
              ctx.arc(677 + col * 16, 575 - row * 16, 6.3, 0, 7);
              ctx.fill();
            }
          }).show(0.3);
          s.label(() => (D() < 1 ? '' : `这天领 ${yuan(pay(D()))}`), [925, 225], { size: 46, c: 'gold' }).show(0.3, { delay: 0.9 });
          s.at('dbl');
          d.to(10, Math.max(3.4, s.span('dbl', 'ten') + 0.6), { ease: 'lin' });
          s.at('q');
          s.label('?', [80, 46], { size: 56, c: 'blue' }).pop();
          s.label('?', [1200, 46], { size: 56, c: 'gold' }).pop(0.5, { delay: 0.4 });
          day.pulse(0.8, { by: 1.2, delay: 0.8 });
        },
        ask: { q: '干满 30 天，哪一种领得多？', options: ['每天一万的多', '1 分钱翻倍的多', '差不多'], answer: 1, why: '每天一万，30 天是 30 万。翻倍的那个，后 20 天会发生什么？往下看。' },
      },
      {
        title: '第三十天',
        say: '前 20 天，翻倍的一直吃亏。[x]第 21 天，一天就超过一万。[up]再往后，整张图都装不下了。[d30]第 30 天，是 536 万多。[def]后一项总是前一项的同一个倍数，叫等比数列，这个倍数叫公比。[gen]到第 30 天，翻了 29 次倍，所以指数是{$n-1$|n 减 1}。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 30, step: 1, label: '第几天 $n$', fmt: (v) => `第 ${Math.round(v)} 天` });
          const N = () => Math.round(n.v);
          const base = 600;
          const top = 200;
          const X = (i) => 70 + (i - 1) * 38;
          const max = () => Math.max(13000, 1.05 * pay(n.v));
          const Y = (v) => base - ((base - top) * Math.min(v, max())) / max();
          s.at(0.1);
          s.line([50, base], [1220, base], { c: 'dim', w: 3 }).draw(0.6);
          s.custom((ctx, { c }) => {
            for (let i = 1; i <= 30; i++) {
              const v = clamp(n.v - i + 1);
              if (v <= 0) break;
              const h = Math.max(2, (base - Y(pay(i))) * v);
              ctx.fillStyle = c('gold', i === N() ? 0.75 : 0.4);
              ctx.fillRect(X(i), base - h, 28, h);
              ctx.strokeStyle = c('gold');
              ctx.lineWidth = 2;
              ctx.strokeRect(X(i), base - h, 28, h);
            }
          }).show(0.2);
          s.line(() => [50, Y(10000)], () => [1220, Y(10000)], { c: 'blue', w: 5 }).draw(0.8, { delay: 0.2 });
          s.label('每天 1 万元', () => [150, Y(10000) - 28], { size: 34, c: 'blue', bg: true }).show(0.4, { delay: 0.5 });
          const v = s.label(() => `第 **${N()}** 天：${yuan(pay(N()))}`, [300, 60], { size: 50, c: 'gold' });
          v.show(0.4, { delay: 0.3 });
          s.at(0.8);
          n.to(20, Math.max(2.5, s.marks.x - 1.1), { ease: 'lin' });
          s.at('x');
          n.to(21, 0.7);
          v.pulse(0.7, { by: 1.15, delay: 0.7 });
          s.at('up');
          n.to(30, Math.max(3, s.span('up', 'd30') + 0.4), { ease: 'lin' });
          s.at('d30', 1);
          v.pulse(0.8, { by: 1.15 });
          s.at('def', 0.2);
          range(26, 30).forEach((i, k) => {
            const h = (m) => base - ((base - top) * pay(m)) / (1.05 * pay(30));
            const l = s.link([X(i) + 10, h(i) - 8], [X(i + 1) + 6, h(i + 1) - 4], { bend: 26, c: 'green', w: 4 });
            l.draw(0.4, { delay: k * 0.45 });
            l.hide(0.3, { delay: 5.2 });
          });
          const x2 = s.label('每次 $\\times 2$', [880, 330], { size: 44, c: 'green' });
          x2.show(0.4, { delay: 0.6 });
          x2.hide(0.3, { delay: 5.2 });
          s.at('gen');
          s.tex(() => `a_{${N()}}=a_1\\times 2^{${N() - 1}}`, [900, 60], { size: 52 }).write(0.9);
          const g = s.tex('a_n=a_1\\,q^{\\p{e}{\\,n-1}}', [900, 145], { size: 66 });
          g.show(0.5, { delay: 1.8 });
          g.part('e').color('gold', 0.3, { delay: 2.4 });
          g.part('e').pulse(0.8, { by: 1.4, delay: 2.6 });
        },
      },
      {
        title: '挪一格',
        say: '加起来一共多少？先看短的：1、2、4、8。[copy]照抄一排，放大 2 倍，变成 2、4、8、16。[shift]往右挪一格，[match]中间的 2、4、8，上下全对上了。[cancel]一抵消，只剩两头：上面的 1，下面的 16。[ans]下面两份，上面一份，相减剩一份，就是 16 减 1，15。',
        draw(s) {
          const z = s.num(1);
          const sh = s.num(0);
          const two = s.num(0);
          const cut = s.num(0);
          const q = () => 2;
          const S = strips(s, { q, z: () => z.v, sh: () => sh.v, two: () => two.v, cut: () => cut.v });
          s.at(0.1);
          S.box.show(0.5);
          const t1 = range(T).map((k) => s.label(String(2 ** k), S.mid1(k), { size: 46, weight: 700 }));
          s.at(1.6);
          s.group(t1).pop(0.35, { gap: 0.45 });
          s.label('和 $S$', [LX, 158], { size: 38, c: 'blue', dir: 'right', gap: 0 }).show();
          s.at('copy');
          two.to(1, 0.4);
          const t2 = range(T).map((k) => s.label(() => String(Math.round(2 ** k * z.v)), S.mid2(k), { size: 46, weight: 700 }));
          s.group(t2).show(0.3);
          z.to(2, 1.6, { delay: 0.9 });
          s.label('放大 2 倍：$2S$', () => [LX + sh.v * S.u(), 446], { size: 38, c: 'pink', dir: 'right', gap: 0 }).show(0.4, { delay: 1.2 });
          s.at('shift');
          sh.to(1, 0.9);
          s.at('match');
          const mk = range(1, T).map((k) => s.rect(LX + S.at(k) * (FULL / 31) - 1, 188, 2 ** k * (FULL / 31) + 2, 232, { c: 'green', w: 5 }));
          s.group(mk).show(0.35, { gap: 0.4 });
          s.at('cancel');
          s.group(mk).hide(0.5);
          cut.to(1, 0.8);
          s.group(t1.slice(1), t2.slice(0, 3)).dim(0.12, 0.8);
          s.group(t1[0]).pulse(0.8, { by: 1.5, delay: 1.2 });
          s.group(t2[3]).pulse(0.8, { by: 1.5, delay: 1.9 });
          s.at('ans');
          s.tex('\\pink{2S}-\\blue{S}=\\pink{16}-\\blue{1}', [450, 560], { size: 62 }).write(1.6);
          s.tex('S=15', [970, 560], { size: 82, c: 'gold' }).pop(0.5, { delay: Math.max(2, s.marks.end - s.marks.ans - 0.9) });
        },
      },
      {
        title: '换个公比',
        say: '公比换成别的数呢？[slide]中间的总能对上，只剩开头一段，和末尾多出的一段。[f]首项减去多出来的那段，再除以{$1-q$|1 减 q}，就是和。[near]让公比慢慢变小，1.5，1.2，1.1，就要变成 1 了。',
        draw(s) {
          const q = s.num(2, { min: 1.1, max: 2.2, step: 0.1, label: '公比 $q$', fmt: n2 });
          const Q = () => q.v;
          const S = strips(s, { q: Q, z: Q, sh: () => 1, two: () => 1, cut: () => 0.72, y1: 150, y2: 265 });
          s.at(0.05);
          S.box.show(0.4);
          s.tex('\\blue{a_1}', [LX, 120], { size: 44, dir: 'right', gap: 0 }).show();
          s.tex('\\pink{a_1q^4}', S.mid2(3), { size: 48 }).show(0.4, { delay: 0.3 });
          s.label(() => `$q=${n2(q.v)}$`, [640, 75], { size: 54, c: 'gold' }).show(0.4, { delay: 0.2 });
          s.at('slide');
          q.to(1.4, 1.8);
          s.wait(2);
          q.to(2.2, 1.8);
          s.wait(2);
          q.to(1.7, 1.4);
          s.at('f');
          const f = s.tex('S_n=\\frac{\\p{a}{\\blue{a_1}}-\\p{b}{\\pink{a_1q^n}}}{\\p{c}{1-q}}', [380, 500], { size: 70 });
          f.write(1.6);
          f.part('a').pulse(0.7, { by: 1.3, delay: 1.7 });
          f.part('b').pulse(0.7, { by: 1.3, delay: 2.5 });
          f.part('c').pulse(0.7, { by: 1.3, delay: 3.6 });
          s.label('首项是 1，4 项的和', [940, 435], { size: 38, c: 'dim' }).show(0.4, { delay: 1 });
          s.tex(() => `\\frac{1-${n2(q.v ** 4)}}{1-${n2(q.v)}}=${n2(sum(q.v, 4))}`, [940, 535], { size: 56 }).show(0.4, { delay: 1.2 });
          s.at('near', 1.2);
          q.to(1.5, 0.8);
          s.wait(1.4);
          q.to(1.2, 0.8);
          s.wait(1.2);
          q.to(1.1, 0.9);
          s.wait(1);
          f.part('c').color('red', 0.4);
          f.part('c').pulse(1, { by: 1.4 });
        },
        ask: { q: '公比真的等于 1 时，放大、挪一格、相减，还能算出和吗？', options: ['能，和别的公比一样', '不能，什么也算不出来'], answer: 1, why: '放大 1 倍，等于没有放大。两排一样长，减完会剩下什么？' },
      },
      {
        title: '公比等于 1',
        say: '公比是 1，放大等于没放大。[cancel]抵掉中间，两头也一样长，[zero]一减，0 等于 0，什么也没算出来，分母也成了 0。[eq]这时每一项都相等，[na]有几项，就是几个首项。[note]所以公比是字母时，先问：它会不会是 1？',
        draw(s) {
          const cut = s.num(0);
          const two = s.num(1);
          const S = strips(s, { q: () => 1, z: () => 1, sh: () => 1, two: () => two.v, cut: () => cut.v, y1: 130, y2: 245 });
          s.at(0.05);
          S.box.show(0.4);
          const a = range(T).map((k) => s.tex('\\blue{a_1}', S.mid1(k), { size: 44 }));
          const b = range(T).map((k) => s.tex('\\pink{a_1}', S.mid2(k), { size: 44 }));
          s.group(a, b).show(0.4);
          s.label('$q=1$', [640, 65], { size: 54, c: 'gold' }).show(0.4);
          s.at('cancel');
          cut.to(1, 0.8);
          s.group(a.slice(1), b.slice(0, 3)).dim(0.12, 0.8);
          s.group(a[0], b[3]).pulse(0.8, { by: 1.5, delay: 1.4 });
          s.at('zero');
          const z = s.tex('0=0', [380, 480], { size: 84, c: 'red' });
          z.pop(0.5, { delay: 0.5 });
          const fr = s.tex('S_n=\\frac{a_1-a_1}{1-1}', [900, 480], { size: 66 });
          fr.write(1, { delay: 1.8 });
          fr.color('red', 0.5, { delay: 3.2 });
          s.at('eq');
          s.group(z, fr).hide(0.4);
          cut.to(0, 0.8);
          s.group(a, b).undim(0.6);
          s.group(b).hide(0.4, { delay: 0.7 });
          two.to(0, 0.5, { delay: 0.7 });
          s.group(a).pulse(0.6, { by: 1.4, gap: 0.3, delay: 0.7 });
          s.at('na');
          s.tex('S_n=n\\,\\blue{a_1}', [640, 440], { size: 84 }).write(0.9);
          s.at('note', 0.4);
          s.label('$q\\ne1$ 用公式，$q=1$ 用 $na_1$', [640, 565], { size: 46, c: 'gold' }).show(0.6);
        },
      },
      {
        title: '越填越满',
        say: '公比比 1 小呢？[half]一张纸，先涂一半，[qt]再涂剩下的一半，再一半。[rest]没涂的那块，总和最后涂的一样大。[n10]涂 10 次，只剩一千零二十四分之一。[full]越来越满，可永远差一点点。',
        draw(s) {
          const n = s.num(0, { min: 1, max: 10, step: 1, label: '涂几次 $n$', fmt: (v) => `${Math.round(v)} 次` });
          const [x, y, L] = [80, 55, 560];
          const R = halves(x, y, L, 10);
          const N = () => Math.round(n.v);
          const cs = ['blue', 'green', 'violet', 'orange', 'lime', 'blue', 'green', 'violet', 'orange', 'lime'];
          s.at(0.05);
          s.rect(x, y, L, L, { c: 'ink', w: 5, glow: 0 }).draw(0.9);
          const paper = (ctx, c) => R.forEach(([a, b, w, h], k) => {
            const v = clamp(n.v - k);
            if (v <= 0) return;
            ctx.fillStyle = c(cs[k], 0.62);
            if (k % 2) ctx.fillRect(a, b, w * v, h);
            else ctx.fillRect(a, b, w, h * v);
            ctx.strokeStyle = c(cs[k]);
            ctx.lineWidth = 2;
            ctx.strokeRect(a, b, w, h);
          });
          s.custom((ctx, { c }) => paper(ctx, c)).show(0.1);
          const nm = R.slice(0, 4).map(([a, b, w, h], k) => s.tex(() => (N() > k ? `\\frac{1}{${2 ** (k + 1)}}` : ''), [a + w / 2, b + h / 2], { size: [84, 64, 50, 38, 30][k] }));
          s.at('half', 0.5);
          n.to(1, 0.9);
          nm[0].show(0.4, { delay: 0.7 });
          s.at('qt');
          n.to(2, 0.8);
          nm[1].show(0.4, { delay: 0.6 });
          s.wait(1.5);
          n.to(3, 0.7);
          nm[2].show(0.4, { delay: 0.5 });
          s.at('rest');
          const rest = s.rect(...[0, 1, 2, 3].map((i) => () => halves(x, y, L, N()).rest[i]), { c: 'pink', w: 6 });
          rest.show(0.3);
          rest.pulse(0.9, { by: 1.6, delay: 0.4 });
          const X = 960;
          s.label(() => `没涂的：$\\pink{\\frac{1}{${2 ** Math.max(1, N())}}}$`, [X, 105], { size: 52 }).show(0.4, { delay: 0.6 });
          s.at('n10', -0.2);
          nm.slice(3).forEach((o, i) => o.show(0.3, { delay: 0.3 + i * 0.25 }));
          n.to(10, 2.4, { ease: 'lin' });
          s.at('n10', 1);
          s.tex(() => `S_{${Math.max(1, N())}}=1-\\pink{\\frac{1}{${2 ** Math.max(1, N())}}}`, [X, 222], { size: 60 }).write(0.8);
          s.at('full');
          s.tex(() => `=${(1 - 0.5 ** Math.max(1, N())).toFixed(4)}`, [X, 320], { size: 66, c: 'gold' }).pop();
          // 放大镜：右上角那一小块
          const r0 = L / 8;
          const Z = 230;
          const [mx, my] = [X - Z / 2, 385];
          s.group(s.rect(x + L - r0, y, r0, r0, { c: 'ink', w: 2.5, glow: 0 }), s.line([x + L, y + r0], [mx, my + Z / 2], { c: 'ink', w: 2, dash: true })).show(0.4, { delay: 0.4 });
          s.custom((ctx, { c }) => {
            ctx.beginPath();
            ctx.rect(mx, my, Z, Z);
            ctx.fillStyle = c('bg');
            ctx.fill();
            ctx.save();
            ctx.clip();
            ctx.translate(mx, my);
            ctx.scale(Z / r0, Z / r0);
            ctx.translate(-(x + L - r0), -y);
            const lw = r0 / Z;
            R.forEach(([a, b, w, h], k) => {
              if (k >= N()) return;
              ctx.fillStyle = c(cs[k], 0.62);
              ctx.fillRect(a, b, w, h);
              ctx.strokeStyle = c(cs[k]);
              ctx.lineWidth = 2 * lw;
              ctx.strokeRect(a, b, w, h);
            });
            const q = halves(x, y, L, N()).rest;
            ctx.strokeStyle = c('pink');
            ctx.lineWidth = 8 * lw;
            ctx.strokeRect(q[0] + 4 * lw, q[1] + 4 * lw, q[2] - 8 * lw, q[3] - 8 * lw);
            ctx.restore();
            ctx.strokeStyle = c('ink');
            ctx.lineWidth = 3;
            ctx.strokeRect(mx, my, Z, Z);
          }).show(0.5, { delay: 0.8 });
          rest.pulse(0.9, { by: 1.8, delay: 1.8 });
        },
      },
      {
        title: '算工资',
        say: '回到工资。[b]1 分钱翻倍，30 天是 2 的 30 次方减 1 分，[ans]一千零七十三万多。[a]每天一万，只有 30 万。[fin]每次加一样多，走得稳；每次翻一倍，开头不起眼，后来谁也追不上。',
        draw(s) {
          const L = 540;
          const l = L * Math.sqrt(30 / 1073.74);
          const g = s.num(1);
          s.at(0.05);
          const box = s.rect(80, () => 610 - L * g.v ** 0.5, () => L * g.v ** 0.5, () => L * g.v ** 0.5, { c: 'gold', fill: 0.4, w: 4 });
          g.to(0.004, 0);
          box.show(0.3);
          s.label('1 分钱翻倍', [930, 90], { size: 40, c: 'gold' }).show(0.4, { delay: 0.3 });
          s.at('b', 0.2);
          g.to(1, Math.max(2.6, s.span('b', 'ans')), { ease: 'in' });
          s.tex('\\frac{2^{30}-1}{2-1}=2^{30}-1', [930, 180], { size: 54 }).write(1.6);
          s.at('ans');
          s.label('**1073.7** 万元', [930, 285], { size: 66, c: 'gold' }).pop();
          s.at('a');
          const sm = s.rect(80, 610 - l, l, l, { c: 'blue', fill: 0.85, w: 4 });
          sm.show(0.4);
          sm.pulse(0.9, { by: 1.8, delay: 0.3 });
          s.label('每天一万：**30** 万元', [930, 400], { size: 48, c: 'blue' }).show();
          s.at('fin', 0.3);
          s.tex('\\blue{a_n=a_1+(n-1)d}', [930, 505], { size: 44 }).show();
          s.at('fin', 2.4);
          s.tex('\\gold{a_n=a_1\\,q^{\\,n-1}}', [930, 585], { size: 48 }).show();
          box.pulse(1, { by: 2, delay: 2 });
        },
      },
    ],
  };
};
