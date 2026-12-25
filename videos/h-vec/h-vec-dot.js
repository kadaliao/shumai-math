// 向量的数量积
// 核心画面：光从正上方照下来，斜着的力在地面上投下影子；绳子越抬越高，影子越短，过了 90 度就翻到反面，数量积跟着变负
export default ({ PI, range }) => {
  const rad = (d) => (d * PI) / 180;
  const f1 = (v) => String(+v.toFixed(1)).replace('-', '−');
  /** 正好是一位小数就写等号，否则写约等号 */
  const eq1 = (v) => `${Math.abs(v - +v.toFixed(1)) < 1e-6 ? '=' : '\\approx '}${f1(v)}`;
  const FLOOR = 540;
  /** 地上的箱子：x 是箱子中心，th 是绳子抬起的角度 */
  const crate = (s, x, th) => {
    const at = () => [x.v + 66, FLOOR - 74];
    const end = () => [at()[0] + 210 * Math.cos(rad(th.v)), at()[1] - 210 * Math.sin(rad(th.v))];
    return {
      at,
      floor: s.line([40, FLOOR], [1240, FLOOR], { c: 'dim', w: 6 }),
      box: s.icon('📦', () => [x.v, FLOOR - 76], { size: 150 }),
      pull: s.arrow(at, end, { c: 'gold', w: 9 }),
      hand: s.icon('✊', () => [at()[0] + 252 * Math.cos(rad(th.v)), at()[1] - 252 * Math.sin(rad(th.v))], { size: 66 }),
    };
  };
  /** 从 O 出发、贴着横轴的影子：正的绿，负的红 */
  const shadow = (g, len, y = 0, w = 16) => [
    g.line([0, y], () => [Math.max(0, len()), y], { c: 'green', w, glow: 0.6 }),
    g.line([0, y], () => [Math.min(0, len()), y], { c: 'red', w, glow: 0.6 }),
  ];

  return {
    scenes: [
      {
        title: '绳子越抬越高',
        say: '用绳子拉箱子，力气一直一样大。[low]绳子贴着地面，箱子跑得飞快；[mid]绳子抬高一些，它就慢下来了。[q]要是绳子笔直朝上，力气一点没少，箱子还会往前走吗？',
        draw(s) {
          const x = s.num(270);
          const th = s.num(6);
          const k = crate(s, x, th);
          s.at(0).cam(640, 395, 1.25, 0.01);
          s.at(0.1).group(k.floor).draw(0.5);
          k.box.pop(0.5);
          s.at(0.7);
          k.pull.draw(0.6);
          k.hand.show(0.3, { delay: 0.4 });
          k.pull.pulse(0.7, { by: 1.6, delay: 1.2 });
          s.at('low');
          x.to(640, 1.9, { ease: 'in' });
          s.at('mid');
          th.to(58, 0.8);
          x.to(800, 2.4, { ease: 'lin', delay: 0.7 });
          s.at('q');
          th.to(90, 1.2);
          const go = s.arrow([890, 430], [1050, 430], { c: 'dim', w: 7, dash: true });
          go.draw(0.7, { delay: 1.4 });
          s.label('?', [1105, 430], { size: 96, c: 'pink', weight: 700 }).pop(0.5, { delay: 2 });
          k.pull.pulse(0.9, { by: 1.7, delay: 2.8 });
        },
        ask: { q: '绳子笔直朝上拉，还拉不离地，箱子会怎样？', options: ['照样往前走，力气又没变小', '慢慢往前挪', '一点也不往前'], answer: 2, why: '力气是没少，可是没有一点用在“往前”上。到底有多少用在往前，下面用影子来量。' },
      },
      {
        title: '影子才算数',
        say: '把力画成一支箭，长度是 4。[sun]让光从正上方照下来，它在地面上投下一道影子。[shadow]真正往前使的劲，就是这道影子。[up]绳子抬高，影子变短；[ninety]到了 90 度，影子没了；[over]再往后倒，影子跑到另一边，就算负的。[cos]影子有多长？箭长乘上夹角的余弦。',
        draw(s) {
          const th = s.num(35, { min: 0, max: 180, step: 1, label: '夹角 $\\theta$', fmt: (v) => `${Math.round(v)}°` });
          const g = s.plane({ x: [-4.7, 4.7], y: [-1, 4.6], box: [20, 20, 850, 600], axes: false });
          const O = [0, 0];
          const len = () => (Math.abs(th.v - 90) < 0.3 ? 0 : 4 * Math.cos(rad(th.v)));
          const tip = () => [4 * Math.cos(rad(th.v)), 4 * Math.sin(rad(th.v))];
          const foot = () => [tip()[0], 0];
          s.at(0.1);
          g.line([-4.6, 0], [4.6, 0], { c: 'dim', w: 5 }).draw(0.5);
          const b = g.arrow(O, tip, { c: 'gold', w: 9 });
          b.draw(0.8, { delay: 0.3 });
          g.label('4', () => [tip()[0] * 1.09, tip()[1] * 1.09 + 0.32 * (1 - Math.sin(rad(th.v)))], { size: 46, c: 'gold' }).show(0.4, { delay: 0.8 });
          g.angle([1, 0], O, tip, { r: 60, c: 'ink', label: () => (th.v < 12 ? '' : `$${Math.round(th.v)}^\\circ$`), lgap: 40, lab: { size: 32 } }).show(0.4, { delay: 1 });
          s.at('sun');
          const rays = s.custom((ctx, { t, p, c }) => {
            ctx.lineWidth = 2.5;
            for (let i = 0; i < 24; i++) {
              const X = 40 + i * 35;
              const low = g.P(O)[1] - 8;
              ctx.strokeStyle = c('ink', 0.13);
              ctx.beginPath();
              ctx.moveTo(X, 20);
              ctx.lineTo(X, 20 + (low - 20) * p);
              ctx.stroke();
              const y = 20 + ((t * 150 + i * 97) % (low - 60));
              if (y > 20 + (low - 60) * p) continue;
              ctx.strokeStyle = c('ink', 0.4);
              ctx.beginPath();
              ctx.moveTo(X, y);
              ctx.lineTo(X, y + 26);
              ctx.stroke();
            }
          });
          rays.draw(1.2, { ease: 'lin' });
          const drop = g.line(tip, foot, { c: 'dim', w: 3.5, dash: true });
          drop.draw(0.8, { delay: 0.8 });
          const sh = shadow(g, len);
          s.group(sh).draw(0.8, { delay: 1.4 });
          s.at('shadow');
          s.group(sh).pulse(0.9, { by: 1.5 });
          g.label(() => (Math.abs(len()) < 0.35 ? '' : '影子'), () => [len() / 2, -0.12], { dir: 'down', size: 42, gap: 12 }).show();
          s.at('up', -0.2);
          th.to(65, 1.4);
          s.at('ninety', -0.3);
          th.to(90, 0.9);
          s.at('over', 0.2);
          th.to(130, 1.8);
          s.at('cos');
          s.label('影子（带正负）', [1065, 170], { size: 42 }).show();
          s.tex('\\gold{4}\\times\\cos\\theta', [1065, 260], { size: 74 }).write(0.9, { delay: 0.6 });
          const v = s.tex(() => `\\${len() < 0 ? 'red' : 'green'}{${eq1(len())}}`, [1065, 370], { size: 74 });
          v.show(0.4, { delay: 1.4 });
          th.to(60, 1.8, { delay: 1.4 });
        },
      },
      {
        title: '乘出来一个数',
        say: '箱子往前走了 3，[mul]有效的劲乘上走的路，就是做的功。[f]两个向量这样一乘，两个长度，再乘夹角的余弦，叫做数量积。[num]注意，它是一个数，不是箭。[area]把它画成长方形：一边是路，一边是影子。[turn]夹角张大，长方形变矮；[neg]过了直角，它翻到下面去，数量积就是负的。',
        draw(s) {
          const th = s.num(60, { min: 0, max: 180, step: 1, label: '夹角 $\\theta$', fmt: (v) => `${Math.round(v)}°` });
          const g = s.plane({ x: [-4.35, 4.35], y: [-0.9, 4.6], box: [32, 50, 672, 440], axes: false });
          const O = [0, 0];
          const len = () => (Math.abs(th.v - 90) < 0.3 ? 0 : 4 * Math.cos(rad(th.v)));
          const tip = () => [4 * Math.cos(rad(th.v)), 4 * Math.sin(rad(th.v))];
          s.at(0.1);
          g.line([-4, 0], [4, 0], { c: 'faint', w: 4 }).draw(0.4);
          const a = g.arrow(O, [3, 0], { c: 'blue', w: 9 });
          const b = g.arrow(O, tip, { c: 'gold', w: 9 });
          const walk = s.num(0);
          const cart = s.icon('📦', () => [g.P([walk.v, 0])[0], g.P([0, 0])[1] - 34], { size: 66 });
          cart.show(0.2);
          walk.to(3, 1.4, { delay: 0.4 });
          a.draw(1.4, { delay: 0.4 });
          g.label('$\\vec a$', [3.1, 0], { dir: 'ur', size: 46, c: 'blue', gap: 2 }).show(0.4, { delay: 2.2 });
          cart.hide(0.4, { delay: 1.9 });
          b.draw(0.8, { delay: 0.9 });
          g.label('$\\vec b$', () => [tip()[0] * 1.08, tip()[1] * 1.08 + 0.12], { size: 46, c: 'gold' }).show(0.4, { delay: 1.4 });
          g.angle([1, 0], O, tip, { r: 46, c: 'ink' }).show(0.4, { delay: 1.2 });
          s.at('mul');
          const drop = g.line(tip, () => [tip()[0], 0], { c: 'dim', w: 3.5, dash: true });
          drop.draw(0.6);
          const sh = shadow(g, len, -0.28, 13);
          s.group(sh).draw(0.6, { delay: 0.5 });
          a.pulse(0.8, { by: 1.6, delay: 1.2 });
          s.at('f');
          const def = s.tex('\\pink{\\vec a\\cdot\\vec b}=|\\blue{\\vec a}||\\gold{\\vec b}|\\cos\\theta', [1010, 90], { size: 56 });
          def.write(1.6);
          s.tex(() => `=\\blue{3}\\times\\gold{4}\\times\\cos${Math.round(th.v)}^\\circ`, [1010, 185], { size: 50 }).show(0.4, { delay: 2.2 });
          s.at('num');
          const val = s.tex(() => eq1(3 * len()), [1112, g.P(O)[1]], { size: 80, c: 'pink' });
          val.pop();
          val.pulse(0.8, { by: 1.2, delay: 0.8 });
          s.at('area');
          const X = 795;
          const Y = g.P(O)[1]; // 长方形和箭站在同一条地平线上
          const U = 44;
          const base = s.line([X - 24, Y], [X + 3 * U + 14, Y], { c: 'dim', w: 4 });
          base.draw(0.4);
          const up = s.rect(X, () => Y - Math.max(0, len()) * U, 3 * U, () => Math.max(0, len()) * U, { c: 'green', fill: 0.4 });
          const dn = s.rect(X, Y, 3 * U, () => Math.max(0, -len()) * U, { c: 'red', fill: 0.4 });
          s.group(up, dn).show(0.5, { delay: 0.3 });
          s.line([X, Y], [X + 3 * U, Y], { c: 'blue', w: 9 }).draw(0.6, { delay: 0.6 });
          s.label('路 3', () => [X + 1.5 * U, len() < 0 ? Y - 32 : Y + 34], { size: 36, c: 'blue' }).show(0.4, { delay: 0.8 });
          s.label(() => (Math.abs(len()) < 0.6 ? '' : '影子'), () => [X - 12, Y - (len() * U) / 2], { size: 36, dir: 'left', gap: 0 }).show(0.4, { delay: 1.1 });
          s.at('turn');
          th.to(80, 1.4);
          s.at('neg');
          th.to(90, 0.5);
          th.to(130, 1.6, { delay: 0.7 });
          val.pulse(0.8, { by: 1.2, delay: 2.4 });
        },
      },
      {
        title: '影子一样的箭',
        say: '数的乘法能约分，这里可不行。[c]另找一支箭 c，头落在同一条竖线上，[same]它的影子和 b 一模一样，跟 a 的数量积也就一样。[slide]让箭头沿着竖线上下滑，[num]长短在变，夹角在变，数量积一动不动。[so]所以，数量积相等，推不出两支箭相等。',
        draw(s) {
          const y = s.num(3.2, { min: -2.6, max: 3.6, step: 0.1, label: '箭头的高低' });
          const g = s.plane({ x: [-0.9, 5.4], y: [-2.9, 3.9], box: [40, 20, 640, 610], axes: false });
          const O = [0, 0];
          s.at(0.1);
          g.line([-0.8, 0], [5, 0], { c: 'faint', w: 4 }).draw(0.4);
          g.arrow(O, [4, 0], { c: 'blue', w: 9 }).draw(0.7, { delay: 0.2 });
          g.label('$\\vec a$', [4, 0], { dir: 'ur', size: 48, c: 'blue', gap: 4 }).show(0.4, { delay: 0.6 });
          const b = g.arrow(O, [2, 3.2], { c: 'gold', w: 9 });
          b.draw(0.7, { delay: 0.8 });
          g.label('$\\vec b$', [2, 3.2], { dir: 'left', size: 48, c: 'gold', gap: 24 }).show(0.4, { delay: 1.2 });
          g.line(O, [2, 0], { c: 'green', w: 15, glow: 0.6 }).draw(0.6, { delay: 1.8 });
          s.at('c');
          g.line([2, -2.8], [2, 3.8], { c: 'dim', w: 3.5, dash: true }).draw(0.8);
          y.to(1.2, 0);
          const tip = () => [2, y.v];
          const c = g.arrow(O, tip, { c: 'violet', w: 9 });
          c.draw(0.8, { delay: 0.8 });
          g.dot(tip, { c: 'violet', r: 12 }).pop(0.4, { delay: 1.4 });
          g.label('$\\vec c$', tip, { dir: 'right', size: 48, c: 'violet', gap: 18 }).show(0.4, { delay: 1.4 });
          s.at('same');
          s.tex('\\blue{\\vec a}\\cdot\\gold{\\vec b}=4\\times\\green{2}=\\pink{8}', [980, 130], { size: 62 }).show();
          const e = s.tex('\\blue{\\vec a}\\cdot\\violet{\\vec c}=4\\times\\green{2}=\\pink{8}', [980, 230], { size: 62 });
          e.show(0.4, { delay: 1.2 });
          s.at('slide');
          y.to(-2.5, 1.8);
          y.to(2.4, 2.2, { delay: 2 });
          y.to(-1.4, 1.8, { delay: 4.4 });
          s.at('num');
          s.tex(() => `|\\violet{\\vec c}|\\approx${f1(Math.hypot(2, y.v))}`, [860, 350], { size: 50 }).show();
          s.label(() => `夹角约 $${Math.round((Math.atan2(Math.abs(y.v), 2) * 180) / PI)}^\\circ$`, [1120, 350], { size: 44 }).show(0.4, { delay: 0.6 });
          e.pulse(0.9, { by: 1.15, delay: 1.6 });
          s.at('so', 0.4);
          s.tex(() => `\\gold{\\vec b}${Math.abs(y.v - 3.2) < 0.05 ? '=' : '\\neq'}\\violet{\\vec c}`, [980, 480], { size: 88 }).pop();
        },
      },
      {
        title: '夹角要对齐起点',
        say: '夹角也有坑。边长是 2 的等边三角形，[ab]从 A 到 B，[bc]再从 B 到 C，[q]这两支箭的夹角，是 60 度吗？[mv]把第二支搬过来，让两个起点对齐，[ang]看，是 120 度。[res]所以数量积是负 2，不是 2。',
        draw(s) {
          const g = s.plane({ x: [-1.5, 2.7], y: [-0.55, 2.35], box: [30, 30, 760, 580], axes: false });
          const A = [0, 0];
          const B = [2, 0];
          const C = [1, Math.sqrt(3)];
          const k = s.num(0);
          s.at(0.1);
          g.poly([A, B, C], { c: 'faint', w: 4, fill: 0.08 }).draw(0.8);
          s.group(g.label('$A$', A, { dir: 'dl', size: 44, gap: 8 }), g.label('$B$', B, { dir: 'dr', size: 44, gap: 8 }), g.label('$C$', C, { dir: 'up', size: 44 })).show(0.4, { gap: 0.15, delay: 0.5 });
          s.at('ab');
          const ab = g.arrow(A, B, { c: 'blue', w: 10 });
          ab.draw(0.8);
          const from = () => [B[0] - 2 * k.v, 0];
          const to = () => [C[0] - 2 * k.v, C[1]];
          const ghost = g.line(B, C, { c: 'gold', w: 4, dash: true, a: 0.6 });
          const bc = g.arrow(from, to, { c: 'gold', w: 10 });
          s.at('bc');
          bc.draw(0.8);
          s.at('q');
          const w = g.angle(A, B, C, { r: 70, c: 'red', label: '$60^\\circ$ ?', lgap: 52, lab: { size: 40 } });
          w.draw(0.6);
          const e = s.tex('\\blue{\\overrightarrow{AB}}\\cdot\\gold{\\overrightarrow{BC}}', [1020, 160], { size: 66 });
          e.show(0.4, { delay: 0.5 });
          s.at('mv');
          ghost.show(0.2);
          w.dim(0.25);
          k.to(1, 1.5);
          s.at('ang');
          g.angle(B, A, () => to(), { r: 80, c: 'green', w: 5, label: '$120^\\circ$', lgap: 48, lab: { size: 44 } }).draw(0.9);
          s.at('res', -0.4);
          s.tex('=2\\times2\\times\\cos120^\\circ', [1020, 290], { size: 48 }).write(1);
          s.tex('=-2', [1020, 410], { size: 90, c: 'pink' }).pop(0.5, { delay: 1 });
        },
      },
      {
        title: '不用量角',
        say: ['最妙的是，有了坐标，角都不用量。[ex]{$(3,1)$|3，1}和{$(1,2)$|1，2}，[mix]横和竖互相垂直，混着乘都是 0，[m]只剩横乘横、竖乘竖，3 加 2，等于 5。[cos]再除以两个长度，余弦就是{$\\frac{\\sqrt2}{2}$|二分之根号 2}，[ang]夹角 45 度。[zero]要是算出 0，那就是垂直。', '[fin]就像绳子笔直朝上，影子是 0，再大的力气也是白费；[down]把绳子放低，影子长了，箱子才跑得起来。'],
        draw(s) {
          const g = s.plane({ x: [-0.7, 3.7], y: [-0.7, 2.7], box: [20, 40, 640, 560], equal: true, xstep: 1, ystep: 1, ticks: false });
          const O = [0, 0];
          const all = [];
          const keep = (...x) => (all.push(...x), x[0]);
          s.at(0.1);
          keep(g.axes);
          g.show(0.5);
          const a = keep(g.arrow(O, [3, 1], { c: 'blue', w: 9 }));
          const b = keep(g.arrow(O, [1, 2], { c: 'gold', w: 9 }));
          s.group(a, b).draw(0.8, { gap: 0.5, delay: 0.3 });
          s.at('ex');
          const la = keep(g.label('$(3,1)$', [3, 1], { dir: 'up', size: 44, c: 'blue' }));
          const lb = keep(g.label('$(1,2)$', [1, 2], { dir: 'up', size: 44, c: 'gold' }));
          s.group(la, lb).show(0.4, { gap: 0.7 });
          s.at('mix', -0.6);
          const tb = keep(s.table([['', '$\\gold{1}$ 横', '$\\gold{2}$ 竖'], ['$\\blue{3}$ 横', '$3$', '$0$'], ['$\\blue{1}$ 竖', '$0$', '$2$']], { at: [980, 170], cell: [150, 78], lab: { size: 42 } }));
          tb.frame(0.4);
          s.group(tb.cell(0, 1), tb.cell(0, 2), tb.cell(1, 0), tb.cell(2, 0)).show(0.4, { gap: 0.12 });
          s.at('mix', 0.9);
          s.group(tb.cell(1, 2), tb.cell(2, 1)).show(0.4, { gap: 0.4 });
          tb.cell(1, 2).color('faint');
          tb.cell(2, 1).color('faint', 0.4, { delay: 0.4 });
          s.at('m');
          tb.cell(1, 1).show(0.4);
          tb.cell(1, 1).fill('pink');
          tb.cell(2, 2).show(0.4, { delay: 0.7 });
          tb.cell(2, 2).fill('pink', 0.35, { delay: 0.7 });
          const e = keep(s.tex('\\blue{\\vec a}\\cdot\\gold{\\vec b}=3+2=\\pink{5}', [980, 360], { size: 62 }));
          e.write(1, { delay: 1.3 });
          s.at('cos');
          const co = keep(s.tex('\\cos\\theta=\\dfrac{\\pink{5}}{\\blue{\\sqrt{10}}\\times\\gold{\\sqrt5}}=\\dfrac{\\sqrt2}{2}', [980, 510], { size: 46 }));
          co.write(1.5);
          s.at('ang');
          const an = keep(g.angle([3, 1], O, [1, 2], { r: 90, c: 'green', w: 5, label: '$45^\\circ$', lgap: 46, lab: { size: 44 } }));
          an.draw(0.7);
          s.at('zero', 0.2);
          e.pulse(0.8, { by: 1.12 });
          an.pulse(0.8, { by: 1.5, delay: 0.6 });
          s.at('fin', -0.4);
          s.group(all).hide(0.4);
          tb.cell(1, 1).unfill();
          tb.cell(2, 2).unfill();
          s.cam(640, 395, 1.15, 0.6);
          const x = s.num(330);
          const th = s.num(90);
          const k = crate(s, x, th);
          s.at('fin');
          s.group(k.floor, k.box, k.pull, k.hand).show(0.5);
          const len = () => 210 * Math.cos(rad(th.v));
          const sh = s.line(() => [k.at()[0], FLOOR + 14], () => [k.at()[0] + Math.max(0, len()), FLOOR + 14], { c: 'green', w: 14, glow: 0.6 });
          sh.show(0.3);
          k.pull.pulse(0.9, { by: 1.7, delay: 1.2 });
          s.label(() => (th.v > 89.7 ? '影子 0' : ''), [500, 600], { size: 42, c: 'green' }).show(0.4, { delay: 0.8 });
          s.at('down');
          th.to(14, 1.3);
          x.to(800, 2.6, { ease: 'in', delay: 0.7 });
          s.label(() => (th.v < 60 ? '影子' : ''), () => [k.at()[0] + len() / 2, 590], { size: 42, c: 'green' }).show(0.4, { delay: 0.5 });
        },
      },
    ],
  };
};
