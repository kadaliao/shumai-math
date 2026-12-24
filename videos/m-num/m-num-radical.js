// 二次根式
// 核心画面：面积 8 的正方形横竖各切一刀，成了四个面积 2 的，边长就是两段根号 2；根号 2 和根号 3 接起来比根号 5 长，折成直角才对得上
export default ({ PI, range, lerp }) => {
  const R2 = Math.SQRT2;
  const R3 = Math.sqrt(3);
  const R5 = Math.sqrt(5);

  return {
    scenes: [
      {
        title: '面积能加，边长呢',
        say: '三个正方形。[two]这个面积是 2，边长就是{$\\sqrt2$|根号 2}；[three]这个面积 3，边长{$\\sqrt3$|根号 3}；[five]这个面积 5，边长{$\\sqrt5$|根号 5}。[sum]面积 2 加 3，正好是 5。[q]那边长呢？{$\\sqrt2$|根号 2} 加{$\\sqrt3$|根号 3}，是不是也等于{$\\sqrt5$|根号 5}？',
        draw(s) {
          const u = 122;
          const Y = 420;
          const mk = (x, a, c) => {
            const w = Math.sqrt(a) * u;
            return {
              sq: s.rect(x, Y - w, w, w, { c, fill: 0.35, w: 3 }),
              n: s.label(String(a), [x + w / 2, Y - w / 2], { size: 84 }),
              side: s.line([x, Y], [x + w, Y], { c: 'ink', w: 11 }),
              l: s.tex(`\\sqrt${a}`, [x + w / 2, Y + 52], { size: 58, c }),
            };
          };
          const A = [mk(140, 2, 'blue'), mk(450, 3, 'green'), mk(830, 5, 'gold')];
          s.at(0);
          s.group(A.map((q) => q.sq)).show(0.5, { gap: 0.2 });
          ['two', 'three', 'five'].forEach((m, i) => {
            s.at(m, 0.1);
            A[i].n.pop(0.4);
            s.at(m, 1.2);
            A[i].side.draw(0.6);
            A[i].l.show(0.4, { delay: 0.3 });
          });
          s.at('sum');
          s.tex('+', [382, Y - 95], { size: 84 }).show();
          s.tex('=', [746, Y - 95], { size: 84 }).show(0.4, { delay: 0.6 });
          s.group(A.map((q) => q.n)).pulse(0.8, { by: 1.25, gap: 0.3 });
          s.at('q', 0.6);
          s.tex('\\blue{\\sqrt2}+\\green{\\sqrt3}=\\gold{\\sqrt5}\\ ?', [640, 570], { size: 76 }).show();
          s.group(A.map((q) => q.side)).pulse(0.8, { by: 1.6, gap: 0.3 });
        },
        ask: { q: '$\\sqrt2+\\sqrt3$ 和 $\\sqrt5$ 相比：', options: ['一样长', '$\\sqrt2+\\sqrt3$ 更长', '$\\sqrt5$ 更长'], answer: 1, why: '别猜，把三条边抽出来，摆在一起比一比。' },
      },
      {
        title: '折一下才对得上',
        say: '把边抽出来。[join]{$\\sqrt2$|根号 2} 和{$\\sqrt3$|根号 3} 首尾相接，大约 3.15；[five]{$\\sqrt5$|根号 5} 只有 2.24，[diff]短了一大截。[fold]从接头的地方慢慢折，折成直角时，[hyp]两头的距离才正好是{$\\sqrt5$|根号 5}。[tri]拐个弯，总比直着走要长。[rule]所以根号遇到加法，不能拆开。',
        draw(s) {
          const th = s.num(180, { min: 60, max: 180, step: 5, label: '夹角', fmt: (v) => `${Math.round(v)}°` });
          const u = 230;
          const A = [180, 370];
          const d = () => Math.sqrt(5 - 2 * R2 * R3 * Math.cos((th.v * PI) / 180));
          const C = () => [A[0] + d() * u, A[1]];
          const B = () => {
            const q = d();
            const x = (2 + q * q - 3) / (2 * q);
            return [A[0] + x * u, A[1] - Math.sqrt(Math.max(0, 2 - x * x)) * u];
          };
          const a = s.line(A, B, { c: 'blue', w: 16 });
          const c = s.line(B, C, { c: 'green', w: 16 });
          const joint = s.dot(B, { c: 'ink', r: 10 });
          const off = (P, Q, side) => () => {
            const [p, q] = [P(), Q()];
            const L = Math.hypot(q[0] - p[0], q[1] - p[1]);
            return [(p[0] + q[0]) / 2 + ((q[1] - p[1]) / L) * 48 * side, (p[1] + q[1]) / 2 - ((q[0] - p[0]) / L) * 48 * side];
          };
          const la = s.tex('\\sqrt2', off(() => A, B, 1), { size: 54, c: 'blue' });
          const lc = s.tex('\\sqrt3', off(B, C, 1), { size: 54, c: 'green' });
          s.at(0.1);
          a.draw(0.6);
          la.show();
          s.at('join', 0.2);
          c.draw(0.6);
          s.group(lc, joint).show();
          s.at('join', 2);
          const t1 = s.tex('\\blue{\\sqrt2}+\\green{\\sqrt3}\\approx3.15', [1035, 110], { size: 52 });
          t1.show();
          s.at('five', -0.1);
          const g = s.line([A[0], A[1] + 44], [A[0] + R5 * u, A[1] + 44], { c: 'gold', w: 16 });
          g.draw(0.6);
          s.tex('\\sqrt5', [A[0] + (R5 * u) / 2, A[1] + 96], { size: 54, c: 'gold' }).show();
          s.tex('\\gold{\\sqrt5}\\approx2.24', [1035, 195], { size: 52 }).show(0.4, { delay: 0.5 });
          s.at('diff');
          const more = s.line([A[0] + R5 * u + 10, A[1] + 44], [A[0] + (R2 + R3) * u, A[1] + 44], { c: 'red', w: 7, dash: true });
          more.draw(0.7);
          s.at('fold', -0.1);
          more.hide(0.3);
          const read = s.label(() => `夹角 ${Math.round(th.v)}°，相距 ${d().toFixed(2)}`, [870, 485], { size: 50, c: 'pink' });
          read.show();
          const right = s.path(() => {
            const b0 = B();
            const to = (P) => {
              const L = Math.hypot(P[0] - b0[0], P[1] - b0[1]);
              return [((P[0] - b0[0]) / L) * 34, ((P[1] - b0[1]) / L) * 34];
            };
            const p = to(A);
            const q = to(C());
            if (Math.abs(th.v - 90) > 1) return [b0, [b0[0] + 0.01, b0[1]]];
            return [[b0[0] + p[0], b0[1] + p[1]], [b0[0] + p[0] + q[0], b0[1] + p[1] + q[1]], [b0[0] + q[0], b0[1] + q[1]]];
          }, { c: 'pink', w: 5 });
          right.show();
          th.to(90, 2.8);
          s.at('hyp', 0.2);
          const v = [s.line(A, [A[0], A[1] + 44], { c: 'ink', w: 4, dash: true }), s.line(C, () => [C()[0], A[1] + 44], { c: 'ink', w: 4, dash: true })];
          s.group(v).draw(0.4);
          g.signal(1);
          read.pulse(0.9, { by: 1.15 });
          s.at('tri', 0.2);
          a.signal(0.8);
          c.signal(0.8, { delay: 0.7 });
          s.at('rule', 0.3);
          s.tex('\\sqrt{a}+\\sqrt{b}\\ne\\sqrt{a+b}', [640, 580], { size: 62, c: 'red' }).pop();
        },
      },
      {
        title: '横一刀，竖一刀',
        say: '那根号有什么用得上的规律？面积 8 的正方形，边长是{$\\sqrt8$|根号 8}。[cut]横一刀，竖一刀，[four]切成 4 个面积 2 的。[side]大边长，正好是两段{$\\sqrt2$|根号 2}，[eq]所以{$\\sqrt8$|根号 8} 就是 2 倍{$\\sqrt2$|根号 2}。[more]切成 3 乘 3，面积 18，边长就是 3 倍{$\\sqrt2$|根号 2}。[rule]根号里藏着 4、9、16 这样的平方数，都能搬出来。',
        draw(s) {
          const n = s.num(2, { min: 2, max: 6, step: 1, label: '每边几块', fmt: (v) => `${Math.round(v)}` });
          const N = () => Math.round(n.v);
          const O = [170, 470];
          const S = 370;
          const side = () => S * (0.82 + 0.18 * Math.min(1, (n.v - 2) / 2));
          const full = s.rect(O[0], () => O[1] - side(), side, side, { c: 'blue', fill: 0.4, w: 5 });
          const area = s.label('面积 8', [O[0] + (S * 0.82) / 2, O[1] - (S * 0.82) / 2], { size: 54 });
          s.at(1.2);
          full.pop(0.5);
          s.at(2.6);
          area.show();
          const top = s.brace(() => [O[0], O[1] - side()], () => [O[0] + side(), O[1] - side()], { side: 1, c: 'gold', label: () => `$\\sqrt{${2 * N() * N()}}$`, lab: { size: 52 } });
          s.at('cut', -1.6);
          top.draw(0.5);
          const cuts = s.custom((ctx, { c, p }) => {
            ctx.strokeStyle = c('ink', 0.95);
            ctx.lineWidth = 5;
            const w = side();
            for (let i = 1; i < N(); i += 1) {
              const t = (i * w) / N();
              const p1 = Math.min(1, p * 2);
              const p2 = Math.max(0, p * 2 - 1);
              ctx.beginPath();
              ctx.moveTo(O[0], O[1] - t);
              ctx.lineTo(O[0] + w * p1, O[1] - t);
              ctx.moveTo(O[0] + t, O[1] - w);
              ctx.lineTo(O[0] + t, O[1] - w + w * p2);
              ctx.stroke();
            }
          });
          s.at('cut', 0.1);
          area.hide(0.3);
          cuts.draw(1.4);
          const nums = s.custom((ctx, { c }) => {
            const w = side() / N();
            ctx.fillStyle = c('ink', 1);
            ctx.font = `${Math.round(Math.min(60, w * 0.5))}px KaTeX_Main, serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 0; i < N(); i += 1) for (let j = 0; j < N(); j += 1) ctx.fillText('2', O[0] + (i + 0.5) * w, O[1] - (j + 0.5) * w);
          });
          s.at('four', 0.4);
          nums.show();
          s.at('side', 0.2);
          const segs = s.custom((ctx, { c, p }) => {
            const w = side() / N();
            for (let i = 0; i < N(); i += 1) {
              ctx.strokeStyle = c(i % 2 ? 'green' : 'pink', 1);
              ctx.lineWidth = 12;
              ctx.beginPath();
              ctx.moveTo(O[0] + i * w + 3, O[1] + 16);
              ctx.lineTo(O[0] + i * w + 3 + (w - 6) * p, O[1] + 16);
              ctx.stroke();
            }
          });
          segs.draw(0.8);
          const seg = s.tex(() => `${N()}\\text{ 段 }\\sqrt2`, () => [O[0] + side() / 2, O[1] + 66], { size: 50, c: 'green' });
          seg.show(0.4, { delay: 0.5 });
          s.at('eq', -0.1);
          const f = s.tex(() => `\\sqrt{${2 * N() * N()}}=\\sqrt{\\pink{${N() * N()}}\\times2}=\\pink{${N()}}\\sqrt2`, [905, 250], { size: 58 });
          f.show();
          s.at('more');
          n.to(3, 0.8);
          s.at('rule', 0.4);
          n.to(4, 0.8);
          s.wait(1.5);
          n.to(2, 1);
          s.at('rule', 0.8);
          s.tex('\\sqrt{k^2\\cdot a}=k\\sqrt a\\quad(k>0)', [905, 400], { size: 56, c: 'gold' }).show();
        },
        ask: { q: '$\\sqrt8+\\sqrt2$ 等于几？', options: ['$\\sqrt{10}$', '$3\\sqrt2$', '不能合并'], answer: 1, why: '看着不一样，可 $\\sqrt8$ 切开来，就是两段 $\\sqrt2$。' },
      },
      {
        title: '数一数有几段',
        say: '{$\\sqrt8$|根号 8} 加{$\\sqrt2$|根号 2}：[r8]先切成两段{$\\sqrt2$|根号 2}，[r2]再接上一段，[eq]一共 3 段。[r18]{$\\sqrt8$|根号 8} 加{$\\sqrt{18}$|根号 18}，两段接三段，[five]5 倍{$\\sqrt2$|根号 2}。[no]可{$\\sqrt2$|根号 2} 和{$\\sqrt3$|根号 3}，一短一长，凑不成几段，只能原样留着。[like]先化到最简，再合并一样的。',
        draw(s) {
          const L = 126;
          const X = 120;
          const row = (y) => ({
            bar: (i, w, c) => s.rect(X + i * L, y, w * L, 60, { c, fill: 0.5, w: 4 }),
          });
          const lab = (t, a, b, y, c) => s.tex(t, [X + ((a + b) / 2) * L, y], { size: 48, c });
          const Y = [110, 280, 450];
          // 第一行
          const w8 = row(Y[0]).bar(0, 2, 'blue');
          const p8 = [row(Y[0]).bar(0, 1, 'blue'), row(Y[0]).bar(1, 1, 'blue')];
          const p2 = row(Y[0]).bar(2, 1, 'gold');
          s.at(0);
          w8.show(0.4);
          const l8 = lab('\\sqrt8', 0, 2, Y[0] - 40, 'blue');
          l8.show();
          const l2 = lab('\\sqrt2', 3, 4, Y[0] - 40, 'gold');
          p2.move([L, 0], 0.001);
          s.group(p2, l2).show(0.4, { delay: 1 });
          s.at('r8', 0.3);
          s.group(p8).show(0.3);
          w8.hide(0.3);
          s.group(p8).pulse(0.7, { by: 1.8, gap: 0.3, delay: 0.3 });
          s.at('r2', 0.1);
          p2.move([0, 0], 0.7);
          l2.move([-L, 0], 0.7);
          s.at('eq', -0.1);
          s.tex('\\sqrt8+\\sqrt2=3\\sqrt2', [1000, Y[0] + 30], { size: 56 }).show();
          // 第二行
          s.at('r18', 0.1);
          const a = range(2).map((i) => row(Y[1]).bar(i, 1, 'blue'));
          const b = range(3).map((i) => row(Y[1]).bar(2 + i, 1, 'pink'));
          s.group(a).show(0.3);
          lab('\\sqrt8', 0, 2, Y[1] - 40, 'blue').show();
          s.group(b).move([1.1 * L, 0], 0.001);
          const l18 = lab('\\sqrt{18}', 2, 5, Y[1] - 40, 'pink');
          l18.move([1.1 * L, 0], 0.001);
          s.at('r18', 1.2);
          s.group(b, l18).show(0.4);
          s.at('r18', 2.6);
          s.group(b, l18).move([0, 0], 0.7);
          s.at('five', -0.1);
          s.tex('\\sqrt8+\\sqrt{18}=5\\sqrt2', [1000, Y[1] + 30], { size: 56 }).show();
          // 第三行
          s.at('no', 0.1);
          row(Y[2]).bar(0, 1, 'blue').show();
          lab('\\sqrt2', 0, 1, Y[2] - 40, 'blue').show();
          row(Y[2]).bar(1, R3 / R2, 'green').show(0.4, { delay: 0.7 });
          lab('\\sqrt3', 1, 1 + R3 / R2, Y[2] - 40, 'green').show(0.4, { delay: 0.7 });
          s.at('no', 2.2);
          const tick = range(4).map((i) => s.line([X + i * L, Y[2] + 72], [X + i * L, Y[2] + 100], { c: 'dim', w: 5 }));
          s.group(tick).draw(0.4, { gap: 0.15 });
          s.at('no', 3.6);
          s.tex('\\sqrt2+\\sqrt3', [1000, Y[2] + 30], { size: 56 }).show();
          s.at('like', 0.2);
          s.label('最简以后，根号里一样，才能合并', [640, 600], { size: 44, c: 'gold' }).show();
        },
      },
      {
        title: '乘能拆，加不能拆',
        say: '加法不能拆，乘法倒可以。[rect]长方形长{$\\sqrt8$|根号 8}，宽{$\\sqrt2$|根号 2}，[cut]切一刀，是两个面积 2 的正方形，[area]面积 4。[mul]放进一个根号里算：2 乘 8 得 16，开方也是 4。[add]加法再试一次：[l]9 加 16 再开方，是 5；[r]各开各的，3 加 4 是 7。[rule]乘除能拆，加减不能。',
        draw(s) {
          const q = 150;
          const O = [150, 110];
          const R = s.rect(...O, 2 * q, q, { c: 'blue', fill: 0.4, w: 5 });
          s.at(0.3);
          R.pop(0.5);
          s.at('rect', 0.6);
          s.tex('\\sqrt8', [O[0] + q, O[1] - 38], { size: 52, c: 'blue' }).show();
          s.tex('\\sqrt2', [O[0] - 52, O[1] + q / 2], { size: 52, c: 'gold' }).show(0.4, { delay: 1.1 });
          s.at('cut', 0.1);
          s.line([O[0] + q, O[1] - 12], [O[0] + q, O[1] + q + 12], { c: 'ink', w: 6 }).draw(0.5);
          const n = [s.label('2', [O[0] + q / 2, O[1] + q / 2], { size: 64 }), s.label('2', [O[0] + 1.5 * q, O[1] + q / 2], { size: 64 })];
          s.group(n).pop(0.4, { gap: 0.3, delay: 0.8 });
          s.at('area', -0.1);
          s.tex('\\gold{\\sqrt2}\\times\\blue{\\sqrt8}=4', [860, 140], { size: 66 }).show();
          s.at('mul', 0.8);
          s.tex('\\sqrt{2\\times8}=\\sqrt{16}=4', [860, 240], { size: 66, c: 'green' }).write(1.6);
          s.at('add', 0.2);
          s.line([90, 315], [1190, 315], { c: 'faint', w: 3, dash: true }).draw(0.5);
          const cell = (i, y, c) => s.rect(150 + i * 62, y, 56, 56, { c, fill: 0.45, w: 3 });
          s.at('l', 0.1);
          s.tex('\\sqrt{9+16}=\\sqrt{25}=5', [925, 393], { size: 56 }).show();
          s.group(range(5).map((i) => cell(i, 365, 'gold'))).pop(0.35, { gap: 0.1, delay: 0.6 });
          s.at('r', 0.1);
          s.tex('\\sqrt9+\\sqrt{16}=3+4=7', [925, 498], { size: 56 }).show();
          s.group(range(7).map((i) => cell(i, 470, i < 3 ? 'blue' : 'pink'))).pop(0.35, { gap: 0.1, delay: 0.8 });
          s.at('rule', 0.1);
          s.tex('\\green{\\sqrt a\\cdot\\sqrt b=\\sqrt{ab}}\\qquad\\red{\\sqrt a+\\sqrt b\\ne\\sqrt{a+b}}', [640, 590], { size: 50 }).show();
        },
      },
      {
        title: '分母里的根号',
        say: '分母里有根号怎么办？[one]长方形面积是 1，长{$\\sqrt2$|根号 2}，[w]宽就是{$\\frac{1}{\\sqrt2}$|根号 2 分之 1}。[two]再叠一个，[sq]成了面积 2 的正方形，边长{$\\sqrt2$|根号 2}。[eq]原来，宽就是{$\\sqrt2$|根号 2} 的一半。[mul]写成算式，是上下同乘{$\\sqrt2$|根号 2}。[in]根号里面是面积，[out]根号本身是边长。[add]面积能直接相加，[no]边长可不行。',
        draw(s) {
          const S = 310;
          const O = [240, 80];
          const a = s.rect(O[0], O[1] + S / 2, S, S / 2, { c: 'blue', fill: 0.4, w: 5 });
          const b = s.rect(O[0], O[1], S, S / 2, { c: 'pink', fill: 0.4, w: 5 });
          s.at(0.2);
          const ask = s.tex('\\frac{1}{\\sqrt2}=\\ ?', [960, 170], { size: 84 });
          ask.show();
          s.at(1.3);
          a.pop(0.5);
          s.at('one', 0.5);
          s.label('面积 1', [O[0] + S / 2, O[1] + S * 0.75], { size: 48 }).show();
          s.tex('\\sqrt2', [O[0] + S / 2, O[1] + S + 44], { size: 54, c: 'gold' }).show(0.4, { delay: 1 });
          s.at('w', 0.1);
          s.brace([O[0], O[1] + S / 2], [O[0], O[1] + S], { side: -1, c: 'green' }).draw(0.5);
          const wl = s.tex('\\frac{1}{\\sqrt2}', [O[0] - 84, O[1] + S * 0.75], { size: 60, c: 'green' });
          wl.show();
          s.at('two', -0.3);
          b.move([0, -260], 0.001);
          b.show(0.3);
          b.move([0, 0], 0.9);
          s.label('面积 1', [O[0] + S / 2, O[1] + S / 4], { size: 48 }).show(0.4, { delay: 1 });
          s.at('sq', 0.4);
          s.brace([O[0] + S, O[1]], [O[0] + S, O[1] + S], { side: 1, c: 'gold' }).draw(0.6);
          s.tex('\\sqrt2', [O[0] + S + 76, O[1] + S / 2], { size: 58, c: 'gold' }).show(0.4, { delay: 0.4 });
          s.at('eq', 0.2);
          ask.hide(0.3);
          s.tex('\\green{\\frac{1}{\\sqrt2}}=\\frac{\\gold{\\sqrt2}}{2}', [960, 170], { size: 84 }).show();
          s.at('mul', 0.3);
          s.tex('\\frac{1\\times\\sqrt2}{\\sqrt2\\times\\sqrt2}=\\frac{\\sqrt2}{2}', [960, 330], { size: 70 }).write(1.5);
          s.at('in', 0.1);
          s.label('根号里面：**面积**', [360, 520], { size: 48, c: 'blue' }).show();
          s.at('out', 0.1);
          s.label('根号本身：**边长**', [900, 520], { size: 48, c: 'gold' }).show();
          s.at('add', 0.1);
          s.tex('2+3=5', [360, 595], { size: 56, c: 'blue' }).show();
          s.at('no', 0.1);
          s.tex('\\sqrt2+\\sqrt3\\ne\\sqrt5', [900, 595], { size: 56, c: 'gold' }).show();
        },
      },
    ],
  };
};
