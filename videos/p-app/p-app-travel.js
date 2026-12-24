// 行程问题
// 核心画面：两个人中间拉一根绳子，面对面走时两头一起收，一个追一个时一头收一头放
export default ({ range, lerp, clamp }) => {
  // 小狗：从爸爸身边出发，碰到小明掉头，碰到爸爸再掉头。[时刻, 位置]
  const turns = [[0, 0]];
  for (let k = 0; k < 9; k++) {
    const [t, x] = turns[turns.length - 1];
    if (k % 2 === 0) {
      const d = (400 - 40 * t - x) / (150 + 40);
      turns.push([t + d, x + 150 * d]);
    } else {
      const d = (x - 60 * t) / (150 + 60);
      turns.push([t + d, x - 150 * d]);
    }
  }
  turns.push([4, 240]);
  const dogAt = (t) => {
    let i = 1;
    while (i < turns.length - 1 && turns[i][0] < t) i++;
    const [a, b] = [turns[i - 1], turns[i]];
    return { x: lerp(a[1], b[1], clamp((t - a[0]) / (b[0] - a[0] || 1))), right: b[1] >= a[1] };
  };
  const dog = (s, at, right, size = 78) => s.custom((ctx, { a }) => {
    const [x, y] = at();
    ctx.globalAlpha = a;
    ctx.translate(x, y);
    if (right()) ctx.scale(-1, 1);
    ctx.font = `${size}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.fillText('🐕', 0, 0);
  });
  const mm = (v) => `${Math.round(v)} 米`;

  return {
    scenes: [
      {
        title: '来回跑的小狗',
        say: '爸爸和小明相距 400 米，面对面走。[v]爸爸每分钟走 60 米，小明每分钟走 40 米。[dog]小狗也从爸爸身边出发，每分钟跑 150 米。[zig]碰到小明就掉头，碰到爸爸再掉头，来来回回，直到两人碰面。[q]小狗一共跑了多少米？',
        draw(s) {
          const X = (m) => 140 + m * 2.5;
          const y = 420;
          const t = s.num(0);
          const road = s.line([X(-20), y + 4], [X(420), y + 4], { c: 'faint', w: 5 });
          const dad = s.person(() => [X(60 * t.v) - 26, y], { h: 180, c: 'blue', walk: () => t.v * 150 });
          const kid = s.person(() => [X(400 - 40 * t.v) + 26, y], { h: 125, c: 'pink', walk: () => t.v * 100 });
          s.at(0);
          road.draw(0.7);
          s.group(dad, kid).pop(0.5, { gap: 0.2 });
          const br = s.brace([X(0), y + 20], [X(400), y + 20], { c: 'dim', side: -1, label: '400 米', lab: { size: 42 } });
          s.at(1.4);
          br.draw(0.7);
          s.at('v');
          const lv = [s.label('爸爸：每分钟 60 米', [160, 90], { size: 40, c: 'blue', dir: 'right', gap: 0 }), s.label('小明：每分钟 40 米', [1120, 90], { size: 40, c: 'pink', dir: 'left', gap: 0 })];
          s.stagger(lv, 1.7, (l) => l.show());
          const d = dog(s, () => [X(dogAt(t.v).x), y - 26], () => dogAt(t.v).right);
          s.at('dog');
          d.show(0.4);
          s.label('小狗：每分钟 150 米', [640, 160], { size: 40, c: 'gold' }).show();
          s.at('zig');
          br.hide(0.3);
          t.to(4, Math.max(5.5, s.span('zig', 'q')), { ease: 'lin' });
          const trail = s.path(() => turns.filter((q) => q[0] <= t.v).concat([[t.v, dogAt(t.v).x]]).map(([tt, x]) => [X(x), y + 45 + tt * 36]), { c: 'gold', w: 5 });
          trail.show(0.1);
          s.at('q', 0.6);
          s.label('?', [480, 290], { size: 100, c: 'gold' }).pop();
        },
        ask: { q: '想知道小狗跑了多远，先弄清楚哪件事最省力？', options: ['每一趟跑了多远，一趟一趟加起来', '两个人走几分钟会碰面'], answer: 1, why: '小狗一直没停过，只要知道它跑了几分钟就够了。所以先来看两个人什么时候碰面。' },
      },
      {
        title: '拉一根绳子',
        say: '先不管小狗。在两人中间拉一根绳子，长 400 米。[m1]过 1 分钟，爸爸收掉 60 米，小明收掉 40 米，[sum]绳子一共短了 100 米。[m2]再过 1 分钟，又短 100 米。[go]400 里面有 4 个 100，[meet]走到第 4 分钟，绳子收完，碰面了！[f]相遇的时间，等于总路程除以速度和。',
        draw(s) {
          const X = (m) => 140 + m * 2.5;
          const y = 300;
          const t = s.num(0, { min: 0, max: 4, step: 0.5, label: '走了', fmt: (v) => `${v.toFixed(1).replace('.0', '')} 分钟` });
          const L = () => 400 - 100 * t.v;
          s.line([X(-20), y + 4], [X(420), y + 4], { c: 'faint', w: 5 }).show();
          const rope = s.line(() => [X(60 * t.v), y - 62], () => [X(400 - 40 * t.v), y - 62], { c: 'gold', w: 10 });
          const dad = s.person(() => [X(60 * t.v) - 26, y], { h: 180, c: 'blue', walk: () => t.v * 150 });
          const kid = s.person(() => [X(400 - 40 * t.v) + 26, y], { h: 125, c: 'pink', walk: () => t.v * 100 });
          s.at(0).group(dad, kid).show(0.4);
          s.at(1.2);
          rope.draw(0.8);
          const rl = s.label(() => `绳子剩 **${mm(L())}**`, [640, 80], { size: 52, c: 'gold' });
          rl.show(0.4, { delay: 0.6 });
          // 已经走过的路：每分钟一段
          const piece = (k) => [
            s.rect(() => (t.v > k + 0.01 ? X(60 * k) : -900), y + 24, () => 150 * clamp(t.v - k), 44, { c: 'blue', fill: 0.4, w: 3, glow: 0 }),
            s.rect(() => (t.v > k + 0.01 ? X(400 - 40 * k) - 100 * clamp(t.v - k) : -900), y + 24, () => 100 * clamp(t.v - k), 44, { c: 'pink', fill: 0.4, w: 3, glow: 0 }),
          ];
          const ps = range(4).map(piece);
          s.at(1).group(ps).show(0.1);
          const nums = range(4).map((k) => [
            s.label(() => (t.v > k + 0.98 ? '60' : ''), [X(60 * k) + 75, y + 46], { size: 34 }),
            s.label(() => (t.v > k + 0.98 ? '40' : ''), [X(400 - 40 * k) - 50, y + 46], { size: 34 }),
          ]);
          s.group(nums).show(0.1);
          s.at('m1');
          t.to(1, 1.8, { ease: 'lin' });
          s.at('sum');
          const f1 = s.tex('\\blue{60}+\\pink{40}=\\gold{100}', [640, 460], { size: 76 });
          f1.pop();
          s.at('m2');
          t.to(2, 1.3, { ease: 'lin' });
          s.at('go');
          t.to(4, s.span('go', 'meet') + 0.6, { ease: 'lin' });
          s.at('meet', 0.6);
          s.group(dad, kid).pulse(0.7, { by: 1.15 });
          s.at('f');
          f1.hide(0.3);
          s.tex('400\\div(\\blue{60}+\\pink{40})=4', [640, 450], { size: 76 }).show(0.5, { delay: 0.3 });
          s.label('总路程 ÷ 速度和 = 相遇时间', [640, 555], { size: 46, c: 'dim' }).show(0.5, { delay: 1 });
        },
      },
      {
        title: '小狗的谜底',
        say: '小狗的问题，一下子就简单了。[t]两个人走了 4 分钟，小狗也跑了 4 分钟，一刻没停。[mul]每分钟 150 米，乘 4，就是 600 米。[str]把它来来回回的路接成一条直线，正好这么长。[eq]速度乘时间，就是路程。',
        draw(s) {
          const legs = turns.slice(1).map((q, i) => ({ a: turns[i], b: q, len: Math.abs(q[1] - turns[i][1]) }));
          const X = (m) => 240 + m * 2;
          const st = legs.map((_, i) => legs.slice(0, i).reduce((p, q) => p + q.len, 0));
          const Z = (m) => 140 + (m * 1000) / 600;
          const mv = legs.map(() => s.num(0));
          const row = (i) => 90 + Math.min(i, 6) * 34;
          const ln = legs.map((g, i) => s.line(
            () => [lerp(X(g.a[1]), Z(st[i]), mv[i].v), lerp(row(i), 420, mv[i].v)],
            () => [lerp(X(g.b[1]), Z(st[i] + g.len), mv[i].v), lerp(row(i), 420, mv[i].v)],
            { c: i % 2 ? 'orange' : 'gold', w: 12, glow: 0.5 },
          ));
          s.at(0);
          s.stagger(ln, 0.22, (l) => l.draw(0.35));
          s.at('t');
          const w = [s.label('走了 **4** 分钟', [1060, 110], { size: 46, c: 'blue' }), s.label('跑了 **4** 分钟', [1060, 190], { size: 46, c: 'gold' })];
          s.stagger(w, 1.5, (q) => q.pop());
          s.at('mul');
          const f = s.tex('150\\times 4=\\gold{600}', [640, 560], { size: 84 });
          f.write(1.2);
          s.at('str');
          s.stagger(range(legs.length), 0.18, (i) => mv[i].to(1, 1));
          const br = s.brace([Z(0), 410], [Z(600), 410], { c: 'ink', side: 1, label: '600 米', lab: { size: 48 } });
          s.at('str', 2.6);
          br.draw(0.7);
          s.at('eq');
          f.hide(0.3);
          s.label('速度 × 时间 = 路程', [640, 560], { size: 66 }).show(0.4, { delay: 0.3 });
        },
        ask: { q: '弟弟在前面，每分钟走 60 米；哥哥在后面追，每分钟走 90 米。每过 1 分钟，两人靠近多少？', options: ['60 加 90，150 米', '90 减 60，30 米', '90 米'], answer: 1, why: '哥哥在追，弟弟也在往前走。哥哥赶上来的 90 米里，有 60 米被弟弟又拉开了。' },
      },
      {
        title: '一个追一个',
        say: '弟弟先走 5 分钟，已经在前面 300 米了，[bro]哥哥才开始追，绳子现在是 300 米。[m1]过 1 分钟，哥哥往前收 90 米，弟弟却又放出去 60 米，[diff]绳子只短了 30 米。[go]300 里面有 10 个 30，[catch]第 10 分钟，追上了！[f]追上的时间，等于相差的路除以速度差。',
        draw(s) {
          const X = (m) => 110 + m * 1.12;
          const y = 300;
          const t = s.num(0, { min: 0, max: 10, step: 1, label: '哥哥走了', fmt: (v) => `${Math.round(v)} 分钟` });
          const L = () => 300 - 30 * t.v;
          s.line([X(-40), y + 4], [X(980), y + 4], { c: 'faint', w: 5 }).show();
          const pre = s.num(0);
          const kidM = () => 300 * pre.v + 60 * t.v;
          const rope = s.line(() => [X(90 * t.v), y - 62], () => [X(kidM()), y - 62], { c: 'gold', w: 10 });
          const bro = s.person(() => [X(90 * t.v) - 22, y], { h: 172, c: 'blue', walk: () => t.v * 100 });
          const kid = s.person(() => [X(kidM()) + 22, y], { h: 125, c: 'pink', walk: () => kidM() * 1.1 });
          s.at(0);
          kid.show(0.4);
          pre.to(1, 2.4, { ease: 'lin' });
          s.at('bro');
          bro.show();
          rope.draw(0.8, { delay: 0.3 });
          s.label(() => `绳子剩 **${mm(L())}**`, [640, 80], { size: 52, c: 'gold' }).show(0.4, { delay: 1 });
          const a = s.rect(() => (t.v > 0.01 ? X(0) : -900), y + 26, () => 90 * 1.12 * t.v, 40, { c: 'blue', fill: 0.4, w: 3, glow: 0 });
          const b = s.rect(() => (t.v > 0.01 ? X(300) : -900), y + 76, () => 60 * 1.12 * t.v, 40, { c: 'pink', fill: 0.4, w: 3, glow: 0 });
          s.group(a, b).show(0.1);
          const la = s.label(() => (t.v > 0.95 ? mm(90 * t.v) : ''), () => [X(90 * t.v) + 10, y + 46], { size: 34, c: 'blue', dir: 'right', gap: 0 });
          const lb = s.label(() => (t.v > 0.95 ? mm(60 * t.v) : ''), () => [X(300 + 60 * t.v) + 10, y + 96], { size: 34, c: 'pink', dir: 'right', gap: 0 });
          s.group(la, lb).show(0.1);
          s.at('m1');
          t.to(1, 2, { ease: 'lin' });
          s.at('diff');
          const f1 = s.tex('\\blue{90}-\\pink{60}=\\gold{30}', [640, 490], { size: 76 });
          f1.pop();
          s.at('go');
          t.to(10, s.span('go', 'catch') + 1.4, { ease: 'lin' });
          s.at('catch', 1.4);
          s.group(bro, kid).pulse(0.7, { by: 1.15 });
          s.at('f', 0.3);
          f1.hide(0.3);
          s.tex('300\\div(\\blue{90}-\\pink{60})=10', [640, 490], { size: 76 }).show(0.5, { delay: 0.3 });
          s.label('相差的路 ÷ 速度差 = 追及时间', [640, 585], { size: 44, c: 'dim' }).show(0.5, { delay: 1 });
        },
      },
      {
        title: '只问绳子',
        say: '用加还是用减？别背，看绳子。[a]面对面，两头一起收，用加。[b]一个追一个，一头收，一头放，用减。[c]背对背，两头一起放，绳子越来越长，也是加。[d]要是后面的人不比前面快，绳子就一点不短，永远追不上。[fin]所以只问一句：过 1 分钟，绳子变了多少？',
        draw(s) {
          const ys = [110, 250, 390, 530];
          const mk = (y, x1, x2, v1, v2, c) => {
            const t = s.num(0);
            const p1 = () => x1 + v1 * t.v;
            const p2 = () => x2 + v2 * t.v;
            const g = [
              s.line([90, y + 52], [900, y + 52], { c: 'faint', w: 3, glow: 0 }),
              s.line(() => [p1(), y + 6], () => [p2(), y + 6], { c: 'gold', w: 8 }),
              s.person(() => [p1() - 12, y + 50], { h: 98, c: 'blue', flip: v1 < 0, walk: () => Math.abs(v1) * t.v * 0.8 }),
              s.person(() => [p2() + 12, y + 50], { h: 98, c: 'pink', flip: v2 < 0, walk: () => Math.abs(v2) * t.v * 0.8 }),
            ];
            return { t, g, c };
          };
          const L = [mk(ys[0], 130, 860, 90, -60), mk(ys[1], 130, 480, 90, 60), mk(ys[2], 470, 530, -80, 60), mk(ys[3], 130, 400, 70, 70)];
          const tx = ['短得快：加', '短得慢：减', '越来越长：加', '一点不短'];
          const cs = ['green', 'orange', 'violet', 'red'];
          s.at(0).group(L.map((q) => q.g)).show(0.4, { gap: 0.03 });
          ['a', 'b', 'c', 'd'].forEach((m, i) => {
            s.at(m, 0.2);
            L[i].t.to([4.6, 4.4, 4.2, 5.6][i], 3, { ease: 'lin' });
            s.label(tx[i], [950, ys[i] + 6], { size: 46, c: cs[i], dir: 'right', gap: 0 }).pop(0.5, { delay: 0.8 });
          });
          s.at('fin');
          s.stagger(L, 0.35, (q) => q.g[1].signal(0.9, { c: 'ink' }));
        },
      },
    ],
  };
};
