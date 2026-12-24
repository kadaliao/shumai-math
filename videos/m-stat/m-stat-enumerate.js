// 列举法求概率
// 核心画面：路口让一条路分成两条，树一层层长出来，末端有几根枝就有几种结果；不放回，就是每一丛断掉一根枝，搬进表格正好是对角线
export default ({ PI, range, lerp, clamp }) => {
  const easeOut = (p) => 1 - (1 - p) ** 3;

  // 三个路口的树：第 j 条路线的三位二进制，0 是绿灯，1 是红灯
  const X = [96, 350, 604, 858];
  const leafY = (j) => 78 + j * 70;
  const nodeY = (L, m) => {
    const w = 8 >> L;
    return (leafY(m * w) + leafY(m * w + w - 1)) / 2;
  };
  const reds = (j) => (j & 1) + ((j >> 1) & 1) + ((j >> 2) & 1);
  const route = (j) => [4, 2, 1].map((b) => (j & b ? '\\red{\\text{红}}' : '\\green{\\text{绿}}')).join('');

  /** grow 从 0 长到 3；lit() 给出要点亮的路线（返回 null 就全部照常显示） */
  const lightTree = (s, grow, lit) => s.custom((ctx, { c, a }) => {
    const on = lit?.();
    ctx.lineCap = 'round';
    for (let L = 1; L <= 3; L++) {
      const p = clamp(grow.v - (L - 1));
      if (p <= 0) break;
      const w = 8 >> L;
      for (let m = 0; m < 1 << L; m++) {
        const hot = on ? range(w).some((i) => on(m * w + i)) : false;
        const al = on && !hot ? 0.16 : 1;
        const A = [X[L - 1] + 24, nodeY(L - 1, m >> 1)];
        const B = [X[L] - 24, nodeY(L, m)];
        const q = easeOut(clamp(p / 0.75));
        ctx.globalAlpha = a * al;
        ctx.strokeStyle = c(hot ? 'gold' : 'dim', 1);
        ctx.lineWidth = hot ? 7 : 4;
        ctx.beginPath();
        ctx.moveTo(...A);
        ctx.lineTo(lerp(A[0], B[0], q), lerp(A[1], B[1], q));
        ctx.stroke();
        const r = 23 * easeOut(clamp((p - 0.6) / 0.4));
        if (r > 0.5) {
          const col = m & 1 ? 'red' : 'green';
          ctx.fillStyle = c('bg', 1);
          ctx.beginPath();
          ctx.arc(X[L], B[1], r, 0, 7);
          ctx.fill();
          ctx.fillStyle = c(col, 0.75);
          ctx.fill();
          ctx.strokeStyle = c(col, 1);
          ctx.lineWidth = 4;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = a;
    ctx.fillStyle = c('ink', 1);
    ctx.beginPath();
    ctx.arc(X[0], nodeY(0, 0), 15, 0, 7);
    ctx.fill();
  });

  // 两个红球、一个白球
  const BALL = [['红1', 'red'], ['红2', 'red'], ['白', 'ink']];
  const ball = (s, p, k, r = 33, size = 28) => s.group(
    s.circle(p, r, { c: 'bg', fill: 1, w: 0 }),
    s.circle(p, r, { c: BALL[k][1], fill: k === 2 ? 0.2 : 0.38, w: 4 }),
    s.label(BALL[k][0], p, { size, weight: 700 }),
  );
  const RX = [300, 690, 1080];
  const LX = (i, j) => RX[i] + (j - 1) * 112;
  const bagTree = (s, gone = () => -1) => {
    const O = [690, 74];
    const e1 = RX.map((x) => s.line([O[0] + (x - O[0]) * 0.17, 106], [x, 190], { c: 'dim', w: 4 }));
    const e2 = range(3).map((i) => range(3).map((j) => s.line([RX[i] + (j - 1) * 24, 252], [LX(i, j), 382], { c: 'dim', w: 4 })));
    const bag = s.custom((ctx, { c }) => {
      ctx.beginPath();
      ctx.moveTo(O[0] - 74, O[1] - 44);
      ctx.quadraticCurveTo(O[0] - 100, O[1] + 40, O[0] - 48, O[1] + 40);
      ctx.lineTo(O[0] + 48, O[1] + 40);
      ctx.quadraticCurveTo(O[0] + 100, O[1] + 40, O[0] + 74, O[1] - 44);
      ctx.closePath();
      ctx.fillStyle = c('blue', 0.2);
      ctx.fill();
      ctx.strokeStyle = c('blue', 1);
      ctx.lineWidth = 5;
      ctx.lineJoin = 'round';
      ctx.stroke();
      BALL.forEach(([, col], k) => {
        ctx.beginPath();
        ctx.arc(O[0] + (k - 1) * 42, O[1] + 10, 18, 0, 7);
        if (gone() === k) {
          ctx.strokeStyle = c('dim', 0.7);
          ctx.lineWidth = 2.5;
          ctx.setLineDash([5, 5]);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = c(col, 0.95);
          ctx.fill();
        }
      });
    });
    const n1 = range(3).map((i) => ball(s, [RX[i], 222], i));
    const n2 = range(3).map((i) => range(3).map((j) => ball(s, [LX(i, j), 416], j)));
    const tag = [s.label('第一次', [84, 222], { size: 34, c: 'dim' }), s.label('第二次', [84, 416], { size: 34, c: 'dim' })];
    return { bag, e1, e2, n1, n2, tag };
  };

  return {
    scenes: [
      {
        title: '一路绿灯',
        say: '小明上学要过三个路口。[lamp]每个路口，碰上红灯和碰上绿灯，机会一样大。[walk]今天呢，第一个路口，[g1]绿灯，走；第二个路口，[r2]红灯，等一等；第三个路口，[g3]又是绿灯。[q]他很好奇：三个全是绿灯，一路不停，机会有多大？',
        draw(s) {
          const P = [330, 650, 970];
          const Y = 540;
          const got = [0, 1, 0];
          const k = s.marks;
          const when = [k['g1'], k['r2'], k['g3']];
          s.at(0);
          s.line([40, Y + 5], [1240, Y + 5], { c: 'faint', w: 7 }).draw(0.6);
          const lamps = P.map((x, i) => s.custom((ctx, { t, c }) => {
            ctx.strokeStyle = c('dim', 1);
            ctx.lineWidth = 9;
            ctx.beginPath();
            ctx.moveTo(x, Y);
            ctx.lineTo(x, 300);
            ctx.stroke();
            ctx.fillStyle = c('bg', 1);
            ctx.strokeStyle = c('dim', 1);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.roundRect(x - 48, 96, 96, 204, 20);
            ctx.fill();
            ctx.stroke();
            // 没轮到时红绿交替闪，走到跟前才定下来；提问时全部变成绿灯
            const free = Math.floor(t * 2.6 + i * 0.7) % 2;
            const on = t > k['q'] + 1.6 ? 0 : t > when[i] - 0.05 ? (t > when[i] + 1.2 ? 0 : got[i]) : t > k['lamp'] ? free : -1;
            [['red', 150, 1], ['green', 246, 0]].forEach(([col, y, v]) => {
              ctx.fillStyle = c(col, on === v ? 1 : 0.13);
              ctx.beginPath();
              ctx.arc(x, y, 36, 0, 7);
              ctx.fill();
              if (on === v) {
                ctx.fillStyle = c(col, 0.2);
                ctx.beginPath();
                ctx.arc(x, y, 62, 0, 7);
                ctx.fill();
              }
            });
          }));
          s.group(lamps).show(0.4, { gap: 0.2 });
          const go = s.num(90);
          const moving = s.num(0);
          const kid = s.person(() => [go.v, Y], { h: 170, c: 'gold', walk: () => (moving.v > 0.5 ? go.v : null) });
          kid.show(0.4);
          const leg = (mark, to, d) => {
            s.at(mark, 0);
            moving.to(1, 0);
            go.to(to, d, { ease: 'lin' });
            s.wait(d);
            moving.to(0, 0);
          };
          leg('walk', 250, Math.max(0.6, when[0] - k['walk']));
          leg('g1', 570, Math.max(0.35, when[1] - when[0]));
          s.at('r2', 1.25); // 红灯变绿才走
          moving.to(1, 0);
          go.to(890, Math.max(0.3, when[2] - when[1] - 1.25), { ease: 'lin' });
          s.at('g3');
          go.to(1130, 1, { ease: 'lin' });
          s.wait(1);
          moving.to(0, 0);
          s.at('q', 0.2);
          s.group(kid).hide(0.3);
          s.at('q', 0.7);
          go.to(90, 0);
          kid.show(0.3);
          s.at('q', 2);
          moving.to(1, 0);
          go.to(1130, 3, { ease: 'lin' });
          s.wait(3);
          moving.to(0, 0);
        },
        ask: { q: '三个路口全是绿灯，机会有多大？', options: ['$\\dfrac14$，绿灯数有 0、1、2、3 四种', '$\\dfrac13$，因为有三个路口', '$\\dfrac18$'], answer: 2, why: '绿灯数的四种，机会并不一样大。别急着数，让路自己分叉，看看能走出几条。' },
      },
      {
        title: '长出一棵树',
        say: '从家出发，[l1]第一个路口，路分成两条：绿，或者红。[l2]每一条走到第二个路口，又各分成两条。[l3]第三个路口，再各分成两条。[count]数一数末端：2 乘 2 乘 2，八条路线，机会都一样大。[ggg]一路绿灯，只有最上面这一条，概率是八分之一。',
        draw(s) {
          const g = s.num(0);
          const k = s.marks;
          const tree = lightTree(s, g, () => (s.now > k['ggg'] + 0.1 ? (j) => j === 0 : null));
          s.at(0).group(tree).show(0.3);
          s.label('家', [X[0] - 36, nodeY(0, 0) - 44], { size: 38, dir: 'right', gap: 0 }).show();
          s.at('l1', 0.2);
          g.to(1, 1.1, { ease: 'lin' });
          s.at('l2', 0.3);
          g.to(2, 1.3, { ease: 'lin' });
          s.at('l3', 0.2);
          g.to(3, 1.3, { ease: 'lin' });
          const names = range(8).map((j) => s.tex(route(j), [X[3] + 44, leafY(j)], { size: 36, dir: 'right', gap: 0 }));
          s.at('count', 0);
          s.group(names).show(0.3, { gap: 0.17 });
          s.at('count', 1.7);
          const eight = s.tex('2\\times2\\times2=8', [300, 74], { size: 52 });
          eight.write(0.9);
          s.at('ggg', 0.2).group(names.slice(1)).dim(0.2);
          names[0].pulse(0.8, { by: 1.3 });
          const p = s.tex('\\gold{\\dfrac18}', [1160, 140], { size: 84 });
          s.at('ggg', 2).group(p).pop();
          p.pulse(0.9, { by: 1.2, delay: 0.7 });
        },
      },
      {
        title: '顺着枝数',
        say: '有了树，什么都能数。[least]至少碰上一次红灯？倒过来想：[minus]八条里去掉全绿的那一条，八分之七。[two]恰好两次红灯呢？顺着枝找：[l]红红绿，红绿红，绿红红，[three]三条，八分之三。[err]谁要是说红灯次数只有四种，各占四分之一，看看树就明白了。',
        draw(s) {
          const n = s.num(2, { min: 0, max: 3, step: 1, label: '恰好几次红灯', fmt: (v) => String(Math.round(v)) });
          const g = s.num(3);
          const k = s.marks;
          const mode = () => (s.now < k['least'] + 0.2 ? null : s.now < k['minus'] ? (j) => true : s.now < k['two'] + 0.2 ? (j) => j > 0 : (j) => reds(j) === Math.round(n.v));
          const tree = lightTree(s, g, mode);
          s.at(0).group(tree).show(0.3);
          const names = range(8).map((j) => {
            const l = s.tex(route(j), [X[3] + 44, leafY(j)], { size: 36, dir: 'right', gap: 0 });
            return l;
          });
          s.group(names).show(0.3);
          const box = range(8).map((j) => s.rect(X[3] + 34, leafY(j) - 30, 132, 60, { c: 'gold', w: 0, fill: () => (mode()?.(j) ? 0.22 : 0) }));
          s.group(box).show(0.3);
          names.forEach((l, j) => s.at('least', 0.3 + j * 0.25).group(l).pulse(0.6, { by: 1.2 }));
          s.at('minus', 0.9);
          const a = s.tex('1-\\dfrac18=\\gold{\\dfrac78}', [1152, 130], { size: 40 });
          a.pop();
          s.at('two', 0).group(a).hide(0.3);
          s.at('two', 0.4);
          const cnt = [1, 3, 3, 1];
          const t = s.label(() => `红灯 ${Math.round(n.v)} 次`, [1148, 90], { size: 42, c: 'red', weight: 700 });
          t.show();
          [1, 2, 4].forEach((_, i) => {
            s.at('l', i * 1.1);
            names[[6, 5, 3][i]].pulse(0.9, { by: 1.35 });
          });
          s.at('three', -0.1);
          const p = s.tex(() => `\\gold{\\dfrac{${cnt[Math.round(n.v)]}}{8}}`, [1148, 240], { size: 80 });
          p.pop();
          s.at('err', 0.4);
          n.to(0, 0);
          n.to(1, 0, { delay: 1.5 });
          n.to(2, 0, { delay: 3 });
          n.to(3, 0, { delay: 4.4 });
          s.group(p).pulse(0.5, { by: 1.2 });
          s.group(p).pulse(0.5, { by: 1.2, delay: 1.5 });
          s.group(p).pulse(0.5, { by: 1.2, delay: 3 });
          s.group(p).pulse(0.5, { by: 1.2, delay: 4.4 });
        },
      },
      {
        title: '放回去再摸',
        say: '换个游戏。袋子里有两个红球、一个白球，摸两次。[num]两个红球要编上号，它们是两个球。[one]第一次，三种可能。[back]摸完放回去，第二次还是三种，[nine]三三得九，九条枝。[red]两次都是红球的，有四条，概率是九分之四。',
        draw(s) {
          const b = bagTree(s);
          s.at(0).group(b.bag).pop(0.5);
          const big = range(3).map((i) => ball(s, [480 + i * 210, 330], i, 74, 58));
          s.at(0.9).group(big).pop(0.4, { gap: 0.25 });
          s.at('num', 0.3).group(big[0], big[1]).pulse(0.8, { by: 1.25, gap: 0.12 });
          s.at('one', -0.5).group(big).hide(0.3);
          s.at('one', 0.1).group(b.e1).draw(0.5, { gap: 0.1 });
          b.n1.forEach((g, i) => g.show(0.3, { delay: 0.4 + i * 0.12 }));
          b.tag[0].show();
          s.at('back', 0.2);
          b.e2.forEach((row, i) => s.group(row).draw(0.45, { gap: 0.1, delay: i * 0.7 }));
          b.n2.forEach((row, i) => row.forEach((g, j) => g.show(0.3, { delay: 0.35 + i * 0.7 + j * 0.1 })));
          b.tag[1].show();
          s.at('nine', 0.2);
          const no = range(9).map((k) => s.label(String(k + 1), [LX(Math.floor(k / 3), k % 3), 484], { size: 36, c: 'dim' }));
          s.group(no).pop(0.3, { gap: 0.13 });
          s.at('red', 0.2);
          s.group(b.n1[2], b.e1[2], b.e2[2], b.n2[2], b.e2[0][2], b.n2[0][2], b.e2[1][2], b.n2[1][2]).dim(0.15);
          s.group(b.e1[0], b.e1[1], b.e2[0].slice(0, 2), b.e2[1].slice(0, 2)).color('gold');
          s.group(no).hide(0.3);
          // 重新数一遍：红红的有几条
          s.group([0, 1, 3, 4].map((k, i) => s.label(String(i + 1), [LX(Math.floor(k / 3), k % 3), 484], { size: 36, c: 'gold', weight: 700 }))).pop(0.3, { gap: 0.25, delay: 0.5 });
          s.at('red', 2.2);
          s.label('两次都红  $\\gold{\\dfrac49}$', [690, 574], { size: 50 }).pop();
        },
        ask: { q: '要是第一次摸出的球不放回袋子，这棵树会有什么变化？', options: ['没变化，还是九条', '每一丛断掉一根枝', '第一层少一根枝'], answer: 1, why: '第一次还是三个球随便摸。手里拿走一个以后，第二次袋子里就只剩两个了。' },
      },
      {
        title: '断掉一根枝',
        say: '不放回，就不一样了。[hold]红 1 已经在手里，袋子里没有红 1，[f1]这根枝断掉。[f2]拿着红 2，这根断掉；拿着白球，这根也断掉。[six]九条剩下六条。[red]两次都红的，只剩两条，概率变成六分之二，也就是三分之一。[one]一次抓出两个球，也按不放回来算。',
        draw(s) {
          const k = s.marks;
          // 手里拿着谁，袋子里就少谁
          const held = () => (s.now < k['hold'] + 0.2 || s.now > k['six'] - 0.1 ? -1 : s.now < k['f2'] ? 0 : s.now < k['f2'] + 2.1 ? 1 : 2);
          const b = bagTree(s, held);
          s.at(0).group(b.bag, b.e1, b.e2, b.tag).show(0.3);
          [...b.n1, ...b.n2.flat()].forEach((g) => g.show(0.3));
          s.at('hold', 0.1).group(b.n1[0]).pulse(0.8, { by: 1.4 });
          b.n2[0][0].pulse(0.8, { by: 1.4, delay: 0.8 });
          const fall = (i) => {
            const o = s.group(b.e2[i][i], b.n2[i][i]);
            s.group(b.e2[i][i]).color('red', 0.2);
            o.move([i === 0 ? -20 : 16, 150], 0.9, { ease: 'in', delay: 0.25 });
            o.hide(0.5, { delay: 0.75 });
          };
          s.at('f1', 0);
          fall(0);
          s.at('f2', 0);
          s.group(b.n1[1]).pulse(0.7, { by: 1.4 });
          s.wait(0.6);
          fall(1);
          s.at('f2', 2.1);
          s.group(b.n1[2]).pulse(0.7, { by: 1.4 });
          s.wait(0.6);
          fall(2);
          const left = [[0, 1], [0, 2], [1, 0], [1, 2], [2, 0], [2, 1]];
          const no = left.map(([i, j], k) => s.label(String(k + 1), [LX(i, j), 484], { size: 36, c: 'dim' }));
          s.at('six', 0.1).group(no).pop(0.3, { gap: 0.13 });
          s.at('red', 0.2);
          const hot = [[0, 1], [1, 0]];
          const cold = left.filter(([i, j]) => !hot.some(([a, c]) => a === i && c === j));
          s.group(b.e1[2], b.n1[2], cold.map(([i, j]) => [b.e2[i][j], ...b.n2[i][j].list])).dim(0.15);
          s.group(no).hide(0.3);
          s.group(hot.map(([i, j], k) => s.label(String(k + 1), [LX(i, j), 484], { size: 36, c: 'gold', weight: 700 }))).pop(0.3, { gap: 0.3, delay: 0.5 });
          s.group(b.e1[0], b.e1[1], b.e2[0][1], b.e2[1][0]).color('gold');
          s.at('red', 2.2);
          s.label('两次都红  $\\gold{\\dfrac26=\\dfrac13}$', [690, 574], { size: 50 }).pop();
          s.at('one', 0.5).group(b.e1[0], b.e2[0][1], b.e1[1], b.e2[1][0]).signal(0.9, { gap: 0.6, c: 'ink' });
        },
      },
      {
        title: '搬进表格',
        say: '树上的每片叶子，都能搬进表格。[head]左边写第一次，上面写第二次，[fly]一片叶子占一格。[diag]断掉的那三根枝，正好落在对角线上，因为同一个球不会被摸到两次，划掉。[red]剩下六格，两格是红红。[use]两步的试验，列表最清楚；三步以上，就画树。',
        draw(s) {
          const k = s.marks;
          const Y1 = [122, 316, 510];
          const Y2 = (i, j) => Y1[i] + (j - 1) * 62;
          const G = 142;
          const L = 770;
          const T = 134;
          const C = (i, j) => [L + (j + 0.5) * G, T + (i + 0.5) * G];
          const e1 = Y1.map((y) => s.line([76, 316], [196, y], { c: 'dim', w: 4 }));
          const e2 = range(3).map((i) => range(3).map((j) => s.line([254, Y1[i]], [384, Y2(i, j)], { c: i === j ? 'red' : 'dim', w: 4, dash: i === j })));
          s.at(0).group(s.dot([66, 316], { c: 'ink', r: 12 }), e1, e2).show(0.4);
          range(3).forEach((i) => ball(s, [225, Y1[i]], i, 30, 26).show(0.4));
          range(3).forEach((i) => range(3).forEach((j) => ball(s, [414, Y2(i, j)], j, 28, 26).show(0.4)));
          // 表格
          const cells = range(3).map((i) => range(3).map((j) => s.rect(L + j * G + 4, T + i * G + 4, G - 8, G - 8, { c: 'dim', fill: 0.07, w: 3, glow: 0 })));
          s.at('head', -0.5).group(cells).show(0.4, { gap: 0.05 });
          s.at('head', 0.2);
          s.label('第一次', [656, 562], { size: 34, c: 'dim' }).show();
          range(3).forEach((i) => ball(s, [704, C(i, 0)[1]], i, 30, 26).show(0.3, { delay: i * 0.15 }));
          s.at('head', 1.5);
          s.label('第二次', [660, 92], { size: 34, c: 'dim' }).show();
          range(3).forEach((j) => ball(s, [C(0, j)[0], 92], j, 30, 26).show(0.3, { delay: j * 0.15 }));
          // 叶子：带着“第一次、第二次”两个球飞进格子
          const go = s.num(0);
          const span = Math.max(1.6, k['diag'] - k['fly'] - 0.3);
          s.at('fly');
          go.to(1, span, { ease: 'lin' });
          const hide = s.num(1);
          const pos = (i, j) => {
            const p = clamp(go.v * 1.9 - (i * 3 + j) * 0.1);
            const e = p * p * (3 - 2 * p);
            const A = [414, Y2(i, j)];
            const B = C(i, j);
            return [lerp(A[0], B[0], e), lerp(A[1], B[1], e) - Math.sin(PI * e) * 40];
          };
          const leaf = range(3).map((i) => range(3).map((j) => s.group(ball(s, () => [pos(i, j)[0] - 30, pos(i, j)[1]], i, 27, 26), ball(s, () => [pos(i, j)[0] + 30, pos(i, j)[1]], j, 27, 26))));
          range(3).forEach((i) => range(3).forEach((j) => {
            s.at('fly', ((i * 3 + j) * 0.1 / 1.9) * span);
            leaf[i][j].show(0.2);
          }));
          s.at('diag', 0.9);
          range(3).forEach((i) => {
            const [x, y] = C(i, i);
            leaf[i][i].dim(0.2, 0.3, { delay: i * 0.35 });
            cells[i][i].dim(0.35, 0.3, { delay: i * 0.35 });
            s.line([x - 54, y - 54], [x + 54, y + 54], { c: 'red', w: 8 }).draw(0.4, { delay: i * 0.35 });
          });
          s.group(e2.map((r, i) => r[i])).pulse(0.8, { by: 1.8 });
          s.at('red', 0.6);
          [[0, 1], [1, 0]].forEach(([i, j]) => {
            cells[i][j].fill('gold', 0.4);
            cells[i][j].pulse(0.8, { by: 1.8, delay: 0.3 });
          });
          s.at('red', 1.4);
          s.tex('\\gold{\\dfrac26}', [556, 316], { size: 76 }).pop();
          s.at('use', 0.2).group(cells[0], cells[1], cells[2]).pulse(0.7, { by: 1.8, gap: 0.04 });
          s.at('use', 2.2).group(e1).signal(0.7, { c: 'ink' });
          s.group(e2.flat().filter((_, i) => i % 4)).signal(0.8, { c: 'ink', delay: 0.6 });
        },
      },
      {
        title: '一条不漏',
        say: '再回到路口。[grow]多一个路口，每根枝就再分一次，路线翻一倍。[six]六个路口，64 条路，一路绿灯只有一条。[end1]树的好处就在这里：照着规矩一层层分，一条不重，一条不漏。',
        draw(s) {
          const n = s.num(1, { min: 1, max: 8, step: 1, label: '路口数', fmt: (v) => String(Math.round(v)) });
          const O = [96, 330];
          const wide = 780;
          const tree = s.custom((ctx, { c }) => {
            const N = n.over == null ? n.v : Math.round(n.over);
            const D = Math.ceil(N - 1e-6);
            const top = 56;
            const hh = 540;
            const at = (L, m) => {
              const w = hh / (1 << L);
              return [O[0] + (wide * L) / Math.max(3, N), top + (m + 0.5) * w];
            };
            ctx.lineCap = 'round';
            for (let L = 1; L <= D; L++) {
              const p = clamp(N - (L - 1));
              for (let m = (1 << L) - 1; m >= 0; m--) {
                const A = L === 1 ? [O[0], top + hh / 2] : at(L - 1, m >> 1);
                const B0 = at(L, m);
                const B = [lerp(A[0], B0[0], p), lerp(A[1], B0[1], p)];
                const hot = m === 0;
                ctx.strokeStyle = c(hot ? 'gold' : m & 1 ? 'red' : 'green', hot ? 1 : 0.62);
                ctx.lineWidth = hot ? 7 : Math.max(1.6, 5 - L * 0.5);
                ctx.beginPath();
                ctx.moveTo(...A);
                ctx.lineTo(...B);
                ctx.stroke();
                if (L <= 5 || hot) {
                  ctx.fillStyle = c(m & 1 ? 'red' : 'green', p);
                  ctx.beginPath();
                  ctx.arc(B[0], B[1], hot ? 13 : Math.max(4, 14 - 2 * L), 0, 7);
                  ctx.fill();
                }
              }
            }
            ctx.fillStyle = c('ink', 1);
            ctx.beginPath();
            ctx.arc(O[0], top + hh / 2, 14, 0, 7);
            ctx.fill();
          });
          s.at(0).group(tree).show(0.4);
          const K = () => Math.round(n.v);
          const a = s.label(() => `${K()} 个路口`, [1070, 150], { size: 52, weight: 700 });
          const b = s.label(() => `${2 ** K()} 条路线`, [1070, 236], { size: 52 });
          const p = s.tex(() => `\\gold{\\dfrac{1}{${2 ** K()}}}`, [1070, 420], { size: 88 });
          s.at(0.4).group(a, b).show();
          s.at(1).group(p).show();
          const d = s.span('grow', 'six');
          s.at('grow', 0.1);
          range(2, 7).forEach((v, i) => n.to(v, 0.6, { delay: (i * (d - 0.4)) / 5 }));
          s.at('six', 1).group(b).pulse(0.8, { by: 1.25 });
          s.at('six', 2.4).group(p).pulse(0.9, { by: 1.2 });
          s.at('end1', 0.4);
          n.to(7, 0.9);
          n.to(8, 0.9, { delay: 1.8 });
          n.to(3, 1.8, { delay: 3.8 });
        },
      },
    ],
  };
};
