// 因数与倍数
// 核心画面：12 个方块，每排 1 个、2 个……一直试到 12 个；能排整齐的那几个数就是因数
// 一群东西挨个蹦一下，再落回原位
const hop = (sw, lay, delay = 0, gap = 0.07) => {
  sw.arrange((i, n) => [lay(i, n)[0], lay(i, n)[1] - 28], 0.22, { gap, delay });
  sw.arrange(lay, 0.26, { gap, delay: delay + 0.24 });
};
export default ({ range, clamp }) => ({
  scenes: [
    {
      title: '队伍排不齐',
      say: '体育课，12 个小朋友排队。[five]老师喊：每排 5 个！[left]咦，排完两排，剩下两个人没处站。[q]每排到底几个人，队伍才能整整齐齐，一个不剩？',
      draw(s) {
        const line = (i) => [90 + i * 100, 330 + (i % 3) * 22];
        const kids = s.swarm(12, { shape: 'text', text: (i) => (i % 2 ? '👦' : '👧'), r: 44, layout: line });
        s.at(0);
        kids.show(0.4);
        hop(kids, line, 0.6);
        s.at('five');
        const at = (i) => [360 + (i % 5) * 120, 150 + Math.floor(i / 5) * 150];
        kids.arrange(at, 1.2, { gap: 0.04 });
        s.group(range(2).map((j) => s.rect(296, 78 + j * 150, 608, 142, { c: 'green', w: 4 }))).draw(0.6, { gap: 0.4, delay: 1.2 });
        s.at('left');
        s.rect(296, 378, 608, 142, { c: 'red', w: 5, dash: true }).draw(0.7);
        s.label('还空着 3 个', [1080, 450], { size: 48, c: 'red' }).pop(0.4, { delay: 0.5 });
        s.at('q');
        s.label('每排 ? 个', [1080, 180], { size: 64, c: 'gold', weight: 700 }).pop();
        hop(kids, at, 1.4);
      },
    },
    {
      title: '一个一个试',
      say: '换成 12 个方块，一个一个试。[k1]每排 1 个，行。[k2]2 个，行。[k3]3 个、[k4]4 个，都行。[k5]5 个，不行，多出两个。[k6]6 个，行。[k7]从 7 往后，都剩一截，[k12]直到 12 个排成一长排，又行了。[all]能排整齐的这几个数，就叫 12 的因数。',
      draw(s) {
        const k = s.num(1, { min: 1, max: 12, step: 1, label: '每排几个', fmt: (v) => `${Math.round(v)} 个` });
        const K = () => clamp(Math.round(k.v), 1, 12);
        const seen = s.num(1);
        const u = 64;
        s.at(0);
        s.custom((ctx, { c }) => {
          const n = K();
          const ok = 12 % n === 0;
          const full = Math.floor(12 / n);
          const uu = n === 1 ? 36 : u;
          const x0 = 440 - (n * uu) / 2;
          const y0 = 50;
          for (let i = 0; i < 12; i++) {
            const r = Math.floor(i / n);
            const col = r < full ? (ok ? 'gold' : 'blue') : 'red';
            const x = x0 + (i % n) * uu;
            const y = y0 + r * uu;
            ctx.fillStyle = c(col, 0.45);
            ctx.fillRect(x + 2, y + 2, uu - 4, uu - 4);
            ctx.strokeStyle = c(col);
            ctx.lineWidth = 3;
            ctx.strokeRect(x + 2, y + 2, uu - 4, uu - 4);
          }
          if (!ok) {
            ctx.setLineDash([8, 8]);
            ctx.strokeStyle = c('red', 0.7);
            for (let i = 12; i < (full + 1) * n; i++) ctx.strokeRect(x0 + (i % n) * uu + 4, y0 + full * uu + 4, uu - 8, uu - 8);
            ctx.setLineDash([]);
          }
        }).show(0.4);
        s.label(() => `每排 **${K()}** 个`, [1040, 110], { size: 68 }).show(0.4);
        s.label(() => (12 % K() === 0 ? `正好 ${12 / K()} 排` : `多出 ${12 % K()} 个`), [1040, 220], { size: 56, c: 'gold' }).show(0.4);
        // 底下一排数：试过的亮起来，能排齐的变金色
        const cell = (i) => [110 + i * 96, 560];
        s.custom((ctx, { c }) => {
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.font = '44px KaTeX_Main, serif';
          for (let i = 0; i < 12; i++) {
            const [x, y] = cell(i);
            const tried = Math.max(seen.v, 1) >= i + 1;
            const ok = 12 % (i + 1) === 0;
            ctx.beginPath();
            ctx.arc(x, y, 36, 0, 7);
            if (tried && ok) {
              ctx.fillStyle = c('gold', 0.35);
              ctx.fill();
            }
            ctx.strokeStyle = c(tried && ok ? 'gold' : 'faint', 0.9);
            ctx.lineWidth = i + 1 === K() ? 7 : 3;
            ctx.stroke();
            ctx.fillStyle = c(tried ? (ok ? 'gold' : 'faint') : 'dim');
            ctx.fillText(String(i + 1), x, y + 2);
          }
        }).show(0.4);
        const go = (m, v) => {
          s.at(m, -0.1);
          k.to(v, 0.02);
          seen.to(v, 0.02);
        };
        s.at('k1');
        s.circle(cell(0), 44, { c: 'gold', w: 6 }).draw(0.4);
        go('k2', 2);
        go('k3', 3);
        go('k4', 4);
        go('k5', 5);
        go('k6', 6);
        s.at('k7');
        k.to(7, 0.02);
        seen.to(7, 0.02);
        const gap = Math.max(0.35, (s.marks.k12 - s.marks.k7 - 0.2) / 5);
        range(8, 12).forEach((v, i) => {
          k.to(v, 0.02, { delay: gap * (i + 1) });
          seen.to(v, 0.02, { delay: gap * (i + 1) });
        });
        go('k12', 12);
        s.at('all');
        s.label('12 的因数', [640, 465], { size: 56, c: 'gold', weight: 700 }).pop();
        s.group([1, 2, 3, 4, 6, 12].map((v) => s.circle(cell(v - 1), 44, { c: 'gold', w: 6 }))).draw(0.4, { gap: 0.25, delay: 0.4 });
        k.to(4, 0.02, { delay: 3 });
      },
    },
    {
      title: '手拉手来找',
      say: '因数喜欢成双成对。找 18 的因数，从 1 开始：[p1]1 和 18 一对，[p2]2 和 9 一对，[p3]3 和 6 一对。[no]4 不行，5 也不行。[meet]再往下是 6，6 和 3 已经见过面了。[stop]两头碰上，就可以收工，[six]一共 6 个，一个都不漏。',
      draw(s) {
        const X = (v) => 96 + (v - 1) * 64;
        const Y = 480;
        const nums = range(1, 19).map((v) => s.label(String(v), [X(v), Y], { size: 48, font: 'serif', c: 'dim' }));
        s.at(0);
        s.group(nums).show(0.3, { gap: 0.04 });
        const arc = (a, b, h, c) => {
          const cx = (X(a) + X(b)) / 2;
          const rx = (X(b) - X(a)) / 2;
          return s.path(range(41).map((i) => {
            const t = Math.PI * (1 - i / 40);
            return [cx + rx * Math.cos(t), Y - 45 - h * Math.sin(t)];
          }), { c, w: 7 });
        };
        const pairs = [['p1', 1, 18, 370, 'pink'], ['p2', 2, 9, 235, 'gold'], ['p3', 3, 6, 110, 'green']];
        ['p1', 'p2', 'p3'].forEach((m, i) => {
          const [, a, b, h, c] = pairs[i];
          s.at(m);
          s.group(nums[a - 1], nums[b - 1]).color(c, 0.3);
          arc(a, b, h, c).draw(0.9);
          s.group(nums[a - 1], nums[b - 1]).pulse(0.6, { by: 1.4 });
          s.label(`${a}×${b}`, [(X(a) + X(b)) / 2, Y - 45 - h + (i === 2 ? 42 : 45)], { size: 46, c }).show(0.4, { delay: 0.5 });
        });
        s.at('no');
        const cross = (v) => s.group(s.line([X(v) - 22, Y - 24], [X(v) + 22, Y + 24], { c: 'red', w: 5 }), s.line([X(v) + 22, Y - 24], [X(v) - 22, Y + 24], { c: 'red', w: 5 }));
        cross(4).draw(0.3);
        cross(5).draw(0.3, { delay: 0.9 });
        s.at('meet');
        s.circle([X(6), Y], 36, { c: 'green', w: 6 }).draw(0.5);
        nums[5].pulse(0.7, { by: 1.5, delay: 0.4 });
        nums[2].pulse(0.7, { by: 1.5, delay: 1.4 });
        s.at('stop');
        s.group(s.arrow([X(1), 565], [X(3), 565], { c: 'ink', w: 6 }), s.arrow([X(18), 565], [X(6), 565], { c: 'ink', w: 6 })).draw(1);
        s.at('six').group([1, 2, 3, 6, 9, 18].map((v) => nums[v - 1])).pulse(0.5, { by: 1.6, gap: 0.2 });
      },
    },
    {
      title: '36 有点怪',
      say: '再来找 36 的。[p1]1 和 36，长长一条；[p2]2 和 18；[p3]3 和 12；[p4]4 和 9，越来越胖。[five]5 不行。[p6]6 和 6，成了正方形！[count]数一数，36 一共有几个因数？',
      draw(s) {
        // 36 个方块重新排队：q 从 0 走到 4，依次是每排 36、18、12、9、6 个
        const cols = [36, 18, 12, 9, 6];
        const size = [32, 46, 62, 66, 66];
        const q = s.num(0);
        const jump = s.num(0);
        const spot = (n, i) => {
          const [k, u] = [cols[n], size[n]];
          const cx = n === 0 ? 640 : 460;
          return [cx + ((i % k) - (k - 1) / 2) * u, 280 + (Math.floor(i / k) - (36 / k - 1) / 2) * u, u];
        };
        s.at(0);
        s.custom((ctx, { c }) => {
          const n = Math.min(3, Math.floor(q.v));
          const f = q.v - n;
          for (let i = 0; i < 36; i++) {
            const e = clamp(f * 1.6 - (i / 36) * 0.6);
            const [A, B] = [spot(n, i), spot(n + 1, i)];
            const [x, y, u] = A.map((v, j) => v + (B[j] - v) * e * e * (3 - 2 * e));
            const y2 = y - 26 * Math.max(0, Math.sin(clamp(jump.v * 2 - i / 36) * Math.PI));
            ctx.fillStyle = c('gold', 0.45);
            ctx.fillRect(x - u / 2 + 2, y2 - u / 2 + 2, u - 4, u - 4);
            ctx.strokeStyle = c('gold');
            ctx.lineWidth = 3;
            ctx.strokeRect(x - u / 2 + 2, y2 - u / 2 + 2, u - 4, u - 4);
          }
        }).show(0.5);
        const list = [['p1', 1, 36], ['p2', 2, 18], ['p3', 3, 12], ['p4', 4, 9], ['p6', 6, 6]];
        const rowY = (i) => 90 + i * 92;
        ['p1', 'p2', 'p3', 'p4', 'p6'].forEach((m, i) => {
          const [, a, b] = list[i];
          s.at(m);
          if (i) q.to(i, 1);
          const g = s.group(s.label(String(a), [980, i ? rowY(i) : 420], { size: 66, font: 'serif', c: 'blue' }), s.label(String(b), [1160, i ? rowY(i) : 420], { size: 66, font: 'serif', c: 'pink' }), s.line([1022, i ? rowY(i) : 420], [1108, i ? rowY(i) : 420], { c: 'faint', w: 4 }));
          g.show(0.4, { delay: 0.3 });
          if (!i) {
            s.at('p2', -0.2);
            g.move([0, rowY(0) - 420], 0.5);
          }
        });
        s.at('five');
        jump.to(1, 1.2, { ease: 'lin' });
        s.at('p6', 0.9);
        s.rect(460 - 3 * 66 - 6, 280 - 3 * 66 - 6, 6 * 66 + 12, 6 * 66 + 12, { c: 'green', w: 7 }).draw(0.7);
        s.at('count');
        s.label('几个因数？', [460, 555], { size: 68, c: 'gold', weight: 700 }).pop();
      },
      ask: { q: '36 一共有几个因数？', options: ['10 个，5 对嘛', '9 个', '5 个'], answer: 1, why: '6 和 6 是同一个数，只能算一次。所以是 9 个，不是 10 个。' },
    },
    {
      title: '青蛙跳不完',
      say: '答案是 9 个，6 只能算一次。[turn]换个方向玩，青蛙每次跳 3 格：[j]3，6，9，12。[name]它踩到的每一格，都是 3 的倍数。[far]能跳完吗？跳不完，前面永远还有下一格！[cmp]所以因数数得完，最大的就是它自己；[mul]倍数数不完，最小的才是它自己。',
      draw(s) {
        const p = s.num(0); // 跳了几次
        const cam = s.num(0); // 画面左移多少格
        const g = 88;
        const Y = 330;
        s.at(0);
        s.custom((ctx, { c }) => {
          const x = (v) => 110 + (v - cam.v) * g;
          ctx.strokeStyle = c('dim');
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(0, Y);
          ctx.lineTo(1280, Y);
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const v0 = Math.max(0, Math.floor(cam.v) - 1);
          for (let v = v0; v < v0 + 17; v++) {
            const hit = v > 0 && v % 3 === 0 && p.v * 3 >= v - 0.05;
            ctx.beginPath();
            ctx.arc(x(v), Y, hit ? 15 : 8, 0, 7);
            ctx.fillStyle = c(hit ? 'green' : 'dim');
            ctx.fill();
            ctx.font = `${hit ? 54 : 36}px KaTeX_Main, serif`;
            ctx.fillStyle = c(hit ? 'green' : 'dim');
            ctx.fillText(String(v), x(v), Y + 60);
          }
          ctx.strokeStyle = c('green', 0.7);
          ctx.lineWidth = 4;
          const arc = (n, q) => {
            ctx.beginPath();
            for (let i = 0; i <= 30 * q; i++) {
              const t = i / 30;
              const X = x(3 * (n + t));
              const YY = Y - 20 - 150 * 4 * t * (1 - t);
              if (i) ctx.lineTo(X, YY);
              else ctx.moveTo(X, YY);
            }
            ctx.stroke();
          };
          const n = Math.floor(p.v + 1e-6);
          for (let j = Math.max(0, n - 6); j < n; j++) arc(j, 1);
          const f = p.v - n;
          if (f > 0.001) arc(n, f);
          ctx.font = '84px "PingFang SC", sans-serif';
          ctx.fillStyle = '#fff';
          ctx.fillText('🐸', x(3 * p.v), Y - 46 - 150 * 4 * f * (1 - f));
        }).show(0.4);
        const nine = s.group(s.label('36 的因数：9 个', [640, 70], { size: 56, c: 'gold', weight: 700 }), s.label('1，2，3，4，**6**，9，12，18，36', [640, 540], { size: 52, c: 'gold' }));
        s.at(0).group(nine).show(0.3);
        s.at('turn').group(nine).hide(0.4);
        s.at('j', -0.3);
        range(4).forEach((i) => p.to(i + 1, 0.55, { delay: i * 0.72 }));
        s.at('name');
        const nm = s.label('3 的倍数', [640, 520], { size: 68, c: 'green', weight: 700 });
        nm.pop();
        s.at('far');
        const T = s.span('far', 'cmp') - 0.4;
        p.to(28, T, { ease: 'inOut' });
        cam.to(28 * 3 - 7, T, { ease: 'inOut' });
        s.at('cmp');
        nm.hide(0.3);
        s.label('12 的因数：1，2，3，4，6，**12**', [640, 500], { size: 52, c: 'gold' }).show(0.4);
        s.at('mul');
        s.label('12 的倍数：**12**，24，36，48，……', [640, 580], { size: 52, c: 'green' }).show(0.4);
        p.to(31, 3, { ease: 'lin' });
        cam.to(31 * 3 - 7, 3, { ease: 'lin' });
      },
    },
    {
      title: '是谁的倍数',
      say: '还有个地方容易说错。[say]不能光说“12 是倍数”，要说：12 是 3 的倍数。[bro]就像不能光说“他是弟弟”，得讲清楚，是谁的弟弟。[both]3 是 12 的因数，12 是 3 的倍数，[back]一件事，两头说。[fin]排得整整齐齐、一个不剩，说的就是它们俩。',
      draw(s) {
        const A = s.label('3', [300, 220], { size: 170, font: 'serif', c: 'gold' });
        const B = s.label('12', [980, 220], { size: 170, font: 'serif', c: 'green' });
        s.at(0);
        B.show(0.4);
        s.at('say');
        const w = s.label('12 是倍数', [640, 480], { size: 70, c: 'red' });
        w.show();
        const st = s.line([450, 505], [830, 455], { c: 'red', w: 8 });
        st.draw(0.4, { delay: 1.1 });
        s.at('say', 2.3);
        s.group(w, st).hide(0.3);
        A.pop();
        const r = s.label('12 是 **3 的**倍数', [640, 480], { size: 70, c: 'green' });
        r.show();
        s.at('bro');
        s.group(A, B, r).hide(0.4);
        const big = s.person([470, 560], { h: 330, c: 'violet' });
        const boy = s.person([760, 560], { h: 220, c: 'orange' });
        boy.show(0.4, { delay: 0.3 });
        const q = s.label('弟弟？', [760, 270], { size: 60, c: 'orange' });
        q.pop(0.4, { delay: 0.6 });
        s.at('bro', 2.6);
        big.show(0.5);
        q.hide(0.2);
        const tag = s.label('是他的弟弟', [900, 270], { size: 60, c: 'orange' });
        tag.show(0.4);
        const tie = s.link([735, 330], [500, 260], { bend: -0.25, c: 'orange', w: 5 });
        tie.draw(0.6, { delay: 0.3 });
        s.at('both').group(big, boy, tag, tie).hide(0.3);
        s.at('both', 0.35);
        const A2 = s.label('3', [300, 280], { size: 170, font: 'serif', c: 'gold' });
        const B2 = s.label('12', [980, 280], { size: 170, font: 'serif', c: 'green' });
        s.group(A2, B2).show(0.3);
        const l1 = s.link([370, 230], [880, 230], { bend: -0.3, c: 'gold', w: 7 });
        const t1 = s.label('是它的因数', [625, 100], { size: 52, c: 'gold' });
        l1.draw(0.8);
        t1.show(0.4);
        s.wait(1.9);
        const l2 = s.link([880, 340], [370, 340], { bend: -0.3, c: 'green', w: 7 });
        const t2 = s.label('是它的倍数', [625, 470], { size: 52, c: 'green' });
        l2.draw(0.8);
        t2.show(0.4);
        s.at('back');
        l1.signal(0.9);
        l2.signal(0.9, { delay: 0.8 });
        s.at('fin').group(l1, l2, t1, t2, A2, B2).hide(0.4);
        const four = (i) => [460 + (i % 3) * 120, 100 + Math.floor(i / 3) * 122];
        const kids = s.swarm(12, { shape: 'text', text: (i) => (i % 2 ? '👦' : '👧'), r: 46, layout: four });
        s.at('fin', 0.4);
        kids.pour(1.2);
        s.label('4 排，每排 3 个', [1010, 290], { size: 52, c: 'gold' }).show(0.4, { delay: 0.9 });
        hop(kids, four, 2.4);
      },
    },
  ],
});
