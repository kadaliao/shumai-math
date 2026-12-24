// 时间与日历
// 核心画面：时针一天走的两圈，被拉直成一条 0 到 24 的线
/** 红叉：打在错误的写法旁边 */
const cross = (s, x, y, r = 22) => s.group(s.line([x - r, y - r], [x + r, y + r], { c: 'red', w: 8 }), s.line([x + r, y - r], [x - r, y + r], { c: 'red', w: 8 }));

export default ({ PI, range, lerp, clamp }) => ({
  scenes: [
    {
      title: '八点见',
      say: '小明和小红约好，明天 8 点在公园见。[am]小明早上 8 点就来了，等啊等，没有人。[pm]小红晚上 8 点才到，也没有人。[same]两个人都没看错钟，钟面一模一样！[why]毛病出在哪儿呢？',
      draw(s) {
        const A = [360, 250];
        const B = [920, 250];
        const t = s.num(300);
        t.to(480, 1.4);
        const ka = s.clock({ at: A, r: 165, time: t });
        const kb = s.clock({ at: B, r: 165, time: t });
        s.at(0).group(ka, kb).pop(0.6, { gap: 0.2 });
        s.at('am');
        const sun = s.icon('☀️', [150, 110], { size: 90 });
        sun.pop();
        const p1 = s.person([360, 600], { h: 140, c: 'gold' });
        p1.show();
        const l1 = s.label('小明', [450, 545], { size: 34, c: 'gold', dir: 'right', gap: 0 });
        l1.show();
        s.at('pm');
        const moon = s.icon('🌙', [1130, 110], { size: 84 });
        moon.pop();
        const p2 = s.person([920, 600], { h: 140, c: 'violet' });
        p2.show();
        s.label('小红', [1010, 545], { size: 34, c: 'violet', dir: 'right', gap: 0 }).show();
        s.at('same');
        const eq = s.label('=', [640, 250], { size: 110, c: 'green' });
        eq.pop();
        s.group(ka, kb).pulse(0.9, { by: 1.12 });
        s.at('why');
        eq.set('?', 0.3, { c: 'pink' }).pulse(0.9, { by: 1.3, delay: 0.3 });
      },
      ask: { q: '一整天里，钟面上的时针要走几圈？', options: ['1 圈', '2 圈', '24 圈'], answer: 1, why: '钟面上只有 12 个数，一天却有 24 小时，所以时针要走两圈，每个钟点都会遇到两次。' },
    },
    {
      title: '满六十进一',
      say: '先看钟面。[one]长长的分针走 1 小格，是 1 分；[five]走 1 大格，是 5 分；[round]走满一圈，是 60 分。[hour]再看短短的时针，这时它刚好挪了 1 大格，就是 1 小时。[sixty]所以 1 时等于 60 分，满 60 才进一，[not]不是满 100。',
      draw(s) {
        const c = [370, 320];
        const R = 260;
        const m = s.num(0, { min: 0, max: 60, step: 1, label: '分针走了', fmt: (v) => `${Math.round(v)} 分` });
        const k = s.clock({ at: c, r: R, time: () => 240 + m.v });
        s.at(0);
        k.pop(0.6);
        const sweep = (r, w, turns0, turns1, col) => s.arc(c, r, () => turns0 * 2 * PI - PI / 2, () => turns1() * 2 * PI - PI / 2, { c: col, w });
        const a1 = sweep(R + 18, 14, 0, () => m.v / 60, 'blue');
        const a2 = sweep(R * 0.52, 12, 4 / 12, () => (4 + m.v / 60) / 12, 'gold');
        s.at('one', -0.1).group(a1, a2).show(0.2);
        m.to(1, 0.6);
        const n1 = s.label(() => `分针：**${Math.round(m.v)}** 分`, [720, 200], { size: 58, c: 'blue', dir: 'right', gap: 0 });
        n1.show();
        s.at('five');
        m.to(5, 0.9);
        s.at('round');
        m.to(60, 3, { ease: 'io' });
        s.at('hour');
        const n2 = s.label(() => (m.v > 59.5 ? '时针：**1** 大格' : '时针：不到 1 大格'), [720, 300], { size: 58, c: 'gold', dir: 'right', gap: 0 });
        n2.show();
        a2.pulse(1, { by: 2 });
        s.at('sixty');
        const f = s.label('1 时 = 60 分', [720, 430], { size: 66, dir: 'right', gap: 0 });
        f.write(0.8);
        s.at('not');
        const bad = s.label('1 时 = 100 分', [720, 530], { size: 46, c: 'red', dir: 'right', gap: 0 });
        bad.show();
        cross(s, 1070, 532).draw(0.3, { delay: 0.4, gap: 0.2 });
      },
    },
    {
      title: '把两圈拉直',
      say: ['一天从夜里 0 点开始。[l1]时针走第一圈，从夜里走到中午；[l2]再走第二圈，从中午走到夜里。[un]现在，把这两圈拉直，变成一条长长的线！', '[num]第二圈别从 1 重新数，接着 12 往下，13、14，[e24]一直数到 24。[pm3]下午 3 点，3 加 12，是 15 点。[pm8]晚上 8 点呢？就是 20 点。[fix]早上 8 点，晚上 20 点，再也不会弄混了。'],
      draw(s) {
        const L = 1080;
        const u = s.num(0);
        const m = s.num(0);
        const cx = 640;
        // 一条长 L 的带子，中点是中午 12 点；m=0 时卷成两圈，m=1 时完全拉直
        const at = (h, off = 0) => {
          const e = m.v;
          const kap = ((4 * PI) / L) * (1 - e) + 1e-5;
          const z = lerp(2.25, 1, e);
          const q = (kap * (h - 12) * L) / 24;
          const o = (30 * (h - 12)) / 12 * (1 - e) + off;
          const yTop = lerp(120, 330, e);
          return [cx + (z * Math.sin(q)) / kap + Math.sin(q) * o, yTop + (z * (1 - Math.cos(q))) / kap - Math.cos(q) * o];
        };
        const run = (a, b, c) => s.path(() => {
          const e = Math.max(a, Math.min(b, u.v));
          return range(97).map((i) => at(lerp(a, Math.max(e, a + 0.01), i / 96)));
        }, { c, w: 16 });
        const r1 = run(0, 12, 'gold');
        const r2 = run(12, 24, 'violet');
        s.at(0).group(r1).show(0.2);
        s.at('l2').group(r2).show(0.1);
        const dots = range(25).map((h) => s.dot(() => at(h), { r: h % 12 ? 6 : 10, c: 'ink' }));
        const nums = range(25).map((h) => s.label(String(h > 12 ? h - 12 : h), () => at(h, h > 11 ? 42 : m.v > 0.5 ? 42 : -40), { size: 32, c: h > 12 ? 'violet' : 'gold', gap: 0 }));
        s.at('l1');
        const d1 = Math.max(2, s.span('l1', 'l2') - 0.3);
        u.to(12, d1, { ease: 'lin' });
        s.group(dots.slice(0, 13)).pop(0.3, { gap: d1 / 12 });
        s.group(nums.slice(0, 13)).show(0.3, { gap: d1 / 12 });
        s.at('l2');
        const d2 = Math.max(2, s.span('l2', 'un') - 0.3);
        u.to(24, d2, { ease: 'lin' });
        s.stagger(range(13, 25), d2 / 12, (h) => s.group(dots[h], nums[h]).show(0.3));
        const hand = s.arrow([cx, 335], () => {
          const p = at(u.v);
          const c = [cx, 313];
          return [lerp(c[0], p[0], 0.58), lerp(c[1], p[1], 0.58)];
        }, { c: 'gold', w: 9 });
        s.at(0.2);
        hand.show(0.3);
        s.at('un');
        hand.hide(0.3);
        m.to(1, 2.2);
        // 第二圈换成 13～24
        s.at('num');
        const late = range(13, 25).map((h) => s.label(String(h), () => at(h, -46), { size: 32, c: 'green', gap: 0 }));
        s.group(late).show(0.3, { gap: Math.max(0.12, s.span('num', 'e24') / 11) });
        const halves = [s.label('上午', [370, 190], { size: 44, c: 'gold' }), s.label('下午和晚上', [910, 190], { size: 44, c: 'violet' })];
        s.at('num', -0.4).group(halves).show();
        const X = (h) => 100 + 45 * h;
        const mark = (name, h, txt) => {
          s.at(name);
          const ln = s.line([X(h), 400], [X(h), 460], { c: 'green', w: 5 });
          ln.draw(0.4);
          dots[h].pulse(0.8, { by: 2 });
          const l = s.label(txt, [X(h), 500], { size: 44, c: 'green' });
          l.pop(0.5, { delay: 0.3 });
          return l;
        };
        const x3 = mark('pm3', 15, '3+12=**15**');
        s.at('pm8', -0.2);
        x3.dim(0.3);
        mark('pm8', 20, '8+12=**20**');
        s.at('fix');
        x3.hide(0.3);
        s.label('早上 **8** 点', [X(8), 500], { size: 44, c: 'gold' }).pop();
        s.line([X(8), 400], [X(8), 460], { c: 'gold', w: 5 }).draw(0.4);
        dots[8].pulse(0.8, { by: 2 });
        dots[20].pulse(0.8, { by: 2, delay: 0.5 });
      },
    },
    {
      title: '过了多久',
      say: '再算一段时间。比赛 8 点 40 分开始，10 点 15 分结束，打了多久？[go]别急着减，在线上一段一段地走。[s1]先走到 9 点整，20 分；[s2]再走到 10 点整，1 小时；[s3]最后走 15 分。[sum]合起来，1 时 35 分。',
      draw(s) {
        const t = s.num(520);
        const n = s.numline({ x: [510, 630], at: [130, 470, 1000], step: 10, size: 32, fmt: (v) => (v % 60 ? '' : `${v / 60} 时`) });
        const k = s.clock({ at: [640, 175], r: 145, time: t });
        s.at(0);
        k.pop(0.5);
        n.draw(1);
        const a = n.dot(520, { r: 12, c: 'green' });
        const b = n.dot(615, { r: 12, c: 'pink' });
        const la = n.label('8:40', [520, -62], { size: 44, c: 'green' });
        const lb = n.label('10:15', [615, -62], { size: 44, c: 'pink' });
        s.at(1.6).group(a, la).show();
        s.at(3.2).group(b, lb).show();
        const me = n.dot(() => t.v, { r: 15, c: 'gold' });
        s.at('go');
        me.pop();
        const hop = (name, from, to, lab, d) => {
          s.at(name);
          t.to(to, d);
          const j = n.jump(from, to, { c: 'gold', h: 70, head: 16, label: lab, lgap: 34, lab: { size: 42 } });
          j.draw(d);
        };
        hop('s1', 520, 540, '20 分', 0.9);
        hop('s2', 540, 600, '1 时', 1.6);
        hop('s3', 600, 615, '15 分', 0.9);
        s.at('sum');
        const br = s.label('20 分 + 1 时 + 15 分 = **1 时 35 分**', [640, 595], { size: 46 });
        br.write(1);
      },
    },
    {
      title: '攒出来的一天',
      say: '年也有零头。地球绕太阳一圈，要 365 天，[six]还多出大约 6 小时。[y]一年多 6 小时，两年、三年、四年，[pack]把四个 6 小时拼到一起，[day]正好 24 小时，多出整整一天！[feb]这一天补在 2 月的末尾，就是 2 月 29 日。[leap]有这一天的年，叫闰年。',
      draw(s) {
        const X = 170;
        const W0 = 620;
        const ys = range(4).map((i) => 70 + i * 74);
        const u = 130; // 6 小时画多宽
        const bars = ys.map((y) => s.rect(X, y, W0, 50, { c: 'blue', fill: 0.2, w: 3 }));
        const names = ys.map((y, i) => s.label('365 天', [X + W0 / 2, y + 25], { size: 32, c: 'blue' }));
        const yr = ys.map((y, i) => s.label(`第 ${i + 1} 年`, [X - 16, y + 25], { size: 32, c: 'dim', dir: 'left', gap: 0 }));
        const go = range(4).map(() => s.num(0));
        const Y2 = 430;
        const X2 = 380;
        const bit = range(4).map((i) => s.rect(() => lerp(X + W0, X2 + i * u, go[i].v), () => lerp(ys[i], Y2, go[i].v), u, () => lerp(50, 70, go[i].v), { c: 'pink', fill: 0.5, w: 3 }));
        const bt = range(4).map((i) => s.label('6 时', () => [lerp(X + W0, X2 + i * u, go[i].v) + u / 2, lerp(ys[i] + 25, Y2 + 35, go[i].v)], { size: 32 }));
        s.at(0).group(yr[0]).show();
        s.at(0.3);
        bars[0].draw(1.6);
        names[0].show(0.5, { delay: 1.2 });
        s.at('six').group(bit[0], bt[0]).pop(0.5);
        s.at('y', 0.8);
        s.stagger([1, 2, 3], 0.55, (i) => s.group(yr[i], bars[i], names[i], bit[i], bt[i]).show(0.4));
        s.at('pack');
        s.stagger(range(4), 0.3, (i) => go[i].to(1, 0.9));
        s.at('day');
        const frame = s.rect(X2 - 6, Y2 - 6, 4 * u + 12, 82, { c: 'gold', w: 6 });
        frame.draw(0.8);
        s.label('24 时 = **1 天**', [X2 + 4 * u + 24, Y2 + 35], { size: 44, c: 'gold', dir: 'right', gap: 0 }).show(0.5, { delay: 0.5 });
        s.at('feb');
        const days = ['26', '27', '28', '29'].map((d, i) => s.card([500 + i * 110, 580], d, { w: 92, h: 84, size: 44, c: i === 3 ? 'gold' : 'dim' }));
        s.label('2 月', [390, 580], { size: 42, c: 'dim' }).show();
        s.group(days.slice(0, 3)).show(0.4, { gap: 0.12 });
        s.wait(0.9);
        days[3].pop(0.6);
        s.at('leap');
        days[3].pulse(0.8, { by: 1.4 });
        s.label('闰年：366 天', [910, 580], { size: 42, c: 'gold', dir: 'right', gap: 0 }).show();
      },
    },
    {
      title: '哪年是闰年',
      say: '所以年份是 4 的倍数，一般就是闰年，[a]比如 2024 年、2028 年。[less]不过那 6 小时其实差一点点，这样补会补多，[hun]所以整百的年份更严格，要是 400 的倍数才算。[yes]2000 年是闰年，[no]1900 年、2100 年都不是。[fin]时间有自己的规矩：60、24、365。[last]下次约人，记得说清是早上 8 点，还是 20 点。',
      draw(s) {
        const n = s.numline({ x: [1890, 2110], at: [110, 330, 1050], step: 100, size: 40, arrow: false });
        s.at(0);
        n.draw(0.9);
        const ys = range(1892, 2110, 4);
        const pegs = ys.map((y) => n.line([y, 0], [y, 58], { c: y % 100 ? 'gold' : 'pink', w: 5, glow: 0 }));
        const norm = pegs.filter((_, i) => ys[i] % 100);
        const cent = pegs.filter((_, i) => ys[i] % 100 === 0);
        s.at(0.5).group(pegs).draw(0.3, { gap: 0.035 });
        s.at('a');
        const la = [2024, 2028].map((y, i) => n.label(String(y), [y + (i ? 9 : -9), 92], { size: 36, c: 'gold' }));
        s.group(la).pop(0.4, { gap: 0.7 });
        s.group(pegs[ys.indexOf(2024)], pegs[ys.indexOf(2028)]).pulse(0.8, { by: 2.4, gap: 0.7 });
        s.at('less');
        s.group(norm).signal(0.6, { gap: 0.03 });
        s.at('hun');
        s.group(norm).dim(0.35);
        s.group(la).hide(0.4);
        s.group(cent).pulse(1, { by: 2.6, gap: 0.3 });
        const f = s.label('整百年份：要是 **400** 的倍数', [640, 130], { size: 46, c: 'pink' });
        f.show();
        s.at('yes');
        const at = (y, t, c) => n.label(t, [y, -110], { size: 44, c });
        const y1 = at(2000, '闰年', 'green');
        y1.pop();
        cent[1].color('green');
        cent[1].pulse(0.8, { by: 2.4 });
        s.at('no');
        s.stagger([0, 2], 0.8, (i) => {
          at([1900, 2000, 2100][i], '不是', 'red').pop();
          cent[i].dim(0.2);
        });
        s.at('fin');
        const w = ['60 分', '24 时', '365 天'].map((t, i) => s.label(t, [340 + i * 300, 560], { size: 60, c: ['blue', 'violet', 'gold'][i] }));
        s.at('fin', 1.5).group(w).pop(0.5, { gap: 0.55 });
        s.at('last');
        s.group(w).hide(0.4);
        const two = [s.icon('☀️', [330, 555], { size: 70 }), s.label('8:00', [390, 555], { size: 66, c: 'gold', dir: 'right', gap: 0 }), s.icon('🌙', [750, 555], { size: 66 }), s.label('20:00', [805, 555], { size: 66, c: 'violet', dir: 'right', gap: 0 })];
        s.wait(0.5).group(two.slice(0, 2)).pop(0.5);
        s.wait(1.6).group(two.slice(2)).pop(0.5);
      },
    },
  ],
});
