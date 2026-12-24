// 数的认识（0～20）
// 核心画面：小鸭子一只一只住进 2×5 的篮子，满十只就是一筐；11 是一筐再多一只
export default ({ PI, range, clamp }) => {
  const DUCK = '🐥';
  // 直接在画布上画一只小鸭子
  const duck = (ctx, x, y, size, a) => {
    if (a <= 0.01) return;
    ctx.globalAlpha = a;
    ctx.fillStyle = '#fff';
    ctx.font = `${size}px "PingFang SC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(DUCK, x, y);
  };

  return {
    scenes: [
      {
        title: '小鸭子过桥',
        say: '傍晚，小鸭子排着队，过桥回家。[c1]一只，[c2]两只，[c3]三只……[mom]鸭妈妈心里直打鼓：[q]会不会少了一只？光用眼睛看，看不准。[way]得数一数。',
        draw(s) {
          const road = (x) => 430 - (x > 90 && x < 650 ? 95 * Math.sin((PI * (x - 90)) / 560) : 0);
          // 河水
          const water = s.custom((ctx, { t, c }) => {
            for (let k = 0; k < 4; k++) {
              ctx.strokeStyle = c('blue', 0.55 - k * 0.1);
              ctx.lineWidth = 4;
              ctx.beginPath();
              for (let x = 130; x <= 610; x += 8) {
                const y = 500 + k * 32 + 6 * Math.sin(x / 26 + t * 1.6 + k);
                if (x === 130) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
              }
              ctx.stroke();
            }
          });
          const deck = s.path(range(0, 1281, 10).map((x) => [x, road(x) + 44]), { c: 'orange', w: 9 });
          const rails = s.group(range(150, 620, 60).map((x) => s.line([x, road(x) + 48], [x, 474], { c: 'orange', w: 4, a: 0.6, glow: 0 })));
          s.at(0).group(water, deck, rails).show(0.4);
          const q = s.num(420);
          const at = (i) => () => {
            const x = q.v - i * 98;
            return [x, road(x) + 12 - Math.abs(Math.sin(x / 17)) * 9];
          };
          const mom = s.icon('🦆', () => [q.v + 130, road(q.v + 130) - 6], { size: 128, flip: true });
          const kids = range(7).map((i) => s.icon(DUCK, at(i), { size: 78, flip: true }));
          s.group(mom, kids).show(0.3);
          s.at(0.1);
          q.to(1010, s.marks.mom + 0.6, { ease: 'lin' });
          const tags = [1, 2, 3].map((n, i) => s.label(String(n), () => [at(i)()[0], at(i)()[1] - 74], { size: 54, c: 'gold', weight: 700 }));
          s.at('c1');
          tags[0].pop(0.4);
          s.at('c2');
          tags[1].pop(0.4);
          s.at('c3');
          tags[2].pop(0.4);
          s.at('mom', 0.4);
          mom.pulse(0.8, { by: 1.5 });
          s.group(tags).hide(0.4);
          s.at('q');
          const ask = s.label('少了一只？', [1090, 250], { size: 54, c: 'pink', weight: 700 });
          ask.pop(0.5);
          s.group(kids).pulse(0.6, { gap: 0.16, by: 1.4 });
          s.at('way');
          ask.set('数一数！', 0.3, { c: 'gold' }).pulse(0.8, { by: 1.2, delay: 0.2 });
        },
      },
      {
        title: '点一个，说一个',
        say: '数数的诀窍是：点一个，说一个。[n1]1，[n2]2，[n3]3，[n4]4，[n5]5，[n6]6，[n7]7。[last]最后说到 7，就是一共 7 只。[rev]倒过来，从尾巴往头上数呢？[same]还是 7 只。[bad]可要是手太快，跳过了一只，[less]就会少数一只。',
        draw(s) {
          const X = (i) => 640 + (i - 3) * 156;
          const kids = range(7).map((i) => s.icon(DUCK, [X(i), 320], { size: 112 }));
          s.at(0).group(kids).pop(0.4, { gap: 0.06 });
          const hand = s.icon('👆', [X(0), 452], { size: 84 });
          s.at('n1', -0.7);
          hand.show(0.3);
          const digits = (list, c) => list.map((n, i) => (n ? s.label(String(n), [X(i), 196], { size: 72, c, weight: 700 }) : null));
          const go = digits([1, 2, 3, 4, 5, 6, 7], 'gold');
          ['n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7'].forEach((m, i) => {
            s.at(m, -0.15);
            hand.to([X(i), 452], 0.22);
            go[i].pop(0.35, { delay: 0.12 });
            kids[i].pulse(0.4, { by: 1.35, delay: 0.12 });
          });
          s.at('last');
          go[6].pulse(0.9, { by: 1.5 });
          const sum = s.label('一共 **7** 只', [640, 566], { size: 56, c: 'gold' });
          sum.pop();
          s.at('rev').group(go, sum).hide(0.3);
          const back = digits([7, 6, 5, 4, 3, 2, 1], 'blue');
          s.at('rev', 0.4);
          const step = Math.max(0.2, (s.span('rev', 'same') - 0.6) / 7);
          s.stagger(range(7), step, (k) => {
            const i = 6 - k;
            hand.to([X(i), 452], step * 0.8);
            back[i].pop(0.3, { delay: step * 0.4 });
          });
          s.at('same');
          const sum2 = s.label('还是 **7** 只', [640, 566], { size: 56, c: 'blue' });
          sum2.pop();
          s.at('bad').group(back, sum2).hide(0.3);
          const wrong = digits([1, 2, 3, 0, 4, 5, 6], 'dim');
          s.at('bad', 0.3);
          hand.to([X(0), 452], 0.25);
          const hop = [0, 1, 2, 4, 5, 6];
          const gap = Math.max(0.18, (s.span('bad', 'less') - 0.4) / 6);
          s.stagger(hop, gap, (i) => {
            hand.to([X(i), 452], gap * 0.7);
            wrong[i].pop(0.3, { delay: gap * 0.4 });
          });
          s.at('less');
          const miss = s.circle([X(3), 320], 74, { c: 'red', w: 6 });
          miss.draw(0.5);
          miss.pulse(0.8, { by: 1.8, delay: 0.5 });
          s.label('漏了它！', [X(3), 196], { size: 44, c: 'red', weight: 700 }).pop(0.4, { delay: 0.3 });
        },
      },
      {
        title: '哪一队多',
        say: '两队小鸭子来比人数。[top]上面这队站得松，队伍好长好长。[bot]下面这队挤得紧，队伍短短的。[q]不许数，猜一猜，哪一队的鸭子多？',
        draw(s) {
          const row = (n, y, gap, c) => ({ kids: range(n).map((i) => s.icon(DUCK, [150 + i * gap, y], { size: 86 })), bar: s.line([110, y + 66], [150 + (n - 1) * gap + 40, y + 66], { c, w: 6 }) });
          const A = row(6, 200, 192, 'blue');
          const B = row(8, 440, 82, 'gold');
          s.at(0.1).group(A.kids).pop(0.4, { gap: 0.1 });
          s.at(0.5).group(B.kids).pop(0.4, { gap: 0.08 });
          s.at('top');
          A.bar.draw(1.2);
          s.group(A.kids).pulse(0.5, { gap: 0.12, by: 1.4 });
          s.at('bot');
          B.bar.draw(0.8);
          s.group(B.kids).pulse(0.5, { gap: 0.08, by: 1.4 });
          s.at('q');
          s.label('?', [1130, 440], { size: 130, c: 'pink', weight: 700 }).pop();
        },
        ask: { q: '上面队伍长，下面队伍短，哪一队的鸭子多？', options: ['上面多，它的队伍更长', '下面多', '一样多'], answer: 1, why: '队伍长，可能只是站得松。想比多少，不能看长短，让它们一只对一只站好就清楚了。' },
      },
      {
        title: '一只对一只',
        say: '别看长短。让它们[pair]一只对着一只，站整齐。[left]看，下面多出来两只，没有伙伴！[six]上面是 6 只，[eight]下面是 8 只，[gt]8 比 6 大。这个符号像一张嘴，[mouth]总是朝着大的那个数。',
        draw(s) {
          const go = s.num(0);
          const X = (i, gap) => 150 + i * (gap + (140 - gap) * go.v);
          const A = range(6).map((i) => s.icon(DUCK, () => [X(i, 192), 150], { size: 86 }));
          const B = range(8).map((i) => s.icon(DUCK, () => [X(i, 82), 350], { size: 86 }));
          s.at(0).group(A, B).show(0.3);
          s.at('pair');
          go.to(1, 1.2);
          s.wait(1);
          s.group(range(6).map((i) => s.line([150 + i * 140, 204], [150 + i * 140, 296], { c: 'green', w: 5 }))).draw(0.3, { gap: 0.1 });
          s.at('left');
          const box = s.rect(150 + 6 * 140 - 66, 284, 272, 132, { c: 'gold', w: 5, dash: true });
          box.draw(0.6);
          s.group(B.slice(6)).pulse(0.8, { by: 1.6 });
          s.at('six').label('6 只', [170, 64], { size: 56, c: 'blue' }).pop();
          s.at('eight');
          s.label('8 只', [170, 446], { size: 56, c: 'gold' }).pop();
          s.at('gt');
          const eq = s.tex('\\gold{8}\\;\\p{m}{>}\\;\\blue{6}', [560, 540], { size: 120 });
          eq.pop();
          s.at('mouth');
          eq.part('m').color('pink');
          eq.part('m').pulse(1, { by: 1.6 });
        },
      },
      {
        title: '满十只，装一筐',
        say: '鸭子越来越多，怎么数才清楚？[box]拿个篮子来，两排，一排 5 格，[fill]一格住一只。[ten]10 只，正好装满一筐！[more]又来了一只，住不下啦。[eleven]一筐，再加一只，就是十一。看这个 11：[d1]左边的 1，是一筐；[d2]右边的 1，是一只。',
        draw(s) {
          const U = 124;
          const L = 90;
          const T = 190;
          const box = s.cells([L, T], 5, 2, { u: U, gap: 10, c: 'gold', fill: 0.14, w: 4 });
          const home = (i) => (i < 10 ? [L + U * ((i % 5) + 0.5), T + U * (Math.floor(i / 5) + 0.5)] : [L + 5 * U + 94, T + 1.5 * U]);
          const kids = s.swarm(11, { shape: 'text', r: 42, text: () => DUCK, layout: (i) => [140 + (i % 10) * 110 + (i % 3) * 8, 560 + (i % 2) * 34 - 16] });
          s.at(0.1);
          kids.fadeOnly(10, 0, 0);
          kids.show(0.4);
          s.at('box');
          box.draw(0.9);
          s.at('fill');
          kids.arrange(home, 0.7, { only: (i) => i < 10, gap: (s.span('fill', 'ten') - 0.5) / 10 });
          s.at('ten');
          box.pulse(0.9, { by: 1.12 });
          const one = s.label('一筐 = 10 只', [L + 2.5 * U, 128], { size: 46, c: 'gold' });
          one.pop();
          s.at('more');
          kids.fadeOnly(10, 1, 0.3);
          kids.arrange(home, 1, { only: 10 });
          s.at('eleven');
          const n = s.tex('\\p{a}{1}\\p{b}{1}', [1040, 310], { size: 220 });
          n.pop();
          s.at('d1');
          n.part('a').color('gold');
          n.part('a').pulse(0.9);
          box.pulse(0.9, { by: 1.12 });
          s.label('一筐', [985, 480], { size: 40, c: 'gold' }).show();
          s.at('d2');
          n.part('b').color('blue');
          n.part('b').pulse(0.9);
          s.circle(home(10), 60, { c: 'blue', w: 5 }).draw(0.5);
          s.label('一只', [1095, 480], { size: 40, c: 'blue' }).show();
        },
      },
      {
        title: '十几和二十',
        say: '接着来：[k12]一筐加两只，十二；[k14]一筐加 4 只，十四；[k19]一筐加 9 只，十九。[k20]再来一只，第二筐也满了！[two]两筐，就是二十。[zero]右边写 0，意思是：没有零散的鸭子。',
        draw(s) {
          const n = s.num(11, { min: 0, max: 20, step: 1, label: '鸭子', fmt: (v) => `${Math.round(v)} 只` });
          const U = 104;
          const T = 110;
          const Ls = [90, 670];
          const R = () => Math.round(n.v);
          const boxes = Ls.map((x) => s.cells([x, T], 5, 2, { u: U, gap: 10, c: 'faint', fill: 0.1, w: 4 }));
          const full = Ls.map((x, k) => s.custom((ctx, { c }) => {
            if (n.v < (k + 1) * 10 - 0.02) return;
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 7;
            ctx.beginPath();
            ctx.roundRect(x - 8, T - 8, 5 * U + 16, 2 * U + 16, 18);
            ctx.stroke();
          }));
          const kids = s.custom((ctx, { a }) => {
            for (let i = 0; i < 20; i++) {
              const j = i % 10;
              duck(ctx, Ls[Math.floor(i / 10)] + U * ((j % 5) + 0.5), T + U * (Math.floor(j / 5) + 0.5), 74, a * clamp(n.v - i));
            }
          });
          s.at(0).group(boxes, full, kids).show(0.4);
          const num = s.tex(() => (R() < 10 ? `\\blue{${R()}}` : `\\gold{${Math.floor(R() / 10)}}\\blue{${R() % 10}}`), [430, 490], { size: 190 });
          num.show();
          const words = s.label(() => `${Math.floor(R() / 10)} 筐，零散 ${R() % 10} 只`, [860, 490], { size: 54 });
          words.show();
          s.at('k12');
          n.to(12, 0.6);
          s.at('k14');
          n.to(14, 0.9);
          s.at('k19');
          n.to(19, 1.4);
          s.at('k20');
          n.to(20, 0.6);
          s.at('two').group(boxes).pulse(0.9, { by: 1.12, gap: 0.3 });
          s.at('zero');
          num.pulse(1, { by: 1.2 });
          words.pulse(1, { by: 1.12, delay: 0.3 });
        },
      },
      {
        title: '一只都没有',
        say: '天黑了，池塘里还剩 3 只。[g1]走一只，剩两只；[g2]再走一只，剩一只；[g3]最后一只也走了。[none]一只都没有，也有个数来说它，[z]就是 0。[line]排队的时候，它站在 1 的前面，是起点。[ok]现在鸭妈妈放心了：从头点到尾，最后说的那个数，就是答案。',
        draw(s) {
          const pond = s.poly(range(48).map((i) => [450 + 330 * Math.cos((i / 48) * 2 * PI), 290 + 120 * Math.sin((i / 48) * 2 * PI)]), { c: 'blue', w: 5, fill: 0.18 });
          s.at(0);
          pond.show(0.4);
          const kids = range(3).map((i) => s.icon(DUCK, [280 + i * 170, 270 + (i % 2) * 24], { size: 104, flip: true }));
          s.group(kids).show(0.4);
          let n = s.label('3', [980, 290], { size: 220, c: 'gold', weight: 700 });
          n.show();
          const leave = (k, to) => {
            kids[k].to([1500, 150], 1.4, { ease: 'in' });
            n = n.set(String(to), 0.35);
          };
          s.at('g1');
          leave(2, 2);
          s.at('g2');
          leave(1, 1);
          s.at('g3');
          kids[0].to([1500, 150], 1.4, { ease: 'in' });
          n = n.set('?', 0.35, { c: 'pink' });
          s.at('none');
          pond.pulse(1, { by: 1.6 });
          s.at('z');
          n = n.set('0', 0.35, { c: 'pink' });
          n.pulse(1, { by: 1.2, delay: 0.3 });
          const line = s.numline({ x: [0, 10], at: [130, 540, 1020], step: 1, size: 40 });
          s.at('line', -0.4).group(line.axis).draw(0.9);
          s.at('line', 0.5);
          const me = line.dot(0, { c: 'pink', r: 16 });
          me.pop();
          me.pulse(0.9, { by: 1.6, delay: 0.5 });
          s.at('ok').group(pond, n).hide(0.4);
          const row = range(7).map((i) => s.icon(DUCK, [130 + (i + 1) * 102, 440], { size: 84 }));
          s.at('ok', 0.4).group(row).pop(0.35, { gap: 0.2 });
          const w = s.label('一共 **7** 只', [640, 250], { size: 84, c: 'gold' });
          s.at('ok', 2.2);
          w.pop();
          const seven = line.dot(7, { c: 'gold', r: 16 });
          seven.pop();
        },
      },
    ],
  };
};
