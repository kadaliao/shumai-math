// 由递推求通项
// 核心画面：1、3、7、15 在数轴上越跳越远，看不出倍数；把原点搬到跳不动的 −1 去量，距离就是 2、4、8、16，次次翻倍
export default ({ range, lerp, clamp }) => {
  const n1 = (v) => String(+v.toFixed(2)).replace('-', '−');
  // 汉诺塔的走法：[盘子, 从, 到]
  const plan = (n, a = 0, b = 2, c = 1) => (n === 0 ? [] : [...plan(n - 1, a, c, b), [n, a, b], ...plan(n - 1, c, b, a)]);
  const PX = [230, 640, 1050];
  const BASE = 560;
  const DH = 58;
  const col = ['blue', 'green', 'violet', 'orange'];

  // 柱子和盘子。m 是已经走了几步（可以是小数），n 个盘子
  const tower = (s, n, m) => {
    const steps = plan(n);
    const peg = s.group(
      s.line([60, BASE + 5], [1220, BASE + 5], { c: 'dim', w: 8, glow: 0 }),
      PX.map((x) => s.line([x, 210], [x, BASE], { c: 'dim', w: 10, glow: 0 })),
    );
    const state = (k) => {
      const at = Array(n + 1).fill(0);
      const pos = [[], [], []];
      for (let d = n; d >= 1; d--) pos[0].push(d);
      for (let i = 0; i < k; i++) {
        const [d, a, b] = steps[i];
        pos[a].pop();
        pos[b].push(d);
        at[d] = b;
      }
      return pos;
    };
    const disks = s.custom((ctx, { c, a }) => {
      const v = clamp(m(), 0, steps.length);
      const k = Math.min(steps.length, Math.floor(v + 1e-6));
      const f = k < steps.length ? v - k : 0;
      const pos = state(k);
      const put = (d, x, y) => {
        const w = 110 + d * 52;
        ctx.globalAlpha = a;
        ctx.fillStyle = c(col[d - 1], 0.85);
        ctx.beginPath();
        ctx.roundRect(x - w / 2, y - DH + 4, w, DH - 8, 20);
        ctx.fill();
        ctx.fillStyle = c('bg');
        ctx.font = '700 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(d), x, y - DH / 2 + 1);
      };
      const mv = f > 1e-4 ? steps[k] : null;
      pos.forEach((q, p) => q.forEach((d, i) => {
        if (mv && mv[0] === d) return;
        put(d, PX[p], BASE - i * DH);
      }));
      if (mv) {
        const [d, p, q] = mv;
        const y0 = BASE - (pos[p].length - 1) * DH;
        const y1 = BASE - pos[q].length * DH;
        const top = 190;
        const e = (u) => u * u * (3 - 2 * u);
        const [x, y] = f < 0.28 ? [PX[p], lerp(y0, top, e(f / 0.28))] : f < 0.72 ? [lerp(PX[p], PX[q], e((f - 0.28) / 0.44)), top] : [PX[q], lerp(top, y1, e((f - 0.72) / 0.28))];
        put(d, x, y);
      }
    });
    return { peg, disks };
  };

  return {
    scenes: [
      {
        title: '搬盘子',
        say: '3 根柱子，3 个盘子，[rule]一次搬 1 个，大的不能压小的。[go]全搬到右边，最少几次？[cnt]1，2，3，4，5，6，[seven]7 次。[four]再加 1 个盘子，变成 4 个呢？',
        draw(s) {
          const m = s.num(0);
          const T = tower(s, 3, () => m.v);
          s.at(0.1);
          T.peg.show(0.4);
          T.disks.show(0.4, { delay: 0.2 });
          s.at('rule', 0.2);
          s.label('一次 1 个，小的在上', [340, 60], { size: 42 }).show();
          // 不许这样：大的压在小的上面
          const bad = s.group(
            s.rect(PX[1] - 81, BASE - DH + 4, 162, DH - 8, { c: 'blue', fill: 0.35, w: 4, glow: 0 }),
            s.rect(PX[1] - 133, BASE - 2 * DH + 4, 266, DH - 8, { c: 'violet', fill: 0.35, w: 4, glow: 0 }),
          );
          const x1 = s.line([PX[1] - 90, BASE - 130], [PX[1] + 90, BASE + 10], { c: 'red', w: 12 });
          const x2 = s.line([PX[1] + 90, BASE - 130], [PX[1] - 90, BASE + 10], { c: 'red', w: 12 });
          bad.show(0.4, { delay: 1.1 });
          s.group(x1, x2).draw(0.35, { gap: 0.25, delay: 1.9 });
          s.at('go');
          s.group(bad, x1, x2).hide(0.3);
          const ar = s.arrow([PX[0] + 60, 160], [PX[2] - 60, 160], { c: 'gold', w: 6 });
          ar.draw(1);
          s.at('cnt', -0.7);
          ar.hide(0.3);
          const ct = s.label(() => `第 **${Math.min(7, Math.floor(m.v + 0.4) || 1)}** 次`, [960, 60], { size: 60, c: 'gold' });
          ct.show(0.3);
          m.to(7, s.marks.seven - s.marks.cnt + 1, { ease: 'lin' });
          s.at('seven', 0.5);
          ct.pulse(0.6, { by: 1.2 });
          s.at('four', 0.2);
          s.group(T.disks, ct).hide(0.4);
          const F = tower(s, 4, () => 0);
          F.disks.show(0.5, { delay: 0.4 });
          s.label('4 个盘子：? 次', [940, 60], { size: 58, c: 'gold' }).pop(0.5, { delay: 1 });
        },
        ask: { q: '4 个盘子，最少要搬几次？', options: ['8 次', '14 次', '15 次'], answer: 2, why: '最大的那个盘子要搬，得先把上面 3 个全挪开。这一趟，刚才已经数过了。' },
      },
      {
        title: '两趟加一次',
        say: '想动最大的盘子，得先挪开上面 3 个，[a]要 7 次。[b]最大的搬 1 次。[c]那 3 个搬回来，又是 7 次。[sum]一共 15 次。[rec]多一个盘子，次数就翻倍再加 1。[seq]1，3，7，15，31。[big]64 个盘子，难道推 63 步？',
        draw(s) {
          const m = s.num(0);
          const T = tower(s, 4, () => m.v);
          s.at(0);
          T.peg.show(0.2);
          T.disks.show(0.2);
          const cnt = (t, x, c) => s.label(t, [x, 75], { size: 60, c });
          s.at(1);
          const box = s.rect(PX[0] - 150, BASE - 4 * DH - 4, 300, 3 * DH + 2, { c: 'gold', w: 5 });
          box.draw(0.8);
          s.at('a', -0.8);
          box.hide(0.3);
          m.to(7, Math.max(2.6, s.span('a', 'b') + 0.6), { ease: 'lin' });
          s.at('a', 0.4);
          const c1 = cnt('**7**', 400, 'gold');
          c1.pop();
          s.at('b', 0.1);
          m.to(8, 1.2, { ease: 'lin' });
          const c2 = cnt('+ **1**', 520, 'orange');
          c2.pop();
          s.at('c', -0.2);
          m.to(15, Math.max(2.8, s.span('c', 'sum') + 0.4), { ease: 'lin' });
          s.at('c', 0.8);
          const c3 = cnt('+ **7**', 660, 'gold');
          c3.pop();
          s.at('sum', 0.8);
          const c4 = cnt('= **15**', 820, 'ink');
          c4.pop();
          s.at('rec');
          s.group(T.peg, T.disks).dim(0.14, 0.5);
          const f = s.tex('a_{n+1}=\\p{x}{\\gold{2a_n}}\\p{y}{\\orange{{}+1}}', [640, 270], { size: 84 });
          f.write(1.2);
          f.part('x').pulse(0.7, { by: 1.25, delay: 1.4 });
          f.part('y').pulse(0.7, { by: 1.25, delay: 2.2 });
          s.at('seq');
          s.group(c1, c2, c3, c4).hide(0.4);
          s.at('seq', 0.8);
          const xs = [200, 420, 640, 860, 1080];
          const ns = [1, 3, 7, 15, 31].map((v, i) => s.label(`**${v}**`, [xs[i], 440], { size: 60 }));
          s.group(ns).pop(0.35, { gap: 0.55 });
          range(4).forEach((i) => s.link([xs[i] + 45, 440], [xs[i + 1] - 45, 440], { bend: 40, c: 'dim', w: 4 }).draw(0.3, { delay: 0.4 + i * 0.55 }));
          s.at('big', 0.4);
          s.tex('a_{64}=\\,?', [640, 575], { size: 72, c: 'red' }).pop();
        },
      },
      {
        title: '跳不动的数',
        say: '看成跳法：站在一个数上，下一步跳到它的 2 倍加 1。[j]从 1 出发，跳到 3，7，15，越跳越远。[z]从 0 出发，跳到 1。[neg]从负 2 出发，跳到负 3，往左走。[q]有没有一个数，怎么跳都不动？',
        draw(s) {
          const L = s.numline({ x: [-4, 16], at: [70, 400, 1140], step: 2, size: 34 });
          const X = (v) => [70 + ((v + 4) / 20) * 1140, 400];
          s.at(0.1);
          L.draw(0.8);
          s.tex('x\\ \\to\\ 2x+1', [640, 90], { size: 72 }).write(1, { delay: 0.6 });
          s.at(2.2);
          const d5 = s.dot(X(5), { c: 'ink', r: 13 });
          const h5 = s.link([X(5)[0], 384], [X(11)[0], 384], { bend: 110, c: 'ink', w: 6 });
          const l5 = s.tex('2\\times5+1=11', [X(8)[0], 210], { size: 52 });
          d5.pop();
          h5.draw(0.9, { delay: 0.7 });
          l5.show(0.4, { delay: 0.9 });
          s.at('j', -0.4);
          s.group(d5, h5, l5).hide(0.3);
          const hop = (a, b, c, d, bend) => {
            const [p, q] = [X(a), X(b)];
            const l = s.link([p[0], p[1] - 16], [q[0], q[1] - 16], { bend, c, w: 6 });
            l.draw(0.7, { delay: d });
            s.dot([q[0], q[1]], { c, r: 11 }).pop(0.3, { delay: d + 0.6 });
          };
          s.at('j', -0.2);
          s.dot(X(1), { c: 'blue', r: 13 }).pop();
          hop(1, 3, 'blue', 0.7, 45);
          hop(3, 7, 'blue', 1.7, 80);
          hop(7, 15, 'blue', 2.6, 130);
          s.at('z');
          s.dot(X(0), { c: 'green', r: 13 }).pop();
          hop(0, 1, 'green', 0.8, 28);
          s.at('neg');
          s.dot(X(-2), { c: 'pink', r: 13 }).pop();
          hop(-2, -3, 'pink', 1, -28);
          s.at('q', 0.4);
          const g = s.num(-3);
          const pr = s.label('?', () => [X(g.v)[0], 500], { size: 64, c: 'gold' });
          pr.pop();
          g.to(6, 1.9, { delay: 0.4 });
          s.wait(2.4);
          g.to(1, 1.2);
        },
        ask: { q: '有没有一个数，乘 2 再加 1，还是它自己？', options: ['没有，跳了总会动', '有，是 0', '有，是 −1'], answer: 2, why: '0 会跳到 1。−1 乘 2 是 −2，再加 1，还是 −1。' },
      },
      {
        title: '搬原点',
        say: '负 1 乘 2 再加 1，还是负 1。[pin]它叫不动点。[from]从它出发去量：[d1]1 离它 2，3 离它 4，7 离它 8，15 离它 16。[dbl]次次翻倍！[f]所以{$a_n+1$|a n 加 1}是等比数列，等于 2 的 n 次方。[ans]减回 1，通项就有了。[drag]换个起点，照样翻倍；[still]从不动点出发，就一直不动。',
        draw(s) {
          const a = s.num(1, { min: -2, max: 1, step: 0.5, label: '起点 $a_1$', fmt: n1 });
          const lo = -10;
          const hi = 16;
          const X = (v) => 80 + ((v - lo) / (hi - lo)) * 1130;
          const Y = 190;
          const rows = s.num(0);
          const term = (k) => (a.v + 1) * 2 ** k - 1;
          s.at(0);
          s.numline({ x: [lo, hi], at: [80, Y, 1130], step: 2, size: 32 }).show(0.3);
          const loop = s.link([X(-1) - 14, Y - 16], [X(-1) + 14, Y - 16], { bend: 90, c: 'gold', w: 5 });
          const ft = s.tex('2\\times(-1)+1=-1', [860, 75], { size: 60 });
          ft.write(1.6, { delay: 0.2 });
          s.at('pin', -0.4);
          s.dot([X(-1), Y], { c: 'gold', r: 13 }).pop();
          loop.draw(0.7, { delay: 0.2 });
          const pn = s.label('不动点', [X(-1) - 34, Y - 45], { size: 36, c: 'gold', dir: 'left', gap: 0 });
          pn.show(0.4, { delay: 0.2 });
          s.at('from');
          s.group(ft, loop).hide(0.4);
          s.line([X(-1), Y], [X(-1), 575], { c: 'gold', w: 4, dash: true }).draw(0.8);
          s.custom((ctx, { c }) => {
            for (let k = 0; k < 4; k++) {
              const v = clamp(rows.v - k);
              if (v <= 0) continue;
              const y = 280 + k * 82;
              const x0 = X(-1);
              const x1 = lerp(x0, X(term(k)), v);
              ctx.strokeStyle = c('blue');
              ctx.fillStyle = c('blue', 0.35);
              ctx.lineWidth = 3;
              ctx.fillRect(Math.min(x0, x1), y - 28, Math.abs(x1 - x0), 56);
              ctx.strokeRect(Math.min(x0, x1), y - 28, Math.abs(x1 - x0), 56);
              ctx.beginPath();
              ctx.arc(X(term(k)), Y, 9, 0, 7);
              ctx.fillStyle = c('blue', v);
              ctx.fill();
            }
          }).show(0.1);
          range(4).forEach((k) => {
            const lab = s.label(() => `**${n1((a.v + 1) * 2 ** k)}**`, () => [X(term(k)) + (a.v >= -1 ? 34 : -34), 280 + k * 82], { size: 38 });
            s.at('d1', 0.3 + k * 1.05);
            rows.to(k + 1, 0.7);
            lab.show(0.3, { delay: 0.6 });
          });
          s.at('dbl', 0.2);
          range(3).forEach((k) => {
            const side = () => (a.v >= -1 ? -1 : 1);
            s.label('×2', () => [X(-1) + side() * 56, 321 + k * 82], { size: 36, c: 'green' }).show(0.3, { delay: k * 0.4 });
            s.arrow(() => [X(-1) + side() * 18, 290 + k * 82], () => [X(-1) + side() * 18, 352 + k * 82], { c: 'green', w: 5 }).draw(0.3, { delay: k * 0.4 });
          });
          s.at('f');
          const f1 = s.tex('\\blue{a_n+1}=2^n', [330, 75], { size: 68 });
          f1.write(1.2);
          s.at('ans', 0.3);
          const f2 = s.tex('a_n=2^n-1', [860, 75], { size: 80, c: 'gold' });
          f2.show(0.5);
          f2.pulse(0.8, { by: 1.15, delay: 0.8 });
          s.at('drag', -0.2);
          s.group(f1, f2).hide(0.3);
          s.tex(() => `a_n=(\\blue{${n1(a.v)}}+1)\\cdot2^{\\,n-1}-1`, [640, 75], { size: 64 }).show(0.4, { delay: 0.3 });
          a.to(0, 0.9, { delay: 0.2 });
          s.at('drag', 1.5);
          a.to(-2, 1.1);
          s.at('still', 0.3);
          a.to(-1, 0.9);
          pn.pulse(0.8, { by: 1.3, delay: 1 });
        },
      },
      {
        title: '加几才对',
        say: '换成乘 3 加 4：1，7，25，79。[four]也加 4？5，11，29，83。[mess]3 个 5 比 11 长一截，3 个 11 也比 29 长，对不齐。[fix]先找不动点：哪个数乘 3 加 4 还是自己？负 2。[two]离负 2 多远，就是加 2，[ok]3 段一拼，正好对齐。[pit]加几别照抄，要解出来。',
        draw(s) {
          // 金条是后一项，蓝条是 3 份前一项；都加上同一个数以后，对不对得齐
          const k = s.num(0, { min: 0, max: 5, step: 0.5, label: '每一项加几', fmt: n1 });
          const K = () => Math.round(k.v * 2) / 2;
          const A = [1, 7, 25, 79];
          const x0 = 90;
          const u = 12;
          const H = 50;
          const Y = (i) => 125 + i * 142;
          const grow = s.num(0);
          const three = s.num(0);
          s.at(0.1);
          s.tex('a_{n+1}=3a_n+4', [300, 62], { size: 56 }).write(1.2);
          s.label(() => (K() > 0 ? `每项加 **${n1(K())}**：` : '') + A.map((v) => n1(v + K())).join('，'), [900, 62], { size: 42, c: 'gold' }).show(0.4, { delay: 1 });
          s.custom((ctx, { c }) => {
            const num = (str, x, y, w) => {
              if (w < str.length * 17 + 12) return;
              ctx.fillStyle = c('ink');
              ctx.font = '700 32px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(str, x + w / 2, y + H / 2 + 2);
            };
            const bar = (x, y, w, name) => {
              ctx.fillStyle = c(name, 0.38);
              ctx.strokeStyle = c(name);
              ctx.lineWidth = 3;
              ctx.fillRect(x, y, w, H);
              ctx.strokeRect(x, y, w, H);
            };
            for (let i = 0; i < 3; i++) {
              const g = clamp(grow.v - i);
              const top = (A[i + 1] + k.v) * u;
              if (g > 0) {
                bar(x0, Y(i), top * g, 'gold');
              }
              const w = (A[i] + k.v) * u;
              const m = clamp(three.v - i) * 3;
              for (let q = 0; q < 3; q++) {
                const f = clamp(m - q);
                if (f <= 0) continue;
                bar(x0 + q * w, Y(i) + H + 6, w * f, 'blue');
              }
              if (m >= 3) {
                const [p, q] = [top, 3 * w].sort((a, b) => a - b);
                const hit = Math.abs(p - q) < 1;
                if (hit) {
                  ctx.strokeStyle = c('green');
                  ctx.lineWidth = 8;
                  ctx.beginPath();
                  ctx.moveTo(x0 + p, Y(i) - 10);
                  ctx.lineTo(x0 + p, Y(i) + 2 * H + 16);
                  ctx.stroke();
                } else {
                  ctx.fillStyle = c('red', 0.8);
                  ctx.fillRect(x0 + p, 3 * w > top ? Y(i) + H + 6 : Y(i), q - p, H);
                }
              }
              if (g > 0.95) num(n1(A[i + 1] + K()), x0, Y(i), top);
              for (let q = 0; q < 3; q++) if (m - q > 0.95) num(n1(A[i] + K()), x0 + q * w, Y(i) + H + 6, w);
            }
          }).show(0.1);
          s.at(1.3);
          grow.to(3, 2.2, { ease: 'lin' });
          s.at('four', 0.4);
          k.to(4, 1.4);
          s.at('mess', -0.2);
          three.to(1, 0.9, { ease: 'lin' });
          s.at('mess', 2.2);
          three.to(2, 0.9, { ease: 'lin' });
          s.at('mess', 3.6);
          three.to(3, 0.9, { ease: 'lin' });
          s.at('mess', 4.6);
          const off = () => K() * 2 - 4;
          const say2 = s.group(
            s.label(() => (off() === 0 ? '**次次对齐**' : ''), [900, 240], { size: 56, c: 'green' }),
            s.label(() => (off() === 0 ? '' : `**次次${off() > 0 ? '多' : '少'} ${n1(Math.abs(off()))}**`), [900, 240], { size: 56, c: 'red' }),
          );
          say2.pop();
          s.at('fix', 0.6);
          s.tex('x=3x+4\\ \\Rightarrow\\ x=\\green{-2}', [640, 588], { size: 56 }).write(2);
          s.at('two', 0.4);
          k.to(2, 1.8);
          s.at('ok', 0.2);
          say2.pulse(0.8, { by: 1.25 });
          s.at('pit', 0.2);
          k.to(4, 0.7);
          s.wait(1.5);
          k.to(2, 0.8);
        },
      },
      {
        title: '六十四个盘子',
        say: '有时要翻一翻：[dn]1，三分之二，四分之二，五分之二，看不出规律。[flip]取倒数，1，1.5，2，2.5，每次加 0.5。[idea]换个量法，乱的就整齐了。[back]回到汉诺塔，64 个盘子，[n]是 2 的 64 次方减 1 次。[yr]一秒一次，得五千八百多亿年，[age]宇宙才 138 亿年。',
        draw(s) {
          const f = s.num(0);
          const up = s.num(0);
          const a = [1, 2 / 3, 1 / 2, 2 / 5];
          const base = 540;
          const U = 165;
          const X = (i) => 250 + i * 215;
          s.at(0.1);
          const ax = s.line([110, base], [1050, base], { c: 'dim', w: 4 });
          ax.draw(0.6);
          const bars = s.custom((ctx, { c }) => {
            a.forEach((v, i) => {
              const w = clamp(up.v - i);
              const h = lerp(v, 1 / v, f.v) * U * w;
              ctx.fillStyle = c('blue', 0.4);
              ctx.fillRect(X(i) - 60, base - h, 120, h);
              ctx.strokeStyle = c('blue');
              ctx.lineWidth = 4;
              ctx.strokeRect(X(i) - 60, base - h, 120, h);
            });
          });
          bars.show(0.1);
          s.at('dn', -0.3);
          up.to(4, 3.2, { ease: 'lin' });
          const n0 = ['1', '\\frac23', '\\frac24', '\\frac25'].map((q, i) => s.tex(q, [X(i), base - a[i] * U - 48], { size: 50 }));
          s.group(n0).show(0.3, { gap: 0.8, delay: 0.7 });
          s.at('flip', 0.3);
          s.group(n0).hide(0.3);
          f.to(1, 1.2);
          const n2 = ['1', '1.5', '2', '2.5'].map((q, i) => s.label(q, [X(i), base - U / a[i] - 34], { size: 48, weight: 700 }));
          s.group(n2).show(0.3, { gap: 0.4, delay: 1.2 });
          const st = range(3).map((i) => s.brace([X(i + 1) - 68, base - U / a[i + 1]], [X(i + 1) - 68, base - U / a[i]], { side: -1, c: 'green' }));
          st.push(...range(3).map((i) => s.label('+0.5', [X(i + 1) - 138, base - U * (1.25 + i / 2)], { size: 34, c: 'green' })));
          s.group(st).show(0.4, { gap: 0.2, delay: 2 });
          s.at('idea', 0.6);
          bars.pulse(0.8, { by: 1.6 });
          s.at('back', -0.2);
          s.group(ax, bars, n2, st).hide(0.4);
          const gone = s.num(0);
          s.custom((ctx, { c }) => {
            for (let i = 0; i < 64; i++) {
              const v = clamp(gone.v * 70 - i);
              if (v <= 0) continue;
              const w = 420 - i * 5.8;
              ctx.fillStyle = c(col[i % 4], 0.85 * v);
              ctx.fillRect(280 - w / 2, 440 - i * 6, w, 4.6);
            }
          }).show(0.1);
          s.line([40, 448], [520, 448], { c: 'dim', w: 6, glow: 0 }).show(0.3);
          gone.to(1, 1.8, { delay: 0.2, ease: 'lin' });
          s.at('n');
          s.tex('a_{64}=2^{64}-1', [880, 120], { size: 76, c: 'gold' }).write(1);
          s.label('18446744073709551615 次', [880, 220], { size: 38 }).show(0.4, { delay: 1.2 });
          s.at('yr', 0.6);
          const L = 1130;
          const b = s.num(0);
          s.rect(75, 505, () => Math.max(1, L * b.v), 46, { c: 'gold', fill: 0.5, w: 3 }).show(0.2);
          b.to(1, 1.8);
          s.label('约 **5845** 亿年', [880, 345], { size: 56, c: 'gold' }).show(0.4, { delay: 1 });
          s.at('age', 0.2);
          const u = s.rect(75, 580, (L * 138) / 5845, 46, { c: 'pink', fill: 0.8, w: 3 });
          u.show(0.3);
          u.pulse(0.8, { by: 2, delay: 0.3 });
          s.label('宇宙的年龄：138 亿年', [125, 603], { size: 40, c: 'pink', dir: 'right', gap: 0 }).show(0.4, { delay: 0.3 });
        },
      },
    ],
  };
};
