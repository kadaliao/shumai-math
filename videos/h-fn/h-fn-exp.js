// 指数与指数函数
// 核心画面：一张纸不停对折，镜头不停后退，高楼、珠峰、地球一个个缩到脚边，第 42 次越过月亮；往左走则一边除以 2 一边放大，曲线的样子始终不变
export default ({ PI, range, lerp, clamp }) => {
  const HC = 'gold'; // 厚度、高度
  const SC = 'blue'; // 步数，也就是指数
  const BC = 'pink'; // 每一步乘的倍数，也就是底数
  const thick = (n) => 1e-4 * 2 ** n; // 米
  const sig = (v) => String(+v.toPrecision(3));
  const say = (h) => (h < 0.01 ? `${sig(h * 1000)} 毫米` : h < 1 ? `${sig(h * 100)} 厘米` : h < 1000 ? `${sig(h)} 米` : h < 1e7 ? `${sig(h / 1000)} 千米` : `${sig(h / 1e7)} 万千米`);

  /** 从横轴长起来的一根柱子，w 是像素宽 */
  const col = (s, g, x, h, w, name, al) => s.custom((ctx, { c, p }) => {
    const [X, Y0] = g.P([x, 0]);
    const H = (Y0 - g.P([x, typeof h === 'function' ? h() : h])[1]) * p;
    ctx.fillStyle = c(name, al);
    ctx.fillRect(X - w / 2, Y0 - H, w, H);
  });

  return {
    scenes: [
      {
        title: '一张纸',
        say: '一张普通的纸，厚 0.1 毫米。[f1]对折一次，厚度变成 2 倍；[f2]再折一次，又是 2 倍。[f7]折到第 7 次，也才 1 厘米多。[q]假如这张纸足够大，可以一直折下去，折 42 次，会有多厚？',
        draw(s) {
          const q = s.num(0);
          const B = 540;
          const T0 = 1.9;
          s.at(0.1);
          const paper = s.custom((ctx, { c }) => {
            const k = Math.min(6, Math.floor(q.v + 1e-6));
            const u = clamp(q.v - k, 0, 1);
            const W = [640, 320, 160][Math.min(k, 2)];
            const T = Math.max(3, T0 * 2 ** k);
            const slab = (x, y, w) => {
              ctx.fillStyle = c(HC, 0.3);
              ctx.fillRect(x, y, w, T);
              ctx.strokeStyle = c(HC, 0.55);
              ctx.lineWidth = 1;
              const n = Math.min(2 ** k, Math.floor(T / 5));
              for (let i = 1; i < n; i++) {
                ctx.beginPath();
                ctx.moveTo(x, y + (T * i) / n);
                ctx.lineTo(x + w, y + (T * i) / n);
                ctx.stroke();
              }
              ctx.strokeStyle = c(HC);
              ctx.lineWidth = 3;
              ctx.strokeRect(x, y, w, T);
            };
            ctx.save();
            if (k < 2) {
              ctx.translate(640 + (u * W) / 4, B - T);
              slab(-W / 2, 0, W / 2);
              ctx.rotate(-PI * u);
              slab(0, 0, W / 2);
            } else {
              ctx.translate(640, B - T);
              slab(-W / 2, 0, W);
              if (u > 0.001) {
                ctx.globalAlpha = clamp(u * 3, 0, 1);
                slab(-W / 2, -T - (1 - u) * 90, W);
              }
            }
            ctx.restore();
          });
          paper.show(0.3);
          s.line([120, B + 3], [1160, B + 3], { c: 'dim', w: 4 }).draw(0.6);
          const cnt = s.label(() => `对折 **${Math.floor(q.v + 0.02)}** 次`, [420, 120], { size: 60, c: SC });
          const val = s.label(() => (q.v > 7.5 ? '厚 **?**' : `厚 **${say(thick(Math.floor(q.v + 0.02)))}**`), [860, 120], { size: 60, c: HC });
          cnt.show(0.3, { delay: 0.3 });
          val.show(0.3, { delay: 0.3 });
          s.at('f1', 0.1);
          q.to(1, 1.4);
          s.at('f2', 0.1);
          q.to(2, 1.3);
          s.at('f7', -0.5);
          range(3, 8).forEach((k, i) => q.to(k, 0.55, { delay: i * 0.6 }));
          s.at('q', 0.2);
          val.pulse(0.8, { by: 1.2 });
          s.at('q', 2);
          // 只让计数往上跳，纸停在第 7 次
          const more = s.num(7);
          cnt.hide(0.2);
          val.hide(0.2);
          s.label(() => `对折 **${Math.round(more.v)}** 次`, [420, 120], { size: 60, c: SC }).show(0.2);
          s.label('厚 **？**', [860, 120], { size: 60, c: HC }).show(0.2);
          more.to(42, 2.4);
          s.arrow([640, 280], [640, 176], { c: HC, w: 7 }).draw(0.8, { delay: 1.4 }).pulse(0.8, { by: 1.4, delay: 0.2 });
        },
        ask: { q: '一张 $0.1$ 毫米厚的纸，要是真能对折 $42$ 次，会有多厚？', options: ['一层楼那么高', '跟珠穆朗玛峰差不多', '比地球到月亮还远'], answer: 2, why: '$0.1$ 毫米乘上 $42$ 个 $2$，约 $44$ 万千米；月亮离我们约 $38$ 万千米。' },
      },
      {
        title: '镜头往后退',
        say: '一次一次折。[n10]10 次，10 厘米；[n20]20 次，105 米，一座高楼；[n27]27 次，翻过珠穆朗玛峰。[n42]镜头再往后退，连地球都缩成了一颗小球：第 42 次，44 万千米，越过了月亮。[last]而且最后这一折，自己就添了 22 万千米，等于前面所有的总和。',
        draw(s) {
          const n = s.num(4, { min: 1, max: 42, step: 1, label: '对折次数', fmt: (v) => String(Math.round(v)) });
          const B = 600;
          const TOP = 430;
          const px = (h) => (h / thick(n.v)) * TOP;
          s.at(0);
          s.line([40, B + 3], [1240, B + 3], { c: 'dim', w: 4 }).show(0.3);
          const things = [
            { name: '杯子', h: 0.09, x: 590, draw: (ctx, c, H) => { const w = H * 0.8; ctx.strokeStyle = c('green'); ctx.fillStyle = c('green', 0.25); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w / 2, -H); ctx.lineTo(-w * 0.42, 0); ctx.lineTo(w * 0.42, 0); ctx.lineTo(w / 2, -H); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = Math.max(3, H * 0.06); ctx.beginPath(); ctx.arc(w * 0.5, -H * 0.52, H * 0.22, -1.35, 1.55); ctx.stroke(); } },
            { name: '人', h: 1.7, x: 600, draw: (ctx, c, H) => { ctx.strokeStyle = c('green'); ctx.fillStyle = c('green'); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, H * 0.035); ctx.beginPath(); ctx.arc(0, -H * 0.9, H * 0.09, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -H * 0.82); ctx.lineTo(0, -H * 0.42); ctx.lineTo(-H * 0.12, 0); ctx.moveTo(0, -H * 0.42); ctx.lineTo(H * 0.12, 0); ctx.moveTo(-H * 0.16, -H * 0.5); ctx.lineTo(0, -H * 0.74); ctx.lineTo(H * 0.16, -H * 0.5); ctx.stroke(); } },
            { name: '高楼', h: 100, x: 740, draw: (ctx, c, H) => { const w = H * 0.34; ctx.fillStyle = c('green', 0.22); ctx.fillRect(-w / 2, -H, w, H); ctx.strokeStyle = c('green'); ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -H, w, H); if (H > 60) { ctx.fillStyle = c('green', 0.6); for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) ctx.fillRect(-w / 2 + w * (0.12 + j * 0.21), -H + H * (0.04 + i * 0.08), w * 0.12, H * 0.04); } } },
            { name: '珠穆朗玛峰', h: 8849, x: 900, draw: (ctx, c, H) => { ctx.fillStyle = c('green', 0.25); ctx.strokeStyle = c('green'); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-H * 0.7, 0); ctx.lineTo(-H * 0.22, -H * 0.66); ctx.lineTo(-H * 0.12, -H * 0.6); ctx.lineTo(0, -H); ctx.lineTo(H * 0.2, -H * 0.55); ctx.lineTo(H * 0.3, -H * 0.6); ctx.lineTo(H * 0.75, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); } },
            { name: '地球', h: 1.2742e7, x: 700, draw: (ctx, c, H) => { ctx.fillStyle = c('green', 0.3); ctx.strokeStyle = c('green'); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -H / 2, H / 2, 0, 7); ctx.fill(); ctx.stroke(); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, -H / 2, H * 0.2, H / 2, 0, 0, 7); ctx.moveTo(-H / 2, -H / 2); ctx.lineTo(H / 2, -H / 2); ctx.stroke(); } },
            { name: '月亮', h: 3.844e8, x: 1080, draw: (ctx, c, H) => { ctx.strokeStyle = c('ink', 0.5); ctx.lineWidth = 3; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -H + 26); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = c('ink', 0.85); ctx.beginPath(); ctx.arc(0, -H, 26, 0, 7); ctx.fill(); ctx.fillStyle = c('ink', 0.2); } },
          ];
          things.forEach((t) => {
            s.custom((ctx, { c }) => {
              const H = px(t.h);
              if (H < 3 || H > 6000) return;
              ctx.save();
              ctx.beginPath();
              ctx.rect(400, 120, 860, B - 120);
              ctx.clip();
              ctx.translate(t.x, B);
              t.draw(ctx, c, H);
              ctx.restore();
            }).show(0.3);
            const up = t.name === '月亮' ? 34 : 8;
            s.label(() => (px(t.h) > 9 && px(t.h) < 440 ? t.name : ''), () => [t.x, B - clamp(px(t.h), 0, 440) - up], { size: 36, dir: 'up', gap: 4, c: t.name === '月亮' ? 'ink' : 'green' }).show(0.3);
          });
          // 纸塔：每条横线是一次对折留下的高度
          s.custom((ctx, { c }) => {
            ctx.fillStyle = c(HC, 0.28);
            ctx.fillRect(250, B - TOP, 100, TOP);
            ctx.strokeStyle = c(HC);
            ctx.lineWidth = 4;
            ctx.strokeRect(250, B - TOP, 100, TOP);
            ctx.lineWidth = 2.5;
            for (let k = Math.floor(n.v); k > n.v - 8 && k >= 0; k--) {
              const y = B - TOP * 2 ** (k - n.v);
              ctx.strokeStyle = c(HC, 0.8);
              ctx.beginPath();
              ctx.moveTo(250, y);
              ctx.lineTo(350, y);
              ctx.stroke();
            }
          }).show(0.3);
          s.label(() => `对折 **${Math.round(n.v)}** 次`, [440, 62], { size: 56, c: SC }).show(0.3);
          const val = s.label(() => `厚 **${say(thick(Math.round(n.v)))}**`, [860, 62], { size: 56, c: HC });
          val.show(0.3);
          const go = (m, v, off) => {
            s.at(m, off);
            return (d) => n.to(v, d, { ease: 'io' });
          };
          s.at(0.3);
          n.to(10, Math.max(1.4, s.marks.n10 + 0.2));
          go('n20', 20, -0.7)(1.5);
          s.at('n27', -0.8);
          n.to(27, 1.6);
          s.at('n42', 0);
          n.to(42, Math.max(4, s.span('n42', 'last') - 1.6), { ease: 'io' });
          s.at('last', -0.1);
          const half = s.rect(250, B - TOP, 100, TOP / 2, { c: BC, w: 5, fill: 0.55 });
          half.show(0.5);
          s.label('最后一折', [128, B - TOP * 0.75 - 26], { size: 40, c: BC }).show(0.4, { delay: 0.3 });
          s.label(() => say(thick(Math.round(n.v)) / 2), [128, B - TOP * 0.75 + 26], { size: 34, c: BC }).show(0.4, { delay: 0.8 });
          half.pulse(0.8, { delay: 1.2 });
          s.brace([250, B - TOP / 2 + 4], [250, B], { c: HC, side: -1, off: 8, h: 14 }).draw(0.7, { delay: 2.4 });
          s.label('前面全部', [128, B - TOP / 4], { size: 40, c: HC }).show(0.4, { delay: 2.7 });
          half.pulse(0.8, { delay: 3.8 });
        },
      },
      {
        title: '走半步，乘多少',
        say: '换成柱子看。[s0]从 1 出发，[s1]每往右一步就乘 2：2，4，8。[half]要是只走半步呢？两个半步合起来，得正好乘 2，[root]所以半步乘的是根号 2，约 1.41。[dense]四分之一步、八分之一步，都这样插进来，[curve]柱子顶上就长出一条光滑的曲线：{$y=2^x$|y 等于 2 的 x 次方}。',
        draw(s) {
          const g = s.plane({ x: [-0.35, 3.45], y: [0, 8.9], box: [60, 20, 790, 550], ticks: false, grid: false });
          const f = (x) => 2 ** x;
          const bar = (x, w, a) => col(s, g, x, f(x), w, HC, a);
          s.at(0.1);
          g.show(0.4);
          s.group(range(0, 4).map((k) => g.label(`$${k}$`, [k, 0], { dir: 'down', size: 38, c: SC }))).show(0.4, { gap: 0.1 });
          const ints = range(0, 4).map((k) => bar(k, 46, 0.85));
          const caps = range(0, 4).map((k) => g.label(`$${2 ** k}$`, [k, f(k)], { dir: 'up', size: 44, c: HC, gap: 14 }));
          s.at('s0', -0.2);
          ints[0].draw(0.4);
          caps[0].show(0.3, { delay: 0.3 });
          s.at('s1', 0);
          const hops = [];
          range(0, 3).forEach((k) => {
            const h = g.link([k, f(k)], [k + 1, f(k + 1)], { bend: 44, c: BC, w: 5, gap: 56, label: '$\\times2$', lab: { size: 40 }, lgap: 26 });
            hops.push(h);
            h.draw(0.5, { delay: 0.3 + k * 0.85 });
            ints[k + 1].draw(0.5, { delay: 0.5 + k * 0.85 });
            caps[k + 1].show(0.3, { delay: 0.9 + k * 0.85 });
          });
          s.at('half', 0);
          s.group(hops, caps.slice(2)).hide(0.3);
          s.group(ints.slice(2)).dim(0.3, 0.2);
          const hb = bar(0.5, 34, 0.6);
          const X = 1040;
          const r1 = s.tex('?\\times?=2', [X, 150], { size: 70, c: BC });
          r1.show(0.4, { delay: 0.8 });
          const mini = [[0, 0.5], [0.5, 1]].map(([a, b]) => g.link([a, 3.2], [b, 3.2], { bend: 40, c: BC, w: 5, gap: 4, label: '$\\times?$', lab: { size: 36 }, lgap: 26 }));
          s.group(mini).draw(0.6, { gap: 0.8, delay: 0.4 });
          hb.draw(0.6, { delay: 0.8 });
          s.at('root', 0.1);
          r1.hide(0.3);
          mini.forEach((m) => m.hide(0.3));
          const rt = [[0, 0.5], [0.5, 1]].map(([a, b]) => g.link([a, 3.2], [b, 3.2], { bend: 40, c: BC, w: 5, gap: 4, label: '$\\times\\sqrt2$', lab: { size: 36 }, lgap: 26 }));
          s.group(rt).show(0.3);
          const r2 = s.tex('\\pink{\\sqrt2\\times\\sqrt2}=2', [X, 150], { size: 62 });
          r2.show(0.3);
          s.tex('2^{\\blue{1/2}}=\\sqrt2\\approx1.41', [X, 290], { size: 50 }).write(0.8, { delay: 0.9 });
          s.at('dense', -0.1);
          s.group(rt, caps.slice(0, 2)).hide(0.3);
          s.group(ints.slice(2)).undim(0.3);
          s.group(bar(1.5, 34, 0.6), bar(2.5, 34, 0.6)).draw(0.5, { gap: 0.15 });
          s.group(range(0, 12).map((k) => bar(k / 4 + 0.125 + 0.125, 20, 0.45)).filter((_, k) => k % 2 === 0)).draw(0.4, { gap: 0.1, delay: 0.7 });
          s.group(range(0, 12).map((k) => bar(k / 4 + 0.125, 11, 0.38))).draw(0.4, { gap: 0.07, delay: 1.5 });
          s.at('curve', 0.1);
          const cv = g.curve(f, [-0.35, 3.13], { c: HC, w: 8 });
          cv.draw(1.6);
          const eq = s.tex('y=\\pink{2}^{\\blue{x}}', [X, 470], { size: 100 });
          eq.write(0.8, { delay: 0.8 });
          eq.pulse(0.9, { by: 1.12, delay: 2.4 });
        },
        ask: { q: '往右一步乘 $2$，往左一步就除以 $2$。一直往左走，会走到 $0$ 以下吗？', options: ['会，走到负数那边，得数也变成负的', '走到某一步，正好等于 $0$', '永远大于 $0$'], answer: 2, why: '一个正数除以 $2$，还是正数。跟着往左追，看看离地面还剩多少。' },
      },
      {
        title: '往左追',
        say: '往左走，每步除以 2：[l1]二分之一，[l2]四分之一，[l3]八分之一。[pit]看清楚，2 的负 3 次方不是负数，它是除了 3 次。[zoom]越来越矮，总该贴地了吧？往左追，边追边放大。[same]放大一千倍，曲线的样子居然一点没变：永远差一点点，永远到不了 0。',
        draw(s) {
          const z = s.num(0, { min: 0, max: 12, step: 1, label: '往左追几步', fmt: (v) => String(Math.round(v)) });
          const [X0, U, B, K] = [900, 158, 560, 178];
          const X = (k) => X0 + (k + z.v) * U;
          const Hh = (k) => K * 2 ** (k + z.v);
          s.at(0);
          s.line([30, B], [1250, B], { c: 'dim', w: 4 }).show(0.3);
          const inx = (k) => X(k) > 40 && X(k) < 1120;
          const bars = range(-25, 2).map((k) => {
            const b = s.custom((ctx, { c, p }) => {
              if (!inx(k)) return;
              ctx.fillStyle = c(HC, 0.75);
              ctx.fillRect(X(k) - 24, B - Hh(k) * p, 48, Hh(k) * p);
            });
            const t = s.label(() => (inx(k) && X(k) > 125 ? (k >= 0 ? `$${2 ** k}$` : `$\\frac{1}{${2 ** -k}}$`) : ''), () => [clamp(X(k), 40, 1120) - (k >= 0 ? 24 : 44), B - Math.min(420, Hh(k)) - 14], { dir: 'up', size: 46, c: HC, gap: 4 });
            const e = s.label(() => (inx(k) ? `$${k}$` : ''), () => [clamp(X(k), 40, 1120), B + 10], { dir: 'down', size: 38, c: SC, gap: 2 });
            return { k, b, t, e };
          });
          const of = (k) => bars[k + 25];
          const put = (k, d = 0) => {
            const o = of(k);
            o.b.draw(0.4, { delay: d });
            s.group(o.t, o.e).show(0.3, { delay: d + 0.25 });
          };
          put(1, 0.1);
          put(0, 0.5);
          [[1, -1], [2, -2], [3, -3]].forEach(([i, k]) => {
            s.at(`l${i}`, 0);
            const a = s.link([X0 + (k + 1) * U, 316], [X0 + k * U, 316], { bend: -40, c: BC, w: 5, gap: 14, label: '$\\div2$', lab: { size: 38 }, lgap: 24, flip: true });
            a.draw(0.5);
            a.hide(0.3, { delay: Math.max(0.5, s.marks.pit - s.t - 0.4) });
            put(k, 0.2);
          });
          s.at('pit', 0.1);
          const eq = s.tex('2^{\\blue{-3}}=\\dfrac{1}{2\\times2\\times2}=\\dfrac18', [370, 190], { size: 56 });
          eq.write(1);
          s.group(of(-3).b).pulse(0.8, { delay: 1.4 });
          s.at('zoom', -0.1);
          eq.hide(0.4);
          range(-25, -3).forEach((k) => s.group(of(k).t, of(k).e, of(k).b).show(0.3, { delay: k > -6 ? 0.1 : 0 }));
          const cv = s.path(() => range(61).map((i) => {
            const x = lerp(30, 1120, i / 60);
            return [x, B - K * 2 ** ((x - X0) / U)];
          }), { c: 'ink', w: 5 });
          cv.draw(1);
          s.label(() => `放大 **${Math.round(2 ** z.v)}** 倍`, [330, 130], { size: 58, c: BC }).show(0.4, { delay: 0.6 });
          s.at('zoom', 1.8);
          z.to(10, Math.max(4.4, s.span('zoom', 'same')), { ease: 'io' });
          s.at('same', 2.6);
          cv.pulse(0.9, { by: 1.5 });
          s.label('一直大于 $0$', [330, 230], { size: 50, c: 'green' }).show(0.4, { delay: 0.4 });
          z.to(12, 2.4, { delay: 0.8 });
        },
      },
      {
        title: '换一个倍数',
        say: '每步乘的倍数，叫底数，记作 a。[p0]拖动 a，左边这个点纹丝不动：一步没走，就是 1。[p1]而走一步的高度，正好是 a。[big]a 比 1 大，每步都放大，曲线一路上升；[one]等于 1，原地踏步；[small]比 1 小，每步都打折，曲线一路下降。',
        draw(s) {
          const a = s.num(2, { min: 0.3, max: 3, step: 0.1, label: '底数 $a$', fmt: (v) => v.toFixed(1) });
          const g = s.plane({ x: [-3.2, 3.2], y: [0, 5.2], box: [60, 20, 760, 550], ticks: false, grid: false });
          s.at(0.1);
          g.show(0.4);
          const X = 1040;
          const stairs = range(-3, 4).map((k) => col(s, g, k, () => Math.min(5.1, a.v ** k), 34, HC, 0.35));
          s.group(stairs).draw(0.5, { gap: 0.08 });
          const cv = g.curve((x) => a.v ** x, [-3.2, 3.2], { c: HC, w: 8 });
          cv.draw(1, { delay: 0.3 });
          s.tex(() => `y=\\pink{${a.v.toFixed(1).replace(/\.0$/, '')}}^{\\blue{x}}`, [X, 130], { size: 100 }).show(0.4, { delay: 0.6 });
          s.at('p0', 0);
          const P = g.dot([0, 1], { c: 'ink', r: 16 });
          P.pop(0.4);
          g.label('$(0,1)$', () => [lerp(-0.62, 0.62, clamp((1.12 - a.v) / 0.24, 0, 1)), 1.5], { size: 42, bg: true }).show(0.4, { delay: 0.2 });
          a.to(3, 1.1, { delay: 0.3 });
          a.to(1.5, 1.4, { delay: 1.5 });
          s.at('p1', 0);
          const Q = g.dot(() => [1, a.v], { c: BC, r: 15 });
          g.line([1, 0], () => [1, a.v], { c: BC, w: 7 }).draw(0.4);
          Q.pop(0.4);
          g.label(() => `$a=${a.v.toFixed(1)}$`, () => [1, a.v], { dir: 'right', size: 44, c: BC, bg: true, gap: 20 }).show(0.4, { delay: 0.2 });
          g.label('$1$', [1, 0], { dir: 'down', size: 38, c: SC }).show(0.4);
          a.to(2.4, 1.2, { delay: 0.8 });
          const st = (t, y, c, f) => s.label(() => (f() ? t : ''), [X, y], { size: 52, c, weight: 700 });
          const R = () => Math.round(a.v * 10) / 10;
          s.group(
            st('每步放大', 280, 'green', () => R() > 1), st('一路上升', 360, 'green', () => R() > 1),
            st('原地踏步', 320, 'ink', () => R() === 1),
            st('每步打折', 280, 'blue', () => R() < 1), st('一路下降', 360, 'blue', () => R() < 1),
          ).show(0.4);
          s.at('big', 0.2);
          a.to(3, 1.4);
          a.to(1.6, 1.4, { delay: 1.8 });
          s.at('one', -0.4);
          a.to(1, 0.9);
          s.at('small', 0);
          a.to(0.5, 1.6);
          a.to(0.3, 1.2, { delay: 2.2 });
          a.to(0.6, 1.2, { delay: 3.6 });
        },
      },
      {
        title: '指数大，得数就大吗',
        say: '考试爱问：0.8 的平方和 0.8 的立方，谁大？[pit]看见 3 比 2 大就选立方，错了。[b1]1 块钱，每走一步打八折，[b2]两步剩 0.64，[b3]三步只剩 0.512，走得越远越矮。所以先看底数过没过 1。[back]回到那张纸：0.1 毫米到月亮，听着遥不可及，[end2]其实只是乘 2，乘了 42 步。',
        draw(s) {
          const g = s.plane({ x: [-0.4, 4.6], y: [0, 1.2], box: [60, 180, 720, 380], ticks: false, grid: false });
          const f = (x) => 0.8 ** x;
          s.at(0.1);
          const A = s.tex('0.8^{\\blue{2}}', [420, 90], { size: 84 });
          const C = s.tex('0.8^{\\blue{3}}', [860, 90], { size: 84 });
          const Q = s.label('**?**', [640, 90], { size: 84, c: 'dim' });
          A.show(0.4);
          C.show(0.4, { delay: 0.8 });
          Q.pop(0.4, { delay: 1.6 });
          s.at('pit', 0.2);
          const wrong = s.tex('<', [640, 90], { size: 84, c: 'red' });
          Q.hide(0.2);
          wrong.pop(0.4);
          const cross = s.group(s.line([606, 56], [674, 124], { c: 'red', w: 8 }), s.line([674, 56], [606, 124], { c: 'red', w: 8 }));
          cross.draw(0.3, { gap: 0.15, delay: 1.7 });
          s.at('b1', -0.4);
          s.group(wrong, cross).hide(0.3);
          const ax = g.show(0.3);
          const bars = range(0, 4).map((k) => col(s, g, k, f(k), 78, HC, 0.6));
          const caps = range(0, 4).map((k) => g.label(`$${+f(k).toFixed(3)}$`, [k, f(k)], { dir: 'up', size: 42, c: HC, gap: 18 }));
          const steps = range(0, 4).map((k) => g.label(`$${k}$`, [k, 0], { dir: 'down', size: 38, c: SC }));
          const hop = range(0, 3).map((k) => g.link([k + 0.2, 0.3], [k + 0.8, 0.3], { bend: 34, c: BC, w: 5, gap: 0, label: '$\\times0.8$', lab: { size: 34, bg: true }, lgap: 18 }));
          const on = (k, d = 0) => {
            bars[k].draw(0.4, { delay: d });
            s.group(caps[k], steps[k]).show(0.3, { delay: d + 0.3 });
          };
          on(0);
          hop[0].draw(0.4, { delay: 1.2 });
          on(1, 1.5);
          s.at('b2', -0.3);
          hop[1].draw(0.4);
          on(2, 0.3);
          s.at('b3', -0.3);
          hop[2].draw(0.4);
          on(3, 0.3);
          const gt = s.tex('>', [640, 90], { size: 84, c: 'green' });
          gt.pop(0.4, { delay: 1 });
          const cv = g.curve(f, [-0.3, 4.4], { c: 'ink', w: 5 });
          cv.draw(1, { delay: 1.4 });
          const n1 = s.label('底数 $<1$', [1030, 300], { size: 50, c: BC });
          const n2 = s.label('越走越矮', [1030, 390], { size: 50, c: HC });
          s.group(n1, n2).show(0.4, { gap: 0.5, delay: 1.8 });
          s.at('back', -0.1);
          s.group(A, C, gt, ax, bars, caps, steps, hop, cv, n1, n2).hide(0.4);
          // 42 步走到月亮
          const P = (i) => {
            const u = i / 42;
            return [lerp(110, 1130, u), 560 - 430 * u ** 1.7];
          };
          s.at('back', 0.3);
          s.line([40, 580], [1240, 580], { c: 'dim', w: 4 }).show(0.4);
          s.rect(66, 570, 90, 8, { c: HC, w: 3, fill: 0.6 }).show(0.4);
          s.label('$0.1$ 毫米', [130, 500], { size: 40, c: HC }).show(0.4, { delay: 0.2 });
          const moon = s.circle([1172, 104], 44, { c: 'ink', w: 4, fill: 0.7 });
          moon.pop(0.5, { delay: 0.7 });
          s.label('$38$ 万千米', [1030, 60], { size: 40 }).show(0.4, { delay: 1 });
          const k = s.num(0);
          const dots = range(0, 43).map((i) => s.dot(P(i), { c: SC, r: i % 10 ? 7 : 11 }));
          const D = Math.max(3, s.span('back', 'end2') - 0.4);
          s.group(dots).show(0.12, { gap: D / 43, delay: 0.5 });
          s.at('end2', -0.1);
          s.tex('0.1\\times\\pink{2}^{\\blue{42}}', [420, 210], { size: 92 }).write(0.8);
          s.label(() => `第 **${Math.round(k.v)}** 步`, [420, 330], { size: 50, c: SC }).show(0.3, { delay: 0.6 });
          k.to(42, 2.2, { delay: 0.6, ease: 'lin' });
          s.dot(() => P(k.v), { c: HC, r: 17 }).show(0.2, { delay: 0.5 });
          moon.pulse(0.9, { by: 1.3, delay: 2.9 });
        },
      },
    ],
  };
};
