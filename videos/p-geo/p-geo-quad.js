// 四边形的认识
// 核心画面：四根小棒钉成的长方形框，一推就歪成平行四边形，边没变，角和高变了；再一条条加条件，变成长方形、正方形
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  /** 伸缩门：每根铁条的长短不变，只有角度在变 */
  const gate = (s, th, X, Y, l = 118, N = 8) => {
    const P = (i, j) => [X + i * l * Math.cos(rad(th.v)), Y - j * l * Math.sin(rad(th.v))];
    const rods = [];
    for (let i = -1; i < N; i++) {
      const [a, b] = [[i, 0], [i + 2, 2]].map((p) => p);
      const from = a[0] < 0 ? [0, 1] : a;
      const to = b[0] > N ? [N, 1] : b;
      rods.push([from, to], [[N - from[0], from[1]], [N - to[0], to[1]]]);
    }
    const bars = rods.map(([p, q]) => s.line(() => P(...p), () => P(...q), { c: 'blue', w: 9 }));
    const pins = range(0, N + 1).flatMap((i) => range(3).filter((j) => (i + j) % 2 === 0).map((j) => s.dot(() => P(i, j), { c: 'ink', r: 6 })));
    return { P, bars, pins, N };
  };
  return {
    scenes: [
      {
        title: '会伸缩的门',
        say: '小区门口的伸缩门，[open]一拉，变长了，把路拦住；[close]一推，又缩回去，让车通过。[in]可是铁条又硬又直，不是橡皮筋。[q]这扇门，是怎么变长的呢？',
        draw(s) {
          const th = s.num(74);
          const Y = 500;
          s.at(0);
          const road = s.line([40, Y + 26], [1240, Y + 26], { c: 'dim', w: 5 });
          const post = s.rect(96, 200, 44, 326, { c: 'dim', fill: 0.25, w: 4 });
          const g = gate(s, th, 150, Y, 132);
          const end = s.poly(() => { const [x] = g.P(g.N, 0); return [[x + 4, Y - 290], [x + 30, Y - 290], [x + 30, Y + 12], [x + 4, Y + 12]]; }, { c: 'dim', fill: 0.25, w: 4 });
          const wheel = s.dot(() => [g.P(g.N, 0)[0] + 17, Y + 14], { c: 'dim', r: 12 });
          s.group(road, post, g.bars, g.pins, end, wheel).show(0.4);
          const car = s.icon('🚗', [1330, Y - 26], { size: 130 });
          s.at('open', -0.2);
          th.to(27, 1.8);
          s.at('close', -0.1);
          th.to(74, 1.6);
          s.at('close', 0.9).group(car).show(0.1);
          car.to([860, Y - 26], 1.6);
          s.at('in').group(g.bars).pulse(0.8, { by: 1.6, gap: 0.03 });
          s.at('in', 1.6).group(car).hide(0.4);
          s.at('q', -0.4);
          th.to(27, 2.6);
        },
        ask: { q: '门变长的时候，每根铁条也变长了吗？', options: ['变长了一点点', '一根也没变长'], answer: 1, why: '铁条的长短没变，变的是它们之间的角度。拆一个格子下来，看得更清楚。' },
      },
      {
        title: '一推就歪',
        say: '四根小棒，钉成一个长方形的框。[push]轻轻一推，歪成了平行四边形！[no]四条边没变，还是 8、5、8、5，对边还是一样长。[ang]变的是角，不再是直角；[h]框也变矮了，高变短了。[tri]三角形推不动，四边形一推就歪，伸缩门靠的就是这个本事。',
        draw(s) {
          const U = 62;
          const O = [110, 510];
          const th = s.num(90, { min: 25, max: 90, step: 1, label: '推一推', fmt: (v) => `${Math.round(v)}°` });
          const p = (i, j) => () => [O[0] + i * 8 * U + j * 5 * U * Math.cos(rad(th.v)), O[1] - j * 5 * U * Math.sin(rad(th.v))];
          const c4 = [p(0, 0), p(1, 0), p(1, 1), p(0, 1)];
          const ghost = s.poly([p(0, 0)(), p(1, 0)(), [O[0] + 8 * U, O[1] - 5 * U], [O[0], O[1] - 5 * U]], { c: 'faint', w: 4, dash: true });
          const H = s.line(p(0, 1), () => [p(0, 1)()[0], O[1]], { c: 'green', w: 7, dash: true });
          const bars = [s.line(c4[0], c4[1], { c: 'gold', w: 16 }), s.line(c4[1], c4[2], { c: 'blue', w: 16 }), s.line(c4[2], c4[3], { c: 'gold', w: 16 }), s.line(c4[3], c4[0], { c: 'blue', w: 16 })];
          const pins = c4.map((q) => s.dot(q, { c: 'ink', r: 11 }));
          s.at(0).group(bars).draw(0.4, { gap: 0.25 });
          s.at(1.2).group(pins).pop(0.3, { gap: 0.08 });
          const mid = (a, b, dx, dy) => () => { const [m, n] = [a(), b()]; return [(m[0] + n[0]) / 2 + dx, (m[1] + n[1]) / 2 + dy]; };
          s.at('push', -0.1).group(ghost).show(0.3);
          th.to(50, 1.8);
          const edge = [s.label('8', mid(c4[0], c4[1], 0, 46), { size: 48, c: 'gold' }), s.label('8', mid(c4[2], c4[3], 0, -44), { size: 48, c: 'gold' }), s.label('5', mid(c4[1], c4[2], 44, 24), { size: 48, c: 'blue' }), s.label('5', mid(c4[3], c4[0], -44, -24), { size: 48, c: 'blue' })];
          s.at('no').group(edge).pop(0.4, { gap: 0.25 });
          s.at('no', 1.2).group(bars).pulse(0.8, { by: 1.5, gap: 0.12 });
          const arc = s.angle(c4[1], c4[0], c4[3], { r: 66, c: 'pink', w: 6, fill: 0.3 });
          s.at('ang').group(arc).show();
          s.label(() => `角 $${Math.round(th.v)}^\\circ$`, [1075, 250], { size: 62, c: 'pink' }).show();
          th.to(35, 1.6);
          s.at('h').group(H).show();
          s.label(() => `高 ${(5 * Math.sin(rad(th.v))).toFixed(1)}`, [1075, 370], { size: 62, c: 'green' }).show();
          H.pulse(0.8, { by: 1.8, delay: 0.3 });
          s.at('tri', 0.6);
          th.to(75, 1.2);
          th.to(30, 1.4, { delay: 1.3 });
          th.to(55, 1.4, { delay: 2.8 });
        },
      },
      {
        title: '看看对边',
        say: '给四边形分家，只看一件事：面对面的两条边，平行不平行。[two]左边这个，两组对边都平行，[ext]延长多远也碰不上，它叫平行四边形。[one]右边这个，上下两条平行，[meet]左右两条一延长，碰上了！只有一组对边平行，它叫梯形。',
        draw(s) {
          const grow = (a, b, k) => [[a[0] - (b[0] - a[0]) * k, a[1] - (b[1] - a[1]) * k], [b[0] + (b[0] - a[0]) * k, b[1] + (b[1] - a[1]) * k]];
          const L = [[170, 440], [420, 440], [510, 250], [260, 250]];
          const R = [[770, 440], [1150, 440], [1050, 290], [870, 290]];
          const side = (q, c, i) => s.line(q[i], q[(i + 1) % 4], { c, w: 9 });
          const l = [side(L, 'gold', 0), side(L, 'blue', 1), side(L, 'gold', 2), side(L, 'blue', 3)];
          const r = [side(R, 'gold', 0), side(R, 'red', 1), side(R, 'gold', 2), side(R, 'red', 3)];
          const fl = [s.poly(L, { c: 'ink', w: 0, fill: 0.08 }), s.poly(R, { c: 'ink', w: 0, fill: 0.08 })];
          s.at(0.1).group(fl[0], l).show(0.4);
          s.at(0.7).group(fl[1], r).show(0.4);
          s.at(2.4).group(l[0], l[2], r[0], r[2]).pulse(0.8, { by: 1.8 });
          s.at(3.3).group(l[1], l[3], r[1], r[3]).pulse(0.8, { by: 1.8 });
          s.at('two').group(l[0], l[2]).signal(1, { c: 'ink' });
          s.at('two', 1).group(l[1], l[3]).signal(1, { c: 'ink' });
          s.at('ext');
          const e1 = [[0, 1], [3, 2], [1, 2], [0, 3]].map(([a, b], i) => s.line(...grow(L[a], L[b], i < 2 ? 0.5 : 0.6), { c: i < 2 ? 'gold' : 'blue', w: 4, dash: true }));
          s.group(e1).draw(1.1);
          s.at('ext', 1.5).group(s.label('平行四边形', [340, 590], { size: 54 })).pop();
          s.at('one').group(r[0], r[2]).signal(1, { c: 'ink' });
          const top = [960, 155];
          const e2 = [s.line(R[3], top, { c: 'red', w: 4, dash: true }), s.line(R[2], top, { c: 'red', w: 4, dash: true })];
          s.at('meet', -0.2).group(e2).draw(1.2);
          const x = s.dot(top, { c: 'red', r: 15 });
          s.at('meet', 1).group(x).pop();
          x.pulse(0.8, { by: 1.6, delay: 0.3 });
          s.label('碰上了', top, { size: 44, c: 'red', dir: 'up', gap: 24 }).show(0.4, { delay: 0.2 });
          s.at('meet', 3.2).group(s.label('梯形', [960, 590], { size: 54 })).pop();
        },
      },
      {
        title: '一条条加条件',
        say: '平行四边形，再加点要求呢？[right]把角摆正，四个角都是直角，它就成了长方形。[eq]再把边拉齐，四条边一样长，它就成了正方形！[list]你看，条件一条一条往上加，图形就越来越规矩。',
        draw(s) {
          const th = s.num(58, { min: 50, max: 90, step: 1, label: '摆正角', fmt: (v) => `${Math.round(v)}°` });
          const a = s.num(480);
          const b = 300;
          const O = () => [370 - (a.v + b * Math.cos(rad(th.v))) / 2, 500];
          const P = (i, j) => () => { const o = O(); return [o[0] + i * a.v + j * b * Math.cos(rad(th.v)), o[1] - j * b * Math.sin(rad(th.v))]; };
          const q = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
          const sq = () => Math.abs(th.v - 90) < 0.5;
          const eq = () => Math.abs(a.v - b) < 0.5;
          const f = s.poly(q, { c: 'gold', w: 10, fill: 0.2 });
          const corner = s.custom((ctx, { c }) => {
            if (!sq()) return;
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 5;
            for (const [i, [dx, dy]] of [[1, -1], [-1, -1], [-1, 1], [1, 1]].entries()) {
              const [x, y] = q[i]();
              ctx.strokeRect(Math.min(x, x + dx * 34), Math.min(y, y + dy * 34), 34, 34);
            }
          });
          const ticks = s.custom((ctx, { c }) => {
            if (!eq()) return;
            ctx.strokeStyle = c('pink');
            ctx.lineWidth = 6;
            for (const i of range(4)) {
              const [m, n] = [q[i](), q[(i + 1) % 4]()];
              const L = Math.hypot(n[0] - m[0], n[1] - m[1]);
              const [nx, ny] = [-(n[1] - m[1]) / L, (n[0] - m[0]) / L];
              const [x, y] = [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2];
              ctx.beginPath();
              ctx.moveTo(x - nx * 17, y - ny * 17);
              ctx.lineTo(x + nx * 17, y + ny * 17);
              ctx.stroke();
            }
          });
          const name = s.label(() => (sq() && eq() ? '正方形' : sq() ? '长方形' : eq() ? '菱形' : '平行四边形'), [370, 105], { size: 72, c: 'gold' });
          const need = [['两组对边平行', () => true, 'gold'], ['四个角都是直角', sq, 'green'], ['四条边一样长', eq, 'pink']];
          const list = s.custom((ctx, { c }) => {
            ctx.textBaseline = 'middle';
            need.forEach(([t, on, col], i) => {
              const y = 240 + i * 110;
              const hot = on();
              ctx.fillStyle = c(hot ? col : 'faint', hot ? 0.2 : 0.12);
              ctx.beginPath();
              ctx.roundRect(790, y - 42, 420, 84, 14);
              ctx.fill();
              ctx.fillStyle = c(hot ? col : 'dim', hot ? 1 : 0.45);
              ctx.font = '600 42px "PingFang SC", sans-serif';
              ctx.fillText(hot ? '✓' : '·', 816, y);
              ctx.fillText(t, 872, y);
            });
          });
          s.at(0).group(f).show(0.4);
          s.at(0.2).group(name, list).show(0.4);
          s.group(corner, ticks).show(0.1);
          s.at(1.4).group(f).pulse(0.7);
          s.at('right');
          th.to(90, 1.8);
          s.at('right', 2.6).group(f).pulse(0.8, { by: 1.4 });
          s.at('eq');
          a.to(b, 1.8);
          s.at('eq', 2.6).group(f).pulse(0.8, { by: 1.4 });
          s.at('list');
          th.to(66, 1);
          th.to(90, 1.2, { delay: 1.4 });
          a.to(440, 1, { delay: 0 });
          a.to(b, 1.2, { delay: 2.8 });
        },
        ask: { q: '有人说：“正方形是长方形。”这句话对吗？', options: ['不对，它们是两种图形', '对'], answer: 1, why: '长方形只要求四个角都是直角，正方形做到了，还多做到一件事：四条边一样长。它是特别的长方形。' },
      },
      {
        title: '梯形的上底挪一挪',
        say: '再看梯形。平行的两条边叫底，[top]短的是上底，[bot]长的是下底，[leg]另外两条叫腰。[mv]让上底左右挪一挪：[iso]挪到正中间，两条腰一样长，叫等腰梯形；[rt]挪到边上，一条腰站直了，叫直角梯形。',
        draw(s) {
          const o = s.num(190, { min: 0, max: 280, step: 10, label: '挪动上底', fmt: () => '' });
          const X = 330;
          const [yb, yt] = [500, 220];
          const [wb, wt] = [580, 300];
          const p = [() => [X, yb], () => [X + wb, yb], () => [X + o.v + wt, yt], () => [X + o.v, yt]];
          const f = s.poly(p, { c: 'ink', w: 0, fill: 0.1 });
          const bot = s.line(p[0], p[1], { c: 'gold', w: 11 });
          const top = s.line(p[3], p[2], { c: 'gold', w: 11 });
          const legs = [s.line(p[0], p[3], { c: 'blue', w: 11 }), s.line(p[1], p[2], { c: 'blue', w: 11 })];
          s.at(0).group(f, legs).show(0.4);
          s.at(0.3).group(bot, top).draw(0.8);
          s.at('top').group(s.label('上底', () => [X + o.v + wt / 2, yt], { size: 46, c: 'gold', dir: 'up' })).pop();
          top.pulse(0.7, { by: 1.6 });
          s.at('bot').group(s.label('下底', [X + wb / 2, yb], { size: 46, c: 'gold', dir: 'down' })).pop();
          bot.pulse(0.7, { by: 1.6 });
          s.at('leg').group(s.label('腰', () => [X + o.v / 2 - 42 - o.v * 0.12, (yb + yt) / 2 - 8], { size: 46, c: 'blue' }), s.label('腰', () => [X + (wb + o.v + wt) / 2 + 42 + (280 - o.v) * 0.12, (yb + yt) / 2 - 8], { size: 46, c: 'blue' })).pop(0.4, { gap: 0.2 });
          s.group(legs).pulse(0.7, { by: 1.6 });
          const near = (v) => Math.abs(o.v - v) < 0.6;
          const corner = s.custom((ctx, { c }) => {
            const k = near(0) ? [X, 1] : near(280) ? [X + wb, -1] : null;
            if (!k) return;
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 5;
            ctx.strokeRect(k[1] > 0 ? k[0] : k[0] - 36, yb - 36, 36, 36);
            ctx.strokeRect(k[1] > 0 ? k[0] : k[0] - 36, yt, 36, 36);
          });
          corner.show(0.1);
          s.label(() => (near(140) ? '等腰梯形' : near(0) || near(280) ? '直角梯形' : '梯形'), [620, 80], { size: 68, c: 'green' }).show();
          s.at('mv');
          o.to(240, 1);
          o.to(60, 1.4, { delay: 1 });
          s.at('iso');
          o.to(140, 1);
          s.at('iso', 1.2).group(legs).pulse(0.9, { by: 1.6 });
          s.at('rt');
          o.to(0, 1.3);
          s.at('rt', 1.6).group(legs[0]).pulse(0.9, { by: 1.6 });
        },
      },
      {
        title: '分房子',
        say: '最后给它们分房子。[all]四条边围成的，都住四边形大院。[p]这一间，住两组对边平行的；[r]里面的套间，还要四个角是直角；[s]最里面一间，还要四条边一样长。[t]梯形，单独住隔壁。[rule]所以正方形也是长方形，也是平行四边形；[back]反过来说，就不一定了。',
        draw(s) {
          const room = (x, y, w, h, c) => s.rect(x, y, w, h, { c, w: 5, fill: 0.07 });
          const R = [room(50, 40, 1180, 590, 'dim'), room(80, 115, 780, 495, 'gold'), room(335, 195, 505, 395, 'green'), room(600, 275, 220, 295, 'pink'), room(890, 115, 310, 495, 'blue')];
          const T = [
            s.label('四边形', [640, 78], { size: 42, c: 'dim' }), s.label('平行四边形', [205, 155], { size: 42, c: 'gold' }),
            s.label('长方形', [425, 235], { size: 42, c: 'green' }), s.label('正方形', [710, 315], { size: 42, c: 'pink' }), s.label('梯形', [1045, 160], { size: 42, c: 'blue' }),
          ];
          const G = [
            s.poly([[110, 440], [240, 440], [305, 320], [175, 320]], { c: 'gold', w: 6, fill: 0.35 }),
            s.poly([[365, 470], [570, 470], [570, 350], [365, 350]], { c: 'green', w: 6, fill: 0.35 }),
            s.poly([[645, 510], [775, 510], [775, 380], [645, 380]], { c: 'pink', w: 6, fill: 0.35 }),
            s.poly([[935, 440], [1155, 440], [1105, 310], [985, 310]], { c: 'blue', w: 6, fill: 0.35 }),
          ];
          s.at(0.1).group(G).pop(0.4, { gap: 0.2 });
          const put = (i) => { R[i].draw(0.8); T[i].show(0.4, { delay: 0.3 }); };
          s.at('all');
          put(0);
          s.at('p');
          put(1);
          G[0].pulse(0.8, { by: 1.6 });
          s.at('r');
          put(2);
          G[1].pulse(0.8, { by: 1.6 });
          s.at('s');
          put(3);
          G[2].pulse(0.8, { by: 1.6 });
          s.at('t');
          put(4);
          G[3].pulse(0.8, { by: 1.6 });
          s.at('rule').group(G[2]).pulse(0.8, { by: 1.8 });
          s.at('rule', 0.8).group(R[2]).pulse(0.9, { by: 2 });
          s.at('rule', 1.9).group(R[1]).pulse(0.9, { by: 2 });
          s.at('back').group(G[1]).pulse(0.8, { by: 1.8 });
          s.at('back', 0.8).group(R[3], T[3]).pulse(0.8, { by: 1.4 });
        },
      },
    ],
  };
};
