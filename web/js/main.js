// 入口：把图谱数据、学习进度、三维场景和界面接在一起。
import { loadGraph, loadNodeContent } from './core/graph.js';
import { createStore } from './core/store.js';
import { BRANCH_COLORS } from './core/theme.js';
import { createScene } from './scene/scene.js';
import { createPanel } from './ui/panel.js';
import { createHud } from './ui/hud.js';

const boot = document.getElementById('boot');

const RULER_W = 100; // 左侧学段标尺占的宽度

async function start() {
  const graph = await loadGraph();
  const store = createStore(graph);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panelRoot = document.getElementById('panel');

  let selected = null;
  let branchFocus = null;
  let domainOpen = null;

  const scene = createScene({
    canvas: document.getElementById('stage'),
    labelRoot: document.getElementById('labels'),
    graph,
    store,
    reducedMotion,
    onPick: (n) => (n ? select(n) : deselect()),
    onPickDomain: (d) => openDomain(d),
  });

  const panel = createPanel({
    root: panelRoot,
    graph,
    store,
    loadContent: loadNodeContent,
    actions: { navigate: (n) => select(n), close: () => deselect(), domain: (d) => openDomain(d), pace: (n) => scene.setPace(n) },
  });

  const hud = createHud({
    graph,
    store,
    scene,
    actions: {
      navigate: (n) => select(n),
      home() {
        deselect();
        scene.resetView();
      },
      stage(s) {
        deselect();
        scene.flyToStage(s);
        hud.showCaption(s.name, s.desc, 5000);
      },
      branch(id) {
        deselect();
        branchFocus = id;
        hud.setBranch(id);
        scene.focus(id ? graph.nodes.filter((n) => n.branch === id) : null);
        if (id) scene.resetView();
      },
      grown() {
        if (store.stats().mastered === 0 && !selected) hud.showCaption('从一个光点开始', '点图谱里任意一个光点，读讲解、做训练，把它点亮。答对的题会让它和前置知识之间长出突触。', 9000);
        else hud.hideCaption();
      },
    },
  });

  function focusOn(n) {
    // 高亮“它依赖的一切”和“它直接通向的”
    const nodes = new Set([n, ...graph.ancestors(n), ...n.next]);
    const edges = graph.edges.filter((e) => (nodes.has(e.from) && nodes.has(e.to) && e.to !== n && !n.next.includes(e.to)) || e.to === n || e.from === n);
    scene.focus(nodes, edges);
  }

  function select(n, { tab, fly = true } = {}) {
    hud.closePop();
    hud.hideCaption();
    if (branchFocus) {
      branchFocus = null;
      hud.setBranch(null);
    }
    selected = n;
    domainOpen = null;
    scene.select(n);
    focusOn(n);
    panel.open(n, { tab });
    coverRight(panel.width);
    if (fly) scene.flyToNode(n);
    // 点已点亮的神经元会让它放电，信号沿训练出来的突触向后传
    if (store.isMastered(n.id)) scene.fire(n, { power: 0.6 });
    if (location.hash !== `#/${n.id}`) history.replaceState(null, '', `#/${n.id}`);
  }

  /** 右侧面板占掉 w 像素后，镜头中心和提示条都让到剩下的区域中间（宽屏左边还有学段标尺）。 */
  function coverRight(w) {
    const wide = window.innerWidth > 900;
    const covered = wide ? w : 0;
    scene.setInset(covered ? covered - RULER_W : 0);
    document.documentElement.style.setProperty('--covered', `${covered}px`);
  }

  function openDomain(d) {
    hud.closePop();
    hud.hideCaption();
    branchFocus = null;
    hud.setBranch(null);
    selected = null;
    domainOpen = d;
    scene.select(null);
    const set = new Set(d.nodes);
    scene.focus(set, graph.edges.filter((e) => set.has(e.from) && set.has(e.to)));
    panel.openDomain(d);
    coverRight(panel.width);
    scene.flyToDomain(d);
    if (location.hash !== `#/${d.id}`) history.replaceState(null, '', `#/${d.id}`);
  }

  function deselect() {
    if (!selected && !branchFocus && !domainOpen) return;
    selected = null;
    domainOpen = null;
    branchFocus = null;
    hud.setBranch(null);
    scene.select(null);
    scene.focus(null);
    panel.close();
    coverRight(0);
    history.replaceState(null, '', location.pathname + location.search);
  }

  store.on((change) => {
    scene.refresh();
    if (change.reset) return;
    const a = change.answered;
    if (a?.correct) scene.fire(graph.byId.get(a.id));
    const bulk = change.ids.length > 3;
    if (!bulk) {
      const made = change.newSynapses;
      made.forEach((e, k) => {
        setTimeout(() => {
          scene.formSynapse(e);
          if (made.length <= 2) hud.toast(`新突触形成：<b>${e.from.title}</b> 接通 <b>${e.to.title}</b>`, { color: BRANCH_COLORS[e.to.branch] });
          // 一次长出好几条时只说一句，免得提示挡住图谱
          else if (k === 0) hud.toast(`一次长出 <b>${made.length}</b> 条新突触`, { color: BRANCH_COLORS[e.to.branch] });
        }, 700 + k * 450);
      });
      for (const id of change.newlyMastered) {
        const n = graph.byId.get(id);
        hud.toast(`已点亮 <b>${n.title}</b>`, { color: BRANCH_COLORS[n.branch] });
        if (!a) scene.fire(n, { power: 1.5 });
      }
    }
    if (selected) focusOn(selected);
  });

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && (selected || domainOpen) && !/input|textarea/i.test(document.activeElement.tagName)) deselect();
  });
  window.addEventListener('resize', () => coverRight(selected || domainOpen ? panel.width : 0));
  window.addEventListener('hashchange', () => {
    const key = location.hash.replace(/^#\//, '');
    const n = graph.byId.get(key);
    const d = graph.domainById.get(key);
    if (n && n !== selected) select(n);
    else if (d && d !== domainOpen) openDomain(d);
  });

  boot.classList.add('out');
  setTimeout(() => boot.remove(), 900);

  const deepKey = location.hash.replace(/^#\//, '');
  const deep = graph.byId.get(deepKey);
  const deepDomain = graph.domainById.get(deepKey);
  const seen = localStorage.getItem('shumai.seenIntro');
  if (deep) {
    scene.setGrowth(1.2);
    select(deep);
  } else if (deepDomain) {
    scene.setGrowth(1.2);
    openDomain(deepDomain);
  } else {
    scene.playGrowth(seen ? 4 : 11);
    try {
      localStorage.setItem('shumai.seenIntro', '1');
    } catch {
      /* 无痕模式下忽略 */
    }
  }

  // 静息态活动：已点亮的神经元偶尔自发放电，信号沿突触扩散
  if (!reducedMotion) {
    setInterval(() => {
      if (document.hidden || scene.paused || scene.growth < 1) return;
      const lit = graph.nodes.filter((n) => store.isMastered(n.id) && n.outEdges.some((e) => store.edgeActive(e)));
      if (lit.length) scene.fire(lit[Math.floor(Math.random() * lit.length)], { power: 0.2 });
    }, 2600);
  }

  // 调试与自动化测试入口
  window.__shumai = { graph, store, scene, panel, select, deselect };
}

start().catch((err) => {
  console.error(err);
  boot.classList.add('error');
  boot.textContent = `没能启动：${err.message}\n\n请在项目目录运行 npm start，然后刷新页面。`;
});
