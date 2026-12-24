// 有理数的运算
// 核心画面：乘 -1 就是把整把尺子绕 0 转半圈，转两次就回到原处，所以负负得正
export default ({ PI, range, lerp, clamp }) => {
  const Oy = 355;
  /** 一把压在数轴上的尺子：th 转过的角度，k 拉长的倍数 */
  const ruler = (s, th, k) => {
    const U = 90;
    const at = (j) => () => [640 + j * U * k.v * Math.cos(th.v), Oy - j * U * k.v * Math.sin(th.v)];
    const n = s.numline({ x: [-6, 6], at: [100, Oy, 1080], step: 1, size: 30 });
    const bar = s.line(at(-3), at(3), { c: 'gold', w: 12 });
    const js = range(-3, 4);
    const col = (j) => (j > 0 ? 'orange' : j < 0 ? 'blue' : 'ink');
    const dots = js.map((j) => s.dot(at(j), { c: col(j), r: 12 }));
    const labs = js.map((j) => s.label(`$${j}$`, () => {
      const p = at(j)();
      return [p[0] - 40 * Math.sin(2 * th.v), p[1] - 46];
    }, { size: 42, c: col(j) }));
    return { n, bar, dots, labs };
  };

  return {
    scenes: [
      {
        title: '倒着走，倒着放',
        say: '一个人面朝右，[back]却倒退着往左走。[film]把这一段录下来，[rev]再倒着播放：看，他往前走了！[two]倒退一次，倒放一次，两个“倒”，成了正。[q]数学里也有句话，叫负负得正。凭什么？',
        draw(s) {
          const x = s.num(900);
          const f = s.num(0);
          const frame = s.rect(150, 90, 980, 400, { c: 'violet', w: 5, fill: 0.04 });
          const holes = s.custom((ctx, { c }) => {
            ctx.fillStyle = c('violet', 0.75);
            for (const y of [44, 508])
              for (let i = -1; i < 17; i++) {
                const X = 150 + ((((i * 66 + f.v) % 1056) + 1056) % 1056) - 30;
                if (X < 150 || X > 1096) continue;
                ctx.beginPath();
                ctx.roundRect(X, y, 34, 28, 6);
                ctx.fill();
              }
          });
          const ground = s.line([190, 430], [1090, 430], { c: 'dim', w: 5 });
          const ticks = range(230, 1080, 60).map((X) => s.line([X, 430], [X, 446], { c: 'faint', w: 3 }));
          const man = s.icon('🚶', () => [x.v, 330 - 9 * Math.abs(Math.sin(x.v / 22))], { size: 190, flip: true });
          s.at(0).group(ground, ticks, man).show(0.5);
          s.at(0.5);
          const face = s.arrow([985, 270], [1075, 270], { c: 'gold', w: 6 });
          face.draw(0.5);
          s.at('back');
          face.hide(0.2);
          x.to(380, 2.4, { ease: 'lin' });
          const back = s.label('倒退走', [280, 145], { size: 46, c: 'blue' });
          back.show();
          s.at('film').group(frame, holes).show(0.4);
          back.hide();
          f.to(-260, 1.2, { ease: 'lin' });
          s.at('rev');
          const rev = s.label('倒放', [290, 145], { size: 46, c: 'pink' });
          rev.pop();
          x.to(900, 2.6, { ease: 'lin' });
          f.to(700, 2.6, { ease: 'lin' });
          s.at('two').group(rev).hide(0.3);
          s.tex('\\blue{\\text{倒退}}\\times\\pink{\\text{倒放}}=\\orange{\\text{前进}}', [640, 160], { size: 62 }).write(1.6);
          s.at('q');
          s.tex('(-)\\times(-)=(+)\\ ?', [640, 585], { size: 66 }).pop();
        },
        ask: { q: '“负数乘负数得正数”，你觉得它是怎么来的？', options: ['数学家硬性规定的，背下来就行', '要让原来的规律继续成立，只能这样'], answer: 1, why: '它不是拍脑袋定的。接下来用一把会转的尺子，把它看个明白。' },
      },
      {
        title: '先走几步',
        say: '先热身，在数轴上走路。加正数往右，加负数往左。[a1]负 3 加负 5，往左走 5 格，到负 8。[a2]负 8 加 5，往右走 5 格，到负 3。[sub]减法呢？3 减负 5：负 5 本来朝左，[turn]减号让它掉个头，[r]往右 5 格，到了 8。[eq]减去一个数，就是加上它的相反数。',
        draw(s) {
          const n = s.numline({ x: [-9, 9], at: [100, 470, 1080], step: 1, size: 32 });
          s.at(0);
          n.draw(0.8);
          s.at(0.7);
          const hint = [s.arrow([700, 380], [900, 380], { c: 'orange', w: 6 }), s.label('加正数', [800, 335], { size: 38, c: 'orange' }), s.arrow([580, 380], [380, 380], { c: 'blue', w: 6 }), s.label('加负数', [480, 335], { size: 38, c: 'blue' })];
          s.group(hint).show(0.4, { gap: 0.35 });
          const walk = (from, by, c, tex) => {
            const a = n.dot([from, 0], { c: 'ink', r: 13 });
            a.pop(0.4);
            const arr = n.arrow([from, 62], [from + by, 62], { c, w: 9 });
            const b = n.dot([from + by, 0], { c, r: 15 });
            const t = s.tex(tex, [640, 130], { size: 72 });
            t.show(0.4);
            s.wait(0.4);
            arr.draw(1);
            s.wait(1);
            b.pop(0.4);
            return s.group(a, arr, b, t);
          };
          s.at('a1', -0.1).group(hint).hide(0.3);
          s.at('a1', 0.1);
          const g1 = walk(-3, -5, 'blue', '(-3)+\\blue{(-5)}=-8');
          s.at('a2', -0.3).group(g1).hide(0.3);
          s.at('a2');
          const g2 = walk(-8, 5, 'orange', '(-8)+\\orange{5}=-3');
          s.at('sub', -0.3).group(g2).hide(0.3);
          s.at('sub', 0.5);
          const e1 = s.tex('3-\\blue{(-5)}', [300, 130], { size: 72 });
          e1.show();
          n.dot([3, 0], { c: 'ink', r: 13 }).pop();
          const th = s.num(PI);
          const arr = n.arrow([3, 62], () => [3 + 5 * Math.cos(th.v), 62 + 300 * Math.sin(th.v)], { c: 'blue', w: 9 });
          s.wait(0.8);
          arr.draw(0.8);
          s.at('turn');
          th.to(0, 1.1);
          arr.color('orange', 1.1);
          s.at('r', 0.4);
          n.dot([8, 0], { c: 'orange', r: 15 }).pop();
          s.at('eq', -0.6);
          e1.hide(0.3);
          s.wait(0.2);
          s.tex('3-\\blue{(-5)}=3+\\orange{5}=8', [390, 130], { size: 72 }).write(1.2);
        },
      },
      {
        title: '转半圈',
        say: '再看乘法，盯住这把尺子。[x2]乘 2，整把尺子拉长一倍：1 到了 2，3 到了 6。[x1]缩回来。[neg]要是乘负 1 呢？1 得变成负 1，3 得变成负 3。[turn]不用一个一个搬，整把尺子绕着 0，转半圈就行。[half]乘负 1，就是转半圈。',
        draw(s) {
          const th = s.num(0);
          const k = s.num(1);
          const { n, bar, dots, labs } = ruler(s, th, k);
          s.at(0);
          n.draw(0.6);
          s.at(0.4);
          bar.draw(0.6);
          s.group(dots, labs).pop(0.4, { gap: 0.04 });
          s.at('x2');
          const t = s.tex('\\times 2', [200, 120], { size: 92, c: 'gold' });
          t.pop();
          k.to(2, 1.4);
          s.at('x2', 1.6).group(dots[4], labs[4]).pulse(0.8, { by: 1.5 });
          s.wait(1).group(dots[6], labs[6]).pulse(0.8, { by: 1.5 });
          s.at('x1');
          t.hide(0.3);
          k.to(1, 0.8);
          s.at('neg');
          const u = s.tex('\\times(-1)', [190, 100], { size: 80, c: 'gold' });
          u.pop();
          s.at('neg', 1.5);
          const j1 = n.link([1, -56], [-1, -56], { bend: 60, c: 'orange', w: 5 });
          const j3 = n.link([3, -56], [-3, -56], { bend: 150, c: 'orange', w: 5 });
          j1.draw(0.7);
          s.wait(1.3);
          j3.draw(0.9);
          s.at('turn').group(j1, j3).hide(0.3);
          s.at('turn', 1);
          th.to(PI, 2);
          s.at('half', 0.2);
          u.pulse(0.9, { by: 1.25 });
          s.arc([640, Oy], 235, -0.25, -PI + 0.25, { c: 'gold', w: 5, head: true }).draw(1);
          s.label('半圈', [640, 78], { size: 46, c: 'gold' }).show(0.4, { delay: 0.5 });
        },
      },
      {
        title: '转两次就回来',
        say: '[one]乘一次负 1，转半圈。[again]再乘一次呢？又转半圈，[back]全都回到原位。[eq]所以负 1 乘负 1，就是 1。[ex]来算负 3 乘负 2。[size]先不管负号，3 乘 2，长度是 6。[t1]一个负号，转到左边；[t2]又一个负号，转回右边。[res]答案，正 6。',
        draw(s) {
          const th = s.num(0);
          const { n, bar, dots, labs } = ruler(s, th, s.num(1));
          s.at(0);
          n.show(0.3);
          s.group(bar, dots, labs).show(0.3);
          s.at('one', 0.2);
          th.to(PI, 1.3);
          const a = s.tex('\\times(-1)', [220, 110], { size: 72, c: 'gold' });
          a.pop();
          s.at('again');
          const b = s.tex('\\times(-1)', [220, 210], { size: 72, c: 'gold' });
          b.pop();
          s.wait(0.6);
          th.to(2 * PI, 1.5);
          s.at('back', 0.4).group(dots).pulse(0.8, { by: 1.6, gap: 0.05 });
          s.at('eq');
          const e = s.tex('(-1)\\times(-1)=\\orange{1}', [640, 560], { size: 76 });
          e.write(1);
          s.at('ex', -0.3);
          n.hide(0.3);
          s.group(bar, dots, labs, a, b, e).hide(0.3);
          s.at('ex');
          const m = s.numline({ x: [-8, 8], at: [288, Oy, 704], step: 1, size: 27 });
          m.show(0.4);
          const f = s.tex('(\\p{m}{-}\\p{x}{3})\\times(\\p{n}{-}\\p{y}{2})', [1070, 105], { size: 58 });
          f.show();
          const len = s.num(3);
          const w = s.num(0);
          const tip = () => [640 + 44 * len.v * Math.cos(w.v), Oy - 44 * len.v * Math.sin(w.v)];
          const arr = s.arrow([640, Oy], tip, { c: 'gold', w: 10 });
          s.at('size');
          f.part('x').color('gold');
          f.part('y').color('gold');
          arr.draw(0.5);
          s.wait(0.9);
          len.to(6, 1);
          const half = (part, name, to, y, d) => {
            s.at(name);
            f.part(part).color('pink');
            f.part(part).pulse(0.8, { by: 2 });
            w.to(to, d);
            s.arc([640, Oy], 268, to === PI ? 0 : -PI, to === PI ? -PI : -2 * PI, { c: 'pink', w: 6 }).draw(d);
            s.label(to === PI ? '第 1 次' : '第 2 次', [640, y], { size: 36, c: 'pink' }).show(0.4, { delay: 0.4 });
          };
          half('m', 't1', PI, 118, 1.2);
          half('n', 't2', 2 * PI, 592, 1.2);
          s.at('res', 0.1);
          s.dot([640 + 264, Oy], { c: 'orange', r: 17 }).pop();
          s.tex('=\\orange{6}', [1070, 200], { size: 84 }).pop();
        },
      },
      {
        title: '数一数负号',
        say: '好几个数连乘，只要数负号。[k1]一个，转到左边，是负的；[k2]两个，回到右边，是正的；[k3]三个，又去了左边；[k4]四个，又回来。[rule]奇数个负号，积是负的；偶数个负号，积是正的。[q]那么，这两个式子的结果一样吗？',
        draw(s) {
          const k = s.num(0, { min: 0, max: 7, step: 1, label: '负号的个数', fmt: (v) => `${Math.round(v)} 个` });
          const O = [400, 350];
          const r = (t) => 128 + 14 * t;
          const at = (t) => [O[0] + r(t) * Math.cos(t * PI), O[1] - r(t) * Math.sin(t * PI)];
          const base = s.line([120, O[1]], [680, O[1]], { c: 'dim', w: 4 });
          const N = s.label('负', [82, O[1]], { size: 52, c: 'blue' });
          const P = s.label('正', [722, O[1]], { size: 52, c: 'orange' });
          const o = s.dot(O, { c: 'ink', r: 10 });
          s.at(0).group(base, N, P, o).show(0.5);
          const trail = s.path(() => range(161).map((i) => at((k.v * i) / 160)), { c: 'pink', w: 4 });
          const arm = s.line(O, () => at(k.v), { c: 'gold', w: 9 });
          const me = s.dot(() => at(k.v), { c: 'gold', r: 16 });
          s.at(0.3).group(trail, arm, me).show(0.4);
          const chips = s.custom((ctx, { c }) => {
            const m = Math.round(k.v);
            ctx.lineCap = 'round';
            for (let i = 0; i < m; i++) {
              const x = 1000 + (i % 4 - (Math.min(4, m - 4 * Math.floor(i / 4)) - 1) / 2) * 88;
              const y = 150 + Math.floor(i / 4) * 88;
              ctx.beginPath();
              ctx.arc(x, y, 34, 0, 7);
              ctx.fillStyle = c('pink', 0.25);
              ctx.fill();
              ctx.strokeStyle = c('pink');
              ctx.lineWidth = 3;
              ctx.stroke();
              ctx.lineWidth = 7;
              ctx.beginPath();
              ctx.moveTo(x - 15, y);
              ctx.lineTo(x + 15, y);
              ctx.stroke();
            }
          });
          chips.show(0.3);
          const res = s.label(() => {
            const m = Math.round(k.v);
            return m % 2 ? `${m} 个负号，$\\blue{\\text{得负}}$` : `${m} 个负号，$\\orange{\\text{得正}}$`;
          }, [1000, 345], { size: 48 });
          res.show(0.4);
          for (const [i, name] of ['k1', 'k2', 'k3', 'k4'].entries()) {
            s.at(name, -0.1);
            k.to(i + 1, 1);
          }
          s.at('rule');
          k.to(5, 0.9);
          N.pulse(0.9, { by: 1.6, delay: 0.7 });
          s.at('rule', 2.7);
          k.to(6, 0.9);
          P.pulse(0.9, { by: 1.6, delay: 0.7 });
          s.at('q');
          s.tex('(-2)^2\\qquad{-2^2}', [1000, 500], { size: 72 }).pop();
        },
        ask: { q: '$(-2)^2$ 和 $-2^2$，结果一样吗？', options: ['一样，都是 4', '一样，都是 $-4$', '不一样'], answer: 2, why: '关键看负号算不算在“平方”里面。数一数，两个式子里各有几个负号参加了运算。' },
      },
      {
        title: '谁先动手',
        say: '[p1]有括号，是负 2 整个去乘自己。[in]两个负号，[go1]转一次，再转一次，落在 4。[p2]没有括号，平方只管 2：[sq]先算出 4，负号最后才动手，[go2]只转一次，落在负 4。[diff]差别只在一处：平方的时候，负号有没有一起进去。',
        draw(s) {
          const row = (y) => {
            const n = s.numline({ x: [-5, 5], at: [500, y, 680], step: 1, nums: false });
            const nums = [-4, -2, 0, 2, 4].map((v) => n.label(`$${v}$`, [v + Math.sign(v) * (Math.abs(v) > 3 ? 0.42 : 0), -32], { size: 32, c: 'dim' }));
            const w = s.num(0);
            const X = 840;
            const pos = (t) => [X + 272 * Math.cos(t), y - 92 * Math.sin(t)];
            const trail = s.path(() => range(97).map((i) => pos((w.v * i) / 96)), { c: 'pink', w: 5 });
            const me = s.dot(() => pos(w.v), { c: 'gold', r: 16 });
            return { n, nums, w, trail, me };
          };
          const A = row(195);
          s.at('p1');
          A.n.draw(0.6);
          s.group(A.nums).show(0.4, { delay: 0.4 });
          const f1 = s.tex('(\\p{b}{-2})^2', [190, 130], { size: 82 });
          f1.pop();
          s.at('p1', 0.8);
          f1.part('b').color('pink');
          f1.part('b').pulse(0.9, { by: 1.3 });
          s.at('in');
          s.tex('=(\\pink{-}2)\\times(\\pink{-}2)', [225, 245], { size: 52 }).write(0.9);
          s.at('go1', -0.3).group(A.trail, A.me).show(0.3);
          s.at('go1');
          A.w.to(PI, 0.9);
          s.wait(1.1);
          A.w.to(2 * PI, 0.9);
          s.at('go1', 2.3);
          s.tex('\\orange{4}', [1190, 120], { size: 84 }).pop();
          const B = row(480);
          s.at('p2');
          B.n.draw(0.6);
          s.group(B.nums).show(0.4, { delay: 0.4 });
          const f2 = s.tex('-\\p{b}{2}^2', [190, 420], { size: 82 });
          f2.pop();
          s.at('p2', 1.4);
          f2.part('b').color('gold');
          f2.part('b').pulse(0.9, { by: 1.4 });
          s.at('sq');
          s.tex('=\\pink{-}(2\\times2)', [205, 535], { size: 52 }).write(0.9);
          B.me.pop(0.4, { delay: 0.3 });
          s.at('go2', -0.2);
          B.trail.show(0.1);
          B.w.to(PI, 1.1);
          s.at('go2', 1.2);
          s.tex('\\blue{-4}', [490, 405], { size: 84 }).pop();
          s.at('diff', 0.3);
          f1.part('b').pulse(1, { by: 1.35 });
          s.wait(1.6);
          f2.part('b').pulse(1, { by: 1.5 });
        },
      },
      {
        title: '规律不断',
        say: '要是还不放心，看这一排。负 3 [c3]乘 3，乘 2，乘 1，乘 0：[step]乘数每少 1，积就多 3。[go]照这个台阶接着上：[m1]乘负 1，得 3；[m2]乘负 2，得 6。[so]规律不想断，负负就只能得正。[film]倒着走，再倒着放，当然是往前。',
        draw(s) {
          const y0 = 350;
          const U = 25;
          const X = (i) => 190 + i * 180;
          const bars = range(6).map((i) => {
            const v = -9 + 3 * i;
            const h = s.num(0);
            const c = v < 0 ? 'blue' : 'orange';
            const b = v ? s.rect(X(i) - 42, () => y0 - Math.max(0, h.v) * U, 84, () => Math.abs(h.v) * U, { c, fill: 0.5, w: 3 }) : s.line([X(i) - 42, y0], [X(i) + 42, y0], { c: 'ink', w: 8 });
            const t = s.tex(`-3\\times${i > 3 ? `(${3 - i})` : 3 - i}`, [X(i), 80], { size: 33 });
            const l = s.tex(String(v), [X(i) + (v ? 0 : 24), v < 0 ? y0 - 32 : y0 + 36], { size: 52, c: v < 0 ? 'blue' : v ? 'orange' : 'ink' });
            return { v, h, go: () => {
              t.show(0.3);
              b.show(0.2);
              h.to(v, 0.7);
              l.show(0.4, { delay: 0.4 });
            } };
          });
          const axis = s.line([120, y0], [1160, y0], { c: 'dim', w: 3 });
          s.at(0);
          axis.draw(0.6);
          s.at('c3', -0.2);
          s.stagger(range(4), 0.55, (i) => bars[i].go());
          const end = (i) => y0 - (-9 + 3 * i) * U;
          const step = (i) => {
            const c = i < 3 ? 'gold' : 'pink';
            s.path([[X(i) + 50, end(i)], [X(i) + 85, end(i)], [X(i) + 85, end(i + 1)], [X(i + 1) - 50, end(i + 1)]], { c, w: 5 }).draw(0.5);
            s.label('$+3$', [X(i) + 85 + (i < 3 ? 44 : -42), (end(i) + end(i + 1)) / 2 + (i < 3 ? 22 : -20)], { size: 36, c }).show(0.4, { delay: 0.2 });
          };
          s.at('step');
          s.stagger(range(3), 0.5, step);
          s.at('m1', -0.4);
          step(3);
          s.wait(0.4);
          bars[4].go();
          s.at('m2', -0.4);
          step(4);
          s.wait(0.4);
          bars[5].go();
          s.at('go', 0.2);
          axis.signal(1, { c: 'gold' });
          s.at('so', 0.6);
          s.label('负负得正', [950, 545], { size: 76, c: 'orange' }).pop();
          s.at('film');
          const x = s.num(300);
          const man = s.icon('🚶', () => [x.v, 548 - 6 * Math.abs(Math.sin(x.v / 14))], { size: 120, flip: true });
          x.set(590);
          man.show(0.3);
          x.to(735, 2, { ease: 'lin' });
        },
      },
    ],
  };
};
