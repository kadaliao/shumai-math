// 知识图谱的数据模型：知识点、依赖边、祖先/后代查询、学习路径。

export const STAGE_IDS = ['p', 'm', 'h', 'u', 'g', 'f'];

export function buildGraph(data) {
  const domains = data.domains.map((d, i) => ({ ...d, i, nodes: [] }));
  const domainById = new Map(domains.map((d) => [d.id, d]));
  const stages = data.stages.map((s, i) => ({ ...s, i, nodes: [] }));
  const stageById = new Map(stages.map((s) => [s.id, s]));

  const nodes = data.nodes.map((n, i) => {
    const d = domainById.get(n.d);
    const node = {
      i,
      id: n.id,
      title: n.t,
      domain: d,
      stage: stageById.get(d.stage),
      branch: d.branch,
      prereqIds: n.p,
      hint: n.h,
      summary: n.s,
      qCount: n.q,
      ready: !!n.ok,
      video: n.v || 0, // 1 有视频，2 有视频也有配音
      pre: [],
      next: [],
      inEdges: [],
      outEdges: [],
      depth: 0,
    };
    d.nodes.push(node);
    node.stage.nodes.push(node);
    return node;
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));

  const edges = [];
  for (const n of nodes) {
    for (const pid of n.prereqIds) {
      const p = byId.get(pid);
      if (!p) continue;
      const e = { i: edges.length, from: p, to: n };
      edges.push(e);
      n.pre.push(p);
      p.next.push(n);
      n.inEdges.push(e);
      p.outEdges.push(e);
    }
  }

  // 深度 = 最长前置链；同时得到一个拓扑序
  const done = new Set();
  const topo = [];
  const visit = (n) => {
    if (done.has(n)) return n.depth;
    done.add(n);
    let d = 0;
    for (const p of n.pre) d = Math.max(d, visit(p) + 1);
    n.depth = d;
    topo.push(n);
    return d;
  };
  nodes.forEach(visit);
  const maxDepth = Math.max(...nodes.map((n) => n.depth));

  // 学段内的局部深度（只数同一学段内的前置链），用于树形布局的高度
  for (const n of topo) {
    let d = 0;
    for (const p of n.pre) if (p.stage === n.stage) d = Math.max(d, p.localDepth + 1);
    n.localDepth = d;
  }
  for (const s of stages) s.maxLocalDepth = Math.max(1, ...s.nodes.map((n) => n.localDepth));

  const collect = (start, key) => {
    const seen = new Set();
    const stack = [...start[key]];
    while (stack.length) {
      const n = stack.pop();
      if (seen.has(n)) continue;
      seen.add(n);
      stack.push(...n[key]);
    }
    return seen;
  };

  return {
    nodes,
    edges,
    byId,
    domains,
    domainById,
    stages,
    stageById,
    branches: data.branches,
    maxDepth,
    topo,
    /** 所有（直接与间接的）前置知识点 */
    ancestors: (n) => collect(n, 'pre'),
    /** 所有依赖它的后续知识点 */
    descendants: (n) => collect(n, 'next'),
    /** 学会 n 之前还要学的知识点，按可行的学习顺序排列（含 n 自己） */
    pathTo(n, isMastered) {
      const need = [...collect(n, 'pre'), n].filter((x) => !isMastered(x.id));
      const order = new Map(topo.map((x, k) => [x, k]));
      return need.sort((a, b) => a.depth - b.depth || order.get(a) - order.get(b));
    },
  };
}

export async function loadGraph(url = 'data/graph.json') {
  const res = await fetch(url);
  if (!res.ok) throw new Error('知识图谱数据加载失败：请先运行 node tools/build.mjs');
  return buildGraph(await res.json());
}

const nodeCache = new Map();
/** 按需加载某个知识点的讲解与题库 */
export async function loadNodeContent(id) {
  if (!nodeCache.has(id)) {
    nodeCache.set(
      id,
      fetch(`data/nodes/${id}.json`).then((r) => {
        if (!r.ok) throw new Error('内容加载失败');
        return r.json();
      }),
    );
  }
  return nodeCache.get(id);
}
