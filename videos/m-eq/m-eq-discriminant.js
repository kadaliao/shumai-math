// 判别式与韦达定理
// 核心画面：两个根是钉在中点两边的一对手臂，臂长的平方是一块正方形的面积；面积变小，两根靠拢，面积没了就重合，要负的就没有根
export default () => {
  const n = (v, k = 1) => String(+v.toFixed(k));
  /** 中点和两条手臂：m 中点，d 臂长（单位都是像素） */
  const arms = (s, m, y, d, o = {}) => {
    const { w = 9, r = 15 } = o;
    const L = s.line(() => [m, y], () => [m - d(), y], { c: 'gold', w });
    const R = s.line(() => [m, y], () => [m + d(), y], { c: 'gold', w });
    const a = s.dot(() => [m - d(), y], { c: 'green', r });
    const b = s.dot(() => [m + d(), y], { c: 'pink', r });
    const pin = s.line([m, y - 26], [m, y + 26], { c: 'blue', w: 7 });
    return { L, R, a, b, pin };
  };

  return {
    scenes: [
      {
        title: '两个数',
        say: '想两个数，[sum]加起来是 10，[p21]乘起来是 21。是谁？[a37]3 和 7。[p25]加起来还是 10，乘起来要 25 呢？[a55]5 和 5。[p30]那么，加起来是 10，乘起来要 30，有没有这样的两个数？小数也行。',
        draw(s) {
          const u = 96;
          const [X, Y] = [160, 200];
          const cut = s.num(3);
          const A = s.rect(X, Y, () => cut.v * u, 96, { c: 'green', fill: 0.45, w: 4 });
          const B = s.rect(() => X + cut.v * u, Y, () => (10 - cut.v) * u, 96, { c: 'pink', fill: 0.45, w: 4 });
          s.at(0);
          const whole = s.rect(X, Y, 10 * u, 96, { c: 'dim', w: 4, fill: 0.1 });
          whole.draw(0.8);
          s.at('sum');
          s.brace([X, Y], [X + 10 * u, Y], { c: 'ink', side: 1, off: 8, label: '10', lab: { size: 56 } }).draw(0.6);
          const la = s.label('?', () => [X + (cut.v * u) / 2, Y + 48], { size: 60, weight: 700 });
          const lb = s.label('?', () => [X + ((cut.v + 10) * u) / 2, Y + 48], { size: 60, weight: 700 });
          s.at('sum', 0.8);
          whole.hide(0.4);
          s.group(A, B, la, lb).show(0.4);
          const goal = (name, t) => {
            s.at(name);
            const e = s.tex(t, [640, 440], { size: 92 });
            e.pop();
            return e;
          };
          const g1 = goal('p21', '\\green{?}\\times\\pink{?}=\\gold{21}');
          cut.to(6, 0.8);
          s.wait(0.9);
          cut.to(3, 0.8);
          s.at('a37');
          g1.hide(0.2);
          const e1 = s.tex('\\green{3}\\times\\pink{7}=\\gold{21}', [640, 440], { size: 92 });
          e1.pop(0.4, { delay: 0.15 });
          const [a3, b7] = [la.set('3'), lb.set('7')];
          s.at('p25', -0.2);
          e1.hide(0.2);
          const [q1, q2] = [a3.set('?'), b7.set('?')];
          const g2 = goal('p25', '\\green{?}\\times\\pink{?}=\\gold{25}');
          s.at('a55', -0.3);
          cut.to(5, 0.6);
          s.at('a55');
          g2.hide(0.2);
          const e2 = s.tex('\\green{5}\\times\\pink{5}=\\gold{25}', [640, 440], { size: 92 });
          e2.pop(0.4, { delay: 0.15 });
          const [a5, b5] = [q1.set('5'), q2.set('5')];
          s.at('p30', -0.2);
          e2.hide(0.2);
          a5.set('?');
          b5.set('?');
          const g3 = goal('p30', '\\green{?}\\times\\pink{?}=\\gold{30}');
          for (const v of [2.4, 6.8, 4.2, 5.7, 3.3]) {
            cut.to(v, 0.8);
            s.wait(1.15);
          }
          s.at('p30', 5);
          g3.pulse(0.8, { by: 1.15 });
        },
        ask: { q: '加起来是 10，乘起来是 30，有这样的两个数吗？', options: ['有，5 和 6', '有，得用小数', '没有'], answer: 2, why: '和定死是 10，两个数一样大时，乘积最大，也只有 25。' },
      },
      {
        title: '中点钉死',
        say: '把两个数放到数轴上。[mid]和是 10，中点就永远钉在 5。[arm]一个往左走 d，另一个就得往右走 d，离 5 一样远。[prod]乘起来，是 25 减 d 的平方。[far]走得越远，积越小；[near]靠到一起，积最大，也才 25。[no]30，怎么也够不着。',
        draw(s) {
          const d = s.num(2, { min: 0, max: 5, step: 0.1, label: '离中点多远 $d$', fmt: (v) => n(+v) });
          const g = s.numline({ x: [0, 10], at: [130, 190, 1020], step: 1, size: 32 });
          const u = 102;
          s.at(0);
          g.draw(0.7);
          const A = arms(s, 130 + 5 * u, 190, () => d.v * u);
          const D = () => Math.round(d.v * 10) / 10;
          const la = s.label(() => n(5 - D()), () => [130 + (5 - d.v) * u - 6, 135], { size: 48, c: 'green', dir: 'left', gap: 0 });
          const lb = s.label(() => n(5 + D()), () => [130 + (5 + d.v) * u + 6, 135], { size: 48, c: 'pink', dir: 'right', gap: 0 });
          s.group(A.a, A.b, la, lb).show(0.4, { delay: 0.4 });
          s.at('mid');
          A.pin.show(0.3);
          A.pin.pulse(0.8, { by: 1.7 });
          s.label('中点 5', [640, 72], { size: 42, c: 'blue' }).show();
          s.at('arm');
          s.group(A.L, A.R).draw(0.7, { gap: 0.5 });
          s.at('arm', 1.6);
          d.to(3.4, 0.8);
          s.wait(1);
          d.to(2, 0.8);
          s.at('prod');
          s.tex('(5-\\gold{d})(5+\\gold{d})=25-\\gold{d}^2', [640, 340], { size: 66 }).show();
          const k = 30;
          const [X, Y] = [130, 440];
          const P = () => 25 - D() * D();
          const base = s.line([X, Y + 62], [X + 31 * k, Y + 62], { c: 'dim', w: 4 });
          const bar = s.rect(X, Y, () => (25 - d.v * d.v) * k, 60, { c: 'green', fill: 0.5, w: 4, glow: 0 });
          const bl = s.label(() => `积 ${n(P(), 2)}`, [X + 24, Y + 31], { size: 46, dir: 'right', gap: 0, bg: true });
          s.at('prod', 0.8);
          s.group(base, bar, bl).show(0.4);
          s.at('far', -0.1);
          d.to(4.4, 1.2);
          s.at('near', -0.1);
          d.to(0, 1.3);
          const m25 = s.line([X + 25 * k, Y - 18], [X + 25 * k, Y + 74], { c: 'gold', w: 5 });
          s.at('near', 1.3);
          m25.draw(0.4);
          s.label('最大 25', [X + 25 * k, Y + 102], { size: 40, c: 'gold' }).show();
          s.at('no');
          s.line([X + 30 * k, Y - 18], [X + 30 * k, Y + 74], { c: 'red', w: 5, dash: true }).draw(0.4);
          const l30 = s.label('30', [X + 30 * k, Y + 102], { size: 44, c: 'red' });
          l30.pop();
          s.at('no', 0.9);
          d.to(1.6, 0.6);
          s.wait(0.8);
          d.to(0, 0.7);
          l30.pulse(0.7, { by: 1.3, delay: 0.8 });
        },
      },
      {
        title: '正方形没了',
        say: '这其实就是在解方程。[eq]{$x^2-10x+c=0$|x 方减 10x 加 c 等于 0}，[sq]配方，{$(x-5)^2=25-c$|x 减 5 的平方，等于 25 减 c}。[pic]画一块正方形，面积是 25 减 c，边长就是根离 5 的距离。[c21]c 是 21，面积 4，两个根分开；[c25]c 是 25，正方形没了，两个根并成一个；[c30]c 是 30，面积得是负 5？没有这种正方形，也就没有实数根。',
        draw(s) {
          const c = s.num(16, { min: 9, max: 35, step: 1, label: '$c$', fmt: (v) => String(Math.round(v)) });
          const u = 76;
          const [X, Y] = [70, 470];
          const g = s.numline({ x: [0, 10], at: [X, Y, 10 * u], step: 1, size: 30 });
          const M = X + 5 * u;
          const d = () => Math.sqrt(Math.max(0, 25 - c.v)) * u;
          const C = () => Math.round(c.v);
          const real = () => c.v < 25.02;
          s.at(0);
          g.draw(0.6);
          const pin = s.line([M, Y - 26], [M, Y + 26], { c: 'blue', w: 7 });
          pin.show(0.4, { delay: 0.4 });
          const R = 1010;
          s.at('eq');
          s.tex(() => `x^2-10x+${C()}=0`, [R, 90], { size: 54 }).show();
          s.at('sq');
          s.tex(() => `(x-5)^2=\\gold{${25 - C()}}`, [R, 185], { size: 60 }).show();
          // 臂上的正方形：面积就是 25-c；不够减时画成虚的
          const sq = s.custom((ctx, { c: col, p }) => {
            const v = 25 - c.v;
            const w = Math.sqrt(Math.abs(v)) * u * p;
            if (w < 2) return;
            const bad = v < 0;
            ctx.fillStyle = col(bad ? 'red' : 'gold', bad ? 0.06 : 0.34);
            ctx.fillRect(M, Y - w, w, w);
            ctx.lineWidth = 4;
            ctx.setLineDash(bad ? [12, 12] : []);
            ctx.strokeStyle = col(bad ? 'red' : 'gold', 1);
            ctx.strokeRect(M, Y - w, w, w);
            ctx.setLineDash([]);
          });
          const side = () => Math.sqrt(Math.abs(25 - c.v)) * u;
          const area = s.label(() => (C() === 25 ? '面积 0' : `面积 ${String(25 - C()).replace('-', '−')}${C() > 25 ? '？' : ''}`), () => [M + Math.max(side() / 2, 0), Y - (side() > 170 ? side() / 2 : side() + 44)], { size: 42 });
          s.at('pic');
          sq.draw(0.9);
          area.show(0.4, { delay: 0.8 });
          // 两条手臂与两个根
          const roots = s.custom((ctx, { c: col }) => {
            if (!real()) return;
            const w = d();
            ctx.lineWidth = 9;
            ctx.strokeStyle = col('gold', 1);
            ctx.beginPath();
            ctx.moveTo(M - w, Y);
            ctx.lineTo(M + w, Y);
            ctx.stroke();
            for (const [x, k] of [[M - w, 'green'], [M + w, 'pink']]) {
              ctx.beginPath();
              ctx.arc(x, Y, 16, 0, 7);
              ctx.fillStyle = col(k, 1);
              ctx.fill();
            }
          });
          s.at('pic', 2.2);
          roots.show(0.5);
          const say = s.label(() => (C() < 25 ? '两个不相等的实数根' : C() === 25 ? '两个相等的实数根' : '没有实数根'), [R, 330], { size: 46 });
          const who = s.tex(() => {
            if (C() > 25) return '\\red{\\times}';
            const r = Math.sqrt(25 - C());
            if (Number.isInteger(r)) return `\\green{${5 - r}}\\ ,\\ \\pink{${5 + r}}`;
            return `5\\pm\\sqrt{${25 - C()}}`;
          }, [R, 420], { size: 66 });
          s.at('c21', -0.1);
          c.to(21, 0.9);
          s.group(say, who).show(0.4, { delay: 0.9 });
          s.at('c25', -0.1);
          c.to(25, 1.3);
          say.pulse(0.7, { by: 1.15, delay: 1.4 });
          s.at('c30', -0.1);
          c.to(30, 1.2);
          area.pulse(0.8, { by: 1.2, delay: 1.4 });
          s.at('c30', 3.4);
          say.pulse(0.8, { by: 1.15 });
          s.at('c30', 4.8);
          c.to(21, 1.6);
        },
      },
      {
        title: '只看一个符号',
        say: '一般的方程也这样。[f]求根公式拆成两段：[m]前一段，是钉死的中点；[r]后一段，是往两边走多远。[d]根号里的 {$b^2-4ac$|b 方减 4 a c}，叫判别式。[pos]大于 0，两个不同的根；[zero]等于 0，两个根相等；[neg]小于 0，没有实数根。[only]看一眼它的符号，根是哪一种就知道了。',
        draw(s) {
          s.at(0.2);
          const f = s.tex('x=\\p{m}{-\\dfrac{b}{2a}}\\ \\p{r}{\\pm\\dfrac{\\sqrt{\\p{d}{b^2-4ac}}}{2a}}', [640, 112], { size: 68 });
          f.show(0.6);
          s.at('f');
          f.pulse(0.7, { by: 1.05 });
          const Y = 350;
          const live = s.num(1);
          const T = arms(s, 640, Y, () => 230 * live.v);
          const ln = s.line([240, Y], [1040, Y], { c: 'dim', w: 3 });
          s.at('m');
          ln.draw(0.5);
          f.part('m').color('blue');
          f.part('m').pulse(0.8, { by: 1.2 });
          T.pin.show(0.3);
          s.at('r');
          f.part('r').color('gold');
          f.part('r').pulse(0.8, { by: 1.12 });
          s.group(T.L, T.R).draw(0.7);
          s.group(T.a, T.b).pop(0.4, { delay: 0.6 });
          s.at('d');
          f.part('d').pulse(0.9, { by: 1.2 });
          const de = s.label('判别式 $\\Delta=b^2-4ac$', [640, 470], { size: 58, c: 'gold' });
          de.pop(0.5, { delay: 0.5 });
          // 三种情形并排
          s.at('pos', -0.5);
          s.group(T.L, T.R, T.a, T.b, T.pin, ln).hide(0.3);
          de.to([640, 276], 0.5);
          const cols = [[230, 110, '\\Delta>0', '两个不同的根', 'green'], [640, 0, '\\Delta=0', '两个根相等', 'gold'], [1050, -1, '\\Delta<0', '没有实数根', 'red']];
          ['pos', 'zero', 'neg'].forEach((name, i) => {
            const [x, w, t, l, c] = cols[i];
            s.at(name);
            const grow = s.num(w > 0 ? 0 : i === 1 ? 1 : 0);
            s.tex(t, [x, 385], { size: 62, c }).pop();
            s.line([x - 160, 480], [x + 160, 480], { c: 'dim', w: 3 }).show(0.3);
            if (i < 2) {
              const A = arms(s, x, 480, () => (i ? 110 * grow.v : w * grow.v), { r: 14 });
              s.group(A.L, A.R, A.a, A.b, A.pin).show(0.3);
              grow.to(i ? 0 : 1, 0.9, { delay: 0.3 });
            } else {
              s.line([x, 454], [x, 506], { c: 'blue', w: 7 }).show(0.3);
              s.label('?', [x - 90, 480], { size: 46, c: 'red', bg: true }).pop(0.4, { delay: 0.4 });
              s.label('?', [x + 90, 480], { size: 46, c: 'red', bg: true }).pop(0.4, { delay: 0.6 });
            }
            s.label(l, [x, 565], { size: 42 }).show(0.4, { delay: 0.5 });
          });
          s.at('only');
          de.pulse(0.9, { by: 1.15 });
          f.part('d').pulse(0.9, { by: 1.2, delay: 1.4 });
        },
      },
      {
        title: '一加就抵消',
        say: '还有个意外收获。[add]两个根加起来，往左的一段，往右的一段，正好抵消，[sum]只剩两个中点，等于负的 a 分之 b。[mul]乘起来，等于 a 分之 c。[ex]试试 {$x^2+3x-10=0$|x 方加 3x 减 10 等于 0}：[wrong]5 和负 2，积是负 10，可和是 3，不对！[flip]和应该是负 3，翻过来，[ok]是负 5 和 2。符号最容易错。',
        draw(s) {
          const Y = 150;
          const m = 330;
          s.at(0);
          const ln = s.line([70, Y], [590, Y], { c: 'dim', w: 3 });
          ln.draw(0.4);
          const T = arms(s, m, Y, () => 180);
          s.group(T.L, T.R, T.a, T.b, T.pin).show(0.5);
          const o = { size: 50 };
          const e1 = s.tex('\\green{x_1}=\\p{m}{\\blue{-\\dfrac{b}{2a}}}\\,\\p{r}{\\gold{-\\dfrac{\\sqrt\\Delta}{2a}}}', [900, 92], o);
          const e2 = s.tex('\\pink{x_2}=\\p{m}{\\blue{-\\dfrac{b}{2a}}}\\,\\p{r}{\\gold{+\\dfrac{\\sqrt\\Delta}{2a}}}', [900, 240], o);
          s.at(0.4).group(e1, e2).show(0.4, { gap: 0.3 });
          s.at('add');
          s.group(T.L, T.R).pulse(0.8, { by: 1.7, gap: 0.7 });
          s.at('add', 1.9);
          const back = [s.arrow([m, Y + 60], [m - 180, Y + 60], { c: 'gold', w: 7 }), s.arrow([m - 180, Y + 96], [m, Y + 96], { c: 'gold', w: 7 })];
          s.group(back).draw(0.7, { gap: 0.8 });
          s.group(back).hide(0.4, { delay: 2.1 });
          e1.part('r').dim(0.2, 0.4, { delay: 1.8 });
          e2.part('r').dim(0.2, 0.4, { delay: 1.8 });
          s.at('sum');
          e1.part('m').pulse(0.7, { by: 1.2 });
          e2.part('m').pulse(0.7, { by: 1.2 });
          const v1 = s.tex('x_1+x_2=\\blue{-\\dfrac ba}', [400, 440], { size: 68 });
          v1.pop(0.5, { delay: 0.6 });
          s.at('mul');
          const v2 = s.tex('x_1x_2=\\dfrac ca', [880, 440], { size: 68 });
          v2.pop();
          s.at('ex', -0.2);
          s.group(ln, T.L, T.R, T.a, T.b, T.pin, e1, e2).hide(0.3);
          s.group(v1, v2).move([0, -230], 0.6);
          s.tex('x^2+3x-10=0', [640, 80], { size: 64 }).show(0.4, { delay: 0.3 });
          const u = 85;
          const g = s.numline({ x: [-6, 6], at: [130, 400, 12 * u], step: 1, size: 30 });
          g.show(0.4, { delay: 0.3 });
          // k 从 1 变到 -1：整个绕 0 翻过去
          const k = s.num(1);
          const P = (v) => {
            const a = ((1 - k.v) / 2) * Math.PI;
            return [640 + v * u * Math.cos(a), 400 - v * u * Math.sin(a) * 0.42];
          };
          const dd = [[5, 'pink'], [-2, 'green']].map(([v, c]) => [s.dot(() => P(v), { r: 17, c }), s.label(() => (Math.abs(k.v) > 0.98 ? String(v * Math.sign(k.v)).replace('-', '−') : ''), () => [P(v)[0], P(v)[1] - 52], { size: 52, c })]);
          s.at('wrong');
          s.group(dd).show(0.3);
          const mid = s.line(() => [P(1.5)[0], P(1.5)[1] - 26], () => [P(1.5)[0], P(1.5)[1] + 26], { c: 'blue', w: 7 });
          mid.show(0.3, { delay: 0.3 });
          const chk = (t, x, c) => s.label(t, [x, 545], { size: 52, c });
          const p1 = chk('积 $-10$', 460, 'green');
          p1.show(0.3, { delay: 1 });
          const q1 = chk('和 $3$，错', 830, 'red');
          q1.show(0.3, { delay: 2 });
          s.at('flip');
          q1.hide(0.2);
          chk('和 $-3$', 830, 'green').pop(0.4, { delay: 0.2 });
          k.to(-1, 1.5, { delay: 0.8 });
          s.at('ok');
          s.group(dd.map((p) => p[0])).pulse(0.8, { by: 1.5, gap: 0.5, delay: 0.3 });
          v1.pulse(0.9, { by: 1.12, delay: 1.6 });
        },
      },
      {
        title: '不解也知道',
        say: '最后回到那道题。[e]和是 10，积是 30，就是这个方程。[d]判别式 100 减 120，是负的，[none]两个根根本不存在，它们的和与积，也就无从谈起。[all]所以拿到方程，先看判别式：[a]分开，[b]重合，[c]还是没有，[last]不用解，就知道。',
        draw(s) {
          s.at('e', -0.6);
          const e = s.tex('x^2-10x+30=0', [640, 96], { size: 76 });
          e.show();
          s.at('d');
          const D = s.tex('\\Delta=100-120=\\red{-20}', [640, 200], { size: 66 });
          D.show();
          const Y = 370;
          const v = s.num(21); // 常数项
          const d = () => Math.sqrt(Math.max(0, 25 - v.v)) * 90;
          const ln = s.line([190, Y], [1090, Y], { c: 'dim', w: 4 });
          s.at(0).group(ln).draw(0.5);
          const pin = s.line([640, Y - 28], [640, Y + 28], { c: 'blue', w: 7 });
          pin.show(0.3);
          const T = s.custom((ctx, { c, a }) => {
            if (v.v > 25.02) return;
            const w = d();
            ctx.globalAlpha *= a;
            ctx.lineWidth = 10;
            ctx.strokeStyle = c('gold', 1);
            ctx.beginPath();
            ctx.moveTo(640 - w, Y);
            ctx.lineTo(640 + w, Y);
            ctx.stroke();
            for (const [x, k] of [[640 - w, 'green'], [640 + w, 'pink']]) {
              ctx.beginPath();
              ctx.arc(x, Y, 18, 0, 7);
              ctx.fillStyle = c(k, 1);
              ctx.fill();
            }
          });
          const ghost = [-1, 1].map((k) => s.circle([640 + k * 190, Y], 20, { c: 'red', w: 4, dash: true }));
          s.at('none');
          s.group(ghost).draw(0.5, { gap: 0.2 });
          s.group(ghost).pulse(0.7, { by: 1.4, gap: 0.3, delay: 0.8 });
          s.at('all');
          s.group(ghost, D).hide(0.3);
          const g = s.tex('\\Delta=\\gold{b^2-4ac}', [640, 210], { size: 72 });
          g.pop(0.5, { delay: 0.3 });
          e.hide(0.3);
          const word = (name, t, c) => {
            s.at(name);
            const l = s.label(t, [640, 510], { size: 60, c });
            l.show(0.25);
            return l;
          };
          s.at('a', -0.3);
          T.show(0.3);
          const w1 = word('a', '$\\Delta>0$　分开', 'green');
          s.at('b', -0.35);
          w1.hide(0.2);
          v.to(25, 0.7);
          const w2 = word('b', '$\\Delta=0$　重合', 'gold');
          s.at('c', -0.1);
          w2.hide(0.2);
          v.to(30, 0.3);
          const w3 = word('c', '$\\Delta<0$　没有', 'red');
          s.at('last');
          w3.hide(0.4, { delay: 0.9 });
          v.to(16, 1.5, { delay: 1 });
          g.pulse(0.9, { by: 1.2, delay: 0.3 });
        },
      },
    ],
  };
};
