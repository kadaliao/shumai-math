// 运算定律与简便计算
// 核心画面：25×44 的长方形切一刀，刀挪到哪里，两块加起来都是 1100；切在 40 最好算
export default ({ range, clamp, lerp }) => {
  // 直接画一片方格：u 是格子大小，tint(列, 行) 给颜色
  const field = (ctx, c, x, y, cols, rows, u, tint, a = 1) => {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const [col, al, dx = 0] = tint(i, j);
        if (al <= 0.01) continue;
        ctx.fillStyle = c(col, 0.5 * al * a);
        ctx.fillRect(x + i * u + dx + 1, y + j * u + 1, u - 2, u - 2);
        ctx.strokeStyle = c(col, 0.85 * al * a);
        ctx.lineWidth = 1.2;
        ctx.strokeRect(x + i * u + dx + 1, y + j * u + 1, u - 2, u - 2);
      }
    }
  };

  return {
    scenes: [
      {
        title: '抢答比赛',
        say: '抢答开始！[q]37 加 86 加 63，等于多少？[slow]小明老老实实从左往右算，进一位，又进一位，忙得满头大汗。[fast]小红只看了一眼，就喊：[ans]186！[how]她先看的是哪两个数？',
        draw(s) {
          const eq = s.tex('37+86+63', [640, 100], { size: 110 });
          s.at(0);
          const ming = s.person([200, 600], { h: 200, c: 'blue' });
          const hong = s.person([1010, 600], { h: 200, c: 'pink' });
          s.group(ming, hong, s.label('小明', [200, 370], { size: 38, c: 'blue' }), s.label('小红', [1010, 370], { size: 38, c: 'pink' })).show(0.4);
          s.at('q');
          eq.write(1);
          s.at('slow');
          s.panel(300, 210, 430, 390, { c: 'blue' }).show(0.3);
          const L = [
            ['37', 640, 262], ['+  86', 640, 316], ['123', 640, 396], ['+  63', 640, 450], ['?', 640, 545],
          ].map(([t, x, y]) => s.label(t, [x, y], { size: 48, font: 'serif', dir: 'left', gap: 0, c: 'dim' }));
          const lines = [350, 496].map((y) => s.line([500, y], [660, y], { c: 'dim', w: 3 }));
          s.group(L[0], L[1]).show(0.3, { gap: 0.4 });
          s.wait(0.9);
          lines[0].draw(0.3);
          s.wait(0.5);
          L[2].write(0.9);
          s.wait(1.1);
          s.group(L[3], lines[1]).show(0.3);
          const sweat = s.icon('💦', [282, 430], { size: 60 });
          s.at('slow', 1.6);
          sweat.pop();
          sweat.pulse(0.7, { by: 1.4, delay: 0.7 });
          s.at('fast');
          hong.pulse(0.7, { by: 1.25 });
          s.at('ans');
          s.label('186！', [1010, 290], { size: 96, c: 'pink', weight: 700 }).pop();
          s.at('how');
          L[4].show(0.3);
          eq.pulse(0.9, { by: 1.12 });
        },
        ask: { q: '小红先看的是哪两个数？', options: ['37 和 86，它们排在最前面', '37 和 63', '86 和 63，它们比较大'], answer: 1, why: '个位上 7 加 3 正好凑成十。37 和 63 合起来是整整 100，剩下的就好算了。' },
      },
      {
        title: '换个座位',
        say: '把三个数变成三段木条，接在一起。[move]让 63 换个座位，坐到 37 旁边。[hund]看，它俩正好凑成 100！[add]再接上 86，186。[len]木条换了座位，总长一点都没变。[rule]所以好几个数相加，谁先谁后随便挑，能凑整的先走。',
        draw(s) {
          const k = 5.6;
          const X = 120;
          const m = s.num(0);
          const seg = (x, y, w, c, t) => [s.rect(x, y, w, 90, { c, fill: 0.4, w: 4, glow: 0 }), s.label(t, () => [(typeof x === 'function' ? x() : x) + w / 2, (typeof y === 'function' ? y() : y) + 45], { size: 48, font: 'serif' })];
          const up = () => 210 - 130 * Math.sin(Math.PI * m.v);
          const A = seg(X, 210, 37 * k, 'gold', '37');
          const B = seg(() => X + (37 + 63 * m.v) * k, 210, 86 * k, 'blue', '86');
          const C = seg(() => X + (37 + 86 * (1 - m.v)) * k, up, 63 * k, 'pink', '63');
          s.at(0);
          s.group(A, B, C).show(0.4, { gap: 0.15 });
          const ends = [X, X + 186 * k];
          s.at('move');
          m.to(1, 1.6);
          s.at('hund');
          const mark = s.line([X + 100 * k, 150], [X + 100 * k, 340], { c: 'green', w: 6, dash: true });
          mark.draw(0.5);
          const h = s.label('100', [X + 50 * k, 160], { size: 70, c: 'green', weight: 700 });
          h.pop();
          s.at('add');
          const eq = s.tex('(\\gold{37}+\\pink{63})+\\blue{86}=186', [640, 540], { size: 82 });
          eq.write(1.2);
          s.at('len');
          s.group(ends.map((x) => s.line([x, 190], [x, 400], { c: 'ink', w: 4 }))).draw(0.4);
          s.arrow([640, 375], [ends[0] + 8, 375], { c: 'ink', w: 4 }).draw(0.6);
          s.arrow([640, 375], [ends[1] - 8, 375], { c: 'ink', w: 4 }).draw(0.6);
          s.label('总长 186', [640, 425], { size: 46 }).show();
          s.group(mark, h).hide(0.3, { delay: 0.8 });
          s.group(mark, h).show(0.4, { delay: 3.9 });
          m.to(0, 1.2, { delay: 1 });
          m.to(1, 1.2, { delay: 2.8 });
          s.at('rule');
          h.pulse(0.9, { by: 1.3, delay: 2.5 });
        },
      },
      {
        title: '切一刀',
        say: '再来一个难的：25 乘 44。[pic]画成方格，25 排，每排 44 个。[cut]在第 40 列后面切一刀。[a]左边，25 乘 40，1000 个；[b]右边，25 乘 4，100 个。[sum]合起来，1100！[same]方格一个也没丢，只是分成两块来数。',
        draw(s) {
          const u = 19;
          const [X, Y] = [96, 90];
          const k = s.num(0);
          const hue = s.num(0);
          const p = s.num(0);
          const eq = s.tex('25\\times44', [640, 42], { size: 60 });
          s.at(0);
          eq.show(0.3);
          s.custom((ctx, { c }) => field(ctx, c, X, Y, 44, 25, u, (i, j) => [hue.v > 0.5 ? (i >= 40 ? 'pink' : 'gold') : 'blue', clamp(p.v * 30 - j), i >= 40 ? k.v * 70 : 0])).show(0.2);
          s.at(0.4);
          p.to(1, 1.8, { ease: 'lin' });
          s.at('pic', 1);
          s.group(s.label('44', [X + 22 * u, 600], { size: 48 }), s.label('25', [50, Y + 12.5 * u], { size: 44 })).show(0.4);
          s.at('cut');
          const knife = s.line([X + 40 * u, 66], [X + 40 * u, 590], { c: 'ink', w: 6 });
          knife.draw(0.6);
          s.wait(0.6);
          k.to(1, 0.8);
          hue.to(1, 0.5);
          knife.hide(0.4, { delay: 0.3 });
          s.at('a');
          s.label('25×40 = **1000**', [X + 20 * u, Y + 12.5 * u], { size: 66, bg: true, c: 'gold' }).pop();
          s.at('b');
          s.label('25×4 = **100**', [1142, Y + 12.5 * u], { size: 42, c: 'pink' }).pop();
          s.at('sum');
          s.label('$\\gold{1000}+\\pink{100}$', [1142, 440], { size: 46 }).show();
          s.label('1100', [1142, 510], { size: 74, weight: 700, c: 'green' }).pop(0.5, { delay: 0.4 });
          s.at('same');
          k.to(0, 0.9);
          k.to(1, 0.9, { delay: 2.2 });
        },
      },
      {
        title: '刀可以挪',
        say: '这一刀非得切在 40 吗？[k30]切在 30，750 加 350；[k10]切在 10，250 加 850。[still]左边多一点，右边就少一点，加起来总是 1100。[best]不过切在 40，算起来最省力。[law]一个数去乘两段的和，等于分别乘，再相加，这就是乘法分配律。',
        draw(s) {
          const k = s.num(40, { min: 0, max: 44, step: 1, label: '刀切在', fmt: (v) => `${Math.round(v)}` });
          const K = () => Math.round(k.v);
          const u = 25;
          const [X, Y] = [90, 80];
          s.at(0);
          s.custom((ctx, { c }) => {
            for (const [x0, x1, col] of [[0, k.v, 'gold'], [k.v, 44, 'pink']]) {
              ctx.fillStyle = c(col, 0.38);
              ctx.fillRect(X + x0 * u, Y, (x1 - x0) * u, 290);
              ctx.strokeStyle = c(col, 0.3);
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              for (let i = Math.ceil(x0); i <= x1; i++) {
                ctx.moveTo(X + i * u, Y);
                ctx.lineTo(X + i * u, Y + 290);
              }
              for (let j = 0; j <= 25; j++) {
                ctx.moveTo(X + x0 * u, Y + j * 11.6);
                ctx.lineTo(X + x1 * u, Y + j * 11.6);
              }
              ctx.stroke();
              ctx.strokeStyle = c(col);
              ctx.lineWidth = 4;
              ctx.strokeRect(X + x0 * u, Y, (x1 - x0) * u, 290);
            }
          }).show(0.4);
          const knife = s.line(() => [X + k.v * u, 40], () => [X + k.v * u, 410], { c: 'ink', w: 7 });
          knife.show(0.4);
          s.label(() => String(K()), () => [X + k.v * u * 0.5 + 0, 440], { size: 46, c: 'gold' }).show(0.4);
          s.label(() => String(44 - K()), () => [X + ((k.v + 44) / 2) * u, 440], { size: 46, c: 'pink' }).show(0.4);
          s.tex(() => `25\\times\\gold{${K()}}+25\\times\\pink{${44 - K()}}`, [640, 515], { size: 60 }).show(0.4);
          const sum = s.tex(() => `\\gold{${25 * K()}}+\\pink{${25 * (44 - K())}}=1100`, [640, 592], { size: 60 });
          sum.show(0.4);
          s.at('k30', -0.5);
          k.to(30, 0.9);
          s.at('k10', -0.5);
          k.to(10, 0.9);
          s.at('still');
          k.to(35, 1.8);
          k.to(5, 1.8, { delay: 2.2 });
          s.at('best');
          k.to(40, 1.2);
          s.at('law');
          knife.pulse(0.9, { by: 1.6 });
          sum.pulse(0.9, { by: 1.12, delay: 1.8 });
        },
        ask: { q: '$(25+4)\\times8$，小明写成 $25\\times8+4$。他写得对吗？', options: ['对，加 4 就行了', '不对，少乘了一次'], answer: 1, why: '括号里有两个数，每一个都要乘 8。看看图就知道他丢了多少。' },
      },
      {
        title: '少乘了一块',
        say: '画出来看。[gold]25 个金的一排，后面跟着 4 个粉的，[eight]一共 8 排。[bad]小明的算式，是金的 8 排全要，[one]粉的只要了一排，[lost]剩下 7 排全丢了！[good]粉的也得乘 8，32 个。[sum]200 加 32，等于 232。',
        draw(s) {
          const u = 36;
          const [X, Y] = [95, 90];
          const g = s.num(0);
          const p = s.num(0);
          const lose = s.num(0);
          s.custom((ctx, { c }) => field(ctx, c, X, Y, 29, 8, u, (i, j) => (i < 25 ? ['gold', clamp(g.v - j)] : [lose.v > 0.5 && j > 0 ? 'red' : 'pink', clamp(p.v - j) * (j > 0 ? 1 - 0.85 * lose.v : 1), 34]))).show(0.2);
          s.at(0.2);
          g.to(1, 0.4);
          s.at('gold', 0.8);
          p.to(1, 0.4);
          s.at('eight');
          g.to(8, 1);
          p.to(8, 1);
          s.group(s.label('25', [X + 12.5 * u, 52], { size: 46, c: 'gold' }), s.label('4', [X + 27 * u + 34, 52], { size: 46, c: 'pink' }), s.label('8', [54, Y + 4 * u], { size: 46 })).show(0.4);
          s.at('bad');
          const e1 = s.tex('\\gold{25\\times8}+\\pink{4}', [640, 455], { size: 76 });
          e1.show();
          s.at('one');
          lose.to(1, 0.8);
          s.at('lost');
          const x = s.label('丢了 7 排', [X + 27 * u + 34, Y + 4.5 * u], { size: 38, c: 'red', weight: 700, bg: true });
          x.pop();
          s.line([450, 490], [830, 420], { c: 'red', w: 7 }).draw(0.4, { delay: 0.6 });
          s.at('good');
          x.hide(0.3);
          lose.to(0, 0.8);
          const e2 = s.tex('\\gold{25\\times8}+\\pink{4\\times8}', [640, 550], { size: 76 });
          e2.show();
          s.at('sum');
          e2.move([-190, 0], 0.5);
          s.tex('=232', [838, 550], { size: 76, c: 'green' }).pop(0.5, { delay: 0.4 });
        },
      },
      {
        title: '倒过来用',
        say: '会切开，也要会拼上。[q]99 个 47，再加一个 47，等于多少？[n99]别去算 99 乘 47，看图：[one]就差这一个，补上，[hund]正好是 100 个 47。[ans]4700！[fin]算之前先看一眼：谁能换座位，谁能切开，谁能拼上。',
        draw(s) {
          const n = s.num(0);
          const last = s.num(0);
          const [L, T, W, H] = [70, 50, 62, 56];
          const eq = s.tex('99\\times47+47', [980, 130], { size: 78 });
          s.at(0);
          s.custom((ctx, { c }) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '28px KaTeX_Main, serif';
            for (let i = 0; i < 100; i++) {
              const end = i === 99;
              const a = end ? last.v : clamp(n.v - i);
              const x = L + (i % 10) * W + (end ? (1 - clamp(last.v * 1.4 - 0.4)) * 240 : 0);
              const y = T + Math.floor(i / 10) * H;
              if (a <= 0.01) continue;
              ctx.beginPath();
              ctx.roundRect(x + 3, y + 3, W - 6, H - 6, 8);
              ctx.fillStyle = c(end ? 'pink' : 'gold', 0.3 * a);
              ctx.fill();
              ctx.strokeStyle = c(end ? 'pink' : 'gold', 0.9 * a);
              ctx.lineWidth = 2;
              ctx.stroke();
              ctx.fillStyle = c('ink', a);
              ctx.fillText('47', x + W / 2, y + H / 2 + 1);
            }
          }).show(0.2);
          s.at(0.4);
          n.to(99, 2.4, { ease: 'lin' });
          s.at('q');
          eq.write(1);
          s.at('n99');
          const hole = s.rect(L + 9 * W + 3, T + 9 * H + 3, W - 6, H - 6, { c: 'pink', w: 5, dash: true });
          hole.draw(0.5);
          s.at('one');
          last.to(1, 1.1);
          s.at('hund');
          s.rect(L - 4, T - 4, 10 * W + 8, 10 * H + 8, { c: 'green', w: 7 }).draw(0.9);
          const e2 = s.tex('=\\;100\\times47', [980, 260], { size: 78, c: 'green' });
          e2.show(0.4);
          s.at('ans');
          s.tex('=\\;4700', [980, 400], { size: 110, c: 'green' }).pop();
          s.at('fin');
          s.group(['换座位', '切开', '拼上'].map((t, i) => s.label(t, [810 + i * 165, 545], { size: 46, c: ['blue', 'gold', 'pink'][i], weight: 700 }))).pop(0.4, { gap: 0.9, delay: 1 });
        },
      },
    ],
  };
};
