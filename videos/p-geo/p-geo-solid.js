// 长方体与正方体
// 核心画面：一张平面图折起来变成盒子，盒子摊平又变回平面图；1 立方厘米的小方块一排、一层、一箱地码满
export default ({ PI, range, lerp, clamp }) => {
  /** 展开图折起来：t 是围成一圈的角度，u 是盖子和底的角度。每个面的四个点从左下角起，逆时针 */
  const net = (L, W, H, t, u) => {
    const [c, s] = [Math.cos(t), Math.sin(t)];
    const [c2, s2] = [Math.cos(2 * t), Math.sin(2 * t)];
    const [k, q] = [Math.cos(u), Math.sin(u)];
    const wall = (a, b) => [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], H], [a[0], a[1], H]];
    const r = [L + W * c, W * s];
    return {
      前: wall([0, 0], [L, 0]),
      右: wall([L, 0], r),
      后: wall(r, [r[0] + L * c2, r[1] + L * s2]),
      左: wall([-W * c, W * s], [0, 0]),
      上: [[0, 0, H], [L, 0, H], [L, W * q, H + W * k], [0, W * q, H + W * k]],
      下: [[0, W * q, -W * k], [L, W * q, -W * k], [L, 0, 0], [0, 0, 0]],
    };
  };
  const COL = { 前: 'gold', 后: 'gold', 左: 'blue', 右: 'blue', 上: 'pink', 下: 'pink' };
  /** 由远到近画出六个面，字贴在面上；背对着我们的面不写字 */
  const drawFaces = (ctx, c, sp, F, { text = (k) => k, size = 0.5, z = 1, off = [0, 0, 0], alpha = () => 1, hot = () => false, back = 0.16 } = {}) => {
    const list = Object.entries(F).map(([k, q]) => {
      const p = q.map((v) => sp.P(v.map((x, i) => (x - off[i]) * z)));
      return { k, p, d: p.reduce((t, v) => t + v[2], 0) / 4 };
    });
    list.sort((a, b) => b.d - a.d);
    for (const { k, p } of list) {
      const al = alpha(k);
      if (al < 0.01) continue;
      const area = (p[1][0] - p[0][0]) * (p[3][1] - p[0][1]) - (p[1][1] - p[0][1]) * (p[3][0] - p[0][0]);
      const front = area < 0;
      ctx.beginPath();
      p.forEach((v, i) => ctx[i ? 'lineTo' : 'moveTo'](v[0], v[1]));
      ctx.closePath();
      ctx.fillStyle = c(COL[k], (hot(k) ? 0.62 : front ? 0.34 : back) * al);
      ctx.fill();
      ctx.strokeStyle = c(COL[k], (front ? 1 : 0.55) * al);
      ctx.lineWidth = hot(k) ? 8 : 5;
      ctx.lineJoin = 'round';
      ctx.stroke();
      const w = text(k);
      if (!front || Math.abs(area) < 900 || !w) continue;
      // 把字贴到面上：横着的方向是 0→1，竖着的方向是 0→3
      const m = [0, 1].map((i) => (p[0][i] + p[1][i] + p[2][i] + p[3][i]) / 4);
      const q = F[k];
      const len = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])) * z;
      const [lx, ly] = [len(q[0], q[1]), len(q[0], q[3])];
      ctx.save();
      ctx.transform((p[1][0] - p[0][0]) / lx / 100, (p[1][1] - p[0][1]) / lx / 100, (p[0][0] - p[3][0]) / ly / 100, (p[0][1] - p[3][1]) / ly / 100, m[0], m[1]);
      ctx.fillStyle = c('ink', al);
      ctx.font = `600 ${size * 100}px "PingFang SC", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(w, 0, 0);
      ctx.restore();
    }
  };
  /** 码小方块：长 a、宽 b，一共 n 块，先摆一排，再铺一层，再往上叠。只画露在外面的面 */
  const blocks = (ctx, c, sp, { a, b, n, off, col = 'blue', w = 3, fill = 0.9 }) => {
    const at = (i) => [i % a, Math.floor(i / a) % b, Math.floor(i / (a * b))];
    const id = (x, y, z) => (x < 0 || x >= a || y < 0 || y >= b || z < 0 ? -1 : x + a * (y + b * z));
    const has = (x, y, z) => { const i = id(x, y, z); return i >= 0 && i < n; };
    const F = [];
    for (let i = 0; i < n; i++) {
      const [x, y, z] = at(i);
      if (!has(x, y - 1, z)) F.push([0.62, [x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]]);
      if (!has(x + 1, y, z)) F.push([0.38, [x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]]);
      if (!has(x, y, z + 1)) F.push([0.95, [x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]]);
    }
    const P = F.map(([k, ...q]) => { const p = q.map((v) => sp.P(v.map((e, i) => e - off[i]))); return { k, p, d: p.reduce((t, v) => t + v[2], 0) }; });
    P.sort((m, k) => k.d - m.d);
    for (const { k, p } of P) {
      ctx.beginPath();
      p.forEach((v, i) => ctx[i ? 'lineTo' : 'moveTo'](v[0], v[1]));
      ctx.closePath();
      ctx.fillStyle = c('bg');
      ctx.fill();
      ctx.fillStyle = c(col, k * fill);
      ctx.fill();
      ctx.strokeStyle = c('ink', 0.75);
      ctx.lineWidth = w;
      ctx.stroke();
    }
  };

  return {
    scenes: [
      {
        title: '心里折一折',
        say: '一张硬纸板，剪成了这个样子，六个方块连在一起。[try]沿着线往后折，能折成一个盒子。[stop]先别动手！在心里折一折：[q]标着“前”的这一面，折好以后，和谁面对面？',
        draw(s) {
          const sp = s.space({ at: [640, 325], scale: 180, yaw: 0, pitch: 0, dist: 30 });
          const f = s.num(0);
          const box = s.custom((ctx, { c }) => {
            const F = net(1, 1, 1, f.v, f.v);
            drawFaces(ctx, c, sp, F, { size: 0.46, off: [1, 0, 0.5], hot: (k) => k === '前' && hot.v > 0.5 });
          });
          const hot = s.num(0);
          s.at(0).group(box).show(0.5);
          s.at('try');
          f.to(0.55, 1.6);
          sp.yaw.to(-0.25, 1.6);
          sp.pitch.to(0.2, 1.6);
          s.at('stop', -0.1);
          f.to(0, 0.8);
          sp.yaw.to(0, 0.8);
          sp.pitch.to(0, 0.8);
          s.at('q');
          hot.to(1, 0.2);
          s.at('q', 1.8).group(box).pulse(0.8, { by: 1.05 });
        },
        ask: { q: '折好以后，和“前”面对面的是哪一面？', options: ['右，它紧挨着“前”', '后，它和“前”隔着一个', '上，它在“前”的上头'], answer: 1, why: '紧挨着的两面，中间只有一道折痕，折起来是邻居，碰不到对面去。折给你看。' },
      },
      {
        title: '折起来，数一数',
        say: '[fold]中间一排四个，围成一圈；[lid]上面的当盖子，下面的当底，盒子就折好了！[opp]转到对面看看：“前”的对面，果然是“后”。[same]这个盒子六个面一样大，叫正方体。[six]数一数：6 个面，[edge]面和面碰出 12 条棱，[ver]还有 8 个尖尖的顶点。',
        draw(s) {
          const f = s.num(0, { min: 0, max: 1, step: 0.02, label: '折起来', fmt: (v) => (v < 0.02 ? '摊平' : v > 0.98 ? '折好了' : '折一半') });
          const sp = s.space({ at: [470, 330], scale: 160, yaw: 0, pitch: 0, dist: 30 });
          const t = () => (PI / 2) * clamp(f.v * 1.6);
          const u = () => (PI / 2) * clamp(f.v * 2.5 - 1.5);
          const z = () => lerp(1, 1.75, f.v);
          const off = () => [lerp(1, 0.5, f.v), lerp(0, 0.5, f.v), 0.5];
          const box = s.custom((ctx, { c }) => drawFaces(ctx, c, sp, net(1, 1, 1, t(), u()), { size: 0.46, z: z(), off: off(), back: 0.05, text: (k) => (k === '上' && Math.cos(sp.yaw.v + 0.55) < 0.6 ? '' : k) }));
          s.at(0).group(box).show(0.4);
          s.at('fold', 0.1);
          f.to(0.62, 2.4);
          sp.yaw.to(-0.55, 2.4);
          sp.pitch.to(0.42, 2.4);
          s.at('lid');
          f.to(1, 2);
          s.at('opp');
          sp.yaw.to(-0.55 - PI, 2.6);
          s.at('same');
          sp.yaw.to(-0.55 - 2 * PI, 2.2);
          const q3 = (p) => () => p.map((v, i) => (v - off()[i]) * z());
          const V = range(8).map((i) => [i & 1, (i >> 1) & 1, i >> 2]);
          const E = range(8).flatMap((i) => [1, 2, 4].filter((b) => !(i & b)).map((b) => [i, i | b]));
          // 棱和顶点一条一条、一个一个数出来；没折好的时候不画
          const edges = s.custom((ctx, { c, p }) => {
            if (f.v < 0.985) return;
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 11;
            ctx.lineCap = 'round';
            E.forEach(([a, b], i) => {
              const k = clamp(p * 12 - i);
              if (!k) return;
              const [m, n] = [sp.P(q3(V[a])()), sp.P(q3(V[b])())];
              ctx.beginPath();
              ctx.moveTo(m[0], m[1]);
              ctx.lineTo(lerp(m[0], n[0], k), lerp(m[1], n[1], k));
              ctx.stroke();
            });
          });
          const dots = s.custom((ctx, { c, p }) => {
            if (f.v < 0.985) return;
            ctx.fillStyle = c('orange');
            V.forEach((v, i) => {
              const m = sp.P(q3(v)());
              ctx.beginPath();
              ctx.arc(m[0], m[1], 17 * clamp(p * 8 - i), 0, 2 * PI);
              ctx.fill();
            });
          });
          const L = [['6 个面', 'ink', 190], ['12 条棱', 'green', 310], ['8 个顶点', 'orange', 430]].map(([w, c, y]) => s.label(w, [900, y], { size: 66, c, dir: 'right', gap: 0 }));
          s.at('six').group(L[0]).pop();
          s.at('six', 0.2).group(box).pulse(0.8, { by: 1.05 });
          s.at('edge').group(edges).draw(2, { ease: 'lin' });
          s.at('edge').group(L[1]).pop(0.4, { delay: 0.6 });
          s.at('ver').group(dots).draw(1.5, { ease: 'lin' });
          s.at('ver').group(L[2]).pop(0.4, { delay: 0.6 });
        },
      },
      {
        title: '包一个盒子',
        say: '再来一个长方体，长 10，宽 6，高 4。包起来要多大的纸？[open]把它剪开，摊平，看得清清楚楚。[ud]上和下一样大，都是 60；[fb]前和后，都是 40；[lr]左和右，都是 24。[sum]三个加起来，再乘 2，一共 248 平方厘米，这叫表面积。[lid]要是没有盖的鱼缸，就少算上面这一个。',
        draw(s) {
          const sp = s.space({ at: [640, 290], scale: 31, yaw: -0.55, pitch: 0.42, dist: 130 });
          const f = s.num(1);
          const on = { 上: s.num(0), 前: s.num(0), 左: s.num(0) };
          const lid = s.num(1);
          const pair = { 上: '上', 下: '上', 前: '前', 后: '前', 左: '左', 右: '左' };
          const num = { 上: '60', 前: '40', 左: '24' };
          const off = () => [lerp(10, 5, f.v), lerp(0, 3, f.v), 2];
          const z = () => lerp(1, 1.5, f.v);
          const hot = s.num(0);
          const box = s.custom((ctx, { c }) => drawFaces(ctx, c, sp, net(10, 6, 4, (PI / 2) * f.v, (PI / 2) * f.v), {
            size: 2.3, z: z(), off: off(), back: 0.05, text: (k) => (on[pair[k]].v > 0.5 ? num[pair[k]] : k), hot: (k) => ['', '上', '前', '左'][Math.round(hot.v)] === pair[k], alpha: (k) => (k === '上' ? lid.v : 1),
          }));
          const q3 = (p) => () => p.map((v, i) => (v - off()[i]) * z());
          s.at(0).group(box).show(0.4);
          const dim = [
            sp.label('长 10', q3([5, 0, 0]), { size: 46, c: 'ink', dir: 'down', gap: 16 }),
            sp.label('宽 6', q3([10, 3, 0]), { size: 46, c: 'ink', dir: 'dr', gap: 12 }),
            sp.label('高 4', q3([0, 0, 2]), { size: 46, c: 'ink', dir: 'left', gap: 16 }),
          ];
          s.at(1.4).group(dim).pop(0.4, { gap: 0.55 });
          s.at('open', -0.2).group(dim).hide(0.3);
          f.to(0, 2.4, { delay: 0.2 });
          sp.yaw.to(0, 2.4, { delay: 0.2 });
          sp.pitch.to(0, 2.4, { delay: 0.2 });
          for (const [m, k, i] of [['ud', '上', 1], ['fb', '前', 2], ['lr', '左', 3]]) {
            s.at(m, -0.1);
            hot.to(i, 0.01);
            on[k].to(1, 0.3, { delay: 0.7 });
          }
          s.at('sum');
          hot.to(0, 0.01);
          const all = s.label('( $\\pink{60}$ + $\\gold{40}$ + $\\blue{24}$ ) × 2 = 248', [640, 590], { size: 60 });
          all.show();
          s.at('lid', 0.4);
          hot.to(1, 0.01);
          lid.to(0, 1, { delay: 1.2 });
          hot.to(0, 0.01, { delay: 1.9 });
          s.at('lid', 2).group(all).hide(0.3);
          s.at('lid', 2.3).group(s.label('没有盖：248 − $\\pink{60}$ = 188', [640, 590], { size: 60 })).show();
        },
      },
      {
        title: '装进小方块',
        say: '里面又能装多少呢？用棱长 1 厘米的小方块来装，一块就是 1 立方厘米。[row]长是 4，一排摆 4 块；[layer]宽是 3，铺 3 排，一层 12 块。[two]往上叠，两层 24 块，[three]三层 36 块。[f]一共能装多少块，就是它的体积：长乘宽，再乘高。',
        draw(s) {
          const lay = s.num(1, { min: 1, max: 5, step: 1, label: '叠几层', fmt: (v) => `${Math.round(v)} 层` });
          const n = s.num(1);
          const h = () => Math.round(lay.v);
          const sp = s.space({ at: [400, 400], scale: 84, yaw: -0.5, pitch: 0.42, dist: 60 });
          const O = [2, 1.5, 1.5];
          const count = () => (n.v < 11.99 ? Math.max(1, Math.round(n.v)) : 12 * h());
          const B = s.custom((ctx, { c }) => blocks(ctx, c, sp, { a: 4, b: 3, n: count(), off: O }));
          s.at(0.2).group(B).show(0.4);
          const unit = sp.label('1 立方厘米', [-1, -1.5, -1], { size: 48, c: 'gold', dir: 'right', gap: 76 });
          s.at(3).group(unit).show();
          s.at('row', 0.2).group(unit).hide(0.3);
          s.at('row', 0.4);
          n.to(4, 1.2, { ease: 'lin' });
          const L = [
            s.label('每排 $\\gold{4}$ 块', [780, 170], { size: 52, dir: 'right', gap: 0 }),
            s.label('每层 $\\pink{3}$ 排', [780, 260], { size: 52, dir: 'right', gap: 0 }),
            s.label(() => `叠 $\\green{${h()}}$ 层`, [780, 350], { size: 52, dir: 'right', gap: 0 }),
          ];
          s.at('row', 0.8).group(L[0]).pop();
          s.at('layer', 0.2);
          n.to(12, 2.2, { ease: 'lin' });
          L[1].pop(0.4, { delay: 0.8 });
          s.at('two');
          lay.to(2, 0.9);
          L[2].pop();
          s.at('three');
          lay.to(3, 0.7);
          s.at('three', 0.6).group(s.label(() => `$\\gold{4}\\times\\pink{3}\\times\\green{${h()}}=${12 * h()}$`, [780, 480], { size: 66, dir: 'right', gap: 0 })).show();
          s.at('f', 2.2);
          lay.to(5, 1.4);
          lay.to(3, 1.2, { delay: 1.8 });
        },
        ask: { q: '一个大方块，棱长是小方块的 10 倍。它里面能装多少个小方块？', options: ['10 个', '100 个', '1000 个'], answer: 2, why: '长、宽、高三个方向，都变成了 10 倍。一排、一层、一箱地数一数。' },
      },
      {
        title: '一千个小方块',
        say: '[row]一排，要 10 块；[layer]铺 10 排，一层就是 100 块；[all]再叠 10 层，整整 1000 块！[name]小的，是 1 立方厘米；大的，棱长 1 分米，就是 1 立方分米。[pour]把大方块掏空，装满水，正好 1 升。小方块那么一点点水，是 1 毫升。',
        draw(s) {
          const n = s.num(1);
          const sp = s.space({ at: [430, 360], scale: 34, yaw: -0.5, pitch: 0.42, dist: 150 });
          const O = [5, 5, 5];
          const cnt = () => (n.v <= 10 ? Math.round(n.v) : n.v <= 100 ? Math.round(n.v / 10) * 10 : Math.round(n.v / 100) * 100);
          const B = s.custom((ctx, { c }) => blocks(ctx, c, sp, { a: 10, b: 10, n: cnt(), off: O, w: 1.6 }));
          s.at(0).group(B).show(0.3);
          s.label(() => `${cnt()} 块`, [780, 170], { size: 88, c: 'gold', dir: 'right', gap: 0 }).show(0.3);
          const num = s.objs[s.objs.length - 1];
          s.at('row', 0.3);
          n.to(10, 1.1, { ease: 'lin' });
          s.at('layer', 0.2);
          n.to(100, 1.8, { ease: 'lin' });
          s.at('all', 0.1);
          n.to(1000, 2.2, { ease: 'lin' });
          num.pulse(0.7, { by: 1.2, delay: 2.4 });
          const small = s.space({ at: [800, 330], scale: 34, yaw: -0.5, pitch: 0.42, dist: 150 });
          const one = s.custom((ctx, { c }) => blocks(ctx, c, small, { a: 1, b: 1, n: 1, off: [0.5, 0.5, 0.5], w: 2, col: 'orange' }));
          s.at('name').group(one).pop();
          one.pulse(0.8, { by: 1.05 });
          s.label('1 立方厘米', [845, 330], { size: 44, c: 'orange', dir: 'right', gap: 0 }).show();
          s.at('name', 2.2).group(s.label('1 立方分米', [845, 430], { size: 44, c: 'blue', dir: 'right', gap: 0 })).show();
          s.at('name', 2.2).group(B).pulse(0.8, { by: 1.03 });
          s.at('pour', -0.1).group(B).hide(0.5);
          const lv = s.num(0.01);
          const shell = sp.cuboid([-5, -5, -5], [10, 10, 10], { c: 'ink', fill: 0.03, w: 4 });
          const water = sp.cuboid([-5, -5, -5], [10, 10, () => lv.v], { c: 'blue', fill: 0.3, w: 2 });
          s.at('pour', 0.1).group(shell, water).show(0.4);
          lv.to(10, 2.2);
          s.at('pour', 2.6).group(s.label('= 1 升', [1078, 430], { size: 44, c: 'blue', dir: 'right', gap: 0 })).pop();
          s.at('pour', 4.8).group(s.label('= 1 毫升', [1078, 330], { size: 44, c: 'blue', dir: 'right', gap: 0 })).pop();
        },
      },
      {
        title: '土豆有多大',
        say: '土豆疙疙瘩瘩，哪是长，哪是高？体积怎么量？[drop]把它沉到水里，看，水面升高了！[why]土豆占多大地方，就把多少水挤上去。[meas]水箱的底面，长 20，宽 10，水面升高了 3 厘米。[calc]挤上去的水，是 20 乘 10 乘 3，600 立方厘米，土豆的体积，也就是 600 立方厘米！',
        draw(s) {
          const K = 22;
          const up = s.num(3, { min: 1, max: 3.5, step: 0.5, label: '水面升高', fmt: (v) => `${+v.toFixed(1)} 厘米` });
          const sp = s.space({ at: [410, 360], scale: K, yaw: -0.42, pitch: 0.3, dist: 220 });
          const zc = s.num(18.4);
          const k = () => Math.cbrt(up.v / 3); // 土豆的大小跟着挤上去的水变
          const hz = () => 4.45 * k();
          const z0 = () => Math.max(zc.v, hz());
          const level = () => {
            let h = 8;
            for (const _ of range(30)) { const q = clamp((h - (z0() - hz())) / (2 * hz())); h = 8 + up.v * (3 * q * q - 2 * q * q * q); }
            return h;
          };
          const c3 = [-10, -5, -8];
          const old = sp.cuboid(c3, [20, 10, 8], { c: 'blue', fill: 0.13, w: 2 });
          const extra = sp.cuboid([-10, -5, 0], [20, 10, () => Math.max(0.001, level() - 8)], { c: 'green', fill: 0.3, w: 3 });
          const spud = s.custom((ctx, { c }) => {
            const [x, y] = sp.P([0, 0, z0() - 8]);
            ctx.beginPath();
            for (const i of range(73)) {
              const t = (i / 72) * 2 * PI;
              const m = 1 + 0.05 * Math.sin(3 * t + 1) + 0.035 * Math.sin(5 * t);
              ctx[i ? 'lineTo' : 'moveTo'](x + K * 6.6 * k() * m * Math.cos(t), y - K * hz() * m * Math.sin(t));
            }
            ctx.closePath();
            ctx.fillStyle = c('orange', 0.55);
            ctx.fill();
            ctx.strokeStyle = c('orange');
            ctx.lineWidth = 6;
            ctx.stroke();
            ctx.fillStyle = c('bg', 0.5);
            for (const [a, b] of [[-3.4, 1.2], [1.2, 2], [3.6, -0.6], [-0.8, -1.6]]) {
              ctx.beginPath();
              ctx.ellipse(x + K * a * k(), y - K * b * k(), 10, 6, 0.3, 0, 2 * PI);
              ctx.fill();
            }
          });
          const tank = sp.cuboid(c3, [20, 10, 13], { c: 'ink', fill: 0.02, w: 4 });
          s.at(0).group(spud).show(0.4);
          s.at(0.8).group(old, tank).show(0.5);
          s.at('drop');
          zc.to(4.45, 2.4);
          s.at('drop', 0.1).group(extra).show(0.1);
          s.at('why').group(extra).pulse(0.8, { by: 1.6 });
          s.at('why', 1.4).group(spud).pulse(0.8, { by: 1.04 });
          s.at('meas').group(sp.label('20', [0, -5, -8], { size: 44, dir: 'down', gap: 10 })).pop();
          s.at('meas', 1.5).group(sp.label('10', [10, 0, -8], { size: 44, dir: 'dr', gap: 6 })).pop();
          const r = sp.arrow([10, 5, 0], () => [10, 5, level() - 8], { c: 'green', w: 7 });
          s.at('meas', 2.6).group(r).draw(0.5);
          sp.label(() => `升高 ${+up.v.toFixed(1)}`, () => [10, 5, (level() - 8) / 2], { size: 44, c: 'green', dir: 'right', gap: 24 }).pop();
          const v = () => +up.v.toFixed(1);
          s.at('calc').group(s.label(() => `20 × 10 × $\\green{${v()}}$`, [830, 440], { size: 54, dir: 'right', gap: 0 })).show();
          s.at('calc', 1.8).group(s.label(() => `= ${Math.round(200 * v())} 立方厘米`, [830, 520], { size: 54, c: 'orange', dir: 'right', gap: 0 })).show();
          s.at('calc', 4).group(spud).pulse(0.8, { by: 1.04 });
        },
      },
    ],
  };
};
