// 函数模型及其应用
// 核心画面：三种发钱办法的钱柱子逐日长高，镜头被翻倍的那根逼得不断后退；再让 2 的 x 次方和 x 的 10 次方拔河，看它先输后赢
export default ({ range, lerp, clamp }) => {
  const CA = 'blue'; // 每天一样多：直线
  const CB = 'green'; // 每天多 10 元：二次
  const CC = 'pink'; // 每天翻倍：指数
  const COL = [CA, CB, CC];
  const DAY = [() => 40, (n) => 10 * n, (n) => 0.4 * 2 ** (n - 1)];
  const SUM = [(n) => 40 * n, (n) => 5 * n * (n + 1), (n) => 0.4 * (2 ** n - 1)];
  const t1 = (v) => String(+v.toFixed(1));
  const money = (v) => (v < 1e4 ? `${t1(v)} 元` : v < 1e8 ? `${+(v / 1e4).toFixed(v < 1e6 ? 1 : 0)} 万` : `${(v / 1e8).toFixed(2)} 亿`);
  const block = (s, x, base, w, h, name, al = 0.7) => s.custom((ctx, { c, p }) => {
    const H = (typeof h === 'function' ? h() : h) * p;
    ctx.fillStyle = c(name, al);
    ctx.fillRect(x - w / 2, base - H, w, H);
    ctx.fillStyle = c(name);
    ctx.fillRect(x - w / 2, base - H, w, Math.min(H, 4));
  });

  return {
    scenes: [
      {
        title: '三种发钱办法',
        say: '暑假打工，老板给三种发钱办法。[a]第一种，每天 40 元；[b]第二种，头一天 10 元，往后每天多给 10 元；[c]第三种，头一天只给 4 毛，往后每天翻倍。[q]先干 10 天，选哪一种最划算？',
        draw(s) {
          const B = 500;
          const X = [90, 500, 910];
          s.at(0.1);
          s.group(X.map((x) => s.line([x - 20, B + 3], [x + 310, B + 3], { c: 'dim', w: 5 }))).draw(0.5, { gap: 0.2 });
          const heads = ['第一种', '第二种', '第三种'].map((t, i) => s.label(t, [X[i] + 145, 90], { size: 52, c: COL[i], weight: 700 }));
          s.group(heads).show(0.4, { gap: 0.25, delay: 0.4 });
          const put = (i, m) => {
            s.at(m, 0);
            range(1, 6).forEach((d, k) => {
              const v = DAY[i](d);
              const x = X[i] + 25 + k * 60;
              block(s, x, B, 46, Math.max(3, v * 6), COL[i]).draw(0.35, { delay: 0.2 + k * 0.42 });
              s.label(`$${t1(v)}$`, [x, B - Math.max(3, v * 6)], { dir: 'up', size: 34, c: COL[i], gap: 6 }).show(0.25, { delay: 0.4 + k * 0.42 });
              s.label(`$${d}$`, [x, B], { dir: 'down', size: 32, c: 'dim', gap: 10 }).show(0.25, { delay: 0.2 + k * 0.42 });
            });
          };
          put(0, 'a');
          put(1, 'b');
          put(2, 'c');
          s.at('q', 0);
          const q = s.label('干 **10** 天，一共拿多少？', [640, 604], { size: 50 });
          q.show(0.4);
          s.group(heads).pulse(0.7, { by: 1.25, gap: 0.45, delay: 0.8 });
          q.pulse(0.7, { by: 1.1, delay: 2.4 });
        },
        ask: { q: '只干 $10$ 天，哪种办法总共拿得最多？', options: ['第一种，每天 $40$ 元', '第二种，每天多 $10$ 元', '第三种，每天翻倍'], answer: 1, why: '$400$ 元、$550$ 元、$409.2$ 元。翻倍很厉害，可是 $10$ 天还轮不到它。' },
      },
      {
        title: '镜头追不上',
        say: '一天一天算总账。[d7]第 7 天，前两种打平，都是 280 元，[c7]第三种才 50 出头。[d10]第 10 天，第二种 550 元，领先。[d11]第 11 天，第三种突然蹿到最前。[zoom]再往后，镜头只好不停地退：[d20]第 20 天，它将近 42 万；[d30]第 30 天，4 亿多，前两种贴在地上，已经看不见了。',
        draw(s) {
          const n = s.num(0, { min: 1, max: 30, step: 1, label: '干了几天', fmt: (v) => String(Math.round(v)) });
          const B = 570;
          const X = [430, 720, 1010];
          const tot = (i) => {
            const k = Math.floor(n.v + 1e-6);
            return lerp(SUM[i](k), SUM[i](k + 1), clamp(n.v - k, 0, 1));
          };
          const TOP = () => Math.max(640, Math.max(tot(0), tot(1), tot(2)) * 1.08);
          const px = (v) => (v / TOP()) * 430;
          s.at(0);
          // 刻度线：镜头后退时往下滑
          const marks = [100, 1000, 1e4, 1e5, 1e6, 1e7, 1e8].flatMap((v) => (v === 100 ? [100, 200, 300, 400, 500] : [v, 2 * v, 3 * v, 4 * v, 5 * v]));
          s.custom((ctx, { c }) => {
            marks.forEach((v) => {
              const h = px(v);
              if (h < 26 || h > 440) return;
              const main = /^1/.test(String(v));
              ctx.strokeStyle = c('dim', (main ? 0.55 : 0.22) * clamp((h - 26) / 30, 0, 1));
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(240, B - h);
              ctx.lineTo(1220, B - h);
              ctx.stroke();
            });
          }).show(0.3);
          marks.filter((v) => /^1/.test(String(v))).forEach((v) => {
            const on = () => px(v) > 34 && px(v) < 430;
            s.label(() => (on() ? (v < 1e4 ? `${v} 元` : v < 1e8 ? `${v / 1e4} 万` : '1 亿') : ''), () => [222, B - clamp(px(v), 0, 440)], { dir: 'left', size: 34, c: 'dim' }).show(0.3);
          });
          s.line([240, B + 3], [1220, B + 3], { c: 'dim', w: 5 }).show(0.3);
          X.forEach((x, i) => {
            block(s, x, B, 130, () => px(tot(i)), COL[i], 0.6).show(0.3);
            s.label(() => money(SUM[i](Math.round(n.v))), () => [x, B - px(tot(i))], { dir: 'up', size: 44, c: COL[i], gap: 10 }).show(0.3);
            s.label(['第一种', '第二种', '第三种'][i], [x, B + 12], { dir: 'down', size: 36, c: COL[i], gap: 6 }).show(0.3);
          });
          s.label(() => `第 **${Math.round(n.v)}** 天`, [130, 70], { size: 56 }).show(0.3);
          const ring = (x, y, w, m, d) => {
            const r = s.rect(x - w / 2, y, w, 60, { c: 'gold', w: 5, r: 14 });
            s.at(m, d);
            r.draw(0.4);
            return r;
          };
          s.at(0.4);
          n.to(7, Math.max(2, s.marks.d7 - 0.2), { ease: 'lin' });
          s.at('d7', 0.3);
          const eq = s.line([X[0] + 72, B - (280 / 640) * 430], [X[1] - 72, B - (280 / 640) * 430], { c: 'gold', w: 6, dash: true });
          eq.draw(0.6);
          s.at('c7', 0.1);
          const w7 = ring(X[2], B - (50.8 / 640) * 430 - 68, 170, 'c7', 0.1);
          s.at('d10', -0.9);
          s.group(eq, w7).hide(0.2);
          n.to(10, 1.3, { ease: 'lin' });
          s.at('d11', -0.2);
          n.to(11, 1.2);
          s.at('zoom', 0);
          n.to(20, Math.max(2.6, s.span('zoom', 'd20') + 0.3), { ease: 'lin' });
          s.at('d30', -0.6);
          n.to(30, 2.6, { ease: 'lin' });
          s.at('d30', 2.4);
          s.arrow(() => [X[0], B - px(tot(0)) - 148], () => [X[0], B - px(tot(0)) - 72], { c: CA, w: 6 }).draw(0.4);
          s.arrow(() => [X[1], B - px(tot(1)) - 148], () => [X[1], B - px(tot(1)) - 72], { c: CB, w: 6 }).draw(0.4, { delay: 0.3 });
        },
      },
      {
        title: '指数拔河',
        say: '差别全在怎么变。[lin]每次加一样多，是直线；[pow]加的量匀速变大，是二次函数；[exp]每次乘一样的倍数，是指数函数。[tug]哪怕对手换成 x 的 10 次方，来拔河：[t1]开头，指数被拖得老远，[t2]可它越来越有劲，[t3]到 59，终于翻了盘。[rule]底数只要比 1 大，指数迟早会赢。',
        draw(s) {
          const rows = [
            { tex: '2x', v: [2, 4, 6, 8, 10], op: ['+2', '+2', '+2', '+2'], c: CA, m: 'lin' },
            { tex: 'x^2', v: [1, 4, 9, 16, 25], op: ['+3', '+5', '+7', '+9'], c: CB, m: 'pow' },
            { tex: '2^x', v: [2, 4, 8, 16, 32], op: ['\\times2', '\\times2', '\\times2', '\\times2'], c: CC, m: 'exp' },
          ];
          const Y = (i) => 130 + i * 170;
          const all = [];
          s.at(0.1);
          rows.forEach((r, i) => {
            const t = s.tex(r.tex, [170, Y(i)], { size: 70, c: r.c });
            const nums = r.v.map((v, k) => s.label(`$${v}$`, [360 + k * 185, Y(i)], { size: 54, c: r.c }));
            s.at(0.1 + i * 0.3);
            t.show(0.4);
            s.group(nums).show(0.3, { gap: 0.08, delay: 0.2 });
            r.ops = r.op.map((o, k) => s.link([360 + k * 185 + 20, Y(i) - 34], [360 + (k + 1) * 185 - 20, Y(i) - 34], { bend: 22, c: 'ink', w: 4, gap: 4, label: `$${o}$`, lab: { size: 36 }, lgap: 20 }));
            all.push(t, ...nums, ...r.ops);
          });
          rows.forEach((r) => {
            s.at(r.m, 0);
            s.group(r.ops).draw(0.35, { gap: 0.28 });
          });
          s.at('tug', -0.1);
          s.group(all).hide(0.4);
          // 位置按“差几个数量级”来定
          const x = s.num(2, { min: 2, max: 80, step: 1, label: '$x$', fmt: (v) => String(Math.round(v)) });
          const diff = (v) => 10 * Math.log10(v) - v * Math.log10(2);
          const F = () => 640 - (diff(x.v) / 7.3) * 300;
          const R = 400;
          s.at('tug', 0.4);
          const mid = s.line([640, 300], [640, 520], { c: 'gold', w: 5, dash: true });
          mid.draw(0.5);
          const rope = s.line(() => [F() - 270, R], () => [F() + 270, R], { c: 'ink', w: 9 });
          rope.draw(0.6);
          const flag = s.poly(() => [[F(), R - 6], [F() - 22, R - 56], [F() + 22, R - 56]], { c: 'gold', w: 3, fill: 0.9 });
          flag.pop(0.4, { delay: 0.4 });
          const team = (side, col) => range(0, 3).map((k) => s.person(() => [F() + side * (150 + k * 60), R + 66], { h: 128, c: col }));
          const L = team(-1, CB);
          const Q = team(1, CC);
          s.group(L, Q).pop(0.3, { gap: 0.08, delay: 0.3 });
          s.line([40, R + 70], [1240, R + 70], { c: 'dim', w: 5 }).draw(0.5);
          const tl = s.tex('x^{10}', [240, 110], { size: 90, c: CB });
          const tr = s.tex('2^{x}', [1040, 110], { size: 90, c: CC });
          s.group(tl, tr).show(0.4, { gap: 0.3 });
          s.label(() => `$x=${Math.round(x.v)}$`, [640, 110], { size: 72 }).show(0.4, { delay: 0.3 });
          const big = (e) => (e < 4 ? `${Math.round(10 ** e)}` : e < 8 ? `${Math.round(10 ** (e - 4))} 万` : `${Math.round(10 ** (e - 8))} 亿`);
          const D = () => diff(Math.round(x.v));
          s.label(() => (D() > 0 ? (D() < 0.3 ? '左边只领先一点点' : `左边是右边的 ${big(D())} 倍`) : ''), [640, 220], { size: 46, c: CB }).show(0.4, { delay: 0.6 });
          s.label(() => (D() <= 0 ? (D() > -0.3 ? '右边反超了' : `右边是左边的 ${big(-D())} 倍`) : ''), [640, 220], { size: 46, c: CC }).show(0.4, { delay: 0.6 });
          s.at('t1', -0.2);
          x.to(14, 1.8);
          s.at('t2', -0.2);
          x.to(50, Math.max(1.8, s.span('t2', 't3') - 0.1), { ease: 'lin' });
          s.at('t3', -0.1);
          x.to(59, 0.8);
          s.group(tr).pulse(0.8, { by: 1.3, delay: 0.9 });
          s.at('rule', 0);
          x.to(80, 2.4);
          s.group(Q).pulse(0.7, { by: 1.2, gap: 0.12, delay: 2.4 });
        },
        ask: { q: '$2.0,\\ 4.1,\\ 7.9,\\ 16.2,\\ 31.8$：想知道这组数是不是按指数在涨，先算什么？', options: ['相邻两个数的差', '相邻两个数的比', '最大的数和最小的数'], answer: 1, why: '指数增长的脾气是“每步乘差不多的倍数”，比一比就看得出来。' },
      },
      {
        title: '真数据怎么挑',
        say: '来一组真数据，挑个模型。[pts]描出来往上弯，直线不合适。[sq]试试 x 的平方：前四个点还凑合，[off]到第五、第六个，就差远了。[ratio]再看相邻两数的比，差不多都是 2，[fit]这是翻倍的脾气。换成{$y=2^x$|2 的 x 次方}，个个贴得上。[pit]要是只有前四个点，就分不清了：数据太少，别急着下结论。',
        draw(s) {
          const V = [2.0, 4.1, 7.9, 16.2, 31.8, 64.5];
          const g = s.plane({ x: [0, 6.6], y: [0, 70], box: [70, 20, 640, 560], xstep: 1, ystep: 20, size: 28 });
          s.at(0.1);
          g.show(0.4);
          const P = V.map((v, i) => g.dot([i + 1, v], { c: 'gold', r: 13 }));
          s.at('pts', -0.8);
          s.group(P).pop(0.3, { gap: 0.18 });
          const ln = g.line([0.4, -0], [6.4, 60], { c: CA, w: 5 });
          ln.draw(0.6, { delay: 1.4 });
          const X0 = 780;
          const cells = V.map((v, i) => s.label(`$${v.toFixed(1)}$`, [X0 + i * 88, 110], { size: 34, c: 'gold' }));
          s.group(cells).show(0.3, { gap: 0.18 });
          s.at('sq', -0.1);
          ln.hide(0.3);
          const q = g.curve((x) => x * x, [0, 6.4], { c: CB, w: 6 });
          q.draw(1);
          const lq = s.tex('y=x^2', [1000, 230], { size: 62, c: CB });
          lq.show(0.4);
          s.group(P.slice(0, 4)).pulse(0.6, { by: 1.5, gap: 0.15, delay: 1.2 });
          s.at('off', 0.1);
          const miss = [5, 6].map((x) => g.line([x, x * x], [x, V[x - 1]], { c: 'red', w: 8 }));
          s.group(miss).draw(0.5, { gap: 0.5 });
          s.group(P.slice(4)).pulse(0.7, { by: 1.6, gap: 0.4, delay: 0.5 });
          s.at('ratio', 0);
          const R = range(0, 5).map((i) => s.link([X0 + i * 88 + 10, 140], [X0 + (i + 1) * 88 - 10, 140], { bend: -18, c: CC, w: 4, gap: 4 }));
          const RT = range(0, 5).map((i) => s.label(`$${(V[i + 1] / V[i]).toFixed(2)}$`, [X0 + i * 88 + 44, 192], { size: 34, c: CC }));
          lq.hide(0.3);
          s.group(R).draw(0.35, { gap: 0.35, delay: 0.3 });
          s.group(RT).show(0.3, { gap: 0.35, delay: 0.5 });
          s.at('fit', 0.2);
          s.group(q, miss).hide(0.4);
          const e = g.curve((x) => 2 ** x, [0, 6.12], { c: CC, w: 7 });
          e.draw(1.1, { delay: 0.6 });
          s.tex('y=2^x', [1000, 300], { size: 80, c: CC }).show(0.4, { delay: 0.9 });
          s.group(P).pulse(0.6, { by: 1.5, gap: 0.15, delay: 1.8 });
          s.at('pit', 0);
          s.group(P.slice(4)).dim(0.4, 0.1);
          s.group(cells.slice(4), R.slice(3), RT.slice(3)).dim(0.4, 0.15);
          const cover = g.rect(4.4, 0, 2.2, 70, { c: 'dim', w: 3, fill: 0.35 });
          cover.show(0.4);
          q.show(0.5, { delay: 0.7 });
          const which = s.label('$x^2$ 还是 $2^x$？', [1000, 450], { size: 54 });
          which.pop(0.4, { delay: 1 });
          s.at('pit', 3);
          cover.hide(0.6);
          which.hide(0.3);
          s.group(P.slice(4)).undim(0.4);
          s.group(cells.slice(4), R.slice(3), RT.slice(3)).undim(0.4);
          s.group(P.slice(4)).pulse(0.7, { by: 1.6, gap: 0.3, delay: 0.7 });
        },
      },
      {
        title: '什么时候再吃药',
        say: '模型定了，就能预报。[d0]吃下 2000 毫克药，每过 1 小时，只剩原来的八成；[line]低于 500 毫克，药就不管用了。[go]1600，1280，1024，一路往下掉，[t6]第 6 小时还有 524，[t7]第 7 小时只剩 419。[ans]所以大约 6.2 小时，就该吃下一次。',
        draw(s) {
          const M = (t) => 2000 * 0.8 ** t;
          const t = s.num(0, { min: 0, max: 12, step: 0.1, label: '过了几小时', fmt: (v) => v.toFixed(1) });
          const B = 560;
          const X = (q) => 130 + q * 62;
          const H = (v) => v * 0.23;
          s.at(0.1);
          s.line([70, B + 3], [930, B + 3], { c: 'dim', w: 5 }).draw(0.5);
          s.group(range(0, 13, 2).map((k) => s.label(`$${k}$`, [X(k), B], { dir: 'down', size: 32, c: 'dim', gap: 10 }))).show(0.3, { gap: 0.06 });
          s.label('小时', [930, B - 8], { dir: 'up', size: 32, c: 'dim' }).show(0.3, { delay: 0.4 });
          s.at('d0', 0);
          range(0, 13).forEach((k) => {
            s.custom((ctx, { c }) => {
              const u = clamp((t.v - k + 0.35) / 0.35, 0, 1);
              if (u <= 0) return;
              const h = H(M(k)) * u;
              ctx.fillStyle = c(M(k) >= 500 ? 'green' : 'red', k > t.v - 0.999 ? 0.8 : 0.42);
              ctx.fillRect(X(k) - 22, B - h, 44, h);
            }).show(0.3);
          });
          // 右边是体内的药：颗粒数跟着减少
          s.custom((ctx, { c }) => {
            ctx.strokeStyle = c('ink');
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(1010, 130, 190, 430, 60);
            ctx.stroke();
          }).show(0.5);
          s.custom((ctx, { c }) => {
            const h = (M(t.v) / 2000) * 420;
            ctx.save();
            ctx.beginPath();
            ctx.roundRect(1015, 135, 180, 420, 56);
            ctx.clip();
            ctx.fillStyle = c(M(t.v) >= 500 ? 'green' : 'red', 0.6);
            ctx.fillRect(1015, 555 - h, 180, h);
            ctx.restore();
          }).show(0.4);
          s.label(() => `**${Math.round(M(t.v))}** 毫克`, [1105, 76], { size: 50, c: 'ink' }).show(0.4);
          s.at('line', 0);
          s.line([70, B - H(500)], [930, B - H(500)], { c: 'gold', w: 5, dash: true }).draw(0.8);
          s.line([1010, 555 - 105], [1200, 555 - 105], { c: 'gold', w: 5, dash: true }).draw(0.5, { delay: 0.3 });
          s.label('$500$', [860, B - H(500)], { dir: 'up', size: 42, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.at('go', -0.2);
          s.tex('y=2000\\times0.8^{x}', [560, 90], { size: 66 }).show(0.4);
          t.to(1, 0.6);
          t.to(2, 0.6, { delay: 1 });
          t.to(3, 0.6, { delay: 2 });
          s.at('go', 3);
          t.to(6, Math.max(1, s.span('go', 't6') - 2.8), { ease: 'lin' });
          s.at('t7', -0.3);
          t.to(7, 0.9);
          s.at('ans', 0);
          t.to(6.2, 1.2);
          s.line(() => [X(6.21), B - H(500)], () => [X(6.21), 210], { c: 'gold', w: 5 }).draw(0.5, { delay: 1.1 });
          s.label('约 $6.2$ 小时', [X(6.21) + 14, 200], { dir: 'right', size: 48, c: 'gold' }).pop(0.4, { delay: 1.3 });
        },
      },
      {
        title: '模型管多远',
        say: '回到那份工。[pay]第 30 天这一天，第三种就要付 2 亿多，[broke]哪个老板也付不起。[dish]细菌也一样：一变二，二变四，[full]盘子挤满了，就再也翻不动。[lim]所以模型只在一段范围里管用。[end2]先看数是加出来的，还是乘出来的，再想想这个规律能管多远。',
        draw(s) {
          s.at(0.1);
          const floor = s.line([120, 566], [1160, 566], { c: 'dim', w: 5 });
          floor.draw(0.5);
          const boss = s.person([400, 566], { h: 210, c: 'gold' });
          boss.pop(0.4, { delay: 0.2 });
          s.at('pay', -0.2);
          const pile = s.num(0);
          const tower = block(s, 860, 566, 170, () => pile.v, CC, 0.6);
          tower.show(0.2);
          pile.to(620, 1.8, { ease: 'in' });
          const pay = s.label('**2.1** 亿元', [860, 330], { size: 60, c: 'ink' });
          pay.pop(0.4, { delay: 1.4 });
          s.at('broke', 0);
          boss.turn(1.5, 0.8, { delay: 0.5, about: [400, 566], ease: 'in' });
          s.at('dish', -0.3);
          s.group(boss, tower, pay, floor).hide(0.3);
          // 盘子里的细菌：真实个数越接近装满，翻得越慢
          const K = 256;
          const real = (q) => K / (1 + (K - 1) * 2 ** -q);
          const t = s.num(0, { min: 0, max: 14, step: 0.5, label: '翻了几轮', fmt: (v) => v.toFixed(1) });
          const [cx, cy, R] = [290, 330, 232];
          s.circle([cx, cy], R + 8, { c: 'ink', w: 5, fill: 0.05 }).show(0.4);
          s.custom((ctx, { c }) => {
            const m = real(t.v);
            for (let i = 0; i < K; i++) {
              const u = clamp(m - i, 0, 1);
              if (u <= 0) break;
              const r = (R - 10) * Math.sqrt((i + 0.5) / K);
              const a = i * 2.39996;
              ctx.fillStyle = c('gold', 0.85);
              ctx.beginPath();
              ctx.arc(cx + r * Math.cos(a), cy + r * Math.sin(a), 11 * u, 0, 7);
              ctx.fill();
            }
          }).show(0.3);
          const g = s.plane({ x: [0, 14.4], y: [0, 400], box: [610, 40, 620, 520], ticks: false, grid: false });
          g.show(0.4);
          const seen = (fn, c, o) => g.param((q) => [q, fn(q)], [0, () => Math.max(0.01, t.v)], { c, w: 8, n: 300, ...o });
          const model = g.param((q) => [q, 2 ** q], [0, () => clamp(t.v, 0.01, 8.62)], { c: CC, w: 6, n: 300 });
          const truth = seen(real, 'gold');
          s.group(model, truth).show(0.2);
          g.dot(() => [t.v, real(t.v)], { c: 'gold', r: 14 }).show(0.3);
          const lm = g.label(() => (t.v > 8.4 ? '$2^x$' : ''), [8.7, 372], { dir: 'right', size: 54, c: CC });
          const D = Math.max(3.6, s.span('dish', 'full') + 0.6);
          t.to(8.6, D, { delay: 0.3, ease: 'lin' });
          lm.show(0.4, { delay: D - 0.2 });
          s.at('full', 0.7);
          t.to(14, 2.6, { ease: 'lin' });
          g.label(() => (t.v > 11 ? '盘子满了' : ''), [11.6, 270], { dir: 'up', size: 44, c: 'gold' }).show(0.4, { delay: 1 });
          s.at('lim', -0.1);
          const band = g.rect(0, 0, 6, 396, { c: 'green', w: 3, fill: 0.16 });
          band.show(0.5);
          g.label('管用', [3, 300], { size: 54, c: 'green' }).show(0.4, { delay: 0.4 });
          s.at('end2', 0);
          t.to(1, 0.9);
          t.to(6, 2, { delay: 1.1, ease: 'lin' });
          band.pulse(0.8, { delay: 3 });
          t.to(14, 2.4, { delay: 3.8, ease: 'lin' });
        },
      },
    ],
  };
};
