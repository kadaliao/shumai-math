// 随机变量与分布列
// 核心画面：一公斤沙子就是全部的概率，按每个结果的机会分堆压在数轴上；数轴当木板，能托平它的支点就是期望，沙子流向哪边，支点就往哪边走
export default ({ range, lerp, clamp, rnd, PI }) => {
  const N = 600;
  // 沙堆：按“高度加宽度”从里往外填，前 m 粒总是一个三角形的堆
  const HEAP = [];
  for (let y = 0; y < 60; y++) for (let x = -60; x <= 60; x++) HEAP.push([x + (y % 2) * 0.5, y, y + Math.abs(x + (y % 2) * 0.5) * 0.85]);
  HEAP.sort((a, b) => a[2] - b[2] || a[0] - b[0]);
  const grain = (cx, y0, j, u = 7) => [cx + HEAP[j][0] * u, y0 - u * 0.6 - HEAP[j][1] * u * 0.88];
  const heap = (ctx, cx, y0, m, u = 7) => {
    ctx.beginPath();
    for (let j = 0; j < m; j++) {
      const [x, y] = grain(cx, y0, j, u);
      ctx.moveTo(x + u * 0.45, y);
      ctx.arc(x, y, u * 0.45, 0, 7);
    }
    ctx.fill();
  };
  const neg = (v) => String(v).replace('-', '−');

  return {
    scenes: [
      {
        title: '玩不玩',
        say: '夜市上有个摊子，掷一颗骰子。[win]掷到 6，赢 10 元；[lose]掷不到，输 3 元。[try]先看别人玩几把：输，输，赢！[think]赢一次的钱，够输三次还有剩。[q]挺划算，你玩不玩？',
        draw(s) {
          const die = s.die([640, 220], 2, { size: 190, c: 'gold' });
          s.at(0.1).group(die).pop(0.4);
          s.at(0.6);
          die.roll(5, 1);
          s.at('win', -0.3);
          die.roll(6, 0.7);
          const w = s.label('+10 元', [1010, 220], { size: 88, c: 'green', weight: 700 });
          w.pop(0.4, { delay: 1 });
          s.at('lose', -0.3);
          die.roll(3, 0.7);
          const l = s.label('−3 元', [270, 220], { size: 88, c: 'pink', weight: 700 });
          l.pop(0.4, { delay: 1 });
          const seen = [[2, 0], [4, 0], [6, 1]];
          const gap = Math.max(0.9, (s.span('try', 'think') - 1.6) / 3);
          seen.forEach(([n, ok], i) => {
            s.at('try', 0.9 + i * gap);
            die.roll(n, 0.6);
            (ok ? w : l).pulse(0.5, { by: 1.3, delay: 0.6 });
            s.card([490 + i * 150, 470], ok ? '+10' : '−3', { w: 120, h: 100, size: 48, c: ok ? 'green' : 'pink' }).pop(0.3, { delay: 0.6 });
          });
          s.at('think', 1.5);
          s.group(w, l).pulse(0.7, { by: 1.25, gap: 0.6 });
          s.at('q', 0.6);
          die.roll(1, 1.2);
          s.label('?', [640, 575], { size: 80, c: 'gold', weight: 700 }).pop(0.4, { delay: 0.6 });
        },
        ask: { q: '掷到 6 赢 10 元，掷不到输 3 元。一直玩下去会怎样？', options: ['会赚，赢的是输的三倍多', '会亏', '不赚不亏'], answer: 1, why: '赢的钱多，可赢的机会少。两样都要算进去，得找一个办法把它们合在一起。' },
      },
      {
        title: '一公斤沙子',
        say: '骰子有六种结果，每种对应一个钱数。[map]这五面，负 3；这一面，是 10。[x]结果一变，数跟着变，这叫随机变量。[sand]把一公斤沙子当成全部的概率，六面平分。[pour]倒到各自的数上：[five]负 3 压着 6 分之 5，[one]10 压着 6 分之 1。[sum]这就是分布列，沙子加起来，总是 1。',
        draw(s) {
          const X = (i) => 200 + i * 176;
          const LX = 330;
          const RX = 960;
          const Y0 = 520;
          const dice = range(6).map((i) => s.die([X(i), 95], i + 1, { size: 88, c: 'gold' }));
          s.at(0.1).group(dice).pop(0.3, { gap: 0.12 });
          s.at('map', -0.4);
          const axis = s.arrow([90, Y0], [1190, Y0], { c: 'dim', w: 4, glow: 0 });
          axis.draw(0.6);
          const a = s.label('−3', [LX, Y0 + 45], { size: 56, c: 'pink', weight: 700 });
          const b = s.label('10', [RX, Y0 + 45], { size: 56, c: 'green', weight: 700 });
          const wires = range(6).map((i) => s.line([X(i), 150], [i < 5 ? LX : RX, Y0 - 12], { c: i < 5 ? 'pink' : 'green', w: 3.5, o: 0.7, glow: 0 }));
          a.show(0.3, { delay: 0.3 });
          s.at('map', 0.2).group(wires.slice(0, 5)).draw(0.6, { gap: 0.18 });
          s.at('map', 2.2);
          b.show(0.3);
          wires[5].draw(0.7);
          s.at('x', 0.2);
          s.group(wires).signal(0.9, { gap: 0.25 });
          const big = s.tex('X', [1150, 250], { size: 120, c: 'gold' });
          big.pop(0.5, { delay: 2.2 });
          s.at('sand', -0.2);
          s.group(wires).hide(0.4);
          big.hide(0.4);
          const sand = s.swarm(N, { r: 3.2, c: 'gold', layout: (i) => grain(X(Math.floor(i / 100)), 250, i % 100) });
          s.at('sand', 0.4);
          sand.pour(1.2);
          s.group(range(6).map((i) => s.tex('\\frac16', [X(i), 295], { size: 40 }))).show(0.3, { gap: 0.1, delay: 1.4 }).hide(0.3, { delay: s.span('sand', 'pour') - 0.6 });
          s.at('pour');
          sand.arrange((i) => (i < 500 ? grain(LX, Y0, i) : grain(RX, Y0, i - 500)), 1.4, { gap: 0.0012 });
          s.at('five', -0.1);
          const pa = s.tex('\\frac56', [LX, 315], { size: 68, c: 'pink' });
          pa.pop(0.4);
          sand.paintOnly((i) => i < 500, 'pink', 0.6);
          s.at('one', -0.1);
          const pb = s.tex('\\frac16', [RX, 395], { size: 68, c: 'green' });
          pb.pop(0.4);
          sand.paintOnly((i) => i >= 500, 'green', 0.6);
          s.at('sum', 0.1);
          s.group(dice).dim(0.3, 0.4);
          s.tex('\\pink{\\frac56}+\\green{\\frac16}=1', [650, 260], { size: 72 }).write(0.9, { delay: 0.9 });
          s.group(pa, pb).pulse(0.7, { by: 1.35, gap: 0.3, delay: 0.3 });
        },
      },
      {
        title: '平衡点',
        say: ['把数轴当成木板。[mid]支点放正中间，板往左一歪。[slide]往沙子多的那头挪，[bal]挪到负的 6 分之 5，平了！[e]这个平衡点就叫期望：每个数乘上它的概率，再加起来。[mean]玩得多了，平均每局亏八毛三。', '[p]中奖的机会要是变大呢？沙子流过去，平衡点就跟着走。[fair]走到 0，才算公平。'],
        draw(s) {
          const p = s.num(1 / 6, { min: 0, max: 1, step: 0.01, label: '中奖的概率', fmt: (v) => v.toFixed(2) });
          const U = 58;
          const O = 420;
          const PX = (v) => O + v * U;
          const Y0 = 420;
          const E = () => -3 + 13 * p.v;
          const off = s.num(3.5 + 5 / 6);
          const FX = () => E() + off.v;
          const plank = s.custom((ctx, { c }) => {
            const f = PX(FX());
            const tilt = clamp(-off.v * 0.035, -0.11, 0.11);
            ctx.fillStyle = c('gold', 0.9);
            ctx.beginPath();
            ctx.moveTo(f, Y0 + 8);
            ctx.lineTo(f - 42, Y0 + 82);
            ctx.lineTo(f + 42, Y0 + 82);
            ctx.fill();
            ctx.save();
            ctx.translate(f, Y0 + 6);
            ctx.rotate(tilt);
            ctx.translate(-f, -Y0 - 6);
            ctx.fillStyle = c('dim', 0.9);
            ctx.fillRect(PX(-6.4), Y0, 19.9 * U, 11);
            const m = Math.round(N * p.v);
            ctx.fillStyle = c('pink');
            heap(ctx, PX(-3), Y0, N - m);
            ctx.fillStyle = c('green');
            heap(ctx, PX(10), Y0, m);
            ctx.textAlign = 'center';
            ctx.font = '700 38px Inter, PingFang SC, sans-serif';
            ctx.lineWidth = 3;
            for (const [v, t, col] of [[-3, '−3', 'pink'], [0, '0', 'ink'], [10, '10', 'green']]) {
              ctx.strokeStyle = c('ink', 0.8);
              ctx.beginPath();
              ctx.moveTo(PX(v), Y0 + 11);
              ctx.lineTo(PX(v), Y0 + 24);
              ctx.stroke();
              if (Math.abs(FX() - v) < 0.75) continue;
              ctx.fillStyle = c(col);
              ctx.fillText(t, PX(v), Y0 + 60);
            }
            ctx.restore();
          });
          s.at(0.1).group(plank).show(0.4);
          s.at(1);
          off.to(4.9, 0.5);
          off.to(3.5 + 5 / 6, 0.6, { delay: 0.5 });
          s.at('mid').group(plank).pulse(0.1);
          off.to(5.4, 0.35, { delay: 1 });
          off.to(3.8, 0.35, { delay: 1.35 });
          off.to(3.5 + 5 / 6, 0.35, { delay: 1.7 });
          s.at('slide', -0.1);
          off.to(0, s.span('slide', 'bal') + 0.5, { ease: 'io' });
          s.at('bal', 0.8);
          const now = s.label(() => neg((Math.round(E() * 100) / 100 || 0).toFixed(2)), () => [PX(FX()), Y0 + 122], { size: 60, c: 'gold', weight: 700 });
          now.pop(0.4);
          s.at('e', 0.8);
          const f = s.tex('E(X)=\\pink{-3}\\times\\pink{\\tfrac56}+\\green{10}\\times\\green{\\tfrac16}=\\gold{-\\tfrac56}', [640, 130], { size: 66 });
          f.write(2.4);
          s.at('mean', 0.6);
          now.pulse(0.8, { by: 1.3 });
          f.pulse(0.8, { by: 1.08, delay: 1.2 });
          s.at('p', -0.1);
          f.hide(0.3);
          const g = s.tex(() => `E(X)=\\pink{-3}\\times\\pink{${(1 - p.v).toFixed(2)}}+\\green{10}\\times\\green{${p.v.toFixed(2)}}`, [640, 130], { size: 62 });
          g.show(0.4, { delay: 0.3 });
          s.at('p', 0.8);
          p.to(0.6, 2.6);
          s.at('fair', -0.8);
          p.to(3 / 13, 1.4);
          now.pulse(0.7, { by: 1.4, delay: 1.5 });
        },
        ask: { q: '中奖机会就是 6 分之 1，不改。要让这个游戏公平，奖金该是多少？', options: ['13 元', '15 元', '18 元'], answer: 1, why: '赢的那 1 份要抵住输的 5 份：5 乘 3，正好 15。写成式子，15 乘 6 分之 1，减去 3 乘 6 分之 5，等于 0。' },
      },
      {
        title: '沙子少了一截',
        say: '投篮命中率 0.6，投进就停，最多投 3 次。[one]投 1 次，0.6。[two]投 2 次，0.4 乘 0.6，0.24。[three]投 3 次，很多人接着写 0.4 乘 0.4 乘 0.6，[sum]可加起来只有 0.936，沙子少了一截！[why]第三次就算没进，也是投了 3 次。[fix]所以只看前两次没进，0.16，[ok]正好凑满 1。',
        draw(s) {
          const x0 = 140;
          const K = 1000;
          const Y = 475;
          const box = s.rect(x0, Y, K, 90, { c: 'ink', w: 4, glow: 0 });
          s.at(0.2).group(box).draw(0.8);
          s.label('0', [x0, Y + 120], { size: 34, c: 'dim' }).show(0.3);
          s.label('1', [x0 + K, Y + 120], { size: 34, c: 'dim' }).show(0.3);
          const three = s.num(0);
          const parts = [
            s.rect(x0, Y, 600, 90, { c: 'blue', w: 3, fill: 0.55, glow: 0 }),
            s.rect(x0 + 600, Y, 240, 90, { c: 'violet', w: 3, fill: 0.55, glow: 0 }),
            s.rect(x0 + 840, Y, () => Math.max(1, three.v * K), 90, { c: 'orange', w: 3, fill: 0.55, glow: 0 }),
          ];
          const row = (i, list, col) => {
            const y = 95 + i * 112;
            const t = s.label(`投 ${i + 1} 次`, [230, y], { size: 46, c: col, weight: 700 });
            const cs = list.map((ok, j) => s.card([420 + j * 150, y], ok ? '进' : '没进', { w: 130, h: 82, size: 44, c: ok ? 'green' : 'dim' }));
            return [t, cs];
          };
          const r1 = row(0, [1], 'blue');
          const r2 = row(1, [0, 1], 'violet');
          const r3 = row(2, [0, 0, 1], 'orange');
          const res = (i, str) => s.tex(str, [1042, 95 + i * 112], { size: 50 });
          s.at('one', -0.2);
          s.group(r1[0], r1[1]).pop(0.35, { gap: 0.2 });
          parts[0].show(0.5, { delay: 0.7 });
          res(0, '\\blue{0.6}').show(0.4, { delay: 0.8 });
          s.at('two', -0.2);
          s.group(r2[0], r2[1]).pop(0.35, { gap: 0.25 });
          parts[1].show(0.5, { delay: 1.4 });
          res(1, '0.4\\times0.6=\\violet{0.24}').show(0.4, { delay: 1.2 });
          s.at('three', -0.2);
          s.group(r3[0], r3[1]).pop(0.35, { gap: 0.25 });
          const bad = res(2, '0.4^2\\times0.6=\\orange{0.096}');
          bad.show(0.4, { delay: 2 });
          parts[2].show(0.3, { delay: 2.4 });
          three.to(0.096, 0.7, { delay: 2.4 });
          s.at('sum', 0.2);
          const hole = s.rect(x0 + 936, Y, 64, 90, { c: 'red', w: 5, fill: 0.15, dash: [12, 8] });
          hole.show(0.3).pulse(0.7, { by: 1.4, delay: 0.5 });
          hole.pulse(0.7, { by: 1.4, delay: 1.7 });
          const lack = s.label('少 0.064', [x0 + 910, Y - 38], { size: 40, c: 'red', weight: 700 });
          lack.pop(0.4, { delay: 1.2 });
          s.at('why', 0.4);
          const miss = s.card([720, 95 + 224], '没进', { w: 130, h: 82, size: 44, c: 'red' });
          r3[1][2].hide(0.25);
          miss.pop(0.4, { delay: 0.1 });
          miss.pulse(0.7, { by: 1.25, delay: 1.6 });
          s.at('fix', -0.1);
          bad.hide(0.25);
          miss.hide(0.3);
          s.card([720, 95 + 224], '都算', { w: 130, h: 82, size: 44, c: 'orange' }).pop(0.4, { delay: 0.2 });
          s.group(r3[1][0], r3[1][1]).pulse(0.6, { by: 1.2, gap: 0.2 });
          res(2, '0.4^2=\\orange{0.16}').write(0.8, { delay: 0.8 });
          s.at('ok', -0.3);
          s.group(hole, lack).hide(0.4);
          three.to(0.16, 0.7);
          box.color('green', 0.4, { delay: 0.8 });
          s.group(parts).pulse(0.5, { by: 1.12, gap: 0.2, delay: 0.8 });
        },
      },
      {
        title: '离得有多远',
        say: '再看两个摊子，平衡点都在 0。[a]一个，赢 3 元或输 3 元；[b]一个，赢 10 元或输 10 元，机会各半。[same]期望一样，心跳可不一样！[d]差在沙子离平衡点多远。[sq]把距离平方，再按概率加权，就是方差：[n1]一个是 9，[n2]一个是 100。[sd]再开方，叫标准差，3 和 10。',
        draw(s) {
          const U = 32;
          const O = 420;
          const rows = [[3, 215, 'blue'], [10, 510, 'orange']];
          const sway = s.num(0);
          const planks = rows.map(([d, y, col]) => s.custom((ctx, { c }) => {
            ctx.fillStyle = c('gold', 0.9);
            ctx.beginPath();
            ctx.moveTo(O, y + 6);
            ctx.lineTo(O - 26, y + 52);
            ctx.lineTo(O + 26, y + 52);
            ctx.fill();
            ctx.save();
            ctx.translate(O, y + 4);
            ctx.rotate(Math.sin(sway.v * PI * 2) * 0.02 * (d / 6));
            ctx.translate(-O, -y - 4);
            ctx.fillStyle = c('dim', 0.9);
            ctx.fillRect(O - 11.8 * U, y, 23.6 * U, 9);
            ctx.fillStyle = c(col);
            heap(ctx, O - d * U, y, 200, 6);
            heap(ctx, O + d * U, y, 200, 6);
            ctx.textAlign = 'center';
            ctx.font = '700 34px Inter, PingFang SC, sans-serif';
            ctx.fillStyle = c('ink');
            ctx.fillText(`−${d}`, O - d * U, y + 46);
            ctx.fillText(`+${d}`, O + d * U, y + 46);
            ctx.restore();
          }));
          s.at('a', -1.4).group(planks[0]).show(0.5);
          s.at(0.15);
          const zero = s.line([O, 60], [O, 600], { c: 'gold', w: 3, dash: [8, 10], glow: 0, o: 0.5 });
          zero.draw(1);
          planks[1].show(0.5, { delay: s.marks.b - 0.4 });
          s.at('a', 0.3);
          planks[0].pulse(0.7, { by: 1.05 });
          s.at('b', 0.4);
          planks[1].pulse(0.7, { by: 1.05 });
          s.at('same', 0.2);
          sway.to(2, 2.4, { ease: 'lin' });
          s.at('d', -0.1);
          const arms = rows.map(([d, y, col]) => [s.arrow([O, y - 100], [O + d * U, y - 100], { c: col, w: 5 }), s.arrow([O, y - 100], [O - d * U, y - 100], { c: col, w: 5 })]);
          s.group(arms[0]).draw(0.5);
          s.group(arms[1]).draw(0.8, { delay: 0.5 });
          const q = 17;
          const sqs = rows.map(([d, y, col]) => s.rect(925 - (d * q) / 2, y - d * q + (d > 5 ? 20 : -20), d * q, d * q, { c: col, w: 4, fill: 0.4, glow: 0 }));
          s.at('sq', 0.2);
          s.group(sqs).draw(0.8, { gap: 0.6 });
          s.at('sq', 2.2);
          const how = s.tex('D(X)=\\tfrac12\\cdot d^2+\\tfrac12\\cdot d^2', [1040, 70], { size: 42, c: 'dim' });
          how.write(0.9);
          s.at('n1', -0.1);
          const n1 = s.tex('D=\\blue{9}', [1130, 160], { size: 60 });
          n1.pop(0.4);
          s.at('n2', -0.1);
          const n2 = s.tex('D=\\orange{100}', [1138, 405], { size: 54 });
          n2.pop(0.4);
          s.at('sd', 0.8);
          s.tex('\\sigma=\\blue{3}', [1130, 235], { size: 60 }).write(0.6);
          s.tex('\\sigma=\\orange{10}', [1150, 485], { size: 60 }).write(0.6, { delay: 0.4 });
          s.group(arms).pulse(0.7, { by: 1.8, gap: 0.2, delay: 1 });
        },
      },
      {
        title: '玩 600 局',
        say: '回到摊子前。[run]八个人，每人玩 600 局。开头有赢有输，乱成一团。[down]越往后，全都顺着金线往下走：[slope]每局亏 6 分之 5，600 局大约亏 500。[res]摊主才不在乎哪一局，[fin]他早就算好了平衡点。',
        draw(s) {
          const x0 = 170;
          const Y0 = 130;
          const z = s.num(1);
          const PX = (n) => x0 + n * 1.5 * lerp(1, 7, z.v);
          const PY = (m) => Y0 + 90 * z.v - m * 0.55 * lerp(1, 5, z.v);
          const COL = ['blue', 'violet', 'pink', 'green', 'orange', 'lime', 'main', 'red'];
          const walks = range(8).map((i) => {
            const R = rnd(31 + i);
            let m = 0;
            const pts = [0];
            for (let n = 1; n <= 600; n++) {
              m += R() < 1 / 6 ? 10 : -3;
              pts.push(m);
            }
            return pts;
          });
          s.at(0.1);
          s.arrow(() => [x0, PY(0)], () => [1150, PY(0)], { c: 'dim', w: 3, glow: 0 }).draw(0.6);
          s.line([x0, 60], [x0, 590], { c: 'dim', w: 3, glow: 0 }).draw(0.6);
          s.label('0 元', () => [x0 - 65, PY(0)], { size: 32, c: 'dim' }).show(0.3);
          const tick = [[-250, '−250'], [-500, '−500'], [-750, '−750']].map(([m, t]) => s.label(t, () => [x0 - 65, PY(m)], { size: 32, c: 'dim' }));
          s.at('down', 1);
          s.group(tick).show(0.3, { gap: 0.08 });
          s.group([200, 400, 600].map((n) => s.label(`${n} 局`, () => [PX(n), Y0 - 32], { size: 32, c: 'dim' }))).show(0.3, { gap: 0.08 });
          const now = s.num(0);
          const lines = walks.map((w, i) => s.custom((ctx, { c }) => {
            const m = Math.floor(now.v);
            ctx.strokeStyle = c(COL[i], 0.85);
            ctx.lineWidth = 3;
            ctx.lineJoin = 'round';
            ctx.beginPath();
            for (let j = 0; j <= m; j++) j ? ctx.lineTo(PX(j), PY(w[j])) : ctx.moveTo(PX(0), PY(0));
            ctx.stroke();
            ctx.fillStyle = c(COL[i]);
            ctx.beginPath();
            ctx.arc(PX(m), PY(w[m]), 7, 0, 7);
            ctx.fill();
          }));
          s.at('run', 0.1).group(lines).show(0.2);
          now.to(80, s.marks.down - s.marks.run - 0.2, { ease: 'lin' });
          s.at('down');
          z.to(0, 1);
          now.to(600, s.span('down', 'res'), { ease: 'lin' });
          s.at('down', 1.2);
          const mean = s.line([x0, Y0], [x0 + 900, Y0 + 275], { c: 'gold', w: 8 });
          mean.draw(1.4);
          s.at('slope', 0.8);
          s.tex('600\\times\\left(-\\tfrac56\\right)=\\gold{-500}', [540, 470], { size: 60 }).write(1.2);
          s.at('res', 0.3);
          s.group(lines).dim(0.35, 0.5);
          mean.pulse(0.9, { by: 1.8 });
          s.at('fin', 0.2);
          mean.pulse(0.9, { by: 1.8 });
          s.tex('E(X)=x_1p_1+x_2p_2+\\cdots+x_np_n', [600, 575], { size: 50, c: 'gold' }).write(1);
        },
      },
    ],
  };
};
