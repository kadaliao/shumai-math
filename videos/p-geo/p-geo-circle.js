// 圆的周长与面积
// 核心画面：轮子上绕一圈线，滚开铺在地上，正好三个多直径；把圆切成小块，上下两半掰直再插到一起，越切越像长方形
export default ({ PI, range, lerp }) => {
  /** 把圆切成 n 块画出来：b 是掰直的程度，j 是插到一起的程度（都是 0 到 1） */
  const pie = (ctx, c, { n, b, j, O, r, end, a = 1 }) => {
    const m = n / 2;
    const w = 2 * r * Math.sin(PI / n);
    const h = r * Math.cos(PI / n);
    const apart = r * 0.34 * Math.sin(PI * b);
    for (const up of [true, false]) {
      const sg = up ? -1 : 1;
      const my = lerp(O[1] + sg * (r + apart), up ? end[1] - h : end[1], j);
      const mx = lerp(O[0], end[0], j) + (up ? 1 : -1) * (w / 4) * j;
      // 沿着半圈的边，从中间往两头一块一块接出去
      for (const side of [1, -1]) {
        let [x, y] = [mx, my];
        for (let k = 0; k < m / 2; k++) {
          const t = side * (k + 0.5) * ((2 * PI) / n) * (1 - b); // 这一块偏离竖直方向多少
          const [ux, uy] = [Math.cos(t), -sg * Math.sin(t)]; // 沿着边走的方向
          const [nx, ny] = [Math.sin(t), sg * Math.cos(t)]; // 从尖指向边的方向
          const [x2, y2] = [x + side * w * ux, y + side * w * uy];
          const tip = [(x + x2) / 2 - h * nx, (y + y2) / 2 - h * ny];
          const mid = Math.atan2(ny, nx);
          ctx.beginPath();
          ctx.moveTo(...tip);
          ctx.arc(tip[0], tip[1], r, mid - PI / n, mid + PI / n);
          ctx.closePath();
          ctx.fillStyle = c(up ? 'gold' : 'blue', 0.42 * a);
          ctx.fill();
          ctx.strokeStyle = c('ink', (n > 20 ? 0.3 : 0.7) * a);
          ctx.lineWidth = n > 20 ? 1.2 : 2.5;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], r, mid - PI / n, mid + PI / n);
          ctx.strokeStyle = c(up ? 'gold' : 'blue', a);
          ctx.lineWidth = 7;
          ctx.stroke();
          [x, y] = [x2, y2];
        }
      }
    }
  };

  return {
    scenes: [
      {
        title: '方轮子的车',
        say: '谁见过方轮子的车？[go]开起来试试：车身一会儿高，一会儿低，屁股都要颠成两半了！[round]换成圆轮子，[smooth]稳稳当当，一点儿也不颠。[q]看看车轴走过的路，一条弯弯扭扭，一条笔直。圆轮子到底有什么本事？',
        draw(s) {
          const a = 116;
          const R = a / Math.SQRT2;
          const u = s.num(0);
          const d = s.num(0);
          const X0 = 170;
          const sqAt = (v) => {
            const k = Math.floor(v + 1e-9);
            const f = (3 * PI) / 4 - (v - k) * (PI / 2);
            return [X0 + k * a + a / 2 + R * Math.cos(f), R * Math.sin(f)];
          };
          const body = (ctx, c, x, y, col) => {
            ctx.strokeStyle = c(col);
            ctx.fillStyle = c(col, 0.22);
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.roundRect(x - 75, y - 72, 2 * a + 150, 60, 16);
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(x + a - 10, y - 128, 24, 0, 2 * PI);
            ctx.fillStyle = c('orange', 0.6);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(x + a - 10, y - 104);
            ctx.lineTo(x + a - 10, y - 74);
            ctx.moveTo(x + a - 10, y - 94);
            ctx.lineTo(x + a + 40, y - 84);
            ctx.strokeStyle = c('orange');
            ctx.stroke();
          };
          const trace = (ctx, c, pts, col) => {
            ctx.strokeStyle = c(col);
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...p));
            ctx.stroke();
          };
          const G1 = 270;
          const G2 = 590;
          const g1 = s.line([30, G1], [1250, G1], { c: 'dim', w: 5 });
          const g2 = s.line([30, G2], [1250, G2], { c: 'dim', w: 5 });
          const car1 = s.custom((ctx, { c }) => {
            const [x, h] = sqAt(u.v);
            const y = G1 - h;
            body(ctx, c, x, y, 'red');
            for (const dx of [0, 2 * a]) {
              ctx.save();
              ctx.translate(x + dx, y);
              ctx.rotate(u.v * (PI / 2));
              ctx.fillStyle = c('gold', 0.35);
              ctx.strokeStyle = c('gold');
              ctx.lineWidth = 6;
              ctx.fillRect(-a / 2, -a / 2, a, a);
              ctx.strokeRect(-a / 2, -a / 2, a, a);
              ctx.restore();
            }
            trace(ctx, c, range(Math.ceil(u.v * 24) + 1).map((i) => sqAt(Math.min(i / 24, u.v))).map(([p, q]) => [p, G1 - q]), 'pink');
            ctx.fillStyle = c('pink');
            ctx.beginPath();
            ctx.arc(x, y, 11, 0, 2 * PI);
            ctx.fill();
          });
          const r = a / 2;
          const car2 = s.custom((ctx, { c }) => {
            const x = X0 + d.v;
            const y = G2 - r;
            body(ctx, c, x, y, 'green');
            for (const dx of [0, 2 * a]) {
              ctx.fillStyle = c('gold', 0.35);
              ctx.strokeStyle = c('gold');
              ctx.lineWidth = 6;
              ctx.beginPath();
              ctx.arc(x + dx, y, r, 0, 2 * PI);
              ctx.fill();
              ctx.stroke();
              ctx.lineWidth = 3;
              for (const k of range(3)) {
                const t = d.v / r + (k * PI) / 3;
                ctx.beginPath();
                ctx.moveTo(x + dx - r * Math.cos(t), y - r * Math.sin(t));
                ctx.lineTo(x + dx + r * Math.cos(t), y + r * Math.sin(t));
                ctx.stroke();
              }
            }
            trace(ctx, c, [[X0, y], [x, y]], 'pink');
            ctx.fillStyle = c('pink');
            ctx.beginPath();
            ctx.arc(x, y, 11, 0, 2 * PI);
            ctx.fill();
          });
          s.at(0).group(g1, car1).show(0.4);
          s.at('go');
          u.to(6, 6.4, { ease: 'lin' });
          s.at('round').group(g2, car2).show(0.4);
          s.at('smooth', -0.2);
          d.to(6 * a, 3.4);
          s.at('q', 0.4).group(car1).pulse(0.7);
          s.at('q', 2).group(car2).pulse(0.7);
          s.label('?', [420, 420], { size: 150, c: 'gold' }).pop();
        },
        ask: { q: '圆轮子为什么不颠？', options: ['因为圆比较小', '因为圆边上每一点，到中心都一样远'], answer: 1, why: '车轴装在轮子的中心。中心离地面有多高，要看中心到边有多远。' },
      },
      {
        title: '到中心一样远',
        say: '从中心伸出一根指针，指着边，转一圈。[sq]方的，指针忽长忽短；[c]圆的，[same]转到哪儿都一样长！这根指针，就叫半径。[d]穿过圆心，从这边到那边，叫直径。一条直径，正好是两条半径。',
        draw(s) {
          const t1 = s.num(0);
          const t2 = s.num(0);
          const A = [330, 300];
          const B = [930, 300];
          const H = 170;
          const sq = s.rect(A[0] - H, A[1] - H, 2 * H, 2 * H, { c: 'red', w: 7, fill: 0.1 });
          const ci = s.circle(B, H, { c: 'green', w: 7, fill: 0.1 });
          const L1 = () => H / Math.max(Math.abs(Math.cos(t1.v)), Math.abs(Math.sin(t1.v)));
          const p1 = () => [A[0] + L1() * Math.cos(t1.v), A[1] - L1() * Math.sin(t1.v)];
          const p2 = () => [B[0] + H * Math.cos(t2.v), B[1] - H * Math.sin(t2.v)];
          const n1 = s.line(A, p1, { c: 'gold', w: 10 });
          const n2 = s.line(B, p2, { c: 'gold', w: 10 });
          const dots = [s.dot(A, { c: 'ink', r: 11 }), s.dot(B, { c: 'ink', r: 11 })];
          // 下面两根条子，把指针的长短平放出来比
          const Y = 592;
          const b1 = s.line([A[0] - 120, Y], () => [A[0] - 120 + L1(), Y], { c: 'gold', w: 20, glow: 0 });
          const b2 = s.line([B[0] - 85, Y], [B[0] - 85 + H, Y], { c: 'gold', w: 20, glow: 0 });
          s.at(0).group(sq, ci).show(0.4);
          s.at(0.3).group(dots).pop();
          s.at(0.8).group(n1, n2).draw(0.6);
          s.at('sq', -0.3).group(b1).show(0.3);
          t1.to(2 * PI, 4.4, { ease: 'lin' });
          s.at('c').group(b2).show(0.3);
          t2.to(2 * PI, 3.2, { ease: 'lin' });
          s.at('same', 2.3).group(s.label('半径', () => [B[0] + 88 * Math.cos(t2.v) + 40 * Math.sin(t2.v), B[1] - 88 * Math.sin(t2.v) - 40 * Math.cos(t2.v)], { size: 46, c: 'gold' })).show();
          const dia = s.line([B[0] - H, B[1]], [B[0] + H, B[1]], { c: 'pink', w: 10 });
          s.at('d', -0.1).group(sq, n1, dots[0], b1).dim(0.18);
          s.at('d').group(dia).draw(1);
          s.label('直径', [B[0] - 85, B[1] + 44], { size: 46, c: 'pink' }).show(0.4, { delay: 0.7 });
          const b3 = s.line([B[0] - H, Y - 48], [B[0] + H, Y - 48], { c: 'pink', w: 20, glow: 0 });
          s.at('d', 2.2).group(b2).move([-90, 0], 0.5);
          s.at('d', 2.2).group(b3).draw(0.6);
          const b4 = s.line([B[0] + 5, Y], [B[0] + H, Y], { c: 'gold', w: 20, glow: 0 });
          s.at('d', 2.9).group(b4).draw(0.5);
          s.at('d', 3.6).group(b2, b4).pulse(0.7, { by: 1.4, gap: 0.3 });
        },
      },
      {
        title: '滚一圈有多远',
        say: '拿一根线，在轮子上正好绕一圈。[roll]往前滚，线就铺在了地上。这一圈的长度，就是圆的周长。用直径去量：[one]一个，[two]两个，[three]三个，还多出一点点。[big]换个大轮子呢？[small]小轮子呢？还是三个多一点！[pi]这个倍数永远不变，叫圆周率，写作{$\\pi$|派}，大约是 3.14。',
        draw(s) {
          const U = 100;
          const D = s.num(2.6, { min: 1.4, max: 3.2, step: 0.1, label: '直径', fmt: (v) => `${v.toFixed(1)} 分米` });
          const q = s.num(0);
          const X0 = 100;
          const G = 400;
          const X = { v: X0 };
          const ground = s.line([30, G + 5], [1250, G + 5], { c: 'faint', w: 4 });
          const wheel = s.custom((ctx, { c }) => {
            const r = (D.v * U) / 2;
            const cx = X.v + q.v * PI * D.v * U;
            const cy = G - r;
            const th = q.v * 2 * PI;
            ctx.fillStyle = c('blue', 0.14);
            ctx.strokeStyle = c('blue');
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, 2 * PI);
            ctx.fill();
            ctx.stroke();
            // 直径跟着轮子一起转
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.moveTo(cx - r * Math.cos(th), cy - r * Math.sin(th));
            ctx.lineTo(cx + r * Math.cos(th), cy + r * Math.sin(th));
            ctx.stroke();
            ctx.strokeStyle = c('pink');
            ctx.lineWidth = 11;
            ctx.lineCap = 'round';
            if (th < 2 * PI - 0.01) {
              ctx.beginPath();
              ctx.arc(cx, cy, r, PI / 2, PI / 2 - (2 * PI - th), true);
              ctx.stroke();
            }
            if (th > 0.001) {
              ctx.beginPath();
              ctx.moveTo(X.v, G);
              ctx.lineTo(cx, G);
              ctx.stroke();
            }
          });
          s.at(0).group(ground, wheel).show(0.4);
          s.label(() => `直径 ${D.v.toFixed(1)}`, () => [X.v + q.v * PI * D.v * U, Math.max(40, G - D.v * U - 34)], { size: 40, c: 'gold' }).show(0.4, { delay: 0.6 });
          const bar = (k, w) => s.rect(() => X.v + k * D.v * U, G + 26, () => w * D.v * U, 46, { c: k < 3 ? 'gold' : 'green', w: 4, fill: 0.35 });
          s.at('roll', -0.2);
          q.to(1, 4);
          s.at('roll', 4.2).group(s.label('周长', () => [X.v + (PI * D.v * U) / 2, G - 36], { size: 46, c: 'pink' })).pop();
          const bars = [bar(0, 1), bar(1, 1), bar(2, 1), bar(3, PI - 3)];
          s.at('one', -0.1).group(bars[0]).show(0.3);
          s.at('two', -0.1).group(bars[1]).show(0.3);
          s.at('three', -0.1).group(bars[2]).show(0.3);
          s.at('three', 1).group(bars[3]).show(0.3);
          bars[3].pulse(0.8, { by: 1.8, delay: 0.3 });
          s.at('big');
          D.to(3.2, 1.3);
          s.at('small');
          D.to(1.5, 1.5);
          s.at('small', 2);
          D.to(2.6, 1.4);
          s.at('pi').group(s.label('周长 ÷ 直径 = $\\pi$ ≈ 3.14', [640, 565], { size: 62, c: 'ink' })).show();
        },
      },
      {
        title: '切开，插起来',
        say: '圆的面积怎么算？边是弯的，铺方砖可铺不整齐。[cut]那就像切比萨，切成 8 块。[open]上半圈掰直，下半圈也掰直，[join]一块朝上、一块朝下，插到一起。[wave]上下两条边，还是一鼓一鼓的。[n16]切成 16 块，平了一些；[n64]切成 64 块，几乎就是个长方形了！',
        draw(s) {
          const k = s.num(3, { min: 2, max: 6, step: 1, label: '切成', fmt: (v) => `${2 ** Math.round(v)} 块` });
          const n = () => 2 ** Math.round(k.v);
          const b = s.num(0);
          const j = s.num(0);
          const O = [640, 325];
          const r = 200;
          const whole = s.circle(O, r, { c: 'ink', w: 7, fill: 0.15 });
          const grid = s.custom((ctx, { c, a }) => {
            ctx.strokeStyle = c('dim', 0.8 * a);
            ctx.lineWidth = 3;
            for (const i of range(9)) for (const m of range(9)) if (i < 8 && m < 8) ctx.strokeRect(O[0] - 240 + i * 60, O[1] - 240 + m * 60, 60, 60);
          });
          const P = s.custom((ctx, { c }) => pie(ctx, c, { n: n(), b: b.v, j: j.v, O, r, end: [640, 420] }));
          s.at(0).group(whole).show(0.4);
          s.at(1.6).group(grid).show(0.5);
          s.at('cut', -0.3).group(grid, whole).hide(0.4);
          s.at('cut', -0.1).group(P).show(0.4);
          s.at('open');
          b.to(1, 2.4);
          s.at('join');
          j.to(1, 1.6);
          s.at('wave').group(P).pulse(0.8, { by: 1.05 });
          const cnt = s.label(() => `${n()} 块`, [640, 120], { size: 64, c: 'green' });
          s.at('wave', 0.4).group(cnt).show();
          s.at('n16', 0.1);
          k.to(4, 0.3);
          s.at('n16', 1.8);
          k.to(5, 0.3);
          s.at('n64', 0.1);
          k.to(6, 0.3);
          s.at('n64', 1.6).group(s.rect(640 - (PI * r) / 2, 220, PI * r, r, { c: 'green', w: 5, dash: true })).draw(1.2);
        },
        ask: { q: '拼成的这个长方形，长是多少？', options: ['一整圈的周长', '半圈的周长', '一条直径'], answer: 1, why: '圆的边分成了两半：黄的一半在上面，蓝的一半在下面。' },
      },
      {
        title: '又是三个多一点',
        say: '黄边在上，蓝边在下，所以长，是半圈周长；[w]宽，就是半径。[sq]拿边长等于半径的正方形，摆进去量一量：[one]一个，[two]两个，[three]三个，又多出一点点，还是{$\\pi$|派}个！[f]所以，圆的面积，等于{$\\pi$|派}乘半径，再乘半径。[back]插回去，还是原来那个圆，一点没多，一点没少。',
        draw(s) {
          const b = s.num(1);
          const j = s.num(1);
          const r = 200;
          const end = [640, 385];
          const O = [640, 280];
          const [x0, y0] = [640 - (PI * r) / 2, end[1] - r];
          const P = s.custom((ctx, { c }) => pie(ctx, c, { n: 64, b: b.v, j: j.v, O, r, end, a: 0.9 }));
          s.at(0).group(P).show(0.3);
          const top = s.line([x0, y0], [x0 + PI * r, y0], { c: 'gold', w: 10 });
          const bot = s.line([x0, y0 + r], [x0 + PI * r, y0 + r], { c: 'blue', w: 10 });
          s.at(0.3).group(top).draw(0.9);
          s.at(1.2).group(bot).draw(0.9);
          const len = s.label('半圈周长', [640, y0 - 44], { size: 50, c: 'gold' });
          s.at(2.4).group(len).pop();
          const side = s.line([x0, y0], [x0, y0 + r], { c: 'pink', w: 10 });
          const wid = s.label('半径', [x0 - 80, y0 + r / 2], { size: 50, c: 'pink' });
          s.at('w').group(side).draw(0.6);
          s.at('w', 0.3).group(wid).pop();
          const sq = range(4).map((i) => s.rect(x0 + i * r, y0, i < 3 ? r : (PI - 3) * r, r, { c: i < 3 ? 'ink' : 'green', w: 6, fill: 0.22 }));
          const no = range(3).map((i) => s.label(String(i + 1), [x0 + (i + 0.5) * r, y0 + r / 2], { size: 80 }));
          s.at('sq').group(P).dim(0.5);
          s.at('one', -0.1).group(sq[0], no[0]).show(0.3);
          s.at('two', -0.1).group(sq[1], no[1]).show(0.3);
          s.at('three', -0.1).group(sq[2], no[2]).show(0.3);
          s.at('three', 1.1).group(sq[3]).show(0.3);
          sq[3].pulse(0.8, { by: 1.8, delay: 0.3 });
          const F = s.label('圆的面积 = $\\pi$ × $\\pink{\\textsf{半径}}$ × $\\pink{\\textsf{半径}}$', [640, 595], { size: 60 });
          s.at('f').group(F).show();
          s.at('back', -0.3).group(sq, no, top, bot, len, side, wid).hide(0.4);
          s.at('back', -0.3).group(P).undim(0.3);
          s.at('back');
          j.to(0, 1.4);
          b.to(0, 2, { delay: 1.2 });
        },
      },
      {
        title: '先找半径',
        say: '一个圆形花坛，直径 10 米。[c]围一圈栏杆，算周长：3.14 乘 10，等于 31.4 米。[a]铺满草皮，算面积，得先找半径，5 米：[m]3.14 乘 5，再乘 5，等于 78.5 平方米。[bad]要是忘了，拿直径去乘，[big]就成了这么大一个圆，面积是原来的 4 倍！',
        draw(s) {
          const C = [330, 320];
          const u = 26;
          const grass = s.circle(C, 5 * u, { c: 'green', w: 0, fill: 0.4 });
          const ring = s.circle(C, 5 * u, { c: 'pink', w: 9 });
          const base = s.circle(C, 5 * u, { c: 'dim', w: 4 });
          const dia = s.line([C[0] - 5 * u, C[1]], [C[0] + 5 * u, C[1]], { c: 'gold', w: 8 });
          const dl = s.label('10 米', [C[0], C[1] - 36], { size: 44, c: 'gold' });
          s.at(0).group(base).show(0.3);
          s.at(0.9).group(dia).draw(0.6);
          s.at(1.3).group(dl).show();
          s.at('c').group(ring).draw(1.6);
          s.label('$\\pink{\\textsf{周长}}$ 3.14 × 10 = 31.4', [630, 170], { size: 50, dir: 'right', gap: 0 }).show(0.4, { delay: 0.8 });
          s.at('a').group(grass).show(0.6);
          s.at('a', 1.6).group(dia, dl).hide(0.3);
          const rad = s.line(C, [C[0] + 5 * u, C[1]], { c: 'gold', w: 8 });
          const rl = s.label('5 米', [C[0] + 2.5 * u, C[1] - 36], { size: 44, c: 'gold' });
          s.at('a', 1.7).group(rad, rl).show(0.3);
          s.at('m').group(s.label('$\\green{\\textsf{面积}}$ 3.14 × 5 × 5 = 78.5', [630, 270], { size: 50, dir: 'right', gap: 0 })).show();
          s.at('bad').group(s.label('3.14 × 10 × 10 = 314', [742, 390], { size: 50, c: 'red', dir: 'right', gap: 0 })).show();
          const big = s.circle(C, 10 * u, { c: 'red', w: 7, dash: true, fill: 0.12 });
          s.at('big', -0.2).group(big).show(0.6);
          big.pulse(0.8, { by: 1.3, delay: 0.4 });
          s.label('4 倍！', [860, 510], { size: 84, c: 'red' }).pop(0.4, { delay: 1.4 });
        },
      },
    ],
  };
};
