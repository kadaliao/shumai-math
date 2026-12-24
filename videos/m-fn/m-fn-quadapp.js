// 实际问题与二次函数
// 核心画面：40 根桩子的篱笆靠墙围地，边一变，地跟着变形，面积的点划出抛物线；墙短了，顶点够不着，最大值停在门口
export default ({ range, clamp }) => {
  const XC = 'green'; // 往外伸的边 x
  const WC = 'pink'; // 沿墙的边 40 − 2x
  const SC = 'gold'; // 面积
  const LC = 'blue'; // 曲线
  const BAD = 'red';
  const r1 = (v) => +v.toFixed(1) || 0;
  const S = (x) => x * (40 - 2 * x);
  const nums = (g, xs, ys, shift = 0) => g.custom((ctx, { P, c, p }) => {
    ctx.fillStyle = c('dim', p);
    ctx.font = '27px KaTeX_Main, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (const v of xs) ctx.fillText(String(v), P([v - shift, 0])[0], P([v - shift, 0])[1] + 8);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (const v of ys) ctx.fillText(String(v), P([0, v])[0] - 10, P([0, v])[1]);
  });
  /** 从上往下看的菜地：墙在上边，篱笆围三面，桩子每米一根，一共 40 米 */
  const farm = (s, { cx, top, u, x, wall = 60 }) => {
    const W = () => (40 - 2 * x()) * u;
    const D = () => x() * u;
    const L = () => cx - W() / 2;
    const land = s.custom((ctx, { c }) => {
      ctx.fillStyle = c(SC, 0.24);
      ctx.fillRect(L(), top, W(), D());
    });
    const brick = s.custom((ctx, { c }) => {
      const w = wall * u;
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - w / 2, top - 34, w, 34);
      ctx.fillStyle = 'rgb(92,64,58)';
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = 'rgb(150,112,98)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let r = 0; r < 2; r++) {
        ctx.moveTo(cx - w / 2, top - 34 + r * 17);
        ctx.lineTo(cx + w / 2, top - 34 + r * 17);
        for (let i = -40; i <= 40; i++) {
          const X = cx + i * 38 + (r ? 19 : 0);
          ctx.moveTo(X, top - 34 + r * 17);
          ctx.lineTo(X, top - 17 + r * 17);
        }
      }
      ctx.stroke();
      ctx.strokeStyle = c('ink', 0.8);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - w / 2, top);
      ctx.lineTo(cx + w / 2, top);
      ctx.stroke();
      ctx.restore();
    });
    const fence = s.custom((ctx, { c }) => {
      const at = (m) => {
        const d = x();
        const w = 40 - 2 * d;
        if (m <= d) return [L(), top + m * u, XC];
        if (m <= d + w) return [L() + (m - d) * u, top + D(), WC];
        return [L() + W(), top + D() - (m - d - w) * u, XC];
      };
      const seg = (a, b, col) => {
        ctx.strokeStyle = c(col);
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(...a);
        ctx.lineTo(...b);
        ctx.stroke();
      };
      const [l, r, b] = [L(), L() + W(), top + D()];
      seg([l, top], [l, b], XC);
      seg([r, top], [r, b], XC);
      seg([l, b], [r, b], WC);
      for (let m = 0; m <= 40; m++) {
        const [X, Y, col] = at(m);
        ctx.fillStyle = c(col);
        ctx.beginPath();
        ctx.arc(X, Y, Math.max(3.4, u * 0.24), 0, 7);
        ctx.fill();
      }
    });
    return { land, brick, fence, all: s.group(land, brick, fence), mid: () => [cx, top + D() / 2], bottom: () => [cx, top + D()], left: () => [L(), top + D() / 2], right: () => [L() + W(), top + D() / 2] };
  };
  /** 面积坐标系 */
  const chart = (s, box) => {
    const g = s.plane({ x: [0, 21], y: [0, 235], box, ticks: false, xstep: 5, ystep: 50 });
    g.all = s.group(g.axes, nums(g, [5, 10, 15, 20], [50, 100, 150, 200]), g.label('$x$/米', [12.5, 0], { dir: 'down', size: 32, c: XC, gap: 4 }), g.label('面积', [0, 235], { dir: 'right', size: 32, c: SC, gap: 14 }));
    return g;
  };

  return {
    scenes: [
      {
        title: '靠着墙围地',
        say: '40 米篱笆，靠着一面墙围块菜地，靠墙那边不用围。[thin]可以围得又窄又深，[flat]也可以又宽又浅。篱笆一根没多，一根没少，地的大小却不一样。[sq]哪种围法最大？很多人第一个想到：正方形。',
        draw(s) {
          const x = s.num(8);
          const f = farm(s, { cx: 640, top: 104, u: 25, x: () => x.v, wall: 46 });
          s.at(0);
          f.brick.show(0.3);
          s.label('墙', [640, 38], { size: 40 }).show(0.4);
          s.at(0.4);
          s.group(f.land, f.fence).show(0.6);
          const a = s.label(() => `$${r1(x.v)}$ 米`, f.left, { dir: 'left', size: 46, c: XC, gap: 20 });
          const b = s.label(() => `$${r1(x.v)}$ 米`, f.right, { dir: 'right', size: 46, c: XC, gap: 20 });
          const w = s.label(() => `$${r1(40 - 2 * x.v)}$ 米`, f.bottom, { dir: 'down', size: 46, c: WC, gap: 14 });
          s.at(2).group(a, b, w).show(0.4);
          s.at('thin', -0.3);
          x.to(17, 1.5);
          s.at('flat', -0.1);
          x.to(4, 1.8);
          s.at('flat', 3);
          const all = s.label('篱笆总长 **40** 米', [640, 420], { size: 50, c: 'ink' });
          all.show(0.4);
          f.fence.pulse(0.9, { by: 1.02 });
          s.at('sq', -0.2);
          all.hide(0.3);
          x.to(40 / 3, 1.7);
          s.at('sq', 3.2);
          s.label('最大？', f.mid, { size: 64, c: SC }).pop(0.5);
        },
        ask: { q: '一面靠墙，篱笆 $40$ 米，怎样围面积最大？', options: ['围成正方形', '沿墙的边是另一边的 $2$ 倍', '越深越好'], answer: 1, why: '正方形大约 178 平方米，沿墙长一倍的能到 200 平方米。怎么找出来的？让边长动起来看。' },
      },
      {
        title: '让边长动起来',
        say: '设往外伸的边是 x 米，两条用掉 2x，[rest]沿墙就剩 40 减 2x，[mul]乘起来就是面积。[go]x 从小走到大，地先变大，再变小；右边的点先爬坡，再下坡，[par]划出一条开口朝下的抛物线。[top]坡顶在 x 等于 10：10 乘 20，200 平方米。',
        draw(s) {
          const x = s.num(4, { min: 2, max: 19, step: 0.5, label: '往外伸的边 $x$', fmt: (v) => `${r1(v)} 米` });
          const f = farm(s, { cx: 322, top: 74, u: 14, x: () => x.v, wall: 37 });
          const g = chart(s, [718, 34, 520, 552]);
          s.at(0);
          f.all.show(0.4);
          const a = s.tex('x', f.left, { dir: 'left', size: 48, c: XC, gap: 16 });
          const b = s.tex('x', f.right, { dir: 'right', size: 48, c: XC, gap: 16 });
          s.at(0.8).group(a, b).show(0.4, { gap: 0.4 });
          s.at('rest', -0.1);
          s.tex('40-2x', f.bottom, { dir: 'down', size: 48, c: WC, gap: 12 }).show(0.4);
          s.at('mul', -0.2);
          s.tex('\\gold{S}=\\green{x}\\,(\\pink{40-2x})', [322, 470], { size: 60 }).show(0.5);
          g.all.show(0.5);
          s.at('mul', 0.6);
          const val = s.tex(() => `\\green{${r1(x.v)}}\\times\\pink{${r1(40 - 2 * r1(x.v))}}=\\gold{${r1(S(r1(x.v)))}}`, [322, 565], { size: 56 });
          val.show(0.4);
          const lo = s.num(4);
          const seen = s.num(4);
          const cv = g.param((t) => [t, S(t)], [() => lo.v, () => Math.max(lo.v + 0.001, seen.v)], { c: LC, w: 7 });
          const bar = g.line(() => [x.v, 0], () => [x.v, S(x.v)], { c: SC, w: 9 });
          const pt = g.dot(() => [x.v, S(x.v)], { c: SC, r: 16 });
          s.group(bar, pt).show(0.4);
          s.at('go', -0.5);
          x.to(2, 0.5);
          lo.to(2, 0.5);
          seen.to(2, 0.5);
          cv.show(0.1, { delay: 0.5 });
          s.at('go', 0.1);
          const d = s.span('go', 'par') + 0.6;
          x.to(19, d, { ease: 'lin' });
          seen.to(19, d, { ease: 'lin' });
          s.at('par', 0.7);
          lo.to(0, 0.4);
          seen.to(20, 0.4);
          cv.signal(1.2, { c: 'ink', delay: 0.4 });
          s.at('top', -0.2);
          x.to(10, 1.3);
          s.at('top', 1.2);
          g.dot([10, 200], { c: 'ink', r: 9 }).pop(0.4);
          g.label('$(10,200)$', [10, 200], { dir: 'up', size: 42, c: SC, gap: 16 }).show(0.4);
          val.pulse(0.8, { by: 1.12, delay: 1.2 });
        },
      },
      {
        title: '把墙当镜子',
        say: '为什么不是正方形？[mir]把墙当成一面镜子，照出另外一半。[full]合起来是 80 米篱笆围一整圈，[sq]这时候最大的才是正方形，20 乘 20。[half]镜子外面这一半，就是 10 乘 20。',
        draw(s) {
          const x = s.num(5);
          const U = 17;
          const M = 312;
          const cx = 360;
          s.at(0);
          const f = farm(s, { cx, top: M, u: U, x: () => x.v, wall: 36 });
          f.all.show(0.4);
          const t0 = s.tex(() => `${r1(x.v)}`, f.left, { dir: 'left', size: 44, c: XC, gap: 14 });
          t0.show(0.4, { delay: 0.6 });
          s.at('mir', 0);
          const glass = s.line([30, M - 1], [706, M - 1], { c: LC, w: 9 });
          f.brick.hide(0.4);
          glass.draw(0.8);
          const W = () => (40 - 2 * x.v) * U;
          const D = () => x.v * U;
          const img = s.rect(() => cx - W() / 2, () => M - D(), W, D, { c: LC, w: 5, fill: 0.16, dash: true });
          img.show(0.6, { delay: 0.8 });
          s.label('镜子', [662, M - 34], { size: 38, c: LC }).show(0.4, { delay: 0.8 });
          const X = 985;
          s.at('full', 0);
          const ring = s.poly([() => [cx - W() / 2, M - D()], () => [cx + W() / 2, M - D()], () => [cx + W() / 2, M + D()], () => [cx - W() / 2, M + D()]], { c: 'ink', w: 7 });
          ring.draw(1.3);
          s.label('一整圈 **80** 米', [X, 130], { size: 54 }).show(0.4, { delay: 0.5 });
          s.at('sq', -0.4);
          x.to(10, 1.8);
          s.at('sq', 1.5);
          s.label('最大：正方形', [X, 240], { size: 50, c: LC }).show(0.4);
          s.tex('20\\times20', [X, 320], { size: 66, c: LC }).show(0.4, { delay: 0.8 });
          s.at('half', 0);
          s.group(img, ring).dim(0.3);
          f.land.pulse(0.6, { by: 1.02 });
          s.label('切下一半', [X, 440], { size: 50, c: SC }).show(0.4);
          s.tex('\\green{10}\\times\\pink{20}=\\gold{200}', [X, 520], { size: 66 }).show(0.4, { delay: 0.8 });
          s.tex(() => `${Math.round(40 - 2 * x.v)}`, f.bottom, { dir: 'down', size: 44, c: WC, gap: 12 }).show(0.4, { delay: 0.8 });
          f.fence.pulse(0.8, { by: 1.03, delay: 1.6 });
        },
      },
      {
        title: '墙只有 16 米',
        say: '可要是这面墙只有 16 米长呢？[try]照原来的围法，沿墙要 20 米，[over]两头都伸出去了，围不住。[lim]沿墙的边不能超过 16，算一算，x 至少得是 12。[q]200 平方米，还拿得到吗？',
        draw(s) {
          const u = 30;
          const f = farm(s, { cx: 420, top: 130, u, x: () => 10, wall: 16 });
          s.at(0);
          f.brick.pop(0.5);
          const w16 = s.label('墙 $16$ 米', [420, 62], { size: 46 });
          w16.show(0.4);
          s.at('try', 0);
          s.group(f.land, f.fence).show(0.5);
          const w20 = s.label('$20$ 米', f.bottom, { dir: 'down', size: 48, c: WC, gap: 14 });
          w20.show(0.4, { delay: 0.8 });
          const d10 = s.label('$10$ 米', f.left, { dir: 'right', size: 48, c: XC, gap: 24 });
          d10.show(0.4, { delay: 0.4 });
          s.at('over', -0.1);
          const gap = [s.line([120, 130], [180, 130], { c: BAD, w: 12 }), s.line([660, 130], [720, 130], { c: BAD, w: 12 })];
          s.group(gap).draw(0.4, { gap: 0.4 });
          s.group(s.label('漏了', [125, 82], { size: 42, c: BAD }), s.label('漏了', [715, 82], { size: 42, c: BAD })).pop(0.4, { gap: 0.4, delay: 0.4 });
          const X = 1000;
          s.at('lim', 0);
          s.tex('\\pink{40-2x}\\le16', [X, 190], { size: 68 }).show(0.4);
          s.at('lim', 2.6);
          s.tex('\\green{x}\\ge12', [X, 300], { size: 78 }).pop(0.5);
          s.at('q', 0.2);
          s.tex('\\gold{200}\\ ?', [X, 450], { size: 96 }).pop(0.5);
        },
        ask: { q: '墙只有 $16$ 米，面积最大能到多少？', options: ['还是 $200$ 平方米', '$x=12$ 时最大，$192$ 平方米', '$x=20$ 时最大'], answer: 1, why: 'x 等于 10 够不着了，能取的里面，12 离它最近。为什么“最近的”就最大？看抛物线。' },
      },
      {
        title: '停在门口',
        say: '在图上，[ban]12 左边全都不许走，顶点就在里面。[walk]从右边出发往左走，一路都是上坡，[stop]走到 12，被拦住了。[best]能到的最高处就在门口：12 乘 16，192 平方米。[miss]坡顶那 200，看得见，够不着。',
        draw(s) {
          const x = s.num(19, { min: 8, max: 19, step: 0.5, label: '往外伸的边 $x$', fmt: (v) => `${r1(v)} 米` });
          const ok = () => r1(x.v) >= 12;
          const f = farm(s, { cx: 322, top: 104, u: 17, x: () => x.v, wall: 16 });
          const g = chart(s, [718, 34, 520, 552]);
          s.at(0);
          g.all.show(0.3);
          const cv = g.curve(S, [0, 20], { c: LC, w: 7 });
          cv.show(0.4);
          f.all.show(0.4);
          s.label('墙 $16$ 米', [322, 40], { size: 40 }).show(0.4);
          s.at('ban', 0);
          const no = g.poly([[0, 0], [12, 0], [12, 232], [0, 232]], { c: BAD, w: 0, fill: 0.2 });
          no.show(0.5);
          const gate = g.line([12, 0], [12, 232], { c: BAD, w: 7 });
          gate.draw(0.7, { delay: 0.3 });
          const top = g.dot([10, 200], { c: 'dim', r: 13 });
          top.pop(0.4, { delay: 1.2 });
          s.at('walk', -0.3);
          const pt = g.dot(() => [x.v, S(x.v)], { c: SC, r: 17 });
          const bar = g.line(() => [x.v, 0], () => [x.v, S(x.v)], { c: SC, w: 9 });
          s.group(bar, pt).show(0.4);
          const val = s.tex(() => (ok()
            ? `\\green{${r1(x.v)}}\\times\\pink{${r1(40 - 2 * r1(x.v))}}=\\gold{${r1(S(r1(x.v)))}}`
            : `\\green{${r1(x.v)}}\\times\\pink{${r1(40 - 2 * r1(x.v))}}`), [322, 525], { size: 60 });
          val.show(0.4);
          const st = s.label(() => (ok() ? '围得住' : `沿墙要 $${r1(40 - 2 * r1(x.v))}$ 米，墙不够长`), [322, 600], { size: 40, c: 'ink' });
          st.show(0.4);
          s.at('walk', 0.1);
          x.to(12, s.span('walk', 'stop') + 0.4, { ease: 'lin' });
          s.at('stop', 0.5);
          gate.pulse(0.7, { by: 2 });
          s.at('best', 0.4);
          g.label('$192$', [12, 192], { dir: 'ur', size: 50, c: SC, gap: 20 }).pop(0.4);
          pt.pulse(0.8, { by: 1.5, delay: 0.5 });
          val.pulse(0.8, { by: 1.12, delay: 1.6 });
          s.at('miss', 0);
          top.pulse(0.8, { by: 1.8 });
          g.label('$200$', [9.4, 200], { dir: 'up', size: 44, c: 'dim', gap: 14 }).show(0.4);
          s.wait(1.5);
          x.to(14, 0.9);
          s.wait(0.9);
          x.to(12, 0.9);
        },
      },
      {
        title: '定价也是围地',
        say: '卖东西也一样。一件进价 40 元，[rec]横着画每件赚多少，竖着画卖出几件，面积就是总利润。[up]定价往上涨，每件赚得多，卖出的却少了，[max]70 元时最大，赚 1800 元。[cap]要是规定不许超过 60 元呢？顶点又够不着了，最多赚 1600 元。',
        draw(s) {
          const p = s.num(50, { min: 50, max: 95, step: 1, label: '定价', fmt: (v) => `${Math.round(v)} 元` });
          const q = () => 200 - 2 * p.v;
          const m = () => p.v - 40;
          const Y = (x) => (x - 40) * (200 - 2 * x);
          const [L, B, kx, ky] = [150, 500, 6.4, 3.5];
          const g = s.plane({ x: [0, 66], y: [0, 2150], box: [742, 34, 500, 552], ticks: false, xstep: 10, ystep: 500 });
          s.at(0);
          const price = s.label(() => `定价 **${Math.round(p.v)}** 元`, [330, 48], { size: 48 });
          price.show(0.4);
          const ax = s.path([[L, 110], [L, B], [560, B]], { c: 'dim', w: 4 });
          ax.draw(0.6);
          s.at('rec', -0.2);
          const box = s.rect(L, () => B - q() * ky, () => m() * kx, () => q() * ky, { c: SC, w: 5, fill: 0.3 });
          const tx = s.label(() => `每件赚 **${Math.round(p.v) - 40}** 元`, () => [Math.max(L + 120, L + (m() * kx) / 2), B], { dir: 'down', size: 42, c: XC, gap: 14 });
          const ty = s.label(() => `**${200 - 2 * Math.round(p.v)}** 件`, () => [L, B - (q() * ky) / 2], { dir: 'left', size: 42, c: WC, gap: 14 });
          tx.show(0.4);
          ty.show(0.4, { delay: 1.4 });
          box.show(0.6, { delay: 1.8 });
          const tot = s.label(() => `总利润 **${(Math.round(p.v) - 40) * (200 - 2 * Math.round(p.v))}** 元`, [330, 600], { size: 46, c: SC });
          tot.show(0.4, { delay: 3 });
          s.at('rec', 2.4);
          g.axes.show(0.5);
          nums(g, [50, 60, 70, 80, 90, 100], [500, 1000, 1500], 40).show(0.5);
          s.group(g.label('元', [66, 0], { dir: 'down', size: 28, c: 'dim', gap: 6 }), g.label('总利润/元', [0, 2150], { dir: 'right', size: 30, c: SC, gap: 14 })).show(0.4);
          const F = (t) => Y(t + 40);
          const pt = g.dot(() => [m(), F(m())], { c: SC, r: 16 });
          pt.show(0.4);
          s.at('up', -0.1);
          const seen = s.num(10);
          const cv = g.param((t) => [t, F(t)], [() => 10 - 10 * clamp((seen.v - 45) / 5), () => Math.max(10.01, seen.v)], { c: LC, w: 7 });
          cv.show(0.1);
          const d = s.span('up', 'max') - 0.5;
          p.to(90, d, { ease: 'lin' });
          seen.to(50, d, { ease: 'lin' });
          s.at('max', -0.4);
          seen.to(60, 0.4);
          p.to(70, 1.1);
          s.at('max', 0.9);
          const top = g.label('$1800$', [30, 1800], { dir: 'up', size: 42, c: SC, gap: 16 });
          top.show(0.4);
          s.at('cap', 0);
          const no = g.poly([[20, 0], [64, 0], [64, 2100], [20, 2100]], { c: BAD, w: 0, fill: 0.18 });
          const gate = g.line([20, 0], [20, 2100], { c: BAD, w: 7 });
          no.show(0.5);
          gate.draw(0.7);
          s.at('cap', 1.6);
          p.to(60, 1.4);
          g.label('$1600$', [20, 1600], { dir: 'left', size: 42, c: SC, gap: 24 }).show(0.4, { delay: 1.6 });
          tot.pulse(0.8, { by: 1.12, delay: 3 });
          pt.pulse(0.8, { by: 1.5, delay: 4 });
        },
      },
      {
        title: '两步走',
        say: '求“最大是多少”，分两步：[one]先找顶点，[two]再看顶点够不够得着。[l]墙够长，够得着，最大就在顶点，10 乘 20；[r]墙只有 16 米，够不着，就停在离它最近的门口，12 乘 16。',
        draw(s) {
          const mini = (l, lim) => {
            const g = s.plane({ x: [0, 21], y: [0, 225], box: [l, 40, 440, 230], ticks: false, grid: false });
            const cv = g.curve(S, [0, 20], { c: 'dim', w: 5 });
            const on = g.curve(S, [lim, 20], { c: LC, w: 9 });
            const no = g.poly([[0, 0], [lim, 0], [lim, 222], [0, 222]], { c: BAD, w: 0, fill: 0.2 });
            const gate = g.line([lim, 0], [lim, 222], { c: BAD, w: 6 });
            const top = g.dot([10, 200], { c: SC, r: 15 });
            return { g, cv, on, no, gate, top };
          };
          const A = mini(100, 0.01);
          const B = mini(740, 12);
          s.at(0);
          s.group(A.g.axes, A.cv, B.g.axes, B.cv).show(0.4);
          s.at('one', 0);
          s.group(A.top, B.top).pop(0.5, { gap: 0.4 });
          s.at('two', 0);
          A.on.draw(0.9);
          s.group(B.no, B.gate).show(0.4, { delay: 0.6 });
          B.on.draw(0.8, { delay: 0.8 });
          const xa = s.num(4);
          const xb = s.num(18);
          const fa = farm(s, { cx: 320, top: 350, u: 14, x: () => xa.v, wall: 38 });
          const fb = farm(s, { cx: 960, top: 350, u: 14, x: () => xb.v, wall: 16 });
          s.at('l', -0.5);
          fa.all.show(0.4);
          xa.to(10, 1.8, { delay: 0.4 });
          s.at('l', 1.6);
          A.top.pulse(0.8, { by: 1.7 });
          s.at('l', 2.6);
          s.tex('\\green{10}\\times\\pink{20}=\\gold{200}', [320, 580], { size: 54 }).show(0.4);
          s.at('r', -0.3);
          B.top.color('dim', 0.3);
          fb.all.show(0.4);
          xb.to(12, 2.4, { delay: 0.4 });
          const go = B.g.dot(() => [xb.v, S(xb.v)], { c: SC, r: 15 });
          go.show(0.3);
          s.at('r', 2.4);
          B.gate.pulse(0.7, { by: 1.9 });
          s.at('r', 4);
          s.tex('\\green{12}\\times\\pink{16}=\\gold{192}', [960, 580], { size: 54 }).show(0.4);
          go.pulse(0.9, { by: 1.7, delay: 0.6 });
          fb.fence.pulse(0.9, { by: 1.04, delay: 1.7 });
        },
      },
    ],
  };
};
