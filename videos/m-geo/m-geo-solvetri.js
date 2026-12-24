// 解直角三角形及应用
// 核心画面：两个仰角定死，塔一加高，两个观测点就越离越远，隔到 40 米时塔高就找到了
export default ({ PI, range, lerp }) => {
  const rad = (d) => (d * PI) / 180;
  const R3 = Math.sqrt(3);
  const GY = 556; // 地面
  const K = 14; // 1 米的像素数
  const DX = 970; // 塔的中轴
  const X = 20 * R3; // 塔高
  const xA = (h) => DX - R3 * h * K; // 仰角 30 度的位置
  const xB = (h) => DX - (h / R3) * K; // 仰角 60 度的位置
  // 塔的轮廓：[离中轴多远, 多高]，都以塔高为 1
  const HALF = [[0.13, 0], [0.13, 0.17], [0.17, 0.19], [0.11, 0.26], [0.11, 0.41], [0.148, 0.43], [0.095, 0.5], [0.095, 0.63], [0.125, 0.65], [0.08, 0.72], [0.08, 0.81], [0.1, 0.83], [0, 1]];
  const OUT = [...HALF, ...HALF.slice(0, -1).reverse().map(([a, b]) => [-a, b])];
  const tower = (s, x, h, o = {}) => s.poly(() => {
    const [px, H] = [typeof x === 'function' ? x() : x, (typeof h === 'function' ? h() : h) * K];
    return OUT.map(([a, b]) => [px + a * H, (o.base ?? GY) - b * H]);
  }, { c: 'violet', fill: 0.22, w: 3.5, glow: 0.5, ...o });
  const river = (s) => s.custom((ctx, { t, c }) => {
    ctx.fillStyle = c('blue', 0.22);
    ctx.fillRect(728, GY - 2, 132, 26);
    ctx.strokeStyle = c('blue', 0.9);
    ctx.lineWidth = 3;
    for (const j of [0, 1]) {
      ctx.beginPath();
      for (let x = 728; x <= 860; x += 6) ctx[x === 728 ? 'moveTo' : 'lineTo'](x, GY + 5 + j * 11 + 3 * Math.sin(x / 11 + t * 2.4 + j));
      ctx.stroke();
    }
  });
  const ground = (s, y = GY) => s.line([30, y], [1250, y], { c: 'dim', w: 4 });
  const at = (x, y = GY) => [x, y];
  const m1 = (v) => v.toFixed(1);

  return {
    scenes: [
      {
        title: '过不去的塔',
        say: '河对岸有一座塔。[river]河过不去，塔顶更够不着，想知道它有多高。[tool]手里只有一个量角的仪器，摆在 A 点，[look]对准塔尖：视线和水平线的夹角是 30 度，[name]这个角叫仰角。[ask]就凭它，够不够算出塔高？',
        draw(s) {
          s.at(0);
          ground(s).draw(0.5);
          const tw = tower(s, DX, X);
          tw.draw(1.1);
          s.at('river', -0.2);
          const rv = river(s);
          rv.show(0.5);
          rv.signal(3);
          const br = s.brace([DX + 100, GY], [DX + 100, GY - X * K], { c: 'ink', side: -1, off: 0, h: 22, label: '?', lab: { size: 64 }, lgap: 28 });
          br.draw(0.7, { delay: 1.6 });
          s.at('tool');
          const A = at(130);
          s.person([88, GY], { h: 120, c: 'gold' }).show(0.4);
          s.dot(A, { r: 12, c: 'gold' }).pop(0.5, { delay: 0.6 });
          s.label('$A$', A, { size: 42, dir: 'down', gap: 12, c: 'gold' }).show(0.4, { delay: 0.6 });
          s.at('look');
          const sight = s.line(A, [DX, GY - X * K], { c: 'gold', w: 5 });
          sight.draw(1.1);
          s.at('look', 1.3);
          s.line(A, [560, GY], { c: 'green', w: 5 }).draw(0.6);
          const an = s.angle(at(600), A, [DX, GY - X * K], { r: 120, c: 'green', w: 5 });
          const al = s.label('$30^\\circ$', [352, GY - 36], { size: 46, c: 'green' });
          an.draw(0.6, { delay: 0.5 });
          al.show(0.4, { delay: 0.8 });
          s.at('name');
          al.set('仰角 $30^\\circ$', 0.3);
          an.pulse(0.9, { by: 1.8 });
          s.at('ask');
          br.label.pulse(1, { by: 1.4 });
          sight.signal(1, { c: 'ink', delay: 0.6 });
        },
        ask: { q: '只量到一个仰角，30 度。能算出塔有多高吗？', options: ['能，角都量准了', '不能，还缺一段长度'], answer: 1, why: '换一座近一点、矮一点的塔，看上去也可能是 30 度。来把塔挪一挪。' },
      },
      {
        title: '一个角不够',
        say: '不够。[near]近处一座矮塔，仰角 30 度；[far]远处一座高塔，仰角还是 30 度！[ratio]一个角，只定得下高和远的比，定不下大小。[need]想知道大小，手里还得有一段长度。',
        draw(s) {
          const d = s.num(60, { min: 24, max: 62, step: 1, label: '塔有多远', fmt: (v) => `${Math.round(v)} 米` });
          const A = at(130);
          const x = () => 130 + d.v * K;
          const h = () => d.v / R3;
          ground(s).show(0.2);
          const tw = tower(s, x, h);
          const sight = s.line(A, () => [x(), GY - h() * K], { c: 'gold', w: 5 });
          s.at(0).group(tw, sight, s.dot(A, { r: 12, c: 'gold' }), s.label('$A$', A, { size: 42, dir: 'down', gap: 12, c: 'gold' })).show(0.3);
          s.angle(at(600), A, () => [x(), GY - h() * K], { r: 120, c: 'green', w: 5, label: '$30^\\circ$', lgap: 52, lab: { size: 44 } }).show(0.3);
          s.at('near', -0.5);
          d.to(27, 1.4);
          const f = [s.label(() => `远 **${m1(d.v)}** 米`, [270, 90], { size: 46, c: 'blue' }), s.label(() => `高 **${m1(h())}** 米`, [270, 155], { size: 46, c: 'violet' })];
          s.at('near', 0.6).group(f).show();
          s.at('far', -0.2);
          d.to(60, 1.8);
          s.at('ratio');
          const r = s.label(() => `高 ÷ 远 = **${(h() / d.v).toFixed(2)}**`, [300, 225], { size: 46, c: 'green' });
          r.show();
          d.to(38, 1.3);
          s.wait(1.4);
          d.to(60, 1.3);
          s.at('need', 0.6);
          const far = s.line([130, GY + 6], () => [x(), GY + 6], { c: 'blue', w: 9 });
          far.draw(0.9);
          f[0].pulse(0.9, { by: 1.2, delay: 0.9 });
          far.pulse(0.9, { by: 1.8, delay: 0.9 });
        },
      },
      {
        title: '再看一眼',
        say: '到塔脚隔着河，量不了。[walk]那就量一段走得到的：往前走 40 米，到 B 点。[b60]再抬头看，仰角变成 60 度。[cross]两条视线，只能在一个地方相遇，那就是塔尖，[fix]塔高也就定死了。[two]看，两个直角三角形叠在一起，[share]共用的那条边，就是塔的高。',
        draw(s) {
          const A = at(130);
          const B = at(xB(X));
          const C = [DX, GY - X * K];
          const D = at(DX);
          ground(s).show(0.2);
          const rv = river(s);
          rv.show(0.2);
          const tw = tower(s, DX, X);
          const a1 = s.line(A, C, { c: 'gold', w: 5 });
          const an = s.angle(B, A, C, { r: 110, c: 'green', w: 5, label: '$30^\\circ$', lgap: 50, lab: { size: 42 } });
          s.at(0).group(tw, a1, an, s.dot(A, { r: 12, c: 'gold' }), s.label('$A$', A, { size: 42, dir: 'down', gap: 12, c: 'gold' })).show(0.3);
          s.at(0.4);
          s.line([140, GY + 7], [DX, GY + 7], { c: 'dim', w: 7, dash: true }).draw(0.8).hide(0.4, { delay: 1.5 });
          s.at('walk');
          const w = s.num(0);
          const wx = () => A[0] + (B[0] - A[0]) * w.v;
          const man = s.person(() => at(wx()), { h: 120, c: 'gold', walk: () => wx() });
          man.show(0.3);
          s.line(A, () => at(wx()), { c: 'pink', w: 10 }).show(0.2);
          w.to(1, 2.6, { ease: 'lin' });
          man.hide(0.4, { delay: 3.1 });
          s.label('40 米', [410, GY + 44], { size: 42, c: 'pink' }).show(0.4, { delay: 1.8 });
          s.dot(B, { r: 12, c: 'orange' }).pop(0.4, { delay: 2.7 });
          s.label('$B$', B, { size: 42, dir: 'down', gap: 12, c: 'orange' }).show(0.4, { delay: 2.7 });
          s.at('b60');
          tw.dim(0.35, 0.5);
          const b1 = s.line(B, C, { c: 'orange', w: 5 });
          b1.draw(1);
          s.angle(D, B, C, { r: 74, c: 'green', w: 5, label: '$60^\\circ$', lgap: 46, lab: { size: 42 } }).draw(0.5, { delay: 0.6 });
          s.at('cross');
          s.group(a1, b1).signal(1, { c: 'ink' });
          const top = s.dot(C, { r: 14, c: 'ink' });
          top.pop(0.5, { delay: 0.9 });
          top.pulse(0.9, { by: 1.8, delay: 1.5 });
          s.at('fix');
          tw.undim(0.4);
          tw.pulse(0.9, { by: 1.6, delay: 0.2 });
          s.at('two');
          tw.dim(0.35);
          const t1 = s.poly([A, D, C], { c: 'gold', fill: 0.22, w: 5 });
          const t2 = s.poly([B, D, C], { c: 'orange', fill: 0.38, w: 5 });
          t1.draw(0.8);
          t2.draw(0.8, { delay: 0.7 });
          s.at('share');
          const h = s.line(D, C, { c: 'violet', w: 11 });
          h.draw(0.7);
          s.right(B, D, C, { r: 26 }).show(0.4);
          s.label('$x$', [DX, GY - (X * K) / 2], { size: 60, c: 'violet', dir: 'right', gap: 24 }).pop(0.5, { delay: 0.4 });
          h.pulse(0.9, { by: 1.6, delay: 0.9 });
        },
      },
      {
        title: '先猜一个塔高',
        say: ['两个角都不动，先猜塔高 x 是 20 米。[a]要看出 30 度，得站在{$\\sqrt3$|根号 3} 倍远；[b]要看出 60 度，得近很多。[gap]两点只隔 23 米，不够 40。', '[up]把塔加高，两个点就越离越远，[hit]加到 34.6 米，正好隔 40 米！[eq]写成式子：两段底边一减，等于 40，[ans]解出 x 是{$20\\sqrt3$|20 倍根号 3}，约 34.6 米。'],
        draw(s) {
          const x = s.num(20, { min: 18, max: 36, step: 0.1, label: '塔高 x', fmt: (v) => `${m1(v)} 米` });
          const C = () => [DX, GY - x.v * K];
          const A = () => at(xA(x.v));
          const B = () => at(xB(x.v));
          const D = at(DX);
          const gap = () => (2 * x.v) / R3;
          const ok = () => Math.abs(gap() - 40) < 0.12;
          ground(s).show(0.2);
          const tw = tower(s, DX, () => x.v, { fill: 0.1, w: 2.5 });
          const h = s.line(D, C, { c: 'violet', w: 9 });
          s.at(0).group(tw, h).draw(0.7);
          s.label(() => `$x$ = ${m1(x.v)}`, () => [DX + 0.1 * x.v * K + 26, GY - (x.v * K) / 2 - 20], { size: 46, c: 'violet', dir: 'right', gap: 4 }).show(0.5);
          const la = s.line(A, C, { c: 'gold', w: 5 });
          const lb = s.line(B, C, { c: 'orange', w: 5 });
          s.at('a', -0.2);
          la.draw(0.8);
          s.angle(D, A, C, { r: 84, c: 'green', w: 5, label: '$30^\\circ$', lgap: 46, lab: { size: 38 } }).draw(0.5, { delay: 0.6 });
          s.dot(A, { r: 11, c: 'gold' }).pop(0.4, { delay: 0.5 });
          s.label('$A$', A, { size: 40, dir: 'ul', gap: 6, c: 'gold' }).show(0.4, { delay: 0.5 });
          s.at('b', -0.2);
          lb.draw(0.8);
          s.angle(D, B, C, { r: 50, c: 'green', w: 5, label: '$60^\\circ$', lgap: 38, lab: { size: 38 } }).draw(0.5, { delay: 0.6 });
          s.dot(B, { r: 11, c: 'orange' }).pop(0.4, { delay: 0.5 });
          s.label('$B$', B, { size: 40, dir: 'ul', gap: 6, c: 'orange' }).show(0.4, { delay: 0.5 });
          s.at('gap');
          const seg = s.line(() => at(A()[0], GY + 7), () => at(B()[0], GY + 7), { c: 'pink', w: 10 });
          seg.draw(0.5);
          const gl = s.label(() => (ok() ? '正好 **40** 米' : `相隔 ${m1(gap())} 米`), () => [(A()[0] + B()[0]) / 2, GY + 48], { size: 44, c: 'pink' });
          gl.show();
          s.at('up');
          x.to(28, 1.7);
          s.at('hit', -0.6);
          x.to(X, 1.5);
          s.at('hit', 1);
          gl.pulse(0.9, { by: 1.2 });
          s.group(seg).pulse(0.9, { by: 1.8 });
          s.at('eq');
          s.tex('\\gold{\\sqrt3\\,x}-\\orange{\\tfrac{\\sqrt3}{3}x}=\\pink{40}', [290, 80], { size: 48 }).write(1);
          s.at('ans');
          s.tex('x=20\\sqrt3\\approx34.6', [290, 165], { size: 48, c: 'violet' }).show();
          s.wait(1);
          h.pulse(0.9, { by: 1.6 });
        },
      },
      {
        title: '一眼看出来',
        say: '还有条近路。[sub]60 度减去 30 度，塔尖那儿的角也是 30 度，[iso]和 A 点的角一样大。所以 BC 和 AB 一样长，都是 40 米！[sin]斜边是 40，对着 60 度的就是塔高，40 乘 60 度的正弦，[eq]还是 34.6 米。',
        draw(s) {
          const A = at(130);
          const B = at(xB(X));
          const C = [DX, GY - X * K];
          const D = at(DX);
          ground(s).show(0.2);
          s.at(0).group(tower(s, DX, X, { fill: 0.08, w: 2 })).dim(0.4, 0.3);
          const t = [s.line(A, C, { c: 'dim', w: 5 }), s.line(B, C, { c: 'dim', w: 5 }), s.line(D, C, { c: 'violet', w: 8 })];
          s.group(t).show(0.3);
          s.group(s.label('$A$', A, { size: 42, dir: 'down', gap: 10 }), s.label('$B$', B, { size: 42, dir: 'down', gap: 10 }), s.label('$D$', D, { size: 42, dir: 'down', gap: 10 }), s.label('$C$', C, { size: 42, dir: 'right', gap: 18 })).show(0.3);
          s.right(B, D, C, { r: 26 }).show(0.3);
          const a30 = s.angle(D, A, C, { r: 110, c: 'green', w: 5, label: '$30^\\circ$', lgap: 50, lab: { size: 42 } });
          const b60 = s.angle(D, B, C, { r: 70, c: 'gold', w: 5, label: '$60^\\circ$', lgap: 46, lab: { size: 42 } });
          s.at(0.4).group(a30, b60).draw(0.5, { gap: 0.2 });
          s.at('sub');
          b60.pulse(0.8, { by: 1.8 });
          a30.pulse(0.8, { by: 1.8, delay: 0.8 });
          const c30 = s.angle(A, C, B, { r: 130, c: 'green', w: 5, label: '$30^\\circ$', lgap: 40, lab: { size: 42 } });
          c30.draw(0.6, { delay: 1.9 });
          s.at('iso');
          s.group(a30, c30).pulse(0.9, { by: 2 });
          const fill = s.poly([A, B, C], { c: 'pink', fill: 0.18, w: 0 });
          fill.show(0.6, { delay: 0.8 });
          const ab = s.line(A, B, { c: 'pink', w: 11 });
          const bc = s.line(B, C, { c: 'pink', w: 11 });
          ab.draw(0.7, { delay: 1.4 });
          bc.draw(0.7, { delay: 2 });
          s.label('40', [410, GY], { size: 46, c: 'pink', dir: 'down', gap: 10 }).show(0.4, { delay: 1.8 });
          s.label('40', [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], { size: 46, c: 'pink', dir: 'ul', gap: 10 }).show(0.4, { delay: 2.5 });
          s.at('sin');
          s.group(ab, fill, a30, c30, t[0]).dim(0.25);
          const tri = s.poly([B, D, C], { c: 'gold', fill: 0.26, w: 0 });
          tri.show(0.5);
          bc.signal(0.9, { c: 'ink', delay: 0.4 });
          t[2].pulse(0.9, { by: 1.8, delay: 1.4 });
          s.at('eq', -1.4);
          s.tex('40\\times\\sin60^\\circ\\approx34.6', [330, 100], { size: 52, c: 'violet' }).write(1.2);
          s.at('eq').group(t[2]).pulse(0.9, { by: 1.8 });
        },
      },
      {
        title: '翻到塔的另一边',
        say: '刚才两个点在塔的同一边，底边是相减：[minus]60 减 20，等于 40。[flip]要是翻到塔的另一边呢？[plus]底边就变成相加，60 加 20，两点隔 80 米。[all]不管哪边，桥梁都是中间那条高。',
        draw(s) {
          const A = at(90);
          const U = 13;
          const cx = 90 + 60 * U;
          const top = [cx, GY - X * U];
          const D = at(cx);
          const m = s.num(1);
          const B = () => at(cx - 20 * U * m.v);
          ground(s).show(0.2);
          const t1 = s.poly([A, D, top], { c: 'gold', fill: 0.16, w: 5 });
          const t2 = s.poly(() => [B(), D, top], { c: 'orange', fill: 0.36, w: 5 });
          const h = s.line(D, top, { c: 'violet', w: 10 });
          s.at(0).group(t1, t2, h).show(0.4);
          s.group(s.label('$A$', A, { size: 40, dir: 'ul', gap: 6 }), s.label('$B$', () => [B()[0] + (m.v > 0 ? -22 : 22), GY - 30], { size: 40, gap: 0 })).show(0.4);
          s.angle(D, A, top, { r: 90, c: 'green', w: 5, label: '$30^\\circ$', lgap: 46, lab: { size: 38 } }).show(0.4);
          s.angle(D, B, top, { r: 56, c: 'green', w: 5, label: () => (Math.abs(m.v) > 0.85 ? '$60^\\circ$' : ''), lgap: 40, lab: { size: 38 } }).show(0.4);
          s.at('minus', -0.6);
          const s60 = s.line(at(90, GY + 10), at(cx, GY + 10), { c: 'gold', w: 9 });
          s60.draw(0.7);
          s.label('60', [90 + 20 * U, GY + 46], { size: 42, c: 'gold' }).show(0.4, { delay: 0.3 });
          const s20 = s.line(at(cx, GY + 24), () => [B()[0], GY + 24], { c: 'orange', w: 9 });
          s20.draw(0.5, { delay: 0.8 });
          s.label('20', () => [cx - 10 * U * m.v, GY + 54], { size: 42, c: 'orange' }).show(0.4, { delay: 1 });
          const f = s.tex('\\gold{60}-\\orange{20}=40', [290, 110], { size: 60 });
          s.at('minus', 0.5);
          f.show();
          s.at('flip');
          m.to(-1, 2.2);
          s.at('plus');
          f.set('$\\gold{60}+\\orange{20}=80$', 0.4);
          s.group(s60, s20).pulse(0.9, { by: 1.7, delay: 0.6 });
          s.at('all');
          h.signal(1, { c: 'ink' });
          h.pulse(1, { by: 1.8, delay: 0.7 });
        },
        ask: { q: '仪器其实架在 1.5 米高的架子上。刚才算出的 34.6 米，是哪一段？', options: ['塔的全高', '塔尖比仪器高出的那一段'], answer: 1, why: '仰角是从仪器所在的水平线量起的，那条线以下的部分还没有算进去。' },
      },
      {
        title: '把自己加上',
        say: '仪器有架子，[lift]水平线就抬高了 1.5 米。[top]算出来的 34.6，只是这条线以上的部分，[foot]脚下这一小段，别忘了补上，[sum]塔高是 36.1 米。[fin]走一段路，量两个角，够不着的高度，就握在手里了。',
        draw(s) {
          const e = s.num(0);
          const H = X + 1.5;
          const U = 13.6;
          const x0 = 900;
          const G = 572;
          const y = () => G - 1.5 * U * e.v;
          const tipY = G - H * U;
          const A = () => [x0 - 60 * U, y()];
          const B = () => [x0 - 20 * U, y()];
          s.at(0);
          s.line([30, G], [1250, G], { c: 'dim', w: 4 }).show(0.2);
          s.poly(OUT.map(([a, b]) => [x0 + a * H * U, G - b * H * U]), { c: 'violet', fill: 0.16, w: 3 }).show(0.4);
          const lines = [s.line(A, () => [x0, tipY + 1.5 * U * (1 - e.v)], { c: 'gold', w: 5 }), s.line(B, () => [x0, tipY + 1.5 * U * (1 - e.v)], { c: 'orange', w: 5 })];
          const lv = s.line(() => [30, y()], () => [1140, y()], { c: 'green', w: 3.5, dash: true });
          s.group(lines, lv).show(0.4);
          const pods = [A, B].map((p) => s.line(() => p(), () => [p()[0], G], { c: 'pink', w: 9 }));
          s.group(pods, s.dot(A, { r: 11, c: 'gold' }), s.dot(B, { r: 11, c: 'orange' })).show(0.3);
          s.at('lift', -0.3);
          e.to(1, 1.2);
          s.group(pods).pulse(0.9, { by: 1.8, delay: 1 });
          s.at('top');
          const b1 = s.brace(() => [x0 + 118, y()], [x0 + 118, tipY], { c: 'violet', side: -1, off: 0, h: 22, label: '34.6 米', lab: { size: 46 }, lgap: 86 });
          b1.draw(0.7);
          s.at('foot');
          s.cam(900, 490, 1.7, 1);
          const low = s.line([x0, G], () => [x0, y()], { c: 'pink', w: 14 });
          low.draw(0.5, { delay: 0.4 });
          const l15 = s.label('1.5 米', [x0, G + 36], { size: 38, c: 'pink' });
          l15.show(0.4, { delay: 0.6 });
          s.at('sum', -0.4).cam(640, 360, 1, 0.9);
          s.at('sum');
          s.label('34.6 + 1.5 = **36.1** 米', [330, 110], { size: 54 }).show(0.4, { delay: 0.5 });
          s.at('fin');
          s.line(() => [A()[0], G + 10], () => [B()[0], G + 10], { c: 'pink', w: 9 }).draw(0.8);
          const an = [s.angle(() => [x0, y()], A, [x0, tipY], { r: 100, c: 'green', w: 5, label: '$30^\\circ$', lgap: 48, lab: { size: 38 } }), s.angle(() => [x0, y()], B, [x0, tipY], { r: 62, c: 'green', w: 5, label: '$60^\\circ$', lgap: 42, lab: { size: 38 } })];
          s.wait(1).group(an).draw(0.5, { gap: 0.5 });
          s.wait(1.6);
          s.line([x0, G], [x0, tipY], { c: 'violet', w: 11 }).draw(1);
        },
      },
    ],
  };
};
