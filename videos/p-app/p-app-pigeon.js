// 抽屉原理与推理
// 核心画面：故意把鸽子分得最散，每个笼子轮着来，还是躲不掉下一只
export default ({ range, lerp, clamp }) => {
  const BIRD = '🐦';
  /** 笼子：尖顶加栏杆底边 */
  const cage = (s, x, y, w, h, c = 'violet') => s.path([[x - w / 2, y], [x - w / 2, y - h], [x, y - h - 46], [x + w / 2, y - h], [x + w / 2, y], [x - w / 2, y]], { c, w: 6, fill: 0.08 });
  /** 一只袜子，(x,y) 是中心 */
  const sock = (ctx, c, col, x, y, k = 1) => {
    ctx.beginPath();
    ctx.moveTo(x - 24 * k, y - 50 * k);
    ctx.lineTo(x + 14 * k, y - 50 * k);
    ctx.lineTo(x + 14 * k, y + 8 * k);
    ctx.quadraticCurveTo(x + 48 * k, y + 14 * k, x + 48 * k, y + 32 * k);
    ctx.quadraticCurveTo(x + 48 * k, y + 48 * k, x + 24 * k, y + 48 * k);
    ctx.lineTo(x - 4 * k, y + 48 * k);
    ctx.quadraticCurveTo(x - 24 * k, y + 46 * k, x - 24 * k, y + 24 * k);
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.fillStyle = c(col, 0.55);
    ctx.fill();
    ctx.strokeStyle = c(col);
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 24 * k, y - 34 * k);
    ctx.lineTo(x + 14 * k, y - 34 * k);
    ctx.stroke();
  };
  const month = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
  const MX = (i) => 101 + i * 98;

  return {
    scenes: [
      {
        title: '打个赌',
        say: '我敢打赌：[p]随便找 13 个人来，[bet]里面一定有两个人，在同一个月过生日。[how]我一个都不认识，也没问过他们生日，凭什么敢赌？[less]要是只来 12 个人，我还敢赌吗？',
        draw(s) {
          const cs = ['blue', 'green', 'pink', 'gold', 'orange', 'violet'];
          const ps = range(13).map((i) => s.person([100 + i * 90, 400], { h: 138 + ((i * 37) % 5) * 9, c: cs[(i * 5) % 6] }));
          const w = s.label('打赌！', [640, 105], { size: 96, c: 'gold' });
          s.at(0);
          w.pop(0.5);
          s.at('p', -0.1);
          s.group(ps).pop(0.35, { gap: 0.1 });
          s.at('p', 1.6);
          const n = s.label('**13** 个人', [640, 490], { size: 64 });
          n.show();
          s.at('bet');
          w.hide(0.3);
          s.label('一定有两人同月生日', [640, 105], { size: 76, c: 'gold' }).show(0.4, { delay: 0.3 });
          s.at('how', 0.5);
          const qs = ps.map((_, i) => s.label('?', [100 + i * 90, 196], { size: 44, c: 'dim' }));
          s.group(qs).pop(0.3, { gap: 0.1 });
          s.at('less', 0.4);
          s.group(ps[12], qs[12]).hide(0.5);
          n.set('**12** 个人').pulse(0.7, { by: 1.2 });
        },
        ask: { q: '要是只来了 12 个人，还能说“一定”有两个人同月生日吗？', options: ['能', '不能'], answer: 1, why: '12 个人有可能一人占一个月，正好错开。那 13 个人呢？先看看鸽子。' },
      },
      {
        title: '第四只鸽子',
        say: '4 只鸽子，3 个笼子。[try]我偏不让它们挤，一个笼子只放 1 只。[three]放完 3 只，笼子都有鸽子了，[last]还剩 1 只。去这个笼子？挤了。去那个？也挤了。[any]随便去哪儿，都躲不掉。[say]所以总有一个笼子，至少有 2 只。',
        draw(s) {
          const cx = [260, 640, 1020];
          const y = 500;
          const cg = cx.map((x) => cage(s, x, y, 270, 210));
          s.at(0).group(cg).draw(0.7, { gap: 0.12 });
          const pos = range(4).map((i) => [500 + i * 94, 110]);
          const go = range(4).map(() => s.num(0));
          const tx = s.num(0);
          const X4 = () => (tx.v <= 1 ? lerp(cx[0], cx[1], tx.v) : lerp(cx[1], cx[2], tx.v - 1)) + 62;
          const bd = range(4).map((i) => s.icon(BIRD, () => {
            const to = i < 3 ? [cx[i] - 58, y - 58] : [X4(), y - 58 - Math.sin(Math.PI * (tx.v % 1)) * 270];
            const p = go[i].v;
            return [lerp(pos[i][0], to[0], p), lerp(pos[i][1], to[1], p) - Math.sin(Math.PI * p) * 40];
          }, { size: 100 }));
          s.at(0.4).group(bd).pop(0.4, { gap: 0.15 });
          s.at('try', 0.6);
          s.stagger(range(3), 0.8, (i) => go[i].to(1, 0.9));
          s.at('three', 0.6);
          s.group(cg).pulse(0.7, { by: 1.5, gap: 0.15 });
          s.at('last');
          bd[3].pulse(0.8, { by: 1.35 });
          s.at('last', 1.6);
          go[3].to(1, 0.9);
          s.at('last', 3.3);
          tx.to(1, 0.8);
          s.at('any');
          tx.to(2, 0.8);
          const hot = s.rect(() => (go[3].v > 0.95 ? cx[Math.round(tx.v)] - 135 : -900), y - 210, 270, 210, { c: 'pink', w: 8, fill: 0.12 });
          s.at('last', 2.4);
          hot.show(0.2);
          const two = s.label(() => '**2** 只', () => [cx[Math.round(tx.v)], y + 45], { size: 56, c: 'pink' });
          two.show(0.2);
          s.at('any', 1.4);
          tx.to(1, 0.7);
          s.at('say', 0.2);
          tx.to(0, 0.7);
          s.label('总有一个笼子，至少 2 只', [640, 110], { size: 64, c: 'gold' }).pop();
        },
        ask: { q: '11 只鸽子飞进 4 个笼子，11 除以 4，商 2 余 3。总有一个笼子里，至少有几只？', options: ['2 加 3，5 只', '2 加 1，3 只', '2 只'], answer: 1, why: '剩下的 3 只不会非挤在一起，它们也可以分开站。摆一摆就看见了。' },
      },
      {
        title: '故意分得最散',
        say: '还是老办法，故意分得最散。[deal]一轮一轮地发，每个笼子先进 2 只，[left]还剩 3 只。[sp]这 3 只也分开站，一个笼子一只。[max]最挤的笼子，就是 2 加 1，3 只，不是 2 加 3。[full]要是正好 12 只，平均每笼 3 只，一只不剩，就不用再加 1 了。',
        draw(s) {
          const n = s.num(0, { min: 1, max: 16, step: 1, label: '鸽子', fmt: (v) => `${Math.round(v)} 只` });
          const N = () => Math.round(n.v);
          const cx = [200, 480, 760, 1040];
          const y = 370;
          const h = 240;
          const cg = cx.map((x) => cage(s, x + 20, y, 250, h));
          s.at(0).group(cg).show(0.4, { gap: 0.1 });
          const top = () => Math.ceil(N() / 4);
          const birds = s.custom((ctx, { a, c }) => {
            ctx.font = '86px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (let i = 0; i < 16; i++) {
              const q = clamp(n.v - i);
              if (q <= 0) continue;
              const g = i % 4;
              const l = Math.floor(i / 4);
              ctx.globalAlpha = a * clamp(q * 2);
              ctx.fillStyle = '#fff';
              ctx.fillText(BIRD, cx[g] + 20 + (l % 2 ? 56 : -56), y - 58 - Math.floor(l / 2) * 104 - (1 - q) * 150);
            }
            for (let g = 0; g < 4; g++) {
              const k = Math.ceil((N() - g) / 4);
              const hot = N() > 0 && k === top();
              ctx.globalAlpha = a;
              ctx.fillStyle = c(hot ? 'pink' : 'dim');
              ctx.font = '700 46px sans-serif';
              if (k > 0) ctx.fillText(`${k} 只`, cx[g] + 20, y + 38);
            }
          });
          birds.show(0.1);
          s.at('deal', 0.2);
          n.to(8, 2.8, { ease: 'lin' });
          s.at('left', -0.2);
          const f = s.tex(() => `${N()}\\div 4=${Math.floor(N() / 4)}${N() % 4 ? `\\cdots\\cdots ${N() % 4}` : ''}`, [640, 490], { size: 76 });
          const f0 = s.tex('11\\div 4=2\\cdots\\cdots 3', [640, 490], { size: 76 });
          f0.write(0.8);
          s.at('sp', 0.4);
          n.to(11, 1.8, { ease: 'lin' });
          s.at('max', -0.1);
          f0.hide(0.2);
          f.show(0.2, { delay: 0.1 });
          const r = s.label(() => (N() % 4 ? `最挤的：${Math.floor(N() / 4)} + 1 = **${top()}** 只` : `正好分完：**${top()}** 只`), [640, 590], { size: 58, c: 'pink' });
          r.pop(0.5, { delay: 0.6 });
          s.at('full', 0.8);
          n.to(12, 0.9);
          r.pulse(0.8, { by: 1.15, delay: 2.2 });
        },
      },
      {
        title: '最倒霉的时候',
        say: '停电了，抽屉里有红、黄、蓝三种袜子，乱成一堆。[q]最少拿几只，才能保证有两只同色？[bad]想要保证，就得想最倒霉的情况：[one]红的一只，黄的一只，蓝的一只，偏偏全不一样！[four]可第 4 只呢？不管什么颜色，都能配成一双。[ans]所以是 4 只。',
        draw(s) {
          const cs = ['red', 'gold', 'blue'];
          const X = [520, 700, 880];
          const y = 250;
          const m = s.num(0);
          const four = s.num(0);
          const seen = s.num(1);
          s.at(0);
          const pile = s.custom((ctx, { a, c }) => {
            ctx.globalAlpha = a * seen.v;
            for (let i = 0; i < 15; i++) sock(ctx, c, cs[(i * 7) % 3], 280 + (i % 8) * 100 + (i > 7 ? 50 : 0), 230 + Math.floor(i / 8) * 130 + ((i * 13) % 5) * 7, 0.95);
          });
          pile.show(0.4);
          s.at('q', -0.6);
          seen.to(0.12, 0.8);
          const q = s.label('**?** 只', [640, 300], { size: 110, c: 'pink' });
          s.at('q', 0.6);
          q.pop();
          s.at('bad', 0.2);
          q.hide(0.3);
          pile.hide(0.4);
          const slot = X.map((x) => s.panel(x - 88, y - 110, 176, 220, { c: 'dim' }));
          s.group(slot).show(0.4, { gap: 0.15, delay: 0.5 });
          s.at('one', -0.2);
          m.to(3, 3.2, { ease: 'lin' });
          const G = s.custom((ctx, { t, a, c }) => {
            for (let i = 0; i < 3; i++) {
              const p = clamp(m.v - i);
              if (p <= 0) continue;
              ctx.globalAlpha = a * p;
              sock(ctx, c, cs[i], X[i] - 10, y + (1 - p) * 120, 1.3);
            }
            if (four.v > 0) {
              const k = Math.floor(t * 1.1) % 3;
              ctx.globalAlpha = a * four.v;
              sock(ctx, c, cs[k], X[k] - 10, 490, 1.3);
              ctx.strokeStyle = c(cs[k]);
              ctx.lineWidth = 7;
              ctx.beginPath();
              ctx.roundRect(X[k] - 88, y - 110, 176, 420, 20);
              ctx.stroke();
            }
          });
          G.show(0.1);
          const l3 = s.label('3 只，全不同', [1120, y], { size: 42, c: 'dim' });
          s.at('one', 3);
          l3.show();
          s.at('four');
          four.to(1, 0.5);
          s.label('第 4 只', [1110, 490], { size: 54, c: 'pink' }).pop();
          s.at('ans', -0.2);
          s.tex('3+1=\\pink{4}', [215, 370], { size: 72 }).pop();
        },
        ask: { q: '还是这三种颜色，每种都有 5 只。要保证拿到两只不同颜色的，最少拿几只？', options: ['2 只', '4 只', '6 只'], answer: 2, why: '这回最倒霉的情况变了：一直拿到同一种颜色。那要拿到第几只才换颜色呢？' },
      },
      {
        title: '换个目标',
        say: '这回要的是两只不同色。最倒霉会怎样？[run]一只红，又一只红，还是红……[five]5 只红的全拿光了，[six]第 6 只，再也没有红的了，一定是别的颜色！[ans]5 加 1，6 只。[rule]所以先问自己：要什么？怎样才算一直得不到？然后再加 1。',
        draw(s) {
          const k = s.num(5, { min: 2, max: 8, step: 1, label: '每种颜色', fmt: (v) => `${Math.round(v)} 只` });
          const K = () => Math.round(k.v);
          const m = s.num(0);
          const last = s.num(0);
          const y = 230;
          const X = (i) => 640 + (i - K() / 2) * 125;
          const G = s.custom((ctx, { t, a, c }) => {
            for (let i = 0; i < K(); i++) {
              const p = clamp(m.v * (m.v >= 5 ? 9 : 1) - i);
              if (p <= 0) continue;
              ctx.globalAlpha = a * p;
              sock(ctx, c, 'red', X(i), y + (1 - p) * 110, 1.05);
              ctx.fillStyle = c('dim');
              ctx.font = '600 36px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(String(i + 1), X(i) + 4, y + 108);
            }
            if (last.v > 0) {
              const col = Math.floor(t * 1.1) % 2 ? 'gold' : 'blue';
              ctx.globalAlpha = a * last.v;
              sock(ctx, c, col, X(K()), y, 1.05);
              ctx.fillStyle = c('pink');
              ctx.font = '700 40px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(String(K() + 1), X(K()) + 4, y + 110);
            }
          });
          s.at(0);
          const goal = s.label('目标：两只**不同色**', [640, 80], { size: 56 });
          goal.show();
          G.show(0.1);
          s.at('run', -0.1);
          m.to(5, Math.max(2.6, s.span('run', 'five') + 0.2), { ease: 'lin' });
          s.at('five', 0.6);
          s.brace([X(0) - 40, y + 130], [X(4) + 60, y + 130], { c: 'red', side: -1 }).draw(0.6).hide(0.3, { delay: Math.max(1.4, s.span('five', 'ans') - 0.8) });
          s.at('six', 0.2);
          last.to(1, 0.4);
          s.at('ans', -0.2);
          s.tex(() => `\\red{${K()}}+1=\\pink{${K() + 1}}`, [640, 440], { size: 96 }).pop();
          s.at('rule', 1);
          s.label('最倒霉的只数 **+ 1**', [640, 570], { size: 64, c: 'gold' }).pop();
          goal.pulse(0.8, { by: 1.2, delay: 0.2 });
        },
      },
      {
        title: '谁也躲不掉',
        say: '“躲不掉”这一招，还能用来破案。三个人，一个画画，一个唱歌，一个跳舞。[a]小红不画画，也不唱歌，那她只能跳舞。[b]小兰不画画，跳舞又有人了，她只能唱歌。[c]剩下的画画，就是小丽。[fin]把不可能的划掉，剩下的就躲不掉。',
        draw(s) {
          const X = [560, 780, 1000];
          const Y = [220, 360, 500];
          const cols = ['🎨 画画', '🎤 唱歌', '💃 跳舞'];
          const who = ['小红', '小兰', '小丽'];
          const box = Y.map((y) => X.map((x) => s.panel(x - 100, y - 60, 200, 120, { c: 'dim' })));
          s.at(0);
          s.group(who.map((t, i) => s.label(t, [350, Y[i]], { size: 56 }))).show(0.4, { gap: 0.2 });
          s.group(box).show(0.4, { gap: 0.05 });
          s.at(3.4);
          s.stagger(cols, 1, (t, i) => s.label(t, [X[i], 110], { size: 46 }).pop());
          const no = (r, c) => s.group(s.line([X[c] - 26, Y[r] - 26], [X[c] + 26, Y[r] + 26], { c: 'red', w: 9 }), s.line([X[c] + 26, Y[r] - 26], [X[c] - 26, Y[r] + 26], { c: 'red', w: 9 }));
          const yes = (r, c) => s.path([[X[c] - 34, Y[r] + 2], [X[c] - 8, Y[r] + 30], [X[c] + 38, Y[r] - 32]], { c: 'green', w: 12 });
          s.at('a', 0.5);
          no(0, 0).draw(0.3);
          s.at('a', 1.6);
          no(0, 1).draw(0.3);
          s.at('a', 2.9);
          yes(0, 2).draw(0.5);
          s.at('b', 0.6);
          no(1, 0).draw(0.3);
          s.at('b', 1.8);
          s.group(no(1, 2), no(2, 2)).draw(0.3);
          s.at('b', 3.2);
          yes(1, 1).draw(0.5);
          s.at('b', 3.9);
          no(2, 1).draw(0.3);
          s.at('c', 0.8);
          const last = yes(2, 0);
          last.draw(0.5);
          s.at('fin', 2);
          last.pulse(0.9, { by: 1.8 });
        },
      },
      {
        title: '赌赢了',
        say: '回到那个赌。一年 12 个月，就是 12 个笼子。[each]最倒霉的情况，12 个人一人占一个月，正好错开。[last]第 13 个人来了，这个人的生日在几月？[any]不管在几月，那个月都有人了！[win]所以我敢赌：一定。',
        draw(s) {
          const who = s.num(1, { min: 1, max: 12, step: 1, label: '第 13 个人的生日', fmt: (v) => `${month[clamp(Math.round(v), 1, 12) - 1]}月` });
          const y = 330;
          const W = 92;
          const box = range(12).map((i) => s.panel(MX(i) - W / 2, y - 200, W, 210, { c: 'violet' }));
          const nm = month.map((t, i) => s.label(`${t}月`, [MX(i), y - 230], { size: 30, c: 'dim' }));
          s.at(0).group(box, nm).show(0.3, { gap: 0.04 });
          const land = s.num(0);
          const hot = s.rect(() => (land.v > 0.9 ? MX(Math.round(who.v) - 1) - W / 2 : -900), y - 200, W, 210, { c: 'pink', w: 7, fill: 0.16 });
          const ps = range(12).map((i) => s.person([MX(i) - 14, y], { h: 116, c: 'blue' }));
          s.at('each', 1);
          s.group(ps).pop(0.3, { gap: 0.16 });
          hot.show(0.1);
          const px = () => lerp(640, MX(who.v - 1) + 20, land.v);
          const py = () => lerp(590, y, land.v);
          const p13 = s.person(() => [px(), py()], { h: 116, c: 'pink' });
          s.at('last');
          p13.pop();
          const l13 = s.label('第 13 个人', [690, 540], { size: 46, c: 'pink', dir: 'right', gap: 0 });
          l13.show();
          s.at('any', -0.8);
          l13.hide(0.3);
          land.to(1, 0.8);
          s.at('any', 0.3);
          who.to(12, 2.6, { ease: 'lin' });
          s.at('win');
          who.to(5, 1.2);
          const r = s.label(() => `${month[clamp(Math.round(who.v), 1, 12) - 1]}月，两个人`, [640, 440], { size: 60, c: 'pink' });
          r.show(0.4, { delay: 0.8 });
          s.tex('12+1=\\pink{13}', [640, 560], { size: 88 }).pop(0.5, { delay: 1 });
        },
      },
    ],
  };
};
