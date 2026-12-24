// 视频脚本的时间轴。浏览器、检查工具和配音脚本共用同一份代码。
//
// 旁白的写法：
//   [rope]            时间标记。画面用 s.at('rope') 对准念到这里的时刻，不会念出来
//   {$a^2$|a 的平方}   竖线左边显示在字幕里，右边念出来

export const LEAD = 0.35; // 场景开头到第一句的留白
export const GAP = 0.4; // 段与段之间
export const TAIL = 0.9; // 最后一句之后
export const INTRO = 2.6; // 片头
export const OUTRO = 3; // 片尾

const PAUSE = { '。': 0.42, '！': 0.42, '？': 0.46, '…': 0.3, '：': 0.26, '；': 0.3, '，': 0.2, '、': 0.12, '—': 0.12 };
const isWord = (c) => /[0-9A-Za-z]/.test(c);

/** 一段旁白 → { read 念的文字, marks 时间标记, caps 字幕片段 } */
export function parseSay(src) {
  let read = '';
  const marks = [];
  const units = []; // 字幕的最小单位：{ html 源文本, at 在 read 里的位置, brk 之后可断行 }
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '[') {
      const e = src.indexOf(']', i);
      if (e < 0) throw new Error(`时间标记没有写完：${src.slice(i, i + 20)}`);
      marks.push({ name: src.slice(i + 1, e).trim(), pos: read.length });
      i = e + 1;
      continue;
    }
    if (c === '{') {
      let depth = 0;
      let bar = -1;
      let e = i;
      for (; e < src.length; e++) {
        if (src[e] === '{') depth++;
        else if (src[e] === '}' && --depth === 0) break;
        else if (src[e] === '|' && depth === 1) bar = e; // 取最后一个竖线，左边的公式里可以有竖线
      }
      if (e >= src.length || bar < 0) throw new Error(`应写成 {显示|读法}：${src.slice(i, i + 30)}`);
      units.push({ show: src.slice(i + 1, bar), at: read.length });
      read += src.slice(bar + 1, e);
      i = e + 1;
      continue;
    }
    if (c === '$') throw new Error(`旁白里的公式要写明读法 {$…$|读法}：${src.slice(i, i + 30)}`);
    let e = i + 1;
    if (isWord(c)) while (e < src.length && isWord(src[e])) e++;
    units.push({ show: src.slice(i, e), at: read.length });
    read += src.slice(i, e);
    i = e;
  }
  return { read, marks, caps: splitCaps(units) };
}

const capLen = (s) => (s.startsWith('$') ? Math.max(1, s.replace(/\\[a-zA-Z]+|[{}$^_\\ ]/g, '').length * 0.7) : s.length > 1 ? s.length * 0.55 : 1);
const MAX_CAP = 24;

/** 按标点切成一行一行的短字幕 */
function splitCaps(units) {
  const chunks = [];
  let cur = { units: [], len: 0 };
  const flush = () => {
    if (cur.units.length) chunks.push(cur);
    cur = { units: [], len: 0 };
  };
  for (const u of units) {
    // 收尾的引号、括号，还有省略号的后一半，留在前一行
    const last = chunks[chunks.length - 1];
    if (!cur.units.length && last && /^[”’」』）》…]$/.test(u.show)) {
      last.units.push(u);
      continue;
    }
    cur.units.push(u);
    cur.len += capLen(u.show);
    if (/[。！？；…]$/.test(u.show)) {
      cur.stop = true;
      flush();
    } else if (/[，：、—]$/.test(u.show) && cur.len >= 7) flush();
    else if (cur.len >= MAX_CAP) flush();
  }
  flush();
  // 太短的并到同一句的前一行
  const out = [];
  for (const c of chunks) {
    const p = out[out.length - 1];
    if (p && !p.stop && p.len + c.len <= MAX_CAP) {
      p.units.push(...c.units);
      p.len += c.len;
      p.stop = c.stop;
    } else out.push(c);
  }
  return out.map((c) => ({ at: c.units[0].at, text: c.units.map((u) => u.show).join('').replace(/[，。；、]$/, '').trim() })).filter((c) => c.text && !/^[”’」』）]$/.test(c.text));
}

/** 没有录音时，按字数和标点估算每个字的时刻。返回长度为 read.length + 1 的数组，末项是总时长。 */
export function estimateTimes(read) {
  const at = [];
  let t = 0;
  for (let i = 0; i < read.length; i++) {
    at.push(t);
    const c = read[i];
    if (PAUSE[c] != null) t += PAUSE[c];
    else if (/[\u4e00-\u9fff]/.test(c)) t += 0.215;
    else if (/[0-9]/.test(c)) t += 0.2;
    else if (/[A-Za-z]/.test(c)) t += isWord(read[i + 1] || '') ? 0.1 : 0.2;
    else if (/[α-ωΑ-Ω]/.test(c)) t += 0.4;
    else t += 0.02;
  }
  at.push(t);
  return at;
}

/** 录音给出的稀疏对齐点 [[字序, 秒], …] 插值成每个字的时刻 */
export function interpolateTimes(read, anchors, dur) {
  const est = estimateTimes(read);
  const pts = [[0, 0], ...anchors.filter(([k, s]) => k > 0 && k < read.length && s > 0 && s < dur), [read.length, dur]];
  const at = new Array(read.length + 1);
  for (let j = 0; j + 1 < pts.length; j++) {
    const [k0, s0] = pts[j];
    const [k1, s1] = pts[j + 1];
    const span = est[k1] - est[k0] || 1;
    for (let k = k0; k <= k1; k++) at[k] = s0 + ((est[k] - est[k0]) / span) * (s1 - s0);
  }
  return at;
}

/**
 * 排出整条时间轴。
 * video: { scenes: [{ say: string | string[], hold }] }
 * voice: null 或 { paras: [{ d: 秒, a: [[字序, 秒], …] }] }，顺序与所有场景的段落一致
 * minDur(i, marks, vEnd)：第 i 个场景的画面最少需要多少秒（引擎量出来的），可省略
 */
export function buildTimeline(video, voice, minDur) {
  let t = INTRO;
  let k = 0;
  const paras = [];
  const scenes = video.scenes.map((sc, i) => {
    const start = t;
    const marks = { start: 0 };
    const caps = [];
    let lt = sc.lead ?? LEAD;
    const says = [].concat(sc.say);
    says.forEach((src, j) => {
      const p = parseSay(src);
      const v = voice?.paras[k];
      const at = v ? interpolateTimes(p.read, v.a || [], v.d) : estimateTimes(p.read);
      const dur = at[at.length - 1];
      for (const m of p.marks) {
        if (m.name === 'end') throw new Error('标记不能叫 [end]，这个名字自动指旁白结束的时刻，换一个');
        if (m.name in marks) throw new Error(`时间标记重复：[${m.name}]`);
        marks[m.name] = lt + at[m.pos];
      }
      p.caps.forEach((c, n) => caps.push({ t0: lt + at[c.at], t1: lt + (n + 1 < p.caps.length ? at[p.caps[n + 1].at] : dur + 0.25), text: c.text }));
      paras.push({ k, scene: i, start: start + lt, dur, read: p.read });
      k++;
      lt += dur + (j + 1 < says.length ? GAP : 0);
    });
    marks.end = lt; // 旁白结束
    const dur = Math.max(lt + (sc.hold ?? TAIL), minDur ? minDur(i, marks, lt) : 0);
    t = start + dur;
    return { i, start, dur, end: t, marks, caps, title: sc.title, ask: sc.ask || null };
  });
  return { intro: INTRO, scenes, paras, end: t, total: t + OUTRO };
}
