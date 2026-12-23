// 讲解之间的互相引用：正文里写知识点编号（g-nt-zeta），或用引号写出它的完整标题（“黎曼猜想”），
// 构建时转成指向该知识点的链接。公式、代码、作图块和已有的链接不动。

const PROTECTED = /(```[\s\S]*?```|`[^`\n]*`|\$\$[\s\S]*?\$\$|\$(?:\\.|[^$\\])+\$|\[[^\]\n]*\]\([^)\n]*\))/;
const ID = /(?<![\w/#-])[pmhugf]-[a-z]+-[a-z0-9]+(?![\w-])/g;
const QUOTED = /“([^“”\n]{2,40})”(?:（([pmhugf]-[a-z]+-[a-z0-9]+)）)?/g;

const escapeMd = (s) => s.replace(/[\\*_[\]`]/g, '\\$&');

/** @param {{id: string, title: string}[]} nodes */
export function makeLinker(nodes) {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const byTitle = new Map(nodes.map((n) => [n.title, n]));
  // “凸积分与 Onsager 猜想（f-ana-convex）”：标题已经写在前面，合并成一个引用
  const mergeTitled = (text) =>
    text.replace(/（([pmhugf]-[a-z]+-[a-z0-9]+)）/g, (m, id, at) => (byId.has(id) && text.slice(0, at).endsWith(byId.get(id).title) ? `\uE012${id}\uE012` : m))
      .replace(/([^\uE012]*)\uE012([^\uE012]+)\uE012/g, (_, before, id) => before.slice(0, -byId.get(id).title.length) + id);
  const link = (n) => `[${escapeMd(n.title)}](#/${n.id})`;

  /**
   * self 是当前知识点的编号：指向自己的引用只显示标题，不加链接。
   * plain 为真时一律只显示标题（题干和选项用，免得做题时被带走）。
   */
  return function linkRefs(src, self, { plain = false } = {}) {
    if (!src) return { text: src, count: 0 };
    let count = 0;
    const out = src
      .split(PROTECTED)
      .map((part, i) => {
        if (i % 2) return part;
        // 先处理引号，生成的链接用占位符保护起来，避免里面的编号再被替换一次
        const made = [];
        part = mergeTitled(part);
        const hold = (s) => `\uE010${made.push(s) - 1}\uE011`;
        return part
          .replace(QUOTED, (m, title, id) => {
            const n = byTitle.get(title);
            if (!n || (id && id !== n.id)) return m;
            if (plain || n.id === self) return `“${title}”`;
            count++;
            return `“${hold(link(n))}”`;
          })
          .replace(ID, (id) => {
            const n = byId.get(id);
            if (!n) return id;
            if (plain || id === self) return hold(escapeMd(n.title));
            count++;
            return hold(link(n));
          })
          .replace(/\uE010(\d+)\uE011/g, (_, k) => made[+k]);
      })
      .join('');
    return { text: out, count };
  };
}

/** 找出引用了不存在的知识点编号的地方。domains 是全部专题编号的集合，前缀对不上的（如作图里的 p-q-r）不算。 */
export function danglingRefs(src, ids, domains) {
  const bad = new Set();
  src.split(PROTECTED).forEach((part, i) => {
    if (i % 2) return;
    for (const m of part.matchAll(ID)) if (!ids.has(m[0]) && domains.has(m[0].split('-').slice(0, 2).join('-'))) bad.add(m[0]);
  });
  return [...bad];
}
