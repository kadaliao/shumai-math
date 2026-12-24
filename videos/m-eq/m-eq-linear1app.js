// 列一元一次方程解应用题
// 核心画面：一大段文字落到一条线段上；同一段路，上面说一遍，下面说一遍，中间就能画等号
export default ({ range }) => {
  const LX = 150;
  const LW = 980;
  const km = (d) => LX + (d / 360) * LW;
  /** 把题目拆成一个个字，算出每个字的位置；{…} 里的是关键的数 */
  const layText = (rows, y0, dy) => {
    const out = [];
    rows.forEach((r, j) => {
      const toks = [];
      for (const m of r.matchAll(/\{([^}]+)\}|(.)/gu)) {
        if (m[2] === ' ') continue;
        toks.push({ t: m[1] || m[2], key: !!m[1] });
      }
      const w = toks.map((k) => (/^[0-9A-Z]+$/.test(k.t) ? 14 + k.t.length * 20 : 42));
      let x = 640 - w.reduce((a, b) => a + b, 0) / 2;
      toks.forEach((k, i) => {
        out.push({ ...k, x: x + w[i] / 2, y: y0 + j * dy });
        x += w[i];
      });
    });
    return out;
  };
  const TEXT = ['{A}、{B}两地相距{360}千米。', '甲车从A开往B，每小时行{60}千米；', '甲车出发{1}小时后，乙车从B开往A，', '每小时行{90}千米。', '乙车出发{几}小时后，两车相遇？'];

  return {
    scenes: [
      {
        title: '一大段话',
        say: '应用题最吓人的，就是这么一大段话。读到最后，[forget]前面已经忘了一半。[keep]其实有用的，只有这几个字。[line]把它们放到一条线上，[car]甲车在这头，乙车在那头，题目就看得见了。',
        draw(s) {
          const T = layText(TEXT, 140, 88);
          const sw = s.swarm(T.length, { shape: 'text', r: 20, c: 'ink', text: (i) => T[i].t, layout: (i) => [T[i].x, T[i].y] });
          const keys = T.map((k, i) => (k.key ? i : -1)).filter((i) => i >= 0);
          s.at(0.05);
          sw.pour(3.2);
          s.at('forget');
          sw.fadeOnly((i) => !keys.includes(i), 0.25, 0.3, { gap: 0.03 });
          s.at('keep');
          sw.paintOnly(keys, 'gold', 0.5);
          sw.pulse(0.7, { by: 1.12 });
          sw.fadeOnly((i) => !keys.includes(i), 0.07, 0.6);
          s.at('line');
          sw.fadeOnly((i) => !keys.includes(i), 0, 0.4);
          const road = s.line([LX, 330], [LX + LW, 330], { c: 'dim', w: 8 });
          road.draw(1);
          const home = { A: [LX, 384], B: [LX + LW, 384], 360: [640, 262], 60: [LX + 82, 452], 1: [LX + 82, 526], 90: [LX + LW - 196, 452], 几: [640, 452] };
          const goal = keys.map((i) => home[T[i].t]);
          sw.arrange((i) => goal[keys.indexOf(i)] || [T[i].x, T[i].y], 1.2, { only: keys, gap: 0.004 });
          s.at('car');
          const a = s.icon('🚗', [LX + 10, 292], { size: 74, flip: true });
          const b = s.icon('🚙', [LX + LW - 10, 292], { size: 74 });
          a.pop(0.5);
          b.pop(0.5, { delay: 0.6 });
          const units = [s.label('千米', [712, 262], { size: 32, c: 'dim' }), s.label('千米/时', [LX + 180, 452], { size: 32, c: 'dim' }), s.label('小时先走', [LX + 190, 526], { size: 32, c: 'dim' }), s.label('千米/时', [LX + LW - 98, 452], { size: 32, c: 'dim' }), s.label('小时相遇', [742, 452], { size: 32, c: 'dim' })];
          s.group(units).show(0.4, { gap: 0.25, delay: 0.6 });
          a.move([40, 0], 0.7, { delay: 2 });
          b.move([-40, 0], 0.7, { delay: 2.4 });
        },
      },
      {
        title: '不知道就叫 x',
        say: '不知道的，先叫它 x。[x]就说乙车开 x 小时，两车相遇。顺着题目演一遍：[jia]甲车先走 1 小时，开出 60 千米；[both]这时乙车也出发了，越来越近，[meet]碰上了！乙车开了 x 小时，那甲车呢？',
        draw(s) {
          const y = 330;
          const t = s.num(0);
          const pa = () => 60 * t.v;
          const pb = () => 360 - 90 * Math.max(0, t.v - 1);
          s.at(0);
          s.line([LX, y], [LX + LW, y], { c: 'faint', w: 8 }).draw(0.7);
          s.group(s.label('A', [LX - 48, y + 6], { size: 36, c: 'dim' }), s.label('B', [LX + LW + 48, y + 6], { size: 36, c: 'dim' })).show(0.4);
          const ta = s.line([LX, y], () => [km(pa()), y], { c: 'orange', w: 13 });
          const tb = s.line(() => [km(pb()), y], [LX + LW, y], { c: 'blue', w: 13 });
          const a = s.icon('🚗', () => [km(pa()) - 34, y - 42], { size: 74, flip: true });
          const b = s.icon('🚙', () => [km(pb()) + 34, y - 42], { size: 74 });
          s.at(0.3).group(a, b).pop(0.5, { gap: 0.2 });
          s.at('x');
          const xb = s.label('乙车开了 $\\blue{x}$ 小时', [905, 190], { size: 42 });
          xb.pop();
          s.at('jia');
          s.group(ta).show(0.1);
          t.to(1, 1.6, { ease: 'lin' });
          const first = s.brace([km(60), y + 22], [LX, y + 22], { c: 'orange', side: 1, off: 6, label: '先走 60 千米', lab: { size: 34 } });
          s.at('jia', 1.6);
          first.draw(0.5);
          s.at('both');
          tb.show(0.1);
          t.to(3, Math.max(2, s.span('both', 'meet')), { ease: 'lin' });
          s.at('meet');
          s.dot([km(180), y], { c: 'gold', r: 15 }).pop(0.5);
          s.group(a, b).pulse(0.6, { by: 1.25 });
          s.at('meet', 1);
          first.hide(0.4);
          const wa = s.brace([km(180), y + 22], [LX, y + 22], { c: 'orange', side: 1, off: 6, label: '甲车：? 小时', lab: { size: 40 } });
          const wb = s.brace([LX + LW, y + 22], [km(180), y + 22], { c: 'blue', side: 1, off: 6, label: '乙车：$x$ 小时', lab: { size: 40 } });
          wb.draw(0.6);
          s.at('meet', 2.6);
          wa.draw(0.6);
          wa.label.pulse(0.9, { by: 1.25, delay: 0.7 });
        },
        ask: { q: '乙车开了 $x$ 小时，这时甲车一共开了几小时？', options: ['也是 $x$ 小时，因为同时相遇', '$x+1$ 小时', '$x-1$ 小时'], answer: 1, why: '两车同时停下，可甲车早出发 1 小时，所以多开 1 小时。时间没对齐，是行程题最常见的错。' },
      },
      {
        title: '同一段路说两遍',
        say: '甲车多开 1 小时，[d1]路程就是{$60(x+1)$|60 乘括号 x 加 1}；[d2]乙车的路程，是 {$90x$|90 x}。[up]再看整条路。题目说，它长 360；[down]我们说，它是一段橙的接一段蓝的。[eq]同一段路，说了两遍，中间就能画等号！[name]这是列方程的关键，叫等量关系。',
        draw(s) {
          const y = 250;
          const M = km(180);
          s.at(0);
          const a = s.line([LX, y], [M, y], { c: 'orange', w: 13 });
          const b = s.line([M, y], [LX + LW, y], { c: 'blue', w: 13 });
          s.group(a, b).draw(0.6);
          s.dot([M, y], { c: 'ink', r: 11 }).show(0.4);
          const br = (x0, x1, c) => s.brace([x1, y + 14], [x0, y + 14], { c, side: 1, off: 6 });
          const L = (t, p, c) => s.tex(t, p, { size: 56, c });
          s.at('d1');
          br(LX, M, 'orange').draw(0.6);
          const fa = L('60(x+1)', [(LX + M) / 2, y + 86], 'orange');
          fa.show(0.4, { delay: 0.3 });
          s.at('d2');
          br(M, LX + LW, 'blue').draw(0.6);
          const fb = L('90x', [(M + LX + LW) / 2, y + 86], 'blue');
          fb.show(0.4, { delay: 0.3 });
          s.at('up', 0.8);
          s.brace([LX, y - 14], [LX + LW, y - 14], { c: 'gold', side: 1, off: 6 }).draw(0.8);
          const all = L('360', [640, y - 92], 'gold');
          all.show(0.4, { delay: 0.5 });
          all.pulse(0.8, { by: 1.3, delay: 0.9 });
          s.at('down');
          a.signal(1.1);
          b.signal(1.1, { delay: 1.1 });
          // 三个量从图上飞下来，拼成方程
          s.at('eq');
          const Y = 515;
          const fly = [
            [L('360', [640, y - 92], 'gold'), [337, Y]],
            [L('60(x+1)', [(LX + M) / 2, y + 86], 'orange'), [642, Y]],
            [L('90x', [(M + LX + LW) / 2, y + 86], 'blue'), [942, Y]],
          ];
          fly.forEach(([l, p], i) => {
            [all, fa, fb][i].dim(0.35, 0.3, { delay: i * 0.4 });
            l.show(0.05, { delay: i * 0.4 });
            l.to(p, 1, { delay: i * 0.4 });
            l.scale(1.25, 1, { delay: i * 0.4 });
          });
          const eq = s.tex('=', [442, Y], { size: 70 });
          const plus = s.tex('+', [842, Y], { size: 70 });
          s.at('eq', 1.7);
          s.group(eq, plus).pop(0.5, { gap: 0.15 });
          s.at('name');
          eq.pulse(0.9, { by: 1.7 });
          s.panel(240, 452, 800, 126, { c: 'gold' }).show(0.5);
          s.group(a, b).pulse(0.8, { by: 1.6, delay: 0.8 });
        },
      },
      {
        title: '让时间走一遍',
        say: '解出来，x 等于 2。对不对？[chk]让时间真的走一遍。[one]乙车开 1 小时，中间还空着一段；[three]开到 3 小时，两段路叠在一起，开过头了；[two]正好 2 小时，两段接上，[sum]180 加 180，就是 360。[ans]乙车出发 2 小时后，两车相遇。',
        draw(s) {
          const y = 250;
          const x = s.num(2, { min: 0, max: 3, step: 0.05, label: '乙车开了 $x$', fmt: (v) => `${(+v).toFixed(2).replace(/\.?0+$/, '')} 小时` });
          const da = () => 60 * (x.v + 1);
          const db = () => 90 * x.v;
          const gap = () => 360 - da() - db();
          const n = (v) => String(+v.toFixed(1));
          s.at(0);
          s.line([LX, y], [LX + LW, y], { c: 'faint', w: 6 }).draw(0.5);
          const a = s.line([LX, y - 9], () => [km(da()), y - 9], { c: 'orange', w: 14 });
          const b = s.line(() => [km(360 - db()), y + 9], [LX + LW, y + 9], { c: 'blue', w: 14 });
          const ia = s.icon('🚗', () => [km(da()) - 36, y - 58], { size: 72, flip: true });
          const ib = s.icon('🚙', () => [km(360 - db()) + 36, y - 58], { size: 72 });
          s.at(0.2).group(a, b, ia, ib).show(0.4);
          const mid = s.rect(() => Math.min(km(da()), km(360 - db())), y - 24, () => Math.abs(km(360 - db()) - km(da())), 48, { c: 'red', w: 3.5, dash: true, fill: 0.16 });
          mid.show(0.4);
          const state = s.label(() => (Math.abs(gap()) < 0.5 ? '正好接上' : gap() > 0 ? `还差 ${n(gap())} 千米` : `多走了 ${n(-gap())} 千米`), [640, y + 78], { size: 42 });
          const f = s.tex(() => `\\orange{60(x+1)}+\\blue{90x}=\\orange{${n(da())}}+\\blue{${n(db())}}=${n(da() + db())}`, [640, 445], { size: 54 });
          const ok = s.tex(() => (Math.abs(gap()) < 0.5 ? `x=2` : `${n(da() + db())}\\ne \\gold{360}`), [640, 555], { size: 76, c: 'gold' });
          s.at(0.4).group(ok).show(0.4);
          s.at('chk');
          s.group(f, state).show(0.4);
          x.to(0, 0.8);
          s.at('one', -0.6);
          x.to(1, 0.8);
          s.at('three', -0.3);
          x.to(3, 1.2);
          s.at('two');
          x.to(2, 1);
          s.at('sum');
          s.group(a, b).pulse(0.8, { by: 1.7, gap: 0.5 });
          s.at('ans');
          ok.pulse(0.9, { by: 1.25 });
          s.group(ia, ib).pulse(0.7, { by: 1.3, delay: 1, gap: 0.3 });
        },
      },
      {
        title: '价钱也说两遍',
        say: '换一道题，还是这一招。[in]一件衣服，进价 200 元，[tag]标价 300 元。打折卖掉，[win]还赚了进价的 20%。打了几折？[a]卖的价钱，从进价往上说，是 200 加 40；[b]从标价往下说，300 分成十份，留下 x 份，就是 {$30x$|30 x}。[eq]画上等号，x 等于 8，打八折。',
        draw(s) {
          const X = 190;
          const u = 3;
          const [A, B] = [120, 330];
          const HH = 84;
          const box = (x, y, w, c, o) => s.rect(x, y, w, HH, { c, fill: 0.42, w: 3, glow: 0, ...o });
          s.at(0.1);
          const cost = box(X, A, 200 * u, 'green');
          const cl = s.label('进价 200', [X + 100 * u, A + HH / 2], { size: 40 });
          s.group(cost).draw(0.6);
          s.at('in');
          cl.show();
          cost.pulse(0.7, { by: 2 });
          s.at('tag');
          const parts = range(10).map((i) => box(X + i * 30 * u, B, 30 * u, 'blue'));
          const tag = s.label('标价 300', [X + 150 * u, B - 34], { size: 38, c: 'blue' });
          s.group(parts).show(0.3, { gap: 0.05 });
          tag.show(0.4);
          s.at('win');
          const gain = box(X + 200 * u, A, 40 * u, 'gold');
          const gl = s.label('40', [X + 220 * u, A + HH / 2], { size: 40 });
          gain.draw(0.6);
          gl.show(0.4, { delay: 0.4 });
          s.label('赚了 200 的 20%', [X + 194 * u, A - 36], { size: 34, c: 'gold' }).show(0.4, { delay: 0.6 });
          s.at('a');
          s.group(cost, gain).pulse(0.7, { by: 2.2, gap: 0.6 });
          const Y = 555;
          const e1 = s.tex('\\green{200}+\\gold{40}', [330, Y], { size: 70 });
          e1.show();
          s.at('b', 0.6);
          const nos = range(1, 11).map((i) => s.label(String(i), [X + (i - 0.5) * 30 * u, B + HH / 2], { size: 34 }));
          s.group(nos).show(0.2, { gap: 0.12 });
          tag.hide(0.4);
          const edge = s.line([X + 240 * u, A - 14], [X + 240 * u, B + HH + 34], { c: 'ink', w: 4, dash: true });
          s.at('b', 2.6);
          [9, 8].forEach((k, i) => {
            s.group(parts[k], nos[k]).move([0, 46], 0.6, { delay: i * 0.4 });
            s.group(parts[k], nos[k]).hide(0.6, { delay: i * 0.4 + 0.2 });
          });
          s.at('b', 3.6);
          edge.draw(0.7);
          const e2 = s.tex('\\blue{30x}', [660, Y], { size: 70 });
          s.at('b', 4.2);
          e2.show();
          s.at('eq');
          const eq = s.tex('=', [525, Y], { size: 80 });
          eq.pop();
          eq.pulse(0.7, { by: 1.6, delay: 0.5 });
          const ans = s.tex('x=8', [980, Y], { size: 76, c: 'gold' });
          ans.pop(0.5, { delay: 1 });
          s.group(parts.slice(0, 8)).pulse(0.5, { by: 2, gap: 0.12, delay: 1.2 });
        },
      },
      {
        title: '2 乘在哪一边',
        say: '最容易写反的，是配套。[one]一颗螺钉，要配 2 个螺母；[three]3 颗螺钉，就得 6 个。[bad]有人看见 2，顺手写成螺钉数等于 2 乘螺母数，[no]3 等于 12？不对。[ok]螺钉少，2 要乘在少的那一边，两边才相等。',
        draw(s) {
          const px = [380, 640, 900];
          const nut = (x, y) => s.poly(range(6).map((k) => [x + 34 * Math.cos((k * Math.PI) / 3), y + 34 * Math.sin((k * Math.PI) / 3)]), { c: 'blue', fill: 0.35, w: 4 });
          const hole = (x, y) => s.circle([x, y], 14, { c: 'blue', fill: 1, fc: 'bg', w: 4, glow: 0 });
          const bolts = px.map((x) => s.group(s.rect(x - 34, 110, 68, 34, { c: 'orange', fill: 0.6, w: 3.5 }), s.rect(x - 14, 144, 28, 96, { c: 'orange', fill: 0.35, w: 3.5 }), range(4).map((k) => s.line([x - 14, 162 + k * 20], [x + 14, 154 + k * 20], { c: 'orange', w: 3, glow: 0 }))));
          const nuts = px.map((x) => [x - 48, x + 48].map((q) => s.group(nut(q, 320), hole(q, 320))));
          s.at(0);
          bolts[0].show(0.5);
          s.group(s.label('螺钉', [180, 175], { size: 40, c: 'orange' }), s.label('螺母', [180, 320], { size: 40, c: 'blue' })).show(0.4);
          s.at('one', 0.7);
          nuts[0].forEach((q, i) => q.show(0.4, { delay: i * 0.3 }));
          s.at('three');
          bolts[1].show(0.4);
          bolts[2].show(0.4, { delay: 0.4 });
          nuts.slice(1).flat().forEach((q, i) => q.show(0.3, { delay: 0.9 + i * 0.2 }));
          s.group(s.label('3', [1080, 175], { size: 64, c: 'orange' }), s.label('6', [1080, 320], { size: 64, c: 'blue' })).show(0.4, { gap: 0.9, delay: 0.4 });
          const at = [640, 490];
          s.at('bad');
          const bad = s.label('$\\orange{螺钉数}=2\\times\\blue{螺母数}$', at, { size: 60 });
          bad.show();
          s.at('no');
          const no = s.tex('\\orange{3}\\ne 2\\times\\blue{6}', [640, 585], { size: 56, c: 'red' });
          no.show();
          s.line([330, 520], [950, 460], { c: 'red', w: 7 }).draw(0.5, { delay: 0.8 });
          const strike = s.objs[s.objs.length - 1];
          s.at('ok');
          s.group(bad, no, strike).hide(0.3);
          const ok = s.label('$\\blue{螺母数}=2\\times\\orange{螺钉数}$', at, { size: 60 });
          s.wait(0.3);
          ok.show();
          s.tex('\\blue{6}=2\\times\\orange{3}', [640, 585], { size: 56, c: 'gold' }).show(0.4, { delay: 0.8 });
          px.forEach((x, i) => {
            const ring = s.rect(x - 100, 92, 200, 282, { c: 'gold', w: 3.5, dash: true });
            ring.draw(0.5, { delay: 1.4 + i * 0.4 });
          });
        },
      },
      {
        title: '找到能说两遍的量',
        say: '题目再长，也别慌。[p1]一段路，[p2]一个价钱，[p3]一堆零件，都能说两遍。[eq]找到这个能说两遍的量，中间画上等号，方程就有了。[back]解完再回头看一眼，答案合不合情理，最后别忘了写答。',
        draw(s) {
          const rows = [
            ['p1', '360', '60(x+1)+90x', 'gold'],
            ['p2', '200+40', '30x', 'green'],
            ['p3', '\\text{螺母数}', '2\\times\\text{螺钉数}', 'blue'],
          ];
          s.at(0);
          const bars = rows.map((r, i) => [s.rect(130, 72 + i * 140, 400, 100, { c: r[3], fill: 0.16, w: 3 }), s.rect(690, 72 + i * 140, 460, 100, { c: r[3], fill: 0.16, w: 3 })]);
          s.group(bars.flat()).draw(0.8, { gap: 0.08 });
          rows.forEach(([m, a, b, c], i) => {
            const y = 122 + i * 140;
            s.at(m);
            s.tex(a, [330, y], { size: 52, c }).show(0.4);
            s.tex(b, [920, y], { size: 52, c }).show(0.4, { delay: 0.35 });
          });
          const eqs = rows.map((r, i) => s.tex('=', [610, 122 + i * 140], { size: 84 }));
          s.at('eq', 1.2);
          s.group(eqs).pop(0.5, { gap: 0.35 });
          s.group(eqs).pulse(0.8, { by: 1.4, gap: 0.35, delay: 1.2 });
          s.at('back');
          const steps = ['审', '设', '列', '解', '验', '答'].map((t, i) => s.label(t, [265 + i * 150, 555], { size: 54, c: i === 2 ? 'gold' : 'ink' }));
          s.group(steps).show(0.3, { gap: 0.16 });
          s.group(steps.slice(4)).pulse(0.8, { by: 1.35, gap: 0.8, delay: 1.6 });
        },
      },
    ],
  };
};
