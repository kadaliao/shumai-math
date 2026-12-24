// 找规律与高斯求和
// 核心画面：1 到 100 的台阶，复制一份倒过来，严丝合缝拼成一个长方形
export default ({ PI, range, lerp, clamp }) => {
  /** 三刀切饼：三条弦，围出中间一个小三角 */
  const PIE = [400, 330];
  const R = 230;
  const cutAt = [PI / 2, (7 * PI) / 6, (11 * PI) / 6].map((th) => {
    const d = 50;
    const n = [Math.cos(th), Math.sin(th)];
    const t = [-n[1], n[0]];
    const h = Math.sqrt(R * R - d * d) + 34;
    return [[PIE[0] + n[0] * d - t[0] * h, PIE[1] + n[1] * d - t[1] * h], [PIE[0] + n[0] * d + t[0] * h, PIE[1] + n[1] * d + t[1] * h]];
  });
  const polar = (th, r) => [PIE[0] + Math.cos(th) * r, PIE[1] + Math.sin(th) * r];

  /** 台阶：n 列，第 i 列高 i 格，左下角在 (x0,y0)；第二份从原地滑出去、转半圈、盖上来 */
  const stairs = (s, { x0, y0, U, n, out, rot, back, two, gap = 3 }) => s.custom((ctx, { a, c }) => {
    const N = n();
    const k = Math.round(N);
    const cell = (x, y, col) => {
      ctx.beginPath();
      ctx.rect(x + gap / 2, y + gap / 2, U - gap, U - gap);
      ctx.fillStyle = c(col, 0.5);
      ctx.fill();
      if (gap > 1) {
        ctx.strokeStyle = c(col);
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    };
    const draw = (col) => {
      const w = k * U;
      for (let i = 0; i < k; i++) {
        if (gap > 1) for (let j = 0; j <= i; j++) cell(-w / 2 + i * U, w / 2 - (j + 1) * U, col);
        else {
          ctx.fillStyle = c(col, 0.75);
          ctx.fillRect(-w / 2 + i * U, w / 2 - (i + 1) * U, U - 0.8, (i + 1) * U);
        }
      }
    };
    const cx = x0 + (k * U) / 2;
    const cy = y0 - (k * U) / 2;
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(cx, cy);
    draw('blue');
    ctx.restore();
    if (two.v > 0) {
      ctx.save();
      ctx.globalAlpha = a * two.v;
      ctx.translate(cx + lerp(out.v, 0, back.v) * (k + 1.5) * U, cy - back.v * U);
      ctx.rotate(rot.v * PI);
      draw('pink');
      ctx.restore();
    }
  });

  return {
    scenes: [
      {
        title: '切一张饼',
        say: '一张大饼，不切，是 1 块。[c1]切一刀，2 块。[c2]再切一刀，最多 4 块。[seq]1，2，4，看出规律了吗？[q]那切三刀，最多能切成几块？',
        draw(s) {
          const pie = s.circle(PIE, R, { c: 'orange', fill: 0.35, w: 7 });
          s.at(0);
          pie.pop(0.6);
          const X = [780, 900, 1020, 1140];
          const nm = ['0 刀', '1 刀', '2 刀', '3 刀'].map((t, i) => s.label(t, [X[i], 400], { size: 36, c: 'dim' }));
          const vs = ['1', '2', '4', '?'].map((t, i) => s.label(t, [X[i], 320], { size: 88, c: i === 3 ? 'pink' : 'gold' }));
          s.at(1.4);
          s.group(nm[0], vs[0]).pop();
          const L = cutAt.map(([a, b]) => s.line(a, b, { c: 'ink', w: 7 }));
          s.at('c1', -0.2);
          L[0].draw(0.6);
          s.group(nm[1], vs[1]).pop(0.4, { delay: 0.8 });
          s.at('c2', -0.1);
          L[1].draw(0.6);
          s.group(nm[2], vs[2]).pop(0.4, { delay: 1.2 });
          s.at('seq');
          s.group(vs.slice(0, 3)).pulse(0.6, { by: 1.3, gap: 0.5 });
          s.at('q');
          s.group(nm[3], vs[3]).pop();
          vs[3].pulse(0.9, { by: 1.3, delay: 1.4 });
        },
        ask: { q: '1 刀最多 2 块，2 刀最多 4 块。3 刀最多切成几块？', options: ['6 块', '7 块', '8 块，每次翻一倍'], answer: 1, why: '光看前面几个数，很容易看走眼。真切一刀，数一数就知道。' },
      },
      {
        title: '真切一刀',
        say: '很多人猜 8 块。真切一刀看看：[c3]数一数，[n]1、2、3、4、5、6、7，只有 7 块！[dif]再看每次多了几块：多 1，多 2，多 3。[next]照这样，下一刀该多 4 块，11 块。[rule]猜出来的规律，一定要拿每个数去试一试。',
        draw(s) {
          s.circle(PIE, R, { c: 'orange', fill: 0.35, w: 7 }).show(0.1);
          const L = cutAt.map(([a, b]) => s.line(a, b, { c: 'ink', w: 7 }));
          s.at(0).group(L[0], L[1]).show(0.3);
          s.at('c3', -0.5);
          L[2].color('pink', 0);
          L[2].draw(0.8);
          const th = [PI / 2, (7 * PI) / 6, (11 * PI) / 6];
          const spot = [polar(0, 0), polar(th[0], 140), polar(th[0] + PI / 3, 178), polar(th[1], 140), polar(th[1] + PI / 3, 178), polar(th[2], 140), polar(th[2] + PI / 3, 178)];
          s.at('n', -0.1);
          s.group(spot.map((p, i) => s.label(String(i + 1), p, { size: 52, c: 'gold' }))).pop(0.3, { gap: 0.3 });
          const X = [730, 850, 970, 1090, 1210];
          const v = ['1', '2', '4', '7', '11'].map((t, i) => s.label(t, [X[i], 340], { size: 78, c: 'gold' }));
          s.at('n', 2.4);
          s.group(v.slice(0, 4)).pop(0.4, { gap: 0.12 });
          s.at('dif', 1.4);
          const arcs = range(4).map((i) => [s.link([X[i] + 8, 290], [X[i + 1] - 8, 290], { bend: -0.5, c: 'green', w: 5 }), s.label(`+${i + 1}`, [(X[i] + X[i + 1]) / 2, 215], { size: 46, c: 'green' })]);
          s.stagger(arcs.slice(0, 3), 0.65, (q) => s.group(q).show(0.4));
          s.at('next', 0.6);
          s.group(arcs[3]).show(0.4);
          v[4].pop(0.5, { delay: 1.4 });
          s.at('rule', 0.4);
          s.group(v).pulse(0.5, { by: 1.25, gap: 0.45 });
        },
      },
      {
        title: '第十个数',
        say: '再看这列数：3、7、11、15，[add]每次多 4。第 10 个数是多少？[go]不用一个个写，往后搭就是了。[ten]看第 10 根：最底下是一个 3，[nine]上面摞了几个 4？是 9 个，不是 10 个，[why]因为第一根还没开始加。[ans]3 加 9 个 4，是 39。',
        draw(s) {
          const n = s.num(4, { min: 1, max: 10, step: 1, label: '第几个', fmt: (v) => `第 ${Math.round(v)} 个` });
          const N = () => Math.round(n.v);
          const k = 10.2;
          const base = 590;
          const X = (i) => 90 + i * 74;
          const G = s.custom((ctx, { a, c }) => {
            for (let i = 0; i < 10; i++) {
              const q = clamp(n.v - i);
              if (q <= 0) continue;
              const hot = i === N() - 1;
              const al = a * q * (hot ? 1 : 0.55);
              ctx.globalAlpha = al;
              const box = (y, h, col) => {
                ctx.beginPath();
                ctx.roundRect(X(i), y - h + 2, 60, h - 3, 5);
                ctx.fillStyle = c(col, 0.45);
                ctx.fill();
                ctx.strokeStyle = c(col);
                ctx.lineWidth = 3;
                ctx.stroke();
              };
              box(base, 3 * k, 'blue');
              for (let j = 0; j < i; j++) box(base - (3 + 4 * j) * k, 4 * k, 'green');
              ctx.fillStyle = c('ink');
              ctx.font = '600 38px sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(String(3 + 4 * i), X(i) + 30, base - (3 + 4 * i) * k - 26);
            }
          });
          s.at(0);
          G.show(0.6);
          s.at('add', 0.2);
          const p4 = s.label('每次 **+4**', [560, 330], { size: 56, c: 'green' });
          p4.pop();
          p4.hide(0.3, { delay: s.span('add', 'go') - 0.4 });
          s.at('go', 0.5);
          n.to(10, 2.4, { ease: 'lin' });
          const rx = 1050;
          s.at('ten', 0.6);
          s.label(() => `第 **${N()}** 个数`, [rx, 130], { size: 54 }).show();
          s.label('1 个 3', [rx, 230], { size: 54, c: 'blue' }).pop(0.4, { delay: 1 });
          s.at('nine', 1.2);
          const nn = s.label(() => `**${N() - 1}** 个 4`, [rx, 320], { size: 54, c: 'green' });
          nn.pop();
          s.at('why', 0.4);
          nn.pulse(0.8, { by: 1.3 });
          s.at('ans');
          s.tex(() => `\\blue{3}+${N() - 1}\\times\\green{4}`, [rx, 440], { size: 62 }).write(0.7);
          s.tex(() => `=${3 + 4 * (N() - 1)}`, [rx, 535], { size: 84 }).pop(0.4, { delay: 1 });
        },
      },
      {
        title: '复制，倒过来',
        say: '从 1 加到 6，怎么算最快？[st]把它们搭成台阶，1 格，2 格，一直到 6 格。[copy]再复制一份，[turn]倒过来，[fit]一拼，严丝合缝，成了长方形！[sum]高 7，宽 6，一共 42 格。[half]可这是两份，除以 2，21。[any]台阶多长，都能这么拼。',
        draw(s) {
          const n = s.num(6, { min: 1, max: 10, step: 1, label: '加到', fmt: (v) => String(Math.round(v)) });
          const N = () => Math.round(n.v);
          const out = s.num(0);
          const rot = s.num(0);
          const back = s.num(0);
          const two = s.num(0);
          const U = 45;
          const x0 = 110;
          const y0 = 585;
          const f0 = s.label('1 + 2 + 3 + 4 + 5 + 6 = ?', [560, 130], { size: 76 });
          s.at(0);
          f0.show(0.4);
          const A = stairs(s, { x0, y0, U, n: () => n.v, out, rot, back, two });
          s.at('st');
          A.show(0.8);
          s.at('copy', -0.2);
          two.to(1, 0.3);
          out.to(1, 1);
          s.at('turn', -0.1);
          rot.to(1, 1);
          s.at('fit', -0.1);
          f0.hide(0.3);
          back.to(1, 1.1);
          const rx = 955;
          const H = s.label(() => `高 ${N() + 1}`, () => [x0 + N() * U + 18, y0 - ((N() + 1) * U) / 2], { size: 44, c: 'gold', dir: 'right', gap: 0 });
          const Wd = s.label(() => `宽 ${N()}`, () => [x0 + (N() * U) / 2, y0 + 30], { size: 40, c: 'gold' });
          s.at('sum', -0.2);
          s.group(H, Wd).show(0.4, { gap: 0.8 });
          s.at('sum', 1.6);
          s.tex(() => `${N() + 1}\\times ${N()}=${N() * (N() + 1)}`, [rx, 250], { size: 80 }).write(0.8);
          s.at('half', 0.6);
          s.tex(() => `${N() * (N() + 1)}\\div 2=\\blue{${(N() * (N() + 1)) / 2}}`, [rx, 390], { size: 80 }).write(0.8);
          s.at('any');
          n.to(10, 1.3, { ease: 'lin' });
          s.wait(2);
          n.to(6, 1, { ease: 'lin' });
        },
        ask: { q: '从 1 加到 100，两份台阶拼成的长方形，高 101，宽 100。那么 1 加到 100 等于多少？', options: ['10100', '5050'], answer: 1, why: '101 乘 100 是 10100，可那是两份台阶。一份要除以 2，5050。' },
      },
      {
        title: '从 1 加到 100',
        say: '两百多年前，老师让全班从 1 加到 100，[g]小高斯一下就报出了答案。[col]看这些台阶：最左边，1 和 100 凑成 101；[two]旁边，2 和 99，也是 101；[all]每一竖条都是 101，一共 100 条。[eq]101 乘 100，再除以 2，[ans]5050！',
        draw(s) {
          const one = s.num(1);
          const nil = s.num(0);
          const back = s.num(0);
          const two = s.num(0);
          const U = 5.1;
          const x0 = 90;
          const y0 = 610;
          s.at(0);
          const A = stairs(s, { x0, y0, U, n: () => 100, out: nil, rot: one, back, two, gap: 0.8 });
          A.show(1);
          s.at('g', -0.2);
          two.to(1, 0.6);
          back.to(1, 1);
          const rx = 930;
          const c0 = s.num(0);
          const bar = s.rect(() => x0 + Math.round(c0.v) * U - 3, y0 - 101 * U - 6, U + 6, 101 * U + 12, { c: 'gold', w: 5 });
          s.at('col', 1.4);
          bar.show(0.3);
          const t = s.label(() => `**${Math.round(c0.v) + 1}** + **${100 - Math.round(c0.v)}** = **101**`, [rx, 170], { size: 72, c: 'gold' });
          t.pop();
          s.at('two', 0.3);
          c0.to(1, 0.3);
          t.pulse(0.6, { by: 1.15 });
          s.at('all', 0.1);
          c0.to(99, 2.6, { ease: 'lin' });
          s.at('eq');
          s.tex('101\\times 100\\div 2', [rx, 330], { size: 80 }).write(1.2);
          s.at('ans');
          s.tex('=\\blue{5050}', [rx, 460], { size: 110 }).pop();
        },
      },
      {
        title: '围出正方形',
        say: '再看一个漂亮的。1 个方块，[three]外面包 3 个，[five]再包 5 个，[seven]再包 7 个，[sq]每包一圈，都正好是正方形！[eq]所以 1 加 3 加 5 加 7，就是 4 乘 4，16。[fin]碰到一长串数，先别急着算，画出来，看一看。',
        draw(s) {
          const k = s.num(1, { min: 1, max: 6, step: 1, label: '几圈', fmt: (v) => `${Math.round(v)} 圈` });
          const K = () => Math.round(k.v);
          const cs = ['gold', 'pink', 'blue', 'green', 'violet', 'orange'];
          const x0 = 110;
          const y0 = 600;
          const U = () => 86;
          const G = s.custom((ctx, { a, c }) => {
            const u = U();
            for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
              const L = Math.max(i, j);
              const q = clamp((k.v - L) * 1.6);
              if (q <= 0) continue;
              const d = (1 - q) * 40;
              ctx.globalAlpha = a * q;
              ctx.beginPath();
              ctx.roundRect(x0 + i * u + 3 + (i === L ? d : 0), y0 - (j + 1) * u + 3 - (j === L ? d : 0), u - 6, u - 6, 10);
              ctx.fillStyle = c(cs[L], 0.5);
              ctx.fill();
              ctx.strokeStyle = c(cs[L]);
              ctx.lineWidth = 3;
              ctx.stroke();
            }
          });
          s.at(0);
          G.show(0.4);
          const rx = 950;
          const odd = () => range(K()).map((i) => `\\${cs[i]}{${2 * i + 1}}`).join('+');
          const f = s.tex(odd, [rx, 200], { size: 56 });
          s.at('three', -0.4);
          f.show();
          ['three', 'five', 'seven'].forEach((m, i) => {
            s.at(m, 0.1);
            k.to(i + 2, 0.9);
          });
          s.at('sq', 0.3);
          const ring = s.rect(() => x0 - 5, () => y0 - K() * U() - 5, () => K() * U() + 10, () => K() * U() + 10, { c: 'ink', w: 6 });
          ring.draw(1);
          s.at('eq', 1.4);
          s.tex(() => `=${K()}\\times ${K()}`, [rx, 330], { size: 92 }).pop();
          s.tex(() => `=${K() * K()}`, [rx, 460], { size: 92 }).pop(0.5, { delay: 1 });
          s.at('fin', 0.3);
          k.to(6, 1.8, { ease: 'lin' });
          s.wait(3.4);
          k.to(4, 1, { ease: 'lin' });
        },
      },
    ],
  };
};
