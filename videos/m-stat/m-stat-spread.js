// 数据的波动程度
// 核心画面：每一发离平均数有多远，就画一个多大的正方形；把正方形铺平分给五发，每发分到的那一块就是方差
export default ({ PI, range, lerp, clamp }) => {
  const JIA = [8, 9, 8, 7, 8];
  const YI = [10, 6, 9, 5, 10];
  const ANG = { JIA: [0.7, 2.7, 4.3, 5.5, 1.9], YI: [0.5, 3.4, 5.2, 1.3, 3.9] };

  /** 靶子：最外一圈 5 环，圆心 10 环。hit(分数, 角度) 是弹孔的位置 */
  const target = (s, [cx, cy], u) => {
    const o = s.custom((ctx, { c }) => {
      for (let v = 5; v <= 10; v++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (11 - v) * u, 0, 7);
        ctx.fillStyle = v % 2 ? 'rgba(28,34,66,0.95)' : 'rgba(15,19,42,0.95)';
        ctx.fill();
        ctx.strokeStyle = c('dim', v === 8 ? 0.9 : 0.4);
        ctx.lineWidth = v === 8 ? 3 : 2;
        ctx.stroke();
        ctx.fillStyle = c('dim', 0.85);
        ctx.font = '26px KaTeX_Main, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        if (v < 10) ctx.fillText(String(v), cx, cy - (10.5 - v) * u + 1);
      }
    });
    const hit = (v, a) => [cx + (10.5 - v) * u * Math.cos(a), cy + (10.5 - v) * u * Math.sin(a)];
    return { o, hit };
  };
  const signed = (d) => (d > 0 ? `+${d}` : d < 0 ? `−${-d}` : '0');
  const sum = (a) => a.reduce((x, y) => x + y, 0);

  return {
    scenes: [
      {
        title: '派谁上场',
        say: '甲、乙两人，只能派一个去比赛。[jia]甲打了五发：8、9、8、7、8。[yi]乙也打了五发：10、6、9、5、10。[sum]加起来都是 40 环，平均都是 8 环。[diff]可谁都看得出来，两个人不一样。怎么用一个数，把这个不一样说出来？',
        draw(s) {
          const A = target(s, [280, 290], 34);
          const B = target(s, [1000, 290], 34);
          s.at(0).group(A.o, B.o).show(0.5);
          s.at(0.4);
          s.label('甲', [66, 86], { size: 60, c: 'blue', weight: 700 }).show();
          s.label('乙', [1214, 86], { size: 60, c: 'orange', weight: 700 }).show();
          const shoot = (T, list, ang, c, x0, mark, dur) => {
            const holes = list.map((v, i) => s.dot(T.hit(v, ang[i]), { c, r: 12 }));
            const nums = list.map((v, i) => s.label(String(v), [x0 + (i - 2) * 74, 560], { size: 52, c }));
            s.at(mark, 0.9);
            s.group(holes).pop(0.35, { gap: dur });
            s.group(nums).pop(0.35, { gap: dur, delay: 0.15 });
            return { holes, nums };
          };
          const a = shoot(A, JIA, ANG.JIA, 'blue', 280, 'jia', 0.42);
          const b = shoot(B, YI, ANG.YI, 'orange', 1000, 'yi', 0.42);
          s.at('sum', 0.3);
          s.label('40 环', [640, 200], { size: 56 }).pop();
          s.at('sum', 1.6);
          s.label('平均 8 环', [640, 290], { size: 52, c: 'gold', weight: 700 }).pop();
          s.at('diff', 0.2).group(a.holes).pulse(0.8, { by: 1.5, gap: 0.08 });
          s.group(b.holes).pulse(0.8, { by: 1.5, gap: 0.08, delay: 1 });
          s.at('diff', 3);
          s.label('？', [640, 420], { size: 100, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '先试个最直接的办法：乙的每一发都减去 8，再把五个差加起来。会得到多少？', options: ['挺大的一个数，他忽高忽低', '0', '8'], answer: 1, why: '差有正有负，加在一起正好抵消。把它们画成箭头，看得最清楚。' },
      },
      {
        title: '全抵消了',
        say: '画一条 8 环的线，[dev]每一发离它多远，用箭头标出来。[chain]把乙的箭头首尾接上：上 2，下 2，上 1，下 3，再上 2。[zero]绕了一圈，回到起点，加起来是 0。[jia]甲也是 0。[so]正的负的互相抵消，这个办法不灵。',
        draw(s) {
          const mk = (list, box, c, name) => {
            const g = s.plane({ x: [0.4, 5.6], y: [4.4, 10.6], box, axes: false, equal: false });
            const line = g.line([0.4, 8], [5.6, 8], { c: 'gold', w: 5 });
            const join = s.num(0);
            const cum = list.map((_, i) => sum(list.slice(0, i).map((v) => v - 8)));
            const dots = list.map((v, i) => g.dot([i + 1, v], { c, r: 11 }));
            const arr = list.map((v, i) => (v === 8 ? null : g.arrow(() => [i + 1, 8 + cum[i] * join.v], () => [i + 1, v + cum[i] * join.v], { c, w: 8 })));
            const link = list.map((v, i) => (i ? g.line(() => [i, 8 + cum[i] * join.v], () => [i + 1, 8 + cum[i] * join.v], { c: 'dim', w: 3, dash: true }) : null));
            const tags = list.map((v, i) => (v === 8 ? null : g.label(signed(v - 8), () => [i + 1, (v + 8) / 2 + cum[i] * join.v], { size: 40, c, dir: 'right', gap: 14 })));
            const t = s.label(name, [box[0] + 6, 74], { size: 56, c, weight: 700 });
            return { g, line, dots, arr: arr.filter(Boolean), link: link.filter(Boolean), tags: tags.filter(Boolean), t, join };
          };
          const b = mk(YI, [90, 90, 640, 500], 'orange', '乙');
          const a = mk(JIA, [830, 90, 400, 500], 'blue', '甲');
          s.at(0);
          b.line.draw(0.8);
          a.line.draw(0.8);
          s.group(a.t, b.t).show();
          const l8 = s.label('8 环', [780, b.g.P([0, 8])[1]], { size: 36, c: 'gold' });
          l8.show();
          s.at(0.5).group(b.dots, a.dots).pop(0.3, { gap: 0.06 });
          s.at('dev', 0.1).group(b.arr, a.arr).draw(0.5, { gap: 0.18 });
          s.group(b.tags, a.tags).show(0.3, { gap: 0.18, delay: 0.3 });
          s.at('chain', -0.2).group(a.t, a.line, a.dots, a.arr, a.tags).dim(0.25);
          s.group(b.dots).hide(0.3);
          b.join.to(1, 1.3);
          s.group(b.link).show(0.4, { delay: 1.1 });
          s.at('chain', 1.3).group(b.arr).signal(0.7, { gap: 0.62, c: 'ink' });
          s.at('zero', 0.2);
          const end = b.g.dot([5, 8], { c: 'ink', r: 14 });
          end.pop();
          end.pulse(0.9, { by: 1.8, delay: 0.4 });
          s.at('zero', 1);
          s.label('$2-2+1-3+2=0$', [410, 74], { size: 50, c: 'orange' }).show();
          s.at('jia', -0.3).group(a.t, a.line, a.arr, a.tags).undim();
          s.group(a.dots).hide(0.3);
          a.join.to(1, 0.8);
          s.group(a.link).show(0.3, { delay: 0.6 });
          s.at('jia', 0.5);
          s.label('$1-1=0$', [1080, 74], { size: 50, c: 'blue' }).show();
          s.at('so', 0.6).group(b.arr, a.arr, b.tags, a.tags, b.link, a.link).dim(0.25, 0.8);
        },
      },
      {
        title: '画成正方形',
        say: ['换个办法：[sq]拿每个差当边，画一个正方形。[s2]差 2 环，面积 4；[s3]差 3 环，面积就是 9。[pos]不管朝上朝下，面积都是正的，再也抵消不掉。', '[sum]五个正方形加起来，一共 22 格。[avg]铺平了，分给五发，每发 4.4 格。[name]这个平均面积，就叫方差。'],
        draw(s) {
          const u = 58;
          const L0 = 74;
          const Y8 = 292;
          const D = YI.map((v) => v - 8);
          const gap = 26;
          const xs = D.map((_, i) => L0 + sum(D.slice(0, i).map((d) => Math.abs(d) * u + gap)));
          const line = s.line([L0 - 30, Y8], [L0 + 10 * u + 4 * gap + 30, Y8], { c: 'gold', w: 5 });
          s.at(0);
          line.draw(0.6);
          s.label('8 环', [732, Y8 + 32], { size: 36, c: 'gold' }).show();
          const arr = D.map((d, i) => s.arrow([xs[i], Y8], [xs[i], Y8 - d * u], { c: 'orange', w: 8 }));
          s.at(0.4).group(arr).draw(0.5, { gap: 0.1 });
          const grow = D.map(() => s.num(0));
          const sq = D.map((d, i) => s.rect(xs[i], () => (d > 0 ? Y8 - d * u : Y8), () => Math.abs(d) * u * grow[i].v, Math.abs(d) * u, { c: 'orange', fill: 0.22, w: 4, glow: 0 }));
          const open = (i, delay = 0) => {
            s.group(sq[i]).show(0.1, { delay });
            grow[i].to(1, 0.8, { delay });
          };
          const tag = D.map((d, i) => s.label(String(d * d), [xs[i] + (Math.abs(d) * u) / 2, Y8 - (d * u) / 2], { size: 30 + Math.abs(d) * 12, c: 'ink', weight: 700 }));
          s.at('sq', 0.5);
          open(0);
          s.at('s2', 0.8).group(tag[0]).pop();
          s.at('s3', 0);
          open(3);
          s.at('s3', 1.5).group(tag[3]).pop();
          s.at('pos', 0);
          [1, 2, 4].forEach((i, n) => {
            open(i, n * 0.4);
            tag[i].show(0.4, { delay: n * 0.4 + 0.6 });
          });
          s.at('pos', 2.2).group(sq).pulse(0.7, { by: 1.8, gap: 0.1 });
          // 把 22 个小格子铺成 5 列
          const cells = [];
          D.forEach((d, i) => range(Math.abs(d)).forEach((p) => range(Math.abs(d)).forEach((q) => cells.push([xs[i] + p * u, (d > 0 ? Y8 - d * u : Y8) + q * u]))));
          const x1 = 850;
          const y1 = 500;
          const T = s.marks;
          const g0 = T['avg'] - 0.6;
          const tiles = s.custom((ctx, { t, c }) => {
            cells.forEach(([x, y], k) => {
              const p = clamp((t - g0 - k * 0.05) / 0.9);
              const e = p * p * (3 - 2 * p);
              // 前 20 格铺满 4 行，最后 2 格压扁成 0.4 高的一条，面积不变
              const B = k < 20 ? [x1 + (k % 5) * u, y1 - (Math.floor(k / 5) + 1) * u, u, u] : [x1 + (k - 20) * 2.5 * u, y1 - 4.4 * u, 2.5 * u, 0.4 * u];
              const [X, Y, w, h] = [x, y, u, u].map((z, n) => lerp(z, B[n], e));
              ctx.fillStyle = c('orange', 0.32);
              ctx.strokeStyle = c('orange', 0.95);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.rect(X, Y, w, h);
              ctx.fill();
              ctx.stroke();
            });
          });
          s.at('sum', 0.1);
          tiles.show(0.4);
          s.group(sq).pulse(0.7, { by: 1.6, gap: 0.15 });
          const total = s.tex('4+4+1+9+4=22', [400, 84], { size: 54, c: 'orange' });
          total.write(1);
          s.at('avg', -0.6).group(sq).dim(0.22, 0.3);
          s.group(tag).hide(0.3);
          s.at('avg', 1.6);
          const cut = range(6).map((i) => s.line([x1 + i * u, y1], [x1 + i * u, y1 - 4.4 * u], { c: 'ink', w: 5 }));
          s.group(cut).draw(0.5, { gap: 0.08 });
          const no = range(5).map((i) => s.label(`${i + 1}`, [x1 + (i + 0.5) * u, y1 + 30], { size: 32, c: 'dim' }));
          s.group(no).show(0.3, { gap: 0.08 });
          const br = s.brace([x1 + 5 * u, y1], [x1 + 5 * u, y1 - 4.4 * u], { c: 'pink', side: -1, h: 20 });
          br.draw(0.5, { delay: 0.6 });
          const each = s.label('4.4', [x1 + 5 * u + 76, y1 - 2.2 * u], { size: 52, c: 'pink', weight: 700 });
          each.pop(0.4, { delay: 1 });
          s.at('name', 0.4);
          const f = s.tex('\\text{方差}=\\dfrac{\\orange{22}}{5}=\\pink{4.4}', [980, 118], { size: 52 });
          f.pop();
          f.pulse(0.9, { by: 1.12, delay: 0.8 });
        },
      },
      {
        title: '两块正方形',
        say: '[jia]甲照样画，只有两个小格，平均下来 0.4。[big]把两人的平均面积，摆成两个正方形，[see]谁更散，一眼就看出来。[side]正方形的边长叫标准差：乙大约 2.1 环，甲大约 0.63 环。[unit]它的单位，又变回了环。',
        draw(s) {
          const u = 124;
          const a = Math.sqrt(0.4) * u;
          const b = Math.sqrt(4.4) * u;
          const Y = 470;
          const k = s.num(0);
          s.at(0);
          s.label('甲', [330, 86], { size: 60, c: 'blue', weight: 700 }).show();
          s.label('乙', [880, 86], { size: 60, c: 'orange', weight: 700 }).show();
          s.line([80, Y], [1200, Y], { c: 'faint', w: 4 }).show();
          // 甲：两个 1×1 的格子并排，切成五条，每条 0.4，中间那条再改成正方形
          const xa = 330;
          const two = [s.rect(xa - u, Y - u, u, u, { c: 'blue', fill: 0.3, w: 4 }), s.rect(xa, Y - u, u, u, { c: 'blue', fill: 0.3, w: 4 })];
          s.at('jia', 0.4).group(two).pop(0.4, { gap: 0.15 });
          s.at('jia', 1.9);
          const cuts = range(1, 5).map((i) => s.line([xa - u + 0.4 * u * i, Y - u - 8], [xa - u + 0.4 * u * i, Y + 6], { c: 'ink', w: 4 }));
          s.group(cuts).draw(0.4, { gap: 0.1 });
          const c1 = s.rect(() => xa - lerp(0.4 * u, a, k.v) / 2, () => Y - lerp(u, a, k.v), () => lerp(0.4 * u, a, k.v), () => lerp(u, a, k.v), { c: 'blue', fill: 0.55, w: 4 });
          c1.show(0.3, { delay: 0.9 });
          s.at('jia', 2.6);
          const fa = s.tex('\\dfrac{2}{5}=0.4', [330, 210], { size: 56, c: 'blue' });
          fa.show();
          s.at('big', 0.1).group(two, cuts).hide(0.4);
          k.to(1, 0.9);
          const xb = 880;
          const sb = s.rect(xb - b / 2, Y - b, b, b, { c: 'orange', fill: 0.35, w: 4 });
          sb.pop(0.6, { delay: 0.9 });
          const lb = s.label('4.4', [xb, Y - b / 2], { size: 64, weight: 700 });
          const la = s.label('0.4', [xa, Y - a / 2], { size: 38, weight: 700 });
          s.group(lb, la).show(0.4, { delay: 1.4 });
          s.at('see', 0.2);
          sb.pulse(0.8, { by: 2 });
          c1.pulse(0.8, { by: 2, delay: 0.5 });
          s.at('side', 0.4);
          const eb = s.line([xb - b / 2, Y], [xb + b / 2, Y], { c: 'pink', w: 11 });
          const ea = s.line([xa - a / 2, Y], [xa + a / 2, Y], { c: 'pink', w: 11 });
          eb.draw(0.6);
          ea.draw(0.6, { delay: 0.3 });
          s.at('side', 2.2);
          s.tex('\\sqrt{4.4}\\approx2.1', [xb, Y + 50], { size: 50, c: 'pink' }).show();
          s.at('side', 4);
          s.tex('\\sqrt{0.4}\\approx0.63', [xa, Y + 50], { size: 50, c: 'pink' }).show();
          s.at('unit', -0.1);
          s.label('标准差，单位：环', [610, Y + 128], { size: 44, c: 'pink' }).show();
          s.group(ea, eb).pulse(0.9, { by: 1.6, gap: 0.3 });
        },
      },
      {
        title: '搬家和拉开',
        say: '再看五个数：1 到 5，方差是 2。[add]每个数都加 10，整队搬家，谁离平均数多远，一点没变，[same]方差还是 2。[mul]换成每个数都乘 2，每条边拉长到 2 倍，[four]面积就成了 4 倍，方差变成 8。',
        draw(s) {
          const k = s.num(1, { min: 0, max: 2, step: 0.1, label: '每个数乘', fmt: (v) => `${+v.toFixed(1)} 倍` });
          const add = s.num(0);
          const n = s.numline({ x: [0, 16], at: [120, 560, 1040], step: 1, size: 30 });
          s.at(0);
          n.draw(0.6);
          const val = (i) => (i + 1) * k.v + add.v;
          const mean = () => 3 * k.v + add.v;
          const u = 65; // 数轴上的一个单位
          const dots = range(5).map((i) => n.dot(() => val(i), { c: 'green', r: 13 }));
          s.at(0.4).group(dots).pop(0.3, { gap: 0.1 });
          const m = n.line(() => [mean(), 0], () => [mean(), 40], { c: 'gold', w: 6 });
          const mt = n.label(() => `平均 ${+mean().toFixed(1)}`, () => [mean(), 68], { size: 38, c: 'gold' });
          s.at(1).group(m, mt).show();
          // 上面一排：每个差各画一个正方形
          const cx = [250, 480, 640, 800, 1030];
          const base = 420;
          const side = (i) => Math.abs(i - 2) * k.v * u;
          const sq = [0, 1, 3, 4].map((i) => s.rect(() => cx[i] - side(i) / 2, () => base - side(i), () => side(i), () => side(i), { c: 'green', fill: 0.3, w: 4, glow: 0 }));
          const tx = [0, 1, 3, 4].map((i) => s.label(() => String(+((i - 2) ** 2 * k.v ** 2).toFixed(2)), () => [cx[i], Math.min(base - 26, base - side(i) / 2)], { size: 40, weight: 700 }));
          s.at(1.5).group(sq, tx).show(0.4, { gap: 0.06 });
          const z = s.dot([cx[2], base], { c: 'green', r: 7 });
          s.at(1.5).group(z).show();
          const f = s.label(() => `方差 ${+(2 * k.v ** 2).toFixed(2)}`, [640, 92], { size: 72, c: 'pink', weight: 700 });
          s.at(2.4).group(f).pop();
          s.at('add', 0.1);
          add.to(10, 1.8);
          s.at('same', 0).group(f).pulse(0.9, { by: 1.15 });
          s.at('mul', -0.2);
          add.to(0, 0.9);
          s.at('mul', 1.1);
          k.to(2, 1.8);
          s.at('four', 0.4).group(sq).pulse(0.8, { by: 1.8, gap: 0.1 });
          s.at('four', 1.5).group(f).pulse(0.9, { by: 1.2 });
        },
      },
      {
        title: '箱线图',
        say: '还有个办法不用算，只排队。[row]10 个人仰卧起坐的个数，从少到多站好。[mid]正中间切一刀，[q]前一半、后一半再各切一刀，[box]中间大约一半的人装进箱子，两头各伸一根须，就是箱线图。[yi]再看乙组：中位数一样，箱子却长了一倍。[warn]长，说的是散得开，不是人多。',
        draw(s) {
          const A = [30, 34, 36, 38, 40, 42, 44, 45, 48, 53];
          const B = [22, 28, 32, 36, 40, 42, 46, 50, 54, 60];
          const n = s.numline({ x: [20, 62], at: [150, 572, 1010], step: 10, size: 32 });
          s.at(0);
          n.draw(0.8);
          const X = (v) => n.P(v)[0];
          const plot = (D, y, c, name) => {
            const five = [D[0], D[2], (D[4] + D[5]) / 2, D[7], D[9]];
            const h = 46;
            const box = s.rect(X(five[1]), y - h, X(five[3]) - X(five[1]), 2 * h, { c, fill: 0.2, w: 5 });
            const mid = s.line([X(five[2]), y - h - 14], [X(five[2]), y + h + 14], { c: 'gold', w: 6 });
            const qs = [1, 3].map((i) => s.line([X(five[i]), y - h - 14], [X(five[i]), y + h + 14], { c: 'pink', w: 5 }));
            const wh = [s.line([X(five[1]), y], [X(five[0]), y], { c, w: 5 }), s.line([X(five[3]), y], [X(five[4]), y], { c, w: 5 })];
            const cap = [0, 4].map((i) => s.line([X(five[i]), y - 22], [X(five[i]), y + 22], { c, w: 5 }));
            const dots = D.map((v) => s.dot([X(v), y], { c, r: 11 }));
            const t = five.map((v, i) => s.label(String(v), [X(v), y - h - 38], { size: 36, c: i === 2 ? 'gold' : i % 2 ? 'pink' : c }));
            const nm = s.label(name, [70, y], { size: 44, c, weight: 700 });
            return { box, mid, qs, wh, cap, dots, t, nm };
          };
          const a = plot(A, 170, 'blue', '甲组');
          const b = plot(B, 410, 'orange', '乙组');
          s.at('row', 0.1).group(a.nm).show();
          s.group(a.dots).pop(0.3, { gap: 0.16 });
          s.at('mid', 0.2);
          a.mid.draw(0.5);
          a.t[2].show(0.3, { delay: 0.3 });
          s.at('q', 0.2);
          a.qs[0].draw(0.5);
          a.t[1].show(0.3, { delay: 0.3 });
          a.qs[1].draw(0.5, { delay: 0.9 });
          a.t[3].show(0.3, { delay: 1.2 });
          s.at('box', 0.2);
          a.box.draw(0.9);
          s.group(a.qs).hide(0.3, { delay: 0.9 });
          s.at('box', 1.8).group(a.wh).draw(0.6);
          s.group(a.cap).show(0.3, { delay: 0.6 });
          s.group(a.t[0], a.t[4]).show(0.3, { delay: 0.6 });
          s.at('yi', 0).group(b.nm).show();
          s.group(b.dots).pop(0.3, { gap: 0.05 });
          s.at('yi', 0.8);
          b.mid.draw(0.4);
          b.t[2].show();
          b.box.draw(0.8, { delay: 0.6 });
          s.group(b.wh).draw(0.5, { delay: 1.2 });
          s.group(b.cap, b.t[0], b.t[1], b.t[3], b.t[4]).show(0.3, { delay: 1.5 });
          s.at('yi', 2.6);
          s.group(a.box, b.box).pulse(0.8, { by: 1.8, gap: 0.3 });
          // 每一段里都是同样多的人
          s.at('warn', 0.9).group(b.dots.slice(3, 7)).pulse(0.8, { by: 1.7 });
          s.group(a.dots.slice(3, 7)).pulse(0.8, { by: 1.7, delay: 0.8 });
        },
      },
      {
        title: '看你要什么',
        say: '回到那两张靶子。[win]要是每发都得有 7 环才能赢，派甲，他五发都做到了。[rec]要是非打出 10 环不可，就得派乙，他五发里有两发。[last]方差只说稳不稳，不说好不好。选谁，看你要什么。',
        draw(s) {
          const A = target(s, [280, 290], 34);
          const B = target(s, [1000, 290], 34);
          s.at(0).group(A.o, B.o).show(0.4);
          const ha = JIA.map((v, i) => s.dot(A.hit(v, ANG.JIA[i]), { c: 'blue', r: 12 }));
          const hb = YI.map((v, i) => s.dot(B.hit(v, ANG.YI[i]), { c: 'orange', r: 12 }));
          const na = s.label('甲', [66, 86], { size: 60, c: 'blue', weight: 700 });
          const nb = s.label('乙', [1214, 86], { size: 60, c: 'orange', weight: 700 });
          s.at(0.3).group(ha, hb, na, nb).show(0.4, { gap: 0.04 });
          const va = s.label('方差 0.4', [280, 560], { size: 48, c: 'blue' });
          const vb = s.label('方差 4.4', [1000, 560], { size: 48, c: 'orange' });
          s.at(1).group(va, vb).show();
          s.at('win', 0.3);
          const r7 = [s.circle([280, 290], 4 * 34, { c: 'green', w: 7 }), s.circle([1000, 290], 4 * 34, { c: 'green', w: 7 })];
          s.group(r7).draw(1);
          const g7 = s.label('≥ 7 环', [640, 130], { size: 52, c: 'green' });
          g7.pop();
          s.at('win', 2.4).group(ha).pulse(0.6, { by: 1.7, gap: 0.16 });
          s.group(hb[1], hb[3]).color('red');
          s.group(hb[1], hb[3]).pulse(0.7, { by: 1.6 });
          const okA = s.label('派甲', [640, 230], { size: 60, c: 'blue', weight: 700 });
          okA.pop(0.4, { delay: 0.4 });
          s.at('rec', -0.1).group(r7, g7, okA).hide(0.3);
          s.group(hb[1], hb[3]).color('orange');
          s.at('rec', 0.3);
          const r10 = [s.circle([280, 290], 34, { c: 'gold', w: 7 }), s.circle([1000, 290], 34, { c: 'gold', w: 7 })];
          s.group(r10).draw(0.7);
          const g10 = s.label('10 环', [640, 130], { size: 52, c: 'gold' });
          g10.pop();
          s.at('rec', 2.3).group(hb[0], hb[4]).pulse(0.8, { by: 1.9, gap: 0.3 });
          const okB = s.label('派乙', [640, 230], { size: 60, c: 'orange', weight: 700 });
          okB.pop();
          s.at('last', 0).group(g10, okB, r10).hide(0.3);
          s.group(va, vb).pulse(0.9, { by: 1.3, delay: 0.3 });
          s.at('last', 2.6);
          s.label('先看平均', [640, 180], { size: 48, c: 'gold' }).pop();
          s.label('再看方差', [640, 270], { size: 48, c: 'pink' }).pop(0.4, { delay: 0.7 });
        },
      },
    ],
  };
};
