// 两套三维布局：
//   tree  —— 知识树：小学在根部，越往上学段越高，七大分支绕着树干各占一个方向；
//   brain —— 大脑：基础在脑干和深部，前沿在皮层，两个半球。
// 布局是确定性的（同样的数据得到同样的形状）。

export const BRANCH_ORDER = ['alg', 'nt', 'disc', 'prob', 'app', 'ana', 'geo'];

// 每个学段在树上的高度区间与树冠半径（下细上粗，顶部收拢）
const BANDS = {
  p: { y0: 0, y1: 17, r0: 7, r1: 13 },
  m: { y0: 19, y1: 35, r0: 15, r1: 23 },
  h: { y0: 37, y1: 54, r0: 25, r1: 34 },
  u: { y0: 56, y1: 80, r0: 36, r1: 56 },
  g: { y0: 82, y1: 100, r0: 58, r1: 64 },
  f: { y0: 102, y1: 116, r0: 61, r1: 46 },
};
export const TREE_CENTER = [0, 58, 0];
export const TREE_HEIGHT = 116;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 把挤在一起的点推开，同时用弱弹簧拉回原位，保持整体形状。 */
function relax(pos, n, { iters = 90, minDist = 2.6, anchor = 0.03, yStiff = 0.5 } = {}) {
  const home = Float32Array.from(pos);
  const md2 = minDist * minDist;
  for (let it = 0; it < iters; it++) {
    for (let i = 0; i < n; i++) {
      const ix = i * 3;
      for (let j = i + 1; j < n; j++) {
        const jx = j * 3;
        const dx = pos[jx] - pos[ix];
        const dy = pos[jx + 1] - pos[ix + 1];
        const dz = pos[jx + 2] - pos[ix + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= md2) continue;
        const d = Math.sqrt(d2) || 0.01;
        const push = (minDist - d) / d / 2;
        const px = dx * push;
        const py = dy * push * yStiff;
        const pz = dz * push;
        pos[ix] -= px;
        pos[ix + 1] -= py;
        pos[ix + 2] -= pz;
        pos[jx] += px;
        pos[jx + 1] += py;
        pos[jx + 2] += pz;
      }
    }
    for (let k = 0; k < n * 3; k++) pos[k] += (home[k] - pos[k]) * anchor;
  }
}

export function computeLayouts(graph) {
  const n = graph.nodes.length;
  const tree = new Float32Array(n * 3);
  const brain = new Float32Array(n * 3);

  // 各分支的扇区：宽度随知识点数量的平方根分配
  const count = Object.fromEntries(BRANCH_ORDER.map((b) => [b, 0]));
  for (const node of graph.nodes) count[node.branch]++;
  const weight = BRANCH_ORDER.map((b) => Math.sqrt(count[b]));
  const total = weight.reduce((a, b) => a + b, 0);
  const sector = {};
  let acc = -Math.PI / 2;
  BRANCH_ORDER.forEach((b, i) => {
    const w = (weight[i] / total) * Math.PI * 2;
    sector[b] = { start: acc, width: w, mid: acc + w / 2 };
    acc += w;
  });

  // 每个专题在自己分支扇区里的角度、半径比例
  for (const stage of graph.stages) {
    for (const b of BRANCH_ORDER) {
      const ds = graph.domains.filter((d) => d.stage === stage.id && d.branch === b);
      ds.forEach((d, k) => {
        const f = ds.length === 1 ? 0.5 : (k + 0.5) / ds.length;
        d.angle = sector[b].start + sector[b].width * (0.12 + 0.76 * f);
        d.radial = ds.length <= 2 ? 0.74 : k % 2 === 0 ? 0.9 : 0.52;
        d.elev = ds.length === 1 ? 0.5 : (k + 0.5) / ds.length;
      });
    }
  }

  const GOLDEN = Math.PI * (3 - Math.sqrt(5));
  for (const d of graph.domains) {
    const rand = rng(d.i * 7919 + 13);
    const band = BANDS[d.stage];
    const stage = graph.stageById.get(d.stage);
    const levels = stage.maxLocalDepth + 1;
    const spread = 2 + Math.sqrt(d.nodes.length) * 1.35;
    d.nodes.forEach((node, k) => {
      // —— 树 ——
      const tY = (node.localDepth + 0.15 + rand() * 0.7) / levels;
      const y = band.y0 + (band.y1 - band.y0) * tY;
      const R = band.r0 + (band.r1 - band.r0) * tY;
      const a = k * GOLDEN + rand() * 0.6;
      const rr = Math.sqrt((k + 0.5) / d.nodes.length) * spread;
      const cx = Math.cos(d.angle) * R * d.radial;
      const cz = Math.sin(d.angle) * R * d.radial;
      tree[node.i * 3] = cx + Math.cos(a) * rr;
      tree[node.i * 3 + 1] = y;
      tree[node.i * 3 + 2] = cz + Math.sin(a) * rr;

      // —— 脑 ——
      if (d.stage === 'p') {
        // 小学：脑干，从深部向后下方延伸
        const t = (node.depth + rand()) / 12;
        const ang = rand() * Math.PI * 2;
        const rad = 2.2 + rand() * 2.4;
        brain[node.i * 3] = Math.cos(ang) * rad;
        brain[node.i * 3 + 1] = -10 - t * 24;
        brain[node.i * 3 + 2] = -8 - t * 9 + Math.sin(ang) * rad;
      } else {
        const shell = { m: 0.3, h: 0.46, u: 0.66, g: 0.85, f: 1.0 }[d.stage];
        const rho = shell + (tY - 0.5) * 0.14;
        const lon = d.angle + (rand() - 0.5) * 0.5;
        const lat = (-0.55 + 1.45 * d.elev + (rand() - 0.5) * 0.5) * (Math.PI / 2) * 0.82;
        const dx = Math.cos(lat) * Math.cos(lon);
        const dy = Math.sin(lat);
        const dz = Math.cos(lat) * Math.sin(lon);
        let x = dx * rho * 33;
        const yy = dy * rho * 25 + 3;
        const z = dz * rho * 40;
        x += Math.sign(x || 1) * 2.4; // 大脑纵裂
        brain[node.i * 3] = x;
        brain[node.i * 3 + 1] = yy;
        brain[node.i * 3 + 2] = z;
      }
    });
  }

  relax(tree, n, { minDist: 3.4, iters: 110, yStiff: 0.35 });
  relax(brain, n, { minDist: 2.9, iters: 110, yStiff: 1 });
  // 大脑与树共用同一个观察中心
  for (let i = 0; i < n; i++) {
    brain[i * 3] *= 1.9;
    brain[i * 3 + 1] = brain[i * 3 + 1] * 1.9 + TREE_CENTER[1] + 12;
    brain[i * 3 + 2] *= 1.9;
  }

  return { tree, brain, bands: BANDS, sector };
}
