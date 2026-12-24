// 排好时间轴：旁白决定节奏；画面动作比旁白长时，场景自动延长。
import { buildScene } from './engine.js';
import { buildTimeline } from './timing.js';

/** 录音和现在的脚本对得上吗？对不上就不能用（脚本改过、还没重录或重新打包） */
export function voiceFits(voice, tl) {
  return !!voice && voice.paras.length === tl.paras.length && tl.paras.every((p, i) => voice.paras[i].n === p.read.length && Math.abs((voice.starts?.[i] ?? -1) - p.start) < 0.06);
}

export const planVideo = (def, voice, color) => buildTimeline(def, voice, (i, marks) => buildScene(def.scenes[i], marks, color).maxT + 0.35);
