// 线与角
// 核心画面：两个一样的角，一个把边拉到画面外面，再把边短的那个搬过来，严丝合缝地盖住
export default ({ PI, TAU, range, lerp, rnd }) => {
  const rad = (d) => (d * PI) / 180;
  const polar = (O, r, d) => [O[0] + r * Math.cos(rad(d)), O[1] - r * Math.sin(rad(d))];
  return {
    scenes: [
      {
        title: '一束光有多长',
        say: '夜里，[on]按亮手电筒，一束光射了出去。它有开头，[bulb]就在灯泡这里。可是另一头呢？[moon]它射过月亮，[far]还在往前跑，一直跑，一直跑。[q]这束光，到底有多长？',
        draw(s) {
          const B = [230, 500];
          const A = 20;
          const len = s.num(0);
          const R = rnd(3);
          const stars = range(70).map(() => [200 + R() * 2900, -760 + R() * 1500, 2 + R() * 4]);
          s.custom((ctx, { c }) => {
            for (const [x, y, r] of stars) {
              ctx.fillStyle = c('ink', 0.5);
              ctx.beginPath();
              ctx.arc(x, y, r, 0, 7);
              ctx.fill();
            }
          }).show(0.1);
          const moon = s.icon('🌙', [990, 80], { size: 100 });
          const glow = s.poly(() => [B, polar(B, len.v, A + 3), polar(B, len.v, A - 3)], { c: 'gold', w: 0, fill: 0.16 });
          const ray = s.line(B, () => polar(B, len.v, A), { c: 'gold', w: 7 });
          const torch = s.custom((ctx, { c }) => {
            ctx.translate(...B);
            ctx.rotate(-rad(A));
            ctx.lineJoin = 'round';
            ctx.lineWidth = 5;
            ctx.strokeStyle = c('dim');
            ctx.fillStyle = c('faint', 0.9);
            ctx.beginPath();
            ctx.moveTo(0, -34);
            ctx.lineTo(0, 34);
            ctx.lineTo(-44, 22);
            ctx.lineTo(-170, 22);
            ctx.lineTo(-170, -22);
            ctx.lineTo(-44, -22);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          s.at(0).group(torch, moon).show(0.5);
          s.at('on').group(glow, ray).show(0.1);
          len.to(420, 1.2, { ease: 'out' });
          s.at('bulb');
          const b = s.dot(B, { c: 'pink', r: 13 });
          b.pop();
          b.pulse(0.8, { by: 1.6 });
          s.at('moon');
          len.to(1150, 1.2);
          s.at('far');
          len.to(5200, 5.5);
          s.cam(1350, 60, 0.42, 3);
          s.at('q');
          s.label('有多长？', [2350, 110], { size: 170, c: 'gold' }).pop();
        },
        ask: { q: '这束光有多长？', options: ['和到月亮的路一样长', '量不出来，它没有尽头'], answer: 1, why: '要是没有东西挡着，光会一直往前跑。没有尽头，尺子就没有地方可以停。' },
      },
      {
        title: '堵住和放开',
        say: '把光的[seg]两头都堵住，就是线段。它有两个端点，[five]能量出长度，5 厘米。[ray]放开一头，让它一直射出去，就是射线，只剩一个端点。[line]两头全放开，就是直线，一个端点也没有。[no]射线和直线都没有尽头，所以谁也说不出它们有多长。',
        draw(s) {
          const X = [300, 700];
          const rows = [120, 330, 500];
          const mk = (y) => {
            const a = s.num(X[0]);
            const b = s.num(X[1]);
            return { y, a, b, line: s.line(() => [a.v, y], () => [b.v, y], { c: 'gold', w: 7 }), da: s.dot([X[0], y], { c: 'pink', r: 13 }), db: s.dot([X[1], y], { c: 'pink', r: 13 }) };
          };
          const wall = (x, y) => s.line([x, y - 44], [x, y + 44], { c: 'dim', w: 10 });
          const [r1, r2, r3] = rows.map(mk);
          s.at(0).group(r1.line).draw(0.8);
          s.at('seg');
          const w1 = [wall(X[0] - 18, r1.y), wall(X[1] + 18, r1.y)];
          s.group(w1).draw(0.3, { gap: 0.25 });
          s.group(r1.da, r1.db).pop(0.4, { gap: 0.25 });
          const name = (t, u, y) => [s.label(t, [860, y], { size: 50, dir: 'right', gap: 0 }), s.label(u, [1000, y], { size: 34, c: 'pink', dir: 'right', gap: 0 })];
          s.wait(0.6).group(name('线段', '2 个端点', r1.y)).show();
          // 直尺：80 像素是 1 厘米，5 格正好 400
          const ruler = s.custom((ctx, { c, p }) => {
            const [x0, y0] = [X[0], r1.y + 52];
            ctx.fillStyle = c('blue', 0.12);
            ctx.strokeStyle = c('blue');
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(x0 - 24, y0, 448, 66, 8);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = c('blue');
            ctx.font = '28px KaTeX_Main, sans-serif';
            ctx.textAlign = 'center';
            for (let i = 0; i <= 50 * p; i++) {
              ctx.beginPath();
              ctx.moveTo(x0 + i * 8, y0);
              ctx.lineTo(x0 + i * 8, y0 + (i % 10 ? (i % 5 ? 10 : 16) : 24));
              ctx.lineWidth = i % 10 ? 1.5 : 3;
              ctx.stroke();
              if (i % 10 === 0) ctx.fillText(String(i / 10), x0 + i * 8, y0 + 54);
            }
          });
          s.at('five');
          ruler.draw(1);
          const five = s.label('5 厘米', [860, r1.y + 85], { size: 40, c: 'blue', dir: 'right', gap: 0 });
          five.show(0.4, { delay: 0.9 });
          s.at('ray');
          s.group(r2.line, r2.da, r2.db).show(0.3);
          s.wait(0.4);
          r2.db.hide(0.3);
          r2.b.to(1400, 1.6);
          s.wait(0.6).group(name('射线', '1 个端点', r2.y + 60)).show();
          s.at('line');
          s.group(r3.line, r3.da, r3.db).show(0.3);
          s.wait(0.4);
          s.group(r3.da, r3.db).hide(0.3);
          r3.b.to(1400, 1.6);
          r3.a.to(-120, 1.6);
          s.wait(0.6).group(name('直线', '没有端点', r3.y + 60)).show();
          s.at('no');
          r2.line.signal(1.2);
          r3.line.signal(1.2, { delay: 0.6 });
          s.wait(1);
          const cross = s.label('量不出长度', [300, 445], { size: 42, c: 'red', dir: 'right', gap: 0 });
          cross.show();
        },
      },
      {
        title: '两束光夹出角',
        say: '现在，从同一个点[two]射出两束光。[ang]中间张开的地方，就是角。[top]这个点叫顶点，[side]两条射线叫角的边。[open]像剪刀一样，张得越开，角越大；[close]合拢一些，角就变小。',
        draw(s) {
          const O = [400, 520];
          const th = s.num(0, { min: 20, max: 85, step: 1, label: '张开', fmt: (v) => `${Math.round(v)}°` });
          const a = s.line(O, () => polar(O, 490, th.v), { c: 'gold', w: 7 });
          const b = s.line(O, polar(O, 640, 0), { c: 'gold', w: 7 });
          const v = s.dot(O, { c: 'pink', r: 13 });
          s.at(0).group(v).pop();
          s.at('two').group(a, b).draw(0.8);
          th.to(40, 0.9, { delay: 0.6 });
          const arc = s.angle(polar(O, 1, 0), O, () => polar(O, 1, th.v), { r: 130, c: 'green', fill: 0.3, w: 5 });
          s.at('ang').group(arc).show();
          arc.pulse(0.8, { by: 1.8 });
          s.label('角', () => polar(O, 180, th.v / 2), { size: 46, c: 'green' }).show();
          s.at('top').group(s.label('顶点', O, { size: 42, c: 'pink', dir: 'dl', gap: 12 })).show();
          v.pulse(0.8, { by: 1.6 });
          s.at('side').group(s.label('边', [800, 520], { size: 42, c: 'gold', dir: 'down' }), s.label('边', () => polar(O, 340, th.v + 9), { size: 42, c: 'gold' })).show();
          s.group(a, b).signal(1, { c: 'ink' });
          s.at('open');
          th.to(72, 1.6);
          s.at('close');
          th.to(28, 1.6);
        },
        ask: { q: '把角的两条边画得长长的，这个角会变大吗？', options: ['会，边长了角就大了', '不会'], answer: 1, why: '很多人一眼看去，会觉得边长的角更大。到底大没大？下面把两个角叠起来比一比。' },
      },
      {
        title: '边长了，角没变',
        say: '这里有两个一样大的角。[grow]把右边这个角的两条边使劲拉长，一直拉到画面外面去。[look]它变大了吗？[mv]把左边的角搬过来，盖上去，[fit]严丝合缝！[rule]角的大小，只看张开多大，和边画得长还是短，没有关系。',
        draw(s) {
          const P = [110, 500];
          const Q = [560, 540];
          const long = s.num(260);
          const big = [s.line(Q, () => polar(Q, long.v, 40), { c: 'gold', w: 8 }), s.line(Q, () => polar(Q, long.v, 0), { c: 'gold', w: 8 }), s.sector(Q, 95, -rad(40), 0, { c: 'green', fill: 0.35 })];
          const go = s.num(0);
          const M = () => [lerp(P[0], Q[0], go.v), lerp(P[1], Q[1], go.v) - 90 * Math.sin(go.v * PI)];
          const wedge = s.poly(() => [M(), polar(M(), 260, 0), polar(M(), 260, 40)], { c: 'pink', w: 0, fill: 0.18 });
          const small = [s.line(M, () => polar(M(), 260, 40), { c: 'pink', w: 8 }), s.line(M, () => polar(M(), 260, 0), { c: 'pink', w: 8 }), s.sector(M, 95, -rad(40), 0, { c: 'green', fill: 0.35 })];
          s.at(0).group(small, big).show(0.5);
          s.at('grow');
          long.to(1100, 2);
          s.at('look').group(small[2], big[2]).pulse(0.8, { by: 2.4, gap: 0.5 });
          s.at('mv').group(wedge).show(0.3);
          go.to(1, 1.5);
          s.at('fit').group(small[2]).pulse(0.8, { by: 2.6 });
          wedge.fill(0.4, 0.3);
          wedge.fill(0.18, 0.5, { delay: 0.5 });
          const ok = s.label('一样大', [330, 200], { size: 76, c: 'green' });
          ok.pop();
          s.at('rule').group(big[0], big[1]).signal(1.4, { c: 'ink' });
          s.at('rule', 0.8).group(small[2]).pulse(0.9, { by: 2.4 });
        },
      },
      {
        title: '一度有多大',
        say: ['张开多大，也得有个单位。把一整圈[cut]平均分成 360 份，[one]一份那么大，就是 1 度，只有这么一丁点儿。', '[pro]量角器是半个圆，从 0 度到 180 度。量的时候，[c]中心对准顶点，[z]零度线对准一条边，[read]再看另一条边指着几：40 度！'],
        draw(s) {
          const C = [640, 325];
          const R = 300;
          const O = [500, 520];
          const wheel = s.custom((ctx, { c, p }) => {
            ctx.strokeStyle = c('blue');
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(C[0], C[1], R, 0, 7);
            ctx.stroke();
            for (let i = 0; i < 360 * p; i++) {
              const t = -rad(i);
              ctx.lineWidth = 1;
              ctx.strokeStyle = c('blue', i % 10 ? 0.45 : 0.9);
              ctx.beginPath();
              ctx.moveTo(C[0] + (i % 10 ? R * 0.16 : 0) * Math.cos(t), C[1] + (i % 10 ? R * 0.16 : 0) * Math.sin(t));
              ctx.lineTo(C[0] + R * Math.cos(t), C[1] + R * Math.sin(t));
              ctx.stroke();
            }
          });
          s.at(0).group(s.circle(C, R, { c: 'blue', w: 3 })).draw(0.8);
          const base = s.objs[s.objs.length - 1];
          s.at('cut').group(wheel).draw(2);
          s.at('one');
          const slice = s.sector(C, R, -rad(1), 0, { c: 'pink', fill: 0.9, w: 1.2, glow: 0 });
          slice.show(0.3);
          s.cam(905, 322, 5, 1.1);
          const deg = s.label('$1^\\circ$', [955, 322], { size: 13, c: 'pink' });
          deg.show(0.4, { delay: 0.8 });
          s.at('pro', -0.7).cam(640, 360, 1, 0.8);
          s.at('pro').group(wheel, base, slice, deg).hide(0.5);
          const lines = [s.line(O, polar(O, 460, 40), { c: 'gold', w: 7 }), s.line(O, polar(O, 460, 0), { c: 'gold', w: 7 })];
          const top = s.dot(O, { c: 'pink', r: 11 });
          const pr = s.protractor({ at: C, r: R });
          pr.show(0.5);
          s.at('pro', 1).group(lines).draw(0.7);
          s.at('pro', 1).group(top).pop();
          pr.turn(0.32, 0.8, { delay: 0.4 });
          s.at('c');
          pr.to(O, 1);
          top.pulse(0.8, { by: 1.7, delay: 0.9 });
          s.at('z');
          pr.turn(0, 1);
          lines[1].pulse(0.8, { by: 1.8, delay: 0.6 });
          s.at('read').group(lines[0]).signal(0.9, { c: 'ink' });
          s.wait(0.5);
          s.sector(O, 80, -rad(40), 0, { c: 'green', fill: 0.4 }).show();
          s.wait(0.3);
          s.label('$40^\\circ$', polar(O, 380, 51), { size: 64, c: 'green' }).pop();
        },
      },
      {
        title: '转一圈，五种角',
        say: '最后，让一条边慢慢转起来。[a1]不到 90 度，尖尖的，是锐角。[a2]正好 90 度，像书本的角，是直角。[a3]再大一点，是钝角。[a4]转到 180 度，两条边摆成一条直线，是平角。[a5]转满一圈，360 度，叫周角。[fin]光有多长，量不出来；两束光张开多大，却能说得清清楚楚。',
        draw(s) {
          const O = [430, 340];
          const th = s.num(0, { min: 0, max: 360, step: 1, label: '转过', fmt: (v) => `${Math.round(v)}°` });
          const L = 290;
          const fix = s.line(O, [O[0] + L, O[1]], { c: 'gold', w: 7 });
          const mov = s.line(O, () => polar(O, L, th.v), { c: 'gold', w: 7 });
          const mark = s.custom((ctx, { c }) => {
            ctx.fillStyle = c('green', 0.3);
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 5;
            ctx.beginPath();
            if (Math.abs(th.v - 90) < 0.5) {
              ctx.rect(O[0], O[1] - 60, 60, 60);
            } else {
              ctx.moveTo(...O);
              ctx.arc(O[0], O[1], 80, 0, -rad(th.v), true);
              ctx.closePath();
            }
            ctx.fill();
            ctx.stroke();
          });
          const v = s.dot(O, { c: 'pink', r: 11 });
          const rows = [['锐角', '不到 90°', (d) => d > 0 && d < 90], ['直角', '正好 90°', (d) => d === 90], ['钝角', '大于 90°，不到 180°', (d) => d > 90 && d < 180], ['平角', '180°', (d) => d === 180], ['周角', '360°', (d) => d === 360]];
          const list = s.custom((ctx, { c }) => {
            const d = Math.round(th.v);
            ctx.textBaseline = 'middle';
            rows.forEach(([n, u, on], i) => {
              const y = 190 + i * 92;
              const hot = on(d);
              if (hot) {
                ctx.fillStyle = c('green', 0.18);
                ctx.beginPath();
                ctx.roundRect(770, y - 40, 480, 80, 14);
                ctx.fill();
              }
              ctx.fillStyle = c(hot ? 'green' : 'dim', hot ? 1 : 0.45);
              ctx.font = '600 46px "PingFang SC", sans-serif';
              ctx.fillText(n, 794, y);
              ctx.font = '32px "PingFang SC", sans-serif';
              ctx.fillText(u, 906, y + 2);
            });
          });
          s.at(0).group(fix, mov, v, list, mark).show(0.4);
          s.label(() => `$${Math.round(th.v)}^\\circ$`, [1010, 85], { size: 84, c: 'green' }).show();
          s.at(0.8);
          th.to(25, 1);
          s.at('a1');
          th.to(60, 1.6);
          s.at('a2', -0.3);
          th.to(90, 0.9);
          s.at('a3', -0.1);
          th.to(135, 1.3);
          s.at('a4', -0.2);
          th.to(180, 1.2);
          s.at('a5', -0.2);
          th.to(360, 2.2);
          s.at('fin', 0.6);
          th.to(40, 2.4);
          s.at('fin', 2.6).group(mov, fix).signal(1.2, { c: 'ink', gap: 0.2 });
        },
      },
    ],
  };
};
