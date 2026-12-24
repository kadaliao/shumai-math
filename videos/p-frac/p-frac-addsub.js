// 分数加减法
// 核心画面：六边形蛋糕的一半和三分之一拼在一起说不出名字，都换成六分之一的小三角，一数就是 5 个
export default ({ PI, range }) => {
  const v = (c, R, k, n = 6, t0 = 0) => [c[0] + R * Math.cos(t0 + (k * 2 * PI) / n), c[1] + R * Math.sin(t0 + (k * 2 * PI) / n)];
  /** 正 n 边形从中心切成 n 个三角形，这是从第 a 个到第 b 个（不含）连成的一块 */
  const wedge = (c, R, a, b, n = 6, t0 = 0) => [c, ...range(a, b + 1).map((k) => v(c, R, k, n, t0))];
  const ring = (c, R, n = 6, t0 = 0) => range(n).map((k) => v(c, R, k, n, t0));
  const mid = (c, R, k, n = 6, t0 = 0, q = 0.62) => [c[0] + R * q * Math.cos(t0 + ((k + 0.5) * 2 * PI) / n), c[1] + R * q * Math.sin(t0 + ((k + 0.5) * 2 * PI) / n)];
  const F = (a, b) => `\\frac{${a}}{${b}}`;
  const HALF = [3, 6];
  const THIRD = [0, 2];

  return {
    scenes: [
      {
        title: '越加越少',
        say: '一块六边形的蛋糕，小明先吃了[a]一半，又吃了[b]三分之一。一共吃了多少？[add]他这样算：上面加上面，下面加下面，得{$\\frac25$|五分之二}。[odd]等等！{$\\frac25$|五分之二}比一半还少。明明又多吃了一块，[why]怎么越加越少了？',
        draw(s) {
          const A = [330, 225];
          const B = [950, 225];
          const R = 165;
          s.at(0).group(s.poly(ring(A, R), { c: 'dim', w: 3, fill: 0.08 }), s.poly(ring(B, R), { c: 'dim', w: 3, fill: 0.08 })).show(0.5);
          s.at('a');
          const h = s.poly(wedge(A, R, ...HALF), { c: 'gold', fill: 0.5 });
          h.pop();
          const lh = s.label(`$${F(1, 2)}$`, [A[0], 155], { size: 56 });
          lh.show(0.4, { delay: 0.3 });
          s.at('b');
          const t = s.poly(wedge(B, R, ...THIRD), { c: 'blue', fill: 0.5 });
          t.pop();
          s.label(`$${F(1, 3)}$`, [B[0] + 48, 312], { size: 56 }).show(0.4, { delay: 0.3 });
          s.at('add');
          const f = s.tex(`\\p{h}{\\gold{${F(1, 2)}}}+\\p{t}{\\blue{${F(1, 3)}}}=\\p{w}{\\red{${F('1+1', '2+3')}}}`, [560, 520], { size: 78 });
          f.write(1.6);
          s.wait(2.4);
          const r = s.tex(`=\\red{${F(2, 5)}}`, [920, 520], { size: 78 });
          r.show();
          s.at('odd', 0.6);
          s.tex(`\\red{${F(2, 5)}}<\\gold{${F(1, 2)}}`, [640, 225], { size: 84 }).pop();
          h.pulse(0.9, { by: 2, delay: 0.5 });
          s.at('why');
          t.pulse(0.9, { by: 2 });
          s.label('?!', [640, 370], { size: 80, c: 'red', weight: 700 }).pop();
        },
        ask: { q: '把这两块拼到一起，大概有多大？', options: ['不到半块', '比半块多不少，但不满一块', '正好一整块'], answer: 1, why: '已经有半块了，再添一块，肯定比半块多。下面就把它们拼起来看。' },
      },
      {
        title: '2 块什么',
        say: '把它们[join]拼到一起，占了这么大一片。[name]可它叫几分之几呢？一个大块，一个小块，数起来是 2 块，[two]可到底是 2 块什么？[cm]就好比 1 米加 1 厘米，你不能说得 2。[size]块的大小不一样，个数就不能直接加。',
        draw(s) {
          const C = [360, 315];
          const R = 250;
          const out = s.poly(ring(C, R), { c: 'dim', w: 3, fill: 0.08 });
          const h = s.poly(wedge(C, R, ...HALF), { c: 'gold', fill: 0.5 });
          const t = s.poly(wedge(C, R, ...THIRD), { c: 'blue', fill: 0.5 });
          s.at(0).group(out, h).show(0.5);
          t.move([560, -60], 0);
          t.show(0.5);
          s.at('join');
          t.move([0, 0], 1.3);
          s.at('name', 0.3);
          s.label('?', [360, 315], { size: 130, c: 'ink', weight: 700 }).pop();
          s.at('two', -2.2);
          const l1 = s.label(`1 个 $\\gold{${F(1, 2)}}$`, [900, 110], { size: 54 });
          const l2 = s.label(`1 个 $\\blue{${F(1, 3)}}$`, [900, 215], { size: 54 });
          s.group(l1, l2).show(0.4, { gap: 0.4 });
          s.at('two');
          const q = s.label('2 个……什么？', [900, 330], { size: 58, c: 'red' });
          q.pop();
          s.at('cm');
          s.line([700, 480], [1180, 480], { c: 'gold', w: 14 }).draw(0.6);
          s.label('1 米', [940, 440], { size: 38, c: 'gold' }).show();
          s.line([700, 550], [704.8, 550], { c: 'blue', w: 14 }).pop(0.3, { delay: 0.8 });
          s.label('1 厘米', [740, 550], { size: 38, c: 'blue', dir: 'right', gap: 0 }).show(0.4, { delay: 0.8 });
          s.at('size');
          h.pulse(0.8, { by: 2 });
          t.pulse(0.8, { by: 2, delay: 0.7 });
        },
      },
      {
        title: '换成小三角',
        say: '那就换成一样大的小块。把整块蛋糕[cut]切成 6 个小三角，每个都是{$\\frac16$|六分之一}。[h]一半，正好是 3 个；[t]三分之一，正好是 2 个。[count]这下可以数了：1、2、3、4、5。[ans]5 个{$\\frac16$|六分之一}，就是{$\\frac56$|六分之五}，[gap]再来一个小三角，就满了。',
        draw(s) {
          const C = [360, 315];
          const R = 250;
          s.at(0);
          s.poly(ring(C, R), { c: 'dim', w: 3, fill: 0.08 }).show(0.3);
          const h = s.poly(wedge(C, R, ...HALF), { c: 'gold', fill: 0.5 });
          const t = s.poly(wedge(C, R, ...THIRD), { c: 'blue', fill: 0.5 });
          s.group(h, t).show(0.3);
          s.at('cut');
          const cuts = range(3).map((k) => s.line(v(C, R, k), v(C, R, k + 3), { c: 'green', w: 6 }));
          s.group(cuts).draw(0.5, { gap: 0.35 });
          const order = [3, 4, 5, 0, 1, 2];
          const tri = order.map((k, i) => s.poly(wedge(C, R, k, k + 1), { c: i < 3 ? 'gold' : i < 5 ? 'blue' : 'green', w: 5, fill: 0.25 }));
          const e = s.tex(`\\p{h}{\\gold{${F(1, 2)}}}+\\p{t}{\\blue{${F(1, 3)}}}`, [940, 130], { size: 84 });
          s.at('h', -0.2);
          e.show();
          s.at('h', 0.4);
          s.group(tri.slice(0, 3)).show(0.2, { gap: 0.25 });
          s.group(tri.slice(0, 3)).pulse(0.5, { by: 1.7, gap: 0.25 });
          const e1 = s.tex(`=\\gold{${F(3, 6)}}`, [815, 310], { size: 84 });
          e1.show(0.4, { delay: 0.7 });
          s.at('t', 0.4);
          s.group(tri.slice(3, 5)).show(0.2, { gap: 0.25 });
          s.group(tri.slice(3, 5)).pulse(0.5, { by: 1.7, gap: 0.25 });
          const e2 = s.tex(`+\\,\\blue{${F(2, 6)}}`, [1000, 310], { size: 84 });
          e2.show(0.4, { delay: 0.7 });
          s.at('count', 1.35);
          s.stagger(order.slice(0, 5), 0.33, (k, i) => {
            s.label(String(i + 1), mid(C, R, k), { size: 66, weight: 700 }).pop(0.35);
            tri[i].pulse(0.4, { by: 1.8 });
          });
          s.at('ans');
          const e3 = s.tex(`=${F('5', '6')}`, [850, 500], { size: 110 });
          e3.pop();
          s.at('gap');
          tri[5].draw(0.8);
          tri[5].pulse(0.7, { by: 1.8, delay: 0.9 });
        },
      },
      {
        title: '分母不加',
        say: '分母一样，就是块一样大，直接数个数就行。{$\\frac58$|八分之五}[b2]加上{$\\frac28$|八分之二}，得{$\\frac78$|八分之七}。[name]这个 8，只是小块的名字，不参加计算。[b7]要是加{$\\frac78$|八分之七}呢？5 个加 7 个，一共 12 个，[over]满了一整块，还多 4 个。[r]也就是{$1\\frac12$|一又二分之一}。',
        draw(s) {
          const R = 185;
          const n = s.num(0, { min: 1, max: 8, step: 1, label: '再加几块', fmt: (x) => `${Math.round(x)} 块` });
          const N = () => Math.round(n.v);
          const t0 = -PI / 2;
          const cs = [[390, 235], [890, 235]];
          const tris = range(16).map((i) => s.poly(wedge(cs[Math.floor(i / 8)], R, i % 8, (i % 8) + 1, 8, t0), { c: 'faint', w: 2.5, fill: 0.06, glow: 0 }));
          s.at(0).group(tris.slice(0, 8)).show(0.4);
          const lit = range(13).map((i) => s.poly(() => {
            const on = i < 5 + N();
            const w = wedge(cs[Math.floor(i / 8)], R, i % 8, (i % 8) + 1, 8, t0);
            return on ? w : w.map(() => w[0]);
          }, { c: i < 5 ? 'gold' : 'blue', w: 4, fill: 0.5 }));
          s.at(0.4).group(lit).show(0.3, { gap: 0.08 });
          const f = s.tex(() => `\\gold{${F(5, 8)}}+\\blue{${F(N(), 8)}}=${F(5 + N(), 8)}`, [480, 530], { size: 84 });
          s.at('b2');
          f.show();
          n.to(1, 0);
          n.to(2, 0, { delay: 0.5 });
          s.at('name');
          const nm = s.label('8：小块的名字', [890, 235], { size: 52, c: 'green' });
          nm.show();
          s.at('b7', -0.2);
          nm.hide(0.3);
          s.at('b7', 0.3);
          s.group(tris.slice(8)).show(0.4);
          s.stagger(range(3, 8), 0.32, (k) => n.to(k, 0));
          s.at('r');
          const mix = s.tex(() => {
            const T = 5 + N();
            if (T < 8) return '<1';
            if (T === 8) return '=1';
            const d = T === 12 ? 4 : T % 2 ? 1 : 2; // 约分
            return `=1${F((T - 8) / d, 8 / d)}`;
          }, [850, 530], { size: 88 });
          mix.pop();
          s.at('over');
          s.label(() => (5 + N() >= 8 ? '满一整块' : '还没满'), cs[0], { size: 44, bg: true }).show();
        },
      },
      {
        title: '减法也一样',
        say: '减法呢，道理一样。{$\\frac12$|二分之一}减去{$\\frac13$|三分之一}，[put]把三分之一盖到一半上面。[left]露出来的这一角，正好是一个小三角。[eq]3 个{$\\frac16$|六分之一}，拿走 2 个，还剩 1 个，就是{$\\frac16$|六分之一}。',
        draw(s) {
          const C = [350, 330];
          const R = 250;
          s.at(0);
          s.poly(ring(C, R), { c: 'dim', w: 3, fill: 0.05 }).show(0.4);
          const h = s.poly(wedge(C, R, ...HALF), { c: 'gold', fill: 0.4 });
          h.show(0.4);
          const t = s.poly(wedge(C, R, ...THIRD), { c: 'blue', fill: 0.75, w: 5 });
          t.move([480, -90], 0);
          t.show(0.4);
          s.at('put');
          t.turn(PI, 1.3, { about: C });
          t.move([0, 0], 1.3);
          s.at('left');
          const one = s.poly(wedge(C, R, 5, 6), { c: 'pink', fill: 0.55, w: 6 });
          one.draw(0.7);
          one.pulse(0.8, { by: 1.8, delay: 0.7 });
          s.at('eq');
          const cuts = [4, 5].map((k) => s.line(C, v(C, R, k), { c: 'green', w: 5 }));
          s.group(cuts).draw(0.4, { gap: 0.2 });
          const f1 = s.tex(`\\gold{${F(1, 2)}}-\\blue{${F(1, 3)}}`, [900, 160], { size: 84 });
          f1.show();
          const f2 = s.tex(`=\\gold{${F(3, 6)}}-\\blue{${F(2, 6)}}`, [900, 325], { size: 84 });
          f2.show(0.5, { delay: 1 });
          const f3 = s.tex(`=\\pink{${F(1, 6)}}`, [900, 500], { size: 100 });
          f3.pop(0.5, { delay: 3.2 });
        },
      },
      {
        title: '不够就借',
        say: '再来个难的：{$3\\frac14$|三又四分之一}减{$1\\frac12$|一又二分之一}。[need]先换成一样的小块，{$\\frac12$|二分之一}就是 2 个{$\\frac14$|四分之一}。[short]可零头只有 1 个，不够拿！[borrow]那就拆开一整块，变成 4 个小块，现在有 5 个。[take]拿走 2 个，再拿走一整块，[rest]还剩{$1\\frac34$|一又四分之三}。',
        draw(s) {
          const U = 84;
          const y = 130;
          const xs = [110, 380, 650];
          const whole = xs.map((x, i) => s.rect(x, y, 2 * U, 2 * U, { c: 'gold', fill: 0.45, w: 4 }));
          const part = (x, yy) => s.rect(x, yy, U, U, { c: 'gold', fill: 0.45, w: 4 });
          const bit = part(950, y + U);
          const f = s.tex(`3${F(1, 4)}-1${F(1, 2)}`, [640, 480], { size: 88 });
          s.at(0).group(whole, bit).pop(0.5, { gap: 0.12 });
          s.at(0.8);
          f.show();
          s.at('need', 0.6);
          const f2 = f.set(`$3${F(1, 4)}-1\\green{${F(2, 4)}}$`);
          s.at('short');
          bit.pulse(0.8, { by: 2.4 });
          const no = s.label('不够！', [1010, 355], { size: 48, c: 'red' });
          no.show();
          s.at('borrow');
          no.hide(0.3);
          const four = range(4).map((i) => part(xs[2] + (i % 2) * U, y + Math.floor(i / 2) * U));
          whole[2].hide(0.2);
          s.group(four).show(0.2);
          s.wait(0.6);
          // 四块挪到零头旁边，摆成一排：一共 5 块
          four.forEach((p, i) => p.move([720 + i * 96 - (xs[2] + (i % 2) * U), i < 2 ? U : 0], 0.9));
          bit.move([720 + 4 * 96 - 950, 0], 0.9);
          s.wait(1.2);
          const f3 = f2.set(`$2${F(5, 4)}-1\\green{${F(2, 4)}}$`);
          s.at('take');
          const away = (p, d) => {
            p.color('red', 0.3);
            p.hide(0.6, { delay: 0.5 + d });
          };
          away(bit, 0);
          away(four[3], 0.15);
          away(whole[1], 1.1);
          s.at('rest');
          f3.set(`$3${F(1, 4)}-1${F(1, 2)}=1${F(3, 4)}$`, 0.5).pulse(0.9, { by: 1.12, delay: 0.5 });
        },
      },
      {
        title: '先切再数',
        say: '再看小明那道题。[wrong]分母不一样，就是块不一样大，先别急着加。[cut]切成一样大的小块，[count]再数一数有几个。[fin]他吃掉的，是{$\\frac56$|六分之五}块。',
        draw(s) {
          const C = [370, 315];
          const R = 250;
          s.at(0);
          s.poly(ring(C, R), { c: 'dim', w: 3, fill: 0.06 }).show(0.3);
          const h = s.poly(wedge(C, R, ...HALF), { c: 'gold', fill: 0.5 });
          const t = s.poly(wedge(C, R, ...THIRD), { c: 'blue', fill: 0.5 });
          s.group(h, t).show(0.3);
          const w = s.tex(`\\gold{${F(1, 2)}}+\\blue{${F(1, 3)}}=\\red{${F(2, 5)}}`, [930, 210], { size: 88 });
          s.at(0.3);
          w.show();
          s.at('wrong');
          s.line([1068, 290], [1146, 135], { c: 'red', w: 7 }).draw(0.4);
          s.at('cut');
          const order = [3, 4, 5, 0, 1];
          s.group(range(3).map((k) => s.line(v(C, R, k), v(C, R, k + 3), { c: 'green', w: 6 }))).draw(0.4, { gap: 0.2 });
          s.at('count');
          s.stagger(order, 0.24, (k, i) => s.label(String(i + 1), mid(C, R, k), { size: 66, weight: 700 }).pop(0.35));
          s.at('fin');
          const g = s.tex(`${F(1, 2)}+${F(1, 3)}=\\green{${F(5, 6)}}`, [930, 440], { size: 100 });
          g.pop();
          g.pulse(0.8, { by: 1.1, delay: 0.7 });
        },
      },
    ],
  };
};
