// 盲做卷的选项顺序：由“知识点 id + 题号”决定，出卷和对卷两边算出来的结果一致。
export function optionOrder(id, i, n) {
  let h = 2166136261;
  for (const ch of `${id}#${i}`) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  const rand = () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const order = Array.from({ length: n }, (_, k) => k);
  for (let k = n - 1; k > 0; k--) {
    const j = Math.floor(rand() * (k + 1));
    [order[k], order[j]] = [order[j], order[k]];
  }
  return order;
}
