// 二项式定理
// 核心画面：四个括号各出一个字母，拼成 16 个词，按 b 的个数站成 1、4、6、4、1 五堆；再乘一个括号，每一堆都复制两份，一份往左下，一份往右下
export default ({ range, lerp, clamp }) => {
  const LET = ['a', 'b'];
  const INK = { a: 'gold', b: 'blue' };
  /** 第 i 个词的四个字母，0 是 a，1 是 b */
  const word = (i, n = 4) => range(n).map((j) => (i >> (n - 1 - j)) & 1);
  const nb = (i) => word(i, 8).reduce((x, y) => x + y, 0);
  const C = (n, k) => (k === 0 || k === n ? 1 : C(n - 1, k - 1) + C(n - 1, k));
  const WORDS = range(16);
  const U = 31;
  // 一个词：四块字母牌
  const chip = (s, w, at) => s.custom((ctx, { P, c }) => {
    const [x, y] = P(at);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'italic 32px KaTeX_Math, serif';
    word(w).forEach((b, j) => {
      const X = x + (j - 1.5) * U;
      ctx.fillStyle = c(INK[LET[b]], b ? 0.32 : 0.22);
      ctx.beginPath();
      ctx.roundRect(X - U / 2 + 1, y - 20, U - 2, 40, 5);
      ctx.fill();
      ctx.fillStyle = c(INK[LET[b]]);
      ctx.fillText(LET[b], X, y + 1);
    });
  });
  const home = (i) => [115 + (i % 8) * 150, 465 + Math.floor(i / 8) * 90];

  return {
    scenes: [
      {
        title: '11 的几次方',
        say: '来算几个数。11；[e2]11 乘 11，121；[e3]再乘，1331；[e4]再乘，14641。[tri]拆开摆好，[sum]中间的每个数，都是肩膀上两个数的和！[q]是凑巧吗？',
        draw(s) {
          const rows = ['1', '11', '121', '1331', '14641'];
          const go = s.num(0);
          const Y = (n) => 85 + n * 118;
          const dig = rows.map((r, n) => [...r].map((d, k) => s.label(d, () => [lerp(560 + k * 42, 640 + (k - n / 2) * 132, go.v), Y(n)], { size: 70, weight: 700, c: 'gold' })));
          const lab = rows.map((r, n) => s.tex(n < 2 ? (n ? '11^1' : '11^0') : `11^${n}`, [200, Y(n)], { size: 50, c: 'dim' }));
          const row = (n) => {
            s.group(dig[n]).pop(0.4, { gap: 0.07 });
            lab[n].show(0.3);
          };
          s.at(0.3);
          row(1);
          s.at('e2');
          row(2);
          s.at('e3');
          row(3);
          s.at('e4');
          row(4);
          s.at('tri');
          row(0);
          go.to(1, 1.5);
          s.at('sum');
          const seat = (n, k) => [640 + (k - n / 2) * 132, Y(n)];
          const steps = [[2, 1], [3, 1], [3, 2], [4, 1], [4, 2], [4, 3]];
          s.stagger(steps, 0.62, ([n, k]) => {
            const end = seat(n, k);
            for (const j of [k - 1, k]) {
              const st = seat(n - 1, j);
              s.line([lerp(st[0], end[0], 0.3), lerp(st[1], end[1], 0.3) + 6], [lerp(st[0], end[0], 0.68), lerp(st[1], end[1], 0.68)], { c: 'pink', w: 5 }).draw(0.3);
            }
            dig[n][k].pulse(0.5, { by: 1.4, delay: 0.2 });
          });
          s.at('q', 0.2);
          s.label('凑巧？', [1080, 200], { size: 64, c: 'pink', weight: 700 }).pop(0.5);
          s.group(dig.map((r, n) => r.filter((x, k) => k > 0 && k < n))).pulse(0.7, { by: 1.3, gap: 0.12, delay: 0.6 });
        },
        ask: { q: '照这个规律，下一行该是 1、5、10、10、5、1。可 11 的 5 次方是 161051。怎么回事？', options: ['前面只是凑巧，到这里就不灵了', '规律还在，只是藏起来了'], answer: 1, why: '先弄明白这些数是怎么来的，最后再回来对一对，就知道它藏在哪儿了。' },
      },
      {
        title: '每个括号出一个',
        say: '11 就是 10 加 1。换成字母，a 加 b 的 4 次方，[four]就是四个括号连着乘。[pick]每个括号出一个字母，a 或者 b。[w1]全出 a，是 a 的 4 次方；[w2]这样拨，是两个 a 两个 b。[all]所有拨法走一遍，一共 16 种。',
        draw(s) {
          const sw = range(4).map(() => s.num(0));
          const X = (i) => 325 + i * 210;
          s.at(0.2);
          const f0 = s.tex('(10+1)^4', [640, 200], { size: 100 });
          f0.show(0.5);
          const f1 = s.tex('(\\gold{a}+\\blue{b})^4', [640, 200], { size: 100 });
          s.at(2);
          f0.become(f1, 0.7);
          s.at('four', -0.2).group(f1).hide(0.3);
          const box = s.custom((ctx, { c }) => {
            for (let i = 0; i < 4; i++) {
              const x = X(i);
              const v = sw[i].v;
              ctx.strokeStyle = c('ink', 0.85);
              ctx.lineWidth = 6;
              ctx.lineCap = 'round';
              for (const d of [-1, 1]) {
                ctx.beginPath();
                ctx.arc(x - d * 170, 190, 250, d < 0 ? Math.PI - 0.5 : -0.5, d < 0 ? Math.PI + 0.5 : 0.5);
                ctx.stroke();
              }
              ctx.fillStyle = c('ink', 0.1);
              ctx.beginPath();
              ctx.roundRect(x - 38, 95, 76, 190, 38);
              ctx.fill();
              ctx.fillStyle = c(v < 0.5 ? 'gold' : 'blue', 0.45);
              ctx.beginPath();
              ctx.arc(x, 137 + v * 106, 35, 0, 7);
              ctx.fill();
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.font = 'italic 58px KaTeX_Math, serif';
              ctx.fillStyle = c('gold', v < 0.5 ? 1 : 0.4);
              ctx.fillText('a', x, 134);
              ctx.fillStyle = c('blue', v < 0.5 ? 0.4 : 1);
              ctx.fillText('b', x, 242);
            }
          });
          s.at('four', 0.1).group(box).pop(0.5);
          s.at('pick', 0.8);
          s.stagger(sw, 0.35, (x) => {
            x.to(1, 0.3);
            x.to(0, 0.3, { delay: 0.8 });
          });
          s.at('w1', 0.2);
          const t1 = s.tex('\\gold{a}\\,\\gold{a}\\,\\gold{a}\\,\\gold{a}=\\gold{a^4}', [640, 385], { size: 72 });
          t1.write(0.8);
          s.at('w2', -0.1);
          t1.hide(0.3);
          sw[1].to(1, 0.4);
          sw[3].to(1, 0.4, { delay: 0.2 });
          const t2 = s.tex('\\gold{a}\\,\\blue{b}\\,\\gold{a}\\,\\blue{b}=\\gold{a^2}\\blue{b^2}', [640, 385], { size: 72 });
          t2.write(0.8, { delay: 0.5 });
          s.at('all', -0.1);
          t2.hide(0.3);
          const gap = Math.max(0.24, (s.span('all', 'end') - 1.1) / 16);
          WORDS.forEach((w) => {
            s.at('all', 0.2 + w * gap);
            word(w).forEach((b, j) => sw[j].to(b, 0.12));
            chip(s, w, home(w)).pop(0.3);
          });
          s.at('all', 0.2 + 16 * gap);
          s.label('2 × 2 × 2 × 2 = 16', [640, 365], { size: 48 }).show(0.4);
        },
        ask: { q: '这 16 个词里，恰好两个 a、两个 b 的有几个？', options: ['4 个', '6 个', '8 个，正好一半'], answer: 1, why: '光猜不算，把它们叫出来排一排队。' },
      },
      {
        title: '按 b 站队',
        say: '让它们按 b 的个数站队。[g0]没有 b 的，1 个。[g1]一个 b 的，4 个。[g2]两个 b 的，6 个。[g3]三个 b，4 个。[g4]四个 b，1 个。[same]同一堆乘出来都一样，合并就是系数。[c]为什么是 6？从 4 个括号里挑 2 个出 b，[co]正是组合数 {$\\mathrm C_4^2$|C 四二}。',
        draw(s) {
          const X = (k) => 180 + k * 230;
          const rank = WORDS.map((w) => WORDS.filter((v) => v < w && nb(v) === nb(w)).length);
          const go = range(5).map(() => s.num(0));
          const spot = (w) => [X(nb(w)), 400 - rank[w] * 58];
          const chips = WORDS.map((w) => chip(s, w, () => home(w).map((v, j) => lerp(v, spot(w)[j], go[nb(w)].v))));
          s.at(0).group(chips).show(0.3);
          const num = range(5).map((k) => s.label(String(C(4, k)), [X(k), 485], { size: 60, c: 'pink', weight: 700 }));
          range(5).forEach((k) => {
            s.at(`g${k}`, -0.2);
            go[k].to(1, 0.9);
            num[k].pop(0.4, { delay: 0.8 });
          });
          s.at('same', 0.2);
          const term = ['\\gold{a^4}', '\\gold{a^3}\\blue{b}', '\\gold{a^2}\\blue{b^2}', '\\gold{a}\\blue{b^3}', '\\blue{b^4}'];
          const terms = term.map((x, k) => s.tex(x, [X(k), 485], { size: 52 }));
          num.forEach((n, k) => {
            if (k % 4) n.to([X(k) - 60, 485], 0.6);
            else n.hide(0.3);
            terms[k].to([X(k) + (k % 4 ? 22 : 0), 485], 0);
          });
          s.group(terms).show(0.4, { gap: 0.15, delay: 0.3 });
          s.group(range(4).map((k) => s.tex('+', [X(k) + 113, 485], { size: 46, c: 'dim' }))).show(0.3, { gap: 0.15, delay: 0.5 });
          s.at('c');
          chips.forEach((x, w) => nb(w) !== 2 && x.dim(0.2, 0.4));
          const ring = [3, 5, 6, 9, 10, 12].map((w) => word(w).map((b, j) => b && s.rect(spot(w)[0] + (j - 2) * U, spot(w)[1] - 21, U, 42, { c: 'ink', w: 3.5, glow: 0 })).filter(Boolean));
          s.stagger(ring, 0.32, (r) => s.group(r).pop(0.3));
          s.at('co');
          s.group(range(5).map((k) => s.tex(`\\mathrm C_4^${k}`, [X(k), 580], { size: 54, c: 'pink' }))).show(0.4, { gap: 0.12 });
          chips.forEach((x, w) => nb(w) !== 2 && x.dim(1, 0.4, { delay: 0.8 }));
        },
      },
      {
        title: '再乘一个括号',
        say: '那肩膀上两个数的和呢？[r1]每多乘一个括号，每个词就复制成两份：[r2]一份添 a，往左下走；一份添 b，往右下走。[r3]所以每一堆，都是左肩来一份，右肩来一份。[r4]一行一行往下长，[r5]1、5、10、10、5、1。这就是杨辉三角。',
        draw(s) {
          const X = (n, k) => 560 + (k - n / 2) * 176;
          const Y = (n) => 62 + n * 101;
          // 第 n 行第 w 个词在自己那一堆里排第几：先放添 a 的，再放添 b 的
          const pile = (n, w) => {
            const mates = range(2 ** n).filter((v) => nb(v) === nb(w)).sort((x, y) => (x & 1) - (y & 1) || x - y);
            return [mates.indexOf(w), mates.length];
          };
          const at = (n, w) => {
            const [i, N] = pile(n, w);
            const row = N > 5 ? Math.ceil(N / 2) : N;
            return [X(n, nb(w)) + ((i % row) - (row - 1) / 2) * 23, Y(n) + 24 + Math.floor(i / row) * 21];
          };
          const nums = range(6).map((n) => range(n + 1).map((k) => s.label(String(C(n, k)), [X(n, k), Y(n) - 12], { size: 38, weight: 700 })));
          const top = s.swarm(1, { r: 9, c: 'ink', layout: () => at(0, 0) });
          s.at(0.2).group(top).pop(0.4);
          nums[0][0].show(0.4);
          const drop = (n, d = 1.1) => {
            const sw = s.swarm(2 ** n, { r: 9, c: 'gold', layout: (w) => at(n - 1, w >> 1) });
            sw.paintOnly((w) => w & 1, 'blue', 0);
            sw.show(0.15);
            sw.arrange((w) => at(n, w), d, { only: (w) => !(w & 1), delay: 0.15 });
            sw.arrange((w) => at(n, w), d, { only: (w) => w & 1, delay: n < 3 ? 0.9 : 0.3 });
            s.group(nums[n]).pop(0.3, { gap: 0.08, delay: d + (n < 3 ? 0.9 : 0.4) });
          };
          const key = [s.label('添 $\\gold{a}$ 往左下', [1090, 130], { size: 40, c: 'gold' }), s.label('添 $\\blue{b}$ 往右下', [1090, 195], { size: 40, c: 'blue' })];
          s.at(2.4).group(top, nums[0][0]).pulse(0.8, { by: 1.6 });
          s.at('r1', 0.6);
          drop(1, 1.4);
          s.at('r2');
          drop(2, 1.3);
          key[0].show(0.4, { delay: 0.2 });
          key[1].show(0.4, { delay: 2 });
          s.at('r3');
          drop(3, 1.3);
          s.at('r3', 2.6);
          s.group(nums[2][0], nums[2][1]).pulse(0.7, { by: 1.5 });
          nums[3][1].pulse(0.7, { by: 1.6, delay: 0.6 });
          s.tex('1+2=3', [1090, 340], { size: 52 }).show(0.4, { delay: 0.6 });
          s.at('r4');
          drop(4, 1.1);
          s.at('r5', -0.2);
          drop(5, 1.2);
          s.at('r5', 2.2);
          s.group(nums[4][1], nums[4][2]).pulse(0.7, { by: 1.5 });
          nums[5][2].pulse(0.7, { by: 1.6, delay: 0.6 });
          s.tex('4+6=10', [1090, 420], { size: 52 }).show(0.4, { delay: 0.6 });
        },
      },
      {
        title: '两种系数',
        say: '考试爱在这里挖坑。[set]1 加 2x 的 5 次方，[ten]x 平方这一项，二项式系数是 {$\\mathrm C_5^2$|C 五二}，10。[forty]可每个 b 都是 2x，两个 2 也要乘进来，项的系数是 40。[slide]换一换这个 2，灰的不动，[neg]粉的跟着变；换成负数，还会一正一负。[idx]还有，它是第 3 项，不是第 2 项：要从 0 次方数起。',
        draw(s) {
          const q = s.num(2, { min: -2, max: 2, step: 0.5, label: 'x 前面的数', fmt: (v) => String(v).replace('-', '−') });
          const X = (k) => 130 + k * 132;
          const Y0 = 300;
          const U1 = 2.3;
          const coef = (k) => C(5, k) * q.v ** k;
          const Q = () => Math.round(q.v * 2) / 2;
          const num = (k) => C(5, k) * Q() ** k;
          const nice = (v) => String(+v.toFixed(2)).replace('-', '−');
          const axis = s.line([60, Y0], [860, Y0], { c: 'dim', w: 3, glow: 0 });
          s.at(0.2).group(axis).draw(0.6);
          const f = s.tex(() => `(1${Q() < 0 ? '-' : '+'}\\pink{${Math.abs(Q())}}x)^5`, [1070, 110], { size: 68 });
          s.at('set').group(f).show(0.5);
          const grey = range(6).map((k) => s.rect(X(k) - 40, () => Y0 - C(5, k) * U1, 36, C(5, k) * U1, { c: 'dim', w: 2, fill: 0.5, glow: 0 }));
          const pink = range(6).map((k) => s.rect(X(k), () => Y0 - Math.max(0, coef(k)) * U1, 44, () => Math.abs(coef(k)) * U1, { c: 'pink', w: 2, fill: 0.55, glow: 0 }));
          const pow = range(6).map((k) => s.tex(k ? (k > 1 ? `x^${k}` : 'x') : '1', [X(k), 602], { size: 38, c: 'dim' }));
          s.at('set', 0.6).group(pow).show(0.3, { gap: 0.08 });
          s.group(grey).show(0.4, { gap: 0.1, delay: 0.3 });
          s.at('ten', 0.2);
          pow[2].color('gold');
          pow[2].pulse(0.7, { by: 1.5 });
          grey[2].pulse(0.8, { by: 2.5 });
          const a = s.tex('\\mathrm C_5^2=10', [1070, 250], { size: 58, c: 'dim' });
          a.write(0.8, { delay: 0.8 });
          s.at('forty', 1.2);
          s.group(pink).show(0.4, { gap: 0.08 });
          const val = range(6).map((k) => s.label(() => nice(num(k)), () => [X(k) + 22, Y0 - coef(k) * U1 + (coef(k) < 0 ? 24 : -24)], { size: 32, c: 'pink' }));
          s.group(val).show(0.3, { gap: 0.08, delay: 0.3 });
          s.tex(() => `10\\times\\pink{(${Q()})^2}=${num(2)}`, [1068, 350], { size: 44 }).write(0.9, { delay: 1 });
          s.at('slide', 0.2);
          q.to(1, 1.4);
          s.at('neg', 1.2);
          q.to(-2, 2.2);
          s.at('idx');
          const no = range(6).map((k) => s.label(`第 ${k + 1} 项`, [X(k), 555], { size: 28, c: k === 2 ? 'gold' : 'dim', bg: true }));
          s.group(no).pop(0.3, { gap: 0.25 });
          s.group(pow).pulse(0.6, { by: 1.6, gap: 0.3, delay: 3 });
          s.tex('T_{k+1}=\\mathrm C_n^k\\,a^{n-k}b^k', [1062, 480], { size: 44 }).show(0.5, { delay: 1.2 });
        },
      },
      {
        title: '藏在进位里',
        say: '回到 11 的 5 次方。按 10 加 1 展开，[row]从高位到低位，正是 1、5、10、10、5、1。可一格只装得下一位数，[c1]这个 10 往前进一，[c2]前面满了，再进一，[res]就成了 161051。规律一直都在。[fin]每个括号挑一个，再数有几种挑法，这就是二项式定理。',
        draw(s) {
          const X = (i) => 290 + i * 140;
          s.at(0.2);
          s.tex('11^5=(10+1)^5', [640, 110], { size: 76 }).write(0.9);
          const box = range(6).map((i) => s.rect(X(i) - 58, 250, 116, 130, { c: 'dim', w: 3.5, fill: 0.07, glow: 0 }));
          s.at('row', -1).group(box).draw(0.4, { gap: 0.06 });
          const name = ['十万', '万', '千', '百', '十', '个'];
          s.group(name.map((t, i) => s.label(t, [X(i), 222], { size: 30, c: 'dim' }))).show(0.3, { gap: 0.06, delay: 0.3 });
          const dig = [1, 5, 10, 10, 5, 1].map((v, i) => s.label(String(v), [X(i), 315], { size: 76, c: 'gold', weight: 700 }));
          s.at('row', 0.3).group(dig).pop(0.35, { gap: 0.28 });
          s.at('row', 3.2);
          s.group(dig[2], dig[3]).pulse(0.7, { by: 1.3, gap: 0.3 });
          s.at('c1', -1.6);
          s.group(box[3], box[2]).pulse(0.7, { by: 1.08, gap: 0.2 });
          const carry = (i) => {
            const one = s.label('+1', [X(i), 315], { size: 46, c: 'pink', weight: 700 });
            one.show(0.15);
            one.to([X(i) - 70, 425], 0.35, { ease: 'out' });
            one.to([X(i - 1), 425], 0.35, { delay: 0.35 });
            one.hide(0.25, { delay: 0.95 });
          };
          s.at('c1');
          carry(3);
          dig[3] = dig[3].set('0', 0.3);
          s.at('c1', 1);
          dig[2] = dig[2].set('11', 0.3, { c: 'pink' });
          s.at('c2');
          carry(2);
          dig[2] = dig[2].set('1', 0.3, { c: 'gold' });
          s.at('c2', 1);
          dig[1] = dig[1].set('6', 0.3);
          s.at('res').group(dig).pulse(0.6, { by: 1.35, gap: 0.12 });
          s.group(box).color('green', 0.4);
          s.at('fin', -0.1);
          s.tex('(\\gold{a}+\\blue{b})^n=\\cdots+\\pink{\\mathrm C_n^k}\\,\\gold{a^{n-k}}\\blue{b^k}+\\cdots', [640, 520], { size: 62 }).write(1.8);
        },
      },
    ],
  };
};
