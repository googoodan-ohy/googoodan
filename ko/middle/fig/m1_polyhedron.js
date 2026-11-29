
(function(){var module={exports:{}},exports=module.exports;
'use strict';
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
;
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
const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.4;
const HIDDEN_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const WATER_GRAY = '#CBD5E1';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";
const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
  shadeDeep: '#93c5fd',
  groups: ['#16a34a', '#ea580c', '#7c3aed']
};
function createTheme(spec) {
  const mode = spec && spec.theme === 'color' ? 'color' : 'bw';
  const isColor = mode === 'color';
  const groupMap = {};
  let groupIndex = 0;
  return {
    mode,
    isColor,
    outline: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    unknown: isColor ? COLOR_PALETTE.unknown : DEFAULT_STROKE,
    given: isColor ? COLOR_PALETTE.given : DEFAULT_STROKE,
    pointText: isColor ? COLOR_PALETTE.pointText : DEFAULT_STROKE,
    rightAngle: isColor ? COLOR_PALETTE.outline : DEFAULT_STROKE,
    shade: isColor ? COLOR_PALETTE.shade : SHADE_GRAY,
    shadeWater: isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY,
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveFill(shade, fill) {
      if (shade === 'water') {
        return isColor ? COLOR_PALETTE.shadeDeep : WATER_GRAY;
      }
      if (shade === 'gray' || shade === true) {
        return isColor ? COLOR_PALETTE.shade : SHADE_GRAY;
      }
      if (isColor && (fill === SHADE_GRAY || fill === 'gray' || fill === 'lightgray')) {
        return COLOR_PALETTE.shade;
      }
      return fill || 'none';
    },
    classifyLabel(label) {
      if (!isColor) return DEFAULT_STROKE;
      const s = String(label == null ? '' : label).trim();
      if (!s) return DEFAULT_STROKE;
      const stripped = s
        .replace(/(?:^|[\d\s.])(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
}
function rad(deg) {
  return (deg * Math.PI) / 180;
}
function fmt(n) {
  return Number(Number(n).toFixed(2));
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
function vecAdd(a, b) {
  return { x: a.x + b.x, y: a.y + b.y };
}
function vecScale(v, s) {
  return { x: v.x * s, y: v.y * s };
}
function vecLen(v) {
  return Math.hypot(v.x, v.y);
}
function vecUnit(v) {
  const l = vecLen(v) || 1;
  return { x: v.x / l, y: v.y / l };
}
function createBounds() {
  return { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
}
function expandBounds(b, x, y, pad) {
  const p = pad || 0;
  if (!isFinite(x) || !isFinite(y)) return;
  if (x - p < b.minX) b.minX = x - p;
  if (y - p < b.minY) b.minY = y - p;
  if (x + p > b.maxX) b.maxX = x + p;
  if (y + p > b.maxY) b.maxY = y + p;
}
function wrapSvg(elements, bounds, options) {
  const opts = options || {};
  const pad = opts.padding != null ? opts.padding : 24;
  const minX = isFinite(bounds.minX) ? bounds.minX - pad : 0;
  const minY = isFinite(bounds.minY) ? bounds.minY - pad : 0;
  const maxX = isFinite(bounds.maxX) ? bounds.maxX + pad : 260;
  const maxY = isFinite(bounds.maxY) ? bounds.maxY + pad : 220;
  const vbW = Math.max(80, fmt(maxX - minX));
  const vbH = Math.max(80, fmt(maxY - minY));
  const width = vbW;
  const height = vbH;
  const bg = opts.background
    ? `<rect x="${fmt(minX)}" y="${fmt(minY)}" width="${vbW}" height="${vbH}" fill="${opts.background}" />`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${fmt(minX)} ${fmt(minY)} ${vbW} ${vbH}" width="${width}" height="${height}">
  ${bg}
  ${elements.filter(Boolean).join('\n  ')}
</svg>`;
}
function renderMathText(text, x, y, options) {
  const opts = options || {};
  const fontSize = opts.fontSize || 15;
  const anchor = opts.anchor || 'middle';
  const baseline = opts.baseline || 'central';
  const forceItalic = Boolean(opts.italic);
  const fill = opts.fill || DEFAULT_STROKE;
  const raw = String(text).replace(/ /g, String.fromCharCode(160));
  let inner = '';
  if (forceItalic) {
    inner = `<tspan font-style="italic">${escapeXml(raw)}</tspan>`;
  } else {
    const tokenRegex = /(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m|[A-Za-z]+|[^A-Za-z]+)/g;
    const tokens = raw.match(tokenRegex) || [raw];
    inner = tokens
      .map((tok) => {
        if (/^(cm³|cm²|mm³|mm²|m³|m²|cm|mm|m)$/.test(tok)) {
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
  const common = `x="${fmt(tx)}" y="${fmt(y)}" font-family="${SERIF_FONT}" font-size="${fontSize}" text-anchor="${ta}" dominant-baseline="${baseline}"`;
  return `<text ${common} fill="#FFFFFF" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round">${inner}</text><text ${common} fill="${fill}">${inner}</text>`;
}
function renderLine(p1, p2, color, sw, dashed) {
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}
function renderPolygonShape(pts, fill, stroke, sw, dashed) {
  const str = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<polygon points="${str}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${dash} />`;
}
function renderTicks(p1, p2, count, color) {
  const n = count || 1;
  const half = 5;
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
    out.push(renderLine(a, b, strokeCol, MARK_STROKE_WIDTH, false));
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
function renderRightAngle(vertex, p1, p2, size, color) {
  const s = size || 9;
  const u1 = vecUnit(vecSub(p1, vertex));
  const u2 = vecUnit(vecSub(p2, vertex));
  const c1 = vecAdd(vertex, vecScale(u1, s));
  const c2 = vecAdd(c1, vecScale(u2, s));
  const c3 = vecAdd(vertex, vecScale(u2, s));
  return `<polyline points="${fmt(c1.x)},${fmt(c1.y)} ${fmt(c2.x)},${fmt(c2.y)} ${fmt(c3.x)},${fmt(c3.y)}" fill="none" stroke="${color}" stroke-width="${MARK_STROKE_WIDTH}" stroke-linejoin="miter" />`;
}
function renderAngleArc(vertex, pFrom, pTo, spec, bounds, th) {
  const u1 = vecUnit(vecSub(pFrom, vertex));
  const u2 = vecUnit(vecSub(pTo, vertex));
  let a1 = Math.atan2(u1.y, u1.x);
  let a2 = Math.atan2(u2.y, u2.x);
  const twoPi = Math.PI * 2;
  let diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  if (diff > Math.PI) {
    const tmp = a1;
    a1 = a2;
    a2 = tmp;
    diff = (((a2 - a1) % twoPi) + twoPi) % twoPi;
  }
  const r = spec.radius || 18;
  const sx = vertex.x + r * Math.cos(a1);
  const sy = vertex.y + r * Math.sin(a1);
  const ex = vertex.x + r * Math.cos(a1 + diff);
  const ey = vertex.y + r * Math.sin(a1 + diff);
  const large = diff > Math.PI ? 1 : 0;
  const labelCol = spec.label ? th.classifyLabel(spec.label) : null;
  const markCol = spec.mark ? th.getGroupColor(`angle-${spec.mark}`) : null;
  const arcCol = markCol || labelCol || th.outline;
  const out = [
    `<path d="M ${fmt(sx)} ${fmt(sy)} A ${fmt(r)} ${fmt(r)} 0 ${large} 1 ${fmt(ex)} ${fmt(ey)}" fill="none" stroke="${arcCol}" stroke-width="${MARK_STROKE_WIDTH}" />`
  ];
  if (spec.label) {
    const mid = a1 + diff / 2;
    const ld = spec.labelDistance || r + 14;
    const lx = vertex.x + ld * Math.cos(mid) + (spec.dx || 0);
    const ly = vertex.y + ld * Math.sin(mid) + (spec.dy || 0);
    expandBounds(bounds, lx, ly, 16);
    out.push(renderMathText(spec.label, lx, ly, { fontSize: spec.fontSize || 14, fill: labelCol }));
  }
  return out.join('\n  ');
}
function renderCurvedDim(p1, p2, label, curveOffset, labelOffset, bounds, th, opts) {
  const o = opts || {};
  const d = vecUnit(vecSub(p2, p1));
  const perp = { x: -d.y, y: d.x };
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const cOff = curveOffset != null ? curveOffset : 16;
  const ctrl = vecAdd(mid, vecScale(perp, cOff));
  const apex = vecAdd(mid, vecScale(perp, cOff * 0.5));
  const lOff = labelOffset != null ? labelOffset : (cOff >= 0 ? 12 : -12);
  const lPos = {
    x: apex.x + perp.x * lOff + (o.dx || 0),
    y: apex.y + perp.y * lOff + (o.dy || 0)
  };
  const col = o.color || th.classifyLabel(label);
  expandBounds(bounds, ctrl.x, ctrl.y, 12);
  expandBounds(bounds, lPos.x, lPos.y, 18);
  const path = `<path d="M ${fmt(p1.x)} ${fmt(p1.y)} Q ${fmt(ctrl.x)} ${fmt(ctrl.y)} ${fmt(p2.x)} ${fmt(p2.y)}" fill="none" stroke="${col}" stroke-width="1.2" stroke-dasharray="3,3" />`;
  return path + '\n  ' + renderMathText(label, lPos.x, lPos.y, { fontSize: o.fontSize || 14, fill: col });
}
function renderRotationAxis(x, yTop, yBot, label, bounds, th) {
  expandBounds(bounds, x, yTop - 16, 12);
  expandBounds(bounds, x, yBot + 8, 8);
  const axisLine = renderLine({ x, y: yTop }, { x, y: yBot }, th.outline, DEFAULT_STROKE_WIDTH, false);
  const ay = yTop + 14;
  const loopPath = `<path d="M ${fmt(x - 10)} ${fmt(ay - 2)} C ${fmt(x - 14)} ${fmt(ay + 5)}, ${fmt(x + 14)} ${fmt(ay + 5)}, ${fmt(x + 10)} ${fmt(ay - 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" />`;
  const arrowHead = `<polyline points="${fmt(x + 6)},${fmt(ay - 4)} ${fmt(x + 10)},${fmt(ay - 2)} ${fmt(x + 9)},${fmt(ay + 2)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />`;
  const axisTxt = renderMathText(label || 'l', x + 10, yTop - 6, { fontSize: 16, italic: true, fill: th.pointText });
  return [axisLine, loopPath, arrowHead, axisTxt].join('\n  ');
}
function renderEllipseArc(cx, cy, rx, ry, isTopHalf, color, sw, dashed) {
  const sweep = isTopHalf ? 1 : 0;
  const dash = dashed ? ' stroke-dasharray="4,4"' : '';
  return `<path d="M ${fmt(cx - rx)} ${fmt(cy)} A ${fmt(rx)} ${fmt(ry)} 0 0 ${sweep} ${fmt(cx + rx)} ${fmt(cy)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"${dash} />`;
}
function drawPolyhedron(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const kind = spec.kind || 'prism';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const pointMap = {};
  if (kind === 'cube' || kind === 'cuboid') {
    const w = spec.width || (kind === 'cube' ? 88 : 104);
    const h = spec.height || (kind === 'cube' ? 88 : 74);
    const dx = spec.depthX != null ? spec.depthX : 34;
    const dy = spec.depthY != null ? spec.depthY : -24;
    const x0 = cx - w / 2 - dx / 2;
    const y0 = cy - h / 2 - dy / 2;
    const FBL = { x: x0, y: y0 + h };
    const FBR = { x: x0 + w, y: y0 + h };
    const FTR = { x: x0 + w, y: y0 };
    const FTL = { x: x0, y: y0 };
    const BBL = { x: FBL.x + dx, y: FBL.y + dy };
    const BBR = { x: FBR.x + dx, y: FBR.y + dy };
    const BTR = { x: FTR.x + dx, y: FTR.y + dy };
    const BTL = { x: FTL.x + dx, y: FTL.y + dy };
    Object.assign(pointMap, { A: BTL, B: FTL, C: FTR, D: BTR, E: BBL, F: FBL, G: FBR, H: BBR });
    [FBL, FBR, FTR, FTL, BBL, BBR, BTR, BTL].forEach((p) => expandBounds(bounds, p.x, p.y, 8));
    if (shadeFill !== 'none') {
      els.push(
        renderPolygonShape([FTL, FTR, FBR, FBL], shadeFill, 'none', 0, false),
        renderPolygonShape([FTL, BTL, BTR, FTR], shadeFill, 'none', 0, false),
        renderPolygonShape([FTR, BTR, BBR, FBR], shadeFill, 'none', 0, false)
      );
    }
    els.push(
      renderLine(BTL, BBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, FBL, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(BBL, BBR, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    els.push(
      renderPolygonShape([FTL, FTR, FBR, FBL], 'none', th.outline, sw, false),
      renderLine(FTL, BTL, th.outline, sw, false),
      renderLine(FTR, BTR, th.outline, sw, false),
      renderLine(FBR, BBR, th.outline, sw, false),
      renderLine(BTL, BTR, th.outline, sw, false),
      renderLine(BTR, BBR, th.outline, sw, false)
    );
  } else {
    const sides = spec.sides || 4;
    const rx = spec.radiusX || 68;
    const ry = spec.radiusY || 22;
    const h = spec.height || 92;
    const startDeg = spec.startAngle != null ? spec.startAngle : sides === 4 ? 135 : sides === 3 ? 115 : 180 / sides + 90;
    function ringPts(centerX, centerY, rX, rY) {
      if (Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3) {
        return spec.baseOffsets.map((o) => ({ x: centerX + o.x, y: centerY + o.y }));
      }
      const arr = [];
      for (let i = 0; i < sides; i++) {
        const a = rad(startDeg + (360 * i) / sides);
        arr.push({ x: centerX + rX * Math.cos(a), y: centerY + rY * Math.sin(a) });
      }
      return arr;
    }
    const effectiveSides = Array.isArray(spec.baseOffsets) && spec.baseOffsets.length >= 3 ? spec.baseOffsets.length : sides;
    const botY = cy + h / 2;
    const topY = cy - h / 2;
    const bot = ringPts(cx, botY, rx, ry);
    const isFrontEdge = (p1, p2, allPts) => {
      const minY = Math.min(...allPts.map((p) => p.y));
      const midY = (p1.y + p2.y) / 2;
      const cY = allPts.reduce((s, p) => s + p.y, 0) / allPts.length;
      return midY >= cY - (cY - minY) * 0.25;
    };
    if (kind === 'pyramid') {
      const apex = { x: cx + (spec.apexDx || 0), y: topY };
      pointMap.O = apex;
      bot.forEach((p, idx) => {
        pointMap[`B${idx + 1}`] = p;
        expandBounds(bounds, p.x, p.y, 8);
      });
      expandBounds(bounds, apex.x, apex.y, 8);
      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });
      if (shadeFill !== 'none') {
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([apex, bot[i], bot[j]], shadeFill, 'none', 0, false));
          }
        }
      }
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(apex, bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }
      if (spec.showHeight) {
        const foot = { x: cx, y: botY };
        pointMap.H = foot;
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[maxIdx], 9, th.rightAngle)
        );
        if (spec.heightLabel) {
          els.push(renderCurvedDim(apex, foot, spec.heightLabel, -16, -14, bounds, th));
        }
      }
      if (spec.slantHeightLabel) {
        const iA = 0;
        const iB = 1 % effectiveSides;
        const foot = { x: (bot[iA].x + bot[iB].x) / 2, y: (bot[iA].y + bot[iB].y) / 2 };
        els.push(
          renderLine(apex, foot, th.outline, HIDDEN_STROKE_WIDTH, false),
          renderRightAngle(foot, apex, bot[iB], 8, th.rightAngle),
          renderCurvedDim(apex, foot, spec.slantHeightLabel, 14, 14, bounds, th)
        );
      }
    } else {
      const topScale = kind === 'frustum' ? (spec.topScale || 0.62) : 1;
      const top = ringPts(cx, topY, rx * topScale, ry * topScale);
      bot.forEach((p, i) => {
        pointMap[`B${i + 1}`] = p;
        pointMap[`T${i + 1}`] = top[i];
        expandBounds(bounds, p.x, p.y, 8);
        expandBounds(bounds, top[i].x, top[i].y, 8);
      });
      let minIdx = 0;
      let maxIdx = 0;
      bot.forEach((p, i) => {
        if (p.x < bot[minIdx].x) minIdx = i;
        if (p.x > bot[maxIdx].x) maxIdx = i;
      });
      if (shadeFill !== 'none') {
        els.push(renderPolygonShape(top, shadeFill, 'none', 0, false));
        for (let i = 0; i < effectiveSides; i++) {
          const j = (i + 1) % effectiveSides;
          if (isFrontEdge(bot[i], bot[j], bot)) {
            els.push(renderPolygonShape([top[i], top[j], bot[j], bot[i]], shadeFill, 'none', 0, false));
          }
        }
      }
      for (let i = 0; i < effectiveSides; i++) {
        const j = (i + 1) % effectiveSides;
        const front = isFrontEdge(bot[i], bot[j], bot);
        els.push(renderLine(bot[i], bot[j], th.outline, front ? sw : HIDDEN_STROKE_WIDTH, !front));
      }
      const cY = bot.reduce((s, p) => s + p.y, 0) / effectiveSides;
      for (let i = 0; i < effectiveSides; i++) {
        const visible = i === minIdx || i === maxIdx || bot[i].y >= cY;
        els.push(renderLine(top[i], bot[i], th.outline, visible ? sw : HIDDEN_STROKE_WIDTH, !visible));
      }
      els.push(renderPolygonShape(top, 'none', th.outline, sw, false));
    }
  }
  const rAngles = spec.rightAngles || [];
  for (let i = 0; i < rAngles.length; i++) {
    const ra = rAngles[i];
    const v = pointMap[ra.vertex] || ra.vertex;
    const p1 = pointMap[ra.from] || ra.from;
    const p2 = pointMap[ra.to] || ra.to;
    if (v && p1 && p2) {
      els.push(renderRightAngle(v, p1, p2, ra.size || 9, th.rightAngle));
    }
  }
  const dims = spec.dimensions || [];
  for (let i = 0; i < dims.length; i++) {
    const dm = dims[i];
    const p1 = typeof dm.from === 'string' ? pointMap[dm.from] : dm.from;
    const p2 = typeof dm.to === 'string' ? pointMap[dm.to] : dm.to;
    if (p1 && p2) {
      els.push(renderCurvedDim(p1, p2, dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
    }
  }
  const labels = spec.labels || [];
  for (let i = 0; i < labels.length; i++) {
    const lb = labels[i];
    const p = typeof lb.point === 'string' ? pointMap[lb.point] : lb.point;
    if (p) {
      let lx = p.x + (lb.dx || 0);
      let ly = p.y + (lb.dy || 0);
      if (lb.dx == null && lb.dy == null) {
        const all = Object.keys(pointMap).map((k) => pointMap[k]);
        if (all.length) {
          const c = { x: all.reduce((s, q) => s + q.x, 0) / all.length, y: all.reduce((s, q) => s + q.y, 0) / all.length };
          const o = vecUnit(vecSub(p, c));
          lx += o.x * 13; ly += o.y * 13;
        }
      }
      expandBounds(bounds, lx, ly, 12);
      els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: 15, italic: true, fill: th.pointText }));
    }
  }
  return wrapSvg(els, bounds, spec);
}
function drawRevolutionSolid(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const shape = spec.shape || 'cylinder';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  if (shape === 'cylinder' || shape === 'obliqueCylinder') {
    const rx = spec.radius || 52;
    const ry = spec.ry || Math.round(rx * 0.3);
    const h = spec.height || 92;
    const skew = shape === 'obliqueCylinder' ? (spec.skew || 24) : 0;
    const topCx = cx - skew / 2;
    const botCx = cx + skew / 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, Math.min(topCx, botCx) - rx, topY - ry, 10);
    expandBounds(bounds, Math.max(topCx, botCx) + rx, botY + ry, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(topCx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(topCx + rx)} ${fmt(topY)} L ${fmt(botCx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(botCx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(topCx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(botCx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(botCx, botY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: topCx - rx, y: topY }, { x: botCx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, th.outline, sw, false)
    );
    if (spec.showTopCenter) {
      els.push(`<circle cx="${fmt(topCx)}" cy="${fmt(topY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.showBotCenter) {
      els.push(`<circle cx="${fmt(botCx)}" cy="${fmt(botY)}" r="2.5" fill="${th.pointText}" />`);
    }
    if (spec.radiusLabel) {
      const pO = spec.radiusOnTop ? { x: topCx, y: topY } : { x: botCx, y: botY };
      const pR = { x: pO.x + rx, y: pO.y };
      els.push(
        `<circle cx="${fmt(pO.x)}" cy="${fmt(pO.y)}" r="2.5" fill="${th.pointText}" />`,
        renderLine(pO, pR, th.outline, 1.5, false),
        renderCurvedDim(pO, pR, spec.radiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      const yD = spec.diameterOnTop ? topY : botY;
      const cD = spec.diameterOnTop ? topCx : botCx;
      els.push(
        `<circle cx="${fmt(cD)}" cy="${fmt(yD)}" r="2.5" fill="${th.pointText}" />`,
        renderLine({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, th.outline, 1.5, false),
        renderCurvedDim({ x: cD - rx, y: yD }, { x: cD + rx, y: yD }, spec.diameterLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(
        renderCurvedDim({ x: topCx + rx, y: topY }, { x: botCx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.stringTurns) {
      const turns = spec.stringTurns;
      const A = { x: botCx - rx, y: botY };
      const B = { x: topCx - rx, y: topY };
      const segH = h / turns;
      for (let t = 0; t < turns; t++) {
        const yS = botY - t * segH;
        const yM = yS - segH * 0.5;
        const yE = yS - segH;
        els.push(
          `<path d="M ${fmt(cx - rx)} ${fmt(yS)} Q ${fmt(cx + rx * 1.15)} ${fmt(yS - segH * 0.12)} ${fmt(cx + rx)} ${fmt(yM)}" fill="none" stroke="${th.unknown}" stroke-width="1.8" />`,
          `<path d="M ${fmt(cx + rx)} ${fmt(yM)} Q ${fmt(cx - rx * 1.15)} ${fmt(yE + segH * 0.12)} ${fmt(cx - rx)} ${fmt(yE)}" fill="none" stroke="${th.unknown}" stroke-width="1.5" stroke-dasharray="4,3" />`
        );
      }
      expandBounds(bounds, A.x - 16, A.y, 12);
      expandBounds(bounds, B.x - 16, B.y, 12);
      els.push(
        renderMathText('A', A.x - 12, A.y, { fontSize: 15, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 12, B.y, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'hollowCylinder') {
    const rx = spec.radius || 58;
    const rIn = spec.innerRadius || 28;
    const ry = Math.round(rx * 0.3);
    const ryIn = Math.round(rIn * 0.3);
    const h = spec.height || 92;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, topY - ry, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rx)} ${fmt(topY)} A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(cx + rx)} ${fmt(topY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(botY)}" rx="${fmt(rIn)}" ry="${fmt(ryIn)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`,
      renderLine({ x: cx - rx, y: topY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx - rIn, y: topY }, { x: cx - rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: botY }, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.innerRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rx, y: topY }, th.outline, 1.3, false),
        renderLine({ x: cx, y: topY }, { x: cx, y: topY - 22 }, th.outline, 1, false),
        renderLine({ x: cx + rIn, y: topY }, { x: cx + rIn, y: topY - 22 }, th.outline, 1, false),
        renderMathText(spec.innerRadiusLabel, cx + rIn / 2, topY - 26, { fontSize: 13, fill: th.classifyLabel(spec.innerRadiusLabel) })
      );
      expandBounds(bounds, cx, topY - 34, 8);
    }
    if (spec.thicknessLabel) {
      els.push(
        renderLine({ x: cx + rx, y: topY }, { x: cx + rx, y: topY - 22 }, th.outline, 1, false),
        renderMathText(spec.thicknessLabel, cx + (rIn + rx) / 2, topY - 26, { fontSize: 13, fill: th.classifyLabel(spec.thicknessLabel) })
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: topY }, { x: cx + rx, y: botY }, spec.heightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'halfCylinder') {
    const r = spec.radius || 38;
    const l = spec.length || 92;
    const dx = 48;
    const dy = -34;
    const F1 = { x: cx - r - dx / 2, y: cy + 28 };
    const F2 = { x: F1.x + 2 * r, y: F1.y };
    const B1 = { x: F1.x + dx, y: F1.y + dy };
    const B2 = { x: F2.x + dx, y: F2.y + dy };
    const scale = l / 92;
    void scale;
    [F1, F2, B1, B2, { x: B1.x, y: B1.y - r }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    const ry = r * 0.95;
    const t = Math.PI - Math.atan((dx * ry) / (-dy * r));
    const C1 = { x: (F1.x + F2.x) / 2, y: F1.y };
    const C2 = { x: C1.x + dx, y: C1.y + dy };
    const T1 = { x: C1.x + r * Math.cos(t), y: C1.y - ry * Math.sin(t) };
    const T2 = { x: C2.x + r * Math.cos(t), y: C2.y - ry * Math.sin(t) };
    const arc = (a, b, sweep) => `M ${fmt(a.x)} ${fmt(a.y)} A ${fmt(r)} ${fmt(ry)} 0 0 ${sweep} ${fmt(b.x)} ${fmt(b.y)}`;
    const path = (d, w, dash) => `<path d="${d}" fill="none" stroke="${th.outline}" stroke-width="${w}"${dash ? ' stroke-dasharray="4,4"' : ''} />`;
    if (shadeFill !== 'none') {
      els.push(
        `<path d="${arc(F1, T1, 1)} L ${fmt(T2.x)} ${fmt(T2.y)} A ${fmt(r)} ${fmt(ry)} 0 0 1 ${fmt(B2.x)} ${fmt(B2.y)} L ${fmt(F2.x)} ${fmt(F2.y)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      path(arc(B1, T2, 1), HIDDEN_STROKE_WIDTH, true),
      renderLine(F1, B1, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B1, B2, th.outline, HIDDEN_STROKE_WIDTH, true),
      path(arc(F1, F2, 1), sw, false),
      path(arc(T2, B2, 1), sw, false),
      renderLine(T1, T2, th.outline, sw, false),
      renderLine(F1, F2, th.outline, sw, false),
      renderLine(F2, B2, th.outline, sw, false)
    );
    if (spec.diameterLabel) {
      els.push(renderCurvedDim(F1, F2, spec.diameterLabel, 14, 12, bounds, th));
    }
    if (spec.lengthLabel) {
      els.push(renderCurvedDim(F2, B2, spec.lengthLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'cone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false)
    );
    if (spec.showHeight) {
      const O = { x: cx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(apex, O, th.outline, HIDDEN_STROKE_WIDTH, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 9, th.rightAngle)
      );
      if (spec.heightLabel) {
        els.push(renderCurvedDim(apex, O, spec.heightLabel, 18, 16, bounds, th));
      }
    }
    if (spec.radiusLabel) {
      const O = { x: cx, y: botY };
      const R = { x: cx + rx, y: botY };
      els.push(
        `<circle cx="${fmt(O.x)}" cy="${fmt(O.y)}" r="2.4" fill="${th.pointText}" />`,
        renderLine(O, R, th.outline, 1.5, false),
        renderCurvedDim(O, R, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.diameterLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx - rx, y: botY }, { x: cx + rx, y: botY }, spec.diameterLabel, -14, -12, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + rx, y: botY }, spec.slantLabel, -16, -14, bounds, th));
    }
    if (spec.stringPath) {
      const P = { x: cx - rx, y: botY };
      els.push(
        `<path d="M ${fmt(P.x)} ${fmt(P.y)} Q ${fmt(cx + rx * 0.4)} ${fmt(botY + 4)} ${fmt(cx + rx * 0.65)} ${fmt(botY - 12)}" fill="none" stroke="${th.unknown}" stroke-width="1.6" />`,
        `<path d="M ${fmt(P.x)} ${fmt(P.y)} Q ${fmt(cx + rx * 0.1)} ${fmt(botY - 22)} ${fmt(cx + rx * 0.65)} ${fmt(botY - 12)}" fill="none" stroke="${th.unknown}" stroke-width="1.4" stroke-dasharray="4,3" />`,
        renderMathText('P', P.x - 10, P.y + 4, { fontSize: 15, italic: true, fill: th.pointText })
      );
    }
  } else if (shape === 'coneFrustum') {
    const rBot = spec.radius || 58;
    const rTop = spec.topRadius || 30;
    const ryBot = Math.round(rBot * 0.28);
    const ryTop = Math.round(rTop * 0.28);
    const h = spec.height || 66;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rBot, y: botY }, th.outline, sw, false)
    );
    if (spec.showGhostApex) {
      const ghostH = (h * rTop) / Math.max(4, rBot - rTop);
      const apex = { x: cx, y: topY - ghostH };
      expandBounds(bounds, apex.x, apex.y, 10);
      els.push(
        renderLine(apex, { x: cx - rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderLine(apex, { x: cx + rTop, y: topY }, th.outline, HIDDEN_STROKE_WIDTH, true)
      );
      if (spec.ghostSlantLabel) {
        els.push(renderCurvedDim(apex, { x: cx - rTop, y: topY }, spec.ghostSlantLabel, 14, 14, bounds, th));
      }
      if (spec.showAxis) {
        els.push(
          renderLine(apex, { x: cx, y: botY }, th.outline, 1.4, false),
          renderRightAngle({ x: cx, y: topY }, apex, { x: cx + rTop, y: topY }, 7, th.rightAngle),
          renderRightAngle({ x: cx, y: botY }, apex, { x: cx + rBot, y: botY }, 8, th.rightAngle)
        );
      }
    }
    if (spec.heightLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx, y: botY }, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: botY }, { x: cx, y: topY }, { x: cx + rBot, y: botY }, 8, th.rightAngle),
        renderCurvedDim({ x: cx, y: topY }, { x: cx, y: botY }, spec.heightLabel, -16, -14, bounds, th)
      );
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(topY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, -10, -(ryTop + 8), bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.3" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.5, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim({ x: cx - rTop, y: topY }, { x: cx - rBot, y: botY }, spec.slantLabel, 16, 14, bounds, th));
    }
  } else if (shape === 'sphere' || shape === 'hemisphere') {
    const r = spec.radius || 64;
    const ry = Math.round(r * 0.32);
    expandBounds(bounds, cx - r, cy - r, 10);
    expandBounds(bounds, cx + r, cy + r, 10);
    if (shape === 'sphere') {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
        renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
      );
      if (spec.diameterLabel) {
        els.push(
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.3, false),
          renderMathText(spec.diameterLabel, cx, cy - 11, { fontSize: 14, fill: th.classifyLabel(spec.diameterLabel) })
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.5" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else {
      const bowl = Boolean(spec.bowl);
      if (bowl) {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="${shadeFill === 'none' ? '#FFFFFF' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
        );
      } else {
        els.push(
          `<path d="M ${fmt(cx - r)} ${fmt(cy)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(cy)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
          renderEllipseArc(cx, cy, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
          renderEllipseArc(cx, cy, r, ry, false, th.outline, sw, false)
        );
      }
      if (spec.diameterLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx - r, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx - r, y: cy }, { x: cx + r, y: cy }, spec.diameterLabel, 14, 12, bounds, th)
        );
      }
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.4, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (shape === 'sphereSlice') {
    const r = spec.radius || 66;
    const O = { x: cx - 18, y: cy - 16 };
    const T = { x: O.x, y: O.y - r * 0.0 };
    void T;
    const R = { x: O.x + r, y: O.y };
    const F = { x: O.x + r * 0.42, y: O.y + r * 0.44 };
    const B = { x: O.x, y: O.y + r };
    [O, R, F, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(R.x)} ${fmt(R.y)} A ${fmt(r * 0.85)} ${fmt(r * 0.35)} 0 0 1 ${fmt(F.x)} ${fmt(F.y)} Z" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, F, th.outline, sw, false),
      `<path d="M ${fmt(F.x)} ${fmt(F.y)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(B.x)} ${fmt(B.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderRightAngle(O, R, F, 8, th.rightAngle),
      renderRightAngle(O, F, B, 8, th.rightAngle)
    );
    if (spec.radiusLabel || spec.diameterLabel) {
      const lb = spec.diameterLabel || spec.radiusLabel;
      els.push(renderCurvedDim(O, B, lb, -18, -16, bounds, th));
    }
  } else if (shape === 'stackedCylinders') {
    const rBot = spec.botRadius || 60;
    const hBot = spec.botHeight || 56;
    const rTop = spec.topRadius || 34;
    const hTop = spec.topHeight || 42;
    const ryBot = Math.round(rBot * 0.3);
    const ryTop = Math.round(rTop * 0.3);
    const botY = cy + hBot / 2 + 12;
    const midY = botY - hBot;
    const topY = midY - hTop;
    expandBounds(bounds, cx - rBot, topY - ryTop, 10);
    expandBounds(bounds, cx + rBot, botY + ryBot, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(cx - rBot)} ${fmt(midY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 1 1 ${fmt(cx + rBot)} ${fmt(midY)} L ${fmt(cx + rBot)} ${fmt(botY)} A ${fmt(rBot)} ${fmt(ryBot)} 0 0 1 ${fmt(cx - rBot)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
        `<path d="M ${fmt(cx - rTop)} ${fmt(topY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 1 1 ${fmt(cx + rTop)} ${fmt(topY)} L ${fmt(cx + rTop)} ${fmt(midY)} A ${fmt(rTop)} ${fmt(ryTop)} 0 0 1 ${fmt(cx - rTop)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      `<ellipse cx="${fmt(cx)}" cy="${fmt(midY)}" rx="${fmt(rBot)}" ry="${fmt(ryBot)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, rBot, ryBot, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rBot, ryBot, false, th.outline, sw, false),
      renderLine({ x: cx - rBot, y: midY }, { x: cx - rBot, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, th.outline, sw, false),
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(rTop)}" ry="${fmt(ryTop)}" fill="${shadeFill === 'none' ? 'none' : shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, midY, rTop, ryTop, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rTop, ryTop, false, th.outline, sw, false),
      renderLine({ x: cx - rTop, y: topY }, { x: cx - rTop, y: midY }, th.outline, sw, false),
      renderLine({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, th.outline, sw, false)
    );
    if (spec.topRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: topY }, { x: cx + rTop, y: topY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: topY }, { x: cx + rTop, y: topY }, spec.topRadiusLabel, 14, 12, bounds, th)
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rBot, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rBot, y: botY }, spec.botRadiusLabel, 10, ryBot + 8, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rTop, y: topY }, { x: cx + rTop, y: midY }, spec.topHeightLabel, -14, -12, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rBot, y: midY }, { x: cx + rBot, y: botY }, spec.botHeightLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'cylinderWithCone') {
    const rx = spec.radius || 54;
    const ry = Math.round(rx * 0.28);
    const cylH = spec.cylHeight || 48;
    const coneH = spec.coneHeight || 62;
    const botY = cy + (cylH + coneH) / 2 - 12;
    const midY = botY - cylH;
    const apex = { x: cx, y: midY - coneH };
    expandBounds(bounds, cx - rx, apex.y, 10);
    expandBounds(bounds, cx + rx, botY + ry, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(midY)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} L ${fmt(cx - rx)} ${fmt(midY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderEllipseArc(cx, midY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, midY, rx, ry, false, th.outline, sw, false),
      renderLine({ x: cx - rx, y: midY }, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: midY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: midY }, th.outline, sw, false)
    );
    if (spec.totalHeightLabel) {
      const O = { x: cx, y: botY };
      els.push(
        renderLine(apex, O, th.outline, 1.4, false),
        renderRightAngle(O, apex, { x: cx + rx, y: botY }, 8, th.rightAngle),
        renderCurvedDim(apex, O, spec.totalHeightLabel, 18, 16, bounds, th)
      );
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + rx, y: midY }, spec.slantLabel, -14, -14, bounds, th));
    }
    if (spec.cylHeightLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: midY }, { x: cx + rx, y: botY }, spec.cylHeightLabel, -16, -14, bounds, th));
    }
    if (spec.radiusLabel) {
      els.push(
        renderLine({ x: cx, y: botY }, { x: cx + rx, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + rx, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
  } else if (shape === 'cylinderWithSphere') {
    const r = spec.radius || 54;
    const ry = Math.round(r * 0.28);
    const h = r * 2;
    const topY = cy - h / 2;
    const botY = cy + h / 2;
    expandBounds(bounds, cx - r, topY - ry, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    const sphFill = th.resolveFill(spec.sphereShade !== undefined ? spec.sphereShade : 'gray', null);
    els.push(
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${sphFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<ellipse cx="${fmt(cx)}" cy="${fmt(topY)}" rx="${fmt(r)}" ry="${fmt(ry)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      renderLine({ x: cx - r, y: topY }, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine({ x: cx + r, y: topY }, { x: cx + r, y: botY }, th.outline, sw, false)
    );
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(botY)}" r="2.4" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: botY }, { x: cx + r, y: botY }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, -14, -12, bounds, th)
      );
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim({ x: cx + r, y: topY }, { x: cx + r, y: botY }, spec.heightLabel, -18, -14, bounds, th));
    }
  } else if (shape === 'hemisphereWithCone') {
    const r = spec.radius || 58;
    const ry = Math.round(r * 0.28);
    const apex = { x: cx, y: cy + 28 - r };
    const botY = cy + 28;
    expandBounds(bounds, cx - r, apex.y, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    els.push(
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(r)} 0 0 1 ${fmt(cx + r)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + r)} ${fmt(botY)} L ${fmt(cx - r)} ${fmt(botY)} Z" fill="#FFFFFF" fill-opacity="0.7" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, r, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx, y: botY }, th.outline, 1.4, false),
      renderRightAngle({ x: cx, y: botY }, apex, { x: cx + r, y: botY }, 8, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(renderCurvedDim({ x: cx, y: botY }, { x: cx + r, y: botY }, spec.radiusLabel, -14, -12, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(apex, { x: cx + r, y: botY }, spec.slantLabel, -16, -14, bounds, th));
    }
  } else if (shape === 'doubleCone') {
    const rx = spec.radius || 50;
    const ry = Math.round(rx * 0.26);
    const hTop = spec.topHeight || 62;
    const hBot = spec.botHeight || 62;
    const topApex = { x: cx, y: cy - hTop };
    const botApex = { x: cx, y: cy + hBot };
    expandBounds(bounds, cx - rx, topApex.y, 10);
    expandBounds(bounds, cx + rx, botApex.y, 10);
    if (shadeFill !== 'none') {
      els.push(renderPolygonShape([topApex, { x: cx + rx, y: cy }, botApex, { x: cx - rx, y: cy }], shadeFill, 'none', 0, false));
    }
    els.push(
      renderEllipseArc(cx, cy, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, cy, rx, ry, false, th.outline, sw, false),
      renderLine(topApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(topApex, { x: cx + rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx - rx, y: cy }, th.outline, sw, false),
      renderLine(botApex, { x: cx + rx, y: cy }, th.outline, sw, false)
    );
    if (spec.showAxis) {
      els.push(
        renderLine(topApex, botApex, th.outline, 1.4, true),
        renderRightAngle({ x: cx, y: cy }, topApex, { x: cx + rx, y: cy }, 8, th.rightAngle)
      );
    }
    if (spec.radiusLabel) {
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.2" fill="${th.pointText}" />`,
        renderLine({ x: cx, y: cy }, { x: cx + rx, y: cy }, th.outline, 1.4, false),
        renderCurvedDim({ x: cx, y: cy }, { x: cx + rx, y: cy }, spec.radiusLabel, -12, -12, bounds, th)
      );
    }
    if (spec.topHeightLabel) {
      els.push(renderCurvedDim(topApex, { x: cx, y: cy }, spec.topHeightLabel, 14, 14, bounds, th));
    }
    if (spec.botHeightLabel) {
      els.push(renderCurvedDim({ x: cx, y: cy }, botApex, spec.botHeightLabel, 14, 14, bounds, th));
    }
    if (spec.topSlantLabel) {
      els.push(renderCurvedDim(topApex, { x: cx + rx, y: cy }, spec.topSlantLabel, -14, -14, bounds, th));
    }
    if (spec.botSlantLabel) {
      els.push(renderCurvedDim({ x: cx + rx, y: cy }, botApex, spec.botSlantLabel, -14, -14, bounds, th));
    }
  } else if (shape === 'cutCone') {
    const r = spec.radius || 46;
    const ry = Math.round(r * 0.28);
    const h = spec.height || 106;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    const O = { x: cx, y: botY };
    const A = { x: cx + 12, y: botY + ry * 0.92 };
    const B = { x: cx + r * 0.85, y: botY - ry * 0.48 };
    expandBounds(bounds, cx - r, apex.y, 10);
    expandBounds(bounds, cx + r, botY + ry, 10);
    if (shadeFill !== 'none') {
      els.push(
        `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)} L ${fmt(O.x)} ${fmt(O.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`
      );
    }
    els.push(
      renderEllipseArc(cx, botY, r, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      `<path d="M ${fmt(cx - r)} ${fmt(botY)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(A.x)} ${fmt(A.y)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<path d="M ${fmt(B.x)} ${fmt(B.y)} A ${fmt(r)} ${fmt(ry)} 0 0 0 ${fmt(cx + r)} ${fmt(botY)}" fill="none" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(apex, { x: cx - r, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + r, y: botY }, th.outline, sw, false),
      renderLine(apex, O, th.outline, 1.5, false),
      renderLine(apex, A, th.outline, sw, false),
      renderLine(apex, B, th.outline, sw, false),
      renderLine(O, A, th.outline, 1.4, true),
      renderLine(O, B, th.outline, 1.4, true),
      renderRightAngle(O, A, B, 7, th.rightAngle),
      renderMathText('C', apex.x, apex.y - 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('O', O.x - 10, O.y + 4, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('A', A.x - 2, A.y + 12, { fontSize: 15, italic: true, fill: th.pointText }),
      renderMathText('B', B.x + 12, B.y + 2, { fontSize: 15, italic: true, fill: th.pointText })
    );
  }
  return wrapSvg(els, bounds, spec);
}
function drawRotationProfile(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const axisX = spec.axisX != null ? spec.axisX : 165;
  const bounds = createBounds();
  const els = [];
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  const profile = spec.profile || 'rightTriangle';
  let minY = 60;
  let maxY = 160;
  if (profile === 'rightTriangle' && !(Array.isArray(spec.vertices) && !spec.profile)) {
    const w = spec.widthPx || 64;
    const h = spec.heightPx || 96;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const T = { x: xRight, y: yTop };
    const B = { x: xRight, y: yBot };
    const L = spec.rightAtTop ? { x: xLeft, y: yTop } : { x: xLeft, y: yBot };
    const R = spec.rightAtTop ? T : B;
    const V = spec.rightAtTop ? B : T;
    [T, B, L].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([T, B, L], shadeFill, th.outline, sw, false),
      renderRightAngle(R, L, V, 9, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(L, R, spec.widthLabel, spec.rightAtTop ? -14 : 14, spec.rightAtTop ? -12 : 12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(T, B, spec.heightLabel, -16, -14, bounds, th));
    }
    if (spec.hypLabel) {
      els.push(renderCurvedDim(L, V, spec.hypLabel, spec.rightAtTop ? 14 : -14, spec.rightAtTop ? 14 : -14, bounds, th));
    }
  } else if (profile === 'rectangle') {
    const w = spec.widthPx || 52;
    const h = spec.heightPx || 92;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const xLeft = xRight - w;
    const TL = { x: xLeft, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xLeft, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TL, TR, BL, 8, th.rightAngle),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BL, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.widthLabel) {
      els.push(renderCurvedDim(TL, TR, spec.widthLabel, -14, -12, bounds, th));
    }
    if (spec.heightLabel) {
      els.push(renderCurvedDim(TL, BL, spec.heightLabel, 16, 14, bounds, th));
    }
  } else if (profile === 'trapezoid') {
    const topW = spec.topWidthPx || 36;
    const botW = spec.botWidthPx || 68;
    const h = spec.heightPx || 86;
    const gap = spec.gap || 0;
    const yTop = 55;
    const yBot = yTop + h;
    minY = yTop;
    maxY = yBot;
    const xRight = axisX - gap;
    const TL = { x: xRight - topW, y: yTop };
    const TR = { x: xRight, y: yTop };
    const BR = { x: xRight, y: yBot };
    const BL = { x: xRight - botW, y: yBot };
    [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false),
      renderRightAngle(TR, TL, BR, 8, th.rightAngle),
      renderRightAngle(BR, TR, BL, 8, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, 16, 14, bounds, th));
  } else if (profile === 'quarterCircle' || profile === 'semicircle') {
    const r = spec.radiusPx || 68;
    const yTop = 55;
    const yBot = yTop + (profile === 'semicircle' ? r * 2 : r);
    minY = yTop;
    maxY = yBot;
    const C = { x: axisX, y: profile === 'semicircle' ? yTop + r : yTop };
    const P1 = { x: axisX, y: yTop };
    const P2 = { x: axisX, y: yBot };
    if (profile === 'semicircle') {
      expandBounds(bounds, axisX - r, yTop, 12);
      expandBounds(bounds, axisX, yBot, 12);
      els.push(
        `<path d="M ${fmt(P1.x)} ${fmt(P1.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, { x: axisX - r, y: C.y }, spec.radiusLabel, -14, -12, bounds, th));
      }
    } else {
      const L = { x: axisX - r, y: yTop };
      [C, L, P2].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<path d="M ${fmt(C.x)} ${fmt(C.y)} L ${fmt(L.x)} ${fmt(L.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(P2.x)} ${fmt(P2.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(C, L, P2, 8, th.rightAngle)
      );
      if (spec.radiusLabel) {
        els.push(renderCurvedDim(C, L, spec.radiusLabel, 14, 12, bounds, th));
      }
      if (spec.heightLabel) {
        els.push(renderCurvedDim(C, P2, spec.heightLabel, -16, -14, bounds, th));
      }
    }
  } else if (profile === 'quarterWithRect') {
    const r = spec.radiusPx || 44;
    const h = spec.rectHeightPx || 68;
    const yTop = 50;
    const yMid = yTop + r;
    const yBot = yMid + h;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L = { x: axisX - r, y: yMid };
    const BL = { x: axisX - r, y: yBot };
    const BR = { x: axisX, y: yBot };
    [T, L, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r)} ${fmt(r)} 0 0 0 ${fmt(L.x)} ${fmt(L.y)} L ${fmt(BL.x)} ${fmt(BL.y)} L ${fmt(BR.x)} ${fmt(BR.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L, M, th.outline, 1.5, false),
      renderRightAngle(M, T, L, 7, th.rightAngle),
      renderRightAngle(M, L, BR, 7, th.rightAngle),
      renderRightAngle(BR, M, BL, 7, th.rightAngle)
    );
    if (spec.radiusLabel) {
      els.push(
        renderCurvedDim(T, M, spec.radiusLabel, -14, -12, bounds, th),
        renderCurvedDim(L, M, spec.radiusLabel, -10, -10, bounds, th)
      );
    }
    if (spec.rectHeightLabel) {
      els.push(renderCurvedDim(M, BR, spec.rectHeightLabel, -14, -12, bounds, th));
    }
  } else if (profile === 'twoQuarters') {
    const r1 = spec.topRadiusPx || 34;
    const r2 = spec.botRadiusPx || 58;
    const yTop = 48;
    const yMid = yTop + r1;
    const yBot = yMid + r2;
    minY = yTop;
    maxY = yBot;
    const T = { x: axisX, y: yTop };
    const M = { x: axisX, y: yMid };
    const L1 = { x: axisX - r1, y: yMid };
    const L2 = { x: axisX - r2, y: yMid };
    const B = { x: axisX, y: yBot };
    [T, L2, B].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(T.x)} ${fmt(T.y)} A ${fmt(r1)} ${fmt(r1)} 0 0 0 ${fmt(L1.x)} ${fmt(L1.y)} L ${fmt(L2.x)} ${fmt(L2.y)} A ${fmt(r2)} ${fmt(r2)} 0 0 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine(L1, M, th.outline, 1.4, false),
      renderRightAngle(M, T, L1, 7, th.rightAngle)
    );
    if (spec.topLabel) els.push(renderCurvedDim(T, M, spec.topLabel, -14, -12, bounds, th));
    if (spec.botLabel) els.push(renderCurvedDim(M, B, spec.botLabel, -14, -12, bounds, th));
    if (spec.diffLabel) els.push(renderCurvedDim(L2, L1, spec.diffLabel, 12, 12, bounds, th));
  } else if (Array.isArray(spec.vertices)) {
    const pts = spec.vertices;
    pts.forEach((p) => {
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      expandBounds(bounds, p.x, p.y, 12);
    });
    els.push(renderPolygonShape(pts, shadeFill, th.outline, sw, false));
    if (spec.dimensions) {
      spec.dimensions.forEach((d) => {
        els.push(renderCurvedDim(d.from, d.to, d.label, d.curveOffset, d.labelOffset, bounds, th));
      });
    }
    if (spec.rightAngles) {
      spec.rightAngles.forEach((ra) => {
        els.push(renderRightAngle(ra.vertex, ra.from, ra.to, ra.size || 8, th.rightAngle));
      });
    }
    if (spec.labels) {
      spec.labels.forEach((lb) => {
        expandBounds(bounds, lb.x, lb.y, 10);
        els.push(renderMathText(lb.text, lb.x, lb.y, { fontSize: 15, italic: true, fill: th.pointText }));
      });
    }
  }
  els.push(renderRotationAxis(axisX, minY - 22, maxY + 18, spec.axisLabel || 'l', bounds, th));
  return wrapSvg(els, bounds, spec);
}
function drawNet(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 150;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const solid = spec.solid || 'cube';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  if (solid === 'cube') {
    const cells = spec.cells || [
      [0, 1],
      [1, 0], [1, 1], [1, 2], [1, 3],
      [2, 3]
    ];
    const s = spec.cellSize || 34;
    const ox = cx - 2 * s;
    const oy = cy - 1.5 * s;
    const set = new Set(cells.map(([c, r]) => `${c},${r}`));
    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      expandBounds(bounds, x, y, 8);
      expandBounds(bounds, x + s, y + s, 8);
      if (shadeFill !== 'none') {
        els.push(`<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(s)}" height="${fmt(s)}" fill="${shadeFill}" />`);
      }
    });
    const drawn = new Set();
    cells.forEach(([c, r]) => {
      const x = ox + c * s;
      const y = oy + r * s;
      const edges = [
        { k: `h:${c},${r}`, p1: { x, y }, p2: { x: x + s, y }, adj: set.has(`${c},${r - 1}`) },
        { k: `h:${c},${r + 1}`, p1: { x, y: y + s }, p2: { x: x + s, y: y + s }, adj: set.has(`${c},${r + 1}`) },
        { k: `v:${c},${r}`, p1: { x, y }, p2: { x, y: y + s }, adj: set.has(`${c - 1},${r}`) },
        { k: `v:${c + 1},${r}`, p1: { x: x + s, y }, p2: { x: x + s, y: y + s }, adj: set.has(`${c + 1},${r}`) }
      ];
      edges.forEach((e) => {
        if (drawn.has(e.k)) return;
        drawn.add(e.k);
        els.push(renderLine(e.p1, e.p2, th.outline, e.adj ? HIDDEN_STROKE_WIDTH : sw, e.adj));
      });
    });
    if (spec.gridLabels) {
      spec.gridLabels.forEach((lb) => {
        let qx = (lb.dx || 0) < 0 ? -1 : 1, qy = (lb.dy || 0) < 0 ? -1 : 1;
        const used = (x, y) => set.has(`${lb.col + (x < 0 ? -1 : 0)},${lb.row + (y < 0 ? -1 : 0)}`);
        if (used(qx, qy)) {
          const free = [[qx, -qy], [-qx, qy], [-qx, -qy]].find(([x, y]) => !used(x, y));
          if (free) [qx, qy] = free;
        }
        const lx = ox + lb.col * s + qx * 8;
        const ly = oy + lb.row * s + qy * 8;
        expandBounds(bounds, lx, ly, 12);
        els.push(renderMathText(lb.text, lx, ly, { fontSize: 14, italic: true, fill: th.pointText }));
      });
    }
  } else if (solid === 'tetrahedron') {
    const side = spec.side || 62;
    const h = (side * Math.sqrt(3)) / 2;
    const A = { x: cx, y: cy - h };
    const B = { x: cx - side / 2, y: cy };
    const C = { x: cx + side / 2, y: cy };
    const D = { x: cx - side, y: cy + h };
    const E = { x: cx, y: cy + h };
    const F = { x: cx + side, y: cy + h };
    [A, B, C, D, E, F].forEach((p) => expandBounds(bounds, p.x, p.y, 14));
    els.push(
      renderPolygonShape([A, F, D], shadeFill, th.outline, sw, false),
      renderLine(B, C, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(B, E, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine(C, E, th.outline, HIDDEN_STROKE_WIDTH, true)
    );
    if (spec.showLabels !== false) {
      const names = spec.vertexNames || ['A', 'B', 'C', 'D', 'E', 'F'];
      const coords = [
        { p: A, dx: 0, dy: -12 },
        { p: B, dx: -12, dy: -2 },
        { p: C, dx: 12, dy: -2 },
        { p: D, dx: -12, dy: 8 },
        { p: E, dx: 0, dy: 14 },
        { p: F, dx: 12, dy: 8 }
      ];
      coords.forEach((c, i) => {
        if (names[i]) {
          els.push(renderMathText(names[i], c.p.x + c.dx, c.p.y + c.dy, { fontSize: 15, italic: true, fill: th.pointText }));
        }
      });
    }
  } else if (solid === 'octahedron') {
    const s = spec.side || 36;
    const h = (s * Math.sqrt(3)) / 2;
    const x0 = cx - s * 1.5;
    const y0 = cy - h * 0.5;
    const row0 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s + s * 0.5, y: y0 }));
    const row1 = [0, 1, 2, 3].map((i) => ({ x: x0 + i * s, y: y0 + h }));
    const topPeak = { x: row0[3].x - s * 0.5, y: y0 - h };
    const botPeak = { x: row1[0].x + s * 0.5, y: y0 + 2 * h };
    const tris = [
      [row1[0], row0[0], row1[1]],
      [row0[0], row0[1], row1[1]],
      [row1[1], row0[1], row1[2]],
      [row0[1], row0[2], row1[2]],
      [row1[2], row0[2], row1[3]],
      [row0[2], row0[3], row1[3]],
      [row0[2], topPeak, row0[3]],
      [row1[0], row1[1], botPeak]
    ];
    tris.flat().forEach((p) => expandBounds(bounds, p.x, p.y, 10));
    tris.forEach((t) => els.push(renderPolygonShape(t, shadeFill, 'none', 0, false)));
    const outer = [row1[0], row0[0], row0[2], topPeak, row0[3], row1[3], row1[1], botPeak];
    els.push(renderPolygonShape(outer, 'none', th.outline, sw, false));
    [
      [row0[0], row1[1]], [row1[1], row0[1]], [row0[1], row1[2]],
      [row1[2], row0[2]], [row0[2], row1[3]], [row0[2], row0[3]], [row1[0], row1[1]]
    ].forEach(([p1, p2]) => els.push(renderLine(p1, p2, th.outline, HIDDEN_STROKE_WIDTH, true)));
  } else if (solid === 'dodecahedron') {
    const r = spec.radius || 24;
    const d2 = 2 * r * Math.cos(rad(36));
    const nums = spec.faceNumbers || [];
    const step = (p, ang) => ({ x: p.x + d2 * Math.cos(rad(ang)), y: p.y + d2 * Math.sin(rad(ang)) });
    const faces = [];
    const cL = { x: cx - 60, y: cy };
    faces.push({ c: cL, rot: -90, num: nums[5] });
    for (let i = 0; i < 5; i++) {
      const ang = -54 + i * 72;
      faces.push({ c: step(cL, ang), rot: ang, num: nums[i] });
    }
    const q = step(faces[2].c, -18);
    const cR = step(q, 18);
    faces.push({ c: q, rot: 198, num: nums[7] });
    faces.push({ c: cR, rot: 18, num: nums[11] });
    const rest = [6, 8, 9, 10];
    let k = 0;
    for (let i = 0; i < 5; i++) {
      const ang = 54 + i * 72;
      const c = step(cR, ang);
      if (Math.hypot(c.x - q.x, c.y - q.y) < 1) continue;
      faces.push({ c, rot: ang, num: nums[rest[k++]] });
    }
    const edges = new Map();
    faces.forEach((f) => {
      const pts = [0, 1, 2, 3, 4].map((i) => {
        const a = rad(f.rot + i * 72);
        return { x: f.c.x + r * Math.cos(a), y: f.c.y + r * Math.sin(a) };
      });
      pts.forEach((p) => expandBounds(bounds, p.x, p.y, 8));
      els.push(renderPolygonShape(pts, shadeFill, 'none', 0, false));
      pts.forEach((p, i) => {
        const n = pts[(i + 1) % 5];
        const key = `${Math.round((p.x + n.x) / 2)},${Math.round((p.y + n.y) / 2)}`;
        if (edges.has(key)) edges.get(key).shared = true;
        else edges.set(key, { p, n, shared: false });
      });
    });
    edges.forEach((e) => els.push(renderLine(e.p, e.n, th.outline, e.shared ? HIDDEN_STROKE_WIDTH : sw, e.shared)));
    faces.forEach((f) => {
      if (f.num != null) els.push(renderMathText(String(f.num), f.c.x, f.c.y, { fontSize: 13, fill: th.classifyLabel(String(f.num)) }));
    });
  } else if (solid === 'prism') {
    const w1 = spec.w1 || 36;
    const w2 = spec.w2 || 54;
    const w3 = spec.w3 || 36;
    const h = spec.heightPx || 68;
    const triH = spec.triHeight || 38;
    const x0 = cx - (w1 + w2 + w3) / 2;
    const yTop = cy - h / 2;
    const yBot = cy + h / 2;
    const x1 = x0 + w1;
    const x2 = x1 + w2;
    const x3 = x2 + w3;
    const apexX = x1 + (spec.apexOffset != null ? spec.apexOffset : w2 * 0.35);
    const Ptop = { x: apexX, y: yTop - triH };
    const Pbot = { x: apexX, y: yBot + triH };
    [
      { x: x0, y: yTop }, { x: x3, y: yBot }, Ptop, Pbot
    ].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    if (shadeFill !== 'none') {
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(yTop)}" width="${fmt(w1 + w2 + w3)}" height="${fmt(h)}" fill="${shadeFill}" />`,
        renderPolygonShape([{ x: x1, y: yTop }, Ptop, { x: x2, y: yTop }], shadeFill, 'none', 0, false),
        renderPolygonShape([{ x: x1, y: yBot }, Pbot, { x: x2, y: yBot }], shadeFill, 'none', 0, false)
      );
    }
    els.push(
      renderLine({ x: x0, y: yTop }, { x: x1, y: yTop }, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, { x: x3, y: yTop }, th.outline, sw, false),
      renderLine({ x: x0, y: yBot }, { x: x1, y: yBot }, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x0, y: yTop }, { x: x0, y: yBot }, th.outline, sw, false),
      renderLine({ x: x3, y: yTop }, { x: x3, y: yBot }, th.outline, sw, false),
      renderLine({ x: x1, y: yTop }, { x: x1, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x2, y: yTop }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, { x: x2, y: yTop }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yBot }, { x: x2, y: yBot }, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderLine({ x: x1, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x2, y: yTop }, Ptop, th.outline, sw, false),
      renderLine({ x: x1, y: yBot }, Pbot, th.outline, sw, false),
      renderLine({ x: x2, y: yBot }, Pbot, th.outline, sw, false)
    );
    if (spec.rightAngleTop) {
      els.push(renderRightAngle(Ptop, { x: x1, y: yTop }, { x: x2, y: yTop }, 8, th.rightAngle));
      els.push(renderRightAngle(Pbot, { x: x1, y: yBot }, { x: x2, y: yBot }, 8, th.rightAngle));
    }
    if (spec.topLeftLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, Ptop, spec.topLeftLabel, -12, -12, bounds, th));
    if (spec.topRightLabel) els.push(renderCurvedDim(Ptop, { x: x2, y: yTop }, spec.topRightLabel, -12, -12, bounds, th));
    if (spec.baseLabel) els.push(renderCurvedDim({ x: x1, y: yTop }, { x: x2, y: yTop }, spec.baseLabel, 12, 12, bounds, th));
    if (spec.sideW1Label) els.push(renderCurvedDim({ x: x0, y: yTop }, { x: x1, y: yTop }, spec.sideW1Label, -12, -12, bounds, th));
    if (spec.sideW3Label) els.push(renderCurvedDim({ x: x2, y: yTop }, { x: x3, y: yTop }, spec.sideW3Label, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x3, y: yTop }, { x: x3, y: yBot }, spec.heightLabel, -16, -14, bounds, th));
  } else if (solid === 'pyramid') {
    const b = spec.baseSize || 42;
    const h = spec.slantHeight || 62;
    const xL = cx - b / 2;
    const xR = cx + b / 2;
    const yT = cy - b / 2;
    const yB = cy + b / 2;
    const PTop = { x: cx, y: yT - h };
    const PBot = { x: cx, y: yB + h };
    const PLeft = { x: xL - h, y: cy };
    const PRight = { x: xR + h, y: cy };
    [PTop, PBot, PLeft, PRight].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    if (spec.sheetLabel) {
      const sx0 = xL - h;
      const sy0 = yT - h;
      const sLen = b + 2 * h;
      els.push(
        `<rect x="${fmt(sx0)}" y="${fmt(sy0)}" width="${fmt(sLen)}" height="${fmt(sLen)}" fill="none" stroke="${th.outline}" stroke-width="1.3" stroke-dasharray="4,4" />`,
        renderCurvedDim({ x: sx0, y: sy0 + sLen }, { x: sx0 + sLen, y: sy0 + sLen }, spec.sheetLabel, 14, 12, bounds, th)
      );
    }
    const polyPts = [
      { x: xL, y: yT }, PTop, { x: xR, y: yT }, PRight,
      { x: xR, y: yB }, PBot, { x: xL, y: yB }, PLeft
    ];
    els.push(
      renderPolygonShape(polyPts, shadeFill, th.outline, sw, false),
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(b)}" height="${fmt(b)}" fill="none" stroke="${th.outline}" stroke-width="${HIDDEN_STROKE_WIDTH}" stroke-dasharray="4,4" />`
    );
    if (spec.baseLabel) {
      els.push(renderMathText(spec.baseLabel, cx, yT - 10, { fontSize: 14, fill: th.classifyLabel(spec.baseLabel) }));
    }
    if (spec.slantLabel) {
      const foot = { x: xR, y: cy };
      els.push(
        renderLine(foot, PRight, th.outline, 1.4, true),
        renderRightAngle(foot, { x: xR, y: yT }, PRight, 7, th.rightAngle),
        renderMathText(spec.slantLabel, (xR + PRight.x) / 2, cy + 12, { fontSize: 14, fill: th.classifyLabel(spec.slantLabel) })
      );
    }
    if (spec.ticks) {
      const col = th.getGroupColor(`ticks-${spec.ticks}`);
      els.push(
        renderTicks({ x: xL, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xR, y: yT }, PTop, spec.ticks, col),
        renderTicks({ x: xL, y: yB }, PBot, spec.ticks, col),
        renderTicks({ x: xR, y: yB }, PBot, spec.ticks, col)
      );
    }
  } else if (solid === 'cylinder') {
    const rw = spec.rectWidth || 108;
    const rh = spec.rectHeight || 62;
    const cr = spec.circleRadius || 20;
    const xL = cx - rw / 2;
    const xR = cx + rw / 2;
    const yT = cy - rh / 2;
    const yB = cy + rh / 2;
    const inRect = (x) => Math.min(xR - cr, Math.max(xL + cr, x));
    const topCx = inRect(spec.topCx != null ? cx + spec.topCx : xL + rw * 0.35);
    const botCx = inRect(spec.botCx != null ? cx + spec.botCx : xL + rw * 0.65);
    expandBounds(bounds, xL, yT - 2 * cr, 10);
    expandBounds(bounds, xR, yB + 2 * cr, 10);
    els.push(
      `<rect x="${fmt(xL)}" y="${fmt(yT)}" width="${fmt(rw)}" height="${fmt(rh)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(topCx)}" cy="${fmt(yT - cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(botCx)}" cy="${fmt(yB + cr)}" r="${fmt(cr)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.pathType === 'diagonal') {
      els.push(renderLine({ x: xL, y: yB }, { x: xR, y: yT }, th.unknown, sw, false));
    } else if (spec.pathType === 'double') {
      const yM = cy;
      els.push(
        renderLine({ x: xL, y: yB }, { x: xR, y: yM }, th.unknown, sw, false),
        renderLine({ x: xL, y: yM }, { x: xR, y: yT }, th.unknown, sw, false)
      );
    } else if (spec.pathType === 'vshape') {
      els.push(
        renderLine({ x: xL, y: yB }, { x: cx, y: yT }, th.unknown, sw, false),
        renderLine({ x: cx, y: yT }, { x: xR, y: yB }, th.unknown, sw, false)
      );
    }
    if (spec.topMidName) {
      els.push(`<circle cx="${fmt(cx)}" cy="${fmt(yT)}" r="2.5" fill="${th.pointText}" />`, renderMathText(spec.topMidName, cx, yT - 11, { fontSize: 14, italic: true, fill: th.pointText }));
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('B', xL - 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', xR + 10, yT, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xL - 10, yB, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('A', xR + 10, yB, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
    if (spec.widthLabel) {
      const lx = botCx > cx ? (xL + botCx - cr) / 2 : (botCx + cr + xR) / 2, ly = yB + 18;
      expandBounds(bounds, lx, ly, 14);
      els.splice(1, 0, `<path d="M ${fmt(xL)} ${fmt(yB)} Q ${fmt(xL + 6)} ${fmt(ly)} ${fmt(xL + 22)} ${fmt(ly)} L ${fmt(xR - 22)} ${fmt(ly)} Q ${fmt(xR - 6)} ${fmt(ly)} ${fmt(xR)} ${fmt(yB)}" fill="none" stroke="${th.outline}" stroke-width="0.9" stroke-dasharray="4,3" />`);
      els.push(
        `<rect x="${fmt(lx - 24)}" y="${fmt(ly - 8)}" width="48" height="16" fill="#FFFFFF" />`,
        renderMathText(spec.widthLabel, lx, ly, { fontSize: 13, fill: th.pointText }));
    }
    if (spec.heightLabel) els.push(renderCurvedDim({ x: xR, y: yT }, { x: xR, y: yB }, spec.heightLabel, -14, -12, bounds, th));
  } else if (solid === 'cone') {
    const R = spec.slantPx || 82;
    const angleDeg = spec.angle || 120;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 30 };
    const A = { x: O.x + R * Math.cos(Math.PI / 2 + half), y: O.y + R * Math.sin(Math.PI / 2 + half) };
    const B = { x: O.x + R * Math.cos(Math.PI / 2 - half), y: O.y + R * Math.sin(Math.PI / 2 - half) };
    const rSmall = spec.baseRadiusPx || 24;
    const C = { x: O.x, y: O.y + R + rSmall };
    [O, A, B, { x: C.x, y: C.y + rSmall }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(O.x)} ${fmt(O.y)} L ${fmt(A.x)} ${fmt(A.y)} A ${fmt(R)} ${fmt(R)} 0 ${angleDeg > 180 ? 1 : 0} 0 ${fmt(B.x)} ${fmt(B.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="${fmt(rSmall)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, B, { label: spec.angleLabel, radius: 18, labelDistance: 30 }, bounds, th));
    }
    if (spec.slantLabel) {
      els.push(renderCurvedDim(O, B, spec.slantLabel, -14, -12, bounds, th));
    }
    if (spec.baseRadiusLabel) {
      els.push(
        `<circle cx="${fmt(C.x)}" cy="${fmt(C.y)}" r="2.2" fill="${th.pointText}" />`,
        renderLine(C, { x: C.x + rSmall, y: C.y }, th.outline, 1.3, false),
        renderCurvedDim(C, { x: C.x + rSmall, y: C.y }, spec.baseRadiusLabel, 12, 12, bounds, th)
      );
    }
  } else if (solid === 'frustum') {
    const rIn = spec.innerSlantPx || 66;
    const rOut = spec.outerSlantPx || 114;
    const angleDeg = spec.angle || 135;
    const half = rad(angleDeg / 2);
    const O = { x: cx, y: cy - 35 };
    const aL = Math.PI / 2 + half;
    const aR = Math.PI / 2 - half;
    const A = { x: O.x + rIn * Math.cos(aL), y: O.y + rIn * Math.sin(aL) };
    const D = { x: O.x + rIn * Math.cos(aR), y: O.y + rIn * Math.sin(aR) };
    const B = { x: O.x + rOut * Math.cos(aL), y: O.y + rOut * Math.sin(aL) };
    const C = { x: O.x + rOut * Math.cos(aR), y: O.y + rOut * Math.sin(aR) };
    const rTop = spec.topCirclePx || 19;
    const rBot = spec.botCirclePx || 32;
    const cTop = { x: O.x, y: O.y + rIn - rTop };
    const cBot = { x: O.x, y: O.y + rOut + rBot };
    [O, B, C, { x: cBot.x, y: cBot.y + rBot }].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
    els.push(
      `<path d="M ${fmt(A.x)} ${fmt(A.y)} L ${fmt(B.x)} ${fmt(B.y)} A ${fmt(rOut)} ${fmt(rOut)} 0 0 0 ${fmt(C.x)} ${fmt(C.y)} L ${fmt(D.x)} ${fmt(D.y)} A ${fmt(rIn)} ${fmt(rIn)} 0 0 1 ${fmt(A.x)} ${fmt(A.y)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="${fmt(rTop)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="${fmt(rBot)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
      renderLine(O, A, th.outline, 1.3, true),
      renderLine(O, D, th.outline, 1.3, true)
    );
    if (spec.angleLabel) {
      els.push(renderAngleArc(O, A, D, { label: spec.angleLabel, radius: 10, labelDistance: 20 }, bounds, th));
    }
    if (spec.innerSlantLabel) {
      els.push(renderCurvedDim(O, D, spec.innerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.outerSlantLabel) {
      els.push(renderCurvedDim(D, C, spec.outerSlantLabel, -12, -12, bounds, th));
    }
    if (spec.topRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cTop.x)}" cy="${fmt(cTop.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cTop, { x: cTop.x + rTop, y: cTop.y }, th.outline, 1.3, true),
        renderMathText(spec.topRadiusLabel, cTop.x + rTop * 0.45, cTop.y - 7, { fontSize: 14, fill: th.classifyLabel(spec.topRadiusLabel) })
      );
    }
    if (spec.botRadiusLabel) {
      els.push(
        `<circle cx="${fmt(cBot.x)}" cy="${fmt(cBot.y)}" r="2" fill="${th.pointText}" />`,
        renderLine(cBot, { x: cBot.x + rBot, y: cBot.y }, th.outline, 1.3, false),
        renderMathText(spec.botRadiusLabel, cBot.x + rBot * 0.5, cBot.y + 12, { fontSize: 14, fill: th.classifyLabel(spec.botRadiusLabel) })
      );
    }
    if (spec.showCornerLabels) {
      els.push(
        renderMathText('A', A.x - 10, A.y - 8, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('B', B.x - 10, B.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('C', C.x + 10, C.y + 10, { fontSize: 14, italic: true, fill: th.pointText }),
        renderMathText('D', D.x + 10, D.y - 8, { fontSize: 14, italic: true, fill: th.pointText })
      );
    }
  }
  return wrapSvg(els, bounds, spec);
}
function drawCrossSection(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const cx = spec.cx != null ? spec.cx : 140;
  const cy = spec.cy != null ? spec.cy : 120;
  const bounds = createBounds();
  const els = [];
  const mode = spec.mode || 'sectionShape';
  const shadeFill = th.resolveFill(spec.shade !== undefined ? spec.shade : 'gray', spec.fill);
  if (mode === 'sectionShape') {
    const shape = spec.shape || 'circle';
    if (shape === 'circle') {
      const r = spec.radius || 46;
      expandBounds(bounds, cx - r, cy - r, 10);
      expandBounds(bounds, cx + r, cy + r, 10);
      els.push(`<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`);
      if (spec.radiusLabel) {
        els.push(
          `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="2.4" fill="${th.pointText}" />`,
          renderLine({ x: cx, y: cy }, { x: cx + r, y: cy }, th.outline, 1.5, false),
          renderCurvedDim({ x: cx, y: cy }, { x: cx + r, y: cy }, spec.radiusLabel, 13, 12, bounds, th)
        );
      }
    } else if (shape === 'annulus') {
      const rOut = spec.outerRadius || 48;
      const rIn = spec.innerRadius || 20;
      expandBounds(bounds, cx - rOut, cy - rOut, 10);
      expandBounds(bounds, cx + rOut, cy + rOut, 10);
      els.push(
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rOut)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(rIn)}" fill="#FFFFFF" stroke="${th.outline}" stroke-width="${sw}" />`
      );
    } else if (shape === 'ellipse') {
      const rx = spec.rx || 52;
      const ry = spec.ry || 26;
      expandBounds(bounds, cx - rx, cy - ry, 10);
      expandBounds(bounds, cx + rx, cy + ry, 10);
      els.push(`<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" transform="rotate(${spec.rotate || -22} ${fmt(cx)} ${fmt(cy)})" />`);
    } else if (shape === 'rectangle' || shape === 'square') {
      const w = spec.width || 80;
      const h = spec.height || (shape === 'square' ? 80 : 60);
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      const TL = { x: x0, y: y0 };
      const TR = { x: x0 + w, y: y0 };
      const BR = { x: x0 + w, y: y0 + h };
      const BL = { x: x0, y: y0 + h };
      [TL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(
        `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`,
        renderRightAngle(TL, TR, BL, 8, th.rightAngle),
        renderRightAngle(TR, TL, BR, 8, th.rightAngle),
        renderRightAngle(BL, TL, BR, 8, th.rightAngle),
        renderRightAngle(BR, TR, BL, 8, th.rightAngle)
      );
      if (spec.widthLabel) els.push(renderCurvedDim(BL, BR, spec.widthLabel, 14, 12, bounds, th));
      if (spec.heightLabel) els.push(renderCurvedDim(TR, BR, spec.heightLabel, -16, -14, bounds, th));
    } else if (shape === 'trapezoidWithHole') {
      const wTop = 34;
      const wBot = 92;
      const h = 76;
      const g = 14;
      expandBounds(bounds, cx - wBot / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + wBot / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([{ x: cx - wTop / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy - h / 2 }, { x: cx - g / 2, y: cy + h / 2 }, { x: cx - wBot / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderPolygonShape([{ x: cx + g / 2, y: cy - h / 2 }, { x: cx + wTop / 2, y: cy - h / 2 }, { x: cx + wBot / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }], shadeFill, th.outline, sw, false),
        renderLine({ x: cx - g / 2, y: cy - h / 2 }, { x: cx + g / 2, y: cy - h / 2 }, th.outline, 1.3, true),
        renderLine({ x: cx - g / 2, y: cy + h / 2 }, { x: cx + g / 2, y: cy + h / 2 }, th.outline, 1.3, true)
      );
    } else if (shape === 'arch') {
      const w = spec.width || 72;
      const h = spec.height || 66;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        `<path d="M ${fmt(cx - w / 2)} ${fmt(cy + h / 2)} Q ${fmt(cx)} ${fmt(cy - h * 1.1)} ${fmt(cx + w / 2)} ${fmt(cy + h / 2)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`
      );
    } else if (shape === 'hourglass') {
      const w = 70;
      const h = 84;
      expandBounds(bounds, cx - w / 2, cy - h / 2, 10);
      expandBounds(bounds, cx + w / 2, cy + h / 2, 10);
      els.push(
        renderPolygonShape([
          { x: cx - w / 2, y: cy - h / 2 },
          { x: cx + w / 2, y: cy - h / 2 },
          { x: cx + 10, y: cy },
          { x: cx + w / 2, y: cy + h / 2 },
          { x: cx - w / 2, y: cy + h / 2 },
          { x: cx - 10, y: cy }
        ], shadeFill, th.outline, sw, false)
      );
    } else if (shape === 'triangle') {
      const b = spec.width || 84;
      const h = spec.height || 74;
      const T = { x: cx, y: cy - h / 2 };
      const BL = { x: cx - b / 2, y: cy + h / 2 };
      const BR = { x: cx + b / 2, y: cy + h / 2 };
      [T, BL, BR].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([T, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.baseLabel) els.push(renderCurvedDim(BL, BR, spec.baseLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: cx, y: cy + h / 2 };
        els.push(
          renderLine(T, H, th.outline, 1.3, true),
          renderRightAngle(H, T, BR, 8, th.rightAngle),
          renderCurvedDim(T, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    } else if (shape === 'trapezoid') {
      const wt = spec.topWidth || 48;
      const wb = spec.botWidth || 88;
      const h = spec.height || 64;
      const TL = { x: cx - wt / 2, y: cy - h / 2 };
      const TR = { x: cx + wt / 2, y: cy - h / 2 };
      const BR = { x: cx + wb / 2, y: cy + h / 2 };
      const BL = { x: cx - wb / 2, y: cy + h / 2 };
      [TL, TR, BR, BL].forEach((p) => expandBounds(bounds, p.x, p.y, 12));
      els.push(renderPolygonShape([TL, TR, BR, BL], shadeFill, th.outline, sw, false));
      if (spec.topLabel) els.push(renderCurvedDim(TL, TR, spec.topLabel, -12, -12, bounds, th));
      if (spec.botLabel) els.push(renderCurvedDim(BL, BR, spec.botLabel, 14, 12, bounds, th));
      if (spec.heightLabel) {
        const H = { x: TL.x, y: BL.y };
        els.push(
          renderLine(TL, H, th.outline, 1.3, true),
          renderRightAngle(H, TL, BR, 8, th.rightAngle),
          renderCurvedDim(TL, H, spec.heightLabel, -14, -12, bounds, th)
        );
      }
    }
  } else if (mode === 'cutCone') {
    const rx = 56;
    const ry = 16;
    const h = 98;
    const apex = { x: cx, y: cy - h / 2 };
    const botY = cy + h / 2;
    expandBounds(bounds, cx - rx - 22, apex.y - 24, 10);
    expandBounds(bounds, cx + rx + 22, botY + ry + 18, 10);
    els.push(
      `<path d="M ${fmt(apex.x)} ${fmt(apex.y)} L ${fmt(cx + rx)} ${fmt(botY)} A ${fmt(rx)} ${fmt(ry)} 0 0 1 ${fmt(cx - rx)} ${fmt(botY)} Z" fill="${shadeFill}" stroke="none" />`,
      renderEllipseArc(cx, botY, rx, ry, true, th.outline, HIDDEN_STROKE_WIDTH, true),
      renderEllipseArc(cx, botY, rx, ry, false, th.outline, sw, false),
      renderLine(apex, { x: cx - rx, y: botY }, th.outline, sw, false),
      renderLine(apex, { x: cx + rx, y: botY }, th.outline, sw, false),
      renderLine({ x: cx, y: apex.y - 16 }, { x: cx, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx + 28, y: apex.y - 16 }, { x: cx + 28, y: botY + 24 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 16, y: cy - 6 }, { x: cx + rx + 16, y: cy - 6 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx - 12, y: cy + 8 }, { x: cx + rx + 10, y: cy - 34 }, th.outline, 1.5, false),
      renderLine({ x: cx - rx + 6, y: botY + 18 }, { x: cx + rx + 14, y: cy - 18 }, th.outline, 1.5, false)
    );
  } else if (mode === 'orthographic') {
    const w = spec.widthPx || 100;
    const d = spec.depthPx || 60;
    const h = spec.heightPx || 40;
    const cutR = spec.cutRadiusPx || 30;
    const x1 = cx - w - 18;
    const y1 = cy - d / 2;
    const x2 = cx + 18;
    const y2 = cy - h / 2;
    expandBounds(bounds, x1, y1, 14);
    expandBounds(bounds, x2 + w, y1 + d + 24, 14);
    const notchL = x1 + (w - 2 * cutR) / 2;
    const notchR = notchL + 2 * cutR;
    els.push(
      `<path d="M ${fmt(x1)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1)} L ${fmt(x1 + w)} ${fmt(y1 + d)} L ${fmt(notchR)} ${fmt(y1 + d)} A ${fmt(cutR)} ${fmt(cutR)} 0 0 0 ${fmt(notchL)} ${fmt(y1 + d)} L ${fmt(x1)} ${fmt(y1 + d)} Z" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" stroke-linejoin="round" />`,
      renderLine({ x: notchL, y: y1 + d }, { x: notchR, y: y1 + d }, th.outline, 1.3, true),
      `<rect x="${fmt(x2)}" y="${fmt(y2)}" width="${fmt(w)}" height="${fmt(h)}" fill="${shadeFill}" stroke="${th.outline}" stroke-width="${sw}" />`
    );
    if (spec.topLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1 + w, y: y1 }, spec.topLabel, -12, -12, bounds, th));
    if (spec.depthLabel) els.push(renderCurvedDim({ x: x1, y: y1 }, { x: x1, y: y1 + d }, spec.depthLabel, 14, 12, bounds, th));
    if (spec.shoulderLabel) {
      els.push(
        renderMathText(spec.shoulderLabel, (x1 + notchL) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) }),
        renderMathText(spec.shoulderLabel, (notchR + x1 + w) / 2, y1 + d - 10, { fontSize: 13, fill: th.classifyLabel(spec.shoulderLabel) })
      );
    }
    if (spec.frontWidthLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2 + w, y: y2 }, spec.frontWidthLabel, -12, -12, bounds, th));
    if (spec.heightLabel) els.push(renderCurvedDim({ x: x2, y: y2 }, { x: x2, y: y2 + h }, spec.heightLabel, 14, 12, bounds, th));
  }
  return wrapSvg(els, bounds, spec);
}
;
function drawSolidScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];
  Object.keys(pointMap).forEach((k) => {
    expandBounds(bounds, pointMap[k].x, pointMap[k].y, 6);
  });
  const pt = (p) => (typeof p === 'string' ? pointMap[p] : p);
  (spec.polygons || []).forEach((poly) => {
    const pts = poly.points.map(pt);
    pts.forEach((p) => expandBounds(bounds, p.x, p.y, 6));
    els.push(renderPolygonShape(pts, th.resolveFill(poly.shade, poly.fill), poly.noStroke ? 'none' : th.outline, poly.strokeWidth || sw, poly.dashed));
  });
  (spec.paths || []).forEach((pa) => {
    els.push(`<path d="${pa.d}" fill="${th.resolveFill(pa.shade, pa.fill)}" stroke="${pa.noStroke ? 'none' : (pa.stroke || th.outline)}" stroke-width="${pa.strokeWidth || sw}" stroke-linejoin="round"${pa.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });
  (spec.circles || []).forEach((ci) => {
    const c = pt(ci.center || { x: ci.cx, y: ci.cy });
    expandBounds(bounds, c.x - ci.r, c.y - ci.r, 6);
    expandBounds(bounds, c.x + ci.r, c.y + ci.r, 6);
    els.push(`<circle cx="${fmt(c.x)}" cy="${fmt(c.y)}" r="${fmt(ci.r)}" fill="${th.resolveFill(ci.shade, ci.fill)}" stroke="${ci.noStroke ? 'none' : th.outline}" stroke-width="${ci.strokeWidth || sw}"${ci.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });
  (spec.ellipses || []).forEach((el) => {
    const c = pt(el.center || { x: el.cx, y: el.cy });
    expandBounds(bounds, c.x - el.rx, c.y - el.ry, 6);
    expandBounds(bounds, c.x + el.rx, c.y + el.ry, 6);
    els.push(`<ellipse cx="${fmt(c.x)}" cy="${fmt(c.y)}" rx="${fmt(el.rx)}" ry="${fmt(el.ry)}" fill="${th.resolveFill(el.shade, el.fill)}" stroke="${th.outline}" stroke-width="${el.strokeWidth || sw}"${el.dashed ? ' stroke-dasharray="4,4"' : ''} />`);
  });
  (spec.arcs || []).forEach((ar) => {
    const c = pt(ar.center || { x: ar.cx, y: ar.cy });
    expandBounds(bounds, c.x - ar.rx, c.y - ar.ry, 6);
    expandBounds(bounds, c.x + ar.rx, c.y + ar.ry, 6);
    els.push(renderEllipseArc(c.x, c.y, ar.rx, ar.ry, Boolean(ar.topHalf), th.outline, ar.strokeWidth || (ar.dashed ? HIDDEN_STROKE_WIDTH : sw), Boolean(ar.dashed)));
  });
  (spec.lines || []).forEach((ln) => {
    const p1 = pt(ln.from);
    const p2 = pt(ln.to);
    expandBounds(bounds, p1.x, p1.y, 6);
    expandBounds(bounds, p2.x, p2.y, 6);
    els.push(renderLine(p1, p2, ln.color || th.outline, ln.strokeWidth || (ln.dashed ? HIDDEN_STROKE_WIDTH : sw), ln.dashed));
    if (ln.ticks) els.push(renderTicks(p1, p2, ln.ticks, th.getGroupColor(`ticks-${ln.ticks}`)));
    if (ln.parallel) els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
  });
  (spec.angles || []).forEach((ag) => {
    els.push(renderAngleArc(pt(ag.vertex), pt(ag.from), pt(ag.to), ag, bounds, th));
  });
  (spec.rightAngles || []).forEach((ra) => {
    els.push(renderRightAngle(pt(ra.vertex), pt(ra.from), pt(ra.to), ra.size || 8, th.rightAngle));
  });
  (spec.dimensions || []).forEach((dm) => {
    els.push(renderCurvedDim(pt(dm.from), pt(dm.to), dm.label, dm.curveOffset, dm.labelOffset, bounds, th, dm));
  });
  (spec.labels || []).forEach((lb) => {
    const p = pt(lb.point || lb);
    const lx = p.x + (lb.dx || 0);
    const ly = p.y + (lb.dy || 0);
    expandBounds(bounds, lx, ly, 12);
    els.push(renderMathText(lb.text || lb.point, lx, ly, { fontSize: lb.fontSize || 15, italic: true, fill: th.pointText }));
  });
  (spec.texts || []).forEach((t) => {
    expandBounds(bounds, t.x, t.y, 12);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 14, fill: t.fill || th.classifyLabel(t.text) }));
  });
  return wrapSvg(els, bounds, spec);
}
function enlargeFigure(svg) {
  const k = 1.6, tk = 0.6, lk = 0.75;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([\d.]+)(" height=")([\d.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([\d.]+)"/g, (m, v) => `font-size="${n(v * tk)}"`)
    .replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}
function renderFigure(toolName, data) {
  const map = {drawPolyhedron,
drawRevolutionSolid,
drawRotationProfile,
drawNet,
drawCrossSection,
drawSolidScene};
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 입체도형 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}
module.exports = {drawPolyhedron,
drawRevolutionSolid,
drawRotationProfile,
drawNet,
drawCrossSection,
drawSolidScene,
renderFigure};
;FIGSTYLE.install(module);
;(function(){const base=module.exports.renderFigure;
const SCENE = (opt) => {
  const S = FIGSTYLE.scene(opt), F = "'Times New Roman', Georgia, 'Noto Serif KR', 'Malgun Gothic', serif", n = (v) => Number(v).toFixed(2);
  const circle = S.circle, polygon = S.polygon, line = S.line;
  const st = (o) => `stroke="${o.noStroke ? 'none' : '#000000'}" stroke-width="${o.strokeWidth || 1.7}"${o.dashed ? ' stroke-dasharray="4,3.3"' : ''}`;
  const T = (x, y, t, fs) => S.raw(`<text x="${n(x)}" y="${n(y)}" font-family="${F}" font-size="${fs || 12.8}" fill="#000000" text-anchor="middle" dominant-baseline="central">${String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`, { x: x - 8, y: y - 9 }, { x: x + 8, y: y + 9 });
  S.circle = (c, r, o) => (o && o.fill ? S.raw(`<circle cx="${n(c.x)}" cy="${n(c.y)}" r="${n(r)}" fill="${o.fill}" ${st(o)}/>`, { x: c.x - r, y: c.y - r }, { x: c.x + r, y: c.y + r }) : circle(c, r, o));
  S.polygon = (p, o) => (o && (o.fill || o.shade === 'gray' || o.noStroke) ? S.raw(`<polygon points="${p.map((q) => n(q.x) + ',' + n(q.y)).join(' ')}" fill="${o.fill || '#D4D4D8'}" ${st(o)} stroke-linejoin="round"/>`, ...p) : polygon(p, o));
  S.line = (p, q, o) => line(p, q, o && o.strokeWidth ? Object.assign({ width: o.strokeWidth }, o) : o);
  S.pointNames = (L) => { L.forEach((a) => T(a.point.x + (a.dx || 0), a.point.y + (a.dy || 0), a.name, 15)); return S; };
  S.text = (p, t, o) => T(p.x, p.y, t, o && o.fontSize);
  return S;
};
const NEW_TOOLS_c12a = {
  drawPyramidTermsC12a(input) {
    const S = SCENE({ padding: 20 });
    const sides = input.sides || 5;
    const labels = input.labels || ['ㄱ', 'ㄴ', 'ㄷ'];
    const cx = 140, cy = 152, rx = 56, ry = 22, h = 98;
    const apex = { x: cx, y: cy - h };
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const ang = (Math.PI / 2) + (i * 2 * Math.PI) / sides - Math.PI / sides;
      pts.push({ x: cx + rx * Math.cos(ang), y: cy + ry * Math.sin(ang) });
    }
    const vis = [];
    for (let i = 0; i < sides; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % sides];
      vis.push(p1.y >= cy - 4 && p2.y >= cy - 4);
    }
    for (let i = 0; i < sides; i++) {
      if (vis[i]) S.polygon([apex, pts[i], pts[(i + 1) % sides]], { shade: 'gray', noStroke: true });
    }
    for (let i = 0; i < sides; i++) {
      const p1 = pts[i], p2 = pts[(i + 1) % sides];
      S.line(p1, p2, { dashed: !vis[i] });
      const vDone = vis[i] || vis[(i - 1 + sides) % sides];
      S.line(apex, p1, { dashed: !vDone });
    }
    let leftIdx = 0, rightIdx = 0;
    for (let i = 1; i < sides; i++) {
      if (pts[i].x < pts[leftIdx].x) leftIdx = i;
      if (pts[i].x > pts[rightIdx].x) rightIdx = i;
    }
    const edgeMid = { x: (apex.x + pts[leftIdx].x) / 2, y: (apex.y + pts[leftIdx].y) / 2 };
    const faceMid = { x: (apex.x + pts[rightIdx].x + pts[(rightIdx - 1 + sides) % sides].x) / 3 + 4, y: (apex.y + pts[rightIdx].y + pts[(rightIdx - 1 + sides) % sides].y) / 3 + 6 };
    const vtxPt = input.vertexAtApex ? apex : pts[rightIdx];
    const drawBox = (target, bx, by, txt) => {
      const w = 34, bh = 22;
      const mx = target.x < bx ? bx : bx + w;
      const my = by + bh / 2;
      S.line(target, { x: mx, y: my }, { strokeWidth: 1.2 });
      S.dot(target, { r: 2.5 });
      S.polygon([{ x: bx, y: by }, { x: bx + w, y: by }, { x: bx + w, y: by + bh }, { x: bx, y: by + bh }], { fill: '#ffffff', strokeWidth: 1.3 });
      S.text({ x: bx + w / 2, y: by + bh / 2 + 1 }, txt, { fontSize: 13 });
    };
    drawBox(edgeMid, 42, 86, labels[0]);
    if (input.vertexAtApex) {
      drawBox(vtxPt, 168, 40, labels[1]);
      drawBox(faceMid, 186, 114, labels[2]);
    } else {
      drawBox(faceMid, 182, 76, labels[2]);
      drawBox(vtxPt, 186, 152, labels[1]);
    }
    return S.svg();
  }
};
module.exports.renderFigure=function(t,d){return NEW_TOOLS_c12a[t]?NEW_TOOLS_c12a[t](d):base(t,d)};})();
;(function(){const base=module.exports.renderFigure;
const NEW_TOOLS_d16 = {};
module.exports.renderFigure=function(t,d){return NEW_TOOLS_d16[t]?NEW_TOOLS_d16[t](d):base(t,d)};})();
;(window.FIGS=window.FIGS||{})['m1_polyhedron']=module.exports.renderFigure;})();
