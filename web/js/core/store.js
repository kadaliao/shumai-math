// 学习进度：掌握度、突触强度、遗忘与复习。数据保存在浏览器 localStorage。
//
// 掌握度 m ∈ [0,1]：最近一次作答正确的不同题目数 / 目标题数（至多 5 题）。m 达到 1 即“已点亮”。
// 记忆保持率 r：点亮后随时间按指数衰减，按间隔复习可以把间隔拉长（间隔重复）。
// 突触强度：一条依赖边两端知识点“有效强度”的较小值，决定连线的亮度和电信号的密度。

const KEY = 'shumai.progress.v1';
const DAY = 86400000;
const TARGET = 5;

const today = (ts = Date.now()) => {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export function createStore(graph, storage = globalThis.localStorage) {
  let state = { nodes: {}, days: {}, correct: 0, wrong: 0 };
  try {
    const raw = storage?.getItem(KEY);
    if (raw) state = { ...state, ...JSON.parse(raw) };
  } catch {
    /* 读不到就从头开始 */
  }
  const listeners = new Set();
  const save = () => {
    try {
      storage?.setItem(KEY, JSON.stringify(state));
    } catch {
      /* 存储不可用时仍可在本次会话内使用 */
    }
  };
  const rec = (id) => (state.nodes[id] ??= { q: {} });
  const target = (id) => Math.min(TARGET, Math.max(1, graph.byId.get(id)?.qCount || TARGET));

  function mastery(id) {
    const r = state.nodes[id];
    if (!r) return 0;
    if (r.m) return 1;
    let ok = 0;
    for (const k in r.q) if (r.q[k]) ok++;
    return Math.min(1, ok / target(id));
  }
  const isMastered = (id) => mastery(id) >= 1;

  function retention(id, now = Date.now()) {
    const r = state.nodes[id];
    if (!r || r.m || !r.t) return 1;
    return Math.exp(-((now - r.t) / DAY) / ((r.iv || 3) * 2));
  }
  function isDue(id, now = Date.now()) {
    const r = state.nodes[id];
    return !!r && !r.m && !!r.t && isMastered(id) && now - r.t >= (r.iv || 3) * DAY;
  }
  /** 有效强度：掌握度 × 记忆保持（不会衰减到 0，学过的痕迹还在） */
  const effective = (id) => mastery(id) * (0.4 + 0.6 * retention(id));
  const edgeStrength = (e) => Math.min(effective(e.from.id), effective(e.to.id));
  const edgeActive = (e) => isMastered(e.from.id) && isMastered(e.to.id);

  /** 状态：mastered 已点亮 / learning 学习中 / ready 可以学了 / dormant 尚未触及 */
  function status(id) {
    const m = mastery(id);
    if (m >= 1) return 'mastered';
    if (m > 0) return 'learning';
    const n = graph.byId.get(id);
    return n.pre.every((p) => isMastered(p.id)) ? 'ready' : 'dormant';
  }

  function emit(change) {
    save();
    for (const fn of listeners) fn(change);
  }

  function withDiff(ids, mutate, extra = {}) {
    ids = ids.filter((id) => graph.byId.has(id)); // 忽略图谱里已不存在的知识点
    const nodes = ids.map((id) => graph.byId.get(id));
    const edgeSet = new Set(nodes.flatMap((n) => [...n.inEdges, ...n.outEdges]));
    const wasActive = new Map([...edgeSet].map((e) => [e, edgeActive(e)]));
    const wasMastered = new Map(ids.map((id) => [id, isMastered(id)]));
    mutate();
    const newSynapses = [...edgeSet].filter((e) => !wasActive.get(e) && edgeActive(e));
    const newlyMastered = ids.filter((id) => !wasMastered.get(id) && isMastered(id));
    emit({ ids, newSynapses, newlyMastered, ...extra });
    return { newSynapses, newlyMastered };
  }

  /** 记录一次作答 */
  function answer(id, qIndex, correct) {
    return withDiff(
      [id],
      () => {
        const r = rec(id);
        const before = isMastered(id);
        const due = isDue(id);
        r.q[qIndex] = correct ? 1 : 0;
        const d = today();
        state.days[d] = (state.days[d] || 0) + 1;
        if (correct) state.correct++;
        else state.wrong++;
        const after = isMastered(id);
        if (after && !before) {
          r.t = Date.now();
          r.iv = r.iv || 3;
        } else if (after && correct) {
          if (due) r.iv = Math.round((r.iv || 3) * 2.2);
          r.t = Date.now();
        } else if (before && !correct) {
          r.iv = Math.max(1, Math.round((r.iv || 3) / 2));
        }
      },
      { answered: { id, qIndex, correct } },
    );
  }

  /** 手动标记“我已经会了”（不参与遗忘衰减），或取消标记 */
  function setManual(ids, on) {
    return withDiff(ids, () => {
      for (const id of ids) {
        const r = rec(id);
        if (on) r.m = 1;
        else delete r.m;
      }
    });
  }

  function reset() {
    state = { nodes: {}, days: {}, correct: 0, wrong: 0 };
    emit({ ids: graph.nodes.map((n) => n.id), newSynapses: [], newlyMastered: [], reset: true });
  }

  function stats() {
    let mastered = 0;
    let learning = 0;
    for (const n of graph.nodes) {
      const m = mastery(n.id);
      if (m >= 1) mastered++;
      else if (m > 0) learning++;
    }
    let synapses = 0;
    for (const e of graph.edges) if (edgeActive(e)) synapses++;
    let streak = 0;
    for (let t = Date.now(); state.days[today(t)]; t -= DAY) streak++;
    return { mastered, learning, synapses, streak, correct: state.correct, wrong: state.wrong, total: graph.nodes.length, edges: graph.edges.length };
  }

  /** 到期该复习的知识点（保持率最低的排前面） */
  function dueList() {
    const now = Date.now();
    return graph.nodes.filter((n) => isDue(n.id, now)).sort((a, b) => retention(a.id, now) - retention(b.id, now));
  }

  /** 推荐接下来学什么：前置都已点亮、自己还没点亮、且已有内容的知识点 */
  function recommend(limit = 6) {
    const cand = graph.nodes.filter((n) => n.ready && ['ready', 'learning'].includes(status(n.id)));
    const score = (n) => (status(n.id) === 'learning' ? -1000 : 0) + n.stage.i * 100 + n.depth - n.next.length * 0.5;
    return cand.sort((a, b) => score(a) - score(b)).slice(0, limit);
  }

  return {
    mastery,
    isMastered,
    retention,
    isDue,
    effective,
    edgeStrength,
    edgeActive,
    status,
    answer,
    setManual,
    reset,
    stats,
    dueList,
    recommend,
    /** 某道题最近一次作答：1 对、0 错、undefined 没做过 */
    questionState: (id, qIndex) => state.nodes[id]?.q?.[qIndex],
    isManual: (id) => !!state.nodes[id]?.m,
    on(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    export: () => JSON.stringify(state),
    import(json) {
      const data = JSON.parse(json);
      if (!data || typeof data !== 'object' || Array.isArray(data) || !data.nodes || typeof data.nodes !== 'object') throw new Error('不是数脉的进度文件');
      state = { nodes: {}, days: {}, correct: 0, wrong: 0, ...data };
      emit({ ids: graph.nodes.map((n) => n.id), newSynapses: [], newlyMastered: [], reset: true });
    },
  };
}
