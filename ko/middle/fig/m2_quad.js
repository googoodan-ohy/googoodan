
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
;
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
;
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
;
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
  const map = {};
  if (!map[toolName]) {
    throw new Error(`존재하지 않는 그림 도구입니다: "${toolName}"`);
  }
  return enlargeFigure(map[toolName](data));
}
module.exports = {renderFigure};
;(function(){const box={exports:{}};(function(module,exports){
function escXmlP36A(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function fmtNumP36A(n) {
  return Number(n).toFixed(2).replace(/\.00$/, '');
}
function distP36A(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
;
function lineIntersectP36A(p1, p2, p3, p4) {
  const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
  const x3 = p3.x, y3 = p3.y, x4 = p4.x, y4 = p4.y;
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(den) < 1e-10) throw new Error('Parallel lines do not intersect');
  const px = ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / den;
  const py = ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / den;
  return { x: px, y: py };
}
function perpFootP36A(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-12) throw new Error('Zero-length line for perpFoot');
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  return { x: a.x + t * dx, y: a.y + t * dy };
}
function reflectPointP36A(p, a, b) {
  const h = perpFootP36A(p, a, b);
  return { x: 2 * h.x - p.x, y: 2 * h.y - p.y };
}
function resolvePointsP36A(specs) {
  const pts = {};
  if (!specs) return pts;
  const keys = Object.keys(specs);
  let remaining = keys.slice();
  let guard = 0;
  while (remaining.length > 0 && guard < keys.length * 4 + 10) {
    guard++;
    const nextRemaining = [];
    let progressed = false;
    for (let i = 0; i < remaining.length; i++) {
      const k = remaining[i];
      const sp = specs[k];
      if (!sp || !sp.type) throw new Error('Invalid point spec for ' + k);
      const t = sp.type;
      try {
        if (t === 'origin' || t === 'xy') {
          pts[k] = { x: Number(sp.x || 0), y: Number(sp.y || 0) };
          progressed = true;
        } else if (t === 'triangle') {
          const p1 = sp.p1 || 'A', p2 = sp.p2 || 'B', p3 = sp.p3 || 'C';
          let B = { x: 0, y: 0 }, C, A;
          if (sp.rightAt) {
            const ra = sp.rightAt;
            if (ra === p3 || ra === 'C') {
              const bc = Number(sp.bc);
              const ac = Number(sp.ac != null ? sp.ac : sp.ca);
              const ab = Number(sp.ab);
              let w = bc, h = ac;
              if (!w && ab && h) w = Math.sqrt(Math.max(0, ab * ab - h * h));
              if (!h && ab && w) h = Math.sqrt(Math.max(0, ab * ab - w * w));
              if (!w || !h) throw new Error('Invalid right triangle at C');
              B = { x: 0, y: 0 };
              C = { x: w, y: 0 };
              A = { x: w, y: h };
            } else if (ra === p2 || ra === 'B') {
              const ab = Number(sp.ab);
              const bc = Number(sp.bc);
              const ac = Number(sp.ac != null ? sp.ac : sp.ca);
              let w = bc, h = ab;
              if (!w && ac && h) w = Math.sqrt(Math.max(0, ac * ac - h * h));
              if (!h && ac && w) h = Math.sqrt(Math.max(0, ac * ac - w * w));
              if (!w || !h) throw new Error('Invalid right triangle at B');
              B = { x: 0, y: 0 };
              C = { x: w, y: 0 };
              A = { x: 0, y: h };
            } else if (ra === p1 || ra === 'A') {
              const ab = Number(sp.ab);
              const ac = Number(sp.ac != null ? sp.ac : sp.ca);
              const bc = Number(sp.bc || Math.hypot(ab, ac));
              if (!ab || !ac) throw new Error('Invalid right triangle at A');
              B = { x: 0, y: 0 };
              C = { x: bc, y: 0 };
              const xA = (ab * ab) / bc;
              const yA = (ab * ac) / bc;
              A = { x: xA, y: yA };
            } else {
              throw new Error('Unknown rightAt vertex: ' + ra);
            }
          } else if (sp.ab != null && sp.bc != null && (sp.ca != null || sp.ac != null)) {
            const c = Number(sp.ab), a = Number(sp.bc), b = Number(sp.ca != null ? sp.ca : sp.ac);
            if (a + b <= c || a + c <= b || b + c <= a) throw new Error('Triangle inequality violated');
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            const xA = (c * c + a * a - b * b) / (2 * a);
            const yA = Math.sqrt(Math.max(0, c * c - xA * xA));
            A = { x: xA, y: yA };
          } else if (sp.ab != null && sp.bc != null && sp.angleB != null) {
            const c = Number(sp.ab), a = Number(sp.bc), angB = Number(sp.angleB) * Math.PI / 180;
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            A = { x: c * Math.cos(angB), y: c * Math.sin(angB) };
          } else if (sp.bc != null && (sp.ca != null || sp.ac != null) && sp.angleC != null) {
            const a = Number(sp.bc), b = Number(sp.ca != null ? sp.ca : sp.ac), angC = Number(sp.angleC) * Math.PI / 180;
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            A = { x: a - b * Math.cos(angC), y: b * Math.sin(angC) };
          } else if (sp.bc != null && sp.angleB != null && sp.angleC != null) {
            const a = Number(sp.bc);
            const angB = Number(sp.angleB) * Math.PI / 180;
            const angC = Number(sp.angleC) * Math.PI / 180;
            const angA = Math.PI - angB - angC;
            if (angA <= 0) throw new Error('Invalid triangle angles');
            const c = a * Math.sin(angC) / Math.sin(angA);
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            A = { x: c * Math.cos(angB), y: c * Math.sin(angB) };
          } else if (sp.ab != null && (sp.ca != null || sp.ac != null) && sp.angleA != null) {
            const c = Number(sp.ab), b = Number(sp.ca != null ? sp.ca : sp.ac), angA = Number(sp.angleA) * Math.PI / 180;
            const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(angA));
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            const xA = (c * c + a * a - b * b) / (2 * a);
            const yA = Math.sqrt(Math.max(0, c * c - xA * xA));
            A = { x: xA, y: yA };
          } else {
            throw new Error('Unsupported triangle specification');
          }
          pts[p1] = A;
          pts[p2] = B;
          pts[p3] = C;
          progressed = true;
        } else if (t === 'quad') {
          const p1 = sp.p1 || 'A', p2 = sp.p2 || 'B', p3 = sp.p3 || 'C', p4 = sp.p4 || 'D';
          const kind = sp.kind;
          if (kind === 'rect') {
            const w = Number(sp.w != null ? sp.w : sp.bc);
            const h = Number(sp.h != null ? sp.h : sp.ab);
            if (!w || !h) throw new Error('Invalid rect dimensions');
            pts[p2] = { x: 0, y: 0 };
            pts[p3] = { x: w, y: 0 };
            pts[p4] = { x: w, y: h };
            pts[p1] = { x: 0, y: h };
          } else if (kind === 'parallelogram' || kind === 'rhombus') {
            const ab = Number(sp.ab || sp.w || 6);
            const bc = kind === 'rhombus' ? ab : Number(sp.bc || sp.h || 8);
            const angB = Number(sp.angleB != null ? sp.angleB : 60) * Math.PI / 180;
            const dx = ab * Math.cos(angB), dy = ab * Math.sin(angB);
            pts[p2] = { x: 0, y: 0 };
            pts[p3] = { x: bc, y: 0 };
            pts[p1] = { x: dx, y: dy };
            pts[p4] = { x: bc + dx, y: dy };
          } else if (kind === 'trapezoid') {
            const bottom = Number(sp.bottom != null ? sp.bottom : sp.bc);
            const top = Number(sp.top != null ? sp.top : sp.ad);
            const h = Number(sp.h != null ? sp.h : (sp.ab && sp.angleB ? sp.ab * Math.sin(sp.angleB * Math.PI / 180) : 5));
            let dx = 0;
            if (sp.isosceles) {
              dx = (bottom - top) / 2;
            } else if (sp.angleB != null) {
              dx = h / Math.tan(Number(sp.angleB) * Math.PI / 180);
            }
            pts[p2] = { x: 0, y: 0 };
            pts[p3] = { x: bottom, y: 0 };
            pts[p1] = { x: dx, y: h };
            pts[p4] = { x: dx + top, y: h };
          } else {
            throw new Error('Unknown quad kind: ' + kind);
          }
          progressed = true;
        } else if (t === 'mid') {
          const A = pts[sp.p1], B = pts[sp.p2];
          if (!A || !B) { nextRemaining.push(k); continue; }
          pts[k] = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
          progressed = true;
        } else if (t === 'div') {
          const A = pts[sp.from || sp.p1], B = pts[sp.to || sp.p2];
          if (!A || !B) { nextRemaining.push(k); continue; }
          const m = Number(sp.m), n = Number(sp.n);
          if (m + n === 0) throw new Error('Invalid division ratio');
          pts[k] = { x: (n * A.x + m * B.x) / (m + n), y: (n * A.y + m * B.y) / (m + n) };
          progressed = true;
        } else if (t === 'extend') {
          const A = pts[sp.from || sp.p1], B = pts[sp.to || sp.p2];
          if (!A || !B) { nextRemaining.push(k); continue; }
          const d = distP36A(A, B);
          if (d < 1e-10) throw new Error('Zero distance for extend');
          const ext = Number(sp.dist != null ? sp.dist : sp.len);
          pts[k] = { x: B.x + (B.x - A.x) / d * ext, y: B.y + (B.y - A.y) / d * ext };
          progressed = true;
        } else if (t === 'intersect') {
          const n1 = sp.l1 ? sp.l1[0] : sp.p1;
          const n2 = sp.l1 ? sp.l1[1] : sp.p2;
          const n3 = sp.l2 ? sp.l2[0] : sp.p3;
          const n4 = sp.l2 ? sp.l2[1] : sp.p4;
          const P1 = pts[n1], P2 = pts[n2], P3 = pts[n3], P4 = pts[n4];
          if (!P1 || !P2 || !P3 || !P4) { nextRemaining.push(k); continue; }
          pts[k] = lineIntersectP36A(P1, P2, P3, P4);
          progressed = true;
        } else if (t === 'perpFoot') {
          const P = pts[sp.from || sp.p];
          const L = sp.to || sp.line;
          const A = pts[L[0]], B = pts[L[1]];
          if (!P || !A || !B) { nextRemaining.push(k); continue; }
          pts[k] = perpFootP36A(P, A, B);
          progressed = true;
        } else if (t === 'parallelPoint') {
          const F = pts[sp.from];
          if (!F) { nextRemaining.push(k); continue; }
          const dist = Number(sp.dist);
          if (sp.angle != null) {
            const rad = Number(sp.angle) * Math.PI / 180;
            pts[k] = { x: F.x + dist * Math.cos(rad), y: F.y + dist * Math.sin(rad) };
            progressed = true;
          } else {
            const al = sp.along || [sp.ref1, sp.ref2];
            const A = pts[al[0]], B = pts[al[1]];
            if (!A || !B) { nextRemaining.push(k); continue; }
            const d = distP36A(A, B);
            if (d < 1e-10) throw new Error('Zero reference vector for parallelPoint');
            pts[k] = { x: F.x + (B.x - A.x) / d * dist, y: F.y + (B.y - A.y) / d * dist };
            progressed = true;
          }
        } else if (t === 'centroid' || t === 'incenter' || t === 'circumcenter') {
          const A = pts[sp.p1], B = pts[sp.p2], C = pts[sp.p3];
          if (!A || !B || !C) { nextRemaining.push(k); continue; }
          if (t === 'centroid') {
            pts[k] = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
          } else if (t === 'incenter') {
            const a = distP36A(B, C), b = distP36A(C, A), c = distP36A(A, B);
            const s = a + b + c;
            pts[k] = { x: (a * A.x + b * B.x + c * C.x) / s, y: (a * A.y + b * B.y + c * C.y) / s };
          } else {
            const D = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
            if (Math.abs(D) < 1e-10) throw new Error('Collinear points for circumcenter');
            const a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = C.x * C.x + C.y * C.y;
            const ux = (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / D;
            const uy = (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / D;
            pts[k] = { x: ux, y: uy };
          }
          progressed = true;
        } else if (t === 'angleBisectorIntersect') {
          const V = pts[sp.vertex], P1 = pts[sp.p1], P2 = pts[sp.p2];
          const O1 = pts[sp.opp[0]], O2 = pts[sp.opp[1]];
          if (!V || !P1 || !P2 || !O1 || !O2) { nextRemaining.push(k); continue; }
          const d1 = distP36A(V, P1), d2 = distP36A(V, P2);
          const u1 = { x: (P1.x - V.x) / d1, y: (P1.y - V.y) / d1 };
          const u2 = { x: (P2.x - V.x) / d2, y: (P2.y - V.y) / d2 };
          const bis = { x: V.x + u1.x + u2.x, y: V.y + u1.y + u2.y };
          pts[k] = lineIntersectP36A(V, bis, O1, O2);
          progressed = true;
        } else if (t === 'rotate') {
          const P = pts[sp.point], C = pts[sp.center];
          if (!P || !C) { nextRemaining.push(k); continue; }
          const rad = Number(sp.angle) * Math.PI / 180;
          const dx = P.x - C.x, dy = P.y - C.y;
          pts[k] = {
            x: C.x + dx * Math.cos(rad) - dy * Math.sin(rad),
            y: C.y + dx * Math.sin(rad) + dy * Math.cos(rad)
          };
          progressed = true;
        } else if (t === 'equilateral') {
          const A = pts[sp.p1], B = pts[sp.p2];
          const R = sp.ref ? pts[sp.ref] : null;
          if (!A || !B || (sp.ref && !R)) { nextRemaining.push(k); continue; }
          const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
          const dx = B.x - A.x, dy = B.y - A.y;
          const s3 = Math.sqrt(3) / 2;
          const c1 = { x: mx - dy * s3, y: my + dx * s3 };
          const c2 = { x: mx + dy * s3, y: my - dx * s3 };
          if (R) {
            const crossR = dx * (R.y - A.y) - dy * (R.x - A.x);
            const cross1 = dx * (c1.y - A.y) - dy * (c1.x - A.x);
            pts[k] = (crossR * cross1 < 0) ? c1 : c2;
          } else {
            pts[k] = (sp.side === -1) ? c2 : c1;
          }
          progressed = true;
        } else if (t === 'fold') {
          const P = pts[sp.point], A = pts[sp.line[0]], B = pts[sp.line[1]];
          if (!P || !A || !B) { nextRemaining.push(k); continue; }
          pts[k] = reflectPointP36A(P, A, B);
          progressed = true;
        } else if (t === 'squareOut') {
          const A = pts[sp.p1], B = pts[sp.p2];
          const R = sp.ref ? pts[sp.ref] : null;
          if (!A || !B || (sp.ref && !R)) { nextRemaining.push(k); continue; }
          const dx = B.x - A.x, dy = B.y - A.y;
          let nx = -dy, ny = dx;
          if (R) {
            const crossR = dx * (R.y - A.y) - dy * (R.x - A.x);
            const crossN = dx * ny - dy * nx;
            if (crossR * crossN > 0) { nx = dy; ny = -dx; }
          }
          pts[sp.p3] = { x: B.x + nx, y: B.y + ny };
          pts[sp.p4] = { x: A.x + nx, y: A.y + ny };
          progressed = true;
        } else if (t === 'onCircle') {
          const C = pts[sp.center];
          if (!C) { nextRemaining.push(k); continue; }
          const r = Number(sp.r), rad = Number(sp.deg) * Math.PI / 180;
          pts[k] = { x: C.x + r * Math.cos(rad), y: C.y + r * Math.sin(rad) };
          progressed = true;
        } else {
          throw new Error('Unknown point type: ' + t);
        }
      } catch (err) {
        throw err;
      }
    }
    if (!progressed && nextRemaining.length > 0) {
      throw new Error('Unresolvable point dependencies: ' + nextRemaining.join(', '));
    }
    remaining = nextRemaining;
  }
  return pts;
}
function segsIntersectP36A(x1, y1, x2, y2, x3, y3, x4, y4) {
  function ccw(ax, ay, bx, by, cx, cy) {
    return (cx - ax) * (by - ay) - (cy - ay) * (bx - ax);
  }
  const d1 = ccw(x3, y3, x4, y4, x1, y1);
  const d2 = ccw(x3, y3, x4, y4, x2, y2);
  const d3 = ccw(x1, y1, x2, y2, x3, y3);
  const d4 = ccw(x1, y1, x2, y2, x4, y4);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return true;
  return false;
}
;
function rectIntersectsSegP36A(box, seg, pad) {
  const p = pad || 2;
  const left = box.x - p, right = box.x + box.w + p;
  const top = box.y - p, bottom = box.y + box.h + p;
  if (Math.max(seg.x1, seg.x2) < left || Math.min(seg.x1, seg.x2) > right ||
      Math.max(seg.y1, seg.y2) < top || Math.min(seg.y1, seg.y2) > bottom) return false;
  if (seg.x1 >= left && seg.x1 <= right && seg.y1 >= top && seg.y1 <= bottom) return true;
  if (seg.x2 >= left && seg.x2 <= right && seg.y2 >= top && seg.y2 <= bottom) return true;
  if (segsIntersectP36A(left, top, right, top, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  if (segsIntersectP36A(right, top, right, bottom, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  if (segsIntersectP36A(right, bottom, left, bottom, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  if (segsIntersectP36A(left, bottom, left, top, seg.x1, seg.y1, seg.x2, seg.y2)) return true;
  return false;
}
function rectsOverlapP36A(a, b, pad) {
  const p = pad || 2;
  return !(a.x + a.w + p < b.x || b.x + b.w + p < a.x || a.y + a.h + p < b.y || b.y + b.h + p < a.y);
}
function estimateTextSizeP36A(text, fontSize) {
  const s = String(text || '');
  const fs = fontSize || 13.5;
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    w += code > 127 ? fs * 0.92 : fs * 0.58;
  }
  return { w: Math.max(w + 4, 12), h: fs + 3 };
}
function renderTextSvgP36A(cx, cy, text, opts) {
  const o = opts || {};
  const fs = o.fontSize || 13.5;
  const s = String(text == null ? '' : text);
  const isSingleVar = /^[A-Za-z]'?$/.test(s);
  const isAngleVar = /^[xyz]°$/.test(s);
  const italic = o.italic != null ? o.italic : isSingleVar;
  if (isAngleVar) {
    const ch = s[0];
    return `<text x="${fmtNumP36A(cx)}" y="${fmtNumP36A(cy)}" text-anchor="middle" dominant-baseline="central" font-size="${fs}" fill="#000"><tspan font-family="Times New Roman, Georgia, serif" font-style="italic">${escXmlP36A(ch)}</tspan><tspan font-family="sans-serif">°</tspan></text>`;
  }
  const mixedMatch = s.match(/^([xyz])\s+(cm|m)$/);
  if (mixedMatch) {
    return `<text x="${fmtNumP36A(cx)}" y="${fmtNumP36A(cy)}" text-anchor="middle" dominant-baseline="central" font-size="${fs}" fill="#000"><tspan font-family="Times New Roman, Georgia, serif" font-style="italic">${escXmlP36A(mixedMatch[1])}</tspan><tspan font-family="sans-serif"> ${escXmlP36A(mixedMatch[2])}</tspan></text>`;
  }
  const ff = italic ? 'Times New Roman, Georgia, serif' : 'sans-serif';
  const fst = italic ? ' font-style="italic"' : '';
  return `<text x="${fmtNumP36A(cx)}" y="${fmtNumP36A(cy)}" text-anchor="middle" dominant-baseline="central" font-family="${ff}"${fst} font-size="${fs}" fill="#000">${escXmlP36A(s)}</text>`;
}
const NEW_TOOLS = {
  drawGeometryP36A: function(input) {
    if (!input || typeof input !== 'object') throw new Error('Input object is required');
    const pts = resolvePointsP36A(input.points || {});
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    function includeMathPt(x, y) {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    Object.keys(pts).forEach(k => includeMathPt(pts[k].x, pts[k].y));
    if (input.axes) {
      includeMathPt(input.axes.xMin, input.axes.yMin);
      includeMathPt(input.axes.xMax, input.axes.yMax);
    }
    if (input.circles) {
      input.circles.forEach(c => {
        const C = pts[c.center];
        if (!C) throw new Error('Missing circle center: ' + c.center);
        let r = Number(c.radius || 0);
        if (!r && c.through) r = distP36A(C, pts[c.through]);
        if (!r && c.radiusTo) r = distP36A(C, perpFootP36A(C, pts[c.radiusTo[0]], pts[c.radiusTo[1]]));
        includeMathPt(C.x - r, C.y - r);
        includeMathPt(C.x + r, C.y + r);
      });
    }
    if (input.sectors) {
      input.sectors.forEach(s => {
        const C = pts[s.center];
        if (!C) throw new Error('Missing sector center: ' + s.center);
        const r = Number(s.r);
        includeMathPt(C.x, C.y);
        for (let d = s.startDeg; d <= s.endDeg; d += 15) {
          const rad = d * Math.PI / 180;
          includeMathPt(C.x + r * Math.cos(rad), C.y + r * Math.sin(rad));
        }
        const radE = s.endDeg * Math.PI / 180;
        includeMathPt(C.x + r * Math.cos(radE), C.y + r * Math.sin(radE));
      });
    }
    if (input.lines) {
      input.lines.forEach(ln => {
        const P1 = pts[ln.p1], P2 = pts[ln.p2];
        if (!P1 || !P2) throw new Error('Missing line point');
        const d = distP36A(P1, P2);
        const ux = (P2.x - P1.x) / d, uy = (P2.y - P1.y) / d;
        const el = Number(ln.extendLeft || 0), er = Number(ln.extendRight || 0);
        includeMathPt(P1.x - ux * el, P1.y - uy * el);
        includeMathPt(P2.x + ux * er, P2.y + uy * er);
      });
    }
    if (input.icons) {
      input.icons.forEach(ic => {
        if (ic.type === 'twoBuildings') {
          const LT = pts[ic.leftTop], LB = pts[ic.leftBottom];
          const RT = pts[ic.rightTop], RB = pts[ic.rightBottom];
          if (!LT || !LB || !RT || !RB) throw new Error('Missing building points');
          const lw = Number(ic.leftWidth || 20), rw = Number(ic.rightWidth || 22);
          const ge = Number(ic.groundExtend || 12);
          includeMathPt(LB.x - lw - ge, LB.y);
          includeMathPt(RB.x + rw + ge, RB.y);
          includeMathPt(LT.x - lw, LT.y + lw * 0.25);
          includeMathPt(RT.x + rw, RT.y + rw * 0.25);
        } else if (ic.type === 'airplaneLanding') {
          const P = pts[ic.planeAt];
          if (!P) throw new Error('Missing planeAt point');
          if (ic.groundXMin != null) includeMathPt(ic.groundXMin, ic.groundY || 0);
          if (ic.groundXMax != null) includeMathPt(ic.groundXMax, ic.groundY || 0);
        }
      });
    }
    if (!isFinite(minX)) { minX = 0; maxX = 10; minY = 0; maxY = 10; }
    const mathW = Math.max(maxX - minX, 1e-3);
    const mathH = Math.max(maxY - minY, 1e-3);
    const targetSpan = Number(input.targetSize || 275);
    const scale = targetSpan / Math.max(mathW, mathH * 1.1);
    function toS(p) {
      return {
        x: (p.x - minX) * scale + 60,
        y: (maxY - p.y) * scale + 50
      };
    }
    const sPts = {};
    Object.keys(pts).forEach(k => { sPts[k] = toS(pts[k]); });
    let gcx = 0, gcy = 0, gCount = 0;
    Object.keys(sPts).forEach(k => { gcx += sPts[k].x; gcy += sPts[k].y; gCount++; });
    if (gCount > 0) { gcx /= gCount; gcy /= gCount; }
    const obsSegs = [];
    const placedBoxes = [];
    const svgDefs = [];
    const svgBg = [];
    const svgLines = [];
    const svgMarks = [];
    const svgLabels = [];
    let minSX = Infinity, maxSX = -Infinity, minSY = Infinity, maxSY = -Infinity;
    function includeSPt(x, y, pad) {
      const p = pad || 0;
      if (x - p < minSX) minSX = x - p;
      if (x + p > maxSX) maxSX = x + p;
      if (y - p < minSY) minSY = y - p;
      if (y + p > maxSY) maxSY = y + p;
    }
    Object.keys(sPts).forEach(k => includeSPt(sPts[k].x, sPts[k].y, 6));
    function addSegObstacle(x1, y1, x2, y2) {
      obsSegs.push({ x1, y1, x2, y2 });
      includeSPt(x1, y1, 3);
      includeSPt(x2, y2, 3);
    }
    function placeTextSmart(baseX, baseY, text, candidates, opts) {
      const o = opts || {};
      const sz = estimateTextSizeP36A(text, o.fontSize || 13.5);
      let best = null, bestScore = Infinity;
      for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        const cx = baseX + c.dx, cy = baseY + c.dy;
        const box = { x: cx - sz.w / 2, y: cy - sz.h / 2, w: sz.w, h: sz.h };
        let penalty = i * 1.5;
        for (let j = 0; j < obsSegs.length; j++) {
          if (rectIntersectsSegP36A(box, obsSegs[j], o.segPad != null ? o.segPad : 2.5)) {
            penalty += 2000;
          }
        }
        for (let j = 0; j < placedBoxes.length; j++) {
          if (rectsOverlapP36A(box, placedBoxes[j], 2.5)) {
            penalty += 3000;
          }
        }
        Object.keys(sPts).forEach(pk => {
          const sp = sPts[pk];
          if (sp.x >= box.x - 3 && sp.x <= box.x + box.w + 3 &&
              sp.y >= box.y - 3 && sp.y <= box.y + box.h + 3) {
            penalty += 1500;
          }
        });
        if (penalty < bestScore) {
          bestScore = penalty;
          best = { cx, cy, box };
          if (penalty < 10) break;
        }
      }
      placedBoxes.push(best.box);
      includeSPt(best.box.x, best.box.y, 4);
      includeSPt(best.box.x + best.box.w, best.box.y + best.box.h, 4);
      svgLabels.push(renderTextSvgP36A(best.cx, best.cy, text, o));
      return best;
    }
    if (input.shades) {
      input.shades.forEach(sh => {
        const polyPts = sh.points.map(pn => {
          if (!sPts[pn]) throw new Error('Missing shade point: ' + pn);
          return `${fmtNumP36A(sPts[pn].x)},${fmtNumP36A(sPts[pn].y)}`;
        }).join(' ');
        const fill = sh.fill || '#dcdcdc';
        svgBg.push(`<polygon points="${polyPts}" fill="${fill}" stroke="none"/>`);
      });
    }
    if (input.icons) {
      input.icons.forEach(ic => {
        if (ic.type === 'twoBuildings') {
          const LT = sPts[ic.leftTop], LB = sPts[ic.leftBottom];
          const RT = sPts[ic.rightTop], RB = sPts[ic.rightBottom];
          const lw = Number(ic.leftWidth || 20) * scale;
          const rw = Number(ic.rightWidth || 22) * scale;
          const ge = Number(ic.groundExtend || 14) * scale;
          const gx1 = LB.x - lw - ge;
          const gx2 = RB.x + rw + ge;
          const gy = LB.y;
          svgBg.push(`<rect x="${fmtNumP36A(gx1)}" y="${fmtNumP36A(gy)}" width="${fmtNumP36A(gx2 - gx1)}" height="14" fill="#e6e6e6" stroke="none"/>`);
          svgLines.push(`<line x1="${fmtNumP36A(gx1)}" y1="${fmtNumP36A(gy)}" x2="${fmtNumP36A(gx2)}" y2="${fmtNumP36A(gy)}" stroke="#000" stroke-width="1.5"/>`);
          addSegObstacle(gx1, gy, gx2, gy);
          const lSideW = lw * 0.34;
          const lFrontW = lw - lSideW;
          const lPeakY = LT.y - 4;
          const lFrontLeftX = LB.x - lw;
          const lRidgeX = LB.x - lSideW;
          svgBg.push(`<polygon points="${fmtNumP36A(lFrontLeftX)},${fmtNumP36A(LT.y)} ${fmtNumP36A(lRidgeX)},${fmtNumP36A(lPeakY)} ${fmtNumP36A(lRidgeX)},${fmtNumP36A(LB.y)} ${fmtNumP36A(lFrontLeftX)},${fmtNumP36A(LB.y)}" fill="#f2f2f2" stroke="#000" stroke-width="1.3"/>`);
          svgBg.push(`<polygon points="${fmtNumP36A(lRidgeX)},${fmtNumP36A(lPeakY)} ${fmtNumP36A(LT.x)},${fmtNumP36A(LT.y)} ${fmtNumP36A(LB.x)},${fmtNumP36A(LB.y)} ${fmtNumP36A(lRidgeX)},${fmtNumP36A(LB.y)}" fill="#e2e2e2" stroke="#000" stroke-width="1.3"/>`);
          addSegObstacle(lFrontLeftX, LT.y, lFrontLeftX, LB.y);
          addSegObstacle(LT.x, LT.y, LB.x, LB.y);
          addSegObstacle(lFrontLeftX, LT.y, LT.x, lPeakY);
          const lH = LB.y - LT.y;
          const lRows = Math.max(2, Math.min(5, Math.floor(lH / 16)));
          for (let r = 0; r < lRows; r++) {
            const wy = LT.y + 8 + r * ((lH - 18) / Math.max(1, lRows));
            for (let c = 0; c < 3; c++) {
              const wx = lFrontLeftX + 4 + c * ((lFrontW - 8) / 3);
              svgBg.push(`<rect x="${fmtNumP36A(wx)}" y="${fmtNumP36A(wy)}" width="${fmtNumP36A(Math.max(3, (lFrontW - 14) / 3))}" height="7" fill="#fff" stroke="#000" stroke-width="0.8"/>`);
            }
          }
          const rSideW = rw * 0.34;
          const rFrontW = rw - rSideW;
          const rPeakY = RT.y - 4;
          const rRidgeX = RB.x + rFrontW;
          const rRightX = RB.x + rw;
          svgBg.push(`<polygon points="${fmtNumP36A(RT.x)},${fmtNumP36A(RT.y)} ${fmtNumP36A(rRidgeX)},${fmtNumP36A(rPeakY)} ${fmtNumP36A(rRidgeX)},${fmtNumP36A(RB.y)} ${fmtNumP36A(RB.x)},${fmtNumP36A(RB.y)}" fill="#f2f2f2" stroke="#000" stroke-width="1.3"/>`);
          svgBg.push(`<polygon points="${fmtNumP36A(rRidgeX)},${fmtNumP36A(rPeakY)} ${fmtNumP36A(rRightX)},${fmtNumP36A(RT.y)} ${fmtNumP36A(rRightX)},${fmtNumP36A(RB.y)} ${fmtNumP36A(rRidgeX)},${fmtNumP36A(RB.y)}" fill="#e2e2e2" stroke="#000" stroke-width="1.3"/>`);
          addSegObstacle(RT.x, RT.y, RB.x, RB.y);
          addSegObstacle(rRightX, RT.y, rRightX, RB.y);
          addSegObstacle(RT.x, rPeakY, rRightX, RT.y);
          const rH = RB.y - RT.y;
          const rRows = Math.max(4, Math.min(9, Math.floor(rH / 16)));
          for (let r = 0; r < rRows; r++) {
            const wy = RT.y + 8 + r * ((rH - 18) / Math.max(1, rRows));
            for (let c = 0; c < 3; c++) {
              const wx = RT.x + 4 + c * ((rFrontW - 8) / 3);
              svgBg.push(`<rect x="${fmtNumP36A(wx)}" y="${fmtNumP36A(wy)}" width="${fmtNumP36A(Math.max(3, (rFrontW - 14) / 3))}" height="7" fill="#fff" stroke="#000" stroke-width="0.8"/>`);
            }
          }
          if (ic.leftLabel) {
            placeTextSmart(LB.x - lw / 2, lPeakY - 11, ic.leftLabel, [{ dx: 0, dy: 0 }, { dx: 0, dy: -6 }], { italic: false, fontSize: 14 });
          }
          if (ic.rightLabel) {
            placeTextSmart(RB.x + rw / 2, rPeakY - 11, ic.rightLabel, [{ dx: 0, dy: 0 }, { dx: 0, dy: -6 }], { italic: false, fontSize: 14 });
          }
        } else if (ic.type === 'airplaneLanding') {
          const P = sPts[ic.planeAt];
          const gy = toS({ x: 0, y: ic.groundY || 0 }).y;
          const gx1 = toS({ x: ic.groundXMin != null ? ic.groundXMin : minX, y: 0 }).x;
          const gx2 = toS({ x: ic.groundXMax != null ? ic.groundXMax : maxX, y: 0 }).x;
          svgBg.push(`<rect x="${fmtNumP36A(gx1)}" y="${fmtNumP36A(gy)}" width="${fmtNumP36A(gx2 - gx1)}" height="12" fill="#e6e6e6" stroke="none"/>`);
          svgLines.push(`<line x1="${fmtNumP36A(gx1)}" y1="${fmtNumP36A(gy)}" x2="${fmtNumP36A(gx2)}" y2="${fmtNumP36A(gy)}" stroke="#000" stroke-width="1.6"/>`);
          addSegObstacle(gx1, gy, gx2, gy);
          const sc = Number(ic.scale || 1.0);
          const ox = P.x - 8 * sc, oy = P.y - 6 * sc;
          const fuselage = `M ${fmtNumP36A(ox)} ${fmtNumP36A(oy)} C ${fmtNumP36A(ox - 4 * sc)} ${fmtNumP36A(oy - 8 * sc)}, ${fmtNumP36A(ox - 18 * sc)} ${fmtNumP36A(oy - 11 * sc)}, ${fmtNumP36A(ox - 48 * sc)} ${fmtNumP36A(oy - 11 * sc)} L ${fmtNumP36A(ox - 58 * sc)} ${fmtNumP36A(oy - 22 * sc)} L ${fmtNumP36A(ox - 65 * sc)} ${fmtNumP36A(oy - 22 * sc)} L ${fmtNumP36A(ox - 58 * sc)} ${fmtNumP36A(oy - 10 * sc)} L ${fmtNumP36A(ox - 64 * sc)} ${fmtNumP36A(oy - 7 * sc)} L ${fmtNumP36A(ox - 54 * sc)} ${fmtNumP36A(oy - 3 * sc)} L ${fmtNumP36A(ox - 10 * sc)} ${fmtNumP36A(oy + 1 * sc)} Z`;
          const wing = `M ${fmtNumP36A(ox - 24 * sc)} ${fmtNumP36A(oy - 2 * sc)} L ${fmtNumP36A(ox - 52 * sc)} ${fmtNumP36A(oy + 7 * sc)} L ${fmtNumP36A(ox - 59 * sc)} ${fmtNumP36A(oy + 4 * sc)} L ${fmtNumP36A(ox - 36 * sc)} ${fmtNumP36A(oy - 4 * sc)} Z`;
          svgBg.push(`<path d="${fuselage}" fill="#e2e2e2" stroke="#000" stroke-width="1.2"/>`);
          svgBg.push(`<path d="${wing}" fill="#f5f5f5" stroke="#000" stroke-width="1.2"/>`);
          const planeBox = { x: ox - 68 * sc, y: oy - 24 * sc, w: 70 * sc, h: 34 * sc };
          placedBoxes.push(planeBox);
          includeSPt(planeBox.x, planeBox.y, 4);
          includeSPt(planeBox.x + planeBox.w, planeBox.y + planeBox.h, 4);
        } else if (ic.type === 'building') {
          const T = sPts[ic.topPoint], B = sPts[ic.bottomPoint];
          const w = Number(ic.width || 16) * scale;
          svgBg.push(`<rect x="${fmtNumP36A(B.x - w / 2)}" y="${fmtNumP36A(T.y)}" width="${fmtNumP36A(w)}" height="${fmtNumP36A(B.y - T.y)}" fill="#eaeaea" stroke="#000" stroke-width="1.3"/>`);
          addSegObstacle(B.x - w / 2, T.y, B.x - w / 2, B.y);
          addSegObstacle(B.x + w / 2, T.y, B.x + w / 2, B.y);
        }
      });
    }
    if (input.axes) {
      const ax = input.axes;
      const O = toS({ x: 0, y: 0 });
      const XMin = toS({ x: ax.xMin, y: 0 });
      const XMax = toS({ x: ax.xMax, y: 0 });
      const YMin = toS({ x: 0, y: ax.yMin });
      const YMax = toS({ x: 0, y: ax.yMax });
      svgLines.push(`<line x1="${fmtNumP36A(XMin.x)}" y1="${fmtNumP36A(O.y)}" x2="${fmtNumP36A(XMax.x)}" y2="${fmtNumP36A(O.y)}" stroke="#000" stroke-width="1.4"/>`);
      svgLines.push(`<polygon points="${fmtNumP36A(XMax.x + 7)},${fmtNumP36A(O.y)} ${fmtNumP36A(XMax.x - 2)},${fmtNumP36A(O.y - 3.5)} ${fmtNumP36A(XMax.x - 2)},${fmtNumP36A(O.y + 3.5)}" fill="#000"/>`);
      addSegObstacle(XMin.x, O.y, XMax.x + 7, O.y);
      svgLines.push(`<line x1="${fmtNumP36A(O.x)}" y1="${fmtNumP36A(YMin.y)}" x2="${fmtNumP36A(O.x)}" y2="${fmtNumP36A(YMax.y)}" stroke="#000" stroke-width="1.4"/>`);
      svgLines.push(`<polygon points="${fmtNumP36A(O.x)},${fmtNumP36A(YMax.y - 7)} ${fmtNumP36A(O.x - 3.5)},${fmtNumP36A(YMax.y + 2)} ${fmtNumP36A(O.x + 3.5)},${fmtNumP36A(YMax.y + 2)}" fill="#000"/>`);
      addSegObstacle(O.x, YMin.y, O.x, YMax.y - 7);
      if (ax.xLabel) {
        placeTextSmart(XMax.x + 2, O.y + 15, ax.xLabel, [{ dx: 0, dy: 0 }, { dx: 8, dy: 0 }, { dx: 12, dy: -12 }], { italic: true });
      }
      if (ax.yLabel) {
        placeTextSmart(O.x - 13, YMax.y - 2, ax.yLabel, [{ dx: 0, dy: 0 }, { dx: 0, dy: -10 }, { dx: 14, dy: 0 }], { italic: true });
      }
      if (ax.originLabel) {
        placeTextSmart(O.x - 12, O.y + 4, ax.originLabel, [{ dx: 0, dy: 0 }, { dx: -2, dy: 8 }, { dx: -4, dy: -8 }], { italic: false });
      }
      if (ax.xTicks) {
        ax.xTicks.forEach(tk => {
          const tp = toS({ x: tk.val, y: 0 });
          placeTextSmart(tp.x + (tk.dx || 0), tp.y + 15 + (tk.dy || 0), tk.label, [
            { dx: 0, dy: 0 }, { dx: -6, dy: 2 }, { dx: 6, dy: 2 }, { dx: 0, dy: 6 }
          ], { italic: false });
        });
      }
      if (ax.yTicks) {
        ax.yTicks.forEach(tk => {
          const tp = toS({ x: 0, y: tk.val });
          placeTextSmart(tp.x - 12 + (tk.dx || 0), tp.y + (tk.dy || 0), tk.label, [
            { dx: 0, dy: 0 }, { dx: -6, dy: 0 }, { dx: 0, dy: -6 }, { dx: 0, dy: 6 }
          ], { italic: false });
        });
      }
    }
    if (input.circles) {
      input.circles.forEach(c => {
        const C = pts[c.center];
        let r = Number(c.radius || 0);
        if (!r && c.through) r = distP36A(C, pts[c.through]);
        if (!r && c.radiusTo) r = distP36A(C, perpFootP36A(C, pts[c.radiusTo[0]], pts[c.radiusTo[1]]));
        const SC = sPts[c.center];
        const sr = r * scale;
        const dash = c.dashed ? ' stroke-dasharray="5,4"' : '';
        svgLines.push(`<circle cx="${fmtNumP36A(SC.x)}" cy="${fmtNumP36A(SC.y)}" r="${fmtNumP36A(sr)}" fill="none" stroke="#000" stroke-width="1.5"${dash}/>`);
        for (let a = 0; a < 360; a += 15) {
          const r1 = a * Math.PI / 180, r2 = (a + 15) * Math.PI / 180;
          addSegObstacle(SC.x + sr * Math.cos(r1), SC.y - sr * Math.sin(r1), SC.x + sr * Math.cos(r2), SC.y - sr * Math.sin(r2));
        }
      });
    }
    if (input.sectors) {
      input.sectors.forEach(s => {
        const SC = sPts[s.center];
        const sr = Number(s.r) * scale;
        const r1 = s.startDeg * Math.PI / 180, r2 = s.endDeg * Math.PI / 180;
        const x1 = SC.x + sr * Math.cos(r1), y1 = SC.y - sr * Math.sin(r1);
        const x2 = SC.x + sr * Math.cos(r2), y2 = SC.y - sr * Math.sin(r2);
        const largeArc = (s.endDeg - s.startDeg) > 180 ? 1 : 0;
        const sw = s.strokeWidth || 1.6;
        if (s.arcOnly) {
          svgLines.push(`<path d="M ${fmtNumP36A(x1)} ${fmtNumP36A(y1)} A ${fmtNumP36A(sr)} ${fmtNumP36A(sr)} 0 ${largeArc} 0 ${fmtNumP36A(x2)} ${fmtNumP36A(y2)}" fill="none" stroke="#000" stroke-width="${sw}"/>`);
        } else {
          const fill = s.fill || 'none';
          svgBg.push(`<path d="M ${fmtNumP36A(SC.x)} ${fmtNumP36A(SC.y)} L ${fmtNumP36A(x1)} ${fmtNumP36A(y1)} A ${fmtNumP36A(sr)} ${fmtNumP36A(sr)} 0 ${largeArc} 0 ${fmtNumP36A(x2)} ${fmtNumP36A(y2)} Z" fill="${fill}" stroke="#000" stroke-width="${sw}"/>`);
        }
        const steps = Math.max(6, Math.ceil((s.endDeg - s.startDeg) / 10));
        for (let i = 0; i < steps; i++) {
          const a1 = (s.startDeg + (s.endDeg - s.startDeg) * (i / steps)) * Math.PI / 180;
          const a2 = (s.startDeg + (s.endDeg - s.startDeg) * ((i + 1) / steps)) * Math.PI / 180;
          addSegObstacle(SC.x + sr * Math.cos(a1), SC.y - sr * Math.sin(a1), SC.x + sr * Math.cos(a2), SC.y - sr * Math.sin(a2));
        }
      });
    }
    if (input.lines) {
      input.lines.forEach(ln => {
        const P1 = pts[ln.p1], P2 = pts[ln.p2];
        const d = distP36A(P1, P2);
        const ux = (P2.x - P1.x) / d, uy = (P2.y - P1.y) / d;
        const el = Number(ln.extendLeft || 0), er = Number(ln.extendRight || 0);
        const A = toS({ x: P1.x - ux * el, y: P1.y - uy * el });
        const B = toS({ x: P2.x + ux * er, y: P2.y + uy * er });
        const dash = ln.dashed ? ' stroke-dasharray="5,4"' : '';
        svgLines.push(`<line x1="${fmtNumP36A(A.x)}" y1="${fmtNumP36A(A.y)}" x2="${fmtNumP36A(B.x)}" y2="${fmtNumP36A(B.y)}" stroke="#000" stroke-width="1.5"${dash}/>`);
        addSegObstacle(A.x, A.y, B.x, B.y);
        if (ln.label) {
          const side = ln.labelSide || 'right';
          if (side === 'left') {
            placeTextSmart(A.x - 13, A.y, ln.label, [{ dx: 0, dy: 0 }, { dx: -5, dy: 0 }], { italic: true });
          } else if (side === 'right') {
            placeTextSmart(B.x + 13, B.y, ln.label, [{ dx: 0, dy: 0 }, { dx: 5, dy: 0 }], { italic: true });
          } else if (side === 'top') {
            placeTextSmart(B.x, B.y - 13, ln.label, [{ dx: 0, dy: 0 }, { dx: 0, dy: -5 }], { italic: true });
          } else {
            placeTextSmart(B.x, B.y + 13, ln.label, [{ dx: 0, dy: 0 }, { dx: 0, dy: 5 }], { italic: true });
          }
        }
      });
    }
    const allSegs = (input.segments || []).slice();
    if (input.dashedSegments) {
      input.dashedSegments.forEach(ds => allSegs.push({ from: ds[0], to: ds[1], dashed: true }));
    }
    allSegs.forEach(sg => {
      const fromName = Array.isArray(sg) ? sg[0] : sg.from;
      const toName = Array.isArray(sg) ? sg[1] : sg.to;
      const A = sPts[fromName], B = sPts[toName];
      if (!A || !B) throw new Error('Missing segment endpoint: ' + fromName + ' or ' + toName);
      const sw = sg.width || 1.6;
      const dash = sg.dashed ? ' stroke-dasharray="5,4"' : '';
      svgLines.push(`<line x1="${fmtNumP36A(A.x)}" y1="${fmtNumP36A(A.y)}" x2="${fmtNumP36A(B.x)}" y2="${fmtNumP36A(B.y)}" stroke="#000" stroke-width="${sw}"${dash}/>`);
      addSegObstacle(A.x, A.y, B.x, B.y);
    });
    if (input.rightAngles) {
      input.rightAngles.forEach(ra => {
        const V = sPts[ra.vertex], P1 = sPts[ra.p1], P2 = sPts[ra.p2];
        if (!V || !P1 || !P2) throw new Error('Missing rightAngle point');
        const sz = Number(ra.size || 8.5);
        const d1 = distP36A(V, P1), d2 = distP36A(V, P2);
        const u1x = (P1.x - V.x) / d1, u1y = (P1.y - V.y) / d1;
        const u2x = (P2.x - V.x) / d2, u2y = (P2.y - V.y) / d2;
        const A = { x: V.x + u1x * sz, y: V.y + u1y * sz };
        const C = { x: V.x + u2x * sz, y: V.y + u2y * sz };
        const B = { x: V.x + (u1x + u2x) * sz, y: V.y + (u1y + u2y) * sz };
        svgMarks.push(`<polyline points="${fmtNumP36A(A.x)},${fmtNumP36A(A.y)} ${fmtNumP36A(B.x)},${fmtNumP36A(B.y)} ${fmtNumP36A(C.x)},${fmtNumP36A(C.y)}" fill="none" stroke="#000" stroke-width="1.1"/>`);
        addSegObstacle(A.x, A.y, B.x, B.y);
        addSegObstacle(B.x, B.y, C.x, C.y);
      });
    }
    if (input.ticks) {
      input.ticks.forEach(tk => {
        const A = sPts[tk.from], B = sPts[tk.to];
        if (!A || !B) throw new Error('Missing tick points');
        const pos = tk.pos != null ? Number(tk.pos) : 0.5;
        const mx = A.x + (B.x - A.x) * pos, my = A.y + (B.y - A.y) * pos;
        const d = distP36A(A, B);
        const ux = (B.x - A.x) / d, uy = (B.y - A.y) / d;
        const nx = -uy, ny = ux;
        if (tk.mark === 'o') {
          svgMarks.push(`<circle cx="${fmtNumP36A(mx)}" cy="${fmtNumP36A(my)}" r="3.2" fill="#fff" stroke="#000" stroke-width="1.2"/>`);
        } else {
          const cnt = Number(tk.count || 1);
          const spacing = 3.6, halfLen = 4.6;
          for (let i = 0; i < cnt; i++) {
            const off = (i - (cnt - 1) / 2) * spacing;
            const cx = mx + ux * off, cy = my + uy * off;
            svgMarks.push(`<line x1="${fmtNumP36A(cx - nx * halfLen)}" y1="${fmtNumP36A(cy - ny * halfLen)}" x2="${fmtNumP36A(cx + nx * halfLen)}" y2="${fmtNumP36A(cy + ny * halfLen)}" stroke="#000" stroke-width="1.2"/>`);
          }
        }
      });
    }
    if (input.angles) {
      input.angles.forEach(ag => {
        const V = sPts[ag.vertex], P1 = sPts[ag.p1], P2 = sPts[ag.p2];
        if (!V || !P1 || !P2) throw new Error('Missing angle point');
        const r = Number(ag.radius || 22);
        let a1 = Math.atan2(P1.y - V.y, P1.x - V.x);
        let a2 = Math.atan2(P2.y - V.y, P2.x - V.x);
        let diff = a2 - a1;
        while (diff <= -Math.PI) diff += 2 * Math.PI;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        const sweep = diff >= 0 ? 1 : 0;
        const sx = V.x + r * Math.cos(a1), sy = V.y + r * Math.sin(a1);
        const ex = V.x + r * Math.cos(a2), ey = V.y + r * Math.sin(a2);
        svgMarks.push(`<path d="M ${fmtNumP36A(sx)} ${fmtNumP36A(sy)} A ${fmtNumP36A(r)} ${fmtNumP36A(r)} 0 0 ${sweep} ${fmtNumP36A(ex)} ${fmtNumP36A(ey)}" fill="none" stroke="#000" stroke-width="1.15"/>`);
        addSegObstacle(sx, sy, ex, ey);
        const midA = a1 + diff / 2;
        if (ag.label) {
          if (ag.leader) {
            const arcPt = { x: V.x + r * Math.cos(midA), y: V.y + r * Math.sin(midA) };
            const lx = arcPt.x + Number(ag.dx || 0);
            const ly = arcPt.y + Number(ag.dy || 0);
            const cands = [{ dx: 0, dy: 0 }, { dx: -6, dy: 0 }, { dx: 6, dy: 0 }, { dx: 0, dy: -6 }, { dx: 0, dy: 6 }];
            const placed = placeTextSmart(lx, ly, ag.label, cands, { italic: ag.italic });
            const vx = arcPt.x - placed.cx, vy = arcPt.y - placed.cy;
            const vd = Math.hypot(vx, vy);
            if (vd > 10) {
              const startX = placed.cx + (vx / vd) * (placed.box.w * 0.48 + 3);
              const startY = placed.cy + (vy / vd) * (placed.box.h * 0.45 + 2);
              const ctrlX = (startX + arcPt.x) / 2 - (vy / vd) * 7;
              const ctrlY = (startY + arcPt.y) / 2 + (vx / vd) * 7;
              svgMarks.push(`<path d="M ${fmtNumP36A(startX)} ${fmtNumP36A(startY)} Q ${fmtNumP36A(ctrlX)} ${fmtNumP36A(ctrlY)} ${fmtNumP36A(arcPt.x)} ${fmtNumP36A(arcPt.y)}" fill="none" stroke="#000" stroke-width="1.0"/>`);
              const angArr = Math.atan2(arcPt.y - ctrlY, arcPt.x - ctrlX);
              const ah1x = arcPt.x - 5.5 * Math.cos(angArr - 0.45), ah1y = arcPt.y - 5.5 * Math.sin(angArr - 0.45);
              const ah2x = arcPt.x - 5.5 * Math.cos(angArr + 0.45), ah2y = arcPt.y - 5.5 * Math.sin(angArr + 0.45);
              svgMarks.push(`<polygon points="${fmtNumP36A(arcPt.x)},${fmtNumP36A(arcPt.y)} ${fmtNumP36A(ah1x)},${fmtNumP36A(ah1y)} ${fmtNumP36A(ah2x)},${fmtNumP36A(ah2y)}" fill="#000"/>`);
            }
          } else {
            const ld = Number(ag.labelDist || (r + 14));
            const bx = V.x + ld * Math.cos(midA) + Number(ag.dx || 0);
            const by = V.y + ld * Math.sin(midA) + Number(ag.dy || 0);
            const cands = [
              { dx: 0, dy: 0 },
              { dx: 4 * Math.cos(midA), dy: 4 * Math.sin(midA) },
              { dx: 8 * Math.cos(midA), dy: 8 * Math.sin(midA) },
              { dx: -4 * Math.sin(midA), dy: 4 * Math.cos(midA) },
              { dx: 4 * Math.sin(midA), dy: -4 * Math.cos(midA) }
            ];
            placeTextSmart(bx, by, ag.label, cands, { italic: ag.italic });
          }
        }
      });
    }
    if (input.dims) {
      input.dims.forEach(dm => {
        const A = sPts[dm.from], B = sPts[dm.to];
        if (!A || !B) throw new Error('Missing dim endpoints');
        const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
        const d = distP36A(A, B);
        const ux = (B.x - A.x) / d, uy = (B.y - A.y) / d;
        let nx = -uy, ny = ux;
        const side = dm.side != null ? dm.side : 'out';
        if (side === 'top') {
          if (ny > 0) { nx = -nx; ny = -ny; }
        } else if (side === 'bottom') {
          if (ny < 0) { nx = -nx; ny = -ny; }
        } else if (side === 'left') {
          if (nx > 0) { nx = -nx; ny = -ny; }
        } else if (side === 'right') {
          if (nx < 0) { nx = -nx; ny = -ny; }
        } else if (side === 1) {
        } else if (side === -1) {
          nx = -nx; ny = -ny;
        } else {
          const toOutX = mx - gcx, toOutY = my - gcy;
          const dot = nx * toOutX + ny * toOutY;
          if (side === 'out' && dot < 0) { nx = -nx; ny = -ny; }
          if (side === 'in' && dot > 0) { nx = -nx; ny = -ny; }
        }
        const bulge = Number(dm.bulge != null ? dm.bulge : 22);
        const apexX = mx + nx * bulge, apexY = my + ny * bulge;
        const ctrlX = mx + nx * (bulge * 2), ctrlY = my + ny * (bulge * 2);
        if (dm.leader) {
          svgMarks.push(`<path d="M ${fmtNumP36A(A.x)} ${fmtNumP36A(A.y)} Q ${fmtNumP36A(ctrlX)} ${fmtNumP36A(ctrlY)} ${fmtNumP36A(B.x)} ${fmtNumP36A(B.y)}" fill="none" stroke="#000" stroke-width="1.05" stroke-dasharray="4,3"/>`);
          addSegObstacle(A.x, A.y, apexX, apexY);
          addSegObstacle(apexX, apexY, B.x, B.y);
          const lx = apexX + Number(dm.dx || 0), ly = apexY + Number(dm.dy || 0);
          const placed = placeTextSmart(lx, ly, dm.label, [
            { dx: 0, dy: 0 }, { dx: 0, dy: -6 }, { dx: 6, dy: 0 }, { dx: -6, dy: 0 }
          ], { italic: dm.italic });
          const vx = apexX - placed.cx, vy = apexY - placed.cy;
          const vd = Math.hypot(vx, vy);
          if (vd > 8) {
            const sx = placed.cx + (vx / vd) * (placed.box.w * 0.35);
            const sy = placed.cy + (vy / vd) * (placed.box.h * 0.5 + 2);
            const qx = (sx + apexX) / 2 - (vy / vd) * 8;
            const qy = (sy + apexY) / 2 + (vx / vd) * 8;
            svgMarks.push(`<path d="M ${fmtNumP36A(sx)} ${fmtNumP36A(sy)} Q ${fmtNumP36A(qx)} ${fmtNumP36A(qy)} ${fmtNumP36A(apexX)} ${fmtNumP36A(apexY)}" fill="none" stroke="#000" stroke-width="1.0"/>`);
            const angArr = Math.atan2(apexY - qy, apexX - qx);
            const ah1x = apexX - 5.5 * Math.cos(angArr - 0.45), ah1y = apexY - 5.5 * Math.sin(angArr - 0.45);
            const ah2x = apexX - 5.5 * Math.cos(angArr + 0.45), ah2y = apexY - 5.5 * Math.sin(angArr + 0.45);
            svgMarks.push(`<polygon points="${fmtNumP36A(apexX)},${fmtNumP36A(apexY)} ${fmtNumP36A(ah1x)},${fmtNumP36A(ah1y)} ${fmtNumP36A(ah2x)},${fmtNumP36A(ah2y)}" fill="#000"/>`);
          }
        } else {
          const lx = apexX + Number(dm.dx || 0), ly = apexY + Number(dm.dy || 0);
          const sz = estimateTextSizeP36A(dm.label, 13.5);
          const box = { x: lx - sz.w / 2, y: ly - sz.h / 2, w: sz.w, h: sz.h };
          placedBoxes.push(box);
          includeSPt(box.x, box.y, 4);
          includeSPt(box.x + box.w, box.y + box.h, 4);
          const clipId = 'dimclip_' + [A.x, A.y, B.x, B.y, box.x, box.y, box.w].map((v) => Math.round(v * 10)).join('_').replace(/-/g, 'm');
          svgDefs.push(`<mask id="${clipId}"><rect x="-2000" y="-2000" width="5000" height="5000" fill="#fff"/><rect x="${fmtNumP36A(box.x - 2)}" y="${fmtNumP36A(box.y - 1)}" width="${fmtNumP36A(box.w + 4)}" height="${fmtNumP36A(box.h + 2)}" fill="#000"/></mask>`);
          svgMarks.push(`<path d="M ${fmtNumP36A(A.x)} ${fmtNumP36A(A.y)} Q ${fmtNumP36A(ctrlX)} ${fmtNumP36A(ctrlY)} ${fmtNumP36A(B.x)} ${fmtNumP36A(B.y)}" fill="none" stroke="#000" stroke-width="1.05" stroke-dasharray="4,3" mask="url(#${clipId})"/>`);
          addSegObstacle(A.x, A.y, apexX, apexY);
          addSegObstacle(apexX, apexY, B.x, B.y);
          svgLabels.push(renderTextSvgP36A(lx, ly, dm.label, { italic: dm.italic }));
        }
      });
    }
    if (input.pointDots) {
      input.pointDots.forEach(pn => {
        const P = sPts[pn];
        if (!P) throw new Error('Missing dot point: ' + pn);
        svgMarks.push(`<circle cx="${fmtNumP36A(P.x)}" cy="${fmtNumP36A(P.y)}" r="2.8" fill="#000"/>`);
      });
    }
    if (input.pointLabels) {
      input.pointLabels.forEach(pl => {
        const name = typeof pl === 'string' ? pl : pl.point;
        const text = (typeof pl === 'object' && pl.text) ? pl.text : name;
        const P = sPts[name];
        if (!P) throw new Error('Missing label point: ' + name);
        const dx = (typeof pl === 'object' && pl.dx != null) ? Number(pl.dx) : null;
        const dy = (typeof pl === 'object' && pl.dy != null) ? Number(pl.dy) : null;
        let outAng = Math.atan2(P.y - gcy, P.x - gcx);
        if (Math.hypot(P.x - gcx, P.y - gcy) < 1e-3) outAng = -Math.PI / 2;
        const cands = [];
        if (dx != null || dy != null) {
          cands.push({ dx: dx || 0, dy: dy || 0 });
        }
        const dists = [14, 17, 20];
        const angOffsets = [0, 0.45, -0.45, 0.9, -0.9, 1.4, -1.4, Math.PI];
        for (let di = 0; di < dists.length; di++) {
          for (let ai = 0; ai < angOffsets.length; ai++) {
            const a = outAng + angOffsets[ai];
            cands.push({ dx: dists[di] * Math.cos(a), dy: dists[di] * Math.sin(a) });
          }
        }
        placeTextSmart(P.x, P.y, text, cands, { italic: typeof pl === 'object' && pl.italic != null ? pl.italic : true });
      });
    }
    if (input.table) {
      const tb = input.table;
      const allRows = [];
      if (tb.headers && tb.headers.length > 0) allRows.push(tb.headers);
      if (tb.rows) tb.rows.forEach(r => allRows.push(r));
      const numRows = allRows.length;
      const numCols = allRows[0] ? allRows[0].length : 0;
      const colWidths = tb.colWidths || new Array(numCols).fill(82);
      const rowH = Number(tb.rowHeight || 28);
      const totalW = colWidths.reduce((a, b) => a + b, 0);
      const totalH = numRows * rowH;
      let tableTop = isFinite(maxSY) ? (maxSY + Number(tb.gapY || 22)) : 20;
      let tableLeft = isFinite(minSX) && isFinite(maxSX) ? ((minSX + maxSX) / 2 - totalW / 2) : 20;
      const shadeHeader = tb.shadeHeader !== false && tb.headers && tb.headers.length > 0;
      const shadeFirstCol = tb.shadeFirstCol !== false;
      let curY = tableTop;
      for (let r = 0; r < numRows; r++) {
        let curX = tableLeft;
        for (let c = 0; c < numCols; c++) {
          const cw = colWidths[c];
          const isShaded = (r === 0 && shadeHeader) || (c === 0 && shadeFirstCol);
          if (isShaded) {
            svgBg.push(`<rect x="${fmtNumP36A(curX)}" y="${fmtNumP36A(curY)}" width="${fmtNumP36A(cw)}" height="${fmtNumP36A(rowH)}" fill="#d8d8d8" stroke="none"/>`);
          }
          const cellText = String(allRows[r][c] == null ? '' : allRows[r][c]);
          const isMathHeader = /^(sin|cos|tan)$/.test(cellText);
          svgLabels.push(renderTextSvgP36A(curX + cw / 2, curY + rowH / 2, cellText, {
            italic: false,
            fontSize: isMathHeader ? 14 : 13.5
          }));
          curX += cw;
        }
        curY += rowH;
      }
      svgLines.push(`<line x1="${fmtNumP36A(tableLeft)}" y1="${fmtNumP36A(tableTop)}" x2="${fmtNumP36A(tableLeft + totalW)}" y2="${fmtNumP36A(tableTop)}" stroke="#000" stroke-width="1.8"/>`);
      svgLines.push(`<line x1="${fmtNumP36A(tableLeft)}" y1="${fmtNumP36A(tableTop + totalH)}" x2="${fmtNumP36A(tableLeft + totalW)}" y2="${fmtNumP36A(tableTop + totalH)}" stroke="#000" stroke-width="1.8"/>`);
      for (let r = 1; r < numRows; r++) {
        const y = tableTop + r * rowH;
        svgLines.push(`<line x1="${fmtNumP36A(tableLeft)}" y1="${fmtNumP36A(y)}" x2="${fmtNumP36A(tableLeft + totalW)}" y2="${fmtNumP36A(y)}" stroke="#000" stroke-width="0.9"/>`);
      }
      let accX = tableLeft;
      for (let c = 1; c < numCols; c++) {
        accX += colWidths[c - 1];
        svgLines.push(`<line x1="${fmtNumP36A(accX)}" y1="${fmtNumP36A(tableTop)}" x2="${fmtNumP36A(accX)}" y2="${fmtNumP36A(tableTop + totalH)}" stroke="#000" stroke-width="0.9"/>`);
      }
      includeSPt(tableLeft, tableTop, 6);
      includeSPt(tableLeft + totalW, tableTop + totalH, 6);
    }
    const pad = 14;
    const vx = Math.floor(minSX - pad);
    const vy = Math.floor(minSY - pad);
    const vw = Math.ceil(maxSX - minSX + pad * 2);
    const vh = Math.ceil(maxSY - minSY + pad * 2);
    const maxSide = Math.max(vw, vh);
    const normScale = maxSide > 420 ? (400 / maxSide) : (maxSide < 340 ? (360 / maxSide) : 1);
    const outW = Math.round(vw * normScale);
    const outH = Math.round(vh * normScale);
    const defsBlock = svgDefs.length > 0 ? `<defs>${svgDefs.join('')}</defs>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="${vx} ${vy} ${vw} ${vh}"><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}" fill="#ffffff"/>${defsBlock}${svgBg.join('')}${svgLines.join('')}${svgMarks.join('')}${svgLabels.join('')}</svg>`;
  }
};
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();
;(function(){const box={exports:{}};(function(module,exports){
function escP38A(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function fmtP38A(n) {
  return Number(n).toFixed(2).replace(/\.00$/, "");
}
function distP38A(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
function lerpP38A(a, b, t) {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}
function intersectLinesP38A(p1, p2, p3, p4) {
  const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y;
  const x3 = p3.x, y3 = p3.y, x4 = p4.x, y4 = p4.y;
  const den = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(den) < 1e-10) {
    throw new Error("Two lines are parallel and do not intersect.");
  }
  const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / den;
  return { x: x1 + t * (x2 - x1), y: y1 + t * (y2 - y1) };
}
function perpFootP38A(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 < 1e-12) throw new Error("Degenerate line for perpFoot.");
  const t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2;
  return { x: a.x + t * dx, y: a.y + t * dy };
}
function reflectPointP38A(p, a, b) {
  const f = perpFootP38A(p, a, b);
  return { x: 2 * f.x - p.x, y: 2 * f.y - p.y };
}
function rotatePointP38A(p, c, deg) {
  const rad = (deg * Math.PI) / 180;
  const cos = Math.cos(rad), sin = Math.sin(rad);
  const dx = p.x - c.x, dy = p.y - c.y;
  return {
    x: c.x + dx * cos - dy * sin,
    y: c.y + dx * sin + dy * cos
  };
}
function resolvePointsP38A(specs) {
  if (!specs || typeof specs !== "object") {
    throw new Error("points object is required.");
  }
  const pts = {};
  const keys = Object.keys(specs);
  const resolved = new Set();
  function getPt(name) {
    if (!pts[name]) throw new Error("Undefined point: " + name);
    return pts[name];
  }
  let progress = true;
  let guard = 0;
  while (resolved.size < keys.length && progress && guard < 200) {
    progress = false;
    guard++;
    for (const k of keys) {
      if (resolved.has(k)) continue;
      const sp = specs[k];
      if (!sp || typeof sp !== "object") throw new Error("Invalid point spec: " + k);
      const t = sp.type;
      try {
        if (t === "origin" || t === "xy") {
          pts[k] = { x: Number(sp.x || 0), y: Number(sp.y || 0) };
        } else if (t === "mid") {
          const a = getPt(sp.p1), b = getPt(sp.p2);
          pts[k] = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        } else if (t === "div") {
          const a = getPt(sp.from || sp.p1), b = getPt(sp.to || sp.p2);
          const m = Number(sp.m), n = Number(sp.n);
          if (!(m + n > 0)) throw new Error("Invalid ratio in div.");
          pts[k] = {
            x: (n * a.x + m * b.x) / (m + n),
            y: (n * a.y + m * b.y) / (m + n)
          };
        } else if (t === "extend") {
          const a = getPt(sp.from || sp.p1), b = getPt(sp.to || sp.p2);
          const d = distP38A(a, b);
          if (d < 1e-10) throw new Error("Zero length in extend.");
          const ext = Number(sp.dist);
          pts[k] = {
            x: b.x + ((b.x - a.x) / d) * ext,
            y: b.y + ((b.y - a.y) / d) * ext
          };
        } else if (t === "intersect") {
          const p1 = getPt(sp.p1 || (sp.l1 && sp.l1[0]));
          const p2 = getPt(sp.p2 || (sp.l1 && sp.l1[1]));
          const p3 = getPt(sp.p3 || (sp.l2 && sp.l2[0]));
          const p4 = getPt(sp.p4 || (sp.l2 && sp.l2[1]));
          pts[k] = intersectLinesP38A(p1, p2, p3, p4);
        } else if (t === "perpFoot") {
          const p = getPt(sp.from || sp.p);
          const l = sp.to || sp.line;
          const a = getPt(l[0]), b = getPt(l[1]);
          pts[k] = perpFootP38A(p, a, b);
        } else if (t === "parallelPoint") {
          const from = getPt(sp.from);
          const dist = Number(sp.dist);
          let ux, uy;
          if (sp.along) {
            const a = getPt(sp.along[0]), b = getPt(sp.along[1]);
            const d = distP38A(a, b);
            if (d < 1e-10) throw new Error("Zero along vector.");
            ux = (b.x - a.x) / d;
            uy = (b.y - a.y) / d;
          } else {
            const rad = (Number(sp.angle || 0) * Math.PI) / 180;
            ux = Math.cos(rad);
            uy = Math.sin(rad);
          }
          pts[k] = { x: from.x + ux * dist, y: from.y + uy * dist };
        } else if (t === "centroid") {
          const a = getPt(sp.p1), b = getPt(sp.p2), c = getPt(sp.p3);
          pts[k] = { x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3 };
        } else if (t === "incenter") {
          const a = getPt(sp.p1), b = getPt(sp.p2), c = getPt(sp.p3);
          const la = distP38A(b, c), lb = distP38A(c, a), lc = distP38A(a, b);
          const sum = la + lb + lc;
          pts[k] = {
            x: (la * a.x + lb * b.x + lc * c.x) / sum,
            y: (la * a.y + lb * b.y + lc * c.y) / sum
          };
        } else if (t === "circumcenter") {
          const a = getPt(sp.p1), b = getPt(sp.p2), c = getPt(sp.p3);
          const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
          if (Math.abs(d) < 1e-10) throw new Error("Collinear points for circumcenter.");
          const a2 = a.x * a.x + a.y * a.y;
          const b2 = b.x * b.x + b.y * b.y;
          const c2 = c.x * c.x + c.y * c.y;
          pts[k] = {
            x: (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d,
            y: (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d
          };
        } else if (t === "angleBisectorIntersect") {
          const v = getPt(sp.vertex), p1 = getPt(sp.p1), p2 = getPt(sp.p2);
          const o1 = getPt(sp.opp[0]), o2 = getPt(sp.opp[1]);
          const d1 = distP38A(v, p1), d2 = distP38A(v, p2);
          const u1 = { x: (p1.x - v.x) / d1, y: (p1.y - v.y) / d1 };
          const u2 = { x: (p2.x - v.x) / d2, y: (p2.y - v.y) / d2 };
          const bis = { x: v.x + u1.x + u2.x, y: v.y + u1.y + u2.y };
          pts[k] = intersectLinesP38A(v, bis, o1, o2);
        } else if (t === "fold") {
          const p = getPt(sp.point);
          const a = getPt(sp.line[0]), b = getPt(sp.line[1]);
          pts[k] = reflectPointP38A(p, a, b);
        } else if (t === "rotate") {
          const p = getPt(sp.point), c = getPt(sp.center);
          pts[k] = rotatePointP38A(p, c, Number(sp.angle));
        } else if (t === "onCircle") {
          const c = getPt(sp.center);
          const r = Number(sp.r);
          const rad = (Number(sp.deg) * Math.PI) / 180;
          pts[k] = { x: c.x + r * Math.cos(rad), y: c.y + r * Math.sin(rad) };
        } else if (t === "equilateral") {
          const a = getPt(sp.p1), b = getPt(sp.p2);
          const c1 = rotatePointP38A(b, a, 60);
          const c2 = rotatePointP38A(b, a, -60);
          if (sp.ref) {
            const rf = getPt(sp.ref);
            const crossRef = (b.x - a.x) * (rf.y - a.y) - (b.y - a.y) * (rf.x - a.x);
            const cross1 = (b.x - a.x) * (c1.y - a.y) - (b.y - a.y) * (c1.x - a.x);
            pts[k] = cross1 * crossRef < 0 ? c1 : c2;
          } else {
            pts[k] = (sp.side === -1) ? c2 : c1;
          }
        } else if (t === "squareOut") {
          const p1 = getPt(sp.p1), p2 = getPt(sp.p2), rf = getPt(sp.ref);
          const dx = p2.x - p1.x, dy = p2.y - p1.y;
          let nx = -dy, ny = dx;
          const cross = dx * (rf.y - p1.y) - dy * (rf.x - p1.x);
          if (cross > 0) {
            nx = dy;
            ny = -dx;
          }
          pts[sp.p3] = { x: p2.x + nx, y: p2.y + ny };
          pts[sp.p4] = { x: p1.x + nx, y: p1.y + ny };
          pts[k] = pts[sp.p3];
        } else if (t === "triangle") {
          const nA = sp.p1 || "A", nB = sp.p2 || "B", nC = sp.p3 || "C";
          let A, B, C;
          if (sp.rightAt) {
            const ra = sp.rightAt;
            if (ra === nB || ra === "B") {
              const bc = Number(sp.bc), ab = Number(sp.ab);
              B = { x: 0, y: 0 };
              C = { x: bc, y: 0 };
              A = { x: 0, y: ab };
            } else if (ra === nC || ra === "C") {
              const bc = Number(sp.bc), ac = Number(sp.ac || sp.ca);
              B = { x: 0, y: 0 };
              C = { x: bc, y: 0 };
              A = { x: bc, y: ac };
            } else {
              const ab = Number(sp.ab), ac = Number(sp.ac || sp.ca);
              const bc = Math.hypot(ab, ac);
              B = { x: 0, y: 0 };
              C = { x: bc, y: 0 };
              const xA = (ab * ab) / bc;
              const yA = (ab * ac) / bc;
              A = { x: xA, y: yA };
            }
          } else if (sp.ab != null && sp.bc != null && (sp.ca != null || sp.ac != null)) {
            const c = Number(sp.ab), a = Number(sp.bc), b = Number(sp.ca != null ? sp.ca : sp.ac);
            if (a + b <= c || a + c <= b || b + c <= a) {
              throw new Error("Triangle inequality violated.");
            }
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            const xA = (c * c + a * a - b * b) / (2 * a);
            const yA = Math.sqrt(Math.max(0, c * c - xA * xA));
            A = { x: xA, y: yA };
          } else if (sp.ab != null && sp.bc != null && sp.angleB != null) {
            const c = Number(sp.ab), a = Number(sp.bc), radB = (Number(sp.angleB) * Math.PI) / 180;
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            A = { x: c * Math.cos(radB), y: c * Math.sin(radB) };
          } else if (sp.bc != null && (sp.ca != null || sp.ac != null) && sp.angleC != null) {
            const a = Number(sp.bc), b = Number(sp.ca != null ? sp.ca : sp.ac);
            const radC = (Number(sp.angleC) * Math.PI) / 180;
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            A = { x: a - b * Math.cos(radC), y: b * Math.sin(radC) };
          } else if (sp.bc != null && sp.angleB != null && sp.angleC != null) {
            const a = Number(sp.bc);
            const angB = Number(sp.angleB), angC = Number(sp.angleC);
            const angA = 180 - angB - angC;
            if (angA <= 0) throw new Error("Invalid angles in triangle.");
            const c = (a * Math.sin((angC * Math.PI) / 180)) / Math.sin((angA * Math.PI) / 180);
            const radB = (angB * Math.PI) / 180;
            B = { x: 0, y: 0 };
            C = { x: a, y: 0 };
            A = { x: c * Math.cos(radB), y: c * Math.sin(radB) };
          } else {
            throw new Error("Unsupported triangle parameters.");
          }
          pts[nA] = A;
          pts[nB] = B;
          pts[nC] = C;
          pts[k] = A;
        } else if (t === "quad") {
          const nA = sp.p1 || "A", nB = sp.p2 || "B", nC = sp.p3 || "C", nD = sp.p4 || "D";
          const kind = sp.kind;
          let A, B, C, D;
          if (kind === "rect") {
            const w = Number(sp.w || sp.bc), h = Number(sp.h || sp.ab);
            B = { x: 0, y: 0 };
            C = { x: w, y: 0 };
            D = { x: w, y: h };
            A = { x: 0, y: h };
          } else if (kind === "parallelogram") {
            const ab = Number(sp.ab), bc = Number(sp.bc), radB = (Number(sp.angleB || 60) * Math.PI) / 180;
            B = { x: 0, y: 0 };
            C = { x: bc, y: 0 };
            A = { x: ab * Math.cos(radB), y: ab * Math.sin(radB) };
            D = { x: bc + A.x, y: A.y };
          } else if (kind === "rhombus") {
            if (sp.d1 != null && sp.d2 != null) {
              const d1 = Number(sp.d1), d2 = Number(sp.d2);
              A = { x: 0, y: d1 / 2 };
              B = { x: -d2 / 2, y: 0 };
              C = { x: 0, y: -d1 / 2 };
              D = { x: d2 / 2, y: 0 };
            } else {
              const side = Number(sp.ab || sp.bc || sp.w || 6);
              const radB = (Number(sp.angleB || 60) * Math.PI) / 180;
              B = { x: 0, y: 0 };
              C = { x: side, y: 0 };
              A = { x: side * Math.cos(radB), y: side * Math.sin(radB) };
              D = { x: side + A.x, y: A.y };
            }
          } else if (kind === "trapezoid") {
            const top = Number(sp.top || sp.ad);
            const ab = Number(sp.ab || sp.h || 5);
            const radB = (Number(sp.angleB || 60) * Math.PI) / 180;
            const dx = ab * Math.cos(radB), dy = ab * Math.sin(radB);
            const bottom = sp.bottom != null ? Number(sp.bottom) : (sp.isosceles ? top + 2 * dx : top + dx);
            B = { x: 0, y: 0 };
            C = { x: bottom, y: 0 };
            A = { x: dx, y: dy };
            D = { x: dx + top, y: dy };
          } else {
            throw new Error("Unsupported quad kind: " + kind);
          }
          pts[nA] = A;
          pts[nB] = B;
          pts[nC] = C;
          pts[nD] = D;
          pts[k] = A;
        } else {
          throw new Error("Unknown point type: " + t);
        }
        resolved.add(k);
        progress = true;
      } catch (e) {
        if (guard >= 199) throw e;
      }
    }
  }
  if (resolved.size < keys.length) {
    throw new Error("Could not resolve all points.");
  }
  return pts;
}
function segIntersectsRectP38A(x1, y1, x2, y2, rx, ry, rw, rh) {
  const minX = rx, maxX = rx + rw, minY = ry, maxY = ry + rh;
  if (Math.max(x1, x2) < minX || Math.min(x1, x2) > maxX || Math.max(y1, y2) < minY || Math.min(y1, y2) > maxY) {
    return false;
  }
  if ((x1 >= minX && x1 <= maxX && y1 >= minY && y1 <= maxY) ||
      (x2 >= minX && x2 <= maxX && y2 >= minY && y2 <= maxY)) {
    return true;
  }
  function ccw(ax, ay, bx, by, cx, cy) {
    return (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  }
  function segSeg(ax, ay, bx, by, cx, cy, dx, dy) {
    return ccw(ax, ay, cx, cy, dx, dy) !== ccw(bx, by, cx, cy, dx, dy) &&
           ccw(ax, ay, bx, by, cx, cy) !== ccw(ax, ay, bx, by, dx, dy);
  }
  return (
    segSeg(x1, y1, x2, y2, minX, minY, maxX, minY) ||
    segSeg(x1, y1, x2, y2, maxX, minY, maxX, maxY) ||
    segSeg(x1, y1, x2, y2, maxX, maxY, minX, maxY) ||
    segSeg(x1, y1, x2, y2, minX, maxY, minX, minY)
  );
}
function rectsOverlapP38A(a, b, pad) {
  const p = pad || 2;
  return !(
    a.x + a.w + p < b.x ||
    b.x + b.w + p < a.x ||
    a.y + a.h + p < b.y ||
    b.y + b.h + p < a.y
  );
}
function estimateTextSizeP38A(text, fontSize) {
  const s = String(text || "");
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    w += code > 127 ? fontSize * 0.96 : fontSize * 0.6;
  }
  return { w: Math.max(w + 4, fontSize * 0.8), h: fontSize * 1.15 };
}
function drawGeometryP38A(input) {
  if (!input || typeof input !== "object") {
    throw new Error("Input object is required for drawGeometryP38A.");
  }
  const mathPts = resolvePointsP38A(input.points || {});
  const ptNames = Object.keys(mathPts);
  if (ptNames.length === 0) throw new Error("No points defined.");
  let mMinX = Infinity, mMaxX = -Infinity, mMinY = Infinity, mMaxY = -Infinity;
  function includeMath(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    if (x < mMinX) mMinX = x;
    if (x > mMaxX) mMaxX = x;
    if (y < mMinY) mMinY = y;
    if (y > mMaxY) mMaxY = y;
  }
  for (const k of ptNames) {
    includeMath(mathPts[k].x, mathPts[k].y);
  }
  if (input.axes) {
    includeMath(input.axes.xMin, input.axes.yMin);
    includeMath(input.axes.xMax, input.axes.yMax);
  }
  if (Array.isArray(input.circles)) {
    for (const c of input.circles) {
      const cp = mathPts[c.center];
      if (!cp) throw new Error("Unknown circle center: " + c.center);
      const r = c.radius != null ? Number(c.radius) : distP38A(cp, mathPts[c.through]);
      includeMath(cp.x - r, cp.y - r);
      includeMath(cp.x + r, cp.y + r);
    }
  }
  if (Array.isArray(input.sectors)) {
    for (const sc of input.sectors) {
      const cp = mathPts[sc.center];
      if (!cp) throw new Error("Unknown sector center: " + sc.center);
      const r = Number(sc.r);
      for (let d = sc.startDeg; d <= sc.endDeg; d += 5) {
        const rad = (d * Math.PI) / 180;
        includeMath(cp.x + r * Math.cos(rad), cp.y + r * Math.sin(rad));
      }
      const radE = (sc.endDeg * Math.PI) / 180;
      includeMath(cp.x + r * Math.cos(radE), cp.y + r * Math.sin(radE));
    }
  }
  if (Array.isArray(input.lines)) {
    for (const ln of input.lines) {
      const a = mathPts[ln.p1], b = mathPts[ln.p2];
      if (!a || !b) throw new Error("Unknown line point.");
      const d = distP38A(a, b);
      if (d > 1e-9) {
        const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
        const el = Number(ln.extendLeft != null ? ln.extendLeft : 1.5);
        const er = Number(ln.extendRight != null ? ln.extendRight : 1.5);
        includeMath(a.x - ux * el, a.y - uy * el);
        includeMath(b.x + ux * er, b.y + uy * er);
      }
    }
  }
  const spanX = Math.max(mMaxX - mMinX, 1e-6);
  const spanY = Math.max(mMaxY - mMinY, 1e-6);
  const targetSpan = Number(input.targetSize || 240);
  const scale = targetSpan / Math.max(spanX, spanY);
  function toSvg(p) {
    return {
      x: (p.x - mMinX) * scale + 60,
      y: (mMaxY - p.y) * scale + 60
    };
  }
  const svgPts = {};
  for (const k of ptNames) {
    svgPts[k] = toSvg(mathPts[k]);
  }
  let cxAll = 0, cyAll = 0, cntAll = 0;
  for (const k of ptNames) {
    cxAll += svgPts[k].x;
    cyAll += svgPts[k].y;
    cntAll++;
  }
  if (cntAll > 0) {
    cxAll /= cntAll;
    cyAll /= cntAll;
  }
  const obstacles = [];
  const placedBoxes = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  function expandBox(x, y, w, h) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x + w > maxX) maxX = x + w;
    if (y + h > maxY) maxY = y + h;
  }
  function expandPt(x, y, r) {
    const rad = r || 0;
    expandBox(x - rad, y - rad, 2 * rad, 2 * rad);
  }
  function addSegObstacle(x1, y1, x2, y2) {
    obstacles.push({ x1, y1, x2, y2 });
    expandPt(x1, y1, 2);
    expandPt(x2, y2, 2);
  }
  const defs = [];
  const bgLayer = [];
  const mainLayer = [];
  const markLayer = [];
  const labelLayer = [];
  function placeLabel(baseX, baseY, text, opts) {
    const o = opts || {};
    const fontSize = o.fontSize || 14;
    const isItalic = o.italic !== undefined ? o.italic : /^[A-Za-z]$/.test(String(text).trim());
    const fontFamily = isItalic ? "'Times New Roman', Times, serif" : "'Noto Sans KR', 'Malgun Gothic', sans-serif";
    const fontStyle = isItalic ? "italic" : "normal";
    const sz = estimateTextSizeP38A(text, fontSize);
    const dx0 = Number(o.dx || 0);
    const dy0 = Number(o.dy || 0);
    const candidates = o.candidates && o.candidates.length > 0
      ? o.candidates.map(c => ({ x: baseX + c.dx + dx0, y: baseY + c.dy + dy0 }))
      : [{ x: baseX + dx0, y: baseY + dy0 }];
    if (!o.lockPosition) {
      const radii = [12, 16, 20, 25, 30];
      const dirs = [0, 45, 90, 135, 180, 225, 270, 315, -30, 30, 60, 120, 150, 210, 240, 300, 330];
      for (const r of radii) {
        for (const deg of dirs) {
          const rad = (deg * Math.PI) / 180;
          candidates.push({
            x: baseX + dx0 + r * Math.cos(rad),
            y: baseY + dy0 + r * Math.sin(rad)
          });
        }
      }
    }
    let best = candidates[0];
    let bestScore = Infinity;
    for (let i = 0; i < candidates.length; i++) {
      const c = candidates[i];
      const box = { x: c.x - sz.w / 2, y: c.y - sz.h / 2, w: sz.w, h: sz.h };
      let hits = 0;
      for (const seg of obstacles) {
        if (segIntersectsRectP38A(seg.x1, seg.y1, seg.x2, seg.y2, box.x - 1.5, box.y - 1.5, box.w + 3, box.h + 3)) {
          hits += 100;
        }
      }
      for (const pb of placedBoxes) {
        if (rectsOverlapP38A(box, pb, 2)) {
          hits += 150;
        }
      }
      const distPenalty = i * 0.4;
      const score = hits + distPenalty;
      if (score < bestScore) {
        bestScore = score;
        best = c;
        if (hits === 0) break;
      }
    }
    const finalBox = { x: best.x - sz.w / 2, y: best.y - sz.h / 2, w: sz.w, h: sz.h };
    placedBoxes.push(finalBox);
    expandBox(finalBox.x - 2, finalBox.y - 2, finalBox.w + 4, finalBox.h + 4);
    labelLayer.push(
      `<text x="${fmtP38A(best.x)}" y="${fmtP38A(best.y + fontSize * 0.35)}" text-anchor="middle" font-family="${fontFamily}" font-size="${fontSize}" font-style="${fontStyle}" fill="#000">${escP38A(text)}</text>`
    );
    return best;
  }
  if (Array.isArray(input.shades)) {
    for (const sh of input.shades) {
      const pts = sh.points.map(n => {
        if (!svgPts[n]) throw new Error("Unknown shade point: " + n);
        return `${fmtP38A(svgPts[n].x)},${fmtP38A(svgPts[n].y)}`;
      }).join(" ");
      bgLayer.push(`<polygon points="${pts}" fill="${escP38A(sh.fill || "#d9d9d9")}" stroke="none"/>`);
    }
  }
  if (Array.isArray(input.sectorTriangleDiffs)) {
    for (const std of input.sectorTriangleDiffs) {
      const c = svgPts[std.center];
      if (!c) throw new Error("Unknown center in sectorTriangleDiffs: " + std.center);
      const r = Number(std.r) * scale;
      const polyStr = std.polyPoints.map((n, idx) => {
        const p = svgPts[n];
        return `${idx === 0 ? "M" : "L"} ${fmtP38A(p.x)} ${fmtP38A(p.y)}`;
      }).join(" ") + " Z";
      const sRad = (-Number(std.startDeg) * Math.PI) / 180;
      const eRad = (-Number(std.endDeg) * Math.PI) / 180;
      const sx = c.x + r * Math.cos(sRad), sy = c.y + r * Math.sin(sRad);
      const ex = c.x + r * Math.cos(eRad), ey = c.y + r * Math.sin(eRad);
      const secStr = `M ${fmtP38A(c.x)} ${fmtP38A(c.y)} L ${fmtP38A(sx)} ${fmtP38A(sy)} A ${fmtP38A(r)} ${fmtP38A(r)} 0 0 0 ${fmtP38A(ex)} ${fmtP38A(ey)} Z`;
      bgLayer.push(`<path d="${polyStr} ${secStr}" fill="${escP38A(std.fill || "#d8d8d8")}" fill-rule="evenodd" stroke="none"/>`);
    }
  }
  if (input.axes) {
    const ax = input.axes;
    const pXMin = toSvg({ x: ax.xMin, y: 0 });
    const pXMax = toSvg({ x: ax.xMax, y: 0 });
    const pYMin = toSvg({ x: 0, y: ax.yMin });
    const pYMax = toSvg({ x: 0, y: ax.yMax });
    mainLayer.push(`<line x1="${fmtP38A(pXMin.x)}" y1="${fmtP38A(pXMin.y)}" x2="${fmtP38A(pXMax.x)}" y2="${fmtP38A(pXMax.y)}" stroke="#000" stroke-width="1.4"/>`);
    mainLayer.push(`<polygon points="${fmtP38A(pXMax.x + 7)},${fmtP38A(pXMax.y)} ${fmtP38A(pXMax.x - 2)},${fmtP38A(pXMax.y - 3.5)} ${fmtP38A(pXMax.x - 2)},${fmtP38A(pXMax.y + 3.5)}" fill="#000"/>`);
    addSegObstacle(pXMin.x, pXMin.y, pXMax.x + 7, pXMax.y);
    mainLayer.push(`<line x1="${fmtP38A(pYMin.x)}" y1="${fmtP38A(pYMin.y)}" x2="${fmtP38A(pYMax.x)}" y2="${fmtP38A(pYMax.y)}" stroke="#000" stroke-width="1.4"/>`);
    mainLayer.push(`<polygon points="${fmtP38A(pYMax.x)},${fmtP38A(pYMax.y - 7)} ${fmtP38A(pYMax.x - 3.5)},${fmtP38A(pYMax.y + 2)} ${fmtP38A(pYMax.x + 3.5)},${fmtP38A(pYMax.y + 2)}" fill="#000"/>`);
    addSegObstacle(pYMin.x, pYMin.y, pYMax.x, pYMax.y - 7);
    if (ax.xLabel) {
      placeLabel(pXMax.x + 4, pXMax.y + 16, ax.xLabel, { italic: true, lockPosition: true });
    }
    if (ax.yLabel) {
      placeLabel(pYMax.x - 14, pYMax.y - 2, ax.yLabel, { italic: true, lockPosition: true });
    }
    if (ax.originLabel) {
      const pO = toSvg({ x: 0, y: 0 });
      placeLabel(pO.x - 12, pO.y + 14, ax.originLabel, { italic: false, lockPosition: true });
    }
    if (Array.isArray(ax.xTicks)) {
      for (const tk of ax.xTicks) {
        const p = toSvg({ x: tk.val, y: 0 });
        placeLabel(p.x + (tk.dx || 0), p.y + 16 + (tk.dy || 0), tk.label, { italic: false, lockPosition: true });
      }
    }
    if (Array.isArray(ax.yTicks)) {
      for (const tk of ax.yTicks) {
        const p = toSvg({ x: 0, y: tk.val });
        placeLabel(p.x - 12 + (tk.dx || 0), p.y + (tk.dy || 0), tk.label, { italic: false, lockPosition: true });
      }
    }
  }
  if (Array.isArray(input.icons)) {
    for (let idx = 0; idx < input.icons.length; idx++) {
      const ic = input.icons[idx];
      if (ic.type === "ceiling") {
        const p = svgPts[ic.at];
        if (!p) throw new Error("Unknown ceiling point: " + ic.at);
        const w = Number(ic.width || 140);
        const h = Number(ic.height || 16);
        const gradId = `ceilGradP38A_${idx}`;
        defs.push(
          `<linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">` +
          `<stop offset="0%" stop-color="#c8c8c8"/>` +
          `<stop offset="100%" stop-color="#f2f2f2"/>` +
          `</linearGradient>`
        );
        bgLayer.push(`<rect x="${fmtP38A(p.x - w / 2)}" y="${fmtP38A(p.y - h)}" width="${fmtP38A(w)}" height="${fmtP38A(h)}" fill="url(#${gradId})" stroke="none"/>`);
        mainLayer.push(`<line x1="${fmtP38A(p.x - w / 2)}" y1="${fmtP38A(p.y)}" x2="${fmtP38A(p.x + w / 2)}" y2="${fmtP38A(p.y)}" stroke="#000" stroke-width="1.3"/>`);
        addSegObstacle(p.x - w / 2, p.y, p.x + w / 2, p.y);
        expandBox(p.x - w / 2, p.y - h, w, h);
      } else if (ic.type === "person") {
        const p = svgPts[ic.at];
        if (!p) throw new Error("Unknown person point: " + ic.at);
        const sc = Number(ic.scale || 1);
        const bx = p.x + Number(ic.dx || 0);
        const by = p.y + Number(ic.dy || 0);
        const headY = by - 36 * sc;
        mainLayer.push(`<circle cx="${fmtP38A(bx)}" cy="${fmtP38A(headY)}" r="${fmtP38A(5.5 * sc)}" fill="#e0e0e0" stroke="#000" stroke-width="1.2"/>`);
        if (ic.gender === "girl") {
          mainLayer.push(`<polygon points="${fmtP38A(bx - 6.5 * sc)},${fmtP38A(by - 12 * sc)} ${fmtP38A(bx + 6.5 * sc)},${fmtP38A(by - 12 * sc)} ${fmtP38A(bx + 4 * sc)},${fmtP38A(by - 29 * sc)} ${fmtP38A(bx - 4 * sc)},${fmtP38A(by - 29 * sc)}" fill="#dcdcdc" stroke="#000" stroke-width="1.2"/>`);
        } else {
          mainLayer.push(`<rect x="${fmtP38A(bx - 4.5 * sc)}" y="${fmtP38A(by - 29 * sc)}" width="${fmtP38A(9 * sc)}" height="${fmtP38A(14 * sc)}" rx="2" fill="#dcdcdc" stroke="#000" stroke-width="1.2"/>`);
        }
        mainLayer.push(`<line x1="${fmtP38A(bx - 2.5 * sc)}" y1="${fmtP38A(by - 14 * sc)}" x2="${fmtP38A(bx - 3 * sc)}" y2="${fmtP38A(by)}" stroke="#000" stroke-width="1.4"/>`);
        mainLayer.push(`<line x1="${fmtP38A(bx + 2.5 * sc)}" y1="${fmtP38A(by - 14 * sc)}" x2="${fmtP38A(bx + 3 * sc)}" y2="${fmtP38A(by)}" stroke="#000" stroke-width="1.4"/>`);
        const pBox = { x: bx - 9 * sc, y: by - 43 * sc, w: 18 * sc, h: 44 * sc };
        placedBoxes.push(pBox);
        expandBox(pBox.x, pBox.y, pBox.w, pBox.h);
      }
    }
  }
  if (Array.isArray(input.sectors)) {
    for (const sc of input.sectors) {
      const c = svgPts[sc.center];
      if (!c) throw new Error("Unknown sector center: " + sc.center);
      const r = Number(sc.r) * scale;
      const sRad = (-Number(sc.startDeg) * Math.PI) / 180;
      const eRad = (-Number(sc.endDeg) * Math.PI) / 180;
      const sx = c.x + r * Math.cos(sRad), sy = c.y + r * Math.sin(sRad);
      const ex = c.x + r * Math.cos(eRad), ey = c.y + r * Math.sin(eRad);
      const spanDeg = Number(sc.endDeg) - Number(sc.startDeg);
      const largeArc = Math.abs(spanDeg) > 180 ? 1 : 0;
      const sweep = spanDeg >= 0 ? 0 : 1;
      const dashAttr = sc.dashed ? ` stroke-dasharray="5,4"` : "";
      const sw = sc.strokeWidth || 1.5;
      if (sc.arcOnly) {
        mainLayer.push(`<path d="M ${fmtP38A(sx)} ${fmtP38A(sy)} A ${fmtP38A(r)} ${fmtP38A(r)} 0 ${largeArc} ${sweep} ${fmtP38A(ex)} ${fmtP38A(ey)}" fill="none" stroke="#000" stroke-width="${sw}"${dashAttr}/>`);
      } else {
        mainLayer.push(`<path d="M ${fmtP38A(c.x)} ${fmtP38A(c.y)} L ${fmtP38A(sx)} ${fmtP38A(sy)} A ${fmtP38A(r)} ${fmtP38A(r)} 0 ${largeArc} ${sweep} ${fmtP38A(ex)} ${fmtP38A(ey)} Z" fill="${escP38A(sc.fill || "none")}" stroke="#000" stroke-width="${sw}"${dashAttr}/>`);
      }
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const a1 = Number(sc.startDeg) + (spanDeg * i) / steps;
        const a2 = Number(sc.startDeg) + (spanDeg * (i + 1)) / steps;
        const r1 = (-a1 * Math.PI) / 180, r2 = (-a2 * Math.PI) / 180;
        addSegObstacle(c.x + r * Math.cos(r1), c.y + r * Math.sin(r1), c.x + r * Math.cos(r2), c.y + r * Math.sin(r2));
      }
    }
  }
  if (Array.isArray(input.circles)) {
    for (const ci of input.circles) {
      const c = svgPts[ci.center];
      if (!c) throw new Error("Unknown circle center: " + ci.center);
      const r = (ci.radius != null ? Number(ci.radius) : distP38A(mathPts[ci.center], mathPts[ci.through])) * scale;
      const dashAttr = ci.dashed ? ` stroke-dasharray="5,4"` : "";
      mainLayer.push(`<circle cx="${fmtP38A(c.x)}" cy="${fmtP38A(c.y)}" r="${fmtP38A(r)}" fill="none" stroke="#000" stroke-width="1.5"${dashAttr}/>`);
      for (let i = 0; i < 24; i++) {
        const r1 = (i * 15 * Math.PI) / 180, r2 = ((i + 1) * 15 * Math.PI) / 180;
        addSegObstacle(c.x + r * Math.cos(r1), c.y + r * Math.sin(r1), c.x + r * Math.cos(r2), c.y + r * Math.sin(r2));
      }
    }
  }
  if (Array.isArray(input.lines)) {
    for (const ln of input.lines) {
      const a = svgPts[ln.p1], b = svgPts[ln.p2];
      if (!a || !b) throw new Error("Unknown line endpoint.");
      const d = distP38A(a, b);
      const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
      const el = Number(ln.extendLeft != null ? ln.extendLeft : 1.5) * scale;
      const er = Number(ln.extendRight != null ? ln.extendRight : 1.5) * scale;
      const x1 = a.x - ux * el, y1 = a.y - uy * el;
      const x2 = b.x + ux * er, y2 = b.y + uy * er;
      const dashAttr = ln.dashed ? ` stroke-dasharray="5,4"` : "";
      mainLayer.push(`<line x1="${fmtP38A(x1)}" y1="${fmtP38A(y1)}" x2="${fmtP38A(x2)}" y2="${fmtP38A(y2)}" stroke="#000" stroke-width="1.6"${dashAttr}/>`);
      addSegObstacle(x1, y1, x2, y2);
      if (ln.label) {
        const side = ln.labelSide || "right";
        if (side === "left") {
          placeLabel(x1 - ux * 14, y1 - uy * 14, ln.label, { italic: true, lockPosition: true });
        } else {
          placeLabel(x2 + ux * 14, y2 + uy * 14, ln.label, { italic: true, lockPosition: true });
        }
      }
    }
  }
  if (Array.isArray(input.segments)) {
    for (const sg of input.segments) {
      const fromName = Array.isArray(sg) ? sg[0] : sg.from;
      const toName = Array.isArray(sg) ? sg[1] : sg.to;
      const a = svgPts[fromName], b = svgPts[toName];
      if (!a || !b) throw new Error("Unknown segment endpoint: " + fromName + " -> " + toName);
      const dashed = !Array.isArray(sg) && sg.dashed;
      const sw = (!Array.isArray(sg) && sg.width) ? sg.width : 1.6;
      const dashAttr = dashed ? ` stroke-dasharray="4.5,3.5"` : "";
      mainLayer.push(`<line x1="${fmtP38A(a.x)}" y1="${fmtP38A(a.y)}" x2="${fmtP38A(b.x)}" y2="${fmtP38A(b.y)}" stroke="#000" stroke-width="${sw}"${dashAttr}/>`);
      addSegObstacle(a.x, a.y, b.x, b.y);
      if (!Array.isArray(sg) && sg.endArrow) {
        const d = distP38A(a, b);
        if (d > 1e-6) {
          const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
          const nx = -uy, ny = ux;
          const al = 9, aw = 4;
          const p1x = b.x - ux * al + nx * aw, p1y = b.y - uy * al + ny * aw;
          const p2x = b.x - ux * al - nx * aw, p2y = b.y - uy * al - ny * aw;
          mainLayer.push(`<polygon points="${fmtP38A(b.x)},${fmtP38A(b.y)} ${fmtP38A(p1x)},${fmtP38A(p1y)} ${fmtP38A(p2x)},${fmtP38A(p2y)}" fill="#000"/>`);
        }
      }
    }
  }
  if (Array.isArray(input.icons)) {
    for (let idx = 0; idx < input.icons.length; idx++) {
      const ic = input.icons[idx];
      if (ic.type === "bob") {
        const p = svgPts[ic.at];
        if (!p) throw new Error("Unknown bob point: " + ic.at);
        const r = Number(ic.r || 11);
        const gradId = `bobGradP38A_${idx}`;
        defs.push(
          `<radialGradient id="${gradId}" cx="35%" cy="35%" r="65%">` +
          `<stop offset="0%" stop-color="#ffffff"/>` +
          `<stop offset="100%" stop-color="#9e9e9e"/>` +
          `</radialGradient>`
        );
        mainLayer.push(`<circle cx="${fmtP38A(p.x)}" cy="${fmtP38A(p.y)}" r="${fmtP38A(r)}" fill="url(#${gradId})" stroke="#000" stroke-width="1.3"/>`);
        expandPt(p.x, p.y, r + 2);
        placedBoxes.push({ x: p.x - r, y: p.y - r, w: 2 * r, h: 2 * r });
      }
    }
  }
  if (Array.isArray(input.rightAngles)) {
    for (const ra of input.rightAngles) {
      const v = svgPts[ra.vertex], p1 = svgPts[ra.p1], p2 = svgPts[ra.p2];
      if (!v || !p1 || !p2) throw new Error("Unknown rightAngle point.");
      const d1 = distP38A(v, p1), d2 = distP38A(v, p2);
      const sz = Number(ra.size || 10);
      const u1 = { x: ((p1.x - v.x) / d1) * sz, y: ((p1.y - v.y) / d1) * sz };
      const u2 = { x: ((p2.x - v.x) / d2) * sz, y: ((p2.y - v.y) / d2) * sz };
      const c1 = { x: v.x + u1.x, y: v.y + u1.y };
      const c2 = { x: v.x + u1.x + u2.x, y: v.y + u1.y + u2.y };
      const c3 = { x: v.x + u2.x, y: v.y + u2.y };
      markLayer.push(`<polyline points="${fmtP38A(c1.x)},${fmtP38A(c1.y)} ${fmtP38A(c2.x)},${fmtP38A(c2.y)} ${fmtP38A(c3.x)},${fmtP38A(c3.y)}" fill="none" stroke="#000" stroke-width="1.2"/>`);
      addSegObstacle(c1.x, c1.y, c2.x, c2.y);
      addSegObstacle(c2.x, c2.y, c3.x, c3.y);
    }
  }
  if (Array.isArray(input.ticks)) {
    for (const tk of input.ticks) {
      const a = svgPts[tk.from], b = svgPts[tk.to];
      if (!a || !b) throw new Error("Unknown tick endpoint.");
      const m = lerpP38A(a, b, 0.5);
      const d = distP38A(a, b);
      const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
      const nx = -uy, ny = ux;
      const cnt = Number(tk.count || 1);
      const gap = 4, len = 5.5;
      for (let i = 0; i < cnt; i++) {
        const off = (i - (cnt - 1) / 2) * gap;
        const cx = m.x + ux * off, cy = m.y + uy * off;
        markLayer.push(`<line x1="${fmtP38A(cx - nx * len)}" y1="${fmtP38A(cy - ny * len)}" x2="${fmtP38A(cx + nx * len)}" y2="${fmtP38A(cy + ny * len)}" stroke="#000" stroke-width="1.3"/>`);
      }
    }
  }
  if (Array.isArray(input.parallels)) {
    for (const pr of input.parallels) {
      const a = svgPts[pr.from], b = svgPts[pr.to];
      if (!a || !b) throw new Error("Unknown parallel endpoint.");
      const t = pr.pos != null ? Number(pr.pos) : 0.5;
      const m = lerpP38A(a, b, t);
      const d = distP38A(a, b);
      const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
      const nx = -uy, ny = ux;
      const cnt = Number(pr.count || 1);
      const gap = 5, sz = 5.5;
      for (let i = 0; i < cnt; i++) {
        const off = (i - (cnt - 1) / 2) * gap;
        const tipX = m.x + ux * (off + sz * 0.5), tipY = m.y + uy * (off + sz * 0.5);
        const w1X = m.x + ux * (off - sz * 0.6) + nx * sz * 0.75, w1Y = m.y + uy * (off - sz * 0.6) + ny * sz * 0.75;
        const w2X = m.x + ux * (off - sz * 0.6) - nx * sz * 0.75, w2Y = m.y + uy * (off - sz * 0.6) - ny * sz * 0.75;
        markLayer.push(`<polyline points="${fmtP38A(w1X)},${fmtP38A(w1Y)} ${fmtP38A(tipX)},${fmtP38A(tipY)} ${fmtP38A(w2X)},${fmtP38A(w2Y)}" fill="none" stroke="#000" stroke-width="1.4"/>`);
      }
    }
  }
  if (Array.isArray(input.angles)) {
    for (const ag of input.angles) {
      const v = svgPts[ag.vertex], p1 = svgPts[ag.p1], p2 = svgPts[ag.p2];
      if (!v || !p1 || !p2) throw new Error("Unknown angle point.");
      const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
      const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
      let diff = a2 - a1;
      while (diff <= -Math.PI) diff += 2 * Math.PI;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      const r = Number(ag.radius || 20);
      const sx = v.x + r * Math.cos(a1), sy = v.y + r * Math.sin(a1);
      const ex = v.x + r * Math.cos(a2), ey = v.y + r * Math.sin(a2);
      const sweep = diff >= 0 ? 1 : 0;
      if (ag.mark !== "none") {
        markLayer.push(`<path d="M ${fmtP38A(sx)} ${fmtP38A(sy)} A ${fmtP38A(r)} ${fmtP38A(r)} 0 0 ${sweep} ${fmtP38A(ex)} ${fmtP38A(ey)}" fill="none" stroke="#000" stroke-width="1.2"/>`);
        addSegObstacle(sx, sy, ex, ey);
      }
      if (ag.label) {
        const midAng = a1 + diff / 2;
        const lDist = Number(ag.labelDist || (r + 14));
        const lx = v.x + lDist * Math.cos(midAng);
        const ly = v.y + lDist * Math.sin(midAng);
        const isIt = ag.italic !== undefined ? ag.italic : /^[a-zA-Z]$/.test(ag.label.trim());
        const bisCandidates = [];
        for (const dr of [0, 3, -3, 6, 9, 13, 17]) {
          for (const da of [0, 0.08, -0.08, 0.15, -0.15]) {
            const rr = lDist + dr;
            const aa = midAng + da;
            bisCandidates.push({
              dx: v.x + rr * Math.cos(aa) - lx,
              dy: v.y + rr * Math.sin(aa) - ly
            });
          }
        }
        placeLabel(lx, ly, ag.label, {
          italic: isIt,
          dx: ag.dx,
          dy: ag.dy,
          candidates: bisCandidates,
          lockPosition: true
        });
      }
    }
  }
  if (Array.isArray(input.dims)) {
    for (const dm of input.dims) {
      const a = svgPts[dm.from], b = svgPts[dm.to];
      if (!a || !b) throw new Error("Unknown dim endpoint.");
      const m = lerpP38A(a, b, 0.5);
      const d = distP38A(a, b);
      const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
      let nx = -uy, ny = ux;
      const side = dm.side || "out";
      if (side === "top") {
        if (ny > 0) { nx = -nx; ny = -ny; }
      } else if (side === "bottom") {
        if (ny < 0) { nx = -nx; ny = -ny; }
      } else if (side === "left") {
        if (nx > 0) { nx = -nx; ny = -ny; }
      } else if (side === "right") {
        if (nx < 0) { nx = -nx; ny = -ny; }
      } else if (side === 1) {
      } else if (side === -1) {
        nx = -nx; ny = -ny;
      } else if (side === "in") {
        const toC = { x: cxAll - m.x, y: cyAll - m.y };
        if (nx * toC.x + ny * toC.y < 0) { nx = -nx; ny = -ny; }
      } else {
        const toC = { x: cxAll - m.x, y: cyAll - m.y };
        if (nx * toC.x + ny * toC.y > 0) { nx = -nx; ny = -ny; }
      }
      const bulge = Number(dm.bulge != null ? dm.bulge : 22);
      const ctrl = { x: m.x + nx * bulge * 1.35, y: m.y + ny * bulge * 1.35 };
      const peak = { x: m.x + nx * bulge * 0.675, y: m.y + ny * bulge * 0.675 };
      if (dm.leader) {
        markLayer.push(`<path d="M ${fmtP38A(a.x)} ${fmtP38A(a.y)} Q ${fmtP38A(ctrl.x)} ${fmtP38A(ctrl.y)} ${fmtP38A(b.x)} ${fmtP38A(b.y)}" fill="none" stroke="#000" stroke-width="1.15" stroke-dasharray="3.5,3"/>`);
        addSegObstacle(a.x, a.y, peak.x, peak.y);
        addSegObstacle(peak.x, peak.y, b.x, b.y);
        const ldx = Number(dm.leaderDx != null ? dm.leaderDx : nx * 42);
        const ldy = Number(dm.leaderDy != null ? dm.leaderDy : ny * 24 - 16);
        const tx = peak.x + ldx + Number(dm.dx || 0);
        const ty = peak.y + ldy + Number(dm.dy || 0);
        const cLeader = { x: (tx + peak.x) / 2, y: Math.max(ty, peak.y) + 8 };
        markLayer.push(`<path d="M ${fmtP38A(tx)} ${fmtP38A(ty + 8)} Q ${fmtP38A(cLeader.x)} ${fmtP38A(cLeader.y)} ${fmtP38A(peak.x - 2)} ${fmtP38A(peak.y)}" fill="none" stroke="#000" stroke-width="1.1"/>`);
        const ang = Math.atan2(peak.y - cLeader.y, peak.x - 2 - cLeader.x);
        const ax1 = peak.x - 2 - 6 * Math.cos(ang - 0.4), ay1 = peak.y - 6 * Math.sin(ang - 0.4);
        const ax2 = peak.x - 2 - 6 * Math.cos(ang + 0.4), ay2 = peak.y - 6 * Math.sin(ang + 0.4);
        markLayer.push(`<polygon points="${fmtP38A(peak.x - 2)},${fmtP38A(peak.y)} ${fmtP38A(ax1)},${fmtP38A(ay1)} ${fmtP38A(ax2)},${fmtP38A(ay2)}" fill="#000"/>`);
        placeLabel(tx, ty - 2, dm.label, { italic: false, lockPosition: true });
      } else {
        const sz = estimateTextSizeP38A(dm.label, 14);
        const lx = peak.x + Number(dm.dx || 0);
        const ly = peak.y + Number(dm.dy || 0);
        const maskId = `dimMaskP38A_${placedBoxes.length}`;
        defs.push(
          `<mask id="${maskId}">` +
          `<rect x="-2000" y="-2000" width="6000" height="6000" fill="white"/>` +
          `<rect x="${fmtP38A(lx - sz.w / 2 - 3)}" y="${fmtP38A(ly - sz.h / 2 - 2)}" width="${fmtP38A(sz.w + 6)}" height="${fmtP38A(sz.h + 4)}" fill="black"/>` +
          `</mask>`
        );
        markLayer.push(`<path d="M ${fmtP38A(a.x)} ${fmtP38A(a.y)} Q ${fmtP38A(ctrl.x)} ${fmtP38A(ctrl.y)} ${fmtP38A(b.x)} ${fmtP38A(b.y)}" fill="none" stroke="#000" stroke-width="1.15" stroke-dasharray="4,3" mask="url(#${maskId})"/>`);
        placeLabel(lx, ly, dm.label, { italic: false, lockPosition: true });
        addSegObstacle(a.x, a.y, peak.x, peak.y);
        addSegObstacle(peak.x, peak.y, b.x, b.y);
      }
    }
  }
  if (Array.isArray(input.pointDots)) {
    for (const n of input.pointDots) {
      const p = svgPts[n];
      if (!p) throw new Error("Unknown pointDot: " + n);
      markLayer.push(`<circle cx="${fmtP38A(p.x)}" cy="${fmtP38A(p.y)}" r="2.8" fill="#000"/>`);
    }
  }
  if (Array.isArray(input.pointLabels)) {
    for (const pl of input.pointLabels) {
      const name = typeof pl === "string" ? pl : pl.point;
      const text = (typeof pl === "object" && pl.text != null) ? pl.text : name;
      const p = svgPts[name];
      if (!p) throw new Error("Unknown pointLabel: " + name);
      const vx = p.x - cxAll, vy = p.y - cyAll;
      const vd = Math.hypot(vx, vy) || 1;
      const defDx = (vx / vd) * 15;
      const defDy = (vy / vd) * 15;
      const userDx = typeof pl === "object" && pl.dx != null ? Number(pl.dx) : null;
      const userDy = typeof pl === "object" && pl.dy != null ? Number(pl.dy) : null;
      const isIt = typeof pl === "object" && pl.italic !== undefined ? pl.italic : /^[A-Za-z']+$/.test(text);
      placeLabel(
        p.x + (userDx != null ? userDx : defDx),
        p.y + (userDy != null ? userDy : defDy),
        text,
        {
          italic: isIt,
          lockPosition: userDx != null && userDy != null
        }
      );
      if (typeof pl === "object" && pl.subText) {
        const sDx = pl.subDx != null ? Number(pl.subDx) : (userDx != null ? userDx : defDx);
        const sDy = pl.subDy != null ? Number(pl.subDy) : (userDy != null ? userDy + 18 : defDy + 18);
        placeLabel(p.x + sDx, p.y + sDy, pl.subText, { italic: false, lockPosition: true });
      }
    }
  }
  const pad = 16;
  const vbX = Math.floor(minX - pad);
  const vbY = Math.floor(minY - pad);
  const vbW = Math.ceil(maxX - minX + 2 * pad);
  const vbH = Math.ceil(maxY - minY + 2 * pad);
  const maxSide = 380;
  let outW, outH;
  if (vbW >= vbH) {
    outW = maxSide;
    outH = Math.round((maxSide * vbH) / vbW);
  } else {
    outH = maxSide;
    outW = Math.round((maxSide * vbW) / vbH);
  }
  const defsBlock = defs.length > 0 ? `<defs>${defs.join("")}</defs>` : "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${outW}" height="${outH}" viewBox="${vbX} ${vbY} ${vbW} ${vbH}">` +
    `<rect x="${vbX}" y="${vbY}" width="${vbW}" height="${vbH}" fill="#ffffff"/>` +
    defsBlock +
    bgLayer.join("") +
    mainLayer.join("") +
    markLayer.join("") +
    labelLayer.join("") +
    `</svg>`
  );
}
const NEW_TOOLS = {
  drawGeometryP38A: drawGeometryP38A
};
module.exports = NEW_TOOLS;
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();
;(function(){const box={exports:{}};(function(module,exports){
const AX = (function () {
  const INK = '#2e2f3e', MARK = '#e64980';
  const FILL = { '파랑': '#d0ebff', '노랑': '#fff3bf', '초록': '#d3f9d8', '분홍': '#ffe3ec', '보라': '#eddcff', '회색': '#e9ecef' };
  const D = Math.PI / 180;
  const err = m => { throw new Error('drawAngleExact: ' + m); };
  const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const len = v => Math.hypot(v[0], v[1]);
  const dirv = a => [Math.cos(a * D), Math.sin(a * D)];
  const dirOf = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / D;
  const angAt = (v, a, b) => { const x = sub(a, v), y = sub(b, v); return Math.acos(Math.max(-1, Math.min(1, (x[0] * y[0] + x[1] * y[1]) / len(x) / len(y)))) / D; };
  const num = (x, what) => { if (typeof x !== 'number' || !isFinite(x)) err(what + ' 이(가) 수가 아님'); return x; };
  const range = (x, lo, hi, what) => { num(x, what); if (!(x >= lo && x <= hi)) err(`${what} ${x} 는 ${lo}~${hi} 범위를 벗어남`); return x; };
  function A(a) {
    if (a === null || a === undefined) return null;
    if (typeof a === 'number') return { v: a, show: a === 90 ? undefined : a + '°' };
    const v = num(a.v, '각'); return { v, show: a.show !== undefined ? a.show : (v === 90 ? undefined : v + '°') };
  }
  function complete(list, total, what) {
    const r = list.map(A), miss = r.map((x, i) => x ? -1 : i).filter(i => i >= 0);
    if (r.length !== total / 180 + 2) err(what + ' 각의 수가 틀림');
    if (miss.length > 1) err(what + ' 모르는 각이 둘 이상');
    const s = r.reduce((t, x) => t + (x ? x.v : 0), 0);
    if (miss.length) { const v = total - s; r[miss[0]] = { v, show: '' }; } else if (Math.abs(s - total) > 1e-6) err(`${what} 각의 합 ${s} ≠ ${total}`);
    r.forEach(x => range(x.v, 5, total === 180 ? 170 : 175, what + ' 각'));
    return r;
  }
  function inter(p, q, r, s) {
    const a = sub(q, p), b = sub(s, r), c = a[0] * b[1] - a[1] * b[0]; if (Math.abs(c) < 1e-9) err('두 직선이 평행하여 만나지 않음');
    return add(p, a, ((r[0] - p[0]) * b[1] - (r[1] - p[1]) * b[0]) / c);
  }
  function solve(steps) {
    const P = {}; const g = n => P[n] || err('정해지지 않은 점 ' + n);
    for (const s of steps) {
      if (s.seg) { const a = P[s.seg[0]] || [0, 0]; P[s.seg[0]] = a; P[s.seg[1]] = add(a, dirv(s.dir || 0), s.len || 100); continue; }
      if (!s.p) err('step 에 p 없음');
      if (s.tri) {
        const a = g(s.tri[0]), b = g(s.tri[1]), x = range(s.angles[0], 1, 178, '밑각'), y = range(s.angles[1], 1, 178, '밑각'); if (x + y >= 179) err(`밑각의 합 ${x + y} 로는 삼각형이 안 됨`);
        const k = s.side === 'right' ? -1 : 1, L = len(sub(b, a)) * Math.sin(y * D) / Math.sin((x + y) * D);
        P[s.p] = add(a, dirv(dirOf(a, b) + k * x), L);
      } else if (s.at) {
        const o = g(s.at), L = (s.lenOf ? len(sub(g(s.lenOf[1]), g(s.lenOf[0]))) : (s.len || 100)) * (s.times || 1);
        P[s.p] = add(o, dirv(dirOf(o, g(s.from)) + num(s.turn, 'turn')), L);
      } else if (s.cross) P[s.p] = inter(g(s.cross[0][0]), g(s.cross[0][1]), g(s.cross[1][0]), g(s.cross[1][1]));
      else if (s.extend) { const a = g(s.extend[0]), b = g(s.extend[1]); P[s.p] = add(b, sub(b, a), s.times || 0.5); }
      else if (s.reflect) {
        const q = g(s.reflect), a = g(s.over[0]), v = sub(g(s.over[1]), a), t = ((q[0] - a[0]) * v[0] + (q[1] - a[1]) * v[1]) / (len(v) ** 2), f = add(a, v, t);
        P[s.p] = add(f, sub(f, q));
      } else if (s.tangentFrom) {
        const e = g(s.tangentFrom), o = g(s.o), R = len(sub(g(s.r[1]), g(s.r[0]))), d = len(sub(e, o));
        if (!(d > R * 1.001)) err('접선을 그을 점이 원 밖에 있지 않음');
        P[s.p] = add(o, dirv(dirOf(o, e) + (s.side || 1) * Math.acos(R / d) / D), R);
      } else err('알 수 없는 step ' + JSON.stringify(s));
    }
    return P;
  }
  const f1 = x => (Math.round(x * 10) / 10);
  const txt = (t, x, y, s) => FIGSTYLE.text(String(t), f1(x), f1(y), { fontSize: s || 17 });
  const tw = t => [...String(t)].reduce((s, c) => s + (/[0-9]/.test(c) ? 8.5 : c === '°' ? 7 : 15), 0);
  function paint(g, W, H) {
    const P = g.P, names = Object.keys(P).filter(n => !(g.hide || []).includes(n)), xs = names.map(n => P[n][0]).concat((g.extra || []).map(p => p[0])), ys = names.map(n => P[n][1]).concat((g.extra || []).map(p => p[1]));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 90) / Math.max(1e-6, x1 - x0), (H - 70) / Math.max(1e-6, y1 - y0));
    const ox = (W - (x1 - x0) * k) / 2 - x0 * k, oy = (H - (y1 - y0) * k) / 2 + y1 * k;
    const S = p => [ox + p[0] * k, oy - p[1] * k], Q = {}; Object.keys(P).forEach(n => Q[n] = S(P[n]));
    const q = n => Q[n] || err('정해지지 않은 점 ' + n);
    let s = g.under ? g.under(S, k) : '';
    for (const p of g.polys || []) s += `<polygon points="${p.pts.map(n => q(n).map(f1).join(',')).join(' ')}" fill="${FILL[p.fill] || p.fill || 'none'}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"${p.dashed ? ' stroke-dasharray="5 4"' : ''}/>`;
    const circ = (g.circles || []).map(c => ({ c: q(c.o), r: len(sub(P[c.p], P[c.o])) * k, d: c.dashed, fill: c.fill }));
    for (const c of circ) s = `<circle cx="${f1(c.c[0])}" cy="${f1(c.c[1])}" r="${f1(c.r)}" fill="${FILL[c.fill] || c.fill || 'none'}" stroke="${INK}" stroke-width="2.2"${c.d ? ' stroke-dasharray="5 4"' : ''}/>` + s;
    for (const l of g.lines || []) { const a = q(l[0]), b = q(l[1]); s += `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"${l[2] === 'dashed' ? ' stroke-dasharray="5 4"' : ''}/>`; }
    for (const [a, b, n] of g.ticks || []) {
      const p = q(a), r = q(b), L = len(sub(r, p)), u = [(r[0] - p[0]) / L, (r[1] - p[1]) / L];
      for (let i = 0; i < n; i++) { const m = add(add(p, sub(r, p), 0.5), u, i * 5 - (n - 1) * 2.5); s += `<line x1="${f1(m[0] - u[1] * 6)}" y1="${f1(m[1] + u[0] * 6)}" x2="${f1(m[0] + u[1] * 6)}" y2="${f1(m[1] - u[0] * 6)}" stroke="${INK}" stroke-width="1.6"/>`; }
    }
    for (const [a, b, n] of g.arrows || []) {
      const p = q(a), r = q(b), L = len(sub(r, p)), u = [(r[0] - p[0]) / L, (r[1] - p[1]) / L];
      for (let i = 0; i < (n || 1); i++) { const m = add(add(p, sub(r, p), 0.55), u, i * 7); s += `<polyline points="${f1(m[0] - u[0] * 8 - u[1] * 5)},${f1(m[1] - u[1] * 8 + u[0] * 5)} ${f1(m[0])},${f1(m[1])} ${f1(m[0] - u[0] * 8 + u[1] * 5)},${f1(m[1] - u[1] * 8 - u[0] * 5)}" fill="none" stroke="${INK}" stroke-width="1.8"/>`; }
    }
    const boxes = [], segs = [];
    (g.polys || []).forEach(p => p.pts.forEach((n, i) => segs.push([q(n), q(p.pts[(i + 1) % p.pts.length])])));
    (g.lines || []).forEach(l => segs.push([q(l[0]), q(l[1])]));
    for (const c of circ) for (let t = 0; t < 360; t += 6) segs.push([add(c.c, dirv(t), c.r), add(c.c, dirv(t + 6), c.r)]);
    const segDist = (p, a, b) => { const v = sub(b, a), t = Math.max(0, Math.min(1, ((p[0] - a[0]) * v[0] + (p[1] - a[1]) * v[1]) / (len(v) ** 2 || 1))); return len(sub(p, add(a, v, t))); };
    const cost = (x, y, w) => {
      let c = 0;
      for (const b of boxes) if (Math.abs(x - b[0]) < (w + b[2]) / 2 + 2 && Math.abs(y - b[1]) < 17) c += 10;
      for (const [a, b] of segs) for (const px of [x - w / 2 + 3, x, x + w / 2 - 3]) if (segDist([px, y], a, b) < 7) c += 1;
      if (x - w / 2 < 2 || x + w / 2 > W - 2 || y < 10 || y > H - 10) c += 20;
      return c;
    };
    const used = {};
    for (const h of g.arcs || []) {
      const c = q(h.o), a = q(h.from), b = q(h.to), r = len(sub(a, c));
      if (Math.abs(len(sub(b, c)) - r) > 0.6) err(`호의 끝점 ${h.from}, ${h.to} 가 같은 원 위에 있지 않음`);
      const a1 = dirOf(c, a); let d = dirOf(c, b) - a1; while (d >= 0) d -= 360; while (d < -360) d += 360;
      if (h.v !== undefined && Math.abs(-d - h.v) > 0.5) err(`호 ${h.from}${h.to} 지정 중심각 ${h.v}° 와 계산한 ${f1(-d)}° 가 다름`);
      if (h.color !== '') s += `<path d="M${f1(a[0])},${f1(a[1])} A${f1(r)},${f1(r)} 0 ${-d > 180 ? 1 : 0} 0 ${f1(b[0])},${f1(b[1])}" fill="none" stroke="${h.color || MARK}" stroke-width="3"/>`;
      if (h.text) { const w = tw(h.text), th = a1 + d / 2, p = add(c, dirv(th), r + 13 + Math.abs(Math.cos(th * D)) * w / 2); boxes.push([p[0], p[1], w]); s += txt(h.text, p[0], p[1], 15); }
    }
    const marks = (g.marks || []).slice().sort((a, b) => a.v - b.v);
    for (const m of marks) {
      const v = q(m.at), a = q(m.a), b = q(m.b), real = angAt(v, a, b), val = m.reflex ? 360 - real : real;
      if (m.v !== undefined && Math.abs(val - m.v) > 0.5) err(`각 ${m.at}(${m.a}-${m.b}) 지정 ${m.v}° 와 조건으로 계산한 ${f1(val)}° 가 다름`);
      const a1 = dirOf(v, a); let d = dirOf(v, b) - a1; while (d <= -180) d += 360; while (d > 180) d -= 360;
      if (m.reflex) d = d > 0 ? d - 360 : d + 360;
      const side = Math.min(len(sub(a, v)), len(sub(b, v)));
      if (Math.abs(val - 90) < 0.01 && m.show === undefined) {
        const z = Math.min(13, side * 0.3), u = add([0, 0], sub(a, v), z / len(sub(a, v))), w = add([0, 0], sub(b, v), z / len(sub(b, v)));
        s += `<polyline points="${[add(v, u), add(add(v, u), w), add(v, w)].map(p => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${MARK}" stroke-width="1.6"/>`; continue;
      }
      const n = used[m.at] = (used[m.at] || 0) + 1;
      let r = m.r || (val < 30 ? 34 : val < 50 ? 26 : 20) + (n - 1) * 7; r = Math.min(r, side * 0.55);
      const lab = m.show !== undefined ? m.show : f1(val) + '°';
      if (lab) { const fit = (tw(lab) / 2 + 2) / Math.sin(Math.min(80, val / 2) * D) * 0.8 - 18; r = Math.max(r, Math.min(fit, side * 0.82, 140)); }
      const A1 = a1 * D, A2 = (a1 + d) * D, p1 = [v[0] + r * Math.cos(A1), v[1] + r * Math.sin(A1)], p2 = [v[0] + r * Math.cos(A2), v[1] + r * Math.sin(A2)];
      s += `<path d="M${p1[0].toFixed(2)},${p1[1].toFixed(2)} A${r.toFixed(2)},${r.toFixed(2)} 0 ${Math.abs(d) > 180 ? 1 : 0} ${d >= 0 ? 1 : 0} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}" fill="none" stroke="${MARK}" stroke-width="2"/>`;
      const th0 = (a1 + d / 2) * D; boxes.push([v[0] + r * Math.cos(th0), v[1] + r * Math.sin(th0), 8]);
      const show = m.show !== undefined ? m.show : f1(val) + '°';
      if (show === '') continue;
      const w = tw(show), half = Math.min(80, Math.abs(d) / 2), need = Math.max(r + 14, (w / 2 + 2) / Math.sin(half * D) * 0.8);
      let best = null;
      for (let dist = Math.min(need, r + 42); dist <= r + 43; dist += 4) for (const off of [0, -0.18, 0.18, -0.3, 0.3]) {
        const th = (a1 + d / 2 + d * off) * D, x = v[0] + dist * Math.cos(th), y = v[1] + dist * Math.sin(th);
        let c = cost(x, y, w) + (dist - need) * 0.03 + Math.abs(off) * 2;
        for (const o of marks) if (o.at !== m.at && len(sub(q(o.at), [x, y])) < dist) c += 8;
        if (!best || c < best.c) best = { c, x, y };
      }
      boxes.push([best.x, best.y, w]); s += txt(show, best.x, best.y, 16);
    }
    for (const d of g.sides || []) {
      const a = q(d.a), b = q(d.b), L = len(sub(b, a)), nv = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], mid = add(a, sub(b, a), 0.5);
      const of = d.of || names, c = [of.reduce((t, n) => t + q(n)[0], 0) / of.length, of.reduce((t, n) => t + q(n)[1], 0) / of.length];
      const kk = (mid[0] - c[0]) * nv[0] + (mid[1] - c[1]) * nv[1] >= 0 ? 1 : -1, w = tw(d.text), p = add(mid, nv, kk * (d.arc ? 20 + w / 5 : 14 + w / 4));
      if (d.arc) { const m = add(mid, nv, kk * 2 * (20 + w / 5)); s += `<path d="M${f1(a[0])},${f1(a[1])} Q${f1(m[0])},${f1(m[1])} ${f1(b[0])},${f1(b[1])}" fill="none" stroke="#1c9aa8" stroke-width="1.3" stroke-dasharray="4 3"/><rect x="${f1(p[0] - w / 2 - 2)}" y="${f1(p[1] - 9)}" width="${f1(w + 4)}" height="18" fill="#fff"/>`; }
      if (d.box) s += `<rect x="${f1(p[0] - 18)}" y="${f1(p[1] - 13)}" width="36" height="26" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
      boxes.push([p[0], p[1], w]); s += txt(d.text, p[0], p[1], 15);
    }
    const cen = [names.reduce((t, n) => t + Q[n][0], 0) / names.length, names.reduce((t, n) => t + Q[n][1], 0) / names.length];
    for (const n of names) {
      if (n[0] === '_' || (g.hide || []).includes(n)) continue;
      const p = Q[n], base = dirOf(cen, p); let best = null;
      for (const t of [0, 30, -30, 60, -60, 100, -100, 150, 180]) for (const dist of [16, 22]) {
        const x = p[0] + dist * Math.cos((base + t) * D), y = p[1] + dist * Math.sin((base + t) * D);
        const c = cost(x, y, 16) * 2 + Math.abs(t) / 100 + (dist - 16) / 20; if (!best || c < best.c) best = { c, x, y };
      }
      boxes.push([best.x, best.y, 16]); s += txt(g.text && g.text[n] || n, best.x, best.y, 17);
    }
    for (const n of g.dots || []) s += `<circle cx="${f1(q(n)[0])}" cy="${f1(q(n)[1])}" r="3" fill="${INK}"/>`;
    if (g.cloud) { const c = q(g.cloud); for (const [dx, dy, r] of [[-20, 2, 20], [3, -10, 23], [22, 6, 18], [-2, 12, 20]]) s += `<circle cx="${f1(c[0] + dx)}" cy="${f1(c[1] + dy)}" r="${r}" fill="#d9ede8" stroke="#a3c4bd" stroke-width="2"/>`; }
    if (g.over) s += g.over(S, k);
    return s;
  }
  const mk = (at, a, b, x, more) => Object.assign({ at, a, b, v: x.v, show: x.show }, more || {});
  const KIND = {
    build: i => {
      if (!Array.isArray(i.steps)) err('steps 없음');
      const P = solve(i.steps);
      const marks = (i.marks || []).map(m => { if (m.v === undefined) err('marks 에는 v(각의 크기)가 있어야 함'); return Object.assign({}, m, { show: m.show !== undefined ? m.show : (m.v === 90 ? undefined : m.v + '°') }); });
      const extra = (i.circles || []).reduce((t, c) => { const o = P[c.o], p = P[c.p]; if (!o || !p) err('circles 의 점이 정해지지 않음'); const r = len(sub(p, o)); return t.concat([[o[0] - r, o[1] - r], [o[0] + r, o[1] + r]]); }, []);
      return Object.assign({}, i, { P, marks, extra: (i.extra || []).concat(extra) });
    },
    triangle: i => {
      let an, B = [0, 0], C = [100, 0], Av;
      if (i.sides) {
        const x = A(i.angle) || err('angle 없음'); range(x.v, 10, 170, '끼인각');
        const [p, qq] = i.sides.map(v => range(v, 0.1, 10000, '변'));
        Av = [0, 0]; B = add(Av, dirv(270 - x.v / 2), p); C = add(Av, dirv(270 + x.v / 2), qq);
        an = [x, { v: angAt(B, Av, C), show: '' }, { v: angAt(C, Av, B), show: '' }];
      } else {
        an = complete(i.angles, 180, '삼각형');
        Av = solve([{ seg: ['B', 'C'] }, { p: 'A', tri: ['B', 'C'], angles: [an[1].v, an[2].v] }]).A;
      }
      const nm = i.names || ['_a', '_b', '_c'], P = { [nm[0]]: Av, [nm[1]]: B, [nm[2]]: C };
      const marks = [mk(nm[0], nm[1], nm[2], an[0]), mk(nm[1], nm[2], nm[0], an[1]), mk(nm[2], nm[0], nm[1], an[2])].filter((m, j) => !(i.sides && j > 0));
      const lines = [];
      (i.exterior || []).forEach((e, j) => {
        const at = nm[e.vertex], from = nm[(e.vertex + (e.vertex === 2 ? 2 : 1)) % 3], other = nm[3 - e.vertex - nm.indexOf(from)], X = '_x' + j;
        P[X] = add(P[at], sub(P[at], P[from]), 55 / len(sub(P[at], P[from]))); lines.push([at, X]);
        const v = 180 - an[e.vertex].v; marks.push({ at, a: X, b: other, v, show: e.show !== undefined ? e.show : v + '°' });
      });
      const sides = i.sideText ? [{ a: nm[0], b: nm[1], text: i.sideText[0] }, { a: nm[0], b: nm[2], text: i.sideText[1] }] : [];
      return { P, polys: [{ pts: nm, fill: i.fill }], lines, marks, sides };
    },
    quad: i => {
      const an = complete(i.angles, 360, '사각형'), nm = i.names || ['_a', '_b', '_c', '_d'];
      const [a, b, c] = [an[0].v, an[1].v, an[2].v], B = [0, 0];
      let best = null;
      for (let w = 60; w <= 300; w += 5) for (let h = 40; h <= 200; h += 5) {
        const C = [w, 0], Av = add(B, dirv(b), h), da = b + 180 + a, den = Math.sin((180 - c - da) * D); if (Math.abs(den) < 0.02) continue;
        const Dv = inter(Av, add(Av, dirv(da)), C, add(C, dirv(180 - c)));
        const t = ((Dv[0] - Av[0]) * Math.cos(da * D) + (Dv[1] - Av[1]) * Math.sin(da * D)), u = ((Dv[0] - w) * Math.cos((180 - c) * D) + Dv[1] * Math.sin((180 - c) * D));
        if (t < 30 || u < 30) continue;
        const L = [h, w, u, t], xs = [0, w, Av[0], Dv[0]], ys = [0, Av[1], Dv[1]], ratio = (Math.max(...xs) - Math.min(...xs)) / (Math.max(...ys) - Math.min(...ys));
        const V = [Av, B, C, Dv], area = Math.abs(V.reduce((s, p, j) => s + p[0] * V[(j + 1) % 4][1] - V[(j + 1) % 4][0] * p[1], 0)) / 2;
        const sc = Math.min(...L) / Math.max(...L) + 16 * area / L.reduce((s, x) => s + x, 0) ** 2 - Math.abs(ratio - 1.5) * 0.2;
        if (!best || sc > best.sc) best = { sc, P: [Av, B, C, Dv] };
      }
      if (!best) err('이 각들로 볼록 사각형을 만들 수 없음');
      const P = {}; nm.forEach((n, j) => P[n] = best.P[j]);
      const marks = [mk(nm[0], nm[1], nm[3], an[0]), mk(nm[1], nm[0], nm[2], an[1]), mk(nm[2], nm[1], nm[3], an[2]), mk(nm[3], nm[0], nm[2], an[3])];
      const lines = [];
      if (i.exterior) { P._x = [P[nm[2]][0] + 60, 0]; lines.push([nm[2], '_x']); const v = 180 - c; marks.push({ at: nm[2], a: '_x', b: nm[3], v, show: i.exterior.show !== undefined ? i.exterior.show : v + '°' }); }
      return { P, polys: [{ pts: nm, fill: i.fill }], lines, marks };
    },
    rays: i => {
      const base = i.base || 'open', an = i.angles.slice(), total = base === 'line' ? 180 : base === 'round' ? 360 : null;
      const r = an.map(A); const miss = r.filter(x => !x).length, s = r.reduce((t, x) => t + (x ? x.v : 0), 0);
      if (miss > (total ? 1 : 0)) err('모르는 각이 너무 많음');
      if (miss) { r[r.findIndex(x => !x)] = { v: total - s, show: '' }; } else if (total && Math.abs(s - total) > 1e-6) err(`각의 합 ${s} ≠ ${total}`);
      r.forEach(x => range(x.v, 5, 355, '각'));
      const sum = r.reduce((t, x) => t + x.v, 0); if (sum > 360 + 1e-6) err('각의 합이 360° 를 넘음');
      const start = base === 'open' ? (i.start !== undefined ? i.start : sum > 180 ? 0 : (180 - sum) / 2 > 40 ? 20 : 0) : (i.start || 0);
      const nm = i.names || {}, o = nm.o || '_o', P = { [o]: [0, 0] }, rn = [], lines = [], polys = [], marks = [];
      const count = base === 'round' ? r.length : r.length + 1; let t = start;
      for (let j = 0; j < count; j++) { const n = (nm.rays || [])[j] || '_r' + j; rn.push(n); P[n] = dirv(t).map(v => v * 100); lines.push([o, n]); if (j < r.length) t += r[j].v; }
      let u = start;
      r.forEach((x, j) => {
        const a = rn[j], b = rn[(j + 1) % count];
        if (i.pieces) { P['_m' + j] = dirv(u + x.v / 2).map(v => v * 112); P['_e' + j] = dirv(u + x.v).map(v => v * 92); polys.push({ pts: [o, a, '_m' + j, '_e' + j], fill: ['초록', '파랑', '분홍', '노랑', '보라'][j % 5] }); }
        marks.push(mk(o, a, b, x, x.v > 180 + 1e-9 ? { reflex: true } : null)); u += x.v;
      });
      if (r.some(x => Math.abs(x.v - 180) < 1e-9)) marks.forEach(m => { if (Math.abs(m.v - 180) < 1e-9) err('180° 각은 표시할 수 없음'); });
      return { P, polys, lines: i.pieces ? (base === 'line' ? [[rn[0], rn[count - 1]]] : []) : lines, marks, extra: [[0, 0]] };
    },
    cross: i => {
      const a = range(i.angle, 10, 170, '교각'), P = { _o: [0, 0], _r: [100, 0], _l: [-100, 0], _u: dirv(a).map(v => v * 80), _d: dirv(a + 180).map(v => v * 80) };
      const vals = [a, 180 - a, a, 180 - a], pairs = [['_r', '_u'], ['_u', '_l'], ['_l', '_d'], ['_d', '_r']], show = i.show || ['auto', null, null, null];
      const marks = []; show.forEach((s, j) => { if (s !== null && s !== undefined) marks.push({ at: '_o', a: pairs[j][0], b: pairs[j][1], v: vals[j], show: s === 'auto' ? vals[j] + '°' : s }); });
      return { P, lines: [['_l', '_r'], ['_d', '_u']], marks };
    },
    protractor: i => {
      const a = range(i.angle, 1, 179, '각'), left = i.from === 'left', end = left ? 180 - a : a;
      const P = { _o: [0, 0], _b: [left ? -118 : 118, 0], _t: dirv(end).map(v => v * 122) };
      const under = (S, k) => {
        const o = S([0, 0]), R = 100 * k; let s = `<path d="M${f1(o[0] - R)},${f1(o[1])} A${f1(R)},${f1(R)} 0 0 1 ${f1(o[0] + R)},${f1(o[1])} Z" fill="#e7f5ff" fill-opacity="0.7" stroke="#4d94f0" stroke-width="1.5"/>`;
        for (let t = 0; t <= 180; t += 5) { const p = S(dirv(t).map(v => v * 100)), qq = S(dirv(t).map(v => v * (t % 10 ? 95 : 91))); s += `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(qq[0])}" y2="${f1(qq[1])}" stroke="#2f6fc4" stroke-width="1"/>`; }
        for (let t = 0; t <= 180; t += 30) { const p = S(dirv(t).map(v => v * 80)), qq = S(dirv(t).map(v => v * 64)); s += txt(t, p[0], p[1] - (t % 180 ? 0 : 7), 11) + txt(180 - t, qq[0], qq[1] - (t % 180 ? 0 : 7), 10); }
        return s;
      };
      const marks = i.show !== undefined && i.show !== null ? [{ at: '_o', a: '_b', b: '_t', v: a, show: i.show }] : [];
      return { P, under, lines: [['_o', '_b'], ['_o', '_t']], marks, extra: [[-122, 0], [122, 0], [0, 122]], H: 260, W: 440 };
    },
    setSquares: i => {
      const ok = [30, 45, 60]; const a = i.a, b = i.b;
      if (!ok.includes(a) || !ok.concat(90).includes(b)) err('삼각자의 각은 30, 45, 60(, 90) 만 됨');
      const tri = (x, base, dx, p) => ({ [p + '0']: [dx, 0], [p + '1']: [dx + base, 0], [p + '2']: [dx + base, base * Math.tan(x * D)] });
      if (i.mode === 'side') {
        const P = Object.assign(tri(90 - a, a === 30 ? 70 : a === 45 ? 100 : 110, 0, '_p'), tri(90 - b, b === 30 ? 70 : b === 45 ? 100 : 110, 140, '_q'));
        return { P, polys: [{ pts: ['_p0', '_p1', '_p2'], fill: '파랑' }, { pts: ['_q0', '_q1', '_q2'], fill: '노랑' }], marks: [{ at: '_p2', a: '_p0', b: '_p1', v: a, show: a + '°' }, { at: '_q2', a: '_q0', b: '_q1', v: b, show: b + '°' }, { at: '_p1', a: '_p0', b: '_p2', v: 90 }, { at: '_q1', a: '_q0', b: '_q2', v: 90 }] };
      }
      if (b === 90 || a === b) err('겹치기는 서로 다른 30, 45, 60 두 각');
      const hi = Math.max(a, b), lo = Math.min(a, b), big = tri(hi, hi === 60 ? 90 : 130, 0, '_p'), low = tri(lo, 150, 0, '_q');
      const P = Object.assign({}, big, low), show = i.show !== undefined ? i.show : '㉠';
      return { P, polys: [{ pts: ['_p0', '_p1', '_p2'], fill: '파랑' }, { pts: ['_q0', '_q1', '_q2'], fill: '초록' }],
        marks: [{ at: '_p2', a: '_p0', b: '_p1', v: 90 - hi, show: (90 - hi) + '°' }, { at: '_q2', a: '_q0', b: '_q1', v: 90 - lo, show: (90 - lo) + '°' }, { at: '_p0', a: '_q2', b: '_p2', v: hi - lo, show, r: 52 }, { at: '_p1', a: '_p0', b: '_p2', v: 90 }, { at: '_q1', a: '_q0', b: '_q2', v: 90 }] };
    },
  };
  const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  function one(i, W, H) { const f = KIND[i.kind] || err('알 수 없는 kind ' + i.kind), g = f(i); const w = i.w || g.W || W || 400, h = i.h || g.H || H || 240; return { w, h, body: paint(g, w, h) }; }
  return function (i) {
    if (!i || typeof i !== 'object') err('입력 없음');
    if (i.kind === 'group') {
      const cols = i.cols || Math.min(3, i.items.length), cw = i.cw || (cols > 2 ? 220 : 270), ch = i.ch || 200, rows = Math.ceil(i.items.length / cols);
      let s = '';
      i.items.forEach((it, j) => { const x = 8 + (j % cols) * cw, y = 8 + Math.floor(j / cols) * ch; s += `<g transform="translate(${x},${y})">${one(Object.assign({ w: cw, h: ch }, it)).body}${it.label ? txt(it.label, 16, 16, 17) : ''}</g>`; });
      return svg(cols * cw + 16, rows * ch + 16, s);
    }
    const r = one(i); return svg(r.w, r.h, r.body);
  };
})();
module.exports = { drawAngleExact: AX };
})(box,box.exports);const N=box.exports,base=module.exports.renderFigure;for(const k of Object.keys(N)){if(module.exports[k])delete N[k];}Object.assign(module.exports,N);module.exports.renderFigure=function(t,d){return N[t]?N[t](d):base(t,d)};})();
;FIGSTYLE.install(module);
;(function(){const base=module.exports.renderFigure;
const NEW_TOOLS_angle = (function(){
const AX = (function () {
  const INK = '#2e2f3e', MARK = '#e64980';
  const FILL = { '파랑': '#d0ebff', '노랑': '#fff3bf', '초록': '#d3f9d8', '분홍': '#ffe3ec', '보라': '#eddcff', '회색': '#e9ecef' };
  const D = Math.PI / 180;
  const err = m => { throw new Error('drawAngleExact: ' + m); };
  const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k];
  const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
  const len = v => Math.hypot(v[0], v[1]);
  const dirv = a => [Math.cos(a * D), Math.sin(a * D)];
  const dirOf = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / D;
  const angAt = (v, a, b) => { const x = sub(a, v), y = sub(b, v); return Math.acos(Math.max(-1, Math.min(1, (x[0] * y[0] + x[1] * y[1]) / len(x) / len(y)))) / D; };
  const num = (x, what) => { if (typeof x !== 'number' || !isFinite(x)) err(what + ' 이(가) 수가 아님'); return x; };
  const range = (x, lo, hi, what) => { num(x, what); if (!(x >= lo && x <= hi)) err(`${what} ${x} 는 ${lo}~${hi} 범위를 벗어남`); return x; };
  function A(a) {
    if (a === null || a === undefined) return null;
    if (typeof a === 'number') return { v: a, show: a === 90 ? undefined : a + '°' };
    const v = num(a.v, '각'); return { v, show: a.show !== undefined ? a.show : (v === 90 ? undefined : v + '°') };
  }
  function complete(list, total, what) {
    const r = list.map(A), miss = r.map((x, i) => x ? -1 : i).filter(i => i >= 0);
    if (r.length !== total / 180 + 2) err(what + ' 각의 수가 틀림');
    if (miss.length > 1) err(what + ' 모르는 각이 둘 이상');
    const s = r.reduce((t, x) => t + (x ? x.v : 0), 0);
    if (miss.length) { const v = total - s; r[miss[0]] = { v, show: '' }; } else if (Math.abs(s - total) > 1e-6) err(`${what} 각의 합 ${s} ≠ ${total}`);
    r.forEach(x => range(x.v, 5, total === 180 ? 170 : 175, what + ' 각'));
    return r;
  }
  function inter(p, q, r, s) {
    const a = sub(q, p), b = sub(s, r), c = a[0] * b[1] - a[1] * b[0]; if (Math.abs(c) < 1e-9) err('두 직선이 평행하여 만나지 않음');
    return add(p, a, ((r[0] - p[0]) * b[1] - (r[1] - p[1]) * b[0]) / c);
  }
  function solve(steps) {
    const P = {}; const g = n => P[n] || err('정해지지 않은 점 ' + n);
    for (const s of steps) {
      if (s.seg) { const a = P[s.seg[0]] || [0, 0]; P[s.seg[0]] = a; P[s.seg[1]] = add(a, dirv(s.dir || 0), s.len || 100); continue; }
      if (!s.p) err('step 에 p 없음');
      if (s.tri) {
        const a = g(s.tri[0]), b = g(s.tri[1]), x = range(s.angles[0], 1, 178, '밑각'), y = range(s.angles[1], 1, 178, '밑각'); if (x + y >= 179) err(`밑각의 합 ${x + y} 로는 삼각형이 안 됨`);
        const k = s.side === 'right' ? -1 : 1, L = len(sub(b, a)) * Math.sin(y * D) / Math.sin((x + y) * D);
        P[s.p] = add(a, dirv(dirOf(a, b) + k * x), L);
      } else if (s.at) {
        const o = g(s.at), L = (s.lenOf ? len(sub(g(s.lenOf[1]), g(s.lenOf[0]))) : (s.len || 100)) * (s.times || 1);
        P[s.p] = add(o, dirv(dirOf(o, g(s.from)) + num(s.turn, 'turn')), L);
      } else if (s.cross) P[s.p] = inter(g(s.cross[0][0]), g(s.cross[0][1]), g(s.cross[1][0]), g(s.cross[1][1]));
      else if (s.extend) { const a = g(s.extend[0]), b = g(s.extend[1]); P[s.p] = add(b, sub(b, a), s.times || 0.5); }
      else if (s.reflect) {
        const q = g(s.reflect), a = g(s.over[0]), v = sub(g(s.over[1]), a), t = ((q[0] - a[0]) * v[0] + (q[1] - a[1]) * v[1]) / (len(v) ** 2), f = add(a, v, t);
        P[s.p] = add(f, sub(f, q));
      } else err('알 수 없는 step ' + JSON.stringify(s));
    }
    return P;
  }
  const f1 = x => (Math.round(x * 10) / 10);
  const txt = (t, x, y, s) => FIGSTYLE.text(String(t), f1(x), f1(y), { fontSize: s || 17 });
  const tw = t => [...String(t)].reduce((s, c) => s + (/[0-9]/.test(c) ? 8.5 : c === '°' ? 7 : 15), 0);
  function paint(g, W, H) {
    const P = g.P, names = Object.keys(P).filter(n => !(g.hide || []).includes(n)), xs = names.map(n => P[n][0]).concat((g.extra || []).map(p => p[0])), ys = names.map(n => P[n][1]).concat((g.extra || []).map(p => p[1]));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min((W - 90) / Math.max(1e-6, x1 - x0), (H - 70) / Math.max(1e-6, y1 - y0));
    const ox = (W - (x1 - x0) * k) / 2 - x0 * k, oy = (H - (y1 - y0) * k) / 2 + y1 * k;
    const S = p => [ox + p[0] * k, oy - p[1] * k], Q = {}; Object.keys(P).forEach(n => Q[n] = S(P[n]));
    const q = n => Q[n] || err('정해지지 않은 점 ' + n);
    let s = g.under ? g.under(S, k) : '';
    for (const p of g.polys || []) s += `<polygon points="${p.pts.map(n => q(n).map(f1).join(',')).join(' ')}" fill="${FILL[p.fill] || p.fill || 'none'}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"${p.dashed ? ' stroke-dasharray="5 4"' : ''}/>`;
    for (const l of g.lines || []) { const a = q(l[0]), b = q(l[1]); s += `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"${l[2] === 'dashed' ? ' stroke-dasharray="5 4"' : ''}/>`; }
    for (const [a, b, n] of g.ticks || []) {
      const p = q(a), r = q(b), L = len(sub(r, p)), u = [(r[0] - p[0]) / L, (r[1] - p[1]) / L];
      for (let i = 0; i < n; i++) { const m = add(add(p, sub(r, p), 0.5), u, i * 5 - (n - 1) * 2.5); s += `<line x1="${f1(m[0] - u[1] * 6)}" y1="${f1(m[1] + u[0] * 6)}" x2="${f1(m[0] + u[1] * 6)}" y2="${f1(m[1] - u[0] * 6)}" stroke="${INK}" stroke-width="1.6"/>`; }
    }
    const boxes = [], segs = [];
    (g.polys || []).forEach(p => p.pts.forEach((n, i) => segs.push([q(n), q(p.pts[(i + 1) % p.pts.length])])));
    (g.lines || []).forEach(l => segs.push([q(l[0]), q(l[1])]));
    const segDist = (p, a, b) => { const v = sub(b, a), t = Math.max(0, Math.min(1, ((p[0] - a[0]) * v[0] + (p[1] - a[1]) * v[1]) / (len(v) ** 2 || 1))); return len(sub(p, add(a, v, t))); };
    const cost = (x, y, w) => {
      let c = 0;
      for (const b of boxes) if (Math.abs(x - b[0]) < (w + b[2]) / 2 + 2 && Math.abs(y - b[1]) < 17) c += 10;
      for (const [a, b] of segs) for (const px of [x - w / 2 + 3, x, x + w / 2 - 3]) if (segDist([px, y], a, b) < 7) c += 1;
      if (x - w / 2 < 2 || x + w / 2 > W - 2 || y < 10 || y > H - 10) c += 20;
      return c;
    };
    const used = {};
    const marks = (g.marks || []).slice().sort((a, b) => a.v - b.v);
    for (const m of marks) {
      const v = q(m.at), a = q(m.a), b = q(m.b), real = angAt(v, a, b), val = m.reflex ? 360 - real : real;
      if (m.v !== undefined && Math.abs(val - m.v) > 0.5) err(`각 ${m.at}(${m.a}-${m.b}) 지정 ${m.v}° 와 조건으로 계산한 ${f1(val)}° 가 다름`);
      const a1 = dirOf(v, a); let d = dirOf(v, b) - a1; while (d <= -180) d += 360; while (d > 180) d -= 360;
      if (m.reflex) d = d > 0 ? d - 360 : d + 360;
      const side = Math.min(len(sub(a, v)), len(sub(b, v)));
      if (Math.abs(val - 90) < 0.01 && m.show === undefined) {
        const z = Math.min(13, side * 0.3), u = add([0, 0], sub(a, v), z / len(sub(a, v))), w = add([0, 0], sub(b, v), z / len(sub(b, v)));
        s += `<polyline points="${[add(v, u), add(add(v, u), w), add(v, w)].map(p => p.map(f1).join(',')).join(' ')}" fill="none" stroke="${MARK}" stroke-width="1.6"/>`; continue;
      }
      const n = used[m.at] = (used[m.at] || 0) + 1;
      let r = m.r || (val < 30 ? 34 : val < 50 ? 26 : 20) + (n - 1) * 7; r = Math.min(r, side * 0.55);
      const lab = m.show !== undefined ? m.show : f1(val) + '°';
      if (lab) { const fit = (tw(lab) / 2 + 2) / Math.sin(Math.min(80, val / 2) * D) * 0.8 - 18; r = Math.max(r, Math.min(fit, side * 0.82, 140)); }
      const A1 = a1 * D, A2 = (a1 + d) * D, p1 = [v[0] + r * Math.cos(A1), v[1] + r * Math.sin(A1)], p2 = [v[0] + r * Math.cos(A2), v[1] + r * Math.sin(A2)];
      s += `<path d="M${p1[0].toFixed(2)},${p1[1].toFixed(2)} A${r.toFixed(2)},${r.toFixed(2)} 0 ${Math.abs(d) > 180 ? 1 : 0} ${d >= 0 ? 1 : 0} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}" fill="none" stroke="${MARK}" stroke-width="2"/>`;
      const th0 = (a1 + d / 2) * D; boxes.push([v[0] + r * Math.cos(th0), v[1] + r * Math.sin(th0), 8]);
      const show = m.show !== undefined ? m.show : f1(val) + '°';
      if (show === '') continue;
      const w = tw(show), half = Math.min(80, Math.abs(d) / 2), need = Math.max(r + 14, (w / 2 + 2) / Math.sin(half * D) * 0.8);
      let best = null;
      for (let dist = Math.min(need, r + 42); dist <= r + 43; dist += 4) for (const off of [0, -0.18, 0.18, -0.3, 0.3]) {
        const th = (a1 + d / 2 + d * off) * D, x = v[0] + dist * Math.cos(th), y = v[1] + dist * Math.sin(th);
        let c = cost(x, y, w) + (dist - need) * 0.03 + Math.abs(off) * 2;
        for (const o of marks) if (o.at !== m.at && len(sub(q(o.at), [x, y])) < dist) c += 8;
        if (!best || c < best.c) best = { c, x, y };
      }
      boxes.push([best.x, best.y, w]); s += txt(show, best.x, best.y, 16);
    }
    for (const d of g.sides || []) {
      const a = q(d.a), b = q(d.b), L = len(sub(b, a)), nv = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L], mid = add(a, sub(b, a), 0.5);
      const of = d.of || names, c = [of.reduce((t, n) => t + q(n)[0], 0) / of.length, of.reduce((t, n) => t + q(n)[1], 0) / of.length];
      const kk = (mid[0] - c[0]) * nv[0] + (mid[1] - c[1]) * nv[1] >= 0 ? 1 : -1, w = tw(d.text), p = add(mid, nv, kk * (d.arc ? 20 + w / 5 : 14 + w / 4));
      if (d.arc) { const m = add(mid, nv, kk * 2 * (20 + w / 5)); s += `<path d="M${f1(a[0])},${f1(a[1])} Q${f1(m[0])},${f1(m[1])} ${f1(b[0])},${f1(b[1])}" fill="none" stroke="#1c9aa8" stroke-width="1.3" stroke-dasharray="4 3"/><rect x="${f1(p[0] - w / 2 - 2)}" y="${f1(p[1] - 9)}" width="${f1(w + 4)}" height="18" fill="#fff"/>`; }
      if (d.box) s += `<rect x="${f1(p[0] - 18)}" y="${f1(p[1] - 13)}" width="36" height="26" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
      boxes.push([p[0], p[1], w]); s += txt(d.text, p[0], p[1], 15);
    }
    const cen = [names.reduce((t, n) => t + Q[n][0], 0) / names.length, names.reduce((t, n) => t + Q[n][1], 0) / names.length];
    for (const n of names) {
      if (n[0] === '_' || (g.hide || []).includes(n)) continue;
      const p = Q[n], base = dirOf(cen, p); let best = null;
      for (const t of [0, 30, -30, 60, -60, 100, -100, 150, 180]) for (const dist of [16, 22]) {
        const x = p[0] + dist * Math.cos((base + t) * D), y = p[1] + dist * Math.sin((base + t) * D);
        const c = cost(x, y, 16) * 2 + Math.abs(t) / 100 + (dist - 16) / 20; if (!best || c < best.c) best = { c, x, y };
      }
      boxes.push([best.x, best.y, 16]); s += txt(g.text && g.text[n] || n, best.x, best.y, 17);
    }
    for (const n of g.dots || []) s += `<circle cx="${f1(q(n)[0])}" cy="${f1(q(n)[1])}" r="3" fill="${INK}"/>`;
    if (g.cloud) { const c = q(g.cloud); for (const [dx, dy, r] of [[-20, 2, 20], [3, -10, 23], [22, 6, 18], [-2, 12, 20]]) s += `<circle cx="${f1(c[0] + dx)}" cy="${f1(c[1] + dy)}" r="${r}" fill="#d9ede8" stroke="#a3c4bd" stroke-width="2"/>`; }
    if (g.over) s += g.over(S, k);
    return s;
  }
  const mk = (at, a, b, x, more) => Object.assign({ at, a, b, v: x.v, show: x.show }, more || {});
  const KIND = {
    build: i => {
      if (!Array.isArray(i.steps)) err('steps 없음');
      const P = solve(i.steps);
      const marks = (i.marks || []).map(m => { if (m.v === undefined) err('marks 에는 v(각의 크기)가 있어야 함'); return Object.assign({}, m, { show: m.show !== undefined ? m.show : (m.v === 90 ? undefined : m.v + '°') }); });
      return Object.assign({}, i, { P, marks });
    },
    triangle: i => {
      let an, B = [0, 0], C = [100, 0], Av;
      if (i.sides) {
        const x = A(i.angle) || err('angle 없음'); range(x.v, 10, 170, '끼인각');
        const [p, qq] = i.sides.map(v => range(v, 0.1, 10000, '변'));
        Av = [0, 0]; B = add(Av, dirv(270 - x.v / 2), p); C = add(Av, dirv(270 + x.v / 2), qq);
        an = [x, { v: angAt(B, Av, C), show: '' }, { v: angAt(C, Av, B), show: '' }];
      } else {
        an = complete(i.angles, 180, '삼각형');
        Av = solve([{ seg: ['B', 'C'] }, { p: 'A', tri: ['B', 'C'], angles: [an[1].v, an[2].v] }]).A;
      }
      const nm = i.names || ['_a', '_b', '_c'], P = { [nm[0]]: Av, [nm[1]]: B, [nm[2]]: C };
      const marks = [mk(nm[0], nm[1], nm[2], an[0]), mk(nm[1], nm[2], nm[0], an[1]), mk(nm[2], nm[0], nm[1], an[2])].filter((m, j) => !(i.sides && j > 0));
      const lines = [];
      (i.exterior || []).forEach((e, j) => {
        const at = nm[e.vertex], from = nm[(e.vertex + (e.vertex === 2 ? 2 : 1)) % 3], other = nm[3 - e.vertex - nm.indexOf(from)], X = '_x' + j;
        P[X] = add(P[at], sub(P[at], P[from]), 55 / len(sub(P[at], P[from]))); lines.push([at, X]);
        const v = 180 - an[e.vertex].v; marks.push({ at, a: X, b: other, v, show: e.show !== undefined ? e.show : v + '°' });
      });
      const sides = i.sideText ? [{ a: nm[0], b: nm[1], text: i.sideText[0] }, { a: nm[0], b: nm[2], text: i.sideText[1] }] : [];
      return { P, polys: [{ pts: nm, fill: i.fill }], lines, marks, sides };
    },
    quad: i => {
      const an = complete(i.angles, 360, '사각형'), nm = i.names || ['_a', '_b', '_c', '_d'];
      const [a, b, c] = [an[0].v, an[1].v, an[2].v], B = [0, 0];
      let best = null;
      for (let w = 60; w <= 300; w += 5) for (let h = 40; h <= 200; h += 5) {
        const C = [w, 0], Av = add(B, dirv(b), h), da = b + 180 + a, den = Math.sin((180 - c - da) * D); if (Math.abs(den) < 0.02) continue;
        const Dv = inter(Av, add(Av, dirv(da)), C, add(C, dirv(180 - c)));
        const t = ((Dv[0] - Av[0]) * Math.cos(da * D) + (Dv[1] - Av[1]) * Math.sin(da * D)), u = ((Dv[0] - w) * Math.cos((180 - c) * D) + Dv[1] * Math.sin((180 - c) * D));
        if (t < 30 || u < 30) continue;
        const L = [h, w, u, t], xs = [0, w, Av[0], Dv[0]], ys = [0, Av[1], Dv[1]], ratio = (Math.max(...xs) - Math.min(...xs)) / (Math.max(...ys) - Math.min(...ys));
        const V = [Av, B, C, Dv], area = Math.abs(V.reduce((s, p, j) => s + p[0] * V[(j + 1) % 4][1] - V[(j + 1) % 4][0] * p[1], 0)) / 2;
        const sc = Math.min(...L) / Math.max(...L) + 16 * area / L.reduce((s, x) => s + x, 0) ** 2 - Math.abs(ratio - 1.5) * 0.2;
        if (!best || sc > best.sc) best = { sc, P: [Av, B, C, Dv] };
      }
      if (!best) err('이 각들로 볼록 사각형을 만들 수 없음');
      const P = {}; nm.forEach((n, j) => P[n] = best.P[j]);
      const marks = [mk(nm[0], nm[1], nm[3], an[0]), mk(nm[1], nm[0], nm[2], an[1]), mk(nm[2], nm[1], nm[3], an[2]), mk(nm[3], nm[0], nm[2], an[3])];
      const lines = [];
      if (i.exterior) { P._x = [P[nm[2]][0] + 60, 0]; lines.push([nm[2], '_x']); const v = 180 - c; marks.push({ at: nm[2], a: '_x', b: nm[3], v, show: i.exterior.show !== undefined ? i.exterior.show : v + '°' }); }
      return { P, polys: [{ pts: nm, fill: i.fill }], lines, marks };
    },
    rays: i => {
      const base = i.base || 'open', an = i.angles.slice(), total = base === 'line' ? 180 : base === 'round' ? 360 : null;
      const r = an.map(A); const miss = r.filter(x => !x).length, s = r.reduce((t, x) => t + (x ? x.v : 0), 0);
      if (miss > (total ? 1 : 0)) err('모르는 각이 너무 많음');
      if (miss) { r[r.findIndex(x => !x)] = { v: total - s, show: '' }; } else if (total && Math.abs(s - total) > 1e-6) err(`각의 합 ${s} ≠ ${total}`);
      r.forEach(x => range(x.v, 5, 355, '각'));
      const sum = r.reduce((t, x) => t + x.v, 0); if (sum > 360 + 1e-6) err('각의 합이 360° 를 넘음');
      const start = base === 'open' ? (i.start !== undefined ? i.start : sum > 180 ? 0 : (180 - sum) / 2 > 40 ? 20 : 0) : (i.start || 0);
      const nm = i.names || {}, o = nm.o || '_o', P = { [o]: [0, 0] }, rn = [], lines = [], polys = [], marks = [];
      const count = base === 'round' ? r.length : r.length + 1; let t = start;
      for (let j = 0; j < count; j++) { const n = (nm.rays || [])[j] || '_r' + j; rn.push(n); P[n] = dirv(t).map(v => v * 100); lines.push([o, n]); if (j < r.length) t += r[j].v; }
      let u = start;
      r.forEach((x, j) => {
        const a = rn[j], b = rn[(j + 1) % count];
        if (i.pieces) { P['_m' + j] = dirv(u + x.v / 2).map(v => v * 112); P['_e' + j] = dirv(u + x.v).map(v => v * 92); polys.push({ pts: [o, a, '_m' + j, '_e' + j], fill: ['초록', '파랑', '분홍', '노랑', '보라'][j % 5] }); }
        marks.push(mk(o, a, b, x, x.v > 180 + 1e-9 ? { reflex: true } : null)); u += x.v;
      });
      if (r.some(x => Math.abs(x.v - 180) < 1e-9)) marks.forEach(m => { if (Math.abs(m.v - 180) < 1e-9) err('180° 각은 표시할 수 없음'); });
      return { P, polys, lines: i.pieces ? (base === 'line' ? [[rn[0], rn[count - 1]]] : []) : lines, marks, extra: [[0, 0]] };
    },
    cross: i => {
      const a = range(i.angle, 10, 170, '교각'), P = { _o: [0, 0], _r: [100, 0], _l: [-100, 0], _u: dirv(a).map(v => v * 80), _d: dirv(a + 180).map(v => v * 80) };
      const vals = [a, 180 - a, a, 180 - a], pairs = [['_r', '_u'], ['_u', '_l'], ['_l', '_d'], ['_d', '_r']], show = i.show || ['auto', null, null, null];
      const marks = []; show.forEach((s, j) => { if (s !== null && s !== undefined) marks.push({ at: '_o', a: pairs[j][0], b: pairs[j][1], v: vals[j], show: s === 'auto' ? vals[j] + '°' : s }); });
      return { P, lines: [['_l', '_r'], ['_d', '_u']], marks };
    },
    protractor: i => {
      const a = range(i.angle, 1, 179, '각'), left = i.from === 'left', end = left ? 180 - a : a;
      const P = { _o: [0, 0], _b: [left ? -118 : 118, 0], _t: dirv(end).map(v => v * 122) };
      const under = (S, k) => {
        const o = S([0, 0]), R = 100 * k; let s = `<path d="M${f1(o[0] - R)},${f1(o[1])} A${f1(R)},${f1(R)} 0 0 1 ${f1(o[0] + R)},${f1(o[1])} Z" fill="#e7f5ff" fill-opacity="0.7" stroke="#4d94f0" stroke-width="1.5"/>`;
        for (let t = 0; t <= 180; t += 5) { const p = S(dirv(t).map(v => v * 100)), qq = S(dirv(t).map(v => v * (t % 10 ? 95 : 91))); s += `<line x1="${f1(p[0])}" y1="${f1(p[1])}" x2="${f1(qq[0])}" y2="${f1(qq[1])}" stroke="#2f6fc4" stroke-width="1"/>`; }
        for (let t = 0; t <= 180; t += 30) { const p = S(dirv(t).map(v => v * 80)), qq = S(dirv(t).map(v => v * 64)); s += txt(t, p[0], p[1] - (t % 180 ? 0 : 7), 11) + txt(180 - t, qq[0], qq[1] - (t % 180 ? 0 : 7), 10); }
        return s;
      };
      const marks = i.show !== undefined && i.show !== null ? [{ at: '_o', a: '_b', b: '_t', v: a, show: i.show }] : [];
      return { P, under, lines: [['_o', '_b'], ['_o', '_t']], marks, extra: [[-122, 0], [122, 0], [0, 122]], H: 260, W: 440 };
    },
    setSquares: i => {
      const ok = [30, 45, 60]; const a = i.a, b = i.b;
      if (!ok.includes(a) || !ok.concat(90).includes(b)) err('삼각자의 각은 30, 45, 60(, 90) 만 됨');
      const tri = (x, base, dx, p) => ({ [p + '0']: [dx, 0], [p + '1']: [dx + base, 0], [p + '2']: [dx + base, base * Math.tan(x * D)] });
      if (i.mode === 'side') {
        const P = Object.assign(tri(90 - a, a === 30 ? 70 : a === 45 ? 100 : 110, 0, '_p'), tri(90 - b, b === 30 ? 70 : b === 45 ? 100 : 110, 140, '_q'));
        return { P, polys: [{ pts: ['_p0', '_p1', '_p2'], fill: '파랑' }, { pts: ['_q0', '_q1', '_q2'], fill: '노랑' }], marks: [{ at: '_p2', a: '_p0', b: '_p1', v: a, show: a + '°' }, { at: '_q2', a: '_q0', b: '_q1', v: b, show: b + '°' }, { at: '_p1', a: '_p0', b: '_p2', v: 90 }, { at: '_q1', a: '_q0', b: '_q2', v: 90 }] };
      }
      if (b === 90 || a === b) err('겹치기는 서로 다른 30, 45, 60 두 각');
      const hi = Math.max(a, b), lo = Math.min(a, b), big = tri(hi, hi === 60 ? 90 : 130, 0, '_p'), low = tri(lo, 150, 0, '_q');
      const P = Object.assign({}, big, low), show = i.show !== undefined ? i.show : '㉠';
      return { P, polys: [{ pts: ['_p0', '_p1', '_p2'], fill: '파랑' }, { pts: ['_q0', '_q1', '_q2'], fill: '초록' }],
        marks: [{ at: '_p2', a: '_p0', b: '_p1', v: 90 - hi, show: (90 - hi) + '°' }, { at: '_q2', a: '_q0', b: '_q1', v: 90 - lo, show: (90 - lo) + '°' }, { at: '_p0', a: '_q2', b: '_p2', v: hi - lo, show, r: 52 }, { at: '_p1', a: '_p0', b: '_p2', v: 90 }, { at: '_q1', a: '_q0', b: '_q2', v: 90 }] };
    },
  };
  const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#ffffff"/>${body}</svg>`;
  function one(i, W, H) { const f = KIND[i.kind] || err('알 수 없는 kind ' + i.kind), g = f(i); const w = i.w || g.W || W || 400, h = i.h || g.H || H || 240; return { w, h, body: paint(g, w, h) }; }
  return function (i) {
    if (!i || typeof i !== 'object') err('입력 없음');
    if (i.kind === 'group') {
      const cols = i.cols || Math.min(3, i.items.length), cw = i.cw || (cols > 2 ? 220 : 270), ch = i.ch || 200, rows = Math.ceil(i.items.length / cols);
      let s = '';
      i.items.forEach((it, j) => { const x = 8 + (j % cols) * cw, y = 8 + Math.floor(j / cols) * ch; s += `<g transform="translate(${x},${y})">${one(Object.assign({ w: cw, h: ch }, it)).body}${it.label ? txt(it.label, 16, 16, 17) : ''}</g>`; });
      return svg(cols * cw + 16, rows * ch + 16, s);
    }
    const r = one(i); return svg(r.w, r.h, r.body);
  };
})();
return {drawAngleExact: AX};
})();
module.exports.renderFigure=function(t,d){return NEW_TOOLS_angle[t]?NEW_TOOLS_angle[t](d):base(t,d)};})();
;(window.FIGS=window.FIGS||{})['m2_quad']=module.exports.renderFigure;})();
