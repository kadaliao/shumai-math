// 同态、正规子群与商群
// 核心画面：36 格乘法表按“翻没翻面”涂色，变成整齐的 2×2
export default ({ PI, TAU, range, lerp, clamp }) => {
  // 三角形的 6 个对称：r^k s^f，f=1 表示翻了面
  const el = (k, f) => ({ k: ((k % 3) + 3) % 3, f });
  const mul = (a, b) => el(a.k + (a.f ? -b.k : b.k), (a.f + b.f) % 2);
  const R3 = [0, 1, 2].map((k) => el(k, 0));
  const S3 = [0, 1, 2].map((k) => el(k, 1));
  const ALL = [...R3, ...S3];
  const PAIRS = [el(0, 0), el(0, 1), el(1, 0), el(1, 1), el(2, 0), el(2, 1)]; // 按 {e,s} 的左陪集排
  const face = (e) => (e.f ? 'blue' : 'gold');
  const third = (e) => ['green', 'pink', 'violet'][e.k];

  /** 画一张小卡片：正面金、背面蓝，白点标出原来朝上的那个角 */
  const card = (ctx, c, x, y, r, { th = 0, ph = 0, a = 1 }) => {
    const V = [0, 1, 2].map((i) => {
      const t = PI / 2 + (i * TAU) / 3 + th;
      return [x + r * Math.cos(t) * Math.cos(ph), y - r * Math.sin(t)];
    });
    const col = Math.cos(ph) >= 0 ? 'gold' : 'blue';
    ctx.beginPath();
    V.forEach(([X, Y], i) => (i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y)));
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.fillStyle = c(col, 0.55 * a);
    ctx.fill();
    ctx.strokeStyle = c(col, a);
    ctx.lineWidth = Math.max(1.5, r * 0.07);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(lerp(x, V[0][0], 0.62), lerp(y, V[0][1], 0.62), r * 0.14, 0, 7);
    ctx.fillStyle = c('ink', a);
    ctx.fill();
  };
  // 图标：先翻（绕竖直的中线），再转。翻过以后，转动的方向在屏幕上不变
  const icon = (ctx, c, x, y, r, e, a = 1) => {
    // r^k s^f 把朝上的角送到第 k 个位置；屏幕上等于朝同一方向转 k 格，正反由 f 决定
    card(ctx, c, x, y, r, { th: e.f ? -(e.k * TAU) / 3 : (e.k * TAU) / 3, ph: e.f ? PI : 0, a });
  };
  const icons = (s, list, r = 40, o = {}) => list.map(([x, y, e]) => s.custom((ctx, { c }) => icon(ctx, c, x, y, r, e), o));

  /** 乘法表。fill：涂色的浓淡；pic：图标的浓淡；cut：块与块之间拉开多少 */
  const tableau = (s, { x, y, u, order, tint, fill, pic, cut, head = true, block }) =>
    s.custom((ctx, { p, c }) => {
      const n = order.length;
      const off = (i) => (cut ? Math.floor(i / block) * cut.v * 16 : 0);
      const X = (j) => x + (j + 1) * u + off(j);
      const Y = (i) => y + (i + 1) * u + off(i);
      if (head)
        order.forEach((e, i) => {
          icon(ctx, c, X(i) + u / 2, y + u / 2 + 4, u * 0.36, e);
          icon(ctx, c, x + u / 2, Y(i) + u / 2 + 4, u * 0.36, e);
        });
      order.forEach((a, i) =>
        order.forEach((b, j) => {
          const q = clamp(p * (n * n + 6) - (i * n + j)) ;
          if (q <= 0) return;
          const e = mul(a, b);
          const f = fill ? fill.v : 0;
          ctx.fillStyle = f > 0 ? c(tint(e), 0.75 * f * q) : c('dim', 0.08 * q);
          const g = f > 0.99 && pic && pic.v < 0.02 ? 0 : 1.5;
          ctx.fillRect(X(j) + g, Y(i) + g, u - 2 * g, u - 2 * g);
          const k = pic ? pic.v : 1;
          if (k > 0.02) icon(ctx, c, X(j) + u / 2, Y(i) + u / 2 + 4, u * 0.3, e, k * q);
        }),
      );
    });

  const frame = (s, x, y, r) => s.poly([0, 1, 2].map((i) => [x + r * Math.cos(PI / 2 + (i * TAU) / 3), y - r * Math.sin(PI / 2 + (i * TAU) / 3)]), { c: 'dim', w: 3, dash: true, fill: 0 });

  return {
    scenes: [
      {
        title: '六个动作',
        say: '一张三角形卡片，正面金，背面蓝。[rot]可以转一下，转两下，也可以不动；[flip]还可以翻面，翻法有三种。能让它放回原来框里的动作，一共 6 个。[tab]两个动作接着做，结果还是这 6 个里的一个。[fill]把所有搭配写成一张表，36 格，看得人眼花。',
        draw(s) {
          const th = s.num(0);
          const ph = s.num(0);
          s.at(0.1);
          const fr = frame(s, 300, 350, 226);
          fr.show(0.4);
          const big = s.custom((ctx, { c }) => card(ctx, c, 300, 350, 200, { th: th.v, ph: ph.v }));
          big.show(0.5);
          ph.to(PI, 0.8, { delay: 1.2 });
          ph.to(TAU, 0.8, { delay: 2.6 });
          const at = (i) => [720 + (i % 3) * 190, i < 3 ? 200 : 420];
          const six = icons(s, ALL.map((e, i) => [...at(i), e]), 74);
          s.at('rot');
          s.group(six.slice(1, 3)).show(0.4, { gap: 1.1, delay: 0.5 });
          th.to(TAU / 3, 0.8);
          th.to((2 * TAU) / 3, 0.8, { delay: 1.1 });
          th.to(TAU, 0.8, { delay: 2.4 });
          six[0].show(0.4, { delay: 2.8 });
          s.at('flip');
          ph.to(TAU + PI, 0.8);
          six[3].show(0.4, { delay: 0.6 });
          th.to(TAU - TAU / 3, 0.7, { delay: 1.2 });
          six[4].show(0.4, { delay: 1.7 });
          th.to(TAU - (2 * TAU) / 3, 0.7, { delay: 2.2 });
          six[5].show(0.4, { delay: 2.7 });
          s.label('6 个动作', [910, 570], { size: 44 }).show(0.4, { delay: 3.4 }).hide(0.3, { delay: Math.max(4, s.span('flip', 'tab') - 0.4) });
          s.at('tab', -0.3);
          s.group(fr, big, ...six).hide(0.4);
          const eq = [el(1, 0), el(0, 1), mul(el(1, 0), el(0, 1))];
          const demo = [...icons(s, eq.map((e, i) => [330 + i * 310, 320, e]), 100), s.tex('\\cdot', [485, 320], { size: 90 }), s.tex('=', [795, 320], { size: 80 })];
          s.at('tab', 0.2).group(demo).show(0.4, { gap: 0.25 });
          s.at('fill', -0.3).group(demo).hide(0.3);
          s.at('fill');
          const T = tableau(s, { x: 370, y: 26, u: 86, order: ALL });
          T.show(0.2);
          T.draw(2.6);
        },
        ask: { q: '把这 36 格按“翻没翻面”涂成两种颜色，会是什么样？', options: ['花花搭搭，看不出规律', '整整齐齐的四大块'], answer: 1, why: '接起来翻没翻，只看两个动作各自翻没翻，和转了多少度没有关系。' },
      },
      {
        title: '只问正反',
        say: '别管细节，只问一件事：[ask]翻没翻面？没翻涂金，翻了涂蓝。[paint]整张表，一下子变成四大块！[two]退远一点，36 格缩成了 4 格：[r1]没翻接没翻，还是没翻；[r2]翻了再翻，又翻回来。[odd]这跟正负号相乘，是同一张表。',
        draw(s) {
          const fill = s.num(0);
          const pic = s.num(1, { min: 0, max: 1, step: 0.02, label: '看多少细节', fmt: (v) => `${Math.round(v * 100)}%` });
          const cut = s.num(0);
          const T = tableau(s, { x: 40, y: 26, u: 86, order: ALL, tint: face, fill, pic, cut, block: 3 });
          s.at(0);
          T.show(0.3);
          T.draw(0.01);
          s.at('ask');
          const Q = [s.label('没翻', [960, 230], { size: 54, c: 'gold' }), s.label('翻了', [960, 380], { size: 54, c: 'blue' })];
          s.group(Q).show(0.4, { gap: 0.9, delay: 0.5 });
          s.at('paint', -0.2);
          fill.to(1, 1.2);
          s.at('two', -0.2);
          s.group(Q).hide(0.3);
          pic.to(0, 1);
          cut.to(1, 0.8, { delay: 0.6 });
          const m = s.table([['', '$+$', '$-$'], ['$+$', '$+$', '$-$'], ['$-$', '$-$', '$+$']], { at: [970, 300], cell: [112, 112], size: 60, lines: true });
          const words = [['没翻', 0, 0, 'gold'], ['翻了', 1, 0, 'blue'], ['翻了', 0, 1, 'blue'], ['没翻', 1, 1, 'gold']].map(([w, i, j]) => s.label(w, [40 + 86 + 129 + j * 274, 26 + 86 + 129 + i * 274], { size: 56, weight: 700 }));
          s.at('r1').group(words[0]).pop(0.5, { delay: 0.7 });
          s.at('r2').group(words[3]).pop(0.5, { delay: 0.7 });
          s.group(words[1], words[2]).show(0.5, { delay: 1.3 });
          s.at('odd');
          m.show(0.6);
          for (const [i, j, k] of [[1, 1, 'gold'], [1, 2, 'blue'], [2, 1, 'blue'], [2, 2, 'gold']]) m.cell(i, j).fill(k, 0.4, { delay: 0.8 });
        },
      },
      {
        title: '好脾气的映射',
        say: '把每个动作，送到“没翻”或者“翻了”，这是一个映射。[good]它有个好脾气：先接起来再看，[same]和先各自看、再接起来，结果一样。[name]保持运算的映射，叫做同态。[ker]被看成“什么都没做”的，是这 3 个旋转，它们叫做核。[lose]同态忘掉的东西，正好就是核。',
        draw(s) {
          const pos = (i) => [130 + (i % 3) * 135, i < 3 ? 190 : 470];
          const six = icons(s, ALL.map((e, i) => [...pos(i), e]), 54);
          s.at(0.1).group(six).show(0.3, { gap: 0.1 });
          const plus = s.label('没翻', [710, 190], { size: 50, c: 'gold' });
          const minus = s.label('翻了', [710, 470], { size: 50, c: 'blue' });
          const ar = ALL.map((e, i) => s.link([pos(i)[0] + 40, pos(i)[1] - 6], [645, e.f ? 470 : 190], { bend: (e.f ? 1 : -1) * (100 - 32 * (i % 3)), c: face(e), w: 4 }));
          s.at(0.9);
          s.group(plus, minus).show(0.4);
          s.group(ar).draw(0.7, { gap: 0.15 });
          s.at('good');
          const f = s.tex('\\p{l}{\\varphi(ab)}\\p{e}{{}=}\\p{r}{\\varphi(a)\\,\\varphi(b)}', [1020, 330], { size: 52 });
          ['l', 'e', 'r'].forEach((k) => f.part(k).hidden());
          f.show(0.1);
          f.part('l').show(0.5, { delay: 0.6 });
          s.at('same');
          f.part('r').show(0.5, { delay: 0.3 });
          f.part('e').show(0.5, { delay: 1.6 });
          s.at('name');
          s.label('同态', [1030, 230], { size: 54, c: 'green' }).show(0.4);
          f.part('e').pulse(0.8, { by: 1.6, delay: 0.4 });
          s.at('ker');
          s.group([...six.slice(3), ...ar.slice(3), minus]).dim(0.25);
          const ring = s.rect(58, 112, 414, 160, { c: 'pink', w: 5 });
          ring.draw(0.9);
          s.label('核', [265, 72], { size: 48, c: 'pink' }).show(0.4, { delay: 0.6 });
          s.at('lose');
          ring.pulse(0.9, { by: 1.6 });
          s.group([...six.slice(3), ...ar.slice(3), minus]).undim(0.4, { delay: 0.8 });
          s.group(six.slice(0, 3)).pulse(0.7, { by: 1.4, gap: 0.2 });
        },
      },
      {
        title: '随便分组',
        say: '换一种分组，行不行？[grp]6 个动作两两配对，分成 3 组，涂 3 种颜色。[paint]表一涂，花了。[look]盯住这一块：左边两个是同一组的，上边两个也是同一组的，[diff]乘出来，却落进了两个组。[why]组和组相乘，没有一个说得准的答案，也就缩不成小表。',
        draw(s) {
          const fill = s.num(0);
          const pic = s.num(1);
          const cut = s.num(0);
          s.at(0.1);
          const pairs = icons(s, PAIRS.map((e, i) => [250 + Math.floor(i / 2) * 330 + (i % 2) * 120, 330, e]), 58);
          s.group(pairs).show(0.3, { gap: 0.08 });
          s.at('grp');
          const box = [0, 1, 2].map((i) => s.rect(170 + i * 330, 230, 280, 190, { c: ['green', 'pink', 'violet'][i], w: 5, fill: 0.15 }));
          s.group(box).draw(0.6, { gap: 0.5 });
          s.at('paint', -0.7).group([...pairs, ...box]).hide(0.3);
          const U = 84;
          const T = tableau(s, { x: 330, y: 14, u: U, order: PAIRS, tint: third, fill, pic, cut, block: 2 });
          s.at('paint', -0.4);
          T.show(0.3);
          T.draw(0.01);
          fill.to(1, 1);
          cut.to(1, 0.8, { delay: 0.3 });
          s.at('look', -0.2);
          pic.to(0.85, 0.3);
          // 行组 0、列组 1 的那一块
          const X0 = 330 + 3 * U + 16;
          const Y0 = 14 + U;
          const b = s.rect(X0 - 5, Y0 - 5, 2 * U + 10, 2 * U + 10, { c: 'ink', w: 7 });
          b.draw(0.8);
          const L = s.rect(330 + 4, Y0 - 2, U - 8, 2 * U + 4, { c: 'green', w: 5 });
          const Tt = s.rect(X0 - 2, 14 + 2, 2 * U + 4, U - 6, { c: 'pink', w: 5 });
          L.draw(0.6, { delay: 1.4 });
          Tt.draw(0.6, { delay: 3.4 });
          s.at('diff');
          s.group(s.label('这一行落进粉组', [1112, Y0 + U / 2], { size: 32, c: 'pink', bg: true }), s.label('这一行落进紫组', [1112, Y0 + U * 1.5], { size: 32, c: 'violet', bg: true })).show(0.4, { gap: 0.7 });
          b.pulse(0.8, { by: 1.6, delay: 1.4 });
          s.at('why');
          s.tex('\\green{A}\\cdot\\pink{B}=\\ ?', [1112, 420], { size: 62 }).show(0.5);
          pic.to(0, 0.8, { delay: 0.8 });
        },
        ask: { q: '好分组和坏分组，差别会在哪里？', options: ['每组的人数不一样', '从左边乘和从右边乘，得到的组一不一样'], answer: 1, why: '配对也能分得很均匀，照样不行。要紧的是：从哪一边乘，都落进同一组。' },
      },
      {
        title: '左右一致',
        say: '看左右。[n]旋转这一组：从左边乘上翻面，[n2]从右边乘上翻面，得到的是同一组。[h]刚才的配对呢？从左边乘是这一组，[h2]从右边乘，换了人。[name]左右一致的子群，叫正规子群。[quo]这时候，把每一组捏成一个点，剩下的点照样能乘，这就是商群。',
        draw(s) {
          const N = R3;
          const S = el(0, 1);
          const H = [el(0, 0), el(0, 1)];
          const r = el(1, 0);
          const row = (list, x, y, R = 46) => icons(s, list.map((e, i) => [x + i * 112, y, e]), R);
          const T = (t, x, y, c) => s.tex(t, [x, y], { size: 58, c });
          const a1 = [T('sN', 120, 120), ...row(N.map((e) => mul(S, e)), 260, 126)];
          const a2 = [T('Ns', 120, 260), ...row(N.map((e) => mul(e, S)), 260, 266)];
          const b1 = [T('rH', 760, 120), ...row(H.map((e) => mul(r, e)), 900, 126)];
          const b2 = [T('Hr', 760, 260), ...row(H.map((e) => mul(e, r)), 900, 266)];
          s.at(0.1);
          s.label('旋转组 $N$', [330, 380], { size: 40, c: 'gold' }).show(0.4);
          s.group(row(N, 218, 200, 60)).show(0.3, { gap: 0.1 }).hide(0.3, { delay: Math.max(1, s.span('start', 'n') + 0.1) });
          const hn = s.label('配对组 $H$', [930, 380], { size: 40, c: 'pink' });
          s.at('n').group(a1).show(0.4, { gap: 0.2, delay: 0.5 });
          s.at('n2').group(a2).show(0.4, { gap: 0.2 });
          const ok = s.label('同一组 ✓', [330, 450], { size: 46, c: 'green' });
          ok.pop(0.5, { delay: 1.6 });
          s.at('h');
          hn.show(0.4);
          s.group(b1).show(0.4, { gap: 0.25, delay: 0.6 });
          s.at('h2').group(b2).show(0.4, { gap: 0.25 });
          const no = s.label('不是同一组 ✗', [930, 450], { size: 46, c: 'orange' });
          no.pop(0.5, { delay: 1.3 });
          s.at('name');
          s.group([...b1, ...b2, no]).dim(0.25);
          s.tex('gN=Ng', [330, 550], { size: 64, c: 'green' }).show(0.5);
          s.at('quo', -0.2);
          s.group([...b1, ...b2, no, hn]).hide(0.3);
          s.group([...a1, ...a2, ok]).dim(0.25);
          const q = s.num(0);
          const G = s.custom((ctx, { c }) => {
            ALL.forEach((e, i) => {
              const cx = e.f ? 1090 : 830;
              const y = 170;
              const off = ((i % 3) - 1) * 84 * (1 - q.v);
              if (q.v < 0.98) icon(ctx, c, cx + off, y, 38 * (1 - 0.6 * q.v), e, 1 - q.v);
            });
            [830, 1090].forEach((x, i) => {
              ctx.beginPath();
              ctx.arc(x, 170, 34 * q.v, 0, 7);
              ctx.fillStyle = c(i ? 'blue' : 'gold', q.v);
              ctx.fill();
            });
          });
          G.show(0.4, { delay: 0.3 });
          q.to(1, 1.2, { delay: 1.3 });
          s.tex('G/N=\\{\\,\\gold{N},\\ \\blue{sN}\\,\\}', [960, 290], { size: 56 }).show(0.4, { delay: 2.4 });
          s.tex('\\blue{sN}\\cdot\\blue{sN}=\\gold{N}', [960, 410], { size: 60 }).show(0.4, { delay: Math.max(3, s.span('quo', 'end') * 0.62) });
        },
      },
      {
        title: '钟表早就会了',
        say: '其实，你早就在用商群了。[line]把整数排成一条线，[roll]每 12 个绕一圈。[same]相差 12 的全叠在一起，捏成 12 个点，这就是钟面。[add]9 点再过 5 个钟头，[two]是 2 点。绕了几圈，忘掉了，加法照样算得清。[last]忘掉一部分，剩下的还能算，这就是商群的本事。',
        draw(s) {
          const t = s.num(0, { min: 0, max: 1, step: 0.01, label: '卷起来', fmt: (v) => `${Math.round(v * 100)}%` });
          const lay = s.num(1);
          const at = (u) => {
            const sp = lerp(33.5, (TAU * 205) / 12, t.v);
            const x0 = lerp(50, 640, t.v);
            const y0 = lerp(320, 125, t.v);
            const w = (TAU / 12) * t.v;
            const a = w * u;
            const [x, y] = w < 1e-4 ? [sp * u, 0] : [(sp * Math.sin(a)) / w, (sp * (1 - Math.cos(a))) / w];
            const out = lay.v * t.v * 34 * (u / 12);
            return [x0 + x + out * Math.sin(a), y0 + y - out * Math.cos(a)];
          };
          s.at(0.2);
          const wire = s.path(() => range(181).map((i) => at((i * 35) / 180)), { c: 'dim', w: 3, glow: 0 });
          wire.draw(1);
          s.at('line', -0.6);
          const pts = range(36).map((u) => s.dot(() => at(u), { c: ['gold', 'green', 'violet'][Math.floor(u / 12)], r: 7 }));
          s.group(pts).pop(0.2, { gap: 0.03 });
          const lab = range(36).map((u) =>
            s.label(String(u), () => {
              const [x, y] = at(u);
              const a = (TAU / 12) * t.v * u;
              const d = -30 * (t.v > 0.5 && lay.v > 0.4 ? 0 : 1);
              return d ? [x - d * Math.sin(a), y + d * Math.cos(a)] : [x + 0, y - 20];
            }, { size: 26, c: 'ink' }),
          );
          const few = lab.filter((_, u) => u % 3 === 0);
          s.group(few).show(0.3, { gap: 0.05, delay: 0.4 });
          s.at('roll', -0.2);
          s.group(few).hide(0.3);
          t.to(1, Math.max(2.2, s.span('roll', 'same') - 0.2));
          s.at('same', 0.3);
          lay.to(0, 1.2);
          const face12 = range(12).map((h) => s.label(String(h || 12), [640 + 250 * Math.sin((h * TAU) / 12), 330 - 250 * Math.cos((h * TAU) / 12)], { size: 42, c: 'ink' }));
          s.group(face12).show(0.3, { gap: 0.06, delay: 1.2 });
          s.at('add');
          const h = s.num(9);
          const tip = (v, r = 160) => [640 + r * Math.sin((v * TAU) / 12), 330 - r * Math.cos((v * TAU) / 12)];
          const hand = s.arrow([640, 330], () => tip(h.v), { c: 'pink', w: 9 });
          hand.draw(0.4);
          s.path(() => range(41).map((i) => tip(lerp(9, h.v + 1e-3, i / 40), 110)), { c: 'pink', w: 5, a: 0.6 }).show(0.3, { delay: 0.9 });
          h.to(14, 1.8, { delay: 1 });
          s.at('two');
          s.tex('9+5=14', [1090, 250], { size: 56 }).show(0.4);
          s.tex('14\\equiv\\pink{2}', [1090, 340], { size: 64 }).show(0.4, { delay: 0.8 });
          s.at('last');
          s.tex('\\mathbb Z/12\\mathbb Z', [190, 290], { size: 68, c: 'gold' }).show(0.5);
          hand.pulse(0.8, { by: 1.5, delay: 0.5 });
        },
      },
    ],
  };
};
