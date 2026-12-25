// 随机抽样与用样本估计总体
// 核心画面：每抽一次样，就在数轴上落一个点；样本越大点挤得越紧，可抽法要是偏了，点也越挤越紧，只是挤在了错的地方
export default ({ range, lerp, clamp, rnd, PI }) => {
  const nm = (R) => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * PI * R());
  // 全校 1000 人的身高：男生 600 人平均 170、方差 16，女生 400 人平均 160、方差 11，合起来平均 166
  const R0 = rnd(3);
  const fixed = (n, m, sd) => {
    const z = range(n).map(() => nm(R0));
    const a = z.reduce((t, v) => t + v, 0) / n;
    const d = Math.sqrt(z.reduce((t, v) => t + (v - a) ** 2, 0) / n);
    return z.map((v) => m + ((v - a) / d) * sd);
  };
  const SCHOOL = [...fixed(600, 170, 4), ...fixed(400, 160, Math.sqrt(11))];
  const draw50 = (R, n = 50) => {
    const got = new Set();
    while (got.size < n) got.add(Math.floor(R() * 1000));
    return [...got];
  };
  const avg = (list) => list.reduce((t, i) => t + SCHOOL[i], 0) / list.length;

  return {
    scenes: [
      {
        title: '两百多万份问卷',
        say: '1936 年，美国大选前，一家杂志寄出一千万份问卷，[back]收回两百多万份，[pre]说这位候选人会输。[real]结果一开票，他大胜！[q]问了两百多万人，怎么还错得这么离谱？',
        draw(s) {
          // 一小块代表一万份
          const all = s.swarm(1000, { r: 6, shape: 'square', c: 'dim', layout: (i) => [70 + (i % 50) * 15.5, 90 + Math.floor(i / 50) * 15.5] });
          s.at(0.1);
          all.pour(1.6);
          s.label('1000 万份', [455, 440], { size: 52, c: 'dim', weight: 700 }).pop(0.4, { delay: 1.8 });
          const R = rnd(8);
          const order = range(1000).map((i) => [R(), i]).sort((a, b) => a[0] - b[0]).map((v) => v[1]);
          const rank = new Map(order.slice(0, 227).map((i, k) => [i, k]));
          s.at('back', -0.1);
          all.paintOnly((i) => rank.has(i), 'gold', 0.4);
          all.arrange((i) => [925 + (rank.get(i) % 19) * 15.5, 90 + Math.floor(rank.get(i) / 19) * 15.5], 1, { only: (i) => rank.has(i), delay: 0.3 });
          s.label('200 多万份', [1065, 340], { size: 52, c: 'gold', weight: 700 }).pop(0.4, { delay: 1.2 });
          s.at('pre', 0.2);
          all.pulse(0.7, { by: 1.15 });
          const a = s.card([400, 555], '预测：他会输', { w: 380, h: 100, size: 48, c: 'violet' });
          a.pop(0.5, { delay: 1 });
          s.at('real', 0.2);
          const b = s.card([880, 555], '开票：他大胜', { w: 380, h: 100, size: 48, c: 'red' });
          b.pop(0.5, { delay: 0.6 });
          s.at('q', 0.3);
          all.pulse(0.7, { by: 1.2 });
          s.group(a, b).pulse(0.6, { by: 1.15, gap: 0.5, delay: 1.6 });
        },
        ask: { q: '收回两百多万份问卷，预测还是大错特错。毛病最可能出在哪儿？', options: ['份数还是太少', '问到的那群人，本来就偏', '运气太差'], answer: 1, why: '先别管大选。找一所学校，把“抽样”这件事从头看一遍。' },
      },
      {
        title: '抽一次，落一个点',
        say: '学校有 1000 人，想知道平均身高，就抽 50 个来量。[eq]每个人的机会一样大，这叫简单随机抽样。[one]算出平均数，在数轴上落一个点。[two]再抽 50 人，又落一个点，[three]再来。[many]抽上 200 次，点堆成小山，正中间就是全校真正的平均数，[t]166。',
        draw(s) {
          const R = rnd(49);
          const pos = (i) => [115 + (i % 50) * 21.4, 58 + Math.floor(i / 50) * 12.2];
          const mix = range(1000).map((i) => [R(), i]).sort((a, b) => a[0] - b[0]).map((v) => v[1]);
          const spot = [];
          mix.forEach((who, k) => (spot[who] = pos(k)));
          const crowd = s.swarm(1000, { r: 4.6, c: 'dim', layout: (i) => spot[i] });
          s.at(0.1);
          crowd.pour(1.4);
          const X = (v) => 640 + (v - 166) * 150;
          const Y0 = 560;
          const tries = range(200).map(() => draw50(R));
          const means = tries.map(avg);
          const bins = {};
          const dots = means.map((m) => {
            const b = Math.round((m - 166) * 5);
            bins[b] = (bins[b] || 0) + 1;
            return [X(166 + b / 5), Y0 - 9 - (bins[b] - 1) * 11];
          });
          const axis = s.line([120, Y0], [1160, Y0], { c: 'dim', w: 4, glow: 0 });
          const ticks = range(163, 170).map((v) => s.label(String(v), [X(v), Y0 + 36], { size: 34, c: 'dim' }));
          const take = (name, off, k, hold) => {
            s.at(name, off);
            const pick = s.swarm(50, { r: 7.5, c: 'gold', layout: (i) => spot[tries[k][i]] });
            pick.pour(0.7);
            const down = s.dot(() => dots[k], { r: 9, c: 'gold' });
            pick.arrange(() => dots[k], 0.7, { delay: hold });
            pick.hide(0.15, { delay: hold + 0.65 });
            down.show(0.1, { delay: hold + 0.6 });
            down.pulse(0.6, { by: 1.8, delay: hold + 0.7 });
            return down;
          };
          s.at('eq', -1.5);
          const p1 = s.swarm(50, { r: 7.5, c: 'gold', layout: (i) => spot[tries[3][i]] });
          p1.pour(1);
          p1.pulse(0.7, { by: 1.4, delay: 2 });
          p1.hide(0.4, { delay: 4.4 });
          s.at('eq', 1.2).group(axis).draw(0.8);
          s.group(ticks).show(0.3, { gap: 0.06, delay: 0.4 });
          const a = take('one', 0, 0, 1.3);
          const b = take('two', -0.1, 1, 1);
          const c = take('three', -0.1, 2, 0.9);
          s.at('many', -0.1);
          const pile = s.swarm(200, { r: 6.6, c: 'gold', layout: (i) => dots[i] });
          pile.pour(2.4);
          s.group(a, b, c).hide(0.3, { delay: 2 });
          const blink = range(10).map((j) => s.swarm(50, { r: 7.5, c: 'gold', layout: (i) => spot[tries[10 + j][i]] }));
          blink.forEach((q, j) => {
            q.show(0.05, { delay: j * 0.24 });
            q.hide(0.1, { delay: j * 0.24 + 0.15 });
          });
          s.at('t', -0.6);
          const mark = s.line([X(166), Y0 + 12], [X(166), 310], { c: 'green', w: 5, dash: [12, 8] });
          mark.draw(0.6);
          ticks[3].color('green');
          ticks[3].pulse(0.8, { by: 1.6, delay: 0.5 });
        },
      },
      {
        title: '挤得紧，不等于挤得对',
        say: ['一次抽多少人才好？[n1]每次抽 5 个，点散得很开；[n2]抽 50 个，挤紧了；[n3]抽 400 个，紧紧贴着 166。样本越大，估得越稳。', '[bias]可要是图省事，只在篮球场边拦人呢？[pink]点也越挤越紧，[wrong]却挤在了 171！抽法偏了，样本再大，[sure]只会错得更坚决。'],
        draw(s) {
          const n = s.num(5, { min: 5, max: 400, step: 5, label: '每次抽几个人', fmt: (v) => `${Math.round(v)} 人` });
          const X = (v) => 640 + (v - 168) * 58;
          const NN = () => Math.max(5, n.v);
          const sd = (v) => Math.sqrt((v / NN()) * ((1000 - NN()) / 999));
          const cloud = (m, v, y0, col, seed) => {
            const R = rnd(seed);
            const z = range(260).map(() => [clamp(nm(R), -2.9, 2.9), R()]);
            const a = z.reduce((t, q) => t + q[0], 0) / 260;
            return s.custom((ctx, { c }) => {
              ctx.fillStyle = c(col, 0.75);
              z.forEach(([q, h]) => {
                ctx.beginPath();
                ctx.arc(X(m + (q - a) * sd(v)), y0 - 8 - h * Math.exp((-q * q) / 2) * 165, 5, 0, 7);
                ctx.fill();
              });
            });
          };
          const base = (y0) => s.line([70, y0], [1210, y0], { c: 'dim', w: 3.5, glow: 0 });
          const Y1 = 250;
          const Y2 = 530;
          const b1 = base(Y1);
          s.at(0.1).group(b1).draw(0.5);
          const t1 = range(160, 178, 2).map((v) => s.label(String(v), [X(v), Y1 + 32], { size: 30, c: 'dim' }));
          s.group(t1).show(0.3, { gap: 0.04 });
          const truth = s.line([X(166), 60], [X(166), Y1], { c: 'green', w: 5, dash: [12, 8] });
          truth.draw(0.5, { delay: 0.6 });
          s.label('真的 166', [X(166) - 120, 70], { size: 38, c: 'green', weight: 700 }).show(0.4, { delay: 0.8 });
          s.at('n1', -0.2);
          const good = cloud(166, 38, Y1, 'gold', 4);
          good.show(0.4);
          s.label(() => `每次 ${Math.round(n.v / 5) * 5} 人`, [1070, 100], { size: 50, weight: 700 }).pop(0.4);
          s.at('n2', -0.1);
          n.to(50, 1.2);
          s.at('n3', -0.1);
          n.to(400, 1.4);
          good.pulse(0.7, { by: 1.05, delay: 2.4 });
          s.at('bias', 0.4);
          n.to(5, 1);
          s.group(good).dim(0.35, 0.5);
          const b2 = base(Y2);
          b2.draw(0.5);
          const t2 = range(160, 178, 2).map((v) => s.label(String(v), [X(v), Y2 + 32], { size: 30, c: 'dim' }));
          s.group(t2).show(0.3, { gap: 0.04 });
          s.label('篮球场边', [200, 400], { size: 46, c: 'pink', weight: 700 }).pop(0.4, { delay: 1.2 });
          const bad = cloud(171, 26, Y2, 'pink', 6);
          bad.show(0.5, { delay: 1.6 });
          s.line([X(166), Y1 + 60], [X(166), Y2], { c: 'green', w: 5, dash: [12, 8] }).draw(0.5, { delay: 1.8 });
          s.at('pink', 0.8);
          n.to(400, 2.2);
          s.at('wrong', 0.1);
          const off = s.arrow([X(166), Y2 - 60], [X(171) - 14, Y2 - 60], { c: 'red', w: 6 });
          off.draw(0.6);
          s.label('差 5 厘米', [X(168.5), Y2 - 95], { size: 38, c: 'red', weight: 700 }).pop(0.4, { delay: 0.5 });
          s.at('wrong', 2.4);
          good.undim(0.4);
          n.to(60, 0.8);
          s.at('sure', -0.2);
          n.to(400, 1);
          off.pulse(0.7, { by: 1.4, delay: 1 });
        },
      },
      {
        title: '先分层，再抽',
        say: '抽法公平，也会赶巧。600 个男生，400 个女生，[bad]一抽，36 个男生、14 个女生，平均身高就被抬高了。[fix]不如先分层，[cell]每 20 人里抽 1 个：[b]男生 30 个，[g]女生 20 个，和全校比例一样。这叫分层随机抽样。',
        draw(s) {
          const U = 15.5;
          const at = (i) => (i < 600 ? [95 + (i % 30) * U, 130 + Math.floor(i / 30) * U] : [650 + ((i - 600) % 20) * U, 130 + Math.floor((i - 600) / 20) * U]);
          const all = s.swarm(1000, { r: 5.2, c: 'blue', layout: at });
          all.paintOnly((i) => i >= 600, 'orange', 0);
          s.at(0.1);
          all.pour(1.4);
          s.label('男 600', [320, 82], { size: 44, c: 'blue', weight: 700 }).show(0.3, { delay: 0.5 });
          s.label('女 400', [797, 82], { size: 44, c: 'orange', weight: 700 }).show(0.3, { delay: 1.2 });
          const R = rnd(17);
          const some = (a, b, k) => {
            const g = new Set();
            while (g.size < k) g.add(a + Math.floor(R() * (b - a)));
            return [...g];
          };
          const bad = [...some(0, 600, 36), ...some(600, 1000, 14)];
          s.at('bad', -0.6);
          all.dim(0.3, 0.4);
          const hit = s.swarm(50, { r: 7.5, c: 'ink', layout: (i) => at(bad[i]) });
          hit.pour(1.2);
          const t1 = s.label('36 : 14', [1110, 220], { size: 72, c: 'red', weight: 700 });
          t1.pop(0.4, { delay: 1.6 });
          const t2 = s.label('平均 167.2', [1110, 310], { size: 44, c: 'red' });
          t2.show(0.4, { delay: 2.8 });
          t1.pulse(0.7, { by: 1.2, delay: 3.4 });
          s.at('fix', -0.1);
          s.group(hit, t1, t2).hide(0.3);
          const grid = [...range(30).map((k) => [95 + (k % 6) * 5 * U, 130 + Math.floor(k / 6) * 4 * U]), ...range(20).map((k) => [650 + (k % 4) * 5 * U, 130 + Math.floor(k / 4) * 4 * U])];
          const boxes = grid.map(([x, y], k) => s.rect(x - U / 2, y - U / 2, 5 * U, 4 * U, { c: k < 30 ? 'blue' : 'orange', w: 2.5, glow: 0 }));
          s.at('cell', -0.4);
          s.group(boxes).draw(0.25, { gap: 0.02 });
          const pick = grid.map(([x, y]) => [x + Math.floor(R() * 5) * U, y + Math.floor(R() * 4) * U]);
          const good = s.swarm(50, { r: 7.5, c: 'ink', layout: (i) => pick[i] });
          s.at('cell', 0.4);
          good.pour(1);
          const slot = (i) => (i < 30 ? [170 + (i % 15) * 21, 520 + Math.floor(i / 15) * 21] : [700 + ((i - 30) % 10) * 21, 520 + Math.floor((i - 30) / 10) * 21]);
          s.at('b', -0.2);
          good.paintOnly((i) => i < 30, 'blue', 0.4);
          good.arrange(slot, 0.9, { only: (i) => i < 30, gap: 0.01 });
          s.label('30 个', [317, 595], { size: 48, c: 'blue', weight: 700 }).pop(0.4, { delay: 0.8 });
          s.at('g', -0.2);
          good.paintOnly((i) => i >= 30, 'orange', 0.4);
          good.arrange(slot, 0.9, { only: (i) => i >= 30 });
          s.label('20 个', [795, 595], { size: 48, c: 'orange', weight: 700 }).pop(0.4, { delay: 0.8 });
          s.at('g', 1.4);
          s.tex('\\frac{\\blue{600}}{\\orange{400}}=\\frac{\\blue{30}}{\\orange{20}}', [1116, 270], { size: 68 }).write(1);
        },
        ask: { q: '30 个男生平均 170 厘米，20 个女生平均 160 厘米。全校平均身高估计是多少？', options: ['165 厘米', '166 厘米', '说不准，要重新量'], answer: 1, why: '男生多，得多算几份。下一段把它们当成两缸水，连通起来看。' },
      },
      {
        title: '两缸水',
        say: '这里最容易错：170 加 160，除以 2，得 165？[tank]当成两缸水，一缸 30 份宽，一缸 20 份宽。[open]抽掉隔板，水自己流平，[lv]停在 166。[f]男生人多，要按人数加权。[var]算总方差，也别漏掉两层平均数离 166 的那两段。',
        draw(s) {
          const X0 = 170;
          const U = 12;
          const Y0 = 560;
          const Yh = (v) => Y0 - (v - 150) * 17;
          const k = s.num(0);
          const wave = s.num(0);
          const tank = s.custom((ctx, { p, c }) => {
            const w1 = 30 * U;
            const w2 = 20 * U;
            const h1 = lerp(170, 166, k.v);
            const h2 = lerp(160, 166, k.v);
            const surf = (x, h) => Yh(h) + Math.sin(x / 38 + wave.v * 9) * 5 * Math.sin(PI * clamp(wave.v)) * p;
            const body = (x, w, h, col) => {
              ctx.beginPath();
              ctx.moveTo(x, Y0);
              for (let i = 0; i <= 40; i++) ctx.lineTo(x + (w * i) / 40, lerp(Y0, surf(x + (w * i) / 40, h), p));
              ctx.lineTo(x + w, Y0);
              ctx.fillStyle = c(col, 0.5);
              ctx.fill();
            };
            body(X0, w1, h1, 'blue');
            body(X0 + w1, w2, h2, 'orange');
            ctx.strokeStyle = c('ink', 0.8);
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(X0, Yh(174));
            ctx.lineTo(X0, Y0);
            ctx.lineTo(X0 + w1 + w2, Y0);
            ctx.lineTo(X0 + w1 + w2, Yh(174));
            ctx.stroke();
          });
          const gate = s.num(0);
          const wall = s.line(() => [X0 + 30 * U, Yh(174) - gate.v * 330], () => [X0 + 30 * U, Y0 - 3 - gate.v * 520], { c: 'ink', w: 7, glow: 0 });
          const wrong = s.tex('\\frac{170+160}{2}=165\\;?', [1030, 150], { size: 58 });
          s.at(0.2);
          s.label('男 170', [350, 100], { size: 50, c: 'blue', weight: 700 }).show(0.4);
          s.label('女 160', [650, 100], { size: 50, c: 'orange', weight: 700 }).show(0.4, { delay: 0.3 });
          s.at(2.6);
          wrong.write(1);
          s.at('tank', -0.3).group(tank).draw(1.4);
          wall.show(0.4);
          s.brace([X0, Y0 + 10], [X0 + 30 * U, Y0 + 10], { side: -1, label: '30', size: 36, c: 'blue' }).show(0.4, { delay: 1.6 });
          s.brace([X0 + 30 * U, Y0 + 10], [X0 + 50 * U, Y0 + 10], { side: -1, label: '20', size: 36, c: 'orange' }).show(0.4, { delay: 2.6 });
          s.at('open', -0.1);
          gate.to(1, 0.8);
          wall.hide(0.3, { delay: 0.6 });
          k.to(1, 1.6, { delay: 0.5 });
          wave.to(1, 2.6, { delay: 0.5, ease: 'lin' });
          s.at('lv', 0);
          const lv = s.line([X0 - 30, Yh(166)], [X0 + 50 * U + 30, Yh(166)], { c: 'green', w: 5 });
          lv.draw(0.5);
          s.label('166', [X0 - 78, Yh(166)], { size: 46, c: 'green', weight: 700 }).pop(0.4);
          s.line([X0 - 20, Yh(165)], [X0 + 50 * U + 20, Yh(165)], { c: 'red', w: 4, dash: [10, 8] }).draw(0.5, { delay: 1 });
          s.label('165', [X0 + 50 * U + 62, Yh(165) + 14], { size: 40, c: 'red' }).pop(0.4, { delay: 1.2 });
          wrong.color('red', 0.4, { delay: 1 });
          s.at('f', 0.2);
          wrong.hide(0.3);
          s.tex('\\frac{\\blue{30\\times170}+\\orange{20\\times160}}{50}=\\green{166}', [1030, 170], { size: 50 }).write(1.3, { delay: 0.2 });
          s.at('var', 0.4);
          s.tex('\\frac{30}{50}(16+\\pink{4^2})', [1050, 390], { size: 48 }).write(0.7);
          s.tex('+\\frac{20}{50}(11+\\pink{6^2})=38', [1050, 490], { size: 48 }).write(0.9, { delay: 0.7 });
          const gap = [s.line([X0 + 15 * U, Yh(170)], [X0 + 15 * U, Yh(166)], { c: 'pink', w: 8 }), s.line([X0 + 40 * U, Yh(166)], [X0 + 40 * U, Yh(160)], { c: 'pink', w: 8 })];
          const cut = [s.line([X0, Yh(170)], [X0 + 30 * U, Yh(170)], { c: 'blue', w: 3, dash: [8, 8] }), s.line([X0 + 30 * U, Yh(160)], [X0 + 50 * U, Yh(160)], { c: 'orange', w: 3, dash: [8, 8] })];
          s.group(cut).draw(0.4, { delay: 1.8 });
          s.group(gap).draw(0.4, { gap: 0.4, delay: 2.2 });
          s.group(s.label('4', [X0 + 15 * U + 30, Yh(168)], { size: 40, c: 'pink', weight: 700 }), s.label('6', [X0 + 40 * U + 30, Yh(163)], { size: 40, c: 'pink', weight: 700 })).pop(0.4, { gap: 0.4, delay: 2.4 });
          s.group(gap).pulse(0.7, { by: 1.6, gap: 0.3, delay: 4 });
        },
      },
      {
        title: '扫到八成',
        say: '再抽一批家庭，看每月用水量，[bar]柱子的面积，就是这一段占的比例。[q]想让八成家庭不超标，线划在哪儿？[sweep]从左往右扫：[a]到 12 吨，百分之 72；[b]到 14 吨，刚好百分之 80。[name]这叫第 80 百分位数。',
        draw(s) {
          const t = s.num(0, { min: 0, max: 20, step: 0.5, label: '标准划在', fmt: (v) => `${v.toFixed(1)} 吨` });
          const HS = [0.03, 0.07, 0.08, 0.04, 0.03];
          const X = (v) => 110 + v * 38;
          const Y0 = 540;
          const K = 4900;
          const cum = (v) => HS.reduce((a, h, i) => a + h * clamp(v - i * 4, 0, 4), 0);
          s.at(0.1);
          s.line([80, Y0], [900, Y0], { c: 'dim', w: 3.5, glow: 0 }).draw(0.5);
          s.group(range(6).map((i) => s.label(String(i * 4), [X(i * 4), Y0 + 34], { size: 34, c: 'dim' }))).show(0.3, { gap: 0.05 });
          s.label('吨', [X(20) + 50, Y0 + 34], { size: 34, c: 'dim' }).show(0.3);
          const cols = HS.map((h, i) => s.rect(X(i * 4), Y0 - h * K, 152, h * K, { c: 'blue', w: 3.5, fill: 0.14, glow: 0 }));
          s.at(0.8).group(cols).show(0.4, { gap: 0.25 });
          const flow = s.custom((ctx, { c }) => {
            ctx.fillStyle = c('gold', 0.55);
            HS.forEach((h, i) => {
              const w = clamp(t.v - i * 4, 0, 4);
              if (w > 0) ctx.fillRect(X(i * 4) + 2, Y0 - h * K + 2, w * 38 - (w === 4 ? 4 : 2), h * K - 4);
            });
          });
          flow.show(0.1);
          s.at('bar', 0.3);
          s.group(cols).pulse(0.4, { by: 1.05, gap: 0.2 });
          s.group(HS.map((h, i) => s.label(`${Math.round(h * 400)}%`, [X(i * 4 + 2), Y0 - (h * K) / 2], { size: 38 }))).show(0.3, { gap: 0.25 });
          s.at('q', 0.4);
          const line = s.line(() => [X(t.v), Y0 + 12], () => [X(t.v), 100], { c: 'pink', w: 6 });
          line.draw(0.6);
          t.to(6, 0.8, { delay: 0.6 });
          t.to(0, 0.8, { delay: 1.5 });
          const pct = s.label(() => `${(cum(t.v) * 100).toFixed(0)}%`, [1085, 190], { size: 96, c: 'gold', weight: 700 });
          s.at('sweep', 0.2).group(pct).show(0.3);
          s.label(() => `${t.v.toFixed(1)} 吨`, [1085, 300], { size: 52, c: 'pink', weight: 700 }).show(0.3);
          t.to(12, s.span('sweep', 'a') + 0.9, { ease: 'lin' });
          s.at('b', -0.1);
          t.to(14, 1);
          pct.pulse(0.8, { by: 1.25, delay: 1.2 });
          s.at('name', 0.2);
          s.tex('12+\\frac{0.80-0.72}{0.04}=14', [1085, 440], { size: 42 }).write(1);
          line.pulse(0.8, { by: 1.6, delay: 1.2 });
          flow.pulse(0.7, { by: 1.05, delay: 2.4 });
        },
      },
      {
        title: '先问怎么抽的',
        say: '回头看那一千万份问卷：[who]名单抄自电话簿和车主登记，[reply]肯回信的，又只有四分之一左右。[tight]两百多万人，紧紧挤在了错的地方。[fin]看一个调查，先问怎么抽的，再问抽了多少。',
        draw(s) {
          const Y0 = 485;
          const R = rnd(22);
          const icons = [s.icon('☎️', [250, 170], { size: 110 }), s.icon('🚗', [430, 175], { size: 120 })];
          s.at(0.1);
          const all = s.swarm(400, { r: 7, c: 'dim', layout: (i) => [660 + (i % 25) * 21, 66 + Math.floor(i / 25) * 13.5] });
          all.pour(1.4);
          s.at('who', 0.2).group(icons).pop(0.4, { gap: 0.9 });
          all.paintOnly(null, 'violet', 1.2, { delay: 0.8 });
          s.at('reply', 0.6);
          const back = new Map();
          while (back.size < 91) back.set(Math.floor(R() * 400), back.size);
          all.fadeOnly((i) => !back.has(i), 0.2, 0.6, { delay: 0.6 });
          all.paintOnly((i) => back.has(i), 'pink', 0.6, { delay: 0.6 });
          s.at('tight', -0.3);
          s.line([120, Y0], [1160, Y0], { c: 'dim', w: 4, glow: 0 }).draw(0.5);
          const target = s.line([420, Y0], [420, Y0 - 150], { c: 'green', w: 6, dash: [12, 8] });
          target.draw(0.5);
          s.label('全体选民', [420, Y0 + 40], { size: 40, c: 'green', weight: 700 }).show(0.3);
          const z = range(91).map(() => nm(R));
          const pile = {};
          all.arrange((i) => {
            const b = Math.round(clamp(z[back.get(i)], -2.5, 2.5) * 2);
            pile[b] = pile[b] || [];
            if (!pile[b].includes(i)) pile[b].push(i);
            return [860 + b * 15, Y0 - 10 - pile[b].indexOf(i) * 9];
          }, 1.2, { only: (i) => back.has(i), delay: 0.4 });
          s.label('回信的人', [860, Y0 + 40], { size: 40, c: 'pink', weight: 700 }).show(0.3, { delay: 1.4 });
          s.arrow([440, Y0 - 80], [790, Y0 - 80], { c: 'red', w: 6 }).draw(0.6, { delay: 2.2 });
          s.at('fin', 1.4);
          s.label('怎么抽的', [420, 596], { size: 54, c: 'gold', weight: 700 }).pop(0.4);
          s.label('抽了多少', [860, 596], { size: 44, c: 'dim' }).pop(0.4, { delay: 1.2 });
          target.pulse(0.7, { by: 1.5, delay: 2 });
        },
      },
    ],
  };
};
