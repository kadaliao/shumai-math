// 认识图形
// 核心画面：蘸了颜料的立体往纸上一按，抬起来就留下一个平面图形；同一个圆柱，立着滑、躺着滚
export default ({ PI, TAU, range, lerp }) => {
  const K = { cube: 'gold', can: 'pink', box: 'blue', ball: 'green' };
  // 立体都放在同一个三维空间里，at() 给出底面中心
  const spin = (x, y, r) => [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
  const rectAt = (a, b, r, [x, y, z]) => [[-a, -b], [a, -b], [a, b], [-a, b]].map(([u, v]) => {
    const [p, q] = spin(u / 2, v / 2, r);
    return [x + p, y + q, z];
  });
  const SIZE = { cube: [1.5, 1.5, 1.5, 0.45], box: [2.2, 0.95, 0.95, 0.3] };
  const R = { can: 0.72, ball: 0.85 };
  const brick = (sp, kind, at) => {
    const [a, b, h, r] = SIZE[kind];
    return sp.solid(() => {
      const [x, y, z] = at();
      return [...rectAt(a, b, r, [x, y, z]), ...rectAt(a, b, r, [x, y, z + h])];
    }, [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], { c: K[kind], fill: 0.2 });
  };
  const ring = (r, at, h = 0) => () => range(49).map((i) => {
    const [x, y, z] = at();
    return [x + r * Math.cos((i / 48) * TAU), y + r * Math.sin((i / 48) * TAU), z + h];
  });
  const can = (s, sp, at, h = 1.9) => s.group(
    sp.poly(ring(R.can, at), { c: K.can, w: 3, fill: 0.2 }),
    sp.surface((u, v) => { const [x, y, z] = at(); return [x + R.can * Math.cos(u), y + R.can * Math.sin(u), z + v]; }, [0, TAU], [0, h], { n: [40, 1], c: K.can, fill: 0.3, wire: 0.04 }),
    sp.poly(ring(R.can, at, h), { c: K.can, w: 3.5, fill: 0.35 }),
  );
  const ball = (sp, at) => sp.sphere(() => { const [x, y, z] = at(); return [x, y, z + R.ball]; }, R.ball, { c: K.ball, fill: 0.5, wire: 0.25 });
  const all = (s, sp, X, zs) => {
    const at = (i) => () => [X[i], 0, zs[i].v];
    return [s.group(brick(sp, 'cube', at(0))), can(s, sp, at(1)), s.group(brick(sp, 'box', at(2))), s.group(ball(sp, at(3)))];
  };
  // 纸上的印子：和立体的底面一样大
  const print = (sp, kind, x, o) => (kind === 'can'
    ? sp.poly(ring(R.can, () => [x, 0, 0]), o)
    : sp.poly(() => rectAt(SIZE[kind][0], SIZE[kind][1], SIZE[kind][3], [x, 0, 0]), o));
  const paper = (sp) => sp.poly([[-5.5, -1.45, 0], [5.5, -1.45, 0], [5.5, 1.45, 0], [-5.5, 1.45, 0]], { c: 'ink', w: 2.5, fill: 0.13, glow: 0 });
  const X = [-4, -1.35, 1.45, 4.1];
  const room = (s, y) => s.space({ at: [640, y], scale: 104, yaw: 0, pitch: 0.72, dist: 40 });

  return {
    scenes: [
      {
        title: '谁踩的印子',
        say: '一张大白纸上，不知道被谁踩了三个颜料印子：[a]一个正方形，[b]一个圆，[c]一个长方形。[who]嫌疑犯有四个：[s1]魔方，[s2]薯片筒，[s3]牙膏盒，[s4]还有皮球。到底是谁干的？',
        draw(s) {
          const sp = room(s, 490);
          s.at(0.1).group(paper(sp)).show(0.5);
          const marks = [print(sp, 'cube', -3.2, { c: 'violet', w: 3, fill: 0.7 }), print(sp, 'can', 0, { c: 'violet', w: 3, fill: 0.7 }), print(sp, 'box', 3.2, { c: 'violet', w: 3, fill: 0.7 })];
          s.at(1.4).group(marks).pop(0.4, { gap: 0.6 });
          ['a', 'b', 'c'].forEach((m, i) => s.at(m).group(marks[i]).pulse(0.8, { by: 2.6 }));
          const zs = range(4).map(() => s.num(3));
          const who = all(s, sp, X, zs);
          const names = ['魔方', '薯片筒', '牙膏盒', '皮球'].map((t, i) => s.label(t, [[224, 500, 791, 1066][i], 58], { size: 34, c: Object.values(K)[i] }));
          ['s1', 's2', 's3', 's4'].forEach((m, i) => {
            s.at(m, -0.1);
            who[i].show(0.3);
            zs[i].to(1.85, 0.6, { ease: 'out' });
            names[i].show(0.4, { delay: 0.3 });
          });
          s.at('who').group(marks).pulse(0.9, { by: 2, gap: 0.2 });
        },
        ask: { q: '圆圆的那个印子，是谁留下的？', options: ['皮球，它最圆', '薯片筒'], why: '皮球圆溜溜，薯片筒也有圆圆的两头。到底是谁？把它们一个一个按到纸上，就知道了。' },
      },
      {
        title: '按一按',
        say: '一个一个来试。[p1]魔方按下去，[r1]抬起来，正方形。[p2]薯片筒立着按下去，[r2]圆！[p3]牙膏盒按下去，[r3]长方形。[p4]皮球呢？它圆滚滚的，[r4]只碰到一个小点，怎么也印不出一个圆。[who]破案了！圆印子，是薯片筒踩的。',
        draw(s) {
          const sp = room(s, 440);
          s.at(0).group(paper(sp)).show(0.3);
          const kinds = ['cube', 'can', 'box'];
          const marks = kinds.map((k, i) => print(sp, k, X[i], { c: K[k], w: 3, fill: 0.75 }));
          const spot = sp.dot([X[3], 0, 0], { r: 6, c: K.ball });
          const zs = range(4).map(() => s.num(2.1));
          const who = all(s, sp, X, zs);
          s.at(0.1);
          who.forEach((w) => w.show(0.4));
          const names = ['正方形', '圆', '长方形', '一个小点'].map((t, i) => s.label(t, [[224, 500, 791, 1066][i], 600], { size: 40, c: ['gold', 'pink', 'blue', 'green'][i] }));
          [['p1', 'r1'], ['p2', 'r2'], ['p3', 'r3'], ['p4', 'r4']].forEach(([down, up], i) => {
            s.at(down);
            zs[i].to(0, Math.min(0.8, s.span(down, up) - 0.1), { ease: 'in' });
            s.at(up, -0.05);
            (marks[i] || spot).show(0.05);
            zs[i].to(2.1, 0.8, { ease: 'out' });
            names[i].pop(0.4, { delay: 0.35 });
          });
          s.at('r4', 1.2);
          spot.pulse(0.9, { by: 1.8 });
          s.at('who');
          who[1].pulse(0.9, { by: 1.8 });
          marks[1].pulse(0.9, { by: 2.4 });
          names[1].pulse(0.9, { by: 1.4 });
        },
      },
      {
        title: '立体和平面',
        say: '鼓鼓的、能拿在手里的，叫[solid]立体图形。[n1]魔方是正方体，[n2]薯片筒是圆柱，[n3]牙膏盒是长方体，[n4]皮球就叫球。[flat]平平的、躺在纸上的，叫平面图形。[live]你看，平面图形就住在立体图形的面上。[ball]所以别弄混：皮球是球，[coin]硬币的这一面，才是圆。',
        draw(s) {
          const X3 = [-3.05, -0.75, 1.75, 4.2];
          const CX = X3.map((x) => 680 + 100 * x);
          const sp = s.space({ at: [680, 300], scale: 100, yaw: 0, pitch: 0.55, dist: 60 });
          const zs = [-0.75, -0.95, -0.5, -0.85].map((v) => s.num(v));
          const who = all(s, sp, X3, zs);
          s.at(0);
          who.forEach((w) => w.show(0.5));
          s.at('solid').group(s.label('立体\n图形', [130, 270], { size: 46 })).show();
          const names = ['正方体', '圆柱', '长方体', '球'].map((t, i) => s.label(t, [CX[i], 115], { size: 40, c: Object.values(K)[i] }));
          ['n1', 'n2', 'n3', 'n4'].forEach((m, i) => {
            s.at(m);
            names[i].pop(0.4);
            who[i].pulse(0.6, { by: 1.8 });
          });
          // 底面从立体上落下来，变成正对着我们的平面图形
          const drop = s.num(0);
          const face = (kind, i) => {
            const n = kind === 'can' ? 48 : 4;
            const from = () => (kind === 'can' ? ring(R.can, () => [X3[i], 0, zs[i].v])().slice(0, 48) : rectAt(SIZE[kind][0], SIZE[kind][1], SIZE[kind][3], [X3[i], 0, zs[i].v])).map((q) => sp.P(q));
            const cx = CX[i];
            const to = range(n).map((k) => {
              if (kind === 'can') return [cx + 72 * Math.cos((k / 48) * TAU), 530 - 72 * Math.sin((k / 48) * TAU)];
              const [a, b] = SIZE[kind];
              return [cx + [-50, 50, 50, -50][k] * a, 530 + [50, 50, -50, -50][k] * b];
            });
            return s.poly(() => from().map((q, k) => [lerp(q[0], to[k][0], drop.v), lerp(q[1], to[k][1], drop.v)]), { c: K[kind], w: 5, fill: 0.45 });
          };
          const flats = ['cube', 'can', 'box'].map(face);
          s.at('flat', -0.2).group(flats).show(0.3);
          drop.to(1, 1.4, { delay: 0.2 });
          s.at('flat', 0.8).group(s.label('平面\n图形', [130, 535], { size: 46 })).show();
          s.at('live');
          drop.to(0, 1);
          drop.to(1, 1.1, { delay: 1.4 });
          s.at('ball');
          who[3].pulse(0.8, { by: 1.8 });
          names[3].pulse(0.8, { by: 1.3 });
          s.at('coin');
          s.coin([CX[3], 530], '正', { r: 62, c: 'orange' }).pop(0.5);
        },
        ask: { q: '把薯片筒放到斜坡上，它会滚下去，还是滑下去？', options: ['会滚', '会滑', '要看它怎么放'], answer: 2, why: '薯片筒身上既有平平的面，又有弯弯的面。哪一面贴着斜坡，结果可大不一样。' },
      },
      {
        title: '滚还是滑',
        say: '把魔方和皮球放上斜坡，推一把。[go]魔方贴着坡滑，皮球骨碌碌地滚。[can]薯片筒呢？左边的立着放，右边的躺着放。[go2]你看，立着的滑，躺着的滚！[flat]平平的面，让东西站得稳；[round]弯弯的面，让东西能滚动。[use]所以箱子做成方的，好堆；轮子做成圆的，好滚。',
        draw(s) {
          const th = Math.atan2(250, 520);
          const L = Math.hypot(250, 520);
          const top = [[60, 235], [700, 235]];
          const ramps = top.map(([x, y]) => s.poly([[x, y], [x + 520, y + 250], [x, y + 250]], { c: 'dim', w: 5, fill: 0.12 }));
          s.at(0).group(ramps).show(0.4);
          const q = s.num(0, { min: 0, max: 1, step: 0.01, label: '推下去', fmt: (v) => `${Math.round(v * 100)}%` });
          const put = (side, d0, lift) => {
            const d = d0 + q.v * 330;
            const [x, y] = top[side];
            return { d, at: [x + d * Math.cos(th) + lift * Math.sin(th), y + d * Math.sin(th) - lift * Math.cos(th)] };
          };
          const cube = s.custom((ctx, { c }) => {
            const { at } = put(0, 200, 45);
            ctx.translate(...at);
            ctx.rotate(th);
            ctx.fillStyle = c(K.cube, 0.4);
            ctx.strokeStyle = c(K.cube);
            ctx.lineWidth = 4;
            ctx.fillRect(-45, -45, 90, 90);
            for (let i = 0; i < 9; i++) ctx.strokeRect(-45 + (i % 3) * 30, -45 + Math.floor(i / 3) * 30, 30, 30);
          });
          const ballO = s.custom((ctx, { c }) => {
            const { at, d } = put(1, 200, 46);
            ctx.translate(...at);
            ctx.rotate(d / 46);
            ctx.fillStyle = c(K.ball, 0.4);
            ctx.strokeStyle = c(K.ball);
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(0, 0, 45, 0, 7);
            ctx.fill();
            ctx.stroke();
            for (const k of [-1, 1]) {
              ctx.beginPath();
              ctx.arc(k * 58, 0, 45, k > 0 ? PI - 0.83 : -0.83, k > 0 ? PI + 0.83 : 0.83);
              ctx.stroke();
            }
            ctx.beginPath();
            ctx.moveTo(0, -45);
            ctx.lineTo(0, 45);
            ctx.stroke();
          });
          const tube = (up) => s.custom((ctx, { c }) => {
            const { at, d } = put(up ? 0 : 1, 62, up ? 0 : 37);
            ctx.translate(...at);
            ctx.lineWidth = 4;
            ctx.fillStyle = c(K.can, 0.35);
            ctx.strokeStyle = c(K.can);
            if (up) {
              ctx.rotate(th);
              ctx.fillRect(-37, -150, 74, 150);
              ctx.strokeRect(-37, -150, 74, 150);
              ctx.fillStyle = c(K.can, 0.6);
              ctx.fillRect(-37, -105, 74, 52);
              return;
            }
            // 躺着：从一头斜着看过去，前面是圆，后面还有一截
            const [bx, by] = [52, -70];
            const n = Math.atan2(by, bx);
            ctx.beginPath();
            ctx.arc(0, 0, 37, n + PI / 2, n - PI / 2);
            ctx.lineTo(bx + 37 * Math.cos(n - PI / 2), by + 37 * Math.sin(n - PI / 2));
            ctx.arc(bx, by, 37, n - PI / 2, n + PI / 2);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, 37, 0, 7);
            ctx.fill();
            ctx.stroke();
            ctx.rotate(d / 37);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(37, 0);
            ctx.stroke();
          });
          const stand = tube(true);
          const lie = tube(false);
          s.at(0.3).group(cube, ballO).show(0.4);
          s.at('go');
          q.to(1, 1.8, { ease: 'in' });
          const w1 = s.label('滑', [330, 100], { size: 76, c: 'ink' });
          const w2 = s.label('滚', [970, 100], { size: 76, c: 'ink' });
          s.at('go', 0.5).group(w1).pop();
          s.at('go', 1.9).group(w2).pop();
          s.at('can', -0.2);
          q.to(0, 0.7);
          s.at('can', 0.6).group(stand).show(0.4);
          s.at('can', 1.5).group(lie).show(0.4);
          s.at('go2');
          q.to(1, 2, { ease: 'in' });
          s.at('flat');
          ramps[0].pulse(0.8, { by: 1.8 });
          const f1 = s.label('平平的面：站得稳', [320, 560], { size: 44, c: 'gold' });
          f1.show();
          s.at('round');
          ramps[1].pulse(0.8, { by: 1.8 });
          const f2 = s.label('弯弯的面：会滚动', [960, 560], { size: 44, c: 'green' });
          f2.show();
          s.at('use').group(f1).pulse(0.8, { by: 1.15 });
          s.at('use', 1.8).group(f2).pulse(0.8, { by: 1.15 });
        },
      },
      {
        title: '认图形的规矩',
        say: '最后来认平面图形。不看颜色，不看大小，[tilt]歪着放也不要紧，只看边和角。[t]三条边、三个角，三角形。[r]四个角方方正正，对边一样长，长方形。[q]四条边全都一样长，正方形。[c]没有角，弯弯的一圈，圆。[fin]以后遇到一个东西，先摸摸它的面，再数数它的边，就知道它是谁了。',
        draw(s) {
          const cols = [190, 490, 790, 1090];
          const cs = ['gold', 'pink', 'blue', 'green', 'orange', 'violet', 'lime'];
          const reg = (n, r, a = 0) => range(n).map((k) => [r * Math.cos(-PI / 2 + a + (k * TAU) / n), r * Math.sin(-PI / 2 + a + (k * TAU) / n)]);
          const box = (w, h, a = 0) => [[-w, -h], [w, -h], [w, h], [-w, h]].map(([x, y]) => spin(x / 2, y / 2, a));
          const list = [
            [0, 0, [[-75, 55], [80, 55], [-40, -65]], [560, 140]], [0, 1, reg(3, 62, 0.5), [900, 460]], [0, 2, [[-85, 30], [85, 40], [55, -45]], [610, 530]],
            [1, 0, box(170, 84), [1050, 160]], [1, 1, box(150, 62, -0.5), [370, 535]], [1, 2, box(66, 128, 0.2), [720, 180]],
            [2, 0, box(116, 116), [342, 395]], [2, 1, box(80, 80, PI / 4), [1130, 420]], [2, 2, box(100, 100, 0.35), [338, 110]],
            [3, 0, reg(48, 66), [640, 370]], [3, 1, reg(48, 38), [1190, 290]], [3, 2, reg(48, 54), [950, 280]],
          ];
          const go = cols.map(() => s.num(0));
          const objs = list.map(([k, j, pts, from], i) => {
            const to = [cols[k], 130 + j * 160];
            return s.poly(() => pts.map(([x, y]) => [x + lerp(from[0], to[0], go[k].v), y + lerp(from[1], to[1], go[k].v)]), { c: cs[(i * 3 + k) % cs.length], w: 4.5, fill: 0.3 });
          });
          s.at(0).group(objs).pop(0.4, { gap: 0.05 });
          s.at('tilt').group(objs[7], objs[8], objs[4]).pulse(0.8, { by: 2, gap: 0.2 });
          const names = ['三角形', '长方形', '正方形', '圆'].map((t, k) => s.label(t, [cols[k], 600], { size: 46 }));
          ['t', 'r', 'q', 'c'].forEach((m, k) => {
            s.at(m, -0.1);
            go[k].to(1, 0.9);
            names[k].pop(0.4, { delay: 0.7 });
            s.at(m, 1).group(objs.slice(k * 3, k * 3 + 3)).pulse(0.7, { by: 2, gap: 0.12 });
          });
          s.at('fin').group(objs).pulse(0.7, { by: 1.8, gap: 0.12 });
        },
      },
    ],
  };
};
