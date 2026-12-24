// 圆柱与圆锥
// 核心画面：罐头的包装纸剪开摊平，是一个长方形；尖尖的圆锥装满水倒进一样底、一样高的圆柱，倒三次正好满
export default ({ PI, range, lerp, clamp }) => {
  const E = 0.24; // 底面看上去压扁多少
  const oval = (ctx, x, y, r, from = 0, to = 2 * PI) => ctx.ellipse(x, y, r, r * E, 0, from, to);
  /** 圆柱：底面圆心在 (x,y)，半径 r，高 h */
  const cyl = (ctx, c, { x, y, r, h, col, fill = 0.25, a = 1, w = 5, top = true, line = true }) => {
    ctx.beginPath();
    oval(ctx, x, y, r, 0, PI);
    ctx.lineTo(x - r, y - h);
    ctx.ellipse(x, y - h, r, r * E, 0, PI, 2 * PI);
    ctx.closePath();
    ctx.fillStyle = c(col, fill * a);
    ctx.fill();
    if (top) {
      ctx.beginPath();
      oval(ctx, x, y - h, r);
      ctx.fillStyle = c(col, fill * 0.9 * a);
      ctx.fill();
    }
    if (!line) return;
    ctx.strokeStyle = c(col, a);
    ctx.lineWidth = w;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x + r, y - h);
    ctx.lineTo(x + r, y);
    oval(ctx, x, y, r, 0, PI);
    ctx.lineTo(x - r, y - h);
    ctx.stroke();
    ctx.beginPath();
    oval(ctx, x, y - h, r);
    ctx.stroke();
    ctx.save();
    ctx.globalAlpha *= 0.35;
    ctx.lineWidth = w * 0.6;
    ctx.beginPath();
    oval(ctx, x, y, r, PI, 2 * PI);
    ctx.stroke();
    ctx.restore();
  };
  /** 圆锥：底面圆心在 (x,y)，尖在上面（h>0）或下面（h<0） */
  const cone = (ctx, c, { x, y, r, h, col, fill = 0.25, a = 1, w = 5, line = true }) => {
    const up = h > 0;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + r, y);
    ctx.ellipse(x, y, r, r * E, 0, 0, PI, !up); // 尖朝下时，口子也要盖住
    ctx.closePath();
    ctx.fillStyle = c(col, fill * a);
    ctx.fill();
    if (!line) return;
    ctx.strokeStyle = c(col, a);
    ctx.lineWidth = w;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x - r, y);
    ctx.lineTo(x, y - h);
    ctx.lineTo(x + r, y);
    ctx.stroke();
    ctx.beginPath();
    oval(ctx, x, y, r, 0, up ? PI : 2 * PI);
    ctx.stroke();
    if (!up) return;
    ctx.save();
    ctx.globalAlpha *= 0.35;
    ctx.lineWidth = w * 0.6;
    ctx.beginPath();
    oval(ctx, x, y, r, PI, 2 * PI);
    ctx.stroke();
    ctx.restore();
  };

  /** 罐头和它的包装纸。u 是摊开的程度：0 裹着，1 摊平 */
  const can = (s, sp, u) => {
    const [R, H] = [5, 12];
    const pos = (l, v) => {
      if (u.v > 0.999) return [l, R + 0.02, v - H / 2];
      const rho = (R + 0.02) / (1 - u.v);
      const f = l / rho;
      return [rho * Math.sin(f), R - rho * (1 - Math.cos(f)), v - H / 2];
    };
    const L = PI * R;
    const paint = (l, v) => (v < 1.6 || v > H - 1.6 ? 'pink' : 'gold');
    const sheet = (a, b, n) => sp.surface(pos, [a, b], [0, H], { n: [n, 7], c: 'gold', fill: 1, wire: 0, paint });
    const rim = (z, a, b, c = 'pink') => sp.path(() => range(41).map((i) => pos(lerp(a, b, i / 40), z)), { c, w: 6, glow: 0 });
    const back = [sheet(-L / 2, L / 2, 24), rim(0, -L / 2, L / 2), rim(H, -L / 2, L / 2)];
    const tin = s.custom((ctx, { c }) => {
      const at = (f, z) => sp.P([R * Math.cos(f), R * Math.sin(f), z]);
      const ring = (z) => range(61).map((i) => at((i / 60) * 2 * PI, z));
      const [b, t] = [ring(-H / 2), ring(H / 2)];
      const xs = b.map((p) => p[0]);
      const [i0, i1] = [xs.indexOf(Math.min(...xs)), xs.indexOf(Math.max(...xs))];
      ctx.fillStyle = c('bg');
      ctx.strokeStyle = c('dim');
      ctx.lineWidth = 4;
      const path = (pts) => { ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1])); ctx.closePath(); };
      path([...b, ...b.slice(0, 1)]);
      ctx.fill();
      path([b[i0], b[i1], t[i1], t[i0]]);
      ctx.fill();
      ctx.fillStyle = c('dim', 0.42);
      ctx.fill();
      path(b);
      ctx.fillStyle = c('dim', 0.42);
      ctx.fill();
      path(t);
      ctx.fillStyle = c('bg');
      ctx.fill();
      ctx.fillStyle = c('dim', 0.65);
      ctx.fill();
      ctx.stroke();
    });
    const front = [[-L, -L / 2], [L / 2, L]].flatMap(([a, b]) => [sheet(a, b, 12), rim(0, a, b), rim(H, a, b)]);
    return { back, tin, front, all: [back, tin, front], pos, L, H, R };
  };

  return {
    scenes: [
      {
        title: '罐头的包装纸',
        say: '一个圆圆的罐头，外面裹着一张纸。[cut]从上到下，笔直地剪一刀，[peel]再慢慢地把纸揭开……[q]停！先猜一猜，这张纸全摊平以后，会是什么形状？',
        draw(s) {
          const sp = s.space({ at: [640, 330], scale: 31, yaw: 0.25, pitch: 0.36, dist: 120 });
          const u = s.num(0);
          const k = can(s, sp, u);
          s.at(0).group(k.all).show(0.4);
          sp.yaw.to(-0.12, 2.6);
          const cut = s.num(0);
          const slit = sp.line([0, -5.1, 6], () => [0, -5.1, 6 - 12 * cut.v], { c: 'bg', w: 7, glow: 0 });
          const tool = s.icon('✂️', () => { const p = sp.P([0, -5.1, 6 - 12 * cut.v]); return [p[0], p[1] - 6]; }, { size: 84 });
          tool.turn?.(-PI / 2, 0.01);
          s.at('cut', -0.2).group(slit, tool).show(0.2);
          cut.to(1, 1.8, { ease: 'lin' });
          s.at('peel', -0.3).group(slit, tool).hide(0.3);
          u.to(0.2, 2);
          s.at('q', 0.4);
          sp.yaw.to(0.12, 3);
          s.label('?', [1130, 330], { size: 200, c: 'gold' }).pop();
        },
        ask: { q: '包装纸全摊平以后，是什么形状？', options: ['圆形', '长方形', '弯弯的一条'], answer: 1, why: '罐头上下一样粗，纸的上边和下边就一样长。摊开来看看。' },
      },
      {
        title: '摊平了',
        say: '[flat]摊平了，是一个长方形！[top]长的这条边，原来绕着罐头的底，所以它等于底面的周长。[side]短的这条边，就是罐头的高。[num]底面半径 5 厘米，周长 31.4；高 12 厘米。[area]这张纸的面积，叫侧面积：31.4 乘 12，等于 376.8 平方厘米。',
        draw(s) {
          const sp = s.space({ at: [640, 300], scale: 31, yaw: 0.12, pitch: 0.36, dist: 120 });
          const u = s.num(0.2, { min: 0, max: 1, step: 0.02, label: '摊开', fmt: (v) => (v < 0.02 ? '裹着' : v > 0.98 ? '摊平' : '揭开') });
          const k = can(s, sp, u);
          s.at(0).group(k.all).show(0.3);
          s.at('flat', -0.6);
          u.to(1, 2.2);
          sp.yaw.to(0, 2.2);
          sp.pitch.to(0.16, 2.2);
          s.at('flat', 1.8).group(k.tin).hide(0.5);
          s.at('top', -0.3).group(k.tin).show(0.4);
          const loop = (z, w) => sp.path(() => range(81).map((i) => k.pos(lerp(-k.L, k.L, i / 80), z)), { c: 'green', w });
          const bot = loop(0, 11);
          s.at('top', 0.2).group(bot).draw(1);
          s.at('top', 1.3);
          u.to(0.02, 1.7);
          sp.pitch.to(0.36, 1.7);
          s.at('side', -0.9);
          u.to(1, 1.7);
          sp.pitch.to(0, 1.7);
          s.at('side', 0.1).group(k.tin).hide(0.5);
          const edge = sp.line(() => k.pos(k.L, 0), () => k.pos(k.L, 12), { c: 'blue', w: 11 });
          s.at('side', 0.9).group(edge).draw(0.7);
          const around = sp.label('底面周长 31.4', () => [0, k.pos(0, 0)[1], -6], { size: 50, c: 'green', dir: 'down', gap: 26 });
          s.at('num').group(around).show();
          const high = sp.label('高\n12', () => { const p = k.pos(k.L, 6); return [p[0], p[1], 0]; }, { size: 50, c: 'blue', dir: 'right', gap: 24 });
          s.at('num', 2.2).group(high).show();
          const area = s.label('侧面积 = $\\green{31.4}$ × $\\blue{12}$ = 376.8', [640, 72], { size: 56 });
          s.at('area', 0.6).group(area).show();
          // 念到“31.4 乘 12，等于”时依次强调
          s.at('area', 2.8).group(around).pulse(0.8);
          s.at('area', 4).group(high).pulse(0.8);
          s.at('area', 5.4).group(area).pulse(0.9);
        },
      },
      {
        title: '有几个底',
        say: '整个罐头要用多少铁皮？侧面一张，[two]再加上、下两个圆底。[one]一个底，3.14 乘 5 再乘 5，是 78.5；[sum]全加起来，533.8，这叫表面积。[bucket]可是水桶没有盖，只有一个底；[chim]烟囱两头通气，一个底也没有！[fin]所以先看清楚，到底有几个面。',
        draw(s) {
          const g = s.num(0);
          const [X, Y, r, h] = [330, 445, 115, 276];
          const disc = (sg) => s.custom((ctx, { c }) => {
            ctx.beginPath();
            oval(ctx, X, sg > 0 ? Y - h - 70 * g.v : Y + 70 * g.v, r);
            ctx.fillStyle = c('pink', 0.45);
            ctx.fill();
            ctx.strokeStyle = c('pink');
            ctx.lineWidth = 6;
            ctx.stroke();
          });
          const bot = disc(-1);
          const side = s.custom((ctx, { c }) => cyl(ctx, c, { x: X, y: Y, r, h, col: 'gold', top: false, fill: 0.28 }));
          const top = disc(1);
          s.at(0).group(bot, side, top).show(0.4);
          s.at('two');
          g.to(1, 1);
          s.at('two', 1).group(top, bot).pulse(0.8, { by: 1.05, gap: 0.3 });
          const L = [
            s.label('$\\gold{\\textsf{侧面}}$  376.8', [640, 130], { size: 56, dir: 'right', gap: 0 }),
            s.label('$\\pink{\\textsf{一个底}}$  78.5', [640, 220], { size: 56, dir: 'right', gap: 0 }),
            s.label('$\\gold{376.8}+\\pink{78.5}\\times 2=533.8$', [640, 320], { size: 50, dir: 'right', gap: 0 }),
          ];
          s.at(1.8).group(L[0]).show();
          s.at('one', 0.6).group(L[1]).show();
          s.at('sum').group(L[2]).show();
          const tag = (t, m, d = 0) => { const x = s.label(t, [640, 480], { size: 66, c: 'green', dir: 'right', gap: 0 }); s.at(m, d).group(x).show(0.3); return x; };
          s.at('bucket', 0.4).group(top).hide(0.5);
          const b = tag('水桶：1 个底', 'bucket', 0.4);
          s.at('chim', 0).group(b).hide(0.2);
          s.at('chim', 0.4).group(bot).hide(0.5);
          const c1 = tag('烟囱：0 个底', 'chim', 0.3);
          s.at('fin', -0.1).group(c1).hide(0.2);
          s.at('fin', 0.2).group(top, bot).show(0.5);
          tag('罐头：2 个底', 'fin', 0.2);
          s.at('fin', 1).group(top, side, bot).pulse(0.7, { by: 1.05, gap: 0.3 });
        },
      },
      {
        title: '一层一层摞起来',
        say: '罐头里能装多少呢？底面积是 78.5，[one]先铺 1 厘米高的一层，就是 78.5 立方厘米。[stack]再一层一层往上摞，像摞硬币一样，摞满 12 层，一共 942 立方厘米。[f]所以圆柱的体积，也是底面积乘高，和长方体是一个道理。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 12, step: 1, label: '摞几层', fmt: (v) => `${Math.round(v)} 层` });
          const N = () => Math.round(n.v);
          const [X, Y, u] = [330, 560, 35];
          const ghost = s.custom((ctx, { c }) => cyl(ctx, c, { x: X, y: Y, r: 5 * u, h: 12 * u, col: 'dim', fill: 0.05, w: 4 }));
          const base = s.custom((ctx, { c }) => { ctx.beginPath(); oval(ctx, X, Y, 5 * u - 3); ctx.fillStyle = c('pink', 0.6); ctx.fill(); });
          const pile = s.custom((ctx, { c }) => {
            for (const i of range(N())) {
              cyl(ctx, c, { x: X, y: Y - i * u, r: 5 * u - 3, h: u, col: 'bg', fill: 1, line: false });
              cyl(ctx, c, { x: X, y: Y - i * u, r: 5 * u - 3, h: u, col: 'gold', fill: i % 2 ? 0.45 : 0.62, w: 3 });
            }
          });
          s.at(0).group(ghost).show(0.4);
          s.at(1.4).group(base).show(0.3);
          base.pulse(0.7, { by: 1.05, delay: 0.3 });
          s.label('$\\pink{\\textsf{底面积}}$  78.5', [640, 180], { size: 58, dir: 'right', gap: 0 }).show();
          s.at('one').group(pile).show(0.4);
          s.label(() => `$\\green{\\textsf{高}}$  ${N()}`, [640, 280], { size: 58, dir: 'right', gap: 0 }).show();
          s.at('one', 0.8).group(s.label(() => `$\\pink{78.5}\\times\\green{${N()}}=${+(78.5 * N()).toFixed(1)}$`, [640, 420], { size: 70, dir: 'right', gap: 0 })).show();
          s.at('stack');
          n.to(12, 3.4, { ease: 'lin' });
          s.at('f').group(pile).pulse(0.8, { by: 1.03 });
          s.at('f', 1);
          n.to(5, 1.3);
          n.to(12, 1.6, { delay: 1.8 });
        },
        ask: { q: '一个尖尖的圆锥，和圆柱的底一样大，也一样高。装满水往圆柱里倒，倒几次正好满？', options: ['2 次', '3 次', '4 次'], answer: 1, why: '圆锥越往上越尖，装的水比一半还少。我们真的倒一倒。' },
      },
      {
        title: '正好三次',
        say: '底一样大，高也一样高。[flip]把圆锥倒过来，装满水，往圆柱里倒。[one]第一次，才这么一点儿。[two]第二次，还没满。[three]第三次，满了！一滴不多，一滴不少！[f]所以，这个圆锥的体积，是圆柱的三分之一：底面积乘高，再除以 3。',
        draw(s) {
          const q = s.num(0, { min: 0, max: 3, step: 0.05, label: '倒水', fmt: (v) => `${Math.floor(v + 1e-6)} 次` });
          const [X, r, H] = [330, 118, 226];
          const Y = 600;
          const T = 116; // 倒过来的圆锥，口在这么高
          const part = () => { const n = Math.min(2, Math.floor(q.v + 1e-6)); const f = q.v - n; return { n, f, out: clamp((f - 0.12) / 0.88), full: f < 0.12 ? f / 0.12 : 1 }; };
          const level = () => { const { n, out } = part(); return (n + out) / 3; };
          const water = s.custom((ctx, { c }) => { if (level() > 0.003) cyl(ctx, c, { x: X, y: Y, r: r - 4, h: H * level(), col: 'blue', fill: 0.6, w: 2 }); });
          const glass = s.custom((ctx, { c }) => cyl(ctx, c, { x: X, y: Y, r, h: H, col: 'ink', fill: 0.05 }));
          const marks = s.custom((ctx, { c }) => {
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 4;
            for (const i of [1, 2]) { ctx.beginPath(); oval(ctx, X, Y - (H * i) / 3, r, 0, PI); ctx.stroke(); }
          });
          const stand = s.custom((ctx, { c }) => cone(ctx, c, { x: 720, y: Y, r, h: H, col: 'gold', fill: 0.3 }));
          s.at(0).group(glass, stand).show(0.4);
          const eq = [s.line([X - r, Y + 0], [720 + r, Y + 0], { c: 'pink', w: 4, dash: true }), s.line([X - r, Y - H], [720 + r, Y - H], { c: 'pink', w: 4, dash: true })];
          const ws = [s.line([X - r, Y], [X + r, Y], { c: 'green', w: 9 }), s.line([720 - r, Y], [720 + r, Y], { c: 'green', w: 9 })];
          s.at(0.4).group(ws).draw(0.7);
          s.at(1).group(eq).draw(0.6);
          s.at('flip', -0.1).group(eq, ws, stand).hide(0.3);
          const jet = s.custom((ctx, { c }) => {
            const { out, full } = part();
            if (out <= 0.001 || out >= 0.999) return;
            void full;
            ctx.strokeStyle = c('blue');
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.moveTo(X, T + H - 4);
            ctx.lineTo(X, Y - H * level());
            ctx.stroke();
          });
          const cup = s.custom((ctx, { c }) => {
            const { out, full, f } = part();
            const k = Math.cbrt(f < 0.12 ? full : 1 - out);
            if (k > 0.01) cone(ctx, c, { x: X, y: T + H * (1 - k), r: r * k, h: -H * k, col: 'blue', fill: 0.6, line: false });
            cone(ctx, c, { x: X, y: T, r, h: -H, col: 'gold', fill: 0.08 });
          });
          s.at('flip', 0.1).group(cup, jet, water).show(0.4);
          q.to(0.12, 1.4, { delay: 0.4 });
          s.at('one', -0.4);
          q.to(1, 1.9);
          s.at('two', -0.7).group(marks).show(0.3);
          q.to(2, 2.2);
          s.at('three', -0.7);
          q.to(3, 2.4);
          const cnt = s.label(() => { const v = Math.floor(q.v + 1e-6); return v < 1 ? '开始倒' : v < 3 ? `倒了 ${v} 次` : '3 次，满了！'; }, [620, 230], { size: 74, c: 'gold', dir: 'right', gap: 0 });
          s.at('flip', 0.3).group(cnt).show();
          s.at('three', 1.9).group(cnt).pulse(0.8, { by: 1.12 });
          s.at('f', 0.4).group(s.label('$\\gold{\\textsf{圆锥}}$ = 底面积 × 高 ÷ 3', [620, 380], { size: 56, dir: 'right', gap: 0 })).show();
          s.at('f', 1.4).group(glass).pulse(0.7, { by: 1.02 });
        },
      },
      {
        title: '削木头',
        say: '一段圆柱木头，体积 90。[cut]把它削成一个最大的圆锥，底没变，高也没变。[left]剩下的圆锥，占三份里的一份，30；[off]削掉的，占两份，60。[h]圆锥的高，是从尖尖笔直落到底面中心，可不是斜着的这条边。[warn]记住：底一样大，高一样高，才能说三分之一。',
        draw(s) {
          const [X, Y, r, H] = [330, 560, 160, 420];
          const k = s.num(0);
          const wood = s.custom((ctx, { c }) => { if (k.v < 0.999) cyl(ctx, c, { x: X, y: Y, r, h: H, col: 'red', fill: lerp(0.34, 0.1, k.v), a: lerp(1, 0.45, k.v) }); else cyl(ctx, c, { x: X, y: Y, r, h: H, col: 'red', fill: 0.1, a: 0.45, w: 3 }); });
          const in_ = s.custom((ctx, { c }) => cone(ctx, c, { x: X, y: Y, r, h: H, col: 'gold', fill: 0.5 }));
          s.at(0).group(wood).show(0.4);
          const cell = range(3).map((i) => s.rect(650 + i * 180, 130, 168, 100, { c: i ? 'red' : 'gold', w: 5, fill: 0.3 }));
          const no = range(3).map((i) => s.label('30', [734 + i * 180, 180], { size: 54 }));
          const br = s.label('一共 90', [914, 80], { size: 50 });
          s.at(1.4).group(br).show();
          s.at('cut', -0.1).group(in_).draw(0.1);
          in_.show(0.8);
          k.to(1, 1.6);
          s.at('cut', 1).group(cell).show(0.3, { gap: 0.2 });
          s.at('left', 0.2).group(cell[0], in_).pulse(0.8, { by: 1.06 });
          s.at('left', 0.5).group(no[0]).pop();
          s.label('圆锥 30', [734, 285], { size: 46, c: 'gold' }).show();
          s.at('off').group(no[1], no[2]).pop(0.4, { gap: 0.2 });
          s.label('削掉 60', [1004, 285], { size: 46, c: 'red' }).show();
          s.at('off', 0.2).group(cell[1], cell[2]).pulse(0.8, { by: 1.06 });
          const hi = s.line([X, Y - H], [X, Y], { c: 'green', w: 8 });
          const sq = s.right([X, Y - 50], [X, Y], [X + 60, Y], { r: 30, w: 4, c: 'green' });
          s.at('h', 0.6).group(hi).draw(1);
          sq.show(0.3, { delay: 1 });
          s.label('高', [X - 42, Y - 110], { size: 50, c: 'green' }).pop(0.4, { delay: 1 });
          const sl = s.line([X, Y - H], [X + r, Y], { c: 'blue', w: 8 });
          s.at('h', 3).group(sl).draw(0.8);
          s.label('不是高', [X + 242, Y - 190], { size: 46, c: 'blue' }).pop(0.4, { delay: 0.6 });
          s.at('warn', 0.4).group(s.label('底一样大，高一样高', [650, 420], { size: 56, c: 'green', dir: 'right', gap: 0 })).show();
          s.at('warn', 1.8).group(s.label('圆锥 = 圆柱 ÷ 3', [650, 510], { size: 56, c: 'gold', dir: 'right', gap: 0 })).show();
        },
      },
    ],
  };
};
