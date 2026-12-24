// 数位与大数
// 核心画面：同一个 3，往左挪一位，一小块长成一条，一条长成一整板，每次都变成十倍
export default ({ PI, range, lerp, clamp }) => {
  const U = 22;
  const ease = (q) => q * q * (3 - 2 * q);
  // 一块由小方格拼成的板，左上角在 (x, y)
  const slab = (ctx, c, x, y, cols, rows, col, a = 1, u = U) => {
    if (a <= 0.01) return;
    ctx.fillStyle = '#0b1026';
    ctx.globalAlpha = a;
    ctx.fillRect(x, y, cols * u, rows * u);
    ctx.globalAlpha = 1;
    ctx.fillStyle = c(col, 0.4 * a);
    ctx.fillRect(x, y, cols * u, rows * u);
    ctx.strokeStyle = c(col, 0.75 * a);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i <= cols + 0.001; i++) {
      ctx.moveTo(x + Math.min(i, cols) * u, y);
      ctx.lineTo(x + Math.min(i, cols) * u, y + rows * u);
    }
    for (let j = 0; j <= rows + 0.001; j++) {
      ctx.moveTo(x, y + Math.min(j, rows) * u);
      ctx.lineTo(x + cols * u, y + Math.min(j, rows) * u);
    }
    ctx.stroke();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = c(col, a);
    ctx.strokeRect(x, y, cols * u, rows * u);
  };
  // 里程表：每一格是一个数字轮，低位从 9 翻到 0 时带着高位一起翻
  const meter = (ctx, c, v, cx, cy, n, w, h) => {
    const d = Math.floor(v + 1e-6);
    const f = ease(clamp(v - d));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `${h * 0.72}px KaTeX_Main, serif`;
    for (let k = 0; k < n; k++) {
      const x = cx + ((n - 1) / 2 - k) * (w + 14);
      const p = 10 ** k;
      const roll = k === 0 || d % p === p - 1 ? f : 0;
      const at = Math.floor(d / p);
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x - w / 2, cy - h / 2, w, h, 16);
      ctx.fillStyle = 'rgba(20,26,58,0.95)';
      ctx.fill();
      ctx.strokeStyle = c(roll > 0.02 ? 'gold' : 'dim', 0.9);
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.clip();
      const put = (num, y) => {
        ctx.fillStyle = c(num === 0 ? 'faint' : 'ink', num === 0 ? 0.6 : 1);
        ctx.fillText(String(num % 10), x, y);
      };
      put(at, cy + 4 - roll * h);
      if (roll) put(at + 1, cy + 4 + (1 - roll) * h);
      ctx.restore();
    }
  };

  return {
    scenes: [
      {
        title: '里程表',
        say: '爸爸的车跑了好多路，里程表上写着 997。[r8]再开 1 公里，998。[r9]再开 1 公里，999。[q]下一公里，它会变成什么样？',
        draw(s) {
          const v = s.num(996);
          s.at(0);
          s.custom((ctx, { c }) => meter(ctx, c, v.v, 640, 270, 4, 170, 230)).show(0.4);
          const road = s.custom((ctx, { t, c }) => {
            ctx.strokeStyle = c('dim', 0.8);
            ctx.lineWidth = 6;
            ctx.setLineDash([60, 50]);
            ctx.lineDashOffset = (t * 160) % 110;
            ctx.beginPath();
            ctx.moveTo(40, 590);
            ctx.lineTo(1240, 590);
            ctx.stroke();
          });
          road.show(0.4);
          s.icon('🚗', [640, 530], { size: 110, flip: true }).show(0.4);
          s.at(0.6);
          v.to(997, 1);
          s.at('r8');
          v.to(998, 1);
          s.at('r9');
          v.to(999, 1);
          s.at('q');
          s.label('?', [1130, 270], { size: 170, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '999 再往前走 1 公里，里程表怎么变？', options: ['只有最右边那一格动一下', '三个 9 全翻成 0，左边冒出一个 1', '变成 9910'], answer: 1, why: '每一格最多写到 9。最右边满了，就要往左边送 1；左边那格也满了，再往左送。' },
      },
      {
        title: '满十进一',
        say: '看好了。[roll]哗啦，三个 9 一起翻成 0，左边冒出一个 1。1000！[why]因为一格里最多只能写到 9。[ten]再多一个，凑满了十，这一格就清空，[carry]往左边那一格送 1 个。这就叫满十进一。',
        draw(s) {
          const v = s.num(999);
          s.at(0);
          s.custom((ctx, { c }) => meter(ctx, c, v.v, 640, 190, 4, 150, 200)).show(0.3);
          s.at('roll');
          v.to(1000, 1.6, { ease: 'lin' });
          // 下面用 10 个格子演示：满十就清空，往左送 1
          const n = s.num(9);
          const go = s.num(0);
          s.at('why');
          const box = s.custom((ctx, { c }) => {
            for (let i = 0; i < 10; i++) {
              const x = 560 + i * 62;
              ctx.beginPath();
              ctx.roundRect(x, 420, 52, 76, 10);
              ctx.strokeStyle = c('faint');
              ctx.lineWidth = 3;
              ctx.stroke();
              const on = clamp(n.v - i);
              const q = ease(go.v);
              ctx.beginPath();
              ctx.arc(lerp(x + 26, 330, q), 458, lerp(17, i === 0 ? 30 : 17, q), 0, 7);
              ctx.fillStyle = c(q > 0.5 ? 'gold' : 'blue', on);
              ctx.fill();
            }
            ctx.beginPath();
            ctx.roundRect(260, 410, 140, 96, 16);
            ctx.strokeStyle = c('gold', 0.8);
            ctx.lineWidth = 4;
            ctx.stroke();
          });
          box.show(0.4);
          s.group(s.label('左边一格', [330, 560], { size: 36, c: 'gold' }), s.label('这一格，最多 9 个', [865, 560], { size: 36, c: 'blue' })).show(0.4);
          s.at('ten');
          n.to(10, 0.5);
          s.at('carry');
          go.to(1, 1.1);
          s.label('+1', [330, 370], { size: 48, c: 'gold', weight: 700 }).pop(0.4, { delay: 0.9 });
        },
      },
      {
        title: '一块、一条、一板',
        say: '用小方块看得更清楚。[one]最右边一格，一个就是一小块。[bar]满 10 块，连成一条，搬到左边一格。[plate]满 10 条，拼成一整板，再往左搬。[stack]满 10 板，摞成一大摞，这就是一千。[all]越往左，一个顶的就越多。',
        draw(s) {
          const u = 22;
          const X = [1160, 930, 640, 230]; // 一、十、百、千四列的中心
          const bot = 480;
          const names = ['一', '十', '百', '千'];
          const n1 = s.num(1);
          const m1 = s.num(0);
          const n2 = s.num(1);
          const m2 = s.num(0);
          const n3 = s.num(1);
          const m3 = s.num(0);
          s.at(0);
          const heads = names.map((t, i) => s.label(t, [X[i], 545], { size: 56, c: ['blue', 'green', 'gold', 'pink'][i], weight: 700 }));
          heads[0].show();
          s.at(0).cam(1010, 435, 1.9, 0.01);
          s.at('plate', -0.2).cam(860, 400, 1.35, 1.2);
          s.at('stack', -0.4).cam(640, 360, 1, 1.2);
          s.at(0);
          const H = 10 * u;
          s.custom((ctx, { c }) => {
            // 一：10 小块连成一条，飞到“十”
            const e1 = ease(m1.v);
            for (let i = 0; i < Math.ceil(n1.v); i++) slab(ctx, c, lerp(X[0], X[1], e1) - u / 2, bot - (i + 1) * u, 1, 1, e1 > 0.5 ? 'green' : 'blue', clamp(n1.v - i), u);
            if (m1.v > 0) slab(ctx, c, X[0] - u / 2, bot - u, 1, 1, 'blue', e1, u);
            // 十：10 条拼成一板，飞到“百”
            const e2 = ease(m2.v);
            if (m1.v >= 0.999) {
              for (let i = 0; i < Math.ceil(n2.v); i++) slab(ctx, c, lerp(X[1] - u / 2, X[1] - 5 * u + i * u, clamp(n2.v - 1)) + e2 * (X[2] - X[1]), bot - H, 1, 10, e2 > 0.5 ? 'gold' : 'green', clamp(n2.v - i), u);
              if (m2.v > 0) slab(ctx, c, X[1] - u / 2, bot - H, 1, 10, 'green', e2, u);
            }
            // 百：10 板摞起来，飞到“千”
            const e3 = ease(m3.v);
            if (m2.v >= 0.999) {
              for (let i = Math.ceil(n3.v) - 1; i >= 0; i--) slab(ctx, c, X[2] - 5 * u + e3 * (X[3] - X[2] - 40) + i * 10 * clamp(n3.v - 1), bot - H - i * 13 * clamp(n3.v - 1), 10, 10, e3 > 0.5 ? 'pink' : 'gold', clamp(n3.v - i), u);
              if (m3.v > 0) slab(ctx, c, X[2] - 5 * u, bot - H, 10, 10, 'gold', e3, u);
            }
          }).show(0.3);
          s.at('one').group(heads[0]).pulse(0.7);
          const step = (m, n, mv, head, room) => {
            s.at(m);
            n.to(10, room * 0.5, { ease: 'lin' });
            s.wait(room * 0.55);
            mv.to(1, room * 0.4);
            head.pop(0.4, { delay: room * 0.35 });
          };
          step('bar', n1, m1, heads[1], s.span('bar', 'plate') - 0.3);
          step('plate', n2, m2, heads[2], s.span('plate', 'stack') - 0.3);
          step('stack', n3, m3, heads[3], s.span('stack', 'all') - 0.3);
          s.at('all').group(heads).pulse(0.6, { gap: 0.4, by: 1.5 });
        },
      },
      {
        title: '同一个 3',
        say: '同一个数字 3，[a]站在最右边，是 3 小块。[b]往左挪一位，每一块都长成一条，变成 30。[c]再往左挪一位，每一条又长成一板，变成 300。[ten]字没变，站的位置变了，每挪一位，就是原来的十倍。',
        draw(s) {
          const p = s.num(0, { min: 0, max: 2, step: 1, label: '往左挪几位', fmt: (v) => `${Math.round(v)} 位` });
          s.at(0);
          s.custom((ctx, { c }) => {
            const q = clamp(p.v, 0, 2);
            const rows = 1 + 9 * clamp(q);
            const cols = 1 + 9 * clamp(q - 1);
            const pitch = lerp(lerp(90, 120, clamp(q)), 246, clamp(q - 1));
            const col = q < 0.5 ? 'blue' : q < 1.5 ? 'green' : 'gold';
            for (let i = 0; i < 3; i++) slab(ctx, c, 410 + (i - 1) * pitch - (cols * U) / 2, 290 - rows * U + 5 * U, cols, rows, col);
          }).show(0.4);
          // 数位格子
          const X = (k) => 1130 - k * 120;
          const slots = s.group(range(3).map((k) => s.rect(X(k) - 52, 220, 104, 130, { c: 'dim', w: 4 })), ['个', '十', '百'].map((t, k) => s.label(t, [X(k), 400], { size: 40, c: ['blue', 'green', 'gold'][k] })));
          slots.show(0.4);
          const three = s.label('3', () => [lerp(X(0), X(2), clamp(p.v / 2)), 285], { size: 100, font: 'serif' });
          three.show(0.4);
          range(2).forEach((k) => s.label(() => (p.v > k + 0.6 ? '0' : ' '), [X(k), 285], { size: 100, c: 'faint', font: 'serif' }).show(0.4));
          s.label(() => `${3 * 10 ** Math.round(p.v)} 块`, [410, 520], { size: 84, c: 'ink', weight: 700 }).show(0.4);
          s.at('a');
          three.pulse(0.8, { by: 1.4 });
          s.at('b');
          p.to(1, 1.4);
          s.at('c');
          p.to(2, 1.4);
          s.at('ten');
          p.to(0, 0.8);
          p.to(1, 0.8, { delay: 1.6 });
          p.to(2, 0.8, { delay: 3 });
        },
        ask: { q: '305 中间那个 0，表示一条也没有。既然没有，能不能把它擦掉？', options: ['能，反正是 0', '不能，擦掉数就变了'], answer: 1, why: '0 自己不值钱，可它占着位置。擦掉它，左边的 3 就站错地方了。' },
      },
      {
        title: '0 要占座',
        say: '305，是 3 板，零条，5 小块。中间的 0，[seat]就是在替“条”占着座位。[rm]要是把它擦掉，[slide]3 就会往右挤一格，[bad]3 板缩成了 3 条。[now]305 变成 35，一下子少了好多！',
        draw(s) {
          const m = s.num(0);
          s.at(0);
          s.custom((ctx, { c }) => {
            const q = ease(m.v);
            const cols = lerp(10, 1, q);
            const pitch = lerp(244, 120, q);
            const x0 = lerp(170, 300, q);
            for (let i = 0; i < 3; i++) slab(ctx, c, x0 + i * pitch - (cols * U) / 2, 80, cols, 10, q > 0.6 ? 'green' : 'gold');
            for (let j = 0; j < 5; j++) slab(ctx, c, 850, 80 + 198 - j * 44, 1, 1, 'blue');
          }).show(0.4);
          const X = [440, 640, 840];
          const Y = 460;
          const slots = X.map((x) => s.rect(x - 70, Y - 85, 140, 170, { c: 'dim', w: 4 }));
          s.group(slots).show(0.4);
          const three = s.label('3', () => [lerp(X[0], X[1], ease(m.v)), Y], { size: 130, font: 'serif', c: 'gold' });
          const zero = s.label('0', [X[1], Y], { size: 130, font: 'serif', c: 'pink' });
          const five = s.label('5', [X[2], Y], { size: 130, font: 'serif', c: 'blue' });
          s.group(three, zero, five).show(0.4, { gap: 0.15 });
          s.at('seat');
          zero.pulse(0.9, { by: 1.4 });
          const tip = s.label('占座', [X[1], 595], { size: 44, c: 'pink' });
          tip.show();
          s.at('rm').group(zero, tip).hide(0.5);
          s.at('slide');
          m.to(1, 1.4);
          slots[0].dim(0.15, 0.5, { delay: 1 });
          s.at('bad');
          three.color('green');
          s.at('now');
          const t = s.label('305 → 35', [1090, Y], { size: 64, c: 'red', weight: 700 });
          t.pop();
        },
      },
      {
        title: '四位切一刀',
        say: '数很长的时候，怎么读？[cut]从右边起，数 4 位，切一刀。[wan]刀的左边读完，加一个“万”字：[read]四千零五十万。[low]右边接着读：零八十。[yi]要是更长，再往左数 4 位，再切一刀，那里就是“亿”。[cn]我国大约有 14 亿人，就是这么写的。',
        draw(s) {
          const ds = '40500080'.split('');
          const X = (i) => 640 + (i - 3.5) * 118 + (i < 4 ? -24 : 24);
          const tiles = ds.map((d, i) => s.label(d, [X(i), 190], { size: 120, font: 'serif', c: 'ink' }));
          s.at(0).group(tiles).show(0.4, { gap: 0.06 });
          s.at('cut');
          s.group([7, 6, 5, 4].map((i) => tiles[i])).pulse(0.4, { gap: 0.18, by: 1.4 });
          const knife = s.line([640, 90], [640, 300], { c: 'pink', w: 7 });
          s.wait(0.9);
          knife.draw(0.5);
          s.at('wan').group(tiles.slice(0, 4)).color('gold');
          const w = s.label('万', [640, 350], { size: 64, c: 'gold', weight: 700 });
          w.pop();
          s.at('read');
          const r1 = s.label('四千零五十**万**', [370, 460], { size: 60, c: 'gold' });
          r1.write(1);
          s.at('low').group(tiles.slice(4)).color('blue');
          const r2 = s.label('零八十', [900, 460], { size: 60, c: 'blue' });
          r2.write(0.6);
          s.at('yi').group(tiles, knife, w, r1, r2).hide(0.4);
          const big = '1400000000'.split('');
          const bx = (i) => 130 + i * 100 + (i > 1 ? 40 : 0) + (i > 5 ? 40 : 0);
          const bt = big.map((d, i) => s.label(d, [bx(i), 230], { size: 110, font: 'serif', c: i < 2 ? 'pink' : i < 6 ? 'gold' : 'blue' }));
          s.at('yi', 0.3).group(bt).show(0.4, { gap: 0.05 });
          s.at('yi', 1.3);
          s.line([(bx(5) + bx(6)) / 2, 140], [(bx(5) + bx(6)) / 2, 320], { c: 'dim', w: 6 }).draw(0.5);
          s.at('yi', 2.6);
          s.line([(bx(1) + bx(2)) / 2, 140], [(bx(1) + bx(2)) / 2, 320], { c: 'dim', w: 6 }).draw(0.5);
          s.group(s.label('万', [(bx(5) + bx(6)) / 2, 375], { size: 60, c: 'gold', weight: 700 }), s.label('亿', [(bx(1) + bx(2)) / 2, 375], { size: 60, c: 'pink', weight: 700 })).pop(0.4, { gap: 0.3 });
          s.at('cn');
          s.label('大约 14 亿人', [640, 520], { size: 72, c: 'pink' }).pop();
        },
      },
      {
        title: '大约是几万',
        say: '球场来了 38472 人，大约是几万？[hill]3 万和 4 万中间，隔着一座小山，山顶是 3 万 5。[ball]38472 早就翻过了山顶，[roll]骨碌碌滚到 4 万。所以大约 4 万人。[fin]数字只有十个，可是站对了位置，再大的数也写得出来。',
        draw(s) {
          const X = (t) => 190 + t * 900;
          const Y = (t) => 470 - 250 * Math.sin(PI * t);
          const t = s.num(0.8472);
          s.at(0);
          const n = s.label('38472 人', [640, 90], { size: 84, c: 'gold', weight: 700 });
          n.show(0.4);
          const hill = s.path(range(61).map((i) => [X(i / 60), Y(i / 60)]), { c: 'violet', w: 7 });
          s.at('hill', -0.3);
          hill.draw(1.2);
          s.group(s.label('30000', [X(0), 530], { size: 50 }), s.label('40000', [X(1), 530], { size: 50 })).show(0.4, { gap: 0.4 });
          s.at('hill', 1.8);
          const top = s.line([X(0.5), Y(0.5) + 12], [X(0.5), 470], { c: 'dim', w: 3, dash: true });
          s.group(top, s.label('35000', [X(0.5), 530], { size: 50, c: 'dim' })).show(0.4);
          s.at('ball');
          const ball = s.dot(() => {
            const dx = PI * 250 * Math.cos(PI * t.v);
            const L = Math.hypot(900, dx);
            return [X(t.v) - (dx / L) * 24, Y(t.v) - (900 / L) * 24];
          }, { r: 22, c: 'gold' });
          ball.pop();
          n.to([1000, 160], 0.8);
          n.scale(0.7, 0.8);
          s.at('roll');
          t.to(1, 1.2, { ease: 'in' });
          const ans = s.label('大约 4 万', [1000, 160], { size: 70, c: 'green', weight: 700 });
          s.wait(1.1);
          n.hide(0.3);
          ans.pop();
          s.at('fin').group(hill, top, ball, ans, s.labels()).hide(0.4);
          s.at('fin', 0.3);
          const ten = range(10).map((i) => s.label(String(i), [190 + i * 100, 200], { size: 84, font: 'serif', c: 'blue' }));
          s.group(ten).pop(0.3, { gap: 0.1 });
          const v = s.num(0);
          s.at('fin', 1.6);
          s.custom((ctx, { c }) => meter(ctx, c, v.v, 640, 430, 8, 110, 150)).show(0.4);
          v.to(38472, 2.6, { ease: 'lin' });
        },
      },
    ],
  };
};
