// 位置与方向
// 核心画面：两张票都写着 3 和 5，(3,5) 和 (5,3) 却是两个座位；雷达屏上，一个角度定一条线，再加一个距离，就定住一条船
export default ({ PI, range }) => {
  const rad = (d) => (d * PI) / 180;
  // 放映厅：8 列 6 行，银幕在下面，第 1 行离银幕最近
  const [U, V] = [84, 80];
  const seat = (c, r) => [170 + (c - 1) * U, 500 - (r - 1) * V];
  const hall = (s, hot = {}) => {
    const col = hot.col || { v: 0 };
    const row = hot.row || { v: 0 };
    const seats = s.custom((ctx, { c }) => {
      for (const i of range(1, 9)) for (const j of range(1, 7)) {
        const [x, y] = seat(i, j);
        const on = [Math.abs(col.v - i) < 0.5, Math.abs(row.v - j) < 0.5];
        const k = on[0] && on[1] ? 'green' : on[0] ? 'gold' : on[1] ? 'pink' : 'dim';
        const lit = on[0] || on[1];
        ctx.fillStyle = c(k, lit ? 0.4 : 0.13);
        ctx.strokeStyle = c(k, lit ? 1 : 0.55);
        ctx.lineWidth = lit ? 4 : 2.5;
        ctx.beginPath();
        ctx.roundRect(x - 30, y - 28, 60, 56, 12);
        ctx.fill();
        ctx.stroke();
      }
    });
    const screen = [s.rect(170 - 34, 598, 7 * U + 68, 14, { c: 'blue', w: 3, fill: 0.6 }), s.label('银幕', [812, 605], { size: 34, c: 'blue', dir: 'right', gap: 0 })];
    const nums = [...range(1, 9).map((i) => s.label(String(i), [seat(i, 1)[0], 562], { size: 34, c: 'gold' })), ...range(1, 7).map((j) => s.label(String(j), [108, seat(1, j)[1]], { size: 34, c: 'pink' }))];
    return { seats, screen, nums };
  };
  const ticket = (s, [x, y], a, b, c, name) => [
    s.rect(x - 150, y - 80, 300, 160, { c, w: 5, fill: 0.18 }),
    s.line([x + 95, y - 72], [x + 95, y + 72], { c, w: 3, dash: true }),
    s.label(`${a}  ${b}`, [x - 28, y + 20], { size: 72 }),
    s.label(name, [x - 28, y - 46], { size: 34, c }),
  ];
  const sit = (c, r, dx = 0) => { const [x, y] = seat(c, r); return [x + dx, y + 30]; };

  // 雷达：一圈 200 米，600 米是 216 像素
  const O = [400, 322];
  const K = 216 / 600;
  const RIM = 250;
  const polar = (deg, m, o = O) => [o[0] + m * K * Math.cos(rad(deg)), o[1] - m * K * Math.sin(rad(deg))];
  const radar = (s, sweep) => s.custom((ctx, { c, t }) => {
    ctx.strokeStyle = c('green', 0.45);
    ctx.lineWidth = 2.5;
    for (const r of [72, 144, 216]) { ctx.beginPath(); ctx.arc(O[0], O[1], r, 0, 2 * PI); ctx.stroke(); }
    ctx.lineWidth = 6;
    ctx.strokeStyle = c('green');
    ctx.fillStyle = c('green', 0.07);
    ctx.beginPath();
    ctx.arc(O[0], O[1], RIM, 0, 2 * PI);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = c('green', 0.45);
    ctx.beginPath();
    ctx.moveTo(O[0] - RIM, O[1]);
    ctx.lineTo(O[0] + RIM, O[1]);
    ctx.moveTo(O[0], O[1] - RIM);
    ctx.lineTo(O[0], O[1] + RIM);
    ctx.stroke();
    if (!sweep) return;
    for (const i of range(26)) {
      const a = t * 1.5 - i * 0.035;
      ctx.strokeStyle = c('green', 0.5 * (1 - i / 26));
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(...O);
      ctx.lineTo(O[0] + RIM * Math.cos(a), O[1] + RIM * Math.sin(a));
      ctx.stroke();
    }
  });
  const four = (s) => [['北', [O[0], O[1] - 286]], ['南', [O[0], O[1] + 286]], ['西', [O[0] - 286, O[1]]], ['东', [O[0] + 286, O[1]]]].map(([w, p]) => s.label(w, p, { size: 46 }));

  return {
    scenes: [
      {
        title: '抢座位',
        say: '电影快开场了，两个小朋友抢起了座位。[a]小红的票上写着，3 和 5；[b]小刚的票上写着，5 和 3。[same]都是这两个数，两个人都走到了这个座位。[q]到底是谁坐错了？',
        draw(s) {
          const h = hall(s);
          s.at(0).group(h.seats, h.screen).show(0.4);
          const u1 = s.num(0);
          const u2 = s.num(0);
          const go = (from, to, u) => () => [from[0] + (to[0] - from[0]) * u.v, from[1] + (to[1] - from[1]) * u.v];
          const p1 = s.person(go([836, 210], sit(3, 5, -17), u1), { h: 84, c: 'pink' });
          const p2 = s.person(go([836, 450], sit(3, 5, 17), u2), { h: 84, c: 'blue' });
          s.at(0.2).group(p1, p2).show(0.4);
          s.at('a', -0.1).group(ticket(s, [1050, 170], 3, 5, 'pink', '小红')).show(0.4);
          s.at('b', -0.1).group(ticket(s, [1050, 410], 5, 3, 'blue', '小刚')).show(0.4);
          s.at('same', 0.2);
          u1.to(1, 1.8);
          u2.to(1, 1.8, { delay: 0.3 });
          const ring = s.circle([seat(3, 5)[0], seat(3, 5)[1]], 62, { c: 'red', w: 6 });
          s.at('q', -0.1).group(ring).draw(0.5);
          ring.pulse(0.8, { by: 1.6, delay: 0.5 });
        },
        ask: { q: '两张票都是 3 和 5，是同一个座位吗？', options: ['是，数都一样', '不是，顺序不一样'], answer: 1, why: '3 和 5，哪个说的是横着数，哪个说的是竖着数？得先定个规矩。' },
      },
      {
        title: '先列后行',
        say: '竖着的叫列，从左往右数；[row]横着的叫行，从前往后数。[rule]规矩是：先说列，再说行。[a]小红，第 3 列，第 5 行，坐对了！[b]小刚，第 5 列，第 3 行，[go]在那儿呢！[pair]写成{$(3,5)$|三五}和{$(5,3)$|五三}，叫作数对。数一样，顺序不同，就是两个座位。',
        draw(s) {
          const col = s.num(0);
          const row = s.num(0);
          const h = hall(s, { col, row });
          s.at(0).group(h.seats, h.screen).show(0.3);
          const u = s.num(0);
          const p1 = s.person(sit(3, 5, 0), { h: 84, c: 'pink' });
          const p2 = s.person(() => { const [A, B] = [sit(4, 5, -30), sit(5, 3)]; return [A[0] + (B[0] - A[0]) * u.v, A[1] + (B[1] - A[1]) * u.v]; }, { h: 84, c: 'blue' });
          s.group(p1, p2).show(0.3);
          s.at(0.3).group(h.nums.slice(0, 8)).pop(0.3, { gap: 0.12 });
          for (const i of range(1, 9)) col.to(i, 0.02, { delay: 0.4 + i * 0.22 });
          s.at('row', -0.1);
          col.to(0, 0.02);
          s.group(h.nums.slice(8)).pop(0.3, { gap: 0.14 });
          for (const j of range(1, 7)) row.to(j, 0.02, { delay: j * 0.26 });
          s.at('rule', 0.1);
          row.to(0, 0.02);
          const L = [s.label('先列，后行', [850, 90], { size: 58, dir: 'right', gap: 0 })];
          s.group(L).show(0.3);
          s.at('a', 0.5);
          col.to(3, 0.02);
          row.to(5, 0.02, { delay: 1.3 });
          s.at('b', 0.5);
          col.to(5, 0.02);
          row.to(0, 0.01);
          row.to(3, 0.02, { delay: 1.3 });
          s.at('go', -0.1);
          u.to(1, 1.1);
          s.at('pair', -0.1).group(s.label('$\\pink{\\textsf{小红}}$  $(3,5)$', [850, 250], { size: 64, dir: 'right', gap: 0 })).show();
          s.at('pair', 1).group(s.label('$\\blue{\\textsf{小刚}}$  $(5,3)$', [850, 360], { size: 64, dir: 'right', gap: 0 })).show();
          s.at('pair', 2.6).group(p1).pulse(0.7, { by: 1.3 });
          s.at('pair', 3.4).group(p2).pulse(0.7, { by: 1.3 });
        },
      },
      {
        title: '挪一挪，数怎么变',
        say: '座位挪一挪，数对怎么变？[right]往右挪一格，第一个数加 1；再挪一格，又加 1。行没动，第二个数就不变。[back]往后挪一格，第二个数加 1；列没动，第一个数就不变。[col]所以同一列的座位，第一个数全都一样；[line]同一行的，第二个数全都一样。',
        draw(s) {
          const col = s.num(2, { min: 1, max: 8, step: 1, label: '第几列', fmt: (v) => `第 ${Math.round(v)} 列` });
          const row = s.num(2);
          const hc = s.num(0);
          const hr = s.num(0);
          const h = hall(s, { col: { get v() { return hc.v > 0.5 ? Math.round(col.v) : 0; } }, row: { get v() { return hr.v > 0.5 ? Math.round(row.v) : 0; } } });
          s.at(0).group(h.seats, h.screen, h.nums).show(0.3);
          const p = s.person(() => { const [x, y] = seat(col.v, row.v); return [x, y + 30]; }, { h: 84, c: 'orange' });
          s.group(p).show(0.3);
          const pair = s.label(() => `$(\\gold{${Math.round(col.v)}},\\pink{${Math.round(row.v)}})$`, [1040, 230], { size: 110 });
          s.at(0.4).group(pair).show();
          const why = [s.label('往右：第一个数加', [1040, 360], { size: 44, c: 'gold' }), s.label('往后：第二个数加', [1040, 440], { size: 44, c: 'pink' })];
          s.at('right', 0.2);
          col.to(3, 0.7);
          s.at('right', 0.8).group(why[0]).show();
          s.at('right', 2.8);
          col.to(4, 0.7);
          s.at('back', 0.2);
          row.to(3, 0.7);
          s.at('back', 0.8).group(why[1]).show();
          s.at('col', 0.2);
          hc.to(1, 0.02);
          row.to(6, 1);
          row.to(1, 1.2, { delay: 1.1 });
          s.at('line', -0.1);
          hc.to(0, 0.02);
          hr.to(1, 0.02);
          col.to(8, 1);
          col.to(2, 1.2, { delay: 1.1 });
        },
      },
      {
        title: '海上没有座位',
        say: '到了大海上，没有座位，怎么说一条船在哪儿？[dir]灯塔上的雷达，先定好方向：上北，下南，左西，右东。[mid]东和北的正中间，是东北，还有西北、西南和东南。[ship]滴，发现一条船，在东北边！[wide]可是东北这么一大片，到底去哪儿找呢？',
        draw(s) {
          const R = radar(s, true);
          s.at(0).group(R).show(0.4);
          const f = four(s);
          for (const [i, d] of [[0, 2.6], [1, 3.3], [2, 4], [3, 4.7]]) s.at('dir', d - 0.3).group(f[i]).pop();
          const diag = [[45, '东北'], [135, '西北'], [225, '西南'], [315, '东南']].map(([d, w]) => [s.line(O, polar(d, RIM / K), { c: 'dim', w: 3, dash: true }), s.label(w, polar(d, 300 / K), { size: 42, c: 'gold' })]);
          s.at('mid', 1).group(diag[0]).show(0.4);
          s.at('mid', 2.6).group(diag.slice(1)).show(0.4, { gap: 0.25 });
          const blip = s.dot(polar(30, 600), { c: 'red', r: 13 });
          s.at('ship', -0.1).group(blip).pop();
          blip.pulse(0.7, { by: 1.8, delay: 0.3 });
          blip.pulse(0.7, { by: 1.8, delay: 1.2 });
          const ship = s.icon('🚢', [980, 200], { size: 150 });
          s.at('ship', 0.5).group(ship).pop();
          s.label('在哪儿？', [980, 330], { size: 58, c: 'red' }).show(0.4, { delay: 0.4 });
          const zone = s.sector(O, RIM, rad(-67.5), rad(-22.5), { c: 'gold', fill: 0.35, w: 4 });
          s.at('wide', 0.1).group(zone).show(0.5);
          s.at('wide', 0.8).group(zone).pulse(0.8, { by: 1.05 });
        },
      },
      {
        title: '一条线，加一个距离',
        say: '说得再细一点。[ang]从正东，往北转 30 度，叫东偏北 30 度。[ray]一大片，变成了一条线。[dist]再加上距离，离灯塔 600 米。[hit]线和圈一碰，就剩一个点，找到了！[north]当心，要是从正北往东转 30 度，叫北偏东 30 度，那可是另外一条船。',
        draw(s) {
          const a = s.num(0, { min: 10, max: 80, step: 5, label: '往北转', fmt: (v) => `${Math.round(v)}°` });
          const R = radar(s, false);
          const f = four(s);
          s.at(0).group(R, f).show(0.3);
          const zone = s.sector(O, RIM, rad(-67.5), rad(-22.5), { c: 'gold', fill: 0.3, w: 0 });
          s.group(zone).show(0.3);
          const ang = s.sector(O, 96, () => -rad(a.v), 0, { c: 'gold', fill: 0.4, w: 4 });
          const east = s.line(O, polar(0, RIM / K), { c: 'gold', w: 6 });
          const ray = s.line(O, () => polar(a.v, RIM / K), { c: 'gold', w: 7 });
          s.at('ang', -0.1).group(east).draw(0.5);
          s.at('ang', 0.5).group(ang, ray).show(0.2);
          a.to(30, 1.4);
          s.at('ang', 1.8).group(s.label(() => `东偏北 $${Math.round(a.v)}^\\circ$`, [760, 180], { size: 60, c: 'gold', dir: 'right', gap: 0 })).show();
          s.at('ray', 0.2).group(zone).hide(0.8);
          s.group(ray).signal(1, { c: 'ink', delay: 0.6 });
          const ring = s.circle(O, 216, { c: 'pink', w: 7 });
          s.at('dist', 0.2).group(ring).draw(1.2);
          s.at('dist', 0.9).group(s.label('600 米', [760, 270], { size: 60, c: 'pink', dir: 'right', gap: 0 })).show();
          const hit = s.icon('🚢', () => polar(a.v, 600), { size: 74 });
          const spot = s.dot(() => polar(a.v, 600), { c: 'red', r: 15 });
          s.at('hit', -0.1).group(spot).pop();
          spot.pulse(0.8, { by: 1.8, delay: 0.4 });
          s.at('hit', 1.2).group(spot).hide(0.3);
          s.at('hit', 1.2).group(hit).pop();
          const b = s.num(90);
          const north = s.sector(O, 130, -PI / 2, () => -rad(b.v), { c: 'blue', fill: 0.35, w: 4 });
          const ray2 = s.line(O, () => polar(b.v, RIM / K), { c: 'blue', w: 7 });
          s.at('north', 0.6).group(north, ray2).show(0.2);
          b.to(60, 1.3, { delay: 0.5 });
          s.at('north', 2.6).group(s.label('北偏东 $30^\\circ$', [760, 400], { size: 60, c: 'blue', dir: 'right', gap: 0 })).show();
          s.at('north', 3.6).group(s.icon('⛵️', polar(60, 600), { size: 74 })).pop();
        },
        ask: { q: '船在灯塔的东偏北 30 度。站在船上回头看，灯塔在什么方向？', options: ['还是东偏北 30 度', '西偏南 30 度', '南偏西 30 度'], answer: 1, why: '回头看，方向正好全反过来：东变成西，北变成南，偏的度数不变。' },
      },
      {
        title: '反过来看',
        say: '到船上回头看：[ang]从正西往南转 30 度，灯塔在西偏南 30 度，还是 600 米。[rule]站的地方换了，方向正好相反，距离不变。[road]走路也一样：上学，往东 300 米，再往北 200 米。[home]放学往回走，先往南 200 米，再往西 300 米，到家啦！',
        draw(s) {
          const A = [250, 520];
          const B = [250 + 720 * Math.cos(rad(30)), 520 - 720 * Math.sin(rad(30))];
          const cross = (p, l) => [s.line([p[0] - l, p[1]], [p[0] + l, p[1]], { c: 'dim', w: 3, dash: true }), s.line([p[0], p[1] - l], [p[0], p[1] + l], { c: 'dim', w: 3, dash: true })];
          const ca = cross(A, 110);
          const cb = cross(B, 110);
          const link = s.line(A, B, { c: 'pink', w: 7 });
          const tower = s.icon('🗼', [A[0] - 4, A[1] - 6], { size: 96 });
          const ship = s.icon('🚢', B, { size: 96 });
          const a1 = s.sector(A, 130, rad(-30), 0, { c: 'gold', fill: 0.4, w: 4 });
          const t1 = s.label('东偏北 $30^\\circ$', [A[0] + 150, A[1] + 44], { size: 44, c: 'gold', dir: 'right', gap: 0 });
          s.at(0).group(ca, link, a1, tower, ship, t1).show(0.4);
          s.at(0.8).group(cb).show(0.3);
          s.label('600 米', [(A[0] + B[0]) / 2 + 34, (A[1] + B[1]) / 2 + 40], { size: 44, c: 'pink', dir: 'right', gap: 0 }).show();
          const k = s.num(0);
          const a2 = s.sector(B, 130, () => rad(180 - k.v), PI, { c: 'blue', fill: 0.4, w: 4 });
          const west = s.line(B, [B[0] - 170, B[1]], { c: 'blue', w: 6 });
          s.at('ang', -0.1).group(west).draw(0.4);
          s.at('ang', 0.4).group(a2).show(0.1);
          k.to(30, 1.2);
          s.at('ang', 1.6).group(s.label('西偏南 $30^\\circ$', [B[0] - 190, B[1] - 34], { size: 44, c: 'blue', dir: 'left', gap: 0 })).show();
          s.at('ang', 2.6).group(link).signal(1.1, { c: 'ink', back: true });
          s.at('rule', 0.3).group(a1, a2).pulse(0.8, { by: 1.5, gap: 0.6 });
          s.at('rule', 2.4).group(link).pulse(0.8, { by: 1.6 });
          const old = s.objs.slice();
          s.at('road', -0.3).group(old).hide(0.3);
          // 一百米画成 180 像素
          const [H, S1, S2] = [[340, 490], [340 + 540, 490], [340 + 540, 490 - 360]];
          const road = [s.line(H, S1, { c: 'gold', w: 10 }), s.line(S1, S2, { c: 'blue', w: 10 })];
          const spots = [s.icon('🏠', [H[0] - 66, H[1]], { size: 96 }), s.icon('📚', [S1[0] + 66, S1[1]], { size: 84 }), s.icon('🏫', [S2[0] + 72, S2[1] + 6], { size: 100 })];
          s.at('road', 0).group(spots).show(0.3);
          const compass = [s.arrow([120, 260], [120, 130], { c: 'dim', w: 5 }), s.label('北', [120, 96], { size: 40, c: 'dim' })];
          s.group(compass).show(0.3);
          const u = s.num(0);
          const man = s.person(() => (u.v < 1 ? [H[0] + 540 * u.v, H[1] - 8] : [S1[0] - 4, S1[1] - 8 - 360 * (u.v - 1)]), { h: 96, c: 'orange' });
          s.at('road', 0.2).group(man).show(0.3);
          const tag = (t, p, c, dir) => s.label(t, p, { size: 46, c, dir, gap: 28 });
          s.at('road', 1.6).group(road[0]).draw(1.2, { ease: 'lin' });
          u.to(1, 1.2, { ease: 'lin' });
          const g1 = tag('往东 300 米', [610, 490], 'gold', 'down');
          g1.show(0.3);
          s.at('road', 3.4).group(road[1]).draw(1, { ease: 'lin' });
          u.to(2, 1, { ease: 'lin' });
          const g2 = tag('往北 200 米', [880, 310], 'blue', 'right');
          g2.show(0.3);
          s.at('home', 0.2).group(g1, g2).hide(0.3);
          s.at('home', 0.9);
          u.to(1, 1.2, { ease: 'lin' });
          tag('往南 200 米', [880, 310], 'blue', 'right').show(0.3);
          s.at('home', 2.8);
          u.to(0, 1.4, { ease: 'lin' });
          tag('往西 300 米', [610, 490], 'gold', 'down').show(0.3);
        },
      },
    ],
  };
};
