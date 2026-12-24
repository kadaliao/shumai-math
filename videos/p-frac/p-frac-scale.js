// 比例尺与按比分配
// 核心画面：镜头从真操场一路退远，100 米缩进作业本成了 5 厘米；再钻进地图上的 1 厘米，里面是 5 千米的路
export default ({ PI, range }) => {
  /** 俯视的操场：中心 at，全长 L 像素（可以变），有个人一直在跑 */
  const ground = (s, at, L) =>
    s.custom((ctx, { t, a }) => {
      const l = L();
      const [cx, cy] = at;
      const oval = (inset) => {
        const h = l * 0.5 - inset * 2;
        ctx.beginPath();
        ctx.roundRect(cx - l / 2 + inset, cy - h / 2, l - inset * 2, h, h / 2);
      };
      ctx.globalAlpha *= a;
      ctx.fillStyle = '#a8503c';
      oval(0);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.75)';
      ctx.lineWidth = Math.max(1, l * 0.0028);
      range(5).forEach((i) => {
        oval(l * 0.02 * i);
        ctx.stroke();
      });
      ctx.fillStyle = '#2f7d4f';
      oval(l * 0.08);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, l * 0.06, 0, 7);
      ctx.moveTo(cx, cy - l * 0.17);
      ctx.lineTo(cx, cy + l * 0.17);
      ctx.stroke();
      // 沿第二条跑道跑：下面的直道、右弯、上面的直道、左弯
      const r = l * 0.22;
      const S = l * 0.5;
      const all = 2 * S + 2 * PI * r;
      let d = (l * 0.22 + t * l * 0.09) % all;
      let x;
      let y;
      if (d < S) [x, y] = [cx - S / 2 + d, cy + r];
      else if ((d -= S) < PI * r) [x, y] = [cx + S / 2 + r * Math.sin(d / r), cy + r * Math.cos(d / r)];
      else if ((d -= PI * r) < S) [x, y] = [cx + S / 2 - d, cy - r];
      else {
        d -= S;
        [x, y] = [cx - S / 2 - r * Math.sin(d / r), cy - r * Math.cos(d / r)];
      }
      ctx.fillStyle = '#ffd35c';
      ctx.beginPath();
      ctx.arc(x, y, Math.max(4, l * 0.014), 0, 7);
      ctx.fill();
    });

  /** 一张作业本纸 */
  const paper = (s, x, y, w, h) =>
    s.group(s.rect(x, y, w, h, { c: 'dim', w: 4, fill: 0.16 }), ...range(1, Math.floor(h / 56)).map((i) => s.line([x + 14, y + i * 56], [x + w - 14, y + i * 56], { c: 'faint', w: 2 })));

  /** 地图的底：道路从 x0 开始，河在它右边一点，dx 再挪一挪 */
  const map = (s, x0, dx = 0) => {
    const bg = s.rect(40, 40, 1200, 480, { c: 'dim', w: 4, fill: 0.08 });
    const river = s.path(range(41).map((i) => [x0 + dx + 132 + 26 * Math.sin((i - 24.7) / 5.2), 44 + i * 11.8]), { c: 'blue', w: 7 });
    const hills = [[560, 130], [640, 110], [980, 430], [420, 440]].map((p, i) => s.icon(i < 3 ? '⛰️' : '🌲', p, { size: 64 }));
    return s.group(bg, river, hills);
  };

  return {
    scenes: [
      {
        title: '操场进本子',
        say: '这是学校的操场，[len]从这头到那头，100 米。[in]要把它画进作业本，只好缩小、再缩小……[five]缩到 5 厘米长，刚好放得下。[q]这一缩，缩成了原来的几分之几？',
        draw(s) {
          const L = s.num(2600);
          const at = [640, 350];
          const pg = paper(s, 380, 135, 520, 430);
          const g = ground(s, at, () => L.v);
          s.at(0);
          g.show(0.3);
          L.to(840, 2, { delay: 0.3 });
          s.at('len', 0.4);
          const dim = s.line(() => [640 - L.v / 2, 108], () => [640 + L.v / 2, 108], { c: 'gold', w: 6 });
          const ends = [-1, 1].map((k) => s.line(() => [640 + (k * L.v) / 2, 90], () => [640 + (k * L.v) / 2, 126], { c: 'gold', w: 6 }));
          s.group(dim, ends).draw(0.7);
          const m = s.label('100 米', [640, 52], { size: 64, c: 'gold' });
          m.show(0.4, { delay: 0.3 });
          s.at('in', 0.4);
          s.group(dim, ends).hide(0.3);
          L.to(350, 3.4);
          m.hide(0.3);
          const m2 = s.label('100 米', [200, 350], { size: 64, c: 'gold' });
          m2.show(0.5, { delay: 2.4 });
          pg.show(1, { delay: 2 });
          s.at('five', 0.2);
          const x0 = 465;
          const y = 480;
          const rul = s.group(s.line([x0, y], [x0 + 350, y], { c: 'green', w: 5 }), range(6).map((i) => s.line([x0 + i * 70, y], [x0 + i * 70, y - 20], { c: 'green', w: 5 })));
          rul.draw(0.7);
          s.label('5 厘米', [640, y + 42], { size: 52, c: 'green' }).show(0.4, { delay: 0.5 });
          s.at('q');
          m2.pulse(0.9, { by: 1.3 });
          const q = s.label('$\\frac{1}{?}$', [1080, 350], { size: 130 });
          q.pop();
          q.pulse(0.9, { by: 1.2, delay: 0.8 });
        },
        ask: { q: '100 米画成 5 厘米，缩成了原来的几分之几？', options: ['$\\frac{1}{20}$', '$\\frac{1}{200}$', '$\\frac{1}{2000}$'], answer: 2, why: '100 米和 5 厘米，单位不一样，不能直接拿 5 和 100 来比。' },
      },
      {
        title: '先看单位',
        say: '有人直接拿 5 比 100，得 1 比 20。[bad]5 厘米的 20 倍，才 1 米！这么小的操场，站都站不下。[unit]毛病出在单位上：100 米，是 10000 厘米。[r]5 比 10000，化简，1 比 2000。[name]图上距离比实际距离，就叫比例尺。',
        draw(s) {
          const R = 930;
          s.at(0.3);
          const f0 = s.tex('5:100=1:20', [R, 100], { size: 88, c: 'red' });
          f0.write(1.2);
          s.at('bad');
          const u = 230; // 1 米
          s.line([60, 600], [580, 600], { c: 'dim', w: 5 }).show(0.3);
          const g = ground(s, [180, 540], () => u);
          g.show(0.4);
          s.brace([180 - u / 2, 470], [180 + u / 2, 470], { side: 1, label: '1 米', lab: { size: 48 } }).show();
          const p = s.person([440, 598], { h: 1.4 * u, c: 'blue' });
          p.show(0.4, { delay: 0.7 });
          s.label('？！', [440, 225], { size: 60, c: 'blue' }).pop(0.4, { delay: 1.6 });
          s.at('unit');
          s.line([R - 260, 112], [R + 260, 88], { c: 'red', w: 7 }).draw(0.5);
          s.tex('100\\text{ 米}=\\gold{10000}\\text{ 厘米}', [R, 230], { size: 60 }).show(0.4, { delay: 1.2 });
          s.at('r');
          s.tex('\\green{5}:\\gold{10000}', [R, 350], { size: 84 }).show();
          s.tex('=1:2000', [R, 460], { size: 100 }).show(0.4, { delay: 1.4 });
          s.at('name');
          s.label('**比例尺** = 图上距离 : 实际距离', [R, 585], { size: 42 }).show();
        },
      },
      {
        title: '钻进一厘米',
        say: '地图缩得更狠。这一张，比例尺是 1 比 500000。[one]图上短短 1 厘米，就是实际的 500000 厘米，[km]也就是 5 千米。[zoom]要是能钻进这 1 厘米里，你会看见河，看见桥，还有人家。[car]开车跑完它，也得好几分钟呢。',
        draw(s) {
          const x0 = 190;
          const y = 300;
          const cm = 150;
          s.at(0);
          const M = map(s, x0);
          M.show(0.5);
          const road = s.line([x0, y], [x0 + 6 * cm, y], { c: 'dim', w: 8 });
          road.draw(0.8);
          const A = s.dot([x0, y], { r: 12, c: 'pink' });
          const B = s.dot([x0 + 6 * cm, y], { r: 12, c: 'pink' });
          const la = s.label('甲城', [x0 - 20, y - 48], { size: 42, c: 'pink' });
          const lb = s.label('乙城', [x0 + 6 * cm + 10, y - 48], { size: 42, c: 'pink' });
          s.group(A, B, la, lb).show(0.4);
          const sc = s.tex('1:500000', [900, 585], { size: 72 });
          s.at(2);
          sc.show();
          s.at('one', 0.4);
          const one = s.line([x0, y], [x0 + cm, y], { c: 'green', w: 14 });
          one.draw(0.6);
          const b1 = s.brace([x0, y + 14], [x0 + cm, y + 14], { side: -1, label: '1 厘米', c: 'green', lab: { size: 40 } });
          b1.show(0.4, { delay: 0.3 });
          s.at('km', 0.2);
          const k5 = s.label('= 5 千米', [x0 + cm / 2 + 180, y + 84], { size: 44, c: 'gold' });
          k5.show();
          s.at('zoom');
          s.group(sc, b1, k5, la, lb, B).hide(0.3);
          one.hide(0.4);
          s.cam(x0 + cm / 2, y - 8, 7.4, 2.4);
          // 这些小东西按放大以后的样子摆
          const rail = [-7, 7].map((k) => s.line([x0 + 104, y + k], [x0 + 133, y + k], { c: 'gold', w: 1.2 }));
          s.group(rail).draw(0.6, { delay: 3 });
          const tiny = [
            s.icon('🏡', [x0 + 22, y - 14], { size: 17 }),
            s.icon('🌳', [x0 + 38, y - 12], { size: 13 }),
            s.icon('🏡', [x0 + 46, y + 17], { size: 15 }),
            s.icon('🐄', [x0 + 24, y + 17], { size: 11 }),
            s.icon('🌳', [x0 + 84, y + 16], { size: 14 }),
            s.icon('🏫', [x0 + 82, y - 14], { size: 18 }),
          ];
          s.group(tiny).pop(0.4, { gap: 0.25, delay: 1.6 });
          const go = s.num(0);
          const car = s.icon('🚗', () => [x0 + 8 + go.v * 134, y - 4], { size: 11, flip: true });
          s.at('car', -0.3);
          car.show(0.3);
          s.label('这一段路，5 千米', [x0 + 60, y - 42], { size: 7.4, c: 'gold' }).show(0.4, { delay: 0.6 });
          go.to(1, 3, { ease: 'lin', delay: 0.3 });
        },
      },
      {
        title: '来回都会算',
        say: '好，退回来。[len]从甲城到乙城，量一量，6 厘米。[ans]1 厘米是 5 千米，6 个 5，就是 30 千米。[back]反过来，两地相距 20 千米，图上该画多长？[four]20 里面有 4 个 5，画 4 厘米。[rule]先弄清 1 厘米代表多远，来回都好算。',
        draw(s) {
          const x0 = 150;
          const y = 260;
          const cm = 120;
          const d = s.num(6, { min: 1, max: 8, step: 1, label: '图上量出几厘米', fmt: (v) => `${Math.round(v)} 厘米` });
          const D = () => Math.round(d.v);
          s.at(0);
          map(s, x0, 30).show(0.4);
          s.cam(x0 + cm / 2, y, 5, 0.01);
          s.cam(640, 360, 1, 1.4, { delay: 0.1 });
          s.line([x0, y], () => [x0 + d.v * cm, y], { c: 'dim', w: 8 }).show(0.3);
          s.dot([x0, y], { r: 12, c: 'pink' }).show();
          s.dot(() => [x0 + d.v * cm, y], { r: 12, c: 'pink' }).show();
          s.label('甲城', [x0, y - 84], { size: 42, c: 'pink' }).show(0.4, { delay: 1.2 });
          s.label('乙城', () => [x0 + d.v * cm, y - 84], { size: 42, c: 'pink' }).show(0.4, { delay: 1.2 });
          // 直尺
          s.at('len', 0.2);
          const ry = y + 34;
          const rul = s.group(
            s.rect(x0 - 24, ry, 8 * cm + 60, 78, { c: 'green', w: 4, fill: 0.18 }),
            range(9).map((i) => s.line([x0 + i * cm, ry], [x0 + i * cm, ry + 24], { c: 'green', w: 4 })),
            range(9).map((i) => s.label(String(i), [x0 + i * cm, ry + 50], { size: 34, c: 'green' })),
          );
          rul.show(0.4, { gap: 0.02 });
          const span = s.line([x0, y], () => [x0 + d.v * cm, y], { c: 'green', w: 14 });
          span.draw(0.8, { delay: 0.5 });
          s.at('ans');
          const km = s.group(range(8).map((i) => s.label(() => (i < D() ? '5' : ''), [x0 + (i + 0.5) * cm, y - 32], { size: 40, c: 'gold' })));
          km.show(0.3, { gap: 0.12 });
          s.at('ans', 1.6);
          s.tex(() => `5\\times\\green{${D()}}=\\gold{${5 * D()}}\\text{ 千米}`, [640, 585], { size: 78 }).show();
          s.at('back', 0.4);
          d.to(1, 0.7);
          s.at('four');
          d.to(4, 1.4, { ease: 'lin' });
          s.at('rule');
          km.pulse(0.8, { by: 1.3, gap: 0.1 });
        },
      },
      {
        title: '按比分糖',
        say: '比还能拿来分东西。[c]60 颗糖，弟弟和哥哥按 2 比 3 分。[five]弟弟 2 份，哥哥 3 份，一共 5 份。[one]先求 1 份：60 除以 5，12 颗。[d]弟弟 2 份，24 颗；[g]哥哥 3 份，36 颗。[trap]当心，弟弟拿的是总数的五分之二，可不是三分之二。',
        draw(s) {
          const bx = (k) => 170 + k * 235;
          const sw = s.swarm(60, { shape: 'text', r: 20, text: () => '🍬', layout: (i) => [640 + ((i % 15) - 7) * 56, 120 + Math.floor(i / 15) * 60] });
          s.at(0);
          sw.pour(1.2);
          s.at('c', 0.8);
          const kids = [s.label('弟弟', [bx(0.5), 420], { size: 50, c: 'gold' }), s.label('哥哥', [bx(3), 420], { size: 50, c: 'blue' })];
          s.group(kids).show(0.4, { gap: 0.3 });
          s.at('five');
          const box = range(5).map((k) => s.rect(bx(k) - 100, 80, 200, 270, { c: k < 2 ? 'gold' : 'blue', fill: 0.14, w: 5 }));
          s.group(box).show(0.4, { gap: 0.3 });
          s.at('five', 1.2);
          sw.arrange((i) => {
            const k = i % 5;
            const j = Math.floor(i / 5);
            return [bx(k) + ((j % 3) - 1) * 58, 122 + Math.floor(j / 3) * 62];
          }, 1.2, { gap: 0.01 });
          s.at('one', 0.8);
          s.group(box[0]).pulse(0.8, { by: 1.8 });
          const e = s.tex('60\\div5=12', [640, 590], { size: 76 });
          e.show();
          s.at('d');
          s.group(box[0], box[1]).pulse(0.8, { by: 1.8 });
          const a = s.label('$12\\times2=24$', [bx(0.5), 500], { size: 58, c: 'gold' });
          a.show();
          s.at('g');
          s.group(box[2], box[3], box[4]).pulse(0.8, { by: 1.8 });
          const b = s.label('$12\\times3=36$', [bx(3), 500], { size: 58, c: 'blue' });
          b.show();
          s.at('trap');
          e.hide(0.3);
          s.group(box[0], box[1]).fill(0.4, 0.4);
          s.label('弟弟是 $\\gold{\\dfrac{2}{5}}$，不是 $\\red{\\dfrac{2}{3}}$', [640, 590], { size: 46 }).show(0.4, { delay: 0.4 });
          s.at('trap', 2);
          s.group(box).pulse(0.7, { by: 1.6, gap: 0.2 });
        },
      },
      {
        title: '先找那个一',
        say: '看地图，先问 [cm]1 厘米代表多远；分东西，先问 [fen]1 份是多少。[key]找到这个 1，剩下的，乘一乘就有了。[fin]所以再大的操场，也装得进小小的作业本，[back]照着比例尺，还能一点不差地变回来。',
        draw(s) {
          s.at(0);
          const L = s.num(350);
          const pg = paper(s, 700, 80, 500, 400);
          const g = ground(s, [950, 280], () => L.v);
          s.group(pg, g).show(0.4);
          s.at('cm');
          const l1 = s.line([70, 180], [170, 180], { c: 'green', w: 14 });
          l1.draw(0.5);
          s.label('1 厘米 → 5 千米', [400, 180], { size: 54 }).show(0.4, { delay: 0.3 });
          s.at('fen');
          const b1 = s.rect(75, 285, 90, 110, { c: 'gold', fill: 0.4, w: 5 });
          b1.pop(0.4);
          s.label('1 份 → 12 颗', [370, 340], { size: 54 }).show(0.4, { delay: 0.3 });
          s.at('key');
          s.group(l1, b1).pulse(0.9, { by: 1.8 });
          const k = s.label('先找到“1”', [330, 500], { size: 64, c: 'gold', weight: 700 });
          k.pop(0.4, { delay: 0.4 });
          s.at('fin');
          L.to(420, 0.6);
          L.to(350, 0.8, { delay: 0.7 });
          const t5 = s.label('5 厘米', [950, 425], { size: 46, c: 'green' });
          t5.show(0.4, { delay: 0.8 });
          s.at('back');
          s.group(t5, pg).hide(0.4);
          L.to(560, 2);
          s.label('100 米', [950, 480], { size: 60, c: 'gold' }).show(0.4, { delay: 1.4 });
        },
      },
    ],
  };
};
