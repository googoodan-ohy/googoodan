
(function(){var module={exports:{}},exports=module.exports;
var FIGSTYLE = (function () {
const FONT = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif";
const SIZE = { label: 13, side: 13, point: 16, min: 11, max: 19 };
const STROKE = { main: 2, mark: 1.5, dim: 0.9 };
const SCREEN_STROKE = [[0.55, 0.85, 0.75], [0.85, 1.2, 1.0], [1.2, 1.6, 1.35], [1.6, 2.75, 1.9]];
const DASH = { dim: '3,2.4', hidden: '4,3.3' };
const SCREEN_DASH = { dim: [4, 3.2], hidden: [5.5, 4.5] };
const SCALE = { figure: 1.35, text: 0.8, stroke: 0.85 };
const SERIF_FONT = FONT;
const DEFAULT_STROKE = '#000000';
const MARK_STROKE_WIDTH = STROKE.mark;
const TEXT_K = SCALE.text;
const BW = { mode: 'bw', isColor: false, outline: '#000000', unknown: '#000000', given: '#000000', pointText: '#000000',
  rightAngle: '#000000', shade: '#D4D4D8', getGroupColor: () => '#000000', classifyLabel: () => '#000000' };
const createTheme = () => BW;
let __LABEL_BOXES = [];
let __HAS_DOT = false;
function renderFraction(num, den, x, y, options) {
  const o = options || {}, fs = o.fontSize || SIZE.label, fill = o.fill || DEFAULT_STROKE;
  const w = Math.max(String(num).length, String(den).length) * fs * 0.55 + 2;
  const one = (t, yy) => `<text x="${fmt(x)}" y="${fmt(yy)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central"${/^[a-z]$/.test(t) ? ' font-style="italic"' : ''}>${escapeXml(t)}</text>`;
  const sign = o.sign ? `<text x="${fmt(x - w / 2 - fs * 0.4)}" y="${fmt(y)}" font-family="${FONT}" font-size="${fs}" fill="${fill}" text-anchor="middle" dominant-baseline="central">−</text>` : '';
  return sign + one(String(num), y - fs * 0.58) + `<line x1="${fmt(x - w / 2)}" y1="${fmt(y)}" x2="${fmt(x + w / 2)}" y2="${fmt(y)}" stroke="${fill}" stroke-width="${STROKE.dim}" />` + one(String(den), y + fs * 0.62);
}
function rad(deg) {
  return (deg * Math.PI) / 180;
}
function deg(radVal) {
  return (radVal * 180) / Math.PI;
}
function fmt(n) {
  return Number(n.toFixed(2));
}
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function vecSub(a, b) {
  return { x: a.x - b.x, y: a.y - b.y };
}
function vecLen(v) {
  return Math.hypot(v.x, v.y);
}
function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}
function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}
function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}
function dist(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}
function normalizeAngle(a) {
  const twoPi = Math.PI * 2;
  return ((a % twoPi) + twoPi) % twoPi;
}
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 16;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const fr = /^\s*([-−]?)\s*(?:\((\d+|[a-z])\)|(\d+))\s*\/\s*(?:\((\d+|[a-z])\)|(\d+))\s*$/.exec(String(text));
  if (fr && !opts.rotate) return renderFraction(fr[2] || fr[3], fr[4] || fr[5], x, y, { fontSize, fill, sign: fr[1] });
  const raw = String(text).replace(/ /g, String.fromCharCode(160));
  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm|mm|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (tok === 'cm' || tok === 'mm' || tok === 'm') {
          return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
        }
        if (/^[A-Za-z]+$/.test(tok)) {
          return `<tspan font-style="italic">${escapeXml(tok)}</tspan>`;
        }
        return `<tspan font-style="normal">${escapeXml(tok)}</tspan>`;
      })
      .join('');
  }
  if (inner.indexOf('font-style="italic"') < 0) inner = escapeXml(raw);
  let tx = x, ta = anchor;
  if (anchor === 'middle' && inner.indexOf('<tspan') >= 0 && /[^A-Za-z]/.test(raw)) {
    const W = { ' ': 0.25, c: 0.44, m: 0.78, i: 0.28, l: 0.28, r: 0.35, t: 0.28 };
    let w = 0;
    for (const ch of raw) w += ch.charCodeAt(0) === 160 ? 0.25 : W[ch] != null ? W[ch] : /[A-Z]/.test(ch) ? 0.66 : 0.5;
    tx = x - (w * fontSize) / 2; ta = 'start';
  }
  return `<text x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" fill="${fill}" text-anchor="${ta}" dominant-baseline="${baseline}"${opts.rotate ? ` transform="rotate(${fmt(opts.rotate)} ${fmt(x)} ${fmt(y)})"` : ''}>${inner}</text>`;
}
function resolvePoint(pt, pointMap) {
  if (typeof pt === 'string') {
    if (!pointMap[pt]) {
      throw new Error(`알 수 없는 점 이름입니다: "${pt}"`);
    }
    return pointMap[pt];
  }
  if (pt && typeof pt.x === 'number' && typeof pt.y === 'number') {
    return pt;
  }
  throw new Error('점 좌표 또는 점 이름이 올바르지 않습니다.');
}
function renderTicks(p1, p2, count, tickLen, color) {
  const n = count || 1;
  const half = (tickLen || 10) / 2;
  const strokeCol = color || DEFAULT_STROKE;
  const dir = vecUnit(vecSub(p2, p1));
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 4.5;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const c = vecAdd(mid, vecScale(dir, offset));
    const a = vecAdd(c, vecScale(perp, half));
    const b = vecAdd(c, vecScale(perp, -half));
    out.push(
      `<line x1="${fmt(a.x)}" y1="${fmt(a.y)}" x2="${fmt(b.x)}" y2="${fmt(b.y)}" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" />`
    );
  }
  return out.join('\n  ');
}
function renderParallelMarks(p1, p2, count, reverse, color) {
  const n = count || 1;
  const strokeCol = color || DEFAULT_STROKE;
  let dir = vecUnit(vecSub(p2, p1));
  if (reverse) dir = vecScale(dir, -1);
  const perp = { x: -dir.y, y: dir.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const spacing = 6;
  const size = 6;
  const out = [];
  for (let i = 0; i < n; i++) {
    const offset = (i - (n - 1) / 2) * spacing;
    const tip = vecAdd(mid, vecScale(dir, offset + size * 0.4));
    const left = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, size * 0.75));
    const right = vecAdd(vecAdd(tip, vecScale(dir, -size)), vecScale(perp, -size * 0.75));
    out.push(
      `<polyline points="${fmt(left.x)},${fmt(left.y)} ${fmt(tip.x)},${fmt(tip.y)} ${fmt(right.x)},${fmt(right.y)}" fill="none" stroke="${strokeCol}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linecap="round" stroke-linejoin="round" />`
    );
  }
  return out.join('\n  ');
}
function collectSegments(els) {
  const segs = [];
  const flat = [].concat(els).join('\n');
  let m;
  const reL = /<line [^>]*?x1="([-\d.]+)" y1="([-\d.]+)" x2="([-\d.]+)" y2="([-\d.]+)"/g;
  while ((m = reL.exec(flat))) segs.push([+m[1], +m[2], +m[3], +m[4]]);
  const reC = /<circle cx="([-\d.]+)" cy="([-\d.]+)" r="([-\d.]+)"/g;
  while ((m = reC.exec(flat))) {
    const cx0 = +m[1], cy0 = +m[2], rr = +m[3];
    if (rr > 6) for (let k = 0; k < 48; k++) { const t1 = (k * Math.PI) / 24, t2 = ((k + 1) * Math.PI) / 24; segs.push([cx0 + rr * Math.cos(t1), cy0 + rr * Math.sin(t1), cx0 + rr * Math.cos(t2), cy0 + rr * Math.sin(t2)]); }
  }
  const reP = /<(polygon|polyline) [^>]*?points="([^"]+)"/g;
  while ((m = reP.exec(flat))) {
    const pts = m[2].trim().split(/\s+/).map((t) => t.split(',').map(Number));
    for (let i = 0; i + 1 < pts.length; i++) segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
    if (m[1] === 'polygon' && pts.length > 2) segs.push([pts[pts.length - 1][0], pts[pts.length - 1][1], pts[0][0], pts[0][1]]);
  }
  return segs;
}
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) {
  const n = Math.max(2, Math.ceil(Math.hypot(sg[2] - sg[0], sg[3] - sg[1]) / 2));
  for (let i = 0; i <= n; i++) {
    const x = sg[0] + ((sg[2] - sg[0]) * i) / n, y = sg[1] + ((sg[3] - sg[1]) * i) / n;
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  }
  return false;
}
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) {
  const spec = Object.assign({}, angleSpec || {});
  const th = theme || createTheme();
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));
  if (spec.type === 'right') {
    const s = spec.size || 12;
    const c1 = vecAdd(vertex, vecScale(u1, s));
    const c2 = vecAdd(c1, vecScale(u2, s));
    const c3 = vecAdd(vertex, vecScale(u2, s));
    return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${th.rightAngle}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
  }
  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  let diff = normalizeAngle(a2 - a1);
  if (!spec.reflex && diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  } else if (spec.reflex && diff <= Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = normalizeAngle(a2 - a1);
  }
  const sideMin = Math.min(Math.hypot(pFrom.x - vertex.x, pFrom.y - vertex.y), Math.hypot(pTo.x - vertex.x, pTo.y - vertex.y));
  const r = Math.max(6, Math.min((spec.radius || 20) * 0.72, sideMin * 0.28));
  const markCount = spec.markCount || 1;
  const out = [];
  const largeArc = diff > Math.PI ? 1 : 0;
  const labelColor = spec.label ? th.classifyLabel(spec.label) : null;
  let markColor = null;
  if (spec.mark) {
    const groupKey =
      spec.colorGroup != null
        ? `angle-custom-${spec.colorGroup}`
        : spec.mark === 'arc' && markCount > 1
          ? `angle-arc-${markCount}`
          : `angle-${spec.mark}`;
    markColor = th.getGroupColor(groupKey);
  }
  const arcColor = markColor || labelColor || th.outline;
  const symColor = markColor || th.outline;
  if (spec.showArc !== false) {
    const arcs = spec.mark === 'double-arc' ? 2 : spec.mark === 'triple-arc' ? 3 : spec.mark === 'arc' ? markCount : 1;
    for (let i = 0; i < arcs; i++) {
      const ri = r - i * 4;
      if (ri <= 4) continue;
      const sx = vertex.x + ri * Math.cos(a1);
      const sy = vertex.y + ri * Math.sin(a1);
      const ex = vertex.x + ri * Math.cos(a1 + diff);
      const ey = vertex.y + ri * Math.sin(a1 + diff);
      out.push(
        `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(ri)} ${fmt(ri)} 0 ${largeArc} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcColor}" stroke-width="${MARK_STROKE_WIDTH}" />`
      );
    }
  }
  const midAngle = a1 + diff / 2;
  const many = markCount > 1 && spec.mark && spec.mark !== 'arc';
  const markR = spec.markRadius || (many ? r + 7 : r * 0.65);
  if (spec.mark === 'circle' && !__HAS_DOT) spec.mark = 'dot';
  if (spec.mark === 'dot' || spec.mark === 'circle' || spec.mark === 'cross' || spec.mark === 'triangle') {
    const spread = many ? Math.min(6.5 / markR, diff / (markCount + 0.3)) : diff > 0.45 ? 0.22 : 0.16;
    for (let i = 0; i < markCount; i++) {
      const ang = midAngle + (i - (markCount - 1) / 2) * spread;
      const mx = vertex.x + markR * Math.cos(ang);
      const my = vertex.y + markR * Math.sin(ang);
      if (spec.mark === 'dot') {
        out.push(`<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.3" fill="${symColor}" />`);
      } else if (spec.mark === 'circle') {
        out.push(
          `<circle cx="${fmt(mx)}" cy="${fmt(my)}" r="2.6" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'cross') {
        const d = 2.6;
        out.push(
          `<line x1="${fmt(mx - d)}" y1="${fmt(my - d)}" x2="${fmt(mx + d)}" y2="${fmt(my + d)}" stroke="${symColor}" stroke-width="1.3" />`,
          `<line x1="${fmt(mx - d)}" y1="${fmt(my + d)}" x2="${fmt(mx + d)}" y2="${fmt(my - d)}" stroke="${symColor}" stroke-width="1.3" />`
        );
      } else if (spec.mark === 'triangle') {
        const sz = 3.2;
        const pA = { x: mx, y: my - sz };
        const pB = { x: mx - sz * 0.87, y: my + sz * 0.6 };
        const pC = { x: mx + sz * 0.87, y: my + sz * 0.6 };
        out.push(
          `<polygon points="${fmt(pA.x)},${fmt(pA.y)} ${fmt(pB.x)},${fmt(pB.y)} ${fmt(pC.x)},${fmt(pC.y)}" fill="#FFFFFF" stroke="${symColor}" stroke-width="1.2" />`
        );
      }
    }
  }
  if (spec.label) {
    const labelDist = Math.min(spec.labelDistance || r + 14, r + 16);
    let lx = vertex.x + labelDist * Math.cos(midAngle) + (spec.dx || 0);
    let ly = vertex.y + labelDist * Math.sin(midAngle) + (spec.dy || 0);
    let leader = null;
    let smallFs = null;
    if (allEls && spec.dx == null && spec.dy == null) {
      const segs = collectSegments(allEls);
      const fs = Math.min(spec.fontSize || 13, 13);
      let bw = Math.max(14, String(spec.label).length * fs * 0.6) / 2 + 3;
      let bh = fs * 0.55 + 2.5;
      const hit = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      const tryList = (dists, offs) => {
        for (const d of dists) for (const o of offs) {
          const a = midAngle + o;
          const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
          if (!hit(x, y)) return { x, y, a, d };
        }
        return null;
      };
      let best = null;
      for (const [wk, hk, pad, gap, far] of [[0.5, 0.4, 2.8, 5, 20], [0.48, 0.34, 2, 3.5, 42], [0.43, 0.32, 0.6, 3, 46]]) {
        if (best) break;
        const hw = (Math.max(1.4, String(spec.label).length) * fs * TEXT_K * wk) / 2, hh = fs * TEXT_K * hk;
        const offs = [0, 0.05, -0.05, 0.1, -0.1, 0.16, -0.16, 0.22, -0.22, 0.28, -0.28].filter((o) => Math.abs(o) < diff / 2 - 0.1);
        for (let d = r + 7; d <= Math.min(r + far, sideMin - 9) && !best; d += 1) {
          for (const o of offs) {
            const a = midAngle + o;
            if (d - r < Math.abs(Math.cos(a)) * hw + Math.abs(Math.sin(a)) * hh + gap) continue;
            const x = vertex.x + d * Math.cos(a), y = vertex.y + d * Math.sin(a);
            const W = hw + pad, H = hh + pad;
            if (segs.some((sg) => segHitsRect(sg, x - W, y - H, x + W, y + H)) || boxHits(x - W, y - H, x + W, y + H)) continue;
            best = { x, y, a, d };
            break;
          }
        }
      }
      if (!best && hit(lx, ly)) {
        const inside = [];
        for (let d = r + 10; d <= Math.min(r + 46, sideMin - 11); d += 4) inside.push(d);
        best = tryList(inside, [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4].filter((o) => Math.abs(o) < diff / 2 + 0.01));
        if (!best) {
          const bw0 = bw, bh0 = bh; bw -= 1.5; bh -= 1;
          const deeper = [];
          for (let d = r + 10; d <= Math.min(r + 62, sideMin - 11); d += 2) deeper.push(d);
          best = tryList(deeper, [0, 0.04, -0.04, 0.08, -0.08, 0.14, -0.14, 0.22, -0.22].filter((o) => Math.abs(o) < diff / 2 - 0.02));
          bw = bw0; bh = bh0;
        }
        if (!best) {
          const bw1 = bw, bh1 = bh, len = Math.max(1.4, String(spec.label).length);
          for (const f of [11, 10, 9]) {
            bw = (len * f * 0.55) / 2 + 0.5; bh = f * 0.42 + 0.3;
            const ds = [];
            for (let d = r + 4; d <= Math.min(r + 55, sideMin - 5); d += 1) ds.push(d);
            best = tryList(ds, [0, 0.03, -0.03, 0.07, -0.07, 0.12, -0.12, 0.18, -0.18, 0.26, -0.26].filter((o) => Math.abs(o) < diff / 2 - 0.02));
            if (best) { smallFs = f; break; }
          }
          bw = bw1; bh = bh1;
        }
        if (!best) {
          const far = [];
          for (let d = r + 16; d <= r + 70; d += 4) far.push(d);
          best = tryList(far, [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.2, -2.2, Math.PI]);
          if (best) leader = best;
        }
      }
      if (best) { lx = best.x; ly = best.y; }
    }
    if (allEls) {
      const fs3 = Math.min(spec.fontSize || 13, 13);
      const bw3 = Math.max(14, String(spec.label).length * fs3 * 0.62) / 2 + 3, bh3 = fs3 * 0.55 + 3;
      __LABEL_BOXES.push({ x0: lx - bw3, y0: ly - bh3, x1: lx + bw3, y1: ly + bh3 });
    }
    if (bounds) {
      expandBounds(bounds, lx, ly, 18);
    }
    if (leader) {
      const ux = Math.cos(leader.a), uy = Math.sin(leader.a);
      const sx = vertex.x + r * 0.55 * Math.cos(midAngle), sy = vertex.y + r * 0.55 * Math.sin(midAngle);
      const ex = lx - ux * 12, ey = ly - uy * 9;
      const lc = labelColor || th.outline;
      out.push(`<line data-leader="1" x1="${fmt(ex)}" y1="${fmt(ey)}" x2="${fmt(sx)}" y2="${fmt(sy)}" stroke="${lc}" stroke-width="1" />`);
      const g = Math.atan2(sy - ey, sx - ex);
      const hx = (t) => sx - 6 * Math.cos(g + t), hy = (t) => sy - 6 * Math.sin(g + t);
      out.push(`<polyline points="${fmt(hx(0.4))},${fmt(hy(0.4))} ${fmt(sx)},${fmt(sy)} ${fmt(hx(-0.4))},${fmt(hy(-0.4))}" fill="none" stroke="${lc}" stroke-width="1" />`);
    }
    out.push(renderMathText(spec.label, lx, ly, { fontSize: smallFs || Math.min(spec.fontSize || 13, 13), fill: labelColor }));
  }
  return out.join('\n  ');
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}
function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}
function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 28;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = opts.width || vbW;
  const height = opts.height || vbH;
  const bg = opts.background ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
function renderSideLength(p1, p2, label, pts, bounds, th, opt) {
  const o = opt || {}, out = [], t = String(label);
  const dx = p2.x - p1.x, dy = p2.y - p1.y, L = Math.hypot(dx, dy) || 1;
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  let nx = -dy / L, ny = dx / L;
  const side = pts.map((q) => (q.x - mx) * nx + (q.y - my) * ny);
  const pos = side.filter((v) => v > 4).length, neg = side.filter((v) => v < -4).length;
  if (pos > neg) { nx = -nx; ny = -ny; }
  const outer = pos === 0 || neg === 0;
  const half = Math.max(8, t.length * 3.4);
  if (outer && L >= half * 2 + 18) {
    const b = o.bulge || Math.max(14, Math.min(24, L * 0.15));
    const cx = mx + nx * b * 2, cy = my + ny * b * 2, lx = mx + nx * b + (o.dx || 0), ly = my + ny * b + (o.dy || 0);
    out.push(`<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="${DASH.dim}" />`);
    out.push(`<rect x="${fmt(lx - half)}" y="${fmt(ly - 7.5)}" width="${fmt(half * 2)}" height="15" fill="#FFFFFF" stroke="none" />`);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText }));
    __LABEL_BOXES.push({ x0: lx - half, y0: ly - 9, x1: lx + half, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half + 4);
  } else {
    let ang = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (ang > 90) ang -= 180;
    if (ang <= -90) ang += 180;
    const d = o.ticks ? 12 : 9, lx = mx + nx * d + (o.dx || 0), ly = my + ny * d + (o.dy || 0);
    out.push(renderMathText(t, lx, ly, { fontSize: 13, fill: th.pointText, rotate: ang }));
    __LABEL_BOXES.push({ x0: lx - 9, y0: ly - 9, x1: lx + 9, y1: ly + 9 });
    expandBounds(bounds, lx, ly, half);
  }
  return out.join('\n  ');
}
function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) {
  const th = theme || createTheme();
  const out = [];
  const specs = labelSpecs || [];
  const seen = {};
  const segs = allEls ? collectSegments(allEls) : null;
  for (let i = 0; i < specs.length; i++) {
    const item = typeof specs[i] === 'string' ? { point: specs[i] } : specs[i];
    const nameKey = String(item.text || item.label || item.point) + '@' + item.point;
    if (seen[nameKey]) continue;
    seen[nameKey] = true;
    const pt = !pointMap[item.point] && item.x != null && item.y != null ? { x: item.x, y: item.y } : resolvePoint(item.point, pointMap);
    const dir = vecUnit(vecSub(pt, center));
    const offset = item.distance != null ? item.distance : 15;
    let lx = item.x != null ? item.x : pt.x + dir.x * offset + (item.dx || 0);
    let ly = item.y != null ? item.y : pt.y + dir.y * offset + (item.dy || 0);
    if (segs && item.auto) {
      lx = item.ax; ly = item.ay;
      const bwA = 11, bhA = 10;
      const badA = (x, y) => segs.some((sg) => segHitsRect(sg, x - bwA, y - bhA, x + bwA, y + bhA)) || boxHits(x - bwA, y - bhA, x + bwA, y + bhA);
      if (badA(lx, ly)) {
        const baseA = Math.atan2(item.ay - pt.y, item.ax - pt.x);
        let foundA = null;
        for (const d of [14, 18, 23, 29]) {
          for (let k = 0; k < 16 && !foundA; k++) {
            const o = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 8);
            const x = pt.x + d * Math.cos(baseA + o), y = pt.y + d * Math.sin(baseA + o);
            if (!badA(x, y)) foundA = { x, y };
          }
          if (foundA) break;
        }
        if (foundA) { lx = foundA.x; ly = foundA.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bwA, y0: ly - bhA, x1: lx + bwA, y1: ly + bhA });
    } else if (segs && item.x == null && item.y == null && item.dx == null && item.dy == null) {
      const txt = String(item.text || item.label || item.point);
      const bw = Math.max(8, txt.length * 9) / 2 + 2, bh = 10;
      const bad = (x, y) => segs.some((sg) => segHitsRect(sg, x - bw, y - bh, x + bw, y + bh)) || boxHits(x - bw, y - bh, x + bw, y + bh);
      if (bad(lx, ly)) {
        const base = Math.atan2(dir.y, dir.x);
        let found = null;
        const others = Object.keys(pointMap).filter((k) => k !== item.point).map((k) => pointMap[k]);
        const farness = (c) => Math.min(...others.map((q) => Math.hypot(q.x - c.x, q.y - c.y)), 999);
        const roomy = (x, y, m) => !segs.some((sg) => segHitsRect(sg, x - bw - m, y - bh - m, x + bw + m, y + bh + m)) && !boxHits(x - bw - m, y - bh - m, x + bw + m, y + bh + m);
        const dist0 = Math.hypot(pt.x - center.x, pt.y - center.y);
        const outward = (c) => Math.hypot(c.x - center.x, c.y - center.y) >= dist0 + 4;
        for (const [margin, onlyOut] of [[4, true], [0, true], [4, false], [0, false]]) {
          for (const o of [0.4, 0.7, 1.0, 1.3, 1.7, 2.2]) {
            const cands = [];
            for (const d of onlyOut ? [offset, offset + 4, offset + 8, offset + 13, offset + 18] : [offset, offset + 4, offset + 8]) {
              for (const sg of [1, -1]) {
                const c = { x: pt.x + d * Math.cos(base + sg * o), y: pt.y + d * Math.sin(base + sg * o) };
                if (roomy(c.x, c.y, margin) && (!onlyOut || outward(c))) cands.push(c);
              }
              if (cands.length) break;
            }
            if (cands.length) { found = cands.sort((u, v) => farness(v) - farness(u))[0]; break; }
          }
          if (found) break;
        }
        if (found) { lx = found.x; ly = found.y; }
      }
      __LABEL_BOXES.push({ x0: lx - bw, y0: ly - bh, x1: lx + bw, y1: ly + bh });
    }
    expandBounds(bounds, lx, ly, 12);
    out.push(
      renderMathText(item.text || item.label || item.point, lx, ly, {
        fontSize: item.fontSize || 16,
        italic: item.italic != null ? item.italic : /^[A-Za-z]$/.test(item.text || item.label || item.point),
        fill: item.fill || th.pointText
      })
    );
  }
  return out.join('\n  ');
}
function enlarge(svg) {
  const k = SCALE.figure, n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * SCALE.text)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * SCALE.stroke)}"`);
}
function scene(options) {
  const so = options || {}, els = [], boxes = [], bounds = createBounds(), seenNames = {}, used = [];
  const use = () => { __LABEL_BOXES = boxes; };
  const grow = (...ps) => ps.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
  const keep = (...ps) => { grow(...ps); used.push(...ps); };
  const dash = (o) => (o && o.dashed ? ` stroke-dasharray="${DASH.hidden}"` : '');
  const fill = (o) => (o && o.shade ? BW.shade : 'none');
  const S = {
    els, boxes, bounds,
    raw(svgText, ...extent) { els.push(svgText); grow(...extent); return S; },
    line(p, q, o) { keep(p, q); els.push(`<line x1="${fmt(p.x)}" y1="${fmt(p.y)}" x2="${fmt(q.x)}" y2="${fmt(q.y)}" stroke="#000000" stroke-width="${(o && o.width) || STROKE.main}" stroke-linecap="round"${dash(o)} />`); return S; },
    polygon(pts, o) { keep(...pts); els.push(`<polygon points="${pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ')}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}" stroke-linejoin="round"${dash(o)} />`); return S; },
    circle(c, r, o) { grow({ x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }); els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(r)}" fill="${fill(o)}" stroke="#000000" stroke-width="${STROKE.main}"${dash(o)} />`); return S; },
    dot(p) { keep(p); els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="#000000" />`); return S; },
    ticks(p, q, count) { els.push(renderTicks(p, q, count)); return S; },
    parallel(p, q, count, reverse) { els.push(renderParallelMarks(p, q, count, reverse)); return S; },
    rightAngle(v, p, q, size) { use(); els.push(renderAngle(v, p, q, { type: 'right', size }, bounds, BW, els)); return S; },
    angle(v, p, q, spec) { use(); __HAS_DOT = Boolean(spec && spec.mark === 'dot'); els.push(renderAngle(v, p, q, Object.assign({}, spec), bounds, BW, els)); return S; },
    sideLength(p, q, label, o) { use(); grow(p, q); els.push(renderSideLength(p, q, label, (o && o.points) || used.slice(), bounds, BW, o)); return S; },
    pointNames(map, o) {
      use();
      const list = ((o && o.labels) || Object.keys(map)).map((s) => (typeof s === 'string' ? { point: s } : s))
        .filter((s) => { const k = s.text || s.point; if (seenNames[k]) return false; seenNames[k] = true; return true; });
      const pts = Object.keys(map).map((k) => map[k]);
      const center = (o && o.center) || { x: pts.reduce((a, p) => a + p.x, 0) / (pts.length || 1), y: pts.reduce((a, p) => a + p.y, 0) / (pts.length || 1) };
      els.push(renderPointLabels(map, list, center, bounds, BW, els)); return S;
    },
    text(t, x, y, o) { expandBounds(bounds, x, y, 14); els.push(renderMathText(t, x, y, Object.assign({ fontSize: SIZE.side }, o))); boxes.push({ x0: x - 9, y0: y - 9, x1: x + 9, y1: y + 9 }); return S; },
    fraction(num, den, x, y, o) { expandBounds(bounds, x, y, 16); els.push(renderFraction(num, den, x, y, o)); boxes.push({ x0: x - 9, y0: y - 14, x1: x + 9, y1: y + 14 }); return S; },
    svg() { return enlarge(wrapSvg(els, bounds, so)); }
  };
  return S;
}
function normalize(svg) {
  svg = String(svg);
  const root = /<svg\b[^>]*>/.exec(svg);
  if (!root || root[0].indexOf('data-figstyle') >= 0) return svg;
  const vb = /viewBox=["']\s*[-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)/.exec(root[0]), w = /\swidth=["']([\d.]+)(?:px)?["']/.exec(root[0]);
  const k = vb && w && +vb[1] > 0 && +w[1] > 0 ? w[1] / vb[1] : 1;
  const n = (v) => String(Math.round(v * 100) / 100);
  const attr = (s, name) => { const m = new RegExp('(?:^|\\s)' + name + '=(["\'])(.*?)\\1').exec(s); return m ? m[2] : null; };
  svg = svg.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s<>=\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)(\s*\/?)>/g, (all, tag, a, end) => {
    if (!a) return all;
    a = a.replace(/(\sfont-family=)(?:"([^"]*)"|'([^']*)')/g, (m, p, v1, v2) => (/mono|courier|consolas/i.test(v1 || v2) ? m : `${p}"${FONT}"`));
    a = a.replace(/(font-family:\s*)(?![^;"]*(?:mono|ourier|onsolas))[^;"]+/g, '$1Times New Roman, Georgia, Malgun Gothic, serif');
    a = a.replace(/(\sfont-size=["']|font-size:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
      const e = v * k;
      if (e < SIZE.min - 0.05) return p + n(Math.min(SIZE.min / k, v * 1.2));
      if (e > SIZE.max + 0.05) return p + n(SIZE.max / k);
      return m;
    });
    if (tag !== 'text' && tag !== 'tspan' && !/^(#fff(fff)?|white)$/i.test(attr(a, 'stroke') || '')) {
      a = a.replace(/(\sstroke-width=["']|stroke-width:\s*)([\d.]+)(?=(?:px)?\s*["';])/g, (m, p, v) => {
        const e = v * k, b = SCREEN_STROKE.find((r) => e >= r[0] && e < r[1]);
        return b ? p + n(b[2] / k) : m;
      });
    }
    a = a.replace(/(\sstroke-dasharray=["']|stroke-dasharray:\s*)([\d.]+)[ ,]+([\d.]+)(?=\s*["';])/g, (m, p, d1, d2) => {
      const e = d1 * k;
      if (e <= 2.2 || e > 7.5 || d2 * k > 10) return m;
      const t = e <= 4.7 ? SCREEN_DASH.dim : SCREEN_DASH.hidden;
      return p + n(t[0] / k) + ',' + n(t[1] / k);
    });
    a = a.replace(/(\s(?:fill|stroke)=["'])#(?:000|111|111111|111827|222|222222)(?=["'])/g, '$1#000000');
    if (tag === 'line' && /marker-(start|mid|end)=/.test(a) && attr(a, 'data-leader') == null) {
      const len = Math.hypot(attr(a, 'x2') - attr(a, 'x1'), attr(a, 'y2') - attr(a, 'y1')) * k;
      if (len < 14) a = a.replace(/\smarker-(start|mid|end)=(?:"[^"]*"|'[^']*')/g, '');
    }
    return '<' + tag + a + end + '>';
  });
  const hasFamily = /(?:^|\s)font-family=/.test(root[0]);
  return svg.replace(/<svg\b/, `<svg data-figstyle="1"${hasFamily ? '' : ` font-family="${FONT}"`}`);
}
function declutter(svg) {
  if (/transform=\s*["'](?!rotate)|<pattern\b|<mask|clip-path/.test(svg) || svg.indexOf('<svg', 5) > 0) return svg;
  const at = (s, k) => { const m = new RegExp('(?:^|[ \\t\\n])' + k + '="([^"]*)"').exec(s); return m ? m[1] : null; };
  const root = /<svg\b[^>]*>/.exec(svg)[0];
  const vb = (at(root, 'viewBox') || '').split(/[ ,]+/).map(Number);
  if (vb.length !== 4) return svg;
  const k = parseFloat(at(root, 'width')) / vb[2] || 1;
  const blank = svg.replace(/<(defs|marker)\b[\s\S]*?<\/\1>/g, (m) => ' '.repeat(m.length));
  const T = [], twins = [];
  for (const m of blank.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1], t = m[2].replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim();
    const fs = +(at(a, 'font-size') || 13), x = +at(a, 'x'), y = +at(a, 'y');
    if (!t || at(a, 'x') == null || !isFinite(x) || !isFinite(y)) continue;
    if (/stroke(="|:\s*)#fff/i.test(a) && /fill(="|:\s*)#fff/i.test(a)) { twins.push({ i: m.index, all: m[0], key: x + ',' + y + t }); continue; }
    const w = [...t].reduce((s, ch) => s + (/[ .,°()\-+−]/.test(ch) ? 0.36 : /[가-힣]/.test(ch) ? 0.95 : 0.52), 0) * fs;
    const an = at(a, 'text-anchor') || 'start';
    const cx = an === 'middle' ? x : an === 'end' ? x - w / 2 : x + w / 2;
    const cy = /central|middle/.test(a) ? y : y - fs * 0.33;
    const r = /rotate\(\s*(-?[\d.]+)(?:[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+))?/.exec(a);
    const th = r ? (r[1] * Math.PI) / 180 : 0, ox = r ? +(r[2] || 0) : 0, oy = r ? +(r[3] || 0) : 0;
    const wx = r ? ox + (cx - ox) * Math.cos(th) - (cy - oy) * Math.sin(th) : cx;
    const wy = r ? oy + (cx - ox) * Math.sin(th) + (cy - oy) * Math.cos(th) : cy;
    const target = /\d.*(°|cm|(?<![a-z])m(?![a-z]))|[xy]\s*°|°\s*[+\-−]/.test(t);
    T.push({ i: m.index, all: m[0], key: x + ',' + y + t, t,x: wx, y: wy, hw: w / 2, hh: fs * 0.3, th, target });
  }
  if (!T.some((b) => b.target)) return svg;
  const seg = [];
  const push = (p, q, dash) => { if (p.concat(q).every(isFinite)) seg.push({ p, q, dash }); };
  for (const m of blank.matchAll(/<(line|polygon|polyline|path|circle)\b([^>]*)>/g)) {
    const tag = m[1], a = m[2], st = at(a, 'stroke');
    if (!st || st === 'none' || /^(#fff(fff)?|white)$/i.test(st) || /transform=/.test(a)) continue;
    const d = /dasharray/.test(a);
    if (tag === 'line') push([+at(a, 'x1'), +at(a, 'y1')], [+at(a, 'x2'), +at(a, 'y2')], d);
    else if (tag === 'circle') {
      const c = [+at(a, 'cx'), +at(a, 'cy')], r = +at(a, 'r');
      for (let j = 0; j < 36; j++) push([c[0] + r * Math.cos(j / 36 * 2 * Math.PI), c[1] + r * Math.sin(j / 36 * 2 * Math.PI)], [c[0] + r * Math.cos((j + 1) / 36 * 2 * Math.PI), c[1] + r * Math.sin((j + 1) / 36 * 2 * Math.PI)], d);
    } else if (tag !== 'path') {
      const P = (at(a, 'points') || '').trim().split(/\s+/).map((s) => s.split(',').map(Number));
      for (let i = 0; i + 1 < P.length; i++) push(P[i], P[i + 1], d);
      if (tag === 'polygon' && P.length > 2) push(P[P.length - 1], P[0], d);
    } else {
      let cur = null, start = null;
      for (const c of (at(a, 'd') || '').matchAll(/([MLQAZHVCmlqazhvc])([^MLQAZHVCmlqazhvc]*)/g)) {
        const v = (c[2].match(/-?[\d.]+/g) || []).map(Number), op = c[1];
        if (op === 'M') { cur = [v[0], v[1]]; start = cur; for (let i = 2; i + 1 < v.length; i += 2) { push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; } }
        else if (op === 'L') for (let i = 0; i + 1 < v.length; i += 2) { if (cur) push(cur, [v[i], v[i + 1]], d); cur = [v[i], v[i + 1]]; }
        else if (op === 'Q' && cur) { const s = cur; for (let j = 1; j <= 12; j++) { const u = j / 12, n = [0, 1].map((e) => (1 - u) * (1 - u) * s[e] + 2 * u * (1 - u) * v[e] + u * u * v[2 + e]); push(cur, n, d); cur = n; } }
        else if (op === 'Z' && cur && start) { push(cur, start, d); cur = start; }
        else cur = v.length >= 2 ? [v[v.length - 2], v[v.length - 1]] : null;
      }
    }
  }
  const inside = (s, cx, cy, hw, hh, th) => {
    const f = (p) => { const dx = p[0] - cx, dy = p[1] - cy; return [dx * Math.cos(th) + dy * Math.sin(th), -dx * Math.sin(th) + dy * Math.cos(th)]; };
    const A = f(s.p), B = f(s.q); let lo = 0, hi = 1;
    for (const e of [0, 1]) {
      const h = e ? hh : hw, v = B[e] - A[e];
      if (Math.abs(v) < 1e-9) { if (Math.abs(A[e]) > h) return 0; continue; }
      let t0 = (-h - A[e]) / v, t1 = (h - A[e]) / v; if (t0 > t1) [t0, t1] = [t1, t0];
      lo = Math.max(lo, t0); hi = Math.min(hi, t1);
    }
    return hi > lo ? (hi - lo) * Math.hypot(B[0] - A[0], B[1] - A[1]) : 0;
  };
  const cross = (a, b, c, d) => {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0;
  };
  const edits = [];
  for (const b of T) {
    if (!b.target) continue;
    const hit = seg.filter((s) => inside(s, b.x, b.y, b.hw, b.hh, b.th) > 1.5 / k);
    if (!hit.length) continue;
    if (hit.every((s) => s.dash)) {
      if (!/paint-order/.test(b.all) && !twins.some((w) => w.key === b.key)) edits.push({ b, halo: true });
      continue;
    }
    const g = 1 / k;
    let best = null;
    for (let d = 2; d <= 18 && !best; d += 1) {
      for (let j = 0; j < 24 && !best; j++) {
        const x = b.x + d * g * Math.cos(j / 24 * 2 * Math.PI), y = b.y + d * g * Math.sin(j / 24 * 2 * Math.PI);
        if (x - b.hw < vb[0] || x + b.hw > vb[0] + vb[2] || y - b.hh < vb[1] || y + b.hh > vb[1] + vb[3]) continue;
        if (seg.some((s) => inside(s, x, y, b.hw + g, b.hh + g, b.th) > 0)) continue;
        if (T.some((o) => o !== b && Math.abs(o.x - x) < o.hw + b.hw && Math.abs(o.y - y) < o.hh + b.hh + 2 * g)) continue;
        if (seg.some((s) => inside(s, b.x, b.y, 1.5 * g, 1.5 * g, 0) === 0 && cross([b.x, b.y], [x, y], s.p, s.q))) continue;
        best = { x, y };
      }
    }
    if (best) { edits.push({ b, dx: best.x - b.x, dy: best.y - b.y }); b.x = best.x; b.y = best.y; }
  }
  const n = (v) => String(Math.round(v * 100) / 100);
  const whites = [];
  for (const e of edits.slice()) if (!e.halo) for (const w of twins) if (w.key === e.b.key) edits.push({ b: w, dx: e.dx, dy: e.dy, twin: true });
  for (const e of edits.sort((p, q) => q.b.i - p.b.i)) {
    const b = e.b;
    let s = b.all;
    if (e.halo) {
      const css = `paint-order:stroke;stroke:#ffffff;stroke-width:${n(5 / k)}px;stroke-linejoin:round;`;
      s = /^<text\b[^>]*\sstyle="/.test(s) ? s.replace(/(\sstyle=")/, '$1' + css) : s.replace('<text', `<text style="${css}"`);
    } else {
      s = s.replace(/(<(?:text|tspan)\b[^>]*?\sx=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dx))
        .replace(/(<(?:text|tspan)\b[^>]*?\sy=")(-?[\d.]+)/g, (m, p, v) => p + n(+v + e.dy))
        .replace(/rotate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)[ ,]+(-?[\d.]+)/, (m, r, ox, oy) => `rotate(${r} ${n(+ox + e.dx)} ${n(+oy + e.dy)}`);
      if (!e.twin) whites.push({ x: b.x - e.dx, y: b.y - e.dy, dx: e.dx, dy: e.dy });
    }
    svg = svg.slice(0, b.i) + s + svg.slice(b.i + b.all.length);
  }
  if (whites.length) svg = svg.replace(/<rect\b[^>]*>/g, (r) => {
    if (!/fill="(#fff(fff)?|white)"/i.test(r)) return r;
    const x = +at(r, 'x'), y = +at(r, 'y'), w = +at(r, 'width'), h = +at(r, 'height');
    const m = whites.find((q) => h < 30 && Math.abs(x + w / 2 - q.x) < 3 && Math.abs(y + h / 2 - q.y) < 4);
    return m ? r.replace(/(\sx=")[^"]*/, '$1' + n(x + m.dx)).replace(/(\sy=")[^"]*/, '$1' + n(y + m.dy)) : r;
  });
  return svg;
}
function install(mod) {
  const base = mod.exports && mod.exports.renderFigure;
  if (!base || base.__figstyle) return;
  const wrapped = function () { const s = normalize(base.apply(this, arguments)); return api.declutterOn ? declutter(s) : s; };
  wrapped.__figstyle = true;
  mod.exports.renderFigure = wrapped;
}
const using = (boxes, fn) => { __LABEL_BOXES = boxes || []; return fn(); };
const core = {
  text: renderMathText, ticks: renderTicks, parallel: renderParallelMarks, segments: collectSegments, segHitsRect, createBounds, expandBounds, wrapSvg,
  angle: (b, hasDot, ...args) => { __HAS_DOT = hasDot; return using(b, () => renderAngle(...args)); },
  sideLength: (b, ...args) => using(b, () => renderSideLength(...args)),
  pointLabels: (b, ...args) => using(b, () => renderPointLabels(...args))
};
const api = { VERSION: '1128', FONT, SIZE, STROKE, DASH, SCALE, scene, normalize, declutter, install, enlarge, fraction: renderFraction, text: renderMathText, core };
return api;
})();
if (typeof module === 'object' && module && /figstyle\.js$/.test(module.filename || '')) module.exports = FIGSTYLE;
var PEOPLE = (function () {
const INK = '#2e2f3e';
const NAMED = { '빨강': '#f05454', '주황': '#ff9933', '노랑': '#ffd43b', '초록': '#5cc46a', '파랑': '#4d94f0', '보라': '#a070e8',
  '분홍': '#ff85b8', '하늘': '#7cc4f2', '청록': '#3fbfae', '남색': '#3d5a99', '검정': '#3a3b48', '하양': '#ffffff', '회색': '#a8aebc',
  '갈색': '#b87d4b', '베이지': '#e9d3a8' };
const SKINS = ['#ffe4cf', '#fcd8bb', '#f6caa5', '#ecb992', '#dda57d'];
const HAIRC = { black: '#2b2523', dark: '#45302a', brown: '#6e4a33', gray: '#a3a2a8', white: '#dcdbe0' };
const TOPS = ['#f05454', '#ff9933', '#ffd43b', '#5cc46a', '#4d94f0', '#a070e8', '#ff85b8', '#3fbfae', '#7cc4f2', '#ffffff', '#3d5a99', '#f6a5c0'];
const PANTS = ['#3d5a99', '#5677b3', '#5b5f6b', '#c9a873', '#3a3b48', '#8a5830'];
const SHOES = ['#3a3b48', '#ffffff', '#f05454', '#4d94f0', '#8a5830', '#ff85b8', '#5cc46a'];
const BAGS = ['#f05454', '#4d94f0', '#ffd43b', '#5cc46a', '#a070e8', '#ff9933', '#ff85b8'];
const ROLE = {
  boy:     { heads: 3.9, kid: 1, sex: 'm', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .11, shY: 1.08, sw: .50, waist: 1.85, hipY: 2.30, hipX: .16, legW: .26, armW: .19, hand: .12, up: .60, fore: .55, thigh: .78, shin: .70 },
  girl:    { heads: 3.9, kid: 1, sex: 'f', cy: .56, R: .42, T: .46, B: .44, chin: 0,   neck: .105, shY: 1.08, sw: .47, waist: 1.85, hipY: 2.30, hipX: .155, legW: .245, armW: .18, hand: .115, up: .60, fore: .55, thigh: .78, shin: .70 },
  man:     { heads: 4.9, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .14, neck: .125, shY: 1.15, sw: .66, waist: 2.10, hipY: 2.60, hipX: .16, legW: .285, armW: .21, hand: .13, up: .86, fore: .76, thigh: 1.12, shin: 1.06 },
  woman:   { heads: 4.8, kid: 0, sex: 'f', cy: .55, R: .355, T: .46, B: .45, chin: .16, neck: .11, shY: 1.13, sw: .54, waist: 2.00, hipY: 2.55, hipX: .15, legW: .245, armW: .18, hand: .118, up: .82, fore: .74, thigh: 1.10, shin: 1.05 },
  grandpa: { heads: 4.7, kid: 0, sex: 'm', cy: .55, R: .37, T: .47, B: .46, chin: .12, neck: .125, shY: 1.15, sw: .62, waist: 2.05, hipY: 2.50, hipX: .16, legW: .27, armW: .2, hand: .125, up: .84, fore: .74, thigh: 1.06, shin: 1.02 },
  grandma: { heads: 4.5, kid: 0, sex: 'f', cy: .55, R: .36, T: .46, B: .45, chin: .14, neck: .11, shY: 1.13, sw: .55, waist: 1.95, hipY: 2.40, hipX: .155, legW: .24, armW: .175, hand: .115, up: .78, fore: .70, thigh: 1.00, shin: .98 }
};
const ROLE_KO = { '남자아이': 'boy', '여자아이': 'girl', '아빠': 'man', '남자': 'man', '엄마': 'woman', '여자': 'woman', '할아버지': 'grandpa', '할머니': 'grandma', '선생님': 'woman' };
const REL = { boy: 1, girl: 1, man: 1.32, woman: 1.26, grandpa: 1.24, grandma: 1.16 };
const HAIRS = ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'bob', 'ponytail', 'pigtails', 'long', 'bun', 'bald'];
const HAIR_BY_ROLE = {
  boy: ['short', 'sidepart', 'buzz', 'spiky', 'curly', 'short', 'sidepart'],
  girl: ['bob', 'ponytail', 'pigtails', 'long', 'bun', 'ponytail', 'bob', 'curly'],
  man: ['short', 'sidepart', 'buzz', 'curly', 'short'],
  woman: ['bob', 'long', 'ponytail', 'bun', 'curly'],
  grandpa: ['bald', 'buzz', 'sidepart'],
  grandma: ['bun', 'curly', 'bob']
};
const POSE = {
  stand: { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0] },
  wave:  { armF: [162, 174], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], open: 1 },
  walk:  { armF: [10, 18], armB: [-16, -8], legF: [19, 8], legB: [-15, -30], side: 1 },
  run:   { armF: [34, 118], armB: [-46, 18], legF: [58, -18], legB: [-24, -42], side: 1, lean: .16 },
  sit:   { armF: [20, 76], armB: [14, 72], legF: [88, 1], legB: [84, -3], side: 1, seat: 1 },
  hold:  { armF: [14, -112], armB: [-14, 112], legF: [2, 0], legB: [-2, 0] },
  back:  { armF: [9, 4], armB: [-9, -4], legF: [2, 0], legB: [-2, 0], back: 1 }
};
const POSES = ['stand', 'wave', 'walk', 'run', 'sit', 'hold', 'back'];
const POSE_KO = { '서기': 'stand', '손들기': 'wave', '손 들기': 'wave', '걷기': 'walk', '달리기': 'run', '앉기': 'sit', '들기': 'hold', '뒷모습': 'back' };
const ITEMS = ['book', 'ball', 'box', 'balloon', 'flag', 'bag'];
const fmt = (v) => String(Math.round(v * 10) / 10);
const rad = (d) => d * Math.PI / 180;
function color(c, def) { if (!c) return def; if (NAMED[c]) return NAMED[c]; return /^(#[0-9a-fA-F]{3,8}|rgb|hsl)/.test(String(c)) ? c : def; }
function rng(seed) {
  let a = 0;
  if (typeof seed === 'string') { for (let i = 0; i < seed.length; i++) a = (a * 31 + seed.charCodeAt(i)) >>> 0; } else a = (Number(seed) || 1) >>> 0;
  a = (a * 2654435761 + 12345) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  next(); next();
  return { next, pick: (L) => L[Math.floor(next() * L.length) % L.length], chance: (p) => next() < p };
}
function mix(c1, c2, t) {
  const p = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const a = p(c1), b = p(c2);
  return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}
const GIRL_NAMES = '서연 하윤 수아 지아 하은 서윤 민서 예린 유나 채원 소희 은지 지현 수빈 다은 예은 서현 나연 유진 혜원 미나 영희 지혜 수진 은서 지은 가은 윤서 소율 아린 하린 예나 서아 채은 지유 다인 수연 민지 보람 소연 지수 은비 혜진 미소 선아 수지 아영 나은 세아 예서 시은 주아 하율 이서 혜인 유리 해린 다현 소윤 민주 나래 슬기 진아 경희 정희 순희 지은이 지윤'.split(' ');
const BOY_NAMES = '민준 도윤 지훈 예준 태오 도현 지호 민수 준서 시우 하준 주원 건우 현우 우진 선우 서준 철수 태민 준호 동현 승민 재민 지성 민호 성민 준우 은우 유준 정우 승우 지환 승현 시윤 준혁 도훈 민재 현준 지후 이준 태윤 우현 진우 영수 상우 동민 준영 민규 태양 한결 시후 로운 지섭 기현 재윤 윤호 경민 형준 석진 영호 동수 길동 진호 승호 태현 민혁 도진 준수 영민 재현 성훈 대한'.split(' ');
function roleFromName(n) {
  if (!n) return null;
  n = String(n).trim();
  const F = { '엄마': 'woman', '어머니': 'woman', '이모': 'woman', '고모': 'woman', '선생님': 'woman', '할머니': 'grandma', '누나': 'girl', '언니': 'girl',
    '아빠': 'man', '아버지': 'man', '삼촌': 'man', '할아버지': 'grandpa', '형': 'boy', '오빠': 'boy' };
  if (F[n]) return F[n];
  if (GIRL_NAMES.indexOf(n) >= 0) return 'girl';
  if (BOY_NAMES.indexOf(n) >= 0) return 'boy';
  return null;
}
function resolve(o) {
  o = o || {};
  const r = rng(o.seed == null ? 1 : o.seed);
  let role = ROLE_KO[o.role] || o.role || roleFromName(o.name) || (r.chance(0.5) ? 'boy' : 'girl');
  if (!ROLE[role]) throw new Error('PEOPLE: 모르는 role ' + role);
  const RO = ROLE[role];
  let pose = POSE_KO[o.pose] || o.pose || 'stand';
  if (!POSE[pose]) throw new Error('PEOPLE: 모르는 pose ' + pose);
  const hair = o.hair || r.pick(HAIR_BY_ROLE[role]);
  if (HAIRS.indexOf(hair) < 0) throw new Error('PEOPLE: 모르는 hair ' + hair);
  const old = role === 'grandpa' || role === 'grandma';
  const hairColor = color(o.hairColor, old ? HAIRC[r.pick(['gray', 'white', 'gray'])] : HAIRC[r.pick(['black', 'black', 'dark', 'dark', 'brown'])]);
  const skin = o.skin != null ? (typeof o.skin === 'number' ? SKINS[o.skin % SKINS.length] : o.skin) : SKINS[r.pick([0, 1, 1, 2, 2, 3, 4])];
  let top, sleeve, bottom;
  const tk = r.next();
  if (role === 'boy') { top = 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = r.chance(.6) ? 'pants' : 'shorts'; }
  else if (role === 'girl') { const k = r.next(); top = k < .3 ? 'dress' : 'tee'; sleeve = tk < .6 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (k < .62 ? 'skirt' : k < .85 ? 'pants' : 'shorts'); }
  else if (role === 'man') { top = r.chance(.6) ? 'collar' : 'tee'; sleeve = top === 'collar' ? 'long' : (tk < .5 ? 'short' : 'long'); bottom = 'pants'; }
  else if (role === 'woman') { const k = r.next(); top = k < .3 ? 'dress' : k < .65 ? 'collar' : 'tee'; sleeve = tk < .5 ? 'short' : 'long'; bottom = top === 'dress' ? 'none' : (r.chance(.5) ? 'skirt' : 'pants'); }
  else if (role === 'grandpa') { top = 'cardigan'; sleeve = 'long'; bottom = 'pants'; }
  else { top = 'cardigan'; sleeve = 'long'; bottom = 'longskirt'; }
  if (o.top) top = o.top; if (o.sleeve) sleeve = o.sleeve; if (o.bottom) bottom = o.bottom;
  if (top === 'dress') bottom = 'none';
  const topColor = color(o.shirt, r.pick(TOPS));
  let botColor = color(o.pants, (bottom === 'skirt' || bottom === 'longskirt') ? r.pick(old ? ['#8a5830', '#5b5f6b', '#3d5a99', '#a070e8'] : TOPS) : r.pick(PANTS));
  if (botColor === topColor) botColor = bottom === 'pants' || bottom === 'shorts' ? '#3d5a99' : '#5b5f6b';
  const shoes = color(o.shoes, r.pick(old ? ['#3a3b48', '#8a5830'] : SHOES));
  const bag = o.bag != null ? o.bag : (RO.kid && r.chance(.35));
  const bagColor = color(o.bagColor, r.pick(BAGS));
  const glasses = o.glasses != null ? o.glasses : r.chance({ boy: .08, girl: .06, man: .3, woman: .15, grandpa: .65, grandma: .45 }[role]);
  const facing = o.facing === -1 || o.facing === 'left' ? -1 : 1;
  const item = o.item || (pose === 'hold' ? r.pick(['book', 'ball', 'box', 'balloon']) : null);
  if (item && ITEMS.indexOf(item) < 0) throw new Error('PEOPLE: 모르는 item ' + item);
  const itemColor = color(o.itemColor, r.pick(BAGS));
  const back = !!(o.back || POSE[pose].back);
  const hat = !!o.hat, hatColor = color(typeof o.hat === 'string' ? o.hat : o.hatColor, '#f05454');
  return { hat, hatColor, role, pose, hair, hairColor, skin, top, sleeve, bottom, topColor, botColor, shoes, bag, bagColor, glasses, facing, item, itemColor, back,
    tie: r.pick(['#f05454', '#ff85b8', '#ffd43b', '#4d94f0', '#a070e8']), sock: r.chance(.7) ? '#ffffff' : null };
}
function canvas(cx, by, h, f, footY, ow) {
  const out = [];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const boxes = {}; let sec = 'ground';
  const X = (x) => cx + f * x * h, Y = (y) => by + (y - footY) * h;
  const grow1 = (b, px, py, r) => { b.x0 = Math.min(b.x0, px - r); b.x1 = Math.max(b.x1, px + r); b.y0 = Math.min(b.y0, py - r); b.y1 = Math.max(b.y1, py + r); };
  const grow = (px, py, r) => { grow1(box, px, py, r); grow1(boxes[sec] = boxes[sec] || { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }, px, py, r); };
  const P = (x, y, r) => { const a = X(x), b = Y(y); grow(a, b, (r || 0) * h + ow / 2); return fmt(a) + ',' + fmt(b); };
  const st = (o, fill) => {
    o = o || {};
    let s = ` fill="${fill || 'none'}"`;
    if (o.stroke !== false) s += ` stroke="${o.stroke || INK}" stroke-width="${fmt(o.sw || ow)}" stroke-linejoin="round" stroke-linecap="round"`;
    if (o.opacity != null) s += ` opacity="${o.opacity}"`;
    return s;
  };
  const C = {
    out, box, boxes, X, Y, h, ow,
    section(name) { sec = name; out.push('\u0001' + name); },
    d(cmds) {
      return cmds.map((c) => {
        if (c[0] === 'Z') return 'Z';
        const ps = []; for (let i = 1; i < c.length; i += 2) ps.push(P(c[i], c[i + 1]));
        return c[0] + ps.join(' ');
      }).join(' ');
    },
    path(cmds, fill, o) { out.push(`<path d="${C.d(cmds)}"${st(o, fill)}/>`); },
    poly(pts, fill, o) { C.path(pts.map((p, i) => [i ? 'L' : 'M', p[0], p[1]]).concat([['Z']]), fill, o); },
    blob(pts, fill, o) { C.path(smooth(pts), fill, o); },
    ellipse(x, y, rx, ry, fill, o) {
      o = o || {};
      const rot = (o.rot || 0) * f;
      const a = X(x), b = Y(y), RX = rx * h, RY = ry * h;
      grow(a, b, Math.max(RX, RY) + ow / 2);
      out.push(`<ellipse cx="${fmt(a)}" cy="${fmt(b)}" rx="${fmt(RX)}" ry="${fmt(RY)}"${rot ? ` transform="rotate(${fmt(rot)} ${fmt(a)} ${fmt(b)})"` : ''}${st(o, fill)}/>`);
    },
    limb(pts, w, fill, o) {
      o = o || {};
      const pp = pts.map((p) => P(p[0], p[1], w / 2)).join(' ');
      if (o.stroke !== false) out.push(`<polyline points="${pp}" fill="none" stroke="${INK}" stroke-width="${fmt(w * h + 2 * ow)}" stroke-linecap="round" stroke-linejoin="round"/>`);
      out.push(`<polyline points="${pp}" fill="none" stroke="${fill}" stroke-width="${fmt(w * h)}" stroke-linecap="round" stroke-linejoin="round"/>`);
    },
    line(pts, w, col) { out.push(`<polyline points="${pts.map((p) => P(p[0], p[1])).join(' ')}" fill="none" stroke="${col || INK}" stroke-width="${fmt(w)}" stroke-linecap="round" stroke-linejoin="round"/>`); },
    raw(s) { out.push(s); }
  };
  return C;
}
function smooth(pts) {
  const n = pts.length, cmds = [['M', pts[0][0], pts[0][1]]];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    cmds.push(['C', p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]]);
  }
  cmds.push(['Z']);
  return cmds;
}
const arcPts = (cx, cy, rx, ry, a0, a1, n, wob) => {
  const L = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + (a1 - a0) * i / n), k = wob ? (i % 2 ? 1 + wob : 1) : 1;
    L.push([cx + rx * k * Math.cos(a), cy - ry * k * Math.sin(a)]);
  }
  return L;
};
const tr = (L, dx, dy) => L.map((p) => [p[0] + dx, p[1] + dy]);
const mirror = (L) => L.map((p) => [-p[0], p[1]]).reverse();
function hairShapes(A, RO, backView) {
  const R = RO.R, T = RO.T, hc = A.hairColor, st = A.hair;
  const skull = (ex, ey, wob, n) => arcPts(0, -.02, R + ex, T + ey, 192, -12, n || 12, wob);
  const back = [], front = [];
  const add = (L, pts, extra) => L.push(Object.assign({ pts, fill: hc }, extra || {}));
  if (backView) {
    if (st === 'bald') {
      add(front, [[-R - .01, -.12], [-R * .7, .1], [0, .16], [R * .7, .1], [R + .01, -.12], [R + .03, .2], [R * .6, .36], [0, .4], [-R * .6, .36], [-R - .03, .2]]);
      return { back, front };
    }
    const wob = st === 'curly' ? .06 : 0, spiky = st === 'spiky';
    let nape = [[R + .03, .26], [R * .55, .36], [0, .38], [-R * .55, .36], [-R - .03, .26]];
    if (st === 'bob') nape = [[R + .1, .38], [R * .5, .44], [-R * .5, .44], [-R - .1, .38]];
    if (st === 'long') nape = [[R + .14, .95], [R * .4, 1.02], [-R * .4, 1.02], [-R - .14, .95]];
    const top = skull(st === 'buzz' ? .02 : .05, st === 'buzz' ? .03 : .07, wob || (spiky ? .14 : 0), spiky ? 14 : 16);
    add(front, top.concat(nape), { sharp: spiky });
    if (st === 'ponytail') add(front, [[-.1, -.1], [.1, -.1], [.14, .35], [.06, .82], [-.06, .82], [-.14, .35]]);
    if (st === 'pigtails') { add(front, [[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]]); add(front, mirror([[R - .05, .0], [R + .3, .25], [R + .16, .66], [R + .02, .3]])); }
    if (st === 'bun') front.push({ ell: [0, -T + .02, .2, .19], fill: hc });
    if (st === 'ponytail') front.push({ ell: [0, -.1, .07, .05], fill: A.tie });
    return { back, front };
  }
  switch (st) {
    case 'short': {
      const u = RO.kid ? 0 : .08;
      add(front, skull(.05, .07).concat([[R + .03, .1 - u * 1.5], [R - .03, .1 - u * 1.5], [R - .04, -.12 - u], [R * .6, -.22 - u], [R * .2, -.18 - u], [-R * .2, -.23 - u], [-R * .6, -.19 - u], [-R + .04, -.12 - u], [-R + .03, .1 - u * 1.5], [-R - .03, .1 - u * 1.5]]));
      break;
    }
    case 'sidepart': {
      const u = RO.kid ? 0 : .06;
      add(front, skull(.06, .08).concat([[R + .03, .08 - u], [R - .03, .08 - u], [R - .05, -.16 - u], [R * .55, -.3 - u * .5], [R * .1, -.3 - u * .5], [-R * .3, -.2 - u], [-R * .7, -.1 - u], [-R + .03, .0 - u], [-R + .03, .08 - u], [-R - .03, .08 - u]]));
      break;
    }
    case 'buzz':
      add(front, skull(.02, .035).concat([[R + .01, -.02], [R - .03, -.02], [R - .06, -.2], [R * .5, -.31], [-R * .5, -.31], [-R + .06, -.2], [-R + .03, -.02], [-R - .01, -.02]]));
      break;
    case 'spiky':
      add(front, skull(.04, .06, .16, 14).concat([[R + .03, .06], [R - .03, .06], [R - .04, -.12], [R * .6, -.24], [R * .38, -.13], [R * .12, -.25], [-R * .14, -.14], [-R * .4, -.25], [-R * .66, -.15], [-R + .04, -.12], [-R + .03, .06], [-R - .03, .06]]), { sharp: true });
      break;
    case 'curly':
      add(front, skull(.08, .09, .07, 18).concat([[R + .07, .14], [R - .02, .1], [R - .04, -.1], [R * .55, -.2], [0, -.17], [-R * .55, -.2], [-R + .04, -.1], [-R + .02, .1], [-R - .07, .14]]));
      break;
    case 'bob':
      add(back, arcPts(0, -.02, R + .11, T + .1, 200, -20, 12).concat([[R + .12, .4], [R * .45, .44], [-R * .45, .44], [-R - .12, .4]]));
      add(front, skull(.07, .09).concat([[R + .1, .34], [R - .01, .34], [R - .03, .0], [R * .6, -.13], [0, -.12], [-R * .6, -.13], [-R + .03, .0], [-R + .01, .34], [-R - .1, .34]]));
      break;
    case 'long':
      add(back, arcPts(0, -.02, R + .12, T + .1, 205, -25, 12).concat([[R + .2, .95], [R * .3, 1.02], [-R * .3, 1.02], [-R - .2, .95]]));
      add(front, skull(.07, .09).concat([[R + .1, .5], [R - .01, .45], [R - .02, .02], [R * .6, -.22], [R * .15, -.36], [0, -T + .1], [-R * .15, -.36], [-R * .6, -.22], [-R + .02, .02], [-R + .01, .45], [-R - .1, .5]]));
      break;
    case 'ponytail':
      add(back, [[-R * .3, -T + .02], [-R - .14, -.3], [-R - .34, .05], [-R - .3, .5], [-R - .2, .66], [-R - .12, .3], [-R * .5, -.1]]);
      add(front, skull(.06, .08).concat([[R + .03, .1], [R - .03, .1], [R - .04, -.12], [R * .45, -.25], [-R * .05, -.17], [-R * .5, -.22], [-R + .04, -.1], [-R + .03, .1], [-R - .03, .1]]));
      front.push({ ell: [-R - .08, -.3, .07, .05, -40], fill: A.tie, late: true });
      break;
    case 'pigtails': {
      const tail = [[R - .04, -.08], [R + .3, .18], [R + .2, .62], [R + .1, .58], [R + .02, .25]];
      add(back, tail); add(back, mirror(tail));
      add(front, skull(.06, .08).concat([[R + .04, .08], [R - .03, .08], [R - .03, -.08], [R * .5, -.2], [R * .1, -.3], [0, -T + .12], [-R * .1, -.3], [-R * .5, -.2], [-R + .03, -.08], [-R + .03, .08], [-R - .04, .08]]));
      front.push({ ell: [R + .06, -.06, .06, .06], fill: A.tie, late: true });
      front.push({ ell: [-R - .06, -.06, .06, .06], fill: A.tie, late: true });
      break;
    }
    case 'bun':
      back.push({ ell: [0, -T - .1, .19, .17], fill: hc });
      add(front, skull(.03, .045).concat([[R + .02, .02], [R - .03, .02], [R - .06, -.18], [R * .5, -.31], [.04, -.28], [-.04, -.28], [-R * .5, -.31], [-R + .06, -.18], [-R + .03, .02], [-R - .02, .02]]));
      break;
    case 'bald':
      front.push({ ell: [R - .02, -.0, .085, .19, 8], fill: hc });
      front.push({ ell: [-R + .02, -.0, .085, .19, -8], fill: hc });
      break;
  }
  return { back, front };
}
function drawShapes(C, L, hx, cy) {
  L.forEach((s) => {
    if (s.ell) { const e = s.ell; C.ellipse(hx + e[0], cy + e[1], e[2], e[3], s.fill, { rot: e[4] || 0 }); return; }
    const pts = tr(s.pts, hx, cy);
    if (s.sharp) C.poly(pts, s.fill); else C.blob(pts, s.fill);
  });
}
function drawItem(C, A, kind, x, y, s) {
  const ic = A.itemColor;
  if (kind === 'book') {
    C.poly([[x - .32 * s, y - .25 * s], [x + .32 * s, y - .25 * s], [x + .32 * s, y + .25 * s], [x - .32 * s, y + .25 * s]], ic);
    C.poly([[x - .26 * s, y - .19 * s], [x + .02 * s, y - .19 * s], [x + .02 * s, y - .03 * s], [x - .26 * s, y - .03 * s]], '#ffffff', { sw: C.ow * .7 });
    C.line([[x + .22 * s, y - .25 * s], [x + .22 * s, y + .25 * s]], C.ow * .8);
  } else if (kind === 'ball') {
    C.ellipse(x, y, .3 * s, .3 * s, ic);
    C.path([['M', x - .3 * s, y], ['Q', x, y + .12 * s, x + .3 * s, y]], 'none', { sw: C.ow * .8 });
    C.path([['M', x, y - .3 * s], ['Q', x - .1 * s, y, x, y + .3 * s]], 'none', { sw: C.ow * .8 });
  } else if (kind === 'box') {
    C.poly([[x - .3 * s, y - .28 * s], [x + .3 * s, y - .28 * s], [x + .3 * s, y + .28 * s], [x - .3 * s, y + .28 * s]], ic);
    C.poly([[x - .06 * s, y - .28 * s], [x + .06 * s, y - .28 * s], [x + .06 * s, y + .28 * s], [x - .06 * s, y + .28 * s]], '#ffffff', { sw: C.ow * .7 });
  } else if (kind === 'balloon') {
    C.line([[x, y], [x + .05, y - .45], [x - .03, y - .85]], C.ow * .7);
    C.ellipse(x - .03, y - 1.2, .3, .36, ic);
    C.ellipse(x - .12, y - 1.32, .06, .09, '#ffffff', { stroke: false, opacity: .55 });
    C.poly([[x - .07, y - .82], [x + .01, y - .82], [x - .03, y - .87]], ic, { sw: C.ow * .7 });
  } else if (kind === 'flag') {
    C.line([[x, y + .2], [x, y - .95]], C.ow * 1.3, '#8a5830');
    C.poly([[x, y - .95], [x + .5, y - .8], [x, y - .62]], ic);
  } else if (kind === 'bag') {
    C.path([['M', x - .12, y + .02], ['Q', x, y - .16, x + .12, y + .02]], 'none', { sw: C.ow * 1.2 });
    C.poly([[x - .22, y + .02], [x + .22, y + .02], [x + .25, y + .38], [x - .25, y + .38]], ic);
  }
}
function draw(cx, by, opts) {
  opts = opts || {};
  const A = resolve(opts);
  const RO = ROLE[A.role];
  const PS = Object.assign({}, POSE[A.pose]);
  if (A.pose === 'hold' && (A.item === 'balloon' || A.item === 'flag')) { PS.armF = [160, 172]; PS.armB = [-9, -4]; }
  if (A.pose === 'hold' && A.item === 'bag') { PS.armF = [8, 3]; PS.armB = [-9, -4]; }
  const H = +(opts.height || 100), h = H / RO.heads, f = A.facing;
  const ow = Math.max(1.1, Math.min(2.3, h * .075));
  const side = !!PS.side, lean = PS.lean || 0;
  const { cy, R, T, B, shY, hipY, hipX: hx0, legW, armW } = RO;
  const hipX = side ? hx0 * .6 : hx0;
  const sw = side ? RO.sw * .9 : RO.sw;
  const LN = (x, y) => [x + lean * (hipY - y), y];
  const leg = (hip, a) => {
    const k = [hip[0] + RO.thigh * Math.sin(rad(a[0])), hip[1] + RO.thigh * Math.cos(rad(a[0]))];
    const an = [k[0] + RO.shin * Math.sin(rad(a[1])), k[1] + RO.shin * Math.cos(rad(a[1]))];
    return { hip, k, an, a2: a[1] };
  };
  const legB = leg([-hipX, hipY], PS.legB), legF = leg([hipX, hipY], PS.legF);
  const shoeRx = legW * (RO.kid ? .66 : .74), shoeRy = legW * (RO.kid ? .36 : .34);
  const shoe = (L, outward) => {
    if (!side) return { x: L.an[0] + outward * .025, y: L.an[1] + .06, rot: 0, bot: L.an[1] + .06 + shoeRy };
    const t = rad(L.a2), d = [Math.sin(t), Math.cos(t)], toe = [Math.cos(t), -Math.sin(t)];
    const x = L.an[0] + toe[0] * shoeRx * .45 + d[0] * .05, y = L.an[1] + toe[1] * shoeRx * .45 + d[1] * .05;
    const rot = Math.atan2(toe[1], toe[0]) * 180 / Math.PI;
    const ext = Math.sqrt(Math.pow(shoeRx * Math.sin(rad(rot)), 2) + Math.pow(shoeRy * Math.cos(rad(rot)), 2));
    return { x, y, rot, bot: y + ext };
  };
  const shB = shoe(legB, -1), shF = shoe(legF, 1);
  const footY = Math.max(shB.bot, shF.bot);
  const C = canvas(cx, by, h, f, footY, ow);
  const sk = A.skin, skLine = mix(sk, '#8a4a2a', .45);
  C.section('ground');
  C.ellipse((legB.an[0] + legF.an[0]) / 2, footY, Math.max(.5, Math.abs(legF.an[0] - legB.an[0]) / 2 + .35), .09, '#000', { stroke: false, opacity: .08 });
  if (PS.seat && opts.seat !== false) {
    const sy = hipY + legW * .5, sx0 = -.45, sx1 = .5;
    C.limb([[sx0 + .08, sy], [sx0 + .12, footY]], .09, '#b87d4b');
    C.limb([[sx1 - .08, sy], [sx1 - .12, footY]], .09, '#b87d4b');
    C.poly([[sx0, sy], [sx1, sy], [sx1, sy + .13], [sx0, sy + .13]], '#e0b088');
  }
  const head = LN(0, cy), hxp = head[0], hyp = head[1];
  const HS = hairShapes(A, RO, A.back);
  C.section('hairback');
  if (!A.back) drawShapes(C, HS.back, hxp, hyp);
  const shJ = (s) => { const p = LN(s * (sw - .11), shY + .13); return p; };
  const arm = (s, a) => {
    const sp = shJ(s), e = [sp[0] + RO.up * Math.sin(rad(a[0])), sp[1] + RO.up * Math.cos(rad(a[0]))];
    const w = [e[0] + RO.fore * Math.sin(rad(a[1])), e[1] + RO.fore * Math.cos(rad(a[1]))];
    return { sp, e, w, a2: a[1] };
  };
  const aB = arm(-1, PS.armB), aF = arm(1, PS.armF);
  const drawArm = (a) => {
    const pts = [a.sp, a.e, a.w];
    if (A.sleeve === 'long' || A.top === 'cardigan') {
      C.limb(pts, armW * 1.12, A.top === 'cardigan' ? A.topColor : A.topColor);
    } else {
      C.limb(pts, armW, sk);
      const t = .42, m = [a.sp[0] + (a.e[0] - a.sp[0]) * t, a.sp[1] + (a.e[1] - a.sp[1]) * t];
      C.limb([a.sp, m], armW * 1.38, A.top === 'dress' ? A.topColor : A.topColor);
    }
  };
  const drawHand = (a, open) => {
    const t = rad(a.a2), d = [Math.sin(t), Math.cos(t)];
    const hr = RO.hand * (open ? 1.15 : 1);
    const x = a.w[0] + d[0] * hr * .55, y = a.w[1] + d[1] * hr * .55;
    const rot = -a.a2;
    if (open) C.ellipse(x - d[1] * hr * .7 * -1, y + d[0] * hr * .7 * -1, hr * .35, hr * .55, sk, { rot: rot + 35 });
    C.ellipse(x, y, hr * .9, hr * 1.12, sk, { rot });
  };
  const noArms = !!opts.noArms;
  C.section('arms');
  if (side && !noArms) { drawArm(aB); drawHand(aB); }
  C.section('legs');
  const hw = hipX + legW / 2 + (RO.sex === 'f' && !RO.kid ? .07 : .04);
  const pantsLike = A.bottom === 'pants' || A.bottom === 'shorts';
  if (pantsLike) C.path([['M', -hw, hipY - .22], ['L', hw, hipY - .22], ['L', hw + .01, hipY + .06], ['Q', hipX * .4, hipY + .2, 0, hipY + .2], ['Q', -hipX * .4, hipY + .2, -hw - .01, hipY + .06], ['Z']], A.botColor);
  [legB, legF].forEach((L) => {
    const pts = [L.hip, L.k, L.an];
    const along = (t) => t <= .5 ? [L.hip[0] + (L.k[0] - L.hip[0]) * t * 2, L.hip[1] + (L.k[1] - L.hip[1]) * t * 2] : [L.k[0] + (L.an[0] - L.k[0]) * (t - .5) * 2, L.k[1] + (L.an[1] - L.k[1]) * (t - .5) * 2];
    if (A.bottom === 'pants') C.limb(pts, legW * 1.05, A.botColor);
    else {
      C.limb(pts, legW * .92, sk);
      if (A.sock && RO.kid) C.limb([along(.86), L.an], legW * .96, A.sock);
      if (A.bottom === 'shorts') C.limb([L.hip, along(.3)], legW * 1.25, A.botColor);
    }
  });
  [[shB, legB], [shF, legF]].forEach(([s]) => C.ellipse(s.x, s.y, shoeRx, shoeRy, A.shoes, { rot: s.rot }));
  const skirtTop = hipY - .28;
  if (A.bottom === 'skirt' || A.bottom === 'longskirt' || A.top === 'dress') {
    const len = A.bottom === 'longskirt' ? RO.thigh + RO.shin * .7 : (RO.kid ? .62 : RO.thigh * .85);
    const bot = hipY + len - (side ? .05 : 0), top = A.top === 'dress' ? RO.waist : skirtTop;
    const wTop = hw - .02, wBot = hw + .1 + len * .22;
    const sc = A.top === 'dress' ? A.topColor : A.botColor;
    if (PS.seat) {
      const kx = Math.max(legF.k[0], legB.k[0]) + legW * .55, ky = hipY - legW * .6;
      const drop = A.bottom === 'longskirt' ? RO.shin * .75 : (RO.kid ? .08 : .2);
      C.path([['M', -wTop, top], ['L', wTop, top], ['Q', kx * .6, ky - .05, kx, ky], ['L', kx + .06, hipY + legW * .5 + drop], ['Q', kx * .5, hipY + legW * .7 + drop, -hw - .06, hipY + .3], ['Z']], sc);
    } else C.path([['M', -wTop, top], ['L', wTop, top], ['L', wBot, bot - .04], ['Q', 0, bot + .06, -wBot, bot - .04], ['Z']], sc);
  }
  C.section('body');
  const nw = RO.neck;
  C.poly([LN(-nw, cy + .3), LN(nw, cy + .3), LN(nw, shY + .08), LN(-nw, shY + .08)], sk);
  const ww = RO.sex === 'f' && !RO.kid ? sw * .74 : sw * .88;
  const hem = A.top === 'dress' ? RO.waist + .06 : hipY + (pantsLike ? .08 : .04);
  const hwT = A.top === 'dress' ? ww : Math.max(hw + .02, RO.sex === 'm' ? sw * .7 : 0);
  const top = shY;
  const tp = [['M', ...LN(-nw - .05, top)], ['L', ...LN(nw + .05, top)], ['C', ...LN(sw - .14, top), ...LN(sw, top + .02), ...LN(sw + .01, top + .2)],
    ['L', ...LN(ww, RO.waist)], ['L', ...LN(hwT, hem)], ['Q', ...LN(0, hem + .04), ...LN(-hwT, hem)], ['L', ...LN(-ww, RO.waist)],
    ['L', ...LN(-sw - .01, top + .2)], ['C', ...LN(-sw, top + .02), ...LN(-sw + .14, top), ...LN(-nw - .05, top)], ['Z']];
  C.path(tp, A.topColor);
  if (!A.back) {
    if (A.top === 'collar') {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['L', ...LN(0, top + .2)], ['L', ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      const fl = mix(A.topColor, '#ffffff', .55);
      C.poly([LN(-nw - .06, top - .03), LN(-.015, top + .2), LN(-nw - .15, top + .13)], fl, { sw: ow * .8 });
      C.poly([LN(nw + .06, top - .03), LN(.015, top + .2), LN(nw + .15, top + .13)], fl, { sw: ow * .8 });
      C.line([LN(0, top + .22), LN(0, hem - .05)].map((p) => p), ow * .6, mix(A.topColor, INK, .45));
    } else if (A.top === 'cardigan') {
      C.path([['M', ...LN(-nw - .06, top - .005)], ['L', ...LN(0, top + .42)], ['L', ...LN(nw + .06, top - .005)], ['Z']], '#ffffff', { sw: ow * .8 });
      C.path([['M', ...LN(-nw - .01, top - .005)], ['Q', ...LN(0, top + .12), ...LN(nw + .01, top - .005)], ['Z']], sk, { stroke: false });
      C.line([LN(0, top + .42), LN(0, hem)], ow * .8);
      [.55, .8, 1.05].forEach((t) => { const p = LN(.06, top + t); if (p[1] < hem - .05) C.ellipse(p[0], p[1], .035, .035, mix(A.topColor, INK, .5), { stroke: false }); });
    } else {
      C.path([['M', ...LN(-nw - .03, top - .005)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top - .005)], ['Z']], sk, { stroke: false });
      C.path([['M', ...LN(-nw - .03, top)], ['Q', ...LN(0, top + .15), ...LN(nw + .03, top)]], 'none', { sw: ow * .85 });
    }
    if (A.top === 'dress') C.line([LN(-ww + .02, RO.waist), LN(ww - .02, RO.waist)], ow * .7, mix(A.topColor, INK, .35));
    if (A.bag) {
      C.limb([LN(-(sw - .2), top + .02), LN(-(sw - .22), top + .62)], .07, A.bagColor);
      C.limb([LN(sw - .2, top + .02), LN(sw - .22, top + .62)], .07, A.bagColor);
    }
  } else {
    if (A.bag) {
      const p0 = LN(-sw * .72, top + .16), p1 = LN(sw * .72, hipY - .12);
      C.path([['M', p0[0] + .1, p0[1]], ['L', p1[0] - .1, p0[1]], ['Q', p1[0], p0[1], p1[0], p0[1] + .1], ['L', p1[0], p1[1] - .08], ['Q', p1[0], p1[1], p1[0] - .1, p1[1]],
        ['L', p0[0] + .1, p1[1]], ['Q', p0[0], p1[1], p0[0], p1[1] - .08], ['L', p0[0], p0[1] + .1], ['Q', p0[0], p0[1], p0[0] + .1, p0[1]], ['Z']], A.bagColor);
      const q0 = LN(-sw * .45, (top + hipY) / 2 + .12), q1 = LN(sw * .45, hipY - .22);
      C.poly([[q0[0], q0[1]], [q1[0], q0[1]], [q1[0], q1[1]], [q0[0], q1[1]]], mix(A.bagColor, '#ffffff', .3), { sw: ow * .8 });
    }
  }
  C.section('arms');
  const fronts = side ? [aF] : [aB, aF];
  if (!noArms) fronts.forEach(drawArm);
  if (A.item) {
    if (A.item === 'balloon' || A.item === 'flag') drawItem(C, A, A.item, aF.w[0], aF.w[1] - .02, 1);
    else if (A.item === 'bag') drawItem(C, A, 'bag', aF.w[0] + .02, aF.w[1] + .06, 1);
    else { const mx = (aB.w[0] + aF.w[0]) / 2, my = (aB.w[1] + aF.w[1]) / 2; drawItem(C, A, A.item, mx, my + .02, RO.kid ? 1 : 1.1); }
  }
  if (!noArms) fronts.forEach((a) => drawHand(a, PS.open && a === aF));
  C.section('head');
  const ear = (s) => C.ellipse(hxp + s * (R - .015), hyp + .07, .075, .105, sk);
  if (side && !A.back) ear(-1); else { ear(-1); ear(1); }
  const face = [];
  for (let i = 0; i < 24; i++) {
    const a = i / 24 * Math.PI * 2, s = Math.sin(a);
    const x = R * Math.cos(a) * (s > 0 ? 1 - RO.chin * s * s : 1), y = s > 0 ? B * s : T * s;
    face.push([hxp + x, hyp + y]);
  }
  C.blob(face, sk);
  if (A.back) {
    drawShapes(C, HS.front, hxp, hyp);
    if (A.hat) C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.06], [0, -.1], [-R - .07, -.06]]), hxp, hyp), A.hatColor);
  } else {
    const dx = side ? .07 : 0, big = h >= 14;
    const ex = RO.kid ? .155 : .135, ey = RO.kid ? .06 : .05, er = RO.kid ? .048 : .04;
    [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, er, er * 1.25, INK, { stroke: false }));
    if (big) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex + .015, hyp + ey - .02, er * .35, er * .35, '#ffffff', { stroke: false }));
    if (h >= 18) [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * (ex - .07), hyp + ey - .13], ['Q', hxp + dx + s * ex, hyp + ey - .17, hxp + dx + s * (ex + .07), hyp + ey - .12]], 'none', { sw: Math.max(.8, h * .032), stroke: mix(A.hairColor, INK, .3) }));
    if (big) C.path([['M', hxp + dx + .005, hyp + .14], ['Q', hxp + dx + .04, hyp + .2, hxp + dx - .01, hyp + .215]], 'none', { sw: Math.max(.8, h * .028), stroke: skLine });
    C.path([['M', hxp + dx - .075, hyp + .285], ['Q', hxp + dx, hyp + .34, hxp + dx + .075, hyp + .285]], 'none', { sw: Math.max(.9, h * .034), stroke: '#a3463c' });
    if (RO.kid) [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * .25, hyp + .2, .07, .045, '#ff8f8f', { stroke: false, opacity: .3 }));
    if (A.role === 'grandpa' || A.role === 'grandma') [-1, 1].forEach((s) => C.path([['M', hxp + dx + s * .2, hyp + .2], ['Q', hxp + dx + s * .17, hyp + .25, hxp + dx + s * .12, hyp + .3]], 'none', { sw: Math.max(.7, h * .022), stroke: skLine }));
    drawShapes(C, HS.front.filter((s) => !s.late), hxp, hyp);
    drawShapes(C, HS.front.filter((s) => s.late), hxp, hyp);
    if (A.hat) {
      const hc = A.hatColor;
      C.blob(tr(arcPts(0, -.04, R + .07, T + .11, 186, -6, 10).concat([[R + .07, -.1], [R * .4, -.16], [-R * .4, -.16], [-R - .07, -.1]]), hxp, hyp), hc);
      C.ellipse(hxp + (side ? .2 : 0), hyp - .15, side ? R * .8 : R * .92, .075, mix(hc, INK, .25));
      C.ellipse(hxp, hyp - T - .1, .05, .04, mix(hc, INK, .25), { stroke: false });
    }
    if (A.glasses && h >= 10) {
      const gr = RO.kid ? .11 : .1;
      [-1, 1].forEach((s) => C.ellipse(hxp + dx + s * ex, hyp + ey, gr, gr * .85, 'none', { sw: Math.max(.9, h * .03) }));
      C.line([[hxp + dx - ex + gr, hyp + ey], [hxp + dx + ex - gr, hyp + ey]], Math.max(.9, h * .03));
    }
  }
  const part = opts.part || 'full';
  const allow = { full: null, bust: { hairback: 1, body: 1, arms: 1, head: 1 }, head: { hairback: 1, head: 1 } }[part];
  let cur = 'ground', body = '';
  C.out.forEach((e) => { if (e.charCodeAt(0) === 1) { cur = e.slice(1); return; } if (!allow || allow[cur]) body += e; });
  let box = C.box;
  if (allow) {
    box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    Object.keys(allow).forEach((k) => { const b = C.boxes[k]; if (b) { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); } });
  }
  return { svg: `<g class="person" data-role="${A.role}" data-pose="${A.pose}">${body}</g>`, box, attrs: A, height: H,
    joints: { shoulderF: [C.X(aF.sp[0]), C.Y(aF.sp[1])], shoulderB: [C.X(aB.sp[0]), C.Y(aB.sp[1])], handF: [C.X(aF.w[0]), C.Y(aF.w[1])], handB: [C.X(aB.w[0]), C.Y(aB.w[1])],
      head: [C.X(hxp), C.Y(hyp)], armWidth: armW * h, outline: ow } };
}
function person(cx, by, opts) { return draw(cx, by, opts).svg; }
function head(cx, cy, opts) {
  opts = opts || {};
  const A = resolve(opts), RO = ROLE[A.role];
  const o = Object.assign({ part: 'head' }, opts, { height: (opts.size || 36) / (RO.T + RO.B) * RO.heads });
  const d0 = draw(0, 0, o);
  return draw(cx - d0.joints.head[0], cy - d0.joints.head[1], o).svg;
}
function describe(opts) {
  const A = resolve(opts);
  return { role: A.role, pose: A.pose, hair: A.hair, top: A.top, bottom: A.bottom, glasses: A.glasses, bag: A.bag, item: A.item, back: A.back };
}
function heightFor(role, childPx) { return childPx * (REL[ROLE_KO[role] || role] || 1); }
function label(t, x, y, size) {
  if (typeof FIGSTYLE !== 'undefined' && FIGSTYLE.text) return FIGSTYLE.text(String(t), x, y, { fontSize: size });
  const e = String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  return `<text x="${fmt(x)}" y="${fmt(y)}" font-size="${size}" text-anchor="middle" dominant-baseline="central" fill="#000000" font-family="'Malgun Gothic', sans-serif">${e}</text>`;
}
function row(list, o) {
  o = o || {};
  const n = typeof list === 'number' ? list : list.length;
  const H0 = o.height || 90, roles = o.roles;
  const items = [];
  let prev = [];
  for (let i = 0; i < n; i++) {
    const base = typeof list === 'number' ? {} : (list[i] || {});
    let it, A;
    for (let t = 0; t < 12; t++) {
      it = Object.assign({ seed: 'r' + (o.seed == null ? 1 : o.seed) + '-' + i + '-' + t }, o.pose ? { pose: o.pose } : {}, o.facing != null ? { facing: o.facing } : {},
        roles ? { role: roles[i % roles.length] } : {}, o.item ? { item: o.item } : {}, o.labels && o.labels[i] != null ? { name: o.labels[i] } : {}, base);
      A = resolve(it);
      if (base.seed != null) break;
      if (!prev.some((p) => p.hair === A.hair || p.topColor === A.topColor) && !(prev[0] && prev[0].role === A.role && t < 4 && !roles)) break;
    }
    items.push(it); prev = [A].concat(prev).slice(0, 2);
  }
  const relH = (it) => it.height || H0 * (o.sameHeight ? 1 : (REL[ROLE_KO[it.role] || it.role] || 1));
  const measure = (k) => items.map((it) => { const d = draw(0, 0, Object.assign({}, it, { height: relH(it) * k })); return d.box; });
  let k = 1, B = measure(1);
  const wsum = (bx) => bx.reduce((s, b) => s + (b.x1 - b.x0), 0);
  const avail = o.x1 != null && o.x0 != null ? o.x1 - o.x0 : Infinity;
  const fsL = o.labelSize || Math.max(12, Math.min(18, H0 * .2));
  const labelGap = (bx) => {
    if (!o.labels) return 0;
    let g = 0;
    for (let i = 0; i + 1 < n; i++) {
      const need = (String(o.labels[i] || '').length + String(o.labels[i + 1] || '').length) * fsL * .5 + fsL * .4;
      g = Math.max(g, need - ((bx[i].x1 - bx[i].x0) + (bx[i + 1].x1 - bx[i + 1].x0)) / 2);
    }
    return g;
  };
  let gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B));
  let total = wsum(B) + gap0 * (n - 1);
  for (let it = 0; it < 3 && total > avail; it++) {
    k *= (avail - gap0 * (n - 1)) / wsum(B); B = measure(k);
    gap0 = Math.max(o.gap != null ? o.gap : H0 * .06, labelGap(B)); total = wsum(B) + gap0 * (n - 1);
  }
  let gap = gap0;
  if (isFinite(avail) && total < avail && n > 1 && o.spread !== false) {
    const extra = Math.min((avail - total) / (n - 1), (o.maxGap != null ? o.maxGap : H0 * .45) - gap0);
    if (extra > 0) { gap += extra; total += extra * (n - 1); }
  }
  let x = isFinite(avail) ? o.x0 + (o.align === 'left' ? 0 : (avail - total) / 2) : (o.x0 || 0);
  const by = o.by || 0, xs = [], boxes = [];
  let out = '';
  items.forEach((it, i) => {
    const cxp = x - B[i].x0;
    const d = draw(cxp, by, Object.assign({}, it, { height: relH(it) * k }));
    out += d.svg; xs.push(cxp); boxes.push(d.box);
    x += (B[i].x1 - B[i].x0) + gap;
  });
  if (o.labels) {
    const fs = fsL;
    const top = Math.min.apply(null, boxes.map((b) => b.y0));
    o.labels.forEach((t, i) => { if (t != null && t !== '' && i < n) out += label(t, xs[i], o.labelPos === 'above' ? top - fs * .75 : by + fs * .95, fs); });
  }
  return { svg: out, xs, height: H0 * k, scale: k, boxes, width: total, gap };
}
function wrap(inner, box, pad) {
  const x0 = box.x0 - pad, y0 = box.y0 - pad, w = box.x1 - box.x0 + 2 * pad, hh = box.y1 - box.y0 + 2 * pad;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(x0)} ${fmt(y0)} ${fmt(w)} ${fmt(hh)}" width="${fmt(w)}" height="${fmt(hh)}"><rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(hh)}" fill="#ffffff"/>${inner}</svg>`;
}
function svg(opts, o) {
  o = o || {};
  const d = draw(0, 0, Object.assign({}, opts, { height: o.height || opts.height || 160 }));
  return wrap(d.svg, d.box, o.pad != null ? o.pad : 8);
}
function queueScene(o) {
  o = o || {};
  const H = o.height || 100, n = o.count || 5;
  const r = row(n, Object.assign({}, o, { by: 0, x0: 0 }));
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  r.boxes.forEach((b) => { box.x0 = Math.min(box.x0, b.x0); box.y0 = Math.min(box.y0, b.y0); box.x1 = Math.max(box.x1, b.x1); box.y1 = Math.max(box.y1, b.y1); });
  if (o.labels) box.y1 = Math.max(box.y1, H * .45);
  let bg = '';
  if (o.ground) bg = `<rect x="${fmt(box.x0 - 14)}" y="${fmt(-H * .08)}" width="${fmt(box.x1 - box.x0 + 28)}" height="${fmt(H * .2)}" rx="8" fill="#a6e3a1"/>`;
  return wrap(bg + r.svg, box, 12);
}
function hand(x, y, o) {
  o = o || {};
  const sz = o.size || 14, sk = o.skin || SKINS[1], ow = o.sw || Math.max(1.1, Math.min(2.2, sz * .07)), a = o.angle || 0;
  const tf = (px, py) => { const c = Math.cos(rad(a)), s = Math.sin(rad(a)); return [x + px * c - py * s, y + px * s + py * c]; };
  const P = (px, py) => { const p = tf(px, py); return fmt(p[0]) + ',' + fmt(p[1]); };
  const finger = (p0, p1, w) => `<polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${P(...p0)} ${P(...p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const palm = (w, hgt) => `<path d="M${P(-w / 2, -hgt * .55)} Q${P(-w / 2, -hgt * .78)} ${P(-w * .2, -hgt * .78)} L${P(w * .25, -hgt * .78)} Q${P(w / 2, -hgt * .78)} ${P(w / 2, -hgt * .5)} L${P(w * .42, hgt * .05)} Q${P(w * .35, hgt * .25)} ${P(0, hgt * .25)} Q${P(-w * .38, hgt * .25)} ${P(-w * .45, hgt * .02)} Z" fill="${sk}" stroke="${INK}" stroke-width="${fmt(ow)}" stroke-linejoin="round"/>`;
  const fw = sz * .2, W = sz, Hh = sz * .95;
  let s = '';
  if (o.fingers != null) {
    const up = Math.max(0, Math.min(5, Math.round(o.fingers)));
    const open = new Set([1, 2, 3, 4, 0].slice(0, up));
    const fx = [0, -W * .3, -W * .1, W * .1, W * .3], fl = [0, .95, 1.05, .95, .78];
    for (let i = 1; i < 5; i++) {
      const base = [fx[i], -Hh * .6];
      s += finger(base, open.has(i) ? [fx[i] * 1.08, -Hh * .6 - sz * fl[i] * .72] : [fx[i], -Hh * .72], fw);
    }
    s += palm(W, Hh);
    if (open.has(0)) s += finger([-W * .38, -Hh * .05], [-W * .78, -Hh * .45], fw * 1.05);
    else s += finger([-W * .36, -Hh * .02], [W * .05, -Hh * .3], fw * 1.05);
    return s;
  }
  for (let i = 1; i < 5; i++) s += finger([(-W * .3 + (i - 1) * W * .2), -Hh * .55], [(-W * .3 + (i - 1) * W * .2) * 1.05, -Hh * .55 - sz * .32], fw);
  s += palm(W, Hh * .9);
  s += finger([-W * .38, -Hh * .1], [-W * .62, -Hh * .45], fw * 1.05);
  return s;
}
function reachArm(p0, p1, o) {
  o = o || {};
  const w = o.width || 16, ow = o.sw || 2, sl = color(o.sleeve, '#4d94f0'), sk = o.skin || SKINS[1];
  const pp = (a, b) => `${fmt(a[0])},${fmt(a[1])} ${fmt(b[0])},${fmt(b[1])}`;
  const m = [p0[0] + (p1[0] - p0[0]) * (o.sleeveRatio || .78), p0[1] + (p1[1] - p0[1]) * (o.sleeveRatio || .78)];
  let s = `<polyline points="${pp(p0, p1)}" fill="none" stroke="${INK}" stroke-width="${fmt(w * .8 + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, p1)}" fill="none" stroke="${sk}" stroke-width="${fmt(w * .8)}" stroke-linecap="round"/>`;
  s += `<polyline points="${pp(p0, m)}" fill="none" stroke="${INK}" stroke-width="${fmt(w + 2 * ow)}" stroke-linecap="round"/><polyline points="${pp(p0, m)}" fill="none" stroke="${sl}" stroke-width="${fmt(w)}" stroke-linecap="round"/>`;
  const ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180 / Math.PI;
  s += hand(p1[0], p1[1], { size: w * 1.1, skin: sk, sw: ow, angle: ang + 90 });
  return s;
}
return { VERSION: '1128', INK, SKINS, HAIRS, POSES, ITEMS, ROLES: Object.keys(ROLE), REL, draw, person, head, describe, row, svg, queueScene, hand, reachArm, heightFor, label, resolve };
})();
if (typeof module === 'object' && module && /people\.js$/.test(module.filename || '')) module.exports = PEOPLE;
FIGSTYLE.declutterOn = true;
(function (root) {
  'use strict';
  var DEG = Math.PI / 180;
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function getTheme(input) {
    var mode = input && input.theme === 'color' ? 'color' : 'bw';
    if (mode === 'color') {
      return {
        mode: 'color',
        bg: '#ffffff',
        stroke: '#0f172a',
        muted: '#475569',
        dim: '#0369a1',
        arc: '#2563eb',
        accent: '#dc2626',
        fillA: 'rgba(186, 230, 253, 0.55)',
        fillB: 'rgba(254, 205, 211, 0.55)',
        fillC: 'rgba(187, 247, 208, 0.50)',
        fillPlane: 'rgba(186, 230, 253, 0.38)',
        text: '#0f172a',
        halo: '#ffffff'
      };
    }
    return {
      mode: 'bw',
      bg: '#ffffff',
      stroke: '#111827',
      muted: '#4b5563',
      dim: '#374151',
      arc: '#1f2937',
      accent: '#111827',
      fillA: 'rgba(229, 231, 235, 0.55)',
      fillB: 'rgba(209, 213, 219, 0.55)',
      fillC: 'rgba(243, 244, 246, 0.65)',
      fillPlane: 'rgba(243, 244, 246, 0.45)',
      text: '#111827',
      halo: '#ffffff'
    };
  }
  function polar(cx, cy, r, deg) {
    var rad = deg * DEG;
    return {
      x: +(cx + r * Math.cos(rad)).toFixed(2),
      y: +(cy - r * Math.sin(rad)).toFixed(2)
    };
  }
  function normAngle(deg) {
    var a = deg % 360;
    return a < 0 ? a + 360 : a;
  }
  function angleDiffCCW(a1, a2) {
    var d = normAngle(a2 - a1);
    return d === 0 ? 360 : d;
  }
  function distPtToSeg(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len2 = dx * dx + dy * dy;
    if (len2 < 1e-6) return Math.hypot(px - x1, py - y1);
    var t = ((px - x1) * dx + (py - y1) * dy) / len2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }
  function textHaloStyle(t) {
    return 'paint-order:stroke;stroke:' + t.halo + ';stroke-width:3.5px;stroke-linejoin:round;';
  }
  function svgPointLabel(x, y, label, t, opts) {
    if (!label) return '';
    opts = opts || {};
    var fs = opts.fontSize || 13;
    var italic = opts.italic !== false ? 'font-style="italic"' : '';
    var anchor = opts.anchor || 'middle';
    var baseline = opts.baseline || 'central';
    var fill = opts.fill || t.text;
    return (
      '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" ' +
      'font-family="\'Times New Roman\', Georgia, serif" ' + italic + ' ' +
      'font-size="' + fs + '" fill="' + fill + '" text-anchor="' + anchor + '" ' +
      'dominant-baseline="' + baseline + '" style="' + textHaloStyle(t) + '">' +
      esc(label) + '</text>'
    );
  }
  function svgMathLabel(x, y, label, t, opts) {
    if (label == null || label === '') return '';
    opts = opts || {};
    var fs = opts.fontSize || 11.5;
    var fill = opts.fill || t.text;
    var anchor = opts.anchor || 'middle';
    var baseline = opts.baseline || 'central';
    return (
      '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" ' +
      'font-family="\'Times New Roman\', Georgia, serif" ' +
      'font-size="' + fs + '" fill="' + fill + '" text-anchor="' + anchor + '" ' +
      'dominant-baseline="' + baseline + '" style="' + textHaloStyle(t) + '">' +
      esc(label) + '</text>'
    );
  }
  function svgDot(x, y, t, r) {
    return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (r || 2.6) + '" fill="' + t.stroke + '" />';
  }
  function svgLine(x1, y1, x2, y2, t, opts) {
    opts = opts || {};
    var sw = opts.strokeWidth || 1.7;
    var color = opts.stroke || t.stroke;
    var dash = opts.dashed ? ' stroke-dasharray="' + (opts.dashPattern || '4,3') + '"' : '';
    var cap = ' stroke-linecap="round"';
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color + '" stroke-width="' + sw + '"' + dash + cap + ' />';
  }
  function svgArrowHead(x, y, dirDeg, t, size, color) {
    size = size || 5.5;
    var p1 = polar(x, y, size, dirDeg + 150);
    var p2 = polar(x, y, size, dirDeg - 150);
    return '<polygon points="' + x.toFixed(1) + ',' + y.toFixed(1) + ' ' + p1.x + ',' + p1.y + ' ' + p2.x + ',' + p2.y + '" fill="' + (color || t.stroke) + '" />';
  }
  function svgRightAngle(vx, vy, deg1, deg2, t, size) {
    size = size || 10;
    var diff = angleDiffCCW(deg1, deg2);
    if (diff > 180) {
      var tmp = deg1;
      deg1 = deg2;
      deg2 = tmp;
    }
    var p1 = polar(vx, vy, size, deg1);
    var p2 = polar(vx, vy, size, deg2);
    var pc = { x: p1.x + p2.x - vx, y: p1.y + p2.y - vy };
    return (
      '<polyline points="' + p1.x + ',' + p1.y + ' ' + pc.x.toFixed(2) + ',' + pc.y.toFixed(2) + ' ' + p2.x + ',' + p2.y + '" ' +
      'fill="none" stroke="' + t.stroke + '" stroke-width="1.25" />'
    );
  }
  function drawAngleSector(vx, vy, fromDeg, toDeg, label, t, opts) {
    opts = opts || {};
    var sweep = angleDiffCCW(fromDeg, toDeg);
    if (opts.reflex) {
    } else if (sweep > 180 && !opts.allowReflex) {
      var tmp = fromDeg;
      fromDeg = toDeg;
      toDeg = tmp;
      sweep = 360 - sweep;
    }
    if (opts.rightAngle) {
      return svgRightAngle(vx, vy, fromDeg, toDeg, t, opts.size || 10);
    }
    var r = opts.arcRadius || (sweep < 35 ? 19 : 15);
    var pStart = polar(vx, vy, r, fromDeg);
    var pEnd = polar(vx, vy, r, fromDeg + sweep);
    var largeArc = sweep > 180 ? 1 : 0;
    var arcColor = opts.accent ? t.accent : t.arc;
    var fillPart = '';
    if (opts.shaded) {
      fillPart =
        '<path d="M ' + vx.toFixed(1) + ' ' + vy.toFixed(1) + ' L ' + pStart.x + ' ' + pStart.y +
        ' A ' + r + ' ' + r + ' 0 ' + largeArc + ' 0 ' + pEnd.x + ' ' + pEnd.y + ' Z" ' +
        'fill="' + (t.mode === 'color' ? 'rgba(37,99,235,0.16)' : 'rgba(17,24,39,0.12)') + '" />';
    }
    var arcPath =
      '<path d="M ' + pStart.x + ' ' + pStart.y + ' A ' + r + ' ' + r + ' 0 ' + largeArc + ' 0 ' + pEnd.x + ' ' + pEnd.y + '" ' +
      'fill="none" stroke="' + arcColor + '" stroke-width="1.3" />';
    if (opts.doubleArc) {
      var r2 = r + 3.5;
      var s2 = polar(vx, vy, r2, fromDeg);
      var e2 = polar(vx, vy, r2, fromDeg + sweep);
      arcPath +=
        '<path d="M ' + s2.x + ' ' + s2.y + ' A ' + r2 + ' ' + r2 + ' 0 ' + largeArc + ' 0 ' + e2.x + ' ' + e2.y + '" ' +
        'fill="none" stroke="' + arcColor + '" stroke-width="1.15" />';
    }
    if (opts.marker === 'dot' || opts.marker === 'ring') {
      var midMarker = polar(vx, vy, r - 4, fromDeg + sweep / 2);
      if (opts.marker === 'dot') {
        arcPath += '<circle cx="' + midMarker.x + '" cy="' + midMarker.y + '" r="2.2" fill="' + arcColor + '" />';
      } else {
        arcPath += '<circle cx="' + midMarker.x + '" cy="' + midMarker.y + '" r="2.5" fill="#ffffff" stroke="' + arcColor + '" stroke-width="1.2" />';
      }
    }
    var labelSvg = '';
    if (label != null && label !== '') {
      var midDeg = fromDeg + sweep / 2;
      var str = String(label);
      var estW = str.length * 6.2;
      var labelR = opts.labelRadius || (r + 12.5);
      var chord = 2 * labelR * Math.sin((Math.min(sweep, 160) * DEG) / 2);
      var needsArrow = !!opts.forceArrow || (sweep < 28 && str.length >= 2) || (chord < estW * 0.85 && sweep < 55);
      if (!needsArrow) {
        var lp = polar(vx, vy, labelR, midDeg);
        labelSvg = svgMathLabel(lp.x, lp.y, str, t, { fontSize: opts.fontSize || 11.5, fill: opts.accent ? t.accent : t.text });
      } else {
        var dirOffset = opts.arrowSide === 'ccw' ? 22 : opts.arrowSide === 'cw' ? -22 : (sweep < 25 ? 24 : 0);
        var outDeg = midDeg + dirOffset;
        var outR = opts.arrowRadius || (r + 28);
        var textPt = polar(vx, vy, outR, outDeg);
        var arcTarget = polar(vx, vy, r + 2, midDeg);
        var ctrl = polar(vx, vy, (r + outR) / 2, (midDeg + outDeg) / 2);
        var arrowDir = Math.atan2(-(arcTarget.y - ctrl.y), arcTarget.x - ctrl.x) / DEG;
        labelSvg +=
          '<path d="M ' + textPt.x + ' ' + textPt.y + ' Q ' + ctrl.x + ' ' + ctrl.y + ' ' + arcTarget.x + ' ' + arcTarget.y + '" ' +
          'fill="none" stroke="' + t.muted + '" stroke-width="0.95" />' +
          svgArrowHead(arcTarget.x, arcTarget.y, arrowDir, t, 4.2, t.muted);
        var textAnchor = Math.cos(outDeg * DEG) > 0.25 ? 'start' : Math.cos(outDeg * DEG) < -0.25 ? 'end' : 'middle';
        var labelPos = polar(vx, vy, outR + 6, outDeg);
        labelSvg += svgMathLabel(labelPos.x, labelPos.y, str, t, {
          fontSize: opts.fontSize || 11.5,
          anchor: textAnchor,
          fill: opts.accent ? t.accent : t.text
        });
      }
    }
    return fillPart + arcPath + labelSvg;
  }
  function drawDimensionArc(x1, y1, x2, y2, label, t, opts) {
    opts = opts || {};
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.hypot(dx, dy);
    if (len < 1) return '';
    var side = opts.side === 'bottom' || opts.side === 'right' || opts.side === -1 ? -1 : 1;
    var nx = dy / len;
    var ny = -dx / len;
    if (side === -1) {
      nx = -nx;
      ny = -ny;
    }
    var bulge = opts.bulge != null ? opts.bulge : Math.max(18, Math.min(46, len * 0.24));
    var mx = (x1 + x2) / 2;
    var my = (y1 + y2) / 2;
    var cx = mx + nx * bulge * 1.45;
    var cy = my + ny * bulge * 1.45;
    var peakX = mx + (cx - mx) * 0.5;
    var peakY = my + (cy - my) * 0.5;
    var out =
      '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" ' +
      'fill="none" stroke="' + t.dim + '" stroke-width="1.15" stroke-dasharray="3.5,3" />';
    if (opts.tickCount) {
      var tx = dx / len;
      var ty = dy / len;
      var count = opts.tickCount;
      for (var k = 0; k < count; k++) {
        var off = (k - (count - 1) / 2) * 3.5;
        var bx = peakX + tx * off;
        var by = peakY + ty * off;
        out += svgLine(bx - nx * 4, by - ny * 4, bx + nx * 4, by + ny * 4, t, { stroke: t.dim, strokeWidth: 1.2 });
      }
    }
    if (label) {
      out += svgMathLabel(peakX, peakY, label, t, { fontSize: 11.5, fill: t.dim });
    }
    return out;
  }
  function smartLabelPos(px, py, segments, preferredDeg, dist) {
    dist = dist || 14;
    var candidates = [];
    if (preferredDeg != null) candidates.push(preferredDeg);
    for (var d = 0; d < 360; d += 30) candidates.push(d);
    var best = null;
    var bestScore = -1e9;
    for (var i = 0; i < candidates.length; i++) {
      var deg = candidates[i];
      var pt = polar(px, py, dist, deg);
      var minD = 999;
      for (var s = 0; s < segments.length; s++) {
        var seg = segments[s];
        var dd = distPtToSeg(pt.x, pt.y, seg[0], seg[1], seg[2], seg[3]);
        if (dd < minD) minD = dd;
      }
      var prefBonus = preferredDeg != null && i === 0 ? 1.2 : 0;
      var score = minD + prefBonus;
      if (score > bestScore) {
        bestScore = score;
        best = pt;
      }
    }
    return best || polar(px, py, dist, 90);
  }
  function wrapSvg(body, w, h, t) {
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" style="max-width:100%;height:auto;display:block;">' +
      '<rect x="0" y="0" width="' + w + '" height="' + h + '" fill="' + t.bg + '" />' +
      body +
      '</svg>'
    );
  }
  function renderCollinearSegments(input, t) {
    var w = input.width || 360;
    var h = input.height || 155;
    var points = input.points || [];
    var dims = input.dimensions || [];
    var kind = input.kind || 'segment';
    var tiltDeg = input.tiltDeg || 0;
    var lineLabel = input.lineLabel || '';
    var totalWeight = 0;
    for (var i = 0; i < points.length; i++) {
      if (points[i].pos != null && points[i].pos > totalWeight) totalWeight = points[i].pos;
    }
    if (totalWeight <= 0) totalWeight = Math.max(1, points.length - 1);
    var padX = 52;
    var span = w - padX * 2;
    var cy = Math.round(h * 0.56);
    var rad = tiltDeg * DEG;
    var cosT = Math.cos(rad);
    var sinT = Math.sin(rad);
    function ptCoord(posRatio) {
      var localX = (posRatio - 0.5) * span;
      return {
        x: w / 2 + localX * cosT,
        y: cy - localX * sinT
      };
    }
    var coords = [];
    for (var j = 0; j < points.length; j++) {
      var r = points[j].pos != null ? points[j].pos / totalWeight : (points.length > 1 ? j / (points.length - 1) : 0.5);
      coords.push(ptCoord(r));
    }
    var body = '';
    var leftEnd = ptCoord(-0.14);
    var rightEnd = ptCoord(1.14);
    var firstPt = coords[0] || ptCoord(0);
    var lastPt = coords[coords.length - 1] || ptCoord(1);
    if (kind === 'line') {
      body += svgLine(leftEnd.x, leftEnd.y, rightEnd.x, rightEnd.y, t, { strokeWidth: 1.9 });
    } else if (kind === 'ray_dashed_left') {
      body += svgLine(leftEnd.x, leftEnd.y, firstPt.x, firstPt.y, t, { strokeWidth: 1.5, dashed: true, dashPattern: '4,3' });
      body += svgLine(firstPt.x, firstPt.y, rightEnd.x, rightEnd.y, t, { strokeWidth: 1.9 });
    } else if (kind === 'ray_right') {
      body += svgLine(firstPt.x, firstPt.y, rightEnd.x, rightEnd.y, t, { strokeWidth: 1.9 });
    } else if (kind === 'ray_left') {
      body += svgLine(leftEnd.x, leftEnd.y, lastPt.x, lastPt.y, t, { strokeWidth: 1.9 });
    } else {
      body += svgLine(firstPt.x, firstPt.y, lastPt.x, lastPt.y, t, { strokeWidth: 1.9 });
    }
    if (lineLabel) {
      var lp = input.lineLabelSide === 'left'
        ? { x: leftEnd.x - 10, y: leftEnd.y }
        : { x: rightEnd.x + 10, y: rightEnd.y };
      body += svgPointLabel(lp.x, lp.y, lineLabel, t, { fontSize: 13 });
    }
    var mapByName = {};
    for (var m = 0; m < points.length; m++) {
      mapByName[points[m].label] = coords[m];
    }
    for (var d = 0; d < dims.length; d++) {
      var dim = dims[d];
      var p1 = typeof dim.from === 'number' ? coords[dim.from] : mapByName[dim.from];
      var p2 = typeof dim.to === 'number' ? coords[dim.to] : mapByName[dim.to];
      if (p1 && p2) {
        body += drawDimensionArc(p1.x, p1.y, p2.x, p2.y, dim.label, t, {
          side: dim.side || 'top',
          bulge: dim.bulge,
          tickCount: dim.tickCount
        });
      }
    }
    var labelSide = input.pointLabelSide || 'bottom';
    for (var k = 0; k < points.length; k++) {
      var pt = coords[k];
      body += svgDot(pt.x, pt.y, t, 2.8);
      var offY = labelSide === 'top' ? -15 : 16;
      var nx = -sinT * (labelSide === 'top' ? 1 : -1);
      var ny = -cosT * (labelSide === 'top' ? 1 : -1);
      body += svgPointLabel(pt.x + nx * 15, pt.y + ny * 15, points[k].label, t, { fontSize: 13 });
    }
    return wrapSvg(body, w, h, t);
  }
  function renderRaysOnAngle(input, t) {
    var w = input.width || 330;
    var h = input.height || 205;
    var baseType = input.baseType || 'straight';
    var vx = input.vx || (baseType === 'right' ? 90 : w / 2);
    var vy = input.vy || (baseType === 'right' ? h - 38 : h - 42);
    var rayLen = input.rayLen || 115;
    var rays = input.rays || [];
    var sectors = input.sectors || [];
    var baseLine = input.baseLine || {};
    var body = '';
    var segs = [];
    if (baseType === 'straight') {
      var lx = vx - 132;
      var rx = vx + 132;
      body += svgLine(lx, vy, rx, vy, t, { strokeWidth: 1.9 });
      segs.push([lx, vy, rx, vy]);
      if (baseLine.leftLabel) {
        var lp = { x: vx - 92, y: vy };
        body += svgDot(lp.x, lp.y, t, 2.5);
        body += svgPointLabel(lp.x, lp.y + 15, baseLine.leftLabel, t);
      }
      if (baseLine.rightLabel) {
        var rp = { x: vx + 92, y: vy };
        body += svgDot(rp.x, rp.y, t, 2.5);
        body += svgPointLabel(rp.x, rp.y + 15, baseLine.rightLabel, t);
      }
    } else if (baseType === 'right') {
      var endX = vx + 145;
      var endY = vy - 135;
      body += svgLine(vx, vy, endX, vy, t, { strokeWidth: 1.9 });
      body += svgLine(vx, vy, vx, endY, t, { strokeWidth: 1.9 });
      segs.push([vx, vy, endX, vy], [vx, vy, vx, endY]);
      if (baseLine.rightLabel) body += svgPointLabel(endX + 10, vy, baseLine.rightLabel, t);
      if (baseLine.topLabel) body += svgPointLabel(vx, endY - 12, baseLine.topLabel, t);
    }
    for (var i = 0; i < rays.length; i++) {
      var r = rays[i];
      var len = r.len || rayLen;
      var end = polar(vx, vy, len, r.deg);
      body += svgLine(vx, vy, end.x, end.y, t, { strokeWidth: 1.8 });
      segs.push([vx, vy, end.x, end.y]);
      if (r.label) {
        var ptR = r.pointRadius || (len * 0.72);
        var pDot = polar(vx, vy, ptR, r.deg);
        body += svgDot(pDot.x, pDot.y, t, 2.5);
        var lPos = smartLabelPos(pDot.x, pDot.y, segs, r.labelDeg != null ? r.labelDeg : r.deg + 90, 14);
        body += svgPointLabel(lPos.x, lPos.y, r.label, t);
      }
    }
    for (var j = 0; j < sectors.length; j++) {
      var sec = sectors[j];
      body += drawAngleSector(vx, vy, sec.fromDeg, sec.toDeg, sec.label, t, sec);
    }
    if (baseLine.vertexLabel) {
      body += svgDot(vx, vy, t, 2.5);
      body += svgPointLabel(vx, vy + 16, baseLine.vertexLabel, t);
    }
    return wrapSvg(body, w, h, t);
  }
  function renderIntersectingLines(input, t) {
    var w = input.width || 330;
    var h = input.height || 215;
    var cx = input.cx || w / 2;
    var cy = input.cy || h / 2;
    var lineLen = input.lineLen || 96;
    var lines = input.lines || [];
    var rays = input.rays || [];
    var sectors = input.sectors || [];
    var centerLabel = input.centerLabel || '';
    var fanCenter = input.fanCenter;
    var body = '';
    var segs = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var len = ln.len || lineLen;
      var a1 = polar(cx, cy, len, ln.deg);
      var a2 = polar(cx, cy, len, ln.deg + 180);
      body += svgLine(a1.x, a1.y, a2.x, a2.y, t, { strokeWidth: 1.8 });
      segs.push([a2.x, a2.y, a1.x, a1.y]);
      if (ln.p1) {
        var d1 = polar(cx, cy, ln.p1r || len * 0.72, ln.deg);
        body += svgDot(d1.x, d1.y, t, 2.5);
        var lp1 = smartLabelPos(d1.x, d1.y, segs, ln.p1LabelDeg != null ? ln.p1LabelDeg : ln.deg + 90, 14);
        body += svgPointLabel(lp1.x, lp1.y, ln.p1, t);
      }
      if (ln.p2) {
        var d2 = polar(cx, cy, ln.p2r || len * 0.72, ln.deg + 180);
        body += svgDot(d2.x, d2.y, t, 2.5);
        var lp2 = smartLabelPos(d2.x, d2.y, segs, ln.p2LabelDeg != null ? ln.p2LabelDeg : ln.deg - 90, 14);
        body += svgPointLabel(lp2.x, lp2.y, ln.p2, t);
      }
      if (ln.lineLabel) {
        var llp = polar(cx, cy, len + 12, ln.deg);
        body += svgPointLabel(llp.x, llp.y, ln.lineLabel, t);
      }
    }
    for (var r = 0; r < rays.length; r++) {
      var ry = rays[r];
      var rlen = ry.len || lineLen * 0.9;
      var rEnd = polar(cx, cy, rlen, ry.deg);
      body += svgLine(cx, cy, rEnd.x, rEnd.y, t, { strokeWidth: 1.8 });
      segs.push([cx, cy, rEnd.x, rEnd.y]);
      if (ry.label) {
        var dr = polar(cx, cy, rlen * 0.74, ry.deg);
        body += svgDot(dr.x, dr.y, t, 2.5);
        var lr = smartLabelPos(dr.x, dr.y, segs, ry.labelDeg != null ? ry.labelDeg : ry.deg + 90, 14);
        body += svgPointLabel(lr.x, lr.y, ry.label, t);
      }
      if (ry.endLabel) {
        var elp = polar(cx, cy, rlen + 11, ry.deg);
        body += svgPointLabel(elp.x, elp.y, ry.endLabel, t, { fontSize: 12.5 });
      }
    }
    for (var s = 0; s < sectors.length; s++) {
      var sec = sectors[s];
      body += drawAngleSector(cx, cy, sec.fromDeg, sec.toDeg, sec.label, t, sec);
    }
    if (fanCenter) {
      var fcx = fanCenter.cx;
      var fcy = fanCenter.cy;
      var fRays = fanCenter.rays || [];
      for (var fr = 0; fr < fRays.length; fr++) {
        var fry = fRays[fr];
        var flen = fry.len || 88;
        var fEnd = polar(fcx, fcy, flen, fry.deg);
        body += svgLine(fcx, fcy, fEnd.x, fEnd.y, t, { strokeWidth: 1.65 });
        if (fry.endLabel) {
          var felp = polar(fcx, fcy, flen + 11, fry.deg);
          body += svgPointLabel(felp.x, felp.y, fry.endLabel, t, { fontSize: 12.5 });
        }
      }
      var fSecs = fanCenter.sectors || [];
      for (var fs = 0; fs < fSecs.length; fs++) {
        body += drawAngleSector(fcx, fcy, fSecs[fs].fromDeg, fSecs[fs].toDeg, fSecs[fs].label, t, fSecs[fs]);
      }
      if (fanCenter.label) {
        body += svgDot(fcx, fcy, t, 2.5);
        var fl = polar(fcx, fcy, 15, fanCenter.labelDeg != null ? fanCenter.labelDeg : 180);
        body += svgPointLabel(fl.x, fl.y, fanCenter.label, t);
      }
    }
    if (centerLabel) {
      body += svgDot(cx, cy, t, 2.5);
      var cPos = smartLabelPos(cx, cy, segs, input.centerLabelDeg != null ? input.centerLabelDeg : -90, 15);
      body += svgPointLabel(cPos.x, cPos.y, centerLabel, t);
    }
    return wrapSvg(body, w, h, t);
  }
  function renderClockAngle(input, t) {
    var w = input.width || 240;
    var h = input.height || 240;
    var cx = w / 2;
    var cy = h / 2;
    var R = Math.min(w, h) * 0.41;
    var hour = input.hour != null ? input.hour : 3;
    var minute = input.minute != null ? input.minute : 0;
    var body = '';
    var rimFill = t.mode === 'color' ? '#eff6ff' : '#f3f4f6';
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="' + rimFill + '" stroke="' + t.stroke + '" stroke-width="2" />';
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R - 7) + '" fill="#ffffff" stroke="' + t.stroke + '" stroke-width="1.2" />';
    for (var m = 0; m < 60; m++) {
      var deg = 90 - m * 6;
      var isHour = m % 5 === 0;
      var p1 = polar(cx, cy, R - 7, deg);
      var p2 = polar(cx, cy, R - (isHour ? 15 : 11), deg);
      body += svgLine(p1.x, p1.y, p2.x, p2.y, t, { strokeWidth: isHour ? 1.6 : 0.9, stroke: isHour ? t.stroke : t.muted });
    }
    for (var n = 1; n <= 12; n++) {
      var nDeg = 90 - n * 30;
      var np = polar(cx, cy, R - 25, nDeg);
      body += svgMathLabel(np.x, np.y, String(n), t, { fontSize: 12.5 });
    }
    var minDeg = 90 - minute * 6;
    var hourDeg = 90 - ((hour % 12) * 30 + minute * 0.5);
    if (input.showArc) {
      body += drawAngleSector(cx, cy, hourDeg, minDeg, input.arcLabel || '', t, { arcRadius: 20 });
    }
    var mTip = polar(cx, cy, R - 34, minDeg);
    var mL = polar(cx, cy, 10, minDeg + 90);
    var mR = polar(cx, cy, 10, minDeg - 90);
    var mMid = polar(cx, cy, R - 46, minDeg);
    var mColor = t.mode === 'color' ? '#2563eb' : '#6b7280';
    body += svgLine(cx, cy, mTip.x, mTip.y, t, { strokeWidth: 2.8, stroke: mColor });
    body += svgArrowHead(mTip.x, mTip.y, minDeg, t, 7, mColor);
    var hTip = polar(cx, cy, R * 0.52, hourDeg);
    body += svgLine(cx, cy, hTip.x, hTip.y, t, { strokeWidth: 4.2, stroke: t.stroke });
    body += svgArrowHead(hTip.x, hTip.y, hourDeg, t, 8, t.stroke);
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="4.2" fill="#ffffff" stroke="' + t.stroke + '" stroke-width="1.8" />';
    return wrapSvg(body, w, h, t);
  }
  function renderParallelTransversal(input, t) {
    if (input.panels && input.panels.length > 0) {
      var pw = 175;
      var ph = 112;
      var cols = input.cols || 2;
      var rows = Math.ceil(input.panels.length / cols);
      var totalW = cols * pw + 16;
      var totalH = rows * ph + 10;
      var allBody = '';
      var circled = ['①', '②', '③', '④', '⑤'];
      for (var p = 0; p < input.panels.length; p++) {
        var col = p % cols;
        var row = Math.floor(p / cols);
        var ox = 8 + col * pw;
        var oy = 6 + row * ph;
        var panelData = input.panels[p];
        var inner = renderSingleParallelScene(panelData, pw, ph, t);
        allBody += '<g transform="translate(' + ox + ',' + oy + ')">' + inner;
        allBody += svgMathLabel(14, 15, circled[p] || String(p + 1), t, { fontSize: 13 });
        allBody += '</g>';
      }
      return wrapSvg(allBody, totalW, totalH, t);
    }
    if (input.streetMap) {
      return renderStreetMap(input, t);
    }
    var w = input.width || 350;
    var h = input.height || 215;
    var body = renderSingleParallelScene(input, w, h, t);
    return wrapSvg(body, w, h, t);
  }
  function intersectLines(p1, deg1, p2, deg2) {
    var r1 = deg1 * DEG;
    var r2 = deg2 * DEG;
    var dx1 = Math.cos(r1);
    var dy1 = -Math.sin(r1);
    var dx2 = Math.cos(r2);
    var dy2 = -Math.sin(r2);
    var det = dx1 * (-dy2) - dy1 * (-dx2);
    if (Math.abs(det) < 1e-6) return null;
    var rx = p2.x - p1.x;
    var ry = p2.y - p1.y;
    var s = (rx * (-dy2) - ry * (-dx2)) / det;
    return { x: p1.x + s * dx1, y: p1.y + s * dy1 };
  }
  function renderSingleParallelScene(cfg, w, h, t) {
    var body = '';
    var yTop = cfg.yTop != null ? cfg.yTop : h * 0.31;
    var yBot = cfg.yBot != null ? cfg.yBot : h * 0.71;
    var tiltTop = cfg.tiltTop || 0;
    var tiltBot = cfg.tiltBot || 0;
    var lineLeft = cfg.lineLeft || 46;
    var lineRight = cfg.lineRight || w - 46;
    var cx = w / 2;
    var vertical = !!cfg.vertical;
    var lAnchor = vertical ? { x: w * 0.34, y: h / 2 } : { x: cx, y: yTop };
    var mAnchor = vertical ? { x: w * 0.66, y: h / 2 } : { x: cx, y: yBot };
    var lDeg = vertical ? 90 + tiltTop : tiltTop;
    var mDeg = vertical ? 90 + tiltBot : tiltBot;
    function drawInfLine(anchor, deg, halfLen, label, labelEnd) {
      var a = polar(anchor.x, anchor.y, halfLen, deg);
      var b = polar(anchor.x, anchor.y, halfLen, deg + 180);
      body += svgLine(a.x, a.y, b.x, b.y, t, { strokeWidth: 1.75 });
      if (label) {
        var lp = labelEnd === 'left'
          ? polar(b.x, b.y, 12, deg + 180)
          : polar(a.x, a.y, 12, deg);
        body += svgPointLabel(lp.x, lp.y, label, t, { fontSize: 12.5 });
      }
      return [a, b];
    }
    var halfMain = vertical ? h * 0.38 : (lineRight - lineLeft) / 2;
    drawInfLine(lAnchor, lDeg, halfMain, cfg.lLabel || '', cfg.lLabelSide || 'right');
    drawInfLine(mAnchor, mDeg, halfMain, cfg.mLabel || '', cfg.mLabelSide || 'right');
    var transversals = cfg.transversals || [];
    if (cfg.transversalDeg != null && transversals.length === 0) {
      transversals = [{ deg: cfg.transversalDeg, offsetX: cfg.transversalOffsetX || 0, label: cfg.transversalLabel || '' }];
    }
    var intersections = [];
    for (var ti = 0; ti < transversals.length; ti++) {
      var tr = transversals[ti];
      var tAnchor = tr.anchor || (vertical
        ? { x: w / 2, y: h / 2 + (tr.offsetY || 0) }
        : { x: cx + (tr.offsetX || 0), y: (yTop + yBot) / 2 });
      var tHalf = tr.halfLen || (Math.min(w, h) * 0.44);
      drawInfLine(tAnchor, tr.deg, tHalf, tr.label || '', tr.labelSide || 'right');
      var iTop = intersectLines(lAnchor, lDeg, tAnchor, tr.deg);
      var iBot = intersectLines(mAnchor, mDeg, tAnchor, tr.deg);
      intersections.push({ top: iTop, bot: iBot, deg: tr.deg });
    }
    var pts = cfg.points || [];
    for (var pi = 0; pi < pts.length; pi++) {
      var pt = pts[pi];
      var px, py;
      if (pt.x != null && pt.y != null) {
        px = pt.x; py = pt.y;
      } else if (pt.on === 'l' || pt.on === 'm') {
        var anc = pt.on === 'l' ? lAnchor : mAnchor;
        var dg = pt.on === 'l' ? lDeg : mDeg;
        var pObj = polar(anc.x, anc.y, pt.offset || 0, dg);
        px = pObj.x; py = pObj.y;
      } else {
        continue;
      }
      body += svgDot(px, py, t, 2.5);
      var lp2 = polar(px, py, pt.labelDist || 14, pt.labelDeg != null ? pt.labelDeg : (pt.on === 'l' ? 90 : -90));
      body += svgPointLabel(lp2.x, lp2.y, pt.label, t, { fontSize: 12.5 });
    }
    var segs = cfg.segments || [];
    for (var si = 0; si < segs.length; si++) {
      var sg = segs[si];
      body += svgLine(sg.x1, sg.y1, sg.x2, sg.y2, t, { strokeWidth: 1.7, dashed: !!sg.dashed });
    }
    var angles = cfg.angles || [];
    for (var ai = 0; ai < angles.length; ai++) {
      var ang = angles[ai];
      var vx = ang.vx;
      var vy = ang.vy;
      if (vx == null && ang.at) {
        var idx = ang.tIndex || 0;
        var intr = intersections[idx];
        if (intr && intr[ang.at]) {
          vx = intr[ang.at].x;
          vy = intr[ang.at].y;
        }
      }
      if (vx != null && vy != null) {
        body += drawAngleSector(vx, vy, ang.fromDeg, ang.toDeg, ang.label, t, ang);
      }
    }
    var customVertices = cfg.customVertices || [];
    for (var vi = 0; vi < customVertices.length; vi++) {
      var cv = customVertices[vi];
      body += svgDot(cv.x, cv.y, t, 2.5);
      if (cv.label) {
        var clp = polar(cv.x, cv.y, cv.labelDist || 14, cv.labelDeg != null ? cv.labelDeg : 90);
        body += svgPointLabel(clp.x, clp.y, cv.label, t, { fontSize: 12.5 });
      }
    }
    return body;
  }
  function renderStreetMap(input, t) {
    var w = input.width || 370;
    var h = input.height || 260;
    var streets = input.streetMap;
    var hLines = streets.hLines || [
      { y1: 54, y2: 54 },
      { y1: 132, y2: 112 },
      { y1: 204, y2: 204 }
    ];
    var vLines = streets.vLines || [
      { x1: 88, y1: 16, x2: 126, y2: 244 },
      { x1: 276, y1: 16, x2: 196, y2: 244 }
    ];
    var body = '';
    for (var i = 0; i < hLines.length; i++) {
      body += svgLine(34, hLines[i].y1, w - 34, hLines[i].y2, t, { strokeWidth: 1.8 });
    }
    for (var j = 0; j < vLines.length; j++) {
      body += svgLine(vLines[j].x1, vLines[j].y1, vLines[j].x2, vLines[j].y2, t, { strokeWidth: 1.8 });
    }
    if (streets.startAngle) {
      var sa = streets.startAngle;
      body += drawAngleSector(sa.vx, sa.vy, sa.fromDeg, sa.toDeg, sa.label, t, { arcRadius: 14, fontSize: 12 });
    }
    var labels = streets.labels || [];
    for (var k = 0; k < labels.length; k++) {
      var lb = labels[k];
      var isHazard = lb.hazard;
      var color = isHazard ? (t.mode === 'color' ? '#dc2626' : '#4b5563') : t.text;
      body +=
        '<text x="' + lb.x + '" y="' + lb.y + '" font-family="\'Pretendard\', \'Noto Sans KR\', sans-serif" ' +
        'font-size="10.5" font-weight="' + (isHazard ? '600' : '500') + '" fill="' + color + '" ' +
        'text-anchor="middle" dominant-baseline="central" style="' + textHaloStyle(t) + '">' + esc(lb.text) + '</text>';
    }
    return wrapSvg(body, w, h, t);
  }
  function renderParallelZigzag(input, t) {
    var w = input.width || 350;
    var h = input.height || 235;
    var vertical = !!input.vertical;
    var body = '';
    if (input.mode === 'mirrors') {
      return renderMirrorReflection(input, t);
    }
    if (!input.hideParallels) {
      if (vertical) {
        var xL = input.xLeft || 78;
        var xR = input.xRight || w - 78;
        body += svgLine(xL, 28, xL, h - 24, t, { strokeWidth: 1.8 });
        body += svgLine(xR, 28, xR, h - 24, t, { strokeWidth: 1.8 });
        if (input.lLabel) body += svgPointLabel(xL, 16, input.lLabel, t, { fontSize: 12.5 });
        if (input.mLabel) body += svgPointLabel(xR, 16, input.mLabel, t, { fontSize: 12.5 });
      } else {
        var yT = input.yTop || 42;
        var yB = input.yBot || h - 42;
        body += svgLine(38, yT, w - 38, yT, t, { strokeWidth: 1.8 });
        body += svgLine(38, yB, w - 38, yB, t, { strokeWidth: 1.8 });
        if (input.lLabel) body += svgPointLabel(w - 24, yT, input.lLabel, t, { fontSize: 12.5 });
        if (input.mLabel) body += svgPointLabel(w - 24, yB, input.mLabel, t, { fontSize: 12.5 });
      }
    }
    var helpers = input.helpers || [];
    for (var hi = 0; hi < helpers.length; hi++) {
      var hp = helpers[hi];
      body += svgLine(hp.x1, hp.y1, hp.x2, hp.y2, t, { strokeWidth: 1.3, dashed: true, stroke: t.muted });
    }
    var pts = input.vertices || [];
    for (var i = 0; i < pts.length - 1; i++) {
      var p1 = pts[i];
      var p2 = pts[i + 1];
      body += svgLine(p1.x, p1.y, p2.x, p2.y, t, { strokeWidth: 1.85 });
      if (input.pathArrows) {
        var mx = (p1.x + p2.x) / 2;
        var my = (p1.y + p2.y) / 2;
        var dir = Math.atan2(-(p2.y - p1.y), p2.x - p1.x) / DEG;
        body += svgArrowHead(mx, my, dir, t, 5.5);
      }
    }
    if (input.extendStart && pts.length >= 2) {
      var dStart = Math.atan2(-(pts[0].y - pts[1].y), pts[0].x - pts[1].x) / DEG;
      var sEnd = polar(pts[0].x, pts[0].y, input.extendStart, dStart);
      body += svgLine(pts[0].x, pts[0].y, sEnd.x, sEnd.y, t, { strokeWidth: 1.8 });
    }
    if (input.extendEnd && pts.length >= 2) {
      var n = pts.length;
      var dEnd = Math.atan2(-(pts[n - 1].y - pts[n - 2].y), pts[n - 1].x - pts[n - 2].x) / DEG;
      var eEnd = polar(pts[n - 1].x, pts[n - 1].y, input.extendEnd, dEnd);
      body += svgLine(pts[n - 1].x, pts[n - 1].y, eEnd.x, eEnd.y, t, { strokeWidth: 1.8 });
    }
    var extraRays = input.extraRays || [];
    for (var ri = 0; ri < extraRays.length; ri++) {
      var er = extraRays[ri];
      body += svgLine(er.x1, er.y1, er.x2, er.y2, t, { strokeWidth: 1.8 });
      if (er.label) body += svgPointLabel(er.lx != null ? er.lx : er.x2 + 10, er.ly != null ? er.ly : er.y2, er.label, t, { fontSize: 12.5 });
    }
    for (var vi = 0; vi < pts.length; vi++) {
      var vp = pts[vi];
      if (vp.dot) body += svgDot(vp.x, vp.y, t, 2.5);
      if (vp.label) {
        var lPos = polar(vp.x, vp.y, vp.labelDist || 14, vp.labelDeg != null ? vp.labelDeg : 90);
        body += svgPointLabel(lPos.x, lPos.y, vp.label, t, { fontSize: 12.5 });
      }
    }
    var angles = input.angles || [];
    for (var ai = 0; ai < angles.length; ai++) {
      var ang = angles[ai];
      var vx = ang.vx != null ? ang.vx : (pts[ang.vertexIndex] && pts[ang.vertexIndex].x);
      var vy = ang.vy != null ? ang.vy : (pts[ang.vertexIndex] && pts[ang.vertexIndex].y);
      if (vx != null && vy != null) {
        body += drawAngleSector(vx, vy, ang.fromDeg, ang.toDeg, ang.label, t, ang);
      }
    }
    return wrapSvg(body, w, h, t);
  }
  function renderMirrorReflection(input, t) {
    var w = input.width || 350;
    var h = input.height || 230;
    var body = '';
    var tilt = input.mirrorTiltDeg || 45;
    var m1 = { x: 155, y: 74 };
    var m2 = { x: 155, y: 168 };
    var rayColor = t.mode === 'color' ? '#dc2626' : '#374151';
    var mirrorFill = t.mode === 'color' ? '#7dd3fc' : '#d1d5db';
    function drawMirror(cx, cy) {
      var rad = (-tilt) * DEG;
      var dx = Math.cos(rad) * 58;
      var dy = -Math.sin(rad) * 58;
      var nx = -Math.sin(rad) * 6;
      var ny = -Math.cos(rad) * 6;
      var p1 = { x: cx - dx, y: cy - dy };
      var p2 = { x: cx + dx, y: cy + dy };
      var p3 = { x: p2.x + nx, y: p2.y + ny };
      var p4 = { x: p1.x + nx, y: p1.y + ny };
      body += '<polygon points="' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1) + ' ' + p2.x.toFixed(1) + ',' + p2.y.toFixed(1) + ' ' + p3.x.toFixed(1) + ',' + p3.y.toFixed(1) + ' ' + p4.x.toFixed(1) + ',' + p4.y.toFixed(1) + '" fill="' + mirrorFill + '" stroke="' + t.stroke + '" stroke-width="1.3" />';
    }
    drawMirror(m1.x, m1.y);
    drawMirror(m2.x, m2.y);
    body += svgLine(m1.x, m1.y, m1.x + 115, m1.y, t, { strokeWidth: 1.4 });
    body += svgLine(m2.x - 45, m2.y, m2.x + 115, m2.y, t, { strokeWidth: 1.4 });
    body += svgPointLabel(m1.x + 126, m1.y, input.lLabel || 'l', t);
    body += svgPointLabel(m2.x + 126, m2.y, input.mLabel || 'm', t);
    var inX = 76;
    var outX = 256;
    body += svgLine(inX, m1.y, m1.x, m1.y, t, { stroke: rayColor, strokeWidth: 1.8 });
    body += svgArrowHead((inX + m1.x) / 2, m1.y, 0, t, 5, rayColor);
    body += svgLine(m1.x, m1.y, m2.x, m2.y, t, { stroke: rayColor, strokeWidth: 1.8 });
    body += svgArrowHead(m1.x, (m1.y + m2.y) / 2, -90, t, 5, rayColor);
    body += svgLine(m2.x, m2.y, outX, m2.y, t, { stroke: rayColor, strokeWidth: 1.8 });
    body += svgArrowHead((m2.x + outX) / 2, m2.y, 0, t, 5, rayColor);
    body += drawAngleSector(m1.x, m1.y, 180 - tilt, 180, input.topAngleLabel || 'x', t, { arcRadius: 18, accent: true });
    body += drawAngleSector(m2.x, m2.y, -tilt, 0, input.bottomAngleLabel || '45°', t, { arcRadius: 18 });
    body += svgMathLabel(66, m1.y - 2, '빛', t, { fontSize: 11, fill: rayColor, anchor: 'end' });
    body += svgMathLabel(m1.x + 48, m1.y - 44, '평면거울', t, { fontSize: 11 });
    return wrapSvg(body, w, h, t);
  }
  function renderPaperFold(input, t) {
    var w = input.width || 350;
    var h = input.height || 235;
    var mode = input.mode || 'strip_fold';
    var body = '';
    function poly(pts, fill, dash) {
      var str = pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      return '<polygon points="' + str + '" fill="' + fill + '" stroke="' + t.stroke + '" stroke-width="1.6"' + (dash ? ' stroke-dasharray="3.5,3"' : '') + ' />';
    }
    if (mode === 'strip_fold') {
      var angleDeg = input.foldAngleDeg || 60;
      var xF = input.xF || 175;
      var yTop = 58;
      var yBot = 120;
      var stripH = yBot - yTop;
      var xE = xF + stripH / Math.tan(angleDeg * DEG);
      var xLeft = 65;
      var xRight = 290;
      body += poly([[xLeft, yTop], [xE, yTop], [xF, yBot], [xLeft, yBot]], 'none', true);
      body += poly([[xE, yTop], [xRight, yTop], [xRight, yBot], [xF, yBot]], t.fillB, false);
      function reflectPt(px, py) {
        var ux = xE - xF;
        var uy = yTop - yBot;
        var l2 = ux * ux + uy * uy;
        var dot = (px - xF) * ux + (py - yBot) * uy;
        var projX = xF + (dot / l2) * ux;
        var projY = yBot + (dot / l2) * uy;
        return [2 * projX - px, 2 * projY - py];
      }
      var rA = reflectPt(xLeft, yTop);
      var rB = reflectPt(xLeft, yBot);
      body += poly([[xE, yTop], rA, rB, [xF, yBot]], t.fillA, false);
      body += svgLine(xF, yBot, xRight, yBot, t, { strokeWidth: 1.3, dashed: true });
      var lbl = input.labels || { Ap: "A'", Bp: "B'", A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F' };
      body += svgPointLabel(xLeft - 11, yTop - 8, lbl.Ap, t);
      body += svgPointLabel(xLeft - 11, yBot + 8, lbl.Bp, t);
      body += svgPointLabel(xE, yTop - 13, lbl.E, t);
      body += svgPointLabel(xRight + 11, yTop - 4, lbl.D, t);
      body += svgPointLabel(xRight + 11, yBot + 4, lbl.C, t);
      body += svgPointLabel(xF - 10, yBot + 12, lbl.F, t);
      body += svgPointLabel(rA[0] + 10, rA[1] + 8, lbl.A, t);
      body += svgPointLabel(rB[0] - 6, rB[1] + 13, lbl.B, t);
      var creaseDeg = Math.atan2(-(yTop - yBot), xE - xF) / DEG;
      var angles = input.angles || [
        { at: 'F_orig', label: '120°' },
        { at: 'E_right', label: 'x' }
      ];
      for (var ai = 0; ai < angles.length; ai++) {
        var an = angles[ai];
        if (an.at === 'F_orig') {
          body += drawAngleSector(xF, yBot, creaseDeg, 180, an.label, t, { arcRadius: 17 });
        } else if (an.at === 'E_right') {
          body += drawAngleSector(xE, yTop, creaseDeg + 180, 360, an.label, t, { arcRadius: 16, accent: true });
        } else if (an.at === 'E_fold') {
          var eaDeg = Math.atan2(-(rA[1] - yTop), rA[0] - xE) / DEG;
          body += drawAngleSector(xE, yTop, creaseDeg + 180, eaDeg, an.label, t, { arcRadius: 18 });
        } else if (an.at === 'F_fold') {
          var fbDeg = Math.atan2(-(rB[1] - yBot), rB[0] - xF) / DEG;
          body += drawAngleSector(xF, yBot, fbDeg, creaseDeg, an.label, t, { arcRadius: 16 });
        }
      }
    } else if (mode === 'two_strips') {
      var tilt = input.stripTiltDeg || 58;
      var hx1 = 60, hx2 = 295, hy1 = 96, hy2 = 150;
      var cx = 175, cy = 123;
      var rad = tilt * DEG;
      var dx = Math.cos(rad), dy = -Math.sin(rad);
      var nx = Math.sin(rad) * 26, ny = Math.cos(rad) * 26;
      var L = 98;
      var vPts = [
        [cx - dx * L - nx, cy - dy * L - ny],
        [cx + dx * L - nx, cy + dy * L - ny],
        [cx + dx * L + nx, cy + dy * L + ny],
        [cx - dx * L + nx, cy - dy * L + ny]
      ];
      body += poly([[hx1, hy1], [hx2, hy1], [hx2, hy2], [hx1, hy2]], t.fillB, false);
      body += poly(vPts, t.fillA, false);
      body += svgLine(hx1, hy1, hx2, hy1, t, { strokeWidth: 1.2, dashed: true });
      body += svgLine(hx1, hy2, hx2, hy2, t, { strokeWidth: 1.2, dashed: true });
      var topLeft = intersectLines({ x: cx - nx, y: cy - ny }, tilt, { x: hx1, y: hy1 }, 0);
      var topRight = intersectLines({ x: cx + nx, y: cy + ny }, tilt, { x: hx1, y: hy1 }, 0);
      var botLeft = intersectLines({ x: cx - nx, y: cy - ny }, tilt, { x: hx1, y: hy2 }, 0);
      var botRight = intersectLines({ x: cx + nx, y: cy + ny }, tilt, { x: hx1, y: hy2 }, 0);
      var tAngles = input.angles || [];
      for (var ti = 0; ti < tAngles.length; ti++) {
        var ta = tAngles[ti];
        if (ta.at === 'topRight_ext' && topRight) {
          body += drawAngleSector(topRight.x, topRight.y, 0, tilt, ta.label, t, { arcRadius: 16 });
        } else if (ta.at === 'topLeft_int' && topLeft) {
          body += drawAngleSector(topLeft.x, topLeft.y, 180 + tilt, 360, ta.label, t, { arcRadius: 16, accent: true });
        } else if (ta.at === 'botRight_int' && botRight) {
          body += drawAngleSector(botRight.x, botRight.y, tilt, 180, ta.label, t, { arcRadius: 16, accent: true });
        } else if (ta.at === 'botLeft_ext' && botLeft) {
          body += drawAngleSector(botLeft.x, botLeft.y, 180, 180 + tilt, ta.label, t, { arcRadius: 16 });
        }
      }
    } else if (mode === 'parallelogram_fold') {
      var A = [152, 42], D = [184, 42], B = [98, 198], C = [258, 198];
      var E = [178, 52];
      body += poly([A, D, C, B], t.fillA, false);
      var Dp = [94, 134];
      body += poly([E, Dp, C], t.fillB, false);
      var pAngles = input.angles || [];
      for (var pi = 0; pi < pAngles.length; pi++) {
        var pa = pAngles[pi];
        if (pa.at === 'top') {
          var dEDp = Math.atan2(-(Dp[1] - E[1]), Dp[0] - E[0]) / DEG;
          body += drawAngleSector(E[0], E[1], 180, dEDp, pa.label, t, { arcRadius: 15 });
        } else if (pa.at === 'left') {
          var dDpE = Math.atan2(-(E[1] - Dp[1]), E[0] - Dp[0]) / DEG;
          var dDpC = Math.atan2(-(C[1] - Dp[1]), C[0] - Dp[0]) / DEG;
          body += drawAngleSector(Dp[0], Dp[1], dDpC, dDpE, pa.label, t, { arcRadius: 17 });
        } else if (pa.at === 'bottom_small') {
          var dCDp = Math.atan2(-(Dp[1] - C[1]), Dp[0] - C[0]) / DEG;
          body += drawAngleSector(C[0], C[1], dCDp, 180, pa.label, t, { arcRadius: 24, forceArrow: true });
        } else if (pa.at === 'bottom_fold') {
          var dCDp2 = Math.atan2(-(Dp[1] - C[1]), Dp[0] - C[0]) / DEG;
          var dCE = Math.atan2(-(E[1] - C[1]), E[0] - C[0]) / DEG;
          body += drawAngleSector(C[0], C[1], dCE, dCDp2, pa.label, t, { arcRadius: 21, accent: true });
        }
      }
    } else if (mode === 'symmetric_fold') {
      var A2 = [110, 44], B2 = [240, 44], C2 = [94, 72], F2 = [256, 72];
      var D2 = [126, 72], E2 = [224, 72], G2 = [175, 152];
      var H2 = [158, 182], I2 = [192, 182];
      body += poly([A2, B2, F2, C2], t.fillC, false);
      body += poly([A2, C2, H2, G2], t.fillC, false);
      body += poly([B2, F2, I2, G2], t.fillC, false);
      body += svgLine(C2[0], C2[1], F2[0], F2[1], t, { strokeWidth: 1.2, dashed: true });
      var symLbl = input.labels || { A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F', G: 'G', H: 'H', I: 'I' };
      body += svgPointLabel(A2[0] - 6, A2[1] - 12, symLbl.A, t);
      body += svgPointLabel(B2[0] + 6, B2[1] - 12, symLbl.B, t);
      body += svgPointLabel(C2[0] - 12, C2[1], symLbl.C, t);
      body += svgPointLabel(D2[0] - 9, D2[1] + 11, symLbl.D, t);
      body += svgPointLabel(E2[0] + 9, E2[1] + 11, symLbl.E, t);
      body += svgPointLabel(F2[0] + 12, F2[1], symLbl.F, t);
      body += svgPointLabel(G2[0], G2[1] - 16, symLbl.G, t);
      body += svgPointLabel(H2[0] - 8, H2[1] + 12, symLbl.H, t);
      body += svgPointLabel(I2[0] + 8, I2[1] + 12, symLbl.I, t);
      var sAngles = input.angles || [];
      for (var si = 0; si < sAngles.length; si++) {
        var sa = sAngles[si];
        if (sa.at === 'G') {
          var dGD = Math.atan2(-(D2[1] - G2[1]), D2[0] - G2[0]) / DEG;
          var dGE = Math.atan2(-(E2[1] - G2[1]), E2[0] - G2[0]) / DEG;
          body += drawAngleSector(G2[0], G2[1], dGE, dGD, sa.label, t, { arcRadius: 17 });
        } else if (sa.at === 'C') {
          var dCA = Math.atan2(-(A2[1] - C2[1]), A2[0] - C2[0]) / DEG;
          body += drawAngleSector(C2[0], C2[1], 0, dCA, sa.label, t, { arcRadius: 14, accent: true });
        } else if (sa.at === 'F') {
          var dFB = Math.atan2(-(B2[1] - F2[1]), B2[0] - F2[0]) / DEG;
          body += drawAngleSector(F2[0], F2[1], dFB, 180, sa.label, t, { arcRadius: 14, accent: true });
        }
      }
    }
    return wrapSvg(body, w, h, t);
  }
  function renderPointLinePlane(input, t) {
    var mode = input.mode || 'polygon';
    var w = input.width || 330;
    var h = input.height || 220;
    var body = '';
    if (mode === 'perpendicular_cross') {
      var cx = w / 2, cy = h / 2;
      body += svgLine(cx, 26, cx, h - 26, t, { strokeWidth: 1.8 });
      body += svgLine(58, cy, w - 58, cy, t, { strokeWidth: 1.8 });
      if (input.rightAngle !== false) {
        body += svgRightAngle(cx, cy, 0, 90, t, 10);
      }
      var lb = input.labels || { top: 'A', bottom: 'B', left: 'C', right: 'D', center: 'H' };
      body += svgDot(cx, 44, t, 2.5) + svgPointLabel(cx + 13, 44, lb.top, t);
      body += svgDot(cx, h - 44, t, 2.5) + svgPointLabel(cx + 13, h - 44, lb.bottom, t);
      body += svgDot(82, cy, t, 2.5) + svgPointLabel(82, cy + 15, lb.left, t);
      body += svgDot(w - 82, cy, t, 2.5) + svgPointLabel(w - 82, cy + 15, lb.right, t);
      body += svgPointLabel(cx - 13, cy + 14, lb.center, t);
      return wrapSvg(body, w, h, t);
    }
    if (mode === 'point_to_line') {
      var ly = h - 46;
      body += svgLine(38, ly, w - 38, ly, t, { strokeWidth: 1.85 });
      if (input.lineLabel) body += svgPointLabel(24, ly, input.lineLabel, t);
      var pts = input.points || [];
      var top = input.topPoint || { x: w * 0.6, y: 48, label: 'P' };
      var segs = [[38, ly, w - 38, ly]];
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        body += svgLine(top.x, top.y, p.x, ly, t, { strokeWidth: 1.6 });
        segs.push([top.x, top.y, p.x, ly]);
        body += svgDot(p.x, ly, t, 2.5);
        body += svgPointLabel(p.x, ly + 16, p.label, t);
        if (p.isFoot) {
          body += svgRightAngle(p.x, ly, 0, 90, t, 10);
        }
      }
      if (input.verticalLine) {
        body += svgLine(top.x, 22, top.x, ly + 22, t, { strokeWidth: 1.8 });
      }
      body += svgDot(top.x, top.y, t, 2.5);
      body += svgPointLabel(top.x, top.y - 14, top.label, t);
      var dims = input.dimensions || [];
      for (var d = 0; d < dims.length; d++) {
        var dm = dims[d];
        body += drawDimensionArc(dm.x1, dm.y1, dm.x2, dm.y2, dm.label, t, { side: dm.side || 'top', bulge: dm.bulge || 22 });
      }
      return wrapSvg(body, w, h, t);
    }
    if (mode === 'line_and_external_point') {
      var x1 = 58, y1 = 88, x2 = 266, y2 = 166;
      body += svgLine(x1, y1, x2, y2, t, { strokeWidth: 1.85 });
      body += svgPointLabel(x1 - 12, y1 - 4, input.lineLabel || 'l', t);
      var pts2 = input.linePoints || [{ t: 0.28, label: 'A' }, { t: 0.72, label: 'B' }];
      for (var k = 0; k < pts2.length; k++) {
        var px = x1 + (x2 - x1) * pts2[k].t;
        var py = y1 + (y2 - y1) * pts2[k].t;
        body += svgDot(px, py, t, 2.6);
        body += svgPointLabel(px - 4, py + 15, pts2[k].label, t);
      }
      var ext = input.externalPoint || { x: 204, y: 58, label: 'C' };
      body += svgDot(ext.x, ext.y, t, 2.6);
      body += svgPointLabel(ext.x, ext.y - 14, ext.label, t);
      return wrapSvg(body, w, h, t);
    }
    if (mode === 'semicircle_points') {
      var scx = w / 2, scy = h - 46, r = 98;
      body += '<path d="M ' + (scx - r) + ' ' + scy + ' A ' + r + ' ' + r + ' 0 0 1 ' + (scx + r) + ' ' + scy + ' Z" fill="' + (t.mode === 'color' ? 'rgba(186,230,253,0.22)' : 'none') + '" stroke="' + t.stroke + '" stroke-width="1.85" />';
      var scPts = input.points || [
        { type: 'diam', t: 0, label: 'A' },
        { type: 'diam', t: 0.5, label: 'O' },
        { type: 'diam', t: 1, label: 'D' },
        { type: 'arc', deg: 140, label: 'B' },
        { type: 'arc', deg: 40, label: 'C' }
      ];
      for (var si = 0; si < scPts.length; si++) {
        var sp = scPts[si];
        var pos;
        var lPos;
        if (sp.type === 'diam') {
          pos = { x: (scx - r) + 2 * r * sp.t, y: scy };
          lPos = { x: pos.x, y: pos.y + 16 };
        } else {
          pos = polar(scx, scy, r, sp.deg);
          lPos = polar(scx, scy, r + 15, sp.deg);
        }
        body += svgDot(pos.x, pos.y, t, 2.6);
        body += svgPointLabel(lPos.x, lPos.y, sp.label, t);
      }
      return wrapSvg(body, w, h, t);
    }
    if (mode === 'coordinate_feet') {
      var ox = w * 0.52, oy = h * 0.58;
      body += svgLine(38, oy, w - 32, oy, t, { strokeWidth: 1.6 });
      body += svgArrowHead(w - 30, oy, 0, t, 5.5);
      body += svgLine(ox, h - 24, ox, 24, t, { strokeWidth: 1.6 });
      body += svgArrowHead(ox, 22, 90, t, 5.5);
      body += svgPointLabel(w - 22, oy + 12, 'x', t);
      body += svgPointLabel(ox - 13, 24, 'y', t);
      body += svgPointLabel(ox - 11, oy + 13, 'O', t);
      var scale = input.scale || 15;
      var cp = input.points || [
        { x: -4, y: 5, label: 'P' },
        { x: 3, y: -3, label: 'Q' }
      ];
      for (var ci = 0; ci < cp.length; ci++) {
        var ptc = cp[ci];
        var px2 = ox + ptc.x * scale;
        var py2 = oy - ptc.y * scale;
        body += svgLine(px2, py2, px2, oy, t, { strokeWidth: 1.2, dashed: true, stroke: t.muted });
        body += svgLine(px2, py2, ox, py2, t, { strokeWidth: 1.2, dashed: true, stroke: t.muted });
        body += svgDot(px2, py2, t, 2.8);
        body += svgPointLabel(px2 + (ptc.x < 0 ? -13 : 13), py2 + (ptc.y > 0 ? -6 : 6), ptc.label, t);
        body += svgMathLabel(px2, oy + (ptc.y > 0 ? 13 : -12), String(ptc.x), t, { fontSize: 11 });
        body += svgMathLabel(ox + (ptc.x < 0 ? 14 : -15), py2, String(ptc.y), t, { fontSize: 11 });
      }
      return wrapSvg(body, w, h, t);
    }
    if (mode === 'table_lines') {
      var tw = 380, th = 148;
      var cols = input.cols || 4;
      var colW = 66, startX = 104;
      var tBody = '';
      tBody += '<rect x="12" y="14" width="' + (startX + cols * colW - 12) + '" height="118" fill="#ffffff" stroke="' + t.stroke + '" stroke-width="1.3" />';
      tBody += svgLine(12, 42, startX + cols * colW, 42, t, { strokeWidth: 1.1 });
      tBody += svgLine(12, 104, startX + cols * colW, 104, t, { strokeWidth: 1.1 });
      tBody += svgMathLabel(58, 28, input.row1Label || '직선의 수', t, { fontSize: 11 });
      tBody += svgMathLabel(58, 73, input.row2Label || '그림', t, { fontSize: 11 });
      tBody += svgMathLabel(58, 118, input.row3Label || '최대 교점', t, { fontSize: 11 });
      var entries = input.entries || [];
      for (var ei = 0; ei < entries.length; ei++) {
        var cxCell = startX + ei * colW + colW / 2;
        var sepX = startX + ei * colW;
        tBody += svgLine(sepX, 14, sepX, 132, t, { strokeWidth: 1.1 });
        tBody += svgMathLabel(cxCell, 28, String(entries[ei].n), t, { fontSize: 11.5 });
        tBody += svgMathLabel(cxCell, 118, String(entries[ei].maxPts), t, { fontSize: 11.5 });
        var lCount = entries[ei].n;
        var anglesList = [55, 125, 12, -20, 88];
        for (var li = 0; li < Math.min(lCount, anglesList.length); li++) {
          var offY2 = li === 2 ? 6 : li === 3 ? -6 : 0;
          var aP1 = polar(cxCell, 73 + offY2, 22, anglesList[li]);
          var aP2 = polar(cxCell, 73 + offY2, 22, anglesList[li] + 180);
          tBody += svgLine(aP1.x, aP1.y, aP2.x, aP2.y, t, { strokeWidth: 1.35 });
        }
      }
      return wrapSvg(tBody, tw, th, t);
    }
    var vertices = input.vertices || [];
    var edges = input.edges || [];
    var rightAngles = input.rightAngles || [];
    var dims2 = input.dimensions || [];
    var pAngles = input.angles || [];
    var extraSegs = input.segments || [];
    var pSegs = [];
    if (vertices.length >= 2) {
      if (edges.length > 0) {
        for (var e = 0; e < edges.length; e++) {
          var vA = vertices[edges[e][0]];
          var vB = vertices[edges[e][1]];
          body += svgLine(vA.x, vA.y, vB.x, vB.y, t, { strokeWidth: 1.85 });
          pSegs.push([vA.x, vA.y, vB.x, vB.y]);
        }
      } else {
        var ptsStr = vertices.map(function (v) { return v.x.toFixed(1) + ',' + v.y.toFixed(1); }).join(' ');
        body += '<polygon points="' + ptsStr + '" fill="' + (input.shaded ? t.fillA : 'none') + '" stroke="' + t.stroke + '" stroke-width="1.85" stroke-linejoin="round" />';
        for (var i2 = 0; i2 < vertices.length; i2++) {
          var va = vertices[i2], vb = vertices[(i2 + 1) % vertices.length];
          pSegs.push([va.x, va.y, vb.x, vb.y]);
        }
      }
    }
    for (var xs = 0; xs < extraSegs.length; xs++) {
      var es = extraSegs[xs];
      var pFrom = typeof es.from === 'number' ? vertices[es.from] : es.from;
      var pTo = typeof es.to === 'number' ? vertices[es.to] : es.to;
      if (pFrom && pTo) {
        body += svgLine(pFrom.x, pFrom.y, pTo.x, pTo.y, t, { strokeWidth: 1.6, dashed: !!es.dashed });
        pSegs.push([pFrom.x, pFrom.y, pTo.x, pTo.y]);
      }
    }
    for (var ra = 0; ra < rightAngles.length; ra++) {
      var rInfo = rightAngles[ra];
      if (rInfo.index != null) {
        var vC = vertices[rInfo.index];
        var vP = vertices[rInfo.prevIdx];
        var vN = vertices[rInfo.nextIdx];
        var d1 = Math.atan2(-(vP.y - vC.y), vP.x - vC.x) / DEG;
        var d2 = Math.atan2(-(vN.y - vC.y), vN.x - vC.x) / DEG;
        body += svgRightAngle(vC.x, vC.y, d1, d2, t, 10);
      } else {
        body += svgRightAngle(rInfo.vx, rInfo.vy, rInfo.deg1, rInfo.deg2, t, 10);
      }
    }
    for (var pa = 0; pa < pAngles.length; pa++) {
      var ang2 = pAngles[pa];
      body += drawAngleSector(ang2.vx, ang2.vy, ang2.fromDeg, ang2.toDeg, ang2.label, t, ang2);
    }
    for (var dm2 = 0; dm2 < dims2.length; dm2++) {
      var dObj = dims2[dm2];
      var pA = typeof dObj.from === 'number' ? vertices[dObj.from] : dObj.from;
      var pB = typeof dObj.to === 'number' ? vertices[dObj.to] : dObj.to;
      if (pA && pB) {
        body += drawDimensionArc(pA.x, pA.y, pB.x, pB.y, dObj.label, t, {
          side: dObj.side || 'top',
          bulge: dObj.bulge
        });
      }
    }
    var centX = 0, centY = 0;
    for (var c = 0; c < vertices.length; c++) { centX += vertices[c].x; centY += vertices[c].y; }
    if (vertices.length > 0) { centX /= vertices.length; centY /= vertices.length; }
    for (var v = 0; v < vertices.length; v++) {
      var vt = vertices[v];
      if (vt.dot) body += svgDot(vt.x, vt.y, t, 2.6);
      if (vt.label) {
        var outDeg = vt.labelDeg != null ? vt.labelDeg : Math.atan2(-(vt.y - centY), vt.x - centX) / DEG;
        var lpt = smartLabelPos(vt.x, vt.y, pSegs, outDeg, vt.labelDist || 14);
        body += svgPointLabel(lpt.x, lpt.y, vt.label, t);
      }
    }
    return wrapSvg(body, w, h, t);
  }
  function renderSolid3D(input, t) {
    var w = input.width || 320;
    var h = input.height || 240;
    var kind = input.kind || 'cuboid';
    if (kind === 'plane_and_points') {
      return renderPlaneAndPoints(input, t);
    }
    var verts = [];
    var faces = [];
    ;
    var allEdges = [];
    var rightAngles = input.rightAngles || [];
    var dimensions = input.dimensions || [];
    ;
    var labels = input.labels || [];
    if (kind === 'cuboid') {
      var cw = input.boxW || 92;
      var ch = input.boxH || 88;
      var cd = input.boxD || 42;
      var ox = (w - cw - cd * 0.72) / 2 + cd * 0.72;
      var oy = (h - ch - cd * 0.55) / 2 + cd * 0.55;
      var dx = cd * 0.72;
      var dy = -cd * 0.55;
      var defLabels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      verts = [
        { x: ox, y: oy, label: labels[0] || defLabels[0], lDeg: 115 },
        { x: ox - dx, y: oy - dy, label: labels[1] || defLabels[1], lDeg: 155 },
        { x: ox - dx + cw, y: oy - dy, label: labels[2] || defLabels[2], lDeg: 35 },
        { x: ox + cw, y: oy, label: labels[3] || defLabels[3], lDeg: 40 },
        { x: ox, y: oy + ch, label: labels[4] || defLabels[4], lDeg: 215 },
        { x: ox - dx, y: oy - dy + ch, label: labels[5] || defLabels[5], lDeg: 220 },
        { x: ox - dx + cw, y: oy - dy + ch, label: labels[6] || defLabels[6], lDeg: -50 },
        { x: ox + cw, y: oy + ch, label: labels[7] || defLabels[7], lDeg: -25 }
      ];
      faces = [
        [0, 1, 2, 3],
        [1, 5, 6, 2],
        [2, 6, 7, 3]
      ];
      var visEdges = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [1, 5], [2, 6], [3, 7],
        [5, 6], [6, 7]
      ];
      var hidEdges = [[0, 4], [4, 5], [4, 7]];
      visEdges.forEach(function (e) { allEdges.push([e[0], e[1], false]); });
      hidEdges.forEach(function (e) { allEdges.push([e[0], e[1], true]); });
    } else if (kind === 'cuboid_cut') {
      var cw2 = input.boxW || 110;
      var ch2 = input.boxH || 74;
      var cd2 = input.boxD || 48;
      var ox2 = (w - cw2 - cd2 * 0.72) / 2 + cd2 * 0.72;
      var oy2 = (h - ch2 - cd2 * 0.55) / 2 + cd2 * 0.55;
      var dx2 = cd2 * 0.72;
      var dy2 = -cd2 * 0.55;
      if (input.cutType === 'ijkl') {
        var defL90 = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
        var lb90 = labels.length ? labels : defL90;
        var A = { x: ox2, y: oy2, label: lb90[0], lDeg: 110 };
        var B = { x: ox2 - dx2, y: oy2 - dy2, label: lb90[1], lDeg: 160 };
        var C = { x: ox2 - dx2 + cw2, y: oy2 - dy2, label: lb90[2], lDeg: 110 };
        var D = { x: ox2 + cw2, y: oy2, label: lb90[3], lDeg: 45 };
        var E = { x: ox2, y: oy2 + ch2, label: lb90[4], lDeg: 215 };
        var F = { x: ox2 - dx2, y: oy2 - dy2 + ch2, label: lb90[5], lDeg: 225 };
        var G = { x: ox2 - dx2 + cw2, y: oy2 - dy2 + ch2, label: lb90[6], lDeg: -50 };
        var H = { x: ox2 + cw2, y: oy2 + ch2, label: lb90[7], lDeg: -25 };
        var I = { x: ox2 + cw2 * 0.42, y: oy2, label: lb90[8], lDeg: 90 };
        var J = { x: ox2 - dx2 + cw2 * 0.42, y: oy2 - dy2, label: lb90[9], lDeg: 215 };
        var K = { x: ox2 - dx2 + cw2, y: oy2 - dy2 + ch2 * 0.46, label: lb90[10], lDeg: -10 };
        var L = { x: ox2 + cw2, y: oy2 + ch2 * 0.46, label: lb90[11], lDeg: 10 };
        verts = [A, B, C, D, E, F, G, H, I, J, K, L];
        faces = [
          [0, 1, 9, 8],
          [8, 9, 10, 11],
          [1, 5, 6, 10, 9],
          [10, 6, 7, 11]
        ];
        allEdges = [
          [0, 1, false], [1, 9, false], [9, 8, false], [8, 0, false],
          [9, 10, false], [10, 11, false], [11, 8, false],
          [1, 5, false], [5, 6, false], [6, 10, false], [6, 7, false], [7, 11, false],
          [8, 3, true], [3, 2, true], [2, 9, true], [3, 11, true], [2, 10, true],
          [0, 4, true], [4, 5, true], [4, 7, true]
        ];
      } else {
        var defL83 = ['A', 'B', 'D', 'E', 'F', 'G', 'H'];
        var lb83 = labels.length ? labels : defL83;
        verts = [
          { x: ox2, y: oy2, label: lb83[0], lDeg: 115 },
          { x: ox2 - dx2, y: oy2 - dy2, label: lb83[1], lDeg: 155 },
          { x: ox2 + cw2, y: oy2, label: lb83[2], lDeg: 40 },
          { x: ox2, y: oy2 + ch2, label: lb83[3], lDeg: 215 },
          { x: ox2 - dx2, y: oy2 - dy2 + ch2, label: lb83[4], lDeg: 220 },
          { x: ox2 - dx2 + cw2, y: oy2 - dy2 + ch2, label: lb83[5], lDeg: -50 },
          { x: ox2 + cw2, y: oy2 + ch2, label: lb83[6], lDeg: -25 }
        ];
        faces = [
          [0, 1, 2],
          [1, 2, 5],
          [1, 4, 5],
          [2, 5, 6]
        ];
        allEdges = [
          [0, 1, false], [0, 2, false], [1, 2, false],
          [1, 4, false], [4, 5, false], [5, 1, false],
          [2, 5, false], [5, 6, false], [6, 2, false],
          [0, 3, true], [3, 4, true], [3, 6, true]
        ];
      }
    } else if (kind === 'prism') {
      var sides = input.sides || 3;
      var pH = input.prismH || 105;
      var rx = input.rx || 56;
      var ry = input.ry || 24;
      var topCy = (h - pH) / 2 + 8;
      var botCy = topCy + pH;
      var pcx = w / 2;
      var topAngles = [];
      if (sides === 3) {
        topAngles = input.triAngles || [100, 210, 330];
      } else if (sides === 5) {
        topAngles = [90, 162, 234, 306, 18];
      } else {
        topAngles = [120, 180, 240, 300, 0, 60];
      }
      var n = topAngles.length;
      for (var i = 0; i < n; i++) {
        var ang = topAngles[i] * DEG;
        var vx = pcx + rx * Math.cos(ang);
        var vyTop = topCy - ry * Math.sin(ang);
        var lblTop = labels[i] || String.fromCharCode(65 + i);
        verts.push({ x: vx, y: vyTop, label: lblTop, lDeg: topAngles[i] });
      }
      for (var j = 0; j < n; j++) {
        var angB = topAngles[j] * DEG;
        var vxB = pcx + rx * Math.cos(angB);
        var vyBot = botCy - ry * Math.sin(angB);
        var lblBot = labels[n + j] || String.fromCharCode(65 + n + j);
        verts.push({ x: vxB, y: vyBot, label: lblBot, lDeg: topAngles[j] < 180 ? topAngles[j] + 15 : topAngles[j] });
      }
      var topFace = [];
      for (var tf = 0; tf < n; tf++) topFace.push(tf);
      faces.push(topFace);
      function isBackVertex(idx) {
        var a = topAngles[idx % n];
        return Math.sin(a * DEG) > 0.12;
      }
      for (var s = 0; s < n; s++) {
        var nxt = (s + 1) % n;
        allEdges.push([s, nxt, false]);
        var backA = isBackVertex(s);
        var backB = isBackVertex(nxt);
        allEdges.push([n + s, n + nxt, backA || backB]);
        allEdges.push([s, n + s, backA]);
        if (!backA || !backB) {
          faces.push([s, nxt, n + nxt, n + s]);
        }
      }
    } else if (kind === 'pyramid') {
      var pSides = input.sides || 4;
      var apex = { x: w / 2 + (input.apexOffsetX || 0), y: 42, label: labels[0] || 'A', lDeg: 90 };
      verts.push(apex);
      var bCx = w / 2, bCy = h - 58;
      var bRx = input.rx || 68, bRy = input.ry || 26;
      var bAngles;
      if (pSides === 3) {
        bAngles = [130, 228, 338];
      } else if (pSides === 4) {
        bAngles = [205, 300, 20, 125];
      } else {
        bAngles = [195, 250, 320, 20, 95];
      }
      for (var bi = 0; bi < bAngles.length; bi++) {
        var ba = bAngles[bi] * DEG;
        verts.push({
          x: bCx + bRx * Math.cos(ba),
          y: bCy - bRy * Math.sin(ba),
          label: labels[bi + 1] || String.fromCharCode(66 + bi),
          lDeg: bAngles[bi]
        });
      }
      function isBackBase(bIdx) {
        return Math.sin(bAngles[bIdx] * DEG) > 0.15;
      }
      for (var e2 = 0; e2 < bAngles.length; e2++) {
        var nIdx = (e2 + 1) % bAngles.length;
        var b1 = isBackBase(e2);
        var b2 = isBackBase(nIdx);
        allEdges.push([0, e2 + 1, b1]);
        allEdges.push([e2 + 1, nIdx + 1, b1 || b2]);
        if (!b1 || !b2) {
          faces.push([0, e2 + 1, nIdx + 1]);
        }
      }
    }
    var extraEdges = input.extraEdges || [];
    for (var ee = 0; ee < extraEdges.length; ee++) {
      var ex = extraEdges[ee];
      allEdges.push([ex.from, ex.to, !!ex.dashed, !!ex.highlight]);
    }
    var body = '';
    var segs = [];
    for (var fi = 0; fi < faces.length; fi++) {
      var fPts = faces[fi].map(function (idx) { return verts[idx].x.toFixed(1) + ',' + verts[idx].y.toFixed(1); }).join(' ');
      var fColor = kind === 'pyramid' ? t.fillB : kind === 'cuboid_cut' ? t.fillC : t.fillA;
      body += '<polygon points="' + fPts + '" fill="' + fColor + '" stroke="none" />';
    }
    for (var pass = 0; pass < 2; pass++) {
      for (var ei = 0; ei < allEdges.length; ei++) {
        var ed = allEdges[ei];
        var isHid = !!ed[2];
        if ((pass === 0 && isHid) || (pass === 1 && !isHid)) {
          var v1 = verts[ed[0]];
          var v2 = verts[ed[1]];
          var eColor = ed[3] ? t.accent : t.stroke;
          body += svgLine(v1.x, v1.y, v2.x, v2.y, t, {
            strokeWidth: isHid ? 1.35 : 1.75,
            dashed: isHid,
            stroke: eColor
          });
          segs.push([v1.x, v1.y, v2.x, v2.y]);
        }
      }
    }
    for (var ra = 0; ra < rightAngles.length; ra++) {
      var rObj = rightAngles[ra];
      var vc = verts[rObj.v];
      var vp1 = verts[rObj.p1];
      var vp2 = verts[rObj.p2];
      var d1 = Math.atan2(-(vp1.y - vc.y), vp1.x - vc.x) / DEG;
      var d2 = Math.atan2(-(vp2.y - vc.y), vp2.x - vc.x) / DEG;
      body += svgRightAngle(vc.x, vc.y, d1, d2, t, 8);
    }
    for (var di = 0; di < dimensions.length; di++) {
      var dm = dimensions[di];
      var da = verts[dm.from];
      var db = verts[dm.to];
      body += drawDimensionArc(da.x, da.y, db.x, db.y, dm.label, t, {
        side: dm.side || 'top',
        bulge: dm.bulge || 22
      });
    }
    for (var vi = 0; vi < verts.length; vi++) {
      var vr = verts[vi];
      if (vr.label) {
        var lPos = smartLabelPos(vr.x, vr.y, segs, vr.lDeg, 13);
        body += svgPointLabel(lPos.x, lPos.y, vr.label, t, { fontSize: 12.5 });
      }
    }
    return wrapSvg(body, w, h, t);
  }
  function renderPlaneAndPoints(input, t) {
    var w = input.width || 330;
    var h = input.height || 220;
    var body = '';
    var pLeft = 56, pRight = w - 42, pTop = 86, pBot = 166;
    var skew = 32;
    var planePts = [
      [pLeft + skew, pTop],
      [pRight, pTop],
      [pRight - skew, pBot],
      [pLeft, pBot]
    ];
    body += '<polygon points="' + planePts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="' + t.fillPlane + '" stroke="' + t.stroke + '" stroke-width="1.7" />';
    body += svgPointLabel(pLeft + 18, pBot - 14, input.planeLabel || 'P', t, { fontSize: 13 });
    if (input.subtype === 'circle_points') {
      var cx = w / 2 + 8, cy = (pTop + pBot) / 2;
      body += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="56" ry="20" fill="none" stroke="' + t.stroke + '" stroke-width="1.65" />';
      var cPts = input.planePoints || [
        { deg: 225, label: 'A' },
        { deg: 90, label: 'B' },
        { deg: 15, label: 'C' }
      ];
      for (var i = 0; i < cPts.length; i++) {
        var rad = cPts[i].deg * DEG;
        var px = cx + 56 * Math.cos(rad);
        var py = cy - 20 * Math.sin(rad);
        body += svgDot(px, py, t, 2.5);
        body += svgPointLabel(px + (Math.cos(rad) * 12), py - (Math.sin(rad) * 11), cPts[i].label, t);
      }
    } else if (input.subtype === 'triangle_points') {
      var tri = input.tri || [
        { x: w / 2 + 12, y: pTop + 18, label: 'A', lDeg: 135 },
        { x: w / 2 - 42, y: pBot - 16, label: 'B', lDeg: 180 },
        { x: w / 2 + 46, y: pBot - 16, label: 'C', lDeg: 0 }
      ];
      body += '<polygon points="' + tri.map(function (v) { return v.x + ',' + v.y; }).join(' ') + '" fill="none" stroke="' + t.stroke + '" stroke-width="1.65" />';
      for (var ti = 0; ti < tri.length; ti++) {
        body += svgDot(tri[ti].x, tri[ti].y, t, 2.5);
        var lp = polar(tri[ti].x, tri[ti].y, 13, tri[ti].lDeg);
        body += svgPointLabel(lp.x, lp.y, tri[ti].label, t);
      }
    } else if (input.subtype === 'lines_in_plane') {
      var ox = w / 2 + 6, oy = (pTop + pBot) / 2 - 4;
      body += svgLine(92, 34, w - 70, 34, t, { strokeWidth: 1.65 });
      body += svgPointLabel(w - 58, 34, input.kLabel || 'k', t);
      body += svgLine(pLeft + 34, pBot - 18, pRight - 56, pBot - 18, t, { strokeWidth: 1.65 });
      body += svgPointLabel(pRight - 44, pBot - 18, input.pLabel || 'p', t);
      body += svgLine(ox - 54, oy + 12, ox + 64, oy - 14, t, { strokeWidth: 1.5 });
      body += svgPointLabel(ox + 73, oy - 16, 'm', t);
      body += svgLine(ox - 62, oy, ox + 64, oy, t, { strokeWidth: 1.5 });
      body += svgPointLabel(ox + 73, oy, 'n', t);
      body += svgLine(ox - 48, oy - 16, ox + 56, oy + 18, t, { strokeWidth: 1.5 });
      body += svgPointLabel(ox + 65, oy + 20, 'o', t);
      body += svgLine(ox, oy, ox + 36, 44, t, { strokeWidth: 1.65 });
      body += svgLine(ox, oy, ox - 28, pBot, t, { strokeWidth: 1.35, dashed: true });
      body += svgLine(ox - 28, pBot, ox - 42, pBot + 32, t, { strokeWidth: 1.65 });
      body += svgPointLabel(ox + 44, 42, 'l', t);
      body += svgDot(ox, oy, t, 2.5);
      body += svgPointLabel(ox - 12, oy + 12, 'O', t);
      return wrapSvg(body, w, h, t);
    }
    var extPt = input.externalPoint || { x: w / 2, y: 196, label: 'D' };
    body += svgDot(extPt.x, extPt.y, t, 2.6);
    body += svgPointLabel(extPt.x + 12, extPt.y, extPt.label, t);
    return wrapSvg(body, w, h, t);
  }
  function renderNet3D(input, t) {
    var w = input.width || 320;
    var h = input.height || 220;
    var subtype = input.subtype || 'cube_net';
    var body = '';
    if (subtype === 'cube_net') {
      var cells = input.cells || [];
      var minC = 99, maxC = -99, minR = 99, maxR = -99;
      for (var i = 0; i < cells.length; i++) {
        if (cells[i].col < minC) minC = cells[i].col;
        if (cells[i].col > maxC) maxC = cells[i].col;
        if (cells[i].row < minR) minR = cells[i].row;
        if (cells[i].row > maxR) maxR = cells[i].row;
      }
      var nCols = maxC - minC + 1;
      var nRows = maxR - minR + 1;
      var cellSize = Math.min(44, Math.floor((w - 60) / nCols), Math.floor((h - 44) / nRows));
      var ox = (w - nCols * cellSize) / 2 - minC * cellSize;
      var oy = (h - nRows * cellSize) / 2 - minR * cellSize;
      var occupied = {};
      for (var c = 0; c < cells.length; c++) {
        occupied[cells[c].col + ',' + cells[c].row] = true;
      }
      for (var c2 = 0; c2 < cells.length; c2++) {
        var sx = ox + cells[c2].col * cellSize;
        var sy = oy + cells[c2].row * cellSize;
        body += '<rect x="' + sx + '" y="' + sy + '" width="' + cellSize + '" height="' + cellSize + '" fill="' + t.fillA + '" stroke="none" />';
      }
      for (var c3 = 0; c3 < cells.length; c3++) {
        var col = cells[c3].col, row = cells[c3].row;
        var x = ox + col * cellSize, y = oy + row * cellSize;
        if (!occupied[col + ',' + (row - 1)]) body += svgLine(x, y, x + cellSize, y, t, { strokeWidth: 1.7 });
        body += svgLine(x, y + cellSize, x + cellSize, y + cellSize, t, {
          strokeWidth: occupied[col + ',' + (row + 1)] ? 1.2 : 1.7,
          dashed: !!occupied[col + ',' + (row + 1)]
        });
        if (!occupied[(col - 1) + ',' + row]) body += svgLine(x, y, x, y + cellSize, t, { strokeWidth: 1.7 });
        body += svgLine(x + cellSize, y, x + cellSize, y + cellSize, t, {
          strokeWidth: occupied[(col + 1) + ',' + row] ? 1.2 : 1.7,
          dashed: !!occupied[(col + 1) + ',' + row]
        });
        if (cells[c3].label) {
          body += svgPointLabel(x + cellSize / 2, y + cellSize / 2, cells[c3].label, t, { fontSize: 14 });
        }
      }
      return wrapSvg(body, w, h, t);
    }
    if (subtype === 'triangular_prism_net') {
      var rw = input.rectWidths || [54, 42, 42];
      var rh = input.rectH || 96;
      var triH = input.triH || 34;
      var totalRw = rw[0] + rw[1] + rw[2];
      var sx0 = (w - totalRw) / 2;
      var sy0 = (h - rh) / 2;
      var x1 = sx0 + rw[0];
      var x2 = x1 + rw[1];
      var x3 = x2 + rw[2];
      var apexX = sx0 + rw[0] * 0.45;
      var pathPts = [
        [sx0, sy0], [apexX, sy0 - triH], [x1, sy0], [x3, sy0],
        [x3, sy0 + rh], [x1, sy0 + rh], [apexX, sy0 + rh + triH], [sx0, sy0 + rh]
      ];
      body += '<polygon points="' + pathPts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="' + t.fillC + '" stroke="' + t.stroke + '" stroke-width="1.7" />';
      body += svgLine(sx0, sy0, x1, sy0, t, { strokeWidth: 1.25, dashed: true });
      body += svgLine(sx0, sy0 + rh, x1, sy0 + rh, t, { strokeWidth: 1.25, dashed: true });
      body += svgLine(x1, sy0, x1, sy0 + rh, t, { strokeWidth: 1.25, dashed: true });
      body += svgLine(x2, sy0, x2, sy0 + rh, t, { strokeWidth: 1.25, dashed: true });
      var lb = input.labels || ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
      body += svgPointLabel(sx0 - 11, sy0, lb[0], t);
      body += svgPointLabel(sx0 - 11, sy0 + rh, lb[1], t);
      body += svgPointLabel(apexX, sy0 + rh + triH + 12, lb[2], t);
      body += svgPointLabel(x1, sy0 + rh + 13, lb[3], t);
      body += svgPointLabel(x2, sy0 + rh + 13, lb[4], t);
      body += svgPointLabel(x3 + 8, sy0 + rh + 11, lb[5], t);
      body += svgPointLabel(x3 + 8, sy0 - 10, lb[6], t);
      body += svgPointLabel(x2, sy0 - 13, lb[7], t);
      body += svgPointLabel(x1, sy0 - 13, lb[8], t);
      body += svgPointLabel(apexX, sy0 - triH - 12, lb[9], t);
      return wrapSvg(body, w, h, t);
    }
    if (subtype === 'tetrahedron_net') {
      var A = [142, 66], B = [160, 134], C = [212, 118];
      var D = [110, 148], E = [178, 198], F = [226, 52];
      var outer = [A, F, C, E, B, D];
      body += '<polygon points="' + outer.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="' + t.fillB + '" stroke="' + t.stroke + '" stroke-width="1.7" />';
      body += svgLine(A[0], A[1], B[0], B[1], t, { strokeWidth: 1.25, dashed: true });
      body += svgLine(B[0], B[1], C[0], C[1], t, { strokeWidth: 1.25, dashed: true });
      body += svgLine(C[0], C[1], A[0], A[1], t, { strokeWidth: 1.25, dashed: true });
      var dBA = Math.atan2(-(A[1] - B[1]), A[0] - B[0]) / DEG;
      var dBC = Math.atan2(-(C[1] - B[1]), C[0] - B[0]) / DEG;
      var dBD = Math.atan2(-(D[1] - B[1]), D[0] - B[0]) / DEG;
      var dBE = Math.atan2(-(E[1] - B[1]), E[0] - B[0]) / DEG;
      body += svgRightAngle(B[0], B[1], dBA, dBC, t, 8);
      body += svgRightAngle(B[0], B[1], dBA, dBD, t, 8);
      body += svgRightAngle(B[0], B[1], dBC, dBE, t, 8);
      var lb2 = input.labels || ['A', 'B', 'C', 'D', 'E', 'F'];
      body += svgPointLabel(A[0] - 8, A[1] - 12, lb2[0], t);
      body += svgPointLabel(B[0] - 12, B[1] + 10, lb2[1], t);
      body += svgPointLabel(C[0] + 12, C[1] + 4, lb2[2], t);
      body += svgPointLabel(D[0] - 12, D[1] + 8, lb2[3], t);
      body += svgPointLabel(E[0] + 2, E[1] + 13, lb2[4], t);
      body += svgPointLabel(F[0] + 10, F[1] - 8, lb2[5], t);
      return wrapSvg(body, w, h, t);
    }
    if (subtype === 'quad_prism_net') {
      var yT = 76, yB = 148;
      var xs = [72, 134, 168, 224, 248];
      var D = [xs[1], 44], E = [xs[3], 64], J = [xs[3], 188], I = [xs[4], 188];
      var polyPts = [
        [xs[0], yT], [xs[1], yT], D, E, [xs[3], yT], [xs[4], yT],
        [xs[4], yB], I, J, [xs[3], yB], [xs[0], yB]
      ];
      body += '<polygon points="' + polyPts.map(function (p) { return p[0] + ',' + p[1]; }).join(' ') + '" fill="' + t.fillA + '" stroke="' + t.stroke + '" stroke-width="1.7" />';
      body += svgLine(xs[1], yT, xs[1], yB, t, { strokeWidth: 1.2, dashed: true });
      body += svgLine(xs[2], yT, xs[2], yB, t, { strokeWidth: 1.2, dashed: true });
      body += svgLine(xs[3], yT, xs[3], yB, t, { strokeWidth: 1.2, dashed: true });
      body += svgLine(xs[1], yT, xs[3], yT, t, { strokeWidth: 1.2, dashed: true });
      body += svgLine(xs[3], yB, xs[4], yB, t, { strokeWidth: 1.2, dashed: true });
      var lb3 = input.labels || ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N'];
      body += svgPointLabel(xs[0], yT - 12, lb3[0], t);
      body += svgPointLabel(xs[1], yT - 12, lb3[1], t);
      body += svgPointLabel(xs[2] - 8, yT - 10, lb3[2], t);
      body += svgPointLabel(D[0], D[1] - 12, lb3[3], t);
      body += svgPointLabel(E[0], E[1] - 12, lb3[4], t);
      body += svgPointLabel(xs[3] - 8, yT + 10, lb3[5], t);
      body += svgPointLabel(xs[4] + 10, yT, lb3[6], t);
      body += svgPointLabel(xs[4] + 10, yB, lb3[7], t);
      body += svgPointLabel(I[0] + 10, I[1] + 6, lb3[8], t);
      body += svgPointLabel(J[0] - 10, J[1] + 6, lb3[9], t);
      body += svgPointLabel(xs[3] - 8, yB + 12, lb3[10], t);
      body += svgPointLabel(xs[2], yB + 12, lb3[11], t);
      body += svgPointLabel(xs[1], yB + 12, lb3[12], t);
      body += svgPointLabel(xs[0], yB + 12, lb3[13], t);
      return wrapSvg(body, w, h, t);
    }
    return wrapSvg(body, w, h, t);
  }
  var TOOLS = {
    collinear_segments: renderCollinearSegments,
    rays_on_angle: renderRaysOnAngle,
    intersecting_lines: renderIntersectingLines,
    clock_angle: renderClockAngle,
    parallel_transversal: renderParallelTransversal,
    parallel_zigzag: renderParallelZigzag,
    paper_fold: renderPaperFold,
    point_line_plane: renderPointLinePlane,
    solid_3d: renderSolid3D,
    net_3d: renderNet3D
  };
  function renderFigure(toolName, input) {
    var fn = TOOLS[toolName];
    if (!fn) {
      throw new Error('Unknown figure toolName: ' + toolName);
    }
    var safeInput = input || {};
    var theme = getTheme(safeInput);
    return fn(safeInput, theme);
  }
  var api = {
    renderFigure: renderFigure,
    TOOLS: Object.keys(TOOLS)
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.FigureTools = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
;FIGSTYLE.install(module);
;(window.FIGS=window.FIGS||{})['m1_basic']=module.exports.renderFigure;})();
