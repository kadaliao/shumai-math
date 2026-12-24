// 从知识图谱取出一支视频的片头片尾要用的信息
import { BRANCH_COLORS } from '../core/theme.js';

/** 从运行中的图谱节点取（知识点面板用） */
export function nodeVideoInfo(n) {
  const pick = (x) => ({ t: x.title, c: BRANCH_COLORS[x.branch] });
  return { id: n.id, title: n.title, crumb: `${n.stage.name} / ${n.domain.name}`, color: BRANCH_COLORS[n.branch], pre: n.pre.map(pick), next: n.next.map(pick) };
}

/** g: data/graph.json 的原始内容 */
export function videoInfo(g, id) {
  const byId = new Map(g.nodes.map((n) => [n.id, n]));
  const dom = new Map(g.domains.map((d) => [d.id, d]));
  const n = byId.get(id);
  if (!n) throw new Error(`没有这个知识点：${id}`);
  const col = (x) => BRANCH_COLORS[dom.get(x.d).branch];
  const d = dom.get(n.d);
  return {
    id,
    title: n.t,
    crumb: `${g.stages.find((s) => s.id === d.stage).name} / ${d.name}`,
    color: col(n),
    pre: n.p.map((i) => byId.get(i)).map((x) => ({ t: x.t, c: col(x) })),
    next: g.nodes.filter((x) => x.p.includes(id)).map((x) => ({ t: x.t, c: col(x) })),
  };
}
