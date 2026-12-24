// 不开浏览器就能做的视频检查：脚本能不能运行、时间标记对不对、公式有没有语法错误、长短和提问是否合适。
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { KIT, buildScene, labelHTML } from '../../web/js/video/engine.js';
import { planVideo, voiceFits } from '../../web/js/video/plan.js';

const CHARS = [380, 720]; // 旁白字数的合理范围，720 字约 2 分 45 秒

/** 返回 { errors, warnings, def, tl, chars } */
export async function checkVideo(v) {
  const errors = [];
  const warnings = [];
  let def;
  let tl;
  try {
    def = (await import(`${pathToFileURL(v.file)}?t=${fs.statSync(v.file).mtimeMs}`)).default(KIT);
  } catch (e) {
    return { errors: [`脚本不能运行：${e.message}`], warnings, chars: 0 };
  }
  try {
    const voice = fs.existsSync(v.voiceFile) ? JSON.parse(fs.readFileSync(v.voiceFile, 'utf8')) : null;
    if (voice) {
      const t = voice.paras.length === def.scenes.flatMap((s) => s.say).length ? planVideo(def, voice, '#4cc4ff') : null;
      if (t && voiceFits(voice, t)) tl = t;
      else warnings.push('脚本改过，录音对不上了，要重录改动的段落并重新打包（tools/voice/run.sh）');
    }
    tl ||= planVideo(def, null, '#4cc4ff');
  } catch (e) {
    return { errors: [e.message + where(e)], warnings, def, chars: 0 };
  }
  const tex = (str, at) => {
    try {
      return labelHTML(str);
    } catch (e) {
      errors.push(`${at}：公式有误 ${String(e.message).replace(/^KaTeX parse error: /, '')} ← ${String(str).slice(0, 60)}`);
      return '';
    }
  };
  tl.scenes.forEach((sc) => {
    const at = `第 ${sc.i + 1} 场「${sc.title || ''}」`;
    if (!sc.title) errors.push(`${at} 没有 title`);
    for (const c of sc.caps) tex(c.text, at);
    const s = buildScene(def.scenes[sc.i], sc.marks, '#4cc4ff');
    // 在几个时刻把动态文字和坐标都算一遍，找出 NaN 和报错
    for (const p of [0, 0.25, 0.5, 0.75, 1]) {
      s.now = p * sc.dur;
      for (const l of s.labels()) {
        const str = typeof l.str === 'function' ? l.str() : l.str;
        tex(typeof str === 'function' ? str() : str, at);
        const [x, y] = l.anchor();
        if (!Number.isFinite(x) || !Number.isFinite(y)) errors.push(`${at}：“${String(str).slice(0, 20)}”的位置不是有限的数`);
        for (const name of l.parts.keys()) if (!String(str).includes(`\\p{${name}}`)) errors.push(`${at}：公式里没有 \\p{${name}}{…}`);
      }
    }
    const used = def.scenes[sc.i].draw.toString();
    // 拼出来的标记名，如 `p${i}`：前半截对得上就算用到了
    const built = [...used.matchAll(/`(\w+)\$\{[^`]*\}`/g)].map((x) => x[1]);
    for (const m of Object.keys(sc.marks)) if (!['start', 'end'].includes(m) && !built.some((b) => m.startsWith(b)) && !new RegExp(`['"\`]${m}['"\`]${used.includes('s.marks') ? `|\\b${m}\\b` : ''}`).test(used)) warnings.push(`${at}：标记 [${m}] 没有用到`);
    if (sc.ask) {
      const a = sc.ask;
      if (!a.q || !(a.options?.length >= 2)) errors.push(`${at}：提问要有 q 和至少两个 options`);
      if (a.answer != null && !(a.answer in (a.options || []))) errors.push(`${at}：answer 超出了选项范围`);
      if (!a.why) errors.push(`${at}：提问要写 why`);
      for (const t of [a.q, a.why, ...(a.options || [])]) tex(t || '', at);
    }
    if (sc.dur > 45) warnings.push(`${at} 有 ${sc.dur.toFixed(0)} 秒，偏长，考虑拆成两场`);
  });
  const chars = tl.paras.reduce((n, p) => n + p.read.length, 0);
  for (const p of tl.paras) {
    const odd = p.read.match(/[^\u4e00-\u9fff0-9A-Za-zα-ωΑ-Ω，。！？、；：…“”‘’《》（）—.%\s]/gu);
    if (odd) errors.push(`第 ${p.scene + 1} 场旁白里有念不出来的符号 ${[...new Set(odd)].join(' ')}，写成 {显示|读法}`);
    const word = p.read.match(/[A-Za-z]{2,}/g)?.filter((w) => w !== w.toUpperCase() && !/^[A-Z][a-z]+$/.test(w));
    if (word?.length) warnings.push(`第 ${p.scene + 1} 场旁白里的 ${[...new Set(word)].join('、')} 会按英文念，确认是不是想要的；函数名最好写成 {$\\sin$|正弦} 这样`);
  }
  for (const p of tl.paras) if (p.read.length > 190) warnings.push(`第 ${p.scene + 1} 场有一段旁白长 ${p.read.length} 字，录音容易不稳，拆成两段（say 写成数组）`);
  if (chars < CHARS[0] || chars > CHARS[1]) warnings.push(`旁白共 ${chars} 字，建议在 ${CHARS[0]}～${CHARS[1]} 字之间`);
  if (!def.scenes.some((s) => s.ask)) warnings.push('整支视频没有提问（ask）');
  return { errors: [...new Set(errors)], warnings: [...new Set(warnings)], def, tl, chars };
}

const where = (e) => {
  const m = String(e.stack).match(/videos\/[^)\s]*?:(\d+):\d+/);
  return m ? `（脚本第 ${m[1]} 行）` : '';
};
