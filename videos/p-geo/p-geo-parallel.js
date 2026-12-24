// 垂直与平行
// 核心画面：量跳远的尺子一头按住，另一头在起跳线上滑，长度跟着变，最短的那一刻正好成直角
export default ({ PI, range, lerp }) => {
  // 1 米画成 300 像素；起跳线是竖着的一条线，落地点离它 1.6 米
  const K = 300;
  const LX = 220;
  const P = [LX + 1.6 * K, 220];
  const F = [LX, P[1] + 1.2 * K];
  const field = (s) => ({
    sand: s.panel(LX, 40, 1030, 590, { c: 'gold' }),
    start: s.line([LX, 40], [LX, 630], { c: 'blue', w: 9 }),
  });
  return {
    scenes: [
      {
        title: '少了四十厘米',
        say: '体育课，测跳远。小明站在起跳线后面，[jump]用力一跳，落在这里。[own]他自己拿尺子一量：从脚尖到落地的地方，整整 2 米！[teach]可是老师一量，说只有 1 米 6。[q]足足少了 40 厘米，是老师量错了吗？',
        draw(s) {
          const f = field(s);
          s.at(0).group(f.sand, f.start).show(0.4);
          s.label('起跳线', [LX - 20, 90], { size: 36, c: 'blue', dir: 'left', gap: 0 }).show();
          const u = s.num(0);
          const at = () => [lerp(F[0] - 34, P[0], u.v), lerp(F[1], P[1] + 6, u.v) - 150 * Math.sin(PI * u.v)];
          const man = s.person(at, { h: 150, c: 'orange' });
          s.at(0.3).group(man).show(0.4);
          s.at('jump', 0.3);
          u.to(1, 1, { ease: 'lin' });
          const foot = s.dot(P, { c: 'pink', r: 14 });
          s.wait(1).group(foot).pop();
          s.at('own', -0.1).group(man).hide(0.4);
          const own = s.line(F, P, { c: 'orange', w: 8 });
          s.at('own', 0.6).group(s.dot(F, { c: 'orange', r: 11 })).pop();
          s.at('own', 0.8).group(own).draw(1.2);
          s.label('2 米', [500, 470], { size: 56, c: 'orange' }).pop(0.4, { delay: 1.4 });
          s.at('teach');
          const t = s.line([LX, P[1]], P, { c: 'green', w: 8 });
          t.draw(1);
          s.label('1.6 米', [460, 170], { size: 56, c: 'green' }).pop(0.4, { delay: 1 });
          s.at('q').group(s.label('?', [1060, 330], { size: 200, c: 'gold' })).pop();
          s.at('q', 0.6).group(own, t).pulse(0.8, { by: 1.7, gap: 0.4 });
        },
        ask: { q: '老师量错了吗？', options: ['量错了，应该从脚尖量起', '没量错，老师有道理'], why: '从落地的地方到起跳线，能拉出好多好多条线。该用哪一条？我们来试一试。' },
      },
      {
        title: '尺子滑一滑',
        say: '把尺子一头按在落地的地方，另一头，在起跳线上滑来滑去。[up]往上滑，尺子变长；[down]往下滑，更长。红的这一截，就是多出来的。[min]慢慢找，最短的那一刻，停！[right]尺子和起跳线，正好成直角，这就叫垂直。[dist]从一个点到一条直线，垂直的线段最短。它的长度，就是点到直线的距离。',
        draw(s) {
          const f = field(s);
          const y = s.num(1.05, { min: -0.6, max: 1.3, step: 0.05, label: '在起跳线上滑', fmt: (v) => `${Math.abs(v) < 0.03 ? '正对着' : Math.abs(v).toFixed(2) + ' 米'}` });
          const Q = () => [LX, P[1] + y.v * K];
          const len = () => Math.hypot(1.6, y.v);
          const cut = () => { const [qx, qy] = Q(); const r = 1.6 / len(); return [P[0] + (qx - P[0]) * r, P[1] + (qy - P[1]) * r]; };
          const arc = s.arc(P, 1.6 * K, PI * 0.78, PI * 1.13, { c: 'green', w: 3, dash: true });
          const green = s.line(P, cut, { c: 'green', w: 9 });
          const red = s.line(cut, Q, { c: 'red', w: 9 });
          const p = s.dot(P, { c: 'pink', r: 14 });
          const q = s.dot(Q, { c: 'gold', r: 12 });
          s.at(0).group(f.sand, f.start, p).show(0.3);
          s.at(0.4).group(green, red).draw(0.8);
          s.at(1).group(q).pop();
          const num = s.label(() => `${len().toFixed(2)} 米`, [980, 330], { size: 76, c: 'ink' });
          num.show();
          y.to(0.6, 1.6, { delay: 1 });
          y.to(0.95, 1.2, { delay: 2.6 });
          s.at('up', -0.5);
          y.to(-0.55, 1.8);
          s.at('down');
          y.to(1.25, 1.6);
          s.group(arc).show(0.6, { delay: 0.6 });
          s.at('down', 2).group(red).pulse(0.9, { by: 2 });
          s.at('min', -0.4);
          y.to(-0.22, 1.5);
          y.to(0, 1, { delay: 1.5 });
          s.at('right');
          const sq = s.custom((ctx, { c }) => {
            if (Math.abs(y.v) > 0.004) return;
            ctx.strokeStyle = c('ink');
            ctx.lineWidth = 5;
            ctx.strokeRect(LX, P[1], 36, 36);
          });
          sq.show(0.3);
          s.label(() => (Math.abs(y.v) < 0.004 ? '垂直，最短！' : '斜着，绕远了'), [980, 440], { size: 50, c: 'gold' }).show(0.4);
          green.pulse(0.9, { by: 1.8 });
          s.at('dist', 1.4).group(green).signal(1.2, { c: 'ink' });
          num.pulse(0.9, { by: 1.2, delay: 1.6 });
        },
      },
      {
        title: '斜了也垂直',
        say: '两条直线碰在一起，叫相交，[four]会夹出四个角。[one]只要有一个是直角，[rest]另外三个，也一定都是直角。[turn]现在把它们一起转一转。都斜了，还垂直吗？[still]看看角，还是直角，所以还是垂直。[no]垂直，可不一定是一横一竖。',
        draw(s) {
          const C = [440, 335];
          const r = s.num(0, { min: 0, max: 90, step: 1, label: '转一转', fmt: (v) => `${Math.round(v)}°` });
          const dir = (k, d) => () => { const t = ((r.v + k * 90) * PI) / 180; return [C[0] + d * Math.cos(t), C[1] - d * Math.sin(t)]; };
          const a = s.line(dir(2, 280), dir(0, 280), { c: 'blue', w: 8 });
          const b = s.line(dir(3, 280), dir(1, 280), { c: 'pink', w: 8 });
          s.at(0).group(a).draw(0.6);
          s.at(0.5).group(b).draw(0.6);
          const fans = range(4).map((k) => s.sector(C, 90, () => -((r.v + k * 90 + 90) * PI) / 180, () => -((r.v + k * 90) * PI) / 180, { c: 'gold', fill: 0.3, w: 0 }));
          s.at('four').group(fans).show(0.3, { gap: 0.25 });
          const sq = range(4).map((k) => s.right(dir(k, 200), C, dir(k + 1, 200), { r: 44, w: 5, c: 'green' }));
          s.at('one').group(sq[0]).draw(0.5);
          sq[0].pulse(0.8, { by: 1.8, delay: 0.5 });
          s.at('rest').group(sq.slice(1)).draw(0.4, { gap: 0.4 });
          s.at('turn');
          r.to(35, 2);
          s.at('still').group(sq).pulse(0.8, { by: 2, gap: 0.12 });
          s.label('互相垂直', [980, 280], { size: 64, c: 'green' }).pop();
          s.label('$\\blue{a}\\perp\\pink{b}$', [980, 380], { size: 64 }).show(0.4, { delay: 0.4 });
          s.at('no');
          r.to(68, 2.2);
        },
        ask: { q: '纸上画着两条直直的线，没有碰到一起。它们一定是平行的吗？', options: ['一定平行', '不一定'], answer: 1, why: '平行，说的是永远碰不到。纸只有这么大，出了这张纸会怎样呢？' },
      },
      {
        title: '永远碰不到',
        say: '看这两条线，在纸上没碰到。[ext]把它们往远处延长，再延长，[hit]撞上了！所以它们不平行。[para]真正的平行线，像两条铁轨，延长多远都不碰头。为什么？[bar]拿一根和它们垂直的尺子，从这头滑到那头，[same]处处一样宽，当然永远碰不到。',
        draw(s) {
          const e = s.num(760);
          const top = (x) => 230 + (x - 160) * 0.1;
          const page = s.panel(110, 130, 700, 370, { c: 'ink' });
          const l1 = s.line([160, 230], () => [e.v, top(e.v)], { c: 'blue', w: 8 });
          const l2 = s.line([160, 400], () => [e.v, 400], { c: 'pink', w: 8 });
          s.at(0).group(page).show(0.3);
          s.at(0.2).group(l1, l2).draw(0.7);
          s.at('ext');
          s.cam(1080, 330, 0.56, 2);
          e.to(2130, 2.4);
          s.at('hit', -0.1);
          const X = s.dot([1860, 400], { c: 'red', r: 28 });
          X.pop();
          X.pulse(0.8, { by: 1.6 });
          s.label('碰头了', [1860, 300], { size: 96, c: 'red' }).pop();
          const tag = s.objs[s.objs.length - 1];
          s.at('para', -0.3).group(page, l1, l2, X, tag).hide(0.3);
          s.at('para', -0.2).cam(640, 360, 1, 0.2);
          const rails = [s.line([-20, 210], [1300, 210], { c: 'blue', w: 10 }), s.line([-20, 450], [1300, 450], { c: 'pink', w: 10 })];
          const ties = range(12).map((i) => s.line([55 + i * 108, 180], [55 + i * 108, 480], { c: 'faint', w: 16, glow: 0, a: 0.5 }));
          s.at('para', 0.05).group(ties).show(0.2, { gap: 0.05 });
          s.at('para', 0.05).group(rails).draw(1.2);
          const x = s.num(150, { min: 60, max: 1180, step: 5, label: '尺子滑到', fmt: () => '一样宽' });
          const bar = s.line(() => [x.v, 210], () => [x.v, 450], { c: 'green', w: 10 });
          const marks = [s.right(() => [x.v + 50, 210], () => [x.v, 210], () => [x.v, 260], { r: 28, w: 4 }), s.right(() => [x.v + 50, 450], () => [x.v, 450], () => [x.v, 400], { r: 28, w: 4 })];
          s.at('bar').group(bar, marks).show(0.3);
          x.to(1100, 3.2, { delay: 0.4 });
          s.at('same');
          s.label('处处一样宽', [640, 95], { size: 60, c: 'green' }).pop();
          s.label('$\\blue{a}\\parallel\\pink{b}$', [640, 560], { size: 64 }).show(0.4, { delay: 0.6 });
          x.to(500, 2.4, { delay: 1.2 });
        },
      },
      {
        title: '桥上和桥下',
        say: '还有一个机关。两条马路，[top]从天上往下看，好像交叉了。[side]换到旁边看，[gap]原来一条在桥上，一条在桥下，根本碰不到！可它们也不平行。[flat]因为它们不在同一个平面上。所以说平行，得先说清楚：在同一个平面里。',
        draw(s) {
          const sp = s.space({ at: [640, 345], scale: 88, yaw: 0.5, pitch: PI / 2 - 0.02, dist: 22 });
          const low = sp.cuboid([-4.6, -0.55, -0.95], [9.2, 1.1, 0.12], { c: 'pink', fill: 0.22, w: 3 });
          const dash1 = range(9).map((i) => sp.line([-4.3 + i, 0, -0.82], [-3.8 + i, 0, -0.82], { c: 'pink', w: 4, glow: 0 }));
          const legs = [[-0.5, -1.5], [0.5, -1.5], [-0.5, 1.5], [0.5, 1.5]].map(([x, y]) => sp.line([x, y, 0.75], [x, y, -0.95], { c: 'dim', w: 6 }));
          const high = sp.cuboid([-0.55, -3.4, 0.75], [1.1, 6.8, 0.12], { c: 'blue', fill: 0.3, w: 3 });
          const dash2 = range(7).map((i) => sp.line([0, -3.1 + i, 0.88], [0, -2.6 + i, 0.88], { c: 'blue', w: 4, glow: 0 }));
          s.at(0).group(low, dash1, high, dash2).show(0.4);
          s.at('top');
          sp.yaw.to(0.75, 1.8);
          s.at('side', -0.2).group(legs).show(0.6);
          sp.pitch.to(0.22, 2.2);
          sp.yaw.to(0.95, 2.2);
          s.at('gap', 0.6);
          const g = sp.arrow([0, 0, -0.78], [0, 0, 0.7], { c: 'gold', w: 6, both: true });
          g.draw(0.6);
          sp.label('隔着一截', [0, 0, 0], { size: 42, c: 'gold', dir: 'right', gap: 22, bg: true }).show(0.4, { delay: 0.5 });
          s.at('flat');
          sp.yaw.to(1.7, 6);
        },
      },
      {
        title: '老师没量错',
        say: '回到沙坑。[p]落地的地方，是一个点；[line]起跳线，是一条直线。[move]小明站得偏一点，斜着量的长度就跟着变，[bad]这可不公平。[good]垂直的那一条，不管他站在哪儿，永远是 1 米 6。[fin]点到直线的距离，只认垂直。老师没有量错！',
        draw(s) {
          const f = field(s);
          s.at(0).group(f.sand, f.start).show(0.3);
          const y = s.num(1.2);
          const Q = () => [LX, P[1] + y.v * K];
          const slant = s.line(Q, P, { c: 'orange', w: 7 });
          const man = s.person(() => [LX - 40, Q()[1] + 10], { h: 130, c: 'orange' });
          const p = s.dot(P, { c: 'pink', r: 14 });
          s.at(0.2).group(man, slant).show(0.4);
          s.at('p').group(p).pop();
          p.pulse(0.8, { by: 1.6, delay: 0.3 });
          s.at('line').group(f.start).signal(1.1, { c: 'ink' });
          const straight = s.line([LX, P[1]], P, { c: 'green', w: 9 });
          const sq = s.right([LX, P[1] + 50], [LX, P[1]], P, { r: 34, w: 5, c: 'green' });
          const t1 = s.label(() => `斜着量 ${Math.hypot(1.6, y.v).toFixed(2)} 米`, [980, 430], { size: 46, c: 'orange', bg: true });
          s.at('move').group(t1).show();
          y.to(0.7, 1.2);
          y.to(1.3, 1.3, { delay: 1.3 });
          s.at('bad');
          y.to(0.4, 1.3, { delay: 0.2 });
          s.at('good').group(straight).draw(0.7);
          sq.show(0.3, { delay: 0.5 });
          s.label('垂直量 1.60 米', [980, 220], { size: 46, c: 'green', bg: true }).show(0.4, { delay: 0.5 });
          y.to(1.2, 1.4, { delay: 0.4 });
          y.to(0.6, 1.4, { delay: 2 });
          s.at('fin').group(slant, t1).dim(0.3);
          straight.pulse(0.9, { by: 1.8 });
          straight.signal(1.2, { c: 'ink', delay: 1 });
        },
      },
    ],
  };
};
