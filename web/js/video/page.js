// 独立的视频页：video.html#知识点编号。
// 检查工具用 video.html?sheet=编号 打开，会得到 window.__sheet。
import { videoInfo } from './info.js';

const main = document.getElementById('main');
const graph = await (await fetch('data/graph.json')).json();
const q = new URLSearchParams(location.search);

if (q.has('sheet')) {
  const { Stage, loadVideo, fontsReady, inspect, knobStops, renderWithKnob } = await import('./stage.js');
  await fontsReady();
  document.body.replaceChildren();
  /** 把一支视频铺成一张总览图。times 省略时每场自动取 per 个时刻。返回检查结果 */
  window.__sheet = async (id, { cols = 4, w = 480, per = 3, only = null, times = null, voice = true, knobs = false } = {}) => {
    const { def, voice: v } = await loadVideo(id, { voice });
    const info = videoInfo(graph, id);
    const sheet = document.createElement('div');
    sheet.id = 'sheet';
    sheet.style.gridTemplateColumns = `repeat(${cols}, ${w}px)`;
    sheet.style.setProperty('--w', w + 'px');
    document.body.replaceChildren(sheet);
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;left:0;top:0;width:1280px;visibility:hidden';
    document.body.append(probe);
    const ps = new Stage(probe, { def, voice: v, info });
    const issues = knobs ? [] : inspect(ps);
    const tl = ps.tl;
    let list = knobs ? knobStops(ps).map((k) => ({ ...k, knob: true, name: `${k.scene + 1}.${tl.scenes[k.scene].title}  ${k.label.replace(/\$/g, '')} = ${+k.v.toFixed(2)}` })) : times?.map((t) => ({ t, name: `${t.toFixed(1)}s` }));
    if (!list) {
      list = [];
      for (const s of tl.scenes) {
        if (only != null && s.i !== only) continue;
        for (let k = 1; k <= per; k++) {
          const lt = per === 1 ? s.dur * 0.85 : 0.8 + ((s.dur - 1.4) * k) / per;
          list.push({ t: s.start + lt, name: `${s.i + 1}.${s.title || ''}  ${lt.toFixed(1)}/${s.dur.toFixed(1)}s` });
        }
      }
    }
    ps.destroy();
    probe.remove();
    for (const it of list) {
      const fig = document.createElement('figure');
      const box = document.createElement('div');
      const cap = document.createElement('figcaption');
      cap.textContent = it.name;
      fig.append(cap, box);
      sheet.append(fig);
      const st = new Stage(box, { def, voice: v, info });
      if (it.knob) for (const msg of new Set(renderWithKnob(st, it))) issues.push({ scene: `${it.name}：`, t: +(it.t - tl.scenes[it.scene].start).toFixed(1), msg });
      else st.render(it.t);
    }
    await new Promise((r) => setTimeout(r, 60));
    const R = sheet.getBoundingClientRect();
    return { issues, total: tl.total, scenes: tl.scenes.map((s) => ({ title: s.title, start: s.start, dur: s.dur, marks: s.marks })), chars: tl.paras.reduce((n, p) => n + p.read.length, 0), size: [Math.ceil(R.width), Math.ceil(R.height)] };
  };
  window.__ready = true;
} else {
  const { createPlayer } = await import('./player.js');
  const { h } = await import('../ui/widgets.js');
  let player = null;
  const open = async () => {
    player?.destroy();
    main.replaceChildren();
    const id = location.hash.replace(/^#\/?/, '');
    const list = graph.nodes.filter((n) => n.v);
    if (!list.some((n) => n.id === id)) {
      main.append(h('h1', {}, '数脉视频'), h('ul', {}, list.map((n) => h('li', {}, h('a', { href: `#${n.id}` }, n.t)))));
      return;
    }
    const info = videoInfo(graph, id);
    document.title = `${info.title} · 数脉视频`;
    main.append(h('a', { href: `./#/${id}` }, '在知识图谱里打开'), h('h1', {}, info.title));
    player = await createPlayer(main, { id, info, voice: list.find((n) => n.id === id).v === 2, actions: [{ label: '去做题，把它点亮', primary: true, run: () => (location.href = `./#/${id}`) }] });
    window.__player = player;
  };
  addEventListener('hashchange', open);
  await open();
}
