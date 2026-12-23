// 几何示意图小语言（```geo 代码块）：解析并生成 SVG。浏览器与校验工具共用。
//
//   点: A(0,0) B(6,0) C(2,4) d(2,0)      名字以小写字母开头的点不显示名字
//   线段: A-B-C-A                         折线可以连写
//   虚线: C-d
//   箭头: A-B
//   填充: A-B-C                           给多边形淡淡上色
//   圆: O 2                               圆心 O，半径 2
//   直角: A-d-C                           在 d 处画直角标记
//   文字: (3,-0.6) 6 cm                   在指定坐标写一段文字

const NAME = "[A-Za-z][A-Za-z0-9']*";

export function parseGeo(src) {
  const pts = new Map();
  const items = [];
  for (const raw of src.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const m = line.match(/^(点|线段|虚线|箭头|填充|圆|直角|文字)\s*[:：]\s*(.+)$/);
    if (!m) throw new Error(`看不懂这一行：${line}`);
    const kind = m[1];
    const rest = m[2].trim();
    const need = (name) => {
      if (!pts.has(name)) throw new Error(`点 ${name} 还没有定义（先写 “点:” 行）`);
      return name;
    };
    if (kind === '点') {
      const re = new RegExp(`(${NAME})\\s*[(（]\\s*(-?[\\d.]+)\\s*[,，]\\s*(-?[\\d.]+)\\s*[)）]`, 'g');
      let mm;
      let any = false;
      while ((mm = re.exec(rest))) {
        pts.set(mm[1], { x: Number(mm[2]), y: Number(mm[3]) });
        any = true;
      }
      if (!any) throw new Error(`点的写法应为 A(0,0)：${line}`);
    } else if (kind === '圆') {
      const mm = rest.match(new RegExp(`^(${NAME})\\s+([\\d.]+)$`));
      if (!mm) throw new Error(`圆的写法应为 “圆: O 2”：${line}`);
      items.push({ kind, c: need(mm[1]), r: Number(mm[2]) });
    } else if (kind === '文字') {
      const mm = rest.match(/^[(（]\s*(-?[\d.]+)\s*[,，]\s*(-?[\d.]+)\s*[)）]\s*(.+)$/);
      if (!mm) throw new Error(`文字的写法应为 “文字: (x,y) 内容”：${line}`);
      items.push({ kind, x: Number(mm[1]), y: Number(mm[2]), text: mm[3] });
    } else if (kind === '直角') {
      const names = rest.split('-').map((s) => s.trim());
      if (names.length !== 3) throw new Error(`直角的写法应为 “直角: A-D-C”（顶点在中间）：${line}`);
      items.push({ kind, names: names.map(need) });
    } else {
      for (const chain of rest.split(/\s+/)) {
        const names = chain.split('-');
        if (names.length < 2) throw new Error(`“${chain}” 至少要连接两个点`);
        items.push({ kind, names: names.map(need) });
      }
    }
  }
  if (!pts.size) throw new Error('geo 块里至少要定义一个点');
  return { pts, items };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderGeoSVG(spec, { maxWidth = 340, maxHeight = 260 } = {}) {
  const { pts, items } = spec;
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  const grow = (x, y) => {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  };
  for (const p of pts.values()) grow(p.x, p.y);
  for (const it of items) {
    if (it.kind === '圆') {
      const c = pts.get(it.c);
      grow(c.x - it.r, c.y - it.r);
      grow(c.x + it.r, c.y + it.r);
    } else if (it.kind === '文字') grow(it.x, it.y);
  }
  const w = Math.max(x1 - x0, 1e-6);
  const h = Math.max(y1 - y0, 1e-6);
  const pad = 30;
  const scale = Math.min((maxWidth - 2 * pad) / w, (maxHeight - 2 * pad) / h);
  const W = Math.round(w * scale + 2 * pad);
  const H = Math.round(h * scale + 2 * pad);
  const X = (x) => +(pad + (x - x0) * scale).toFixed(1);
  const Y = (y) => +(H - pad - (y - y0) * scale).toFixed(1);

  let cx = 0;
  let cy = 0;
  for (const p of pts.values()) {
    cx += p.x;
    cy += p.y;
  }
  cx /= pts.size;
  cy /= pts.size;

  const out = [];
  const path = (names, close) => names.map((n, i) => `${i ? 'L' : 'M'}${X(pts.get(n).x)} ${Y(pts.get(n).y)}`).join(' ') + (close ? ' Z' : '');
  for (const it of items.filter((i) => i.kind === '填充')) out.push(`<path class="g-fill" d="${path(it.names, true)}"/>`);
  for (const it of items) {
    if (it.kind === '线段') out.push(`<path class="g-line" d="${path(it.names)}"/>`);
    else if (it.kind === '虚线') out.push(`<path class="g-line g-dash" d="${path(it.names)}"/>`);
    else if (it.kind === '箭头') out.push(`<path class="g-line" marker-end="url(#g-arrow)" d="${path(it.names)}"/>`);
    else if (it.kind === '圆') {
      const c = pts.get(it.c);
      out.push(`<circle class="g-line" cx="${X(c.x)}" cy="${Y(c.y)}" r="${(it.r * scale).toFixed(1)}"/>`);
    } else if (it.kind === '直角') {
      const [a, v, b] = it.names.map((n) => pts.get(n));
      const unit = (p) => {
        const dx = (p.x - v.x) * scale;
        const dy = -(p.y - v.y) * scale;
        const len = Math.hypot(dx, dy) || 1;
        return [(dx / len) * 9, (dy / len) * 9];
      };
      const [ax, ay] = unit(a);
      const [bx, by] = unit(b);
      const vx = X(v.x);
      const vy = Y(v.y);
      out.push(`<path class="g-line g-thin" d="M${(vx + ax).toFixed(1)} ${(vy + ay).toFixed(1)} L${(vx + ax + bx).toFixed(1)} ${(vy + ay + by).toFixed(1)} L${(vx + bx).toFixed(1)} ${(vy + by).toFixed(1)}"/>`);
    } else if (it.kind === '文字') {
      out.push(`<text class="g-text" x="${X(it.x)}" y="${Y(it.y)}" text-anchor="middle" dominant-baseline="middle">${esc(it.text)}</text>`);
    }
  }
  for (const [name, p] of pts) {
    if (/^[a-z]/.test(name)) continue;
    let dx = p.x - cx;
    let dy = -(p.y - cy);
    const len = Math.hypot(dx, dy);
    if (len < 1e-9) {
      dx = 0.7;
      dy = 0.7;
    } else {
      dx /= len;
      dy /= len;
    }
    out.push(`<circle class="g-dot" cx="${X(p.x)}" cy="${Y(p.y)}" r="2.6"/>`);
    out.push(`<text class="g-label" x="${(X(p.x) + dx * 14).toFixed(1)}" y="${(Y(p.y) + dy * 14).toFixed(1)}" text-anchor="middle" dominant-baseline="middle">${esc(name)}</text>`);
  }
  return (
    `<svg class="geo-fig" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">` +
    `<defs><marker id="g-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="g-arrowhead"/></marker></defs>` +
    out.join('') +
    `</svg>`
  );
}
