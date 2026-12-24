// 分数的意义
export default ({ PI, range, lerp }) => {
  const quarter = (s, c, r, k, o) => s.sector(c, r, -PI / 2 + (k * PI) / 2, -PI / 2 + ((k + 1) * PI) / 2, o);
  const out = (k, d) => [d * Math.cos(-PI / 4 + (k * PI) / 2), d * Math.sin(-PI / 4 + (k * PI) / 2)];

  return {
    scenes: [
      {
        title: '半个月饼',
        say: '一个月饼，[cut]兄弟俩平分，每人得到多少？你会数 0、1、2、3，[line]可是半个月饼，[gap]比 0 多，又比 1 少。[none]它到底是哪个数呢？',
        draw(s) {
          const c = [640, 200];
          const a = s.sector(c, 125, PI / 2, PI * 1.5, { c: 'gold' });
          const b = s.sector(c, 125, -PI / 2, PI / 2, { c: 'gold' });
          s.at(0).group(a, b).pop(0.6);
          s.at('cut');
          a.move([-170, 0], 1);
          b.move([170, 0], 1);
          s.wait(0.6).group(s.label('哥哥', [410, 370], { c: 'dim' }), s.label('弟弟', [870, 370], { c: 'dim' })).show();
          const n = s.numline({ x: [0, 3], at: [260, 510, 760], step: 1, size: 32 });
          s.at('line').group(n.axis).draw(1.2);
          s.at('gap');
          const seg = n.interval(0, 1, { c: 'pink', open: 'lr' });
          seg.draw(0.8);
          s.at('none');
          const q = n.label('?', [0.5, 56], { size: 64, c: 'pink', weight: 700 });
          q.pop(0.5);
          s.wait(0.5);
          q.pulse(0.8);
        },
        ask: { q: '在 0 和 1 之间，还有没有别的数？', options: ['没有，0 后面就是 1', '有，而且有很多很多'], answer: 1, why: '数数的时候 0 后面是 1，但它们中间并不是空的。我们马上把这些数造出来。' },
      },
      {
        title: '平均分',
        say: '把月饼[cut]平均切成四块，块块一样大。[one]拿走一块，就是{$\\frac14$|四分之一}。[three]拿走三块，就是{$\\frac34$|四分之三}。[bot]下面的 4 叫分母，告诉你一共分成几份；[top]上面的 3 叫分子，告诉你拿了几份。',
        draw(s) {
          const c = [380, 325];
          const ps = range(4).map((k) => quarter(s, c, 210, k, { c: 'dim', fill: 0.18 }));
          s.at(0).group(ps).pop(0.6);
          s.at('cut');
          ps.forEach((p, k) => p.move(out(k, 16), 0.7));
          s.at('one');
          ps[0].fill('gold', 0.4);
          ps[0].move(out(0, 46), 0.6);
          const f1 = s.tex('\\frac{\\p{n}{1}}{\\p{m}{4}}', [810, 325], { size: 130 });
          f1.show(0.5);
          s.at('three');
          s.stagger([1, 2], 0.4, (k) => {
            ps[k].fill('gold', 0.4);
            ps[k].move(out(k, 46), 0.6);
          });
          const f2 = s.tex('\\frac{\\p{t}{3}}{\\p{m}{4}}', [810, 325], { size: 130 });
          s.at('three', 0.4);
          f1.become(f2, 0.8);
          s.at('bot');
          f2.part('m').color('blue');
          f2.part('m').pulse();
          s.label('分母：一共分成几份', [890, 415], { c: 'blue', dir: 'right', size: 32 }).show();
          s.stagger(ps, 0.22, (p) => p.pulse(0.6, { by: 2.2 }));
          s.at('top');
          f2.part('t').color('gold');
          f2.part('t').pulse();
          s.label('分子：拿了几份', [890, 235], { c: 'gold', dir: 'right', size: 32 }).show();
          s.stagger(ps.slice(0, 3), 0.25, (p) => p.pulse(0.6, { by: 2.2 }));
        },
      },
      {
        title: '一定要平均',
        say: '要是[bad]随手一刀，切成一大一小呢？[no]小的这块，可不能叫{$\\frac12$|二分之一}。[fair]把刀挪到正中间，两块一样大，[yes]这才是{$\\frac12$|二分之一}。',
        draw(s) {
          const c = [640, 300];
          const R = 200;
          const th = s.num(0.85);
          const piece = (from, to, o) => s.poly(() => range(49).map((i) => {
            const t = lerp(from(), to(), i / 48);
            return [c[0] + R * Math.cos(t), c[1] + R * Math.sin(t)];
          }), { w: 3, fill: 0.3, ...o });
          const small = piece(() => -th.v, () => th.v, { c: 'pink' });
          const big = piece(() => th.v, () => 2 * PI - th.v, { c: 'dim', fill: 0.18 });
          s.at(0).group(small, big).pop(0.6);
          s.at('bad');
          const knife = s.line(() => [c[0] + R * Math.cos(th.v), 60], () => [c[0] + R * Math.cos(th.v), 545], { c: 'ink', w: 3, dash: true });
          knife.draw(0.7);
          s.wait(0.5);
          small.move([60, 0], 0.5);
          s.at('no');
          const no = s.label('不是 $\\frac12$', [1010, 300], { size: 46, c: 'red' });
          no.show();
          small.pulse(0.8, { by: 2 });
          s.at('fair');
          no.hide(0.3);
          th.to(PI / 2, 1.2);
          s.at('yes');
          s.group(small, big).fill('gold', 0.5);
          s.group(s.label('$\\frac12$', [560, 300], { size: 54 }), s.label('$\\frac12$', [780, 300], { size: 54 })).show();
        },
      },
      {
        title: '是谁的四分之一',
        say: '被分的不一定是一个东西。[box]一盒 12 颗糖，平均分成四份，[q]一份有 3 颗，所以这盒糖的{$\\frac14$|四分之一}是 3 颗。[eight]要是盒子里只有 8 颗，{$\\frac14$|四分之一}就变成 2 颗了。[who]同样是{$\\frac14$|四分之一}，先要问清楚：是谁的？',
        draw(s) {
          const at = (per) => (i) => {
            const g = i % 4;
            const j = Math.floor(i / 4);
            return [295 + g * 230, 290 + (j - (per - 1) / 2) * 62];
          };
          const boxes = range(4).map((g) => s.panel(200 + g * 230, 165, 190, 250, { c: 'dim' }));
          const candy = s.swarm(12, { r: 20, c: 'pink', layout: (i) => [430 + (i % 6) * 84, 250 + Math.floor(i / 6) * 84] });
          s.at(0.2);
          candy.pour(1.1);
          s.at('box').group(boxes).show(0.4, { gap: 0.1 });
          candy.arrange(at(3), 0.8, { gap: 0.09 });
          s.at('q');
          candy.paintOnly((i) => i % 4 === 0, 'gold', 0.4);
          const a = s.label('12 颗的 $\\frac14$ 是 **3 颗**', [640, 520], { size: 42 });
          a.show();
          s.at('eight');
          candy.fadeOnly((i) => i >= 8, 0, 0.5);
          candy.arrange(at(2), 0.8, { delay: 0.4 });
          s.wait(0.6);
          const b = a.set('8 颗的 $\\frac14$ 是 **2 颗**');
          s.at('who');
          b.set('先问清楚：谁的 $\\frac14$？', 0.4, { c: 'gold' }).pulse(0.8, { by: 1.12, delay: 0.4 });
        },
        ask: { q: '同一块巧克力，$\\frac13$ 和 $\\frac15$，哪一份更大？', options: ['$\\frac13$ 更大', '$\\frac15$ 更大，因为 5 比 3 大'], answer: 0, why: '分母是“分成几份”。分的份数越多，每一份就越小。' },
      },
      {
        title: '越分越小',
        say: '拿一整条巧克力。[two]分成两份，一份这么长；[three]分成三份，一份就短了；[more]四份、五份，越分越短。[so]所以分子都是 1 的时候，分母越大，分数反而越小。',
        draw(s) {
          const X = 300;
          const L = 820;
          const row = (n, i) => {
            const y = 60 + i * 104;
            const cells = range(n).map((k) => s.rect(X + (k * L) / n, y, L / n, 72, { c: k ? 'faint' : 'gold', fill: k ? 0.08 : 0.45, w: 2.5, glow: 0 }));
            return { cells, lab: s.label(n === 1 ? '1' : `$\\frac1${n}$`, [230, y + 36], { size: 44, c: n === 1 ? 'dim' : 'gold' }) };
          };
          const rows = range(1, 6).map(row);
          const show = (r) => {
            s.group(r.cells).show(0.4, { gap: 0.05 });
            r.lab.show();
          };
          s.at(0.2);
          show(rows[0]);
          s.at('two');
          show(rows[1]);
          s.at('three');
          show(rows[2]);
          s.at('more');
          show(rows[3]);
          s.wait(0.7);
          show(rows[4]);
          s.at('so');
          const tip = s.path(range(2, 6).map((n, i) => [X + L / n, 60 + (i + 1) * 104 + 36]), { c: 'pink', w: 5 });
          tip.draw(1.6);
          tip.signal(1.2, { delay: 1.6 });
        },
      },
      {
        title: '走过 1',
        say: '现在回到数轴。把 0 到 1 [split]平均分成四段，一步走{$\\frac14$|四分之一}。[w1]一步，两步，三步，到了{$\\frac34$|四分之三}。[w4]第四步，正好是 1。[w5]别停，接着走三步，一共 7 个{$\\frac14$|四分之一}，就是{$\\frac74$|四分之七}，也可以写成{$1\\frac34$|一又四分之三}。[full]原来整数之间，挤满了分数。',
        draw(s) {
          const n = s.numline({ x: [0, 2], at: [140, 440, 980], step: 1, size: 40 });
          s.at(0).group(n.axis).draw(0.8);
          const ticks = [1, 2, 3, 5, 6, 7].map((k) => n.line([k / 4, -12], [k / 4, 12], { c: 'blue', w: 4 }));
          s.at('split').group(ticks).draw(0.3, { gap: 0.1 });
          const at = s.num(0);
          const me = n.dot(() => [at.v, 0], { r: 15, c: 'gold' });
          s.at('split', 0.5);
          me.pop();
          const pies = [0, 1].map((j) => range(4).map((k) => quarter(s, [385 + j * 490, 185], 125, k, { c: 'faint', fill: 0.08, w: 2.5, glow: 0 })));
          s.at('split').group(pies.flat()).show(0.5);
          const hop = (k, name) => {
            const q = pies[k > 4 ? 1 : 0][(k - 1) % 4];
            q.fill(k > 4 ? 'pink' : 'gold', 0.4);
            q.pulse(0.5, { by: 1.8 });
            const j = n.jump((k - 1) / 4, k / 4, { c: k > 4 ? 'pink' : 'gold', h: 52, head: 14 });
            j.draw(0.35);
            at.to(k / 4, 0.4);
            if (name) n.label(name, [k / 4, -78], { size: 46, c: k > 4 ? 'pink' : 'gold' }).show(0.4, { delay: 0.3 });
          };
          s.at('w1');
          s.stagger([1, 2, 3], 0.62, (k) => hop(k, k === 3 && '$\\frac34$'));
          s.at('w4');
          hop(4);
          s.at('w5');
          s.stagger([5, 6, 7], 0.55, (k) => hop(k, k === 7 && '$\\frac74=1\\frac34$'));
          s.at('full');
          const many = range(1, 40).flatMap((k) => (k % 5 ? [n.line([k / 20, -7], [k / 20, 7], { c: 'violet', w: 2, glow: 0 })] : []));
          s.group(many).show(0.3, { gap: 0.03 });
        },
      },
      {
        title: '三块饼，四个人',
        say: '最后一个难题：3 块饼，平均分给 4 个人，每人多少？[cut]把每块饼都切成四份，[give]每人从每块饼里拿一份。[get]拿到手的，是三个{$\\frac14$|四分之一}，合起来就是{$\\frac34$|四分之三}块。[eq]所以，3 除以 4，等于{$\\frac34$|四分之三}。[fin]整数除不尽的地方，分数都能说清楚。',
        draw(s) {
          const cs = ['gold', 'pink', 'blue', 'green'];
          const from = (j) => [370 + j * 270, 165];
          const to = (k) => [250 + k * 260, 440];
          const go = range(4).map(() => s.num(0));
          const pieces = range(3).flatMap((j) => range(4).map((k) => {
            const spin = -PI / 2 + ((j - k) * PI) / 2; // 飞过去时转到第 j 个位置
            const c = () => [lerp(from(j)[0], to(k)[0], go[k].v), lerp(from(j)[1], to(k)[1], go[k].v)];
            const a0 = () => -PI / 2 + (k * PI) / 2 + go[k].v * (spin + PI / 2);
            const p = s.sector(c, () => lerp(108, 92, go[k].v), a0, () => a0() + PI / 2, { c: 'dim', fill: 0.2 });
            p.who = k;
            return p;
          }));
          s.at(0).group(pieces).show(0.5);
          s.at('cut');
          s.stagger(range(4), 0.25, (k) => pieces.filter((p) => p.who === k).forEach((p) => p.fill(cs[k], 0.4)));
          s.at('give');
          s.stagger(range(4), 0.45, (k) => go[k].to(1, 1.1));
          s.at('get');
          const labs = range(4).map((k) => s.label('$\\frac34$', [to(k)[0], 585], { size: 40, c: cs[k] }));
          s.group(labs).show(0.4, { gap: 0.15 });
          s.at('eq');
          const f = s.tex('3\\div4=\\frac34', [640, 170], { size: 84 });
          f.write(1);
          s.at('fin');
          f.pulse(0.9, { by: 1.12 });
        },
      },
    ],
  };
};
