// 奇数、偶数与整除特征
// 核心画面：手拉手找落单的人；7 个杯子每次翻两个，朝上的个数永远是单数，翻一万次也到不了 0
export default ({ range, clamp, lerp, PI }) => {
  // 一个杯子：q=0 口朝上，q=1 口朝下
  const cup = (ctx, c, x, y, q, a = 1) => {
    const col = q < 0.5 ? 'gold' : 'blue';
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(PI * q);
    ctx.beginPath();
    ctx.moveTo(-52, -66);
    ctx.lineTo(-36, 62);
    ctx.lineTo(36, 62);
    ctx.lineTo(52, -66);
    ctx.closePath();
    ctx.fillStyle = c(col, 0.28 * a);
    ctx.fill();
    ctx.strokeStyle = c(col, a);
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -66, 52, 13, 0, 0, 7);
    ctx.fillStyle = '#0b1026';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  const ease = (q) => q * q * (3 - 2 * q);
  // 一排 7 个杯子，turns 是每一步翻的两个；k 走到第几步
  const cups = (s, turns, k, y) => s.custom((ctx, { c }) => {
    for (let i = 0; i < 7; i++) {
      let q = 0;
      turns.forEach((t, j) => {
        if (t.includes(i)) {
          const f = ease(clamp(k.v - j));
          q = q > 0.5 ? 1 - f : f;
        }
      });
      cup(ctx, c, 160 + i * 160, y - 40 * Math.sin(PI * clamp(q)), q);
    }
  });
  // 一个小人，(x, y) 是脚底；to 是牵手的方向：-1 左、1 右、0 没人牵
  const man = (ctx, c, x, y, h, col, to = 0, a = 1, half = 0) => {
    if (a <= 0.01) return;
    ctx.strokeStyle = c(col, a);
    ctx.fillStyle = c(col, a);
    ctx.lineWidth = h * 0.065;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y - h * 0.86, h * 0.13, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x, y - h * 0.7);
    ctx.lineTo(x, y - h * 0.36);
    ctx.lineTo(x - h * 0.13, y);
    ctx.moveTo(x, y - h * 0.36);
    ctx.lineTo(x + h * 0.13, y);
    for (const d of [-1, 1]) {
      ctx.moveTo(x, y - h * 0.62);
      if (d === to) ctx.lineTo(x + d * half, y - h * 0.5);
      else ctx.lineTo(x + d * h * 0.17, y - h * 0.4);
    }
    ctx.stroke();
  };
  const pair = (ctx, c, x, y, h, col, a = 1) => {
    man(ctx, c, x - 38, y, h, col, 1, a, 38);
    man(ctx, c, x + 38, y, h, col, -1, a, 38);
  };

  return {
    scenes: [
      {
        title: '翻杯子',
        say: '7 个杯子，口都朝上。[rule]规矩只有一条：每次必须翻两个。[t1]翻两个，[t2]再翻两个，[t3]再翻两个。[left]哎呀，还剩一个！[q]多翻几次，随便挑哪两个，能不能让它们全都朝下？',
        draw(s) {
          const k = s.num(0);
          s.at(0);
          cups(s, [[0, 1], [2, 3], [4, 5]], k, 300).show(0.4);
          s.at('rule');
          s.label('每次翻两个', [640, 110], { size: 64, weight: 700 }).pop();
          ['t1', 't2', 't3'].forEach((m, i) => {
            s.at(['t1', 't2', 't3'][i]);
            k.to(i + 1, 0.7);
          });
          s.at('left');
          const r = s.circle([160 + 6 * 160, 300], 100, { c: 'pink', w: 6, dash: true });
          r.draw(0.6);
          s.at('q');
          const q = s.label('能全都朝下吗？', [640, 520], { size: 68, c: 'pink', weight: 700 });
          q.pop();
          q.pulse(0.7, { by: 1.12, delay: 2.4 });
        },
        ask: { q: '每次必须翻两个，7 个杯子能不能全都翻成朝下？', options: ['能，多试几次总会成功', '不能，怎么翻都不行'], answer: 1, why: '怎么翻都不行！毛病出在 7 是单数。先去弄清楚单数和双数的脾气。' },
      },
      {
        title: '手拉手',
        say: '让小朋友两个两个手拉手。[n8]8 个人，正好拉完，这样的数叫偶数。[n7]7 个人，总有一个落单，这样的数叫奇数。[n0]0 个人呢？没有人落单，所以 0 也是偶数。[more]不管多少人，只看一件事：最后有没有人落单。',
        draw(s) {
          const n = s.num(6, { min: 0, max: 16, step: 1, label: '人数', fmt: (v) => `${Math.round(v)} 人` });
          const N = () => clamp(Math.round(n.v), 0, 16);
          s.at(0);
          s.custom((ctx, { c }) => {
            const m = N();
            const slots = Math.ceil(m / 2);
            const rows = Math.ceil(slots / 4);
            for (let k = 0; k < slots; k++) {
              const inRow = Math.min(4, slots - Math.floor(k / 4) * 4);
              const x = 640 + ((k % 4) - (inRow - 1) / 2) * 210;
              const y = (rows > 1 ? 300 : 390) + Math.floor(k / 4) * 190;
              if (k === slots - 1 && m % 2) man(ctx, c, x, y, 160, 'pink');
              else pair(ctx, c, x, y, 160, 'blue');
            }
          }).show(0.4);
          s.label(() => `${N()} 人`, [640, 80], { size: 80, weight: 700 }).show(0.4);
          s.at('n8', -0.1);
          n.to(8, 0.02);
          s.at('n8', 1);
          s.label(() => (N() % 2 ? '落单 1 个：**奇数**' : '没人落单：**偶数**'), [640, 565], { size: 60, c: 'gold' }).pop();
          s.at('n7', -0.1);
          n.to(7, 0.02);
          s.at('n0', -0.1);
          n.to(0, 0.02);
          s.at('more');
          [3, 4, 9, 12, 15, 11].forEach((v, i) => n.to(v, 0.02, { delay: 0.2 + i * 0.8 }));
        },
      },
      {
        title: '落单的碰上了',
        say: '7 加 5，两个奇数凑一块儿。[lone]左边落单一个，右边也落单一个，[join]它俩正好牵上手！[oo]所以奇数加奇数，是偶数。[oe]要是 7 加 4 呢？右边没人落单，[alone]左边那个还是没伴，[odd]和就是奇数。',
        draw(s) {
          const j = s.num(0);
          const four = s.num(0);
          const H = 150;
          s.at(0);
          s.custom((ctx, { c }) => {
            const e = ease(j.v);
            [[130, 290], [290, 290], [210, 490]].forEach(([x, y]) => pair(ctx, c, x, y, H, 'blue'));
            [[990, 290], [1150, 290]].forEach(([x, y]) => pair(ctx, c, x, y, H, 'green'));
            const near = e > 0.97 ? 1 : 0;
            man(ctx, c, lerp(450, 602, e), 390, H, near ? 'gold' : 'pink', near, 1, 38);
            man(ctx, c, lerp(830, 678, e), 390, H, near ? 'gold' : 'pink', -near, 1 - four.v, 38);
          }).show(0.4);
          s.label('7', [210, 80], { size: 96, font: 'serif', c: 'blue' }).show(0.4);
          s.label('+', [640, 80], { size: 80 }).show(0.4);
          const five = s.label('5', [1070, 80], { size: 96, font: 'serif', c: 'green' });
          five.show(0.4);
          s.at('lone');
          const rs = [s.circle([450, 318], 84, { c: 'pink', w: 5, dash: true }), s.circle([830, 318], 84, { c: 'pink', w: 5, dash: true })];
          s.group(rs).draw(0.5, { gap: 1.2 });
          s.at('join').group(rs).hide(0.2);
          j.to(1, 1);
          s.at('oo');
          const r1 = s.label('奇数 + 奇数 = **偶数**', [760, 555], { size: 62, c: 'gold' });
          r1.pop();
          s.at('oe').group(r1).hide(0.3);
          j.to(0, 0.7);
          four.to(1, 0.6, { delay: 0.5 });
          five.hide(0.3);
          s.label('4', [1070, 80], { size: 96, font: 'serif', c: 'green' }).show(0.4, { delay: 0.3 });
          s.at('alone');
          j.to(0.6, 0.9);
          j.to(0.2, 0.9, { delay: 1 });
          s.at('odd');
          s.label('奇数 + 偶数 = **奇数**', [760, 555], { size: 62, c: 'pink' }).pop();
        },
      },
      {
        title: '永远翻不完',
        say: '回到杯子，数朝上的有几个。[a]开头 7 个，奇数。[b]翻两个朝上的，少 2，剩 5 个。[c1]要是一个朝上、一个朝下，翻完还是 5 个。[d]翻两个朝下的，又多了 2。[odd]怎么翻，都是奇数！[zero]可全朝下，朝上的得是 0 个，0 是偶数。[never]所以翻一万次，也翻不成。',
        draw(s) {
          const k = s.num(0);
          s.at(0);
          cups(s, [[0, 1], [1, 2], [0, 2]], k, 180).show(0.4);
          const chip = (v, i, c = 'gold') => s.group(s.circle([200 + i * 200, 400], 62, { c, w: 6, fill: 0.18 }), s.label(String(v), [200 + i * 200, 402], { size: 76, font: 'serif', c }));
          const tag = (t, i) => s.group(s.arrow([270 + (i - 1) * 200, 400], [330 + (i - 1) * 200, 400], { c: 'dim', w: 5 }), s.label(t, [300 + (i - 1) * 200, 350], { size: 36, c: 'dim' }));
          const vals = [7, 5, 5, 7];
          const chips = vals.map((v, i) => chip(v, i));
          s.at('a');
          chips[0].pop();
          ['b', 'c1', 'd'].forEach((m, i) => {
            s.at(['b', 'c1', 'd'][i], 0.2);
            k.to(i + 1, 0.9);
            tag(['−2', '不变', '+2'][i], i + 1).show(0.4, { delay: 0.5 });
            chips[i + 1].pop(0.4, { delay: 1 });
          });
          s.at('odd');
          s.label('朝上的个数，总是奇数', [500, 520], { size: 52, c: 'gold' }).show();
          s.group(chips.map((g) => g)).pulse(0.5, { by: 1.12, gap: 0.2 });
          s.at('zero');
          const z = chip(0, 5, 'pink');
          z.pop();
          s.label('偶数', [1200, 500], { size: 46, c: 'pink' }).show();
          s.at('never');
          const wall = s.line([1050, 310], [1050, 520], { c: 'red', w: 10 });
          wall.draw(0.5);
          s.label('到不了', [960, 590], { size: 56, c: 'red', weight: 700 }).pop(0.4, { delay: 0.4 });
        },
      },
      {
        title: '剩下几个',
        say: '怎么一眼看出，234 是不是 3 的倍数？把方块三个三个拿走。[h]每个一百，拿走 99，剩 1 个；[ten]每个十，拿走 9，剩 1 个。[rest]最后剩下 2 加 3 加 4，[nine]9 个，[yes]还能三个三个拿完，所以 234 是 3 的倍数。',
        draw(s) {
          const u = 21;
          const Y = 170;
          const go100 = s.num(0);
          const go10 = s.num(0);
          const fly = s.num(0);
          // 留下来的 9 个：从原来的位置飞到右边排成 3×3
          const keep = [];
          range(2).forEach((b) => keep.push([80 + b * 235 + 9 * u, Y + 9 * u, 'gold']));
          range(3).forEach((b) => keep.push([560 + b * 50, Y + 9 * u, 'green']));
          range(4).forEach((b) => keep.push([745 + b * 36, Y + 9 * u, 'blue']));
          const cell = (ctx, c, x, y, w, col, a = 1) => {
            if (a <= 0.01) return;
            ctx.fillStyle = c(col, 0.45 * a);
            ctx.fillRect(x + 1, y + 1, w - 2, w - 2);
            ctx.strokeStyle = c(col, 0.95 * a);
            ctx.lineWidth = 1.8;
            ctx.strokeRect(x + 1, y + 1, w - 2, w - 2);
          };
          s.at(0);
          s.custom((ctx, { c }) => {
            range(2).forEach((b) => range(99).forEach((i) => cell(ctx, c, 80 + b * 235 + (i % 10) * u, Y + Math.floor(i / 10) * u, u, 'gold', 1 - 0.9 * clamp(go100.v * 110 - i))));
            range(3).forEach((b) => range(9).forEach((i) => cell(ctx, c, 560 + b * 50, Y + i * u, u, 'green', 1 - 0.9 * clamp(go10.v * 12 - i))));
            keep.forEach(([x, y, col], i) => {
              const e = ease(clamp(fly.v * 2 - i * 0.11));
              cell(ctx, c, lerp(x, 1010 + (i % 3) * 66, e), lerp(y, 180 + Math.floor(i / 3) * 66, e), lerp(u, 60, e), col);
            });
          }).show(0.4);
          const D = [['2', 290, 'gold'], ['3', 620, 'green'], ['4', 810, 'blue']];
          s.group(D.map(([t, x, c]) => s.label(t, [x, 90], { size: 110, font: 'serif', c }))).show(0.4, { gap: 0.15 });
          s.at('h', 0.4);
          go100.to(1, 1.8, { ease: 'lin' });
          s.label('剩 2 个', [290, 440], { size: 48, c: 'gold' }).pop(0.4, { delay: 1.7 });
          s.at('ten', 0.4);
          go10.to(1, 1.2, { ease: 'lin' });
          s.label('剩 3 个', [620, 440], { size: 48, c: 'green' }).pop(0.4, { delay: 1.2 });
          s.at('rest');
          s.label('4 个', [810, 440], { size: 48, c: 'blue' }).pop(0.4);
          fly.to(1, 2);
          s.tex('\\gold{2}+\\green{3}+\\blue{4}=9', [445, 545], { size: 84 }).show(0.4, { delay: 0.5 });
          s.at('nine');
          s.label('9 个', [1105, 440], { size: 60, weight: 700 }).pop();
          s.at('yes');
          s.group(range(3).map((j) => s.rect(1002, 174 + j * 66, 206, 70, { c: 'pink', w: 5 }))).draw(0.5, { gap: 0.35 });
          s.label('是 3 的倍数', [1030, 545], { size: 60, c: 'pink', weight: 700 }).pop(0.4, { delay: 1.2 });
        },
      },
      {
        title: '一眼看穿',
        say: '所以看 3，要把各位数字加起来：4728，4 加 7 加 2 加 8，[s21]21，是 3 的倍数。[bad]可别只看个位，13 的个位是 3，它偏偏不是。[one]看 2 和 5，才只看个位：[two]0、2、4、6、8 结尾，是 2 的倍数；[five]0、5 结尾，是 5 的倍数。[fin]不用除，瞧一眼就知道。',
        draw(s) {
          const xs = [430, 570, 710, 850];
          const ds = '4728'.split('').map((d, i) => s.label(d, [xs[i], 150], { size: 140, font: 'serif', c: 'ink' }));
          s.at(0);
          s.group(ds).show(0.4, { gap: 0.1 });
          s.at('s21', -2.4);
          s.group(ds).pulse(0.45, { by: 1.3, gap: 0.5 });
          s.at('s21');
          const e = s.tex('4+7+2+8=\\pink{21}', [640, 330], { size: 84 });
          e.show();
          const t3 = s.label('是 3 的倍数', [640, 450], { size: 56, c: 'pink', weight: 700 });
          t3.pop(0.4, { delay: 0.7 });
          s.at('bad').group(ds, e, t3).hide(0.3);
          const th = s.label('1**3**', [420, 240], { size: 170, font: 'serif' });
          th.show(0.4, { delay: 0.2 });
          const no = s.group(s.tex('13\\div3=4\\cdots\\cdots1', [860, 200], { size: 60 }), s.label('不是 3 的倍数', [860, 310], { size: 54, c: 'red', weight: 700 }));
          s.at('bad', 2);
          no.show(0.4);
          s.at('one').group(th, no).hide(0.3);
          const box = range(10).map((i) => s.group(s.circle([190 + i * 100, 300], 42, { c: 'dim', w: 4 }), s.label(String(i), [190 + i * 100, 302], { size: 56, font: 'serif' })));
          s.at('one', 0.3);
          s.label('个位是几？', [640, 180], { size: 56 }).show(0.4);
          s.group(box).show(0.3, { gap: 0.05 });
          s.at('two');
          [0, 2, 4, 6, 8].forEach((v, i) => s.circle([190 + v * 100, 300], 48, { c: 'blue', w: 9 }).draw(0.35, { delay: i * 0.4 }));
          s.label('2 的倍数', [420, 460], { size: 58, c: 'blue', weight: 700 }).show(0.4, { delay: 0.8 });
          s.at('five');
          [0, 5].forEach((v, i) => s.circle([190 + v * 100, 300], 60, { c: 'orange', w: 9 }).draw(0.35, { delay: i * 0.5 }));
          s.label('5 的倍数', [860, 460], { size: 58, c: 'orange', weight: 700 }).show(0.4, { delay: 0.6 });
          s.at('fin');
          s.icon('👀', [640, 460], { size: 110 }).pop();
        },
      },
    ],
  };
};
