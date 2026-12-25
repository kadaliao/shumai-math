// 向量的应用
// 核心画面：两个人抬一桶水，往上托的那支箭长度定死，胳膊张得越开，两支拉力就只好越伸越长；120 度时，每人都像独自提着一整桶
export default ({ PI }) => {
  const rad = (d) => (d * PI) / 180;
  const eq1 = (v) => `${Math.abs(v - +v.toFixed(1)) < 1e-6 ? '=' : '\\approx '}${+v.toFixed(1)}`;
  /** 一桶 100 牛的水，两人夹角 th 度时每人的拉力 */
  const force = (th) => 50 / Math.cos(rad(th / 2));
  /** 水桶：pos 是提手的位置（像素），k 是大小 */
  const bucket = (s, pos, k = 1) => s.custom((ctx, { c }) => {
    const [x, y] = pos();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = c('dim');
    ctx.beginPath();
    ctx.moveTo(-44, 46);
    ctx.quadraticCurveTo(-34, 6, 0, 0);
    ctx.quadraticCurveTo(34, 6, 44, 46);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-46, 46);
    ctx.lineTo(-33, 126);
    ctx.lineTo(33, 126);
    ctx.lineTo(46, 46);
    ctx.closePath();
    ctx.fillStyle = c('blue', 0.45);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 46, 46, 10, 0, 0, 7);
    ctx.fillStyle = c('blue', 0.9);
    ctx.fill();
    ctx.stroke();
  });
  /** 以 O 为起点的两支拉力和它们的和；U 是每牛多少像素 */
  const pulls = (s, O, th, U) => {
    const F = () => force(th.v) * U;
    const tip = (sg) => () => [O[0] + sg * F() * Math.sin(rad(th.v / 2)), O[1] - F() * Math.cos(rad(th.v / 2))];
    const top = [O[0], O[1] - 100 * U];
    return {
      tip,
      top,
      f1: s.arrow(O, tip(-1), { c: 'gold', w: 9 }),
      f2: s.arrow(O, tip(1), { c: 'orange', w: 9 }),
      g1: s.line(tip(-1), top, { c: 'orange', w: 4, dash: true }),
      g2: s.line(tip(1), top, { c: 'gold', w: 4, dash: true }),
      sum: s.arrow(O, top, { c: 'pink', w: 9 }),
      ang: s.sector(O, 56, () => -PI / 2 - rad(th.v / 2), () => -PI / 2 + rad(th.v / 2), { c: 'ink', w: 3, fill: 0.12 }),
    };
  };

  return {
    scenes: [
      {
        title: '两个人一桶水',
        say: '一桶水，重 100 牛顿，两个人一起抬。[near]站得近的时候，每人差不多只出一半的劲。[apart]现在往两边走，胳膊越张越开。[q]水一滴也没多，可张到 120 度时，每个人要出多大的劲？',
        draw(s) {
          const th = s.num(40);
          const X = 640;
          const FL = 596;
          const H = 434;
          const L = 230;
          const sh = FL - 0.7 * H;
          const dx = () => L * Math.sin(rad(th.v / 2));
          const O = () => [X, sh + L * Math.cos(rad(th.v / 2))];
          s.at(0.1);
          s.line([140, FL + 4], [1140, FL + 4], { c: 'dim', w: 6 }).draw(0.5);
          const p1 = s.person(() => [X - dx(), FL], { h: H, c: 'gold' });
          const p2 = s.person(() => [X + dx(), FL], { h: H, c: 'orange' });
          s.group(p1, p2).show(0.4, { gap: 0.2 });
          bucket(s, O, 0.7).show(0.4);
          const a1 = s.line(O, () => [X - dx(), sh], { c: 'gold', w: 12 });
          const a2 = s.line(O, () => [X + dx(), sh], { c: 'orange', w: 12 });
          s.group(a1, a2).draw(0.6, { delay: 0.6 });
          s.label('水重 100 牛', [1050, 545], { size: 44, c: 'blue' }).show(0.4, { delay: 1 });
          s.at('near');
          const n1 = s.label(() => (th.v < 41 ? '约 53 牛' : '? 牛'), () => [X - dx() - 78, 280], { size: 46, c: 'gold', dir: 'left' });
          const n2 = s.label(() => (th.v < 41 ? '约 53 牛' : '? 牛'), () => [X + dx() + 78, 280], { size: 46, c: 'orange', dir: 'right' });
          s.group(n1, n2).show(0.4, { gap: 0.2 });
          s.group(a1, a2).pulse(0.8, { by: 1.5, delay: 0.6 });
          s.at('apart');
          th.to(120, 2.6);
          s.at('q');
          const arc = s.sector(() => O(), 62, () => -PI / 2 - rad(th.v / 2), () => -PI / 2 + rad(th.v / 2), { c: 'ink', w: 4, fill: 0.15 });
          arc.show(0.5, { delay: 1.2 });
          s.label('$120^\\circ$', () => [X, O()[1] - 92], { size: 44 }).show(0.4, { delay: 1.4 });
          s.group(n1, n2).pulse(0.9, { by: 1.4, delay: 2.4 });
        },
        ask: { q: '两人胳膊张成 120 度，一起抬 100 牛的水，每人出多大的劲？', options: ['50 牛，两个人平分', '60 牛左右，稍微多一点', '100 牛，和一个人提一样'], answer: 2, why: '胳膊一张开，两股劲有一部分在互相往外扯，白白抵消了。画成箭，就能看见。' },
      },
      {
        title: '张开就费劲',
        say: '把两股劲画成箭。[sum]它们的和得笔直朝上，正好托住这桶水，长度定死是 100。[open]胳膊张开，朝上这一支不能变短，[grow]两边的箭就只好越伸越长。[n90]90 度，每人约 71 牛；[n120]120 度，两个等边三角形，正好 100 牛！[over]再张开，比一个人提还费劲。',
        draw(s) {
          const th = s.num(40, { min: 0, max: 140, step: 1, label: '胳膊的夹角 $\\theta$', fmt: (v) => `${Math.round(v)}°` });
          const O = [440, 490];
          const U = 2.9;
          const p = pulls(s, O, th, U);
          s.at(0.1);
          bucket(s, () => O, 1).show(0.4);
          s.group(p.f1, p.f2).draw(0.8, { gap: 0.4, delay: 0.3 });
          s.at('sum');
          s.group(p.g1, p.g2).draw(0.6);
          p.sum.draw(0.9, { delay: 0.5 });
          s.label('100', [O[0], O[1] - 100 * U], { dir: 'up', size: 48, c: 'pink', gap: 10 }).show(0.4, { delay: 1 });
          p.sum.pulse(0.9, { by: 1.5, delay: 2 });
          p.ang.show(0.4, { delay: 2.6 });
          s.at('open');
          s.label(() => `$\\theta=${Math.round(th.v)}^\\circ$`, [1075, 170], { size: 54 }).show();
          s.label('每人出劲', [1075, 270], { size: 42, c: 'gold' }).show(0.4, { delay: 0.2 });
          const v = s.label(() => {
            const F = force(th.v);
            return `${Math.abs(F - Math.round(F)) < 0.01 ? '' : '约 '}${Math.round(F)} 牛`;
          }, [1075, 350], { size: 72, c: 'gold' });
          v.show(0.4, { delay: 0.2 });
          th.to(62, 1.4, { delay: 0.6 });
          s.at('grow');
          th.to(90, 1.8);
          p.sum.pulse(0.8, { by: 1.5, delay: 1.2 });
          s.at('n90', 0.4);
          v.pulse(0.8, { by: 1.2 });
          s.at('n120', -0.5);
          th.to(120, 1);
          const on = () => (Math.abs(th.v - 120) < 0.6 ? 1 : 0);
          s.wait(1.1);
          const tri = (sg) => s.poly(() => (on() ? [O, p.tip(sg)(), p.top] : [O, O, O]), { c: 'green', w: 0, fill: 0.3 });
          s.group(tri(-1), tri(1)).show(0.4, { gap: 0.4 });
          v.pulse(0.9, { by: 1.25, delay: 0.5 });
          s.at('over', 0.2);
          th.to(140, 1.3);
          th.to(120, 0.9, { delay: 1.7 });
        },
      },
      {
        title: '白费的劲',
        say: '多出来的劲去哪了？[split]把每支箭拆成两份，一份朝外，一份朝上。[up]朝上的两份，各 50，合起来正好托住水。[out]朝外的两份，一左一右，全抵消了。[open]胳膊再张，朝上的没多，朝外的越拉越长。[calc]120 度时，F 乘余弦 60 度等于 50，[get]F 就是 100。[trap]写 F 加 F 等于 100，只有胳膊并拢才对。',
        draw(s) {
          const th = s.num(90, { min: 0, max: 130, step: 1, label: '胳膊的夹角 $\\theta$', fmt: (v) => `${Math.round(v)}°` });
          const O = [420, 410];
          const U = 3;
          const h = () => 50 * Math.tan(rad(th.v / 2));
          const foot = (sg) => () => [O[0] + sg * h() * U, O[1]];
          const tip = (sg) => () => [O[0] + sg * h() * U, O[1] - 50 * U];
          s.at(0.1);
          bucket(s, () => O, 0.95).show(0.4);
          s.line([50, O[1]], [790, O[1]], { c: 'dim', w: 3, dash: true }).draw(0.6);
          const f = [-1, 1].map((sg) => s.arrow(O, tip(sg), { c: sg < 0 ? 'gold' : 'orange', w: 9 }));
          s.group(f).draw(0.7, { gap: 0.3, delay: 0.2 });
          s.at('split');
          // 朝外那份短到看不见时就不画箭头
          const out = [-1, 1].map((sg) => s.arrow(O, () => (h() * U < 14 ? null : foot(sg)()), { c: 'red', w: 9 }));
          const up = [-1, 1].map((sg) => s.arrow(foot(sg), tip(sg), { c: 'green', w: 9 }));
          s.group(out).draw(0.7, { delay: 0.8 });
          s.group(up).draw(0.7, { delay: 1.7 });
          s.at('up');
          s.group([-1, 1].map((sg) => s.label('50', () => [foot(sg)()[0], O[1] - 25 * U], { size: 46, c: 'green', dir: sg < 0 ? 'left' : 'right', gap: 16 }))).show(0.4, { gap: 0.4 });
          s.group(up).pulse(0.9, { by: 1.6, delay: 0.6 });
          const X = 1035;
          const e1 = s.tex('\\green{50}+\\green{50}=100', [X, 105], { size: 58 });
          e1.show(0.4, { delay: 1.4 });
          s.at('out');
          s.group([-1, 1].map((sg) => s.label(() => `${Math.round(h())}`, () => [O[0] + sg * Math.max(92, (h() * U) / 2), O[1]], { size: 46, c: 'red', dir: 'down', gap: 16 }))).show(0.4, { gap: 0.4 });
          s.group(out).pulse(0.9, { by: 1.6, delay: 0.6 });
          s.label('左右抵消', [X, 190], { size: 48, c: 'red' }).show(0.4, { delay: 1.6 });
          s.at('open');
          th.to(130, 2);
          s.group(up).pulse(0.8, { by: 1.5, delay: 0.4 });
          th.to(120, 0.8, { delay: 2.6 });
          s.at('calc');
          const deg = () => { const v = Math.round(th.v) / 2; return Number.isInteger(v) ? v : v.toFixed(1); };
          s.tex(() => `\\gold{F}\\cos${deg()}^\\circ=\\green{50}`, [X, 320], { size: 60 }).write(1);
          s.angle(tip(1), O, [O[0], O[1] - 100], { r: 50, c: 'ink' }).show(0.4, { delay: 0.8 });
          s.at('get');
          const F = () => force(Math.round(th.v));
          const e = s.tex(() => `\\gold{F}${Math.abs(F() - Math.round(F())) < 0.01 ? '=' : '\\approx '}${Math.round(F())}`, [X, 430], { size: 84 });
          e.pop();
          s.at('trap');
          s.tex(() => (th.v < 0.6 ? '\\green{F+F=100}' : '\\red{F+F\\ne100}'), [X, 555], { size: 60 }).show();
          th.to(0, 1.4, { delay: 1 });
          th.to(120, 1.1, { delay: 3.2 });
        },
      },
      {
        title: '一行证垂直',
        say: '向量还能替几何省辅助线。[sq]正方形里，底边上有一点 E，右边上有一点 K，[eq]AE 和 BK 一样长，都是 t。[cross]连起来，这两条线怎么老是垂直？[xy]边长取 2，写出两支箭的坐标。[mul]横乘横，竖乘竖，一正一负，加起来永远是 0。[slide]随便怎么滑都是直角，一条辅助线也没画。',
        draw(s) {
          const t = s.num(1, { min: 0.3, max: 1.8, step: 0.05, label: '$t$', fmt: (v) => v.toFixed(2) });
          const g = s.plane({ x: [-0.35, 2.45], y: [-0.35, 2.3], box: [40, 20, 640, 610], axes: false });
          const [A, B, C, D] = [[0, 0], [2, 0], [2, 2], [0, 2]];
          const E = () => [t.v, 0];
          const K = () => [2, t.v];
          s.at(0.1);
          g.poly([A, B, C, D], { c: 'dim', w: 6, fill: 0.05 }).draw(0.9);
          s.group(g.label('$A$', A, { dir: 'dl', size: 42, gap: 4 }), g.label('$B$', B, { dir: 'dr', size: 42, gap: 4 }), g.label('$C$', C, { dir: 'ur', size: 42, gap: 4 }), g.label('$D$', D, { dir: 'ul', size: 42, gap: 4 })).show(0.4, { gap: 0.1, delay: 0.6 });
          s.at('sq', 0.6);
          g.dot(E, { c: 'green', r: 12 }).pop();
          g.label('$E$', E, { dir: 'down', size: 42, c: 'green' }).show(0.4);
          g.dot(K, { c: 'green', r: 12 }).pop(0.5, { delay: 1 });
          g.label('$K$', K, { dir: 'right', size: 42, c: 'green' }).show(0.4, { delay: 1 });
          s.at('eq');
          const ae = g.line(A, E, { c: 'green', w: 10 });
          const bk = g.line(B, K, { c: 'green', w: 10 });
          s.group(ae, bk).draw(0.6, { gap: 0.5 });
          t.to(1.5, 1, { delay: 1.3 });
          s.at('cross');
          const v1 = g.arrow(A, K, { c: 'gold', w: 8 });
          const v2 = g.arrow(D, E, { c: 'blue', w: 8 });
          s.group(v1, v2).draw(0.8, { gap: 0.4 });
          // 交点：A + s·AK，其中 s = 2t/(4+t²)
          const X = () => { const k = (2 * t.v) / (4 + t.v * t.v); return [2 * k, t.v * k]; };
          const sq = g.right(K, X, D, { c: 'pink', r: 34, w: 5 });
          sq.draw(0.5, { delay: 1.4 });
          s.at('xy');
          s.tex('\\gold{\\overrightarrow{AK}}=(2,\\;t)', [985, 130], { size: 62 }).write(0.9);
          s.tex('\\blue{\\overrightarrow{DE}}=(t,\\;-2)', [985, 230], { size: 62 }).write(0.9, { delay: 1.1 });
          s.at('mul');
          const e = s.tex('2\\cdot t+t\\cdot(-2)=\\pink{0}', [985, 370], { size: 62 });
          e.write(1.5);
          sq.pulse(0.9, { by: 1.8, delay: 1.8 });
          s.at('slide');
          t.to(0.35, 1.4);
          t.to(1.75, 1.8, { delay: 1.5 });
          t.to(1.2, 1, { delay: 3.4 });
          s.tex(() => `t=${t.v.toFixed(2)}`, [985, 490], { size: 54, c: 'green' }).show();
        },
      },
      {
        title: '只看中点',
        say: '再看一个更妙的。[ab]线段 AB 长 2，中点是 M。[p]P 在外面跑，两支箭指着 A 和 B，数量积呢？[mid]借中点拆开，中间的项一加一减抵消掉，[f]只剩 PM 的平方，减去 1。[circ]那就让 P 绕着 M 转一圈：[const]两支箭忽长忽短，数量积纹丝不动。',
        draw(s) {
          const ph = s.num(35, { min: 0, max: 360, step: 1, label: 'P 转过的角', fmt: (v) => `${Math.round(v)}°` });
          const g = s.plane({ x: [-2.7, 2.7], y: [-2.45, 2.45], box: [20, 15, 670, 620], axes: false });
          const M = [0, 0];
          const A = [-1, 0];
          const B = [1, 0];
          const P = () => [2 * Math.cos(rad(ph.v)), 2 * Math.sin(rad(ph.v))];
          const d = (Q) => Math.hypot(P()[0] - Q[0], P()[1] - Q[1]);
          s.at(0.1);
          const ab = g.line(A, B, { c: 'dim', w: 7 });
          ab.draw(0.7);
          s.at('ab');
          s.group(g.dot(A, { c: 'gold', r: 11, label: '$A$', dir: 'left', lab: { size: 42 } }), g.dot(B, { c: 'orange', r: 11, label: '$B$', dir: 'right', lab: { size: 42 } })).pop(0.4, { gap: 0.2 });
          g.dot(M, { c: 'pink', r: 11, label: '$M$', dir: 'down', lab: { size: 42 } }).pop(0.4, { delay: 1.2 });
          s.at('p');
          const pa = g.arrow(P, A, { c: 'gold', w: 7 });
          const pb = g.arrow(P, B, { c: 'orange', w: 7 });
          s.group(pa, pb).draw(0.7, { gap: 0.4, delay: 0.4 });
          const dot = g.dot(P, { c: 'ink', r: 13 });
          dot.pop();
          g.label('$P$', () => [P()[0] * 1.14, P()[1] * 1.14], { size: 44 }).show();
          ph.to(75, 1.6, { delay: 1.4 });
          const e1 = s.tex('\\gold{\\overrightarrow{PA}}\\cdot\\orange{\\overrightarrow{PB}}', [985, 110], { size: 66 });
          e1.show(0.4, { delay: 1.6 });
          s.at('mid');
          const pm = g.line(P, M, { c: 'pink', w: 6 });
          pm.draw(0.7);
          const e2 = s.tex('=(\\pink{\\overrightarrow{PM}}+\\overrightarrow{MA})\\cdot(\\pink{\\overrightarrow{PM}}-\\overrightarrow{MA})', [985, 215], { size: 36 });
          e2.write(1.5, { delay: 0.4 });
          s.at('f');
          const e3 = s.tex('=\\pink{|PM|^2}-1', [985, 320], { size: 66 });
          e3.write(1);
          pm.pulse(0.9, { by: 1.7, delay: 0.6 });
          s.at('circ');
          g.circle(M, 2, { c: 'pink', w: 3, a: 0.6 }).draw(1.2);
          ph.to(320, Math.max(5, s.marks.end - s.marks.circ - 0.6), { ease: 'io', delay: 0.6 });
          s.tex(() => `|\\gold{PA}|${eq1(d(A))}\\quad|\\orange{PB}|${eq1(d(B))}`, [985, 430], { size: 44 }).show();
          s.at('const');
          const r = s.tex('2^2-1=\\pink{3}', [985, 540], { size: 76 });
          r.pop();
          r.pulse(0.9, { by: 1.15, delay: 2 });
        },
      },
      {
        title: '拉不直的绳子',
        say: '最后，回到那桶水。[rope]晾衣绳中间挂一件湿衣服，也是两股劲往两边拉。[pull]想把绳子拉直，夹角逼近 180 度，[inf]拉力就一路冲向无穷大。[bend]所以绳子总要弯一点，力气再大也拉不直。[fin]先把关系写成箭，再动手算，答案自己会走出来。',
        draw(s) {
          const th = s.num(130, { min: 130, max: 179, step: 1, label: '绳子的夹角', fmt: (v) => `${Math.round(v)}°` });
          const Y = 170;
          const L = [230, Y];
          const R = [1050, Y];
          const X = 640;
          const O = () => [X, Y + 410 / Math.tan(rad(th.v / 2))];
          const F = () => 10 / (2 * Math.cos(rad(th.v / 2)));
          s.at(0.1);
          s.group(s.line([230, 130], [230, 610], { c: 'dim', w: 10 }), s.line([1050, 130], [1050, 610], { c: 'dim', w: 10 })).draw(0.6);
          s.at('rope');
          s.group(s.line(O, L, { c: 'gold', w: 6 }), s.line(O, R, { c: 'orange', w: 6 })).draw(0.7);
          const shirt = s.icon('👕', () => [X, O()[1] + 66], { size: 150 });
          shirt.pop(0.5, { delay: 0.5 });
          s.label('衣服重 10 牛', () => [X, O()[1] + 162], { size: 38, c: 'blue' }).show(0.4, { delay: 0.9 });
          const len = () => Math.min(380, F() * 11);
          const dir = (sg) => () => [O()[0] + sg * len() * Math.sin(rad(th.v / 2)), O()[1] - len() * Math.cos(rad(th.v / 2))];
          const a1 = s.arrow(O, dir(-1), { c: 'gold', w: 10 });
          const a2 = s.arrow(O, dir(1), { c: 'orange', w: 10 });
          s.group(a1, a2).draw(0.7, { delay: 1.6 });
          const n = s.label(() => `每边约 **${F() < 100 ? Math.round(F()) : Math.round(F() / 10) * 10} 牛**`, [X, 70], { size: 62, c: 'pink' });
          n.show(0.4, { delay: 2 });
          s.label(() => `夹角 $${Math.round(th.v)}^\\circ$`, [1165, 330], { size: 40 }).show(0.4, { delay: 2.2 });
          s.at('pull');
          th.to(170, 2.2);
          s.at('inf');
          th.to(179, 2);
          n.pulse(1, { by: 1.25, delay: 1.6 });
          s.at('bend');
          th.to(150, 1.6);
          s.group(a1, a2).pulse(0.8, { by: 1.5, delay: 1.8 });
          s.at('fin');
          s.group(a1, a2).signal(1, { c: 'ink', gap: 0.3 });
          s.tex('\\gold{\\vec F_1}+\\orange{\\vec F_2}+\\blue{\\vec G}=\\vec 0', [X, 598], { size: 54 }).write(1.4, { delay: 0.8 });
        },
      },
    ],
  };
};
