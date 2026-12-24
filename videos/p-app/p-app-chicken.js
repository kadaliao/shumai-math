// 鸡兔同笼
// 核心画面：先把 8 只全当成鸡，再一只一只换成兔，每换一次多两只脚，换到 26 只为止
export default ({ range, lerp, clamp }) => {
  /**
   * 一只动物：上面是头，下面是能数得清的脚。
   * rab 从 0（鸡）到 1（兔）；lift 是兔子前脚抬起来多少
   */
  const paintOne = (ctx, c, a, x, y, z, rab, lift = 0) => {
    const legs = rab > 0.5 ? 4 : 2;
    const flip = 1 - Math.sin(Math.PI * clamp(rab)) * 0.9; // 变身时压扁一下
    const col = rab > 0.5 ? 'pink' : 'gold';
    ctx.globalAlpha = a;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = c(col);
    ctx.lineWidth = z * 0.075;
    for (let i = 0; i < legs; i++) {
      const dx = (i - (legs - 1) / 2) * z * 0.25;
      const up = legs === 4 && i >= 2 ? lift : 0;
      const top = y + z * 0.4;
      const bot = y + z * lerp(0.92, 0.52, up);
      ctx.beginPath();
      ctx.moveTo(x + dx, top);
      ctx.lineTo(x + dx + up * z * 0.24, bot);
      ctx.lineTo(x + dx + up * z * 0.24 + z * 0.11, bot - up * z * 0.1);
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ctx.font = `${z}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff';
    ctx.fillText(rab > 0.5 ? '🐰' : '🐔', 0, 0);
    ctx.restore();
  };
  /** 一排 8 只，右边 k() 只是兔 */
  const herd = (s, { y, z = 112, k, lift = () => 0, n = 8 }) => s.custom((ctx, { a, c }) => {
    for (let i = 0; i < n; i++) paintOne(ctx, c, a, 640 + (i - (n - 1) / 2) * 142, y, z, clamp(k() - (n - 1 - i)), lift());
  });

  return {
    scenes: [
      {
        title: '幕布后面',
        say: '一块幕布，后面藏着鸡和兔。[head]上面露出头，数一数，8 个。[foot]下面露出脚，26 只。[q]不许掀幕布，你能说出鸡有几只、兔有几只吗？[old]这样的题，一千五百年前的古人就在玩了。',
        draw(s) {
          const heads = range(8).map((i) => s.circle([640 + (i - 3.5) * 118, 172], 40, { c: 'dim', fill: 0.35, w: 4 }));
          const fx = (i) => 640 + (i - 12.5) * 37;
          const feet = range(26).map((i) => s.path([[fx(i), 420], [fx(i), 486], [fx(i) + 14, 486]], { c: 'dim', w: 8 }));
          s.at(0);
          const cur = s.rect(130, 185, 1020, 250, { c: 'violet', fill: 0.001, w: 5 });
          const cloth = s.custom((ctx, { t, a, c }) => {
            ctx.globalAlpha = a;
            for (let i = 0; i < 20; i++) {
              const g = 0.32 + 0.16 * Math.sin(i * 1.9 + t * 0.9);
              ctx.fillStyle = '#0b0d1c';
              ctx.fillRect(130 + i * 51, 185, 51.5, 250);
              ctx.fillStyle = c('violet', g);
              ctx.fillRect(130 + i * 51, 185, 51.5, 250);
            }
          });
          cloth.show(0.5);
          cur.draw(1);
          s.at('head', -0.2);
          s.group(heads).show(0.3, { gap: 0.16 });
          s.at('head', 1.6);
          s.label('**8** 个头', [640, 80], { size: 60 }).pop();
          s.at('foot', -0.1);
          s.group(feet).show(0.25, { gap: 0.06 });
          s.at('foot', 1.7);
          s.label('**26** 只脚', [640, 560], { size: 60 }).pop();
          s.at('q', 1.2);
          const q = [s.label('🐔 ? 只', [440, 310], { size: 76 }), s.label('🐰 ? 只', [840, 310], { size: 76 })];
          s.group(q).pop(0.5, { gap: 1 });
          s.at('old', 0.3);
          s.group(q).pulse(0.8, { by: 1.15, gap: 0.4 });
        },
      },
      {
        title: '先全当成鸡',
        say: '分不清谁是谁？那就先不分。[all]把 8 只全都当成鸡！[two]一只鸡 2 只脚，8 只就是 16 只脚。[real]可明明有 26 只脚呀，[less]少了 10 只。[why]脚去哪儿了？因为里面有兔子，被我们当成鸡了。',
        draw(s) {
          const ph = range(8).map((i) => s.label('?', [640 + (i - 3.5) * 142, 190], { size: 100, c: 'dim' }));
          s.at(0).group(ph).show(0.3, { gap: 0.08 });
          const H = herd(s, { y: 190, k: () => 0 });
          s.at('all', 0.3);
          s.group(ph).hide(0.4);
          H.show(0.5);
          s.at('two', 1.2);
          const f = s.tex('8\\times\\gold{2}=16', [340, 420], { size: 80 });
          f.write(1);
          s.at('real');
          s.label('真的有 **26** 只', [880, 420], { size: 60 }).pop();
          s.at('less');
          s.tex('26-16=\\green{10}', [640, 555], { size: 88 }).pop();
          s.at('why', 1.4);
          // 不知道是哪几只：兔耳朵在每只头上轮流冒出来
          s.custom((ctx, { t, a, c }) => {
            for (let i = 0; i < 8; i++) {
              ctx.globalAlpha = a * clamp(Math.sin(t * 2.4 - i * 2.2) * 1.4);
              ctx.strokeStyle = c('pink');
              ctx.setLineDash([10, 8]);
              ctx.lineWidth = 5;
              const x = 640 + (i - 3.5) * 142;
              for (const d of [-1, 1]) {
                ctx.beginPath();
                ctx.ellipse(x + d * 24, 108, 11, 38, d * 0.16, 0, 7);
                ctx.stroke();
              }
            }
          }).show(0.6);
        },
        ask: { q: '把一只鸡换成一只兔，头和脚的只数怎么变？', options: ['头不变，脚多 2 只', '头不变，脚多 4 只', '头多 1 个，脚多 4 只'], answer: 0, why: '走了一只鸡，来了一只兔，头还是那么多。脚呢，走了 2 只，来了 4 只，多出 2 只。' },
      },
      {
        title: '一只一只换',
        say: '那就换换看。[one]一只鸡变成兔，头没多，脚多了 2 只，18 只。[two]再换一只，20 只。[go]接着换，22，24，26！[ok]正好。[div]少了 10 只脚，换一次补 2 只，10 除以 2，换 5 次。[ans]所以兔有 5 只，鸡有 3 只。',
        draw(s) {
          const k = s.num(0, { min: 0, max: 8, step: 1, label: '兔', fmt: (v) => `${Math.round(v)} 只` });
          const K = () => Math.round(k.v);
          const F = () => 16 + 2 * K();
          const H = herd(s, { y: 180, k: () => k.v });
          s.at(0);
          H.show(0.4);
          const feet = s.label(() => `**${F()}** 只脚`, [640, 380], { size: 92, c: 'green' });
          s.at(0.6);
          feet.show();
          const d = s.label(() => (F() < 26 ? `离 26 还少 ${26 - F()} 只` : F() > 26 ? `比 26 多了 ${F() - 26} 只` : '正好 26 只'), [640, 465], { size: 46 });
          d.show(0.4, { delay: 0.4 });
          s.at('one', 0.2);
          k.to(1, 0.8);
          s.at('two', 0.2);
          k.to(2, 0.8);
          s.at('go', 0.5);
          s.stagger([3, 4, 5], 0.95, (v) => k.to(v, 0.7));
          s.at('ok', 0.3);
          feet.pulse(0.8, { by: 1.25 });
          s.at('div', 0.8);
          const f = s.tex('10\\div 2=\\pink{5}', [640, 565], { size: 84 });
          f.write(1);
          s.at('ans');
          f.hide(0.3);
          s.group(s.label(() => `兔 **${K()}** 只`, [840, 565], { size: 72, c: 'pink' }), s.label(() => `鸡 **${8 - K()}** 只`, [440, 565], { size: 72, c: 'gold' })).pop(0.5, { gap: 0.8, delay: 0.3 });
        },
      },
      {
        title: '哨子一吹',
        say: '不放心？吹一声哨子。[up]兔子全把前脚抬起来！[same]现在每一只，都只有 2 只脚站在地上，一共 16 只。[ten]不见了的 10 只脚，全是兔子抬起来的，一只兔抬 2 只，[five]正好是 5 只兔。[chk]再对一遍：3 只鸡 6 只脚，5 只兔 20 只脚，合起来 26。',
        draw(s) {
          const up = s.num(0);
          const H = herd(s, { y: 200, k: () => 5, lift: () => up.v });
          s.at(0);
          H.show(0.4);
          const w = s.label('嘟——！', [640, 76], { size: 60, c: 'blue' });
          s.at('up', -0.6);
          w.pop(0.3);
          s.at('up', -0.1);
          up.to(1, 0.6);
          w.hide(0.4, { delay: 1.4 });
          s.at('same', 0.4);
          const g = s.line([80, 312], [1200, 312], { c: 'green', w: 5 });
          g.draw(0.8);
          const l1 = s.label('地上 8 × 2 = **16** 只', [640, 375], { size: 54, c: 'green' });
          l1.show(0.4, { delay: 1.2 });
          s.at('ten', 0.3);
          const l2 = s.label('抬起 **10** 只', [640, 465], { size: 54, c: 'pink' });
          l2.show();
          s.at('five', -0.3);
          const l3 = s.tex('10\\div 2=\\pink{5}', [640, 565], { size: 80 });
          l3.pop();
          s.at('chk', -0.1);
          s.group(g, l1, l2, l3).hide(0.3);
          up.to(0, 0.6);
          s.brace([80, 330], [510, 330], { c: 'gold', side: -1, label: '6 只脚', lab: { size: 48 } }).draw(0.6, { delay: 0.8 });
          s.brace([530, 330], [1200, 330], { c: 'pink', side: -1, label: '20 只脚', lab: { size: 48 } }).draw(0.6, { delay: 2.4 });
          s.at('chk', 4);
          s.tex('\\gold{6}+\\pink{20}=26', [640, 550], { size: 88 }).pop();
        },
      },
      {
        title: '全当成兔也行',
        say: '先全当成兔，行不行？也行。[all]8 只兔，32 只脚，[more]比 26 多了 6 只。[one]把一只兔换成鸡，脚就少 2 只，[three]换 3 次，正好 26。[care]小心，这回先算出来的 3，是鸡！[rule]换进来的是谁，先算出来的就是谁。',
        draw(s) {
          const k = s.num(8, { min: 0, max: 8, step: 1, label: '兔', fmt: (v) => `${Math.round(v)} 只` });
          const K = () => Math.round(k.v);
          const H = herd(s, { y: 180, k: () => k.v });
          s.at(0.2);
          H.show(0.4);
          const feet = s.label(() => `**${16 + 2 * K()}** 只脚`, [640, 380], { size: 92, c: 'green' });
          s.at('all', 0.6);
          feet.pop();
          const f = s.tex(() => {
            const F = 16 + 2 * K();
            return K() === 5 ? '6\\div 2=\\gold{3}' : F > 26 ? `${F}-26=${F - 26}` : `26-${F}=${26 - F}`;
          }, [640, 490], { size: 76 });
          s.at('more');
          f.write(0.8);
          s.at('one', 0.6);
          k.to(7, 0.8);
          s.at('three', -0.4);
          k.to(5, 1.6, { ease: 'lin' });
          s.at('three', 0.3);
          f.pulse(0.7, { by: 1.2, delay: 1 });
          s.at('care', 0.6);
          const r = [s.label(() => `鸡 **${8 - K()}** 只`, [330, 590], { size: 60, c: 'gold' }), s.label(() => `兔 **${K()}** 只`, [950, 590], { size: 60, c: 'pink' })];
          r[0].pop();
          r[1].show(0.4, { delay: 1.8 });
          s.at('rule', 0.4);
          r[0].pulse(1, { by: 1.3 });
        },
      },
      {
        title: '古人那道题',
        say: '来做《孙子算经》里的原题：35 个头，94 只脚。[a]全当成鸡，70 只脚，[b]少了 24 只。[c]24 除以 2，换 12 次。[d]所以兔有 12 只，鸡有 23 只。[fin]只要是两样东西混在一起，都可以先当成一样，再一个一个换。',
        draw(s) {
          const k = s.num(0, { min: 0, max: 35, step: 1, label: '兔', fmt: (v) => `${Math.round(v)} 只` });
          const K = () => Math.round(k.v);
          const p = s.num(0);
          const G = s.custom((ctx, { a, c }) => {
            for (let i = 0; i < 35; i++) {
              const q = clamp(p.v - i);
              if (q <= 0) continue;
              paintOne(ctx, c, a * q, 105 + (i % 7) * 100, 75 + Math.floor(i / 7) * 118, 66, clamp(k.v - (34 - i)));
            }
          });
          s.at(0);
          G.show(0.1);
          p.to(35, 2.2, { ease: 'lin' });
          s.label('**35** 个头，**94** 只脚', [1015, 90], { size: 46 }).show(0.4, { delay: 2 });
          const feet = s.label(() => `**${70 + 2 * K()}** 只脚`, [1015, 215], { size: 76, c: 'green' });
          s.at('a', 1);
          feet.pop();
          s.at('b');
          const f = s.tex('94-70=24', [1015, 340], { size: 62 });
          f.write(0.7);
          s.at('c');
          s.tex('24\\div 2=\\pink{12}', [1015, 430], { size: 62 }).write(0.7);
          k.to(12, 2.6, { ease: 'lin', delay: 0.6 });
          s.at('d', 0.6);
          s.group(s.label(() => `兔 **${K()}**`, [1130, 550], { size: 62, c: 'pink' }), s.label(() => `鸡 **${35 - K()}**`, [900, 550], { size: 62, c: 'gold' })).pop(0.5, { gap: 1 });
          s.at('fin', 1);
          k.to(0, 1.6);
          s.wait(2.6);
          k.to(12, 2.2, { ease: 'lin' });
        },
      },
    ],
  };
};
