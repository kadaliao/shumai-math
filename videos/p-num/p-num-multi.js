// 多位数乘除法
// 核心画面：23×14 是一片格子，拆成上面 10 排、下面 4 排；竖式每写一行，就是图上的一片
export default ({ range, clamp }) => {
  // 一片 23 列的格子，cell(列, 行) 返回 [颜色, 透明度]
  const board = (ctx, c, X, Y, u, rows, cell, cols = 23) => {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const [col, a] = cell(i, j);
        if (a <= 0.01) continue;
        ctx.fillStyle = c(col, 0.5 * a);
        ctx.fillRect(X + i * u + 1, Y + j * u + 1, u - 2, u - 2);
        ctx.strokeStyle = c(col, 0.9 * a);
        ctx.lineWidth = 1.2;
        ctx.strokeRect(X + i * u + 1, Y + j * u + 1, u - 2, u - 2);
      }
    }
  };
  // 竖式里的一个数：按数位摆好，个位在 x0
  const X0 = 1100;
  const W = 80;
  const put = (s, str, y, o = {}) => {
    const { shift = 0, faint, ...rest } = o;
    const g = String(str).split('').reverse();
    return s.group(g.map((d, k) => s.label(d, [X0 - (k + shift) * W, y], { size: 84, font: 'serif', ...rest, ...(faint === k ? { c: 'faint' } : {}) })));
  };

  return {
    scenes: [
      {
        title: '口诀表不够用',
        say: '一箱苹果 23 个，[n14]14 箱，一共多少个？[tab]口诀表最多背到 9 乘 9，只能盖住这么一小角。[split]小明说：拆开呗！[a]20 乘 10，200；[b]3 乘 4，12。[c]合起来，212 个。他算对了吗？',
        draw(s) {
          const u = 30;
          const [X, Y] = [70, 130];
          const n = s.num(1);
          s.at(0);
          s.custom((ctx, { c, a }) => {
            for (let j = 0; j < 14; j++) {
              const q = clamp(n.v - j) * a;
              if (q <= 0.01) continue;
              for (let i = 0; i < 23; i++) {
                ctx.beginPath();
                ctx.arc(X + (i + 0.5) * u, Y + (j + 0.5) * u, 10, 0, 7);
                ctx.fillStyle = c('red', 0.85 * q);
                ctx.fill();
              }
            }
          }).show(0.4);
          s.label('23', [X + 11.5 * u, 84], { size: 56 }).show(0.4);
          s.at('n14');
          n.to(14, 1.6);
          s.label('14', [X + 23 * u + 48, Y + 7 * u], { size: 56 }).show(0.4);
          s.tex('23\\times14=\\,?', [1040, 110], { size: 76 }).show(0.4, { delay: 0.6 });
          s.at('tab');
          const win = s.rect(X, Y, 9 * u, 9 * u, { c: 'violet', w: 7, fill: 0.25 });
          win.draw(0.8);
          const wl = s.label('口诀表', [X + 4.5 * u, Y + 4.5 * u], { size: 52, bg: true, c: 'violet', weight: 700 });
          wl.show(0.4, { delay: 0.5 });
          s.at('split').group(win, wl).hide(0.4);
          s.at('a');
          s.rect(X, Y, 20 * u, 10 * u, { c: 'gold', w: 6, fill: 0.2 }).draw(0.8);
          s.tex('\\gold{20\\times10}=200', [1040, 270], { size: 60 }).show(0.4);
          s.at('b');
          s.rect(X + 20 * u, Y + 10 * u, 3 * u, 4 * u, { c: 'green', w: 6, fill: 0.2 }).draw(0.8);
          s.tex('\\green{3\\times4}=12', [1040, 360], { size: 60 }).show(0.4);
          s.at('c');
          s.label('212 个？', [1040, 490], { size: 76, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '小明把 $23\\times14$ 拆成 $20\\times10$ 和 $3\\times4$，得 212。对吗？', options: ['对，两个数都拆开算了', '不对，少算了两块', '不对，算多了'], answer: 1, why: '看图：左上一块、右下一块数过了，右上和左下还没人管呢。' },
      },
      {
        title: '四块拼图',
        say: '看图，还空着两块。[c1]左上角，20 乘 10，200。[c2]右上角，3 乘 10，30。[c3]左下角，20 乘 4，80。[c4]右下角，3 乘 4，12。[sum]四块一个都不能少，加起来，[ans]322 个。',
        draw(s) {
          const u = 30;
          const [X, Y] = [90, 110];
          const g = 16;
          const parts = [
            { m: 'c1', x: 0, y: 0, w: 20, h: 10, c: 'gold', t: '200' },
            { m: 'c2', x: 20, y: 0, w: 3, h: 10, c: 'orange', t: '30' },
            { m: 'c3', x: 0, y: 10, w: 20, h: 4, c: 'blue', t: '80' },
            { m: 'c4', x: 20, y: 10, w: 3, h: 4, c: 'green', t: '12' },
          ];
          const ps = parts.map((p) => {
            const x = X + p.x * u + (p.x ? g : 0);
            const y = Y + p.y * u + (p.y ? g : 0);
            const on = s.num(p.m === 'c1' || p.m === 'c4' ? 0.35 : 0);
            const cells = s.custom((ctx, { c }) => board(ctx, c, x, y, u, p.h, () => [p.c, on.v], p.w));
            const box = s.rect(x, y, p.w * u, p.h * u, { c: p.c, w: 5 });
            const t = s.label(p.t, [x + (p.w * u) / 2, y + (p.h * u) / 2], { size: p.w > 5 ? 84 : 46, bg: true, c: p.c, weight: 700 });
            return { ...p, on, cells, box, tag: t };
          });
          s.at(0);
          s.group(ps.map((p) => p.cells)).show(0.3);
          s.group([['20', X + 10 * u, 66, 'gold'], ['3', X + 21.5 * u + g, 66, 'orange'], ['10', 50, Y + 5 * u, 'ink'], ['4', 50, Y + 12 * u + g, 'ink']].map(([t, x, y, c]) => s.label(t, [x, y], { size: 48, c }))).show(0.4);
          const holes = [ps[1], ps[2]].map((p) => s.rect(X + p.x * u + (p.x ? g : 0), Y + p.y * u + (p.y ? g : 0), p.w * u, p.h * u, { c: 'pink', w: 5, dash: true }));
          s.at(0.6).group(holes).draw(0.6, { gap: 0.3 });
          ['c1', 'c2', 'c3', 'c4'].forEach((m, i) => {
            s.at(m);
            if (i === 1 || i === 2) holes[i - 1].hide(0.2);
            ps[i].on.to(1, 0.6);
            ps[i].box.draw(0.6);
            s.at(m, 0.9);
            ps[i].tag.pop();
          });
          s.at('sum');
          const col = ps.map((p, i) => s.label(p.t, [1080, 110 + i * 88], { size: 72, font: 'serif', c: p.c, dir: 'left', gap: 0 }));
          s.group(col).show(0.4, { gap: 0.25 });
          s.label('+', [920, 374], { size: 72 }).show(0.4, { delay: 0.8 });
          s.line([890, 428], [1100, 428], { c: 'ink', w: 5 }).draw(0.4, { delay: 1 });
          s.at('ans');
          s.label('322', [1086, 500], { size: 104, font: 'serif', c: 'ink', dir: 'left', gap: 0 }).pop();
        },
      },
      {
        title: '竖式的两行',
        say: '四块太零碎，竖式把它们并成两行。[r1]先用个位的 4 去乘 23，就是下面这 4 排，[n92]92 个。[r2]再用十位的 1 去乘 23，就是上面这 10 排，[n230]230 个。[add]两行一加，322。竖式每写一行，就是图上的一片。',
        draw(s) {
          const u = 26;
          const [X, Y] = [100, 130];
          const top = s.num(0.35);
          const low = s.num(0.35);
          s.at(0);
          s.custom((ctx, { c }) => board(ctx, c, X, Y, u, 14, (i, j) => (j < 10 ? ['gold', top.v] : ['blue', low.v]))).show(0.4);
          s.group(s.label('10', [58, Y + 5 * u], { size: 44, c: 'gold' }), s.label('4', [58, Y + 12 * u], { size: 44, c: 'blue' }), s.label('23', [X + 11.5 * u, 88], { size: 44 })).show(0.4);
          const a = put(s, '23', 90);
          const b1 = s.label('4', [X0, 180], { size: 84, font: 'serif', c: 'blue' });
          const b2 = s.label('1', [X0 - W, 180], { size: 84, font: 'serif', c: 'gold' });
          s.group(a, b1, b2, s.label('×', [X0 - 3 * W, 180], { size: 70 })).show(0.4);
          s.line([X0 - 3.5 * W, 236], [X0 + 50, 236], { c: 'ink', w: 5 }).draw(0.5);
          s.at('r1');
          b1.pulse(0.7, { by: 1.5 });
          low.to(1, 0.6);
          s.rect(X, Y + 10 * u, 23 * u, 4 * u, { c: 'blue', w: 6 }).draw(0.8);
          s.at('n92');
          const r1 = put(s, '92', 300, { c: 'blue' });
          r1.show(0.4);
          s.label('4 排', [X0 + 105, 300], { size: 36, c: 'blue' }).show(0.4);
          s.at('r2');
          b2.pulse(0.7, { by: 1.5 });
          top.to(1, 0.6);
          s.rect(X, Y, 23 * u, 10 * u, { c: 'gold', w: 6 }).draw(0.8);
          s.at('n230');
          put(s, '230', 395, { c: 'gold', faint: 0 }).show(0.4);
          s.label('10 排', [X0 + 115, 395], { size: 36, c: 'gold' }).show(0.4);
          s.at('add');
          s.group(s.line([X0 - 3.5 * W, 455], [X0 + 50, 455], { c: 'ink', w: 5 }), s.label('+', [X0 - 3 * W, 395], { size: 70 })).show(0.4);
          const r = put(s, '322', 525);
          r.show(0.4, { delay: 0.5 });
          r.pulse(0.7, { by: 1.2, delay: 1.2 });
          for (const [v, d] of [[low, 2.2], [top, 3]]) {
            v.to(0.35, 0.3, { delay: d });
            v.to(1, 0.5, { delay: d + 0.4 });
          }
        },
      },
      {
        title: '为什么往左挪',
        say: '第二行写的明明是 23，[shift]为什么要往左挪一格？[ten]因为这个 1 站在十位上，它是 10 排。[zero]23 个十就是 230，末尾的 0 懒得写而已。[wrong]要是忘了挪，[one]10 排就缩成了 1 排，[sum]92 加 23，才 115。[lost]丢了整整 9 排！',
        draw(s) {
          const u = 26;
          const [X, Y] = [100, 130];
          const keep = s.num(1);
          s.at(0);
          s.custom((ctx, { c }) => board(ctx, c, X, Y, u, 14, (i, j) => (j < 9 ? ['gold', keep.v] : j < 10 ? ['gold', 1] : ['blue', 1]))).show(0.4);
          s.group(put(s, '23', 90), s.label('4', [X0, 180], { size: 84, font: 'serif', c: 'blue' }), s.label('×', [X0 - 3 * W, 180], { size: 70 }), s.line([X0 - 3.5 * W, 236], [X0 + 50, 236], { c: 'ink', w: 5 }), put(s, '92', 300, { c: 'blue' })).show(0.4);
          const one = s.label('1', [X0 - W, 180], { size: 84, font: 'serif', c: 'gold' });
          one.show(0.4);
          const mv = s.num(0);
          const row = s.group(['3', '2'].map((d, k) => s.label(d, () => [X0 - (k + mv.v) * W, 395], { size: 84, font: 'serif', c: 'gold' })));
          row.show(0.4);
          s.at('shift');
          mv.to(1, 0.8);
          s.at('ten');
          one.pulse(0.8, { by: 1.6 });
          const br = s.rect(X, Y, 23 * u, 10 * u, { c: 'gold', w: 6 });
          br.draw(0.8);
          const lab = s.label('1 个十 = 10 排', [X + 11.5 * u, Y + 5 * u], { size: 52, bg: true, c: 'gold' });
          lab.pop(0.5, { delay: 0.6 });
          s.at('zero');
          const z = s.label('0', [X0, 395], { size: 84, font: 'serif', c: 'faint' });
          z.pop();
          const eq = s.label('23 个十 = 230', [X0 - W, 490], { size: 44, c: 'gold' });
          eq.show(0.4, { delay: 0.3 });
          s.at('wrong').group(z, lab, br, eq).hide(0.3);
          mv.to(0, 0.7, { delay: 0.2 });
          s.at('one');
          keep.to(0.12, 0.8);
          s.at('sum');
          s.group(s.line([X0 - 3.5 * W, 455], [X0 + 50, 455], { c: 'ink', w: 5 }), s.label('+', [X0 - 3 * W, 395], { size: 70 })).show(0.3);
          put(s, '115', 525, { c: 'red' }).pop(0.4, { delay: 0.5 });
          s.at('lost');
          s.rect(X, Y, 23 * u, 9 * u, { c: 'red', w: 5, dash: true }).draw(0.7);
          s.label('丢了 9 排', [X + 11.5 * u, Y + 4.5 * u], { size: 56, c: 'red', weight: 700 }).pop(0.4, { delay: 0.3 });
        },
      },
      {
        title: '换个箱数',
        say: '箱数换一换。[k12]12 箱，下面剩两排，46，加 230，276。[k19]19 箱，下面有 9 排，207，加 230，437。[same]上面那 10 排，一直都是 230。拆开以后，各算各的，最后合起来。',
        draw(s) {
          const k = s.num(14, { min: 10, max: 19, step: 1, label: '箱数', fmt: (v) => `${Math.round(v)} 箱` });
          const K = () => Math.round(k.v);
          const u = 25;
          const [X, Y] = [110, 100];
          s.at(0);
          s.custom((ctx, { c }) => board(ctx, c, X, Y, u, 19, (i, j) => (j < 10 ? ['gold', 1] : ['blue', clamp(k.v - j)]))).show(0.4);
          s.label('23', [X + 11.5 * u, 60], { size: 44 }).show(0.4);
          s.label('10', [66, Y + 5 * u], { size: 44, c: 'gold' }).show(0.4);
          s.label(() => (K() > 10 ? String(K() - 10) : ' '), () => [66, Y + (10 + (k.v - 10) / 2) * u], { size: 44, c: 'blue' }).show(0.4);
          s.tex(() => `23\\times${K()}`, [980, 120], { size: 88 }).show(0.4);
          const g = s.tex('\\gold{23\\times10=230}', [980, 260], { size: 66 });
          g.show(0.4);
          s.tex(() => `\\blue{23\\times${K() - 10}=${23 * (K() - 10)}}`, [980, 360], { size: 66 }).show(0.4);
          s.tex(() => `230+${23 * (K() - 10)}=${23 * K()}`, [985, 490], { size: 62 }).show(0.4);
          s.at('k12', -0.4);
          k.to(12, 0.8);
          s.at('k19', -0.4);
          k.to(19, 1.2);
          s.at('same');
          s.rect(X, Y, 23 * u, 10 * u, { c: 'gold', w: 7 }).draw(0.8);
          g.pulse(0.8, { by: 1.15 });
          k.to(14, 2, { delay: 1.8 });
        },
      },
      {
        title: '倒过来就是除法',
        say: '倒过来想：[q]322 个苹果，每箱装 23 个，能装几箱？[big]先来一大批，10 箱，用掉 230 个，[left]还剩 92 个。[four]再装 4 箱，又是 92 个，[done]正好装完，14 箱。[fin]乘法是一片一片拼起来，除法是一片一片拿走。再大的数，也能拆成你会算的。',
        draw(s) {
          const n = s.num(0);
          const u = 26;
          const [X, Y] = [100, 140];
          s.at(0);
          s.label(() => `还剩 **${322 - 23 * Math.round(n.v)}** 个`, [X + 11.5 * u, 80], { size: 60, c: 'red' }).show(0.4);
          s.custom((ctx, { c }) => {
            ctx.strokeStyle = c('faint', 0.7);
            ctx.lineWidth = 2;
            for (let j = 0; j < 14; j++) ctx.strokeRect(X, Y + j * u + 1, 23 * u, u - 2);
            board(ctx, c, X, Y, u, 14, (i, j) => [j < 10 ? 'gold' : 'blue', clamp(n.v - j)]);
          }).show(0.4);
          const D = { size: 78, font: 'serif' };
          const [y0, y1, y2, y3, y4, y5] = [90, 185, 275, 375, 465, 565];
          s.at('q');
          s.group(put(s, '322', y1, D), s.label('23', [X0 - 3.7 * W, y1], D)).show(0.4);
          s.path([[X0 - 2.95 * W, 232], [X0 - 2.75 * W, 185], [X0 - 2.9 * W, 137], [X0 + 60, 137]], { c: 'ink', w: 5 }).draw(0.6);
          s.at('big');
          n.to(10, 1.6);
          s.label('1', [X0 - W, y0], { ...D, c: 'gold' }).pop();
          put(s, '23', y2, { ...D, c: 'gold', shift: 1 }).show(0.4, { delay: 0.7 });
          s.at('left');
          s.line([X0 - 2.6 * W, 325], [X0 + 60, 325], { c: 'dim', w: 4 }).draw(0.3);
          put(s, '92', y3, D).show(0.4, { delay: 0.2 });
          s.at('four');
          n.to(14, 1.2);
          s.label('4', [X0, y0], { ...D, c: 'blue' }).pop();
          put(s, '92', y4, { ...D, c: 'blue' }).show(0.4, { delay: 0.6 });
          s.at('done');
          s.line([X0 - 2.6 * W, 515], [X0 + 60, 515], { c: 'dim', w: 4 }).draw(0.3);
          s.label('0', [X0, y5], { ...D, c: 'green' }).pop(0.4, { delay: 0.2 });
          s.at('fin');
          n.to(0, 1.4);
          n.to(10, 1, { delay: 1.7 });
          n.to(14, 0.8, { delay: 2.9 });
          n.to(10, 0.8, { delay: 4.4 });
          n.to(0, 1, { delay: 5.4 });
          n.to(14, 1.4, { delay: 7 });
        },
      },
    ],
  };
};
