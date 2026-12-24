// 三角形的认识
// 核心画面：把三个角撕下来，尖对尖拼成一条直线，顶点拖到哪儿都一样；两根短棒加起来不够长，躺平了也够不着
export default ({ PI, range, lerp, clamp }) => {
  const deg = (r) => (r * 180) / PI;
  /** 三个内角（弧度），按 B、A、C 的顺序 */
  const angles = (A, B, C) => {
    const at = (O, P, Q) => {
      const a = Math.atan2(P[1] - O[1], P[0] - O[0]);
      const b = Math.atan2(Q[1] - O[1], Q[0] - O[0]);
      const d = Math.abs(a - b);
      return d > PI ? 2 * PI - d : d;
    };
    const b = at(B, A, C);
    const c = at(C, A, B);
    return [b, PI - b - c, c];
  };
  const COL = ['gold', 'pink', 'blue'];

  return {
    scenes: [
      {
        title: '够不着',
        say: '三根小棒，围一个三角形，谁不会呀？[base]最长的 8 厘米，平着放。[a]3 厘米的，从左边搭；[b]4 厘米的，从右边搭。[low]还碰不着，放低一点，再低一点。[flat]躺平了，中间还差着一截！',
        draw(s) {
          const U = 96;
          const L = [256, 500];
          const R = [256 + 8 * U, 500];
          const al = s.num(80);
          const rad = () => (al.v * PI) / 180;
          const base = s.line(L, R, { c: 'blue', w: 16 });
          const a = s.line(() => [L[0], L[1] - 18], () => [L[0] + 3 * U * Math.cos(rad()), L[1] - 18 - 3 * U * Math.sin(rad())], { c: 'gold', w: 16 });
          const b = s.line(() => [R[0], R[1] - 18], () => [R[0] - 4 * U * Math.cos(rad()), R[1] - 18 - 4 * U * Math.sin(rad())], { c: 'pink', w: 16 });
          // 开场先让三根小棒散在桌上
          const lie = [s.line([200, 180], [200 + 3 * U, 230], { c: 'gold', w: 16 }), s.line([560, 120], [560 + 4 * U, 170], { c: 'pink', w: 16 }), s.line([330, 330], [330 + 8 * U, 290], { c: 'blue', w: 16 })];
          s.at(0).group(lie).show(0.4, { gap: 0.15 });
          s.at('base').group(lie[2]).hide(0.3);
          s.at('base').group(base).show(0.4);
          s.label('8', [640, 520], { size: 52, c: 'blue', dir: 'down' }).show(0.4);
          s.at('a').group(lie[0]).hide(0.3);
          s.at('a').group(a).show(0.4);
          s.label('3', () => [L[0] + 1.5 * U * Math.cos(rad()) - 44 * Math.sin(rad()), L[1] - 18 - 1.5 * U * Math.sin(rad()) - 44 * Math.cos(rad())], { size: 52, c: 'gold' }).show(0.4);
          s.at('b').group(lie[1]).hide(0.3);
          s.at('b').group(b).show(0.4);
          s.label('4', () => [R[0] - 2 * U * Math.cos(rad()) + 44 * Math.sin(rad()), R[1] - 18 - 2 * U * Math.sin(rad()) - 44 * Math.cos(rad())], { size: 52, c: 'pink' }).show(0.4);
          s.at('low');
          al.to(48, 1.1);
          al.to(24, 1.1, { delay: 1.5 });
          s.at('flat', -0.3);
          al.to(0, 0.9);
          s.at('flat', 0.8);
          const gap = s.rect(L[0] + 3 * U + 8, 440, U - 16, 74, { c: 'red', w: 4, dash: true, fill: 0.15 });
          gap.show();
          s.label('差 1 厘米', [L[0] + 3.5 * U, 385], { size: 46, c: 'red' }).pop();
          gap.pulse(0.9, { by: 1.8, delay: 0.5 });
        },
        ask: { q: '把 8 厘米的换成 7 厘米的，3 加 4 正好等于 7，这回能围成三角形吗？', options: ['能，正好够着', '不能'], answer: 1, why: '头和头是碰上了，可是会碰成什么样子呢？接着看。' },
      },
      {
        title: '要长出一点来',
        say: '换成 7 厘米，[touch]碰上了！可是两根小棒都趴平了，三根压成一条线，还是围不成。[six]换成 6 厘米，[up]拱起来了，三角形！[rule]所以，两根短的加起来，一定要比长的那根还长。[why]想想也对：从这头到那头，直着走最近，拐个弯走，一定更远。',
        draw(s) {
          const U = 96;
          const n = s.num(8, { min: 4, max: 9, step: 1, label: '蓝色小棒', fmt: (v) => `${Math.round(v)} 厘米` });
          const Y = 520;
          const x0 = () => 640 - (n.v * U) / 2;
          const apexA = () => { // 左边 3、右边 4 的小棒头
            const c = n.v;
            if (c >= 7) return [[x0() + 3 * U, Y - 18], [x0() + (c - 4) * U, Y - 18]];
            const x = (9 - 16 + c * c) / (2 * c);
            const p = [x0() + x * U, Y - 10 - Math.sqrt(Math.max(0, 9 - x * x)) * U];
            return [p, p];
          };
          const base = s.line(() => [x0(), Y], () => [x0() + n.v * U, Y], { c: 'blue', w: 16 });
          const in_ = s.poly(() => (n.v < 7 ? [[x0(), Y], [x0() + n.v * U, Y], apexA()[0]] : [[x0(), Y], [x0(), Y], [x0(), Y]]), { c: 'green', w: 0, fill: 0.2 });
          const a = s.line(() => [x0(), Y - (n.v < 7 ? 6 : 18)], () => apexA()[0], { c: 'gold', w: 16 });
          const b = s.line(() => [x0() + n.v * U, Y - (n.v < 7 ? 6 : 18)], () => apexA()[1], { c: 'pink', w: 16 });
          s.at(0).group(base, in_, a, b).show(0.4);
          const f = (v) => String(+v.toFixed(1));
          s.label(() => f(n.v), [640, Y + 22], { size: 52, c: 'blue', dir: 'down', gap: 6 }).show();
          s.label(() => `$\\gold{3}+\\pink{4}${n.v < 6.999 ? '>' : n.v > 7.001 ? '<' : '='}\\blue{${f(n.v)}}$`, [440, 105], { size: 84 }).show(0.4, { delay: 0.3 });
          s.label(() => `$\\${n.v < 6.999 ? 'green{\\textsf{围成了}}' : 'red{\\textsf{围不成}}'}$`, [900, 105], { size: 64 }).show(0.4, { delay: 0.6 });
          s.at('touch', -1.1);
          n.to(7, 1);
          s.at('touch').group(a, b).pulse(0.8, { by: 1.5 });
          s.at('six', 0.2);
          n.to(6, 1.3);
          s.at('up', 0.4).group(in_).pulse(0.6);
          in_.fill(0.5, 0.4);
          in_.fill(0.2, 0.6, { delay: 0.6 });
          s.at('rule').group(a, b).signal(1.1, { c: 'ink', gap: 0.7 });
          s.at('rule', 1.6).group(base).signal(1.1, { c: 'ink' });
          s.at('why', 0.6);
          n.to(5, 1.2);
          s.at('why', 2.2).group(base).signal(1, { c: 'ink' });
          s.at('why', 3.6).group(a).signal(0.9, { c: 'ink' });
          s.at('why', 4.4).group(b).signal(1, { c: 'ink', back: true });
        },
      },
      {
        title: '撕下三个角',
        say: '边有边的规矩，角也有角的规矩。随便画一个三角形，[tear]把三个角撕下来，[join]尖对尖，边挨边，拼到一起。[line]你看，正好拼成一条直线！[flat]两条边摆成一条直线，是平角，180 度。[sum]所以，三个角加起来，就是 180 度。',
        draw(s) {
          const B = [310, 350];
          const C = [960, 350];
          const A = [530, 40];
          const [b, a, c] = angles(A, B, C);
          const O = [640, 595];
          const r = 145;
          const go = range(3).map(() => s.num(0));
          const V = [B, A, C];
          const from = [-b, Math.atan2(C[1] - A[1], C[0] - A[0]), -PI];
          const to = [-PI, -PI + b, -c];
          const span = [b, a, c];
          const off = [[-46, 30], [0, -10], [46, 30]];
          const body = s.poly([A, B, C], { c: 'dim', w: 5, fill: 0.14 });
          const pieces = range(3).map((i) => {
            const p = () => { const q = go[i].v; const w = 4 * q * (1 - q); return [lerp(V[i][0], O[0], q) + off[i][0] * w, lerp(V[i][1], O[1], q) + off[i][1] * w]; };
            const t = () => lerp(from[i], to[i], go[i].v);
            return s.sector(p, r, t, () => t() + span[i], { c: COL[i], fill: 0.5, w: 4 });
          });
          s.at(0).group(body).draw(0.9);
          s.at('tear', -0.6).group(pieces).show(0.4, { gap: 0.25 });
          s.at('tear', 0.5).group(pieces).pulse(0.7, { by: 1.8, gap: 0.2 });
          s.at('join', -0.2);
          body.dim(0.3);
          s.stagger([0, 1, 2], 0.75, (i) => go[i].to(1, 1.3));
          const line = s.line([360, 595], [920, 595], { c: 'ink', w: 6 });
          s.at('line').group(line).draw(0.9);
          line.pulse(0.8, { by: 1.8, delay: 0.9 });
          s.at('flat').group(s.label('$180^\\circ$', [820, 530], { size: 72, dir: 'right', gap: 0 })).pop();
          s.at('sum').group(pieces).pulse(0.7, { by: 2, gap: 0.3 });
        },
        ask: { q: '换一个又大又扁的三角形，三个角加起来会怎样？', options: ['三角形大，加起来也更大', '还是 180 度'], answer: 1, why: '光试一个可不够。我们把三角形拉扁、拉高、拽歪，一边变一边拼。' },
      },
      {
        title: '怎么拽都一样',
        say: '左边是三角形，右边是它的三个角拼在一起。[down]压扁它，上面的角变大，下面两个变小；[up]拉高它，上面的角变尖了；[side]再把它拽到一边去。[same]三个角大的大、小的小，可是拼起来，[line]永远是一条直线，永远是 180 度。',
        draw(s) {
          const B = [110, 500];
          const C = [640, 500];
          const x = s.num(330, { min: 20, max: 720, step: 5, label: '顶点往左往右', fmt: (v) => (v < 200 ? '偏左' : v > 550 ? '偏右' : '中间') });
          const y = s.num(200);
          const A = () => [x.v, y.v];
          const g = () => angles(A(), B, C);
          const O = [980, 400];
          const tri = s.poly(() => [A(), B, C], { c: 'dim', w: 6, fill: 0.12 });
          const inT = [
            s.sector(B, 70, () => -g()[0], 0, { c: COL[0], fill: 0.5, w: 3 }),
            s.sector(A, 70, () => Math.atan2(C[1] - y.v, C[0] - x.v), () => Math.atan2(C[1] - y.v, C[0] - x.v) + g()[1], { c: COL[1], fill: 0.5, w: 3 }),
            s.sector(C, 70, -PI, () => -PI + g()[2], { c: COL[2], fill: 0.5, w: 3 }),
          ];
          const fan = [
            s.sector(O, 210, -PI, () => -PI + g()[0], { c: COL[0], fill: 0.5, w: 4 }),
            s.sector(O, 210, () => -PI + g()[0], () => -g()[2], { c: COL[1], fill: 0.5, w: 4 }),
            s.sector(O, 210, () => -g()[2], 0, { c: COL[2], fill: 0.5, w: 4 }),
          ];
          s.at(0).group(tri, inT).show(0.4);
          s.at(1.2).group(fan).show(0.4, { gap: 0.2 });
          const line = s.line([740, 400], [1220, 400], { c: 'ink', w: 6 });
          s.at(1.9).group(line).draw(0.5);
          const nums = s.label(() => {
            const [b, , c] = g();
            const [p, q] = [Math.round(deg(b)), Math.round(deg(c))];
            return `$\\gold{${p}^\\circ}+\\pink{${180 - p - q}^\\circ}+\\blue{${q}^\\circ}=180^\\circ$`;
          }, [972, 485], { size: 46 });
          s.at(2.4).group(nums).show();
          s.at('down');
          y.to(400, 1.6);
          s.at('up');
          y.to(70, 1.8);
          s.at('side');
          y.to(170, 1.6);
          x.to(60, 1.8);
          s.at('same');
          x.to(690, 2.6);
          s.at('line').group(line).pulse(0.9, { by: 2 });
          s.at('line', 0.8);
          x.to(440, 2);
          nums.pulse(0.8, { by: 1.12, delay: 0.4 });
        },
      },
      {
        title: '看最大的角',
        say: '给三角形起名字，只看最大的那个角。[ac]最大的角是锐角，就叫锐角三角形；[rt]是直角，叫直角三角形；[ob]是钝角，叫钝角三角形。[two]会不会有两个直角呢？[up]两条边都直直地往上走，永远碰不了头，围不起来。所以直角和钝角，最多只能有一个。',
        draw(s) {
          const B = [190, 490];
          const C = [590, 490];
          const x = s.num(400, { min: 90, max: 690, step: 10, label: '顶点往左往右', fmt: () => '' });
          const A = () => [x.v, 185];
          const g = () => angles(A(), B, C);
          const big = () => { const q = g(); return q.indexOf(Math.max(...q)); };
          const right = () => Math.abs(Math.max(...g()) - PI / 2) < 0.004;
          const tri = s.poly(() => [A(), B, C], { c: 'ink', w: 7, fill: 0.1 });
          const mark = s.custom((ctx, { c }) => {
            const i = big();
            const O = [B, A(), C][i];
            const [P, Q] = [[A(), C], [B, C], [B, A()]][i];
            const u = (T) => { const L = Math.hypot(T[0] - O[0], T[1] - O[1]); return [(T[0] - O[0]) / L, (T[1] - O[1]) / L]; };
            const [p, q] = [u(P), u(Q)];
            ctx.strokeStyle = c('green');
            ctx.fillStyle = c('green', 0.35);
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(...O);
            if (right()) for (const [m, n] of [[1, 0], [1, 1], [0, 1]]) ctx.lineTo(O[0] + 52 * (m * p[0] + n * q[0]), O[1] + 52 * (m * p[1] + n * q[1]));
            else {
              const [t0, t1] = [Math.atan2(p[1], p[0]), Math.atan2(q[1], q[0])];
              let d = t1 - t0;
              if (d > PI) d -= 2 * PI;
              if (d < -PI) d += 2 * PI;
              for (const k of range(31)) ctx.lineTo(O[0] + 72 * Math.cos(t0 + (d * k) / 30), O[1] + 72 * Math.sin(t0 + (d * k) / 30));
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          });
          const name = s.label(() => (right() ? '直角三角形' : Math.max(...g()) < PI / 2 ? '锐角三角形' : '钝角三角形'), [390, 80], { size: 64, c: 'green' });
          const num = s.label(() => `最大的角 $${right() ? 90 : Math.round(deg(Math.max(...g())))}^\\circ$`, [390, 565], { size: 48, c: 'green' });
          s.at(0).group(tri, mark).show(0.4);
          s.at(1).group(num).show();
          s.at('ac').group(name).pop();
          x.to(350, 1);
          s.at('rt', -0.4);
          x.to(190, 1.2);
          s.at('ob', -0.1);
          x.to(100, 1.2);
          const up = s.num(0);
          const [G, H] = [[830, 490], [1130, 490]];
          const base = s.line(G, H, { c: 'ink', w: 7 });
          const l = [G, H].map((q) => s.line(q, () => [q[0], q[1] - up.v], { c: 'gold', w: 7 }));
          const sq = [s.right([G[0] + 60, G[1]], G, [G[0], G[1] - 60], { r: 44, w: 5, c: 'green' }), s.right([H[0] - 60, H[1]], H, [H[0], H[1] - 60], { r: 44, w: 5, c: 'green' })];
          s.at('two', 0.4).group(base, l, sq).show(0.4);
          up.to(150, 0.8);
          s.at('up');
          up.to(620, 3);
          s.at('up', 1.4).group(s.label('碰不上', [980, 250], { size: 60, c: 'red' })).pop();
          s.at('up', 4.2).group(sq).pulse(0.9, { by: 1.8 });
        },
      },
      {
        title: '推不动的形状',
        say: '三根小棒钉在一起，还有个大本事：[push]使劲推，它也不变形。[bike]自行车的车架，[roof]屋顶的大梁，都藏着三角形。[fin]记住这两条规矩：两条短边加起来，要比长边长；三个角加起来，总是 180 度。',
        draw(s) {
          const T = [[190, 480], [510, 480], [310, 230]];
          const jig = s.num(0);
          const sh = () => 7 * Math.sin(jig.v * 26) * (jig.v > 0 && jig.v < 1 ? 1 : 0);
          const p = (i) => () => [T[i][0] + sh(), T[i][1]];
          const bars = [s.line(p(0), p(1), { c: 'blue', w: 16 }), s.line(p(0), p(2), { c: 'gold', w: 16 }), s.line(p(2), p(1), { c: 'pink', w: 16 })];
          const nails = range(3).map((i) => s.dot(p(i), { c: 'ink', r: 12 }));
          s.at(0).group(bars, nails).show(0.4, { gap: 0.1 });
          const arr = s.arrow(() => [80 + 40 * Math.sin(jig.v * 26), 300], () => [215 + 12 * Math.sin(jig.v * 26), 300], { c: 'red', w: 9 });
          s.at('push', -0.2).group(arr).draw(0.4);
          jig.to(1, 2, { ease: 'lin', delay: 0.2 });
          s.label('不变形', [350, 560], { size: 50, c: 'green' }).pop(0.4, { delay: 2 });
          // 自行车
          const hub = [690, 330];
          const fr = [1090, 330];
          const bb = [850, 335];
          const seat = [805, 180];
          const head = [1030, 180];
          const wheel = [hub, fr].map((q) => s.circle(q, 92, { c: 'dim', w: 6 }));
          const frame = [s.poly([seat, bb, head], { c: 'green', w: 9, fill: 0.25 }), s.poly([hub, bb, seat], { c: 'green', w: 9, fill: 0.25 })];
          const rest = [s.line(head, fr, { c: 'dim', w: 8 }), s.path([[1010, 130], [1060, 130]], { c: 'dim', w: 8 }), s.line(head, [1022, 130], { c: 'dim', w: 8 }), s.line([775, 150], [835, 150], { c: 'dim', w: 10 }), s.line(seat, [799, 150], { c: 'dim', w: 8 })];
          s.at('bike').group(wheel, rest).show(0.3);
          s.at('bike', 0.2).group(frame).draw(0.8, { gap: 0.3 });
          // 屋顶
          const roof = [s.poly([[690, 545], [1090, 545], [890, 450]], { c: 'green', w: 9, fill: 0.25 }), s.line([890, 450], [890, 545], { c: 'green', w: 7 }), s.path([[720, 545], [720, 625], [1060, 625], [1060, 545]], { c: 'dim', w: 6 })];
          s.at('roof').group(roof).draw(0.8, { gap: 0.1 });
          s.at('fin').group(bars).pulse(0.9, { by: 1.6, gap: 0.3 });
          const cs = angles(T[2], T[0], T[1]);
          const secs = [s.sector(T[0], 62, -cs[0], 0, { c: COL[0], fill: 0.6, w: 3 }), s.sector(T[2], 62, Math.atan2(250, 200), Math.atan2(250, 200) + cs[1], { c: COL[1], fill: 0.6, w: 3 }), s.sector(T[1], 62, -PI, -PI + cs[2], { c: COL[2], fill: 0.6, w: 3 })];
          s.at('fin', 3.6).group(secs).pop(0.4, { gap: 0.3 });
        },
      },
    ],
  };
};
