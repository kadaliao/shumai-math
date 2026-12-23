// 仪表层：搜索、学段标尺、统计、分支图例、推荐/复习/进度浮层、生长控制、字幕、提示。
import { h } from './widgets.js';
import { BRANCH_COLORS } from '../core/theme.js';

const $ = (id) => document.getElementById(id);

export function createHud({ graph, store, scene, actions }) {
  // ———— 提示 ————
  function toast(html, { color } = {}) {
    const el = h('div', { class: 'toast', html, style: color ? `--c:${color}` : '' });
    $('toasts').append(el);
    while ($('toasts').children.length > 4) $('toasts').firstChild.remove();
    setTimeout(() => el.classList.add('out'), 3600);
    setTimeout(() => el.remove(), 4200);
  }

  // ———— 统计与学段标尺 ————
  const rulerBtns = new Map();
  for (const s of graph.stages) {
    const fill = h('i');
    const count = h('span', { class: 'count' });
    const btn = h('button', { type: 'button', title: s.desc, onclick: () => actions.stage(s) }, h('span', { class: 'tick' }, fill), h('span', { class: 'name' }, s.name), count);
    rulerBtns.set(s.id, { btn, fill, count });
    $('ruler').append(btn);
  }
  $('stat-total').textContent = ` / ${graph.nodes.length}`;

  function updateStats() {
    const st = store.stats();
    $('stat-mastered').textContent = st.mastered;
    $('stat-synapses').textContent = st.synapses;
    $('stat-streak').textContent = st.streak;
    for (const s of graph.stages) {
      const done = s.nodes.filter((n) => store.isMastered(n.id)).length;
      const r = rulerBtns.get(s.id);
      r.count.textContent = `${done} / ${s.nodes.length}`;
      r.fill.style.height = `${(done / s.nodes.length) * 100}%`;
    }
    const due = store.dueList().length;
    $('review-btn').hidden = due === 0;
    $('review-count').textContent = due;
  }

  // ———— 分支图例（点一下只看这个分支） ————
  let branchFocus = null;
  const legendBtns = new Map();
  for (const [id, name] of Object.entries(graph.branches)) {
    const btn = h('button', { type: 'button', style: `--c:${BRANCH_COLORS[id]}`, 'aria-pressed': 'false', onclick: () => actions.branch(branchFocus === id ? null : id) }, name);
    legendBtns.set(id, btn);
    $('legend').append(h('li', {}, btn));
  }
  function setBranch(id) {
    branchFocus = id;
    for (const [k, b] of legendBtns) b.setAttribute('aria-pressed', String(k === id));
  }

  // ———— 搜索 ————
  const input = $('search-input');
  input.value = '';
  const results = $('search-results');
  let hits = [];
  let cursor = 0;
  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const scored = [];
    for (const n of graph.nodes) {
      const t = n.title.toLowerCase();
      let score = -1;
      if (t === q) score = 0;
      else if (t.startsWith(q)) score = 1;
      else if (t.includes(q)) score = 2;
      else if (n.hint.toLowerCase().includes(q)) score = 3;
      else if (n.domain.name.toLowerCase().includes(q)) score = 4;
      if (score >= 0) scored.push([score * 1000 + n.i, n]);
    }
    return scored.sort((a, b) => a[0] - b[0]).slice(0, 12).map((x) => x[1]);
  }
  function renderResults() {
    results.hidden = !input.value.trim();
    results.replaceChildren(
      ...(hits.length
        ? hits.map((n, k) =>
            h('li', { role: 'option', 'aria-selected': String(k === cursor), onmousedown: (ev) => (ev.preventDefault(), choose(n)) }, h('span', {}, n.title), h('span', { class: 'where' }, `${n.stage.name} / ${n.domain.name}`)),
          )
        : [h('li', { class: 'empty' }, '没有找到。换个词试试，比如“导数”“群”“概率”。')]),
    );
  }
  function choose(n) {
    input.value = '';
    results.hidden = true;
    input.blur();
    actions.navigate(n);
  }
  input.addEventListener('input', () => {
    hits = search(input.value);
    cursor = 0;
    renderResults();
  });
  input.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      ev.preventDefault();
      if (hits.length) cursor = (cursor + (ev.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length;
      renderResults();
    } else if (ev.key === 'Enter' && hits[cursor]) choose(hits[cursor]);
    else if (ev.key === 'Escape') {
      input.value = '';
      results.hidden = true;
      input.blur();
    }
  });
  input.addEventListener('blur', () => setTimeout(() => (results.hidden = true), 120));
  input.addEventListener('focus', () => input.value.trim() && renderResults());
  window.addEventListener('keydown', (ev) => {
    if (ev.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      ev.preventDefault();
      input.focus();
    }
  });

  // ———— 浮层 ————
  const pop = $('popover');
  let popOwner = null;
  function closePop() {
    pop.hidden = true;
    popOwner?.setAttribute('aria-expanded', 'false');
    popOwner = null;
  }
  function openPop(owner, build) {
    if (popOwner === owner) return closePop();
    closePop();
    popOwner = owner;
    owner.setAttribute('aria-expanded', 'true');
    pop.replaceChildren(...build());
    pop.hidden = false;
    const r = owner.getBoundingClientRect();
    const w = pop.offsetWidth;
    const hgt = pop.offsetHeight;
    // 右侧面板打开时，浮层留在没被盖住的区域里
    const covered = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--covered')) || 0;
    const left = Math.max(12, Math.min(window.innerWidth - covered - w - 12, r.left + r.width / 2 - w / 2));
    const below = r.top < window.innerHeight / 2;
    pop.style.left = left + 'px';
    pop.style.top = (below ? r.bottom + 8 : r.top - hgt - 8) + 'px';
  }
  document.addEventListener('pointerdown', (ev) => {
    if (!pop.hidden && !pop.contains(ev.target) && !popOwner?.contains(ev.target)) closePop();
  });
  window.addEventListener('keydown', (ev) => ev.key === 'Escape' && closePop());

  const nodeRow = (n, right) =>
    h('li', {}, h('button', { type: 'button', onclick: () => (closePop(), actions.navigate(n)) }, h('span', { class: 'dot', style: `--c:${BRANCH_COLORS[n.branch]}` }), h('span', {}, n.title), h('span', { class: 'where' }, right ?? `${n.stage.name} / ${n.domain.name}`)));

  $('next-btn').addEventListener('click', () =>
    openPop($('next-btn'), () => {
      const rec = store.recommend(7);
      const st = store.stats();
      if (!rec.length) return [h('h3', {}, '接下来学什么'), h('p', {}, '暂时没有前置已齐备的新知识点。可以点图谱里任何一个光点，查看通往它的路径。')];
      return [
        h('h3', {}, '接下来学什么'),
        h('p', {}, st.mastered ? '这些知识点的前置你都已点亮，现在学正合适。' : '从这里出发。如果你不是从零开始，可以在右上角“我的进度”里把已经学过的学段整体点亮。'),
        h('ul', { class: 'row-list' }, rec.map((n) => nodeRow(n))),
      ];
    }),
  );

  $('review-btn').addEventListener('click', () =>
    openPop($('review-btn'), () => {
      const due = store.dueList();
      return [
        h('h3', {}, '该复习了'),
        h('p', {}, '这些突触正在变弱。每个知识点再答对一道题，就能把它重新加固，下次复习的间隔也会拉长。'),
        h('ul', { class: 'row-list' }, due.slice(0, 30).map((n) => nodeRow(n, `记忆保持 ${Math.round(store.retention(n.id) * 100)}%`))),
      ];
    }),
  );

  $('menu-btn').addEventListener('click', () =>
    openPop($('menu-btn'), () => {
      const st = store.stats();
      let armed = false;
      const resetBtn = h(
        'button',
        {
          type: 'button',
          class: 'btn-quiet danger',
          onclick: () => {
            if (!armed) {
              armed = true;
              resetBtn.textContent = '再点一次，清空全部进度（不可恢复）';
              return;
            }
            store.reset();
            closePop();
            toast('进度已清空');
          },
        },
        '清空全部进度',
      );
      const file = h('input', { type: 'file', accept: 'application/json', hidden: true });
      file.addEventListener('change', async () => {
        try {
          store.import(await file.files[0].text());
          closePop();
          toast('进度已导入');
        } catch {
          toast('这个文件不是数脉导出的进度文件');
        }
      });
      return [
        h('h3', {}, '我的进度'),
        h('p', {}, `已点亮 ${st.mastered} 个知识点，形成 ${st.synapses} 条突触；累计答对 ${st.correct} 题，答错 ${st.wrong} 题。进度保存在这台设备的浏览器里。`),
        h('p', {}, '不是从零开始？把学过的学段整体点亮：'),
        h(
          'div',
          {},
          graph.stages.map((s) => {
            const all = s.nodes.every((n) => store.isMastered(n.id));
            return h(
              'div',
              { class: 'stage-row' },
              h('span', {}, `${s.name}（${s.nodes.length} 个知识点）`),
              h(
                'button',
                {
                  type: 'button',
                  class: 'btn-quiet',
                  onclick: () => {
                    store.setManual(s.nodes.map((n) => n.id), !all);
                    closePop();
                    toast(all ? `已取消「${s.name}」的整体标记` : `「${s.name}」已整体点亮`);
                  },
                },
                all ? '取消' : '我都学过',
              ),
            );
          }),
        ),
        h(
          'div',
          { class: 'stack', style: 'margin-top:14px' },
          h(
            'button',
            {
              type: 'button',
              class: 'btn-quiet',
              onclick: () => {
                const a = h('a', { href: URL.createObjectURL(new Blob([store.export()], { type: 'application/json' })), download: '数脉进度.json' });
                a.click();
                URL.revokeObjectURL(a.href);
              },
            },
            '导出进度文件',
          ),
          h('button', { type: 'button', class: 'btn-quiet', onclick: () => file.click() }, '导入进度文件'),
          file,
          resetBtn,
        ),
      ];
    }),
  );

  // ———— 形态切换 ————
  const modeBtns = { tree: $('mode-tree'), brain: $('mode-brain') };
  for (const [m, b] of Object.entries(modeBtns)) {
    b.addEventListener('click', () => {
      scene.setMode(m);
      for (const [k, x] of Object.entries(modeBtns)) x.setAttribute('aria-pressed', String(k === m));
    });
  }
  $('brand').addEventListener('click', (ev) => {
    ev.preventDefault();
    actions.home();
  });

  // ———— 生长与字幕 ————
  const range = $('growth-range');
  const caption = $('caption');
  let captionTimer = 0;
  function showCaption(title, text, ms = 0) {
    clearTimeout(captionTimer);
    $('caption-title').textContent = title;
    $('caption-text').textContent = text;
    caption.classList.add('is-on');
    if (ms) captionTimer = setTimeout(() => caption.classList.remove('is-on'), ms);
  }
  const hideCaption = () => caption.classList.remove('is-on');
  let shownStage = null;
  scene.onGrowth((v, playing) => {
    range.value = Math.round(Math.min(1, v) * 1000);
    let cur = graph.stages[0];
    for (const s of graph.stages) {
      const started = v >= scene.stageStart(s);
      rulerBtns.get(s.id).btn.classList.toggle('is-unborn', !started);
      if (started) cur = s;
    }
    if (playing && v < 1) {
      if (cur !== shownStage) {
        shownStage = cur;
        showCaption(cur.name, cur.desc);
      }
    } else if (shownStage) {
      shownStage = null;
      actions.grown();
    }
  });
  range.addEventListener('input', () => {
    scene.setGrowth((range.value / 1000) * 1.0 + (range.value >= 1000 ? 0.2 : 0));
    const v = range.value / 1000;
    let cur = graph.stages[0];
    for (const s of graph.stages) if (v >= scene.stageStart(s)) cur = s;
    showCaption(cur.name, cur.desc, 2500);
  });
  $('growth-play').addEventListener('click', () => {
    actions.home();
    scene.playGrowth(10);
  });

  store.on(updateStats);
  updateStats();

  return { toast, setBranch, showCaption, hideCaption, closePop };
}
