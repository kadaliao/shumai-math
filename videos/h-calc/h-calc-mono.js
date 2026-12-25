// 导数与单调性
// 核心画面：过山车沿着轨道跑，车身的倾斜记到下面成了坡度曲线；坡度在 0 上面车就爬升，掉到 0 下面车就俯冲
export default ({ PI, range, clamp }) => {
  const UP = 'green'; // 坡度为正、上升
  const DOWN = 'pink'; // 坡度为负、下降
  const CAR = 'gold';
  const num = (v, d = 2) => String(+v.toFixed(d) || 0);

  /** 贴着轨道的过山车。g 坐标系，f 轨道，df 坡度，x 当前位置 */
  const coaster = (s, g, f, df, x, k = 1) => s.custom((ctx, { c }) => {
    const u = x();
    const [px, py] = g.P([u, f(u)]);
    ctx.translate(px, py);
    ctx.rotate(-Math.atan2(df(u) * g.uy, g.u));
    ctx.scale(k, k);
    ctx.fillStyle = 'rgb(16,20,44)';
    ctx.beginPath();
    ctx.moveTo(-46, -14);
    ctx.lineTo(-50, -48);
    ctx.lineTo(-36, -48);
    ctx.lineTo(-32, -34);
    ctx.lineTo(30, -34);
    ctx.quadraticCurveTo(52, -32, 54, -14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c(CAR, 0.45);
    ctx.fill();
    ctx.strokeStyle = c(CAR);
    ctx.lineWidth = 4.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();
    // 坐在车里的人
    for (const [a, h] of [[-16, 0], [12, 0]]) {
      ctx.beginPath();
      ctx.moveTo(a, -36 - h);
      ctx.lineTo(a, -52 - h);
      ctx.moveTo(a, -47);
      ctx.lineTo(a + 13, -60);
      ctx.strokeStyle = c('ink');
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(a, -62, 9, 0, 7);
      ctx.fillStyle = c('ink');
      ctx.fill();
    }
    for (const a of [-28, 32]) {
      ctx.beginPath();
      ctx.arc(a, -9, 9, 0, 7);
      ctx.fillStyle = 'rgb(16,20,44)';
      ctx.fill();
      ctx.strokeStyle = c(CAR);
      ctx.lineWidth = 4;
      ctx.stroke();
    }
  }, { c: CAR });

  /** 带枕木和支架的轨道，按坡度的正负上色；seg(u) 给出颜色，to 是画到哪里 */
  const track = (s, g, f, dom, { to = () => dom[1], tint = null, legs = true, base = null } = {}) => s.custom((ctx, { c, p }) => {
    const [a, b] = dom;
    const end = Math.min(b, to());
    const floor = g.P([a, base ?? g.y[0]])[1];
    if (legs) {
      ctx.strokeStyle = c('faint', 0.55);
      ctx.lineWidth = 2.5;
      for (let u = a; u <= end + 1e-9; u += (b - a) / 26) {
        const [x, y] = g.P([u, f(u)]);
        if (y > floor) continue;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, floor);
        ctx.stroke();
      }
    }
    const N = 240;
    ctx.lineCap = 'round';
    for (let i = 0; i < N; i++) {
      const u = a + ((b - a) * i) / N;
      if (u >= end || i / N > p) break;
      const v = Math.min(end, u + (b - a) / N);
      const col = tint ? tint((u + v) / 2) : 'dim';
      const [x0, y0] = g.P([u, f(u)]);
      const [x1, y1] = g.P([v, f(v)]);
      for (const [w, al] of [[20, 0.13], [7, 1]]) {
        ctx.strokeStyle = c(col, al);
        ctx.lineWidth = w;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
    }
  });

  /** 坡度曲线：0 上面染绿，0 下面染粉 */
  const slope = (s, h, df, dom, to) => s.custom((ctx, { c }) => {
    const [a, b] = dom;
    const N = 260;
    const y0 = h.P([0, 0])[1];
    const [L, T, w, hh] = h.box;
    ctx.beginPath();
    ctx.rect(L, T, w, hh);
    ctx.clip();
    for (let i = 0; i < N; i++) {
      const u = a + ((b - a) * i) / N;
      const v = u + (b - a) / N;
      if (v > to() + 1e-9) break;
      const col = df((u + v) / 2) >= 0 ? UP : DOWN;
      const [x0, p0] = h.P([u, df(u)]);
      const [x1, p1] = h.P([v, df(v)]);
      ctx.fillStyle = c(col, 0.22);
      ctx.fillRect(x0, Math.min(y0, (p0 + p1) / 2), x1 - x0 + 0.6, Math.abs(y0 - (p0 + p1) / 2));
      ctx.strokeStyle = c(col);
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, p0);
      ctx.lineTo(x1, p1);
      ctx.stroke();
    }
  });

  const f = (x) => x ** 3 - 3 * x;
  const df = (x) => 3 * x * x - 3;
  const sign = (d) => (u) => (d(u) >= 0 ? UP : DOWN);

  return {
    scenes: [
      {
        title: '闭着眼坐过山车',
        say: '闭着眼睛坐过山车，你也知道车在升还是在降。[tilt]后背贴紧椅背，车头朝上，在爬坡；[down]身子往前栽，车头朝下，在俯冲。[hide]你没看见轨道，只感觉到了一样东西：[k]脚下这一点的坡度。坡度，就是上一节的导数。',
        draw(s) {
          const g = s.plane({ x: [-2.3, 2.3], y: [-3.4, 3.6], box: [60, 40, 1160, 580], axes: false, equal: false });
          const x = s.num(-2.1);
          s.at(0);
          const tr = track(s, g, f, [-2.15, 2.15]);
          tr.show(0.4, { o: 0.16 });
          const me = coaster(s, g, f, df, () => x.v, 1.25);
          me.show(0.3);
          // 一根标着车身方向的箭
          const dir = () => {
            const u = x.v;
            const a = Math.atan2(df(u) * g.uy, g.u);
            const [px, py] = g.P([u, f(u)]);
            return [[px, py], [px + 170 * Math.cos(a), py - 170 * Math.sin(a)]];
          };
          const ar = s.arrow(() => dir()[0], () => dir()[1], { c: 'ink', w: 6 });
          s.at(0.4);
          x.to(-1.75, Math.max(1.2, s.marks.tilt - 0.6), { ease: 'lin' });
          s.at('tilt');
          ar.show(0.4);
          x.to(-1.05, Math.max(1.6, s.span('tilt', 'down') - 0.2), { ease: 'lin' });
          const t1 = s.label('车头朝上：升', [820, 80], { size: 52, c: UP });
          t1.show(0.4);
          ar.color(UP);
          s.at('down', -0.2);
          x.to(0.5, Math.max(2, s.span('down', 'hide') - 0.1), { ease: 'lin' });
          t1.hide(0.3);
          ar.color(DOWN, 0.4);
          const t2 = s.label('车头朝下：降', [820, 80], { size: 52, c: DOWN });
          t2.show(0.4, { delay: 0.2 });
          s.at('hide');
          t2.hide(0.3);
          tr.hide(0.8);
          x.to(0.75, 1.6, { ease: 'lin' });
          s.at('k');
          tr.show(0.8);
          const kk = s.label(() => `坡度 $=f'(x)=${num(df(x.v), 1)}$`, [820, 80], { size: 56 });
          kk.show(0.4);
          x.to(1.9, Math.max(3, s.span('k', 'end')), { ease: 'io' });
          ar.color('ink', 0.3);
        },
        ask: { q: '一路记下坡度。坡度从正数变成负数的那一刻，车在哪里？', options: ['山顶上', '山谷里', '半山腰，冲得最快的地方'], answer: 0, why: '先上坡，再下坡，中间那一下只能是山顶。下面把坡度一点一点记下来看看。' },
      },
      {
        title: '把坡度记下来',
        say: '上面是轨道，[rec]下面每走一步，记一次坡度。[a]爬坡时坡度在 0 的上面；[b]到了山顶，车身放平，坡度正好是 0；[c]往下冲，坡度掉到 0 下面；[d]谷底又是 0；[e]再爬升，又回到上面。[rule]所以看下面就知道上面：导数大于 0 的地方，函数递增；小于 0 的地方，递减。',
        draw(s) {
          const D = [-2.15, 2.15];
          const g = s.plane({ x: [-2.4, 2.4], y: [-3.3, 3.6], box: [80, 14, 800, 320], ticks: false, grid: false });
          const h = s.plane({ x: [-2.4, 2.4], y: [-4, 10], box: [80, 350, 800, 270], xstep: 1, ystep: 3, size: 26 });
          const x = s.num(-2, { min: -2, max: 2, step: 0.01, label: '车的位置 $x$', fmt: (v) => v.toFixed(2) });
          const far = s.num(-2.15);
          s.at(0);
          g.show(0.4);
          const T = track(s, g, f, D, { tint: (u) => (u < Math.max(far.v, -2.14) ? sign(df)(u) : 'faint') });
          T.show(0.4);
          s.label('$f(x)=x^3-3x$', [1080, 60], { size: 44 }).show(0.4);
          s.at('rec', -0.6);
          h.show(0.5);
          s.label("$f'(x)=3x^2-3$", [1080, 400], { size: 44 }).show(0.4);
          slope(s, h, df, D, () => far.v).show(0.3);
          s.line(() => g.P([x.v, f(x.v)]), () => h.P([x.v, df(x.v)]), { c: 'dim', w: 3, dash: true }).show(0.4);
          h.dot(() => [x.v, df(x.v)], { c: 'ink', r: 11 }).show(0.4);
          coaster(s, g, f, df, () => x.v, 0.8).show(0.4);
          const val = s.label(() => {
            const v = df(x.v);
            const w = Math.abs(v) < 0.05 ? '平' : v > 0 ? '升' : '降';
            return `$${num(v, 1)}$　${w}`;
          }, [1080, 490], { size: 64 });
          s.at('a', -0.3);
          val.show(0.4);
          const go = (m, v, next, slow = 0.35) => {
            s.at(m, -0.2);
            const d = Math.max(1.1, s.span(m, next) - slow);
            x.to(v, d);
            far.to(v, d);
          };
          s.at('rec');
          x.to(-1.6, Math.max(1, s.span('rec', 'a') - 0.3));
          far.to(-1.6, Math.max(1, s.span('rec', 'a') - 0.3));
          go('a', -1.2, 'b');
          go('b', -1, 'c', 1.4);
          s.at('b', 1);
          g.dot([-1, 2], { c: 'ink', r: 11 }).pop(0.4);
          h.dot([-1, 0], { c: 'ink', r: 11 }).pop(0.4);
          go('c', 0.6, 'd');
          go('d', 1, 'e', 0.8);
          s.at('d', 0.7);
          g.dot([1, -2], { c: 'ink', r: 11 }).pop(0.4);
          h.dot([1, 0], { c: 'ink', r: 11 }).pop(0.4);
          go('e', 2, 'rule', 0.3);
          far.to(2.15, 0.4);
          s.at('rule', 0.4);
          s.label("$f'>0$，递增", [1080, 170], { size: 46, c: UP }).show(0.4, { delay: 1.4 });
          s.label("$f'<0$，递减", [1080, 245], { size: 46, c: DOWN }).show(0.4, { delay: 3.4 });
          x.to(-1.5, 1.6);
          x.to(0, 1.8, { delay: 2.6 });
        },
      },
      {
        title: '先有坡度，后有轨道',
        say: '反过来用，才是它的本事。[f]这个三次函数，图象我们没见过。求导，再分解因式，[root]坡度在负 1 和 3 这两处等于 0，[seg]把数轴切成三段。[test]每段随便试一个数：正、负、正。[draw]于是轨道自己就长出来了：升，降，再升。',
        draw(s) {
          const F = (x) => x ** 3 - 3 * x * x - 9 * x + 1;
          const dF = (x) => 3 * (x + 1) * (x - 3);
          const g = s.plane({ x: [-3.4, 5.4], y: [-32, 14], box: [70, 150, 660, 330], axes: false, equal: false });
          const nl = s.numline({ x: [-3.4, 5.4], at: [70, 540, 660], step: 1, size: 28 });
          s.at(0.2);
          const q = s.label('?', [400, 310], { size: 190, c: 'dim' });
          q.show(0.5);
          q.pulse(0.9, { by: 1.2, delay: 1.2 });
          // 只知道坡度时，每个点上能画的就是一小截方向
          const bit = (x, L, c, kind = 'line') => {
            const [u, v] = g.P([x, F(x)]);
            const [u1, v1] = g.P([x + 1, F(x) + dF(x)]);
            const k = L / Math.hypot(u1 - u, v1 - v);
            return s[kind]([u - (u1 - u) * k, v - (v1 - v) * k], [u + (u1 - u) * k, v + (v1 - v) * k], { c, w: 8 });
          };
          s.at('f');
          s.label('$f(x)=x^3-3x^2-9x+1$', [640, 56], { size: 48 }).show(0.4);
          s.at('f', 2.4);
          const d = s.tex("f'(x)=3(x+1)(x-3)", [1000, 180], { size: 46 });
          d.write(1);
          s.at('root', -0.5);
          nl.show(0.4);
          s.at('root', 0.4);
          const r1 = nl.dot(-1, { c: 'ink', r: 13 });
          const r2 = nl.dot(3, { c: 'ink', r: 13 });
          r1.pop(0.4);
          r2.pop(0.4, { delay: 0.9 });
          q.hide(0.4);
          const flat = [bit(-1, 48, 'ink'), bit(3, 48, 'ink')];
          s.group(flat).draw(0.5, { gap: 0.9, delay: 0.3 });
          s.at('seg');
          const segs = [[-3.35, -1.12, UP, '-2', -2], [-0.88, 2.88, DOWN, '0', 0], [3.12, 5.3, UP, '4', 4]];
          const bars = segs.map(([a, b, c]) => s.line([nl.P(a)[0], 540], [nl.P(b)[0], 540], { c: 'ink', w: 12 }));
          s.group(bars).draw(0.4, { gap: 0.3 });
          s.at('test');
          const step = Math.max(0.6, (s.span('test', 'draw') - 1.5) / 3);
          s.wait(0.5);
          segs.forEach(([a, b, c, t, v], i) => {
            s.label(`$f'(${t})=${dF(v)}$`, [1000, 290 + i * 76], { size: 44, c }).show(0.4, { delay: i * step });
            bars[i].color(c, 0.4, { delay: i * step + 0.2 });
            bit(v, 46, c, 'arrow').draw(0.5, { delay: i * step + 0.3 });
            s.label(dF(v) > 0 ? '$+$' : '$-$', [(nl.P(a)[0] + nl.P(b)[0]) / 2, 512], { size: 54, c, dir: 'up', gap: 0 }).pop(0.4, { delay: i * step + 0.2 });
          });
          s.at('draw', -0.3);
          const x = s.num(-2.7);
          track(s, g, F, [-2.7, 5.15], { to: () => x.v, tint: sign(dF), legs: false }).show(0.2);
          s.group(s.line([nl.P(-1)[0], 528], () => g.P([-1, F(-1)]), { c: 'dim', w: 2.5, dash: true }), s.line([nl.P(3)[0], 528], () => g.P([3, F(3)]), { c: 'dim', w: 2.5, dash: true })).show(0.4);
          coaster(s, g, F, dF, () => x.v, 0.7).show(0.3);
          const T = Math.max(4.2, s.span('draw', 'end'));
          x.to(5.1, T, { ease: 'lin' });
          s.at('end', 0.2);
        },
        ask: { q: '坡度等于 0 的地方，车一定会掉头，从升变成降吗？', options: ['一定，不是山顶就是谷底', '不一定，可能只是平一下，接着升'], answer: 1, why: '真有这样的轨道，而且你很熟：$y=x^3$。下面把它找出来。' },
      },
      {
        title: '平一下，接着升',
        say: '看{$x^3$|x 的三次方}。[zero]走到 0，坡度也是 0，[on]可是车只平了一下，继续往上。因为坡度碰到 0，并没有掉到 0 下面。[a]给它减掉 a 乘 x 试试：[pos]a 比 0 大，坡度曲线往下沉，有一段掉到了 0 下面，轨道就塌出一个坑。[cond]所以已知函数递增，条件要写导数大于等于 0，别丢了等号。',
        draw(s) {
          const a = s.num(0, { min: -1, max: 3, step: 0.05, label: '$a$', fmt: (v) => num(v) });
          const F = (x) => x ** 3 - a.v * x;
          const dF = (x) => 3 * x * x - a.v;
          const D = [-1.55, 1.55];
          const co = () => (Math.abs(Math.abs(a.v) - 1) < 0.001 ? '' : num(Math.abs(a.v)));
          const g = s.plane({ x: [-1.9, 1.9], y: [-5.4, 6.4], box: [70, 14, 760, 385], ticks: false, grid: false });
          const h = s.plane({ x: [-1.9, 1.9], y: [-3.6, 9], box: [70, 410, 760, 215], ticks: false, grid: false });
          s.at(0);
          g.show(0.3);
          h.show(0.3);
          track(s, g, F, D, { legs: false, tint: (u) => sign(dF)(u) }).show(0.4);
          slope(s, h, dF, D, () => 9).show(0.4);
          s.label(() => (Math.abs(a.v) < 0.026 ? '$f(x)=x^3$' : `$f(x)=x^3${a.v > 0 ? '-' : '+'}${co()}x$`), [1050, 70], { size: 48 }).show(0.4);
          s.label(() => (Math.abs(a.v) < 0.026 ? "$f'(x)=3x^2$" : `$f'(x)=3x^2${a.v > 0 ? '-' : '+'}${num(Math.abs(a.v))}$`), [1050, 440], { size: 48 }).show(0.4);
          const x = s.num(-1.5);
          const me = coaster(s, g, F, dF, () => x.v, 0.75);
          me.show(0.3);
          s.line(() => g.P([x.v, F(x.v)]), () => h.P([x.v, dF(x.v)]), { c: 'dim', w: 3, dash: true }).show(0.3);
          h.dot(() => [x.v, dF(x.v)], { c: 'ink', r: 10 }).show(0.3);
          s.at(0.4);
          x.to(0, Math.max(1.6, s.marks.zero + 0.3));
          s.at('zero', 0.5);
          const z = h.dot([0, 0], { c: 'orange', r: 13 });
          z.pop(0.4);
          z.pulse(0.9, { by: 1.8, delay: 0.4 });
          s.at('on', 0.4);
          x.to(1.5, 2.2);
          z.hide(0.3, { delay: 3.4 });
          const st = s.label(() => (a.v > 0.026 ? '不单调' : '一直递增'), [1050, 160], { size: 58, c: 'ink' });
          st.show(0.4, { delay: 1.4 });
          s.at('a', 0.4);
          x.to(-1.5, 1);
          s.at('pos', -0.2);
          a.to(3, 2.4);
          x.to(1.5, 4, { delay: 2.5, ease: 'lin' });
          s.at('cond', -0.2);
          s.label(() => (a.v > 0.026 ? "有一段 $\\pink{f'(x)<0}$" : "$\\green{f'(x)\\ge 0}$"), [1050, 545], { size: 56 }).show(0.4, { delay: 0.6 });
          a.to(0, 1.6, { delay: 1.2 });
          s.at('cond', 3.6);
          x.to(-1.4, 1.2);
          x.to(1.4, 2.4, { delay: 1.3 });
        },
      },
      {
        title: '断开的轨道',
        say: '最后一个坑：{$\\frac1x$|x 分之一}。它的导数处处小于 0，[left]左边一段一直下降，[right]右边一段也一直下降。[jump]能说它在整个定义域上递减吗？[cmp]看负 1 和 1：越往右，函数值反倒从负 1 跳到 1。[gap]轨道在 0 这里断了，车过不去，两段只能分开说，用“和”，不能用并集。[end2]先看定义域，再看坡度，升降就清楚了。',
        draw(s) {
          const F = (x) => 1 / x;
          const dF = (x) => -1 / (x * x);
          const g = s.plane({ x: [-4, 4], y: [-3.4, 3.4], box: [60, 20, 860, 605], xstep: 1, ystep: 1 });
          s.at(0);
          g.show(0.4);
          s.label("$f'(x)=-\\dfrac{1}{x^2}<0$", [1096, 110], { size: 38, c: DOWN }).show(0.4, { delay: 1 });
          const A = track(s, g, F, [-3.9, -0.302], { legs: false, tint: () => DOWN });
          const B = track(s, g, F, [0.302, 3.9], { legs: false, tint: () => DOWN });
          A.draw(1);
          B.draw(1, { delay: 0.6 });
          const x = s.num(-3.6);
          s.at('left', -0.3);
          const me = coaster(s, g, F, dF, () => x.v, 0.7);
          me.show(0.3);
          x.to(-0.34, Math.max(2, s.span('left', 'right') - 0.4), { ease: 'in' });
          s.at('right', -0.3);
          me.hide(0.2);
          x.to(0.34, 0, { delay: 0.3 });
          me.show(0.2, { delay: 0.4 });
          x.to(3.4, Math.max(2, s.span('right', 'jump') - 0.6), { delay: 0.6, ease: 'out' });
          s.at('jump', 0.4);
          const q = s.label('整个递减？', [1105, 240], { size: 44, c: 'gold' });
          q.pop(0.5);
          s.at('cmp', 0.2);
          me.hide(0.3);
          const p1 = g.dot([-1, -1], { c: 'ink', r: 13 });
          p1.pop(0.4);
          g.label('$(-1,-1)$', [-1, -1], { dir: 'dl', size: 36 }).show(0.3);
          const p2 = g.dot([1, 1], { c: 'ink', r: 13 });
          s.at('cmp', 1.5);
          p2.pop(0.4);
          g.label('$(1,1)$', [1, 1], { dir: 'ur', size: 36 }).show(0.3);
          const jump = g.arrow([-0.93, -0.93], [0.93, 0.93], { c: 'orange', w: 6 });
          jump.draw(1, { delay: 0.3 });
          s.at('gap', -0.1);
          const wall = g.line([0, -3.4], [0, 3.4], { c: 'orange', w: 7, dash: true });
          wall.draw(0.8);
          q.hide(0.3);
          s.label('$(-\\infty,0)$', [1105, 260], { size: 46, c: DOWN }).show(0.4, { delay: 2 });
          const and = s.label('**和**', [1105, 335], { size: 50, c: 'gold' });
          and.pop(0.4, { delay: 2.8 });
          s.label('$(0,+\\infty)$', [1105, 410], { size: 46, c: DOWN }).show(0.4, { delay: 2.4 });
          const no = s.label('不写 $\\cup$', [1105, 510], { size: 44, c: 'orange' });
          no.show(0.4, { delay: 3.8 });
          s.at('end2');
          wall.pulse(0.9, { by: 1.6 });
          s.at('end2', 1.6);
          x.to(0.34, 0);
          me.show(0.3);
          x.to(3.3, 2.6, { ease: 'out', delay: 0.2 });
        },
      },
    ],
  };
};
