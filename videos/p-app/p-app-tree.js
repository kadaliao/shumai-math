// 植树问题
// 核心画面：每棵树牵住右边的一段间隔，牵到最后多出一棵；把路弯成一圈，头尾两棵合成一棵
export default ({ PI, range, lerp, clamp }) => {
  const TREE = '🌳';
  /** 画一排图标，个数和位置都可以随滑块变 */
  const icons = (s, ch, pts, size) => s.custom((ctx, { a }) => {
    ctx.globalAlpha = a;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    const z = size();
    ctx.font = `${z}px sans-serif`;
    for (const [x, y] of pts()) ctx.fillText(ch, x, y);
  });
  /** 一根锯成 n 段的木头，锯口处标上次数 */
  const log = (s, { x, y, w, h, n, num = true, gap = 20 }) => s.custom((ctx, { a, c }) => {
    const k = n();
    const u = (w - gap * (k - 1)) / k;
    ctx.globalAlpha = a;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < k; i++) {
      const X = x + i * (u + gap);
      ctx.beginPath();
      ctx.roundRect(X, y, u, h, 14);
      ctx.fillStyle = c('gold', 0.35);
      ctx.fill();
      ctx.strokeStyle = c('gold');
      ctx.lineWidth = 4;
      ctx.stroke();
      if (i && num) {
        const q = X - gap / 2;
        ctx.strokeStyle = c('green');
        ctx.lineWidth = 6;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.moveTo(q, y - 26);
        ctx.lineTo(q, y + h + 26);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = c('green');
        ctx.font = '700 44px sans-serif';
        ctx.fillText(String(i), q, y - 56);
      }
    }
  });

  return {
    scenes: [
      {
        title: '锯木头',
        say: '一根木头，[c1]锯一下，[c2]再锯一下，锯成了 3 段，[t]一共用了 6 分钟。[six]还有一根一样的木头，要锯成 6 段。[q]照这样锯，要几分钟？6 段是 3 段的 2 倍，是不是 12 分钟？',
        draw(s) {
          const x = 140;
          const w = 1000;
          const k = s.num(1);
          const A = log(s, { x, y: 170, w, h: 90, n: () => Math.round(k.v), num: false });
          s.at(0);
          A.show(0.4);
          const saw = s.icon('🪚', [x + w / 3 + 10, 90], { size: 130 });
          s.at('c1', -0.7);
          saw.show(0.3);
          s.stagger(range(3), 0.28, (i) => saw.move([0, i % 2 ? 0 : 70], 0.26));
          s.at('c1', 0.3);
          k.set(2);
          s.at('c2', -0.1);
          saw.move([w / 3, 0], 0.3);
          s.wait(0.35);
          s.stagger(range(3), 0.24, (i) => saw.move([w / 3, i % 2 ? 0 : 70], 0.22));
          s.wait(0.75);
          k.set(3);
          saw.hide(0.3, { delay: 0.3 });
          s.at('t', -0.2);
          s.label('3 段，**6** 分钟', [640, 320], { size: 54 }).show();
          s.at('six', -0.1);
          s.rect(x, 430, w, 90, { c: 'gold', fill: 0.35, w: 4 }).draw(0.7);
          s.group(range(1, 6).map((i) => s.line([x + (i * w) / 6, 430], [x + (i * w) / 6, 520], { c: 'dim', w: 4, dash: true }))).show(0.3, { gap: 0.12, delay: 0.8 });
          s.at('q');
          s.label('6 段，**?** 分钟', [640, 580], { size: 54 }).show();
        },
        ask: { q: '一根木头锯成 3 段用 6 分钟。锯成 6 段，要几分钟？', options: ['12 分钟', '15 分钟', '18 分钟'], answer: 1, why: '花时间的是“锯”，不是“段”。数一数各要锯几次，就明白了。' },
      },
      {
        title: '数锯口',
        say: '花时间的不是段，是锯。[two]锯成 3 段，只要锯 2 次，[three]6 分钟锯 2 次，一次就是 3 分钟。[six]锯成 6 段呢？数数锯口，1、2、3、4、5，锯 5 次，[ans]5 乘 3，15 分钟。[why]段数总比锯口多 1，因为最后一段，后面不用再锯了。',
        draw(s) {
          const n = s.num(3, { min: 2, max: 8, step: 1, label: '锯成', fmt: (v) => `${Math.round(v)} 段` });
          const N = () => Math.round(n.v);
          const x = 120;
          const w = 1040;
          const A = log(s, { x, y: 220, w, h: 120, n: N });
          s.at(0);
          A.show(0.5);
          const l1 = s.label(() => `**${N()}** 段`, [420, 460], { size: 68, c: 'gold' });
          const l2 = s.label(() => `锯 **${N() - 1}** 次`, [800, 460], { size: 68, c: 'green' });
          s.at('two');
          l1.show();
          l2.pop(0.5, { delay: 0.8 });
          s.at('three', 1.4);
          const f = s.tex(() => `\\green{${N() - 1}}\\times 3=${(N() - 1) * 3}`, [640, 555], { size: 88 });
          f.show();
          s.at('six');
          n.to(6, 1.4, { ease: 'lin' });
          s.at('ans');
          f.pulse(0.8, { by: 1.2 });
          s.at('why', 1.2);
          const u = (w - 20 * 5) / 6;
          s.stagger(range(5), 0.3, (i) => {
            const X = x + i * (u + 20);
            s.rect(X - 6, 205, u + 24, 150, { c: 'violet', w: 5 }).show(0.25).hide(0.25, { delay: 2.6 - i * 0.3 });
          });
          s.at('why', 3);
          s.label('最后一段', () => [x + w - (w - 20 * (N() - 1)) / N() / 2, 385], { size: 38, c: 'pink' }).pop();
        },
      },
      {
        title: '树牵着间隔走',
        say: '栽树也是一样。20 米长的路，每隔 5 米栽一棵。[div]20 除以 5，等于 4。这个 4 是 4 棵树吗？[no]不是，是 4 段间隔！[plant]把树栽上，[pair]让每棵树牵住右边的那一段，一棵牵一段，一棵牵一段……[last]最后这棵，右边没有了，它落了单。[ans]所以是 4 加 1，5 棵。',
        draw(s) {
          const X = (i) => 160 + i * 240;
          const y = 380;
          const road = s.line([X(0), y], [X(4), y], { c: 'gold', w: 12 });
          s.at(0);
          road.draw(1.2);
          const tick = range(5).map((i) => s.line([X(i), y - 18], [X(i), y + 18], { c: 'ink', w: 5 }));
          s.at(1.6);
          const all = s.label('20 米', [640, y + 70], { size: 46, c: 'gold' });
          all.show();
          s.at('div', -1);
          s.group(tick).show(0.3, { gap: 0.15 });
          s.at('div');
          const f = s.tex('20\\div 5=\\gold{4}', [640, 100], { size: 84 });
          f.write(1);
          s.at('no');
          all.hide(0.3);
          const seg = range(4).map((i) => s.label(`第 ${i + 1} 段`, [X(i) + 80, y + 60], { size: 40, c: 'gold' }));
          s.group(seg).pop(0.35, { gap: 0.25 });
          s.at('plant');
          const tr = range(5).map((i) => s.icon(TREE, [X(i), y - 68], { size: 130 }));
          s.group(tr).pop(0.4, { gap: 0.14 });
          s.at('pair', 0.4);
          const edge = range(4).map((i) => s.rect(X(i) - 72, y - 150, 232, 252, { c: 'green', w: 5 }));
          s.group(edge).draw(0.6, { gap: 0.75 });
          s.at('last');
          tr[4].pulse(1, { by: 1.35 });
          s.label('落单', [X(4), y + 60], { size: 48, c: 'pink' }).pop();
          s.at('ans');
          f.hide(0.3);
          s.tex('\\gold{4}+\\pink{1}=\\green{5}', [640, 100], { size: 92 }).pop(0.5, { delay: 0.3 });
          s.label('5 棵树', [640, 560], { size: 60, c: 'green' }).pop(0.5, { delay: 0.8 });
        },
      },
      {
        title: '两头栽不栽',
        say: '是不是永远加 1？要看两头。[a]两头都栽，4 段，5 棵。[b]一头盖了房子，那头就不栽了，正好 4 棵。[c]两头都是房子，只剩 3 棵。[long]间隔变多，变成 8 段，[cmp]9 棵、8 棵、7 棵。[key]先数有几段，再看两头，别的都不用背。',
        draw(s) {
          const n = s.num(4, { min: 1, max: 8, step: 1, label: '间隔', fmt: (v) => `${Math.round(v)} 段` });
          const N = () => Math.round(n.v);
          const x0 = 130;
          const w = 700;
          const ys = [170, 360, 550];
          const mk = (y, a, b) => {
            const pts = () => range(N() + 1).filter((i) => (a || i) && (b || i < N())).map((i) => [x0 + (i * w) / N(), y - 48]);
            const road = s.line([x0, y], [x0 + w, y], { c: 'gold', w: 8 });
            const tick = s.custom((ctx, { a: al, c }) => {
              ctx.globalAlpha = al;
              ctx.strokeStyle = c('ink');
              ctx.lineWidth = 4;
              ctx.beginPath();
              for (let i = 0; i <= N(); i++) {
                ctx.moveTo(x0 + (i * w) / N(), y - 10);
                ctx.lineTo(x0 + (i * w) / N(), y + 12);
              }
              ctx.stroke();
            });
            const home = [...(a ? [] : [s.icon('🏠', [x0, y - 46], { size: 92 })]), ...(b ? [] : [s.icon('🏠', [x0 + w, y - 46], { size: 92 })])];
            return { road: [road, tick], home, tr: icons(s, TREE, pts, () => 88) };
          };
          const R = [mk(ys[0], true, true), mk(ys[1], true, false), mk(ys[2], false, false)];
          const d = [1, 0, -1];
          const tx = d.map((k, i) => s.label(() => `**${N() + k}** 棵`, [1070, ys[i] - 62], { size: 64, c: 'green' }));
          const sx = ['段数加 1', '和段数一样', '段数减 1'].map((q, i) => s.label(q, [1070, ys[i] - 2], { size: 38, c: 'gold' }));
          s.at(0);
          s.group(R.map((r) => r.road)).show(0.4, { gap: 0.1 });
          ['a', 'b', 'c'].forEach((m, i) => {
            s.at(m, -0.2);
            if (R[i].home.length) s.group(R[i].home).pop(0.4, { gap: 0.2 });
            R[i].tr.show(0.4, { delay: 0.6 });
            tx[i].pop(0.4, { delay: 1.4 });
            sx[i].show(0.4, { delay: 1.8 });
          });
          s.at('long');
          n.to(8, 1.6, { ease: 'lin' });
          s.at('cmp', 0.2);
          s.group(tx).pulse(0.7, { by: 1.25, gap: 0.6 });
          s.at('key');
          s.group(R.map((r) => r.road[0])).pulse(0.9, { by: 2 });
          s.group(sx).pulse(0.7, { by: 1.2, gap: 0.3, delay: 1.6 });
        },
        ask: { q: '要是围着一个圆圆的池塘栽树，分成了 6 段，要栽几棵？', options: ['7 棵', '6 棵', '5 棵'], answer: 1, why: '圆圈没有头也没有尾。把一条路弯过来，看看头尾两棵会怎么样。' },
      },
      {
        title: '弯成一圈',
        say: '一条直直的路，6 段，7 棵树。[curl]现在把它弯过来，头和尾越靠越近，[meet]碰上了！第一棵和最后一棵，变成了同一棵。[lose]多出来的那棵没有了，[eq]6 段，正好 6 棵。围成一圈，不用加，也不用减。',
        draw(s) {
          const n = 6;
          const e = s.num(0);
          const L = 1020;
          const at = (q) => {
            const kap = (2 * PI * e.v) / L + 1e-6;
            const z = lerp(1, 1.38, e.v);
            const u = (q - 0.5) * L;
            return [lerp(640, 420, clamp(e.v)) + (z * Math.sin(kap * u)) / kap, lerp(360, 580, e.v) - (z * (1 - Math.cos(kap * u))) / kap];
          };
          const pond = s.circle([420, 356], 150, { c: 'blue', fill: 0.35, w: 0 });
          const road = s.path(() => range(121).map((i) => at(i / 120)), { c: 'gold', w: 10 });
          const up = (i) => () => {
            const [x, y] = at(i / n);
            return [x, y - 38];
          };
          const ring = [0, n].map((i) => s.circle(up(i), 58, { c: 'pink', w: 6 }));
          const tr = range(n + 1).map((i) => s.icon(TREE, up(i), { size: 100 }));
          s.at(0);
          road.show(0.4);
          s.group(tr).pop(0.4, { gap: 0.12 });
          const a = s.label('**6** 段', [980, 240], { size: 72, c: 'gold' });
          const b = s.label('**7** 棵', [980, 350], { size: 72, c: 'green' });
          const c1 = s.label('6 段，7 棵', [640, 500], { size: 64 });
          s.at(2);
          c1.show();
          s.at('curl', -0.2);
          c1.hide(0.3);
          s.group(ring).show(0.3);
          e.to(1, Math.max(2.2, s.span('curl', 'meet') + 0.4));
          s.at('meet', 0.5);
          pond.show(0.6);
          s.group(a, b).show(0.4);
          s.group(ring).pulse(0.8, { by: 1.8 });
          s.at('lose', 0.3);
          const b2 = b.set('**6** 棵');
          b2.pulse(0.8, { by: 1.3 });
          s.at('eq');
          s.group(ring).hide(0.4);
          s.stagger(range(n), 0.28, (i) => tr[i].pulse(0.5, { by: 1.3 }));
          s.label('一样多', [980, 470], { size: 56, c: 'violet' }).pop(0.5, { delay: 1 });
        },
      },
      {
        title: '第 20 面旗',
        say: '还有一种，也是转圈圈。红、黄、蓝，三面一组，一直往下排，[q]第 20 面是什么颜色？[div]20 除以 3，排完 6 组，还多 2 面。[two]多 2，就是新一组的第 2 面，黄色。[zero]第 21 面呢？正好排完，一面不多，那就是一组里的最后一面，蓝色。',
        draw(s) {
          const g = s.num(0);
          const cnt = s.num(0);
          const cs = ['red', 'gold', 'blue'];
          const pos = (i) => {
            const a = [80 + (i % 20) * 59, i === 20 ? 210 : 210];
            const b = [170 + Math.floor(i / 3) * 157, 130 + (i % 3) * 110];
            return [lerp(a[0], b[0], g.v), lerp(a[1], b[1], g.v)];
          };
          const fl = s.custom((ctx, { a, c }) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 0; i < Math.min(21, cnt.v); i++) {
              const q = clamp(cnt.v - i);
              const [x, y] = pos(i);
              const w = lerp(26, 48, g.v);
              const h = lerp(32, 40, g.v);
              ctx.globalAlpha = a * q;
              ctx.beginPath();
              ctx.roundRect(x - w, y - h, w * 2, h * 2, 10);
              ctx.fillStyle = c(cs[i % 3], 0.42);
              ctx.fill();
              ctx.strokeStyle = c(cs[i % 3]);
              ctx.lineWidth = 3;
              ctx.stroke();
              ctx.fillStyle = c('ink');
              ctx.font = `600 ${lerp(30, 40, g.v)}px sans-serif`;
              ctx.fillText(String(i + 1), x, y + 2);
            }
          });
          s.at(0);
          fl.show(0.2);
          cnt.to(20, 3.6, { ease: 'lin' });
          s.at('q');
          const m = s.circle(() => pos(19), () => lerp(46, 66, g.v), { c: 'ink', w: 6 });
          m.draw(0.6);
          s.at('div', -0.1);
          g.to(1, 1.6);
          const f = s.label('20 ÷ 3 = 6 组，多 **2** 面', [640, 520], { size: 60 });
          f.show(0.5, { delay: 0.8 });
          s.at('two');
          m.pulse(0.8, { by: 1.4 });
          const r = s.label('第 2 面：黄', [640, 600], { size: 52, c: 'gold' });
          r.pop(0.5, { delay: 1.2 });
          s.at('zero');
          m.hide(0.3);
          cnt.to(21, 0.5);
          s.group(f, r).hide(0.3);
          const m2 = s.circle(() => pos(20), 66, { c: 'ink', w: 6 });
          m2.draw(0.6, { delay: 0.5 });
          s.label('21 ÷ 3 = 7 组，**不多**', [640, 520], { size: 60 }).show(0.5, { delay: 1.4 });
          s.label('最后一面：蓝', [640, 600], { size: 52, c: 'blue' }).pop(0.5, { delay: 4 });
        },
      },
      {
        title: '伸出你的手',
        say: '爬楼梯也一样。[up]从 1 楼到 4 楼，要爬几层？只爬 3 层，因为你本来就站在 1 楼。[hand]万一又分不清了，就伸出一只手：[fin]5 根手指，中间只有 4 个缝。手指是树，缝就是间隔。',
        draw(s) {
          const Y = (k) => 580 - k * 145;
          const L = 190;
          const R = 500;
          const node = (k) => (k % 2 ? [R, Y(k)] : [L, Y(k)]);
          const fl = range(4).map((k) => s.line([110, Y(k)], [580, Y(k)], { c: 'green', w: 7 }));
          const st = range(3).map((k) => s.line(node(k), node(k + 1), { c: 'gold', w: 9 }));
          const nm = range(4).map((k) => s.label(`${k + 1} 楼`, [595, Y(k) - 4], { size: 40, c: 'green', dir: 'right', gap: 0 }));
          s.at(0).group(fl, nm).show(0.4, { gap: 0.06 });
          s.group(st).draw(0.5, { gap: 0.2, delay: 0.5 });
          const p = s.num(0);
          const at = () => {
            const k = Math.min(2, Math.floor(p.v));
            const q = p.v - k;
            const [a, b] = [node(k), node(k + 1)];
            return [lerp(a[0], b[0], q), lerp(a[1], b[1], q) - 4];
          };
          const man = s.person(at, { h: 92, c: 'pink', walk: () => p.v * 260 });
          s.at(0.8);
          man.pop();
          s.at('up', 0.4);
          s.stagger(range(3), 1.1, (k) => p.to(k + 1, 0.95, { ease: 'lin' }));
          s.group(range(3).map((k) => s.label(String(k + 1), [345, (Y(k) + Y(k + 1)) / 2 + 38], { size: 46, c: 'gold' }))).pop(0.4, { gap: 1.1, delay: 0.9 });
          s.at('hand');
          // 自己画一只手：五根手指张开，缝里放得下数字
          const base = [[868, 420], [926, 400], [986, 396], [1046, 408], [1070, 470]];
          const tip = [[800, 214], [896, 142], [992, 122], [1090, 152], [1206, 330]];
          const hand = s.custom((ctx, { a }) => {
            ctx.globalAlpha = a;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.fillStyle = '#27a880';
            ctx.strokeStyle = '#27a880';
            ctx.lineWidth = 52;
            ctx.beginPath();
            base.forEach((q, i) => {
              ctx.moveTo(...q);
              ctx.lineTo(...tip[i]);
            });
            ctx.moveTo(870, 430);
            ctx.lineTo(1050, 430);
            ctx.lineTo(1030, 486);
            ctx.lineTo(890, 486);
            ctx.closePath();
            ctx.stroke();
            ctx.fill();
          });
          hand.show(0.5);
          s.at('fin');
          const gap = [[850, 190], [944, 146], [1040, 148], [1134, 270]];
          s.group(tip.map((q, i) => s.label(String(i + 1), q, { size: 38, c: 'ink' }))).pop(0.3, { gap: 0.2 });
          s.label('**5** 根手指', [850, 580], { size: 50, c: 'green' }).show(0.4, { delay: 0.6 });
          s.at('fin', 1.6);
          s.group(gap.map((q, i) => s.label(String(i + 1), q, { size: 44, c: 'gold' }))).pop(0.3, { gap: 0.3 });
          s.label('**4** 个缝', [1130, 580], { size: 50, c: 'gold' }).show(0.4, { delay: 0.8 });
          s.at('fin', 4.6);
          s.group(st).pulse(0.8, { by: 1.8 });
        },
      },
    ],
  };
};
