// ---- add_61
if(!CALLS['add_61']){CALLS['add_61']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

/* 초6 1학기(6-1) 수학 QR 자동채점 동적 문제 생성기 통합 번들 (총 396문항) */
(function (root, _savedModule) {
  'use strict';
  // Isolate inner UMD scripts so they register on root without overwriting outer module.exports
  (function (module, exports, require) {

  // 1. Picture_Tool Core
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function n(v, digits) {
    const d = digits == null ? 2 : digits;
    const num = Number(v);
    if (!Number.isFinite(num)) throw new Error('PT: Non-finite numeric value: ' + v);
    return Number(num.toFixed(d));
  }

  function attrs(obj) {
    if (!obj) return '';
    return Object.entries(obj)
      .filter(([, v]) => v !== undefined && v !== null)
      .map(([k, v]) => ` ${k}="${esc(v)}"`)
      .join('');
  }

  const FONT_MAIN = "'Noto Sans CJK KR', 'Noto Sans KR', 'Malgun Gothic', sans-serif";

  const PT = {
    FONT_MAIN,
    esc,
    n,

    svg(w, h, body, opts) {
      const o = opts || {};
      const vb = o.viewBox || `0 0 ${n(w)} ${n(h)}`;
      const bg = o.bg ? `<rect x="0" y="0" width="${n(w)}" height="${n(h)}" fill="${esc(o.bg)}"/>` : '';
      const defs = o.defs ? `<defs>${o.defs}</defs>` : '';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}" height="${n(h)}" viewBox="${vb}" style="font-family:${FONT_MAIN};">${defs}${bg}${body}</svg>`;
    },

    line(x1, y1, x2, y2, opts) {
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.8, 'stroke-linecap': 'round' }, opts);
      return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"${attrs(o)}/>`;
    },

    dashedLine(x1, y1, x2, y2, opts) {
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '5,4', 'stroke-linecap': 'round' }, opts);
      return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}"${attrs(o)}/>`;
    },

    rect(x, y, w, h, opts) {
      const o = Object.assign({ fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }, opts);
      return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${attrs(o)}/>`;
    },

    circle(cx, cy, r, opts) {
      const o = Object.assign({ fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }, opts);
      return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}"${attrs(o)}/>`;
    },

    ellipse(cx, cy, rx, ry, opts) {
      const o = Object.assign({ fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }, opts);
      return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}"${attrs(o)}/>`;
    },

    dot(cx, cy, r, fill) {
      return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r == null ? 3.5 : r)}" fill="${esc(fill || '#111111')}"/>`;
    },

    polygon(pts, opts) {
      const o = Object.assign({ fill: 'none', stroke: '#111111', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, opts);
      const pStr = pts.map(p => `${n(p[0])},${n(p[1])}`).join(' ');
      return `<polygon points="${pStr}"${attrs(o)}/>`;
    },

    polyline(pts, opts) {
      const o = Object.assign({ fill: 'none', stroke: '#111111', 'stroke-width': 1.8, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, opts);
      const pStr = pts.map(p => `${n(p[0])},${n(p[1])}`).join(' ');
      return `<polyline points="${pStr}"${attrs(o)}/>`;
    },

    path(d, opts) {
      const o = Object.assign({ fill: 'none', stroke: '#111111', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, opts);
      return `<path d="${d}"${attrs(o)}/>`;
    },

    text(x, y, str, opts) {
      const o = Object.assign({
        fill: '#111111',
        'font-size': 15,
        'font-weight': 'normal',
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-family': FONT_MAIN,
      }, opts);
      return `<text x="${n(x)}" y="${n(y)}"${attrs(o)}>${esc(str)}</text>`;
    },

    // WeasyPrint-safe dual-layer halo text (NO paint-order!)
    haloText(x, y, str, opts) {
      const o = Object.assign({
        fill: '#111111',
        haloColor: '#ffffff',
        haloWidth: 4.5,
        'font-size': 15,
        'font-weight': '600',
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        'font-family': FONT_MAIN,
      }, opts);
      const haloColor = o.haloColor;
      const haloWidth = o.haloWidth;
      const fill = o.fill;
      const base = Object.assign({}, o);
      delete base.haloColor;
      delete base.haloWidth;
      delete base.fill;
      const back = Object.assign({}, base, {
        fill: 'none',
        stroke: haloColor,
        'stroke-width': haloWidth,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
      });
      const front = Object.assign({}, base, { fill });
      return `<text x="${n(x)}" y="${n(y)}"${attrs(back)}>${esc(str)}</text><text x="${n(x)}" y="${n(y)}"${attrs(front)}>${esc(str)}</text>`;
    },

    arrow(x1, y1, x2, y2, opts) {
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.6, headLen: 7.5, headAngle: 26 }, opts);
      const headLen = o.headLen;
      const headAngle = o.headAngle;
      const stroke = o.stroke;
      const sw = o['stroke-width'];
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const a1 = ang + Math.PI - (headAngle * Math.PI) / 180;
      const a2 = ang + Math.PI + (headAngle * Math.PI) / 180;
      const hx1 = x2 + headLen * Math.cos(a1);
      const hy1 = y2 + headLen * Math.sin(a1);
      const hx2 = x2 + headLen * Math.cos(a2);
      const hy2 = y2 + headLen * Math.sin(a2);
      return (
        PT.line(x1, y1, x2, y2, { stroke, 'stroke-width': sw }) +
        `<polygon points="${n(x2)},${n(y2)} ${n(hx1)},${n(hy1)} ${n(hx2)},${n(hy2)}" fill="${esc(stroke)}"/>`
      );
    },

    curvedArrow(x1, y1, cx, cy, x2, y2, opts) {
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.5, headLen: 7, headAngle: 26 }, opts);
      const ang = Math.atan2(y2 - cy, x2 - cx);
      const a1 = ang + Math.PI - (o.headAngle * Math.PI) / 180;
      const a2 = ang + Math.PI + (o.headAngle * Math.PI) / 180;
      const hx1 = x2 + o.headLen * Math.cos(a1);
      const hy1 = y2 + o.headLen * Math.sin(a1);
      const hx2 = x2 + o.headLen * Math.cos(a2);
      const hy2 = y2 + o.headLen * Math.sin(a2);
      return (
        PT.path(`M ${n(x1)} ${n(y1)} Q ${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)}`, { stroke: o.stroke, 'stroke-width': o['stroke-width'] }) +
        `<polygon points="${n(x2)},${n(y2)} ${n(hx1)},${n(hy1)} ${n(hx2)},${n(hy2)}" fill="${esc(o.stroke)}"/>`
      );
    },

    dimArc(x1, y1, x2, y2, label, opts) {
      const o = Object.assign({
        bulge: 18,
        stroke: '#333333',
        'stroke-width': 1.2,
        'stroke-dasharray': '4,3',
        fontSize: 14,
        labelOffset: 0,
        blankBox: false,
        blankUnit: '',
      }, opts);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const cx = mx + nx * o.bulge * 2;
      const cy = my + ny * o.bulge * 2;
      const lx = mx + nx * (o.bulge + o.labelOffset);
      const ly = my + ny * (o.bulge + o.labelOffset);
      const d = `M ${n(x1)} ${n(y1)} Q ${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)}`;
      let out = PT.path(d, {
        stroke: o.stroke,
        'stroke-width': o['stroke-width'],
        'stroke-dasharray': o['stroke-dasharray'],
      });
      if (o.blankBox) {
        const bw = o.blankW || 26;
        const bh = o.blankH || 20;
        if (o.blankUnit) {
          const uw = o.blankUnit.length * o.fontSize * 0.65;
          const totalW = bw + 4 + uw;
          const bx = lx - totalW / 2;
          out += PT.rect(bx, ly - bh / 2, bw, bh, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.3 });
          out += PT.haloText(bx + bw + 4, ly + 0.5, o.blankUnit, { 'font-size': o.fontSize, 'font-weight': '600', 'text-anchor': 'start' });
        } else {
          out += PT.rect(lx - bw / 2, ly - bh / 2, bw, bh, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.3 });
        }
      } else if (label !== undefined && label !== null && label !== '') {
        out += PT.haloText(lx, ly, label, { 'font-size': o.fontSize, 'font-weight': '600', fill: '#111111' });
      }
      return out;
    },

    rightAngle(vx, vy, ax, ay, bx, by, size, opts) {
      const s = size == null ? 9 : size;
      const da = Math.hypot(ax - vx, ay - vy) || 1;
      const db = Math.hypot(bx - vx, by - vy) || 1;
      const ux = ((ax - vx) / da) * s;
      const uy = ((ay - vy) / da) * s;
      const wx = ((bx - vx) / db) * s;
      const wy = ((by - vy) / db) * s;
      const p1 = [vx + ux, vy + uy];
      const p2 = [vx + ux + wx, vy + uy + wy];
      const p3 = [vx + wx, vy + wy];
      return PT.polyline([p1, p2, p3], Object.assign({ stroke: '#111111', 'stroke-width': 1.3 }, opts));
    },

    regularPolygonPts(cx, cy, r, sides, startAngleDeg) {
      const a0 = ((startAngleDeg == null ? -90 : startAngleDeg) * Math.PI) / 180;
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const a = a0 + (2 * Math.PI * i) / sides;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      return pts;
    },

    sectorPath(cx, cy, r, startDeg, endDeg) {
      const a1 = (startDeg * Math.PI) / 180;
      const a2 = (endDeg * Math.PI) / 180;
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2);
      const y2 = cy + r * Math.sin(a2);
      const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
      return `M ${n(cx)} ${n(cy)} L ${n(x1)} ${n(y1)} A ${n(r)} ${n(r)} 0 ${large} 1 ${n(x2)} ${n(y2)} Z`;
    },

    numberCard(x, y, w, h, label, opts) {
      const o = Object.assign({
        fill: '#ffffff',
        stroke: '#2e8b2e',
        'stroke-width': 3.2,
        rx: 7,
        fontSize: Math.round(h * 0.56),
        textColor: '#111111',
      }, opts);
      return (
        PT.rect(x, y, w, h, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'], rx: o.rx, ry: o.rx }) +
        PT.text(x + w / 2, y + h / 2 + 1, String(label), {
          'font-size': o.fontSize,
          'font-weight': '700',
          fill: o.textColor,
        })
      );
    },

    fraction(cx, cy, num, den, opts) {
      const o = Object.assign({ fontSize: 15, barW: 22, fill: '#111111', halo: false }, opts);
      const fs = o.fontSize;
      const t = o.halo ? PT.haloText : PT.text;
      let s = '';
      s += t(cx, cy - fs * 0.62, String(num), { 'font-size': fs, 'font-weight': '600', fill: o.fill });
      s += PT.line(cx - o.barW / 2, cy, cx + o.barW / 2, cy, { stroke: o.fill, 'stroke-width': 1.4 });
      s += t(cx, cy + fs * 0.66, String(den), { 'font-size': fs, 'font-weight': '600', fill: o.fill });
      return s;
    },

    mixedFraction(cx, cy, whole, num, den, unit, opts) {
      const o = Object.assign({ fontSize: 18, fracSize: 14, fill: '#111111' }, opts);
      let s = '';
      s += PT.text(cx - 22, cy, String(whole), { 'font-size': o.fontSize, 'font-weight': '600', fill: o.fill });
      s += PT.fraction(cx - 3, cy, num, den, { fontSize: o.fracSize, barW: 18, fill: o.fill });
      if (unit) {
        s += PT.text(cx + 22, cy, unit, { 'font-size': o.fontSize - 1, 'font-weight': '600', fill: o.fill });
      }
      return s;
    },

    // Operation flow box diagram: boxes = [{val} or {num,den} or {blank:true}], ops = ['÷ 7', ...]
    opFlow(boxes, ops, opts) {
      const o = Object.assign({ boxW: 64, boxH: 42, gap: 58, padX: 20, padY: 16, fontSize: 16 }, opts);
      const hasFrac = boxes.some(b => b.num != null);
      const boxH = hasFrac ? Math.max(o.boxH, 50) : o.boxH;
      const count = boxes.length;
      const totalW = o.padX * 2 + count * o.boxW + (count - 1) * o.gap;
      const arcTopY = o.padY + 24;
      const boxY = arcTopY + 34;
      const totalH = boxY + boxH + o.padY;
      let s = '';

      for (let i = 0; i < count; i++) {
        const bx = o.padX + i * (o.boxW + o.gap);
        s += PT.rect(bx, boxY, o.boxW, boxH, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.6 });
        const b = boxes[i];
        if (b.num != null) {
          s += PT.fraction(bx + o.boxW / 2, boxY + boxH / 2, b.num, b.den, { fontSize: 14, barW: 24 });
        } else if (!b.blank && b.val !== undefined && b.val !== '') {
          s += PT.text(bx + o.boxW / 2, boxY + boxH / 2 + 1, String(b.val), { 'font-size': o.fontSize, 'font-weight': '600' });
        }
      }

      for (let i = 0; i < ops.length; i++) {
        const x1 = o.padX + i * (o.boxW + o.gap) + o.boxW * 0.5;
        const x2 = o.padX + (i + 1) * (o.boxW + o.gap) + o.boxW * 0.5;
        const mx = (x1 + x2) / 2;
        const pillRx = 30;
        const pillRy = 15;
        const pillY = arcTopY;
        // Left arc from box top to pill left
        s += PT.path(`M ${n(x1)} ${n(boxY)} Q ${n(x1 + 8)} ${n(pillY + 4)} ${n(mx - pillRx)} ${n(pillY)}`, { stroke: '#222222', 'stroke-width': 1.4 });
        // Right curved arrow from pill right to next box top
        s += PT.curvedArrow(mx + pillRx, pillY, x2 - 8, pillY + 4, x2, boxY - 1, { stroke: '#222222', 'stroke-width': 1.4, headLen: 6.5 });
        // Pill oval
        s += PT.ellipse(mx, pillY, pillRx, pillRy, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.5 });
        s += PT.text(mx, pillY + 1, String(ops[i]), { 'font-size': 15, 'font-weight': '600' });
      }

      return PT.svg(totalW, totalH, s, { bg: '#ffffff' });
    },

    // 3D Cylinder (WeasyPrint-safe multi-band vector shading)
    cylinder3D(cx, cy, rx, ry, h, opts) {
      const o = Object.assign({ stroke: '#111111', sw: 2.0 }, opts);
      const topY = cy - h / 2;
      const botY = cy + h / 2;
      const steps = 24;
      let body = '';
      for (let i = 0; i < steps; i++) {
        const t1 = i / steps;
        const t2 = (i + 1) / steps;
        const tm = (t1 + t2) / 2;
        const a1 = Math.PI * (1 - t1);
        const a2 = Math.PI * (1 - t2);
        const x1 = cx + rx * Math.cos(a1);
        const x2 = cx + rx * Math.cos(a2);
        const yb1 = botY + ry * Math.sin(a1);
        const yb2 = botY + ry * Math.sin(a2);
        const yt1 = topY + ry * Math.sin(a1);
        const yt2 = topY + ry * Math.sin(a2);
        // Smooth cylindrical shading: peak brightness around tm = 0.35
        const lum = Math.round(135 + 88 * Math.exp(-Math.pow((tm - 0.34) / 0.36, 2)) - 25 * Math.pow(tm, 2));
        const col = `rgb(${lum},${lum},${lum})`;
        body += PT.polygon([[x1, yt1], [x2, yt2], [x2, yb2], [x1, yb1]], { fill: col, stroke: col, 'stroke-width': 0.6 });
      }
      // Top ellipse
      body += PT.ellipse(cx, topY, rx, ry, { fill: '#d6d6d6', stroke: o.stroke, 'stroke-width': o.sw });
      // Side lines
      body += PT.line(cx - rx, topY, cx - rx, botY, { stroke: o.stroke, 'stroke-width': o.sw });
      body += PT.line(cx + rx, topY, cx + rx, botY, { stroke: o.stroke, 'stroke-width': o.sw });
      // Bottom front arc (solid)
      body += PT.path(`M ${n(cx - rx)} ${n(botY)} A ${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(botY)}`, { stroke: o.stroke, 'stroke-width': o.sw });
      // Bottom back arc (dashed)
      body += PT.path(`M ${n(cx - rx)} ${n(botY)} A ${n(rx)} ${n(ry)} 0 0 1 ${n(cx + rx)} ${n(botY)}`, { stroke: o.stroke, 'stroke-width': 1.4, 'stroke-dasharray': '5,4' });
      return { defs: '', body };
    },

    // 3D Cone (WeasyPrint-safe multi-band vector shading)
    cone3D(cx, cy, rx, ry, h, opts) {
      const o = Object.assign({ stroke: '#111111', sw: 2.0 }, opts);
      const apexY = cy - h / 2;
      const baseY = cy + h / 2;
      const steps = 24;
      let body = '';
      for (let i = 0; i < steps; i++) {
        const t1 = i / steps;
        const t2 = (i + 1) / steps;
        const tm = (t1 + t2) / 2;
        const a1 = Math.PI * (1 - t1);
        const a2 = Math.PI * (1 - t2);
        const x1 = cx + rx * Math.cos(a1);
        const x2 = cx + rx * Math.cos(a2);
        const yb1 = baseY + ry * Math.sin(a1);
        const yb2 = baseY + ry * Math.sin(a2);
        const lum = Math.round(135 + 90 * Math.exp(-Math.pow((tm - 0.34) / 0.36, 2)) - 28 * Math.pow(tm, 2));
        const col = `rgb(${lum},${lum},${lum})`;
        body += PT.polygon([[cx, apexY], [x1, yb1], [x2, yb2]], { fill: col, stroke: col, 'stroke-width': 0.6 });
      }
      body += PT.line(cx, apexY, cx - rx, baseY, { stroke: o.stroke, 'stroke-width': o.sw });
      body += PT.line(cx, apexY, cx + rx, baseY, { stroke: o.stroke, 'stroke-width': o.sw });
      body += PT.path(`M ${n(cx - rx)} ${n(baseY)} A ${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(baseY)}`, { stroke: o.stroke, 'stroke-width': o.sw });
      body += PT.path(`M ${n(cx - rx)} ${n(baseY)} A ${n(rx)} ${n(ry)} 0 0 1 ${n(cx + rx)} ${n(baseY)}`, { stroke: o.stroke, 'stroke-width': 1.4, 'stroke-dasharray': '5,4' });
      return { defs: '', body };
    },

    // 3D Prism from explicit base polygon (array of [x, y] in 2D projected top-base coordinates) + vertical height h
    // Visibility is computed automatically using y-coordinates and signed area!
    prismFromBase(topPts, h, opts) {
      const o = Object.assign({
        shaded: true,
        topFill: '#cccccc',
        sideFills: ['#9a9a9a', '#6e6e6e', '#555555', '#7d7d7d', '#8a8a8a'],
        stroke: '#111111',
        sw: 1.9,
        dashSw: 1.4,
        allDashed: false,
        noHiddenDash: false,
        forceTopBackDashed: false,
        forceSideOuterDashed: false,
        frontFaceIdx: null,
        frontFaceFill: null,
        bottomFill: null,
      }, opts);

      const m = topPts.length;
      const botPts = topPts.map(p => [p[0], p[1] + h]);

      // Ensure CCW ordering in screen coords (actually let's determine front edges cleanly)
      // For a convex polygon viewed from front-above:
      // Leftmost vertex iMin, rightmost vertex iMax.
      let iMin = 0, iMax = 0;
      for (let i = 1; i < m; i++) {
        if (topPts[i][0] < topPts[iMin][0] - 1e-6 || (Math.abs(topPts[i][0] - topPts[iMin][0]) <= 1e-6 && topPts[i][1] > topPts[iMin][1])) iMin = i;
        if (topPts[i][0] > topPts[iMax][0] + 1e-6 || (Math.abs(topPts[i][0] - topPts[iMax][0]) <= 1e-6 && topPts[i][1] > topPts[iMax][1])) iMax = i;
      }

      // Compute signed area to know orientation:
      // If we walk from i to (i+1)%m, outward normal in screen coords:
      let area2 = 0;
      for (let i = 0; i < m; i++) {
        const a = topPts[i], b = topPts[(i + 1) % m];
        area2 += a[0] * b[1] - b[0] * a[1];
      }
      // If area2 > 0 (CW in screen coords where y goes down), outward normal of edge (a->b) is (dy, -dx)
      // Wait: check triangle (0,0)->(1,0)->(0,1): area2 = 0*0-1*0 + 1*1-0*0 + 0*0-0*1 = +1 > 0.
      // Edge (0,0)->(1,0): dx=1, dy=0 -> outward should point UP (0, -1) = (dy, -dx).
      // So if area2 > 0, outward ny = -dx. Front-facing means outward ny > 0 (pointing DOWN toward viewer), i.e., dx < 0!
      // If area2 < 0, outward ny = +dx. Front-facing means dx > 0!
      const isFrontEdge = [];
      for (let i = 0; i < m; i++) {
        const a = topPts[i], b = topPts[(i + 1) % m];
        const dx = b[0] - a[0];
        const ny = area2 > 0 ? -dx : dx;
        isFrontEdge.push(ny > 1e-3);
      }

      // A vertex is visible on the bottom if it belongs to at least one front edge
      const isFrontVert = new Array(m).fill(false);
      for (let i = 0; i < m; i++) {
        if (isFrontEdge[i]) {
          isFrontVert[i] = true;
          isFrontVert[(i + 1) % m] = true;
        }
      }

      let s = '';
      // 1. Optional bottom fill
      if (o.bottomFill) {
        s += PT.polygon(botPts, { fill: o.bottomFill, stroke: 'none' });
      }
      // 2. Shaded front lateral faces
      if (o.shaded) {
        let fCount = 0;
        for (let i = 0; i < m; i++) {
          if (!isFrontEdge[i]) continue;
          const j = (i + 1) % m;
          let fill = o.sideFills[fCount % o.sideFills.length];
          if (o.frontFaceIdx === i && o.frontFaceFill) fill = o.frontFaceFill;
          s += PT.polygon([topPts[i], topPts[j], botPts[j], botPts[i]], { fill, stroke: 'none' });
          fCount++;
        }
        // Top face
        s += PT.polygon(topPts, { fill: o.topFill, stroke: 'none' });
      } else if (o.frontFaceIdx !== null && o.frontFaceFill) {
        const i = o.frontFaceIdx;
        const j = (i + 1) % m;
        s += PT.polygon([topPts[i], topPts[j], botPts[j], botPts[i]], { fill: o.frontFaceFill, stroke: 'none' });
      }

      // 3. Hidden edges (dashed, or solid in error modes)
      if (!o.noHiddenDash) {
        for (let i = 0; i < m; i++) {
          const j = (i + 1) % m;
          if (!isFrontEdge[i]) {
            if (o.allSolid || o.forceBotBackSolid) {
              s += PT.line(botPts[i][0], botPts[i][1], botPts[j][0], botPts[j][1], { stroke: o.stroke, 'stroke-width': o.sw });
            } else {
              s += PT.dashedLine(botPts[i][0], botPts[i][1], botPts[j][0], botPts[j][1], { stroke: o.stroke, 'stroke-width': o.dashSw });
            }
          }
          if (!isFrontVert[i]) {
            if (o.allSolid) {
              s += PT.line(topPts[i][0], topPts[i][1], botPts[i][0], botPts[i][1], { stroke: o.stroke, 'stroke-width': o.sw });
            } else {
              s += PT.dashedLine(topPts[i][0], topPts[i][1], botPts[i][0], botPts[i][1], { stroke: o.stroke, 'stroke-width': o.dashSw });
            }
          }
        }
      }

      // 4. Visible edges (solid, unless error modes override)
      const drawEdge = (p1, p2, dashed) =>
        dashed
          ? PT.dashedLine(p1[0], p1[1], p2[0], p2[1], { stroke: o.stroke, 'stroke-width': o.dashSw })
          : PT.line(p1[0], p1[1], p2[0], p2[1], { stroke: o.stroke, 'stroke-width': o.sw });

      // Top edges
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        const dash = o.allDashed || (o.forceTopBackDashed && !isFrontEdge[i]);
        s += drawEdge(topPts[i], topPts[j], dash);
      }
      // Front vertical edges
      for (let i = 0; i < m; i++) {
        if (!isFrontVert[i]) continue;
        const isOuter = (i === iMin || i === iMax);
        const dash = o.allDashed || (o.forceSideOuterDashed && isOuter);
        s += drawEdge(topPts[i], botPts[i], dash);
      }
      // Front bottom edges
      for (let i = 0; i < m; i++) {
        if (!isFrontEdge[i]) continue;
        const j = (i + 1) % m;
        s += drawEdge(botPts[i], botPts[j], o.allDashed);
      }

      return { body: s, topPts, botPts, isFrontEdge, isFrontVert };
    },

    // Helper to build elliptical/projected regular n-gon base points
    basePoly(cx, cy, rx, ry, sides, startDeg) {
      const a0 = ((startDeg == null ? 90 : startDeg) * Math.PI) / 180;
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const a = a0 + (2 * Math.PI * i) / sides;
        pts.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
      }
      return pts;
    },

    // 3D Pyramid from base polygon and apex [ax, ay]
    pyramidFromBase(basePts, apex, opts) {
      const o = Object.assign({
        shaded: true,
        sideFills: ['#c2c2c2', '#9a9a9a', '#707070', '#858585', '#b0b0b0'],
        stroke: '#111111',
        sw: 1.9,
        dashSw: 1.4,
        inverted: false,
      }, opts);

      const m = basePts.length;
      let area2 = 0;
      for (let i = 0; i < m; i++) {
        const a = basePts[i], b = basePts[(i + 1) % m];
        area2 += a[0] * b[1] - b[0] * a[1];
      }
      const isFrontEdge = [];
      for (let i = 0; i < m; i++) {
        const a = basePts[i], b = basePts[(i + 1) % m];
        const dx = b[0] - a[0];
        const ny = area2 > 0 ? -dx : dx;
        isFrontEdge.push(ny > 1e-3);
      }
      const isFrontVert = new Array(m).fill(false);
      for (let i = 0; i < m; i++) {
        if (isFrontEdge[i]) {
          isFrontVert[i] = true;
          isFrontVert[(i + 1) % m] = true;
        }
      }

      let s = '';
      if (o.shaded) {
        if (o.inverted) {
          // Top base visible
          let fCount = 0;
          for (let i = 0; i < m; i++) {
            if (!isFrontEdge[i]) continue;
            const j = (i + 1) % m;
            s += PT.polygon([basePts[i], basePts[j], apex], { fill: o.sideFills[fCount % o.sideFills.length], stroke: 'none' });
            fCount++;
          }
          s += PT.polygon(basePts, { fill: '#d2d2d2', stroke: 'none' });
        } else {
          let fCount = 0;
          for (let i = 0; i < m; i++) {
            if (!isFrontEdge[i]) continue;
            const j = (i + 1) % m;
            s += PT.polygon([basePts[i], basePts[j], apex], { fill: o.sideFills[fCount % o.sideFills.length], stroke: 'none' });
            fCount++;
          }
        }
      }

      // Hidden edges
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        if (!o.inverted && !isFrontEdge[i]) {
          s += PT.dashedLine(basePts[i][0], basePts[i][1], basePts[j][0], basePts[j][1], { stroke: o.stroke, 'stroke-width': o.dashSw });
        }
        if (!isFrontVert[i]) {
          s += PT.dashedLine(basePts[i][0], basePts[i][1], apex[0], apex[1], { stroke: o.stroke, 'stroke-width': o.dashSw });
        }
      }

      // Visible edges
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        if (o.inverted || isFrontEdge[i]) {
          s += PT.line(basePts[i][0], basePts[i][1], basePts[j][0], basePts[j][1], { stroke: o.stroke, 'stroke-width': o.sw });
        }
        if (isFrontVert[i]) {
          s += PT.line(basePts[i][0], basePts[i][1], apex[0], apex[1], { stroke: o.stroke, 'stroke-width': o.sw });
        }
      }
      return { body: s, basePts, apex, isFrontEdge, isFrontVert };
    },

    // 3D Frustum (truncated pyramid)
    frustumFromBases(topPts, botPts, opts) {
      const o = Object.assign({
        shaded: true,
        topFill: '#cccccc',
        sideFills: ['#9e9e9e', '#747474', '#5c5c5c', '#888888'],
        stroke: '#111111',
        sw: 1.9,
        dashSw: 1.4,
      }, opts);
      const m = botPts.length;
      let area2 = 0;
      for (let i = 0; i < m; i++) {
        const a = botPts[i], b = botPts[(i + 1) % m];
        area2 += a[0] * b[1] - b[0] * a[1];
      }
      const isFrontEdge = [];
      for (let i = 0; i < m; i++) {
        const a = botPts[i], b = botPts[(i + 1) % m];
        const dx = b[0] - a[0];
        const ny = area2 > 0 ? -dx : dx;
        isFrontEdge.push(ny > 1e-3);
      }
      const isFrontVert = new Array(m).fill(false);
      for (let i = 0; i < m; i++) {
        if (isFrontEdge[i]) {
          isFrontVert[i] = true;
          isFrontVert[(i + 1) % m] = true;
        }
      }
      let s = '';
      if (o.shaded) {
        let fc = 0;
        for (let i = 0; i < m; i++) {
          if (!isFrontEdge[i]) continue;
          const j = (i + 1) % m;
          s += PT.polygon([topPts[i], topPts[j], botPts[j], botPts[i]], { fill: o.sideFills[fc % o.sideFills.length], stroke: 'none' });
          fc++;
        }
        s += PT.polygon(topPts, { fill: o.topFill, stroke: 'none' });
      }
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        if (!isFrontEdge[i]) {
          s += PT.dashedLine(botPts[i][0], botPts[i][1], botPts[j][0], botPts[j][1], { stroke: o.stroke, 'stroke-width': o.dashSw });
        }
        if (!isFrontVert[i]) {
          s += PT.dashedLine(topPts[i][0], topPts[i][1], botPts[i][0], botPts[i][1], { stroke: o.stroke, 'stroke-width': o.dashSw });
        }
      }
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        s += PT.line(topPts[i][0], topPts[i][1], topPts[j][0], topPts[j][1], { stroke: o.stroke, 'stroke-width': o.sw });
        if (isFrontEdge[i]) {
          s += PT.line(botPts[i][0], botPts[i][1], botPts[j][0], botPts[j][1], { stroke: o.stroke, 'stroke-width': o.sw });
        }
        if (isFrontVert[i]) {
          s += PT.line(topPts[i][0], topPts[i][1], botPts[i][0], botPts[i][1], { stroke: o.stroke, 'stroke-width': o.sw });
        }
      }
      return { body: s };
    },

    // Draw a polygon net from a list of cells on a grid: cells = [[c, r], ...]
    // Shared internal edges are dashed, outer boundary edges are solid!
    gridNet(cells, cellW, cellH, ox, oy, opts) {
      const o = Object.assign({ stroke: '#111111', sw: 1.8, dashSw: 1.4 }, opts);
      const set = new Set(cells.map(([c, r]) => `${c},${r}`));
      const edges = new Map();
      const addEdge = (x1, y1, x2, y2) => {
        const k1 = `${n(x1)},${n(y1)}|${n(x2)},${n(y2)}`;
        const k2 = `${n(x2)},${n(y2)}|${n(x1)},${n(y1)}`;
        if (edges.has(k1)) edges.set(k1, edges.get(k1) + 1);
        else if (edges.has(k2)) edges.set(k2, edges.get(k2) + 1);
        else edges.set(k1, 1);
      };
      for (const [c, r] of cells) {
        const x0 = ox + c * cellW, y0 = oy + r * cellH;
        const x1 = x0 + cellW, y1 = y0 + cellH;
        addEdge(x0, y0, x1, y0);
        addEdge(x1, y0, x1, y1);
        addEdge(x1, y1, x0, y1);
        addEdge(x0, y1, x0, y0);
      }
      let s = '';
      for (const [key, cnt] of edges.entries()) {
        const [p1, p2] = key.split('|').map(t => t.split(',').map(Number));
        if (cnt > 1) s += PT.dashedLine(p1[0], p1[1], p2[0], p2[1], { stroke: o.stroke, 'stroke-width': o.dashSw });
        else s += PT.line(p1[0], p1[1], p2[0], p2[1], { stroke: o.stroke, 'stroke-width': o.sw });
      }
      return s;
    },

    // General strip net for rectangular prism: widths = [w0, w1, w2, w3], stripH, topAttach={idx, h, w?}, botAttach={idx, h, w?}
    rectPrismNet(ox, oy, widths, stripH, topAttach, botAttach, opts) {
      const o = Object.assign({ stroke: '#111111', sw: 1.8, dashSw: 1.4, xShiftTop: 0, xShiftBot: 0 }, opts);
      const xs = [ox];
      for (const w of widths) xs.push(xs[xs.length - 1] + w);
      const totalW = xs[xs.length - 1] - ox;
      let s = '';

      // Top and bottom horizontal segments of strip (dashed where flap attaches, solid elsewhere)
      const drawHoriz = (y, attach) => {
        if (!attach) {
          s += PT.line(ox, y, ox + totalW, y, { stroke: o.stroke, 'stroke-width': o.sw });
          return;
        }
        const ax0 = xs[attach.idx] + (attach.xShift || 0);
        const ax1 = ax0 + (attach.w != null ? attach.w : widths[attach.idx]);
        if (ax0 > ox + 0.1) s += PT.line(ox, y, ax0, y, { stroke: o.stroke, 'stroke-width': o.sw });
        s += PT.dashedLine(ax0, y, ax1, y, { stroke: o.stroke, 'stroke-width': o.dashSw });
        if (ax1 < ox + totalW - 0.1) s += PT.line(ax1, y, ox + totalW, y, { stroke: o.stroke, 'stroke-width': o.sw });
      };

      drawHoriz(oy, topAttach);
      drawHoriz(oy + stripH, botAttach);

      // Vertical edges of strip
      for (let i = 0; i < xs.length; i++) {
        if (i === 0 || i === xs.length - 1) {
          s += PT.line(xs[i], oy, xs[i], oy + stripH, { stroke: o.stroke, 'stroke-width': o.sw });
        } else {
          s += PT.dashedLine(xs[i], oy, xs[i], oy + stripH, { stroke: o.stroke, 'stroke-width': o.dashSw });
        }
      }

      // Top flap
      if (topAttach) {
        const ax0 = xs[topAttach.idx] + (topAttach.xShift || 0);
        const aw = topAttach.w != null ? topAttach.w : widths[topAttach.idx];
        const ah = topAttach.h;
        s += PT.polyline([[ax0, oy], [ax0, oy - ah], [ax0 + aw, oy - ah], [ax0 + aw, oy]], { stroke: o.stroke, 'stroke-width': o.sw });
      }
      // Bottom flap
      if (botAttach) {
        const ax0 = xs[botAttach.idx] + (botAttach.xShift || 0);
        const aw = botAttach.w != null ? botAttach.w : widths[botAttach.idx];
        const ah = botAttach.h;
        s += PT.polyline([[ax0, oy + stripH], [ax0, oy + stripH + ah], [ax0 + aw, oy + stripH + ah], [ax0 + aw, oy + stripH]], { stroke: o.stroke, 'stroke-width': o.sw });
      }
      return { body: s, xs };
    },

    // ================= Batch 2 Extensions (초6 3~6단원, 6-2 1·3단원) =================

    // Clean 3D rectangular prism (oblique projection) with curved dashed dimArcs
    // w, h: front face width & height (px); dx, dy: depth vector (dx>0, dy<0 goes up-right)
    rectPrism3D(ox, oy, w, h, dx, dy, opts) {
      const o = Object.assign({
        frontFill: '#c9c9c9',
        topFill: '#e3e3e3',
        sideFill: '#9a9a9a',
        stroke: '#111111',
        sw: 1.7,
        dashSw: 1.2,
        wLabel: '',
        dLabel: '',
        hLabel: '',
        wBlank: false,
        dBlank: false,
        hBlank: false,
        blankUnit: 'cm',
        fontSize: 14,
        wBulge: 16,
        dBulge: 15,
        hBulge: 16,
      }, opts);

      const x0 = ox, y0 = oy;
      const x1 = ox + w, y1 = oy + h;
      // Front face: (x0,y0)-(x1,y0)-(x1,y1)-(x0,y1)
      // Back face shifted by (+dx, +dy) where dy < 0
      const bx0 = x0 + dx, by0 = y0 + dy;
      const bx1 = x1 + dx, by1 = y1 + dy;

      let s = '';
      // Shaded faces
      s += PT.polygon([[x0, y0], [x1, y0], [bx1, by0], [bx0, by0]], { fill: o.topFill, stroke: 'none' });
      s += PT.polygon([[x1, y0], [bx1, by0], [bx1, by1], [x1, y1]], { fill: o.sideFill, stroke: 'none' });
      s += PT.polygon([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], { fill: o.frontFill, stroke: 'none' });

      // Hidden edges (dashed)
      s += PT.dashedLine(bx0, by0, bx0, by1, { stroke: o.stroke, 'stroke-width': o.dashSw });
      s += PT.dashedLine(x0, y1, bx0, by1, { stroke: o.stroke, 'stroke-width': o.dashSw });
      s += PT.dashedLine(bx0, by1, bx1, by1, { stroke: o.stroke, 'stroke-width': o.dashSw });

      // Visible edges (solid)
      s += PT.rect(x0, y0, w, h, { fill: 'none', stroke: o.stroke, 'stroke-width': o.sw });
      s += PT.polyline([[x0, y0], [bx0, by0], [bx1, by0], [bx1, by1], [x1, y1]], { stroke: o.stroke, 'stroke-width': o.sw });
      s += PT.line(x1, y0, bx1, by0, { stroke: o.stroke, 'stroke-width': o.sw });

      // Dimension arcs (always curving OUTWARD!)
      // Front bottom edge (x0,y1) -> (x1,y1): normal (-dy, dx) = (0, +w) -> positive bulge goes DOWN
      if (o.wLabel || o.wBlank) {
        s += PT.dimArc(x0, y1, x1, y1, o.wLabel, {
          bulge: o.wBulge,
          fontSize: o.fontSize,
          labelOffset: o.wBlank ? 4 : 2,
          blankBox: o.wBlank,
          blankUnit: o.wBlank ? o.blankUnit : '',
          blankW: 24,
          blankH: 19,
        });
      }
      // Right bottom depth edge (x1,y1) -> (bx1,by1): dx>0, dy<0 -> normal (-dy, dx) = (+|dy|, +dx) -> positive bulge goes DOWN-RIGHT
      if (o.dLabel || o.dBlank) {
        s += PT.dimArc(x1, y1, bx1, by1, o.dLabel, {
          bulge: o.dBulge,
          fontSize: o.fontSize,
          labelOffset: 4,
          blankBox: o.dBlank,
          blankUnit: o.dBlank ? o.blankUnit : '',
          blankW: 24,
          blankH: 19,
        });
      }
      // Right back vertical edge (bx1,by0) -> (bx1,by1): dx=0, dy=+h -> normal (-h, 0) -> NEGATIVE bulge goes RIGHT
      if (o.hLabel || o.hBlank) {
        s += PT.dimArc(bx1, by0, bx1, by1, o.hLabel, {
          bulge: -o.hBulge,
          fontSize: o.fontSize,
          labelOffset: o.hBlank ? -14 : -10,
          blankBox: o.hBlank,
          blankUnit: o.hBlank ? o.blankUnit : '',
          blankW: 24,
          blankH: 19,
        });
      }
      return s;
    },

    // Helper: draw a single unit cube at oblique or isometric coordinates
    // Oblique unit cube (for 6-1 6단원 rectangular arrays of 1cm^3 cubes)
    unitCubeArray(nx, ny, nz, opts) {
      const o = Object.assign({
        u: 24,
        dx: 11,
        dy: -9,
        frontFill: '#dfc196',
        topFill: '#eed7b5',
        sideFill: '#c7a270',
        stroke: '#3d2b18',
        sw: 1.2,
        pad: 18,
      }, opts);
      const u = o.u, dx = o.dx, dy = o.dy;
      const totalW = nx * u + ny * dx + o.pad * 2;
      const totalH = nz * u + ny * Math.abs(dy) + o.pad * 2;
      const baseX = o.pad;
      const baseY = o.pad + ny * Math.abs(dy) + nz * u;

      let s = '';
      // Draw back-to-front (y from ny-1 down to 0), bottom-to-top (z from 0 to nz-1), left-to-right (x from 0 to nx-1)
      for (let y = ny - 1; y >= 0; y--) {
        for (let z = 0; z < nz; z++) {
          for (let x = 0; x < nx; x++) {
            const px = baseX + x * u + y * dx;
            const py = baseY - (z + 1) * u + y * dy;
            // Top face
            s += PT.polygon([
              [px, py],
              [px + u, py],
              [px + u + dx, py + dy],
              [px + dx, py + dy],
            ], { fill: o.topFill, stroke: o.stroke, 'stroke-width': o.sw });
            // Right face
            s += PT.polygon([
              [px + u, py],
              [px + u + dx, py + dy],
              [px + u + dx, py + u + dy],
              [px + u, py + u],
            ], { fill: o.sideFill, stroke: o.stroke, 'stroke-width': o.sw });
            // Front face
            s += PT.rect(px, py, u, u, { fill: o.frontFill, stroke: o.stroke, 'stroke-width': o.sw });
          }
        }
      }
      return PT.svg(totalW, totalH, s, { bg: '#ffffff' });
    },

    // Isometric stacking blocks from 2D height matrix grid[r][c]
    // Convention: r increases down-left (toward '앞'), c increases down-right (toward '옆')
    // So standing at '앞' (bottom-left) looking up-right, r=max is front, c=0 is left, c=max is right!
    stackingBlocksGroup(grid, ox, oy, opts) {
      const o = Object.assign({
        u: 24,
        topFill: '#f9bc76',
        leftFill: '#f09443',
        rightFill: '#df7524',
        stroke: '#3a2210',
        sw: 1.25,
      }, opts);
      const u = o.u;
      const ux = u * 0.866;
      const uy = u * 0.5;
      const rows = grid.length;
      const cols = grid[0].length;

      // Project (r, c, z) to (x, y)
      const proj = (r, c, z) => [
        ox + (c - r) * ux,
        oy + (c + r) * uy - z * u,
      ];

      // Collect all cubes and sort back-to-front by (r + c), then z ascending
      const cubes = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const h = grid[r][c] || 0;
          for (let z = 0; z < h; z++) {
            cubes.push({ r, c, z });
          }
        }
      }
      cubes.sort((a, b) => (a.r + a.c) - (b.r + b.c) || a.z - b.z);

      let s = '';
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      const track = (pts) => {
        for (const [px, py] of pts) {
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }
      };

      for (const { r, c, z } of cubes) {
        // 8 vertices of cube [r..r+1, c..c+1, z..z+1]
        const t0 = proj(r, c, z + 1);
        const t1 = proj(r, c + 1, z + 1);
        const t2 = proj(r + 1, c + 1, z + 1);
        const t3 = proj(r + 1, c, z + 1);
        const b1 = proj(r, c + 1, z);
        const b2 = proj(r + 1, c + 1, z);
        const b3 = proj(r + 1, c, z);

        // Top face
        const topF = [t0, t1, t2, t3];
        // Front-left face (r+1 side, facing '앞')
        const leftF = [t3, t2, b2, b3];
        // Front-right face (c+1 side, facing '옆')
        const rightF = [t2, t1, b1, b2];

        track(topF); track(leftF); track(rightF);

        s += PT.polygon(leftF, { fill: o.leftFill, stroke: o.stroke, 'stroke-width': o.sw });
        s += PT.polygon(rightF, { fill: o.rightFill, stroke: o.stroke, 'stroke-width': o.sw });
        s += PT.polygon(topF, { fill: o.topFill, stroke: o.stroke, 'stroke-width': o.sw });
      }
      if (!cubes.length) { minX = ox; maxX = ox; minY = oy; maxY = oy; }
      return { body: s, minX, maxX, minY, maxY, proj };
    },

    // Standalone SVG for stackingBlocks3D with optional '앞' badge
    stackingBlocks3D(grid, opts) {
      const o = Object.assign({ u: 25, pad: 18, frontBadge: false }, opts);
      // Measure first at (0, 0)
      const m = PT.stackingBlocksGroup(grid, 0, 0, o);
      const extraLeft = o.frontBadge ? 34 : 0;
      const extraBot = o.frontBadge ? 22 : 0;
      const w = (m.maxX - m.minX) + o.pad * 2 + extraLeft;
      const h = (m.maxY - m.minY) + o.pad * 2 + extraBot;
      const ox = o.pad + extraLeft - m.minX;
      const oy = o.pad - m.minY;
      const g = PT.stackingBlocksGroup(grid, ox, oy, o);
      let s = g.body;
      if (o.frontBadge) {
        const bx = o.pad + 14;
        const by = h - o.pad - 10;
        s += PT.circle(bx, by, 12, { fill: '#e8ef6b', stroke: '#8c9624', 'stroke-width': 1.2 });
        s += PT.text(bx, by + 0.5, '앞', { 'font-size': 12, 'font-weight': '700', fill: '#222222' });
        s += PT.arrow(bx + 15, by - 5, bx + 35, by - 16, { stroke: '#333333', 'stroke-width': 1.5, headLen: 6 });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    },

    // 45-degree rotated diamond top view matching isometric stackingBlocksGroup
    topViewDiamondGroup(grid, cx, cy, opts) {
      const o = Object.assign({
        u: 22,
        fill: '#f79646',
        stroke: '#222222',
        gridStroke: '#8ec5e8',
        sw: 1.4,
      }, opts);
      const rows = grid.length;
      const cols = grid[0].length;
      const ux = o.u * 0.7071;
      const uy = o.u * 0.7071;
      // Center of grid is (rows/2, cols/2)
      const proj = (r, c) => [
        cx + ((c - cols / 2) - (r - rows / 2)) * ux,
        cy + ((c - cols / 2) + (r - rows / 2)) * uy,
      ];

      let s = '';
      // Dashed background grid
      for (let r = 0; r <= rows; r++) {
        const p1 = proj(r, 0), p2 = proj(r, cols);
        s += PT.dashedLine(p1[0], p1[1], p2[0], p2[1], { stroke: o.gridStroke, 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
      }
      for (let c = 0; c <= cols; c++) {
        const p1 = proj(0, c), p2 = proj(rows, c);
        s += PT.dashedLine(p1[0], p1[1], p2[0], p2[1], { stroke: o.gridStroke, 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
      }
      // Filled cells
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (grid[r][c] > 0) {
            const pts = [proj(r, c), proj(r, c + 1), proj(r + 1, c + 1), proj(r + 1, c)];
            s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o.sw });
          }
        }
      }
      return s;
    },

    // Upright orthographic grid (filled cells or numbered cells)
    orthoGridGroup(grid, ox, oy, opts) {
      const o = Object.assign({
        u: 26,
        fill: '#f79646',
        stroke: '#222222',
        gridStroke: '#8ec5e8',
        sw: 1.4,
        showNumbers: false,
        showDashedBg: true,
        fontSize: 14,
      }, opts);
      const rows = grid.length;
      const cols = grid[0].length;
      let s = '';
      if (o.showDashedBg) {
        for (let r = 0; r <= rows; r++) {
          s += PT.dashedLine(ox, oy + r * o.u, ox + cols * o.u, oy + r * o.u, { stroke: o.gridStroke, 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
        }
        for (let c = 0; c <= cols; c++) {
          s += PT.dashedLine(ox + c * o.u, oy, ox + c * o.u, oy + rows * o.u, { stroke: o.gridStroke, 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
        }
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const val = grid[r][c];
          if (val > 0) {
            const x = ox + c * o.u, y = oy + r * o.u;
            s += PT.rect(x, y, o.u, o.u, { fill: o.fill, stroke: o.stroke, 'stroke-width': o.sw });
            if (o.showNumbers) {
              s += PT.text(x + o.u / 2, y + o.u / 2 + 0.5, String(val), { 'font-size': o.fontSize, 'font-weight': '700', fill: '#111111' });
            }
          }
        }
      }
      return s;
    },

    // Band Graph (띠그래프)
    bandGraph(opts) {
      const o = Object.assign({
        title: '',
        segments: [], // [{ label, pct, color, blankPct?, callout? }]
        barW: 360,
        barH: 46,
        padX: 30,
        padTop: 22,
        padBot: 26,
        showMinor1: true,
        blankBar: false,
      }, opts);

      const hasCallout = o.segments.some(seg => seg.callout || seg.pct <= 12);
      const titleH = o.title ? 26 : 0;
      const rulerH = 26;
      const extraBot = hasCallout ? 44 : 0;
      const w = o.barW + o.padX * 2;
      const h = o.padTop + titleH + rulerH + o.barH + o.padBot + extraBot;
      const bx = o.padX;
      const rulerY = o.padTop + titleH + 18;
      const barY = rulerY + 8;

      let s = '';
      if (o.title) {
        s += PT.text(w / 2, o.padTop + 10, o.title, { 'font-size': 15, 'font-weight': '700' });
      }
      // Ruler baseline
      s += PT.line(bx, rulerY, bx + o.barW, rulerY, { stroke: '#222222', 'stroke-width': 1.2 });
      for (let i = 0; i <= 100; i++) {
        const tx = bx + (o.barW * i) / 100;
        if (i % 10 === 0) {
          s += PT.line(tx, rulerY, tx, rulerY - 7, { stroke: '#222222', 'stroke-width': 1.2 });
          const lbl = i === 100 ? '100(%)' : String(i);
          s += PT.text(tx + (i === 100 ? 6 : 0), rulerY - 14, lbl, { 'font-size': 10.5, fill: '#222222' });
        } else if (i % 5 === 0) {
          s += PT.line(tx, rulerY, tx, rulerY - 5, { stroke: '#333333', 'stroke-width': 1.0 });
        } else if (o.showMinor1) {
          s += PT.line(tx, rulerY, tx, rulerY - 2.8, { stroke: '#777777', 'stroke-width': 0.7 });
        }
      }

      if (o.blankBar || !o.segments.length) {
        s += PT.rect(bx, barY, o.barW, o.barH, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.5 });
      } else {
        let curPct = 0;
        let calloutIdx = 0;
        const defaultColors = ['#f8fafc', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b'];
        for (let i = 0; i < o.segments.length; i++) {
          const seg = o.segments[i];
          const sx = bx + (o.barW * curPct) / 100;
          const sw = (o.barW * seg.pct) / 100;
          const fill = seg.color || defaultColors[i % defaultColors.length];
          s += PT.rect(sx, barY, sw, o.barH, { fill, stroke: '#222222', 'stroke-width': 1.3 });
          const cx = sx + sw / 2;
          const cy = barY + o.barH / 2;
          const pctStr = seg.blankPct ? '(□ %)' : `(${seg.pct} %)`;
          const isNarrow = seg.callout || seg.pct <= 12;
          if (!isNarrow) {
            if (seg.inline) {
              s += PT.haloText(cx, cy, `${seg.label}(${seg.pct}%)`, { 'font-size': 11.5, 'font-weight': '600', haloWidth: 3 });
            } else {
              s += PT.haloText(cx, cy - 8, seg.label, { 'font-size': 12, 'font-weight': '600', haloWidth: 3 });
              s += PT.haloText(cx, cy + 9, pctStr, { 'font-size': 11, 'font-weight': '500', haloWidth: 3 });
            }
          } else {
            // Place callout below with vertical/angled arrow, staggering horizontal position if adjacent callouts
            const offsetX = calloutIdx === 0 && i < o.segments.length - 1 ? -14 : (calloutIdx > 0 ? 10 : 0);
            const lx = Math.min(w - 30, Math.max(30, cx + offsetX));
            const ly = barY + o.barH + 24 + (calloutIdx % 2) * 8;
            s += PT.arrow(lx, ly - 12, cx, barY + o.barH - 4, { stroke: '#222222', 'stroke-width': 1.1, headLen: 5 });
            s += PT.haloText(lx, ly, seg.label, { 'font-size': 11.5, 'font-weight': '600', haloWidth: 3 });
            s += PT.haloText(lx, ly + 14, pctStr, { 'font-size': 10.5, 'font-weight': '500', haloWidth: 3 });
            calloutIdx++;
          }
          curPct += seg.pct;
        }
        // Outer crisp border
        s += PT.rect(bx, barY, o.barW, o.barH, { fill: 'none', stroke: '#222222', 'stroke-width': 1.6 });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    },

    // Pie Graph (원그래프)
    pieGraphGroup(cx, cy, r, opts) {
      const o = Object.assign({
        title: '',
        segments: [], // [{ label, pct, color, outside? }]
        blankCircle: false,
        show1Ticks: true,
        fontSize: 12,
      }, opts);

      let s = '';
      if (o.title) {
        s += PT.text(cx, cy - r - 30, o.title, { 'font-size': 14.5, 'font-weight': '700' });
      }

      if (o.blankCircle || !o.segments.length) {
        s += PT.circle(cx, cy, r, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.6 });
      } else {
        const defaultColors = ['#ffffff', '#e5e7eb', '#cbd5e1', '#9ca3af', '#6b7280'];
        let curPct = 0;
        const outsideItems = [];
        for (let i = 0; i < o.segments.length; i++) {
          const seg = o.segments[i];
          const startDeg = -90 + curPct * 3.6;
          const endDeg = -90 + (curPct + seg.pct) * 3.6;
          const fill = seg.color || defaultColors[i % defaultColors.length];
          s += PT.path(PT.sectorPath(cx, cy, r, startDeg, endDeg), { fill, stroke: '#222222', 'stroke-width': 1.3 });
          const midDeg = (startDeg + endDeg) / 2;
          const midRad = (midDeg * Math.PI) / 180;
          if (seg.outside === true || seg.pct <= 10) {
            outsideItems.push({ seg, midDeg, midRad });
          } else {
            const lr = r * 0.57;
            const lx = cx + lr * Math.cos(midRad);
            const ly = cy + lr * Math.sin(midRad);
            s += PT.haloText(lx, ly - 7, seg.label, { 'font-size': o.fontSize, 'font-weight': '600', haloWidth: 3.5 });
            s += PT.haloText(lx, ly + 8, `(${seg.pct}%)`, { 'font-size': o.fontSize - 1, 'font-weight': '500', haloWidth: 3.5 });
          }
          curPct += seg.pct;
        }
        // Outside leader labels (typically near top-left 90%~100%)
        outsideItems.sort((a, b) => Math.sin(a.midRad) - Math.sin(b.midRad));
        outsideItems.forEach((item, idx) => {
          const { seg, midRad } = item;
          const x1 = cx + r * 0.82 * Math.cos(midRad);
          const y1 = cy + r * 0.82 * Math.sin(midRad);
          const side = Math.cos(midRad) < 0 ? -1 : 1;
          const lx = cx + side * (r + (side < 0 ? 48 : 36));
          const ly = cy - r - 4 + idx * 30;
          const elbowX = cx + side * (r + 14);
          const lineEndX = lx - side * (side < 0 ? 24 : 18);
          s += PT.polyline([[x1, y1], [elbowX, ly], [lineEndX, ly]], { stroke: '#222222', 'stroke-width': 1.1 });
          s += PT.haloText(lx, ly - 6, seg.label, { 'font-size': o.fontSize - 0.5, 'font-weight': '600', haloWidth: 3 });
          s += PT.haloText(lx, ly + 8, `(${seg.pct}%)`, { 'font-size': o.fontSize - 1.5, 'font-weight': '500', haloWidth: 3 });
        });
      }

      // Circumference ticks (5% and optional 1%)
      for (let i = 0; i < 100; i++) {
        if (!o.show1Ticks && i % 5 !== 0) continue;
        const a = ((-90 + i * 3.6) * Math.PI) / 180;
        const len = i % 25 === 0 ? 8 : (i % 5 === 0 ? 5.5 : 2.8);
        const sw = i % 25 === 0 ? 1.5 : (i % 5 === 0 ? 1.1 : 0.65);
        s += PT.line(cx + r * Math.cos(a), cy + r * Math.sin(a), cx + (r - len) * Math.cos(a), cy + (r - len) * Math.sin(a), { stroke: '#222222', 'stroke-width': sw });
      }
      // Outer circle crisp border
      s += PT.circle(cx, cy, r, { fill: 'none', stroke: '#222222', 'stroke-width': 1.6 });

      // 0, 25, 50, 75 labels
      s += PT.haloText(cx, cy - r - 12, '0', { 'font-size': 12.5, 'font-weight': '600', haloWidth: 3 });
      s += PT.haloText(cx + r + 15, cy, '25', { 'font-size': 12.5, 'font-weight': '600', haloWidth: 3 });
      s += PT.haloText(cx, cy + r + 14, '50', { 'font-size': 12.5, 'font-weight': '600', haloWidth: 3 });
      s += PT.haloText(cx - r - 15, cy, '75', { 'font-size': 12.5, 'font-weight': '600', haloWidth: 3 });

      return s;
    },

    pieGraph(opts) {
      const o = Object.assign({ r: 78, title: '' }, opts);
      const w = o.r * 2 + 150;
      const h = o.r * 2 + (o.title ? 96 : 64);
      const cx = w / 2;
      const cy = (o.title ? 54 : 32) + o.r;
      const body = PT.pieGraphGroup(cx, cy, o.r, o);
      return PT.svg(w, h, body, { bg: '#ffffff' });
    },

    // Strategy B U110: Clean labeled trays with colored circular tokens + weight label
    tokenBoxes(boxes, opts) {
      const o = Object.assign({ boxW: 130, boxH: 100, gap: 44, pad: 20 }, opts);
      const w = o.pad * 2 + boxes.length * o.boxW + (boxes.length - 1) * o.gap;
      const h = o.pad * 2 + o.boxH + 46;
      let s = '';
      boxes.forEach((b, idx) => {
        const bx = o.pad + idx * (o.boxW + o.gap);
        const by = o.pad + 18;
        // Container label badge
        s += PT.rect(bx + o.boxW / 2 - 26, o.pad - 4, 52, 22, { fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 1.3, rx: 11, ry: 11 });
        s += PT.text(bx + o.boxW / 2, o.pad + 7, b.name || '', { 'font-size': 12.5, 'font-weight': '700', fill: '#1e293b' });
        // Clean geometric container
        s += PT.rect(bx, by, o.boxW, o.boxH, { fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8, rx: 12, ry: 12 });
        // Arrange circular tokens neatly inside
        const cnt = b.count || 5;
        const cols = cnt <= 4 ? 2 : (cnt <= 6 ? 3 : 4);
        const rows = Math.ceil(cnt / cols);
        const cellW = (o.boxW - 20) / cols;
        const cellH = (o.boxH - 20) / rows;
        const r = Math.min(13, cellW * 0.36, cellH * 0.36);
        for (let k = 0; k < cnt; k++) {
          const rr = Math.floor(k / cols);
          const cc = k % cols;
          const inThisRow = rr === rows - 1 ? (cnt - rr * cols) : cols;
          const rowStartX = bx + o.boxW / 2 - ((inThisRow - 1) * cellW) / 2;
          const cx = rowStartX + cc * cellW;
          const cy = by + 10 + (rr + 0.5) * cellH;
          s += PT.circle(cx, cy, r, { fill: b.color || '#ef4444', stroke: '#1e293b', 'stroke-width': 1.3 });
          s += PT.circle(cx - r * 0.3, cy - r * 0.3, r * 0.25, { fill: '#ffffff', stroke: 'none', opacity: 0.65 });
        }
        // Weight label below
        s += PT.text(bx + o.boxW / 2, by + o.boxH + 20, b.weightLabel || '', { 'font-size': 15, 'font-weight': '700', fill: '#111111' });
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    },

    // Strategy A U117: Geometric star cards + storage trays (replacing roses & vases)
    starCardsAndBoxes(cardCount, boxCount, opts) {
      const o = Object.assign({ pad: 18 }, opts);
      const cols = Math.ceil(cardCount / 2);
      const cardW = 34, cardH = 42, cGap = 8;
      const leftW = cols * cardW + (cols - 1) * cGap;
      const boxW = 38, boxH = 54, bGap = 12;
      const rightW = boxCount * boxW + (boxCount - 1) * bGap;
      const midGap = 36;
      const w = o.pad * 2 + leftW + midGap + rightW;
      const h = o.pad * 2 + 120;
      let s = '';

      // Helper for 5-point star polygon
      const starPts = (cx, cy, ro, ri) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const rr = i % 2 === 0 ? ro : ri;
          pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
        }
        return pts;
      };

      // Draw star cards in 2 rows
      for (let i = 0; i < cardCount; i++) {
        const row = i < cols ? 0 : 1;
        const col = i < cols ? i : i - cols;
        const rowCount = row === 0 ? cols : (cardCount - cols);
        const rowStartX = o.pad + (leftW - (rowCount * cardW + (rowCount - 1) * cGap)) / 2;
        const x = rowStartX + col * (cardW + cGap);
        const y = o.pad + 6 + row * (cardH + 10);
        s += PT.rect(x, y, cardW, cardH, { fill: '#fffbeb', stroke: '#b45309', 'stroke-width': 1.5, rx: 5, ry: 5 });
        s += PT.polygon(starPts(x + cardW / 2, y + cardH / 2, 11, 5), { fill: '#f59e0b', stroke: '#92400e', 'stroke-width': 1.1 });
      }
      s += PT.text(o.pad + leftW / 2, h - 14, `별 카드 ${cardCount}장`, { 'font-size': 12.5, 'font-weight': '600', fill: '#334155' });

      // Divider
      const divX = o.pad + leftW + midGap / 2;
      s += PT.dashedLine(divX, o.pad + 4, divX, h - 28, { stroke: '#cbd5e1', 'stroke-width': 1.2 });

      // Draw storage trays/boxes
      const rx0 = o.pad + leftW + midGap;
      const by = o.pad + 26;
      for (let j = 0; j < boxCount; j++) {
        const x = rx0 + j * (boxW + bGap);
        // Back rim
        s += PT.rect(x + 3, by - 6, boxW - 6, 8, { fill: '#bae6fd', stroke: '#0369a1', 'stroke-width': 1.3, rx: 2, ry: 2 });
        // Front box body
        s += PT.rect(x, by, boxW, boxH, { fill: '#e0f2fe', stroke: '#0369a1', 'stroke-width': 1.6, rx: 4, ry: 4 });
        s += PT.rect(x + 9, by + 18, boxW - 18, 8, { fill: '#ffffff', stroke: '#0369a1', 'stroke-width': 1.1, rx: 3, ry: 3 });
      }
      s += PT.text(rx0 + rightW / 2, h - 14, `상자 ${boxCount}개`, { 'font-size': 12.5, 'font-weight': '600', fill: '#334155' });

      return PT.svg(w, h, s, { bg: '#ffffff' });
    },

    // Strategy A U218: Clean geometric cylindrical mug with angular D-handle & viewing arrow
    mug3D(opts) {
      const o = Object.assign({
        handleSide: 'right', // 'right' | 'left'
        arrowSide: 'left',   // 'left' | 'right'
        bodyColor: '#e0f2fe',
        bandColor: '#0284c7',
        handleColor: '#0369a1',
        rimColor: '#bae6fd',
      }, opts);
      const w = 260, h = 140;
      const cx = o.arrowSide === 'left' ? 148 : 112;
      const topY = 34, botY = 112, rx = 38, ry = 10;
      let s = '';

      // Viewing direction arrow
      if (o.arrowSide === 'left') {
        s += PT.line(36, 74, 82, 74, { stroke: '#111111', 'stroke-width': 4.5 });
        s += PT.polygon([[94, 74], [76, 62], [76, 86]], { fill: '#111111', stroke: 'none' });
      } else {
        s += PT.line(178, 74, 224, 74, { stroke: '#111111', 'stroke-width': 4.5 });
        s += PT.polygon([[166, 74], [184, 62], [184, 86]], { fill: '#111111', stroke: 'none' });
      }

      // Angular D-handle
      const hs = o.handleSide === 'right' ? 1 : -1;
      const hx0 = cx + hs * rx;
      const hx1 = cx + hs * (rx + 22);
      s += PT.path(
        `M ${n(hx0)} ${n(topY + 14)} L ${n(hx1)} ${n(topY + 14)} Q ${n(hx1 + hs * 8)} ${n(topY + 14)} ${n(hx1 + hs * 8)} ${n(topY + 24)} L ${n(hx1 + hs * 8)} ${n(botY - 22)} Q ${n(hx1 + hs * 8)} ${n(botY - 12)} ${n(hx1)} ${n(botY - 12)} L ${n(hx0)} ${n(botY - 12)}`,
        { fill: 'none', stroke: o.handleColor, 'stroke-width': 7.5, 'stroke-linejoin': 'round' }
      );
      s += PT.path(
        `M ${n(hx0)} ${n(topY + 14)} L ${n(hx1)} ${n(topY + 14)} Q ${n(hx1 + hs * 8)} ${n(topY + 14)} ${n(hx1 + hs * 8)} ${n(topY + 24)} L ${n(hx1 + hs * 8)} ${n(botY - 22)} Q ${n(hx1 + hs * 8)} ${n(botY - 12)} ${n(hx1)} ${n(botY - 12)} L ${n(hx0)} ${n(botY - 12)}`,
        { fill: 'none', stroke: '#ffffff', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }
      );

      // Mug body (cylinder)
      s += PT.path(
        `M ${n(cx - rx)} ${n(topY)} L ${n(cx - rx)} ${n(botY)} A ${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(botY)} L ${n(cx + rx)} ${n(topY)} Z`,
        { fill: o.bodyColor, stroke: '#1e293b', 'stroke-width': 1.8 }
      );
      // Geometric horizontal stripe band (copyright-safe replacement for hearts)
      const bandTop = topY + 22, bandBot = topY + 36;
      s += PT.path(
        `M ${n(cx - rx)} ${n(bandTop)} A ${n(rx)} ${n(ry)} 0 0 0 ${n(cx + rx)} ${n(bandTop)} L ${n(cx + rx)} ${n(bandBot)} A ${n(rx)} ${n(ry)} 0 0 1 ${n(cx - rx)} ${n(bandBot)} Z`,
        { fill: o.bandColor, stroke: '#1e293b', 'stroke-width': 1.1 }
      );
      // Geometric diamond markers inside band
      for (const frac of [-0.55, 0, 0.55]) {
        const dx = cx + rx * frac;
        const dy = (bandTop + bandBot) / 2 + ry * (1 - frac * frac) * 0.75;
        s += PT.polygon([[dx, dy - 4], [dx + 4, dy], [dx, dy + 4], [dx - 4, dy]], { fill: '#ffffff', stroke: 'none' });
      }
      // Top rim ellipse
      s += PT.ellipse(cx, topY, rx, ry, { fill: o.rimColor, stroke: '#1e293b', 'stroke-width': 1.8 });
      s += PT.ellipse(cx, topY, rx - 6, ry - 3, { fill: '#f8fafc', stroke: '#64748b', 'stroke-width': 1.0 });

      return PT.svg(w, h, s, { bg: '#ffffff' });
    },
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PT;
  }
  if (global) {
    global.PT = PT;
  }
})(typeof window !== 'undefined' ? window : globalThis);


  // 2. Picture_Tool Templates (TPL_U001 ~ TPL_U192)
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U001",
    img_ids: ["U001"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 4등분 모델 (3÷4)",
    defaultParams: {
      "count": 3,
      "rows": 2,
      "cols": 2,
      "size": 70,
      "gap": 28
    },
    variationParams: {
      "count": 2,
      "rows": 2,
      "cols": 2,
      "size": 70,
      "gap": 32
    },
    render: function render(p, PT) {
    const sz = p.size || 70, gap = p.gap || 28, pad = 16;
    const w = pad * 2 + p.count * sz + (p.count - 1) * gap;
    const h = pad * 2 + sz;
    let s = '';
    for (let k = 0; k < p.count; k++) {
      const x = pad + k * (sz + gap), y = pad;
      s += PT.rect(x, y, sz, sz, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.8 });
      for (let r = 1; r < p.rows; r++) {
        s += PT.dashedLine(x, y + (sz * r) / p.rows, x + sz, y + (sz * r) / p.rows, { stroke: '#444444', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      for (let c = 1; c < p.cols; c++) {
        s += PT.dashedLine(x + (sz * c) / p.cols, y, x + (sz * c) / p.cols, y + sz, { stroke: '#444444', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
    }
    return PT.svg(w, h, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U002",
    img_ids: ["U002"],
    classification: "STD",
    strategy: "STD",
    title: "나눗셈 화살표 식 (1 ÷ 7)",
    defaultParams: {
      "boxes": [
        {
          "val": "1"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 7"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "val": "3"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 5"
      ]
    },
    render: function render(p, PT) {
    return PT.opFlow(p.boxes, p.ops);
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U003",
    img_ids: ["U003"],
    classification: "STD",
    strategy: "STD",
    title: "나눗셈 화살표 식 (8 ÷ 11)",
    defaultParams: {
      "boxes": [
        {
          "val": "8"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 11"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "val": "5"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 9"
      ]
    },
    render: function render(p, PT) {
    return PT.opFlow(p.boxes, p.ops);
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U004",
    img_ids: ["U004"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (7)",
    defaultParams: {
      "num": 7,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 5,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U005",
    img_ids: ["U005"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (8)",
    defaultParams: {
      "num": 8,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 4,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U006",
    img_ids: ["U006"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (9)",
    defaultParams: {
      "num": 9,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 3,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U007",
    img_ids: ["U007"],
    classification: "STD",
    strategy: "STD",
    title: "원 4등분 분수 모델 (1/4)",
    defaultParams: {
      "parts": 4,
      "shadedIdx": [
        2
      ],
      "startDeg": 0,
      "r": 72,
      "fill": "#999999"
    },
    variationParams: {
      "parts": 6,
      "shadedIdx": [
        3
      ],
      "startDeg": 0,
      "r": 72,
      "fill": "#999999"
    },
    render: function render(p, PT) {
    const r = p.r || 72, pad = 18;
    const cx = pad + r, cy = pad + r;
    const step = 360 / p.parts;
    let s = '';
    for (const idx of (p.shadedIdx || [])) {
      const a1 = p.startDeg + idx * step;
      const a2 = a1 + step;
      s += PT.path(PT.sectorPath(cx, cy, r, a1, a2), { fill: p.fill || '#999999', stroke: 'none' });
    }
    for (let i = 0; i < p.parts; i++) {
      const rad = ((p.startDeg + i * step) * Math.PI) / 180;
      s += PT.dashedLine(cx, cy, cx + r * Math.cos(rad), cy + r * Math.sin(rad), { stroke: '#333333', 'stroke-width': 1.3, 'stroke-dasharray': '4,3' });
    }
    s += PT.circle(cx, cy, r, { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });
    return PT.svg(cx * 2, cy * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U008",
    img_ids: ["U008"],
    classification: "STD",
    strategy: "STD",
    title: "나눗셈 화살표 식 (8 ÷ 6)",
    defaultParams: {
      "boxes": [
        {
          "val": "8"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 6"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "val": "10"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 4"
      ]
    },
    render: function render(p, PT) { return PT.opFlow(p.boxes, p.ops); }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U009",
    img_ids: ["U009"],
    classification: "STD",
    strategy: "STD",
    title: "분수 나눗셈 화살표 식 (5/13 ÷ 7)",
    defaultParams: {
      "boxes": [
        {
          "num": 5,
          "den": 13
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 7"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "num": 3,
          "den": 11
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 4"
      ]
    },
    render: function render(p, PT) { return PT.opFlow(p.boxes, p.ops); }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U010",
    img_ids: ["U010"],
    classification: "STD",
    strategy: "STD",
    title: "넓이가 주어진 직사각형 (6과 2/5 m²)",
    defaultParams: {
      "whole": 6,
      "num": 2,
      "den": 5,
      "areaUnit": "m²",
      "heightLabel": "2 m",
      "widthUnit": "m",
      "rectW": 165,
      "rectH": 92,
      "fill": "#c8cc00"
    },
    variationParams: {
      "whole": 5,
      "num": 1,
      "den": 4,
      "areaUnit": "m²",
      "heightLabel": "3 m",
      "widthUnit": "m",
      "rectW": 155,
      "rectH": 96,
      "fill": "#d6d936"
    },
    render: function render(p, PT) {
    const x0 = 26, y0 = 22, rw = p.rectW || 165, rh = p.rectH || 92;
    const w = x0 + rw + 76, h = y0 + rh + 62;
    let s = '';
    s += PT.rect(x0, y0, rw, rh, { fill: p.fill || '#c8cc00', stroke: '#222222', 'stroke-width': 1.7 });
    s += PT.mixedFraction(x0 + rw / 2, y0 + rh / 2, p.whole, p.num, p.den, p.areaUnit, { fontSize: 18, fracSize: 14 });
    // Right dim arc (height)
    s += PT.dimArc(x0 + rw, y0, x0 + rw, y0 + rh, p.heightLabel, { bulge: -20, fontSize: 15 });
    // Bottom dim arc (blank width)
    s += PT.dimArc(x0, y0 + rh, x0 + rw, y0 + rh, '', { bulge: 24, blankBox: true, blankW: 40, blankH: 26, blankUnit: p.widthUnit || 'm', fontSize: 15 });
    return PT.svg(w, h, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U011",
    img_ids: ["U011"],
    classification: "STD",
    strategy: "STD",
    title: "띠 모델 6등분 (1÷6)",
    defaultParams: {
      "parts": 6,
      "w": 288,
      "h": 32
    },
    variationParams: {
      "parts": 5,
      "w": 270,
      "h": 32
    },
    render: function render(p, PT) {
    const pad = 16, bw = p.w || 288, bh = p.h || 32;
    let s = PT.rect(pad, pad, bw, bh, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.7 });
    for (let i = 1; i < p.parts; i++) {
      const x = pad + (bw * i) / p.parts;
      s += PT.dashedLine(x, pad, x, pad + bh, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
    }
    return PT.svg(bw + pad * 2, bh + pad * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U012",
    img_ids: ["U012"],
    classification: "STD",
    strategy: "STD",
    title: "곱셈 역산 화살표 식 (□ × 7 = 5)",
    defaultParams: {
      "boxes": [
        {
          "blank": true
        },
        {
          "val": "5"
        }
      ],
      "ops": [
        "× 7"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "blank": true
        },
        {
          "val": "9"
        }
      ],
      "ops": [
        "× 4"
      ]
    },
    render: function render(p, PT) { return PT.opFlow(p.boxes, p.ops); }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U013",
    img_ids: ["U013"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 4등분 색칠 모델 (1/4)",
    defaultParams: {
      "rows": 2,
      "cols": 2,
      "shaded": [
        [
          0,
          0
        ]
      ],
      "size": 120,
      "fill": "#999999"
    },
    variationParams: {
      "rows": 2,
      "cols": 3,
      "shaded": [
        [
          0,
          0
        ]
      ],
      "size": 120,
      "fill": "#999999"
    },
    render: function render(p, PT) {
    const pad = 18, sz = p.size || 120;
    const cw = sz / p.cols, ch = sz / p.rows;
    let s = PT.rect(pad, pad, sz, sz, { fill: '#ffffff', stroke: 'none' });
    for (const [r, c] of (p.shaded || [])) {
      s += PT.rect(pad + c * cw, pad + r * ch, cw, ch, { fill: p.fill || '#999999', stroke: 'none' });
    }
    for (let r = 1; r < p.rows; r++) {
      s += PT.dashedLine(pad, pad + r * ch, pad + sz, pad + r * ch, { stroke: '#333333', 'stroke-width': 1.3, 'stroke-dasharray': '4,3' });
    }
    for (let c = 1; c < p.cols; c++) {
      s += PT.dashedLine(pad + c * cw, pad, pad + c * cw, pad + sz, { stroke: '#333333', 'stroke-width': 1.3, 'stroke-dasharray': '4,3' });
    }
    s += PT.rect(pad, pad, sz, sz, { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
    return PT.svg(sz + pad * 2, sz + pad * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U014",
    img_ids: ["U014"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (2)",
    defaultParams: {
      "num": 2,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 5,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U015",
    img_ids: ["U015"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (6)",
    defaultParams: {
      "num": 6,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 7,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U016",
    img_ids: ["U016"],
    classification: "STD",
    strategy: "STD",
    title: "밑변이 주어진 평행사변형 (4 cm)",
    defaultParams: {
      "baseLabel": "4 cm",
      "baseW": 165,
      "h": 48,
      "skew": 22
    },
    variationParams: {
      "baseLabel": "6 cm",
      "baseW": 180,
      "h": 52,
      "skew": 24
    },
    render: function render(p, PT) {
    const padX = 28, padY = 20, bw = p.baseW || 165, bh = p.h || 48, sk = p.skew || 22;
    const x0 = padX, y0 = padY;
    const pts = [[x0 + sk, y0], [x0 + sk + bw, y0], [x0 + bw, y0 + bh], [x0, y0 + bh]];
    let s = PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.dimArc(x0, y0 + bh, x0 + bw, y0 + bh, p.baseLabel, { bulge: 20, fontSize: 16 });
    return PT.svg(padX * 2 + bw + sk, padY + bh + 44, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U017",
    img_ids: ["U017"],
    classification: "STD",
    strategy: "STD",
    title: "분수 나눗셈의 곱셈 전환 그림 (1/5 ÷ 2)",
    defaultParams: {
      "cols": 5,
      "divBy": 2,
      "shadedCols": 1
    },
    variationParams: {
      "cols": 4,
      "divBy": 3,
      "shadedCols": 1
    },
    render: function render(p, PT) {
    const pad = 16, bw = 115, bh = 74, gap = 46;
    const w = pad * 2 + bw * 2 + gap, h = pad * 2 + bh;
    const cw = bw / p.cols;
    const defs = `<pattern id="hatchU17" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#b03a2e" stroke-width="1.6"/>
    </pattern>`;
    let s = '';
    // Left box
    s += PT.rect(pad, pad, bw, bh, { fill: '#ffffff', stroke: 'none' });
    s += PT.rect(pad, pad, cw * p.shadedCols, bh, { fill: '#999999', stroke: 'none' });
    for (let c = 1; c < p.cols; c++) {
      s += PT.dashedLine(pad + c * cw, pad, pad + c * cw, pad + bh, { stroke: '#444444', 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
    }
    s += PT.rect(pad, pad, bw, bh, { fill: 'none', stroke: '#222222', 'stroke-width': 1.6 });

    // Middle arrow
    const ax1 = pad + bw + 12, ax2 = pad + bw + gap - 12, ay = pad + bh / 2;
    s += PT.arrow(ax1, ay, ax2, ay, { stroke: '#777777', 'stroke-width': 3.5, headLen: 9 });

    // Right box
    const rx = pad + bw + gap;
    const rh = bh / p.divBy;
    s += PT.rect(rx, pad, bw, bh, { fill: '#ffffff', stroke: 'none' });
    // Shaded column
    s += PT.rect(rx, pad, cw * p.shadedCols, bh, { fill: '#999999', stroke: 'none' });
    // Top row of shaded column gets hatch + tint
    s += PT.rect(rx, pad, cw * p.shadedCols, rh, { fill: '#c48f88', stroke: 'none' });
    s += PT.rect(rx, pad, cw * p.shadedCols, rh, { fill: 'url(#hatchU17)', stroke: 'none' });
    for (let c = 1; c < p.cols; c++) {
      s += PT.dashedLine(rx + c * cw, pad, rx + c * cw, pad + bh, { stroke: '#444444', 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
    }
    for (let r = 1; r < p.divBy; r++) {
      s += PT.dashedLine(rx, pad + r * rh, rx + bw, pad + r * rh, { stroke: '#444444', 'stroke-width': 1.1, 'stroke-dasharray': '3,3' });
    }
    s += PT.rect(rx, pad, bw, bh, { fill: 'none', stroke: '#222222', 'stroke-width': 1.6 });
    return PT.svg(w, h, s, { bg: '#ffffff', defs });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U018",
    img_ids: ["U018"],
    classification: "STD",
    strategy: "STD",
    title: "원기둥",
    defaultParams: {
      "w": 180,
      "h": 200,
      "rx": 56,
      "ry": 17,
      "cylH": 132,
      "gid": "u18d"
    },
    variationParams: {
      "w": 180,
      "h": 200,
      "rx": 64,
      "ry": 18,
      "cylH": 108,
      "gid": "u18v"
    },
    render: function render(p, PT) {
  const w = p.w || 180, h = p.h || 200;
  const res = PT.cylinder3D(w / 2, h / 2, p.rx, p.ry, p.cylH, { gradId: 'g_' + p.gid });
  return PT.svg(w, h, res.body, { bg: '#ffffff', defs: res.defs });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U019",
    img_ids: ["U019"],
    classification: "STD",
    strategy: "STD",
    title: "거꾸로 선 사각뿔",
    defaultParams: {
      "w": 190,
      "h": 200,
      "basePts": [
        [
          32,
          42
        ],
        [
          114,
          28
        ],
        [
          158,
          62
        ],
        [
          74,
          78
        ]
      ],
      "apex": [
        96,
        178
      ]
    },
    variationParams: {
      "w": 190,
      "h": 200,
      "basePts": [
        [
          36,
          46
        ],
        [
          116,
          32
        ],
        [
          154,
          64
        ],
        [
          76,
          80
        ]
      ],
      "apex": [
        95,
        172
      ]
    },
    render: function render(p, PT) {
    const [pL, pT, pR, pB] = p.basePts; // pL=left, pT=top-front-ish? Wait: in U019, pB is hidden back or front?
    // Look at U019 original: top-left (pL), top-right-ish (pT), right (pR) are visible; front-middle-upper vertex is pT!
    // Actually in U019 original: apex is at bottom; top quadrilateral has 4 vertices:
    // Left (32,42), Top-front (116,28), Right (158,64), and Hidden-back (76,74) -> dashed edges to Left, Right, Apex!
    // Wait: let's look closely at U019 original:
    // Front 2 faces: Left-Top-Apex (light gray) and Top-Right-Apex (darker gray)!
    // And the back vertex (inside, around x=76, y=72) connects via DASHED lines to Left, Right, and Apex!
    const ap = p.apex;
    let s = '';
    s += PT.polygon([pL, pT, ap], { fill: '#bdbdbd', stroke: 'none' });
    s += PT.polygon([pT, pR, ap], { fill: '#8e8e8e', stroke: 'none' });
    // Hidden back edges (dashed)
    s += PT.dashedLine(pL[0], pL[1], pB[0], pB[1], { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.dashedLine(pB[0], pB[1], pR[0], pR[1], { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.dashedLine(pB[0], pB[1], ap[0], ap[1], { stroke: '#111111', 'stroke-width': 1.4 });
    // Visible edges (solid)
    s += PT.polygon([pL, pT, ap], { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });
    s += PT.polygon([pT, pR, ap], { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });
    return PT.svg(p.w || 190, p.h || 200, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U020",
    img_ids: ["U020"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 3,
      "rx": 66,
      "ry": 30,
      "startDeg": 90,
      "topY": 44,
      "prismH": 118
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 3,
      "rx": 58,
      "ry": 26,
      "startDeg": 90,
      "topY": 48,
      "prismH": 104
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U021",
    img_ids: ["U021"],
    classification: "STD",
    strategy: "STD",
    title: "육각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 62,
      "ry": 30,
      "startDeg": 60,
      "topY": 46,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 66,
      "ry": 28,
      "startDeg": 60,
      "topY": 54,
      "prismH": 96
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U022",
    img_ids: ["U022"],
    classification: "STD",
    strategy: "STD",
    title: "원뿔",
    defaultParams: {
      "w": 180,
      "h": 200,
      "rx": 54,
      "ry": 18,
      "coneH": 146,
      "gid": "u22d"
    },
    variationParams: {
      "w": 180,
      "h": 200,
      "rx": 64,
      "ry": 20,
      "coneH": 126,
      "gid": "u22v"
    },
    render: function render(p, PT) {
  const w = p.w || 180, h = p.h || 200;
  const res = PT.cone3D(w / 2, h / 2 + 4, p.rx, p.ry, p.coneH, { gradId: 'g_' + p.gid });
  return PT.svg(w, h, res.body, { bg: '#ffffff', defs: res.defs });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U023",
    img_ids: ["U023"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 64,
      "ry": 30,
      "startDeg": 54,
      "topY": 48,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 58,
      "ry": 27,
      "startDeg": 54,
      "topY": 52,
      "prismH": 102
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U024",
    img_ids: ["U024"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          22
        ],
        [
          154,
          42
        ],
        [
          95,
          68
        ],
        [
          36,
          46
        ]
      ],
      "prismH": 114
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          28
        ],
        [
          150,
          46
        ],
        [
          95,
          70
        ],
        [
          40,
          50
        ]
      ],
      "prismH": 102
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U025",
    img_ids: ["U025"],
    classification: "STD",
    strategy: "STD",
    title: "밑면이 사다리꼴인 사각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          36,
          26
        ],
        [
          154,
          26
        ],
        [
          118,
          66
        ],
        [
          72,
          66
        ]
      ],
      "prismH": 114
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          42,
          30
        ],
        [
          148,
          30
        ],
        [
          118,
          68
        ],
        [
          72,
          68
        ]
      ],
      "prismH": 104
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U026",
    img_ids: ["U026"],
    classification: "STD",
    strategy: "STD",
    title: "육각기둥 (높은 형태)",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 58,
      "ry": 28,
      "startDeg": 60,
      "topY": 44,
      "prismH": 118
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 64,
      "ry": 26,
      "startDeg": 60,
      "topY": 52,
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U027",
    img_ids: ["U027"],
    classification: "STD",
    strategy: "STD",
    title: "밑면이 색칠된 사각기둥 (꼭짓점 ㄱ~ㅇ)",
    defaultParams: {
      "w": 230,
      "h": 210,
      "x0": 56,
      "y0": 54,
      "bw": 90,
      "bh": 106,
      "dx": 28,
      "dy": -26,
      "shadeFront": true,
      "labels": [
        "ㄱ",
        "ㄴ",
        "ㄷ",
        "ㄹ",
        "ㅁ",
        "ㅂ",
        "ㅅ",
        "ㅇ"
      ]
    },
    variationParams: {
      "w": 230,
      "h": 210,
      "x0": 50,
      "y0": 58,
      "bw": 104,
      "bh": 94,
      "dx": 30,
      "dy": -24,
      "shadeFront": true,
      "labels": [
        "ㄱ",
        "ㄴ",
        "ㄷ",
        "ㄹ",
        "ㅁ",
        "ㅂ",
        "ㅅ",
        "ㅇ"
      ]
    },
    render: function render(p, PT) {
    const { x0, y0, bw, bh, dx, dy } = p;
    // Front face: ㄱ(TL), ㄴ(BL), ㄷ(BR), ㄹ(TR)
    // Back face: ㅁ(TL), ㅂ(BL), ㅅ(BR), ㅇ(TR)
    const fTL = [x0, y0], fTR = [x0 + bw, y0], fBR = [x0 + bw, y0 + bh], fBL = [x0, y0 + bh];
    const bTL = [x0 + dx, y0 + dy], bTR = [x0 + bw + dx, y0 + dy], bBR = [x0 + bw + dx, y0 + bh + dy], bBL = [x0 + dx, y0 + bh + dy];
    let s = '';
    if (p.shadeFront) {
      s += PT.polygon([fTL, fTR, fBR, fBL], { fill: '#666666', stroke: 'none' });
    }
    // Hidden edges
    s += PT.dashedLine(bTL[0], bTL[1], bBL[0], bBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], fBL[0], fBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], bBR[0], bBR[1]);
    // Visible edges
    s += PT.polygon([fTL, fTR, fBR, fBL], { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });
    s += PT.polyline([fTL, bTL, bTR, fTR], { stroke: '#111111', 'stroke-width': 1.9 });
    s += PT.polyline([bTR, bBR, fBR], { stroke: '#111111', 'stroke-width': 1.9 });
    // Labels: ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅅ, ㅇ
    const L = p.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'];
    s += PT.haloText(fTL[0] - 14, fTL[1] - 4, L[0], { 'font-size': 15 });
    s += PT.haloText(fBL[0] - 14, fBL[1] + 10, L[1], { 'font-size': 15 });
    s += PT.haloText(fBR[0] + 6, fBR[1] + 14, L[2], { 'font-size': 15 });
    s += PT.haloText(fTR[0] - 8, fTR[1] - 14, L[3], { 'font-size': 15 });
    s += PT.haloText(bTL[0] - 10, bTL[1] - 14, L[4], { 'font-size': 15 });
    s += PT.haloText(bBL[0] - 14, bBL[1] - 4, L[5], { 'font-size': 15 });
    s += PT.haloText(bBR[0] + 14, bBR[1] + 4, L[6], { 'font-size': 15 });
    s += PT.haloText(bTR[0] + 14, bTR[1] - 8, L[7], { 'font-size': 15 });
    return PT.svg(p.w || 230, p.h || 210, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U028",
    img_ids: ["U028"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥의 구성 요소 화살표 (높이·꼭짓점·모서리)",
    defaultParams: {
      "w": 260,
      "h": 175,
      "x0": 82,
      "y0": 52,
      "bw": 84,
      "bh": 92,
      "dx": 28,
      "dy": -26
    },
    variationParams: {
      "w": 260,
      "h": 175,
      "x0": 76,
      "y0": 54,
      "bw": 96,
      "bh": 86,
      "dx": 26,
      "dy": -24
    },
    render: function render(p, PT) {
    const { x0, y0, bw, bh, dx, dy } = p;
    const fTL = [x0, y0], fTR = [x0 + bw, y0], fBR = [x0 + bw, y0 + bh], fBL = [x0, y0 + bh];
    const bTL = [x0 + dx, y0 + dy], bTR = [x0 + bw + dx, y0 + dy], bBR = [x0 + bw + dx, y0 + bh + dy], bBL = [x0 + dx, y0 + bh + dy];
    let s = '';
    // Hidden edges
    s += PT.dashedLine(bTL[0], bTL[1], bBL[0], bBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], fBL[0], fBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], bBR[0], bBR[1]);
    // Visible edges
    s += PT.polygon([fTL, fTR, fBR, fBL], { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.polyline([fTL, bTL, bTR, fTR], { stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.polyline([bTR, bBR, fBR], { stroke: '#111111', 'stroke-width': 1.8 });

    // Left height auxiliary bracket + purple right angles + arrow
    const hx = x0 - 10;
    s += PT.line(hx - 6, y0, x0, y0, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.line(hx - 6, y0 + bh, x0, y0 + bh, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.line(hx, y0, hx, y0 + bh, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.rightAngle(hx, y0, x0, y0, hx, y0 + bh, 6, { stroke: '#a020a0', 'stroke-width': 1.2 });
    s += PT.rightAngle(hx, y0 + bh, x0, y0 + bh, hx, y0, 6, { stroke: '#a020a0', 'stroke-width': 1.2 });
    s += PT.arrow(hx - 34, y0 + bh / 2, hx - 2, y0 + bh / 2, { stroke: '#111111', 'stroke-width': 1.4, headLen: 7 });

    // Top-right vertex arrow
    s += PT.arrow(bTR[0] + 38, bTR[1], bTR[0] + 3, bTR[1], { stroke: '#111111', 'stroke-width': 1.4, headLen: 7 });
    // Front-right vertical edge arrow
    s += PT.arrow(bTR[0] + 38, y0 + bh * 0.45, fTR[0] + 3, y0 + bh * 0.45, { stroke: '#111111', 'stroke-width': 1.4, headLen: 7 });
    return PT.svg(p.w || 260, p.h || 175, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U029",
    img_ids: ["U029"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 전개도 (십자형)",
    defaultParams: {
      "widths": [
        40,
        72,
        40,
        72
      ],
      "stripH": 72,
      "topAttach": {
        "idx": 1,
        "h": 40
      },
      "botAttach": {
        "idx": 1,
        "h": 40
      }
    },
    variationParams: {
      "widths": [
        36,
        68,
        36,
        68
      ],
      "stripH": 82,
      "topAttach": {
        "idx": 1,
        "h": 36
      },
      "botAttach": {
        "idx": 1,
        "h": 36
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U030",
    img_ids: ["U030"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 전개도 (1번 아래·3번 위)",
    defaultParams: {
      "widths": [
        44,
        58,
        44,
        58
      ],
      "stripH": 64,
      "topAttach": {
        "idx": 2,
        "h": 58
      },
      "botAttach": {
        "idx": 0,
        "h": 58
      }
    },
    variationParams: {
      "widths": [
        40,
        62,
        40,
        62
      ],
      "stripH": 58,
      "topAttach": {
        "idx": 2,
        "h": 62
      },
      "botAttach": {
        "idx": 0,
        "h": 62
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U031",
    img_ids: ["U031"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 전개도 (4번 위·아래)",
    defaultParams: {
      "widths": [
        44,
        44,
        44,
        44
      ],
      "stripH": 58,
      "topAttach": {
        "idx": 3,
        "h": 44
      },
      "botAttach": {
        "idx": 3,
        "h": 44
      }
    },
    variationParams: {
      "widths": [
        40,
        48,
        40,
        48
      ],
      "stripH": 54,
      "topAttach": {
        "idx": 3,
        "h": 40
      },
      "botAttach": {
        "idx": 3,
        "h": 40
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U032",
    img_ids: ["U032"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 오답 전개도 (밑면 크기 불일치)",
    defaultParams: {
      "widths": [
        72,
        32,
        72,
        32
      ],
      "stripH": 72,
      "topAttach": {
        "idx": 0,
        "h": 32
      },
      "botAttach": {
        "idx": 1,
        "h": 32
      }
    },
    variationParams: {
      "widths": [
        68,
        28,
        68,
        28
      ],
      "stripH": 68,
      "topAttach": {
        "idx": 0,
        "h": 28
      },
      "botAttach": {
        "idx": 1,
        "h": 28
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U033",
    img_ids: ["U033"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 전개도 (1번 위·4번 아래)",
    defaultParams: {
      "widths": [
        44,
        44,
        44,
        44
      ],
      "stripH": 44,
      "topAttach": {
        "idx": 0,
        "h": 44
      },
      "botAttach": {
        "idx": 3,
        "h": 44
      }
    },
    variationParams: {
      "widths": [
        40,
        48,
        40,
        48
      ],
      "stripH": 46,
      "topAttach": {
        "idx": 0,
        "h": 48
      },
      "botAttach": {
        "idx": 3,
        "h": 48
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U034",
    img_ids: ["U034"],
    classification: "STD",
    strategy: "STD",
    title: "치수 빈칸이 있는 사각기둥 전개도",
    defaultParams: {
      "widths": [
        64,
        38,
        64,
        38
      ],
      "stripH": 86,
      "topH": 38,
      "botH": 38
    },
    variationParams: {
      "widths": [
        58,
        34,
        58,
        34
      ],
      "stripH": 80,
      "topH": 34,
      "botH": 34
    },
    render: function render(p, PT) {
    const padX = 24, padY = 22;
    const widths = p.widths;
    const ox = padX, oy = padY + p.topH;
    const totalW = widths.reduce((a, b) => a + b, 0);
    const res = PT.rectPrismNet(ox, oy, widths, p.stripH, { idx: 0, h: p.topH }, { idx: 0, h: p.botH });
    let s = res.body;
    const x1 = ox + widths[0], x2 = x1 + widths[1], x3 = x2 + widths[2], x4 = x3 + widths[3];
    // Top blank box: pointing to right side of top flap with short arrow + □ cm
    s += PT.dimArc(x1, oy - p.topH, x1, oy, '', { bulge: -10 });
    s += PT.arrow(x1 + 26, oy - p.topH / 2, x1 + 8, oy - p.topH / 2, { stroke: '#333333', 'stroke-width': 1.2, headLen: 5 });
    s += PT.rect(x1 + 28, oy - p.topH / 2 - 11, 26, 22, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.3 });
    s += PT.text(x1 + 66, oy - p.topH / 2 + 1, 'cm', { 'font-size': 14, 'font-weight': '600' });
    // Right blank box: on right edge (x4, oy .. oy + p.stripH)
    s += PT.dimArc(x4, oy, x4, oy + p.stripH, '', { bulge: -20, blankBox: true, blankW: 26, blankH: 22, blankUnit: 'cm', fontSize: 14 });
    // Bottom blank box: on bottom edge of panel 2 (x2 .. x3, oy + p.stripH)
    s += PT.dimArc(x2, oy + p.stripH, x3, oy + p.stripH, '', { bulge: 22, blankBox: true, blankW: 26, blankH: 22, blankUnit: 'cm', fontSize: 14 });
    return PT.svg(padX + totalW + 84, padY * 2 + p.topH + p.stripH + p.botH + 14, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U035",
    img_ids: ["U035"],
    classification: "STD",
    strategy: "STD",
    title: "치수가 표시된 사각기둥 (2 cm, 8 cm, 6 cm)",
    defaultParams: {
      "w": 230,
      "h": 205,
      "x0": 66,
      "y0": 48,
      "bw": 86,
      "bh": 108,
      "dx": 28,
      "dy": -26,
      "depthLabel": "2 cm",
      "heightLabel": "8 cm",
      "widthLabel": "6 cm"
    },
    variationParams: {
      "w": 230,
      "h": 205,
      "x0": 66,
      "y0": 48,
      "bw": 92,
      "bh": 100,
      "dx": 28,
      "dy": -24,
      "depthLabel": "3 cm",
      "heightLabel": "7 cm",
      "widthLabel": "5 cm"
    },
    render: function render(p, PT) {
    const { x0, y0, bw, bh, dx, dy } = p;
    const fTL = [x0, y0], fTR = [x0 + bw, y0], fBR = [x0 + bw, y0 + bh], fBL = [x0, y0 + bh];
    const bTL = [x0 + dx, y0 + dy], bTR = [x0 + bw + dx, y0 + dy], bBR = [x0 + bw + dx, y0 + bh + dy], bBL = [x0 + dx, y0 + bh + dy];
    let s = '';
    s += PT.dashedLine(bTL[0], bTL[1], bBL[0], bBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], fBL[0], fBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], bBR[0], bBR[1]);
    s += PT.polygon([fTL, fTR, fBR, fBL], { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.polyline([fTL, bTL, bTR, fTR], { stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.polyline([bTR, bBR, fBR], { stroke: '#111111', 'stroke-width': 1.8 });
    // Depth dim arc (top-left edge fTL -> bTL)
    s += PT.dimArc(fTL[0], fTL[1], bTL[0], bTL[1], p.depthLabel, { bulge: -18, fontSize: 15 });
    // Height dim arc (left edge fTL -> fBL)
    s += PT.dimArc(fTL[0], fTL[1], fBL[0], fBL[1], p.heightLabel, { bulge: 24, fontSize: 15 });
    // Width dim arc (bottom front edge fBL -> fBR)
    s += PT.dimArc(fBL[0], fBL[1], fBR[0], fBR[1], p.widthLabel, { bulge: 22, fontSize: 15 });
    return PT.svg(p.w || 230, p.h || 205, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U036",
    img_ids: ["U036"],
    classification: "STD",
    strategy: "STD",
    title: "원뿔",
    defaultParams: {
      "w": 180,
      "h": 200,
      "rx": 56,
      "ry": 20,
      "coneH": 142,
      "gid": "u36d"
    },
    variationParams: {
      "w": 180,
      "h": 200,
      "rx": 48,
      "ry": 17,
      "coneH": 148,
      "gid": "u36v"
    },
    render: function render(p, PT) {
  const w = p.w || 180, h = p.h || 200;
  const res = PT.cone3D(w / 2, h / 2 + 4, p.rx, p.ry, p.coneH, { gradId: 'g_' + p.gid });
  return PT.svg(w, h, res.body, { bg: '#ffffff', defs: res.defs });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U037",
    img_ids: ["U037"],
    classification: "STD",
    strategy: "STD",
    title: "삼각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 3,
      "rx": 68,
      "ry": 28,
      "startDeg": 90,
      "baseY": 152,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 3,
      "rx": 62,
      "ry": 25,
      "startDeg": 90,
      "baseY": 158,
      "apexY": 32
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U038",
    img_ids: ["U038"],
    classification: "STD",
    strategy: "STD",
    title: "사각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          74,
          134
        ],
        [
          156,
          144
        ],
        [
          114,
          180
        ],
        [
          32,
          166
        ]
      ],
      "apex": [
        96,
        24
      ]
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          70,
          136
        ],
        [
          152,
          146
        ],
        [
          116,
          178
        ],
        [
          36,
          164
        ]
      ],
      "apex": [
        94,
        34
      ]
    },
    render: function render(p, PT) {
    const res = PT.pyramidFromBase(p.basePts, p.apex, { shaded: true });
    return PT.svg(p.w || 190, p.h || 205, res.body, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U039",
    img_ids: ["U039"],
    classification: "STD",
    strategy: "STD",
    title: "오각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 66,
      "ry": 26,
      "startDeg": 54,
      "baseY": 158,
      "apexY": 24
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 60,
      "ry": 24,
      "startDeg": 54,
      "baseY": 162,
      "apexY": 34
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U040",
    img_ids: ["U040"],
    classification: "STD",
    strategy: "STD",
    title: "사각뿔대",
    defaultParams: {
      "w": 190,
      "h": 190,
      "topPts": [
        [
          84,
          38
        ],
        [
          114,
          42
        ],
        [
          98,
          56
        ],
        [
          68,
          52
        ]
      ],
      "botPts": [
        [
          64,
          122
        ],
        [
          158,
          134
        ],
        [
          118,
          168
        ],
        [
          26,
          152
        ]
      ]
    },
    variationParams: {
      "w": 190,
      "h": 190,
      "topPts": [
        [
          80,
          44
        ],
        [
          118,
          48
        ],
        [
          102,
          62
        ],
        [
          64,
          58
        ]
      ],
      "botPts": [
        [
          62,
          124
        ],
        [
          156,
          136
        ],
        [
          120,
          166
        ],
        [
          30,
          152
        ]
      ]
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 190;
  const res = PT.frustumFromBases(p.topPts, p.botPts, { shaded: true });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U041",
    img_ids: ["U041"],
    classification: "STD",
    strategy: "STD",
    title: "육각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 6,
      "rx": 66,
      "ry": 26,
      "startDeg": 60,
      "baseY": 158,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 6,
      "rx": 60,
      "ry": 24,
      "startDeg": 60,
      "baseY": 162,
      "apexY": 34
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U042",
    img_ids: ["U042"],
    classification: "STD",
    strategy: "STD",
    title: "꼭짓점이 표시된 사각뿔 (ㄱ~ㅁ)",
    defaultParams: {
      "w": 220,
      "h": 205,
      "basePts": [
        [
          84,
          132
        ],
        [
          164,
          144
        ],
        [
          122,
          176
        ],
        [
          46,
          164
        ]
      ],
      "apex": [
        108,
        32
      ],
      "labels": [
        "ㄱ",
        "ㄴ",
        "ㄷ",
        "ㄹ",
        "ㅁ"
      ]
    },
    variationParams: {
      "w": 220,
      "h": 205,
      "basePts": [
        [
          80,
          134
        ],
        [
          160,
          146
        ],
        [
          120,
          174
        ],
        [
          48,
          162
        ]
      ],
      "apex": [
        104,
        40
      ],
      "labels": [
        "ㄱ",
        "ㄴ",
        "ㄷ",
        "ㄹ",
        "ㅁ"
      ]
    },
    render: function render(p, PT) {
    const res = PT.pyramidFromBase(p.basePts, p.apex, { shaded: true });
    let s = res.body;
    const L = p.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
    const [bBack, bRight, bFront, bLeft] = p.basePts;
    s += PT.haloText(p.apex[0], p.apex[1] - 15, L[0], { 'font-size': 15 });
    s += PT.haloText(bLeft[0] - 14, bLeft[1] + 6, L[1], { 'font-size': 15 });
    s += PT.haloText(bFront[0] + 6, bFront[1] + 15, L[2], { 'font-size': 15 });
    s += PT.haloText(bRight[0] + 14, bRight[1] + 6, L[3], { 'font-size': 15 });
    s += PT.haloText(bBack[0] + 4, bBack[1] + 14, L[4], { 'font-size': 15 });
    return PT.svg(p.w || 220, p.h || 205, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U043",
    img_ids: ["U043"],
    classification: "STD",
    strategy: "STD",
    title: "오각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 64,
      "ry": 25,
      "startDeg": 54,
      "baseY": 160,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 58,
      "ry": 22,
      "startDeg": 54,
      "baseY": 162,
      "apexY": 36
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U044",
    img_ids: ["U044"],
    classification: "STD",
    strategy: "STD",
    title: "육각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 62,
      "ry": 28,
      "startDeg": 60,
      "topY": 46,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 56,
      "ry": 26,
      "startDeg": 60,
      "topY": 52,
      "prismH": 102
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U045",
    img_ids: ["U045"],
    classification: "STD",
    strategy: "STD",
    title: "원기둥",
    defaultParams: {
      "w": 180,
      "h": 200,
      "rx": 56,
      "ry": 17,
      "cylH": 130,
      "gid": "u45d"
    },
    variationParams: {
      "w": 180,
      "h": 200,
      "rx": 50,
      "ry": 15,
      "cylH": 140,
      "gid": "u45v"
    },
    render: function render(p, PT) {
  const w = p.w || 180, h = p.h || 200;
  const res = PT.cylinder3D(w / 2, h / 2, p.rx, p.ry, p.cylH, { gradId: 'g_' + p.gid });
  return PT.svg(w, h, res.body, { bg: '#ffffff', defs: res.defs });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U046",
    img_ids: ["U046"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 64,
      "ry": 28,
      "startDeg": 54,
      "topY": 48,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 58,
      "ry": 25,
      "startDeg": 54,
      "topY": 52,
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U047",
    img_ids: ["U047"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          22
        ],
        [
          154,
          42
        ],
        [
          95,
          68
        ],
        [
          36,
          46
        ]
      ],
      "prismH": 114
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          30
        ],
        [
          150,
          48
        ],
        [
          95,
          72
        ],
        [
          40,
          52
        ]
      ],
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U048",
    img_ids: ["U048"],
    classification: "STD",
    strategy: "STD",
    title: "옆으로 누운 육각기둥",
    defaultParams: {
      "w": 220,
      "h": 170,
      "cx": 64,
      "rx": 40,
      "ry": 54,
      "len": 96
    },
    variationParams: {
      "w": 220,
      "h": 170,
      "cx": 58,
      "rx": 36,
      "ry": 48,
      "len": 110
    },
    render: function render(p, PT) {
  const w = p.w || 220, h = p.h || 170;
  const cx = p.cx || 64, cy = h / 2, rx = p.rx || 42, ry = p.ry || 52, len = p.len || 96;
  // Front hexagon (left)
  const f = [
    [cx - rx, cy - ry * 0.48],
    [cx - rx * 0.35, cy - ry],
    [cx + rx * 0.65, cy - ry],
    [cx + rx, cy - ry * 0.48],
    [cx + rx, cy + ry * 0.48],
    [cx + rx * 0.65, cy + ry],
    [cx - rx * 0.35, cy + ry],
    [cx - rx, cy + ry * 0.48],
  ];
  // Use clean 6-gon on left:
  const hexL = [
    [cx - rx, cy - ry * 0.42],
    [cx - rx * 0.25, cy - ry],
    [cx + rx * 0.75, cy - ry * 0.42],
    [cx + rx * 0.75, cy + ry * 0.42],
    [cx - rx * 0.25, cy + ry],
    [cx - rx, cy + ry * 0.42],
  ];
  const hexR = hexL.map(pt => [pt[0] + len, pt[1]]);
  let s = '';
  // Shaded faces: top-right (1-2), front-right (2-3), bottom-right (3-4), left base (hexL)
  s += PT.polygon([hexL[1], hexR[1], hexR[2], hexL[2]], { fill: '#9a9a9a', stroke: 'none' });
  s += PT.polygon([hexL[2], hexR[2], hexR[3], hexL[3]], { fill: '#6e6e6e', stroke: 'none' });
  s += PT.polygon([hexL[3], hexR[3], hexR[4], hexL[4]], { fill: '#555555', stroke: 'none' });
  s += PT.polygon(hexL, { fill: '#cccccc', stroke: 'none' });
  // Hidden edges (left-back of hexR: 0, 5 and connecting 0, 5)
  s += PT.dashedLine(hexL[0][0], hexL[0][1], hexR[0][0], hexR[0][1]);
  s += PT.dashedLine(hexL[5][0], hexL[5][1], hexR[5][0], hexR[5][1]);
  s += PT.dashedLine(hexR[1][0], hexR[1][1], hexR[0][0], hexR[0][1]);
  s += PT.dashedLine(hexR[0][0], hexR[0][1], hexR[5][0], hexR[5][1]);
  s += PT.dashedLine(hexR[5][0], hexR[5][1], hexR[4][0], hexR[4][1]);
  // Visible edges
  s += PT.polygon(hexL, { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });
  s += PT.polyline([hexR[1], hexR[2], hexR[3], hexR[4]], { stroke: '#111111', 'stroke-width': 1.9 });
  for (const i of [1, 2, 3, 4]) {
    s += PT.line(hexL[i][0], hexL[i][1], hexR[i][0], hexR[i][1], { stroke: '#111111', 'stroke-width': 1.9 });
  }
  return PT.svg(w, h, s, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U049",
    img_ids: ["U049"],
    classification: "STD",
    strategy: "STD",
    title: "각기둥 겨냥도 5개 비교 모음",
    defaultParams: {
      "scale": 1
    },
    variationParams: {
      "scale": 0.92
    },
    render: function render(p, PT) {
    const w = 360, h = 230;
    let s = '';
    // 1) Top-left: lying hex prism (correct)
    {
      const cx = 42, cy = 62, rx = 24 * p.scale, ry = 32 * p.scale, len = 54 * p.scale;
      const hexL = [[cx - rx, cy - ry * 0.42], [cx - rx * 0.25, cy - ry], [cx + rx * 0.75, cy - ry * 0.42], [cx + rx * 0.75, cy + ry * 0.42], [cx - rx * 0.25, cy + ry], [cx - rx, cy + ry * 0.42]];
      const hexR = hexL.map(pt => [pt[0] + len, pt[1]]);
      s += PT.polygon([hexL[1], hexR[1], hexR[2], hexL[2]], { fill: '#9a9a9a', stroke: 'none' });
      s += PT.polygon([hexL[2], hexR[2], hexR[3], hexL[3]], { fill: '#6e6e6e', stroke: 'none' });
      s += PT.polygon([hexL[3], hexR[3], hexR[4], hexL[4]], { fill: '#555555', stroke: 'none' });
      s += PT.polygon(hexL, { fill: '#cccccc', stroke: 'none' });
      s += PT.dashedLine(hexL[0][0], hexL[0][1], hexR[0][0], hexR[0][1], { 'stroke-width': 1.1 });
      s += PT.dashedLine(hexL[5][0], hexL[5][1], hexR[5][0], hexR[5][1], { 'stroke-width': 1.1 });
      s += PT.dashedLine(hexR[1][0], hexR[1][1], hexR[0][0], hexR[0][1], { 'stroke-width': 1.1 });
      s += PT.dashedLine(hexR[0][0], hexR[0][1], hexR[5][0], hexR[5][1], { 'stroke-width': 1.1 });
      s += PT.dashedLine(hexR[5][0], hexR[5][1], hexR[4][0], hexR[4][1], { 'stroke-width': 1.1 });
      s += PT.polygon(hexL, { fill: 'none', stroke: '#111111', 'stroke-width': 1.4 });
      s += PT.polyline([hexR[1], hexR[2], hexR[3], hexR[4]], { stroke: '#111111', 'stroke-width': 1.4 });
      for (const i of [1, 2, 3, 4]) s += PT.line(hexL[i][0], hexL[i][1], hexR[i][0], hexR[i][1], { stroke: '#111111', 'stroke-width': 1.4 });
    }
    // 2) Top-mid: pentagonal prism (all dashed)
    {
      const topPts = PT.basePoly(180, 34, 34 * p.scale, 15 * p.scale, 5, 54);
      s += PT.prismFromBase(topPts, 58 * p.scale, { allDashed: true, sw: 1.4, dashSw: 1.3 }).body;
    }
    // 3) Top-right: triangular prism (flat front, back apex top)
    {
      const topPts = [[272, 42], [336, 42], [304, 24]];
      s += PT.prismFromBase(topPts, 62 * p.scale, { sw: 1.5, dashSw: 1.2 }).body;
    }
    // 4) Bottom-left: rectangular prism (outer side edges dashed)
    {
      const topPts = [[36, 150], [54, 134], [108, 134], [90, 150]];
      s += PT.prismFromBase(topPts, 54 * p.scale, { forceSideOuterDashed: true, sw: 1.4, dashSw: 1.3 }).body;
    }
    // 5) Bottom-mid: triangular prism (top back edge dashed)
    {
      const topPts = PT.basePoly(180, 146, 36 * p.scale, 16 * p.scale, 3, 90);
      s += PT.prismFromBase(topPts, 56 * p.scale, { forceTopBackDashed: true, sw: 1.4, dashSw: 1.3 }).body;
    }
    return PT.svg(w, h, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U050",
    img_ids: ["U050"],
    classification: "STD",
    strategy: "STD",
    title: "잘못된 삼각기둥 겨냥도 (보이지 않는 모서리 실선 오류)",
    defaultParams: {
      "w": 190,
      "h": 205,
      "topPts": [
        [
          42,
          62
        ],
        [
          148,
          62
        ],
        [
          95,
          28
        ]
      ],
      "prismH": 112,
      "allSolid": true
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "topPts": [
        [
          48,
          66
        ],
        [
          142,
          66
        ],
        [
          95,
          32
        ]
      ],
      "prismH": 102,
      "allSolid": true
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U051",
    img_ids: ["U051"],
    classification: "STD",
    strategy: "STD",
    title: "잘못된 사각기둥 겨냥도 (바깥 모서리 점선·바닥 실선 오류)",
    defaultParams: {
      "w": 190,
      "h": 205,
      "topPts": [
        [
          38,
          56
        ],
        [
          70,
          28
        ],
        [
          156,
          28
        ],
        [
          124,
          56
        ]
      ],
      "prismH": 112,
      "forceSideOuterDashed": true,
      "forceBotBackSolid": true
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "topPts": [
        [
          44,
          58
        ],
        [
          74,
          32
        ],
        [
          152,
          32
        ],
        [
          122,
          58
        ]
      ],
      "prismH": 102,
      "forceSideOuterDashed": true,
      "forceBotBackSolid": true
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U052",
    img_ids: ["U052"],
    classification: "STD",
    strategy: "STD",
    title: "잘못된 삼각기둥 겨냥도 (윗면 모서리 점선 오류)",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 3,
      "rx": 66,
      "ry": 28,
      "startDeg": 90,
      "topY": 46,
      "prismH": 116,
      "forceTopBackDashed": true
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 3,
      "rx": 60,
      "ry": 25,
      "startDeg": 90,
      "topY": 50,
      "prismH": 104,
      "forceTopBackDashed": true
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U053",
    img_ids: ["U053"],
    classification: "STD",
    strategy: "STD",
    title: "가로로 긴 사각기둥",
    defaultParams: {
      "w": 200,
      "h": 170,
      "topPts": [
        [
          28,
          52
        ],
        [
          62,
          28
        ],
        [
          172,
          28
        ],
        [
          138,
          52
        ]
      ],
      "prismH": 88
    },
    variationParams: {
      "w": 200,
      "h": 170,
      "topPts": [
        [
          32,
          54
        ],
        [
          64,
          32
        ],
        [
          168,
          32
        ],
        [
          136,
          54
        ]
      ],
      "prismH": 78
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U054",
    img_ids: ["U054"],
    classification: "STD",
    strategy: "STD",
    title: "낮은 육각기둥",
    defaultParams: {
      "w": 200,
      "h": 180,
      "sides": 6,
      "rx": 72,
      "ry": 30,
      "startDeg": 60,
      "topY": 50,
      "prismH": 78
    },
    variationParams: {
      "w": 200,
      "h": 180,
      "sides": 6,
      "rx": 68,
      "ry": 28,
      "startDeg": 60,
      "topY": 54,
      "prismH": 68
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U055",
    img_ids: ["U055"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥 오답 전개도 (윗면에 삼각형 3개)",
    defaultParams: {
      "panelW": 48,
      "stripH": 68,
      "triH": 42
    },
    variationParams: {
      "panelW": 44,
      "stripH": 62,
      "triH": 38
    },
    render: function render(p, PT) {
    const pad = 20, pw = p.panelW, sh = p.stripH, th = p.triH;
    const ox = pad, oy = pad + th;
    let s = '';
    // Bottom horizontal solid, left/right solid
    s += PT.line(ox, oy + sh, ox + pw * 3, oy + sh);
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + pw * 3, oy, ox + pw * 3, oy + sh);
    // Top dashed along all 3 panels + vertical internal dashed
    s += PT.dashedLine(ox, oy, ox + pw * 3, oy);
    s += PT.dashedLine(ox + pw, oy, ox + pw, oy + sh);
    s += PT.dashedLine(ox + pw * 2, oy, ox + pw * 2, oy + sh);
    // 3 triangles on top
    for (let i = 0; i < 3; i++) {
      const x0 = ox + i * pw;
      s += PT.polyline([[x0, oy], [x0 + pw / 2, oy - th], [x0 + pw, oy]]);
    }
    return PT.svg(pad * 2 + pw * 3, pad * 2 + th + sh, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U056",
    img_ids: ["U056"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥 오답 전개도 (옆면 4개·왼쪽 끝 직각삼각형)",
    defaultParams: {
      "widths": [
        36,
        36,
        36,
        36
      ],
      "stripH": 66,
      "triH": 36
    },
    variationParams: {
      "widths": [
        34,
        34,
        34,
        34
      ],
      "stripH": 60,
      "triH": 34
    },
    render: function render(p, PT) {
    const pad = 20, ws = p.widths, sh = p.stripH, th = p.triH;
    const ox = pad, oy = pad + th;
    const totalW = ws.reduce((a, b) => a + b, 0);
    let s = '';
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
    let cx = ox;
    for (let i = 0; i < ws.length - 1; i++) {
      cx += ws[i];
      s += PT.dashedLine(cx, oy, cx, oy + sh);
    }
    s += PT.dashedLine(ox, oy, ox + ws[0], oy);
    s += PT.line(ox + ws[0], oy, ox + totalW, oy);
    s += PT.dashedLine(ox, oy + sh, ox + ws[0], oy + sh);
    s += PT.line(ox + ws[0], oy + sh, ox + totalW, oy + sh);
    s += PT.polyline([[ox, oy], [ox, oy - th], [ox + ws[0], oy]]);
    s += PT.polyline([[ox, oy + sh], [ox, oy + sh + th], [ox + ws[0], oy + sh]]);
    return PT.svg(pad * 2 + totalW, pad * 2 + sh + th * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U057",
    img_ids: ["U057"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥 오답 전개도 (아래·오른쪽 삼각형)",
    defaultParams: {
      "widths": [
        48,
        48,
        48
      ],
      "stripH": 58,
      "triH": 40,
      "sideTriW": 40
    },
    variationParams: {
      "widths": [
        44,
        44,
        44
      ],
      "stripH": 54,
      "triH": 36,
      "sideTriW": 36
    },
    render: function render(p, PT) {
    const pad = 20, [w0, w1, w2] = p.widths, sh = p.stripH, th = p.triH, stw = p.sideTriW;
    const ox = pad, oy = pad, totalW = w0 + w1 + w2;
    let s = '';
    s += PT.line(ox, oy, ox + totalW, oy);
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.dashedLine(ox + w0, oy, ox + w0, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + w0 + w1, oy + sh);
    s += PT.dashedLine(ox + totalW, oy, ox + totalW, oy + sh);
    s += PT.dashedLine(ox, oy + sh, ox + w0, oy + sh);
    s += PT.line(ox + w0, oy + sh, ox + totalW, oy + sh);
    // Bottom triangle on panel 0
    s += PT.polyline([[ox, oy + sh], [ox + w0 / 2, oy + sh + th], [ox + w0, oy + sh]]);
    // Right triangle on panel 2
    s += PT.polyline([[ox + totalW, oy], [ox + totalW + stw, oy + sh / 2], [ox + totalW, oy + sh]]);
    return PT.svg(pad * 2 + totalW + stw, pad * 2 + sh + th, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U058",
    img_ids: ["U058"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥 전개도 (오른쪽 끝 직각삼각형)",
    defaultParams: {
      "widths": [
        44,
        34,
        52
      ],
      "stripH": 56,
      "triH": 34
    },
    variationParams: {
      "widths": [
        40,
        32,
        48
      ],
      "stripH": 52,
      "triH": 32
    },
    render: function render(p, PT) {
    const pad = 20, [w0, w1, w2] = p.widths, sh = p.stripH, th = p.triH;
    const ox = pad, oy = pad + th, totalW = w0 + w1 + w2;
    let s = '';
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
    s += PT.dashedLine(ox + w0, oy, ox + w0, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + w0 + w1, oy + sh);
    s += PT.line(ox, oy, ox + w0 + w1, oy);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + totalW, oy);
    s += PT.line(ox, oy + sh, ox + w0 + w1, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy + sh, ox + totalW, oy + sh);
    // Top & bottom right triangles with vertical leg on right (ox+totalW)
    s += PT.polyline([[ox + w0 + w1, oy], [ox + totalW, oy - th], [ox + totalW, oy]]);
    s += PT.polyline([[ox + w0 + w1, oy + sh], [ox + totalW, oy + sh + th], [ox + totalW, oy + sh]]);
    return PT.svg(pad * 2 + totalW, pad * 2 + sh + th * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U059",
    img_ids: ["U059"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥 전개도 (정삼각형 밑면)",
    defaultParams: {
      "widths": [
        48,
        48,
        48
      ],
      "stripH": 60,
      "triH": 42
    },
    variationParams: {
      "widths": [
        44,
        44,
        44
      ],
      "stripH": 54,
      "triH": 38
    },
    render: function render(p, PT) {
    const pad = 20, [w0, w1, w2] = p.widths, sh = p.stripH, th = p.triH;
    const ox = pad, oy = pad + th, totalW = w0 + w1 + w2;
    let s = '';
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
    s += PT.dashedLine(ox + w0, oy, ox + w0, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + w0 + w1, oy + sh);
    s += PT.line(ox, oy, ox + w0 + w1, oy);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + totalW, oy);
    s += PT.line(ox, oy + sh, ox + w0 + w1, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy + sh, ox + totalW, oy + sh);
    s += PT.polyline([[ox + w0 + w1, oy], [ox + w0 + w1 + w2 / 2, oy - th], [ox + totalW, oy]]);
    s += PT.polyline([[ox + w0 + w1, oy + sh], [ox + w0 + w1 + w2 / 2, oy + sh + th], [ox + totalW, oy + sh]]);
    return PT.svg(pad * 2 + totalW, pad * 2 + sh + th * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U060",
    img_ids: ["U060"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 전개도",
    defaultParams: {
      "widths": [
        40,
        74,
        40,
        74
      ],
      "stripH": 68,
      "topAttach": {
        "idx": 1,
        "h": 40
      },
      "botAttach": {
        "idx": 1,
        "h": 40
      }
    },
    variationParams: {
      "widths": [
        36,
        66,
        36,
        66
      ],
      "stripH": 76,
      "topAttach": {
        "idx": 1,
        "h": 36
      },
      "botAttach": {
        "idx": 1,
        "h": 36
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U061",
    img_ids: ["U061"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥 전개도",
    defaultParams: {
      "panelW": 36,
      "stripH": 62
    },
    variationParams: {
      "panelW": 34,
      "stripH": 74
    },
    render: function render(p, PT) {
  const pad = 20, pw = p.panelW || 38, sh = p.stripH || 64;
  // Regular pentagon with side = pw attached to panel index 2 (middle)
  // Interior angle of regular pentagon = 108 deg, exterior = 72 deg
  const r = pw / (2 * Math.sin(Math.PI / 5));
  const apothem = pw / (2 * Math.tan(Math.PI / 5));
  const pentH = r + apothem;
  const ox = pad, oy = pad + pentH;
  const totalW = pw * 5;
  let s = '';
  // Left & right solid
  s += PT.line(ox, oy, ox, oy + sh);
  s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
  for (let i = 1; i < 5; i++) s += PT.dashedLine(ox + i * pw, oy, ox + i * pw, oy + sh);
  // Top & bottom strip lines
  s += PT.line(ox, oy, ox + pw * 2, oy);
  s += PT.dashedLine(ox + pw * 2, oy, ox + pw * 3, oy);
  s += PT.line(ox + pw * 3, oy, ox + totalW, oy);
  s += PT.line(ox, oy + sh, ox + pw * 2, oy + sh);
  s += PT.dashedLine(ox + pw * 2, oy + sh, ox + pw * 3, oy + sh);
  s += PT.line(ox + pw * 3, oy + sh, ox + totalW, oy + sh);

  // Build top pentagon starting from (ox+2*pw, oy) -> (ox+3*pw, oy)
  const buildPent = (xA, yA, xB, yB, dir) => {
    // dir = -1 for up, +1 for down
    const ang72 = (72 * Math.PI) / 180;
    const p0 = [xA, yA], p4 = [xB, yB];
    const p1 = [xA - pw * Math.cos(ang72), yA + dir * pw * Math.sin(ang72)];
    const p3 = [xB + pw * Math.cos(ang72), yB + dir * pw * Math.sin(ang72)];
    const p2 = [(xA + xB) / 2, yA + dir * pentH];
    return [p0, p1, p2, p3, p4];
  };
  s += PT.polyline(buildPent(ox + pw * 2, oy, ox + pw * 3, oy, -1));
  s += PT.polyline(buildPent(ox + pw * 2, oy + sh, ox + pw * 3, oy + sh, 1));
  return PT.svg(pad * 2 + totalW, pad * 2 + sh + pentH * 2, s, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U062",
    img_ids: ["U062"],
    classification: "STD",
    strategy: "STD",
    title: "치수 빈칸이 있는 삼각기둥 전개도",
    defaultParams: {
      "widths": [
        84,
        38,
        72
      ],
      "stripH": 76,
      "botLabel": "4 cm",
      "rightUnit": "cm"
    },
    variationParams: {
      "widths": [
        78,
        36,
        66
      ],
      "stripH": 72,
      "botLabel": "6 cm",
      "rightUnit": "cm"
    },
    render: function render(p, PT) {
    const padX = 24, padY = 20, [w0, w1, w2] = p.widths, sh = p.stripH;
    const th = 36;
    const ox = padX, oy = padY + th, totalW = w0 + w1 + w2;
    let s = '';
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
    s += PT.dashedLine(ox + w0, oy, ox + w0, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + w0 + w1, oy + sh);
    s += PT.dashedLine(ox, oy, ox + w0, oy);
    s += PT.line(ox + w0, oy, ox + totalW, oy);
    s += PT.dashedLine(ox, oy + sh, ox + w0, oy + sh);
    s += PT.line(ox + w0, oy + sh, ox + totalW, oy + sh);
    // Top & bottom scalene triangles on panel 0
    const apexX = ox + w0 * 0.76;
    s += PT.polyline([[ox, oy], [apexX, oy - th], [ox + w0, oy]]);
    s += PT.polyline([[ox, oy + sh], [apexX, oy + sh + th], [ox + w0, oy + sh]]);
    // Right dim arc with □ cm
    s += PT.dimArc(ox + totalW, oy, ox + totalW, oy + sh, '', { bulge: -18, blankBox: true, blankW: 26, blankH: 20, blankUnit: p.rightUnit || 'cm', fontSize: 14 });
    // Bottom panel 2 dim arc: 4 cm
    s += PT.dimArc(ox + w0 + w1, oy + sh, ox + totalW, oy + sh, p.botLabel, { bulge: 20, fontSize: 15 });
    // Dashed arc above panel 0 bottom edge + curved pointer arrow
    s += PT.dimArc(ox, oy + sh, ox + w0, oy + sh, '', { bulge: -16 });
    s += PT.curvedArrow(ox + w0 + 34, oy + sh + th + 10, ox + w0 * 0.88, oy + sh + th + 4, ox + w0 * 0.78, oy + sh - 12, { stroke: '#222222', 'stroke-width': 1.3, headLen: 6 });
    return PT.svg(padX + totalW + 76, padY * 2 + sh + th * 2 + 16, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U063",
    img_ids: ["U063"],
    classification: "STD",
    strategy: "STD",
    title: "치수가 표시된 삼각기둥 (4 cm, 2 cm, 5 cm, 5 cm)",
    defaultParams: {
      "w": 230,
      "h": 215,
      "topPts": [
        [
          42,
          34
        ],
        [
          142,
          34
        ],
        [
          108,
          66
        ]
      ],
      "prismH": 102,
      "dLeft": "4 cm",
      "dRight": "2 cm",
      "dBack": "5 cm",
      "dH": "5 cm"
    },
    variationParams: {
      "w": 230,
      "h": 215,
      "topPts": [
        [
          42,
          38
        ],
        [
          146,
          38
        ],
        [
          106,
          68
        ]
      ],
      "prismH": 96,
      "dLeft": "5 cm",
      "dRight": "3 cm",
      "dBack": "6 cm",
      "dH": "7 cm"
    },
    render: function render(p, PT) {
    const res = PT.prismFromBase(p.topPts, p.prismH, { shaded: false });
    let s = res.body;
    const [tL, tR, tF] = res.topPts;
    const [bL, bR, bF] = res.botPts;
    // Height on right edge (tR -> bR)
    s += PT.dimArc(tR[0], tR[1], bR[0], bR[1], p.dH, { bulge: -24, fontSize: 15 });
    // Bottom back edge (bL -> bR)
    s += PT.dimArc(bL[0], bL[1], bR[0], bR[1], p.dBack, { bulge: -18, fontSize: 14 });
    // Bottom front-left edge (bL -> bF)
    s += PT.dimArc(bL[0], bL[1], bF[0], bF[1], p.dLeft, { bulge: 20, fontSize: 15 });
    // Bottom front-right edge (bF -> bR)
    s += PT.dimArc(bF[0], bF[1], bR[0], bR[1], p.dRight, { bulge: 20, fontSize: 15 });
    return PT.svg(p.w || 230, p.h || 215, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U064",
    img_ids: ["U064"],
    classification: "STD",
    strategy: "STD",
    title: "원뿔",
    defaultParams: {
      "w": 180,
      "h": 200,
      "rx": 56,
      "ry": 20,
      "coneH": 140,
      "gid": "u64d"
    },
    variationParams: {
      "w": 180,
      "h": 200,
      "rx": 62,
      "ry": 22,
      "coneH": 124,
      "gid": "u64v"
    },
    render: function render(p, PT) {
  const w = p.w || 180, h = p.h || 200;
  const res = PT.cone3D(w / 2, h / 2 + 4, p.rx, p.ry, p.coneH, { gradId: 'g_' + p.gid });
  return PT.svg(w, h, res.body, { bg: '#ffffff', defs: res.defs });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U065",
    img_ids: ["U065"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 3,
      "rx": 66,
      "ry": 30,
      "startDeg": 90,
      "topY": 44,
      "prismH": 116
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 3,
      "rx": 60,
      "ry": 26,
      "startDeg": 90,
      "topY": 50,
      "prismH": 102
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U066",
    img_ids: ["U066"],
    classification: "STD",
    strategy: "STD",
    title: "사각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          74,
          134
        ],
        [
          156,
          144
        ],
        [
          114,
          180
        ],
        [
          32,
          166
        ]
      ],
      "apex": [
        96,
        24
      ]
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          70,
          138
        ],
        [
          152,
          148
        ],
        [
          114,
          178
        ],
        [
          36,
          164
        ]
      ],
      "apex": [
        94,
        34
      ]
    },
    render: function render(p, PT) {
    const res = PT.pyramidFromBase(p.basePts, p.apex, { shaded: true });
    return PT.svg(p.w || 190, p.h || 205, res.body, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U067",
    img_ids: ["U067"],
    classification: "STD",
    strategy: "STD",
    title: "사다리꼴 밑면",
    defaultParams: {
      "w": 220,
      "h": 130,
      "topW": 104,
      "botW": 180,
      "hTrap": 84
    },
    variationParams: {
      "w": 220,
      "h": 130,
      "topW": 86,
      "botW": 176,
      "hTrap": 80
    },
    render: function render(p, PT) {
    const cx = (p.w || 220) / 2, y0 = 22, y1 = y0 + p.hTrap;
    const pts = [[cx - p.topW / 2, y0], [cx + p.topW / 2, y0], [cx + p.botW / 2, y1], [cx - p.botW / 2, y1]];
    return PT.svg(p.w || 220, p.h || 130, PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.9 }), { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U068",
    img_ids: ["U068"],
    classification: "STD",
    strategy: "STD",
    title: "육각뿔의 구성 요소 화살표 (높이·모서리·옆면·밑면)",
    defaultParams: {
      "w": 240,
      "h": 215,
      "rx": 66,
      "ry": 26,
      "baseY": 168,
      "apexY": 22
    },
    variationParams: {
      "w": 240,
      "h": 215,
      "rx": 60,
      "ry": 24,
      "baseY": 170,
      "apexY": 32
    },
    render: function render(p, PT) {
    const cx = (p.w || 240) / 2;
    const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, 6, 60);
    const apex = [cx, p.apexY];
    const res = PT.pyramidFromBase(basePts, apex, { shaded: false });
    let s = res.body;
    // Vertical height dashed line + red right-angle mark at base center
    s += PT.dashedLine(cx, p.apexY, cx, p.baseY, { stroke: '#222222', 'stroke-width': 1.4, 'stroke-dasharray': '5,4' });
    s += PT.rightAngle(cx, p.baseY, cx, p.apexY, cx - 20, p.baseY, 10, { stroke: '#cc0000', 'stroke-width': 1.5 });
    // 4 component arrows:
    // 1) Left edge arrow
    s += PT.curvedArrow(cx - p.rx - 28, p.apexY + 62, cx - p.rx * 0.72, p.apexY + 64, cx - p.rx * 0.45, p.apexY + 72, { stroke: '#111111', 'stroke-width': 1.4 });
    // 2) Height arrow (from right into vertical height line)
    s += PT.curvedArrow(cx + p.rx + 22, p.apexY + 52, cx + 28, p.apexY + 52, cx + 3, p.apexY + 62, { stroke: '#111111', 'stroke-width': 1.4 });
    // 3) Bottom-right edge arrow
    s += PT.arrow(cx + p.rx + 24, p.baseY + p.ry - 2, cx + p.rx * 0.52, p.baseY + p.ry - 2, { stroke: '#111111', 'stroke-width': 1.4 });
    return PT.svg(p.w || 240, p.h || 215, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U069",
    img_ids: ["U069"],
    classification: "STD",
    strategy: "STD",
    title: "모서리 길이가 주어진 정삼각뿔 (8 cm, 4 cm)",
    defaultParams: {
      "w": 220,
      "h": 210,
      "basePts": [
        [
          64,
          134
        ],
        [
          174,
          134
        ],
        [
          134,
          178
        ]
      ],
      "apex": [
        122,
        26
      ],
      "sideLabel": "8 cm",
      "baseLabel": "4 cm"
    },
    variationParams: {
      "w": 220,
      "h": 210,
      "basePts": [
        [
          64,
          138
        ],
        [
          174,
          138
        ],
        [
          132,
          178
        ]
      ],
      "apex": [
        120,
        32
      ],
      "sideLabel": "10 cm",
      "baseLabel": "5 cm"
    },
    render: function render(p, PT) {
    const res = PT.pyramidFromBase(p.basePts, p.apex, { shaded: true });
    let s = res.body;
    const [bL, bR, bF] = p.basePts;
    // Left lateral edge (apex -> bL)
    s += PT.dimArc(bL[0], bL[1], p.apex[0], p.apex[1], p.sideLabel, { bulge: -24, fontSize: 15 });
    // Front-left base edge (bL -> bF)
    s += PT.dimArc(bL[0], bL[1], bF[0], bF[1], p.baseLabel, { bulge: 22, fontSize: 15 });
    return PT.svg(p.w || 220, p.h || 210, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U070",
    img_ids: ["U070"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          22
        ],
        [
          154,
          42
        ],
        [
          95,
          68
        ],
        [
          36,
          46
        ]
      ],
      "prismH": 114
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          28
        ],
        [
          148,
          46
        ],
        [
          95,
          70
        ],
        [
          42,
          50
        ]
      ],
      "prismH": 102
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U071",
    img_ids: ["U071"],
    classification: "STD",
    strategy: "STD",
    title: "삼각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 3,
      "rx": 68,
      "ry": 28,
      "startDeg": 90,
      "baseY": 154,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 3,
      "rx": 60,
      "ry": 24,
      "startDeg": 90,
      "baseY": 160,
      "apexY": 32
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U072",
    img_ids: ["U072"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 64,
      "ry": 28,
      "startDeg": 54,
      "topY": 48,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 58,
      "ry": 25,
      "startDeg": 54,
      "topY": 54,
      "prismH": 98
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U073",
    img_ids: ["U073"],
    classification: "STD",
    strategy: "STD",
    title: "꼭짓점이 표시된 삼각기둥 (ㄱ~ㅂ)",
    defaultParams: {
      "w": 220,
      "h": 215,
      "topPts": [
        [
          52,
          62
        ],
        [
          168,
          62
        ],
        [
          110,
          28
        ]
      ],
      "prismH": 116,
      "labels": [
        "ㄱ",
        "ㄴ",
        "ㄷ",
        "ㄹ",
        "ㅁ",
        "ㅂ"
      ]
    },
    variationParams: {
      "w": 220,
      "h": 215,
      "topPts": [
        [
          58,
          66
        ],
        [
          162,
          66
        ],
        [
          110,
          34
        ]
      ],
      "prismH": 106,
      "labels": [
        "ㄱ",
        "ㄴ",
        "ㄷ",
        "ㄹ",
        "ㅁ",
        "ㅂ"
      ]
    },
    render: function render(p, PT) {
    const res = PT.prismFromBase(p.topPts, p.prismH, { shaded: true });
    let s = res.body;
    const [tL, tR, tB] = res.topPts;
    const [bL, bR, bB] = res.botPts;
    const L = p.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
    s += PT.haloText(tB[0], tB[1] - 14, L[0], { 'font-size': 15 });
    s += PT.haloText(tL[0] - 15, tL[1] - 2, L[1], { 'font-size': 15 });
    s += PT.haloText(tR[0] + 15, tR[1] - 2, L[2], { 'font-size': 15 });
    s += PT.haloText(bB[0] - 12, bB[1] - 8, L[3], { 'font-size': 15 });
    s += PT.haloText(bL[0] - 14, bL[1] + 12, L[4], { 'font-size': 15 });
    s += PT.haloText(bR[0] + 14, bR[1] + 12, L[5], { 'font-size': 15 });
    return PT.svg(p.w || 220, p.h || 215, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U074",
    img_ids: ["U074"],
    classification: "STD",
    strategy: "STD",
    title: "육각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 62,
      "ry": 28,
      "startDeg": 60,
      "topY": 46,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 56,
      "ry": 25,
      "startDeg": 60,
      "topY": 54,
      "prismH": 98
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U075",
    img_ids: ["U075"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체형 사각기둥",
    defaultParams: {
      "w": 190,
      "h": 190,
      "topPts": [
        [
          38,
          56
        ],
        [
          70,
          28
        ],
        [
          156,
          28
        ],
        [
          124,
          56
        ]
      ],
      "prismH": 102
    },
    variationParams: {
      "w": 190,
      "h": 190,
      "topPts": [
        [
          42,
          58
        ],
        [
          72,
          32
        ],
        [
          150,
          32
        ],
        [
          120,
          58
        ]
      ],
      "prismH": 96
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U076",
    img_ids: ["U076"],
    classification: "STD",
    strategy: "STD",
    title: "팔각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 8,
      "rx": 64,
      "ry": 28,
      "startDeg": 90,
      "topY": 46,
      "prismH": 114
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 8,
      "rx": 60,
      "ry": 26,
      "startDeg": 90,
      "topY": 54,
      "prismH": 98
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U077",
    img_ids: ["U077"],
    classification: "STD",
    strategy: "STD",
    title: "육각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 62,
      "ry": 28,
      "startDeg": 60,
      "topY": 46,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 6,
      "rx": 66,
      "ry": 26,
      "startDeg": 60,
      "topY": 52,
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U078",
    img_ids: ["U078"],
    classification: "STD",
    strategy: "STD",
    title: "높은 사각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          22
        ],
        [
          154,
          42
        ],
        [
          95,
          68
        ],
        [
          36,
          46
        ]
      ],
      "prismH": 114
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "topPts": [
        [
          95,
          28
        ],
        [
          148,
          46
        ],
        [
          95,
          70
        ],
        [
          42,
          50
        ]
      ],
      "prismH": 104
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const res = PT.prismFromBase(p.topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U079",
    img_ids: ["U079"],
    classification: "STD",
    strategy: "STD",
    title: "높이 찾기 오각기둥 (기호 ㉠~㉤)",
    defaultParams: {
      "w": 250,
      "h": 225,
      "rx": 56,
      "ry": 26,
      "topY": 54,
      "prismH": 104,
      "symbols": [
        "㉠",
        "㉡",
        "㉢",
        "㉣",
        "㉤"
      ]
    },
    variationParams: {
      "w": 250,
      "h": 225,
      "rx": 52,
      "ry": 24,
      "topY": 58,
      "prismH": 96,
      "symbols": [
        "㉠",
        "㉡",
        "㉢",
        "㉣",
        "㉤"
      ]
    },
    render: function render(p, PT) {
    const cx = 112;
    const topPts = PT.basePoly(cx, p.topY, p.rx, p.ry, 5, 54);
    const res = PT.prismFromBase(topPts, p.prismH, { shaded: true });
    let s = res.body;
    // For startDeg=54, angles are: 54(front-right), 126(front-left), 198(mid-left), 270(top-back), 342(mid-right)
    const tFR = res.topPts[0], tFL = res.topPts[1], tML = res.topPts[2], tB = res.topPts[3], tMR = res.topPts[4];
    const bFR = res.botPts[0], bFL = res.botPts[1], bML = res.botPts[2], bB = res.botPts[3], bMR = res.botPts[4];
    // Red right-angle at bottom of front-left vertical edge (bFL)
    s += PT.rightAngle(bFL[0], bFL[1], tFL[0], tFL[1], bFR[0], bFR[1], 14, { stroke: '#e00000', 'stroke-width': 1.7 });
    const S = p.symbols || ['㉠', '㉡', '㉢', '㉣', '㉤'];
    // ㉠ -> top-back vertex (tB)
    s += PT.arrow(tB[0] + 28, tB[1] - 12, tB[0] + 4, tB[1] - 2, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.haloText(tB[0] + 42, tB[1] - 14, S[0], { 'font-size': 16 });
    // ㉡ -> front-left vertical edge (height)
    s += PT.curvedArrow(bFL[0] - 22, bFL[1] - 6, bFL[0] - 20, (tFL[1] + bFL[1]) / 2, tFL[0] - 2, (tFL[1] + bFL[1]) / 2, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.haloText(bFL[0] - 24, bFL[1] + 10, S[1], { 'font-size': 16 });
    // ㉢ -> front-right bottom vertex (bFR)
    s += PT.arrow(bFR[0] + 24, bFR[1] + 24, bFR[0] + 4, bFR[1] + 4, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.haloText(bFR[0] + 34, bFR[1] + 34, S[2], { 'font-size': 16 });
    // ㉣ -> top front edge (midpoint of tFL and tFR)
    const tmX = (tFL[0] + tFR[0]) / 2 + 6, tmY = tFL[1];
    s += PT.curvedArrow(tMR[0] + 32, tmY + 26, tmX + 16, tmY + 28, tmX, tmY + 3, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.haloText(tMR[0] + 44, tmY + 26, S[3], { 'font-size': 16 });
    // ㉤ -> right bottom edge (midpoint of bFR and bMR)
    const rmX = (bFR[0] + bMR[0]) / 2, rmY = (bFR[1] + bMR[1]) / 2;
    s += PT.arrow(tMR[0] + 32, rmY, rmX + 4, rmY, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.haloText(tMR[0] + 44, rmY, S[4], { 'font-size': 16 });
    return PT.svg(p.w || 250, p.h || 225, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U080",
    img_ids: ["U080"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥 전개도",
    defaultParams: {
      "panelW": 36,
      "stripH": 62
    },
    variationParams: {
      "panelW": 32,
      "stripH": 70
    },
    render: function render(p, PT) {
  const pad = 20, pw = p.panelW || 38, sh = p.stripH || 64;
  // Regular pentagon with side = pw attached to panel index 2 (middle)
  // Interior angle of regular pentagon = 108 deg, exterior = 72 deg
  const r = pw / (2 * Math.sin(Math.PI / 5));
  const apothem = pw / (2 * Math.tan(Math.PI / 5));
  const pentH = r + apothem;
  const ox = pad, oy = pad + pentH;
  const totalW = pw * 5;
  let s = '';
  // Left & right solid
  s += PT.line(ox, oy, ox, oy + sh);
  s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
  for (let i = 1; i < 5; i++) s += PT.dashedLine(ox + i * pw, oy, ox + i * pw, oy + sh);
  // Top & bottom strip lines
  s += PT.line(ox, oy, ox + pw * 2, oy);
  s += PT.dashedLine(ox + pw * 2, oy, ox + pw * 3, oy);
  s += PT.line(ox + pw * 3, oy, ox + totalW, oy);
  s += PT.line(ox, oy + sh, ox + pw * 2, oy + sh);
  s += PT.dashedLine(ox + pw * 2, oy + sh, ox + pw * 3, oy + sh);
  s += PT.line(ox + pw * 3, oy + sh, ox + totalW, oy + sh);

  // Build top pentagon starting from (ox+2*pw, oy) -> (ox+3*pw, oy)
  const buildPent = (xA, yA, xB, yB, dir) => {
    // dir = -1 for up, +1 for down
    const ang72 = (72 * Math.PI) / 180;
    const p0 = [xA, yA], p4 = [xB, yB];
    const p1 = [xA - pw * Math.cos(ang72), yA + dir * pw * Math.sin(ang72)];
    const p3 = [xB + pw * Math.cos(ang72), yB + dir * pw * Math.sin(ang72)];
    const p2 = [(xA + xB) / 2, yA + dir * pentH];
    return [p0, p1, p2, p3, p4];
  };
  s += PT.polyline(buildPent(ox + pw * 2, oy, ox + pw * 3, oy, -1));
  s += PT.polyline(buildPent(ox + pw * 2, oy + sh, ox + pw * 3, oy + sh, 1));
  return PT.svg(pad * 2 + totalW, pad * 2 + sh + pentH * 2, s, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U081",
    img_ids: ["U081"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체와 전개도의 치수 대응",
    defaultParams: {
      "lenLabel": "10 cm",
      "depLabel": "8 cm",
      "netHLabel": "3 cm"
    },
    variationParams: {
      "lenLabel": "12 cm",
      "depLabel": "7 cm",
      "netHLabel": "4 cm"
    },
    render: function render(p, PT) {
    const w = 410, h = 215;
    let s = '';
    // Left: flat rectangular prism
    const x0 = 16, y0 = 96, bw = 64, bh = 22, dx = 20, dy = -18;
    const fTL = [x0, y0], fTR = [x0 + bw, y0], fBR = [x0 + bw, y0 + bh], fBL = [x0, y0 + bh];
    const bTL = [x0 + dx, y0 + dy], bTR = [x0 + bw + dx, y0 + dy], bBR = [x0 + bw + dx, y0 + bh + dy], bBL = [x0 + dx, y0 + bh + dy];
    s += PT.dashedLine(bTL[0], bTL[1], bBL[0], bBL[1], { 'stroke-width': 1.2 });
    s += PT.dashedLine(bBL[0], bBL[1], fBL[0], fBL[1], { 'stroke-width': 1.2 });
    s += PT.dashedLine(bBL[0], bBL[1], bBR[0], bBR[1], { 'stroke-width': 1.2 });
    s += PT.polygon([fTL, fTR, fBR, fBL], { fill: 'none', stroke: '#111111', 'stroke-width': 1.5 });
    s += PT.polyline([fTL, bTL, bTR, fTR], { stroke: '#111111', 'stroke-width': 1.5 });
    s += PT.polyline([bTR, bBR, fBR], { stroke: '#111111', 'stroke-width': 1.5 });
    // Prism dims
    s += PT.dimArc(fBL[0], fBL[1], fBR[0], fBR[1], p.lenLabel, { bulge: 15, fontSize: 12 });
    s += PT.dimArc(fBR[0], fBR[1], bBR[0], bBR[1], p.depLabel, { bulge: 18, fontSize: 12 });
    // Top-right height □ cm
    s += PT.dimArc(bTR[0], bTR[1], bBR[0], bBR[1], '', { bulge: -10 });
    s += PT.rect(bTR[0] + 4, bTR[1] - 32, 22, 18, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.2 });
    s += PT.text(bTR[0] + 38, bTR[1] - 23, 'cm', { 'font-size': 12, 'font-weight': '600' });
    s += PT.arrow(bTR[0] + 12, bTR[1] - 14, bTR[0] + 3, bTR[1] + 2, { stroke: '#333333', 'stroke-width': 1.1, headLen: 5 });

    // Hollow right arrow
    const ax = 126, ay = 104;
    s += PT.polygon([[ax, ay - 5], [ax + 14, ay - 5], [ax + 14, ay - 11], [ax + 24, ay], [ax + 14, ay + 11], [ax + 14, ay + 5], [ax, ay + 5]], { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.4 });

    // Right: net
    const nx = 166, ny = 92, widths = [58, 56, 58, 56], sh = 24, flapH = 60;
    const net = PT.rectPrismNet(nx, ny, widths, sh, { idx: 1, h: flapH }, { idx: 1, h: flapH });
    s += net.body;
    const x1 = nx + widths[0], x2 = x1 + widths[1];
    // 3 cm inside panel 1 left edge
    s += PT.dimArc(x1, ny, x1, ny + sh, '', { bulge: -8 });
    s += PT.text(x1 + 30, ny + sh / 2, p.netHLabel, { 'font-size': 12, 'font-weight': '600' });
    // Right of bottom flap: □ cm
    s += PT.dimArc(x2, ny + sh, x2, ny + sh + flapH, '', { bulge: -16, blankBox: true, blankW: 22, blankH: 18, blankUnit: 'cm', fontSize: 12 });
    // Below bottom flap: □ cm
    s += PT.dimArc(x1, ny + sh + flapH, x2, ny + sh + flapH, '', { bulge: 18, blankBox: true, blankW: 22, blankH: 18, blankUnit: 'cm', fontSize: 12 });
    return PT.svg(w, h, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U082",
    img_ids: ["U082"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체 계단형 전개도 (정답)",
    defaultParams: {
      "cells": [
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ]
      ],
      "cell": 38
    },
    variationParams: {
      "cells": [
        [
          0,
          0
        ],
        [
          1,
          0
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          3,
          2
        ]
      ],
      "cell": 34
    },
    render: function render(p, PT) {
  const cw = p.cell || 42, pad = 20;
  const maxC = Math.max(...p.cells.map(c => c[0])) + 1;
  const maxR = Math.max(...p.cells.map(c => c[1])) + 1;
  const body = PT.gridNet(p.cells, cw, cw, pad, pad);
  return PT.svg(pad * 2 + maxC * cw, pad * 2 + maxR * cw, body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U083",
    img_ids: ["U083"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체 오답 전개도 (계단 겹침)",
    defaultParams: {
      "cells": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          2,
          2
        ]
      ],
      "cell": 42
    },
    variationParams: {
      "cells": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          0,
          2
        ],
        [
          1,
          2
        ],
        [
          2,
          2
        ]
      ],
      "cell": 38
    },
    render: function render(p, PT) {
  const cw = p.cell || 42, pad = 20;
  const maxC = Math.max(...p.cells.map(c => c[0])) + 1;
  const maxR = Math.max(...p.cells.map(c => c[1])) + 1;
  const body = PT.gridNet(p.cells, cw, cw, pad, pad);
  return PT.svg(pad * 2 + maxC * cw, pad * 2 + maxR * cw, body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U084",
    img_ids: ["U084"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체 오답 전개도 (면 5개 십자형)",
    defaultParams: {
      "cells": [
        [
          1,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          1,
          2
        ]
      ],
      "cell": 44
    },
    variationParams: {
      "cells": [
        [
          1,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          1,
          2
        ]
      ],
      "cell": 40
    },
    render: function render(p, PT) {
  const cw = p.cell || 42, pad = 20;
  const maxC = Math.max(...p.cells.map(c => c[0])) + 1;
  const maxR = Math.max(...p.cells.map(c => c[1])) + 1;
  const body = PT.gridNet(p.cells, cw, cw, pad, pad);
  return PT.svg(pad * 2 + maxC * cw, pad * 2 + maxR * cw, body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U085",
    img_ids: ["U085"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체 오답 전개도 (면 5개 T자형)",
    defaultParams: {
      "cells": [
        [
          1,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          3,
          1
        ]
      ],
      "cell": 42
    },
    variationParams: {
      "cells": [
        [
          1,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          3,
          1
        ]
      ],
      "cell": 38
    },
    render: function render(p, PT) {
  const cw = p.cell || 42, pad = 20;
  const maxC = Math.max(...p.cells.map(c => c[0])) + 1;
  const maxR = Math.max(...p.cells.map(c => c[1])) + 1;
  const body = PT.gridNet(p.cells, cw, cw, pad, pad);
  return PT.svg(pad * 2 + maxC * cw, pad * 2 + maxR * cw, body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U086",
    img_ids: ["U086"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체 오답 전개도 (면 5개 눕힌 T자형)",
    defaultParams: {
      "cells": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          0,
          2
        ]
      ],
      "cell": 44
    },
    variationParams: {
      "cells": [
        [
          0,
          0
        ],
        [
          0,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          1
        ],
        [
          0,
          2
        ]
      ],
      "cell": 40
    },
    render: function render(p, PT) {
  const cw = p.cell || 42, pad = 20;
  const maxC = Math.max(...p.cells.map(c => c[0])) + 1;
  const maxR = Math.max(...p.cells.map(c => c[1])) + 1;
  const body = PT.gridNet(p.cells, cw, cw, pad, pad);
  return PT.svg(pad * 2 + maxC * cw, pad * 2 + maxR * cw, body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U087",
    img_ids: ["U087"],
    classification: "STD",
    strategy: "STD",
    title: "사각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          74,
          134
        ],
        [
          156,
          144
        ],
        [
          114,
          180
        ],
        [
          32,
          166
        ]
      ],
      "apex": [
        96,
        24
      ]
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          72,
          138
        ],
        [
          154,
          148
        ],
        [
          114,
          178
        ],
        [
          36,
          164
        ]
      ],
      "apex": [
        95,
        34
      ]
    },
    render: function render(p, PT) {
    const res = PT.pyramidFromBase(p.basePts, p.apex, { shaded: true });
    return PT.svg(p.w || 190, p.h || 205, res.body, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U088",
    img_ids: ["U088"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 64,
      "ry": 28,
      "startDeg": 54,
      "topY": 48,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 58,
      "ry": 26,
      "startDeg": 54,
      "topY": 54,
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U089",
    img_ids: ["U089"],
    classification: "STD",
    strategy: "STD",
    title: "오각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 66,
      "ry": 26,
      "startDeg": 54,
      "baseY": 158,
      "apexY": 24
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 60,
      "ry": 24,
      "startDeg": 54,
      "baseY": 162,
      "apexY": 34
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U090",
    img_ids: ["U090"],
    classification: "STD",
    strategy: "STD",
    title: "사각뿔대",
    defaultParams: {
      "w": 190,
      "h": 190,
      "topPts": [
        [
          84,
          38
        ],
        [
          114,
          42
        ],
        [
          98,
          56
        ],
        [
          68,
          52
        ]
      ],
      "botPts": [
        [
          64,
          122
        ],
        [
          158,
          134
        ],
        [
          118,
          168
        ],
        [
          26,
          152
        ]
      ]
    },
    variationParams: {
      "w": 190,
      "h": 190,
      "topPts": [
        [
          80,
          44
        ],
        [
          118,
          48
        ],
        [
          102,
          62
        ],
        [
          64,
          58
        ]
      ],
      "botPts": [
        [
          62,
          124
        ],
        [
          156,
          136
        ],
        [
          120,
          166
        ],
        [
          30,
          152
        ]
      ]
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 190;
  const res = PT.frustumFromBases(p.topPts, p.botPts, { shaded: true });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U091",
    img_ids: ["U091"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 64,
      "ry": 28,
      "startDeg": 54,
      "topY": 48,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 60,
      "ry": 26,
      "startDeg": 54,
      "topY": 52,
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U092",
    img_ids: ["U092"],
    classification: "STD",
    strategy: "STD",
    title: "사각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          74,
          134
        ],
        [
          156,
          144
        ],
        [
          114,
          180
        ],
        [
          32,
          166
        ]
      ],
      "apex": [
        96,
        24
      ]
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "basePts": [
        [
          70,
          136
        ],
        [
          150,
          146
        ],
        [
          114,
          178
        ],
        [
          38,
          164
        ]
      ],
      "apex": [
        94,
        36
      ]
    },
    render: function render(p, PT) {
    const res = PT.pyramidFromBase(p.basePts, p.apex, { shaded: true });
    return PT.svg(p.w || 190, p.h || 205, res.body, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U093",
    img_ids: ["U093"],
    classification: "STD",
    strategy: "STD",
    title: "오각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 66,
      "ry": 26,
      "startDeg": 54,
      "baseY": 158,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 60,
      "ry": 24,
      "startDeg": 54,
      "baseY": 162,
      "apexY": 34
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U094",
    img_ids: ["U094"],
    classification: "STD",
    strategy: "STD",
    title: "오각기둥",
    defaultParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 64,
      "ry": 28,
      "startDeg": 54,
      "topY": 48,
      "prismH": 112
    },
    variationParams: {
      "w": 190,
      "h": 210,
      "sides": 5,
      "rx": 58,
      "ry": 25,
      "startDeg": 54,
      "topY": 54,
      "prismH": 100
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2, topY = p.topY || 52;
  const topPts = PT.basePoly(cx, topY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.prismFromBase(topPts, p.prismH, {
    shaded: p.shaded !== false,
    allDashed: !!p.allDashed,
    noHiddenDash: !!p.noHiddenDash,
    forceTopBackDashed: !!p.forceTopBackDashed,
    forceSideOuterDashed: !!p.forceSideOuterDashed,
    allSolid: !!p.allSolid,
    forceBotBackSolid: !!p.forceBotBackSolid,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U095",
    img_ids: ["U095"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥의 밑면과 옆면 가리키기",
    defaultParams: {
      "w": 260,
      "h": 180,
      "x0": 66,
      "y0": 54,
      "bw": 92,
      "bh": 92,
      "dx": 28,
      "dy": -26
    },
    variationParams: {
      "w": 260,
      "h": 180,
      "x0": 62,
      "y0": 56,
      "bw": 100,
      "bh": 86,
      "dx": 26,
      "dy": -24
    },
    render: function render(p, PT) {
    const { x0, y0, bw, bh, dx, dy } = p;
    const fTL = [x0, y0], fTR = [x0 + bw, y0], fBR = [x0 + bw, y0 + bh], fBL = [x0, y0 + bh];
    const bTL = [x0 + dx, y0 + dy], bTR = [x0 + bw + dx, y0 + dy], bBR = [x0 + bw + dx, y0 + bh + dy], bBL = [x0 + dx, y0 + bh + dy];
    let s = '';
    // Shaded bottom & top bases
    s += PT.polygon([fBL, bBL, bBR, fBR], { fill: '#666666', stroke: 'none' });
    s += PT.polygon([fTL, bTL, bTR, fTR], { fill: '#666666', stroke: 'none' });
    // Hidden edges
    s += PT.dashedLine(bTL[0], bTL[1], bBL[0], bBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], fBL[0], fBL[1]);
    s += PT.dashedLine(bBL[0], bBL[1], bBR[0], bBR[1]);
    // Visible edges
    s += PT.polygon([fTL, fTR, fBR, fBL], { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.polyline([fTL, bTL, bTR, fTR], { stroke: '#111111', 'stroke-width': 1.8 });
    s += PT.polyline([bTR, bBR, fBR], { stroke: '#111111', 'stroke-width': 1.8 });
    // 3 arrows: top base (from right), right side face (from right), bottom base (from left)
    s += PT.arrow(bTR[0] + 44, y0 - 12, fTR[0] - 8, y0 - 12, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.arrow(bTR[0] + 44, y0 + bh * 0.45, fTR[0] + dx * 0.5, y0 + bh * 0.45, { stroke: '#111111', 'stroke-width': 1.4 });
    s += PT.arrow(x0 - 44, y0 + bh - 10, x0 + 30, y0 + bh - 10, { stroke: '#111111', 'stroke-width': 1.4 });
    return PT.svg(p.w || 260, p.h || 180, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U096",
    img_ids: ["U096"],
    classification: "STD",
    strategy: "STD",
    title: "사각기둥 전개도",
    defaultParams: {
      "widths": [
        38,
        72,
        38,
        72
      ],
      "stripH": 72,
      "topAttach": {
        "idx": 1,
        "h": 38
      },
      "botAttach": {
        "idx": 1,
        "h": 38
      }
    },
    variationParams: {
      "widths": [
        34,
        68,
        34,
        68
      ],
      "stripH": 80,
      "topAttach": {
        "idx": 1,
        "h": 34
      },
      "botAttach": {
        "idx": 1,
        "h": 34
      }
    },
    render: function render(p, PT) {
  const padX = 20, padY = 20;
  const topH = p.topAttach ? p.topAttach.h : 0;
  const botH = p.botAttach ? p.botAttach.h : 0;
  const totalW = p.widths.reduce((a, b) => a + b, 0);
  const w = padX * 2 + totalW;
  const h = padY * 2 + topH + p.stripH + botH;
  const res = PT.rectPrismNet(padX, padY + topH, p.widths, p.stripH, p.topAttach, p.botAttach);
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U097",
    img_ids: ["U097"],
    classification: "STD",
    strategy: "STD",
    title: "삼각기둥 전개도 (가운데 직각삼각형)",
    defaultParams: {
      "widths": [
        40,
        56,
        68
      ],
      "stripH": 74,
      "triH": 40
    },
    variationParams: {
      "widths": [
        36,
        52,
        62
      ],
      "stripH": 68,
      "triH": 36
    },
    render: function render(p, PT) {
    const pad = 20, [w0, w1, w2] = p.widths, sh = p.stripH, th = p.triH;
    const ox = pad, oy = pad + th, totalW = w0 + w1 + w2;
    let s = '';
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
    s += PT.dashedLine(ox + w0, oy, ox + w0, oy + sh);
    s += PT.dashedLine(ox + w0 + w1, oy, ox + w0 + w1, oy + sh);
    s += PT.line(ox, oy, ox + w0, oy);
    s += PT.dashedLine(ox + w0, oy, ox + w0 + w1, oy);
    s += PT.line(ox + w0 + w1, oy, ox + totalW, oy);
    s += PT.line(ox, oy + sh, ox + w0, oy + sh);
    s += PT.dashedLine(ox + w0, oy + sh, ox + w0 + w1, oy + sh);
    s += PT.line(ox + w0 + w1, oy + sh, ox + totalW, oy + sh);
    // Top & bottom right triangles on panel 1 (vertical leg at ox+w0)
    s += PT.polyline([[ox + w0, oy], [ox + w0, oy - th], [ox + w0 + w1, oy]]);
    s += PT.polyline([[ox + w0, oy + sh], [ox + w0, oy + sh + th], [ox + w0 + w1, oy + sh]]);
    return PT.svg(pad * 2 + totalW, pad * 2 + sh + th * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U098",
    img_ids: ["U098"],
    classification: "STD",
    strategy: "STD",
    title: "치수가 표시된 육각기둥 전개도 (18 cm, 6 cm)",
    defaultParams: {
      "panelW": 32,
      "stripH": 68,
      "topLabel": "18 cm",
      "rightLabel": "6 cm"
    },
    variationParams: {
      "panelW": 32,
      "stripH": 68,
      "topLabel": "24 cm",
      "rightLabel": "8 cm"
    },
    render: function render(p, PT) {
    const padX = 24, padY = 20, pw = p.panelW || 32, sh = p.stripH || 68;
    const hexH = pw * Math.sqrt(3);
    const ox = padX, oy = padY + hexH + 8;
    const totalW = pw * 6;
    let s = '';
    s += PT.line(ox, oy, ox, oy + sh);
    s += PT.line(ox + totalW, oy, ox + totalW, oy + sh);
    for (let i = 1; i < 6; i++) s += PT.dashedLine(ox + i * pw, oy, ox + i * pw, oy + sh);
    // Top & bottom edges (attach hexagons to panel 5, the last panel)
    s += PT.line(ox, oy, ox + pw * 5, oy);
    s += PT.dashedLine(ox + pw * 5, oy, ox + totalW, oy);
    s += PT.line(ox, oy + sh, ox + pw * 5, oy + sh);
    s += PT.dashedLine(ox + pw * 5, oy + sh, ox + totalW, oy + sh);

    const buildHex = (xA, yA, xB, dir) => {
      const dx = pw * 0.5, dy = (pw * Math.sqrt(3)) / 2;
      return [
        [xA, yA],
        [xA - dx, yA + dir * dy],
        [xA, yA + dir * 2 * dy],
        [xB, yA + dir * 2 * dy],
        [xB + dx, yA + dir * dy],
        [xB, yA],
      ];
    };
    s += PT.polyline(buildHex(ox + pw * 5, oy, ox + totalW, -1));
    s += PT.polyline(buildHex(ox + pw * 5, oy + sh, ox + totalW, 1));

    // Top dim arc across all 6 panels: 18 cm
    s += PT.dimArc(ox, oy, ox + totalW, oy, p.topLabel, { bulge: -24, fontSize: 16 });
    // Right dim arc on strip height: 6 cm
    s += PT.dimArc(ox + totalW, oy, ox + totalW, oy + sh, p.rightLabel, { bulge: -24, fontSize: 16 });
    return PT.svg(padX + totalW + 68, padY * 2 + sh + hexH * 2 + 16, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U099",
    img_ids: ["U099"],
    classification: "STD",
    strategy: "STD",
    title: "오각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 66,
      "ry": 26,
      "startDeg": 54,
      "baseY": 158,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 5,
      "rx": 60,
      "ry": 24,
      "startDeg": 54,
      "baseY": 162,
      "apexY": 34
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U100",
    img_ids: ["U100"],
    classification: "STD",
    strategy: "STD",
    title: "대칭 사각뿔대",
    defaultParams: {
      "w": 190,
      "h": 185,
      "topPts": [
        [
          64,
          44
        ],
        [
          126,
          44
        ],
        [
          136,
          56
        ],
        [
          54,
          56
        ]
      ],
      "botPts": [
        [
          46,
          134
        ],
        [
          144,
          134
        ],
        [
          166,
          160
        ],
        [
          24,
          160
        ]
      ]
    },
    variationParams: {
      "w": 190,
      "h": 185,
      "topPts": [
        [
          68,
          48
        ],
        [
          122,
          48
        ],
        [
          132,
          60
        ],
        [
          58,
          60
        ]
      ],
      "botPts": [
        [
          48,
          136
        ],
        [
          142,
          136
        ],
        [
          162,
          158
        ],
        [
          28,
          158
        ]
      ]
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 190;
  const res = PT.frustumFromBases(p.topPts, p.botPts, { shaded: true });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U101",
    img_ids: ["U101"],
    classification: "STD",
    strategy: "STD",
    title: "육각뿔",
    defaultParams: {
      "w": 190,
      "h": 205,
      "sides": 6,
      "rx": 66,
      "ry": 26,
      "startDeg": 60,
      "baseY": 158,
      "apexY": 22
    },
    variationParams: {
      "w": 190,
      "h": 205,
      "sides": 6,
      "rx": 60,
      "ry": 24,
      "startDeg": 60,
      "baseY": 162,
      "apexY": 34
    },
    render: function render(p, PT) {
  const w = p.w || 190, h = p.h || 210;
  const cx = w / 2;
  const basePts = PT.basePoly(cx, p.baseY, p.rx, p.ry, p.sides, p.startDeg);
  const res = PT.pyramidFromBase(basePts, [cx + (p.apexDx || 0), p.apexY], {
    shaded: p.shaded !== false,
    inverted: !!p.inverted,
  });
  return PT.svg(w, h, res.body, { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U102",
    img_ids: ["U102"],
    classification: "STD",
    strategy: "STD",
    title: "나눗셈 화살표 식 (1626 ÷ 6)",
    defaultParams: {
      "boxes": [
        {
          "val": "1626"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 6"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "val": "1842"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 6"
      ]
    },
    render: function render(p, PT) { return PT.opFlow(p.boxes, p.ops); }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U103",
    img_ids: ["U103"],
    classification: "STD",
    strategy: "STD",
    title: "소수 나눗셈 화살표 식 (16.26 ÷ 6)",
    defaultParams: {
      "boxes": [
        {
          "val": "16.26"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 6"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "val": "18.42"
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 6"
      ]
    },
    render: function render(p, PT) { return PT.opFlow(p.boxes, p.ops); }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U104",
    img_ids: ["U104"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (3)",
    defaultParams: {
      "num": 3,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 4,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U105",
    img_ids: ["U105"],
    classification: "STD",
    strategy: "STD",
    title: "숫자 카드 (1)",
    defaultParams: {
      "num": 1,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "num": 2,
      "w": 68,
      "h": 84,
      "stroke": "#2e8b2e"
    },
    render: function render(p, PT) {
  const cw = p.w || 68, ch = p.h || 84, pad = 14;
  return PT.svg(cw + pad * 2, ch + pad * 2, PT.numberCard(pad, pad, cw, ch, p.num, { stroke: p.stroke || '#2e8b2e' }), { bg: '#ffffff' });
}
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U106",
    img_ids: ["U106"],
    classification: "STD",
    strategy: "STD",
    title: "연쇄 소수 나눗셈 화살표 식 (34.56 ÷ 8 ÷ 2)",
    defaultParams: {
      "boxes": [
        {
          "val": "34.56"
        },
        {
          "blank": true
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 8",
        "÷ 2"
      ]
    },
    variationParams: {
      "boxes": [
        {
          "val": "25.92"
        },
        {
          "blank": true
        },
        {
          "blank": true
        }
      ],
      "ops": [
        "÷ 6",
        "÷ 3"
      ]
    },
    render: function render(p, PT) { return PT.opFlow(p.boxes, p.ops, { boxW: 66, gap: 46 }); }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U107",
    img_ids: ["U107"],
    classification: "STD",
    strategy: "STD",
    title: "두 삼각형의 넓이 비교 (높이 3 cm, 6.24 cm)",
    defaultParams: {
      "t1Base": "4 cm",
      "t1H": "3 cm",
      "t1PxH": 64,
      "t2Base": "4 cm",
      "t2H": "6.24 cm",
      "t2PxH": 132,
      "baseW": 72
    },
    variationParams: {
      "t1Base": "5 cm",
      "t1H": "2 cm",
      "t1PxH": 52,
      "t2Base": "5 cm",
      "t2H": "7.5 cm",
      "t2PxH": 138,
      "baseW": 76
    },
    render: function render(p, PT) {
    const w = 340, h = 195, baseY = 158, bw = p.baseW || 72;
    let s = '';
    const drawTri = (x0, th, bLabel, hLabel) => {
      const ax = x0 + bw * 0.5;
      const ay = baseY - th;
      s += PT.polygon([[ax, ay], [x0, baseY], [x0 + bw, baseY]], { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.6 });
      s += PT.dashedLine(ax, ay, ax, baseY, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
      s += PT.rightAngle(ax, baseY, ax, ay, x0 + bw, baseY, 8, { stroke: '#222222', 'stroke-width': 1.2 });
      s += PT.dimArc(x0, baseY, x0 + bw, baseY, bLabel, { bulge: 18, fontSize: 13 });
      // Height arrow from left
      const hy = baseY - th * 0.5;
      s += PT.arrow(x0 - 16, hy, ax - 3, hy, { stroke: '#222222', 'stroke-width': 1.2, headLen: 5.5 });
      s += PT.haloText(x0 - 20, hy, hLabel, { 'font-size': 13, 'text-anchor': 'end' });
    };
    drawTri(62, p.t1PxH, p.t1Base, p.t1H);
    drawTri(236, p.t2PxH, p.t2Base, p.t2H);
    return PT.svg(w, h, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U108",
    img_ids: ["U108"],
    classification: "STD",
    strategy: "STD",
    title: "밑변과 높이가 주어진 삼각형 (4 cm, 6.24 cm)",
    defaultParams: {
      "baseLabel": "4 cm",
      "hLabel": "6.24 cm",
      "baseW": 86,
      "triH": 144
    },
    variationParams: {
      "baseLabel": "5 cm",
      "hLabel": "8.4 cm",
      "baseW": 94,
      "triH": 136
    },
    render: function render(p, PT) {
    const w = 220, h = 205, baseY = 166, x0 = 104, bw = p.baseW || 86, th = p.triH || 144;
    const ax = x0 + bw * 0.5, ay = baseY - th;
    let s = '';
    s += PT.polygon([[ax, ay], [x0, baseY], [x0 + bw, baseY]], { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.7 });
    s += PT.dashedLine(ax, ay, ax, baseY, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
    s += PT.rightAngle(ax, baseY, ax, ay, x0, baseY, 9, { stroke: '#222222', 'stroke-width': 1.2 });
    s += PT.dimArc(x0, baseY, x0 + bw, baseY, p.baseLabel, { bulge: 20, fontSize: 15 });
    const hy = baseY - th * 0.52;
    s += PT.arrow(x0 - 22, hy, ax - 3, hy, { stroke: '#222222', 'stroke-width': 1.3, headLen: 6 });
    s += PT.haloText(x0 - 26, hy, p.hLabel, { 'font-size': 15, 'text-anchor': 'end' });
    return PT.svg(w, h, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U109",
    img_ids: ["U109"],
    classification: "STD",
    strategy: "STD",
    title: "원 4등분 소수 나눗셈 모델 (2.48 ÷ 4)",
    defaultParams: {
      "parts": 4,
      "shadedIdx": [
        3
      ],
      "startDeg": 0,
      "r": 72,
      "fill": "#999999"
    },
    variationParams: {
      "parts": 8,
      "shadedIdx": [
        6,
        7
      ],
      "startDeg": 0,
      "r": 72,
      "fill": "#999999"
    },
    render: function render(p, PT) {
    const r = p.r || 72, pad = 18;
    const cx = pad + r, cy = pad + r;
    const step = 360 / p.parts;
    let s = '';
    for (const idx of (p.shadedIdx || [])) {
      const a1 = p.startDeg + idx * step;
      const a2 = a1 + step;
      s += PT.path(PT.sectorPath(cx, cy, r, a1, a2), { fill: p.fill || '#999999', stroke: 'none' });
    }
    for (let i = 0; i < p.parts; i++) {
      const rad = ((p.startDeg + i * step) * Math.PI) / 180;
      s += PT.dashedLine(cx, cy, cx + r * Math.cos(rad), cy + r * Math.sin(rad), { stroke: '#333333', 'stroke-width': 1.3, 'stroke-dasharray': '4,3' });
    }
    s += PT.circle(cx, cy, r, { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });
    return PT.svg(cx * 2, cy * 2, s, { bg: '#ffffff' });
  }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U110",
    img_ids: ["U110"],
    classification: "UNIQUE",
    strategy: "B",
    title: "구슬 상자 무게 비교 (Strategy B 단순화)",
    defaultParams: {
      "boxes": [
            {
                  "name": "상자 가",
                  "count": 5,
                  "color": "#ef4444",
                  "weightLabel": "8.7 kg"
            },
            {
                  "name": "상자 나",
                  "count": 8,
                  "color": "#22c55e",
                  "weightLabel": "10.8 kg"
            }
      ]
},
    variationParams: {
      "boxes": [
            {
                  "name": "상자 가",
                  "count": 4,
                  "color": "#3b82f6",
                  "weightLabel": "6.4 kg"
            },
            {
                  "name": "상자 나",
                  "count": 6,
                  "color": "#f59e0b",
                  "weightLabel": "9.3 kg"
            }
      ]
},
    render: function render(p, PT) {
      return PT.tokenBoxes(p.boxes);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U111",
    img_ids: ["U111"],
    classification: "STD",
    strategy: "STD",
    title: "나눗셈 화살표 식 (12 ÷ 8)",
    defaultParams: {
      "boxes": [
            {
                  "val": 12
            },
            {
                  "blank": true
            }
      ],
      "ops": [
            "÷ 8"
      ]
},
    variationParams: {
      "boxes": [
            {
                  "val": 15
            },
            {
                  "blank": true
            }
      ],
      "ops": [
            "÷ 6"
      ]
},
    render: function render(p, PT) {
      return PT.opFlow(p.boxes, p.ops);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U112",
    img_ids: ["U112"],
    classification: "STD",
    strategy: "STD",
    title: "나눗셈 화살표 식 (15 ÷ 4)",
    defaultParams: {
      "boxes": [
            {
                  "val": 15
            },
            {
                  "blank": true
            }
      ],
      "ops": [
            "÷ 4"
      ]
},
    variationParams: {
      "boxes": [
            {
                  "val": 18
            },
            {
                  "blank": true
            }
      ],
      "ops": [
            "÷ 5"
      ]
},
    render: function render(p, PT) {
      return PT.opFlow(p.boxes, p.ops);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U113",
    img_ids: ["U113"],
    classification: "STD",
    strategy: "STD",
    title: "긴 회색 띠 막대 (24 cm)",
    defaultParams: {
      "barW": 300,
      "barH": 22,
      "fill": "#cccccc",
      "label": ""
},
    variationParams: {
      "barW": 240,
      "barH": 22,
      "fill": "#d1d5db",
      "label": "20 cm"
},
    render: function render(p, PT) {
      const pad = 16;
      const bw = p.barW || 240, bh = p.barH || 24;
      const w = bw + pad * 2, h = bh + pad * 2;
      let s = PT.rect(pad, pad, bw, bh, { fill: p.fill || '#cccccc', stroke: '#222222', 'stroke-width': 1.6 });
      if (p.label) {
        s += PT.haloText(pad + bw / 2, pad + bh / 2, p.label, { 'font-size': 13, 'font-weight': '600' });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U114",
    img_ids: ["U114"],
    classification: "STD",
    strategy: "STD",
    title: "짧은 회색 띠 막대 (8 cm)",
    defaultParams: {
      "barW": 110,
      "barH": 26,
      "fill": "#cccccc",
      "label": ""
},
    variationParams: {
      "barW": 130,
      "barH": 26,
      "fill": "#d1d5db",
      "label": "10 cm"
},
    render: function render(p, PT) {
      const pad = 16;
      const bw = p.barW || 240, bh = p.barH || 24;
      const w = bw + pad * 2, h = bh + pad * 2;
      let s = PT.rect(pad, pad, bw, bh, { fill: p.fill || '#cccccc', stroke: '#222222', 'stroke-width': 1.6 });
      if (p.label) {
        s += PT.haloText(pad + bw / 2, pad + bh / 2, p.label, { 'font-size': 13, 'font-weight': '600' });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U115",
    img_ids: ["U115"],
    classification: "STD",
    strategy: "STD",
    title: "직사각형 치수 (10 cm × 5 cm)",
    defaultParams: {
      "wPx": 210,
      "hPx": 105,
      "wLabel": "10 cm",
      "hLabel": "5 cm",
      "fill": "#c9c9c9"
},
    variationParams: {
      "wPx": 220,
      "hPx": 85,
      "wLabel": "12 cm",
      "hLabel": "4 cm",
      "fill": "#d4d4d4"
},
    render: function render(p, PT) {
      const padL = 24, padT = 38, padR = 54, padB = 22;
      const w = padL + p.wPx + padR, h = padT + p.hPx + padB;
      let s = PT.rect(padL, padT, p.wPx, p.hPx, { fill: p.fill || '#c9c9c9', stroke: '#111111', 'stroke-width': 1.7 });
      // Top edge (x0,y0)->(x1,y0): negative bulge curves UP
      s += PT.dimArc(padL, padT, padL + p.wPx, padT, p.wLabel, { bulge: -18, fontSize: 15, labelOffset: -4 });
      // Right edge (x1,y0)->(x1,y1): negative bulge curves RIGHT
      s += PT.dimArc(padL + p.wPx, padT, padL + p.wPx, padT + p.hPx, p.hLabel, { bulge: -18, fontSize: 15, labelOffset: -14 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U116",
    img_ids: ["U116"],
    classification: "STD",
    strategy: "STD",
    title: "4×2 등분 직사각형 색칠 모델 (1/8)",
    defaultParams: {
      "rows": 2,
      "cols": 4,
      "cellW": 46,
      "cellH": 46,
      "shaded": [
            [
                  0,
                  0
            ]
      ]
},
    variationParams: {
      "rows": 2,
      "cols": 5,
      "cellW": 42,
      "cellH": 42,
      "shaded": [
            [
                  0,
                  0
            ],
            [
                  0,
                  1
            ],
            [
                  1,
                  0
            ]
      ]
},
    render: function render(p, PT) {
      const pad = 18;
      const cw = p.cellW || 36, ch = p.cellH || 36;
      const gw = p.cols * cw, gh = p.rows * ch;
      const w = gw + pad * 2, h = gh + pad * 2;
      let s = '';
      const shadedSet = new Set((p.shaded || []).map(rc => rc[0] + ',' + rc[1]));
      for (let r = 0; r < p.rows; r++) {
        for (let c = 0; c < p.cols; c++) {
          const fill = shadedSet.has(r + ',' + c) ? (p.shadeColor || '#c8c8c8') : '#ffffff';
          s += PT.rect(pad + c * cw, pad + r * ch, cw, ch, { fill, stroke: 'none' });
        }
      }
      for (let r = 1; r < p.rows; r++) {
        s += PT.dashedLine(pad, pad + r * ch, pad + gw, pad + r * ch, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      for (let c = 1; c < p.cols; c++) {
        s += PT.dashedLine(pad + c * cw, pad, pad + c * cw, pad + gh, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      s += PT.rect(pad, pad, gw, gh, { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U117",
    img_ids: ["U117"],
    classification: "UNIQUE",
    strategy: "A",
    title: "별 카드와 상자 비교 (Strategy A 테마 교체)",
    defaultParams: {
      "cardCount": 7,
      "boxCount": 3
},
    variationParams: {
      "cardCount": 8,
      "boxCount": 4
},
    render: function render(p, PT) {
      return PT.starCardsAndBoxes(p.cardCount, p.boxCount);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U118",
    img_ids: ["U118"],
    classification: "UNIQUE",
    strategy: "B",
    title: "기하학적 직사각형 액자 치수 (Strategy B 단순화)",
    defaultParams: {
      "wPx": 180,
      "hPx": 120,
      "wLabel": "12 cm",
      "hLabel": "8 cm",
      "frameW": 14
},
    variationParams: {
      "wPx": 160,
      "hPx": 96,
      "wLabel": "10 cm",
      "hLabel": "6 cm",
      "frameW": 12
},
    render: function render(p, PT) {
      const padL = 56, padT = 22, padR = 24, padB = 42;
      const w = padL + p.wPx + padR, h = padT + p.hPx + padB;
      const x0 = padL, y0 = padT, x1 = x0 + p.wPx, y1 = y0 + p.hPx;
      const fw = p.frameW || 14;
      let s = '';
      // Outer metallic-gray frame
      s += PT.rect(x0, y0, p.wPx, p.hPx, { fill: '#cbd5e1', stroke: '#1e293b', 'stroke-width': 1.8 });
      // Miter corner lines
      s += PT.line(x0, y0, x0 + fw, y0 + fw, { stroke: '#475569', 'stroke-width': 1.1 });
      s += PT.line(x1, y0, x1 - fw, y0 + fw, { stroke: '#475569', 'stroke-width': 1.1 });
      s += PT.line(x0, y1, x0 + fw, y1 - fw, { stroke: '#475569', 'stroke-width': 1.1 });
      s += PT.line(x1, y1, x1 - fw, y1 - fw, { stroke: '#475569', 'stroke-width': 1.1 });
      // Clean neutral inner mat (no landscape illustration)
      s += PT.rect(x0 + fw, y0 + fw, p.wPx - fw * 2, p.hPx - fw * 2, { fill: '#f8fafc', stroke: '#334155', 'stroke-width': 1.4 });
      // Left edge (x0,y0)->(x0,y1): positive bulge curves LEFT
      s += PT.dimArc(x0, y0, x0, y1, p.hLabel, { bulge: 18, fontSize: 15, labelOffset: 12 });
      // Bottom edge (x0,y1)->(x1,y1): positive bulge curves DOWN
      s += PT.dimArc(x0, y1, x1, y1, p.wLabel, { bulge: 18, fontSize: 15, labelOffset: 4 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U119",
    img_ids: ["U119"],
    classification: "STD",
    strategy: "STD",
    title: "삼각형 밑변과 높이 (8 cm, 6 cm)",
    defaultParams: {
      "basePx": 200,
      "heightPx": 150,
      "apexFrac": 0.53,
      "baseLabel": "8 cm",
      "heightLabel": "6 cm"
},
    variationParams: {
      "basePx": 210,
      "heightPx": 135,
      "apexFrac": 0.45,
      "baseLabel": "10 cm",
      "heightLabel": "7 cm"
},
    render: function render(p, PT) {
      const padL = 24, padT = 20, padR = 24, padB = 42;
      const w = padL + p.basePx + padR, h = padT + p.heightPx + padB;
      const xL = padL, xR = padL + p.basePx, yB = padT + p.heightPx;
      const ax = xL + p.basePx * (p.apexFrac || 0.5), ay = padT;
      let s = '';
      s += PT.polygon([[xL, yB], [xR, yB], [ax, ay]], { fill: '#cccccc', stroke: '#111111', 'stroke-width': 1.8 });
      s += PT.dashedLine(ax, ay, ax, yB, { stroke: '#111111', 'stroke-width': 1.4 });
      s += PT.rightAngle(ax, yB, ax, ay, xL, yB, 10);
      // Height curved arc slightly to the right of altitude
      s += PT.dimArc(ax, ay, ax, yB, p.heightLabel, { bulge: -14, fontSize: 15, labelOffset: -12 });
      // Base curved arc below
      s += PT.dimArc(xL, yB, xR, yB, p.baseLabel, { bulge: 18, fontSize: 15, labelOffset: 4 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U120",
    img_ids: ["U120"],
    classification: "STD",
    strategy: "STD",
    title: "5×5 격자 백분율 모델 (8/25 = 32%)",
    defaultParams: {
      "rows": 5,
      "cols": 5,
      "cellW": 34,
      "cellH": 34,
      "shaded": [
            [
                  0,
                  0
            ],
            [
                  0,
                  1
            ],
            [
                  0,
                  2
            ],
            [
                  0,
                  3
            ],
            [
                  1,
                  0
            ],
            [
                  1,
                  1
            ],
            [
                  1,
                  2
            ],
            [
                  1,
                  3
            ]
      ]
},
    variationParams: {
      "rows": 5,
      "cols": 5,
      "cellW": 34,
      "cellH": 34,
      "shaded": [
            [
                  0,
                  0
            ],
            [
                  0,
                  1
            ],
            [
                  0,
                  2
            ],
            [
                  1,
                  0
            ],
            [
                  1,
                  1
            ],
            [
                  1,
                  2
            ],
            [
                  2,
                  0
            ],
            [
                  2,
                  1
            ],
            [
                  2,
                  2
            ]
      ]
},
    render: function render(p, PT) {
      const pad = 18;
      const cw = p.cellW || 36, ch = p.cellH || 36;
      const gw = p.cols * cw, gh = p.rows * ch;
      const w = gw + pad * 2, h = gh + pad * 2;
      let s = '';
      const shadedSet = new Set((p.shaded || []).map(rc => rc[0] + ',' + rc[1]));
      for (let r = 0; r < p.rows; r++) {
        for (let c = 0; c < p.cols; c++) {
          const fill = shadedSet.has(r + ',' + c) ? (p.shadeColor || '#c8c8c8') : '#ffffff';
          s += PT.rect(pad + c * cw, pad + r * ch, cw, ch, { fill, stroke: 'none' });
        }
      }
      for (let r = 1; r < p.rows; r++) {
        s += PT.dashedLine(pad, pad + r * ch, pad + gw, pad + r * ch, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      for (let c = 1; c < p.cols; c++) {
        s += PT.dashedLine(pad + c * cw, pad, pad + c * cw, pad + gh, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      s += PT.rect(pad, pad, gw, gh, { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U121",
    img_ids: ["U121"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 직사각형 (4 cm × 2 cm)",
    defaultParams: {
      "rows": 5,
      "cols": 5,
      "u": 32,
      "rx": 1,
      "ry": 2,
      "rw": 4,
      "rh": 2,
      "unitLabel": "1 cm"
},
    variationParams: {
      "rows": 5,
      "cols": 6,
      "u": 30,
      "rx": 1,
      "ry": 1,
      "rw": 3,
      "rh": 2,
      "unitLabel": "1 cm"
},
    render: function render(p, PT) {
      const padL = 44, padT = 30, padR = 18, padB = 18;
      const u = p.u || 32;
      const gw = p.cols * u, gh = p.rows * u;
      const w = padL + gw + padR, h = padT + gh + padB;
      let s = '';
      for (let r = 0; r <= p.rows; r++) {
        s += PT.dashedLine(padL, padT + r * u, padL + gw, padT + r * u, { stroke: '#93c5fd', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
      }
      for (let c = 0; c <= p.cols; c++) {
        s += PT.dashedLine(padL + c * u, padT, padL + c * u, padT + gh, { stroke: '#93c5fd', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
      }
      // 1 cm top and left markers
      s += PT.text(padL + u / 2, padT - 12, p.unitLabel || '1 cm', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(padL - 20, padT + u / 2, p.unitLabel || '1 cm', { 'font-size': 12.5, 'font-weight': '600' });
      // Shaded rectangle
      s += PT.rect(padL + p.rx * u, padT + p.ry * u, p.rw * u, p.rh * u, { fill: '#c8c8c8', stroke: '#111111', 'stroke-width': 1.8 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U122",
    img_ids: ["U122"],
    classification: "STD",
    strategy: "STD",
    title: "정삼각형 16등분 색칠 모델 (6/16)",
    defaultParams: {
      "n": 4,
      "side": 200,
      "shadeDown": true
},
    variationParams: {
      "n": 3,
      "side": 190,
      "shadeDown": true
},
    render: function render(p, PT) {
      const pad = 20;
      const n = p.n || 4, side = p.side || 200;
      const H = side * Math.sqrt(3) / 2;
      const w = side + pad * 2, h = H + pad * 2;
      const topX = w / 2, topY = pad;
      const pt = (r, c) => [topX + (c - r / 2) * (side / n), topY + r * (H / n)];
      let s = '';
      // Draw small triangles
      for (let r = 0; r < n; r++) {
        // Downward triangles (between row r and r+1)
        for (let c = 0; c < r; c++) {
          const p1 = pt(r, c), p2 = pt(r, c + 1), p3 = pt(r + 1, c + 1);
          const fill = p.shadeDown ? '#c8c8c8' : '#ffffff';
          s += PT.polygon([p1, p2, p3], { fill, stroke: '#333333', 'stroke-width': 1.1, 'stroke-dasharray': '4,3' });
        }
      }
      // Dashed internal grid lines
      for (let r = 1; r < n; r++) {
        const a = pt(r, 0), b = pt(r, r);
        s += PT.dashedLine(a[0], a[1], b[0], b[1], { stroke: '#333333', 'stroke-width': 1.1, 'stroke-dasharray': '4,3' });
      }
      for (let c = 1; c < n; c++) {
        const a = pt(c, c), b = pt(n, c);
        s += PT.dashedLine(a[0], a[1], b[0], b[1], { stroke: '#333333', 'stroke-width': 1.1, 'stroke-dasharray': '4,3' });
        const d = pt(c, 0), e = pt(n, n - c);
        s += PT.dashedLine(d[0], d[1], e[0], e[1], { stroke: '#333333', 'stroke-width': 1.1, 'stroke-dasharray': '4,3' });
      }
      // Outer solid triangle
      s += PT.polygon([pt(0, 0), pt(n, 0), pt(n, n)], { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U123",
    img_ids: ["U123"],
    classification: "STD",
    strategy: "STD",
    title: "5×2 등분 직사각형 색칠 모델 (6/10)",
    defaultParams: {
      "rows": 2,
      "cols": 5,
      "cellW": 42,
      "cellH": 42,
      "shaded": [
            [
                  0,
                  1
            ],
            [
                  0,
                  2
            ],
            [
                  0,
                  3
            ],
            [
                  1,
                  0
            ],
            [
                  1,
                  2
            ],
            [
                  1,
                  4
            ]
      ]
},
    variationParams: {
      "rows": 2,
      "cols": 5,
      "cellW": 42,
      "cellH": 42,
      "shaded": [
            [
                  0,
                  0
            ],
            [
                  0,
                  2
            ],
            [
                  1,
                  1
            ],
            [
                  1,
                  3
            ]
      ]
},
    render: function render(p, PT) {
      const pad = 18;
      const cw = p.cellW || 36, ch = p.cellH || 36;
      const gw = p.cols * cw, gh = p.rows * ch;
      const w = gw + pad * 2, h = gh + pad * 2;
      let s = '';
      const shadedSet = new Set((p.shaded || []).map(rc => rc[0] + ',' + rc[1]));
      for (let r = 0; r < p.rows; r++) {
        for (let c = 0; c < p.cols; c++) {
          const fill = shadedSet.has(r + ',' + c) ? (p.shadeColor || '#c8c8c8') : '#ffffff';
          s += PT.rect(pad + c * cw, pad + r * ch, cw, ch, { fill, stroke: 'none' });
        }
      }
      for (let r = 1; r < p.rows; r++) {
        s += PT.dashedLine(pad, pad + r * ch, pad + gw, pad + r * ch, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      for (let c = 1; c < p.cols; c++) {
        s += PT.dashedLine(pad + c * cw, pad, pad + c * cw, pad + gh, { stroke: '#333333', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      }
      s += PT.rect(pad, pad, gw, gh, { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U124",
    img_ids: ["U124"],
    classification: "STD",
    strategy: "STD",
    title: "빈 띠그래프 양식 (0~100%)",
    defaultParams: {
      "title": "",
      "blankBar": true,
      "barW": 340,
      "barH": 36,
      "showMinor1": false
},
    variationParams: {
      "title": "종류별 조사 결과",
      "blankBar": true,
      "barW": 340,
      "barH": 36,
      "showMinor1": true
},
    render: function render(p, PT) {
      return PT.bandGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U125",
    img_ids: ["U125"],
    classification: "STD",
    strategy: "STD",
    title: "원그래프 - 종류별 음식점의 수",
    defaultParams: {
      "title": "종류별 음식점의 수",
      "r": 74,
      "segments": [
            {
                  "label": "한식",
                  "pct": 28,
                  "color": "#f97316"
            },
            {
                  "label": "중식",
                  "pct": 17,
                  "color": "#fde047"
            },
            {
                  "label": "일식",
                  "pct": 15,
                  "color": "#38bdf8"
            },
            {
                  "label": "분식",
                  "pct": 34,
                  "color": "#a3e635"
            },
            {
                  "label": "기타",
                  "pct": 6,
                  "color": "#cbd5e1",
                  "outside": true
            }
      ]
},
    variationParams: {
      "title": "종류별 음식점의 수",
      "r": 74,
      "segments": [
            {
                  "label": "한식",
                  "pct": 35,
                  "color": "#f97316"
            },
            {
                  "label": "중식",
                  "pct": 20,
                  "color": "#fde047"
            },
            {
                  "label": "일식",
                  "pct": 15,
                  "color": "#38bdf8"
            },
            {
                  "label": "분식",
                  "pct": 22,
                  "color": "#a3e635"
            },
            {
                  "label": "기타",
                  "pct": 8,
                  "color": "#cbd5e1",
                  "outside": true
            }
      ]
},
    render: function render(p, PT) {
      return PT.pieGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U126",
    img_ids: ["U126"],
    classification: "STD",
    strategy: "STD",
    title: "빈 원그래프 양식 (0~100%)",
    defaultParams: {
      "title": "",
      "r": 76,
      "blankCircle": true,
      "show1Ticks": false
},
    variationParams: {
      "title": "항목별 비율",
      "r": 76,
      "blankCircle": true,
      "show1Ticks": true
},
    render: function render(p, PT) {
      return PT.pieGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U127",
    img_ids: ["U127"],
    classification: "STD",
    strategy: "STD",
    title: "띠그래프 - 음식별 판매량 (빈칸 포함)",
    defaultParams: {
      "title": "음식별 판매량",
      "barW": 360,
      "barH": 44,
      "showMinor1": true,
      "segments": [
            {
                  "label": "불고기",
                  "pct": 30,
                  "color": "#f1f5f9"
            },
            {
                  "label": "비빔밥",
                  "pct": 28,
                  "color": "#e2e8f0"
            },
            {
                  "label": "김치찌개",
                  "pct": 25,
                  "color": "#cbd5e1"
            },
            {
                  "label": "제육볶음",
                  "pct": 12,
                  "color": "#94a3b8",
                  "blankPct": true,
                  "callout": true
            },
            {
                  "label": "된장찌개",
                  "pct": 5,
                  "color": "#64748b",
                  "callout": true
            }
      ]
},
    variationParams: {
      "title": "음식별 판매량",
      "barW": 360,
      "barH": 44,
      "showMinor1": true,
      "segments": [
            {
                  "label": "불고기",
                  "pct": 32,
                  "color": "#f1f5f9"
            },
            {
                  "label": "비빔밥",
                  "pct": 26,
                  "color": "#e2e8f0"
            },
            {
                  "label": "김치찌개",
                  "pct": 24,
                  "color": "#cbd5e1"
            },
            {
                  "label": "제육볶음",
                  "pct": 10,
                  "color": "#94a3b8",
                  "blankPct": true,
                  "callout": true
            },
            {
                  "label": "된장찌개",
                  "pct": 8,
                  "color": "#64748b",
                  "callout": true
            }
      ]
},
    render: function render(p, PT) {
      return PT.bandGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U128",
    img_ids: ["U128"],
    classification: "STD",
    strategy: "STD",
    title: "원그래프 - 가고 싶은 나라별 학생 수",
    defaultParams: {
      "title": "가고 싶은 나라별 학생 수",
      "r": 74,
      "segments": [
            {
                  "label": "미국",
                  "pct": 32,
                  "color": "#fb923c"
            },
            {
                  "label": "호주",
                  "pct": 28,
                  "color": "#fde047"
            },
            {
                  "label": "일본",
                  "pct": 16,
                  "color": "#38bdf8"
            },
            {
                  "label": "프랑스",
                  "pct": 20,
                  "color": "#a3e635"
            },
            {
                  "label": "기타",
                  "pct": 4,
                  "color": "#cbd5e1",
                  "outside": true
            }
      ]
},
    variationParams: {
      "title": "가고 싶은 나라별 학생 수",
      "r": 74,
      "segments": [
            {
                  "label": "미국",
                  "pct": 28,
                  "color": "#fb923c"
            },
            {
                  "label": "호주",
                  "pct": 24,
                  "color": "#fde047"
            },
            {
                  "label": "일본",
                  "pct": 22,
                  "color": "#38bdf8"
            },
            {
                  "label": "프랑스",
                  "pct": 20,
                  "color": "#a3e635"
            },
            {
                  "label": "기타",
                  "pct": 6,
                  "color": "#cbd5e1",
                  "outside": true
            }
      ]
},
    render: function render(p, PT) {
      return PT.pieGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U129",
    img_ids: ["U129"],
    classification: "STD",
    strategy: "STD",
    title: "원그래프 - 장래 희망별 학생 수",
    defaultParams: {
      "title": "장래 희망별 학생 수",
      "r": 76,
      "show1Ticks": false,
      "segments": [
            {
                  "label": "선생님",
                  "pct": 30,
                  "color": "#ffffff"
            },
            {
                  "label": "운동선수",
                  "pct": 25,
                  "color": "#e5e7eb"
            },
            {
                  "label": "디자이너",
                  "pct": 20,
                  "color": "#d1d5db"
            },
            {
                  "label": "의사",
                  "pct": 15,
                  "color": "#9ca3af"
            },
            {
                  "label": "기타",
                  "pct": 10,
                  "color": "#6b7280",
                  "outside": false
            }
      ]
},
    variationParams: {
      "title": "장래 희망별 학생 수",
      "r": 76,
      "show1Ticks": false,
      "segments": [
            {
                  "label": "선생님",
                  "pct": 35,
                  "color": "#ffffff"
            },
            {
                  "label": "운동선수",
                  "pct": 20,
                  "color": "#e5e7eb"
            },
            {
                  "label": "디자이너",
                  "pct": 20,
                  "color": "#d1d5db"
            },
            {
                  "label": "의사",
                  "pct": 15,
                  "color": "#9ca3af"
            },
            {
                  "label": "기타",
                  "pct": 10,
                  "color": "#6b7280",
                  "outside": false
            }
      ]
},
    render: function render(p, PT) {
      return PT.pieGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U130",
    img_ids: ["U130"],
    classification: "STD",
    strategy: "STD",
    title: "띠그래프 - 키우는 애완동물별 학생 수",
    defaultParams: {
      "title": "키우는 애완동물별 학생 수",
      "barW": 360,
      "barH": 44,
      "showMinor1": true,
      "segments": [
            {
                  "label": "강아지",
                  "pct": 34,
                  "color": "#bef264"
            },
            {
                  "label": "고양이",
                  "pct": 31,
                  "color": "#d8b4fe"
            },
            {
                  "label": "물고기",
                  "pct": 20,
                  "color": "#fca5a5"
            },
            {
                  "label": "햄스터",
                  "pct": 15,
                  "color": "#fdba74"
            }
      ]
},
    variationParams: {
      "title": "키우는 애완동물별 학생 수",
      "barW": 360,
      "barH": 44,
      "showMinor1": true,
      "segments": [
            {
                  "label": "강아지",
                  "pct": 40,
                  "color": "#bef264"
            },
            {
                  "label": "고양이",
                  "pct": 25,
                  "color": "#d8b4fe"
            },
            {
                  "label": "물고기",
                  "pct": 20,
                  "color": "#fca5a5"
            },
            {
                  "label": "햄스터",
                  "pct": 15,
                  "color": "#fdba74"
            }
      ]
},
    render: function render(p, PT) {
      return PT.bandGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U131",
    img_ids: ["U131"],
    classification: "STD",
    strategy: "STD",
    title: "빈 띠그래프 양식 (1% 눈금)",
    defaultParams: {
      "title": "",
      "blankBar": true,
      "barW": 360,
      "barH": 36,
      "showMinor1": true
},
    variationParams: {
      "title": "항목별 백분율",
      "blankBar": true,
      "barW": 360,
      "barH": 36,
      "showMinor1": true
},
    render: function render(p, PT) {
      return PT.bandGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U132",
    img_ids: ["U132"],
    classification: "STD",
    strategy: "STD",
    title: "원그래프 - 좋아하는 간식별 학생 수",
    defaultParams: {
      "title": "좋아하는 간식별 학생 수",
      "r": 74,
      "segments": [
            {
                  "label": "빵",
                  "pct": 40,
                  "color": "#f97316"
            },
            {
                  "label": "떡",
                  "pct": 20,
                  "color": "#fde047"
            },
            {
                  "label": "과일",
                  "pct": 25,
                  "color": "#38bdf8"
            },
            {
                  "label": "우유",
                  "pct": 10,
                  "color": "#a3e635",
                  "outside": true
            },
            {
                  "label": "기타",
                  "pct": 5,
                  "color": "#cbd5e1",
                  "outside": true
            }
      ]
},
    variationParams: {
      "title": "좋아하는 간식별 학생 수",
      "r": 74,
      "segments": [
            {
                  "label": "빵",
                  "pct": 35,
                  "color": "#f97316"
            },
            {
                  "label": "떡",
                  "pct": 25,
                  "color": "#fde047"
            },
            {
                  "label": "과일",
                  "pct": 25,
                  "color": "#38bdf8"
            },
            {
                  "label": "우유",
                  "pct": 10,
                  "color": "#a3e635",
                  "outside": true
            },
            {
                  "label": "기타",
                  "pct": 5,
                  "color": "#cbd5e1",
                  "outside": true
            }
      ]
},
    render: function render(p, PT) {
      return PT.pieGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U133",
    img_ids: ["U133"],
    classification: "STD",
    strategy: "STD",
    title: "띠그래프 - 좋아하는 케이크별 학생 수 (빈칸 포함)",
    defaultParams: {
      "title": "좋아하는 케이크별 학생 수",
      "barW": 370,
      "barH": 44,
      "showMinor1": true,
      "segments": [
            {
                  "label": "초콜릿",
                  "pct": 35,
                  "color": "#ffffff",
                  "inline": true
            },
            {
                  "label": "생크림",
                  "pct": 25,
                  "color": "#e5e7eb",
                  "inline": true
            },
            {
                  "label": "치즈",
                  "pct": 20,
                  "color": "#d1d5db",
                  "inline": true
            },
            {
                  "label": "과일",
                  "pct": 15,
                  "color": "#9ca3af",
                  "blankPct": true
            },
            {
                  "label": "기타",
                  "pct": 5,
                  "color": "#6b7280",
                  "callout": true
            }
      ]
},
    variationParams: {
      "title": "좋아하는 케이크별 학생 수",
      "barW": 370,
      "barH": 44,
      "showMinor1": true,
      "segments": [
            {
                  "label": "초콜릿",
                  "pct": 30,
                  "color": "#ffffff",
                  "inline": true
            },
            {
                  "label": "생크림",
                  "pct": 30,
                  "color": "#e5e7eb",
                  "inline": true
            },
            {
                  "label": "치즈",
                  "pct": 20,
                  "color": "#d1d5db",
                  "inline": true
            },
            {
                  "label": "과일",
                  "pct": 15,
                  "color": "#9ca3af",
                  "blankPct": true
            },
            {
                  "label": "기타",
                  "pct": 5,
                  "color": "#6b7280",
                  "callout": true
            }
      ]
},
    render: function render(p, PT) {
      return PT.bandGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U134",
    img_ids: ["U134"],
    classification: "STD",
    strategy: "STD",
    title: "두 원그래프 비교 (여가 활동)",
    defaultParams: {
      "r": 64,
      "left": [
            {
                  "label": "보드게임",
                  "pct": 38,
                  "color": "#ffffff"
            },
            {
                  "label": "독서",
                  "pct": 25,
                  "color": "#e5e7eb"
            },
            {
                  "label": "줄넘기",
                  "pct": 20,
                  "color": "#cbd5e1"
            },
            {
                  "label": "기타",
                  "pct": 17,
                  "color": "#9ca3af"
            }
      ],
      "right": [
            {
                  "label": "농구",
                  "pct": 40,
                  "color": "#ffffff"
            },
            {
                  "label": "줄넘기",
                  "pct": 28,
                  "color": "#e5e7eb"
            },
            {
                  "label": "독서",
                  "pct": 20,
                  "color": "#cbd5e1"
            },
            {
                  "label": "기타",
                  "pct": 12,
                  "color": "#9ca3af"
            }
      ]
},
    variationParams: {
      "r": 64,
      "left": [
            {
                  "label": "보드게임",
                  "pct": 35,
                  "color": "#ffffff"
            },
            {
                  "label": "독서",
                  "pct": 30,
                  "color": "#e5e7eb"
            },
            {
                  "label": "줄넘기",
                  "pct": 20,
                  "color": "#cbd5e1"
            },
            {
                  "label": "기타",
                  "pct": 15,
                  "color": "#9ca3af"
            }
      ],
      "right": [
            {
                  "label": "농구",
                  "pct": 36,
                  "color": "#ffffff"
            },
            {
                  "label": "줄넘기",
                  "pct": 30,
                  "color": "#e5e7eb"
            },
            {
                  "label": "독서",
                  "pct": 22,
                  "color": "#cbd5e1"
            },
            {
                  "label": "기타",
                  "pct": 12,
                  "color": "#9ca3af"
            }
      ]
},
    render: function render(p, PT) {
      const r = p.r || 64;
      const w = r * 4 + 174, h = r * 2 + 64;
      const cy = h / 2;
      let s = '';
      s += PT.pieGraphGroup(r + 36, cy, r, { segments: p.left, show1Ticks: false, fontSize: 10.5 });
      s += PT.pieGraphGroup(w - r - 36, cy, r, { segments: p.right, show1Ticks: false, fontSize: 10.5 });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U135",
    img_ids: ["U135"],
    classification: "STD",
    strategy: "STD",
    title: "그림그래프 - 태어난 계절별 학생 수",
    defaultParams: {
      "title": "태어난 계절별 학생 수",
      "cells": [
            {
                  "label": "봄",
                  "tens": 3,
                  "ones": 7
            },
            {
                  "label": "여름",
                  "tens": 0,
                  "ones": 0
            },
            {
                  "label": "가을",
                  "tens": 0,
                  "ones": 0
            },
            {
                  "label": "겨울",
                  "tens": 0,
                  "ones": 0
            }
      ],
      "unitTen": "10명",
      "unitOne": "1명"
},
    variationParams: {
      "title": "태어난 계절별 학생 수",
      "cells": [
            {
                  "label": "봄",
                  "tens": 2,
                  "ones": 4
            },
            {
                  "label": "여름",
                  "tens": 3,
                  "ones": 2
            },
            {
                  "label": "가을",
                  "tens": 0,
                  "ones": 0
            },
            {
                  "label": "겨울",
                  "tens": 0,
                  "ones": 0
            }
      ],
      "unitTen": "10명",
      "unitOne": "1명"
},
    render: function render(p, PT) {
      const pad = 16, cw = 156, ch = 84;
      const w = pad * 2 + cw * 2, h = pad * 2 + 28 + ch * 2 + 34;
      const gx = pad, gy = pad + 26;
      let s = '';
      s += PT.text(w / 2, pad + 10, p.title || '', { 'font-size': 15, 'font-weight': '700' });
      const drawBadge = (cx, cy, r) => {
        return PT.circle(cx, cy, r, { fill: '#fde047', stroke: '#ca8a04', 'stroke-width': 1.3 }) +
               PT.circle(cx, cy, r * 0.45, { fill: '#fef9c3', stroke: '#ca8a04', 'stroke-width': 0.9 });
      };
      for (let i = 0; i < 4; i++) {
        const rr = Math.floor(i / 2), cc = i % 2;
        const x = gx + cc * cw, y = gy + rr * ch;
        s += PT.rect(x, y, cw, ch, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.5 });
        const cell = p.cells[i] || { label: '', tens: 0, ones: 0 };
        s += PT.text(x + 18, y + 16, cell.label, { 'font-size': 13.5, 'font-weight': '700', 'text-anchor': 'start' });
        for (let t = 0; t < (cell.tens || 0); t++) {
          s += drawBadge(x + 56 + t * 32, y + 22, 12);
        }
        for (let o = 0; o < (cell.ones || 0); o++) {
          const rowO = Math.floor(o / 5), colO = o % 5;
          s += drawBadge(x + 26 + colO * 24, y + 52 + rowO * 20, 7.5);
        }
      }
      // Legend bottom-right
      const ly = gy + ch * 2 + 18;
      s += drawBadge(w - 148, ly, 11);
      s += PT.text(w - 130, ly + 1, ': ' + (p.unitTen || '10명'), { 'font-size': 12.5, 'text-anchor': 'start', 'font-weight': '600' });
      s += drawBadge(w - 68, ly, 7);
      s += PT.text(w - 56, ly + 1, ': ' + (p.unitOne || '1명'), { 'font-size': 12.5, 'text-anchor': 'start', 'font-weight': '600' });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U136",
    img_ids: ["U136"],
    classification: "STD",
    strategy: "STD",
    title: "원그래프 - 종류별 주스 판매량",
    defaultParams: {
      "title": "종류별 주스 판매량",
      "r": 76,
      "show1Ticks": false,
      "segments": [
            {
                  "label": "사과맛",
                  "pct": 30,
                  "color": "#ffffff"
            },
            {
                  "label": "오렌지맛",
                  "pct": 25,
                  "color": "#f3f4f6"
            },
            {
                  "label": "키위맛",
                  "pct": 20,
                  "color": "#d1d5db"
            },
            {
                  "label": "바나나맛",
                  "pct": 15,
                  "color": "#9ca3af"
            },
            {
                  "label": "기타",
                  "pct": 10,
                  "color": "#6b7280",
                  "outside": false
            }
      ]
},
    variationParams: {
      "title": "종류별 주스 판매량",
      "r": 76,
      "show1Ticks": false,
      "segments": [
            {
                  "label": "사과맛",
                  "pct": 35,
                  "color": "#ffffff"
            },
            {
                  "label": "오렌지맛",
                  "pct": 25,
                  "color": "#f3f4f6"
            },
            {
                  "label": "키위맛",
                  "pct": 15,
                  "color": "#d1d5db"
            },
            {
                  "label": "바나나맛",
                  "pct": 15,
                  "color": "#9ca3af"
            },
            {
                  "label": "기타",
                  "pct": 10,
                  "color": "#6b7280",
                  "outside": false
            }
      ]
},
    render: function render(p, PT) {
      return PT.pieGraph(p);
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U137",
    img_ids: ["U137"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×1×3)",
    defaultParams: {
      "nx": 2,
      "ny": 1,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 1,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U138",
    img_ids: ["U138"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (3×2×1)",
    defaultParams: {
      "nx": 3,
      "ny": 2,
      "nz": 1,
      "u": 25
},
    variationParams: {
      "nx": 4,
      "ny": 2,
      "nz": 1,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U139",
    img_ids: ["U139"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×2×3)",
    defaultParams: {
      "nx": 2,
      "ny": 2,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 2,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U140",
    img_ids: ["U140"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (1×1×3)",
    defaultParams: {
      "nx": 1,
      "ny": 1,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 1,
      "ny": 1,
      "nz": 4,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U141",
    img_ids: ["U141"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×3×3)",
    defaultParams: {
      "nx": 2,
      "ny": 3,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 2,
      "nz": 3,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U142",
    img_ids: ["U142"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (3×5×7 cm)",
    defaultParams: {
      "wPx": 74,
      "hPx": 124,
      "dx": 57,
      "dy": -41,
      "wLabel": "3 cm",
      "dLabel": "5 cm",
      "hLabel": "7 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 80,
      "hPx": 124,
      "dx": 58,
      "dy": -42,
      "wLabel": "4 cm",
      "dLabel": "6 cm",
      "hLabel": "8 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U143",
    img_ids: ["U143"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×6×2 cm)",
    defaultParams: {
      "wPx": 110,
      "hPx": 65,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "6 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 103,
      "hPx": 69,
      "dx": 70,
      "dy": -50,
      "wLabel": "6 cm",
      "dLabel": "8 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U144",
    img_ids: ["U144"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×5×4 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 107,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "5 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 80,
      "dx": 70,
      "dy": -50,
      "wLabel": "6 cm",
      "dLabel": "6 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U145",
    img_ids: ["U145"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (4×4×5 cm)",
    defaultParams: {
      "wPx": 107,
      "hPx": 124,
      "dx": 61,
      "dy": -44,
      "wLabel": "4 cm",
      "dLabel": "4 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 110,
      "hPx": 124,
      "dx": 62,
      "dy": -45,
      "wLabel": "5 cm",
      "dLabel": "5 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U146",
    img_ids: ["U146"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (3×5×5 cm)",
    defaultParams: {
      "wPx": 89,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "3 cm",
      "dLabel": "5 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 95,
      "hPx": 95,
      "dx": 70,
      "dy": -50,
      "wLabel": "4 cm",
      "dLabel": "6 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U147",
    img_ids: ["U147"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×5×2 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 71,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "5 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 80,
      "dx": 70,
      "dy": -50,
      "wLabel": "6 cm",
      "dLabel": "6 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U148",
    img_ids: ["U148"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (4×7×5 cm)",
    defaultParams: {
      "wPx": 87,
      "hPx": 100,
      "dx": 70,
      "dy": -50,
      "wLabel": "4 cm",
      "dLabel": "7 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 92,
      "hPx": 103,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "8 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U149",
    img_ids: ["U149"],
    classification: "STD",
    strategy: "STD",
    title: "정육면체 겨냥도 (7 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "",
      "dLabel": "",
      "hLabel": "7 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "",
      "dLabel": "",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U150",
    img_ids: ["U150"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (4×1.5×3 m)",
    defaultParams: {
      "wPx": 124,
      "hPx": 103,
      "dx": 41,
      "dy": -29,
      "wLabel": "4 m",
      "dLabel": "1.5 m",
      "hLabel": "",
      "wBlank": false,
      "dBlank": false,
      "hBlank": true,
      "blankUnit": "m"
},
    variationParams: {
      "wPx": 124,
      "hPx": 89,
      "dx": 41,
      "dy": -30,
      "wLabel": "5 m",
      "dLabel": "2 m",
      "hLabel": "",
      "wBlank": false,
      "dBlank": false,
      "hBlank": true,
      "blankUnit": "m"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U151",
    img_ids: ["U151"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 전개도 (8×4×5 cm)",
    defaultParams: {
      "wPx": 84,
      "dPx": 46,
      "hPx": 56,
      "wLabel": "8 cm",
      "dLabel": "4 cm",
      "hLabel": "5 cm",
      "hSide": "left"
},
    variationParams: {
      "wPx": 88,
      "dPx": 44,
      "hPx": 60,
      "wLabel": "9 cm",
      "dLabel": "5 cm",
      "hLabel": "6 cm",
      "hSide": "left"
},
    render: function render(p, PT) {
      const padL = 56, padT = 36, padR = 54, padB = 24;
      const w0 = p.dPx, w1 = p.wPx, sh = p.hPx;
      const widths = [w0, w1, w0, w1];
      const totalStripW = (w0 + w1) * 2;
      const w = padL + totalStripW + padR;
      const h = padT + w0 + sh + w0 + padB;
      const ox = padL, oy = padT + w0;
      let s = '';
      // Light gray fill for all 6 faces
      s += PT.rect(ox, oy, totalStripW, sh, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy - w0, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy + sh, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      const net = PT.rectPrismNet(ox, oy, widths, sh, { idx: 1, h: w0 }, { idx: 1, h: w0 }, { stroke: '#111111', sw: 1.6, dashSw: 1.2 });
      s += net.body;
      // Top flap width dimArc
      s += PT.dimArc(ox + w0, oy - w0, ox + w0 + w1, oy - w0, p.wLabel, { bulge: -14, fontSize: 13.5, labelOffset: -4 });
      // Top flap right depth dimArc
      s += PT.dimArc(ox + w0 + w1, oy - w0, ox + w0 + w1, oy, p.dLabel, { bulge: -14, fontSize: 13.5, labelOffset: -12 });
      // Height dimArc (left or right)
      if (p.hSide === 'right') {
        s += PT.dimArc(ox + totalStripW, oy, ox + totalStripW, oy + sh, p.hLabel, { bulge: -15, fontSize: 13.5, labelOffset: -12 });
      } else {
        s += PT.dimArc(ox, oy, ox, oy + sh, p.hLabel, { bulge: 15, fontSize: 13.5, labelOffset: 12 });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U152",
    img_ids: ["U152"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (8×5×4 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 80,
      "dx": 53,
      "dy": -38,
      "wLabel": "8 cm",
      "dLabel": "5 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 85,
      "dx": 55,
      "dy": -39,
      "wLabel": "9 cm",
      "dLabel": "6 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U153",
    img_ids: ["U153"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (3×6×2 cm)",
    defaultParams: {
      "wPx": 80,
      "hPx": 65,
      "dx": 70,
      "dy": -50,
      "wLabel": "3 cm",
      "dLabel": "6 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 87,
      "hPx": 74,
      "dx": 70,
      "dy": -50,
      "wLabel": "4 cm",
      "dLabel": "7 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U154",
    img_ids: ["U154"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (6×9×4 cm)",
    defaultParams: {
      "wPx": 95,
      "hPx": 75,
      "dx": 70,
      "dy": -50,
      "wLabel": "6 cm",
      "dLabel": "9 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 92,
      "hPx": 92,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "8 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U155",
    img_ids: ["U155"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×3×3)",
    defaultParams: {
      "nx": 2,
      "ny": 3,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 3,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U156",
    img_ids: ["U156"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (3×1×3)",
    defaultParams: {
      "nx": 3,
      "ny": 1,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 2,
      "ny": 1,
      "nz": 4,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U157",
    img_ids: ["U157"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×2×2)",
    defaultParams: {
      "nx": 2,
      "ny": 2,
      "nz": 2,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 2,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U158",
    img_ids: ["U158"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×1×3)",
    defaultParams: {
      "nx": 2,
      "ny": 1,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 1,
      "nz": 3,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U159",
    img_ids: ["U159"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (4×1×2)",
    defaultParams: {
      "nx": 4,
      "ny": 1,
      "nz": 2,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 1,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U160",
    img_ids: ["U160"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×6×4 cm)",
    defaultParams: {
      "wPx": 110,
      "hPx": 95,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "6 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 74,
      "dx": 57,
      "dy": -41,
      "wLabel": "7 cm",
      "dLabel": "5 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U161",
    img_ids: ["U161"],
    classification: "STD",
    strategy: "STD",
    title: "두 직육면체 부피 비교 (5×8×6 m, 4×10×□ m)",
    defaultParams: {
      "left": {
            "wPx": 92,
            "hPx": 103,
            "dx": 70,
            "dy": -50,
            "wLabel": "5 m",
            "dLabel": "8 m",
            "hLabel": "6 m",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "m"
      },
      "right": {
            "wPx": 71,
            "hPx": 89,
            "dx": 70,
            "dy": -50,
            "wLabel": "4 m",
            "dLabel": "10 m",
            "hLabel": "",
            "wBlank": false,
            "dBlank": false,
            "hBlank": true,
            "blankUnit": "m"
      }
},
    variationParams: {
      "left": {
            "wPx": 124,
            "hPx": 95,
            "dx": 62,
            "dy": -45,
            "wLabel": "6 m",
            "dLabel": "5 m",
            "hLabel": "4 m",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "m"
      },
      "right": {
            "wPx": 69,
            "hPx": 92,
            "dx": 70,
            "dy": -50,
            "wLabel": "3 m",
            "dLabel": "8 m",
            "hLabel": "",
            "wBlank": false,
            "dBlank": false,
            "hBlank": true,
            "blankUnit": "m"
      }
},
    render: function render(p, PT) {
      const padL = 22, padT = 22, padR = 68, padB = 44, gap = 64;
      const a = p.left, b = p.right;
      const maxTop = Math.max(Math.abs(a.dy) + a.hPx, Math.abs(b.dy) + b.hPx);
      const wA = a.wPx + a.dx, wB = b.wPx + b.dx;
      const w = padL + wA + gap + wB + padR;
      const h = padT + maxTop + padB;
      const oyA = padT + maxTop - a.hPx;
      const oyB = padT + maxTop - b.hPx;
      let s = '';
      s += PT.rectPrism3D(padL, oyA, a.wPx, a.hPx, a.dx, a.dy, Object.assign({ fontSize: 13 }, a));
      s += PT.rectPrism3D(padL + wA + gap, oyB, b.wPx, b.hPx, b.dx, b.dy, Object.assign({ fontSize: 13 }, b));
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U162",
    img_ids: ["U162"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (4×4×4 m)",
    defaultParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "4 m",
      "dLabel": "4 m",
      "hLabel": "4 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    variationParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 m",
      "dLabel": "5 m",
      "hLabel": "5 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U163",
    img_ids: ["U163"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (2×3×4 m)",
    defaultParams: {
      "wPx": 80,
      "hPx": 124,
      "dx": 58,
      "dy": -42,
      "wLabel": "2 m",
      "dLabel": "3 m",
      "hLabel": "4 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    variationParams: {
      "wPx": 89,
      "hPx": 124,
      "dx": 61,
      "dy": -44,
      "wLabel": "3 m",
      "dLabel": "4 m",
      "hLabel": "5 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U164",
    img_ids: ["U164"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (8×2×2 m)",
    defaultParams: {
      "wPx": 124,
      "hPx": 56,
      "dx": 34,
      "dy": -24,
      "wLabel": "8 m",
      "dLabel": "2 m",
      "hLabel": "2 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    variationParams: {
      "wPx": 124,
      "hPx": 53,
      "dx": 38,
      "dy": -27,
      "wLabel": "9 m",
      "dLabel": "3 m",
      "hLabel": "2 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U165",
    img_ids: ["U165"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (2×0.4×0.5 m)",
    defaultParams: {
      "wPx": 124,
      "hPx": 56,
      "dx": 30,
      "dy": -22,
      "wLabel": "2 m",
      "dLabel": "0.4 m",
      "hLabel": "0.5 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    variationParams: {
      "wPx": 124,
      "hPx": 51,
      "dx": 29,
      "dy": -21,
      "wLabel": "3 m",
      "dLabel": "0.5 m",
      "hLabel": "0.6 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U166",
    img_ids: ["U166"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (6×3×4 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 95,
      "dx": 47,
      "dy": -34,
      "wLabel": "6 cm",
      "dLabel": "3 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 100,
      "dx": 50,
      "dy": -36,
      "wLabel": "7 cm",
      "dLabel": "4 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U167",
    img_ids: ["U167"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 전개도 (6×3×4 cm)",
    defaultParams: {
      "wPx": 82,
      "dPx": 44,
      "hPx": 56,
      "wLabel": "6 cm",
      "dLabel": "3 cm",
      "hLabel": "4 cm",
      "hSide": "left"
},
    variationParams: {
      "wPx": 86,
      "dPx": 46,
      "hPx": 54,
      "wLabel": "7 cm",
      "dLabel": "4 cm",
      "hLabel": "5 cm",
      "hSide": "left"
},
    render: function render(p, PT) {
      const padL = 56, padT = 36, padR = 54, padB = 24;
      const w0 = p.dPx, w1 = p.wPx, sh = p.hPx;
      const widths = [w0, w1, w0, w1];
      const totalStripW = (w0 + w1) * 2;
      const w = padL + totalStripW + padR;
      const h = padT + w0 + sh + w0 + padB;
      const ox = padL, oy = padT + w0;
      let s = '';
      // Light gray fill for all 6 faces
      s += PT.rect(ox, oy, totalStripW, sh, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy - w0, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy + sh, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      const net = PT.rectPrismNet(ox, oy, widths, sh, { idx: 1, h: w0 }, { idx: 1, h: w0 }, { stroke: '#111111', sw: 1.6, dashSw: 1.2 });
      s += net.body;
      // Top flap width dimArc
      s += PT.dimArc(ox + w0, oy - w0, ox + w0 + w1, oy - w0, p.wLabel, { bulge: -14, fontSize: 13.5, labelOffset: -4 });
      // Top flap right depth dimArc
      s += PT.dimArc(ox + w0 + w1, oy - w0, ox + w0 + w1, oy, p.dLabel, { bulge: -14, fontSize: 13.5, labelOffset: -12 });
      // Height dimArc (left or right)
      if (p.hSide === 'right') {
        s += PT.dimArc(ox + totalStripW, oy, ox + totalStripW, oy + sh, p.hLabel, { bulge: -15, fontSize: 13.5, labelOffset: -12 });
      } else {
        s += PT.dimArc(ox, oy, ox, oy + sh, p.hLabel, { bulge: 15, fontSize: 13.5, labelOffset: 12 });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U168",
    img_ids: ["U168"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×7×6 cm)",
    defaultParams: {
      "wPx": 100,
      "hPx": 112,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "7 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 103,
      "hPx": 92,
      "dx": 70,
      "dy": -50,
      "wLabel": "6 cm",
      "dLabel": "8 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U169",
    img_ids: ["U169"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (10×15×6 cm)",
    defaultParams: {
      "wPx": 95,
      "hPx": 71,
      "dx": 70,
      "dy": -50,
      "wLabel": "10 cm",
      "dLabel": "15 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 95,
      "hPx": 73,
      "dx": 70,
      "dy": -50,
      "wLabel": "8 cm",
      "dLabel": "12 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U170",
    img_ids: ["U170"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (3×2×1)",
    defaultParams: {
      "nx": 3,
      "ny": 2,
      "nz": 1,
      "u": 25
},
    variationParams: {
      "nx": 2,
      "ny": 3,
      "nz": 1,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U171",
    img_ids: ["U171"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (4×1×2)",
    defaultParams: {
      "nx": 4,
      "ny": 1,
      "nz": 2,
      "u": 25
},
    variationParams: {
      "nx": 5,
      "ny": 1,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U172",
    img_ids: ["U172"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×3×2)",
    defaultParams: {
      "nx": 2,
      "ny": 3,
      "nz": 2,
      "u": 25
},
    variationParams: {
      "nx": 3,
      "ny": 2,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U173",
    img_ids: ["U173"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (2×1×3)",
    defaultParams: {
      "nx": 2,
      "ny": 1,
      "nz": 3,
      "u": 25
},
    variationParams: {
      "nx": 2,
      "ny": 2,
      "nz": 2,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U174",
    img_ids: ["U174"],
    classification: "STD",
    strategy: "STD",
    title: "단위 쌓기나무 직육면체 (3×1×1)",
    defaultParams: {
      "nx": 3,
      "ny": 1,
      "nz": 1,
      "u": 25
},
    variationParams: {
      "nx": 4,
      "ny": 1,
      "nz": 1,
      "u": 25
},
    render: function render(p, PT) {
      return PT.unitCubeArray(p.nx, p.ny, p.nz, { u: p.u || 25 });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U175",
    img_ids: ["U175"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (7×4×3 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 74,
      "dx": 50,
      "dy": -36,
      "wLabel": "7 cm",
      "dLabel": "4 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 80,
      "dx": 53,
      "dy": -38,
      "wLabel": "8 cm",
      "dLabel": "5 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U176",
    img_ids: ["U176"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (6×5×5 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 110,
      "dx": 62,
      "dy": -45,
      "wLabel": "6 cm",
      "dLabel": "5 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 112,
      "dx": 50,
      "dy": -36,
      "wLabel": "7 cm",
      "dLabel": "4 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U177",
    img_ids: ["U177"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (11×12×8 cm)",
    defaultParams: {
      "wPx": 117,
      "hPx": 95,
      "dx": 70,
      "dy": -50,
      "wLabel": "",
      "dLabel": "12 cm",
      "hLabel": "8 cm",
      "wBlank": true,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 116,
      "hPx": 89,
      "dx": 70,
      "dy": -50,
      "wLabel": "",
      "dLabel": "10 cm",
      "hLabel": "6 cm",
      "wBlank": true,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U178",
    img_ids: ["U178"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (6×9×5 cm)",
    defaultParams: {
      "wPx": 95,
      "hPx": 85,
      "dx": 70,
      "dy": -50,
      "wLabel": "6 cm",
      "dLabel": "9 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 92,
      "hPx": 103,
      "dx": 70,
      "dy": -50,
      "wLabel": "5 cm",
      "dLabel": "8 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U179",
    img_ids: ["U179"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (500×300×150 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 61,
      "dx": 51,
      "dy": -37,
      "wLabel": "500 cm",
      "dLabel": "300 cm",
      "hLabel": "150 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 61,
      "dx": 53,
      "dy": -38,
      "wLabel": "400 cm",
      "dLabel": "250 cm",
      "hLabel": "120 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U180",
    img_ids: ["U180"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 전개도 (8×4×3 cm)",
    defaultParams: {
      "wPx": 88,
      "dPx": 48,
      "hPx": 38,
      "wLabel": "8 cm",
      "dLabel": "4 cm",
      "hLabel": "3 cm",
      "hSide": "left"
},
    variationParams: {
      "wPx": 90,
      "dPx": 44,
      "hPx": 42,
      "wLabel": "10 cm",
      "dLabel": "5 cm",
      "hLabel": "4 cm",
      "hSide": "left"
},
    render: function render(p, PT) {
      const padL = 56, padT = 36, padR = 54, padB = 24;
      const w0 = p.dPx, w1 = p.wPx, sh = p.hPx;
      const widths = [w0, w1, w0, w1];
      const totalStripW = (w0 + w1) * 2;
      const w = padL + totalStripW + padR;
      const h = padT + w0 + sh + w0 + padB;
      const ox = padL, oy = padT + w0;
      let s = '';
      // Light gray fill for all 6 faces
      s += PT.rect(ox, oy, totalStripW, sh, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy - w0, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy + sh, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      const net = PT.rectPrismNet(ox, oy, widths, sh, { idx: 1, h: w0 }, { idx: 1, h: w0 }, { stroke: '#111111', sw: 1.6, dashSw: 1.2 });
      s += net.body;
      // Top flap width dimArc
      s += PT.dimArc(ox + w0, oy - w0, ox + w0 + w1, oy - w0, p.wLabel, { bulge: -14, fontSize: 13.5, labelOffset: -4 });
      // Top flap right depth dimArc
      s += PT.dimArc(ox + w0 + w1, oy - w0, ox + w0 + w1, oy, p.dLabel, { bulge: -14, fontSize: 13.5, labelOffset: -12 });
      // Height dimArc (left or right)
      if (p.hSide === 'right') {
        s += PT.dimArc(ox + totalStripW, oy, ox + totalStripW, oy + sh, p.hLabel, { bulge: -15, fontSize: 13.5, labelOffset: -12 });
      } else {
        s += PT.dimArc(ox, oy, ox, oy + sh, p.hLabel, { bulge: 15, fontSize: 13.5, labelOffset: 12 });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U181",
    img_ids: ["U181"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (9×9×9 m)",
    defaultParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "9 m",
      "dLabel": "9 m",
      "hLabel": "9 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    variationParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "8 m",
      "dLabel": "8 m",
      "hLabel": "8 m",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "m"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U182",
    img_ids: ["U182"],
    classification: "STD",
    strategy: "STD",
    title: "두 직육면체 겉넓이 합 (8×5×11 cm, 15×10×7 cm)",
    defaultParams: {
      "left": {
            "wPx": 101,
            "hPx": 124,
            "dx": 44,
            "dy": -32,
            "wLabel": "8 cm",
            "dLabel": "5 cm",
            "hLabel": "11 cm",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "cm"
      },
      "right": {
            "wPx": 124,
            "hPx": 77,
            "dx": 55,
            "dy": -39,
            "wLabel": "15 cm",
            "dLabel": "10 cm",
            "hLabel": "7 cm",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "cm"
      }
},
    variationParams: {
      "left": {
            "wPx": 95,
            "hPx": 124,
            "dx": 44,
            "dy": -31,
            "wLabel": "6 cm",
            "dLabel": "4 cm",
            "hLabel": "9 cm",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "cm"
      },
      "right": {
            "wPx": 124,
            "hPx": 73,
            "dx": 55,
            "dy": -39,
            "wLabel": "12 cm",
            "dLabel": "8 cm",
            "hLabel": "5 cm",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "cm"
      }
},
    render: function render(p, PT) {
      const padL = 22, padT = 22, padR = 68, padB = 44, gap = 64;
      const a = p.left, b = p.right;
      const maxTop = Math.max(Math.abs(a.dy) + a.hPx, Math.abs(b.dy) + b.hPx);
      const wA = a.wPx + a.dx, wB = b.wPx + b.dx;
      const w = padL + wA + gap + wB + padR;
      const h = padT + maxTop + padB;
      const oyA = padT + maxTop - a.hPx;
      const oyB = padT + maxTop - b.hPx;
      let s = '';
      s += PT.rectPrism3D(padL, oyA, a.wPx, a.hPx, a.dx, a.dy, Object.assign({ fontSize: 13 }, a));
      s += PT.rectPrism3D(padL + wA + gap, oyB, b.wPx, b.hPx, b.dx, b.dy, Object.assign({ fontSize: 13 }, b));
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U183",
    img_ids: ["U183"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (8×2×5 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 92,
      "dx": 34,
      "dy": -24,
      "wLabel": "8 cm",
      "dLabel": "2 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 75,
      "dx": 38,
      "dy": -27,
      "wLabel": "9 cm",
      "dLabel": "3 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U184",
    img_ids: ["U184"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (3×6×4 cm)",
    defaultParams: {
      "wPx": 80,
      "hPx": 95,
      "dx": 70,
      "dy": -50,
      "wLabel": "3 cm",
      "dLabel": "6 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 87,
      "hPx": 100,
      "dx": 70,
      "dy": -50,
      "wLabel": "4 cm",
      "dLabel": "7 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U185",
    img_ids: ["U185"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (2×3×3 cm)",
    defaultParams: {
      "wPx": 95,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "2 cm",
      "dLabel": "3 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 103,
      "hPx": 124,
      "dx": 70,
      "dy": -50,
      "wLabel": "3 cm",
      "dLabel": "4 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U186",
    img_ids: ["U186"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (6×2×2 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 65,
      "dx": 38,
      "dy": -27,
      "wLabel": "6 cm",
      "dLabel": "2 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 60,
      "dx": 43,
      "dy": -31,
      "wLabel": "7 cm",
      "dLabel": "3 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U187",
    img_ids: ["U187"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×3×2 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 71,
      "dx": 51,
      "dy": -37,
      "wLabel": "5 cm",
      "dLabel": "3 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 80,
      "dx": 55,
      "dy": -39,
      "wLabel": "6 cm",
      "dLabel": "4 cm",
      "hLabel": "3 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U188",
    img_ids: ["U188"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (4×3×4 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 58,
      "dy": -42,
      "wLabel": "4 cm",
      "dLabel": "3 cm",
      "hLabel": "4 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 124,
      "dx": 51,
      "dy": -37,
      "wLabel": "5 cm",
      "dLabel": "3 cm",
      "hLabel": "5 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U189",
    img_ids: ["U189"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (5×2×1 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 51,
      "dx": 41,
      "dy": -30,
      "wLabel": "5 cm",
      "dLabel": "2 cm",
      "hLabel": "1 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 65,
      "dx": 47,
      "dy": -34,
      "wLabel": "6 cm",
      "dLabel": "3 cm",
      "hLabel": "2 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U190",
    img_ids: ["U190"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 겨냥도 (18×6×8 cm)",
    defaultParams: {
      "wPx": 124,
      "hPx": 75,
      "dx": 38,
      "dy": -27,
      "wLabel": "18 cm",
      "dLabel": "6 cm",
      "hLabel": "8 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    variationParams: {
      "wPx": 124,
      "hPx": 71,
      "dx": 38,
      "dy": -27,
      "wLabel": "15 cm",
      "dLabel": "5 cm",
      "hLabel": "6 cm",
      "wBlank": false,
      "dBlank": false,
      "hBlank": false,
      "blankUnit": "cm"
},
    render: function render(p, PT) {
      const padL = 26, padT = 22, padR = 78, padB = 54;
      const wPx = p.wPx || 110, hPx = p.hPx || 85, dx = p.dx || 54, dy = p.dy || -36;
      const w = padL + wPx + dx + padR;
      const h = padT + Math.abs(dy) + hPx + padB;
      const ox = padL, oy = padT + Math.abs(dy);
      const s = PT.rectPrism3D(ox, oy, wPx, hPx, dx, dy, {
        wLabel: p.wLabel || '',
        dLabel: p.dLabel || '',
        hLabel: p.hLabel || '',
        wBlank: !!p.wBlank,
        dBlank: !!p.dBlank,
        hBlank: !!p.hBlank,
        blankUnit: p.blankUnit || 'cm',
        fontSize: p.fontSize || 14,
      });
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U191",
    img_ids: ["U191"],
    classification: "STD",
    strategy: "STD",
    title: "직육면체 전개도 (50 cm × 30 cm × 2 m)",
    defaultParams: {
      "wPx": 58,
      "dPx": 38,
      "hPx": 116,
      "wLabel": "50 cm",
      "dLabel": "30 cm",
      "hLabel": "2 m",
      "hSide": "right"
},
    variationParams: {
      "wPx": 62,
      "dPx": 40,
      "hPx": 110,
      "wLabel": "60 cm",
      "dLabel": "40 cm",
      "hLabel": "3 m",
      "hSide": "right"
},
    render: function render(p, PT) {
      const padL = 56, padT = 36, padR = 54, padB = 24;
      const w0 = p.dPx, w1 = p.wPx, sh = p.hPx;
      const widths = [w0, w1, w0, w1];
      const totalStripW = (w0 + w1) * 2;
      const w = padL + totalStripW + padR;
      const h = padT + w0 + sh + w0 + padB;
      const ox = padL, oy = padT + w0;
      let s = '';
      // Light gray fill for all 6 faces
      s += PT.rect(ox, oy, totalStripW, sh, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy - w0, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      s += PT.rect(ox + w0, oy + sh, w1, w0, { fill: '#d4d4d4', stroke: 'none' });
      const net = PT.rectPrismNet(ox, oy, widths, sh, { idx: 1, h: w0 }, { idx: 1, h: w0 }, { stroke: '#111111', sw: 1.6, dashSw: 1.2 });
      s += net.body;
      // Top flap width dimArc
      s += PT.dimArc(ox + w0, oy - w0, ox + w0 + w1, oy - w0, p.wLabel, { bulge: -14, fontSize: 13.5, labelOffset: -4 });
      // Top flap right depth dimArc
      s += PT.dimArc(ox + w0 + w1, oy - w0, ox + w0 + w1, oy, p.dLabel, { bulge: -14, fontSize: 13.5, labelOffset: -12 });
      // Height dimArc (left or right)
      if (p.hSide === 'right') {
        s += PT.dimArc(ox + totalStripW, oy, ox + totalStripW, oy + sh, p.hLabel, { bulge: -15, fontSize: 13.5, labelOffset: -12 });
      } else {
        s += PT.dimArc(ox, oy, ox, oy + sh, p.hLabel, { bulge: 15, fontSize: 13.5, labelOffset: 12 });
      }
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_U192",
    img_ids: ["U192"],
    classification: "STD",
    strategy: "STD",
    title: "두 직육면체 겉넓이 합 (12×4×□ cm, 6×6×6 cm)",
    defaultParams: {
      "left": {
            "wPx": 124,
            "hPx": 73,
            "dx": 38,
            "dy": -27,
            "wLabel": "12 cm",
            "dLabel": "4 cm",
            "hLabel": "",
            "wBlank": false,
            "dBlank": false,
            "hBlank": true,
            "blankUnit": "cm"
      },
      "right": {
            "wPx": 124,
            "hPx": 124,
            "dx": 70,
            "dy": -50,
            "wLabel": "6 cm",
            "dLabel": "6 cm",
            "hLabel": "6 cm",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "cm"
      }
},
    variationParams: {
      "left": {
            "wPx": 124,
            "hPx": 71,
            "dx": 47,
            "dy": -34,
            "wLabel": "10 cm",
            "dLabel": "5 cm",
            "hLabel": "",
            "wBlank": false,
            "dBlank": false,
            "hBlank": true,
            "blankUnit": "cm"
      },
      "right": {
            "wPx": 124,
            "hPx": 124,
            "dx": 70,
            "dy": -50,
            "wLabel": "5 cm",
            "dLabel": "5 cm",
            "hLabel": "5 cm",
            "wBlank": false,
            "dBlank": false,
            "hBlank": false,
            "blankUnit": "cm"
      }
},
    render: function render(p, PT) {
      const padL = 22, padT = 22, padR = 68, padB = 44, gap = 64;
      const a = p.left, b = p.right;
      const maxTop = Math.max(Math.abs(a.dy) + a.hPx, Math.abs(b.dy) + b.hPx);
      const wA = a.wPx + a.dx, wB = b.wPx + b.dx;
      const w = padL + wA + gap + wB + padR;
      const h = padT + maxTop + padB;
      const oyA = padT + maxTop - a.hPx;
      const oyB = padT + maxTop - b.hPx;
      let s = '';
      s += PT.rectPrism3D(padL, oyA, a.wPx, a.hPx, a.dx, a.dy, Object.assign({ fontSize: 13 }, a));
      s += PT.rectPrism3D(padL + wA + gap, oyB, b.wPx, b.hPx, b.dx, b.dy, Object.assign({ fontSize: 13 }, b));
      return PT.svg(w, h, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);


  // 3. Shared Core Runtime
(function (global) {
  'use strict';

  const CIRCLED = ['①', '②', '③', '④', '⑤'];

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      let t = (a += 0x6d2b79f5) >>> 0;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeRng(id, seed) {
    const s = (seed === undefined || seed === null) ? 1 : Number(seed);
    const fn = mulberry32(hashStr(String(id) + '::' + String(s)));
    const rng = {
      next: fn,
      int(min, max) {
        return Math.floor(fn() * (max - min + 1)) + min;
      },
      pick(arr) {
        return arr[Math.floor(fn() * arr.length)];
      },
      shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
          const j = Math.floor(fn() * (i + 1));
          const tmp = a[i];
          a[i] = a[j];
          a[j] = tmp;
        }
        return a;
      },
      pickN(arr, n) {
        return rng.shuffle(arr).slice(0, n);
      }
    };
    return rng;
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      const t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }

  function simp(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return [n / g, d / g];
  }

  function fracStr(n, d, mixed) {
    const [sn, sd] = simp(n, d);
    if (sd === 1) return String(sn);
    if (mixed && Math.abs(sn) > sd) {
      const sign = sn < 0 ? '-' : '';
      const an = Math.abs(sn);
      const w = Math.floor(an / sd);
      const r = an % sd;
      return `${sign}${josa(String(w), '과/와')} ${r}/${sd}`;
    }
    return `${sn}/${sd}`;
  }

  function fmtDec(x, maxDec) {
    const d = maxDec === undefined ? 4 : maxDec;
    const v = Number(Number(x).toFixed(d));
    if (Object.is(v, -0)) return '0';
    return String(v);
  }

  function hasBatchim(word) {
    const s = String(word).trim().replace(/[)\]}>'".,!?%cmLkgm²³\s]+$/g, '');
    if (!s) return false;
    const ch = s.charCodeAt(s.length - 1);
    if (ch >= 0xac00 && ch <= 0xd7a3) {
      return (ch - 0xac00) % 28 !== 0;
    }
    const last = s[s.length - 1];
    if ('013678'.includes(last)) return true;
    if ('2459'.includes(last)) return false;
    return false;
  }

  function hasRieulBatchim(word) {
    const s = String(word).trim();
    if (!s) return false;
    const ch = s.charCodeAt(s.length - 1);
    if (ch >= 0xac00 && ch <= 0xd7a3) {
      return (ch - 0xac00) % 28 === 8;
    }
    const last = s[s.length - 1];
    return '178'.includes(last);
  }

  function josa(word, pair) {
    const [a, b] = pair.split('/');
    if (pair === '으로/로') {
      return word + (hasBatchim(word) && !hasRieulBatchim(word) ? a : b);
    }
    return word + (hasBatchim(word) ? a : b);
  }

  function makeMC(rng, correctStr, distractors) {
    const cStr = String(correctStr).trim();
    const pool = [cStr];
    const seen = new Set([cStr]);
    for (const d of distractors) {
      const ds = String(d).trim();
      if (ds && !seen.has(ds)) {
        seen.add(ds);
        pool.push(ds);
      }
      if (pool.length === 5) break;
    }
    // Smart numeric/fraction fallback if fewer than 5 unique choices (never emit '(1)' suffix)
    let guard = 1;
    while (pool.length < 5 && guard < 60) {
      let cand = null;
      const mMixed = cStr.match(/^(\d+)[과와]\s+(\d+)\/(\d+)(.*)$/);
      const mFrac = cStr.match(/^(\d+)\/(\d+)(.*)$/);
      const mNum = cStr.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (mMixed) {
        const w = parseInt(mMixed[1], 10), num = parseInt(mMixed[2], 10), den = parseInt(mMixed[3], 10), suf = mMixed[4] || '';
        const nn = w * den + num + guard;
        cand = fracStr(nn, den, true) + suf;
      } else if (mFrac) {
        const num = parseInt(mFrac[1], 10), den = parseInt(mFrac[2], 10), suf = mFrac[3] || '';
        const newDen = den + guard + 1;
        const [sn, sd] = simp(num, newDen);
        cand = (sd === 1 ? `${sn}` : `${sn}/${sd}`) + suf;
        if (seen.has(cand)) {
          const [sn2, sd2] = simp(num + guard, den + 1);
          cand = (sd2 === 1 ? `${sn2}` : `${sn2}/${sd2}`) + suf;
        }
      } else if (mNum) {
        const val = parseFloat(mNum[1]), suf = mNum[2] || '';
        const decs = (mNum[1].split('.')[1] || '').length;
        const step = decs > 0 ? Math.pow(10, -decs) * (guard * 2 + 1) : (guard + 2);
        cand = fmtDec(val + step, decs) + suf;
      } else if (/\d+(?:\.\d+)?/.test(cStr)) {
        const mLast = cStr.match(/^(.*?)(\d+(?:\.\d+)?)([^\d]*)$/);
        if (mLast) {
          const val = parseFloat(mLast[2]);
          const decs = (mLast[2].split('.')[1] || '').length;
          const step = decs > 0 ? Math.pow(10, -decs) * (guard * 2 + 1) : (guard * 4 + 2);
          cand = mLast[1] + fmtDec(val + step, decs) + mLast[3];
        } else {
          cand = `${cStr} (${guard})`;
        }
      } else {
        cand = `${cStr} (${guard})`;
      }
      if (cand && !seen.has(cand)) {
        seen.add(cand);
        pool.push(cand);
      }
      guard++;
    }
    const shuffled = rng.shuffle(pool);
    const ansIdx = shuffled.indexOf(cStr);
    const choices = shuffled.map((txt, i) => `${CIRCLED[i]} ${txt}`);
    return {
      type: 'mc',
      choices,
      answer: CIRCLED[ansIdx],
      answerText: cStr
    };
  }

  function makeShort(val) {
    const s = String(val).trim();
    return {
      type: 'short',
      choices: null,
      answer: s
    };
  }

  function diff1to9(sheet, origDiff) {
    const base = origDiff === '하' ? 1 : (origDiff === '중' ? 4 : 7);
    const off = sheet === '기본1' ? 0 : (sheet === '기본2' ? 1 : 2);
    return Math.min(9, Math.max(1, base + off));
  }

  // Load PT and templates in Node environment or use globals in Browser
  let _PT = null;
  let _TEMPLATES = null;

  function ensurePT() {
    if (_PT && _TEMPLATES) return { PT: _PT, TEMPLATES: _TEMPLATES };
    if (global && global.PT && global.PT_TEMPLATES) {
      _PT = global.PT;
      _TEMPLATES = global.PT_TEMPLATES;
      return { PT: _PT, TEMPLATES: _TEMPLATES };
    }
    if (typeof require !== 'undefined') {
      const fs = require('fs');
      const path = require('path');
      const root = path.resolve(__dirname, '..');
      _PT = require(path.join(root, 'stage2/B2/picture_tool.js'));
      _TEMPLATES = {};
      for (const b of ['B1', 'B2']) {
        const tdir = path.join(root, 'stage2', b, 'templates');
        if (!fs.existsSync(tdir)) continue;
        for (const fn of fs.readdirSync(tdir)) {
          if (!fn.endsWith('.js')) continue;
          const tpl = require(path.join(tdir, fn));
          _TEMPLATES[tpl.id] = tpl;
          _TEMPLATES[tpl.id.replace(/^TPL_/, '')] = tpl;
        }
      }
      return { PT: _PT, TEMPLATES: _TEMPLATES };
    }
    throw new Error('PT and PT_TEMPLATES not loaded');
  }

  function renderTpl(tplId, params) {
    const { PT, TEMPLATES } = ensurePT();
    const key = tplId.startsWith('TPL_') ? tplId : 'TPL_' + tplId;
    const tpl = TEMPLATES[key] || TEMPLATES[tplId];
    if (!tpl) throw new Error('Template not found: ' + tplId);
    const merged = Object.assign({}, tpl.defaultParams || {}, params || {});
    return tpl.render(merged, PT);
  }

  function parseSvgBox(svgStr) {
    const vb = svgStr.match(/viewBox="([^"]+)"/);
    let w = 220, h = 160;
    if (vb) {
      const parts = vb[1].trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && !isNaN(parts[2]) && !isNaN(parts[3])) {
        w = parts[2];
        h = parts[3];
      }
    } else {
      const wm = svgStr.match(/width="([0-9.]+)"/);
      const hm = svgStr.match(/height="([0-9.]+)"/);
      if (wm) w = Number(wm[1]);
      if (hm) h = Number(hm[1]);
    }
    const inner = svgStr
      .replace(/^[\s\S]*?<svg[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');
    return { w, h, inner };
  }

  function composeSVGs(items, opts) {
    const { PT } = ensurePT();
    const o = opts || {};
    const cols = o.cols || Math.min(items.length, 3);
    const cellW = o.cellW || 180;
    const cellH = o.cellH || 150;
    const pad = o.pad || 12;
    const gap = o.gap || 12;
    const labelH = o.labelH || 24;
    const rows = Math.ceil(items.length / cols);
    const totalW = pad * 2 + cols * cellW + (cols - 1) * gap;
    const totalH = pad * 2 + rows * (cellH + labelH) + (rows - 1) * gap;

    let body = '';
    items.forEach((it, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const x = pad + c * (cellW + gap);
      const y = pad + r * (cellH + labelH + gap);

      body += PT.rect(x, y, cellW, cellH + labelH, {
        fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.2, rx: 6, ry: 6
      });
      if (it.label) {
        body += PT.text(x + 12, y + 17, it.label, {
          'font-size': 14, 'font-weight': '700', 'text-anchor': 'start', fill: '#0f172a', halo: true
        });
      }
      const box = parseSvgBox(it.svg);
      // Namespace any url(#id) / id="..." inside inner SVG to avoid collisions
      const pfx = `cmp_${idx}_`;
      let inner = box.inner
        .replace(/id="([^"]+)"/g, `id="${pfx}$1"`)
        .replace(/url\(#([^)]+)\)/g, `url(#${pfx}$1)`);
      const availW = cellW - 12;
      const availH = cellH - 8;
      const sc = Math.min(availW / box.w, availH / box.h, 1.0);
      const ox = x + (cellW - box.w * sc) / 2;
      const oy = y + labelH + (cellH - box.h * sc) / 2;
      body += `<g transform="translate(${ox.toFixed(1)},${oy.toFixed(1)}) scale(${sc.toFixed(4)})">${inner}</g>`;
    });
    return PT.svg(totalW, totalH, body, { bg: '#f8fafc' });
  }

  function numDistractors(rng, correct, offsets, fmtFn) {
    const f = fmtFn || ((v) => String(v));
    const res = [];
    for (const off of offsets) {
      const v = correct + off;
      if (v > 0 && f(v) !== f(correct)) res.push(f(v));
    }
    return res;
  }

  const CORE = {
    CIRCLED,
    makeRng,
    gcd,
    lcm,
    simp,
    fracStr,
    fmtDec,
    hasBatchim,
    josa,
    makeMC,
    makeShort,
    diff1to9,
    ensurePT,
    renderTpl,
    composeSVGs,
    numDistractors
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CORE;
  }
  if (global) {
    global.E6_CORE = CORE;
  }
})(typeof window !== 'undefined' ? window : globalThis);


  // 4. Unit 1 ~ Unit 6 Generators
(function (global) {
  'use strict';

  const C = (typeof module !== 'undefined' && module.exports) ? require('./core.js') : global.E6_CORE;

  function makeFracDistractors(n, d, mixed) {
    const [sn, sd] = C.simp(n, d);
    const f = (a, b) => C.fracStr(a, b, mixed);
    const out = [
      f(sn + 1, sd),
      f(Math.max(1, sn - 1), sd),
      f(sn, sd + 1),
      f(sn, Math.max(2, sd - 1)),
      f(sd, Math.max(1, sn)),
      f(sn + 2, sd),
      f(sn, sd + 2),
      f(sn + 1, sd + 1),
      f(Math.max(1, sn + 3), sd + 2)
    ];
    return out;
  }

  function unit1Item(id, sheet, origDiff, genFn) {
    const difficulty = C.diff1to9(sheet, origDiff);
    return {
      id,
      unit: '1. 분수의 나눗셈',
      unitName: '1. 분수의 나눗셈',
      difficulty,
      generate(seed) {
        const rng = C.makeRng(id, seed);
        const res = genFn(rng);
        return {
          id,
          unit: '1. 분수의 나눗셈',
          difficulty,
          type: res.type,
          question: res.question,
          choices: res.choices || null,
          answer: res.answer,
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const ITEMS = [
    // 01: E6_61_U1_기본1_01 (U001)
    unit1Item('E6_61_U1_기본1_01', '기본1', '하', (rng) => {
      const a = rng.int(2, 4);
      const [rows, cols] = rng.pick([[2, 2], [2, 3], [1, 5], [2, 4], [3, 3]]);
      const b = rows * cols;
      const [sn, sd] = C.simp(a, b);
      const ans = `${sn}/${sd}`;
      const svg = C.renderTpl('U001', { count: a, rows, cols, size: 68, gap: 24 });
      return {
        ...C.makeShort(ans),
        question: `그림은 크기가 같은 정사각형 ${a}개를 각각 ${b}등분한 것입니다. ${a} ÷ ${b}의 몫을 기약분수로 구하세요.`,
        solution: `${a} ÷ ${b} = ${a}/${b}${sn !== a ? ` = ${ans}` : ''}입니다.`,
        svg
      };
    }),

    // 02: E6_61_U1_기본1_02
    unit1Item('E6_61_U1_기본1_02', '기본1', '하', (rng) => {
      const a = rng.int(2, 6);
      const b = rng.int(a + 1, 9);
      const food = rng.pick(['피자', '케이크', '파이', '빈대떡']);
      const unitW = food === '피자' || food === '케이크' ? '판' : '개';
      const correct = `${a} ÷ ${b}`;
      const mc = C.makeMC(rng, correct, [
        `${a} × ${b}`,
        `${b} ÷ ${a}`,
        `${a} ÷ 1/${b}`,
        `${b} ÷ 1/${a}`
      ]);
      return {
        ...mc,
        question: `${food} ${a}${unitW}을 ${b}명이 똑같이 나누어 먹으려고 합니다. 한 명이 먹을 ${food}의 양을 구하는 식으로 바른 것은 어느 것인가요?`,
        solution: `전체 양(${a})을 사람 수(${b})로 나누어야 하므로 ${a} ÷ ${b}입니다.`
      };
    }),

    // 03: E6_61_U1_기본1_03 (U002, U003)
    unit1Item('E6_61_U1_기본1_03', '기본1', '하', (rng) => {
      const a = rng.int(2, 8);
      let b = rng.int(a + 2, 13);
      while (C.gcd(a, b) !== 1) b++;
      const ans = `${a}/${b}`;
      const svg = C.renderTpl('U002', { boxes: [{ val: String(a) }, { blank: true }], ops: [`÷ ${b}`] });
      const mc = C.makeMC(rng, ans, makeFracDistractors(a, b, false));
      return {
        ...mc,
        question: `그림의 나눗셈을 계산하여 빈칸에 알맞은 분수를 고르세요.`,
        solution: `${a} ÷ ${b} = ${ans}입니다.`,
        svg
      };
    }),

    // 04: E6_61_U1_기본1_04
    unit1Item('E6_61_U1_기본1_04', '기본1', '중', (rng) => {
      const a = rng.int(2, 7);
      let b = rng.int(a + 1, 11);
      while (C.gcd(a, b) !== 1) b++;
      const item = rng.pick(['리본', '색테이프', '털실', '끈']);
      const ans = `${a}/${b}`;
      return {
        ...C.makeShort(ans),
        question: `${item} ${a} m를 ${b}명이 똑같이 나누어 가지려고 합니다. 한 명이 가지게 되는 ${item}의 길이는 몇 m인지 분수로 구하세요. (단위 제외)`,
        solution: `${a} ÷ ${b} = ${ans} (m)입니다.`
      };
    }),

    // 05: E6_61_U1_기본1_05
    unit1Item('E6_61_U1_기본1_05', '기본1', '중', (rng) => {
      const b = rng.int(4, 9);
      let a = rng.int(b + 1, b * 2 - 1);
      while (C.gcd(a, b) !== 1) a++;
      const ans = C.fracStr(a, b, true);
      const mc = C.makeMC(rng, ans, makeFracDistractors(a, b, true));
      return {
        ...mc,
        question: `나눗셈 ${a} ÷ ${b}의 몫을 대분수로 나타낸 것은 어느 것인가요?`,
        solution: `${a} ÷ ${b} = ${a}/${b} = ${ans}입니다.`
      };
    }),

    // 06: E6_61_U1_기본1_06
    unit1Item('E6_61_U1_기본1_06', '기본1', '중', (rng) => {
      const pool = [
        [5, 9], [7, 11], [6, 5], [8, 5], [9, 4], [11, 4], [13, 5], [7, 3], [10, 7], [12, 11], [5, 3], [11, 6]
      ];
      const chosen = rng.pickN(pool, 5);
      chosen.sort((x, y) => (y[0] / y[1]) - (x[0] / x[1]));
      // Ensure strict unique max
      if (chosen[0][0] * chosen[1][1] === chosen[1][0] * chosen[0][1]) {
        chosen[0] = [chosen[0][0] + 2, chosen[0][1]];
      }
      const correct = `${chosen[0][0]} ÷ ${chosen[0][1]}`;
      const mc = C.makeMC(rng, correct, chosen.slice(1).map(([a, b]) => `${a} ÷ ${b}`));
      return {
        ...mc,
        question: `다음 중 나눗셈의 몫이 가장 큰 것은 어느 것인가요?`,
        solution: `각 식의 몫을 비교하면 ${correct} = ${C.fracStr(chosen[0][0], chosen[0][1], true)}로 가장 큽니다.`
      };
    }),

    // 07: E6_61_U1_기본1_07
    unit1Item('E6_61_U1_기본1_07', '기본1', '상', (rng) => {
      const bottles = rng.int(4, 9);
      let num = rng.int(bottles + 1, bottles + 6);
      const days = rng.int(3, 6);
      const [sn, sd] = C.simp(num, days);
      const ans = C.fracStr(sn, sd, true);
      const drink = rng.pick(['우유', '오렌지주스', '보리차', '포도주스']);
      const mc = C.makeMC(rng, `${ans} L`, makeFracDistractors(sn, sd, true).map(s => `${s} L`));
      return {
        ...mc,
        question: `한 병에 ${num}/${bottles} L씩 들어 있는 ${drink}가 ${bottles}병 있습니다. 이 ${drink}를 ${days}일 동안 똑같이 나누어 마시려면 하루에 마셔야 할 ${drink}는 몇 L인가요?`,
        solution: `전체 양은 ${num}/${bottles} × ${bottles} = ${num} L이고, ${days}일로 나누면 ${num} ÷ ${days} = ${ans} L입니다.`
      };
    }),

    // 08: E6_61_U1_기본1_08
    unit1Item('E6_61_U1_기본1_08', '기본1', '중', (rng) => {
      const a = rng.int(4, 9);
      let b = rng.int(a + 2, a * 2 - 1);
      while (b % a === 0) b++;
      const [sn, sd] = C.simp(b, a);
      const correct = C.fracStr(sn, sd, true);
      const mc = C.makeMC(rng, correct, [
        C.fracStr(sd, sn, false),
        C.fracStr(sn + 1, sd, true),
        C.fracStr(Math.max(1, sn - 1), sd, true),
        C.fracStr(sn, sd + 1, true)
      ]);
      return {
        ...mc,
        question: `□ 안에 들어갈 분수는 얼마인가요?\n\n${a} × □ = ${b}`,
        solution: `□ = ${b} ÷ ${a} = ${b}/${a} = ${correct}입니다.`
      };
    }),

    // 09: E6_61_U1_기본1_09
    unit1Item('E6_61_U1_기본1_09', '기본1', '하', (rng) => {
      const d = rng.int(7, 15);
      const n = rng.int(2, d - 1);
      const k = rng.int(3, 7);
      const [sn, sd] = C.simp(n, d * k);
      const correct = `${sn}/${sd}`;
      const mc = C.makeMC(rng, correct, [
        `${n * k}/${d}`,
        `${n}/${d + k}`,
        `${sn + 1}/${sd}`,
        `${n}/${d * (k + 1)}`
      ]);
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k}를 분수의 곱셈으로 나타내어 계산한 기약분수는 얼마인가요?`,
        solution: `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k} = ${n}/${d * k}${sn !== n ? ` = ${correct}` : ''}입니다.`
      };
    }),

    // 10: E6_61_U1_기본1_10
    unit1Item('E6_61_U1_기본1_10', '기본1', '중', (rng) => {
      const sideNum = rng.int(1, 4);
      let d = rng.int(sideNum * 4 + 1, sideNum * 4 + 7);
      while (C.gcd(sideNum, d) !== 1) d++;
      const perimNum = sideNum * 4;
      const correct = `${sideNum}/${d} m`;
      const mc = C.makeMC(rng, correct, [
        `${sideNum + 1}/${d} m`,
        `${sideNum + 2}/${d} m`,
        `${perimNum}/${d} m`,
        `${sideNum}/${d * 2} m`
      ]);
      return {
        ...mc,
        question: `네 변의 길이의 합이 ${perimNum}/${d} m인 정사각형이 있습니다. 이 정사각형의 한 변의 길이는 얼마인가요?`,
        solution: `정사각형의 한 변의 길이는 둘레를 4로 나누면 되므로 ${perimNum}/${d} ÷ 4 = ${sideNum}/${d} m입니다.`
      };
    }),

    // 11: E6_61_U1_기본1_11
    unit1Item('E6_61_U1_기본1_11', '기본1', '하', (rng) => {
      const k = rng.int(2, 5);
      const q = rng.int(2, 4);
      const n = k * q;
      let d = rng.int(n + 1, n + 7);
      while (C.gcd(q, d) !== 1) d++;
      const ans = `${q}/${d}`;
      return {
        ...C.makeShort(ans),
        question: `${n}/${d} ÷ ${k}의 몫을 기약분수로 구하세요.`,
        solution: `분자가 ${k}의 배수이므로 ${n}/${d} ÷ ${k} = (${n} ÷ ${k})/${d} = ${ans}입니다.`
      };
    }),

    // 12: E6_61_U1_기본1_12
    unit1Item('E6_61_U1_기본1_12', '기본1', '중', (rng) => {
      const k = rng.int(2, 5);
      const q = rng.int(2, 4);
      const n = k * q;
      let d = rng.int(n + 1, n + 5);
      while (C.gcd(q, d) !== 1) d++;
      const correct = `${n}/${d} ÷ ${k} = ${q}/${d}`;
      const mc = C.makeMC(rng, correct, [
        `${n}/${d} ÷ ${k} = ${n * k}/${d}`,
        `${n}/${d} ÷ ${k} = ${d}/${q}`,
        `${n}/${d} ÷ ${k} = ${q}/${d * k}`,
        `${n}/${d} ÷ ${k} = ${n}/${d + k}`
      ]);
      return {
        ...mc,
        question: `다음 중 바르게 계산한 식을 찾아보세요.`,
        solution: `${n}/${d} ÷ ${k} = (${n} ÷ ${k})/${d} = ${q}/${d}입니다.`
      };
    }),

    // 13: E6_61_U1_기본1_13
    unit1Item('E6_61_U1_기본1_13', '기본1', '하', (rng) => {
      const d = rng.int(5, 11);
      let n = rng.int(2, d - 1);
      const k = rng.int(2, 6);
      while (C.gcd(n, k) !== 1 || C.gcd(n, d) !== 1) n = (n % (d - 1)) + 1;
      const ans = `${n}/${d * k}`;
      const mc = C.makeMC(rng, ans, [
        `${n * k}/${d}`,
        `${n}/${d + k}`,
        `${n + 1}/${d * k}`,
        `${n}/${d * (k + 1)}`
      ]);
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k}의 계산 결과는 얼마인가요?`,
        solution: `${n}/${d} × 1/${k} = ${ans}입니다.`
      };
    }),

    // 14: E6_61_U1_기본1_14 (U004, U005, U006)
    unit1Item('E6_61_U1_기본1_14', '기본1', '상', (rng) => {
      const cards = rng.pickN([2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const [a, b, c] = cards;
      // Smallest (진분수) ÷ (자연수): smallest numerator a, largest product b*c in denominator -> a / (b*c)
      const [sn, sd] = C.simp(a, b * c);
      const ans = `${sn}/${sd}`;
      const svg = C.composeSVGs(
        cards.map(num => ({ label: '', svg: C.renderTpl('U004', { num, w: 68, h: 84, stroke: '#2e8b2e' }) })),
        { cols: 3, cellW: 100, cellH: 100, labelH: 6 }
      );
      const mc = C.makeMC(rng, ans, [
        C.fracStr(b, a * c, false),
        C.fracStr(c, a * b, false),
        C.fracStr(a, b + c, false),
        C.fracStr(a + 1, b * c, false)
      ]);
      return {
        ...mc,
        question: `주어진 3장의 숫자 카드(${a}, ${b}, ${c})를 모두 한 번씩 사용하여 (분수) ÷ (자연수) 식을 만들 때, 계산 결과가 가장 작은 값은 얼마인가요?`,
        solution: `몫이 가장 작으려면 분자가 가장 작고(${a}), 분모와 나누는 자연수가 가장 커야(${b}, ${c}) 하므로 ${a}/${c} ÷ ${b} = ${a}/${b * c}${sn !== a ? ` = ${ans}` : ''}입니다.`,
        svg
      };
    }),

    // 15: E6_61_U1_기본1_15
    unit1Item('E6_61_U1_기본1_15', '기본1', '상', (rng) => {
      const k = rng.int(3, 8);
      let x = rng.int(2, 9);
      while (x % k === 0) x++;
      const wrongRes = x * k;
      const [sn, sd] = C.simp(x, k);
      const ans = C.fracStr(sn, sd, false);
      const mc = C.makeMC(rng, ans, [
        String(x),
        `1/${k}`,
        C.fracStr(sd, sn, false),
        C.fracStr(sn, sd * 2, false)
      ]);
      return {
        ...mc,
        question: `어떤 자연수를 ${k}로 나누어야 할 것을 잘못하여 곱했더니 ${C.josa(String(wrongRes), '이/가')} 되었습니다. 바르게 계산한 답은 얼마일까요?`,
        solution: `어떤 수는 ${wrongRes} ÷ ${k} = ${x}입니다. 바르게 계산하면 ${x} ÷ ${k} = ${ans}입니다.`
      };
    }),

    // 16: E6_61_U1_기본1_16
    unit1Item('E6_61_U1_기본1_16', '기본1', '중', (rng) => {
      const d = rng.int(4, 9);
      let n = rng.int(2, d - 1);
      const people = rng.int(2, 5);
      while (C.gcd(n, d) !== 1 || C.gcd(n, people) !== 1) {
        n = (n % (d - 1)) + 1;
        if (n === 1) break;
      }
      const [sn, sd] = C.simp(n, d * people);
      const ans = `${sn}/${sd}`;
      const drink = rng.pick(['사과주스', '포도주스', '레모네이드', '식혜']);
      return {
        ...C.makeShort(ans),
        question: `${drink} ${n}/${d} L를 ${people}명이 똑같이 나누어 마셨습니다. 한 사람이 마신 ${drink}는 몇 L인지 기약분수로 구하세요. (단위 제외)`,
        solution: `${n}/${d} ÷ ${people} = ${n}/${d} × 1/${people} = ${ans} (L)입니다.`
      };
    }),

    // 17: E6_61_U1_기본1_17
    unit1Item('E6_61_U1_기본1_17', '기본1', '중', (rng) => {
      const d = rng.int(5, 9);
      const w = rng.int(2, 6);
      const n = rng.int(1, d - 1);
      const h = rng.int(2, 4);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * h);
      const ans = `${C.fracStr(sn, sd, true)} m`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true).map(s => `${s} m`));
      return {
        ...mc,
        question: `넓이가 ${w}과 ${n}/${d} m²인 직사각형의 세로는 ${h} m입니다. 이 직사각형의 가로의 길이는 얼마입니까?`,
        solution: `가로 = 넓이 ÷ 세로 = ${w}과 ${n}/${d} ÷ ${h} = ${imp}/${d} × 1/${h} = ${ans}입니다.`
      };
    }),

    // 18: E6_61_U1_기본1_18
    unit1Item('E6_61_U1_기본1_18', '기본1', '상', (rng) => {
      const k = rng.int(2, 4);
      const w = rng.int(2, 5);
      const q = rng.int(1, 2);
      const n = k * q;
      const d = rng.int(n + 1, n + 5);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * k);
      const ans = C.fracStr(sn, sd, true);
      const mc = C.makeMC(rng, ans, [
        `${w}과 ${q}/${d}`,
        C.fracStr(sn + 1, sd, true),
        C.fracStr(Math.max(1, sn - 1), sd, true),
        C.fracStr(sn, sd + 1, true)
      ]);
      return {
        ...mc,
        question: `민수는 ${w}과 ${n}/${d} ÷ ${k}를 잘못 계산하여 ${w}과 ${q}/${d}라고 썼습니다. 이 식을 바르게 계산한 답은 얼마인가요?`,
        solution: `대분수를 가분수로 고쳐 계산하면 ${w}과 ${n}/${d} ÷ ${k} = ${imp}/${d} × 1/${k} = ${ans}입니다.`
      };
    }),

    // 19: E6_61_U1_기본1_19
    unit1Item('E6_61_U1_기본1_19', '기본1', '중', (rng) => {
      const w = rng.int(3, 7);
      const d = rng.int(3, 8);
      const n = rng.int(1, d - 1);
      const people = rng.int(3, 6);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * people);
      const ans = `${C.fracStr(sn, sd, true)} m`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true).map(s => `${s} m`));
      return {
        ...mc,
        question: `리본 ${w}과 ${n}/${d} m를 ${people}명에게 똑같이 나누어 주었다면 한 사람이 받은 리본의 길이는 몇 m인가요?`,
        solution: `${w}과 ${n}/${d} ÷ ${people} = ${imp}/${d} × 1/${people} = ${ans}입니다.`
      };
    }),

    // 20: E6_61_U1_기본1_20
    unit1Item('E6_61_U1_기본1_20', '기본1', '중', (rng) => {
      const d1 = rng.int(4, 10);
      const w1 = rng.int(3, 7);
      const n1 = rng.int(1, d1 - 1);
      const k1 = rng.int(3, 7);
      const d2 = rng.int(4, 10);
      const w2 = rng.int(3, 8);
      const n2 = rng.int(1, d2 - 1);
      const k2 = rng.int(3, 7);
      const lhs = (w1 * d1 + n1) / (d1 * k1);
      const rhs = (w2 * d2 + n2) / (d2 * k2);
      const sym = Math.abs(lhs - rhs) < 1e-9 ? '=' : (lhs > rhs ? '>' : '<');
      return {
        ...C.makeShort(sym),
        question: `두 나눗셈의 몫을 비교하여 ○ 안에 알맞은 부등호(>, =, < 중 하나)를 구하세요.\n\n(${w1}과 ${n1}/${d1} ÷ ${k1})  ○  (${w2}과 ${n2}/${d2} ÷ ${k2})`,
        solution: `왼쪽은 ${C.fracStr(w1 * d1 + n1, d1 * k1, true)}, 오른쪽은 ${C.fracStr(w2 * d2 + n2, d2 * k2, true)}이므로 알맞은 기호는 ${sym}입니다.`
      };
    }),

    // 21: E6_61_U1_기본2_01 (U007)
    unit1Item('E6_61_U1_기본2_01', '기본2', '하', (rng) => {
      const parts = rng.int(3, 8);
      const idx = rng.int(0, parts - 1);
      const ans = `1/${parts}`;
      const svg = C.renderTpl('U007', { parts, shadedIdx: [idx], startDeg: 0, r: 72, fill: '#94a3b8' });
      return {
        ...C.makeShort(ans),
        question: `그림은 원 1개를 똑같이 ${parts}등분하여 그중 1조각을 색칠한 것입니다. 1 ÷ ${parts}의 몫을 분수로 구하세요.`,
        solution: `1을 ${parts}등분한 것 중 1조각이므로 1 ÷ ${parts} = ${ans}입니다.`,
        svg
      };
    }),

    // 22: E6_61_U1_기본2_02
    unit1Item('E6_61_U1_기본2_02', '기본2', '중', (rng) => {
      const dens = rng.pickN([3, 4, 5, 6, 7, 8, 9, 10, 11], 5);
      const minD = Math.min(...dens);
      const correct = `1 ÷ ${minD}`;
      const mc = C.makeMC(rng, correct, dens.filter(d => d !== minD).map(d => `1 ÷ ${d}`));
      return {
        ...mc,
        question: `다음 중 몫이 가장 큰 식을 찾아보세요.`,
        solution: `나누어지는 수가 1로 같을 때 나누는 수가 가장 작을수록 몫이 크므로 ${correct} = 1/${minD}가 가장 큽니다.`
      };
    }),

    // 23: E6_61_U1_기본2_03
    unit1Item('E6_61_U1_기본2_03', '기본2', '하', (rng) => {
      const a = rng.int(2, 7);
      let b = rng.int(a + 1, 9);
      while (C.gcd(a, b) !== 1) b++;
      const ans = `${a}/${b}`;
      return {
        ...C.makeShort(ans),
        question: `나눗셈 ${a} ÷ ${b}의 몫을 분수로 구하세요.`,
        solution: `${a} ÷ ${b} = ${ans}입니다.`
      };
    }),

    // 24: E6_61_U1_기본2_04
    unit1Item('E6_61_U1_기본2_04', '기본2', '중', (rng) => {
      const vals = rng.pickN([4, 5, 6, 7, 8, 9, 11, 12], 5);
      const maxV = Math.max(...vals);
      const exprs = vals.map(v => {
        if (rng.next() < 0.5) {
          const a = rng.int(1, v - 1);
          return { v, s: `${a} ÷ □ = ${a}/${v}` };
        } else {
          const b = v + rng.int(2, 5);
          return { v, s: `□ ÷ ${b} = ${v}/${b}` };
        }
      });
      const corr = exprs.find(e => e.v === maxV).s;
      const mc = C.makeMC(rng, corr, exprs.filter(e => e.v !== maxV).map(e => e.s));
      return {
        ...mc,
        question: `다음 중 □ 안에 들어갈 자연수가 가장 큰 식을 찾아보세요.`,
        solution: `각 식의 □에 들어갈 수는 ${vals.join(', ')}이며 가장 큰 수는 ${maxV}이므로 정답은 "${corr}"입니다.`
      };
    }),

    // 25: E6_61_U1_기본2_05 (U008)
    unit1Item('E6_61_U1_기본2_05', '기본2', '하', (rng) => {
      const b = rng.int(3, 8);
      let a = rng.int(b + 1, b * 2 - 1);
      while (a % b === 0) a++;
      const [sn, sd] = C.simp(a, b);
      const ans = C.fracStr(sn, sd, true);
      const svg = C.renderTpl('U008', { boxes: [{ val: String(a) }, { blank: true }], ops: [`÷ ${b}`] });
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true));
      return {
        ...mc,
        question: `그림의 빈칸에 알맞은 기약분수(대분수)를 고르세요.`,
        solution: `${a} ÷ ${b} = ${a}/${b} = ${ans}입니다.`,
        svg
      };
    }),

    // 26: E6_61_U1_기본2_06
    unit1Item('E6_61_U1_기본2_06', '기본2', '중', (rng) => {
      const bigB = rng.int(2, 6);
      const bigA = rng.int(bigB + 1, bigB + 5);
      const correct = `${bigA} ÷ ${bigB}`;
      const smalls = [];
      for (let i = 0; i < 4; i++) {
        const d = rng.int(4, 11);
        const n = rng.int(1, d - 1);
        smalls.push(`${n} ÷ ${d}`);
      }
      const mc = C.makeMC(rng, correct, smalls);
      return {
        ...mc,
        question: `다음 중 몫이 1보다 큰 식을 찾아보세요.`,
        solution: `나누어지는 수가 나누는 수보다 크면 몫이 1보다 크므로 ${correct}입니다.`
      };
    }),

    // 27: E6_61_U1_기본2_07
    unit1Item('E6_61_U1_기본2_07', '기본2', '중', (rng) => {
      const bottles = rng.int(3, 7);
      const num = rng.int(2, bottles - 1);
      let cups = rng.int(num + 1, 9);
      while (C.gcd(num, cups) !== 1) cups++;
      const ans = `${num}/${cups}`;
      return {
        ...C.makeShort(ans),
        question: `혜진이는 한 병에 ${num}/${bottles} L씩 들어 있는 물 ${bottles}병을 크기가 같은 컵 ${cups}개에 똑같이 나누어 담으려고 합니다. 컵 한 개에 담을 물은 몇 L인지 분수로 구하세요. (단위 제외)`,
        solution: `전체 물의 양은 ${num}/${bottles} × ${bottles} = ${num} L이고, ${cups}개의 컵에 나누어 담으면 ${num} ÷ ${cups} = ${ans} (L)입니다.`
      };
    }),

    // 28: E6_61_U1_기본2_08
    unit1Item('E6_61_U1_기본2_08', '기본2', '중', (rng) => {
      const people = rng.int(3, 7);
      let len = rng.int(people * 2 + 1, people * 4 - 1);
      while (len % people === 0) len++;
      const [sn, sd] = C.simp(len, people);
      const ans = `${C.fracStr(sn, sd, true)} m`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true).map(s => `${s} m`));
      return {
        ...mc,
        question: `길이가 ${len} m인 털실을 ${people}명에게 똑같이 나누어 주려고 합니다. 한 사람이 갖게 될 털실은 몇 m일까요?`,
        solution: `${len} ÷ ${people} = ${len}/${people} = ${ans}입니다.`
      };
    }),

    // 29: E6_61_U1_기본2_09
    unit1Item('E6_61_U1_기본2_09', '기본2', '하', (rng) => {
      const d = rng.int(5, 11);
      let n = rng.int(2, d - 1);
      const k = rng.int(2, 6);
      const [sn, sd] = C.simp(n, d * k);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, false));
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k}의 계산 결과로 알맞은 기약분수는 어느 것인가요?`,
        solution: `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k} = ${ans}입니다.`
      };
    }),

    // 30: E6_61_U1_기본2_10
    unit1Item('E6_61_U1_기본2_10', '기본2', '중', (rng) => {
      const k = rng.int(2, 5);
      const q = rng.int(2, 4);
      const n = k * q;
      let d = rng.int(n + 1, n + 7);
      while (C.gcd(q, d) !== 1) d++;
      const ans = `${q}/${d}`;
      const mc = C.makeMC(rng, ans, [
        C.fracStr(q, d + 2, false),
        C.fracStr(q + 1, d, false),
        C.fracStr(q + 2, d + 1, false),
        C.fracStr(q, d * k, false)
      ]);
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k}의 몫과 알맞게 짝지어진 분수는 어느 것인가요?`,
        solution: `${n}/${d} ÷ ${k} = (${n} ÷ ${k})/${d} = ${ans}입니다.`
      };
    }),

    // 31: E6_61_U1_기본2_11
    unit1Item('E6_61_U1_기본2_11', '기본2', '중', (rng) => {
      const k = rng.int(2, 4);
      const q = rng.int(2, 4);
      const n = k * q;
      let d = rng.int(n + 1, n + 6);
      while (C.gcd(q, d) !== 1) d++;
      const correct = `${n}/${d} ÷ ${k} = ${q}/${d}`;
      const mc = C.makeMC(rng, correct, [
        `${n}/${d} ÷ ${k} = ${n * k}/${d}`,
        `${n}/${d} ÷ ${k} = ${n}/${d - 1}`,
        `${q}/${d} ÷ ${k} = ${q * k}/${d}`,
        `${q}/${d} ÷ ${k} = ${q}/${d + k}`
      ]);
      return {
        ...mc,
        question: `다음 중 몫을 바르게 구한 식은 어느 것인가요?`,
        solution: `${n}/${d} ÷ ${k} = ${q}/${d}만 바르게 계산되었습니다.`
      };
    }),

    // 32: E6_61_U1_기본2_12
    unit1Item('E6_61_U1_기본2_12', '기본2', '상', (rng) => {
      const k = rng.int(3, 6);
      const d = rng.int(5, 9);
      let n = rng.int(2, d - 1);
      while (C.gcd(n, d) !== 1) n++;
      // x * k = n/d => x = n/(d*k), correct = x/k = n/(d*k*k)
      const [sn, sd] = C.simp(n, d * k * k);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, [
        C.fracStr(n, d * k, false),
        C.fracStr(n * k, d, false),
        C.fracStr(sn + 1, sd, false),
        C.fracStr(sn, sd + k, false)
      ]);
      return {
        ...mc,
        question: `어떤 분수를 ${k}로 나누어야 할 것을 잘못하여 곱하였더니 ${n}/${d}가 되었습니다. 바르게 계산한 답은 얼마인가요?`,
        solution: `어떤 분수는 ${n}/${d} ÷ ${k} = ${C.fracStr(n, d * k, false)}입니다. 바르게 계산하면 ${C.fracStr(n, d * k, false)} ÷ ${k} = ${ans}입니다.`
      };
    }),

    // 33: E6_61_U1_기본2_13
    unit1Item('E6_61_U1_기본2_13', '기본2', '하', (rng) => {
      const d = rng.int(5, 11);
      const n = rng.int(2, d - 1);
      const k = rng.int(3, 9);
      const [sn, sd] = C.simp(n, d * k);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, false));
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k}를 분수의 곱셈으로 나타내어 계산한 값은 얼마인가요?`,
        solution: `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k} = ${ans}입니다.`
      };
    }),

    // 34: E6_61_U1_기본2_14
    unit1Item('E6_61_U1_기본2_14', '기본2', '상', (rng) => {
      const cnt = rng.int(2, 4);
      const k = rng.int(2, 5);
      const num = cnt * k;
      let d = rng.int(7, 13);
      while (C.gcd(num, d) !== 1) d++;
      // Wire length num/d m, cnt squares -> each square perimeter = k/d -> side = k/(4*d)
      const [sn, sd] = C.simp(k, 4 * d);
      const ans = `${sn}/${sd} m`;
      const mc = C.makeMC(rng, ans, [
        `${C.fracStr(k, d, false)} m`,
        `${C.fracStr(num, 4 * d, false)} m`,
        `${C.fracStr(sn + 1, sd, false)} m`,
        `${C.fracStr(sn, sd + 4, false)} m`
      ]);
      return {
        ...mc,
        question: `철사 ${num}/${d} m를 모두 사용하여 크기가 같은 정사각형을 ${cnt}개 만들었습니다. 이 정사각형 한 개의 한 변의 길이는 얼마인가요?`,
        solution: `정사각형 1개의 둘레는 ${num}/${d} ÷ ${cnt} = ${k}/${d} m이고, 한 변의 길이는 ${k}/${d} ÷ 4 = ${ans}입니다.`
      };
    }),

    // 35: E6_61_U1_기본2_15
    unit1Item('E6_61_U1_기본2_15', '기본2', '상', (rng) => {
      const d = rng.int(11, 17);
      const n1 = rng.int(3, 6);
      const n2 = rng.int(n1 + 3, d - 1);
      const k1 = rng.int(3, 5);
      const k2 = rng.int(k1 + 2, k1 + 4);
      const k3 = rng.int(k2 + 2, k2 + 4);
      const correct = `${n2}/${d} ÷ ${k1}`;
      const mc = C.makeMC(rng, correct, [
        `${n1}/${d} ÷ ${k3}`,
        `${n1}/${d} ÷ ${k2}`,
        `${n1}/${d} ÷ ${k1}`,
        `${n2}/${d} ÷ ${k3}`
      ]);
      return {
        ...mc,
        question: `다음 중 계산 결과가 가장 큰 식을 찾아보세요.`,
        solution: `나누어지는 수가 가장 크고(${n2}/${d}) 나누는 수가 가장 작은(${k1}) 식인 ${correct}의 몫이 가장 큽니다.`
      };
    }),

    // 36: E6_61_U1_기본2_16 (U009)
    unit1Item('E6_61_U1_기본2_16', '기본2', '중', (rng) => {
      const d = rng.int(7, 13);
      let n = rng.int(2, d - 1);
      const k = rng.int(3, 8);
      while (C.gcd(n, d) !== 1) n++;
      const [sn, sd] = C.simp(n, d * k);
      const ans = `${sn}/${sd}`;
      const svg = C.renderTpl('U009', { boxes: [{ num: n, den: d }, { blank: true }], ops: [`÷ ${k}`] });
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, false));
      return {
        ...mc,
        question: `그림의 나눗셈을 계산하여 빈칸에 알맞은 기약분수를 고르세요.`,
        solution: `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k} = ${ans}입니다.`,
        svg
      };
    }),

    // 37: E6_61_U1_기본2_17
    unit1Item('E6_61_U1_기본2_17', '기본2', '상', (rng) => {
      const k = rng.int(3, 5);
      const d = 2;
      const w = rng.int(1, 3);
      const imp = w * d + 1; // odd
      // (imp / 2) / k = imp / (2k) > □ / (2k) => max natural □ is imp - 1
      const maxNat = imp - 1;
      const denOut = d * k;
      return {
        ...C.makeShort(String(maxNat)),
        question: `다음 부등식의 □ 안에 들어갈 수 있는 가장 큰 자연수를 구하세요.\n\n${w}과 1/2 ÷ ${k} > □/${denOut}`,
        solution: `${w}과 1/2 ÷ ${k} = ${imp}/2 × 1/${k} = ${imp}/${denOut}이므로 □ < ${imp}입니다. 따라서 가장 큰 자연수는 ${maxNat}입니다.`
      };
    }),

    // 38: E6_61_U1_기본2_18 (U010)
    unit1Item('E6_61_U1_기본2_18', '기본2', '중', (rng) => {
      const d = rng.int(4, 9);
      const w = rng.int(4, 9);
      const n = rng.int(1, d - 1);
      const h = rng.int(2, 4);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * h);
      const ans = C.fracStr(sn, sd, true);
      const svg = C.renderTpl('U010', {
        whole: w, num: n, den: d,
        areaUnit: 'm²', heightLabel: `${h} m`, widthUnit: 'm',
        rectW: 165, rectH: 92, fill: '#c8cc00'
      });
      const mc = C.makeMC(rng, `${ans} m`, makeFracDistractors(sn, sd, true).map(s => `${s} m`));
      return {
        ...mc,
        question: `그림의 직사각형에서 □ 안에 알맞은 가로의 길이를 구하세요.`,
        solution: `가로 = 넓이 ÷ 세로 = ${w}과 ${n}/${d} ÷ ${h} = ${imp}/${d} × 1/${h} = ${ans} m입니다.`,
        svg
      };
    }),

    // 39: E6_61_U1_기본2_19
    unit1Item('E6_61_U1_기본2_19', '기본2', '중', (rng) => {
      const k = rng.int(3, 6);
      const d = rng.int(5, 11);
      const w = rng.int(1, 3);
      const n = rng.int(1, d - 1);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * k * k);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, [
        C.fracStr(imp, d * k, false),
        C.fracStr(sn + 1, sd, false),
        C.fracStr(sn + 2, sd, false),
        C.fracStr(sn, sd + k, false)
      ]);
      return {
        ...mc,
        question: `어떤 분수를 ${k}로 나누어야 할 것을 잘못하여 곱했더니 ${w}과 ${n}/${d}가 되었습니다. 바르게 계산한 답은 얼마입니까?`,
        solution: `어떤 분수는 ${w}과 ${n}/${d} ÷ ${k} = ${C.fracStr(imp, d * k, false)}입니다. 바르게 계산하면 ${C.fracStr(imp, d * k, false)} ÷ ${k} = ${ans}입니다.`
      };
    }),

    // 40: E6_61_U1_기본2_20
    unit1Item('E6_61_U1_기본2_20', '기본2', '중', (rng) => {
      const a = rng.int(3, 6);
      const k = rng.int(2, 5);
      const d = rng.int(5, 9);
      const w = rng.int(3, 7);
      const n = rng.int(1, d - 1);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * k * a);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, [
        C.fracStr(imp, d * k, false),
        C.fracStr(sn + 1, sd, false),
        C.fracStr(sn, sd + a, false),
        C.fracStr(imp, d * a, false)
      ]);
      return {
        ...mc,
        question: `□ 안에 알맞은 분수는 얼마인가요?\n\n${a} × □ = ${w}과 ${n}/${d} ÷ ${k}`,
        solution: `오른쪽은 ${imp}/${d} × 1/${k} = ${C.fracStr(imp, d * k, false)}이므로 □ = ${C.fracStr(imp, d * k, false)} ÷ ${a} = ${ans}입니다.`
      };
    }),

    // 41: E6_61_U1_기본3_01 (U011)
    unit1Item('E6_61_U1_기본3_01', '기본3', '하', (rng) => {
      const parts = rng.int(4, 9);
      const ans = `1/${parts}`;
      const svg = C.renderTpl('U011', { parts, w: 288, h: 34 });
      return {
        ...C.makeShort(ans),
        question: `그림은 길이가 1인 띠를 똑같이 ${parts}등분한 것입니다. 1 ÷ ${parts}의 몫을 분수로 구하세요.`,
        solution: `1을 ${parts}등분한 것 중 1칸은 ${ans}입니다.`,
        svg
      };
    }),

    // 42: E6_61_U1_기본3_02
    unit1Item('E6_61_U1_기본3_02', '기본3', '하', (rng) => {
      const mode = rng.int(0, 1);
      if (mode === 0) {
        const d = rng.int(7, 15);
        const a = rng.int(2, d - 2);
        let b = rng.int(2, d - 1);
        while (b === a) b = rng.int(2, d - 1);
        const sym = a > b ? '>' : '<';
        return {
          ...C.makeShort(sym),
          question: `몫의 크기를 비교하여 ○ 안에 알맞은 부등호(> 또는 <)를 구하세요.\n\n(${a} ÷ ${d})  ○  (${b} ÷ ${d})`,
          solution: `${a}/${d}와 ${b}/${d}를 비교하면 분자가 ${a > b ? '더 크므로' : '더 작으므로'} ${sym}입니다.`
        };
      } else {
        const a = rng.int(5, 17);
        let b = rng.int(5, 19);
        while (b === a) b = rng.int(5, 19);
        const sym = a < b ? '>' : '<';
        return {
          ...C.makeShort(sym),
          question: `몫의 크기를 비교하여 ○ 안에 알맞은 부등호(> 또는 <)를 구하세요.\n\n(1 ÷ ${a})  ○  (1 ÷ ${b})`,
          solution: `1/${a}와 1/${b}를 비교하면 분모가 작을수록 크므로 ${sym}입니다.`
        };
      }
    }),

    // 43: E6_61_U1_기본3_03 (U012)
    unit1Item('E6_61_U1_기본3_03', '기본3', '하', (rng) => {
      const a = rng.int(2, 6);
      let b = rng.int(a + 1, 9);
      while (C.gcd(a, b) !== 1) b++;
      const ans = `${a}/${b}`;
      const svg = C.renderTpl('U012', { boxes: [{ blank: true }, { val: String(a) }], ops: [`× ${b}`] });
      return {
        ...C.makeShort(ans),
        question: `그림의 빈칸에 알맞은 분수를 구하세요.`,
        solution: `□ × ${b} = ${a}이므로 □ = ${a} ÷ ${b} = ${ans}입니다.`,
        svg
      };
    }),

    // 44: E6_61_U1_기본3_04
    unit1Item('E6_61_U1_기본3_04', '기본3', '중', (rng) => {
      const pairs = rng.pickN([[3, 10], [5, 12], [6, 13], [4, 11], [7, 15], [8, 15], [2, 9]], 5);
      const [a0, b0] = pairs[0];
      const correct = `${a0} ÷ ${b0} = ${a0}/${b0}`;
      const wrongs = pairs.slice(1).map(([a, b], i) => {
        if (i % 2 === 0) return `${a} ÷ ${b} = ${b}/${a}`;
        return `${a} ÷ ${b} = ${a}/${b + 2}`;
      });
      const mc = C.makeMC(rng, correct, wrongs);
      return {
        ...mc,
        question: `다음 중 계산을 바르게 한 식은 어느 것인가요?`,
        solution: `(자연수) ÷ (자연수)는 나누어지는 수가 분자, 나누는 수가 분모가 되므로 ${correct}가 바릅니다.`
      };
    }),

    // 45: E6_61_U1_기본3_05
    unit1Item('E6_61_U1_기본3_05', '기본3', '중', (rng) => {
      const shape = rng.pick([['정삼각형', 3], ['정사각형', 4], ['정오각형', 5]]);
      const sides = shape[1];
      let len = rng.int(sides * 2 + 1, sides * 4 - 1);
      while (len % sides === 0) len++;
      const [sn, sd] = C.simp(len, sides);
      const ans = `${C.fracStr(sn, sd, true)} m`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true).map(s => `${s} m`));
      return {
        ...mc,
        question: `길이가 ${len} m인 나무 막대로 ${shape[0]} 모양의 울타리를 만들려고 합니다. 울타리의 한 변은 몇 m로 해야 하나요?`,
        solution: `${shape[0]}은 변이 ${sides}개이므로 한 변의 길이는 ${len} ÷ ${sides} = ${ans}입니다.`
      };
    }),

    // 46: E6_61_U1_기본3_06
    unit1Item('E6_61_U1_기본3_06', '기본3', '중', (rng) => {
      const cands = [
        [9, 4], [11, 5], [12, 7], [10, 3], [15, 8], [13, 4], [17, 6], [14, 5], [19, 7]
      ];
      const pick = rng.pickN(cands, 5);
      pick.sort((x, y) => (y[0] / y[1]) - (x[0] / x[1]));
      if (pick[0][0] * pick[1][1] === pick[1][0] * pick[0][1]) pick[0] = [pick[0][0] + 1, pick[0][1]];
      const correct = `${pick[0][0]} ÷ ${pick[0][1]}`;
      const mc = C.makeMC(rng, correct, pick.slice(1).map(([a, b]) => `${a} ÷ ${b}`));
      return {
        ...mc,
        question: `다음 중 몫이 가장 큰 식을 찾아보세요.`,
        solution: `각 몫을 대분수로 비교하면 ${correct} = ${C.fracStr(pick[0][0], pick[0][1], true)}가 가장 큽니다.`
      };
    }),

    // 47: E6_61_U1_기본3_07
    unit1Item('E6_61_U1_기본3_07', '기본3', '중', (rng) => {
      const a = rng.int(5, 11);
      let b = rng.int(2, a - 1);
      while (a % b === 0) b = (b % (a - 1)) + 1;
      const c = rng.int(2, 6);
      // (a ÷ b) and (a ÷ c) -> ask for a ÷ b
      const [sn, sd] = C.simp(a, b);
      const ans = C.fracStr(sn, sd, true);
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true));
      return {
        ...mc,
        question: `나눗셈 표에서 가로 방향은 (왼쪽 수) ÷ (위쪽 수)로 계산합니다. 왼쪽 수가 ${a}, 위쪽 수가 ${b}일 때 빈칸에 알맞은 대분수는 얼마인가요?`,
        solution: `${a} ÷ ${b} = ${a}/${b} = ${ans}입니다.`
      };
    }),

    // 48: E6_61_U1_기본3_08
    unit1Item('E6_61_U1_기본3_08', '기본3', '중', (rng) => {
      const bottles = rng.int(3, 6);
      let num = rng.int(bottles + 1, bottles + 5);
      let days = rng.int(3, 5);
      while (num % days === 0) num++;
      const [sn, sd] = C.simp(num, days);
      const ans = `${C.fracStr(sn, sd, true)} L`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true).map(s => `${s} L`));
      return {
        ...mc,
        question: `한 병에 ${num}/${bottles} L씩 들어 있는 우유가 ${bottles}병 있습니다. 이 우유를 ${days}일 동안 똑같이 나누어 마시려면 하루에 마셔야 할 우유는 몇 L인가요?`,
        solution: `전체 우유는 ${num}/${bottles} × ${bottles} = ${num} L이므로 하루에 ${num} ÷ ${days} = ${ans}씩 마셔야 합니다.`
      };
    }),

    // 49: E6_61_U1_기본3_09
    unit1Item('E6_61_U1_기본3_09', '기본3', '하', (rng) => {
      const d = rng.int(5, 12);
      let n = rng.int(2, d - 1);
      const k = rng.int(2, 6);
      while (C.gcd(n, k) !== 1 || C.gcd(n, d) !== 1) n = (n % (d - 1)) + 1;
      const ans = `${n}/${d * k}`;
      const mc = C.makeMC(rng, ans, [
        `${n * k}/${d}`,
        `${n}/${d + k}`,
        `${n + 1}/${d * k}`,
        `${n}/${d * (k + 1)}`
      ]);
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k} = (${n} × ${k})/(${d} × ${k}) ÷ ${k}의 계산 결과는 얼마인가요?`,
        solution: `(${n * k} ÷ ${k})/${d * k} = ${ans}입니다.`
      };
    }),

    // 50: E6_61_U1_기본3_10
    unit1Item('E6_61_U1_기본3_10', '기본3', '상', (rng) => {
      const d = rng.int(7, 13);
      let n = rng.int(2, d - 1);
      while (C.gcd(n, d) !== 1) n++;
      const ks = rng.pickN([3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 5);
      const maxK = Math.max(...ks);
      const correct = `${n}/${d} ÷ ${maxK}`;
      const mc = C.makeMC(rng, correct, ks.filter(k => k !== maxK).map(k => `${n}/${d} ÷ ${k}`));
      return {
        ...mc,
        question: `다음 중 몫이 가장 작은 식을 찾아보세요.`,
        solution: `나누어지는 분수가 모두 같으므로 나누는 자연수가 가장 큰 ${correct}의 몫이 가장 작습니다.`
      };
    }),

    // 51: E6_61_U1_기본3_11 (U013)
    unit1Item('E6_61_U1_기본3_11', '기본3', '중', (rng) => {
      const [rows, cols] = rng.pick([[2, 2], [2, 3], [3, 2], [2, 4]]);
      const parts = rows * cols;
      const q = rng.int(1, 3);
      const n = parts * q;
      let d = rng.int(n + 1, n + 7);
      while (C.gcd(q, d) !== 1) d++;
      const ans = `${q}/${d} m²`;
      const svg = C.renderTpl('U013', { rows, cols, shaded: [[0, 0]], size: 120, fill: '#94a3b8' });
      const mc = C.makeMC(rng, ans, [
        `${q + 1}/${d} m²`,
        `${q + 2}/${d} m²`,
        `${n}/${d} m²`,
        `${q}/${d + 2} m²`
      ]);
      return {
        ...mc,
        question: `넓이가 ${n}/${d} m²인 정사각형을 그림과 같이 ${parts}등분하였을 때, 색칠한 부분의 넓이는 얼마인가요?`,
        solution: `전체 넓이를 ${parts}로 나누면 ${n}/${d} ÷ ${parts} = ${q}/${d} m²입니다.`,
        svg
      };
    }),

    // 52: E6_61_U1_기본3_12
    unit1Item('E6_61_U1_기본3_12', '기본3', '상', (rng) => {
      const d = rng.pick([6, 8, 10, 12]);
      const a = rng.int(1, d - 1);
      const b = rng.int(1, d / 2 - 1);
      const people = rng.int(2, 4);
      // total = a/d + b/(d/2) = (a + 2b)/d
      const totN = a + 2 * b;
      const [sn, sd] = C.simp(totN, d * people);
      const ans = `${C.fracStr(sn, sd, false)} L`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, false).map(s => `${s} L`));
      return {
        ...mc,
        question: `물이 각각 ${a}/${d} L, ${b}/${d / 2} L씩 있는 물통이 있습니다. 두 물통에 있는 물을 한 곳에 합친 후 ${people}명이 똑같이 나누어 마시려고 합니다. 한 사람이 마실 물의 양은 몇 L인가요?`,
        solution: `합친 물은 ${a}/${d} + ${2 * b}/${d} = ${totN}/${d} L이고, ${people}명으로 나누면 ${totN}/${d} ÷ ${people} = ${ans}입니다.`
      };
    }),

    // 53: E6_61_U1_기본3_13
    unit1Item('E6_61_U1_기본3_13', '기본3', '중', (rng) => {
      const d = rng.int(5, 11);
      let n = rng.int(2, d - 1);
      const k = rng.int(3, 7);
      while (C.gcd(n, k) !== 1 || C.gcd(n, d) !== 1) n = (n % (d - 1)) + 1;
      const correct = `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k} = ${n}/${d * k}`;
      const mc = C.makeMC(rng, correct, [
        `${n}/${d} ÷ ${k} = ${n}/${d} × ${k} = ${n * k}/${d}`,
        `${n}/${d} ÷ ${k} = ${d}/${n} × ${k} = ${d * k}/${n}`,
        `${n}/${d} ÷ ${k} = ${d}/${n} × 1/${k} = ${d}/${n * k}`,
        `${n}/${d} ÷ ${k} = ${n}/${d} × 1/${k} = ${n}/${d + k}`
      ]);
      return {
        ...mc,
        question: `다음 중 바르게 계산한 식을 찾아보세요.`,
        solution: `(분수) ÷ (자연수) = (분수) × 1/(자연수)이므로 ${correct}가 바릅니다.`
      };
    }),

    // 54: E6_61_U1_기본3_14
    unit1Item('E6_61_U1_기본3_14', '기본3', '중', (rng) => {
      const dens = rng.pickN([5, 6, 7, 8, 9, 11, 13, 15], 5);
      const maxD = Math.max(...dens);
      const exprs = dens.map(d => {
        const k = rng.int(2, Math.min(d - 1, 7));
        return { d, s: `${k}/${d} ÷ ${k}` };
      });
      const corr = exprs.find(e => e.d === maxD).s;
      const mc = C.makeMC(rng, corr, exprs.filter(e => e.d !== maxD).map(e => e.s));
      return {
        ...mc,
        question: `다음 중 몫이 가장 작은 식은 어느 것입니까?`,
        solution: `각 식의 몫은 모두 1/(분모)이므로 분모가 가장 큰 ${maxD}인 식 "${corr}"의 몫이 1/${maxD}로 가장 작습니다.`
      };
    }),

    // 55: E6_61_U1_기본3_15 (U014, U015, U006)
    unit1Item('E6_61_U1_기본3_15', '기본3', '상', (rng) => {
      const cards = rng.pickN([2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const [a, b, c] = cards;
      const [sn, sd] = C.simp(a, b * c);
      const ans = `${sn}/${sd}`;
      const svg = C.composeSVGs(
        cards.map(num => ({ label: '', svg: C.renderTpl('U014', { num, w: 68, h: 84, stroke: '#2e8b2e' }) })),
        { cols: 3, cellW: 100, cellH: 100, labelH: 6 }
      );
      const mc = C.makeMC(rng, ans, [
        C.fracStr(b, a * c, false),
        C.fracStr(c, a * b, false),
        C.fracStr(a, b + c, false),
        C.fracStr(sn + 1, sd, false)
      ]);
      return {
        ...mc,
        question: `주어진 3장의 숫자 카드(${a}, ${b}, ${c})를 모두 사용하여 만들 수 있는 (진분수) ÷ (자연수) 중 계산 결과가 가장 작은 값은 얼마인가요?`,
        solution: `가장 작은 수 ${a}를 분자에, 나머지 두 수 ${b}와 ${c}를 분모와 나누는 수에 놓으면 ${a}/${c} ÷ ${b} = ${ans}입니다.`,
        svg
      };
    }),

    // 56: E6_61_U1_기본3_16
    unit1Item('E6_61_U1_기본3_16', '기본3', '중', (rng) => {
      const d = rng.int(5, 11);
      let n = rng.int(2, d - 1);
      const people = rng.int(3, 6);
      while (C.gcd(n, d) !== 1 || C.gcd(n, people) !== 1) n = (n % (d - 1)) + 1;
      const ans = `${n}/${d * people} L`;
      const mc = C.makeMC(rng, ans, [
        `${n * people}/${d * people} L`,
        `${n + people}/${d * people} L`,
        `${n * people}/${d} L`,
        `${n}/${d} L`
      ]);
      return {
        ...mc,
        question: `오렌지주스 ${n}/${d} L를 ${people}명이 똑같이 나누어 마셨다면 한 사람이 마신 오렌지주스는 몇 L입니까?`,
        solution: `${n}/${d} ÷ ${people} = ${n}/${d} × 1/${people} = ${ans}입니다.`
      };
    }),

    // 57: E6_61_U1_기본3_17
    unit1Item('E6_61_U1_기본3_17', '기본3', '하', (rng) => {
      const k = rng.int(3, 7);
      const d = rng.int(5, 11);
      const q = rng.int(2, d - 1);
      const imp = k * q;
      const w = Math.floor(imp / d);
      const n = imp % d;
      if (w === 0 || n === 0) {
        const w2 = 2, n2 = 5, d2 = 7, k2 = 3;
        const [sn, sd] = C.simp(w2 * d2 + n2, d2 * k2);
        const ans = `${sn}/${sd}`;
        return {
          ...C.makeShort(ans),
          question: `${w2}과 ${n2}/${d2} ÷ ${k2}의 몫을 기약분수로 구하세요.`,
          solution: `${w2}과 ${n2}/${d2} ÷ ${k2} = ${w2 * d2 + n2}/${d2} × 1/${k2} = ${ans}입니다.`
        };
      }
      const [sn, sd] = C.simp(q, d);
      const ans = `${sn}/${sd}`;
      return {
        ...C.makeShort(ans),
        question: `${w}과 ${n}/${d} ÷ ${k}의 몫을 기약분수로 구하세요.`,
        solution: `${w}과 ${n}/${d} ÷ ${k} = ${imp}/${d} × 1/${k} = ${ans}입니다.`
      };
    }),

    // 58: E6_61_U1_기본3_18
    unit1Item('E6_61_U1_기본3_18', '기본3', '상', (rng) => {
      const cnt = rng.int(6, 12);
      const d = rng.int(7, 13);
      const trayN = rng.int(1, 3);
      const w = rng.int(2, 5);
      const totN = rng.int(trayN + 1, d - 1);
      // fruit weight = (w*d + totN - trayN) / d
      const fruitImp = w * d + totN - trayN;
      const [sn, sd] = C.simp(fruitImp, d * cnt);
      const ans = `${sn}/${sd} kg`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, false).map(s => `${s} kg`));
      return {
        ...mc,
        question: `무게가 똑같은 귤 ${cnt}개가 담긴 쟁반의 무게를 재어 보니 ${w}과 ${totN}/${d} kg이었습니다. 빈 쟁반의 무게가 ${trayN}/${d} kg일 때, 귤 한 개의 무게는 몇 kg인가요?`,
        solution: `귤 ${cnt}개의 무게는 ${w}과 ${totN}/${d} - ${trayN}/${d} = ${w}과 ${totN - trayN}/${d} kg이므로, 1개의 무게는 ${fruitImp}/${d} ÷ ${cnt} = ${ans}입니다.`
      };
    }),

    // 59: E6_61_U1_기본3_19
    unit1Item('E6_61_U1_기본3_19', '기본3', '중', (rng) => {
      const k = rng.int(2, 4);
      const d = rng.pick([4, 5, 6]);
      const w = rng.int(1, 2);
      const n = rng.int(1, d - 1);
      const imp = w * d + n;
      // □ / (d*k) < (imp / d) ÷ k = imp / (d*k) => □ < imp
      // So □ can be 1..(imp-1), cannot be imp
      const denOut = d * k;
      const firstInvalid = imp;
      const validPool = [];
      for (let i = Math.max(1, imp - 4); i < imp; i++) validPool.push(String(i));
      const mc = C.makeMC(rng, String(firstInvalid), validPool);
      return {
        ...mc,
        question: `다음 부등식의 □ 안에 들어갈 수 없는 자연수는 얼마인가요?\n\n□/${denOut} < ${w}과 ${n}/${d} ÷ ${k}`,
        solution: `오른쪽은 ${imp}/${d} × 1/${k} = ${imp}/${denOut}이므로 □ < ${imp}여야 합니다. 따라서 ${firstInvalid}은(는) 들어갈 수 없습니다.`
      };
    }),

    // 60: E6_61_U1_기본3_20 (U016)
    unit1Item('E6_61_U1_기본3_20', '기본3', '중', (rng) => {
      const base = rng.int(3, 6);
      const d = rng.int(5, 11);
      const q = rng.int(d + 2, d * 2 - 1);
      const imp = base * q;
      const w = Math.floor(imp / d);
      const n = imp % d;
      const [sn, sd] = C.simp(imp, d * base);
      const ans = `${C.fracStr(sn, sd, true)} cm`;
      const svg = C.renderTpl('U016', { baseLabel: `${base} cm`, baseW: 165, h: 48, skew: 22 });
      const areaStr = n === 0 ? `${w}` : `${w}과 ${n}/${d}`;
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true).map(s => `${s} cm`));
      return {
        ...mc,
        question: `그림의 평행사변형에서 넓이가 ${areaStr} cm²일 때, 높이는 몇 cm인가요?`,
        solution: `높이 = 넓이 ÷ 밑변 = ${areaStr} ÷ ${base} = ${ans}입니다.`,
        svg
      };
    }),

    // 61: E6_61_U1_기본4_01 (U017)
    unit1Item('E6_61_U1_기본4_01', '기본4', '하', (rng) => {
      const cols = rng.int(3, 7);
      const divBy = rng.int(2, 4);
      const ans = `1/${cols * divBy}`;
      const svg = C.renderTpl('U017', { cols, divBy, shadedCols: 1 });
      return {
        ...C.makeShort(ans),
        question: `그림을 보고 1/${cols} ÷ ${divBy}를 분수의 곱셈으로 나타내어 계산한 값을 분수로 구하세요.`,
        solution: `1/${cols} ÷ ${divBy} = 1/${cols} × 1/${divBy} = ${ans}입니다.`,
        svg
      };
    }),

    // 62: E6_61_U1_기본4_02
    unit1Item('E6_61_U1_기본4_02', '기본4', '하', (rng) => {
      const a = rng.int(2, 4);
      const k = rng.int(2, 5);
      const people = a * k;
      const ans = `1/${k} L`;
      const mc = C.makeMC(rng, ans, [
        `1/${k + 1} L`,
        `1/${k + 2} L`,
        `1/${Math.max(2, k - 1)} L`,
        `1/${people} L`
      ]);
      return {
        ...mc,
        question: `포도 주스 ${a} L를 ${people}명이 똑같이 나누어 마셨습니다. 한 명이 마신 포도 주스는 몇 L입니까?`,
        solution: `${a} ÷ ${people} = ${a}/${people} = 1/${k} L입니다.`
      };
    }),

    // 63: E6_61_U1_기본4_03
    unit1Item('E6_61_U1_기본4_03', '기본4', '중', (rng) => {
      const b = rng.int(4, 9);
      let a = rng.int(b + 1, b * 2 - 1);
      while (C.gcd(a, b) !== 1) a++;
      const correct = `${a} ÷ ${b} = ${C.fracStr(a, b, true)}`;
      const mc = C.makeMC(rng, correct, [
        `${a} ÷ ${b} = ${b}/${a}`,
        `${a} ÷ ${b} = 1과 1/${a}`,
        `${a + 1} ÷ ${b} = ${b}/${a + 1}`,
        `${a} ÷ ${b} = ${Math.floor(a / b) + 1}과 ${a % b}/${b}`
      ]);
      return {
        ...mc,
        question: `나눗셈의 몫을 바르게 구한 식을 찾아보세요.`,
        solution: `${a} ÷ ${b} = ${a}/${b} = ${C.fracStr(a, b, true)}입니다.`
      };
    }),

    // 64: E6_61_U1_기본4_04
    unit1Item('E6_61_U1_기본4_04', '기본4', '상', (rng) => {
      const a = rng.int(4, 9);
      let b = rng.int(a * 2 + 2, a * 4 - 1);
      while (b % a === 0) b++;
      const [sn, sd] = C.simp(b, a);
      const ans = C.fracStr(sn, sd, true);
      const mc = C.makeMC(rng, ans, makeFracDistractors(sn, sd, true));
      return {
        ...mc,
        question: `□ 안에 알맞은 분수를 대분수로 구하세요.\n\n${a} × □ = ${b}`,
        solution: `□ = ${b} ÷ ${a} = ${b}/${a} = ${ans}입니다.`
      };
    }),

    // 65: E6_61_U1_기본4_05
    unit1Item('E6_61_U1_기본4_05', '기본4', '하', (rng) => {
      const k = rng.int(2, 5);
      const q = rng.int(2, 6);
      const n = k * q;
      let d = rng.int(n + 1, n + 7);
      while (C.gcd(q, d) !== 1) d++;
      const ans = `${q}/${d}`;
      return {
        ...C.makeShort(ans),
        question: `${n}/${d} ÷ ${k}의 몫을 기약분수로 구하세요.`,
        solution: `${n}/${d} ÷ ${k} = (${n} ÷ ${k})/${d} = ${ans}입니다.`
      };
    }),

    // 66: E6_61_U1_기본4_06
    unit1Item('E6_61_U1_기본4_06', '기본4', '중', (rng) => {
      const d = rng.int(13, 19);
      const n = rng.int(10, d - 1);
      const ks = rng.pickN([2, 3, 4, 5, 6, 8, 9, 12], 5);
      const minK = Math.min(...ks);
      const correct = `${n}/${d} ÷ ${minK}`;
      const mc = C.makeMC(rng, correct, ks.filter(k => k !== minK).map(k => `${n}/${d} ÷ ${k}`));
      return {
        ...mc,
        question: `다음 중 몫이 가장 큰 식을 찾아보세요.`,
        solution: `나누어지는 분수가 같을 때 나누는 수가 가장 작을수록 몫이 크므로 ${correct}입니다.`
      };
    }),

    // 67: E6_61_U1_기본4_07
    unit1Item('E6_61_U1_기본4_07', '기본4', '중', (rng) => {
      const k2 = rng.int(2, 5);
      const q = rng.int(2, 4);
      const n = k2 * q;
      let d = rng.int(n + 1, n + 7);
      while (C.gcd(q, d) !== 1) d++;
      const k1 = rng.int(3, 6);
      // ㉠ = n/d ÷ k1, ㉡ = ㉠ ÷ k2 = n / (d * k1 * k2) = q / (d * k1)
      const [sn, sd] = C.simp(n, d * k1 * k2);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, [
        C.fracStr(n, d * k1, false),
        C.fracStr(n, d * k2, false),
        C.fracStr(sn + 1, sd, false),
        C.fracStr(sn, sd + k1, false)
      ]);
      return {
        ...mc,
        question: `${n}/${d} ÷ ${k1} = ㉠이고, ㉡ = ㉠ ÷ ${k2}일 때, ㉡에 알맞은 기약분수는 얼마인가요?`,
        solution: `㉠ = ${C.fracStr(n, d * k1, false)}이고, ㉡ = ㉠ ÷ ${k2} = ${ans}입니다.`
      };
    }),

    // 68: E6_61_U1_기본4_08
    unit1Item('E6_61_U1_기본4_08', '기본4', '중', (rng) => {
      const people = rng.int(2, 5);
      const q = rng.int(2, 6);
      const n = people * q;
      let d = rng.int(7, 13);
      while (C.gcd(q, d) !== 1) d++;
      const ans = `${q}/${d} kg`;
      const mc = C.makeMC(rng, ans, [
        `${q - 1 || 1}/${d} kg`,
        `${q + 1}/${d} kg`,
        `${q}/${n} kg`,
        `${q + 2}/${d} kg`
      ]);
      return {
        ...mc,
        question: `무게가 ${n}/${d} kg인 찰흙을 ${people}명이 똑같이 나누어 가지려고 합니다. 한 사람이 갖게 될 찰흙의 양은 몇 kg입니까?`,
        solution: `${n}/${d} ÷ ${people} = ${q}/${d} kg입니다.`
      };
    }),

    // 69: E6_61_U1_기본4_09
    unit1Item('E6_61_U1_기본4_09', '기본4', '중', (rng) => {
      const w = rng.int(2, 5);
      const d = rng.int(5, 9);
      const n = rng.int(1, d - 1);
      const k1 = rng.int(2, 3);
      const k2 = rng.int(2, 4);
      const imp = w * d + n;
      const [sn, sd] = C.simp(imp, d * k1 * k2);
      const ans = `${sn}/${sd}`;
      const mc = C.makeMC(rng, ans, [
        C.fracStr(imp, d * k1, true),
        C.fracStr(sn + 1, sd, false),
        C.fracStr(sn, sd + 2, false),
        C.fracStr(imp, d * k2, false)
      ]);
      return {
        ...mc,
        question: `${w}과 ${n}/${d}를 먼저 ${k1}로 나눈 다음, 그 몫을 다시 ${k2}로 나누면 얼마가 되나요?`,
        solution: `${w}과 ${n}/${d} ÷ ${k1} ÷ ${k2} = ${imp}/${d} × 1/${k1} × 1/${k2} = ${ans}입니다.`
      };
    }),

    // 70: E6_61_U1_기본4_10
    unit1Item('E6_61_U1_기본4_10', '기본4', '상', (rng) => {
      const cnt = rng.int(4, 7);
      const d = rng.int(9, 15);
      const q = rng.int(4, d - 2);
      const boxN = rng.int(2, 5);
      const totalImp = cnt * q + boxN;
      const w = Math.floor(totalImp / d);
      const n = totalImp % d;
      const totStr = n === 0 ? `${w}` : `${w}과 ${n}/${d}`;
      const [sn, sd] = C.simp(q, d);
      const ans = `${sn}/${sd} kg`;
      const mc = C.makeMC(rng, ans, [
        `${C.fracStr(Math.max(1, q - 2), d, false)} kg`,
        `${C.fracStr(Math.max(1, q - 1), d, false)} kg`,
        `${C.fracStr(q + 1, d, false)} kg`,
        `${C.fracStr(q + 2, d, false)} kg`
      ]);
      return {
        ...mc,
        question: `무게가 같은 단호박 ${cnt}개가 들어 있는 상자의 무게를 재었더니 ${totStr} kg이었습니다. 빈 상자의 무게가 ${boxN}/${d} kg일 때, 단호박 한 개의 무게는 몇 kg일까요?`,
        solution: `단호박 ${cnt}개의 무게는 ${totStr} - ${boxN}/${d} = ${cnt * q}/${d} kg이므로, 1개의 무게는 ${cnt * q}/${d} ÷ ${cnt} = ${ans}입니다.`
      };
    })
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ITEMS;
  }
  if (global) {
    global.E6_61_UNIT1 = ITEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';

  const C = (typeof module !== 'undefined' && module.exports) ? require('./core.js') : global.E6_CORE;

  const POLY_NAMES = {
    3: '삼각', 4: '사각', 5: '오각', 6: '육각', 7: '칠각',
    8: '팔각', 9: '구각', 10: '십각', 12: '십이각', 15: '십오각', 20: '이십각'
  };

  function prismName(n) { return (POLY_NAMES[n] || `${n}각`) + '기둥'; }
  function pyrName(n) { return (POLY_NAMES[n] || `${n}각`) + '뿔'; }
  function polyName(n) { return (POLY_NAMES[n] || `${n}각`) + '형'; }

  function svgMC(rng, entries, cols) {
    // entries: [{ svg, isCorrect, desc }] -> exactly 1 isCorrect: true
    const shuffled = rng.shuffle(entries);
    const ansIdx = shuffled.findIndex(e => e.isCorrect);
    const labeled = shuffled.map((e, i) => ({ label: C.CIRCLED[i], svg: e.svg }));
    const svg = C.composeSVGs(labeled, { cols: cols || 3, cellW: 175, cellH: 145, labelH: 22 });
    const choices = shuffled.map((_, i) => `${C.CIRCLED[i]} 그림 ${C.CIRCLED[i]}`);
    return {
      type: 'mc',
      choices,
      answer: C.CIRCLED[ansIdx],
      svg,
      correctLabel: C.CIRCLED[ansIdx],
      correctDesc: shuffled[ansIdx].desc
    };
  }

  function unit2Item(id, sheet, origDiff, genFn) {
    const difficulty = C.diff1to9(sheet, origDiff);
    return {
      id,
      unit: '2. 각기둥과 각뿔',
      unitName: '2. 각기둥과 각뿔',
      difficulty,
      generate(seed) {
        const rng = C.makeRng(id, seed);
        const res = genFn(rng);
        return {
          id,
          unit: '2. 각기둥과 각뿔',
          difficulty,
          type: res.type,
          question: res.question,
          choices: res.choices || null,
          answer: res.answer,
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const ITEMS = [
    // 01: E6_61_U2_기본1_01 (U018, U019, U020, U021, U022)
    unit2Item('E6_61_U2_기본1_01', '기본1', '하', (rng) => {
      const nPrism = rng.pick([3, 5, 6]);
      const h = rng.int(84, 110);
      const entries = [
        { svg: C.renderTpl('U020', { sides: nPrism, prismH: h }), isCorrect: true, desc: prismName(nPrism) },
        { svg: C.renderTpl('U018', { cylH: rng.int(85, 110) }), isCorrect: false, desc: '원기둥' },
        { svg: C.renderTpl('U019', {}), isCorrect: false, desc: '사각뿔' },
        { svg: C.renderTpl('U022', { coneH: rng.int(100, 125) }), isCorrect: false, desc: '원뿔' },
        { svg: C.renderTpl('U037', { sides: rng.pick([3, 5]), baseY: 168 }), isCorrect: false, desc: '각뿔' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 입체도형 중 각기둥은 어느 것인가요?`,
        solution: `서로 평행하고 합동인 두 다각형을 밑면으로 가지는 각기둥은 ${r.correctLabel}(${r.correctDesc})입니다.`
      };
    }),

    // 02: E6_61_U2_기본1_03 (U023, U020, U024, U025, U026)
    unit2Item('E6_61_U2_기본1_03', '기본1', '하', (rng) => {
      const maxS = rng.pick([6, 7, 8]);
      const entries = [
        { svg: C.renderTpl('U020', { sides: 3, prismH: rng.int(90, 110) }), isCorrect: false, desc: '삼각기둥(3개)' },
        { svg: C.renderTpl('U024', { prismH: rng.int(90, 110) }), isCorrect: false, desc: '사각기둥(4개)' },
        { svg: C.renderTpl('U025', { prismH: rng.int(90, 110) }), isCorrect: false, desc: '사각기둥(4개)' },
        { svg: C.renderTpl('U023', { sides: 5, prismH: rng.int(90, 110) }), isCorrect: false, desc: '오각기둥(5개)' },
        { svg: C.renderTpl('U026', { sides: maxS, prismH: rng.int(95, 115) }), isCorrect: true, desc: `${prismName(maxS)}(${maxS}개)` }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 밑면과 만나는 면(옆면)이 가장 많은 각기둥은 어느 것인가요?`,
        solution: `밑면의 변의 수가 많을수록 밑면과 만나는 옆면이 많으므로 ${r.correctLabel}(${r.correctDesc})입니다.`
      };
    }),

    // 03: E6_61_U2_기본1_04 (U027)
    unit2Item('E6_61_U2_기본1_04', '기본1', '중', (rng) => {
      const labelSets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ'],
        ['가', '나', '다', '라', '마', '바', '사', '아'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
      ];
      const L = rng.pick(labelSets);
      const bw = rng.int(80, 102);
      const bh = rng.int(94, 112);
      const svg = C.renderTpl('U027', { bw, bh, shadeFront: true, labels: L });
      const backFace = `면 ${L[4]}${L[5]}${L[6]}${L[7]}`;
      const mc = C.makeMC(rng, backFace, [
        `면 ${L[4]}${L[0]}${L[3]}${L[7]}`,
        `면 ${L[5]}${L[1]}${L[2]}${L[6]}`,
        `면 ${L[3]}${L[2]}${L[6]}${L[7]}`,
        `면 ${L[0]}${L[1]}${L[5]}${L[4]}`
      ]);
      return {
        ...mc, svg,
        question: `다음 각기둥에서 색칠한 면(면 ${L[0]}${L[1]}${L[2]}${L[3]})이 밑면일 때, 나머지 한 밑면을 찾아보세요.`,
        solution: `각기둥의 두 밑면은 서로 평행하고 합동이므로 마주 보는 면인 ${backFace}입니다.`
      };
    }),

    // 04: E6_61_U2_기본1_05 (U028)
    unit2Item('E6_61_U2_기본1_05', '기본1', '하', (rng) => {
      const bw = rng.int(78, 96);
      const bh = rng.int(84, 102);
      const svg = C.renderTpl('U028', { bw, bh });
      const qs = [
        { q: '두 밑면 사이의 거리를 나타내는 구성 요소의 이름은 무엇인가요?', a: '높이' },
        { q: '면과 면이 만나는 선분을 무엇이라고 하나요?', a: '모서리' },
        { q: '모서리와 모서리가 만나는 점을 무엇이라고 하나요?', a: '꼭짓점' }
      ];
      const picked = rng.pick(qs);
      return {
        ...C.makeShort(picked.a), svg,
        question: `그림과 같은 사각기둥에서 ${picked.q}`,
        solution: `각기둥의 구성 요소 정의에 따라 정답은 '${picked.a}'입니다.`
      };
    }),

    // 05: E6_61_U2_기본1_06
    unit2Item('E6_61_U2_기본1_06', '기본1', '중', (rng) => {
      const n = rng.pick([4, 5, 6, 7, 8, 9]);
      const edges = 3 * n;
      const mc = C.makeMC(rng, `${edges}개`, [
        `${n}개`, `${2 * n}개`, `${2 * n + 2}개`, `${3 * n + 2}개`
      ]);
      return {
        ...mc,
        question: `${prismName(n)}의 모서리는 모두 몇 개인가요?`,
        solution: `${prismName(n)}의 모서리의 수는 (한 밑면의 변의 수) × 3 = ${n} × 3 = ${edges}개입니다.`
      };
    }),

    // 06: E6_61_U2_기본1_07
    unit2Item('E6_61_U2_기본1_07', '기본1', '상', (rng) => {
      const [n1, n2] = rng.pickN([3, 4, 5, 6, 7, 8], 2).sort((a, b) => a - b);
      const ans = 2 * n1 + 2 * n2;
      return {
        ...C.makeShort(String(ans)),
        question: `${prismName(n1)}과 ${prismName(n2)}의 꼭짓점의 수의 합은 몇 개인가요? (숫자만 입력)`,
        solution: `${prismName(n1)}의 꼭짓점은 ${2 * n1}개, ${prismName(n2)}의 꼭짓점은 ${2 * n2}개이므로 합은 ${2 * n1} + ${2 * n2} = ${ans}개입니다.`
      };
    }),

    // 07: E6_61_U2_기본1_08
    unit2Item('E6_61_U2_기본1_08', '기본1', '하', (rng) => {
      const shape = rng.pick(['각기둥', '삼각기둥', '사각기둥', '오각기둥', '육각기둥']);
      return {
        ...C.makeShort('전개도'),
        question: `${shape}의 모서리를 잘라서 평면 위에 펼쳐 놓은 그림을 ${shape}의 무엇이라고 하나요?`,
        solution: `입체도형의 모서리를 잘라서 평면 위에 펼쳐 놓은 그림을 '전개도'라고 합니다.`
      };
    }),

    // 08: E6_61_U2_기본1_09 (U029~U033)
    unit2Item('E6_61_U2_기본1_09', '기본1', '상', (rng) => {
      const sh = rng.int(58, 72);
      const entries = [
        { svg: C.renderTpl('U029', { stripH: sh }), isCorrect: false, desc: '올바른 전개도' },
        { svg: C.renderTpl('U030', { stripH: sh }), isCorrect: false, desc: '올바른 전개도' },
        { svg: C.renderTpl('U031', { stripH: sh }), isCorrect: false, desc: '올바른 전개도' },
        { svg: C.renderTpl('U032', { stripH: sh }), isCorrect: true, desc: '밑면 크기가 맞지 않아 접을 수 없는 전개도' },
        { svg: C.renderTpl('U033', { stripH: sh }), isCorrect: false, desc: '올바른 전개도' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 사각기둥의 전개도가 될 수 없는 것을 찾아보세요.`,
        solution: `${r.correctLabel}은(는) 두 밑면의 크기 또는 맞닿는 변의 길이가 일치하지 않아 사각기둥이 될 수 없습니다.`
      };
    }),

    // 09: E6_61_U2_기본1_10 (U034, U035)
    unit2Item('E6_61_U2_기본1_10', '기본1', '중', (rng) => {
      const dep = rng.int(2, 5);
      const wid = rng.int(dep + 2, 9);
      const hei = rng.int(wid + 1, 13);
      const svg = C.composeSVGs([
        { label: '전개도', svg: C.renderTpl('U034', { stripH: 86 }) },
        { label: '사각기둥', svg: C.renderTpl('U035', { depthLabel: `${dep} cm`, widthLabel: `${wid} cm`, heightLabel: `${hei} cm` }) }
      ], { cols: 2, cellW: 240, cellH: 185, labelH: 24 });
      const ask = rng.pick([
        { target: '높이(옆면의 세로)', val: hei },
        { target: '밑면의 가로', val: wid },
        { target: '밑면의 세로', val: dep }
      ]);
      return {
        ...C.makeShort(String(ask.val)), svg,
        question: `전개도를 접어 오른쪽 사각기둥(밑면 가로 ${wid} cm, 세로 ${dep} cm, 높이 ${hei} cm)을 만들려고 합니다. 전개도에서 ${ask.target}에 해당하는 길이는 몇 cm인가요? (숫자만 입력)`,
        solution: `사각기둥의 ${ask.target}는 ${ask.val} cm입니다.`
      };
    }),

    // 10: E6_61_U2_기본1_14 (U036~U040)
    unit2Item('E6_61_U2_기본1_14', '기본1', '하', (rng) => {
      const nonPyr = rng.pick([
        { svg: C.renderTpl('U036', { coneH: rng.int(105, 128) }), desc: '원뿔(밑면이 원)' },
        { svg: C.renderTpl('U040', {}), desc: '각뿔대(꼭짓점으로 모이지 않음)' }
      ]);
      const entries = [
        { svg: nonPyr.svg, isCorrect: true, desc: nonPyr.desc },
        { svg: C.renderTpl('U037', { sides: 3 }), isCorrect: false, desc: '삼각뿔' },
        { svg: C.renderTpl('U038', {}), isCorrect: false, desc: '사각뿔' },
        { svg: C.renderTpl('U039', { sides: 5 }), isCorrect: false, desc: '오각뿔' },
        { svg: C.renderTpl('U041', { sides: 6 }), isCorrect: false, desc: '육각뿔' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 입체도형 중 각뿔이 아닌 것은 어느 것인가요?`,
        solution: `각뿔은 밑면이 다각형이고 옆면이 모두 삼각형인 입체도형이므로 ${r.correctLabel}(${r.correctDesc})은 각뿔이 아닙니다.`
      };
    }),

    // 11: E6_61_U2_기본1_15 (U041)
    unit2Item('E6_61_U2_기본1_15', '기본1', '중', (rng) => {
      const n = rng.pick([4, 5, 6, 7, 8]);
      const svg = C.renderTpl('U041', { sides: n });
      const ans = `${n}개, 1개`;
      const mc = C.makeMC(rng, ans, [
        `${n}개, 2개`, `${n + 1}개, 1개`, `${n - 1}개, 1개`, `${2 * n}개, 1개`
      ]);
      return {
        ...mc, svg,
        question: `그림의 ${pyrName(n)}에서 옆면의 수와 밑면의 수를 차례대로 바르게 짝지은 것은 어느 것인가요?`,
        solution: `${pyrName(n)}의 옆면은 ${n}개, 밑면은 1개입니다.`
      };
    }),

    // 12: E6_61_U2_기본1_16 (U042)
    unit2Item('E6_61_U2_기본1_16', '기본1', '중', (rng) => {
      const sets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'],
        ['가', '나', '다', '라', '마'],
        ['A', 'B', 'C', 'D', 'E']
      ];
      const L = rng.pick(sets);
      const svg = C.renderTpl('U042', { labels: L });
      const baseFace = `면 ${L[1]}${L[2]}${L[3]}${L[4]}`;
      const mc = C.makeMC(rng, baseFace, [
        `면 ${L[0]}${L[1]}${L[2]}`,
        `면 ${L[0]}${L[2]}${L[3]}`,
        `면 ${L[0]}${L[3]}${L[4]}`,
        `면 ${L[0]}${L[4]}${L[1]}`
      ]);
      return {
        ...mc, svg,
        question: `그림의 사각뿔에서 옆면이 아닌 면(밑면)을 찾아보세요.`,
        solution: `각뿔의 꼭짓점 ${L[0]}을(를) 포함하지 않는 바닥면인 ${baseFace}이(가) 밑면입니다.`
      };
    }),

    // 13: E6_61_U2_기본1_17
    unit2Item('E6_61_U2_기본1_17', '기본1', '중', (rng) => {
      const wrongStmts = [
        '꼭짓점의 수와 밑면의 변의 수는 같습니다.',
        '밑면은 서로 평행한 두 개의 다각형입니다.',
        '옆면은 모두 직사각형입니다.',
        '모서리의 수는 밑면의 변의 수의 3배입니다.'
      ];
      const w = rng.pick(wrongStmts);
      const mc = C.makeMC(rng, w, [
        '밑면은 한 개입니다.',
        '옆면은 모두 삼각형입니다.',
        '면과 면이 만나는 선분은 모서리입니다.',
        '모서리와 모서리가 만나는 점은 꼭짓점입니다.'
      ]);
      return {
        ...mc,
        question: `다음 중 각뿔에 대한 설명으로 바르지 못한 것은 어느 것인가요?`,
        solution: `각뿔은 밑면이 1개, 옆면은 모두 삼각형, 꼭짓점의 수는 (밑면의 변의 수 + 1), 모서리의 수는 (밑면의 변의 수 × 2)이므로 "${w}"는 옳지 않습니다.`
      };
    }),

    // 14: E6_61_U2_기본1_18 (U043)
    unit2Item('E6_61_U2_기본1_18', '기본1', '중', (rng) => {
      const n = rng.pick([3, 4, 5, 6, 7, 8]);
      const svg = C.renderTpl('U043', { sides: n });
      const edges = 2 * n;
      const verts = n + 1;
      const mc = C.makeMC(rng, `모서리 ${edges}개, 꼭짓점 ${verts}개`, [
        `모서리 ${3 * n}개, 꼭짓점 ${2 * n}개`,
        `모서리 ${edges}개, 꼭짓점 ${n}개`,
        `모서리 ${n + 1}개, 꼭짓점 ${edges}개`,
        `모서리 ${edges + 2}개, 꼭짓점 ${verts + 1}개`
      ]);
      return {
        ...mc, svg,
        question: `그림의 ${pyrName(n)}에서 모서리의 수와 꼭짓점의 수를 바르게 구한 것은 어느 것인가요?`,
        solution: `${pyrName(n)}의 모서리는 ${n} × 2 = ${edges}개, 꼭짓점은 ${n} + 1 = ${verts}개입니다.`
      };
    }),

    // 15: E6_61_U2_기본1_19
    unit2Item('E6_61_U2_기본1_19', '기본1', '중', (rng) => {
      const n = rng.int(5, 11);
      const verts = n + 1;
      const edges = 2 * n;
      const mc = C.makeMC(rng, `${edges}개`, [
        `${n}개`, `${verts}개`, `${2 * verts}개`, `${3 * n}개`
      ]);
      return {
        ...mc,
        question: `꼭짓점이 ${verts}개인 각뿔의 모서리의 수는 몇 개일까요?`,
        solution: `꼭짓점이 ${verts}개인 각뿔은 ${pyrName(n)}이므로 모서리의 수는 ${n} × 2 = ${edges}개입니다.`
      };
    }),

    // 16: E6_61_U2_기본1_20
    unit2Item('E6_61_U2_기본1_20', '기본1', '중', (rng) => {
      const n = rng.pick([3, 4, 5, 6, 7, 8]);
      const name = pyrName(n);
      return {
        ...C.makeShort(name),
        question: `다음 설명에 알맞은 각뿔의 이름을 쓰세요.\n• 면이 ${n + 1}개입니다.\n• 모서리는 ${2 * n}개입니다.\n• 밑면은 1개, 옆면은 ${n}개입니다.`,
        solution: `옆면이 ${n}개이고 면이 ${n + 1}개인 각뿔은 ${name}입니다.`
      };
    }),

    // 17: E6_61_U2_기본2_01 (U020, U044~U047)
    unit2Item('E6_61_U2_기본2_01', '기본2', '하', (rng) => {
      const entries = [
        { svg: C.renderTpl('U020', { sides: 3, prismH: rng.int(90, 110) }), isCorrect: false, desc: '삼각기둥' },
        { svg: C.renderTpl('U044', { sides: 6, prismH: rng.int(90, 110) }), isCorrect: false, desc: '육각기둥' },
        { svg: C.renderTpl('U045', { cylH: rng.int(85, 110) }), isCorrect: true, desc: '원기둥(밑면이 다각형이 아님)' },
        { svg: C.renderTpl('U046', { sides: 5, prismH: rng.int(90, 110) }), isCorrect: false, desc: '오각기둥' },
        { svg: C.renderTpl('U047', { prismH: rng.int(90, 110) }), isCorrect: false, desc: '사각기둥' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 각기둥이 아닌 것은 어느 것입니까?`,
        solution: `${r.correctLabel}은(는) 밑면이 원으로 된 원기둥이므로 각기둥이 아닙니다.`
      };
    }),

    // 18: E6_61_U2_기본2_03
    unit2Item('E6_61_U2_기본2_03', '기본2', '중', (rng) => {
      const rights = [
        '옆면은 모두 직사각형입니다.',
        '밑면과 옆면은 수직으로 만납니다.',
        '두 밑면은 서로 평행하고 합동입니다.'
      ];
      const c = rng.pick(rights);
      const mc = C.makeMC(rng, c, [
        '밑면은 한 개입니다.',
        '모든 각기둥의 옆면은 서로 합동입니다.',
        '밑면의 모양은 항상 직사각형입니다.',
        '꼭짓점의 수는 밑면의 변의 수와 같습니다.'
      ]);
      return {
        ...mc,
        question: `다음 중 각기둥에 대한 설명으로 옳은 것은 어느 것인가요?`,
        solution: `각기둥은 두 밑면이 평행·합동이고, 옆면은 모두 직사각형이며 밑면과 수직으로 만나므로 "${c}"가 옳습니다.`
      };
    }),

    // 19: E6_61_U2_기본2_04 (U048~U052)
    unit2Item('E6_61_U2_기본2_04', '기본2', '중', (rng) => {
      const entries = [
        { svg: C.renderTpl('U048', { len: rng.int(90, 115) }), isCorrect: true, desc: '보이는 모서리는 실선, 보이지 않는 모서리는 점선으로 바르게 그림' },
        { svg: C.renderTpl('U050', { allSolid: true }), isCorrect: false, desc: '보이지 않는 모서리를 실선으로 그림' },
        { svg: C.renderTpl('U051', { forceSideOuterDashed: true, forceBotBackSolid: true }), isCorrect: false, desc: '바깥 모서리를 점선으로 그림' },
        { svg: C.renderTpl('U052', { sides: rng.pick([3, 5]), forceTopBackDashed: true }), isCorrect: false, desc: '보이는 윗면 모서리를 점선으로 그림' },
        { svg: C.renderTpl('U052', { sides: 6, forceTopBackDashed: true }), isCorrect: false, desc: '숨은 모서리가 실선으로 표시됨' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 각기둥의 겨냥도를 바르게 그린 것은 어느 것인가요?`,
        solution: `겨냥도에서는 보이는 모서리를 실선, 보이지 않는 모서리를 점선으로 그리므로 ${r.correctLabel}이(가) 바릅니다.`
      };
    }),

    // 20: E6_61_U2_기본2_05 (U053, U054)
    unit2Item('E6_61_U2_기본2_05', '기본2', '하', (rng) => {
      const n = rng.pick([3, 5, 6, 7, 8]);
      const svg = C.renderTpl('U054', { sides: n, prismH: rng.int(75, 105) });
      const ans = prismName(n);
      return {
        ...C.makeShort(ans), svg,
        question: `그림의 각기둥의 이름을 쓰세요.`,
        solution: `밑면이 ${polyName(n)}이므로 이 각기둥의 이름은 ${ans}입니다.`
      };
    }),

    // 21: E6_61_U2_기본2_06
    unit2Item('E6_61_U2_기본2_06', '기본2', '중', (rng) => {
      const n = rng.pick([3, 4, 5, 6, 7, 8, 9]);
      const ans = prismName(n);
      return {
        ...C.makeShort(ans),
        question: `한 밑면의 변이 ${n}개인 각기둥의 이름은 무엇인가요?`,
        solution: `각기둥의 이름은 밑면의 모양에 따라 정해지므로 한 밑면의 변이 ${n}개이면 ${ans}입니다.`
      };
    }),

    // 22: E6_61_U2_기본2_07 (U046)
    unit2Item('E6_61_U2_기본2_07', '기본2', '중', (rng) => {
      const n = rng.pick([3, 4, 5, 6, 7, 8]);
      const svg = C.renderTpl('U046', { sides: n, prismH: rng.int(85, 108) });
      const edges = 3 * n;
      const verts = 2 * n;
      const mc = C.makeMC(rng, `모서리 ${edges}개, 꼭짓점 ${verts}개`, [
        `모서리 ${2 * n}개, 꼭짓점 ${n + 1}개`,
        `모서리 ${edges}개, 꼭짓점 ${n + 2}개`,
        `모서리 ${verts}개, 꼭짓점 ${edges}개`,
        `모서리 ${edges + 3}개, 꼭짓점 ${verts + 2}개`
      ]);
      return {
        ...mc, svg,
        question: `그림의 ${prismName(n)}에서 모서리의 수와 꼭짓점의 수를 바르게 구한 것은 어느 것인가요?`,
        solution: `${prismName(n)}의 모서리는 ${n} × 3 = ${edges}개, 꼭짓점은 ${n} × 2 = ${verts}개입니다.`
      };
    }),

    // 23: E6_61_U2_기본2_08 (U055~U059)
    unit2Item('E6_61_U2_기본2_08', '기본2', '중', (rng) => {
      const sh = rng.int(60, 74);
      const entries = [
        { svg: C.renderTpl('U055', { stripH: sh }), isCorrect: false, desc: '밑면이 3개' },
        { svg: C.renderTpl('U056', { stripH: sh }), isCorrect: false, desc: '옆면이 4개' },
        { svg: C.renderTpl('U057', { stripH: sh }), isCorrect: false, desc: '밑면 위치가 겹침' },
        { svg: C.renderTpl('U058', { stripH: sh }), isCorrect: false, desc: '접었을 때 변 길이가 맞지 않음' },
        { svg: C.renderTpl('U059', { stripH: sh }), isCorrect: true, desc: '옆면 3개와 위아래 합동인 정삼각형 밑면 2개' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 삼각기둥의 전개도로 옳은 것을 찾아보세요.`,
        solution: `옆면이 3개이고 서로 마주 보는 위치에 합동인 삼각형 밑면 2개가 붙어 있는 ${r.correctLabel}이(가) 올바른 삼각기둥의 전개도입니다.`
      };
    }),

    // 24: E6_61_U2_기본2_09 (U060, U061)
    unit2Item('E6_61_U2_기본2_09', '기본2', '하', (rng) => {
      const mode = rng.int(0, 2);
      let svg, ans, desc;
      if (mode === 0) {
        svg = C.renderTpl('U060', { stripH: rng.int(65, 82) });
        ans = '사각기둥'; desc = '옆면이 4개이고 밑면이 사각형';
      } else if (mode === 1) {
        svg = C.renderTpl('U061', { stripH: rng.int(62, 78) });
        ans = '오각기둥'; desc = '옆면이 5개이고 밑면이 오각형';
      } else {
        svg = C.renderTpl('U059', { stripH: rng.int(62, 76) });
        ans = '삼각기둥'; desc = '옆면이 3개이고 밑면이 삼각형';
      }
      return {
        ...C.makeShort(ans), svg,
        question: `다음 전개도를 접었을 때 만들어지는 입체도형의 이름을 쓰세요.`,
        solution: `${desc}이므로 만들어지는 입체도형은 ${ans}입니다.`
      };
    }),

    // 25: E6_61_U2_기본2_10 (U062, U063)
    unit2Item('E6_61_U2_기본2_10', '기본2', '중', (rng) => {
      const a = rng.int(3, 6);
      const b = rng.int(2, 5);
      const c = rng.int(Math.max(a, b) + 1, a + b - 1);
      const h = rng.int(4, 9);
      const svg = C.composeSVGs([
        { label: '전개도', svg: C.renderTpl('U062', { botLabel: `${a} cm`, rightUnit: 'cm' }) },
        { label: '삼각기둥', svg: C.renderTpl('U063', { dLeft: `${a} cm`, dRight: `${b} cm`, dBack: `${c} cm`, dH: `${h} cm` }) }
      ], { cols: 2, cellW: 245, cellH: 185, labelH: 24 });
      const ask = rng.pick([
        { label: '삼각기둥의 높이', val: h },
        { label: '밑면의 가장 긴 변의 길이', val: c },
        { label: '밑면 세 변의 길이의 합', val: a + b + c }
      ]);
      return {
        ...C.makeShort(String(ask.val)), svg,
        question: `전개도를 접어 오른쪽 삼각기둥을 만들려고 합니다. ${ask.label}는 몇 cm인가요? (숫자만 입력)`,
        solution: `그림에서 밑면의 세 변은 ${a} cm, ${b} cm, ${c} cm이고 높이는 ${h} cm이므로 ${ask.label}는 ${ask.val} cm입니다.`
      };
    }),

    // 26: E6_61_U2_기본2_14 (U037, U064, U065, U040, U066)
    unit2Item('E6_61_U2_기본2_14', '기본2', '하', (rng) => {
      const pyr = rng.pick([
        { svg: C.renderTpl('U037', { sides: 3 }), desc: '삼각뿔' },
        { svg: C.renderTpl('U066', {}), desc: '사각뿔' },
        { svg: C.renderTpl('U039', { sides: 5 }), desc: '오각뿔' }
      ]);
      const entries = [
        { svg: pyr.svg, isCorrect: true, desc: pyr.desc },
        { svg: C.renderTpl('U064', { coneH: rng.int(100, 122) }), isCorrect: false, desc: '원뿔' },
        { svg: C.renderTpl('U065', { sides: 3 }), isCorrect: false, desc: '삼각기둥' },
        { svg: C.renderTpl('U040', {}), isCorrect: false, desc: '사각뿔대' },
        { svg: C.renderTpl('U018', { cylH: rng.int(85, 108) }), isCorrect: false, desc: '원기둥' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 입체도형 중 각뿔은 어느 것인가요?`,
        solution: `밑면이 다각형이고 옆면이 모두 삼각형으로 한 꼭짓점에 모이는 각뿔은 ${r.correctLabel}(${r.correctDesc})입니다.`
      };
    }),

    // 27: E6_61_U2_기본2_15 (U041)
    unit2Item('E6_61_U2_기본2_15', '기본2', '중', (rng) => {
      const n = rng.pick([4, 5, 6, 7, 8]);
      const svg = C.renderTpl('U041', { sides: n });
      const ans = `${polyName(n)}, 삼각형`;
      const mc = C.makeMC(rng, ans, [
        `${polyName(n)}, 직사각형`,
        `삼각형, ${polyName(n)}`,
        `${polyName(n === 4 ? 5 : 4)}, 삼각형`,
        `정사각형, 직사각형`
      ]);
      return {
        ...mc, svg,
        question: `그림의 ${pyrName(n)}에서 밑면의 모양과 옆면의 모양을 차례대로 바르게 짝지은 것은 어느 것인가요?`,
        solution: `${pyrName(n)}의 밑면은 ${polyName(n)}, 옆면은 모두 삼각형입니다.`
      };
    }),

    // 28: E6_61_U2_기본2_16 (U046, U043)
    unit2Item('E6_61_U2_기본2_16', '기본2', '중', (rng) => {
      const n = rng.pick([3, 4, 5, 6, 7]);
      const svg = C.composeSVGs([
        { label: '가', svg: C.renderTpl('U046', { sides: n }) },
        { label: '나', svg: C.renderTpl('U043', { sides: n }) }
      ], { cols: 2, cellW: 200, cellH: 170, labelH: 24 });
      const ask = rng.pick([
        { q: '가와 나의 모서리의 수의 차', ans: 3 * n - 2 * n, exp: `${3 * n} - ${2 * n} = ${n}` },
        { q: '가와 나의 꼭짓점의 수의 합', ans: 2 * n + (n + 1), exp: `${2 * n} + ${n + 1} = ${3 * n + 1}` },
        { q: '가와 나의 면의 수의 합', ans: (n + 2) + (n + 1), exp: `${n + 2} + ${n + 1} = ${2 * n + 3}` }
      ]);
      return {
        ...C.makeShort(String(ask.ans)), svg,
        question: `그림의 두 입체도형 가(${prismName(n)})와 나(${pyrName(n)})에 대하여 ${ask.q}는 몇 개인가요? (숫자만 입력)`,
        solution: `${prismName(n)}와 ${pyrName(n)}에서 ${ask.q}는 ${ask.exp}개입니다.`
      };
    }),

    // 29: E6_61_U2_기본2_17 (U067)
    unit2Item('E6_61_U2_기본2_17', '기본2', '하', (rng) => {
      const topW = rng.int(54, 88);
      const botW = rng.int(topW + 30, topW + 65);
      const hTrap = rng.int(55, 80);
      const svg = C.renderTpl('U067', { topW, botW, hTrap });
      const mc = C.makeMC(rng, '사각뿔', ['사다리꼴뿔', '사각기둥', '삼각뿔', '육각뿔']);
      return {
        ...mc, svg,
        question: `밑면의 모양이 그림과 같은 사다리꼴인 각뿔의 이름은 무엇인가요?`,
        solution: `사다리꼴은 변이 4개인 사각형이므로 이 각뿔의 이름은 '사각뿔'입니다.`
      };
    }),

    // 30: E6_61_U2_기본2_18 (U068)
    unit2Item('E6_61_U2_기본2_18', '기본2', '하', (rng) => {
      const svg = C.renderTpl('U037', { sides: 6 });
      const qs = [
        { q: '각뿔의 꼭짓점에서 밑면에 수직인 선분의 길이를 무엇이라고 하나요?', a: '높이' },
        { q: '각뿔에서 옆면이 모두 만나는 가장 위의 점을 각뿔의 무엇이라고 하나요?', a: '꼭짓점' },
        { q: '각뿔에서 밑면과 만나는 삼각형 모양의 면을 무엇이라고 하나요?', a: '옆면' }
      ];
      const p = rng.pick(qs);
      return {
        ...C.makeShort(p.a), svg,
        question: `그림의 육각뿔 겨냥도를 보고 답하세요. ${p.q}`,
        solution: `각뿔의 구성 요소 정의에 따라 정답은 '${p.a}'입니다.`
      };
    }),

    // 31: E6_61_U2_기본2_19 (U069)
    unit2Item('E6_61_U2_기본2_19', '기본2', '중', (rng) => {
      const base = rng.int(3, 9);
      const side = rng.int(base + 2, base + 9);
      const total = base * 3 + side * 3;
      const svg = C.renderTpl('U069', { sideLabel: `${side} cm`, baseLabel: `${base} cm` });
      return {
        ...C.makeShort(String(total)), svg,
        question: `그림의 삼각뿔은 밑면이 한 변이 ${base} cm인 정삼각형이고 옆면의 모서리가 모두 ${side} cm인 이등변삼각형입니다. 이 각뿔의 모든 모서리의 길이의 합은 몇 cm인가요? (숫자만 입력)`,
        solution: `밑면 모서리 3개(${base} × 3 = ${base * 3} cm) + 옆면 모서리 3개(${side} × 3 = ${side * 3} cm) = ${total} cm입니다.`
      };
    }),

    // 32: E6_61_U2_기본2_20
    unit2Item('E6_61_U2_기본2_20', '기본2', '상', (rng) => {
      const n1 = rng.pick([6, 8, 10, 12, 15]);
      const n2 = rng.pick([5, 7, 9, 10, 12]);
      const n3 = rng.pick([8, 10, 15, 20]);
      const a = n1 + 1;
      const b = n2;
      const c = 1;
      const total = a + b + c;
      return {
        ...C.makeShort(String(total)),
        question: `㉠ + ㉡ + ㉢의 값을 구하세요.\n• ㉠: ${pyrName(n1)}의 꼭짓점의 수\n• ㉡: ${pyrName(n2)}의 옆면의 수\n• ㉢: ${pyrName(n3)}의 밑면의 수`,
        solution: `㉠ = ${n1} + 1 = ${a}, ㉡ = ${b}, ㉢ = 1이므로 ㉠ + ㉡ + ㉢ = ${a} + ${b} + 1 = ${total}입니다.`
      };
    }),

    // 33: E6_61_U2_기본3_01 (U018, U070, U071, U072)
    unit2Item('E6_61_U2_기본3_01', '기본3', '하', (rng) => {
      const items = [
        { svg: C.renderTpl('U018', {}), isPrism: false, name: '원기둥' },
        { svg: C.renderTpl('U070', {}), isPrism: true, name: '사각기둥' },
        { svg: C.renderTpl('U071', { sides: 3 }), isPrism: false, name: '삼각뿔' },
        { svg: C.renderTpl('U072', { sides: rng.pick([5, 6]) }), isPrism: true, name: '다각기둥' }
      ];
      const sh = rng.shuffle(items);
      const labs = ['가', '나', '다', '라'];
      const svg = C.composeSVGs(sh.map((x, i) => ({ label: labs[i], svg: x.svg })), { cols: 2, cellW: 190, cellH: 155, labelH: 22 });
      const ansLabs = sh.map((x, i) => x.isPrism ? labs[i] : null).filter(Boolean);
      const correct = ansLabs.join(', ');
      const allPairs = ['가, 나', '가, 다', '가, 라', '나, 다', '나, 라', '다, 라'];
      const mc = C.makeMC(rng, correct, allPairs.filter(p => p !== correct));
      return {
        ...mc, svg,
        question: `서로 평행한 두 면이 합동인 다각형으로 이루어진 입체도형(각기둥)을 모두 바르게 고른 것은 어느 것인가요?`,
        solution: `각기둥은 ${correct}입니다.`
      };
    }),

    // 34: E6_61_U2_기본3_02 (U073)
    unit2Item('E6_61_U2_기본3_02', '기본3', '중', (rng) => {
      const sets = [
        ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'],
        ['가', '나', '다', '라', '마', '바'],
        ['A', 'B', 'C', 'D', 'E', 'F']
      ];
      const L = rng.pick(sets);
      const svg = C.renderTpl('U073', { prismH: rng.int(105, 125), labels: L });
      const correct = `면 ${L[0]}${L[1]}${L[2]}, 면 ${L[3]}${L[4]}${L[5]}`;
      const mc = C.makeMC(rng, correct, [
        `면 ${L[0]}${L[1]}${L[4]}${L[3]}, 면 ${L[1]}${L[2]}${L[5]}${L[4]}`,
        `면 ${L[0]}${L[1]}${L[2]}, 면 ${L[0]}${L[2]}${L[5]}${L[3]}`,
        `면 ${L[3]}${L[4]}${L[5]}, 면 ${L[1]}${L[2]}${L[5]}${L[4]}`,
        `면 ${L[0]}${L[3]}${L[4]}${L[1]}, 면 ${L[2]}${L[5]}${L[4]}${L[1]}`
      ]);
      return {
        ...mc, svg,
        question: `그림의 삼각기둥에서 두 밑면을 바르게 짝지은 것은 어느 것인가요?`,
        solution: `서로 평행하고 합동인 두 삼각형 면인 ${correct}이(가) 밑면입니다.`
      };
    }),

    // 35: E6_61_U2_기본3_03 (U072)
    unit2Item('E6_61_U2_기본3_03', '기본3', '중', (rng) => {
      const n = rng.pick([5, 6, 7]);
      const svg = C.renderTpl('U072', { sides: n, prismH: rng.int(90, 112) });
      const correct = `밑면의 모양은 ${polyName(n)}입니다.`;
      const mc = C.makeMC(rng, correct, [
        `모든 면은 서로 합동입니다.`,
        `옆면의 모양은 모두 ${polyName(n)}입니다.`,
        `두 밑면은 서로 수직으로 만납니다.`,
        `이 입체도형은 ${pyrName(n)}입니다.`
      ]);
      return {
        ...mc, svg,
        question: `그림의 ${prismName(n)}에 대한 설명으로 옳은 것은 어느 것인가요?`,
        solution: `${prismName(n)}의 밑면은 ${polyName(n)}이고 옆면은 직사각형이므로 "${correct}"가 옳습니다.`
      };
    }),

    // 36: E6_61_U2_기본3_04 (U074, U020, U075, U072, U076)
    unit2Item('E6_61_U2_기본3_04', '기본3', '중', (rng) => {
      const entries = [
        { svg: C.renderTpl('U020', { sides: 3, prismH: rng.int(88, 110) }), isCorrect: true, desc: '삼각기둥(3개)' },
        { svg: C.renderTpl('U075', { prismH: rng.int(88, 110) }), isCorrect: false, desc: '사각기둥(4개)' },
        { svg: C.renderTpl('U072', { sides: 5, prismH: rng.int(88, 110) }), isCorrect: false, desc: '오각기둥(5개)' },
        { svg: C.renderTpl('U074', { sides: 6, prismH: rng.int(88, 110) }), isCorrect: false, desc: '육각기둥(6개)' },
        { svg: C.renderTpl('U076', { sides: 8, prismH: rng.int(88, 110) }), isCorrect: false, desc: '팔각기둥(8개)' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 각기둥 중 두 밑면과 만나는 면(옆면)의 수가 가장 적은 것은 어느 것입니까?`,
        solution: `밑면의 변의 수가 가장 적은 삼각기둥(${r.correctLabel})이 옆면이 3개로 가장 적습니다.`
      };
    }),

    // 37: E6_61_U2_기본3_05 (U077, U078, U020)
    unit2Item('E6_61_U2_기본3_05', '기본3', '하', (rng) => {
      const choiceList = [
        { svg: C.renderTpl('U020', { sides: 3, prismH: rng.int(85, 110) }), name: '삼각기둥' },
        { svg: C.renderTpl('U078', { prismH: rng.int(90, 115) }), name: '사각기둥' },
        { svg: C.renderTpl('U077', { sides: 6, prismH: rng.int(85, 110) }), name: '육각기둥' }
      ];
      const target = rng.pick(choiceList);
      return {
        ...C.makeShort(target.name), svg: target.svg,
        question: `그림에 알맞은 각기둥의 이름을 쓰세요.`,
        solution: `밑면의 모양을 확인하면 이 입체도형은 ${target.name}입니다.`
      };
    }),

    // 38: E6_61_U2_기본3_06 (U079)
    unit2Item('E6_61_U2_기본3_06', '기본3', '하', (rng) => {
      const syms = rng.shuffle(['㉠', '㉡', '㉢', '㉣', '㉤']);
      // In TPL_U079, index 1 is the vertical height segment!
      const ans = syms[1];
      const svg = C.renderTpl('U079', { prismH: rng.int(95, 114), symbols: syms });
      return {
        ...C.makeShort(ans), svg,
        question: `그림의 오각기둥에서 높이를 나타내는 선분의 기호를 쓰세요.`,
        solution: `두 밑면 사이의 수직 거리를 나타내는 선분은 ${ans}입니다.`
      };
    }),

    // 39: E6_61_U2_기본3_07 (U074, U076)
    unit2Item('E6_61_U2_기본3_07', '기본3', '상', (rng) => {
      const [n1, n2] = rng.pickN([3, 5, 6, 7, 8], 2).sort((a, b) => a - b);
      const svg = C.composeSVGs([
        { label: '가', svg: C.renderTpl('U074', { sides: n1 }) },
        { label: '나', svg: C.renderTpl('U076', { sides: n2 }) }
      ], { cols: 2, cellW: 200, cellH: 170, labelH: 24 });
      const sumEdges = 3 * n1 + 3 * n2;
      return {
        ...C.makeShort(String(sumEdges)), svg,
        question: `두 각기둥 가(${prismName(n1)})와 나(${prismName(n2)})의 모서리 수의 합은 몇 개인가요? (숫자만 입력)`,
        solution: `가의 모서리는 ${3 * n1}개, 나의 모서리는 ${3 * n2}개이므로 합은 ${3 * n1} + ${3 * n2} = ${sumEdges}개입니다.`
      };
    }),

    // 40: E6_61_U2_기본3_08 (U080)
    unit2Item('E6_61_U2_기본3_08', '기본3', '하', (rng) => {
      const pw = rng.int(26, 36);
      const sh = rng.int(58, 76);
      const svg = C.renderTpl('U080', { panelW: pw, stripH: sh });
      const mc = C.makeMC(rng, '오각기둥', ['사각기둥', '육각기둥', '삼각기둥', '팔각기둥']);
      return {
        ...mc, svg,
        question: `다음 전개도를 접었을 때 만들어지는 입체도형은 무엇인가요?`,
        solution: `옆면이 5개이고 밑면이 합동인 오각형 2개이므로 오각기둥입니다.`
      };
    }),

    // 41: E6_61_U2_기본3_09 (U081)
    unit2Item('E6_61_U2_기본3_09', '기본3', '중', (rng) => {
      const len = rng.int(7, 14);
      const dep = rng.int(4, len - 1);
      const h = rng.int(2, 6);
      const svg = C.renderTpl('U081', { lenLabel: `${len} cm`, depLabel: `${dep} cm`, netHLabel: `${h} cm` });
      const ask = rng.pick([
        { q: '전개도의 가로 전체 길이(밑면 둘레)', val: 2 * (len + dep) },
        { q: '직육면체의 높이', val: h },
        { q: '밑면의 가로와 세로의 합', val: len + dep }
      ]);
      return {
        ...C.makeShort(String(ask.val)), svg,
        question: `그림의 직육면체와 전개도를 보고 답하세요. ${ask.q}는 몇 cm인가요? (숫자만 입력)`,
        solution: `직육면체의 밑면 가로 ${len} cm, 세로 ${dep} cm, 높이 ${h} cm이므로 ${ask.q}는 ${ask.val} cm입니다.`
      };
    }),

    // 42: E6_61_U2_기본3_10 (U082~U086)
    unit2Item('E6_61_U2_기본3_10', '기본3', '중', (rng) => {
      const cell = rng.int(24, 30);
      const entries = [
        { svg: C.renderTpl('U082', { cell }), isCorrect: true, desc: '면 6개가 겹치지 않게 접히는 정육면체 전개도' },
        { svg: C.renderTpl('U083', { cell }), isCorrect: false, desc: '접었을 때 면이 겹침' },
        { svg: C.renderTpl('U084', { cell }), isCorrect: false, desc: '면이 5개뿐임' },
        { svg: C.renderTpl('U085', { cell }), isCorrect: false, desc: '면이 5개뿐임' },
        { svg: C.renderTpl('U086', { cell }), isCorrect: false, desc: '면이 5개뿐임' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 정육면체(사각기둥)의 전개도로 옳은 것은 어느 것인가요?`,
        solution: `면이 6개이고 접었을 때 겹치는 면이 없는 ${r.correctLabel}이(가) 옳은 전개도입니다.`
      };
    }),

    // 43: E6_61_U2_기본3_15 (U037, U087, U088, U089, U043)
    unit2Item('E6_61_U2_기본3_15', '기본3', '중', (rng) => {
      const entries = [
        { svg: C.renderTpl('U037', { sides: 3 }), isCorrect: false, desc: '삼각뿔(옆면 삼각형)' },
        { svg: C.renderTpl('U087', {}), isCorrect: false, desc: '사각뿔(옆면 삼각형)' },
        { svg: C.renderTpl('U088', { sides: rng.pick([4, 5, 6]) }), isCorrect: true, desc: '각기둥(옆면 직사각형)' },
        { svg: C.renderTpl('U089', { sides: 5 }), isCorrect: false, desc: '오각뿔(옆면 삼각형)' },
        { svg: C.renderTpl('U043', { sides: 6 }), isCorrect: false, desc: '육각뿔(옆면 삼각형)' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 입체도형 중 옆면의 모양이 나머지와 다른 하나는 어느 것입니까?`,
        solution: `나머지는 모두 옆면이 삼각형인 각뿔이지만 ${r.correctLabel}은(는) 옆면이 직사각형인 각기둥입니다.`
      };
    }),

    // 44: E6_61_U2_기본3_17 (U090~U093, U089)
    unit2Item('E6_61_U2_기본3_17', '기본3', '하', (rng) => {
      const entries = [
        { svg: C.renderTpl('U090', {}), isCorrect: false, desc: '사각뿔대(사각뿔 아님)' },
        { svg: C.renderTpl('U091', { sides: 5 }), isCorrect: false, desc: '오각기둥(오각뿔 아님)' },
        { svg: C.renderTpl('U092', {}), isCorrect: true, desc: '사각뿔' },
        { svg: C.renderTpl('U089', { sides: 5 }), isCorrect: false, desc: '오각뿔' },
        { svg: C.renderTpl('U093', { sides: 6 }), isCorrect: false, desc: '육각뿔' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 입체도형 중 사각뿔을 찾아보세요.`,
        solution: `밑면이 사각형이고 옆면이 4개의 삼각형인 사각뿔은 ${r.correctLabel}입니다.`
      };
    }),

    // 45: E6_61_U2_기본3_18
    unit2Item('E6_61_U2_기본3_18', '기본3', '하', (rng) => {
      const ns = rng.pickN([3, 4, 5, 6, 7, 8, 9], 5);
      const askMax = rng.int(0, 1) === 1;
      const targetN = askMax ? Math.max(...ns) : Math.min(...ns);
      const ans = pyrName(targetN);
      const mc = C.makeMC(rng, ans, ns.filter(x => x !== targetN).map(pyrName));
      return {
        ...mc,
        question: `다음 중 면의 수가 가장 ${askMax ? '많은' : '적은'} 각뿔은 어느 것입니까?`,
        solution: `각뿔의 면의 수는 (밑면의 변의 수 + 1)이므로 ${ans}이(가) ${targetN + 1}개로 가장 ${askMax ? '많습니다' : '적습니다'}.`
      };
    }),

    // 46: E6_61_U2_기본3_19
    unit2Item('E6_61_U2_기본3_19', '기본3', '중', (rng) => {
      const [n1, n2] = rng.pickN([3, 4, 5, 6, 7, 8, 9], 2).sort((a, b) => a - b);
      const ans = 2 * n1 + 2 * n2;
      const mc = C.makeMC(rng, String(ans), [
        String(n1 + n2),
        String(ans - 4),
        String(ans - 2),
        String(ans + 2)
      ]);
      return {
        ...mc,
        question: `${pyrName(n1)}과 ${pyrName(n2)}의 모서리의 수의 합은 얼마인가요?`,
        solution: `${pyrName(n1)}의 모서리는 ${2 * n1}개, ${pyrName(n2)}의 모서리는 ${2 * n2}개이므로 합은 ${ans}입니다.`
      };
    }),

    // 47: E6_61_U2_기본3_20
    unit2Item('E6_61_U2_기본3_20', '기본3', '상', (rng) => {
      const n1 = rng.pick([4, 5, 6, 7, 8]);
      const n2 = rng.pick([5, 6, 7, 8, 9]);
      const n3 = rng.pick([3, 4, 5, 6]);
      const a = n1 + 1;
      const b = n2 + 2;
      const c = 2 * n3;
      const total = a + b + c;
      return {
        ...C.makeShort(String(total)),
        question: `다음 세 수의 합을 구하세요.\n• ${pyrName(n1)}의 꼭짓점의 수\n• ${prismName(n2)}의 면의 수\n• ${pyrName(n3)}의 모서리의 수`,
        solution: `${pyrName(n1)}의 꼭짓점(${a}) + ${prismName(n2)}의 면(${b}) + ${pyrName(n3)}의 모서리(${c}) = ${total}입니다.`
      };
    }),

    // 48: E6_61_U2_기본4_01 (U037, U018, U036, U094, U090)
    unit2Item('E6_61_U2_기본4_01', '기본4', '하', (rng) => {
      const nPrism = rng.pick([5, 6]);
      const entries = [
        { svg: C.renderTpl('U037', { sides: 3 }), isCorrect: false, desc: '삼각뿔' },
        { svg: C.renderTpl('U018', {}), isCorrect: false, desc: '원기둥' },
        { svg: C.renderTpl('U036', {}), isCorrect: false, desc: '원뿔' },
        { svg: C.renderTpl('U094', { sides: nPrism }), isCorrect: true, desc: prismName(nPrism) },
        { svg: C.renderTpl('U090', {}), isCorrect: false, desc: '사각뿔대' }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 각기둥을 찾아보세요.`,
        solution: `밑면이 서로 평행하고 합동인 다각형이며 옆면이 직사각형인 각기둥은 ${r.correctLabel}(${r.correctDesc})입니다.`
      };
    }),

    // 49: E6_61_U2_기본4_02
    unit2Item('E6_61_U2_기본4_02', '기본4', '중', (rng) => {
      const wrongs = [
        '밑면의 수와 옆면의 수는 같습니다.',
        '각기둥의 옆면은 모두 삼각형입니다.',
        '각기둥의 밑면은 항상 한 개입니다.'
      ];
      const w = rng.pick(wrongs);
      const mc = C.makeMC(rng, w, [
        '밑면은 두 개입니다.',
        '각기둥의 옆면은 모두 직사각형입니다.',
        '밑면과 옆면은 수직으로 만납니다.',
        '두 밑면은 서로 평행하고 합동입니다.'
      ]);
      return {
        ...mc,
        question: `다음 중 각기둥에 대한 설명으로 잘못된 것은 어느 것입니까?`,
        solution: `각기둥의 밑면은 항상 2개, 옆면은 밑면의 변의 수와 같고(3개 이상) 모두 직사각형이므로 "${w}"는 잘못된 설명입니다.`
      };
    }),

    // 50: E6_61_U2_기본4_03 (U095)
    unit2Item('E6_61_U2_기본4_03', '기본4', '하', (rng) => {
      const svg = C.renderTpl('U054', { sides: 4, prismH: rng.int(82, 98) });
      const qs = [
        { q: '서로 평행하고 합동인 위아래의 두 면을 무엇이라고 하나요?', a: '밑면' },
        { q: '두 밑면과 수직으로 만나는 직사각형 모양의 면을 무엇이라고 하나요?', a: '옆면' }
      ];
      const p = rng.pick(qs);
      return {
        ...C.makeShort(p.a), svg,
        question: `그림의 사각기둥에서 ${p.q}`,
        solution: `각기둥에서 ${p.q.replace('무엇이라고 하나요?', `'${p.a}'이라고 합니다.`)}`
      };
    }),

    // 51: E6_61_U2_기본4_04
    unit2Item('E6_61_U2_기본4_04', '기본4', '중', (rng) => {
      const n = rng.pick([3, 4, 5, 6, 7, 8, 9]);
      const ans = 3 * n + 2 * n;
      return {
        ...C.makeShort(String(ans)),
        question: `${prismName(n)}의 모서리의 수와 꼭짓점의 수의 합은 몇 개인가요? (숫자만 입력)`,
        solution: `모서리 ${3 * n}개 + 꼭짓점 ${2 * n}개 = ${ans}개입니다.`
      };
    }),

    // 52: E6_61_U2_기본4_05 (U096, U097)
    unit2Item('E6_61_U2_기본4_05', '기본4', '상', (rng) => {
      const isTri = rng.int(0, 1) === 1;
      const svg = isTri
        ? C.renderTpl('U097', { stripH: rng.int(62, 78) })
        : C.renderTpl('U096', { stripH: rng.int(62, 78) });
      const ans = isTri ? '삼각기둥' : '사각기둥';
      return {
        ...C.makeShort(ans), svg,
        question: `그림의 전개도를 접으면 어떤 입체도형이 되나요?`,
        solution: `밑면의 모양과 옆면의 개수를 확인하면 ${ans}이 됩니다.`
      };
    }),

    // 53: E6_61_U2_기본4_06 (U098)
    unit2Item('E6_61_U2_기본4_06', '기본4', '중', (rng) => {
      const side = rng.int(2, 6);
      const perim = side * 6;
      const h = rng.int(4, 10);
      const svg = C.renderTpl('U098', { topLabel: `${perim} cm`, rightLabel: `${h} cm` });
      const askSide = rng.int(0, 1) === 1;
      if (askSide) {
        const mc = C.makeMC(rng, `${side} cm`, [
          `${side + 1} cm`, `${side + 2} cm`, `${h} cm`, `${perim} cm`
        ]);
        return {
          ...mc, svg,
          question: `그림은 밑면이 정육각형인 육각기둥의 전개도입니다. 밑면의 한 변의 길이는 몇 cm인가요?`,
          solution: `전개도에서 6개의 옆면 가로의 합이 ${perim} cm이므로 밑면 한 변의 길이는 ${perim} ÷ 6 = ${side} cm입니다.`
        };
      } else {
        const mc = C.makeMC(rng, `${perim} cm`, [
          `${side} cm`, `${side * 3} cm`, `${h * 2} cm`, `${perim + 6} cm`
        ]);
        return {
          ...mc, svg,
          question: `그림은 밑면이 정육각형인 육각기둥의 전개도입니다. 한 밑면의 둘레의 길이는 몇 cm인가요?`,
          solution: `밑면의 둘레는 전개도 옆면 전체 가로 길이와 같으므로 ${perim} cm입니다.`
        };
      }
    }),

    // 54: E6_61_U2_기본4_08 (U037, U099, U092, U100, U101)
    unit2Item('E6_61_U2_기본4_08', '기본4', '중', (rng) => {
      const maxS = rng.pick([6, 7, 8]);
      const entries = [
        { svg: C.renderTpl('U037', { sides: 3 }), isCorrect: false, desc: '삼각뿔(4개)' },
        { svg: C.renderTpl('U092', {}), isCorrect: false, desc: '사각뿔(5개)' },
        { svg: C.renderTpl('U099', { sides: 5 }), isCorrect: false, desc: '오각뿔(6개)' },
        { svg: C.renderTpl('U100', {}), isCorrect: false, desc: '각뿔대(각뿔 아님)' },
        { svg: C.renderTpl('U101', { sides: maxS }), isCorrect: true, desc: `${pyrName(maxS)}(${maxS + 1}개)` }
      ];
      const r = svgMC(rng, entries, 3);
      return {
        type: r.type, choices: r.choices, answer: r.answer, svg: r.svg,
        question: `다음 중 꼭짓점의 수가 가장 많은 각뿔을 찾아보세요.`,
        solution: `각뿔 중 밑면의 변의 수가 가장 많은 ${r.correctLabel}(${r.correctDesc})이(가) 꼭짓점이 가장 많습니다.`
      };
    }),

    // 55: E6_61_U2_기본4_09 (U099, U101)
    unit2Item('E6_61_U2_기본4_09', '기본4', '상', (rng) => {
      const n = rng.pick([4, 5, 6, 7, 8]);
      const svg = C.renderTpl('U101', { sides: n });
      const edges = 2 * n;
      return {
        ...C.makeShort(String(edges)), svg,
        question: `그림의 ${pyrName(n)}의 모서리의 수는 모두 몇 개인가요? (숫자만 입력)`,
        solution: `${pyrName(n)}의 모서리의 수는 ${n} × 2 = ${edges}개입니다.`
      };
    }),

    // 56: E6_61_U2_기본4_10
    unit2Item('E6_61_U2_기본4_10', '기본4', '상', (rng) => {
      const k = rng.pick([4, 5, 6, 7, 8, 9]);
      const verts = 2 * k; // even >= 8
      const pyrN = verts - 1;
      const prismN = k;
      const correct = `${pyrName(pyrN)}, ${prismName(prismN)}`;
      const mc = C.makeMC(rng, correct, [
        `${pyrName(verts)}, ${prismName(prismN)}`,
        `${pyrName(prismN)}, ${prismName(pyrN)}`,
        `${pyrName(prismN)}, ${prismName(prismN + 2)}`,
        `${pyrName(pyrN - 2)}, ${prismName(prismN + 1)}`
      ]);
      return {
        ...mc,
        question: `꼭짓점의 수가 모두 ${verts}개인 각뿔과 각기둥이 있습니다. 각뿔과 각기둥의 이름을 차례대로 바르게 짝지은 것을 찾아보세요.`,
        solution: `꼭짓점이 ${verts}개인 각뿔은 ${pyrName(pyrN)}(${pyrN}+1=${verts}), 각기둥은 ${prismName(prismN)}(${prismN}×2=${verts})입니다.`
      };
    })
  ];

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ITEMS;
  }
  if (global) {
    global.E6_61_UNIT2 = ITEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const C = (typeof require !== 'undefined') ? require('./core.js') : global.E6_CORE;
  const { makeRng, fmtDec, makeMC, makeShort, diff1to9, renderTpl, composeSVGs, josa } = C;

  const UNIT = '3. 소수의 나눗셈';
  const ITEMS = {};

  function reg(id, sheet, origDiff, fn) {
    ITEMS[id] = {
      id,
      unit: UNIT,
      difficulty: diff1to9(sheet, origDiff),
      generate(seed) {
        const rng = makeRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          difficulty: diff1to9(sheet, origDiff),
          type: res.type,
          question: res.question,
          choices: res.choices || null,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  function decDistractors(rng, correct, stepList, dec) {
    const out = [];
    for (const s of stepList) {
      const v = Number((correct + s).toFixed(dec));
      if (v > 0 && fmtDec(v, dec) !== fmtDec(correct, dec)) out.push(fmtDec(v, dec));
    }
    return out;
  }

  // [01] E6_61_U3_기본1_01
  reg('E6_61_U3_기본1_01', '기본1', '하', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7, 8]);
    let q = rng.int(112, 289);
    while (q % 10 === 0) q++;
    const n = q * d;
    const n1 = fmtDec(n / 10, 1), n2 = fmtDec(n / 100, 2);
    const q1 = fmtDec(q / 10, 1), q2 = fmtDec(q / 100, 2);
    const ans = `${q}, ${q1}, ${q2}`;
    const dist = [
      `${q}, ${q2}, ${q1}`,
      `${q + 1}, ${fmtDec((q + 1) / 10, 1)}, ${fmtDec((q + 1) / 100, 2)}`,
      `${q - 1}, ${fmtDec((q - 1) / 10, 1)}, ${fmtDec((q - 1) / 100, 2)}`,
      `${q}, ${fmtDec(q / 100, 2)}, ${fmtDec(q / 1000, 3)}`,
      `${q + 2}, ${fmtDec((q + 2) / 10, 1)}, ${fmtDec((q + 2) / 100, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `자연수의 나눗셈을 이용하여 빈칸 (가), (나), (다)에 알맞은 수를 차례대로 구한 것은 어느 것인가요?\n• ${n} ÷ ${d} = (가)\n• ${n1} ÷ ${d} = (나)\n• ${n2} ÷ ${d} = (다)`,
      solution: `${n} ÷ ${d} = ${q}이므로 나누어지는 수가 1/10배, 1/100배가 되면 몫도 1/10배, 1/100배가 됩니다. 따라서 (가) ${q}, (나) ${q1}, (다) ${q2}입니다.`
    };
  });

  // [02] E6_61_U3_기본1_02
  reg('E6_61_U3_기본1_02', '기본1', '중', (rng) => {
    const item = rng.pick(['쌀', '밀가루', '설탕', '보리']);
    const d = rng.pick([3, 4, 5, 6, 8]);
    let qInt = rng.int(112, 248);
    while (qInt % 10 === 0) qInt++;
    const total = Number(((qInt * d) / 100).toFixed(2));
    const q = Number((qInt / 100).toFixed(2));
    const dist = decDistractors(rng, q, [-0.2, -0.1, 0.1, 0.2, -0.02, 0.04, 0.12], 2).map(v => `${v} kg`);
    const mc = makeMC(rng, `${fmtDec(q, 2)} kg`, dist);
    return {
      ...mc,
      question: `${item} ${fmtDec(total, 2)} kg을 ${d}개의 통에 똑같이 나누어 담으려고 합니다. 통 한 개에 담아야 할 ${josa(item, '은/는')} 몇 kg인가요?`,
      solution: `${fmtDec(total, 2)} ÷ ${d} = ${fmtDec(q, 2)} (kg)입니다.`
    };
  });

  // [03] E6_61_U3_기본1_03 (U102, U103)
  reg('E6_61_U3_기본1_03', '기본1', '하', (rng) => {
    const d = rng.pick([3, 4, 6, 7, 8, 9]);
    let q = rng.int(123, 347);
    while (q % 10 === 0) q++;
    const n = q * d;
    const svg1 = renderTpl('U102', { boxes: [{ val: String(n) }, { blank: true }], ops: [`÷ ${d}`] });
    const svg2 = renderTpl('U103', { boxes: [{ val: fmtDec(n / 100, 2) }, { blank: true }], ops: [`÷ ${d}`] });
    const svg = composeSVGs([
      { label: '(1)', svg: svg1 },
      { label: '(2)', svg: svg2 }
    ], { cols: 2, cellW: 220, cellH: 100 });
    const ans = `(1) ${q}, (2) ${fmtDec(q / 100, 2)}`;
    const dist = [
      `(1) ${q}, (2) ${fmtDec(q / 10, 1)}`,
      `(1) ${q + 1}, (2) ${fmtDec((q + 1) / 100, 2)}`,
      `(1) ${q - 1}, (2) ${fmtDec((q - 1) / 100, 2)}`,
      `(1) ${q}, (2) ${fmtDec(q / 1000, 3)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 빈칸 (1)과 (2)에 알맞은 수를 차례대로 짝지은 것은 어느 것인가요?`,
      solution: `(1) ${n} ÷ ${d} = ${q}\n(2) ${fmtDec(n / 100, 2)} ÷ ${d} = ${fmtDec(q / 100, 2)}`
    };
  });

  // [04] E6_61_U3_기본1_04
  reg('E6_61_U3_기본1_04', '기본1', '하', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7, 8]);
    let q = rng.int(213, 947);
    while (q % 10 === 0) q++;
    const n = q * d;
    const ans = fmtDec(q / 100, 2);
    return {
      ...makeShort(ans),
      question: `분수의 나눗셈을 이용하여 계산할 때, 빈칸 (다)에 알맞은 소수를 쓰세요.\n${fmtDec(n / 100, 2)} ÷ ${d} = (가)/100 ÷ ${d} = ((가) ÷ ${d})/100 = (나)/100 = (다)`,
      solution: `${fmtDec(n / 100, 2)} ÷ ${d} = ${n}/100 ÷ ${d} = (${n} ÷ ${d})/100 = ${q}/100 = ${ans}`
    };
  });

  // [05] E6_61_U3_기본1_05
  reg('E6_61_U3_기본1_05', '기본1', '상', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7, 8]);
    let q = rng.int(112, 329);
    while (q % 10 === 0) q++;
    const n = q * d;
    const ratio = rng.pick([10, 100]);
    const aStr = ratio === 10 ? fmtDec(n / 10, 1) : String(n);
    const bStr = fmtDec(n / 100, 2);
    return {
      ...makeShort(String(ratio)),
      question: `다음 두 나눗셈의 몫을 각각 ㉠, ㉡이라 할 때, ㉠은 ㉡의 몇 배인가요? (숫자만 쓰세요.)\n• ${aStr} ÷ ${d} = ㉠\n• ${bStr} ÷ ${d} = ㉡`,
      solution: `나누는 수가 ${d}로 같고, 나누어지는 수 ${aStr}는 ${bStr}의 ${ratio}배이므로 몫 ㉠도 ㉡의 ${ratio}배입니다.`
    };
  });

  // [06] E6_61_U3_기본1_06
  reg('E6_61_U3_기본1_06', '기본1', '하', (rng) => {
    const d1 = rng.pick([3, 4, 6, 7]);
    const d2 = rng.pick([5, 6, 7, 8]);
    let q1 = rng.int(312, 948); while (q1 % 10 === 0) q1++;
    let q2 = rng.int(113, 389); while (q2 % 10 === 0) q2++;
    const n1 = fmtDec((q1 * d1) / 100, 2);
    const n2 = fmtDec((q2 * d2) / 100, 2);
    const a1 = fmtDec(q1 / 100, 2), a2 = fmtDec(q2 / 100, 2);
    const ans = `(1) ${a1}, (2) ${a2}`;
    const dist = [
      `(1) ${fmtDec((q1 + 10) / 100, 2)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec((q2 + 10) / 100, 2)}`,
      `(1) ${fmtDec((q1 - 10) / 100, 2)}, (2) ${fmtDec((q2 + 2) / 100, 2)}`,
      `(1) ${fmtDec((q1 + 2) / 100, 2)}, (2) ${fmtDec((q2 - 10) / 100, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 나눗셈을 바르게 계산한 것은 어느 것인가요?\n(1) ${n1} ÷ ${d1}\n(2) ${n2} ÷ ${d2}`,
      solution: `(1) ${n1} ÷ ${d1} = ${a1}\n(2) ${n2} ÷ ${d2} = ${a2}`
    };
  });

  // [07] E6_61_U3_기본1_07 (U104/U105 4 cards)
  reg('E6_61_U3_기본1_07', '기본1', '상', (rng) => {
    // Valid 4 distinct digits a < b < c < d where ((100a+10b+c)*10) % d === 0
    const tuples = [
      [1, 2, 3, 4], [1, 2, 4, 5], [1, 2, 6, 8], [1, 3, 5, 6],
      [1, 3, 6, 8], [1, 4, 5, 8], [2, 3, 4, 5], [2, 3, 4, 6],
      [2, 3, 4, 9], [2, 4, 6, 8], [3, 4, 5, 6], [3, 5, 6, 8]
    ];
    const [a, b, c, d] = rng.pick(tuples);
    const cards = rng.shuffle([a, b, c, d]);
    const colors = ['#2e8b2e', '#2563eb', '#d97706', '#9333ea'];
    const svg = composeSVGs(
      cards.map((num, idx) => ({
        label: '',
        svg: renderTpl('U104', { num, w: 68, h: 84, stroke: colors[idx] })
      })),
      { cols: 4, cellW: 92, cellH: 102, labelH: 6 }
    );
    const dividend = Number((a * 10 + b + c / 10).toFixed(1));
    const q = Number((dividend / d).toFixed(3));
    const qStr = fmtDec(q, 3);
    const dist = decDistractors(rng, q, [-0.5, -0.2, 0.2, 0.5, 0.1, -0.1, 1], 2);
    const mc = makeMC(rng, qStr, dist);
    return {
      ...mc,
      svg,
      question: `주어진 4장의 숫자 카드 중 3장을 골라 만들 수 있는 가장 작은 소수 한 자리 수를 남은 숫자 카드의 수로 나누었을 때의 몫은 얼마인가요?`,
      solution: `4장의 숫자 카드 ${cards.join(', ')} 중 3장으로 만들 수 있는 가장 작은 소수 한 자리 수는 ${fmtDec(dividend, 1)}이고, 남은 카드는 ${d}입니다.\n따라서 ${fmtDec(dividend, 1)} ÷ ${d} = ${qStr}입니다.`
    };
  });

  // [08] E6_61_U3_기본1_08
  reg('E6_61_U3_기본1_08', '기본1', '중', (rng) => {
    const divs = rng.shuffle([4, 5, 6, 7, 8]);
    const qs = rng.shuffle([28, 34, 41, 47, 56]); // /100
    const maxQ = Math.max(...qs);
    const exprs = divs.map((d, i) => ({
      text: `${fmtDec((qs[i] * d) / 100, 2)} ÷ ${d}`,
      q: qs[i] / 100
    }));
    const best = exprs.find(e => Math.round(e.q * 100) === maxQ);
    const mc = makeMC(rng, best.text, exprs.filter(e => e !== best).map(e => e.text));
    return {
      ...mc,
      question: `다음 중 계산한 결과가 가장 큰 식은 어느 것인가요?`,
      solution: exprs.map(e => `${e.text} = ${fmtDec(e.q, 2)}`).join(', ') + `\n따라서 가장 큰 식은 ${best.text}입니다.`
    };
  });

  // [09] E6_61_U3_기본1_09
  reg('E6_61_U3_기본1_09', '기본1', '중', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7, 8]);
    const qInt = rng.int(23, 89);
    const n = Number(((qInt * d) / 100).toFixed(2));
    const wrong = fmtDec(qInt / 10, 1);
    const correct = fmtDec(qInt / 100, 2);
    return {
      ...makeShort(correct),
      question: `민수가 ${fmtDec(n, 2)} ÷ ${d}의 몫을 잘못 계산하여 ${wrong}으로 구했습니다. 바르게 계산한 몫을 소수로 쓰세요.`,
      solution: `나누어지는 수 ${fmtDec(n, 2)}이 나누는 수 ${d}보다 작으므로 몫은 1보다 작아야 합니다.\n${fmtDec(n, 2)} ÷ ${d} = ${correct}입니다.`
    };
  });

  // [10] E6_61_U3_기본1_10
  reg('E6_61_U3_기본1_10', '기본1', '중', (rng) => {
    const qInt = rng.pick([45, 55, 65, 75, 85, 95, 35]); // /100 -> perimeter = 4*q has 1 decimal place!
    const perim = Number(((qInt * 4) / 100).toFixed(1));
    const q = qInt / 100;
    const dist = decDistractors(rng, q, [-0.15, -0.05, 0.05, 0.15, 0.2], 2).map(v => `${v} m`);
    const mc = makeMC(rng, `${fmtDec(q, 2)} m`, dist);
    return {
      ...mc,
      question: `정사각형의 네 변의 길이의 합이 ${fmtDec(perim, 1)} m일 때, 한 변의 길이는 몇 m인가요?`,
      solution: `정사각형은 네 변의 길이가 모두 같으므로 한 변의 길이는 ${fmtDec(perim, 1)} ÷ 4 = ${fmtDec(q, 2)} (m)입니다.`
    };
  });

  // [11] E6_61_U3_기본1_11
  reg('E6_61_U3_기본1_11', '기본1', '하', (rng) => {
    const mode = rng.pick(['=', '>', '<']);
    const q1Int = rng.pick([125, 135, 145, 165, 175, 185]);
    const q2Int = mode === '=' ? q1Int : (mode === '>' ? q1Int - 10 : q1Int + 10);
    const d1 = 4, d2 = 6;
    const n1 = Number(((q1Int * d1) / 100).toFixed(1));
    const n2 = Number(((q2Int * d2) / 100).toFixed(1));
    return {
      ...makeShort(mode),
      question: `두 나눗셈의 몫의 크기를 비교하여 ◯ 안에 알맞은 부등호(>, =, < 중 하나)를 쓰세요.\n${fmtDec(n1, 1)} ÷ ${d1}  ◯  ${fmtDec(n2, 1)} ÷ ${d2}`,
      solution: `${fmtDec(n1, 1)} ÷ ${d1} = ${fmtDec(q1Int / 100, 2)}, ${fmtDec(n2, 1)} ÷ ${d2} = ${fmtDec(q2Int / 100, 2)}이므로 알맞은 기호는 ${mode}입니다.`
    };
  });

  // [12] E6_61_U3_기본1_12 (QR single-answer MC)
  reg('E6_61_U3_기본1_12', '기본1', '중', (rng) => {
    const specs = [
      { n: 8.7, d: 6, q: 1.45, w: 1.42 },
      { n: 4.4, d: 8, q: 0.55, w: 0.5 },
      { n: 6.3, d: 5, q: 1.26, w: 1.32 },
      { n: 4.9, d: 5, q: 0.98, w: 0.94 },
      { n: 5.8, d: 5, q: 1.16, w: 1.18 },
      { n: 7.4, d: 4, q: 1.85, w: 1.8 },
      { n: 3.9, d: 6, q: 0.65, w: 0.62 }
    ];
    const picked = rng.pickN(specs, 5);
    const correctIdx = rng.int(0, 4);
    const correctStr = `${picked[correctIdx].n} ÷ ${picked[correctIdx].d} = ${picked[correctIdx].q}`;
    const dist = picked.filter((_, i) => i !== correctIdx).map(s => `${s.n} ÷ ${s.d} = ${s.w}`);
    const mc = makeMC(rng, correctStr, dist);
    return {
      ...mc,
      question: `다음 중 바르게 계산한 식은 어느 것인가요?`,
      solution: `바르게 계산한 식은 ${correctStr}입니다.`
    };
  });

  // [13] E6_61_U3_기본1_13
  reg('E6_61_U3_기본1_13', '기본1', '하', (rng) => {
    const d1 = rng.pick([3, 4, 5, 6]);
    const d2 = rng.pick([4, 5, 6, 7, 8]);
    const a1 = rng.int(1, 3), c1 = rng.int(2, 9);
    const a2 = rng.int(1, 3), c2 = rng.int(2, 9);
    const q1 = Number((a1 + c1 / 100).toFixed(2));
    const q2 = Number((a2 + c2 / 100).toFixed(2));
    const n1 = fmtDec(q1 * d1, 2), n2 = fmtDec(q2 * d2, 2);
    const ans = `(1) ${fmtDec(q1, 2)}, (2) ${fmtDec(q2, 2)}`;
    const dist = [
      `(1) ${fmtDec(a1 + c1 / 10, 1)}, (2) ${fmtDec(q2, 2)}`,
      `(1) ${fmtDec(q1, 2)}, (2) ${fmtDec(a2 + c2 / 10, 1)}`,
      `(1) ${fmtDec(a1 + c1 / 10, 1)}, (2) ${fmtDec(a2 + c2 / 10, 1)}`,
      `(1) ${fmtDec(q1 + 0.01, 2)}, (2) ${fmtDec(q2 + 0.01, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 나눗셈을 바르게 계산한 것은 어느 것인가요?\n(1) ${n1} ÷ ${d1}\n(2) ${n2} ÷ ${d2}`,
      solution: `몫의 소수 첫째 자리에 0을 쓰는 것에 주의하여 계산하면 (1) ${n1} ÷ ${d1} = ${fmtDec(q1, 2)}, (2) ${n2} ÷ ${d2} = ${fmtDec(q2, 2)}입니다.`
    };
  });

  // [14] E6_61_U3_기본1_14
  reg('E6_61_U3_기본1_14', '기본1', '중', (rng) => {
    const h = rng.pick([4, 5, 6, 7, 8]);
    const wInt = rng.int(4, 9), wCen = rng.int(2, 9);
    const w = Number((wInt + wCen / 100).toFixed(2));
    const area = Number((w * h).toFixed(2));
    const dist = [
      `${fmtDec(wInt + wCen / 10, 1)} m`,
      `${fmtDec(w - 1, 2)} m`,
      `${fmtDec(w + 0.4, 2)} m`,
      `${fmtDec(w - 2, 2)} m`
    ];
    const mc = makeMC(rng, `${fmtDec(w, 2)} m`, dist);
    return {
      ...mc,
      question: `넓이가 ${fmtDec(area, 2)} m²인 직사각형의 세로가 ${h} m일 때, 가로는 몇 m인가요?`,
      solution: `(가로) = (넓이) ÷ (세로) = ${fmtDec(area, 2)} ÷ ${h} = ${fmtDec(w, 2)} (m)입니다.`
    };
  });

  // [15] E6_61_U3_기본1_15
  reg('E6_61_U3_기본1_15', '기본1', '상', (rng) => {
    const mult = rng.pick([12, 14, 15, 16, 18]);
    const a = rng.int(1, 4), c = rng.int(2, 9);
    const q = Number((a + c / 100).toFixed(2));
    const prod = Number((q * mult).toFixed(2));
    const dist = [
      fmtDec(a + c / 10, 1),
      fmtDec(q + 0.01, 2),
      fmtDec(q - 0.01, 2),
      fmtDec(q + 0.5, 2)
    ];
    const mc = makeMC(rng, fmtDec(q, 2), dist);
    return {
      ...mc,
      question: `어떤 소수에 ${mult}를 곱했더니 ${fmtDec(prod, 2)}가 되었습니다. 어떤 소수는 얼마인가요?`,
      solution: `(어떤 소수) = ${fmtDec(prod, 2)} ÷ ${mult} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [16] E6_61_U3_기본1_16
  reg('E6_61_U3_기본1_16', '기본1', '중', (rng) => {
    const pairs = [
      [21, 6, 3.5], [10, 4, 2.5], [9, 6, 1.5], [21, 10, 2.1],
      [14, 4, 3.5], [15, 6, 2.5], [18, 8, 2.25], [27, 6, 4.5]
    ];
    const [p1, p2] = rng.pickN(pairs, 2);
    const ans = `(가) ${p1[2]}, (나) ${p2[2]}`;
    const dist = [
      `(가) ${fmtDec(p1[2] + 0.5, 2)}, (나) ${p2[2]}`,
      `(가) ${p1[2]}, (나) ${fmtDec(p2[2] + 0.5, 2)}`,
      `(가) ${fmtDec(p1[2] - 0.5, 2)}, (나) ${fmtDec(p2[2] + 0.2, 2)}`,
      `(가) ${p2[2]}, (나) ${p1[2]}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 나눗셈의 몫을 소수로 나타낼 때, (가)와 (나)에 알맞은 수를 차례대로 짝지은 것은 어느 것인가요?\n• (가) ${p1[0]} ÷ ${p1[1]}\n• (나) ${p2[0]} ÷ ${p2[1]}`,
      solution: `${p1[0]} ÷ ${p1[1]} = ${p1[2]}, ${p2[0]} ÷ ${p2[1]} = ${p2[2]}입니다.`
    };
  });

  // [17] E6_61_U3_기본1_17
  reg('E6_61_U3_기본1_17', '기본1', '중', (rng) => {
    const cases = [
      [15, 20, '0.75'], [9, 20, '0.45'], [13, 20, '0.65'], [17, 20, '0.85'],
      [7, 20, '0.35'], [3, 4, '0.75'], [7, 25, '0.28'], [9, 25, '0.36'], [11, 25, '0.44']
    ];
    const [a, b, ans] = rng.pick(cases);
    return {
      ...makeShort(ans),
      question: `${a} ÷ ${b}를 분수의 나눗셈으로 바꾸어 계산하고 몫을 소수로 나타내세요.`,
      solution: `${a} ÷ ${b} = ${a}/${b} = ${(a * (100 / b))}/100 = ${ans}입니다.`
    };
  });

  // [18] E6_61_U3_기본1_18
  reg('E6_61_U3_기본1_18', '기본1', '상', (rng) => {
    const pool = [
      { a: 123, b: 15, q: 8.2 }, { a: 120, b: 16, q: 7.5 },
      { a: 91, b: 14, q: 6.5 }, { a: 119, b: 14, q: 8.5 },
      { a: 153, b: 18, q: 8.55 }, { a: 108, b: 15, q: 7.2 },
      { a: 84, b: 15, q: 5.6 }, { a: 117, b: 15, q: 7.8 }
    ];
    // Recompute exact q
    const exactPool = [
      { a: 123, b: 15, q: 8.2 }, { a: 120, b: 16, q: 7.5 },
      { a: 91, b: 14, q: 6.5 }, { a: 119, b: 14, q: 8.5 },
      { a: 108, b: 15, q: 7.2 }, { a: 84, b: 15, q: 5.6 },
      { a: 117, b: 15, q: 7.8 }, { a: 132, b: 16, q: 8.25 }
    ];
    const picked = rng.pickN(exactPool, 5);
    const minItem = picked.reduce((m, x) => x.q < m.q ? x : m, picked[0]);
    const mc = makeMC(rng, `${minItem.a} ÷ ${minItem.b}`, picked.filter(x => x !== minItem).map(x => `${x.a} ÷ ${x.b}`));
    return {
      ...mc,
      question: `다음 중 몫이 가장 작은 식은 어느 것인가요?`,
      solution: picked.map(x => `${x.a} ÷ ${x.b} = ${x.q}`).join(', ') + `\n따라서 몫이 가장 작은 식은 ${minItem.a} ÷ ${minItem.b}입니다.`
    };
  });

  // [19] E6_61_U3_기본1_19 (QR single-answer MC)
  reg('E6_61_U3_기본1_19', '기본1', '중', (rng) => {
    const lt1 = rng.pick(['3.52 ÷ 4', '6.48 ÷ 9', '2.88 ÷ 6', '4.35 ÷ 5', '5.76 ÷ 8']);
    const gt1 = rng.pickN(['4.89 ÷ 3', '9.76 ÷ 8', '2.86 ÷ 2', '7.35 ÷ 5', '8.64 ÷ 6', '5.72 ÷ 4'], 4);
    const mc = makeMC(rng, lt1, gt1);
    return {
      ...mc,
      question: `몫을 어림하여 몫이 1보다 작은 나눗셈을 찾으세요.`,
      solution: `나누어지는 수가 나누는 수보다 작으면 몫이 1보다 작습니다. 따라서 ${lt1}의 몫이 1보다 작습니다.`
    };
  });

  // [20] E6_61_U3_기본1_20
  reg('E6_61_U3_기본1_20', '기본1', '중', (rng) => {
    const d = rng.pick([4, 5, 8]);
    const qBase = rng.pick([264, 324, 412, 248, 376]); // exact when * d / 10 -> 1 or 2 dec
    const n = Number(((qBase * d) / 10).toFixed(2));
    const targetShift = rng.pick([1, 2]);
    const divStr = targetShift === 1 ? fmtDec(n / 10, 3) : fmtDec(n / 100, 4);
    const ans = targetShift === 1 ? fmtDec(qBase / 100, 2) : fmtDec(qBase / 1000, 3);
    const dist = [
      fmtDec(qBase / 10, 1),
      String(qBase),
      targetShift === 1 ? fmtDec(qBase / 1000, 3) : fmtDec(qBase / 100, 2),
      fmtDec(qBase / 10000, 4)
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `${n} ÷ ${d} = ${fmtDec(qBase / 10, 1)}임을 이용하여 어림셈할 때, ${divStr} ÷ ${d}의 몫은 얼마인가요?`,
      solution: `${divStr} ÷ ${d}의 몫을 어림하여 소수점의 위치를 정하면 ${ans}입니다.`
    };
  });

  // [21] E6_61_U3_기본2_01
  reg('E6_61_U3_기본2_01', '기본2', '하', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7]);
    let q = rng.int(112, 248); while (q % 10 === 0) q++;
    const n = q * d;
    const ans = `${q}, ${fmtDec(q / 10, 1)}, ${fmtDec(q / 100, 2)}`;
    const dist = [
      `${q}, ${fmtDec(q / 100, 2)}, ${fmtDec(q / 10, 1)}`,
      `${q + 1}, ${fmtDec((q + 1) / 10, 1)}, ${fmtDec((q + 1) / 100, 2)}`,
      `${q - 1}, ${fmtDec((q - 1) / 10, 1)}, ${fmtDec((q - 1) / 100, 2)}`,
      `${q}, ${fmtDec(q / 10, 1)}, ${fmtDec(q / 1000, 3)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 세 나눗셈의 몫을 차례대로 바르게 구한 것은 어느 것인가요?\n(1) ${n} ÷ ${d}   (2) ${fmtDec(n / 10, 1)} ÷ ${d}   (3) ${fmtDec(n / 100, 2)} ÷ ${d}`,
      solution: `(1) ${q}, (2) ${fmtDec(q / 10, 1)}, (3) ${fmtDec(q / 100, 2)}입니다.`
    };
  });

  // [22] E6_61_U3_기본2_02
  reg('E6_61_U3_기본2_02', '기본2', '중', (rng) => {
    const d = rng.pick([4, 5, 6, 8]);
    let q = rng.int(32, 89); while (q % 10 === 0) q++;
    const cm = q * d;
    const mStr = fmtDec(cm / 100, 2);
    const ansQ = q / 100;
    const dist = [
      `${fmtDec(q / 10, 1)} m`,
      `${fmtDec(ansQ + 0.1, 2)} m`,
      `${fmtDec(ansQ - 0.1, 2)} m`,
      `${fmtDec(ansQ + 0.02, 2)} m`
    ];
    const mc = makeMC(rng, `${fmtDec(ansQ, 2)} m`, dist);
    return {
      ...mc,
      question: `지연이는 상자 ${d}개를 포장하기 위해 리본 ${cm} cm를 ${d}개로 똑같이 나누었습니다. 소진이도 같은 방법으로 리본 ${mStr} m를 사용하여 상자 ${d}개를 포장하려 할 때, 한 개에 사용되는 리본은 몇 m인가요?`,
      solution: `${cm} ÷ ${d} = ${q}이므로 ${mStr} ÷ ${d} = ${fmtDec(ansQ, 2)} (m)입니다.`
    };
  });

  // [23] E6_61_U3_기본2_03
  reg('E6_61_U3_기본2_03', '기본2', '중', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7]);
    let q = rng.int(115, 295); while (q % 10 === 0) q++;
    const n = q * d;
    const ratio = rng.pick([100, 10]);
    const bVal = ratio === 100 ? fmtDec(n / 100, 2) : fmtDec(n / 10, 1);
    return {
      ...makeShort(String(ratio)),
      question: `㉠은 ㉡의 몇 배인가요? (숫자만 쓰세요.)\n• ㉠ ${n} ÷ ${d}\n• ㉡ ${bVal} ÷ ${d}`,
      solution: `나누는 수가 같고 나누어지는 수가 ${ratio}배이므로 ㉠은 ㉡의 ${ratio}배입니다.`
    };
  });

  // [24] E6_61_U3_기본2_04 (U106)
  reg('E6_61_U3_기본2_04', '기본2', '하', (rng) => {
    const d1 = rng.pick([4, 6, 8]);
    const d2 = rng.pick([2, 3, 4]);
    let q2 = rng.int(112, 289); while (q2 % 10 === 0) q2++;
    const q1 = q2 * d2;
    const n = q1 * d1;
    const svg = renderTpl('U106', {
      boxes: [{ val: fmtDec(n / 100, 2) }, { blank: true }, { blank: true }],
      ops: [`÷ ${d1}`, `÷ ${d2}`]
    });
    const a1 = fmtDec(q1 / 100, 2), a2 = fmtDec(q2 / 100, 2);
    const ans = `${a1}, ${a2}`;
    const dist = [
      `${fmtDec((q1 + 10) / 100, 2)}, ${a2}`,
      `${a1}, ${fmtDec((q2 + 10) / 100, 2)}`,
      `${fmtDec(q1 / 10, 1)}, ${fmtDec(q2 / 10, 1)}`,
      `${a1}, ${fmtDec((q2 - 10) / 100, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 두 빈칸에 알맞은 수를 왼쪽부터 차례대로 구한 것은 어느 것인가요?`,
      solution: `${fmtDec(n / 100, 2)} ÷ ${d1} = ${a1}, ${a1} ÷ ${d2} = ${a2}입니다.`
    };
  });

  // [25] E6_61_U3_기본2_05
  reg('E6_61_U3_기본2_05', '기본2', '중', (rng) => {
    const divs = rng.shuffle([4, 5, 6, 7, 8]);
    const qs = rng.shuffle([473, 497, 525, 653, 838]); // /100
    const exprs = divs.map((d, i) => ({
      text: `${fmtDec((qs[i] * d) / 100, 2)} ÷ ${d}`,
      q: qs[i] / 100
    }));
    const minE = exprs.reduce((m, x) => x.q < m.q ? x : m, exprs[0]);
    const mc = makeMC(rng, minE.text, exprs.filter(x => x !== minE).map(x => x.text));
    return {
      ...mc,
      question: `다음 중 계산 결과가 가장 작은 식은 어느 것인가요?`,
      solution: exprs.map(e => `${e.text} = ${fmtDec(e.q, 2)}`).join(', ') + `\n따라서 가장 작은 식은 ${minE.text}입니다.`
    };
  });

  // [26] E6_61_U3_기본2_06 (U107)
  reg('E6_61_U3_기본2_06', '기본2', '상', (rng) => {
    const base = rng.pick([4, 5, 6, 8]);
    const h1 = rng.pick([2, 3, 4, 5]);
    const ratio = rng.pick([1.65, 1.75, 1.85, 2.08, 2.15, 2.25, 2.35]);
    const h2 = Number((h1 * ratio).toFixed(2));
    const t2PxH = Math.min(144, Math.max(96, Math.round(64 * ratio)));
    const svg = renderTpl('U107', {
      t1Base: `${base} cm`, t1H: `${h1} cm`, t1PxH: 64,
      t2Base: `${base} cm`, t2H: `${fmtDec(h2, 2)} cm`, t2PxH, baseW: 72
    });
    return {
      ...makeShort(fmtDec(ratio, 2)),
      svg,
      question: `그림에서 오른쪽 삼각형(나)의 넓이는 왼쪽 삼각형(가)의 넓이의 몇 배인가요? (숫자만 쓰세요.)`,
      solution: `두 삼각형의 밑변의 길이가 ${base} cm로 같으므로 넓이의 비는 높이의 비와 같습니다.\n${fmtDec(h2, 2)} ÷ ${h1} = ${fmtDec(ratio, 2)}(배)입니다.`
    };
  });

  // [27] E6_61_U3_기본2_07
  reg('E6_61_U3_기본2_07', '기본2', '하', (rng) => {
    const d = rng.pick([4, 5, 6, 8]);
    const qInt = rng.pick([45, 55, 65, 75, 85, 62, 74, 84]);
    const n = Number(((qInt * d) / 100).toFixed(2));
    const q = qInt / 100;
    const dist = [
      fmtDec(q * 10, 1),
      fmtDec(q + 0.02, 2),
      fmtDec(q + 0.1, 2),
      fmtDec(q * 10 + 0.2, 1)
    ];
    const mc = makeMC(rng, fmtDec(q, 2), dist);
    return {
      ...mc,
      question: `주어진 두 수 중에서 작은 수를 큰 수로 나눈 몫은 얼마인가요?\n[ ${fmtDec(n, 2)},   ${d} ]`,
      solution: `${fmtDec(n, 2)} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [28] E6_61_U3_기본2_08 (U109)
  reg('E6_61_U3_기본2_08', '기본2', '중', (rng) => {
    const parts = rng.pick([4, 5, 6, 8]);
    const qInt = rng.int(32, 89);
    const area = Number(((qInt * parts) / 100).toFixed(2));
    const q = qInt / 100;
    const shadedIdx = [rng.int(0, parts - 1)];
    const svg = renderTpl('U109', { parts, shadedIdx, startDeg: 0, r: 72, fill: '#94a3b8' });
    const dist = decDistractors(rng, q, [-0.04, 0.02, 0.04, 1, 1.02], 2).map(v => `${v} m²`);
    const mc = makeMC(rng, `${fmtDec(q, 2)} m²`, dist);
    return {
      ...mc,
      svg,
      question: `넓이가 ${fmtDec(area, 2)} m²인 원을 똑같이 ${parts}등분 하고 그중 한 칸에 색을 칠했습니다. 색칠한 부분의 넓이는 몇 m²인가요?`,
      solution: `${fmtDec(area, 2)} ÷ ${parts} = ${fmtDec(q, 2)} (m²)입니다.`
    };
  });

  // [29] E6_61_U3_기본2_09 (QR single-answer MC)
  reg('E6_61_U3_기본2_09', '기본2', '중', (rng) => {
    const lt1 = rng.pick(['2.88 ÷ 6', '6.48 ÷ 8', '3.15 ÷ 5', '4.32 ÷ 9', '3.92 ÷ 7']);
    const gt1 = rng.pickN(['5.73 ÷ 3', '8.52 ÷ 4', '9.75 ÷ 5', '7.38 ÷ 6', '6.44 ÷ 4', '9.24 ÷ 7'], 4);
    const mc = makeMC(rng, lt1, gt1);
    return {
      ...mc,
      question: `다음 중 몫이 1보다 작은 나눗셈식은 어느 것인가요?`,
      solution: `나누어지는 수가 나누는 수보다 작은 식은 ${lt1}이므로 몫이 1보다 작습니다.`
    };
  });

  // [30] E6_61_U3_기본2_10
  reg('E6_61_U3_기본2_10', '기본2', '하', (rng) => {
    const q1 = rng.pick([3.45, 4.45, 2.75, 5.25, 3.85]);
    const d1 = 4;
    const n1 = Number((q1 * d1).toFixed(1));
    const q2 = rng.pick([1.355, 1.225, 1.475, 1.625, 1.125]);
    const d2 = 6;
    const n2 = Number((q2 * d2).toFixed(2));
    const ans = `(1) ${q1}, (2) ${q2}`;
    const dist = [
      `(1) ${fmtDec(q1 + 0.1, 2)}, (2) ${q2}`,
      `(1) ${q1}, (2) ${fmtDec(q2 + 0.01, 3)}`,
      `(1) ${fmtDec(q1 - 0.1, 2)}, (2) ${fmtDec(q2 - 0.01, 3)}`,
      `(1) ${fmtDec(q1 + 0.05, 2)}, (2) ${fmtDec(q2 + 0.05, 3)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `소수점 아래 0을 내려 계산할 때, 바르게 계산한 것은 어느 것인가요?\n(1) ${fmtDec(n1, 1)} ÷ ${d1}\n(2) ${fmtDec(n2, 2)} ÷ ${d2}`,
      solution: `(1) ${fmtDec(n1, 1)} ÷ ${d1} = ${q1}\n(2) ${fmtDec(n2, 2)} ÷ ${d2} = ${q2}`
    };
  });

  // [31] E6_61_U3_기본2_11 (UNIQUE Strategy B: U110 tokenBoxes)
  reg('E6_61_U3_기본2_11', '기본2', '상', (rng) => {
    const n1 = rng.pick([4, 5, 6]);
    const n2 = rng.pick([5, 6, 8]);
    const avgPool = [1.25, 1.35, 1.45, 1.55, 1.65, 1.75, 1.85];
    const [a1, a2] = rng.pickN(avgPool, 2);
    const w1 = Number((a1 * n1).toFixed(2));
    const w2 = Number((a2 * n2).toFixed(2));
    const heavier = a1 > a2 ? '가' : '나';
    const svg = renderTpl('U110', {
      boxes: [
        { name: '상자 가', count: n1, color: '#ef4444', weightLabel: `${fmtDec(w1, 2)} kg` },
        { name: '상자 나', count: n2, color: '#22c55e', weightLabel: `${fmtDec(w2, 2)} kg` }
      ]
    });
    return {
      ...makeShort(heavier),
      svg,
      question: `상자 가와 상자 나에 구슬이 그림과 같이 들어 있습니다. 구슬 한 개의 평균 무게가 더 무거운 상자는 어느 것인가요? (가 또는 나로 쓰세요.)`,
      solution: `상자 가의 구슬 1개 평균 무게: ${fmtDec(w1, 2)} ÷ ${n1} = ${fmtDec(a1, 2)} kg\n상자 나의 구슬 1개 평균 무게: ${fmtDec(w2, 2)} ÷ ${n2} = ${fmtDec(a2, 2)} kg\n따라서 더 무거운 쪽은 상자 ${heavier}입니다.`
    };
  });

  // [32] E6_61_U3_기본2_12
  reg('E6_61_U3_기본2_12', '기본2', '중', (rng) => {
    const d = rng.pick([4, 5, 8]);
    const q = rng.pick([1.15, 1.25, 1.35, 1.45, 1.65, 1.75, 1.85]);
    const prod = Number((q * d).toFixed(2));
    const dist = decDistractors(rng, q, [-0.1, 0.35, 0.39, 1.09, -0.05], 2);
    const mc = makeMC(rng, fmtDec(q, 2), dist);
    return {
      ...mc,
      question: `□ 안에 알맞은 수는 얼마인가요?\n□ × ${d} = ${fmtDec(prod, 2)}`,
      solution: `□ = ${fmtDec(prod, 2)} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [33] E6_61_U3_기본2_13
  reg('E6_61_U3_기본2_13', '기본2', '하', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7, 8]);
    const a = rng.int(1, 3), c = rng.int(2, 9);
    const q = Number((a + c / 100).toFixed(2));
    const n = Number((q * d).toFixed(2));
    return {
      ...makeShort(fmtDec(q, 2)),
      question: `세로셈으로 ${fmtDec(n, 2)} ÷ ${d}를 계산할 때, 몫의 소수 첫째 자리에 0을 넣어 바르게 구한 몫을 쓰세요.`,
      solution: `${fmtDec(n, 2)} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [34] E6_61_U3_기본2_14
  reg('E6_61_U3_기본2_14', '기본2', '중', (rng) => {
    const good = [
      { n: 6.24, d: 6, q: 1.04 }, { n: 5.35, d: 5, q: 1.07 },
      { n: 4.16, d: 4, q: 1.04 }, { n: 7.35, d: 7, q: 1.05 },
      { n: 8.24, d: 8, q: 1.03 }, { n: 9.27, d: 9, q: 1.03 }
    ];
    const bad = [
      { n: 8.2, d: 4, w: 2.1, r: 2.05 }, { n: 6.18, d: 6, w: 1.3, r: 1.03 },
      { n: 4.28, d: 4, w: 1.7, r: 1.07 }, { n: 9.36, d: 9, w: 1.4, r: 1.04 }
    ];
    const g4 = rng.pickN(good, 4);
    const b1 = rng.pick(bad);
    const correctStr = `${b1.n} ÷ ${b1.d} = ${b1.w}`;
    const mc = makeMC(rng, correctStr, g4.map(x => `${x.n} ÷ ${x.d} = ${x.q}`));
    return {
      ...mc,
      question: `다음 중 계산이 바르지 못한 식을 찾으세요.`,
      solution: `${b1.n} ÷ ${b1.d} = ${b1.r}이므로 ${correctStr}는 바르지 못합니다.`
    };
  });

  // [35] E6_61_U3_기본2_15
  reg('E6_61_U3_기본2_15', '기본2', '중', (rng) => {
    const a = rng.int(2, 6), c = rng.int(2, 9);
    const side = Number((a + c / 100).toFixed(2));
    const perim = Number((side * 3).toFixed(2));
    return {
      ...makeShort(fmtDec(side, 2)),
      question: `둘레가 ${fmtDec(perim, 2)} cm인 정삼각형의 한 변의 길이는 몇 cm인가요? (숫자만 쓰세요.)`,
      solution: `정삼각형의 한 변의 길이는 ${fmtDec(perim, 2)} ÷ 3 = ${fmtDec(side, 2)} (cm)입니다.`
    };
  });

  // [36] E6_61_U3_기본2_16
  reg('E6_61_U3_기본2_16', '기본2', '중', (rng) => {
    const d = rng.pick([4, 5, 8]);
    const big = d === 4 ? rng.pick([15, 17, 19]) : (d === 5 ? rng.pick([16, 18, 22]) : rng.pick([22, 26, 30]));
    const mids = rng.shuffle([d + 2, d + 4, big - 2]);
    const nums = rng.shuffle([d, big, ...mids]);
    const q = Number((big / d).toFixed(2));
    const dist = decDistractors(rng, q, [-0.5, -0.2, 0.25, 0.5, -1], 2);
    const mc = makeMC(rng, fmtDec(q, 2), dist);
    return {
      ...mc,
      question: `다음 수 중에서 가장 큰 수를 가장 작은 수로 나눈 몫은 얼마인가요?\n[ ${nums.join(',  ')} ]`,
      solution: `가장 큰 수는 ${big}, 가장 작은 수는 ${d}이므로 ${big} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [37] E6_61_U3_기본2_17
  reg('E6_61_U3_기본2_17', '기본2', '상', (rng) => {
    const d = rng.pick([4, 5]);
    const q = rng.pick([1.24, 1.32, 1.44, 1.16, 1.28, 1.36, 1.48]);
    const orig = Number((q * d).toFixed(2));
    const wrong = Number((orig * d).toFixed(2));
    return {
      ...makeShort(fmtDec(q, 2)),
      question: `어떤 소수를 ${josa(String(d), '으로/로')} 나누어야 할 것을 잘못하여 곱했더니 ${josa(fmtDec(wrong, 2), '이/가')} 되었습니다. 바르게 계산한 답을 쓰세요.`,
      solution: `어떤 소수는 ${fmtDec(wrong, 2)} ÷ ${d} = ${fmtDec(orig, 2)}이고, 바르게 계산하면 ${fmtDec(orig, 2)} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [38] E6_61_U3_기본2_18
  reg('E6_61_U3_기본2_18', '기본2', '상', (rng) => {
    const item = rng.pick(['감자', '사과', '고구마', '배']);
    const cnt = rng.pick([12, 15, 16, 20]);
    const avg = rng.pick([0.8, 0.9, 1.1, 1.2, 1.3, 1.4, 1.5]);
    const boxW = rng.pick([0.4, 0.5, 0.6, 0.8]);
    const totalW = Number((cnt * avg + boxW).toFixed(1));
    const dist = decDistractors(rng, avg, [-0.2, -0.1, 0.1, 0.2, 0.3], 1).map(v => `${v} kg`);
    const mc = makeMC(rng, `${fmtDec(avg, 1)} kg`, dist);
    return {
      ...mc,
      question: `${item} ${cnt}개를 담은 상자의 무게는 ${fmtDec(totalW, 1)} kg이고 빈 상자의 무게는 ${fmtDec(boxW, 1)} kg입니다. ${item} 한 개의 무게의 평균은 몇 kg인가요?`,
      solution: `${item} ${cnt}개의 무게는 ${fmtDec(totalW, 1)} - ${fmtDec(boxW, 1)} = ${fmtDec(cnt * avg, 1)} (kg)이므로 한 개의 평균 무게는 ${fmtDec(cnt * avg, 1)} ÷ ${cnt} = ${fmtDec(avg, 1)} (kg)입니다.`
    };
  });

  // [39] E6_61_U3_기본2_19
  reg('E6_61_U3_기본2_19', '기본2', '중', (rng) => {
    const d = rng.pick([3, 4, 6]);
    const qInt = rng.int(412, 689);
    const n = qInt * d;
    const correctStr = `${fmtDec(n / 100, 2)} ÷ ${d} = ${fmtDec(qInt / 100, 2)}`;
    const dist = [
      `${fmtDec(n / 100, 2)} ÷ ${d} = ${fmtDec(qInt / 10, 1)}`,
      `${fmtDec(n / 1000, 3)} ÷ ${d} = ${fmtDec(qInt / 100, 2)}`,
      `${fmtDec(n / 10, 1)} ÷ ${d} = ${fmtDec(qInt / 100, 2)}`,
      `${fmtDec(n / 10, 1)} ÷ ${d} = ${qInt}`
    ];
    const mc = makeMC(rng, correctStr, dist);
    return {
      ...mc,
      question: `어림셈하여 몫의 소수점의 위치가 올바른 식을 찾으세요.`,
      solution: `${fmtDec(n / 100, 2)}를 자연수로 어림하여 ${d}로 나누면 몫이 한 자리 수이므로 ${correctStr}가 올바릅니다.`
    };
  });

  // [40] E6_61_U3_기본2_20
  reg('E6_61_U3_기본2_20', '기본2', '중', (rng) => {
    const d = rng.pick([12, 15, 16, 18]);
    const qs = rng.pickN([0.7, 1.1, 1.5, 1.9, 2.3, 2.7], 3);
    const labels = ['㉠', '㉡', '㉢'];
    const items = labels.map((lb, i) => ({ lb, n: Number((qs[i] * d).toFixed(1)), q: qs[i] }));
    const sorted = items.slice().sort((a, b) => a.q - b.q).map(x => x.lb).join(', ');
    const perms = ['㉠, ㉡, ㉢', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉢, ㉡, ㉠'];
    const mc = makeMC(rng, sorted, perms.filter(p => p !== sorted));
    return {
      ...mc,
      question: `다음 중 몫이 가장 작은 식부터 순서대로 기호를 바르게 나열한 것은 어느 것인가요?\n${items.map(x => `${x.lb} ${fmtDec(x.n, 1)} ÷ ${d}`).join('   ')}`,
      solution: `나누는 수가 ${d}로 같으므로 나누어지는 수가 작을수록 몫이 작습니다. 따라서 ${sorted} 순서입니다.`
    };
  });

  // [41] E6_61_U3_기본3_01
  reg('E6_61_U3_기본3_01', '기본3', '하', (rng) => {
    const d = rng.pick([3, 4, 6, 7, 8, 9]);
    let q = rng.int(52, 98); while (q % 10 === 0) q++;
    const n = q * d;
    const ans = fmtDec(q / 100, 2);
    return {
      ...makeShort(ans),
      question: `${n} ÷ ${d} = ${q}을 이용하여 ${fmtDec(n / 100, 2)} ÷ ${d}의 몫을 구하세요.`,
      solution: `나누어지는 수가 1/100배가 되었으므로 몫도 1/100배가 되어 ${ans}입니다.`
    };
  });

  // [42] E6_61_U3_기본3_02
  reg('E6_61_U3_기본3_02', '기본3', '중', (rng) => {
    const d = rng.pick([4, 5, 6, 8]);
    let q = rng.int(52, 96); while (q % 10 === 0) q++;
    const mm = q * d;
    const cm = Number((mm / 10).toFixed(1));
    const ansQ = q / 10;
    const dist = [
      `${fmtDec(q / 100, 2)} cm`,
      `${q} cm`,
      `${fmtDec(ansQ - 0.6, 1)} cm`,
      `${fmtDec(ansQ + 0.6, 1)} cm`
    ];
    const mc = makeMC(rng, `${fmtDec(ansQ, 1)} cm`, dist);
    return {
      ...mc,
      question: `길이가 ${mm} mm인 철사를 ${d}등분 하면 한 도막의 길이는 ${q} mm입니다. 같은 철사 ${fmtDec(cm, 1)} cm를 ${d}등분 했을 때 한 도막은 몇 cm인가요?`,
      solution: `${mm} ÷ ${d} = ${q}이므로 ${fmtDec(cm, 1)} ÷ ${d} = ${fmtDec(ansQ, 1)} (cm)입니다.`
    };
  });

  // [43] E6_61_U3_기본3_03
  reg('E6_61_U3_기본3_03', '기본3', '하', (rng) => {
    const d = rng.pick([4, 6, 7, 8, 9]);
    let q = rng.int(53, 97); while (q % 10 === 0) q++;
    const n = q * d;
    const ans = `${q}, ${fmtDec(q / 10, 1)}, ${fmtDec(q / 100, 2)}`;
    const dist = [
      `${q}, ${fmtDec(q / 100, 2)}, ${fmtDec(q / 10, 1)}`,
      `${q + 2}, ${fmtDec((q + 2) / 10, 1)}, ${fmtDec((q + 2) / 100, 2)}`,
      `${q - 2}, ${fmtDec((q - 2) / 10, 1)}, ${fmtDec((q - 2) / 100, 2)}`,
      `${q}, ${fmtDec(q / 10, 1)}, ${fmtDec(q / 1000, 3)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 세 수를 각각 ${d}로 나눈 몫을 차례대로 구한 것은 어느 것인가요?\n[ ${n},   ${fmtDec(n / 10, 1)},   ${fmtDec(n / 100, 2)} ]`,
      solution: `${n} ÷ ${d} = ${q}, ${fmtDec(n / 10, 1)} ÷ ${d} = ${fmtDec(q / 10, 1)}, ${fmtDec(n / 100, 2)} ÷ ${d} = ${fmtDec(q / 100, 2)}입니다.`
    };
  });

  // [44] E6_61_U3_기본3_04
  reg('E6_61_U3_기본3_04', '기본3', '중', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7]);
    let q = rng.int(42, 98); while (q % 10 === 0) q++;
    const n = Number(((q * d) / 10).toFixed(1));
    return {
      ...makeShort(fmtDec(q / 10, 1)),
      question: `${fmtDec(n, 1)} ÷ ${d}를 분수의 나눗셈으로 바꾸어 계산한 몫을 소수로 쓰세요.`,
      solution: `${fmtDec(n, 1)} ÷ ${d} = ${q * d}/10 ÷ ${d} = ${q}/10 = ${fmtDec(q / 10, 1)}입니다.`
    };
  });

  // [45] E6_61_U3_기본3_05
  reg('E6_61_U3_기본3_05', '기본3', '중', (rng) => {
    const divs = rng.shuffle([3, 4, 5, 6, 7]);
    const qs = rng.shuffle([135, 168, 186, 196, 234]); // /100
    const exprs = divs.map((d, i) => ({
      text: `${fmtDec((qs[i] * d) / 100, 2)} ÷ ${d}`,
      q: qs[i] / 100
    }));
    const minE = exprs.reduce((m, x) => x.q < m.q ? x : m, exprs[0]);
    const mc = makeMC(rng, minE.text, exprs.filter(x => x !== minE).map(x => x.text));
    return {
      ...mc,
      question: `다음 중 계산 결과가 가장 작은 식은 어느 것인가요?`,
      solution: exprs.map(e => `${e.text} = ${fmtDec(e.q, 2)}`).join(', ') + `\n따라서 가장 작은 식은 ${minE.text}입니다.`
    };
  });

  // [46] E6_61_U3_기본3_06
  reg('E6_61_U3_기본3_06', '기본3', '상', (rng) => {
    const d = rng.pick([4, 5]);
    const q = rng.pick([1.29, 1.35, 1.45, 1.18, 1.26, 1.42]);
    const orig = Number((q * d).toFixed(2));
    const wrong = Number((orig * d).toFixed(2));
    return {
      ...makeShort(fmtDec(q, 2)),
      question: `어떤 소수를 ${d}로 나누어야 할 것을 잘못하여 곱하였더니 ${fmtDec(wrong, 2)}가 되었습니다. 바르게 계산한 답을 쓰세요.`,
      solution: `어떤 소수는 ${fmtDec(wrong, 2)} ÷ ${d} = ${fmtDec(orig, 2)}이고, 바르게 계산한 답은 ${fmtDec(orig, 2)} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [47] E6_61_U3_기본3_07
  reg('E6_61_U3_기본3_07', '기본3', '하', (rng) => {
    const d1 = rng.pick([4, 5, 6]), d2 = rng.pick([4, 5, 6, 8]);
    let q1 = rng.int(42, 89); while (q1 % 10 === 0) q1++;
    let q2 = rng.int(32, 79); while (q2 % 10 === 0) q2++;
    const n1 = fmtDec((q1 * d1) / 100, 2), n2 = fmtDec((q2 * d2) / 100, 2);
    const a1 = fmtDec(q1 / 100, 2), a2 = fmtDec(q2 / 100, 2);
    const ans = `(1) ${a1}, (2) ${a2}`;
    const dist = [
      `(1) ${fmtDec(q1 / 10, 1)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec(q2 / 10, 1)}`,
      `(1) ${fmtDec((q1 + 10) / 100, 2)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec((q2 + 10) / 100, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 나눗셈을 바르게 계산한 것은 어느 것인가요?\n(1) ${n1} ÷ ${d1}\n(2) ${n2} ÷ ${d2}`,
      solution: `(1) ${n1} ÷ ${d1} = ${a1}, (2) ${n2} ÷ ${d2} = ${a2}입니다.`
    };
  });

  // [48] E6_61_U3_기본3_08
  reg('E6_61_U3_기본3_08', '기본3', '중', (rng) => {
    const item = rng.pick(['지점토', '찰흙', '모래', '밀가루']);
    const d = rng.pick([3, 4, 5, 6]);
    let qInt = rng.int(32, 89); while (qInt % 10 === 0) qInt++;
    const total = Number(((qInt * d) / 100).toFixed(2));
    const q = qInt / 100;
    const dist = decDistractors(rng, q, [-0.14, -0.08, 0.12, 0.5, 0.62], 2).map(v => `${v} kg`);
    const mc = makeMC(rng, `${fmtDec(q, 2)} kg`, dist);
    return {
      ...mc,
      question: `무게가 ${fmtDec(total, 2)} kg인 ${josa(item, '을/를')} ${d}명에게 똑같이 나누어 주려고 합니다. 한 사람이 받게 될 ${josa(item, '은/는')} 몇 kg인가요?`,
      solution: `${fmtDec(total, 2)} ÷ ${d} = ${fmtDec(q, 2)} (kg)입니다.`
    };
  });

  // [49] E6_61_U3_기본3_09 (QR single-answer MC: find the expression equal to given one)
  reg('E6_61_U3_기본3_09', '기본3', '중', (rng) => {
    const targetQ = rng.pick([0.64, 0.72, 0.84, 0.96]);
    const [dA, dB] = rng.pick([[3, 4], [4, 5], [3, 6], [4, 6]]);
    const baseExpr = `${fmtDec(targetQ * dA, 2)} ÷ ${dA}`;
    const matchExpr = `${fmtDec(targetQ * dB, 2)} ÷ ${dB}`;
    const otherQs = rng.pickN([0.52, 0.58, 0.68, 0.77, 0.82, 0.91].filter(x => x !== targetQ), 4);
    const otherDs = [3, 4, 5, 6];
    const dist = otherQs.map((q, i) => `${fmtDec(q * otherDs[i], 2)} ÷ ${otherDs[i]}`);
    const mc = makeMC(rng, matchExpr, dist);
    return {
      ...mc,
      question: `다음 중 ${baseExpr}와 계산 결과가 같은 식은 어느 것인가요?`,
      solution: `${baseExpr} = ${fmtDec(targetQ, 2)}이고, ${matchExpr} = ${fmtDec(targetQ, 2)}로 계산 결과가 같습니다.`
    };
  });

  // [50] E6_61_U3_기본3_10
  reg('E6_61_U3_기본3_10', '기본3', '중', (rng) => {
    const good = rng.pick([
      '4.5 ÷ 6 = 0.75', '5.8 ÷ 4 = 1.45', '7.4 ÷ 4 = 1.85', '6.3 ÷ 5 = 1.26', '3.9 ÷ 6 = 0.65'
    ]);
    const bad = rng.pickN([
      '7.4 ÷ 4 = 1.6', '5.85 ÷ 6 = 9.75', '3.96 ÷ 8 = 0.49',
      '6.04 ÷ 8 = 7.55', '4.4 ÷ 8 = 0.5', '8.7 ÷ 6 = 1.4'
    ], 4);
    const mc = makeMC(rng, good, bad);
    return {
      ...mc,
      question: `다음 중 바르게 계산한 식은 어느 것인가요?`,
      solution: `소수점 아래 0을 내려 정확히 계산하면 ${good}가 바르게 계산한 식입니다.`
    };
  });

  // [51] E6_61_U3_기본3_11
  reg('E6_61_U3_기본3_11', '기본3', '중', (rng) => {
    const cases = [
      [4.5, 6, 0.75, 7.5], [3.9, 6, 0.65, 6.5], [3.4, 4, 0.85, 8.5],
      [2.7, 6, 0.45, 4.5], [3.8, 4, 0.95, 9.5], [4.4, 8, 0.55, 5.5]
    ];
    const [n, d, r, w] = rng.pick(cases);
    return {
      ...makeShort(fmtDec(r, 2)),
      question: `지호가 ${n} ÷ ${d}를 계산하면서 소수점의 위치를 잘못 찍어 몫을 ${w}로 구했습니다. 바르게 계산한 몫을 쓰세요.`,
      solution: `${n} ÷ ${d}는 몫이 1보다 작으므로 바르게 계산하면 ${fmtDec(r, 2)}입니다.`
    };
  });

  // [52] E6_61_U3_기본3_12
  reg('E6_61_U3_기본3_12', '기본3', '하', (rng) => {
    const cases = [
      [14.4, 5, 2.88], [27.6, 8, 3.45], [18.6, 4, 4.65],
      [15.4, 4, 3.85], [22.8, 8, 2.85], [19.6, 5, 3.92]
    ];
    const picked = rng.pick(cases);
    const dist = decDistractors(rng, picked[2], [-0.4, -0.2, 0.2, 0.4, 1.0], 2);
    const mc = makeMC(rng, fmtDec(picked[2], 2), dist);
    return {
      ...mc,
      question: `${picked[0]} ÷ ${picked[1]}의 계산 결과와 짝지어지는 수는 얼마인가요?`,
      solution: `${picked[0]} ÷ ${picked[1]} = ${fmtDec(picked[2], 2)}입니다.`
    };
  });

  // [53] E6_61_U3_기본3_13 (QR single-answer MC)
  reg('E6_61_U3_기본3_13', '기본3', '중', (rng) => {
    const good = rng.pick([
      '8.16 ÷ 8 = 1.02', '3.18 ÷ 3 = 1.06', '6.24 ÷ 6 = 1.04',
      '5.35 ÷ 5 = 1.07', '7.28 ÷ 7 = 1.04'
    ]);
    const bad = rng.pickN([
      '4.28 ÷ 4 = 1.7', '5.25 ÷ 5 = 1.44', '6.42 ÷ 6 = 1.71',
      '8.24 ÷ 8 = 1.3', '9.36 ÷ 9 = 1.4', '4.16 ÷ 4 = 1.4'
    ], 4);
    const mc = makeMC(rng, good, bad);
    return {
      ...mc,
      question: `다음 중 바르게 계산한 식은 어느 것인가요?`,
      solution: `몫의 소수 첫째 자리에 0을 바르게 쓴 식은 ${good}입니다.`
    };
  });

  // [54] E6_61_U3_기본3_14
  reg('E6_61_U3_기본3_14', '기본3', '중', (rng) => {
    const d = rng.pick([4, 5, 8]);
    const a = rng.int(2, 6), c = rng.pick([2, 4, 5, 6, 8]);
    const q = Number((a + c / 100).toFixed(2));
    const area = Number((q * d).toFixed(1));
    const dist = [
      `${fmtDec(a + c / 10, 1)} cm²`,
      `${fmtDec(q + 0.15, 2)} cm²`,
      `${fmtDec(q + 2, 2)} cm²`,
      `${fmtDec(a + 2 + c / 10, 1)} cm²`
    ];
    const mc = makeMC(rng, `${fmtDec(q, 2)} cm²`, dist);
    return {
      ...mc,
      question: `넓이가 ${fmtDec(area, 1)} cm²인 직사각형을 똑같이 ${d}등분 했을 때 한 조각의 넓이는 몇 cm²인가요?`,
      solution: `${fmtDec(area, 1)} ÷ ${d} = ${fmtDec(q, 2)} (cm²)입니다.`
    };
  });

  // [55] E6_61_U3_기본3_15
  reg('E6_61_U3_기본3_15', '기본3', '하', (rng) => {
    const d = rng.pick([3, 4, 5, 6, 7]);
    const a = rng.int(1, 3), c = rng.int(2, 9);
    const q = Number((a + c / 100).toFixed(2));
    const n = Number((q * d).toFixed(2));
    return {
      ...makeShort(fmtDec(q, 2)),
      question: `분수의 나눗셈을 이용하여 ${fmtDec(n, 2)} ÷ ${d}를 계산한 몫을 소수로 쓰세요.`,
      solution: `${fmtDec(n, 2)} ÷ ${d} = ${Math.round(n * 100)}/100 ÷ ${d} = ${Math.round(q * 100)}/100 = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [56] E6_61_U3_기본3_16 (U111, U112)
  reg('E6_61_U3_기본3_16', '기본3', '하', (rng) => {
    const cases1 = [[12, 8, 1.5], [14, 4, 3.5], [10, 4, 2.5], [18, 4, 4.5]];
    const cases2 = [[15, 4, 3.75], [9, 4, 2.25], [11, 4, 2.75], [13, 4, 3.25]];
    const [a1, b1, q1] = rng.pick(cases1);
    const [a2, b2, q2] = rng.pick(cases2);
    const svg = composeSVGs([
      { label: '(1)', svg: renderTpl('U111', { boxes: [{ val: a1 }, { blank: true }], ops: [`÷ ${b1}`] }) },
      { label: '(2)', svg: renderTpl('U112', { boxes: [{ val: a2 }, { blank: true }], ops: [`÷ ${b2}`] }) }
    ], { cols: 2, cellW: 210, cellH: 98 });
    const ans = `(1) ${q1}, (2) ${q2}`;
    const dist = [
      `(1) ${fmtDec(q1 + 0.5, 2)}, (2) ${q2}`,
      `(1) ${q1}, (2) ${fmtDec(q2 + 0.25, 2)}`,
      `(1) ${fmtDec(q1 - 0.5, 2)}, (2) ${fmtDec(q2 - 0.25, 2)}`,
      `(1) ${q2}, (2) ${q1}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 빈칸 (1)과 (2)에 알맞은 소수를 차례대로 짝지은 것은 어느 것인가요?`,
      solution: `(1) ${a1} ÷ ${b1} = ${q1}, (2) ${a2} ÷ ${b2} = ${q2}입니다.`
    };
  });

  // [57] E6_61_U3_기본3_17
  reg('E6_61_U3_기본3_17', '기본3', '중', (rng) => {
    const mode = rng.pick(['>', '<', '=']);
    const q1 = rng.pick([14.5, 16.5, 18.5, 19.5]);
    const q2 = mode === '=' ? q1 : (mode === '>' ? q1 - 2.3 : q1 + 2.3);
    const a1 = Math.round(q1 * 8), b1 = 8;
    const a2 = Math.round(q2 * 10), b2 = 10;
    return {
      ...makeShort(mode),
      question: `두 나눗셈의 몫의 크기를 비교하여 ◯ 안에 알맞은 부등호(>, =, < 중 하나)를 쓰세요.\n${a1} ÷ ${b1}  ◯  ${a2} ÷ ${b2}`,
      solution: `${a1} ÷ ${b1} = ${fmtDec(a1 / b1, 2)}, ${a2} ÷ ${b2} = ${fmtDec(a2 / b2, 2)}이므로 알맞은 기호는 ${mode}입니다.`
    };
  });

  // [58] E6_61_U3_기본3_18
  reg('E6_61_U3_기본3_18', '기본3', '상', (rng) => {
    const perBag = rng.pick([20, 25]);
    const bags = rng.pick([4, 5]);
    const totalCount = perBag * bags;
    const avg = rng.pick([0.08, 0.1, 0.12, 0.15, 0.2]);
    const totalW = Number((totalCount * avg).toFixed(1));
    return {
      ...makeShort(fmtDec(avg, 2)),
      question: `방울토마토가 한 봉지에 ${perBag}개씩 들어 있습니다. ${bags}봉지의 무게가 ${fmtDec(totalW, 1)} kg일 때, 방울토마토 한 개의 무게의 평균은 몇 kg인가요? (숫자만 쓰세요.)`,
      solution: `전체 방울토마토는 ${perBag} × ${bags} = ${totalCount}(개)이므로 한 개의 평균 무게는 ${fmtDec(totalW, 1)} ÷ ${totalCount} = ${fmtDec(avg, 2)} (kg)입니다.`
    };
  });

  // [59] E6_61_U3_기본3_19
  reg('E6_61_U3_기본3_19', '기본3', '중', (rng) => {
    const lt1 = rng.pick(['4.65 ÷ 5', '3.48 ÷ 4', '5.34 ÷ 6', '6.23 ÷ 7', '7.12 ÷ 8']);
    const gt1 = rng.pickN(['8.75 ÷ 5', '3.78 ÷ 3', '6.84 ÷ 4', '7.35 ÷ 7', '9.18 ÷ 6'], 4);
    const mc = makeMC(rng, lt1, gt1);
    return {
      ...mc,
      question: `몫을 어림하여 몫이 1보다 작은 나눗셈 식을 찾으세요.`,
      solution: `나누어지는 수가 나누는 수보다 작으면 몫이 1보다 작으므로 ${lt1}입니다.`
    };
  });

  // [60] E6_61_U3_기본3_20
  reg('E6_61_U3_기본3_20', '기본3', '상', (rng) => {
    const d = rng.pick([3, 4, 6]);
    const qInt = rng.int(312, 548);
    const n = qInt * d;
    const correctStr = `${fmtDec(n / 100, 2)} ÷ ${d} = ${fmtDec(qInt / 100, 2)}`;
    const dist = [
      `${fmtDec(n / 10, 1)} ÷ ${d} = ${qInt}`,
      `${fmtDec(n / 100, 2)} ÷ ${d} = ${fmtDec(qInt / 10, 1)}`,
      `${fmtDec(n / 1000, 3)} ÷ ${d} = ${fmtDec(qInt / 100, 2)}`,
      `${fmtDec(n / 10, 1)} ÷ ${d} = ${fmtDec(qInt / 100, 2)}`
    ];
    const mc = makeMC(rng, correctStr, dist);
    return {
      ...mc,
      question: `어림셈하여 몫의 소수점 위치가 올바른 식을 찾으세요.`,
      solution: `${fmtDec(n / 100, 2)} ÷ ${d}의 몫을 어림하면 약 ${Math.floor(qInt / 100)}이므로 ${correctStr}가 올바릅니다.`
    };
  });

  // [61] E6_61_U3_기본4_01
  reg('E6_61_U3_기본4_01', '기본4', '하', (rng) => {
    const d = rng.pick([3, 4, 6, 7]);
    let q = rng.int(124, 248); while (q % 10 === 0) q++;
    const n = q * d;
    const badD = d * 11;
    const items = rng.shuffle([
      { expr: `${fmtDec(n / 100, 2)} ÷ ${d}`, bad: false },
      { expr: `${fmtDec(n / 10, 1)} ÷ ${badD}`, bad: true },
      { expr: `${fmtDec(n / 10, 1)} ÷ ${d}`, bad: false }
    ]);
    const lbs = ['㉠', '㉡', '㉢'];
    const ansLb = lbs[items.findIndex(x => x.bad)];
    return {
      ...makeShort(ansLb),
      question: `다음 중 ${n} ÷ ${d} = ${q}을 이용하여 몫을 구할 수 없는 식의 기호를 쓰세요.\n${items.map((x, i) => `${lbs[i]} ${x.expr}`).join('   ')}`,
      solution: `나누는 수가 ${d}가 아닌 식은 ${ansLb}이므로 ${n} ÷ ${d} = ${q}을 바로 이용할 수 없습니다.`
    };
  });

  // [62] E6_61_U3_기본4_02
  reg('E6_61_U3_기본4_02', '기본4', '하', (rng) => {
    const d1 = rng.pick([3, 4, 6]), d2 = rng.pick([3, 4, 5, 7]);
    let q1 = rng.int(213, 489); while (q1 % 10 === 0) q1++;
    let q2 = rng.int(123, 389); while (q2 % 10 === 0) q2++;
    const n1 = fmtDec((q1 * d1) / 100, 2), n2 = fmtDec((q2 * d2) / 100, 2);
    const a1 = fmtDec(q1 / 100, 2), a2 = fmtDec(q2 / 100, 2);
    const ans = `(1) ${a1}, (2) ${a2}`;
    const dist = [
      `(1) ${fmtDec((q1 + 10) / 100, 2)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec((q2 + 10) / 100, 2)}`,
      `(1) ${fmtDec((q1 - 10) / 100, 2)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec((q2 - 10) / 100, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 나눗셈을 바르게 계산한 것은 어느 것인가요?\n(1) ${n1} ÷ ${d1}\n(2) ${n2} ÷ ${d2}`,
      solution: `(1) ${n1} ÷ ${d1} = ${a1}, (2) ${n2} ÷ ${d2} = ${a2}입니다.`
    };
  });

  // [63] E6_61_U3_기본4_04 (QR single-answer MC)
  reg('E6_61_U3_기본4_04', '기본4', '중', (rng) => {
    const lt1 = rng.pick(['1.68 ÷ 6', '5.82 ÷ 6', '2.76 ÷ 4', '3.85 ÷ 5', '4.32 ÷ 8']);
    const gt1 = rng.pickN(['7.85 ÷ 5', '24.43 ÷ 7', '12.64 ÷ 8', '9.36 ÷ 6', '15.48 ÷ 4'], 4);
    const mc = makeMC(rng, lt1, gt1);
    return {
      ...mc,
      question: `다음 중 계산 결과가 1보다 작은 식은 어느 것인가요?`,
      solution: `나누어지는 수가 나누는 수보다 작은 식은 ${lt1}이므로 계산 결과가 1보다 작습니다.`
    };
  });

  // [64] E6_61_U3_기본4_05
  reg('E6_61_U3_기본4_05', '기본4', '중', (rng) => {
    const d1 = rng.pick([4, 5, 6]), d2 = rng.pick([7, 8, 9]);
    let q1 = rng.int(42, 88); while (q1 % 10 === 0) q1++;
    let q2 = rng.int(53, 96); while (q2 % 10 === 0) q2++;
    const n1 = fmtDec((q1 * d1) / 100, 2), n2 = fmtDec((q2 * d2) / 100, 2);
    const a1 = fmtDec(q1 / 100, 2), a2 = fmtDec(q2 / 100, 2);
    const ans = `(1) ${a1}, (2) ${a2}`;
    const dist = [
      `(1) ${fmtDec(q1 / 10, 1)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec(q2 / 10, 1)}`,
      `(1) ${fmtDec((q1 + 10) / 100, 2)}, (2) ${a2}`,
      `(1) ${a1}, (2) ${fmtDec((q2 - 10) / 100, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 나눗셈을 바르게 계산한 것은 어느 것인가요?\n(1) ${n1} ÷ ${d1}\n(2) ${n2} ÷ ${d2}`,
      solution: `(1) ${n1} ÷ ${d1} = ${a1}, (2) ${n2} ÷ ${d2} = ${a2}입니다.`
    };
  });

  // [65] E6_61_U3_기본4_06
  reg('E6_61_U3_기본4_06', '기본4', '하', (rng) => {
    const d = rng.pick([4, 5]);
    const q = rng.pick([12.48, 13.24, 14.36, 11.28, 15.16, 16.44]);
    const n = Number((q * d).toFixed(1));
    return {
      ...makeShort(fmtDec(q, 2)),
      question: `분수의 나눗셈을 이용하여 ${fmtDec(n, 1)} ÷ ${d}를 계산한 몫을 소수로 쓰세요.`,
      solution: `${fmtDec(n, 1)} ÷ ${d} = ${Math.round(n * 100)}/100 ÷ ${d} = ${Math.round(q * 100)}/100 = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [66] E6_61_U3_기본4_07
  reg('E6_61_U3_기본4_07', '기본4', '중', (rng) => {
    const d = rng.pick([4, 5, 6, 8]);
    const mode = rng.pick(['<', '>', '=']);
    const q1 = Number((rng.int(2, 4) + rng.int(2, 8) / 100).toFixed(2));
    const q2 = mode === '=' ? q1 : (mode === '<' ? Number((q1 + 1).toFixed(2)) : Number((q1 - 1).toFixed(2)));
    const n1 = fmtDec(q1 * d, 2), n2 = fmtDec(q2 * d, 2);
    return {
      ...makeShort(mode),
      question: `두 나눗셈의 몫의 크기를 비교하여 ◯ 안에 알맞은 부등호(>, =, < 중 하나)를 쓰세요.\n${n1} ÷ ${d}  ◯  ${n2} ÷ ${d}`,
      solution: `${n1} ÷ ${d} = ${fmtDec(q1, 2)}, ${n2} ÷ ${d} = ${fmtDec(q2, 2)}이므로 알맞은 기호는 ${mode}입니다.`
    };
  });

  // [67] E6_61_U3_기본4_08
  reg('E6_61_U3_기본4_08', '기본4', '중', (rng) => {
    const d = rng.pick([13, 14, 16, 17, 19]);
    const a = rng.int(1, 3), c = rng.int(2, 7);
    const q = Number((a + c / 100).toFixed(2));
    const n = Number((q * d).toFixed(2));
    const dist = [
      fmtDec(a + c / 10, 1),
      fmtDec(a + 1 + c / 10, 1),
      fmtDec(q + 0.02, 2),
      fmtDec(a + 0.5, 1)
    ];
    const mc = makeMC(rng, fmtDec(q, 2), dist);
    return {
      ...mc,
      question: `${fmtDec(n, 2)} ÷ ${d}의 계산 결과는 얼마인가요?`,
      solution: `${fmtDec(n, 2)} ÷ ${d} = ${fmtDec(q, 2)}입니다.`
    };
  });

  // [68] E6_61_U3_기본4_09 (QR single-answer MC)
  reg('E6_61_U3_기본4_09', '기본4', '상', (rng) => {
    const good = rng.pick([
      '82 ÷ 10 = 8.2', '96 ÷ 15 = 6.4', '63 ÷ 15 = 4.2', '75 ÷ 25 = 3', '54 ÷ 12 = 4.5'
    ]);
    const bad = rng.pickN([
      '35 ÷ 25 = 1.5', '52 ÷ 20 = 26', '66 ÷ 30 = 22',
      '48 ÷ 15 = 32', '72 ÷ 20 = 36', '84 ÷ 25 = 3.6'
    ], 4);
    const mc = makeMC(rng, good, bad);
    return {
      ...mc,
      question: `다음 중 바르게 계산한 식은 어느 것인가요?`,
      solution: `자연수의 나눗셈의 몫을 소수로 바르게 나타낸 식은 ${good}입니다.`
    };
  });

  // [69] E6_61_U3_기본4_10
  reg('E6_61_U3_기본4_10', '기본4', '상', (rng) => {
    const d = rng.pick([4, 5, 6]);
    const ns = rng.pickN([27.68, 31.08, 32.84, 50.92, 65.28, 42.16], 5).map(v => Number((Math.round(v * 25) / 25).toFixed(2)));
    const minN = Math.min(...ns);
    const mc = makeMC(rng, `${fmtDec(minN, 2)} ÷ ${d}`, ns.filter(x => x !== minN).map(x => `${fmtDec(x, 2)} ÷ ${d}`));
    return {
      ...mc,
      question: `어림셈하여 몫이 가장 작은 식을 찾으세요.`,
      solution: `나누는 수가 ${d}로 모두 같으므로 나누어지는 수가 가장 작은 ${fmtDec(minN, 2)} ÷ ${d}의 몫이 가장 작습니다.`
    };
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ITEMS;
  }
  if (global) {
    global.E6_UNIT3 = ITEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const C = (typeof require !== 'undefined') ? require('./core.js') : global.E6_CORE;
  const { makeRng, gcd, fracStr, fmtDec, makeMC, makeShort, diff1to9, renderTpl, composeSVGs, josa } = C;

  const UNIT = '4. 비와 비율';
  const ITEMS = {};

  function reg(id, sheet, origDiff, fn) {
    ITEMS[id] = {
      id,
      unit: UNIT,
      difficulty: diff1to9(sheet, origDiff),
      generate(seed) {
        const rng = makeRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          difficulty: diff1to9(sheet, origDiff),
          type: res.type,
          question: res.question,
          choices: res.choices || null,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  // [01] E6_61_U4_기본1_01 (U113, U114)
  reg('E6_61_U4_기본1_01', '기본1', '하', (rng) => {
    const b = rng.pick([4, 5, 6, 7, 8, 9]);
    const k = rng.pick([2, 3, 4]);
    const a = b * k;
    const diff = a - b;
    const svg = composeSVGs([
      { label: `가 (${a} cm)`, svg: renderTpl('U113', { barW: 260, barH: 22, fill: '#93c5fd', label: `${a} cm` }) },
      { label: `나 (${b} cm)`, svg: renderTpl('U114', { barW: Math.round(260 / k), barH: 22, fill: '#fde68a', label: `${b} cm` }) }
    ], { cols: 1, cellW: 320, cellH: 64 });
    const ans = `(1) ${diff} cm, (2) ${k}배`;
    const dist = [
      `(1) ${diff + 2} cm, (2) ${k}배`,
      `(1) ${diff} cm, (2) ${k + 1}배`,
      `(1) ${a + b} cm, (2) ${k}배`,
      `(1) ${diff - 1} cm, (2) ${k + 2}배`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림을 보고 빈칸 (1)과 (2)에 알맞은 수를 차례대로 짝지은 것은 어느 것인가요?\n(1) 가의 길이는 나의 길이보다 □ cm 더 깁니다.\n(2) 가의 길이는 나의 길이의 □배입니다.`,
      solution: `(1) ${a} - ${b} = ${diff} (cm)\n(2) ${a} ÷ ${b} = ${k}(배)`
    };
  });

  // [02] E6_61_U4_기본1_02 (U115)
  reg('E6_61_U4_기본1_02', '기본1', '하', (rng) => {
    const h = rng.pick([4, 5, 6, 7, 8]);
    const k = rng.pick([2, 3]);
    const w = h * k;
    const svg = renderTpl('U115', { wPx: 210, hPx: Math.round(210 / k), wLabel: `${w} cm`, hLabel: `${h} cm`, fill: '#cbd5e1' });
    const ans = `가로는 세로보다 ${w - h} cm 더 길고, 세로의 ${k}배입니다.`;
    const dist = [
      `가로는 세로보다 ${w + h} cm 더 길고, 세로의 ${k}배입니다.`,
      `가로는 세로보다 ${w - h} cm 더 길고, 세로의 ${k + 1}배입니다.`,
      `세로는 가로보다 ${w - h} cm 더 길고, 가로의 ${k}배입니다.`,
      `가로는 세로보다 ${w - h + 2} cm 더 길고, 세로의 ${k}배입니다.`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 직사각형에서 가로의 길이와 세로의 길이를 뺄셈과 나눗셈으로 바르게 비교한 것은 어느 것인가요?`,
      solution: `뺄셈 비교: ${w} - ${h} = ${w - h} (cm), 나눗셈 비교: ${w} ÷ ${h} = ${k}(배)입니다.`
    };
  });

  // [03] E6_61_U4_기본1_04
  reg('E6_61_U4_기본1_04', '기본1', '하', (rng) => {
    const a = rng.int(3, 9);
    let b = rng.int(4, 15);
    while (b === a) b = rng.int(4, 15);
    const wrong = `${a}에 대한 ${b}의 비`;
    const dist = [
      `${a} 대 ${b}`,
      `${a}와 ${b}의 비`,
      `${a}의 ${b}에 대한 비`,
      `${b}에 대한 ${a}의 비`
    ];
    const mc = makeMC(rng, wrong, dist);
    return {
      ...mc,
      question: `비 ${a} : ${b}를 잘못 읽은 것은 어느 것인가요?`,
      solution: `${a} : ${b}는 '${a} 대 ${b}', '${a}와 ${b}의 비', '${a}의 ${b}에 대한 비', '${b}에 대한 ${a}의 비'로 읽습니다. '${wrong}'는 ${b} : ${a}를 뜻합니다.`
    };
  });

  // [04] E6_61_U4_기본1_05
  reg('E6_61_U4_기본1_05', '기본1', '하', (rng) => {
    const total = rng.int(24, 34);
    const boys = rng.int(11, total - 10);
    const girls = total - boys;
    if (boys === girls) {
      // ensure distinct
    }
    const b = boys === girls ? boys + 1 : boys;
    const g = total - b;
    const ans = `${g} : ${b}`;
    const dist = [`${b} : ${g}`, `${total} : ${b}`, `${b} : ${total}`, `${g} : ${total}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `혜미네 반 학생은 모두 ${total}명입니다. 그중 남학생이 ${b}명일 때, 남학생 수에 대한 여학생 수의 비는 어느 것인가요?`,
      solution: `여학생 수는 ${total} - ${b} = ${g}(명)입니다. 남학생 수에 대한 여학생 수의 비는 (여학생 수) : (남학생 수) = ${g} : ${b}입니다.`
    };
  });

  // [05] E6_61_U4_기본1_06
  reg('E6_61_U4_기본1_06', '기본1', '중', (rng) => {
    const goods = [
      '요리할 때 물과 간장의 양을 3 : 1로 섞는 경우',
      '축구 경기에서 두 팀의 점수를 2 : 1로 나타내는 경우',
      '지도에서 실제 거리와 지도 위의 거리를 비로 나타내는 경우',
      '핫케이크 가루와 우유를 2 : 1로 섞어 반죽을 만드는 경우'
    ];
    const bads = [
      '오늘 아침 기온이 18 ℃라고 말하는 경우',
      '학교에서 집까지의 거리가 1.5 km라고 말하는 경우',
      '우유 한 팩의 용량이 200 mL라고 적혀 있는 경우',
      '연필 한 자루의 길이가 15 cm라고 재는 경우',
      '수업 시작 시각이 오전 9시라고 알려 주는 경우'
    ];
    const ans = rng.pick(goods);
    const mc = makeMC(rng, ans, rng.pickN(bads, 4));
    return {
      ...mc,
      question: `다음 중 우리 주변에서 두 양을 비교하는 '비'가 사용되는 상황으로 가장 알맞은 것은 어느 것인가요?`,
      solution: `'${ans}'는 두 양의 관계를 비로 나타내는 실생활 상황입니다.`
    };
  });

  // [06] E6_61_U4_기본1_07
  reg('E6_61_U4_기본1_07', '기본1', '하', (rng) => {
    const a = rng.int(3, 11);
    let b = rng.int(7, 17);
    while (gcd(a, b) !== 1 || a === b) b++;
    const ans = `기준량: ${b}, 비교하는 양: ${a}, 비율: ${a}/${b}`;
    const dist = [
      `기준량: ${a}, 비교하는 양: ${b}, 비율: ${a}/${b}`,
      `기준량: ${b}, 비교하는 양: ${a}, 비율: ${b}/${a}`,
      `기준량: ${a}, 비교하는 양: ${b}, 비율: ${b}/${a}`,
      `기준량: ${b}, 비교하는 양: ${a + 1}, 비율: ${a}/${b}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `비 '${a} : ${b}'에서 기준량, 비교하는 양, 비율(분수)을 바르게 나타낸 것은 어느 것인가요?`,
      solution: `${a} : ${b}에서 기호 ':' 오른쪽의 수 ${b}가 기준량, 왼쪽의 수 ${a}가 비교하는 양이며, 비율은 ${a}/${b}입니다.`
    };
  });

  // [07] E6_61_U4_기본1_08
  reg('E6_61_U4_기본1_08', '기본1', '하', (rng) => {
    const a = rng.int(7, 15);
    const b = rng.int(3, a - 1);
    const ans = `${a} : ${b}`;
    const dist = [
      `${rng.int(2, 5)} : ${rng.int(6, 11)}`,
      `${rng.int(3, 6)} : ${rng.int(7, 13)}`,
      `${rng.int(5, 10)} : ${rng.int(12, 20)}`,
      `${rng.int(1, 4)} : ${rng.int(8, 15)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 중 비교하는 양이 기준량보다 큰 비는 어느 것인가요?`,
      solution: `비교하는 양(앞의 수)이 기준량(뒤의 수)보다 큰 비는 ${ans}입니다.`
    };
  });

  // [08] E6_61_U4_기본1_09
  reg('E6_61_U4_기본1_09', '기본1', '중', (rng) => {
    const pairs = [
      [32, 18], [24, 16], [30, 18], [28, 21], [36, 20], [40, 24], [35, 25]
    ];
    const [longS, shortS] = rng.pick(pairs);
    const ans = fracStr(shortS, longS);
    return {
      ...makeShort(ans),
      question: `스케치북의 긴 쪽의 길이는 ${longS} cm이고 짧은 쪽의 길이는 ${shortS} cm입니다. 긴 쪽의 길이에 대한 짧은 쪽의 길이의 비율을 기약분수로 나타내세요. (예: 3/4)`,
      solution: `(짧은 쪽의 길이) ÷ (긴 쪽의 길이) = ${shortS}/${longS} = ${ans}입니다.`
    };
  });

  // [09] E6_61_U4_기본1_10 (U116)
  reg('E6_61_U4_기본1_10', '기본1', '하', (rng) => {
    const configs = [
      { rows: 2, cols: 4, k: 1 }, { rows: 2, cols: 4, k: 3 },
      { rows: 2, cols: 5, k: 3 }, { rows: 2, cols: 5, k: 4 },
      { rows: 3, cols: 4, k: 5 }, { rows: 2, cols: 3, k: 2 }
    ];
    const cfg = rng.pick(configs);
    const allCells = [];
    for (let r = 0; r < cfg.rows; r++) {
      for (let c = 0; c < cfg.cols; c++) allCells.push([r, c]);
    }
    const shaded = rng.pickN(allCells, cfg.k);
    const svg = renderTpl('U116', { rows: cfg.rows, cols: cfg.cols, cellW: 46, cellH: 46, shaded });
    const ans = fracStr(cfg.k, cfg.rows * cfg.cols);
    return {
      ...makeShort(ans),
      svg,
      question: `다음 직사각형에서 전체에 대한 색칠한 부분의 비율을 기약분수로 나타내세요. (예: 1/8)`,
      solution: `전체 ${cfg.rows * cfg.cols}칸 중 ${cfg.k}칸이 색칠되어 있으므로 비율은 ${cfg.k}/${cfg.rows * cfg.cols} = ${ans}입니다.`
    };
  });

  // [10] E6_61_U4_기본1_11
  reg('E6_61_U4_기본1_11', '기본1', '상', (rng) => {
    const cases = [
      [150, 50], [120, 40], [180, 60], [160, 40], [140, 60], [120, 80]
    ];
    const [white, red] = rng.pick(cases);
    const total = white + red;
    const ans = fracStr(red, total);
    const dist = [fracStr(red, white), fracStr(white, total), fracStr(red + 10, total), fracStr(1, 5), fracStr(2, 5), fracStr(3, 5)].filter(x => x !== ans);
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `연우는 흰색 물감 ${white} mL와 빨간색 물감 ${red} mL를 섞어 분홍색 물감을 만들었습니다. 분홍색 물감의 양에 대한 빨간색 물감 양의 비율은 얼마인가요?`,
      solution: `분홍색 물감의 전체 양은 ${white} + ${red} = ${total} (mL)이므로 비율은 ${red}/${total} = ${ans}입니다.`
    };
  });

  // [11] E6_61_U4_기본1_12
  reg('E6_61_U4_기본1_12', '기본1', '상', (rng) => {
    const cases = [
      [30, 150, '0.2'], [20, 200, '0.1'], [45, 150, '0.3'],
      [30, 120, '0.25'], [36, 120, '0.3'], [40, 250, '0.16'], [35, 200, '0.175']
    ];
    const [salt, total, ans] = rng.pick(cases);
    return {
      ...makeShort(ans),
      question: `재민이는 물에 소금 ${salt} g을 넣어 소금물 ${total} g을 만들었습니다. 소금물의 양에 대한 소금의 양의 비율을 소수로 나타내세요.`,
      solution: `${salt} ÷ ${total} = ${ans}입니다.`
    };
  });

  // [12] E6_61_U4_기본1_13
  reg('E6_61_U4_기본1_13', '기본1', '상', (rng) => {
    const pairs = [
      [[12, 4], [15, 3]], [[10, 4], [20, 7]], [[15, 6], [16, 4]],
      [[20, 9], [25, 10]], [[16, 6], [20, 9]], [[12, 3], [15, 6]]
    ];
    const [[t1, h1], [t2, h2]] = rng.pick(pairs);
    const r1 = h1 / t1, r2 = h2 / t2;
    const winner = r1 > r2 ? '도현' : '서준';
    return {
      ...makeShort(winner),
      question: `야구 경기에서 전체 타수에 대한 안타의 비율을 타율이라고 합니다. 두 사람 중 타율이 더 높은 사람의 이름을 쓰세요.\n• 도현: ${t1}타수 중에서 안타 ${h1}개\n• 서준: ${t2}타수 중에서 안타 ${h2}개`,
      solution: `도현의 타율은 ${h1}/${t1} = ${fracStr(h1, t1)}, 서준의 타율은 ${h2}/${t2} = ${fracStr(h2, t2)}이므로 타율이 더 높은 사람은 ${winner}입니다.`
    };
  });

  // [13] E6_61_U4_기본1_14 (QR single-answer MC)
  reg('E6_61_U4_기본1_14', '기본1', '중', (rng) => {
    const good = rng.pick([
      '3/5 ⇨ 60 %', '8/25 ⇨ 32 %', '3/4 ⇨ 75 %', '7/20 ⇨ 35 %', '9/25 ⇨ 36 %'
    ]);
    const bad = rng.pickN([
      '4.5 ⇨ 45 %', '7/10 ⇨ 7 %', '0.85 ⇨ 8.5 %',
      '0.04 ⇨ 40 %', '2/5 ⇨ 20 %', '1.2 ⇨ 12 %'
    ], 4);
    const mc = makeMC(rng, good, bad);
    return {
      ...mc,
      question: `다음 중 비율을 백분율로 바르게 나타낸 것은 어느 것인가요?`,
      solution: `비율에 100을 곱해 백분율로 바르게 나타낸 것은 ${good}입니다.`
    };
  });

  // [14] E6_61_U4_기본1_15
  reg('E6_61_U4_기본1_15', '기본1', '중', (rng) => {
    const total = rng.pick([80, 100, 120, 150, 200]);
    const pct = rng.pick([15, 20, 25, 30, 35, 40]);
    const part = (total * pct) / 100;
    return {
      ...makeShort(String(pct)),
      question: `텃밭의 넓이는 ${total} m²이고, 상추가 심어진 부분의 넓이는 ${part} m²입니다. 텃밭 넓이에 대한 상추가 심어진 부분의 넓이의 비율은 몇 %인가요? (숫자만 쓰세요.)`,
      solution: `(${part} ÷ ${total}) × 100 = ${pct} (%)입니다.`
    };
  });

  // [15] E6_61_U4_기본1_16
  reg('E6_61_U4_기본1_16', '기본1', '중', (rng) => {
    const pool = [
      { txt: '4/5', v: 80 }, { txt: '3/4', v: 75 }, { txt: '0.68', v: 68 },
      { txt: '50 %', v: 50 }, { txt: '45 %', v: 45 }, { txt: '0.25', v: 25 },
      { txt: '1/5', v: 20 }, { txt: '85 %', v: 85 }
    ];
    const picked = rng.pickN(pool, 5);
    const maxItem = picked.reduce((m, x) => x.v > m.v ? x : m, picked[0]);
    const mc = makeMC(rng, maxItem.txt, picked.filter(x => x !== maxItem).map(x => x.txt));
    return {
      ...mc,
      question: `다음 중 가장 큰 비율은 어느 것인가요?`,
      solution: `모두 백분율로 고치면 ${picked.map(x => `${x.txt} = ${x.v}%`).join(', ')}이므로 가장 큰 비율은 ${maxItem.txt}입니다.`
    };
  });

  // [16] E6_61_U4_기본1_17
  reg('E6_61_U4_기본1_17', '기본1', '하', (rng) => {
    const fracs = [['3/5', 60], ['2/5', 40], ['4/5', 80], ['3/4', 75], ['7/20', 35], ['9/25', 36]];
    const decs = [['0.08', 8], ['0.06', 6], ['0.12', 12], ['0.05', 5], ['0.34', 34], ['0.09', 9]];
    const [fStr, fP] = rng.pick(fracs);
    const [dStr, dP] = rng.pick(decs);
    const ans = `(1) ${fP} %, (2) ${dP} %`;
    const dist = [
      `(1) ${fP} %, (2) ${dP * 10} %`,
      `(1) ${Math.round(fP / 10)} %, (2) ${dP} %`,
      `(1) ${fP + 5} %, (2) ${dP} %`,
      `(1) ${fP} %, (2) ${dP + 10} %`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 비율을 백분율로 바르게 나타낸 것은 어느 것인가요?\n(1) ${fStr}   (2) ${dStr}`,
      solution: `(1) ${fStr} × 100 = ${fP} %, (2) ${dStr} × 100 = ${dP} %입니다.`
    };
  });

  // [17] E6_61_U4_기본1_18
  reg('E6_61_U4_기본1_18', '기본1', '중', (rng) => {
    const sets = [
      [12, 8, 4, 1], [10, 8, 5, 2], [11, 7, 5, 2], [9, 8, 6, 2], [13, 6, 4, 2]
    ];
    const votes = rng.pick(sets);
    const pcts = votes.map(v => v * 4);
    const ans = pcts.map(p => `${p}%`).join(', ');
    const dist = [
      `${pcts[0] + 4}%, ${pcts[1] - 4}%, ${pcts[2]}%, ${pcts[3]}%`,
      `${votes[0]}%, ${votes[1]}%, ${votes[2]}%, ${votes[3]}%`,
      `${pcts[0]}%, ${pcts[1] + 4}%, ${pcts[2] - 4}%, ${pcts[3]}%`,
      `${pcts[0] - 4}%, ${pcts[1]}%, ${pcts[2] + 4}%, ${pcts[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `선미네 반 전체 학생 25명이 학급 대표 선거에 투표한 결과, 후보 가 ${votes[0]}표, 나 ${votes[1]}표, 다 ${votes[2]}표, 무효표 ${votes[3]}표가 나왔습니다. 가, 나, 다, 무효표의 득표율을 차례대로 구한 것은 어느 것인가요?`,
      solution: `전체 25명이므로 득표 수에 4를 곱하면 백분율이 됩니다.\n가: ${pcts[0]}%, 나: ${pcts[1]}%, 다: ${pcts[2]}%, 무효표: ${pcts[3]}%입니다.`
    };
  });

  // [18] E6_61_U4_기본1_19
  reg('E6_61_U4_기본1_19', '기본1', '중', (rng) => {
    const total = rng.pick([200, 250, 300, 400, 500]);
    const pct = rng.pick([1, 2, 3, 4, 5, 6]);
    const bad = (total * pct) / 100;
    const dist = [1, 2, 3, 4, 5, 6, 8].filter(x => x !== pct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `어느 공장에서 장난감 ${total}개를 만들면 불량품이 ${bad}개 나온다고 합니다. 전체 장난감 수에 대한 불량품 수의 비율은 몇 %인가요?`,
      solution: `(${bad} ÷ ${total}) × 100 = ${pct} (%)입니다.`
    };
  });

  // [19] E6_61_U4_기본1_20
  reg('E6_61_U4_기본1_20', '기본1', '상', (rng) => {
    const [p1, p2] = rng.pickN([5, 8, 10, 12, 15, 20], 2);
    const w1 = rng.pick([200, 300]), w2 = rng.pick([400, 500]);
    const s1 = (w1 * p1) / 100, s2 = (w2 * p2) / 100;
    const winner = p1 > p2 ? '지윤' : '세아';
    return {
      ...makeShort(winner),
      question: `지윤이는 소금 ${s1} g을 녹여 소금물 ${w1} g을 만들었고, 세아는 소금 ${s2} g을 녹여 소금물 ${w2} g을 만들었습니다. 더 진한 소금물을 만든 사람의 이름을 쓰세요.`,
      solution: `지윤이의 소금물 진하기는 (${s1} ÷ ${w1}) × 100 = ${p1}%, 세아의 소금물 진하기는 (${s2} ÷ ${w2}) × 100 = ${p2}%이므로 ${winner}가 만든 소금물이 더 진합니다.`
    };
  });

  // [20] E6_61_U4_기본2_01 (UNIQUE Strategy A: U117 starCardsAndBoxes)
  reg('E6_61_U4_기본2_01', '기본2', '하', (rng) => {
    const boxCount = rng.pick([2, 3, 4]);
    const mult = rng.pick([2, 3]);
    const cardCount = boxCount * mult;
    const diff = cardCount - boxCount;
    const svg = renderTpl('U117', { cardCount, boxCount });
    const ans = `별 카드는 상자보다 ${diff}장 더 많고, 상자 수의 ${mult}배입니다.`;
    const dist = [
      `별 카드는 상자보다 ${diff + 1}장 더 많고, 상자 수의 ${mult}배입니다.`,
      `별 카드는 상자보다 ${diff}장 더 많고, 상자 수의 ${mult + 1}배입니다.`,
      `상자는 별 카드보다 ${diff}개 더 많고, 별 카드 수의 ${mult}배입니다.`,
      `별 카드는 상자보다 ${cardCount + boxCount}장 더 많고, 상자 수의 ${mult}배입니다.`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림에서 별 카드의 수와 상자의 수를 뺄셈과 나눗셈으로 바르게 비교한 것은 어느 것인가요?`,
      solution: `별 카드는 ${cardCount}장, 상자는 ${boxCount}개입니다.\n뺄셈 비교: ${cardCount} - ${boxCount} = ${diff}(장), 나눗셈 비교: ${cardCount} ÷ ${boxCount} = ${mult}(배)입니다.`
    };
  });

  // [21] E6_61_U4_기본2_02
  reg('E6_61_U4_기본2_02', '기본2', '중', (rng) => {
    const girls = rng.int(55, 80);
    const diff = rng.int(8, 24);
    const boys = girls + diff;
    return {
      ...makeShort(String(diff)),
      question: `한결이네 학교의 6학년 남학생 수는 ${boys}명, 여학생 수는 ${girls}명입니다. 뺄셈으로 비교할 때, 남학생은 여학생보다 몇 명 더 많은가요? (숫자만 쓰세요.)`,
      solution: `${boys} - ${girls} = ${diff}(명) 더 많습니다.`
    };
  });

  // [22] E6_61_U4_기본2_04
  reg('E6_61_U4_기본2_04', '기본2', '하', (rng) => {
    const a1 = rng.int(2, 7), b1 = rng.int(8, 15);
    const a2 = rng.int(3, 9), b2 = rng.int(10, 17);
    const a3 = rng.int(4, 9), b3 = rng.int(15, 29);
    const ans = `(1) ${a1} : ${b1}, (2) ${a2} : ${b2}, (3) ${a3} : ${b3}`;
    const dist = [
      `(1) ${b1} : ${a1}, (2) ${a2} : ${b2}, (3) ${a3} : ${b3}`,
      `(1) ${a1} : ${b1}, (2) ${b2} : ${a2}, (3) ${a3} : ${b3}`,
      `(1) ${b1} : ${a1}, (2) ${b2} : ${a2}, (3) ${a3} : ${b3}`,
      `(1) ${a1} : ${b1}, (2) ${a2} : ${b2}, (3) ${b3} : ${a3}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 세 문장을 기호 ':'를 사용하여 바르게 나타낸 것은 어느 것인가요?\n(1) ${b1}에 대한 ${a1}의 비\n(2) ${a2}의 ${b2}에 대한 비\n(3) ${a3}와 ${b3}의 비`,
      solution: `(1) ${a1} : ${b1}, (2) ${a2} : ${b2}, (3) ${a3} : ${b3}입니다.`
    };
  });

  // [23] E6_61_U4_기본2_05 (QR single-answer MC)
  reg('E6_61_U4_기본2_05', '기본2', '하', (rng) => {
    const a = rng.int(3, 9);
    let b = rng.int(10, 17);
    const wrong = `${a}에 대한 ${b}의 비`;
    const dist = [`${a} 대 ${b}`, `${a}와 ${b}의 비`, `${a}의 ${b}에 대한 비`, `${b}에 대한 ${a}의 비`];
    const mc = makeMC(rng, wrong, dist);
    return {
      ...mc,
      question: `다음 중 ${a} : ${b}를 바르게 읽지 못한 것은 어느 것인가요?`,
      solution: `'${wrong}'는 ${b} : ${a}를 읽은 것입니다.`
    };
  });

  // [24] E6_61_U4_기본2_06
  reg('E6_61_U4_기본2_06', '기본2', '하', (rng) => {
    const total = rng.pick([10000, 12000, 15000, 20000]);
    const save = rng.pick([2000, 3000, 4000, 5000]);
    const ans = `${save} : ${total}`;
    const dist = [`${total} : ${save}`, `${total - save} : ${total}`, `${save} : ${total - save}`, `${total} : ${total - save}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `지우는 용돈 ${total}원 중에서 ${save}원을 저금합니다. 전체 용돈에 대한 저금액의 비는 어느 것인가요?`,
      solution: `전체 용돈(${total}원)이 기준량, 저금액(${save}원)이 비교하는 양이므로 ${ans}입니다.`
    };
  });

  // [25] E6_61_U4_기본2_07
  reg('E6_61_U4_기본2_07', '기본2', '하', (rng) => {
    const bases = rng.pickN([8, 12, 15, 19, 24, 30, 35, 42], 5);
    const maxB = Math.max(...bases);
    const items = bases.map(b => ({ b, txt: `${rng.int(3, 50)} : ${b}` }));
    const best = items.find(x => x.b === maxB);
    const mc = makeMC(rng, best.txt, items.filter(x => x !== best).map(x => x.txt));
    return {
      ...mc,
      question: `다음 중 기준량이 가장 큰 비는 어느 것인가요?`,
      solution: `기준량은 기호 ':'의 오른쪽에 있는 수이므로 기준량이 ${maxB}로 가장 큰 비는 ${best.txt}입니다.`
    };
  });

  // [26] E6_61_U4_기본2_08
  reg('E6_61_U4_기본2_08', '기본2', '중', (rng) => {
    const [p, q] = rng.pick([[1, 3], [1, 4], [2, 3], [2, 5]]);
    const mults = rng.pickN([1, 2, 3, 4, 5, 6, 10], 4);
    const same = mults.map(m => `${p * m} : ${q * m}`);
    const odd = `${p * 3 + 1} : ${q * 3}`;
    const mc = makeMC(rng, odd, same);
    return {
      ...mc,
      question: `다음 중 비율이 나머지와 다른 하나는 어느 것인가요?`,
      solution: `나머지 네 비의 비율은 모두 ${p}/${q}이지만, ${odd}의 비율은 ${fracStr(p * 3 + 1, q * 3)}로 다릅니다.`
    };
  });

  // [27] E6_61_U4_기본2_09 (UNIQUE Strategy B: U118 geometric frame)
  reg('E6_61_U4_기본2_09', '기본2', '중', (rng) => {
    const pairs = [[12, 8], [15, 9], [16, 12], [20, 12], [18, 12], [15, 10], [20, 15]];
    const [w, h] = rng.pick(pairs);
    const svg = renderTpl('U118', { wPx: 180, hPx: Math.round(180 * h / w), wLabel: `${w} cm`, hLabel: `${h} cm`, frameW: 14 });
    const ans = fracStr(h, w);
    return {
      ...makeShort(ans),
      svg,
      question: `그림의 직사각형 액자에서 가로에 대한 세로의 비율을 기약분수로 나타내세요. (예: 2/3)`,
      solution: `(세로) ÷ (가로) = ${h}/${w} = ${ans}입니다.`
    };
  });

  // [28] E6_61_U4_기본2_10 (U119)
  reg('E6_61_U4_기본2_10', '기본2', '하', (rng) => {
    const cases = [
      [8, 6, 0.75], [10, 6, 0.6], [10, 7, 0.7], [10, 8, 0.8],
      [20, 13, 0.65], [20, 17, 0.85], [8, 5, 0.625]
    ];
    const [b, h, r] = rng.pick(cases);
    const svg = renderTpl('U119', {
      basePx: 200, heightPx: Math.round(200 * h / b), apexFrac: 0.53,
      baseLabel: `${b} cm`, heightLabel: `${h} cm`
    });
    const dist = [0.55, 0.6, 0.65, 0.68, 0.7, 0.75, 0.8, 0.85].filter(x => x !== r).slice(0, 4).map(x => fmtDec(x, 3));
    const mc = makeMC(rng, fmtDec(r, 3), dist);
    return {
      ...mc,
      svg,
      question: `다음 삼각형의 밑변의 길이에 대한 높이의 비율은 얼마인가요?`,
      solution: `(높이) ÷ (밑변의 길이) = ${h} ÷ ${b} = ${fmtDec(r, 3)}입니다.`
    };
  });

  // [29] E6_61_U4_기본2_11
  reg('E6_61_U4_기본2_11', '기본2', '상', (rng) => {
    const [r1, r2] = rng.pickN([0.25, 0.3, 0.35, 0.4, 0.45, 0.5], 2);
    const j1 = 200, j2 = 240;
    const c1 = Math.round(j1 * r1), c2 = Math.round(j2 * r2);
    const winner = r1 > r2 ? '주원' : '희주';
    return {
      ...makeShort(winner),
      question: `주원이는 물에 포도 원액 ${c1} mL를 넣어 포도 주스 ${j1} mL를 만들었고, 희주는 물에 포도 원액 ${c2} mL를 넣어 포도 주스 ${j2} mL를 만들었습니다. 더 진한 포도 주스를 만든 사람의 이름을 쓰세요.`,
      solution: `주원이의 포도 원액 비율은 ${c1}/${j1} = ${fmtDec(r1, 2)}, 희주의 비율은 ${c2}/${j2} = ${fmtDec(r2, 2)}이므로 ${winner}가 만든 포도 주스가 더 진합니다.`
    };
  });

  // [30] E6_61_U4_기본2_12
  reg('E6_61_U4_기본2_12', '기본2', '중', (rng) => {
    const total = rng.pick([20, 40, 50]);
    const r = rng.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6]);
    const made = Math.round(total * r);
    const exactR = made / total;
    const dist = [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6].filter(x => Math.abs(x - exactR) > 0.001).slice(0, 4).map(x => fmtDec(x, 2));
    const mc = makeMC(rng, fmtDec(exactR, 2), dist);
    return {
      ...mc,
      question: `원우는 골대에 축구공을 ${total}번 차서 ${made}번을 넣었습니다. 공을 찬 전체 횟수에 대한 공을 넣은 횟수의 비율은 얼마인가요?`,
      solution: `${made} ÷ ${total} = ${fmtDec(exactR, 2)}입니다.`
    };
  });

  // [31] E6_61_U4_기본2_13
  reg('E6_61_U4_기본2_13', '기본2', '상', (rng) => {
    const densities = rng.pickN([120, 150, 160, 180, 200, 220], 3);
    const areas = [100, 40, 60];
    const names = ['가', '나', '다'];
    const cities = names.map((nm, i) => ({ nm, area: areas[i], pop: densities[i] * areas[i], d: densities[i] }));
    const best = cities.reduce((m, x) => x.d > m.d ? x : m, cities[0]);
    return {
      ...makeShort(best.nm),
      question: `어느 세 도시의 인구와 넓이가 다음과 같을 때, 넓이에 대한 인구의 비율이 가장 큰(인구가 가장 밀집한) 도시의 기호를 쓰세요.\n• 가 도시: 인구 ${cities[0].pop}명, 넓이 ${cities[0].area} km²\n• 나 도시: 인구 ${cities[1].pop}명, 넓이 ${cities[1].area} km²\n• 다 도시: 인구 ${cities[2].pop}명, 넓이 ${cities[2].area} km²`,
      solution: `넓이에 대한 인구의 비율(인구밀도)은 가: ${cities[0].d}, 나: ${cities[1].d}, 다: ${cities[2].d}이므로 가장 밀집한 도시는 ${best.nm}입니다.`
    };
  });

  // [32] E6_61_U4_기본2_14
  reg('E6_61_U4_기본2_14', '기본2', '하', (rng) => {
    const promptType = rng.pick([0, 1]);
    return {
      ...makeShort('백분율'),
      question: promptType === 0
        ? `기준량을 100으로 할 때의 비율을 무엇이라고 하나요? (세 글자로 쓰세요.)`
        : `기호 %를 사용하여 나타내며 기준량을 100으로 할 때의 비율을 뜻하는 말은 무엇인가요?`,
      solution: `기준량을 100으로 할 때의 비율을 '백분율'이라고 하며 기호 %를 사용합니다.`
    };
  });

  // [33] E6_61_U4_기본2_15
  reg('E6_61_U4_기본2_15', '기본2', '중', (rng) => {
    const fCases = [[12, 240, 5], [18, 200, 9], [15, 250, 6], [24, 300, 8], [14, 200, 7]];
    const [num, den, p1] = rng.pick(fCases);
    const p2 = rng.pick([125, 135, 145, 160, 175]);
    const dStr = fmtDec(p2 / 100, 2);
    const ans = `(1) ${p1} %, (2) ${p2} %`;
    const dist = [
      `(1) ${p1 * 10} %, (2) ${p2} %`,
      `(1) ${p1} %, (2) ${fmtDec(p2 / 10, 1)} %`,
      `(1) ${p1 + 2} %, (2) ${p2} %`,
      `(1) ${p1} %, (2) ${p2 - 10} %`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 비율을 백분율로 바르게 나타낸 것은 어느 것인가요?\n(1) ${num}/${den}   (2) ${dStr}`,
      solution: `(1) (${num}/${den}) × 100 = ${p1} %, (2) ${dStr} × 100 = ${p2} %입니다.`
    };
  });

  // [34] E6_61_U4_기본2_16 (U120)
  reg('E6_61_U4_기본2_16', '기본2', '중', (rng) => {
    const k = rng.int(5, 14);
    const pct = k * 4;
    const shaded = [];
    for (let i = 0; i < k; i++) shaded.push([Math.floor(i / 5), i % 5]);
    const svg = renderTpl('U120', { rows: 5, cols: 5, cellW: 34, cellH: 34, shaded });
    const dist = [-8, -4, 4, 8, 12].map(d => pct + d).filter(x => x > 0 && x <= 100).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      svg,
      question: `그림을 보고 전체에 대한 색칠한 부분의 비율을 백분율로 나타내면 얼마인가요?`,
      solution: `전체 25칸 중 ${k}칸이 색칠되어 있으므로 (${k}/25) × 100 = ${pct} %입니다.`
    };
  });

  // [35] E6_61_U4_기본2_17 (QR single-answer MC)
  reg('E6_61_U4_기본2_17', '기본2', '중', (rng) => {
    const pairs = [
      ['3/4', '75 %'], ['2/5', '40 %'], ['3/5', '60 %'], ['1/4', '25 %'], ['4/5', '80 %']
    ];
    const [target, match] = rng.pick(pairs);
    const others = ['15 %', '1.5', '0.25', '0.45', '55 %', '35 %', '70 %'].filter(x => x !== match);
    const mc = makeMC(rng, match, rng.pickN(others, 4));
    return {
      ...mc,
      question: `다음 중 비율 ${target}과 같은 것은 어느 것인가요?`,
      solution: `${target} × 100 = ${match}이므로 비율이 같은 것은 ${match}입니다.`
    };
  });

  // [36] E6_61_U4_기본2_18
  reg('E6_61_U4_기본2_18', '기본2', '상', (rng) => {
    const orig = rng.pick([2000, 4000, 5000, 8000, 10000]);
    const pct = rng.pick([10, 15, 20, 25, 30]);
    const sale = orig - (orig * pct) / 100;
    const dist = [10, 15, 20, 25, 30, 35].filter(x => x !== pct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `지윤이는 ${orig}원짜리 볼펜을 할인된 가격 ${sale}원에 구매하였습니다. 볼펜의 할인율은 몇 %인가요?`,
      solution: `할인 금액은 ${orig} - ${sale} = ${orig - sale}(원)이므로 할인율은 (${orig - sale} ÷ ${orig}) × 100 = ${pct} %입니다.`
    };
  });

  // [37] E6_61_U4_기본2_19
  reg('E6_61_U4_기본2_19', '기본2', '중', (rng) => {
    const goods = [
      '마트에서 옷을 20 % 할인하여 판매하는 경우',
      '휴대전화 배터리가 85 % 남았다고 표시되는 경우',
      '주스 병에 오렌지 과즙 100 %라고 적혀 있는 경우',
      '일기 예보에서 내일 비가 올 확률이 60 %라고 안내하는 경우'
    ];
    const bads = [
      '사과 한 상자의 무게가 5 kg인 경우',
      '교실의 가로 길이가 8 m인 경우',
      '영화 상영 시간이 120분인 경우',
      '우유 1통의 가격이 2500원인 경우',
      '오늘 낮 최고 기온이 27 ℃인 경우'
    ];
    const ans = rng.pick(goods);
    const mc = makeMC(rng, ans, rng.pickN(bads, 4));
    return {
      ...mc,
      question: `다음 중 우리 주변에서 백분율(%)이 사용되는 경우로 알맞은 것은 어느 것인가요?`,
      solution: `'${ans}'는 전체를 100으로 보았을 때의 비율인 백분율을 사용하는 경우입니다.`
    };
  });

  // [38] E6_61_U4_기본2_20
  reg('E6_61_U4_기본2_20', '기본2', '중', (rng) => {
    const total = rng.pick([200, 300, 400, 500]);
    const pct = rng.pick([4, 5, 6, 7, 8, 9]);
    const pass = (total * pct) / 100;
    const dist = [3, 4, 5, 6, 7, 8, 9, 10].filter(x => x !== pct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `어느 수영 대회에 ${total}명의 선수가 참가하였습니다. 이 중에서 ${pass}명의 선수가 본선에 나갈 수 있다면, 전체에 대하여 본선에 나갈 수 있는 선수의 비율은 몇 %인가요?`,
      solution: `(${pass} ÷ ${total}) × 100 = ${pct} %입니다.`
    };
  });

  // [39] E6_61_U4_기본3_01
  reg('E6_61_U4_기본3_01', '기본3', '하', (rng) => {
    const teachers = rng.pick([6, 7, 8, 9]);
    const mult = rng.pick([12, 14, 15, 16]);
    const students = teachers * mult;
    const diff = students - teachers;
    const ans = `${diff}명, ${mult}배`;
    const dist = [
      `${diff + teachers}명, ${mult}배`,
      `${diff}명, ${mult + 1}배`,
      `${diff - 2}명, ${mult}배`,
      `${diff}명, ${mult - 1}배`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `재민이네 학교 6학년 학생은 모두 ${students}명이고, 6학년 담임 선생님은 ${teachers}명입니다. 6학년 학생은 선생님보다 몇 명 더 많고, 학생 수는 선생님 수의 몇 배인가요?`,
      solution: `뺄셈 비교: ${students} - ${teachers} = ${diff}(명), 나눗셈 비교: ${students} ÷ ${teachers} = ${mult}(배)입니다.`
    };
  });

  // [40] E6_61_U4_기본3_02 (U121)
  reg('E6_61_U4_기본3_02', '기본3', '중', (rng) => {
    const cases = [[4, 2], [4, 1], [3, 1]];
    const [rw, rh] = rng.pick(cases);
    const svg = renderTpl('U121', { rows: 5, cols: 5, u: 32, rx: 1, ry: 2, rw, rh, unitLabel: '1 cm' });
    const diff = rw - rh, mult = rw / rh;
    const ans = `가로는 세로보다 ${diff} cm 더 길고, 세로의 ${mult}배입니다.`;
    const dist = [
      `가로는 세로보다 ${diff + 1} cm 더 길고, 세로의 ${mult}배입니다.`,
      `가로는 세로보다 ${diff} cm 더 길고, 세로의 ${mult + 1}배입니다.`,
      `세로는 가로보다 ${diff} cm 더 길고, 가로의 ${mult}배입니다.`,
      `가로는 세로보다 ${rw + rh} cm 더 길고, 세로의 ${mult}배입니다.`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `모눈 한 칸의 길이가 1 cm인 모눈종이 위의 직사각형에서 가로와 세로의 길이를 바르게 비교한 것은 어느 것인가요?`,
      solution: `가로는 ${rw} cm, 세로는 ${rh} cm이므로 가로는 세로보다 ${diff} cm 더 길고, 세로의 ${mult}배입니다.`
    };
  });

  // [41] E6_61_U4_기본3_03
  reg('E6_61_U4_기본3_03', '기본3', '중', (rng) => {
    const cases = [[145, 85], [150, 90], [160, 100], [140, 80], [155, 95]];
    const [h, sh] = rng.pick(cases);
    const ans = fracStr(h, sh);
    return {
      ...makeShort(ans),
      question: `혜민이의 키는 ${h} cm이고 그림자의 길이는 ${sh} cm입니다. 혜민이의 키는 그림자 길이의 몇 배인지 기약분수로 나타내세요. (예: 29/17)`,
      solution: `${h} ÷ ${sh} = ${h}/${sh} = ${ans}(배)입니다.`
    };
  });

  // [42] E6_61_U4_기본3_04 (QR single-answer MC)
  reg('E6_61_U4_기본3_04', '기본3', '하', (rng) => {
    const a = rng.int(5, 12), b = rng.int(13, 21);
    const wrong = `${b}의 ${a}에 대한 비`;
    const dist = [`${a} 대 ${b}`, `${b}에 대한 ${a}의 비`, `${a}의 ${b}에 대한 비`, `${a}와 ${b}의 비`];
    const mc = makeMC(rng, wrong, dist);
    return {
      ...mc,
      question: `다음 중 ${a} : ${b}를 잘못 읽은 것은 어느 것인가요?`,
      solution: `'${wrong}'는 ${b} : ${a}를 읽은 것입니다.`
    };
  });

  // [43] E6_61_U4_기본3_05
  reg('E6_61_U4_기본3_05', '기본3', '하', (rng) => {
    const a = rng.int(2, 7), b = rng.int(8, 14);
    const ans = `(1) ${b} : ${a}, (2) ${a} : ${b}`;
    const dist = [
      `(1) ${a} : ${b}, (2) ${b} : ${a}`,
      `(1) ${a} : ${b}, (2) ${a} : ${b}`,
      `(1) ${b} : ${a}, (2) ${b} : ${a}`,
      `(1) ${a + b} : ${a}, (2) ${a} : ${b}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 표현을 기호 ':'를 사용하여 바르게 짝지은 것은 어느 것인가요?\n(1) ${a}에 대한 ${b}의 비\n(2) ${a}의 ${b}에 대한 비`,
      solution: `'${a}에 대한 ${b}의 비'는 ${b} : ${a}, '${a}의 ${b}에 대한 비'는 ${a} : ${b}입니다.`
    };
  });

  // [44] E6_61_U4_기본3_06
  reg('E6_61_U4_기본3_06', '기본3', '하', (rng) => {
    const choco = rng.int(4, 9);
    const candy = rng.int(10, 18);
    const ans = `${candy} : ${choco}`;
    const dist = [`${choco} : ${candy}`, `${candy} : ${choco + candy}`, `${choco} : ${choco + candy}`, `${choco + candy} : ${choco}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `지현이는 초콜릿 ${choco}개와 사탕 ${candy}개를 가지고 있습니다. 초콜릿 수에 대한 사탕 수의 비는 어느 것인가요?`,
      solution: `초콜릿 수(${choco})가 기준량, 사탕 수(${candy})가 비교하는 양이므로 ${ans}입니다.`
    };
  });

  // [45] E6_61_U4_기본3_07
  reg('E6_61_U4_기본3_07', '기본3', '하', (rng) => {
    const b = rng.pick([20, 25, 50]);
    const a = rng.pick([5, 10, 15]).valueOf();
    const rStr = fmtDec(a / b, 2);
    const ans = `기준량 ${b}, 비교하는 양 ${a}, 비율 ${rStr}`;
    const dist = [
      `기준량 ${a}, 비교하는 양 ${b}, 비율 ${rStr}`,
      `기준량 ${b}, 비교하는 양 ${a}, 비율 ${fmtDec(b / a, 2)}`,
      `기준량 ${a}, 비교하는 양 ${b}, 비율 ${fmtDec(b / a, 2)}`,
      `기준량 ${b}, 비교하는 양 ${a}, 비율 ${fmtDec(a / b + 0.1, 2)}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `비 '${a} : ${b}'의 기준량, 비교하는 양, 비율(소수)을 바르게 구한 것은 어느 것인가요?`,
      solution: `기준량은 ${b}, 비교하는 양은 ${a}, 비율은 ${a} ÷ ${b} = ${rStr}입니다.`
    };
  });

  // [46] E6_61_U4_기본3_08
  reg('E6_61_U4_기본3_08', '기본3', '중', (rng) => {
    const people = rng.pick([4, 5, 6, 8]);
    const slices = people * 2;
    const ans = `1/${people}`;
    const dist = ['1/2', '1/3', '1/4', '1/5', '1/6', '1/8', '1/10'].filter(x => x !== ans).slice(0, 4);
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `피자 한 판을 ${people}명이 똑같이 나누어 먹었습니다. 피자 한 판이 ${slices}조각이라면 한 명이 먹은 양은 전체의 얼마인지 비율로 나타내면?`,
      solution: `한 명이 먹은 양은 2조각이므로 전체 ${slices}조각에 대한 비율은 2/${slices} = ${ans}입니다.`
    };
  });

  // [47] E6_61_U4_기본3_09
  reg('E6_61_U4_기본3_09', '기본3', '하', (rng) => {
    const total = rng.pick([20, 25, 40, 50]);
    const heads = rng.pick([Math.round(total * 0.6), Math.round(total * 0.4), Math.round(total * 0.7)]);
    const tails = total - heads;
    const ans = fmtDec(tails / total, 2);
    return {
      ...makeShort(ans),
      question: `동전 한 개를 ${total}번 던져서 그림 면이 ${heads}번 나왔습니다. 던진 횟수에 대한 숫자 면이 나온 횟수의 비율을 소수로 나타내세요.`,
      solution: `숫자 면이 나온 횟수는 ${total} - ${heads} = ${tails}(번)이므로 비율은 ${tails} ÷ ${total} = ${ans}입니다.`
    };
  });

  // [48] E6_61_U4_기본3_10
  reg('E6_61_U4_기본3_10', '기본3', '중', (rng) => {
    const sets = [[6, 10, 4], [5, 11, 4], [7, 9, 4], [8, 7, 5], [9, 6, 5]];
    const [straw, bana, choco] = rng.pick(sets);
    const total = straw + bana + choco;
    const ans = fmtDec(straw / total, 2);
    return {
      ...makeShort(ans),
      question: `현아는 슈퍼마켓에서 딸기맛 우유 ${straw}개, 바나나맛 우유 ${bana}개, 초콜릿맛 우유 ${choco}개를 샀습니다. 전체 우유 수에 대한 딸기맛 우유 수의 비율을 소수로 나타내세요.`,
      solution: `전체 우유 수는 ${straw} + ${bana} + ${choco} = ${total}(개)이므로 비율은 ${straw} ÷ ${total} = ${ans}입니다.`
    };
  });

  // [49] E6_61_U4_기본3_11
  reg('E6_61_U4_기본3_11', '기본3', '하', (rng) => {
    const hrs = rng.pick([2, 3, 4]);
    const speed = rng.pick([45, 50, 55, 60, 65, 70]);
    const distKm = hrs * speed;
    const dist = [speed - 10, speed - 5, speed + 5, speed + 15].map(String);
    const mc = makeMC(rng, String(speed), dist);
    return {
      ...mc,
      question: `민서는 ${hrs}시간 동안 버스를 타고 약 ${distKm} km 떨어진 할머니 댁에 갔습니다. 할머니 댁까지 가는 데 걸린 시간에 대한 거리의 비율은 얼마인가요?`,
      solution: `(거리) ÷ (시간) = ${distKm} ÷ ${hrs} = ${speed}입니다.`
    };
  });

  // [50] E6_61_U4_기본3_12 (QR single-answer MC)
  reg('E6_61_U4_기본3_12', '기본3', '중', (rng) => {
    const made = rng.pick([13, 14, 16, 17, 18, 19]);
    const total = 25;
    const ans = fmtDec(made / total, 2);
    const dist = [
      `${total}/${made}`,
      fmtDec((made - 2) / total, 2),
      fmtDec((made + 2) / total, 2),
      fmtDec((total - made) / total, 2)
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `도현이는 농구공을 ${total}번 던져서 ${made}번 넣었습니다. 던진 공 수에 대한 넣은 공 수의 비율을 소수로 바르게 나타낸 것은 어느 것인가요?`,
      solution: `${made} ÷ ${total} = ${ans}입니다.`
    };
  });

  // [51] E6_61_U4_기본3_13
  reg('E6_61_U4_기본3_13', '기본3', '상', (rng) => {
    const cases = [
      [[86, 14], [135, 15]], [[80, 20], [120, 30]], // avoid ties!
      [[84, 16], [135, 15]], [[88, 12], [120, 30]],
      [[82, 18], [140, 20]], [[85, 15], [160, 40]]
    ].filter(([[w1, g1], [w2, g2]]) => g1 / (w1 + g1) !== g2 / (w2 + g2));
    const [[w1, g1], [w2, g2]] = rng.pick(cases);
    const r1 = g1 / (w1 + g1), r2 = g2 / (w2 + g2);
    const winner = r1 > r2 ? '윤아' : '윤성';
    return {
      ...makeShort(winner),
      question: `흰색 물감에 초록색 물감을 섞어 연두색 물감을 만들려고 합니다. 윤아는 흰색 ${w1} mL에 초록색 ${g1} mL를, 윤성이는 흰색 ${w2} mL에 초록색 ${g2} mL를 섞었을 때, 더 진한 연두색 물감을 만든 사람의 이름을 쓰세요.`,
      solution: `윤아의 초록색 물감 비율은 ${g1}/${w1 + g1} = ${fmtDec(r1, 3)}, 윤성이의 비율은 ${g2}/${w2 + g2} = ${fmtDec(r2, 3)}이므로 ${winner}의 물감이 더 진합니다.`
    };
  });

  // [52] E6_61_U4_기본3_14
  reg('E6_61_U4_기본3_14', '기본3', '하', (rng) => {
    const good = rng.pick(['25/50 ⇨ 50 %', '15/50 ⇨ 30 %', '3/4 ⇨ 75 %', '0.45 ⇨ 45 %', '7/20 ⇨ 35 %']);
    const bad = rng.pickN(['3/5 ⇨ 30 %', '0.75 ⇨ 7.5 %', '4.2 ⇨ 42 %', '3.5 ⇨ 3.5 %', '0.08 ⇨ 80 %'], 4);
    const mc = makeMC(rng, good, bad);
    return {
      ...mc,
      question: `다음 중 백분율로 바르게 나타낸 것은 어느 것인가요?`,
      solution: `비율에 100을 곱하여 바르게 나타낸 것은 ${good}입니다.`
    };
  });

  // [53] E6_61_U4_기본3_16
  reg('E6_61_U4_기본3_16', '기본3', '중', (rng) => {
    const total = rng.pick([2000, 2500, 4000, 5000]);
    const pct = rng.pick([5, 6, 7, 8, 9]);
    const part = (total * pct) / 100;
    const dist = [pct - 1.5, pct - 1, pct - 0.5, pct + 0.5, pct + 1].filter(x => x > 0).slice(0, 4).map(x => `${fmtDec(x, 1)} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `넓이가 ${total} m²인 학교 운동장에서 놀이터의 넓이는 ${part} m²입니다. 운동장 전체 넓이에 대한 놀이터 넓이의 비율을 백분율로 나타내면 얼마인가요?`,
      solution: `(${part} ÷ ${total}) × 100 = ${pct} %입니다.`
    };
  });

  // [54] E6_61_U4_기본3_17
  reg('E6_61_U4_기본3_17', '기본3', '중', (rng) => {
    const dec = rng.pick([0.2, 0.3, 0.4, 0.6, 0.7]);
    const wrongPct = Math.round(dec * 10);
    const rightPct = Math.round(dec * 100);
    const swap = rng.pick([true, false]);
    const badName = swap ? '소담' : '윤서';
    const goodName = swap ? '윤서' : '소담';
    return {
      ...makeShort(badName),
      question: `다음 두 학생 중 백분율에 대해 잘못 설명한 학생의 이름을 쓰세요.\n• ${goodName}: 비율 1/50을 백분율로 나타내려면 100을 곱하면 되므로 2 %입니다.\n• ${badName}: 비율 ${dec}를 백분율로 나타내면 ${wrongPct} %가 됩니다.`,
      solution: `${dec} × 100 = ${rightPct} %이므로 잘못 설명한 학생은 ${badName}입니다.`
    };
  });

  // [55] E6_61_U4_기본3_18
  reg('E6_61_U4_기본3_18', '기본3', '상', (rng) => {
    const orig = rng.pick([10000, 12000, 15000, 20000]);
    const pct = rng.pick([10, 15, 20, 25, 30]);
    const sale = orig - (orig * pct) / 100;
    const dist = [5, 10, 12, 15, 20, 25, 30].filter(x => x !== pct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `입장료가 ${orig}원인 어느 동물원의 입장권을 할인된 가격인 ${sale}원에 구매하였습니다. 할인율을 백분율로 나타내면 몇 %인가요?`,
      solution: `할인 금액은 ${orig - sale}원이므로 할인율은 (${orig - sale} ÷ ${orig}) × 100 = ${pct} %입니다.`
    };
  });

  // [56] E6_61_U4_기본3_19
  reg('E6_61_U4_기본3_19', '기본3', '중', (rng) => {
    const total = rng.pick([100, 120, 150, 200]);
    const absPct = rng.pick([5, 10, 15, 20]);
    const abs = (total * absPct) / 100;
    const attPct = 100 - absPct;
    const dist = [75, 80, 85, 90, 95, 98].filter(x => x !== attPct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${attPct} %`, dist);
    return {
      ...mc,
      question: `은수네 학교 6학년 학생은 모두 ${total}명입니다. 이 중에서 ${abs}명의 학생이 수학여행에 빠진다고 할 때, 수학여행에 참석하는 학생의 비율은 몇 %인가요?`,
      solution: `참석하는 학생은 ${total} - ${abs} = ${total - abs}(명)이므로 (${total - abs} ÷ ${total}) × 100 = ${attPct} %입니다.`
    };
  });

  // [57] E6_61_U4_기본3_20
  reg('E6_61_U4_기본3_20', '기본3', '상', (rng) => {
    const monthly = rng.pick([50000, 100000]);
    const months = 24;
    const principal = monthly * months;
    const rate = rng.pick([2, 3, 4, 5]);
    const total = principal + (principal * rate) / 100;
    return {
      ...makeShort(String(rate)),
      question: `은성이는 매월 ${monthly / 10000}만 원씩 2년(24개월)간 저금하였습니다. 2년 후 찾은 금액이 ${total}원일 때, 저금한 금액에 대한 이자의 비율은 몇 %인가요? (숫자만 쓰세요.)`,
      solution: `저금한 금액은 ${monthly} × 24 = ${principal}(원), 이자는 ${total} - ${principal} = ${total - principal}(원)이므로 이자의 비율은 (${total - principal} ÷ ${principal}) × 100 = ${rate} %입니다.`
    };
  });

  // [58] E6_61_U4_기본4_01
  reg('E6_61_U4_기본4_01', '기본4', '중', (rng) => {
    const cases = [[125, 75], [120, 80], [150, 90], [140, 70], [160, 100]];
    const [apple, pear] = rng.pick(cases);
    const diff = apple - pear;
    const ratio = fracStr(apple, pear);
    const ans = `사과나무는 배나무보다 ${diff}그루 더 많고, 배나무 수의 ${ratio}배입니다.`;
    const dist = [
      `사과나무는 배나무보다 ${diff + 10}그루 더 많고, 배나무 수의 ${ratio}배입니다.`,
      `사과나무는 배나무보다 ${diff}그루 더 많고, 배나무 수의 ${fracStr(pear, apple)}배입니다.`,
      `배나무는 사과나무보다 ${diff}그루 더 많고, 사과나무 수의 ${ratio}배입니다.`,
      `사과나무는 배나무보다 ${diff - 10}그루 더 많고, 배나무 수의 ${ratio}배입니다.`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `어느 과수원에 사과나무 ${apple}그루와 배나무 ${pear}그루가 있습니다. 두 나무의 수를 뺄셈과 나눗셈으로 바르게 비교한 것은 어느 것인가요?`,
      solution: `뺄셈 비교: ${apple} - ${pear} = ${diff}(그루), 나눗셈 비교: ${apple} ÷ ${pear} = ${ratio}(배)입니다.`
    };
  });

  // [59] E6_61_U4_기본4_02 (QR single-answer MC)
  reg('E6_61_U4_기본4_02', '기본4', '하', (rng) => {
    const a = rng.int(4, 9), b = rng.int(11, 17);
    const ans = `${b}에 대한 ${a}의 비`;
    const dist = [
      `${a}에 대한 ${b}의 비`,
      `${b}와 ${a}의 비`,
      `${b}의 ${a}에 대한 비`,
      `${a + 1}과 ${b}의 비`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 중 '${a}와 ${b}의 비'와 같은 비는 어느 것인가요?`,
      solution: `'${a}와 ${b}의 비'는 ${a} : ${b}이며, '${ans}'와 같습니다.`
    };
  });

  // [60] E6_61_U4_기본4_03 (U122, U123)
  reg('E6_61_U4_기본4_03', '기본4', '하', (rng) => {
    const n = rng.pick([3, 4, 5]);
    const total1 = n * n;
    const shaded1 = (n * (n - 1)) / 2; // shadeDown: true
    const k2 = rng.pick([3, 4, 6, 7]);
    const all2 = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) all2.push([r, c]);
    const shaded2 = rng.pickN(all2, k2);
    const svg = composeSVGs([
      { label: '(1)', svg: renderTpl('U122', { n, side: 180, shadeDown: true }) },
      { label: '(2)', svg: renderTpl('U123', { rows: 2, cols: 5, cellW: 36, cellH: 36, shaded: shaded2 }) }
    ], { cols: 2, cellW: 210, cellH: 170 });
    const ans = `(1) ${shaded1} : ${total1}, (2) ${k2} : 10`;
    const dist = [
      `(1) ${total1} : ${shaded1}, (2) ${k2} : 10`,
      `(1) ${shaded1} : ${total1}, (2) 10 : ${k2}`,
      `(1) ${total1 - shaded1} : ${total1}, (2) ${k2} : 10`,
      `(1) ${shaded1} : ${total1}, (2) ${10 - k2} : 10`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림 (1)과 (2)에서 전체에 대한 색칠한 부분의 비를 차례대로 바르게 구한 것은 어느 것인가요?`,
      solution: `(1) 전체 ${total1}조각 중 ${shaded1}조각이 색칠되어 ${shaded1} : ${total1}, (2) 전체 10칸 중 ${k2}칸이 색칠되어 ${k2} : 10입니다.`
    };
  });

  // [61] E6_61_U4_기본4_04 (QR single-answer MC)
  reg('E6_61_U4_기본4_04', '기본4', '중', (rng) => {
    const lt1 = rng.pick(['35/41', '0.89', '7/9', '0.74', '11 : 15']);
    const gt1 = rng.pickN(['8.2', '5/4', '12 : 11', '1.35', '9/7', '15 : 13'], 4);
    const mc = makeMC(rng, lt1, gt1);
    return {
      ...mc,
      question: `다음 중 기준량이 비교하는 양보다 큰 것(비율이 1보다 작은 것)은 어느 것인가요?`,
      solution: `기준량이 비교하는 양보다 크면 비율이 1보다 작습니다. 따라서 ${lt1}입니다.`
    };
  });

  // [62] E6_61_U4_기본4_05
  reg('E6_61_U4_기본4_05', '기본4', '중', (rng) => {
    const cases = [[200, 96], [200, 80], [180, 80], [150, 60], [160, 72]];
    const [total, men] = rng.pick(cases);
    const women = total - men;
    const ans = fracStr(women, men);
    return {
      ...makeShort(ans),
      question: `어느 박물관의 입장객은 모두 ${total}명이었습니다. 이 중 남자가 ${men}명이었다면, 남자 입장객의 수에 대한 여자 입장객의 수의 비율을 기약분수(가분수)로 나타내세요. (예: 13/12)`,
      solution: `여자 입장객은 ${total} - ${men} = ${women}(명)이므로 비율은 ${women}/${men} = ${ans}입니다.`
    };
  });

  // [63] E6_61_U4_기본4_06
  reg('E6_61_U4_기본4_06', '기본4', '상', (rng) => {
    const t1 = rng.pick([8, 9, 10]); // 50m
    const t2 = rng.pick([17, 19, 21]).valueOf(); // 100m
    const faster = (t1 * 2 < t2) ? '예원' : '채안';
    return {
      ...makeShort(faster),
      question: `예원이는 50 m를 달리는 데 ${t1}초가 걸렸고, 채안이는 100 m를 달리는 데 ${t2}초가 걸렸습니다. 달린 거리에 대한 걸린 시간의 비율을 비교할 때, 더 빠르게 달린 사람의 이름을 쓰세요.`,
      solution: `100 m를 기준으로 비교하면 예원이는 ${t1 * 2}초, 채안이는 ${t2}초가 걸리는 빠르기이므로 ${faster}이가 더 빠릅니다.`
    };
  });

  // [64] E6_61_U4_기본4_07
  reg('E6_61_U4_기본4_07', '기본4', '중', (rng) => {
    const swap = rng.pick([true, false]);
    const badStmt = '비율 4/5를 소수로 나타내면 0.8이고, 이것을 백분율로 나타내면 8 %입니다.';
    const goodStmt = '3 : 8을 비율로 나타내면 3/8이고, 100을 곱하여 37.5 %로 나타낼 수 있습니다.';
    const ans = swap ? '㉡' : '㉠';
    return {
      ...makeShort(ans),
      question: `다음 중 잘못된 설명의 기호를 쓰세요.\n㉠ ${swap ? goodStmt : badStmt}\n㉡ ${swap ? badStmt : goodStmt}`,
      solution: `0.8 × 100 = 80 %이므로 잘못된 설명은 ${ans}입니다.`
    };
  });

  // [65] E6_61_U4_기본4_08
  reg('E6_61_U4_기본4_08', '기본4', '하', (rng) => {
    const a1 = rng.int(4, 12), a2 = rng.int(5, 14);
    const p1 = a1 * 4, p2 = a2 * 4;
    const ans = `(1) ${p1} %, (2) ${p2} %`;
    const dist = [
      `(1) ${a1 * 2} %, (2) ${p2} %`,
      `(1) ${p1} %, (2) ${a2 * 2} %`,
      `(1) ${p1 + 4} %, (2) ${p2} %`,
      `(1) ${p1} %, (2) ${p2 + 4} %`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `다음 두 비율을 백분율로 바르게 나타낸 것은 어느 것인가요?\n(1) ${a1}과 25의 비   (2) ${a2}/25`,
      solution: `(1) (${a1}/25) × 100 = ${p1} %, (2) (${a2}/25) × 100 = ${p2} %입니다.`
    };
  });

  // [66] E6_61_U4_기본4_09
  reg('E6_61_U4_기본4_09', '기본4', '중', (rng) => {
    const orig = rng.pick([2000, 4000, 5000, 8000]);
    const pct = rng.pick([5, 8, 10, 15, 20]);
    const disc = (orig * pct) / 100;
    const dist = [4, 5, 8, 10, 15, 20, 25].filter(x => x !== pct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `어느 음식점에서 ${orig}원짜리 음료를 사면 ${disc}원을 할인하여 준다고 합니다. 원래 음료 가격에 대한 할인 금액의 백분율은 얼마인가요?`,
      solution: `(${disc} ÷ ${orig}) × 100 = ${pct} %입니다.`
    };
  });

  // [67] E6_61_U4_기본4_10
  reg('E6_61_U4_기본4_10', '기본4', '상', (rng) => {
    const total = rng.pick([4000, 5000, 6000, 8000]);
    const pct = rng.pick([82, 85, 88, 90, 92, 94]);
    const voted = (total * pct) / 100;
    const dist = [80, 82, 85, 86, 88, 90, 92, 94, 96].filter(x => x !== pct).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${pct} %`, dist);
    return {
      ...mc,
      question: `어느 마을의 선거에서 ${total}명의 전체 인구 중 투표한 사람이 ${voted}명이었다면 투표율은 얼마인가요?`,
      solution: `(${voted} ÷ ${total}) × 100 = ${pct} %입니다.`
    };
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ITEMS;
  }
  if (global) {
    global.E6_UNIT4 = ITEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const C = (typeof require !== 'undefined') ? require('./core.js') : global.E6_CORE;
  const { makeRng, fmtDec, makeMC, makeShort, diff1to9, renderTpl, composeSVGs } = C;

  const UNIT = '5. 여러 가지 그래프';
  const ITEMS = {};

  function reg(id, sheet, origDiff, fn) {
    ITEMS[id] = {
      id,
      unit: UNIT,
      difficulty: diff1to9(sheet, origDiff),
      generate(seed) {
        const rng = makeRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          difficulty: diff1to9(sheet, origDiff),
          type: res.type,
          question: res.question,
          choices: res.choices || null,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  function makeTableLine(labels, counts, total, unitName) {
    return labels.map((l, i) => `${l} ${counts[i]}${unitName}`).join(', ') + ` (합계 ${total}${unitName})`;
  }

  // [01] E6_61_U5_기본1_01
  reg('E6_61_U5_기본1_01', '기본1', '하', (rng) => {
    const a = rng.int(32, 38) * 10 + rng.int(1, 9);
    const b = rng.int(21, 27) * 10 + rng.int(1, 9);
    const c = rng.int(41, 47) * 10 + rng.int(1, 9);
    const ra = Math.round(a / 10) * 10;
    const rb = Math.round(b / 10) * 10;
    const rc = Math.round(c / 10) * 10;
    const ans = `${ra}, ${rb}, ${rc}`;
    const dist = [
      `${ra + 10}, ${rb}, ${rc}`,
      `${ra}, ${rb - 10}, ${rc}`,
      `${ra}, ${rb}, ${rc + 10}`,
      `${ra - 10}, ${rb + 10}, ${rc}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `그림그래프로 나타내기 위해 다음 세 수를 반올림하여 십의 자리까지 바르게 나타낸 것은 어느 것인가요?\n[ 가: ${a},   나: ${b},   다: ${c} ]`,
      solution: `일의 자리 숫자가 5 이상이면 올림, 5 미만이면 버림하므로 ${ra}, ${rb}, ${rc}입니다.`
    };
  });

  // [02] E6_61_U5_기본1_03
  reg('E6_61_U5_기본1_03', '기본1', '하', (rng) => {
    const isBand = rng.pick([true, false]);
    return {
      ...makeShort(isBand ? '띠그래프' : '원그래프'),
      question: isBand
        ? `전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프를 무엇이라고 하나요?`
        : `전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프를 무엇이라고 하나요?`,
      solution: isBand
        ? `전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프를 띠그래프라고 합니다.`
        : `전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프를 원그래프라고 합니다.`
    };
  });

  // [03] E6_61_U5_기본1_04
  reg('E6_61_U5_기본1_04', '기본1', '중', (rng) => {
    const sets = [[10, 5, 8, 2], [9, 6, 7, 3], [11, 5, 6, 3], [8, 7, 6, 4]];
    const counts = rng.pick(sets);
    const pcts = counts.map(c => c * 4);
    const labels = ['피아노', '바이올린', '우쿨렐레', '오카리나'];
    const ans = pcts.map(p => `${p}%`).join(', ');
    const dist = [
      `${pcts[0] + 4}%, ${pcts[1] - 4}%, ${pcts[2]}%, ${pcts[3]}%`,
      `${counts[0]}%, ${counts[1]}%, ${counts[2]}%, ${counts[3]}%`,
      `${pcts[0]}%, ${pcts[1] + 4}%, ${pcts[2] - 4}%, ${pcts[3]}%`,
      `${pcts[0] - 4}%, ${pcts[1]}%, ${pcts[2] + 4}%, ${pcts[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `지원이네 반 학생 25명이 좋아하는 악기별 학생 수가 [${makeTableLine(labels, counts, 25, '명')}]일 때, 각 악기별 백분율을 차례대로 구한 것은 어느 것인가요?`,
      solution: `전체 25명이므로 학생 수에 4를 곱하면 백분율이 됩니다. 따라서 ${ans}입니다.`
    };
  });

  // [04] E6_61_U5_기본1_05
  reg('E6_61_U5_기본1_05', '기본1', '중', (rng) => {
    const ans = '전체에 대한 각 항목이 차지하는 비율을 한눈에 쉽게 비교할 수 있다.';
    const dist = [
      '시간의 흐름에 따라 자료가 변하는 모습을 가장 잘 알 수 있다.',
      '각 항목의 정확한 실제 수량을 계산 없이 바로 읽을 수 있다.',
      '백분율의 합계가 항상 100을 넘어도 나타낼 수 있다.',
      '자료의 크기가 작은 항목부터 반드시 왼쪽에 그려야 한다.'
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `자료를 띠그래프로 나타내면 좋은 점으로 가장 알맞은 설명은 어느 것인가요?`,
      solution: `띠그래프는 전체에 대한 각 부분의 비율과 항목끼리의 비율 크기를 한눈에 비교하기 쉽다는 장점이 있습니다.`
    };
  });

  // [05] E6_61_U5_기본1_06
  reg('E6_61_U5_기본1_06', '기본1', '중', (rng) => {
    const sets = [[12, 9, 6, 3], [15, 6, 6, 3], [9, 9, 6, 6], [12, 6, 9, 3]];
    const counts = rng.pick(sets);
    const pcts = counts.map(c => Math.round((c / 30) * 100));
    const labels = ['분홍', '파랑', '초록', '노랑'];
    const ans = pcts.map(p => `${p}%`).join(', ');
    const dist = [
      `${pcts[0] + 5}%, ${pcts[1] - 5}%, ${pcts[2]}%, ${pcts[3]}%`,
      `${pcts[0]}%, ${pcts[1] + 5}%, ${pcts[2] - 5}%, ${pcts[3]}%`,
      `${counts[0]}%, ${counts[1]}%, ${counts[2]}%, ${counts[3]}%`,
      `${pcts[0] - 10}%, ${pcts[1] + 10}%, ${pcts[2]}%, ${pcts[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `민서네 반 학생 30명이 좋아하는 색깔별 학생 수가 [${makeTableLine(labels, counts, 30, '명')}]일 때, 각 색깔별 백분율을 차례대로 구한 것은 어느 것인가요?`,
      solution: `각 학생 수를 30으로 나누고 100을 곱하면 ${ans}입니다.`
    };
  });

  // [06] E6_61_U5_기본1_07 (U124)
  reg('E6_61_U5_기본1_07', '기본1', '중', (rng) => {
    const sets = [[40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 20, 15], [50, 25, 15, 10]];
    const pcts = rng.pick(sets);
    const b1 = pcts[0], b2 = pcts[0] + pcts[1], b3 = b2 + pcts[2];
    const svg = renderTpl('U124', { title: '좋아하는 색깔별 학생 수', blankBar: true, barW: 340, barH: 36, showMinor1: false });
    const ans = `${b1} %, ${b2} %, ${b3} %`;
    const dist = [
      `${b1} %, ${b2 + 5} %, ${b3} %`,
      `${b1 - 5} %, ${b2} %, ${b3} %`,
      `${pcts[0]} %, ${pcts[1]} %, ${pcts[2]} %`,
      `${b1} %, ${b2} %, ${b3 + 5} %`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `좋아하는 색깔별 백분율이 분홍 ${pcts[0]}%, 파랑 ${pcts[1]}%, 초록 ${pcts[2]}%, 노랑 ${pcts[3]}%입니다. 그림의 띠그래프에 왼쪽부터 순서대로 칸을 나눌 때, 선을 그어야 하는 눈금의 위치는?`,
      solution: `누적 백분율은 ${b1}%, ${b1}+${pcts[1]}=${b2}%, ${b2}+${pcts[2]}=${b3}%이므로 ${ans} 위치에 선을 긋습니다.`
    };
  });

  // [07] E6_61_U5_기본1_08
  reg('E6_61_U5_기본1_08', '기본1', '하', (rng) => {
    const labels = rng.shuffle(['분홍', '파랑', '초록', '노랑']);
    const counts = [12, 9, 6, 3];
    return {
      ...makeShort(labels[1]),
      question: `민서네 반 학생들이 좋아하는 색깔을 조사한 결과가 [${makeTableLine(labels, counts, 30, '명')}]일 때, 두 번째로 많은 학생이 좋아하는 색깔을 쓰세요.`,
      solution: `학생 수가 ${counts[0]}명(${labels[0]}), ${counts[1]}명(${labels[1]}), ${counts[2]}명(${labels[2]}), ${counts[3]}명(${labels[3]})이므로 두 번째로 많은 색깔은 ${labels[1]}입니다.`
    };
  });

  // [08] E6_61_U5_기본1_09 (U125)
  reg('E6_61_U5_기본1_09', '기본1', '중', (rng) => {
    const pcts = rng.pick([[28, 17, 15, 34, 6], [30, 18, 14, 32, 6], [26, 20, 16, 32, 6]]);
    const svg = renderTpl('U125', {
      title: '종류별 음식점의 수', r: 74,
      segments: [
        { label: '한식', pct: pcts[0], color: '#f97316' },
        { label: '중식', pct: pcts[1], color: '#fde047' },
        { label: '일식', pct: pcts[2], color: '#38bdf8' },
        { label: '분식', pct: pcts[3], color: '#a3e635' },
        { label: '기타', pct: pcts[4], color: '#cbd5e1', outside: true }
      ]
    });
    const ans = '전체에 대한 각 부분의 비율을 한눈에 알기 쉽고, 항목끼리의 비율을 쉽게 비교할 수 있다.';
    const dist = [
      '두 그래프 모두 꺾은선으로 자료의 변화를 나타낸다.',
      '두 그래프 모두 각 항목의 실제 수량을 바로 읽을 수 있다.',
      '원그래프는 비율을, 띠그래프는 수량만을 나타낸다.',
      '두 그래프 모두 백분율의 합계가 100이 되지 않아도 된다.'
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림과 같은 원그래프와 띠그래프의 공통점으로 가장 알맞은 것은 어느 것인가요?`,
      solution: `원그래프와 띠그래프는 모두 전체에 대한 각 부분의 비율을 백분율로 나타내어 항목끼리의 비율을 쉽게 비교할 수 있습니다.`
    };
  });

  // [09] E6_61_U5_기본1_10 (U125)
  reg('E6_61_U5_기본1_10', '기본1', '하', (rng) => {
    const names = rng.shuffle(['한식', '중식', '일식', '분식']);
    const pcts = [34, 28, 17, 15, 6];
    const svg = renderTpl('U125', {
      title: '종류별 음식점의 수', r: 74,
      segments: [
        { label: names[0], pct: pcts[0], color: '#a3e635' },
        { label: names[1], pct: pcts[1], color: '#f97316' },
        { label: names[2], pct: pcts[2], color: '#fde047' },
        { label: names[3], pct: pcts[3], color: '#38bdf8' },
        { label: '기타', pct: pcts[4], color: '#cbd5e1', outside: true }
      ]
    });
    return {
      ...makeShort(names[0]),
      svg,
      question: `어느 도시의 종류별 음식점의 수를 조사한 원그래프를 보고, 음식점 수가 가장 많은 종류를 쓰세요.`,
      solution: `원그래프에서 차지하는 비율이 ${pcts[0]}%로 가장 큰 종류는 ${names[0]}입니다.`
    };
  });

  // [10] E6_61_U5_기본1_11 (U125)
  reg('E6_61_U5_기본1_11', '기본1', '중', (rng) => {
    const sets = [[28, 17, 15, 34, 6], [30, 18, 14, 32, 6], [26, 19, 15, 34, 6], [28, 16, 14, 36, 6]];
    const pcts = rng.pick(sets);
    const sum = pcts[1] + pcts[2];
    const svg = renderTpl('U125', {
      title: '종류별 음식점의 수', r: 74,
      segments: [
        { label: '한식', pct: pcts[0], color: '#f97316' },
        { label: '중식', pct: pcts[1], color: '#fde047' },
        { label: '일식', pct: pcts[2], color: '#38bdf8' },
        { label: '분식', pct: pcts[3], color: '#a3e635' },
        { label: '기타', pct: pcts[4], color: '#cbd5e1', outside: true }
      ]
    });
    const dist = [sum - 4, sum - 2, sum + 2, sum + 5].map(x => `${x} %`);
    const mc = makeMC(rng, `${sum} %`, dist);
    return {
      ...mc,
      svg,
      question: `원그래프를 보고, 중식 음식점과 일식 음식점의 전체 음식점 수에 대한 비율의 합은 몇 %인지 구하세요.`,
      solution: `중식 ${pcts[1]}%와 일식 ${pcts[2]}%를 더하면 ${pcts[1]} + ${pcts[2]} = ${sum} (%)입니다.`
    };
  });

  // [11] E6_61_U5_기본1_12
  reg('E6_61_U5_기본1_12', '기본1', '상', (rng) => {
    const sets = [[60, 72, 60, 48], [48, 84, 60, 48], [72, 60, 60, 48], [60, 96, 48, 36]];
    const counts = rng.pick(sets);
    const pcts = counts.map(c => Math.round((c / 240) * 100));
    const labels = ['강릉', '경주', '부산', '여수'];
    const ans = pcts.map(p => `${p}%`).join(', ');
    const dist = [
      `${pcts[0] + 5}%, ${pcts[1] - 5}%, ${pcts[2]}%, ${pcts[3]}%`,
      `${pcts[0]}%, ${pcts[1] + 5}%, ${pcts[2] - 5}%, ${pcts[3]}%`,
      `${pcts[0] - 5}%, ${pcts[1]}%, ${pcts[2] + 5}%, ${pcts[3]}%`,
      `${pcts[0]}%, ${pcts[1]}%, ${pcts[2] + 5}%, ${pcts[3] - 5}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `학생 240명이 가고 싶은 수학여행 장소를 조사한 결과가 [${makeTableLine(labels, counts, 240, '명')}]일 때, 각 장소별 백분율을 차례대로 구한 것은 어느 것인가요?`,
      solution: `각 학생 수를 240으로 나누고 100을 곱하면 ${ans}입니다.`
    };
  });

  // [12] E6_61_U5_기본1_13 (U126)
  reg('E6_61_U5_기본1_13', '기본1', '하', (rng) => {
    const sets = [[30, 25, 25, 20], [35, 25, 25, 15], [40, 25, 20, 15], [30, 30, 20, 20]];
    const pcts = rng.pick(sets);
    const b1 = pcts[0], b2 = pcts[0] + pcts[1], b3 = b2 + pcts[2];
    const svg = renderTpl('U126', { title: '가고 싶은 장소별 학생 수', r: 76, blankCircle: true, show1Ticks: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [
      `${b1}, ${b2 + 5}, ${b3}`,
      `${b1 - 5}, ${b2}, ${b3}`,
      `${pcts[0]}, ${pcts[1]}, ${pcts[2]}`,
      `${b1}, ${b2}, ${b3 + 5}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `경주 ${pcts[0]}%, 강릉 ${pcts[1]}%, 부산 ${pcts[2]}%, 여수 ${pcts[3]}%를 그림의 원그래프에 0에서 시계 방향으로 차례대로 나타낼 때, 선을 그어야 하는 눈금 숫자는?`,
      solution: `0부터 누적하면 ${b1}, ${b1}+${pcts[1]}=${b2}, ${b2}+${pcts[2]}=${b3} 위치에 선을 긋습니다.`
    };
  });

  // [13] E6_61_U5_기본1_14
  reg('E6_61_U5_기본1_14', '기본1', '하', (rng) => {
    const places = rng.shuffle(['강릉', '경주', '부산', '여수']);
    const counts = [60, 60, 72, 48];
    const ans = `${places[0]}, ${places[1]}`;
    const dist = [
      `${places[0]}, ${places[2]}`,
      `${places[1]}, ${places[3]}`,
      `${places[2]}, ${places[3]}`,
      `${places[0]}, ${places[3]}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `가고 싶은 장소별 학생 수가 [${makeTableLine(places, counts, 240, '명')}]일 때, 가고 싶은 학생 수가 같은 두 장소는 어디와 어디인가요?`,
      solution: `${places[0]}과 ${places[1]}이 모두 60명(25%)으로 같습니다.`
    };
  });

  // [14] E6_61_U5_기본1_15 (U127)
  reg('E6_61_U5_기본1_15', '기본1', '하', (rng) => {
    const foods = rng.shuffle(['불고기', '비빔밥', '김치찌개', '제육볶음', '된장찌개']);
    const pcts = [30, 28, 25, 12, 5];
    const svg = renderTpl('U127', {
      title: '음식별 판매량', barW: 360, barH: 44, showMinor1: true,
      segments: [
        { label: foods[0], pct: pcts[0], color: '#f1f5f9' },
        { label: foods[1], pct: pcts[1], color: '#e2e8f0' },
        { label: foods[2], pct: pcts[2], color: '#cbd5e1' },
        { label: foods[3], pct: pcts[3], color: '#94a3b8', blankPct: true, callout: true },
        { label: foods[4], pct: pcts[4], color: '#64748b', callout: true }
      ]
    });
    return {
      ...makeShort(foods[4]),
      svg,
      question: `어느 식당의 음식별 판매량을 나타낸 띠그래프를 보고, 가장 적게 팔린 음식의 이름을 쓰세요.`,
      solution: `차지하는 비율이 ${pcts[4]}%로 가장 작은 음식은 ${foods[4]}입니다.`
    };
  });

  // [15] E6_61_U5_기본1_16 (U127)
  reg('E6_61_U5_기본1_16', '기본1', '중', (rng) => {
    const sets = [[30, 28, 25, 12, 5], [32, 26, 24, 13, 5], [30, 27, 25, 11, 7], [28, 26, 24, 14, 8]];
    const p = rng.pick(sets);
    const svg = renderTpl('U127', {
      title: '음식별 판매량', barW: 360, barH: 44, showMinor1: true,
      segments: [
        { label: '불고기', pct: p[0], color: '#f1f5f9' },
        { label: '비빔밥', pct: p[1], color: '#e2e8f0' },
        { label: '김치찌개', pct: p[2], color: '#cbd5e1' },
        { label: '제육볶음', pct: p[3], color: '#94a3b8', blankPct: true, callout: true },
        { label: '된장찌개', pct: p[4], color: '#64748b', callout: true }
      ]
    });
    const dist = [10, 11, 12, 13, 14, 15, 16].filter(x => x !== p[3]).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${p[3]} %`, dist);
    return {
      ...mc,
      svg,
      question: `띠그래프에서 제육볶음의 판매량은 전체의 몇 %인가요?`,
      solution: `100 - (${p[0]} + ${p[1]} + ${p[2]} + ${p[4]}) = ${p[3]} (%)입니다.`
    };
  });

  // [16] E6_61_U5_기본1_17 (U127)
  reg('E6_61_U5_기본1_17', '기본1', '상', (rng) => {
    const total = rng.pick([200, 300, 400]);
    const p = rng.pick([[30, 28, 25, 12, 5], [30, 26, 24, 15, 5], [32, 24, 25, 14, 5]]);
    const bibim = (total * p[1]) / 100;
    const kimchi = (total * p[2]) / 100;
    const svg = renderTpl('U127', {
      title: '음식별 판매량', barW: 360, barH: 44, showMinor1: true,
      segments: [
        { label: '불고기', pct: p[0], color: '#f1f5f9' },
        { label: '비빔밥', pct: p[1], color: '#e2e8f0' },
        { label: '김치찌개', pct: p[2], color: '#cbd5e1' },
        { label: '제육볶음', pct: p[3], color: '#94a3b8', blankPct: true, callout: true },
        { label: '된장찌개', pct: p[4], color: '#64748b', callout: true }
      ]
    });
    return {
      ...makeShort(String(kimchi)),
      svg,
      question: `띠그래프에서 오늘 팔린 비빔밥이 ${bibim}그릇이라면 김치찌개는 몇 그릇 팔렸나요? (숫자만 쓰세요.)`,
      solution: `전체 판매량을 □그릇이라 하면 □ × (${p[1]}/100) = ${bibim}이므로 전체는 ${total}그릇입니다.\n따라서 김치찌개는 ${total} × (${p[2]}/100) = ${kimchi}(그릇)입니다.`
    };
  });

  // [17] E6_61_U5_기본1_18
  reg('E6_61_U5_기본1_18', '기본1', '중', (rng) => {
    const goods = [
      '우리 반 친구들이 좋아하는 과일별 학생 수 비율',
      '우리 학교 학생들이 장래 희망으로 꼽은 직업별 비율',
      '어느 마을의 종류별 재활용품 배출량 비율'
    ];
    const bads = [
      '하루 동안의 시간별 기온 변화',
      '월별 강수량의 변화 추이',
      '학년이 올라감에 따른 민수의 키 변화',
      '일주일 동안의 날짜별 미세먼지 농도 변화'
    ];
    const ans = rng.pick(goods);
    const mc = makeMC(rng, ans, bads);
    return {
      ...mc,
      question: `다음 중 원그래프로 나타내기에 가장 알맞은 자료는 어느 것인가요?`,
      solution: `원그래프는 전체에 대한 각 항목의 비율을 비교할 때 알맞으므로 '${ans}'가 가장 알맞습니다.`
    };
  });

  // [18] E6_61_U5_기본1_19
  reg('E6_61_U5_기본1_19', '기본1', '중', (rng) => {
    const sets = [[70, 50, 50, 30], [80, 50, 40, 30], [60, 60, 50, 30], [70, 60, 40, 30]];
    const counts = rng.pick(sets);
    const pcts = counts.map(c => c / 2);
    const labels = ['고추', '가지', '상추', '오이'];
    const ans = pcts.map(p => `${p}%`).join(', ');
    const dist = [
      `${pcts[0] + 5}%, ${pcts[1] - 5}%, ${pcts[2]}%, ${pcts[3]}%`,
      `${pcts[0]}%, ${pcts[1] + 5}%, ${pcts[2] - 5}%, ${pcts[3]}%`,
      `${counts[0]}%, ${counts[1]}%, ${counts[2]}%, ${counts[3]}%`,
      `${pcts[0] - 5}%, ${pcts[1]}%, ${pcts[2] + 5}%, ${pcts[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `마을 텃밭에 심은 모종 200그루가 [${makeTableLine(labels, counts, 200, '그루')}]일 때, 각 모종의 백분율을 차례대로 구한 것은 어느 것인가요?`,
      solution: `전체가 200그루이므로 모종 수를 2로 나누면 백분율이 됩니다. 따라서 ${ans}입니다.`
    };
  });

  // [19] E6_61_U5_기본1_20 (U124, U126)
  reg('E6_61_U5_기본1_20', '기본1', '상', (rng) => {
    const sets = [[35, 25, 25, 15], [40, 25, 20, 15], [30, 30, 25, 15]];
    const p = rng.pick(sets);
    const svg = composeSVGs([
      { label: '(1) 띠그래프', svg: renderTpl('U124', { title: '종류별 모종의 수', blankBar: true, barW: 320, barH: 34, showMinor1: false }) },
      { label: '(2) 원그래프', svg: renderTpl('U126', { title: '종류별 모종의 수', r: 64, blankCircle: true, show1Ticks: false }) }
    ], { cols: 2, cellW: 230, cellH: 150 });
    const b1 = p[0], b2 = p[0] + p[1], b3 = b2 + p[2];
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1 + 5}, ${b2}, ${b3}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `고추 ${p[0]}%, 가지 ${p[1]}%, 상추 ${p[2]}%, 오이 ${p[3]}%를 그림의 띠그래프와 원그래프에 차례대로 나타낼 때, 항목을 나누는 눈금의 숫자는?`,
      solution: `누적 백분율에 따라 ${b1}, ${b2}, ${b3} 위치에 선을 긋습니다.`
    };
  });

  // [20] E6_61_U5_기본2_01
  reg('E6_61_U5_기본2_01', '기본2', '하', (rng) => {
    const c = rng.pick([120, 150, 180, 200]);
    const mult = rng.pick([2, 3, 4]);
    const b = c * mult;
    return {
      ...makeShort(String(mult)),
      question: `지역별 쌀 생산량을 조사한 결과 나 지역은 ${b}톤, 다 지역은 ${c}톤이었습니다. 나 지역의 쌀 생산량은 다 지역 쌀 생산량의 몇 배인가요? (숫자만 쓰세요.)`,
      solution: `${b} ÷ ${c} = ${mult}(배)입니다.`
    };
  });

  // [21] E6_61_U5_기본2_03
  reg('E6_61_U5_기본2_03', '기본2', '하', (rng) => {
    const mode = rng.pick([0, 1]);
    return {
      ...makeShort(mode === 0 ? '띠그래프' : '원그래프'),
      question: mode === 0
        ? `전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프의 이름을 쓰세요.`
        : `전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프의 이름을 쓰세요.`,
      solution: mode === 0 ? `띠그래프입니다.` : `원그래프입니다.`
    };
  });

  // [22] E6_61_U5_기본2_04
  reg('E6_61_U5_기본2_04', '기본2', '중', (rng) => {
    const sets = [[8, 6, 5, 6], [9, 6, 5, 5], [10, 5, 6, 4], [7, 8, 5, 5]];
    const counts = rng.pick(sets);
    const pcts = counts.map(c => c * 4);
    const labels = ['사과', '딸기', '포도', '바나나'];
    const ans = `${pcts[0]}%, ${pcts[1]}%, ${pcts[2]}%`;
    const dist = [
      `${pcts[0] + 4}%, ${pcts[1] - 4}%, ${pcts[2]}%`,
      `${pcts[0]}%, ${pcts[1] + 4}%, ${pcts[2] - 4}%`,
      `${counts[0]}%, ${counts[1]}%, ${counts[2]}%`,
      `${pcts[0] - 4}%, ${pcts[1]}%, ${pcts[2] + 4}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `학생 25명이 좋아하는 과일을 조사한 결과가 [${makeTableLine(labels, counts, 25, '명')}]일 때, 사과, 딸기, 포도의 백분율을 차례대로 구한 것은?`,
      solution: `전체 25명이므로 각 학생 수에 4를 곱하면 ${ans}입니다.`
    };
  });

  // [23] E6_61_U5_기본2_05
  reg('E6_61_U5_기본2_05', '기본2', '하', (rng) => {
    const sets = [[36, 28, 20, 16], [32, 24, 24, 20], [40, 24, 20, 16], [34, 26, 22, 18]];
    const p = rng.pick(sets);
    const dist = [10, 15, 16, 20, 22, 24, 26, 28, 30].filter(x => x !== p[1]).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${p[1]} %`, dist);
    return {
      ...mc,
      question: `좋아하는 과일별 백분율이 사과 ${p[0]}%, 딸기 ${p[1]}%, 포도 ${p[2]}%, 바나나 ${p[3]}%일 때, 두 번째로 많은 학생이 좋아하는 과일은 전체의 몇 %인가요?`,
      solution: `백분율이 큰 순서대로 나열하면 ${p[0]}%, ${p[1]}%, ${p[2]}%, ${p[3]}%이므로 두 번째는 ${p[1]} %입니다.`
    };
  });

  // [24] E6_61_U5_기본2_06
  reg('E6_61_U5_기본2_06', '기본2', '중', (rng) => {
    const sets = [[50, 40, 60, 30, 20], [40, 50, 60, 30, 20], [60, 40, 50, 30, 20]];
    const c = rng.pick(sets);
    const p = c.map(x => x / 2);
    const ans = `운동 ${c[2]}명, 미술 ${p[1]}%, 운동 ${p[2]}%, 악기 ${p[3]}%, 요리 ${p[4]}%`;
    const dist = [
      `운동 ${c[2] + 10}명, 미술 ${p[1]}%, 운동 ${p[2]}%, 악기 ${p[3]}%, 요리 ${p[4]}%`,
      `운동 ${c[2]}명, 미술 ${p[1] + 5}%, 운동 ${p[2] - 5}%, 악기 ${p[3]}%, 요리 ${p[4]}%`,
      `운동 ${c[2]}명, 미술 ${p[1]}%, 운동 ${p[2]}%, 악기 ${p[3] + 5}%, 요리 ${p[4] - 5}%`,
      `운동 ${c[2] - 10}명, 미술 ${p[1]}%, 운동 ${p[2]}%, 악기 ${p[3]}%, 요리 ${p[4]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `규태네 학교 방과후 수업 학생 200명 중 영어 ${c[0]}명(${p[0]}%), 미술 ${c[1]}명, 운동 □명, 악기 ${c[3]}명, 요리 ${c[4]}명입니다. 운동 학생 수와 미술·운동·악기·요리의 백분율을 바르게 구한 것은?`,
      solution: `운동 학생 수는 200 - (${c[0]}+${c[1]}+${c[3]}+${c[4]}) = ${c[2]}(명)이고, 전체 200명에 대한 백분율은 각각 ${p[1]}%, ${p[2]}%, ${p[3]}%, ${p[4]}%입니다.`
    };
  });

  // [25] E6_61_U5_기본2_07 (U124)
  reg('E6_61_U5_기본2_07', '기본2', '중', (rng) => {
    const sets = [[30, 25, 20, 15, 10], [35, 25, 20, 10, 10], [30, 25, 25, 10, 10]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2], b4 = b3 + p[3];
    const svg = renderTpl('U124', { title: '방과후 수업별 학생 수', blankBar: true, barW: 340, barH: 36, showMinor1: false });
    const ans = `${b1}, ${b2}, ${b3}, ${b4}`;
    const dist = [
      `${b1}, ${b2 + 5}, ${b3}, ${b4}`,
      `${b1 - 5}, ${b2}, ${b3}, ${b4}`,
      `${p[0]}, ${p[1]}, ${p[2]}, ${p[3]}`,
      `${b1}, ${b2}, ${b3 + 5}, ${b4}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `방과후 수업별 백분율이 운동 ${p[0]}%, 영어 ${p[1]}%, 미술 ${p[2]}%, 악기 ${p[3]}%, 요리 ${p[4]}%입니다. 그림의 띠그래프에 큰 항목부터 왼쪽에서 차례대로 나눌 때, 선을 긋는 눈금은?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}, ${b4}입니다.`
    };
  });

  // [26] E6_61_U5_기본2_08
  reg('E6_61_U5_기본2_08', '기본2', '하', (rng) => {
    const subs = rng.shuffle(['영어', '미술', '운동', '악기', '요리']);
    const counts = [60, 50, 40, 30, 20];
    const mc = makeMC(rng, subs[0], subs.slice(1));
    return {
      ...mc,
      question: `방과후 수업별 학생 수가 [${makeTableLine(subs, counts, 200, '명')}]일 때, 가장 많은 학생이 배우는 수업은 무엇인가요?`,
      solution: `학생 수가 ${counts[0]}명(30%)으로 가장 많은 수업은 ${subs[0]}입니다.`
    };
  });

  // [27] E6_61_U5_기본2_09 (U128)
  reg('E6_61_U5_기본2_09', '기본2', '중', (rng) => {
    const sets = [[8, 7, 4, 5, 1], [9, 6, 4, 5, 1], [8, 6, 5, 5, 1]];
    const c = rng.pick(sets);
    const p = c.map(x => x * 4);
    const svg = renderTpl('U128', {
      title: '가고 싶은 나라별 학생 수', r: 74,
      segments: [
        { label: '미국', pct: p[0], color: '#fb923c' },
        { label: '호주', pct: p[1], color: '#fde047' },
        { label: '일본', pct: p[2], color: '#38bdf8' },
        { label: '프랑스', pct: p[3], color: '#a3e635' },
        { label: '기타', pct: p[4], color: '#cbd5e1', outside: true }
      ]
    });
    const ans = `미국 ${c[0]}명(${p[0]}%), 기타 ${c[4]}명, 프랑스 ${p[3]}%`;
    const dist = [
      `미국 ${c[0] + 1}명(${p[0] + 4}%), 기타 ${c[4]}명, 프랑스 ${p[3]}%`,
      `미국 ${c[0]}명(${p[0]}%), 기타 ${c[4] + 1}명, 프랑스 ${p[3]}%`,
      `미국 ${c[0]}명(${p[0]}%), 기타 ${c[4]}명, 프랑스 ${p[3] + 4}%`,
      `미국 ${c[0] - 1}명(${p[0] - 4}%), 기타 ${c[4]}명, 프랑스 ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `학생 25명이 가고 싶은 나라를 조사한 원그래프를 보고, 빈칸(미국 학생 수와 백분율, 기타 학생 수, 프랑스 백분율)을 바르게 채운 것은?`,
      solution: `전체 25명이므로 미국은 25 × ${p[0]}/100 = ${c[0]}(명), 기타는 25 × ${p[4]}/100 = ${c[4]}(명), 프랑스는 ${p[3]}%입니다.`
    };
  });

  // [28] E6_61_U5_기본2_10 (U128)
  reg('E6_61_U5_기본2_10', '기본2', '하', (rng) => {
    const countries = rng.shuffle(['미국', '호주', '일본', '프랑스']);
    const p = [32, 28, 20, 16, 4];
    const svg = renderTpl('U128', {
      title: '가고 싶은 나라별 학생 수', r: 74,
      segments: [
        { label: countries[0], pct: p[0], color: '#fb923c' },
        { label: countries[1], pct: p[1], color: '#fde047' },
        { label: countries[2], pct: p[2], color: '#a3e635' },
        { label: countries[3], pct: p[3], color: '#38bdf8' },
        { label: '기타', pct: p[4], color: '#cbd5e1', outside: true }
      ]
    });
    return {
      ...makeShort(countries[0]),
      svg,
      question: `가고 싶은 나라별 학생 수를 나타낸 원그래프를 보고, 가장 많은 학생이 가고 싶어 하는 나라의 이름을 쓰세요.`,
      solution: `비율이 ${p[0]}%로 가장 큰 나라는 ${countries[0]}입니다.`
    };
  });

  // [29] E6_61_U5_기본2_11
  reg('E6_61_U5_기본2_11', '기본2', '중', (rng) => {
    const ans = '공통점은 전체에 대한 각 부분의 비율을 한눈에 알 수 있고, 차이점은 띠 모양과 원 모양으로 나타내는 형태가 다르다.';
    const dist = [
      '공통점은 시간에 따른 변화를 보여 주고, 차이점은 색깔의 개수이다.',
      '공통점은 실제 수량을 바로 읽을 수 있고, 차이점은 백분율의 합계이다.',
      '띠그래프만 비율을 나타내고, 원그래프는 수량만 나타낸다.',
      '원그래프는 항상 4개 항목만 나타낼 수 있고, 띠그래프는 제한이 없다.'
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `띠그래프와 원그래프의 공통점과 차이점을 바르게 설명한 것은 어느 것인가요?`,
      solution: `두 그래프 모두 전체에 대한 각 부분의 비율을 백분율로 나타내며, 띠 모양과 원 모양이라는 형태의 차이가 있습니다.`
    };
  });

  // [30] E6_61_U5_기본2_12
  reg('E6_61_U5_기본2_12', '기본2', '중', (rng) => {
    const sets = [[300, 350, 250, 100], [320, 330, 200, 150], [280, 370, 250, 100], [350, 300, 200, 150]];
    const c = rng.pick(sets);
    const p = c.map(x => x / 10);
    const labels = ['종이', '플라스틱', '캔', '유리'];
    const ans = p.map(x => `${x}%`).join(', ');
    const dist = [
      `${p[0] + 5}%, ${p[1] - 5}%, ${p[2]}%, ${p[3]}%`,
      `${p[0]}%, ${p[1] + 5}%, ${p[2] - 5}%, ${p[3]}%`,
      `${p[0] - 5}%, ${p[1]}%, ${p[2] + 5}%, ${p[3]}%`,
      `${p[0]}%, ${p[1]}%, ${p[2] + 5}%, ${p[3] - 5}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `재활용품 배출량 1000 kg이 [${makeTableLine(labels, c, 1000, ' kg')}]일 때, 각 종류별 백분율을 차례대로 구한 것은?`,
      solution: `전체 1000 kg이므로 배출량을 10으로 나누면 백분율이 됩니다. 따라서 ${ans}입니다.`
    };
  });

  // [31] E6_61_U5_기본2_13 (U126)
  reg('E6_61_U5_기본2_13', '기본2', '상', (rng) => {
    const sets = [[35, 30, 25, 10], [40, 30, 20, 10], [35, 25, 25, 15]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U126', { title: '재활용품 종류별 배출량', r: 76, blankCircle: true, show1Ticks: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 5}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `플라스틱 ${p[0]}%, 종이 ${p[1]}%, 캔 ${p[2]}%, 유리 ${p[3]}%를 그림의 원그래프에 0에서 시계 방향으로 차례대로 나타낼 때, 선을 그어야 하는 눈금 숫자는?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [32] E6_61_U5_기본2_14
  reg('E6_61_U5_기본2_14', '기본2', '중', (rng) => {
    const glass = rng.pick([100, 120, 150]);
    const mult = rng.pick([2, 3, 4]);
    const paper = glass * mult;
    return {
      ...makeShort(String(mult)),
      question: `재활용품 배출량 조사에서 종이는 ${paper} kg, 유리는 ${glass} kg이 배출되었습니다. 종이의 배출량은 유리 배출량의 몇 배인가요? (숫자만 쓰세요.)`,
      solution: `${paper} ÷ ${glass} = ${mult}(배)입니다.`
    };
  });

  // [33] E6_61_U5_기본2_15 (U129)
  reg('E6_61_U5_기본2_15', '기본2', '하', (rng) => {
    const jobs = rng.shuffle(['선생님', '운동선수', '디자이너', '의사']);
    const p = [30, 25, 20, 15, 10];
    const svg = renderTpl('U129', {
      title: '장래 희망별 학생 수', r: 84, show1Ticks: false,
      segments: [
        { label: jobs[0], pct: p[0], color: '#ffffff' },
        { label: jobs[1], pct: p[1], color: '#e5e7eb' },
        { label: jobs[2], pct: p[2], color: '#d1d5db' },
        { label: jobs[3], pct: p[3], color: '#9ca3af', outside: true },
        { label: '기타', pct: p[4], color: '#6b7280', outside: true }
      ]
    });
    return {
      ...makeShort(jobs[0]),
      svg,
      question: `장래 희망별 학생 수를 나타낸 원그래프를 보고, 되고 싶은 학생이 가장 많은 장래 희망을 쓰세요.`,
      solution: `차지하는 비율이 ${p[0]}%로 가장 큰 장래 희망은 ${jobs[0]}입니다.`
    };
  });

  // [34] E6_61_U5_기본2_16 (U129)
  reg('E6_61_U5_기본2_16', '기본2', '하', (rng) => {
    const sets = [[30, 25, 20, 15, 10], [35, 20, 20, 15, 10], [30, 30, 15, 15, 10], [25, 20, 25, 20, 10]];
    const p = rng.pick(sets);
    const svg = renderTpl('U129', {
      title: '장래 희망별 학생 수', r: 76, show1Ticks: false,
      segments: [
        { label: '선생님', pct: p[0], color: '#ffffff' },
        { label: '운동선수', pct: p[1], color: '#e5e7eb' },
        { label: '디자이너', pct: p[2], color: '#d1d5db' },
        { label: '의사', pct: p[3], color: '#9ca3af' },
        { label: '기타', pct: p[4], color: '#6b7280', outside: false }
      ]
    });
    const dist = [8, 10, 15, 20, 25, 30, 35].filter(x => x !== p[1]).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${p[1]} %`, dist);
    return {
      ...mc,
      svg,
      question: `원그래프에서 장래 희망이 운동선수인 학생은 전체의 몇 %인가요?`,
      solution: `원그래프에서 운동선수가 차지하는 비율은 ${p[1]} %입니다.`
    };
  });

  // [35] E6_61_U5_기본2_17 (U129)
  reg('E6_61_U5_기본2_17', '기본2', '상', (rng) => {
    const p = [30, 25, 20, 15, 10];
    const total = rng.pick([400, 500, 600, 700, 800, 900]);
    const designer = (total * p[2]) / 100;
    const svg = renderTpl('U129', {
      title: '장래 희망별 학생 수', r: 76, show1Ticks: false,
      segments: [
        { label: '선생님', pct: p[0], color: '#ffffff' },
        { label: '운동선수', pct: p[1], color: '#e5e7eb' },
        { label: '디자이너', pct: p[2], color: '#d1d5db' },
        { label: '의사', pct: p[3], color: '#9ca3af' },
        { label: '기타', pct: p[4], color: '#6b7280', outside: false }
      ]
    });
    return {
      ...makeShort(String(total)),
      svg,
      question: `원그래프에서 디자이너가 되고 싶은 학생 수가 ${designer}명일 때, 전체 학생 수는 몇 명인가요? (숫자만 쓰세요.)`,
      solution: `디자이너는 전체의 ${p[2]}%이므로 전체 학생 수는 ${designer} ÷ (${p[2]}/100) = ${total}(명)입니다.`
    };
  });

  // [36] E6_61_U5_기본2_18
  reg('E6_61_U5_기본2_18', '기본2', '중', (rng) => {
    const sets = [[5, 8, 5, 2], [4, 9, 5, 2], [6, 7, 5, 2], [5, 7, 6, 2]];
    const c = rng.pick(sets);
    const p = c.map(x => x * 5);
    const ans = `축구 ${c[1]}명, 달리기 ${p[0]}%, 수영 ${p[2]}%, 스케이트 ${p[3]}%`;
    const dist = [
      `축구 ${c[1] + 1}명, 달리기 ${p[0]}%, 수영 ${p[2]}%, 스케이트 ${p[3]}%`,
      `축구 ${c[1]}명, 달리기 ${p[0] + 5}%, 수영 ${p[2] - 5}%, 스케이트 ${p[3]}%`,
      `축구 ${c[1]}명, 달리기 ${p[0]}%, 수영 ${p[2] + 5}%, 스케이트 ${p[3] - 5}%`,
      `축구 ${c[1] - 1}명, 달리기 ${p[0]}%, 수영 ${p[2]}%, 스케이트 ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `우리 반 학생 20명이 좋아하는 운동을 조사한 결과 달리기 ${c[0]}명, 축구 □명(${p[1]}%), 수영 ${c[2]}명, 스케이트 ${c[3]}명입니다. 축구 학생 수와 나머지 세 운동의 백분율을 바르게 구한 것은?`,
      solution: `축구는 20 - (${c[0]}+${c[2]}+${c[3]}) = ${c[1]}(명)이고, 전체 20명이므로 각 학생 수에 5를 곱해 백분율을 구합니다.`
    };
  });

  // [37] E6_61_U5_기본2_19 (U124)
  reg('E6_61_U5_기본2_19', '기본2', '중', (rng) => {
    const sets = [[40, 25, 25, 10], [45, 25, 20, 10], [35, 30, 25, 10]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U124', { title: '좋아하는 운동별 학생 수', blankBar: true, barW: 340, barH: 36, showMinor1: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 5}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `축구 ${p[0]}%, 달리기 ${p[1]}%, 수영 ${p[2]}%, 스케이트 ${p[3]}%를 그림의 띠그래프에 왼쪽부터 차례대로 나타낼 때, 칸을 나누는 눈금 숫자는?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [38] E6_61_U5_기본2_20 (U126)
  reg('E6_61_U5_기본2_20', '기본2', '상', (rng) => {
    const sets = [[40, 25, 25, 10], [45, 25, 20, 10], [35, 30, 25, 10]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U126', { title: '좋아하는 운동별 학생 수', r: 76, blankCircle: true, show1Ticks: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 5}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `축구 ${p[0]}%, 달리기 ${p[1]}%, 수영 ${p[2]}%, 스케이트 ${p[3]}%를 그림의 원그래프에 0부터 시계 방향으로 차례대로 나타낼 때, 선을 긋는 눈금 숫자는?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [39] E6_61_U5_기본3_01
  reg('E6_61_U5_기본3_01', '기본3', '중', (rng) => {
    const d = rng.pick([130, 150, 180, 210]);
    const diff = rng.pick([80, 110, 120, 140, 160]);
    const c = d + diff;
    return {
      ...makeShort(String(diff)),
      question: `마을별 닭의 수를 그림그래프로 조사한 결과 다 마을은 ${c}마리, 라 마을은 ${d}마리였습니다. 다 마을의 닭의 수는 라 마을보다 몇 마리 더 많은가요? (숫자만 쓰세요.)`,
      solution: `${c} - ${d} = ${diff}(마리) 더 많습니다.`
    };
  });

  // [40] E6_61_U5_기본3_02
  reg('E6_61_U5_기본3_02', '기본3', '하', (rng) => {
    const names = rng.shuffle(['가', '나', '다', '라']);
    const vals = [320, 270, 210, 140];
    return {
      ...makeShort(names[3]),
      question: `네 마을의 닭의 수가 [${names.map((n, i) => `${n} 마을 ${vals[i]}마리`).join(', ')}]일 때, 닭의 수가 가장 적은 마을의 기호를 쓰세요.`,
      solution: `닭의 수가 ${vals[3]}마리로 가장 적은 마을은 ${names[3]} 마을입니다.`
    };
  });

  // [41] E6_61_U5_기본3_03 (U130)
  reg('E6_61_U5_기본3_03', '기본3', '하', (rng) => {
    const sets = [[68, 62, 40, 30], [72, 58, 42, 28], [64, 60, 46, 30], [70, 56, 44, 30]];
    const c = rng.pick(sets);
    const p = c.map(x => x / 2);
    const labels = ['강아지', '고양이', '물고기', '햄스터'];
    const svg = renderTpl('U130', {
      title: '키우는 애완동물별 학생 수', barW: 360, barH: 44, showMinor1: true,
      segments: [
        { label: labels[0], pct: p[0], blankPct: true, color: '#bef264' },
        { label: labels[1], pct: p[1], blankPct: true, color: '#d8b4fe' },
        { label: labels[2], pct: p[2], blankPct: true, color: '#fca5a5' },
        { label: labels[3], pct: p[3], blankPct: true, color: '#fdba74' }
      ]
    });
    const ans = p.map(x => `${x}%`).join(', ');
    const dist = [
      `${p[0] + 2}%, ${p[1] - 2}%, ${p[2]}%, ${p[3]}%`,
      `${p[0]}%, ${p[1] + 2}%, ${p[2] - 2}%, ${p[3]}%`,
      `${c[0]}%, ${c[1]}%, ${c[2]}%, ${c[3]}%`,
      `${p[0] - 2}%, ${p[1]}%, ${p[2] + 2}%, ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `학생 200명이 키우는 애완동물이 [${makeTableLine(labels, c, 200, '명')}]일 때, 각 항목의 백분율을 차례대로 구한 것은?`,
      solution: `전체 200명이므로 학생 수를 2로 나누면 ${ans}입니다.`
    };
  });

  // [42] E6_61_U5_기본3_04 (U130)
  reg('E6_61_U5_기본3_04', '기본3', '하', (rng) => {
    const pets = rng.shuffle(['강아지', '고양이', '물고기', '햄스터']);
    const p = [34, 31, 20, 15];
    const svg = renderTpl('U130', {
      title: '키우는 애완동물별 학생 수', barW: 360, barH: 44, showMinor1: true,
      segments: [
        { label: pets[0], pct: p[0], color: '#bef264' },
        { label: pets[1], pct: p[1], color: '#d8b4fe' },
        { label: pets[2], pct: p[2], color: '#fca5a5' },
        { label: pets[3], pct: p[3], color: '#fdba74' }
      ]
    });
    return {
      ...makeShort(pets[1]),
      svg,
      question: `띠그래프를 보고, 키우고 있는 학생이 두 번째로 많은 애완동물을 쓰세요.`,
      solution: `${pets[0]}(${p[0]}%) 다음으로 비율이 큰 애완동물은 ${pets[1]}(${p[1]}%)입니다.`
    };
  });

  // [43] E6_61_U5_기본3_05
  reg('E6_61_U5_기본3_05', '기본3', '중', (rng) => {
    const ans = '각 항목이 전체에서 차지하는 비율과 항목끼리의 비율을 쉽게 비교할 수 있다.';
    const dist = [
      '시간에 따른 수량의 증감 추세를 한눈에 볼 수 있다.',
      '항목별 실제 인원수를 계산하지 않고 바로 알 수 있다.',
      '백분율의 합을 100이 아닌 임의의 수로 정할 수 있다.',
      '항목의 개수가 2개일 때만 그릴 수 있다.'
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `자료를 띠그래프로 나타내면 좋은 점으로 알맞은 것은 어느 것인가요?`,
      solution: `띠그래프는 전체에 대한 각 부분의 비율과 항목끼리의 비율을 한눈에 비교하기 쉽습니다.`
    };
  });

  // [44] E6_61_U5_기본3_06
  reg('E6_61_U5_기본3_06', '기본3', '하', (rng) => {
    const sets = [[2, 8, 9, 6], [3, 7, 9, 6], [2, 7, 10, 6], [3, 8, 8, 6]];
    const c = rng.pick(sets);
    const p = c.map(x => x * 4);
    const ans = `${c[1]}명, ${p[1]}%, ${p[2]}%, ${p[3]}%`;
    const dist = [
      `${c[1] + 1}명, ${p[1]}%, ${p[2]}%, ${p[3]}%`,
      `${c[1]}명, ${p[1] + 4}%, ${p[2] - 4}%, ${p[3]}%`,
      `${c[1]}명, ${p[1]}%, ${p[2] + 4}%, ${p[3] - 4}%`,
      `${c[1] - 1}명, ${p[1]}%, ${p[2]}%, ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `학생 25명의 잠자는 시간을 조사한 결과 10시간 이상 ${c[0]}명(${p[0]}%), 9~10시간 □명, 8~9시간 ${c[2]}명, 8시간 미만 ${c[3]}명입니다. 9~10시간 학생 수와 나머지 세 항목의 백분율을 차례대로 구한 것은?`,
      solution: `9~10시간 학생 수는 25 - (${c[0]}+${c[2]}+${c[3]}) = ${c[1]}(명)이고, 각 학생 수에 4를 곱하면 ${p[1]}%, ${p[2]}%, ${p[3]}%입니다.`
    };
  });

  // [45] E6_61_U5_기본3_07 (U131)
  reg('E6_61_U5_기본3_07', '기본3', '중', (rng) => {
    const sets = [[36, 32, 24, 8], [40, 28, 24, 8], [36, 28, 24, 12]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U131', { title: '잠자는 시간별 학생 수', blankBar: true, barW: 360, barH: 36, showMinor1: true });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 4}, ${b3}`, `${b1 - 4}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 4}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `잠자는 시간별 백분율이 8~9시간 ${p[0]}%, 9~10시간 ${p[1]}%, 8시간 미만 ${p[2]}%, 10시간 이상 ${p[3]}%입니다. 그림의 띠그래프에 큰 항목부터 차례대로 선을 그을 때의 눈금은?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [46] E6_61_U5_기본3_08
  reg('E6_61_U5_기본3_08', '기본3', '하', (rng) => {
    const ranges = ['10시간 이상', '9시간~10시간', '8시간~9시간', '8시간 미만'];
    const bestIdx = rng.pick([1, 2]);
    const counts = bestIdx === 2 ? [2, 8, 9, 6] : [2, 10, 7, 6];
    const mc = makeMC(rng, ranges[bestIdx], [...ranges.filter((_, i) => i !== bestIdx), '7시간 미만']);
    return {
      ...mc,
      question: `잠자는 시간별 학생 수가 [${makeTableLine(ranges, counts, 25, '명')}]일 때, 가장 많은 학생이 잠자는 시간대는 어느 것인가요?`,
      solution: `학생 수가 ${counts[bestIdx]}명으로 가장 많은 시간대는 ${ranges[bestIdx]}입니다.`
    };
  });

  // [47] E6_61_U5_기본3_09 (U132)
  reg('E6_61_U5_기본3_09', '기본3', '중', (rng) => {
    const sets = [[8, 4, 5, 2, 1], [7, 5, 4, 3, 1], [9, 3, 5, 2, 1]];
    const c = rng.pick(sets);
    const p = c.map(x => x * 5);
    const svg = renderTpl('U132', {
      title: '좋아하는 간식별 학생 수', r: 74,
      segments: [
        { label: '빵', pct: p[0], color: '#f97316' },
        { label: '떡', pct: p[1], color: '#fde047' },
        { label: '과일', pct: p[2], color: '#38bdf8' },
        { label: '우유', pct: p[3], color: '#a3e635', outside: true },
        { label: '기타', pct: p[4], color: '#cbd5e1', outside: true }
      ]
    });
    const ans = `우유 ${c[3]}명, 빵 ${p[0]}%, 떡 ${p[1]}%, 과일 ${p[2]}%, 우유 ${p[3]}%`;
    const dist = [
      `우유 ${c[3] + 1}명, 빵 ${p[0]}%, 떡 ${p[1]}%, 과일 ${p[2]}%, 우유 ${p[3]}%`,
      `우유 ${c[3]}명, 빵 ${p[0] + 5}%, 떡 ${p[1] - 5}%, 과일 ${p[2]}%, 우유 ${p[3]}%`,
      `우유 ${c[3]}명, 빵 ${p[0]}%, 떡 ${p[1]}%, 과일 ${p[2] + 5}%, 우유 ${p[3] - 5}%`,
      `우유 ${c[3] - 1}명, 빵 ${p[0]}%, 떡 ${p[1]}%, 과일 ${p[2]}%, 우유 ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `학생 20명이 좋아하는 간식을 조사한 원그래프에서 빵 ${c[0]}명, 떡 ${c[1]}명, 과일 ${c[2]}명, 우유 □명, 기타 ${c[4]}명(${p[4]}%)입니다. 빈칸을 바르게 채운 것은?`,
      solution: `우유는 20 - (${c[0]}+${c[1]}+${c[2]}+${c[4]}) = ${c[3]}(명)이고, 전체 20명이므로 각 학생 수에 5를 곱해 백분율을 구합니다.`
    };
  });

  // [48] E6_61_U5_기본3_10
  reg('E6_61_U5_기본3_10', '기본3', '하', (rng) => {
    const isCircle = rng.pick([true, false]);
    return {
      ...makeShort(isCircle ? '원그래프' : '띠그래프'),
      question: isCircle
        ? `전체에 대한 각 부분의 비율을 원 모양에 나타낸 그래프를 무엇이라고 하나요?`
        : `전체에 대한 각 부분의 비율을 띠 모양에 나타낸 그래프를 무엇이라고 하나요?`,
      solution: isCircle ? `원그래프입니다.` : `띠그래프입니다.`
    };
  });

  // [49] E6_61_U5_기본3_11 (U132)
  reg('E6_61_U5_기본3_11', '기본3', '중', (rng) => {
    const snacks = rng.shuffle(['빵', '떡', '과일', '우유']);
    const p = [40, 25, 20, 10, 5];
    const svg = renderTpl('U132', {
      title: '좋아하는 간식별 학생 수', r: 74,
      segments: [
        { label: snacks[0], pct: p[0], color: '#f97316' },
        { label: snacks[1], pct: p[1], color: '#38bdf8' },
        { label: snacks[2], pct: p[2], color: '#fde047' },
        { label: snacks[3], pct: p[3], color: '#a3e635', outside: true },
        { label: '기타', pct: p[4], color: '#cbd5e1', outside: true }
      ]
    });
    const ans = `${snacks[1]}, ${p[1]} %`;
    const dist = [
      `${snacks[0]}, ${p[0]} %`,
      `${snacks[2]}, ${p[2]} %`,
      `${snacks[1]}, ${p[2]} %`,
      `${snacks[3]}, ${p[3]} %`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `원그래프를 보고, 좋아하는 학생 수가 두 번째로 많은 간식과 그 백분율을 바르게 짝지은 것은?`,
      solution: `가장 많은 간식은 ${snacks[0]}(${p[0]}%), 두 번째로 많은 간식은 ${snacks[1]}(${p[1]} %)입니다.`
    };
  });

  // [50] E6_61_U5_기본3_12
  reg('E6_61_U5_기본3_12', '기본3', '하', (rng) => {
    const sets = [[10, 20, 15, 5], [12, 18, 14, 6], [15, 16, 14, 5], [10, 22, 13, 5]];
    const c = rng.pick(sets);
    const p = c.map(x => x * 2);
    const labels = ['수영', '태권도', '줄넘기', '기타'];
    const ans = p.map(x => `${x}%`).join(', ');
    const dist = [
      `${p[0] + 2}%, ${p[1] - 2}%, ${p[2]}%, ${p[3]}%`,
      `${p[0]}%, ${p[1] + 2}%, ${p[2] - 2}%, ${p[3]}%`,
      `${c[0]}%, ${c[1]}%, ${c[2]}%, ${c[3]}%`,
      `${p[0] - 2}%, ${p[1]}%, ${p[2] + 2}%, ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `6학년 학생 50명이 배우고 있는 운동이 [${makeTableLine(labels, c, 50, '명')}]일 때, 각 운동의 백분율을 차례대로 구한 것은?`,
      solution: `전체 50명이므로 각 학생 수에 2를 곱하면 ${ans}입니다.`
    };
  });

  // [51] E6_61_U5_기본3_13 (U126)
  reg('E6_61_U5_기본3_13', '기본3', '상', (rng) => {
    const sets = [[40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 25, 10]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U126', { title: '배우고 있는 운동별 학생 수', r: 76, blankCircle: true, show1Ticks: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 5}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `태권도 ${p[0]}%, 줄넘기 ${p[1]}%, 수영 ${p[2]}%, 기타 ${p[3]}%를 그림의 원그래프에 0부터 시계 방향으로 차례대로 나타낼 때, 선을 긋는 눈금 숫자는?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [52] E6_61_U5_기본3_14
  reg('E6_61_U5_기본3_14', '기본3', '중', (rng) => {
    const etc = rng.pick([5, 6, 8]);
    const mult = rng.pick([2, 3, 4]);
    const swim = etc * mult;
    return {
      ...makeShort(String(mult)),
      question: `배우고 있는 운동 조사에서 수영은 ${swim}명, 기타는 ${etc}명입니다. 수영을 배우고 있는 학생 수는 기타 항목 학생 수의 몇 배인가요? (숫자만 쓰세요.)`,
      solution: `${swim} ÷ ${etc} = ${mult}(배)입니다.`
    };
  });

  // [53] E6_61_U5_기본3_15 (U133)
  reg('E6_61_U5_기본3_15', '기본3', '하', (rng) => {
    const cakes = rng.shuffle(['초콜릿', '생크림', '치즈', '과일']);
    const p = [35, 25, 20, 15, 5];
    const svg = renderTpl('U133', {
      title: '좋아하는 케이크별 학생 수', barW: 370, barH: 44, showMinor1: true,
      segments: [
        { label: cakes[0], pct: p[0], color: '#ffffff', inline: true },
        { label: cakes[1], pct: p[1], color: '#e5e7eb', inline: true },
        { label: cakes[2], pct: p[2], color: '#d1d5db', inline: true },
        { label: cakes[3], pct: p[3], color: '#9ca3af', blankPct: true },
        { label: '기타', pct: p[4], color: '#6b7280', callout: true }
      ]
    });
    return {
      ...makeShort(cakes[0]),
      svg,
      question: `좋아하는 케이크의 종류를 나타낸 띠그래프를 보고, 좋아하는 학생 수가 가장 많은 케이크의 종류를 쓰세요. (예: 초콜릿)`,
      solution: `비율이 ${p[0]}%로 가장 큰 케이크는 ${cakes[0]}입니다.`
    };
  });

  // [54] E6_61_U5_기본3_16 (U133)
  reg('E6_61_U5_기본3_16', '기본3', '상', (rng) => {
    const total = rng.pick([20, 40, 60, 80, 100]);
    const p = [35, 25, 20, 15, 5];
    const cheese = (total * p[2]) / 100;
    const svg = renderTpl('U133', {
      title: '좋아하는 케이크별 학생 수', barW: 370, barH: 44, showMinor1: true,
      segments: [
        { label: '초콜릿', pct: p[0], color: '#ffffff', inline: true },
        { label: '생크림', pct: p[1], color: '#e5e7eb', inline: true },
        { label: '치즈', pct: p[2], color: '#d1d5db', inline: true },
        { label: '과일', pct: p[3], color: '#9ca3af', blankPct: true },
        { label: '기타', pct: p[4], color: '#6b7280', callout: true }
      ]
    });
    return {
      ...makeShort(String(cheese)),
      svg,
      question: `띠그래프에서 전체 학생 수가 ${total}명일 때, 치즈 케이크를 좋아하는 학생은 몇 명인가요? (숫자만 쓰세요.)`,
      solution: `치즈 케이크는 전체의 ${p[2]}%이므로 ${total} × (${p[2]}/100) = ${cheese}(명)입니다.`
    };
  });

  // [55] E6_61_U5_기본3_17 (U133)
  reg('E6_61_U5_기본3_17', '기본3', '중', (rng) => {
    const sets = [[35, 25, 20, 15, 5], [32, 26, 20, 17, 5], [36, 24, 22, 13, 5], [34, 26, 20, 14, 6]];
    const p = rng.pick(sets);
    const svg = renderTpl('U133', {
      title: '좋아하는 케이크별 학생 수', barW: 370, barH: 44, showMinor1: true,
      segments: [
        { label: '초콜릿', pct: p[0], color: '#ffffff', inline: true },
        { label: '생크림', pct: p[1], color: '#e5e7eb', inline: true },
        { label: '치즈', pct: p[2], color: '#d1d5db', inline: true },
        { label: '과일', pct: p[3], color: '#9ca3af', blankPct: true },
        { label: '기타', pct: p[4], color: '#6b7280', callout: true }
      ]
    });
    const dist = [10, 12, 13, 14, 15, 17, 18, 20].filter(x => x !== p[3]).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${p[3]} %`, dist);
    return {
      ...mc,
      svg,
      question: `띠그래프에서 과일 케이크를 좋아하는 학생은 전체의 몇 %인가요?`,
      solution: `100 - (${p[0]} + ${p[1]} + ${p[2]} + ${p[4]}) = ${p[3]} (%)입니다.`
    };
  });

  // [56] E6_61_U5_기본3_18
  reg('E6_61_U5_기본3_18', '기본3', '중', (rng) => {
    const bad = rng.pick([
      '어느 지역의 월별 강수량 변화',
      '하루 동안의 시간별 기온 변화',
      '1년 동안의 월별 전기 사용량 변화'
    ]);
    const goods = [
      '지역별 쌀 생산량 비율',
      '일주일 동안의 독서 시간별 학생 수',
      '좋아하는 과일별 학생 수',
      '배우고 있는 악기별 학생 수'
    ];
    const mc = makeMC(rng, bad, goods);
    return {
      ...mc,
      question: `다음 중 띠그래프나 원그래프로 나타내기에 적당하지 않은 것은 어느 것인가요?`,
      solution: `'${bad}'는 시간의 흐름에 따른 연속적인 변화를 보여 주므로 꺾은선그래프로 나타내는 것이 적당합니다.`
    };
  });

  // [57] E6_61_U5_기본3_19 (U134)
  reg('E6_61_U5_기본3_19', '기본3', '상', (rng) => {
    const each = rng.pick([100, 150, 200]); // 남학생=여학생=each
    const gRead = rng.pick([20, 25, 30]), bRead = rng.pick([16, 20, 24]);
    const svg = renderTpl('U134', {
      r: 64,
      left: [
        { label: '보드게임', pct: 38, color: '#ffffff' },
        { label: '독서', pct: gRead, color: '#e5e7eb' },
        { label: '줄넘기', pct: 20, color: '#cbd5e1' },
        { label: '기타', pct: 42 - gRead, color: '#9ca3af' }
      ],
      right: [
        { label: '농구', pct: 40, color: '#ffffff' },
        { label: '줄넘기', pct: 28, color: '#e5e7eb' },
        { label: '독서', pct: bRead, color: '#cbd5e1' },
        { label: '기타', pct: 32 - bRead, color: '#9ca3af' }
      ]
    });
    const ans = Math.round((each * gRead) / 100) + Math.round((each * bRead) / 100);
    return {
      ...makeShort(String(ans)),
      svg,
      question: `6학년 학생 ${each * 2}명(여학생 ${each}명, 남학생 ${each}명)이 점심시간에 하고 싶은 활동을 조사한 원그래프(왼쪽: 여자, 오른쪽: 남자)입니다. 독서를 하고 싶어 하는 학생은 모두 몇 명인가요? (숫자만 쓰세요.)`,
      solution: `여학생은 ${each} × ${gRead}/100 = ${(each * gRead) / 100}(명), 남학생은 ${each} × ${bRead}/100 = ${(each * bRead) / 100}(명)이므로 모두 ${ans}명입니다.`
    };
  });

  // [58] E6_61_U5_기본3_20 (U134)
  reg('E6_61_U5_기본3_20', '기본3', '중', (rng) => {
    const each = 100;
    const gJump = rng.pick([18, 20, 22]);
    const bJump = gJump + rng.pick([6, 8, 10, 12]);
    const diff = bJump - gJump;
    const svg = renderTpl('U134', {
      r: 64,
      left: [
        { label: '보드게임', pct: 38, color: '#ffffff' },
        { label: '독서', pct: 25, color: '#e5e7eb' },
        { label: '줄넘기', pct: gJump, color: '#cbd5e1' },
        { label: '기타', pct: 37 - gJump, color: '#9ca3af' }
      ],
      right: [
        { label: '농구', pct: 40, color: '#ffffff' },
        { label: '줄넘기', pct: bJump, color: '#e5e7eb' },
        { label: '독서', pct: 20, color: '#cbd5e1' },
        { label: '기타', pct: 40 - bJump, color: '#9ca3af' }
      ]
    });
    const dist = [4, 5, 6, 8, 10, 12, 14, 16].filter(x => x !== diff).slice(0, 4).map(x => `${x}명`);
    const mc = makeMC(rng, `${diff}명`, dist);
    return {
      ...mc,
      svg,
      question: `6학년 학생 200명 중 남학생과 여학생 수가 각각 100명으로 같을 때(왼쪽: 여자, 오른쪽: 남자), 줄넘기를 하고 싶어 하는 남학생은 여학생보다 몇 명 더 많은가요?`,
      solution: `남학생은 ${bJump}명, 여학생은 ${gJump}명이므로 ${bJump} - ${gJump} = ${diff}(명) 더 많습니다.`
    };
  });

  // [59] E6_61_U5_기본4_01 (U135)
  reg('E6_61_U5_기본4_01', '기본4', '하', (rng) => {
    const spring = rng.int(24, 39);
    const summer = rng.int(21, 38);
    const fall = rng.int(22, 37);
    const winter = rng.int(15, 29);
    const svg = renderTpl('U135', {
      title: '태어난 계절별 학생 수',
      cells: [
        { label: '봄', tens: Math.floor(spring / 10), ones: spring % 10 },
        { label: '여름', tens: 0, ones: 0 },
        { label: '가을', tens: 0, ones: 0 },
        { label: '겨울', tens: 0, ones: 0 }
      ],
      unitTen: '10명', unitOne: '1명'
    });
    const t = Math.floor(summer / 10), o = summer % 10;
    const ans = `10명 그림 ${t}개, 1명 그림 ${o}개`;
    const dist = [
      `10명 그림 ${o}개, 1명 그림 ${t}개`,
      `10명 그림 ${t + 1}개, 1명 그림 ${o}개`,
      `10명 그림 ${t}개, 1명 그림 ${o + 1}개`,
      `10명 그림 ${Math.max(1, t - 1)}개, 1명 그림 ${o}개`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `태어난 계절별 학생 수가 봄 ${spring}명, 여름 ${summer}명, 가을 ${fall}명, 겨울 ${winter}명입니다. 그림그래프에 '여름'을 나타낼 때 필요한 그림의 개수는?`,
      solution: `여름은 ${summer}명이므로 10명 그림 ${t}개와 1명 그림 ${o}개가 필요합니다.`
    };
  });

  // [60] E6_61_U5_기본4_02
  reg('E6_61_U5_기본4_02', '기본4', '중', (rng) => {
    const sets = [[15, 20, 55, 10], [20, 25, 45, 10], [15, 25, 50, 10], [10, 30, 45, 15]];
    const p = rng.pick(sets);
    const mult = rng.pick([2, 3, 4]);
    const c = p.map(x => x * mult);
    const total = 100 * mult;
    const labels = ['가', '나', '다', '라'];
    const ans = p.map(x => `${x}%`).join(', ');
    const dist = [
      `${p[0] + 5}%, ${p[1] - 5}%, ${p[2]}%, ${p[3]}%`,
      `${p[0]}%, ${p[1] + 5}%, ${p[2] - 5}%, ${p[3]}%`,
      `${p[0]}%, ${p[1]}%, ${p[2] - 5}%, ${p[3] + 5}%`,
      `${p[0] - 5}%, ${p[1]}%, ${p[2] + 5}%, ${p[3]}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `마을 회장 선거의 후보자별 득표수가 [${makeTableLine(labels, c, total, '표')}]일 때, 후보 가, 나, 다, 라의 득표율을 차례대로 구한 것은?`,
      solution: `전체 ${total}표이므로 각 득표수를 ${mult}로 나누면 백분율이 되어 ${ans}입니다.`
    };
  });

  // [61] E6_61_U5_기본4_03 (U124)
  reg('E6_61_U5_기본4_03', '기본4', '중', (rng) => {
    const sets = [[55, 20, 15, 10], [50, 25, 15, 10], [45, 25, 20, 10]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U124', { title: '후보자별 득표수', blankBar: true, barW: 340, barH: 36, showMinor1: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 5}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `후보자별 득표율이 다 ${p[0]}%, 나 ${p[1]}%, 가 ${p[2]}%, 라 ${p[3]}%일 때, 그림의 띠그래프에 큰 항목부터 왼쪽에서 차례대로 선을 긋는 눈금은?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [62] E6_61_U5_기본4_04
  reg('E6_61_U5_기본4_04', '기본4', '하', (rng) => {
    const cands = rng.shuffle(['가', '나', '다', '라']);
    const p = [55, 20, 15, 10];
    return {
      ...makeShort(cands[0]),
      question: `마을 회장 선거에서 후보자별 득표율이 [${cands.map((x, i) => `${x} ${p[i]}%`).join(', ')}]일 때, 표를 가장 많이 얻은 후보의 기호를 쓰세요.`,
      solution: `득표율이 ${p[0]}%로 가장 높은 후보는 ${cands[0]}입니다.`
    };
  });

  // [63] E6_61_U5_기본4_05
  reg('E6_61_U5_기본4_05', '기본4', '상', (rng) => {
    const ans = '띠그래프는 비율을 띠 모양으로 나타내고, 원그래프는 비율을 원 모양으로 나타낸다.';
    const dist = [
      '띠그래프는 백분율을 사용하고, 원그래프는 소수만 사용한다.',
      '띠그래프는 항목의 합계가 100%이고, 원그래프는 360%이다.',
      '원그래프는 시간의 변화를 나타내고, 띠그래프는 수량의 크기를 나타낸다.',
      '띠그래프는 큰 항목부터, 원그래프는 반드시 작은 항목부터 그린다.'
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `띠그래프와 원그래프의 차이점으로 가장 알맞은 설명은 어느 것인가요?`,
      solution: `두 그래프 모두 전체에 대한 각 부분의 비율을 백분율로 나타내지만, 띠 모양과 원 모양이라는 표현 형태의 차이가 있습니다.`
    };
  });

  // [64] E6_61_U5_기본4_06
  reg('E6_61_U5_기본4_06', '기본4', '중', (rng) => {
    const sets = [[90, 210, 180, 120], [120, 180, 180, 120], [60, 240, 180, 120], [90, 240, 150, 120]];
    const c = rng.pick(sets);
    const p = c.map(x => x / 6);
    const labels = ['30분 미만', '30~60분', '60~90분', '90분 이상'];
    const ans = p.map(x => `${x}%`).join(', ');
    const dist = [
      `${p[0] + 5}%, ${p[1] - 5}%, ${p[2]}%, ${p[3]}%`,
      `${p[0]}%, ${p[1] + 5}%, ${p[2] - 5}%, ${p[3]}%`,
      `${p[0] - 5}%, ${p[1]}%, ${p[2] + 5}%, ${p[3]}%`,
      `${p[0]}%, ${p[1]}%, ${p[2] + 5}%, ${p[3] - 5}%`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `전교생 600명의 하루 독서 시간을 조사한 결과가 [${makeTableLine(labels, c, 600, '명')}]일 때, 각 항목의 백분율을 차례대로 구한 것은?`,
      solution: `전체 600명이므로 각 학생 수를 6으로 나누면 백분율이 되어 ${ans}입니다.`
    };
  });

  // [65] E6_61_U5_기본4_07 (U126)
  reg('E6_61_U5_기본4_07', '기본4', '중', (rng) => {
    const sets = [[35, 30, 20, 15], [40, 30, 20, 10], [40, 25, 20, 15]];
    const p = rng.pick(sets);
    const b1 = p[0], b2 = b1 + p[1], b3 = b2 + p[2];
    const svg = renderTpl('U126', { title: '하루 독서 시간별 학생 수', r: 76, blankCircle: true, show1Ticks: false });
    const ans = `${b1}, ${b2}, ${b3}`;
    const dist = [`${b1}, ${b2 + 5}, ${b3}`, `${b1 - 5}, ${b2}, ${b3}`, `${p[0]}, ${p[1]}, ${p[2]}`, `${b1}, ${b2}, ${b3 + 5}`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `독서 시간별 백분율이 30~60분 ${p[0]}%, 60~90분 ${p[1]}%, 90분 이상 ${p[2]}%, 30분 미만 ${p[3]}%일 때, 그림의 원그래프에 0부터 시계 방향으로 선을 긋는 눈금은?`,
      solution: `누적 백분율은 ${b1}, ${b2}, ${b3}입니다.`
    };
  });

  // [66] E6_61_U5_기본4_08
  reg('E6_61_U5_기본4_08', '기본4', '중', (rng) => {
    const sets = [[15, 35, 30, 20], [10, 35, 35, 20], [20, 35, 25, 20], [15, 30, 35, 20]];
    const p = rng.pick(sets);
    const sum = p[2] + p[3];
    const dist = [40, 45, 50, 55, 60, 65].filter(x => x !== sum).slice(0, 4).map(x => `${x} %`);
    const mc = makeMC(rng, `${sum} %`, dist);
    return {
      ...mc,
      question: `하루 독서 시간별 학생 수의 백분율이 30분 미만 ${p[0]}%, 30~60분 ${p[1]}%, 60~90분 ${p[2]}%, 90분 이상 ${p[3]}%일 때, 하루에 독서를 1시간(60분) 이상 하는 학생은 전체의 몇 %인가요?`,
      solution: `60~90분(${p[2]}%)과 90분 이상(${p[3]}%)을 합하면 ${p[2]} + ${p[3]} = ${sum} %입니다.`
    };
  });

  // [67] E6_61_U5_기본4_09 (U136)
  reg('E6_61_U5_기본4_09', '기본4', '중', (rng) => {
    const mult = rng.pick([2, 3]);
    const banana = mult === 2 ? 15 : 10;
    const apple = banana * mult;
    const orange = 25, kiwi = 20, etc = 100 - apple - orange - kiwi - banana;
    const svg = renderTpl('U136', {
      title: '종류별 주스 판매량', r: 84, show1Ticks: false,
      segments: [
        { label: '사과맛', pct: apple, color: '#ffffff' },
        { label: '오렌지맛', pct: orange, color: '#f3f4f6' },
        { label: '키위맛', pct: kiwi, color: '#d1d5db' },
        { label: '바나나맛', pct: banana, color: '#9ca3af', outside: true },
        { label: '기타', pct: etc, color: '#6b7280', outside: true }
      ]
    });
    return {
      ...makeShort(String(mult)),
      svg,
      question: `종류별 주스 판매량을 나타낸 원그래프를 보고, 사과맛 주스의 판매량은 바나나맛 주스 판매량의 몇 배인지 쓰세요. (숫자만 쓰세요.)`,
      solution: `사과맛은 ${apple}%, 바나나맛은 ${banana}%이므로 ${apple} ÷ ${banana} = ${mult}(배)입니다.`
    };
  });

  // [68] E6_61_U5_기본4_10 (U136)
  reg('E6_61_U5_기본4_10', '기본4', '상', (rng) => {
    const total = rng.pick([200, 300, 400, 500, 600]);
    const orange = rng.pick([20, 25, 30]);
    const apple = 30, kiwi = 20, banana = 40 - orange, etc = 10;
    const svg = renderTpl('U136', {
      title: '종류별 주스 판매량', r: 84, show1Ticks: false,
      segments: [
        { label: '사과맛', pct: apple, color: '#ffffff' },
        { label: '오렌지맛', pct: orange, color: '#f3f4f6' },
        { label: '키위맛', pct: kiwi, color: '#d1d5db' },
        { label: '바나나맛', pct: banana, color: '#9ca3af', outside: true },
        { label: '기타', pct: etc, color: '#6b7280', outside: true }
      ]
    });
    const ans = (total * orange) / 100;
    return {
      ...makeShort(String(ans)),
      svg,
      question: `원그래프에서 하루 동안의 전체 주스 판매량이 ${total}잔일 때, 오렌지맛 주스는 몇 잔 팔렸나요? (숫자만 쓰세요.)`,
      solution: `오렌지맛 주스는 전체의 ${orange}%이므로 ${total} × (${orange}/100) = ${ans}(잔)입니다.`
    };
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ITEMS;
  }
  if (global) {
    global.E6_UNIT5 = ITEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);

(function (global) {
  'use strict';
  const C = (typeof require !== 'undefined') ? require('./core.js') : global.E6_CORE;
  const { makeRng, fmtDec, makeMC, makeShort, diff1to9, renderTpl, composeSVGs, CIRCLED } = C;

  const UNIT = '6. 직육면체의 부피와 겉넓이';
  const ITEMS = {};

  function reg(id, sheet, origDiff, fn) {
    ITEMS[id] = {
      id,
      unit: UNIT,
      difficulty: diff1to9(sheet, origDiff),
      generate(seed) {
        const rng = makeRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          difficulty: diff1to9(sheet, origDiff),
          type: res.type,
          question: res.question,
          choices: res.choices || null,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  function cuboidP(w, d, h, unit, opts) {
    const o = opts || {};
    const mx = Math.max(w, d, h, 1);
    const wPx = Math.max(64, Math.min(124, Math.round((w / mx) * 116)));
    const hPx = Math.max(56, Math.min(124, Math.round((h / mx) * 116)));
    const dx = Math.max(32, Math.min(70, Math.round((d / mx) * 66)));
    const dy = -Math.round(dx * 0.71);
    return {
      wPx, hPx, dx, dy,
      wLabel: o.wBlank ? '' : (o.wLabel !== undefined ? o.wLabel : `${w} ${unit}`),
      dLabel: o.dBlank ? '' : (o.dLabel !== undefined ? o.dLabel : `${d} ${unit}`),
      hLabel: o.hBlank ? '' : (o.hLabel !== undefined ? o.hLabel : `${h} ${unit}`),
      wBlank: !!o.wBlank,
      dBlank: !!o.dBlank,
      hBlank: !!o.hBlank,
      blankUnit: unit
    };
  }

  function netP(w, d, h, unit, hSide) {
    const mx = Math.max(w, d, h, 1);
    const wPx = Math.max(54, Math.min(92, Math.round((w / mx) * 86)));
    const dPx = Math.max(36, Math.min(54, Math.round((d / mx) * 50)));
    const hPx = Math.max(38, Math.min(76, Math.round((h / mx) * 64)));
    return {
      wPx, dPx, hPx,
      wLabel: `${w} ${unit}`, dLabel: `${d} ${unit}`, hLabel: `${h} ${unit}`,
      hSide: hSide || 'left'
    };
  }

  function surfArea(w, d, h) {
    return 2 * (w * d + d * h + h * w);
  }

  // [01] E6_61_U6_기본1_01
  reg('E6_61_U6_기본1_01', '기본1', '하', (rng) => {
    const w = rng.int(4, 7), d = rng.int(3, 6);
    const h1 = rng.int(3, 5), h2 = h1 + rng.int(2, 4);
    const swap = rng.pick([true, false]);
    const a = swap ? [w, d, h2] : [w, d, h1];
    const b = swap ? [w, d, h1] : [w, d, h2];
    const ans = swap ? '㉠' : '㉡';
    return {
      ...makeShort(ans),
      question: `두 상자 ㉠, ㉡의 크기가 다음과 같을 때, 부피가 더 큰 상자의 기호를 쓰세요.\n• ㉠: 가로 ${a[0]} cm, 세로 ${a[1]} cm, 높이 ${a[2]} cm\n• ㉡: 가로 ${b[0]} cm, 세로 ${b[1]} cm, 높이 ${b[2]} cm`,
      solution: `가로와 세로가 같고 높이가 더 큰 상자 ${ans}의 부피가 더 큽니다.`
    };
  });

  // [02] E6_61_U6_기본1_03
  reg('E6_61_U6_기본1_03', '기본1', '하', (rng) => {
    const a = [rng.int(3, 5), rng.int(2, 4), rng.int(2, 4)];
    const b = [rng.int(3, 5), rng.int(2, 4), rng.int(2, 4)];
    if (a[0] * a[1] * a[2] === b[0] * b[1] * b[2]) b[2]++;
    const va = a[0] * a[1] * a[2], vb = b[0] * b[1] * b[2];
    const ans = `${va}개, ${vb}개`;
    const dist = [
      `${va + 4}개, ${vb}개`,
      `${va}개, ${vb + 4}개`,
      `${vb}개, ${va}개`,
      `${va - 2}개, ${vb + 2}개`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `쌓기나무를 직육면체 가에는 가로 ${a[0]}개, 세로 ${a[1]}개, 높이 ${a[2]}층으로, 직육면체 나에는 가로 ${b[0]}개, 세로 ${b[1]}개, 높이 ${b[2]}층으로 쌓았습니다. 두 직육면체의 쌓기나무 수는 각각 몇 개인가요?`,
      solution: `가: ${a[0]} × ${a[1]} × ${a[2]} = ${va}(개), 나: ${b[0]} × ${b[1]} × ${b[2]} = ${vb}(개)입니다.`
    };
  });

  // [03] E6_61_U6_기본1_04
  reg('E6_61_U6_기본1_04', '기본1', '하', (rng) => {
    const [va, vb] = rng.pickN([24, 30, 36, 40, 48, 54], 2);
    const bigger = va > vb ? '가' : '나';
    return {
      ...makeShort(bigger),
      question: `같은 크기의 쌓기나무가 직육면체 가에는 ${va}개, 직육면체 나에는 ${vb}개 들어 있습니다. 부피가 더 큰 직육면체의 기호를 쓰세요.`,
      solution: `쌓기나무의 수가 더 많은 직육면체 ${bigger}의 부피가 더 큽니다.`
    };
  });

  // [04] E6_61_U6_기본1_05
  reg('E6_61_U6_기본1_05', '기본1', '하', (rng) => {
    const isCm = rng.pick([true, false]);
    const ans = isCm ? '1 cm³, 1 세제곱센티미터' : '1 m³, 1 세제곱미터';
    const dist = isCm
      ? ['1 cm², 1 제곱센티미터', '1 cm³, 1 제곱센티미터', '1 m³, 1 세제곱미터', '1 cm, 1 센티미터']
      : ['1 m², 1 제곱미터', '1 m³, 1 제곱미터', '1 cm³, 1 세제곱센티미터', '1 m, 1 미터'];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `한 모서리의 길이가 ${isCm ? '1 cm' : '1 m'}인 정육면체의 부피를 바르게 쓰고 읽은 것은 어느 것인가요?`,
      solution: `한 모서리의 길이가 ${isCm ? '1 cm' : '1 m'}인 정육면체의 부피는 ${ans}입니다.`
    };
  });

  // [05] E6_61_U6_기본1_06 (U137..U141 lockstep SVG shuffle)
  reg('E6_61_U6_기본1_06', '기본1', '중', (rng) => {
    const dims = [
      [2, 1, 3], [3, 2, 1], [2, 2, 3], [1, 1, 3], [2, 3, 3],
      [3, 2, 2], [2, 2, 2], [3, 1, 3], [4, 1, 2]
    ];
    // Pick 5 with unique volumes
    const byVol = {};
    for (const d of rng.shuffle(dims)) {
      const v = d[0] * d[1] * d[2];
      if (!byVol[v]) byVol[v] = d;
      if (Object.keys(byVol).length === 5) break;
    }
    const chosen = rng.shuffle(Object.values(byVol));
    const vols = chosen.map(d => d[0] * d[1] * d[2]);
    const maxV = Math.max(...vols);
    const ansIdx = vols.indexOf(maxV);
    const tpls = ['U137', 'U138', 'U139', 'U140', 'U141'];
    const svg = composeSVGs(
      chosen.map((d, i) => ({
        label: CIRCLED[i],
        svg: renderTpl(tpls[i], { nx: d[0], ny: d[1], nz: d[2], u: 24 })
      })),
      { cols: 3, cellW: 160, cellH: 135 }
    );
    return {
      type: 'mc',
      svg,
      choices: CIRCLED.map((c, i) => `${c} 그림 ${c}`),
      answer: CIRCLED[ansIdx],
      question: `부피가 1 cm³인 쌓기나무의 수를 세어 부피가 가장 큰 직육면체를 찾으세요.`,
      solution: chosen.map((d, i) => `${CIRCLED[i]} ${d[0]}×${d[1]}×${d[2]}=${vols[i]} cm³`).join(', ') + `\n따라서 가장 큰 것은 ${CIRCLED[ansIdx]}입니다.`
    };
  });

  // [06] E6_61_U6_기본1_07 (U142, U143)
  reg('E6_61_U6_기본1_07', '기본1', '하', (rng) => {
    const w1 = rng.int(3, 6), d1 = rng.int(4, 7), h1 = rng.int(5, 8);
    const w2 = rng.int(4, 7), d2 = rng.int(3, 6), h2 = rng.int(2, 5);
    const v1 = w1 * d1 * h1, v2 = w2 * d2 * h2;
    const svg = composeSVGs([
      { label: '(1)', svg: renderTpl('U142', cuboidP(w1, d1, h1, 'cm')) },
      { label: '(2)', svg: renderTpl('U143', cuboidP(w2, d2, h2, 'cm')) }
    ], { cols: 2, cellW: 220, cellH: 180 });
    const ans = `(1) ${v1} cm³, (2) ${v2} cm³`;
    const dist = [
      `(1) ${v1 + 10} cm³, (2) ${v2} cm³`,
      `(1) ${v1} cm³, (2) ${v2 + 12} cm³`,
      `(1) ${v1 - 10} cm³, (2) ${v2} cm³`,
      `(1) ${v2} cm³, (2) ${v1} cm³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 두 직육면체 (1)과 (2)의 부피를 차례대로 바르게 구한 것은 어느 것인가요?`,
      solution: `(1) ${w1} × ${d1} × ${h1} = ${v1} (cm³)\n(2) ${w2} × ${d2} × ${h2} = ${v2} (cm³)`
    };
  });

  // [07] E6_61_U6_기본1_08
  reg('E6_61_U6_기본1_08', '기본1', '상', (rng) => {
    const cases = [
      { v: 48, good: '4 cm, 3 cm, 4 cm', bads: ['4 cm, 4 cm, 4 cm', '6 cm, 3 cm, 3 cm', '5 cm, 4 cm, 2 cm', '8 cm, 3 cm, 3 cm'] },
      { v: 60, good: '5 cm, 4 cm, 3 cm', bads: ['5 cm, 5 cm, 3 cm', '6 cm, 4 cm, 3 cm', '4 cm, 4 cm, 4 cm', '10 cm, 3 cm, 3 cm'] },
      { v: 72, good: '6 cm, 4 cm, 3 cm', bads: ['6 cm, 4 cm, 4 cm', '8 cm, 3 cm, 4 cm', '9 cm, 2 cm, 5 cm', '5 cm, 4 cm, 3 cm'] },
      { v: 36, good: '4 cm, 3 cm, 3 cm', bads: ['4 cm, 4 cm, 2 cm', '6 cm, 3 cm, 3 cm', '5 cm, 3 cm, 2 cm', '9 cm, 2 cm, 3 cm'] }
    ];
    const c = rng.pick(cases);
    const mc = makeMC(rng, c.good, c.bads);
    return {
      ...mc,
      question: `부피가 ${c.v} cm³인 직육면체의 가로, 세로, 높이가 될 수 있는 것은 어느 것인가요?`,
      solution: `가로 × 세로 × 높이 = ${c.v} cm³가 되는 경우는 ${c.good}입니다.`
    };
  });

  // [08] E6_61_U6_기본1_09 (U144..U148 lockstep SVG shuffle)
  reg('E6_61_U6_기본1_09', '기본1', '중', (rng) => {
    const pool = [
      [5, 5, 4], [4, 4, 5], [3, 5, 5], [5, 5, 2], [4, 7, 5],
      [6, 4, 4], [5, 6, 4], [4, 6, 5]
    ];
    const byVol = {};
    for (const d of rng.shuffle(pool)) {
      const v = d[0] * d[1] * d[2];
      if (!byVol[v]) byVol[v] = d;
      if (Object.keys(byVol).length === 5) break;
    }
    const chosen = rng.shuffle(Object.values(byVol));
    const vols = chosen.map(d => d[0] * d[1] * d[2]);
    const maxV = Math.max(...vols);
    const ansIdx = vols.indexOf(maxV);
    const tpls = ['U144', 'U145', 'U146', 'U147', 'U148'];
    const svg = composeSVGs(
      chosen.map((d, i) => ({
        label: CIRCLED[i],
        svg: renderTpl(tpls[i], cuboidP(d[0], d[1], d[2], 'cm'))
      })),
      { cols: 3, cellW: 195, cellH: 165 }
    );
    return {
      type: 'mc',
      svg,
      choices: CIRCLED.map(c => `${c} 그림 ${c}`),
      answer: CIRCLED[ansIdx],
      question: `다음 중 부피가 가장 큰 직육면체를 찾으세요.`,
      solution: chosen.map((d, i) => `${CIRCLED[i]} ${d[0]}×${d[1]}×${d[2]}=${vols[i]} cm³`).join(', ') + `\n따라서 가장 큰 것은 ${CIRCLED[ansIdx]}입니다.`
    };
  });

  // [09] E6_61_U6_기본1_10 (U149)
  reg('E6_61_U6_기본1_10', '기본1', '중', (rng) => {
    const s = rng.pick([4, 5, 6, 7, 8, 9]);
    const vol = s * s * s;
    const svg = renderTpl('U149', {
      wPx: 118, hPx: 118, dx: 64, dy: -46,
      wLabel: '', dLabel: '', hLabel: `${s} cm`,
      wBlank: false, dBlank: false, hBlank: false, blankUnit: 'cm'
    });
    const dist = [s * s, (s - 1) ** 3, (s + 1) ** 3, 6 * s * s, vol + 20].filter(x => x !== vol).slice(0, 4).map(x => `${x} cm³`);
    const mc = makeMC(rng, `${vol} cm³`, dist);
    return {
      ...mc,
      svg,
      question: `그림의 정육면체의 부피를 구하세요.`,
      solution: `정육면체의 부피는 ${s} × ${s} × ${s} = ${vol} (cm³)입니다.`
    };
  });

  // [10] E6_61_U6_기본1_11
  reg('E6_61_U6_기본1_11', '기본1', '하', (rng) => {
    const m = rng.int(2, 9);
    const cm3 = m * 1000000;
    const dist = [m * 1000, m * 10000, m * 100000, m * 10000000].map(String);
    const mc = makeMC(rng, String(cm3), dist);
    return {
      ...mc,
      question: `□ 안에 알맞은 수는 얼마인가요?\n${m} m³ = □ cm³`,
      solution: `1 m³ = 1000000 cm³이므로 ${m} m³ = ${cm3} cm³입니다.`
    };
  });

  // [11] E6_61_U6_기본1_12
  reg('E6_61_U6_기본1_12', '기본1', '중', (rng) => {
    const m = rng.pick([2, 3, 4]);
    const cm = m * 100;
    const vol = m * m * m;
    const ans = `${vol} m³`;
    const dist = [`${vol * 100} cm³`, `${vol} cm³`, `${vol * 100} m³`, `${vol * 10000} cm³`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `한 모서리의 길이가 ${cm} cm인 정육면체의 부피는 얼마인가요?`,
      solution: `${cm} cm = ${m} m이므로 부피는 ${m} × ${m} × ${m} = ${vol} (m³)입니다.`
    };
  });

  // [12] E6_61_U6_기본1_13
  reg('E6_61_U6_기본1_13', '기본1', '중', (rng) => {
    const s = rng.pick([5, 6]); // 125 or 216 m3
    const best = `한 모서리의 길이가 ${s} m인 정육면체`;
    const dist = [
      `가로 3 m, 세로 5 m, 높이 700 cm인 직육면체`,
      `60 m³`,
      `12000000 cm³`,
      `가로 2 m, 세로 8 m, 높이 3 m인 직육면체`
    ];
    const mc = makeMC(rng, best, dist);
    return {
      ...mc,
      question: `다음 중 부피가 가장 큰 것은 어느 것인가요?`,
      solution: `각 부피를 m³로 바꾸면 ${best}(${s ** 3} m³)가 105 m³, 60 m³, 12 m³, 48 m³보다 가장 큽니다.`
    };
  });

  // [13] E6_61_U6_기본1_14
  reg('E6_61_U6_기본1_14', '기본1', '중', (rng) => {
    const cases = [
      [0.8, 1.2, 1.5, '1.44'], [0.5, 1.2, 1.5, '0.9'],
      [0.6, 1.5, 1.2, '1.08'], [0.8, 1.5, 1.5, '1.8'],
      [0.4, 1.5, 1.2, '0.72'], [0.5, 1.6, 1.5, '1.2']
    ];
    const [w, d, h, ans] = rng.pick(cases);
    return {
      ...makeShort(ans),
      question: `가로 ${w} m, 세로 ${d} m, 높이 ${h} m인 직육면체 모양 세탁기의 부피는 몇 m³인가요? (숫자만 쓰세요.)`,
      solution: `${w} × ${d} × ${h} = ${ans} (m³)입니다.`
    };
  });

  // [14] E6_61_U6_기본1_15 (U150)
  reg('E6_61_U6_기본1_15', '기본1', '상', (rng) => {
    const w = rng.pick([4, 5, 6]);
    const d = rng.pick([1.5, 2.5]);
    const h = rng.pick([2.04, 2.15, 3.04, 3.12, 2.25, 3.08]);
    const vol = Number((w * d * h).toFixed(2));
    const svg = renderTpl('U150', cuboidP(w, d, h, 'm', { hBlank: true }));
    return {
      ...makeShort(fmtDec(h, 2)),
      svg,
      question: `그림의 직육면체의 부피가 ${fmtDec(vol, 2)} m³일 때, □ 안에 알맞은 수를 쓰세요.`,
      solution: `${w} × ${d} = ${fmtDec(w * d, 1)}이므로 □ = ${fmtDec(vol, 2)} ÷ ${fmtDec(w * d, 1)} = ${fmtDec(h, 2)}입니다.`
    };
  });

  // [15] E6_61_U6_기본1_16
  reg('E6_61_U6_기본1_16', '기본1', '하', (rng) => {
    const isCube = rng.pick([true, false]);
    return {
      ...makeShort(isCube ? '6' : '2'),
      question: isCube
        ? `□ 안에 알맞은 수를 쓰세요.\n(정육면체의 겉넓이) = (한 면의 넓이) × □`
        : `□ 안에 알맞은 수를 쓰세요.\n(직육면체의 겉넓이) = (세 면의 넓이의 합) × □`,
      solution: isCube
        ? `정육면체는 합동인 정사각형 면이 6개이므로 □ = 6입니다.`
        : `직육면체는 마주 보는 면이 서로 합동이므로 서로 다른 세 면의 넓이의 합에 2를 곱합니다.`
    };
  });

  // [16] E6_61_U6_기본1_17 (U151)
  reg('E6_61_U6_기본1_17', '기본1', '중', (rng) => {
    const w = rng.int(6, 10), d = rng.int(3, 6), h = rng.int(4, 7);
    const sa = surfArea(w, d, h);
    const svg = renderTpl('U151', netP(w, d, h, 'cm', 'left'));
    return {
      ...makeShort(String(sa)),
      svg,
      question: `직육면체의 전개도를 보고 겉넓이는 몇 cm²인지 구하세요. (숫자만 쓰세요.)`,
      solution: `겉넓이 = (${w}×${d} + ${d}×${h} + ${h}×${w}) × 2 = (${w * d} + ${d * h} + ${h * w}) × 2 = ${sa} (cm²)입니다.`
    };
  });

  // [17] E6_61_U6_기본1_18
  reg('E6_61_U6_기본1_18', '기본1', '상', (rng) => {
    const pool = [
      [1, 2, 3], [3, 5, 5], [2, 5, 6], [4, 4, 3], [5, 5, 5],
      [6, 5, 4], [3, 4, 6], [4, 5, 4]
    ];
    const bySA = {};
    for (const d of rng.shuffle(pool)) {
      const s = surfArea(d[0], d[1], d[2]);
      if (!bySA[s]) bySA[s] = d;
      if (Object.keys(bySA).length === 5) break;
    }
    const chosen = Object.values(bySA);
    const best = chosen.reduce((m, x) => surfArea(...x) > surfArea(...m) ? x : m, chosen[0]);
    const fmt = (d) => `가로 ${d[0]} cm, 세로 ${d[1]} cm, 높이 ${d[2]} cm`;
    const mc = makeMC(rng, fmt(best), chosen.filter(x => x !== best).map(fmt));
    return {
      ...mc,
      question: `다음 중 겉넓이가 가장 큰 직육면체는 어느 것인가요?`,
      solution: chosen.map(d => `${d.join('×')} → ${surfArea(...d)} cm²`).join(', ') + `\n따라서 겉넓이가 가장 큰 것은 ${fmt(best)}입니다.`
    };
  });

  // [18] E6_61_U6_기본1_19 (U152, U153)
  reg('E6_61_U6_기본1_19', '기본1', '상', (rng) => {
    const w1 = rng.int(6, 9), d1 = rng.int(4, 6), h1 = rng.int(3, 5);
    const w2 = rng.int(3, 5), d2 = rng.int(4, 7), h2 = rng.int(2, 4);
    const s1 = surfArea(w1, d1, h1), s2 = surfArea(w2, d2, h2);
    const total = s1 + s2;
    const svg = composeSVGs([
      { label: '가', svg: renderTpl('U152', cuboidP(w1, d1, h1, 'cm')) },
      { label: '나', svg: renderTpl('U153', cuboidP(w2, d2, h2, 'cm')) }
    ], { cols: 2, cellW: 220, cellH: 180 });
    return {
      ...makeShort(String(total)),
      svg,
      question: `그림의 두 직육면체 가와 나의 겉넓이의 합은 몇 cm²인가요? (숫자만 쓰세요.)`,
      solution: `가의 겉넓이는 ${s1} cm², 나의 겉넓이는 ${s2} cm²이므로 합은 ${s1} + ${s2} = ${total} (cm²)입니다.`
    };
  });

  // [19] E6_61_U6_기본1_20 (U154)
  reg('E6_61_U6_기본1_20', '기본1', '중', (rng) => {
    const w = rng.int(5, 8), d = rng.int(6, 9), h = rng.int(3, 5);
    const sa = surfArea(w, d, h), vol = w * d * h;
    const svg = renderTpl('U154', cuboidP(w, d, h, 'cm'));
    const ans = `겉넓이 ${sa} cm², 부피 ${vol} cm³`;
    const dist = [
      `겉넓이 ${vol} cm², 부피 ${sa} cm³`,
      `겉넓이 ${sa + 12} cm², 부피 ${vol} cm³`,
      `겉넓이 ${sa} cm², 부피 ${vol + 24} cm³`,
      `겉넓이 ${Math.round(sa / 2)} cm², 부피 ${vol} cm³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 직육면체의 겉넓이와 부피를 바르게 구한 것은 어느 것인가요?`,
      solution: `겉넓이는 (${w}×${d}+${d}×${h}+${h}×${w})×2 = ${sa} cm², 부피는 ${w}×${d}×${h} = ${vol} cm³입니다.`
    };
  });

  // [20] E6_61_U6_기본2_01
  reg('E6_61_U6_기본2_01', '기본2', '중', (rng) => {
    const vols = rng.pickN([36, 48, 60, 72, 84, 96], 3);
    const names = ['가', '나', '다'];
    const items = names.map((nm, i) => ({ nm, v: vols[i] }));
    const sorted = items.slice().sort((a, b) => a.v - b.v).map(x => x.nm).join(', ');
    const perms = ['가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'];
    const mc = makeMC(rng, sorted, perms.filter(p => p !== sorted));
    return {
      ...mc,
      question: `세 상자의 부피가 가: ${items[0].v} cm³, 나: ${items[1].v} cm³, 다: ${items[2].v} cm³일 때, 부피가 가장 작은 상자부터 차례대로 기호를 나열한 것은?`,
      solution: `부피를 작은 것부터 나열하면 ${sorted} 순서입니다.`
    };
  });

  // [21] E6_61_U6_기본2_03
  reg('E6_61_U6_기본2_03', '기본2', '하', (rng) => {
    const a = [rng.int(4, 5), rng.int(3, 4), rng.int(3, 4)];
    const b = [rng.int(2, 4), rng.int(2, 3), rng.int(2, 3)];
    const va = a[0] * a[1] * a[2], vb = b[0] * b[1] * b[2];
    const ans = `${va}개, ${vb}개`;
    const dist = [`${va + 6}개, ${vb}개`, `${va}개, ${vb + 6}개`, `${vb}개, ${va}개`, `${va - 4}개, ${vb + 4}개`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `직육면체 가는 가로 ${a[0]}개, 세로 ${a[1]}개, 높이 ${a[2]}층, 직육면체 나는 가로 ${b[0]}개, 세로 ${b[1]}개, 높이 ${b[2]}층으로 쌓기나무를 쌓았습니다. 두 직육면체의 쌓기나무 수는 각각 몇 개인가요?`,
      solution: `가: ${va}개, 나: ${vb}개입니다.`
    };
  });

  // [22] E6_61_U6_기본2_04
  reg('E6_61_U6_기본2_04', '기본2', '하', (rng) => {
    const [va, vb] = rng.pickN([24, 32, 42, 54, 60], 2);
    const ans = va > vb ? '가' : '나';
    return {
      ...makeShort(ans),
      question: `같은 쌓기나무가 직육면체 가에는 ${va}개, 직육면체 나에는 ${vb}개 들어 있습니다. 부피가 더 큰 직육면체의 기호를 쓰세요.`,
      solution: `쌓기나무가 더 많이 들어 있는 직육면체 ${ans}의 부피가 더 큽니다.`
    };
  });

  // [23] E6_61_U6_기본2_06
  reg('E6_61_U6_기본2_06', '기본2', '하', (rng) => {
    const good = rng.pick(['공깃돌', '주사위', '각설탕']);
    const bads = rng.pickN(['휴지 상자', '종이 필통', '우유갑', '휴대폰', '책가방', '운동화 상자'], 4);
    const mc = makeMC(rng, good, bads);
    return {
      ...mc,
      question: `다음 중 부피가 1 cm³에 가장 가까운 물건은 어느 것인가요?`,
      solution: `1 cm³는 한 모서리가 1 cm인 정육면체 크기이므로 '${good}'이 가장 가깝습니다.`
    };
  });

  // [24] E6_61_U6_기본2_07 (U155..U159 lockstep SVG shuffle)
  reg('E6_61_U6_기본2_07', '기본2', '중', (rng) => {
    const pool = [[2, 3, 3], [3, 1, 3], [2, 2, 2], [2, 1, 3], [4, 1, 2], [3, 2, 2], [3, 2, 3]];
    const byVol = {};
    for (const d of rng.shuffle(pool)) {
      const v = d[0] * d[1] * d[2];
      if (!byVol[v]) byVol[v] = d;
      if (Object.keys(byVol).length === 5) break;
    }
    const chosen = rng.shuffle(Object.values(byVol));
    const vols = chosen.map(d => d[0] * d[1] * d[2]);
    const ansIdx = vols.indexOf(Math.max(...vols));
    const tpls = ['U155', 'U156', 'U157', 'U158', 'U159'];
    const svg = composeSVGs(
      chosen.map((d, i) => ({
        label: CIRCLED[i],
        svg: renderTpl(tpls[i], { nx: d[0], ny: d[1], nz: d[2], u: 24 })
      })),
      { cols: 3, cellW: 160, cellH: 135 }
    );
    return {
      type: 'mc',
      svg,
      choices: CIRCLED.map(c => `${c} 그림 ${c}`),
      answer: CIRCLED[ansIdx],
      question: `부피가 1 cm³인 쌓기나무의 수를 세어 부피가 가장 큰 직육면체를 찾으세요.`,
      solution: chosen.map((d, i) => `${CIRCLED[i]} ${vols[i]} cm³`).join(', ') + `\n따라서 가장 큰 것은 ${CIRCLED[ansIdx]}입니다.`
    };
  });

  // [25] E6_61_U6_기본2_08 (U160)
  reg('E6_61_U6_기본2_08', '기본2', '하', (rng) => {
    const w = rng.int(4, 8), d = rng.int(5, 9), h = rng.int(3, 6);
    const vol = w * d * h;
    const svg = renderTpl('U160', cuboidP(w, d, h, 'cm'));
    return {
      ...makeShort(String(vol)),
      svg,
      question: `그림의 직육면체의 부피는 몇 cm³인가요? (숫자만 쓰세요.)`,
      solution: `${w} × ${d} × ${h} = ${vol} (cm³)입니다.`
    };
  });

  // [26] E6_61_U6_기본2_09
  reg('E6_61_U6_기본2_09', '기본2', '하', (rng) => {
    const w = rng.pick([10, 12, 14, 15]), d = rng.pick([6, 8, 9]), h = rng.pick([10, 12, 15]);
    const vol = w * d * h;
    const dist = [vol - 120, vol - 60, vol + 60, vol + 120].filter(x => x > 0).map(x => `${x} cm³`);
    const mc = makeMC(rng, `${vol} cm³`, dist);
    return {
      ...mc,
      question: `민지는 친구에게 줄 선물을 가로 ${w} cm, 세로 ${d} cm, 높이 ${h} cm인 상자에 담았습니다. 이 상자의 부피는 얼마인가요?`,
      solution: `${w} × ${d} × ${h} = ${vol} (cm³)입니다.`
    };
  });

  // [27] E6_61_U6_기본2_10
  reg('E6_61_U6_기본2_10', '기본2', '하', (rng) => {
    const s = rng.pick([3, 4, 5, 6, 7, 8, 9]);
    const vol = s * s * s;
    return {
      ...makeShort(String(vol)),
      question: `한 모서리의 길이가 ${s} cm인 정육면체의 부피는 몇 cm³인가요? (숫자만 쓰세요.)`,
      solution: `${s} × ${s} × ${s} = ${vol} (cm³)입니다.`
    };
  });

  // [28] E6_61_U6_기본2_11
  reg('E6_61_U6_기본2_11', '기본2', '하', (rng) => {
    const a = rng.int(2, 7);
    const b = rng.pick([40, 50, 60, 70, 80, 90]);
    const ans = `(1) ${a * 1000000}, (2) ${b}`;
    const dist = [
      `(1) ${a * 100000}, (2) ${b}`,
      `(1) ${a * 1000000}, (2) ${b * 10}`,
      `(1) ${a * 10000}, (2) ${b}`,
      `(1) ${a * 1000000}, (2) ${b / 10}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `빈칸 (1)과 (2)에 알맞은 수를 차례대로 구한 것은 어느 것인가요?\n(1) ${a} m³ = □ cm³\n(2) ${b * 1000000} cm³ = □ m³`,
      solution: `1 m³ = 1000000 cm³이므로 (1) ${a * 1000000}, (2) ${b}입니다.`
    };
  });

  // [29] E6_61_U6_기본2_12 (U161)
  reg('E6_61_U6_기본2_12', '기본2', '중', (rng) => {
    const cases = [
      [[5, 8, 6], [4, 10, 6]], [[6, 8, 5], [4, 12, 5]],
      [[4, 9, 6], [6, 9, 4]], [[5, 6, 8], [4, 10, 6]],
      [[6, 5, 6], [5, 9, 4]], [[8, 5, 6], [6, 8, 5]]
    ];
    const [L, R] = rng.pick(cases);
    const svg = renderTpl('U161', {
      left: cuboidP(L[0], L[1], L[2], 'm'),
      right: cuboidP(R[0], R[1], R[2], 'm', { hBlank: true })
    });
    return {
      ...makeShort(String(R[2])),
      svg,
      question: `그림의 두 직육면체의 부피가 같을 때, □ 안에 알맞은 수를 쓰세요.`,
      solution: `왼쪽 부피는 ${L[0]}×${L[1]}×${L[2]} = ${L[0] * L[1] * L[2]} m³이므로 □ = ${L[0] * L[1] * L[2]} ÷ (${R[0]}×${R[1]}) = ${R[2]}입니다.`
    };
  });

  // [30] E6_61_U6_기본2_13 (U162, U163, U164)
  reg('E6_61_U6_기본2_13', '기본2', '중', (rng) => {
    const shapes = rng.shuffle([
      { d: [4, 4, 4], tpl: 'U162' },
      { d: [2, 3, 4], tpl: 'U163' },
      { d: [8, 2, 2], tpl: 'U164' }
    ]);
    const labels = ['가', '나', '다'];
    const vols = shapes.map(s => s.d[0] * s.d[1] * s.d[2]);
    const bestLb = labels[vols.indexOf(Math.max(...vols))];
    const svg = composeSVGs(
      shapes.map((s, i) => ({
        label: labels[i],
        svg: renderTpl(s.tpl, cuboidP(s.d[0], s.d[1], s.d[2], 'm'))
      })),
      { cols: 3, cellW: 195, cellH: 165 }
    );
    return {
      ...makeShort(bestLb),
      svg,
      question: `다음 세 직육면체 가, 나, 다 중에서 부피가 가장 큰 직육면체의 기호를 쓰세요.`,
      solution: shapes.map((s, i) => `${labels[i]}: ${vols[i]} m³`).join(', ') + `\n따라서 가장 큰 것은 ${bestLb}입니다.`
    };
  });

  // [31] E6_61_U6_기본2_14
  reg('E6_61_U6_기본2_14', '기본2', '상', (rng) => {
    const w = rng.pick([2, 3]), d = rng.pick([4, 5, 6]), h = rng.pick([2, 3]);
    const count = (w * 10) * (d * 10) * (h * 10);
    return {
      ...makeShort(String(count)),
      question: `가로가 ${w} m, 세로가 ${d} m, 높이가 ${h} m인 직육면체 모양의 상자에 한 모서리의 길이가 10 cm인 정육면체 모양의 나무 상자를 빈틈없이 쌓으려면 모두 몇 개가 필요한가요? (숫자만 쓰세요.)`,
      solution: `가로 ${w * 10}개, 세로 ${d * 10}개, 높이 ${h * 10}층을 쌓을 수 있으므로 ${w * 10} × ${d * 10} × ${h * 10} = ${count}(개)가 필요합니다.`
    };
  });

  // [32] E6_61_U6_기본2_15 (U165)
  reg('E6_61_U6_기본2_15', '기본2', '중', (rng) => {
    const cases = [[2, 0.4, 0.5, 0.4], [2, 0.5, 0.6, 0.6], [3, 0.4, 0.5, 0.6], [2, 0.5, 0.8, 0.8], [2.5, 0.4, 0.5, 0.5]];
    const [w, d, h, vm] = rng.pick(cases);
    const vcm = Math.round(vm * 1000000);
    const svg = renderTpl('U165', cuboidP(w, d, h, 'm'));
    const ans = `${vm} m³, ${vcm} cm³`;
    const dist = [
      `${vm} m³, ${vcm / 10} cm³`,
      `${vm * 10} m³, ${vcm} cm³`,
      `${vm} m³, ${vcm / 100} cm³`,
      `${fmtDec(vm + 0.2, 1)} m³, ${Math.round((vm + 0.2) * 1000000)} cm³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 직육면체의 부피를 m³와 cm³로 바르게 나타낸 것은 어느 것인가요?`,
      solution: `${w} × ${d} × ${h} = ${vm} m³이고, 1 m³ = 1000000 cm³이므로 ${vcm} cm³입니다.`
    };
  });

  // [33] E6_61_U6_기본2_16 (U166, U167)
  reg('E6_61_U6_기본2_16', '기본2', '하', (rng) => {
    const w = rng.int(5, 8), d = rng.int(3, 5), h = rng.int(3, 6);
    const sa = surfArea(w, d, h);
    const svg = composeSVGs([
      { label: '겨냥도', svg: renderTpl('U166', cuboidP(w, d, h, 'cm')) },
      { label: '전개도', svg: renderTpl('U167', netP(w, d, h, 'cm', 'left')) }
    ], { cols: 2, cellW: 220, cellH: 185 });
    return {
      ...makeShort(String(sa)),
      svg,
      question: `그림의 직육면체와 전개도를 보고 겉넓이는 몇 cm²인지 구하세요. (숫자만 쓰세요.)`,
      solution: `(${w}×${d} + ${d}×${h} + ${h}×${w}) × 2 = ${sa} (cm²)입니다.`
    };
  });

  // [34] E6_61_U6_기본2_17
  reg('E6_61_U6_기본2_17', '기본2', '상', (rng) => {
    const w = rng.int(4, 7), d = rng.int(5, 9), h = rng.int(2, 6);
    const sa = surfArea(w, d, h);
    const dist = [h - 1, h + 1, h + 2, h + 3, h - 2].filter(x => x > 0 && x !== h).slice(0, 4).map(x => `${x} cm`);
    const mc = makeMC(rng, `${h} cm`, dist);
    return {
      ...mc,
      question: `겉넓이가 ${sa} cm²인 직육면체의 가로가 ${w} cm, 세로가 ${d} cm일 때, 높이는 몇 cm인가요?`,
      solution: `두 밑면의 넓이 합은 ${w}×${d}×2 = ${2 * w * d} cm²이고, 옆넓이는 ${sa} - ${2 * w * d} = ${sa - 2 * w * d} cm²입니다.\n밑면의 둘레가 (${w}+${d})×2 = ${2 * (w + d)} cm이므로 높이는 ${sa - 2 * w * d} ÷ ${2 * (w + d)} = ${h} (cm)입니다.`
    };
  });

  // [35] E6_61_U6_기본2_18
  reg('E6_61_U6_기본2_18', '기본2', '중', (rng) => {
    const s = rng.pick([9, 10, 11, 12, 13, 14]);
    const sa = 6 * s * s;
    const dist = [s * s * s, 4 * s * s, 5 * s * s, 7 * s * s].map(x => `${x} cm²`);
    const mc = makeMC(rng, `${sa} cm²`, dist);
    return {
      ...mc,
      question: `한 모서리의 길이가 ${s} cm인 정육면체의 겉넓이는 얼마인가요?`,
      solution: `${s} × ${s} × 6 = ${sa} (cm²)입니다.`
    };
  });

  // [36] E6_61_U6_기본2_19 (U168)
  reg('E6_61_U6_기본2_19', '기본2', '중', (rng) => {
    const w = rng.int(4, 7), d = rng.int(5, 8), h = rng.int(4, 7);
    const sa = surfArea(w, d, h), vol = w * d * h;
    const svg = renderTpl('U168', cuboidP(w, d, h, 'cm'));
    const ans = `${sa} cm², ${vol} cm³`;
    const dist = [
      `${vol} cm², ${sa} cm³`,
      `${sa + 10} cm², ${vol} cm³`,
      `${sa} cm², ${vol + 15} cm³`,
      `${Math.round(sa / 2)} cm², ${vol} cm³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 직육면체의 겉넓이와 부피를 차례대로 바르게 구한 것은 어느 것인가요?`,
      solution: `겉넓이는 ${sa} cm², 부피는 ${vol} cm³입니다.`
    };
  });

  // [37] E6_61_U6_기본2_20 (U169)
  reg('E6_61_U6_기본2_20', '기본2', '상', (rng) => {
    // 2(wd+dh+hw) = 6 s^2 -> wd+dh+hw = 3 s^2
    const cases = [
      [10, 15, 6, 10], // 150+90+60=300 = 3*100
      [5, 7, 4, 5],    // 35+28+20=83 no; check exact:
      [4, 6, 4, 4],    // 24+24+16=64 no
      [6, 10, 3, 6],   // 60+30+18=108 = 3*36 -> s=6!
      [8, 12, 5, 8],   // 96+60+40=196 no
      [12, 18, 7, 12], // 216+126+84=426 no
      [4, 8, 2, 4],    // 32+16+8=56 no
      [15, 22, 10, 15],// no
      [5, 10, 5, 6],   // 50+50+25=125 no
      [9, 15, 4, 9],   // 135+60+36=231 no
      [12, 20, 6, 12], // 240+120+72=432 = 3*144 -> s=12!
      [3, 5, 2, 3],    // 15+10+6=31 no
      [9, 15, 4.5, 9],
      [8, 13, 4, 8]
    ];
    // Exact integer solutions to wd + dh + hw = 3 * s^2:
    const exact = [
      [10, 15, 6, 10],   // 150+90+60=300 = 3*10^2
      [6, 10, 3, 6],     // 60+30+18=108 = 3*6^2
      [12, 20, 6, 12],   // 240+120+72=432 = 3*12^2
      [9, 15, 4, 9],     // wait 135+60+36=231 != 243
      [5, 8, 5, 6],      // 40+40+25=105 no
      [4, 7, 4, 5],      // 28+28+16=72 no
      [7, 11, 3, 7],     // 77+33+21=131 no
      [8, 11, 5, 8],     // 88+55+40=183 no
      [10, 12, 5, 9],    // 120+60+50=230 no
      [4, 11, 2, 5],     // 44+22+8=74 no
      [5, 12, 3, 6],     // 60+36+15=111 no
      [3, 9, 4, 5],      // 27+36+12=75 = 3*5^2 -> s=5!
      [6, 18, 8, 10],    // 108+144+48=300 = 3*10^2 -> s=10!
      [6, 12, 4, 8],     // 72+48+24=144 no (3*64=192)
      [8, 16, 4, 8]      // 128+64+32=224 no
    ].filter(([w, d, h, s]) => (w * d + d * h + h * w) === 3 * s * s);
    const [w, d, h, s] = rng.pick(exact);
    const sa = surfArea(w, d, h);
    const svg = renderTpl('U169', cuboidP(w, d, h, 'cm'));
    return {
      ...makeShort(String(s)),
      svg,
      question: `주어진 직육면체와 겉넓이가 같은 정육면체의 한 모서리의 길이는 몇 cm인가요? (숫자만 쓰세요.)`,
      solution: `직육면체의 겉넓이는 ${sa} cm²이므로 정육면체의 한 면의 넓이는 ${sa} ÷ 6 = ${s * s} cm²입니다. ${s} × ${s} = ${s * s}이므로 한 모서리의 길이는 ${s} cm입니다.`
    };
  });

  // [38] E6_61_U6_기본3_01
  reg('E6_61_U6_기본3_01', '기본3', '중', (rng) => {
    const vols = rng.pickN([30, 45, 60, 75, 90], 3);
    const names = ['가', '나', '다'];
    const items = names.map((nm, i) => ({ nm, v: vols[i] }));
    const sorted = items.slice().sort((a, b) => b.v - a.v).map(x => x.nm).join(', ');
    const perms = ['가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'];
    const mc = makeMC(rng, sorted, perms.filter(p => p !== sorted));
    return {
      ...mc,
      question: `세 직육면체의 부피가 가: ${items[0].v} cm³, 나: ${items[1].v} cm³, 다: ${items[2].v} cm³일 때, 부피가 큰 것부터 차례대로 기호를 나열한 것은?`,
      solution: `부피가 큰 순서대로 나열하면 ${sorted}입니다.`
    };
  });

  // [39] E6_61_U6_기본3_03
  reg('E6_61_U6_기본3_03', '기본3', '중', (rng) => {
    const a = [rng.int(4, 5), rng.int(2, 4), rng.int(2, 3)];
    const b = [rng.int(3, 4), rng.int(3, 4), rng.int(2, 3)];
    const va = a[0] * a[1] * a[2], vb = b[0] * b[1] * b[2];
    const ans = `${va}개, ${vb}개`;
    const dist = [`${va + 4}개, ${vb}개`, `${va}개, ${vb + 4}개`, `${va - 4}개, ${vb}개`, `${va}개, ${vb - 4}개`];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `상자 가에는 주사위를 가로 ${a[0]}개, 세로 ${a[1]}개, 높이 ${a[2]}층으로, 상자 나에는 가로 ${b[0]}개, 세로 ${b[1]}개, 높이 ${b[2]}층으로 담을 수 있습니다. 두 상자에 담을 수 있는 주사위는 각각 몇 개인가요?`,
      solution: `가: ${va}개, 나: ${vb}개입니다.`
    };
  });

  // [40] E6_61_U6_기본3_04
  reg('E6_61_U6_기본3_04', '기본3', '하', (rng) => {
    const [va, vb] = rng.pickN([32, 36, 40, 48, 56], 2);
    const ans = va > vb ? '가' : '나';
    return {
      ...makeShort(ans),
      question: `같은 크기의 주사위가 상자 가에는 ${va}개, 상자 나에는 ${vb}개 들어갑니다. 부피가 더 큰 상자의 기호를 쓰세요.`,
      solution: `주사위가 더 많이 들어가는 상자 ${ans}의 부피가 더 큽니다.`
    };
  });

  // [41] E6_61_U6_기본3_05 (U170..U174 lockstep SVG shuffle)
  reg('E6_61_U6_기본3_05', '기본3', '하', (rng) => {
    const pool = [[3, 2, 1], [4, 1, 2], [2, 3, 2], [3, 1, 1], [5, 2, 1], [3, 3, 2], [4, 2, 2]];
    const byVol = {};
    for (const d of rng.shuffle(pool)) {
      const v = d[0] * d[1] * d[2];
      if (!byVol[v]) byVol[v] = d;
      if (Object.keys(byVol).length === 5) break;
    }
    const chosen = rng.shuffle(Object.values(byVol));
    const vols = chosen.map(d => d[0] * d[1] * d[2]);
    const ansIdx = vols.indexOf(Math.max(...vols));
    const tpls = ['U170', 'U171', 'U172', 'U173', 'U174'];
    const svg = composeSVGs(
      chosen.map((d, i) => ({
        label: CIRCLED[i],
        svg: renderTpl(tpls[i], { nx: d[0], ny: d[1], nz: d[2], u: 24 })
      })),
      { cols: 3, cellW: 160, cellH: 135 }
    );
    return {
      type: 'mc',
      svg,
      choices: CIRCLED.map(c => `${c} 그림 ${c}`),
      answer: CIRCLED[ansIdx],
      question: `크기가 같은 쌓기나무를 사용하여 만든 직육면체 중 부피가 가장 큰 것은 어느 것인가요?`,
      solution: chosen.map((d, i) => `${CIRCLED[i]} ${vols[i]}개`).join(', ') + `\n따라서 가장 큰 것은 ${CIRCLED[ansIdx]}입니다.`
    };
  });

  // [42] E6_61_U6_기본3_06
  reg('E6_61_U6_기본3_06', '기본3', '하', (rng) => {
    const isCm = rng.pick([true, false]);
    const ans = isCm ? '1, 세제곱센티미터' : '1, 세제곱미터';
    const dist = isCm
      ? ['1, 제곱센티미터', '10, 세제곱센티미터', '100, 세제곱센티미터', '1, 센티미터']
      : ['1, 제곱미터', '10, 세제곱미터', '100, 세제곱미터', '1, 미터'];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `빈칸 (가)와 (나)에 알맞은 수와 말을 차례대로 짝지은 것은?\n"한 모서리의 길이가 (가) ${isCm ? 'cm' : 'm'}인 정육면체의 부피를 1 ${isCm ? 'cm³' : 'm³'}라 쓰고 1 (나)라고 읽습니다."`,
      solution: `(가) 1, (나) ${isCm ? '세제곱센티미터' : '세제곱미터'}입니다.`
    };
  });

  // [43] E6_61_U6_기본3_07 (U175, U176)
  reg('E6_61_U6_기본3_07', '기본3', '하', (rng) => {
    const w1 = rng.int(5, 8), d1 = rng.int(3, 6), h1 = rng.int(2, 5);
    const w2 = rng.int(5, 8), d2 = rng.int(4, 6), h2 = rng.int(4, 6);
    const v1 = w1 * d1 * h1, v2 = w2 * d2 * h2;
    const svg = composeSVGs([
      { label: '(1)', svg: renderTpl('U175', cuboidP(w1, d1, h1, 'cm')) },
      { label: '(2)', svg: renderTpl('U176', cuboidP(w2, d2, h2, 'cm')) }
    ], { cols: 2, cellW: 220, cellH: 180 });
    const ans = `(1) ${v1} cm³, (2) ${v2} cm³`;
    const dist = [
      `(1) ${v1 + 10} cm³, (2) ${v2} cm³`,
      `(1) ${v1} cm³, (2) ${v2 + 10} cm³`,
      `(1) ${v2} cm³, (2) ${v1} cm³`,
      `(1) ${v1 - 6} cm³, (2) ${v2 + 6} cm³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 두 직육면체 (1)과 (2)의 부피를 차례대로 바르게 구한 것은 어느 것인가요?`,
      solution: `(1) ${w1}×${d1}×${h1} = ${v1} cm³, (2) ${w2}×${d2}×${h2} = ${v2} cm³입니다.`
    };
  });

  // [44] E6_61_U6_기본3_08 (U177)
  reg('E6_61_U6_기본3_08', '기본3', '중', (rng) => {
    const w = rng.int(8, 15), d = rng.pick([8, 10, 12]), h = rng.pick([6, 8, 9]);
    const vol = w * d * h;
    const svg = renderTpl('U177', cuboidP(w, d, h, 'cm', { wBlank: true }));
    return {
      ...makeShort(String(w)),
      svg,
      question: `그림의 직육면체의 부피가 ${vol} cm³일 때, 가로의 길이(□)는 몇 cm인가요? (숫자만 쓰세요.)`,
      solution: `□ = ${vol} ÷ (${d} × ${h}) = ${vol} ÷ ${d * h} = ${w} (cm)입니다.`
    };
  });

  // [45] E6_61_U6_기본3_09
  reg('E6_61_U6_기본3_09', '기본3', '하', (rng) => {
    const s = rng.pick([6, 7, 8, 9, 10]);
    const vol = s * s * s;
    const dist = [vol - 4, vol - 70, vol + 90, vol + 116].map(x => `${x} cm³`);
    const mc = makeMC(rng, `${vol} cm³`, dist);
    return {
      ...mc,
      question: `한 모서리의 길이가 ${s} cm인 정육면체의 부피는 얼마인가요?`,
      solution: `${s} × ${s} × ${s} = ${vol} (cm³)입니다.`
    };
  });

  // [46] E6_61_U6_기본3_10 (U178)
  reg('E6_61_U6_기본3_10', '기본3', '상', (rng) => {
    const s = rng.pick([4, 5, 6, 7]);
    const w = s + rng.int(1, 3), d = s + rng.int(2, 5), h = s;
    const vol = s * s * s;
    const svg = renderTpl('U178', cuboidP(w, d, h, 'cm'));
    const dist = [(s + 1) ** 3, (s + 2) ** 3, w * d * h, (s - 1) ** 3].filter(x => x !== vol).slice(0, 4).map(x => `${x} cm³`);
    const mc = makeMC(rng, `${vol} cm³`, dist);
    return {
      ...mc,
      svg,
      question: `그림의 직육면체를 잘라서 만들 수 있는 가장 큰 정육면체의 부피는 얼마인가요?`,
      solution: `가장 짧은 모서리의 길이가 ${s} cm이므로 가장 큰 정육면체의 부피는 ${s} × ${s} × ${s} = ${vol} (cm³)입니다.`
    };
  });

  // [47] E6_61_U6_기본3_11 (U179)
  reg('E6_61_U6_기본3_11', '기본3', '하', (rng) => {
    const w = rng.pick([400, 500, 600]), d = rng.pick([200, 300, 400]), h = rng.pick([150, 250, 350]);
    const svg = renderTpl('U179', cuboidP(w, d, h, 'cm'));
    const ans = `${w / 100} m, ${d / 100} m, ${fmtDec(h / 100, 1)} m`;
    const dist = [
      `${w / 10} m, ${d / 10} m, ${h / 10} m`,
      `${w / 100} m, ${d / 100} m, ${h / 10} m`,
      `${w / 1000} m, ${d / 1000} m, ${fmtDec(h / 1000, 2)} m`,
      `${w / 100} m, ${d / 10} m, ${fmtDec(h / 100, 1)} m`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 직육면체의 가로, 세로, 높이를 각각 m로 바르게 나타낸 것은 어느 것인가요?`,
      solution: `100 cm = 1 m이므로 ${ans}입니다.`
    };
  });

  // [48] E6_61_U6_기본3_12 (U179)
  reg('E6_61_U6_기본3_12', '기본3', '하', (rng) => {
    const w = rng.pick([4, 5, 6]), d = rng.pick([2, 3, 4]), h = rng.pick([1.5, 2.5]);
    const vol = Number((w * d * h).toFixed(1));
    const svg = renderTpl('U179', cuboidP(w * 100, d * 100, Math.round(h * 100), 'cm'));
    return {
      ...makeShort(fmtDec(vol, 1)),
      svg,
      question: `그림의 직육면체의 부피는 몇 m³인가요? (숫자만 쓰세요.)`,
      solution: `각 길이를 m로 바꾸면 ${w} m, ${d} m, ${h} m이므로 부피는 ${w} × ${d} × ${h} = ${fmtDec(vol, 1)} (m³)입니다.`
    };
  });

  // [49] E6_61_U6_기본3_13
  reg('E6_61_U6_기본3_13', '기본3', '하', (rng) => {
    const a = rng.pick([2.5, 3.9, 4.2, 5.6]);
    const b = rng.pick([30, 50, 70, 80]);
    const c = rng.pick([10, 20, 30]);
    const ans = `(1) ${Math.round(a * 1000000)}, (2) ${b}, (3) ${c * 1000000}`;
    const dist = [
      `(1) ${Math.round(a * 100000)}, (2) ${b}, (3) ${c * 1000000}`,
      `(1) ${Math.round(a * 1000000)}, (2) ${b * 10}, (3) ${c * 1000000}`,
      `(1) ${Math.round(a * 1000000)}, (2) ${b}, (3) ${c * 100000}`,
      `(1) ${Math.round(a * 10000)}, (2) ${b}, (3) ${c * 1000000}`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `빈칸 (1), (2), (3)에 알맞은 수를 차례대로 구한 것은 어느 것인가요?\n(1) ${a} m³ = □ cm³\n(2) ${b * 1000000} cm³ = □ m³\n(3) ${c} m³ = □ cm³`,
      solution: `1 m³ = 1000000 cm³를 적용하면 ${ans}입니다.`
    };
  });

  // [50] E6_61_U6_기본3_14
  reg('E6_61_U6_기본3_14', '기본3', '중', (rng) => {
    const cases = [
      [0.5, 0.2, 1.8, '0.18'], [0.5, 0.4, 1.6, '0.32'],
      [0.4, 0.3, 1.5, '0.18'], [0.5, 0.3, 1.8, '0.27'],
      [0.6, 0.3, 1.5, '0.27'], [0.5, 0.4, 1.8, '0.36']
    ];
    const [w, d, h, ans] = rng.pick(cases);
    return {
      ...makeShort(ans),
      question: `가로가 ${w} m, 세로가 ${d} m, 높이가 ${h} m인 직육면체 모양의 에어컨의 부피는 몇 m³인가요? (숫자만 쓰세요.)`,
      solution: `${w} × ${d} × ${h} = ${ans} (m³)입니다.`
    };
  });

  // [51] E6_61_U6_기본3_15
  reg('E6_61_U6_기본3_15', '기본3', '중', (rng) => {
    const s = rng.pick([5, 6]);
    const best = `한 모서리의 길이가 ${s} m인 정육면체의 부피`;
    const dist = [
      `1.9 m³`,
      `8400000 cm³`,
      `한 밑면의 넓이가 55 m²이고 높이가 1 m인 직육면체의 부피`,
      `가로가 2 m, 세로가 3 m, 높이가 7 m인 직육면체의 부피`
    ];
    const mc = makeMC(rng, best, dist);
    return {
      ...mc,
      question: `다음 중 부피가 가장 큰 것은 어느 것인가요?`,
      solution: `${best}는 ${s ** 3} m³로 가장 큽니다.`
    };
  });

  // [52] E6_61_U6_기본3_16 (U180)
  reg('E6_61_U6_기본3_16', '기본3', '중', (rng) => {
    const w = rng.int(6, 10), d = rng.int(3, 6), h = rng.int(3, 5);
    const sa = surfArea(w, d, h);
    const svg = renderTpl('U180', netP(w, d, h, 'cm', 'left'));
    const dist = [sa - 8, sa + 6, sa + 16, Math.round(sa / 2) + 20].map(x => `${x} cm²`);
    const mc = makeMC(rng, `${sa} cm²`, dist);
    return {
      ...mc,
      svg,
      question: `주어진 전개도를 접어 만든 직육면체 모양 상자의 겉넓이는 얼마인가요?`,
      solution: `(${w}×${d} + ${d}×${h} + ${h}×${w}) × 2 = ${sa} (cm²)입니다.`
    };
  });

  // [53] E6_61_U6_기본3_17
  reg('E6_61_U6_기본3_17', '기본3', '상', (rng) => {
    const w = rng.int(7, 11), d = rng.int(5, 8), h = rng.int(6, 12);
    const sa = surfArea(w, d, h);
    return {
      ...makeShort(String(h)),
      question: `겉넓이가 ${sa} cm²인 직육면체의 가로가 ${w} cm, 세로가 ${d} cm일 때, 높이는 몇 cm인가요? (숫자만 쓰세요.)`,
      solution: `(${sa} - ${w}×${d}×2) ÷ ((${w}+${d})×2) = ${sa - 2 * w * d} ÷ ${2 * (w + d)} = ${h} (cm)입니다.`
    };
  });

  // [54] E6_61_U6_기본3_18
  reg('E6_61_U6_기본3_18', '기본3', '상', (rng) => {
    const s = rng.pick([5, 6, 7, 8, 9, 10]);
    const sa = 6 * s * s;
    const dist = [s - 2, s - 1, s + 1, s + 2].filter(x => x > 0).map(x => `${x} cm`);
    const mc = makeMC(rng, `${s} cm`, dist);
    return {
      ...mc,
      question: `겉넓이가 ${sa} cm²인 정육면체의 한 모서리의 길이는 얼마인가요?`,
      solution: `한 면의 넓이는 ${sa} ÷ 6 = ${s * s} cm²이므로 한 모서리의 길이는 ${s} cm입니다.`
    };
  });

  // [55] E6_61_U6_기본3_19 (U181)
  reg('E6_61_U6_기본3_19', '기본3', '중', (rng) => {
    const s = rng.pick([5, 7, 8, 9, 10]);
    const sa = 6 * s * s, vol = s * s * s;
    const svg = renderTpl('U181', cuboidP(s, s, s, 'm'));
    const ans = `겉넓이 ${sa} m², 부피 ${vol} m³`;
    const dist = [
      `겉넓이 ${vol} m², 부피 ${sa} m³`,
      `겉넓이 ${4 * s * s} m², 부피 ${vol} m³`,
      `겉넓이 ${sa} m², 부피 ${sa} m³`,
      `겉넓이 ${sa + 6} m², 부피 ${vol + 9} m³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 정육면체의 겉넓이와 부피를 바르게 구한 것은 어느 것인가요?`,
      solution: `겉넓이는 ${s}×${s}×6 = ${sa} m², 부피는 ${s}×${s}×${s} = ${vol} m³입니다.`
    };
  });

  // [56] E6_61_U6_기본3_20 (U182)
  reg('E6_61_U6_기본3_20', '기본3', '중', (rng) => {
    const L = [rng.int(6, 9), rng.int(4, 6), rng.int(8, 11)];
    const R = [rng.int(10, 15), rng.int(8, 11), rng.int(6, 8)];
    const s1 = surfArea(...L), s2 = surfArea(...R), sum = s1 + s2;
    const svg = renderTpl('U182', {
      left: cuboidP(L[0], L[1], L[2], 'cm'),
      right: cuboidP(R[0], R[1], R[2], 'cm')
    });
    const dist = [sum - 60, sum - 30, sum + 20, sum + 48].map(x => `${x} cm²`);
    const mc = makeMC(rng, `${sum} cm²`, dist);
    return {
      ...mc,
      svg,
      question: `그림의 두 직육면체의 겉넓이의 합은 얼마인가요?`,
      solution: `왼쪽 겉넓이 ${s1} cm² + 오른쪽 겉넓이 ${s2} cm² = ${sum} cm²입니다.`
    };
  });

  // [57] E6_61_U6_기본4_01
  reg('E6_61_U6_기본4_01', '기본4', '하', (rng) => {
    const a = [3, rng.int(2, 3), rng.int(2, 3)];
    const b = [2, rng.int(2, 3), rng.int(2, 3)];
    const c = [2, 2, rng.int(2, 3)];
    const va = a[0] * a[1] * a[2], vb = b[0] * b[1] * b[2], vc = c[0] * c[1] * c[2];
    const ans = `${va}개, ${vb}개, ${vc}개`;
    const dist = [
      `${va + 2}개, ${vb}개, ${vc}개`,
      `${va}개, ${vb + 2}개, ${vc}개`,
      `${va}개, ${vb}개, ${vc + 2}개`,
      `${vb}개, ${va}개, ${vc}개`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `세 직육면체 가(${a[0]}×${a[1]}×${a[2]}), 나(${b[0]}×${b[1]}×${b[2]}), 다(${c[0]}×${c[1]}×${c[2]})에 사용된 쌓기나무 수는 차례대로 몇 개인가요?`,
      solution: `가: ${va}개, 나: ${vb}개, 다: ${vc}개입니다.`
    };
  });

  // [58] E6_61_U6_기본4_02
  reg('E6_61_U6_기본4_02', '기본4', '하', (rng) => {
    const vols = rng.pickN([8, 12, 15, 18, 24], 3);
    const names = ['가', '나', '다'];
    const items = names.map((nm, i) => ({ nm, v: vols[i] }));
    const sorted = items.slice().sort((a, b) => b.v - a.v).map(x => x.nm).join(', ');
    const perms = ['가, 나, 다', '가, 다, 나', '나, 가, 다', '나, 다, 가', '다, 가, 나', '다, 나, 가'];
    const mc = makeMC(rng, sorted, perms.filter(p => p !== sorted));
    return {
      ...mc,
      question: `쌓기나무의 수가 가: ${items[0].v}개, 나: ${items[1].v}개, 다: ${items[2].v}개일 때, 부피가 큰 순서대로 기호를 나열한 것은?`,
      solution: `쌓기나무가 많은 순서대로 나열하면 ${sorted}입니다.`
    };
  });

  // [59] E6_61_U6_기본4_03 (U183, U184)
  reg('E6_61_U6_기본4_03', '기본4', '하', (rng) => {
    const w1 = rng.int(6, 9), d1 = rng.int(2, 4), h1 = rng.int(4, 6);
    const w2 = rng.int(3, 5), d2 = rng.int(5, 7), h2 = rng.int(3, 5);
    const v1 = w1 * d1 * h1, v2 = w2 * d2 * h2;
    const svg = composeSVGs([
      { label: '(1)', svg: renderTpl('U183', cuboidP(w1, d1, h1, 'cm')) },
      { label: '(2)', svg: renderTpl('U184', cuboidP(w2, d2, h2, 'cm')) }
    ], { cols: 2, cellW: 220, cellH: 180 });
    const ans = `(1) ${v1} cm³, (2) ${v2} cm³`;
    const dist = [
      `(1) ${v1 + 8} cm³, (2) ${v2} cm³`,
      `(1) ${v1} cm³, (2) ${v2 + 8} cm³`,
      `(1) ${v2} cm³, (2) ${v1} cm³`,
      `(1) ${v1 - 4} cm³, (2) ${v2 + 4} cm³`
    ];
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      svg,
      question: `그림의 두 직육면체 (1)과 (2)의 부피를 차례대로 바르게 구한 것은 어느 것인가요?`,
      solution: `(1) ${w1}×${d1}×${h1} = ${v1} cm³, (2) ${w2}×${d2}×${h2} = ${v2} cm³입니다.`
    };
  });

  // [60] E6_61_U6_기본4_04 (U185..U189 lockstep SVG shuffle)
  reg('E6_61_U6_기본4_04', '기본4', '중', (rng) => {
    const pool = [[2, 3, 3], [6, 2, 2], [5, 3, 2], [4, 3, 4], [5, 2, 1], [3, 3, 2], [4, 2, 2]];
    const byVol = {};
    for (const d of rng.shuffle(pool)) {
      const v = d[0] * d[1] * d[2];
      if (!byVol[v]) byVol[v] = d;
      if (Object.keys(byVol).length === 5) break;
    }
    const chosen = rng.shuffle(Object.values(byVol));
    const vols = chosen.map(d => d[0] * d[1] * d[2]);
    const ansIdx = vols.indexOf(Math.min(...vols));
    const tpls = ['U185', 'U186', 'U187', 'U188', 'U189'];
    const svg = composeSVGs(
      chosen.map((d, i) => ({
        label: CIRCLED[i],
        svg: renderTpl(tpls[i], cuboidP(d[0], d[1], d[2], 'cm'))
      })),
      { cols: 3, cellW: 195, cellH: 165 }
    );
    return {
      type: 'mc',
      svg,
      choices: CIRCLED.map(c => `${c} 그림 ${c}`),
      answer: CIRCLED[ansIdx],
      question: `다음 중 부피가 가장 작은 직육면체를 찾으세요.`,
      solution: chosen.map((d, i) => `${CIRCLED[i]} ${vols[i]} cm³`).join(', ') + `\n따라서 가장 작은 것은 ${CIRCLED[ansIdx]}입니다.`
    };
  });

  // [61] E6_61_U6_기본4_05 (U190)
  reg('E6_61_U6_기본4_05', '기본4', '상', (rng) => {
    const s = rng.pick([4, 5, 6, 7]);
    const w = s + rng.int(6, 12), d = s, h = s + rng.int(2, 4);
    const vol = s * s * s;
    const svg = renderTpl('U190', cuboidP(w, d, h, 'cm'));
    return {
      ...makeShort(String(vol)),
      svg,
      question: `주어진 직육면체를 잘라서 만들 수 있는 가장 큰 정육면체의 부피는 몇 cm³인가요? (숫자만 쓰세요.)`,
      solution: `가장 짧은 모서리의 길이가 ${s} cm이므로 부피는 ${s} × ${s} × ${s} = ${vol} (cm³)입니다.`
    };
  });

  // [62] E6_61_U6_기본4_06 (QR single-answer MC)
  reg('E6_61_U6_기본4_06', '기본4', '중', (rng) => {
    const good = rng.pick([
      '0.8 m³ = 800000 cm³', '1.52 m³ = 1520000 cm³',
      '2.4 m³ = 2400000 cm³', '0.35 m³ = 350000 cm³'
    ]);
    const bads = rng.pickN([
      '14 m³ = 140000 cm³', '3 m³ = 300000 cm³',
      '80000 cm³ = 0.8 m³', '500000 cm³ = 5 m³', '0.6 m³ = 60000 cm³'
    ], 4);
    const mc = makeMC(rng, good, bads);
    return {
      ...mc,
      question: `다음 중 cm³와 m³의 관계로 옳은 것은 어느 것인가요?`,
      solution: `1 m³ = 1000000 cm³이므로 옳은 것은 '${good}'입니다.`
    };
  });

  // [63] E6_61_U6_기본4_07
  reg('E6_61_U6_기본4_07', '기본4', '하', (rng) => {
    const cases = [
      [0.5, '0.125 m³', ['1.25 m³', '12.5 m³', '0.25 m³', '2.25 m³']],
      [0.4, '0.064 m³', ['0.64 m³', '6.4 m³', '0.16 m³', '1.6 m³']],
      [0.2, '0.008 m³', ['0.08 m³', '0.8 m³', '0.04 m³', '0.4 m³']],
      [0.3, '0.027 m³', ['0.27 m³', '2.7 m³', '0.09 m³', '0.9 m³']]
    ];
    const [s, ans, dist] = rng.pick(cases);
    const mc = makeMC(rng, ans, dist);
    return {
      ...mc,
      question: `한 모서리의 길이가 ${s} m인 정육면체의 부피는 얼마인가요?`,
      solution: `${s} × ${s} × ${s} = ${ans}입니다.`
    };
  });

  // [64] E6_61_U6_기본4_08 (U191)
  reg('E6_61_U6_기본4_08', '기본4', '중', (rng) => {
    const cases = [
      [50, 30, 2, '3.5'], [50, 40, 2, '4.0'], [60, 40, 2, '4.48'],
      [50, 20, 2, '3.0'], [40, 30, 2, '3.04']
    ];
    const [wCm, dCm, hM, ansStr] = rng.pick(cases);
    const wm = wCm / 100, dm = dCm / 100;
    const sa = Number((2 * (wm * dm + dm * hM + hM * wm)).toFixed(2));
    const svg = renderTpl('U191', {
      wPx: 58, dPx: 38, hPx: 116,
      wLabel: `${wCm} cm`, dLabel: `${dCm} cm`, hLabel: `${hM} m`, hSide: 'right'
    });
    return {
      ...makeShort(fmtDec(sa, 2)),
      svg,
      question: `직육면체의 전개도를 보고 겉넓이는 몇 m²인지 구하세요. (숫자만 쓰세요.)`,
      solution: `${wCm} cm = ${wm} m, ${dCm} cm = ${dm} m이므로 겉넓이는 (${wm}×${dm} + ${dm}×${hM} + ${hM}×${wm}) × 2 = ${fmtDec(sa, 2)} (m²)입니다.`
    };
  });

  // [65] E6_61_U6_기본4_09
  reg('E6_61_U6_기본4_09', '기본4', '중', (rng) => {
    const face = rng.pick([16, 25, 36, 49, 64]);
    const sa = face * 6;
    const dist = [face * 4, face * 5, face * 7, face * 6 - 15].map(x => `${x} cm²`);
    const mc = makeMC(rng, `${sa} cm²`, dist);
    return {
      ...mc,
      question: `한 옆면의 넓이가 ${face} cm²인 정육면체의 겉넓이는 얼마인가요?`,
      solution: `정육면체의 6개 면의 넓이가 모두 같으므로 ${face} × 6 = ${sa} (cm²)입니다.`
    };
  });

  // [66] E6_61_U6_기본4_10 (U192)
  reg('E6_61_U6_기본4_10', '기본4', '상', (rng) => {
    const w = rng.pick([10, 12, 14]), d = rng.pick([4, 5]), h = rng.int(4, 8);
    const s = rng.pick([5, 6, 7]);
    const sa1 = surfArea(w, d, h), sa2 = 6 * s * s;
    const total = sa1 + sa2;
    const svg = renderTpl('U192', {
      left: cuboidP(w, d, h, 'cm', { hBlank: true }),
      right: cuboidP(s, s, s, 'cm')
    });
    return {
      ...makeShort(String(h)),
      svg,
      question: `그림의 두 직육면체의 겉넓이의 합이 ${total} cm²일 때, □ 안에 알맞은 수를 쓰세요.`,
      solution: `오른쪽 정육면체의 겉넓이는 ${s}×${s}×6 = ${sa2} cm²이므로 왼쪽 직육면체의 겉넓이는 ${total} - ${sa2} = ${sa1} cm²입니다.\n따라서 □ = (${sa1} - ${w}×${d}×2) ÷ ((${w}+${d})×2) = ${h}입니다.`
    };
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ITEMS;
  }
  if (global) {
    global.E6_UNIT6 = ITEMS;
  }
})(typeof window !== 'undefined' ? window : globalThis);


  })(undefined, undefined, undefined);

  // 5. Unified Registry API
  function toMap(u) {
    if (!u) return {};
    if (Array.isArray(u)) {
      const m = {};
      u.forEach((g) => { if (g && g.id) m[g.id] = g; });
      return m;
    }
    return u;
  }
  const ALL_ITEMS = Object.assign(
    {},
    toMap(root.E6_61_UNIT1 || root.E6_UNIT1),
    toMap(root.E6_61_UNIT2 || root.E6_UNIT2),
    toMap(root.E6_UNIT3),
    toMap(root.E6_UNIT4),
    toMap(root.E6_UNIT5),
    toMap(root.E6_UNIT6)
  );
  const ORDERED_IDS = ["E6_61_U1_기본1_01","E6_61_U1_기본1_02","E6_61_U1_기본1_03","E6_61_U1_기본1_04","E6_61_U1_기본1_05","E6_61_U1_기본1_06","E6_61_U1_기본1_07","E6_61_U1_기본1_08","E6_61_U1_기본1_09","E6_61_U1_기본1_10","E6_61_U1_기본1_11","E6_61_U1_기본1_12","E6_61_U1_기본1_13","E6_61_U1_기본1_14","E6_61_U1_기본1_15","E6_61_U1_기본1_16","E6_61_U1_기본1_17","E6_61_U1_기본1_18","E6_61_U1_기본1_19","E6_61_U1_기본1_20","E6_61_U1_기본2_01","E6_61_U1_기본2_02","E6_61_U1_기본2_03","E6_61_U1_기본2_04","E6_61_U1_기본2_05","E6_61_U1_기본2_06","E6_61_U1_기본2_07","E6_61_U1_기본2_08","E6_61_U1_기본2_09","E6_61_U1_기본2_10","E6_61_U1_기본2_11","E6_61_U1_기본2_12","E6_61_U1_기본2_13","E6_61_U1_기본2_14","E6_61_U1_기본2_15","E6_61_U1_기본2_16","E6_61_U1_기본2_17","E6_61_U1_기본2_18","E6_61_U1_기본2_19","E6_61_U1_기본2_20","E6_61_U1_기본3_01","E6_61_U1_기본3_02","E6_61_U1_기본3_03","E6_61_U1_기본3_04","E6_61_U1_기본3_05","E6_61_U1_기본3_06","E6_61_U1_기본3_07","E6_61_U1_기본3_08","E6_61_U1_기본3_09","E6_61_U1_기본3_10","E6_61_U1_기본3_11","E6_61_U1_기본3_12","E6_61_U1_기본3_13","E6_61_U1_기본3_14","E6_61_U1_기본3_15","E6_61_U1_기본3_16","E6_61_U1_기본3_17","E6_61_U1_기본3_18","E6_61_U1_기본3_19","E6_61_U1_기본3_20","E6_61_U1_기본4_01","E6_61_U1_기본4_02","E6_61_U1_기본4_03","E6_61_U1_기본4_04","E6_61_U1_기본4_05","E6_61_U1_기본4_06","E6_61_U1_기본4_07","E6_61_U1_기본4_08","E6_61_U1_기본4_09","E6_61_U1_기본4_10","E6_61_U2_기본1_01","E6_61_U2_기본1_03","E6_61_U2_기본1_04","E6_61_U2_기본1_05","E6_61_U2_기본1_06","E6_61_U2_기본1_07","E6_61_U2_기본1_08","E6_61_U2_기본1_09","E6_61_U2_기본1_10","E6_61_U2_기본1_14","E6_61_U2_기본1_15","E6_61_U2_기본1_16","E6_61_U2_기본1_17","E6_61_U2_기본1_18","E6_61_U2_기본1_19","E6_61_U2_기본1_20","E6_61_U2_기본2_01","E6_61_U2_기본2_03","E6_61_U2_기본2_04","E6_61_U2_기본2_05","E6_61_U2_기본2_06","E6_61_U2_기본2_07","E6_61_U2_기본2_08","E6_61_U2_기본2_09","E6_61_U2_기본2_10","E6_61_U2_기본2_14","E6_61_U2_기본2_15","E6_61_U2_기본2_16","E6_61_U2_기본2_17","E6_61_U2_기본2_18","E6_61_U2_기본2_19","E6_61_U2_기본2_20","E6_61_U2_기본3_01","E6_61_U2_기본3_02","E6_61_U2_기본3_03","E6_61_U2_기본3_04","E6_61_U2_기본3_05","E6_61_U2_기본3_06","E6_61_U2_기본3_07","E6_61_U2_기본3_08","E6_61_U2_기본3_09","E6_61_U2_기본3_10","E6_61_U2_기본3_15","E6_61_U2_기본3_17","E6_61_U2_기본3_18","E6_61_U2_기본3_19","E6_61_U2_기본3_20","E6_61_U2_기본4_01","E6_61_U2_기본4_02","E6_61_U2_기본4_03","E6_61_U2_기본4_04","E6_61_U2_기본4_05","E6_61_U2_기본4_06","E6_61_U2_기본4_08","E6_61_U2_기본4_09","E6_61_U2_기본4_10","E6_61_U3_기본1_01","E6_61_U3_기본1_02","E6_61_U3_기본1_03","E6_61_U3_기본1_04","E6_61_U3_기본1_05","E6_61_U3_기본1_06","E6_61_U3_기본1_07","E6_61_U3_기본1_08","E6_61_U3_기본1_09","E6_61_U3_기본1_10","E6_61_U3_기본1_11","E6_61_U3_기본1_12","E6_61_U3_기본1_13","E6_61_U3_기본1_14","E6_61_U3_기본1_15","E6_61_U3_기본1_16","E6_61_U3_기본1_17","E6_61_U3_기본1_18","E6_61_U3_기본1_19","E6_61_U3_기본1_20","E6_61_U3_기본2_01","E6_61_U3_기본2_02","E6_61_U3_기본2_03","E6_61_U3_기본2_04","E6_61_U3_기본2_05","E6_61_U3_기본2_06","E6_61_U3_기본2_07","E6_61_U3_기본2_08","E6_61_U3_기본2_09","E6_61_U3_기본2_10","E6_61_U3_기본2_11","E6_61_U3_기본2_12","E6_61_U3_기본2_13","E6_61_U3_기본2_14","E6_61_U3_기본2_15","E6_61_U3_기본2_16","E6_61_U3_기본2_17","E6_61_U3_기본2_18","E6_61_U3_기본2_19","E6_61_U3_기본2_20","E6_61_U3_기본3_01","E6_61_U3_기본3_02","E6_61_U3_기본3_03","E6_61_U3_기본3_04","E6_61_U3_기본3_05","E6_61_U3_기본3_06","E6_61_U3_기본3_07","E6_61_U3_기본3_08","E6_61_U3_기본3_09","E6_61_U3_기본3_10","E6_61_U3_기본3_11","E6_61_U3_기본3_12","E6_61_U3_기본3_13","E6_61_U3_기본3_14","E6_61_U3_기본3_15","E6_61_U3_기본3_16","E6_61_U3_기본3_17","E6_61_U3_기본3_18","E6_61_U3_기본3_19","E6_61_U3_기본3_20","E6_61_U3_기본4_01","E6_61_U3_기본4_02","E6_61_U3_기본4_04","E6_61_U3_기본4_05","E6_61_U3_기본4_06","E6_61_U3_기본4_07","E6_61_U3_기본4_08","E6_61_U3_기본4_09","E6_61_U3_기본4_10","E6_61_U4_기본1_01","E6_61_U4_기본1_02","E6_61_U4_기본1_04","E6_61_U4_기본1_05","E6_61_U4_기본1_06","E6_61_U4_기본1_07","E6_61_U4_기본1_08","E6_61_U4_기본1_09","E6_61_U4_기본1_10","E6_61_U4_기본1_11","E6_61_U4_기본1_12","E6_61_U4_기본1_13","E6_61_U4_기본1_14","E6_61_U4_기본1_15","E6_61_U4_기본1_16","E6_61_U4_기본1_17","E6_61_U4_기본1_18","E6_61_U4_기본1_19","E6_61_U4_기본1_20","E6_61_U4_기본2_01","E6_61_U4_기본2_02","E6_61_U4_기본2_04","E6_61_U4_기본2_05","E6_61_U4_기본2_06","E6_61_U4_기본2_07","E6_61_U4_기본2_08","E6_61_U4_기본2_09","E6_61_U4_기본2_10","E6_61_U4_기본2_11","E6_61_U4_기본2_12","E6_61_U4_기본2_13","E6_61_U4_기본2_14","E6_61_U4_기본2_15","E6_61_U4_기본2_16","E6_61_U4_기본2_17","E6_61_U4_기본2_18","E6_61_U4_기본2_19","E6_61_U4_기본2_20","E6_61_U4_기본3_01","E6_61_U4_기본3_02","E6_61_U4_기본3_03","E6_61_U4_기본3_04","E6_61_U4_기본3_05","E6_61_U4_기본3_06","E6_61_U4_기본3_07","E6_61_U4_기본3_08","E6_61_U4_기본3_09","E6_61_U4_기본3_10","E6_61_U4_기본3_11","E6_61_U4_기본3_12","E6_61_U4_기본3_13","E6_61_U4_기본3_14","E6_61_U4_기본3_16","E6_61_U4_기본3_17","E6_61_U4_기본3_18","E6_61_U4_기본3_19","E6_61_U4_기본3_20","E6_61_U4_기본4_01","E6_61_U4_기본4_02","E6_61_U4_기본4_03","E6_61_U4_기본4_04","E6_61_U4_기본4_05","E6_61_U4_기본4_06","E6_61_U4_기본4_07","E6_61_U4_기본4_08","E6_61_U4_기본4_09","E6_61_U4_기본4_10","E6_61_U5_기본1_01","E6_61_U5_기본1_03","E6_61_U5_기본1_04","E6_61_U5_기본1_05","E6_61_U5_기본1_06","E6_61_U5_기본1_07","E6_61_U5_기본1_08","E6_61_U5_기본1_09","E6_61_U5_기본1_10","E6_61_U5_기본1_11","E6_61_U5_기본1_12","E6_61_U5_기본1_13","E6_61_U5_기본1_14","E6_61_U5_기본1_15","E6_61_U5_기본1_16","E6_61_U5_기본1_17","E6_61_U5_기본1_18","E6_61_U5_기본1_19","E6_61_U5_기본1_20","E6_61_U5_기본2_01","E6_61_U5_기본2_03","E6_61_U5_기본2_04","E6_61_U5_기본2_05","E6_61_U5_기본2_06","E6_61_U5_기본2_07","E6_61_U5_기본2_08","E6_61_U5_기본2_09","E6_61_U5_기본2_10","E6_61_U5_기본2_11","E6_61_U5_기본2_12","E6_61_U5_기본2_13","E6_61_U5_기본2_14","E6_61_U5_기본2_15","E6_61_U5_기본2_16","E6_61_U5_기본2_17","E6_61_U5_기본2_18","E6_61_U5_기본2_19","E6_61_U5_기본2_20","E6_61_U5_기본3_01","E6_61_U5_기본3_02","E6_61_U5_기본3_03","E6_61_U5_기본3_04","E6_61_U5_기본3_05","E6_61_U5_기본3_06","E6_61_U5_기본3_07","E6_61_U5_기본3_08","E6_61_U5_기본3_09","E6_61_U5_기본3_10","E6_61_U5_기본3_11","E6_61_U5_기본3_12","E6_61_U5_기본3_13","E6_61_U5_기본3_14","E6_61_U5_기본3_15","E6_61_U5_기본3_16","E6_61_U5_기본3_17","E6_61_U5_기본3_18","E6_61_U5_기본3_19","E6_61_U5_기본3_20","E6_61_U5_기본4_01","E6_61_U5_기본4_02","E6_61_U5_기본4_03","E6_61_U5_기본4_04","E6_61_U5_기본4_05","E6_61_U5_기본4_06","E6_61_U5_기본4_07","E6_61_U5_기본4_08","E6_61_U5_기본4_09","E6_61_U5_기본4_10","E6_61_U6_기본1_01","E6_61_U6_기본1_03","E6_61_U6_기본1_04","E6_61_U6_기본1_05","E6_61_U6_기본1_06","E6_61_U6_기본1_07","E6_61_U6_기본1_08","E6_61_U6_기본1_09","E6_61_U6_기본1_10","E6_61_U6_기본1_11","E6_61_U6_기본1_12","E6_61_U6_기본1_13","E6_61_U6_기본1_14","E6_61_U6_기본1_15","E6_61_U6_기본1_16","E6_61_U6_기본1_17","E6_61_U6_기본1_18","E6_61_U6_기본1_19","E6_61_U6_기본1_20","E6_61_U6_기본2_01","E6_61_U6_기본2_03","E6_61_U6_기본2_04","E6_61_U6_기본2_06","E6_61_U6_기본2_07","E6_61_U6_기본2_08","E6_61_U6_기본2_09","E6_61_U6_기본2_10","E6_61_U6_기본2_11","E6_61_U6_기본2_12","E6_61_U6_기본2_13","E6_61_U6_기본2_14","E6_61_U6_기본2_15","E6_61_U6_기본2_16","E6_61_U6_기본2_17","E6_61_U6_기본2_18","E6_61_U6_기본2_19","E6_61_U6_기본2_20","E6_61_U6_기본3_01","E6_61_U6_기본3_03","E6_61_U6_기본3_04","E6_61_U6_기본3_05","E6_61_U6_기본3_06","E6_61_U6_기본3_07","E6_61_U6_기본3_08","E6_61_U6_기본3_09","E6_61_U6_기본3_10","E6_61_U6_기본3_11","E6_61_U6_기본3_12","E6_61_U6_기본3_13","E6_61_U6_기본3_14","E6_61_U6_기본3_15","E6_61_U6_기본3_16","E6_61_U6_기본3_17","E6_61_U6_기본3_18","E6_61_U6_기본3_19","E6_61_U6_기본3_20","E6_61_U6_기본4_01","E6_61_U6_기본4_02","E6_61_U6_기본4_03","E6_61_U6_기본4_04","E6_61_U6_기본4_05","E6_61_U6_기본4_06","E6_61_U6_기본4_07","E6_61_U6_기본4_08","E6_61_U6_기본4_09","E6_61_U6_기본4_10"];
  const API = {
    version: '1.0.0',
    semester: '6-1',
    count: ORDERED_IDS.length,
    ids: ORDERED_IDS,
    items: ALL_ITEMS,
    list() {
      return ORDERED_IDS.map((id) => ({
        id,
        unit: ALL_ITEMS[id].unit,
        difficulty: ALL_ITEMS[id].difficulty
      }));
    },
    get(id) {
      return ALL_ITEMS[id] || null;
    },
    generate(id, seed) {
      const g = ALL_ITEMS[id];
      if (!g) throw new Error('Unknown problem id: ' + id);
      const res = g.generate(seed === undefined ? 1 : seed);
      const fixJosa61 = (s) => {
        if (typeof s !== 'string') return s;
        // 1. Mixed fraction whole number 과/와 (0,1,3,6,7,8 -> 과; 2,4,5,9 -> 와)
        s = s.replace(/(\d+)([과와])(\s+\d+\/\d+)/g, (_, num, _p, rest) => {
          const last = num[num.length - 1];
          return num + ('013678'.includes(last) ? '과' : '와') + rest;
        });
        // 2. Number + particle (을/를, 이/가, 은/는, 과/와, 으로/로)
        s = s.replace(/(\d+(?:\.\d+)?(?:\/\d+)?)(을|를|이|가|은|는|과|와|으로|로)(?=[\s.,?!):]|$)/g, (m, num, p) => {
          const last = num[num.length - 1];
          const hasB = '013678'.includes(last);
          const isRieul = '178'.includes(last);
          if (p === '을' || p === '를') return num + (hasB ? '을' : '를');
          if (p === '이' || p === '가') return num + (hasB ? '이' : '가');
          if (p === '은' || p === '는') return num + (hasB ? '은' : '는');
          if (p === '과' || p === '와') return num + (hasB ? '과' : '와');
          if (p === '으로' || p === '로') return num + (hasB && !isRieul ? '으로' : '로');
          return m;
        });
        // 3. Common unit josa glitches like '개을' -> '개를'
        s = s.replace(/개을(?=[\s.,?!]|$)/g, '개를');
        return s;
      };
      if (res) {
        if (res.question) res.question = fixJosa61(res.question);
        if (res.solution) res.solution = fixJosa61(res.solution);
        if (Array.isArray(res.choices)) res.choices = res.choices.map(fixJosa61);
      }
      return res;
    },
    byUnit(unit) {
      return ORDERED_IDS.filter((id) => ALL_ITEMS[id].unit === unit);
    }
  };

  root.E6_1_ALL = API;
  if (_savedModule && _savedModule.exports) {
    _savedModule.exports = API;
  }
})(typeof window !== 'undefined' ? window : globalThis, typeof module !== 'undefined' ? module : undefined);


;(function(){
  var api = globalThis["E6_1_ALL"], map = null;
  function listOf(){
    if (Array.isArray(api.generators)) return api.generators;
    if (Array.isArray(api.ALL_GENERATORS)) return api.ALL_GENERATORS;
    if (Array.isArray(api.all)) return api.all;
    if (Array.isArray(api.ALL)) return api.ALL;
    if (Array.isArray(api.items)) return api.items;
    if (Array.isArray(api.ALL_ITEMS)) return api.ALL_ITEMS;
    if (typeof api.listItems === 'function') return api.listItems();
    if (typeof api.list === 'function') return api.list();
    return api.items && typeof api.items === 'object' ? Object.values(api.items) : [];
  }
  globalThis.__q = function(id){
    if (!map) { map = new Map(); listOf().forEach(function(g){ map.set(String(g.id || g.sourceId || g.item_id || g.key || ''), g); }); }
    var g = map.get(id), seed = 1 + Math.floor(Math.random() * 1000000);
    var q = g && typeof g.generate === 'function' ? g.generate(seed)
          : typeof api.generate === 'function' ? api.generate(id, seed)
          : typeof api.generateById === 'function' ? api.generateById(id, seed)
          : api.get ? api.get(id, seed) : null;
    if (!q) return null;
    var svg = String(q.svg || ''), at = svg.indexOf('<svg');
    return { stem: String(q.question || q.stem || '').replace(/^\s*\[\d단계\]\s*/, ''), choices: q.choices || [], answer: String(q.answer), solution: String(q.solution || ''), figure: at >= 0 ? svg.replace(/^\s*<\?xml[^>]*>/, '').trim() : '' };
  };
})();

;return globalThis.__q;})(window,window);})();
MORE_REGISTER(gen,{"i6101001":"E6_61_U1_기본1_01","i6101002":"E6_61_U1_기본1_02","i6101003":"E6_61_U1_기본1_03","i6101004":"E6_61_U1_기본1_04","i6101005":"E6_61_U1_기본1_05","i6101006":"E6_61_U1_기본1_06","i6101007":"E6_61_U1_기본1_07","i6101008":"E6_61_U1_기본1_08","i6101009":"E6_61_U1_기본1_09","i6101010":"E6_61_U1_기본1_10","i6101011":"E6_61_U1_기본1_11","i6101012":"E6_61_U1_기본1_12","i6101013":"E6_61_U1_기본1_13","i6101014":"E6_61_U1_기본1_14","i6101015":"E6_61_U1_기본1_15","i6101016":"E6_61_U1_기본1_16","i6101017":"E6_61_U1_기본1_17","i6101018":"E6_61_U1_기본1_18","i6101019":"E6_61_U1_기본1_19","i6101020":"E6_61_U1_기본1_20","i6101021":"E6_61_U1_기본2_01","i6101022":"E6_61_U1_기본2_02","i6101023":"E6_61_U1_기본2_03","i6101024":"E6_61_U1_기본2_04","i6101025":"E6_61_U1_기본2_05","i6101026":"E6_61_U1_기본2_06","i6101027":"E6_61_U1_기본2_07","i6101028":"E6_61_U1_기본2_08","i6101029":"E6_61_U1_기본2_09","i6101030":"E6_61_U1_기본2_10","i6101031":"E6_61_U1_기본2_11","i6101032":"E6_61_U1_기본2_12","i6101033":"E6_61_U1_기본2_13","i6101034":"E6_61_U1_기본2_14","i6101035":"E6_61_U1_기본2_15","i6101036":"E6_61_U1_기본2_16","i6101037":"E6_61_U1_기본2_17","i6101038":"E6_61_U1_기본2_18","i6101039":"E6_61_U1_기본2_19","i6101040":"E6_61_U1_기본2_20","i6101041":"E6_61_U1_기본3_01","i6101042":"E6_61_U1_기본3_02","i6101043":"E6_61_U1_기본3_03","i6101044":"E6_61_U1_기본3_04","i6101045":"E6_61_U1_기본3_05","i6101046":"E6_61_U1_기본3_06","i6101047":"E6_61_U1_기본3_07","i6101048":"E6_61_U1_기본3_08","i6101049":"E6_61_U1_기본3_09","i6101050":"E6_61_U1_기본3_10","i6101051":"E6_61_U1_기본3_11","i6101052":"E6_61_U1_기본3_12","i6101053":"E6_61_U1_기본3_13","i6101054":"E6_61_U1_기본3_14","i6101055":"E6_61_U1_기본3_15","i6101056":"E6_61_U1_기본3_16","i6101057":"E6_61_U1_기본3_17","i6101058":"E6_61_U1_기본3_18","i6101059":"E6_61_U1_기본3_19","i6101060":"E6_61_U1_기본3_20","i6101061":"E6_61_U1_기본4_01","i6101062":"E6_61_U1_기본4_02","i6101063":"E6_61_U1_기본4_03","i6101064":"E6_61_U1_기본4_04","i6101065":"E6_61_U1_기본4_05","i6101066":"E6_61_U1_기본4_06","i6101067":"E6_61_U1_기본4_07","i6101068":"E6_61_U1_기본4_08","i6101069":"E6_61_U1_기본4_09","i6101070":"E6_61_U1_기본4_10","i6102001":"E6_61_U2_기본1_01","i6102002":"E6_61_U2_기본1_03","i6102003":"E6_61_U2_기본1_04","i6102004":"E6_61_U2_기본1_05","i6102005":"E6_61_U2_기본1_06","i6102006":"E6_61_U2_기본1_07","i6102007":"E6_61_U2_기본1_08","i6102008":"E6_61_U2_기본1_09","i6102009":"E6_61_U2_기본1_10","i6102010":"E6_61_U2_기본1_14","i6102011":"E6_61_U2_기본1_15","i6102012":"E6_61_U2_기본1_16","i6102013":"E6_61_U2_기본1_17","i6102014":"E6_61_U2_기본1_18","i6102015":"E6_61_U2_기본1_19","i6102016":"E6_61_U2_기본1_20","i6102017":"E6_61_U2_기본2_01","i6102018":"E6_61_U2_기본2_03","i6102019":"E6_61_U2_기본2_04","i6102020":"E6_61_U2_기본2_05","i6102021":"E6_61_U2_기본2_06","i6102022":"E6_61_U2_기본2_07","i6102023":"E6_61_U2_기본2_08","i6102024":"E6_61_U2_기본2_09","i6102025":"E6_61_U2_기본2_10","i6102026":"E6_61_U2_기본2_14","i6102027":"E6_61_U2_기본2_15","i6102028":"E6_61_U2_기본2_16","i6102029":"E6_61_U2_기본2_17","i6102030":"E6_61_U2_기본2_18","i6102031":"E6_61_U2_기본2_19","i6102032":"E6_61_U2_기본2_20","i6102033":"E6_61_U2_기본3_01","i6102034":"E6_61_U2_기본3_02","i6102035":"E6_61_U2_기본3_03","i6102036":"E6_61_U2_기본3_04","i6102037":"E6_61_U2_기본3_05","i6102038":"E6_61_U2_기본3_06","i6102039":"E6_61_U2_기본3_07","i6102040":"E6_61_U2_기본3_08","i6102041":"E6_61_U2_기본3_09","i6102042":"E6_61_U2_기본3_10","i6102043":"E6_61_U2_기본3_15","i6102044":"E6_61_U2_기본3_17","i6102045":"E6_61_U2_기본3_18","i6102046":"E6_61_U2_기본3_19","i6102047":"E6_61_U2_기본3_20","i6102048":"E6_61_U2_기본4_01","i6102049":"E6_61_U2_기본4_02","i6102050":"E6_61_U2_기본4_03","i6102051":"E6_61_U2_기본4_04","i6102052":"E6_61_U2_기본4_05","i6102053":"E6_61_U2_기본4_06","i6102054":"E6_61_U2_기본4_08","i6102055":"E6_61_U2_기본4_09","i6102056":"E6_61_U2_기본4_10","i6103001":"E6_61_U3_기본1_01","i6103002":"E6_61_U3_기본1_02","i6103003":"E6_61_U3_기본1_03","i6103004":"E6_61_U3_기본1_04","i6103005":"E6_61_U3_기본1_05","i6103006":"E6_61_U3_기본1_06","i6103007":"E6_61_U3_기본1_07","i6103008":"E6_61_U3_기본1_08","i6103009":"E6_61_U3_기본1_09","i6103010":"E6_61_U3_기본1_10","i6103011":"E6_61_U3_기본1_11","i6103012":"E6_61_U3_기본1_12","i6103013":"E6_61_U3_기본1_13","i6103014":"E6_61_U3_기본1_14","i6103015":"E6_61_U3_기본1_15","i6103016":"E6_61_U3_기본1_16","i6103017":"E6_61_U3_기본1_17","i6103018":"E6_61_U3_기본1_18","i6103019":"E6_61_U3_기본1_19","i6103020":"E6_61_U3_기본1_20","i6103021":"E6_61_U3_기본2_01","i6103022":"E6_61_U3_기본2_02","i6103023":"E6_61_U3_기본2_03","i6103024":"E6_61_U3_기본2_04","i6103025":"E6_61_U3_기본2_05","i6103026":"E6_61_U3_기본2_06","i6103027":"E6_61_U3_기본2_07","i6103028":"E6_61_U3_기본2_08","i6103029":"E6_61_U3_기본2_09","i6103030":"E6_61_U3_기본2_10","i6103031":"E6_61_U3_기본2_11","i6103032":"E6_61_U3_기본2_12","i6103033":"E6_61_U3_기본2_13","i6103034":"E6_61_U3_기본2_14","i6103035":"E6_61_U3_기본2_15","i6103036":"E6_61_U3_기본2_16","i6103037":"E6_61_U3_기본2_17","i6103038":"E6_61_U3_기본2_18","i6103039":"E6_61_U3_기본2_19","i6103040":"E6_61_U3_기본2_20","i6103041":"E6_61_U3_기본3_01","i6103042":"E6_61_U3_기본3_02","i6103043":"E6_61_U3_기본3_03","i6103044":"E6_61_U3_기본3_04","i6103045":"E6_61_U3_기본3_05","i6103046":"E6_61_U3_기본3_06","i6103047":"E6_61_U3_기본3_07","i6103048":"E6_61_U3_기본3_08","i6103049":"E6_61_U3_기본3_09","i6103050":"E6_61_U3_기본3_10","i6103051":"E6_61_U3_기본3_11","i6103052":"E6_61_U3_기본3_12","i6103053":"E6_61_U3_기본3_13","i6103054":"E6_61_U3_기본3_14","i6103055":"E6_61_U3_기본3_15","i6103056":"E6_61_U3_기본3_16","i6103057":"E6_61_U3_기본3_17","i6103058":"E6_61_U3_기본3_18","i6103059":"E6_61_U3_기본3_19","i6103060":"E6_61_U3_기본3_20","i6103061":"E6_61_U3_기본4_01","i6103062":"E6_61_U3_기본4_02","i6103063":"E6_61_U3_기본4_04","i6103064":"E6_61_U3_기본4_05","i6103065":"E6_61_U3_기본4_06","i6103066":"E6_61_U3_기본4_07","i6103067":"E6_61_U3_기본4_08","i6103068":"E6_61_U3_기본4_09","i6103069":"E6_61_U3_기본4_10","i6104001":"E6_61_U4_기본1_01","i6104002":"E6_61_U4_기본1_02","i6104003":"E6_61_U4_기본1_04","i6104004":"E6_61_U4_기본1_05","i6104005":"E6_61_U4_기본1_06","i6104006":"E6_61_U4_기본1_07","i6104007":"E6_61_U4_기본1_08","i6104008":"E6_61_U4_기본1_09","i6104009":"E6_61_U4_기본1_10","i6104010":"E6_61_U4_기본1_11","i6104011":"E6_61_U4_기본1_12","i6104012":"E6_61_U4_기본1_13","i6104013":"E6_61_U4_기본1_14","i6104014":"E6_61_U4_기본1_15","i6104015":"E6_61_U4_기본1_16","i6104016":"E6_61_U4_기본1_17","i6104017":"E6_61_U4_기본1_18","i6104018":"E6_61_U4_기본1_19","i6104019":"E6_61_U4_기본1_20","i6104020":"E6_61_U4_기본2_01","i6104021":"E6_61_U4_기본2_02","i6104022":"E6_61_U4_기본2_04","i6104023":"E6_61_U4_기본2_05","i6104024":"E6_61_U4_기본2_06","i6104025":"E6_61_U4_기본2_07","i6104026":"E6_61_U4_기본2_08","i6104027":"E6_61_U4_기본2_09","i6104028":"E6_61_U4_기본2_10","i6104029":"E6_61_U4_기본2_11","i6104030":"E6_61_U4_기본2_12","i6104031":"E6_61_U4_기본2_13","i6104032":"E6_61_U4_기본2_14","i6104033":"E6_61_U4_기본2_15","i6104034":"E6_61_U4_기본2_16","i6104035":"E6_61_U4_기본2_17","i6104036":"E6_61_U4_기본2_18","i6104037":"E6_61_U4_기본2_19","i6104038":"E6_61_U4_기본2_20","i6104039":"E6_61_U4_기본3_01","i6104040":"E6_61_U4_기본3_02","i6104041":"E6_61_U4_기본3_03","i6104042":"E6_61_U4_기본3_04","i6104043":"E6_61_U4_기본3_05","i6104044":"E6_61_U4_기본3_06","i6104045":"E6_61_U4_기본3_07","i6104046":"E6_61_U4_기본3_08","i6104047":"E6_61_U4_기본3_09","i6104048":"E6_61_U4_기본3_10","i6104049":"E6_61_U4_기본3_11","i6104050":"E6_61_U4_기본3_12","i6104051":"E6_61_U4_기본3_13","i6104052":"E6_61_U4_기본3_14","i6104053":"E6_61_U4_기본3_16","i6104054":"E6_61_U4_기본3_17","i6104055":"E6_61_U4_기본3_18","i6104056":"E6_61_U4_기본3_19","i6104057":"E6_61_U4_기본3_20","i6104058":"E6_61_U4_기본4_01","i6104059":"E6_61_U4_기본4_02","i6104060":"E6_61_U4_기본4_03","i6104061":"E6_61_U4_기본4_04","i6104062":"E6_61_U4_기본4_05","i6104063":"E6_61_U4_기본4_06","i6104064":"E6_61_U4_기본4_07","i6104065":"E6_61_U4_기본4_08","i6104066":"E6_61_U4_기본4_09","i6104067":"E6_61_U4_기본4_10","i6105001":"E6_61_U5_기본1_01","i6105002":"E6_61_U5_기본1_03","i6105003":"E6_61_U5_기본1_04","i6105004":"E6_61_U5_기본1_05","i6105005":"E6_61_U5_기본1_06","i6105006":"E6_61_U5_기본1_07","i6105007":"E6_61_U5_기본1_08","i6105008":"E6_61_U5_기본1_09","i6105009":"E6_61_U5_기본1_10","i6105010":"E6_61_U5_기본1_11","i6105011":"E6_61_U5_기본1_12","i6105012":"E6_61_U5_기본1_13","i6105013":"E6_61_U5_기본1_14","i6105014":"E6_61_U5_기본1_15","i6105015":"E6_61_U5_기본1_16","i6105016":"E6_61_U5_기본1_17","i6105017":"E6_61_U5_기본1_18","i6105018":"E6_61_U5_기본1_19","i6105019":"E6_61_U5_기본1_20","i6105020":"E6_61_U5_기본2_01","i6105021":"E6_61_U5_기본2_03","i6105022":"E6_61_U5_기본2_04","i6105023":"E6_61_U5_기본2_05","i6105024":"E6_61_U5_기본2_06","i6105025":"E6_61_U5_기본2_07","i6105026":"E6_61_U5_기본2_08","i6105027":"E6_61_U5_기본2_09","i6105028":"E6_61_U5_기본2_10","i6105029":"E6_61_U5_기본2_11","i6105030":"E6_61_U5_기본2_12","i6105031":"E6_61_U5_기본2_13","i6105032":"E6_61_U5_기본2_14","i6105033":"E6_61_U5_기본2_15","i6105034":"E6_61_U5_기본2_16","i6105035":"E6_61_U5_기본2_17","i6105036":"E6_61_U5_기본2_18","i6105037":"E6_61_U5_기본2_19","i6105038":"E6_61_U5_기본2_20","i6105039":"E6_61_U5_기본3_01","i6105040":"E6_61_U5_기본3_02","i6105041":"E6_61_U5_기본3_03","i6105042":"E6_61_U5_기본3_04","i6105043":"E6_61_U5_기본3_05","i6105044":"E6_61_U5_기본3_06","i6105045":"E6_61_U5_기본3_07","i6105046":"E6_61_U5_기본3_08","i6105047":"E6_61_U5_기본3_09","i6105049":"E6_61_U5_기본3_11","i6105050":"E6_61_U5_기본3_12","i6105051":"E6_61_U5_기본3_13","i6105052":"E6_61_U5_기본3_14","i6105053":"E6_61_U5_기본3_15","i6105054":"E6_61_U5_기본3_16","i6105055":"E6_61_U5_기본3_17","i6105056":"E6_61_U5_기본3_18","i6105057":"E6_61_U5_기본3_19","i6105058":"E6_61_U5_기본3_20","i6105059":"E6_61_U5_기본4_01","i6105060":"E6_61_U5_기본4_02","i6105061":"E6_61_U5_기본4_03","i6105062":"E6_61_U5_기본4_04","i6105063":"E6_61_U5_기본4_05","i6105064":"E6_61_U5_기본4_06","i6105065":"E6_61_U5_기본4_07","i6105066":"E6_61_U5_기본4_08","i6105067":"E6_61_U5_기본4_09","i6105068":"E6_61_U5_기본4_10","i6106001":"E6_61_U6_기본1_01","i6106002":"E6_61_U6_기본1_03","i6106003":"E6_61_U6_기본1_04","i6106004":"E6_61_U6_기본1_05","i6106005":"E6_61_U6_기본1_06","i6106006":"E6_61_U6_기본1_07","i6106007":"E6_61_U6_기본1_08","i6106008":"E6_61_U6_기본1_09","i6106009":"E6_61_U6_기본1_10","i6106010":"E6_61_U6_기본1_11","i6106011":"E6_61_U6_기본1_12","i6106012":"E6_61_U6_기본1_13","i6106013":"E6_61_U6_기본1_14","i6106014":"E6_61_U6_기본1_15","i6106015":"E6_61_U6_기본1_16","i6106016":"E6_61_U6_기본1_17","i6106017":"E6_61_U6_기본1_18","i6106018":"E6_61_U6_기본1_19","i6106019":"E6_61_U6_기본1_20","i6106020":"E6_61_U6_기본2_01","i6106021":"E6_61_U6_기본2_03","i6106022":"E6_61_U6_기본2_04","i6106023":"E6_61_U6_기본2_06","i6106024":"E6_61_U6_기본2_07","i6106025":"E6_61_U6_기본2_08","i6106026":"E6_61_U6_기본2_09","i6106027":"E6_61_U6_기본2_10","i6106028":"E6_61_U6_기본2_11","i6106029":"E6_61_U6_기본2_12","i6106030":"E6_61_U6_기본2_13","i6106031":"E6_61_U6_기본2_14","i6106032":"E6_61_U6_기본2_15","i6106033":"E6_61_U6_기본2_16","i6106034":"E6_61_U6_기본2_17","i6106035":"E6_61_U6_기본2_18","i6106036":"E6_61_U6_기본2_19","i6106037":"E6_61_U6_기본2_20","i6106038":"E6_61_U6_기본3_01","i6106039":"E6_61_U6_기본3_03","i6106040":"E6_61_U6_기본3_04","i6106041":"E6_61_U6_기본3_05","i6106042":"E6_61_U6_기본3_06","i6106043":"E6_61_U6_기본3_07","i6106044":"E6_61_U6_기본3_08","i6106045":"E6_61_U6_기본3_09","i6106046":"E6_61_U6_기본3_10","i6106047":"E6_61_U6_기본3_11","i6106048":"E6_61_U6_기본3_12","i6106049":"E6_61_U6_기본3_13","i6106050":"E6_61_U6_기본3_14","i6106051":"E6_61_U6_기본3_15","i6106052":"E6_61_U6_기본3_16","i6106053":"E6_61_U6_기본3_17","i6106054":"E6_61_U6_기본3_18","i6106055":"E6_61_U6_기본3_19","i6106056":"E6_61_U6_기본3_20","i6106057":"E6_61_U6_기본4_01","i6106058":"E6_61_U6_기본4_02","i6106059":"E6_61_U6_기본4_03","i6106060":"E6_61_U6_기본4_04","i6106061":"E6_61_U6_기본4_05","i6106062":"E6_61_U6_기본4_06","i6106063":"E6_61_U6_기본4_07","i6106064":"E6_61_U6_기본4_08","i6106065":"E6_61_U6_기본4_09","i6106066":"E6_61_U6_기본4_10"});}
