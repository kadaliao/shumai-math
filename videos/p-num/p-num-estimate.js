// 估算
// 核心画面：价钱变成一根根长条，每根都往长了估，还碰不到 100 元那条线，就一定够；四舍五入会藏起一截
export default ({ range, clamp, lerp }) => {
  const bar = (ctx, c, x, y, w, h, col, al = 1, fill = 0.45) => {
    if (al <= 0.01 || w <= 0.5) return;
    ctx.fillStyle = c(col, fill * al);
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = c(col, al);
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, w, h);
  };
  const goods = [
    { t: '🥛', v: 28, e: 30, c: 'blue' },
    { t: '🍎', v: 43, e: 45, c: 'pink' },
    { t: '🍞', v: 19, e: 20, c: 'orange' },
  ];

  return {
    scenes: [
      {
        title: '收银台前',
        say: '排队结账，妈妈手里只有 100 元。[m]牛奶 28 元，[f]水果 43 元，[b]面包 19 元。[q]没带计算器，后面的人还在催。钱到底够不够？怎么才能一下子就知道？',
        draw(s) {
          s.at(0);
          s.custom((ctx, { t, c }) => {
            ctx.fillStyle = c('dim', 0.18);
            ctx.fillRect(0, 440, 1280, 56);
            ctx.strokeStyle = c('dim', 0.9);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(0, 440);
            ctx.lineTo(1280, 440);
            ctx.moveTo(0, 496);
            ctx.lineTo(1280, 496);
            for (let x = -((t * 40) % 80); x < 1290; x += 80) {
              ctx.moveTo(x, 440);
              ctx.lineTo(x - 24, 496);
            }
            ctx.stroke();
          }).show(0.3);
          s.icon('💴', [180, 110], { size: 110 }).show(0.4);
          s.label('100 元', [370, 110], { size: 76, c: 'green', weight: 700 }).show(0.4);
          ['m', 'f', 'b'].forEach((m, i) => {
            const x = 260 + i * 330;
            const g = [s.icon(goods[i].t, [x + 170, 370], { size: 130 }), s.label(`${goods[i].v} 元`, [x + 170, 245], { size: 60, c: goods[i].c, weight: 700 })];
            s.at(['m', 'f', 'b'][i], -0.1);
            s.group(g).show(0.3);
            s.group(g).move([-170, 0], 0.8);
          });
          s.at('q');
          const q = s.label('够不够？', [1000, 110], { size: 84, c: 'gold', weight: 700 });
          q.pop();
          q.pulse(0.8, { by: 1.15, delay: 1.8 });
          q.pulse(0.8, { by: 1.15, delay: 4 });
        },
        ask: { q: '不许慢慢算，怎样最快知道 100 元够不够？', options: ['把每样都看便宜一点再加', '把每样都看贵一点再加', '没办法，只能一分不差地算'], answer: 1, why: '往贵了看都够，真正付钱时更便宜，那就一定够。' },
      },
      {
        title: '往贵了看',
        say: '把价钱变成长条，右边这条线就是 100 元。[a]28 看成 30，[b]43 看成 45，[c]19 看成 20，每一根都拉长一点。[sum]30 加 45 加 20，95，[line]还没碰到线！[sure]真正的价钱比这还短，所以一定够。[ans]算准了是 90 元，果然没错。',
        draw(s) {
          const k = 9;
          const X = 130;
          const es = goods.map(() => s.num(0));
          const start = (i) => goods.slice(0, i).reduce((p, g, j) => p + g.v + (g.e - g.v) * es[j].v, 0);
          s.at(0);
          const line = s.line([X + 100 * k, 110], [X + 100 * k, 440], { c: 'green', w: 7 });
          s.group(line, s.label('100 元', [X + 100 * k + 20, 90], { size: 48, c: 'green' })).show(0.4);
          s.custom((ctx, { c }) => {
            goods.forEach((g, i) => {
              const x = X + start(i) * k;
              bar(ctx, c, x, 250, g.v * k, 120, g.c);
              bar(ctx, c, x + g.v * k, 250, (g.e - g.v) * es[i].v * k, 120, 'gold', 1, 0.8);
            });
          }).show(0.4);
          goods.forEach((g, i) => {
            const mid = () => X + (start(i) + g.v / 2) * k;
            s.group(s.icon(g.t, () => [mid(), 185], { size: 70 }), s.label(() => (es[i].v > 0.5 ? String(g.e) : String(g.v)), () => [mid(), 310], { size: 64, font: 'serif' })).show(0.4, { delay: 0.2 + i * 0.2 });
          });
          ['a', 'b', 'c'].forEach((m, i) => {
            s.at(m, 0.5);
            es[i].to(1, 0.6);
          });
          s.at('sum');
          const eq = s.tex('30+45+20=95', [600, 500], { size: 84 });
          eq.write(1);
          s.at('line');
          const gap = s.rect(X + 95 * k, 250, 5 * k, 120, { c: 'green', w: 5, dash: true });
          gap.draw(0.5);
          line.pulse(0.7, { by: 1.6 });
          s.at('sure');
          es.forEach((e, i) => e.to(0, 0.8, { delay: 0.3 * i }));
          s.at('ans');
          eq.hide(0.3);
          s.tex('28+43+19=90', [600, 500], { size: 84 }).show(0.4);
          s.label('够！', [1130, 500], { size: 90, c: 'green', weight: 700 }).pop();
        },
      },
      {
        title: '两件衣服',
        say: '再买两件衣服，54 元一件，还是 100 元。[round]小明说：四舍五入嘛，54 差不多就是 50。[two]50 加 50，正好 100，[touch]刚刚碰到线。[buy]够了，走，去付钱！',
        draw(s) {
          const k = 9;
          const X = 130;
          s.at(0);
          const line = s.line([X + 100 * k, 110], [X + 100 * k, 440], { c: 'green', w: 7 });
          s.group(line, s.label('100 元', [X + 100 * k + 20, 90], { size: 48, c: 'green' })).show(0.4);
          const x = (i) => X + (25 + 50 * i) * k;
          s.group(range(2).map((i) => s.icon('👕', [x(i) - 70, 150], { size: 110 }))).show(0.4, { gap: 0.2 });
          const p = range(2).map((i) => s.label('54 元', [x(i) + 60, 150], { size: 56, weight: 700 }));
          s.group(p).show(0.4, { gap: 0.2 });
          s.at('round');
          const say = s.label('54 ≈ 50', [640, 500], { size: 80, c: 'blue' });
          s.wait(1.2);
          say.pop();
          s.at('two');
          const g = s.num(0);
          s.custom((ctx, { c }) => range(2).forEach((i) => bar(ctx, c, X + 50 * i * k, 250, 50 * k * clamp(g.v * 2 - i), 120, 'blue'))).show(0.1);
          g.to(1, 1);
          s.group(range(2).map((i) => s.label('50', [x(i), 310], { size: 70, font: 'serif' }))).show(0.4, { gap: 0.5, delay: 0.2 });
          s.at('touch');
          line.pulse(0.8, { by: 1.8 });
          say.hide(0.3);
          s.tex('50+50=100', [640, 500], { size: 84, c: 'blue' }).show(0.4);
          s.at('buy');
          s.label('够？', [1130, 500], { size: 90, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '带 100 元，买两件 54 元的衣服，够不够？', options: ['够，估出来正好 100', '不够'], answer: 1, why: '54 看成 50，是往便宜了看。每件都少算了一截，那一截迟早要补上。' },
      },
      {
        title: '藏起来的一截',
        say: '收银台一算，[real]108 元，不够！[why]每件悄悄少算 4 元，两件就藏了 8 元。[p52]换成 52 元一件，四舍五入说够，又上当了。[up]往贵了看呢？52 看成 60，它老老实实说：不够。[p47]47 元一件，看成 50，它说够，那就真的够。',
        draw(s) {
          const p = s.num(54, { min: 41, max: 59, step: 1, label: '一件的价钱', fmt: (v) => `${Math.round(v)} 元` });
          const P = () => Math.round(p.v);
          const ro = () => Math.round((P() + 0.01) / 10) * 20;
          const up = () => Math.ceil(P() / 10) * 20;
          const k = 6;
          const X = 270;
          const rows = [
            { t: '真要付', y: 130, v: () => 2 * P(), c: 'ink' },
            { t: '四舍五入', y: 290, v: ro, c: 'blue' },
            { t: '往贵了看', y: 450, v: up, c: 'gold' },
          ];
          const fool = () => ro() <= 100 && 2 * P() > 100;
          s.at(0);
          const line = s.line([X + 100 * k, 60], [X + 100 * k, 560], { c: 'green', w: 6 });
          s.group(line, s.label('100 元', [X + 100 * k, 32], { size: 40, c: 'green' })).show(0.3);
          const mk = (r, i) => {
            const b = s.custom((ctx, { c, a }) => {
              const w = (r.v() / 2) * k;
              range(2).forEach((j) => bar(ctx, c, X + j * w, r.y - 45, w, 90, r.c, a));
              if (i === 0) {
                // 真价里，四舍五入藏掉的那一截
                const h = (P() - ro() / 2) * k;
                if (h > 0) range(2).forEach((j) => bar(ctx, c, X + (j + 1) * w - h, r.y - 45, h, 90, 'red', a, 0.8));
              }
            });
            return s.group(b, s.label(r.t, [130, r.y], { size: 44, c: r.c }), s.label(() => String(r.v()), [1080, r.y], { size: 64, font: 'serif', c: r.c }), s.label(() => (r.v() <= 100 ? '够' : '不够'), [1200, r.y], { size: 44, c: r.c }));
          };
          const gs = rows.map(mk);
          s.group(gs[1]).show(0.3);
          s.at('real');
          s.group(gs[0]).show(0.4);
          line.pulse(0.7, { by: 1.7 });
          s.at('why');
          s.label(() => (fool() ? `藏了 ${2 * P() - ro()} 元` : ' '), [X + 240, 212], { size: 40, c: 'red' }).pop();
          s.label(() => (fool() ? '上当了！' : ' '), [1140, 350], { size: 40, c: 'red', weight: 700 }).pop(0.4, { delay: 0.8 });
          s.at('p52', -0.2);
          p.to(52, 0.8);
          s.at('up');
          s.group(gs[2]).show(0.4);
          s.at('p47');
          p.to(47, 1);
        },
      },
      {
        title: '座位要往少了算',
        say: '换件事：电影院有 18 排，每排 22 个座位，[ppl]来了 350 人，坐得下吗？[less]这回要往少了算。每排只算 20 个，[mul]18 乘 20，360 个，[ok]已经坐得下了，何况还有两列没算呢！[rule]所以，往对自己不利的那边估，这样都没问题，就真的没问题。',
        draw(s) {
          const u = 31;
          const v = 29;
          const [X, Y] = [80, 70];
          const fill = s.num(0);
          const off = s.num(0);
          const pop = s.num(0);
          s.at(0);
          s.custom((ctx, { c }) => {
            for (let j = 0; j < 18; j++) {
              for (let i = 0; i < 22; i++) {
                const a = clamp(pop.v * 24 - j) * (i >= 20 ? 1 - 0.65 * off.v : 1);
                if (a <= 0.01) continue;
                const x = X + i * u + (i >= 20 ? 18 * off.v : 0);
                const y = Y + j * v;
                ctx.beginPath();
                ctx.roundRect(x + 3, y + 3, u - 6, v - 6, 6);
                ctx.fillStyle = c('violet', 0.25 * a);
                ctx.fill();
                ctx.strokeStyle = c('violet', 0.9 * a);
                ctx.lineWidth = 2;
                ctx.stroke();
                if (i < 20) {
                  const q = clamp(fill.v - (j * 20 + i));
                  if (q > 0) {
                    ctx.beginPath();
                    ctx.arc(x + u / 2, y + v / 2, 8.5, 0, 7);
                    ctx.fillStyle = c('gold', q);
                    ctx.fill();
                  }
                }
              }
            }
          }).show(0.2);
          pop.to(1, 1.4);
          s.group(s.label('18 排', [X + 22 * u + 90, 320], { size: 44, c: 'violet' }), s.label('每排 22 个', [X + 11 * u, 36], { size: 40, c: 'violet' })).show(0.4, { gap: 0.5 });
          s.at('ppl');
          s.label('350 人', [1080, 110], { size: 76, c: 'gold', weight: 700 }).pop();
          s.at('less');
          off.to(1, 0.8);
          s.wait(1.6);
          s.rect(X, Y, 20 * u, 18 * v, { c: 'green', w: 6 }).draw(0.8);
          s.at('mul');
          const eq = s.tex('18\\times20=360', [1070, 230], { size: 60 });
          eq.write(0.9);
          s.at('ok', -0.4);
          fill.to(350, 2.4, { ease: 'lin' });
          s.at('ok', 1.2);
          s.label('360 > 350', [1070, 420], { size: 60, c: 'green' }).show();
          const sit = s.label('坐得下！', [1070, 510], { size: 72, c: 'green', weight: 700 });
          sit.pop(0.5, { delay: 0.5 });
          s.at('rule', 0.8);
          off.to(0, 0.8);
          off.to(1, 0.8, { delay: 1.6 });
          sit.pulse(0.8, { by: 1.25, delay: 3.6 });
        },
      },
      {
        title: '一眼揪出错',
        say: '估算还能抓错。398 乘 5，有人写了 199。[est]398 差一点就是 400，400 乘 5，2000。[far]一个 199，一个 2000，离得也太远了，[bad]肯定错了！[ok]再算一遍，1990，漏写了一个 0。[fin]估算可不是瞎猜，它是花两秒钟，换一个放心。',
        draw(s) {
          const eq = s.tex('398\\times5=\\p{r}{199}', [640, 110], { size: 100 });
          s.at(0);
          eq.write(1);
          const x = (v) => 130 + v * 0.5;
          s.at('est');
          s.tex('400\\times5=2000', [640, 240], { size: 76, c: 'gold' }).show(0.4, { delay: 1 });
          s.arrow([90, 450], [1220, 450], { c: 'dim', w: 5 }).draw(0.8);
          const nl = range(5).map((i) => [s.line([x(i * 500), 440], [x(i * 500), 460], { c: 'dim', w: 4 }), s.label(String(i * 500), [x(i * 500), 500], { size: 36, c: 'dim' })]);
          s.group(nl).show(0.4, { gap: 0.03 });
          s.wait(1.8);
          s.dot([x(2000), 450], { r: 15, c: 'gold' }).pop();
          s.at('far');
          const d = s.dot([x(199), 450], { r: 15, c: 'red' });
          const l = s.label('199', [x(199), 390], { size: 52, c: 'red' });
          s.group(d, l).pop();
          const gap = s.link([x(230), 435], [x(1970), 435], { bend: -0.2, c: 'red', w: 5, dash: true });
          gap.draw(0.9, { delay: 0.7 });
          s.at('bad');
          eq.part('r').color('red');
          const st = s.line([820, 135], [1010, 80], { c: 'red', w: 8 });
          st.draw(0.4);
          s.at('ok');
          s.group(eq, st, gap).hide(0.3);
          s.tex('398\\times5=\\green{1990}', [640, 110], { size: 100 }).show(0.4);
          d.move([(1990 - 199) * 0.5, 0], 1);
          l.hide(0.3);
          s.label('1990', [x(1990), 390], { size: 52, c: 'green' }).pop(0.5, { delay: 0.9 });
          d.color('green', 0.5);
          s.at('fin');
          s.label('估算：两秒钟，换一个放心', [640, 580], { size: 48, c: 'gold' }).show(0.5, { delay: 1.2 });
        },
      },
    ],
  };
};
