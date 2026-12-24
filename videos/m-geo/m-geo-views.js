// 投影与三视图
// 核心画面：同一块木头转三个方向，正面看是方、上面看是圆、左面看是三角，正好堵住三个洞
export default ({ PI, TAU, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  // 三个方向各用一种颜色：正面粉、上面蓝、左面绿；右面和背面是灰的
  const FACES = [
    { n: [0, -1, 0], c: 'pink', q: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
    { n: [0, 0, 1], c: 'blue', q: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] },
    { n: [-1, 0, 0], c: 'green', q: [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]] },
    { n: [1, 0, 0], c: 'dim', q: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
    { n: [0, 1, 0], c: 'dim', q: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]] },
  ];
  /** 从物体指向镜头的方向 */
  const eye = (sp) => {
    const [y, f] = [sp.yaw.v, sp.pitch.v];
    return [-Math.sin(y) * Math.cos(f), -Math.cos(y) * Math.cos(f), Math.sin(f)];
  };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  /** 一堆长方体，每个写成 [x, y, z, 长, 宽, 高]；mid 是摆在画面中心的那一点 */
  const boxes = (s, sp, list, mid) => s.custom((ctx, { a, c }) => {
    const e = eye(sp);
    const all = list().map(([x, y, z, l = 1, w = 1, h = 1]) => ({ at: [x - mid[0], y - mid[1], z - mid[2]], k: [l, w, h] }));
    const depth = (b) => dot(b.at.map((v, i) => v + b.k[i] / 2), e);
    all.sort((p, q) => depth(p) - depth(q));
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    for (const b of all)
      for (const f of FACES) {
        if (dot(f.n, e) < 0.02) continue;
        ctx.beginPath();
        f.q.forEach((v, i) => {
          const p = sp.P(v.map((t, j) => b.at[j] + t * b.k[j]));
          ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]);
        });
        ctx.closePath();
        ctx.fillStyle = `rgba(6, 12, 24, ${a})`;
        ctx.fill();
        ctx.fillStyle = c(f.c, 0.42);
        ctx.fill();
        ctx.strokeStyle = c(f.c, 0.95);
        ctx.stroke();
      }
  });
  /** 每一摞的高度 → 积木列表。rows[0] 是后排 */
  const stack = (rows) => rows.flatMap((row, i) => row.flatMap((h, x) => range(h).map((z) => [x, rows.length - 1 - i, z])));
  const PILE = [[3, 1, 2], [1, 2, 0]];
  /** 平面上的一列列小方格。hs 每列的高度 */
  const cols = (s, hs, x0, base, u, c) => s.group(hs.map((h, i) => range(h).map((j) => s.poly([[x0 + i * u, base - j * u], [x0 + (i + 1) * u, base - j * u], [x0 + (i + 1) * u, base - (j + 1) * u], [x0 + i * u, base - (j + 1) * u]], { c, fill: 0.35, w: 3 }))));
  const plan = (s, rows, x0, y0, u, c) => s.group(rows.map((row, i) => row.map((h, x) => (h ? s.poly([[x0 + x * u, y0 + i * u], [x0 + (x + 1) * u, y0 + i * u], [x0 + (x + 1) * u, y0 + (i + 1) * u], [x0 + x * u, y0 + (i + 1) * u]], { c, fill: 0.35, w: 3 }) : []))));
  /** 那块木头：圆柱从顶上的直径往前后两边斜着削，q 从 0（没削）到 1（削成一条棱） */
  const peg = (s, sp, q) => s.custom((ctx, { c }) => {
    const e = eye(sp);
    const wide = (z) => 1 - (q.v * z) / 2;
    const top = (g) => (q.v < 1e-3 ? 2 : Math.min(2, (2 * (1 - Math.abs(Math.sin(g)))) / q.v));
    const quads = [];
    const N = 72;
    const patch = (f, nu, nv) => {
      for (let i = 0; i < nu; i++)
        for (let j = 0; j < nv; j++) quads.push([f(i / nu, j / nv), f((i + 1) / nu, j / nv), f((i + 1) / nu, (j + 1) / nv), f(i / nu, (j + 1) / nv)]);
    };
    patch((u, v) => [Math.cos(u * TAU), Math.sin(u * TAU), v * top(u * TAU)], N, 1);
    for (const m of [-1, 1])
      patch((u, v) => {
        const y = wide(v * 2);
        return [(u * 2 - 1) * Math.sqrt(Math.max(0, 1 - y * y)), m * y, v * 2];
      }, 1, 40);
    const w = wide(2);
    patch((u, v) => {
      const y = lerp(-w, w, v);
      return [(u * 2 - 1) * Math.sqrt(Math.max(0, 1 - y * y)), y, 2];
    }, 1, 24);
    for (const Q of quads) {
      const [A, B, C, D] = Q;
      const [p, r] = [C.map((v, i) => v - A[i]), D.map((v, i) => v - B[i])];
      let n = [p[1] * r[2] - p[2] * r[1], p[2] * r[0] - p[0] * r[2], p[0] * r[1] - p[1] * r[0]];
      const l = Math.hypot(...n);
      if (l < 1e-9) continue;
      const mid = [0, 1, 2].map((i) => (A[i] + B[i] + C[i] + D[i]) / 4);
      n = n.map((v) => (v / l) * (dot(n, [mid[0], mid[1], mid[2] - 0.6]) < 0 ? -1 : 1));
      if (dot(n, e) < 1e-3) continue;
      const light = 0.3 + 0.7 * Math.max(0, dot(n, [-0.35, -0.62, 0.7]));
      ctx.beginPath();
      Q.forEach((v, i) => {
        const t = sp.P([v[0], v[1], v[2] - 1]);
        ctx[i ? 'lineTo' : 'moveTo'](t[0], t[1]);
      });
      ctx.closePath();
      ctx.fillStyle = c('orange', light);
      ctx.strokeStyle = c('orange', light);
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
    }
    // 看得见的棱，描一道亮边
    ctx.strokeStyle = c('gold', 0.95);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    const edge = (A, B) => {
      const [p, r] = [A, B].map((v) => sp.P([v[0], v[1], v[2] - 1]));
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.lineTo(r[0], r[1]);
      ctx.stroke();
    };
    for (let i = 0; i < 144; i++) {
      const [g, h] = [(i / 144) * TAU, ((i + 1) / 144) * TAU];
      const m = (g + h) / 2;
      const side = dot([Math.cos(m), Math.sin(m), 0], e) > 0;
      const slant = dot(top(m) < 2 ? [0, Math.sign(Math.sin(m)), q.v / 2] : [0, 0, 1], e) > 0;
      if (side) edge([Math.cos(g), Math.sin(g), 0], [Math.cos(h), Math.sin(h), 0]);
      if (side || slant) edge([Math.cos(g), Math.sin(g), top(g)], [Math.cos(h), Math.sin(h), top(h)]);
    }
    if (q.v > 0.01)
      for (const y of [-w, w]) {
        const k = Math.sqrt(Math.max(0, 1 - y * y));
        if (e[2] > 0.01 || y * e[1] >= 0) edge([-k, y, 2], [k, y, 2]);
      }
  });
  // 三个洞，半宽 r
  const sq = ([x, y], r) => [[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]];
  const tri = ([x, y], r) => [[x, y - r], [x + r, y + r], [x - r, y + r]];

  return {
    scenes: [
      {
        title: '三个洞，一块木头',
        say: '一块板上有三个洞：方的、圆的、三角的。[cube]正方体堵得住方洞，放到圆洞上，四个角卡住了。[ball]球堵得住圆洞，放到方洞上，四角又漏了缝。[ask]有没有一块木头，三个洞都能刚好堵住？',
        draw(s) {
          const R = 105;
          const [P1, P2, P3] = [[300, 350], [640, 350], [980, 350]];
          s.at(0);
          s.rect(130, 190, 1020, 320, { c: 'dim', w: 4, fill: 0.08, r: 26 }).draw(0.7);
          const h1 = s.poly(sq(P1, R), { c: 'pink', w: 6, fill: 0.12 });
          const h2 = s.circle(P2, R, { c: 'blue', w: 6, fill: 0.12 });
          const h3 = s.poly(tri(P3, R), { c: 'green', w: 6, fill: 0.12 });
          s.at(0.6).group(h1, h2, h3).draw(0.6, { gap: 0.5 });
          const x = s.num(P1[0]);
          const y = s.num(80);
          const cube = s.poly(() => sq([x.v, y.v], R - 3), { c: 'orange', fill: 0.55, w: 4 });
          s.at('cube', -0.2);
          cube.show(0.3);
          y.to(350, 0.9);
          s.at('cube', 1.9);
          y.to(330, 0.3);
          x.to(P2[0], 1);
          y.to(350, 0.3, { delay: 1 });
          s.at('cube', 3.5);
          const bad = [-1, 1].flatMap((i) => [-1, 1].map((j) => s.poly(() => {
            const g0 = Math.atan2(j, i);
            return [[P2[0] + i * (R - 3), P2[1] + j * (R - 3)], ...range(13).map((n) => {
              const g = g0 + lerp(-PI / 4, PI / 4, n / 12);
              return [P2[0] + R * Math.cos(g), P2[1] + R * Math.sin(g)];
            })];
          }, { c: 'pink', fill: 0.8, w: 2 })));
          s.group(bad).show(0.3).hide(0.3, { delay: 1.3 });
          s.at('ball', -0.4);
          cube.hide(0.3);
          const bx = s.num(P2[0]);
          const by = s.num(80);
          const ball = s.circle(() => [bx.v, by.v], R - 3, { c: 'orange', fill: 0.55, w: 4 });
          s.at('ball');
          ball.show(0.3);
          by.to(350, 0.9);
          s.at('ball', 1.8);
          by.to(330, 0.3);
          bx.to(P1[0], 1);
          by.to(350, 0.3, { delay: 1 });
          s.at('ball', 3.3).group(h1).pulse(0.9, { by: 2 });
          s.at('ask', -0.1);
          ball.hide(0.4);
          s.at('ask', 0.3).group(h1, h2, h3).pulse(0.8, { by: 2, gap: 0.35 });
          const q = s.label('?', [640, 100], { size: 110, c: 'orange' });
          q.pop(0.5, { delay: 0.6 });
          q.pulse(0.9, { by: 1.3, delay: 1.4 });
        },
        ask: { q: '方洞、圆洞、三角洞一样宽、一样高。有没有一块木头，能分别把三个洞都刚好堵严？', options: ['有', '不可能有'], answer: 0, why: '真有一块。它从三个方向看，是三个不同的样子。先练会从三个方向看，再把它找出来。' },
      },
      {
        title: '转三个方向看',
        say: '先拿积木练眼力。[iso]正面涂成粉色，上面涂成蓝色，左面涂成绿色。[front]转到正前方，只剩粉色，这叫主视图；[top]转到正上方，只剩蓝色，叫俯视图；[left]再转到左边，全是绿色，叫左视图。[three]同一堆积木，三张不一样的图。',
        draw(s) {
          const yaw = s.num(38, { min: 0, max: 90, step: 1, label: '镜头转到', fmt: (v) => (v < 1 ? '正面' : v > 89 ? '左面' : `${Math.round(v)}°`) });
          const sp = s.space({ at: [350, 330], scale: 112, yaw: 0, pitch: 0.5, dist: 400 });
          sp.yaw = { get v() { return rad(yaw.v); } };
          s.at(0);
          boxes(s, sp, () => stack(PILE), [1.5, 1, 1.5]).show(0.5);
          s.at(0.8);
          yaw.to(20, 1.4);
          s.at('iso');
          yaw.to(50, 2.6);
          const u = 60;
          const nm = (t, p, c) => s.label(t, p, { size: 38, c });
          s.at('front', -0.4);
          yaw.to(0, 1);
          sp.pitch.to(0, 1);
          s.at('front', 0.9);
          cols(s, [3, 2, 2], 760, 270, u, 'pink').show(0.4);
          nm('主视图', [850, 56], 'pink').show();
          s.at('top', -0.4);
          sp.pitch.to(PI / 2, 1.1);
          s.at('top', 1);
          plan(s, PILE, 760, 390, u, 'blue').show(0.4);
          nm('俯视图', [850, 545], 'blue').show();
          s.at('left', -0.5);
          sp.pitch.to(0, 1.1);
          yaw.to(90, 1.1);
          s.at('left', 1);
          cols(s, [3, 2], 1040, 270, u, 'green').show(0.4);
          nm('左视图', [1100, 56], 'green').show();
          s.at('three', -0.2);
          sp.pitch.to(0.5, 1);
          yaw.to(35, 1.2);
          s.wait(1.6);
          yaw.to(65, 1.6);
          s.wait(1.6);
          yaw.to(35, 1.4);
        },
      },
      {
        title: '左视图别画反',
        say: '左视图最容易画反。[map]在俯视图上，标好每一摞有几块。[stand]站到左边往右看：后排在左手边，前排在右手边。[back]后排是 3、1、2，高的挡住矮的，只看到 3；[front]前排是 1、2，只看到 2。[max]所以取最大的数，不是加起来。',
        draw(s) {
          const u = 105;
          const [x0, y0] = [230, 190];
          const g = plan(s, PILE, x0, y0, u, 'blue');
          s.at(0);
          g.show(0.4);
          const sp = s.space({ at: [980, 330], scale: 108, yaw: 0.6, pitch: 0.5, dist: 400 });
          const pile = boxes(s, sp, () => stack(PILE), [1.5, 1, 1.5]);
          pile.show(0.4);
          s.at('map');
          const num = PILE.map((row, i) => row.map((h, x) => (h ? s.label(String(h), [x0 + (x + 0.5) * u, y0 + (i + 0.5) * u], { size: 58 }) : null)).filter(Boolean));
          s.group(num).pop(0.4, { gap: 0.15 });
          s.at('stand', -0.2);
          s.icon('👀', [105, y0 + u], { size: 72 }).pop();
          sp.yaw.to(PI / 2, 1.6);
          sp.pitch.to(0, 1.6);
          s.at('stand', 1.4);
          const b1 = [s.label('后排', [x0 + 3 * u + 70, y0 + u / 2], { size: 40, c: 'gold' }), s.label('后排', [980 - 54, 535], { size: 40, c: 'gold' })];
          const b2 = [s.label('前排', [x0 + 3 * u + 70, y0 + u * 1.5], { size: 40, c: 'violet' }), s.label('前排', [980 + 54, 535], { size: 40, c: 'violet' })];
          s.group(b1).show(0.4);
          s.group(b2).show(0.4, { delay: 1.2 });
          s.at('back');
          s.line([150, y0 + u / 2 - 32], [x0 + 3 * u, y0 + u / 2 - 32], { c: 'gold', w: 5, dash: true }).draw(0.9);
          num[0][0].color('gold');
          num[0][0].pulse(0.9, { by: 1.6, delay: 0.8 });
          s.group(num[0][1], num[0][2]).dim(0.35, 0.4, { delay: 1.4 });
          s.label('3', [980 - 54, 116], { size: 56, c: 'gold' }).pop(0.4, { delay: 2.6 });
          s.at('front');
          s.line([150, y0 + u * 1.5 - 32], [x0 + 2 * u, y0 + u * 1.5 - 32], { c: 'violet', w: 5, dash: true }).draw(0.8);
          num[1][1].color('violet');
          num[1][1].pulse(0.9, { by: 1.6, delay: 0.7 });
          num[1][0].dim(0.35, 0.4, { delay: 1.2 });
          s.label('2', [980 + 54, 224], { size: 56, c: 'violet' }).pop(0.4, { delay: 1.4 });
          s.at('max', 0.2);
          s.group(num[0][0], num[1][1]).pulse(0.9, { by: 1.4, gap: 0.3 });
          const no = s.label('不是 3 + 1 + 2', [x0 + 1.5 * u, 480], { size: 46, c: 'dim' });
          no.show(0.4, { delay: 1 });
        },
      },
      {
        title: '三张图怎么摆',
        say: '三张图的位置也有讲究。[under]俯视图放在主视图正下方，[right]左视图放在正右方。[len]这样，上下两张一样长；[hei]左右两张一样高；[wid]剩下这两张，一样宽。[slide]把盒子加宽试试，它俩一起变，主视图不动。[say]这叫长对正，高平齐，宽相等。',
        draw(s) {
          const w = s.num(2, { min: 1, max: 3.6, step: 0.1, label: '盒子的宽', fmt: (v) => v.toFixed(1) });
          const sp = s.space({ at: [270, 330], scale: 72, yaw: 0.6, pitch: 0.5, dist: 400 });
          const u = 62;
          const [X, B] = [620, 280];
          const [X2, Y2] = [X + 4 * u + 84, B + 60];
          s.at(0);
          boxes(s, sp, () => [[0, 0, 0, 4, w.v, 3]], [2, 1.2, 1.5]).show(0.5);
          const rect = (x, y, a, b, c, t, below) => {
            const at = () => [x, y, (typeof a === 'function' ? a() : a) * u, (typeof b === 'function' ? b() : b) * u];
            return s.group(s.poly(() => { const [p, q, m, n] = at(); return [[p, q], [p + m, q], [p + m, q + n], [p, q + n]]; }, { c, fill: 0.25, w: 4 }), s.label(t, () => { const [p, q, m, n] = at(); return [p + m / 2, below ? q + n + 32 : q - 30]; }, { size: 38, c }));
          };
          const v1 = rect(X, B - 3 * u, 4, 3, 'pink', '主视图');
          const v2 = rect(X, Y2, 4, () => w.v, 'blue', '俯视图', true);
          const v3 = rect(X2, B - 3 * u, () => w.v, 3, 'green', '左视图');
          s.at(0.8);
          v1.show(0.4);
          s.at('under');
          v2.show(0.4);
          s.at('right');
          v3.show(0.4);
          s.at('len', 0.2);
          const ln = [X, X + 4 * u].map((x) => s.line([x, B - 3 * u], () => [x, Y2 + w.v * u], { c: 'gold', w: 4, dash: true }));
          s.group(ln).draw(0.8);
          s.label('长 4', [X + 2 * u, (B + Y2) / 2], { size: 38, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.at('hei');
          const hn = [B - 3 * u, B].map((y) => s.line([X, y], () => [X2 + w.v * u, y], { c: 'violet', w: 4, dash: true }));
          s.group(hn).draw(0.8);
          s.label('高 3', [X - 48, B - 1.5 * u], { size: 38, c: 'violet' }).show(0.4, { delay: 0.5 });
          s.at('wid');
          const wf = () => `宽 ${+w.v.toFixed(1)}`;
          const e1 = s.line([X + 4 * u, Y2], () => [X + 4 * u, Y2 + w.v * u], { c: 'orange', w: 10 });
          const e2 = s.line([X2, B], () => [X2 + w.v * u, B], { c: 'orange', w: 10 });
          s.group(e1, e2).draw(0.6, { gap: 0.5 });
          s.label(wf, () => [X + 4 * u + 64, Y2 + (w.v * u) / 2 + 12], { size: 38, c: 'orange' }).show(0.4, { delay: 0.3 });
          s.label(wf, () => [X2 + Math.max(50, (w.v * u) / 2), B + 34], { size: 38, c: 'orange' }).show(0.4, { delay: 0.8 });
          s.at('slide', 0.2);
          w.to(3.5, 1.8);
          s.wait(2.1);
          w.to(1.2, 1.8);
          s.at('say');
          w.to(2.4, 1.4);
          s.group(ln).pulse(0.8, { by: 1.8 });
          s.group(hn).pulse(0.8, { by: 1.8, delay: 1.1 });
          s.group(e1, e2).pulse(0.8, { by: 1.8, delay: 2.2 });
        },
        ask: { q: '一堆积木的主视图，从左到右高 3、2、1，一共 6 个小正方形。这堆积木一定是 6 块吗？', options: ['一定是 6 块', '不一定，可能更多'], answer: 1, why: '主视图只说了每一列有多高。前后一共有几排，它一个字也没说。' },
      },
      {
        title: '一张图说不清',
        say: '正面看是 3、2、1，[turn]转过来一看，后面还藏着呢。[plan]加上俯视图，知道这 5 格都有积木。[max]每格都堆到最高，要 11 块；[min]每列只留一摞最高的，其余只放 1 块，8 块就够。[same]从 8 块到 11 块，正面看上去一模一样。',
        draw(s) {
          const n = s.num(11, { min: 8, max: 11, step: 1, label: '积木块数', fmt: (v) => `${Math.round(v)} 块` });
          const rows = () => [[3, 2, 1], [[1, 1], [2, 1], [3, 1], [3, 2]][Math.round(n.v) - 8].concat(0)];
          const sp = s.space({ at: [350, 330], scale: 112, yaw: 0, pitch: 0, dist: 400 });
          s.at(0);
          boxes(s, sp, () => stack(rows()), [1.5, 1, 1.5]).show(0.5);
          const u = 58;
          cols(s, [3, 2, 1], 700, 262, u, 'pink').show(0.4, { delay: 0.6 });
          s.label('主视图', [787, 54], { size: 38, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('turn', -0.1);
          sp.yaw.to(0.75, 1.5);
          sp.pitch.to(0.62, 1.5);
          s.at('plan');
          const U = 92;
          const [x0, y0] = [660, 350];
          plan(s, [[1, 1, 1], [1, 1, 0]], x0, y0, U, 'blue').show(0.4);
          s.label('俯视图', [x0 + 1.5 * U, y0 + 2 * U + 34], { size: 38, c: 'blue' }).show();
          s.at('max', 0.3);
          [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]].map(([x, i]) => s.label(() => String(rows()[i][x]), [x0 + (x + 0.5) * U, y0 + (i + 0.5) * U], { size: 52, c: i ? 'gold' : 'ink' }).pop(0.3, { delay: 0.12 * (x + 3 * i) }));
          const tot = s.label(() => `**${Math.round(n.v)}** 块`, [1110, 330], { size: 84, c: 'gold' });
          tot.show(0.4, { delay: 0.8 });
          s.label(() => (Math.round(n.v) === 11 ? '最多' : Math.round(n.v) === 8 ? '最少' : '也行'), [1110, 230], { size: 50, c: 'gold' }).show(0.4, { delay: 0.8 });
          s.at('min', 0.4);
          n.to(8, 2.4, { ease: 'lin' });
          s.at('same', -0.3);
          sp.yaw.to(0, 1.2);
          sp.pitch.to(0, 1.2);
          s.at('same', 1);
          n.to(11, 1.8, { ease: 'lin' });
          s.wait(2.2);
          sp.yaw.to(0.75, 1.3);
          sp.pitch.to(0.62, 1.3);
        },
      },
      {
        title: '那块木头',
        say: '回到三个洞。要找的木头，正面看是方，上面看是圆，左面看是三角。[cyl]先拿个圆柱：方的有了，圆的也有了，[no]可左面看，还是方的。[shave]那就从顶上的直径开始，往前后两边斜着削。[ok]方还是方，圆还是圆，左面成了三角形！[turn]就是它。[fin]只看一面会受骗，三面合起来，才看得全。',
        draw(s) {
          const q = s.num(0, { min: 0, max: 1, step: 0.01, label: '削掉多少', fmt: (v) => `${Math.round(v * 100)}%` });
          const sp = s.space({ at: [370, 330], scale: 158, yaw: 0.6, pitch: 0.5, dist: 400 });
          const r = 78;
          const [P1, P2, P3] = [[900, 125], [900, 325], [900, 525]];
          s.at(0);
          const holes = [s.poly(sq(P1, r), { c: 'pink', w: 6 }), s.circle(P2, r, { c: 'blue', w: 6 }), s.poly(tri(P3, r), { c: 'green', w: 6 })];
          s.group(holes).draw(0.5, { gap: 0.2 });
          const nm = [['正面看', P1, 'pink'], ['上面看', P2, 'blue'], ['左面看', P3, 'green']].map(([t, p, c]) => s.label(t, [p[0] + 190, p[1]], { size: 44, c }));
          s.group(nm).show(0.4, { gap: 0.6, delay: 1.2 });
          const who = s.label('?', [370, 330], { size: 200, c: 'orange' });
          s.at(0.3);
          who.pop();
          who.pulse(1, { by: 1.15, delay: 1.6 });
          who.pulse(1, { by: 1.15, delay: 3.4 });
          s.at('cyl', -0.4);
          who.hide(0.3);
          s.at('cyl', -0.3);
          const wood = peg(s, sp, q);
          wood.show(0.4);
          const see = [
            s.poly(sq(P1, r - 5), { c: 'orange', fill: 0.5, w: 0 }),
            s.circle(P2, r - 5, { c: 'orange', fill: 0.5, w: 0 }),
            s.poly(() => {
              const t = (1 - q.v) * r;
              const [x, y] = P3;
              return [[x - t, y - r], [x + t, y - r], [x + r, y + r], [x - r, y + r]];
            }, { c: 'orange', fill: 0.5, w: 0 }),
          ];
          s.at('cyl', 0.6);
          sp.yaw.to(0, 0.8);
          sp.pitch.to(0, 0.8);
          see[0].show(0.4, { delay: 0.8 });
          s.at('cyl', 2.3);
          sp.pitch.to(PI / 2, 0.8);
          see[1].show(0.4, { delay: 0.8 });
          s.at('no', -0.1);
          sp.pitch.to(0, 0.8);
          sp.yaw.to(PI / 2, 0.8);
          see[2].show(0.4, { delay: 0.8 });
          holes[2].pulse(0.9, { by: 2, delay: 1.2 });
          s.at('shave', -0.2);
          sp.yaw.to(0.95, 1);
          sp.pitch.to(0.42, 1);
          s.at('shave', 1);
          q.to(1, 3);
          s.at('ok', 0.1);
          sp.yaw.to(0, 0.9);
          sp.pitch.to(0, 0.9);
          s.group(holes[0]).pulse(0.8, { by: 1.8, delay: 0.6 });
          s.at('ok', 1.6);
          sp.pitch.to(PI / 2, 0.8);
          s.group(holes[1]).pulse(0.8, { by: 1.8, delay: 0.5 });
          s.at('ok', 2.8);
          sp.pitch.to(0, 0.8);
          sp.yaw.to(PI / 2, 0.8);
          s.group(holes[2]).pulse(0.8, { by: 1.8, delay: 0.6 });
          s.at('turn', 0.1);
          sp.pitch.to(0.5, 1);
          sp.yaw.to(0.6, 1.4);
          s.at('fin');
          sp.yaw.to(-0.6, 3.2);
          s.wait(3.3);
          sp.yaw.to(0.6, 2.4);
        },
      },
    ],
  };
};
