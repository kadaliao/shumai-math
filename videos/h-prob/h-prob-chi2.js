// 独立性检验
// 核心画面：先假设药没用，把两百人的分组标签撕下来洗牌重发一千次，看纯靠运气能分出多大的差别；真实的 72 站在这座小山的外头，这就是不信“碰巧”的理由
export default ({ range, lerp, clamp, rnd }) => {
  // 200 个人，前 120 个是康复的。一次洗牌：随便挑 100 个进服药组
  const R = rnd(31);
  const isWell = (i) => i < 72 || (i >= 100 && i < 148);
  const shuffles = range(1000).map(() => {
    const a = range(200);
    for (let i = 0; i < 100; i++) {
      const j = i + Math.floor(R() * (200 - i));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  });
  const counts = shuffles.map((a) => a.slice(0, 100).filter(isWell).length);
  const FAR = counts.filter((c) => Math.abs(c - 60) >= 12).length;
  const chi = (a) => (a - 60) ** 2 / 12;

  const GX = [330, 950];
  /** 某一种分组下，每个人站在哪：两块 20 列 5 行，康复的排在前面 */
  const seats = (list) => {
    const at = [];
    [0, 1].forEach((g) => {
      const who = list.slice(g * 100, g * 100 + 100);
      const well = who.filter(isWell);
      const ill = who.filter((i) => !isWell(i));
      [...well, ...ill].forEach((i, k) => (at[i] = [GX[g] + ((k % 20) - 9.5) * 25, 105 + Math.floor(k / 20) * 25]));
    });
    return at;
  };
  const REAL = seats(range(200));

  return {
    scenes: [
      {
        title: '是药管用，还是碰巧',
        say: '一种新药，找来 200 个病人。[a]一百人吃药，72 个好了；[b]一百人没吃，48 个好了。[c]差了 24 个，药很管用？[d]也有人说：没准是碰巧，体质好的刚好多分到了这边。[q]运气，真能分出这么大的差别吗？',
        draw(s) {
          const all = s.swarm(200, { r: 9, c: 'dim', layout: (i) => [REAL[i][0], REAL[i][1] + 90] });
          s.at(0.1);
          all.pour(1.4);
          const head = ['服药组 100 人', '对照组 100 人'].map((t, g) => s.label(t, [GX[g], 125], { size: 48, c: g ? 'violet' : 'gold', weight: 700 }));
          s.at('a', -0.1).group(head[0]).pop(0.4);
          all.paintOnly((i) => i < 72, 'green', 0.3, { gap: 0.004 });
          s.label('72 个好了', [GX[0], 400], { size: 60, c: 'green', weight: 700 }).pop(0.4, { delay: 1.2 });
          s.at('b', -0.1).group(head[1]).pop(0.4);
          all.paintOnly((i) => i >= 100 && i < 148, 'green', 0.3);
          s.label('48 个好了', [GX[1], 400], { size: 60, c: 'green', weight: 700 }).pop(0.4, { delay: 1.2 });
          s.at('c', 0.1);
          const diff = s.label('差 24 个', [640, 500], { size: 64, c: 'pink', weight: 700 });
          diff.pop(0.4);
          s.at('d', 0.8);
          all.arrange((i) => (i >= 48 && i < 72 ? [REAL[i][0], REAL[i][1] + 90 - 18] : [REAL[i][0], REAL[i][1] + 90]), 0.5);
          all.arrange((i) => [REAL[i][0], REAL[i][1] + 90], 0.5, { delay: 0.7 });
          s.label('药管用？', [430, 590], { size: 50, c: 'gold' }).pop(0.4, { delay: 1.6 });
          s.label('碰巧？', [850, 590], { size: 50, c: 'dim' }).pop(0.4, { delay: 2.4 });
          s.at('q', 0.2);
          diff.pulse(0.8, { by: 1.3 });
          diff.pulse(0.8, { by: 1.3, delay: 1.6 });
        },
        ask: { q: '假设药一点用也没有，把 200 人随便分成两组。纯靠运气，会分出 72 比 48 这么大的差别吗？', options: ['常有的事', '偶尔，十次里有一两次', '几乎不会'], answer: 2, why: '光靠嘴争不出来。把标签撕下来，重新发给大家，真的试一试。' },
      },
      {
        title: '洗牌一千次',
        say: ['先假设药没用。那这 120 个人，分到哪边都会好。[mix]把标签全撕下来，洗牌，重新发：[c1]这回，“服药组”好了 63 个。[c2]再洗一次，54 个。', '[many]洗上一千次，堆成一座小山，中间是 60。[far]真实的 72 在哪儿？在山脚外头！[one]一千次里，差得这么远的，只碰上 1 次。说是碰巧，太牵强。'],
        draw(s) {
          const all = s.swarm(200, { r: 8.5, c: 'dim', layout: (i) => REAL[i] });
          all.paintOnly(isWell, 'green', 0);
          s.at(0).group(all).show(0.2);
          const lab = ['服药组', '对照组'].map((t, g) => s.label(t, [GX[g], 48], { size: 42, c: g ? 'violet' : 'gold', weight: 700 }));
          s.group(lab).show(0.2);
          s.at(2.2);
          all.pulse(0.6, { by: 1.15 });
          const k = s.num(0);
          const X = (v) => 640 + (v - 60) * 34;
          const Y0 = 560;
          const mess = rnd(2);
          const cloud = range(200).map(() => [140 + mess() * 1000, 80 + mess() * 170]);
          const deal = (name, off, seat, d) => {
            s.at(name, off);
            all.arrange((i) => cloud[i], d);
            all.arrange((i) => seat[i], d, { delay: d + 0.1 });
          };
          s.at('mix', 0.3).group(lab).hide(0.3);
          deal('mix', 0.3, seats(shuffles[0]), 1.1);
          s.at('mix', 2.3).group(lab).show(0.3);
          const axis = s.line([90, Y0], [1190, Y0], { c: 'dim', w: 4, glow: 0 });
          axis.draw(0.6);
          const ticks = [45, 50, 55, 60, 65, 70, 75].map((v) => s.label(String(v), [X(v), Y0 + 34], { size: 34, c: 'dim' }));
          s.group(ticks).show(0.3, { gap: 0.05 });
          const say = (name, off, n) => {
            s.at(name, off);
            const t = s.label(`${counts[n]} 个`, [GX[0], 275], { size: 52, c: 'green', weight: 700 });
            t.pop(0.3);
            t.to([X(counts[n]), Y0 - 40], 0.8, { delay: 0.7 });
            t.hide(0.3, { delay: 1.5 });
            s.dot([X(counts[n]), Y0 - 8], { r: 9, c: 'gold' }).pop(0.3, { delay: 1.4 });
          };
          say('c1', 0.6, 0);
          deal('c2', -0.6, seats(shuffles[1]), 0.6);
          say('c2', 0.9, 1);
          const hist = s.custom((ctx, { c }) => {
            const n = Math.round(k.v);
            const b = {};
            for (let i = 0; i < n; i++) b[counts[i]] = (b[counts[i]] || 0) + 1;
            for (const [v, h] of Object.entries(b)) {
              const far = Math.abs(v - 60) >= 12;
              ctx.fillStyle = c(far ? 'red' : 'gold', 0.7);
              ctx.fillRect(X(+v) - 14, Y0 - 3 - h * 2, 28, h * 2);
            }
          });
          s.at('many', 0).group(hist).show(0.1);
          k.to(20, 1.2, { ease: 'lin' });
          k.to(1000, 3, { ease: 'io', delay: 1.2 });
          range(9).forEach((j) => all.arrange((i) => seats(shuffles[j + 2])[i], 0.18, { delay: 0.3 + j * 0.42 }));
          s.label(() => `${Math.round(k.v)} 次`, [180, 330], { size: 52, c: 'gold', weight: 700 }).show(0.3);
          s.at('far', 0.5);
          all.arrange((i) => REAL[i], 0.8);
          const pin = s.arrow([X(72), 330], [X(72), Y0 - 12], { c: 'red', w: 7 });
          pin.draw(0.6, { delay: 0.3 });
          s.label('72', [X(72), 292], { size: 66, c: 'red', weight: 700 }).pop(0.4, { delay: 0.6 });
          s.at('one', 1.2);
          const cnt = s.label(`只有 ${FAR} 次`, [X(72) + 122, 400], { size: 42, c: 'red' });
          cnt.pop(0.4);
          pin.pulse(0.7, { by: 1.3, delay: 0.8 });
          hist.pulse(0.7, { by: 1.03, delay: 2.2 });
        },
      },
      {
        title: '每一格差多少',
        say: '每回洗一千次太累，有个数能代替它。[sixty]两组合起来，六成的人好了。要是药没用，每组都该好 60 个，没好 40 个。[gap]真实的呢，这边多了 12，那边少了 12。[sq]每格把差平方，除以该有的数，[sum]四格加起来，正好 12。[name]它叫卡方，量的是离“没关系”有多远。',
        draw(s) {
          const Y0 = 540;
          const U = 4.3;
          const X = [150, 420];
          const cut = [s.num(60), s.num(60)];
          const bars = X.map((x, g) => [
            s.rect(x, () => Y0 - cut[g].v * U, 170, () => cut[g].v * U, { c: 'green', w: 3, fill: 0.5, glow: 0 }),
            s.rect(x, Y0 - 100 * U, 170, () => (100 - cut[g].v) * U, { c: 'dim', w: 3, fill: 0.2, glow: 0 }),
          ]);
          s.at(0.1).group(bars).show(0.4, { gap: 0.1 });
          s.group(['服药组', '对照组'].map((t, g) => s.label(t, [X[g] + 85, Y0 + 36], { size: 40, c: g ? 'violet' : 'gold', weight: 700 }))).show(0.3);
          s.at(1);
          cut[0].to(72, 0.8);
          cut[1].to(48, 0.8);
          const num = X.map((x, g) => [s.label(() => `好 ${Math.round(cut[g].v)}`, [x + 85, Y0 - 100], { size: 44, weight: 700 }), s.label(() => `没好 ${Math.round(100 - cut[g].v)}`, [x + 85, Y0 - 100 * U + 48], { size: 36, c: 'dim' })]);
          s.group(num).show(0.3, { gap: 0.1 });
          s.at('sixty', 0.6);
          const line = s.line([X[0] - 40, Y0 - 60 * U], [X[1] + 210, Y0 - 60 * U], { c: 'pink', w: 6, dash: [14, 9] });
          line.draw(0.8);
          const l60 = s.label('该有 60', [712, Y0 - 60 * U + 32], { size: 38, c: 'pink' });
          l60.show(0.4, { delay: 0.5 });
          s.label('该有 40', [712, Y0 - 60 * U - 32], { size: 38, c: 'pink' }).show(0.4, { delay: 1.6 });
          cut[0].to(60, 0.8, { delay: 2.2 });
          cut[1].to(60, 0.8, { delay: 2.2 });
          s.at('gap', 0);
          cut[0].to(72, 0.8);
          cut[1].to(48, 0.8, { delay: 0.8 });
          const zone = [s.rect(X[0], Y0 - 72 * U, 170, 12 * U, { c: 'red', w: 4, fill: 0.45 }), s.rect(X[1], Y0 - 60 * U, 170, 12 * U, { c: 'red', w: 4, fill: 0.45 })];
          zone[0].show(0.3, { delay: 0.8 });
          zone[1].show(0.3, { delay: 1.6 });
          s.label('+12', [X[0] + 85, Y0 - 66 * U], { size: 42, weight: 700 }).pop(0.3, { delay: 0.9 });
          s.label('−12', [X[1] + 85, Y0 - 54 * U], { size: 42, weight: 700 }).pop(0.3, { delay: 1.7 });
          s.at('sq', 0.4);
          const terms = ['\\frac{12^2}{60}', '\\frac{12^2}{40}', '\\frac{12^2}{60}', '\\frac{12^2}{40}'];
          const pos = [[900, 130], [900, 260], [1100, 130], [1100, 260]];
          s.group(terms.map((t, i) => s.tex(t, pos[i], { size: 56 }))).show(0.3, { gap: 0.45 });
          s.group(zone).pulse(0.6, { by: 1.08, gap: 0.8 });
          s.at('sum', -0.1);
          s.group([s.tex('+', [1000, 130], { size: 50, c: 'dim' }), s.tex('+', [900, 196], { size: 40, c: 'dim' }), s.tex('+', [1000, 260], { size: 50, c: 'dim' }), s.tex('+', [1100, 196], { size: 40, c: 'dim' })]).show(0.3);
          const res = s.tex('\\chi^2=\\red{12}', [1000, 385], { size: 88 });
          res.write(0.8, { delay: 0.3 });
          s.at('name', 0.4);
          res.pulse(0.7, { by: 1.2 });
          s.tex('\\chi^2=\\frac{n(ad-bc)^2}{(a+b)(c+d)(a+c)(b+d)}', [975, 530], { size: 42, c: 'dim' }).write(1.4, { delay: 1 });
        },
      },
      {
        title: '划一条线',
        say: '差多远才算远？改改服药组康复的人数。[z]60 个，卡方是 0；[g]差得越多，长得越快。[l1]先划一条线，3.841：要是真没关系，越过它的机会只有百分之 5。[l2]再严一点，10.828，千分之 1。[us]我们的 72，两条线都越过去了。[so]所以敢说：药和康复有关系，错判的机会不超过千分之 1。',
        draw(s) {
          const a = s.num(60, { min: 42, max: 78, step: 1, label: '服药组康复', fmt: (v) => `${Math.round(v)} 人` });
          const X = (v) => 120 + (v - 42) * 19.5;
          const Y = (v) => 545 - v * 17;
          s.at(0.1);
          s.line([90, 545], [860, 545], { c: 'dim', w: 3.5, glow: 0 }).draw(0.5);
          s.group([48, 54, 60, 66, 72].map((v) => s.label(String(v), [X(v), 580], { size: 34, c: 'dim' }))).show(0.3, { gap: 0.05 });
          const cur = s.path(range(145).map((i) => [X(42 + i / 4), Y(chi(42 + i / 4))]), { c: 'blue', w: 6 });
          cur.draw(1.4, { delay: 0.3 });
          const dot = s.dot(() => [X(a.v), Y(chi(a.v))], { r: 14, c: 'gold' });
          const drop = s.line(() => [X(a.v), 545], () => [X(a.v), Y(chi(a.v))], { c: 'gold', w: 4, dash: [9, 7] });
          s.at('z', -0.1).group(dot, drop).show(0.3);
          const A = () => Math.round(a.v);
          const val = s.tex(() => `\\chi^2=\\gold{${+chi(A()).toFixed(2)}}`, [1065, 120], { size: 76 });
          val.show(0.3);
          const tb = [['服药', () => A(), () => 100 - A()], ['对照', () => 120 - A(), () => A() - 20]];
          const cells = tb.map(([n, u, v], i) => [s.label(n, [930, 285 + i * 62], { size: 38, c: i ? 'violet' : 'gold' }), s.label(() => String(u()), [1060, 285 + i * 62], { size: 44, c: 'green', weight: 700 }), s.label(() => String(v()), [1175, 285 + i * 62], { size: 44 })]);
          const hd = [s.label('好', [1060, 228], { size: 36, c: 'dim' }), s.label('没好', [1175, 228], { size: 36, c: 'dim' })];
          s.group(hd, cells).show(0.3, { gap: 0.03 });
          s.at('g', 0.1);
          a.to(75, 1.4);
          a.to(47, 1.6, { delay: 1.5 });
          const cutLine = (y, c, t) => [s.line([90, Y(y)], [840, Y(y)], { c, w: 5, dash: [14, 9] }), s.label(t, [X(60), Y(y) - 26], { size: 34, c, weight: 700 })];
          s.at('l1', 0.4);
          const c1 = cutLine(3.841, 'pink', '3.841：5%');
          c1[0].draw(0.6);
          c1[1].show(0.3, { delay: 0.5 });
          a.to(60, 1, { delay: 0.6 });
          a.to(67, 1.4, { delay: 2.8 });
          s.at('l2', 0.1);
          const c2 = cutLine(10.828, 'red', '10.828：0.1%');
          c2[0].draw(0.6);
          c2[1].show(0.3, { delay: 0.5 });
          s.at('us', -0.1);
          a.to(72, 1.3);
          dot.pulse(0.8, { by: 1.7, delay: 1.4 });
          s.at('so', 0.3);
          s.label(() => (chi(A()) > 3.841 ? '过线：有关系' : '没过线：证据不够'), [1070, 470], { size: 42, weight: 700 }).pop(0.5);
          val.pulse(0.7, { by: 1.15, delay: 1 });
          s.group(c1[0], c2[0]).pulse(0.7, { by: 1.6, gap: 0.5, delay: 2.4 });
        },
        ask: { q: '同样是百分之 72 对百分之 48，可每组只有 25 个人。还能下同样的结论吗？', options: ['能，比例一点没变', '不能，证据不够了', '说明药没用'], answer: 1, why: '人少，运气的动静就大。看看卡方会缩到多小。' },
      },
      {
        title: '人少了，就说不准',
        say: '每组 25 人：[s]18 个好，对 12 个好，比例没变，[x]卡方却只有 3，没过线。[no]最容易写错的是：没过线，不等于药没用，只是证据不够。[grow]把人加上去，50 人，6；100 人，12。[why]同样的差别，人越多，越不像是碰巧。',
        draw(s) {
          const n = s.num(25, { min: 25, max: 200, step: 25, label: '每组人数', fmt: (v) => `${Math.round(v)} 人` });
          const N = () => Math.round(n.v / 25) * 25;
          const cols = 25;
          const field = [0, 1].map((g) => s.custom((ctx, { c }) => {
            const well = Math.round(N() * (g ? 0.48 : 0.72));
            for (let i = 0; i < N(); i++) {
              ctx.fillStyle = c(i < well ? 'green' : 'dim', i < well ? 0.95 : 0.45);
              ctx.beginPath();
              ctx.arc(110 + (i % cols) * 23, 140 + g * 265 + Math.floor(i / cols) * 23, 8.5, 0, 7);
              ctx.fill();
            }
          }));
          s.at(0.05).group(field).show(0.3, { gap: 0.3 });
          s.group(['服药组', '对照组'].map((t, g) => s.label(t, [165, 95 + g * 265], { size: 40, c: g ? 'violet' : 'gold', weight: 700 }))).show(0.3);
          s.at('s', 0);
          s.group([0, 1].map((g) => s.label(() => `${Math.round(N() * (g ? 0.48 : 0.72))} 个好`, [390, 95 + g * 265], { size: 44, c: 'green', weight: 700 }))).pop(0.4, { gap: 0.8 });
          s.group(field).pulse(0.6, { by: 1.04, gap: 0.8 });
          const Y0 = 560;
          const K = 19;
          s.at('x', -0.3);
          s.line([850, Y0], [1165, Y0], { c: 'dim', w: 3.5, glow: 0 }).draw(0.4);
          const v = () => 0.12 * n.v;
          const bar = s.custom((ctx, { c }) => {
            const col = v() > 3.841 ? 'green' : 'blue';
            ctx.fillStyle = c(col, 0.5);
            ctx.strokeStyle = c(col);
            ctx.lineWidth = 4;
            ctx.fillRect(960, Y0 - v() * K, 120, v() * K);
            ctx.strokeRect(960, Y0 - v() * K, 120, v() * K);
          });
          bar.show(0.4);
          s.label(() => `χ² = ${(0.12 * N()).toFixed(0)}`, () => [1020, Y0 - Math.max(3.841, v()) * K - 40], { size: 52, weight: 700 }).show(0.4, { delay: 0.3 });
          const cut = s.line([850, Y0 - 3.841 * K], [1165, Y0 - 3.841 * K], { c: 'pink', w: 5, dash: [14, 9] });
          cut.draw(0.5, { delay: 0.8 });
          s.label('3.841', [1220, Y0 - 3.841 * K], { size: 36, c: 'pink', weight: 700 }).show(0.3, { delay: 1.1 });
          s.at('no', 1.2);
          const w = s.label('没过线 ≠ 没关系', [395, 585], { size: 56, c: 'red', weight: 700 });
          w.pop(0.5);
          cut.pulse(0.7, { by: 1.5, delay: 1.2 });
          bar.pulse(0.7, { by: 1.05, delay: 2.2 });
          w.pulse(0.7, { by: 1.12, delay: 3.2 });
          s.at('grow', 0.4);
          w.hide(0.4);
          n.to(50, 1);
          n.to(100, 0.9, { delay: 1.9 });
          s.at('why', 0.2);
          n.to(200, 1.8);
          n.to(100, 1.2, { delay: 2.6 });
        },
      },
      {
        title: '先假设，再不信',
        say: '所以，72 比 48，是碰巧吗？[as]办法是反着来：先假设就是碰巧，[see]再看碰巧能走多远；[out]走不到那儿，就不信它。[warn]最后留神：千分之 1，说的是药要真没用，碰巧差成这样的机会，[not]可不是药没用的机会。',
        draw(s) {
          const X = (v) => 560 + (v - 60) * 34;
          const Y0 = 430;
          const b = {};
          counts.forEach((c) => (b[c] = (b[c] || 0) + 1));
          s.at(0.1);
          s.line([90, Y0], [1190, Y0], { c: 'dim', w: 4, glow: 0 }).draw(0.5);
          const pin = s.dot([X(72), Y0 - 16], { r: 15, c: 'red' });
          pin.pop(0.5, { delay: 0.4 });
          const t = s.label('72', [X(72), Y0 - 70], { size: 64, c: 'red', weight: 700 });
          t.pop(0.4, { delay: 0.7 });
          s.at('as', 0.4);
          s.label('先假设：没关系', [250, 70], { size: 48, c: 'gold', weight: 700 }).pop(0.4);
          const start = s.line([X(60), Y0], [X(60), Y0 - 260], { c: 'gold', w: 5, dash: [12, 8] });
          start.draw(0.6, { delay: 0.6 });
          s.label('60', [X(60), Y0 + 36], { size: 40, c: 'gold', weight: 700 }).show(0.3, { delay: 0.8 });
          s.at('see', -0.1);
          const hist = s.custom((ctx, { p, c }) => {
            for (const [v, h] of Object.entries(b)) {
              const q = clamp(p * 14 - Math.abs(v - 60));
              ctx.fillStyle = c(Math.abs(v - 60) >= 12 ? 'red' : 'gold', 0.6);
              ctx.fillRect(X(+v) - 14, Y0 - 3 - h * 2 * q, 28, h * 2 * q);
            }
          });
          hist.draw(1.8);
          s.at('out', -0.1);
          s.group(pin, t).pulse(0.7, { by: 1.4 });
          s.label('太远了，不信', [1010, 70], { size: 48, c: 'red', weight: 700 }).pop(0.4, { delay: 0.5 });
          s.at('warn', 1.2);
          const yes = s.label('0.1% 是：没用的话，碰巧成这样', [640, 535], { size: 44, c: 'green', weight: 700 });
          yes.pop(0.5);
          hist.pulse(0.7, { by: 1.05, delay: 1.4 });
          pin.pulse(0.7, { by: 1.5, delay: 2.2 });
          s.at('not', 0.1);
          const no = s.label('0.1% 不是：药没用的机会', [640, 602], { size: 44, c: 'red', weight: 700 });
          no.pop(0.5);
          no.pulse(0.7, { by: 1.12, delay: 1.2 });
        },
      },
    ],
  };
};
