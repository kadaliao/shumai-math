// 二项分布与超几何分布
// 核心画面：长度为 1 的纸带，每摸一次就按“黑、白”剪一刀，剪三轮归成四堆，就是分布列；放回时刀口位置不变，不放回时刀口跟着袋子变
export default ({ range, lerp, clamp }) => {
  const C = (n, k) => (k < 0 || k > n ? 0 : k === 0 ? 1 : (C(n, k - 1) * (n - k + 1)) / k);
  const BI = range(4).map((k) => C(3, k) * 0.4 ** k * 0.6 ** (3 - k));
  /** 袋子里 N 个球，黑球占四成，不放回摸 3 个，摸到 k 个黑球的概率 */
  const HY = (N, k) => (C(N * 0.4, k) * C(N * 0.6, 3 - k)) / C(N, 3);
  const f3 = (v) => v.toFixed(3);
  const COL = ['dim', 'blue', 'violet', 'pink'];

  const ball = (ctx, x, y, r, black, c, a = 1) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = black ? c('#1b1f33', a) : c('#eef1ff', a);
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, r * 0.12);
    ctx.strokeStyle = black ? c('gold', a) : c('dim', a);
    ctx.stroke();
    if (!black || r < 9) return;
    ctx.beginPath();
    ctx.ellipse(x - r * 0.34, y - r * 0.38, r * 0.26, r * 0.15, -0.7, 0, 7);
    ctx.fillStyle = c('ink', a * 0.75);
    ctx.fill();
  };
  /** 袋子：10 个球，前 4 个是黑的；gone(i) 说第 i 个还在不在 */
  const SPOT = [[-88, 60], [62, 8], [-30, -36], [30, 74], [-30, 66], [90, 62], [-72, 2], [-4, 18], [38, -40], [-86, -48]];
  const bag = (s, [x, y], gone = () => 0) => s.custom((ctx, { c }) => {
    ctx.fillStyle = c('orange', 0.12);
    ctx.strokeStyle = c('orange', 0.9);
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x - 82, y - 128);
    ctx.bezierCurveTo(x - 190, y - 30, x - 170, y + 125, x, y + 125);
    ctx.bezierCurveTo(x + 170, y + 125, x + 190, y - 30, x + 82, y - 128);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(x, y - 128, 82, 16, 0, 0, 7);
    ctx.stroke();
    SPOT.forEach(([u, v], i) => ball(ctx, x + u * 0.95, y + v, 25, i < 4, c, 1 - gone(i)));
  });
  const one = (s, at, black) => s.custom((ctx, { P, c }) => ball(ctx, ...P(at), 30, black, c));

  return {
    scenes: [
      {
        title: '放回去，还是不放回',
        say: '袋子里 10 个球，[w]6 个白，[k]4 个黑。摸 3 次。[a]第一种玩法，摸一个，看一眼，放回去再摸。[b]第二种，摸出来就搁在外面。[q]3 个全摸到黑球，哪种更容易？',
        draw(s) {
          const A = [320, 330];
          const B = [960, 330];
          const out = range(10).map(() => s.num(0));
          const outA = range(10).map(() => s.num(0));
          const bags = [bag(s, A, (i) => outA[i].v), bag(s, B, (i) => out[i].v)];
          s.at(0.1).group(bags[0]).pop(0.5);
          s.at(0.5).group(bags[1]).pop(0.5);
          const lift = (name, delay, base, i, gone, back, slot) => {
            const from = [base[0] + SPOT[i][0] * 0.95, base[1] + SPOT[i][1]];
            const top = [base[0], 105];
            const k = s.num(0);
            const m = s.num(0);
            const b = one(s, () => {
              const q = [lerp(from[0], top[0], k.v), lerp(from[1], top[1], k.v)];
              return back ? q : [lerp(q[0], base[0] - 90 + slot * 90, m.v), lerp(q[1], 535, m.v)];
            }, i < 4);
            s.at(name, delay);
            b.show(0.05);
            gone[i].to(1, 0.05);
            k.to(1, 0.5);
            if (back) {
              k.to(0, 0.5, { delay: 0.85 });
              b.hide(0.05, { delay: 1.35 });
              gone[i].to(0, 0.05, { delay: 1.35 });
            } else m.to(1, 0.5, { delay: 0.75 });
          };
          const head = [s.label('放回', [A[0], 590], { size: 50, c: 'green', weight: 700 }), s.label('不放回', [B[0], 605], { size: 50, c: 'pink', weight: 700 })];
          const ring = (list, name, col) => {
            s.at(name, -0.1);
            for (const [x, y] of [A, B]) s.group(list.map((i) => s.circle([x + SPOT[i][0] * 0.95, y + SPOT[i][1]], 32, { c: col, w: 5 }))).pop(0.3, { gap: 0.05 }).hide(0.4, { delay: 1.3 });
          };
          ring(range(4, 10), 'w', 'ink');
          ring(range(4), 'k', 'gold');
          s.at('a', 0.2).group(head[0]).pop(0.4);
          lift('a', 1.4, A, 2, outA, true);
          lift('a', 3.1, A, 7, outA, true);
          s.at('b', -0.1).group(head[1]).pop(0.4);
          lift('b', 0.9, B, 1, out, false, 0);
          lift('b', 2.2, B, 6, out, false, 1);
          lift('b', 3.3, B, 0, out, false, 2);
          s.at('q', 1.4);
          s.group(bags).pulse(0.7, { by: 1.08, gap: 0.6 });
          s.label('3 个黑球？', [640, 330], { size: 48, c: 'gold', weight: 700 }).pop(0.4, { delay: 1.2 });
        },
        ask: { q: '10 个球里 4 个黑。摸 3 次全摸到黑球，哪种更容易？', options: ['放回更容易', '不放回更容易', '一样'], answer: 0, why: '不放回的话，黑球越摸越少，越来越难。到底差多少，用一条纸带来量。' },
      },
      {
        title: '剪纸带',
        say: '先看放回的。一条长度是 1 的纸带，代表全部可能。[c1]第一次摸，黑的占四成，剪开。[c2]第二次，球放回去了，还是四成，再剪。[c3]第三次，又剪，成了 8 段。[sort]按黑球的个数归堆：[k1]恰好 1 个黑球的，有 3 段，[same]每段都是 0.4 乘 0.6 乘 0.6，[sum]合起来 0.432。',
        draw(s) {
          const x0 = 90;
          const K = 1100;
          const Y = 190;
          const cut = range(3).map(() => s.num(0));
          const go = s.num(0);
          // 八段：三次摸到的颜色，1 是黑
          const segs = range(8).map((i) => {
            const w = [(i >> 2) & 1, (i >> 1) & 1, i & 1];
            let a = 0;
            let len = 1;
            w.forEach((b) => {
              if (!b) a += len * 0.4;
              len *= b ? 0.4 : 0.6;
            });
            return { w, a, len, n: w[0] + w[1] + w[2] };
          });
          const H = 62;
          const slotY = (n) => 160 + n * 118;
          segs.forEach((g) => {
            const mates = segs.filter((q) => q.n === g.n);
            g.home = [190 + mates.slice(0, mates.indexOf(g)).reduce((t, q) => t + q.len * K + 8, 0), slotY(g.n)];
          });
          const tape = s.custom((ctx, { p, c }) => {
            const L = cut.filter((q) => q.v > 0).length;
            segs.filter((g) => g.w.every((b, j) => j < L || !b)).forEach((g) => {
              // 只画已经剪开的段；剪过就裂开一点
              const long = g.w.slice(0, L).reduce((v, b) => v * (b ? 0.4 : 0.6), 1);
              const start = segs.filter((q) => q.w.slice(0, L).join() === g.w.slice(0, L).join()).reduce((v, q) => Math.min(v, q.a), 1);
              const push = g.w.reduce((t, b, j) => t + (j < L ? (b ? -1 : 1) * [16, 9, 5][j] * cut[j].v : 0), 0);
              const x = lerp(x0 + start * K + push, g.home[0], go.v);
              const y = lerp(Y, g.home[1], go.v) - Math.sin(go.v * Math.PI) * 20 * g.w[0];
              const n = go.v > 0.5 ? g.n : null;
              ctx.fillStyle = c(n === null ? 'gold' : COL[n], (n === null ? 0.35 + 0.2 * g.w[0] * cut[0].v : 0.55) * p);
              ctx.fillRect(x, y, long * K, H);
              ctx.strokeStyle = c(n === null ? 'gold' : COL[n]);
              ctx.lineWidth = 2;
              ctx.strokeRect(x, y, long * K, H);
              const show = 1 - go.v;
              g.w.forEach((b, j) => {
                if (cut[j].v < 0.5) return;
                const cx = x + (long * K) / 2 + (j - 1) * 23;
                ball(ctx, cx, lerp(Y + H + 34, y + H / 2, go.v), 10.5, b, c, Math.min(1, cut[j].v) * Math.max(show, go.v > 0.9 ? 1 : go.v));
              });
            });
          });
          s.at(0.2);
          tape.draw(0.8);
          const len = s.brace([x0, Y - 14], [x0 + K, Y - 14], { side: 1, label: '1', size: 44, c: 'dim' });
          len.show(0.5, { delay: 0.8 });
          tape.pulse(0.8, { by: 1.02, delay: 2.9 });
          const note = s.label('黑 0.4，白 0.6', [640, 400], { size: 54, c: 'gold', weight: 700 });
          s.at('c1', 0.6);
          len.hide(0.3);
          note.pop(0.4);
          cut[0].to(1, 0.5, { delay: 0.7 });
          s.at('c2', 0.8);
          note.pulse(0.7, { by: 1.2 });
          cut[1].to(1, 0.5, { delay: 1.4 });
          s.at('c3', 0.6);
          note.pulse(0.7, { by: 1.2 });
          cut[2].to(1, 0.5, { delay: 0.6 });
          s.at('sort', -0.2);
          note.hide(0.3);
          go.to(1, 1.2);
          s.group(range(4).map((n) => s.label(`${n} 黑`, [115, slotY(n) + H / 2], { size: 40, c: COL[n], weight: 700 }))).show(0.3, { gap: 0.1, delay: 0.6 });
          s.at('k1', -0.1);
          const hl = s.rect(182, slotY(1) - 8, 0.432 * K + 32, H + 16, { c: 'ink', w: 4 });
          hl.draw(0.6);
          s.at('same', 0.2);
          const f = s.tex('3\\times0.4\\times0.6^2=\\blue{0.432}', [985, slotY(1) + H / 2], { size: 48 });
          f.write(1.2);
          s.at('sum', 0.2);
          hl.pulse(0.7, { by: 1.6 });
          s.group([0, 2, 3].map((n) => s.tex(f3(BI[n]), [[640, 0, 720, 470][n], slotY(n) + H / 2], { size: 48, c: COL[n] }))).show(0.4, { gap: 0.3, delay: 0.4 });
        },
      },
      {
        title: '为什么有个 C',
        say: '3 段从哪来？[pick]三次里挑一次摸到黑，{$\\mathrm C_3^1$|C 三一}，3 种挑法。[gen]换成 n 次，恰好 k 次成功：先挑出是哪 k 次，[p]成功的乘 k 个 p，[q]没成的，乘 n 减 k 个 1 减 p。[name]这就是二项分布。[mean]平均呢？每次 0.4，三次 1.2 个，就是 n 乘 p。',
        draw(s) {
          const rows = range(3).map((r) => range(3).map((j) => {
            const b = j === r;
            return one(s, [330 + j * 105, 130 + r * 88], b);
          }));
          s.at(0.2);
          rows.forEach((r, i) => s.group(r).pop(0.35, { gap: 0.12, delay: i * 0.35 }));
          s.at('pick', 0.2);
          s.group(rows.map((r, i) => r[i])).pulse(0.7, { by: 1.45, gap: 0.45 });
          const c31 = s.tex('\\mathrm C_3^1=3', [900, 218], { size: 92, c: 'blue' });
          c31.write(0.7, { delay: 0.8 });
          s.at('gen', 0.2);
          const f = s.tex('P(X=k)=\\p{c}{\\blue{\\mathrm C_n^k}}\\;\\p{p}{\\gold{p^k}}\\;\\p{q}{(1-p)^{n-k}}', [640, 455], { size: 84 });
          f.write(1.6);
          f.part('c').pulse(0.8, { by: 1.3, delay: 1.9 });
          s.at('p', 0.1);
          f.part('p').pulse(0.8, { by: 1.35 });
          s.group(rows.map((r, i) => r[i])).pulse(0.6, { by: 1.4 });
          s.at('q', 0.1);
          f.part('q').pulse(0.9, { by: 1.2 });
          s.group(rows.map((r, i) => r.filter((x, j) => j !== i))).pulse(0.6, { by: 1.25, gap: 0.1 });
          s.at('name', -0.1);
          s.tex('X\\sim B(n,\\;p)', [900, 330], { size: 56, c: 'dim' }).write(0.8);
          f.pulse(0.7, { by: 1.05, delay: 0.7 });
          s.at('mean', 0.8);
          s.tex('E(X)=np=3\\times0.4=\\green{1.2}', [640, 585], { size: 62 }).write(1.6);
        },
      },
      {
        title: '不放回，刀口会动',
        say: '不放回呢？[c1]第一刀还是四成。[c2]摸走一个黑的，9 个球里只剩 3 个黑的，[c3]再下一刀，8 分之 2。[prod]三个全黑，乘起来是 30 分之 1；[vs]放回的是 0.064，差了将近一倍。[count]也可以直接数：10 个里挑 3 个，120 种；[k]1 黑 2 白，4 乘 15，60 种，[half]正好一半。这叫超几何分布。',
        draw(s) {
          const B = [235, 220];
          const out = range(10).map(() => s.num(0));
          const b = bag(s, B, (i) => out[i].v);
          s.at(0.1).group(b).pop(0.4);
          const X0 = 480;
          const K = 680;
          const YS = [115, 215, 315];
          const NUM = [[4, 10], [3, 9], [2, 8]];
          const bars = NUM.map(([a, n], i) => {
            const whole = s.rect(X0, YS[i] - 30, K, 60, { c: 'dim', w: 3, glow: 0 });
            const part = s.rect(X0, YS[i] - 30, (K * a) / n, 60, { c: 'gold', w: 3, fill: 0.5, glow: 0 });
            const t = s.tex(`\\frac{${a}}{${n}}`, [X0 + K + 45, YS[i]], { size: 46, c: 'gold' });
            return { whole, part, t };
          });
          const ghost = [1, 2].map((i) => s.line([X0 + K * 0.4, YS[i] - 42], [X0 + K * 0.4, YS[i] + 42], { c: 'green', w: 4, dash: [9, 8] }));
          const step = (name, i, off = 0) => {
            s.at(name, off);
            bars[i].whole.draw(0.5);
            bars[i].part.show(0.4, { delay: 0.4 });
            bars[i].t.show(0.4, { delay: 0.6 });
            if (i) ghost[i - 1].draw(0.4, { delay: 0.9 });
          };
          const outside = [];
          const take = (i, k) => {
            const from = [B[0] + SPOT[i][0] * 0.95, B[1] + SPOT[i][1]];
            const m = s.num(0);
            const o = one(s, () => [lerp(from[0], 145 + k * 90, m.v), lerp(from[1], 400, m.v)], true);
            o.show(0.05);
            outside.push(o);
            out[i].to(1, 0.05);
            m.to(1, 0.6);
          };
          step('c1', 0);
          s.at('c2', 0.2);
          take(2, 0);
          step('c2', 1, 1.4);
          s.at('c3', -0.5);
          take(1, 1);
          step('c3', 2, 0.1);
          s.at('prod', -0.2);
          take(0, 2);
          const pr = s.tex('\\frac4{10}\\times\\frac39\\times\\frac28=\\pink{\\frac1{30}}\\approx\\pink{0.033}', [800, 455], { size: 58 });
          pr.write(1.2, { delay: 0.3 });
          s.at('vs', 0.1);
          const vs = s.label('放回 0.064', [1000, 565], { size: 46, c: 'green' });
          vs.pop(0.4);
          s.at('count', -0.1);
          out.slice(0, 3).forEach((q) => q.to(0, 0.4));
          s.group(pr, vs, outside, bars.flatMap((x) => [x.whole, x.part, x.t]), ghost).hide(0.4);
          const f = s.tex('\\p{a}{\\frac{\\gold{\\mathrm C_4^1}\\cdot\\mathrm C_6^2}{\\mathrm C_{10}^3}}\\p{b}{=\\frac{\\gold{4}\\times15}{120}}\\p{c}{=\\pink{\\frac12}}', [820, 250], { size: 88 });
          'abc'.split('').forEach((q) => f.part(q).hidden());
          f.show(0);
          f.part('a').show(0.5, { delay: 0.6 });
          s.at('k', 0.1);
          f.part('a').pulse(0.7, { by: 1.12 });
          f.part('b').show(0.5, { delay: 1.2 });
          s.at('half', -0.1);
          f.part('c').show(0.4);
          s.label('超几何分布', [820, 440], { size: 60, c: 'pink', weight: 700 }).pop(0.4, { delay: 1.2 });
        },
        ask: { q: '不放回时，平均能摸到几个黑球？', options: ['比 1.2 个少', '正好也是 1.2 个', '比 1.2 个多'], answer: 1, why: '全黑变难了，可全白也变难了，两头一起往中间缩，平均数没动。下一段就能看见。' },
      },
      {
        title: '袋子越来越大',
        say: '绿的放回，粉的不放回。[shape]粉的两头矮，中间高，更集中，[mean]可平均都是 1.2。[big]把袋子变大，黑球还占四成。[go]20 个，40 个，200 个，[like]两组柱子越来越像！[why]200 个里拿走一两个，比例几乎没变。[use]所以从大批产品里抽几件，就当放回来算。',
        draw(s) {
          const n = s.num(10, { min: 10, max: 200, step: 5, label: '袋子里的球', fmt: (v) => `${Math.round(v)} 个` });
          const NN = () => Math.round(n.v / 5) * 5;
          const X = (k) => 160 + k * 185;
          const Y0 = 540;
          const K = 760;
          const G = range(4).map((k) => s.rect(X(k) - 62, Y0 - BI[k] * K, 58, BI[k] * K, { c: 'green', w: 3, fill: 0.5, glow: 0 }));
          const Q = range(4).map((k) => s.rect(X(k) + 4, () => Y0 - HY(NN(), k) * K, 58, () => HY(NN(), k) * K, { c: 'pink', w: 3, fill: 0.5, glow: 0 }));
          s.at(0.1);
          s.line([70, Y0], [810, Y0], { c: 'dim', w: 3, glow: 0 }).draw(0.5);
          s.group(range(4).map((k) => s.label(`${k} 黑`, [X(k), Y0 + 36], { size: 36, c: 'dim' }))).show(0.3, { gap: 0.08 });
          s.at(1.8).group(G).show(0.4, { gap: 0.12 });
          s.at(3.2).group(Q).show(0.4, { gap: 0.12 });
          const tG = range(4).map((k) => s.label(f3(BI[k]), [X(k) - 40, Y0 - BI[k] * K - 22], { size: 28, c: 'green' }));
          const tQ = range(4).map((k) => s.label(() => f3(HY(NN(), k)), () => [X(k) + 40, Y0 - HY(NN(), k) * K - 22], { size: 28, c: 'pink' }));
          // 袋子里的球：总数变多，黑球一直是四成
          const cloud = s.custom((ctx, { c }) => {
            const N = NN();
            const cols = Math.ceil(Math.sqrt(N * 1.25));
            const rows = Math.ceil(N / cols);
            const u = Math.min(330 / cols, 270 / rows, 60);
            for (let i = 0; i < N; i++) {
              const x = 1030 + ((i % cols) - (cols - 1) / 2) * u;
              const y = 250 + (Math.floor(i / cols) - (rows - 1) / 2) * u;
              ball(ctx, x, y, u * 0.4, (i * 2) % 5 < 2, c);
            }
          });
          s.at(0.7).group(cloud).show(0.4);
          s.label(() => `${NN()} 个球`, [1030, 450], { size: 48, weight: 700 }).show(0.3);
          s.at('shape', -0.2).group(tG, tQ).show(0.3, { gap: 0.05 });
          s.group(Q[0], Q[3]).pulse(0.6, { by: 1.3, delay: 0.3 });
          s.group(Q[1], Q[2]).pulse(0.6, { by: 1.3, delay: 1.3 });
          s.at('mean', 0.3);
          const m = s.tex('E(X)=\\green{1.2}=\\pink{1.2}', [620, 75], { size: 54 });
          m.write(0.9);
          s.at('big', 0.8);
          cloud.pulse(0.7, { by: 1.12 });
          s.at('go', 0.1);
          n.to(20, 0.5);
          n.to(40, 0.5, { delay: 1.2 });
          n.to(200, 1.2, { delay: 2.2 });
          s.at('like', 0.4);
          s.group(range(4).map((k) => [G[k], Q[k]])).pulse(0.6, { by: 1.25, gap: 0.1 });
          s.at('why', 0.6);
          cloud.pulse(0.6, { by: 1.05 });
          s.at('why', 2.4);
          s.tex(() => `\\frac{${0.4 * NN()}}{${NN()}}\\to\\frac{${0.4 * NN() - 1}}{${NN() - 1}}\\approx${f3((0.4 * NN() - 1) / (NN() - 1))}`, [1042, 550], { size: 47, c: 'gold' }).write(1);
          s.at('use', 1);
          s.group(Q).pulse(0.6, { by: 1.2, gap: 0.12 });
          s.group(G).pulse(0.6, { by: 1.2, gap: 0.12, delay: 1 });
        },
      },
      {
        title: '先问一句',
        say: '考试就在这儿挖坑。[a]从 10 件里抽 3 件，抽一件少一件，用超几何。[b]从大批产品里抽 3 件，比例几乎不动，用二项。[c]先问一句：[q]上一次摸完，下一次的机会变没变？[end2]放回还是不放回，差的就是这一刀。',
        draw(s) {
          const L = [310, 220];
          const R = [970, 220];
          // 抽出来的三件挪到上面排成一行
          const outA = [1, 5, 7].map((id) => ({ id, v: s.num(0) }));
          const outB = [110, 133, 47].map((id) => ({ id, v: s.num(0) }));
          const lay = (mid, n, cols, gap, r, rows, out, big) => s.custom((ctx, { c }) => {
            for (let i = 0; i < n; i++) {
              const j = out.findIndex((o) => o.id === i);
              const p = j < 0 ? 0 : out[j].v.v;
              const x = mid[0] + ((i % cols) - (cols - 1) / 2) * gap;
              const y = mid[1] + (Math.floor(i / cols) - (rows - 1) / 2) * gap;
              const black = n > 20 ? (i * 2) % 5 < 2 : i % 5 < 2;
              if (p > 0) ball(ctx, x, y, r, black, c, 0.16 * p);
              ball(ctx, lerp(x, mid[0] + (j - 1) * 62, p), lerp(y, 72, p), lerp(r, big, p), black, c, 1);
            }
          });
          const few = lay(L, 10, 5, 62, 25, 2, outA, 25);
          const many = lay(R, 200, 20, 21, 8.4, 10, outB, 20);
          s.at(0.2).group(few).pop(0.5);
          s.at(1).group(many).pop(0.5);
          const cutA = [s.num(0.4), s.num(0.4)];
          const W = 420;
          const strip = (x, y, v, col) => [
            s.rect(x - W / 2, y - 26, W, 52, { c: 'dim', w: 3, glow: 0 }),
            s.rect(x - W / 2, y - 26, () => W * v.v, 52, { c: col, w: 3, fill: 0.5, glow: 0 }),
            // 虚线是第一刀的位置，实线是现在的刀口
            s.line([x - W / 2 + 0.4 * W, y - 44], [x - W / 2 + 0.4 * W, y + 44], { c: 'dim', w: 3, dash: [8, 7], glow: 0 }),
            s.line(() => [x - W / 2 + v.v * W, y - 40], () => [x - W / 2 + v.v * W, y + 40], { c: 'ink', w: 6 }),
          ];
          s.at('a', 0.2);
          const sa = strip(L[0], 400, cutA[0], 'pink');
          s.group(sa).show(0.4);
          s.label(() => `黑球占 ${(cutA[0].v * 100).toFixed(1)}%`, [L[0], 470], { size: 38, c: 'dim' }).show(0.4);
          outA[0].v.to(1, 0.6, { delay: 0.8 });
          cutA[0].to(3 / 9, 0.5, { delay: 1.3 });
          outA[1].v.to(1, 0.6, { delay: 2.2 });
          cutA[0].to(2 / 8, 0.5, { delay: 2.7 });
          outA[2].v.to(1, 0.6, { delay: 3.5 });
          s.label('超几何', [L[0], 530], { size: 56, c: 'pink', weight: 700 }).pop(0.4, { delay: s.span('a', 'b') - 1.6 });
          s.at('b', 0.2);
          const sb = strip(R[0], 400, cutA[1], 'green');
          s.group(sb).show(0.4);
          s.label(() => `黑球占 ${(cutA[1].v * 100).toFixed(1)}%`, [R[0], 470], { size: 38, c: 'dim' }).show(0.4);
          outB[0].v.to(1, 0.6, { delay: 0.8 });
          cutA[1].to(79 / 199, 0.5, { delay: 1.3 });
          outB[1].v.to(1, 0.6, { delay: 2.2 });
          cutA[1].to(78 / 198, 0.5, { delay: 2.7 });
          outB[2].v.to(1, 0.6, { delay: 3.5 });
          s.label('二项', [R[0], 530], { size: 56, c: 'green', weight: 700 }).pop(0.4, { delay: s.span('b', 'c') - 1.2 });
          s.at('q', 0);
          s.label('下一次的机会，变没变？', [640, 604], { size: 50, c: 'gold', weight: 700 }).pop(0.5);
          // 两边一起从头剪一遍：左边的刀口退了一大截，右边几乎没动
          s.at('end2', -0.6);
          cutA[0].to(0.4, 0.5);
          cutA[1].to(0.4, 0.5);
          cutA[0].to(0.25, 1.1, { delay: 1 });
          cutA[1].to(78 / 198, 1.1, { delay: 1 });
          s.group(sa[3], sb[3]).pulse(0.7, { by: 1.5, delay: 2.4 });
        },
      },
    ],
  };
};
