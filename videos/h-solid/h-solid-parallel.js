// 空间中的平行
// 核心画面：翻动的书页，外边始终平行于贴在桌上的书脊，两头离桌面永远一样高；从正上方看，它却跟桌上的铅笔交叉
export default ({ PI, TAU, range, lerp, clamp }) => {
  // ── 三维小工具：面会挡住后面的线，挡住的部分自动画成虚线，镜头转到哪里都对 ──
  const val = (f) => (typeof f === 'function' ? f() : f);
  const add = (a, b, k = 1) => a.map((v, i) => v + k * b[i]);
  const sub = (a, b) => add(a, b, -1);
  const mul = (a, k) => a.map((v) => v * k);
  const mid = (a, b, k = 0.5) => add(a, sub(b, a), k);
  const dot = (a, b) => a.reduce((t, v, i) => t + v * b[i], 0);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => Math.hypot(...a);
  const unit = (a) => mul(a, 1 / (norm(a) || 1));
  const rad = (d) => (d * PI) / 180;
  /** 两个向量的夹角，单位是度 */
  const between = (a, b) => (Math.acos(clamp(dot(a, b) / (norm(a) * norm(b) || 1), -1, 1)) * 180) / PI;
  /** 顺着 v 的方向看过去，镜头要转到的两个角 */
  const along = (v) => [Math.atan2(v[0], v[1]), -Math.asin(v[2] / norm(v))];
  /** 点 p 绕过 o、方向是 u 的轴转 t */
  const spin = (p, o, u, t) => {
    const [q, k] = [sub(p, o), unit(u)];
    const [c, n] = [Math.cos(t), Math.sin(t)];
    const [w, d] = [cross(k, q), dot(k, q)];
    return o.map((v, i) => v + q[i] * c + w[i] * n + k[i] * d * (1 - c));
  };
  const room = (s, o) => {
    const sp = s.space({ dist: 400, ...o });
    const walls = [];
    const rgba = (x, al) => `rgba(${x.g('c').map(Math.round).join(',')},${al.toFixed(3)})`;
    const trace = (ctx, q, close) => {
      ctx.beginPath();
      q.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p[0], p[1]));
      if (close) ctx.closePath();
    };
    const inside = (x, y, Q) => Q.reduce((odd, [ax, ay], i) => {
      const [bx, by] = Q[(i + 1) % Q.length];
      return ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax) ? !odd : odd;
    }, false);
    /** 这一刻的所有面 → 判断某一点有没有被挡住 */
    const seer = (skip = []) => {
      const W3 = walls.filter((w) => w.on() > 0.3 && !skip.includes(w.id)).flatMap((w) => w.polys().map((Q) => {
        const V = Q.map((q) => sp.view(q));
        const n = unit(cross(sub(V[1], V[0]), sub(V[2], V[0])));
        return { V, n, k: dot(n, V[0]) };
      })).filter((w) => Math.abs(w.n[2]) > 0.02);
      return ([x, y, d]) => W3.some((w) => (w.k - w.n[0] * x - w.n[1] * y) / w.n[2] < d - 0.03 && inside(x, y, w.V));
    };
    /** 一批折线。skip 是不挡它的面，over 表示永远在最前面 */
    const wire = (lists, o = {}) => {
      const x = s.custom((ctx, { a, p }) => {
        const hid = o.over ? () => false : seer(o.skip);
        const w = (o.w ?? 5) * x.g('k');
        ctx.lineJoin = 'round';
        const stroke = (S, h) => {
          trace(ctx, S.map((z) => z.q));
          ctx.lineCap = h || o.dash ? 'butt' : 'round';
          if (!h && !o.dash && o.glow !== 0) {
            ctx.strokeStyle = rgba(x, a * 0.14);
            ctx.lineWidth = w * 3.4;
            ctx.stroke();
          }
          ctx.setLineDash(h ? [w * 1.6 + 3, w * 1.4 + 4] : o.dash ? [w * 2.4, w * 2.2] : []);
          ctx.strokeStyle = rgba(x, a * (h ? (o.ghost ?? 0.5) : (o.a ?? 1)));
          ctx.lineWidth = h ? w * 0.72 : w;
          ctx.stroke();
          ctx.setLineDash([]);
        };
        for (const L of val(lists)) {
          const Q = L.map(val);
          const n = Math.max(1, Math.round((o.n ?? 72) / (Q.length - 1)));
          const all = [Q[0]];
          for (let i = 0; i + 1 < Q.length; i++) for (let j = 1; j <= n; j++) all.push(mid(Q[i], Q[i + 1], j / n));
          const end = (all.length - 1) * p;
          const m = Math.floor(end);
          const cut = all.slice(0, m + 1);
          if (m < all.length - 1 && end > m) cut.push(mid(all[m], all[m + 1], end - m));
          if (cut.length < 2) continue;
          const S = cut.map((q) => ({ q: sp.P(q), h: hid(sp.view(q)) }));
          for (let i = 0; i < S.length - 1;) {
            const h = S[i].h && S[i + 1].h;
            let j = i + 1;
            while (j < S.length - 1 && (S[j].h && S[j + 1].h) === h) j++;
            stroke(S.slice(i, j + 1), h);
            i = j;
          }
          if (o.head) {
            const [t, b] = [S[S.length - 1].q, S[0].q];
            const l = Math.hypot(t[0] - b[0], t[1] - b[1]);
            const g = Math.atan2(t[1] - b[1], t[0] - b[0]);
            const z = Math.min(10 + w * 2.6, l);
            trace(ctx, [[t[0] + Math.cos(g) * w * 0.6, t[1] + Math.sin(g) * w * 0.6], ...[-0.42, 0.42].map((d) => [t[0] - z * Math.cos(g + d), t[1] - z * Math.sin(g + d)])], true);
            ctx.fillStyle = rgba(x, a);
            ctx.fill();
          }
        }
      }, { c: o.c ?? 'ink' });
      return x;
    };
    const line = (a, b, o) => wire(() => [[val(a), val(b)]], o);
    const arrow = (a, b, o) => line(a, b, { head: true, w: 7, ...o });
    /** 半透明的一片平面；w 是边框的粗细，wall:false 表示不挡线 */
    const face = (pts, o = {}) => {
      const x = s.custom((ctx, { a }) => {
        trace(ctx, val(pts).map((q) => sp.P(val(q))), true);
        if (o.solid) {
          ctx.fillStyle = `rgba(5,6,15,${a * o.solid})`;
          ctx.fill();
        }
        ctx.fillStyle = rgba(x, a * val(o.fill ?? 0.16));
        ctx.fill();
      }, { c: o.c ?? 'blue' });
      x.id = x;
      if (o.wall !== false) walls.push({ id: x, on: () => x.g('o'), polys: () => [val(pts).map(val)] });
      if (o.w) x.kids.push((x.rim = wire(() => { const q = val(pts).map(val); return [[...q, q[0]]]; }, { c: o.c ?? 'blue', w: o.w, glow: 0, a: o.edge ?? 0.8, skip: [x] })));
      return x;
    };
    /** 不透明的实物：faces 给出 [{ q: 顶点, c: 颜色, f: 浓淡 }]，自动按远近排序 */
    const block = (faces, o = {}) => {
      const x = s.custom((ctx, { a, c }) => {
        const F = val(faces).map((f) => ({ ...f, d: f.q.reduce((t, q) => t + sp.view(q)[2], 0) / f.q.length })).sort((m, n) => n.d - m.d);
        ctx.lineJoin = 'round';
        for (const f of F) {
          trace(ctx, f.q.map((q) => sp.P(q)), true);
          ctx.fillStyle = `rgba(5,6,15,${a * (o.solid ?? 0.92)})`;
          ctx.fill();
          ctx.fillStyle = c(f.c ?? o.c ?? 'blue', f.f ?? 0.3);
          ctx.fill();
          ctx.strokeStyle = c(f.c ?? o.c ?? 'blue', o.edge ?? 0.9);
          ctx.lineWidth = o.w ?? 2.5;
          ctx.stroke();
        }
      });
      x.id = x;
      if (o.wall !== false) walls.push({ id: x, on: () => x.g('o'), polys: () => val(faces).map((f) => f.q) });
      return x;
    };
    /** 角 AOB：贴着那个平面画的一段弧，fill 是扇形的浓淡 */
    const arc = (A, O, B, o = {}) => {
      const pts = () => {
        const c = val(O);
        const u = unit(sub(val(A), c));
        const v0 = unit(sub(val(B), c));
        const t = Math.acos(clamp(dot(u, v0), -1, 1));
        const v = unit(sub(v0, mul(u, dot(u, v0))));
        const r = val(o.r ?? 0.6);
        return { c, r, u, v, t, at: (k, q = r) => add(add(c, u, q * Math.cos(k * t)), v, q * Math.sin(k * t)) };
      };
      const ring = () => { const g = pts(); return range(33).map((i) => g.at(i / 32)); };
      const x = wire(() => [ring()], { w: 5, over: true, ...o });
      if (o.fill) x.kids.push(face(() => [val(O), ...ring()], { c: o.c, fill: o.fill, wall: false }));
      if (o.label) x.kids.push((x.label = s.label(o.label, () => {
        const g = pts();
        const [p, q] = [sp.P(g.c), sp.P(g.at(0.5))];
        const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
        const k = 1 + (o.gap ?? 36) / Math.max(l, 14);
        return [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
      }, { size: 40, c: o.c, ...o.lab })));
      return x;
    };
    /** 直角标记，贴着那个平面画 */
    const square = (A, O, B, o = {}) => wire(() => {
      const c = val(O);
      const r = o.r ?? 0.32;
      const [u, v] = [A, B].map((q) => mul(unit(sub(val(q), c)), r));
      return [[add(c, u), add(add(c, u), v), add(c, v)]];
    }, { w: 4, over: true, glow: 0, n: 2, ...o });
    /** 点旁边的字：从 from 往外推 gap 个像素 */
    const tag = (text, p, o = {}) => {
      const { from = [0, 0, 0], gap = 32, off, ...rest } = o;
      return s.label(text, () => {
        const a = sp.P(val(p));
        if (off) return add(a.slice(0, 2), val(off));
        const b = sp.P(val(from));
        const k = gap / Math.max(Math.hypot(a[0] - b[0], a[1] - b[1]), gap * 0.8);
        return [a[0] + (a[0] - b[0]) * k, a[1] + (a[1] - b[1]) * k];
      }, { size: 38, ...rest });
    };
    const look = (yaw, pitch, d = 1.4, o) => {
      sp.yaw.to(yaw, d, o);
      sp.pitch.to(pitch, d, o);
    };
    return { sp, wire, line, arrow, face, block, arc, square, tag, look, P: (q) => sp.P(q), dot: (p, o) => sp.dot(p, o) };
  };
  /** 正方体（长方体）的 8 个顶点，按 A B C D A₁ B₁ C₁ D₁ 的次序；6 个面；12 条棱 */
  const FACES = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  const EDGES = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];

  // 书脊在 y 轴上，贴着桌面；书页绕它转，g 是翻起的角度
  const [PW, PL] = [2.5, 1.9];
  const TABLE = [[-3.9, -4.6, 0], [3.9, -4.6, 0], [3.9, 4.6, 0], [-3.9, 4.6, 0]];
  const leaf = (g, w, y) => [w * Math.cos(rad(g)), y, w * Math.sin(rad(g))];
  /** 桌子和摊开的书 */
  const desk = (R) => {
    const table = R.face(TABLE, { c: 'blue', fill: 0.16, w: 3 });
    const book = [-1, 1].map((k) => R.face([[0, -PL, 0], [k * PW, -PL, 0], [k * PW, PL, 0], [0, PL, 0]], { c: 'dim', fill: 0.28, w: 2.5, wall: false }));
    const text = R.wire([-1, 1].flatMap((k) => range(6).map((i) => [[k * 0.35, 1.45 - i * 0.56, 0], [k * 2.1, 1.45 - i * 0.56, 0]])), { c: 'dim', w: 2, glow: 0, a: 0.5 });
    return { table, book, text, all: [table, book, text].flat() };
  };
  const page = (R, g, o = {}) => R.face(() => [leaf(g.v, 0, -PL), leaf(g.v, PW, -PL), leaf(g.v, PW, PL), leaf(g.v, 0, PL)], { c: 'violet', fill: 0.34, w: 3.5, ...o });
  const f1 = (v) => (Math.abs(v) < 0.05 ? '0.0' : v.toFixed(1));

  return {
    scenes: [
      {
        title: '翻一页书',
        say: '桌上摊开一本书，[flip]翻动一页。盯住书页最外面的这条边，[edge]它悬在半空，一会儿高，一会儿低。[ext]把它往两头一直延长，延长到很远很远。[ask]它会不会碰到桌面？',
        draw(s) {
          const R = room(s, { at: [640, 380], scale: 88, yaw: 0.95, pitch: 0.42 });
          const D = desk(R);
          const g = s.num(8);
          s.at(0).group(D.all).show(0.4);
          const pg = page(R, g);
          pg.show(0.4, { delay: 0.3 });
          s.at('flip', -0.4);
          g.to(70, 1.6);
          s.at('flip', 1.5);
          const e = R.line(() => leaf(g.v, PW, -PL), () => leaf(g.v, PW, PL), { c: 'gold', w: 11 });
          e.draw(0.7);
          s.at('edge');
          g.to(130, 1.5);
          s.wait(1.6);
          g.to(40, 1.6);
          s.at('ext', -0.1);
          const L = s.num(PL);
          const far = R.line(() => leaf(g.v, PW, -L.v), () => leaf(g.v, PW, L.v), { c: 'gold', w: 6 });
          far.show(0.2);
          L.to(9.5, 1.8);
          s.wait(1.9);
          g.to(115, 2);
          s.at('ask', 0.1);
          g.to(35, 1.8);
          s.label('?', [1130, 140], { size: 170, c: 'gold' }).pop();
        },
        ask: { q: '书页的边往两头一直延长，会不会碰到桌面？', options: ['翻得低的时候，延长总会碰到', '翻到哪里都碰不到'], answer: 1, why: '它有时高有时低，可每一刻，整条线都是一样高的。为什么？看看书脊。' },
      },
      {
        title: '书脊在帮忙',
        say: '[spine]书脊贴在桌面上，书页的边始终跟它平行。[sheet]把这一页放大，两条线都在这张纸里；[meet]纸和桌面，只在书脊那里相接。[no]边要碰桌面，就只能碰在书脊上，可它俩平行，碰不上。[h]所以不管怎么翻，两头离桌面永远一样高。[rule]平面外的一条线，只要跟平面里的一条线平行，就跟整个平面平行。',
        draw(s) {
          const R = room(s, { at: [462, 385], scale: 72, yaw: 0.95, pitch: 0.4 });
          const D = desk(R);
          const g = s.num(35, { min: 15, max: 165, step: 1, label: '书页翻到', fmt: (v) => `${Math.round(v)}°` });
          const y0 = 4.4;
          const big = R.face(() => [leaf(g.v, 0, -4.6), leaf(g.v, 3.1, -4.6), leaf(g.v, 3.1, 4.6), leaf(g.v, 0, 4.6)], { c: 'violet', fill: 0.26, w: 3 });
          const pg = page(R, g);
          s.at(0).group(D.all, pg).show(0.3);
          const a = R.line(() => leaf(g.v, PW, -PL), () => leaf(g.v, PW, PL), { c: 'gold', w: 10 });
          a.show(0.3);
          s.at('spine', 0.1);
          const b = R.line([0, -PL, 0], [0, PL, 0], { c: 'green', w: 10, over: true });
          b.draw(0.8);
          g.to(120, 1.9, { delay: 0.8 });
          s.wait(2.8);
          g.to(60, 1.4);
          s.at('sheet', -0.1);
          s.group(D.book, D.text).dim(0.25);
          big.show(0.6);
          const L = s.num(PL);
          const a2 = R.line(() => leaf(g.v, PW, -L.v), () => leaf(g.v, PW, L.v), { c: 'gold', w: 7 });
          const b2 = R.line(() => [0, -L.v, 0], () => [0, L.v, 0], { c: 'green', w: 7, over: true });
          s.group(a2, b2).show(0.1);
          L.to(4.6, 1.2);
          const [ta, tb] = [R.tag('$a$', () => leaf(g.v, PW, -4.6), { off: [28, -32], c: 'gold', size: 46 }), R.tag('$b$', [0, -4.6, 0], { off: [26, 30], c: 'green', size: 46 })];
          s.group(ta, tb).show(0.4, { delay: 1 });
          s.at('meet', 0.1);
          b2.pulse(1, { by: 2.4 });
          b2.pulse(1, { by: 2.4, delay: 1.2 });
          s.at('no', 0.2);
          a2.pulse(1, { by: 1.8 });
          g.to(28, 2, { delay: 0.8 });
          s.at('h', -0.2);
          const drop = [-1, 1].map((k) => R.line(() => leaf(g.v, PW, k * y0), () => [PW * Math.cos(rad(g.v)), k * y0, 0], { c: 'pink', w: 6, dash: true, over: true, glow: 0 }));
          s.group(drop).draw(0.5);
          const hs = [-1, 1].map((k) => R.tag(() => `**${f1(PW * Math.sin(rad(g.v)))}**`, () => mid(leaf(g.v, PW, k * y0), [PW * Math.cos(rad(g.v)), k * y0, 0]), { off: [k > 0 ? -42 : 42, 0], c: 'pink', size: 42 }));
          s.group(hs).show(0.4, { delay: 0.3 });
          g.to(100, 2.2, { delay: 0.6 });
          s.at('rule', -0.1);
          s.tex('\\gold{a}\\parallel\\green{b}', [1060, 150], { size: 60 }).show();
          s.tex('\\green{b}\\subset\\blue{\\alpha},\\ \\gold{a}\\not\\subset\\blue{\\alpha}', [1060, 245], { size: 52 }).show(0.4, { delay: 0.8 });
          R.tag('$\\alpha$', [-2.9, -2.6, 0], { off: [0, 0], c: 'blue', size: 48 }).show();
          g.to(45, 2.2);
          const ok = s.tex('\\gold{a}\\parallel\\blue{\\alpha}', [1060, 380], { size: 72 });
          ok.pop(0.5, { delay: 3.4 });
          s.link([1060, 285], [1060, 335], { c: 'dim', w: 5 }).draw(0.4, { delay: 3 });
          s.wait(2.4);
          g.to(130, 2.6);
        },
      },
      {
        title: '别贪多',
        say: '跟桌面平行，是不是就跟桌上每条线都平行？[pen]在桌上放一支铅笔，随便转个方向。[top]从正上方看，它跟书页的边交叉了；[side]转回侧面，一条高，一条低，根本没碰着，这是异面。[one]只有铅笔摆得跟书脊同一个方向，才是平行。[many]桌上的线那么多，跟它平行的，只有朝着这一个方向的那些。',
        draw(s) {
          const R = room(s, { at: [440, 348], scale: 72, yaw: 0.95, pitch: 0.42 });
          const D = desk(R);
          const g = s.num(62);
          const q = s.num(40, { min: 0, max: 180, step: 1, label: '铅笔转到', fmt: (v) => `${Math.round(v)}°` });
          s.at(0).group(D.all).show(0.3);
          const grid = R.wire(range(9).map((i) => [[-3.6 + i * 0.9, -4.6, 0], [-3.6 + i * 0.9, 4.6, 0]]), { c: 'green', w: 4 });
          const c = [PW * Math.cos(rad(62)), 0, 0];
          const u = () => [Math.sin(rad(q.v)), Math.cos(rad(q.v)), 0];
          const pg = page(R, g, { fill: 0.2 });
          const pen = [R.line(() => add(c, u(), -1.9), () => add(c, u(), 1.5), { c: 'orange', w: 14, glow: 0, skip: [pg] }), R.line(() => add(c, u(), 1.5), () => add(c, u(), 1.95), { c: 'ink', w: 7, glow: 0, skip: [pg] })];
          pg.show(0.3);
          const a = R.line(leaf(62, PW, -4.2), leaf(62, PW, 4.2), { c: 'gold', w: 9 });
          const b = R.line([0, -PL, 0], [0, PL, 0], { c: 'green', w: 9 });
          a.show(0.3);
          s.at(1).group(b).show(0.4);
          a.pulse(0.8, { by: 1.6, delay: 0.6 });
          D.table.rim.pulse(0.9, { by: 2.2, delay: 1.6 });
          s.at('pen');
          s.group(pen).show(0.4);
          q.to(160, 1.3, { delay: 0.6 });
          s.wait(2);
          q.to(125, 0.9);
          const st = () => (q.v < 1 || q.v > 179 ? '平行' : '异面');
          const word = s.label(() => st(), [1070, 250], { size: 76, weight: 700, c: 'orange' });
          s.at('top', -0.1);
          R.look(PI / 2, PI / 2, 1.5);
          s.at('top', 1.7);
          const X = s.circle(() => R.P(c), 38, { c: 'ink', w: 5 });
          X.draw(0.5);
          s.at('side', -0.1);
          X.hide(0.3);
          R.look(1.25, 0.12, 1.6);
          s.at('side', 1.7);
          const gap = R.line(c, leaf(62, PW, 0), { c: 'pink', w: 6, dash: true, over: true });
          gap.draw(0.6);
          s.at('side', 3.4);
          word.show();
          s.label('不平行，也碰不着', [1070, 325], { size: 36, c: 'dim' }).show().hide(0.3, { delay: Math.max(1.4, s.marks.one - s.t - 0.2) });
          s.at('one', -0.1);
          gap.hide(0.3);
          R.look(0.95, 0.42, 1.2);
          q.to(0, 2);
          word.pulse(0.8, { by: 1.3, delay: 2.1 });
          s.at('many', 0.2);
          pg.dim(0.4);
          s.at('many', 1.6);
          grid.draw(1.4);
          s.wait(1.8);
          a.pulse(1, { by: 1.8 });
        },
      },
      {
        title: '一个方向不够',
        say: '两个平面什么时候平行？举起一张作业纸。[rule]上面的横线，条条都跟桌面平行。[slant]可这张纸，明明是斜的！[why]因为横线全朝一个方向，查再多条，也只查了一个方向。[cross]换一条跟它们相交的线，就露馅了：一头高，一头低。[flat]把纸放平，这条线两头也一样高了。[two]两条相交的线都平行于桌面，整张纸才平行于桌面。',
        draw(s) {
          const R = room(s, { at: [440, 405], scale: 80, yaw: 0.7, pitch: 0.34 });
          const t = s.num(26, { min: -34, max: 34, step: 1, label: '纸歪了多少', fmt: (v) => `${Math.round(v)}°` });
          const at = (x, y) => [x * Math.cos(rad(t.v)), y, 1.8 + x * Math.sin(rad(t.v))];
          const table = R.face(TABLE.map(([x, y]) => [x * 0.86, y * 0.8, 0]), { c: 'blue', fill: 0.16, w: 3 });
          s.at(0);
          table.show(0.3);
          const paper = R.face(() => [at(-2.4, -2.9), at(2.4, -2.9), at(2.4, 2.9), at(-2.4, 2.9)], { c: 'violet', fill: 0.24, w: 4 });
          paper.show(0.5, { delay: 0.2 });
          const X = range(9).map((i) => -2 + i * 0.5);
          const rows = X.map((x) => R.line(() => at(x, -2.9), () => at(x, 2.9), { c: 'gold', w: 4 }));
          s.at('rule');
          s.group(rows).draw(0.6, { gap: 0.12 });
          s.at('rule', 1.6);
          const foot = (p) => [p[0], p[1], 0];
          const drop = (p, c, off, size = 40) => [R.line(p, () => foot(p()), { c, w: 5, dash: true, over: true, glow: 0 }), R.tag(() => `**${f1(p()[2])}**`, () => mid(p(), foot(p())), { off, c, size })];
          const d1 = drop(() => at(2, -2.9), 'gold', [40, 0]);
          const d2 = drop(() => at(2, 2.9), 'gold', [40, 0]);
          d1[0].draw(0.4);
          d1[1].show(0.3);
          d2[0].draw(0.4, { delay: 0.5 });
          d2[1].show(0.3, { delay: 0.5 });
          s.at('slant', -0.1);
          R.look(0.12, 0.16, 1.4);
          paper.rim.pulse(1, { by: 2, delay: 1.2 });
          s.at('why', 0.2);
          s.group(d1, d2).hide(0.3);
          R.look(0.7, 0.34, 1.4);
          s.stagger(rows, 0.16, (x) => x.pulse(0.7, { by: 2 }));
          s.at('cross', -0.1);
          s.group(rows).dim(0.3);
          const [p, q] = [() => at(-2.2, 2.5), () => at(2.2, -2.5)];
          const k = R.line(p, q, { c: 'pink', w: 10 });
          k.draw(0.8);
          const e = [drop(p, 'pink', [-42, 0], 44), drop(q, 'pink', [42, 0], 44)];
          s.at('cross', 1.6);
          e.forEach(([l, n], i) => { l.draw(0.5, { delay: i * 0.6 }); n.show(0.4, { delay: i * 0.6 + 0.2 }); });
          s.at('cross', 1.4);
          const word = s.label(() => (Math.abs(t.v) < 0.7 ? '平行' : '不平行'), [1060, 200], { size: 72, weight: 700, c: 'violet' });
          word.show();
          s.at('flat', -0.1);
          t.to(0, 2);
          word.pulse(0.8, { by: 1.25, delay: 2 });
          s.at('two', -0.1);
          s.group(rows[4]).undim(0.4);
          rows[4].pulse(1, { by: 2.6 });
          k.pulse(1, { by: 1.6, delay: 0.8 });
          s.label('要查两个方向', [1060, 290], { size: 40, c: 'dim' }).show(0.4, { delay: 0.6 });
          R.look(1.1, 0.3, 3);
        },
      },
      {
        title: '把平行线找出来',
        say: '做题的时候，难就难在：平面里那条平行线，藏在哪儿？[pyr]四棱锥的底面是平行四边形，E 是 PD 的中点。[want]要证 PB 平行于平面 ACE。[o]连上另一条对角线，交点 O 是 BD 的中点。[oe]两个中点一连，OE 就是中位线，跟 PB 平行。[look]让镜头顺着 AC 看过去，平面缩成了一条线，[par]跟 PB 果然平行。',
        draw(s) {
          const R = room(s, { at: [470, 500], scale: 108, yaw: -0.15, pitch: 0.34 });
          const yaw = s.num(-0.15, { min: -1.1, max: 0.5, step: 0.01, label: '转动镜头', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          R.sp.yaw = yaw;
          const V = { A: [-1.5, 1.4, 0], B: [-2.4, -1.4, 0], C: [1.6, -1.4, 0], D: [2.5, 1.4, 0], P: [-0.7, 0.2, 3.7] };
          const { A, B, C, D, P } = V;
          const E = mid(P, D);
          const O = mid(B, D);
          s.at(0);
          const sides = [[A, B, C, D], [P, A, B], [P, B, C], [P, C, D], [P, D, A]].map((q) => R.face(q, { c: 'dim', fill: 0.05 }));
          s.group(sides).show(0.3);
          const edges = R.wire([[A, B], [B, C], [C, D], [D, A], [P, A], [P, B], [P, C], [P, D]], { c: 'dim', w: 4, glow: 0 });
          edges.draw(1.2);
          // 镜头压平以后 A、O、C 叠在一处，把三个字母错开
          const slide = (a, b) => () => { const k = clamp(1 - R.sp.pitch.v / 0.34); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };
          const off = { A: slide([-32, -8], [-46, 34]), B: [-32, 8], C: slide([8, 36], [46, 34]), D: [32, 8], P: [0, -34] };
          const tg = Object.entries(V).map(([n, p]) => R.tag(`$${n}$`, p, { off: off[n], size: 40 }));
          s.group(tg).show(0.4, { gap: 0.1, delay: 0.8 });
          yaw.to(-0.4, 3.4, { delay: 0.6 });
          s.at('pyr', 0.3);
          R.face([A, B, C, D], { c: 'blue', fill: 0.18, wall: false }).show(0.4).hide(0.4, { delay: 1.6 });
          s.at('pyr', 2.4);
          const pd = R.line(P, D, { c: 'ink', w: 5 });
          pd.draw(0.6);
          const de = R.dot(E, { c: 'pink', r: 12 });
          de.pop(0.4, { delay: 0.5 });
          R.tag('$E$', E, { off: [30, -20], c: 'pink', size: 40 }).show(0.4, { delay: 0.6 });
          s.at('want', -0.1);
          pd.hide(0.3);
          const cut = R.face([A, C, E], { c: 'violet', fill: 0.36, w: 5, wall: false });
          const pb = R.line(P, B, { c: 'gold', w: 10 });
          pb.draw(0.7);
          cut.show(0.5, { delay: 1 });
          s.at('o', -0.1);
          const bd = R.line(B, D, { c: 'blue', w: 6 });
          bd.draw(0.8);
          R.dot(O, { c: 'pink', r: 12 }).pop(0.4, { delay: 1 });
          R.tag('$O$', O, { off: slide([-6, 34], [0, 52]), c: 'pink', size: 40 }).show(0.4, { delay: 1.1 });
          s.at('oe', 0.4);
          const oe = R.line(O, E, { c: 'green', w: 10, skip: [cut] });
          oe.draw(0.8);
          pb.pulse(0.9, { by: 1.6, delay: 1.4 });
          oe.pulse(0.9, { by: 1.6, delay: 1.4 });
          s.tex('\\green{OE}\\parallel\\gold{PB}', [1040, 180], { size: 58 }).show(0.4, { delay: 1.4 });
          const [y1] = along(sub(A, C));
          s.at('look', -0.1);
          bd.dim(0.3);
          yaw.to(y1, 2);
          R.sp.pitch.to(0, 2);
          s.at('look', 2.3);
          cut.rim.pulse(0.9, { by: 2 });
          s.at('par');
          s.label('$\\gold{PB}\\parallel$ 平面 $\\violet{ACE}$', [1040, 290], { size: 48 }).show();
          s.wait(1);
          yaw.to(-0.3, 2);
          R.sp.pitch.to(0.34, 2);
        },
      },
      {
        title: '不用走到天边',
        say: '再翻一次书。线和面会不会相交，不用追到天边去看，[fin]在面里找到一条平行线，就够了。',
        draw(s) {
          const R = room(s, { at: [640, 390], scale: 88, yaw: 0.95, pitch: 0.42 });
          const D = desk(R);
          const g = s.num(20);
          s.at(0).group(D.all).show(0.3);
          const pg = page(R, g);
          const e = R.line(() => leaf(g.v, PW, -9), () => leaf(g.v, PW, 9), { c: 'gold', w: 7 });
          s.group(pg, e).show(0.3);
          s.at(0.4);
          g.to(150, 3.4);
          R.sp.yaw.to(0.6, 4);
          const b = R.line([0, -4.6, 0], [0, 4.6, 0], { c: 'green', w: 9, over: true });
          s.at('fin', -0.2);
          b.draw(0.9);
          g.to(60, 2.8);
          R.sp.yaw.to(0.95, 3);
        },
      },
    ],
  };
};
