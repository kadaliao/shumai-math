// Kakeya 猜想、限制性猜想与解耦
// 核心画面：三角形剪成细条，一层层叠拢，方向一个没少，面积越来越小
export default ({ PI, TAU, range, lerp, clamp, rnd }) => {
  /* 剪叠：底边 1、高 1 的三角形剪成 2^k 条，两两靠拢，每次重叠一点（al 是每次剩下的比例） */
  const BEST = [1, 0.67, 0.71, 0.75, 0.78, 0.8, 0.82, 0.83, 0.84];
  const shifts = (k) => {
    const n = 2 ** k;
    const sh = new Float64Array(n);
    let G = range(n).map((i) => [[i], i / n, (i + 1) / n]);
    while (G.length > 1) {
      const next = [];
      for (let j = 0; j < G.length; j += 2) {
        const [A, La, Ra] = G[j];
        const [Bs, Lb, Rb] = G[j + 1];
        const w = Ra - La + Rb - Lb;
        const d = Lb - Ra + (1 - BEST[k]) * w;
        for (const b of Bs) sh[b] -= d;
        next.push([[...A, ...Bs], La, La + BEST[k] * w]);
      }
      G = next;
    }
    const mid = (Math.min(...sh) + Math.max(...sh)) / 2;
    return sh.map((v) => v - mid);
  };
  const SH = range(9).map(shifts);
  /** 叠了 m（0 到 1）以后，占的面积是原来的几分之几 */
  const share = (k, m) => {
    const n = 2 ** k;
    let t = 0;
    const M = 160;
    for (let q = 0; q < M; q++) {
      const y = (q + 0.5) / M;
      const iv = range(n).map((i) => [(i / n) * (1 - y) + 0.5 * y + SH[k][i] * m, ((i + 1) / n) * (1 - y) + 0.5 * y + SH[k][i] * m]).sort((a, b) => a[0] - b[0]);
      let [l, r] = iv[0];
      for (const [a, b] of iv) {
        if (a > r) {
          t += r - l;
          l = a;
        }
        r = Math.max(r, b);
      }
      t += r - l;
    }
    return t / M / 0.5;
  };
  const needle = (s, at, o = {}) => s.line(() => at(0), () => at(1), { c: 'gold', w: 8, ...o });

  return {
    scenes: [
      {
        title: '一根针掉头',
        say: '一根长度是 1 的针，要在桌面上掉个头，最少得扫过多大的地方？[c]绕着中点转，扫出一个圆，面积 0.79。[t]在正三角形里挪着转，0.58。[d]换成这种三个尖的形状，针始终卡在里面，只要 0.39。还能更小吗？',
        draw(s) {
          const U = 330;
          const Y = 300;
          const cx = [215, 610, 1005];
          const a = s.num(0);
          // 圆
          s.at(0.1);
          const n1 = needle(s, (e) => { const q = e ? 0.5 : -0.5; return [cx[0] + U * q * Math.cos(a.v), Y - U * q * Math.sin(a.v)]; });
          n1.draw(0.6);
          a.to(0.5, 0.8, { delay: 1 });
          a.to(0, 0.8, { delay: 1.9 });
          s.at('c', -0.2);
          s.path(() => range(61).map((i) => { const t = (a.v * i) / 60; return [cx[0] + (U / 2) * Math.cos(t), Y - (U / 2) * Math.sin(t)]; }), { c: 'blue', w: 4 }).show(0.2);
          s.path(() => range(61).map((i) => { const t = PI + (a.v * i) / 60; return [cx[0] + (U / 2) * Math.cos(t), Y - (U / 2) * Math.sin(t)]; }), { c: 'blue', w: 4 }).show(0.2);
          a.to(PI, 2.4);
          s.circle([cx[0], Y], U / 2, { c: 'blue', w: 4, fill: 0.25 }).show(0.4, { delay: 2.3 });
          s.tex('0.79', [cx[0], 530], { size: 60, c: 'blue' }).show(0.4, { delay: 2.2 });
          // 高为 1 的正三角形：针依次绕三个角转 60°
          const L = (2 / Math.sqrt(3)) * U;
          const V = [[cx[1] - L / 2, Y + U / 2], [cx[1] + L / 2, Y + U / 2], [cx[1], Y - U / 2]];
          s.at('t', -0.2);
          s.poly(V, { c: 'green', w: 4, fill: 0.25 }).show(0.4);
          const b = s.num(0);
          const n2 = needle(s, (e) => {
            // 0–1 绕左下角从 0° 到 60°，沿边滑到上角；1–2 绕上角；2–3 绕右下角
            const i = Math.min(2, Math.floor(b.v));
            const f = b.v - i;
            const seq = [0, 2, 1];
            const p = V[seq[i]];
            const nx = V[seq[(i + 1) % 3]];
            const dir0 = [0, (4 * PI) / 3, (2 * PI) / 3][i];
            const turn = clamp(f / 0.7) * (PI / 3);
            const ang = dir0 + turn;
            const sl = clamp((f - 0.7) / 0.3);
            const u = [Math.cos(ang), -Math.sin(ang)];
            const start = [lerp(p[0], nx[0] - u[0] * U, sl), lerp(p[1], nx[1] - u[1] * U, sl)];
            return e ? [start[0] + u[0] * U, start[1] + u[1] * U] : start;
          });
          n2.show(0.3);
          b.to(3, 3, { delay: 0.3 });
          s.tex('0.58', [cx[1], 530], { size: 60, c: 'green' }).show(0.4, { delay: 1.4 });
          // 三尖的形状
          const r = U / 4;
          const del = (t) => [cx[2] + 2 * r * Math.cos(t) + r * Math.cos(2 * t), Y - 2 * r * Math.sin(t) + r * Math.sin(2 * t)];
          s.at('d', -0.2);
          s.poly(range(181).map((i) => del((i * TAU) / 180)), { c: 'violet', w: 4, fill: 0.25 }).show(0.4);
          const q = s.num(0, { min: 0, max: PI, step: 0.01, label: '针转过的角度', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          needle(s, (e) => del(q.v + (e ? PI : 0))).show(0.3);
          q.to(PI, Math.max(4, s.span('d', 'end')), { ease: 'lin', delay: 0.4 });
          s.tex('0.39', [cx[2], 530], { size: 60, c: 'violet' }).show(0.4, { delay: 2.4 });
        },
        ask: { q: '针掉头要扫过的面积，最小能到多少？', options: ['0.39 就是最小', '大概 0.1 左右', '要多小有多小'], answer: 2, why: '没有最小值。只要肯动手剪，面积可以压到任意接近 0。' },
      },
      {
        title: '剪开再叠',
        say: '办法是剪。[tri]在这个三角形里，针可以从左边的方向，转到右边的方向。[cut]从顶上剪成细条，[slide]一对一对靠拢，叠在一起。[keep]每一条里的针，方向没变，一个方向也没丢。[less]可是面积变小了。[n]剪成 32 条，剩三成；[n2]剪成 256 条，剩两成多。剪得够细，要多小有多小。',
        draw(s) {
          const g = s.plane({ x: [-0.3, 1.3], y: [-0.04, 1.06], box: [30, 24, 820, 596], axes: false, equal: false });
          const k = s.num(0, { min: 0, max: 8, step: 1, label: '剪成几条', fmt: (v) => String(2 ** Math.round(v)) });
          const m = s.num(0);
          const K = () => Math.round(k.v);
          const tri = (i, n, sh) => [[i / n + sh, 0], [(i + 1) / n + sh, 0], [0.5 + sh, 1]];
          const body = g.custom((ctx, { P, c }) => {
            const n = 2 ** K();
            range(n).forEach((i) => {
              const T = tri(i, n, SH[K()][i] * m.v).map(P);
              ctx.beginPath();
              T.forEach(([X, Y], j) => (j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y)));
              ctx.closePath();
              ctx.fillStyle = c('blue', n > 40 ? 0.42 : 0.34);
              ctx.fill();
              if (n <= 40) {
                ctx.strokeStyle = c('blue', 0.95);
                ctx.lineWidth = 2;
                ctx.stroke();
              }
            });
          });
          s.at(0.1);
          body.show(0.5);
          const a = s.num(0);
          s.at('tri', 0.2);
          const n0 = g.line([0.5, 1], () => [a.v, 0], { c: 'gold', w: 7 });
          n0.show(0.3);
          a.to(1, 2.4, { delay: 0.4 });
          s.at('cut', -0.2);
          n0.hide(0.3);
          k.to(3, 0.01);
          s.at('slide');
          m.to(1, 1.8);
          s.at('keep');
          const mids = range(8).map((i) => g.line(() => [(i + 0.5) / 8 + SH[3][i] * m.v, 0], () => [0.5 + SH[3][i] * m.v, 1], { c: 'gold', w: 5 }));
          s.group(mids).draw(0.4, { gap: 0.2 });
          s.at('less');
          const pc = s.tex(() => `${Math.round(share(K(), m.v) * 100)}\\%`, [1060, 250], { size: 120, c: 'blue' });
          s.label('占原来面积的', [1060, 130], { size: 40, c: 'dim' }).show(0.4);
          pc.show(0.4);
          s.at('n', -0.3);
          s.group(mids).hide(0.3);
          const cnt = s.label(() => `${2 ** K()} 条`, [1060, 400], { size: 50, c: 'ink' });
          cnt.show(0.4);
          k.to(5, 0.8);
          s.at('n2');
          k.to(8, 1.4);
          m.to(0.3, 1, { delay: 2 });
          m.to(1, 1.6, { delay: 3.1 });
        },
      },
      {
        title: '零面积有多大',
        say: '推到极限，贝西科维奇造出了面积为 0 的集合，里面每个方向都放得下一根针。[ruler]面积量不出它有多大，那就换把尺子：维数。[seg]用格子去盖一条线段，格子边长减半，个数变成 2 倍，维数是 1；[sq]盖一个方块，变成 4 倍，维数是 2。[conj]挂谷猜想说：装下所有方向的集合，维数一定是满的。',
        draw(s) {
          const k = s.num(3, { min: 2, max: 6, step: 1, label: '格子减半几次', fmt: (v) => String(Math.round(v)) });
          s.at(0.1);
          // 每个方向一根针：剪叠出来的细条，示意
          const n = 128;
          const fan = s.custom((ctx, { c }) => {
            range(3).forEach((q) => {
              ctx.save();
              ctx.translate(640, 330);
              ctx.rotate((q * PI) / 3);
              range(n).forEach((i) => {
                const sh = SH[7][i];
                ctx.beginPath();
                ctx.moveTo(((i + 0.5) / n - 0.5 + sh) * 470, 230);
                ctx.lineTo(sh * 470, -230);
                ctx.strokeStyle = c('gold', 0.34);
                ctx.lineWidth = 1.3;
                ctx.stroke();
              });
              ctx.restore();
            });
          });
          fan.show(0.8);
          // 一个方向一个方向地指过去
          const w = s.num(0);
          const one = s.line(() => { const q = Math.min(2.999, w.v); const a = (Math.floor(q) * PI) / 3; const i = Math.floor((q % 1) * n); const x = ((i + 0.5) / n - 0.5 + SH[7][i]) * 470; return [640 + x * Math.cos(a) - 230 * Math.sin(a), 330 + x * Math.sin(a) + 230 * Math.cos(a)]; },
            () => { const q = Math.min(2.999, w.v); const a = (Math.floor(q) * PI) / 3; const i = Math.floor((q % 1) * n); const x = SH[7][i] * 470; return [640 + x * Math.cos(a) + 230 * Math.sin(a), 330 + x * Math.sin(a) - 230 * Math.cos(a)]; }, { c: 'ink', w: 6 });
          one.show(0.3, { delay: 1.2 });
          w.to(3, Math.max(5, s.span('start', 'seg') - 2.2), { ease: 'lin', delay: 1.4 });
          s.label('示意图', [1180, 600], { size: 28, c: 'dim' }).show(0.4).hide(0.3, { delay: Math.max(2, s.span('start', 'ruler') - 0.6) });
          s.at('ruler', 0.2);
          s.label('面积 = 0', [1080, 110], { size: 46, c: 'blue' }).show(0.4).hide(0.3, { delay: Math.max(2, s.span('ruler', 'seg') - 0.8) });
          s.at('seg', -0.3);
          s.group(fan, one).hide(0.4);
          const box = (x0, inside, col) => {
            const S = 400;
            const hit = () => {
              const N = 2 ** Math.round(k.v);
              const out = [];
              for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (inside(i / N, j / N, 1 / N)) out.push([i, j]);
              return [N, out];
            };
            const draw = s.custom((ctx, { c }) => {
              const [N, out] = hit();
              const u = S / N;
              ctx.strokeStyle = c('dim', N > 32 ? 0.12 : 0.28);
              ctx.lineWidth = 1;
              for (let i = 0; i <= N; i++) {
                ctx.beginPath();
                ctx.moveTo(x0 + i * u, 110);
                ctx.lineTo(x0 + i * u, 110 + S);
                ctx.moveTo(x0, 110 + i * u);
                ctx.lineTo(x0 + S, 110 + i * u);
                ctx.stroke();
              }
              ctx.fillStyle = c(col, 0.55);
              for (const [i, j] of out) ctx.fillRect(x0 + i * u + 0.7, 110 + S - (j + 1) * u + 0.7, u - 1.4, u - 1.4);
            });
            const cnt = s.tex(() => String(hit()[1].length), [x0 + S / 2, 565], { size: 60, c: col });
            return [draw, cnt];
          };
          // 斜率 1/3 的线段：每一列只碰到一个格子左右
          const seg = box(130, (x, y, u) => { const f = (q) => 0.21 + q / 3; return f(x + u) > y && f(x) < y + u && Math.floor((f(x + u / 2)) / u + 1e-9) === Math.round(y / u); }, 'green');
          const line = s.line([130, 110 + 400 * (1 - 0.21)], [530, 110 + 400 * (1 - 0.21 - 1 / 3)], { c: 'green', w: 5 });
          s.group(line, seg).show(0.4);
          k.to(4, 0.3, { delay: 1.6 });
          k.to(5, 0.3, { delay: 2.8 });
          s.label('×2，维数 1', [330, 60], { size: 42, c: 'green' }).show(0.4, { delay: 2.4 });
          s.at('sq', -0.2);
          k.to(3, 0.2);
          const sq = box(750, () => true, 'pink');
          s.group(sq).show(0.4);
          k.to(4, 0.3, { delay: 1.3 });
          k.to(5, 0.3, { delay: 2.2 });
          s.label('×4，维数 2', [950, 60], { size: 42, c: 'pink' }).show(0.4, { delay: 1.8 });
          s.at('conj', -0.2);
          s.group([...seg, line]).dim(0.2);
          s.group(seg[1], sq[1]).hide(0.3);
          s.group(sq).pulse(0.8, { by: 1.2, delay: 1.2 });
          s.label('猜想：平面里是 2，空间里是 3', [640, 580], { size: 42, c: 'gold', bg: true }).show(0.4, { delay: Math.max(1, s.span('conj', 'end') * 0.5) });
        },
      },
      {
        title: '管子能挤多紧',
        say: '[tube]把针加粗成管子，每个方向一根，它们最多能挤到多小？[two]平面上好办：两根管子夹角越大，重叠就越小，挤不到哪儿去。[three]到了空间，管子会串通：[slab]一批躺进同一块薄板，一批扎成一捆，[hard]光看两两怎么相交，根本不够用。',
        draw(s) {
          const th = s.num(0.35, { min: 0.12, max: 1.5, step: 0.01, label: '夹角', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const c0 = [400, 330];
          const Lh = 300;
          const wd = 26;
          const tube = (ang, col, o = {}) => s.poly(() => {
            const t = typeof ang === 'function' ? ang() : ang;
            const [u, v] = [[Math.cos(t), -Math.sin(t)], [Math.sin(t), Math.cos(t)]];
            return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, q]) => [c0[0] + p * Lh * u[0] + q * wd * v[0], c0[1] + p * Lh * u[1] + q * wd * v[1]]);
          }, { c: col, fill: 0.3, w: 3, ...o });
          s.at(0.1);
          const thin = range(12).map((i) => s.line([c0[0] - Lh * Math.cos((i * PI) / 12), c0[1] + Lh * Math.sin((i * PI) / 12)], [c0[0] + Lh * Math.cos((i * PI) / 12), c0[1] - Lh * Math.sin((i * PI) / 12)], { c: 'gold', w: 3 }));
          s.group(thin).draw(0.4, { gap: 0.1 });
          s.at('tube', 1.6);
          const fat = range(12).map((i) => tube((i * PI) / 12, 'blue', { fill: 0.16, w: 1.6 }));
          s.group(fat).show(0.4, { gap: 0.06 });
          s.at('two', -0.2);
          s.group([...thin, ...fat]).hide(0.4);
          const A = tube(0, 'blue');
          const Bt = tube(() => th.v, 'green');
          s.group(A, Bt).show(0.4, { delay: 0.2 });
          const cross = s.poly(() => {
            const t = th.v;
            const h = Math.min(Lh * 2, wd / Math.sin(t));
            const co = wd / Math.tan(t);
            return [[h + co, 1], [h - co, -1], [-h - co, -1], [-h + co, 1]].map(([x, y]) => [c0[0] - x, c0[1] + y * wd]);
          }, { c: 'pink', fill: 0.75, w: 3 });
          cross.show(0.4, { delay: 0.6 });
          s.tex('\\pink{\\text{重叠}}\\approx\\frac{\\delta^2}{\\theta}', [1010, 330], { size: 64 }).show(0.4, { delay: 1.2 }).hide(0.3, { delay: Math.max(2, s.span('two', 'three') - 0.4) });
          th.to(1.4, 2.6, { delay: 1.2 });
          s.at('three', -0.3);
          s.group(A, Bt, cross).hide(0.3);
          const sp = s.space({ at: [640, 330], scale: 190, yaw: 0.9, pitch: 0.3 });
          const r = rnd(5);
          const T = range(54).map((i) => {
            const grp = i % 3;
            const free = () => { const z = 2 * r() - 1; const a = TAU * r(); const q = Math.sqrt(1 - z * z); return [q * Math.cos(a), q * Math.sin(a), z]; };
            const d0 = free();
            const p0 = [r() - 0.5, r() - 0.5, r() - 0.5].map((v) => v * 0.9);
            const a = PI * r();
            const d1 = grp === 0 ? [Math.cos(a), Math.sin(a), 0.03 * (r() - 0.5)] : grp === 1 ? [0.16 * (r() - 0.5), 0.16 * (r() - 0.5), 1] : d0;
            const p1 = grp === 0 ? [-1.1 + 0.4 * (r() - 0.5), 0.4 * (r() - 0.5), 0.1 * (r() - 0.5)] : grp === 1 ? [1.55 + 0.3 * (r() - 0.5), 0.3 * (r() - 0.5), 0] : p0;
            return { grp, d0, d1, p0, p1 };
          });
          const m = s.num(0);
          const bundle = sp.custom((ctx, { P, c }) => {
            const L = T.map((t) => {
              const d = t.d0.map((v, i) => lerp(v, t.d1[i], m.v));
              const q = Math.hypot(...d) || 1;
              const e = d.map((v) => (v / q) * 0.95);
              const p = t.p0.map((v, i) => lerp(v, t.p1[i], m.v));
              const a = P(p.map((v, i) => v - e[i]));
              const b = P(p.map((v, i) => v + e[i]));
              return { a, b, z: a[2] + b[2], col: m.v > 0.3 ? ['blue', 'green', 'dim'][t.grp] : 'blue', al: t.grp === 2 ? 1 - m.v : 1 };
            }).sort((x, y) => y.z - x.z);
            ctx.lineCap = 'round';
            for (const { a, b, col, al } of L) {
              ctx.beginPath();
              ctx.moveTo(a[0], a[1]);
              ctx.lineTo(b[0], b[1]);
              if (al < 0.02) continue;
              ctx.strokeStyle = `rgba(6,6,18,${0.8 * al})`;
              ctx.lineWidth = 13;
              ctx.stroke();
              ctx.strokeStyle = c(col, 0.75 * al);
              ctx.lineWidth = 9;
              ctx.stroke();
            }
          });
          bundle.show(0.5);
          sp.yaw.to(-0.15, Math.max(1.5, s.span('three', 'slab') + 1.2));
          s.at('slab', -0.1);
          const slab = sp.cuboid([-2.3, -1.2, -0.14], [2.4, 2.4, 0.28], { c: 'blue', fill: 0.06, w: 2.5 });
          slab.show(0.5, { delay: 1.3 });
          const pack = sp.cuboid([1.25, -0.3, -1.02], [0.6, 0.6, 2.04], { c: 'green', fill: 0.06, w: 2.5 });
          pack.show(0.5, { delay: 1.8 });
          m.to(1, 1.6);
          s.label('躺成一板', [400, 590], { size: 40, c: 'blue', bg: true }).show(0.4, { delay: 1.4 });
          s.label('扎成一捆', [960, 590], { size: 40, c: 'green', bg: true }).show(0.4, { delay: 1.9 });
          s.at('hard');
          sp.yaw.to(0.25, 3);
          sp.pitch.to(0.5, 2.6);
        },
      },
      {
        title: '波也走管子',
        say: '为什么要在意管子？因为波是沿着管子走的。复杂的波可以拆成许多波包，每个波包，钻一根细长的管子。[meet]管子要是都挤在一处，[hot]波就会在那里猛烈地聚起来。[link]一大批关于波的猜想，都要看管子能重叠多少：[chain]挂谷猜想，是它们共同要过的第一关。',
        draw(s) {
          const n = s.num(3, { min: 1, max: 24, step: 1, label: '几个波包', fmt: (v) => String(Math.round(v)) });
          const T = s.num(-0.95);
          const c0 = [640, 330];
          const pic = s.custom((ctx, { c }) => {
            const N = Math.round(n.v);
            const G = 5;
            const w = 34;
            const dirs = range(N).map((i) => (i + 0.5) * (PI / N) + 0.05);
            for (const a of dirs) {
              const u = [Math.cos(a), -Math.sin(a)];
              ctx.beginPath();
              ctx.moveTo(c0[0] - u[0] * 640, c0[1] - u[1] * 640);
              ctx.lineTo(c0[0] + u[0] * 640, c0[1] + u[1] * 640);
              ctx.strokeStyle = c('blue', 0.13);
              ctx.lineWidth = w * 2;
              ctx.stroke();
            }
            for (let y = 24; y < 626; y += G)
              for (let x = 40; x < 1240; x += G) {
                let v = 0;
                for (const a of dirs) {
                  const dx = x - c0[0];
                  const dy = y - c0[1];
                  const al = dx * Math.cos(a) - dy * Math.sin(a);
                  const ac = dx * Math.sin(a) + dy * Math.cos(a);
                  if (Math.abs(ac) > w * 1.9) continue;
                  const e = al - T.v * 520;
                  if (Math.abs(e) > 250) continue;
                  v += Math.exp(-((ac / w) ** 2) - (e / 110) ** 2) * Math.cos(e * 0.16);
                }
                const m = Math.abs(v);
                if (m < 0.08) continue;
                ctx.fillStyle = m > 1.6 ? c('gold', clamp(0.35 + m * 0.12)) : c('blue', clamp(m * 0.8));
                ctx.fillRect(x, y, G, G);
              }
          });
          s.at(0.05);
          pic.show(0.4);
          T.to(-0.25, Math.max(4, s.span('start', 'meet')), { ease: 'lin' });
          s.at('meet');
          n.to(12, 1);
          T.to(0, 1.8, { ease: 'lin', delay: 0.8 });
          s.at('hot', 0.3);
          const ring = s.circle(c0, 78, { c: 'pink', w: 5 });
          ring.draw(0.6);
          s.at('link');
          ring.hide(0.4);
          pic.dim(0.3);
          T.to(0.9, 3.4, { ease: 'lin' });
          const names = ['局部光滑化', 'Bochner–Riesz', '限制性', '挂谷'];
          const y = [110, 235, 360, 485];
          s.at('chain', -1.6);
          pic.hide(0.5);
          const L = names.map((w, i) => s.label(w, [640, y[i]], { size: i === 3 ? 56 : 44, c: i === 3 ? 'gold' : 'ink', bg: true }));
          const A = [0, 1, 2].map((i) => s.arrow([640, y[i] + 34], [640, y[i + 1] - 38], { c: 'dim', w: 4 }));
          s.group(L).show(0.4, { gap: 0.35 });
          s.group(A).draw(0.4, { gap: 0.35, delay: 0.3 });
          s.label('上面的成立，下面的就成立', [1010, 300], { size: 32, c: 'dim' }).show(0.4, { delay: 1.8 });
          L[3].pulse(0.9, { by: 1.3, delay: 2.2 });
        },
      },
      {
        title: '走到了哪一步',
        say: ['走到哪一步了？[two]平面的情形，1971 年就证完了。[three]三维卡了几十年，2025 年，王虹和扎尔公布了证明，光主论文就有 127 页。第二年，王虹得了菲尔兹奖。', '[high]更高的维数，2026 年 10 月有了一份 AI 生成的证明，机器核对过，还没有经过同行评议。[last]一根针掉头的小问题，走了一百多年，还在往前走。'],
        draw(s) {
          const X = [210, 640, 1070];
          const st = [['2 维', 'green'], ['3 维', 'blue'], ['4 维以上', 'dim']];
          s.at(0.1);
          const base = s.line([90, 330], [1190, 330], { c: 'dim', w: 3 });
          base.draw(0.8);
          const big = st.map(([w, c], i) => s.label(w, [X[i], 90], { size: 56, c }));
          s.group(big).show(0.4, { gap: 0.3, delay: 0.3 });
          const mark = (i, col) => s.dot([X[i], 330], { c: col, r: 17 });
          const pics = [
            range(9).map((i) => { const a = (i * PI) / 9; return s.line([X[0] - 80 * Math.cos(a), 210 + 80 * Math.sin(a)], [X[0] + 80 * Math.cos(a), 210 - 80 * Math.sin(a)], { c: 'green', w: 5 }); }),
            [],
          ];
          s.at('two', -0.2);
          s.group(pics[0]).draw(0.4, { gap: 0.06 });
          mark(0, 'green').pop(0.4, { delay: 0.6 });
          s.label('1971', [X[0], 400], { size: 60, c: 'green' }).show(0.4, { delay: 0.8 });
          s.label('证完', [X[0], 470], { size: 38, c: 'dim' }).show(0.4, { delay: 1.2 });
          s.at('three', -0.1);
          const sp = s.space({ at: [X[1], 212], scale: 92, yaw: 0, pitch: 0.4 });
          const r = rnd(11);
          const D = range(22).map(() => { const z = 2 * r() - 1; const a = TAU * r(); const q = Math.sqrt(1 - z * z); return [q * Math.cos(a), q * Math.sin(a), z]; });
          s.group(D.map((d) => sp.line(d.map((v) => -0.95 * v), d.map((v) => 0.95 * v), { c: 'blue', w: 4, glow: 0 }))).draw(0.5, { gap: 0.05 });
          sp.yaw.to(5, Math.max(12, s.span('three', 'end')), { ease: 'lin' });
          const hop = s.span('three', 'high');
          mark(1, 'blue').pop(0.4, { delay: hop * 0.2 });
          s.label('2025', [X[1], 400], { size: 60, c: 'blue' }).show(0.4, { delay: hop * 0.2 });
          s.label('王虹、Zahl', [X[1], 470], { size: 38, c: 'ink' }).show(0.4, { delay: hop * 0.32 });
          s.label('精简证明已被期刊接收', [X[1], 530], { size: 32, c: 'dim' }).show(0.4, { delay: hop * 0.66 });
          s.at('high', -0.1);
          s.tex('?', [X[2], 210], { size: 130, c: 'gold' }).pop(0.5);
          s.circle([X[2], 330], 17, { c: 'gold', w: 5 }).draw(0.5, { delay: 0.6 });
          s.label('2026', [X[2], 400], { size: 60, c: 'gold' }).show(0.4, { delay: 1 });
          s.label('机器核对过', [X[2], 470], { size: 38, c: 'ink' }).show(0.4, { delay: Math.max(1.5, s.span('high', 'last') * 0.6) });
          s.label('还没有同行评议', [X[2], 530], { size: 32, c: 'dim' }).show(0.4, { delay: Math.max(2, s.span('high', 'last') * 0.78) });
          s.at('last');
          const a = s.num(0);
          s.line(() => [640 - 90 * Math.cos(a.v), 596 + 34 * Math.sin(a.v)], () => [640 + 90 * Math.cos(a.v), 596 - 34 * Math.sin(a.v)], { c: 'gold', w: 8 }).show(0.4);
          a.to(PI, 4);
        },
      },
    ],
  };
};
