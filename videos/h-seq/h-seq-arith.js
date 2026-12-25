// 等差数列
// 核心画面：30 根一根比一根高的柱子，顶上架一根杆，绕正中间慢慢转平；左边长多少右边就矮多少，总数一点没变，斜坡成了长方形
export default ({ PI, range, lerp, clamp }) => {
  // 剧场：30 排，第 i 排 18+2i 个座位，半径正比于座位数，所以两边对齐成一个扇形
  const seats = (i) => 18 + 2 * i;
  const O = [455, 637];
  const K = 7.25;
  const SPAN = 1.75;
  /** 第 i 排从中间往两边数的第 q 个座位：前 20 个在中间，后来加的两边各一个 */
  const seat = (i, q) => {
    const m = seats(i);
    const w = (m - 20) / 2;
    const e = q - 20;
    const at = q < 20 ? w + q : e % 2 ? w + 20 + (e - 1) / 2 : w - 1 - e / 2;
    const th = -PI / 2 + ((at - (m - 1) / 2) * SPAN) / m;
    return [O[0] + K * m * Math.cos(th), O[1] + K * m * Math.sin(th)];
  };
  const edge = (i, out) => {
    const th = -PI / 2 + SPAN / 2;
    return [O[0] + K * seats(i) * Math.cos(th) + out * 0.8, O[1] + K * seats(i) * Math.sin(th) + out * 0.55];
  };
  /** rows 露出几排；hot 点亮第几排（0 表示都亮） */
  const fan = (s, rows, hot) => s.custom((ctx, { c }) => {
    for (let i = 1; i <= 30; i++) {
      const v = clamp(rows() - i + 1);
      if (v <= 0) break;
      const h = hot ? hot() : 0;
      const on = !h || Math.round(h) === i;
      for (let q = 0; q < seats(i); q++) {
        const [x, y] = seat(i, q);
        ctx.fillStyle = c(q < 20 ? 'blue' : 'green', v * (on ? 1 : 0.22));
        ctx.beginPath();
        ctx.arc(x, y, on && h ? 6 : 4.6, 0, 7);
        ctx.fill();
      }
    }
  });
  const stage = (s) => s.group(s.arc(O, 92, -PI, 0, { c: 'dim', w: 4, fill: 0.14, glow: 0 }), s.label('舞台', [O[0], O[1] - 40], { size: 30, c: 'dim' }));

  // 柱子：第 i 根高 49+(i-15.5)d
  const CX = (i) => 70 + (i - 1) * 26;
  const CW = 22;
  const BASE = 600;
  const U = 6;
  const hgt = (i, d) => 49 + (i - 15.5) * d;
  const columns = (s, d, ghost) => s.custom((ctx, { c, p }) => {
    for (let i = 1; i <= 30; i++) {
      const v = clamp(p * 34 - i + 1);
      if (v <= 0) break;
      const h = hgt(i, d()) * U * v;
      ctx.fillStyle = c('blue', 0.5);
      ctx.fillRect(CX(i), BASE - h, CW, h);
      if (ghost && ghost() > 0) {
        const h0 = hgt(i, 2) * U;
        const up = h > h0;
        if (Math.abs(h - h0) > 0.8) {
          ctx.fillStyle = c(up ? 'green' : 'pink', (up ? 0.75 : 0.16) * ghost());
          ctx.fillRect(CX(i), BASE - Math.max(h, h0), CW, Math.abs(h - h0));
        }
      }
      ctx.strokeStyle = c('blue', 0.95);
      ctx.lineWidth = 1.8;
      ctx.strokeRect(CX(i), BASE - h, CW, h);
    }
  });
  const rodEnds = (d) => [-0.6, 31.6].map((i) => () => [CX(i) + CW / 2, BASE - hgt(i, d()) * U]);
  const PIN = [CX(15.5) + CW / 2, BASE - 49 * U];
  const n1 = (v) => String(+v.toFixed(1)).replace('-', '−');

  return {
    scenes: [
      {
        title: '一座剧场',
        say: '一座剧场，[r1]第 1 排有 20 个座位，[more]往后每一排，都比前一排多 2 个，左右各添一个，[all]一共 30 排。[q]最后一排，有多少个座位？',
        draw(s) {
          const rows = s.num(0);
          s.at(0.1);
          stage(s).show(0.4);
          fan(s, () => rows.v).show(0.1);
          s.at('r1', -0.3);
          rows.to(1, 0.8);
          const X = 1085;
          s.label('第 1 排 **20** 个', [X, 160], { size: 46, c: 'blue' }).show(0.4, { delay: 0.4 });
          s.at('more');
          rows.to(3, 1.6, { ease: 'lin' });
          s.label('每排多 **2** 个', [X, 260], { size: 46, c: 'green' }).show(0.4, { delay: 0.5 });
          s.at('more', 1.8);
          rows.to(30, Math.max(2.5, s.span('more', 'all') - 1.2), { ease: 'io' });
          s.at('all', 0.4);
          s.label('一共 **30** 排', [X, 360], { size: 46 }).show();
          s.at('q');
          const arc = s.arc(O, K * 78 + 16, -PI / 2 - SPAN / 2, -PI / 2 + SPAN / 2, { c: 'gold', w: 6 });
          arc.draw(1);
          s.label('最后一排 **?**', [X, 490], { size: 50, c: 'gold' }).pop(0.5, { delay: 0.5 });
          arc.pulse(0.9, { by: 1.8, delay: 1.3 });
        },
        ask: { q: '第 1 排 20 个，每排多 2 个。第 30 排有多少个？', options: ['78 个', '80 个', '60 个'], answer: 0, why: '30 个 2 是 60，加上 20，是 80 吗？数一数，从第 1 排走到第 30 排，到底加了几次 2。' },
      },
      {
        title: '走了几步',
        say: '站在第 1 排，[s0]一次都还没加。[s1]走到第 2 排，加一次；[s2]第 3 排，加两次。[go]一直走到第 30 排，走了 29 步，[ans]所以是 20 加 29 个 2，78 个。[gen]一般地，第 n 项等于首项，加上{$n-1$|n 减 1}个公差。[pit]算成 80 的，就是多走了一步。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 30, step: 1, label: '第几排 $n$', fmt: (v) => `第 ${Math.round(v)} 排` });
          const N = () => Math.round(n.v);
          s.at(0);
          stage(s).show(0.2);
          fan(s, () => 30, () => N()).show(0.3);
          const path = s.arrow(() => edge(1, 34), () => edge(Math.max(n.v, 1.6), 34), { c: 'gold', w: 6 });
          const X = 1085;
          const a = s.label(() => `第 **${N()}** 排`, [X, 90], { size: 52 });
          a.show(0.4, { delay: 0.3 });
          s.at('s0');
          const b = s.label(() => `加了 **${N() - 1}** 次`, [X, 170], { size: 48, c: 'gold' });
          b.pop();
          s.at('s1');
          path.show(0.3);
          n.to(2, 0.4);
          b.pulse(0.6, { by: 1.2, delay: 0.3 });
          s.at('s2');
          n.to(3, 0.4);
          b.pulse(0.6, { by: 1.2, delay: 0.3 });
          s.at('go');
          n.to(30, 2.6, { ease: 'io' });
          s.at('ans');
          s.tex(() => `\\blue{20}+${N() - 1}\\times\\green{2}`, [X, 330], { size: 58 }).write(0.8);
          const r = s.tex(() => `=${seats(N())}`, [X, 425], { size: 86 });
          r.pop(0.5, { delay: 1.2 });
          s.at('gen');
          const g = s.tex('a_n=\\blue{a_1}+\\p{m}{(n-1)}\\,\\green{d}', [1012, 575], { size: 54 });
          g.write(1.2);
          s.at('gen', 3);
          g.part('m').color('gold');
          g.part('m').pulse(0.8, { by: 1.25 });
          s.at('pit');
          n.to(12, 1.6);
          s.at('pit', 2);
          n.to(30, 1.2);
        },
      },
      {
        title: '架一根杆',
        say: '那全场一共多少个座位？把每一排竖成一根柱子，[cols]从矮到高，30 根。[rod]沿着柱顶架一根杆子，[pin]在正中间钉住。[q]接下来，让杆子绕着钉子慢慢转平，每根柱子都跟着它，或者长高，或者变矮。',
        draw(s) {
          s.at(0.2);
          const d = () => 2;
          s.line([50, BASE], [870, BASE], { c: 'dim', w: 3 }).draw(0.6);
          const C = columns(s, d);
          C.draw(3.4);
          s.at('cols');
          const head = s.label('20', [CX(1) + CW / 2, BASE - 20 * U - 30], { size: 38, c: 'blue' });
          head.show();
          const last = s.label('78', [CX(30) + CW / 2, BASE - 78 * U - 34], { size: 38, c: 'blue' });
          last.show(0.4, { delay: 1 });
          s.label('一共多少个？', [1070, 200], { size: 48 }).show(0.4, { delay: 0.4 });
          s.at('rod');
          const [A, B] = rodEnds(d);
          const rod = s.line(A, B, { c: 'gold', w: 8 });
          last.to([CX(30) - 22, BASE - 78 * U - 36], 0.4);
          head.to([CX(1) + CW / 2, BASE - 20 * U - 64], 0.4);
          rod.draw(1.1);
          s.at('pin');
          const pin = s.dot(PIN, { c: 'red', r: 14 });
          pin.pop();
          pin.pulse(0.9, { by: 1.7, delay: 0.5 });
          s.at('q', 0.4);
          const arr = [s.arc(PIN, 330, PI - 0.36, PI - 0.05, { c: 'gold', w: 5, head: true }), s.arc(PIN, 330, -0.36, -0.05, { c: 'gold', w: 5, head: true })];
          s.group(arr).draw(0.8);
          s.group(arr).pulse(0.9, { by: 1.7, delay: 1.2 });
          rod.signal(1.4, { delay: 2.2 });
          s.label('转平以后，\n总数变不变？', [1070, 350], { size: 44, c: 'gold' }).pop(0.5, { delay: 2.4 });
        },
        ask: { q: '杆子绕正中间转平以后，座位总数会怎么变？', options: ['变多了', '变少了', '一个不多，一个不少'], answer: 2, why: '看仔细：左边的柱子在长高，右边的在变矮。它们是一对一对来的。' },
      },
      {
        title: '一点没变',
        say: '转！[turn]左边每长高一截，右边对称的那根，就矮下去一样的一截，总数一点没变。[flat]转平了，就是一个长方形。[h]高是 20 和 78 的平均数，49；[w]宽是 30；[ans]一共 1470 个。[f]所以等差数列的和，就是首尾的平均数，乘上项数。',
        draw(s) {
          const d = s.num(2, { min: -3, max: 3, step: 0.2, label: '公差 $d$', fmt: n1 });
          const D = () => d.v;
          s.at(0);
          s.line([50, BASE], [870, BASE], { c: 'dim', w: 3 }).show(0.2);
          const gh = s.num(1);
          columns(s, D, () => gh.v).show(0.2);
          const [A, B] = rodEnds(D);
          s.line(A, B, { c: 'gold', w: 8 }).show(0.2);
          s.dot(PIN, { c: 'red', r: 14 }).show(0.2);
          const X = 1070;
          s.label(() => `首 **${n1(hgt(1, D()))}**`, [X - 95, 80], { size: 42, c: 'blue' }).show(0.3, { delay: 0.3 });
          s.label(() => `尾 **${n1(hgt(30, D()))}**`, [X + 95, 80], { size: 42, c: 'blue' }).show(0.3, { delay: 0.3 });
          s.at('turn');
          d.to(0, Math.max(3.5, s.span('turn', 'flat') - 0.4), { ease: 'io' });
          const pair = (i, c) => s.rect(CX(i) - 3, () => BASE - Math.max(hgt(i, D()), hgt(i, 2)) * U - 3, CW + 6, () => Math.max(hgt(i, D()), hgt(i, 2)) * U + 6, { c, w: 4 });
          const two = s.group(pair(3, 'green'), pair(28, 'pink'));
          two.show(0.4, { delay: 1 });
          two.hide(0.4, { delay: Math.max(3, s.span('turn', 'flat') - 0.4) });
          s.at('flat');
          s.rect(CX(1) - 2, BASE - 49 * U, 30 * 26, 49 * U, { c: 'gold', w: 5 }).draw(1.1).hide(0.4, { delay: s.span('flat', 'f') + 0.4 });
          gh.to(0, 0.8, { delay: 0.6 });
          s.at('h');
          const t1 = s.tex('\\frac{20+78}{2}=\\gold{49}', [X, 210], { size: 56 });
          t1.write(0.9);
          s.at('w');
          s.tex('\\gold{49}\\times 30', [X, 325], { size: 58 }).write(0.6);
          s.at('ans');
          const r = s.tex('=1470', [X, 415], { size: 76, c: 'gold' });
          r.pop();
          s.at('f');
          s.tex('S_n=\\frac{n\\,(a_1+a_n)}{2}', [X, 555], { size: 56 }).write(1.1);
          s.at('f', 0.6);
          t1.hide(0.3);
          s.tex(() => `\\frac{${n1(hgt(1, D()))}+${n1(hgt(30, D()))}}{2}=\\gold{49}`, [X, 210], { size: 56 }).show(0.3);
          gh.to(0, 0);
          d.to(-1.6, 1.8);
          s.wait(2);
          d.to(2, 1.8);
          r.pulse(0.8, { by: 1.2 });
        },
      },
      {
        title: '数错一项',
        say: '换一个：2 加 5 加 8，一直加到 50，有几项？[walk]从 2 走到 50，每步 3，要走 16 步。[count]可是踩到的数有 17 个，起点自己也算一个！[ans]首尾平均 26，乘 17，得 442。[pit]项数要是写成 16，后面就全错了。',
        draw(s) {
          const L = s.numline({ x: [0, 48], at: [60, 310, 1150], step: 3, size: 30, fmt: (v) => String(Math.round(v) + 2) });
          const k = s.num(0, { min: 1, max: 16, step: 1, label: '走几步', fmt: (v) => `${Math.round(v)} 步` });
          const N = () => Math.max(0, Math.round(k.v));
          s.at(0.1);
          L.draw(1.2);
          const sum = (m) => (m < 3 ? range(m + 1).map((i) => 2 + 3 * i).join('+') : `2+5+8+\\cdots+${2 + 3 * m}`);
          s.tex(() => sum(s.now < s.marks.count && k.over == null ? 16 : N()), [640, 90], { size: 60 }).write(1.2, { delay: 0.3 });
          // 每一步一道弧，每踩到一个数亮一个点
          s.custom((ctx, { c }) => {
            for (let i = 0; i < 16; i++) {
              const v = clamp(k.v - i);
              if (v <= 0) break;
              const [x0, y0] = L.P(3 * i);
              const w = L.P(3)[0] - L.P(0)[0];
              ctx.strokeStyle = c('gold');
              ctx.lineWidth = 5;
              ctx.beginPath();
              for (let j = 0; j <= 20 * v; j++) {
                const q = j / 20;
                const x = x0 + q * w;
                const y = y0 - 16 - 240 * q * (1 - q);
                j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
              }
              ctx.stroke();
            }
          }).show(0.1);
          s.at('walk');
          k.to(16, Math.max(3, s.span('walk', 'count') - 0.6), { ease: 'lin' });
          s.label(() => `走了 **${N()}** 步`, [340, 440], { size: 54, c: 'gold' }).show(0.4);
          s.at('count');
          const lit = s.custom((ctx, { c }) => {
            for (let i = 0; i <= N(); i++) {
              const [x, y] = L.P(3 * i);
              ctx.fillStyle = c(i ? 'green' : 'pink');
              ctx.beginPath();
              ctx.arc(x, y, i ? 11 : 15, 0, 7);
              ctx.fill();
            }
          });
          lit.show(0.5);
          const c2 = s.label(() => `踩到 **${N() + 1}** 个数`, [900, 440], { size: 54, c: 'green' });
          c2.pop(0.5, { delay: 0.6 });
          const me = s.label('起点也算', [L.P(0)[0] + 80, 200], { size: 34, c: 'pink', bg: true });
          me.pop(0.5, { delay: 2 });
          s.at('ans');
          me.hide(0.3);
          const e = s.tex(() => `\\frac{2+${2 + 3 * N()}}{2}\\times\\green{${N() + 1}}=${((4 + 3 * N()) * (N() + 1)) / 2}`, [640, 565], { size: 60 });
          e.write(1.4);
          s.at('pit');
          c2.pulse(0.9, { by: 1.2 });
          e.pulse(0.9, { by: 1.12, delay: 1.2 });
        },
      },
      {
        title: '和的最高点',
        say: '公差要是负的呢？9，7，5，3，1，[neg]再往下就掉到零下面去了。[add]从头往后加，加的是正数，和就一直涨；[max]加完第 5 项，是 25，涨到了顶。[down]再往后，加的是负数，和就往回掉。[top]所以，在正负交界的地方，和最大。',
        draw(s) {
          const A = range(1, 11).map((i) => 11 - 2 * i);
          const n = s.num(0, { min: 1, max: 10, step: 1, label: '加到第几项 $n$', fmt: (v) => `n = ${Math.round(v)}` });
          const N = () => Math.round(n.v);
          const y0 = 325;
          const k = 27;
          const X = (i) => 66 + i * 62;
          s.at(0.1);
          s.line([45, y0], [705, y0], { c: 'dim', w: 3 }).draw(0.7);
          const hint = s.num(0);
          s.custom((ctx, { c }) => {
            A.forEach((v, i) => {
              const q = clamp(hint.v - i);
              if (q <= 0) return;
              const on = i < N();
              const col = v > 0 ? 'blue' : 'pink';
              const h = -v * k * q;
              ctx.fillStyle = c(col, on ? 0.62 : 0.14);
              ctx.fillRect(X(i), y0, 48, h);
              ctx.strokeStyle = c(col, on ? 1 : 0.6);
              ctx.lineWidth = 3;
              ctx.strokeRect(X(i), y0, 48, h);
            });
          }).show(0.1);
          const t = A.map((v, i) => s.label(String(v).replace('-', '−'), [X(i) + 24, y0 - v * k + (v > 0 ? -26 : 26)], { size: 34, c: v > 0 ? 'blue' : 'pink' }));
          s.at(1.4);
          hint.to(5, 2.2, { ease: 'lin' });
          s.group(t.slice(0, 5)).show(0.3, { gap: 0.44 });
          s.at('neg');
          hint.to(10, 1.6, { ease: 'lin' });
          s.group(t.slice(5)).show(0.3, { gap: 0.32 });
          const g = s.plane({ x: [0, 12], y: [0, 31], box: [790, 30, 440, 440], xstep: 1, ystep: 5, grid: false, xl: 'n', yl: 'S_n', xfmt: (v) => (v % 5 ? '' : String(v)) });
          s.at('add', -0.3);
          g.show(0.5);
          const S = (m) => 10 * m - m * m;
          s.custom((ctx, { c }) => {
            for (let m = 1; m <= N(); m++) {
              const [x, y] = g.P([m, S(m)]);
              ctx.fillStyle = c(m === 5 ? 'gold' : 'green');
              ctx.beginPath();
              ctx.arc(x, y, m === N() ? 12 : 8, 0, 7);
              ctx.fill();
            }
          }).show(0.1);
          g.curve((x) => 10 * x - x * x, [0, 10], { c: 'green', w: 2.5, dash: true, a: 0.4 }).show(0.5);
          s.at('add', 0.2);
          const v = s.tex(() => `S_{${N()}}=${S(N())}`, [1010, 565], { size: 72, c: 'gold' });
          v.show(0.3, { delay: 0.3 });
          n.to(5, Math.max(3, s.span('add', 'max') + 0.6), { ease: 'lin' });
          s.at('max', 1);
          g.line([0, 25], [10.6, 25], { c: 'gold', w: 3, dash: true }).draw(0.7);
          v.pulse(0.8, { by: 1.2 });
          s.at('down');
          n.to(10, Math.max(3, s.span('down', 'top') - 0.2), { ease: 'lin' });
          s.at('top');
          n.to(5, 1.2);
          s.line([X(5) - 7, 70], [X(5) - 7, 580], { c: 'gold', w: 5, dash: true }).draw(0.8, { delay: 1.1 });
        },
      },
      {
        title: '回到剧场',
        say: '回到那座剧场。[col]一排排座位竖起来，[flat]多的补给少的，就成了 30 乘 49 的长方形。[fin]每次加得一样多，求和就只要看两头，再数清楚有几项。',
        draw(s) {
          const list = range(1, 31).flatMap((i) => range(seats(i)).map((q) => [i, q]));
          const g = 6.4;
          const colAt = ([i, q]) => [140 + (i - 1) * 25, 592 - q * g];
          const flatAt = ([i, q]) => (q < 49 ? colAt([i, q]) : colAt([31 - i, 80 - 2 * i + q - 49]));
          const crowd = s.swarm(list.length, { r: 3, c: 'blue', layout: (j) => seat(...list[j]) });
          s.at(0.05);
          crowd.paintOnly((j) => list[j][1] >= 20, 'green', 0);
          crowd.show(0.4);
          s.at('col', -0.4);
          crowd.arrange((j) => colAt(list[j]), 1.6, { gap: 0.0006 });
          s.at('flat');
          crowd.paintOnly((j) => list[j][1] >= 49, 'gold', 0.4);
          crowd.arrange((j) => flatAt(list[j]), 1.9, { gap: 0.0006, only: (j) => list[j][1] >= 49, delay: 0.3 });
          s.at('flat', 2.6);
          s.brace([128, 594], [128, 592 - 49 * g], { side: 1, c: 'gold', label: '49', lab: { size: 38 } }).draw(0.5);
          s.tex('49\\times 30', [1075, 230], { size: 66 }).show(0.4);
          s.tex('=1470', [1075, 330], { size: 82, c: 'gold' }).pop(0.5, { delay: 0.6 });
          s.at('fin', 0.6);
          s.rect(128, 592 - 49 * g, 749, 49 * g + 6, { c: 'gold', w: 5 }).draw(1.4);
          s.label('首尾平均 $\\times$ 项数', [1075, 460], { size: 46 }).show(0.5, { delay: 1 });
        },
      },
    ],
  };
};
