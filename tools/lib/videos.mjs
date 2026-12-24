// 视频脚本在 videos/<专题>/<知识点>.js；配音的时间信息在同名 .voice.json；
// 声音文件不进 git，放在 media/voice/<知识点>.<版本>.m4a（发布时从 Release 下载）。
// 版本就是 .voice.json 里的 v，对不上的录音不会被用到。
import fs from 'node:fs';
import path from 'node:path';

/** 某个版本的录音文件 */
export const audioFile = (root, id, v) => path.join(root, 'media', 'voice', `${id}.${v}.m4a`);

/** 列出全部视频脚本：[{ id, domain, file, voiceFile }] */
export function listVideos(root) {
  const dir = path.join(root, 'videos');
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const domain of fs.readdirSync(dir).sort()) {
    const d = path.join(dir, domain);
    if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d).sort()) {
      if (!f.endsWith('.js')) continue;
      const id = f.slice(0, -3);
      out.push({ id, domain, file: path.join(d, f), voiceFile: path.join(d, `${id}.voice.json`) });
    }
  }
  return out;
}

/** 把视频复制到网站数据目录，返回 Map(id → 1 | 2) */
export function buildVideos(root, dataDir) {
  const vdir = path.join(dataDir, 'videos');
  const adir = path.join(dataDir, 'voice');
  for (const d of [vdir, adir]) {
    fs.rmSync(d, { recursive: true, force: true });
    fs.mkdirSync(d, { recursive: true });
  }
  const have = new Map();
  for (const v of listVideos(root)) {
    fs.copyFileSync(v.file, path.join(vdir, `${v.id}.js`));
    const audio = fs.existsSync(v.voiceFile) ? audioFile(root, v.id, JSON.parse(fs.readFileSync(v.voiceFile, 'utf8')).v) : null;
    const voiced = !!audio && fs.existsSync(audio);
    if (voiced) {
      fs.copyFileSync(v.voiceFile, path.join(adir, `${v.id}.json`));
      fs.copyFileSync(audio, path.join(adir, `${v.id}.m4a`));
    }
    have.set(v.id, voiced ? 2 : 1);
  }
  return have;
}
