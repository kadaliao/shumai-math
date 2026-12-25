// 排列与组合
// 核心画面：210 张合影里，同样三个人的 6 张叠成一叠，只剩 35 叠；数重了几遍，就除以几
export default ({ range, lerp, clamp, rnd }) => {
  const TINT = ['gold', 'blue', 'pink', 'green', 'violet', 'orange', 'lime'];
  const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const A7 = [1, 7, 42, 210, 840, 2520, 5040, 5040];
  const C7 = [1, 7, 21, 35, 35, 21, 7, 1];

  const man = (ctx, x, y, h, col) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y - h * 0.82, h * 0.17, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(x - h * 0.22, y - h * 0.6, h * 0.44, h * 0.6, [h * 0.2, h * 0.2, h * 0.05, h * 0.05]);
    ctx.fill();
  };
  // 一张照片：at 是中心，who 是从左到右的三个人
  const photo = (s, at, who, w = 210) => s.custom((ctx, { P, c }) => {
    const [x, y] = P(at);
    const h = w * 0.68;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, 8);
    ctx.fillStyle = c('#dfe3ff');
    ctx.fill();
    ctx.beginPath();
    ctx.rect(x - w / 2 + 8, y - h / 2 + 8, w - 16, h - 16);
    ctx.fillStyle = c('#1c2350');
    ctx.fill();
    who.forEach((k, i) => man(ctx, x + (i - 1) * w * 0.27, y + h / 2 - 8, h * 0.68, c(TINT[k])));
  });

  return {
    scenes: [
      {
        title: '天天换站法',
        say: '7 个人来照合影。[line]他们约好，每天站成一排，照一张。[swap]明天换一种站法，再照一张，后天再换，天天不重样。[q]等到所有的站法都照完，一共要多少天？',
        draw(s) {
          const X = (k) => 280 + k * 120;
          const pos = range(7).map((i) => s.num(X(i)));
          const men = range(7).map((i) => s.person(() => [pos[i].v, 445], { h: 190, c: TINT[i], walk: () => ((pos[i].v - 280) % 120 < 1.5 || (pos[i].v - 280) % 120 > 118.5 ? null : pos[i].v) }));
          s.at(0.1).group(men).pop(0.4, { gap: 0.07 });
          const day = s.num(1);
          const frame = s.rect(200, 215, 880, 260, { c: 'dim', w: 5, glow: 0 });
          s.at('line').group(frame).draw(0.8);
          const flash = s.rect(200, 215, 880, 260, { c: 'ink', w: 0, fill: 0.85 });
          const shot = (n, dl = 0) => {
            flash.show(0.06, { delay: dl }).hide(0.45, { delay: dl + 0.08 });
            day.to(n, 0, { delay: dl });
          };
          const tag = s.label(() => `第 ${Math.round(day.v)} 天`, [640, 130], { size: 64, c: 'gold', weight: 700 });
          s.at('line', 1.2).group(tag).pop(0.4);
          shot(1, 1);
          const order = (list, d) => list.forEach((who, k) => pos[who].to(X(k), d));
          s.at('swap');
          const plans = [[1, 0, 2, 3, 4, 6, 5], [1, 3, 2, 0, 4, 6, 5], [5, 3, 2, 0, 6, 4, 1], [5, 0, 6, 3, 2, 4, 1]];
          const gap = (s.span('swap', 'q') - 0.3) / 4;
          plans.forEach((p, i) => {
            s.at('swap', i * gap);
            order(p, 0.8);
            shot(i + 2, 0.95);
          });
          s.at('q');
          tag.hide(0.3);
          const many = s.label('一共 ? 天', [640, 130], { size: 72, c: 'pink', weight: 700 });
          many.pop(0.5, { delay: 0.2 });
          order([2, 6, 0, 5, 1, 3, 4], 1);
          many.pulse(0.9, { by: 1.15, delay: 1.6 });
        },
        ask: { q: '7 个人排成一排，每天换一种站法。全部照完大约要多久？', options: ['一个多月', '大约一年', '十几年'], answer: 2, why: '有人会想 7 乘 7，49 天。可是第一个位置站谁，和后面怎么站，是一步接一步配起来的。' },
      },
      {
        title: '一个一个位置填',
        say: '从左边开始填。[s0]第一个位置，7 个人都能站。[s1]站定一个，第二个位置还有 6 种。[s2]接着是 5、4、3、2、1。[mul]一步接一步，全乘起来，5040 天，[yr]将近十四年！这叫 7 的阶乘。[three]要是只挑 3 个人来照呢？乘三下就停：7 乘 6 乘 5，210 张。这叫排列。',
        draw(s) {
          const X = (k) => 110 + k * 108;
          const seat = [3, 0, 5, 1, 6, 2, 4];
          const go = range(7).map(() => s.num(0));
          const slots = range(7).map((k) => s.rect(X(k) - 46, 270, 92, 190, { c: 'dim', w: 3, fill: 0.06, glow: 0 }));
          const men = range(7).map((i) => s.person(() => [lerp(X(i), X(seat.indexOf(i)), go[i].v), lerp(205, 445, go[i].v)], { h: 150, c: TINT[i] }));
          s.at(0.1).group(men).pop(0.4, { gap: 0.05 });
          s.at(0.8).group(slots).draw(0.4, { gap: 0.08 });
          const num = range(7).map((k) => s.label(String(7 - k), [X(k), 515], { size: 56, c: 'gold', weight: 700 }));
          const fill = (k) => {
            range(7).filter((i) => seat.indexOf(i) >= k).forEach((i) => men[i].pulse(0.5, { by: 1.3 }));
            num[k].pop(0.4, { delay: 0.2 });
            go[seat[k]].to(1, 0.7, { delay: 0.5 });
          };
          s.at('s0');
          fill(0);
          s.at('s1');
          fill(1);
          s.at('s2');
          range(2, 7).forEach((k, j) => {
            s.at('s2', j * 0.42);
            fill(k);
          });
          s.at('mul');
          const x = range(6).map((k) => s.tex('\\times', [X(k) + 54, 515], { size: 40, c: 'gold' }));
          s.group(x).pop(0.3, { gap: 0.08 });
          const big = s.tex('7!=5040', [1040, 235], { size: 72, c: 'gold' });
          big.write(0.8, { delay: 0.7 });
          s.at('yr');
          const yr = s.label('将近 14 年', [1040, 340], { size: 56, c: 'pink', weight: 700 });
          yr.pop(0.5);
          s.at('three', 0.4);
          s.group(big, yr).hide(0.4);
          s.group(slots.slice(3), num.slice(3), x.slice(2)).dim(0.12, 0.5);
          seat.slice(3).forEach((i) => men[i].dim(0.15, 0.5));
          s.group(slots.slice(0, 3)).color('gold', 0.5);
          s.at('three', 2.3);
          s.group(num.slice(0, 3)).pulse(0.7, { by: 1.4, gap: 0.45 });
          s.tex('\\mathrm A_7^3=7\\times6\\times5', [1045, 240], { size: 56 }).write(1, { delay: 0.8 });
          s.tex('=210', [1045, 350], { size: 72, c: 'gold' }).pop(0.5, { delay: 2.2 });
        },
      },
      {
        title: '同样三个人',
        say: ['可要是不照相，只是挑 3 个人去开会呢？[pick]看金、蓝、粉这三位。[six]他们换着站，能照出 6 张照片。照片是 6 张，[same]去开会的却是同一伙人。[stack]所以，这 6 张要叠成一叠。', '[all]210 张照片，全都这样叠，[f]6 张一叠，[cnt]最后剩下 35 叠。这就叫组合：[div]先排，再除以重复的遍数。'],
        draw(s) {
          const at = (k) => [330 + (k % 3) * 310, 185 + Math.floor(k / 3) * 230];
          const men = [0, 1, 2].map((k) => s.person([440 + k * 200, 460], { h: 260, c: TINT[k] }));
          s.at(0.2).group(men).pop(0.5, { gap: 0.2 });
          s.at('pick').group(men).pulse(0.7, { by: 1.3, gap: 0.35 });
          s.at('six', -0.1).group(men).hide(0.3);
          const k = s.num(0);
          const pics = PERMS.map((p, i) => photo(s, () => [lerp(at(i)[0], 640 + (i - 2.5) * 13, k.v), lerp(at(i)[1], 290 - (i - 2.5) * 13, k.v)], p, 250));
          s.at('six', 0.3).group(pics).pop(0.4, { gap: 0.3 });
          s.at('same', 0.3).group(pics).pulse(0.6, { gap: 0.1 });
          const one = s.label('同一伙人', [640, 560], { size: 52, c: 'pink', weight: 700 });
          one.pop(0.5, { delay: 0.2 });
          s.at('stack');
          k.to(1, 1.2);
          one.set('6 张 = 1 叠', 0.4, { c: 'green', delay: 0 }).hide(0.3, { delay: s.span('stack', 'all') - 0.8 });
          s.at('all', -0.4).group(pics).hide(0.3);
          // 210 张小照片，打乱了排成 21 列 10 行，再按“同一伙人”6 张一叠
          const R = rnd(4);
          const mix = range(210);
          for (let i = 209; i > 0; i--) {
            const j = Math.floor(R() * (i + 1));
            [mix[i], mix[j]] = [mix[j], mix[i]];
          }
          const wall = s.swarm(210, { r: 14, shape: 'square', c: 'blue', layout: (i) => [60 + (mix[i] % 21) * 37, 90 + Math.floor(mix[i] / 21) * 48] });
          range(35).forEach((g) => wall.paintOnly((i) => Math.floor(i / 6) === g, TINT[g % 7], 0));
          s.at('all', -0.1);
          wall.pour(1);
          const n = s.label('210 张', [1050, 150], { size: 60, weight: 700 });
          n.pop(0.4, { delay: 0.3 });
          s.at('f');
          wall.arrange((i) => {
            const g = Math.floor(i / 6);
            const j = i % 6;
            return [110 + (g % 7) * 108 + j * 6, 110 + Math.floor(g / 7) * 98 - j * 6];
          }, 1.2, { gap: 0.004 });
          s.at('cnt');
          const f = s.tex('\\frac{210}{6}=\\gold{35}', [1050, 290], { size: 68 });
          f.write(0.9);
          s.at('div', -0.2);
          s.tex('\\mathrm C_7^3=\\frac{\\mathrm A_7^3}{3!}', [1050, 460], { size: 64 }).write(1);
          wall.pulse(0.9, { by: 1.25, delay: 0.6 });
        },
        ask: { q: '还是这 7 个人。挑 3 个去开会有 35 种挑法，挑 4 个去呢？', options: ['比 35 多，人更多了', '还是 35 种', '比 35 少'], answer: 1, why: '挑好 4 个人去，也就同时挑好了 3 个人留下。往下拖一拖就看见了。' },
      },
      {
        title: '去的和留下的',
        say: '试着改变挑出来的人数。[m1]挑 1 个，7 种；[m2]挑 2 个，21 种；[m3]挑 3 个，35 种。[m4]挑 4 个呢？还是 35 种！[stay]因为 4 个人站出来，后面正好留下 3 个，挑谁去，就是挑谁留。[sym]所以这些柱子左右对称，中间最高。',
        draw(s) {
          const m = s.num(0, { min: 0, max: 7, step: 1, label: '挑几个人', fmt: (v) => `${Math.round(v)} 个` });
          const X = (k) => 150 + k * 100;
          const M = () => Math.round(m.v);
          const crowd = s.custom((ctx, { c }) => {
            for (let i = 0; i < 7; i++) {
              const q = clamp(m.v - i);
              man(ctx, 200 + i * 100, 170 + q * 48, 118, q > 0.5 ? c(TINT[i]) : c('faint', 0.75));
            }
          });
          s.at(0.1).group(crowd).show(0.4);
          const Y = 575;
          const bars = s.custom((ctx, { c, p }) => {
            C7.forEach((v, k) => {
              const h = v * 7.2 * clamp(p * 3 - k * 0.28);
              const on = k === M();
              ctx.fillStyle = c(on ? 'gold' : 'blue', on ? 0.85 : 0.35);
              ctx.fillRect(X(k) - 34, Y - h, 68, h);
              ctx.strokeStyle = c(on ? 'gold' : 'blue', 1);
              ctx.lineWidth = 2.5;
              ctx.strokeRect(X(k) - 34, Y - h, 68, h);
            });
          });
          s.at(0.7).group(bars).draw(1.1);
          s.group(range(8).map((k) => s.label(String(k), [X(k), Y + 28], { size: 30, c: 'dim' }))).show(0.3, { gap: 0.06 });
          const vals = C7.map((v, k) => s.label(() => (k === M() ? `**${v}**` : `${v}`), [X(k), Y - v * 7.2 - 24], { size: 34 }));
          const f = s.tex(() => `\\mathrm C_7^{${M()}}=\\gold{${C7[M()]}}`, [1070, 330], { size: 76 });
          const g = s.tex(() => `\\mathrm A_7^{${M()}}=${A7[M()]}`, [1070, 210], { size: 52, c: 'dim' });
          s.at('m1', -0.2);
          m.to(1, 0.5);
          s.group(vals).show(0.3, { gap: 0.05 });
          s.group(g, f).show(0.4);
          s.at('m2', -0.2);
          m.to(2, 0.5);
          s.at('m3', -0.2);
          m.to(3, 0.5);
          s.at('m4', 0.2);
          m.to(4, 0.6);
          f.pulse(0.9, { by: 1.2, delay: 0.7 });
          s.at('stay', 0.3);
          const go = s.label(() => `去 ${M()} 个`, [1070, 460], { size: 44, c: 'gold' });
          const stay = s.label(() => `留 ${7 - M()} 个`, [1070, 530], { size: 44, c: 'dim' });
          go.pop(0.4);
          stay.pop(0.4, { delay: 1 });
          m.to(3, 0.7, { delay: 2.4 });
          m.to(4, 0.7, { delay: 3.7 });
          s.at('sym');
          s.group(vals.slice(0, 4)).pulse(0.6, { by: 1.5, gap: 0.3 });
          s.group(vals.slice(4).reverse()).pulse(0.6, { by: 1.5, gap: 0.3 });
        },
      },
      {
        title: '又数重了',
        say: '最常掉的坑，是分队。甲乙丙丁四个人打球，两个对两个，有几种分法？[c]从 4 个里挑 2 个，6 种，对吗？[list]一个个列出来看。[a]甲乙对丙丁，[b]丙丁对甲乙，这不就是同一场吗！[fold]两两重复，再除以 2，[three]其实只有 3 种。数重了几遍，就除以几。',
        draw(s) {
          const NAME = ['甲', '乙', '丙', '丁'];
          s.at(0.2);
          const top = NAME.map((n, i) => s.card([415 + i * 150, 270], n, { w: 120, h: 150, size: 70, c: TINT[i] }));
          s.group(top).pop(0.4, { gap: 0.2 });
          s.at(4.2);
          s.group(top.slice(0, 2)).move([-60, 0], 0.6);
          s.group(top.slice(2)).move([60, 0], 0.6);
          s.at('c');
          const six = s.tex('\\mathrm C_4^2=6\\;?', [640, 480], { size: 78 });
          six.write(0.8);
          s.at('list', -0.1).group(top, six).hide(0.3);
          const T = [['甲乙', '丙丁'], ['甲丙', '乙丁'], ['甲丁', '乙丙']];
          const k = range(3).map(() => s.num(0));
          const Y = (i) => 135 + i * 165;
          const left = T.map((t, i) => [s.card([215, Y(i)], t[0], { w: 170, h: 100, size: 54, c: 'blue' }), s.label('对', [330, Y(i)], { size: 36, c: 'dim' }), s.card([445, Y(i)], t[1], { w: 170, h: 100, size: 54, c: 'blue' })]);
          const right = T.map((t, i) => [
            s.card(() => [lerp(835, 445, k[i].v), Y(i) - 60 * Math.sin(k[i].v * Math.PI)], t[1], { w: 170, h: 100, size: 54, c: 'pink' }),
            s.label('对', [950, Y(i)], { size: 36, c: 'dim' }),
            s.card(() => [lerp(1065, 215, k[i].v), Y(i) + 60 * Math.sin(k[i].v * Math.PI)], t[0], { w: 170, h: 100, size: 54, c: 'pink' }),
          ]);
          s.at('list', 0.2);
          s.group(left, right).pop(0.3, { gap: 0.05 });
          s.at('a').group(left[0]).pulse(0.8, { by: 1.35 });
          s.at('b').group(right[0]).pulse(0.8, { by: 1.35 });
          s.at('fold', -0.2);
          s.stagger(range(3), 0.45, (i) => {
            k[i].to(1, 1.1);
            right[i][1].hide(0.3);
            s.group(right[i][0], right[i][2]).color('blue', 0.4, { delay: 0.9 });
          });
          s.at('three', -0.2);
          s.tex('\\frac{\\mathrm C_4^2}{2}=\\gold{3}', [900, 300], { size: 92 }).write(0.9);
          s.group(left.map((x) => [x[0], x[2]])).pulse(0.6, { by: 1.3, gap: 0.12, delay: 1 });
        },
      },
      {
        title: '换一换位置',
        say: '分不清是排还是选，就把挑出来的人[sw]换一换位置，看结果变没变。[yes]照片变了，就是排列；[no]开会的还是这几位，没变，就是组合。[end2]十四年的合影，和 35 种开会的名单，只差在顺序算不算数。',
        draw(s) {
          const k = s.num(0);
          const slot = [0, 1, 2].map((i) => () => lerp(i, [1, 2, 0][i], k.v));
          const pic = s.custom((ctx, { c }) => {
            const [x, y, w, h] = [330, 250, 420, 280];
            ctx.fillStyle = c('#dfe3ff');
            ctx.beginPath();
            ctx.roundRect(x - w / 2, y - h / 2, w, h, 10);
            ctx.fill();
            ctx.fillStyle = c('#1c2350');
            ctx.fillRect(x - w / 2 + 14, y - h / 2 + 14, w - 28, h - 28);
            slot.forEach((u, i) => man(ctx, x + (u() - 1) * 120, y + h / 2 - 14, 175, c(TINT[i])));
          });
          const table = s.custom((ctx, { c }) => {
            slot.forEach((u, i) => man(ctx, 950 + (u() - 1) * 130, 322 - 26 * (1 - Math.abs(u() - 1)), 170, c(TINT[i])));
            ctx.beginPath();
            ctx.ellipse(950, 335, 230, 60, 0, 0, 7);
            ctx.fillStyle = c('#0d3a35');
            ctx.fill();
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 6;
            ctx.stroke();
          });
          s.at(0.1).group(pic, table).pop(0.5, { gap: 0.4 });
          s.at('sw');
          k.to(1, 1.3);
          s.at('yes', -0.2);
          pic.pulse(0.6);
          s.label('变了', [330, 445], { size: 40, c: 'gold' }).show(0.4);
          s.label('排列 $\\mathrm A_n^m$', [330, 515], { size: 58, c: 'gold', weight: 700 }).pop(0.5, { delay: 0.6 });
          s.at('no', 0.2);
          s.label('没变', [950, 445], { size: 40, c: 'green' }).show(0.4, { delay: 0.6 });
          s.label('组合 $\\mathrm C_n^m$', [950, 515], { size: 58, c: 'green', weight: 700 }).pop(0.5, { delay: 1.4 });
          s.at('end2', -0.2);
          k.to(0, 1.4, { delay: 0.2 });
          s.label('$7!$ = 5040', [330, 595], { size: 44 }).show(0.4, { delay: 0.4 });
          s.label('$\\mathrm C_7^3$ = 35', [950, 595], { size: 44 }).show(0.4, { delay: 1.8 });
          k.to(1, 1.4, { delay: 3 });
        },
      },
    ],
  };
};
