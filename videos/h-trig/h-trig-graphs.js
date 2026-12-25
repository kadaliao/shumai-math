// 三角函数的图象与性质
// 核心画面：灯塔匀速转，墙上的光点越跑越快，到 90 度被甩出墙外；把正弦曲线描在透明纸上滑动，滑满一圈才跟自己重合
export default ({ PI, TAU, range, clamp }) => {
  const f2 = (v) => (Math.abs(v) < 0.005 ? '0.00' : v.toFixed(2));
  const even = (v) => (Math.round((v / PI) * 2) % 2 ? '' : xfmt(v));
  const xfmt = (v) => {
    const n = Math.round((v / PI) * 2);
    if (!n) return '0';
    const a = Math.abs(n);
    const sg = n < 0 ? '−' : '';
    return a % 2 ? `${sg}${a === 1 ? '' : a}π/2` : `${sg}${a === 2 ? '' : a / 2}π`;
  };

  return {
    scenes: [
      {
        title: '跑掉的光点',
        say: '海边有座灯塔，灯光匀速地转。[wall]旁边是一堵很长很长的墙，[spot]光照在墙上，是一个亮点。灯转得不快不慢，[fast]亮点却越跑越快。[far]转到 80 度，它已经跑到了画面外面。[q]灯再转一点点，到 90 度，亮点在哪儿？',
        draw(s) {
          const g = s.plane({ x: [-1.2, 4], y: [-0.9, 5.4], box: [120, 10, 1040, 630], axes: false });
          const L = [0, 0];
          const a = s.num(0);
          const T = () => Math.tan(a.v);
          s.at(0);
          g.line([-1.1, 0], [3.9, 0], { c: 'faint', w: 3 }).draw(0.6);
          // 灯塔：俯视图里就是中间的一盏灯
          const lamp = g.dot(L, { c: 'gold', r: 20 });
          lamp.pop(0.4, { delay: 0.2 });
          const name = g.label('灯塔', [0, -0.3], { size: 38, c: 'dim', dir: 'down', gap: 8 });
          name.show(0.4, { delay: 0.4 });
          const beam = g.custom((ctx, { P, c, t }) => {
            const [x, y] = P(L);
            if (t > s.marks.wall + 0.5) {
              // 墙立起来以后，光就被墙挡住
              ctx.beginPath();
              ctx.rect(-20, -20, P([1, 0])[0] + 20, 760);
              ctx.clip();
            }
            const R = 1500;
            for (const [w, al] of [[0.05, 0.12], [0.025, 0.22]]) {
              ctx.fillStyle = c('gold', al);
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x + R * Math.cos(a.v - w), y - R * Math.sin(a.v - w));
              ctx.lineTo(x + R * Math.cos(a.v + w), y - R * Math.sin(a.v + w));
              ctx.fill();
            }
          });
          beam.show(0.4, { delay: 0.5 });
          s.at(0.9);
          a.to(0.9, 1.6);
          a.to(0, 1.2, { delay: 1.7 });
          s.at('wall', 0.2);
          const wall = g.line([1, -0.7], [1, 5.6], { c: 'blue', w: 9 });
          wall.draw(1);
          g.label('墙', [1, -0.5], { size: 38, c: 'blue', dir: 'right', gap: 20 }).show(0.4, { delay: 0.6 });
          s.at('spot');
          const dot = g.dot(() => [1, T()], { c: 'gold', r: 17 });
          dot.pop();
          const go = Math.max(4, s.marks.far - s.t + 0.3);
          // 每 10 度留一个脚印：间隔越来越大
          const marks = range(1, 9).map((k) => [k, Math.tan((k * PI) / 18)]);
          const deg = s.label(() => `${Math.round((a.v * 180) / PI)}°`, [930, 220], { size: 96, c: 'gold' });
          deg.show(0.4);
          a.to((80 * PI) / 180, go, { ease: 'lin', delay: 0.4 });
          marks.forEach(([k, y]) => {
            if (y < 5.4) g.dot([1, y], { c: 'pink', r: 8 }).show(0.2, { delay: 0.4 + (go * k) / 8 });
          });
          s.at('fast', 0.6);
          s.label('每 10° 一个脚印', [930, 350], { size: 40, c: 'pink' }).show(0.4);
          s.at('q');
          a.to((88 * PI) / 180, 1.8);
          const q = s.label('90° ?', [930, 480], { size: 80, c: 'ink', weight: 700 });
          q.pop(0.5, { delay: 0.8 });
          q.pulse(0.8, { by: 1.15, delay: 1.8 });
        },
        ask: { q: '灯光正好转到 90 度时，墙上的亮点在哪儿？', options: ['在墙的最高处', '墙上找不到它', '回到了出发的地方'], answer: 1, why: '这时灯光和墙平行，永远碰不上。$\\tan90^\\circ$ 没有意义，说的就是这件事。' },
      },
      {
        title: '断开的曲线',
        say: '把亮点的高度记下来，横着是角，竖着是高度，这就是正切曲线。[up]它一路往上冲，[break]到 90 度，光和墙平行，亮点没有了，曲线在这里断开。[back]灯的背面也有一束光，刚过 90 度，它从墙的最下面冒出来，[again]又重演一遍。[pi]所以正切转半圈就重复，周期是{$\\pi$|派}。',
        draw(s) {
          const V = 3.1;
          const l = s.plane({ x: [-1.05, 1.25], y: [-V, V], box: [40, 15, 250, 610], axes: false });
          const g = s.plane({ x: [-0.9, 5.1], y: [-V, V], box: [400, 15, 830, 610], xstep: PI / 2, xfmt: even, ystep: 1, size: 28, grid: false });
          const a = s.num(0, { min: 0, max: 4.7, step: 0.01, label: '灯转过的角', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const uy = l.u;
          const T = () => Math.tan(a.v);
          const seen = () => Math.abs(T()) < V && Math.abs(Math.cos(a.v)) > 0.02;
          s.at(0);
          const lamp = l.dot([0, 0], { c: 'gold', r: 13 });
          const beam = s.custom((ctx, { c }) => {
            const [x, y] = l.P([0, 0]);
            for (const [d, col, al] of [[0, 'gold', 0.8], [PI, 'orange', 0.8]]) {
              // 光束走到墙为止；朝另一边的那束只画一小段
              const cs = Math.cos(a.v + d);
              const near = Math.abs(cs) < 0.05;
              const len = near ? 640 : cs > 0 ? uy / cs : 90;
              ctx.strokeStyle = c(col, near || cs > 0 ? al : 0.25);
              ctx.lineWidth = 5;
              ctx.beginPath();
              ctx.moveTo(x, y);
              ctx.lineTo(x + len * Math.cos(a.v + d), y - len * Math.sin(a.v + d));
              ctx.stroke();
            }
          });
          s.group(lamp, beam).show(0.4);
          l.line([1, -V], [1, V], { c: 'blue', w: 7 }).draw(0.6);
          g.draw(0.8);
          const spot = l.dot(() => [1, clamp(T(), -V - 1, V + 1)], { c: 'gold', r: 13 });
          spot.show(0.3, { delay: 0.4 });
          const link = s.custom((ctx, { c }) => {
            if (!seen()) return;
            const p = l.P([1, T()]);
            const q = g.P([a.v, T()]);
            ctx.strokeStyle = c('gold', 0.6);
            ctx.lineWidth = 2.5;
            ctx.setLineDash([8, 8]);
            ctx.beginPath();
            ctx.moveTo(p[0] + 14, p[1]);
            ctx.lineTo(q[0] - 10, q[1]);
            ctx.stroke();
          });
          link.show(0.3, { delay: 0.8 });
          const trace = s.custom((ctx, { c }) => {
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 6;
            ctx.lineJoin = 'round';
            ctx.save();
            ctx.beginPath();
            ctx.rect(380, 12, 870, 616);
            ctx.clip();
            ctx.beginPath();
            let pen = false;
            for (let x = 0; x <= a.v + 1e-9; x += 0.008) {
              const y = Math.tan(x);
              if (Math.abs(y) > V + 1.5 || Math.abs(Math.cos(x)) < 0.02) pen = false;
              else {
                const [X, Y] = g.P([x, y]);
                if (pen) ctx.lineTo(X, Y);
                else ctx.moveTo(X, Y);
                pen = true;
              }
            }
            ctx.stroke();
            ctx.restore();
          });
          trace.show(0.2);
          const me = s.custom((ctx, { c }) => {
            if (!seen()) return;
            const [x, y] = g.P([a.v, T()]);
            ctx.fillStyle = c('gold');
            ctx.beginPath();
            ctx.arc(x, y, 11, 0, 7);
            ctx.fill();
          });
          me.show(0.2);
          s.at(0.9);
          a.to(PI / 4, Math.max(2, s.marks.up - 1.3), { ease: 'lin' });
          s.at('up');
          a.to(1.5, Math.max(1.4, s.span('up', 'break') - 0.1), { ease: 'lin' });
          s.at('break');
          a.to(PI / 2, 0.7);
          const cut = g.line([PI / 2, -V], [PI / 2, V], { c: 'red', w: 4, dash: true });
          cut.draw(0.7, { delay: 0.6 });
          g.label('$\\frac{\\pi}{2}$', [PI / 2, 0], { size: 40, c: 'red', dir: 'dr', gap: 8 }).show(0.4, { delay: 1 });
          s.at('back', 0.8);
          a.to(1.93, 2.2, { ease: 'lin' });
          s.at('again', -0.6);
          a.to(4.5, Math.max(3, s.marks.pi - s.t + 0.6), { ease: 'lin' });
          g.line([(3 * PI) / 2, -V], [(3 * PI) / 2, V], { c: 'red', w: 4, dash: true }).draw(0.7, { delay: 2.4 });
          s.at('pi', 0.4);
          g.arrow([0, -2.3], [PI, -2.3], { c: 'green', w: 6, both: true }).draw(0.7);
          g.label('$\\pi$', [PI * 0.25, -2.3], { size: 50, c: 'green', dir: 'up' }).show(0.4, { delay: 0.4 });
        },
      },
      {
        title: '越升越小？',
        say: '这里有个坑。正切每一段都在上升，能不能说它在整个定义域里递增？[p1]取 45 度，高度是 1。[p2]再取 135 度，角变大了，[down]高度却是负 1，反倒变小了。[why]因为中间隔着一道断崖，掉下去过一次。[ok]所以只能说：每一段里，各自递增。',
        draw(s) {
          const V = 3.1;
          const g = s.plane({ x: [-1.75, 4.9], y: [-V, V], box: [110, 15, 1060, 610], xstep: PI / 2, xfmt: even, ystep: 1, size: 30, grid: false });
          s.at(0);
          g.draw(0.7);
          const cuts = [-1, 1, 3].map((k) => g.line([(k * PI) / 2, -V], [(k * PI) / 2, V], { c: 'red', w: 3, dash: true }));
          s.group(cuts).show(0.4, { delay: 0.3 });
          g.label('$\\frac{\\pi}{2}$', [PI / 2, 0], { size: 40, c: 'red', dir: 'dr', gap: 8 }).show(0.4, { delay: 0.5 });
          const seg = (k) => g.param((t) => [k * PI + Math.atan(t), t], [-V, V], { c: 'gold', w: 6, n: 120 });
          const parts = [seg(0), seg(1)];
          s.group(parts).draw(1.2, { gap: 0.9, delay: 0.5 });
          s.at(3.2);
          s.group(parts).signal(1.2, { gap: 1, c: 'ink' });
          s.at('p1');
          const A = [PI / 4, 1];
          const B = [(3 * PI) / 4, -1];
          g.line([A[0], 0], A, { c: 'green', w: 6 }).draw(0.4);
          const da = g.dot(A, { c: 'green', r: 14 });
          da.pop(0.4, { delay: 0.3 });
          g.label('$45^\\circ$', [A[0], 0], { size: 40, c: 'green', dir: 'down', gap: 10 }).show(0.3);
          g.label('高 $1$', A, { size: 44, c: 'green', dir: 'right', gap: 24 }).show(0.4, { delay: 0.6 });
          s.at('p2');
          g.line([B[0], 0], B, { c: 'pink', w: 6 }).draw(0.4);
          const db = g.dot(B, { c: 'pink', r: 14 });
          db.pop(0.4, { delay: 0.3 });
          g.label('$135^\\circ$', [B[0], 0], { size: 40, c: 'pink', dir: 'up', gap: 10 }).show(0.3);
          g.label('高 $-1$', B, { size: 44, c: 'pink', dir: 'right', gap: 24 }).show(0.4, { delay: 0.8 });
          s.at('down', 0.2);
          const go = g.arrow(A, B, { c: 'ink', w: 5 });
          go.draw(0.9);
          s.at('why', 0.2);
          cuts[1].pulse(1, { by: 2.6 });
          go.dim(0.35);
          s.at('why', 1.2);
          const u = s.num(0);
          const ball = g.dot(() => {
            const y = u.v < 0.5 ? 1 + (V - 1) * (u.v / 0.5) : -V + (V - 1) * ((u.v - 0.5) / 0.5);
            return u.v < 0.5 ? [Math.atan(y), y] : [PI + Math.atan(y), y];
          }, { c: 'ink', r: 12 });
          ball.show(0.1);
          u.to(0.499, 0.8, { ease: 'in' });
          u.to(0.501, 0.01, { delay: 0.85 });
          u.to(1, 0.8, { ease: 'out', delay: 0.9 });
          ball.hide(0.3, { delay: 1.8 });
          s.at('ok');
          parts[0].color('green');
          parts[0].pulse(0.9, { by: 1.7 });
          parts[1].color('pink', 0.4, { delay: 1 });
          parts[1].pulse(0.9, { by: 1.7, delay: 1 });
        },
      },
      {
        title: '五个点',
        say: '换成正弦就不会跑掉。它记的是圆上那个点的高度，[band]最高 1，最低负 1，出不了这条带子。[five]画它只要五个点：0，[top]最高点，[mid]回到 0，[low]最低点，[end5]再回到 0。每隔四分之一圈一个，[join]连成一条波，这是一个周期。',
        draw(s) {
          const R = 170;
          const C = [215, 320];
          const g = s.plane({ x: [-0.35, TAU + 0.5], y: [-1.45, 1.45], box: [445, 73.5, 800, 493], xstep: PI / 2, xfmt, ystep: 1, size: 30, grid: false });
          const a = s.num(0, { min: 0, max: TAU, step: 0.01, label: '转过的角', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const P = () => [C[0] + R * Math.cos(a.v), C[1] - R * Math.sin(a.v)];
          s.at(0);
          s.circle(C, R, { c: 'violet', w: 4 }).draw(0.8);
          g.draw(0.8);
          const ray = s.line(C, P, { c: 'dim', w: 4 });
          const h = s.line(() => [P()[0], C[1]], P, { c: 'pink', w: 8 });
          const me = s.dot(P, { c: 'gold', r: 13 });
          s.group(ray, h, me).show(0.4, { delay: 0.5 });
          a.to(PI * 0.35, 1.6, { delay: 1 });
          s.at('band', -0.2);
          const band = g.rect(0, -1, TAU + 0.35, 2, { c: 'green', fill: 0.09, w: 3 });
          band.draw(1);
          a.to(TAU, 2.2);
          a.to(0, 0.01, { delay: 2.25 });
          s.at('five', 0.6);
          const wave = g.curve(Math.sin, [0, () => Math.max(0.002, a.v)], { c: 'pink', w: 6 });
          const put = (k) => {
            const x = (k * PI) / 2;
            if (k) a.to(x, 0.7);
            const d = g.dot([x, Math.sin(x)], { c: 'gold', r: 14 });
            d.pop(0.4, { delay: k ? 0.5 : 0 });
            s.line(P, () => g.P([a.v, Math.sin(a.v)]), { c: 'gold', w: 2.5, dash: true }).show(0.2).hide(0.3, { delay: 0.9 });
          };
          put(0);
          s.at('top', -0.2);
          put(1);
          s.at('mid', -0.2);
          put(2);
          s.at('low', -0.2);
          put(3);
          s.at('end5', -0.2);
          put(4);
          s.at('join', -0.3);
          a.to(0, 0.01);
          wave.show(0.1, { delay: 0.05 });
          a.to(TAU, 1.8, { delay: 0.1 });
          s.at('join', 1.7);
          s.tex('y=\\sin x', [845, 600], { size: 48, c: 'pink' }).show(0.4);
        },
        ask: { q: '把这条波描在透明纸上，往左滑。至少滑多远，才能跟原来的完全重合？', options: ['$\\pi$', '$2\\pi$', '$\\frac{\\pi}{2}$'], answer: 1, why: '正弦的点要转满一整圈，高度才会重演。滑 $\\pi$ 的时候，山峰正好对着山谷。' },
      },
      {
        title: '滑动透明纸',
        say: '把纸上的波往左滑。[q1]滑{$\\frac{\\pi}{2}$|二分之派}，对不上原来的，却正好是余弦曲线。[q2]滑{$\\pi$|派}，山峰对着山谷，也不行。[q4]一直滑满{$2\\pi$|二派}，才严丝合缝。[t]这就是正弦的最小正周期。',
        draw(s) {
          const g = s.plane({ x: [-0.3 - PI, 2.5 * PI], y: [-1.75, 1.75], box: [50, 40, 1180, 440], xstep: PI / 2, xfmt, ystep: 1, size: 28, grid: false });
          const m = s.num(0, { min: 0, max: TAU, step: 0.01, label: '往左滑', fmt: (v) => `${(v / PI).toFixed(2)}π` });
          s.at(0);
          g.draw(0.6);
          const base = g.curve(Math.sin, [-PI - 0.3, 2.5 * PI], { c: 'pink', w: 6 });
          base.draw(0.9);
          const paper = g.curve((x) => Math.sin(x + m.v), [-PI - 0.3, 2.5 * PI], { c: 'gold', w: 6 });
          // 盯住一座山峰：它被带着走了多远
          const top = g.dot(() => [(5 * PI) / 2 - m.v, 1], { c: 'gold', r: 13 });
          const way = g.arrow(() => [(5 * PI) / 2, 1.38], () => [(5 * PI) / 2 - Math.max(m.v, 0.05), 1.38], { c: 'gold', w: 5 });
          s.at(1);
          paper.show(0.3);
          top.pop(0.4, { delay: 0.2 });
          const say = s.label(() => {
            const k = m.v / PI;
            const near = (v) => Math.abs(k - v) < 0.02;
            if (near(0) || near(2)) return '完全重合';
            if (near(0.5)) return '$y=\\sin(x+\\frac{\\pi}{2})=\\cos x$';
            if (near(1)) return '山峰对山谷';
            return '对不上';
          }, [640, 560], { size: 54, c: 'gold' });
          s.at('q1', -0.7);
          way.show(0.3);
          m.to(PI / 2, 1.3);
          say.show(0.4, { delay: 0.4 });
          s.at('q2', -0.4);
          m.to(PI, 1);
          s.at('q4', -0.1);
          m.to(TAU, 1.9);
          s.at('q4', 1.8);
          say.pulse(0.8, { by: 1.15 });
          s.at('t', 0.2);
          way.color('green');
          g.label(() => (Math.abs(m.v - TAU) < 0.06 ? '$T=2\\pi$' : ' '), [1.5 * PI, 1.4], { size: 48, c: 'green', dir: 'up', gap: 6 }).show(0.4);
          s.at('t', 1.6);
          s.group(base, paper).signal(1.6, { c: 'ink' });
        },
      },
      {
        title: '转一转，折一折',
        say: '除了滑，还能转。[pin]在它跟横轴相交的地方钉一颗钉，转半圈，还是它自己，这叫对称中心。[fold]也能对折。折痕随便放，两边对不上；[move]挪到最高点，左右一模一样，这叫对称轴。[both]最高点、最低点的位置，都是对称轴。',
        draw(s) {
          const g = s.plane({ x: [-0.3 - PI, 2.5 * PI], y: [-1.75, 1.75], box: [50, 40, 1180, 440], xstep: PI / 2, xfmt, ystep: 1, size: 28, grid: false });
          const x0 = s.num(0.7, { min: 0, max: TAU, step: PI / 40, label: '折痕的位置', fmt: (v) => `${(v / PI).toFixed(2)}π` });
          const f = s.num(1); // 对折：1 是原样，-1 是翻过去
          const w = s.num(0); // 绕 (π,0) 转
          s.at(0);
          g.show(0.3);
          g.curve(Math.sin, [-PI - 0.3, 2.5 * PI], { c: 'pink', w: 6 }).draw(0.9);
          s.at('pin', -0.2);
          const pin = g.dot([PI, 0], { c: 'ink', r: 15 });
          pin.pop(0.4);
          // 在屏幕上真的转半圈，所以要按横竖比例换算
          const k = g.uy / g.u;
          const spin = g.param((t) => {
            const y = -Math.sin(t) * k;
            return [PI + t * Math.cos(w.v) - y * Math.sin(w.v), (t * Math.sin(w.v) + y * Math.cos(w.v)) / k];
          }, [0, PI], { c: 'gold', w: 7 });
          spin.show(0.3, { delay: 1.4 });
          w.to(-PI, 1.8, { delay: 2.4 });
          const t1 = s.label('对称中心：跟横轴的交点', [640, 560], { size: 44, c: 'ink' });
          t1.show(0.4, { delay: 4.3 });
          s.at('fold', -0.1);
          s.group(pin, spin, t1).hide(0.3);
          const on = () => Math.abs(Math.cos(x0.v)) < 0.03;
          const line = g.line(() => [x0.v, -1.7], () => [x0.v, 1.7], { c: 'green', w: 7 });
          line.draw(0.6);
          const half = g.param((t) => [x0.v + t * f.v, Math.sin(x0.v + t)], [0, () => Math.min(2.5 * PI - x0.v, x0.v + PI + 0.3)], { c: 'gold', w: 7 });
          half.show(0.2, { delay: 0.5 });
          f.to(-1, 1.4, { delay: 0.7 });
          s.label(() => (on() ? '左右一模一样' : '对不上'), [640, 560], { size: 50, c: 'green' }).show(0.4, { delay: 1.9 });
          s.at('move', -0.1);
          x0.to(PI / 2, 1.6);
          s.at('move', 1.7);
          line.pulse(0.9, { by: 1.7 });
          s.at('both');
          x0.to((3 * PI) / 2, 1.8);
          s.group([-PI / 2, PI / 2, (5 * PI) / 2 - 0.02].map((x) => g.line([x, -1.4], [x, 1.4], { c: 'green', w: 3, dash: true }))).draw(0.5, { gap: 0.4, delay: 0.6 });
        },
      },
      {
        title: '同一盏灯',
        say: '现在看懂那座灯塔了：[sin]盯着灯光末端的高度，是正弦，来回起伏，永远不出界。[tan]盯着墙上的亮点，是正切，每半圈就被甩出去一次。[end2]转圈的东西都会重演，图象不过是把圆摊开给你看。',
        draw(s) {
          const V = 1.9;
          const l = s.plane({ x: [-1.2, 1.25], y: [-V, V], box: [20, 15, 340, 560], axes: false });
          const g = s.plane({ x: [-0.4, TAU + 0.5], y: [-V, V], box: [420, l.box[1], 820, l.box[3]], xstep: PI / 2, xfmt, ystep: 1, size: 28, grid: false });
          const a = s.num(0.6, { min: 0, max: TAU, step: 0.01, label: '灯转过的角', fmt: (v) => `${Math.round((v * 180) / PI)}°` });
          const S = () => Math.sin(a.v);
          const T = () => Math.tan(a.v);
          const ok = () => Math.abs(T()) < V && Math.abs(Math.cos(a.v)) > 0.02;
          s.at(0);
          g.draw(0.7);
          l.circle([0, 0], 1, { c: 'violet', w: 4 }).draw(0.8);
          l.line([1, -V], [1, V], { c: 'blue', w: 6 }).draw(0.8);
          l.line([0, 0], () => [Math.cos(a.v), S()], { c: 'gold', w: 6 }).show(0.3);
          a.to(0, 1.2, { delay: 0.6 });
          s.at('sin');
          const tip = l.dot(() => [Math.cos(a.v), S()], { c: 'pink', r: 13 });
          tip.pop();
          const c1 = g.curve(Math.sin, [0, () => Math.max(0.002, a.v)], { c: 'pink', w: 6 });
          c1.show(0.1);
          const d1 = g.dot(() => [a.v, S()], { c: 'pink', r: 11 });
          d1.show(0.2);
          s.line(() => l.P([Math.cos(a.v), S()]), () => g.P([a.v, S()]), { c: 'pink', w: 2.5, dash: true }).show(0.3);
          const d = Math.max(3.5, s.span('sin', 'tan') - 0.3);
          a.to(TAU, d, { ease: 'lin' });
          s.at('tan', 0.1);
          a.to(0, 0.5);
          c1.hide(0.2);
          const full = g.curve(Math.sin, [0, TAU], { c: 'pink', w: 6 });
          full.show(0.2);
          s.at('tan', 0.7);
          const ext = l.custom((ctx, { P, c }) => {
            if (!ok()) return;
            const sg = Math.cos(a.v) > 0 ? 1 : -1;
            const [x0, y0] = P([0, 0]);
            const [x1, y1] = P([1, T()]);
            ctx.strokeStyle = c(sg > 0 ? 'gold' : 'orange', 0.7);
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            ctx.fillStyle = c('green');
            ctx.beginPath();
            ctx.arc(x1, y1, 13, 0, 7);
            ctx.fill();
            const [x2, y2] = g.P([a.v, T()]);
            ctx.beginPath();
            ctx.arc(x2, y2, 11, 0, 7);
            ctx.fill();
          });
          ext.show(0.2);
          const tr = s.custom((ctx, { c }) => {
            ctx.save();
            ctx.beginPath();
            ctx.rect(400, g.box[1], 860, g.box[3]);
            ctx.clip();
            ctx.strokeStyle = c('green');
            ctx.lineWidth = 6;
            ctx.beginPath();
            let pen = false;
            for (let x = 0; x <= a.v + 1e-9; x += 0.008) {
              const y = Math.tan(x);
              if (Math.abs(y) > V + 1 || Math.abs(Math.cos(x)) < 0.02) pen = false;
              else {
                const [X, Y] = g.P([x, y]);
                if (pen) ctx.lineTo(X, Y);
                else ctx.moveTo(X, Y);
                pen = true;
              }
            }
            ctx.stroke();
            ctx.restore();
          });
          tr.show(0.2);
          a.to(TAU, Math.max(4.5, s.marks.end2 + 1.4 - s.t), { ease: 'lin' });
          s.at('end2');
          s.group(s.label('正弦：不出界', [640, 606], { size: 38, c: 'pink' }), s.label('正切：半圈断一次', [1020, 606], { size: 38, c: 'green' })).show(0.4, { gap: 0.8 });
          s.at('end2', 2.6);
          a.to(PI, 2.2);
        },
      },
    ],
  };
};
