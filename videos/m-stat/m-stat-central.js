// 数据的集中趋势
// 核心画面：数据是木板上的球，平均数是让木板平衡的支点；把最远的球往外拖，支点得追过去，排在正中间的球却一动不动
export default ({ PI, range, lerp, clamp }) => {
  // 饭馆里 9 个人的月收入（元），先是随便坐的顺序
  const PAY = [5000, 3000, 6000, 4000, 7000, 5000, 4000, 6000, 5000];
  const RICH = 955000;
  const tall = (v) => 128 + v / 130;
  /** 从低到高排队时，第 i 个人站第几位 */
  const RANK = (() => {
    const o = range(9).sort((a, b) => PAY[a] - PAY[b] || a - b);
    const r = [];
    o.forEach((who, k) => (r[who] = k));
    return r;
  })();

  /**
   * 跷跷板。to(v) 是数轴上的横坐标，f 是支点的位置（会变的数或函数），sum 是“力矩”
   * put(v, h) 是木板上 v 处、离板面 h 高的点，会跟着木板倾斜
   */
  const seesaw = (s, { to, x, y = 390, f, tilt, col = 'gold' }) => {
    const F = () => (typeof f === 'function' ? f() : f.v);
    const put = (v, h = 0) => () => {
      const [cx, a] = [to(F()), tilt()];
      const d = to(typeof v === 'function' ? v() : v) - cx;
      return [cx + d * Math.cos(a) + h * Math.sin(a), y + d * Math.sin(a) - h * Math.cos(a)];
    };
    const board = s.custom((ctx, { c }) => {
      const A = put(x[0])();
      const B = put(x[1])();
      ctx.lineCap = 'round';
      ctx.strokeStyle = c('dim', 1);
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(...A);
      ctx.lineTo(...B);
      ctx.stroke();
      const X = to(F());
      ctx.beginPath();
      ctx.moveTo(X, y + 9);
      ctx.lineTo(X - 46, y + 104);
      ctx.lineTo(X + 46, y + 104);
      ctx.closePath();
      ctx.lineJoin = 'round';
      ctx.fillStyle = c(col, 0.45);
      ctx.fill();
      ctx.strokeStyle = c(col, 1);
      ctx.lineWidth = 5;
      ctx.stroke();
    });
    return { board, put };
  };

  return {
    scenes: [
      {
        title: '大富翁来了',
        say: '小饭馆里有 9 个人，[pay]月收入三千到七千，[avg]平均 5000 元。[door]门一开，进来一位大富翁，一个月挣 95 万 5 千。[jump]再算平均，每人 10 万！[poor]可是谁的口袋里，都没有多出一分钱。',
        draw(s) {
          const X = (i) => 84 + i * 96;
          const Y = 500;
          const floor = s.line([30, Y + 4], [1250, Y + 4], { c: 'faint', w: 5 });
          const ppl = PAY.map((v, i) => s.person([X(i), Y], { h: tall(v), c: 'dim' }));
          s.at(0).group(floor).show(0.3);
          s.group(ppl).pop(0.4, { gap: 0.05 });
          const open = s.num(0);
          const door = s.custom((ctx, { c }) => {
            ctx.strokeStyle = c('faint', 1);
            ctx.lineWidth = 6;
            ctx.strokeRect(1080, Y - 290, 140, 292);
            const w = lerp(140, 26, open.v);
            ctx.fillStyle = c('blue', 0.22);
            ctx.beginPath();
            ctx.moveTo(1220, Y - 290);
            ctx.lineTo(1220 - w, Y - 290 + open.v * 22);
            ctx.lineTo(1220 - w, Y + 2 + open.v * 20);
            ctx.lineTo(1220, Y + 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          door.show(0.4);
          s.at('pay', -0.2);
          const pay = PAY.map((v, i) => s.label(String(v), [X(i), Y + 42], { size: 32 }));
          s.group(pay).show(0.3, { gap: 0.1 });
          const mean = s.num(5000);
          const big = s.label(() => `平均 ${Math.round(mean.v / 100) * 100} 元`, [480, 120], { size: 76, c: 'gold', weight: 700 });
          s.at('avg', 0.2).group(big).pop();
          s.at('door', 0.2);
          open.to(1, 0.6);
          const rx = s.num(1150);
          const rich = s.person(() => [rx.v, Y], { h: 200, c: 'pink', walk: () => (rx.v < 1149 && rx.v > 981 ? 1150 - rx.v : null) });
          const hat = s.icon('🎩', () => [rx.v, Y - 222], { size: 74 });
          rich.show(0.4, { delay: 0.4 });
          hat.show(0.4, { delay: 0.4 });
          rx.to(980, 1.5, { delay: 0.7 });
          s.at('door', 2.2);
          const rp = s.label(String(RICH), [980, Y + 42], { size: 40, c: 'pink' });
          rp.pop();
          s.at('jump', 0.3);
          mean.to(100000, 1.8);
          big.pulse(1.2, { by: 1.25, delay: 1.2 });
          const share = PAY.map((v, i) => s.label('10 万？', [X(i), Y - tall(v) - 30], { size: 30, c: 'gold' }));
          s.group(share).pop(0.4, { gap: 0.08, delay: 1.1 });
          s.at('poor', 0.4).group(share).hide(0.4);
          s.group(pay).pulse(0.8, { by: 1.35, gap: 0.12, delay: 0.3 });
        },
        ask: { q: '按收入排成一队，站在正中间的人挣 5000。大富翁进来以后，正中间的收入变成多少？', options: ['也跳到 10 万左右', '还是 5000', '大约 5 万'], answer: 1, why: '多来一个人，正中间只往旁边挪半步，那里站的还是挣 5000 的人。排一排队就看见了。' },
      },
      {
        title: '站在正中间',
        say: '想知道普通人什么样，就[sort]按收入从低到高排队。[pair]两头各请走一位，再各请走一位，[mid]最后剩下正中间的人，他的收入叫中位数。[rich]大富翁也来排，站在队尾。[two]这回中间剩下两位，取他俩的平均，还是 5000。[more]他哪怕挣一个亿，也只占一个位置。',
        draw(s) {
          const Y = 500;
          const X0 = (i) => 84 + i * 96;
          const X = (k) => 118 + k * 116;
          const go = s.num(0);
          const at = (i) => lerp(X0(i), X(RANK[i]), go.v);
          const men = PAY.map((v, i) => [s.person(() => [at(i), Y], { h: tall(v), c: 'dim', walk: () => (go.v > 0 && go.v < 1 ? Math.abs(at(i) - X0(i)) : null), flip: X(RANK[i]) < X0(i) }), s.label(String(v), () => [at(i), Y + 42], { size: 32 })]);
          const line = []; // 按名次
          men.forEach((m, i) => (line[RANK[i]] = m));
          s.line([30, Y + 4], [1250, Y + 4], { c: 'faint', w: 5 }).show(0.2);
          s.at(0).group(men).show(0.3);
          s.at('sort', 0.1);
          go.to(1, 1.8);
          const dur = s.span('pair', 'mid');
          s.at('pair', 0.1);
          range(4).forEach((r) => {
            s.group(line[r], line[8 - r]).dim(0.13, 0.35);
            s.wait((dur - 0.3) / 4);
          });
          const mx = s.num(X(4));
          const mark = s.custom((ctx, { c }) => {
            ctx.fillStyle = c('blue', 1);
            ctx.beginPath();
            ctx.moveTo(mx.v, 312);
            ctx.lineTo(mx.v - 24, 270);
            ctx.lineTo(mx.v + 24, 270);
            ctx.closePath();
            ctx.fill();
          });
          s.at('mid', 0.1);
          line[4][0].color('blue');
          mark.show(0.3);
          const med = s.label('中位数 5000', () => [mx.v, 226], { size: 54, c: 'blue', weight: 700 });
          med.pop();
          // 大富翁来排队
          s.at('rich', -0.1).group(line.filter((_, k) => k !== 4)).undim(0.4);
          line[4][0].color('dim', 0.3);
          s.group(mark, med).dim(0.35);
          const rx = s.num(1330);
          const rich = s.person(() => [rx.v, Y], { h: 200, c: 'pink', walk: () => (rx.v > X(9) + 0.5 ? 1330 - rx.v : null), flip: true });
          const hat = s.icon('🎩', () => [rx.v, Y - 222], { size: 74 });
          s.at('rich', 0.1).group(rich, hat).show(0.2);
          rx.to(X(9), 1.3);
          let pay = s.label(String(RICH), [X(9), Y + 42], { size: 34, c: 'pink' });
          pay.show(0.3, { delay: 1.2 });
          s.at('two', -0.2);
          range(4).forEach((r) => {
            s.group(line[r], r ? line[9 - r] : [rich, hat, pay]).dim(0.13, 0.3);
            s.wait(0.32);
          });
          s.group(line[4][0], line[5][0]).color('blue');
          mx.to((X(4) + X(5)) / 2, 0.6);
          s.group(mark, med).undim(0.4);
          const f = s.tex('\\dfrac{5000+5000}{2}=5000', [980, 130], { size: 42, c: 'blue' });
          s.wait(0.4);
          f.write(0.9);
          s.at('more', -0.2).group(rich, hat, pay).undim(0.3);
          s.at('more', 0.2);
          pay = pay.set('1 亿', 0.3, { size: 44 });
          s.group(rich, hat).pulse(0.8, { by: 1.3 });
          s.group(mark, med).pulse(0.9, { by: 1.2, delay: 1 });
        },
      },
      {
        title: '跷跷板',
        say: ['平均数为什么跑得那么远？[ball]把 2、3、3、4、8，当成五个一样重的球，放到木板上。[bal]支点放在 4，正好平衡。[is]平均数，就是这个平衡点。', '现在[pull]把最远的球往外拖，板子歪了。[chase]支点只好追过去，追到 6，才又放平。[med]可排在正中间的那个球，一动也没动。'],
        draw(s) {
          const v = s.num(8, { min: 5, max: 18, step: 1, label: '最大的数', fmt: (x) => String(Math.round(x)) });
          const lag = s.num(0);
          const xs = [2, 3, 3, 4];
          const mean = () => (12 + v.v) / 5;
          const f = () => mean() - lag.v;
          const to = (x) => 140 + x * 50;
          const Y = 400;
          const b = seesaw(s, { to, x: [0, 20], y: Y, f, tilt: () => lag.v * 0.055 });
          const ax = s.numline({ x: [0, 20], at: [140, Y + 112, 1000], step: 2, size: 30 });
          s.at(0);
          ax.draw(0.7);
          b.board.show(0.4, { delay: 0.3 });
          const drop = range(5).map(() => s.num(330));
          const ball = (x, h, i) => {
            const P = () => {
              const [X0, Y0] = b.put(x, h)();
              return [X0, Y0 - drop[i].v];
            };
            return s.group(s.circle(P, 25, { c: 'violet', fill: 0.35, w: 4 }), s.label(() => String(Math.round(typeof x === 'function' ? x() : x)), P, { size: 32 }));
          };
          const balls = [ball(2, 33, 0), ball(3, 33, 1), ball(3, 84, 2), ball(4, 33, 3), ball(() => v.v, 33, 4)];
          // 上面一行是排好队的数；正中间的是第三个，也就是叠在上面的那个 3
          const row = [2, 3, 3, 4].map((x, i) => s.label(String(x), [400 + i * 120, 120], { size: 64 }));
          row.push(s.label(() => String(Math.round(v.v)), [880, 120], { size: 64 }));
          s.at('ball', 0.1).group(row).show(0.3, { gap: 0.3 });
          s.at('ball', 0.1);
          balls.forEach((q, i) => {
            q.show(0.2, { delay: i * 0.3 });
            drop[i].to(0, 0.5, { delay: i * 0.3, ease: 'in' });
          });
          s.at('bal', 0.3);
          const m = s.label(() => `平均数 ${+mean().toFixed(1)}`, () => [to(f()), 600], { size: 50, c: 'gold', weight: 700 });
          m.pop();
          b.board.pulse(0.6);
          s.at('is', 0.2).group(m).pulse(0.9, { by: 1.2 });
          s.at('pull', 0.1);
          m.hide(0.3);
          v.to(18, 1.8);
          lag.to(2, 1.8);
          s.at('chase', 0.1);
          lag.to(0, 1.8);
          m.show(0.4, { delay: 1.5 });
          s.at('med', 0.2);
          const mid = s.rect(600, 74, 80, 92, { c: 'blue', w: 5, fill: 0.15 });
          mid.draw(0.6);
          row[2].color('blue');
          const tag = s.label('中位数 3', [640, 212], { size: 46, c: 'blue', weight: 700 });
          tag.pop();
          balls[2].color('blue');
          balls[2].pulse(0.8, { by: 1.8, delay: 0.3 });
        },
      },
      {
        title: '有轻有重',
        say: '球也可以不一样重。[score]小华平时 95 分，期中 85，期末 75，[same]一样重的话，平衡点在 85。[w]可学校规定，三项按 2 比 3 比 5 算，[five]期末最重，压下 5 块砖。[slide]支点被拽过去，停在 82。[name]这叫加权平均数，2、3、5 就是权。',
        draw(s) {
          const to = (x) => 640 + (x - 85) * 36;
          const Y = 400;
          const f = s.num(85);
          const n = [s.num(1), s.num(1), s.num(1)];
          const W = [2, 3, 5];
          const V = [95, 85, 75];
          const C = ['green', 'blue', 'pink'];
          const torque = () => V.reduce((t, x, i) => t + n[i].v * (x - f.v), 0);
          const b = seesaw(s, { to, x: [71, 99], y: Y, f, tilt: () => clamp(torque() / 30, -1, 1) * 0.13 });
          const ax = s.numline({ x: [70, 100], at: [100, Y + 112, 1080], step: 5, size: 30 });
          s.at(0);
          ax.draw(0.6);
          b.board.show(0.4);
          const bricks = s.custom((ctx, { c }) => {
            V.forEach((x, i) => {
              const total = n[i].v;
              for (let k = 0; k < Math.ceil(total - 1e-6); k++) {
                const q = clamp(total - k);
                const P = b.put(x, 7 + 44 * k)();
                const a = Math.asin(clamp((b.put(x, 0)()[0] - b.put(x, 100)()[0]) / -100, -1, 1));
                ctx.save();
                ctx.translate(...P);
                ctx.rotate(a);
                ctx.fillStyle = c(C[i], 0.4);
                ctx.strokeStyle = c(C[i], 1);
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(-52, -41 * q, 104, 40 * q, 7);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
              }
            });
          });
          s.at('score', 0.1).group(bricks).show(0.4);
          const name = ['平时', '期中', '期末'].map((t, i) => s.label(`${t} ${V[i]}`, () => b.put(V[i], 7 + 44 * Math.max(1, n[i].v) + 36)(), { size: 42, c: C[i] }));
          s.group(name).show(0.4, { gap: 0.8 });
          const m = s.label(() => `平衡点 ${+f.v.toFixed(0)}`, () => [to(f.v), 600], { size: 48, c: 'gold', weight: 700 });
          s.at('same', 0.7).group(m).pop();
          s.at('w', 0.1).group(m).hide(0.3);
          const ratio = s.tex('\\green{2}:\\blue{3}:\\pink{5}', [640, 84], { size: 72 });
          s.at('w', 0.9);
          ratio.write(0.9);
          s.at('w', 0.9);
          n[0].to(2, 0.6, { delay: 0.3 });
          n[1].to(3, 0.9, { delay: 0.7 });
          s.at('five', 0);
          n[2].to(5, 1.5, { ease: 'lin' });
          s.at('slide', 0.1);
          f.to(82, 1.6);
          m.show(0.4, { delay: 1 });
          s.at('name', -0.2).group(ratio).hide(0.3);
          s.at('name', 0.2);
          s.tex('\\dfrac{\\green{95\\times2}+\\blue{85\\times3}+\\pink{75\\times5}}{\\green2+\\blue3+\\pink5}=\\gold{82}', [800, 104], { size: 46 }).write(1.4);
        },
      },
      {
        title: '卖得最多的鞋',
        say: '还有一种情况，两个数都帮不上忙。[pile]鞋店这周卖了 20 双鞋，[avg]平均尺码是 39.7，[no]世上哪有 39.7 码的鞋？[top]老板该看哪一堆最高：40 码，卖了 8 双。[mode]出现最多的那个数，叫众数。[care]是 40，不是 8。',
        draw(s) {
          const N = [[38, 3], [39, 5], [40, 8], [41, 3], [42, 1]];
          const Y = 556;
          const X = (z) => 640 + (z - 40) * 150;
          s.at(0);
          s.line([230, Y], [1050, Y], { c: 'dim', w: 5 }).draw(0.6);
          N.forEach(([z]) => s.label(`${z} 码`, [X(z), Y + 38], { size: 38, c: 'dim' }).show(0.4));
          let k = 0;
          const shoes = N.map(([z, n]) => range(n).map((j) => {
            const h = s.icon('👟', [X(z), Y - 30 - j * 52], { size: 56 });
            h.at0 = k++;
            return h;
          }));
          s.at('pile', -0.6);
          shoes.flat().forEach((h) => h.pop(0.35, { delay: h.at0 * 0.09 }));
          s.at('avg', 0.6);
          const mx = X(39.7);
          const l = s.line([mx, Y + 8], [mx, 78], { c: 'gold', w: 6, dash: true });
          l.draw(0.6);
          const t = s.label('平均 39.7 码', [mx - 24, 82], { size: 50, c: 'gold', dir: 'left', gap: 0, weight: 700 });
          t.pop(0.4, { delay: 0.4 });
          s.at('no', 0.6);
          t.pulse(0.8, { by: 1.2 });
          s.at('top', -0.1).group(l, t).hide(0.4);
          s.at('top', 0.2);
          s.group(shoes[0], shoes[1], shoes[3], shoes[4]).dim(0.25);
          s.group(shoes[2]).pulse(0.5, { by: 1.5, gap: 0.12 });
          const br = s.brace([X(40) + 40, Y - 4], [X(40) + 40, Y - 420], { c: 'dim', side: -1, h: 22 });
          br.draw(0.6, { delay: 1.2 });
          const cnt = s.label('8 双', [X(40) + 92, 340], { size: 46, c: 'dim', dir: 'right' });
          cnt.show(0.4, { delay: 1.6 });
          s.at('mode', 0.2);
          const box = s.rect(X(40) - 66, Y + 10, 132, 58, { c: 'green', w: 5, fill: 0.15 });
          box.draw(0.6);
          const md = s.label('众数 40', [330, 200], { size: 72, c: 'green', weight: 700 });
          md.pop(0.5, { delay: 0.5 });
          s.at('care', 0.1).group(md, box).pulse(0.8, { by: 1.25 });
          s.group(br, cnt).dim(0.2, 0.4, { delay: 0.8 });
        },
        ask: { q: '一则招聘广告写着“月平均工资 8000 元”。你去上班，多半能拿到 8000 左右吗？', options: ['能，平均就是大家都差不多', '不一定，先看看有没有特别高的'], answer: 1, why: '平均数是真的，却可能是被一两个人拽上去的。我们把工资条摊开看看。' },
      },
      {
        title: '一则招聘广告',
        say: '月平均工资 8000 元。[open]把 9 个人的工资摊开，一枚硬币是一千元。[line]8000 在这里。[seven]7 个人都够不着，[one]是经理一个人的 28000，把平均数拽上去的。[med]中位数和众数，都是 5000。[ask]广告没有撒谎。可看到平均数，先问一句：里面有没有大富翁？',
        draw(s) {
          const P = [4500, 4500, 5000, 5000, 5000, 5000, 6000, 9000, 28000];
          const Y = 590;
          const U = 16.5;
          const X = (i) => 130 + i * 118;
          const ad = s.group(s.panel(330, 200, 620, 220, { c: 'gold' }), s.label('招 聘', [640, 260], { size: 48, c: 'dim' }), s.label('月平均工资 8000 元', [640, 344], { size: 58, c: 'gold', weight: 700 }));
          s.at(0).group(ad).pop(0.5);
          s.at('open', -0.2).group(ad).hide(0.4);
          const T = s.marks;
          const low = s.num(0);
          const coins = s.custom((ctx, { t, c }) => {
            P.forEach((v, i) => {
              const n = v / 1000;
              for (let k = 0; k < Math.ceil(n); k++) {
                const born = clamp((t - T['open'] - 0.2 - i * 0.1 - k * 0.05) / 0.3);
                if (!born) continue;
                const half = k + 1 > n; // 半枚硬币是五百元
                const col = i === 8 ? 'pink' : i < 7 && low.v > 0.5 ? 'orange' : 'dim';
                ctx.fillStyle = c(col, 0.35 * born);
                ctx.strokeStyle = c(col, born);
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.roundRect(X(i) - 38, Y - (k + (half ? 0.5 : 1)) * U - (1 - born) * 40, 76, U * (half ? 0.5 : 1) - 2.5, 6);
                ctx.fill();
                ctx.stroke();
              }
            });
          });
          coins.show(0.1);
          s.line([60, Y + 4], [1160, Y + 4], { c: 'faint', w: 4 }).show(0.4);
          s.at('line', 0.1);
          const lv = (v) => Y - (v / 1000) * U;
          const l1 = s.line([60, lv(8000)], [1160, lv(8000)], { c: 'gold', w: 5, dash: true });
          l1.draw(0.8);
          const t1 = s.label('平均数 8000', [70, lv(8000) - 34], { size: 42, c: 'gold', dir: 'right', gap: 0, weight: 700 });
          t1.show(0.4, { delay: 0.4 });
          s.at('seven', 0.1);
          low.to(1, 0.2);
          const seven = s.label('7 个人不到 8000', [480, 330], { size: 46, c: 'orange' });
          seven.pop();
          s.at('one', 0.4);
          const boss = s.label('28000', [X(8) - 56, 180], { size: 48, c: 'pink', dir: 'left' });
          boss.pop();
          const tug = s.arrow([X(8) - 60, lv(8000) - 8], [X(8) - 60, 240], { c: 'pink', w: 6 });
          tug.draw(0.8, { delay: 0.3 });
          s.at('med', -0.1).group(seven, tug).hide(0.3);
          low.to(0, 0.2);
          s.at('med', 0.2);
          const l2 = s.line([60, lv(5000)], [1160, lv(5000)], { c: 'blue', w: 6 });
          l2.draw(0.8);
          const t2 = s.label('中位数、众数 5000', [330, 330], { size: 46, c: 'blue', weight: 700 });
          t2.pop(0.5, { delay: 0.3 });
          s.at('ask', 1.8).group(boss).pulse(0.9, { by: 1.25 });
          s.icon('🎩', [X(8), Y - 28 * U - 30], { size: 80 }).pop(0.5, { delay: 1 });
          s.group(t1, l1).dim(0.35, 0.6);
          s.group(t2).pulse(0.9, { by: 1.15, delay: 0.4 });
        },
      },
    ],
  };
};
