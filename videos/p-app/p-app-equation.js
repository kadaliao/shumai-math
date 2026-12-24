// 方程
// 核心画面：天平两边同时拿走一样多，一直是平的，直到那袋糖单独留下
export default ({ range, lerp, clamp }) => {
  /** 一袋封好的糖。at 是袋底中心，text 写在袋子上 */
  const bag = (s, at, text, o = {}) => {
    const k = o.k ?? 1;
    const x = s.custom((ctx, { a, c }) => {
      const p = at();
      ctx.translate(p[0], p[1]);
      const z = k * (x.g ? x.g('z') : 1);
      ctx.scale(z, z);
      ctx.beginPath();
      ctx.moveTo(-14, -98);
      ctx.bezierCurveTo(-64, -80, -66, -4, -44, 0);
      ctx.lineTo(44, 0);
      ctx.bezierCurveTo(66, -4, 64, -80, 14, -98);
      ctx.lineTo(28, -122);
      ctx.lineTo(-28, -122);
      ctx.closePath();
      ctx.fillStyle = `rgba(16,20,44,${0.95 * a})`;
      ctx.fill();
      ctx.fillStyle = c('gold', 0.38);
      ctx.fill();
      ctx.strokeStyle = c('gold');
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-17, -98);
      ctx.lineTo(17, -98);
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.fillStyle = c('ink');
      ctx.font = 'italic 58px KaTeX_Math, KaTeX_Main, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(typeof text === 'function' ? text() : text, 0, -44);
    }, { c: 'gold' });
    return x;
  };
  const wt = (s, at, o = {}) => s.card(at, '50', { w: 62, h: 62, size: 32, c: 'blue', ...o });

  return {
    scenes: [
      {
        title: '不许打开',
        say: '一袋糖，封得严严实实，不许打开。[bal]把它放上天平，再添一个 50 克的砝码，[r]右边放上 200 克，[flat]天平正好平了。[q]不打开袋子，你能知道它有多重吗？',
        draw(s) {
          const tilt = s.num(0);
          const b = s.balance({ at: [640, 610], w: 640, h: 250, pan: 300, tilt });
          const on = s.num(0);
          const g = bag(s, () => {
            const q = b.left(-60, 0)();
            return [lerp(640, q[0], on.v), lerp(330, q[1], on.v)];
          }, '?', { k: 1.25 });
          s.at(0);
          g.show(0.4);
          s.at('bal');
          b.show(0.5);
          on.to(1, 0.9);
          tilt.to(-1, 0.8, { delay: 0.6 });
          const w0 = wt(s, b.left(80, -32));
          s.at('bal', 1.8);
          w0.pop(0.5);
          s.at('r');
          const ws = range(4).map((i) => wt(s, b.right((i - 1.5) * 70, -32)));
          s.group(ws).pop(0.4, { gap: 0.28 });
          tilt.to(0, 1.3, { delay: 0.5 });
          s.at('flat');
          const ok = s.label('平了', [640, 250], { size: 50, c: 'green' });
          ok.pop();
          s.at('q');
          ok.hide(0.3);
          s.label('? 克', b.left(-60, -200), { size: 60, c: 'gold' }).pop();
        },
        ask: { q: '想让左盘只剩下那袋糖，天平还要保持平衡，该怎么拿？', options: ['只拿走左边的 50 克', '两边各拿走 50 克', '两边的砝码全拿光'], answer: 1, why: '天平看的是两边一样不一样重。两边同时少一样多，才会继续平。' },
      },
      {
        title: '两边一起拿',
        say: '先给它起个代号，这袋糖重 x 克。[eq]天平是平的，就写成 {$x+50=200$|x 加 50 等于 200}。[one]要是只拿走左边的 50 克，哎呀，歪了！[back]放回去。[both]两边同时拿走 50 克，稳稳的，还是平。[left]左边只剩那袋糖，右边剩下 150 克，[x]所以 x 等于 150。',
        draw(s) {
          const tilt = s.num(0);
          const b = s.balance({ at: [640, 610], w: 640, h: 210, pan: 300, tilt });
          const g = bag(s, b.left(-60, 0), 'x', { k: 1.25 });
          const w0 = wt(s, b.left(80, -32));
          const ws = range(4).map((i) => wt(s, b.right((i - 1.5) * 70, -32)));
          s.at(0).group(b, g, w0, ws).show(0.5);
          const e1 = s.tex('\\gold{\\p{x}{x}}\\p{p}{{}+\\blue{50}}\\p{e}{{}={}}\\blue{\\p{r}{200}}', [640, 95], { size: 84 });
          s.at('eq');
          e1.write(1.2);
          s.at('one');
          w0.to([150, 250], 0.8);
          tilt.to(1, 0.8, { delay: 0.6 });
          s.at('one', 1.4);
          const no = s.label('歪了', [640, 230], { size: 50, c: 'pink' });
          no.pop();
          s.at('back');
          no.hide(0.3);
          w0.to(b.left(80, -32), 0.7);
          tilt.to(0, 0.7, { delay: 0.3 });
          s.at('both', 0.3);
          w0.to([110, 230], 1);
          ws[3].to([1170, 230], 1);
          s.group(w0, ws[3]).dim(0.35, 0.5, { delay: 0.8 });
          const e2 = s.tex('\\gold{\\p{x}{x}}\\blue{{}+50-50}\\p{e}{{}={}}\\blue{\\p{r}{200}-50}', [640, 95], { size: 76 });
          s.at('both', 0.8);
          e1.become(e2, 0.9);
          s.at('left');
          g.pulse(0.8);
          s.group(ws.slice(0, 3)).pulse(0.7, { by: 1.3, gap: 0.2, delay: 1 });
          s.at('x');
          const e3 = s.tex('\\gold{\\p{x}{x}}\\p{e}{{}={}}\\blue{\\p{r}{150}}', [640, 95], { size: 96 });
          e2.become(e3, 0.9);
          s.label('150 克', b.left(-60, -190), { size: 50, c: 'gold' }).pop(0.5, { delay: 0.6 });
        },
      },
      {
        title: '两盏灯都亮',
        say: '像这样，含有未知数的等式，就叫方程。[lamp]检查两盏灯：有没有未知数，有没有等号。[a]{$x+50=200$|x 加 50 等于 200}，两盏都亮，是方程。[b]{$3+4=7$|3 加 4 等于 7}，没有未知数，不是。[c]{$6x-3$|6 x 减 3}，连等号都没有，也不是。',
        draw(s) {
          const xs = [760, 990];
          const h = [s.label('未知数', [xs[0], 110], { size: 42, c: 'gold' }), s.label('等号', [xs[1], 110], { size: 42, c: 'green' })];
          s.at(0);
          const name = s.label('方程：含有未知数的等式', [640, 330], { size: 64 });
          name.write(1.2);
          s.at('lamp', -0.3);
          name.hide(0.3);
          s.at('lamp').group(h).pop(0.5, { gap: 0.7 });
          const row = (y, t, lit, mark) => {
            s.at(mark === 'a' ? 'lamp' : mark);
            const f = s.tex(t, [340, y], { size: 68 });
            f.show(0.4);
            s.at(mark);
            const L = lit.map((v, i) => s.circle([xs[i], y], 34, { c: v ? ['gold', 'green'][i] : 'faint', fill: v ? 0.75 : 0.06, glow: v ? 2.4 : 0 }));
            s.wait(0.7);
            s.group(L).pop(0.4, { gap: 0.4 });
            const yes = lit[0] && lit[1];
            s.label(yes ? '是' : '不是', [1150, y], { size: 48, c: yes ? 'ink' : 'faint' }).show(0.4, { delay: 1 });
          };
          row(230, '\\gold{x}+50\\green{=}200', [1, 1], 'a');
          row(370, '3+4\\green{=}7', [0, 1], 'b');
          row(510, '6\\gold{x}-3', [1, 0], 'c');
        },
      },
      {
        title: '两步也不怕',
        say: '再来个难一点的。左边有两袋一样的糖，外加 5 颗；[r]右边是 17 颗，天平平了。[m5]先从两边各拿走 5 颗，[n12]左边剩两袋，右边剩 12 颗。[half]再把两边都只留下一半，[x]一袋对着 6 颗，所以 x 等于 6。',
        draw(s) {
          const b = s.balance({ at: [640, 610], w: 660, h: 190, pan: 320, tilt: 0 });
          const g1 = bag(s, b.left(-100, 0), 'x', { k: 1 });
          const g2 = bag(s, b.left(26, 0), 'x', { k: 1 });
          const l5 = s.swarm(5, { r: 13, c: 'pink', layout: (i) => b.left(106 + (i % 2) * 34, -18 - Math.floor(i / 2) * 36)() });
          // 右边 17 颗：前 12 颗分成 6+6，后 5 颗单放
          const rp = (i) => (i < 12 ? b.right(-120 + (i % 6) * 36 - (i < 6 ? 0 : 0), -18 - Math.floor(i / 6) * 36)() : b.right(98 + ((i - 12) % 2) * 36, -18 - Math.floor((i - 12) / 2) * 36)());
          const r17 = s.swarm(17, { r: 13, c: 'pink', layout: rp });
          s.at(0);
          b.show(0.4);
          s.group(g1, g2).show(0.4, { gap: 0.4 });
          l5.show(0.5, { delay: 1.4 });
          s.at('r');
          r17.show(0.5);
          const e1 = s.tex('2\\gold{x}+\\pink{5}=17', [640, 95], { size: 84 });
          s.at('r', 1.2);
          e1.show();
          s.at('m5');
          l5.arrange((i) => [70 + i * 34, 210], 0.9);
          r17.arrange((i) => [1060 + (i - 12) * 34, 210], 0.9, { only: (i) => i >= 12 });
          l5.fadeOnly(null, 0.3, 0.5, { delay: 0.8 });
          r17.fadeOnly((i) => i >= 12, 0.3, 0.5, { delay: 0.8 });
          s.label('同时减 5', [640, 200], { size: 40, c: 'pink' }).show();
          s.at('n12');
          e1.hide(0.3);
          const e2 = s.tex('2\\gold{x}=12', [640, 95], { size: 84 });
          e2.show(0.4, { delay: 0.2 });
          s.at('half');
          s.label('同时除以 2', [640, 265], { size: 40, c: 'green' }).show();
          g2.hide(0.6);
          r17.paintOnly((i) => i >= 6 && i < 12, 'green', 0.4);
          r17.fadeOnly((i) => i >= 6 && i < 12, 0, 0.6, { delay: 0.5 });
          s.at('x');
          e2.hide(0.3);
          const e3 = s.tex('\\gold{x}=6', [640, 95], { size: 96 });
          e3.pop(0.5, { delay: 0.2 });
          r17.pulse(0.8, { by: 1.4 });
        },
      },
      {
        title: '放回去称一称',
        say: '算得对不对，放回去一称就知道。[six]把 x 换成 6，两袋 12 颗，再加 5，正好 17，平！[seven]要是算成 7，左边就有 19 颗，沉下去了。[five]算成 5，左边只有 15 颗，又轻了。[ok]只有 6 能让天平平，6 就是方程的解。',
        draw(s) {
          const x = s.num(6, { min: 0, max: 12, step: 1, label: '每袋 $x$', fmt: (v) => `${Math.round(v)} 颗` });
          const X = () => Math.round(x.v);
          const named = s.num(0);
          const txt = () => (named.v < 0.5 ? 'x' : String(X()));
          const tilt = () => clamp((17 - (2 * x.v + 5)) / 4, -1, 1);
          const b = s.balance({ at: [640, 610], w: 660, h: 190, pan: 320, tilt });
          const g1 = bag(s, b.left(-100, 0), txt, { k: 1 });
          const g2 = bag(s, b.left(26, 0), txt, { k: 1 });
          const l5 = s.swarm(5, { r: 13, c: 'pink', layout: (i) => b.left(106 + (i % 2) * 34, -18 - Math.floor(i / 2) * 36)() });
          const r17 = s.swarm(17, { r: 13, c: 'pink', layout: (i) => b.right(-108 + (i % 7) * 36, -18 - Math.floor(i / 7) * 36)() });
          s.at(0).group(b, g1, g2, l5, r17).show(0.5);
          const e = s.tex(() => `2\\times\\gold{${X()}}+\\pink{5}=${2 * X() + 5}`, [400, 130], { size: 76 });
          const v = s.tex(() => (2 * X() + 5 === 17 ? '\\green{=}' : 2 * X() + 5 > 17 ? '\\pink{>}' : '\\pink{<}'), [760, 130], { size: 90 });
          const r = s.tex('17', [900, 130], { size: 76 });
                    s.at('six');
          named.to(1, 0.1);
          s.group(g1, g2).pulse(0.7);
          s.group(e, v, r).show(0.5);
          s.at('seven');
          x.to(7, 0.9);
          s.at('five');
          x.to(5, 1.2);
          s.at('ok');
          x.to(6, 1);
          s.wait(1.1);
          v.pulse(0.9, { by: 1.5 });
        },
      },
      {
        title: '题目怎么说就怎么写',
        say: '方程最省心的地方，是顺着题目说。[pen]3 支一样的钢笔，加一个 5 元的本子，[tot]一共 41 元。[x]一支多少钱？不知道，就叫它 x。[eq]题目怎么说，式子就怎么写。[s1]两边减去 5，3 支是 36 元；[s2]两边除以 3，一支 12 元。[fin]不知道的数，先请它站上来，再把它称出来。',
        draw(s) {
          const u = 24;
          const X0 = 148;
          const y = 200;
          const xs = range(3).map((i) => s.rect(X0 + i * 12 * u, y, 12 * u, 84, { c: 'gold', fill: 0.35, w: 4 }));
          const nb = s.rect(X0 + 36 * u, y, 5 * u, 84, { c: 'pink', fill: 0.35, w: 4 });
          const pens = range(3).map((i) => s.icon('🖊️', [X0 + (i + 0.5) * 12 * u, y - 62], { size: 78 }));
          const book = s.icon('📓', [X0 + 38.5 * u, y - 62], { size: 78 });
          s.at('pen');
          s.group(pens).pop(0.4, { gap: 0.2 });
          s.group(xs).show(0.4, { gap: 0.2 });
          s.at('pen', 1.7).group(book, nb).pop();
          const n5 = s.label('5 元', [X0 + 38.5 * u, y + 42], { size: 38, c: 'ink' });
          n5.show(0.4, { delay: 0.3 });
          const all = s.rect(X0, y + 100, 41 * u, 64, { c: 'blue', fill: 0.22, w: 4 });
          const at = s.label('一共 41 元', [X0 + 20.5 * u, y + 132], { size: 40, c: 'blue' });
          s.at('tot');
          all.draw(1);
          at.show(0.4, { delay: 0.5 });
          s.at(0.2);
          const hi = s.label('题目怎么说，就怎么写', [640, 480], { size: 56, c: 'dim' });
          hi.show();
          s.at('pen', 0.5);
          hi.hide(0.4);
          s.at('x');
          const xt = range(3).map((i) => s.label('$x$', [X0 + (i + 0.5) * 12 * u, y + 42], { size: 56 }));
          s.group(xt).pop(0.4, { gap: 0.2 });
          s.at('eq');
          const e1 = s.tex('3\\gold{x}+\\pink{5}=\\blue{41}', [640, 460], { size: 88 });
          e1.write(1.4);
          s.at('s1');
          s.group(nb, n5, book).dim(0.15);
          const cut = s.rect(X0 + 36 * u, y + 100, 5 * u, 64, { c: 'pink', fill: 0.35, w: 3 });
          cut.show(0.4);
          e1.hide(0.3);
          at.hide(0.3);
          const t36 = s.label('36 元', [X0 + 18 * u, y + 132], { size: 40, c: 'blue' });
          t36.show(0.4, { delay: 0.3 });
          const e2 = s.tex('3\\gold{x}=\\blue{36}', [640, 460], { size: 88 });
          e2.show(0.4, { delay: 0.3 });
          s.at('s2');
          const cuts = [12, 24].map((k) => s.line([X0 + k * u, y + 100], [X0 + k * u, y + 164], { c: 'blue', w: 4 }));
          s.group(cuts).draw(0.3, { gap: 0.2 });
          t36.hide(0.3);
          s.group(range(3).map((i) => s.label('12', [X0 + (i + 0.5) * 12 * u, y + 132], { size: 40, c: 'blue' }))).show(0.4, { gap: 0.2, delay: 0.4 });
          e2.hide(0.3);
          const e3 = s.tex('\\gold{x}=\\blue{12}', [640, 460], { size: 100 });
          e3.pop(0.5, { delay: 0.3 });
          s.at('fin');
          s.group(xt).hide(0.3);
          s.group(range(3).map((i) => s.label('12 元', [X0 + (i + 0.5) * 12 * u, y + 42], { size: 40 }))).show(0.4, { gap: 0.25, delay: 0.2 });
          e3.pulse(0.9, { by: 1.2, delay: 1 });
        },
      },
    ],
  };
};
