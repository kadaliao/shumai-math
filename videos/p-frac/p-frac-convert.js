// 分数与小数互化
// 核心画面：除以 7 的余数坐成一圈 6 个座位，走六步又回到老地方，小数就一圈一圈重来
export default ({ PI, range, lerp, clamp }) => {
  const F = (a, b) => `\\frac{${a}}{${b}}`;

  return {
    scenes: [
      {
        title: '停不下来的 3',
        say: '拿出计算器。[a]1 除以 4，得 0.25，干干净净。[b]再按 1 除以 3：[run]0.3333……3 一个接一个往外冒，冲出屏幕，还停不下来！[q]是计算器坏了吗？',
        draw(s) {
          const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '.', '=', '+'];
          const [a, b, run] = ['a', 'b', 'run'].map((m) => s.marks[m]);
          const taps = [[a, '1'], [a + 0.45, '÷'], [a + 0.9, '4'], [a + 1.4, '='], [b + 0.3, '1'], [b + 0.7, '÷'], [b + 1.1, '3'], [b + 1.5, '=']];
          const n = s.num(0);
          const calc = s.custom((ctx, { t, c }) => {
            ctx.fillStyle = c('dim', 0.12);
            ctx.strokeStyle = c('dim', 0.9);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.roundRect(90, 40, 440, 570, 28);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = 'rgba(53,240,176,0.12)';
            ctx.beginPath();
            ctx.roundRect(120, 72, 380, 116, 12);
            ctx.fill();
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            keys.forEach((k, i) => {
              const x = 168 + (i % 4) * 95;
              const y = 256 + Math.floor(i / 4) * 95;
              const hit = taps.some(([t0, q]) => q === k && t >= t0 && t < t0 + 0.35);
              ctx.fillStyle = hit ? c('gold', 0.8) : c('dim', 0.2);
              ctx.beginPath();
              ctx.roundRect(x - 39, y - 37, 78, 74, 14);
              ctx.fill();
              ctx.fillStyle = c('ink', 0.95);
              ctx.font = '42px KaTeX_Main, serif';
              ctx.fillText(k, x, y + 2);
            });
            // 屏幕上的字
            ctx.textAlign = 'left';
            ctx.font = '76px KaTeX_Main, serif';
            const seen = taps.filter(([t0]) => t >= t0);
            const cur = seen.length > 4 ? seen.slice(4) : seen;
            const typed = cur.map((x) => x[1]).join('');
            ctx.fillStyle = c('green', 1);
            if (!typed.includes('=')) ctx.fillText(typed, 146, 132);
            else if (seen.length <= 4) ctx.fillText('0.25', 146, 132);
            else {
              const N = Math.round(n.v);
              ctx.fillText('0.', 146, 132);
              for (let i = 0; i < N; i++) {
                // 先占满屏幕，再沿着右边一行一行铺开
                const [x, y] = i < 28 ? [204 + i * 37, 132] : [575 + ((i - 28) % 18) * 37, 220 + Math.floor((i - 28) / 18) * 88];
                ctx.fillStyle = i < 8 ? c('green', 1) : c('pink', i < 28 ? 0.95 : 0.75);
                ctx.fillText('3', x, y);
              }
            }
          });
          s.at(0);
          calc.show(0.4);
          s.at('a', 1.4);
          s.tex('1\\div4=\\green{0.25}', [900, 300], { size: 84 }).show(0.4).hide(0.3, { delay: Math.max(0.6, b - a - 1.6) });
          s.at(run - 0.1);
          n.to(28, 2.2, { ease: 'lin' });
          n.to(28 + 18 * 5, 3.6, { ease: 'lin', delay: 2.2 });
          s.at('q', 0.4);
          s.label('坏了？', [900, 330], { size: 76, bg: true, c: 'ink', weight: 700 }).pop();
        },
        ask: { q: '$1\\div3$ 一直往下除，最后会怎样？', options: ['位数很多，但总会写完', '永远写不完，一直是 3', '后面会冒出别的数字'], answer: 1, why: '计算器没有坏。道理藏在每次“剩下的那一份”里，接着看。' },
      },
      {
        title: '一格不剩',
        say: '先看写得完的。[one]一整块当作 1，切成 100 小格，[four]平均分给 4 个人，每人正好 25 格，[none]一格不剩。25 格就是{$\\frac{25}{100}$|一百分之二十五}，写成 0.25。[back]倒过来，0.25 就是{$\\frac{25}{100}$|一百分之二十五}，约分得{$\\frac14$|四分之一}。',
        draw(s) {
          const U = 50;
          const [x0, y0] = [100, 70];
          const g = s.cells([x0, y0], 10, 10, { u: U, c: 'dim', n: 0 });
          s.at(0);
          s.rect(x0, y0, 500, 500, { c: 'dim', w: 5, fill: 0.08 }).show(0.4);
          s.at('one', 1.2);
          g.draw(1);
          const cs = ['gold', 'blue', 'green', 'violet'];
          s.at('four');
          const q = range(4).map((k) => s.rect(x0 + (k % 2) * 250, y0 + Math.floor(k / 2) * 250, 250, 250, { c: cs[k], fill: 0.42, w: 6 }));
          s.group(q).show(0.4, { gap: 0.25 });
          const nums = range(4).map((k) => s.label('25', [x0 + 125 + (k % 2) * 250, y0 + 125 + Math.floor(k / 2) * 250], { size: 76, weight: 700 }));
          s.at('four', 1.8).group(nums).pop(0.4, { gap: 0.12 });
          s.at('none', 0.6);
          const e = s.tex(`${F(1, 4)}=${F(25, 100)}=\\gold{0.25}`, [930, 210], { size: 88 });
          e.write(1.6);
          q[0].pulse(0.8, { by: 1.8, delay: 1.4 });
          s.at('back');
          const r = s.tex(`\\gold{0.25}=${F(25, 100)}=${F(1, 4)}`, [930, 430], { size: 88 });
          r.write(3);
        },
      },
      {
        title: '总剩一份',
        say: '再看{$\\frac13$|三分之一}，把 1 平均分给 3 个人。[cut]先切成 10 小份，[take]每人拿 3 份，[left]剩下 1 份。[down]把剩下的这份，再切成 10 小份，每人又拿 3 份，[again]又剩 1 份！[loop]再切，再分，还是剩 1 份。剩下的老是一个样，写出来的也就老是 3，没有尽头。',
        draw(s) {
          const u = 78;
          const x0 = 80;
          const h = 66;
          const Y = (k) => 46 + k * 98;
          const cs = ['gold', 'blue', 'green'];
          const heads = [940, 1110].map((x, i) => s.label(['写下', '剩下'][i], [x, 12], { size: 32, c: ['ink', 'pink'][i], dir: 'down', gap: 0 }));
          const rows = range(5).map((k) => {
            const p = s.num(k ? 0 : 1);
            // 上一行剩下的一小份，落下来，变成新的一整条
            const bar = s.rect(() => lerp(x0 + 9 * u, x0, p.v), () => lerp(Y(k - 1), Y(k), clamp(p.v * 2)), () => lerp(u, 10 * u, p.v), h, { c: k ? 'pink' : 'ink', fill: 0.2, w: 4 });
            const parts = range(3).map((i) => range(3).map((j) => s.rect(x0 + (i * 3 + j) * u, Y(k), u, h, { c: cs[i], fill: 0.5, w: 3, glow: 0 })));
            const rest = s.rect(x0 + 9 * u, Y(k), u, h, { c: 'pink', fill: 0.6, w: 5 });
            const cuts = range(1, 10).map((i) => s.line([x0 + i * u, Y(k)], [x0 + i * u, Y(k) + h], { c: 'dim', w: 3 }));
            const d = s.label('3', [940, Y(k) + h / 2 + 12], { size: 58 });
            const r = s.label('1', [1110, Y(k) + h / 2 + 12], { size: 58, c: 'pink' });
            return { p, bar, parts, rest, cuts, d, r };
          });
          const share = (w) => {
            w.bar.fill(0.03, 0.4);
            s.group(w.parts.flat()).show(0.3, { gap: 0.04 });
            w.d.pop(0.4, { delay: 0.3 });
          };
          const left = (w) => {
            w.rest.show(0.3);
            w.rest.pulse(0.7, { by: 1.8 });
            w.r.pop(0.4, { delay: 0.2 });
          };
          const fall = (w, d) => {
            w.bar.show(0.1);
            w.p.to(1, d);
          };
          s.at(0);
          rows[0].bar.show(0.4);
          s.at('cut').group(rows[0].cuts).draw(0.3, { gap: 0.06 });
          s.at('take');
          s.group(heads).show();
          share(rows[0]);
          const who = ['🧒', '👧', '👦'].map((c, i) => s.icon(c, [x0 + (i * 3 + 1.5) * u, Y(0) + h / 2], { size: 52 }));
          s.group(who).pop(0.4, { gap: 0.1 });
          s.at('left');
          left(rows[0]);
          s.at('down', 0.4);
          fall(rows[1], 1);
          s.wait(1);
          s.group(rows[1].cuts).show(0.2);
          s.wait(1.1);
          share(rows[1]);
          s.at('again');
          left(rows[1]);
          s.at('loop');
          s.stagger([2, 3, 4], 1.7, (k) => {
            const t = s.t;
            fall(rows[k], 0.6);
            s.at(t + 0.6).group(rows[k].cuts).show(0.1);
            s.at(t + 0.75);
            share(rows[k]);
            s.at(t + 1.15);
            left(rows[k]);
            s.at(t);
          });
          s.wait(2.2);
          s.tex(`${F(1, 3)}=0.3333\\cdots`, [470, 572], { size: 76 }).write(1.4);
        },
      },
      {
        title: '六个座位',
        say: '分母换成 7，更好看。[seat]除以 7，剩下的只能是 1 到 6，就这 6 个座位。[go]从 1 出发，每除一步，跳到下一个座位，写下一个数字：1、4、2、8、5、7。[home]第六步，又坐回了 1！[round]座位就这么几个，迟早要坐回老地方，后面只好一圈一圈重来。[name]这就叫循环小数，把转圈的这一节，头尾各点一个点。',
        draw(s) {
          const C = [330, 320];
          const R = 205;
          const seats = [1, 3, 2, 6, 4, 5];
          const digits = [1, 4, 2, 8, 5, 7];
          const ang = (k) => -PI / 2 + (k * PI) / 3;
          const at = (k, r = R) => [C[0] + r * Math.cos(ang(k)), C[1] + r * Math.sin(ang(k))];
          const k = s.num(0, { min: 0, max: 18, step: 1, label: '除了几步', fmt: (v) => `${Math.round(v)} 步` });
          const step = () => Math.floor(k.v + 0.02);
          s.at(0);
          s.circle(C, R, { c: 'faint', w: 5 }).draw(0.8);
          s.tex('1\\div7', C, { size: 66 }).show();
          s.at('seat', 1);
          const ring = seats.map((n, i) => s.circle(at(i), 42, { c: 'pink', w: 5, fill: 1, fc: '#1a1030' }));
          const labs = seats.map((n, i) => s.label(String(n), at(i), { size: 52 }));
          s.group([0, 2, 1, 4, 5, 3].map((i) => [ring[i], labs[i]]).flat()).pop(0.35, { gap: 0.1 });
          s.at('go', -0.2);
          const dg = digits.map((d, i) => s.label(String(d), at(i + 0.5, R - 62), { size: 46, c: 'gold' }));
          const ball = s.circle(() => at(k.v), 52, { c: 'gold', w: 8 });
          ball.show();
          const out = s.label(() => {
            const n = step();
            const all = range(n).map((i) => digits[i % 6]);
            const col = ['gold', 'blue', 'green'];
            return `$0.${range(3).map((g) => (all.slice(g * 6, g * 6 + 6).length ? `\\${col[g]}{${all.slice(g * 6, g * 6 + 6).join('')}}` : '')).join('')}${n >= 18 ? '\\cdots' : ''}$`;
          }, [610, 170], { size: 54, dir: 'right', gap: 0 });
          out.show();
          const now = s.label(() => `剩下 $\\pink{${seats[step() % 6]}}$`, [610, 290], { size: 50, dir: 'right', gap: 0, c: 'dim' });
          now.show();
          const d6 = (s.span('go', 'home') - 3.4) / 6;
          s.at('go', 3.3);
          range(6).forEach((i) => {
            k.to(i + 1, Math.min(0.42, d6 * 0.8), { delay: i * d6 });
            dg[i].show(0.3, { delay: i * d6 + 0.2 });
          });
          s.at('home');
          ring[0].pulse(0.9, { by: 2 });
          ball.pulse(0.9, { by: 1.8 });
          s.at('round');
          k.to(18, 4, { ease: 'lin' });
          s.at('name', 1);
          const e = s.tex(`${F(1, 7)}=0.\\dot{\\gold{1}}\\gold{4285}\\dot{\\gold{7}}`, [900, 460], { size: 84 });
          e.pop();
          e.pulse(0.9, { by: 1.1, delay: 1 });
        },
      },
      {
        title: '2 要配 5',
        say: '什么样的分母才写得完？得能变成 10、100、1000 这样的数。[ten]10 是 2 乘 5，[pair]2 和 5 总是成对的。[twenty]20 呢，2 乘 2 乘 5，[add]再补一个 5，配齐了，正好 100。[twelve]12 呢，2 乘 2 乘 3，[five]5 可以补，[three]这个 3 却永远配不上对。[no]混进了 3、7 这样的，就写不完。',
        draw(s) {
          const ys = [105, 310, 515];
          const xs = [320, 420, 580, 680, 840, 940];
          const card = (i, r, t, c) => s.card([xs[i], ys[r]], t, { w: 88, h: 124, size: 64, c: c || { 2: 'blue', 5: 'gold', 3: 'red' }[t] });
          // 补进来的 5 不属于原来的分母，换个颜色，下面写“补”
          const extra = (i, r) => [card(i, r, '5', 'orange'), s.label('补', [xs[i], ys[r] + 99], { size: 32, c: 'orange' })];
          const slot = (i, r) => s.rect(xs[i] - 44, ys[r] - 62, 88, 124, { c: 'faint', w: 3, dash: true });
          const pair = (g, r, c = 'green') => s.rect(xs[g * 2] - 56, ys[r] - 74, 212, 148, { c, w: 5 });
          const name = (r, t) => s.label(`$${t}$`, [205, ys[r]], { size: 80, dir: 'left', gap: 0 });
          s.at(0.2);
          name(0, '10').show();
          s.at(2.2);
          s.label('$10,\\;100,\\;1000$', [760, ys[0]], { size: 72, c: 'green', dir: 'right', gap: 0 }).show();
          s.at('ten', 0.3).group(card(0, 0, '2'), card(1, 0, '5')).pop(0.4, { gap: 0.35 });
          s.at('pair', 0.6);
          pair(0, 0).draw(0.6);
          s.at('twenty');
          name(1, '20').show();
          s.at('twenty', 0.6).group(card(0, 1, '2'), card(2, 1, '2'), card(1, 1, '5')).pop(0.4, { gap: 0.4 });
          slot(3, 1).show(0.4, { delay: 1.4 });
          s.at('add', 0.3);
          s.group(extra(3, 1)).pop(0.5);
          s.group(pair(0, 1), pair(1, 1)).draw(0.5, { gap: 0.2, delay: 0.6 });
          s.tex(`${F(7, 20)}=${F(35, 100)}=\\green{0.35}`, [1010, ys[1]], { size: 58 }).show(0.4, { delay: 1.6 });
          s.at('twelve');
          name(2, '12').show();
          const three = card(4, 2, '3');
          s.at('twelve', 0.6).group(card(0, 2, '2'), card(2, 2, '2'), three).pop(0.4, { gap: 0.4 });
          s.at('five');
          s.group(extra(1, 2), extra(3, 2)).pop(0.4, { gap: 0.1 });
          s.group(pair(0, 2), pair(1, 2)).draw(0.4, { gap: 0.2, delay: 0.5 });
          s.at('three');
          three.pulse(0.9, { by: 1.4 });
          slot(5, 2).show();
          s.label('?', [xs[5], ys[2]], { size: 72, c: 'red' }).pop(0.4, { delay: 0.5 });
          s.at('no');
          s.label('写不完', [1130, ys[2]], { size: 50, c: 'red' }).pop();
          three.pulse(0.9, { by: 1.4, delay: 0.6 });
        },
        ask: { q: '$\\frac{3}{12}$ 能不能写成一个写得完的小数？', options: ['不能，12 里面有 3', '能'], answer: 1, why: '别急着看分母，先约分。约完以后，那个 3 还在不在？' },
      },
      {
        title: '先约分',
        say: '{$\\frac3{12}$|十二分之三}，[cut]上面有 3，下面也有 3，一约都没了，只剩{$\\frac14$|四分之一}，[ok]写得完。[first]所以要先约成最简分数，再去看分母。[fin]计算器没有坏。分数和小数，是同一个数的两种写法，[okay]有的走几步就到头，[spin]有的一直转圈。',
        draw(s) {
          const up = s.card([420, 130], '3', { w: 100, h: 140, size: 72, c: 'red' });
          const low = ['2', '2', '3'].map((t, i) => s.card([300 + i * 120, 340], t, { w: 100, h: 140, size: 72, c: t === '3' ? 'red' : 'blue' }));
          const bar = s.line([230, 235], [610, 235], { c: 'ink', w: 6 });
          s.at(0).group(up, bar, low).pop(0.4, { gap: 0.08 });
          const f0 = s.tex(F(3, 12), [800, 235], { size: 120 });
          f0.show();
          s.at('cut', 1.2);
          s.group(up, low[2]).pulse(0.6, { by: 1.4 });
          s.wait(0.7);
          up.move([0, -90], 0.6);
          low[2].move([0, 90], 0.6);
          s.group(up, low[2]).hide(0.6);
          const one = s.card([420, 130], '1', { w: 100, h: 140, size: 72, c: 'dim' });
          one.pop(0.4, { delay: 0.7 });
          const f1 = s.tex(`=${F(1, 4)}`, [872, 235], { size: 120, dir: 'right' });
          f1.show(0.4, { delay: 1.2 });
          s.at('ok');
          const f2 = s.tex('=\\green{0.25}', [886, 400], { size: 96, dir: 'right', gap: 0 });
          f2.pop();
          s.at('first');
          const tip = s.label('先约分，再看分母', [420, 520], { size: 46, c: 'gold' });
          tip.show();
          s.at('fin');
          s.group(up, low, bar, one, tip, f0, f1, f2).hide(0.3);
          s.wait(0.3);
          s.tex(`${F(1, 4)}=\\green{0.25}`, [340, 190], { size: 110 }).show(0.5);
          s.tex(`${F(1, 3)}=0.\\dot{\\pink{3}}`, [930, 190], { size: 110 }).show(0.5, { delay: 0.5 });
          const w = s.num(0);
          const road = s.line([150, 460], [500, 460], { c: 'faint', w: 6 });
          const loop = s.circle([930, 450], 110, { c: 'faint', w: 6 });
          const flag = s.icon('🏁', [560, 440], { size: 90 });
          s.wait(1.2).group(road, loop).draw(0.8, { gap: 0.3 });
          flag.pop(0.4, { delay: 0.5 });
          s.at('okay');
          s.dot(() => [150 + 350 * w.v, 460], { r: 15, c: 'green' }).show(0.2);
          w.to(1, 1.4);
          flag.pulse(0.7, { by: 1.5, delay: 1.4 });
          s.at('spin');
          const q = s.num(0);
          s.dot(() => [930 + 110 * Math.sin(q.v), 450 - 110 * Math.cos(q.v)], { r: 15, c: 'pink' }).show(0.2);
          q.to(4 * PI, 3.4, { ease: 'lin' });
        },
      },
    ],
  };
};
