// 两个计数原理
// 核心画面：同样的 3 条路和 4 条路，并排放是 7 种，拉开接起来就是 12 种；密码每多一位，整板密码就复制成 10 份
export default ({ range, lerp, clamp }) => {
  // 从 A 到 B 的弯路：bend 是拱起的像素数，t 从 0 走到 1
  const bow = (A, B, bend, t) => {
    const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 2 * bend];
    return [0, 1].map((i) => (1 - t) ** 2 * A[i] + 2 * t * (1 - t) * M[i] + t * t * B[i]);
  };
  const road = (s, A, B, bend, o) => s.path(() => range(33).map((i) => bow(A(), B(), bend(), i / 32)), { w: 6, ...o });
  const town = (s, name, at) => [s.circle(at, 40, { c: 'ink', w: 4, fill: 1, fc: '#1b2145' }), s.label(name, at, { size: 40, weight: 700 })];

  // 密码板：第 1 位排成一行，第 2 位摞成一板，第 3 位又把板排成一行……
  const SIZE = [[1, 1]];
  const STEP = [];
  for (let n = 1; n <= 6; n++) {
    const [w, h] = SIZE[n - 1];
    const gap = n < 3 ? 0 : 0.15 * h;
    STEP[n] = n % 2 ? [w + gap, 0] : [0, h + gap];
    SIZE[n] = n % 2 ? [w * 10 + gap * 9, h] : [w, h * 10 + gap * 9];
  }
  const BOX = [840, 540];
  const TIME = ['', '10 秒', '1 分 40 秒', '不到 17 分钟', '不到 3 小时', '一天多', '十一天半'];
  const spell = (n) => String(10 ** n).replace(/\B(?=(\d{3})+$)/g, ' ');

  return {
    scenes: [
      {
        title: '忘了的密码',
        say: '行李箱的密码忘了，只记得是[three]三位数字。没办法，从三个 0 开始，[try]一秒试一个。[full]一共 1000 个，最倒霉，不到 17 分钟也试完了。[six]可手机的密码有六位。[q]位数多了一倍，要试多久？',
        draw(s) {
          const m = s.num(3);
          const n = s.num(0);
          const wide = () => 250 + m.v * 122;
          const box = s.custom((ctx, { c }) => {
            const w = wide();
            ctx.lineWidth = 7;
            ctx.strokeStyle = c('dim', 0.9);
            ctx.beginPath();
            ctx.roundRect(640 - 95, 78, 190, 90, 26);
            ctx.stroke();
            ctx.beginPath();
            ctx.roundRect(640 - w / 2, 130, w, 330, 34);
            ctx.fillStyle = '#10142c';
            ctx.fill();
            ctx.fillStyle = c('dim', 0.12);
            ctx.fill();
            ctx.stroke();
          });
          const dial = range(6).map((j) => s.card(() => [640 + ((m.v - 1) / 2 - j) * 122, 295], () => Math.floor(Math.round(n.v) / 10 ** j) % 10, { w: 104, h: 150, size: 84, c: 'gold' }));
          s.at(0.1).group(box).show(0.4);
          s.at('three', -0.2).group(dial.slice(0, 3)).pop(0.4, { gap: 0.14 });
          s.at('try');
          n.to(999, s.span('try', 'full') + 0.3, { ease: 'in' });
          const tell = s.label(() => `试了 ${Math.round(n.v) + 1} 个`, [640, 545], { size: 54 });
          tell.show(0.3);
          s.at('full', 1.6);
          tell.set('1000 个，不到 **17 分钟**', 0.4, { c: 'green' }).hide(0.3, { delay: Math.max(2, s.span('full', 'six') - 1.7) });
          s.at('six', 0.3);
          m.to(6, 1);
          s.group(dial.slice(3)).pop(0.4, { gap: 0.16, delay: 0.5 });
          n.to(123456, 3.4, { ease: 'in', delay: 0.6 });
          s.at('q');
          const how = s.label('要多久？', [640, 545], { size: 62, c: 'pink', weight: 700 });
          how.pop(0.5);
          how.pulse(0.9, { by: 1.2, delay: 0.9 });
        },
        ask: { q: '一秒试一个。三位密码不到 17 分钟全部试完，六位密码要多久？', options: ['半个多小时', '两三个小时', '十天以上'], answer: 2, why: '位数多一倍，密码的个数可不是多一倍。先弄清楚：什么时候该加，什么时候该乘。' },
      },
      {
        title: '并排的路',
        say: '先看简单的。从甲地到乙地，有[tr] 3 班火车，[bus]4 班汽车。随便坐上哪一班，[go]人就到了，事情也办完了。[sum]所以把它们加起来，3 加 4，一共 7 种走法。',
        draw(s) {
          const A = () => [190, 300];
          const B = () => [1090, 300];
          const bend = [118, 82, 46, 0, -40, -80, -120];
          const ways = bend.map((b, i) => road(s, A, B, () => b * 1.7, { c: i < 3 ? 'gold' : 'blue' }));
          const ends = [...town(s, '甲', [190, 300]), ...town(s, '乙', [1090, 300])];
          s.at(0.2).group(ends).pop(0.5);
          s.at('tr').group(ways.slice(0, 3)).draw(0.6, { gap: 0.2 });
          s.at('bus').group(ways.slice(3)).draw(0.6, { gap: 0.2 });
          const run = bend.map(() => s.num(0));
          const cars = bend.map((b, i) => s.icon(i < 3 ? '🚂' : '🚌', () => bow(A(), B(), b * 1.7, 0.33 + 0.62 * run[i].v), { size: 48, flip: true }));
          s.at('tr', 0.7).group(cars.slice(0, 3)).show(0.3, { gap: 0.2 });
          s.at('bus', 0.7).group(cars.slice(3)).show(0.3, { gap: 0.2 });
          s.at('go', -0.6);
          s.stagger(run, 0.16, (r, i) => {
            r.to(1, 1.6);
            cars[i].hide(0.25, { delay: 1.45 });
          });
          s.at('go', 1.1).group(ends.slice(2)).pulse(1.2, { by: 1.3 });
          s.at('sum');
          s.tex('\\gold{3}+\\blue{4}=7', [640, 590], { size: 76 }).write(0.9);
          s.stagger(ways, 0.2, (w) => w.pulse(0.5, { by: 1.9 }));
        },
      },
      {
        title: '接起来的路',
        say: '现在，把这 4 条路[pull]拉到后面去。3 条从甲到乙，4 条从乙到丙。[half]走到乙地，事情还没办完，得接着走。[p0]第一段走这条，后面有 4 种接法；[p1]换一条，又有 4 种；[p2]再换一条，还是 4 种。[mul]3 乘 4，12 种。',
        draw(s) {
          const k = s.num(0);
          const A = () => [150, 300];
          const B = () => [lerp(1090, 610, k.v), 300];
          const D = () => [1130, 300];
          const b0 = [118, 82, 46, 0, -40, -80, -120].map((v) => v * 1.7);
          const b1 = [105, 0, -105, 135, 45, -45, -135];
          const bend = (i) => () => lerp(b0[i], b1[i], k.v);
          const go = range(3).map((i) => road(s, A, B, bend(i), { c: 'gold' }));
          const on = range(3, 7).map((i) => road(s, () => [lerp(150, 610, k.v), 300], () => [lerp(1090, 1130, k.v), 300], bend(i), { c: 'blue' }));
          const ends = [town(s, '甲', A), town(s, '乙', B), town(s, '丙', D)];
          s.at(0).group(go, on, ends[0], ends[1]).show(0.4);
          s.at('pull');
          k.to(1, 1.7);
          s.group(ends[2]).pop(0.5, { delay: 1.3 });
          s.at('half');
          const me = s.num(0);
          const walker = s.dot(() => bow(A(), B(), b1[0], me.v), { r: 16, c: 'pink' });
          walker.pop(0.3);
          me.to(1, 1.3, { delay: 0.2 });
          const why = s.label('?', [610, 165], { size: 90, c: 'pink', weight: 700 });
          why.pop(0.4, { delay: 1.5 });
          s.at('p0', -0.3).group(why, walker).hide(0.3);
          const cnt = s.num(0);
          const tell = s.label(() => `${Math.round(cnt.v)} 种`, [640, 590], { size: 64, c: 'green', weight: 700 });
          tell.show(0.3);
          const step = Math.min(0.55, (s.span('p1', 'p2') - 0.5) / 4);
          range(3).forEach((i) => {
            s.at(`p${i}`);
            go.forEach((w, j) => w.dim(i === j ? 1 : 0.16, 0.25));
            go[i].signal(0.6, { c: 'ink' });
            range(4).forEach((j) => {
              on[j].signal(0.6, { c: 'green', delay: 0.35 + j * step });
              on[j].pulse(0.5, { by: 1.7, delay: 0.35 + j * step });
              cnt.to(i * 4 + j + 1, 0, { delay: 0.5 + j * step });
            });
          });
          s.at('mul');
          s.group(go).undim(0.3);
          tell.hide(0.3);
          s.tex('\\gold{3}\\times\\blue{4}=\\green{12}', [640, 590], { size: 76 }).write(0.9);
          s.stagger(go, 0.3, (w) => w.signal(0.9, { c: 'ink' }));
          s.group(on).signal(0.9, { gap: 0.12, c: 'ink', delay: 0.7 });
        },
      },
      {
        title: '一板一板地长',
        say: '密码锁也是接着走。[one]第一位，10 种。[two]定下第一位，还得配第二位，这一排就复制成 10 份，100 种。[thr]再来一位，整块又复制 10 份，1000 种。[more]四位，五位，六位，每多一位，就再乘一次 10。[mil]六位密码一共一百万个，一秒一个，[day]要试十一天半。',
        draw(s) {
          const d = s.num(1, { min: 1, max: 6, step: 1, label: '密码的位数', fmt: (v) => `${Math.round(v)} 位` });
          const board = s.custom((ctx, { c }) => {
            const v = clamp(d.v, 1, 6);
            const n = Math.min(5, Math.floor(v + 1e-6));
            const p = v - n;
            // 镜头跟着已经摆出来的份数往后退，免得新的一份伸到右边的字上
            const back = clamp((p * 9.4) / 9 + 0.09 * clamp(p / 0.06));
            const now = [0, 1].map((i) => lerp(SIZE[n][i], SIZE[n + 1][i], back));
            const k = Math.min(BOX[0] / now[0], BOX[1] / now[1], 80);
            const mid = now.map((x) => x / 2);
            const X = 470 - mid[0] * k;
            const Y = 320 - mid[1] * k;
            const old = c('gold', 1);
            const plain = c('blue', 0.85);
            const cell = (lv, x, y) => {
              const w = SIZE[lv][0] * k;
              const h = SIZE[lv][1] * k;
              if (lv === 0 && w > 12) {
                ctx.beginPath();
                ctx.arc(x + w / 2, y + h / 2, w * 0.36, 0, 7);
                ctx.fill();
              } else if (lv === 0 || Math.max(w, h) < 6) ctx.fillRect(x + w * 0.12, y + h * 0.12, Math.max(0.7, w * 0.76), Math.max(0.7, h * 0.76));
              else for (let j = 0; j < 10; j++) cell(lv - 1, x + j * STEP[lv][0] * k, y + j * STEP[lv][1] * k);
            };
            for (let j = 0; j < 10; j++) {
              const a = j ? clamp(p * 9.4 - j + 0.7) : 1;
              if (a <= 0) continue;
              ctx.globalAlpha = a;
              ctx.fillStyle = !j && p > 0.001 && p < 0.985 ? old : plain;
              cell(n, X + j * STEP[n + 1][0] * k, Y + j * STEP[n + 1][1] * k);
            }
          });
          s.at(0.1);
          const dial = range(3).map((i) => s.card([250 + i * 220, 320], '?', { w: 150, h: 210, size: 110, c: 'gold' }));
          s.group(dial).pop(0.4, { gap: 0.15 });
          s.at('one', -0.4).group(dial).hide(0.3);
          s.at('one').group(board).show(0.4);
          const N = () => Math.round(d.v);
          const f = s.tex(() => `10${N() > 1 ? `^{${N()}}` : ''}`, [1085, 170], { size: 110, c: 'gold' });
          f.show(0.4);
          const t = s.label(() => `${spell(N())} 种`, [1085, 300], { size: 50 });
          t.show(0.4, { delay: 0.3 });
          s.at('thr', 1.6);
          s.label(() => (N() < 3 ? '' : `一大格是 ${spell(N() < 5 ? 2 : 4)} 种`), [1085, 590], { size: 34, c: 'blue' }).show(0.4);
          s.at('two', 1.6);
          d.to(2, 1.6);
          s.at('thr', 0.2);
          d.to(3, 1.8);
          s.at('more');
          d.to(4, 1.3);
          s.wait(1.4);
          d.to(5, 1.3);
          s.wait(1.4);
          d.to(6, 1.6);
          s.at('mil', 0.4).group(t).pulse(0.9, { by: 1.15 });
          s.at('day', -0.2);
          s.label('一秒试一个，要', [1085, 430], { size: 36, c: 'dim' }).show(0.4);
          const day = s.label(() => TIME[N()], [1085, 500], { size: 56, c: 'pink', weight: 700 });
          day.pop(0.5, { delay: 0.3 });
          day.pulse(0.9, { by: 1.15, delay: 1 });
        },
        ask: { q: '田字格涂 4 种颜色，有公共边的两格不能同色。前三格依次有 4、3、3 种涂法，第四格呢？', options: ['3 种', '2 种', '要看前面怎么涂'], answer: 2, why: '第四格挨着两个格子。那两格同色还是不同色，留给它的颜色个数不一样。' },
      },
      {
        title: '乘之前先看一眼',
        say: '乘法有个前提：不管前面怎么选，后面的种数都一样。涂色就常常掉坑。[a]A 有 4 种，[b]B 有 3 种，[c]C 也有 3 种。轮到 D，[same]要是 A 和 C 同色，它只用躲开一种，有 3 种涂法；[diff]要是不同色，得躲开两种，只剩 2 种。[split]数目会变，就先分成两类，各乘各的，[sum]再加起来，84 种。',
        draw(s) {
          const U = 156;
          const tile = (cx, cy, col) => {
            const at = { A: [cx - U, cy - U], B: [cx, cy - U], C: [cx, cy], D: [cx - U, cy] };
            const r = {};
            const t = {};
            for (const k of 'ABCD') {
              r[k] = s.rect(at[k][0] + 4, at[k][1] + 4, U - 8, U - 8, { c: 'dim', w: 3, fill: 0.08, glow: 0 });
              t[k] = s.label(k, [at[k][0] + U / 2, at[k][1] + U / 2], { size: 48, weight: 700 });
            }
            const free = s.swarm(col.length, { r: 15, layout: (i) => [at.D[0] + U / 2 + (i - (col.length - 1) / 2) * 42, at.D[1] + 102] });
            s.at(0);
            col.forEach((c, i) => free.paintOnly(i, c, 0));
            return { r, t, free, all: [...Object.values(r), ...Object.values(t)] };
          };
          const L = tile(330, 226, ['blue', 'pink', 'green']);
          const R = tile(950, 226, ['blue', 'green']);
          s.at(0.2).group(L.all).show(0.4, { gap: 0.05 });
          const pick = ['gold', 'blue', 'pink', 'green'];
          const row = (y, k, cs) => {
            const dots = s.swarm(cs.length, { r: 15, layout: (i) => [770 + i * 46, y] });
            cs.forEach((c, i) => dots.paintOnly(i, c, 0));
            return [s.label(k, [690, y], { size: 48, weight: 700 }), dots, s.label(`${cs.length} 种`, [1040, y], { size: 44 })];
          };
          const rows = [row(110, 'A', pick), row(200, 'B', pick.slice(1)), row(290, 'C', ['gold', 'pink', 'green'])];
          s.at(3.2).group(L.r.A, L.r.B, L.r.C, L.r.D).pulse(0.7, { by: 1.8, gap: 0.45 });
          s.at('a', -2).group(rows[0][1]).show(0.4);
          s.at('a').group(rows[0][0], rows[0][2]).show(0.3, { gap: 0.15 });
          L.r.A.fill('gold', 0.4, { delay: 0.5 });
          s.at('b').group(rows[1]).show(0.3, { gap: 0.15 });
          L.r.B.fill('blue', 0.4, { delay: 0.5 });
          s.at('c').group(rows[2]).show(0.3, { gap: 0.15 });
          L.r.C.fill('pink', 0.4, { delay: 0.5 });
          const last = [s.label('D', [690, 380], { size: 48, weight: 700 }), s.label('?', [840, 380], { size: 60, c: 'pink', weight: 700 })];
          s.at('c', 1.4).group(last).pop(0.4);
          s.group(L.r.D, L.t.D).pulse(0.8, { by: 1.4, delay: 0.3 });
          s.at('same', -0.3);
          rows.concat([last]).forEach((x) => s.group(x).hide(0.3));
          s.at('same', 0.2);
          L.r.C.fill('gold', 0.6);
          s.group(L.r.A, L.r.C).pulse(0.8, { by: 2, delay: 0.5 });
          L.t.D.move([0, -34], 0.4, { delay: 1.4 });
          L.free.pour(0.6, { delay: 1.8 });
          const n1 = s.label('D 有 **3** 种', [330, 440], { size: 42 });
          n1.show(0.4, { delay: 2.2 });
          s.at('diff', -0.2).group(R.all).show(0.4);
          R.r.A.fill('gold', 0.4, { delay: 0.3 });
          R.r.B.fill('blue', 0.4, { delay: 0.4 });
          R.r.C.fill('pink', 0.4, { delay: 0.5 });
          s.group(R.r.A, R.r.C).pulse(0.8, { by: 2, delay: 1 });
          R.t.D.move([0, -34], 0.4, { delay: 1.4 });
          R.free.pour(0.5, { delay: 1.8 });
          const n2 = s.label('D 只剩 **2** 种', [950, 440], { size: 42 });
          n2.show(0.4, { delay: 2.1 });
          s.at('split', 0.3).group(n1, n2).hide(0.3);
          s.tex('4\\times3\\times1\\times3=\\green{36}', [330, 440], { size: 50 }).write(1, { delay: 0.3 });
          s.tex('4\\times3\\times2\\times2=\\green{48}', [950, 440], { size: 50 }).write(1, { delay: 1.3 });
          s.at('sum');
          s.tex('\\green{36}+\\green{48}=84', [640, 560], { size: 76 }).write(0.9);
        },
      },
      {
        title: '办完了吗',
        say: '所以，六位密码的个数，不是三位的两倍，[x]是一千倍。以后碰到数不过来的事，先问自己一句：[ask]选完这一下，事情办完了吗？[plus]办完了，几类并排放，加；[times]没办完，一步接一步，乘。',
        draw(s) {
          s.at(0.1);
          const three = range(3).map((i) => s.card([205 + i * 84, 120], '?', { w: 72, h: 100, size: 52, c: 'gold' }));
          const six = range(6).map((i) => s.card([655 + i * 84, 120], '?', { w: 72, h: 100, size: 52, c: 'gold' }));
          s.group(three).pop(0.3, { gap: 0.08 });
          s.group(six).pop(0.3, { gap: 0.08, delay: 0.5 });
          s.at('x', -0.2);
          const li = s.arrow([430, 120], [590, 120], { c: 'pink', w: 5 });
          li.draw(0.6);
          s.tex('\\times1000', [510, 70], { size: 44, c: 'pink' }).pop(0.5, { delay: 0.3 });
          const strand = (A, B, bs, c) => bs.map((b) => road(s, () => A, () => B, () => b, { c, w: 5 }));
          const la = [...strand([120, 415], [520, 415], [88, 55, 22], 'gold'), ...strand([120, 415], [520, 415], [-11, -39, -66, -93], 'blue')];
          const lb = [...strand([720, 415], [940, 415], [60, 0, -60], 'gold'), ...strand([940, 415], [1160, 415], [76, 26, -26, -76], 'blue')];
          const pins = [120, 520, 720, 940, 1160].map((x) => s.dot([x, 415], { r: 13, c: 'ink' }));
          s.at('x', 1.6);
          s.group(la, lb).show(0.4, { gap: 0.1, o: 0.3 });
          s.group(pins).pop(0.3, { gap: 0.1 });
          s.at('ask');
          const q = s.label('办完了吗？', [640, 255], { size: 60, weight: 700 });
          q.pop(0.5);
          q.pulse(0.9, { by: 1.15, delay: 0.9 });
          s.at('plus').group(la).undim(0.3);
          s.group(la).pulse(0.7, { by: 1.8, gap: 0.08 });
          s.tex('\\gold{3}+\\blue{4}', [320, 588], { size: 60 }).show(0.4, { delay: 0.5 });
          s.at('times').group(lb).undim(0.3);
          s.group(lb).signal(0.9, { gap: 0.15, c: 'ink', delay: 0.2 });
          s.tex('\\gold{3}\\times\\blue{4}', [940, 588], { size: 60 }).show(0.4, { delay: 0.5 });
        },
      },
    ],
  };
};
