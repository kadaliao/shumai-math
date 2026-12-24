// 比与比例
// 核心画面：小照片和大照片角对角摆进一个框，剩下两块空地一样大，这就是外项积等于内项积
export default ({ PI, range, lerp }) => {
  /** 一张照片：左下角 at，宽 w、高 h（像素，可以变），画面跟着一起被拉伸 */
  const photo = (s, at, w, h) =>
    s.custom((ctx, { a }) => {
      const [x, y] = at;
      const [W, H] = [w(), h()];
      ctx.translate(x, y - H);
      ctx.scale(W / 120, H / 80);
      const box = (c, ...r) => {
        ctx.fillStyle = c;
        ctx.fillRect(...r);
      };
      const disc = (c, cx, cy, r, ry = r) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, ry, 0, 0, 7);
        ctx.fill();
      };
      ctx.globalAlpha *= a;
      box('#24406e', 0, 0, 120, 80);
      disc('#ffd35c', 102, 16, 8);
      ctx.fillStyle = '#1f6b58';
      ctx.beginPath();
      ctx.moveTo(0, 62);
      ctx.quadraticCurveTo(35, 46, 70, 62);
      ctx.quadraticCurveTo(95, 52, 120, 60);
      ctx.lineTo(120, 80);
      ctx.lineTo(0, 80);
      ctx.fill();
      disc('#ffcf9a', 52, 42, 22); // 脸
      ctx.fillStyle = '#5b3a29';
      ctx.beginPath();
      ctx.arc(52, 40, 23, PI * 1.05, PI * 1.95);
      ctx.fill();
      disc('#33251f', 44, 41, 2.6);
      disc('#33251f', 60, 41, 2.6);
      ctx.strokeStyle = '#b5433f';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(52, 47, 9, PI * 0.15, PI * 0.85);
      ctx.stroke();
      ctx.strokeStyle = '#eceeff';
      ctx.lineWidth = 1.6;
      ctx.strokeRect(0, 0, 120, 80);
    });

  return {
    scenes: [
      {
        title: '哪杯更甜',
        say: '来尝两杯糖水。[a]第一杯，1 勺糖，兑 4 勺水。[b]第二杯，2 勺糖，兑 8 勺水。[q]第二杯的糖多了一倍，会不会更甜？[think]先别急着回答，水也多了呀。',
        draw(s) {
          const cup = (x, sugar) => {
            const lv = s.num(0);
            const bk = s.beaker({ at: [x, 590], w: 240, h: 350, level: lv, c: 'blue', strength: 0.35 });
            const cubes = s.swarm(sugar, { shape: 'square', r: 24, c: 'pink', layout: (i) => [x + (i - (sugar - 1) / 2) * 64, 130] });
            const drops = s.swarm(sugar * 4, { shape: 'text', r: 26, text: () => '💧', layout: (i) => [x + ((i % 4) - 1.5) * 58, 40 + Math.floor(i / 4) * 56] });
            return { lv, bk, cubes, drops, x, sugar };
          };
          const A = cup(350, 1);
          const B = cup(930, 2);
          s.at(0).group(A.bk, B.bk).show(0.5);
          const pour = (c, m) => {
            s.at(m, 0.8);
            c.cubes.pop(0.4);
            c.cubes.arrange((i) => [c.x + (i - (c.sugar - 1) / 2) * 64, 560], 0.7, { delay: 0.7, ease: 'in' });
            s.wait(1.6);
            c.drops.show(0.3);
            c.drops.arrange((i) => [c.x + ((i % 4) - 1.5) * 50, 540], 0.6, { delay: 0.4, gap: 0.05, ease: 'in' });
            c.drops.fadeOnly(null, 0, 0.2, { delay: 0.95, gap: 0.05 });
            c.lv.to((c.sugar * 5) / 14, 1, { delay: 0.8 });
          };
          pour(A, 'a');
          pour(B, 'b');
          const t = [s.label('1 勺糖，4 勺水', [350, 180], { size: 46 }), s.label('2 勺糖，8 勺水', [930, 180], { size: 46 })];
          s.at('a', 3.2);
          t[0].show();
          s.at('b', 3.4);
          t[1].show();
          s.at('q', 0.4);
          B.cubes.pulse(0.9, { by: 1.35 });
          s.at('think');
          s.label('?', [640, 400], { size: 130, c: 'gold', weight: 700 }).pop();
          B.bk.pulse(0.9, { by: 1.1, delay: 0.8 });
        },
        ask: { q: '哪一杯更甜？', options: ['第二杯，糖多', '一样甜', '第一杯，水少'], answer: 1, why: '糖多了一倍，水也正好多了一倍。把第二杯拆开看，就明白了。' },
      },
      {
        title: '拆开看看',
        say: '把两杯的料摆出来。[split]第二杯可以拆成两份，每份都是 1 勺糖配 4 勺水，[same]和第一杯一模一样！两份一样甜的倒在一起，当然还是那么甜。[ratio]所以甜不甜，不看糖有几勺，要看糖和水的关系：1 比 4。[prop]2 比 8 和它相等，这样的式子，就叫比例。',
        draw(s) {
          const X = 360;
          const g = 66;
          const one = s.swarm(5, { shape: 'square', r: 27, c: 'blue', layout: (i) => [X + i * g, 120] });
          const two = s.swarm(10, { shape: 'square', r: 27, c: 'blue', layout: (i) => [X + i * g, 280] });
          s.at(0);
          one.paintOnly(0, 'pink', 0);
          two.paintOnly((i) => i < 2, 'pink', 0);
          one.pour(0.5);
          s.at(0.6);
          two.pour(0.8);
          s.label('第一杯', [310, 120], { size: 44, dir: 'left', gap: 0, c: 'dim' }).show();
          s.label('第二杯', [310, 280], { size: 44, dir: 'left', gap: 0, c: 'dim' }).show();
          s.at('split', 0.4);
          // 糖各一份，水各四份
          two.arrange((i) => {
            const row = i < 2 ? i : Math.floor((i - 2) / 4);
            const col = i < 2 ? 0 : 1 + ((i - 2) % 4);
            return [X + col * g, 280 + row * 84];
          }, 1.1);
          s.at('same');
          const box = [120, 280, 364].map((y) => s.rect(X - 38, y - 36, g * 4 + 76, 72, { c: 'gold', w: 5 }));
          s.group(box).draw(0.6, { gap: 0.35 });
          s.at('same', 2.6);
          s.group(box[1], box[2]).pulse(0.9, { by: 1.8 });
          s.at('ratio', 0.4);
          s.group(one, two).pulse(0.8, { by: 1.12, gap: 0.8 });
          s.at('ratio', 2.4);
          const r1 = s.tex('\\pink{1}:\\blue{4}', [960, 120], { size: 92 });
          r1.show();
          s.at('prop');
          const r2 = s.tex('\\pink{2}:\\blue{8}', [960, 320], { size: 92 });
          r2.show();
          s.at('prop', 1.4);
          s.tex('\\pink{1}:\\blue{4}=\\pink{2}:\\blue{8}', [640, 530], { size: 104 }).write(1.2);
        },
      },
      {
        title: '颜色变没变',
        say: '调一大杯试试。[bad]要是只加糖、不加水，1 比 4 变成 2 比 4，[dark]颜色一下就深了，齁甜！[redo]倒掉重来。这回糖和水一起加：[k2]2 比 8，[k3]3 比 12，[k4]4 比 16。[same]杯子越来越满，味道一点没变。[rule]前后同时乘一个数，比值就不变。',
        draw(s) {
          const k = s.num(1, { min: 1, max: 6, step: 1, label: '调几份', fmt: (v) => `${Math.round(v)} 份` });
          const K = () => Math.round(k.v);
          const ex = s.num(0); // 只多加的那一勺糖
          const bk = s.beaker({ at: [300, 590], w: 320, h: 510, level: () => (k.v * 5 + ex.v) / 32, c: 'gold', strength: () => lerp(0.32, 0.85, ex.v) });
          s.at(0);
          bk.show(0.4);
          // 一份一排：1 块糖、4 块水，份数够了才画
          const rows = s.custom((ctx, { a, c }) => {
            ctx.globalAlpha *= a;
            range(K()).forEach((j) =>
              range(5).forEach((i) => {
                ctx.fillStyle = c(i ? 'blue' : 'pink', 0.8);
                ctx.beginPath();
                ctx.roundRect(594 + i * 62, 64 + j * 82, 52, 52, 6);
                ctx.fill();
              }),
            );
          });
          s.at(0.2);
          rows.show(0.4);
          const cube = s.swarm(1, { shape: 'square', r: 26, c: 'pink', layout: () => [558, 90] });
          const t = s.tex(() => `\\pink{${ex.v > 0.5 ? K() + 1 : K()}}:\\blue{${4 * K()}}`, [1080, 200], { size: 110 });
          t.show();
          s.at('bad', 1.4);
          cube.pop(0.4);
          cube.pulse(0.7, { by: 1.4, delay: 0.4 });
          s.at('dark', -0.6);
          ex.to(1, 0.8);
          const no = s.label('太甜了！', [1080, 330], { size: 56, c: 'red' });
          no.show(0.4, { delay: 0.8 });
          s.at('redo');
          ex.to(0, 0.6);
          s.group(cube, no).hide(0.3);
          s.at('k2');
          k.to(2, 0.4);
          s.at('k3');
          k.to(3, 0.4);
          s.at('k4');
          k.to(4, 0.4);
          s.at('same');
          s.label('一样甜', [1080, 330], { size: 56, c: 'gold' }).show();
          bk.pulse(0.9, { by: 1.1 });
          s.at('rule');
          s.tex(() => `=\\pink{1}:\\blue{4}`, [1080, 450], { size: 92 }).show();
        },
      },
      {
        title: '别把脸拉扁',
        say: '放大照片，也得守着比。[six]这张长 6，宽 4。[wide]只把长拉到 15，宽不动，糟了，脸都扁了！[tall]6 变成 15，是 2.5 倍，宽也得变成 2.5 倍，[ten]4 变成 10。[back]这样，6 比 4 和 15 比 10 相等，[ok]照片大了，样子没变。',
        draw(s) {
          const u = 40;
          const O = [90, 590];
          const L = s.num(6, { min: 3, max: 15, step: 3, label: '长', fmt: (v) => `${+v.toFixed(1)}` });
          const go = s.num(0); // 0：宽不动；1：宽跟着长一起变
          const H = () => lerp(4, (L.v * 2) / 3, go.v);
          const pic = photo(s, O, () => L.v * u, () => H() * u);
          s.at(0);
          pic.show(0.5);
          const num = (v) => String(+v.toFixed(1));
          s.at('six');
          s.label(() => num(L.v), () => [O[0] + (L.v * u) / 2, O[1] - H() * u - 34], { size: 52, c: 'gold' }).show();
          s.label(() => num(H()), () => [O[0] + L.v * u + 40, O[1] - (H() * u) / 2], { size: 52, c: 'green' }).show(0.4, { delay: 0.6 });
          const good = () => Math.abs(L.v / H() - 1.5) < 0.01;
          s.at('six', 1);
          s.tex(() => `\\gold{${num(L.v)}}:\\green{${num(H())}}`, [1010, 150], { size: 96 }).show();
          const verdict = s.label(() => (good() ? '$=3:2$' : '比变了，走样了'), [1010, 270], { size: 60 });
          verdict.show(0.4, { delay: 0.6 });
          s.at('wide', 0.3);
          L.to(15, 1.6);
          s.at('tall', 0.2);
          s.label(() => `$6\\times${num(L.v / 6)}=${num(L.v)}$`, [1000, 410], { size: 52, c: 'gold' }).show();
          s.at('ten', -0.6);
          s.label(() => `$4\\times${num(L.v / 6)}=${num((L.v * 2) / 3)}$`, [1000, 500], { size: 52, c: 'green' }).show();
          s.at('ten');
          go.to(1, 1.2);
          s.at('back');
          verdict.pulse(0.9, { by: 1.2 });
          s.at('ok');
          L.to(9, 0.9);
          L.to(15, 0.9, { delay: 1 });
        },
      },
      {
        title: '两块空地',
        say: ['比例里还藏着一个秘密。[put]把小照片和大照片角对角摆好，外面围一个大框，[gap]空出来两块地。左上这块，6 乘 10；右下这块，15 乘 4。', '[diag]画一条对角线，大框分成一样大的两半。[minus]两边都去掉半张小的、半张大的，[same]剩下的空地，一定一样大！[eq]所以在 6 比 4 等于 15 比 10 里，外面两个数相乘，等于里面两个数相乘。'],
        draw(s) {
          const u = 38;
          const O = [50, 600];
          const X = (v) => O[0] + v * u;
          const Y = (v) => O[1] - v * u;
          const box = (x, y, w, h, o) => s.rect(X(x), Y(y + h), w * u, h * u, o);
          const small = photo(s, [X(0), Y(0)], () => 6 * u, () => 4 * u);
          const big = photo(s, [X(6), Y(4)], () => 15 * u, () => 10 * u);
          s.at('put', -1.5);
          small.show(0.5);
          s.at('put', 0.5);
          big.show(0.5);
          s.at('put', 2);
          box(0, 0, 21, 14, { c: 'dim', w: 5 }).draw(0.9);
          s.at('gap');
          const A = box(0, 4, 6, 10, { c: 'pink', fill: 0.4, w: 6 });
          const B = box(6, 0, 15, 4, { c: 'pink', fill: 0.4, w: 6 });
          s.group(A, B).pop(0.5, { gap: 0.3 });
          s.at('gap', 1.8);
          const la = s.label('$\\gold{6}\\times\\blue{10}$', [X(3), Y(9)], { size: 48 });
          la.show();
          const lb = s.label('$\\blue{15}\\times\\gold{4}$', [X(13.5), Y(2)], { size: 48 });
          lb.show(0.4, { delay: 2 });
          s.at('diag');
          s.group(la, lb).dim(0.2);
          const D = s.line([X(0), Y(0)], [X(21), Y(14)], { c: 'ink', w: 7 });
          D.draw(1);
          const up = s.poly([[X(0), Y(0)], [X(0), Y(14)], [X(21), Y(14)]], { c: 'green', fill: 0.3, w: 6 });
          const dn = s.poly([[X(0), Y(0)], [X(21), Y(0)], [X(21), Y(14)]], { c: 'violet', fill: 0.3, w: 6 });
          s.at('diag', 1.4);
          up.show(0.3);
          up.hide(0.4, { delay: 0.8 });
          dn.show(0.3, { delay: 0.9 });
          dn.hide(0.4, { delay: 1.8 });
          s.at('minus');
          small.dim(0.18, 0.7);
          big.dim(0.18, 0.7, { delay: 0.8 });
          s.at('same');
          s.group(la, lb).undim(0.4);
          s.group(A, B).fill(0.7, 0.4);
          s.group(A, B).pulse(0.9, { by: 1.6, delay: 0.3 });
          s.at('eq');
          const e = s.tex('\\gold{\\p{a}{6}}:\\gold{\\p{b}{4}}=\\blue{\\p{c}{15}}:\\blue{\\p{d}{10}}', [1062, 150], { size: 54 });
          e.show();
          s.at('eq', 4);
          s.group(e.part('a'), e.part('d')).pulse(0.8, { by: 1.5 });
          s.tex('6\\times10', [1062, 300], { size: 66 }).show();
          s.at('eq', 6);
          s.group(e.part('b'), e.part('c')).pulse(0.8, { by: 1.5 });
          s.tex('=4\\times15', [1062, 400], { size: 66 }).show();
          s.tex('=60', [1062, 500], { size: 72, c: 'pink' }).pop(0.4, { delay: 0.8 });
        },
      },
      {
        title: '找回丢的数',
        say: '有了它，丢了一个数也能找回来。3 比 5，等于几比 20？[out]外面，3 乘 20，得 60；[inn]里面，5 乘几也得是 60，[ans]是 12。[fin]甜不甜，像不像，看的都不是多少，而是谁和谁的比。',
        draw(s) {
          const xs = [240, 440, 780, 1000];
          const y = 280;
          const cards = ['3', '5', '?', '20'].map((t, i) => s.card([xs[i], y], t, { w: 140, h: 170, size: 84, c: i === 0 || i === 3 ? 'gold' : 'blue' }));
          const marks = [[340, ':'], [610, '='], [890, ':']].map(([x, t]) => s.tex(t, [x, y], { size: 90 }));
          s.at(0).group(cards[0], marks[0], cards[1], marks[1], cards[2], marks[2], cards[3]).show(0.4, { gap: 0.15 });
          s.at('out');
          s.link([xs[0], y - 95], [xs[3], y - 95], { bend: 100, head: false, c: 'gold', w: 6 }).draw(0.9);
          s.label('$3\\times20=60$', [620, 130], { size: 60, c: 'gold' }).show(0.4, { delay: 0.7 });
          s.at('inn');
          s.link([xs[1], y + 95], [xs[2], y + 95], { bend: -70, head: false, c: 'blue', w: 6 }).draw(0.8);
          const q = s.label('$5\\times\\,?=60$', [610, 500], { size: 60, c: 'blue' });
          q.show(0.4, { delay: 0.6 });
          s.at('ans');
          cards[2].hide(0.3);
          const c12 = s.card([xs[2], y], '12', { w: 140, h: 170, size: 84, c: 'green' });
          c12.pop(0.5);
          q.set('$5\\times12=60$', 0.4);
          s.at('fin');
          s.group(marks[0], marks[2]).pulse(0.9, { by: 1.6 });
          s.group(cards[0], cards[1], c12, cards[3]).pulse(0.8, { by: 1.15, gap: 0.25, delay: 0.8 });
        },
      },
    ],
  };
};
