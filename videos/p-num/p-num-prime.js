// 质数与合数
// 核心画面：100 盏灯，2 的倍数关掉、3 的倍数关掉、5 和 7 的倍数也关掉，最后还亮着的 25 盏就是质数
export default ({ range, clamp }) => {
  const isPrime = (n) => n > 1 && range(2, n).every((d) => n % d !== 0);
  const WHO = { 2: 'blue', 3: 'green', 5: 'orange', 7: 'pink' };
  const who = (n) => (n === 1 ? 1 : [2, 3, 5, 7].find((p) => n % p === 0 && n !== p) || 0);
  const U = 58;
  const [BX, BY] = [70, 40];
  const spot = (n) => [BX + ((n - 1) % 10) * U + U / 2, BY + Math.floor((n - 1) / 10) * U + U / 2];
  // wave(p) 是关灯的手走到了几号；关过的灯留一点那一轮的颜色
  const lamps = (ctx, c, wave, extra = () => 0) => {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let n = 1; n <= 100; n++) {
      const [x, y] = spot(n);
      let off = 0;
      let by = 0;
      for (const p of [1, 2, 3, 5, 7]) {
        const mine = p === 1 ? n === 1 : n % p === 0 && n !== p;
        if (!mine) continue;
        const q = clamp((wave(p) - n) / 3);
        if (q > 0 && !by) by = p;
        off = Math.max(off, q);
      }
      const ring = extra(n);
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, 7);
      ctx.fillStyle = by ? c(by === 1 ? 'dim' : WHO[by], 0.13 + 0.6 * (1 - off)) : c('gold', 0.75);
      ctx.fill();
      if (ring > 0) {
        ctx.strokeStyle = c('ink', ring);
        ctx.lineWidth = 5;
        ctx.stroke();
      }
      ctx.font = '27px KaTeX_Main, serif';
      ctx.fillStyle = by ? c('dim', 1 - 0.45 * off) : '#1b1400';
      ctx.fillText(String(n), x, y + 1);
    }
  };

  return {
    scenes: [
      {
        title: '关灯游戏',
        say: '100 盏灯，从 1 到 100，全都亮着。[r2]2 号留下，后面 2 的倍数，关掉！[r3]3 号留下，后面 3 的倍数，关掉！[q]就这么一轮一轮关下去，最后还亮着的，会是哪些灯？',
        draw(s) {
          const w = { 2: s.num(0), 3: s.num(0) };
          s.at(0);
          s.custom((ctx, { c }) => lamps(ctx, c, (p) => (w[p] ? w[p].v : 0))).show(0.5);
          const t2 = s.label('2 的倍数', [980, 200], { size: 72, c: 'blue', weight: 700 });
          const t3 = s.label('3 的倍数', [980, 340], { size: 72, c: 'green', weight: 700 });
          s.at('r2');
          s.wait(1);
          t2.pop();
          w[2].to(104, 2, { ease: 'lin' });
          s.at('r3');
          s.wait(1);
          t3.pop();
          w[3].to(104, 2, { ease: 'lin' });
          s.at('q');
          const q = s.label('最后剩谁？', [980, 500], { size: 72, c: 'gold', weight: 700 });
          q.pop();
          q.pulse(0.8, { by: 1.15, delay: 2.5 });
        },
      },
      {
        title: '只能排一长条',
        say: '先看看方块。[t12]12 个，能排成 3 排，胖胖的一块。[t7]7 个呢？两个一排、三个一排，怎么排都多出来，[strip]只能排成一长条。[name]像 7 这样的叫质数；[comp]像 12 这样，还能排出别的样子的，叫合数。[one]1 最特别，就一个方块，两边都不算。',
        draw(s) {
          const n = s.num(12, { min: 1, max: 30, step: 1, label: '方块', fmt: (v) => `${Math.round(v)} 个` });
          const N = () => clamp(Math.round(n.v), 1, 30);
          const force = s.num(0); // 演示时强行每排几个；0 表示挑最胖的排法
          const best = (m) => {
            let a = 1;
            for (let d = 2; d * d <= m; d++) if (m % d === 0) a = d;
            return a;
          };
          s.at(0);
          s.custom((ctx, { c }) => {
            const m = N();
            const rows = best(m);
            const f = Math.round(force.v);
            const cols = f || m / rows;
            const u = Math.min(68, 1100 / cols);
            const all = Math.ceil(m / cols);
            const col = m === 1 ? 'violet' : f ? 'red' : rows > 1 ? 'blue' : 'gold';
            for (let i = 0; i < m; i++) {
              const x = 640 + ((i % cols) - cols / 2) * u;
              const y = 300 + (Math.floor(i / cols) - all / 2) * u;
              const left = f && Math.floor(i / cols) === all - 1;
              ctx.fillStyle = c(f && !left ? 'dim' : col, 0.42);
              ctx.fillRect(x + 2, y + 2, u - 4, u - 4);
              ctx.strokeStyle = c(f && !left ? 'dim' : col);
              ctx.lineWidth = 3.5;
              ctx.strokeRect(x + 2, y + 2, u - 4, u - 4);
            }
          }).show(0.4);
          s.label(() => `${N()} 个`, [640, 68], { size: 76, weight: 700 }).show(0.4);
          s.at('t12');
          s.wait(0.6);
          const kind = s.label(() => {
            const m = N();
            if (m === 1) return '1：两边都不算';
            const r = best(m);
            return r > 1 ? `合数，能排成 ${r} 排` : '质数，只能排一长条';
          }, [640, 545], { size: 62, c: 'ink' });
          s.at('t7');
          n.to(7, 0.02);
          s.at('t7', 1);
          force.to(2, 0.02);
          s.at('t7', 2.2);
          force.to(3, 0.02);
          s.at('strip', -0.1);
          force.to(0, 0.02);
          s.at('name');
          kind.show(0.4);
          s.at('comp', -0.1);
          n.to(12, 0.02);
          s.at('one');
          n.to(1, 0.02);
          n.to(13, 0.02, { delay: s.span('one', 'end') + 0.1 });
        },
      },
      {
        title: '开始关灯',
        say: '规矩懂了，开始关灯。1 不算，[s1]先关掉。[s2]2 的倍数，关。[s3]3 的倍数，关。4 早就灭了，跳过。[s5]5 的倍数，关。[s7]7 的倍数，关。[left]停！还亮着的，一共 25 盏，它们就是 100 以内的质数。',
        draw(s) {
          const w = { 1: s.num(0), 2: s.num(0), 3: s.num(0), 5: s.num(0), 7: s.num(0) };
          s.at(0);
          s.custom((ctx, { c }) => lamps(ctx, c, (p) => w[p].v)).show(0.4);
          const on = () => range(1, 101).filter((n) => ![1, 2, 3, 5, 7].some((p) => (p === 1 ? n === 1 : n % p === 0 && n !== p) && w[p].v > n + 1)).length;
          s.label('亮着', [980, 110], { size: 48, c: 'dim' }).show(0.4);
          const cnt = s.label(() => `${on()} 盏`, [980, 200], { size: 110, c: 'gold', weight: 700 });
          cnt.show(0.4);
          s.at('s1');
          w[1].to(10, 0.5);
          const ps = [['s2', 2], ['s3', 3], ['s5', 5], ['s7', 7]];
          ['s2', 's3', 's5', 's7'].forEach((m, i) => {
            const p = ps[i][1];
            s.at(m);
            s.label(`${p} 的倍数`, [980, 330 + i * 76], { size: 52, c: WHO[p] }).show(0.3);
            w[p].to(104, 1.6, { ease: 'lin' });
          });
          s.at('left');
          cnt.pulse(0.9, { by: 1.3 });
          s.wait(1.6);
          s.group(range(1, 101).filter(isPrime).map((n) => s.circle(spot(n), 27, { c: 'gold', w: 5 }))).draw(0.3, { gap: 0.08 });
        },
      },
      {
        title: '为什么到 7 就停',
        say: '为什么关到 7 就停，不用关 11 的倍数？[go]看，22 早被 2 关了，33 早被 3 关了，[more]55 被 5 关，77 被 7 关，一个都没剩。[out]头一个没人管的，是 11 乘 11，121，[over]早就跑到 100 外面去了。[q]那 91 呢？它长得可真像质数。',
        draw(s) {
          const hi = s.num(0);
          s.at(0);
          s.custom((ctx, { c }) => lamps(ctx, c, () => 200, (n) => (n > 11 && n % 11 === 0 ? clamp(hi.v - (n / 11 - 2)) : n === 11 ? 1 : 0))).show(0.4);
          const rows = [22, 33, 44, 55, 66, 77, 88, 99];
          const line = (v, i) => s.group(s.label(`${v}`, [840, 70 + i * 54], { size: 46, font: 'serif' }), s.label(`被 ${who(v)} 关了`, [1020, 70 + i * 54], { size: 40, c: WHO[who(v)] }));
          const ls = rows.map(line);
          s.at('go');
          hi.to(3, 2.4, { ease: 'lin' });
          s.group(ls.slice(0, 3)).show(0.3, { gap: 0.8 });
          s.at('more', -0.3);
          hi.to(8, 3, { ease: 'lin' });
          s.group(ls.slice(3)).show(0.3, { gap: 0.55 });
          s.at('out');
          const big = s.label('11×11 = 121', [980, 545], { size: 66, c: 'red', weight: 700 });
          big.pop();
          s.at('over');
          big.pulse(0.8, { by: 1.15 });
          s.at('q');
          s.group(ls, big).hide(0.3);
          s.label('91 ？', [980, 300], { size: 150, c: 'gold', weight: 700 }).pop(0.5, { delay: 0.3 });
        },
        ask: { q: '91 是不是质数？', options: ['是，它拆不开', '不是，它能拆开'], answer: 1, why: '用 7 除一除：91 正好是 7 个 13。它是个冒牌货。' },
      },
      {
        title: '冒牌货',
        say: '91 个方块，[sq]每排 13 个，正好 7 排，它是合数！[more]还有几个也特别会装：51，57，87。[three]它们都是 3 的倍数。[rule]想知道 100 以内的数是不是质数，拿 2、3、5、7 挨个除一除，全都除不尽，才是真的。',
        draw(s) {
          const u = 46;
          const n = s.num(0);
          s.at(0);
          const t = s.label('91', [640, 70], { size: 90, font: 'serif', c: 'gold' });
          t.show(0.3);
          const sq = s.custom((ctx, { c }) => {
            for (let i = 0; i < 91; i++) {
              const a = clamp(n.v - i);
              if (a <= 0.01) continue;
              const x = 640 + ((i % 13) - 6.5) * u;
              const y = 150 + Math.floor(i / 13) * u;
              ctx.fillStyle = c('blue', 0.42 * a);
              ctx.fillRect(x + 2, y + 2, u - 4, u - 4);
              ctx.strokeStyle = c('blue', a);
              ctx.lineWidth = 3;
              ctx.strokeRect(x + 2, y + 2, u - 4, u - 4);
            }
          });
          sq.show(0.1);
          n.to(91, 2, { ease: 'lin' });
          s.at('sq');
          const dims = s.group(s.label('13', [640, 510], { size: 56 }), s.label('7', [295, 150 + 3.5 * u], { size: 56 }));
          dims.show(0.4);
          const eq = s.tex('91=7\\times13', [640, 590], { size: 72, c: 'green' });
          eq.pop(0.5, { delay: 0.6 });
          s.at('more').group(t, sq, dims, eq).hide(0.4);
          const xs = [200, 500, 800, 1080];
          const list = [['51', '3 \\times 17'], ['57', '3 \\times 19'], ['87', '3 \\times 29'], ['91', '7 \\times 13']];
          const cards = list.map(([v], i) => [s.panel(xs[i] - 120, 90, 240, 170, { c: 'gold' }), s.label(v, [xs[i], 175], { size: 96, font: 'serif', c: 'gold' })]);
          s.at('more', 0.25);
          cards.forEach((g, i) => s.group(g).show(0.4, { delay: 0.3 + i * 0.6 }));
          s.at('three');
          list.forEach(([, e], i) => s.tex(`=${e.replace(/^(\d)/, '\\pink{$1}')}`, [xs[i], 330], { size: 56 }).show(0.4, { delay: i * 0.45 }));
          s.at('rule');
          const tests = [2, 3, 5, 7].map((p, i) => s.group(s.circle([365 + i * 185, 500], 56, { c: WHO[p], w: 6, fill: 0.2 }), s.label(String(p), [365 + i * 185, 500], { size: 66, font: 'serif', c: WHO[p] })));
          tests.forEach((g, i) => g.pop(0.4, { delay: 2.2 + i * 0.45 }));
          tests.forEach((g, i) => g.pulse(0.5, { by: 1.2, delay: 5 + i * 0.4 }));
        },
      },
      {
        title: '拆到底',
        say: '合数都能一直拆下去。[t1]60，拆成 6 和 10，[t2]再拆，2、3、2、5，拆不动了。[b1]换个拆法，4 和 15，[b2]拆到底，2、2、3、5。[same]看，两棵树的果子一模一样！[fin]质数就是最小的零件，别的数，全是用它们拼出来的。',
        draw(s) {
          const node = (t, p, c, r = 46) => s.group(s.circle(p, r, { c, w: 6, fill: 0.2 }), s.label(t, p, { size: r > 40 ? 52 : 46, font: 'serif', c: 'ink' }));
          const edge = (a, b, ra, rb) => {
            const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
            const e = [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
            return s.line([a[0] + e[0] * ra, a[1] + e[1] * ra], [b[0] - e[0] * rb, b[1] - e[1] * rb], { c: 'dim', w: 5 });
          };
          const tree = (cx, l, r, ll, rr) => {
            const T = [cx, 90];
            const L = [cx - 140, 230];
            const R = [cx + 140, 230];
            const leaf = [-215, -75, 75, 215].map((d) => [cx + d, 390]);
            return {
              top: node('60', T, 'violet'),
              e1: s.group(edge(T, L, 46, 46), edge(T, R, 46, 46)),
              mid: [node(l, L, 'blue'), node(r, R, 'blue')],
              e2: s.group(edge(L, leaf[0], 46, 44), edge(L, leaf[1], 46, 44), edge(R, leaf[2], 46, 44), edge(R, leaf[3], 46, 44)),
              fruit: [...ll, ...rr].map((v, i) => ({ v, p: leaf[i], g: node(String(v), leaf[i], 'gold', 44) })),
            };
          };
          const A = tree(330, '6', '10', [2, 3], [2, 5]);
          const B = tree(950, '4', '15', [2, 2], [3, 5]);
          s.at(0);
          s.group(A.top).show(0.4);
          const grow = (t, m1, m2) => {
            s.at(m1, 0.5);
            t.e1.draw(0.5);
            s.group(t.mid).pop(0.4, { gap: 0.4, delay: 0.3 });
            s.at(m2, 0.4);
            t.e2.draw(0.5, { gap: 0.1 });
            t.fruit.forEach((f, i) => f.g.pop(0.35, { delay: 0.35 + i * 0.35 }));
          };
          grow(A, 't1', 't2');
          s.at('b1');
          s.group(B.top).show(0.4);
          grow(B, 'b1', 'b2');
          s.at('same');
          s.group(s.line([640, 60], [640, 440], { c: 'faint', w: 3, dash: true })).draw(0.5);
          for (const t of [A, B]) {
            const seq = [...t.fruit].sort((x, y) => x.v - y.v);
            seq.forEach((f, i) => f.g.pulse(0.5, { by: 1.25, delay: 0.3 + i * 0.4 }));
          }
          s.at('fin');
          s.tex('60=\\gold{2\\times2\\times3\\times5}', [640, 540], { size: 90 }).write(1.4);
        },
      },
    ],
  };
};
