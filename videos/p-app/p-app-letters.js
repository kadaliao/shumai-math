// 用字母表示数
// 核心画面：小明和爸爸在年龄线上一起往前走，中间那根 28 的杆子从不伸缩
/** 红叉：打在错误的写法旁边 */
const cross = (s, x, y, r = 22) => s.group(s.line([x - r, y - r], [x + r, y + r], { c: 'red', w: 8 }), s.line([x + r, y - r], [x - r, y + r], { c: 'red', w: 8 }));

export default ({ range, lerp, clamp }) => ({
  scenes: [
    {
      title: '唱不完的歌',
      say: '有一首数青蛙的歌。[f1]1 只青蛙 1 张嘴，2 只眼睛 4 条腿。[f2]2 只青蛙 2 张嘴，4 只眼睛 8 条腿。[more]3 只、4 只、5 只，这么唱下去，永远也唱不完！[ask]能不能只用一句话，把它全唱完？',
      draw(s) {
        const xs = [260, 510, 760, 1010];
        const head = ['🐸', '👄', '👀', '🦵'].map((e, i) => s.icon(e, [xs[i], 90], { size: 84 }));
        s.at(0).group(head).pop(0.5, { gap: 0.12 });
        const unit = ['只', '张嘴', '只眼睛', '条腿'];
        const k = [1, 1, 2, 4];
        const off = s.num(0);
        const see = s.num(0); // 露出几行
        const lit = s.num(1);
        const rowH = 86;
        const y0 = 210;
        const cs = ['green', 'pink', 'blue', 'gold'];
        // 六行循环使用，off 往前走时歌词不停往上滚
        range(6).forEach((r) => {
          const num = () => {
            const o = off.v;
            const first = Math.floor(o);
            let v = r - (first % 6);
            if (v < 0) v += 6;
            return { v: v - (o - first), n: first + v + 1 };
          };
          xs.forEach((x, i) => {
            const l = s.label(() => `**${num().n * k[i]}** ${unit[i]}`, () => [x, y0 + num().v * rowH], { size: 42, c: cs[i] });
            l.tr.o = { at: () => {
              const q = num();
              const y = q.v;
              return lit.v * clamp((see.v - (q.n - 1 - Math.floor(off.v))) * 1) * clamp(1 + y * 1.6) * clamp(4.9 - y);
            }, add() {} };
          });
        });
        s.at('f1');
        see.to(1, 0.5);
        s.at('f2');
        see.to(2, 0.5);
        s.at('more');
        see.to(6, 1.4);
        s.at('more', 1.6);
        off.to(95, 5.5, { ease: 'in' });
        s.at('ask');
        lit.to(0, 0.6);
        s.wait(0.7);
        const q = s.label('一句话？', [640, 380], { size: 110, c: 'gold' });
        q.pop();
      },
    },
    {
      title: '请字母帮忙',
      say: '请一个字母来帮忙！[n]青蛙有几只，先不说死，就叫它 n。[m]n 只青蛙，n 张嘴；[e]眼睛是 n 的 2 倍，[l]腿是 n 的 4 倍。[x]n 变成 3，就有 12 条腿；[y]n 变成 10，就有 40 条腿。[all]你看，一句话就把无数句歌词全装进去了。',
      draw(s) {
        const n = s.num(5, { min: 1, max: 14, step: 1, label: '青蛙 $n$', fmt: (v) => `${Math.round(v)} 只` });
        const N = () => Math.round(n.v);
        const frogs = s.custom((ctx, { a }) => {
          ctx.globalAlpha = a;
          ctx.font = '84px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#fff';
          range(N()).forEach((i) => ctx.fillText('🐸', 640 + ((i % 7) - (Math.min(7, N()) - 1) / 2) * 120, 105 + Math.floor(i / 7) * 110));
        });
        s.at(0);
        frogs.show(0.5);
        const xs = [200, 500, 800, 1090];
        const tx = ['n', 'n', '2n', '4n'];
        const un = ['只青蛙', '张嘴', '只眼睛', '条腿'];
        const k = [1, 1, 2, 4];
        const cs = ['green', 'pink', 'blue', 'gold'];
        const box = xs.map((x, i) => [
          s.panel(x - 125, 300, 250, 130, { c: cs[i] }),
          s.label(`$${tx[i]}$ ${un[i]}`, [x, 365], { size: 48, c: cs[i] }),
          s.label(() => `**${N() * k[i]}**`, [x, 510], { size: 84, c: cs[i] }),
        ]);
        s.at('n');
        s.group(box[0].slice(0, 2)).pop(0.6);
        s.at('m', 0.4);
        s.group(box[1].slice(0, 2)).pop();
        s.at('e');
        s.group(box[2].slice(0, 2)).pop();
        s.at('l');
        s.group(box[3].slice(0, 2)).pop();
        s.at('x');
        n.to(3, 0.8);
        s.group(box.map((b) => b[2])).show(0.4);
        s.at('y');
        n.to(10, 1.2);
        s.at('all');
        s.group(box.map((b) => b[1])).pulse(0.8, { by: 1.15, gap: 0.25 });
        n.to(14, 1.6, { delay: 0.6 });
      },
    },
    {
      title: '不变的那一段',
      say: '字母还能装下一种关系。爸爸比小明大 28 岁。[one]小明 1 岁，爸爸 29 岁；[eight]小明 8 岁，爸爸 36 岁。[go]一年一年往前走，两个人的岁数都在变，[gap]中间这一段却从来不变，总是 28。[a]所以小明 a 岁的时候，爸爸就是 a 加 28 岁。',
      draw(s) {
        const n = s.numline({ x: [0, 70], at: [120, 470, 1030], step: 10, size: 32 });
        const a = s.num(1, { min: 1, max: 40, step: 1, label: '小明 $a$', fmt: (v) => `${Math.round(v)} 岁` });
        const A = () => Math.round(a.v);
        const X = (v) => 120 + (v * 1030) / 70;
        s.at(0);
        n.draw(0.8);
        const kid = s.person(() => [X(a.v), 455], { h: 125, c: 'gold', walk: () => a.v * 26 });
        const dad = s.person(() => [X(a.v + 28), 455], { h: 185, c: 'blue', walk: () => a.v * 26 });
        s.at(0.6).group(kid, dad).show();
        const rod = s.line(() => [X(a.v), 220], () => [X(a.v + 28), 220], { c: 'pink', w: 10 });
        const ends = [s.line(() => [X(a.v), 196], () => [X(a.v), 244], { c: 'pink', w: 8 }), s.line(() => [X(a.v + 28), 196], () => [X(a.v + 28), 244], { c: 'pink', w: 8 })];
        const rl = s.label('大 **28** 岁', () => [X(a.v + 14), 172], { size: 46, c: 'pink' });
        s.at(2.2).group(rod, ends, rl).show(0.6);
        const la = s.label(() => `**${A()}** 岁`, () => [X(a.v), 555], { size: 46, c: 'gold' });
        const lb = s.label(() => `**${A() + 28}** 岁`, () => [X(a.v + 28), 555], { size: 46, c: 'blue' });
        s.at('one');
        la.pop();
        s.at('one', 1.1);
        lb.pop();
        s.at('eight');
        a.to(8, 1.2);
        s.at('go');
        a.to(36, s.span('go', 'gap') + 1.2, { ease: 'io' });
        s.at('gap', 0.3);
        rod.signal(1, { c: 'ink' });
        rl.pulse(0.9, { by: 1.3 });
        s.at('a');
        a.to(20, 1.4);
        const f = s.label('小明 $\\gold{a}$ 岁，爸爸 $\\blue{a+28}$ 岁', [640, 75], { size: 54 });
        f.write(1.6);
      },
      ask: { q: '3 个 a 可以写成 $3a$。要是 a 等于 5，$3a$ 等于多少？', options: ['35', '15', '8'], answer: 1, why: '3 和 a 中间藏着一个乘号，是 3 乘 5。把盒子打开看看就清楚了。' },
    },
    {
      title: '藏起来的乘号',
      say: '把 a 想成一个空盒子。[three]3 个这样的盒子，写成 {$3a$|三 a}，[hid]中间的乘号藏起来了。[put]现在 a 等于 5，每个盒子里放 5 颗，[val]3 乘 5，一共 15 颗，[no]可不是 35！[two]外面再添 2 颗，{$3a+2$|三 a 加 2}，就是 17。[mix]这 2 颗没装盒，不能算成 5 个盒子。',
      draw(s) {
        const a = s.num(0, { min: 0, max: 9, step: 1, label: '盒子里 $a$', fmt: (v) => `${Math.round(v)} 颗` });
        const A = () => Math.round(a.v);
        const xs = [190, 420, 650];
        const box = xs.map((x) => s.panel(x - 98, 80, 196, 196, { c: 'gold' }));
        const names = xs.map((x) => s.label('$a$', [x, 312], { size: 50, c: 'gold' }));
        s.at(0);
        box[0].pop();
        names[0].show();
        s.at('three').group(box.slice(1)).pop(0.5, { gap: 0.25 });
        s.group(names.slice(1)).show(0.5, { gap: 0.25 });
        const f1 = s.tex('\\gold{3a}', [420, 420], { size: 88 });
        s.at('three', 0.8);
        f1.pop();
        s.at('hid');
        const f2 = s.tex('\\gold{3\\times a}', [420, 420], { size: 88 });
        f1.hide(0.3);
        f2.show(0.4);
        f2.hide(0.4, { delay: 1.4 });
        const f3 = s.tex('\\gold{3a}', [420, 420], { size: 88 });
        f3.show(0.4, { delay: 1.4 });
        const candy = s.custom((ctx, { a: al, c }) => {
          xs.forEach((x) =>
            range(9).forEach((i) => {
              const q = clamp(a.v - i);
              if (q <= 0) return;
              ctx.fillStyle = c('green', q);
              ctx.beginPath();
              ctx.arc(x + ((i % 3) - 1) * 56, lerp(20, 178 + (Math.floor(i / 3) - 1) * 56, q), 20, 0, 7);
              ctx.fill();
            }),
          );
        });
        candy.show(0.1);
        s.at('put');
        a.to(5, 1.8, { ease: 'lin' });
        s.at('val');
        f3.hide(0.3);
        const calc = s.tex(() => `3\\times \\green{${A()}}=${3 * A()}`, [420, 420], { size: 88 });
        calc.show();
        s.at('no');
        const bad = s.tex('35', [420, 540], { size: 72, c: 'red' });
        bad.show(0.3);
        const cut = cross(s, 520, 540);
        cut.draw(0.3, { delay: 0.4, gap: 0.2 });
        s.at('two');
        s.group(bad, cut).hide(0.3);
        const plus = s.label('+', [830, 178], { size: 80 });
        const loose = s.swarm(2, { r: 20, c: 'pink', layout: (i) => [930 + i * 60, 178] });
        s.group(plus, loose).pop();
        calc.hide(0.3);
        const all = s.tex(() => `\\gold{3a}+\\pink{2}=3\\times\\green{${A()}}+\\pink{2}=${3 * A() + 2}`, [560, 430], { size: 76 });
        all.show(0.5, { delay: 0.4 });
        s.at('mix');
        loose.pulse(0.9, { by: 1.5 });
        s.label('没装盒', [960, 250], { size: 36, c: 'pink' }).show();
        const b2 = s.tex('3a+2=5a', [560, 555], { size: 60, c: 'red' });
        b2.show(0.4, { delay: 0.5 });
        cross(s, 800, 555).draw(0.3, { delay: 1, gap: 0.2 });
      },
    },
    {
      title: '长得像，差得远',
      say: '还有两个长得像的，[two]一个是 {$2a$|二 a}，两行，每行 a 个；[sq]一个是 {$a^2$|a 的平方}，a 行，每行 a 个。[five]a 是 5，一个 10，一个 25。[grow]让 a 再大一点，差得更远了！[eq]只有 a 是 2 的时候，它们才碰巧一样。',
      draw(s) {
        const a = s.num(3, { min: 1, max: 8, step: 1, label: '$a$', fmt: (v) => String(Math.round(v)) });
        const A = () => Math.round(a.v);
        const u = 56;
        const g1 = s.cells([90, 100], () => A(), 2, { u, c: 'blue', fill: 0.5, gap: 4 });
        const g2 = s.cells([710, 100], () => A(), () => A(), { u, c: 'pink', fill: 0.5, gap: 4 });
        const t1 = s.tex(() => `\\blue{2a}=2\\times ${A()}=${2 * A()}`, [90, 52], { size: 50, dir: 'right', gap: 0 });
        const t2 = s.tex(() => `\\pink{a^2}=${A()}\\times ${A()}=${A() * A()}`, [710, 52], { size: 50, dir: 'right', gap: 0 });
        s.at(0.2).group(t1).show(0.4);
        s.at('two');
        g1.show(0.5);
        g1.pulse(0.7, { by: 1.08 });
        s.at('sq').group(g2, t2).show(0.5);
        g2.pulse(0.7, { by: 1.08 });
        s.at('five');
        a.to(5, 0.9);
        s.at('grow');
        a.to(8, 1.8);
        s.at('eq');
        a.to(2, 2);
        s.wait(2);
        s.label(() => (A() === 2 ? '碰巧一样' : A() > 2 ? '$a^2$ 更大' : '$2a$ 更大'), [330, 420], { size: 72, c: 'gold' }).pop();
      },
    },
    {
      title: '摆小棒',
      say: '最后摆小棒。[t1]先放 1 根，再添 2 根，就是一个三角形。[t2]再添 2 根，又多一个。[t3]每多一个，都只添 2 根。[n]所以摆 n 个，要 {$2n+1$|二 n 加 1} 根。[ten]摆 10 个？不用一根根数，21 根。[hun]100 个呢？201 根！[fin]一个字母，管住了所有的数。',
      draw(s) {
        const n = s.num(0, { min: 0, max: 10, step: 1, label: '三角形 $n$', fmt: (v) => `${Math.round(v)} 个` });
        const N = () => Math.round(n.v);
        const w = 190;
        const x0 = 118;
        const [lo, hi] = [330, 165];
        const top = (i) => [x0 + (i * w) / 2, i % 2 ? hi : lo];
        const stick = (ctx, a, b, q, col) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 11;
          ctx.lineCap = 'round';
          const k = 0.06;
          const p = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
          const e = [lerp(a[0], b[0], k + (1 - 2 * k) * q), lerp(a[1], b[1], k + (1 - 2 * k) * q)];
          ctx.beginPath();
          ctx.moveTo(...p);
          ctx.lineTo(...e);
          ctx.stroke();
        };
        const art = s.custom((ctx, { c }) => {
          stick(ctx, top(0), top(1), 1, c('pink'));
          for (let k = 0; k < 10; k++) {
            const q = clamp(n.v - k);
            if (q <= 0) break;
            const col = c(k % 2 ? 'blue' : 'green');
            stick(ctx, top(k + 1), top(k + 2), clamp(q * 2), col);
            if (q > 0.5) stick(ctx, top(k + 2), top(k), clamp(q * 2 - 1), col);
          }
        });
        s.at(0.3);
        art.show(0.4);
        s.at('t1', 0.9);
        n.to(1, 1);
        const cnt = s.label(() => `**${2 * N() + 1}** 根`, [640, 450], { size: 80 });
        s.at('t1', 1);
        cnt.show();
        s.at('t2');
        n.to(2, 1);
        s.at('t3');
        n.to(5, 2.2, { ease: 'lin' });
        s.at('n');
        const f = s.tex('\\green{2n}+\\pink{1}', [640, 560], { size: 84 });
        f.pop();
        s.at('ten');
        n.to(10, 1.6, { ease: 'lin' });
        s.at('hun');
        cnt.hide(0.3);
        const h = s.tex('\\green{2\\times 100}+\\pink{1}=201', [640, 450], { size: 76 });
        h.show(0.4);
        s.at('fin');
        h.hide(0.3);
        cnt.show(0.3, { delay: 0.3 });
        f.pulse(0.9, { by: 1.25 });
      },
    },
  ],
});
