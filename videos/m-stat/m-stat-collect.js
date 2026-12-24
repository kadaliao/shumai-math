// 数据的收集与整理
// 核心画面：一锅 1200 粒的汤，没搅匀时面上一勺和锅底一勺说反话，搅匀后哪一勺都像整锅；舀上来的数堆成砖墙，切得宽窄不同，墙的样子就不同
export default ({ PI, range, lerp, clamp, rnd }) => {
  const N = 1200;
  const COLS = 48;
  const shuffle = (R) => {
    const p = range(N);
    for (let i = N - 1; i > 0; i--) {
      const j = Math.floor(R() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    return p;
  };
  const mixed = shuffle(rnd(5)); // 搅匀以后，第 i 粒跑到第几格
  const isSalt = (i) => i >= 840; // 360 粒盐，没搅时全沉在锅底

  // 一锅汤。at 是锅内左上角，g 是格距，m 从 0（没搅）到 1（搅匀）
  const makePot = (s, { at, g, m, color, alpha }) => {
    const [x0, y0] = at;
    const w = COLS * g;
    const h = 25 * g;
    const J = rnd(3);
    const jit = range(N).map(() => [(J() - 0.5) * g * 0.35, (J() - 0.5) * g * 0.35]);
    const cell = (k) => [x0 + ((k % COLS) + 0.5) * g, y0 + (Math.floor(k / COLS) + 0.5) * g];
    const home = (i, e) => {
      const A = cell(i);
      if (e <= 0) return [A[0] + jit[i][0], A[1] + jit[i][1]];
      const B = cell(mixed[i]);
      if (e >= 1) return [B[0] + jit[i][0], B[1] + jit[i][1]];
      const f = Math.sin(PI * e);
      const X = lerp(A[0], B[0], e) + f * 70 * Math.sin(2 * PI * (2 * e + (A[1] - y0) / h));
      const Y = lerp(A[1], B[1], e) + f * 46 * Math.cos(2 * PI * (2 * e + (A[0] - x0) / w));
      return [clamp(X, x0 + 5, x0 + w - 5), clamp(Y, y0 + 5, y0 + h - 5)];
    };
    const scoops = [];
    const owner = new Map();
    const body = s.custom((ctx, { t, c, a }) => {
      ctx.fillStyle = c('blue', 0.07);
      ctx.beginPath();
      ctx.roundRect(x0 - 8, y0 - 4, w + 16, h + 14, [0, 0, 34, 34]);
      ctx.fill();
      const e = m ? m.v : 1;
      for (let i = 0; i < N; i++) {
        const own = owner.get(i);
        if (own && t >= own.t0) continue;
        const [x, y] = home(i, e);
        ctx.globalAlpha = a * (alpha ? alpha(i, t) : 1);
        ctx.fillStyle = c(color(i, t), 0.9);
        ctx.beginPath();
        ctx.arc(x, y, g * 0.3, 0, 7);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = c('dim', 1);
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x0 - 30, y0 - 18);
      ctx.lineTo(x0 - 12, y0 - 18);
      ctx.lineTo(x0 - 12, y0 + h - 24);
      ctx.quadraticCurveTo(x0 - 12, y0 + h + 14, x0 + 26, y0 + h + 14);
      ctx.lineTo(x0 + w - 26, y0 + h + 14);
      ctx.quadraticCurveTo(x0 + w + 12, y0 + h + 14, x0 + w + 12, y0 + h - 24);
      ctx.lineTo(x0 + w + 12, y0 - 18);
      ctx.lineTo(x0 + w + 30, y0 - 18);
      ctx.stroke();
    });
    // 一把勺子：先伸到 [x,y]，盛住勺里的小点，再提到 to
    const scoop = (x, y, to, { flip, t0, down = 0.9, up = 1.1, c: col = 'ink' }) => {
      const R = 84;
      const r = 54;
      const got = range(N).filter((i) => {
        const q = home(i, m ? m.track.at(t0) : 1);
        const dx = (q[0] - x) / R;
        const dy = (q[1] - y) / r;
        return dy >= 0 && dx * dx + dy * dy <= 0.92 && !owner.has(i);
      });
      const base = new Map(got.map((i) => [i, home(i, m ? m.track.at(t0) : 1)]));
      const px = s.num(x);
      const py = s.num(-90);
      s.at(t0, -down);
      py.to(y, down);
      s.at(t0, 0.1);
      py.to(to[1] === undefined ? y - 200 : y0 - 80, up * 0.6, { ease: 'io' });
      s.at(t0, 0.1 + up * 0.6);
      px.to(to[0], up * 0.6);
      py.to(to[1], up * 0.6);
      got.forEach((i) => owner.set(i, { t0 }));
      const f = flip ? -1 : 1;
      const o = s.custom((ctx, { t, c }) => {
        const X = px.v;
        const Y = py.v;
        const bowl = () => {
          ctx.beginPath();
          ctx.ellipse(X, Y, R, r, 0, 0, PI);
          ctx.closePath();
        };
        bowl();
        ctx.fillStyle = t >= t0 ? c('bg', 1) : c('ink', 0.1);
        ctx.fill();
        if (t >= t0) {
          ctx.fillStyle = c('blue', 0.12);
          ctx.fill();
          for (const i of got) {
            const b = base.get(i);
            ctx.fillStyle = c(color(i, t), 0.95);
            ctx.beginPath();
            ctx.arc(b[0] + X - x, b[1] + Y - y, g * 0.32, 0, 7);
            ctx.fill();
          }
        }
        bowl();
        ctx.strokeStyle = c(col, 1);
        ctx.lineWidth = 6;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(X + f * R, Y);
        ctx.lineTo(X + f * (R + 52), Y - 96);
        ctx.lineWidth = 9;
        ctx.stroke();
      });
      s.at(t0, -down).group(o).show(0.2);
      const salt = got.filter(isSalt).length;
      scoops.push(o);
      return { n: got.length, salt, o, got };
    };
    return { body, scoop, home, w, h, x0, y0 };
  };
  const soup = (i) => (isSalt(i) ? 'gold' : 'blue');

  // 30 个跳绳数。140 放到最后一个出场
  const RAW = [153, 147, 160, 139, 155, 166, 171, 150, 145, 158, 162, 131, 156, 149, 164, 152, 178, 140, 154, 157, 148, 165, 151, 136, 153, 159, 143, 174, 155, 169];
  const DATA = [...RAW.filter((v) => v !== 140), 140];
  /** 组距是 w 时，每个数在第几段、是那一段的第几块 */
  const stack = (w) => {
    const n = Array(Math.ceil(50 / w)).fill(0);
    const pos = DATA.map((v) => {
      const b = Math.floor((v - 130) / w);
      return [b, n[b]++];
    });
    return { w, n, pos };
  };
  const TEN = stack(10);
  /** 沿着五根柱子的顶画一条山脊线 */
  const ridge = (x0, dx, y0, u) => range(81).map((i) => {
    const q = i / 20;
    const b = Math.min(3, Math.floor(q));
    const e = (1 - Math.cos(PI * (q - b))) / 2;
    return [x0 + q * dx, y0 - lerp(TEN.n[b], TEN.n[b + 1], e) * u];
  });

  return {
    scenes: [
      {
        title: '一勺汤',
        say: '一锅汤咸不咸，不用全喝完，[spoon]舀一勺尝尝就行。可是你看：[top]从面上舀一勺，淡得像白水。[bot]从锅底舀一勺，咸得发苦。[q]同一锅汤，两勺说的话正好相反。',
        draw(s) {
          const pot = makePot(s, { at: [328, 262], g: 13, m: s.num(0), color: soup });
          s.at(0).group(pot.body).show(0.5);
          const m0 = s.marks;
          const legend = s.group(s.dot([778, 60], { c: 'gold', r: 9 }), s.label('盐', [796, 60], { size: 34, dir: 'right', gap: 0, c: 'gold' }));
          s.at(0.6).group(legend.list).show();
          const A = pot.scoop(480, 288, [172, 170], { flip: true, t0: m0['top'] + 0.2, down: m0['top'] + 0.2 - m0['spoon'] });
          const B = pot.scoop(800, 520, [1108, 170], { t0: m0['bot'] + 0.3 });
          s.at('top', 1.6);
          const la = s.label(`${A.salt} 粒盐`, [172, 292], { size: 46, c: 'blue' });
          la.pop();
          s.at('bot', 1.8);
          const lb = s.label(`${B.salt} 粒全是盐`, [1108, 292], { size: 46, c: 'gold' });
          lb.pop();
          s.at('q', 0.4).group(la, lb).pulse(0.9, { by: 1.25, gap: 0.5 });
          s.at('q', 1.6);
          s.label('？', [640, 150], { size: 110, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '只许舀一勺，怎样才能让它说真话？', options: ['在面上多舀几回', '先搅匀，再随便舀一勺', '专挑锅底最浓的地方舀'], answer: 1, why: '面上舀再多回，舀到的还是面上那一层。要让每一滴汤都有同样的机会进勺子。' },
      },
      {
        title: '先搅匀',
        say: '那就先[stir]搅一搅，让盐散开。[s1]现在从面上舀，[s2]从中间舀，[s3]从锅底舀，[same]每一勺里，盐都占三成左右，和整锅差不多。',
        draw(s) {
          const m = s.num(0);
          const pot = makePot(s, { at: [328, 262], g: 13, m, color: soup });
          s.at(0).group(pot.body).show(0.3);
          s.at('stir', -0.3);
          m.to(1, 2.6, { ease: 'lin' });
          // 搅拌的长勺
          const u = s.num(0);
          u.to(1, 2.6, { ease: 'lin' });
          const stick = s.custom((ctx, { c }) => {
            const q = u.v * 2 * PI * 2;
            const x = 640 + 210 * Math.sin(q);
            const y = 440 + 70 * Math.cos(q);
            ctx.strokeStyle = c('ink', 1);
            ctx.lineCap = 'round';
            ctx.lineWidth = 11;
            ctx.beginPath();
            ctx.moveTo(x + 40, y - 340);
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.fillStyle = c('ink', 1);
            ctx.beginPath();
            ctx.ellipse(x, y + 10, 30, 20, 0, 0, 7);
            ctx.fill();
          });
          stick.show(0.2);
          s.at('stir', 2.4).group(stick).hide(0.3);
          const k = s.marks;
          const S = [
            pot.scoop(480, 288, [172, 170], { flip: true, t0: Math.max(k['s1'] + 0.1, k['stir'] + 3.1), down: 0.7 }),
            pot.scoop(640, 400, [640, 112], { t0: k['s2'] + 0.5, down: 0.7 }),
            pot.scoop(800, 520, [1108, 170], { t0: k['s3'] + 0.5, down: 0.7 }),
          ];
          const at = [[172, 292], [826, 146], [1108, 292]];
          const lab = S.map((q, i) => s.label(`盐 ${Math.round((q.salt / q.n) * 100)}%`, at[i], { size: 46, c: 'gold' }));
          s.at(Math.max(k['s1'] + 0.1, k['stir'] + 3.1), 1.4).group(lab[0]).pop();
          s.at('s2', 1.9).group(lab[1]).pop();
          s.at('s3', 1.9).group(lab[2]).pop();
          s.at('same', 0.9);
          s.label('整锅：盐 30%', [640, 425], { size: 54, bg: true }).pop();
          s.group(lab).pulse(0.8, { by: 1.2, delay: 0.8 });
        },
      },
      {
        title: '抽一百个人',
        say: ['统计也这么干。[school]全校 1200 个学生的视力，就是这一整锅，叫总体。[pick]随机抽 100 个人，每个人被抽到的机会都一样，他们的视力就是样本。', '[see]一查，30 个近视，占 30%。[est]那全校就估计 1200 的 30%，360 人。[truth]真去数一遍，是 357 人，差得很少。[bad]要是想知道大家爱不爱看书，[door]却只站在图书馆门口问，就又成了没搅匀的一勺。'],
        draw(s) {
          const R = rnd(22);
          const myo = range(N).map(() => R() < 0.3);
          const order = shuffle(R).slice(0, 100);
          const rank = new Map(order.map((v, i) => [v, i]));
          const total = myo.filter(Boolean).length;
          const hit = order.filter((i) => myo[i]).length;
          const k = s.marks;
          const x0 = 60;
          const y0 = 150;
          const g = 13;
          const m = s.num(1);
          const show = s.num(0); // 全校的真相
          const seat = (i) => [x0 + ((i % COLS) + 0.5) * g, y0 + (Math.floor(i / COLS) + 0.5) * g];
          // 爱看书的人扎堆在图书馆那一头
          const C0 = [598, 390];
          const R0 = 74;
          const dist = (i) => Math.hypot(seat(i)[0] - C0[0], seat(i)[1] - C0[1]);
          const inRing = (i) => dist(i) < R0;
          const Q = rnd(9);
          const reader = range(N).map((i) => Q() < (inRing(i) ? 0.9 : 0.22));
          const pct = (n, all) => `${Math.round((n / all) * 100)}%`;
          const fade = s.num(1); // 样本那 100 个点
          const home = (j) => [840 + (j % 10) * 36, 146 + Math.floor(j / 10) * 34];
          const pot = makePot(s, { at: [x0, y0], g, m, color: () => 'dim', alpha: () => 0 });
          const dots = s.custom((ctx, { t, c, a }) => {
            for (let i = 0; i < N; i++) {
              const j = rank.get(i);
              const [x, y] = seat(i);
              const on = show.v > 0 && x < x0 + show.v * 630;
              const book = t > k['bad'] + 0.2 && x < x0 + (t - k['bad'] - 0.2) * 700;
              ctx.globalAlpha = a * (book ? 0.95 : j != null && t > k['pick'] ? 0.22 : on ? 0.95 : 0.6);
              ctx.fillStyle = c(book ? (reader[i] ? 'lime' : 'faint') : on ? (myo[i] ? 'pink' : 'blue') : 'dim');
              ctx.beginPath();
              ctx.arc(x, y, 4, 0, 7);
              ctx.fill();
            }
            order.forEach((i, j) => {
              const p = clamp((t - k['pick'] - 0.2 - j * 0.028) / 0.8);
              if (p <= 0) return;
              const e = 1 - (1 - p) ** 3;
              const A = seat(i);
              const B = home(j);
              const see = clamp((t - k['see'] - (j % 10) * 0.05) / 0.3);
              ctx.globalAlpha = a * fade.v;
              ctx.fillStyle = c(see > 0.5 ? (myo[i] ? 'pink' : 'blue') : 'ink');
              ctx.beginPath();
              ctx.arc(lerp(A[0], B[0], e), lerp(A[1], B[1], e) - Math.sin(PI * e) * 60, lerp(4, 11, e), 0, 7);
              ctx.fill();
            });
          });
          s.at(0).group(pot.body, dots).show(0.5);
          s.at('school', 0.4);
          const big = s.label('总体：1200 人的视力', [372, 86], { size: 40 });
          big.write(0.9);
          s.at('pick', 0.9);
          const small = s.label('样本：100 人的视力', [1002, 86], { size: 40, c: 'gold' });
          small.write(0.9);
          s.at('see', 0.9);
          const f = s.label(`近视 ${hit} 人，占 ${hit}%`, [1002, 526], { size: 44, c: 'pink' });
          f.pop();
          s.at('est', 0.4);
          const e = s.tex(`1200\\times ${hit}\\%=${12 * hit}`, [1002, 598], { size: 50 });
          e.write(1);
          s.at('truth');
          show.to(1, 1.6);
          s.at('truth', 1);
          const tr = s.label(`全校数一遍：近视 ${total} 人`, [372, 548], { size: 44, c: 'pink' });
          tr.pop();
          s.at('bad');
          s.group(tr, f, e, small, big).hide(0.4);
          fade.to(0, 0.5);
          const lg = s.group(s.dot([238, 86], { c: 'lime', r: 10 }), s.label('爱看书的人', [258, 86], { size: 40, dir: 'right', gap: 0, c: 'lime' }));
          s.group(lg.list).show(0.4, { delay: 0.5 });
          s.at('door', 0.2);
          const ring = s.circle(C0, R0, { c: 'gold', w: 6 });
          ring.draw(0.7);
          s.icon('📚', [820, C0[1]], { size: 96 }).pop(0.5);
          s.arrow([752, C0[1]], [C0[0] + R0 + 14, C0[1]], { c: 'gold', w: 6 }).draw(0.6);
          s.label(`圈里：${pct(reader.filter((v, i) => inRing(i) && v).length, range(N).filter(inRing).length)}`, [1040, 260], { size: 50, c: 'gold' }).pop(0.5, { delay: 0.8 });
          s.label(`全校：${pct(reader.filter(Boolean).length, N)}`, [1040, 360], { size: 50 }).pop(0.5, { delay: 1.4 });
          ring.pulse(0.9, { by: 1.8, delay: 1.6 });
        },
      },
      {
        title: '三十个数',
        say: ['数收上来了：30 个人一分钟跳绳的个数。[mess]这么一堆，看得出什么吗？[cut]把 130 到 180 切成五段，[fall]每个数落进自己那一段，像砖一样码起来。[edge]140 正好压在界线上，约定归右边，谁也不会数两次。', '[freq]每段有几块，叫频数。[pct]12 块除以 30，占四成，这叫频率。'],
        draw(s) {
          const U = 31;
          const Y = 572;
          const X = (v) => 190 + (v - 130) * 18;
          const k = s.marks;
          const gap = Math.max(0.05, (k['edge'] - k['fall'] - 1.1) / 29);
          const brick = s.custom((ctx, { t, c, a }) => {
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            DATA.forEach((v, i) => {
              const A = [217 + (i % 10) * 94, 130 + Math.floor(i / 10) * 74];
              const [b, h] = TEN.pos[i];
              const B = [X(135 + b * 10), Y - (h + 0.5) * U];
              const last = v === 140;
              const t0 = last ? k['edge'] - 0.6 : k['fall'] + i * gap;
              let p = clamp((t - t0) / 0.7);
              let x = lerp(A[0], B[0], p * p * (3 - 2 * p));
              let y = lerp(A[1], B[1], p * p);
              if (last) {
                // 先悬在 140 的界线上，再倒向右边
                const q = clamp((t - t0) / 0.7);
                const r = clamp((t - k['edge'] - 1.5) / 0.7);
                const H = B[1] - 60;
                const e = q * q * (3 - 2 * q);
                x = lerp(lerp(A[0], X(140), e), B[0], r);
                y = lerp(lerp(A[1], H, e), B[1], r * r);
                p = r;
              }
              const w = lerp(82, 172, p);
              const hh = lerp(50, U - 4, p);
              const seen = clamp((t - 0.1 - i * 0.02) / 0.3);
              ctx.globalAlpha = a * seen;
              const col = last && t > k['edge'] - 0.6 && t < k['freq'] ? 'gold' : 'green';
              ctx.fillStyle = c(col, 0.28);
              ctx.strokeStyle = c(col, 0.95);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(x - w / 2, y - hh / 2, w, hh, 6);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = c('ink', 1);
              ctx.font = `${Math.round(lerp(34, 26, p))}px KaTeX_Main, serif`;
              ctx.fillText(String(v), x, y + 1);
            });
          });
          s.at(0).group(brick).show(0.2);
          s.at('mess', 0.5);
          const q = s.label('？', [640, 440], { size: 110, c: 'pink', weight: 700 });
          q.pop();
          s.at('cut', -0.2).group(q).hide(0.3);
          s.at('cut');
          s.line([150, Y], [1130, Y], { c: 'dim', w: 4 }).draw(0.7);
          range(130, 181, 10).forEach((v, i) => {
            s.line([X(v), Y - 14], [X(v), Y + 12], { c: 'dim', w: 4 }).draw(0.3, { delay: 0.3 + i * 0.14 });
            s.label(String(v), [X(v), Y + 34], { size: 32, c: 'dim' }).show(0.3, { delay: 0.3 + i * 0.14 });
          });
          const wall = s.line([X(140), Y - 14], [X(140), Y - 330], { c: 'gold', w: 4, dash: true });
          s.at('edge', -0.3).group(wall).draw(0.5);
          s.at('freq', -0.3).group(wall).hide(0.3);
          s.at('freq', 0.2);
          const n = TEN.n.map((v, b) => s.label(String(v), [X(135 + b * 10), Y - v * U - 34], { size: 50, c: 'ink', weight: 700 }));
          s.group(n).pop(0.4, { gap: 0.22 });
          s.at('pct', 0.2);
          s.tex('\\frac{12}{30}=40\\%', [930, 225], { size: 56, c: 'gold' }).write(0.9);
          n[2].pulse(0.8, { by: 1.4 });
        },
        ask: { q: '还是这 30 个数。如果把每一段切得更窄，图会变成什么样？', options: ['不会变，数据又没有变', '变得零零碎碎，看不出高低起伏', '中间那根变得更高'], answer: 1, why: '每段越窄，落进去的人越少，每根柱子只剩两三块砖。自己拖一拖就看见了。' },
      },
      {
        title: '切多宽',
        say: '每一段的宽度，叫组距。[w2]组距取 2，砖头碎了一地，每根顶多三块。[w25]组距取 25，只剩两大块，一样高，什么都看不出来。[w10]取 10，山的样子就出来了：中间多，两头少。[same]数据一个没变，变的是你怎么切。',
        draw(s) {
          const WS = [2, 5, 10, 25];
          const st = WS.map(stack);
          const v = s.num(2, { min: 0, max: 3, step: 1, label: '组距', fmt: (x) => String(WS[Math.round(x)]) });
          const U = 26;
          const Y = 572;
          const X = (d) => 190 + (d - 130) * 18;
          const g = s.custom((ctx, { c }) => {
            ctx.textAlign = 'right';
            ctx.textBaseline = 'middle';
            ctx.font = '28px KaTeX_Main, serif';
            for (const n of [5, 10, 15]) {
              ctx.strokeStyle = c('dim', 0.25);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(176, Y - n * U);
              ctx.lineTo(1110, Y - n * U);
              ctx.stroke();
              ctx.fillStyle = c('dim', 0.9);
              ctx.fillText(String(n), 164, Y - n * U);
            }
            const q = v.over == null ? v.v : Math.round(v.over);
            const lo = Math.floor(q);
            const hi = Math.ceil(q);
            const e = q - lo;
            DATA.forEach((_, i) => {
              const box = (q) => {
                const [b, h] = st[q].pos[i];
                const w = WS[q] * 18;
                return [190 + b * w, Y - (h + 1) * U, w, U];
              };
              const A = box(lo);
              const B = box(hi);
              const [x, y, w, h] = A.map((z, n) => lerp(z, B[n], e));
              ctx.fillStyle = c('green', 0.3);
              ctx.strokeStyle = c('green', 0.95);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(x + 1.5, y + 1.5, w - 3, h - 3, 4);
              ctx.fill();
              ctx.stroke();
            });
          });
          s.at(0).group(g).show(0.4);
          s.line([176, Y], [1130, Y], { c: 'dim', w: 4 }).show(0.4);
          const ax = range(130, 181, 10).map((d) => s.group(s.line([X(d), Y], [X(d), Y + 12], { c: 'dim', w: 4 }), s.label(String(d), [X(d), Y + 34], { size: 32, c: 'dim' })));
          s.group(...ax).show(0.4);
          s.label('频数', [150, 118], { size: 32, c: 'dim' }).show(0.4);
          const big = s.label(() => `组距 ${WS[Math.round(v.v)]}`, [330, 84], { size: 56, c: 'gold', weight: 700 });
          s.at(0.8).group(big).pop();
          s.at('w2', 0.3);
          v.to(1, 0.8);
          s.wait(0.9);
          v.to(0, 0.8);
          s.at('w25', 0.3);
          v.to(3, 1.8, { ease: 'lin' });
          s.at('w10');
          v.to(2, 1.2);
          s.at('w10', 1.4);
          const hill = s.path(ridge(280, 180, Y - 14, U), { c: 'gold', w: 6 });
          hill.draw(1.2);
          s.at('same', 0.2).group(hill).hide(0.4);
          s.group(big).pulse(0.9, { by: 1.2, delay: 0.3 });
          s.label('还是 30 个', [900, 84], { size: 48 }).show(0.5, { delay: 0.6 });
        },
      },
      {
        title: '不是条形图',
        say: '这种图叫频数分布直方图。它和条形图长得像，[bar]可条形图下面是一样一样的东西，[swap]换个位置也没关系。[his]直方图下面是一条连续的数轴，[gapm]硬要拉开一道缝，缝里的数归谁？[close]所以柱子要紧紧挨着。',
        draw(s) {
          const Y = 500;
          const kinds = [['🍎', 12], ['🍌', 7], ['🍊', 4]];
          const xs = kinds.map((_, i) => s.num(130 + i * 160));
          const bars = kinds.map(([ch, n], i) => [
            s.rect(() => xs[i].v - 48, Y - n * 25, 96, n * 25, { c: 'orange', fill: 0.4, w: 3, glow: 0 }),
            s.icon(ch, () => [xs[i].v, Y + 48], { size: 62 }),
          ]);
          const base = s.line([60, Y], [530, Y], { c: 'dim', w: 4 });
          s.at('bar', -0.8).group(base, bars).show(0.4, { gap: 0.08 });
          s.at('bar', -0.6);
          const t1 = s.label('条形图', [290, 105], { size: 46, c: 'orange' });
          t1.show();
          s.at('swap', 0.1);
          xs[0].to(290, 1);
          xs[1].to(130, 1);
          s.wait(1.2);
          xs[0].to(450, 1);
          xs[2].to(290, 1);
          // 右边：直方图，sep 是硬拉开的缝
          const sep = s.num(0);
          const w = 104;
          const L = (b) => 920 + (b - 2.5) * w + (b - 2) * sep.v;
          const hb = TEN.n.map((n, b) => s.rect(() => L(b), Y - n * 25, w, n * 25, { c: 'green', fill: 0.4, w: 3, glow: 0 }));
          const tick = range(6).map((i) => s.label(String(130 + i * 10), () => [920 + (i - 2.5) * (w + sep.v), Y + 34], { size: 30, c: 'dim' }));
          s.at(0).group(hb).show(0.4, { gap: 0.1 });
          const ax = s.line([630, Y], [1210, Y], { c: 'dim', w: 4 });
          s.at(0).group(ax, tick).show(0.4);
          const t2 = s.label('直方图', [920, 105], { size: 46, c: 'green' });
          s.at(0.8).group(t2).pop();
          s.at('bar').group(hb, t2, tick, ax).dim(0.35);
          s.at('his').group(hb, t2, tick, ax).undim();
          s.group(bars, base, t1).dim(0.3);
          s.at('his', 0.6);
          ax.signal(1.4, { c: 'gold' });
          s.at('gapm', 0.1);
          sep.to(22, 0.9);
          const holes = range(1, 5).map((i) => s.rect(() => 920 + (i - 2.5) * (w + sep.v) - sep.v / 2, 170, () => sep.v, Y - 170, { c: 'red', fill: 0.35, w: 0 }));
          s.group(holes).show(0.4, { delay: 0.5 });
          const who = s.label('？', [1100, 205], { size: 84, c: 'red', weight: 700 });
          who.pop(0.4, { delay: 1 });
          s.at('close', -0.2).group(holes, who).hide(0.3);
          sep.to(0, 0.8);
          s.at('close', 0.8).group(hb).pulse(0.7, { by: 2 });
        },
      },
      {
        title: '让数开口',
        say: '回到那锅汤。[a]先搅匀，再舀一勺，样本才能替整锅说话。[b]再把舀上来的数，切成合适的一段一段，[c]它想说的话，你一眼就看懂了。',
        draw(s) {
          const g = 9;
          const pot = makePot(s, { at: [70, 300], g, color: () => 'blue' });
          s.at(0).group(pot.body).show(0.4);
          const k = s.marks;
          const lift = s.num(0);
          s.at('a', 0.9);
          lift.to(1, 1.2);
          const hold = (i) => [226 + (i % 10) * 11.5 + (Math.floor(i / 10) % 2) * 4, 408 + Math.floor(i / 10) * 12 - lift.v * 220];
          const y0 = 560;
          const land = (i) => {
            const [b, h] = TEN.pos[i];
            return [720 + b * 104, y0 - (h + 0.5) * 32];
          };
          const spoon = s.custom((ctx, { t, c }) => {
            const Y = 400 - lift.v * 220;
            const p = clamp((t - k['b']) / 0.6);
            ctx.save();
            ctx.translate(282, Y);
            ctx.rotate(p * 0.5);
            ctx.beginPath();
            ctx.ellipse(0, 0, 84, 54, 0, 0, PI);
            ctx.closePath();
            ctx.fillStyle = c('bg', 1);
            ctx.fill();
            ctx.strokeStyle = c('ink', 1);
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(-84, 0);
            ctx.lineTo(-136, -96);
            ctx.lineWidth = 9;
            ctx.stroke();
            ctx.restore();
          });
          s.at('a').group(spoon).show(0.4);
          const D = s.custom((ctx, { t, c, a }) => {
            for (let i = 0; i < 30; i++) {
              const p = clamp((t - k['b'] - 0.3 - i * 0.055) / 0.9);
              const A = hold(i);
              const B = land(i);
              const x = lerp(A[0], B[0], p);
              const y = lerp(A[1], B[1], p * p) - Math.sin(PI * p) * 70;
              const w = lerp(8, 100, p ** 4);
              const h = lerp(8, 28, p ** 3);
              ctx.fillStyle = c('green', lerp(1, 0.3, p));
              ctx.strokeStyle = c('green', 1);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(x - w / 2, y - h / 2, w, h, 4);
              ctx.fill();
              ctx.stroke();
            }
          });
          s.at('a', 0.1).group(D).show(0.4);
          s.at('b', -0.3);
          s.line([650, y0], [1206, y0], { c: 'dim', w: 4 }).draw(0.6);
          range(6).forEach((i) => s.label(String(130 + i * 10), [668 + i * 104, y0 + 34], { size: 30, c: 'dim' }).show(0.4, { delay: 0.3 }));
          s.at('c', 0.3);
          const hill = s.path(ridge(720, 104, y0 - 14, 32), { c: 'gold', w: 6 });
          hill.draw(1.2);
          s.label('中间多，两头少', [928, 96], { size: 50, c: 'gold' }).show(0.5, { delay: 0.9 });
        },
      },
    ],
  };
};
