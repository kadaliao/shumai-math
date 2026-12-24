// 除法与余数
// 核心画面：像发牌一样一轮一轮地发糖；剩下的够一轮就接着发，所以余数一定比人数小
export default ({ PI, range, lerp, clamp }) => {
  const CANDY = '🍬';
  const PX = (k) => 150 + k * 170; // 第 k 个小朋友站的位置
  const RY = (r, d = 74) => 452 - r * d; // 第 r 轮的糖有多高
  const kids = (s) => range(4).map((k) => s.person([PX(k), 628], { h: 124, c: ['blue', 'green', 'orange', 'violet'][k] }));
  const candy = (ctx, x, y, size, a) => {
    if (a <= 0.01) return;
    ctx.globalAlpha = a;
    ctx.fillStyle = '#fff';
    ctx.font = `${size}px "PingFang SC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(CANDY, x, y);
  };
  const hill = (i) => [130 + (i % 7) * 95, 60 + Math.floor(i / 7) * 70];

  return {
    scenes: [
      {
        title: '谁也不许多',
        say: '14 颗糖，分给 4 个小朋友，谁也不许多，谁也不许少。[deal]那就学发牌，一轮一轮地发。[r1]第一轮，一人一颗。[r2]第二轮，一人一颗。[r3]第三轮，一人一颗。[left]咦，手里还剩两颗。[q]这两颗，怎么办？',
        draw(s) {
          const ps = kids(s);
          s.at(0).group(ps).show(0.4, { gap: 0.1 });
          const sw = s.swarm(14, { shape: 'text', r: 30, text: () => CANDY, layout: hill });
          s.at(0.2);
          sw.pour(1.2);
          s.at('deal').group(ps).pulse(0.6, { gap: 0.15, by: 1.25 });
          ['r1', 'r2', 'r3'].forEach((m, r) => {
            s.at(m);
            for (let k = 0; k < 4; k++) sw.arrange(() => [PX(k), RY(r)], 0.55, { only: r * 4 + k, delay: k * 0.22 });
            const t = s.label(`第 ${r + 1} 轮`, [900, RY(r)], { size: 44, c: 'dim' });
            t.show(0.3);
          });
          s.at('left');
          sw.arrange((i) => [880 + (i - 12) * 110, 130], 0.7, { only: (i) => i >= 12 });
          const ring = s.circle([935, 130], 118, { c: 'pink', w: 5 });
          ring.draw(0.7, { delay: 0.5 });
          s.at('q');
          s.label('?', [1130, 130], { size: 130, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '每人 3 颗了，还剩两颗。怎么办才公平？', options: ['给前面两个人，一人一颗', '先剩着，不够再发一轮'], answer: 1, why: '再发一轮要 4 颗，现在只有两颗。发给谁，另外的人都会吃亏，所以只能剩着。' },
      },
      {
        title: '写成算式',
        say: '把刚才的事写下来：[eq]14 除以 4，[three]每人 3 颗，[two]还剩两颗。[name]剩下的这个数，就叫余数。[back]倒回去检查：4 个人，每人 3 颗，[twelve]是 12 颗；[plus]再加上剩的两颗，正好 14，一颗不差。',
        draw(s) {
          const ps = kids(s);
          const sw = s.swarm(14, { shape: 'text', r: 30, text: () => CANDY, layout: (i) => (i < 12 ? [PX(i % 4), RY(Math.floor(i / 4))] : [340 + (i - 12) * 130, 130]) });
          s.at(0).group(ps, sw).show(0.4);
          const eq = s.tex('\\p{a}{14}\\div\\p{b}{4}=\\p{q}{3}\\cdots\\cdots\\p{r}{2}', [985, 190], { size: 58 });
          eq.part('q').hidden();
          eq.part('r').hidden();
          s.at('eq');
          eq.show(0.5);
          s.at('three');
          eq.part('q').show(0.3);
          eq.part('q').color('gold', 0.1);
          eq.part('q').pulse(0.8, { by: 1.6 });
          const col = s.rect(PX(0) - 48, RY(2) - 44, 96, 3 * 74 + 14, { c: 'gold', w: 5 });
          col.draw(0.6);
          s.at('two');
          eq.part('r').show(0.3);
          eq.part('r').color('pink', 0.1);
          eq.part('r').pulse(0.8, { by: 1.6 });
          const ring = s.rect(290, 86, 230, 92, { c: 'pink', w: 5 });
          ring.draw(0.6);
          s.at('name');
          s.label('余数', [1190, 268], { size: 46, c: 'pink' }).pop();
          s.at('back');
          col.hide(0.3);
          const all = s.rect(PX(0) - 56, RY(2) - 50, 3 * 170 + 112, 3 * 74 + 26, { c: 'gold', w: 5 });
          s.at('twelve', -0.4);
          all.draw(0.8);
          const chk = s.tex('4\\times\\gold{3}\\p{p}{{}+\\pink{2}=14}', [1000, 430], { size: 60 });
          chk.part('p').hidden();
          s.at('twelve');
          chk.show(0.4);
          s.at('plus');
          chk.part('p').show(0.4);
          ring.pulse(0.8, { by: 1.8 });
        },
      },
      {
        title: '余数长不大',
        say: '糖再多几颗呢？[n15]15 颗，剩 3 颗。[n16]16 颗，剩 4 颗？[go]等等，4 颗够再发一轮，[zero]一颗也不剩了。[n17]17 颗，剩一颗；[n18]18 颗，剩两颗；[n19]剩 3 颗；[n20]又够一轮，又发掉了。[rule]所以分给 4 个人，余数怎么也到不了 4。',
        draw(s) {
          const n = s.num(14, { min: 0, max: 24, step: 1, label: '糖的颗数', fmt: (v) => `${Math.round(v)} 颗` });
          const D = 58;
          const ps = kids(s);
          s.at(0).group(ps).show(0.3);
          const N = () => Math.floor(n.v + 0.5001);
          const trick = () => N() % 4 === 0 && N() > 0 && n.v < N() - 0.05; // 刚凑够 4 颗，还没发下去
          const tray = s.rect(118, 36, 574, 86, { c: 'pink', w: 4, fill: 0.08 });
          s.custom((ctx, { a }) => {
            for (let i = 0; i < 24; i++) {
              const last = Math.floor(i / 4) * 4 + 4; // 这一轮凑满的时候
              const show = clamp((n.v - i) * 2.2);
              const q = clamp((n.v - (last - 0.45)) / 0.45);
              const e = q * q * (3 - 2 * q);
              const from = [180 + (i % 4) * 150, 80];
              const to = [PX(i % 4), RY(Math.floor(i / 4), D)];
              candy(ctx, lerp(from[0], to[0], e), lerp(from[1], to[1], e), 54, a * show);
            }
          }).show(0.3);
          tray.show(0.3);
          s.label('剩下的', [775, 80], { size: 40, c: 'pink' }).show();
          const eq = s.tex(() => {
            const q = trick() ? N() / 4 - 1 : Math.floor(N() / 4);
            const r = N() - 4 * q;
            return `${N()}\\div4=\\gold{${q}}${r ? `\\cdots\\cdots${trick() ? '\\red' : '\\pink'}{${r}}` : ''}`;
          }, [985, 230], { size: 58 });
          eq.show();
          const no = s.label('还能再发一轮！', [985, 340], { size: 48, c: 'red', weight: 700 });
          s.at('n15');
          n.to(15, 0.5);
          s.at('n16');
          n.to(15.5, 0.5);
          s.at('go');
          no.pop();
          n.to(16, 1.4, { delay: 0.6 });
          s.at('zero', 0.6);
          no.hide(0.3);
          s.at('n17');
          n.to(17, 0.5);
          s.at('n18');
          n.to(18, 0.5);
          s.at('n19');
          n.to(19, 0.5);
          s.at('n20');
          n.to(20, 1.2);
          s.at('rule', 0.2);
          const r = s.group([1, 2, 3].map((v, i) => s.label(String(v), [850 + i * 90, 440], { size: 84, c: 'pink', font: 'serif' })), s.label('4', [1130, 440], { size: 84, c: 'faint', font: 'serif' }));
          r.pop(0.4, { gap: 0.2 });
          s.line([1090, 480], [1170, 400], { c: 'red', w: 7 }).draw(0.4, { delay: 1 });
          s.label('余数比 4 小', [985, 550], { size: 50, c: 'pink' }).show(0.4, { delay: 1.2 });
        },
      },
      {
        title: '横着看一看',
        say: '还是这 14 颗糖。刚才竖着看，是分给 4 个人。[row]现在横着看：每 4 颗装一袋，[bag]装满 3 袋，还剩两颗。[same]分给 4 个人，还是 4 颗装一袋，算式是同一个。[kou]数大了不想一颗颗发，就用口诀：[k1]4 乘几最接近 14，又不超过它？[k2]三四十二，所以是 3。',
        draw(s) {
          const ps = kids(s);
          const sw = s.swarm(14, { shape: 'text', r: 30, text: () => CANDY, layout: (i) => (i < 12 ? [PX(i % 4), RY(Math.floor(i / 4))] : [340 + (i - 12) * 130, 130]) });
          const cols = range(4).map((k) => s.rect(PX(k) - 46, RY(2) - 44, 92, 3 * 74 + 14, { c: 'gold', w: 4 }));
          s.at(0).group(ps, sw).show(0.4);
          s.at(0.8).group(cols).draw(0.5, { gap: 0.2 });
          s.at('row').group(cols, ps).hide(0.4);
          const rows = range(3).map((r) => s.rect(PX(0) - 60, RY(r) - 35, 3 * 170 + 120, 70, { c: 'green', w: 5 }));
          s.at('row', 0.4).group(rows).draw(0.7, { gap: 0.45 });
          s.at('bag');
          const tags = range(3).map((r) => s.label(`${r + 1} 袋`, [800, RY(r)], { size: 44, c: 'green' }));
          s.group(tags).pop(0.4, { gap: 0.25 });
          sw.pulse(0.5, { by: 1.1, delay: 1 });
          s.at('same');
          const eq = s.tex('14\\div4=3\\cdots\\cdots\\pink{2}', [1010, 130], { size: 54 });
          eq.write(1);
          s.at('kou').group(rows, tags).dim(0.35);
          const T = ['4\\times2=8', '4\\times3=12', '4\\times4=16'].map((x, i) => s.tex(x, [1030, 290 + i * 92], { size: 62, c: 'dim' }));
          s.at('k1').group(T).show(0.4, { gap: 0.4 });
          s.at('k2');
          T[1].color('gold');
          T[1].pulse(0.9, { by: 1.25 });
          T[2].color('red');
          s.label('超过 14 了', [1030, 550], { size: 38, c: 'red' }).show();
        },
        ask: { q: '22 个人去划船，每条船坐 4 人。$22\\div4$ 得 5 余 2。要租几条船？', options: ['5 条，余数不用管', '6 条'], answer: 1, why: '坐满 5 条船，还有两个人站在岸上，他们也要坐船。' },
      },
      {
        title: '剩下的怎么办',
        say: '看，22 个人上船，[fill]坐满了 5 条，岸上还有两个人。[last]总不能让他们游过去吧？[six]再来一条船，一共 6 条。[shop]可换成买本子呢？22 元，一本 4 元，[five]能买 5 本，[rest]剩两元，不够再买一本，那就只有 5 本。[think]算完余数，还要想想它是谁。',
        draw(s) {
          const B = (b) => [250 + (b % 3) * 390, 190 + Math.floor(b / 3) * 190];
          const boat = (b) => s.poly(() => {
            const [x, y] = B(b);
            return [[x - 150, y + 24], [x + 150, y + 24], [x + 112, y + 84], [x - 112, y + 84]];
          }, { c: 'orange', w: 5, fill: 0.25 });
          const boats = range(6).map(boat);
          const people = s.swarm(22, { r: 19, c: 'blue', layout: (i) => [130 + i * 48.5, 560] });
          s.at(0).group(boats.slice(0, 5)).show(0.4, { gap: 0.08 });
          s.at(0.2);
          people.show(0.4);
          const seat = (i) => {
            const [x, y] = B(Math.floor(i / 4));
            return [x - 96 + (i % 4) * 64, y - 4];
          };
          s.at('fill', -0.6);
          people.arrange(seat, 0.6, { only: (i) => i < 20, gap: 0.07 });
          s.at('last');
          people.paintOnly((i) => i >= 20, 'pink', 0.3);
          const ring = s.rect(1066, 520, 130, 80, { c: 'pink', w: 5 });
          ring.draw(0.5);
          s.at('six');
          boats[5].color('pink', 0);
          boats[5].show(0.4);
          ring.hide(0.3);
          people.arrange(seat, 0.8, { only: (i) => i >= 20, delay: 0.3 });
          const l1 = s.label('22 人，要 **6** 条船', [640, 556], { size: 54 });
          l1.show(0.4, { delay: 0.9 });
          s.at('shop').group(boats, people, l1).hide(0.4);
          const coins = s.swarm(22, { r: 16, c: 'gold', layout: (i) => [130 + i * 48.5, 130] });
          s.at('shop', 0.3);
          coins.show(0.4);
          const books = range(5).map((b) => s.icon('📒', [170 + b * 210, 300], { size: 110 }));
          s.at('five', -0.8).group(books).pop(0.4, { gap: 0.18 });
          coins.arrange((i) => [170 + Math.floor(i / 4) * 210 - 57 + (i % 4) * 38, 410], 0.6, { only: (i) => i < 20, gap: 0.05 });
          s.at('rest');
          coins.arrange((i) => [1140 + (i - 20) * 42, 410], 0.4, { only: (i) => i >= 20 });
          coins.paintOnly((i) => i >= 20, 'pink', 0.3);
          const l2 = s.label('22 元，只买到 **5** 本', [640, 556], { size: 54 });
          l2.show(0.4, { delay: 0.5 });
          s.at('think');
          l2.pulse(0.9, { by: 1.12 });
        },
      },
      {
        title: '没人来领糖',
        say: '最后问一个怪问题：5 颗糖，分给 0 个人，[z]每人几颗？[no]根本没有人来领，一轮也发不出去。所以 0 不能做除数。[fin]记住发糖的样子：[deal]一轮，一轮，再一轮，[stop]剩下的不够一轮了，就停手。',
        draw(s) {
          const five = s.swarm(5, { shape: 'text', r: 40, text: () => CANDY, layout: (i) => [400 + i * 120, 200] });
          s.at(0);
          five.pop(0.4);
          const ghosts = range(3).map((k) => s.circle([460 + k * 180, 420], 60, { c: 'faint', w: 4, a: 0.7 }));
          s.at(0.5).group(ghosts).draw(0.5, { gap: 0.15 });
          s.at('z');
          const e = s.tex('5\\div0', [640, 570], { size: 90 });
          e.pop();
          s.group(ghosts).hide(0.5, { gap: 0.2, delay: 0.3 });
          s.at('no');
          s.wait(1.2);
          const x = s.line([540, 610], [740, 530], { c: 'red', w: 8 });
          x.draw(0.4);
          s.at('fin', -0.2).group(five, e, x).hide(0.4);
          s.at('fin').group(kids(s)).show(0.4);
          const sw = s.swarm(14, { shape: 'text', r: 30, text: () => CANDY, layout: hill });
          sw.show(0.4);
          s.at('deal');
          const gap = Math.max(0.35, s.span('deal', 'stop') / 3);
          s.stagger([0, 1, 2], gap, (r) => {
            for (let k = 0; k < 4; k++) sw.arrange(() => [PX(k), RY(r)], 0.5, { only: r * 4 + k, delay: k * 0.08 });
          });
          s.at('stop', 0.3);
          sw.arrange((i) => [980 + (i - 12) * 120, 200], 0.7, { only: (i) => i >= 12 });
          s.label('余 2，停！', [1040, 330], { size: 60, c: 'pink', weight: 700 }).pop(0.5, { delay: 0.5 });
        },
      },
    ],
  };
};
