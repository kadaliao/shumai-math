// 加法与减法
// 核心画面：从 5 个鸡蛋里挪 2 个，把蛋盒补满十个；小棒满十根就捆成一捆，不够减就拆开一捆
export default ({ range, lerp, clamp }) => {
  const egg = (ctx, x, y, size, a) => {
    if (a <= 0.01) return;
    ctx.globalAlpha = a;
    ctx.fillStyle = '#fff';
    ctx.font = `${size}px "PingFang SC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('🥚', x, y);
  };
  // 蛋盒：两排，一排 5 个圆窝
  const U = 104;
  const nest = (L, T) => (i) => [L + U * ((i % 5) + 0.5), T + U * (Math.floor(i / 5) + 0.5)];
  const carton = (s, L, T, c = 'orange') => s.custom((ctx, { c: col, p }) => {
    ctx.beginPath();
    ctx.roundRect(L - 14, T - 14, 5 * U + 28, 2 * U + 28, 26);
    ctx.fillStyle = col(c, 0.12);
    ctx.fill();
    ctx.strokeStyle = col(c);
    ctx.lineWidth = 5;
    ctx.stroke();
    for (let i = 0; i < 10 * p; i++) {
      const [x, y] = nest(L, T)(i);
      ctx.beginPath();
      ctx.arc(x, y, 42, 0, 7);
      ctx.strokeStyle = col(c, 0.5);
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  });
  // 小棒：一根，一捆（10 根加一道绳子）
  const stick = (ctx, col, x, y, h, w = 9) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y - h / 2);
    ctx.lineTo(x, y + h / 2);
    ctx.stroke();
  };
  const HB = 120;
  const bundle = (ctx, c, x, y, col = 'orange', a = 1, open = 0) => {
    for (let k = 0; k < 10; k++) stick(ctx, c(col, 0.9 * a), x + (k - 4.5) * 7.6, y, HB, 5.4);
    ctx.strokeStyle = c('pink', a * (1 - open));
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(x - 41, y);
    ctx.lineTo(x + 41, y);
    ctx.stroke();
  };
  // 右边的竖式
  const sheet = (s, a, op, b) => {
    const [T, O] = [1050, 1130];
    const put = (str, x, y, o = {}) => s.label(str, [x, y], { size: 76, font: 'serif', ...o });
    return {
      a: [put(a[0], T, 190), put(a[1], O, 190)],
      b: [put(op, 960, 290), put(b[0], T, 290), put(b[1], O, 290)],
      line: s.line([925, 345], [1175, 345], { c: 'ink', w: 4 }),
      ones: (v, c) => put(v, O, 402, { c }),
      tens: (v, c) => put(v, T, 402, { c }),
      T, O,
    };
  };

  return {
    scenes: [
      {
        title: '手指不够用',
        say: '8 加 5，掰着手指头算。[eight]先伸出 8 根，[two]再伸两根……[out]糟糕，手指用光了，还有 3 个没地方数！[egg]换成鸡蛋试试：[box]盒子里有 8 个，[five]外面有 5 个。[q]怎么才能一眼看出一共几个？',
        draw(s) {
          const n = s.num(0);
          const hands = s.custom((ctx, { c }) => {
            for (let h = 0; h < 2; h++) {
              const cx = h ? 795 : 405;
              const f = h ? 1 : -1;
              ctx.fillStyle = c('orange', 0.3);
              ctx.strokeStyle = c('orange', 0.9);
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.roundRect(cx - 92, 330, 184, 170, 40);
              ctx.fill();
              ctx.stroke();
              for (let k = 0; k < 5; k++) {
                const i = h ? 5 + k : 4 - k; // k = 0 是大拇指，靠里
                const up = clamp(n.v - i);
                const lit = up > 0.5;
                ctx.save();
                if (k === 0) {
                  ctx.translate(cx - f * 96, 430);
                  ctx.rotate(-f * 0.75);
                } else ctx.translate(cx + f * (k - 2.5) * 46, 340);
                const len = lerp(26, [96, 128, 146, 134, 104][k], up);
                ctx.beginPath();
                ctx.roundRect(-19, -len, 38, len + 14, 19);
                ctx.fillStyle = c(lit ? 'gold' : 'orange', lit ? 0.75 : 0.25);
                ctx.fill();
                ctx.strokeStyle = c(lit ? 'gold' : 'orange', 0.95);
                ctx.stroke();
                ctx.restore();
              }
            }
          });
          s.at(0).group(hands).show(0.4);
          const eq = s.tex('8+5=\\;?', [600, 105], { size: 84 });
          eq.show();
          s.at('eight');
          n.to(8, 1.3, { ease: 'lin' });
          s.at('two');
          n.to(10, 0.7);
          s.at('out');
          const left = s.swarm(3, { r: 20, c: 'pink', layout: (i) => [1020 + i * 66, 330] });
          left.pop(0.4);
          const say = s.label('放不下了', [1086, 410], { size: 44, c: 'pink' });
          say.show();
          s.at('egg', -0.1).group(hands, left, say, eq).hide(0.4);
          const L = 110;
          const T = 220;
          const box = carton(s, L, T);
          const eggs = s.swarm(13, { shape: 'text', r: 38, text: () => '🥚', layout: (i) => (i < 8 ? nest(L, T)(i) : [800 + ((i - 8) % 3) * 120, 262 + Math.floor((i - 8) / 3) * 124]) });
          s.at('egg', 0.3);
          box.show(0.4);
          s.at('box');
          eggs.fadeOnly(null, 0, 0);
          eggs.show(0);
          eggs.fadeOnly((i) => i < 8, 1, 0.25, { gap: 0.08 });
          s.at('five');
          eggs.fadeOnly((i) => i >= 8, 1, 0.25);
          s.group(s.label('8 个', [L + 2.5 * U, 500], { size: 52, c: 'orange' }), s.label('5 个', [920, 500], { size: 52, c: 'gold' })).show(0.4);
          s.at('q');
          s.tex('8+5=\\;?', [600, 105], { size: 84 }).pop();
        },
        ask: { q: '先动哪几个鸡蛋，就能一眼看出总数？', options: ['不动，接着数 9、10、11……', '从外面拿两个，先把盒子补满', '从盒子里拿几个出来'], answer: 1, why: '盒子里还空着两个窝。补满就是整整 10 个，10 再加几，看一眼就知道。' },
      },
      {
        title: '凑满一盒',
        say: '盒子里空着两个窝。[move]那就从外面挪两个过来，[full]满了，正好 10 个！[left]外面还剩 3 个，[sum]10 加 3，13。[why]8 找 2 凑成十，所以把 5 拆成 2 和 3。[name]这个办法就叫凑十。外面换成别的数，也一样好用。',
        draw(s) {
          const b = s.num(5, { min: 2, max: 9, step: 1, label: '外面的鸡蛋', fmt: (v) => `${Math.round(v)} 个` });
          const m = s.num(0);
          const L = 110;
          const T = 150;
          const B = () => Math.round(b.v);
          const box = carton(s, L, T);
          const full = s.custom((ctx, { c }) => {
            ctx.beginPath();
            ctx.roundRect(L - 14, T - 14, 5 * U + 28, 2 * U + 28, 26);
            ctx.strokeStyle = c('green', clamp(m.v * 3 - 2));
            ctx.lineWidth = 9;
            ctx.stroke();
          });
          const eggs = s.custom((ctx, { a }) => {
            for (let i = 0; i < 8; i++) egg(ctx, ...nest(L, T)(i), 76, a);
            for (let j = 0; j < 9; j++) {
              const out = [830 + (j % 3) * 120, 150 + Math.floor(j / 3) * 112];
              // 前两个住进空窝，后面的往前补位
              const to = j < 2 ? nest(L, T)(8 + j) : [830 + ((j - 2) % 3) * 120, 150 + Math.floor((j - 2) / 3) * 112];
              const q = j < 2 ? clamp(m.v * 1.6 - j * 0.3) : clamp(m.v * 3 - 2);
              const e = q * q * (3 - 2 * q);
              egg(ctx, lerp(out[0], to[0], e), lerp(out[1], to[1], e) - Math.sin(e * Math.PI) * (j < 2 ? 60 : 0), 76, a * clamp(b.v - j));
            }
          });
          s.at(0).group(box, full, eggs).show(0.4);
          const holes = s.group([8, 9].map((i) => s.circle(nest(L, T)(i), 42, { c: 'pink', w: 6 })));
          s.at(0.4);
          holes.draw(0.5, { gap: 0.2 });
          s.at('move');
          m.to(1, 1.3);
          holes.hide(0.4, { delay: 1 });
          const ten = s.label('10', [L + 2.5 * U, 420], { size: 72, c: 'green', weight: 700 });
          s.at('full');
          ten.pop();
          s.at('left');
          const rest = s.label(() => String(B() - 2), [950, 470], { size: 72, c: 'gold', weight: 700 });
          rest.pop();
          s.at('sum');
          const eq = s.tex(() => `8+\\gold{${B()}}=\\green{10}+\\gold{${B() - 2}}=${B() + 8}`, [560, 565], { size: 78 });
          eq.write(1.2);
          s.at('why');
          const split = s.label(() => `${B()} 拆成 2 和 ${B() - 2}`, [950, 565], { size: 44, c: 'gold' });
          eq.move([-150, 0], 0.6);
          s.wait(0.4);
          split.show();
          s.at('name');
          b.to(7, 0.9);
          b.to(9, 0.8, { delay: 1.4 });
          b.to(5, 0.8, { delay: 2.8 });
        },
      },
      {
        title: '拆开一盒',
        say: '反过来，有 15 个鸡蛋，[use]做蛋糕要用掉 8 个。[loose]外面零散的只有 5 个，不够拿。[open]别慌，打开那一整盒，[take]从里面拿走 8 个，[two]盒子里剩两个。[add]加上外面的 5 个，[seven]还有 7 个。这叫破十。',
        draw(s) {
          const L = 110;
          const T = 190;
          const box = carton(s, L, T);
          const eggs = s.swarm(15, { shape: 'text', r: 38, text: () => '🥚', layout: (i) => (i < 10 ? nest(L, T)(i) : [830 + ((i - 10) % 3) * 120, 232 + Math.floor((i - 10) / 3) * 124]) });
          s.at(0).group(box, eggs).show(0.4);
          const eq = s.tex('15-\\pink{8}', [560, 92], { size: 84 });
          s.at('use');
          eq.pop();
          s.at('loose');
          const ring = s.rect(766, 170, 366, 250, { c: 'gold', w: 5, dash: true });
          ring.draw(0.6);
          const no = s.label('只有 5 个', [950, 480], { size: 46, c: 'gold' });
          no.show();
          s.at('open');
          ring.hide(0.3);
          box.pulse(0.6, { by: 1.4 });
          s.at('take');
          eggs.arrange((i) => [120 + i * 60, 700], 0.8, { only: (i) => i < 8, gap: 0.08 });
          eggs.fadeOnly((i) => i < 8, 0, 0.5, { delay: 0.3, gap: 0.08 });
          s.label('拿走 8 个', [L + 2.5 * U, 480], { size: 46, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('two');
          s.group([8, 9].map((i) => s.circle(nest(L, T)(i), 44, { c: 'green', w: 6 }))).draw(0.5);
          s.at('add');
          s.label('+', [707, 296], { size: 84, c: 'ink' }).pop();
          no.set('外面 5 个').pulse(0.6, { by: 1.2, delay: 0.3 });
          s.at('seven');
          const r = s.tex('15-\\pink{8}=\\green{2}+\\gold{5}=7', [560, 575], { size: 80 });
          r.write(1.2);
          s.group([8, 9, 10, 11, 12, 13, 14].map((i) => s.circle(i < 10 ? nest(L, T)(i) : [830 + ((i - 10) % 3) * 120, 232 + Math.floor((i - 10) / 3) * 124], 52, { c: 'ink', w: 3 }))).draw(0.4, { gap: 0.12, delay: 0.5 });
        },
      },
      {
        title: '捆一捆，进一位',
        say: '数再大一点，就用小棒，10 根捆成一捆。[a]37，3 捆加 7 根；[b]28，两捆加 8 根。[ones]先合零散的：7 加 8，15 根。[tie]够捆一捆了！[carry]新的一捆搬到左边去，右边剩 5 根。[tens]左边 3 捆、两捆，再加新来的一捆，一共 6 捆。[res]65！竖式里那个小小的 1，就是新捆的这一捆。',
        draw(s) {
          const g = s.num(0); // 十根收拢
          const mv = s.num(0); // 搬到左边
          const A = s.num(0);
          const B = s.num(0);
          const TX = (i) => 110 + i * 104;
          const OX = (i) => 500 + i * 44;
          const [Y1, Y2] = [170, 430];
          const zone = s.group(s.line([444, 70], [444, 540], { c: 'faint', w: 3, dash: true }), s.label('几捆', [240, 50], { size: 34, c: 'orange' }), s.label('几根', [660, 50], { size: 34, c: 'blue' }));
          const art = s.custom((ctx, { c }) => {
            for (let i = 0; i < 3; i++) bundle(ctx, c, TX(i), Y1, 'orange', clamp(A.v * 3 - i));
            for (let i = 0; i < 2; i++) bundle(ctx, c, TX(i), Y2, 'orange', clamp(B.v * 3 - i));
            // 7 + 8 根，前 10 根（上面 7 根和下面 3 根）收成一捆
            const [gx, gy] = [lerp(660, TX(2), mv.v), lerp(300, Y2, mv.v)];
            for (let k = 0; k < 15; k++) {
              const top = k < 7;
              const from = top ? [OX(k), Y1] : [OX(k - 7), Y2];
              const a = clamp((top ? A.v : B.v) * 9 - (top ? k : k - 7));
              if (k < 10) stick(ctx, c(g.v > 0.5 ? 'gold' : 'blue', a), lerp(from[0], gx + (k - 4.5) * 7.6, g.v), lerp(from[1], gy, g.v), lerp(130, HB, g.v), lerp(9, 5.4, g.v));
              else stick(ctx, c('blue', a), from[0], from[1], 130);
            }
            if (g.v > 0.9) {
              ctx.strokeStyle = c('pink', clamp((g.v - 0.9) * 10));
              ctx.lineWidth = 9;
              ctx.beginPath();
              ctx.moveTo(gx - 41, gy);
              ctx.lineTo(gx + 41, gy);
              ctx.stroke();
            }
          });
          const v = sheet(s, '37', '+', '28');
          s.at(0).group(zone, art).show(0.4);
          s.at('a');
          A.to(1, 1.1, { ease: 'lin' });
          s.group(v.a).show();
          s.at('b');
          B.to(1, 1.1, { ease: 'lin' });
          s.group(v.b, v.line).show();
          s.at('ones').group(v.a[1], v.b[2]).color('blue');
          s.group(v.a[1], v.b[2]).pulse(0.8, { by: 1.25 });
          const n15 = s.label('15 根', [960, 480], { size: 52, c: 'blue' });
          s.wait(0.8);
          n15.pop();
          s.at('tie');
          g.to(1, 1);
          s.at('carry');
          mv.to(1, 1.1);
          n15.hide(0.3);
          s.wait(0.7);
          const one = s.label('1', [v.T - 6, 118], { size: 44, c: 'gold', font: 'serif' });
          one.pop();
          one.pulse(0.8, { by: 1.5, delay: 0.5 });
          v.ones('5', 'blue').pop(0.5, { delay: 0.4 });
          s.at('tens').group(v.a[0], v.b[1]).color('orange');
          s.group(v.a[0], v.b[1], one).pulse(0.7, { by: 1.25, gap: 0.45 });
          s.at('res', -0.2);
          v.tens('6', 'orange').pop();
          s.at('res', 1.6);
          one.pulse(1, { by: 1.6 });
          s.rect(TX(2) - 50, Y2 - 72, 100, 144, { c: 'gold', w: 5 }).draw(0.7);
        },
        ask: { q: '再算 52 减 27。右边 2 减 7，不够减，怎么办？', options: ['倒过来，用 7 减 2', '从左边借一捆，拆开再减', '不够减就写 0'], answer: 1, why: '手里只有 2 根，拿不出 7 根。可是左边还有 5 捆呢，拆一捆就有了。' },
      },
      {
        title: '拆一捆，退一位',
        say: '52，是 5 捆加两根。[no]要拿走 7 根，可零散的只有两根。[borrow]从左边借一捆，[untie]解开绳子，变成 10 根，[twelve]和原来的两根合起来，12 根。[take]拿走 7 根，剩 5 根。[four]左边已经借走一捆，只剩 4 捆，[take2]再拿走两捆，剩两捆。[res]答案是 25。',
        draw(s) {
          const mv = s.num(0);
          const un = s.num(0);
          const t7 = s.num(0);
          const t2 = s.num(0);
          const TX = (i) => 66 + i * 100;
          const Y = 190;
          const OX = (i) => 596 + (i % 6) * 54;
          const OY = (i) => (i < 6 ? 180 : 370);
          s.at(0);
          s.group(s.line([542, 70], [542, 540], { c: 'faint', w: 3, dash: true }), s.label('几捆', [266, 50], { size: 34, c: 'orange' }), s.label('几根', [730, 50], { size: 34, c: 'blue' })).show(0.4);
          s.custom((ctx, { c }) => {
            for (let i = 0; i < 4; i++) {
              const q = i >= 2 ? t2.v : 0;
              bundle(ctx, c, TX(i), Y + q * 260, 'orange', 1 - q);
            }
            const [bx, by] = [lerp(TX(4), 730, mv.v), lerp(Y, 370, mv.v)];
            if (un.v < 0.02) bundle(ctx, c, bx, by, 'gold');
            const gone = (j) => clamp(t7.v * 7 - (11 - j));
            for (let j = 0; j < 12; j++) {
              // 0、1 是原来的两根，2～11 是拆出来的
              const to = [OX(j), OY(j)];
              if (j >= 2 && un.v < 0.02) continue;
              const from = j < 2 ? to : [bx + (j - 2 - 4.5) * 7.6, by];
              const out = j >= 5 ? gone(j) : 0;
              stick(ctx, c(j < 2 ? 'blue' : 'gold', 1 - out), lerp(from[0], to[0], un.v), lerp(from[1], to[1], un.v) + out * 120, 130, lerp(j < 2 ? 9 : 5.4, 9, un.v));
            }
          }).show(0.4);
          const v = sheet(s, '52', '−', '27');
          s.group(v.a, v.b, v.line).show(0.4, { gap: 0.05 });
          s.at('no').group(v.a[1], v.b[2]).color('blue');
          s.group(v.a[1], v.b[2]).pulse(0.8, { by: 1.3 });
          const tip = s.label('不够！', [930, 480], { size: 52, c: 'red', weight: 700 });
          tip.pop(0.4, { delay: 0.9 });
          s.at('borrow');
          tip.hide(0.3);
          mv.to(1, 1.1);
          const cut = s.line([v.T - 26, 222], [v.T + 26, 158], { c: 'red', w: 5 });
          const four = s.label('4', [v.T, 116], { size: 48, c: 'orange', font: 'serif' });
          s.wait(0.6);
          cut.draw(0.4);
          four.pop(0.4, { delay: 0.3 });
          s.at('untie');
          un.to(1, 1);
          s.at('twelve');
          const tw = s.label('12', [v.O + 6, 116], { size: 48, c: 'blue', font: 'serif' });
          tw.pop();
          s.at('take');
          t7.to(1, 1.3, { ease: 'lin' });
          s.wait(1.2);
          v.ones('5', 'blue').pop();
          s.at('four');
          four.pulse(0.9, { by: 1.5 });
          s.at('take2');
          t2.to(1, 1);
          s.wait(0.7);
          v.tens('2', 'orange').pop();
          s.at('res');
          s.rect(1010, 358, 160, 88, { c: 'green', w: 5 }).draw(0.7);
        },
      },
      {
        title: '一来一回',
        say: '算得对不对？[back]把拿走的 27 加回去，[ok]又回到 52，没错！[fwd]加法往前走，[bwd]减法往回走，走的是同一条路。[hand]再看你的十根手指，[tie]正好也是一捆。手指不够用的时候，[fin]就想想怎么凑一捆、拆一捆。',
        draw(s) {
          const n = s.numline({ x: [20, 60], at: [140, 420, 1000], step: 10, size: 40 });
          s.at(0).group(n.axis).draw(0.6);
          const p25 = n.dot(25, { c: 'green', r: 14 });
          const p52 = n.dot(52, { c: 'gold', r: 14 });
          s.group(p25, p52).pop(0.4);
          s.group(n.label('25', [25, -84], { size: 52, c: 'green' }), n.label('52', [52, -84], { size: 52, c: 'gold' })).show();
          const X = (v) => 140 + ((v - 20) / 40) * 1000;
          const minus = s.link([X(52), 402], [X(25), 402], { bend: -130, c: 'pink', w: 6, gap: 10, label: '−27', lgap: 46, lab: { size: 52 } });
          s.at(0.4);
          minus.draw(0.9);
          s.at('back');
          minus.dim(0.35);
          minus.label.dim(0.35);
          const plus = s.link([X(25), 392], [X(52), 392], { bend: 230, c: 'blue', w: 6, gap: 10, label: '+27', lgap: 34, lab: { size: 52 } });
          plus.draw(1);
          s.at('ok');
          p52.pulse(1, { by: 1.9 });
          s.at('fwd');
          plus.signal(1.1, { c: 'ink' });
          s.at('bwd');
          minus.undim(0.3);
          minus.label.undim(0.3);
          minus.signal(1.1, { c: 'ink' });
          s.at('hand', -0.3).group(n.axis, p25, p52, minus, plus).hide(0.4);
          s.group(s.labels()).hide(0.4);
          const k = s.num(0);
          s.at('hand');
          s.custom((ctx, { c }) => {
            for (let i = 0; i < 10; i++) {
              const side = i < 5 ? -1 : 1;
              const j = i % 5;
              const h = [170, 220, 240, 225, 150][side < 0 ? j : 4 - j];
              const x = 640 + side * 60 + (side < 0 ? j - 4 : j) * 86;
              const x2 = 640 + (i - 4.5) * 26;
              const H = lerp(h, 250, k.v);
              const w = lerp(44, 22, k.v);
              const cx = lerp(x, x2, k.v);
              ctx.beginPath();
              ctx.roundRect(cx - w / 2, 430 - H, w, H, w / 2);
              ctx.fillStyle = c('orange', 0.45);
              ctx.fill();
              ctx.strokeStyle = c('orange');
              ctx.lineWidth = 4;
              ctx.stroke();
            }
            ctx.strokeStyle = c('pink', clamp(k.v * 5 - 4));
            ctx.lineWidth = 22;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(500, 305);
            ctx.lineTo(780, 305);
            ctx.stroke();
          }).show(0.4);
          s.at('tie');
          k.to(1, 1.1);
          s.at('fin');
          s.label('满十捆一捆，不够拆一捆', [640, 540], { size: 58, c: 'gold' }).write(1.2);
        },
      },
    ],
  };
};
