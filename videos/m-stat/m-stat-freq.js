// 用频率估计概率
// 核心画面：真抛两千次，五条频率曲线开头各跳各的，镜头拉远后挤成一束贴着 0.5；同一个道理，捞两次鱼就能估出一池塘有多少条
export default ({ PI, range, lerp, clamp, rnd }) => {
  const N = 2000;
  // 五枚硬币，每枚真抛两千次；第一枚就是开头抛十次的那一枚
  const RUNS = [7, 3, 18, 25, 19].map((seed) => {
    const R = rnd(seed);
    const up = range(N).map(() => R() < 0.5);
    let h = 0;
    return { up, f: up.map((x, i) => (h += x ? 1 : 0) / (i + 1)) };
  });
  const HUE = ['gold', 'pink', 'green', 'violet', 'blue'];
  const FIRST = RUNS[0].up;
  // 前面紧挨着五个正面的位置
  const AFTER = range(5, N).filter((i) => FIRST.slice(i - 5, i).every(Boolean));
  const NEXT = [AFTER.filter((i) => FIRST[i]), AFTER.filter((i) => !FIRST[i])];
  const INRUN = new Set(AFTER.flatMap((i) => range(i - 5, i)));

  // 池塘：320 条鱼，60 条有记号；每次捞鱼都是把鱼打乱，取前面几条
  const FISH = 320;
  const MARK = 60;
  const CATCH = (() => {
    const R = rnd(219);
    return range(30).map(() => {
      const p = range(FISH);
      for (let i = FISH - 1; i > 0; i--) {
        const j = Math.floor(R() * (i + 1));
        [p[i], p[j]] = [p[j], p[i]];
      }
      return p;
    });
  })();
  const hits = (r, m) => CATCH[r].slice(0, m).filter((x) => x < MARK).length;
  const guess = (r, m) => (MARK * m) / hits(r, m);

  /** 在圆角长方形的池塘里撒下互不重叠的鱼 */
  const scatter = (x, y, w, h, gap, seed) => {
    const R = rnd(seed);
    const pts = [];
    for (let k = 0; pts.length < FISH && k < 200000; k++) {
      const u = R() * 2 - 1;
      const v = R() * 2 - 1;
      if (u ** 4 + v ** 4 > 0.92) continue;
      const q = [x + w / 2 + u * (w / 2 - 26), y + h / 2 + v * (h / 2 - 16)];
      if (pts.every((o) => (o[0] - q[0]) ** 2 + (o[1] - q[1]) ** 2 > gap * gap)) pts.push(q);
    }
    return pts;
  };
  const water = (ctx, c, x, y, w, h, full = 1) => {
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * 2 * PI;
      const s = (v) => Math.sign(v) * Math.abs(v) ** 0.5;
      ctx.lineTo(x + w / 2 + (s(Math.cos(t)) * w) / 2, y + h / 2 + (s(Math.sin(t)) * h) / 2);
    }
    ctx.closePath();
    ctx.fillStyle = c('blue', 0.13 * full);
    ctx.fill();
    ctx.strokeStyle = c('blue', 0.25 + 0.55 * full);
    ctx.lineWidth = 4;
    ctx.stroke();
  };
  const fish = (ctx, x, y, len, dir, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x + dir * len * 0.1, y, len * 0.38, len * 0.19, 0, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x - dir * len * 0.2, y);
    ctx.lineTo(x - dir * len * 0.5, y - len * 0.2);
    ctx.lineTo(x - dir * len * 0.5, y + len * 0.2);
    ctx.closePath();
    ctx.fill();
  };
  const PH = range(FISH).map(((R) => () => [R() * 7, 0.5 + R() * 0.7, R() < 0.5 ? 1 : -1])(rnd(4)));
  const drift = (i, t, amp) => {
    const [ph, w, d] = PH[i];
    return [Math.sin(t * w * d + ph) * amp, Math.cos(t * w * 0.7 + ph) * amp * 0.4, Math.cos(t * w * d + ph) * d >= 0 ? 1 : -1];
  };

  // 频率图的坐标
  const BOX = { l: 120, r: 930, t: 56, b: 486 };
  const Yf = (v) => lerp(BOX.b, BOX.t, v);
  const chart = (s, { xmax, upto, on, dots, ticks }) => s.custom((ctx, { c, a }) => {
    const m = xmax();
    const X = (i) => BOX.l + ((BOX.r - BOX.l) * i) / m;
    ctx.font = '500 28px "PingFang SC", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'right';
    [0, 0.5, 1].forEach((v) => {
      ctx.strokeStyle = c(v === 0.5 ? 'ink' : 'faint', v === 0.5 ? 0.85 : 1);
      ctx.lineWidth = v === 0.5 ? 3 : 2.5;
      ctx.setLineDash(v === 0.5 ? [14, 10] : []);
      ctx.beginPath();
      ctx.moveTo(BOX.l, Yf(v));
      ctx.lineTo(BOX.r, Yf(v));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = c('ink', 1);
      ctx.fillText(String(v), BOX.l - 16, Yf(v));
    });
    if (ticks) {
      const rough = m / 4;
      const e = 10 ** Math.floor(Math.log10(rough));
      const step = [1, 2, 5, 10].map((k) => k * e).find((k) => k >= rough);
      ctx.textAlign = 'center';
      for (let v = step; v <= m + 1e-6; v += step) {
        ctx.fillStyle = c('dim', 1);
        ctx.fillText(String(Math.round(v)), X(v), BOX.b + 32);
        ctx.fillRect(X(v) - 1.5, BOX.b, 3, 10);
      }
    }
    const u = upto();
    for (let j = RUNS.length - 1; j >= 0; j--) {
      const al = on(j);
      if (al <= 0) continue;
      ctx.globalAlpha = a * al;
      ctx.strokeStyle = c(HUE[j], 1);
      ctx.lineWidth = j === 0 ? 5 : 4;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const f = RUNS[j].f;
      for (let i = 1; i <= Math.min(N, Math.floor(u)); i++) ctx.lineTo(X(i), Yf(f[i - 1]));
      const fr = u - Math.floor(u);
      if (u >= 1 && u < N && fr > 0) ctx.lineTo(X(u), Yf(lerp(f[Math.floor(u) - 1], f[Math.floor(u)], fr)));
      ctx.stroke();
      if (dots)
        for (let i = 1; i <= Math.floor(u); i++) {
          ctx.fillStyle = c(HUE[j], 1);
          ctx.beginPath();
          ctx.arc(X(i), Yf(f[i - 1]), 9, 0, 7);
          ctx.fill();
        }
    }
    ctx.globalAlpha = a;
  });

  return {
    scenes: [
      {
        title: '一塘鱼',
        say: '池塘里有多少条鱼？[count]它们游来游去，数着数着就乱了。[dry]把水抽干？鱼就没命了。[how]其实不用数全，也能知道个大概。办法，就藏在一枚硬币里。',
        draw(s) {
          const k = s.marks;
          const pts = scatter(70, 50, 1140, 560, 29, 11);
          const dry = s.num(0);
          const back = s.num(1);
          const pond = s.custom((ctx, { t, c }) => {
            water(ctx, c, 70, 50, 1140, 560, 1 - dry.v);
            pts.forEach(([x, y], i) => {
              const [dx, dy, d] = drift(i, t, 13 * (1 - dry.v));
              fish(ctx, x + dx, y + dy, 29, d, c('ink', 0.8 * back.v));
            });
          });
          s.at(0).group(pond).show(0.6);
          // 数到一半就乱：编号贴在鱼身上，鱼一游就分不清了
          const who = range(FISH).filter((i) => pts[i][1] > 170 && pts[i][1] < 540 && Math.abs(pts[i][0] - 640) < 460).slice(0, 7);
          const span = Math.max(2, k['dry'] - k['count'] - 0.6);
          who.forEach((w, j) => {
            const at = () => {
              const [dx, dy] = drift(w, s.now, 13);
              return [pts[w][0] + dx, pts[w][1] + dy - 34];
            };
            s.at('count', (j * span) / who.length);
            const l = s.label(j < 5 ? String(j + 1) : '？', at, { size: 44, c: 'gold', weight: 700, bg: true });
            l.pop(0.25);
            l.hide(0.3, { delay: 1.5 });
          });
          s.at('dry', 0.2);
          dry.to(1, 0.8);
          s.at('dry', 2.2);
          dry.to(0, 0.8);
          s.at('how', 0.2);
          back.to(0.25, 0.8);
          const q = s.label('多少条？', [640, 330], { size: 110, c: 'gold', weight: 700 });
          q.pop(0.5);
          s.at('how', 3.2);
          q.hide(0.3);
          const coin = s.coin([640, 330], '正', { r: 120, c: 'gold' });
          s.at('how', 3.6);
          coin.pop(0.4);
          coin.flip('反', 1.2, { up: 60, n: 3 });
        },
      },
      {
        title: '先抛十次',
        say: '抛硬币，[f]正面的次数除以总次数，叫频率。[go]抛一次，算一次。[jump]反面，是 0；来个正面，一下跳到 0.5；又掉下去，又窜上来。[ten]十次抛完，停在 0.6。[q]接着抛到两千次，这条线会怎么走？',
        draw(s) {
          const k = s.marks;
          const n = s.num(0);
          const g = chart(s, { xmax: () => 10.4, upto: () => n.v, on: (j) => (j === 0 ? 1 : 0), dots: true });
          const X = (i) => BOX.l + ((BOX.r - BOX.l) * i) / 10.4;
          const f0 = s.tex('\\dfrac{\\gold{\\text{正面次数}}}{\\text{总次数}}', [1112, 140], { size: 52 });
          const nm = s.label('频率', [1112, 254], { size: 48, weight: 700 });
          const big = s.coin([520, 270], '正', { r: 120, c: 'gold' });
          s.at(0).group(big).pop();
          big.flip('反', 1.2, { up: 70, n: 3 });
          s.at('f', 0.2).group(f0).pop();
          s.at('f', 2.6).group(nm).pop();
          s.at('go', -0.3).group(big).hide(0.3);
          s.at('go', 0).group(g).show(0.4);
          const step = (k['ten'] - k['jump']) / 10;
          const cs = range(10).map((i) => s.coin([X(i + 1), 562], '正', { r: 30, c: 'gold' }));
          range(10).forEach((i) => {
            s.at('jump', i * step);
            cs[i].pop(0.15);
            cs[i].flip(FIRST[i] ? '正' : '反', Math.min(0.5, step * 0.7), { up: 26, n: 2 });
            n.to(i + 1, step * 0.3, { delay: Math.min(0.5, step * 0.7) });
          });
          const m = () => clamp(Math.floor(n.v + 0.02), 0, 10);
          const live = s.tex(() => {
            const u = Math.max(1, m());
            return `\\dfrac{\\gold{${FIRST.slice(0, u).filter(Boolean).length}}}{${u}}=${+RUNS[0].f[u - 1].toFixed(2)}`;
          }, [1106, 420], { size: 66 });
          s.at('jump', 0.6).group(live).show(0.3);
          s.at('ten', 0.3).group(live).pulse(0.9, { by: 1.25 });
          s.at('q', 1.2);
          s.label('？', [962, Yf(0.6)], { size: 66, c: 'gold', weight: 700 }).pop(0.5);
          s.group(cs).pulse(0.5, { by: 1.2, gap: 0.12 });
        },
        ask: { q: '接着抛到两千次，这条频率的线会怎么走？', options: ['一直这样大起大落', '晃得越来越小，挨着 0.5', '抛够次数就停在 0.5 不动'], answer: 1, why: '不用争，接着抛，让线自己走给你看。' },
      },
      {
        title: '抛到两千次',
        say: '接着抛，[zoom]镜头往后拉。一百次，五百次，[two]两千次。线越走越平，挨着 0.5。[more]再换四枚硬币重新抛，[five]开头各跳各的，后来全挤到一块儿。[not]没有一条正好停在 0.5，只是晃得越来越小。[run]可要是连着出了五个正面，下一次呢？',
        draw(s) {
          const k = s.marks;
          const n = s.num(10, { min: 10, max: N, step: 10, label: '抛的次数', fmt: (v) => String(Math.round(v)) });
          const four = s.num(0);
          const lit = (j) => (j === 0 ? 1 : clamp(four.v * 4 - (j - 1)));
          const g = chart(s, { xmax: () => Math.max(10, n.v), upto: () => Math.max(10, n.v), on: lit, ticks: true });
          s.at(0).group(g).show(0.3);
          s.label(() => `${Math.round(n.v)} 次`, [1096, 74], { size: 48, weight: 700 }).show();
          const row = HUE.map((h, j) => s.label(() => RUNS[j].f[clamp(Math.round(n.v), 1, N) - 1].toFixed(3), [1096, 160 + j * 66], { size: 48, c: h, weight: 700 }));
          row[0].show();
          const d = k['two'] - k['zoom'];
          s.at('zoom', 0.1);
          n.to(100, d * 0.5, { ease: 'in' });
          n.to(500, d * 0.42, { delay: d * 0.52 });
          s.at('two', -0.1);
          n.to(N, 2);
          s.at('more', 0);
          n.to(10, 1);
          s.at('more', 0.9);
          four.to(1, 1, { ease: 'lin' });
          row.slice(1).forEach((l, j) => l.show(0.3, { delay: 0.1 + j * 0.25 }));
          s.at('five', 0);
          n.to(60, 1.4, { ease: 'lin' });
          n.to(N, 2.6, { delay: 1.5, ease: 'in' });
          s.at('not', 0.4).group(row).pulse(0.6, { by: 1.18, gap: 0.35 });
          s.at('run', 0.1);
          const cs = range(6).map((i) => s.coin([305 + i * 88, 586], i < 5 ? '正' : '？', { r: 36, c: i < 5 ? 'gold' : 'dim' }));
          s.group(cs.slice(0, 5)).pop(0.3, { gap: 0.18 });
          s.at('run', 1.6);
          cs[5].pop(0.4);
          cs[5].pulse(0.8, { by: 1.25, delay: 0.6 });
          cs[5].pulse(0.8, { by: 1.25, delay: 1.6 });
        },
        ask: { q: '连着出了五个正面，下一次出正面的机会有多大？', options: ['比一半小，该轮到反面了', '还是一半', '比一半大，手气正旺'], answer: 1, why: '刚才那两千次都记着呢，翻出来查一查就知道。' },
      },
      {
        title: '硬币没有记忆',
        say: `翻出那两千次的记录，[lit]亮的是正面。[find]把连出五个正面的地方都找出来，[next]看紧跟着的那一次：[res]正面 ${NEXT[0].length} 回，反面 ${NEXT[1].length} 回，差不多一半一半。硬币没有记忆。[dil]那开头多出来的正面，去哪了？[d1]十次里多三次，频率是 0.8；[d2]两千次里还是多这三次，只有 0.5015。[d3]没人补偿它，是被冲淡了。`,
        draw(s) {
          const COL = 80;
          const U = 14.4;
          const L = 640 - (COL * U) / 2;
          const T = 44;
          const at = (i) => [L + (i % COL) * U, T + Math.floor(i / COL) * U];
          const slot = new Map();
          NEXT.forEach((list, r) => list.forEach((i, j) => slot.set(i, [250 + j * 33, 464 + r * 74])));
          const [nShow, nHeads, nDim, nRing, nGo] = range(5).map(() => s.num(0));
          s.at(0);
          nShow.to(N, 2.2, { ease: 'lin' });
          s.at('lit', 0.1);
          nHeads.to(1, 0.5);
          s.at('find', 0.2);
          nDim.to(1, 0.8);
          s.at('next', 0.1);
          nRing.to(1, 0.5);
          s.at('res', -0.5);
          nGo.to(1, 1.3);
          const rec = s.custom((ctx, { c }) => {
            const show = nShow.v;
            const heads = nHeads.v;
            const dim = nDim.v;
            const ring = nRing.v;
            for (let i = 0; i < show; i++) {
              const [x, y] = at(i);
              const run = INRUN.has(i);
              const up = FIRST[i];
              const al = up ? lerp(0.25, 0.85, heads) : 0.25;
              ctx.fillStyle = c(up && heads > 0 ? 'gold' : 'dim', run ? 1 : al * lerp(1, 0.2, dim));
              ctx.fillRect(x + 1, y + 1, U - 2.4, U - 2.4);
            }
            AFTER.forEach((i) => {
              if (ring <= 0) return;
              const e = nGo.v;
              const [x, y] = at(i);
              const [x2, y2] = slot.get(i);
              const w = lerp(U + 3, 27, e);
              const cx = lerp(x + U / 2, x2, e);
              const cy = lerp(y + U / 2, y2, e);
              ctx.fillStyle = c('bg', ring);
              ctx.fillRect(cx - w / 2, cy - w / 2, w, w);
              ctx.fillStyle = c(FIRST[i] ? 'gold' : 'blue', ring * 0.75);
              ctx.fillRect(cx - w / 2, cy - w / 2, w, w);
              ctx.strokeStyle = c(FIRST[i] ? 'gold' : 'blue', ring);
              ctx.lineWidth = 2.5;
              ctx.strokeRect(cx - w / 2, cy - w / 2, w, w);
            });
          });
          s.at(0).group(rec).show(0.2);
          const tag = [s.label(`正 ${NEXT[0].length}`, [150, 464], { size: 46, c: 'gold', weight: 700 }), s.label(`反 ${NEXT[1].length}`, [150, 538], { size: 46, c: 'blue', weight: 700 })];
          s.at('res', 0.6).group(tag).pop(0.4, { gap: 0.9 });
          s.at('dil', 0).group(rec, tag).hide(0.4);
          // 一根条子总长不变：多出来的三次，在总数里越来越窄
          const lg = s.num(1); // 总次数的常用对数
          const tot = () => 2 * Math.round(10 ** lg.v / 2);
          const f = () => 0.5 + 3 / tot();
          const [A, B] = [140, 1140];
          const [y0, h0] = [300, 120];
          const bar = s.custom((ctx, { c }) => {
            const m = tot();
            const half = (A + B) / 2;
            ctx.fillStyle = c('gold', 0.45);
            ctx.fillRect(A, y0, half - A, h0);
            ctx.fillStyle = c('pink', 0.9);
            ctx.fillRect(half, y0, Math.max(1.5, (3 / m) * (B - A)), h0);
            ctx.fillStyle = c('blue', 0.3);
            ctx.fillRect(half + (3 / m) * (B - A), y0, B - half - (3 / m) * (B - A), h0);
            if (m <= 90) {
              ctx.strokeStyle = c('bg', clamp((90 - m) / 40));
              ctx.lineWidth = 3;
              for (let i = 1; i < m; i++) {
                const x = A + ((B - A) * i) / m;
                ctx.beginPath();
                ctx.moveTo(x, y0);
                ctx.lineTo(x, y0 + h0);
                ctx.stroke();
              }
            }
            ctx.strokeStyle = c('ink', 1);
            ctx.lineWidth = 4;
            ctx.setLineDash([12, 8]);
            ctx.beginPath();
            ctx.moveTo(half, y0 - 44);
            ctx.lineTo(half, y0 + h0 + 44);
            ctx.stroke();
          });
          s.at('dil', 0.5).group(bar).show(0.4);
          s.label('一半', [640, 454 + 38], { size: 36 }).show();
          const ex = s.label('多出 3 次', [() => 640 + (1.5 / tot()) * (B - A), 222], { size: 44, c: 'pink', weight: 700, dir: 'right', gap: 0 });
          s.at('dil', 1).group(ex).pop();
          const tx = s.label(() => `抛 ${tot()} 次`, [330, 130], { size: 56, weight: 700 });
          const fx = s.label(() => `频率 ${+f().toFixed(4)}`, [930, 130], { size: 56, weight: 700, c: 'gold' });
          s.at('d1', 0).group(tx, fx).pop();
          s.at('d2', 0.2);
          lg.to(Math.log10(N), 3.4, { ease: 'lin' });
          s.at('d3', 0.3).group(ex).pulse(0.8, { by: 1.2 });
          s.label('冲淡，不是补偿', [640, 576], { size: 50, c: 'gold', weight: 700 }).pop(0.5, { delay: 0.6 });
        },
      },
      {
        title: '图钉只能抛',
        say: '硬币两面一样，不抛也知道是一半。[pin]图钉呢？钉尖朝上和钉尖着地，机会不一样大，只能抛。[d1]抛 50 次，朝上的频率是 0.62；[h]一百次，0.58；[d2]抛到两千次，[st]稳在 0.61 附近。[est]那就拿 0.61，当作朝上的概率。',
        draw(s) {
          const n = [50, 100, 200, 500, 1000, 2000];
          const f = [0.62, 0.58, 0.61, 0.608, 0.612, 0.609];
          const X = (i) => 330 + i * 166;
          const Y = (v) => lerp(410, 70, (v - 0.5) / 0.2);
          const tack = (x, y, z, ang, c0) => s.custom((ctx, { c }) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(ang);
            ctx.scale(z, z);
            ctx.fillStyle = c('dim', 1);
            ctx.beginPath();
            ctx.moveTo(-5, -6);
            ctx.lineTo(0, -80);
            ctx.lineTo(5, -6);
            ctx.fill();
            ctx.fillStyle = c(c0, 0.9);
            ctx.beginPath();
            ctx.roundRect(-45, -7, 90, 14, 6);
            ctx.fill();
            ctx.restore();
          });
          const tilt = PI - Math.atan2(80, 45);
          const floor = s.line([180, 440], [1100, 440], { c: 'faint', w: 6 });
          const c1 = s.coin([640, 290], '正', { r: 120, c: 'gold' });
          s.at(0).group(c1).pop();
          c1.flip('反', 1.4, { up: 60, n: 3 });
          s.at('pin', -0.3).group(c1).hide(0.3);
          const a = tack(400, 424, 2.4, 0, 'orange');
          const b = tack(850, 440 - 39.2 * 2.4 - 6, 2.4, tilt, 'blue');
          const la = s.label('钉尖朝上', [400, 510], { size: 46, c: 'orange', weight: 700 });
          const lb = s.label('钉尖着地', [880, 510], { size: 46, c: 'blue', weight: 700 });
          s.at('pin', 0).group(floor).show();
          s.at('pin', 0.9).group(a, la).pop();
          s.at('pin', 1.9).group(b, lb).pop();
          s.at('d1', -0.4).group(floor, a, b, la, lb).hide(0.3);
          // 频率图
          const grid = [0.5, 0.6, 0.7].map((v) => [s.line([250, Y(v)], [1220, Y(v)], { c: 'faint', w: 2.5, glow: 0 }), s.label(String(v), [196, Y(v)], { size: 32, c: 'dim' })]);
          s.at('d1', 0).group(grid, s.label('抛的次数', [130, 484], { size: 34, c: 'dim' }), s.label('频率', [130, 560], { size: 34, c: 'orange' })).show(0.4);
          const small = tack(110, 130, 0.95, 0, 'orange');
          small.show();
          const seg = f.slice(1).map((v, i) => s.line([X(i), Y(f[i])], [X(i + 1), Y(v)], { c: 'orange', w: 5 }));
          const dot = f.map((v, i) => s.dot([X(i), Y(v)], { c: 'orange', r: 12 }));
          const top = n.map((v, i) => s.label(String(v), [X(i), 484], { size: 40 }));
          const val = f.map((v, i) => s.label(String(v), [X(i), 560], { size: 44, c: 'orange', weight: 700 }));
          const put = (i, d = 0) => {
            if (i) seg[i - 1].draw(0.35, { delay: d });
            s.group(dot[i], top[i], val[i]).pop(0.3, { delay: d + (i ? 0.25 : 0) });
          };
          s.at('d1', 0.4);
          put(0);
          s.at('h', 0);
          put(1);
          s.at('d2', 0);
          [2, 3, 4, 5].forEach((i, j) => put(i, j * 0.36));
          s.at('st', 0.2);
          s.line([250, Y(0.61)], [1220, Y(0.61)], { c: 'gold', w: 4, dash: true }).draw(0.7);
          s.at('est', 0.3);
          s.tex('P(\\text{钉尖朝上})\\approx\\gold{0.61}', [870, 330], { size: 54 }).pop();
        },
      },
      {
        title: '捞两次',
        say: '回到池塘。[one]先捞 60 条，每条都做上记号，[back]放回去，混匀。[two]再捞 60 条，[count]有记号的 12 条，正好五条里有一条。[whole]那整个池塘，大概也是五条里有一条。[calc]有记号的一共 60 条，全池塘就大约 300 条。',
        draw(s) {
          const box = [44, 60, 690, 552];
          const A = scatter(...box, 22.5, 21);
          const B = scatter(...box, 22.5, 22);
          const tray = (j) => [798 + (j % 12) * 37, 108 + Math.floor(j / 12) * 44];
          // 第二次捞上来的 60 条，有记号的排在最前面，正好一整行
          const got = CATCH[0].slice(0, 60).sort((a, b) => (a < MARK ? 0 : 1) - (b < MARK ? 0 : 1) || a - b);
          const seat = new Map(got.map((id, j) => [id, j]));
          const ez = (p) => p * p * (3 - 2 * p);
          // 60 条鱼一条接一条地动身：p 从 0 走到 1，第 j 条晚一点出发
          const late = (p, j) => clamp(p * 2 - j / MARK);
          const [up1, tag, rel, home, up2] = range(5).map(() => s.num(0));
          s.at('one', 0.1);
          up1.to(1, 1.3, { ease: 'lin' });
          s.wait(1.3);
          tag.to(MARK, 0.9, { ease: 'lin' });
          s.at('back', 0.1);
          rel.to(1, 1.1, { ease: 'lin' });
          home.to(1, 1.7);
          s.at('two', 0.1);
          up2.to(1, 1.3, { ease: 'lin' });
          const swell = s.num(0); // 讲到整个池塘时，有记号的鱼一起鼓两下
          s.at('whole', 0.3);
          range(3).forEach((i) => {
            swell.to(0.45, 0.45, { delay: i });
            swell.to(0, 0.5, { delay: i + 0.45 });
          });
          const pond = s.custom((ctx, { t, c }) => {
            water(ctx, c, ...box);
            for (let i = FISH - 1; i >= 0; i--) {
              const [dx, dy, d] = drift(i, t, 8);
              const mix = home.v;
              let x = lerp(A[i][0], B[i][0], mix) + dx;
              let y = lerp(A[i][1], B[i][1], mix) + dy;
              let len = 23;
              let dir = d;
              const inTray = (j, p) => {
                const [X, Y] = tray(j);
                x = lerp(x, X, p);
                y = lerp(y, Y, p);
                len = lerp(23, 31, p);
                if (p > 0.5) dir = 1;
              };
              if (i < MARK) inTray(i, ez(late(up1.v, i)) * (1 - ez(late(rel.v, i))));
              if (seat.has(i)) inTray(seat.get(i), ez(late(up2.v, seat.get(i))));
              const red = i < tag.v;
              fish(ctx, x, y, red && !(seat.has(i) && up2.v > 0) ? len * (1 + swell.v) : len, dir, red ? c('red', 1) : c('ink', 0.72));
            }
          });
          s.at(0).group(pond).show(0.5);
          const n1 = s.label('60 条，做上记号', [1000, 380], { size: 46, c: 'red', weight: 700 });
          s.at('one', 1.5).group(n1).pop();
          s.at('back', 0).group(n1).hide(0.3);
          s.at('two', 0.8);
          const row = s.rect(774, 86, 452, 44, { c: 'red', w: 4, r: 10 });
          const f = s.tex('\\dfrac{\\red{12}}{60}=\\dfrac15', [1000, 376], { size: 58 });
          s.at('count', 0.1).group(row).draw(0.5);
          s.at('count', 1.4).group(f).pop();
          s.at('calc', 1.6);
          const r = s.tex('\\red{60}\\div\\dfrac15=\\gold{300}', [1000, 540], { size: 60 });
          r.pop();
          s.at('calc', 3.4).group(r).pulse(0.8, { by: 1.12 });
        },
      },
      {
        title: '只是估计',
        say: '再捞一次，[r2]有记号的只有 9 条，估出来是 400。[many]捞上 30 次，有大有小。[true]谜底是 320 条，它们就围着谜底晃。[big]每次多捞些，晃得就小。[sum]频率每次会变，概率是固定的；试得越多，频率晃得越小，就越能靠它去猜概率。',
        draw(s) {
          const m = s.num(60, { min: 60, max: 240, step: 30, label: '每次捞几条', fmt: (v) => String(Math.round(v)) });
          const X = (v) => 110 + ((v - 150) / 500) * 1060;
          const Y = 520;
          const BIN = 12.5;
          // 每一档把 30 个估计值码成点堆，档与档之间平滑过渡
          const lay = range(60, 241, 30).map((q) => {
            const pile = {};
            return range(30).map((r) => {
              const b = Math.round(guess(r, q) / BIN);
              pile[b] = (pile[b] ?? 0) + 1;
              return [X(b * BIN), Y - 20 - (pile[b] - 1) * 27];
            });
          });
          const pos = (r) => {
            const u = clamp(((m.over == null ? m.v : Math.round(m.over / 30) * 30) - 60) / 30, 0, 6);
            const i = Math.min(5, Math.floor(u));
            return [0, 1].map((z) => lerp(lay[i][r][z], lay[i + 1][r][z], u - i));
          };
          s.at(0);
          s.line([70, Y], [1210, Y], { c: 'dim', w: 5 }).draw(0.6);
          range(200, 601, 100).forEach((v) => {
            s.line([X(v), Y], [X(v), Y + 14], { c: 'dim', w: 4 }).show();
            s.label(String(v), [X(v), Y + 44], { size: 34, c: 'dim' }).show();
          });
          s.label('估出的条数', [640, 612], { size: 34, c: 'dim' }).show();
          const dots = range(30).map((r) => s.dot(() => pos(r), { c: 'blue', r: 12 }));
          const tip = [s.label('300', [X(300), 420], { size: 46, c: 'blue', weight: 700 }), s.label('400', [X(400), 420], { size: 46, c: 'blue', weight: 700 })];
          s.at(0.5).group(dots[0], tip[0]).pop();
          s.at('r2', 1.4).group(dots[1], tip[1]).pop();
          s.at('many', 0).group(tip).hide(0.3);
          dots.slice(2).forEach((d, i) => d.pop(0.25, { delay: 0.1 + i * 0.08 }));
          s.at('true', 0.2);
          const line = s.line([X(320), 150], [X(320), Y], { c: 'gold', w: 5, dash: true });
          line.draw(0.5);
          s.label('谜底 320', [X(320), 112], { size: 52, c: 'gold', weight: 700 }).pop(0.4, { delay: 0.5 });
          const each = s.label(() => `每次捞 ${Math.round(m.over == null ? m.v : Math.round(m.over / 30) * 30)} 条`, [990, 112], { size: 46, c: 'blue', weight: 700 });
          s.at('big', -0.1).group(each).show();
          m.to(240, 2.4, { ease: 'lin' });
          s.at('sum', 0.4);
          m.to(60, 2, { ease: 'lin' });
          m.to(240, 3, { delay: 3, ease: 'lin' });
        },
      },
    ],
  };
};
