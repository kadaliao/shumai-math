// 工程问题
// 核心画面：一面墙，两个人每天各砌几格，从两头往中间合拢；墙拉高一倍，合拢的日子还是第 6 天
export default ({ range, lerp, clamp }) => {
  const cross = (s, x, y, r = 26) => s.group(s.line([x - r, y - r], [x + r, y + r], { c: 'red', w: 9 }), s.line([x + r, y - r], [x - r, y + r], { c: 'red', w: 9 }));

  /** 墙：10 列，rows 行。甲从左边一列一列砌，乙从右边砌；t 是第几天 */
  const wall = (s, { x, bottom, cw, rows, rh, t, gap = 4 }) => s.custom((ctx, { a, c }) => {
    const R = Math.round(rows());
    const h = rh();
    const nA = R * t(); // 甲每天一整列
    const nB = ((R * 2) / 3) * t(); // 乙每天三分之二列
    for (let i = 0; i < 10; i++) for (let j = 0; j < R; j++) {
      const ka = i * R + j;
      const kb = (9 - i) * R + j;
      const qa = clamp(nA - ka);
      const qb = clamp(nB - kb);
      const X = x + i * cw + gap / 2;
      const Y = bottom - (j + 1) * h + gap / 2;
      const col = qa > 0 ? 'blue' : qb > 0 ? 'pink' : 'faint';
      const q = Math.max(qa, qb);
      ctx.beginPath();
      ctx.roundRect(X, Y, cw - gap, h - gap, Math.min(8, h * 0.16));
      ctx.globalAlpha = a;
      ctx.fillStyle = c(col, col === 'faint' ? 0.12 : 0.12 + 0.48 * q);
      ctx.fill();
      ctx.strokeStyle = c(col, col === 'faint' ? 0.6 : 0.95);
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });

  return {
    scenes: [
      {
        title: '越帮越忙？',
        say: '砌一面墙，甲一个人干，10 天砌完。[b]乙一个人干，要 15 天。[c]两个人一起干呢？有人张口就来：10 加 15，25 天！[odd]等等，甲自己才 10 天，来了个帮手，怎么反倒更慢了？[q]你估一估，到底要几天？',
        draw(s) {
          const u = 42;
          const x0 = 190;
          const day = (n, y, c, from = 0) => range(n).map((i) => s.rect(x0 + (from + i) * u, y, u - 5, 64, { c, fill: 0.42, w: 3, glow: 0 }));
          const A = day(10, 110, 'blue');
          const B = day(15, 230, 'pink');
          const na = s.label('甲', [130, 142], { size: 56, c: 'blue' });
          const nb = s.label('乙', [130, 262], { size: 56, c: 'pink' });
          s.at(0).group(na).show(0.3);
          s.at(0.5).group(A).pop(0.25, { gap: 0.16 });
          const ta = s.label('10 天', [x0 + 10 * u + 20, 142], { size: 48, c: 'blue', dir: 'right', gap: 0 });
          s.at(2.4);
          ta.show();
          s.at('b', -0.1).group(nb).show(0.3);
          s.group(B).pop(0.25, { gap: 0.1 });
          const tb = s.label('15 天', [x0 + 15 * u + 20, 262], { size: 48, c: 'pink', dir: 'right', gap: 0 });
          s.at('b', 1.6);
          tb.show();
          s.at('c', 2);
          const C1 = day(10, 400, 'blue');
          const C2 = day(15, 400, 'pink', 10);
          s.group(C1, C2).pop(0.25, { gap: 0.05 });
          const t = s.label('25 天？', [640, 520], { size: 72, c: 'gold' });
          t.pop(0.5, { delay: 1.3 });
          s.at('odd', 0.3);
          s.group(A).pulse(0.6, { by: 1.6, gap: 0.05 });
          s.at('odd', 2.4);
          cross(s, 810, 520).draw(0.3, { gap: 0.2 });
          s.at('q');
          s.label('? 天', [1100, 130], { size: 100, c: 'gold' }).pop();
        },
        ask: { q: '甲一个人要 10 天，乙一个人要 15 天。两个人一起砌，要几天？', options: ['25 天', '12 天半，取个中间数', '比 10 天还少'], answer: 2, why: '多了一个帮手，只会比甲自己干更快，所以肯定不到 10 天。到底几天，来砌一砌。' },
      },
      {
        title: '砌一砌',
        say: '墙有多大，题目没说。那就先假设是 30 格。[a]甲 10 天砌完，每天就是 3 格。[b]乙 15 天砌完，每天就是 2 格。[one]一起干，一天就是 5 格。[go]甲从左边砌，乙从右边砌，一天，两天，三天……[meet]第 6 天，正好合拢！',
        draw(s) {
          const t = s.num(0, { min: 0, max: 6, step: 1, label: '一起砌了', fmt: (v) => `${Math.round(v)} 天` });
          const cw = 78;
          const W = wall(s, { x: 250, bottom: 420, cw, rows: () => 3, rh: () => 78, t: () => t.v });
          s.at(0);
          W.show(0.6);
          const br = s.label('假设 30 格', [640, 130], { size: 50, c: 'dim' });
          s.at(2);
          br.show();
          const pa = s.person([165, 420], { h: 170, c: 'blue' });
          const pb = s.person([1115, 420], { h: 170, c: 'pink' });
          const la = s.label('甲 每天 **3** 格', [250, 480], { size: 44, c: 'blue', dir: 'right', gap: 0 });
          const lb = s.label('乙 每天 **2** 格', [1030, 480], { size: 44, c: 'pink', dir: 'left', gap: 0 });
          s.at('a');
          pa.pop();
          la.show(0.4, { delay: 1.2 });
          s.at('b');
          pb.pop();
          lb.show(0.4, { delay: 1.2 });
          s.at('one', -0.2);
          br.hide(0.3);
          t.to(1, 1.6, { ease: 'lin' });
          const d = s.label(() => `砌了 **${Math.floor(t.v + 0.02)}** 天`, [640, 110], { size: 64, c: 'gold' });
          d.show(0.4, { delay: 0.3 });
          const f = s.label('一天 3 + 2 = **5** 格', [640, 575], { size: 56 });
          f.show(0.4, { delay: 1 });
          s.at('go', 0.4);
          t.to(6, s.span('go', 'meet') + 0.6, { ease: 'lin' });
          s.at('meet', 1);
          f.hide(0.3);
          s.tex('30\\div 5=\\gold{6}', [640, 575], { size: 80 }).pop(0.5, { delay: 0.3 });
          s.group(pa, pb).pulse(0.7, { by: 1.12 });
        },
      },
      {
        title: '墙高一倍',
        say: '可 30 格是我们自己编的呀，要是墙更大呢？[up]把墙加高一倍，60 格。[who]甲还是 10 天砌完，每天就得砌 6 格；乙每天砌 4 格。[ten]一天一共 10 格。[six]60 除以 10，还是 6 天！[more]再高，90 格，还是 6 天。[see]墙变大，两个人每天砌的，也跟着变大。',
        draw(s) {
          const N = s.num(30, { min: 30, max: 90, step: 30, label: '这面墙有', fmt: (v) => `${Math.round(v / 30) * 30} 格` });
          const n = () => Math.round(N.v / 30) * 30;
          const bottom = 590;
          const x = 90;
          const cw = 62;
          const rh = 56;
          // 砖块按行长高：露出多少由 N 决定
          const W = s.custom((ctx, { a, c }) => {
            const R = N.v / 10;
            for (let j = 0; j < 9; j++) {
              const q = clamp(R - j);
              if (q <= 0) continue;
              for (let i = 0; i < 10; i++) {
                const col = i < 6 ? 'blue' : 'pink';
                ctx.globalAlpha = a * q;
                ctx.beginPath();
                ctx.roundRect(x + i * cw + 2, bottom - (j + 1) * rh + 2 - (1 - q) * 30, cw - 4, rh - 4, 8);
                ctx.fillStyle = c(col, 0.42);
                ctx.fill();
                ctx.strokeStyle = c(col, 0.9);
                ctx.lineWidth = 2;
                ctx.stroke();
              }
            }
          });
          s.at(0);
          W.show(0.5);
          const rows = [
            [() => `一共 **${n()}** 格`, 'ink', 'up', 1.4],
            [() => `甲 每天 **${n() / 10}** 格`, 'blue', 'who', 1.6],
            [() => `乙 每天 **${n() / 15}** 格`, 'pink', 'who', 4.4],
            [() => `一起 每天 **${n() / 6}** 格`, 'ink', 'ten', 0],
          ].map(([f, c, m, d], i) => {
            const l = s.label(f, [790, 130 + i * 80], { size: 48, c, dir: 'right', gap: 0 });
            s.at(m, d);
            l.show(0.4);
            return l;
          });
          s.at('up');
          N.to(60, 1.4);
          s.at('six');
          const f = s.tex(() => `${n()}\\div ${n() / 6}=\\gold{6}`, [980, 500], { size: 88 });
          f.pop();
          s.at('more');
          N.to(90, 1.4);
          s.at('more', 1.6);
          f.pulse(0.7, { by: 1.2 });
          s.at('see', 0.3);
          rows[0].pulse(0.7, { by: 1.2 });
          s.group(rows[1], rows[2], rows[3]).pulse(0.7, { by: 1.2, gap: 0.5, delay: 1.2 });
        },
      },
      {
        title: '干脆看成 1',
        say: '既然墙多大都一样，那就挑最省事的，把整面墙看成 1。[a]甲 10 天砌完，每天砌它的十分之一。[b]乙 15 天砌完，每天砌它的十五分之一。[sum]一起干，每天就是六分之一。[six]1 里面有 6 个六分之一，所以是 6 天。[can]能相加的，是每天干多少，不是要干多少天。',
        draw(s) {
          const x = 110;
          const L = 1060;
          const y = 150;
          const h = 110;
          const whole = s.rect(x, y, L, h, { c: 'violet', w: 6, fill: 0.08 });
          s.at(0);
          whole.draw(1);
          const one = s.brace([x, y - 8], [x + L, y - 8], { c: 'violet', side: 1, label: '1', lab: { size: 56 } });
          s.at(3.2);
          one.draw(0.7);
          s.at('a');
          const ta = range(1, 10).map((i) => s.line([x + (i * L) / 10, y], [x + (i * L) / 10, y + h], { c: 'faint', w: 2, glow: 0 }));
          s.group(ta).show(0.2, { gap: 0.05 });
          const A = s.rect(x, y, L / 10, h, { c: 'blue', fill: 0.55, w: 4 });
          A.pop(0.5, { delay: 1.8 });
          const fa = s.tex('\\blue{\\frac{1}{10}}', [365, 390], { size: 88 });
          fa.pop(0.5, { delay: 2 });
          s.at('b', -0.1);
          s.group(ta).hide(0.3);
          const tb = range(1, 15).map((i) => s.line([x + (i * L) / 15, y], [x + (i * L) / 15, y + h], { c: 'faint', w: 2, glow: 0 }));
          s.group(tb).show(0.2, { gap: 0.04 });
          const B = s.rect(x + (14 * L) / 15, y, L / 15, h, { c: 'pink', fill: 0.55, w: 4 });
          B.pop(0.5, { delay: 1.8 });
          const fb = s.tex('+\\pink{\\frac{1}{15}}', [510, 390], { size: 88 });
          fb.pop(0.5, { delay: 2 });
          s.at('sum', -0.1);
          s.group(tb).hide(0.3);
          B.move([-(14 * L) / 15 + L / 10, 0], 1);
          const fc = s.tex('=\\frac{3+2}{30}=\\gold{\\frac16}', [830, 390], { size: 88 });
          fc.write(1.4, { delay: 0.6 });
          s.at('six');
          const six = range(6).map((i) => s.rect(x + (i * L) / 6, y, L / 6, h, { c: 'gold', fill: i ? 0.3 : 0.02, w: 5 }));
          s.group(six).draw(0.4, { gap: 0.22 });
          s.group(range(6).map((i) => s.label(`第 ${i + 1} 天`, [x + ((i + 0.5) * L) / 6, y + h + 32], { size: 34, c: 'gold' }))).show(0.3, { gap: 0.22 });
          s.at('can');
          s.label('每天干多少', [390, 540], { size: 50, c: 'green' }).show();
          s.label('能加', [390, 605], { size: 40, c: 'green' }).show(0.4, { delay: 0.4 });
          s.label('要干几天', [880, 540], { size: 50, c: 'red' }).show(0.4, { delay: 2 });
          s.label('不能加', [880, 605], { size: 40, c: 'red' }).show(0.4, { delay: 2.4 });
        },
        ask: { q: '甲先一个人砌了 5 天，剩下的两人一起砌。算“还要几天”时，该用什么除以六分之一？', options: ['1，整面墙', '剩下的那部分'], answer: 1, why: '前 5 天已经砌好的，不用再砌了。先算出还剩多少，再看里面有几个六分之一。' },
      },
      {
        title: '先干一半',
        say: '甲先砌 5 天，[a]每天十分之一，5 天就是一半。[left]剩下的，也是一半。[both]接着两人一起砌，每天六分之一。[fit]一半里面，放得下几个六分之一？1 个，2 个，3 个！[ans]所以还要 3 天。',
        draw(s) {
          const x = 110;
          const L = 1060;
          const y = 210;
          const h = 130;
          s.at(0);
          s.rect(x, y, L, h, { c: 'violet', w: 6, fill: 0.06 }).show(0.4);
          const A = range(5).map((i) => s.rect(x + (i * L) / 10, y, L / 10, h, { c: 'blue', fill: 0.5, w: 4, glow: 0 }));
          s.at(0.5).group(A).pop(0.35, { gap: 0.3 });
          s.at('a', 1.4);
          s.brace([x, y - 10], [x + L / 2, y - 10], { c: 'blue', side: 1 }).draw(0.6);
          s.tex('\\blue{\\frac12}', [x + L / 4, y - 100], { size: 64 }).show(0.4, { delay: 0.3 });
          s.at('left');
          const r = s.rect(x + L / 2, y, L / 2, h, { c: 'ink', w: 5, dash: true });
          r.show();
          s.brace([x + L / 2, y - 10], [x + L, y - 10], { c: 'ink', side: 1 }).draw(0.6, { delay: 0.5 });
          s.tex('\\frac12', [x + (L * 3) / 4, y - 100], { size: 64 }).show(0.4, { delay: 0.8 });
          s.at('both', 0.6);
          const g = range(3).map((i) => s.rect(x + L / 2 + (i * L) / 6, 420, L / 6, h, { c: 'gold', fill: 0.45, w: 5, glow: 0 }));
          const gl = s.tex('\\frac16', [x + L / 2 + L / 12, 420 + h / 2], { size: 64 });
          g[0].pop();
          gl.pop();
          s.at('fit', 1.9);
          s.stagger(g, 0.75, (q, i) => {
            if (i) q.show(0.2);
            q.move([0, y - 420], 0.6);
          });
          gl.hide(0.2);
          s.group(range(3).map((i) => s.label(String(i + 1), [x + L / 2 + ((i + 0.5) * L) / 6, y + h / 2], { size: 64 }))).pop(0.4, { gap: 0.75, delay: 0.5 });
          s.at('ans');
          s.tex('\\frac12\\div\\frac16=\\gold{3}', [640, 490], { size: 96 }).write(0.9);
        },
      },
      {
        title: '一个灌，一个漏',
        say: '最后换个水池。水龙头每小时灌进 3 格，[out]底下的塞子没塞好，每小时漏掉 2 格。[one]一小时下来，只涨了 1 格。[go]水池一共 12 格，得灌 12 个小时。[rule]帮忙的，加起来；捣乱的，减掉。[fin]先想清楚一天、一小时能干多少，时间就好算了。',
        draw(s) {
          const T = s.num(0, { min: 0, max: 12, step: 1, label: '过了', fmt: (v) => `${Math.round(v)} 小时` });
          const ex = s.num(0);
          const x = 150;
          const w = 420;
          const b = 588;
          const u = 35.5;
          const lv = () => T.v + ex.v;
          const water = s.rect(x, () => b - lv() * u, w, () => lv() * u, { c: 'blue', fill: 0.45, w: 0, glow: 0 });
          const tank = s.path([[x, b - 12.6 * u], [x, b], [x + w, b], [x + w, b - 12.6 * u]], { c: 'ink', w: 7 });
          const tk = range(1, 13).map((i) => s.line([x, b - i * u], [x + 26, b - i * u], { c: 'dim', w: 3, glow: 0 }));
          s.at(0).group(tank, water, tk).show(0.4);
          const tap = s.icon('🚰', [x + 110, 76], { size: 90 });
          tap.pop();
          const fall = s.custom((ctx, { t, a, c }) => {
            ctx.globalAlpha = a;
            ctx.strokeStyle = c('blue', 0.9);
            ctx.lineWidth = 10;
            ctx.setLineDash([26, 16]);
            ctx.lineDashOffset = -t * 160;
            ctx.beginPath();
            ctx.moveTo(x + 96, 122);
            ctx.lineTo(x + 96, Math.max(122, b - lv() * u));
            ctx.stroke();
          });
          const leak = s.custom((ctx, { t, a, c }) => {
            ctx.globalAlpha = a;
            ctx.strokeStyle = c('pink', 0.9);
            ctx.lineWidth = 10;
            ctx.setLineDash([22, 16]);
            ctx.lineDashOffset = -t * 130;
            ctx.beginPath();
            ctx.moveTo(x + w - 70, b + 4);
            ctx.lineTo(x + w - 70, b + 48);
            ctx.stroke();
          });
          fall.show(0.4, { delay: 0.5 });
          const X = 680;
          const l1 = s.label('灌进 **3** 格', [X, 150], { size: 54, c: 'blue', dir: 'right', gap: 0 });
          const l2 = s.label('漏掉 **2** 格', [X, 240], { size: 54, c: 'pink', dir: 'right', gap: 0 });
          const l3 = s.label('涨 3 − 2 = **1** 格', [X, 350], { size: 64, c: 'gold', dir: 'right', gap: 0 });
          s.at(2.6);
          ex.to(3, 1.3);
          l1.show();
          s.at('out', 0.4);
          leak.show(0.3);
          s.at('out', 1.8);
          ex.to(1, 1);
          l2.show();
          s.at('one', 0.3);
          l3.pop();
          s.at('go', -0.4);
          T.set(1);
          ex.set(0);
          s.at('go');
          T.to(12, s.span('go', 'rule') - 0.3, { ease: 'lin' });
          const tt = s.label(() => `${Math.round(T.v)} 小时`, [X, 470], { size: 72, dir: 'right', gap: 0 });
          tt.show();
          s.at('rule');
          l1.pulse(0.9, { by: 1.25 });
          l2.pulse(0.9, { by: 1.25, delay: 1.7 });
          s.at('fin');
          l3.pulse(1, { by: 1.2, delay: 0.5 });
          tt.pulse(1, { by: 1.2, delay: 3 });
        },
      },
    ],
  };
};
