// 视频播放器：时钟、控制条、章节、中途提问、可以动手拖的参数。
import { h } from '../ui/widgets.js';
import { labelHTML } from './engine.js';
import { Stage, loadVideo, fontsReady } from './stage.js';

const SPEEDS = [1, 1.25, 1.5, 2, 0.75];
const KEY = 'shumai.video.v1';
const ASK = 0.34; // 提问停在转场淡出之前，图还是亮的
const prefs = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
};
const save = (p) => {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...prefs(), ...p }));
  } catch {}
};
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/**
 * 在 root 里放一个播放器。
 * opts: { id, info, base, voice, wideOnPlay, onPlaying(正在播放, 铺满窗口), onEnd(), actions: [{label, primary, run}] }
 */
export async function createPlayer(root, opts) {
  const { def, voice, audio: audioUrl } = await loadVideo(opts.id, { base: opts.base, voice: opts.voice });
  await fontsReady();
  const pref = prefs();
  const stageEl = h('div', { class: 'v-stage' });
  const under = h('p', { class: 'v-under', 'aria-hidden': 'true' });
  const poster = h('button', { type: 'button', class: 'v-poster', 'aria-label': `播放视频：${opts.info.title}` }, h('span', { class: 'v-play' }));
  const overlay = h('div', { class: 'v-overlay', hidden: true });
  const btn = h('button', { type: 'button', class: 'v-btn v-toggle', 'aria-label': '播放' });
  const time = h('span', { class: 'v-time' });
  const seek = h('input', { type: 'range', class: 'v-seek', min: 0, max: 1000, step: 1, value: 0, 'aria-label': '播放进度' });
  const marks = h('div', { class: 'v-marks', 'aria-hidden': 'true' });
  const speed = h('button', { type: 'button', class: 'v-btn v-text', title: '播放速度' });
  const capBtn = h('button', { type: 'button', class: 'v-btn v-text', title: '显示或隐藏字幕' }, '字幕');
  const wide = h('button', { type: 'button', class: 'v-btn v-text', title: '铺满窗口' }, '放大');
  const full = h('button', { type: 'button', class: 'v-btn v-text', title: '全屏' }, '全屏');
  const knobs = h('div', { class: 'v-knobs', hidden: true });
  const chapters = h('ol', { class: 'v-chapters' });
  const frame = h('div', { class: 'v-frame' }, stageEl, poster, overlay);
  const bar = h('div', { class: 'v-bar' }, btn, h('div', { class: 'v-track' }, seek, marks), time, speed, capBtn, wide, full);
  const note = voice ? null : h('p', { class: 'v-note' }, '这支视频的配音还在录制，先看字幕版。');
  const el = h('section', { class: 'v-player', 'aria-label': `视频讲解：${opts.info.title}`, tabindex: '-1' }, frame, under, bar, note, knobs, chapters);
  root.append(el);

  const stage = new Stage(stageEl, { def, voice, info: opts.info });
  const audio = audioUrl ? new Audio(audioUrl) : null;
  if (audio) audio.preload = 'metadata';

  let t = 0;
  let playing = false;
  let started = false;
  let rate = pref.rate || 1;
  let last = 0; // 上一帧的 performance.now()
  let raf = 0;
  const asked = new Set();
  stage.showCap = pref.cap !== false;

  /* 时钟：有录音时以录音为准，两次刷新之间用系统时钟补平 */
  function tick(now) {
    if (!playing) return;
    raf = requestAnimationFrame(tick);
    const dt = Math.min(0.25, (now - last) / 1000) * rate;
    last = now;
    let nt = t + dt;
    if (audio && !audio.ended && audio.duration) {
      const at = audio.currentTime;
      if (Math.abs(at - nt) > 0.12) nt = at;
      else nt += (at - nt) * 0.08;
      if (nt < t && t - nt < 0.12) nt = t; // 不倒退
    }
    // 中途提问
    const sc = stage.tl.scenes.find((s) => s.ask && t < s.end - ASK && nt >= s.end - ASK);
    if (sc && !asked.has(sc.i)) {
      go(sc.end - ASK);
      pause();
      ask(sc);
      return;
    }
    if (nt >= stage.total) {
      go(stage.total);
      pause();
      finish();
      return;
    }
    t = nt;
    paint();
  }

  function paint() {
    stage.render(t);
    if (document.activeElement !== seek || playing) seek.value = Math.round((t / stage.total) * 1000);
    seek.style.setProperty('--p', `${(t / stage.total) * 100}%`);
    const txt = `${mmss(t)} / ${mmss(stage.total)}`;
    if (time.textContent !== txt) time.textContent = txt;
    const cur = stage.tl.scenes.findLast((s) => t >= s.start - 0.01)?.i ?? 0;
    if (cur !== chapters.cur) {
      chapters.cur = cur;
      [...chapters.children].forEach((c, i) => c.firstChild.setAttribute('aria-current', String(i === cur)));
    }
  }

  function go(x) {
    t = Math.min(Math.max(0, x), stage.total);
    if (audio) audio.currentTime = Math.min(t, audio.duration || t);
    paint();
  }

  function play() {
    if (playing) return;
    if (t >= stage.total - 0.05) {
      asked.clear();
      go(0);
    }
    started = true;
    overlay.hidden = true;
    makeRoom();
    poster.hidden = true;
    clearKnobs();
    playing = true;
    last = performance.now();
    if (audio) {
      audio.playbackRate = rate;
      audio.currentTime = t;
      audio.play().catch(() => {});
    }
    raf = requestAnimationFrame(tick);
    state();
  }
  function pause() {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(raf);
    audio?.pause();
    state();
    showKnobs();
  }
  const toggle = () => (playing ? pause() : play());

  function state() {
    el.classList.toggle('is-playing', playing);
    el.classList.toggle('is-started', started);
    btn.setAttribute('aria-label', playing ? '暂停' : '播放');
    speed.textContent = `${rate}×`;
    capBtn.setAttribute('aria-pressed', String(stage.showCap));
    opts.onPlaying?.(playing, el.classList.contains('is-wide'));
  }

  /* 提问时把画面缩小一点、往上让，卡片不盖住图 */
  const roomy = new ResizeObserver(() => makeRoom());
  function makeRoom() {
    const card = overlay.hidden || !overlay.classList.contains('is-ask') || el.classList.contains('is-small') ? null : overlay.firstElementChild;
    const H_ = frame.clientHeight;
    const k = card ? Math.min(1, Math.max(0.45, (H_ - card.offsetHeight - 30) / (H_ * 0.89))) : 1; // 最下面一条是字幕的位置，可以被盖住
    stageEl.style.transform = k < 1 ? `scale(${k})` : '';
    stageEl.classList.toggle('is-back', k < 1);
  }

  /* 提问：先猜，再往下看 */
  function ask(sc) {
    asked.add(sc.i);
    const a = sc.ask;
    const why = h('div', { class: 'v-why', hidden: true });
    const cont = h('button', { type: 'button', class: 'btn', onclick: play }, '继续看');
    const skip = h('button', { type: 'button', class: 'btn-quiet', onclick: play }, '跳过');
    const opts_ = a.options.map((o, i) =>
      h('button', {
        type: 'button',
        class: 'v-opt',
        html: labelHTML(o),
        onclick: () => {
          opts_.forEach((b, j) => {
            b.disabled = true;
            if (j === a.answer) b.classList.add('is-right');
            else if (j === i) b.classList.add('is-wrong');
          });
          why.innerHTML = `<b>${a.answer == null ? '记住你的猜测' : i === a.answer ? '猜对了' : '没猜中，很多人都会这样想'}</b> ${labelHTML(a.why || '')}`;
          why.hidden = false;
          skip.replaceWith(cont);
          cont.focus({ preventScroll: true });
        },
      }),
    );
    overlay.replaceChildren(h('div', { class: 'v-ask', role: 'dialog', 'aria-label': '先猜一猜' }, h('p', { class: 'v-q', html: labelHTML(a.q) }), h('div', { class: 'v-opts' }, opts_), why, h('div', { class: 'v-ask-foot' }, skip)));
    overlay.classList.remove('is-end');
    overlay.classList.add('is-ask');
    overlay.hidden = false;
    roomy.disconnect();
    roomy.observe(overlay.firstElementChild);
    makeRoom();
  }

  function finish() {
    opts.onEnd?.();
    const acts = (opts.actions || []).map((a) =>
      h('button', { type: 'button', class: a.primary ? 'btn' : 'btn-quiet', onclick: () => { setWide(false); a.run(); } }, a.label));
    overlay.classList.remove('is-ask');
    overlay.classList.add('is-end');
    makeRoom();
    overlay.replaceChildren(h('div', { class: 'v-end' }, ...acts, h('button', { type: 'button', class: 'btn-quiet', onclick: play }, '重看一遍')));
    overlay.hidden = false;
  }

  /* 暂停时可以拖的参数 */
  function clearKnobs() {
    knobs.hidden = true;
    for (const it of stage.list) it.scene?.nums.forEach((n) => (n.over = null));
  }
  function showKnobs() {
    const it = stage.list[stage.sceneAt(t)];
    const nums = (it.scene?.nums || []).filter((n) => n.knob);
    if (!nums.length) return;
    knobs.replaceChildren(
      h('span', { class: 'v-knob-tip' }, '拖动试试'),
      ...nums.map((n) => {
        const { min, max, step = (max - min) / 200, label = '', fmt = (v) => String(+v.toFixed(2)) } = n.knob;
        const out = h('output', {}, fmt(n.v));
        const inp = h('input', { type: 'range', min, max, step, value: n.v, 'aria-label': label.replace(/\$/g, '') });
        inp.addEventListener('input', () => {
          n.over = +inp.value;
          out.textContent = fmt(n.over);
          stage.render(t);
        });
        return h('label', {}, h('span', { html: labelHTML(label) }), inp, out);
      }),
    );
    knobs.hidden = false;
  }

  /* 放大：把播放器搬到页面最上层，铺满窗口 */
  const holder = document.createComment('player');
  function setWide(on) {
    if (on === el.classList.contains('is-wide')) return;
    if (on) {
      el.replaceWith(holder);
      document.body.append(el);
    } else holder.replaceWith(el);
    el.classList.toggle('is-wide', on);
    document.body.classList.toggle('has-wide-video', on);
    wide.textContent = on ? '收起' : '放大';
    fit();
    state();
    el.focus({ preventScroll: true });
  }

  function fit() {
    stage.resize();
    el.classList.toggle('is-small', stage.scale < 0.44);
    makeRoom();
    under.innerHTML = stage.capText ? labelHTML(stage.capText) : '';
  }
  stage.onCaption = (text) => (under.innerHTML = text ? labelHTML(text) : '');

  // 章节和进度条上的刻度
  stage.tl.scenes.forEach((s) => {
    marks.append(h('i', { style: `left:${(s.start / stage.total) * 100}%`, class: '' }));
    if (s.ask) marks.append(h('i', { style: `left:${(s.end / stage.total) * 100}%`, class: 'is-ask' }));
    chapters.append(h('li', {}, h('button', { type: 'button', onclick: () => { go(s.start + 0.02); if (started && !playing) play(); else if (!started) begin(s.start + 0.02); } }, h('span', {}, mmss(s.start)), s.title)));
  });

  function begin(at) {
    if (at != null) t = at;
    if (opts.wideOnPlay && innerWidth >= 900) setWide(true);
    play();
  }
  poster.addEventListener('click', () => begin());
  btn.addEventListener('click', () => (started ? toggle() : begin()));
  stageEl.addEventListener('click', toggle);
  seek.addEventListener('input', () => {
    poster.hidden = true;
    overlay.hidden = true;
    makeRoom();
    started = true;
    clearKnobs();
    go((seek.value / 1000) * stage.total);
    if (!playing) showKnobs();
  });
  speed.addEventListener('click', () => {
    rate = SPEEDS[(SPEEDS.indexOf(rate) + 1) % SPEEDS.length];
    if (audio) audio.playbackRate = rate;
    save({ rate });
    state();
  });
  capBtn.addEventListener('click', () => {
    stage.showCap = !stage.showCap;
    save({ cap: stage.showCap });
    stage.capText = null;
    stage.render(t);
    state();
  });
  wide.addEventListener('click', () => setWide(!el.classList.contains('is-wide')));
  full.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else (el.requestFullscreen || el.webkitRequestFullscreen)?.call(el);
  });
  const onKey = (e) => {
    const wide_ = el.classList.contains('is-wide');
    if (!wide_ && !el.contains(e.target)) return; // 铺满窗口时，焦点在哪里都听
    if (e.target.matches('input') && e.key !== 'Escape') return;
    if (e.key === ' ' && !e.target.matches('button')) toggle();
    else if (e.key === 'ArrowLeft') go(t - 5);
    else if (e.key === 'ArrowRight') go(t + 5);
    else if (e.key === 'Escape' && wide_ && !document.fullscreenElement) setWide(false);
    else return;
    e.preventDefault();
    e.stopPropagation();
  };
  document.addEventListener('keydown', onKey, true);
  const ro = new ResizeObserver(fit);
  ro.observe(stageEl);
  document.addEventListener('fullscreenchange', fit);
  const hide = () => document.hidden && pause();
  document.addEventListener('visibilitychange', hide);

  t = 1.9; // 封面：片头快结束时的画面
  fit();
  paint();
  t = 0;
  seek.value = 0;
  seek.style.setProperty('--p', '0%');
  time.textContent = `0:00 / ${mmss(stage.total)}`;
  state();
  const api = {
    el, stage, play, pause, go, setWide,
    get playing() { return playing; },
    get time() { return t; },
    destroy() {
      pause();
      setWide(false);
      ro.disconnect();
      roomy.disconnect();
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('fullscreenchange', fit);
      document.removeEventListener('visibilitychange', hide);
      if (audio) audio.removeAttribute('src');
      stage.destroy();
      el.remove();
    },
  };
  return api;
}
