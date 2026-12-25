// 充分必要条件与量词
// 核心画面：拖动 x，左边的灯一亮，右边的灯必亮，反过来却有一段只亮一盏；一墙灯灭掉一盏，“全都亮”就塌了
export default ({ PI, range, lerp, clamp, rnd }) => {
  const num = (v) => String(+v.toFixed(1)).replace('-', '−');
  /** 一盏灯泡：on() 是 0 到 1 的亮度 */
  const bulb = (s, at, r, col, on) => s.custom((ctx, { p, c }) => {
    const [x, y] = at;
    const v = clamp(on());
    if (v > 0.01) {
      const g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 2.3);
      g.addColorStop(0, c(col, 0.5 * v));
      g.addColorStop(1, c(col, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r * 2.3, 0, 7);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, r * Math.min(1, p * 1.2), 0, 7);
    ctx.fillStyle = c('bg');
    ctx.fill();
    ctx.fillStyle = c(col, 0.08 + 0.85 * v);
    ctx.fill();
    ctx.lineWidth = Math.max(2.5, r * 0.07);
    ctx.strokeStyle = c(col, 0.45 + 0.55 * v);
    ctx.stroke();
    ctx.fillStyle = c('dim', 0.75);
    ctx.beginPath();
    ctx.roundRect(x - r * 0.36, y + r * 1.0, r * 0.72, r * 0.42, r * 0.1);
    ctx.fill();
  });
  // 场景 1：积木搭的街景
  const drops = (() => {
    const R = rnd(4);
    return range(90).map(() => [R(), R(), 0.7 + R() * 0.6]);
  })();
  const rain = (s, x0 = 130, w = 420, y0 = 170, y1 = 500) => s.custom((ctx, { t, c, p }) => {
    ctx.lineWidth = 3;
    ctx.strokeStyle = c('blue', 0.75);
    for (const [a, b, v] of drops) {
      const y = y0 + ((b * (y1 - y0) + t * 420 * v) % (y1 - y0));
      ctx.beginPath();
      ctx.moveTo(x0 + a * w, y);
      ctx.lineTo(x0 - 4 + a * w, Math.min(y1, y + 24));
      ctx.stroke();
    }
  });

  return {
    scenes: [
      {
        title: '地上湿了',
        say: '下雨了，[wet]地面一定会湿，谁都不会反对。[night]可要是你一觉醒来，没听见雨声，[ground]只看见地面湿漉漉的，[q]能不能断定，昨晚下过雨？',
        draw(s) {
          s.at(0);
          const g0 = s.line([90, 510], [1190, 510], { c: 'dim', w: 6 });
          g0.draw(0.6);
          s.at(0.2);
          const cloud = s.icon('☁️', [340, 120], { size: 190 });
          cloud.show(0.4);
          const r = rain(s);
          r.show(0.5);
          const wet = s.custom((ctx, { t, c, p }) => {
            for (const [x, w, k] of [[230, 120, 0], [410, 150, 1], [600, 120, 2], [800, 160, 3], [1010, 130, 4]]) {
              ctx.fillStyle = c('blue', 0.55);
              ctx.beginPath();
              ctx.ellipse(x, 528, w * p, 15 * p, 0, 0, 7);
              ctx.fill();
              ctx.strokeStyle = c('ink', 0.35);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.ellipse(x, 528, w * p * (0.25 + 0.6 * ((t * 0.5 + k * 0.23) % 1)), 11 * p * (0.25 + 0.6 * ((t * 0.5 + k * 0.23) % 1)), 0, 0, 7);
              ctx.stroke();
            }
          });
          s.at('wet');
          wet.draw(1.2);
          const l1 = s.label('下雨', [760, 240], { size: 64, c: 'gold' });
          const l2 = s.label('地湿', [1070, 240], { size: 64, c: 'blue' });
          const ar = s.arrow([840, 240], [990, 240], { c: 'ink', w: 7 });
          s.group(l1, ar, l2).show(0.5, { gap: 0.35 });
          s.at('night');
          s.group(cloud, r).hide(0.7);
          s.group(l1, ar, l2).hide(0.4);
          wet.hide(0.5);
          const moon = s.icon('🌙', [340, 150], { size: 130 });
          moon.show(0.8, { delay: 0.4 });
          s.at('ground', -0.4);
          moon.hide(0.5);
          s.icon('☀️', [1040, 140], { size: 150 }).pop(0.7);
          wet.show(0.7);
          s.person([330, 512], { h: 230, c: 'gold' }).show(0.5);
          s.at('q');
          s.label('下过雨', [640, 290], { size: 72, c: 'gold' }).show();
          s.label('?', [790, 288], { size: 120, c: 'red', weight: 700 }).pop(0.5, { delay: 0.5 });
        },
        ask: { q: '看到地面是湿的，能断定昨晚下过雨吗？', options: ['能，地不会自己湿', '不能断定'], answer: 1, why: '“下雨，地就湿”没有错。可这句话只管从左往右，没说地湿只有下雨这一个原因。' },
      },
      {
        title: '单行道',
        say: '说不定是洒水车刚刚开过。[one]从下雨推得出地湿，从地湿推不回下雨，这是一条单行道。[suf]有它就足够的，叫充分条件；[nec]没有它就不行的，叫必要条件。[same]看清楚，这是同一个箭头，从两头看，两种叫法。',
        draw(s) {
          s.at(0);
          s.line([90, 250], [1190, 250], { c: 'dim', w: 5 }).draw(0.5);
          const x = s.num(1180);
          const car = s.icon('🚚', () => [x.v, 182], { size: 150 });
          s.custom((ctx, { t, c }) => {
            const R = rnd(9);
            ctx.fillStyle = c('blue', 0.8);
            for (let i = 0; i < 60; i++) {
              const u = (R() + t * 1.4) % 1;
              const v = 40 + R() * 90;
              ctx.beginPath();
              ctx.arc(x.v + 60 + v * u, 190 - 60 * u + 118 * u * u, 4, 0, 7);
              ctx.fill();
            }
          }).show(0.2);
          car.show(0.2);
          s.custom((ctx, { c }) => {
            ctx.fillStyle = c('blue', 0.6);
            ctx.fillRect(x.v + 70, 248, Math.max(0, 1190 - x.v - 70), 12);
          }).show(0.2);
          x.to(100, 4.4, { ease: 'lin' });
          s.at('one');
          const p = s.label('下雨', [330, 410], { size: 92, c: 'gold' });
          const q = s.label('地湿', [950, 410], { size: 92, c: 'blue' });
          const go = s.arrow([460, 382], [820, 382], { c: 'ink', w: 9 });
          const back = s.arrow([820, 450], [460, 450], { c: 'red', w: 6, dash: true });
          s.group(p, q).show(0.4);
          go.draw(0.8, { delay: 0.3 });
          back.draw(0.9, { delay: 2 });
          s.label('×', [640, 450], { size: 100, c: 'red', weight: 700 }).pop(0.5, { delay: 2.8 });
          s.at('suf');
          p.pulse(0.7, { by: 1.2 });
          const a = s.label('充分条件', [330, 540], { size: 54, c: 'gold' });
          a.show();
          go.signal(1, { c: 'gold' });
          s.at('nec');
          q.pulse(0.7, { by: 1.2 });
          s.label('必要条件', [950, 540], { size: 54, c: 'blue' }).show();
          s.at('same');
          go.pulse(0.9, { by: 1.8 });
          go.signal(1.2, { c: 'gold', delay: 0.5 });
          go.signal(1.2, { c: 'blue', back: true, delay: 1.9 });
        },
      },
      {
        title: '两盏灯',
        say: ['换成数学。x 大于 3，[p]左边的灯就亮；x 大于 1，[q]右边的灯就亮。[run]让 x 从左往右走：[r1]过了 1，右灯先亮；[r3]过了 3，左灯才亮。', '[safe]只要左灯亮着，右灯一定亮着。可是反过来，[mid]停在 2，右灯亮，左灯不亮，这一个例子就够了。[set]小范围装在大范围里面，所以小的能推出大的。'],
        draw(s) {
          const x = s.num(-0.6, { min: -1, max: 5.5, step: 0.1, label: '$x$', fmt: num });
          const N = s.numline({ x: [-1, 6], at: [140, 500, 1000], step: 1 });
          const ray = (a, c, dy) => {
            const l = N.arrow([a, dy], [6.2, dy], { c, w: 9 });
            l.kids.push(N.dot([a, dy], { r: 9, c, hollow: true }));
            return l;
          };
          const on = (t) => () => (x.v > t + 1e-6 ? 1 : 0);
          s.at(0);
          N.draw(0.7);
          s.at(0.4);
          bulb(s, [400, 150], 66, 'gold', on(3)).draw(0.6);
          bulb(s, [880, 150], 66, 'blue', on(1)).draw(0.6);
          s.at('p', -1);
          s.label('$x>3$', [400, 282], { size: 48, c: 'gold' }).show();
          ray(3, 'gold', 36).draw(0.9);
          s.at('q', -1);
          s.label('$x>1$', [880, 282], { size: 48, c: 'blue' }).show();
          ray(1, 'blue', 80).draw(0.9);
          s.at('run', -0.4);
          N.dot(() => [x.v, 0], { c: 'ink', r: 14 }).pop();
          N.line(() => [x.v, 14], () => [x.v, 118], { c: 'ink', w: 2.5, dash: true }).show();
          N.label(() => `$x=${num(x.v)}$`, () => [x.v, 142], { size: 40 }).show();
          s.at('run');
          const d1 = Math.max(1, s.span('run', 'r1'));
          x.to(1.3, d1, { ease: 'lin' });
          s.at('r1', 0.3);
          x.to(3.3, Math.max(1.2, s.span('r1', 'r3') - 0.3), { ease: 'lin' });
          s.at('safe');
          x.to(5, 1.6);
          const imp = s.arrow([500, 150], [776, 150], { c: 'ink', w: 8 });
          imp.draw(0.8, { delay: 0.4 });
          x.to(3.4, 1.4, { delay: 1.8 });
          s.at('mid', -0.5);
          x.to(2, 1);
          s.at('mid', 0.8);
          const no = s.arrow([776, 206], [500, 206], { c: 'red', w: 5, dash: true });
          no.draw(0.7);
          s.label('×', [638, 206], { size: 80, c: 'red', weight: 700 }).pop(0.5, { delay: 0.5 });
          N.rect(1, 20, 2, 78, { c: 'red', w: 3, fill: 0.14 }).show(0.4, { delay: 0.6 });
          s.at('set');
          x.to(5.2, 2.6);
          s.label('小范围 $\\Rightarrow$ 大范围', [640, 596], { size: 44 }).show();
        },
      },
      {
        title: '一墙灯',
        say: '再来看一整面墙的灯。[all]说“所有的灯都亮”，要一盏一盏全查到。[off]可只要灭了一盏，这句话就不成立。[exist]说“有的灯亮”就反过来，找到一盏就行。[q]那么，“所有的灯都亮”，它的否定该怎么说？',
        draw(s) {
          const at = (i) => [140 + (i % 10) * 76, 100 + Math.floor(i / 10) * 100];
          const st = range(50).map(() => s.num(0));
          s.at(0);
          s.group(range(50).map((i) => bulb(s, at(i), 27, 'gold', () => st[i].v))).show(0.5);
          st.forEach((n, i) => n.to(1, 0.15, { delay: 0.5 + i * 0.025 }));
          const X = 1050;
          s.at('all');
          const a1 = s.label('所有的灯都亮', [X, 130], { size: 46, c: 'gold' });
          a1.show();
          const scan = s.num(0);
          const box = s.rect(() => at(Math.round(scan.v))[0] - 37, () => at(Math.round(scan.v))[1] - 37, 74, 86, { c: 'green', w: 4 });
          box.show(0.2);
          const d = Math.max(2, s.span('all', 'off') - 0.3);
          scan.to(36, d, { ease: 'lin' });
          s.at('off', Math.max(0, d - s.span('all', 'off')) + 0.1);
          scan.to(37, 0.1);
          st[37].to(0, 0.15);
          box.color('red', 0.2);
          box.pulse(0.9, { by: 2 });
          const b1 = s.label('不成立', [X, 206], { size: 46, c: 'red' });
          b1.pop(0.5, { delay: 0.8 });
          s.at('exist', -0.2);
          box.hide(0.3);
          a1.dim(0.4);
          st.forEach((n, i) => i !== 12 && i !== 37 && n.to(0, 0.3, { delay: (i % 10) * 0.05 }));
          s.at('exist', 0.8);
          const a2 = s.label('有的灯亮', [X, 330], { size: 46, c: 'blue' });
          a2.show();
          const one = s.circle(at(12), 44, { c: 'blue', w: 5 });
          one.draw(0.7, { delay: 0.6 });
          const b2 = s.label('成立', [X, 406], { size: 46, c: 'green' });
          b2.pop(0.5, { delay: 1.3 });
          s.at('q');
          s.group(one, a2, b1, b2).hide(0.4);
          a1.undim(0.3);
          st.forEach((n, i) => i !== 12 && n.to(1, 0.3, { delay: 0.3 + (i % 10) * 0.06 }));
          a1.pulse(0.9, { by: 1.15, delay: 0.8 });
          s.arrow([X, 180], [X, 300], { c: 'pink', w: 7 }).draw(0.6, { delay: 1.4 });
          s.label('否定 ?', [X, 350], { size: 72, c: 'pink' }).pop(0.5, { delay: 2 });
        },
        ask: { q: '“所有的灯都亮”，它的否定是哪一句？', options: ['所有的灯都不亮', '至少有一盏灯不亮', '大部分灯不亮'], answer: 1, why: '刚才只灭了一盏，“都亮”就不成立了。所以它的反面只要求“至少有一盏不亮”。' },
      },
      {
        title: '改量词，否结论',
        say: '一共 50 盏，拖着看。[n50]50 盏全亮，“都亮”是真的。[n49]少了哪怕一盏，它就成了假的，[neg]而“至少一盏不亮”变成真的，两句话总是一真一假。[wrong]要是写成“都不亮”呢？中间这一大片，两句全是假的，当然不是否定。[rule]所以要做两件事：“所有”改成“存在”，“亮”改成“不亮”。',
        draw(s) {
          const n = s.num(50, { min: 0, max: 50, step: 1, label: '亮着几盏', fmt: (v) => String(Math.round(v)) });
          const k = () => Math.round(n.v);
          const at = (i) => [104 + (i % 10) * 60, 84 + Math.floor(i / 10) * 80];
          s.at(0);
          s.group(range(50).map((i) => bulb(s, at(i), 21, 'gold', () => (i < k() ? 1 : 0)))).show(0.4);
          s.label(() => `亮 **${k()}** 盏`, [374, 505], { size: 48, c: 'gold' }).show();
          const TF = (b) => (b ? '$\\green{\\text{真}}$' : '$\\red{\\text{假}}$');
          const row = (y, t, c, f) => {
            const a = s.label(t, [760, y], { size: 42, c, dir: 'right', gap: 0 });
            const b = s.label(() => TF(f()), [1200, y], { size: 58 });
            return [a, b];
          };
          s.at('n50', -0.6);
          const r1 = row(110, '所有的灯都亮', 'gold', () => k() === 50);
          s.group(r1).show(0.4);
          r1[1].pulse(0.8, { by: 1.3, delay: 0.9 });
          s.at('n49');
          n.to(49, 0.4);
          r1[1].pulse(0.8, { by: 1.4, delay: 0.5 });
          s.at('neg', -0.2);
          const r2 = row(210, '至少一盏不亮', 'green', () => k() < 50);
          s.group(r2).show(0.4);
          r2[1].pulse(0.8, { by: 1.4, delay: 0.8 });
          n.to(38, 2.6, { delay: 1.4 });
          s.at('wrong');
          const r3 = row(310, '所有的灯都不亮', 'red', () => k() === 0);
          s.group(r3).show(0.4);
          n.to(12, 3, { delay: 0.6 });
          const bad = s.rect(740, 268, 500, 84, { c: 'red', w: 4 });
          bad.draw(0.8, { delay: 3.4 });
          s.at('rule');
          bad.hide(0.3);
          s.group(r3).dim(0.25);
          n.to(49, 2);
          s.tex('\\forall x,\\ p(x)', [980, 426], { size: 50, c: 'gold' }).show();
          s.arrow([980, 462], [980, 510], { c: 'dim', w: 5 }).draw(0.5, { delay: 0.7 });
          s.tex('\\p{e}{\\exists} x,\\ \\p{n}{\\neg} p(x)', [980, 552], { size: 50, c: 'green' }).show(0.5, { delay: 1.2 });
        },
      },
      {
        title: '两头都查',
        say: '回到那片湿地。[a]要说“推得出”，得每一种情况都成立；[b]要说“推不出”，举一个例子就够，[truck]比如那辆洒水车。[last]看见一个箭头，先问一句：反过来，还走得通吗？',
        draw(s) {
          s.at(0.1);
          const p = s.label('下雨', [330, 130], { size: 92, c: 'gold' });
          const q = s.label('地湿', [950, 130], { size: 92, c: 'blue' });
          s.group(p, q).show(0.5, { gap: 0.3 });
          s.line([90, 566], [1190, 566], { c: 'dim', w: 6 }).draw(0.8);
          const cloud = s.icon('☁️', [300, 300], { size: 150 });
          const wet = [rain(s, 160, 280, 340, 560), s.line([130, 572], [470, 572], { c: 'blue', w: 10, a: 0.6, glow: 0 })];
          cloud.show(0.5, { delay: 0.5 });
          s.at('a');
          const go = s.arrow([460, 102], [820, 102], { c: 'green', w: 10 });
          go.draw(0.8);
          s.group(wet).show(0.6);
          go.signal(0.9, { c: 'ink', delay: 1 });
          go.signal(0.9, { c: 'ink', delay: 2 });
          s.at('b');
          const back = s.arrow([820, 170], [460, 170], { c: 'red', w: 7, dash: true });
          back.draw(0.9);
          s.group(cloud, wet).hide(0.6, { delay: 0.6 });
          s.at('truck');
          const x = s.num(1240);
          s.icon('🚚', () => [x.v, 498], { size: 150 }).show(0.3);
          s.custom((ctx, { c }) => {
            ctx.fillStyle = c('blue', 0.6);
            ctx.fillRect(x.v + 66, 568, Math.max(0, 1190 - x.v - 66), 12);
          }).show(0.3);
          x.to(640, 1.8);
          s.label('×', [640, 170], { size: 100, c: 'red', weight: 700 }).pop(0.5, { delay: 1.2 });
          s.at('last');
          go.signal(1, { c: 'ink' });
          back.pulse(0.9, { by: 1.8, delay: 1.2 });
          x.to(200, 3);
        },
      },
    ],
  };
};
