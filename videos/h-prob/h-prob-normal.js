// 正态分布
// 核心画面：一万颗小球穿过钉板，单看一颗全凭运气，合在一起总堆成同一口钟；再拖动平均数和标准差，看钟平移、变胖变瘦，面积始终是 1
export default ({ range, lerp, clamp, rnd, PI }) => {
  const pdf = (x, m = 0, s = 1) => Math.exp(-(((x - m) / s) ** 2) / 2) / (s * Math.sqrt(2 * PI));
  /** 中间 ±k 个标准差盖住的面积，梯形法直接积 */
  const cover = (k) => {
    const n = 400;
    let t = 0;
    for (let i = 0; i < n; i++) t += pdf(-k + ((i + 0.5) * 2 * k) / n);
    return (t * 2 * k) / n;
  };
  const pc = (v) => `${(v * 100).toFixed(2)}%`;

  // 钉板：12 排钉子，13 个格子
  const ROWS = 12;
  const DX = 54;
  const DY = 24;
  const TOP = 52;
  const MID = 640;
  const FLOOR = 615;
  const pegs = (s) => s.custom((ctx, { p, c }) => {
    ctx.fillStyle = c('dim', 0.9);
    for (let r = 0; r < ROWS; r++) {
      if (p * ROWS < r) break;
      for (let k = 0; k <= r; k++) {
        ctx.beginPath();
        ctx.arc(MID + (k - r / 2) * DX, TOP + r * DY + 12, 4.5, 0, 7);
        ctx.fill();
      }
    }
    ctx.strokeStyle = c('dim', 0.6);
    ctx.lineWidth = 3;
    for (let k = 0; k <= 13; k++) {
      const x = MID + (k - 6.5) * DX;
      ctx.beginPath();
      ctx.moveTo(x, FLOOR);
      ctx.lineTo(x, FLOOR - 250 * clamp(p * 2 - 1));
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(MID - 6.5 * DX, FLOOR);
    ctx.lineTo(MID + 6.5 * DX, FLOOR);
    ctx.stroke();
  });
  /** 一颗球走到第 u 排（0 到 12，再往后是落进格子）时在哪 */
  const along = (path, u, floor = FLOOR - 12) => {
    let x = MID;
    const r = Math.min(ROWS, Math.floor(u));
    for (let i = 0; i < r; i++) x += (path[i] ? 0.5 : -0.5) * DX;
    if (r === ROWS) return [x, Math.min(floor, TOP + ROWS * DY - 6 + (u - ROWS) ** 2 * 60 + (u - ROWS) * 40)];
    const f = u - r;
    return [x + (path[r] ? 0.5 : -0.5) * DX * f, TOP + r * DY - 2 + DY * f - 26 * f * (1 - f)];
  };

  return {
    scenes: [
      {
        title: '一颗小球',
        say: '一颗小球，从钉板顶上掉下来。[one]每碰到一颗钉子，往左还是往右，全凭运气。[two]再放一颗，换了个地方。[three]再来一颗，又不一样。单看一颗，说不准。[q]可要是放一万颗，会堆成什么样？',
        draw(s) {
          const board = pegs(s);
          s.at(0.1).group(board).draw(1.4);
          const drop = (name, off, path, d, col) => {
            const u = s.num(0);
            const trail = s.custom((ctx, { c }) => {
              ctx.strokeStyle = c(col, 0.55);
              ctx.lineWidth = 4;
              ctx.lineJoin = 'round';
              ctx.beginPath();
              for (let v = 0; v <= u.v; v += 0.125) ctx.lineTo(...along(path, v));
              ctx.stroke();
              const [x, y] = along(path, u.v);
              ctx.fillStyle = c(col);
              ctx.beginPath();
              ctx.arc(x, y, 12, 0, 7);
              ctx.fill();
            });
            s.at(name, off).group(trail).show(0.1);
            u.to(16, d, { ease: 'lin' });
            return trail;
          };
          const a = drop('one', -0.6, [1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0], 4.6, 'gold');
          const b = drop('two', 0, [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0], 2.6, 'blue');
          const c = drop('three', 0, [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1], 2.4, 'pink');
          s.at('q', -0.4);
          s.group(a, b, c).pulse(0.4, { by: 1.05, gap: 0.2 });
          s.label('10000 颗', [1130, 160], { size: 58, c: 'gold', weight: 700 }).pop(0.4, { delay: 0.7 });
          s.group(range(13).map((k) => s.label('?', [MID + (k - 6) * DX, FLOOR - 70], { size: 44, c: 'gold' }))).pop(0.3, { gap: 0.07, delay: 1.6 });
        },
        ask: { q: '一万颗小球穿过钉板，落进底下的 13 个格子，会堆成什么样？', options: ['差不多一样高，平平一片', '中间高，两边低', '每次形状都不一样，没个准'], answer: 1, why: '别急着信，放下去看看。' },
      },
      {
        title: '放一万颗',
        say: '放！开头东一颗，西一颗，看不出名堂。慢慢越堆越多，[bell]中间高，两边低，像一口钟！[why]为什么？想掉到最边上，得连着 12 次都拐向同一边，[p1]4096 条路里只有 1 条；[p2]落到正中间的，有 924 条。[name]许多小小的运气加在一起，就堆成了正态分布。',
        draw(s) {
          const R = rnd(12);
          const N = 10000;
          const paths = range(420).map(() => range(ROWS).map(() => (R() < 0.5 ? 1 : 0)));
          const cum = [Array(13).fill(0)];
          const cnt = Array(13).fill(0);
          for (let i = 0; i < N; i++) {
            let k = 0;
            if (i < 420) k = paths[i].reduce((a, b) => a + b, 0);
            else for (let j = 0; j < ROWS; j++) k += R() < 0.5 ? 1 : 0;
            cnt[k]++;
            if (i % 50 === 49) cum.push([...cnt]);
          }
          const H = 0.1;
          const board = pegs(s);
          s.at(0).group(board).show(0.2);
          const run = s.marks.why - 0.6;
          const n = s.num(0);
          const flow = s.num(0);
          const piles = s.custom((ctx, { c }) => {
            const q = n.v / 50;
            const i = Math.min(cum.length - 1, Math.floor(q));
            const j = Math.min(cum.length - 1, i + 1);
            for (let k = 0; k < 13; k++) {
              const h = lerp(cum[i][k], cum[j][k], q - i) * H;
              ctx.fillStyle = c('gold', 0.65);
              ctx.fillRect(MID + (k - 6.5) * DX + 3, FLOOR - h, DX - 6, h);
            }
          });
          const balls = s.custom((ctx, { c }) => {
            ctx.fillStyle = c('gold');
            for (let i = 0; i < 420; i++) {
              const u = (flow.v - i * 0.02) * 9;
              if (u < 0 || u > 15.5 || i * 0.02 > run - 0.3) continue;
              const [x, y] = along(paths[i], u);
              ctx.beginPath();
              ctx.arc(x, y, 5.5, 0, 7);
              ctx.fill();
            }
          });
          s.at(0.1).group(piles, balls).show(0.1);
          flow.to(run + 2, run + 2, { ease: 'lin' });
          s.at(1.4);
          n.to(150, 1.6, { ease: 'lin' });
          n.to(N, run - 2.2, { ease: 'io', delay: 1.6 });
          s.label(() => `${Math.round(n.v)} 颗`, [1130, 160], { size: 58, c: 'gold', weight: 700 }).show(0.3);
          const bell = s.path(() => range(121).map((i) => {
            const x = -6.4 + (i / 120) * 12.8;
            return [MID + x * DX, FLOOR - N * pdf(x, 0, Math.sqrt(3)) * H];
          }), { c: 'blue', w: 7 });
          s.at('bell', 0.6).group(bell).draw(1.4);
          s.at('why', 0.4).group(piles, bell).dim(0.35, 0.5);
          const edge = range(12).map(() => 0);
          const mid = [1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1];
          const go = (path, col, off, d) => {
            const u = s.num(0);
            const t = s.custom((ctx, { c }) => {
              ctx.strokeStyle = c(col);
              ctx.lineWidth = 6;
              ctx.lineJoin = 'round';
              ctx.beginPath();
              for (let v = 0; v <= u.v; v += 0.125) ctx.lineTo(...along(path, v));
              ctx.stroke();
            });
            t.show(0.1, { delay: off });
            u.to(15, d, { ease: 'lin', delay: off });
            return t;
          };
          s.at('why', 1.6);
          go(edge, 'pink', 0, 1.8);
          s.at('p1', 0.4);
          s.label('1 条', [190, 420], { size: 56, c: 'pink', weight: 700 }).pop(0.4);
          s.at('p2', -0.3);
          const Q = rnd(5);
          range(7).forEach((i) => {
            const p = i ? [...mid].map((v) => [v, Q()]).sort((a, b) => a[1] - b[1]).map((v) => v[0]) : mid;
            go(p, 'green', i * 0.22, 0.9);
          });
          s.label('924 条', [1100, 420], { size: 56, c: 'green', weight: 700 }).pop(0.4, { delay: 1 });
          s.at('name', 0.2).group(piles, bell).dim(1, 0.5);
          bell.pulse(0.9, { by: 1.5, delay: 1.4 });
          s.label('正态分布', [190, 160], { size: 60, c: 'blue', weight: 700 }).pop(0.4, { delay: 2.4 });
        },
      },
      {
        title: '两个数管一口钟',
        say: '画出这口钟，只要两个数。[mu]{$\\mu$|谬}是平均数，管它站在哪儿：往右挪，样子不变。[sig]{$\\sigma$|西格马}是标准差，管胖瘦：[small]小了，又瘦又高；[big]大了，又矮又胖。[area]不管怎么变，底下的面积总是 1，瘦了就得长高。[pit]当心，括号里第二个数是方差，{$\\sigma^2$|西格马的平方}。',
        draw(s) {
          const sig = s.num(10, { min: 5, max: 20, step: 1, label: '标准差 σ', fmt: (v) => String(Math.round(v)) });
          const mu = s.num(100);
          const p = s.plane({ x: [30, 170], y: [0, 0.09], box: [90, 130, 1100, 430], axes: false, equal: false });
          const base = p.line([30, 0], [170, 0], { c: 'dim', w: 3, glow: 0 });
          s.at(0.1).group(base).draw(0.5);
          s.group([40, 60, 80, 100, 120, 140, 160].map((x) => p.label(String(x), () => [x, -0.0075], { size: 32, c: 'dim' }))).show(0.3, { gap: 0.05 });
          const f = (x) => pdf(x, mu.v, sig.v);
          const area = p.area(f, [30, 170], { c: 'blue', fill: 0.25 });
          const bell = p.curve(f, [30, 170], { c: 'blue', w: 7 });
          s.at(0.4).group(bell).draw(1.2);
          area.show(0.6, { delay: 0.8 });
          s.at('mu', -0.4);
          const m = p.line(() => [mu.v, 0], () => [mu.v, f(mu.v)], { c: 'gold', w: 4, dash: [10, 8] });
          m.draw(0.5);
          const ml = p.label('$\\mu$', () => [mu.v, f(mu.v) + 0.006], { size: 50, c: 'gold' });
          ml.show(0.3);
          s.at('mu', 2.2);
          mu.to(125, 1.4);
          mu.to(100, 1.2, { delay: 1.9 });
          s.at('sig', 0.2);
          const arm = p.arrow(() => [mu.v, f(mu.v + sig.v)], () => [mu.v + sig.v, f(mu.v + sig.v)], { c: 'pink', w: 5 });
          arm.draw(0.5);
          p.label('$\\sigma$', () => [mu.v + sig.v + 4, f(mu.v + sig.v) + 0.002], { size: 50, c: 'pink' }).show(0.3);
          s.at('small', -0.2);
          sig.to(5, 1);
          s.at('big', -0.2);
          sig.to(18, 1.3);
          s.at('area', 0.3);
          const one = s.label('面积 = 1', [1040, 190], { size: 56, c: 'blue', weight: 700 });
          one.pop(0.4, { delay: 1 });
          sig.to(6, 1.3, { delay: 0.6 });
          sig.to(14, 1.3, { delay: 2.4 });
          sig.to(8, 1, { delay: 4 });
          s.at('pit', -0.2);
          sig.to(10, 0.7);
          const fm = s.tex(() => `N(\\gold{100},\\;\\pink{${Math.round(sig.v)}^2})`, [280, 190], { size: 70 });
          fm.write(1);
          fm.pulse(0.7, { by: 1.15, delay: 2.4 });
        },
      },
      {
        title: '一步两步三步',
        say: '从中间往两边走。[k1]各走一个{$\\sigma$|西格马}，盖住百分之 68；[k2]走两个，百分之 95；[k3]走三个，百分之 99.7。[out]再往外，一千个里剩不到 3 个。[all]两口钟一胖一瘦，步子有长有短，盖住的面积却一样。[use]所以，数一数离中心几步，就知道有多稀罕。',
        draw(s) {
          const k = s.num(0, { min: 0, max: 3.5, step: 0.05, label: '走几个 σ', fmt: (v) => v.toFixed(2) });
          const mk = (cx, u, tall, col) => {
            const Y0 = 480;
            const P = (z) => [cx + z * u, Y0 - pdf(z) * tall];
            const pts = (a, b) => range(121).map((i) => P(lerp(a, b, i / 120)));
            const fill = s.path(() => [[cx - k.v * u, Y0], ...pts(-k.v, k.v), [cx + k.v * u, Y0]], { c: col, w: 0, fill: 0.5, closed: true, glow: 0 });
            const bell = s.path(() => pts(-3.9, 3.9), { c: col, w: 6 });
            const base = s.line([cx - 4 * u, Y0], [cx + 4 * u, Y0], { c: 'dim', w: 3, glow: 0 });
            const step = range(-3, 4).map((z) => [s.line([cx + z * u, Y0], [cx + z * u, Y0 + 12], { c: 'dim', w: 3, glow: 0 }), s.label(z ? String(z).replace('-', '−') : '$\\mu$', [cx + z * u, Y0 + 36], { size: u < 60 ? 26 : 32, c: z ? 'dim' : 'gold' })]);
            return { fill, bell, base, step };
          };
          const A = mk(390, 90, 420, 'blue');
          const B = mk(970, 46, 822, 'green');
          s.at(0.1).group(A.base, B.base).draw(0.5);
          s.group(A.bell, B.bell).draw(1, { gap: 0.3 });
          s.group(A.step, B.step).show(0.3, { gap: 0.02, delay: 0.6 });
          s.at('k1', -0.3).group(A.fill, B.fill).show(0.1);
          const v = [[390, 'blue'], [970, 'green']].map(([x, c]) => s.label(() => pc(cover(k.v)), [x, 590], { size: 66, c, weight: 700 }));
          s.group(v).show(0.3);
          k.to(1, 1.1);
          s.at('k2', -0.1);
          k.to(2, 1);
          s.at('k3', -0.1);
          k.to(3, 1);
          s.at('out', 0.2);
          s.group([[390 - 3.35 * 90, 480], [390 + 3.35 * 90, 480], [970 - 3.35 * 46, 480], [970 + 3.35 * 46, 480]].map((q) => s.circle([q[0], q[1] - 6], 26, { c: 'pink', w: 5 }))).pop(0.4, { gap: 0.12 }).hide(0.4, { delay: 2.2 });
          s.at('all', 0.2);
          s.group(A.bell, B.bell).pulse(0.7, { by: 1.5, gap: 1 });
          k.to(1, 1.2, { delay: 1.8 });
          k.to(2, 1.2, { delay: 3.8 });
          s.group(v).pulse(0.7, { by: 1.25, gap: 0.2, delay: 5 });
          s.at('use', 0.6);
          k.to(3, 1.4);
          k.to(2, 1.2, { delay: 2.2 });
        },
      },
      {
        title: '尾巴有两条',
        say: '4000 人考试，平均 100 分，标准差 10。[q]超过 120 分的，大约多少人？[two]120 正好是两个{$\\sigma$|西格马}，中间盖住百分之 95.45，[out]外面剩百分之 4.55，乘 4000，182 人。[bad]填 182 就错了！[left]有一半在左边，是不到 80 分的。[ok]再除以 2，91 人。钟的尾巴有两条。',
        draw(s) {
          const p = s.plane({ x: [60, 140], y: [0, 0.042], box: [90, 90, 1100, 390], axes: false, equal: false });
          const f = (x) => pdf(x, 100, 10);
          s.at(0.1);
          p.line([60, 0], [140, 0], { c: 'dim', w: 3, glow: 0 }).draw(0.5);
          const bell = p.curve(f, [60, 140], { c: 'blue', w: 6 });
          bell.draw(1.2);
          const tick = [80, 100, 120].map((x) => p.label(String(x), [x, -0.0032], { size: 38, c: x === 120 ? 'gold' : 'dim' }));
          s.group(tick).show(0.3, { gap: 0.1, delay: 0.5 });
          s.label('4000 人', [230, 150], { size: 56, weight: 700 }).pop(0.4, { delay: 1 });
          s.at('q', -0.1);
          const mark = p.line([120, 0], [120, 0.026], { c: 'gold', w: 5, dash: [12, 8] });
          mark.draw(0.5);
          const R = rnd(9);
          // 182 个点：左右各 91 个，都落在钟的尾巴底下
          const side = (d) => range(91).map(() => {
            let z;
            let y;
            do {
              z = 2 + R() * 1.9;
              y = R() * pdf(2);
            } while (y > pdf(z) * 0.93);
            return p.P([100 + d * z * 10, (y / 10) * 1]);
          });
          const L = side(-1);
          const G = side(1);
          const ask = s.label('? 人', [1060, 290], { size: 64, c: 'gold', weight: 700 });
          ask.pop(0.4, { delay: 0.7 });
          s.at('two', 0.1);
          p.arrow([100, 0.008], [110, 0.008], { c: 'ink', w: 5 }).draw(0.4, { delay: 0.4 });
          p.arrow([110, 0.008], [120, 0.008], { c: 'ink', w: 5 }).draw(0.4, { delay: 1 });
          const body = p.area(f, [80, 120], { c: 'blue', fill: 0.3 });
          body.show(0.5, { delay: 1.8 });
          s.label('95.45%', p.P([100, 0.02]), { size: 60, c: 'blue', weight: 700 }).pop(0.4, { delay: 2.1 });
          s.at('out', -0.1);
          const dots = s.swarm(182, { r: 4, c: 'pink', layout: (i) => (i < 91 ? G[i] : L[i - 91]) });
          dots.pour(1);
          const c1 = s.tex('4000\\times4.55\\%=182', [640, 588], { size: 62 });
          c1.write(1.2, { delay: 0.6 });
          s.at('bad', 0.2);
          c1.color('red', 0.3);
          const x = s.line([850, 613], [950, 563], { c: 'red', w: 6 });
          x.draw(0.3, { delay: 0.6 });
          s.at('left', -0.1);
          dots.dim(1, 0.1);
          dots.arrange((i) => (i < 91 ? G[i] : [L[i - 91][0], L[i - 91][1] - 46]), 0.4, { only: (i) => i >= 91 });
          dots.arrange((i) => (i < 91 ? G[i] : L[i - 91]), 0.4, { only: (i) => i >= 91, delay: 0.5 });
          s.label('低于 80：91 人', [210, 330], { size: 42, c: 'dim' }).show(0.4, { delay: 0.8 });
          s.at('ok', -0.1);
          s.group(c1, x).hide(0.3);
          ask.hide(0.3);
          dots.fadeOnly((i) => i >= 91, 0.2, 0.5);
          s.tex('182\\div2=\\gold{91}', [640, 588], { size: 72 }).write(0.8, { delay: 0.2 });
          s.label('91 人', [1060, 290], { size: 64, c: 'gold', weight: 700 }).pop(0.4, { delay: 0.9 });
          s.at('ok', 2.6);
          bell.pulse(0.8, { by: 1.5 });
          mark.pulse(0.8, { by: 1.5, delay: 0.4 });
        },
        ask: { q: '语文 115 分，全班平均 100，标准差 10；数学 114 分，平均 90，标准差 15。哪一科在班里更靠前？', options: ['语文，分更高', '数学', '一样'], answer: 1, why: '数学高出 24 分，语文高出 15 分。可两科一步的长短不同，不能直接比，得各自换算成“几步”。' },
      },
      {
        title: '换成同一口钟',
        say: '[cn]语文高出 15 分，{$\\sigma$|西格马}是 10，走了 1.5 步。[ma]数学高出 24 分，{$\\sigma$|西格马}是 15，走了 1.6 步。[merge]把两口钟挪到一处，缩成一样胖，[z]数学更靠前。减平均，除以标准差，叫标准化。[fin]一颗球落哪儿，谁也说不准；[last]一万颗堆成什么样，早就说得准。',
        draw(s) {
          const go = s.num(0);
          const mk = (m, sd, x, y0, col) => {
            const cx = () => lerp(120 + (m - 40) * 10.4, 640, go.v);
            const u = () => lerp(sd * 10.4, 130, go.v);
            const Y = () => lerp(y0, 470, go.v);
            const tall = () => lerp(5600 / sd, 620, go.v);
            const P = (z) => [cx() + z * u(), Y() - pdf(z) * tall()];
            const bell = s.path(() => range(141).map((i) => P(-3.4 + (i / 140) * 6.8)), { c: col, w: 6 });
            const base = s.line(() => [cx() - 3.5 * u(), Y()], () => [cx() + 3.5 * u(), Y()], { c: 'dim', w: 3, glow: 0 });
            const z = (x - m) / sd;
            const pin = s.line(() => [cx() + z * u(), Y()], () => [cx() + z * u(), Y() - pdf(z) * tall() - 34], { c: col, w: 6 });
            const mid = s.line(() => [cx(), Y()], () => [cx(), Y() - pdf(0) * tall()], { c: 'dim', w: 3, dash: [8, 8], glow: 0 });
            const hops = [0, 1].map((k) => s.arrow(() => [cx() + k * u(), Y() + 20], () => [cx() + Math.min(k + 1, z) * u(), Y() + 20], { c: col, w: 5 }));
            return { bell, base, pin, mid, hops };
          };
          const A = mk(100, 10, 115, 270, 'blue');
          const B = mk(90, 15, 114, 560, 'green');
          s.at(0.05).group(A.base, B.base).draw(0.4);
          s.group(A.bell, B.bell).draw(0.8, { gap: 0.2 });
          s.group(A.mid, B.mid).draw(0.4, { delay: 0.6 });
          const la = s.label('语文 115', [1090, 120], { size: 48, c: 'blue', weight: 700 });
          const lb = s.label('数学 114', [1090, 400], { size: 48, c: 'green', weight: 700 });
          s.at('cn', 0.1);
          A.pin.draw(0.4);
          la.show(0.3);
          s.group(A.hops).draw(0.4, { gap: 0.45, delay: 1.6 });
          const ta = s.tex('\\frac{115-100}{10}=1.5', [1070, 205], { size: 46, c: 'blue' });
          ta.show(0.4, { delay: 2.4 });
          s.at('ma', 0.1);
          B.pin.draw(0.4);
          lb.show(0.3);
          s.group(B.hops).draw(0.4, { gap: 0.45, delay: 1.6 });
          const tb = s.tex('\\frac{114-90}{15}=1.6', [1070, 485], { size: 46, c: 'green' });
          tb.show(0.4, { delay: 2.4 });
          s.at('merge', -0.1);
          s.group(la, lb, ta, tb, A.hops, B.hops, A.mid, B.mid).hide(0.3);
          go.to(1, 1.8);
          s.at('z', -0.3);
          const x = (z) => 640 + z * 130;
          s.group(range(-3, 4).map((z) => s.label(String(z).replace('-', '−'), [x(z), 505], { size: 34, c: 'dim' }))).show(0.3, { gap: 0.04 });
          s.label('语文 1.5', [985, 330], { size: 44, c: 'blue', weight: 700 }).pop(0.3);
          s.label('数学 1.6', [985, 390], { size: 44, c: 'green', weight: 700 }).pop(0.3, { delay: 0.4 });
          s.at('z', 1.6);
          s.tex('Z=\\frac{X-\\mu}{\\sigma}', [1060, 160], { size: 72 }).write(1);
          s.at('fin', -0.2);
          const R = rnd(21);
          const pts = [];
          const pile = range(55).fill(0);
          while (pts.length < 420) {
            const z = Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * PI * R());
            const b = Math.round(z * 8);
            if (Math.abs(b) > 27) continue;
            pts.push([x(b / 8), 470 - 6 - pile[b + 27]++ * 11.8]);
          }
          const rain = s.swarm(420, { r: 5, c: 'gold', layout: (i) => pts[i] });
          rain.fadeOnly((i) => i > 0, 0, 0);
          rain.pour(0.8, { gap: 0 });
          s.at('last', 0.1);
          rain.fadeOnly((i) => i > 0, 1, 1.6);
          s.group(A.bell, B.bell).pulse(0.8, { by: 1.4, gap: 0.3, delay: 1.8 });
        },
      },
    ],
  };
};
