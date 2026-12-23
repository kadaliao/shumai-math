// 读取 curriculum/*.txt 课程骨架：学段、专题（domain）、知识点及其前置依赖。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const STAGE_ORDER = ['p', 'm', 'h', 'u', 'g', 'f'];
export const BRANCHES = {
  alg: '代数',
  geo: '几何与拓扑',
  ana: '分析',
  nt: '数论',
  prob: '概率与统计',
  disc: '离散、逻辑与计算',
  app: '应用与数学物理',
};

export function loadCurriculum(dir = path.join(ROOT, 'curriculum')) {
  const stages = [];
  const domains = [];
  const nodes = [];
  const errors = [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.txt')).sort();
  for (const file of files) {
    const lines = fs.readFileSync(path.join(dir, file), 'utf8').split('\n');
    let stage = null;
    let domain = null;
    lines.forEach((raw, idx) => {
      const line = raw.trim();
      const where = `${file}:${idx + 1}`;
      if (!line || line.startsWith('#')) return;
      const parts = line.split('|').map((s) => s.trim());
      if (line.startsWith('@stage')) {
        const id = parts[0].replace('@stage', '').trim();
        stage = { id, name: parts[1], desc: parts[2] || '' };
        stages.push(stage);
        return;
      }
      if (line.startsWith('@domain')) {
        const id = parts[0].replace('@domain', '').trim();
        if (!stage) errors.push(`${where} @domain 出现在 @stage 之前`);
        if (!BRANCHES[parts[2]]) errors.push(`${where} 专题 ${id} 的大分支 “${parts[2]}” 不存在`);
        domain = { id, name: parts[1], branch: parts[2], desc: parts[3] || '', stage: stage?.id };
        domains.push(domain);
        return;
      }
      if (!domain) {
        errors.push(`${where} 知识点出现在 @domain 之前`);
        return;
      }
      if (parts.length < 3) {
        errors.push(`${where} 字段不足（需要 id | 标题 | 前置 | 提示）`);
        return;
      }
      const [id, title, prereqStr, hint = ''] = parts;
      if (!/^[a-z0-9-]+$/.test(id)) errors.push(`${where} id “${id}” 只能用小写字母、数字和连字符`);
      if (!id.startsWith(domain.id + '-')) errors.push(`${where} id “${id}” 应以专题前缀 “${domain.id}-” 开头`);
      nodes.push({
        id,
        title,
        stage: stage.id,
        domain: domain.id,
        branch: domain.branch,
        prereqs: prereqStr ? prereqStr.split(',').map((s) => s.trim()).filter(Boolean) : [],
        hint,
      });
    });
  }

  const byId = new Map();
  for (const n of nodes) {
    if (byId.has(n.id)) errors.push(`知识点 id 重复：${n.id}`);
    byId.set(n.id, n);
  }
  const rank = (s) => STAGE_ORDER.indexOf(s);
  for (const n of nodes) {
    for (const p of n.prereqs) {
      const q = byId.get(p);
      if (!q) {
        errors.push(`${n.id} 的前置 “${p}” 不存在`);
        continue;
      }
      if (rank(q.stage) > rank(n.stage)) errors.push(`${n.id}（${n.stage}）依赖了更高学段的 ${p}（${q.stage}）`);
    }
    if (new Set(n.prereqs).size !== n.prereqs.length) errors.push(`${n.id} 的前置有重复`);
  }

  // 环检测 + 深度（最长前置链）
  const state = new Map();
  const depth = new Map();
  const visit = (id, stack) => {
    if (state.get(id) === 2) return depth.get(id);
    if (state.get(id) === 1) {
      errors.push(`依赖成环：${[...stack, id].join(' → ')}`);
      return 0;
    }
    state.set(id, 1);
    let d = 0;
    for (const p of byId.get(id).prereqs) {
      if (byId.has(p)) d = Math.max(d, visit(p, [...stack, id]) + 1);
    }
    state.set(id, 2);
    depth.set(id, d);
    return d;
  };
  for (const n of nodes) n.depth = visit(n.id, []);

  const dependents = new Map(nodes.map((n) => [n.id, []]));
  for (const n of nodes) for (const p of n.prereqs) dependents.get(p)?.push(n.id);
  for (const n of nodes) n.unlocks = dependents.get(n.id);

  return { stages, domains, nodes, byId, errors };
}
