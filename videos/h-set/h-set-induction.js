// 数学归纳法
// 核心画面：棋盘随便挖一格都能用 L 形砖铺满，正中间放一块，大棋盘就变成四张小棋盘；一个推倒一个，像多米诺骨牌
export default ({ PI, range, lerp, clamp }) => {
  const memo = new Map();
  /** n×n 缺一格的铺法：每块砖记下它所在 2×2 的中心、空着的那个角和它是第几层放下的 */
  const tiling = (n, [hx, hy]) => {
    const key = `${n},${hx},${hy}`;
    if (memo.has(key)) return memo.get(key);
    const out = [];
    const go = (x, y, size, a, b, lv) => {
      const m = size / 2;
      const [cx, cy] = [x + m, y + m];
      const sx = a >= cx ? 1 : -1;
      const sy = b >= cy ? 1 : -1;
      out.push({ cx, cy, sx, sy, size, lv });
      if (size === 2) return;
      for (const qx of [-1, 1]) {
        for (const qy of [-1, 1]) {
          const own = qx === sx && qy === sy;
          go(qx < 0 ? x : cx, qy < 0 ? y : cy, m, own ? a : qx < 0 ? cx - 1 : cx, own ? b : qy < 0 ? cy - 1 : cy, lv + 1);
        }
      }
    };
    go(0, 0, n, hx, hy, 0);
    out.sort((a, b) => a.lv - b.lv);
    memo.set(key, out);
    return out;
  };
  const COLOR = { 2: 'green', 4: 'blue', 8: 'gold' };
  const ell = (u, sx, sy, g = 0.06) => {
    const e = 1 - g;
    return [[sx * e, -sy * e], [-sx * e, -sy * e], [-sx * e, sy * e], [-sx * g, sy * e], [-sx * g, -sy * g], [sx * e, -sy * g]].map(([x, y]) => [x * u, y * u]);
  };
  /** 棋盘：hole 是洞的格子，lit 是放下了几块砖 */
  const board = (s, { x, y, u, n, hole, lit = () => 0 }) => s.custom((ctx, { p, c }) => {
    const [hx, hy] = hole();
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (i === hx && j === hy) continue;
        ctx.fillStyle = c('ink', ((i + j) % 2 ? 0.1 : 0.2) * p);
        ctx.fillRect(x + i * u + 1, y + j * u + 1, u - 2, u - 2);
      }
    }
    tiling(n, [hx, hy]).forEach((t, i) => {
      const k = clamp(lit() - i) * p;
      if (k <= 0) return;
      const pts = ell(u, t.sx, t.sy);
      const z = lerp(1.5, 1, k);
      ctx.beginPath();
      pts.forEach(([a, b], m) => {
        const q = [x + t.cx * u + a * z, y + t.cy * u + b * z];
        if (m) ctx.lineTo(...q);
        else ctx.moveTo(...q);
      });
      ctx.closePath();
      ctx.fillStyle = c(COLOR[t.size], 0.5 * k);
      ctx.fill();
      ctx.lineWidth = Math.max(2.5, u / 18);
      ctx.strokeStyle = c(COLOR[t.size], k);
      ctx.stroke();
    });
    ctx.lineWidth = Math.max(4, u / 12);
    ctx.strokeStyle = c('red', p);
    ctx.strokeRect(x + hx * u + u * 0.12, y + hy * u + u * 0.12, u * 0.76, u * 0.76);
  });
  /** 一排骨牌：gap(i) 是第 i 张到下一张的距离，go 是推倒的进度。最前面那张自己倒，后面的一张压一张 */
  const dominoes = (s, { x, y, n, h, w, gap, go, c = 'gold' }) => s.custom((ctx, { p, c: col }) => {
    const d = range(n - 1).map(gap);
    const hit = (i) => (i < n - 1 && d[i] - w < h ? Math.asin((d[i] - w) / h) : PI / 2); // 碰到下一张时的角度
    const time = (a) => (Math.sqrt(0.0625 + 0.48 * a) - 0.25) / 0.24;
    let t = go();
    let f = 0;
    while (f < n - 1 && d[f] - w < h && t > time(hit(f))) t -= time(hit(f++));
    const A = range(n).map(() => 0);
    A[f] = Math.min(hit(f), 0.25 * t + 0.12 * t * t);
    for (let i = f - 1; i >= 0; i--) A[i] = A[i + 1] + Math.asin(clamp((d[i] * Math.cos(A[i + 1]) - w) / h, -1, 1));
    let px = x;
    A.forEach((a, i) => {
      const hue = a > 0.01 ? 'green' : c;
      ctx.save();
      ctx.translate(px + w, y);
      ctx.rotate(a);
      ctx.fillStyle = col(hue, 0.55 * p);
      ctx.strokeStyle = col(hue, p);
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.rect(-w, -h, w, h);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      px += d[i];
    });
  });
  /** 2+4+…+2n 那摞现在有多高，最上面一层长到一半时按比例算 */
  const pile = (v) => range(5).reduce((t, i) => t + 2 * (i + 1) * clamp(v - i), 0);
  const tick = (s, at, size = 60) => s.label('✓', at, { size, c: 'green', weight: 700 });

  return {
    scenes: [
      {
        title: '缺一格的棋盘',
        say: '一张 8 乘 8 的棋盘，[hole]随便挖掉一格，还剩 63 格。[tile]手里只有这种 L 形的砖，一块盖三格，[fit]不许重叠，也不许留空。[q]挖在角上、挖在中间、挖在边上，都铺得满吗？',
        draw(s) {
          const B = { x: 90, y: 44, u: 72, n: 8 };
          const k = s.num(0);
          const H = [[5, 2], [0, 0], [3, 4], [7, 5]];
          s.at(0.1);
          const plain = s.custom((ctx, { p, c }) => {
            for (let i = 0; i < 64; i++) {
              const [a, b] = [i % 8, Math.floor(i / 8)];
              ctx.fillStyle = c('ink', ((a + b) % 2 ? 0.1 : 0.2) * clamp(p * 2 - i / 64));
              ctx.fillRect(B.x + a * 72 + 1, B.y + b * 72 + 1, 70, 70);
            }
          });
          plain.show(0.9);
          s.at('hole', 0.3);
          plain.hide(0.01);
          board(s, { ...B, hole: () => H[Math.round(k.v)] }).show(0.01);
          s.label('63 格', [960, 110], { size: 64, c: 'ink', weight: 700 }).show(0.5, { delay: 0.8 });
          s.at('tile');
          const L = s.poly(ell(110, 1, -1, 0.02).map(([x, y]) => [960 + x, 330 + y]), { c: 'gold', fill: 0.5, w: 6 });
          L.pop();
          s.at('tile', 1.4);
          const one = [[-1, -1], [-1, 1], [1, 1]].map(([a, b], i) => s.label(String(i + 1), [960 + a * 55, 330 + b * 55], { size: 50 }));
          s.group(one).pop(0.3, { gap: 0.25 });
          s.at('fit', -0.1);
          s.group(one).hide(0.2);
          L.turn(PI / 2, 0.6);
          L.turn(PI / 2, 0.6, { delay: 0.8 });
          // 随手放几块，看看难在哪里
          const put = [[2, 7, 1, -1], [4, 7, -1, -1], [1, 5, 1, 1]].map(([cx, cy, sx, sy]) => s.poly(ell(72, sx, sy).map(([x, y]) => [B.x + cx * 72 + x, B.y + cy * 72 + y]), { c: 'gold', fill: 0.5, w: 4 }));
          s.group(put).pop(0.4, { gap: 0.4, delay: 0.3 });
          s.at('q', -0.3);
          s.group(put).hide(0.3);
          k.to(1, 0.01, { delay: 0.4 });
          k.to(2, 0.01, { delay: 1.5 });
          k.to(3, 0.01, { delay: 2.6 });
          s.label('?', [960, 540], { size: 130, c: 'red', weight: 700 }).pop(0.5, { delay: 2.8 });
        },
        ask: { q: '只挖掉一格，剩下的 63 格，都能用 L 形砖铺满吗？', options: ['挖哪一格都能铺满', '只有挖在角上才行', '挖哪一格都不行'], answer: 0, why: '挨个试，要试 64 种。换成更大的棋盘，又得从头来。有个一劳永逸的办法，像推骨牌。' },
      },
      {
        title: '两样都要有',
        say: '要让一排骨牌全倒，得有两样。[push]第一张，有人推倒它；[pass]每一张倒下，都碰得到下一张。[all]两样齐了，排多长都会倒完。[gap]有一处隔得太远，后面就全站着。[none]间距都对，可没人推第一张，也是一张不倒。',
        draw(s) {
          const go = s.num(0);
          const d = s.num(80, { min: 70, max: 270, step: 2, label: '第五张后面的间距', fmt: (v) => String(Math.round(v)) });
          const O = { x: 80, y: 538, n: 11, h: 210, w: 22 };
          s.at(0.1);
          s.line([40, 540], [1240, 540], { c: 'dim', w: 4 }).draw(0.7);
          dominoes(s, { ...O, gap: (i) => (i === 4 ? d.v : 80), go: () => go.v }).show(0.6);
          const hand = s.arrow([14, 352], [74, 352], { c: 'ink', w: 9 });
          const t1 = [s.label('第一张会倒', [330, 100], { size: 50, c: 'gold' }), tick(s, [500, 100])];
          const t2 = [s.label('每张推倒下一张', [850, 100], { size: 50, c: 'gold' }), tick(s, [1070, 100])];
          s.at('push', -0.2);
          t1[0].show();
          hand.draw(0.5, { delay: 0.3 });
          go.to(0.7, 0.8, { ease: 'lin', delay: 0.7 });
          t1[1].pop(0.4, { delay: 1.4 });
          s.at('pass');
          hand.hide(0.3);
          t2[0].show();
          go.to(13, Math.max(3.6, s.span('pass', 'all') + 1), { ease: 'lin' });
          t2[1].pop(0.4, { delay: 1.6 });
          s.at('gap', -0.4);
          go.to(0, 0.5);
          d.to(256, 0.7, { delay: 0.3 });
          t2[1].hide(0.2);
          s.at('gap', 0.8);
          const x2 = s.label('×', [1070, 100], { size: 66, c: 'red', weight: 700 });
          go.to(13, 2.6, { ease: 'lin' });
          const br = s.brace([80 + 4 * 80 + 22, 566], () => [80 + 4 * 80 + d.v, 566], { c: 'red', w: 5, side: -1 });
          br.show(0.4, { delay: 1.5 });
          x2.pop(0.4, { delay: 1.8 });
          s.at('none', -0.3);
          go.to(0, 0.5);
          d.to(80, 0.6, { delay: 0.2 });
          s.group(br, x2, t1[1]).hide(0.3);
          s.tex(() => (d.v - 22 < 210 ? '\\green{\\checkmark}' : '\\red{\\times}'), [1071, 100], { size: 66 }).pop(0.4, { delay: 0.8 });
          const x1 = s.label('×', [500, 100], { size: 66, c: 'red', weight: 700 });
          x1.pop(0.4, { delay: 1.8 });
          const nob = s.label('?', [92, 270], { size: 70, c: 'red', weight: 700 });
          nob.pop(0.4, { delay: 1.6 });
          nob.pulse(0.7, { by: 1.3, delay: 2.4 });
          s.at('none', 3.8);
          s.group(x1, nob).hide(0.3);
          tick(s, [501, 100]).pop(0.4);
          go.to(13, 2.4, { ease: 'lin' });
        },
      },
      {
        title: '小的推倒大的',
        say: '棋盘也一样。[base]最小的 2 乘 2，缺一格，剩下正好一块砖，第一张倒了。[hyp]再假设小棋盘缺哪格都能铺。[four]四张小的拼成一张大的，洞只在其中一张里。[mid]正中间放一块砖，另外三张就各缺一格。[each]四张都成了缺一格的小棋盘，按假设，全能铺，[ok]大的就铺满了。',
        draw(s) {
          const U = 138;
          const [X, Y] = [80, 48];
          const gap = s.num(1);
          const lit = s.num(0);
          const X1 = 990;
          // 先是单独一张 2×2
          const one = s.num(0);
          const hs = s.num(1);
          s.at(0.1);
          const b2 = board(s, { x: X + U, y: Y + U, u: U, n: 2, hole: () => [[0, 0], [1, 0], [1, 1], [0, 1]][Math.round(hs.v)], lit: () => one.v });
          b2.show(0.6);
          s.at('base', -0.2);
          one.to(1, 0.7, { delay: 1 });
          const r1 = [s.label('2×2 能铺', [X1, 130], { size: 52, c: 'gold' }), tick(s, [X1 + 180, 130])];
          r1[0].show(0.5, { delay: 1.8 });
          r1[1].pop(0.4, { delay: 2.4 });
          s.at('hyp');
          hs.to(2, 0.01, { delay: 0.2 });
          hs.to(3, 0.01, { delay: 0.9 });
          hs.to(0, 0.01, { delay: 1.6 });
          const r2 = s.label('假设：小的能铺', [X1, 260], { size: 52, c: 'gold' });
          r2.show(0.5, { delay: 0.3 });
          s.at('four', -0.2);
          b2.hide(0.3);
          // 四张小棋盘，从分开到拼拢
          const hole = [3, 0];
          const four = s.custom((ctx, { p, c }) => {
            const g = 24 * gap.v;
            for (let i = 0; i < 4; i++) {
              for (let j = 0; j < 4; j++) {
                const px = X + i * U + (i < 2 ? -g : g);
                const py = Y + j * U + (j < 2 ? -g : g);
                if (i === hole[0] && j === hole[1]) {
                  ctx.lineWidth = 11;
                  ctx.strokeStyle = c('red', p);
                  ctx.strokeRect(px + U * 0.12, py + U * 0.12, U * 0.76, U * 0.76);
                  continue;
                }
                ctx.fillStyle = c('ink', ((i + j) % 2 ? 0.1 : 0.2) * p);
                ctx.fillRect(px + 1, py + 1, U - 2, U - 2);
              }
            }
          });
          four.show(0.4, { delay: 0.2 });
          gap.to(0, 0.9, { delay: 0.9 });
          const cross = [s.line([X + 2 * U, Y], [X + 2 * U, Y + 4 * U], { c: 'ink', w: 5 }), s.line([X, Y + 2 * U], [X + 4 * U, Y + 2 * U], { c: 'ink', w: 5 })];
          s.group(cross).draw(0.5, { delay: 1.8 });
          s.at('mid', -0.2);
          const full = board(s, { x: X, y: Y, u: U, n: 4, hole: () => hole, lit: () => lit.v });
          four.hide(0.01);
          full.show(0.01);
          lit.to(1, 0.8);
          const lack = [[1, 1], [1, 2], [2, 2]].map(([i, j]) => s.rect(X + i * U + 12, Y + j * U + 12, U - 24, U - 24, { c: 'red', w: 7 }));
          s.group(lack).draw(0.4, { gap: 0.35, delay: 1.2 });
          s.at('each', 0.2);
          s.group(lack).hide(0.4);
          lit.to(5, Math.max(2, s.span('each', 'ok') - 0.4), { ease: 'lin' });
          s.at('ok', -0.2);
          const r3 = [s.label('大的也能铺', [X1, 460], { size: 52, c: 'green' }), tick(s, [X1 + 180, 460])];
          s.arrow([X1, 310], [X1, 410], { c: 'green', w: 9 }).draw(0.5);
          r3[0].show(0.4, { delay: 0.3 });
          r3[1].pop(0.4, { delay: 0.8 });
          s.group(cross).pulse(0.8, { by: 1.4, delay: 1 });
        },
      },
      {
        title: '一路推上去',
        say: '8 乘 8，就是四张 4 乘 4，照旧，[mid]正中间放一块，[down]四张小的各管各的，21 块，铺满。[drag]挪一挪那个洞，砖跟着换位置，每次都铺得满。[more]16 乘 16、1024 乘 1024，也不用再试了。',
        draw(s) {
          const B = { x: 90, y: 44, u: 72, n: 8 };
          const h = s.num(22, { min: 1, max: 64, step: 1, label: '洞在第几格', fmt: (v) => String(Math.round(v)) });
          const lit = s.num(0);
          const at = () => [(Math.round(h.v) - 1) % 8, Math.floor((Math.round(h.v) - 1) / 8)];
          s.at(0);
          board(s, { ...B, hole: at, lit: () => lit.v }).show(0.5);
          s.at(0.8);
          s.group(s.line([B.x + 288, B.y], [B.x + 288, B.y + 576], { c: 'ink', w: 5 }), s.line([B.x, B.y + 288], [B.x + 576, B.y + 288], { c: 'ink', w: 5 })).draw(0.7);
          const X = 970;
          const row = (y, t, c) => {
            const o = [s.rect(X - 160, y - 22, 44, 44, { c, fill: 0.5, w: 4 }), s.label(t, [X - 90, y], { size: 48, c, dir: 'right', gap: 0 })];
            return s.group(o);
          };
          s.at('mid', -0.1);
          lit.to(1, 0.7);
          row(130, '1 块', 'gold').show(0.4, { delay: 0.4 });
          s.at('down', -0.2);
          const d = Math.max(2.6, s.span('down', 'drag') - 0.2);
          lit.to(5, d * 0.35, { ease: 'lin' });
          lit.to(21, d * 0.6, { ease: 'lin', delay: d * 0.38 });
          row(210, '4 块', 'blue').show(0.4, { delay: d * 0.3 });
          row(290, '16 块', 'green').show(0.4, { delay: d * 0.8 });
          s.at('drag', 0.3);
          [1, 8, 37, 60, 44].forEach((v, i) => h.to(v, 0.01, { delay: i * 0.95 }));
          s.at('drag', 0.4);
          s.tex('21\\times3+1=64', [X, 410], { size: 56 }).show();
          s.at('more', 0.2);
          s.tex('2\\to4\\to8\\to16\\to\\cdots', [X, 540], { size: 50, c: 'gold' }).write(1.6);
          [15, 29, 50, 19].forEach((v, i) => h.to(v, 0.01, { delay: 1 + i * 1.1 }));
        },
      },
      {
        title: '换成式子',
        say: '考试里多半是式子。[odd]1 加 3，再加 5，一路加奇数，和总是平方数。[hyp]假设前 k 个加起来，是 k 的平方，就是这个正方形。[ring]下一个奇数，是{$2k+1$|2 k 加 1}：右边补 k 个，下边补 k 个，角上再补 1 个，[res]正好是 k 加 1 的平方。假设用上了，下一张就倒了。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 9, step: 1, label: '加了几个奇数', fmt: (v) => String(Math.round(v)) });
          const add = s.num(0); // 只在讲递推那一步时用：新一圈补了几个
          const N = () => Math.round(n.v);
          const u = 62;
          const [X0, Y0] = [100, 44];
          s.at(0.1);
          const cell = (ctx, c, i, j, col, k) => {
            ctx.beginPath();
            ctx.arc(X0 + (i + 0.5) * u, Y0 + (j + 0.5) * u, 22 * k, 0, 7);
            ctx.fillStyle = c(col, 0.9);
            ctx.fill();
          };
          const hue = ['gold', 'blue', 'green', 'violet'];
          const same = s.num(0); // 1：正方形看成一整块
          s.custom((ctx, { p, c }) => {
            for (let i = 0; i < N(); i++) for (let j = 0; j < N(); j++) cell(ctx, c, i, j, same.v > 0.5 ? 'blue' : hue[Math.max(i, j) % 4], p);
            const k = N();
            const extra = [...range(k).map((j) => [k, j, 'gold']), ...range(k).map((i) => [i, k, 'green']), [k, k, 'pink']];
            extra.forEach(([i, j, col], m) => {
              const a = clamp(add.v - m);
              if (a > 0) cell(ctx, c, i, j, col, a);
            });
          }).show(0.4);
          const X = 990;
          const sum = s.tex(() => {
            const k = N();
            const odd = range(k).map((i) => 2 * i + 1);
            return k < 5 ? odd.join('+') : `1+3+\\cdots+${2 * k - 1}`;
          }, [X, 110], { size: 56 });
          const val = s.tex(() => `=${N() ** 2}=${N()}^2`, [X, 200], { size: 64, c: 'gold' });
          s.at(0.8);
          s.group(sum, val).show(0.5, { gap: 0.4 });
          s.at('odd');
          n.to(2, 0.01, { delay: 0.2 });
          n.to(3, 0.01, { delay: 1.3 });
          n.to(4, 0.01, { delay: 2.4 });
          n.to(5, 0.01, { delay: 3.4 });
          s.at('hyp', 0.2);
          same.to(1, 0.01, { delay: 0.6 });
          const kk = [s.tex('k', [X0 + 2.5 * u, Y0 + 5 * u + 32], { size: 52, c: 'blue' }), s.tex('k', [X0 + 5 * u + 30, Y0 + 2.5 * u], { size: 52, c: 'blue' })];
          s.group(kk).show(0.4, { gap: 0.3, delay: 0.9 });
          const f1 = s.tex('\\blue{k^2}', [X, 350], { size: 76 });
          f1.show(0.5, { delay: 1.4 });
          s.at('ring', 0.2);
          s.group(kk).hide(0.3);
          const d = Math.max(3.4, s.span('ring', 'res') - 0.4);
          add.to(5, d * 0.3, { ease: 'lin', delay: d * 0.28 });
          add.to(10, d * 0.3, { ease: 'lin', delay: d * 0.6 });
          add.to(11, 0.3, { delay: d * 0.92 });
          f1.hide(0.3);
          const f2 = s.tex('\\blue{k^2}+\\gold{k}+\\green{k}+\\pink{1}', [X, 350], { size: 60 });
          f2.show(0.5, { delay: 0.3 });
          s.at('res', 0.1);
          const f3 = s.tex('=(k+1)^2', [X, 450], { size: 68 });
          f3.show();
          f3.pulse(0.8, { by: 1.15, delay: 0.8 });
          s.at('res', 2.4);
          add.to(0, 0.01);
          same.to(0, 0.01);
          n.to(6, 0.01);
          n.to(7, 0.01, { delay: 1 });
          n.to(8, 0.01, { delay: 2 });
        },
        ask: { q: '有人写 $2+4+\\cdots+2n=n^2+n+1$。假设 $n=k$ 时成立，两边都加上 $2k+2$，正好得到 $n=k+1$ 时的式子。这个等式对吗？', options: ['对，每一步都推得下去', '不对'], answer: 1, why: '“推得下去”只是两样里的一样。另一样，验过了吗？' },
      },
      {
        title: '第一张没倒',
        say: '推导一步没错，[one]可 n 等于 1 的时候，左边是 2，右边是 3，一开头就差 1。[grow]往后两边每次加的一样多，这个 1 永远补不上。[dom]骨牌排得再整齐，第一张没倒，后面就都不算数。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 5, step: 1, label: '$n$', fmt: (v) => String(Math.round(v)) });
          const N = () => Math.round(n.v);
          const u = 15.5;
          const base = 556;
          const hue = ['blue', 'violet', 'green', 'orange', 'gold'];
          const stack = (x, first) => s.custom((ctx, { p, c }) => {
            let y = base;
            for (let i = 0; i < 5; i++) {
              const v = i ? 2 * (i + 1) : first;
              const k = clamp(n.v - i) * p;
              if (k <= 0) break;
              const h = v * u * k;
              y -= h;
              ctx.fillStyle = c(hue[i], 0.5);
              ctx.strokeStyle = c(hue[i]);
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.rect(x, y, 130, h);
              ctx.fill();
              ctx.stroke();
              if (k > 0.8) {
                ctx.fillStyle = c('ink');
                ctx.font = '29px KaTeX_Main, serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText(`${i ? '+' : ''}${v}`, x + 65, y + h / 2 + 1);
              }
            }
          });
          s.at(0.1);
          s.line([90, base + 3], [560, base + 3], { c: 'dim', w: 4 }).draw(0.6);
          s.group(stack(140, 2), stack(380, 3)).show(0.6, { gap: 0.3 });
          s.group(s.label('左边', [205, 594], { size: 38 }), s.label('右边', [445, 594], { size: 38 })).show(0.4);
          const X = 930;
          const eq = s.tex(() => `${Math.round(N() * (N() + 1))}\\ne${Math.round(N() * (N() + 1) + 1)}`, [X, 220], { size: 88, c: 'red' });
          s.tex('2+\\cdots+2n=n^2+n+1', [X, 90], { size: 48 }).show(0.5, { delay: 0.4 });
          s.at('one', 1);
          eq.show();
          const y0 = () => base - pile(n.v) * u;
          s.line([270, y0], [380, y0], { c: 'red', w: 4, dash: true }).draw(0.5, { delay: 0.8 });
          const miss = s.rect(140, () => y0() - u, 130, u, { c: 'red', w: 5, fill: 0.6 });
          miss.pop(0.5, { delay: 1 });
          s.label('差 1', [325, () => y0() - 34], { size: 40, c: 'red' }).show(0.4, { delay: 1.2 });
          s.at('grow', -0.2);
          range(2, 6).forEach((v, i) => n.to(v, 0.7, { delay: i * 1.05 }));
          s.at('dom', -0.2);
          s.line([700, 556], [1190, 556], { c: 'dim', w: 4 }).draw(0.5);
          dominoes(s, { x: 730, y: 554, n: 7, h: 130, w: 18, gap: () => 62, go: () => 0 }).show(0.5, { delay: 0.2 });
          const bad = s.label('×', [739, 380], { size: 80, c: 'red', weight: 700 });
          bad.pop(0.5, { delay: 1.6 });
          bad.pulse(0.7, { by: 1.3, delay: 2.4 });
          miss.pulse(0.8, { by: 1.3, delay: 3.4 });
        },
      },
      {
        title: '一次也不用试',
        say: '所以两步都不能省：[a]先验第一个；[b]再拿“这一个成立”，推出“下一个成立”。[last]那张棋盘，随便挖哪一格，都铺得满，一次也不用试。',
        draw(s) {
          const go = s.num(0);
          s.at(0.1);
          s.line([660, 520], [1240, 520], { c: 'dim', w: 4 }).draw(0.5);
          dominoes(s, { x: 690, y: 518, n: 7, h: 140, w: 20, gap: () => 62, go: () => go.v }).show(0.4);
          const h = s.num(0);
          const lit = s.num(0);
          const H = [[5, 2], [0, 0], [3, 4], [7, 5], [2, 6], [6, 1]];
          board(s, { x: 70, y: 60, u: 66, n: 8, hole: () => H[Math.round(h.v)], lit: () => lit.v }).show(0.5, { delay: 0.2 });
          s.at('a', -0.2);
          s.label('① 验第一个', [950, 110], { size: 54, c: 'gold' }).show();
          go.to(0.7, 0.8, { ease: 'in', delay: 0.3 });
          lit.to(1, 0.6, { delay: 0.3 });
          s.at('b', -0.1);
          s.label('② 推出下一个', [950, 210], { size: 54, c: 'gold' }).show();
          const d = Math.max(2.6, s.span('b', 'last') - 0.3);
          go.to(9, d, { ease: 'lin' });
          lit.to(21, d, { ease: 'lin' });
          s.at('last', 0.5);
          [1, 2, 3, 4, 5].forEach((v, i) => h.to(v, 0.01, { delay: i * 1 }));
        },
      },
    ],
  };
};
