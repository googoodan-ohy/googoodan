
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
;
const DEFAULT_STROKE = '#000000';
const DEFAULT_STROKE_WIDTH = 2;
const MARK_STROKE_WIDTH = 1.5;
const SHADE_GRAY = '#D4D4D8';
const SERIF_FONT = "'Times New Roman', Georgia, 'Noto Serif KR', serif";
const COLOR_PALETTE = {
  outline: '#1e3a8a',
  unknown: '#dc2626',
  given: '#2563eb',
  pointText: '#000000',
  shade: '#bfdbfe',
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
    getGroupColor(key) {
      if (!isColor) return DEFAULT_STROKE;
      if (!groupMap[key]) {
        groupMap[key] = COLOR_PALETTE.groups[groupIndex % COLOR_PALETTE.groups.length];
        groupIndex += 1;
      }
      return groupMap[key];
    },
    resolveShadeFill(shade, fill) {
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
        .replace(/(?:^|[\d\s.])(cm²|mm²|m²|cm|mm|m)(?![A-Za-z])/g, '')
        .replace(/π/g, '');
      return /[A-Za-z]/.test(stripped) ? COLOR_PALETTE.unknown : COLOR_PALETTE.given;
    }
  };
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
function renderMathText(text, x, y, options) { return FIGSTYLE.core.text(text, x, y, options); }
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
function centroidOf(pts) {
  if (!pts.length) return { x: 0, y: 0 };
  let sx = 0;
  let sy = 0;
  for (let i = 0; i < pts.length; i++) {
    sx += pts[i].x;
    sy += pts[i].y;
  }
  return { x: sx / pts.length, y: sy / pts.length };
}
function renderTicks(p1, p2, count, tickLen, color) { return FIGSTYLE.core.ticks(p1, p2, count, tickLen, color); }
function renderParallelMarks(p1, p2, count, reverse, color) { return FIGSTYLE.core.parallel(p1, p2, count, reverse, color); }
function collectSegments(els) { return FIGSTYLE.core.segments(els); }
let __LABEL_BOXES = [];
let __HAS_DOT = false;
function boxHits(x0, y0, x1, y1) {
  return __LABEL_BOXES.some((q) => x0 < q.x1 && x1 > q.x0 && y0 < q.y1 && y1 > q.y0);
}
function segHitsRect(sg, x0, y0, x1, y1) { return FIGSTYLE.core.segHitsRect(sg, x0, y0, x1, y1); }
function renderAngle(vertex, pFrom, pTo, angleSpec, bounds, theme, allEls) { return FIGSTYLE.core.angle(__LABEL_BOXES, __HAS_DOT, vertex, pFrom, pTo, angleSpec, bounds, theme || createTheme(), allEls); }
function createBounds() { return FIGSTYLE.core.createBounds(); }
function expandBounds(b, x, y, pad) { return FIGSTYLE.core.expandBounds(b, x, y, pad); }
function wrapSvg(elements, bounds, options) { return FIGSTYLE.core.wrapSvg(elements, bounds, options); }
function renderSideLength(p1, p2, label, pts, bounds, th, opt) { return FIGSTYLE.core.sideLength(__LABEL_BOXES, p1, p2, label, pts, bounds, th, opt); }
function renderPointLabels(pointMap, labelSpecs, center, bounds, theme, allEls) { return FIGSTYLE.core.pointLabels(__LABEL_BOXES, pointMap, labelSpecs, center, bounds, theme || createTheme(), allEls); }
function drawGeometryScene(data) {
  const spec = data || {};
  const th = createTheme(spec);
  const sw = spec.strokeWidth || DEFAULT_STROKE_WIDTH;
  const pointMap = Object.assign({}, spec.points || {});
  const bounds = createBounds();
  const els = [];
  const keys = Object.keys(pointMap);
  for (let i = 0; i < keys.length; i++) {
    const p = pointMap[keys[i]];
    expandBounds(bounds, p.x, p.y, 4);
  }
  const fills = spec.polygons || [];
  for (let i = 0; i < fills.length; i++) {
    const poly = fills[i];
    const pts = (poly.points || []).map((pt) => resolvePoint(pt, pointMap));
    const ptStr = pts.map((p) => `${fmt(p.x)},${fmt(p.y)}`).join(' ');
    const fillCol = th.resolveShadeFill(poly.shade, poly.fill);
    const dash = poly.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<polygon points="${ptStr}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${poly.strokeWidth || sw}" stroke-linejoin="round"${dash} />`
    );
  }
  const circles = spec.circles || [];
  for (let i = 0; i < circles.length; i++) {
    const c = circles[i];
    const center = c.center ? resolvePoint(c.center, pointMap) : { x: c.cx, y: c.cy };
    expandBounds(bounds, center.x - c.r, center.y - c.r, 4);
    expandBounds(bounds, center.x + c.r, center.y + c.r, 4);
    const fillCol = th.resolveShadeFill(c.shade, c.fill);
    const dash = c.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<circle cx="${fmt(center.x)}" cy="${fmt(center.y)}" r="${fmt(c.r)}" fill="${fillCol}" stroke="${th.outline}" stroke-width="${c.strokeWidth || sw}"${dash} />`
    );
  }
  const lines = spec.lines || [];
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    const p1 = resolvePoint(ln.from, pointMap);
    const p2 = resolvePoint(ln.to, pointMap);
    expandBounds(bounds, p1.x, p1.y, 4);
    expandBounds(bounds, p2.x, p2.y, 4);
    const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
    els.push(
      `<line x1="${fmt(p1.x)}" y1="${fmt(p1.y)}" x2="${fmt(p2.x)}" y2="${fmt(p2.y)}" stroke="${th.outline}" stroke-width="${ln.strokeWidth || sw}" stroke-linecap="round"${dash} />`
    );
    if (ln.ticks) {
      els.push(renderTicks(p1, p2, ln.ticks, undefined, th.getGroupColor(`ticks-${ln.ticks}`)));
    }
    if (ln.parallel) {
      els.push(renderParallelMarks(p1, p2, ln.parallel, ln.parallelReverse, th.getGroupColor(`parallel-${ln.parallel}`)));
    }
    if (ln.label) {
      els.push(renderSideLength(resolvePoint(ln.from, pointMap), resolvePoint(ln.to, pointMap), ln.label, Object.keys(pointMap).map((q) => pointMap[q]), bounds, th, { bulge: ln.bulge, dx: ln.labelDx, dy: ln.labelDy, ticks: ln.ticks }));
    }
  }
  const dots = spec.dots || [];
  for (let i = 0; i < dots.length; i++) {
    const p = resolvePoint(dots[i], pointMap);
    els.push(`<circle cx="${fmt(p.x)}" cy="${fmt(p.y)}" r="2.6" fill="${th.pointText}" />`);
  }
  const angles = spec.angles || [];
  for (let i = 0; i < angles.length; i++) {
    const ang = angles[i];
    const v = resolvePoint(ang.vertex, pointMap);
    const p1 = resolvePoint(ang.from, pointMap);
    const p2 = resolvePoint(ang.to, pointMap);
    els.push(renderAngle(v, p1, p2, ang, bounds, th, els));
  }
  if (spec.labels && spec.labels.length) {
    const center = centroidOf(keys.map((k) => pointMap[k]));
    els.push(renderPointLabels(pointMap, spec.labels, center, bounds, th, els));
  }
  const extraTexts = spec.texts || [];
  for (let i = 0; i < extraTexts.length; i++) {
    const t = extraTexts[i];
    expandBounds(bounds, t.x, t.y, 14);
    els.push(renderMathText(t.text, t.x, t.y, { fontSize: t.fontSize || 15, fill: t.fill || th.classifyLabel(t.text) }));
  }
  return wrapSvg(els, bounds, spec);
}
;
;
;
;
;
;
;
;
const TEXT_K = 0.8;
function enlargeFigure(svg) {
  const k = 1.35, lk = 0.85;
  const n = (v) => String(Math.round(v * 100) / 100);
  return svg
    .replace(/(<svg [^>]*?width=")([0-9.]+)(" height=")([0-9.]+)"/, (m, a, w, b, h) => a + n(w * k) + b + n(h * k) + '"')
    .replace(/font-size="([0-9.]+)"/g, (m, v) => `font-size="${n(v * TEXT_K)}"`)
    .replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${n(v * lk)}"`);
}
function renderFigure(toolName, data) {
  __HAS_DOT = JSON.stringify(arguments[1] || '').includes('"mark":"dot"');
  __LABEL_BOXES = [];
  const map = {drawGeometryScene};
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}
module.exports = {drawGeometryScene,
renderFigure};
;(function(){const box={exports:{}};(function(module,exports){
function escXmlK12(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function fmtNumK12(v) {
  if (Math.abs(v) < 1e-9) return '0';
  var r = Math.round(v * 1000) / 1000;
  return r < 0 ? '−' + Math.abs(r) : String(r);
}
function parseMathTokensK12(text) {
  var s = String(text);
  var tokens = [];
  var i = 0;
  while (i < s.length) {
    if (s[i] === '(') {
      var c1 = s.indexOf(')', i + 1);
      if (c1 !== -1 && s.slice(c1 + 1, c1 + 3) === '/(') {
        var c2 = s.indexOf(')', c1 + 3);
        if (c2 !== -1) {
          tokens.push({ type: 'frac', num: s.slice(i + 1, c1), den: s.slice(c1 + 3, c2) });
          i = c2 + 1;
          continue;
        }
      }
    }
    var m = s.slice(i).match(/^([0-9]+|[a-zA-Z])\/([0-9]+|[a-zA-Z])/);
    if (m) {
      tokens.push({ type: 'frac', num: m[1], den: m[2] });
      i += m[0].length;
      continue;
    }
    var j = i + 1;
    while (j < s.length) {
      if (s[j] === '(') {
        var cc1 = s.indexOf(')', j + 1);
        if (cc1 !== -1 && s.slice(cc1 + 1, cc1 + 3) === '/(' && s.indexOf(')', cc1 + 3) !== -1) break;
      }
      if (/^([0-9]+|[a-zA-Z])\/([0-9]+|[a-zA-Z])/.test(s.slice(j))) break;
      j++;
    }
    tokens.push({ type: 'text', value: s.slice(i, j) });
    i = j;
  }
  return tokens;
}
function measureRunWidthK12(str, fontSize) {
  var w = 0;
  for (var i = 0; i < str.length; i++) {
    var ch = str[i];
    if (ch >= '\uAC00' && ch <= '\uD7AF') w += fontSize * 0.94;
    else if (ch === ' ') w += fontSize * 0.3;
    else if ('²³'.indexOf(ch) !== -1) w += fontSize * 0.46;
    else if ('.,:;!|iIl1'.indexOf(ch) !== -1) w += fontSize * 0.36;
    else if ('mMwW'.indexOf(ch) !== -1) w += fontSize * 0.8;
    else w += fontSize * 0.58;
  }
  return w;
}
function renderRunSvgK12(x, y, str, fontSize, italic) {
  var out = '';
  var curX = x;
  var buf = '';
  var bufItalic = null;
  function flushBuf() {
    if (!buf) return;
    var disp = buf.replace(/-/g, '−');
    var style = bufItalic
      ? 'font-family="serif" font-style="italic"'
      : 'font-family="sans-serif" font-style="normal"';
    out += '<text x="' + curX.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + fontSize + '" ' + style + ' fill="#000">' + escXmlK12(disp) + '</text>';
    curX += measureRunWidthK12(buf, fontSize);
    buf = '';
  }
  for (var i = 0; i < str.length; i++) {
    var ch = str[i];
    if (ch === '²' || ch === '³') {
      flushBuf();
      var sup = ch === '²' ? '2' : '3';
      out += '<text x="' + curX.toFixed(1) + '" y="' + (y - fontSize * 0.38).toFixed(1) + '" font-size="' + (fontSize * 0.72).toFixed(1) + '" font-family="sans-serif" fill="#000">' + sup + '</text>';
      curX += fontSize * 0.46;
      continue;
    }
    var isAsciiLetter = (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z');
    var chItalic = italic !== undefined ? (italic && isAsciiLetter) : isAsciiLetter;
    if (bufItalic !== null && chItalic !== bufItalic) flushBuf();
    bufItalic = chItalic;
    buf += ch;
  }
  flushBuf();
  return { svg: out, width: curX - x };
}
function renderMathTextK12(cx, cy, text, opts) {
  var o = opts || {};
  var fontSize = o.fontSize || 13;
  var italic = o.italic;
  var tokens = parseMathTokensK12(text);
  var hasFrac = tokens.some(function(t) { return t.type === 'frac'; });
  var totalW = 0;
  var parts = tokens.map(function(t) {
    if (t.type === 'text') {
      var w = measureRunWidthK12(t.value, fontSize);
      totalW += w;
      return { type: 'text', value: t.value, w: w };
    } else {
      var fSub = Math.max(11, fontSize - 2);
      var nw = measureRunWidthK12(t.num, fSub);
      var dw = measureRunWidthK12(t.den, fSub);
      var fw = Math.max(nw, dw) + 6;
      totalW += fw;
      return { type: 'frac', num: t.num, den: t.den, nw: nw, dw: dw, w: fw, fSub: fSub };
    }
  });
  var h = hasFrac ? fontSize * 2.3 : fontSize * 1.15;
  var startX = cx - totalW / 2;
  var baseLineY = cy + fontSize * 0.35;
  var svg = '';
  var curX = startX;
  parts.forEach(function(p) {
    if (p.type === 'text') {
      var r = renderRunSvgK12(curX, baseLineY, p.value, fontSize, italic);
      svg += r.svg;
      curX += p.w;
    } else {
      var midX = curX + p.w / 2;
      var barY = cy - 0.5;
      svg += '<line x1="' + (curX + 1.5).toFixed(1) + '" y1="' + barY.toFixed(1) + '" x2="' + (curX + p.w - 1.5).toFixed(1) + '" y2="' + barY.toFixed(1) + '" stroke="#000" stroke-width="1.1"/>';
      var rn = renderRunSvgK12(midX - p.nw / 2, barY - 3.5, p.num, p.fSub, italic);
      var rd = renderRunSvgK12(midX - p.dw / 2, barY + p.fSub + 0.5, p.den, p.fSub, italic);
      svg += rn.svg + rd.svg;
      curX += p.w;
    }
  });
  var bbox = {
    x1: startX - 2,
    y1: cy - h / 2 - 2,
    x2: startX + totalW + 2,
    y2: cy + h / 2 + 2
  };
  return { svg: svg, bbox: bbox, width: totalW, height: h };
}
function segIntersectsRectK12(x1, y1, x2, y2, r) {
  var minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
  var minY = Math.min(y1, y2), maxY = Math.max(y1, y2);
  if (maxX < r.x1 || minX > r.x2 || maxY < r.y1 || minY > r.y2) return false;
  if (x1 >= r.x1 && x1 <= r.x2 && y1 >= r.y1 && y1 <= r.y2) return true;
  if (x2 >= r.x1 && x2 <= r.x2 && y2 >= r.y1 && y2 <= r.y2) return true;
  function ccw(ax, ay, bx, by, cx, cy) {
    return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  }
  function segSeg(ax, ay, bx, by, cx, cy, dx, dy) {
    return ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
           ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy);
  }
  return segSeg(x1, y1, x2, y2, r.x1, r.y1, r.x2, r.y1) ||
         segSeg(x1, y1, x2, y2, r.x2, r.y1, r.x2, r.y2) ||
         segSeg(x1, y1, x2, y2, r.x2, r.y2, r.x1, r.y2) ||
         segSeg(x1, y1, x2, y2, r.x1, r.y2, r.x1, r.y1);
}
function rectsOverlapK12(a, b) {
  return !(a.x2 < b.x1 || a.x1 > b.x2 || a.y2 < b.y1 || a.y1 > b.y2);
}
function clipSegmentK12(x1, y1, x2, y2, xmin, xmax, ymin, ymax) {
  var dx = x2 - x1, dy = y2 - y1;
  var t0 = 0, t1 = 1;
  var p = [-dx, dx, -dy, dy];
  var q = [x1 - xmin, xmax - x1, y1 - ymin, ymax - y1];
  for (var i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-12) {
      if (q[i] < 0) return null;
    } else {
      var t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > t1) return null;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return null;
        if (t < t1) t1 = t;
      }
    }
  }
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}
function renderPanelK12(input, ox, oy, pw, ph) {
  if (!input || !Array.isArray(input.xRange) || !Array.isArray(input.yRange)) {
    throw new Error('xRange and yRange are required arrays.');
  }
  var xmin = input.xRange[0], xmax = input.xRange[1];
  var ymin = input.yRange[0], ymax = input.yRange[1];
  if (!(xmax > xmin) || !(ymax > ymin)) {
    throw new Error('Invalid xRange or yRange.');
  }
  var padL = 30, padR = 32, padT = 30, padB = 28;
  var boxW = pw - padL - padR;
  var boxH = ph - padT - padB;
  var plotW = boxW, plotH = boxH;
  var offX = ox + padL, offY = oy + padT;
  if (input.equalAspect) {
    var sc = Math.min(boxW / (xmax - xmin), boxH / (ymax - ymin));
    plotW = (xmax - xmin) * sc;
    plotH = (ymax - ymin) * sc;
    offX = ox + padL + (boxW - plotW) / 2;
    offY = oy + padT + (boxH - plotH) / 2;
  }
  function toPx(x) { return offX + ((x - xmin) / (xmax - xmin)) * plotW; }
  function toPy(y) { return offY + ((ymax - y) / (ymax - ymin)) * plotH; }
  var svg = '';
  var segObstacles = [];
  var placedBoxes = [];
  var bounds = { minX: offX, minY: offY, maxX: offX + plotW, maxY: offY + plotH };
  function expandBounds(b) {
    if (b.x1 < bounds.minX) bounds.minX = b.x1;
    if (b.y1 < bounds.minY) bounds.minY = b.y1;
    if (b.x2 > bounds.maxX) bounds.maxX = b.x2;
    if (b.y2 > bounds.maxY) bounds.maxY = b.y2;
  }
  if (input.grid) {
    var xs = input.grid.xStep || 1;
    var ys = input.grid.yStep || 1;
    for (var gx = Math.ceil(xmin / xs) * xs; gx <= xmax + 1e-9; gx += xs) {
      var px = toPx(gx);
      svg += '<line x1="' + px.toFixed(1) + '" y1="' + toPy(ymax).toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + toPy(ymin).toFixed(1) + '" stroke="#cccccc" stroke-width="0.7"/>';
    }
    for (var gy = Math.ceil(ymin / ys) * ys; gy <= ymax + 1e-9; gy += ys) {
      var py = toPy(gy);
      svg += '<line x1="' + toPx(xmin).toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + toPx(xmax).toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#cccccc" stroke-width="0.7"/>';
    }
    svg += '<rect x="' + toPx(xmin).toFixed(1) + '" y="' + toPy(ymax).toFixed(1) + '" width="' + plotW.toFixed(1) + '" height="' + plotH.toFixed(1) + '" fill="none" stroke="#000" stroke-width="1.2"/>';
  }
  (input.polygons || []).forEach(function(poly) {
    if (!poly.points || poly.points.length < 3) return;
    var pts = poly.points.map(function(p) { return toPx(p[0]).toFixed(1) + ',' + toPy(p[1]).toFixed(1); }).join(' ');
    svg += '<polygon points="' + pts + '" fill="' + (poly.fill || '#e5e5e5') + '" stroke="none"/>';
    for (var i = 0; i < poly.points.length; i++) {
      var a = poly.points[i], b = poly.points[(i + 1) % poly.points.length];
      segObstacles.push([toPx(a[0]), toPy(a[1]), toPx(b[0]), toPy(b[1])]);
    }
  });
  var axes = input.axes || { xLabel: 'x', yLabel: 'y', showOrigin: true };
  var xAxisY = (ymin <= 0 && ymax >= 0) ? toPy(0) : toPy(ymin);
  var yAxisX = (xmin <= 0 && xmax >= 0) ? toPx(0) : toPx(xmin);
  var x0 = toPx(xmin), x1 = toPx(xmax);
  var y0 = toPy(ymin), y1 = toPy(ymax);
  svg += '<line x1="' + x0.toFixed(1) + '" y1="' + xAxisY.toFixed(1) + '" x2="' + (x1 + 8).toFixed(1) + '" y2="' + xAxisY.toFixed(1) + '" stroke="#000" stroke-width="1.3"/>';
  svg += '<polygon points="' + (x1 + 11).toFixed(1) + ',' + xAxisY.toFixed(1) + ' ' + (x1 + 3).toFixed(1) + ',' + (xAxisY - 3.5).toFixed(1) + ' ' + (x1 + 3).toFixed(1) + ',' + (xAxisY + 3.5).toFixed(1) + '" fill="#000"/>';
  segObstacles.push([x0, xAxisY, x1 + 12, xAxisY]);
  placedBoxes.push({ x1: x1 + 2, y1: xAxisY - 5, x2: x1 + 13, y2: xAxisY + 5 });
  svg += '<line x1="' + yAxisX.toFixed(1) + '" y1="' + y0.toFixed(1) + '" x2="' + yAxisX.toFixed(1) + '" y2="' + (y1 - 8).toFixed(1) + '" stroke="#000" stroke-width="1.3"/>';
  svg += '<polygon points="' + yAxisX.toFixed(1) + ',' + (y1 - 11).toFixed(1) + ' ' + (yAxisX - 3.5).toFixed(1) + ',' + (y1 - 3).toFixed(1) + ' ' + (yAxisX + 3.5).toFixed(1) + ',' + (y1 - 3).toFixed(1) + '" fill="#000"/>';
  segObstacles.push([yAxisX, y0, yAxisX, y1 - 12]);
  placedBoxes.push({ x1: yAxisX - 5, y1: y1 - 13, x2: yAxisX + 5, y2: y1 - 2 });
  expandBounds({ x1: x0, y1: y1 - 11, x2: x1 + 11, y2: y0 });
  (input.dropLines || []).forEach(function(d) {
    var px = toPx(d.x), py = toPy(d.y);
    if (d.toX) {
      svg += '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + xAxisY.toFixed(1) + '" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>';
      segObstacles.push([px, py, px, xAxisY]);
    }
    if (d.toY) {
      svg += '<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + yAxisX.toFixed(1) + '" y2="' + py.toFixed(1) + '" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>';
      segObstacles.push([px, py, yAxisX, py]);
    }
  });
  (input.segments || []).forEach(function(s) {
    var c = clipSegmentK12(s.x1, s.y1, s.x2, s.y2, xmin, xmax, ymin, ymax);
    if (!c) return;
    var px1 = toPx(c[0]), py1 = toPy(c[1]), px2 = toPx(c[2]), py2 = toPy(c[3]);
    var dashAttr = s.dash ? ' stroke-dasharray="4,3"' : '';
    svg += '<line x1="' + px1.toFixed(1) + '" y1="' + py1.toFixed(1) + '" x2="' + px2.toFixed(1) + '" y2="' + py2.toFixed(1) + '" stroke="#000" stroke-width="' + (s.strokeWidth || 1.4) + '"' + dashAttr + '/>';
    segObstacles.push([px1, py1, px2, py2]);
  });
  (input.polylines || []).forEach(function(pl) {
    if (!pl.points || pl.points.length < 2) return;
    var ptsStr = '';
    for (var i = 0; i < pl.points.length; i++) {
      var px = toPx(pl.points[i][0]), py = toPy(pl.points[i][1]);
      ptsStr += (i ? ' ' : '') + px.toFixed(1) + ',' + py.toFixed(1);
      if (i > 0) segObstacles.push([toPx(pl.points[i - 1][0]), toPy(pl.points[i - 1][1]), px, py]);
    }
    var dashAttr = pl.dash ? ' stroke-dasharray="4,3"' : '';
    svg += '<polyline points="' + ptsStr + '" fill="none" stroke="#000" stroke-width="' + (pl.strokeWidth || 1.6) + '"' + dashAttr + '/>';
  });
  var labelTasks = [];
  (input.lines || []).forEach(function(ln) {
    var segs = null;
    if (ln.a !== undefined && ln.b !== undefined && ln.c !== undefined) {
      if (Math.abs(ln.b) < 1e-12) {
        var xv = ln.c / ln.a;
        segs = clipSegmentK12(xv, ymin, xv, ymax, xmin, xmax, ymin, ymax);
      } else {
        var m0 = -ln.a / ln.b, b0 = ln.c / ln.b;
        segs = clipSegmentK12(xmin, m0 * xmin + b0, xmax, m0 * xmax + b0, xmin, xmax, ymin, ymax);
      }
    } else if (ln.m !== undefined && ln.b !== undefined) {
      segs = clipSegmentK12(xmin, ln.m * xmin + ln.b, xmax, ln.m * xmax + ln.b, xmin, xmax, ymin, ymax);
    } else {
      throw new Error('Line must specify {m, b} or {a, b, c}.');
    }
    if (!segs) return;
    var px1 = toPx(segs[0]), py1 = toPy(segs[1]), px2 = toPx(segs[2]), py2 = toPy(segs[3]);
    var dashAttr = ln.dash ? ' stroke-dasharray="4,3"' : '';
    svg += '<line x1="' + px1.toFixed(1) + '" y1="' + py1.toFixed(1) + '" x2="' + px2.toFixed(1) + '" y2="' + py2.toFixed(1) + '" stroke="#000" stroke-width="' + (ln.strokeWidth || 1.5) + '"' + dashAttr + '/>';
    segObstacles.push([px1, py1, px2, py2]);
    if (ln.label) {
      var ts = [0.86, 0.72, 0.55, 0.25, 0.14];
      var anchors = ts.map(function(t) { return [px1 * (1 - t) + px2 * t, py1 * (1 - t) + py2 * t]; });
      labelTasks.push({ text: ln.label, anchors: anchors, italic: true, fontSize: 13, isEq: true });
    }
  });
  (input.quadratics || []).forEach(function(q) {
    var N = 120;
    var polyPts = [];
    var allDrawn = [];
    for (var i = 0; i <= N; i++) {
      var x = xmin + ((xmax - xmin) * i) / N;
      var y = q.a * (x - q.h) * (x - q.h) + q.k;
      if (y >= ymin && y <= ymax) {
        polyPts.push([toPx(x), toPy(y)]);
      } else {
        if (polyPts.length >= 2) allDrawn.push(polyPts);
        polyPts = [];
      }
    }
    if (polyPts.length >= 2) allDrawn.push(polyPts);
    var dashAttr = q.dash ? ' stroke-dasharray="4,3"' : '';
    allDrawn.forEach(function(pts) {
      var d = pts.map(function(p, idx) { return (idx ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
      svg += '<path d="' + d + '" fill="none" stroke="#000" stroke-width="' + (q.strokeWidth || 1.5) + '"' + dashAttr + '/>';
      for (var k = 1; k < pts.length; k++) segObstacles.push([pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1]]);
    });
    if (q.label && allDrawn.length > 0) {
      var pts0 = allDrawn[allDrawn.length - 1];
      var anchors = [
        pts0[Math.max(0, pts0.length - 3)],
        pts0[Math.max(0, Math.floor(pts0.length * 0.85))],
        pts0[Math.floor(pts0.length * 0.72)],
        pts0[Math.min(pts0.length - 1, 3)],
        pts0[Math.floor(pts0.length * 0.18)]
      ];
      labelTasks.push({ text: q.label, anchors: anchors, italic: true, fontSize: 13, isEq: true });
    }
  });
  (input.hyperbolas || []).forEach(function(h) {
    var branches = h.positiveOnly ? [[0.02, xmax]] : [[xmin, -0.02], [0.02, xmax]];
    var dashAttr = h.dash ? ' stroke-dasharray="4,3"' : '';
    var anchorList = [];
    branches.forEach(function(br) {
      if (br[1] <= br[0]) return;
      var N = 80;
      var pts = [];
      for (var i = 0; i <= N; i++) {
        var x = br[0] + ((br[1] - br[0]) * i) / N;
        if (Math.abs(x) < 1e-4) continue;
        var y = h.k / x;
        if (y >= ymin && y <= ymax) {
          pts.push([toPx(x), toPy(y)]);
        } else {
          if (pts.length >= 2) {
            var d = pts.map(function(p, idx) { return (idx ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
            svg += '<path d="' + d + '" fill="none" stroke="#000" stroke-width="' + (h.strokeWidth || 1.5) + '"' + dashAttr + '/>';
            for (var k = 1; k < pts.length; k++) segObstacles.push([pts[k - 1][0], pts[k - 1][1], pts[k][0], pts[k][1]]);
            anchorList.push(pts[Math.floor(pts.length * 0.2)], pts[Math.floor(pts.length * 0.8)], pts[Math.floor(pts.length * 0.5)]);
          }
          pts = [];
        }
      }
      if (pts.length >= 2) {
        var d2 = pts.map(function(p, idx) { return (idx ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
        svg += '<path d="' + d2 + '" fill="none" stroke="#000" stroke-width="' + (h.strokeWidth || 1.5) + '"' + dashAttr + '/>';
        for (var k2 = 1; k2 < pts.length; k2++) segObstacles.push([pts[k2 - 1][0], pts[k2 - 1][1], pts[k2][0], pts[k2][1]]);
        anchorList.push(pts[Math.floor(pts.length * 0.2)], pts[Math.floor(pts.length * 0.8)], pts[Math.floor(pts.length * 0.5)]);
      }
    });
    if (h.label && anchorList.length > 0) {
      labelTasks.push({ text: h.label, anchors: anchorList, italic: true, fontSize: 13, isEq: true });
    }
  });
  (input.dims || []).forEach(function(dm) {
    var px1 = toPx(dm.x1), py1 = toPy(dm.y1);
    var px2 = toPx(dm.x2), py2 = toPy(dm.y2);
    var dx = px2 - px1, dy = py2 - py1;
    var len = Math.hypot(dx, dy);
    if (len < 1) return;
    var nx = -dy / len, ny = dx / len;
    var bulge = dm.bulge !== undefined ? dm.bulge : -18;
    var mx = (px1 + px2) / 2, my = (py1 + py2) / 2;
    var cx = mx + nx * bulge * 2, cy = my + ny * bulge * 2;
    svg += '<path d="M ' + px1.toFixed(1) + ',' + py1.toFixed(1) + ' Q ' + cx.toFixed(1) + ',' + cy.toFixed(1) + ' ' + px2.toFixed(1) + ',' + py2.toFixed(1) + '" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="3,3"/>';
    var prev = [px1, py1];
    for (var i = 1; i <= 16; i++) {
      var t = i / 16, u = 1 - t;
      var bx = u * u * px1 + 2 * u * t * cx + t * t * px2;
      var by = u * u * py1 + 2 * u * t * cy + t * t * py2;
      segObstacles.push([prev[0], prev[1], bx, by]);
      expandBounds({ x1: bx, y1: by, x2: bx, y2: by });
      prev = [bx, by];
    }
    var peakX = mx + nx * bulge, peakY = my + ny * bulge;
    var sign = bulge >= 0 ? 1 : -1;
    labelTasks.push({
      text: dm.label,
      anchors: [[peakX + nx * sign * 12, peakY + ny * sign * 12]],
      italic: false,
      fontSize: 13
    });
  });
  (input.points || []).forEach(function(pt) {
    var px = toPx(pt.x), py = toPy(pt.y);
    var r = pt.r !== undefined ? pt.r : 3;
    if (r > 0) {
      svg += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + r + '" fill="#000"/>';
      placedBoxes.push({ x1: px - r - 1, y1: py - r - 1, x2: px + r + 1, y2: py + r + 1 });
    }
    if (pt.label) {
      labelTasks.push({
        text: pt.label,
        anchors: [[px, py]],
        dx: pt.dx,
        dy: pt.dy,
        italic: true,
        fontSize: 13
      });
    }
  });
  function placeLabelSmart(text, anchors, opts) {
    var o = opts || {};
    var baseOffsets = o.isEq
      ? [[22, -16], [-22, -16], [22, 16], [-22, 16], [28, 0], [-28, 0], [0, -22], [0, 22], [36, -24], [-36, -24], [36, 24], [-36, 24]]
      : [[12, -12], [12, 12], [-14, -12], [-14, 12], [0, -16], [0, 17], [18, 0], [-18, 0], [22, -18], [-22, -18], [22, 18], [-22, 18], [0, -24], [0, 24]];
    var offsets = o.customOffsets
      ? o.customOffsets
      : (o.dx !== undefined || o.dy !== undefined)
        ? [[o.dx || 0, o.dy || 0]].concat(baseOffsets)
        : baseOffsets;
    var best = null;
    var bestScore = 1e9;
    for (var ai = 0; ai < anchors.length; ai++) {
      for (var oi = 0; oi < offsets.length; oi++) {
        var cx = anchors[ai][0] + offsets[oi][0];
        var cy = anchors[ai][1] + offsets[oi][1];
        var res = renderMathTextK12(cx, cy, text, o);
        var hits = 0;
        for (var si = 0; si < segObstacles.length; si++) {
          var s = segObstacles[si];
          if (segIntersectsRectK12(s[0], s[1], s[2], s[3], res.bbox)) hits += 2;
        }
        for (var bi = 0; bi < placedBoxes.length; bi++) {
          if (rectsOverlapK12(res.bbox, placedBoxes[bi])) hits += 4;
        }
        var distPen = Math.hypot(offsets[oi][0], offsets[oi][1]) * 0.08 + ai * 1.5;
        var score = hits * 100 + distPen;
        if (score < bestScore) {
          bestScore = score;
          best = res;
          if (hits === 0) {
            svg += best.svg;
            placedBoxes.push(best.bbox);
            expandBounds(best.bbox);
            return;
          }
        }
      }
    }
    if (best) {
      svg += best.svg;
      placedBoxes.push(best.bbox);
      expandBounds(best.bbox);
    }
  }
  if (axes.xLabel) {
    var xm = renderMathTextK12(0, 0, axes.xLabel, { fontSize: 13 });
    var xr = renderMathTextK12(x1 + 15 + xm.width / 2, xAxisY + 1, axes.xLabel, { fontSize: 13 });
    svg += xr.svg;
    placedBoxes.push(xr.bbox);
    expandBounds(xr.bbox);
  }
  if (axes.yLabel) {
    var ym = renderMathTextK12(0, 0, axes.yLabel, { fontSize: 13 });
    var yr = renderMathTextK12(yAxisX, y1 - 16 - ym.height / 2, axes.yLabel, { fontSize: 13 });
    svg += yr.svg;
    placedBoxes.push(yr.bbox);
    expandBounds(yr.bbox);
  }
  var ticks = input.ticks || {};
  (ticks.x || []).forEach(function(tk) {
    var val = typeof tk === 'number' ? tk : tk.val;
    var lbl = typeof tk === 'number' ? fmtNumK12(tk) : tk.label;
    var px = toPx(val);
    var ym = renderMathTextK12(0, 0, lbl, { italic: false, fontSize: 13 });
    var dyOff = ym.height / 2 + 6;
    placeLabelSmart(lbl, [[px, xAxisY]], {
      italic: false,
      fontSize: 13,
      customOffsets: [[0, dyOff], [0, -dyOff], [16, dyOff], [-16, dyOff], [16, -dyOff], [-16, -dyOff], [22, dyOff], [-22, dyOff]]
    });
  });
  (ticks.y || []).forEach(function(tk) {
    var val = typeof tk === 'number' ? tk : tk.val;
    var lbl = typeof tk === 'number' ? fmtNumK12(tk) : tk.label;
    var py = toPy(val);
    var ym = renderMathTextK12(0, 0, lbl, { italic: false, fontSize: 13 });
    var dxOff = ym.width / 2 + 6;
    placeLabelSmart(lbl, [[yAxisX, py]], {
      italic: false,
      fontSize: 13,
      customOffsets: [[-dxOff, 0], [dxOff, 0], [-dxOff, -12], [-dxOff, 12], [dxOff, -12], [dxOff, 12]]
    });
  });
  if (axes.showOrigin !== false && xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
    var oLbl = axes.originLabel || 'O';
    placeLabelSmart(oLbl, [[yAxisX, xAxisY]], {
      italic: false,
      fontSize: 13,
      customOffsets: [[-11, 14], [11, 14], [-11, -12], [11, -12]]
    });
  }
  (input.labels || []).forEach(function(lb) {
    placeLabelSmart(lb.text, [[toPx(lb.x), toPy(lb.y)]], {
      dx: lb.dx !== undefined ? lb.dx : 0,
      dy: lb.dy !== undefined ? lb.dy : 0,
      italic: lb.italic !== undefined ? lb.italic : false,
      fontSize: 13
    });
  });
  labelTasks.forEach(function(t) {
    placeLabelSmart(t.text, t.anchors, { dx: t.dx, dy: t.dy, italic: t.italic, fontSize: t.fontSize, isEq: t.isEq });
  });
  return { svg: svg, bounds: bounds };
}
const NEW_TOOLS = {
  drawCoordPlaneK12: function(input) {
    if (!input || typeof input !== 'object') {
      throw new Error('Input must be an object.');
    }
    var panels = input.panels;
    if (Array.isArray(panels) && panels.length > 0) {
      var cols = input.columns || 3;
      var totalW = 420;
      var cellW = Math.floor(totalW / cols);
      var cellH = 145;
      var allSvg = '';
      var gBounds = { minX: 0, minY: 0, maxX: totalW, maxY: Math.ceil(panels.length / cols) * cellH };
      panels.forEach(function(p, idx) {
        var r = Math.floor(idx / cols);
        var c = idx % cols;
        var ox = c * cellW;
        var oy = r * cellH;
        if (p.title) {
          allSvg += '<text x="' + (ox + 10) + '" y="' + (oy + 16) + '" font-size="13" font-family="sans-serif" fill="#000">' + escXmlK12(p.title) + '</text>';
        }
        var res = renderPanelK12(p, ox, oy + 14, cellW, cellH - 14);
        allSvg += res.svg;
        gBounds.minX = Math.min(gBounds.minX, res.bounds.minX);
        gBounds.minY = Math.min(gBounds.minY, res.bounds.minY);
        gBounds.maxX = Math.max(gBounds.maxX, res.bounds.maxX);
        gBounds.maxY = Math.max(gBounds.maxY, res.bounds.maxY);
      });
      var vx = Math.floor(gBounds.minX - 6);
      var vy = Math.floor(gBounds.minY - 6);
      var vw = Math.ceil(gBounds.maxX - gBounds.minX + 12);
      var vh = Math.ceil(gBounds.maxY - gBounds.minY + 12);
      return '<svg xmlns="http://www.w3.org/2000/svg" width="' + vw + '" height="' + vh + '" viewBox="' + vx + ' ' + vy + ' ' + vw + ' ' + vh + '"><rect x="' + vx + '" y="' + vy + '" width="' + vw + '" height="' + vh + '" fill="#ffffff"/>' + allSvg + '</svg>';
    }
    var pw = input.width || 370;
    var ph = input.height || 340;
    var res = renderPanelK12(input, 0, 0, pw, ph);
    var vx0 = Math.floor(res.bounds.minX - 10);
    var vy0 = Math.floor(res.bounds.minY - 10);
    var vw0 = Math.ceil(res.bounds.maxX - res.bounds.minX + 20);
    var vh0 = Math.ceil(res.bounds.maxY - res.bounds.minY + 20);
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + vw0 + '" height="' + vh0 + '" viewBox="' + vx0 + ' ' + vy0 + ' ' + vw0 + ' ' + vh0 + '"><rect x="' + vx0 + '" y="' + vy0 + '" width="' + vw0 + '" height="' + vh0 + '" fill="#ffffff"/>' + res.svg + '</svg>';
  }
};
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();
;(function(){const box={exports:{}};(function(module,exports){
function escXmlH1(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function isFiniteNumH1(v) {
  return typeof v === "number" && Number.isFinite(v);
}
function assertRangeH1(r, name) {
  if (!Array.isArray(r) || r.length !== 2 || !isFiniteNumH1(r[0]) || !isFiniteNumH1(r[1]) || r[0] >= r[1]) {
    throw new Error("Invalid " + name + ": must be [min, max] with min < max");
  }
}
function clampStrokeH1(w, def) {
  if (w === undefined) return def;
  if (!isFiniteNumH1(w) || w <= 0 || w > 2) {
    throw new Error("strokeWidth must be in (0, 2]");
  }
  return w;
}
function hasKoreanH1(str) {
  return /[\uAC00-\uD7AF\u3130-\u318F]/.test(str);
}
var SUB_MAP_H1 = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
  "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
  "ₙ": "n", "ₘ": "m", "ₖ": "k"
};
function normalizeSubscriptsH1(str) {
  var out = "";
  for (var i = 0; i < str.length; i++) {
    var ch = str.charAt(i);
    if (SUB_MAP_H1[ch]) out += "_" + SUB_MAP_H1[ch];
    else out += ch;
  }
  return out;
}
function tokenizeMathH1(raw) {
  var str = normalizeSubscriptsH1(String(raw));
  var tokens = [];
  var i = 0;
  var fracRe = /^\(([^()]+)\)\/\(([^()]+)\)/;
  while (i < str.length) {
    var rest = str.slice(i);
    var m = rest.match(fracRe);
    if (m) {
      tokens.push({ type: "frac", num: m[1], den: m[2] });
      i += m[0].length;
    } else if (str.charAt(i) === "_" && i + 1 < str.length) {
      tokens.push({ type: "sub", text: str.charAt(i + 1) });
      i += 2;
    } else if (str.charAt(i) === "²") {
      tokens.push({ type: "sup", text: "2" });
      i += 1;
    } else {
      var buf = "";
      while (i < str.length) {
        var r2 = str.slice(i);
        if (fracRe.test(r2) || str.charAt(i) === "_" || str.charAt(i) === "²") break;
        buf += str.charAt(i);
        i++;
      }
      if (buf) tokens.push({ type: "text", text: buf });
    }
  }
  return tokens;
}
function measurePlainWidthH1(text, size) {
  var w = 0;
  for (var i = 0; i < text.length; i++) {
    var ch = text.charAt(i);
    w += /[\uAC00-\uD7AF\u3130-\u318F]/.test(ch) ? size * 0.96 : size * 0.56;
  }
  return w;
}
function measureRichTextH1(raw, size) {
  var tokens = tokenizeMathH1(raw);
  var totalW = 0;
  var hasFrac = false;
  tokens.forEach(function (tk) {
    if (tk.type === "frac") {
      hasFrac = true;
      var nw = measurePlainWidthH1(tk.num, size * 0.85);
      var dw = measurePlainWidthH1(tk.den, size * 0.85);
      totalW += Math.max(nw, dw) + 6;
    } else if (tk.type === "sub" || tk.type === "sup") {
      totalW += measurePlainWidthH1(tk.text, size * 0.72);
    } else {
      totalW += measurePlainWidthH1(tk.text, size);
    }
  });
  if (totalW < size * 0.6) totalW = size * 0.6;
  return { w: totalW, h: hasFrac ? size * 2.1 : size * 1.15, hasFrac: hasFrac, tokens: tokens };
}
function estimateRichBoxH1(x, y, raw, size, anchor) {
  var m = measureRichTextH1(raw, size);
  var x1 = x;
  if (anchor === "middle") x1 = x - m.w / 2;
  else if (anchor === "end") x1 = x - m.w;
  var top = m.hasFrac ? y - size * 1.35 : y - size * 0.88;
  var bot = m.hasFrac ? y + size * 0.75 : y + size * 0.27;
  return { x1: x1, y1: top, x2: x1 + m.w, y2: bot };
}
function renderRichSvgH1(x, y, raw, size, anchor, italic) {
  var m = measureRichTextH1(raw, size);
  var startX = x;
  if (anchor === "middle") startX = x - m.w / 2;
  else if (anchor === "end") startX = x - m.w;
  var fontFam = italic ? "serif" : (hasKoreanH1(raw) ? "sans-serif" : "serif");
  var fontStyle = italic ? ' font-style="italic"' : "";
  var curX = startX;
  var parts = [];
  m.tokens.forEach(function (tk) {
    if (tk.type === "frac") {
      var fSize = Math.round(size * 0.85);
      var nw = measurePlainWidthH1(tk.num, fSize);
      var dw = measurePlainWidthH1(tk.den, fSize);
      var fw = Math.max(nw, dw) + 4;
      var cx = curX + fw / 2;
      var barY = y - size * 0.34;
      parts.push('<text x="' + cx.toFixed(2) + '" y="' + (barY - 3).toFixed(2) + '" font-family="serif"' + fontStyle + ' font-size="' + fSize + '" text-anchor="middle" fill="#000000">' + escXmlH1(tk.num) + "</text>");
      parts.push('<line x1="' + curX.toFixed(2) + '" y1="' + barY.toFixed(2) + '" x2="' + (curX + fw).toFixed(2) + '" y2="' + barY.toFixed(2) + '" stroke="#000000" stroke-width="0.9"/>');
      parts.push('<text x="' + cx.toFixed(2) + '" y="' + (barY + fSize + 1).toFixed(2) + '" font-family="serif"' + fontStyle + ' font-size="' + fSize + '" text-anchor="middle" fill="#000000">' + escXmlH1(tk.den) + "</text>");
      curX += fw + 2;
    } else if (tk.type === "sub") {
      var sSize = Math.round(size * 0.72);
      var sw = measurePlainWidthH1(tk.text, sSize);
      parts.push('<text x="' + curX.toFixed(2) + '" y="' + (y + 3.5).toFixed(2) + '" font-family="' + fontFam + '"' + fontStyle + ' font-size="' + sSize + '" text-anchor="start" fill="#000000">' + escXmlH1(tk.text) + "</text>");
      curX += sw;
    } else if (tk.type === "sup") {
      var pSize = Math.round(size * 0.72);
      var pw = measurePlainWidthH1(tk.text, pSize);
      parts.push('<text x="' + curX.toFixed(2) + '" y="' + (y - size * 0.42).toFixed(2) + '" font-family="' + fontFam + '" font-size="' + pSize + '" text-anchor="start" fill="#000000">' + escXmlH1(tk.text) + "</text>");
      curX += pw;
    } else {
      var tw = measurePlainWidthH1(tk.text, size);
      parts.push('<text x="' + curX.toFixed(2) + '" y="' + y.toFixed(2) + '" font-family="' + fontFam + '"' + fontStyle + ' font-size="' + size + '" text-anchor="start" fill="#000000">' + escXmlH1(tk.text) + "</text>");
      curX += tw;
    }
  });
  return parts.join("\n");
}
function boxesOverlapH1(a, b, pad) {
  var p = pad || 2;
  return !(a.x2 + p <= b.x1 || b.x2 + p <= a.x1 || a.y2 + p <= b.y1 || b.y2 + p <= a.y1);
}
function segIntersectsBoxH1(seg, box) {
  var minX = Math.min(seg.x1, seg.x2);
  var maxX = Math.max(seg.x1, seg.x2);
  var minY = Math.min(seg.y1, seg.y2);
  var maxY = Math.max(seg.y1, seg.y2);
  if (maxX < box.x1 || minX > box.x2 || maxY < box.y1 || minY > box.y2) return false;
  var dx = seg.x2 - seg.x1;
  var dy = seg.y2 - seg.y1;
  var t0 = 0, t1 = 1;
  var p = [-dx, dx, -dy, dy];
  var q = [seg.x1 - box.x1, box.x2 - seg.x1, seg.y1 - box.y1, box.y2 - seg.y1];
  for (var i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-9) {
      if (q[i] < 0) return false;
    } else {
      var t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > t1) return false;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return false;
        if (t < t1) t1 = t;
      }
    }
  }
  return t0 <= t1;
}
function clipSegmentToRectH1(x1, y1, x2, y2, xmin, ymin, xmax, ymax) {
  var dx = x2 - x1;
  var dy = y2 - y1;
  var t0 = 0, t1 = 1;
  var p = [-dx, dx, -dy, dy];
  var q = [x1 - xmin, xmax - x1, y1 - ymin, ymax - y1];
  for (var i = 0; i < 4; i++) {
    if (Math.abs(p[i]) < 1e-12) {
      if (q[i] < 0) return null;
    } else {
      var t = q[i] / p[i];
      if (p[i] < 0) {
        if (t > t1) return null;
        if (t > t0) t0 = t;
      } else {
        if (t < t0) return null;
        if (t < t1) t1 = t;
      }
    }
  }
  if (t0 > t1) return null;
  return [x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy];
}
function clipLineToBoxH1(a, b, c, xmin, ymin, xmax, ymax) {
  var pts = [];
  if (Math.abs(b) > 1e-12) {
    var yL = -(a * xmin + c) / b;
    if (yL >= ymin - 1e-9 && yL <= ymax + 1e-9) pts.push([xmin, yL]);
    var yR = -(a * xmax + c) / b;
    if (yR >= ymin - 1e-9 && yR <= ymax + 1e-9) pts.push([xmax, yR]);
  }
  if (Math.abs(a) > 1e-12) {
    var xB = -(b * ymin + c) / a;
    if (xB >= xmin - 1e-9 && xB <= xmax + 1e-9) pts.push([xB, ymin]);
    var xT = -(b * ymax + c) / a;
    if (xT >= xmin - 1e-9 && xT <= xmax + 1e-9) pts.push([xT, ymax]);
  }
  var uniq = [];
  for (var i = 0; i < pts.length; i++) {
    var ok = true;
    for (var j = 0; j < uniq.length; j++) {
      if (Math.hypot(pts[i][0] - uniq[j][0], pts[i][1] - uniq[j][1]) < 1e-6) {
        ok = false;
        break;
      }
    }
    if (ok) uniq.push(pts[i]);
  }
  if (uniq.length < 2) return null;
  return [uniq[0], uniq[1]];
}
function renderPanelH1(panel, ox, oy, pw, ph, bounds) {
  assertRangeH1(panel.xRange, "xRange");
  assertRangeH1(panel.yRange, "yRange");
  var xmin = panel.xRange[0], xmax = panel.xRange[1];
  var ymin = panel.yRange[0], ymax = panel.yRange[1];
  function mx(x) { return ox + ((x - xmin) / (xmax - xmin)) * pw; }
  function my(y) { return oy + ph - ((y - ymin) / (ymax - ymin)) * ph; }
  function expand(x, y) {
    if (x < bounds.minX) bounds.minX = x;
    if (x > bounds.maxX) bounds.maxX = x;
    if (y < bounds.minY) bounds.minY = y;
    if (y > bounds.maxY) bounds.maxY = y;
  }
  function expandBox(box) {
    expand(box.x1, box.y1);
    expand(box.x2, box.y2);
  }
  var out = [];
  var placedBoxes = [];
  var obstacles = [];
  function addObstacle(x1, y1, x2, y2) {
    obstacles.push({ x1: x1, y1: y1, x2: x2, y2: y2 });
    expand(x1, y1);
    expand(x2, y2);
  }
  function placeText(px, py, text, opts) {
    var size = (opts && opts.size) || 13;
    var anchor = (opts && opts.anchor) || "middle";
    var italic = opts && opts.italic;
    var hasFixed = opts && (isFiniteNumH1(opts.dx) || isFiniteNumH1(opts.dy));
    var bestX = px + ((opts && opts.dx) || 0);
    var bestY = py + ((opts && opts.dy) || 0);
    var bestBox = estimateRichBoxH1(bestX, bestY, text, size, anchor);
    if (!hasFixed) {
      var candidates = (opts && opts.candidates) || [
        [0, 0], [10, -10], [-10, -10], [10, 14], [-10, 14],
        [14, 2], [-14, 2], [0, -14], [0, 16], [18, -14], [-18, -14]
      ];
      var bestScore = Infinity;
      for (var i = 0; i < candidates.length; i++) {
        var cx = px + candidates[i][0];
        var cy = py + candidates[i][1];
        var box = estimateRichBoxH1(cx, cy, text, size, anchor);
        var score = 0;
        for (var j = 0; j < placedBoxes.length; j++) {
          if (boxesOverlapH1(box, placedBoxes[j], 2)) score += 1000;
        }
        for (var k = 0; k < obstacles.length; k++) {
          if (segIntersectsBoxH1(obstacles[k], box)) score += 60;
        }
        score += 0.1 * Math.hypot(candidates[i][0], candidates[i][1]);
        if (score < bestScore) {
          bestScore = score;
          bestX = cx;
          bestY = cy;
          bestBox = box;
        }
      }
    }
    placedBoxes.push(bestBox);
    expandBox(bestBox);
    out.push(renderRichSvgH1(bestX, bestY, text, size, anchor, italic));
    return { x: bestX, y: bestY, box: bestBox };
  }
  if (panel.grid) {
    if (isFiniteNumH1(panel.grid.xStep) && panel.grid.xStep > 0) {
      var gx = Math.ceil(xmin / panel.grid.xStep) * panel.grid.xStep;
      for (var cnt = 0; gx <= xmax + 1e-9 && cnt < 200; gx += panel.grid.xStep, cnt++) {
        var sx = mx(gx);
        out.push('<line x1="' + sx.toFixed(2) + '" y1="' + oy.toFixed(2) + '" x2="' + sx.toFixed(2) + '" y2="' + (oy + ph).toFixed(2) + '" stroke="#cccccc" stroke-width="0.7"/>');
      }
    }
    if (isFiniteNumH1(panel.grid.yStep) && panel.grid.yStep > 0) {
      var gy = Math.ceil(ymin / panel.grid.yStep) * panel.grid.yStep;
      for (var cntY = 0; gy <= ymax + 1e-9 && cntY < 200; gy += panel.grid.yStep, cntY++) {
        var sy = my(gy);
        out.push('<line x1="' + ox.toFixed(2) + '" y1="' + sy.toFixed(2) + '" x2="' + (ox + pw).toFixed(2) + '" y2="' + sy.toFixed(2) + '" stroke="#cccccc" stroke-width="0.7"/>');
      }
    }
  }
  if (Array.isArray(panel.polygons)) {
    panel.polygons.forEach(function (poly) {
      if (!Array.isArray(poly.points) || poly.points.length < 3) throw new Error("Polygon needs >= 3 points");
      var ptsStr = poly.points.map(function (pt) {
        var px = mx(pt[0]), py = my(pt[1]);
        expand(px, py);
        return px.toFixed(2) + "," + py.toFixed(2);
      }).join(" ");
      var fill = poly.fill || "#e0e0e0";
      var stroke = poly.stroke || "#000000";
      var sw = poly.strokeWidth !== undefined ? clampStrokeH1(poly.strokeWidth, 1.0) : 1.0;
      out.push('<polygon points="' + ptsStr + '" fill="' + escXmlH1(fill) + '" stroke="' + escXmlH1(stroke) + '" stroke-width="' + sw + '"/>');
    });
  }
  var axes = panel.axes || {};
  var hasXAxis = ymin <= 0 && ymax >= 0;
  var hasYAxis = xmin <= 0 && xmax >= 0;
  var xAxisY = hasXAxis ? my(0) : (ymin > 0 ? oy + ph : oy);
  var yAxisX = hasYAxis ? mx(0) : (xmin > 0 ? ox : ox + pw);
  var arrows = axes.arrows !== false;
  if (!axes.hideAxes) {
    addObstacle(ox, xAxisY, ox + pw, xAxisY);
    out.push('<line x1="' + ox.toFixed(2) + '" y1="' + xAxisY.toFixed(2) + '" x2="' + (ox + pw).toFixed(2) + '" y2="' + xAxisY.toFixed(2) + '" stroke="#000000" stroke-width="1.2"/>');
    if (axes.axisBreakX) {
      var bx = ox + 14;
      out.push('<rect x="' + (bx - 4).toFixed(2) + '" y="' + (xAxisY - 4).toFixed(2) + '" width="8" height="8" fill="#ffffff"/>');
      out.push('<path d="M' + (bx - 4).toFixed(2) + ',' + (xAxisY + 3).toFixed(2) + ' Q' + (bx - 1).toFixed(2) + ',' + (xAxisY - 4).toFixed(2) + ' ' + bx.toFixed(2) + ',' + xAxisY.toFixed(2) + ' T' + (bx + 4).toFixed(2) + ',' + (xAxisY - 3).toFixed(2) + '" fill="none" stroke="#000000" stroke-width="1.1"/>');
    }
    if (arrows) {
      out.push('<polygon points="' + (ox + pw + 4).toFixed(2) + ',' + xAxisY.toFixed(2) + ' ' + (ox + pw - 4).toFixed(2) + ',' + (xAxisY - 3).toFixed(2) + ' ' + (ox + pw - 4).toFixed(2) + ',' + (xAxisY + 3).toFixed(2) + '" fill="#000000"/>');
      expand(ox + pw + 4, xAxisY);
    }
    addObstacle(yAxisX, oy, yAxisX, oy + ph);
    out.push('<line x1="' + yAxisX.toFixed(2) + '" y1="' + (oy + ph).toFixed(2) + '" x2="' + yAxisX.toFixed(2) + '" y2="' + oy.toFixed(2) + '" stroke="#000000" stroke-width="1.2"/>');
    if (arrows) {
      out.push('<polygon points="' + yAxisX.toFixed(2) + ',' + (oy - 4).toFixed(2) + ' ' + (yAxisX - 3).toFixed(2) + ',' + (oy + 4).toFixed(2) + ' ' + (yAxisX + 3).toFixed(2) + ',' + (oy + 4).toFixed(2) + '" fill="#000000"/>');
      expand(yAxisX, oy - 4);
    }
  }
  if (Array.isArray(panel.lines)) {
    panel.lines.forEach(function (ln) {
      var a, b, c;
      if (isFiniteNumH1(ln.a) && isFiniteNumH1(ln.b) && isFiniteNumH1(ln.c)) {
        a = ln.a; b = ln.b; c = ln.c;
      } else if (isFiniteNumH1(ln.m) && isFiniteNumH1(ln.b)) {
        a = ln.m; b = -1; c = ln.b;
      } else if (Array.isArray(ln.p1) && Array.isArray(ln.p2)) {
        a = ln.p2[1] - ln.p1[1];
        b = ln.p1[0] - ln.p2[0];
        c = -(a * ln.p1[0] + b * ln.p1[1]);
      } else {
        throw new Error("Invalid line specification");
      }
      if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) throw new Error("Degenerate line");
      var seg = clipLineToBoxH1(a, b, c, xmin, ymin, xmax, ymax);
      if (seg) {
        var sx1 = mx(seg[0][0]), sy1 = my(seg[0][1]);
        var sx2 = mx(seg[1][0]), sy2 = my(seg[1][1]);
        var sw = clampStrokeH1(ln.strokeWidth, 1.6);
        var dashAttr = Array.isArray(ln.dash) ? ' stroke-dasharray="' + ln.dash.join(",") + '"' : "";
        addObstacle(sx1, sy1, sx2, sy2);
        out.push('<line x1="' + sx1.toFixed(2) + '" y1="' + sy1.toFixed(2) + '" x2="' + sx2.toFixed(2) + '" y2="' + sy2.toFixed(2) + '" stroke="#000000" stroke-width="' + sw + '"' + dashAttr + "/>");
      }
    });
  }
  if (Array.isArray(panel.quadratics)) {
    panel.quadratics.forEach(function (q) {
      if (!isFiniteNumH1(q.a) || q.a === 0) throw new Error("Quadratic 'a' must be non-zero");
      var evalQ;
      if (isFiniteNumH1(q.h) || isFiniteNumH1(q.k)) {
        var h = q.h || 0, k = q.k || 0;
        evalQ = function (x) { return q.a * (x - h) * (x - h) + k; };
      } else {
        var b = q.b || 0, c = q.c || 0;
        evalQ = function (x) { return q.a * x * x + b * x + c; };
      }
      var steps = 180;
      var sw = clampStrokeH1(q.strokeWidth, 1.6);
      var dashAttr = Array.isArray(q.dash) ? ' stroke-dasharray="' + q.dash.join(",") + '"' : "";
      var pathD = [];
      for (var i = 0; i < steps; i++) {
        var x1 = xmin + ((xmax - xmin) * i) / steps;
        var x2 = xmin + ((xmax - xmin) * (i + 1)) / steps;
        var clipped = clipSegmentToRectH1(x1, evalQ(x1), x2, evalQ(x2), xmin, ymin, xmax, ymax);
        if (clipped) {
          var sx1 = mx(clipped[0]), sy1 = my(clipped[1]);
          var sx2 = mx(clipped[2]), sy2 = my(clipped[3]);
          if (i % 6 === 0) addObstacle(sx1, sy1, sx2, sy2);
          pathD.push("M" + sx1.toFixed(2) + "," + sy1.toFixed(2) + "L" + sx2.toFixed(2) + "," + sy2.toFixed(2));
        }
      }
      if (pathD.length > 0) {
        out.push('<path d="' + pathD.join(" ") + '" fill="none" stroke="#000000" stroke-width="' + sw + '"' + dashAttr + "/>");
      }
    });
  }
  if (Array.isArray(panel.hyperbolas)) {
    panel.hyperbolas.forEach(function (hyp) {
      if (!isFiniteNumH1(hyp.k) || hyp.k === 0) throw new Error("Hyperbola 'k' must be non-zero");
      var dom = hyp.domain || "both";
      var sw = clampStrokeH1(hyp.strokeWidth, 1.6);
      var dashAttr = Array.isArray(hyp.dash) ? ' stroke-dasharray="' + hyp.dash.join(",") + '"' : "";
      var branches = [];
      if (dom === "pos" || dom === "both") branches.push([Math.max(xmin, 1e-4), xmax]);
      if (dom === "neg" || dom === "both") branches.push([xmin, Math.min(xmax, -1e-4)]);
      branches.forEach(function (br) {
        if (br[0] >= br[1]) return;
        var steps = 160;
        var pathD = [];
        for (var i = 0; i < steps; i++) {
          var x1 = br[0] + ((br[1] - br[0]) * i) / steps;
          var x2 = br[0] + ((br[1] - br[0]) * (i + 1)) / steps;
          var clipped = clipSegmentToRectH1(x1, hyp.k / x1, x2, hyp.k / x2, xmin, ymin, xmax, ymax);
          if (clipped) {
            var sx1 = mx(clipped[0]), sy1 = my(clipped[1]);
            var sx2 = mx(clipped[2]), sy2 = my(clipped[3]);
            if (i % 6 === 0) addObstacle(sx1, sy1, sx2, sy2);
            pathD.push("M" + sx1.toFixed(2) + "," + sy1.toFixed(2) + "L" + sx2.toFixed(2) + "," + sy2.toFixed(2));
          }
        }
        if (pathD.length > 0) {
          out.push('<path d="' + pathD.join(" ") + '" fill="none" stroke="#000000" stroke-width="' + sw + '"' + dashAttr + "/>");
        }
      });
    });
  }
  if (Array.isArray(panel.polylines)) {
    panel.polylines.forEach(function (pl) {
      if (!Array.isArray(pl.points) || pl.points.length < 2) throw new Error("Polyline needs >= 2 points");
      var sw = clampStrokeH1(pl.strokeWidth, 1.6);
      var dashAttr = Array.isArray(pl.dash) ? ' stroke-dasharray="' + pl.dash.join(",") + '"' : "";
      var ptsStr = [];
      for (var i = 0; i < pl.points.length; i++) {
        var px = mx(pl.points[i][0]), py = my(pl.points[i][1]);
        ptsStr.push(px.toFixed(2) + "," + py.toFixed(2));
        if (i > 0) addObstacle(mx(pl.points[i - 1][0]), my(pl.points[i - 1][1]), px, py);
      }
      out.push('<polyline points="' + ptsStr.join(" ") + '" fill="none" stroke="#000000" stroke-width="' + sw + '"' + dashAttr + "/>");
    });
  }
  if (Array.isArray(panel.segments)) {
    panel.segments.forEach(function (seg) {
      var sx1 = mx(seg.p1[0]), sy1 = my(seg.p1[1]);
      var sx2 = mx(seg.p2[0]), sy2 = my(seg.p2[1]);
      var sw = clampStrokeH1(seg.strokeWidth, 1.0);
      var dashAttr = Array.isArray(seg.dash) ? ' stroke-dasharray="' + seg.dash.join(",") + '"' : "";
      addObstacle(sx1, sy1, sx2, sy2);
      out.push('<line x1="' + sx1.toFixed(2) + '" y1="' + sy1.toFixed(2) + '" x2="' + sx2.toFixed(2) + '" y2="' + sy2.toFixed(2) + '" stroke="#000000" stroke-width="' + sw + '"' + dashAttr + "/>");
    });
  }
  if (panel.ticks) {
    if (Array.isArray(panel.ticks.x)) {
      panel.ticks.x.forEach(function (t) {
        var obj = typeof t === "number" ? { v: t } : t;
        var tx = mx(obj.v);
        var txt = obj.label !== undefined ? String(obj.label) : String(obj.v);
        placeText(tx, xAxisY + 15, txt, {
          size: 13,
          anchor: "middle",
          italic: false,
          dx: obj.dx,
          dy: obj.dy,
          candidates: [[0, 0], [0, 4], [4, 0], [-4, 0], [0, -20]]
        });
      });
    }
    if (Array.isArray(panel.ticks.y)) {
      panel.ticks.y.forEach(function (t) {
        var obj = typeof t === "number" ? { v: t } : t;
        var ty = my(obj.v);
        var txt = obj.label !== undefined ? String(obj.label) : String(obj.v);
        placeText(yAxisX - 7, ty + 4, txt, {
          size: 13,
          anchor: "end",
          italic: false,
          dx: obj.dx,
          dy: obj.dy,
          candidates: [[0, 0], [-4, 0], [0, -4], [0, 4]]
        });
      });
    }
  }
  if (!axes.hideAxes) {
    if (axes.xLabel) {
      placeText(ox + pw + 8, xAxisY + 4, axes.xLabel, {
        size: 13,
        anchor: "start",
        italic: !hasKoreanH1(axes.xLabel),
        candidates: [[0, 0], [0, 14], [-8, 16]]
      });
    }
    if (axes.yLabel) {
      placeText(yAxisX, oy - 10, axes.yLabel, {
        size: 13,
        anchor: hasKoreanH1(axes.yLabel) ? "end" : "middle",
        italic: !hasKoreanH1(axes.yLabel),
        candidates: [[0, 0], [-6, 0], [8, 0]]
      });
    }
    if (axes.showOrigin !== false && hasXAxis && hasYAxis) {
      placeText(yAxisX - 10, xAxisY + 14, axes.originLabel || "O", {
        size: 13,
        anchor: "middle",
        italic: false,
        candidates: [[0, 0], [-4, 2], [12, 2], [-6, -16]]
      });
    }
  }
  if (Array.isArray(panel.points)) {
    panel.points.forEach(function (pt) {
      var px = mx(pt.x), py = my(pt.y);
      var r = pt.r !== undefined ? pt.r : 2.5;
      if (r > 0) {
        out.push('<circle cx="' + px.toFixed(2) + '" cy="' + py.toFixed(2) + '" r="' + r + '" fill="#000000"/>');
        expand(px - r, py - r);
        expand(px + r, py + r);
      }
      if (pt.label) {
        placeText(px, py, pt.label, {
          size: 13,
          anchor: "middle",
          italic: pt.italic !== false,
          dx: pt.dx,
          dy: pt.dy,
          candidates: [[10, -8], [-10, -8], [10, 14], [-10, 14], [14, 4], [-14, 4], [0, -12], [0, 16]]
        });
      }
    });
  }
  if (Array.isArray(panel.labels)) {
    panel.labels.forEach(function (lb) {
      var lx = mx(lb.x), ly = my(lb.y);
      var placed = placeText(lx, ly, lb.text, {
        size: lb.size || 13,
        anchor: lb.align || "middle",
        italic: lb.italic !== undefined ? lb.italic : !hasKoreanH1(lb.text),
        dx: lb.dx,
        dy: lb.dy
      });
      if (Array.isArray(lb.arrowTo)) {
        var tx = mx(lb.arrowTo[0]), ty = my(lb.arrowTo[1]);
        var cx = (placed.box.x1 + placed.box.x2) / 2;
        var cy = (placed.box.y1 + placed.box.y2) / 2;
        out.push('<line x1="' + cx.toFixed(2) + '" y1="' + (placed.box.y2 + 1).toFixed(2) + '" x2="' + tx.toFixed(2) + '" y2="' + ty.toFixed(2) + '" stroke="#000000" stroke-width="0.9"/>');
        expand(tx, ty);
      }
    });
  }
  if (Array.isArray(panel.legend) && panel.legend.length > 0) {
    var lw = 76;
    var lh = panel.legend.length * 18 + 8;
    var lx0 = ox + pw - lw - 4;
    var ly0 = oy + 4;
    out.push('<rect x="' + lx0.toFixed(2) + '" y="' + ly0.toFixed(2) + '" width="' + lw + '" height="' + lh + '" fill="#ffffff" stroke="#000000" stroke-width="0.9"/>');
    expand(lx0, ly0);
    expand(lx0 + lw, ly0 + lh);
    panel.legend.forEach(function (item, idx) {
      var iy = ly0 + 15 + idx * 18;
      var sw = clampStrokeH1(item.strokeWidth, 1.5);
      var dashAttr = Array.isArray(item.dash) ? ' stroke-dasharray="' + item.dash.join(",") + '"' : "";
      out.push('<line x1="' + (lx0 + 6).toFixed(2) + '" y1="' + (iy - 4).toFixed(2) + '" x2="' + (lx0 + 26).toFixed(2) + '" y2="' + (iy - 4).toFixed(2) + '" stroke="#000000" stroke-width="' + sw + '"' + dashAttr + "/>");
      out.push('<text x="' + (lx0 + 32).toFixed(2) + '" y="' + iy.toFixed(2) + '" font-family="sans-serif" font-size="13" fill="#000000">' + escXmlH1(item.text) + "</text>");
    });
  }
  if (panel.title) {
    var tBox = estimateRichBoxH1(ox - 10, oy - 12, panel.title, 14, "start");
    expandBox(tBox);
    out.push('<text x="' + (ox - 10).toFixed(2) + '" y="' + (oy - 12).toFixed(2) + '" font-family="sans-serif" font-size="14" fill="#000000">' + escXmlH1(panel.title) + "</text>");
  }
  return out.join("\n");
}
function finalizeSvgH1(bodyParts, bounds, isGrid) {
  var pad = 10;
  var vx = bounds.minX - pad;
  var vy = bounds.minY - pad;
  var vw = bounds.maxX - bounds.minX + 2 * pad;
  var vh = bounds.maxY - bounds.minY + 2 * pad;
  var longSide = Math.max(vw, vh);
  var scale = 1;
  if (longSide < 340) scale = 360 / longSide;
  else if (longSide > 420) scale = 400 / longSide;
  if (isGrid) scale = Math.min(1.2, 540 / vw);
  var svgW = Math.round(vw * scale);
  var svgH = Math.round(vh * scale);
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' + svgW + '" height="' + svgH +
    '" viewBox="' + vx.toFixed(1) + " " + vy.toFixed(1) + " " + vw.toFixed(1) + " " + vh.toFixed(1) + '">\n' +
    '<rect x="' + vx.toFixed(1) + '" y="' + vy.toFixed(1) + '" width="' + vw.toFixed(1) + '" height="' + vh.toFixed(1) + '" fill="#ffffff"/>\n' +
    bodyParts.join("\n") +
    "\n</svg>"
  );
}
const NEW_TOOLS = {drawCoordPlaneH1: function (input) {
    if (!input || typeof input !== "object") throw new Error("Input must be an object");
    var bounds = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
    var bodyParts = [];
    if (Array.isArray(input.panels)) {
      if (input.panels.length === 0) throw new Error("panels must not be empty");
      var cols = input.columns || 2;
      var gapX = input.panelGap || 46;
      var gapY = input.panelGapY || 44;
      var pw = input.panelWidth || 185;
      var ph = input.panelHeight || 140;
      input.panels.forEach(function (p, idx) {
        var col = idx % cols;
        var row = Math.floor(idx / cols);
        var ox = col * (pw + gapX);
        var oy = row * (ph + gapY);
        bodyParts.push(renderPanelH1(p, ox, oy, pw, ph, bounds));
      });
    } else {
      var pwS = input.panelWidth || 320;
      var phS = input.panelHeight || 250;
      bodyParts.push(renderPanelH1(input, 0, 0, pwS, phS, bounds));
    }
    return finalizeSvgH1(bodyParts, bounds, Array.isArray(input.panels) && input.panels.length >= 4);
  }};
for (const k of Object.keys(NEW_TOOLS)) { const raw = NEW_TOOLS[k]; NEW_TOOLS[k] = function (input) { return String(raw.call(NEW_TOOLS, input)).replace(/fill="#([0-9a-fA-F]{6})"/g, function (m, h) { const v = [0, 2, 4].map(function (j) { return parseInt(h.substr(j, 2), 16); }); return Math.max.apply(null, v) - Math.min.apply(null, v) > 12 ? 'fill="#dddddd"' : m; }); }; }
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();
;(function(){const box={exports:{}};(function(module,exports){
;
;
;
;
;
;
;
;
;
;
;
const NEW_TOOLS = {};
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();
;FIGSTYLE.install(module);
;(window.FIGS=window.FIGS||{})['m1_coord']=module.exports.renderFigure;})();
