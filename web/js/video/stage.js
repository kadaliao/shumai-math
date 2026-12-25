// 舞台：把一支视频的任意时刻画到页面上。播放器、检查工具和导出都用它。
import { W, H, KIT, COLORS, Scene, buildScene, labelHTML, clamp, rnd } from './engine.js';
import { INTRO, OUTRO } from './timing.js';
import { planVideo, voiceFits } from './plan.js';

const FONTS = ['KaTeX_Main', 'KaTeX_Math', 'KaTeX_AMS', 'KaTeX_Size1', 'KaTeX_Size2', 'KaTeX_Size3', 'KaTeX_Size4', 'KaTeX_Caligraphic', 'KaTeX_Fraktur'];
export const fontsReady = () => Promise.all([...FONTS.map((f) => `24px ${f}`), 'italic 24px KaTeX_Math', 'bold 24px KaTeX_Main'].map((f) => document.fonts.load(f).catch(() => {})));

/** 录音信息。404 是真没有；其他失败多半是网络抖动，再试两次 */
async function getVoice(url) {
  for (const wait of [600, 2000, 0]) {
    const r = await fetch(url).catch(() => null);
    if (r?.ok) return r.json();
    if (r?.status === 404 || !wait) return null;
    await new Promise((f) => setTimeout(f, wait));
  }
}

/** 载入一支视频的脚本（和录音信息） */
export async function loadVideo(id, { voice = true, base = 'data/' } = {}) {
  const root = new URL(base, document.baseURI).href;
  const [mod, v] = await Promise.all([
    import(`${root}videos/${id}.js`),
    voice ? getVoice(`${root}voice/${id}.json`) : null,
  ]);
  const def = mod.default(KIT);
  let ok = false;
  try {
    ok = !!v && voiceFits(v, planVideo(def, v, '#4cc4ff'));
  } catch {
    /* 段落数对不上 */
  }
  if (v && !ok) console.warn(`${id} 的录音和脚本对不上，先用字幕版`);
  return { id, def, voice: ok ? v : null, audio: ok ? `${root}voice/${id}.m4a?v=${v.v}` : null };
}

export class Stage {
  /** info: { title, crumb, color, pre: [{t,c}], next: [{t,c}] } */
  constructor(root, { def, voice, info }) {
    this.root = root;
    this.def = def;
    this.info = info;
    this.tl = planVideo(def, voice, info.color);
    root.classList.add('v-stage');
    this.canvas = document.createElement('canvas');
    this.over = document.createElement('div');
    this.over.className = 'v-over';
    this.cap = document.createElement('div');
    this.cap.className = 'v-cap';
    root.append(this.canvas, this.over);
    this.over.append(this.cap);
    this.ctx = this.canvas.getContext('2d');
    this.list = [
      { start: 0, dur: INTRO, end: INTRO, make: () => introScene(info), caps: [] },
      ...this.tl.scenes.map((sc) => ({ ...sc, make: () => buildScene(def.scenes[sc.i], sc.marks, info.color) })),
      { start: this.tl.end, dur: OUTRO, end: this.tl.total, make: () => outroScene(info), caps: [] },
    ];
    this.t = 0;
    this.showCap = true;
    this.onFonts = () => {
      for (const it of this.list) it.scene?.labels().forEach((l) => (l.box = null));
      this.render(this.t);
    };
    document.fonts.addEventListener('loadingdone', this.onFonts);
    this.resize();
  }
  get total() {
    return this.tl.total;
  }
  resize() {
    const w = this.root.clientWidth || W;
    this.scale = w / W;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const px = Math.round(w * dpr);
    if (this.canvas.width !== px) {
      this.canvas.width = px;
      this.canvas.height = Math.round((px * H) / W);
      this.bg = null;
    }
    this.over.style.transform = `scale(${this.scale})`;
    this.render(this.t);
  }
  sceneAt(t) {
    const i = this.list.findIndex((s) => t < s.end);
    return i < 0 ? this.list.length - 1 : i;
  }
  mount(it) {
    it.scene = it.make();
    it.el = document.createElement('div');
    it.el.className = 'v-scene';
    this.over.insertBefore(it.el, this.cap);
    it.scene.labels().forEach((l) => l.mount(it.el));
  }
  paintBg() {
    const c = document.createElement('canvas');
    c.width = this.canvas.width;
    c.height = this.canvas.height;
    const g = c.getContext('2d');
    g.scale(c.width / W, c.width / W);
    g.fillStyle = COLORS.bg;
    g.fillRect(0, 0, W, H);
    const [r, gg, b] = [1, 3, 5].map((i) => parseInt(this.info.color.slice(i, i + 2), 16));
    for (const [x, y, R, a] of [[1060, 40, 720, 0.085], [120, 720, 620, 0.05]]) {
      const gr = g.createRadialGradient(x, y, 0, x, y, R);
      gr.addColorStop(0, `rgba(${r},${gg},${b},${a})`);
      gr.addColorStop(1, `rgba(${r},${gg},${b},0)`);
      g.fillStyle = gr;
      g.fillRect(0, 0, W, H);
    }
    const R = rnd(5);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = `rgba(200,210,255,${0.04 + R() * 0.12})`;
      g.fillRect(R() * W, R() * H, 1.4, 1.4);
    }
    this.bg = c;
  }
  render(t) {
    this.t = t = clamp(t, 0, this.total);
    const i = this.sceneAt(t);
    const it = this.list[i];
    if (!it.scene) this.mount(it);
    this.list.forEach((o, j) => {
      if (o.el) o.el.style.display = j === i ? '' : 'none';
    });
    const s = it.scene;
    const lt = t - it.start;
    s.now = lt;
    const cut = this.def.scenes[it.i]?.cut;
    const next = this.def.scenes[(it.i ?? -2) + 1]?.cut;
    const vis = Math.min(cut ? 1 : clamp(lt / 0.35), next || i === this.list.length - 1 ? 1 : clamp((it.dur - lt) / 0.3));
    const [cx, cy, z] = ['x', 'y', 'z'].map((k) => s.cam_[k].at(lt));
    const ctx = this.ctx;
    const k = this.canvas.width / W;
    if (!this.bg) this.paintBg();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.drawImage(this.bg, 0, 0);
    ctx.setTransform(k * z, 0, 0, k * z, k * (W / 2 - cx * z), k * (H / 2 - cy * z));
    ctx.globalAlpha = vis;
    for (const o of s.objs) o.paint(ctx);
    ctx.globalAlpha = 1;
    it.el.style.opacity = vis;
    it.el.style.transform = `translate(${W / 2 - cx * z}px,${H / 2 - cy * z}px) scale(${z})`;
    const L = s.labels();
    // 提问时整个画面会缩小，量文字要按屏幕上的实际比例
    const real = L.some((l) => !l.box) ? this.over.getBoundingClientRect().width / W || this.scale : this.scale;
    for (const l of L) l.paintDOM(real * z);
    const cap = this.showCap ? it.caps.find((c) => lt >= c.t0 && lt < c.t1) : null;
    const text = cap ? cap.text : '';
    if (text !== this.capText) {
      this.capText = text;
      this.cap.innerHTML = text ? `<span>${labelHTML(text)}</span>` : '';
      this.onCaption?.(text);
    }
  }
  destroy() {
    document.fonts.removeEventListener('loadingdone', this.onFonts);
    this.root.replaceChildren();
  }
}

/* 片头：信号从前置知识点出发，沿着突触汇到这个知识点。片尾：再从它传向后面的知识点。 */

const spread = (n, w) => Array.from({ length: n }, (_, i) => W / 2 + (n > 1 ? (i / (n - 1) - 0.5) * Math.min(w, (n - 1) * 270) : 0));

function neuron(s, at, info) {
  const halo = s.circle(at, 34, { c: 'main', w: 2, fill: 0.12 });
  const core = s.dot(at, { c: 'main', r: 13 });
  return { halo, core };
}

function introScene(info) {
  const s = new Scene({ end: INTRO }, info.color);
  const O = [W / 2, 250];
  const xs = spread(Math.min(5, info.pre.length), 1000);
  info.pre.slice(0, 5).forEach((p, i) => {
    const A = [xs[i], 560];
    const l = s.link(A, O, { bend: (xs[i] - W / 2) * 0.16, head: false, c: p.c, w: 2.5, a: 0.55, gap: [12, 36] });
    s.at(0).group(s.dot(A, { c: p.c, r: 8 }), s.label(p.t, A, { size: 26, dir: 'down', c: 'dim' })).show(0.3);
    s.at(0.1).group(l).draw(0.6);
    s.at(0.5 + i * 0.06).group(l).signal(0.75, { c: 'ink' });
  });
  const { halo, core } = neuron(s, O, info);
  s.at(info.pre.length ? 1.0 : 0.2).group(core, halo).pop(0.6);
  s.wait(0.1).group(halo).pulse(0.8, { by: 2 });
  s.at(0.7);
  s.label(info.title, [W / 2, 368], { size: info.title.length > 14 ? 52 : 68, font: 'serif', weight: 700 }).show(0.6);
  s.label(info.crumb, [W / 2, 442], { size: 26, c: 'main' }).show(0.6, { delay: 0.2 });
  return s;
}

function outroScene(info) {
  const s = new Scene({ end: OUTRO }, info.color);
  const O = [W / 2, 470];
  const { halo, core } = neuron(s, O, info);
  s.at(0.05).group(core, halo).pop(0.4);
  s.label(info.title, [W / 2, 530], { size: 40, font: 'serif', weight: 700, dir: 'down', gap: 4 }).show(0.4);
  const list = info.next.slice(0, 5);
  const xs = spread(list.length, 1000);
  list.forEach((p, i) => {
    const B = [xs[i], 200];
    const l = s.link(O, B, { bend: (W / 2 - xs[i]) * 0.16, head: false, c: p.c, w: 2.5, a: 0.55, gap: [36, 12] });
    s.at(0.4).group(l).draw(0.6);
    s.at(0.8 + i * 0.08).group(l).signal(0.8, { c: 'ink' });
    s.at(1.4 + i * 0.08).group(s.dot(B, { c: p.c, r: 9 })).pop(0.4);
    s.label(p.t, B, { size: 28, dir: 'up' }).show(0.4);
  });
  if (list.length) s.at(1.3).label('学会它，就能往这些方向走', [W / 2, 90], { size: 28, c: 'dim' }).show(0.5);
  return s;
}

/** 这一刻的文字有没有出界、太小、压到字幕、互相重叠；发现一处就调用 hit(编号, 说明) */
function checkLabels(stage, it, lt, hit) {
  const name = (l) => (stage.root.contains(l.el) ? l.el.textContent : '').slice(0, 18) || String(typeof l.str === 'function' ? '' : l.str).slice(0, 18);
  const s = it.scene;
  const all = s.labels();
  const [z, cx, cy] = ['z', 'x', 'y'].map((k) => s.cam_[k].at(lt));
  const vis = all.filter((l) => l.g('o') > 0.4 && l.g('p') > 0.6 && !(l.morphOut && lt >= l.morphOut.t0) && !(l.morphIn && lt < l.morphIn.t0 + l.morphIn.d) && l.el.textContent.trim());
  const B = vis.map((l) => {
    const [x, y] = l.center();
    const k = l.g('z') * z;
    const X = (x - cx) * z + W / 2;
    const Y = (y - cy) * z + H / 2;
    // 公式的行高比字形高，按字形大致收一点
    return [X - (l.box.w * k) / 2, Y - (l.box.h * k) / 2 + l.size * k * 0.16, X + (l.box.w * k) / 2, Y + (l.box.h * k) / 2 - l.size * k * 0.16];
  });
  B.forEach((b, i) => {
    const n = all.indexOf(vis[i]);
    if (b[0] < 12 || b[2] > W - 12 || b[1] < 8) hit(`o${n}`, `“${name(vis[i])}”超出画面`);
    if (vis[i].size * vis[i].g('z') * z < 25) hit(`z${n}`, `“${name(vis[i])}”字太小，手机上看不清（至少 26）`);
    if (b[3] > 646) hit(`c${n}`, `“${name(vis[i])}”压到字幕区（y > 640）`);
    for (let j = 0; j < i; j++) {
      const c = B[j];
      const w = Math.min(b[2], c[2]) - Math.max(b[0], c[0]);
      const h = Math.min(b[3], c[3]) - Math.max(b[1], c[1]);
      if (w > 3 && h > 3 && w * h > 0.12 * Math.min((b[2] - b[0]) * (b[3] - b[1]), (c[2] - c[0]) * (c[3] - c[1]))) hit(`x${n}-${all.indexOf(vis[j])}`, `“${name(vis[i])}”和“${name(vis[j])}”重叠`);
    }
  });
}

/** 每场的滑块：在这一场快结束时停住，拖到两头和中间会是什么样 */
export function knobStops(stage) {
  return stage.list.flatMap((it) => {
    if (it.i == null) return [];
    const t = it.start + it.dur - 0.45;
    stage.render(t);
    return it.scene.nums.flatMap((n, k) => {
      if (!n.knob) return [];
      const { min, max, step = (max - min) / 200, label = '' } = n.knob;
      const mid = min + Math.round((max - min) / 2 / step) * step; // 只取观众真能拖到的值
      return [min, mid, max].map((v) => ({ t, scene: it.i, k, v, label }));
    });
  });
}

/** 把滑块按到指定的值再画 */
export function renderWithKnob(stage, { t, scene, k, v }) {
  stage.render(t);
  const it = stage.list.find((x) => x.i === scene);
  it.scene.nums[k].over = v;
  stage.render(t);
  const out = [];
  checkLabels(stage, it, t - it.start, (key, msg) => out.push(msg));
  for (const l of it.scene.labels()) if (l.g('o') > 0.4 && /NaN|Infinity|undefined/.test(l.el.textContent)) out.push(`“${l.el.textContent.slice(0, 20)}”不是正常的数`);
  return out;
}

/**
 * 自动检查整支视频：文字出界、压住字幕、互相重叠，以及画面长时间不动。
 * 返回 [{ scene, t, msg }]
 */
export function inspect(stage) {
  const out = [];
  const seen = new Map();
  const hit = (key, scene, t, msg) => {
    const h = seen.get(key) || { n: 0, scene, t, msg };
    h.n++;
    seen.set(key, h);
  };
  stage.list.forEach((it, si) => {
    if (it.i == null) return;
    const title = `第 ${it.i + 1} 场「${it.title || ''}」`;
    for (let lt = 0.5; lt < it.dur - 0.3; lt += 0.4) {
      stage.render(it.start + lt);
      checkLabels(stage, it, lt, (key, msg) => hit(`${si}-${key}`, title, lt, msg));
    }
    // 静止时间
    const spans = it.scene.spans.filter(([a, b]) => b > a).sort((a, b) => a[0] - b[0]);
    const first = Math.min(...it.scene.spans.map(([a]) => a), it.dur);
    if (first > 1.5) hit(`e${si}`, title, 0, `开场 ${first.toFixed(1)} 秒画面是空的`), hit(`e${si}`);
    let last = 0;
    for (const [a, b] of [...spans, [it.dur, it.dur]]) {
      if (a - last > 7) hit(`s${si}-${a}`, title, last, `画面有 ${(a - last).toFixed(1)} 秒没有任何变化`), hit(`s${si}-${a}`);
      last = Math.max(last, b);
    }
  });
  for (const h of seen.values()) if (h.n >= 2) out.push({ scene: h.scene, t: +h.t.toFixed(1), msg: h.msg });
  return out;
}
