// ---- add_31
if(!CALLS['add_31']){CALLS['add_31']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

(function(root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Grade3Sem1Generator = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  'use strict';
  const __mods = {};
  const __cache = {};
  function __resolve(fromDir, req) {
    if (!req.startsWith('.')) return req;
    const parts = (fromDir ? fromDir.split('/') : []).concat(req.split('/'));
    const out = [];
    for (const p of parts) {
      if (!p || p === '.') continue;
      if (p === '..') out.pop();
      else out.push(p);
    }
    const joined = out.join('/');
    if (__mods[joined]) return joined;
    if (__mods[joined + '.js']) return joined + '.js';
    return joined;
  }
  function __require(fromDir, req) {
    const id = __resolve(fromDir, req);
    if (__cache[id]) return __cache[id].exports;
    const fn = __mods[id];
    if (!fn) throw new Error('Bundle module not found: ' + id + ' (from ' + fromDir + ', req=' + req + ')');
    const mod = { exports: {} };
    __cache[id] = mod;
    const dir = id.includes('/') ? id.slice(0, id.lastIndexOf('/')) : '';
    fn(mod, mod.exports, function(r) { return __require(dir, r); });
    return mod.exports;
  }

  __mods["stage2/B1/pt_core.js"] = function(module, exports, require) {
/**
 * Picture_Tool (PT) Core Library — Grade 3 Math Batch 1
 * WeasyPrint-compatible SVG generator (dual-layer haloText, explicit polygon arrowheads, no paint-order).
 */
(function (global) {
  'use strict';

  const FONT_FAMILY = "'Noto Sans CJK KR', 'Noto Sans KR', sans-serif";

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new Error('PT numeric error: non-finite value ' + n);
    }
    return Number(n.toFixed(2)).toString();
  }

  function attrs(obj) {
    return Object.entries(obj)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .map(([k, v]) => `${k}="${esc(v)}"`)
      .join(' ');
  }

  const PT = {
    FONT_FAMILY,
    esc,
    fmt,

    svg(w, h, body, opts = {}) {
      const bg = opts.bg || '#ffffff';
      const vb = opts.viewBox || `0 0 ${fmt(w)} ${fmt(h)}`;
      const bgRect = opts.transparent
        ? ''
        : `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${esc(bg)}"/>`;
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${fmt(w)}" height="${fmt(h)}" style="font-family:${FONT_FAMILY};">${bgRect}${body}</svg>`;
    },

    /**
     * WeasyPrint-safe dual-layer halo text (NEVER uses paint-order="stroke").
     */
    haloText(x, y, text, opts = {}) {
      const size = opts.size || 14;
      const fill = opts.fill || '#111111';
      const halo = opts.halo || '#ffffff';
      const haloWidth = opts.haloWidth != null ? opts.haloWidth : 3.5;
      const anchor = opts.anchor || 'middle';
      const baseline = opts.baseline || 'central';
      const weight = opts.weight || '600';
      const lines = Array.isArray(text) ? text : String(text).split('\n');
      const lineHeight = opts.lineHeight || size * 1.32;
      const startY = y - ((lines.length - 1) * lineHeight) / 2;

      return lines
        .map((line, i) => {
          const ly = startY + i * lineHeight;
          const common = {
            x: fmt(x),
            y: fmt(ly),
            'font-family': FONT_FAMILY,
            'font-size': fmt(size),
            'font-weight': weight,
            'text-anchor': anchor,
            'dominant-baseline': baseline,
          };
          const back = `<text ${attrs({
            ...common,
            fill: 'none',
            stroke: halo,
            'stroke-width': fmt(haloWidth),
            'stroke-linejoin': 'round',
            'stroke-linecap': 'round',
          })}>${esc(line)}</text>`;
          const front = `<text ${attrs({
            ...common,
            fill,
            stroke: 'none',
          })}>${esc(line)}</text>`;
          return back + front;
        })
        .join('');
    },

    text(x, y, text, opts = {}) {
      const size = opts.size || 14;
      const fill = opts.fill || '#111111';
      const anchor = opts.anchor || 'middle';
      const baseline = opts.baseline || 'central';
      const weight = opts.weight || '500';
      const lines = Array.isArray(text) ? text : String(text).split('\n');
      const lineHeight = opts.lineHeight || size * 1.32;
      const startY = y - ((lines.length - 1) * lineHeight) / 2;
      return lines
        .map((line, i) => {
          const ly = startY + i * lineHeight;
          return `<text ${attrs({
            x: fmt(x),
            y: fmt(ly),
            'font-family': FONT_FAMILY,
            'font-size': fmt(size),
            'font-weight': weight,
            'text-anchor': anchor,
            'dominant-baseline': baseline,
            fill,
          })}>${esc(line)}</text>`;
        })
        .join('');
    },

    line(x1, y1, x2, y2, opts = {}) {
      return `<line ${attrs({
        x1: fmt(x1),
        y1: fmt(y1),
        x2: fmt(x2),
        y2: fmt(y2),
        stroke: opts.stroke || '#111111',
        'stroke-width': fmt(opts.sw || 1.8),
        'stroke-dasharray': opts.dash || '',
        'stroke-linecap': opts.cap || 'round',
      })}/>`;
    },

    rect(x, y, w, h, opts = {}) {
      return `<rect ${attrs({
        x: fmt(x),
        y: fmt(y),
        width: fmt(w),
        height: fmt(h),
        rx: opts.rx ? fmt(opts.rx) : '',
        ry: opts.ry ? fmt(opts.ry) : '',
        fill: opts.fill !== undefined ? opts.fill : 'none',
        stroke: opts.stroke !== undefined ? opts.stroke : '#111111',
        'stroke-width': fmt(opts.sw != null ? opts.sw : 1.8),
        'stroke-dasharray': opts.dash || '',
        'fill-opacity': opts.opacity != null ? fmt(opts.opacity) : '',
      })}/>`;
    },

    poly(pts, opts = {}) {
      const pStr = pts.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' ');
      return `<polygon ${attrs({
        points: pStr,
        fill: opts.fill !== undefined ? opts.fill : 'none',
        stroke: opts.stroke !== undefined ? opts.stroke : '#111111',
        'stroke-width': fmt(opts.sw != null ? opts.sw : 1.8),
        'stroke-linejoin': opts.join || 'round',
        'stroke-dasharray': opts.dash || '',
        'fill-opacity': opts.opacity != null ? fmt(opts.opacity) : '',
      })}/>`;
    },

    polyline(pts, opts = {}) {
      const pStr = pts.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' ');
      return `<polyline ${attrs({
        points: pStr,
        fill: 'none',
        stroke: opts.stroke || '#111111',
        'stroke-width': fmt(opts.sw || 1.8),
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
        'stroke-dasharray': opts.dash || '',
      })}/>`;
    },

    circle(cx, cy, r, opts = {}) {
      return `<circle ${attrs({
        cx: fmt(cx),
        cy: fmt(cy),
        r: fmt(r),
        fill: opts.fill !== undefined ? opts.fill : 'none',
        stroke: opts.stroke !== undefined ? opts.stroke : '#111111',
        'stroke-width': fmt(opts.sw != null ? opts.sw : 1.8),
        'stroke-dasharray': opts.dash || '',
        'fill-opacity': opts.opacity != null ? fmt(opts.opacity) : '',
      })}/>`;
    },

    ellipse(cx, cy, rx, ry, opts = {}) {
      return `<ellipse ${attrs({
        cx: fmt(cx),
        cy: fmt(cy),
        rx: fmt(rx),
        ry: fmt(ry),
        fill: opts.fill !== undefined ? opts.fill : 'none',
        stroke: opts.stroke !== undefined ? opts.stroke : '#111111',
        'stroke-width': fmt(opts.sw != null ? opts.sw : 1.8),
        'stroke-dasharray': opts.dash || '',
        'fill-opacity': opts.opacity != null ? fmt(opts.opacity) : '',
      })}/>`;
    },

    path(d, opts = {}) {
      return `<path ${attrs({
        d,
        fill: opts.fill !== undefined ? opts.fill : 'none',
        stroke: opts.stroke !== undefined ? opts.stroke : '#111111',
        'stroke-width': fmt(opts.sw != null ? opts.sw : 1.8),
        'stroke-linecap': opts.cap || 'round',
        'stroke-linejoin': opts.join || 'round',
        'stroke-dasharray': opts.dash || '',
        'fill-opacity': opts.opacity != null ? fmt(opts.opacity) : '',
      })}/>`;
    },

    dot(x, y, r = 3.2, fill = '#111111') {
      return PT.circle(x, y, r, { fill, stroke: 'none', sw: 0 });
    },

    arrowHead(tipX, tipY, angleRad, size = 8, color = '#111111') {
      const a1 = angleRad + Math.PI * 0.82;
      const a2 = angleRad - Math.PI * 0.82;
      const p1 = [tipX + Math.cos(a1) * size, tipY + Math.sin(a1) * size];
      const p2 = [tipX + Math.cos(a2) * size, tipY + Math.sin(a2) * size];
      return PT.poly([[tipX, tipY], p1, p2], { fill: color, stroke: 'none', sw: 0 });
    },

    arrow(x1, y1, x2, y2, opts = {}) {
      const color = opts.stroke || '#111111';
      const sw = opts.sw || 2;
      const headSize = opts.headSize || 8;
      const ang = Math.atan2(y2 - y1, x2 - x1);
      const ex = x2 - Math.cos(ang) * (headSize * 0.65);
      const ey = y2 - Math.sin(ang) * (headSize * 0.65);
      return (
        PT.line(x1, y1, ex, ey, { stroke: color, sw, dash: opts.dash }) +
        PT.arrowHead(x2, y2, ang, headSize, color)
      );
    },

    curvedArrow(x1, y1, cx, cy, x2, y2, opts = {}) {
      const color = opts.stroke || '#111111';
      const sw = opts.sw || 1.6;
      const headSize = opts.headSize || 7;
      const ang = Math.atan2(y2 - cy, x2 - cx);
      const d = `M ${fmt(x1)} ${fmt(y1)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(x2)} ${fmt(y2)}`;
      return PT.path(d, { stroke: color, sw, dash: opts.dash }) + PT.arrowHead(x2, y2, ang, headSize, color);
    },

    rightAngle(vx, vy, p1, p2, size = 11, opts = {}) {
      const d1x = p1[0] - vx, d1y = p1[1] - vy;
      const l1 = Math.hypot(d1x, d1y) || 1;
      const u1x = (d1x / l1) * size, u1y = (d1y / l1) * size;

      const d2x = p2[0] - vx, d2y = p2[1] - vy;
      const l2 = Math.hypot(d2x, d2y) || 1;
      const u2x = (d2x / l2) * size, u2y = (d2y / l2) * size;

      const a = [vx + u1x, vy + u1y];
      const b = [vx + u1x + u2x, vy + u1y + u2y];
      const c = [vx + u2x, vy + u2y];
      return PT.polyline([a, b, c], {
        stroke: opts.stroke || '#dc2626',
        sw: opts.sw || 1.6,
      });
    },

    /**
     * Outward-curved dashed dimension arc with haloed label.
     * bulge > 0 curves to the left of vector (p1 -> p2) in screen coords (Wait: normal (-dy, dx)/len).
     * Positive bulge pushes along (-dy, dx)/len. For horizontal left-to-right (dx>0, dy=0), normal is (0, 1) (downward).
     * Negative bulge pushes upward (0, -1).
     */
    dimArc(x1, y1, x2, y2, bulge, label, opts = {}) {
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const cx = mx + nx * bulge * 2;
      const cy = my + ny * bulge * 2;
      const lx = mx + nx * bulge + (opts.labelDx || 0);
      const ly = my + ny * bulge + (opts.labelDy || 0);
      const d = `M ${fmt(x1)} ${fmt(y1)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(x2)} ${fmt(y2)}`;
      let out = PT.path(d, {
        stroke: opts.stroke || '#475569',
        sw: opts.sw || 1.25,
        dash: opts.dash || '4,3',
      });
      if (label === '__BOX__') {
        const bw = opts.boxW || 28;
        const bh = opts.boxH || 22;
        out += PT.rect(lx - bw / 2, ly - bh / 2, bw, bh, {
          fill: '#ffffff',
          stroke: '#111111',
          sw: 1.5,
          rx: 2,
        });
        if (opts.unit) {
          out += PT.haloText(lx + bw / 2 + 16, ly, opts.unit, {
            size: opts.size || 13,
            weight: '600',
          });
        }
      } else if (label) {
        out += PT.haloText(lx, ly, label, {
          size: opts.size || 13,
          fill: opts.fill || '#111111',
          weight: opts.weight || '600',
          haloWidth: 4.5,
        });
      }
      return out;
    },

    grid(x, y, cols, rows, cell, opts = {}) {
      const stroke = opts.stroke || '#60a5fa';
      const sw = opts.sw || 0.9;
      const dash = opts.dash || '3,2';
      let out = '';
      for (let c = 0; c <= cols; c++) {
        const gx = x + c * cell;
        out += PT.line(gx, y, gx, y + rows * cell, { stroke, sw, dash });
      }
      for (let r = 0; r <= rows; r++) {
        const gy = y + r * cell;
        out += PT.line(x, gy, x + cols * cell, gy, { stroke, sw, dash });
      }
      return out;
    },

    dotGrid(x, y, cols, rows, dx, dy, opts = {}) {
      let out = '';
      if (opts.frame) {
        const padX = opts.padX != null ? opts.padX : dx * 0.9;
        const padY = opts.padY != null ? opts.padY : dy * 0.85;
        out += PT.rect(
          x - padX,
          y - padY,
          (cols - 1) * dx + padX * 2,
          (rows - 1) * dy + padY * 2,
          { fill: '#ffffff', stroke: '#334155', sw: 1.3 }
        );
      }
      const r = opts.dotR || 2.1;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          out += PT.dot(x + col * dx, y + row * dy, r, opts.dotFill || '#111111');
        }
      }
      return out;
    },

    circledChar(x, y, ch, opts = {}) {
      const r = opts.r || 10.5;
      const stroke = opts.stroke || '#111111';
      const fill = opts.fill || '#ffffff';
      const size = opts.size || 12;
      return (
        PT.circle(x, y, r, { fill, stroke, sw: 1.3 }) +
        PT.text(x, y + 0.5, ch, { size, weight: '600', fill: '#111111' })
      );
    },

    /**
     * Textbook blue 3D Base-10 blocks (수 모형): 100-flat, 10-rod, 1-cube
     */
    baseTenFlat(x, y, cell = 6.2) {
      const w = cell * 10;
      const h = cell * 10;
      const dx = 4.5, dy = -3.8;
      let out = '';
      // Top bevel
      out += PT.poly(
        [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]],
        { fill: '#bae6fd', stroke: '#0369a1', sw: 0.9 }
      );
      // Right bevel
      out += PT.poly(
        [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]],
        { fill: '#38bdf8', stroke: '#0369a1', sw: 0.9 }
      );
      // Front face
      out += PT.rect(x, y, w, h, { fill: '#7dd3fc', stroke: '#0369a1', sw: 1.0 });
      // Grid lines
      for (let i = 1; i < 10; i++) {
        out += PT.line(x + i * cell, y, x + i * cell, y + h, { stroke: '#0284c7', sw: 0.5 });
        out += PT.line(x, y + i * cell, x + w, y + i * cell, { stroke: '#0284c7', sw: 0.5 });
      }
      return out;
    },

    baseTenRod(x, y, cell = 6.2) {
      const w = cell;
      const h = cell * 10;
      const dx = 3.2, dy = -2.8;
      let out = '';
      out += PT.poly(
        [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]],
        { fill: '#bae6fd', stroke: '#0369a1', sw: 0.85 }
      );
      out += PT.poly(
        [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]],
        { fill: '#38bdf8', stroke: '#0369a1', sw: 0.85 }
      );
      out += PT.rect(x, y, w, h, { fill: '#7dd3fc', stroke: '#0369a1', sw: 0.9 });
      for (let i = 1; i < 10; i++) {
        out += PT.line(x, y + i * cell, x + w, y + i * cell, { stroke: '#0284c7', sw: 0.55 });
      }
      return out;
    },

    baseTenCube(x, y, cell = 6.8) {
      const dx = 3.2, dy = -2.8;
      let out = '';
      out += PT.poly(
        [[x, y], [x + dx, y + dy], [x + cell + dx, y + dy], [x + cell, y]],
        { fill: '#bae6fd', stroke: '#0369a1', sw: 0.8 }
      );
      out += PT.poly(
        [[x + cell, y], [x + cell + dx, y + dy], [x + cell + dx, y + cell + dy], [x + cell, y + cell]],
        { fill: '#38bdf8', stroke: '#0369a1', sw: 0.8 }
      );
      out += PT.rect(x, y, cell, cell, { fill: '#7dd3fc', stroke: '#0369a1', sw: 0.85 });
      return out;
    },

    baseTenRow(x, y, hCount, tCount, oCount, opts = {}) {
      const cell = opts.cell || 6.2;
      let out = '';
      let curX = x;

      // Hundreds (draw back to front so front flat is crisp)
      const hStepX = 11;
      const hStepY = 6;
      if (hCount > 0) {
        for (let i = hCount - 1; i >= 0; i--) {
          out += PT.baseTenFlat(curX + i * hStepX, y - i * hStepY, cell);
        }
        curX += cell * 10 + (hCount - 1) * hStepX + 26;
      }

      // Tens
      if (tCount > 0) {
        const tGap = cell + 8.5;
        for (let i = 0; i < tCount; i++) {
          out += PT.baseTenRod(curX + i * tGap, y, cell);
        }
        curX += tCount * tGap + 18;
      }

      // Ones (up to 5 per column)
      if (oCount > 0) {
        const cSize = cell + 0.6;
        const rowGap = cSize + 5.5;
        const colGap = cSize + 8;
        for (let i = 0; i < oCount; i++) {
          const col = Math.floor(i / 5);
          const row = i % 5;
          out += PT.baseTenCube(curX + col * colGap, y + row * rowGap, cSize);
        }
      }
      return out;
    },

    numberCard(x, y, w, h, label, opts = {}) {
      const bg = opts.bg || '#e9d5ff';
      const bd = opts.bd || '#7e22ce';
      const rx = opts.rx != null ? opts.rx : 5;
      const size = opts.size || Math.round(h * 0.56);
      return (
        PT.rect(x + 2, y + 2.5, w, h, { fill: '#cbd5e1', stroke: 'none', sw: 0, rx }) +
        PT.rect(x, y, w, h, { fill: bg, stroke: bd, sw: 2.0, rx }) +
        PT.text(x + w / 2, y + h / 2 + 0.5, label, { size, weight: '700', fill: '#111111' })
      );
    },

    tornCard(x, y, w, h, label, opts = {}) {
      const bg = opts.bg || '#fbcfe8';
      const bd = opts.bd || '#db2777';
      const side = opts.tornSide || 'right';
      const zig = 6;
      let d = '';
      if (side === 'right') {
        const steps = 6;
        const sh = h / steps;
        d = `M ${fmt(x + 4)} ${fmt(y)} L ${fmt(x + w)} ${fmt(y)}`;
        for (let i = 0; i < steps; i++) {
          const ty = y + (i + 0.5) * sh;
          const by = y + (i + 1) * sh;
          d += ` L ${fmt(x + w - zig)} ${fmt(ty)} L ${fmt(x + w)} ${fmt(by)}`;
        }
        d += ` L ${fmt(x + 4)} ${fmt(y + h)} Q ${fmt(x)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - 4)} L ${fmt(x)} ${fmt(y + 4)} Q ${fmt(x)} ${fmt(y)} ${fmt(x + 4)} ${fmt(y)} Z`;
      } else {
        const steps = 6;
        const sh = h / steps;
        d = `M ${fmt(x)} ${fmt(y)} L ${fmt(x + w - 4)} ${fmt(y)} Q ${fmt(x + w)} ${fmt(y)} ${fmt(x + w)} ${fmt(y + 4)} L ${fmt(x + w)} ${fmt(y + h - 4)} Q ${fmt(x + w)} ${fmt(y + h)} ${fmt(x + w - 4)} ${fmt(y + h)} L ${fmt(x)} ${fmt(y + h)}`;
        for (let i = steps - 1; i >= 0; i--) {
          const ty = y + (i + 0.5) * sh;
          const by = y + i * sh;
          d += ` L ${fmt(x + zig)} ${fmt(ty)} L ${fmt(x)} ${fmt(by)}`;
        }
        d += ' Z';
      }
      const tx = side === 'right' ? x + (w - zig) / 2 : x + zig + (w - zig) / 2;
      return (
        PT.path(d, { fill: bg, stroke: bd, sw: 2.0 }) +
        PT.text(tx, y + h / 2 + 0.5, label, { size: opts.size || 24, weight: '700', fill: '#111111' })
      );
    },

    /**
     * Clean copyright-safe speech bubble UI (Strategy B — no cartoon characters).
     */
    speechBubble(x, y, w, h, lines, opts = {}) {
      const bg = opts.bg || '#f8fafc';
      const bd = opts.bd || '#334155';
      const speaker = opts.speaker || '';
      const badgeBg = opts.badgeBg || '#3b82f6';
      const tailSide = opts.tailSide || 'bottom-left';
      let out = '';

      // Bubble body
      out += PT.rect(x, y, w, h, { fill: bg, stroke: bd, sw: 1.6, rx: 12 });

      // Tail
      if (tailSide === 'bottom-left') {
        out += PT.poly(
          [[x + 22, y + h - 1], [x + 14, y + h + 11], [x + 36, y + h - 1]],
          { fill: bg, stroke: bd, sw: 1.6 }
        );
        out += PT.line(x + 23, y + h, x + 35, y + h, { stroke: bg, sw: 2.6 });
      } else if (tailSide === 'bottom-right') {
        out += PT.poly(
          [[x + w - 36, y + h - 1], [x + w - 14, y + h + 11], [x + w - 22, y + h - 1]],
          { fill: bg, stroke: bd, sw: 1.6 }
        );
        out += PT.line(x + w - 35, y + h, x + w - 23, y + h, { stroke: bg, sw: 2.6 });
      } else if (tailSide === 'left') {
        out += PT.poly(
          [[x + 1, y + h / 2 - 7], [x - 10, y + h / 2], [x + 1, y + h / 2 + 7]],
          { fill: bg, stroke: bd, sw: 1.6 }
        );
        out += PT.line(x, y + h / 2 - 6, x, y + h / 2 + 6, { stroke: bg, sw: 2.6 });
      } else if (tailSide === 'right') {
        out += PT.poly(
          [[x + w - 1, y + h / 2 - 7], [x + w + 10, y + h / 2], [x + w - 1, y + h / 2 + 7]],
          { fill: bg, stroke: bd, sw: 1.6 }
        );
        out += PT.line(x + w, y + h / 2 - 6, x + w, y + h / 2 + 6, { stroke: bg, sw: 2.6 });
      }

      // Text inside
      out += PT.text(x + w / 2, y + h / 2, lines, {
        size: opts.size || 13,
        weight: '500',
        fill: '#0f172a',
        lineHeight: (opts.size || 13) * 1.45,
      });

      // Speaker pill
      if (speaker) {
        const sw = Math.max(48, speaker.length * 14 + 20);
        const sh = 22;
        let sx = x + 6;
        let sy = y + h + 14;
        if (tailSide === 'bottom-right') sx = x + w - sw - 6;
        else if (tailSide === 'left') { sx = x - sw - 16; sy = y + h / 2 - sh / 2; }
        else if (tailSide === 'right') { sx = x + w + 16; sy = y + h / 2 - sh / 2; }
        out += PT.rect(sx, sy, sw, sh, { fill: badgeBg, stroke: 'none', sw: 0, rx: 11 });
        out += PT.text(sx + sw / 2, sy + sh / 2 + 0.5, speaker, {
          size: 11.5,
          weight: '700',
          fill: '#ffffff',
        });
      }
      return out;
    },

    clock(cx, cy, r, hour, minute, opts = {}) {
      const rimColor = opts.rimColor || '#f472b6';
      const rimStroke = opts.rimStroke || '#db2777';
      let out = '';
      // Outer rim
      out += PT.circle(cx, cy, r, { fill: rimColor, stroke: rimStroke, sw: 2.2 });
      // Inner face
      out += PT.circle(cx, cy, r * 0.85, { fill: '#ffffff', stroke: rimStroke, sw: 1.2 });

      // 60 ticks
      for (let i = 0; i < 60; i++) {
        const ang = (i * 6 - 90) * (Math.PI / 180);
        const isHour = i % 5 === 0;
        const r1 = r * (isHour ? 0.75 : 0.79);
        const r2 = r * 0.83;
        out += PT.line(
          cx + Math.cos(ang) * r1,
          cy + Math.sin(ang) * r1,
          cx + Math.cos(ang) * r2,
          cy + Math.sin(ang) * r2,
          { stroke: '#334155', sw: isHour ? 1.8 : 0.9 }
        );
      }

      // Hour numbers
      for (let h = 1; h <= 12; h++) {
        const ang = (h * 30 - 90) * (Math.PI / 180);
        const nr = r * 0.63;
        out += PT.text(cx + Math.cos(ang) * nr, cy + Math.sin(ang) * nr + 0.5, String(h), {
          size: r * 0.16,
          weight: '700',
          fill: '#1e293b',
        });
      }

      // Minute hand
      const mAng = (minute * 6 - 90) * (Math.PI / 180);
      out += PT.line(
        cx,
        cy,
        cx + Math.cos(mAng) * (r * 0.49),
        cy + Math.sin(mAng) * (r * 0.49),
        { stroke: opts.minColor || '#16a34a', sw: 3.0 }
      );

      // Hour hand
      const hAng = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);
      out += PT.line(
        cx,
        cy,
        cx + Math.cos(hAng) * (r * 0.30),
        cy + Math.sin(hAng) * (r * 0.30),
        { stroke: opts.hourColor || '#dc2626', sw: 4.2 }
      );

      // Center pin
      out += PT.circle(cx, cy, 4.5, { fill: '#ffffff', stroke: '#dc2626', sw: 2.0 });
      return out;
    },
  };

  global.PT = PT;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PT;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);

  };

  __mods["stage2/B1/templates_001_025.js"] = function(module, exports, require) {
/**
 * Grade 3 Math Stage 2 — Parameterized PT Templates: IMG_001 ~ IMG_025
 */
(function (global) {
  'use strict';

  const T = {};

  // IMG_001: 덧셈 흐름 상자 [423] -> [+324] -> [ ]
  T.IMG_001 = {
    id: 'IMG_001',
    img_ids: ['IMG_001'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { startVal: '423', op: '+324', endVal: '' },
    variationParams: { startVal: '256', op: '+418', endVal: '' },
    render(p, PT) {
      const W = 320, H = 76;
      let b = '';
      // Left box
      b += PT.rect(18, 22, 66, 32, { fill: '#ffffff', stroke: '#111111', sw: 1.6 });
      b += PT.text(51, 38.5, p.startVal, { size: 15, weight: '600' });
      // Arrow 1
      b += PT.arrow(92, 38, 120, 38, { sw: 1.6, headSize: 7 });
      // Middle op box
      b += PT.rect(128, 16, 76, 44, { fill: '#f8fafc', stroke: '#111111', sw: 1.6 });
      b += PT.text(166, 38.5, p.op, { size: 15, weight: '600' });
      // Arrow 2
      b += PT.arrow(212, 38, 240, 38, { sw: 1.6, headSize: 7 });
      // Right answer box
      b += PT.rect(248, 22, 54, 32, { fill: '#ffffff', stroke: '#111111', sw: 1.6 });
      if (p.endVal) {
        b += PT.text(275, 38.5, p.endVal, { size: 15, weight: '600' });
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_002: UNIQUE (전략 C) — 약도/노선도(준하네 집-은행-도서관) -> 표준 SVG 노선도 도식으로 재설계
  T.IMG_002 = {
    id: 'IMG_002',
    img_ids: ['IMG_002'],
    classification: 'UNIQUE',
    strategy: '전략 C',
    defaultParams: {
      places: ['준하네 집', '은행', '도서관'],
      d1: '135 m',
      d2: '239 m',
      ratio: 0.42,
    },
    variationParams: {
      places: ['민수네 집', '우체국', '학교'],
      d1: '215 m',
      d2: '348 m',
      ratio: 0.46,
    },
    render(p, PT) {
      const W = 340, H = 112;
      const y = 54;
      const x1 = 44, x3 = 296;
      const x2 = x1 + (x3 - x1) * (p.ratio || 0.42);
      const colors = ['#2563eb', '#059669', '#d97706'];
      const xs = [x1, x2, x3];
      let b = '';

      // Clean schematic route line
      b += PT.line(x1, y, x3, y, { stroke: '#475569', sw: 3.2 });

      // Outward dashed distance arcs below
      b += PT.dimArc(x1, y + 6, x2, y + 6, 20, p.d1, { size: 12.5, stroke: '#64748b' });
      b += PT.dimArc(x2, y + 6, x3, y + 6, 20, p.d2, { size: 12.5, stroke: '#64748b' });

      // Minimalist geometric station/place nodes (no clipart)
      xs.forEach((cx, idx) => {
        b += PT.circle(cx, y, 12, { fill: '#ffffff', stroke: colors[idx], sw: 2.4 });
        b += PT.circle(cx, y, 5, { fill: colors[idx], stroke: 'none', sw: 0 });
        b += PT.haloText(cx, y - 24, p.places[idx], {
          size: 12.5,
          weight: '700',
          fill: '#0f172a',
        });
      });

      return PT.svg(W, H, b);
    },
  };

  // IMG_003: 수 모형 (345)
  T.IMG_003 = {
    id: 'IMG_003',
    img_ids: ['IMG_003'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { h: 3, t: 4, o: 5 },
    variationParams: { h: 4, t: 2, o: 7 },
    render(p, PT) {
      const W = 320, H = 116;
      const b = PT.baseTenRow(18, 40, p.h, p.t, p.o, { cell: 5.8 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_004: 전체-부분 선분 도식 (648 m / 325 m, ㉠)
  T.IMG_004 = {
    id: 'IMG_004',
    img_ids: ['IMG_004'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { total: '648 m', left: '325 m', right: 'ㄱ', ratio: 0.52 },
    variationParams: { total: '785 m', left: '412 m', right: 'ㄱ', ratio: 0.55 },
    render(p, PT) {
      const W = 320, H = 106;
      const x1 = 22, x3 = 298, y = 52;
      const x2 = x1 + (x3 - x1) * (p.ratio || 0.52);
      let b = '';
      // Top overall arc (negative bulge = upward)
      b += PT.dimArc(x1, y, x3, y, -22, p.total, { size: 13.5 });
      // Main horizontal segment + ticks
      b += PT.line(x1, y, x3, y, { stroke: '#111111', sw: 1.8 });
      b += PT.line(x1, y - 5, x1, y + 5, { sw: 1.5 });
      b += PT.line(x2, y - 5, x2, y + 5, { sw: 1.5 });
      b += PT.line(x3, y - 5, x3, y + 5, { sw: 1.5 });
      // Bottom left arc
      b += PT.dimArc(x1, y, x2, y, 22, p.left, { size: 13 });
      // Bottom right arc with circled char
      b += PT.dimArc(x2, y, x3, y, 22, '', { size: 13 });
      b += PT.circledChar((x2 + x3) / 2, y + 22, p.right, { r: 10.5, size: 12 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_005: 2줄 수 모형 덧셈 (225 + 163)
  T.IMG_005 = {
    id: 'IMG_005',
    img_ids: ['IMG_005'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { top: { h: 2, t: 2, o: 5 }, bottom: { h: 1, t: 6, o: 3 } },
    variationParams: { top: { h: 3, t: 4, o: 2 }, bottom: { h: 2, t: 3, o: 5 } },
    render(p, PT) {
      const W = 320, H = 190;
      let b = '';
      b += PT.baseTenRow(18, 22, p.top.h, p.top.t, p.top.o, { cell: 5.5 });
      b += PT.baseTenRow(18, 114, p.bottom.h, p.bottom.t, p.bottom.o, { cell: 5.5 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_006: 세 변의 길이가 표시된 삼각형
  T.IMG_006 = {
    id: 'IMG_006',
    img_ids: ['IMG_006'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { left: '427 cm', right: '439 cm', bottom: '432 cm' },
    variationParams: { left: '315 cm', right: '368 cm', bottom: '342 cm' },
    render(p, PT) {
      const W = 250, H = 175;
      const top = [125, 22];
      const bl = [54, 136];
      const br = [196, 136];
      let b = '';
      b += PT.poly([top, bl, br], { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      // Outward arcs:
      // bl -> top: dx=71, dy=-114, normal (-dy, dx) = (114, 71) -> inward, so negative bulge goes outward left
      b += PT.dimArc(bl[0], bl[1], top[0], top[1], -20, p.left, { size: 12.5, labelDx: -12 });
      // top -> br: dx=71, dy=114, normal (-114, 71) -> inward, so negative bulge goes outward right
      b += PT.dimArc(top[0], top[1], br[0], br[1], -20, p.right, { size: 12.5, labelDx: 12 });
      // bl -> br: dx=142, dy=0, normal (0, 1) -> downward (outward)
      b += PT.dimArc(bl[0], bl[1], br[0], br[1], 18, p.bottom, { size: 12.5, labelDy: 2 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_007: UNIQUE (전략 B) — 캐릭터 말풍선 대화 -> 캐릭터 제거 후 텍스트/말풍선 UI로 변환
  T.IMG_007 = {
    id: 'IMG_007',
    img_ids: ['IMG_007'],
    classification: 'UNIQUE',
    strategy: '전략 B',
    defaultParams: {
      speakerA: '학생 A',
      textA: ['난 328마리', '접었어.'],
      speakerB: '학생 B',
      textB: ['난 382마리', '접었어.'],
    },
    variationParams: {
      speakerA: '서연',
      textA: ['난 245마리', '접었어.'],
      speakerB: '도윤',
      textB: ['난 419마리', '접었어.'],
    },
    render(p, PT) {
      const W = 330, H = 132;
      let b = '';
      b += PT.speechBubble(16, 16, 136, 66, p.textA, {
        bg: '#eff6ff',
        bd: '#2563eb',
        speaker: p.speakerA,
        badgeBg: '#2563eb',
        tailSide: 'bottom-left',
        size: 13.5,
      });
      b += PT.speechBubble(178, 16, 136, 66, p.textB, {
        bg: '#f0fdf4',
        bd: '#16a34a',
        speaker: p.speakerB,
        badgeBg: '#16a34a',
        tailSide: 'bottom-right',
        size: 13.5,
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_008: 숫자 카드 3장 (5, 2, 8)
  T.IMG_008 = {
    id: 'IMG_008',
    img_ids: ['IMG_008'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { nums: ['5', '2', '8'] },
    variationParams: { nums: ['4', '7', '1'] },
    render(p, PT) {
      const W = 280, H = 68;
      const palette = [
        { bg: '#d8b4fe', bd: '#7e22ce' },
        { bg: '#fbcfe8', bd: '#db2777' },
        { bg: '#86efac', bd: '#15803d' },
      ];
      let b = '';
      p.nums.forEach((n, i) => {
        b += PT.numberCard(28 + i * 92, 12, 42, 44, n, palette[i % palette.length]);
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_009: 수 모형 (234)
  T.IMG_009 = {
    id: 'IMG_009',
    img_ids: ['IMG_009'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { h: 2, t: 3, o: 4 },
    variationParams: { h: 3, t: 1, o: 6 },
    render(p, PT) {
      const W = 290, H = 100;
      const b = PT.baseTenRow(18, 24, p.h, p.t, p.o, { cell: 5.8 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_010: 색테이프 연결 도식 (461, 127, 전체 □)
  T.IMG_010 = {
    id: 'IMG_010',
    img_ids: ['IMG_010'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { left: '461', right: '127', ratio: 0.74, fill: '#facc15' },
    variationParams: { left: '534', right: '219', ratio: 0.68, fill: '#86efac' },
    render(p, PT) {
      const W = 320, H = 108;
      const x1 = 20, x3 = 300, y = 46, th = 18;
      const x2 = x1 + (x3 - x1) * (p.ratio || 0.74);
      let b = '';
      // Top arcs
      b += PT.dimArc(x1, y, x2, y, -16, p.left, { size: 13 });
      b += PT.dimArc(x2, y, x3, y, -16, p.right, { size: 13 });
      // Colored tape rectangles
      b += PT.rect(x1, y, x2 - x1, th, { fill: p.fill || '#facc15', stroke: '#111111', sw: 1.4 });
      b += PT.rect(x2, y, x3 - x2, th, { fill: p.fill || '#facc15', stroke: '#111111', sw: 1.4 });
      // Bottom total arc with blank box
      b += PT.dimArc(x1, y + th, x3, y + th, 18, '__BOX__', { boxW: 36, boxH: 22 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_011: 숫자 카드 3장 (3, 5, 6)
  T.IMG_011 = {
    id: 'IMG_011',
    img_ids: ['IMG_011'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { nums: ['3', '5', '6'] },
    variationParams: { nums: ['2', '7', '9'] },
    render(p, PT) {
      const W = 280, H = 68;
      const palette = [
        { bg: '#d8b4fe', bd: '#7e22ce' },
        { bg: '#fbcfe8', bd: '#db2777' },
        { bg: '#86efac', bd: '#15803d' },
      ];
      let b = '';
      p.nums.forEach((n, i) => {
        b += PT.numberCard(28 + i * 92, 12, 42, 44, n, palette[i % palette.length]);
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_012: UNIQUE (전략 C) — 약도/노선도(공원-경희네 집-체육관) -> 표준 SVG 노선도 도식으로 재설계
  T.IMG_012 = {
    id: 'IMG_012',
    img_ids: ['IMG_012'],
    classification: 'UNIQUE',
    strategy: '전략 C',
    defaultParams: {
      leftPlace: '공원',
      topPlace: '경희네 집',
      rightPlace: '체육관',
      dLeft: '347 m',
      dRight: '430 m',
    },
    variationParams: {
      leftPlace: '도서관',
      topPlace: '하늘이네 집',
      rightPlace: '수영장',
      dLeft: '285 m',
      dRight: '510 m',
    },
    render(p, PT) {
      const W = 340, H = 148;
      const pL = [54, 108];
      const pT = [170, 38];
      const pR = [286, 108];
      let b = '';

      // Route segments
      b += PT.line(pL[0], pL[1], pT[0], pT[1], { stroke: '#475569', sw: 3.2 });
      b += PT.line(pT[0], pT[1], pR[0], pR[1], { stroke: '#475569', sw: 3.2 });

      // Outward dashed distance arcs above each leg
      b += PT.dimArc(pL[0], pL[1], pT[0], pT[1], -18, p.dLeft, { size: 12.5, labelDx: -10, labelDy: -4 });
      b += PT.dimArc(pT[0], pT[1], pR[0], pR[1], -18, p.dRight, { size: 12.5, labelDx: 10, labelDy: -4 });

      // Geometric nodes
      const nodes = [
        { pt: pL, label: p.leftPlace, color: '#16a34a', ly: 24 },
        { pt: pT, label: p.topPlace, color: '#dc2626', ly: -22 },
        { pt: pR, label: p.rightPlace, color: '#2563eb', ly: 24 },
      ];
      nodes.forEach((n) => {
        b += PT.circle(n.pt[0], n.pt[1], 11, { fill: '#ffffff', stroke: n.color, sw: 2.4 });
        b += PT.circle(n.pt[0], n.pt[1], 4.5, { fill: n.color, stroke: 'none', sw: 0 });
        b += PT.haloText(n.pt[0], n.pt[1] + n.ly, n.label, { size: 12.5, weight: '700' });
      });

      return PT.svg(W, H, b);
    },
  };

  // IMG_013: 찢어진 수 카드 (372, 2[찢어짐])
  T.IMG_013 = {
    id: 'IMG_013',
    img_ids: ['IMG_013'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { leftNum: '372', rightNum: '2', tornSide: 'right' },
    variationParams: { leftNum: '458', rightNum: '3', tornSide: 'right' },
    render(p, PT) {
      const W = 280, H = 74;
      let b = '';
      b += PT.numberCard(24, 14, 92, 46, p.leftNum, { bg: '#d8b4fe', bd: '#7e22ce', size: 24 });
      b += PT.tornCard(182, 14, 62, 46, p.rightNum, {
        bg: '#fbcfe8',
        bd: '#db2777',
        size: 24,
        tornSide: p.tornSide || 'right',
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_014: 수 모형 (253)
  T.IMG_014 = {
    id: 'IMG_014',
    img_ids: ['IMG_014'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { h: 2, t: 5, o: 3 },
    variationParams: { h: 1, t: 4, o: 8 },
    render(p, PT) {
      const W = 310, H = 100;
      const b = PT.baseTenRow(18, 24, p.h, p.t, p.o, { cell: 5.6 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_015: 숫자 카드 4장 (1, 3, 7, 8)
  T.IMG_015 = {
    id: 'IMG_015',
    img_ids: ['IMG_015'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { nums: ['1', '3', '7', '8'] },
    variationParams: { nums: ['2', '4', '6', '9'] },
    render(p, PT) {
      const W = 310, H = 68;
      const palette = [
        { bg: '#d8b4fe', bd: '#7e22ce' },
        { bg: '#fbcfe8', bd: '#db2777' },
        { bg: '#86efac', bd: '#15803d' },
        { bg: '#fde047', bd: '#ca8a04' },
      ];
      let b = '';
      p.nums.forEach((n, i) => {
        b += PT.numberCard(18 + i * 74, 12, 42, 44, n, palette[i % palette.length]);
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_016: 선분·굽은선·꺾은선 3종 비교
  T.IMG_016 = {
    id: 'IMG_016',
    img_ids: ['IMG_016'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { order: ['segment', 'wave', 'zigzag'] },
    variationParams: { order: ['wave', 'segment', 'zigzag'] },
    render(p, PT) {
      const W = 340, H = 62;
      let b = '';
      const slots = [18, 128, 238];
      p.order.forEach((kind, i) => {
        const sx = slots[i];
        const y = 31;
        if (kind === 'segment') {
          b += PT.line(sx, y, sx + 84, y, { sw: 1.8 });
          b += PT.dot(sx, y, 2.8);
          b += PT.dot(sx + 84, y, 2.8);
        } else if (kind === 'wave') {
          b += PT.path(`M ${sx} ${y} Q ${sx + 21} ${y - 20} ${sx + 42} ${y} T ${sx + 84} ${y}`, { sw: 1.8 });
          b += PT.dot(sx, y, 2.8);
          b += PT.dot(sx + 84, y, 2.8);
        } else if (kind === 'zigzag') {
          b += PT.polyline(
            [[sx, y - 14], [sx + 60, y - 14], [sx + 24, y + 14], [sx + 84, y + 14]],
            { sw: 1.8 }
          );
          b += PT.dot(sx, y - 14, 2.8);
          b += PT.dot(sx + 84, y + 14, 2.8);
        }
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_017: 기울어진 직선 (양끝 확장 + 두 점)
  T.IMG_017 = {
    id: 'IMG_017',
    img_ids: ['IMG_017'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { angleDeg: 5 },
    variationParams: { angleDeg: -6 },
    render(p, PT) {
      const W = 300, H = 64;
      const cx = 150, cy = 32;
      const rad = (p.angleDeg * Math.PI) / 180;
      const L = 132;
      const x1 = cx - Math.cos(rad) * L, y1 = cy - Math.sin(rad) * L;
      const x2 = cx + Math.cos(rad) * L, y2 = cy + Math.sin(rad) * L;
      const d1 = 74, d2 = 82;
      let b = '';
      b += PT.line(x1, y1, x2, y2, { sw: 1.8 });
      b += PT.dot(cx - Math.cos(rad) * d1, cy - Math.sin(rad) * d1, 3.2);
      b += PT.dot(cx + Math.cos(rad) * d2, cy + Math.sin(rad) * d2, 3.2);
      return PT.svg(W, H, b);
    },
  };

  // IMG_018: 가(평행사변형), 나(삼각형), 다(육각형)
  T.IMG_018 = {
    id: 'IMG_018',
    img_ids: ['IMG_018'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      shapes: [
        { label: '가', type: 'parallelogram' },
        { label: '나', type: 'triangle' },
        { label: '다', type: 'hexagon' },
      ],
    },
    variationParams: {
      shapes: [
        { label: '가', type: 'pentagon' },
        { label: '나', type: 'trapezoid' },
        { label: '다', type: 'triangle' },
      ],
    },
    render(p, PT) {
      const W = 330, H = 112;
      const centers = [58, 165, 272];
      let b = '';
      p.shapes.forEach((sh, i) => {
        const cx = centers[i], cy = 70;
        b += PT.text(cx, 20, sh.label, { size: 15, weight: '600' });
        if (sh.type === 'parallelogram') {
          b += PT.poly([[cx - 18, cy - 26], [cx + 34, cy - 26], [cx + 18, cy + 26], [cx - 34, cy + 26]], { sw: 1.7 });
        } else if (sh.type === 'triangle') {
          b += PT.poly([[cx, cy - 28], [cx - 30, cy + 26], [cx + 30, cy + 26]], { sw: 1.7 });
        } else if (sh.type === 'hexagon') {
          const pts = [];
          for (let k = 0; k < 6; k++) {
            const a = (k * 60) * Math.PI / 180;
            pts.push([cx + Math.cos(a) * 29, cy + Math.sin(a) * 29]);
          }
          b += PT.poly(pts, { sw: 1.7 });
        } else if (sh.type === 'pentagon') {
          const pts = [];
          for (let k = 0; k < 5; k++) {
            const a = (k * 72 - 90) * Math.PI / 180;
            pts.push([cx + Math.cos(a) * 29, cy + Math.sin(a) * 29]);
          }
          b += PT.poly(pts, { sw: 1.7 });
        } else if (sh.type === 'trapezoid') {
          b += PT.poly([[cx - 18, cy - 24], [cx + 18, cy - 24], [cx + 32, cy + 24], [cx - 32, cy + 24]], { sw: 1.7 });
        }
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_019: 기울어진 선분 ㄱㄴ과 직각을 만드는 점 찾기 (㉠~㉤)
  T.IMG_019 = {
    id: 'IMG_019',
    img_ids: ['IMG_019'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { tiltDeg: 6, correctSide: 'left' },
    variationParams: { tiltDeg: -7, correctSide: 'right' },
    render(p, PT) {
      const W = 280, H = 196;
      const rad = (p.tiltDeg * Math.PI) / 180;
      const nx = 142, ny = 158; // point ㄴ
      const segLen = 122;
      const gx = nx + Math.sin(rad) * segLen; // point ㄱ
      const gy = ny - Math.cos(rad) * segLen;

      // Unit perpendicular vector pointing left of (ㄴ -> ㄱ): (-cos(rad), -sin(rad))
      const pxL = -Math.cos(rad), pyL = -Math.sin(rad);
      const pxR = Math.cos(rad), pyR = Math.sin(rad);

      let b = '';
      b += PT.line(gx, gy, nx, ny, { sw: 1.8 });
      b += PT.haloText(gx + 10, gy - 10, 'ㄱ', { size: 14, weight: '600' });
      b += PT.haloText(nx - 6, ny + 14, 'ㄴ', { size: 14, weight: '600' });

      // 5 candidate points: ㉠, ㉡, ㉢ on left; ㉣, ㉤ on right
      // When correctSide==='left', ㉢ is on the exact perpendicular from ㄴ
      const p3 = p.correctSide === 'left'
        ? [nx + pxL * 84, ny + pyL * 84]
        : [nx + pxL * 84, ny + pyL * 84 + 14];
      const p5 = p.correctSide === 'right'
        ? [nx + pxR * 84, ny + pyR * 84]
        : [nx + pxR * 84, ny + pyR * 84 - 16];

      const cands = [
        { ch: 'ㄱ', pt: [nx - 76, gy + 16], dx: -18, dy: 0 },
        { ch: 'ㄴ', pt: [nx - 80, gy + 66], dx: -18, dy: 0 },
        { ch: 'ㄷ', pt: p3, dx: -18, dy: 2 },
        { ch: 'ㄹ', pt: [nx + 78, gy + 48], dx: 18, dy: 0 },
        { ch: 'ㅁ', pt: p5, dx: 18, dy: 0 },
      ];
      cands.forEach((c) => {
        b += PT.dot(c.pt[0], c.pt[1], 3.0);
        b += PT.circledChar(c.pt[0] + c.dx, c.pt[1] + c.dy, c.ch, { r: 10, size: 11.5 });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_020: 직각이 가장 많은 도형 찾기 (가: 직각삼각형, 나: 정사각형, 다: 직각사다리꼴)
  T.IMG_020 = {
    id: 'IMG_020',
    img_ids: ['IMG_020'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { order: ['rtri', 'square', 'rtrap'] },
    variationParams: { order: ['rtrap', 'rtri', 'rect'] },
    render(p, PT) {
      const W = 340, H = 86;
      const labels = ['가', '나', '다'];
      const xs = [20, 128, 224];
      let b = '';
      p.order.forEach((kind, i) => {
        const x = xs[i], y = 16, h = 54;
        if (kind === 'rtri') {
          b += PT.poly([[x + 62, y], [x + 62, y + h], [x, y + h]], { sw: 1.7 });
          b += PT.text(x + 42, y + 36, labels[i], { size: 14, weight: '600' });
        } else if (kind === 'square') {
          b += PT.rect(x + 6, y, h, h, { sw: 1.7 });
          b += PT.text(x + 6 + h / 2, y + h / 2, labels[i], { size: 14, weight: '600' });
        } else if (kind === 'rect') {
          b += PT.rect(x, y + 4, 86, h - 4, { sw: 1.7 });
          b += PT.text(x + 43, y + 4 + (h - 4) / 2, labels[i], { size: 14, weight: '600' });
        } else if (kind === 'rtrap') {
          b += PT.poly([[x, y], [x + 56, y], [x + 90, y + h], [x, y + h]], { sw: 1.7 });
          b += PT.text(x + 36, y + h / 2, labels[i], { size: 14, weight: '600' });
        }
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_021: UNIQUE (전략 C) — 실물 삽화(삼각자·교통표지판·깃발) -> 표준 벡터 아이콘/기하 도형으로 안전 재생성
  T.IMG_021 = {
    id: 'IMG_021',
    img_ids: ['IMG_021'],
    classification: 'UNIQUE',
    strategy: '전략 C',
    defaultParams: {
      rulerColor: '#e2e8f0',
      signBg: '#fde047',
      signBorder: '#dc2626',
      flagColor: '#ef4444',
    },
    variationParams: {
      rulerColor: '#dbeafe',
      signBg: '#fef08a',
      signBorder: '#ea580c',
      flagColor: '#16a34a',
    },
    render(p, PT) {
      const W = 340, H = 122;
      let b = '';
      // 1. Minimalist geometric set square (삼각자 — right triangle)
      b += PT.poly([[18, 22], [18, 82], [108, 82]], { fill: p.rulerColor, stroke: '#334155', sw: 1.8 });
      b += PT.poly([[30, 44], [30, 71], [72, 71]], { fill: '#ffffff', stroke: '#64748b', sw: 1.3 });
      for (let t = 28; t <= 96; t += 10) {
        b += PT.line(t, 82, t, 77, { stroke: '#475569', sw: 1.0 });
      }
      // 2. Minimalist geometric warning triangle sign (정삼각형 표지판 — no clipart person)
      b += PT.poly([[176, 18], [136, 82], [216, 82]], {
        fill: p.signBg,
        stroke: p.signBorder,
        sw: 4.5,
        join: 'round',
      });
      b += PT.rect(173.5, 38, 5, 22, { fill: '#1e293b', stroke: 'none', sw: 0, rx: 2 });
      b += PT.circle(176, 68, 3.2, { fill: '#1e293b', stroke: 'none', sw: 0 });
      // 3. Minimalist geometric pennant flag (이등변삼각형 깃발)
      b += PT.line(258, 16, 258, 84, { stroke: '#475569', sw: 3.2 });
      b += PT.circle(258, 15, 4, { fill: '#facc15', stroke: '#475569', sw: 1.4 });
      b += PT.poly([[260, 22], [318, 43], [260, 64]], {
        fill: p.flagColor,
        stroke: '#1e293b',
        sw: 1.6,
      });
      b += PT.circledChar(60, 106, 'ㄱ', { r: 9.5, size: 11 });
      b += PT.circledChar(176, 106, 'ㄴ', { r: 9.5, size: 11 });
      b += PT.circledChar(286, 106, 'ㄷ', { r: 9.5, size: 11 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_022: UNIQUE (전략 B) — 캐릭터 말풍선 대화(장미) -> 캐릭터 제거 후 텍스트/말풍선 UI로 변환
  T.IMG_022 = {
    id: 'IMG_022',
    img_ids: ['IMG_022'],
    classification: 'UNIQUE',
    strategy: '전략 B',
    defaultParams: {
      speakerA: '친구',
      qLines: ['장미야! 직각삼각형은', '직각과 변이 각각 몇 개야?'],
      speakerB: '장미',
      aLine1: '응, 직각삼각형은 직각이',
      aLine2Pre: '',
      aLine2Mid: '개이고, 변은 ',
      aLine2Post: '개야.',
    },
    variationParams: {
      speakerA: '친구',
      qLines: ['민수야! 직사각형은', '직각과 변이 각각 몇 개야?'],
      speakerB: '민수',
      aLine1: '응, 직사각형은 직각이',
      aLine2Pre: '',
      aLine2Mid: '개이고, 변은 ',
      aLine2Post: '개야.',
    },
    render(p, PT) {
      const W = 340, H = 166;
      let b = '';
      // Top question bubble (speaker on left)
      b += PT.speechBubble(82, 12, 236, 62, p.qLines, {
        bg: '#eff6ff',
        bd: '#2563eb',
        speaker: p.speakerA,
        badgeBg: '#2563eb',
        tailSide: 'left',
        size: 13,
      });
      // Bottom answer bubble (speaker on right, with two blank boxes □)
      const bx = 22, by = 90, bw = 236, bh = 64;
      b += PT.speechBubble(bx, by, bw, bh, '', {
        bg: '#fef2f2',
        bd: '#e11d48',
        speaker: p.speakerB,
        badgeBg: '#e11d48',
        tailSide: 'right',
      });
      b += PT.text(bx + bw / 2, by + 21, p.aLine1, { size: 13, weight: '500', fill: '#0f172a' });
      // Line 2: [□] 개이고, 변은 [□] 개야.
      const ly2 = by + 44;
      b += PT.rect(bx + 36, ly2 - 9, 18, 18, { fill: '#ffffff', stroke: '#111111', sw: 1.4, rx: 2 });
      b += PT.text(bx + 59, ly2 + 0.5, p.aLine2Mid, { size: 13, anchor: 'start', fill: '#0f172a' });
      b += PT.rect(bx + 138, ly2 - 9, 18, 18, { fill: '#ffffff', stroke: '#111111', sw: 1.4, rx: 2 });
      b += PT.text(bx + 160, ly2 + 0.5, p.aLine2Post, { size: 13, anchor: 'start', fill: '#0f172a' });
      return PT.svg(W, H, b);
    },
  };

  // IMG_023: 점선을 따라 자른 직사각형 종이 (가~사 7조각)
  T.IMG_023 = {
    id: 'IMG_023',
    img_ids: ['IMG_023'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { cuts: [0.15, 0.31, 0.49, 0.68, 0.85], labels: ['가', '나', '다', '라', '마', '바', '사'] },
    variationParams: { cuts: [0.18, 0.35, 0.52, 0.70, 0.87], labels: ['가', '나', '다', '라', '마', '바', '사'] },
    render(p, PT) {
      const W = 340, H = 86;
      const x0 = 16, y0 = 16, rw = 308, rh = 54;
      const cx = p.cuts.map((r) => x0 + rw * r);
      const xEnd = x0 + rw;
      let b = '';
      b += PT.rect(x0, y0, rw, rh, { fill: '#ffffff', stroke: '#111111', sw: 1.7 });
      const dashOpts = { stroke: '#334155', sw: 1.3, dash: '4,3' };
      b += PT.line(x0, y0, cx[0], y0 + rh, dashOpts);
      b += PT.line(cx[0], y0 + rh, cx[1], y0, dashOpts);
      b += PT.line(cx[1], y0, cx[2], y0 + rh, dashOpts);
      b += PT.line(cx[2], y0 + rh, cx[3], y0, dashOpts);
      b += PT.line(cx[3], y0, cx[3], y0 + rh, dashOpts);
      b += PT.line(cx[4], y0, xEnd, y0 + rh, dashOpts);

      const centers = [
        [(x0 + x0 + cx[0]) / 3, y0 + rh * 0.68],
        [(x0 + cx[0] + cx[1]) / 3, y0 + rh * 0.34],
        [(cx[0] + cx[1] + cx[2]) / 3, y0 + rh * 0.68],
        [(cx[1] + cx[2] + cx[3]) / 3, y0 + rh * 0.34],
        [(cx[2] + cx[3] + cx[3]) / 3, y0 + rh * 0.68],
        [(cx[3] + cx[4] + xEnd) / 3 - 4, y0 + rh * 0.54],
        [(cx[4] + xEnd + xEnd) / 3 + 2, y0 + rh * 0.34],
      ];
      centers.forEach((pt, idx) => {
        b += PT.haloText(pt[0], pt[1], p.labels[idx], { size: 12, weight: '600' });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_024: UNIQUE (전략 C) — 교과서 표지 캐릭터 삽화 -> 캐릭터 제거 후 단순 책 도식으로 재설계
  T.IMG_024 = {
    id: 'IMG_024',
    img_ids: ['IMG_024'],
    classification: 'UNIQUE',
    strategy: '전략 C',
    defaultParams: { title: '수학', grade: '3-1', accent: '#38bdf8', band: '#0284c7' },
    variationParams: { title: '수학', grade: '3-2', accent: '#4ade80', band: '#15803d' },
    render(p, PT) {
      const W = 180, H = 224;
      const x = 22, y = 14, w = 136, h = 196;
      let b = '';
      // Book cover rectangle (clean rectangular textbook diagram, zero cartoon characters)
      b += PT.rect(x + 4, y + 4, w, h, { fill: '#e2e8f0', stroke: 'none', sw: 0, rx: 2 });
      b += PT.rect(x, y, w, h, { fill: '#ffffff', stroke: '#1e293b', sw: 2.0 });
      // Spine strip on left
      b += PT.rect(x, y, 14, h, { fill: p.band, stroke: '#1e293b', sw: 1.6 });
      // Top title area
      b += PT.text(x + 62, y + 48, p.title, { size: 28, weight: '800', fill: '#0f172a' });
      b += PT.rect(x + 96, y + 32, 32, 24, { fill: p.accent, stroke: 'none', sw: 0, rx: 4 });
      b += PT.text(x + 112, y + 44.5, p.grade, { size: 13, weight: '700', fill: '#0f172a' });
      // Clean abstract geometric motif (triangle + square + circle — copyright-safe)
      b += PT.rect(x + 14, y + 98, w - 14, 98, { fill: '#f8fafc', stroke: 'none', sw: 0 });
      b += PT.line(x + 14, y + 98, x + w, y + 98, { stroke: p.band, sw: 2.2 });
      b += PT.poly([[x + 36, y + 174], [x + 68, y + 120], [x + 100, y + 174]], {
        fill: p.accent,
        stroke: '#1e293b',
        sw: 1.6,
        opacity: 0.75,
      });
      b += PT.circle(x + 102, y + 148, 22, { fill: '#fde047', stroke: '#1e293b', sw: 1.6, opacity: 0.8 });
      // Outer crisp border again
      b += PT.rect(x, y, w, h, { fill: 'none', stroke: '#1e293b', sw: 2.0 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_025: 둥근 벽시계 (4시 정각)
  T.IMG_025 = {
    id: 'IMG_025',
    img_ids: ['IMG_025'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { hour: 4, minute: 0, rimColor: '#f472b6', rimStroke: '#db2777' },
    variationParams: { hour: 2, minute: 30, rimColor: '#60a5fa', rimStroke: '#2563eb' },
    render(p, PT) {
      const W = 180, H = 180;
      const b = PT.clock(90, 90, 78, p.hour, p.minute, {
        rimColor: p.rimColor,
        rimStroke: p.rimStroke,
      });
      return PT.svg(W, H, b);
    },
  };

  global.G3_B1_TEMPLATES = Object.assign(global.G3_B1_TEMPLATES || {}, T);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = T;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);

  };

  __mods["stage2/B1/templates_026_050.js"] = function(module, exports, require) {
/**
 * Grade 3 Math Stage 2 — Parameterized PT Templates: IMG_026 ~ IMG_050
 */
(function (global) {
  'use strict';

  const T = {};

  // IMG_026: 주황색 색종이(정사각형)
  T.IMG_026 = {
    id: 'IMG_026',
    img_ids: ['IMG_026'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { size: 120, fill: '#fb923c' },
    variationParams: { size: 112, fill: '#60a5fa' },
    render(p, PT) {
      const W = 160, H = 160;
      const s = p.size;
      const b = PT.rect((W - s) / 2, (H - s) / 2, s, s, { fill: p.fill, stroke: '#111111', sw: 1.8 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_027: 원기둥 모양 컵/통
  T.IMG_027 = {
    id: 'IMG_027',
    img_ids: ['IMG_027'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { bodyFill: '#38bdf8', rimFill: '#6366f1', stroke: '#312e81' },
    variationParams: { bodyFill: '#34d399', rimFill: '#0f766e', stroke: '#134e4a' },
    render(p, PT) {
      const W = 160, H = 190;
      const cx = 80, rx = 48, ry = 14, yTop = 32, yBot = 152;
      let b = '';
      // Body cylinder fill
      b += PT.path(
        `M ${cx - rx} ${yTop} L ${cx - rx} ${yBot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${yBot} L ${cx + rx} ${yTop} Z`,
        { fill: p.bodyFill, stroke: p.stroke, sw: 1.6, opacity: 0.78 }
      );
      // Bottom rim ellipse
      b += PT.ellipse(cx, yBot, rx, ry, { fill: p.rimFill, stroke: p.stroke, sw: 1.6, opacity: 0.55 });
      b += PT.path(
        `M ${cx - rx} ${yBot} A ${rx} ${ry} 0 0 0 ${cx + rx} ${yBot} L ${cx + rx} ${yBot + 8} A ${rx} ${ry} 0 0 1 ${cx - rx} ${yBot + 8} Z`,
        { fill: p.rimFill, stroke: p.stroke, sw: 1.4, opacity: 0.85 }
      );
      // Top rim band
      b += PT.path(
        `M ${cx - rx} ${yTop} A ${rx} ${ry} 0 0 0 ${cx + rx} ${yTop} L ${cx + rx} ${yTop + 10} A ${rx} ${ry} 0 0 1 ${cx - rx} ${yTop + 10} Z`,
        { fill: p.rimFill, stroke: p.stroke, sw: 1.4, opacity: 0.9 }
      );
      // Top opening ellipse
      b += PT.ellipse(cx, yTop, rx, ry, { fill: '#bae6fd', stroke: p.stroke, sw: 1.8 });
      b += PT.ellipse(cx, yTop, rx - 5, ry - 3, { fill: p.bodyFill, stroke: p.stroke, sw: 1.0, opacity: 0.5 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_028: 점판 위 직사각형 완성하기 (2단 점판: 위 ㄴ자 2변, 아래 완성된 직사각형)
  T.IMG_028 = {
    id: 'IMG_028',
    img_ids: ['IMG_028'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { cols: 8, rows: 4, c0: 1, r0: 1, w: 3, h: 1 },
    variationParams: { cols: 8, rows: 4, c0: 2, r0: 1, w: 4, h: 2 },
    render(p, PT) {
      const W = 280, H = 264;
      const dx = 28, dy = 24;
      const x0 = 42, yTop = 26, yBot = 154;
      let b = '';
      // Top dot grid + L-shape
      b += PT.dotGrid(x0, yTop, p.cols, p.rows, dx, dy, { frame: true, padX: 24, padY: 16 });
      const lx = x0 + p.c0 * dx, ly = yTop + p.r0 * dy;
      b += PT.polyline(
        [[lx, ly], [lx, ly + p.h * dy], [lx + p.w * dx, ly + p.h * dy]],
        { stroke: '#111111', sw: 2.0 }
      );
      // Bottom dot grid + completed rectangle
      b += PT.dotGrid(x0, yBot, p.cols, p.rows, dx, dy, { frame: true, padX: 24, padY: 16 });
      const bx = x0 + p.c0 * dx, by = yBot + p.r0 * dy;
      b += PT.rect(bx, by, p.w * dx, p.h * dy, { fill: 'none', stroke: '#111111', sw: 2.0 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_029: 정사각형 한 변 길이 (5 cm, 오른쪽 □ cm)
  T.IMG_029 = {
    id: 'IMG_029',
    img_ids: ['IMG_029'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { sideLabel: '5 cm', unit: 'cm' },
    variationParams: { sideLabel: '8 cm', unit: 'cm' },
    render(p, PT) {
      const W = 220, H = 166;
      const x = 36, y = 20, s = 104;
      let b = '';
      b += PT.rect(x, y, s, s, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      b += PT.dimArc(x, y + s, x + s, y + s, 18, p.sideLabel, { size: 13.5 });
      b += PT.dimArc(x + s, y, x + s, y + s, -22, '__BOX__', { boxW: 26, boxH: 22, unit: p.unit });
      return PT.svg(W, H, b);
    },
  };

  // IMG_030: 색칠된 직사각형 (15 cm × 6 cm)
  T.IMG_030 = {
    id: 'IMG_030',
    img_ids: ['IMG_030'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { widthLabel: '15 cm', heightLabel: '6 cm', fill: '#facc15' },
    variationParams: { widthLabel: '18 cm', heightLabel: '7 cm', fill: '#86efac' },
    render(p, PT) {
      const W = 310, H = 136;
      const x = 22, y = 20, rw = 220, rh = 76;
      let b = '';
      b += PT.rect(x, y, rw, rh, { fill: p.fill, stroke: '#111111', sw: 1.7 });
      b += PT.dimArc(x, y + rh, x + rw, y + rh, 18, p.widthLabel, { size: 13 });
      b += PT.dimArc(x + rw, y, x + rw, y + rh, -20, p.heightLabel, { size: 13, labelDx: 6 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_031: 마름모 (가로로 넓은 마름모)
  T.IMG_031 = {
    id: 'IMG_031',
    img_ids: ['IMG_031'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { rx: 96, ry: 56 },
    variationParams: { rx: 72, ry: 62 },
    render(p, PT) {
      const W = 230, H = 148;
      const cx = W / 2, cy = H / 2;
      const b = PT.poly(
        [[cx, cy - p.ry], [cx + p.rx, cy], [cx, cy + p.ry], [cx - p.rx, cy]],
        { fill: '#ffffff', stroke: '#111111', sw: 1.8 }
      );
      return PT.svg(W, H, b);
    },
  };

  // IMG_032: 모눈종이 위 4개 도형 (가: 직각삼각형, 나: 직사각형, 다: 긴 직사각형, 라: 사다리꼴)
  T.IMG_032 = {
    id: 'IMG_032',
    img_ids: ['IMG_032'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      cols: 17,
      rows: 6,
      shapes: [
        { label: '가', pts: [[2, 2], [2, 4], [5, 4]], lx: 2.9, ly: 3.4 },
        { label: '나', pts: [[6, 1], [8, 1], [8, 3], [6, 3]], lx: 7, ly: 2 },
        { label: '다', pts: [[10, 1], [15, 1], [15, 2], [10, 2]], lx: 12.5, ly: 1.5 },
        { label: '라', pts: [[10, 3], [13, 3], [13, 4], [10, 5]], lx: 11.5, ly: 3.85 },
      ],
    },
    variationParams: {
      cols: 17,
      rows: 6,
      shapes: [
        { label: '가', pts: [[1, 1], [1, 4], [4, 4]], lx: 2.0, ly: 3.1 },
        { label: '나', pts: [[6, 1], [9, 1], [9, 4], [6, 4]], lx: 7.5, ly: 2.5 },
        { label: '다', pts: [[11, 1], [15, 1], [15, 2], [11, 2]], lx: 13, ly: 1.5 },
        { label: '라', pts: [[11, 3], [14, 3], [15, 5], [11, 5]], lx: 12.7, ly: 4.0 },
      ],
    },
    render(p, PT) {
      const cell = 18;
      const ox = 16, oy = 14;
      const W = ox * 2 + p.cols * cell;
      const H = oy * 2 + p.rows * cell;
      let b = PT.grid(ox, oy, p.cols, p.rows, cell);
      p.shapes.forEach((sh) => {
        const pts = sh.pts.map(([c, r]) => [ox + c * cell, oy + r * cell]);
        b += PT.poly(pts, { fill: '#ffffff', opacity: 0.75, stroke: '#111111', sw: 1.7 });
        b += PT.haloText(ox + sh.lx * cell, oy + sh.ly * cell, sh.label, { size: 12.5, weight: '600' });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_033: 직사각형과 정사각형 나란히 비교
  T.IMG_033 = {
    id: 'IMG_033',
    img_ids: ['IMG_033'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { rw: 126, h: 64 },
    variationParams: { rw: 108, h: 52 },
    render(p, PT) {
      const W = 290, H = 96;
      const y = (H - p.h) / 2;
      let b = '';
      b += PT.rect(20, y, p.rw, p.h, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      b += PT.rect(270 - p.h, y, p.h, p.h, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_034: 크고 작은 직사각형 개수 세기 (4분할 직사각형)
  T.IMG_034 = {
    id: 'IMG_034',
    img_ids: ['IMG_034'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { mirror: false },
    variationParams: { mirror: true },
    render(p, PT) {
      const W = 240, H = 140;
      const x = 20, y = 16, rw = 200, rh = 108;
      let b = PT.rect(x, y, rw, rh, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      if (!p.mirror) {
        const vx = x + rw * 0.34;
        const hy = y + rh * 0.40;
        const vx2 = vx + (x + rw - vx) * 0.5;
        b += PT.line(vx, y, vx, y + rh, { sw: 1.7 });
        b += PT.line(vx, hy, x + rw, hy, { sw: 1.7 });
        b += PT.line(vx2, hy, vx2, y + rh, { sw: 1.7 });
      } else {
        const vx = x + rw * 0.66;
        const hy = y + rh * 0.42;
        const vx2 = x + (vx - x) * 0.5;
        b += PT.line(vx, y, vx, y + rh, { sw: 1.7 });
        b += PT.line(x, hy, vx, hy, { sw: 1.7 });
        b += PT.line(vx2, hy, vx2, y + rh, { sw: 1.7 });
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_035: 굽은 선 (아치형 반원 호)
  T.IMG_035 = {
    id: 'IMG_035',
    img_ids: ['IMG_035'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { flip: false },
    variationParams: { flip: true },
    render(p, PT) {
      const W = 130, H = 86;
      const d = p.flip
        ? 'M 22 24 A 43 43 0 0 0 108 24'
        : 'M 22 66 A 43 43 0 0 1 108 66';
      return PT.svg(W, H, PT.path(d, { sw: 2.4 }));
    },
  };

  // IMG_036: 굽은 선 (소용돌이 나선)
  T.IMG_036 = {
    id: 'IMG_036',
    img_ids: ['IMG_036'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { turns: 1.75, dir: 1 },
    variationParams: { turns: 1.9, dir: -1 },
    render(p, PT) {
      const W = 120, H = 110;
      const cx = 60, cy = 56;
      const pts = [];
      const steps = 90;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * p.turns * Math.PI * 2;
        const r = 4 + (i / steps) * 38;
        pts.push([cx + Math.cos(t * p.dir) * r, cy + Math.sin(t * p.dir) * r]);
      }
      return PT.svg(W, H, PT.polyline(pts, { sw: 2.2 }));
    },
  };

  // IMG_037: 곧은 선 (수평 선분)
  T.IMG_037 = {
    id: 'IMG_037',
    img_ids: ['IMG_037'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { angleDeg: 0 },
    variationParams: { angleDeg: -8 },
    render(p, PT) {
      const W = 140, H = 56;
      const rad = (p.angleDeg * Math.PI) / 180;
      const cx = 70, cy = 28, L = 48;
      return PT.svg(
        W,
        H,
        PT.line(cx - Math.cos(rad) * L, cy - Math.sin(rad) * L, cx + Math.cos(rad) * L, cy + Math.sin(rad) * L, {
          sw: 2.6,
        })
      );
    },
  };

  // IMG_038: 곧은 선 (대각선)
  T.IMG_038 = {
    id: 'IMG_038',
    img_ids: ['IMG_038'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { angleDeg: -45 },
    variationParams: { angleDeg: 40 },
    render(p, PT) {
      const W = 120, H = 100;
      const rad = (p.angleDeg * Math.PI) / 180;
      const cx = 60, cy = 50, L = 42;
      return PT.svg(
        W,
        H,
        PT.line(cx - Math.cos(rad) * L, cy - Math.sin(rad) * L, cx + Math.cos(rad) * L, cy + Math.sin(rad) * L, {
          sw: 2.6,
        })
      );
    },
  };

  // IMG_039: 정오각형 배치 5개의 점과 점 ㅇ
  T.IMG_039 = {
    id: 'IMG_039',
    img_ids: ['IMG_039'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { n: 5, labelIdx: 3, label: 'ㅇ' },
    variationParams: { n: 6, labelIdx: 4, label: 'ㅇ' },
    render(p, PT) {
      const W = 180, H = 176;
      const cx = 90, cy = 84, R = 60;
      let b = '';
      for (let i = 0; i < p.n; i++) {
        const a = ((i * 360) / p.n - 90) * (Math.PI / 180);
        const x = cx + Math.cos(a) * R;
        const y = cy + Math.sin(a) * R;
        b += PT.dot(x, y, 3.2);
        if (i === p.labelIdx) {
          b += PT.haloText(x - 4, y + 16, p.label, { size: 15, weight: '700' });
        }
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_040: 반직선 ㄱㄴ과 직선 ㄱㄴ (2단 상자)
  T.IMG_040 = {
    id: 'IMG_040',
    img_ids: ['IMG_040'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { topType: 'rayRight', bottomType: 'line' },
    variationParams: { topType: 'rayLeft', bottomType: 'segment' },
    render(p, PT) {
      const W = 280, H = 152;
      const drawBox = (yBox, type) => {
        const x0 = 16, bw = 248, bh = 58;
        const y = yBox + 38;
        const p1 = x0 + 52, p2 = x0 + 196;
        let s = PT.rect(x0, yBox, bw, bh, { fill: '#ffffff', stroke: '#111111', sw: 1.4 });
        const lx1 = type === 'line' || type === 'rayLeft' ? x0 + 14 : p1;
        const lx2 = type === 'line' || type === 'rayRight' ? x0 + bw - 14 : p2;
        s += PT.line(lx1, y, lx2, y, { sw: 1.8 });
        s += PT.dot(p1, y, 3.2);
        s += PT.dot(p2, y, 3.2);
        s += PT.haloText(p1, y - 16, 'ㄱ', { size: 14, weight: '600' });
        s += PT.haloText(p2, y - 16, 'ㄴ', { size: 14, weight: '600' });
        return s;
      };
      return PT.svg(W, H, drawBox(10, p.topType) + drawBox(84, p.bottomType));
    },
  };

  // IMG_041: 원 (각이 없는 도형)
  T.IMG_041 = {
    id: 'IMG_041',
    img_ids: ['IMG_041'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { rx: 40, ry: 40 },
    variationParams: { rx: 46, ry: 32 },
    render(p, PT) {
      const W = 120, H = 110;
      return PT.svg(W, H, PT.ellipse(60, 55, p.rx, p.ry, { sw: 2.2 }));
    },
  };

  // IMG_042: 예각 (∠)
  T.IMG_042 = {
    id: 'IMG_042',
    img_ids: ['IMG_042'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { deg: 52 },
    variationParams: { deg: 118 },
    render(p, PT) {
      const W = 136, H = 96;
      const vx = p.deg > 90 ? 52 : 24, vy = 76;
      const L = 78;
      const rad = (p.deg * Math.PI) / 180;
      const p1 = [vx + Math.cos(rad) * L, vy - Math.sin(rad) * L];
      const p2 = [vx + L, vy];
      return PT.svg(W, H, PT.polyline([p1, [vx, vy], p2], { sw: 2.3 }));
    },
  };

  // IMG_043: 하트 모양 곡선 도형
  T.IMG_043 = {
    id: 'IMG_043',
    img_ids: ['IMG_043'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { scaleX: 1.0 },
    variationParams: { scaleX: 1.15 },
    render(p, PT) {
      const W = 120, H = 110;
      const cx = 60, sx = p.scaleX || 1.0;
      const x = (dx) => PT.fmt(cx + dx * sx);
      const d = `M ${x(0)} 88 C ${x(-36)} 62 ${x(-42)} 24 ${x(-20)} 18 C ${x(-6)} 14 ${x(0)} 28 ${x(0)} 34 C ${x(0)} 28 ${x(6)} 14 ${x(20)} 18 C ${x(42)} 24 ${x(36)} 62 ${x(0)} 88 Z`;
      return PT.svg(W, H, PT.path(d, { sw: 2.2 }));
    },
  };

  // IMG_044: 위를 향한 예각 (∧)
  T.IMG_044 = {
    id: 'IMG_044',
    img_ids: ['IMG_044'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { orientation: 'up' },
    variationParams: { orientation: 'right' },
    render(p, PT) {
      const W = 128, H = 100;
      const pts =
        p.orientation === 'up'
          ? [[24, 82], [64, 18], [104, 82]]
          : [[24, 20], [100, 50], [24, 80]];
      return PT.svg(W, H, PT.polyline(pts, { sw: 2.3 }));
    },
  };

  // IMG_045: 각 ㄱㄷㄴ (꼭짓점 ㄷ이 오른쪽 아래)
  T.IMG_045 = {
    id: 'IMG_045',
    img_ids: ['IMG_045'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { vertex: 'ㄷ', p1Label: 'ㄱ', p2Label: 'ㄴ', angleDeg: 78 },
    variationParams: { vertex: 'ㄴ', p1Label: 'ㄱ', p2Label: 'ㄷ', angleDeg: 58 },
    render(p, PT) {
      const W = 190, H = 166;
      const vx = 148, vy = 132;
      const rad = ((180 - p.angleDeg) * Math.PI) / 180;
      const rLen = 114;
      const dLen = 96;
      const gEnd = [vx + Math.cos(rad) * rLen, vy - Math.sin(rad) * rLen];
      const gDot = [vx + Math.cos(rad) * dLen, vy - Math.sin(rad) * dLen];
      const nEnd = [vx - 118, vy];
      const nDot = [vx - 98, vy];
      let b = '';
      b += PT.line(vx, vy, gEnd[0], gEnd[1], { sw: 1.9 });
      b += PT.line(vx, vy, nEnd[0], nEnd[1], { sw: 1.9 });
      b += PT.dot(vx, vy, 3.2);
      b += PT.dot(gDot[0], gDot[1], 3.2);
      b += PT.dot(nDot[0], nDot[1], 3.2);
      b += PT.haloText(gDot[0] + 14, gDot[1] - 2, p.p1Label, { size: 15, weight: '700' });
      b += PT.haloText(nDot[0], nDot[1] + 16, p.p2Label, { size: 15, weight: '700' });
      b += PT.haloText(vx + 12, vy + 14, p.vertex, { size: 15, weight: '700' });
      return PT.svg(W, H, b);
    },
  };

  // IMG_046: 교차하는 직선들과 직각 표시 (왼쪽 원본, 오른쪽 빨간 직각 표시 2개)
  T.IMG_046 = {
    id: 'IMG_046',
    img_ids: ['IMG_046'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { rotDeg: 0 },
    variationParams: { rotDeg: 15 },
    render(p, PT) {
      const W = 240, H = 160;
      const cx = 120, cy = 80, R = 60;
      const base = (p.rotDeg * Math.PI) / 180;
      const pt = (a) => [cx + Math.cos(a) * R, cy + Math.sin(a) * R];
      let b = '';
      // Two perpendicular lines -> 4 right angles
      b += PT.line(...pt(base - Math.PI / 2), ...pt(base + Math.PI / 2), { sw: 1.6 });
      b += PT.line(...pt(base + Math.PI), ...pt(base), { sw: 1.6 });
      // Non-perpendicular diagonal line (35 deg) -> 0 extra right angles
      b += PT.line(...pt(base - Math.PI * 0.8), ...pt(base + Math.PI * 0.2), { sw: 1.5 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_047: 두 직각삼각형 상하 배치
  T.IMG_047 = {
    id: 'IMG_047',
    img_ids: ['IMG_047'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { topW: 92, topH: 76, botW: 92, botH: 58 },
    variationParams: { topW: 78, topH: 82, botW: 104, botH: 52 },
    render(p, PT) {
      const W = 156, H = 190;
      const x = 32;
      let b = '';
      // Top right triangle (right angle at top-right)
      b += PT.poly([[x, 14], [x + p.topW, 14], [x + p.topW, 14 + p.topH]], { sw: 1.7 });
      // Bottom right triangle (right angle at top-left)
      const by = 14 + p.topH + 20;
      b += PT.poly([[x, by], [x + p.botW, by], [x, by + p.botH]], { sw: 1.7 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_048: 가로 직사각형
  T.IMG_048 = {
    id: 'IMG_048',
    img_ids: ['IMG_048'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { rw: 108, rh: 68 },
    variationParams: { rw: 66, rh: 92 },
    render(p, PT) {
      const W = 150, H = 120;
      return PT.svg(W, H, PT.rect((W - p.rw) / 2, (H - p.rh) / 2, p.rw, p.rh, { sw: 2.2 }));
    },
  };

  // IMG_049: 정삼각형
  T.IMG_049 = {
    id: 'IMG_049',
    img_ids: ['IMG_049'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { bw: 92, bh: 80 },
    variationParams: { bw: 76, bh: 90 },
    render(p, PT) {
      const W = 140, H = 114;
      const cx = W / 2, y2 = 96, y1 = y2 - p.bh;
      return PT.svg(W, H, PT.poly([[cx, y1], [cx - p.bw / 2, y2], [cx + p.bw / 2, y2]], { sw: 2.2 }));
    },
  };

  // IMG_050: 정사각형
  T.IMG_050 = {
    id: 'IMG_050',
    img_ids: ['IMG_050'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { s: 76 },
    variationParams: { s: 88 },
    render(p, PT) {
      const W = 120, H = 120;
      return PT.svg(W, H, PT.rect((W - p.s) / 2, (H - p.s) / 2, p.s, p.s, { sw: 2.2 }));
    },
  };

  global.G3_B1_TEMPLATES = Object.assign(global.G3_B1_TEMPLATES || {}, T);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = T;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);

  };

  __mods["stage2/B1/templates_051_071.js"] = function(module, exports, require) {
/**
 * Grade 3 Math Stage 2 — Parameterized PT Templates: IMG_051 ~ IMG_071
 */
(function (global) {
  'use strict';

  const T = {};

  // IMG_051: 평행사변형
  T.IMG_051 = {
    id: 'IMG_051',
    img_ids: ['IMG_051'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { skew: 26, bw: 66, bh: 74 },
    variationParams: { skew: -24, bw: 74, bh: 66 },
    render(p, PT) {
      const W = 140, H = 110;
      const cx = W / 2, cy = H / 2;
      const halfW = p.bw / 2, halfH = p.bh / 2, sk = p.skew / 2;
      const pts = [
        [cx - halfW + sk, cy - halfH],
        [cx + halfW + sk, cy - halfH],
        [cx + halfW - sk, cy + halfH],
        [cx - halfW - sk, cy + halfH],
      ];
      return PT.svg(W, H, PT.poly(pts, { sw: 2.2 }));
    },
  };

  // IMG_052: 모눈종이 위 세로 직사각형 (2×5)
  T.IMG_052 = {
    id: 'IMG_052',
    img_ids: ['IMG_052'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { cols: 5, rows: 6, rx: 1, ry: 1, rw: 2, rh: 4 },
    variationParams: { cols: 5, rows: 6, rx: 1, ry: 1, rw: 3, rh: 3 },
    render(p, PT) {
      const cell = 24, ox = 16, oy = 14;
      const W = ox * 2 + p.cols * cell;
      const H = oy * 2 + p.rows * cell;
      let b = PT.grid(ox, oy, p.cols, p.rows, cell);
      b += PT.rect(ox + p.rx * cell, oy + p.ry * cell, p.rw * cell, p.rh * cell, {
        fill: 'none',
        stroke: '#111111',
        sw: 2.0,
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_053: 정사각형 2개 이어 붙이기 (오른쪽 3 cm)
  T.IMG_053 = {
    id: 'IMG_053',
    img_ids: ['IMG_053'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { sideLabel: '3 cm', count: 2 },
    variationParams: { sideLabel: '4 cm', count: 2 },
    render(p, PT) {
      const s = 92, x = 22, y = 18;
      const W = Math.max(280, x + p.count * s + 58), H = 128;
      let b = '';
      for (let i = 0; i < p.count; i++) {
        b += PT.rect(x + i * s, y, s, s, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      }
      b += PT.dimArc(x + p.count * s, y, x + p.count * s, y + s, -22, p.sideLabel, {
        size: 14,
        labelDx: 8,
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_054: 모눈종이 위 정사각형 완성 점 찾기 (㉠~㉤)
  T.IMG_054 = {
    id: 'IMG_054',
    img_ids: ['IMG_054'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      cols: 10,
      rows: 6,
      side: 4,
      oxGrid: 2,
      oyGrid: 1,
      cands: [
        { ch: 'ㄱ', c: 5, r: 2, dx: -11, dy: -11 },
        { ch: 'ㄴ', c: 5, r: 4, dx: -11, dy: -11 },
        { ch: 'ㄷ', c: 5, r: 5, dx: -11, dy: -11 },
        { ch: 'ㄹ', c: 6, r: 4, dx: -11, dy: -11 },
        { ch: 'ㅁ', c: 6, r: 5, dx: -11, dy: -11 },
      ],
    },
    variationParams: {
      cols: 10,
      rows: 6,
      side: 3,
      oxGrid: 2,
      oyGrid: 1,
      cands: [
        { ch: 'ㄱ', c: 4, r: 2, dx: -11, dy: -11 },
        { ch: 'ㄴ', c: 4, r: 4, dx: -11, dy: -11 },
        { ch: 'ㄷ', c: 5, r: 3, dx: 11, dy: -11 },
        { ch: 'ㄹ', c: 5, r: 4, dx: 11, dy: -11 },
        { ch: 'ㅁ', c: 6, r: 4, dx: 11, dy: 11 },
      ],
    },
    render(p, PT) {
      const cell = 28, ox = 16, oy = 14;
      const W = ox * 2 + p.cols * cell;
      const H = oy * 2 + p.rows * cell;
      let b = PT.grid(ox, oy, p.cols, p.rows, cell);
      const x0 = ox + p.oxGrid * cell;
      const y0 = oy + p.oyGrid * cell;
      const s = p.side * cell;
      // Top & left sides of the square
      b += PT.polyline([[x0, y0 + s], [x0, y0], [x0 + s, y0]], { stroke: '#111111', sw: 2.2 });
      p.cands.forEach((pt) => {
        const px = ox + pt.c * cell;
        const py = oy + pt.r * cell;
        b += PT.dot(px, py, 3.0);
        b += PT.circledChar(px + pt.dx, py + pt.dy, pt.ch, { r: 9.5, size: 11 });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_055: 긴 직사각형 (20 cm × 5 cm)
  T.IMG_055 = {
    id: 'IMG_055',
    img_ids: ['IMG_055'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { widthLabel: '20 cm', heightLabel: '5 cm' },
    variationParams: { widthLabel: '24 cm', heightLabel: '6 cm' },
    render(p, PT) {
      const W = 320, H = 114;
      const x = 18, y = 18, rw = 240, rh = 56;
      let b = PT.rect(x, y, rw, rh, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      b += PT.dimArc(x, y + rh, x + rw, y + rh, 18, p.widthLabel, { size: 13 });
      b += PT.dimArc(x + rw, y, x + rw, y + rh, -18, p.heightLabel, { size: 13, labelDx: 10 });
      return PT.svg(W, H, b);
    },
  };

  // IMG_056: 모눈종이 위 4개 도형 (가: 이등변삼각형, 나: 직각삼각형, 다: 정사각형, 라: 직사각형)
  T.IMG_056 = {
    id: 'IMG_056',
    img_ids: ['IMG_056'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      cols: 15,
      rows: 5,
      shapes: [
        { label: '가', pts: [[1, 4], [3, 1], [4, 4]], lx: 2.75, ly: 3.15 },
        { label: '나', pts: [[5, 1], [8, 1], [5, 3]], lx: 6.1, ly: 1.75 },
        { label: '다', pts: [[8, 2], [10, 2], [10, 4], [8, 4]], lx: 9.0, ly: 3.0 },
        { label: '라', pts: [[11, 1], [14, 1], [14, 3], [11, 3]], lx: 12.5, ly: 2.0 },
      ],
    },
    variationParams: {
      cols: 15,
      rows: 5,
      shapes: [
        { label: '가', pts: [[1, 4], [2, 1], [4, 4]], lx: 2.35, ly: 3.1 },
        { label: '나', pts: [[5, 1], [7, 1], [7, 4]], lx: 6.45, ly: 1.85 },
        { label: '다', pts: [[8, 2], [10, 2], [10, 4], [8, 4]], lx: 9.0, ly: 3.0 },
        { label: '라', pts: [[11, 1], [14, 1], [14, 3], [11, 3]], lx: 12.5, ly: 2.0 },
      ],
    },
    render(p, PT) {
      const cell = 20, ox = 16, oy = 14;
      const W = ox * 2 + p.cols * cell;
      const H = oy * 2 + p.rows * cell;
      let b = PT.grid(ox, oy, p.cols, p.rows, cell);
      p.shapes.forEach((sh) => {
        const pts = sh.pts.map(([c, r]) => [ox + c * cell, oy + r * cell]);
        b += PT.poly(pts, { fill: '#ffffff', opacity: 0.78, stroke: '#111111', sw: 1.7 });
        b += PT.haloText(ox + sh.lx * cell, oy + sh.ly * cell, sh.label, { size: 12.5, weight: '600' });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_057: 2×2 정사각형 격자 (크고 작은 정사각형 개수 세기)
  T.IMG_057 = {
    id: 'IMG_057',
    img_ids: ['IMG_057'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { n: 2 },
    variationParams: { n: 3 },
    render(p, PT) {
      const W = 156, H = 156;
      const s = 120, x = 18, y = 18;
      let b = PT.rect(x, y, s, s, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      const step = s / p.n;
      for (let i = 1; i < p.n; i++) {
        b += PT.line(x + i * step, y, x + i * step, y + s, { sw: 1.6 });
        b += PT.line(x, y + i * step, x + s, y + i * step, { sw: 1.6 });
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_058: 두 점을 잇는 4가지 선 (㉠ 굽은선, ㉡ 꺾은선, ㉢ 선분, ㉣ 아래 호)
  T.IMG_058 = {
    id: 'IMG_058',
    img_ids: ['IMG_058'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { straightLabel: 'ㄷ' },
    variationParams: { straightLabel: 'ㄴ' },
    render(p, PT) {
      const W = 320, H = 136;
      const x1 = 22, x2 = 298, y = 74;
      let b = '';
      // ㉠ wavy top curve
      b += PT.path(
        `M ${x1} ${y} C ${x1 + 35} ${y - 62} ${x1 + 85} ${y - 34} ${x1 + 125} ${y - 52} C ${x1 + 165} ${y - 68} ${x1 + 225} ${y - 54} ${x2} ${y}`,
        { sw: 1.5 }
      );
      b += PT.circledChar(114, 15, 'ㄱ', { r: 9.5, size: 11 });

      if (p.straightLabel === 'ㄷ') {
        // ㉡ 2-segment polyline above
        b += PT.polyline([[x1, y], [198, y - 28], [x2, y]], { sw: 1.5 });
        b += PT.circledChar(104, 48, 'ㄴ', { r: 9.5, size: 11 });
        // ㉢ straight segment
        b += PT.line(x1, y, x2, y, { sw: 1.7 });
        b += PT.circledChar(208, y - 12, 'ㄷ', { r: 9.5, size: 11 });
        // ㉣ smooth bottom arc
        b += PT.path(`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 72} ${x2} ${y}`, { sw: 1.5 });
        b += PT.circledChar(160, y + 22, 'ㄹ', { r: 9.5, size: 11 });
      } else {
        // Variation: ㉡ straight segment, ㉢ polyline below
        b += PT.line(x1, y, x2, y, { sw: 1.7 });
        b += PT.circledChar(118, y - 15, 'ㄴ', { r: 9.5, size: 11 });
        b += PT.polyline([[x1, y], [186, y + 24], [x2, y]], { sw: 1.5 });
        b += PT.circledChar(186, y + 11, 'ㄷ', { r: 9.5, size: 11 });
        // ㉣ smooth bottom arc
        b += PT.path(`M ${x1} ${y} Q ${(x1 + x2) / 2} ${y + 84} ${x2} ${y}`, { sw: 1.5 });
        b += PT.circledChar(118, y + 29, 'ㄹ', { r: 9.5, size: 11 });
      }

      b += PT.dot(x1, y, 3.0);
      b += PT.dot(x2, y, 3.0);
      return PT.svg(W, H, b);
    },
  };

  // IMG_059: 2단 상자 선 도형 (위 직선, 아래 반직선 — 기호 없음)
  T.IMG_059 = {
    id: 'IMG_059',
    img_ids: ['IMG_059'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { topType: 'line', bottomType: 'rayRight' },
    variationParams: { topType: 'segment', bottomType: 'line' },
    render(p, PT) {
      const W = 280, H = 148;
      const drawBox = (yBox, type) => {
        const x0 = 16, bw = 248, bh = 56;
        const y = yBox + bh / 2;
        const p1 = x0 + 52, p2 = x0 + 196;
        let s = PT.rect(x0, yBox, bw, bh, { fill: '#ffffff', stroke: '#111111', sw: 1.4 });
        const lx1 = type === 'line' || type === 'rayLeft' ? x0 + 14 : p1;
        const lx2 = type === 'line' || type === 'rayRight' ? x0 + bw - 14 : p2;
        s += PT.line(lx1, y, lx2, y, { sw: 1.8 });
        s += PT.dot(p1, y, 3.2);
        s += PT.dot(p2, y, 3.2);
        return s;
      };
      return PT.svg(W, H, drawBox(10, p.topType) + drawBox(82, p.bottomType));
    },
  };

  // IMG_060: 정육각형 배치 6개의 점과 위쪽 점 ㄱ
  T.IMG_060 = {
    id: 'IMG_060',
    img_ids: ['IMG_060'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { n: 6, label: 'ㄱ' },
    variationParams: { n: 5, label: 'ㄱ' },
    render(p, PT) {
      const W = 180, H = 182;
      const cx = 90, cy = 96, R = 62;
      let b = '';
      for (let i = 0; i < p.n; i++) {
        const a = ((i * 360) / p.n - 90) * (Math.PI / 180);
        const x = cx + Math.cos(a) * R;
        const y = cy + Math.sin(a) * R;
        b += PT.dot(x, y, 3.2);
        if (i === 0) {
          b += PT.haloText(x - 10, y - 14, p.label, { size: 15, weight: '700' });
        }
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_061: 각 ㄴㄱㄷ (꼭짓점 ㄱ이 왼쪽 위)
  T.IMG_061 = {
    id: 'IMG_061',
    img_ids: ['IMG_061'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { corner: 'top-left', vLabel: 'ㄱ', hLabel: 'ㄷ', wLabel: 'ㄴ' },
    variationParams: { corner: 'top-right', vLabel: 'ㄴ', hLabel: 'ㄱ', wLabel: 'ㄷ' },
    render(p, PT) {
      const W = 170, H = 158;
      let b = '';
      if (p.corner === 'top-left') {
        const vx = 42, vy = 36;
        b += PT.line(vx, vy, vx + 108, vy, { sw: 1.9 });
        b += PT.line(vx, vy, vx, vy + 104, { sw: 1.9 });
        b += PT.dot(vx, vy, 3.2);
        b += PT.dot(vx + 92, vy, 3.2);
        b += PT.dot(vx, vy + 88, 3.2);
        b += PT.haloText(vx - 14, vy - 12, p.vLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx + 92, vy - 16, p.hLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx - 16, vy + 88, p.wLabel, { size: 15, weight: '700' });
      } else {
        const vx = 128, vy = 36;
        b += PT.line(vx, vy, vx - 108, vy, { sw: 1.9 });
        b += PT.line(vx, vy, vx, vy + 104, { sw: 1.9 });
        b += PT.dot(vx, vy, 3.2);
        b += PT.dot(vx - 92, vy, 3.2);
        b += PT.dot(vx, vy + 88, 3.2);
        b += PT.haloText(vx + 14, vy - 12, p.vLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx - 92, vy - 16, p.hLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx + 16, vy + 88, p.wLabel, { size: 15, weight: '700' });
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_062: 각 ㄱㄴㄷ (꼭짓점 ㄴ이 왼쪽 아래)
  T.IMG_062 = {
    id: 'IMG_062',
    img_ids: ['IMG_062'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { corner: 'bottom-left', vLabel: 'ㄴ', upLabel: 'ㄱ', sideLabel: 'ㄷ' },
    variationParams: { corner: 'bottom-right', vLabel: 'ㄴ', upLabel: 'ㄱ', sideLabel: 'ㄷ' },
    render(p, PT) {
      const W = 170, H = 158;
      let b = '';
      if (p.corner === 'bottom-left') {
        const vx = 44, vy = 122;
        b += PT.line(vx, vy, vx, vy - 104, { sw: 1.9 });
        b += PT.line(vx, vy, vx + 106, vy, { sw: 1.9 });
        b += PT.dot(vx, vy, 3.2);
        b += PT.dot(vx, vy - 88, 3.2);
        b += PT.dot(vx + 90, vy, 3.2);
        b += PT.haloText(vx - 16, vy - 88, p.upLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx - 12, vy + 16, p.vLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx + 90, vy + 16, p.sideLabel, { size: 15, weight: '700' });
      } else {
        const vx = 126, vy = 122;
        b += PT.line(vx, vy, vx, vy - 104, { sw: 1.9 });
        b += PT.line(vx, vy, vx - 106, vy, { sw: 1.9 });
        b += PT.dot(vx, vy, 3.2);
        b += PT.dot(vx, vy - 88, 3.2);
        b += PT.dot(vx - 90, vy, 3.2);
        b += PT.haloText(vx + 16, vy - 88, p.upLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx + 12, vy + 16, p.vLabel, { size: 15, weight: '700' });
        b += PT.haloText(vx - 90, vy + 16, p.sideLabel, { size: 15, weight: '700' });
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_063: 원형 종이 두 번 접기 (원 -> 반원 -> 사분원)
  T.IMG_063 = {
    id: 'IMG_063',
    img_ids: ['IMG_063'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { shape: 'circle' },
    variationParams: { shape: 'square' },
    render(p, PT) {
      const W = 340, H = 96;
      const cy = 48, r = 32;
      let b = '';
      if (p.shape === 'circle') {
        // Step 1: full circle with + dashed lines
        const c1 = 48;
        b += PT.circle(c1, cy, r, { fill: '#ffffff', stroke: '#111111', sw: 1.6 });
        b += PT.line(c1 - r - 6, cy, c1 + r + 6, cy, { stroke: '#475569', sw: 1.1, dash: '4,3' });
        b += PT.line(c1, cy - r - 6, c1, cy + r + 6, { stroke: '#475569', sw: 1.1, dash: '4,3' });
        // Arrow 1
        b += PT.arrow(98, cy, 118, cy, { stroke: '#2563eb', sw: 2.2, headSize: 7 });
        // Step 2: semicircle with vertical dashed line
        const c2 = 166, by2 = cy + 16;
        b += PT.path(`M ${c2 - r} ${by2} A ${r} ${r} 0 0 1 ${c2 + r} ${by2} Z`, {
          fill: '#f8fafc',
          stroke: '#111111',
          sw: 1.6,
        });
        b += PT.line(c2, by2 - r - 6, c2, by2 + 6, { stroke: '#475569', sw: 1.1, dash: '4,3' });
        // Arrow 2
        b += PT.arrow(216, cy, 236, cy, { stroke: '#2563eb', sw: 2.2, headSize: 7 });
        // Step 3: quarter circle
        const c3 = 264, by3 = cy + 16;
        b += PT.path(`M ${c3} ${by3} L ${c3} ${by3 - r} A ${r} ${r} 0 0 1 ${c3 + r} ${by3} Z`, {
          fill: '#e0f2fe',
          stroke: '#111111',
          sw: 1.6,
        });
      } else {
        // Variation: square folded twice
        const s = 56;
        b += PT.rect(20, cy - s / 2, s, s, { fill: '#ffffff', stroke: '#111111', sw: 1.6 });
        b += PT.line(14, cy, 82, cy, { stroke: '#475569', sw: 1.1, dash: '4,3' });
        b += PT.line(48, cy - s / 2 - 6, 48, cy + s / 2 + 6, { stroke: '#475569', sw: 1.1, dash: '4,3' });
        b += PT.arrow(98, cy, 118, cy, { stroke: '#2563eb', sw: 2.2, headSize: 7 });
        b += PT.rect(138, cy - s / 4, s, s / 2, { fill: '#f8fafc', stroke: '#111111', sw: 1.6 });
        b += PT.line(166, cy - s / 4 - 6, 166, cy + s / 4 + 6, { stroke: '#475569', sw: 1.1, dash: '4,3' });
        b += PT.arrow(216, cy, 236, cy, { stroke: '#2563eb', sw: 2.2, headSize: 7 });
        b += PT.rect(260, cy - s / 4, s / 2, s / 2, { fill: '#e0f2fe', stroke: '#111111', sw: 1.6 });
      }
      return PT.svg(W, H, b);
    },
  };

  // IMG_064: 두 도형(가: 일반 사각형, 나: 기울어진 정사각형)의 직각 개수
  T.IMG_064 = {
    id: 'IMG_064',
    img_ids: ['IMG_064'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      quad: [[24, 126], [42, 54], [116, 20], [134, 126]],
      diamondR: 42,
    },
    variationParams: {
      quad: [[20, 126], [30, 38], [118, 38], [136, 126]],
      diamondR: 38,
    },
    render(p, PT) {
      const W = 310, H = 148;
      let b = '';
      // 가
      b += PT.poly(p.quad, { fill: '#ffffff', stroke: '#111111', sw: 1.8 });
      b += PT.text(80, 86, '가', { size: 15, weight: '600' });
      // 나 (45-deg tilted square -> 4 right angles)
      const cx = 240, cy = 78, r = p.diamondR;
      b += PT.poly([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], {
        fill: '#ffffff',
        stroke: '#111111',
        sw: 1.8,
      });
      b += PT.text(cx, cy + 1, '나', { size: 15, weight: '600' });
      return PT.svg(W, H, b);
    },
  };

  // IMG_065: 3개 삼각형 (둔각, 예각, 직각삼각형)
  T.IMG_065 = {
    id: 'IMG_065',
    img_ids: ['IMG_065'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { order: ['obtuse', 'acute', 'right'] },
    variationParams: { order: ['right', 'acute', 'obtuse'] },
    render(p, PT) {
      const W = 340, H = 116;
      const xs = [18, 130, 238];
      const yTop = 16, yBot = 78;
      const labels = ['가', '나', '다'];
      let b = '';
      p.order.forEach((kind, i) => {
        const x = xs[i];
        if (kind === 'obtuse') {
          b += PT.poly([[x, yBot], [x + 76, yTop], [x + 56, yBot]], { sw: 1.7 });
        } else if (kind === 'acute') {
          b += PT.poly([[x + 38, yTop], [x, yBot], [x + 76, yBot]], { sw: 1.7 });
        } else if (kind === 'right') {
          b += PT.poly([[x, yTop], [x, yBot], [x + 82, yBot]], { sw: 1.7 });
        }
        b += PT.text(x + 38, 100, labels[i], { size: 13, weight: '700' });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_066: 모눈종이 위 직각삼각형 완성 점 찾기 (㉠~㉤)
  T.IMG_066 = {
    id: 'IMG_066',
    img_ids: ['IMG_066'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      cols: 11,
      rows: 6,
      segC1: 3,
      segC2: 8,
      segR: 5,
      cands: [
        { ch: 'ㄱ', c: 2, r: 4, dx: -11, dy: -11 },
        { ch: 'ㄴ', c: 2, r: 2, dx: -11, dy: -11 },
        { ch: 'ㄷ', c: 6, r: 3, dx: -11, dy: -11 },
        { ch: 'ㄹ', c: 7, r: 4, dx: -11, dy: -11 },
        { ch: 'ㅁ', c: 8, r: 2, dx: -11, dy: -11 },
      ],
    },
    variationParams: {
      cols: 11,
      rows: 6,
      segC1: 2,
      segC2: 7,
      segR: 5,
      cands: [
        { ch: 'ㄱ', c: 2, r: 2, dx: -11, dy: -11 },
        { ch: 'ㄴ', c: 4, r: 3, dx: 11, dy: -11 },
        { ch: 'ㄷ', c: 5, r: 2, dx: 11, dy: -11 },
        { ch: 'ㄹ', c: 8, r: 4, dx: 11, dy: -11 },
        { ch: 'ㅁ', c: 9, r: 2, dx: 11, dy: -11 },
      ],
    },
    render(p, PT) {
      const cell = 26, ox = 16, oy = 14;
      const W = ox * 2 + p.cols * cell;
      const H = oy * 2 + p.rows * cell;
      let b = PT.grid(ox, oy, p.cols, p.rows, cell);
      b += PT.line(
        ox + p.segC1 * cell,
        oy + p.segR * cell,
        ox + p.segC2 * cell,
        oy + p.segR * cell,
        { stroke: '#111111', sw: 2.3 }
      );
      p.cands.forEach((pt) => {
        const px = ox + pt.c * cell;
        const py = oy + pt.r * cell;
        b += PT.dot(px, py, 3.0);
        b += PT.circledChar(px + pt.dx, py + pt.dy, pt.ch, { r: 9.5, size: 11 });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_067: 모눈종이 위 4개 도형 (직사각형 개수 찾기)
  T.IMG_067 = {
    id: 'IMG_067',
    img_ids: ['IMG_067'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: {
      cols: 16,
      rows: 6,
      shapes: [
        [[1, 1], [2, 1], [2, 2], [1, 2]],
        [[5, 1], [7, 3], [5, 5], [3, 3]],
        [[8, 1], [10, 1], [11, 3], [8, 3]],
        [[13, 1], [15, 1], [15, 5], [13, 5]],
      ],
    },
    variationParams: {
      cols: 16,
      rows: 6,
      shapes: [
        [[1, 1], [3, 1], [3, 3], [1, 3]],
        [[6, 1], [8, 3], [6, 5], [4, 3]],
        [[9, 1], [11, 1], [12, 4], [9, 4]],
        [[13, 2], [15, 2], [15, 5], [13, 5]],
      ],
    },
    render(p, PT) {
      const cell = 19, ox = 16, oy = 14;
      const W = ox * 2 + p.cols * cell;
      const H = oy * 2 + p.rows * cell;
      let b = PT.grid(ox, oy, p.cols, p.rows, cell);
      p.shapes.forEach((pts) => {
        const mapped = pts.map(([c, r]) => [ox + c * cell, oy + r * cell]);
        b += PT.poly(mapped, { fill: '#ffffff', opacity: 0.72, stroke: '#111111', sw: 1.7 });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_068: UNIQUE (전략 A) — 색종이 접기+가위 삽화 -> 표준 점선·화살표+단순 가위 SVG로 대체
  T.IMG_068 = {
    id: 'IMG_068',
    img_ids: ['IMG_068'],
    classification: 'UNIQUE',
    strategy: '전략 A',
    defaultParams: { paperFill: '#fef9c3', foldFill: '#fde047' },
    variationParams: { paperFill: '#e0f2fe', foldFill: '#93c5fd' },
    render(p, PT) {
      const W = 340, H = 104;
      const y = 20, s = 54, rw = 76;
      let b = '';
      // Step 1: rectangle with diagonal fold line & curved arrow
      const x1 = 14;
      b += PT.rect(x1, y, rw, s, { fill: p.paperFill, stroke: '#1e293b', sw: 1.6 });
      b += PT.line(x1, y, x1 + s, y + s, { stroke: '#475569', sw: 1.3, dash: '4,3' });
      b += PT.curvedArrow(x1 + 14, y + 40, x1 + 26, y + 16, x1 + 42, y + 18, {
        stroke: '#2563eb',
        sw: 1.5,
        headSize: 6,
      });
      // Arrow 1
      b += PT.arrow(102, y + s / 2, 122, y + s / 2, { stroke: '#2563eb', sw: 2.2, headSize: 7 });

      // Step 2: folded triangle + excess right strip + dashed cut line + minimalist geometric scissors
      const x2 = 136;
      b += PT.rect(x2 + s, y, rw - s, s, { fill: p.paperFill, stroke: '#1e293b', sw: 1.4 });
      b += PT.poly([[x2, y], [x2 + s, y], [x2 + s, y + s]], {
        fill: p.foldFill,
        stroke: '#1e293b',
        sw: 1.6,
      });
      b += PT.line(x2 + s, y - 4, x2 + s, y + s + 10, { stroke: '#dc2626', sw: 1.4, dash: '3,3' });
      // Minimalist geometric scissor icon at bottom of cut line
      const sx = x2 + s, sy = y + s + 10;
      b += PT.line(sx - 5, sy - 10, sx + 4, sy + 6, { stroke: '#334155', sw: 1.6 });
      b += PT.line(sx + 5, sy - 10, sx - 4, sy + 6, { stroke: '#334155', sw: 1.6 });
      b += PT.circle(sx - 6, sy + 10, 4.2, { fill: 'none', stroke: '#dc2626', sw: 1.5 });
      b += PT.circle(sx + 6, sy + 10, 4.2, { fill: 'none', stroke: '#dc2626', sw: 1.5 });

      // Arrow 2
      b += PT.arrow(226, y + s / 2, 246, y + s / 2, { stroke: '#2563eb', sw: 2.2, headSize: 7 });

      // Step 3: unfolded square
      const x3 = 262;
      b += PT.rect(x3, y, s, s, { fill: p.paperFill, stroke: '#1e293b', sw: 1.6 });
      b += PT.line(x3, y, x3 + s, y + s, { stroke: '#94a3b8', sw: 1.0, dash: '3,3' });
      return PT.svg(W, H, b);
    },
  };

  // IMG_069: 4개 도형 (가: 세로 직사각형, 나: 좁은 마름모, 다: 정사각형, 라: 기울어진 정사각형)
  T.IMG_069 = {
    id: 'IMG_069',
    img_ids: ['IMG_069'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { order: ['vrect', 'rhombus', 'square', 'tiltedSq'] },
    variationParams: { order: ['square', 'vrect', 'tiltedSq', 'rhombus'] },
    render(p, PT) {
      const W = 340, H = 104;
      const labels = ['가', '나', '다', '라'];
      const centers = [42, 122, 206, 294];
      const cy = 52;
      let b = '';
      p.order.forEach((kind, i) => {
        const cx = centers[i];
        if (kind === 'vrect') {
          b += PT.rect(cx - 22, cy - 34, 44, 68, { sw: 1.7 });
        } else if (kind === 'rhombus') {
          b += PT.poly([[cx, cy - 38], [cx + 22, cy], [cx, cy + 38], [cx - 22, cy]], { sw: 1.7 });
        } else if (kind === 'square') {
          b += PT.rect(cx - 26, cy - 26, 52, 52, { sw: 1.7 });
        } else if (kind === 'tiltedSq') {
          const r = 32;
          b += PT.poly([[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], { sw: 1.7 });
        }
        b += PT.text(cx, cy + 1, labels[i], { size: 14, weight: '600' });
      });
      return PT.svg(W, H, b);
    },
  };

  // IMG_070: 평행사변형 (큰 윤곽선)
  T.IMG_070 = {
    id: 'IMG_070',
    img_ids: ['IMG_070'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { skew: 44, bw: 112, bh: 100 },
    variationParams: { skew: -38, bw: 120, bh: 92 },
    render(p, PT) {
      const W = 210, H = 140;
      const cx = W / 2, cy = H / 2;
      const hw = p.bw / 2, hh = p.bh / 2, sk = p.skew / 2;
      const pts = [
        [cx - hw + sk, cy - hh],
        [cx + hw + sk, cy - hh],
        [cx + hw - sk, cy + hh],
        [cx - hw - sk, cy + hh],
      ];
      return PT.svg(W, H, PT.poly(pts, { sw: 2.0 }));
    },
  };

  // IMG_071: 가로 직사각형 (큰 윤곽선)
  T.IMG_071 = {
    id: 'IMG_071',
    img_ids: ['IMG_071'],
    classification: 'STD',
    strategy: 'STD_REUSE',
    defaultParams: { rw: 180, rh: 96 },
    variationParams: { rw: 110, rh: 120 },
    render(p, PT) {
      const W = 220, H = 144;
      return PT.svg(W, H, PT.rect((W - p.rw) / 2, (H - p.rh) / 2, p.rw, p.rh, { sw: 2.0 }));
    },
  };

  global.G3_B1_TEMPLATES = Object.assign(global.G3_B1_TEMPLATES || {}, T);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = T;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);

  };

  __mods["stage2/B2/picture_tool.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const FONT_FAMILY = "'Noto Sans CJK KR', 'Malgun Gothic', sans-serif";

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function n(v) {
    const x = Number(v);
    if (!Number.isFinite(x)) throw new Error('Non-finite SVG coordinate: ' + v);
    return Math.round(x * 100) / 100;
  }

  function attrs(obj) {
    let out = '';
    for (const k in obj) {
      if (obj[k] !== undefined && obj[k] !== null && obj[k] !== false) {
        out += ` ${k}="${esc(obj[k])}"`;
      }
    }
    return out;
  }

  function svg(w, h, body, opts) {
    const o = opts || {};
    const bg = o.bg ? `<rect x="0" y="0" width="${n(w)}" height="${n(h)}" fill="${esc(o.bg)}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" style="font-family:${FONT_FAMILY};">${bg}${body}</svg>`;
  }

  // WeasyPrint-safe dual-layer text (NO paint-order="stroke")
  function text(x, y, str, opts) {
    const o = opts || {};
    const common = {
      x: n(x),
      y: n(y),
      'font-size': o.size || 14,
      'font-weight': o.weight || 'normal',
      'font-family': o.font || FONT_FAMILY,
      'text-anchor': o.anchor || 'middle',
      'dominant-baseline': o.baseline || 'central',
      'letter-spacing': o.letterSpacing
    };
    const content = esc(str);
    let out = '';
    if (o.halo) {
      const hw = o.haloWidth || 4;
      const hc = o.haloColor || '#FFFFFF';
      out += `<text${attrs(Object.assign({}, common, {
        fill: 'none',
        stroke: hc,
        'stroke-width': hw,
        'stroke-linejoin': 'round'
      }))}>${content}</text>`;
    }
    out += `<text${attrs(Object.assign({}, common, {
      fill: o.fill || '#111827'
    }))}>${content}</text>`;
    return out;
  }

  function line(x1, y1, x2, y2, opts) {
    const o = opts || {};
    return `<line${attrs({
      x1: n(x1), y1: n(y1), x2: n(x2), y2: n(y2),
      stroke: o.stroke || '#111827',
      'stroke-width': o.width || 1.8,
      'stroke-dasharray': o.dash,
      'stroke-linecap': o.cap || 'round'
    })}/>`;
  }

  function rect(x, y, w, h, opts) {
    const o = opts || {};
    return `<rect${attrs({
      x: n(x), y: n(y), width: n(w), height: n(h),
      rx: o.rx !== undefined ? n(o.rx) : undefined,
      ry: o.ry !== undefined ? n(o.ry) : undefined,
      fill: o.fill !== undefined ? o.fill : 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6,
      'stroke-dasharray': o.dash
    })}/>`;
  }

  function circle(cx, cy, r, opts) {
    const o = opts || {};
    return `<circle${attrs({
      cx: n(cx), cy: n(cy), r: n(r),
      fill: o.fill !== undefined ? o.fill : 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6,
      'stroke-dasharray': o.dash
    })}/>`;
  }

  function ellipse(cx, cy, rx, ry, opts) {
    const o = opts || {};
    return `<ellipse${attrs({
      cx: n(cx), cy: n(cy), rx: n(rx), ry: n(ry),
      fill: o.fill !== undefined ? o.fill : 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.5,
      'stroke-dasharray': o.dash
    })}/>`;
  }

  function polygon(pts, opts) {
    const o = opts || {};
    const pStr = pts.map(p => `${n(p[0])},${n(p[1])}`).join(' ');
    return `<polygon${attrs({
      points: pStr,
      fill: o.fill !== undefined ? o.fill : 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.8,
      'stroke-linejoin': 'round'
    })}/>`;
  }

  function path(d, opts) {
    const o = opts || {};
    return `<path${attrs({
      d: d,
      fill: o.fill !== undefined ? o.fill : 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6,
      'stroke-dasharray': o.dash,
      'stroke-linecap': o.cap || 'round',
      'stroke-linejoin': 'round'
    })}/>`;
  }

  function arrow(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const color = o.stroke || '#111827';
    const sw = o.width || 1.8;
    const head = o.head || 7;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const ex = x2 - Math.cos(ang) * (head * 0.55);
    const ey = y2 - Math.sin(ang) * (head * 0.55);
    const a1 = ang + Math.PI * 0.82;
    const a2 = ang - Math.PI * 0.82;
    const p1 = [x2 + Math.cos(a1) * head, y2 + Math.sin(a1) * head];
    const p2 = [x2 + Math.cos(a2) * head, y2 + Math.sin(a2) * head];
    return line(x1, y1, ex, ey, { stroke: color, width: sw, dash: o.dash }) +
      polygon([[x2, y2], p1, p2], { fill: color, stroke: 'none', width: 0 });
  }

  // Outward curved dashed dimension arc with dual-layer text label
  function dashedArc(x1, y1, x2, y2, bulge, label, opts) {
    const o = opts || {};
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Normal vector (perpendicular)
    const nx = -dy / len;
    const ny = dx / len;
    const cx = mx + nx * bulge;
    const cy = my + ny * bulge;
    const d = `M ${n(x1)} ${n(y1)} Q ${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)}`;
    let out = path(d, {
      stroke: o.stroke || '#475569',
      width: o.width || 1.4,
      dash: o.dash || '4,3'
    });
    if (label) {
      // Quadratic bezier midpoint at t=0.5
      const lx = 0.25 * x1 + 0.5 * cx + 0.25 * x2 + (o.labelDx || 0);
      const ly = 0.25 * y1 + 0.5 * cy + 0.25 * y2 + (o.labelDy || 0);
      out += text(lx, ly, label, {
        size: o.size || 13,
        weight: o.weight || 'bold',
        fill: o.textFill || '#111827',
        halo: true,
        haloWidth: 5
      });
    }
    return out;
  }

  // Dashed cyan math grid
  function drawGrid(x, y, cols, rows, cell, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#7DD3FC';
    let out = rect(x, y, cols * cell, rows * cell, {
      fill: o.bg || '#FFFFFF',
      stroke: o.border || '#38BDF8',
      width: 1.1,
      dash: '2,2'
    });
    for (let c = 1; c < cols; c++) {
      out += line(x + c * cell, y, x + c * cell, y + rows * cell, { stroke, width: 0.9, dash: '2,2' });
    }
    for (let r = 1; r < rows; r++) {
      out += line(x, y + r * cell, x + cols * cell, y + r * cell, { stroke, width: 0.9, dash: '2,2' });
    }
    return out;
  }

  // Rounded number card
  function drawNumberCard(x, y, w, h, val, opts) {
    const o = opts || {};
    let out = rect(x, y, w, h, {
      rx: o.rx !== undefined ? o.rx : 6,
      fill: o.fill || '#FFFFFF',
      stroke: o.stroke || '#2563EB',
      width: o.strokeWidth || 2.5
    });
    if (val !== '' && val !== null && val !== undefined) {
      out += text(x + w / 2, y + h / 2 + 1, String(val), {
        size: o.fontSize || Math.round(Math.min(w, h) * 0.52),
        weight: o.weight || 'bold',
        fill: o.textFill || '#111827'
      });
    }
    return out;
  }

  // 3D-style clean vector Base-10 blocks (tens rods + ones cubes)
  function drawTenRod(x, y, w, h, opts) {
    const o = opts || {};
    const front = o.front || '#60A5FA';
    const top = o.top || '#93C5FD';
    const side = o.side || '#3B82F6';
    const stroke = o.stroke || '#1E40AF';
    const dx = Math.max(3, w * 0.35);
    const dy = Math.max(2.5, w * 0.25);
    const segH = h / 10;
    let out = '';
    // Top face
    out += polygon([[x, y], [x + dx, y - dy], [x + w + dx, y - dy], [x + w, y]], {
      fill: top, stroke, width: 0.9
    });
    // Right side face
    out += polygon([[x + w, y], [x + w + dx, y - dy], [x + w + dx, y + h - dy], [x + w, y + h]], {
      fill: side, stroke, width: 0.9
    });
    // Front face
    out += rect(x, y, w, h, { fill: front, stroke, width: 1.0 });
    // 10 horizontal division lines
    for (let i = 1; i < 10; i++) {
      const sy = y + i * segH;
      out += line(x, sy, x + w, sy, { stroke, width: 0.7 });
      out += line(x + w, sy, x + w + dx, sy - dy, { stroke, width: 0.6 });
    }
    return out;
  }

  function drawOneCube(x, y, s, opts) {
    const o = opts || {};
    const front = o.front || '#60A5FA';
    const top = o.top || '#93C5FD';
    const side = o.side || '#3B82F6';
    const stroke = o.stroke || '#1E40AF';
    const dx = Math.max(3, s * 0.35);
    const dy = Math.max(2.5, s * 0.25);
    let out = '';
    out += polygon([[x, y], [x + dx, y - dy], [x + s + dx, y - dy], [x + s, y]], {
      fill: top, stroke, width: 0.9
    });
    out += polygon([[x + s, y], [x + s + dx, y - dy], [x + s + dx, y + s - dy], [x + s, y + s]], {
      fill: side, stroke, width: 0.9
    });
    out += rect(x, y, s, s, { fill: front, stroke, width: 1.0 });
    return out;
  }

  function drawBase10Group(x, y, tens, ones, opts) {
    const o = opts || {};
    const rodW = o.rodW || 11;
    const rodH = o.rodH || 88;
    const gap = o.gap || 7;
    const padX = o.padX !== undefined ? o.padX : 10;
    const padY = o.padY !== undefined ? o.padY : 12;
    const cubeS = rodW;
    const onesCols = ones > 0 ? Math.ceil(ones / 5) : 0;
    const contentW = tens * rodW + Math.max(0, tens - 1) * gap +
      (ones > 0 ? (tens > 0 ? gap + 4 : 0) + onesCols * (cubeS + 5) : 0) + 4;
    const boxW = o.boxW || (contentW + padX * 2);
    const boxH = o.boxH || (rodH + padY * 2 + 4);
    let out = '';
    if (o.frame !== false) {
      out += rect(x, y, boxW, boxH, {
        rx: o.rx || 8,
        fill: o.frameFill || '#FFFFFF',
        stroke: o.frameStroke || '#94A3B8',
        width: o.frameWidth || 1.3
      });
    }
    let curX = x + padX;
    const baseY = y + padY + 4;
    for (let i = 0; i < tens; i++) {
      out += drawTenRod(curX, baseY, rodW, rodH, o);
      curX += rodW + gap;
    }
    if (ones > 0) {
      if (tens > 0) curX += 4;
      const stepY = Math.min(18, (rodH - cubeS) / Math.max(1, Math.min(ones, 5) - 1));
      for (let i = 0; i < ones; i++) {
        const col = Math.floor(i / 5);
        const row = i % 5;
        const cx = curX + col * (cubeS + 6);
        const cy = o.onesAlign === 'bottom'
          ? (baseY + rodH - cubeS - row * (cubeS + 5))
          : (baseY + row * (cubeS + 6));
        out += drawOneCube(cx, cy, cubeS, o);
      }
    }
    return { svg: out, width: boxW, height: boxH };
  }

  // Number line with ticks, labels, jump arcs, pointer arrows
  function drawNumberLine(opts) {
    const o = opts || {};
    const x1 = o.x1 || 28;
    const x2 = o.x2 || 332;
    const y = o.y || 68;
    const min = o.min !== undefined ? o.min : 0;
    const max = o.max !== undefined ? o.max : 10;
    const minorStep = o.minorStep || 1;
    const majorStep = o.majorStep || 5;
    const total = max - min;
    const span = x2 - x1;
    const toX = v => x1 + ((v - min) / total) * span;

    let out = line(x1 - 6, y, x2 + 6, y, { stroke: '#111827', width: 1.8 });

    // Ticks
    const steps = Math.round(total / minorStep);
    for (let i = 0; i <= steps; i++) {
      const v = min + i * minorStep;
      const tx = toX(v);
      const isMajor = Math.abs((v - min) % majorStep) < 1e-6 || i === 0 || i === steps;
      const isMid = !isMajor && Math.abs((v - min) % (majorStep / 2)) < 1e-6 && majorStep >= 10;
      const th = isMajor ? 7 : (isMid ? 5 : 3.5);
      out += line(tx, y - th, tx, y + th, { stroke: '#111827', width: isMajor ? 1.6 : 1.0 });
    }

    // Labels
    if (o.labels) {
      for (const lb of o.labels) {
        out += text(toX(lb.v), y + 20, lb.text, { size: o.labelSize || 12, weight: 'bold' });
      }
    } else {
      for (let v = min; v <= max + 1e-6; v += majorStep) {
        const labelStr = o.unit ? `${Math.round(v)} ${o.unit}` : String(Math.round(v));
        out += text(toX(v), y + 19, labelStr, { size: o.labelSize || 11.5, weight: 'bold' });
      }
    }

    // Jump arcs
    if (o.jumps && o.jumps.length) {
      for (const j of o.jumps) {
        const jx1 = toX(j[0]);
        const jx2 = toX(j[1]);
        const mx = (jx1 + jx2) / 2;
        const arcH = o.arcHeight || 28;
        const d = `M ${n(jx1)} ${n(y - 7)} Q ${n(mx)} ${n(y - 7 - arcH)} ${n(jx2)} ${n(y - 7)}`;
        out += path(d, { stroke: '#334155', width: 1.4, dash: '3,3' });
      }
    }

    // Pointer arrows
    if (o.pointers) {
      for (const pt of o.pointers) {
        const px = toX(pt.v);
        if (pt.dir === 'down' || pt.dir === 'both') {
          out += arrow(px, y - 28, px, y - 10, { stroke: '#111827', width: 1.5, head: 5.5 });
        }
        if (pt.dir === 'up' || pt.dir === 'both' || !pt.dir) {
          out += arrow(px, y + 26, px, y + 10, { stroke: '#111827', width: 1.5, head: 5.5 });
        }
        if (pt.label) {
          out += text(px, y + 40, pt.label, { size: 13, weight: 'bold' });
        }
      }
    }
    return out;
  }

  // Analog Clock (supports 'blue' and 'yellow' themes, h/m/s or null for blank clock)
  function drawAnalogClock(cx, cy, r, time, opts) {
    const o = opts || {};
    const theme = o.theme || 'blue';
    const bezelOuter = theme === 'yellow' ? '#CA8A04' : '#0284C7';
    const bezelMain = theme === 'yellow' ? '#EAB308' : '#38BDF8';
    const bezelInner = theme === 'yellow' ? '#FEF08A' : '#BAE6FD';
    const minColor = theme === 'yellow' ? '#EC4899' : '#EF4444';
    const hourColor = '#16A34A';
    const secColor = o.secColor || '#1E293B';

    let out = '';
    // Outer bezel
    out += circle(cx, cy, r, { fill: bezelMain, stroke: bezelOuter, width: 2 });
    out += circle(cx, cy, r * 0.89, { fill: '#FFFFFF', stroke: bezelInner, width: 2 });
    out += circle(cx, cy, r * 0.86, { fill: '#FFFFFF', stroke: '#475569', width: 1 });

    // 60 ticks
    const tickOuter = r * 0.84;
    for (let i = 0; i < 60; i++) {
      const ang = (i * 6 - 90) * Math.PI / 180;
      const isHour = i % 5 === 0;
      const tickInner = r * (isHour ? 0.74 : 0.78);
      out += line(
        cx + Math.cos(ang) * tickInner,
        cy + Math.sin(ang) * tickInner,
        cx + Math.cos(ang) * tickOuter,
        cy + Math.sin(ang) * tickOuter,
        { stroke: '#1E293B', width: isHour ? 1.8 : 0.9 }
      );
    }

    // 12 numerals
    const numR = r * 0.62;
    const numSize = Math.max(9, Math.round(r * 0.165));
    for (let h = 1; h <= 12; h++) {
      const ang = (h * 30 - 90) * Math.PI / 180;
      out += text(
        cx + Math.cos(ang) * numR,
        cy + Math.sin(ang) * numR + 0.5,
        String(h),
        { size: numSize, weight: 'bold', fill: '#111827' }
      );
    }

    // Hands (if time is provided)
    if (time) {
      const hh = (time.h % 12) + (time.m || 0) / 60 + (time.s || 0) / 3600;
      const mm = (time.m || 0) + (time.s || 0) / 60;
      const ss = time.s !== undefined ? time.s : null;

      // Hour hand (short green arrow)
      const hAng = (hh * 30 - 90) * Math.PI / 180;
      const hLen = r * 0.32;
      out += arrow(cx, cy, cx + Math.cos(hAng) * hLen, cy + Math.sin(hAng) * hLen, {
        stroke: hourColor, width: Math.max(3, r * 0.055), head: Math.max(7, r * 0.12)
      });

      // Minute hand (medium-long red/pink arrow)
      const mAng = (mm * 6 - 90) * Math.PI / 180;
      const mLen = r * 0.47;
      out += arrow(cx, cy, cx + Math.cos(mAng) * mLen, cy + Math.sin(mAng) * mLen, {
        stroke: minColor, width: Math.max(2.3, r * 0.042), head: Math.max(6.5, r * 0.105)
      });

      // Second hand (long thin line)
      if (ss !== null) {
        const sAng = (ss * 6 - 90) * Math.PI / 180;
        const sLen = r * 0.50;
        const sBack = r * 0.14;
        out += line(
          cx - Math.cos(sAng) * sBack,
          cy - Math.sin(sAng) * sBack,
          cx + Math.cos(sAng) * sLen,
          cy + Math.sin(sAng) * sLen,
          { stroke: secColor, width: Math.max(1.2, r * 0.02) }
        );
      }
    }

    // Center cap
    out += circle(cx, cy, Math.max(3.5, r * 0.065), {
      fill: theme === 'yellow' ? '#FACC15' : '#94A3B8',
      stroke: '#334155',
      width: 1.2
    });
    return out;
  }

  // Digital Clock
  function drawDigitalClock(x, y, w, h, hStr, mStr, sStr, opts) {
    const o = opts || {};
    let out = '';
    // Top snooze button
    out += rect(x + w * 0.42, y - 6, w * 0.16, 8, { rx: 3, fill: '#84CC16', stroke: '#4D7C0F', width: 1.3 });
    // Outer body
    out += rect(x, y, w, h, { rx: 10, fill: o.bodyFill || '#FACC15', stroke: '#B45309', width: 2 });
    // Inner LCD screen
    const pad = 10;
    out += rect(x + pad, y + pad, w - pad * 2, h - pad * 2, {
      rx: 5, fill: '#FEF9C3', stroke: '#CA8A04', width: 1.4
    });
    const timeStr = `${hStr}:${mStr}:${sStr}`;
    out += text(x + w / 2, y + h / 2 + 1, timeStr, {
      size: o.fontSize || Math.round(h * 0.52),
      weight: 'bold',
      font: "'Courier New', 'DejaVu Sans Mono', monospace",
      fill: '#111827',
      letterSpacing: '2'
    });
    return out;
  }

  // Millimeter Ruler + Measured Geometric Bar/Object
  function drawRulerAndBar(opts) {
    const o = opts || {};
    const rulerMax = o.rulerMax || 6; // cm
    const startMm = o.startMm || 0;
    const endMm = o.endMm || 52;
    const x0 = o.x0 || 24;
    const pxPerCm = o.pxPerCm || 46;
    const rulerY = o.rulerY || 64;
    const rulerH = o.rulerH || 38;
    const barY = o.barY || 32;
    const barH = o.barH || 24;
    const totalW = rulerMax * pxPerCm + 28;
    const pxPerMm = pxPerCm / 10;
    const zeroX = x0 + 14;

    let out = '';

    // Measured object above ruler
    const bx1 = zeroX + startMm * pxPerMm;
    const bx2 = zeroX + endMm * pxPerMm;
    const bw = bx2 - bx1;

    if (o.objectType === 'pencil') {
      // Clean geometric pencil silhouette (flat vector, copyright-safe)
      const tipLen = Math.min(20, bw * 0.14);
      const eraserLen = Math.min(16, bw * 0.10);
      const bandLen = 6;
      const bodyStart = bx1 + eraserLen + bandLen;
      const bodyEnd = bx2 - tipLen;
      // Eraser end
      out += rect(bx1, barY + 2, eraserLen, barH - 4, { rx: 3, fill: '#FCA5A5', stroke: '#1E293B', width: 1.3 });
      // Ferrule band
      out += rect(bx1 + eraserLen, barY + 2, bandLen, barH - 4, { fill: '#CBD5E1', stroke: '#1E293B', width: 1.2 });
      // Hexagonal body
      out += rect(bodyStart, barY + 2, bodyEnd - bodyStart, barH - 4, { fill: o.barColor || '#3B82F6', stroke: '#1E293B', width: 1.3 });
      out += line(bodyStart, barY + barH / 2, bodyEnd, barY + barH / 2, { stroke: '#93C5FD', width: 1.1 });
      // Tip cone
      out += polygon([[bodyEnd, barY + 2], [bx2, barY + barH / 2], [bodyEnd, barY + barH - 2]], {
        fill: '#FDE68A', stroke: '#1E293B', width: 1.3
      });
      // Graphite point
      const gx = bx2 - tipLen * 0.32;
      const gy1 = barY + barH / 2 - (barH - 4) * 0.16;
      const gy2 = barY + barH / 2 + (barH - 4) * 0.16;
      out += polygon([[gx, gy1], [bx2, barY + barH / 2], [gx, gy2]], {
        fill: '#1E293B', stroke: 'none', width: 0
      });
    } else if (o.objectType === 'eraser') {
      // Clean two-tone geometric block (copyright-safe replacement for character eraser)
      const sleeveW = bw * 0.72;
      out += rect(bx1, barY, bw, barH, { rx: 3, fill: '#F8FAFC', stroke: '#334155', width: 1.4 });
      out += rect(bx1, barY, sleeveW, barH, { rx: 2, fill: o.barColor || '#FBBF24', stroke: '#334155', width: 1.4 });
      out += line(bx1 + 10, barY + barH / 2, bx1 + sleeveW - 10, barY + barH / 2, { stroke: '#FFFFFF', width: 2 });
    } else {
      // Clean rectangular wooden/colored bar
      out += rect(bx1, barY + 3, bw, barH - 6, { rx: 2, fill: o.barColor || '#C28550', stroke: '#451A03', width: 1.3 });
      out += line(bx1 + 4, barY + barH * 0.42, bx2 - 4, barY + barH * 0.42, { stroke: '#E7B98A', width: 0.9 });
      out += line(bx1 + 4, barY + barH * 0.62, bx2 - 4, barY + barH * 0.62, { stroke: '#92400E', width: 0.8 });
    }

    // Alignment guide dashed lines
    out += line(bx1, barY + barH, bx1, rulerY, { stroke: '#EF4444', width: 1.1, dash: '2,2' });
    out += line(bx2, barY + barH, bx2, rulerY, { stroke: '#EF4444', width: 1.1, dash: '2,2' });

    // Ruler body
    out += rect(x0, rulerY, totalW, rulerH, { rx: 2, fill: '#F8FAFC', stroke: '#334155', width: 1.4 });

    // Ticks 0 .. rulerMax*10 mm
    for (let mm = 0; mm <= rulerMax * 10; mm++) {
      const tx = zeroX + mm * pxPerMm;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const th = isCm ? 14 : (isHalf ? 10 : 6.5);
      out += line(tx, rulerY, tx, rulerY + th, {
        stroke: '#1E293B',
        width: isCm ? 1.4 : (isHalf ? 1.1 : 0.75)
      });
      if (isCm) {
        out += text(tx, rulerY + 26, String(mm / 10), { size: 12, weight: 'bold', fill: '#111827' });
      }
    }
    return out;
  }

  // Copyright-safe schematic Route Map (Strategy C)
  function drawRouteMap(opts) {
    const o = opts || {};
    const x1 = o.x1 || 36;
    const x2 = o.x2 || 344;
    const y = o.y || 68;
    const stops = o.stops || []; // [{pos, label, color}]
    const maxPos = Math.max(...stops.map(s => s.pos), 1);
    const toX = pos => x1 + (pos / maxPos) * (x2 - x1);

    let out = '';
    // Clean schematic track line
    out += line(x1, y, x2, y, { stroke: '#334155', width: 2.6 });

    // Optional midpoint tick
    if (o.midTicks) {
      for (const mp of o.midTicks) {
        const mx = toX(mp);
        out += line(mx, y - 6, mx, y + 6, { stroke: '#64748B', width: 1.6 });
      }
    }

    // Distance arcs
    if (o.arcs) {
      for (const a of o.arcs) {
        const ax1 = toX(a.from);
        const ax2 = toX(a.to);
        const bulge = a.above ? -(a.bulge || 28) : (a.bulge || 28);
        out += dashedArc(ax1, y + (a.above ? -10 : 10), ax2, y + (a.above ? -10 : 10), bulge, a.label, {
          stroke: '#0284C7',
          size: 12.5,
          labelDy: a.above ? -2 : 2
        });
      }
    }

    // Geometric station nodes + labels
    const palette = ['#2563EB', '#0D9488', '#D97706', '#7C3AED', '#DC2626'];
    stops.forEach((st, idx) => {
      const sx = toX(st.pos);
      const col = st.color || palette[idx % palette.length];
      out += circle(sx, y, 7, { fill: '#FFFFFF', stroke: col, width: 2.8 });
      out += circle(sx, y, 2.5, { fill: col, stroke: 'none', width: 0 });
      const labelY = o.labelBelow ? (y + 22) : (y - 22);
      out += text(sx, labelY, st.label, { size: 12.5, weight: 'bold', fill: '#111827', halo: true, haloWidth: 4 });
    });

    return out;
  }

  // Copyright-safe geometric token icons for Strategy A replacements
  function drawGeoIcon(cx, cy, r, shape, color) {
    const col = color || '#3B82F6';
    const stroke = '#1E293B';
    if (shape === 'diamond') {
      return polygon([
        [cx, cy - r], [cx + r * 0.85, cy], [cx, cy + r], [cx - r * 0.85, cy]
      ], { fill: col, stroke, width: 1.2 });
    }
    if (shape === 'wedge') {
      const a1 = -0.35, a2 = 0.35;
      const rad = r * 1.9;
      const x1 = cx - rad * 0.55;
      const p1x = x1 + rad * Math.cos(a1), p1y = cy + rad * Math.sin(a1);
      const p2x = x1 + rad * Math.cos(a2), p2y = cy + rad * Math.sin(a2);
      return path(`M ${n(x1)} ${n(cy)} L ${n(p1x)} ${n(p1y)} A ${n(rad)} ${n(rad)} 0 0 1 ${n(p2x)} ${n(p2y)} Z`, {
        fill: col, stroke, width: 1.2
      });
    }
    if (shape === 'block') {
      return rect(cx - r * 0.72, cy - r * 0.9, r * 1.44, r * 1.8, {
        rx: 3, fill: col, stroke, width: 1.2
      }) + line(cx - r * 0.72, cy - r * 0.3, cx + r * 0.72, cy - r * 0.3, { stroke: '#FFFFFF', width: 1.2 });
    }
    if (shape === 'triangle') {
      return polygon([
        [cx, cy - r * 0.95], [cx + r * 0.95, cy + r * 0.75], [cx - r * 0.95, cy + r * 0.75]
      ], { fill: col, stroke, width: 1.2 });
    }
    if (shape === 'hexagon') {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (i * 60 - 30) * Math.PI / 180;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
      }
      return polygon(pts, { fill: col, stroke, width: 1.2 });
    }
    if (shape === 'oval') {
      return ellipse(cx, cy, r * 0.72, r * 1.05, { fill: col, stroke, width: 1.2 });
    }
    if (shape === 'star') {
      const pts = [];
      for (let i = 0; i < 10; i++) {
        const a = (i * 36 - 90) * Math.PI / 180;
        const rad = i % 2 === 0 ? r : r * 0.45;
        pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]);
      }
      return polygon(pts, { fill: col, stroke, width: 1.1 });
    }
    if (shape === 'bar') {
      return rect(cx - r * 0.45, cy - r * 1.15, r * 0.9, r * 2.1, {
        rx: r * 0.4, fill: col, stroke, width: 1.2
      }) + line(cx, cy + r * 0.95, cx, cy + r * 1.45, { stroke: '#78350F', width: 2.2 });
    }
    if (shape === 'cluster') {
      const dr = r * 0.42;
      return circle(cx - dr, cy - dr * 0.6, dr, { fill: col, stroke, width: 1 }) +
        circle(cx + dr, cy - dr * 0.6, dr, { fill: col, stroke, width: 1 }) +
        circle(cx, cy + dr * 0.9, dr, { fill: col, stroke, width: 1 });
    }
    // Default: crisp geometric circle with subtle highlight
    return circle(cx, cy, r, { fill: col, stroke, width: 1.2 }) +
      circle(cx - r * 0.28, cy - r * 0.28, r * 0.22, { fill: '#FFFFFF', stroke: 'none', width: 0 });
  }

  const PT = {
    FONT_FAMILY,
    esc, n, attrs,
    svg, text, line, rect, circle, ellipse, polygon, path, arrow, dashedArc,
    drawGrid, drawNumberCard, drawTenRod, drawOneCube, drawBase10Group,
    drawNumberLine, drawAnalogClock, drawDigitalClock, drawRulerAndBar, drawRouteMap, drawGeoIcon
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = PT;
  if (root) root.PT = PT;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_072.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_072',
    img_ids: ['IMG_072'],
    unit: "3-1 2단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "w": 220,
          "h": 142,
          "splitT": 0.7,
          "flipX": false,
          "stroke": "#111827"
    },
    variationParams: {
          "w": 210,
          "h": 152,
          "splitT": 0.56,
          "flipX": true,
          "stroke": "#1E3A8A"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 280, H = 186;
      const x0 = (W - p.w) / 2, y0 = (H - p.h) / 2;
      const x1 = x0 + p.w, y1 = y0 + p.h;
      let body = PT.rect(x0, y0, p.w, p.h, { stroke: p.stroke, width: 2.0 });
      if (!p.flipX) {
        // BL to TR diagonal + perpendicular segment from BR to diagonal
        body += PT.line(x0, y1, x1, y0, { stroke: p.stroke, width: 1.8 });
        const t = (p.w * p.w) / (p.w * p.w + p.h * p.h);
        const px = x0 + (x1 - x0) * t;
        const py = y1 + (y0 - y1) * t;
        body += PT.line(x1, y1, px, py, { stroke: p.stroke, width: 1.8 });
      } else {
        // TL to BR diagonal + perpendicular segment from BL to diagonal
        body += PT.line(x0, y0, x1, y1, { stroke: p.stroke, width: 1.8 });
        const t = (p.h * p.h) / (p.w * p.w + p.h * p.h);
        const px = x0 + (x1 - x0) * t;
        const py = y0 + (y1 - y0) * t;
        body += PT.line(x0, y1, px, py, { stroke: p.stroke, width: 1.8 });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_073.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_073',
    img_ids: ['IMG_073'],
    unit: "3-1 2단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "items": [
                {
                      "kind": "segment",
                      "a": "ㄱ",
                      "b": "ㄴ",
                      "x1": 32,
                      "y1": 84,
                      "x2": 78,
                      "y2": 44,
                      "la": [
                            -10,
                            14
                      ],
                      "lb": [
                            10,
                            12
                      ]
                },
                {
                      "kind": "line",
                      "a": "ㄷ",
                      "b": "ㄹ",
                      "x1": 150,
                      "y1": 64,
                      "x2": 212,
                      "y2": 64,
                      "la": [
                            0,
                            16
                      ],
                      "lb": [
                            0,
                            16
                      ]
                },
                {
                      "kind": "ray",
                      "a": "ㅁ",
                      "b": "ㅂ",
                      "x1": 286,
                      "y1": 42,
                      "x2": 322,
                      "y2": 86,
                      "la": [
                            14,
                            -4
                      ],
                      "lb": [
                            15,
                            -6
                      ]
                }
          ]
    },
    variationParams: {
          "items": [
                {
                      "kind": "ray",
                      "a": "ㄱ",
                      "b": "ㄴ",
                      "x1": 30,
                      "y1": 82,
                      "x2": 82,
                      "y2": 44,
                      "la": [
                            -10,
                            14
                      ],
                      "lb": [
                            8,
                            14
                      ]
                },
                {
                      "kind": "segment",
                      "a": "ㄷ",
                      "b": "ㄹ",
                      "x1": 148,
                      "y1": 64,
                      "x2": 216,
                      "y2": 64,
                      "la": [
                            0,
                            16
                      ],
                      "lb": [
                            0,
                            16
                      ]
                },
                {
                      "kind": "line",
                      "a": "ㅁ",
                      "b": "ㅂ",
                      "x1": 282,
                      "y1": 42,
                      "x2": 322,
                      "y2": 86,
                      "la": [
                            14,
                            -4
                      ],
                      "lb": [
                            15,
                            -6
                      ]
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 124;
      let body = '';
      for (const it of p.items) {
        const dx = it.x2 - it.x1, dy = it.y2 - it.y1;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len, uy = dy / len;
        const ext = 22;
        let sx = it.x1, sy = it.y1, ex = it.x2, ey = it.y2;
        if (it.kind === 'line') {
          sx -= ux * ext; sy -= uy * ext;
          ex += ux * ext; ey += uy * ext;
        } else if (it.kind === 'ray') {
          ex += ux * ext; ey += uy * ext;
        }
        body += PT.line(sx, sy, ex, ey, { stroke: '#111827', width: 1.9 });
        body += PT.circle(it.x1, it.y1, 3.0, { fill: '#111827', stroke: 'none', width: 0 });
        body += PT.circle(it.x2, it.y2, 3.0, { fill: '#111827', stroke: 'none', width: 0 });
        body += PT.text(it.x1 + it.la[0], it.y1 + it.la[1], it.a, { size: 13.5, weight: 'bold' });
        body += PT.text(it.x2 + it.lb[0], it.y2 + it.lb[1], it.b, { size: 13.5, weight: 'bold' });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_074.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_074',
    img_ids: ['IMG_074'],
    unit: "3-1 2단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "leftShape": "right_tri",
          "rightShape": "pentagon",
          "leftLabel": "가",
          "rightLabel": "나"
    },
    variationParams: {
          "leftShape": "right_trap",
          "rightShape": "right_tri",
          "leftLabel": "가",
          "rightLabel": "나"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 148;
      function shapePts(kind, ox, oy) {
        if (kind === 'right_tri') {
          return [[ox, oy], [ox + 106, oy], [ox, oy + 78]];
        }
        if (kind === 'right_trap') {
          return [[ox, oy], [ox + 72, oy], [ox + 104, oy + 78], [ox, oy + 78]];
        }
        // Regular pentagon centered around ox+52, oy+42
        const cx = ox + 52, cy = oy + 44, r = 46;
        const pts = [];
        for (let i = 0; i < 5; i++) {
          const a = (i * 72 - 90) * Math.PI / 180;
          pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        return pts;
      }
      let body = '';
      body += PT.text(36, 24, p.leftLabel, { size: 15, weight: 'bold' });
      body += PT.polygon(shapePts(p.leftShape, 26, 40), { fill: '#FFFFFF', stroke: '#111827', width: 1.8 });
      body += PT.text(196, 24, p.rightLabel, { size: 15, weight: 'bold' });
      body += PT.polygon(shapePts(p.rightShape, 198, 36), { fill: '#FFFFFF', stroke: '#111827', width: 1.8 });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_075.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_075',
    img_ids: ['IMG_075'],
    unit: "3-1 2단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "size": 168,
          "rotateDeg": 0,
          "stroke": "#111827"
    },
    variationParams: {
          "size": 168,
          "rotateDeg": 90,
          "stroke": "#1E3A8A"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 220, H = 200;
      const s = p.size;
      const ox = (W - s) / 2, oy = (H - s) / 2;
      const cx = W / 2, cy = H / 2;
      const P = (u, v) => [ox + u * s, oy + v * s];
      let g = PT.rect(ox, oy, s, s, { fill: '#FFFFFF', stroke: p.stroke, width: 1.9 });
      const segs = [
        [P(0, 0), P(1, 1)],
        [P(0.25, 0.75), P(1, 0)],
        [P(0, 0.5), P(0.5, 1)],
        [P(0.25, 0.25), P(0.25, 0.75)],
        [P(0.5, 1), P(0.75, 0.75)]
      ];
      for (const sg of segs) {
        g += PT.line(sg[0][0], sg[0][1], sg[1][0], sg[1][1], { stroke: p.stroke, width: 1.5 });
      }
      const body = p.rotateDeg ? `<g transform="rotate(${p.rotateDeg} ${cx} ${cy})">${g}</g>` : g;
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_076.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_076',
    img_ids: ['IMG_076'],
    unit: "3-1 2단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "cols": 16,
          "rows": 5,
          "cell": 21,
          "shapes": [
                {
                      "label": "가",
                      "pts": [
                            [
                                  1,
                                  2
                            ],
                            [
                                  2,
                                  1
                            ],
                            [
                                  3,
                                  2
                            ],
                            [
                                  2,
                                  3
                            ]
                      ],
                      "lx": 2,
                      "ly": 2
                },
                {
                      "label": "나",
                      "pts": [
                            [
                                  4,
                                  3
                            ],
                            [
                                  5,
                                  1
                            ],
                            [
                                  7,
                                  1
                            ],
                            [
                                  8,
                                  3
                            ]
                      ],
                      "lx": 6,
                      "ly": 2.1
                },
                {
                      "label": "다",
                      "pts": [
                            [
                                  9,
                                  1
                            ],
                            [
                                  11,
                                  1
                            ],
                            [
                                  9,
                                  4
                            ]
                      ],
                      "lx": 9.65,
                      "ly": 2.0
                },
                {
                      "label": "라",
                      "pts": [
                            [
                                  13,
                                  2
                            ],
                            [
                                  15,
                                  2
                            ],
                            [
                                  15,
                                  4
                            ],
                            [
                                  13,
                                  4
                            ]
                      ],
                      "lx": 14,
                      "ly": 3
                }
          ]
    },
    variationParams: {
          "cols": 16,
          "rows": 5,
          "cell": 21,
          "shapes": [
                {
                      "label": "가",
                      "pts": [
                            [
                                  1,
                                  1
                            ],
                            [
                                  3,
                                  1
                            ],
                            [
                                  3,
                                  3
                            ],
                            [
                                  1,
                                  3
                            ]
                      ],
                      "lx": 2,
                      "ly": 2
                },
                {
                      "label": "나",
                      "pts": [
                            [
                                  4,
                                  2
                            ],
                            [
                                  6,
                                  1
                            ],
                            [
                                  8,
                                  2
                            ],
                            [
                                  6,
                                  3
                            ]
                      ],
                      "lx": 6,
                      "ly": 2
                },
                {
                      "label": "다",
                      "pts": [
                            [
                                  9,
                                  1
                            ],
                            [
                                  11,
                                  1
                            ],
                            [
                                  11,
                                  4
                            ],
                            [
                                  9,
                                  4
                            ]
                      ],
                      "lx": 10,
                      "ly": 2.5
                },
                {
                      "label": "라",
                      "pts": [
                            [
                                  12,
                                  3
                            ],
                            [
                                  13.5,
                                  1.5
                            ],
                            [
                                  15,
                                  3
                            ],
                            [
                                  13.5,
                                  4.5
                            ]
                      ],
                      "lx": 13.5,
                      "ly": 3
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = p.cols * p.cell + 24, H = p.rows * p.cell + 24;
      const ox = 12, oy = 12;
      let body = PT.drawGrid(ox, oy, p.cols, p.rows, p.cell);
      for (const sh of p.shapes) {
        const pts = sh.pts.map(pt => [ox + pt[0] * p.cell, oy + pt[1] * p.cell]);
        body += PT.polygon(pts, { fill: 'rgba(255,255,255,0.6)', stroke: '#111827', width: 1.7 });
        body += PT.text(ox + sh.lx * p.cell, oy + sh.ly * p.cell, sh.label, {
          size: 13, weight: 'bold', halo: true, haloWidth: 4
        });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_077.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_077',
    img_ids: ['IMG_077'],
    unit: "3-1 2단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "w": 240,
          "h": 160,
          "vSplits": [
                0.3333
          ],
          "hSplits": [
                0.5
          ],
          "stroke": "#111827"
    },
    variationParams: {
          "w": 240,
          "h": 160,
          "vSplits": [
                0.3333,
                0.6667
          ],
          "hSplits": [
                0.5
          ],
          "stroke": "#1E3A8A"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 288, H = 196;
      const x0 = (W - p.w) / 2, y0 = (H - p.h) / 2;
      let body = PT.rect(x0, y0, p.w, p.h, { fill: '#FFFFFF', stroke: p.stroke, width: 2.0 });
      for (const v of p.vSplits) {
        const vx = x0 + p.w * v;
        body += PT.line(vx, y0, vx, y0 + p.h, { stroke: p.stroke, width: 1.7 });
      }
      for (const h of p.hSplits) {
        const hy = y0 + p.h * h;
        body += PT.line(x0, hy, x0 + p.w, hy, { stroke: p.stroke, width: 1.7 });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_078.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_078',
    img_ids: ['IMG_078'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "풍선·바구니 삽화 -> 표준 원/바구니 기하 도형 SVG로 대체",
    defaultParams: {
          "total": 9,
          "containers": 3,
          "tokenColor": "#EF4444",
          "trayColor": "#D97706"
    },
    variationParams: {
          "total": 12,
          "containers": 4,
          "tokenColor": "#3B82F6",
          "trayColor": "#0D9488"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 156;
      let body = '';
      // Top row of geometric circle tokens
      const padX = 28;
      const step = (W - padX * 2) / Math.max(1, p.total - 1);
      const r = Math.min(13, step * 0.38);
      for (let i = 0; i < p.total; i++) {
        const cx = padX + i * step;
        body += PT.drawGeoIcon(cx, 40, r, 'circle', p.tokenColor);
      }
      // Bottom row of geometric trapezoidal containers
      const cStep = (W - 44) / p.containers;
      const tw = Math.min(64, cStep * 0.65);
      for (let i = 0; i < p.containers; i++) {
        const cx = 22 + cStep * (i + 0.5);
        const yTop = 94, yBot = 128;
        body += PT.polygon([
          [cx - tw / 2, yTop], [cx + tw / 2, yTop],
          [cx + tw * 0.36, yBot], [cx - tw * 0.36, yBot]
        ], { fill: '#FEF3C7', stroke: p.trayColor, width: 2.0 });
        body += PT.line(cx - tw * 0.43, (yTop + yBot) / 2, cx + tw * 0.43, (yTop + yBot) / 2, {
          stroke: p.trayColor, width: 1.1, dash: '3,2'
        });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_079.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_079',
    img_ids: ['IMG_079'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "아이스크림 콘 묶음 삽화 -> 표준 묶음 도형/아이콘 SVG로 대체",
    defaultParams: {
          "groups": 4,
          "perGroup": 3,
          "cols": 2,
          "shape": "diamond",
          "color": "#EC4899"
    },
    variationParams: {
          "groups": 6,
          "perGroup": 2,
          "cols": 3,
          "shape": "hexagon",
          "color": "#0EA5E9"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 160;
      const rows = Math.ceil(p.groups / p.cols);
      const gapX = 16, gapY = 14;
      const padX = 24, padY = 16;
      const boxW = (W - padX * 2 - gapX * (p.cols - 1)) / p.cols;
      const boxH = (H - padY * 2 - gapY * (rows - 1)) / rows;
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const c = g % p.cols, r = Math.floor(g / p.cols);
        const bx = padX + c * (boxW + gapX);
        const by = padY + r * (boxH + gapY);
        body += PT.rect(bx, by, boxW, boxH, { rx: 8, fill: '#FFFFFF', stroke: '#64748B', width: 1.5 });
        const step = boxW / (p.perGroup + 1);
        const rad = Math.min(12, step * 0.35, boxH * 0.32);
        for (let k = 0; k < p.perGroup; k++) {
          body += PT.drawGeoIcon(bx + step * (k + 1), by + boxH / 2, rad, p.shape, p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_080.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_080',
    img_ids: ['IMG_080'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "피자 조각 삽화 -> 표준 부채꼴/도형 아이콘 SVG로 대체",
    defaultParams: {
          "count": 10,
          "color": "#F59E0B"
    },
    variationParams: {
          "count": 8,
          "color": "#10B981"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 104;
      const padX = 24;
      const step = (W - padX * 2) / p.count;
      const r = Math.min(15, step * 0.44);
      let body = '';
      for (let i = 0; i < p.count; i++) {
        const cx = padX + step * (i + 0.5);
        body += PT.drawGeoIcon(cx, H / 2, r, 'wedge', p.color);
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_081.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_081',
    img_ids: ['IMG_081'],
    unit: "3-1 3단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "cards": [
                4,
                1,
                2,
                8,
                6
          ],
          "fills": [
                "#C084FC",
                "#F472B6",
                "#34D399",
                "#38BDF8",
                "#FACC15"
          ]
    },
    variationParams: {
          "cards": [
                3,
                7,
                5,
                2,
                9
          ],
          "fills": [
                "#93C5FD",
                "#FCA5A5",
                "#FDE047",
                "#A7F3D0",
                "#DDD6FE"
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 104;
      const n = p.cards.length;
      const cw = 48, ch = 48, gap = 16;
      const totalW = n * cw + (n - 1) * gap;
      const x0 = (W - totalW) / 2, y0 = (H - ch) / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        body += PT.drawNumberCard(x0 + i * (cw + gap), y0, cw, ch, p.cards[i], {
          rx: 5, fill: p.fills[i % p.fills.length], stroke: '#334155', strokeWidth: 1.6, fontSize: 22
        });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_082.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_082',
    img_ids: ['IMG_082'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "사탕 짝짓기 삽화 -> 표준 원형/블록 도형 SVG로 대체",
    defaultParams: {
          "total": 12,
          "groups": 3,
          "color": "#F59E0B"
    },
    variationParams: {
          "total": 10,
          "groups": 2,
          "color": "#0EA5E9"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 176;
      const perGroup = Math.round(p.total / p.groups);
      let body = '';
      // Top row tokens
      const topPad = 24;
      const topStep = (W - topPad * 2) / Math.max(1, p.total - 1);
      const topPts = [];
      for (let i = 0; i < p.total; i++) {
        const tx = topPad + i * topStep;
        topPts.push([tx, 30]);
        body += PT.drawGeoIcon(tx, 30, 8.5, 'circle', p.color);
      }
      // Bottom oval trays + tokens inside
      const traySpan = (W - 32) / p.groups;
      const trayRx = Math.min(50, traySpan * 0.44);
      const trayRy = 22;
      const trayY = 136;
      for (let g = 0; g < p.groups; g++) {
        const gx = 16 + traySpan * (g + 0.5);
        body += PT.ellipse(gx, trayY, trayRx, trayRy, { fill: '#F8FAFC', stroke: '#475569', width: 1.5 });
        const innerStep = (trayRx * 1.45) / Math.max(1, perGroup - 1);
        const startX = perGroup === 1 ? gx : gx - trayRx * 0.725;
        for (let k = 0; k < perGroup; k++) {
          const ix = startX + k * innerStep;
          const iy = trayY + (k % 2 === 0 ? -4 : 5);
          body += PT.drawGeoIcon(ix, iy, 7.5, 'circle', p.color);
        }
      }
      // Distribution arrows (round-robin from top to trays)
      for (let i = 0; i < p.total; i++) {
        const g = i % p.groups;
        const gx = 16 + traySpan * (g + 0.5);
        const k = Math.floor(i / p.groups);
        const txTarget = gx + (k - (perGroup - 1) / 2) * 14;
        body += PT.arrow(topPts[i][0], 42, txTarget, trayY - trayRy - 3, {
          stroke: '#64748B', width: 1.0, head: 4.5
        });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_083.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_083',
    img_ids: ['IMG_083'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "빵 배열 삽화 -> 표준 원형/격자 도형 SVG로 대체",
    defaultParams: {
          "rows": 3,
          "cols": 7,
          "color": "#D97706"
    },
    variationParams: {
          "rows": 4,
          "cols": 6,
          "color": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 160;
      const padX = 32, padY = 24;
      const stepX = (W - padX * 2) / Math.max(1, p.cols - 1);
      const stepY = (H - padY * 2) / Math.max(1, p.rows - 1);
      const r = Math.min(14, stepX * 0.36, stepY * 0.36);
      let body = '';
      for (let rr = 0; rr < p.rows; rr++) {
        for (let cc = 0; cc < p.cols; cc++) {
          const cx = padX + cc * stepX;
          const cy = padY + rr * stepY;
          body += PT.circle(cx, cy, r, { fill: p.color, stroke: '#1E293B', width: 1.2 });
          body += PT.line(cx - r * 0.45, cy - r * 0.45, cx + r * 0.45, cy + r * 0.45, { stroke: '#FEF3C7', width: 1.4 });
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_084.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_084',
    img_ids: ['IMG_084'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "컵 묶음 삽화 -> 표준 묶음 도형/아이콘 SVG로 대체",
    defaultParams: {
          "groups": 5,
          "perGroup": 4,
          "subCols": 2,
          "color": "#22C55E"
    },
    variationParams: {
          "groups": 4,
          "perGroup": 6,
          "subCols": 3,
          "color": "#0EA5E9"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 112;
      const padX = 14, gap = 10;
      const boxW = (W - padX * 2 - gap * (p.groups - 1)) / p.groups;
      const boxH = 74;
      const y0 = (H - boxH) / 2;
      const subRows = Math.ceil(p.perGroup / p.subCols);
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const bx = padX + g * (boxW + gap);
        body += PT.rect(bx, y0, boxW, boxH, { rx: 6, fill: '#FFFFFF', stroke: '#64748B', width: 1.4 });
        const sx = boxW / (p.subCols + 1);
        const sy = boxH / (subRows + 1);
        const rad = Math.min(9.5, sx * 0.38, sy * 0.36);
        for (let k = 0; k < p.perGroup; k++) {
          const sc = k % p.subCols, sr = Math.floor(k / p.subCols);
          body += PT.drawGeoIcon(bx + sx * (sc + 1), y0 + sy * (sr + 1), rad, 'block', p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_085.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_085',
    img_ids: ['IMG_085'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "접시·사과 묶음 삽화 -> 표준 원/묶음 도형 SVG로 대체",
    defaultParams: {
          "groups": 5,
          "perGroup": 3,
          "color": "#EF4444"
    },
    variationParams: {
          "groups": 4,
          "perGroup": 4,
          "color": "#10B981"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 112;
      const padX = 12, gap = 8;
      const slot = (W - padX * 2 - gap * (p.groups - 1)) / p.groups;
      const plateR = Math.min(34, slot * 0.48);
      const cy = H / 2;
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const cx = padX + g * (slot + gap) + slot / 2;
        body += PT.circle(cx, cy, plateR, { fill: '#FFFFFF', stroke: '#64748B', width: 1.5 });
        const rad = Math.min(8.5, plateR * 0.27);
        if (p.perGroup === 3) {
          const pts = [[cx - plateR * 0.34, cy - plateR * 0.24], [cx + plateR * 0.34, cy - plateR * 0.24], [cx, cy + plateR * 0.34]];
          for (const pt of pts) body += PT.drawGeoIcon(pt[0], pt[1], rad, 'circle', p.color);
        } else {
          for (let k = 0; k < p.perGroup; k++) {
            const a = (k * (360 / p.perGroup) - 45) * Math.PI / 180;
            body += PT.drawGeoIcon(cx + Math.cos(a) * plateR * 0.44, cy + Math.sin(a) * plateR * 0.44, rad, 'circle', p.color);
          }
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_086.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_086',
    img_ids: ['IMG_086'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "물고기 묶음 삽화 -> 표준 묶음 도형 SVG로 대체",
    defaultParams: {
          "groups": 3,
          "perGroup": 4,
          "subCols": 2,
          "color": "#F97316"
    },
    variationParams: {
          "groups": 4,
          "perGroup": 3,
          "subCols": 3,
          "color": "#0EA5E9"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 350, H = 124;
      const padX = 18, gap = 14;
      const boxW = (W - padX * 2 - gap * (p.groups - 1)) / p.groups;
      const boxH = 84;
      const y0 = (H - boxH) / 2;
      const subRows = Math.ceil(p.perGroup / p.subCols);
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const bx = padX + g * (boxW + gap);
        body += PT.rect(bx, y0, boxW, boxH, { rx: 10, fill: '#FFFFFF', stroke: '#64748B', width: 1.5 });
        const sx = boxW / (p.subCols + 1);
        const sy = boxH / (subRows + 1);
        const rad = Math.min(11, sx * 0.36, sy * 0.36);
        for (let k = 0; k < p.perGroup; k++) {
          const sc = k % p.subCols, sr = Math.floor(k / p.subCols);
          body += PT.drawGeoIcon(bx + sx * (sc + 1), y0 + sy * (sr + 1), rad, 'triangle', p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_087.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_087',
    img_ids: ['IMG_087'],
    unit: "3-1 3단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "groups": 6,
          "perGroup": 5,
          "color": "#3B82F6"
    },
    variationParams: {
          "groups": 5,
          "perGroup": 6,
          "color": "#10B981"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 158;
      const padX = 28, gap = 14;
      const boxW = Math.min(34, (W - padX * 2 - gap * (p.groups - 1)) / p.groups);
      const totalW = p.groups * boxW + (p.groups - 1) * gap;
      const x0 = (W - totalW) / 2;
      const boxH = 126, y0 = (H - boxH) / 2;
      const stepY = boxH / (p.perGroup + 0.6);
      const r = Math.min(9.5, boxW * 0.32, stepY * 0.38);
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const bx = x0 + g * (boxW + gap);
        body += PT.rect(bx, y0, boxW, boxH, { rx: 5, fill: '#F8FAFC', stroke: '#64748B', width: 1.4 });
        for (let k = 0; k < p.perGroup; k++) {
          const cy = y0 + stepY * (k + 0.8);
          body += PT.drawGeoIcon(bx + boxW / 2, cy, r, 'circle', p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_088.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_088',
    img_ids: ['IMG_088'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "접시·달걀 묶음 삽화 -> 표준 원/묶음 도형 SVG로 대체",
    defaultParams: {
          "groups": 6,
          "perGroup": 2,
          "cols": 3,
          "color": "#FACC15"
    },
    variationParams: {
          "groups": 4,
          "perGroup": 3,
          "cols": 2,
          "color": "#A855F7"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 350, H = 148;
      const rows = Math.ceil(p.groups / p.cols);
      const padX = 20, padY = 14;
      const cellW = (W - padX * 2) / p.cols;
      const cellH = (H - padY * 2) / rows;
      const rx = Math.min(46, cellW * 0.44);
      const ry = Math.min(24, cellH * 0.40);
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const c = g % p.cols, r = Math.floor(g / p.cols);
        const cx = padX + cellW * (c + 0.5);
        const cy = padY + cellH * (r + 0.5);
        body += PT.ellipse(cx, cy, rx, ry, { fill: '#FFFFFF', stroke: '#64748B', width: 1.5 });
        const step = (rx * 1.4) / p.perGroup;
        const startX = cx - step * (p.perGroup - 1) / 2;
        const rad = Math.min(11, step * 0.42, ry * 0.55);
        for (let k = 0; k < p.perGroup; k++) {
          body += PT.drawGeoIcon(startX + k * step, cy, rad, 'oval', p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_089.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_089',
    img_ids: ['IMG_089'],
    unit: "3-1 3단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "min": 0,
          "max": 25,
          "majorStep": 5,
          "jumpSize": 5,
          "jumps": 5
    },
    variationParams: {
          "min": 0,
          "max": 24,
          "majorStep": 4,
          "jumpSize": 4,
          "jumps": 6
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 108;
      const jumps = [];
      for (let i = 0; i < p.jumps; i++) {
        jumps.push([p.min + i * p.jumpSize, p.min + (i + 1) * p.jumpSize]);
      }
      const body = PT.drawNumberLine({
        x1: 24, x2: 336, y: 66,
        min: p.min, max: p.max, minorStep: 1, majorStep: p.majorStep,
        jumps, arcHeight: 34
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_090.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_090',
    img_ids: ['IMG_090'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 B",
    replacement_plan: "캐릭터 말풍선 대화(민수·수지) -> 캐릭터 제거 후 텍스트/대화형 UI로 변환",
    defaultParams: {
          "s1": "민수",
          "lines1": [
                "63÷9의 몫을 9×7을 이용하여",
                "구하는 게 어떤 방법이야?"
          ],
          "s2": "수지",
          "lines2": [
                "곱셈식 9×□=63이므로",
                "나눗셈 63÷9의 몫은 □이 돼."
          ]
    },
    variationParams: {
          "s1": "지호",
          "lines1": [
                "56÷8의 몫을 8×7을 이용하여",
                "구하는 게 어떤 방법이야?"
          ],
          "s2": "서연",
          "lines2": [
                "곱셈식 8×□=56이므로",
                "나눗셈 56÷8의 몫은 □이 돼."
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 166;
      let body = '';
      // Card 1 (left-aligned speaker badge + speech box)
      body += PT.rect(14, 14, 58, 28, { rx: 14, fill: '#DBEAFE', stroke: '#2563EB', width: 1.5 });
      body += PT.text(43, 28, p.s1, { size: 12.5, weight: 'bold', fill: '#1E40AF' });
      body += PT.rect(82, 12, 264, 60, { rx: 10, fill: '#F8FAFC', stroke: '#94A3B8', width: 1.4 });
      body += PT.text(96, 32, p.lines1[0], { size: 12.5, anchor: 'start', fill: '#111827' });
      body += PT.text(96, 54, p.lines1[1], { size: 12.5, anchor: 'start', fill: '#111827' });

      // Card 2 (right-aligned speaker badge + speech box)
      body += PT.rect(14, 92, 264, 60, { rx: 10, fill: '#FEFCE8', stroke: '#CA8A04', width: 1.4 });
      body += PT.text(28, 112, p.lines2[0], { size: 12.5, anchor: 'start', fill: '#111827' });
      body += PT.text(28, 134, p.lines2[1], { size: 12.5, anchor: 'start', fill: '#111827' });
      body += PT.rect(288, 94, 58, 28, { rx: 14, fill: '#FEF08A', stroke: '#CA8A04', width: 1.5 });
      body += PT.text(317, 108, p.s2, { size: 12.5, weight: 'bold', fill: '#854D0E' });

      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_091.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_091',
    img_ids: ['IMG_091'],
    unit: "3-1 3단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "cards": [
                45,
                5,
                18,
                9
          ],
          "fills": [
                "#FBCFE8",
                "#BAE6FD",
                "#FEF08A",
                "#BBF7D0"
          ],
          "strokes": [
                "#EC4899",
                "#0284C7",
                "#EAB308",
                "#16A34A"
          ]
    },
    variationParams: {
          "cards": [
                36,
                4,
                24,
                6
          ],
          "fills": [
                "#E0E7FF",
                "#FED7AA",
                "#CCFBF1",
                "#FCE7F3"
          ],
          "strokes": [
                "#4F46E5",
                "#EA580C",
                "#0D9488",
                "#DB2777"
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 104;
      const n = p.cards.length;
      const cw = 58, ch = 58, gap = 18;
      const totalW = n * cw + (n - 1) * gap;
      const x0 = (W - totalW) / 2, y0 = (H - ch) / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        body += PT.drawNumberCard(x0 + i * (cw + gap), y0, cw, ch, p.cards[i], {
          rx: 5, fill: p.fills[i % p.fills.length], stroke: p.strokes[i % p.strokes.length],
          strokeWidth: 2.2, fontSize: 24
        });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_092.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_092',
    img_ids: ['IMG_092'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "포도·접시 삽화 -> 표준 도형/묶음 SVG로 대체",
    defaultParams: {
          "total": 6,
          "plates": 3,
          "color": "#8B5CF6"
    },
    variationParams: {
          "total": 8,
          "plates": 4,
          "color": "#EC4899"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 350, H = 144;
      let body = '';
      const padX = 34;
      const step = (W - padX * 2) / Math.max(1, p.total - 1);
      const r = Math.min(14, step * 0.36);
      for (let i = 0; i < p.total; i++) {
        body += PT.drawGeoIcon(padX + i * step, 38, r, 'cluster', p.color);
      }
      const pSpan = (W - 44) / p.plates;
      const rx = Math.min(40, pSpan * 0.40);
      for (let i = 0; i < p.plates; i++) {
        const cx = 22 + pSpan * (i + 0.5);
        body += PT.ellipse(cx, 108, rx, 18, { fill: '#F8FAFC', stroke: '#64748B', width: 1.8 });
        body += PT.ellipse(cx, 108, rx * 0.72, 11, { fill: 'none', stroke: '#CBD5E1', width: 1.0 });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_093.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_093',
    img_ids: ['IMG_093'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "잠자리 배열 삽화 -> 표준 기하 도형 배열 SVG로 대체",
    defaultParams: {
          "rows": 3,
          "cols": 5,
          "color": "#0EA5E9"
    },
    variationParams: {
          "rows": 4,
          "cols": 5,
          "color": "#14B8A6"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 156;
      const padX = 40, padY = 24;
      const stepX = (W - padX * 2) / Math.max(1, p.cols - 1);
      const stepY = (H - padY * 2) / Math.max(1, p.rows - 1);
      const r = Math.min(14, stepX * 0.34, stepY * 0.36);
      let body = '';
      for (let rr = 0; rr < p.rows; rr++) {
        for (let cc = 0; cc < p.cols; cc++) {
          body += PT.drawGeoIcon(padX + cc * stepX, padY + rr * stepY, r, 'star', p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_094.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_094',
    img_ids: ['IMG_094'],
    unit: "3-1 3단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "아이스바 묶음 삽화 -> 표준 막대/묶음 도형 SVG로 대체",
    defaultParams: {
          "groups": 4,
          "perGroup": 6,
          "cols": 2,
          "color": "#38BDF8"
    },
    variationParams: {
          "groups": 3,
          "perGroup": 5,
          "cols": 3,
          "color": "#34D399"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 350, H = 152;
      const rows = Math.ceil(p.groups / p.cols);
      const padX = 18, padY = 14, gapX = 14, gapY = 14;
      const boxW = (W - padX * 2 - gapX * (p.cols - 1)) / p.cols;
      const boxH = (H - padY * 2 - gapY * (rows - 1)) / rows;
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const c = g % p.cols, r = Math.floor(g / p.cols);
        const bx = padX + c * (boxW + gapX);
        const by = padY + r * (boxH + gapY);
        body += PT.rect(bx, by, boxW, boxH, { rx: 8, fill: '#FFFFFF', stroke: '#64748B', width: 1.5 });
        const step = boxW / (p.perGroup + 0.8);
        const rad = Math.min(10, step * 0.40, boxH * 0.28);
        for (let k = 0; k < p.perGroup; k++) {
          body += PT.drawGeoIcon(bx + step * (k + 0.9), by + boxH / 2 - 2, rad, 'bar', p.color);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_095.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_095',
    img_ids: ['IMG_095'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "groups": 5,
          "tens": 3,
          "ones": 0
    },
    variationParams: {
          "groups": 4,
          "tens": 4,
          "ones": 0
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const rodW = 9, rodH = 82, gap = 6, gGap = 10, padX = 8, padY = 10;
      const sample = PT.drawBase10Group(0, 0, p.tens, p.ones, { rodW, rodH, gap, padX, padY });
      const W = Math.max(300, p.groups * sample.width + (p.groups - 1) * gGap + 24);
      const H = sample.height + 24;
      const totalW = p.groups * sample.width + (p.groups - 1) * gGap;
      const x0 = (W - totalW) / 2, y0 = (H - sample.height) / 2;
      let body = '';
      for (let i = 0; i < p.groups; i++) {
        body += PT.drawBase10Group(x0 + i * (sample.width + gGap), y0, p.tens, p.ones, { rodW, rodH, gap, padX, padY }).svg;
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_096.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_096',
    img_ids: ['IMG_096'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "groups": 2,
          "tens": 4,
          "ones": 3
    },
    variationParams: {
          "groups": 3,
          "tens": 2,
          "ones": 4
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const rodW = 10, rodH = 88, gap = 7, gGap = 16, padX = 10, padY = 12;
      const sample = PT.drawBase10Group(0, 0, p.tens, p.ones, { rodW, rodH, gap, padX, padY, onesAlign: 'bottom' });
      const W = Math.max(320, p.groups * sample.width + (p.groups - 1) * gGap + 28);
      const H = sample.height + 24;
      const totalW = p.groups * sample.width + (p.groups - 1) * gGap;
      const x0 = (W - totalW) / 2, y0 = (H - sample.height) / 2;
      let body = '';
      for (let i = 0; i < p.groups; i++) {
        body += PT.drawBase10Group(x0 + i * (sample.width + gGap), y0, p.tens, p.ones, {
          rodW, rodH, gap, padX, padY, onesAlign: 'bottom'
        }).svg;
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_097.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_097',
    img_ids: ['IMG_097'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "min": 0,
          "max": 40,
          "majorStep": 10,
          "jumpSize": 12,
          "jumps": 3
    },
    variationParams: {
          "min": 0,
          "max": 50,
          "majorStep": 10,
          "jumpSize": 14,
          "jumps": 3
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 380, H = 108;
      const jumps = [];
      for (let i = 0; i < p.jumps; i++) {
        jumps.push([p.min + i * p.jumpSize, p.min + (i + 1) * p.jumpSize]);
      }
      const body = PT.drawNumberLine({
        x1: 24, x2: 356, y: 66,
        min: p.min, max: p.max, minorStep: 1, majorStep: p.majorStep,
        jumps, arcHeight: 36
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_098.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_098',
    img_ids: ['IMG_098'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "cards": [
                8,
                3,
                6
          ],
          "strokes": [
                "#EC4899",
                "#3B82F6",
                "#22C55E"
          ]
    },
    variationParams: {
          "cards": [
                7,
                4,
                9
          ],
          "strokes": [
                "#F97316",
                "#8B5CF6",
                "#0D9488"
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 300, H = 104;
      const n = p.cards.length;
      const cw = 64, ch = 68, gap = 22;
      const totalW = n * cw + (n - 1) * gap;
      const x0 = (W - totalW) / 2, y0 = (H - ch) / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        body += PT.drawNumberCard(x0 + i * (cw + gap), y0, cw, ch, p.cards[i], {
          rx: 6, fill: '#FFFFFF', stroke: p.strokes[i % p.strokes.length], strokeWidth: 2.6, fontSize: 30
        });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_099.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_099',
    img_ids: ['IMG_099'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "borderColor": "#4ADE80",
          "label": ""
    },
    variationParams: {
          "borderColor": "#3B82F6",
          "label": ""
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 120, H = 120;
      const body = PT.drawNumberCard(14, 14, 92, 92, p.label, {
        rx: 8, fill: '#FFFFFF', stroke: p.borderColor, strokeWidth: 4.0, fontSize: 34
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_100.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_100',
    img_ids: ['IMG_100'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "groups": 4,
          "cols": 2,
          "tens": 2,
          "ones": 1
    },
    variationParams: {
          "groups": 4,
          "cols": 2,
          "tens": 3,
          "ones": 2
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const rodW = 10, rodH = 74, gap = 6, padX = 10, padY = 10;
      const gGapX = 18, gGapY = 14;
      const sample = PT.drawBase10Group(0, 0, p.tens, p.ones, { rodW, rodH, gap, padX, padY, onesAlign: 'bottom', frameFill: '#F0F9FF', frameStroke: '#BAE6FD' });
      const rows = Math.ceil(p.groups / p.cols);
      const W = Math.max(240, p.cols * sample.width + (p.cols - 1) * gGapX + 28);
      const H = rows * sample.height + (rows - 1) * gGapY + 24;
      const totalW = p.cols * sample.width + (p.cols - 1) * gGapX;
      const x0 = (W - totalW) / 2, y0 = 12;
      let body = '';
      for (let i = 0; i < p.groups; i++) {
        const c = i % p.cols, r = Math.floor(i / p.cols);
        body += PT.drawBase10Group(x0 + c * (sample.width + gGapX), y0 + r * (sample.height + gGapY), p.tens, p.ones, {
          rodW, rodH, gap, padX, padY, onesAlign: 'bottom', frameFill: '#F0F9FF', frameStroke: '#BAE6FD'
        }).svg;
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_101.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_101',
    img_ids: ['IMG_101'],
    unit: "3-1 4단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "구슬 주머니 삽화 -> 표준 묶음 상자+원 도형 SVG로 대체",
    defaultParams: {
          "groups": 3,
          "perGroup": 12,
          "subCols": 4
    },
    variationParams: {
          "groups": 4,
          "perGroup": 10,
          "subCols": 5
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 136;
      const padX = 14, gap = 12;
      const boxW = (W - padX * 2 - gap * (p.groups - 1)) / p.groups;
      const boxH = 92;
      const y0 = (H - boxH) / 2;
      const subRows = Math.ceil(p.perGroup / p.subCols);
      const palette = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const bx = padX + g * (boxW + gap);
        body += PT.rect(bx, y0, boxW, boxH, { rx: 10, fill: '#F0F9FF', stroke: '#38BDF8', width: 1.6 });
        const sx = boxW / (p.subCols + 1);
        const sy = boxH / (subRows + 1);
        const r = Math.min(7.5, sx * 0.38, sy * 0.36);
        for (let k = 0; k < p.perGroup; k++) {
          const sc = k % p.subCols, sr = Math.floor(k / p.subCols);
          body += PT.drawGeoIcon(bx + sx * (sc + 1), y0 + sy * (sr + 1), r, 'circle', palette[(k + g) % palette.length]);
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_102.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_102',
    img_ids: ['IMG_102'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "side": 32,
          "unit": "cm",
          "fill": "#D9F99D",
          "stroke": "#111827"
    },
    variationParams: {
          "side": 24,
          "unit": "cm",
          "fill": "#BAE6FD",
          "stroke": "#1E3A8A"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 200, H = 190;
      const s = 122;
      const x0 = (W - s) / 2, y0 = 18;
      let body = PT.rect(x0, y0, s, s, { fill: p.fill, stroke: p.stroke, width: 1.8 });
      body += PT.dashedArc(x0, y0 + s + 3, x0 + s, y0 + s + 3, 32, `${p.side} ${p.unit}`, {
        stroke: '#334155', size: 17, labelDy: 3
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_103.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_103',
    img_ids: ['IMG_103'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "groups": 2,
          "tens": 4,
          "ones": 0
    },
    variationParams: {
          "groups": 3,
          "tens": 3,
          "ones": 0
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const rodW = 11, rodH = 90, gap = 8, gGap = 20, padX = 12, padY = 12;
      const sample = PT.drawBase10Group(0, 0, p.tens, p.ones, { rodW, rodH, gap, padX, padY });
      const W = Math.max(300, p.groups * sample.width + (p.groups - 1) * gGap + 28);
      const H = sample.height + 24;
      const totalW = p.groups * sample.width + (p.groups - 1) * gGap;
      const x0 = (W - totalW) / 2, y0 = (H - sample.height) / 2;
      let body = '';
      for (let i = 0; i < p.groups; i++) {
        body += PT.drawBase10Group(x0 + i * (sample.width + gGap), y0, p.tens, p.ones, { rodW, rodH, gap, padX, padY }).svg;
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_104.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_104',
    img_ids: ['IMG_104'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "exprs": [
                "25 × 3",
                "14 × 6",
                "15 × 5"
          ]
    },
    variationParams: {
          "exprs": [
                "18 × 4",
                "24 × 3",
                "16 × 5"
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 350, H = 124;
      const n = p.exprs.length;
      const r = 44, gap = 22;
      const totalW = n * (r * 2) + (n - 1) * gap;
      const x0 = (W - totalW) / 2 + r, cy = H / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        const cx = x0 + i * (r * 2 + gap);
        body += PT.circle(cx, cy, r, { fill: '#FFFFFF', stroke: '#1E293B', width: 1.6 });
        body += PT.text(cx, cy, p.exprs[i], { size: 15.5, weight: 'bold', fill: '#111827' });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_105.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_105',
    img_ids: ['IMG_105'],
    unit: "3-1 4단원",
    classification: "UNIQUE",
    strategy: "전략 B",
    replacement_plan: "캐릭터+수식판(민호·지희) -> 캐릭터 제거 후 이름+수식 텍스트화",
    defaultParams: {
          "items": [
                {
                      "name": "민호",
                      "expr": "47 × 5"
                },
                {
                      "name": "지희",
                      "expr": "53 × 4"
                }
          ]
    },
    variationParams: {
          "items": [
                {
                      "name": "도윤",
                      "expr": "38 × 6"
                },
                {
                      "name": "하은",
                      "expr": "45 × 5"
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 126;
      const n = p.items.length;
      const cardW = 132, cardH = 88, gap = 28;
      const totalW = n * cardW + (n - 1) * gap;
      const x0 = (W - totalW) / 2, y0 = (H - cardH) / 2;
      const colors = ['#DBEAFE', '#FCE7F3'];
      const strokes = ['#2563EB', '#DB2777'];
      let body = '';
      for (let i = 0; i < n; i++) {
        const cx = x0 + i * (cardW + gap);
        const it = p.items[i];
        body += PT.rect(cx, y0, cardW, cardH, { rx: 10, fill: '#FFFFFF', stroke: strokes[i % 2], width: 1.8 });
        body += PT.rect(cx, y0, cardW, 30, { rx: 8, fill: colors[i % 2], stroke: strokes[i % 2], width: 1.4 });
        body += PT.text(cx + cardW / 2, y0 + 15, it.name, { size: 13.5, weight: 'bold', fill: '#1E293B' });
        body += PT.text(cx + cardW / 2, y0 + 59, it.expr, { size: 19, weight: 'bold', fill: '#111827' });
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_106.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_106',
    img_ids: ['IMG_106'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "input": "29",
          "op": "×3",
          "output": ""
    },
    variationParams: {
          "input": "34",
          "op": "×4",
          "output": ""
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 96;
      const cy = H / 2;
      let body = '';
      body += PT.rect(22, cy - 20, 68, 40, { rx: 4, fill: '#FFFFFF', stroke: '#334155', width: 1.6 });
      body += PT.text(56, cy, p.input, { size: 17, weight: 'bold' });
      body += PT.arrow(98, cy, 126, cy, { stroke: '#334155', width: 1.6, head: 6 });
      body += PT.rect(134, cy - 26, 72, 52, { rx: 6, fill: '#F8FAFC', stroke: '#334155', width: 1.6 });
      body += PT.text(170, cy, p.op, { size: 18, weight: 'bold' });
      body += PT.arrow(214, cy, 242, cy, { stroke: '#334155', width: 1.6, head: 6 });
      body += PT.rect(250, cy - 20, 68, 40, { rx: 4, fill: '#FFFFFF', stroke: '#334155', width: 1.6 });
      if (p.output) body += PT.text(284, cy, p.output, { size: 17, weight: 'bold' });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_107.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_107',
    img_ids: ['IMG_107'],
    unit: "3-1 4단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "10개씩 묶인 막대 삽화 -> 표준 수모형/십진 막대 SVG로 대체",
    defaultParams: {
          "groups": 4,
          "bundlesPerGroup": 2,
          "label": "10",
          "barColor": "#EF4444"
    },
    variationParams: {
          "groups": 3,
          "bundlesPerGroup": 3,
          "label": "10",
          "barColor": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 132;
      const padX = 12, gap = 10;
      const boxW = (W - padX * 2 - gap * (p.groups - 1)) / p.groups;
      const boxH = 98, y0 = (H - boxH) / 2;
      let body = '';
      for (let g = 0; g < p.groups; g++) {
        const bx = padX + g * (boxW + gap);
        body += PT.rect(bx, y0, boxW, boxH, { rx: 6, fill: '#FFFFFF', stroke: '#16A34A', width: 1.6 });
        const bGap = 8;
        const bw = Math.min(24, (boxW - 16 - bGap * (p.bundlesPerGroup - 1)) / p.bundlesPerGroup);
        const totalBW = p.bundlesPerGroup * bw + (p.bundlesPerGroup - 1) * bGap;
        const sx = bx + (boxW - totalBW) / 2;
        for (let k = 0; k < p.bundlesPerGroup; k++) {
          const x = sx + k * (bw + bGap);
          body += PT.rect(x, y0 + 10, bw, boxH - 20, { rx: 4, fill: p.barColor, stroke: '#1E293B', width: 1.2 });
          // Clean center band with '10'
          body += PT.rect(x - 1, y0 + boxH / 2 - 11, bw + 2, 22, { rx: 2, fill: '#FEF08A', stroke: '#CA8A04', width: 1.1 });
          body += PT.text(x + bw / 2, y0 + boxH / 2, p.label, { size: 11.5, weight: 'bold', fill: '#111827' });
        }
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_108.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_108',
    img_ids: ['IMG_108'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "groups": 3,
          "tens": 2,
          "ones": 3
    },
    variationParams: {
          "groups": 4,
          "tens": 2,
          "ones": 2
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const rodW = 10, rodH = 84, gap = 6, gGap = 12, padX = 10, padY = 10;
      const sample = PT.drawBase10Group(0, 0, p.tens, p.ones, {
        rodW, rodH, gap, padX, padY, frameFill: '#E0F2FE', frameStroke: '#7DD3FC'
      });
      const W = Math.max(320, p.groups * sample.width + (p.groups - 1) * gGap + 24);
      const H = sample.height + 24;
      const totalW = p.groups * sample.width + (p.groups - 1) * gGap;
      const x0 = (W - totalW) / 2, y0 = (H - sample.height) / 2;
      let body = '';
      for (let i = 0; i < p.groups; i++) {
        body += PT.drawBase10Group(x0 + i * (sample.width + gGap), y0, p.tens, p.ones, {
          rodW, rodH, gap, padX, padY, frameFill: '#E0F2FE', frameStroke: '#7DD3FC'
        }).svg;
      }
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_109.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_109',
    img_ids: ['IMG_109'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "input": "39",
          "op": "×2",
          "output": ""
    },
    variationParams: {
          "input": "46",
          "op": "×3",
          "output": ""
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 104;
      const cy = H / 2;
      let body = '';
      body += PT.rect(18, cy - 20, 68, 40, { rx: 3, fill: '#FFFFFF', stroke: '#334155', width: 1.6 });
      body += PT.text(52, cy, p.input, { size: 18, weight: 'bold' });
      body += PT.arrow(94, cy, 120, cy, { stroke: '#334155', width: 1.6, head: 6 });
      // Funnel machine polygon
      const mx1 = 136, mx2 = 224, my1 = cy - 28, my2 = cy + 28;
      body += PT.rect(mx1, my1, mx2 - mx1, my2 - my1, { rx: 2, fill: '#F8FAFC', stroke: '#334155', width: 1.6 });
      // Left & right funnel flanges
      body += PT.line(mx1 - 10, cy - 16, mx1, cy - 8, { stroke: '#334155', width: 1.5 });
      body += PT.line(mx1 - 10, cy + 16, mx1, cy + 8, { stroke: '#334155', width: 1.5 });
      body += PT.line(mx2, cy - 8, mx2 + 10, cy - 16, { stroke: '#334155', width: 1.5 });
      body += PT.line(mx2, cy + 8, mx2 + 10, cy + 16, { stroke: '#334155', width: 1.5 });
      body += PT.text((mx1 + mx2) / 2, cy, p.op, { size: 19, weight: 'bold' });
      body += PT.arrow(240, cy, 266, cy, { stroke: '#334155', width: 1.6, head: 6 });
      body += PT.rect(274, cy - 20, 68, 40, { rx: 3, fill: '#FFFFFF', stroke: '#334155', width: 1.6 });
      if (p.output) body += PT.text(308, cy, p.output, { size: 18, weight: 'bold' });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_110.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_110',
    img_ids: ['IMG_110'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "value": 2,
          "borderColor": "#16A34A"
    },
    variationParams: {
          "value": 4,
          "borderColor": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 96, H = 120;
      const body = PT.drawNumberCard(12, 10, 72, 100, p.value, {
        rx: 8, fill: '#FFFFFF', stroke: p.borderColor, strokeWidth: 3.4, fontSize: 44
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_111.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_111',
    img_ids: ['IMG_111'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "value": 9,
          "borderColor": "#16A34A"
    },
    variationParams: {
          "value": 8,
          "borderColor": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 96, H = 120;
      const body = PT.drawNumberCard(12, 10, 72, 100, p.value, {
        rx: 8, fill: '#FFFFFF', stroke: p.borderColor, strokeWidth: 3.4, fontSize: 44
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_112.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_112',
    img_ids: ['IMG_112'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "value": 3,
          "borderColor": "#16A34A"
    },
    variationParams: {
          "value": 6,
          "borderColor": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 96, H = 120;
      const body = PT.drawNumberCard(12, 10, 72, 100, p.value, {
        rx: 8, fill: '#FFFFFF', stroke: p.borderColor, strokeWidth: 3.4, fontSize: 44
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_113.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_113',
    img_ids: ['IMG_113'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "value": 7,
          "borderColor": "#16A34A"
    },
    variationParams: {
          "value": 5,
          "borderColor": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 96, H = 120;
      const body = PT.drawNumberCard(12, 10, 72, 100, p.value, {
        rx: 8, fill: '#FFFFFF', stroke: p.borderColor, strokeWidth: 3.4, fontSize: 44
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_114.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_114',
    img_ids: ['IMG_114'],
    unit: "3-1 4단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "value": 5,
          "borderColor": "#16A34A"
    },
    variationParams: {
          "value": 1,
          "borderColor": "#2563EB"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 96, H = 120;
      const body = PT.drawNumberCard(12, 10, 72, 100, p.value, {
        rx: 8, fill: '#FFFFFF', stroke: p.borderColor, strokeWidth: 3.4, fontSize: 44
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_115.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_115',
    img_ids: ['IMG_115'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "start": 7,
          "end": 8,
          "unit": "km",
          "divs": 10,
          "arrowTick": 5
    },
    variationParams: {
          "start": 3,
          "end": 4,
          "unit": "km",
          "divs": 10,
          "arrowTick": 7
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 104;
      const body = PT.drawNumberLine({
        x1: 36, x2: 324, y: 52,
        min: 0, max: p.divs, minorStep: 1, majorStep: p.divs,
        labels: [
          { v: 0, text: `${p.start} ${p.unit}` },
          { v: p.divs, text: `${p.end} ${p.unit}` }
        ],
        pointers: [{ v: p.arrowTick, dir: 'both' }]
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_116.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_116',
    img_ids: ['IMG_116'],
    unit: "3-1 5단원",
    classification: "UNIQUE",
    strategy: "전략 C",
    replacement_plan: "약도/노선도(집-학교-은행-체육관-교회) -> 표준 SVG 노선도 도식으로 재설계",
    defaultParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "집"
                },
                {
                      "pos": 1,
                      "label": "학교"
                },
                {
                      "pos": 2,
                      "label": "은행"
                },
                {
                      "pos": 4,
                      "label": "체육관"
                },
                {
                      "pos": 6,
                      "label": "교회"
                }
          ],
          "arcs": [
                {
                      "from": 0,
                      "to": 2,
                      "label": "약 500 m",
                      "above": false
                }
          ]
    },
    variationParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "출발"
                },
                {
                      "pos": 1,
                      "label": "공원"
                },
                {
                      "pos": 2,
                      "label": "도서관"
                },
                {
                      "pos": 4,
                      "label": "역"
                },
                {
                      "pos": 6,
                      "label": "광장"
                }
          ],
          "arcs": [
                {
                      "from": 0,
                      "to": 2,
                      "label": "약 400 m",
                      "above": false
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 380, H = 118;
      const body = PT.drawRouteMap({
        x1: 30, x2: 350, y: 54,
        stops: p.stops,
        arcs: p.arcs
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_117.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_117',
    img_ids: ['IMG_117'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "left": {
                "h": 7,
                "m": 50,
                "s": 12
          },
          "right": null,
          "deltaLabel": "21초 후"
    },
    variationParams: {
          "left": {
                "h": 3,
                "m": 20,
                "s": 15
          },
          "right": null,
          "deltaLabel": "35초 후"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 156;
      let body = '';
      body += PT.drawAnalogClock(78, 78, 66, p.left, { theme: 'yellow' });
      body += PT.text(180, 62, p.deltaLabel, { size: 13.5, weight: 'bold', fill: '#111827' });
      body += PT.arrow(156, 82, 204, 82, { stroke: '#111827', width: 2.0, head: 7 });
      body += PT.drawAnalogClock(282, 78, 66, p.right, { theme: 'yellow' });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_118.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_118',
    img_ids: ['IMG_118'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 2,
          "m": 3,
          "s": 45,
          "theme": "blue"
    },
    variationParams: {
          "h": 4,
          "m": 12,
          "s": 20,
          "theme": "blue"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_119.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_119',
    img_ids: ['IMG_119'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 2,
          "m": 15,
          "s": 50,
          "theme": "blue"
    },
    variationParams: {
          "h": 4,
          "m": 28,
          "s": 35,
          "theme": "blue"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_120.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_120',
    img_ids: ['IMG_120'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "start": 6,
          "end": 7,
          "unit": "cm",
          "divs": 10,
          "arrowTick": 4
    },
    variationParams: {
          "start": 4,
          "end": 5,
          "unit": "cm",
          "divs": 10,
          "arrowTick": 7
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 98;
      const body = PT.drawNumberLine({
        x1: 36, x2: 324, y: 42,
        min: 0, max: p.divs, minorStep: 1, majorStep: p.divs,
        labels: [
          { v: 0, text: `${p.start} ${p.unit}` },
          { v: p.divs, text: `${p.end} ${p.unit}` }
        ],
        pointers: [{ v: p.arrowTick, dir: 'up' }]
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_121.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_121',
    img_ids: ['IMG_121'],
    unit: "3-1 5단원",
    classification: "UNIQUE",
    strategy: "전략 C",
    replacement_plan: "약도/노선도(집-병원-우체국-소방서) -> 표준 SVG 노선도 도식으로 재설계",
    defaultParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "집"
                },
                {
                      "pos": 1,
                      "label": "병원"
                },
                {
                      "pos": 2,
                      "label": "우체국"
                },
                {
                      "pos": 3,
                      "label": "소방서"
                }
          ],
          "arcs": [
                {
                      "from": 1,
                      "to": 2,
                      "label": "약 1 km",
                      "above": false
                }
          ]
    },
    variationParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "집"
                },
                {
                      "pos": 1,
                      "label": "시장"
                },
                {
                      "pos": 2,
                      "label": "도서관"
                },
                {
                      "pos": 3,
                      "label": "박물관"
                }
          ],
          "arcs": [
                {
                      "from": 1,
                      "to": 2,
                      "label": "약 2 km",
                      "above": false
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 380, H = 118;
      const body = PT.drawRouteMap({
        x1: 34, x2: 346, y: 54,
        stops: p.stops,
        arcs: p.arcs
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_122.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_122',
    img_ids: ['IMG_122'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 9,
          "m": 15,
          "s": 30,
          "theme": "yellow"
    },
    variationParams: {
          "h": 5,
          "m": 25,
          "s": 40,
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_123.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_123',
    img_ids: ['IMG_123'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "rulerMax": 6,
          "startMm": 0,
          "endMm": 52,
          "objectType": "bar",
          "barColor": "#C28550"
    },
    variationParams: {
          "rulerMax": 6,
          "startMm": 0,
          "endMm": 38,
          "objectType": "bar",
          "barColor": "#60A5FA"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 120;
      const body = PT.drawRulerAndBar({
        rulerMax: p.rulerMax, startMm: p.startMm, endMm: p.endMm,
        objectType: p.objectType, barColor: p.barColor,
        x0: 18, pxPerCm: 46, rulerY: 66, rulerH: 38, barY: 32, barH: 22
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_124.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_124',
    img_ids: ['IMG_124'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "leftNum": "5",
          "leftUnit": "kM",
          "rightNum": "5",
          "rightUnit": "km"
    },
    variationParams: {
          "leftNum": "3",
          "leftUnit": "cM",
          "rightNum": "3",
          "rightUnit": "cm"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 96;
      function drawSample(ox, numStr, unitStr) {
        let s = '';
        const yTop = 28, yMid = 48, yBase = 68;
        s += PT.line(ox, yTop, ox + 112, yTop, { stroke: '#94A3B8', width: 1.0, dash: '3,3' });
        s += PT.line(ox, yMid, ox + 112, yMid, { stroke: '#CBD5E1', width: 0.9, dash: '2,2' });
        s += PT.line(ox, yBase, ox + 112, yBase, { stroke: '#94A3B8', width: 1.0, dash: '3,3' });
        s += PT.text(ox + 22, 52, numStr, { size: 34, weight: 'bold', font: "'Noto Serif CJK KR', Georgia, serif" });
        s += PT.text(ox + 74, 52, unitStr, { size: 32, weight: 'bold', font: "'Noto Serif CJK KR', Georgia, serif" });
        return s;
      }
      let body = drawSample(26, p.leftNum, p.leftUnit) + drawSample(196, p.rightNum, p.rightUnit);
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_125.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_125',
    img_ids: ['IMG_125'],
    unit: "3-1 5단원",
    classification: "UNIQUE",
    strategy: "전략 C",
    replacement_plan: "약도/노선도(학교-은행) -> 표준 SVG 노선도 도식으로 재설계",
    defaultParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "학교"
                },
                {
                      "pos": 2,
                      "label": "은행"
                }
          ],
          "midTicks": [
                1
          ],
          "arcs": [
                {
                      "from": 1,
                      "to": 2,
                      "label": "약 250 m",
                      "above": false
                }
          ]
    },
    variationParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "공원"
                },
                {
                      "pos": 2,
                      "label": "도서관"
                }
          ],
          "midTicks": [
                1
          ],
          "arcs": [
                {
                      "from": 1,
                      "to": 2,
                      "label": "약 350 m",
                      "above": false
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 114;
      const body = PT.drawRouteMap({
        x1: 44, x2: 316, y: 52,
        stops: p.stops,
        midTicks: p.midTicks,
        arcs: p.arcs
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_126.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_126',
    img_ids: ['IMG_126'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 4,
          "m": 57,
          "s": 35,
          "theme": "blue"
    },
    variationParams: {
          "h": 7,
          "m": 48,
          "s": 15,
          "theme": "blue"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_127.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_127',
    img_ids: ['IMG_127'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "left": {
                "h": 3,
                "m": 0,
                "s": 30
          },
          "right": {
                "h": 4,
                "m": 5,
                "s": 15
          },
          "theme": "yellow"
    },
    variationParams: {
          "left": {
                "h": 1,
                "m": 10,
                "s": 20
          },
          "right": {
                "h": 2,
                "m": 25,
                "s": 45
          },
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 156;
      let body = '';
      body += PT.drawAnalogClock(84, 78, 66, p.left, { theme: p.theme, secColor: '#DC2626' });
      body += PT.drawAnalogClock(256, 78, 66, p.right, { theme: p.theme, secColor: '#DC2626' });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_128.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_128',
    img_ids: ['IMG_128'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "left": {
                "h": 3,
                "m": 0,
                "s": 30
          },
          "right": {
                "h": 4,
                "m": 5,
                "s": 15
          },
          "theme": "yellow"
    },
    variationParams: {
          "left": {
                "h": 5,
                "m": 15,
                "s": 10
          },
          "right": {
                "h": 6,
                "m": 40,
                "s": 50
          },
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 156;
      let body = '';
      body += PT.drawAnalogClock(86, 78, 64, p.left, { theme: p.theme, secColor: '#DC2626' });
      body += PT.drawAnalogClock(274, 78, 64, p.right, { theme: p.theme, secColor: '#DC2626' });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_129.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_129',
    img_ids: ['IMG_129'],
    unit: "3-1 5단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "캐릭터 지우개+자 -> 표준 직사각형 막대+눈금자 SVG로 대체",
    defaultParams: {
          "rulerMax": 6,
          "startMm": 0,
          "endMm": 43,
          "objectType": "eraser",
          "barColor": "#FBBF24"
    },
    variationParams: {
          "rulerMax": 6,
          "startMm": 10,
          "endMm": 53,
          "objectType": "eraser",
          "barColor": "#34D399"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 340, H = 124;
      const body = PT.drawRulerAndBar({
        rulerMax: p.rulerMax, startMm: p.startMm, endMm: p.endMm,
        objectType: p.objectType, barColor: p.barColor,
        x0: 18, pxPerCm: 46, rulerY: 68, rulerH: 38, barY: 28, barH: 28
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_130.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_130',
    img_ids: ['IMG_130'],
    unit: "3-1 5단원",
    classification: "UNIQUE",
    strategy: "전략 C",
    replacement_plan: "약도/노선도(집-놀이터-약국) -> 표준 SVG 노선도 도식으로 재설계",
    defaultParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "집"
                },
                {
                      "pos": 63,
                      "label": "놀이터"
                },
                {
                      "pos": 100,
                      "label": "약국"
                }
          ],
          "arcs": [
                {
                      "from": 0,
                      "to": 63,
                      "label": "630 m",
                      "above": true
                },
                {
                      "from": 63,
                      "to": 100,
                      "label": "370 m",
                      "above": true
                }
          ]
    },
    variationParams: {
          "stops": [
                {
                      "pos": 0,
                      "label": "학교"
                },
                {
                      "pos": 45,
                      "label": "공원"
                },
                {
                      "pos": 100,
                      "label": "도서관"
                }
          ],
          "arcs": [
                {
                      "from": 0,
                      "to": 45,
                      "label": "450 m",
                      "above": true
                },
                {
                      "from": 45,
                      "to": 100,
                      "label": "550 m",
                      "above": true
                }
          ]
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 380, H = 122;
      const body = PT.drawRouteMap({
        x1: 34, x2: 346, y: 74,
        stops: p.stops,
        arcs: p.arcs,
        labelBelow: true
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_131.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_131',
    img_ids: ['IMG_131'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "start": 2,
          "end": 3,
          "unit": "km",
          "divs": 10,
          "arrowTick": 8,
          "arrowLabel": "㉠"
    },
    variationParams: {
          "start": 5,
          "end": 6,
          "unit": "km",
          "divs": 10,
          "arrowTick": 3,
          "arrowLabel": "㉠"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 360, H = 104;
      const body = PT.drawNumberLine({
        x1: 36, x2: 324, y: 36,
        min: 0, max: p.divs, minorStep: 1, majorStep: p.divs,
        labels: [
          { v: 0, text: `${p.start} ${p.unit}` },
          { v: p.divs, text: `${p.end} ${p.unit}` }
        ],
        pointers: [{ v: p.arrowTick, dir: 'up', label: p.arrowLabel }]
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_132.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_132',
    img_ids: ['IMG_132'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": "01",
          "m": "23",
          "s": "50",
          "bodyFill": "#FACC15"
    },
    variationParams: {
          "h": "02",
          "m": "15",
          "s": "40",
          "bodyFill": "#38BDF8"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 280, H = 112;
      const body = PT.drawDigitalClock(16, 18, 248, 82, p.h, p.m, p.s, { bodyFill: p.bodyFill });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_133.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_133',
    img_ids: ['IMG_133'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": "04",
          "m": "40",
          "s": "11",
          "bodyFill": "#FACC15"
    },
    variationParams: {
          "h": "06",
          "m": "25",
          "s": "35",
          "bodyFill": "#38BDF8"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 280, H = 112;
      const body = PT.drawDigitalClock(16, 18, 248, 82, p.h, p.m, p.s, { bodyFill: p.bodyFill });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_134.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_134',
    img_ids: ['IMG_134'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": "11",
          "m": "09",
          "s": "11",
          "bodyFill": "#FACC15"
    },
    variationParams: {
          "h": "09",
          "m": "45",
          "s": "08",
          "bodyFill": "#38BDF8"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 280, H = 112;
      const body = PT.drawDigitalClock(16, 18, 248, 82, p.h, p.m, p.s, { bodyFill: p.bodyFill });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_135.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_135',
    img_ids: ['IMG_135'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 11,
          "m": 9,
          "s": 11,
          "theme": "yellow"
    },
    variationParams: {
          "h": 10,
          "m": 14,
          "s": 22,
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_136.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_136',
    img_ids: ['IMG_136'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 1,
          "m": 23,
          "s": 50,
          "theme": "yellow"
    },
    variationParams: {
          "h": 3,
          "m": 38,
          "s": 15,
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_137.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_137',
    img_ids: ['IMG_137'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 1,
          "m": 18,
          "s": 25,
          "theme": "yellow"
    },
    variationParams: {
          "h": 2,
          "m": 12,
          "s": 10,
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_138.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_138',
    img_ids: ['IMG_138'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 2,
          "m": 30,
          "s": 43,
          "theme": "yellow"
    },
    variationParams: {
          "h": 3,
          "m": 45,
          "s": 32,
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_139.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_139',
    img_ids: ['IMG_139'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 6,
          "m": 43,
          "s": 25,
          "theme": "yellow"
    },
    variationParams: {
          "h": 4,
          "m": 27,
          "s": 50,
          "theme": "yellow"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_140.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_140',
    img_ids: ['IMG_140'],
    unit: "3-1 5단원",
    classification: "UNIQUE",
    strategy: "전략 A",
    replacement_plan: "연필+자 -> 표준 단순 막대/연필 실루엣+눈금자 SVG로 대체",
    defaultParams: {
          "rulerMax": 8,
          "startMm": 0,
          "endMm": 73,
          "objectType": "pencil",
          "barColor": "#3B82F6"
    },
    variationParams: {
          "rulerMax": 8,
          "startMm": 0,
          "endMm": 56,
          "objectType": "pencil",
          "barColor": "#10B981"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 380, H = 118;
      const body = PT.drawRulerAndBar({
        rulerMax: p.rulerMax, startMm: p.startMm, endMm: p.endMm,
        objectType: p.objectType, barColor: p.barColor,
        x0: 14, pxPerCm: 40.5, rulerY: 64, rulerH: 38, barY: 30, barH: 22
      });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_141.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_141',
    img_ids: ['IMG_141'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 8,
          "m": 15,
          "s": 30,
          "theme": "blue"
    },
    variationParams: {
          "h": 10,
          "m": 20,
          "s": 45,
          "theme": "blue"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/TPL_IMG_142.js"] = function(module, exports, require) {
(function (root) {
  'use strict';

  const template = {
    id: 'TPL_IMG_142',
    img_ids: ['IMG_142'],
    unit: "3-1 5단원",
    classification: "STD",
    strategy: "STD_REUSE",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
          "h": 6,
          "m": 10,
          "s": 30,
          "theme": "blue"
    },
    variationParams: {
          "h": 7,
          "m": 25,
          "s": 15,
          "theme": "blue"
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 180, H = 180;
      const body = PT.drawAnalogClock(90, 90, 78, { h: p.h, m: p.m, s: p.s }, { theme: p.theme });
      return PT.svg(W, H, body);
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = template;
  if (root) {
    root.PT_TEMPLATES = root.PT_TEMPLATES || {};
    root.PT_TEMPLATES[template.id] = template;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B2/index.js"] = function(module, exports, require) {
(function (root) {
  'use strict';
  const PT = typeof require !== 'undefined' ? require('./picture_tool.js') : root.PT;
  const templates = {};
  if (typeof require !== 'undefined') {
    for (let i = 72; i <= 142; i++) {
      const id = 'TPL_IMG_' + String(i).padStart(3, '0');
      templates[id] = require('./' + id + '.js');
    }
  } else if (root && root.PT_TEMPLATES) {
    Object.assign(templates, root.PT_TEMPLATES);
  }
  const bundle = { PT, templates };
  if (typeof module !== 'undefined' && module.exports) module.exports = bundle;
  if (root) root.PT_BATCH2 = bundle;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  };

  __mods["stage2/B3/picture_tool.js"] = function(module, exports, require) {
(function (global) {
  'use strict';

  const FONT_FAMILY = '"Noto Sans CJK KR", "Noto Sans KR", "Malgun Gothic", sans-serif';

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function f(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new Error('Non-finite coordinate: ' + n);
    }
    return Number(n.toFixed(2));
  }

  function attrs(obj) {
    if (!obj) return '';
    return Object.entries(obj)
      .filter(([, v]) => v !== undefined && v !== null && v !== false)
      .map(([k, v]) => ` ${k}="${esc(v)}"`)
      .join('');
  }

  function svg(w, h, body, extra) {
    const a = Object.assign(
      {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: `0 0 ${f(w)} ${f(h)}`,
        width: f(w),
        height: f(h),
      },
      extra || {}
    );
    return `<svg${attrs(a)}>${body}</svg>`;
  }

  function line(x1, y1, x2, y2, opt) {
    return `<line${attrs(Object.assign({ x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2), stroke: '#111111', 'stroke-width': 1.8 }, opt))}/>`;
  }

  function rect(x, y, w, h, opt) {
    return `<rect${attrs(Object.assign({ x: f(x), y: f(y), width: f(w), height: f(h), fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }, opt))}/>`;
  }

  function circle(cx, cy, r, opt) {
    return `<circle${attrs(Object.assign({ cx: f(cx), cy: f(cy), r: f(r), fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }, opt))}/>`;
  }

  function ellipse(cx, cy, rx, ry, opt) {
    return `<ellipse${attrs(Object.assign({ cx: f(cx), cy: f(cy), rx: f(rx), ry: f(ry), fill: 'none', stroke: '#111111', 'stroke-width': 1.6 }, opt))}/>`;
  }

  function polygon(pts, opt) {
    const pStr = pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ');
    return `<polygon${attrs(Object.assign({ points: pStr, fill: 'none', stroke: '#111111', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, opt))}/>`;
  }

  function path(d, opt) {
    return `<path${attrs(Object.assign({ d, fill: 'none', stroke: '#111111', 'stroke-width': 1.8 }, opt))}/>`;
  }

  /**
   * WeasyPrint-safe 2-layer text halo (NO paint-order="stroke").
   * Renders white-stroke <text> underneath + solid fill <text> on top.
   */
  function textHalo(x, y, str, opt) {
    const o = Object.assign(
      {
        'font-family': FONT_FAMILY,
        'font-size': 14,
        'font-weight': '600',
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#111111',
        haloColor: '#ffffff',
        haloWidth: 3.6,
        halo: true,
      },
      opt || {}
    );
    const halo = o.halo;
    const haloColor = o.haloColor;
    const haloWidth = o.haloWidth;
    const fill = o.fill;
    const baseAttrs = {
      x: f(x),
      y: f(y),
      'font-family': o['font-family'],
      'font-size': o['font-size'],
      'font-weight': o['font-weight'],
      'text-anchor': o['text-anchor'],
      'dominant-baseline': o['dominant-baseline'],
    };
    const content = esc(str);
    if (!halo) {
      return `<text${attrs(Object.assign({}, baseAttrs, { fill, stroke: 'none' }))}>${content}</text>`;
    }
    const back = `<text${attrs(
      Object.assign({}, baseAttrs, {
        fill: 'none',
        stroke: haloColor,
        'stroke-width': haloWidth,
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
      })
    )}>${content}</text>`;
    const front = `<text${attrs(Object.assign({}, baseAttrs, { fill, stroke: 'none' }))}>${content}</text>`;
    return back + front;
  }

  /**
   * Stacked mathematical fraction centered at (cx, cy).
   */
  function fraction(cx, cy, num, den, opt) {
    const o = Object.assign({ fontSize: 14, barWidth: 20, fill: '#111111', halo: true }, opt || {});
    const dy = o.fontSize * 0.62;
    const hw = o.barWidth / 2;
    let out = '';
    if (o.halo) {
      out += line(cx - hw - 1, cy, cx + hw + 1, cy, { stroke: '#ffffff', 'stroke-width': 4.5, 'stroke-linecap': 'round' });
    }
    out += line(cx - hw, cy, cx + hw, cy, { stroke: o.fill, 'stroke-width': 1.5, 'stroke-linecap': 'round' });
    out += textHalo(cx, cy - dy, String(num), { 'font-size': o.fontSize, fill: o.fill, halo: o.halo });
    out += textHalo(cx, cy + dy + 1, String(den), { 'font-size': o.fontSize, fill: o.fill, halo: o.halo });
    return out;
  }

  /**
   * Crisp circled Hangul symbol (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ) rendered with SVG circle + text.
   */
  function circledHangul(cx, cy, ch, opt) {
    const o = Object.assign({ r: 11, fontSize: 12, stroke: '#111111', fill: '#ffffff', textColor: '#111111' }, opt || {});
    return (
      circle(cx, cy, o.r, { fill: o.fill, stroke: o.stroke, 'stroke-width': 1.4 }) +
      textHalo(cx, cy + 0.5, ch, { 'font-size': o.fontSize, 'font-weight': '700', fill: o.textColor, halo: false })
    );
  }

  /**
   * Pure vector arrowhead pointing along angleDeg (0 = right, -90 = up, 90 = down).
   */
  function arrowHead(x, y, angleDeg, size, color) {
    const rad = (angleDeg * Math.PI) / 180;
    const s = size || 8;
    const spread = 0.45;
    const x1 = x - s * Math.cos(rad - spread);
    const y1 = y - s * Math.sin(rad - spread);
    const x2 = x - s * Math.cos(rad + spread);
    const y2 = y - s * Math.sin(rad + spread);
    return polygon(
      [
        [x, y],
        [x1, y1],
        [x2, y2],
      ],
      { fill: color || '#111111', stroke: 'none' }
    );
  }

  /**
   * Sector path for circle at (cx, cy) with radius r from startDeg to endDeg (0 = right, -90 = top).
   */
  function sectorPath(cx, cy, r, startDeg, endDeg) {
    const a1 = (startDeg * Math.PI) / 180;
    const a2 = (endDeg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
    return `M ${f(cx)} ${f(cy)} L ${f(x1)} ${f(y1)} A ${f(r)} ${f(r)} 0 ${largeArc} 1 ${f(x2)} ${f(y2)} Z`;
  }

  function arcPath(cx, cy, r, startDeg, endDeg) {
    const a1 = (startDeg * Math.PI) / 180;
    const a2 = (endDeg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
    return `M ${f(x1)} ${f(y1)} A ${f(r)} ${f(r)} 0 ${largeArc} 1 ${f(x2)} ${f(y2)}`;
  }

  /**
   * Standard fraction circle divided into `parts` equal sectors.
   * Sector 0 starts at `startDeg` (default -90 = 12 o'clock) going clockwise.
   */
  function fractionCircle(cx, cy, r, parts, shadedIndices, opt) {
    const o = Object.assign(
      {
        startDeg: -90,
        fill: '#93c5fd',
        bgFill: '#ffffff',
        stroke: '#111111',
        strokeWidth: 2,
        dash: '5,4',
        dashColor: '#111111',
        dashWidth: 1.5,
        missingIndices: null,
        showCenterDot: false,
      },
      opt || {}
    );
    const step = 360 / parts;
    const shadedSet = new Set(shadedIndices || []);
    const missingSet = new Set(o.missingIndices || []);
    let out = '';

    // Background circle
    if (missingSet.size === 0) {
      out += circle(cx, cy, r, { fill: o.bgFill, stroke: 'none' });
    } else {
      out += circle(cx, cy, r, { fill: '#ffffff', stroke: 'none' });
    }

    // Shaded sectors
    for (let i = 0; i < parts; i++) {
      if (shadedSet.has(i) && !missingSet.has(i)) {
        const a1 = o.startDeg + i * step;
        const a2 = a1 + step;
        out += path(sectorPath(cx, cy, r, a1, a2), { fill: o.fill, stroke: 'none' });
      }
    }

    // Internal radial dividers
    for (let i = 0; i < parts; i++) {
      const a = ((o.startDeg + i * step) * Math.PI) / 180;
      const x2 = cx + r * Math.cos(a);
      const y2 = cy + r * Math.sin(a);
      const prevMissing = missingSet.has((i - 1 + parts) % parts);
      const currMissing = missingSet.has(i);
      const isBoundary = missingSet.size > 0 && prevMissing !== currMissing;
      out += line(cx, cy, x2, y2, {
        stroke: isBoundary ? o.stroke : o.dashColor,
        'stroke-width': isBoundary ? o.strokeWidth : o.dashWidth,
        'stroke-dasharray': isBoundary ? undefined : o.dash,
      });
    }

    // Outer boundary (solid for present sectors, dashed for missing sectors)
    if (missingSet.size === 0) {
      out += circle(cx, cy, r, { fill: 'none', stroke: o.stroke, 'stroke-width': o.strokeWidth });
    } else {
      for (let i = 0; i < parts; i++) {
        const a1 = o.startDeg + i * step;
        const a2 = a1 + step;
        const isMissing = missingSet.has(i);
        out += path(arcPath(cx, cy, r, a1, a2), {
          fill: 'none',
          stroke: o.stroke,
          'stroke-width': isMissing ? 1.4 : o.strokeWidth,
          'stroke-dasharray': isMissing ? o.dash : undefined,
        });
      }
    }

    if (o.showCenterDot) {
      out += circle(cx, cy, 2.5, { fill: o.stroke, stroke: 'none' });
    }
    return out;
  }

  /**
   * Regular polygon centered at (cx, cy), circumradius r, `sides` vertices,
   * divided into `sides` equal triangles from center.
   */
  function fractionPolygon(cx, cy, r, sides, shadedIndices, opt) {
    const o = Object.assign(
      {
        startDeg: -90,
        fill: '#ffd6de',
        bgFill: '#ffffff',
        stroke: '#111111',
        strokeWidth: 2,
        dash: '5,4',
        showDividers: true,
        showCenterDot: false,
      },
      opt || {}
    );
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = ((o.startDeg + (360 / sides) * i) * Math.PI) / 180;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    let out = polygon(pts, { fill: o.bgFill, stroke: 'none' });
    const shadedSet = new Set(shadedIndices || []);
    for (let i = 0; i < sides; i++) {
      if (shadedSet.has(i)) {
        out += polygon([[cx, cy], pts[i], pts[(i + 1) % sides]], { fill: o.fill, stroke: 'none' });
      }
    }
    if (o.showDividers) {
      for (let i = 0; i < sides; i++) {
        out += line(cx, cy, pts[i][0], pts[i][1], {
          stroke: o.stroke,
          'stroke-width': 1.5,
          'stroke-dasharray': o.dash,
        });
      }
    }
    out += polygon(pts, { fill: 'none', stroke: o.stroke, 'stroke-width': o.strokeWidth });
    if (o.showCenterDot) {
      out += circle(cx, cy, 2.5, { fill: o.stroke, stroke: 'none' });
    }
    return out;
  }

  /**
   * Equilateral triangle subdivided into rows^2 congruent small triangles.
   * Indexing: row r (0..rows-1) has 2*r+1 triangles left-to-right (even = up, odd = down).
   * Total index runs sequentially from top (0) to bottom-right (rows^2 - 1).
   */
  function fractionTriGrid(cx, topY, side, rows, shadedIndices, opt) {
    const o = Object.assign(
      {
        fill: '#b8e8ee',
        bgFill: '#ffffff',
        stroke: '#111111',
        strokeWidth: 2,
        dash: '5,4',
      },
      opt || {}
    );
    const h = (side * Math.sqrt(3)) / 2;
    const A = [cx, topY];
    const B = [cx - side / 2, topY + h];
    const C = [cx + side / 2, topY + h];

    function pt(r, c) {
      // r in 0..rows, c in 0..r
      const y = topY + (h * r) / rows;
      const rowLeft = cx - (side * r) / (2 * rows);
      const x = rowLeft + (side * c) / rows;
      return [x, y];
    }

    const shadedSet = new Set(shadedIndices || []);
    let out = polygon([A, B, C], { fill: o.bgFill, stroke: 'none' });

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let k = 0; k < 2 * r + 1; k++) {
        let tri;
        if (k % 2 === 0) {
          const c = k / 2;
          tri = [pt(r, c), pt(r + 1, c), pt(r + 1, c + 1)];
        } else {
          const c = (k - 1) / 2;
          tri = [pt(r, c), pt(r, c + 1), pt(r + 1, c + 1)];
        }
        if (shadedSet.has(idx)) {
          out += polygon(tri, { fill: o.fill, stroke: 'none' });
        }
        idx++;
      }
    }

    // Internal dashed lines
    for (let r = 1; r < rows; r++) {
      const p1 = pt(r, 0);
      const p2 = pt(r, r);
      out += line(p1[0], p1[1], p2[0], p2[1], { stroke: o.stroke, 'stroke-width': 1.5, 'stroke-dasharray': o.dash });
    }
    for (let c = 1; c < rows; c++) {
      // parallel to left side
      const p1 = pt(c, c);
      const p2 = pt(rows, c);
      out += line(p1[0], p1[1], p2[0], p2[1], { stroke: o.stroke, 'stroke-width': 1.5, 'stroke-dasharray': o.dash });
      // parallel to right side
      const q1 = pt(c, 0);
      const q2 = pt(rows, rows - c);
      out += line(q1[0], q1[1], q2[0], q2[1], { stroke: o.stroke, 'stroke-width': 1.5, 'stroke-dasharray': o.dash });
    }

    out += polygon([A, B, C], { fill: 'none', stroke: o.stroke, 'stroke-width': o.strokeWidth });
    return out;
  }

  /**
   * Rectangular grid (rows x cols) with shadedCells as array of [r, c] or flat indices.
   */
  function fractionRectGrid(x, y, w, h, rows, cols, shadedCells, opt) {
    const o = Object.assign(
      {
        fill: '#ffd6de',
        bgFill: '#ffffff',
        stroke: '#111111',
        strokeWidth: 2,
        dash: '5,4',
        solidGrid: false,
      },
      opt || {}
    );
    const cw = w / cols;
    const ch = h / rows;
    const shadedSet = new Set();
    (shadedCells || []).forEach((item) => {
      if (Array.isArray(item)) {
        shadedSet.add(`${item[0]},${item[1]}`);
      } else {
        const r = Math.floor(item / cols);
        const c = item % cols;
        shadedSet.add(`${r},${c}`);
      }
    });

    let out = rect(x, y, w, h, { fill: o.bgFill, stroke: 'none' });
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (shadedSet.has(`${r},${c}`)) {
          out += rect(x + c * cw, y + r * ch, cw, ch, { fill: o.fill, stroke: 'none' });
        }
      }
    }
    const dashAttr = o.solidGrid ? undefined : o.dash;
    for (let c = 1; c < cols; c++) {
      out += line(x + c * cw, y, x + c * cw, y + h, {
        stroke: o.stroke,
        'stroke-width': 1.4,
        'stroke-dasharray': dashAttr,
      });
    }
    for (let r = 1; r < rows; r++) {
      out += line(x, y + r * ch, x + w, y + r * ch, {
        stroke: o.stroke,
        'stroke-width': 1.4,
        'stroke-dasharray': dashAttr,
      });
    }
    out += rect(x, y, w, h, { fill: 'none', stroke: o.stroke, 'stroke-width': o.strokeWidth });
    return out;
  }

  /**
   * Analog clock for elementary math (with optional second hand).
   */
  function analogClock(cx, cy, r, opt) {
    const o = Object.assign(
      {
        hour: 6,
        minute: 45,
        second: 55,
        showSecond: true,
        bezelColor: '#4da6e8',
        hourColor: '#2e8b57',
        minuteColor: '#e53935',
        secondColor: '#222222',
      },
      opt || {}
    );
    let out = '';
    // Outer bezel
    out += circle(cx, cy, r, { fill: o.bezelColor, stroke: '#1d4f7a', 'stroke-width': 2 });
    out += circle(cx, cy, r * 0.87, { fill: '#ffffff', stroke: '#2c5d8a', 'stroke-width': 1.5 });

    // Ticks
    for (let i = 0; i < 60; i++) {
      const a = ((i * 6 - 90) * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const rOuter = r * 0.84;
      const rInner = isMajor ? r * 0.74 : r * 0.79;
      out += line(
        cx + rInner * Math.cos(a),
        cy + rInner * Math.sin(a),
        cx + rOuter * Math.cos(a),
        cy + rOuter * Math.sin(a),
        {
          stroke: '#111111',
          'stroke-width': isMajor ? 2.2 : 1.0,
          'stroke-linecap': 'round',
        }
      );
    }

    // Numbers 1..12
    const rNum = r * 0.63;
    for (let n = 1; n <= 12; n++) {
      const a = ((n * 30 - 90) * Math.PI) / 180;
      out += textHalo(cx + rNum * Math.cos(a), cy + rNum * Math.sin(a), String(n), {
        'font-size': Math.round(r * 0.16),
        'font-weight': '700',
        halo: false,
      });
    }

    // Hands
    const secAngle = o.second * 6 - 90;
    const minAngle = (o.minute + (o.showSecond ? o.second / 60 : 0)) * 6 - 90;
    const hrAngle = ((o.hour % 12) + o.minute / 60) * 30 - 90;

    function drawHand(angleDeg, len, width, color, arrow) {
      const rad = (angleDeg * Math.PI) / 180;
      const x2 = cx + len * Math.cos(rad);
      const y2 = cy + len * Math.sin(rad);
      let s = line(cx, cy, x2, y2, { stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' });
      if (arrow) {
        s += arrowHead(cx + (len + 4) * Math.cos(rad), cy + (len + 4) * Math.sin(rad), angleDeg, 9, color);
      }
      return s;
    }

    out += drawHand(hrAngle, r * 0.25, 4.2, o.hourColor, true);
    out += drawHand(minAngle, r * 0.34, 3.4, o.minuteColor, true);
    if (o.showSecond) {
      const rad = (secAngle * Math.PI) / 180;
      const tailX = cx - r * 0.14 * Math.cos(rad);
      const tailY = cy - r * 0.14 * Math.sin(rad);
      const tipX = cx + r * 0.48 * Math.cos(rad);
      const tipY = cy + r * 0.48 * Math.sin(rad);
      out += line(tailX, tailY, tipX, tipY, { stroke: o.secondColor, 'stroke-width': 1.5, 'stroke-linecap': 'round' });
    }
    out += circle(cx, cy, 4.5, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
    return out;
  }

  /**
   * Number cards rendered horizontally centered inside viewBox (w x h).
   */
  function numberCards(digits, opt) {
    const o = Object.assign(
      {
        cardW: 48,
        cardH: 56,
        gap: 14,
        padX: 16,
        padY: 14,
        palette: ['#c084fc', '#f9a8d4', '#34d399', '#60a5fa', '#fbbf24'],
        borders: ['#7e22ce', '#be185d', '#047857', '#1d4ed8', '#b45309'],
      },
      opt || {}
    );
    const n = digits.length;
    const w = o.padX * 2 + n * o.cardW + (n - 1) * o.gap;
    const h = o.padY * 2 + o.cardH;
    let body = '';
    for (let i = 0; i < n; i++) {
      const x = o.padX + i * (o.cardW + o.gap);
      const y = o.padY;
      const fill = o.palette[i % o.palette.length];
      const stroke = o.borders[i % o.borders.length];
      // subtle flat offset shadow
      body += rect(x + 2.5, y + 3, o.cardW, o.cardH, { rx: 6, ry: 6, fill: '#cbd5e1', stroke: 'none' });
      body += rect(x, y, o.cardW, o.cardH, { rx: 6, ry: 6, fill, stroke, 'stroke-width': 1.8 });
      body += textHalo(x + o.cardW / 2, y + o.cardH / 2 + 1, String(digits[i]), {
        'font-size': 26,
        'font-weight': '700',
        fill: '#111111',
        halo: false,
      });
    }
    return svg(w, h, body);
  }

  /**
   * Decimal strip (0..maxInt) divided into totalCells equal boxes.
   */
  function decimalStrip(totalCells, shadedCells, opt) {
    const o = Object.assign(
      {
        maxInt: 1,
        cellW: 28,
        barH: 26,
        padX: 18,
        padTop: 14,
        padBottom: 28,
        fill: '#c8f0c8',
        stroke: '#111111',
      },
      opt || {}
    );
    const barW = totalCells * o.cellW;
    const w = barW + o.padX * 2;
    const h = o.padTop + o.barH + o.padBottom;
    const x0 = o.padX;
    const y0 = o.padTop;
    let body = rect(x0, y0, barW, o.barH, { fill: '#ffffff', stroke: 'none' });
    if (shadedCells > 0) {
      body += rect(x0, y0, shadedCells * o.cellW, o.barH, { fill: o.fill, stroke: 'none' });
    }
    const perInt = totalCells / o.maxInt;
    for (let i = 1; i < totalCells; i++) {
      const isMajor = i % perInt === 0;
      body += line(x0 + i * o.cellW, y0, x0 + i * o.cellW, y0 + o.barH, {
        stroke: o.stroke,
        'stroke-width': isMajor ? 1.8 : 1.0,
        'stroke-dasharray': isMajor ? undefined : '3,2',
      });
    }
    body += rect(x0, y0, barW, o.barH, { fill: 'none', stroke: o.stroke, 'stroke-width': 1.8 });
    for (let k = 0; k <= o.maxInt; k++) {
      const lx = x0 + k * perInt * o.cellW;
      body += textHalo(lx, y0 + o.barH + 15, String(k), { 'font-size': 13, 'font-weight': '600', halo: false });
    }
    return svg(w, h, body);
  }

  /**
   * Clean base-10 rods (standard math blocks for 10s).
   */
  function baseTenRods(count, opt) {
    const o = Object.assign(
      {
        rodW: 26,
        cellH: 13,
        gap: 36,
        padX: 28,
        padY: 16,
        fill: '#93c5fd',
        stroke: '#1e3a8a',
        badgeFill: '#fef08a',
      },
      opt || {}
    );
    const rodH = o.cellH * 10;
    const w = o.padX * 2 + count * o.rodW + (count - 1) * o.gap;
    const h = o.padY * 2 + rodH;
    let body = '';
    for (let i = 0; i < count; i++) {
      const x = o.padX + i * (o.rodW + o.gap);
      const y = o.padY;
      body += rect(x, y, o.rodW, rodH, { fill: o.fill, stroke: o.stroke, 'stroke-width': 1.8, rx: 2, ry: 2 });
      for (let r = 1; r < 10; r++) {
        body += line(x, y + r * o.cellH, x + o.rodW, y + r * o.cellH, { stroke: o.stroke, 'stroke-width': 1.0 });
      }
      // Center "10" label badge
      const bw = 24;
      const bh = 20;
      const bx = x + (o.rodW - bw) / 2;
      const by = y + (rodH - bh) / 2;
      body += rect(bx, by, bw, bh, { rx: 4, ry: 4, fill: o.badgeFill, stroke: '#b45309', 'stroke-width': 1.3 });
      body += textHalo(x + o.rodW / 2, y + rodH / 2 + 0.5, '10', { 'font-size': 12, 'font-weight': '700', halo: false });
    }
    return svg(w, h, body);
  }

  const PT = {
    FONT_FAMILY,
    esc,
    f,
    attrs,
    svg,
    line,
    rect,
    circle,
    ellipse,
    polygon,
    path,
    textHalo,
    fraction,
    circledHangul,
    arrowHead,
    sectorPath,
    arcPath,
    fractionCircle,
    fractionPolygon,
    fractionTriGrid,
    fractionRectGrid,
    analogClock,
    numberCards,
    decimalStrip,
    baseTenRods,
  };

  global.Picture_Tool = PT;
  global.PT = PT;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PT;
  }
})(typeof window !== 'undefined' ? window : globalThis);

  };

  __mods["stage2/B3/templates_b3_part1.js"] = function(module, exports, require) {
(function (global) {
  'use strict';

  const TEMPLATES_PART1 = [
    // IMG_143: Analog Clock (3-1 5단원, STD)
    {
      id: 'TPL_IMG_143',
      img_ids: ['IMG_143'],
      unit: '3-1 5단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { hour: 6, minute: 45, second: 55, bezelColor: '#4da6e8' },
      variationParams: { hour: 3, minute: 25, second: 15, bezelColor: '#52b788' },
      render(p, PT) {
        return PT.svg(220, 220, PT.analogClock(110, 110, 96, p));
      },
    },

    // IMG_144: Circle divided by 2 horizontal dashed chords (unequal thirds)
    {
      id: 'TPL_IMG_144',
      img_ids: ['IMG_144'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { fill: '#c8f560', orientation: 'horizontal', offsets: [-0.36, 0.36] },
      variationParams: { fill: '#b8f2a6', orientation: 'vertical', offsets: [-0.34, 0.34] },
      render(p, PT) {
        const cx = 100, cy = 100, r = 82;
        let body = PT.circle(cx, cy, r, { fill: p.fill, stroke: '#111111', 'stroke-width': 2.2 });
        p.offsets.forEach((frac) => {
          const d = frac * r;
          const chordHalf = Math.sqrt(Math.max(0, r * r - d * d));
          if (p.orientation === 'horizontal') {
            body += PT.line(cx - chordHalf, cy + d, cx + chordHalf, cy + d, {
              stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4',
            });
          } else {
            body += PT.line(cx + d, cy - chordHalf, cx + d, cy + chordHalf, {
              stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4',
            });
          }
        });
        return PT.svg(200, 200, body);
      },
    },

    // IMG_145: Equilateral triangle divided into 3 equal triangles
    {
      id: 'TPL_IMG_145',
      img_ids: ['IMG_145'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { fill: '#c8f560', mode: 'center_to_vertices' },
      variationParams: { fill: '#bae6fd', mode: 'apex_to_base' },
      render(p, PT) {
        const cx = 110, topY = 18, side = 176;
        const h = (side * Math.sqrt(3)) / 2;
        const A = [cx, topY];
        const B = [cx - side / 2, topY + h];
        const C = [cx + side / 2, topY + h];
        let body = PT.polygon([A, B, C], { fill: p.fill, stroke: '#111111', 'stroke-width': 2.2 });
        if (p.mode === 'center_to_vertices') {
          const G = [cx, topY + (2 * h) / 3];
          [A, B, C].forEach(([vx, vy]) => {
            body += PT.line(G[0], G[1], vx, vy, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          });
        } else {
          const p1 = [B[0] + side / 3, B[1]];
          const p2 = [B[0] + (2 * side) / 3, B[1]];
          body += PT.line(A[0], A[1], p1[0], p1[1], { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          body += PT.line(A[0], A[1], p2[0], p2[1], { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        }
        return PT.svg(220, 190, body);
      },
    },

    // IMG_146: Regular hexagon divided into 3 equal rhombuses
    {
      id: 'TPL_IMG_146',
      img_ids: ['IMG_146'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { fill: '#c8f560', spokeAngles: [0, 120, 240] },
      variationParams: { fill: '#fde68a', spokeAngles: [60, 180, 300] },
      render(p, PT) {
        const cx = 105, cy = 95, r = 82;
        const pts = [];
        for (let i = 0; i < 6; i++) {
          const a = (i * 60 * Math.PI) / 180;
          pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        let body = PT.polygon(pts, { fill: p.fill, stroke: '#111111', 'stroke-width': 2.2 });
        p.spokeAngles.forEach((deg) => {
          const a = (deg * Math.PI) / 180;
          body += PT.line(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), {
            stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4',
          });
        });
        return PT.svg(210, 190, body);
      },
    },

    // IMG_147: Square divided into 4 equal triangles by diagonals
    {
      id: 'TPL_IMG_147',
      img_ids: ['IMG_147'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { fill: '#c8f560', mode: 'diagonals' },
      variationParams: { fill: '#bbf7d0', mode: 'cross' },
      render(p, PT) {
        const x = 22, y = 22, s = 156;
        let body = PT.rect(x, y, s, s, { fill: p.fill, stroke: '#111111', 'stroke-width': 2.2 });
        if (p.mode === 'diagonals') {
          body += PT.line(x, y, x + s, y + s, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          body += PT.line(x + s, y, x, y + s, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        } else {
          body += PT.line(x + s / 2, y, x + s / 2, y + s, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          body += PT.line(x, y + s / 2, x + s, y + s / 2, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        }
        return PT.svg(200, 200, body);
      },
    },

    // IMG_148: 5-cell L-shaped polyomino (3/5 shaded pink)
    {
      id: 'TPL_IMG_148',
      img_ids: ['IMG_148'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { fill: '#ffd6de', shaded: [[0, 1], [1, 0], [2, 0]] },
      variationParams: { fill: '#bae6fd', shaded: [[0, 0], [1, 1]] },
      render(p, PT) {
        const s = 54, ox = 24, oy = 18;
        const cells = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]];
        const shadedSet = new Set(p.shaded.map(([r, c]) => `${r},${c}`));
        let body = '';
        cells.forEach(([r, c]) => {
          const fill = shadedSet.has(`${r},${c}`) ? p.fill : '#ffffff';
          body += PT.rect(ox + c * s, oy + r * s, s, s, { fill, stroke: 'none' });
        });
        // Internal dashed edges
        body += PT.line(ox + s, oy, ox + s, oy + 2 * s, { stroke: '#111111', 'stroke-width': 1.4, 'stroke-dasharray': '5,4' });
        body += PT.line(ox, oy + s, ox + 2 * s, oy + s, { stroke: '#111111', 'stroke-width': 1.4, 'stroke-dasharray': '5,4' });
        body += PT.line(ox, oy + 2 * s, ox + s, oy + 2 * s, { stroke: '#111111', 'stroke-width': 1.4, 'stroke-dasharray': '5,4' });
        // Outer L polygon
        const outline = [
          [ox, oy], [ox + 2 * s, oy], [ox + 2 * s, oy + 2 * s],
          [ox + s, oy + 2 * s], [ox + s, oy + 3 * s], [ox, oy + 3 * s],
        ];
        body += PT.polygon(outline, { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
        return PT.svg(156, 198, body);
      },
    },

    // IMG_149: Equilateral triangle 4 parts, 2/4 shaded (top + center inverted)
    {
      id: 'TPL_IMG_149',
      img_ids: ['IMG_149'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, shaded: [0, 2], fill: '#b8e8ee' },
      variationParams: { rows: 2, shaded: [0, 1, 3], fill: '#fed7aa' },
      render(p, PT) {
        return PT.svg(200, 176, PT.fractionTriGrid(100, 14, 164, p.rows, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_150: Diamond (rotated square) 4 parts, 1/4 shaded
    {
      id: 'TPL_IMG_150',
      img_ids: ['IMG_150'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { shaded: [3], fill: '#b8e8ee' },
      variationParams: { shaded: [0, 2], fill: '#fde68a' },
      render(p, PT) {
        // 0: top-right, 1: bottom-right, 2: bottom-left, 3: top-left
        const cx = 100, cy = 100, r = 80;
        const T = [cx, cy - r], R = [cx + r, cy], B = [cx, cy + r], L = [cx - r, cy], O = [cx, cy];
        const tris = [[O, T, R], [O, R, B], [O, B, L], [O, L, T]];
        let body = PT.polygon([T, R, B, L], { fill: '#ffffff', stroke: 'none' });
        p.shaded.forEach((i) => {
          body += PT.polygon(tris[i], { fill: p.fill, stroke: 'none' });
        });
        body += PT.line(L[0], L[1], R[0], R[1], { stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '6,4' });
        body += PT.line(T[0], T[1], B[0], B[1], { stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '6,4' });
        body += PT.polygon([T, R, B, L], { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
        return PT.svg(200, 200, body);
      },
    },

    // IMG_151: Isosceles trapezoid 4 unequal parts, bottom 2 shaded
    {
      id: 'TPL_IMG_151',
      img_ids: ['IMG_151'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { shadedBottom: true, fill: '#b8e8ee' },
      variationParams: { shadedBottom: false, fill: '#fbcfe8' },
      render(p, PT) {
        const cx = 110, topY = 20, botY = 130, topW = 84, botW = 180;
        const midY = (topY + botY) / 2;
        const midW = (topW + botW) / 2;
        const TL = [cx - topW / 2, topY], TR = [cx + topW / 2, topY];
        const ML = [cx - midW / 2, midY], MR = [cx + midW / 2, midY];
        const BL = [cx - botW / 2, botY], BR = [cx + botW / 2, botY];
        let body = PT.polygon([TL, TR, BR, BL], { fill: '#ffffff', stroke: 'none' });
        if (p.shadedBottom) {
          body += PT.polygon([ML, MR, BR, BL], { fill: p.fill, stroke: 'none' });
        } else {
          body += PT.polygon([TL, TR, MR, ML], { fill: p.fill, stroke: 'none' });
        }
        body += PT.line(ML[0], ML[1], MR[0], MR[1], { stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '6,4' });
        body += PT.line(cx, topY, cx, botY, { stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '6,4' });
        body += PT.polygon([TL, TR, BR, BL], { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
        return PT.svg(220, 150, body);
      },
    },

    // IMG_152: UNIQUE / 전략 A (와플 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_152',
      img_ids: ['IMG_152'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '와플 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체',
      defaultParams: { parts: 8, shaded: [0, 4, 5, 6, 7], fill: '#f6c86e', bgFill: '#fffbeb' },
      variationParams: { parts: 8, shaded: [0, 1, 2, 5, 6, 7], fill: '#93c5fd', bgFill: '#ffffff' },
      render(p, PT) {
        return PT.svg(
          200,
          200,
          PT.fractionCircle(100, 100, 82, p.parts, p.shaded, {
            fill: p.fill,
            bgFill: p.bgFill,
            dash: '5,4',
            showCenterDot: true,
          })
        );
      },
    },

    // IMG_153: UNIQUE / 전략 B (캐릭터 말풍선(지민) -> 캐릭터 제거 후 텍스트/질문 UI로 변환)
    {
      id: 'TPL_IMG_153',
      img_ids: ['IMG_153'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 B',
      replacement_plan: '캐릭터 말풍선(지민) -> 캐릭터 제거 후 텍스트/질문 UI로 변환',
      defaultParams: { speaker: '지민', num: 1, den: 7, count: 5 },
      variationParams: { speaker: '민수', num: 1, den: 9, count: 4 },
      render(p, PT) {
        const w = 310, h = 92;
        let body = '';
        // Outer clean UI card
        body += PT.rect(8, 10, w - 16, h - 20, { rx: 12, ry: 12, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.8 });
        // Speaker pill badge on left
        body += PT.rect(20, 30, 56, 32, { rx: 16, ry: 16, fill: '#dbeafe', stroke: '#2563eb', 'stroke-width': 1.5 });
        body += PT.textHalo(48, 46, p.speaker, { 'font-size': 14, 'font-weight': '700', fill: '#1e3a8a', halo: false });
        // Stacked fraction + question text
        body += PT.fraction(108, 46, p.num, p.den, { fontSize: 15, barWidth: 22, halo: false });
        body += PT.textHalo(204, 46, `이 ${p.count}개인 분수는?`, {
          'font-size': 16,
          'font-weight': '600',
          fill: '#111111',
          halo: false,
        });
        return PT.svg(w, h, body);
      },
    },

    // IMG_154: Graduated beaker 0..1 (STD)
    {
      id: 'TPL_IMG_154',
      img_ids: ['IMG_154'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { fracTick: 3, giyeokTick: 6, nieunTick: 8 },
      variationParams: { fracTick: 2, giyeokTick: 4, nieunTick: 9 },
      render(p, PT) {
        const w = 180, h = 248;
        const bx = 42, bw = 96, topY = 28, botY = 204;
        const scaleTop = 46, scaleBot = 198;
        const step = (scaleBot - scaleTop) / 10;
        const midX = bx + bw / 2;
        let body = '';
        // Beaker body
        body += PT.path(
          `M ${bx} ${topY} L ${bx} ${botY} A ${bw / 2} 10 0 0 0 ${bx + bw} ${botY} L ${bx + bw} ${topY}`,
          { fill: '#f1f5f9', stroke: '#475569', 'stroke-width': 1.6 }
        );
        // Rim ellipse
        body += PT.ellipse(midX, topY, bw / 2, 10, { fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 1.6 });
        // Vertical scale spine
        body += PT.line(midX, scaleTop, midX, scaleBot, { stroke: '#111111', 'stroke-width': 1.4 });
        // 11 ticks (0..10)
        for (let i = 0; i <= 10; i++) {
          const y = scaleBot - i * step;
          const isEnd = i === 0 || i === 10;
          const half = isEnd ? 11 : 6;
          body += PT.line(midX - half, y, midX + half, y, { stroke: '#111111', 'stroke-width': isEnd ? 1.8 : 1.2 });
        }
        // Labels 0, 0.1, 1
        body += PT.textHalo(midX, botY + 24, '0', { 'font-size': 12.5, 'font-weight': '700', halo: false });
        body += PT.textHalo(midX, topY - 14, '1', { 'font-size': 12.5, 'font-weight': '700', halo: false });
        const y01 = scaleBot - step;
        body += PT.textHalo(midX - 20, y01, '0.1', { 'font-size': 11, halo: true });

        // Fraction tick (e.g. 3/10): place on left if near ㉠ on right
        const yFrac = scaleBot - p.fracTick * step;
        const fracOnLeft = Math.abs(p.fracTick - p.giyeokTick) <= 2 && Math.abs(p.fracTick - p.nieunTick) > 1 && p.fracTick !== 1;
        const fracX = fracOnLeft ? midX - 24 : midX + 24;
        body += PT.fraction(fracX, yFrac, p.fracTick, 10, { fontSize: 11, barWidth: 16, halo: true });

        // ㉠ on right with left-pointing arrow
        const yG = scaleBot - p.giyeokTick * step;
        body += PT.line(midX + 20, yG, midX + 9, yG, { stroke: '#111111', 'stroke-width': 1.3 });
        body += PT.arrowHead(midX + 7, yG, 180, 5.5, '#111111');
        body += PT.circledHangul(midX + 32, yG, 'ㄱ', { r: 9.5, fontSize: 11 });

        // ㉡ on left with right-pointing arrow
        const yN = scaleBot - p.nieunTick * step;
        body += PT.line(midX - 20, yN, midX - 9, yN, { stroke: '#111111', 'stroke-width': 1.3 });
        body += PT.arrowHead(midX - 7, yN, 0, 5.5, '#111111');
        body += PT.circledHangul(midX - 32, yN, 'ㄴ', { r: 9.5, fontSize: 11 });

        return PT.svg(w, h, body);
      },
    },

    // IMG_155: Two stacked number lines 0..2 with dashed arcs (1.7 and 1.2)
    {
      id: 'TPL_IMG_155',
      img_ids: ['IMG_155'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { val1: 1.7, val2: 1.2 },
      variationParams: { val1: 1.4, val2: 1.8 },
      render(p, PT) {
        const w = 360, h = 156;
        const x0 = 24, x1 = 336;
        const span = x1 - x0;
        function drawLine(y, val) {
          let s = PT.line(x0, y, x1, y, { stroke: '#111111', 'stroke-width': 1.6 });
          for (let i = 0; i <= 20; i++) {
            const x = x0 + (span * i) / 20;
            const isMajor = i % 10 === 0;
            const isHalf = i % 5 === 0 && !isMajor;
            const th = isMajor ? 8 : isHalf ? 6 : 4;
            s += PT.line(x, y - th, x, y + th, { stroke: '#111111', 'stroke-width': isMajor ? 1.6 : 1.1 });
            if (isMajor) {
              s += PT.textHalo(x, y + 18, String(i / 10), { 'font-size': 13, halo: false });
            }
          }
          const xv = x0 + (span * val) / 2;
          const midX = (x0 + xv) / 2;
          const ctrlY = y - 48;
          s += PT.path(`M ${PT.f(x0)} ${PT.f(y - 7)} Q ${PT.f(midX)} ${PT.f(ctrlY)} ${PT.f(xv)} ${PT.f(y - 7)}`, {
            stroke: '#334155', 'stroke-width': 1.4, 'stroke-dasharray': '4,3',
          });
          s += PT.textHalo(midX, y - 28, val.toFixed(1), { 'font-size': 13, 'font-weight': '700', halo: true, haloWidth: 4.5 });
          return s;
        }
        const body = drawLine(50, p.val1) + drawLine(122, p.val2);
        return PT.svg(w, h, body);
      },
    },

    // IMG_156: Blank regular hexagon
    {
      id: 'TPL_IMG_156',
      img_ids: ['IMG_156'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { sides: 6, startDeg: 0 },
      variationParams: { sides: 6, startDeg: 30 },
      render(p, PT) {
        return PT.svg(
          200,
          184,
          PT.fractionPolygon(100, 92, 78, p.sides, [], {
            startDeg: p.startDeg,
            showDividers: false,
            bgFill: '#ffffff',
          })
        );
      },
    },

    // IMG_157: Single 1/8 circular sector filled light green
    {
      id: 'TPL_IMG_157',
      img_ids: ['IMG_157'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 8, fill: '#d6f5b0' },
      variationParams: { parts: 6, fill: '#bae6fd' },
      render(p, PT) {
        const cx = 36, cy = 104, r = 92;
        const step = 360 / p.parts;
        const d = PT.sectorPath(cx, cy, r, -step, 0);
        return PT.svg(160, 126, PT.path(d, { fill: p.fill, stroke: '#111111', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }));
      },
    },

    // IMG_158: Blank circle divided into 8 equal sectors
    {
      id: 'TPL_IMG_158',
      img_ids: ['IMG_158'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 8 },
      variationParams: { parts: 6 },
      render(p, PT) {
        return PT.svg(200, 200, PT.fractionCircle(100, 100, 82, p.parts, [], { bgFill: '#ffffff' }));
      },
    },

    // IMG_159: Parallelogram 3 rows x 2 cols = 6 equal parallelograms, 4/6 shaded cyan
    {
      id: 'TPL_IMG_159',
      img_ids: ['IMG_159'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 3, cols: 2, shaded: [[0, 0], [1, 1], [2, 0], [2, 1]], fill: '#cceef2' },
      variationParams: { rows: 3, cols: 2, shaded: [[0, 1], [1, 0], [2, 1]], fill: '#fde68a' },
      render(p, PT) {
        const ox = 20, oy = 18, baseW = 140, totalH = 126, skew = 68;
        // Top-left is (ox + skew, oy), bottom-left is (ox, oy + totalH)
        function pt(r, c) {
          const rf = r / p.rows;
          const cf = c / p.cols;
          const x = ox + skew * (1 - rf) + baseW * cf;
          const y = oy + totalH * rf;
          return [x, y];
        }
        const shadedSet = new Set(p.shaded.map(([r, c]) => `${r},${c}`));
        let body = PT.polygon([pt(0, 0), pt(0, p.cols), pt(p.rows, p.cols), pt(p.rows, 0)], { fill: '#ffffff', stroke: 'none' });
        for (let r = 0; r < p.rows; r++) {
          for (let c = 0; c < p.cols; c++) {
            if (shadedSet.has(`${r},${c}`)) {
              body += PT.polygon([pt(r, c), pt(r, c + 1), pt(r + 1, c + 1), pt(r + 1, c)], { fill: p.fill, stroke: 'none' });
            }
          }
        }
        for (let r = 1; r < p.rows; r++) {
          const a = pt(r, 0), b = pt(r, p.cols);
          body += PT.line(a[0], a[1], b[0], b[1], { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        }
        for (let c = 1; c < p.cols; c++) {
          const a = pt(0, c), b = pt(p.rows, c);
          body += PT.line(a[0], a[1], b[0], b[1], { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        }
        body += PT.polygon([pt(0, 0), pt(0, p.cols), pt(p.rows, p.cols), pt(p.rows, 0)], { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
        return PT.svg(248, 162, body);
      },
    },

    // IMG_160: Square divided into 8 right triangles (4/8 alternating pinwheel shaded)
    {
      id: 'TPL_IMG_160',
      img_ids: ['IMG_160'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { shaded: [1, 3, 5, 7], fill: '#cceef2' },
      variationParams: { shaded: [0, 1, 2, 4, 6], fill: '#fed7aa' },
      render(p, PT) {
        const x = 22, y = 22, s = 156, cx = x + s / 2, cy = y + s / 2;
        const pts = [
          [cx, y], [x + s, y], [x + s, cy], [x + s, y + s],
          [cx, y + s], [x, y + s], [x, cy], [x, y],
        ];
        let body = PT.rect(x, y, s, s, { fill: '#ffffff', stroke: 'none' });
        p.shaded.forEach((i) => {
          body += PT.polygon([[cx, cy], pts[i], pts[(i + 1) % 8]], { fill: p.fill, stroke: 'none' });
        });
        body += PT.line(x, y, x + s, y + s, { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.line(x + s, y, x, y + s, { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.line(cx, y, cx, y + s, { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.line(x, cy, x + s, cy, { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.rect(x, y, s, s, { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
        return PT.svg(200, 200, body);
      },
    },

    // IMG_161: 2x5 rectangle grid, 6/10 shaded pink
    {
      id: 'TPL_IMG_161',
      img_ids: ['IMG_161'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 2], [0, 3], [1, 0], [1, 1], [1, 4]], fill: '#ffd6de' },
      variationParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [0, 2], [0, 4], [1, 1], [1, 2], [1, 4]], fill: '#bae6fd' },
      render(p, PT) {
        return PT.svg(290, 114, PT.fractionRectGrid(15, 15, 260, 84, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_162: UNIQUE / 전략 A (김밥 10개 삽화 -> 표준 원형 등분할/묶음 도형 SVG로 대체)
    {
      id: 'TPL_IMG_162',
      img_ids: ['IMG_162'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '김밥 10개 삽화 -> 표준 원형 등분할/묶음 도형 SVG로 대체',
      defaultParams: { total: 10, fill: '#f1f5f9', innerFill: '#e2e8f0' },
      variationParams: { total: 8, fill: '#dbeafe', innerFill: '#93c5fd' },
      render(p, PT) {
        const r = 13, gap = 7, padX = 14;
        const w = padX * 2 + p.total * (2 * r) + (p.total - 1) * gap;
        const h = 52;
        let body = '';
        for (let i = 0; i < p.total; i++) {
          const cx = padX + r + i * (2 * r + gap);
          const cy = h / 2;
          body += PT.circle(cx, cy, r, { fill: p.fill, stroke: '#1e293b', 'stroke-width': 1.8 });
          body += PT.circle(cx, cy, r * 0.45, { fill: p.innerFill, stroke: '#64748b', 'stroke-width': 1.0 });
        }
        return PT.svg(w, h, body);
      },
    },

    // IMG_163: Pair of regular pentagons (3/5 vs 4/5 shaded pink)
    {
      id: 'TPL_IMG_163',
      img_ids: ['IMG_163'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { leftShaded: [2, 3, 4], rightShaded: [0, 1, 2, 4], fill: '#ffd6de' },
      variationParams: { leftShaded: [0, 4], rightShaded: [0, 1, 4], fill: '#bbf7d0' },
      render(p, PT) {
        const body =
          PT.fractionPolygon(82, 86, 66, 5, p.leftShaded, { fill: p.fill }) +
          PT.fractionPolygon(248, 86, 66, 5, p.rightShaded, { fill: p.fill });
        return PT.svg(330, 166, body);
      },
    },

    // IMG_164: Number line 0..1 with circled Hangul labels ㉠~㉤
    {
      id: 'TPL_IMG_164',
      img_ids: ['IMG_164'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: {
        markers: [
          { tick: 1, ch: 'ㄱ' }, { tick: 3, ch: 'ㄴ' }, { tick: 4, ch: 'ㄷ' },
          { tick: 7, ch: 'ㄹ' }, { tick: 9, ch: 'ㅁ' },
        ],
      },
      variationParams: {
        markers: [
          { tick: 2, ch: 'ㄱ' }, { tick: 5, ch: 'ㄴ' }, { tick: 6, ch: 'ㄷ' },
          { tick: 8, ch: 'ㄹ' }, { tick: 9, ch: 'ㅁ' },
        ],
      },
      render(p, PT) {
        const w = 360, h = 76, x0 = 24, x1 = 336, y = 24;
        const span = x1 - x0;
        let body = PT.line(x0, y, x1, y, { stroke: '#111111', 'stroke-width': 1.8 });
        for (let i = 0; i <= 10; i++) {
          const x = x0 + (span * i) / 10;
          const isEnd = i === 0 || i === 10;
          const isHalf = i === 5;
          const th = isEnd ? 9 : isHalf ? 7 : 5;
          body += PT.line(x, y - th, x, y + th, { stroke: '#111111', 'stroke-width': isEnd ? 1.8 : 1.2 });
        }
        body += PT.textHalo(x0, y + 26, '0', { 'font-size': 14, 'font-weight': '700', halo: false });
        body += PT.textHalo(x1, y + 26, '1', { 'font-size': 14, 'font-weight': '700', halo: false });
        p.markers.forEach((m) => {
          const x = x0 + (span * m.tick) / 10;
          body += PT.circledHangul(x, y + 26, m.ch, { r: 10, fontSize: 11 });
        });
        return PT.svg(w, h, body);
      },
    },

    // IMG_165: Circle 10 sectors, 7/10 shaded sky blue
    {
      id: 'TPL_IMG_165',
      img_ids: ['IMG_165'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 10, shaded: [0, 4, 5, 6, 7, 8, 9], startDeg: -108, fill: '#a8ccf8' },
      variationParams: { parts: 10, shaded: [0, 1, 2, 3], startDeg: -90, fill: '#fca5a5' },
      render(p, PT) {
        return PT.svg(
          200,
          200,
          PT.fractionCircle(100, 100, 82, p.parts, p.shaded, {
            startDeg: p.startDeg,
            fill: p.fill,
          })
        );
      },
    },

    // IMG_166: Decimal strip 0..2, 1.5 shaded cyan
    {
      id: 'TPL_IMG_166',
      img_ids: ['IMG_166'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { totalCells: 20, shadedCells: 15, maxInt: 2, fill: '#b8eef5' },
      variationParams: { totalCells: 20, shadedCells: 13, maxInt: 2, fill: '#fde68a' },
      render(p, PT) {
        return PT.decimalStrip(p.totalCells, p.shadedCells, {
          maxInt: p.maxInt,
          cellW: 16,
          barH: 26,
          fill: p.fill,
        });
      },
    },

    // IMG_167: UNIQUE / 전략 A (쿠키 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_167',
      img_ids: ['IMG_167'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '쿠키 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체',
      defaultParams: { parts: 6, bgFill: '#fef3c7' },
      variationParams: { parts: 8, bgFill: '#e0f2fe' },
      render(p, PT) {
        return PT.svg(
          200,
          200,
          PT.fractionCircle(100, 100, 82, p.parts, [], {
            bgFill: p.bgFill,
            showCenterDot: true,
          })
        );
      },
    },

    // IMG_168: Equilateral triangle 9 sub-triangles, 3 inverted shaded yellow (3/9)
    {
      id: 'TPL_IMG_168',
      img_ids: ['IMG_168'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 3, shaded: [2, 5, 7], fill: '#ffe082' },
      variationParams: { rows: 3, shaded: [0, 2, 4, 6, 8], fill: '#bbf7d0' },
      render(p, PT) {
        return PT.svg(200, 178, PT.fractionTriGrid(100, 14, 168, p.rows, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_169: Square 4 horizontal strips, bottom 3 shaded yellow (3/4)
    {
      id: 'TPL_IMG_169',
      img_ids: ['IMG_169'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 4, cols: 1, shaded: [[1, 0], [2, 0], [3, 0]], fill: '#ffe082' },
      variationParams: { rows: 4, cols: 1, shaded: [[2, 0], [3, 0]], fill: '#bae6fd' },
      render(p, PT) {
        return PT.svg(180, 180, PT.fractionRectGrid(20, 20, 140, 140, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_170: Square 2x2 grid, bottom 2 shaded yellow (2/4)
    {
      id: 'TPL_IMG_170',
      img_ids: ['IMG_170'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 2, shaded: [[1, 0], [1, 1]], fill: '#ffe082' },
      variationParams: { rows: 2, cols: 2, shaded: [[0, 0], [1, 0], [1, 1]], fill: '#fbcfe8' },
      render(p, PT) {
        return PT.svg(180, 180, PT.fractionRectGrid(20, 20, 140, 140, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_171: Square divided into 4 equal-area triangles (3/4 shaded yellow)
    {
      id: 'TPL_IMG_171',
      img_ids: ['IMG_171'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { shaded: [0, 1, 2], fill: '#ffe082' },
      variationParams: { shaded: [1, 2], fill: '#bbf7d0' },
      render(p, PT) {
        const x = 20, y = 20, s = 140;
        const TL = [x, y], TR = [x + s, y], BL = [x, y + s], BR = [x + s, y + s];
        const ML = [x, y + s / 2], MR = [x + s, y + s / 2];
        // 0: top-right (TL, TR, MR), 1: mid-upper (TL, MR, ML), 2: mid-lower (ML, MR, BL), 3: bot-right (BL, MR, BR)
        const tris = [[TL, TR, MR], [TL, MR, ML], [ML, MR, BL], [BL, MR, BR]];
        let body = PT.rect(x, y, s, s, { fill: '#ffffff', stroke: 'none' });
        p.shaded.forEach((i) => {
          body += PT.polygon(tris[i], { fill: p.fill, stroke: 'none' });
        });
        body += PT.line(TL[0], TL[1], MR[0], MR[1], { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.line(BL[0], BL[1], MR[0], MR[1], { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.line(ML[0], ML[1], MR[0], MR[1], { stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '6,4' });
        body += PT.rect(x, y, s, s, { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
        return PT.svg(180, 180, body);
      },
    },

    // IMG_172: UNIQUE / 전략 A (쿠키 조각 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_172',
      img_ids: ['IMG_172'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '쿠키 조각 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체',
      defaultParams: {
        circles: [
          { parts: 8, missing: [1, 2, 3], fill: '#fde68a' },
          { parts: 8, missing: [0, 1, 2, 3], fill: '#fde68a' },
          { parts: 8, missing: [1, 2], fill: '#fde68a' },
        ],
      },
      variationParams: {
        circles: [
          { parts: 6, missing: [1, 2], fill: '#bae6fd' },
          { parts: 8, missing: [0, 1, 2, 3, 4], fill: '#bae6fd' },
          { parts: 6, missing: [1], fill: '#bae6fd' },
        ],
      },
      render(p, PT) {
        const r = 46, gap = 26, padX = 16;
        const n = p.circles.length;
        const w = padX * 2 + n * (2 * r) + (n - 1) * gap;
        const h = 116;
        let body = '';
        p.circles.forEach((c, idx) => {
          const cx = padX + r + idx * (2 * r + gap);
          const cy = h / 2;
          const missingSet = new Set(c.missing);
          const present = [];
          for (let i = 0; i < c.parts; i++) {
            if (!missingSet.has(i)) present.push(i);
          }
          body += PT.fractionCircle(cx, cy, r, c.parts, present, {
            fill: c.fill,
            missingIndices: c.missing,
            dash: '4,3',
          });
        });
        return PT.svg(w, h, body);
      },
    },

    // IMG_173: 2x5 rectangle grid, 4/10 shaded cyan
    {
      id: 'TPL_IMG_173',
      img_ids: ['IMG_173'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [1, 0], [1, 1]], fill: '#b8eef5' },
      variationParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 1], [1, 2]], fill: '#fed7aa' },
      render(p, PT) {
        return PT.svg(290, 114, PT.fractionRectGrid(15, 15, 260, 84, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_174: UNIQUE / 전략 C (약도/노선도(지수·지한·현지·태수네 집) -> 표준 SVG 노선도 도식으로 재설계)
    {
      id: 'TPL_IMG_174',
      img_ids: ['IMG_174'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 C',
      replacement_plan: '약도/노선도(지수·지한·현지·태수네 집) -> 표준 SVG 노선도 도식으로 재설계',
      defaultParams: {
        leftName: '지수네 집',
        centerName: '지한이네 집',
        rightName: '태수네 집',
        bottomName: '현지네 집',
        dLeft: '3.2 km',
        dRight: '2.1 km',
        dBottom: '1.7 km',
      },
      variationParams: {
        leftName: '민지네 집',
        centerName: '서준이네 집',
        rightName: '하윤이네 집',
        bottomName: '도윤이네 집',
        dLeft: '2.8 km',
        dRight: '1.9 km',
        dBottom: '1.4 km',
      },
      render(p, PT) {
        const w = 360, h = 178;
        const L = [48, 52], C = [194, 68], R = [312, 48], B = [174, 144];
        let body = '';
        // Route lines
        body += PT.line(L[0], L[1], C[0], C[1], { stroke: '#475569', 'stroke-width': 2.4, 'stroke-dasharray': '6,4' });
        body += PT.line(C[0], C[1], R[0], R[1], { stroke: '#475569', 'stroke-width': 2.4, 'stroke-dasharray': '6,4' });
        body += PT.line(C[0], C[1], B[0], B[1], { stroke: '#475569', 'stroke-width': 2.4 });
        // Distance labels with 2-layer halo
        body += PT.textHalo((L[0] + C[0]) / 2, (L[1] + C[1]) / 2 - 14, p.dLeft, { 'font-size': 12.5, 'font-weight': '700' });
        body += PT.textHalo((C[0] + R[0]) / 2 + 4, (C[1] + R[1]) / 2 + 16, p.dRight, { 'font-size': 12.5, 'font-weight': '700' });
        body += PT.textHalo((C[0] + B[0]) / 2 + 28, (C[1] + B[1]) / 2 + 4, p.dBottom, { 'font-size': 12.5, 'font-weight': '700' });
        // Standard geometric station nodes (no illustrated houses)
        const nodes = [
          { pt: L, name: p.leftName, color: '#3b82f6', dy: 22 },
          { pt: C, name: p.centerName, color: '#ef4444', dy: -22 },
          { pt: R, name: p.rightName, color: '#10b981', dy: 22 },
          { pt: B, name: p.bottomName, color: '#f59e0b', dy: 21 },
        ];
        nodes.forEach((n) => {
          body += PT.circle(n.pt[0], n.pt[1], 10, { fill: '#ffffff', stroke: n.color, 'stroke-width': 3 });
          body += PT.circle(n.pt[0], n.pt[1], 4, { fill: n.color, stroke: 'none' });
          body += PT.textHalo(n.pt[0], n.pt[1] + n.dy, n.name, { 'font-size': 12, 'font-weight': '700' });
        });
        return PT.svg(w, h, body);
      },
    },

    // IMG_175: UNIQUE / 전략 A (피자 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_175',
      img_ids: ['IMG_175'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '피자 분수 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체',
      defaultParams: { parts: 4, startDeg: -90, bgFill: '#fef9c3', dashColor: '#2563eb' },
      variationParams: { parts: 4, startDeg: -45, bgFill: '#e0f2fe', dashColor: '#2563eb' },
      render(p, PT) {
        return PT.svg(
          200,
          200,
          PT.fractionCircle(100, 100, 82, p.parts, [], {
            startDeg: p.startDeg,
            bgFill: p.bgFill,
            dashColor: p.dashColor,
            dashWidth: 2.2,
            dash: '7,4',
          })
        );
      },
    },

    // IMG_176: UNIQUE / 전략 A (피자 등분할 삽화(불균등 4분할) -> 표준 원형 도형 SVG로 대체)
    {
      id: 'TPL_IMG_176',
      img_ids: ['IMG_176'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '피자 등분할 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체',
      defaultParams: { mode: 'chords_triangle', bgFill: '#fef9c3', dashColor: '#2563eb' },
      variationParams: { mode: 'parallel_vertical', bgFill: '#fce7f3', dashColor: '#2563eb' },
      render(p, PT) {
        const cx = 100, cy = 100, r = 82;
        let body = PT.circle(cx, cy, r, { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        const ptOn = (deg) => {
          const a = (deg * Math.PI) / 180;
          return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
        };
        if (p.mode === 'chords_triangle') {
          // 3 chords forming 4 unequal pieces (matching IMG_176)
          const p1 = ptOn(-85), p2 = ptOn(145), p3 = ptOn(-25), p4 = ptOn(85);
          body += PT.line(p1[0], p1[1], p2[0], p2[1], { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
          body += PT.line(p2[0], p2[1], p3[0], p3[1], { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
          body += PT.line(p3[0], p3[1], p4[0], p4[1], { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
        } else {
          [-0.48, 0.0, 0.48].forEach((frac) => {
            const d = frac * r;
            const ch = Math.sqrt(Math.max(0, r * r - d * d));
            body += PT.line(cx + d, cy - ch, cx + d, cy + ch, {
              stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4',
            });
          });
        }
        return PT.svg(200, 200, body);
      },
    },

    // IMG_177: UNIQUE / 전략 A (피자 대각선 4등분 -> 표준 원형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_177',
      img_ids: ['IMG_177'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '피자 등분할 삽화 -> 표준 원형 등분할 분수 도형 SVG로 대체',
      defaultParams: { parts: 4, startDeg: -45, bgFill: '#fef9c3', dashColor: '#2563eb' },
      variationParams: { parts: 4, startDeg: -60, bgFill: '#dcfce7', dashColor: '#2563eb' },
      render(p, PT) {
        return PT.svg(
          200,
          200,
          PT.fractionCircle(100, 100, 82, p.parts, [], {
            startDeg: p.startDeg,
            bgFill: p.bgFill,
            dashColor: p.dashColor,
            dashWidth: 2.2,
            dash: '7,4',
          })
        );
      },
    },

    // IMG_178: UNIQUE / 전략 A (사각 피자 등분할 -> 표준 직사각형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_178',
      img_ids: ['IMG_178'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '사각 피자 등분할 삽화 -> 표준 직사각형 등분할 분수 도형 SVG로 대체',
      defaultParams: { diagDir: 1, bgFill: '#fef9c3', dashColor: '#2563eb' },
      variationParams: { diagDir: -1, bgFill: '#e0e7ff', dashColor: '#2563eb' },
      render(p, PT) {
        const x = 18, y = 18, w = 204, h = 152, mx = x + w / 2;
        let body = PT.rect(x, y, w, h, { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        body += PT.line(mx, y, mx, y + h, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
        if (p.diagDir === 1) {
          body += PT.line(x, y, mx, y + h, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
          body += PT.line(mx, y, x + w, y + h, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
        } else {
          body += PT.line(x, y + h, mx, y, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
          body += PT.line(mx, y + h, x + w, y, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
        }
        return PT.svg(240, 188, body);
      },
    },

    // IMG_179: UNIQUE / 전략 A (사각 피자 가로 4등분 -> 표준 직사각형 등분할 분수 도형 SVG로 대체)
    {
      id: 'TPL_IMG_179',
      img_ids: ['IMG_179'],
      unit: '3-1 6단원',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '사각 피자 등분할 삽화 -> 표준 직사각형 등분할 분수 도형 SVG로 대체',
      defaultParams: { orientation: 'horizontal', parts: 4, bgFill: '#fef9c3', dashColor: '#2563eb' },
      variationParams: { orientation: 'vertical', parts: 4, bgFill: '#dcfce7', dashColor: '#2563eb' },
      render(p, PT) {
        const x = 18, y = 18, w = 204, h = 152;
        let body = PT.rect(x, y, w, h, { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        for (let i = 1; i < p.parts; i++) {
          if (p.orientation === 'horizontal') {
            const yy = y + (h * i) / p.parts;
            body += PT.line(x, yy, x + w, yy, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
          } else {
            const xx = x + (w * i) / p.parts;
            body += PT.line(xx, y, xx, y + h, { stroke: p.dashColor, 'stroke-width': 2.2, 'stroke-dasharray': '7,4' });
          }
        }
        return PT.svg(240, 188, body);
      },
    },
  ];

  global.PT_TEMPLATES_B3_PART1 = TEMPLATES_PART1;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATES_PART1;
  }
})(typeof window !== 'undefined' ? window : globalThis);

  };

  __mods["stage2/B3/templates_b3_part2.js"] = function(module, exports, require) {
(function (global) {
  'use strict';

  const TEMPLATES_PART2 = [
    // IMG_180: 2x3 rectangle grid, 2/6 shaded peach
    {
      id: 'TPL_IMG_180',
      img_ids: ['IMG_180'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 3, shaded: [[0, 2], [1, 0]], fill: '#ffe0b2' },
      variationParams: { rows: 2, cols: 3, shaded: [[0, 0], [0, 2], [1, 1]], fill: '#bae6fd' },
      render(p, PT) {
        return PT.svg(210, 150, PT.fractionRectGrid(18, 18, 174, 114, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_181: Regular pentagon 5 equal triangles, 2/5 shaded peach
    {
      id: 'TPL_IMG_181',
      img_ids: ['IMG_181'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { shaded: [1, 2], fill: '#ffe0b2' },
      variationParams: { shaded: [0, 1, 2], fill: '#bbf7d0' },
      render(p, PT) {
        return PT.svg(190, 184, PT.fractionPolygon(95, 96, 76, 5, p.shaded, { fill: p.fill, showCenterDot: true }));
      },
    },

    // IMG_182: Rectangle 5 equal vertical strips, 2/5 shaded peach
    {
      id: 'TPL_IMG_182',
      img_ids: ['IMG_182'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { cols: 5, shaded: [[0, 1], [0, 3]], fill: '#ffe0b2' },
      variationParams: { cols: 5, shaded: [[0, 0], [0, 2], [0, 4]], fill: '#fbcfe8' },
      render(p, PT) {
        return PT.svg(230, 136, PT.fractionRectGrid(15, 18, 200, 100, 1, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_183: Equilateral triangle 4 parts, 2/4 shaded peach (bottom-left & bottom-right)
    {
      id: 'TPL_IMG_183',
      img_ids: ['IMG_183'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, shaded: [1, 3], fill: '#ffe0b2' },
      variationParams: { rows: 2, shaded: [0, 1], fill: '#bae6fd' },
      render(p, PT) {
        return PT.svg(200, 176, PT.fractionTriGrid(100, 14, 164, p.rows, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_184: Circle 5 equal sectors, 2/5 shaded peach
    {
      id: 'TPL_IMG_184',
      img_ids: ['IMG_184'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 5, shaded: [1, 4], fill: '#ffe0b2' },
      variationParams: { parts: 5, shaded: [0, 2, 3], fill: '#c7d2fe' },
      render(p, PT) {
        return PT.svg(190, 190, PT.fractionCircle(95, 95, 76, p.parts, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_185: 3-strip horizontal rectangle (2/3 shaded red like flag)
    {
      id: 'TPL_IMG_185',
      img_ids: ['IMG_185'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 3, shaded: [[0, 0], [2, 0]], fill: '#cc1818' },
      variationParams: { rows: 4, shaded: [[0, 0], [2, 0], [3, 0]], fill: '#2563eb' },
      render(p, PT) {
        return PT.svg(210, 140, PT.fractionRectGrid(20, 20, 170, 100, p.rows, 1, p.shaded, { fill: p.fill, solidGrid: true }));
      },
    },

    // IMG_186: Blank rectangle divided into 5 equal vertical strips
    {
      id: 'TPL_IMG_186',
      img_ids: ['IMG_186'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { cols: 5 },
      variationParams: { cols: 6 },
      render(p, PT) {
        return PT.svg(280, 136, PT.fractionRectGrid(15, 18, 250, 100, 1, p.cols, [], { bgFill: '#ffffff' }));
      },
    },

    // IMG_187: Decimal strip 0..1, 0.5 shaded light green
    {
      id: 'TPL_IMG_187',
      img_ids: ['IMG_187'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { totalCells: 10, shadedCells: 5, fill: '#d1f2c4' },
      variationParams: { totalCells: 10, shadedCells: 3, fill: '#bae6fd' },
      render(p, PT) {
        return PT.decimalStrip(p.totalCells, p.shadedCells, { maxInt: 1, cellW: 28, barH: 26, fill: p.fill });
      },
    },

    // IMG_188: Decimal strip 0..1, 0.8 shaded light green
    {
      id: 'TPL_IMG_188',
      img_ids: ['IMG_188'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { totalCells: 10, shadedCells: 8, fill: '#d1f2c4' },
      variationParams: { totalCells: 10, shadedCells: 6, fill: '#fde68a' },
      render(p, PT) {
        return PT.decimalStrip(p.totalCells, p.shadedCells, { maxInt: 1, cellW: 28, barH: 26, fill: p.fill });
      },
    },

    // IMG_189: 3 colored number cards [5, 9, 2]
    {
      id: 'TPL_IMG_189',
      img_ids: ['IMG_189'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { digits: [5, 9, 2] },
      variationParams: { digits: [4, 7, 1] },
      render(p, PT) {
        return PT.numberCards(p.digits);
      },
    },

    // IMG_190: Pale-yellow circle 4 equal quarters
    {
      id: 'TPL_IMG_190',
      img_ids: ['IMG_190'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 4, startDeg: -90, bgFill: '#ffff99' },
      variationParams: { parts: 4, startDeg: -45, bgFill: '#fef08a' },
      render(p, PT) {
        return PT.svg(200, 200, PT.fractionCircle(100, 100, 82, p.parts, [], { startDeg: p.startDeg, bgFill: p.bgFill }));
      },
    },

    // IMG_191: Pale-yellow equilateral triangle divided into 3 unequal parts by vertical dashed lines
    {
      id: 'TPL_IMG_191',
      img_ids: ['IMG_191'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { bgFill: '#ffff99', mode: 'vertical_unequal' },
      variationParams: { bgFill: '#fef08a', mode: 'horizontal_unequal' },
      render(p, PT) {
        const cx = 110, topY = 18, side = 176;
        const h = (side * Math.sqrt(3)) / 2;
        const A = [cx, topY], B = [cx - side / 2, topY + h], C = [cx + side / 2, topY + h];
        let body = PT.polygon([A, B, C], { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        if (p.mode === 'vertical_unequal') {
          // 3 vertical dashed lines at 0.25, 0.50, 0.75 of base (4 unequal regions)
          [0.25, 0.50, 0.75].forEach((frac) => {
            const xx = B[0] + side * frac;
            const distEdge = Math.min(frac, 1 - frac);
            const yy = B[1] - h * (distEdge / 0.5);
            body += PT.line(xx, yy, xx, B[1], { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          });
        } else {
          [0.36, 0.70].forEach((f) => {
            const yy = topY + h * f;
            const halfW = (side * f) / 2;
            body += PT.line(cx - halfW, yy, cx + halfW, yy, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          });
        }
        return PT.svg(220, 190, body);
      },
    },

    // IMG_192: Pale-yellow square divided into 6 unequal rectangles
    {
      id: 'TPL_IMG_192',
      img_ids: ['IMG_192'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { bgFill: '#ffff99', xs: [0.30], ys: [0.35, 0.68] },
      variationParams: { bgFill: '#fef08a', xs: [0.65], ys: [0.28, 0.72] },
      render(p, PT) {
        const x = 22, y = 22, s = 156;
        let body = PT.rect(x, y, s, s, { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        p.xs.forEach((fx) => {
          body += PT.line(x + s * fx, y, x + s * fx, y + s, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        });
        p.ys.forEach((fy) => {
          body += PT.line(x, y + s * fy, x + s, y + s * fy, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        });
        return PT.svg(200, 200, body);
      },
    },

    // IMG_193: Pale-yellow 2:1 rectangle divided into 4 equal right triangles
    {
      id: 'TPL_IMG_193',
      img_ids: ['IMG_193'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { bgFill: '#ffff99', diagDir: 1 },
      variationParams: { bgFill: '#fef08a', diagDir: -1 },
      render(p, PT) {
        const x = 18, y = 20, w = 224, h = 116, mx = x + w / 2;
        let body = PT.rect(x, y, w, h, { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        body += PT.line(mx, y, mx, y + h, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        if (p.diagDir === 1) {
          body += PT.line(x, y + h, mx, y, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          body += PT.line(mx, y + h, x + w, y, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        } else {
          body += PT.line(x, y, mx, y + h, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
          body += PT.line(mx, y, x + w, y + h, { stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4' });
        }
        return PT.svg(260, 156, body);
      },
    },

    // IMG_194: Pale-yellow circle divided into 4 unequal sectors by 2 crossing dashed diameters
    {
      id: 'TPL_IMG_194',
      img_ids: ['IMG_194'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { bgFill: '#ffff99', anglesDeg: [-32, 32] },
      variationParams: { bgFill: '#fef08a', anglesDeg: [-24, 24] },
      render(p, PT) {
        const cx = 100, cy = 100, r = 82;
        let body = PT.circle(cx, cy, r, { fill: p.bgFill, stroke: '#111111', 'stroke-width': 2.2 });
        p.anglesDeg.forEach((deg) => {
          const a = (deg * Math.PI) / 180;
          body += PT.line(cx - r * Math.cos(a), cy - r * Math.sin(a), cx + r * Math.cos(a), cy + r * Math.sin(a), {
            stroke: '#111111', 'stroke-width': 1.8, 'stroke-dasharray': '6,4',
          });
        });
        return PT.svg(200, 200, body);
      },
    },

    // IMG_195: Equilateral triangle 4 parts, top 1/4 shaded cyan
    {
      id: 'TPL_IMG_195',
      img_ids: ['IMG_195'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, shaded: [0], fill: '#88f7f7' },
      variationParams: { rows: 2, shaded: [2], fill: '#fed7aa' },
      render(p, PT) {
        return PT.svg(200, 176, PT.fractionTriGrid(100, 14, 164, p.rows, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_196: Circle 6 equal sectors, 2/6 shaded mint green
    {
      id: 'TPL_IMG_196',
      img_ids: ['IMG_196'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 6, shaded: [0, 5], fill: '#5ef29e' },
      variationParams: { parts: 6, shaded: [0], fill: '#93c5fd' },
      render(p, PT) {
        return PT.svg(200, 200, PT.fractionCircle(100, 100, 82, p.parts, p.shaded, { fill: p.fill, showCenterDot: true }));
      },
    },

    // IMG_197: Circle 6 equal sectors, 3/6 shaded mint green
    {
      id: 'TPL_IMG_197',
      img_ids: ['IMG_197'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 6, shaded: [0, 1, 5], fill: '#5ef29e' },
      variationParams: { parts: 6, shaded: [0, 1, 2, 5], fill: '#fca5a5' },
      render(p, PT) {
        return PT.svg(200, 200, PT.fractionCircle(100, 100, 82, p.parts, p.shaded, { fill: p.fill, showCenterDot: true }));
      },
    },

    // IMG_198: Circle 6 equal sectors, 4/6 shaded mint green
    {
      id: 'TPL_IMG_198',
      img_ids: ['IMG_198'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 6, shaded: [0, 1, 2, 5], fill: '#5ef29e' },
      variationParams: { parts: 6, shaded: [0, 1, 2, 3, 5], fill: '#fde68a' },
      render(p, PT) {
        return PT.svg(200, 200, PT.fractionCircle(100, 100, 82, p.parts, p.shaded, { fill: p.fill, showCenterDot: true }));
      },
    },

    // IMG_199: Circle 10 equal sectors, 2/10 shaded lavender
    {
      id: 'TPL_IMG_199',
      img_ids: ['IMG_199'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { parts: 10, shaded: [0, 1], fill: '#a29bfe' },
      variationParams: { parts: 10, shaded: [0, 1, 2, 3, 4, 5], fill: '#93c5fd' },
      render(p, PT) {
        return PT.svg(200, 200, PT.fractionCircle(100, 100, 82, p.parts, p.shaded, { fill: p.fill, showCenterDot: true }));
      },
    },

    // IMG_200: 2x5 rectangle grid, 3/10 shaded light pink
    {
      id: 'TPL_IMG_200',
      img_ids: ['IMG_200'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [0, 2]], fill: '#ffc4f0' },
      variationParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [0, 2], [0, 3]], fill: '#bae6fd' },
      render(p, PT) {
        return PT.svg(290, 114, PT.fractionRectGrid(15, 15, 260, 84, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_201: 2x5 rectangle grid, 7/10 shaded light pink
    {
      id: 'TPL_IMG_201',
      img_ids: ['IMG_201'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0], [1, 1]], fill: '#ffc4f0' },
      variationParams: { rows: 2, cols: 5, shaded: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0]], fill: '#bbf7d0' },
      render(p, PT) {
        return PT.svg(290, 114, PT.fractionRectGrid(15, 15, 260, 84, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_202: Number line 0..3 with red upward arrow at 2.4
    {
      id: 'TPL_IMG_202',
      img_ids: ['IMG_202'],
      unit: '3-1 6단원',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { maxInt: 3, targetVal: 2.4, arrowColor: '#e53935' },
      variationParams: { maxInt: 3, targetVal: 1.7, arrowColor: '#2563eb' },
      render(p, PT) {
        const w = 380, h = 76, x0 = 20, x1 = 360, y = 26;
        const span = x1 - x0;
        const totalTicks = p.maxInt * 10;
        let body = PT.line(x0, y, x1, y, { stroke: '#111111', 'stroke-width': 1.8 });
        for (let i = 0; i <= totalTicks; i++) {
          const x = x0 + (span * i) / totalTicks;
          const isMajor = i % 10 === 0;
          const isHalf = i % 5 === 0 && !isMajor;
          const th = isMajor ? 9 : isHalf ? 6.5 : 4;
          body += PT.line(x, y - th, x, y + th, { stroke: '#111111', 'stroke-width': isMajor ? 1.8 : 1.1 });
          if (isMajor) {
            body += PT.textHalo(x, y + 22, String(i / 10), { 'font-size': 13, 'font-weight': '700', halo: false });
          }
        }
        const ax = x0 + (span * p.targetVal) / p.maxInt;
        body += PT.line(ax, y + 34, ax, y + 12, { stroke: p.arrowColor, 'stroke-width': 2.2 });
        body += PT.arrowHead(ax, y + 9, -90, 7, p.arrowColor);
        return PT.svg(w, h, body);
      },
    },

    // IMG_203: UNIQUE / 전략 A (10개씩 묶인 막대 삽화 -> 표준 수모형/십진 막대 SVG로 대체)
    {
      id: 'TPL_IMG_203',
      img_ids: ['IMG_203'],
      unit: '3-1 기말평가A',
      classification: 'UNIQUE',
      strategy: '전략 A',
      replacement_plan: '10개씩 묶인 막대 삽화 -> 표준 수모형/십진 막대 SVG로 대체',
      defaultParams: { count: 3, fill: '#93c5fd' },
      variationParams: { count: 4, fill: '#86efac' },
      render(p, PT) {
        return PT.baseTenRods(p.count, { fill: p.fill });
      },
    },

    // IMG_204: UNIQUE / 전략 C (약도/노선도(학교-경찰서-은행-우체국) -> 표준 SVG 노선도 도식으로 재설계)
    {
      id: 'TPL_IMG_204',
      img_ids: ['IMG_204'],
      unit: '3-1 기말평가A',
      classification: 'UNIQUE',
      strategy: '전략 C',
      replacement_plan: '약도/노선도(학교-경찰서-은행-우체국) -> 표준 SVG 노선도 도식으로 재설계',
      defaultParams: {
        places: ['학교', '경찰서', '은행', '우체국'],
        unitDist: '약 500 m',
      },
      variationParams: {
        places: ['학교', '도서관', '공원', '박물관'],
        unitDist: '약 400 m',
      },
      render(p, PT) {
        const w = 380, h = 112;
        const x0 = 42, x1 = 338, y = 42;
        const n = p.places.length;
        const step = (x1 - x0) / (n - 1);
        const colors = ['#2563eb', '#0891b2', '#d97706', '#dc2626'];
        let body = PT.line(x0, y, x1, y, { stroke: '#334155', 'stroke-width': 3 });
        // Dashed measurement arc between 1st and 2nd node
        const midX = x0 + step / 2;
        body += PT.path(`M ${PT.f(x0)} ${PT.f(y + 12)} Q ${PT.f(midX)} ${PT.f(y + 52)} ${PT.f(x0 + step)} ${PT.f(y + 12)}`, {
          stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5,3',
        });
        body += PT.textHalo(midX, y + 48, p.unitDist, { 'font-size': 12.5, 'font-weight': '700' });
        p.places.forEach((name, i) => {
          const x = x0 + i * step;
          const col = colors[i % colors.length];
          body += PT.circle(x, y, 9, { fill: '#ffffff', stroke: col, 'stroke-width': 3 });
          body += PT.circle(x, y, 3.5, { fill: col, stroke: 'none' });
          body += PT.textHalo(x, y - 22, name, { 'font-size': 13, 'font-weight': '700' });
        });
        return PT.svg(w, h, body);
      },
    },

    // IMG_205: Circle with 3 chords labeled ㉠, ㉡, ㉢
    {
      id: 'TPL_IMG_205',
      img_ids: ['IMG_205'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { anchorDeg: 180, targets: [{ deg: -48, ch: 'ㄱ' }, { deg: 0, ch: 'ㄴ' }, { deg: 52, ch: 'ㄷ' }] },
      variationParams: { anchorDeg: -90, targets: [{ deg: 145, ch: 'ㄱ' }, { deg: 90, ch: 'ㄴ' }, { deg: 35, ch: 'ㄷ' }] },
      render(p, PT) {
        const cx = 104, cy = 104, r = 74;
        const ptOn = (deg, rad) => {
          const a = (deg * Math.PI) / 180;
          return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
        };
        const A = ptOn(p.anchorDeg, r);
        let body = PT.circle(cx, cy, r, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2.0 });
        p.targets.forEach((t) => {
          const B = ptOn(t.deg, r);
          const L = ptOn(t.deg, r + 18);
          body += PT.line(A[0], A[1], B[0], B[1], { stroke: '#111111', 'stroke-width': 1.7 });
          body += PT.circledHangul(L[0], L[1], t.ch, { r: 10.5, fontSize: 12 });
        });
        return PT.svg(220, 212, body);
      },
    },

    // IMG_206: 5 small gray-shaded fraction shapes (2 on top, 3 on bottom)
    {
      id: 'TPL_IMG_206',
      img_ids: ['IMG_206'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: {
        c4: [0, 3],
        tri9: [0, 1, 2, 3],
        hex6: [0, 1, 2, 3],
        c8: [0, 1, 3, 4, 5, 6, 7],
        rect6: [[0, 0], [1, 1], [2, 0]],
        fill: '#cbd5e1',
      },
      variationParams: {
        c4: [0],
        tri9: [0, 2, 4, 6, 8],
        hex6: [0, 3],
        c8: [0, 1, 2, 3, 4],
        rect6: [[0, 0], [0, 1], [1, 1], [2, 0]],
        fill: '#bae6fd',
      },
      render(p, PT) {
        let body = '';
        // Top row: circle 4 (①), triangle 9 (②)
        body += PT.fractionCircle(54, 46, 34, 4, p.c4, { fill: p.fill, strokeWidth: 1.5, dash: '3,2' });
        body += PT.textHalo(54, 92, '①', { 'font-size': 13, 'font-weight': '700' });
        body += PT.fractionTriGrid(180, 14, 70, 3, p.tri9, { fill: p.fill, strokeWidth: 1.5, dash: '3,2' });
        body += PT.textHalo(180, 92, '②', { 'font-size': 13, 'font-weight': '700' });
        // Bottom row: hexagon 6 (③), circle 8 (④), 3x2 rect (⑤)
        body += PT.fractionPolygon(54, 142, 34, 6, p.hex6, { startDeg: 0, fill: p.fill, strokeWidth: 1.5, dash: '3,2' });
        body += PT.textHalo(54, 188, '③', { 'font-size': 13, 'font-weight': '700' });
        body += PT.fractionCircle(180, 142, 34, 8, p.c8, { fill: p.fill, strokeWidth: 1.5, dash: '3,2' });
        body += PT.textHalo(180, 188, '④', { 'font-size': 13, 'font-weight': '700' });
        body += PT.fractionRectGrid(272, 110, 62, 62, 3, 2, p.rect6, { fill: p.fill, strokeWidth: 1.5, dash: '3,2' });
        body += PT.textHalo(303, 188, '⑤', { 'font-size': 13, 'font-weight': '700' });
        return PT.svg(354, 200, body);
      },
    },

    // IMG_207: 2x4 rectangle grid, 5/8 shaded gray
    {
      id: 'TPL_IMG_207',
      img_ids: ['IMG_207'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 4, shaded: [[0, 1], [0, 2], [1, 0], [1, 1], [1, 3]], fill: '#cbd5e1' },
      variationParams: { rows: 2, cols: 4, shaded: [[0, 0], [0, 3], [1, 2]], fill: '#fde68a' },
      render(p, PT) {
        return PT.svg(270, 130, PT.fractionRectGrid(15, 15, 240, 100, p.rows, p.cols, p.shaded, { fill: p.fill }));
      },
    },

    // IMG_208: 4 colored number cards [8, 1, 4, 7]
    {
      id: 'TPL_IMG_208',
      img_ids: ['IMG_208'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { digits: [8, 1, 4, 7] },
      variationParams: { digits: [6, 2, 5, 9] },
      render(p, PT) {
        return PT.numberCards(p.digits);
      },
    },

    // IMG_209: UNIQUE / 전략 C (약도/노선도(도서관-준화네 집-체육관) -> 표준 SVG 노선도 도식으로 재설계)
    {
      id: 'TPL_IMG_209',
      img_ids: ['IMG_209'],
      unit: '3-1 기말평가A',
      classification: 'UNIQUE',
      strategy: '전략 C',
      replacement_plan: '약도/노선도(도서관-준화네 집-체육관) -> 표준 SVG 노선도 도식으로 재설계',
      defaultParams: {
        leftPlace: '도서관',
        centerPlace: '준화네 집',
        rightPlace: '체육관',
        leftDist: '0.9 km',
        rightFracNum: 8,
        rightFracDen: 10,
      },
      variationParams: {
        leftPlace: '서점',
        centerPlace: '민수네 집',
        rightPlace: '수영장',
        leftDist: '0.7 km',
        rightFracNum: 9,
        rightFracDen: 10,
      },
      render(p, PT) {
        const w = 380, h = 126;
        const xL = 44, xC = 198, xR = 336, y = 44;
        let body = PT.line(xL, y, xR, y, { stroke: '#334155', 'stroke-width': 3 });
        // Left dashed arc
        const midL = (xL + xC) / 2;
        body += PT.path(`M ${xL} ${y + 10} Q ${midL} ${y + 52} ${xC} ${y + 10}`, {
          stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5,3',
        });
        body += PT.textHalo(midL, y + 48, p.leftDist, { 'font-size': 13, 'font-weight': '700' });
        // Right dashed arc with stacked fraction + km
        const midR = (xC + xR) / 2;
        body += PT.path(`M ${xC} ${y + 10} Q ${midR} ${y + 52} ${xR} ${y + 10}`, {
          stroke: '#475569', 'stroke-width': 1.5, 'stroke-dasharray': '5,3',
        });
        body += PT.fraction(midR - 14, y + 50, p.rightFracNum, p.rightFracDen, { fontSize: 12, barWidth: 18, halo: true });
        body += PT.textHalo(midR + 12, y + 50, 'km', { 'font-size': 12.5, 'font-weight': '700' });
        // Nodes
        const nodes = [
          { x: xL, name: p.leftPlace, col: '#2563eb' },
          { x: xC, name: p.centerPlace, col: '#ef4444' },
          { x: xR, name: p.rightPlace, col: '#10b981' },
        ];
        nodes.forEach((n) => {
          body += PT.circle(n.x, y, 9.5, { fill: '#ffffff', stroke: n.col, 'stroke-width': 3 });
          body += PT.circle(n.x, y, 3.5, { fill: n.col, stroke: 'none' });
          body += PT.textHalo(n.x, y - 22, n.name, { 'font-size': 13, 'font-weight': '700' });
        });
        return PT.svg(w, h, body);
      },
    },

    // IMG_210: L-shaped 3-square green polyomino
    {
      id: 'TPL_IMG_210',
      img_ids: ['IMG_210'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { shape: 'L', fill: '#bbf7c0' },
      variationParams: { shape: 'bar', fill: '#bae6fd' },
      render(p, PT) {
        if (p.shape === 'L') {
          const s = 74, ox = 22, oy = 18;
          const outline = [
            [ox, oy], [ox + s, oy], [ox + s, oy + s],
            [ox + 2 * s, oy + s], [ox + 2 * s, oy + 2 * s], [ox, oy + 2 * s],
          ];
          let body = PT.polygon(outline, { fill: p.fill, stroke: 'none' });
          body += PT.line(ox, oy + s, ox + s, oy + s, { stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '6,4' });
          body += PT.line(ox + s, oy + s, ox + s, oy + 2 * s, { stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '6,4' });
          body += PT.polygon(outline, { fill: 'none', stroke: '#111111', 'stroke-width': 2.2 });
          return PT.svg(192, 184, body);
        } else {
          return PT.svg(88, 88, PT.fractionRectGrid(16, 16, 56, 56, 1, 1, [[0, 0]], { fill: p.fill }));
        }
      },
    },

    // IMG_211: Blank 2x4 rectangle grid (8 equal squares)
    {
      id: 'TPL_IMG_211',
      img_ids: ['IMG_211'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 4 },
      variationParams: { rows: 2, cols: 5 },
      render(p, PT) {
        const cell = 56;
        const w = p.cols * cell + 30;
        const h = p.rows * cell + 30;
        return PT.svg(w, h, PT.fractionRectGrid(15, 15, p.cols * cell, p.rows * cell, p.rows, p.cols, [], { bgFill: '#ffffff' }));
      },
    },

    // IMG_212: Blank 2x3 rectangle grid (6 equal squares)
    {
      id: 'TPL_IMG_212',
      img_ids: ['IMG_212'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { rows: 2, cols: 3 },
      variationParams: { rows: 3, cols: 3 },
      render(p, PT) {
        const cell = 56;
        const w = p.cols * cell + 30;
        const h = p.rows * cell + 30;
        return PT.svg(w, h, PT.fractionRectGrid(15, 15, p.cols * cell, p.rows * cell, p.rows, p.cols, [], { bgFill: '#ffffff' }));
      },
    },

    // IMG_213: 3 colored number cards [2, 0, 5]
    {
      id: 'TPL_IMG_213',
      img_ids: ['IMG_213'],
      unit: '3-1 기말평가A',
      classification: 'STD',
      strategy: 'STD_REUSE',
      replacement_plan: '표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능',
      defaultParams: { digits: [2, 0, 5] },
      variationParams: { digits: [3, 0, 8] },
      render(p, PT) {
        return PT.numberCards(p.digits);
      },
    },
  ];

  global.PT_TEMPLATES_B3_PART2 = TEMPLATES_PART2;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATES_PART2;
  }
})(typeof window !== 'undefined' ? window : globalThis);

  };

  __mods["stage2/B4/picture_tool.js"] = function(module, exports, require) {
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
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.6, 'stroke-dasharray': '5,4', 'stroke-linecap': 'round' }, opts);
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
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.6, headLen: 7, headAngle: 26 }, opts);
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

    // Outward-curving dashed quadratic dimension arc with halo label
    dimArc(x1, y1, x2, y2, label, opts) {
      const o = Object.assign({
        bulge: 18, // positive curves to the right of vector (x1,y1)->(x2,y2) in screen coords
        stroke: '#336699',
        'stroke-width': 1.3,
        'stroke-dasharray': '4,3',
        fontSize: 14,
        labelOffset: 0,
      }, opts);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      // Normal vector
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
      if (label !== undefined && label !== null && label !== '') {
        out += PT.haloText(lx, ly, label, { 'font-size': o.fontSize, 'font-weight': '600', fill: '#111111' });
      }
      return out;
    },

    rightAngle(vx, vy, ax, ay, bx, by, size, opts) {
      const s = size == null ? 10 : size;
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

    // Reusable elementary-school analog clock (hour, minute, second)
    clock(cx, cy, r, hour, minute, second, opts) {
      const o = Object.assign({
        rimColor: '#58b42c',
        rimStroke: '#2b5e12',
        hourColor: '#2a9d2a',
        minuteColor: '#e52521',
        secondColor: '#222222',
        showSecond: true,
        fontSize: Math.max(10, r * 0.16),
      }, opts);
      let s = '';
      // Outer rim & white face
      s += PT.circle(cx, cy, r, { fill: o.rimColor, stroke: o.rimStroke, 'stroke-width': 2 });
      s += PT.circle(cx, cy, r * 0.87, { fill: '#ffffff', stroke: o.rimStroke, 'stroke-width': 1.3 });

      // 60 ticks
      for (let i = 0; i < 60; i++) {
        const ang = ((i * 6 - 90) * Math.PI) / 180;
        const isHour = i % 5 === 0;
        const rOut = r * 0.84;
        const rIn = r * (isHour ? 0.74 : 0.79);
        s += PT.line(
          cx + rIn * Math.cos(ang),
          cy + rIn * Math.sin(ang),
          cx + rOut * Math.cos(ang),
          cy + rOut * Math.sin(ang),
          { stroke: '#222222', 'stroke-width': isHour ? 2.1 : 1.0 }
        );
      }

      // 1..12 numerals
      for (let h = 1; h <= 12; h++) {
        const ang = ((h * 30 - 90) * Math.PI) / 180;
        const rn = r * 0.63;
        s += PT.text(cx + rn * Math.cos(ang), cy + rn * Math.sin(ang), String(h), {
          'font-size': o.fontSize,
          'font-weight': '700',
          fill: '#111111',
        });
      }

      // Hands angles
      const secVal = second == null ? 0 : second;
      const minAngle = (((minute + secVal / 60) * 6 - 90) * Math.PI) / 180;
      const hrAngle = ((((hour % 12) + minute / 60 + secVal / 3600) * 30 - 90) * Math.PI) / 180;
      const secAngle = ((secVal * 6 - 90) * Math.PI) / 180;

      // Hour hand (thick green arrow-like hand)
      const hrLen = r * 0.30;
      s += PT.line(cx, cy, cx + hrLen * Math.cos(hrAngle), cy + hrLen * Math.sin(hrAngle), {
        stroke: o.hourColor,
        'stroke-width': Math.max(3.6, r * 0.055),
        'stroke-linecap': 'round',
      });

      // Minute hand (medium red hand)
      const minLen = r * 0.49;
      s += PT.line(cx, cy, cx + minLen * Math.cos(minAngle), cy + minLen * Math.sin(minAngle), {
        stroke: o.minuteColor,
        'stroke-width': Math.max(2.6, r * 0.038),
        'stroke-linecap': 'round',
      });

      // Second hand (thin black hand with slight tail)
      if (o.showSecond) {
        const secLen = r * 0.55;
        const tailLen = r * 0.14;
        s += PT.line(
          cx - tailLen * Math.cos(secAngle),
          cy - tailLen * Math.sin(secAngle),
          cx + secLen * Math.cos(secAngle),
          cy + secLen * Math.sin(secAngle),
          {
            stroke: o.secondColor,
            'stroke-width': Math.max(1.2, r * 0.017),
            'stroke-linecap': 'round',
          }
        );
      }

      // Center pin
      s += PT.circle(cx, cy, Math.max(3.2, r * 0.055), { fill: '#f4b400', stroke: '#8c6200', 'stroke-width': 1 });
      return s;
    },

    // Reusable blue base-10 place value blocks (100 flat, 10 rod, 1 cube)
    block100(x, y, cell, opts) {
      const c = cell == null ? 6 : cell;
      const o = Object.assign({ fill: '#7fb3f5', stroke: '#2c5da3', 'stroke-width': 0.7 }, opts);
      const size = c * 10;
      let s = PT.rect(x, y, size, size, { fill: o.fill, stroke: o.stroke, 'stroke-width': 1.2 });
      for (let i = 1; i < 10; i++) {
        s += PT.line(x + i * c, y, x + i * c, y + size, { stroke: o.stroke, 'stroke-width': o['stroke-width'] });
        s += PT.line(x, y + i * c, x + size, y + i * c, { stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      }
      return s;
    },

    block10(x, y, cell, opts) {
      const c = cell == null ? 6 : cell;
      const o = Object.assign({ fill: '#7fb3f5', stroke: '#2c5da3', 'stroke-width': 0.8 }, opts);
      const h = c * 10;
      let s = PT.rect(x, y, c, h, { fill: o.fill, stroke: o.stroke, 'stroke-width': 1.1 });
      for (let i = 1; i < 10; i++) {
        s += PT.line(x, y + i * c, x + c, y + i * c, { stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      }
      return s;
    },

    block1(x, y, cell, opts) {
      const c = cell == null ? 6 : cell;
      const o = Object.assign({ fill: '#7fb3f5', stroke: '#2c5da3', 'stroke-width': 1.1 }, opts);
      return PT.rect(x, y, c, c, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
    },

    numberCard(x, y, w, h, label, opts) {
      const o = Object.assign({
        fill: '#ffffff',
        stroke: '#2e8b2e',
        'stroke-width': 3.2,
        rx: 7,
        fontSize: Math.round(h * 0.52),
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
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PT;
  }
  if (global) {
    global.PT = PT;
  }
})(typeof window !== 'undefined' ? window : globalThis);

  };

  __mods["stage2/B4/templates/TPL_IMG_214.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_214",
    img_ids: ["IMG_214"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "십 모형 묶음 곱셈 (20×4)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "groups": 4,
      "tensPerGroup": 2,
      "cell": 7
    },
    variationParams: {
      "groups": 3,
      "tensPerGroup": 3,
      "cell": 7
    },
    render(p, PT) {
      const c = p.cell || 7;
      const rodGap = 8;
      const padX = 12, padY = 12;
      const boxW = padX * 2 + p.tensPerGroup * c + (p.tensPerGroup - 1) * rodGap;
      const boxH = padY * 2 + c * 10;
      const groupGap = 16;
      const totalW = 24 + p.groups * boxW + (p.groups - 1) * groupGap;
      const totalH = boxH + 24;
      let s = '';
      for (let g = 0; g < p.groups; g++) {
        const gx = 12 + g * (boxW + groupGap);
        const gy = 12;
        s += PT.rect(gx, gy, boxW, boxH, { fill: '#f8fbff', stroke: '#4a7ebb', 'stroke-width': 1.4, rx: 10, ry: 10 });
        for (let t = 0; t < p.tensPerGroup; t++) {
          s += PT.block10(gx + padX + t * (c + rodGap), gy + padY, c);
        }
      }
      return PT.svg(totalW, totalH, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_215.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_215",
    img_ids: ["IMG_215"],
    classification: "UNIQUE",
    strategy: "전략 A",
    title: "단순 막대/연필 실루엣과 눈금자 길이 재기",
    replacement_plan: "연필+자 -> 표준 단순 막대/연필 실루엣+눈금자 SVG로 대체",
    defaultParams: {
      "startCm": 0,
      "endCm": 7.4,
      "maxCm": 9,
      "bodyColor": "#5cb85c"
    },
    variationParams: {
      "startCm": 0,
      "endCm": 5.8,
      "maxCm": 9,
      "bodyColor": "#5b9bd5"
    },
    render(p, PT) {
      const W = 380, H = 132;
      const rulerX = 24, rulerY = 66, rulerH = 44;
      const pxPerCm = 34;
      const rulerW = p.maxCm * pxPerCm + 28;
      const sx = rulerX + 10 + p.startCm * pxPerCm;
      const ex = rulerX + 10 + p.endCm * pxPerCm;
      let s = '';

      // Clean flat geometric pencil silhouette (copyright-safe)
      const py = 28, ph = 20;
      const eraserW = 14, ferruleW = 7, tipLen = 22;
      const bodyStart = sx + eraserW + ferruleW;
      const bodyEnd = Math.max(bodyStart + 10, ex - tipLen);
      // Eraser
      s += PT.rect(sx, py, eraserW, ph, { fill: '#f4a261', stroke: '#333333', 'stroke-width': 1.3, rx: 3, ry: 3 });
      // Ferrule
      s += PT.rect(sx + eraserW - 2, py, ferruleW + 2, ph, { fill: '#cfd8dc', stroke: '#333333', 'stroke-width': 1.3 });
      // Main barrel (flat geometric)
      s += PT.rect(bodyStart, py, bodyEnd - bodyStart, ph, { fill: p.bodyColor, stroke: '#333333', 'stroke-width': 1.3 });
      s += PT.line(bodyStart, py + ph * 0.35, bodyEnd, py + ph * 0.35, { stroke: '#ffffff', 'stroke-width': 1.2, opacity: 0.55 });
      s += PT.line(bodyStart, py + ph * 0.68, bodyEnd, py + ph * 0.68, { stroke: '#1b4332', 'stroke-width': 1.0, opacity: 0.25 });
      // Wood cone
      s += PT.polygon([[bodyEnd, py], [ex, py + ph / 2], [bodyEnd, py + ph]], { fill: '#f3d5a5', stroke: '#333333', 'stroke-width': 1.3 });
      // Graphite tip
      const gx = bodyEnd + (ex - bodyEnd) * 0.68;
      const gy1 = py + (ph / 2) * 0.68;
      const gy2 = py + ph - (ph / 2) * 0.68;
      s += PT.polygon([[gx, gy1], [ex, py + ph / 2], [gx, gy2]], { fill: '#333333', stroke: '#333333', 'stroke-width': 1 });

      // Red dashed alignment guides
      s += PT.dashedLine(sx, 14, sx, rulerY + 14, { stroke: '#e53935', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
      s += PT.dashedLine(ex, 14, ex, rulerY + 14, { stroke: '#e53935', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });

      // Ruler body
      s += PT.rect(rulerX, rulerY, rulerW, rulerH, { fill: '#fffdf7', stroke: '#222222', 'stroke-width': 1.6, rx: 2, ry: 2 });
      const totalMm = p.maxCm * 10 + 5;
      for (let mm = 0; mm <= totalMm; mm++) {
        const tx = rulerX + 10 + (mm / 10) * pxPerCm;
        if (tx > rulerX + rulerW - 4) break;
        const isCm = mm % 10 === 0;
        const isHalf = mm % 5 === 0 && !isCm;
        const tickH = isCm ? 15 : isHalf ? 11 : 7;
        s += PT.line(tx, rulerY, tx, rulerY + tickH, { stroke: '#222222', 'stroke-width': isCm ? 1.5 : 0.9 });
        if (isCm) {
          s += PT.text(tx, rulerY + 29, String(mm / 10), { 'font-size': 13, 'font-weight': '600' });
        }
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_216.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_216",
    img_ids: ["IMG_216"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "오각형의 점선 분할 (불균등)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "sides": 5,
      "fill": "#99f58f",
      "rotateDeg": -90
    },
    variationParams: {
      "sides": 5,
      "fill": "#b8e4ff",
      "rotateDeg": -72
    },
    render(p, PT) {
      const W = 180, H = 175;
      const pts = PT.regularPolygonPts(90, 92, 72, p.sides, p.rotateDeg);
      let s = PT.polygon(pts, { fill: p.fill, stroke: '#111111', 'stroke-width': 2 });
      s += PT.dashedLine(pts[0][0], pts[0][1], pts[2][0], pts[2][1], { 'stroke-width': 1.8 });
      s += PT.dashedLine(pts[0][0], pts[0][1], pts[3][0], pts[3][1], { 'stroke-width': 1.8 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_217.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_217",
    img_ids: ["IMG_217"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "원의 평행 점선 3분할 (불균등)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "fill": "#99f58f",
      "vertical": true,
      "offsets": [
        -0.34,
        0.34
      ]
    },
    variationParams: {
      "fill": "#ffe599",
      "vertical": false,
      "offsets": [
        -0.36,
        0.36
      ]
    },
    render(p, PT) {
      const W = 180, H = 175, cx = 90, cy = 88, r = 72;
      let s = PT.circle(cx, cy, r, { fill: p.fill, stroke: '#111111', 'stroke-width': 2 });
      for (const off of p.offsets) {
        const d = off * r;
        const chord = Math.sqrt(Math.max(0, r * r - d * d));
        if (p.vertical) {
          s += PT.dashedLine(cx + d, cy - chord, cx + d, cy + chord, { 'stroke-width': 1.8 });
        } else {
          s += PT.dashedLine(cx - chord, cy + d, cx + chord, cy + d, { 'stroke-width': 1.8 });
        }
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_218.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_218",
    img_ids: ["IMG_218"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "삼각형의 균등 2분할",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "fill": "#99f58f",
      "baseW": 156,
      "height": 130
    },
    variationParams: {
      "fill": "#c8e6ff",
      "baseW": 140,
      "height": 136
    },
    render(p, PT) {
      const W = 190, H = 170;
      const top = [W / 2, (H - p.height) / 2];
      const bl = [W / 2 - p.baseW / 2, top[1] + p.height];
      const br = [W / 2 + p.baseW / 2, top[1] + p.height];
      let s = PT.polygon([top, bl, br], { fill: p.fill, stroke: '#111111', 'stroke-width': 2 });
      s += PT.dashedLine(top[0], top[1], W / 2, bl[1], { 'stroke-width': 1.8 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_219.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_219",
    img_ids: ["IMG_219"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "원의 등분 색칠 (분수)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "parts": 4,
      "shaded": [
        3
      ],
      "fill": "#c4c4c4"
    },
    variationParams: {
      "parts": 6,
      "shaded": [
        0
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 150, H = 150, cx = 75, cy = 75, r = 58;
      const step = 360 / p.parts;
      let s = '';
      for (const idx of p.shaded) {
        const a1 = -90 + idx * step;
        const a2 = a1 + step;
        s += PT.path(PT.sectorPath(cx, cy, r, a1, a2), { fill: p.fill, stroke: 'none' });
      }
      s += PT.circle(cx, cy, r, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      for (let i = 0; i < p.parts; i++) {
        const a = ((-90 + i * step) * Math.PI) / 180;
        s += PT.dashedLine(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), { 'stroke-width': 1.4, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_220.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_220",
    img_ids: ["IMG_220"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정육각형 6등분 색칠 (1/6)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "shaded": [
        4
      ],
      "fill": "#c4c4c4"
    },
    variationParams: {
      "shaded": [
        1,
        4
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 160, H = 148, cx = 80, cy = 74, r = 60;
      // Flat-top hexagon: angles 0, 60, 120, 180, 240, 300 deg -> top edge is between 240 (-120) and 300 (-60), index 4
      const pts = PT.regularPolygonPts(cx, cy, r, 6, 0);
      let s = '';
      for (const idx of p.shaded) {
        const p1 = pts[idx % 6];
        const p2 = pts[(idx + 1) % 6];
        s += PT.polygon([[cx, cy], p1, p2], { fill: p.fill, stroke: 'none' });
      }
      s += PT.polygon(pts, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      for (let i = 0; i < 3; i++) {
        s += PT.dashedLine(pts[i][0], pts[i][1], pts[i + 3][0], pts[i + 3][1], { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_221.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_221",
    img_ids: ["IMG_221"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "직사각형 격자 등분 색칠",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "rows": 4,
      "cols": 2,
      "shaded": [
        [
          0,
          0
        ]
      ],
      "fill": "#c4c4c4"
    },
    variationParams: {
      "rows": 3,
      "cols": 2,
      "shaded": [
        [
          0,
          1
        ]
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 136, H = 168;
      const rx = 24, ry = 14, rw = 88, rh = 140;
      const cw = rw / p.cols, ch = rh / p.rows;
      let s = '';
      for (const [r, c] of p.shaded) {
        s += PT.rect(rx + c * cw, ry + r * ch, cw, ch, { fill: p.fill, stroke: 'none' });
      }
      for (let c = 1; c < p.cols; c++) {
        s += PT.dashedLine(rx + c * cw, ry, rx + c * cw, ry + rh, { 'stroke-width': 1.4, 'stroke-dasharray': '4,3' });
      }
      for (let r = 1; r < p.rows; r++) {
        s += PT.dashedLine(rx, ry + r * ch, rx + rw, ry + r * ch, { 'stroke-width': 1.4, 'stroke-dasharray': '4,3' });
      }
      s += PT.rect(rx, ry, rw, rh, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_222.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_222",
    img_ids: ["IMG_222"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "색깔 숫자 카드 3장",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "digits": [
        "6",
        "1",
        "3"
      ],
      "fills": [
        "#b975e8",
        "#fa72a8",
        "#2be0a6"
      ],
      "strokes": [
        "#7a3eb1",
        "#c7437b",
        "#179b70"
      ]
    },
    variationParams: {
      "digits": [
        "8",
        "2",
        "5"
      ],
      "fills": [
        "#6eb5ff",
        "#ffb366",
        "#8be072"
      ],
      "strokes": [
        "#2f74b5",
        "#c87324",
        "#479434"
      ]
    },
    render(p, PT) {
      const cw = 64, ch = 72, gap = 16;
      const W = 28 + p.digits.length * cw + (p.digits.length - 1) * gap;
      const H = 100;
      let s = '';
      p.digits.forEach((d, i) => {
        const x = 14 + i * (cw + gap);
        s += PT.numberCard(x, 14, cw, ch, d, {
          fill: p.fills[i % p.fills.length],
          stroke: p.strokes[i % p.strokes.length],
          'stroke-width': 2.5,
          rx: 6,
          fontSize: 38,
        });
      });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_223.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_223",
    img_ids: ["IMG_223"],
    classification: "UNIQUE",
    strategy: "전략 C",
    title: "직선 노선도 도식 (거리 어림하기)",
    replacement_plan: "약도/노선도(공원-식당-학교-전시장) -> 표준 SVG 노선도 도식으로 재설계",
    defaultParams: {
      "places": [
        "공원",
        "식당",
        "학교",
        "전시장"
      ],
      "colors": [
        "#43a047",
        "#fb8c00",
        "#3949ab",
        "#8e24aa"
      ],
      "distLabel": "약 200 m",
      "distFrom": 0,
      "distTo": 1
    },
    variationParams: {
      "places": [
        "도서관",
        "우체국",
        "체육관",
        "미술관"
      ],
      "colors": [
        "#1e88e5",
        "#d81b60",
        "#00897b",
        "#6d4c41"
      ],
      "distLabel": "약 300 m",
      "distFrom": 0,
      "distTo": 1
    },
    render(p, PT) {
      const W = 380, H = 128;
      const n = p.places.length;
      const x0 = 42, x1 = W - 42, yLine = 66;
      const xs = [];
      for (let i = 0; i < n; i++) xs.push(x0 + ((x1 - x0) * i) / (n - 1));
      let s = '';
      // Base horizontal route line
      s += PT.line(x0 - 16, yLine, x1 + 16, yLine, { stroke: '#607d8b', 'stroke-width': 2.2 });
      // Outward dashed distance arc below
      s += PT.dimArc(xs[p.distFrom], yLine + 2, xs[p.distTo], yLine + 2, p.distLabel, {
        bulge: 24,
        stroke: '#455a64',
        fontSize: 13,
        labelOffset: 5,
      });
      // Clean geometric location badges (no cartoon buildings)
      p.places.forEach((name, i) => {
        const x = xs[i];
        const col = p.colors[i % p.colors.length];
        s += PT.rect(x - 30, 18, 60, 28, { fill: '#ffffff', stroke: col, 'stroke-width': 2.2, rx: 14, ry: 14 });
        s += PT.text(x, 32, name, { 'font-size': 13, 'font-weight': '700', fill: '#111111' });
        s += PT.line(x, 46, x, yLine - 5, { stroke: col, 'stroke-width': 1.6 });
        s += PT.circle(x, yLine, 5, { fill: col, stroke: '#ffffff', 'stroke-width': 1.5 });
      });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_224.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_224",
    img_ids: ["IMG_224"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "시각 읽기 아날로그 시계 (초바늘 포함)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "hour": 9,
      "minute": 15,
      "second": 30
    },
    variationParams: {
      "hour": 4,
      "minute": 25,
      "second": 45
    },
    render(p, PT) {
      return PT.svg(180, 180, PT.clock(90, 90, 78, p.hour, p.minute, p.second), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_225.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_225",
    img_ids: ["IMG_225"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "출발 시각 아날로그 시계",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "hour": 9,
      "minute": 0,
      "second": 25
    },
    variationParams: {
      "hour": 7,
      "minute": 10,
      "second": 35
    },
    render(p, PT) {
      return PT.svg(180, 180, PT.clock(90, 90, 78, p.hour, p.minute, p.second), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_226.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_226",
    img_ids: ["IMG_226"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "원 8등분 색칠 분수",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "parts": 8,
      "shaded": [
        6,
        7
      ],
      "fill": "#f7b249"
    },
    variationParams: {
      "parts": 8,
      "shaded": [
        0,
        1,
        2
      ],
      "fill": "#7cc4fa"
    },
    render(p, PT) {
      const W = 170, H = 170, cx = 85, cy = 85, r = 68;
      const step = 360 / p.parts;
      let s = '';
      for (const idx of p.shaded) {
        const a1 = -90 + idx * step;
        const a2 = a1 + step;
        s += PT.path(PT.sectorPath(cx, cy, r, a1, a2), { fill: p.fill, stroke: 'none' });
      }
      s += PT.circle(cx, cy, r, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      for (let i = 0; i < p.parts; i++) {
        const a = ((-90 + i * step) * Math.PI) / 180;
        s += PT.dashedLine(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), { 'stroke-width': 1.4, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_227.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_227",
    img_ids: ["IMG_227"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "세 자리 수 덧셈 수 모형",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "top": [
        2,
        2,
        4
      ],
      "bottom": [
        4,
        0,
        3
      ],
      "cell": 6
    },
    variationParams: {
      "top": [
        3,
        1,
        5
      ],
      "bottom": [
        2,
        3,
        2
      ],
      "cell": 6
    },
    render(p, PT) {
      const c = p.cell || 6;
      const flatS = c * 10;
      function drawRow(vals, y) {
        const [h, t, o] = vals;
        let x = 22;
        let g = '';
        for (let i = 0; i < h; i++) {
          g += PT.block100(x, y + 12, c);
          x += flatS + 10;
        }
        if (t > 0) x += 4;
        for (let i = 0; i < t; i++) {
          g += PT.block10(x, y + 12, c);
          x += c + 6;
        }
        if (o > 0) x += 6;
        const cols = o > 5 ? 2 : 1;
        for (let i = 0; i < o; i++) {
          const r = i % 5;
          const col = Math.floor(i / 5);
          g += PT.block1(x + col * (c + 5), y + 12 + r * (c + 5), c);
        }
        const endX = x + (o > 0 ? cols * (c + 5) : 0) + 12;
        const boxW = Math.max(120, endX - 12);
        const boxH = flatS + 24;
        return {
          svg: PT.rect(12, y, boxW, boxH, { fill: '#f3f9e6', stroke: '#8bb846', 'stroke-width': 1.5, rx: 8, ry: 8 }) + g,
          w: boxW + 24,
          h: boxH,
        };
      }
      const r1 = drawRow(p.top, 10);
      const r2 = drawRow(p.bottom, 10 + r1.h + 12);
      const W = Math.max(r1.w, r2.w);
      const H = 10 + r1.h + 12 + r2.h + 10;
      return PT.svg(W, H, r1.svg + r2.svg, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_228.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_228",
    img_ids: ["IMG_228"],
    classification: "UNIQUE",
    strategy: "전략 B",
    title: "대화 카드 (캐릭터 제거 텍스트 도식)",
    replacement_plan: "캐릭터 말풍선 대화(명근·준영) -> 캐릭터 제거 후 대화 텍스트화",
    defaultParams: {
      "speakers": [
        {
          "name": "명근",
          "color": "#2b7de9",
          "lines": [
            "두 점을 곧게 이은",
            "선이야."
          ]
        },
        {
          "name": "준영",
          "color": "#e67e22",
          "lines": [
            "한 점에서 한 쪽으로",
            "끝없이 늘인 곧은 선이야."
          ]
        }
      ]
    },
    variationParams: {
      "speakers": [
        {
          "name": "지우",
          "color": "#2e9e5b",
          "lines": [
            "양쪽으로 끝없이 늘인",
            "곧은 선이야."
          ]
        },
        {
          "name": "민호",
          "color": "#8e44ad",
          "lines": [
            "두 점을 곧게 이은",
            "선이야."
          ]
        }
      ]
    },
    render(p, PT) {
      const W = 360, H = 148;
      const cardW = 160, cardH = 112;
      let s = '';
      p.speakers.forEach((sp, i) => {
        const x = 14 + i * (cardW + 12);
        const y = 20;
        // Card box
        s += PT.rect(x, y + 14, cardW, cardH - 14, { fill: '#f9fafb', stroke: sp.color, 'stroke-width': 1.8, rx: 10, ry: 10 });
        // Name badge pill
        s += PT.rect(x + 12, y, 62, 26, { fill: sp.color, stroke: 'none', rx: 13, ry: 13 });
        s += PT.text(x + 43, y + 13, sp.name, { 'font-size': 13, 'font-weight': '700', fill: '#ffffff' });
        // Lines
        const startY = y + 54;
        sp.lines.forEach((ln, li) => {
          s += PT.text(x + cardW / 2, startY + li * 22, ln, { 'font-size': 13, fill: '#111111' });
        });
      });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_229.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_229",
    img_ids: ["IMG_229"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "모눈종이 위 직각삼각형 점 찾기",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "cols": 10,
      "rows": 7,
      "seg": [
        [
          1,
          1
        ],
        [
          1,
          6
        ]
      ],
      "dots": [
        {
          "label": "㉠",
          "x": 4,
          "y": 1,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉡",
          "x": 4,
          "y": 3,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉢",
          "x": 6,
          "y": 2,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉣",
          "x": 6,
          "y": 4,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉤",
          "x": 5,
          "y": 5,
          "dx": 11,
          "dy": 9
        }
      ]
    },
    variationParams: {
      "cols": 10,
      "rows": 7,
      "seg": [
        [
          2,
          1
        ],
        [
          2,
          6
        ]
      ],
      "dots": [
        {
          "label": "㉠",
          "x": 5,
          "y": 1,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉡",
          "x": 7,
          "y": 3,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉢",
          "x": 5,
          "y": 4,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉣",
          "x": 6,
          "y": 5,
          "dx": 11,
          "dy": -9
        },
        {
          "label": "㉤",
          "x": 8,
          "y": 5,
          "dx": 11,
          "dy": -9
        }
      ]
    },
    render(p, PT) {
      const cell = 24, pad = 20;
      const W = pad * 2 + p.cols * cell;
      const H = pad * 2 + p.rows * cell;
      let s = '';
      for (let c = 0; c <= p.cols; c++) {
        const x = pad + c * cell;
        s += PT.line(x, pad, x, pad + p.rows * cell, { stroke: '#a8d5e5', 'stroke-width': 0.9, 'stroke-dasharray': c === 0 || c === p.cols ? null : '2,2' });
      }
      for (let r = 0; r <= p.rows; r++) {
        const y = pad + r * cell;
        s += PT.line(pad, y, pad + p.cols * cell, y, { stroke: '#a8d5e5', 'stroke-width': 0.9, 'stroke-dasharray': r === 0 || r === p.rows ? null : '2,2' });
      }
      const [s1, s2] = p.seg;
      s += PT.line(pad + s1[0] * cell, pad + s1[1] * cell, pad + s2[0] * cell, pad + s2[1] * cell, { stroke: '#111111', 'stroke-width': 2.4 });
      s += PT.dot(pad + s1[0] * cell, pad + s1[1] * cell, 3, '#111111');
      s += PT.dot(pad + s2[0] * cell, pad + s2[1] * cell, 3, '#111111');
      for (const d of p.dots) {
        const px = pad + d.x * cell;
        const py = pad + d.y * cell;
        s += PT.dot(px, py, 3.2, '#111111');
        s += PT.haloText(px + (d.dx || 10), py + (d.dy || -8), d.label, { 'font-size': 13, 'font-weight': '600' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_230.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_230",
    img_ids: ["IMG_230"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정사각형 한 변의 길이",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "side": 3,
      "unit": "cm"
    },
    variationParams: {
      "side": 5,
      "unit": "cm"
    },
    render(p, PT) {
      const W = 170, H = 180;
      const sx = 28, sy = 18, sz = 114;
      let s = PT.rect(sx, sy, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      s += PT.dimArc(sx, sy + sz, sx + sz, sy + sz, `${p.side} ${p.unit}`, {
        bulge: 20,
        stroke: '#336699',
        fontSize: 15,
        labelOffset: 4,
      });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_231.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_231",
    img_ids: ["IMG_231"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "크고 작은 직사각형 개수 세기 (바람개비 분할)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "w": 156,
      "h": 156,
      "ratio": 0.34,
      "mirror": false
    },
    variationParams: {
      "w": 168,
      "h": 144,
      "ratio": 0.32,
      "mirror": true
    },
    render(p, PT) {
      const W = p.w + 32, H = p.h + 32;
      const ox = 16, oy = 16, w = p.w, h = p.h;
      const x1 = ox + w * p.ratio;
      const x2 = ox + w * (1 - p.ratio);
      const y1 = oy + h * p.ratio;
      const y2 = oy + h * (1 - p.ratio);
      let s = PT.rect(ox, oy, w, h, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      if (!p.mirror) {
        s += PT.line(x1, oy, x1, y2, { 'stroke-width': 1.8 });
        s += PT.line(x2, y1, x2, oy + h, { 'stroke-width': 1.8 });
        s += PT.line(x1, y1, ox + w, y1, { 'stroke-width': 1.8 });
        s += PT.line(ox, y2, x2, y2, { 'stroke-width': 1.8 });
      } else {
        s += PT.line(x1, y1, x1, oy + h, { 'stroke-width': 1.8 });
        s += PT.line(x2, oy, x2, y2, { 'stroke-width': 1.8 });
        s += PT.line(ox, y1, x2, y1, { 'stroke-width': 1.8 });
        s += PT.line(x1, y2, ox + w, y2, { 'stroke-width': 1.8 });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_232.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_232",
    img_ids: ["IMG_232"],
    classification: "UNIQUE",
    strategy: "전략 A",
    title: "색깔 원형 구슬 배열 (나눗셈)",
    replacement_plan: "색깔별 사탕 묶음 삽화 -> 표준 원형/도형 묶음 SVG로 대체",
    defaultParams: {
      "rows": 4,
      "cols": 3,
      "colors": [
        "#2ecc71",
        "#8bc34a",
        "#3498db",
        "#9b59b6",
        "#f39c12",
        "#26a69a"
      ]
    },
    variationParams: {
      "rows": 3,
      "cols": 5,
      "colors": [
        "#5dade2",
        "#ec7063",
        "#f5b041",
        "#58d68d",
        "#af7ac5"
      ]
    },
    render(p, PT) {
      const gapX = 38, gapY = 34, pad = 26, r = 12;
      const W = pad * 2 + (p.cols - 1) * gapX;
      const H = pad * 2 + (p.rows - 1) * gapY;
      let s = '';
      let idx = 0;
      for (let row = 0; row < p.rows; row++) {
        for (let col = 0; col < p.cols; col++) {
          const cx = pad + col * gapX;
          const cy = pad + row * gapY;
          const fill = p.colors[idx % p.colors.length];
          s += PT.circle(cx, cy, r, { fill, stroke: '#2c3e50', 'stroke-width': 1.5 });
          s += PT.circle(cx - 3.5, cy - 3.5, 3, { fill: '#ffffff', stroke: 'none', opacity: 0.65 });
          idx++;
        }
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_233.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_233",
    img_ids: ["IMG_233"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "수직선 묶음 뛰기 곱셈",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "value": 31,
      "hops": 3
    },
    variationParams: {
      "value": 24,
      "hops": 4
    },
    render(p, PT) {
      const W = 340, H = 76;
      const x0 = 20, x1 = W - 20, y = 52;
      const step = (x1 - x0) / p.hops;
      let s = PT.line(x0, y, x1, y, { stroke: '#333333', 'stroke-width': 1.6 });
      for (let i = 0; i <= p.hops; i++) {
        const x = x0 + i * step;
        s += PT.line(x, y - 5, x, y + 5, { stroke: '#333333', 'stroke-width': 1.5 });
      }
      for (let i = 0; i < p.hops; i++) {
        const ax = x0 + i * step;
        const bx = x0 + (i + 1) * step;
        s += PT.dimArc(ax, y - 2, bx, y - 2, String(p.value), {
          bulge: -18,
          stroke: '#336699',
          fontSize: 14,
          labelOffset: -6,
        });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_234.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_234",
    img_ids: ["IMG_234"],
    classification: "UNIQUE",
    strategy: "전략 C",
    title: "방사형 거리 노선도 도식",
    replacement_plan: "약도/노선도(서점-학교-경찰서-병원) -> 표준 SVG 노선도 도식으로 재설계",
    defaultParams: {
      "hub": "학교",
      "nodes": [
        {
          "name": "서점",
          "dist": "1 km 100 m",
          "x": 56,
          "y": 126,
          "color": "#fb8c00"
        },
        {
          "name": "경찰서",
          "dist": "500 m",
          "x": 185,
          "y": 152,
          "color": "#1e88e5"
        },
        {
          "name": "병원",
          "dist": "1040 m",
          "x": 314,
          "y": 118,
          "color": "#43a047"
        }
      ]
    },
    variationParams: {
      "hub": "도서관",
      "nodes": [
        {
          "name": "우체국",
          "dist": "1 km 250 m",
          "x": 56,
          "y": 128,
          "color": "#e53935"
        },
        {
          "name": "공원",
          "dist": "680 m",
          "x": 185,
          "y": 152,
          "color": "#2e7d32"
        },
        {
          "name": "은행",
          "dist": "950 m",
          "x": 314,
          "y": 120,
          "color": "#5e35b1"
        }
      ]
    },
    render(p, PT) {
      const W = 370, H = 190;
      const hx = 185, hy = 40;
      let s = '';
      // Connecting lines + distance labels
      p.nodes.forEach((nd, i) => {
        s += PT.line(hx, hy, nd.x, nd.y, { stroke: '#455a64', 'stroke-width': 1.8 });
        const mx = (hx + nd.x) / 2;
        const my = (hy + nd.y) / 2;
        const ox = i === 0 ? -18 : i === 2 ? 18 : -22;
        const oy = i === 1 ? 4 : -10;
        s += PT.haloText(mx + ox, my + oy, nd.dist, { 'font-size': 12.5, 'font-weight': '600' });
      });
      // Hub badge
      s += PT.rect(hx - 36, hy - 16, 72, 32, { fill: '#fff8e1', stroke: '#f57c00', 'stroke-width': 2.2, rx: 16, ry: 16 });
      s += PT.text(hx, hy, p.hub, { 'font-size': 14, 'font-weight': '700' });
      // Leaf badges
      for (const nd of p.nodes) {
        s += PT.rect(nd.x - 34, nd.y - 15, 68, 30, { fill: '#ffffff', stroke: nd.color, 'stroke-width': 2, rx: 15, ry: 15 });
        s += PT.text(nd.x, nd.y, nd.name, { 'font-size': 13.5, 'font-weight': '700' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_235.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_235",
    img_ids: ["IMG_235"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "기차 승차권 (출발·도착 시각)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "trainNo": "4157",
      "dateStr": "20○○년 ○월 ○일",
      "from": "서울",
      "to": "광주",
      "dep": "13:50",
      "arr": "17:15"
    },
    variationParams: {
      "trainNo": "2084",
      "dateStr": "20○○년 ○월 ○일",
      "from": "부산",
      "to": "대구",
      "dep": "09:20",
      "arr": "11:05"
    },
    render(p, PT) {
      const W = 280, H = 148;
      let s = '';
      s += PT.rect(14, 12, W - 28, H - 24, { fill: '#f3fff3', stroke: '#3a7d3a', 'stroke-width': 1.8, rx: 10, ry: 10 });
      s += PT.line(14, 48, W - 14, 48, { stroke: '#a8d5a8', 'stroke-width': 1.2, 'stroke-dasharray': '4,3' });
      s += PT.text(28, 26, `기차 번호: ${p.trainNo}`, { 'font-size': 11.5, 'font-weight': '700', fill: '#1b5e20', 'text-anchor': 'start' });
      s += PT.text(28, 40, p.dateStr, { 'font-size': 10.5, fill: '#333333', 'text-anchor': 'start' });
      // Stations & arrow
      s += PT.text(86, 78, p.from, { 'font-size': 21, 'font-weight': '700' });
      s += PT.polygon([[134, 70], [148, 78], [134, 86]], { fill: '#111111', stroke: 'none' });
      s += PT.text(194, 78, p.to, { 'font-size': 21, 'font-weight': '700' });
      // Times
      s += PT.text(86, 108, p.dep, { 'font-size': 15, 'font-weight': '600', fill: '#222222' });
      s += PT.text(194, 108, p.arr, { 'font-size': 15, 'font-weight': '600', fill: '#222222' });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_236.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_236",
    img_ids: ["IMG_236"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정사각형 대각선 4등분",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "shaded": [],
      "fill": "#b3d4fc"
    },
    variationParams: {
      "shaded": [
        0,
        1,
        2
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 148, H = 148, x = 20, y = 20, sz = 108;
      const cx = x + sz / 2, cy = y + sz / 2;
      const tris = [
        [[x, y], [x + sz, y], [cx, cy]],
        [[x + sz, y], [x + sz, y + sz], [cx, cy]],
        [[x + sz, y + sz], [x, y + sz], [cx, cy]],
        [[x, y + sz], [x, y], [cx, cy]],
      ];
      let s = '';
      for (const idx of p.shaded) {
        s += PT.polygon(tris[idx % 4], { fill: p.fill, stroke: 'none' });
      }
      s += PT.dashedLine(x, y, x + sz, y + sz, { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      s += PT.dashedLine(x + sz, y, x, y + sz, { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      s += PT.rect(x, y, sz, sz, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_237.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_237",
    img_ids: ["IMG_237"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정오각형 5등분",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "sides": 5,
      "shaded": [],
      "fill": "#ffe082"
    },
    variationParams: {
      "sides": 5,
      "shaded": [
        0,
        1
      ],
      "fill": "#ffe082"
    },
    render(p, PT) {
      const W = 156, H = 156, cx = 78, cy = 82, r = 60;
      const pts = PT.regularPolygonPts(cx, cy, r, p.sides, -90);
      let s = '';
      for (const idx of p.shaded) {
        s += PT.polygon([[cx, cy], pts[idx % p.sides], pts[(idx + 1) % p.sides]], { fill: p.fill, stroke: 'none' });
      }
      for (const pt of pts) {
        s += PT.dashedLine(cx, cy, pt[0], pt[1], { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      s += PT.polygon(pts, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_238.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_238",
    img_ids: ["IMG_238"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "덧셈 테이프 모델 (249 + 136 = □)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "left": 249,
      "right": 136,
      "leftColor": "#f9c2e3",
      "rightColor": "#a8b8f8"
    },
    variationParams: {
      "left": 318,
      "right": 147,
      "leftColor": "#ffe0b2",
      "rightColor": "#b2dfdb"
    },
    render(p, PT) {
      const W = 340, H = 128;
      const bx = 24, by = 50, bw = W - 48, bh = 22;
      const splitW = bw * (p.left / (p.left + p.right));
      let s = '';
      // Left & right bars
      s += PT.rect(bx, by, splitW, bh, { fill: p.leftColor, stroke: '#333333', 'stroke-width': 1.5 });
      s += PT.rect(bx + splitW, by, bw - splitW, bh, { fill: p.rightColor, stroke: '#333333', 'stroke-width': 1.5 });
      // Top arcs
      s += PT.dimArc(bx, by - 2, bx + splitW, by - 2, String(p.left), { bulge: -18, stroke: '#336699', fontSize: 15, labelOffset: -4 });
      s += PT.dimArc(bx + splitW, by - 2, bx + bw, by - 2, String(p.right), { bulge: -18, stroke: '#336699', fontSize: 15, labelOffset: -4 });
      // Bottom total arc with empty box
      s += PT.dimArc(bx, by + bh + 2, bx + bw, by + bh + 2, '', { bulge: 22, stroke: '#336699' });
      const boxW = 46, boxH = 24;
      s += PT.rect(bx + bw / 2 - boxW / 2, by + bh + 12, boxW, boxH, { fill: '#ffffff', stroke: '#333333', 'stroke-width': 1.4 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_239.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_239",
    img_ids: ["IMG_239"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "삼각형 (각의 개수 비교)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "baseW": 120,
      "height": 104,
      "skew": 0
    },
    variationParams: {
      "baseW": 132,
      "height": 96,
      "skew": 14
    },
    render(p, PT) {
      const W = 160, H = 136;
      const top = [W / 2 + p.skew, (H - p.height) / 2];
      const bl = [W / 2 - p.baseW / 2, top[1] + p.height];
      const br = [W / 2 + p.baseW / 2, top[1] + p.height];
      return PT.svg(W, H, PT.polygon([top, bl, br], { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_240.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_240",
    img_ids: ["IMG_240"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "부채꼴 (각의 개수 비교)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "angleDeg": 64,
      "r": 102
    },
    variationParams: {
      "angleDeg": 82,
      "r": 96
    },
    render(p, PT) {
      const W = 156, H = 140, cx = 78, cy = 122;
      const a1 = -90 - p.angleDeg / 2;
      const a2 = -90 + p.angleDeg / 2;
      return PT.svg(W, H, PT.path(PT.sectorPath(cx, cy, p.r, a1, a2), { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_241.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_241",
    img_ids: ["IMG_241"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정육각형 (각의 개수 비교)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "sides": 6,
      "r": 58
    },
    variationParams: {
      "sides": 5,
      "r": 58
    },
    render(p, PT) {
      const W = 150, H = 140;
      const pts = PT.regularPolygonPts(75, 70, p.r, p.sides, p.sides === 6 ? 0 : -90);
      return PT.svg(W, H, PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_242.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_242",
    img_ids: ["IMG_242"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "사다리꼴 (각의 개수 비교)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "topW": 70,
      "botW": 132,
      "h": 74
    },
    variationParams: {
      "topW": 54,
      "botW": 142,
      "h": 68
    },
    render(p, PT) {
      const W = 166, H = 114;
      const y1 = (H - p.h) / 2, y2 = y1 + p.h;
      const pts = [
        [W / 2 - p.topW / 2, y1],
        [W / 2 + p.topW / 2, y1],
        [W / 2 + p.botW / 2, y2],
        [W / 2 - p.botW / 2, y2],
      ];
      return PT.svg(W, H, PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_243.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_243",
    img_ids: ["IMG_243"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "원 (각의 개수 비교)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "r": 54
    },
    variationParams: {
      "r": 46
    },
    render(p, PT) {
      return PT.svg(140, 140, PT.circle(70, 70, p.r, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_244.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_244",
    img_ids: ["IMG_244"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "두 도형의 직각의 수 합",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "showMarks": true,
      "flipRight": false
    },
    variationParams: {
      "showMarks": true,
      "flipRight": true
    },
    render(p, PT) {
      const W = 280, H = 120;
      let s = '';
      // Left shape: right-pointing pentagon with 2 right angles on left
      const p1 = [[24, 30], [82, 30], [116, 60], [82, 90], [24, 90]];
      s += PT.polygon(p1, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      if (p.showMarks) {
        s += PT.rightAngle(24, 30, 82, 30, 24, 90, 9);
        s += PT.rightAngle(24, 90, 24, 30, 82, 90, 9);
      }
      // Right shape: house-shaped pentagon (up or down) with 2 right angles on base
      const p2 = p.flipRight
        ? [[174, 30], [248, 30], [248, 66], [211, 94], [174, 66]]
        : [[211, 26], [248, 54], [248, 90], [174, 90], [174, 54]];
      s += PT.polygon(p2, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      if (p.showMarks) {
        if (p.flipRight) {
          s += PT.rightAngle(174, 30, 248, 30, 174, 66, 9);
          s += PT.rightAngle(248, 30, 174, 30, 248, 66, 9);
        } else {
          s += PT.rightAngle(174, 90, 174, 54, 248, 90, 9);
          s += PT.rightAngle(248, 90, 248, 54, 174, 90, 9);
        }
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_245.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_245",
    img_ids: ["IMG_245"],
    classification: "UNIQUE",
    strategy: "전략 A",
    title: "기하 도형 배열 (똑같이 나누기)",
    replacement_plan: "장미꽃 배열 삽화 -> 표준 기하 도형 배열 SVG로 대체",
    defaultParams: {
      "rows": 2,
      "cols": 10,
      "petalColor": "#e74c3c",
      "centerColor": "#f1c40f"
    },
    variationParams: {
      "rows": 3,
      "cols": 8,
      "petalColor": "#3498db",
      "centerColor": "#ffffff"
    },
    render(p, PT) {
      const gapX = 30, gapY = 36, pad = 24;
      const W = pad * 2 + (p.cols - 1) * gapX;
      const H = pad * 2 + (p.rows - 1) * gapY;
      let s = '';
      for (let r = 0; r < p.rows; r++) {
        for (let c = 0; c < p.cols; c++) {
          const cx = pad + c * gapX;
          const cy = pad + r * gapY;
          // Minimal 5-circle geometric rosette
          for (let k = 0; k < 5; k++) {
            const a = ((k * 72 - 90) * Math.PI) / 180;
            s += PT.circle(cx + 5.5 * Math.cos(a), cy + 5.5 * Math.sin(a), 4.8, {
              fill: p.petalColor,
              stroke: '#2c3e50',
              'stroke-width': 0.9,
            });
          }
          s += PT.circle(cx, cy, 3.6, { fill: p.centerColor, stroke: '#2c3e50', 'stroke-width': 0.8 });
        }
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_246.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_246",
    img_ids: ["IMG_246"],
    classification: "UNIQUE",
    strategy: "전략 B",
    title: "학생별 곱셈식 카드 (캐릭터 제거)",
    replacement_plan: "캐릭터+수식(현우·세윤) -> 캐릭터 제거 후 이름+수식 텍스트화",
    defaultParams: {
      "cards": [
        {
          "name": "현우",
          "expr": "41 × 9",
          "color": "#e91e63",
          "bg": "#fce4ec"
        },
        {
          "name": "세윤",
          "expr": "51 × 8",
          "color": "#1e88e5",
          "bg": "#e3f2fd"
        }
      ]
    },
    variationParams: {
      "cards": [
        {
          "name": "민수",
          "expr": "32 × 7",
          "color": "#2e7d32",
          "bg": "#e8f5e9"
        },
        {
          "name": "지아",
          "expr": "43 × 6",
          "color": "#8e24aa",
          "bg": "#f3e5f5"
        }
      ]
    },
    render(p, PT) {
      const W = 310, H = 112;
      const cw = 132, ch = 80;
      let s = '';
      p.cards.forEach((c, i) => {
        const x = 16 + i * (cw + 14);
        const y = 16;
        s += PT.rect(x, y, cw, ch, { fill: c.bg, stroke: c.color, 'stroke-width': 2, rx: 12, ry: 12 });
        s += PT.rect(x + cw / 2 - 30, y - 10, 60, 22, { fill: c.color, stroke: 'none', rx: 11, ry: 11 });
        s += PT.text(x + cw / 2, y + 1, c.name, { 'font-size': 12.5, 'font-weight': '700', fill: '#ffffff' });
        s += PT.text(x + cw / 2, y + 48, c.expr, { 'font-size': 22, 'font-weight': '700', fill: '#111111' });
      });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_247.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_247",
    img_ids: ["IMG_247"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "시각 읽기 아날로그 시계 (1)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "hour": 9,
      "minute": 5,
      "second": 25
    },
    variationParams: {
      "hour": 3,
      "minute": 20,
      "second": 50
    },
    render(p, PT) {
      return PT.svg(180, 180, PT.clock(90, 90, 78, p.hour, p.minute, p.second), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_248.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_248",
    img_ids: ["IMG_248"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "시각 읽기 아날로그 시계 (2)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "hour": 2,
      "minute": 30,
      "second": 40
    },
    variationParams: {
      "hour": 6,
      "minute": 45,
      "second": 15
    },
    render(p, PT) {
      return PT.svg(180, 180, PT.clock(90, 90, 78, p.hour, p.minute, p.second), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_249.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_249",
    img_ids: ["IMG_249"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "평행사변형 2등분 색칠",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "w": 128,
      "h": 96,
      "skew": 46,
      "fill": "#8cc5ff",
      "fillHalfOnly": false
    },
    variationParams: {
      "w": 134,
      "h": 92,
      "skew": 38,
      "fill": "#a5e6ba",
      "fillHalfOnly": true
    },
    render(p, PT) {
      const W = 216, H = 132;
      const x0 = 20, y0 = 18;
      const A = [x0 + p.skew, y0];
      const B = [x0 + p.skew + p.w, y0];
      const C = [x0 + p.w, y0 + p.h];
      const D = [x0, y0 + p.h];
      let s = '';
      if (p.fillHalfOnly) {
        s += PT.polygon([A, C, D], { fill: p.fill, stroke: 'none' });
      } else {
        s += PT.polygon([A, B, C, D], { fill: p.fill, stroke: 'none' });
      }
      s += PT.dashedLine(A[0], A[1], C[0], C[1], { 'stroke-width': 1.8 });
      s += PT.polygon([A, B, C, D], { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_250.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_250",
    img_ids: ["IMG_250"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정삼각형 4등분 (중점 점선)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "side": 152,
      "shaded": [],
      "fill": "#b3d4fc"
    },
    variationParams: {
      "side": 152,
      "shaded": [
        0,
        3
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 190, H = 166;
      const h = (p.side * Math.sqrt(3)) / 2;
      const top = [W / 2, (H - h) / 2];
      const bl = [W / 2 - p.side / 2, top[1] + h];
      const br = [W / 2 + p.side / 2, top[1] + h];
      const ml = [(top[0] + bl[0]) / 2, (top[1] + bl[1]) / 2];
      const mr = [(top[0] + br[0]) / 2, (top[1] + br[1]) / 2];
      const mb = [(bl[0] + br[0]) / 2, bl[1]];
      const tris = [
        [top, ml, mr],
        [ml, bl, mb],
        [mr, mb, br],
        [ml, mr, mb],
      ];
      let s = '';
      for (const idx of p.shaded) {
        s += PT.polygon(tris[idx % 4], { fill: p.fill, stroke: 'none' });
      }
      s += PT.dashedLine(ml[0], ml[1], mr[0], mr[1], { 'stroke-width': 1.6 });
      s += PT.dashedLine(ml[0], ml[1], mb[0], mb[1], { 'stroke-width': 1.6 });
      s += PT.dashedLine(mr[0], mr[1], mb[0], mb[1], { 'stroke-width': 1.6 });
      s += PT.polygon([top, bl, br], { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_251.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_251",
    img_ids: ["IMG_251"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "소수 수직선 빈칸 채우기",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "blanks": [
        3,
        8
      ],
      "maxVal": 1
    },
    variationParams: {
      "blanks": [
        2,
        7
      ],
      "maxVal": 1
    },
    render(p, PT) {
      const W = 340, H = 104;
      const x0 = 24, x1 = W - 24, y = 28;
      const step = (x1 - x0) / 10;
      let s = PT.line(x0, y, x1, y, { stroke: '#111111', 'stroke-width': 1.8 });
      for (let i = 0; i <= 10; i++) {
        const x = x0 + i * step;
        const major = i === 0 || i === 5 || i === 10;
        const th = major ? 7 : 4.5;
        s += PT.line(x, y - th, x, y + th, { stroke: '#111111', 'stroke-width': major ? 1.6 : 1.2 });
      }
      s += PT.text(x0, y + 18, '0', { 'font-size': 13, 'font-weight': '600' });
      s += PT.text(x0 + step, y + 18, '0.1', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(x1, y + 18, String(p.maxVal), { 'font-size': 13, 'font-weight': '600' });

      for (const b of p.blanks) {
        const bx = x0 + b * step;
        s += PT.arrow(bx, y + 32, bx, y + 9, { stroke: '#333333', 'stroke-width': 1.3, headLen: 5.5 });
        s += PT.rect(bx - 18, y + 36, 36, 24, { fill: '#ffffff', stroke: '#333333', 'stroke-width': 1.4 });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_252.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_252",
    img_ids: ["IMG_252"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "두 점을 이은 굽은 선",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "amp": 44
    },
    variationParams: {
      "amp": -36
    },
    render(p, PT) {
      const W = 240, H = 100;
      const x1 = 22, x2 = W - 22, ym = H / 2;
      const d = `M ${x1} ${ym} C ${x1 + 52} ${ym - p.amp * 1.4}, ${x1 + 88} ${ym - p.amp * 1.4}, ${W / 2} ${ym} S ${x2 - 52} ${ym + p.amp * 1.4}, ${x2} ${ym}`;
      let s = PT.path(d, { stroke: '#111111', 'stroke-width': 2.6 });
      s += PT.dot(x1, ym, 5.5, '#111111');
      s += PT.dot(x2, ym, 5.5, '#111111');
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_253.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_253",
    img_ids: ["IMG_253"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "선분",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "tilt": 0
    },
    variationParams: {
      "tilt": -10
    },
    render(p, PT) {
      const W = 240, H = 56;
      const x1 = 22, x2 = W - 22;
      const y1 = H / 2 + p.tilt, y2 = H / 2 - p.tilt;
      let s = PT.line(x1, y1, x2, y2, { stroke: '#111111', 'stroke-width': 2.6 });
      s += PT.dot(x1, y1, 5.5, '#111111');
      s += PT.dot(x2, y2, 5.5, '#111111');
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_254.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_254",
    img_ids: ["IMG_254"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "왼쪽으로 연장한 반직선",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "dotLeftX": 66,
      "dotRightX": 218
    },
    variationParams: {
      "dotLeftX": 82,
      "dotRightX": 214
    },
    render(p, PT) {
      const W = 240, H = 52, y = H / 2;
      let s = PT.line(14, y, p.dotRightX, y, { stroke: '#111111', 'stroke-width': 2.6 });
      s += PT.dot(p.dotLeftX, y, 5.5, '#111111');
      s += PT.dot(p.dotRightX, y, 5.5, '#111111');
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_255.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_255",
    img_ids: ["IMG_255"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "오른쪽으로 연장한 반직선",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "dotLeftX": 22,
      "dotRightX": 174
    },
    variationParams: {
      "dotLeftX": 26,
      "dotRightX": 158
    },
    render(p, PT) {
      const W = 240, H = 52, y = H / 2;
      let s = PT.line(p.dotLeftX, y, W - 14, y, { stroke: '#111111', 'stroke-width': 2.6 });
      s += PT.dot(p.dotLeftX, y, 5.5, '#111111');
      s += PT.dot(p.dotRightX, y, 5.5, '#111111');
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_256.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_256",
    img_ids: ["IMG_256"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "양쪽으로 연장한 직선",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "dotLeftX": 58,
      "dotRightX": 182
    },
    variationParams: {
      "dotLeftX": 72,
      "dotRightX": 168
    },
    render(p, PT) {
      const W = 240, H = 52, y = H / 2;
      let s = PT.line(14, y, W - 14, y, { stroke: '#111111', 'stroke-width': 2.6 });
      s += PT.dot(p.dotLeftX, y, 5.5, '#111111');
      s += PT.dot(p.dotRightX, y, 5.5, '#111111');
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_257.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_257",
    img_ids: ["IMG_257"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "둔각삼각형 (직각삼각형 찾기)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "pts": [
        [
          24,
          114
        ],
        [
          94,
          114
        ],
        [
          136,
          20
        ]
      ]
    },
    variationParams: {
      "pts": [
        [
          20,
          112
        ],
        [
          84,
          112
        ],
        [
          140,
          26
        ]
      ]
    },
    render(p, PT) {
      return PT.svg(160, 134, PT.polygon(p.pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_258.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_258",
    img_ids: ["IMG_258"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "예각삼각형 (직각삼각형 찾기)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "baseW": 112,
      "h": 98
    },
    variationParams: {
      "baseW": 100,
      "h": 104
    },
    render(p, PT) {
      const W = 156, H = 132;
      const top = [W / 2, (H - p.h) / 2];
      const bl = [W / 2 - p.baseW / 2, top[1] + p.h];
      const br = [W / 2 + p.baseW / 2, top[1] + p.h];
      return PT.svg(W, H, PT.polygon([top, bl, br], { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_259.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_259",
    img_ids: ["IMG_259"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "직각삼각형",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "w": 120,
      "h": 92,
      "flipX": false
    },
    variationParams: {
      "w": 112,
      "h": 98,
      "flipX": true
    },
    render(p, PT) {
      const W = 160, H = 130;
      const x0 = 20, y0 = 19;
      const pts = p.flipX
        ? [[x0 + p.w, y0], [x0 + p.w, y0 + p.h], [x0, y0 + p.h]]
        : [[x0, y0], [x0, y0 + p.h], [x0 + p.w, y0 + p.h]];
      return PT.svg(W, H, PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_260.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_260",
    img_ids: ["IMG_260"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "직사각형 종이접기 길이 구하기",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "wCm": 13,
      "hCm": 7,
      "fill": "#fff15c",
      "foldFill": "#ffd54f"
    },
    variationParams: {
      "wCm": 15,
      "hCm": 6,
      "fill": "#c8f0b4",
      "foldFill": "#9ad87e"
    },
    render(p, PT) {
      const W = 404, H = 140;
      const scale = 8.0;
      const rw = p.wCm * scale;
      const rh = p.hCm * scale;
      const lx = 54, ly = 34;
      let s = '';

      // Left rectangle ㄱㄴㄷㄹ
      s += PT.rect(lx, ly, rw, rh, { fill: p.fill, stroke: '#111111', 'stroke-width': 1.6 });
      s += PT.text(lx - 11, ly - 8, 'ㄱ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(lx - 11, ly + rh + 9, 'ㄴ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(lx + rw + 11, ly + rh + 9, 'ㄷ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(lx + rw + 11, ly - 8, 'ㄹ', { 'font-size': 12.5, 'font-weight': '600' });
      // Dimensions
      s += PT.dimArc(lx, ly, lx, ly + rh, `${p.hCm} cm`, { bulge: 16, stroke: '#455a64', fontSize: 11.5, labelOffset: 10 });
      s += PT.dimArc(lx, ly + rh, lx + rw, ly + rh, `${p.wCm} cm`, { bulge: 15, stroke: '#455a64', fontSize: 11.5, labelOffset: 4 });

      // Transition arrow
      const ax = lx + rw + 26;
      s += PT.arrow(ax, ly + rh / 2, ax + 24, ly + rh / 2, { stroke: '#333333', 'stroke-width': 1.8, headLen: 7 });

      // Right folded shape
      const rx = ax + 42, ry = ly;
      const foldX = rx + rw - rh; // since folding right corner ㄹ onto bottom edge makes a rh × rh square on the right!
      // Remaining rectangle ㄱㄴㅂㅁ + folded triangle ㅁㅂㄷ
      s += PT.rect(rx, ry, rw - rh, rh, { fill: p.fill, stroke: '#111111', 'stroke-width': 1.6 });
      s += PT.polygon([[foldX, ry], [foldX, ry + rh], [rx + rw, ry + rh]], { fill: p.foldFill, stroke: '#111111', 'stroke-width': 1.6 });
      // Dashed original corner ㄹ
      s += PT.dashedLine(foldX, ry, rx + rw, ry, { stroke: '#666666', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
      s += PT.dashedLine(rx + rw, ry, rx + rw, ry + rh, { stroke: '#666666', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
      // Fold arrow
      s += PT.path(`M ${PT.n(rx + rw - 10)} ${PT.n(ry + 8)} Q ${PT.n(foldX + rh * 0.45)} ${PT.n(ry + rh * 0.35)} ${PT.n(foldX + 8)} ${PT.n(ry + rh - 10)}`, {
        stroke: '#d84315',
        'stroke-width': 1.4,
      });
      s += PT.polygon([[foldX + 6, ry + rh - 8], [foldX + 13, ry + rh - 12], [foldX + 9, ry + rh - 16]], { fill: '#d84315', stroke: 'none' });

      // Labels on right figure
      s += PT.text(rx - 10, ry - 8, 'ㄱ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(foldX, ry - 10, 'ㅁ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(rx + rw + 10, ry - 8, 'ㄹ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(rx - 10, ry + rh + 10, 'ㄴ', { 'font-size': 12.5, 'font-weight': '600' });
      s += PT.text(foldX + 2, ry + rh + 13, 'ㅂ(ㄹ)', { 'font-size': 11.5, 'font-weight': '600' });
      s += PT.text(rx + rw + 10, ry + rh + 10, 'ㄷ', { 'font-size': 12.5, 'font-weight': '600' });

      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_261.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_261",
    img_ids: ["IMG_261"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "물감에 가려진 세로 곱셈식",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "top": 17,
      "prod": 85
    },
    variationParams: {
      "top": 19,
      "prod": 76
    },
    render(p, PT) {
      const W = 136, H = 166;
      let s = '';
      s += PT.text(92, 34, String(p.top), { 'font-size': 32, 'font-weight': '600', 'text-anchor': 'end' });
      s += PT.text(38, 76, '×', { 'font-size': 26, 'font-weight': '600' });
      // Inkblot smudge covering multiplier digit
      s += PT.ellipse(78, 75, 19, 13, { fill: '#222222', stroke: '#111111', 'stroke-width': 1 });
      s += PT.circle(64, 71, 8, { fill: '#222222', stroke: 'none' });
      s += PT.circle(90, 78, 7, { fill: '#222222', stroke: 'none' });
      s += PT.circle(81, 66, 7, { fill: '#222222', stroke: 'none' });
      s += PT.line(22, 102, 114, 102, { stroke: '#111111', 'stroke-width': 2.2 });
      s += PT.text(92, 134, String(p.prod), { 'font-size': 32, 'font-weight': '600', 'text-anchor': 'end' });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_262.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_262",
    img_ids: ["IMG_262"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "반직선 이름 쓰기 (반직선 ㄷㄹ)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "p1": "ㄷ",
      "p2": "ㄹ",
      "extendRight": true
    },
    variationParams: {
      "p1": "ㄱ",
      "p2": "ㄴ",
      "extendRight": true
    },
    render(p, PT) {
      const W = 280, H = 74, y = 48;
      const x1 = 36, x2 = 210;
      let s = '';
      if (p.extendRight) {
        s += PT.line(x1, y, W - 20, y, { stroke: '#111111', 'stroke-width': 2 });
      } else {
        s += PT.line(20, y, x2, y, { stroke: '#111111', 'stroke-width': 2 });
      }
      s += PT.dot(x1, y, 4, '#111111');
      s += PT.dot(x2, y, 4, '#111111');
      s += PT.text(x1, y - 20, p.p1, { 'font-size': 16, 'font-weight': '700' });
      s += PT.text(x2, y - 20, p.p2, { 'font-size': 16, 'font-weight': '700' });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_263.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_263",
    img_ids: ["IMG_263"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "색종이 점선 자르기 (직각삼각형 개수)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "size": 140,
      "fill": "#ffffff",
      "mirror": false
    },
    variationParams: {
      "size": 140,
      "fill": "#fffde7",
      "mirror": true
    },
    render(p, PT) {
      const W = 176, H = 176, x = 18, y = 18, sz = p.size;
      let s = PT.rect(x, y, sz, sz, { fill: p.fill, stroke: '#111111', 'stroke-width': 2 });
      const midY = y + sz / 2;
      s += PT.dashedLine(x, midY, x + sz, midY, { 'stroke-width': 1.8 });
      if (!p.mirror) {
        s += PT.dashedLine(x, y, x + sz, midY, { 'stroke-width': 1.8 });
        s += PT.dashedLine(x, midY, x + sz, y + sz, { 'stroke-width': 1.8 });
      } else {
        s += PT.dashedLine(x + sz, y, x, midY, { 'stroke-width': 1.8 });
        s += PT.dashedLine(x + sz, midY, x, y + sz, { 'stroke-width': 1.8 });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_264.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_264",
    img_ids: ["IMG_264"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "평행사변형 (정사각형 판별)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "w": 96,
      "h": 108,
      "skew": 48
    },
    variationParams: {
      "w": 108,
      "h": 94,
      "skew": 38
    },
    render(p, PT) {
      const W = 180, H = 140;
      const x0 = (W - p.w - p.skew) / 2, y0 = (H - p.h) / 2;
      const pts = [
        [x0 + p.skew, y0],
        [x0 + p.skew + p.w, y0],
        [x0 + p.w, y0 + p.h],
        [x0, y0 + p.h],
      ];
      return PT.svg(W, H, PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 }), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_265.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_265",
    img_ids: ["IMG_265"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "초바늘 회전 시각 구하기 시계",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "hour": 12,
      "minute": 15,
      "second": 10
    },
    variationParams: {
      "hour": 10,
      "minute": 25,
      "second": 30
    },
    render(p, PT) {
      return PT.svg(180, 180, PT.clock(90, 90, 78, p.hour, p.minute, p.second), { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_266.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_266",
    img_ids: ["IMG_266"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정사각형 격자 점선 분할",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "rows": 3,
      "cols": 3
    },
    variationParams: {
      "rows": 2,
      "cols": 3
    },
    render(p, PT) {
      const W = 148, H = 148, x = 20, y = 20, sz = 108;
      let s = PT.rect(x, y, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      for (let c = 1; c < p.cols; c++) {
        const cx = x + (sz * c) / p.cols;
        s += PT.dashedLine(cx, y, cx, y + sz, { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      for (let r = 1; r < p.rows; r++) {
        const ry = y + (sz * r) / p.rows;
        s += PT.dashedLine(x, ry, x + sz, ry, { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_267.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_267",
    img_ids: ["IMG_267"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정삼각형 중심 3등분",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "r": 62,
      "rotateDeg": -90
    },
    variationParams: {
      "r": 62,
      "rotateDeg": 90
    },
    render(p, PT) {
      const W = 152, H = 144, cx = 76, cy = p.rotateDeg === -90 ? 86 : 60;
      const pts = PT.regularPolygonPts(cx, cy, p.r, 3, p.rotateDeg);
      let s = PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      for (const pt of pts) {
        s += PT.dashedLine(cx, cy, pt[0], pt[1], { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_268.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_268",
    img_ids: ["IMG_268"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "정육각형 6등분 점선 분할",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "r": 58,
      "rotateDeg": 0
    },
    variationParams: {
      "r": 58,
      "rotateDeg": 30
    },
    render(p, PT) {
      const W = 152, H = 144, cx = 76, cy = 72;
      const pts = PT.regularPolygonPts(cx, cy, p.r, 6, p.rotateDeg);
      let s = PT.polygon(pts, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      for (let i = 0; i < 3; i++) {
        s += PT.dashedLine(pts[i][0], pts[i][1], pts[i + 3][0], pts[i + 3][1], { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_269.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_269",
    img_ids: ["IMG_269"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "원 4등분 점선 분할",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "parts": 4,
      "rotateDeg": 0
    },
    variationParams: {
      "parts": 4,
      "rotateDeg": 45
    },
    render(p, PT) {
      const W = 148, H = 148, cx = 74, cy = 74, r = 56;
      let s = PT.circle(cx, cy, r, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      const step = 360 / p.parts;
      for (let i = 0; i < p.parts; i++) {
        const a = ((p.rotateDeg + i * step) * Math.PI) / 180;
        s += PT.dashedLine(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), { 'stroke-width': 1.5, 'stroke-dasharray': '4,3' });
      }
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_270.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_270",
    img_ids: ["IMG_270"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "직사각형 6등분 분수 색칠 (3/6)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "rows": 2,
      "cols": 3,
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
        ]
      ],
      "fill": "#c8c8c8"
    },
    variationParams: {
      "rows": 2,
      "cols": 3,
      "shaded": [
        [
          0,
          1
        ],
        [
          1,
          0
        ],
        [
          1,
          2
        ]
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 216, H = 148;
      const x = 18, y = 16, rw = 180, rh = 116;
      const cw = rw / p.cols, ch = rh / p.rows;
      let s = '';
      for (const [r, c] of p.shaded) {
        s += PT.rect(x + c * cw, y + r * ch, cw, ch, { fill: p.fill, stroke: 'none' });
      }
      for (let c = 1; c < p.cols; c++) {
        s += PT.dashedLine(x + c * cw, y, x + c * cw, y + rh, { 'stroke-width': 1.6 });
      }
      for (let r = 1; r < p.rows; r++) {
        s += PT.dashedLine(x, y + r * ch, x + rw, y + r * ch, { 'stroke-width': 1.6 });
      }
      s += PT.rect(x, y, rw, rh, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/templates/TPL_IMG_271.js"] = function(module, exports, require) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_271",
    img_ids: ["IMG_271"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "직사각형 직각삼각형 4등분 색칠 (2/4)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "shaded": [
        0,
        2
      ],
      "fill": "#c8c8c8"
    },
    variationParams: {
      "shaded": [
        0,
        1,
        2
      ],
      "fill": "#b3d4fc"
    },
    render(p, PT) {
      const W = 224, H = 128;
      const x = 18, y = 16, rw = 188, rh = 96;
      const mx = x + rw / 2;
      const tris = [
        [[x, y], [mx, y], [x, y + rh]],
        [[mx, y], [mx, y + rh], [x, y + rh]],
        [[mx, y], [x + rw, y], [mx, y + rh]],
        [[x + rw, y], [x + rw, y + rh], [mx, y + rh]],
      ];
      let s = '';
      for (const idx of p.shaded) {
        s += PT.polygon(tris[idx % 4], { fill: p.fill, stroke: 'none' });
      }
      s += PT.dashedLine(mx, y, mx, y + rh, { 'stroke-width': 1.6 });
      s += PT.dashedLine(x, y + rh, mx, y, { 'stroke-width': 1.6 });
      s += PT.dashedLine(mx, y + rh, x + rw, y, { 'stroke-width': 1.6 });
      s += PT.rect(x, y, rw, rh, { fill: 'none', stroke: '#111111', 'stroke-width': 2 });
      return PT.svg(W, H, s, { bg: '#ffffff' });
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

  };

  __mods["stage2/B4/index.js"] = function(module, exports, require) {
'use strict';
const PT = require('./picture_tool.js');
const byImgId = {};
byImgId['IMG_214'] = require('./templates/TPL_IMG_214.js');
byImgId['IMG_215'] = require('./templates/TPL_IMG_215.js');
byImgId['IMG_216'] = require('./templates/TPL_IMG_216.js');
byImgId['IMG_217'] = require('./templates/TPL_IMG_217.js');
byImgId['IMG_218'] = require('./templates/TPL_IMG_218.js');
byImgId['IMG_219'] = require('./templates/TPL_IMG_219.js');
byImgId['IMG_220'] = require('./templates/TPL_IMG_220.js');
byImgId['IMG_221'] = require('./templates/TPL_IMG_221.js');
byImgId['IMG_222'] = require('./templates/TPL_IMG_222.js');
byImgId['IMG_223'] = require('./templates/TPL_IMG_223.js');
byImgId['IMG_224'] = require('./templates/TPL_IMG_224.js');
byImgId['IMG_225'] = require('./templates/TPL_IMG_225.js');
byImgId['IMG_226'] = require('./templates/TPL_IMG_226.js');
byImgId['IMG_227'] = require('./templates/TPL_IMG_227.js');
byImgId['IMG_228'] = require('./templates/TPL_IMG_228.js');
byImgId['IMG_229'] = require('./templates/TPL_IMG_229.js');
byImgId['IMG_230'] = require('./templates/TPL_IMG_230.js');
byImgId['IMG_231'] = require('./templates/TPL_IMG_231.js');
byImgId['IMG_232'] = require('./templates/TPL_IMG_232.js');
byImgId['IMG_233'] = require('./templates/TPL_IMG_233.js');
byImgId['IMG_234'] = require('./templates/TPL_IMG_234.js');
byImgId['IMG_235'] = require('./templates/TPL_IMG_235.js');
byImgId['IMG_236'] = require('./templates/TPL_IMG_236.js');
byImgId['IMG_237'] = require('./templates/TPL_IMG_237.js');
byImgId['IMG_238'] = require('./templates/TPL_IMG_238.js');
byImgId['IMG_239'] = require('./templates/TPL_IMG_239.js');
byImgId['IMG_240'] = require('./templates/TPL_IMG_240.js');
byImgId['IMG_241'] = require('./templates/TPL_IMG_241.js');
byImgId['IMG_242'] = require('./templates/TPL_IMG_242.js');
byImgId['IMG_243'] = require('./templates/TPL_IMG_243.js');
byImgId['IMG_244'] = require('./templates/TPL_IMG_244.js');
byImgId['IMG_245'] = require('./templates/TPL_IMG_245.js');
byImgId['IMG_246'] = require('./templates/TPL_IMG_246.js');
byImgId['IMG_247'] = require('./templates/TPL_IMG_247.js');
byImgId['IMG_248'] = require('./templates/TPL_IMG_248.js');
byImgId['IMG_249'] = require('./templates/TPL_IMG_249.js');
byImgId['IMG_250'] = require('./templates/TPL_IMG_250.js');
byImgId['IMG_251'] = require('./templates/TPL_IMG_251.js');
byImgId['IMG_252'] = require('./templates/TPL_IMG_252.js');
byImgId['IMG_253'] = require('./templates/TPL_IMG_253.js');
byImgId['IMG_254'] = require('./templates/TPL_IMG_254.js');
byImgId['IMG_255'] = require('./templates/TPL_IMG_255.js');
byImgId['IMG_256'] = require('./templates/TPL_IMG_256.js');
byImgId['IMG_257'] = require('./templates/TPL_IMG_257.js');
byImgId['IMG_258'] = require('./templates/TPL_IMG_258.js');
byImgId['IMG_259'] = require('./templates/TPL_IMG_259.js');
byImgId['IMG_260'] = require('./templates/TPL_IMG_260.js');
byImgId['IMG_261'] = require('./templates/TPL_IMG_261.js');
byImgId['IMG_262'] = require('./templates/TPL_IMG_262.js');
byImgId['IMG_263'] = require('./templates/TPL_IMG_263.js');
byImgId['IMG_264'] = require('./templates/TPL_IMG_264.js');
byImgId['IMG_265'] = require('./templates/TPL_IMG_265.js');
byImgId['IMG_266'] = require('./templates/TPL_IMG_266.js');
byImgId['IMG_267'] = require('./templates/TPL_IMG_267.js');
byImgId['IMG_268'] = require('./templates/TPL_IMG_268.js');
byImgId['IMG_269'] = require('./templates/TPL_IMG_269.js');
byImgId['IMG_270'] = require('./templates/TPL_IMG_270.js');
byImgId['IMG_271'] = require('./templates/TPL_IMG_271.js');
module.exports = { PT, byImgId };
  };

  __mods["src/catalog_meta.js"] = function(module, exports, require) {
'use strict';
const VALID = [{"item_id":"3-1_수학_1단원_기본1_Q01","unit":"1단원","q_num":1,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q02","unit":"1단원","q_num":2,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본1_Q03","unit":"1단원","q_num":3,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"계산","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q04","unit":"1단원","q_num":4,"eval_topic":"덧셈하기 (2)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본1_Q05","unit":"1단원","q_num":5,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_1단원_기본1_Q06","unit":"1단원","q_num":6,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q07","unit":"1단원","q_num":7,"eval_topic":"덧셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본1_Q08","unit":"1단원","q_num":8,"eval_topic":"덧셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q09","unit":"1단원","q_num":9,"eval_topic":"덧셈하기 (3)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_1단원_기본1_Q10","unit":"1단원","q_num":10,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본1_Q11","unit":"1단원","q_num":11,"eval_topic":"뺄셈하기 (1)","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q12","unit":"1단원","q_num":12,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"추론","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q13","unit":"1단원","q_num":13,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q14","unit":"1단원","q_num":14,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q15","unit":"1단원","q_num":15,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q16","unit":"1단원","q_num":16,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본1_Q17","unit":"1단원","q_num":17,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q18","unit":"1단원","q_num":18,"eval_topic":"뺄셈하기 (3)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_1단원_기본1_Q19","unit":"1단원","q_num":19,"eval_topic":"덧셈과 뺄셈","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본1_Q20","unit":"1단원","q_num":20,"eval_topic":"덧셈과 뺄셈","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q01","unit":"1단원","q_num":1,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q02","unit":"1단원","q_num":2,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q03","unit":"1단원","q_num":3,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본2_Q05","unit":"1단원","q_num":5,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_1단원_기본2_Q06","unit":"1단원","q_num":6,"eval_topic":"덧셈하기 (2)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q07","unit":"1단원","q_num":7,"eval_topic":"덧셈하기 (3)","difficulty":"중","domain":"계산","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q08","unit":"1단원","q_num":8,"eval_topic":"덧셈하기 (3)","difficulty":"상","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q09","unit":"1단원","q_num":9,"eval_topic":"덧셈하기 (3)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q10","unit":"1단원","q_num":10,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q11","unit":"1단원","q_num":11,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본2_Q12","unit":"1단원","q_num":12,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"계산","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q13","unit":"1단원","q_num":13,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_1단원_기본2_Q14","unit":"1단원","q_num":14,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q15","unit":"1단원","q_num":15,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본2_Q16","unit":"1단원","q_num":16,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_1단원_기본2_Q17","unit":"1단원","q_num":17,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q18","unit":"1단원","q_num":18,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본2_Q19","unit":"1단원","q_num":19,"eval_topic":"덧셈과 뺄셈","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_1단원_기본2_Q20","unit":"1단원","q_num":20,"eval_topic":"덧셈과 뺄셈","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q01","unit":"1단원","q_num":1,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q02","unit":"1단원","q_num":2,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q03","unit":"1단원","q_num":3,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"추론","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q04","unit":"1단원","q_num":4,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q05","unit":"1단원","q_num":5,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_1단원_기본3_Q06","unit":"1단원","q_num":6,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q07","unit":"1단원","q_num":7,"eval_topic":"덧셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_1단원_기본3_Q08","unit":"1단원","q_num":8,"eval_topic":"덧셈하기 (3)","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q09","unit":"1단원","q_num":9,"eval_topic":"덧셈하기 (3)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_1단원_기본3_Q10","unit":"1단원","q_num":10,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q11","unit":"1단원","q_num":11,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본3_Q12","unit":"1단원","q_num":12,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본3_Q13","unit":"1단원","q_num":13,"eval_topic":"뺄셈하기 (2)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본3_Q14","unit":"1단원","q_num":14,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q16","unit":"1단원","q_num":16,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q17","unit":"1단원","q_num":17,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q18","unit":"1단원","q_num":18,"eval_topic":"뺄셈하기 (3)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본3_Q19","unit":"1단원","q_num":19,"eval_topic":"덧셈과 뺄셈","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_1단원_기본3_Q20","unit":"1단원","q_num":20,"eval_topic":"덧셈과 뺄셈","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본4_Q01","unit":"1단원","q_num":1,"eval_topic":"덧셈하기 (1)","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본4_Q02","unit":"1단원","q_num":2,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본4_Q03","unit":"1단원","q_num":3,"eval_topic":"덧셈하기 (2)","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본4_Q04","unit":"1단원","q_num":4,"eval_topic":"덧셈하기 (3)","difficulty":"상","domain":"문제해결","score":"12","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본4_Q05","unit":"1단원","q_num":5,"eval_topic":"덧셈하기 (3)","difficulty":"상","domain":"문제해결","score":"12","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_1단원_기본4_Q06","unit":"1단원","q_num":6,"eval_topic":"뺄셈하기 (1)","difficulty":"하","domain":"계산","score":"8","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본4_Q07","unit":"1단원","q_num":7,"eval_topic":"뺄셈하기 (2)","difficulty":"중","domain":"추론","score":"10","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_1단원_기본4_Q08","unit":"1단원","q_num":8,"eval_topic":"뺄셈하기 (3)","difficulty":"하","domain":"추론","score":"10","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_1단원_기본4_Q09","unit":"1단원","q_num":9,"eval_topic":"덧셈과 뺄셈","difficulty":"중","domain":"계산","score":"8","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_1단원_기본4_Q10","unit":"1단원","q_num":10,"eval_topic":"덧셈과 뺄셈","difficulty":"중","domain":"추론","score":"10","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q01","unit":"2단원","q_num":1,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":3,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_2단원_기본1_Q03","unit":"2단원","q_num":3,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q05","unit":"2단원","q_num":5,"eval_topic":"각 알아보기","difficulty":"중","domain":"계산","score":"5","image_count":3,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q06","unit":"2단원","q_num":6,"eval_topic":"직각 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q07","unit":"2단원","q_num":7,"eval_topic":"직각 알아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본1_Q08","unit":"2단원","q_num":8,"eval_topic":"직각삼각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":3,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q09","unit":"2단원","q_num":9,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q10","unit":"2단원","q_num":10,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q11","unit":"2단원","q_num":11,"eval_topic":"직사각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":4,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본1_Q12","unit":"2단원","q_num":12,"eval_topic":"직사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_2단원_기본1_Q13","unit":"2단원","q_num":13,"eval_topic":"정사각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q14","unit":"2단원","q_num":14,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q15","unit":"2단원","q_num":15,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q16","unit":"2단원","q_num":16,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본1_Q17","unit":"2단원","q_num":17,"eval_topic":"정사각형 알아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본1_Q18","unit":"2단원","q_num":18,"eval_topic":"직사각형, 정사각형 알아보기","difficulty":"중","domain":"이해","score":"6","image_count":1,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본1_Q19","unit":"2단원","q_num":19,"eval_topic":"직사각형, 정사각형 알아보기","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_2단원_기본1_Q20","unit":"2단원","q_num":20,"eval_topic":"도형의 수 찾아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q01","unit":"2단원","q_num":1,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"6","image_count":4,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_2단원_기본2_Q02","unit":"2단원","q_num":2,"eval_topic":"선의 종류 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q03","unit":"2단원","q_num":3,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":2,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_2단원_기본2_Q04","unit":"2단원","q_num":4,"eval_topic":"각 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":4,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_2단원_기본2_Q05","unit":"2단원","q_num":5,"eval_topic":"각 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q06","unit":"2단원","q_num":6,"eval_topic":"직각 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q07","unit":"2단원","q_num":7,"eval_topic":"직각 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q08","unit":"2단원","q_num":8,"eval_topic":"직각삼각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_2단원_기본2_Q09","unit":"2단원","q_num":9,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q11","unit":"2단원","q_num":11,"eval_topic":"직사각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":4,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_2단원_기본2_Q12","unit":"2단원","q_num":12,"eval_topic":"직사각형 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본2_Q13","unit":"2단원","q_num":13,"eval_topic":"직사각형 알아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본2_Q14","unit":"2단원","q_num":14,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q15","unit":"2단원","q_num":15,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q16","unit":"2단원","q_num":16,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q17","unit":"2단원","q_num":17,"eval_topic":"정사각형 알아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본2_Q18","unit":"2단원","q_num":18,"eval_topic":"직각삼각형, 정사각형 알아보기","difficulty":"중","domain":"이해","score":"6","image_count":1,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_2단원_기본2_Q19","unit":"2단원","q_num":19,"eval_topic":"직사각형, 정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본2_Q20","unit":"2단원","q_num":20,"eval_topic":"도형의 수 찾아보기","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q01","unit":"2단원","q_num":1,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q02","unit":"2단원","q_num":2,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"6","image_count":2,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_2단원_기본3_Q03","unit":"2단원","q_num":3,"eval_topic":"선의 종류 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q04","unit":"2단원","q_num":4,"eval_topic":"각 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본3_Q05","unit":"2단원","q_num":5,"eval_topic":"각 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q06","unit":"2단원","q_num":6,"eval_topic":"직각 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q07","unit":"2단원","q_num":7,"eval_topic":"직각 알아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본3_Q08","unit":"2단원","q_num":8,"eval_topic":"직각삼각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":3,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q09","unit":"2단원","q_num":9,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q10","unit":"2단원","q_num":10,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q11","unit":"2단원","q_num":11,"eval_topic":"직사각형 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q12","unit":"2단원","q_num":12,"eval_topic":"직사각형 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q14","unit":"2단원","q_num":14,"eval_topic":"정사각형 알아보기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본3_Q15","unit":"2단원","q_num":15,"eval_topic":"정사각형 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본3_Q17","unit":"2단원","q_num":17,"eval_topic":"정사각형 알아보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본3_Q18","unit":"2단원","q_num":18,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본3_Q19","unit":"2단원","q_num":19,"eval_topic":"직사각형, 정사각형 알아보기","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_2단원_기본3_Q20","unit":"2단원","q_num":20,"eval_topic":"도형의 수 찾아보기","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본4_Q01","unit":"2단원","q_num":1,"eval_topic":"선의 종류 알아보기","difficulty":"중","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본4_Q03","unit":"2단원","q_num":3,"eval_topic":"직각 알아보기","difficulty":"하","domain":"이해","score":"8","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본4_Q04","unit":"2단원","q_num":4,"eval_topic":"직각삼각형 알아보기","difficulty":"하","domain":"이해","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본4_Q05","unit":"2단원","q_num":5,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"계산","score":"10","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본4_Q06","unit":"2단원","q_num":6,"eval_topic":"직사각형 알아보기","difficulty":"중","domain":"추론","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_2단원_기본4_Q08","unit":"2단원","q_num":8,"eval_topic":"정사각형 알아보기","difficulty":"하","domain":"이해","score":"8","image_count":1,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_2단원_기본4_Q09","unit":"2단원","q_num":9,"eval_topic":"정사각형 알아보기","difficulty":"상","domain":"문제해결","score":"12","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_2단원_기본4_Q10","unit":"2단원","q_num":10,"eval_topic":"도형의 수 찾아보기","difficulty":"중","domain":"문제해결","score":"10","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q01","unit":"3단원","q_num":1,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q02","unit":"3단원","q_num":2,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q03","unit":"3단원","q_num":3,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"추론","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q04","unit":"3단원","q_num":4,"eval_topic":"똑같이 나누기(1)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q05","unit":"3단원","q_num":5,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_3단원_기본1_Q06","unit":"3단원","q_num":6,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q07","unit":"3단원","q_num":7,"eval_topic":"똑같이 나누기(2)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q08","unit":"3단원","q_num":8,"eval_topic":"똑같이 나누기(2)","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_3단원_기본1_Q09","unit":"3단원","q_num":9,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q10","unit":"3단원","q_num":10,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q11","unit":"3단원","q_num":11,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q12","unit":"3단원","q_num":12,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q13","unit":"3단원","q_num":13,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q14","unit":"3단원","q_num":14,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_3단원_기본1_Q15","unit":"3단원","q_num":15,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q16","unit":"3단원","q_num":16,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"하","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본1_Q17","unit":"3단원","q_num":17,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q18","unit":"3단원","q_num":18,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_3단원_기본1_Q19","unit":"3단원","q_num":19,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"추론","score":"5","image_count":2,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본1_Q20","unit":"3단원","q_num":20,"eval_topic":"상황에 맞는 나눗셈하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q01","unit":"3단원","q_num":1,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q02","unit":"3단원","q_num":2,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q03","unit":"3단원","q_num":3,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본2_Q04","unit":"3단원","q_num":4,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q05","unit":"3단원","q_num":5,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q06","unit":"3단원","q_num":6,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q07","unit":"3단원","q_num":7,"eval_topic":"똑같이 나누기(2)","difficulty":"하","domain":"계산","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q08","unit":"3단원","q_num":8,"eval_topic":"똑같이 나누기(2)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_3단원_기본2_Q09","unit":"3단원","q_num":9,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_3단원_기본2_Q10","unit":"3단원","q_num":10,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_3단원_기본2_Q11","unit":"3단원","q_num":11,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"이해","score":"4","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q12","unit":"3단원","q_num":12,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q13","unit":"3단원","q_num":13,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_3단원_기본2_Q14","unit":"3단원","q_num":14,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_3단원_기본2_Q15","unit":"3단원","q_num":15,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_3단원_기본2_Q16","unit":"3단원","q_num":16,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"하","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본2_Q17","unit":"3단원","q_num":17,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본2_Q18","unit":"3단원","q_num":18,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본2_Q19","unit":"3단원","q_num":19,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본2_Q20","unit":"3단원","q_num":20,"eval_topic":"상황에 맞는 나눗셈하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q01","unit":"3단원","q_num":1,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q02","unit":"3단원","q_num":2,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q03","unit":"3단원","q_num":3,"eval_topic":"똑같이 나누기(1)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q04","unit":"3단원","q_num":4,"eval_topic":"똑같이 나누기(1)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q05","unit":"3단원","q_num":5,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본3_Q06","unit":"3단원","q_num":6,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q07","unit":"3단원","q_num":7,"eval_topic":"똑같이 나누기(2)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q08","unit":"3단원","q_num":8,"eval_topic":"똑같이 나누기(2)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_3단원_기본3_Q09","unit":"3단원","q_num":9,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"식 작성형(순서 무관 복수식) -> 다중 식 입력 검증 변형"},{"item_id":"3-1_수학_3단원_기본3_Q10","unit":"3단원","q_num":10,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_3단원_기본3_Q11","unit":"3단원","q_num":11,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_3단원_기본3_Q12","unit":"3단원","q_num":12,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q13","unit":"3단원","q_num":13,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q14","unit":"3단원","q_num":14,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q15","unit":"3단원","q_num":15,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_3단원_기본3_Q16","unit":"3단원","q_num":16,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q17","unit":"3단원","q_num":17,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q18","unit":"3단원","q_num":18,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"상","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본3_Q19","unit":"3단원","q_num":19,"eval_topic":"상황에 맞는 나눗셈하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_3단원_기본3_Q20","unit":"3단원","q_num":20,"eval_topic":"상황에 맞는 나눗셈하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q01","unit":"3단원","q_num":1,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"8","image_count":1,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_3단원_기본4_Q02","unit":"3단원","q_num":2,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"8","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q03","unit":"3단원","q_num":3,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"이해","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q04","unit":"3단원","q_num":4,"eval_topic":"똑같이 나누기(2)","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q05","unit":"3단원","q_num":5,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q06","unit":"3단원","q_num":6,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"계산","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q07","unit":"3단원","q_num":7,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"추론","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q08","unit":"3단원","q_num":8,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"하","domain":"이해","score":"12","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_3단원_기본4_Q09","unit":"3단원","q_num":9,"eval_topic":"나눗셈의 몫을 곱셈구구로 구하기","difficulty":"상","domain":"계산","score":"10","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_3단원_기본4_Q10","unit":"3단원","q_num":10,"eval_topic":"상황에 맞는 나눗셈하기","difficulty":"상","domain":"문제해결","score":"12","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본1_Q01","unit":"4단원","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q02","unit":"4단원","q_num":2,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_4단원_기본1_Q03","unit":"4단원","q_num":3,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본1_Q04","unit":"4단원","q_num":4,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q05","unit":"4단원","q_num":5,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q06","unit":"4단원","q_num":6,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q07","unit":"4단원","q_num":7,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본1_Q08","unit":"4단원","q_num":8,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_4단원_기본1_Q09","unit":"4단원","q_num":9,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q10","unit":"4단원","q_num":10,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본1_Q11","unit":"4단원","q_num":11,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본1_Q12","unit":"4단원","q_num":12,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q13","unit":"4단원","q_num":13,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q14","unit":"4단원","q_num":14,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q15","unit":"4단원","q_num":15,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본1_Q16","unit":"4단원","q_num":16,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q17","unit":"4단원","q_num":17,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본1_Q18","unit":"4단원","q_num":18,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본1_Q19","unit":"4단원","q_num":19,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본1_Q20","unit":"4단원","q_num":20,"eval_topic":"수 카드를 이용하여 곱셈 만들기","difficulty":"상","domain":"문제해결","score":"6","image_count":4,"qr_reason":"식 작성형(순서 무관 복수식) -> 다중 식 입력 검증 변형"},{"item_id":"3-1_수학_4단원_기본2_Q01","unit":"4단원","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본2_Q02","unit":"4단원","q_num":2,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q03","unit":"4단원","q_num":3,"eval_topic":"(몇십)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q04","unit":"4단원","q_num":4,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본2_Q05","unit":"4단원","q_num":5,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본2_Q06","unit":"4단원","q_num":6,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_4단원_기본2_Q07","unit":"4단원","q_num":7,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본2_Q08","unit":"4단원","q_num":8,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q09","unit":"4단원","q_num":9,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q10","unit":"4단원","q_num":10,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본2_Q11","unit":"4단원","q_num":11,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본2_Q12","unit":"4단원","q_num":12,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본2_Q13","unit":"4단원","q_num":13,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_4단원_기본2_Q14","unit":"4단원","q_num":14,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q15","unit":"4단원","q_num":15,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q16","unit":"4단원","q_num":16,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_4단원_기본2_Q17","unit":"4단원","q_num":17,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본2_Q18","unit":"4단원","q_num":18,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본2_Q19","unit":"4단원","q_num":19,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_4단원_기본2_Q20","unit":"4단원","q_num":20,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q01","unit":"4단원","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q02","unit":"4단원","q_num":2,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_4단원_기본3_Q03","unit":"4단원","q_num":3,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q04","unit":"4단원","q_num":4,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q05","unit":"4단원","q_num":5,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q06","unit":"4단원","q_num":6,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q07","unit":"4단원","q_num":7,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본3_Q08","unit":"4단원","q_num":8,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q09","unit":"4단원","q_num":9,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q10","unit":"4단원","q_num":10,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본3_Q11","unit":"4단원","q_num":11,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q12","unit":"4단원","q_num":12,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_4단원_기본3_Q13","unit":"4단원","q_num":13,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q14","unit":"4단원","q_num":14,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본3_Q15","unit":"4단원","q_num":15,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q16","unit":"4단원","q_num":16,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q17","unit":"4단원","q_num":17,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본3_Q18","unit":"4단원","q_num":18,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q19","unit":"4단원","q_num":19,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본3_Q20","unit":"4단원","q_num":20,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본4_Q01","unit":"4단원","q_num":1,"eval_topic":"(몇십)×(몇) 계산하기","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본4_Q02","unit":"4단원","q_num":2,"eval_topic":"(몇십)×(몇) 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_4단원_기본4_Q03","unit":"4단원","q_num":3,"eval_topic":"(몇십)×(몇) 계산하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q04","unit":"4단원","q_num":4,"eval_topic":"(몇십)×(몇) 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q05","unit":"4단원","q_num":5,"eval_topic":"올림이 없는 (몇십몇)×(몇) 계산하기","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본4_Q06","unit":"4단원","q_num":6,"eval_topic":"올림이 없는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q07","unit":"4단원","q_num":7,"eval_topic":"올림이 없는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본4_Q08","unit":"4단원","q_num":8,"eval_topic":"올림이 없는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본4_Q09","unit":"4단원","q_num":9,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q10","unit":"4단원","q_num":10,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본4_Q11","unit":"4단원","q_num":11,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본4_Q12","unit":"4단원","q_num":12,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q13","unit":"4단원","q_num":13,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q14","unit":"4단원","q_num":14,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q15","unit":"4단원","q_num":15,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q16","unit":"4단원","q_num":16,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇) 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본4_Q17","unit":"4단원","q_num":17,"eval_topic":"올림이 2번 있는 (몇십몇)×(몇) 계산하기","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_4단원_기본4_Q18","unit":"4단원","q_num":18,"eval_topic":"올림이 2번 있는 (몇십몇)×(몇) 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q19","unit":"4단원","q_num":19,"eval_topic":"올림이 2번 있는 (몇십몇)×(몇) 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본4_Q20","unit":"4단원","q_num":20,"eval_topic":"올림이 2번 있는 (몇십몇)×(몇) 계산하기","difficulty":"상","domain":"추론","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본5_Q01","unit":"4단원","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본5_Q02","unit":"4단원","q_num":2,"eval_topic":"(몇십)×(몇)","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본5_Q03","unit":"4단원","q_num":3,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본5_Q04","unit":"4단원","q_num":4,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_4단원_기본5_Q05","unit":"4단원","q_num":5,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"하","domain":"계산","score":"10","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본5_Q06","unit":"4단원","q_num":6,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"10","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_4단원_기본5_Q07","unit":"4단원","q_num":7,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본5_Q08","unit":"4단원","q_num":8,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_4단원_기본5_Q09","unit":"4단원","q_num":9,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"10","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_4단원_기본5_Q10","unit":"4단원","q_num":10,"eval_topic":"수 카드를 이용하여 곱셈 만들기","difficulty":"상","domain":"문제해결","score":"10","image_count":5,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본1_Q01","unit":"5단원","q_num":1,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본1_Q02","unit":"5단원","q_num":2,"eval_topic":"1 cm보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q03","unit":"5단원","q_num":3,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q04","unit":"5단원","q_num":4,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본1_Q05","unit":"5단원","q_num":5,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q06","unit":"5단원","q_num":6,"eval_topic":"길이 어림하고 재어 보기","difficulty":"하","domain":"추론","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_5단원_기본1_Q07","unit":"5단원","q_num":7,"eval_topic":"길이 어림하고 재어 보기","difficulty":"하","domain":"추론","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본1_Q08","unit":"5단원","q_num":8,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q10","unit":"5단원","q_num":10,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"추론","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_5단원_기본1_Q11","unit":"5단원","q_num":11,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q12","unit":"5단원","q_num":12,"eval_topic":"1분보다 작은 단위","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본1_Q13","unit":"5단원","q_num":13,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본1_Q14","unit":"5단원","q_num":14,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_5단원_기본1_Q15","unit":"5단원","q_num":15,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q16","unit":"5단원","q_num":16,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q17","unit":"5단원","q_num":17,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본1_Q18","unit":"5단원","q_num":18,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"추론","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본1_Q19","unit":"5단원","q_num":19,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본1_Q20","unit":"5단원","q_num":20,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"6","image_count":2,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q01","unit":"5단원","q_num":1,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q02","unit":"5단원","q_num":2,"eval_topic":"1 cm보다 작은 단위","difficulty":"중","domain":"이해","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본2_Q03","unit":"5단원","q_num":3,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본2_Q04","unit":"5단원","q_num":4,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q05","unit":"5단원","q_num":5,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q06","unit":"5단원","q_num":6,"eval_topic":"길이 어림하고 재어 보기","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q07","unit":"5단원","q_num":7,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_5단원_기본2_Q08","unit":"5단원","q_num":8,"eval_topic":"길이 어림하고 재어 보기","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본2_Q09","unit":"5단원","q_num":9,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q10","unit":"5단원","q_num":10,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"추론","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본2_Q11","unit":"5단원","q_num":11,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q12","unit":"5단원","q_num":12,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q13","unit":"5단원","q_num":13,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q14","unit":"5단원","q_num":14,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본2_Q15","unit":"5단원","q_num":15,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q16","unit":"5단원","q_num":16,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q17","unit":"5단원","q_num":17,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본2_Q18","unit":"5단원","q_num":18,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본2_Q19","unit":"5단원","q_num":19,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본2_Q20","unit":"5단원","q_num":20,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q01","unit":"5단원","q_num":1,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q02","unit":"5단원","q_num":2,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q03","unit":"5단원","q_num":3,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"이해","score":"4","image_count":2,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_5단원_기본3_Q04","unit":"5단원","q_num":4,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_5단원_기본3_Q05","unit":"5단원","q_num":5,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q06","unit":"5단원","q_num":6,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"추론","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본3_Q07","unit":"5단원","q_num":7,"eval_topic":"길이 어림하고 재어 보기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본3_Q08","unit":"5단원","q_num":8,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q09","unit":"5단원","q_num":9,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q10","unit":"5단원","q_num":10,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q11","unit":"5단원","q_num":11,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본3_Q12","unit":"5단원","q_num":12,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q13","unit":"5단원","q_num":13,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"4","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본3_Q14","unit":"5단원","q_num":14,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q16","unit":"5단원","q_num":16,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q17","unit":"5단원","q_num":17,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본3_Q18","unit":"5단원","q_num":18,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"추론","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q19","unit":"5단원","q_num":19,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"6","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본3_Q20","unit":"5단원","q_num":20,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본4_Q01","unit":"5단원","q_num":1,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q02","unit":"5단원","q_num":2,"eval_topic":"1 cm보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_5단원_기본4_Q03","unit":"5단원","q_num":3,"eval_topic":"1 cm보다 작은 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q04","unit":"5단원","q_num":4,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q05","unit":"5단원","q_num":5,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본4_Q06","unit":"5단원","q_num":6,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q07","unit":"5단원","q_num":7,"eval_topic":"1 m보다 큰 단위","difficulty":"상","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q08","unit":"5단원","q_num":8,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q09","unit":"5단원","q_num":9,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q10","unit":"5단원","q_num":10,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q11","unit":"5단원","q_num":11,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_5단원_기본4_Q13","unit":"5단원","q_num":13,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"추론","score":"5","image_count":5,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본4_Q14","unit":"5단원","q_num":14,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본4_Q15","unit":"5단원","q_num":15,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q16","unit":"5단원","q_num":16,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q17","unit":"5단원","q_num":17,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본4_Q18","unit":"5단원","q_num":18,"eval_topic":"시간의 덧셈 계산하기","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q19","unit":"5단원","q_num":19,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본4_Q20","unit":"5단원","q_num":20,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본5_Q01","unit":"5단원","q_num":1,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본5_Q02","unit":"5단원","q_num":2,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"10","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_5단원_기본5_Q03","unit":"5단원","q_num":3,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본5_Q04","unit":"5단원","q_num":4,"eval_topic":"길이 어림하고 재어 보기","difficulty":"중","domain":"추론","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본5_Q05","unit":"5단원","q_num":5,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본5_Q06","unit":"5단원","q_num":6,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"10","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본5_Q07","unit":"5단원","q_num":7,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_5단원_기본5_Q08","unit":"5단원","q_num":8,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"문제해결","score":"10","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_5단원_기본5_Q09","unit":"5단원","q_num":9,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_5단원_기본5_Q10","unit":"5단원","q_num":10,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"10","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q01","unit":"6단원","q_num":1,"eval_topic":"똑같이 나누기","difficulty":"하","domain":"이해","score":"4","image_count":4,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_6단원_기본1_Q02","unit":"6단원","q_num":2,"eval_topic":"분수 알아보기(1)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본1_Q03","unit":"6단원","q_num":3,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":3,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_6단원_기본1_Q04","unit":"6단원","q_num":4,"eval_topic":"분수 알아보기(2)","difficulty":"하","domain":"추론","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q06","unit":"6단원","q_num":6,"eval_topic":"분수 알아보기(2)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q07","unit":"6단원","q_num":7,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_6단원_기본1_Q08","unit":"6단원","q_num":8,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q09","unit":"6단원","q_num":9,"eval_topic":"단위분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q10","unit":"6단원","q_num":10,"eval_topic":"단위분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본1_Q11","unit":"6단원","q_num":11,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q12","unit":"6단원","q_num":12,"eval_topic":"소수 알아보기(1)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q13","unit":"6단원","q_num":13,"eval_topic":"소수 알아보기(1)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q14","unit":"6단원","q_num":14,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_6단원_기본1_Q15","unit":"6단원","q_num":15,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"4","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_6단원_기본1_Q16","unit":"6단원","q_num":16,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q17","unit":"6단원","q_num":17,"eval_topic":"소수의 크기 비교","difficulty":"하","domain":"이해","score":"4","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q18","unit":"6단원","q_num":18,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본1_Q19","unit":"6단원","q_num":19,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본1_Q20","unit":"6단원","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q01","unit":"6단원","q_num":1,"eval_topic":"똑같이 나누기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_6단원_기본2_Q02","unit":"6단원","q_num":2,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":2,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q03","unit":"6단원","q_num":3,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":2,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_6단원_기본2_Q04","unit":"6단원","q_num":4,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본2_Q05","unit":"6단원","q_num":5,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"문제해결","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q06","unit":"6단원","q_num":6,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":2,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본2_Q07","unit":"6단원","q_num":7,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q08","unit":"6단원","q_num":8,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본2_Q09","unit":"6단원","q_num":9,"eval_topic":"단위분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q10","unit":"6단원","q_num":10,"eval_topic":"단위분수의 크기 비교","difficulty":"상","domain":"추론","score":"6","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q11","unit":"6단원","q_num":11,"eval_topic":"소수 알아보기(1)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q12","unit":"6단원","q_num":12,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본2_Q13","unit":"6단원","q_num":13,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_6단원_기본2_Q14","unit":"6단원","q_num":14,"eval_topic":"소수 알아보기(2)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본2_Q15","unit":"6단원","q_num":15,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q16","unit":"6단원","q_num":16,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_6단원_기본2_Q17","unit":"6단원","q_num":17,"eval_topic":"소수의 크기 비교","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_6단원_기본2_Q18","unit":"6단원","q_num":18,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q19","unit":"6단원","q_num":19,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본2_Q20","unit":"6단원","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본3_Q01","unit":"6단원","q_num":1,"eval_topic":"똑같이 나누기","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q02","unit":"6단원","q_num":2,"eval_topic":"분수 알아보기(1)","difficulty":"중","domain":"이해","score":"4","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본3_Q03","unit":"6단원","q_num":3,"eval_topic":"분수 알아보기(1)","difficulty":"중","domain":"이해","score":"4","image_count":3,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q04","unit":"6단원","q_num":4,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"추론","score":"5","image_count":3,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q06","unit":"6단원","q_num":6,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"하","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_6단원_기본3_Q07","unit":"6단원","q_num":7,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q08","unit":"6단원","q_num":8,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본3_Q09","unit":"6단원","q_num":9,"eval_topic":"단위분수의 크기 비교","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q10","unit":"6단원","q_num":10,"eval_topic":"단위분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_6단원_기본3_Q11","unit":"6단원","q_num":11,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본3_Q12","unit":"6단원","q_num":12,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"4","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_6단원_기본3_Q13","unit":"6단원","q_num":13,"eval_topic":"소수 알아보기(1)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q14","unit":"6단원","q_num":14,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"4","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q15","unit":"6단원","q_num":15,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q16","unit":"6단원","q_num":16,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"6","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_6단원_기본3_Q17","unit":"6단원","q_num":17,"eval_topic":"소수의 크기 비교","difficulty":"하","domain":"이해","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q18","unit":"6단원","q_num":18,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본3_Q19","unit":"6단원","q_num":19,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"6","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본3_Q20","unit":"6단원","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"추론","score":"6","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_6단원_기본4_Q01","unit":"6단원","q_num":1,"eval_topic":"똑같이 나누기","difficulty":"하","domain":"이해","score":"5","image_count":5,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q02","unit":"6단원","q_num":2,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":5,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본4_Q03","unit":"6단원","q_num":3,"eval_topic":"분수 알아보기(1)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본4_Q04","unit":"6단원","q_num":4,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본4_Q06","unit":"6단원","q_num":6,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본4_Q07","unit":"6단원","q_num":7,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q08","unit":"6단원","q_num":8,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q09","unit":"6단원","q_num":9,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q10","unit":"6단원","q_num":10,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q11","unit":"6단원","q_num":11,"eval_topic":"단위분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_6단원_기본4_Q12","unit":"6단원","q_num":12,"eval_topic":"단위분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q13","unit":"6단원","q_num":13,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_6단원_기본4_Q14","unit":"6단원","q_num":14,"eval_topic":"소수 알아보기(2)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q15","unit":"6단원","q_num":15,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q16","unit":"6단원","q_num":16,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q17","unit":"6단원","q_num":17,"eval_topic":"소수의 크기 비교","difficulty":"하","domain":"이해","score":"5","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q18","unit":"6단원","q_num":18,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본4_Q19","unit":"6단원","q_num":19,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본4_Q20","unit":"6단원","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본5_Q01","unit":"6단원","q_num":1,"eval_topic":"똑같이 나누기","difficulty":"중","domain":"이해","score":"10","image_count":5,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_6단원_기본5_Q02","unit":"6단원","q_num":2,"eval_topic":"분수 알기(1)","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본5_Q03","unit":"6단원","q_num":3,"eval_topic":"분수 알기(2)","difficulty":"중","domain":"이해","score":"10","image_count":3,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본5_Q04","unit":"6단원","q_num":4,"eval_topic":"분수의 크기 비교하기","difficulty":"하","domain":"이해","score":"10","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_6단원_기본5_Q05","unit":"6단원","q_num":5,"eval_topic":"분수의 크기 비교하기","difficulty":"상","domain":"문제해결","score":"10","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_6단원_기본5_Q06","unit":"6단원","q_num":6,"eval_topic":"단위분수의 크기 비교하기","difficulty":"중","domain":"문제해결","score":"10","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본5_Q07","unit":"6단원","q_num":7,"eval_topic":"소수 알기(1)","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_6단원_기본5_Q08","unit":"6단원","q_num":8,"eval_topic":"소수 알기(1)","difficulty":"중","domain":"이해","score":"10","image_count":2,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_6단원_기본5_Q09","unit":"6단원","q_num":9,"eval_topic":"소수 알기(2)","difficulty":"하","domain":"이해","score":"10","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_6단원_기본5_Q10","unit":"6단원","q_num":10,"eval_topic":"소수의 크기 비교하기","difficulty":"상","domain":"이해","score":"10","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가A_1회_Q01","unit":"기말평가A","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q02","unit":"기말평가A","q_num":2,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가A_1회_Q03","unit":"기말평가A","q_num":3,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_1회_Q04","unit":"기말평가A","q_num":4,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q05","unit":"기말평가A","q_num":5,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_1회_Q06","unit":"기말평가A","q_num":6,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q07","unit":"기말평가A","q_num":7,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q08","unit":"기말평가A","q_num":8,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q09","unit":"기말평가A","q_num":9,"eval_topic":"길이 어림하고 재어 보기","difficulty":"하","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q10","unit":"기말평가A","q_num":10,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q11","unit":"기말평가A","q_num":11,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_1회_Q12","unit":"기말평가A","q_num":12,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q13","unit":"기말평가A","q_num":13,"eval_topic":"똑같이 나누기","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q14","unit":"기말평가A","q_num":14,"eval_topic":"분수 알아보기(1)","difficulty":"중","domain":"이해","score":"5","image_count":5,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q15","unit":"기말평가A","q_num":15,"eval_topic":"분수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_기말평가A_1회_Q16","unit":"기말평가A","q_num":16,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_1회_Q17","unit":"기말평가A","q_num":17,"eval_topic":"단위분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_1회_Q18","unit":"기말평가A","q_num":18,"eval_topic":"소수 알아보기(1)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q19","unit":"기말평가A","q_num":19,"eval_topic":"소수 알아보기(2)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_1회_Q20","unit":"기말평가A","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q01","unit":"기말평가A","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_2회_Q02","unit":"기말평가A","q_num":2,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_2회_Q03","unit":"기말평가A","q_num":3,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_기말평가A_2회_Q04","unit":"기말평가A","q_num":4,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q05","unit":"기말평가A","q_num":5,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q06","unit":"기말평가A","q_num":6,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_2회_Q07","unit":"기말평가A","q_num":7,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q08","unit":"기말평가A","q_num":8,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가A_2회_Q09","unit":"기말평가A","q_num":9,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_2회_Q10","unit":"기말평가A","q_num":10,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q11","unit":"기말평가A","q_num":11,"eval_topic":"시간의 덧셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q12","unit":"기말평가A","q_num":12,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_2회_Q13","unit":"기말평가A","q_num":13,"eval_topic":"똑같이 나누기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_기말평가A_2회_Q14","unit":"기말평가A","q_num":14,"eval_topic":"분수 알아보기(2)","difficulty":"하","domain":"이해","score":"5","image_count":3,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가A_2회_Q15","unit":"기말평가A","q_num":15,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q16","unit":"기말평가A","q_num":16,"eval_topic":"단위분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q17","unit":"기말평가A","q_num":17,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q18","unit":"기말평가A","q_num":18,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_2회_Q19","unit":"기말평가A","q_num":19,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_2회_Q20","unit":"기말평가A","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q01","unit":"기말평가A","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q02","unit":"기말평가A","q_num":2,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q03","unit":"기말평가A","q_num":3,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가A_3회_Q04","unit":"기말평가A","q_num":4,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q05","unit":"기말평가A","q_num":5,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q06","unit":"기말평가A","q_num":6,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_기말평가A_3회_Q07","unit":"기말평가A","q_num":7,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q08","unit":"기말평가A","q_num":8,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q09","unit":"기말평가A","q_num":9,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가A_3회_Q10","unit":"기말평가A","q_num":10,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가A_3회_Q11","unit":"기말평가A","q_num":11,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_기말평가A_3회_Q12","unit":"기말평가A","q_num":12,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_3회_Q13","unit":"기말평가A","q_num":13,"eval_topic":"똑같이 나누기","difficulty":"하","domain":"이해","score":"5","image_count":3,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q14","unit":"기말평가A","q_num":14,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":3,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_기말평가A_3회_Q16","unit":"기말평가A","q_num":16,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"정답 표가 아래 참조/복합형 -> 구조화 답안 파싱·변형 필요"},{"item_id":"3-1_수학_기말평가A_3회_Q17","unit":"기말평가A","q_num":17,"eval_topic":"소수 알아보기(1)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q18","unit":"기말평가A","q_num":18,"eval_topic":"소수 알아보기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_3회_Q19","unit":"기말평가A","q_num":19,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_3회_Q20","unit":"기말평가A","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q01","unit":"기말평가A","q_num":1,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q02","unit":"기말평가A","q_num":2,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q03","unit":"기말평가A","q_num":3,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가A_4회_Q04","unit":"기말평가A","q_num":4,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q05","unit":"기말평가A","q_num":5,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"5","image_count":3,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q06","unit":"기말평가A","q_num":6,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q07","unit":"기말평가A","q_num":7,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q08","unit":"기말평가A","q_num":8,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q09","unit":"기말평가A","q_num":9,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q10","unit":"기말평가A","q_num":10,"eval_topic":"길이 어림하고 재어 보기","difficulty":"상","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q11","unit":"기말평가A","q_num":11,"eval_topic":"1분보다 작은 단위","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q12","unit":"기말평가A","q_num":12,"eval_topic":"시간의 덧셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q13","unit":"기말평가A","q_num":13,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q14","unit":"기말평가A","q_num":14,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q15","unit":"기말평가A","q_num":15,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q16","unit":"기말평가A","q_num":16,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q17","unit":"기말평가A","q_num":17,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가A_4회_Q18","unit":"기말평가A","q_num":18,"eval_topic":"단위분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"복수 정답 문항 -> 다중 선택/복수 입력 필드 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q19","unit":"기말평가A","q_num":19,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가A_4회_Q20","unit":"기말평가A","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q01","unit":"기말평가B","q_num":1,"eval_topic":"덧셈하기(1)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q02","unit":"기말평가B","q_num":2,"eval_topic":"덧셈하기(3)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_1회_Q03","unit":"기말평가B","q_num":3,"eval_topic":"뺄셈하기(2)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q04","unit":"기말평가B","q_num":4,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q05","unit":"기말평가B","q_num":5,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q06","unit":"기말평가B","q_num":6,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q07","unit":"기말평가B","q_num":7,"eval_topic":"크고 작은 도형 찾기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q08","unit":"기말평가B","q_num":8,"eval_topic":"똑같이 나누기(1)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"다중 빈칸/표 채우기형 -> 셀별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_1회_Q09","unit":"기말평가B","q_num":9,"eval_topic":"곱셈과 나눗셈의 관계","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q10","unit":"기말평가B","q_num":10,"eval_topic":"나눗셈하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q11","unit":"기말평가B","q_num":11,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q12","unit":"기말평가B","q_num":12,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"상","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q13","unit":"기말평가B","q_num":13,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q14","unit":"기말평가B","q_num":14,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q15","unit":"기말평가B","q_num":15,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q16","unit":"기말평가B","q_num":16,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"문제해결","score":"5","image_count":1,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q17","unit":"기말평가B","q_num":17,"eval_topic":"분수 알아보기(2)","difficulty":"하","domain":"이해","score":"5","image_count":2,"qr_reason":"색칠하기 문항 -> 색칠된 칸 수 입력 또는 그림 객관식 변형"},{"item_id":"3-1_수학_기말평가B_1회_Q18","unit":"기말평가B","q_num":18,"eval_topic":"분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q19","unit":"기말평가B","q_num":19,"eval_topic":"소수 알아보기(2)","difficulty":"상","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_1회_Q20","unit":"기말평가B","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가B_2회_Q01","unit":"기말평가B","q_num":1,"eval_topic":"덧셈하기(2)","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q02","unit":"기말평가B","q_num":2,"eval_topic":"뺄셈하기(2)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q03","unit":"기말평가B","q_num":3,"eval_topic":"뺄셈하기(3)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q04","unit":"기말평가B","q_num":4,"eval_topic":"뺄셈하기(3)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q05","unit":"기말평가B","q_num":5,"eval_topic":"각 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":5,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q06","unit":"기말평가B","q_num":6,"eval_topic":"직각 알아보기","difficulty":"중","domain":"이해","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q07","unit":"기말평가B","q_num":7,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q08","unit":"기말평가B","q_num":8,"eval_topic":"똑같이 나누기(2)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q09","unit":"기말평가B","q_num":9,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_2회_Q10","unit":"기말평가B","q_num":10,"eval_topic":"나눗셈하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q11","unit":"기말평가B","q_num":11,"eval_topic":"올림이 없는 (몇십몇)×(몇)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q12","unit":"기말평가B","q_num":12,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q13","unit":"기말평가B","q_num":13,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_2회_Q14","unit":"기말평가B","q_num":14,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q15","unit":"기말평가B","q_num":15,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"이해","score":"5","image_count":2,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_2회_Q16","unit":"기말평가B","q_num":16,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"상","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q17","unit":"기말평가B","q_num":17,"eval_topic":"분수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":2,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q18","unit":"기말평가B","q_num":18,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q19","unit":"기말평가B","q_num":19,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_2회_Q20","unit":"기말평가B","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_3회_Q01","unit":"기말평가B","q_num":1,"eval_topic":"덧셈하기(2)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q02","unit":"기말평가B","q_num":2,"eval_topic":"덧셈하기(3)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q03","unit":"기말평가B","q_num":3,"eval_topic":"뺄셈하기(1)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q04","unit":"기말평가B","q_num":4,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":5,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q05","unit":"기말평가B","q_num":5,"eval_topic":"직각삼각형 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":3,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가B_3회_Q06","unit":"기말평가B","q_num":6,"eval_topic":"정사각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":2,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q07","unit":"기말평가B","q_num":7,"eval_topic":"나눗셈의 몫을 곱셈식으로 구하기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가B_3회_Q08","unit":"기말평가B","q_num":8,"eval_topic":"나눗셈하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q09","unit":"기말평가B","q_num":9,"eval_topic":"나눗셈하기","difficulty":"상","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q10","unit":"기말평가B","q_num":10,"eval_topic":"십의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_3회_Q11","unit":"기말평가B","q_num":11,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q12","unit":"기말평가B","q_num":12,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q13","unit":"기말평가B","q_num":13,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_3회_Q14","unit":"기말평가B","q_num":14,"eval_topic":"1 m보다 큰 단위","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q15","unit":"기말평가B","q_num":15,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q16","unit":"기말평가B","q_num":16,"eval_topic":"시간의 뺄셈 계산하기","difficulty":"중","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_3회_Q17","unit":"기말평가B","q_num":17,"eval_topic":"소수 알아보기(1)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_3회_Q18","unit":"기말평가B","q_num":18,"eval_topic":"분수 알아보기(2)","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_3회_Q19","unit":"기말평가B","q_num":19,"eval_topic":"분모가 같은 분수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"지면 표시형(○/×표) -> 객관식/체크박스 UI 변형"},{"item_id":"3-1_수학_기말평가B_3회_Q20","unit":"기말평가B","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q01","unit":"기말평가B","q_num":1,"eval_topic":"덧셈하기(2)","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q02","unit":"기말평가B","q_num":2,"eval_topic":"덧셈하기(3)","difficulty":"하","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q03","unit":"기말평가B","q_num":3,"eval_topic":"덧셈하기(3)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q04","unit":"기말평가B","q_num":4,"eval_topic":"선의 종류 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q05","unit":"기말평가B","q_num":5,"eval_topic":"직각삼각형 알아보기","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q06","unit":"기말평가B","q_num":6,"eval_topic":"정사각형 알아보기","difficulty":"하","domain":"이해","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q07","unit":"기말평가B","q_num":7,"eval_topic":"정사각형 알아보기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_4회_Q08","unit":"기말평가B","q_num":8,"eval_topic":"나눗셈하기","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q09","unit":"기말평가B","q_num":9,"eval_topic":"나눗셈하기","difficulty":"상","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q10","unit":"기말평가B","q_num":10,"eval_topic":"나눗셈하기","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_4회_Q11","unit":"기말평가B","q_num":11,"eval_topic":"(몇십)×(몇)","difficulty":"하","domain":"계산","score":"5","image_count":0,"qr_reason":"소문항 다중 입력형 -> 소문항별 개별 입력 필드 분리"},{"item_id":"3-1_수학_기말평가B_4회_Q12","unit":"기말평가B","q_num":12,"eval_topic":"일의 자리에서 올림이 있는 (몇십몇)×(몇)","difficulty":"중","domain":"추론","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q13","unit":"기말평가B","q_num":13,"eval_topic":"올림이 두 번 있는 (몇십몇)×(몇)","difficulty":"중","domain":"문제해결","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q14","unit":"기말평가B","q_num":14,"eval_topic":"1 cm보다 작은 단위","difficulty":"하","domain":"추론","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q15","unit":"기말평가B","q_num":15,"eval_topic":"1 m보다 큰 단위","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q16","unit":"기말평가B","q_num":16,"eval_topic":"1분보다 작은 단위","difficulty":"중","domain":"추론","score":"5","image_count":1,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q17","unit":"기말평가B","q_num":17,"eval_topic":"똑같이 나누기","difficulty":"하","domain":"이해","score":"5","image_count":4,"qr_reason":"단답형 수치/수식/기호 입력형(모바일 즉시 자동채점)"},{"item_id":"3-1_수학_기말평가B_4회_Q18","unit":"기말평가B","q_num":18,"eval_topic":"분수 알아보기(1)","difficulty":"중","domain":"이해","score":"5","image_count":2,"qr_reason":"선긋기 매칭형 -> 드롭다운/짝짓기 UI 변형"},{"item_id":"3-1_수학_기말평가B_4회_Q19","unit":"기말평가B","q_num":19,"eval_topic":"분수의 크기 비교","difficulty":"상","domain":"문제해결","score":"5","image_count":0,"qr_reason":"서술형(풀이+답) -> 최종 답안 단답형/단계별 빈칸형 변형"},{"item_id":"3-1_수학_기말평가B_4회_Q20","unit":"기말평가B","q_num":20,"eval_topic":"소수의 크기 비교","difficulty":"중","domain":"이해","score":"5","image_count":0,"qr_reason":"객관식 5지선다형(모바일 즉시 자동채점)"}];
module.exports = { loadCatalog31: () => ({ valid: VALID, itemToImgs: {}, imgPlan: {} }) };
  };

  __mods["src/pt_engine.js"] = function(module, exports, require) {
'use strict';



function loadAllTemplates(stage2Root) {
  const root = '../stage2';

  const ptB1 = require('../stage2/B1/pt_core.js');
  const ptB2 = require('../stage2/B2/picture_tool.js');
  const ptB3 = require('../stage2/B3/picture_tool.js');
  const ptB4 = require('../stage2/B4/picture_tool.js');

  const registry = {};

  // B1: IMG_001 ~ IMG_071
  for (const f of ['templates_001_025.js', 'templates_026_050.js', 'templates_051_071.js']) {
    const mod = require('../stage2/B1/' + f);
    for (const [k, v] of Object.entries(mod)) {
      if (k.startsWith('IMG_')) {
        registry[k] = { imgId: k, tpl: v, pt: ptB1, batch: 'B1' };
      }
    }
  }

  // B2: IMG_072 ~ IMG_142
  {
    const mod = require('../stage2/B2/index.js');
    const list = Array.isArray(mod.templates) ? mod.templates : Object.values(mod.templates);
    for (const t of list) {
      const id = t.imgId || t.img_id || (t.id && t.id.replace(/^TPL_/, ''));
      if (id) registry[id] = { imgId: id, tpl: t, pt: ptB2, batch: 'B2' };
    }
  }

  // B3: IMG_143 ~ IMG_213
  {
    const p1 = require('../stage2/B3/templates_b3_part1.js');
    const p2 = require('../stage2/B3/templates_b3_part2.js');
    for (const t of [].concat(p1, p2)) {
      const id = t.imgId || t.img_id || (t.id && t.id.replace(/^TPL_/, ''));
      if (id) registry[id] = { imgId: id, tpl: t, pt: ptB3, batch: 'B3' };
    }
  }

  // B4: IMG_214 ~ IMG_284
  {
    const mod = require('../stage2/B4/index.js');
    for (const [id, t] of Object.entries(mod.byImgId || {})) {
      registry[id] = { imgId: id, tpl: t, pt: ptB4, batch: 'B4' };
    }
  }

  function sanitizeSvg(svg) {
    if (!svg || typeof svg !== 'string') return '';
    // Ensure WeasyPrint compatibility: strip any accidental paint-order attribute
    return svg.replace(/\s+paint-order\s*=\s*"[^"]*"/gi, '');
  }

  function getEntry(imgId) {
    const e = registry[imgId];
    if (!e) throw new Error(`Unknown PT template: ${imgId}`);
    return e;
  }

  function renderImg(imgId, params) {
    const { tpl, pt } = getEntry(imgId);
    const p = params !== undefined ? params : (tpl.variationParams || tpl.defaultParams || {});
    const svg = tpl.render(p, pt);
    return sanitizeSvg(svg);
  }

  function renderVariation(imgId, overrides) {
    const { tpl, pt } = getEntry(imgId);
    const base = tpl.variationParams || tpl.defaultParams || {};
    const p = overrides ? Object.assign({}, base, overrides) : base;
    return sanitizeSvg(tpl.render(p, pt));
  }

  function parseSvgDims(svg) {
    const vb = svg.match(/viewBox\s*=\s*"([^"]+)"/i);
    if (vb) {
      const parts = vb[1].trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every(Number.isFinite)) {
        return { x: parts[0], y: parts[1], w: parts[2], h: parts[3] };
      }
    }
    const wm = svg.match(/\bwidth\s*=\s*"([0-9.]+)"/i);
    const hm = svg.match(/\bheight\s*=\s*"([0-9.]+)"/i);
    return {
      x: 0,
      y: 0,
      w: wm ? Number(wm[1]) : 200,
      h: hm ? Number(hm[1]) : 160,
    };
  }

  function stripOuterSvg(svg) {
    const start = svg.indexOf('>');
    const end = svg.lastIndexOf('</svg>');
    if (start === -1 || end === -1) return svg;
    return svg.slice(start + 1, end);
  }

  // Combine multiple SVGs side-by-side with optional labels (e.g., ①②③④ or 가, 나, 다, 라)
  function combineSvgs(svgs, labels, gap = 16) {
    if (!svgs || svgs.length === 0) return '';
    if (svgs.length === 1 && (!labels || !labels[0])) return svgs[0];

    const dims = svgs.map(parseSvgDims);
    const targetH = Math.min(180, Math.max(110, ...dims.map(d => d.h)));
    const estW = dims.reduce((acc, d) => acc + d.w * Math.min(1.0, targetH / Math.max(1, d.h)), 0) + gap * Math.max(0, svgs.length - 1) + 24;
    const labelFontSize = Math.min(26, Math.round(14 * Math.max(1, estW / 380)));
    const labelH = labels && labels.length ? Math.ceil(labelFontSize * 1.7) : 0;

    let curX = 12;
    const parts = [];
    for (let i = 0; i < svgs.length; i++) {
      const d = dims[i];
      const scale = Math.min(1.0, targetH / Math.max(1, d.h));
      const drawW = d.w * scale;
      const drawH = d.h * scale;
      const drawY = labelH + (targetH - drawH) / 2 + 8;

      if (labels && labels[i]) {
        const lx = curX + drawW / 2;
        const ly = Math.round(labelFontSize * 1.35);
        const lbl = String(labels[i]).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        parts.push(
          `<text x="${lx.toFixed(1)}" y="${ly}" text-anchor="middle" font-family="'Noto Sans KR',sans-serif" font-size="${labelFontSize}" font-weight="700" stroke="#ffffff" stroke-width="3" fill="none">${lbl}</text>` +
          `<text x="${lx.toFixed(1)}" y="${ly}" text-anchor="middle" font-family="'Noto Sans KR',sans-serif" font-size="${labelFontSize}" font-weight="700" fill="#1e293b">${lbl}</text>`
        );
      }

      const inner = stripOuterSvg(svgs[i]);
      parts.push(
        `<g transform="translate(${(curX - d.x * scale).toFixed(1)},${(drawY - d.y * scale).toFixed(1)}) scale(${scale.toFixed(4)})">${inner}</g>`
      );
      curX += drawW + gap;
    }

    const totalW = Math.ceil(curX - gap + 12);
    const totalH = Math.ceil(labelH + targetH + 18);
    return sanitizeSvg(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}">${parts.join('')}</svg>`
    );
  }

  return {
    registry,
    getEntry,
    renderImg,
    renderVariation,
    combineSvgs,
    sanitizeSvg,
  };
}

module.exports = { loadAllTemplates };

  };

  __mods["src/core.js"] = function(module, exports, require) {
'use strict';

// Deterministic Mulberry32 PRNG
function createRng(seed) {
  let a = (Number(seed) >>> 0) || 1;
  return function rng() {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(itemId, seed) {
  let h = 2166136261 >>> 0;
  const str = `${itemId}::${seed}`;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 1;
}

function randInt(rng, min, max) {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (hi <= lo) return lo;
  return lo + Math.floor(rng() * (hi - lo + 1));
}

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function distinctInts(rng, count, min, max, exclude = []) {
  const ex = new Set(exclude);
  const pool = [];
  for (let v = min; v <= max; v++) {
    if (!ex.has(v)) pool.push(v);
  }
  return shuffle(rng, pool).slice(0, count);
}

const CIRCLED = ['①', '②', '③', '④', '⑤'];

// Build guaranteed 5-choice MC with unique options and exact answer symbol ①~⑤
function makeMC(rng, correctVal, candidateDistractors, fallbackFn) {
  const correctStr = String(correctVal).trim();
  const seen = new Set([correctStr]);
  const distractors = [];

  for (const d of (candidateDistractors || [])) {
    const s = String(d).trim();
    if (s && !seen.has(s)) {
      seen.add(s);
      distractors.push(s);
      if (distractors.length === 4) break;
    }
  }

  let guard = 0;
  while (distractors.length < 4 && guard < 100) {
    guard++;
    let cand;
    if (typeof fallbackFn === 'function') {
      cand = String(fallbackFn(guard)).trim();
    } else if (/^-?\d+$/.test(correctStr)) {
      const base = Number(correctStr);
      const step = Math.max(1, Math.round(Math.abs(base) * 0.05) || 1);
      const delta = (guard % 2 === 0 ? 1 : -1) * Math.ceil(guard / 2) * step;
      cand = String(Math.max(1, base + delta));
    } else if (/^(\d+)\/(\d+)$/.test(correctStr)) {
      const m = correctStr.match(/^(\d+)\/(\d+)$/);
      const num = Number(m[1]), den = Number(m[2]);
      const d = (guard % 2 === 0 ? 1 : -1) * Math.ceil(guard / 2);
      const newNum = Math.max(1, num + d);
      cand = `${newNum}/${den}`;
    } else if (/^(\d+\.\d+)$/.test(correctStr)) {
      const baseT = Math.round(Number(correctStr) * 10);
      const d = (guard % 2 === 0 ? 1 : -1) * Math.ceil(guard / 2);
      cand = ((Math.max(1, baseT + d)) / 10).toFixed(1);
    } else if (/^[영일이삼사오육칠팔구십]+ 점 [일이삼사오육칠팔구]$/.test(correctStr)) {
      const kDigits = ['일','이','삼','사','오','육','칠','팔','구'];
      const parts = correctStr.split(' 점 ');
      cand = `${parts[0]} 점 ${kDigits[(guard - 1) % kDigits.length]}`;
    } else if (/^(.*?)(-?\d+)(\s*\S*)$/.test(correctStr)) {
      const m = correctStr.match(/^(.*?)(-?\d+)(\s*\S*)$/);
      const pre = m[1], base = Number(m[2]), suf = m[3];
      const step = Math.max(1, Math.round(Math.abs(base) * 0.05) || 1);
      const delta = (guard % 2 === 0 ? 1 : -1) * Math.ceil(guard / 2) * step;
      cand = `${pre}${Math.max(1, base + delta)}${suf}`;
    } else {
      cand = `${correctStr}_${guard}`;
    }
    if (cand && !seen.has(cand)) {
      seen.add(cand);
      distractors.push(cand);
    }
  }

  const all = shuffle(rng, [correctStr, ...distractors.slice(0, 4)]);
  const idx = all.indexOf(correctStr);
  const choices = all.map((v, i) => `${CIRCLED[i]} ${v}`);
  return {
    type: 'mc',
    choices,
    answer: CIRCLED[idx],
    answerValue: correctStr,
  };
}

// Korean particle helper (은/는, 이/가, 을/를, 과/와)
function hasBatchim(word) {
  if (!word) return false;
  const s = String(word).trim();
  const ch = s.charCodeAt(s.length - 1);
  if (ch >= 0xAC00 && ch <= 0xD7A3) {
    return (ch - 0xAC00) % 28 !== 0;
  }
  // Digits pronunciation batchim: 0(영), 1(일), 3(삼), 6(육), 7(칠), 8(팔) have batchim; 2,4,5,9 do not
  const last = s[s.length - 1];
  return '013678'.includes(last);
}

function josa(word, pair) {
  const [withB, withoutB] = pair.split('/');
  return `${word}${hasBatchim(word) ? withB : withoutB}`;
}

function fixKoreanJosa(text) {
  if (!text || typeof text !== 'string') return text;
  const units = '장|개|권|병|봉지|자루|송이|마리|명|원|cm|mm|m|km|초|분|시|조각|칸|묶음|줄|상자|바구니|접시';
  const nouns = '사탕|귤|구슬|초콜릿|연필|공책|색종이|스티커|지우개|사과|바나나|포도|딸기|쿠키|도넛|풍선|카드|도화지|민준|서연|지호|하은|도윤|수아|예준|지우|시우|채원|주원|다은|하준|예은|준서|소율|서준|지민|태윤|유진|현우|지훈|민서|수빈|예린|시현|은우|도현|서현';
  let out = text;
  // Numbers or number+unit followed by 을/를 or 과/와
  out = out.replace(new RegExp(`(\\d+(?:\\.\\d+)?(?:\\s*(?:${units}))?)(을|를|과|와)(?=[\\s,.!?<]|$)`, 'g'), (_, w, j) => {
    const pair = (j === '을' || j === '를') ? '을/를' : '과/와';
    return josa(w, pair);
  });
  // Known nouns/names followed by 을/를, 과/와, 야!
  out = out.replace(new RegExp(`(${nouns})(을|를|과|와|야!)(?=[\\s,.!?<]|$)`, 'g'), (_, w, j) => {
    if (j === '야!') return josa(w, '아/야') + '!';
    const pair = (j === '을' || j === '를') ? '을/를' : '과/와';
    return josa(w, pair);
  });
  return out;
}

function fixItemJosa(item) {
  if (!item) return item;
  if (item.question) item.question = fixKoreanJosa(item.question);
  if (item.solution) item.solution = fixKoreanJosa(item.solution);
  if (item.svg) item.svg = fixKoreanJosa(item.svg);
  return item;
}

// Balanced 1-to-9 difficulty mapping from catalog metadata
function mapDifficulty1to9(item) {
  const base = item.difficulty; // '하', '중', '상'
  const domain = item.domain || '이해';
  const score = Number(item.score) || 5;
  const hasImg = (item.image_count || 0) > 0;
  const qn = Number(item.q_num) || 1;

  if (base === '하') {
    if (domain === '계산' || qn <= 4) return 1;
    if (domain === '추론' || domain === '문제해결' || score >= 6) return 3;
    return 2;
  }
  if (base === '중') {
    if (domain === '계산' || (domain === '이해' && qn <= 10)) return 4;
    if (domain === '문제해결' || score >= 8 || (domain === '추론' && qn >= 14)) return 6;
    return 5;
  }
  // base === '상' -> evenly spread across 7, 8, 9
  if (domain === '계산' || domain === '이해') return 7;
  if (domain === '추론') return 8;
  if (score >= 10 || (item.qr_reason && item.qr_reason.includes('서술형')) || qn >= 18) return 9;
  return hasImg ? 8 : 7;
}

const NAMES = [
  '민수', '지우', '서연', '하준', '도윤', '서준', '지민', '예은',
  '시우', '수아', '윤서', '현우', '지호', '채원', '유진', '은우',
  '태윤', '다은', '주원', '소율',
];

const PLACES = [
  ['집', '학교', '도서관'],
  ['집', '우체국', '공원'],
  ['학교', '문구점', '체육관'],
  ['공원', '박물관', '지하철역'],
  ['도서관', '서점', '미술관'],
  ['집', '시장', '병원'],
];

const OBJECTS = [
  { name: '사과', unit: '개' },
  { name: '귤', unit: '개' },
  { name: '배', unit: '개' },
  { name: '사탕', unit: '개' },
  { name: '구슬', unit: '개' },
  { name: '연필', unit: '자루' },
  { name: '공책', unit: '권' },
  { name: '색종이', unit: '장' },
  { name: '쿠키', unit: '개' },
  { name: '스티커', unit: '장' },
];

const CONTAINERS = ['상자', '바구니', '봉지', '접시', '모둠', '주머니'];

// Clean short answer check (<= 5 chars)
function ensureShort(ans) {
  const s = String(ans).trim();
  if (s.length > 5) {
    throw new Error(`Short answer exceeds 5 chars: "${s}" (len=${s.length})`);
  }
  return s;
}

module.exports = {
  createRng,
  hashSeed,
  randInt,
  pick,
  shuffle,
  distinctInts,
  CIRCLED,
  makeMC,
  hasBatchim,
  josa,
  fixItemJosa,
  mapDifficulty1to9,
  NAMES,
  PLACES,
  OBJECTS,
  CONTAINERS,
  ensureShort,
};

  };

  __mods["src/unit1_add_sub.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, PLACES, OBJECTS, ensureShort,
} = require('./core.js');

// Helper: generate 3-digit addition pair by carry type
// carryMode: 0 = no carry, 1 = one carry, 2 = two+ carries
function genAddPair(rng, carryMode) {
  for (let tries = 0; tries < 200; tries++) {
    const a1 = randInt(rng, 1, 8), a2 = randInt(rng, 1, 9), a3 = randInt(rng, 1, 9);
    const b1 = randInt(rng, 1, 8), b2 = randInt(rng, 1, 9), b3 = randInt(rng, 1, 9);
    const c1 = (a3 + b3 >= 10) ? 1 : 0;
    const c2 = (a2 + b2 + c1 >= 10) ? 1 : 0;
    const c3 = (a1 + b1 + c2 >= 10) ? 1 : 0;
    const totalCarries = c1 + c2 + c3;
    const A = a1 * 100 + a2 * 10 + a3;
    const B = b1 * 100 + b2 * 10 + b3;
    if (carryMode === 0 && totalCarries === 0 && A + B < 1000) return [A, B];
    if (carryMode === 1 && totalCarries === 1 && A + B < 1000) return [A, B];
    if (carryMode === 2 && totalCarries >= 2 && A + B >= 500) return [A, B];
  }
  return carryMode === 0 ? [234, 451] : carryMode === 1 ? [347, 238] : [568, 479];
}

// Helper: generate 3-digit subtraction pair (A > B) by borrow type
function genSubPair(rng, borrowMode) {
  for (let tries = 0; tries < 200; tries++) {
    const a1 = randInt(rng, 3, 9), a2 = randInt(rng, 0, 9), a3 = randInt(rng, 0, 9);
    const b1 = randInt(rng, 1, a1 - 1), b2 = randInt(rng, 0, 9), b3 = randInt(rng, 0, 9);
    const br1 = a3 < b3 ? 1 : 0;
    const br2 = (a2 - br1) < b2 ? 1 : 0;
    const totalBorrows = br1 + br2;
    const A = a1 * 100 + a2 * 10 + a3;
    const B = b1 * 100 + b2 * 10 + b3;
    if (A - B < 100) continue;
    if (borrowMode === 0 && totalBorrows === 0) return [A, B];
    if (borrowMode === 1 && totalBorrows === 1) return [A, B];
    if (borrowMode === 2 && totalBorrows === 2) return [A, B];
  }
  return borrowMode === 0 ? [685, 241] : borrowMode === 1 ? [642, 218] : [713, 358];
}

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_1단원_기본1_Q03': (rng) => {
      const [a, b] = genAddPair(rng, 0);
      const ans = a + b;
      const svg = pt.renderImg('IMG_001', { startVal: String(a), op: `+${b}`, endVal: '' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림을 보고 빈 곳에 알맞은 수를 써넣으세요.',
        answer: ensureShort(ans),
        solution: `${a} + ${b} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본1_Q06': (rng) => {
      const places = pick(rng, PLACES);
      const [d1, d2] = genAddPair(rng, 1);
      const ans = d1 + d2;
      const ratio = Number((d1 / (d1 + d2)).toFixed(2));
      const svg = pt.renderImg('IMG_002', {
        places: [`${pick(rng, NAMES)}네 ${places[0]}`, places[1], places[2]],
        d1: `${d1} m`, d2: `${d2} m`, ratio: Math.max(0.28, Math.min(0.72, ratio)),
      });
      const mc = makeMC(rng, `${ans} m`, [
        `${ans - 10} m`, `${ans + 10} m`, `${ans - 1} m`, `${ans + 100} m`, `${ans - 100} m`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `그림을 보고 처음 장소에서 ${josa(places[1], '을/를')} 거쳐 ${places[2]}까지 가는 거리는 모두 몇 m인지 고르세요.`,
        solution: `${d1} m + ${d2} m = ${ans} m이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본1_Q11': (rng) => {
      const h = randInt(rng, 3, 6), t = randInt(rng, 3, 7), o = randInt(rng, 4, 8);
      const total = h * 100 + t * 10 + o;
      const sub = randInt(rng, 1, h - 1) * 100 + randInt(rng, 1, t - 1) * 10 + randInt(rng, 1, o - 1);
      const ans = total - sub;
      const svg = pt.renderImg('IMG_003', { h, t, o });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans + 100]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `수 모형이 나타내는 수보다 ${sub}만큼 작은 수는 얼마인가요?`,
        solution: `수 모형이 나타내는 수는 ${total}입니다. ${total} - ${sub} = ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본1_Q12': (rng) => {
      const [total, left] = genSubPair(rng, 0);
      const ans = total - left;
      const ratio = Math.max(0.3, Math.min(0.7, Number((left / total).toFixed(2))));
      const svg = pt.renderImg('IMG_004', { total: `${total} m`, left: `${left} m`, right: 'ㄱ', ratio });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans + 20]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림을 보고 ㉠에 알맞은 수는 얼마인지 고르세요.',
        solution: `${total} - ${left} = ${ans}이므로 ㉠에 알맞은 수는 ${ans}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본2_Q02': (rng) => {
      const h1 = randInt(rng, 1, 4), t1 = randInt(rng, 1, 4), o1 = randInt(rng, 1, 4);
      const h2 = randInt(rng, 1, 4), t2 = randInt(rng, 1, 4), o2 = randInt(rng, 1, 4);
      const a = h1 * 100 + t1 * 10 + o1;
      const b = h2 * 100 + t2 * 10 + o2;
      const ans = a + b;
      const svg = pt.renderImg('IMG_005', { top: { h: h1, t: t1, o: o1 }, bottom: { h: h2, t: t2, o: o2 } });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${a} + ${b}를 계산한 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `백 모형 ${h1 + h2}개, 십 모형 ${t1 + t2}개, 일 모형 ${o1 + o2}개이므로 ${a} + ${b} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본2_Q08': (rng) => {
      const s1 = randInt(rng, 210, 480);
      const s2 = randInt(rng, 220, 490);
      const s3 = randInt(rng, 215, 470);
      const ans = s1 + s2 + s3;
      const svg = pt.renderImg('IMG_006', { left: `${s1} cm`, right: `${s2} cm`, bottom: `${s3} cm` });
      const mc = makeMC(rng, `${ans} cm`, [
        `${ans - 10} cm`, `${ans + 10} cm`, `${ans - 100} cm`, `${ans + 100} cm`, `${ans - 2} cm`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 삼각형에서 세 변의 길이의 합은 몇 cm인가요?',
        solution: `${s1} + ${s2} + ${s3} = ${ans} (cm)이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본2_Q09': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const [a, b] = genAddPair(rng, 2);
      const ans = a + b;
      const svg = pt.renderImg('IMG_007', {
        speakerA: n1, textA: [`난 ${a}개`, '모았어.'],
        speakerB: n2, textB: [`난 ${b}개`, '모았어.'],
      });
      const mc = makeMC(rng, `${ans}개`, [`${ans - 10}개`, `${ans + 10}개`, `${ans - 1}개`, `${ans + 1}개`, `${ans - 100}개`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${n1}와 ${n2}가 모은 종이별은 모두 몇 개인가요?`,
        solution: `${a} + ${b} = ${ans}개이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본2_Q19': (rng) => {
      const digs = distinctInts(rng, 3, 1, 9).sort((x, y) => x - y); // d0 < d1 < d2
      const [d0, d1, d2] = digs;
      // Tens digit = d1: largest is d2*100 + d1*10 + d0; ones digit = d0: smallest is d1*100 + d2*10 + d0
      const big = d2 * 100 + d1 * 10 + d0;
      const small = d1 * 100 + d2 * 10 + d0;
      const diffVal = Math.abs(big - small);
      const svg = pt.renderImg('IMG_008', { nums: shuffle(rng, digs).map(String) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `주어진 숫자 카드를 한 번씩 사용하여 만들 수 있는 세 자리 수 중에서 십의 자리 숫자가 ${d1}인 가장 큰 수와 일의 자리 숫자가 ${d0}인 가장 작은 수의 차를 구하세요.`,
        answer: ensureShort(diffVal),
        solution: `십의 자리 숫자가 ${d1}인 가장 큰 수는 ${big}, 일의 자리 숫자가 ${d0}인 가장 작은 수는 ${small}입니다. 두 수의 차는 ${Math.max(big, small)} - ${Math.min(big, small)} = ${diffVal}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본3_Q02': (rng) => {
      const h = randInt(rng, 1, 4), t = randInt(rng, 1, 5), o = randInt(rng, 1, 6);
      const base = h * 100 + t * 10 + o;
      const add = randInt(rng, 1, 8 - h) * 100 + randInt(rng, 1, 9 - t) * 10 + randInt(rng, 1, 9 - o);
      const ans = base + add;
      const svg = pt.renderImg('IMG_009', { h, t, o });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans - 100]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `수 모형이 나타내는 수보다 ${add} 더 큰 수는 얼마인가요?`,
        solution: `수 모형이 나타내는 수는 ${base}입니다. ${base} + ${add} = ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본3_Q03': (rng) => {
      const [a, b] = genAddPair(rng, 0);
      const ans = a + b;
      const ratio = Math.max(0.3, Math.min(0.7, Number((a / ans).toFixed(2))));
      const svg = pt.renderImg('IMG_010', { left: String(a), right: String(b), ratio, fill: pick(rng, ['#86efac', '#bae6fd', '#fde68a']) });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans + 100]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림을 보고 □ 안에 알맞은 수를 고르세요.',
        solution: `${a} + ${b} = ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본3_Q08': (rng) => {
      const digs = distinctInts(rng, 3, 1, 9).sort((x, y) => x - y);
      const big = digs[2] * 100 + digs[1] * 10 + digs[0];
      const small = digs[0] * 100 + digs[1] * 10 + digs[2];
      const ans = big + small;
      const svg = pt.renderImg('IMG_011', { nums: shuffle(rng, digs).map(String) });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 100, ans + 100, ans - 2]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '주어진 숫자 카드를 한 번씩 사용하여 만들 수 있는 가장 큰 세 자리 수와 가장 작은 세 자리 수의 합은 얼마인가요?',
        solution: `가장 큰 수는 ${big}, 가장 작은 수는 ${small}입니다. 합은 ${big} + ${small} = ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본3_Q17': (rng) => {
      const name = pick(rng, NAMES);
      const places = pick(rng, [['도서관', '수영장'], ['공원', '체육관'], ['서점', '미술관'], ['우체국', '박물관']]);
      const [far, near] = genSubPair(rng, 2);
      const ans = far - near;
      const svg = pt.renderImg('IMG_012', {
        leftPlace: places[0], topPlace: `${name}네 집`, rightPlace: places[1],
        dLeft: `${near} m`, dRight: `${far} m`,
      });
      const mc = makeMC(rng, `${ans} m`, [`${ans - 10} m`, `${ans + 10} m`, `${ans - 5} m`, `${ans + 5} m`, `${ans + 100} m`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `그림을 보고 ${name}네 집에서 ${josa(places[0], '은/는')} ${places[1]}보다 몇 m 더 가까운지 고르세요.`,
        solution: `${far} - ${near} = ${ans} (m)이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본3_Q19': (rng) => {
      const [a, b] = genAddPair(rng, 1);
      const sum = a + b;
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      const ans = big - small;
      const svg = pt.renderImg('IMG_013', { leftNum: String(a), rightNum: String(b)[0], tornSide: 'right' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `세 자리 수가 적힌 두 수 카드 중 오른쪽 카드의 일부분이 찢어졌습니다. 두 수의 합이 ${sum}일 때, 두 수의 차를 구하세요.`,
        answer: ensureShort(ans),
        solution: `찢어진 카드의 수는 ${sum} - ${a} = ${b}입니다. 따라서 두 수의 차는 ${big} - ${small} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본4_Q01': (rng) => {
      const h = randInt(rng, 1, 5), t = randInt(rng, 1, 6), o = randInt(rng, 1, 6);
      const base = h * 100 + t * 10 + o;
      const add = randInt(rng, 1, 8 - h) * 100 + randInt(rng, 0, 9 - t) * 10 + randInt(rng, 1, 9 - o);
      const ans = base + add;
      const svg = pt.renderImg('IMG_014', { h, t, o });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans + 100]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `수 모형이 나타내는 수보다 ${add} 더 큰 수는 얼마인가요?`,
        solution: `수 모형이 나타내는 수는 ${base}입니다. ${base} + ${add} = ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_1단원_기본4_Q05': (rng) => {
      const digs = distinctInts(rng, 4, 1, 9).sort((x, y) => x - y);
      const big = digs[3] * 100 + digs[2] * 10 + digs[1];
      const small = digs[0] * 100 + digs[1] * 10 + digs[2];
      const ans = big + small;
      const svg = pt.renderImg('IMG_015', { nums: shuffle(rng, digs).map(String) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 숫자 카드 중 3장을 한 번씩 사용하여 만들 수 있는 가장 큰 세 자리 수와 가장 작은 세 자리 수의 합을 구하세요.',
        answer: ensureShort(ans),
        solution: `가장 큰 세 자리 수는 ${big}, 가장 작은 세 자리 수는 ${small}입니다. 두 수의 합은 ${big} + ${small} = ${ans}입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    const name = pick(rng, NAMES);
    const name2 = pick(rng, NAMES.filter(n => n !== name));
    const obj = pick(rng, OBJECTS);

    // Determine operation & carry/borrow level from topic
    let isAdd = topic.includes('덧셈') && !topic.includes('뺄셈');
    let isSub = topic.includes('뺄셈') && !topic.includes('덧셈');
    let isMix = topic.includes('덧셈과 뺄셈');

    if (isMix) {
      // Compound 2-step or unknown-number problem
      const variant = (qNum + randInt(rng, 0, 2)) % 3;
      if (variant === 0) {
        const [a, b] = genAddPair(rng, 1);
        const c = randInt(rng, 110, Math.min(450, a + b - 105));
        const ans = a + b - c;
        const q = `${josa(name, '은/는')} ${obj.name} ${a}${obj.unit}를 가지고 있었습니다. ${b}${obj.unit}를 더 받고 ${c}${obj.unit}를 친구에게 나누어 주었다면 남은 ${josa(obj.name, '은/는')} 몇 ${obj.unit}인가요?`;
        const sol = `${a} + ${b} = ${a + b}, ${a + b} - ${c} = ${ans}(${obj.unit})입니다.`;
        if (isMC) {
          const mc = makeMC(rng, `${ans}${obj.unit}`, [`${ans - 10}${obj.unit}`, `${ans + 10}${obj.unit}`, `${ans - 1}${obj.unit}`, `${ans + 100}${obj.unit}`]);
          return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
        }
        return { id, unit, difficulty: diff, type: 'short', question: `${q} (숫자만 쓰세요)`, answer: ensureShort(ans), solution: sol };
      } else if (variant === 1) {
        // Error correction: subtracted instead of added or vice versa
        const [a, b] = genSubPair(rng, 1);
        const wrong = a - b;
        const right = a + b;
        const q = `어떤 수에 ${b}를 더해야 할 것을 잘못하여 빼었더니 ${wrong}이 되었습니다. 바르게 계산한 값은 얼마인가요?`;
        const sol = `어떤 수는 ${wrong} + ${b} = ${a}이므로 바르게 계산하면 ${a} + ${b} = ${right}입니다.`;
        if (isMC) {
          const mc = makeMC(rng, String(right), [right - 10, right + 10, right - 100, a, wrong + 100]);
          return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
        }
        return { id, unit, difficulty: diff, type: 'short', question: q, answer: ensureShort(right), solution: sol };
      } else {
        // Comparison: sum vs diff
        const [a, b] = genAddPair(rng, 1);
        const [c, d] = genSubPair(rng, 1);
        const v1 = a + b, v2 = c - d;
        const cmp = v1 > v2 ? '>' : v1 < v2 ? '<' : '=';
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `두 식의 계산 결과를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${a} + ${b} ○ ${c} - ${d}`,
          answer: ensureShort(cmp),
          solution: `${a} + ${b} = ${v1}, ${c} - ${d} = ${v2}이므로 ${v1} ${cmp} ${v2}입니다.`,
        };
      }
    }

    const level = topic.includes('(1)') ? 0 : topic.includes('(2)') ? 1 : 2;
    if (isAdd) {
      const [a, b] = genAddPair(rng, level);
      const ans = a + b;
      const mode = qNum % 4;
      if (mode === 0) {
        const q = `${a} + ${b}를 계산한 값은 얼마인가요?`;
        const sol = `${a} + ${b} = ${ans}입니다.`;
        if (isMC) {
          const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans - 100]);
          return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
        }
        return { id, unit, difficulty: diff, type: 'short', question: q, answer: ensureShort(ans), solution: sol };
      } else if (mode === 1) {
        // Word problem
        const q = `${josa(name, '은/는')} 어제 책 ${a}쪽, 오늘 ${b}쪽을 읽었습니다. ${josa(name, '이/가')} 이틀 동안 읽은 책은 모두 몇 쪽인가요?`;
        const sol = `${a} + ${b} = ${ans}쪽입니다.`;
        if (isMC) {
          const mc = makeMC(rng, `${ans}쪽`, [`${ans - 10}쪽`, `${ans + 10}쪽`, `${ans - 1}쪽`, `${ans + 100}쪽`]);
          return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
        }
        return { id, unit, difficulty: diff, type: 'short', question: `${q} (숫자만 쓰세요)`, answer: ensureShort(ans), solution: sol };
      } else if (mode === 2) {
        // Missing addend
        const q = `□ 안에 알맞은 수를 구하세요.\n${a} + □ = ${ans}`;
        const sol = `□ = ${ans} - ${a} = ${b}입니다.`;
        return { id, unit, difficulty: diff, type: 'short', question: q, answer: ensureShort(b), solution: sol };
      } else {
        // Compare 2 sums or find largest
        const [a2, b2] = genAddPair(rng, level);
        const s1 = a + b, s2 = a2 + b2;
        const cmp = s1 > s2 ? '>' : s1 < s2 ? '<' : '=';
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `계산 결과를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${a} + ${b} ○ ${a2} + ${b2}`,
          answer: ensureShort(cmp),
          solution: `${a} + ${b} = ${s1}, ${a2} + ${b2} = ${s2}이므로 ${s1} ${cmp} ${s2}입니다.`,
        };
      }
    } else {
      // Subtraction
      const [a, b] = genSubPair(rng, level);
      const ans = a - b;
      const mode = qNum % 4;
      if (mode === 0) {
        const q = `${a} - ${b}를 계산한 값은 얼마인가요?`;
        const sol = `${a} - ${b} = ${ans}입니다.`;
        if (isMC) {
          const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans + 100]);
          return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
        }
        return { id, unit, difficulty: diff, type: 'short', question: q, answer: ensureShort(ans), solution: sol };
      } else if (mode === 1) {
        const q = `${josa(name, '은/는')} ${obj.name} ${a}${obj.unit}, ${josa(name2, '은/는')} ${obj.name} ${b}${obj.unit}를 가지고 있습니다. ${josa(name, '이/가')} ${name2}보다 ${obj.name}를 몇 ${obj.unit} 더 많이 가지고 있나요?`;
        const sol = `${a} - ${b} = ${ans}(${obj.unit})입니다.`;
        if (isMC) {
          const mc = makeMC(rng, `${ans}${obj.unit}`, [`${ans - 10}${obj.unit}`, `${ans + 10}${obj.unit}`, `${ans - 1}${obj.unit}`, `${ans + 100}${obj.unit}`]);
          return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
        }
        return { id, unit, difficulty: diff, type: 'short', question: `${q} (숫자만 쓰세요)`, answer: ensureShort(ans), solution: sol };
      } else if (mode === 2) {
        const q = `□ 안에 알맞은 수를 구하세요.\n${a} - □ = ${ans}`;
        const sol = `□ = ${a} - ${ans} = ${b}입니다.`;
        return { id, unit, difficulty: diff, type: 'short', question: q, answer: ensureShort(b), solution: sol };
      } else {
        const [a2, b2] = genSubPair(rng, level);
        const d1 = a - b, d2 = a2 - b2;
        const cmp = d1 > d2 ? '>' : d1 < d2 ? '<' : '=';
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `계산 결과를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${a} - ${b} ○ ${a2} - ${b2}`,
          answer: ensureShort(cmp),
          solution: `${a} - ${b} = ${d1}, ${a2} - ${b2} = ${d2}이므로 ${d1} ${cmp} ${d2}입니다.`,
        };
      }
    }
  };
}

function buildUnit1(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit1, genAddPair, genSubPair };

  };

  __mods["src/unit2_shapes.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, ensureShort,
} = require('./core.js');

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_2단원_기본1_Q01': (rng) => {
      const order = shuffle(rng, ['segment', 'wave', 'zigzag']);
      const labels = ['㉠', '㉡', '㉢'];
      const ansIdx = order.indexOf('segment');
      const svg = pt.renderImg('IMG_016', { order });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '왼쪽부터 차례로 ㉠, ㉡, ㉢이라 할 때, 선분인 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort(labels[ansIdx]),
        solution: `두 점을 곧게 이은 선인 선분은 ${labels[ansIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q03': (rng) => {
      const angleDeg = pick(rng, [-8, -5, 4, 7, 10]);
      const svg = pt.renderImg('IMG_017', { angleDeg });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '도형을 보고 알맞은 이름을 쓰세요. 양쪽으로 끝없이 늘인 곧은 선을 무엇이라고 하나요?',
        answer: ensureShort('직선'),
        solution: '선분을 양쪽으로 끝없이 늘인 곧은 선을 직선이라고 합니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q05': (rng) => {
      const pool = [
        { type: 'triangle', sides: 3, name: '삼각형' },
        { type: 'trapezoid', sides: 4, name: '사각형' },
        { type: 'pentagon', sides: 5, name: '오각형' },
        { type: 'hexagon', sides: 6, name: '육각형' },
      ];
      const chosen = shuffle(rng, pool).slice(0, 3);
      const lbls = ['가', '나', '다'];
      const shapes = chosen.map((c, i) => ({ label: lbls[i], type: c.type, sides: c.sides }));
      const svg = pt.renderImg('IMG_018', { shapes: shapes.map(s => ({ label: s.label, type: s.type })) });
      const sorted = shapes.slice().sort((a, b) => b.sides - a.sides);
      const ans = sorted[0].label;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 각이 가장 많은 도형의 기호를 쓰세요. (가, 나, 다 중 선택)',
        answer: ensureShort(ans),
        solution: `각의 수는 가(${shapes[0].sides}개), 나(${shapes[1].sides}개), 다(${shapes[2].sides}개)이므로 각이 가장 많은 도형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q06': (rng) => {
      const side = pick(rng, ['left', 'right']);
      const tiltDeg = pick(rng, [-7, -4, 4, 7]);
      const svg = pt.renderImg('IMG_019', { tiltDeg, correctSide: side });
      // In IMG_019: right -> ㉢, left -> ㉠ (check default/variation: default has correctSide? let's render variation safely)
      const ans = side === 'right' ? '㉤' : '㉢';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '각 ㄱㄴㄷ을 직각으로 만들려고 합니다. 점 ㄷ으로 알맞은 점의 기호를 쓰세요.',
        answer: ensureShort(ans),
        solution: `선분 ㄱㄴ과 수직을 이루는 점은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q07': (rng) => {
      const order = shuffle(rng, ['rtrap', 'rtri', 'rect']); // right angles: rtrap=2, rtri=1, rect=4
      const labels = ['가', '나', '다'];
      const ansIdx = order.indexOf('rect');
      const svg = pt.renderImg('IMG_020', { order });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림의 도형 가, 나, 다 중 직각이 가장 많은 도형의 기호를 쓰세요. (가, 나, 다 중 선택)',
        answer: ensureShort(labels[ansIdx]),
        solution: `직사각형은 직각이 4개로 가장 많으므로 정답은 ${labels[ansIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q08': (rng) => {
      const svg = pt.renderImg('IMG_021', {
        rulerColor: pick(rng, ['#dbeafe', '#dcfce7', '#fef3c7']),
        signBg: pick(rng, ['#fef08a', '#fed7aa', '#fbcfe8']),
        signBorder: '#ea580c',
        flagColor: pick(rng, ['#16a34a', '#2563eb', '#9333ea']),
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림의 물건 ㉠, ㉡, ㉢ 중 직각삼각형 모양인 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort('㉠'),
        solution: '㉠(삼각자 모양)은 한 각이 직각인 직각삼각형 모양입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q09': (rng) => {
      const name = pick(rng, NAMES);
      const askRect = randInt(rng, 0, 1) === 1;
      const shapeName = askRect ? '직사각형' : '직각삼각형';
      const rightAngles = askRect ? 4 : 1;
      const sides = askRect ? 4 : 3;
      const svg = pt.renderImg('IMG_022', {
        speakerA: '친구',
        qLines: [`${josa(name, '아/야')}! ${shapeName}은`, '직각과 변이 각각 몇 개야?'],
        speakerB: name,
        aLine1: `응, ${shapeName}은 직각이`,
        aLine2Pre: '', aLine2Mid: '개이고, 변은 ', aLine2Post: '개야.',
      });
      const ans = rightAngles + sides;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '두 사람의 대화를 읽고 두 빈칸에 들어갈 수의 합을 구하세요.',
        answer: ensureShort(ans),
        solution: `${shapeName}은 직각이 ${rightAngles}개, 변이 ${sides}개이므로 합은 ${rightAngles} + ${sides} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q10': (rng) => {
      // Standard IMG_023 cut layout
      const cuts = [0.18, 0.35, 0.52, 0.7, 0.87];
      const svg = pt.renderImg('IMG_023', { cuts, labels: ['가', '나', '다', '라', '마', '바', '사'] });
      const mc = makeMC(rng, '6개', ['1개', '2개', '3개', '4개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '직사각형 모양의 종이를 점선을 따라 잘랐을 때 만들어지는 직각삼각형은 모두 몇 개인가요?',
        solution: '그림에서 직각을 가진 삼각형 조각은 모두 6개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q11': (rng) => {
      const svgs = [
        pt.renderImg('IMG_024', { title: '수학', grade: '3-1', accent: pick(rng, ['#4ade80', '#60a5fa']), band: '#15803d' }),
        pt.renderImg('IMG_025', { hour: randInt(rng, 1, 11), minute: pick(rng, [0, 15, 30, 45]), rimColor: '#60a5fa', rimStroke: '#2563eb' }),
        pt.renderImg('IMG_026', { size: 112, fill: pick(rng, ['#60a5fa', '#fbbf24']) }),
        pt.renderImg('IMG_027'),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢', '㉣']);
      const mc = makeMC(rng, '㉠, ㉢', ['㉠, ㉡', '㉡, ㉢', '㉠, ㉣', '㉢, ㉣']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 직사각형 모양인 물건을 모두 찾은 것을 고르세요.',
        solution: '네 각이 모두 직각인 사각형 모양의 물건은 ㉠과 ㉢입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q12': (rng) => {
      const w = randInt(rng, 3, 5), h = randInt(rng, 2, 3);
      const svg = pt.renderImg('IMG_028', { cols: 8, rows: 5, c0: 1, r0: 1, w, h });
      const perim = 2 * (w + h);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '모눈 한 칸의 길이가 1 cm일 때, 그림의 두 변으로 완성한 직사각형의 네 변의 길이의 합은 몇 cm인가요? (숫자만 쓰세요)',
        answer: ensureShort(perim),
        solution: `가로 ${w} cm, 세로 ${h} cm인 직사각형이므로 네 변의 길이의 합은 (${w} + ${h}) × 2 = ${perim} (cm)입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q13': (rng) => {
      const side = randInt(rng, 4, 15);
      const svg = pt.renderImg('IMG_029', { sideLabel: `${side} cm`, unit: 'cm' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 도형은 정사각형입니다. □ 안에 알맞은 수를 구하세요.',
        answer: ensureShort(side),
        solution: `정사각형은 네 변의 길이가 모두 같으므로 □ 안에 알맞은 수는 ${side}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q15': (rng) => {
      const h = randInt(rng, 5, 11);
      const w = h + randInt(rng, 4, 10);
      const svg = pt.renderImg('IMG_030', { widthLabel: `${w} cm`, heightLabel: `${h} cm`, fill: pick(rng, ['#86efac', '#bae6fd', '#fde68a']) });
      const mc = makeMC(rng, `${h} cm`, [`${w} cm`, `${h + 1} cm`, `${h - 1} cm`, `${w - h} cm`, `${h + 2} cm`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '직사각형 모양의 종이를 잘라서 만들 수 있는 가장 큰 정사각형의 한 변의 길이는 몇 cm인가요?',
        solution: `직사각형의 짧은 변의 길이가 ${h} cm이므로 가장 큰 정사각형의 한 변의 길이는 ${h} cm입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q16': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const svg = pt.renderImg('IMG_031', { rx: randInt(rng, 60, 76), ry: randInt(rng, 52, 64) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `다음 도형이 정사각형이 아닌 이유를 바르게 설명한 친구의 이름을 쓰세요.\n· ${n1}: 네 변의 길이가 달라.\n· ${n2}: 네 각이 모두 직각이 아니야.`,
        answer: ensureShort(n2),
        solution: `주어진 마름모 모양 도형은 네 변의 길이는 같지만 네 각이 직각이 아니므로 정사각형이 아닙니다. 바르게 설명한 친구는 ${n2}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q18': (rng) => {
      const svg = pt.renderVariation('IMG_032');
      const mc = makeMC(rng, '나', ['가', '다', '가, 나', '나, 다']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 도형 중에서 정사각형을 찾은 것을 고르세요.',
        solution: '네 각이 모두 직각이고 네 변의 길이가 모두 같은 도형은 나입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q19': (rng) => {
      const h = randInt(rng, 44, 56);
      const rw = h + randInt(rng, 40, 60);
      const svg = pt.renderImg('IMG_033', { rw, h });
      const mc = makeMC(rng, '정사각형은 네 변의 길이가 모두 같습니다.', [
        '직사각형은 직각이 3개입니다.',
        '정사각형은 직각이 2개입니다.',
        '직사각형은 네 변의 길이가 항상 모두 같습니다.',
        '정사각형은 마주 보는 변이 평행하지 않습니다.',
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 직사각형과 정사각형을 비교한 설명으로 옳은 것을 고르세요.',
        solution: '두 도형 모두 네 각이 직각이지만 정사각형은 네 변의 길이가 모두 같습니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본1_Q20': (rng) => {
      const mirror = randInt(rng, 0, 1) === 1;
      const svg = pt.renderImg('IMG_034', { mirror });
      const mc = makeMC(rng, '7개', ['4개', '5개', '6개', '8개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 찾을 수 있는 크고 작은 직사각형은 모두 몇 개인가요?',
        solution: '작은 직사각형 3개, 2칸 합친 것 3개, 전체 1개를 모두 더하면 7개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q01': (rng) => {
      const svgs = [
        pt.renderImg('IMG_035', { flip: randInt(rng, 0, 1) === 1 }),
        pt.renderImg('IMG_036', { turns: 1.9, dir: pick(rng, [-1, 1]) }),
        pt.renderImg('IMG_037', { angleDeg: pick(rng, [-10, -5, 5, 10]) }),
        pt.renderImg('IMG_038', { angleDeg: pick(rng, [30, 40, -35]) }),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢', '㉣']);
      const mc = makeMC(rng, '㉢, ㉣', ['㉠, ㉡', '㉠, ㉢', '㉡, ㉣', '㉠, ㉣']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 곧은 선을 모두 찾은 것을 고르세요.',
        solution: '구부러지지 않고 반듯하게 그어진 곧은 선은 ㉢과 ㉣입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q02': (rng) => {
      const n = randInt(rng, 4, 7);
      const ans = n - 1;
      const svg = pt.renderImg('IMG_039', { n, labelIdx: randInt(rng, 0, n - 1), label: 'ㅇ' });
      const mc = makeMC(rng, `${ans}개`, [`${ans - 1}개`, `${ans + 1}개`, `${ans + 2}개`, `${Math.max(1, ans - 2)}개`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '점 ㅇ과 다른 한 점을 이어 만들 수 있는 선분은 모두 몇 개인가요?',
        solution: `전체 점이 ${n}개이므로 점 ㅇ을 제외한 나머지 ${ans}개의 점과 이으면 선분 ${ans}개를 만들 수 있습니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q03': (rng) => {
      const topType = pick(rng, ['rayLeft', 'rayRight', 'line', 'segment']);
      const mapName = { rayLeft: '반직선 ㄴㄱ', rayRight: '반직선 ㄱㄴ', line: '직선 ㄱㄴ', segment: '선분 ㄱㄴ' };
      const svg = pt.renderImg('IMG_040', { topType, bottomType: topType === 'segment' ? 'line' : 'segment' });
      const mc = makeMC(rng, mapName[topType], Object.values(mapName).filter(v => v !== mapName[topType]).concat(['각 ㄱㄴㄷ']));
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 위쪽 도형의 바른 이름을 고르세요.',
        solution: `위쪽 도형은 ${mapName[topType]}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q04': (rng) => {
      const svgs = [
        pt.renderImg('IMG_041', { rx: 46, ry: 32 }),
        pt.renderImg('IMG_042', { deg: randInt(rng, 95, 130) }),
        pt.renderImg('IMG_043', { scaleX: 1.15 }),
        pt.renderImg('IMG_044', { orientation: pick(rng, ['left', 'right']) }),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢', '㉣']);
      const mc = makeMC(rng, '㉡, ㉣', ['㉠, ㉡', '㉠, ㉢', '㉡, ㉢', '㉢, ㉣']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 각이 있는 도형을 모두 찾은 것을 고르세요.',
        solution: '한 점에서 그은 두 반직선으로 이루어진 각이 있는 도형은 ㉡과 ㉣입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q05': (rng) => {
      const angleDeg = randInt(rng, 45, 75);
      const svg = pt.renderImg('IMG_045', { vertex: 'ㄴ', p1Label: 'ㄱ', p2Label: 'ㄷ', angleDeg });
      const mc = makeMC(rng, '각 ㄱㄷㄴ이라고 읽습니다.', [
        '꼭짓점은 점 ㄴ입니다.',
        '변은 변 ㄴㄱ과 변 ㄴㄷ입니다.',
        '각 ㄱㄴㄷ이라고 읽습니다.',
        '각 ㄷㄴㄱ이라고 읽습니다.',
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '주어진 도형에 대한 설명 중 옳지 않은 것을 고르세요.',
        solution: '각을 읽을 때는 꼭짓점 ㄴ이 가운데 오도록 각 ㄱㄴㄷ 또는 각 ㄷㄴㄱ으로 읽어야 합니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q06': (rng) => {
      const rotDeg = pick(rng, [0, 10, 15, -12, 20]);
      const svg = pt.renderImg('IMG_046', { rotDeg });
      const mc = makeMC(rng, '4개', ['1개', '2개', '3개', '5개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 도형에는 직각이 모두 몇 개 있나요?',
        solution: '직각 삼각자를 대어 확인하면 직각이 모두 4개 있습니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q09': (rng) => {
      const svg = pt.renderImg('IMG_047', {
        topW: randInt(rng, 70, 88), topH: randInt(rng, 70, 88),
        botW: randInt(rng, 96, 114), botH: randInt(rng, 46, 58),
      });
      const mc = makeMC(rng, '세 변의 길이가 모두 같습니다.', [
        '직각이 1개 있습니다.',
        '변이 3개 있습니다.',
        '꼭짓점이 3개 있습니다.',
        '한 각이 직각인 삼각형입니다.',
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '두 직각삼각형의 공통점으로 옳지 않은 설명을 고르세요.',
        solution: '직각삼각형은 직각이 1개, 변이 3개, 꼭짓점이 3개이지만 세 변의 길이가 모두 같을 수는 없습니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q11': (rng) => {
      const svgs = [
        pt.renderImg('IMG_048', { rw: 66, rh: 92 }),
        pt.renderImg('IMG_049', { bw: 76, bh: 90 }),
        pt.renderImg('IMG_050', { s: 88 }),
        pt.renderImg('IMG_051', { skew: -24, bw: 74, bh: 66 }),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢', '㉣']);
      const mc = makeMC(rng, '㉠, ㉢', ['㉠, ㉡', '㉡, ㉢', '㉠, ㉣', '㉢, ㉣']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 직사각형을 모두 찾은 것을 고르세요.',
        solution: '네 각이 모두 직각인 사각형은 ㉠과 ㉢(정사각형도 직사각형)입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q12': (rng) => {
      const rw = randInt(rng, 2, 3), rh = randInt(rng, 3, 4);
      const svg = pt.renderImg('IMG_052', { cols: 6, rows: 6, rx: 1, ry: 1, rw, rh });
      const isSq = rw === rh;
      const mc = makeMC(rng, isSq ? '직사각형이면서 정사각형입니다.' : '네 각이 모두 직각인 직사각형입니다.', [
        '직각이 2개뿐입니다.',
        '변이 3개입니다.',
        isSq ? '네 변의 길이가 모두 다릅니다.' : '네 변의 길이가 모두 같습니다.',
        '삼각형입니다.',
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '모눈종이 위에 그려진 도형에 대한 옳은 설명을 고르세요.',
        solution: `가로 ${rw}칸, 세로 ${rh}칸이고 네 각이 모두 직각이므로 ${isSq ? '직사각형이면서 정사각형' : '직사각형'}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q13': (rng) => {
      const side = randInt(rng, 3, 9);
      const count = pick(rng, [2, 3]);
      const svg = pt.renderImg('IMG_053', { sideLabel: `${side} cm`, count });
      const ans = 2 * (side * count + side);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `한 변의 길이가 ${side} cm인 정사각형 ${count}개를 그림과 같이 이어 붙여 만든 직사각형의 네 변의 길이의 합은 몇 cm인가요? (숫자만 쓰세요)`,
        answer: ensureShort(ans),
        solution: `가로 ${side * count} cm, 세로 ${side} cm이므로 네 변의 길이의 합은 (${side * count} + ${side}) × 2 = ${ans} (cm)입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q16': (rng) => {
      const useVar = randInt(rng, 0, 1) === 1;
      const tpl = pt.getEntry('IMG_054').tpl;
      const params = useVar ? tpl.variationParams : tpl.defaultParams;
      const svg = useVar ? pt.renderVariation('IMG_054') : pt.renderImg('IMG_054', params);
      const targetC = params.oxGrid + params.side;
      const targetR = params.oyGrid + params.side;
      const hit = params.cands.find(pt => pt.c === targetC && pt.r === targetR);
      const circMap = { 'ㄱ': '㉠', 'ㄴ': '㉡', 'ㄷ': '㉢', 'ㄹ': '㉣', 'ㅁ': '㉤' };
      const ans = circMap[hit ? hit.ch : 'ㅁ'] || '㉤';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 두 변을 이용해 정사각형을 그릴 때 이어야 할 점의 기호를 쓰세요.',
        answer: ensureShort(ans),
        solution: `네 변의 길이가 같고 네 각이 직각이 되도록 하는 점은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q17': (rng) => {
      const side = randInt(rng, 4, 7);
      const count = randInt(rng, 3, 5);
      const w = side * count + randInt(rng, 0, side - 1);
      const h = side + randInt(rng, 0, side - 1);
      const svg = pt.renderImg('IMG_055', { widthLabel: `${w} cm`, heightLabel: `${h} cm` });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `직사각형 모양의 종이를 잘라서 한 변이 ${side} cm인 정사각형을 최대 몇 개까지 만들 수 있나요? (숫자만 쓰세요)`,
        answer: ensureShort(count),
        solution: `세로가 ${h} cm이므로 세로로 1줄, 가로 ${w} cm에는 ${side} cm가 최대 ${count}번 들어가므로 ${count}개 만들 수 있습니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q18': (rng) => {
      const svg = pt.renderVariation('IMG_056');
      const mc = makeMC(rng, '직각삼각형: 나, 정사각형: 다', [
        '직각삼각형: 가, 정사각형: 나',
        '직각삼각형: 가, 정사각형: 다',
        '직각삼각형: 나, 정사각형: 가',
        '직각삼각형: 다, 정사각형: 나',
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 직각삼각형과 정사각형을 바르게 짝지은 것을 고르세요.',
        solution: '직각삼각형은 나, 정사각형은 다입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본2_Q20': (rng) => {
      const n = pick(rng, [2, 3]);
      const ans = n === 2 ? 5 : 14;
      const svg = pt.renderImg('IMG_057', { n });
      const mc = makeMC(rng, `${ans}개`, n === 2 ? ['4개', '6개', '8개', '9개'] : ['9개', '10개', '12개', '13개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 찾을 수 있는 크고 작은 정사각형은 모두 몇 개인가요?',
        solution: n === 2
          ? '1칸짜리 4개 + 4칸짜리 1개 = 5개입니다. 정답은 ' + mc.answer + '입니다.'
          : '1×1 크기 9개 + 2×2 크기 4개 + 3×3 크기 1개 = 14개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q01': (rng) => {
      const lbl = pick(rng, ['ㄴ', 'ㄷ']);
      const mapCirc = { 'ㄱ': '㉠', 'ㄴ': '㉡', 'ㄷ': '㉢' };
      const svg = pt.renderImg('IMG_058', { straightLabel: lbl });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 선 중에서 선분인 것의 기호를 쓰세요. (㉠, ㉡, ㉢, ㉣ 중 선택)',
        answer: ensureShort(mapCirc[lbl]),
        solution: `두 점을 곧게 이은 선분은 ${mapCirc[lbl]}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q02': (rng) => {
      const topType = pick(rng, ['segment', 'line', 'ray']);
      const mapKor = { segment: '선분', line: '직선', ray: '반직선' };
      const svg = pt.renderImg('IMG_059', { topType, bottomType: topType === 'line' ? 'segment' : 'line' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 위쪽 도형의 이름을 쓰세요. (선분, 반직선, 직선 중 선택)',
        answer: ensureShort(mapKor[topType]),
        solution: `위쪽 도형은 ${mapKor[topType]}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q03': (rng) => {
      const n = randInt(rng, 4, 7);
      const ans = n - 1;
      const svg = pt.renderImg('IMG_060', { n, label: 'ㄱ' });
      const mc = makeMC(rng, `${ans}개`, [`${ans - 1}개`, `${ans + 1}개`, `${ans + 2}개`, `${Math.max(1, ans - 2)}개`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '주어진 점들을 이어서 만들 수 있는 직선 중 점 ㄱ을 지나는 직선은 모두 몇 개인가요?',
        solution: `점 ㄱ과 나머지 ${ans}개의 점을 각각 이으면 직선 ${ans}개를 만들 수 있습니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q04': (rng) => {
      const svg = pt.renderImg('IMG_061', { corner: pick(rng, ['top-right', 'bottom-left']), vLabel: 'ㄴ', hLabel: 'ㄱ', wLabel: 'ㄷ' });
      const mc = makeMC(rng, '각 ㄱㄴㄷ', ['각 ㄴㄱㄷ', '각 ㄷㄱㄴ', '각 ㄱㄷㄴ', '각 ㄴㄷㄱ']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 각을 바르게 읽은 것을 고르세요.',
        solution: '꼭짓점 ㄴ이 가운데 오도록 각 ㄱㄴㄷ 또는 각 ㄷㄴㄱ으로 읽습니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q05': (rng) => {
      const svg = pt.renderImg('IMG_062', { corner: pick(rng, ['bottom-right', 'bottom-left']), vLabel: 'ㄴ', upLabel: 'ㄱ', sideLabel: 'ㄷ' });
      const mc = makeMC(rng, '변 ㄴㄱ, 변 ㄴㄷ', ['변 ㄱㄴ, 변 ㄷㄴ', '변 ㄱㄷ, 변 ㄷㄱ', '변 ㄴㄱ, 변 ㄱㄷ', '변 ㄴㄷ, 변 ㄱㄷ']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 각에서 두 변을 바르게 읽은 것을 고르세요.',
        solution: '각의 변은 꼭짓점에서 시작하여 읽으므로 변 ㄴㄱ, 변 ㄴㄷ입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q06': (rng) => {
      const svg = pt.renderImg('IMG_063', { shape: pick(rng, ['circle', 'square']) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림과 같이 종이를 반듯하게 두 번 접었을 때 생기는 각을 무엇이라고 하나요?',
        answer: ensureShort('직각'),
        solution: '종이를 반듯하게 두 번 접었을 때 생기는 각을 직각이라고 합니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q07': (rng) => {
      const r = randInt(rng, 34, 44);
      const svg = pt.renderImg('IMG_064', { quad: [[20, 126], [30, 38], [118, 38], [136, 126]], diamondR: r });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림의 두 도형에 있는 직각은 모두 몇 개인가요? (숫자만 쓰세요)',
        answer: ensureShort(4),
        solution: '왼쪽 도형에 직각이 0개(또는 사다리꼴 0개)와 오른쪽 정사각형(마름모형 직각 4개)에 직각이 4개 있어 모두 4개입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q08': (rng) => {
      const order = shuffle(rng, ['right', 'acute', 'obtuse']);
      const labels = ['가', '나', '다'];
      const ans = labels[order.indexOf('right')];
      const svg = pt.renderImg('IMG_065', { order });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 직각삼각형을 찾아 기호를 쓰세요. (가, 나, 다 중 선택)',
        answer: ensureShort(ans),
        solution: `한 각이 직각인 삼각형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q09': (rng) => {
      const mc = makeMC(rng, '㉠', ['㉡', '㉢', '㉣', '㉤']);
      const svg = pt.renderVariation('IMG_066');
      return { id, unit, difficulty: diff, ...mc, question: '주어진 선분의 양 끝과 이어서 직각삼각형을 만들 수 있는 점의 기호를 고르세요.', solution: '선분의 한 끝점과 수직으로 만나는 점은 ㉠입니다. 정답은 ' + mc.answer + '입니다.', svg };
    },
    '_unused_066': (rng) => {
      const svg = pt.renderVariation('IMG_066');
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 선분의 양 끝과 이어서 직각삼각형을 만들 수 있는 점의 기호를 쓰세요.',
        answer: ensureShort('㉠'),
        solution: '선분의 한 끝점과 수직으로 만나는 점 ㉠을 이으면 직각삼각형이 됩니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q11': (rng) => {
      const svg = pt.renderVariation('IMG_067');
      const mc = makeMC(rng, '3개', ['0개', '1개', '2개', '4개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '모눈종이 위의 도형 중 직사각형은 모두 몇 개인가요?',
        solution: '네 각이 모두 직각인 사각형(정사각형 포함)을 세면 모두 3개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q14': (rng) => {
      const svg = pt.renderImg('IMG_068', {
        paperFill: pick(rng, ['#e0f2fe', '#dcfce7', '#fef3c7']),
        foldFill: pick(rng, ['#93c5fd', '#86efac', '#fde047']),
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림과 같이 직사각형 모양의 종이를 접어서 자른 후 펼쳤을 때 만들어지는 도형의 이름은 무엇인가요?',
        answer: ensureShort('정사각형'),
        solution: '네 변의 길이가 모두 같고 네 각이 모두 직각인 정사각형이 만들어집니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q15': (rng) => {
      const order = shuffle(rng, ['square', 'vrect', 'tiltedSq', 'rhombus']);
      const labels = ['가', '나', '다', '라'];
      const ansList = order.map((t, i) => (t === 'square' || t === 'tiltedSq') ? labels[i] : null).filter(Boolean);
      const ansStr = ansList.join(', ');
      const svg = pt.renderImg('IMG_069', { order });
      const mc = makeMC(rng, ansStr, ['가, 나', '나, 다', '가, 다', '나, 라', '다, 라', '가, 라'].filter(x => x !== ansStr));
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 정사각형을 모두 찾은 것을 고르세요.',
        solution: `네 변의 길이가 모두 같고 네 각이 모두 직각인 정사각형은 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q17': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const svg = pt.renderImg('IMG_070', { skew: pick(rng, [-38, -32, 34]), bw: 120, bh: 92 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `주어진 도형이 정사각형이 아닌 이유를 잘못 말한 친구의 이름을 쓰세요.\n· ${n1}: 네 각이 모두 직각이 아니야.\n· ${n2}: 변이 3개뿐이어서 사각형이 아니야.`,
        answer: ensureShort(n2),
        solution: `주어진 도형은 변이 4개인 사각형이므로 ${n2}의 설명이 틀렸습니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q18': (rng) => {
      const svg = pt.renderImg('IMG_071', { rw: randInt(rng, 100, 118), rh: randInt(rng, 125, 145) });
      const mc = makeMC(rng, '사각형, 직사각형', ['삼각형, 사각형', '직사각형, 정사각형', '직각삼각형, 직사각형', '사각형, 정사각형']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 도형의 이름이 될 수 있는 것을 모두 고른 것을 찾으세요.',
        solution: '네 각이 직각이지만 가로와 세로의 길이가 다르므로 사각형, 직사각형이라고 할 수 있습니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본3_Q20': (rng) => {
      const svg = pt.renderImg('IMG_072', { w: 210, h: 152, splitT: pick(rng, [0.46, 0.56]), flipX: randInt(rng, 0, 1) === 1, stroke: '#1E3A8A' });
      const mc = makeMC(rng, '4개', ['1개', '2개', '3개', '5개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '도형에서 찾을 수 있는 크고 작은 직각삼각형은 모두 몇 개인가요?',
        solution: '작은 직각삼각형 2개와 합쳐진 큰 직각삼각형 2개를 더하면 모두 4개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본4_Q01': (rng) => {
      const svg = pt.renderVariation('IMG_073');
      const mc = makeMC(rng, '반직선 ㄱㄴ', ['선분 ㄱㄴ', '직선 ㄱㄴ', '반직선 ㄷㄹ', '직선 ㄷㄹ']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 반직선을 찾아 바르게 읽은 것을 고르세요.',
        solution: '한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선은 반직선 ㄱㄴ입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본4_Q03': (rng) => {
      const leftIsMore = randInt(rng, 0, 1) === 1;
      const svg = pt.renderImg('IMG_074', {
        leftShape: leftIsMore ? 'right_trap' : 'right_tri',
        rightShape: leftIsMore ? 'right_tri' : 'right_trap',
        leftLabel: '가', rightLabel: '나',
      });
      const ans = leftIsMore ? '가' : '나';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '두 도형 중 직각이 더 많은 도형의 기호를 쓰세요. (가 또는 나)',
        answer: ensureShort(ans),
        solution: `직각사다리꼴은 직각이 2개, 직각삼각형은 직각이 1개이므로 직각이 더 많은 도형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_2단원_기본4_Q05': (rng) => {
      const svg = pt.renderImg('IMG_075', { size: 168, rotateDeg: pick(rng, [0, 90, 180, 270]), stroke: '#1E3A8A' });
      const mc = makeMC(rng, '5개', ['1개', '2개', '3개', '4개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '다음 도형을 선을 따라 잘랐을 때 만들어지는 직각삼각형은 모두 몇 개인가요?',
        solution: '자른 조각 중 직각삼각형은 모두 5개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본4_Q08': (rng) => {
      const svg = pt.renderVariation('IMG_076');
      const mc = makeMC(rng, '가, 라', ['가, 나', '나, 다', '가, 다', '다, 라']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '모눈종이 위의 도형 중 정사각형을 모두 찾은 것을 고르세요.',
        solution: '네 변의 길이가 모두 같고 네 각이 모두 직각인 정사각형은 가, 라입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_2단원_기본4_Q10': (rng) => {
      const svg = pt.renderImg('IMG_077', { w: 240, h: 160, vSplits: [0.3333, 0.6667], hSplits: [0.5], stroke: '#1E3A8A' });
      const mc = makeMC(rng, '8개', ['4개', '5개', '6개', '7개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 찾을 수 있는 크고 작은 정사각형은 모두 몇 개인가요?',
        solution: '1×1 정사각형 6개 + 2×2 정사각형 2개 = 8개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;

  return (rng) => {
    if (topic.includes('선의 종류')) {
      const qs = [
        { q: '두 점을 곧게 이은 선을 무엇이라고 하나요?', a: '선분', sol: '두 점을 곧게 이은 선을 선분이라고 합니다.' },
        { q: '한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 무엇이라고 하나요?', a: '반직선', sol: '한 점에서 시작하여 한쪽으로 끝없이 늘인 곧은 선을 반직선이라고 합니다.' },
        { q: '선분을 양쪽으로 끝없이 늘인 곧은 선을 무엇이라고 하나요?', a: '직선', sol: '선분을 양쪽으로 끝없이 늘인 곧은 선을 직선이라고 합니다.' },
      ];
      const chosen = qs[(qNum + randInt(rng, 0, 2)) % qs.length];
      return { id, unit, difficulty: diff, type: 'short', question: chosen.q, answer: ensureShort(chosen.a), solution: chosen.sol };
    }
    if (topic.includes('정사각형')) {
      const side = randInt(rng, 4, 18);
      const ans = side * 4;
      const mc = makeMC(rng, `${ans} cm`, [`${side * 2} cm`, `${side * 3} cm`, `${ans + 4} cm`, `${ans - 4} cm`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `한 변의 길이가 ${side} cm인 정사각형의 네 변의 길이의 합은 몇 cm인가요?`,
        solution: `정사각형의 네 변의 길이는 모두 같으므로 ${side} × 4 = ${ans} (cm)입니다. 정답은 ${mc.answer}입니다.`,
      };
    }
    if (topic.includes('직사각형')) {
      const w = randInt(rng, 5, 14), h = randInt(rng, 3, 9);
      const ans = 2 * (w + h);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `가로가 ${w} cm, 세로가 ${h} cm인 직사각형의 네 변의 길이의 합은 몇 cm인가요? (숫자만 쓰세요)`,
        answer: ensureShort(ans),
        solution: `직사각형은 마주 보는 두 변의 길이가 같으므로 (${w} + ${h}) × 2 = ${ans} (cm)입니다.`,
      };
    }
    if (topic.includes('직각삼각형')) {
      const cnt = randInt(rng, 2, 6);
      const mc = makeMC(rng, `${cnt}개`, [`${cnt + 1}개`, `${cnt + 2}개`, `${cnt * 2}개`, `${cnt * 3}개`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `직각삼각형 ${cnt}개에 들어 있는 직각은 모두 몇 개인가요?`,
        solution: `직각삼각형 1개에는 직각이 1개씩 있으므로 ${cnt}개에는 직각이 모두 ${cnt}개 있습니다. 정답은 ${mc.answer}입니다.`,
      };
    }
    // 각/직각 일반
    const nRect = randInt(rng, 2, 5);
    const ans = nRect * 4;
    return {
      id, unit, difficulty: diff, type: 'short',
      question: `직사각형 ${nRect}개에 있는 직각은 모두 몇 개인가요? (숫자만 쓰세요)`,
      answer: ensureShort(ans),
      solution: `직사각형 1개에는 직각이 4개 있으므로 ${nRect} × 4 = ${ans}개입니다.`,
    };
  };
}

function buildUnit2(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit2 };

  };

  __mods["src/unit3_division.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, OBJECTS, CONTAINERS, ensureShort,
} = require('./core.js');

const COLORS = ['#3B82F6', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899', '#8B5CF6', '#14B8A6'];

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_3단원_기본1_Q02': (rng) => {
      const containers = randInt(rng, 2, 5);
      const per = randInt(rng, 2, 5);
      const total = containers * per;
      const obj = { name: '구슬', unit: '개' };
      const tray = '바구니';
      const svg = pt.renderImg('IMG_078', {
        total, containers,
        tokenColor: pick(rng, COLORS),
        trayColor: pick(rng, ['#D97706', '#0D9488', '#4F46E5', '#DB2777']),
      });
      const mc = makeMC(rng, `${per}${obj.unit}`, [
        `${per + 1}${obj.unit}`, `${Math.max(1, per - 1)}${obj.unit}`,
        `${per + 2}${obj.unit}`, `${containers}${obj.unit}`, `${per + 3}${obj.unit}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${obj.name} ${total}${obj.unit}를 ${tray} ${containers}개에 똑같이 나누어 담으려고 합니다. ${tray} 한 개에 ${josa(obj.name, '을/를')} 몇 ${obj.unit}씩 담으면 될까요?`,
        solution: `${total} ÷ ${containers} = ${per}이므로 한 ${tray}에 ${per}${obj.unit}씩 담습니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본1_Q07': (rng) => {
      const groups = randInt(rng, 3, 6);
      const perGroup = randInt(rng, 2, 4);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_079', {
        groups, perGroup, cols: groups <= 4 ? 2 : 3,
        shape: pick(rng, ['diamond', 'hexagon', 'circle', 'square']),
        color: pick(rng, COLORS),
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 나눗셈식 ${total} ÷ ${perGroup} = □에서 □ 안에 알맞은 수를 구하세요.`,
        answer: ensureShort(groups),
        solution: `전체 ${total}개를 ${perGroup}개씩 묶으면 ${groups}묶음이므로 ${total} ÷ ${perGroup} = ${groups}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본1_Q08': (rng) => {
      const per = randInt(rng, 4, 9);
      const bags = randInt(rng, 3, 8);
      const total = per * bags;
      const obj = { name: '피자 조각', unit: '조각' };
      const tray = '접시';
      const svg = pt.renderImg('IMG_080', { count: Math.min(12, per), color: pick(rng, COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `${josa(obj.name, '이/가')} ${total}${obj.unit} 있습니다. 한 ${tray}에 ${per}${obj.unit}씩 담으려면 ${josa(tray, '은/는')} 몇 개가 필요한가요? (숫자만 쓰세요)`,
        answer: ensureShort(bags),
        solution: `${total} ÷ ${per} = ${bags}이므로 ${tray} ${bags}개가 필요합니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본1_Q19': (rng) => {
      // Pick divisor d in [4..9] and a 2-digit multiple of d with distinct digits
      const d = randInt(rng, 4, 9);
      const q = randInt(rng, 3, 9);
      const prod = d * q;
      const tens = Math.floor(prod / 10);
      const ones = prod % 10;
      const others = distinctInts(rng, 3, 1, 9, [tens, ones]);
      const cards = shuffle(rng, [tens, ones, ...others]);
      const svg = pt.renderImg('IMG_081', {
        cards,
        fills: ['#93C5FD', '#FCA5A5', '#FDE047', '#A7F3D0', '#DDD6FE'],
      });
      // Find largest valid 2-digit multiple of d from cards
      let best = -1;
      for (let i = 0; i < cards.length; i++) {
        for (let j = 0; j < cards.length; j++) {
          if (i === j) continue;
          const num = cards[i] * 10 + cards[j];
          if (num % d === 0 && num / d <= 9 && num / d > best) {
            best = num / d;
          }
        }
      }
      const mc = makeMC(rng, String(best), [best - 1, best + 1, best - 2, best + 2, d]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `주어진 숫자 카드 중 2장을 골라 나누는 수가 ${d}이고 몫이 한 자리 수인 나눗셈식을 만들려고 합니다. 만들 수 있는 가장 큰 몫은 얼마인가요?`,
        solution: `카드 2장으로 만들 수 있는 ${d}의 배수 중 가장 큰 수는 ${best * d}이므로 ${best * d} ÷ ${d} = ${best}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본2_Q02': (rng) => {
      const groups = randInt(rng, 2, 5);
      const per = randInt(rng, 2, 5);
      const total = groups * per;
      const svg = pt.renderImg('IMG_082', { total, groups, color: pick(rng, COLORS) });
      const correct = `${total} ÷ ${groups} = ${per}`;
      const mc = makeMC(rng, correct, [
        `${total} ÷ ${per} = ${groups}`,
        `${total} ÷ ${total} = 1`,
        `${total} ÷ 1 = ${total}`,
        `${total} ÷ ${groups + 1} = ${per}`,
        `${total + groups} ÷ ${groups} = ${per + 1}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림과 같이 똑같이 나누었을 때 알맞은 나눗셈식을 고르세요.',
        solution: `전체 ${total}개를 ${groups}묶음으로 똑같이 나누면 한 묶음에 ${per}개씩이므로 ${correct}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본2_Q04': (rng) => {
      const rows = randInt(rng, 3, 5);
      const cols = randInt(rng, 4, 7);
      const total = rows * cols;
      const people = rows;
      const ans = cols;
      const obj = pick(rng, OBJECTS);
      const svg = pt.renderImg('IMG_083', { rows, cols, color: pick(rng, COLORS) });
      const mc = makeMC(rng, `${ans}${obj.unit}`, [
        `${ans - 1}${obj.unit}`, `${ans + 1}${obj.unit}`, `${ans - 2}${obj.unit}`, `${ans + 2}${obj.unit}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `그림에 있는 ${obj.name} ${total}${obj.unit}를 ${people}명이 똑같이 나누어 가졌습니다. 한 명이 가진 ${josa(obj.name, '은/는')} 몇 ${obj.unit}인가요?`,
        solution: `${total} ÷ ${people} = ${ans}이므로 한 명이 ${ans}${obj.unit}씩 가집니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본2_Q07': (rng) => {
      const groups = randInt(rng, 3, 5);
      const perGroup = randInt(rng, 3, 6);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_084', { groups, perGroup, subCols: Math.min(3, perGroup), color: pick(rng, COLORS) });
      const mc = makeMC(rng, String(perGroup), [perGroup - 1, perGroup + 1, perGroup + 2, groups, Math.max(1, perGroup - 2)]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `그림을 보고 나눗셈식 ${total} ÷ ${groups} = □에서 □ 안에 알맞은 수를 고르세요.`,
        solution: `${total}개를 ${groups}묶음으로 나누면 한 묶음에 ${perGroup}개씩이므로 ${total} ÷ ${groups} = ${perGroup}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본2_Q10': (rng) => {
      const groups = randInt(rng, 3, 5);
      const perGroup = randInt(rng, 3, 5);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_085', { groups, perGroup, color: pick(rng, COLORS) });
      const correct = `${groups}×${perGroup}=${total}, ${total}÷${groups}=${perGroup}`;
      const mc = makeMC(rng, correct, [
        `${groups}×${perGroup}=${total}, ${total}÷${groups + 1}=${perGroup}`,
        `${groups}×${perGroup + 1}=${total + groups}, ${total}÷${groups}=${perGroup}`,
        `${groups}×${perGroup}=${total - 1}, ${total}÷${groups}=${perGroup}`,
        `${groups + 1}×${perGroup}=${total + perGroup}, ${total}÷${groups}=${perGroup}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림을 보고 알맞은 곱셈식과 나눗셈식의 짝을 고르세요.',
        solution: `${perGroup}개씩 ${groups}묶음은 모두 ${total}개이므로 ${correct}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본2_Q12': (rng) => {
      const groups = randInt(rng, 3, 6);
      const perGroup = randInt(rng, 2, 5);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_086', { groups, perGroup, subCols: Math.min(3, perGroup), color: pick(rng, COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 ${groups} × □ = ${total} → ${total} ÷ ${groups} = □에서 □ 안에 공통으로 들어갈 수를 구하세요.`,
        answer: ensureShort(perGroup),
        solution: `${groups} × ${perGroup} = ${total}이므로 ${total} ÷ ${groups} = ${perGroup}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본3_Q02': (rng) => {
      const groups = randInt(rng, 3, 6);
      const perGroup = randInt(rng, 4, 7);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_087', { groups, perGroup, color: pick(rng, COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 ${total} ÷ ${groups} = □에서 □ 안에 알맞은 수를 구하세요.`,
        answer: ensureShort(perGroup),
        solution: `${total}개를 ${groups}묶음으로 나누면 한 묶음에 ${perGroup}개씩이므로 ${total} ÷ ${groups} = ${perGroup}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본3_Q07': (rng) => {
      const groups = randInt(rng, 3, 6);
      const perGroup = randInt(rng, 2, 4);
      const total = groups * perGroup;
      const obj = pick(rng, OBJECTS);
      const svg = pt.renderImg('IMG_088', { groups, perGroup, cols: groups <= 4 ? 2 : 3, color: pick(rng, COLORS) });
      const mc = makeMC(rng, `${groups}묶음`, [
        `${groups + 1}묶음`, `${Math.max(1, groups - 1)}묶음`, `${groups + 2}묶음`, `${perGroup}묶음`, `${groups + 3}묶음`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${obj.name} ${total}${obj.unit}를 ${perGroup}${obj.unit}씩 묶으면 모두 몇 묶음이 되나요?`,
        solution: `${total} ÷ ${perGroup} = ${groups}이므로 ${groups}묶음이 됩니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본3_Q10': (rng) => {
      const jumpSize = randInt(rng, 3, 6);
      const jumps = randInt(rng, 4, 7);
      const maxVal = jumpSize * jumps;
      const svg = pt.renderImg('IMG_089', { min: 0, max: maxVal, majorStep: jumpSize, jumpSize, jumps });
      const correct = `${jumpSize}×${jumps}=${maxVal}, ${maxVal}÷${jumpSize}=${jumps}`;
      const mc = makeMC(rng, correct, [
        `${jumpSize}×${jumps + 1}=${maxVal + jumpSize}, ${maxVal}÷${jumpSize}=${jumps}`,
        `${jumpSize}×${jumps}=${maxVal}, ${maxVal}÷${jumpSize}=${jumps + 1}`,
        `${jumpSize + 1}×${jumps}=${maxVal + jumps}, ${maxVal}÷${jumpSize}=${jumps}`,
        `${jumpSize}×${jumps}=${maxVal}, ${maxVal}÷${jumpSize + 1}=${jumps}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '수직선을 보고 알맞은 곱셈식과 나눗셈식의 짝을 고르세요.',
        solution: `${jumpSize}씩 ${jumps}번 뛰면 ${maxVal}이므로 ${correct}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본3_Q13': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const d = randInt(rng, 4, 9);
      const q = randInt(rng, 3, 9);
      const total = d * q;
      const svg = pt.renderImg('IMG_090', {
        s1: n1, lines1: [`${total}÷${d}의 몫을 곱셈식으로`, '어떻게 구할 수 있을까?'],
        s2: n2, lines2: [`곱셈식 ${d}×□=${total}이므로`, `나눗셈 ${total}÷${d}의 몫은 □야.`],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '두 사람의 대화를 읽고 □ 안에 공통으로 들어갈 수를 구하세요.',
        answer: ensureShort(q),
        solution: `${d} × ${q} = ${total}이므로 ${total} ÷ ${d} = ${q}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본3_Q18': (rng) => {
      // 4 cards where 2 are dividends and 2 are divisors
      const d1 = randInt(rng, 3, 5);
      const d2 = d1 + randInt(rng, 1, 3);
      const q1 = randInt(rng, 7, 9);
      const q2 = randInt(rng, 4, 6);
      const n1 = d1 * q1;
      const n2 = d2 * q2;
      const cards = shuffle(rng, [n1, d1, n2, d2]);
      const svg = pt.renderImg('IMG_091', {
        cards,
        fills: ['#E0E7FF', '#FED7AA', '#CCFBF1', '#FCE7F3'],
        strokes: ['#4F46E5', '#EA580C', '#0D9488', '#DB2777'],
      });
      // Compute exact max integer quotient <= 9 (or any integer quotient)
      let best = 0;
      for (const a of cards) {
        for (const b of cards) {
          if (a !== b && b > 0 && a % b === 0) {
            best = Math.max(best, a / b);
          }
        }
      }
      const mc = makeMC(rng, String(best), [best - 1, best + 1, best - 2, best + 2, Math.max(1, best - 3)]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '주어진 4장의 수 카드 중 2장을 골라 나누어떨어지는 나눗셈식을 만들 때, 만들 수 있는 가장 큰 몫은 얼마인가요?',
        solution: `카드 중 나누어떨어지는 식에서 가장 큰 몫은 ${best}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본4_Q01': (rng) => {
      const plates = randInt(rng, 2, 5);
      const per = randInt(rng, 2, 4);
      const total = plates * per;
      const svg = pt.renderImg('IMG_092', { total, plates, color: pick(rng, COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `구슬 ${total}개를 접시 ${plates}개에 똑같이 나누어 담으면 한 접시에 몇 개씩 담을 수 있나요? (숫자만 쓰세요)`,
        answer: ensureShort(per),
        solution: `${total} ÷ ${plates} = ${per}이므로 한 접시에 ${per}개씩 담을 수 있습니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본4_Q05': (rng) => {
      const rows = randInt(rng, 3, 5);
      const cols = randInt(rng, 3, 6);
      const total = rows * cols;
      const svg = pt.renderImg('IMG_093', { rows, cols, color: pick(rng, COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 나눗셈식 ${total} ÷ ${cols} = □에서 □ 안에 알맞은 수를 구하세요.`,
        answer: ensureShort(rows),
        solution: `${cols}개씩 ${rows}줄이므로 ${cols} × ${rows} = ${total}, 따라서 ${total} ÷ ${cols} = ${rows}입니다.`,
        svg,
      };
    },
    '3-1_수학_3단원_기본4_Q06': (rng) => {
      const groups = randInt(rng, 3, 5);
      const perGroup = randInt(rng, 3, 6);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_094', { groups, perGroup, cols: Math.min(3, perGroup), color: pick(rng, COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 ${groups} × □ = ${total} → ${total} ÷ ${groups} = □에서 □ 안에 공통으로 들어갈 수를 구하세요.`,
        answer: ensureShort(perGroup),
        solution: `${groups} × ${perGroup} = ${total}이므로 ${total} ÷ ${groups} = ${perGroup}입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    const name = pick(rng, NAMES);
    const obj = pick(rng, OBJECTS);
    const tray = pick(rng, CONTAINERS);
    const d = randInt(rng, 2, 9);
    const q = randInt(rng, 2, 9);
    const total = d * q;

    if (topic.includes('똑같이 나누기(1)')) {
      const stem = `${obj.name} ${total}${obj.unit}를 ${d}명이 똑같이 나누어 가지면 한 명이 몇 ${obj.unit}씩 가지게 되나요?`;
      const sol = `${total} ÷ ${d} = ${q}이므로 한 명이 ${q}${obj.unit}씩 가집니다.`;
      if (isMC) {
        const mc = makeMC(rng, `${q}${obj.unit}`, [`${q + 1}${obj.unit}`, `${Math.max(1, q - 1)}${obj.unit}`, `${q + 2}${obj.unit}`, `${d}${obj.unit}`, `${q + 3}${obj.unit}`]);
        return { id, unit, difficulty: diff, ...mc, question: stem, solution: `${sol} 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${stem} (숫자만 쓰세요)`, answer: ensureShort(q), solution: sol };
    }

    if (topic.includes('똑같이 나누기(2)')) {
      const stem = `${obj.name} ${total}${obj.unit}를 한 ${tray}에 ${d}${obj.unit}씩 담으려면 ${josa(tray, '은/는')} 모두 몇 개 필요한가요?`;
      const sol = `${total} ÷ ${d} = ${q}이므로 ${tray} ${q}개가 필요합니다.`;
      if (isMC) {
        const mc = makeMC(rng, `${q}개`, [`${q + 1}개`, `${Math.max(1, q - 1)}개`, `${q + 2}개`, `${d}개`, `${q + 3}개`]);
        return { id, unit, difficulty: diff, ...mc, question: stem, solution: `${sol} 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${stem} (숫자만 쓰세요)`, answer: ensureShort(q), solution: sol };
    }

    if (topic.includes('곱셈과 나눗셈의 관계')) {
      const a = randInt(rng, 3, 9), b = randInt(rng, 2, 9);
      if (a === b) {
        const b2 = b === 9 ? 8 : b + 1;
        const p = a * b2;
        const mc = makeMC(rng, `${p} ÷ ${a} = ${b2}`, [
          `${p} ÷ ${a + 1} = ${b2}`, `${p} ÷ ${a} = ${b2 + 1}`, `${p - a} ÷ ${a} = ${b2}`, `${a} ÷ ${b2} = ${p}`,
        ]);
        return {
          id, unit, difficulty: diff, ...mc,
          question: `곱셈식 ${a} × ${b2} = ${p}에서 만들 수 있는 나눗셈식을 고르세요.`,
          solution: `${a} × ${b2} = ${p}에서 나눗셈식 ${p} ÷ ${a} = ${b2}와 ${p} ÷ ${b2} = ${a}를 만들 수 있습니다. 정답은 ${mc.answer}입니다.`,
        };
      }
      const p = a * b;
      const mc = makeMC(rng, `${p} ÷ ${a} = ${b}`, [
        `${p} ÷ ${a + 1} = ${b}`, `${p} ÷ ${a} = ${b + 1}`, `${p + a} ÷ ${a} = ${b}`, `${a} ÷ ${b} = ${p}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `곱셈식 ${a} × ${b} = ${p}에서 만들 수 있는 나눗셈식을 고르세요.`,
        solution: `${a} × ${b} = ${p}이므로 ${p} ÷ ${a} = ${b}입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('곱셈식으로 구하기')) {
      const stem = `나눗셈 ${total} ÷ ${d}의 몫을 구하기 위해 이용하는 곱셈식 ${d} × □ = ${total}에서 □ 안에 알맞은 수를 구하세요.`;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: stem,
        answer: ensureShort(q),
        solution: `${d} × ${q} = ${total}이므로 ${total} ÷ ${d} = ${q}입니다.`,
      };
    }

    if (topic.includes('상황에 맞는 나눗셈')) {
      const edible = pick(rng, [
        { name: '사과', unit: '개' },
        { name: '귤', unit: '개' },
        { name: '사탕', unit: '개' },
        { name: '쿠키', unit: '개' },
        { name: '초콜릿', unit: '개' },
      ]);
      const extra = randInt(rng, 2, 6);
      const init = total + extra;
      const stem = `${josa(name, '은/는')} ${edible.name} ${init}${edible.unit} 중 ${extra}${josa(edible.unit, '을/를')} 먹고 남은 것을 ${d}명에게 똑같이 나누어 주었습니다. 한 명에게 몇 ${edible.unit}씩 나누어 주었나요?`;
      obj.name = edible.name; obj.unit = edible.unit;
      const sol = `남은 ${josa(obj.name, '은/는')} ${init} - ${extra} = ${total}(${obj.unit})이고, ${total} ÷ ${d} = ${q}(${obj.unit})입니다.`;
      if (isMC) {
        const mc = makeMC(rng, `${q}${obj.unit}`, [`${q + 1}${obj.unit}`, `${Math.max(1, q - 1)}${obj.unit}`, `${q + 2}${obj.unit}`, `${d}${obj.unit}`]);
        return { id, unit, difficulty: diff, ...mc, question: stem, solution: `${sol} 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${stem} (숫자만 쓰세요)`, answer: ensureShort(q), solution: sol };
    }

    // Default: 나눗셈의 몫을 곱셈구구로 구하기
    const mode = qNum % 3;
    if (mode === 0) {
      const stem = `${total} ÷ ${d}의 몫은 얼마인가요?`;
      if (isMC) {
        const mc = makeMC(rng, String(q), [q + 1, Math.max(1, q - 1), q + 2, d, q + 3]);
        return { id, unit, difficulty: diff, ...mc, question: stem, solution: `${d} × ${q} = ${total}이므로 ${total} ÷ ${d} = ${q}입니다. 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: stem, answer: ensureShort(q), solution: `${d} × ${q} = ${total}이므로 몫은 ${q}입니다.` };
    } else if (mode === 1) {
      const d2 = randInt(rng, 2, 9), q2 = randInt(rng, 2, 9);
      const cmp = q > q2 ? '>' : q < q2 ? '<' : '=';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `몫의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${total} ÷ ${d} ○ ${d2 * q2} ÷ ${d2}`,
        answer: ensureShort(cmp),
        solution: `${total} ÷ ${d} = ${q}, ${d2 * q2} ÷ ${d2} = ${q2}이므로 ${q} ${cmp} ${q2}입니다.`,
      };
    } else {
      const stem = `□ ÷ ${d} = ${q}일 때, □ 안에 알맞은 수를 구하세요.`;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: stem,
        answer: ensureShort(total),
        solution: `□ = ${d} × ${q} = ${total}입니다.`,
      };
    }
  };
}

function buildUnit3(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit3 };

  };

  __mods["src/unit4_multiply.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, OBJECTS, CONTAINERS, ensureShort,
} = require('./core.js');

// Generate (2-digit) x (1-digit) by carry type:
// 'tens': (몇십)×(몇)
// 'none': no carry
// 'tens_only': tens carry only
// 'ones_only': ones carry only
// 'both': both carries
function genMulPair(rng, mode) {
  for (let t = 0; t < 200; t++) {
    const a1 = randInt(rng, 1, 9);
    const a0 = mode === 'tens' ? 0 : randInt(rng, 1, 9);
    const b = randInt(rng, 2, 9);
    const c1 = a0 * b >= 10 ? 1 : 0;
    const c2 = (a1 * b + Math.floor((a0 * b) / 10)) >= 10 ? 1 : 0;
    const A = a1 * 10 + a0;
    if (mode === 'tens' && a0 === 0 && a1 * b >= 2) return [A, b];
    if (mode === 'none' && c1 === 0 && c2 === 0) return [A, b];
    if (mode === 'tens_only' && c1 === 0 && c2 === 1) return [A, b];
    if (mode === 'ones_only' && c1 === 1 && c2 === 0) return [A, b];
    if (mode === 'both' && c1 === 1 && c2 === 1) return [A, b];
  }
  const fb = { tens: [30, 4], none: [23, 3], tens_only: [42, 3], ones_only: [18, 4], both: [47, 6] };
  return fb[mode] || [24, 3];
}

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_4단원_기본1_Q01': (rng) => {
      const tens = randInt(rng, 2, 4);
      const groups = randInt(rng, 2, 4);
      const ans = tens * 10 * groups;
      const svg = pt.renderImg('IMG_095', { groups, tens, ones: 0 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${tens * 10} × ${groups} = □에서 □ 안에 알맞은 수를 구하세요.`,
        answer: ensureShort(ans),
        solution: `십 모형이 ${tens}개씩 ${groups}묶음이므로 모두 ${tens * groups}개, 즉 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본1_Q04': (rng) => {
      const tens = randInt(rng, 2, 4);
      const ones = randInt(rng, 1, 3);
      const groups = randInt(rng, 2, 3);
      const base = tens * 10 + ones;
      const ans = base * groups;
      const svg = pt.renderImg('IMG_096', { groups, tens, ones });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${base} × ${groups}의 계산 결과를 구하세요.`,
        answer: ensureShort(ans),
        solution: `십 모형은 ${tens}×${groups}=${tens * groups}개(${tens * groups * 10}), 일 모형은 ${ones}×${groups}=${ones * groups}개이므로 ${base} × ${groups} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본1_Q05': (rng) => {
      const jumpSize = randInt(rng, 11, 14);
      const jumps = randInt(rng, 2, 4);
      const total = jumpSize * jumps;
      const maxVal = Math.ceil(total / 10) * 10;
      const svg = pt.renderImg('IMG_097', { min: 0, max: maxVal, majorStep: 10, jumpSize, jumps });
      const correct = `${jumpSize} × ${jumps} = ${total}`;
      const mc = makeMC(rng, correct, [
        `${jumpSize} × ${jumps + 1} = ${jumpSize * (jumps + 1)}`,
        `${jumpSize + 1} × ${jumps} = ${(jumpSize + 1) * jumps}`,
        `${jumpSize - 1} × ${jumps} = ${(jumpSize - 1) * jumps}`,
        `${jumpSize} + ${jumps} = ${jumpSize + jumps}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '수직선을 보고 알맞은 곱셈식을 고르세요.',
        solution: `0부터 ${jumpSize}씩 ${jumps}번 뛰면 ${total}이므로 ${correct}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본1_Q20': (rng) => {
      const cards = distinctInts(rng, 3, 2, 9);
      const sorted = cards.slice().sort((a, b) => b - a); // d0 > d1 > d2
      // Max product of (AB) x C: either (d1*10 + d2) * d0 or (d0*10 + d2) * d1
      const p1 = (sorted[1] * 10 + sorted[2]) * sorted[0];
      const p2 = (sorted[0] * 10 + sorted[2]) * sorted[1];
      const ans = Math.max(p1, p2);
      const expr = p1 >= p2 ? `${sorted[1]}${sorted[2]} × ${sorted[0]}` : `${sorted[0]}${sorted[2]} × ${sorted[1]}`;
      const svg = pt.renderImg('IMG_098', { cards, strokes: ['#F97316', '#8B5CF6', '#0D9488'] });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '세 장의 숫자 카드를 한 번씩만 사용하여 만들 수 있는 (몇십몇) × (몇) 중 가장 큰 곱은 얼마인가요?',
        answer: ensureShort(ans),
        solution: `가장 큰 곱이 되는 식은 ${expr} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본2_Q04': (rng) => {
      const tens = randInt(rng, 2, 3);
      const ones = randInt(rng, 1, 2);
      const groups = randInt(rng, 2, 4);
      const base = tens * 10 + ones;
      const ans = base * groups;
      const svg = pt.renderImg('IMG_100', { groups, cols: 2, tens, ones });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${base} × ${groups}의 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `${base} × ${groups} = ${tens * 10 * groups} + ${ones * groups} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본2_Q06': (rng) => {
      const groups = randInt(rng, 3, 5);
      const perGroup = randInt(rng, 10, 14);
      const total = groups * perGroup;
      const svg = pt.renderImg('IMG_101', { groups, perGroup, subCols: 5 });
      const correct = `${perGroup} × ${groups} = ${total}`;
      const mc = makeMC(rng, correct, [
        `${perGroup} + ${groups} = ${perGroup + groups}`,
        `${perGroup} × ${groups + 1} = ${perGroup * (groups + 1)}`,
        `${perGroup - 1} × ${groups} = ${(perGroup - 1) * groups}`,
        `${perGroup} × ${groups - 1} = ${perGroup * (groups - 1)}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에 알맞은 곱셈식을 고르세요.',
        solution: `${perGroup}개씩 ${groups}묶음이므로 ${correct}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본2_Q09': (rng) => {
      const side = randInt(rng, 21, 42);
      const ans = side * 4;
      const svg = pt.renderImg('IMG_102', {
        side, unit: 'cm',
        fill: pick(rng, ['#BAE6FD', '#BBF7D0', '#FDE68A', '#DDD6FE']),
        stroke: '#1E3A8A',
      });
      const mc = makeMC(rng, `${ans} cm`, [
        `${side * 2} cm`, `${side * 3} cm`, `${ans + 4} cm`, `${ans - 4} cm`, `${ans + 10} cm`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `한 변의 길이가 ${side} cm인 정사각형의 네 변의 길이의 합은 몇 cm인가요?`,
        solution: `정사각형의 네 변의 길이는 모두 같으므로 ${side} × 4 = ${ans} (cm)입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본3_Q01': (rng) => {
      const tens = randInt(rng, 2, 4);
      const groups = randInt(rng, 2, 4);
      const base = tens * 10;
      const ans = base * groups;
      const svg = pt.renderImg('IMG_103', { groups, tens, ones: 0 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${base} × ${groups}의 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `${base}이 ${groups}묶음이므로 ${base} × ${groups} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본3_Q12': (rng) => {
      // Two equal products, one different
      const pairs = [
        [['18 × 4', 72], ['24 × 3', 72], ['16 × 5', 80]],
        [['12 × 6', 72], ['18 × 4', 72], ['14 × 6', 84]],
        [['15 × 4', 60], ['12 × 5', 60], ['16 × 4', 64]],
        [['16 × 3', 48], ['12 × 4', 48], ['14 × 4', 56]],
        [['15 × 6', 90], ['18 × 5', 90], ['14 × 7', 98]],
      ];
      const chosen = shuffle(rng, pick(rng, pairs));
      const exprs = chosen.map(c => c[0]);
      const vals = chosen.map(c => c[1]);
      // Find the unique value
      const diffIdx = vals.findIndex((v, i) => vals.filter(x => x === v).length === 1);
      const labels = ['㉠', '㉡', '㉢'];
      const svg = pt.renderImg('IMG_104', { exprs });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `왼쪽부터 차례로 ㉠, ㉡, ㉢이라 할 때, 계산 결과가 나머지와 다른 식의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)`,
        answer: ensureShort(labels[diffIdx]),
        solution: `㉠ ${exprs[0]} = ${vals[0]}, ㉡ ${exprs[1]} = ${vals[1]}, ㉢ ${exprs[2]} = ${vals[2]}이므로 나머지와 다른 식은 ${labels[diffIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본3_Q15': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const [a1, b1] = genMulPair(rng, 'both');
      let [a2, b2] = genMulPair(rng, 'both');
      while (a1 * b1 === a2 * b2) [a2, b2] = genMulPair(rng, 'both');
      const v1 = a1 * b1, v2 = a2 * b2;
      const askSmaller = randInt(rng, 0, 1) === 0;
      const winner = askSmaller ? (v1 < v2 ? n1 : n2) : (v1 > v2 ? n1 : n2);
      const svg = pt.renderImg('IMG_105', {
        items: [
          { name: n1, expr: `${a1} × ${b1}` },
          { name: n2, expr: `${a2} × ${b2}` },
        ],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `계산 결과가 더 ${askSmaller ? '작은' : '큰'} 곱셈식을 들고 있는 친구의 이름을 쓰세요.`,
        answer: ensureShort(winner),
        solution: `${n1}: ${a1} × ${b1} = ${v1}, ${n2}: ${a2} × ${b2} = ${v2}이므로 더 ${askSmaller ? '작은' : '큰'} 식을 든 친구는 ${winner}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본4_Q13': (rng) => {
      const [a, b] = genMulPair(rng, 'ones_only');
      const ans = a * b;
      const svg = pt.renderImg('IMG_106', { input: String(a), op: `×${b}`, output: '' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림을 보고 빈칸에 알맞은 수를 구하세요.',
        answer: ensureShort(ans),
        solution: `${a} × ${b} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본5_Q01': (rng) => {
      const groups = randInt(rng, 2, 4);
      const bundlesPerGroup = randInt(rng, 2, 4);
      const base = bundlesPerGroup * 10;
      const ans = base * groups;
      const svg = pt.renderImg('IMG_107', {
        groups, bundlesPerGroup, label: '10',
        barColor: pick(rng, ['#2563EB', '#0D9488', '#D97706', '#7C3AED']),
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 ${base} × ${groups}의 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `10개씩 ${bundlesPerGroup}묶음(${base})이 ${groups}모둠 있으므로 ${base} × ${groups} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본5_Q03': (rng) => {
      const tens = randInt(rng, 2, 3);
      const ones = randInt(rng, 1, 3);
      const groups = randInt(rng, 2, 3);
      const base = tens * 10 + ones;
      const ans = base * groups;
      const svg = pt.renderImg('IMG_108', { groups, tens, ones });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 ${base} × ${groups}의 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `십 모형 ${tens * groups}개(${tens * groups * 10})와 일 모형 ${ones * groups}개를 더하면 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본5_Q08': (rng) => {
      const [a, b] = genMulPair(rng, 'ones_only');
      const ans = a * b;
      const svg = pt.renderImg('IMG_109', { input: String(a), op: `×${b}`, output: '' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림을 보고 빈 곳에 알맞은 수를 구하세요.',
        answer: ensureShort(ans),
        solution: `${a} × ${b} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_4단원_기본5_Q10': (rng) => {
      const digs = distinctInts(rng, 4, 2, 9);
      const mul = randInt(rng, 3, 8);
      const sorted = digs.slice().sort((a, b) => b - a);
      const maxTwo = sorted[0] * 10 + sorted[1];
      const ans = maxTwo * mul;
      const svgs = [
        pt.renderImg('IMG_110', { value: digs[0], borderColor: '#2563EB' }),
        pt.renderImg('IMG_111', { value: digs[1], borderColor: '#2563EB' }),
        pt.renderImg('IMG_112', { value: digs[2], borderColor: '#2563EB' }),
        pt.renderImg('IMG_113', { value: digs[3], borderColor: '#2563EB' }),
      ];
      const svg = pt.combineSvgs(svgs, null, 10);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `주어진 4장의 숫자 카드 중 2장을 한 번씩 사용하여 만들 수 있는 가장 큰 두 자리 수에 ${mul}을 곱한 값은 얼마인가요?`,
        answer: ensureShort(ans),
        solution: `가장 큰 두 자리 수는 ${maxTwo}이므로 ${maxTwo} × ${mul} = ${ans}입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    const name = pick(rng, NAMES);
    const obj = pick(rng, OBJECTS);
    const tray = pick(rng, CONTAINERS);

    let mode = 'both';
    if (topic.includes('(몇십)×(몇)')) mode = 'tens';
    else if (topic.includes('올림이 없는')) mode = 'none';
    else if (topic.includes('십의 자리에서 올림')) mode = 'tens_only';
    else if (topic.includes('일의 자리에서 올림')) mode = 'ones_only';
    else mode = 'both';

    const [a, b] = genMulPair(rng, mode);
    const ans = a * b;
    const style = qNum % 4;

    if (style === 0) {
      const q = `${a} × ${b}를 계산한 값은 얼마인가요?`;
      if (isMC) {
        const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - b, ans + b, ans + 100]);
        return { id, unit, difficulty: diff, ...mc, question: q, solution: `${a} × ${b} = ${ans}이므로 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: q, answer: ensureShort(ans), solution: `${a} × ${b} = ${ans}입니다.` };
    } else if (style === 1) {
      const q = `한 ${tray}에 ${josa(obj.name, '이/가')} ${a}${obj.unit}씩 들어 있습니다. ${tray} ${b}개에 들어 있는 ${josa(obj.name, '은/는')} 모두 몇 ${obj.unit}인가요?`;
      const sol = `${a} × ${b} = ${ans}(${obj.unit})입니다.`;
      if (isMC) {
        const mc = makeMC(rng, `${ans}${obj.unit}`, [`${ans - 10}${obj.unit}`, `${ans + 10}${obj.unit}`, `${ans + a}${obj.unit}`, `${Math.max(1, ans - a)}${obj.unit}`]);
        return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${q} (숫자만 쓰세요)`, answer: ensureShort(ans), solution: sol };
    } else if (style === 2) {
      let [a2, b2] = genMulPair(rng, mode);
      for (let g = 0; g < 10 && a2 === a && b2 === b; g++) {
        [a2, b2] = genMulPair(rng, mode);
      }
      const v1 = a * b, v2 = a2 * b2;
      const cmp = v1 > v2 ? '>' : v1 < v2 ? '<' : '=';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `두 식의 계산 결과를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${a} × ${b} ○ ${a2} × ${b2}`,
        answer: ensureShort(cmp),
        solution: `${a} × ${b} = ${v1}, ${a2} × ${b2} = ${v2}이므로 ${v1} ${cmp} ${v2}입니다.`,
      };
    } else {
      const extra = randInt(rng, 5, 25);
      const total = ans + extra;
      const q = `${josa(name, '은/는')} 하루에 ${obj.name} ${a}${obj.unit}씩 ${b}일 동안 모았고, 친구에게 ${extra}${obj.unit}를 더 받았습니다. ${josa(name, '이/가')} 가진 ${josa(obj.name, '은/는')} 모두 몇 ${obj.unit}인가요?`;
      const sol = `${a} × ${b} = ${ans}이고, ${ans} + ${extra} = ${total}(${obj.unit})입니다.`;
      if (isMC) {
        const mc = makeMC(rng, `${total}${obj.unit}`, [`${ans}${obj.unit}`, `${total + 10}${obj.unit}`, `${total - 10}${obj.unit}`, `${total + 1}${obj.unit}`]);
        return { id, unit, difficulty: diff, ...mc, question: q, solution: `${sol} 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${q} (숫자만 쓰세요)`, answer: ensureShort(total), solution: sol };
    }
  };
}

function buildUnit4(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit4, genMulPair };

  };

  __mods["src/unit5_length_time.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, ensureShort,
} = require('./core.js');

function fmtTime(h, m, s) {
  return `${h}시 ${m}분 ${s}초`;
}

function fmtDur(h, m, s) {
  const parts = [];
  if (h > 0) parts.push(`${h}시간`);
  if (m > 0 || (h > 0 && s > 0)) parts.push(`${m}분`);
  if (s > 0 || parts.length === 0) parts.push(`${s}초`);
  return parts.join(' ');
}

function toSec(h, m, s) { return h * 3600 + m * 60 + s; }

function fromSec(total) {
  let t = ((total % 43200) + 43200) % 43200;
  let h = Math.floor(t / 3600);
  if (h === 0) h = 12;
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return { h, m, s };
}

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_5단원_기본1_Q03': (rng) => {
      const km = randInt(rng, 2, 8);
      const tick = randInt(rng, 1, 9);
      const totalM = km * 1000 + tick * 100;
      const svg = pt.renderImg('IMG_115', { start: km, end: km + 1, unit: 'km', divs: 10, arrowTick: tick });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '수직선에서 화살표가 가리키는 길이는 몇 m인가요? (숫자만 쓰세요)',
        answer: ensureShort(totalM),
        solution: `화살표는 ${km} km ${tick * 100} m를 가리키므로 ${totalM} m입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본1_Q08': (rng) => {
      const unitDist = pick(rng, [200, 250, 300, 500]);
      const targetStops = [
        { pos: 0, label: '출발' },
        { pos: 1, label: '공원' },
        { pos: 2, label: '도서관' },
        { pos: 4, label: '역' },
        { pos: 6, label: '광장' },
      ];
      const svg = pt.renderImg('IMG_116', {
        stops: targetStops,
        arcs: [{ from: 0, to: 2, label: `약 ${unitDist * 2} m`, above: false }],
      });
      const askIdx = pick(rng, [3, 4]); // pos 4 or 6
      const distM = targetStops[askIdx].pos * unitDist;
      const distStr = distM >= 1000 ? `${Math.floor(distM / 1000)} km${distM % 1000 ? ` ${distM % 1000} m` : ''}` : `${distM} m`;
      const ans = targetStops[askIdx].label;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 출발 지점에서 약 ${distStr} 떨어진 곳에 있는 장소의 이름을 쓰세요.`,
        answer: ensureShort(ans),
        solution: `한 칸이 약 ${unitDist} m이므로 ${targetStops[askIdx].pos}칸 떨어진 ${ans}까지의 거리가 약 ${distStr}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본1_Q13': (rng) => {
      const h = randInt(rng, 1, 10), m = randInt(rng, 10, 50), s = randInt(rng, 5, 25);
      const addS = randInt(rng, 10, 30);
      const svg = pt.renderImg('IMG_117', { left: { h, m, s }, right: null, deltaLabel: `${addS}초 후` });
      const ansS = s + addS;
      const mc = makeMC(rng, fmtTime(h, m, ansS), [
        fmtTime(h, m, Math.min(59, ansS + 5)),
        fmtTime(h, m, Math.max(1, ansS - 5)),
        fmtTime(h, m + 1, ansS),
        fmtTime(h, m, Math.min(59, ansS + 10)),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `그림을 보고 ${fmtTime(h, m, s)}에서 ${addS}초 후의 시각을 고르세요.`,
        solution: `${s}초 + ${addS}초 = ${ansS}초이므로 ${fmtTime(h, m, ansS)}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본1_Q20': (rng) => {
      const name = pick(rng, NAMES);
      const h = randInt(rng, 2, 9), m1 = randInt(rng, 5, 25), s1 = randInt(rng, 5, 25);
      const dm = randInt(rng, 10, 25), ds = randInt(rng, 10, 30);
      const m2 = m1 + dm, s2 = s1 + ds;
      const svg = pt.combineSvgs([
        pt.renderImg('IMG_118', { h, m: m1, s: s1, theme: 'blue' }),
        pt.renderImg('IMG_119', { h, m: m2, s: s2, theme: 'blue' }),
      ], ['시작한 시각', '끝낸 시각']);
      const ansStr = `${dm}분 ${ds}초`;
      const mc = makeMC(rng, ansStr, [
        `${dm - 1}분 ${ds}초`, `${dm + 1}분 ${ds}초`, `${dm}분 ${ds + 5}초`, `${dm}분 ${Math.max(1, ds - 5)}초`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${josa(name, '이/가')} 피아노를 연주한 시간은 몇 분 몇 초인가요?`,
        solution: `${fmtTime(h, m2, s2)} - ${fmtTime(h, m1, s1)} = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본2_Q01': (rng) => {
      const cm = randInt(rng, 2, 8), mm = randInt(rng, 1, 9);
      const totalMm = cm * 10 + mm;
      const svg = pt.renderImg('IMG_120', { start: cm, end: cm + 1, unit: 'cm', divs: 10, arrowTick: mm });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '수직선에서 화살표가 가리키는 길이는 몇 mm인가요? (숫자만 쓰세요)',
        answer: ensureShort(totalMm),
        solution: `${cm} cm ${mm} mm = ${totalMm} mm입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본2_Q08': (rng) => {
      const unitKm = randInt(rng, 1, 3);
      const svg = pt.renderImg('IMG_121', {
        stops: [{ pos: 0, label: '집' }, { pos: 1, label: '시장' }, { pos: 2, label: '도서관' }, { pos: 3, label: '박물관' }],
        arcs: [{ from: 1, to: 2, label: `약 ${unitKm} km`, above: false }],
      });
      const ans = unitKm * 3;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림을 보고 집에서 박물관까지의 거리는 약 몇 km인지 구하세요. (숫자만 쓰세요)',
        answer: ensureShort(ans),
        solution: `한 구간이 약 ${unitKm} km이고 집에서 박물관까지는 3구간이므로 약 ${ans} km입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본2_Q16': (rng) => {
      const h = randInt(rng, 3, 10), m = randInt(rng, 20, 50), s = randInt(rng, 25, 55);
      const dm = randInt(rng, 5, 15), ds = randInt(rng, 5, 20);
      const svg = pt.renderImg('IMG_122', { h, m, s, theme: 'yellow' });
      const ansStr = fmtTime(h, m - dm, s - ds);
      const mc = makeMC(rng, ansStr, [
        fmtTime(h, m - dm + 1, s - ds),
        fmtTime(h, m - dm - 1, s - ds),
        fmtTime(h, m - dm, s - ds + 5),
        fmtTime(h, m - dm, Math.max(0, s - ds - 5)),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `시계가 나타내는 시각에서 ${dm}분 ${ds}초 전의 시각은 몇 시 몇 분 몇 초인가요?`,
        solution: `${fmtTime(h, m, s)} - ${dm}분 ${ds}초 = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본3_Q01': (rng) => {
      const endMm = randInt(rng, 22, 58);
      if (endMm % 10 === 0) {
        const e2 = endMm + 3;
        const cm = Math.floor(e2 / 10), mm = e2 % 10;
        const svg = pt.renderImg('IMG_123', { rulerMax: 6, startMm: 0, endMm: e2, objectType: 'bar', barColor: '#60A5FA' });
        const mc = makeMC(rng, `${cm} cm ${mm} mm`, [`${cm} cm ${mm - 1} mm`, `${cm} cm ${mm + 1} mm`, `${cm - 1} cm ${mm} mm`, `${cm + 1} cm ${mm} mm`]);
        return { id, unit, difficulty: diff, ...mc, question: '나무 막대의 길이는 몇 cm 몇 mm인가요?', solution: `눈금이 ${cm} cm에서 ${mm}칸 더 갔으므로 ${cm} cm ${mm} mm입니다. 정답은 ${mc.answer}입니다.`, svg };
      }
      const cm = Math.floor(endMm / 10), mm = endMm % 10;
      const svg = pt.renderImg('IMG_123', { rulerMax: 6, startMm: 0, endMm, objectType: 'bar', barColor: pick(rng, ['#60A5FA', '#34D399', '#F59E0B']) });
      const mc = makeMC(rng, `${cm} cm ${mm} mm`, [
        `${cm} cm ${Math.max(1, mm - 1)} mm`, `${cm} cm ${Math.min(9, mm + 1)} mm`,
        `${cm} cm ${Math.min(9, mm + 2)} mm`, `${cm - 1} cm ${mm} mm`, `${cm + 1} cm ${mm} mm`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '나무 막대의 길이는 몇 cm 몇 mm인가요?',
        solution: `0에서 시작하여 ${cm} cm보다 ${mm} mm 더 긴 눈금에 있으므로 ${cm} cm ${mm} mm입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본3_Q03': (rng) => {
      const num = randInt(rng, 2, 9);
      const rightIsCorrect = randInt(rng, 0, 1) === 1;
      const pair = pick(rng, [['cm', 'cM'], ['mm', 'MM'], ['km', 'Km']]);
      const svg = pt.renderImg('IMG_124', {
        leftNum: String(num), leftUnit: rightIsCorrect ? pair[1] : pair[0],
        rightNum: String(num), rightUnit: rightIsCorrect ? pair[0] : pair[1],
      });
      const ans = rightIsCorrect ? '㉡' : '㉠';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '왼쪽을 ㉠, 오른쪽을 ㉡이라 할 때 길이의 단위를 바르게 쓴 기호를 쓰세요. (㉠ 또는 ㉡)',
        answer: ensureShort(ans),
        solution: `길이의 단위는 소문자 ${pair[0]}로 바르게 써야 하므로 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본3_Q08': (rng) => {
      const half = pick(rng, [200, 250, 300, 350, 400]);
      const ans = half * 2;
      const svg = pt.renderImg('IMG_125', {
        stops: [{ pos: 0, label: '공원' }, { pos: 2, label: '도서관' }],
        midTicks: [1],
        arcs: [{ from: 1, to: 2, label: `약 ${half} m`, above: false }],
      });
      const mc = makeMC(rng, `약 ${ans} m`, [
        `약 ${half} m`, `약 ${ans - 100} m`, `약 ${ans + 100} m`, `약 ${ans + 200} m`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '공원에서 도서관까지의 거리는 약 몇 m인가요?',
        solution: `절반 거리가 약 ${half} m이므로 전체 거리는 약 ${half} × 2 = ${ans} m입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본3_Q09': (rng) => {
      const h = randInt(rng, 1, 11), m = randInt(rng, 1, 55), s = randInt(rng, 1, 11) * 5;
      const svg = pt.renderImg('IMG_126', { h, m, s, theme: 'blue' });
      const ansStr = fmtTime(h, m, s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(h, m, (s + 5) % 60), fmtTime(h, m + 1, s),
        fmtTime(h === 12 ? 1 : h + 1, m, s), fmtTime(h, Math.max(0, m - 1), s),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '시계가 나타내는 시각을 바르게 읽은 것을 고르세요.',
        solution: `시계가 나타내는 시각은 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본3_Q19': (rng) => {
      const name = pick(rng, NAMES);
      const h1 = randInt(rng, 1, 7), m1 = randInt(rng, 10, 30), s1 = randInt(rng, 10, 25);
      const dh = 1, dm = randInt(rng, 10, 25), ds = randInt(rng, 10, 30);
      const h2 = h1 + dh, m2 = m1 + dm, s2 = s1 + ds;
      const svg = pt.renderImg('IMG_127', {
        left: { h: h1, m: m1, s: s1 }, right: { h: h2, m: m2, s: s2 }, theme: 'yellow',
      });
      const ansStr = fmtDur(dh, dm, ds);
      const mc = makeMC(rng, ansStr, [
        fmtDur(dh, dm + 5, ds), fmtDur(dh, dm - 5, ds),
        fmtDur(dh, dm, ds + 5), fmtDur(dh + 1, dm, ds),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${josa(name, '이/가')} 숙제를 시작한 시각(왼쪽)과 끝낸 시각(오른쪽)입니다. 숙제를 한 시간은 얼마인가요?`,
        solution: `${fmtTime(h2, m2, s2)} - ${fmtTime(h1, m1, s1)} = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본4_Q01': (rng) => {
      const startMm = 10;
      const lenMm = randInt(rng, 21, 47);
      const endMm = startMm + lenMm;
      const cm = Math.floor(lenMm / 10), mm = lenMm % 10;
      const svg = pt.renderImg('IMG_129', { rulerMax: 6, startMm, endMm, objectType: 'eraser', barColor: '#34D399' });
      const ansStr = mm === 0 ? `${cm} cm` : `${cm} cm ${mm} mm`;
      const mc = makeMC(rng, ansStr, [
        `${cm + 1} cm ${mm} mm`, `${cm} cm ${(mm + 1) % 10} mm`,
        `${cm} cm ${(mm + 2) % 10} mm`, `${cm - 1} cm ${mm} mm`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 지우개의 실제 길이는 얼마인가요?',
        solution: `1 cm 눈금에서 시작해 ${Math.floor(endMm / 10)} cm ${endMm % 10} mm 눈금까지이므로 길이는 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본4_Q05': (rng) => {
      const d1 = pick(rng, [350, 400, 450, 550, 600]);
      const d2 = 1000 - d1 + pick(rng, [0, 1000]);
      const totalKm = (d1 + d2) / 1000;
      const svg = pt.renderImg('IMG_130', {
        stops: [{ pos: 0, label: '학교' }, { pos: 45, label: '공원' }, { pos: 100, label: '도서관' }],
        arcs: [
          { from: 0, to: 45, label: `${d1} m`, above: true },
          { from: 45, to: 100, label: `${d2} m`, above: true },
        ],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '학교에서 공원을 지나 도서관까지의 거리는 모두 몇 km인가요? (숫자만 쓰세요)',
        answer: ensureShort(totalKm),
        solution: `${d1} m + ${d2} m = ${d1 + d2} m = ${totalKm} km입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본4_Q07': (rng) => {
      const km = randInt(rng, 2, 7), tick = randInt(rng, 1, 9);
      const ans = km * 1000 + tick * 100;
      const svg = pt.renderImg('IMG_131', { start: km, end: km + 1, unit: 'km', divs: 10, arrowTick: tick, arrowLabel: '㉠' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '수직선에서 ㉠에 알맞은 길이는 몇 m인가요? (숫자만 쓰세요)',
        answer: ensureShort(ans),
        solution: `${km} km와 ${tick * 100} m이므로 ${ans} m입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본4_Q13': (rng) => {
      const times = [
        { h: randInt(rng, 1, 4), m: randInt(rng, 10, 25), s: randInt(rng, 10, 45) },
        { h: randInt(rng, 5, 8), m: randInt(rng, 26, 40), s: randInt(rng, 10, 45) },
        { h: randInt(rng, 9, 11), m: randInt(rng, 41, 55), s: randInt(rng, 10, 45) },
      ];
      const targetIdx = randInt(rng, 0, 2);
      const labels = ['㉠', '㉡', '㉢'];
      const pad2 = n => String(n).padStart(2, '0');
      const svgs = [
        pt.renderImg('IMG_132', { h: pad2(times[0].h), m: pad2(times[0].m), s: pad2(times[0].s), bodyFill: '#38BDF8' }),
        pt.renderImg('IMG_133', { h: pad2(times[1].h), m: pad2(times[1].m), s: pad2(times[1].s), bodyFill: '#38BDF8' }),
        pt.renderImg('IMG_134', { h: pad2(times[2].h), m: pad2(times[2].m), s: pad2(times[2].s), bodyFill: '#38BDF8' }),
      ];
      const svg = pt.combineSvgs(svgs, labels);
      const t = times[targetIdx];
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `${fmtTime(t.h, t.m, t.s)}과 같은 시각을 나타내는 디지털 시계의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)`,
        answer: ensureShort(labels[targetIdx]),
        solution: `${labels[targetIdx]} 시계가 ${pad2(t.h)}:${pad2(t.m)}:${pad2(t.s)}, 즉 ${fmtTime(t.h, t.m, t.s)}을 나타냅니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본4_Q16': (rng) => {
      const name = pick(rng, NAMES);
      const h1 = randInt(rng, 1, 7), m1 = randInt(rng, 5, 25), s1 = randInt(rng, 5, 25);
      const dh = 1, dm = randInt(rng, 10, 30), ds = randInt(rng, 10, 30);
      const svg = pt.combineSvgs([
        pt.renderImg('IMG_137', { h: h1, m: m1, s: s1, theme: 'yellow' }),
        pt.renderImg('IMG_138', { h: h1 + dh, m: m1 + dm, s: s1 + ds, theme: 'yellow' }),
      ], ['시작한 시각', '끝낸 시각']);
      const ansStr = fmtDur(dh, dm, ds);
      const mc = makeMC(rng, ansStr, [
        fmtDur(dh, dm + 5, ds), fmtDur(dh, dm - 5, ds),
        fmtDur(dh, dm, ds + 5), fmtDur(dh + 1, dm, ds),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${josa(name, '이/가')} 책을 읽기 시작한 시각과 끝낸 시각입니다. 책을 읽은 시간은 얼마인가요?`,
        solution: `${fmtTime(h1 + dh, m1 + dm, s1 + ds)} - ${fmtTime(h1, m1, s1)} = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본4_Q19': (rng) => {
      const h = randInt(rng, 1, 7), m = randInt(rng, 10, 40), s = randInt(rng, 20, 50);
      const addH = randInt(rng, 1, 2), addM = randInt(rng, 5, 18), addS = randInt(rng, 15, 40);
      const svg = pt.renderImg('IMG_139', { h, m, s, theme: 'yellow' });
      const res = fromSec(toSec(h, m, s) + toSec(addH, addM, addS));
      const ansStr = fmtTime(res.h, res.m, res.s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(res.h, (res.m + 1) % 60, res.s),
        fmtTime(res.h, (res.m + 59) % 60, res.s),
        fmtTime(res.h, res.m, (res.s + 10) % 60),
        fmtTime(res.h === 12 ? 1 : res.h + 1, res.m, res.s),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `주어진 시계가 나타내는 시각에서 ${addH}시간 ${addM}분 ${addS}초가 지난 시각은 몇 시 몇 분 몇 초인가요?`,
        solution: `${fmtTime(h, m, s)} + ${addH}시간 ${addM}분 ${addS}초 = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본5_Q01': (rng) => {
      const endMm = randInt(rng, 31, 78);
      const cm = Math.floor(endMm / 10), mm = endMm % 10;
      const svg = pt.renderImg('IMG_140', { rulerMax: 8, startMm: 0, endMm, objectType: 'pencil', barColor: '#10B981' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림의 연필 길이는 모두 몇 mm인가요? (숫자만 쓰세요)',
        answer: ensureShort(endMm),
        solution: `${cm} cm ${mm} mm = ${endMm} mm입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본5_Q05': (rng) => {
      const h = randInt(rng, 1, 11), m = randInt(rng, 5, 50), s = randInt(rng, 1, 11) * 5;
      const svg = pt.renderImg('IMG_141', { h, m, s, theme: 'blue' });
      const ansStr = fmtTime(h, m, s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(h, m + 5, s), fmtTime(h, Math.max(0, m - 5), s),
        fmtTime(h, m, (s + 5) % 60), fmtTime(h === 12 ? 1 : h + 1, m, s),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '시계가 나타내는 시각을 바르게 읽은 것을 고르세요.',
        solution: `시계가 나타내는 시각은 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_5단원_기본5_Q10': (rng) => {
      const h = randInt(rng, 2, 9), m1 = randInt(rng, 5, 25), s1 = randInt(rng, 1, 5) * 5;
      const dm = randInt(rng, 15, 30), ds = randInt(rng, 1, 6) * 5;
      const svg = pt.combineSvgs([
        pt.renderImg('IMG_142', { h, m: m1, s: s1, theme: 'blue' }),
        pt.renderImg('IMG_143', { hour: h, minute: m1 + dm, second: s1 + ds, bezelColor: '#52b788' }),
      ], ['시작한 시각', '끝낸 시각']);
      const ansStr = `${dm}분 ${ds}초`;
      const mc = makeMC(rng, ansStr, [
        `${dm + 5}분 ${ds}초`, `${dm - 5}분 ${ds}초`, `${dm}분 ${ds + 5}초`, `${dm}분 ${Math.max(5, ds - 5)}초`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '두 시계를 보고 동화책을 읽는 데 걸린 시간을 고르세요.',
        solution: `${fmtTime(h, m1 + dm, s1 + ds)} - ${fmtTime(h, m1, s1)} = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    const name = pick(rng, NAMES);

    if (topic.includes('1 cm보다 작은 단위')) {
      const cm = randInt(rng, 2, 9), mm = randInt(rng, 1, 9);
      const totalMm = cm * 10 + mm;
      if (qNum % 2 === 0) {
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `${cm} cm ${mm} mm는 몇 mm인가요? (숫자만 쓰세요)`,
          answer: ensureShort(totalMm),
          solution: `1 cm = 10 mm이므로 ${cm} cm ${mm} mm = ${cm * 10} mm + ${mm} mm = ${totalMm} mm입니다.`,
        };
      }
      const mc = makeMC(rng, `${cm} cm ${mm} mm`, [
        `${cm + 1} cm ${mm} mm`, `${cm} cm ${mm === 9 ? 8 : mm + 1} mm`,
        `${mm} cm ${cm} mm`, `${cm - 1} cm ${mm} mm`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${totalMm} mm를 cm와 mm로 바르게 나타낸 것을 고르세요.`,
        solution: `${totalMm} mm = ${cm * 10} mm + ${mm} mm = ${cm} cm ${mm} mm입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('1 m보다 큰 단위')) {
      const km = randInt(rng, 1, 8), m = randInt(rng, 1, 9) * 100 + randInt(rng, 0, 9) * 10;
      const totalM = km * 1000 + m;
      if (qNum % 2 === 0) {
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `${km} km ${m} m는 몇 m인가요? (숫자만 쓰세요)`,
          answer: ensureShort(totalM),
          solution: `1 km = 1000 m이므로 ${km} km ${m} m = ${totalM} m입니다.`,
        };
      }
      const mc = makeMC(rng, `${km} km ${m} m`, [
        `${km + 1} km ${m} m`, `${km} km ${m + 100} m`, `${km} km ${Math.max(10, m - 100)} m`, `${Math.max(1, km - 1)} km ${m} m`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${totalM} m를 km와 m로 바르게 나타낸 것을 고르세요.`,
        solution: `1000 m = 1 km이므로 ${totalM} m = ${km} km ${m} m입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('길이 어림')) {
      const pool = [
        { item: '지우개의 두께', unit: 'mm', val: `${randInt(rng, 8, 15)} mm` },
        { item: '교실 칠판의 가로 길이', unit: 'm', val: `${randInt(rng, 3, 5)} m` },
        { item: '서울에서 부산까지의 거리', unit: 'km', val: '약 400 km' },
        { item: '수학 교과서의 세로 길이', unit: 'cm', val: `${randInt(rng, 25, 29)} cm` },
        { item: '개미 한 마리의 길이', unit: 'mm', val: `${randInt(rng, 4, 8)} mm` },
        { item: '마라톤 전체 코스 길이', unit: 'km', val: '약 42 km' },
      ];
      const chosen = pick(rng, pool);
      const mc = makeMC(rng, chosen.unit, ['mm', 'cm', 'm', 'km', '초'].filter(u => u !== chosen.unit));
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${chosen.item}를 나타내는 데 가장 알맞은 길이의 단위는 무엇인가요?`,
        solution: `${chosen.item}(${chosen.val})를 나타내는 데 알맞은 단위는 ${chosen.unit}입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('1분보다 작은 단위')) {
      const min = randInt(rng, 1, 5), sec = randInt(rng, 5, 55);
      const totalSec = min * 60 + sec;
      if (!isMC) {
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `${min}분 ${sec}초는 몇 초인가요? (숫자만 쓰세요)`,
          answer: ensureShort(totalSec),
          solution: `1분 = 60초이므로 ${min}분 ${sec}초 = ${min * 60}초 + ${sec}초 = ${totalSec}초입니다.`,
        };
      }
      const mc = makeMC(rng, `${totalSec}초`, [`${totalSec + 10}초`, `${totalSec - 10}초`, `${totalSec + 60}초`, `${Math.max(10, totalSec - 60)}초`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${min}분 ${sec}초는 모두 몇 초인가요?`,
        solution: `${min} × 60 + ${sec} = ${totalSec}초입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('시간의 덧셈')) {
      const m1 = randInt(rng, 1, 20), s1 = randInt(rng, 25, 55);
      const m2 = randInt(rng, 1, 15), s2 = randInt(rng, 25, 55);
      const tot = (m1 + m2) * 60 + s1 + s2;
      const rm = Math.floor(tot / 60), rs = tot % 60;
      const ansStr = `${rm}분 ${rs}초`;
      const mc = makeMC(rng, ansStr, [
        `${rm - 1}분 ${rs}초`, `${rm + 1}분 ${rs}초`, `${rm}분 ${(rs + 10) % 60}초`, `${rm}분 ${(rs + 50) % 60}초`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${josa(name, '은/는')} 줄넘기를 ${m1}분 ${s1}초 동안 하고, 이어서 ${m2}분 ${s2}초 동안 더 했습니다. 줄넘기를 한 시간은 모두 얼마인가요?`,
        solution: `${m1}분 ${s1}초 + ${m2}분 ${s2}초 = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    // 시간의 뺄셈
    const m1 = randInt(rng, 15, 45), s1 = randInt(rng, 5, 25);
    const m2 = randInt(rng, 3, 12), s2 = randInt(rng, 30, 55);
    const tot = (m1 * 60 + s1) - (m2 * 60 + s2);
    const rm = Math.floor(tot / 60), rs = tot % 60;
    const ansStr = `${rm}분 ${rs}초`;
    const mc = makeMC(rng, ansStr, [
      `${rm + 1}분 ${rs}초`, `${Math.max(1, rm - 1)}분 ${rs}초`, `${rm}분 ${(rs + 10) % 60}초`, `${rm}분 ${(rs + 50) % 60}초`,
    ]);
    return {
      id, unit, difficulty: diff, ...mc,
      question: `${m1}분 ${s1}초 - ${m2}분 ${s2}초를 계산한 값은 얼마인가요?`,
      solution: `1분을 60초로 받아내림하여 계산하면 ${m1 - 1}분 ${s1 + 60}초 - ${m2}분 ${s2}초 = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
    };
  };
}

function buildUnit5(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit5, fmtTime, fmtDur, toSec, fromSec };

  };

  __mods["src/unit6_frac_dec.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, ensureShort,
} = require('./core.js');

const FILL_COLORS = ['#bae6fd', '#bbf7d0', '#fde68a', '#fed7aa', '#fbcfe8', '#ddd6fe'];
const KR_DIGITS = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];

function decToKor(valStr) {
  const [a, b] = valStr.split('.');
  return `${KR_DIGITS[Number(a)]} 점 ${KR_DIGITS[Number(b)]}`;
}

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_6단원_기본1_Q01': (rng) => {
      const svgs = [
        pt.renderImg('IMG_144', { fill: pick(rng, FILL_COLORS), orientation: pick(rng, ['horizontal', 'vertical']), offsets: [-0.34, 0.34] }),
        pt.renderImg('IMG_145', { fill: pick(rng, FILL_COLORS), mode: 'center_to_vertices' }),
        pt.renderImg('IMG_146', { fill: pick(rng, FILL_COLORS), spokeAngles: [60, 180, 300] }),
        pt.renderImg('IMG_147', { fill: pick(rng, FILL_COLORS), mode: 'diagonals' }),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢', '㉣']);
      const mc = makeMC(rng, '㉡, ㉢', ['㉠, ㉡', '㉠, ㉢', '㉡, ㉣', '㉢, ㉣']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '똑같이 셋으로 나누어진 도형을 모두 찾은 것을 고르세요.',
        solution: '세 부분의 모양과 크기가 똑같이 나누어진 도형은 ㉡과 ㉢입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_6단원_기본1_Q02': (rng) => {
      const cells = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]];
      const k = randInt(rng, 1, 4);
      const shaded = shuffle(rng, cells).slice(0, k);
      const svg = pt.renderImg('IMG_148', { fill: pick(rng, FILL_COLORS), shaded });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '색칠한 부분은 전체의 얼마인지 분수로 쓰세요. (예: 3/5)',
        answer: ensureShort(`${k}/5`),
        solution: `전체를 똑같이 5로 나눈 것 중의 ${k}이므로 분수로 ${k}/5입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본1_Q03': (rng) => {
      const k = randInt(rng, 1, 3);
      const svgs = [
        pt.renderImg('IMG_149', { rows: 2, shaded: shuffle(rng, [0, 1, 2, 3]).slice(0, k), fill: '#fed7aa' }),
        pt.renderImg('IMG_150', { shaded: k === 2 ? [0] : [0, 2], fill: '#fde68a' }),
        pt.renderImg('IMG_151', { shadedBottom: true, fill: '#fbcfe8' }),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢']);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `전체를 똑같이 4로 나눈 것 중 ${k}만큼(${k}/4) 색칠한 도형의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)`,
        answer: ensureShort('㉠'),
        solution: `㉠은 전체를 똑같이 4칸으로 나누어 ${k}칸 색칠했으므로 ${k}/4를 나타냅니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본1_Q04': (rng) => {
      const eaten = randInt(rng, 2, 6);
      const rem = 8 - eaten;
      const shaded = Array.from({ length: rem }, (_, i) => i);
      const svg = pt.renderImg('IMG_152', { parts: 8, shaded, fill: pick(rng, FILL_COLORS), bgFill: '#ffffff' });
      const mc = makeMC(rng, `${rem}/8`, [`${eaten}/8`, `${Math.max(1, rem - 1)}/8`, `${Math.min(7, rem + 1)}/8`, `${rem}/6`, `1/8`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `원판 모양 간식을 똑같이 8조각으로 나누어 ${eaten}/8만큼 먹었습니다. 남은 부분은 전체의 얼마인가요?`,
        solution: `8조각 중 ${eaten}조각을 먹었으므로 남은 부분은 ${rem}조각, 즉 ${rem}/8입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본1_Q06': (rng) => {
      const speaker = pick(rng, NAMES);
      const den = randInt(rng, 5, 9);
      const count = randInt(rng, 2, den - 1);
      const svg = pt.renderImg('IMG_153', { speaker, num: 1, den, count });
      const ans = `${count}/${den}`;
      const mc = makeMC(rng, ans, [`1/${den}`, `${Math.max(1, count - 1)}/${den}`, `${Math.min(den - 1, count + 1)}/${den}`, `${den}/${count}`, `${count}/${den + 1}`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${speaker}의 설명에 알맞은 분수를 고르세요.`,
        solution: `1/${den}이 ${count}개이면 ${ans}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본1_Q12': (rng) => {
      const ticks = distinctInts(rng, 3, 1, 9).sort((a, b) => a - b);
      const [fracTick, giyeokTick, nieunTick] = ticks;
      const svg = pt.renderImg('IMG_154', { fracTick, giyeokTick, nieunTick });
      const ans = `0.${nieunTick}`;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '수직선에서 ㉡에 알맞은 소수를 쓰세요.',
        answer: ensureShort(ans),
        solution: `0과 1 사이를 똑같이 10칸으로 나눈 것 중 ${nieunTick}번째 눈금이므로 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본1_Q17': (rng) => {
      const a = randInt(rng, 11, 19);
      let b = randInt(rng, 11, 19);
      while (b === a) b = randInt(rng, 11, 19);
      const v1 = (a / 10).toFixed(1), v2 = (b / 10).toFixed(1);
      const cmp = a > b ? '>' : '<';
      const svg = pt.renderImg('IMG_155', { val1: Number(v1), val2: Number(v2) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수직선을 보고 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${v1} ○ ${v2}`,
        answer: ensureShort(cmp),
        solution: `수직선에서 오른쪽에 있는 수가 더 크므로 ${v1} ${cmp} ${v2}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q01': (rng) => {
      const sides = pick(rng, [4, 6, 8]);
      const svg = pt.renderImg('IMG_156', { sides, startDeg: 30 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `주어진 도형을 똑같이 ${sides}조각으로 나누었을 때, 그중 1조각은 전체의 얼마인지 분수로 쓰세요. (예: 1/6)`,
        answer: ensureShort(`1/${sides}`),
        solution: `전체를 똑같이 ${sides}으로 나눈 것 중 1이므로 1/${sides}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q02': (rng) => {
      const parts = pick(rng, [4, 6, 8]);
      const svgs = [
        pt.renderImg('IMG_157', { parts, fill: pick(rng, FILL_COLORS) }),
        pt.renderImg('IMG_158', { parts }),
      ];
      const svg = pt.combineSvgs(svgs, ['부분', '전체']);
      const mc = makeMC(rng, `1/${parts}`, [`1/${parts - 1}`, `1/${parts + 1}`, `2/${parts}`, `${parts - 1}/${parts}`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 부분은 전체의 얼마인지 분수로 바르게 나타낸 것을 고르세요.',
        solution: `전체가 같은 조각 ${parts}개로 이루어져 있으므로 부분은 전체의 1/${parts}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q03': (rng) => {
      const k = randInt(rng, 2, 5);
      const allCells = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]];
      const svg = pt.renderImg('IMG_159', { rows: 3, cols: 2, shaded: shuffle(rng, allCells).slice(0, k), fill: pick(rng, FILL_COLORS) });
      const mc = makeMC(rng, `${k}/6`, [`${6 - k}/6`, `${k}/5`, `${Math.max(1, k - 1)}/6`, `${Math.min(5, k + 1)}/6`, `1/6`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 색칠한 부분을 바르게 나타낸 분수를 고르세요.',
        solution: `전체 6칸 중 ${k}칸이 색칠되어 있으므로 ${k}/6입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q04': (rng) => {
      const rows = 2, cols = 5;
      const allCells = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) allCells.push([r, c]);
      const k = randInt(rng, 3, 8);
      const svg = pt.renderImg('IMG_161', { rows, cols, shaded: shuffle(rng, allCells).slice(0, k), fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '색칠한 부분은 전체의 얼마인지 분수로 쓰세요. (예: 7/10)',
        answer: ensureShort(`${k}/10`),
        solution: `전체 10칸 중 ${k}칸이 색칠되어 있으므로 ${k}/10입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q05': (rng) => {
      const name = pick(rng, NAMES);
      const total = pick(rng, [8, 10, 12]);
      const eat = randInt(rng, 2, total - 2);
      const svg = pt.renderImg('IMG_162', { total, fill: '#dbeafe', innerFill: '#93c5fd' });
      const mc = makeMC(rng, `${eat}조각`, [`${eat + 1}조각`, `${eat - 1}조각`, `${total - eat}조각`, `${total}조각`, `${eat + 2}조각`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `${josa(name, '은/는')} 김밥 한 줄을 똑같이 ${total}조각으로 나누어 전체의 ${eat}/${total}만큼 먹으려고 합니다. ${josa(name, '은/는')} 몇 조각을 먹게 되나요?`,
        solution: `전체를 ${total}조각으로 나눈 것 중 ${eat}/${total}는 ${eat}조각입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q06': (rng) => {
      const a = randInt(rng, 1, 4);
      let b = randInt(rng, 1, 4);
      while (b === a) b = randInt(rng, 1, 4);
      const leftShaded = Array.from({ length: a }, (_, i) => i);
      const rightShaded = Array.from({ length: b }, (_, i) => i);
      const svg = pt.renderImg('IMG_163', { leftShaded, rightShaded, fill: pick(rng, FILL_COLORS) });
      const cmp = a > b ? '>' : '<';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `두 그림의 색칠한 부분을 분수로 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${a}/5 ○ ${b}/5`,
        answer: ensureShort(cmp),
        solution: `분모가 같을 때는 분자가 큰 분수가 더 크므로 ${a}/5 ${cmp} ${b}/5입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q11': (rng) => {
      const ticks = distinctInts(rng, 5, 1, 9).sort((a, b) => a - b);
      const chs = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
      const circs = ['㉠', '㉡', '㉢', '㉣', '㉤'];
      const markers = ticks.map((t, i) => ({ tick: t, ch: chs[i] }));
      const svg = pt.renderImg('IMG_164', { markers });
      const wrongIdx = randInt(rng, 0, 4);
      const wrongTick = ticks[wrongIdx] === 9 ? 8 : ticks[wrongIdx] + 1;
      const correctOpt = `${circs[wrongIdx]}-0.${wrongTick}`;
      const distractors = markers.filter((_, i) => i !== wrongIdx).map((m, i) => `${circs[markers.indexOf(m)]}-0.${m.tick}`);
      const mc = makeMC(rng, correctOpt, distractors);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '수직선 위의 각 기호에 알맞은 소수를 잘못 짝지은 것을 고르세요.',
        solution: `${circs[wrongIdx]}는 0.${ticks[wrongIdx]}를 나타내므로 잘못 짝지은 것은 ${correctOpt}(${mc.answer})입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q12': (rng) => {
      const k = randInt(rng, 2, 8);
      const shaded = Array.from({ length: k }, (_, i) => i);
      const svg = pt.renderImg('IMG_165', { parts: 10, shaded, startDeg: -90, fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분을 소수로 나타내세요.',
        answer: ensureShort(`0.${k}`),
        solution: `전체 10칸 중 ${k}칸이 색칠되어 있으므로 0.${k}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본2_Q14': (rng) => {
      const shadedCells = randInt(rng, 11, 19);
      const dec = (shadedCells / 10).toFixed(1);
      const svg = pt.renderImg('IMG_166', { totalCells: 20, shadedCells, maxInt: 2, fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분을 소수로 쓰세요.',
        answer: ensureShort(dec),
        solution: `1과 0.${shadedCells - 10}만큼이므로 소수로 ${dec}(${decToKor(dec)})입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본3_Q01': (rng) => {
      const parts = pick(rng, [4, 5, 6, 8]);
      const svg = pt.renderImg('IMG_167', { parts, bgFill: pick(rng, FILL_COLORS) });
      const mc = makeMC(rng, `${parts}조각`, [`${parts - 1}조각`, `${parts + 1}조각`, `${parts + 2}조각`, `${Math.max(2, parts - 2)}조각`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 도형은 똑같이 몇 조각으로 나누어져 있나요?',
        solution: `똑같은 크기의 조각을 세어 보면 모두 ${parts}조각입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본3_Q02': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const k = randInt(rng, 2, 7);
      const shaded = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, k);
      const svg = pt.renderImg('IMG_168', { rows: 3, shaded, fill: pick(rng, FILL_COLORS) });
      const wrongK = k === 8 ? 7 : k + 1;
      const firstCorrect = randInt(rng, 0, 1) === 0;
      const ans = firstCorrect ? n1 : n2;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `색칠한 부분을 분수로 바르게 말한 사람의 이름을 쓰세요.\n· ${n1}: ${firstCorrect ? `${k}/9` : `${wrongK}/9`}\n· ${n2}: ${firstCorrect ? `${wrongK}/9` : `${k}/9`}`,
        answer: ensureShort(ans),
        solution: `전체 9칸 중 ${k}칸이 색칠되어 있으므로 ${k}/9라고 말한 ${ans}가 옳습니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본3_Q03': (rng) => {
      const items = shuffle(rng, [
        { ok: true, svg: pt.renderImg('IMG_169', { rows: 4, cols: 1, shaded: [[0, 0], [1, 0], [2, 0]], fill: pick(rng, FILL_COLORS) }) },
        { ok: false, svg: pt.renderImg('IMG_170', { rows: 2, cols: 2, shaded: [[0, 0], [1, 0]], fill: pick(rng, FILL_COLORS) }) },
        { ok: true, svg: pt.renderImg('IMG_171', { shaded: [0, 1, 2], fill: pick(rng, FILL_COLORS) }) },
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[items.findIndex(x => !x.ok)];
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '3/4을 나타내지 않는 도형의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort(ans),
        solution: `나머지 두 도형은 4칸 중 3칸(3/4)이 색칠되어 있지만, ${ans}은 2칸(2/4)만 색칠되어 있습니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본3_Q04': (rng) => {
      const m1 = randInt(rng, 1, 4), m2 = randInt(rng, 2, 5), m3 = randInt(rng, 1, 4);
      const svg = pt.renderImg('IMG_172', {
        circles: [
          { parts: 6, missing: Array.from({ length: m1 }, (_, i) => i), fill: '#bae6fd' },
          { parts: 8, missing: Array.from({ length: m2 }, (_, i) => i), fill: '#bbf7d0' },
          { parts: 6, missing: Array.from({ length: m3 }, (_, i) => i), fill: '#fde68a' },
        ],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림의 가운데 원판(8등분)에서 빈 부분(먹은 양)은 전체의 얼마인지 분수로 쓰세요. (예: 3/8)',
        answer: ensureShort(`${m2}/8`),
        solution: `가운데 원판은 전체 8조각 중 ${m2}조각이 비어 있으므로 먹은 양은 ${m2}/8입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본3_Q11': (rng) => {
      const k = randInt(rng, 2, 8);
      const allCells = [];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) allCells.push([r, c]);
      const svg = pt.renderImg('IMG_173', { rows: 2, cols: 5, shaded: allCells.slice(0, k), fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '색칠한 부분을 소수로 쓰세요.',
        answer: ensureShort(`0.${k}`),
        solution: `전체 10칸 중 ${k}칸이 색칠되어 있으므로 0.${k}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본3_Q19': (rng) => {
      const names = shuffle(rng, NAMES).slice(0, 4);
      const dists = distinctInts(rng, 3, 12, 39).map(v => (v / 10).toFixed(1));
      const [dL, dR, dB] = dists;
      const svg = pt.renderImg('IMG_174', {
        leftName: `${names[1]}네 집`, centerName: `${names[0]}네 집`,
        rightName: `${names[2]}네 집`, bottomName: `${names[3]}네 집`,
        dLeft: `${dL} km`, dRight: `${dR} km`, dBottom: `${dB} km`,
      });
      const pairs = [[names[1], Number(dL)], [names[2], Number(dR)], [names[3], Number(dB)]];
      pairs.sort((a, b) => a[1] - b[1]);
      const closest = pairs[0][0];
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `${names[0]}네 집에서 집이 가장 가까운 친구의 이름을 쓰세요.`,
        answer: ensureShort(closest),
        solution: `${dL} km, ${dR} km, ${dB} km 중 가장 작은 값은 ${pairs[0][1].toFixed(1)} km이므로 가장 가까운 친구는 ${closest}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본4_Q01': (rng) => {
      const items = shuffle(rng, [
        { bad: false, svg: pt.renderImg('IMG_175', { parts: 4, startDeg: -45, bgFill: '#e0f2fe', dashColor: '#2563eb' }) },
        { bad: true, svg: pt.renderImg('IMG_176', { mode: 'parallel_vertical', bgFill: '#fce7f3', dashColor: '#2563eb' }) },
        { bad: false, svg: pt.renderVariation('IMG_177') },
        { bad: false, svg: pt.renderVariation('IMG_178') },
        { bad: false, svg: pt.renderVariation('IMG_179') },
      ]);
      const labels = ['①', '②', '③', '④', '⑤'];
      const badIdx = items.findIndex(x => x.bad);
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      const choices = ['① 첫 번째 도형', '② 두 번째 도형', '③ 세 번째 도형', '④ 네 번째 도형', '⑤ 다섯 번째 도형'];
      return {
        id, unit, difficulty: diff, type: 'mc', choices, answer: labels[badIdx],
        question: '그림에서 똑같이 넷으로 나누어지지 않은 도형을 고르세요.',
        solution: `${labels[badIdx]}는 원판을 평행한 직선으로 잘라 조각들의 크기가 서로 다르므로 똑같이 넷으로 나누어지지 않았습니다. 정답은 ${labels[badIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본4_Q02': (rng) => {
      const items = shuffle(rng, [
        { ok: false, svg: pt.renderVariation('IMG_180') },
        { ok: false, svg: pt.renderVariation('IMG_181') },
        { ok: true, svg: pt.renderImg('IMG_182', { cols: 5, shaded: [[0, 0], [0, 2]], fill: pick(rng, FILL_COLORS) }) },
        { ok: false, svg: pt.renderVariation('IMG_183') },
        { ok: false, svg: pt.renderVariation('IMG_184') },
      ]);
      const labels = ['①', '②', '③', '④', '⑤'];
      const okIdx = items.findIndex(x => x.ok);
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      const choices = ['① 첫 번째 도형', '② 두 번째 도형', '③ 세 번째 도형', '④ 네 번째 도형', '⑤ 다섯 번째 도형'];
      return {
        id, unit, difficulty: diff, type: 'mc', choices, answer: labels[okIdx],
        question: '전체를 똑같이 5로 나누어 2칸(2/5)을 색칠한 도형을 고르세요.',
        solution: `${labels[okIdx]}은 5칸 중 2칸이 색칠되어 2/5를 나타냅니다. 정답은 ${labels[okIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본4_Q03': (rng) => {
      const k = randInt(rng, 1, 3);
      const shaded = shuffle(rng, [[0, 0], [1, 0], [2, 0], [3, 0]]).slice(0, k);
      const svg = pt.renderImg('IMG_185', { rows: 4, shaded, fill: pick(rng, ['#2563eb', '#0d9488', '#d97706']) });
      const mc = makeMC(rng, `${k}/4`, [`${4 - k}/4`, `${k}/3`, `${k}/5`, k === 2 ? '1/4' : '1/2', `${Math.max(1, k - 1)}/4`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '색칠한 부분은 전체의 얼마인지 분수로 나타낸 것을 고르세요.',
        solution: `전체를 똑같이 4칸으로 나눈 것 중 ${k}칸이므로 ${k}/4입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본4_Q04': (rng) => {
      const cols = pick(rng, [5, 6, 8]);
      const k = randInt(rng, 2, cols - 1);
      const svg = pt.renderImg('IMG_186', { cols });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림의 전체에서 ${k}/${cols}만큼 색칠하려면 몇 칸을 색칠해야 하나요? (숫자만 쓰세요)`,
        answer: ensureShort(k),
        solution: `전체가 ${cols}칸이므로 ${k}/${cols}만큼은 ${k}칸입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본4_Q17': (rng) => {
      const a = randInt(rng, 1, 9);
      let b = randInt(rng, 1, 9);
      while (b === a) b = randInt(rng, 1, 9);
      const svg = pt.combineSvgs([
        pt.renderImg('IMG_187', { totalCells: 10, shadedCells: a, fill: '#bae6fd' }),
        pt.renderImg('IMG_188', { totalCells: 10, shadedCells: b, fill: '#fde68a' }),
      ], [`0.${a}`, `0.${b}`]);
      const cmp = a > b ? '>' : '<';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림을 보고 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n0.${a} ○ 0.${b}`,
        answer: ensureShort(cmp),
        solution: `0.${a}는 0.1이 ${a}개, 0.${b}는 0.1이 ${b}개이므로 0.${a} ${cmp} 0.${b}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본4_Q20': (rng) => {
      const digits = distinctInts(rng, 3, 1, 9);
      const svg = pt.renderImg('IMG_189', { digits });
      const all = [];
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          if (i !== j) all.push(Number(`${digits[i]}.${digits[j]}`));
        }
      }
      all.sort((a, b) => b - a);
      const ans = all[2].toFixed(1); // 3rd largest
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 숫자 카드 중 2장을 골라 한 번씩만 사용하여 만들 수 있는 소수(몇 점 몇) 중에서 셋째로 큰 수를 구하세요.',
        answer: ensureShort(ans),
        solution: `만들 수 있는 소수를 큰 수부터 차례로 쓰면 ${all.map(x => x.toFixed(1)).join(', ')}이므로 셋째로 큰 수는 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본5_Q01': (rng) => {
      const svgs = [
        pt.renderImg('IMG_190', { parts: 4, startDeg: -45, bgFill: '#fef08a' }),
        pt.renderImg('IMG_191', { bgFill: '#fef08a', mode: 'horizontal_unequal' }),
        pt.renderImg('IMG_192', { bgFill: '#fef08a', xs: [0.65], ys: [0.28, 0.72] }),
        pt.renderVariation('IMG_193'),
        pt.renderVariation('IMG_194'),
      ];
      const svg = pt.combineSvgs(svgs, ['①', '②', '③', '④', '⑤']);
      const mc = makeMC(rng, '①, ④', ['①, ②', '②, ③', '①, ⑤', '③, ④']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 똑같이 나누어진 도형을 모두 찾은 것을 고르세요.',
        solution: '모든 조각의 모양과 크기가 똑같이 나누어진 도형은 ①과 ④입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_6단원_기본5_Q02': (rng) => {
      const k = randInt(rng, 1, 3);
      const shaded = shuffle(rng, [0, 1, 2, 3]).slice(0, k);
      const svg = pt.renderImg('IMG_195', { rows: 2, shaded, fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분은 전체의 얼마인지 분수로 쓰세요. (예: 1/4)',
        answer: ensureShort(`${k}/4`),
        solution: `전체 4칸 중 ${k}칸이 색칠되어 있으므로 ${k}/4입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본5_Q03': (rng) => {
      const target = randInt(rng, 2, 4);
      const wrong1 = target === 2 ? 1 : target - 1;
      const wrong2 = target + 1;
      const opts = shuffle(rng, [target, wrong1, wrong2]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[opts.indexOf(target)];
      const svgs = [
        pt.renderImg('IMG_196', { parts: 6, shaded: Array.from({ length: opts[0] }, (_, i) => i), fill: '#93c5fd' }),
        pt.renderImg('IMG_197', { parts: 6, shaded: Array.from({ length: opts[1] }, (_, i) => i), fill: '#fca5a5' }),
        pt.renderImg('IMG_198', { parts: 6, shaded: Array.from({ length: opts[2] }, (_, i) => i), fill: '#fde68a' }),
      ];
      const svg = pt.combineSvgs(svgs, labels);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `분수 ${target}/6에 맞게 색칠한 도형의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)`,
        answer: ensureShort(ans),
        solution: `6조각 중 ${target}조각이 색칠된 도형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본5_Q07': (rng) => {
      const k = randInt(rng, 2, 9);
      const svg = pt.renderImg('IMG_199', { parts: 10, shaded: Array.from({ length: k }, (_, i) => i), fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분을 소수로 쓰세요.',
        answer: ensureShort(`0.${k}`),
        solution: `전체를 똑같이 10으로 나눈 것 중 ${k}이므로 분수로 ${k}/10, 소수로 0.${k}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본5_Q08': (rng) => {
      const a = randInt(rng, 2, 8);
      const allCells = [];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) allCells.push([r, c]);
      const svg = pt.renderImg('IMG_200', { rows: 2, cols: 5, shaded: allCells.slice(0, a), fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분을 소수로 쓰세요.',
        answer: ensureShort(`0.${a}`),
        solution: `전체 10칸 중 ${a}칸이 색칠되어 있으므로 0.${a}입니다.`,
        svg,
      };
    },
    '3-1_수학_6단원_기본5_Q09': (rng) => {
      const val = randInt(rng, 11, 29);
      const dec = (val / 10).toFixed(1);
      const svg = pt.renderImg('IMG_202', { maxInt: 3, targetVal: Number(dec), arrowColor: '#2563eb' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '수직선에서 화살표가 가리키는 소수를 쓰세요.',
        answer: ensureShort(dec),
        solution: `화살표는 ${Math.floor(val / 10)}에서 작은 눈금 ${val % 10}칸 더 간 위치이므로 ${dec}입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    if (topic.includes('단위분수의 크기 비교')) {
      const [d1, d2] = distinctInts(rng, 2, 2, 12);
      const cmp = d1 < d2 ? '>' : '<';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `두 단위분수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n1/${d1} ○ 1/${d2}`,
        answer: ensureShort(cmp),
        solution: `단위분수는 분모가 작을수록 더 크므로 1/${d1} ${cmp} 1/${d2}입니다.`,
      };
    }

    if (topic.includes('분모가 같은 분수의 크기 비교') || topic.includes('분수의 크기 비교')) {
      const den = randInt(rng, 6, 11);
      const [n1, n2] = distinctInts(rng, 2, 1, den - 1);
      const cmp = n1 > n2 ? '>' : '<';
      if (!isMC) {
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `두 분수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${n1}/${den} ○ ${n2}/${den}`,
          answer: ensureShort(cmp),
          solution: `분모가 같을 때는 분자가 클수록 크므로 ${n1}/${den} ${cmp} ${n2}/${den}입니다.`,
        };
      }
      const nums = distinctInts(rng, 5, 1, den - 1);
      const maxN = Math.max(...nums);
      const mc = makeMC(rng, `${maxN}/${den}`, nums.filter(x => x !== maxN).map(x => `${x}/${den}`));
      return {
        id, unit, difficulty: diff, ...mc,
        question: '다음 분수 중에서 가장 큰 분수를 고르세요.',
        solution: `분모가 ${den}로 같으므로 분자가 가장 큰 ${maxN}/${den}이 가장 큽니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('소수의 크기 비교')) {
      const a = randInt(rng, 11, 89);
      let b = randInt(rng, 11, 89);
      while (b === a) b = randInt(rng, 11, 89);
      const v1 = (a / 10).toFixed(1), v2 = (b / 10).toFixed(1);
      const cmp = a > b ? '>' : '<';
      if (!isMC) {
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `두 소수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${v1} ○ ${v2}`,
          answer: ensureShort(cmp),
          solution: `자연수 부분과 소수 첫째 자리 숫자를 비교하면 ${v1} ${cmp} ${v2}입니다.`,
        };
      }
      const vals = distinctInts(rng, 5, 12, 89);
      const maxV = Math.max(...vals);
      const mc = makeMC(rng, (maxV / 10).toFixed(1), vals.filter(x => x !== maxV).map(x => (x / 10).toFixed(1)));
      return {
        id, unit, difficulty: diff, ...mc,
        question: '다음 소수 중에서 가장 큰 수를 고르세요.',
        solution: `가장 큰 소수는 ${(maxV / 10).toFixed(1)}입니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('소수 알아보기(2)') || topic.includes('소수 알기(2)')) {
      const whole = randInt(rng, 1, 8), tenths = randInt(rng, 1, 9);
      const dec = `${whole}.${tenths}`;
      const count01 = whole * 10 + tenths;
      if (qNum % 2 === 0) {
        return {
          id, unit, difficulty: diff, type: 'short',
          question: `0.1이 ${count01}개인 수를 소수로 쓰세요.`,
          answer: ensureShort(dec),
          solution: `0.1이 10개면 1이므로 0.1이 ${count01}개인 수는 ${dec}입니다.`,
        };
      }
      const mc = makeMC(rng, decToKor(dec), [
        decToKor(`${whole}.${tenths === 9 ? 8 : tenths + 1}`),
        decToKor(`${whole + 1}.${tenths}`),
        decToKor(`${tenths}.${whole}`),
        decToKor(`${Math.max(0, whole - 1)}.${tenths}`),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `소수 ${dec}를 바르게 읽은 것을 고르세요.`,
        solution: `${dec}는 '${decToKor(dec)}'라고 읽습니다. 정답은 ${mc.answer}입니다.`,
      };
    }

    if (topic.includes('소수')) {
      const k = randInt(rng, 1, 9);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `분수 ${k}/10을 소수로 쓰세요.`,
        answer: ensureShort(`0.${k}`),
        solution: `1/10 = 0.1이므로 ${k}/10 = 0.${k}입니다.`,
      };
    }

    // 분수 알아보기 / 똑같이 나누기
    const den = randInt(rng, 4, 9);
    const num = randInt(rng, 2, den - 1);
    return {
      id, unit, difficulty: diff, type: 'short',
      question: `1/${den}이 ${num}개인 분수를 쓰세요. (예: 3/5)`,
      answer: ensureShort(`${num}/${den}`),
      solution: `1/${den}이 ${num}개이면 ${num}/${den}입니다.`,
    };
  };
}

function buildUnit6(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit6 };

  };

  __mods["src/unit7_final_a.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, OBJECTS, CONTAINERS, ensureShort,
} = require('./core.js');
const { genMulPair } = require('./unit4_multiply.js');
const { fmtTime, toSec, fromSec } = require('./unit5_length_time.js');

const FILL_COLORS = ['#bae6fd', '#bbf7d0', '#fde68a', '#fed7aa', '#fbcfe8'];

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_기말평가A_1회_Q01': (rng) => {
      const count = randInt(rng, 3, 6);
      const ans = 10 * count;
      const svg = pt.renderImg('IMG_203', { count, fill: pick(rng, ['#86efac', '#93c5fd', '#fde047']) });
      const mc = makeMC(rng, `${count}, ${ans}`, [
        `${count - 1}, ${ans - 10}`, `${count + 1}, ${ans + 10}`,
        `${count}, ${ans + 10}`, `${count + 1}, ${ans}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림을 보고 10 × ㉠ = ㉡에서 ㉠과 ㉡에 알맞은 수의 짝을 고르세요.',
        solution: `10개씩 ${count}묶음이므로 10 × ${count} = ${ans}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_1회_Q09': (rng) => {
      const step = pick(rng, [300, 400, 500]);
      const places = ['학교', '도서관', '공원', '박물관'];
      const svg = pt.renderImg('IMG_204', { places, unitDist: `약 ${step} m` });
      const targetIdx = pick(rng, [2, 3]); // 2*step or 3*step
      const dist = step * targetIdx;
      const distStr = dist >= 1000 ? `${Math.floor(dist / 1000)} km${dist % 1000 ? ` ${dist % 1000} m` : ''}` : `${dist} m`;
      const mc = makeMC(rng, places[targetIdx], ['도서관', '공원', '박물관', '우체국', '경찰서'].filter(p => p !== places[targetIdx]));
      return {
        id, unit, difficulty: diff, ...mc,
        question: `학교에서 약 ${distStr} 떨어진 곳에 있는 장소는 어디인가요?`,
        solution: `한 구간이 약 ${step} m이므로 ${targetIdx}구간 떨어진 ${places[targetIdx]}까지의 거리가 약 ${distStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_1회_Q13': (rng) => {
      const anchorDeg = pick(rng, [-90, -75, -105]);
      const svg = pt.renderImg('IMG_205', {
        anchorDeg,
        targets: [{ deg: anchorDeg + 235, ch: 'ㄱ' }, { deg: anchorDeg + 180, ch: 'ㄴ' }, { deg: anchorDeg + 125, ch: 'ㄷ' }],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '도형을 똑같이 둘로 나누는 선의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort('㉡'),
        solution: '원의 중심을 지나는 지름인 ㉡이 도형을 똑같이 둘로 나눕니다.',
        svg,
      };
    },
    '3-1_수학_기말평가A_1회_Q14': (rng) => {
      const svg = pt.renderImg('IMG_206', {
        c4: [0], tri9: [0, 2, 4, 6, 8], hex6: [0, 1, 2], c8: [0, 1, 2, 3, 4],
        rect6: [[0, 0], [0, 1], [1, 1], [2, 0]], fill: pick(rng, FILL_COLORS),
      });
      const mc = { type: 'mc', choices: ['①', '②', '③', '④', '⑤'], answer: '③', answerValue: '③' };
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 ①~⑤ 중 전체의 절반(3/6)만큼 색칠한 도형을 고르세요.',
        solution: '③은 6조각 중 3조각(3/6)이 색칠되어 있습니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_기말평가A_1회_Q15': (rng) => {
      const all = [];
      for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) all.push([r, c]);
      const k = randInt(rng, 2, 6);
      const svg = pt.renderImg('IMG_207', { rows: 2, cols: 4, shaded: shuffle(rng, all).slice(0, k), fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠하지 않은 부분은 전체의 얼마인지 분수로 쓰세요. (예: 3/8)',
        answer: ensureShort(`${8 - k}/8`),
        solution: `전체 8칸 중 ${k}칸이 색칠되어 있으므로 색칠하지 않은 부분은 ${8 - k}/8입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_1회_Q17': (rng) => {
      const digits = distinctInts(rng, 4, 2, 9);
      const minD = Math.min(...digits);
      const svg = pt.renderImg('IMG_208', { digits });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 숫자 카드 중 1장을 분모로 사용하여 만들 수 있는 가장 큰 단위분수를 쓰세요. (예: 1/2)',
        answer: ensureShort(`1/${minD}`),
        solution: `단위분수는 분모가 가장 작을 때 가장 크므로 가장 큰 단위분수는 1/${minD}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_1회_Q20': (rng) => {
      const name = pick(rng, NAMES);
      const leftD = randInt(rng, 3, 8);
      let rightN = randInt(rng, 3, 9);
      while (rightN === leftD) rightN = randInt(rng, 3, 9);
      const [p1, p2] = pick(rng, [['서점', '수영장'], ['도서관', '체육관'], ['공원', '미술관']]);
      const svg = pt.renderImg('IMG_209', {
        leftPlace: p1, centerPlace: `${name}네 집`, rightPlace: p2,
        leftDist: `0.${leftD} km`, rightFracNum: rightN, rightFracDen: 10,
      });
      const farther = leftD > rightN ? p1 : p2;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `${p1}과 ${p2} 중 ${name}네 집에서 더 먼 곳의 이름을 쓰세요.`,
        answer: ensureShort(farther),
        solution: `${p1}까지는 0.${leftD} km, ${p2}까지는 ${rightN}/10 km = 0.${rightN} km이므로 더 먼 곳은 ${farther}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_2회_Q14': (rng) => {
      const firstIs8 = randInt(rng, 0, 1) === 0;
      const g8 = pt.renderImg('IMG_211', { rows: 2, cols: 4 });
      const g9 = pt.renderImg('IMG_212', { rows: 3, cols: 3 });
      const svgs = [pt.renderImg('IMG_210', { shape: 'bar', fill: pick(rng, FILL_COLORS) }), firstIs8 ? g8 : g9, firstIs8 ? g9 : g8];
      const svg = pt.combineSvgs(svgs, ['부분(1칸)', '㉠', '㉡']);
      const ans = firstIs8 ? '㉠' : '㉡';
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '부분이 전체의 1/8일 때, 전체에 알맞은 도형의 기호를 쓰세요. (㉠ 또는 ㉡)',
        answer: ensureShort(ans),
        solution: `전체를 똑같이 8칸으로 나눈 도형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_2회_Q20': (rng) => {
      const d1 = randInt(rng, 1, 5);
      const d2 = randInt(rng, d1 + 1, 9);
      const digits = shuffle(rng, [0, d1, d2]);
      const svg = pt.renderImg('IMG_213', { digits });
      const ans = `0.${d1}`;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 숫자 카드 중 2장을 사용하여 만들 수 있는 가장 작은 소수(몇 점 몇)를 쓰세요.',
        answer: ensureShort(ans),
        solution: `자연수 자리에 0, 소수 첫째 자리에 가장 작은 0이 아닌 수 ${d1}을 놓으면 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_3회_Q01': (rng) => {
      const groups = randInt(rng, 2, 4), tensPerGroup = randInt(rng, 2, 4);
      const base = tensPerGroup * 10;
      const ans = base * groups;
      const svg = pt.renderImg('IMG_214', { groups, tensPerGroup, cell: 7 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${base} × ${groups}의 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `${base}이 ${groups}묶음이므로 ${base} × ${groups} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_3회_Q07': (rng) => {
      const endMm = randInt(rng, 42, 86);
      const cm = Math.floor(endMm / 10), mm = endMm % 10;
      const svg = pt.renderImg('IMG_215', { startCm: 0, endCm: Number((endMm / 10).toFixed(1)), maxCm: 9, bodyColor: '#5b9bd5' });
      const ansStr = mm === 0 ? `${cm} cm` : `${cm} cm ${mm} mm`;
      const mc = makeMC(rng, ansStr, [
        `${cm} cm ${(mm + 1) % 10} mm`, `${cm} cm ${(mm + 2) % 10} mm`,
        `${cm - 1} cm ${mm} mm`, `${cm + 1} cm ${mm} mm`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 연필 길이는 얼마인가요?',
        solution: `0에서 시작하여 ${ansStr} 눈금에 있으므로 길이는 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_3회_Q13': (rng) => {
      const items = shuffle(rng, [
        { ok: false, svg: pt.renderImg('IMG_216', { sides: 5, fill: '#b8e4ff', rotateDeg: -72 }) },
        { ok: false, svg: pt.renderImg('IMG_217', { fill: '#ffe599', vertical: false, offsets: [-0.36, 0.36] }) },
        { ok: true, svg: pt.renderImg('IMG_218', { fill: pick(rng, FILL_COLORS), baseW: 140, height: 136 }) },
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[items.findIndex(x => x.ok)];
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 똑같이 나누어진 도형의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort(ans),
        solution: `나누어진 두 부분의 모양과 크기가 완전히 같은 도형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_3회_Q14': (rng) => {
      const items = shuffle(rng, [
        { ok: false, svg: pt.renderImg('IMG_219', { parts: 6, shaded: [0, 1], fill: '#b3d4fc' }) },
        { ok: true, svg: pt.renderImg('IMG_220', { shaded: [1], fill: pick(rng, FILL_COLORS) }) },
        { ok: false, svg: pt.renderImg('IMG_221', { rows: 3, cols: 2, shaded: [[0, 1], [1, 0]], fill: '#b3d4fc' }) },
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[items.findIndex(x => x.ok)];
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '색칠한 부분이 전체의 1/6인 도형의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort(ans),
        solution: `${ans}은 전체 6칸 중 1칸만 색칠되어 있어 1/6을 나타냅니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_4회_Q05': (rng) => {
      const digs = distinctInts(rng, 3, 2, 9).sort((a, b) => a - b); // d0 < d1 < d2
      // (가장 작은 두 자리 수) × (나머지 한 자리 수)
      const two = digs[0] * 10 + digs[1];
      const one = digs[2];
      const ans = two * one;
      const svg = pt.renderImg('IMG_222', {
        digits: shuffle(rng, digs).map(String),
        fills: ['#6eb5ff', '#ffb366', '#8be072'],
        strokes: ['#2f74b5', '#c87324', '#479434'],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 세 숫자 카드를 한 번씩 사용하여 (가장 작은 두 자리 수) × (남은 한 자리 수)를 계산한 값을 구하세요.',
        answer: ensureShort(ans),
        solution: `가장 작은 두 자리 수는 ${two}, 남은 수는 ${one}이므로 ${two} × ${one} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_4회_Q10': (rng) => {
      const step = pick(rng, [200, 300, 400]);
      const places = ['도서관', '우체국', '체육관', '미술관'];
      const svg = pt.renderImg('IMG_223', {
        places,
        colors: ['#1e88e5', '#d81b60', '#00897b', '#6d4c41'],
        distLabel: `약 ${step} m`, distFrom: 0, distTo: 1,
      });
      const askIdx = pick(rng, [2, 3]);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `${places[0]}에서 약 ${step * askIdx} m 떨어진 곳에 있는 장소의 이름을 쓰세요.`,
        answer: ensureShort(places[askIdx]),
        solution: `한 구간이 약 ${step} m이므로 ${askIdx}구간 떨어진 곳은 ${places[askIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_4회_Q11': (rng) => {
      const h = randInt(rng, 1, 11), m = randInt(rng, 1, 11) * 5, s = randInt(rng, 1, 11) * 5;
      const svg = pt.renderImg('IMG_224', { hour: h, minute: m, second: s });
      const ansStr = fmtTime(h, m, s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(h, (m + 5) % 60, s), fmtTime(h, m, (s + 5) % 60),
        fmtTime(h === 12 ? 1 : h + 1, m, s), fmtTime(h, (m + 55) % 60, s),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '시계가 나타내는 시각을 바르게 읽은 것을 고르세요.',
        solution: `시계가 나타내는 시각은 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_4회_Q12': (rng) => {
      const h = randInt(rng, 6, 9), m = randInt(rng, 10, 35), s = randInt(rng, 10, 40);
      const dh = randInt(rng, 1, 2), dm = randInt(rng, 10, 20), ds = randInt(rng, 10, 35);
      const svg = pt.renderImg('IMG_225', { hour: h, minute: m, second: s });
      const res = fromSec(toSec(h, m, s) + toSec(dh, dm, ds));
      const ansStr = fmtTime(res.h, res.m, res.s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(res.h, (res.m + 1) % 60, res.s),
        fmtTime(res.h, (res.m + 59) % 60, res.s),
        fmtTime(res.h, res.m, (res.s + 10) % 60),
        fmtTime(res.h + 1, res.m, res.s),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `마라톤 선수가 출발한 시각이 시계와 같고 ${dh}시간 ${dm}분 ${ds}초 후에 도착했다면 도착한 시각은 언제인가요?`,
        solution: `${fmtTime(h, m, s)} + ${dh}시간 ${dm}분 ${ds}초 = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가A_4회_Q15': (rng) => {
      const k = randInt(rng, 2, 6);
      const svg = pt.renderImg('IMG_226', { parts: 8, shaded: Array.from({ length: k }, (_, i) => i), fill: '#7cc4fa' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분에 알맞은 분수를 쓰세요. (예: 3/8)',
        answer: ensureShort(`${k}/8`),
        solution: `전체 8조각 중 ${k}조각이 색칠되어 있으므로 ${k}/8입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    const name = pick(rng, NAMES);
    const obj = pick(rng, OBJECTS);

    if (topic.includes('곱셈') || topic.includes('×')) {
      const mode = topic.includes('(몇십)×') ? 'tens'
        : topic.includes('올림이 없는') ? 'none'
        : topic.includes('십의 자리') ? 'tens_only'
        : topic.includes('일의 자리') ? 'ones_only' : 'both';
      const [a, b] = genMulPair(rng, mode);
      const ans = a * b;
      if (isMC) {
        const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - b, ans + b, ans + 100]);
        return { id, unit, difficulty: diff, ...mc, question: `${a} × ${b}의 계산 결과는 얼마인가요?`, solution: `${a} × ${b} = ${ans}입니다. 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${a} × ${b}의 값을 구하세요.`, answer: ensureShort(ans), solution: `${a} × ${b} = ${ans}입니다.` };
    }

    if (topic.includes('단위') || topic.includes('길이') || topic.includes('시간')) {
      if (topic.includes('1 cm')) {
        const cm = randInt(rng, 3, 9), mm = randInt(rng, 1, 9);
        const ans = cm * 10 + mm;
        return { id, unit, difficulty: diff, type: 'short', question: `${cm} cm ${mm} mm는 몇 mm인가요? (숫자만 쓰세요)`, answer: ensureShort(ans), solution: `${cm} cm ${mm} mm = ${ans} mm입니다.` };
      }
      if (topic.includes('1 m보다')) {
        const km = randInt(rng, 2, 7), m = randInt(rng, 1, 9) * 100;
        const ans = km * 1000 + m;
        return { id, unit, difficulty: diff, type: 'short', question: `${km} km ${m} m는 몇 m인가요? (숫자만 쓰세요)`, answer: ensureShort(ans), solution: `${km} km ${m} m = ${ans} m입니다.` };
      }
      if (topic.includes('1분보다')) {
        const m = randInt(rng, 2, 6), s = randInt(rng, 5, 50);
        const ans = m * 60 + s;
        return { id, unit, difficulty: diff, type: 'short', question: `${m}분 ${s}초는 몇 초인가요? (숫자만 쓰세요)`, answer: ensureShort(ans), solution: `${m} × 60 + ${s} = ${ans}초입니다.` };
      }
      if (topic.includes('덧셈')) {
        const m1 = randInt(rng, 3, 15), s1 = randInt(rng, 25, 50);
        const m2 = randInt(rng, 2, 12), s2 = randInt(rng, 25, 50);
        const tot = (m1 + m2) * 60 + s1 + s2;
        const ansStr = `${Math.floor(tot / 60)}분 ${tot % 60}초`;
        const mc = makeMC(rng, ansStr, [`${Math.floor(tot / 60) - 1}분 ${tot % 60}초`, `${Math.floor(tot / 60) + 1}분 ${tot % 60}초`, `${Math.floor(tot / 60)}분 ${(tot % 60 + 10) % 60}초`, `${Math.floor(tot / 60)}분 ${(tot % 60 + 50) % 60}초`]);
        return { id, unit, difficulty: diff, ...mc, question: `${m1}분 ${s1}초 + ${m2}분 ${s2}초를 계산한 값은 얼마인가요?`, solution: `60초를 1분으로 받아올림하면 ${ansStr}입니다. 정답은 ${mc.answer}입니다.` };
      }
      const m1 = randInt(rng, 15, 40), s1 = randInt(rng, 5, 20);
      const m2 = randInt(rng, 3, 10), s2 = randInt(rng, 30, 50);
      const tot = (m1 * 60 + s1) - (m2 * 60 + s2);
      const ansStr = `${Math.floor(tot / 60)}분 ${tot % 60}초`;
      const mc = makeMC(rng, ansStr, [`${Math.floor(tot / 60) + 1}분 ${tot % 60}초`, `${Math.floor(tot / 60) - 1}분 ${tot % 60}초`, `${Math.floor(tot / 60)}분 ${(tot % 60 + 10) % 60}초`, `${Math.floor(tot / 60)}분 ${(tot % 60 + 50) % 60}초`]);
      return { id, unit, difficulty: diff, ...mc, question: `${m1}분 ${s1}초 - ${m2}분 ${s2}초를 계산한 값은 얼마인가요?`, solution: `1분을 60초로 받아내림하여 계산하면 ${ansStr}입니다. 정답은 ${mc.answer}입니다.` };
    }

    if (topic.includes('소수')) {
      const a = randInt(rng, 11, 89);
      let b = randInt(rng, 11, 89);
      while (b === a) b = randInt(rng, 11, 89);
      const v1 = (a / 10).toFixed(1), v2 = (b / 10).toFixed(1);
      const cmp = a > b ? '>' : '<';
      return { id, unit, difficulty: diff, type: 'short', question: `두 소수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${v1} ○ ${v2}`, answer: ensureShort(cmp), solution: `${v1} ${cmp} ${v2}입니다.` };
    }

    // 분수
    const den = randInt(rng, 5, 10);
    const [n1, n2] = distinctInts(rng, 2, 1, den - 1);
    const cmp = n1 > n2 ? '>' : '<';
    return {
      id, unit, difficulty: diff, type: 'short',
      question: `두 분수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${n1}/${den} ○ ${n2}/${den}`,
      answer: ensureShort(cmp),
      solution: `분모가 같을 때는 분자가 큰 분수가 더 크므로 ${n1}/${den} ${cmp} ${n2}/${den}입니다.`,
    };
  };
}

function buildUnit7(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit7 };

  };

  __mods["src/unit8_final_b.js"] = function(module, exports, require) {
'use strict';

const {
  createRng, hashSeed, randInt, pick, shuffle, distinctInts,
  makeMC, josa, mapDifficulty1to9, NAMES, OBJECTS, ensureShort,
} = require('./core.js');
const { genAddPair, genSubPair } = require('./unit1_add_sub.js');
const { genMulPair } = require('./unit4_multiply.js');
const { fmtTime, toSec, fromSec } = require('./unit5_length_time.js');

const FILL_COLORS = ['#bae6fd', '#bbf7d0', '#fde68a', '#fed7aa', '#fbcfe8'];

function makeFigureGenerator(item, pt) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;

  const handlers = {
    '3-1_수학_기말평가B_1회_Q01': (rng) => {
      const t1 = [randInt(rng, 1, 4), randInt(rng, 1, 4), randInt(rng, 1, 4)];
      const t2 = [randInt(rng, 1, 4), randInt(rng, 1, 4), randInt(rng, 1, 4)];
      const a = t1[0] * 100 + t1[1] * 10 + t1[2];
      const b = t2[0] * 100 + t2[1] * 10 + t2[2];
      const ans = a + b;
      const svg = pt.renderImg('IMG_227', { top: t1, bottom: t2, cell: 6 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `수 모형을 보고 ${a} + ${b}를 계산한 값을 구하세요.`,
        answer: ensureShort(ans),
        solution: `${a} + ${b} = ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q04': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const firstRight = randInt(rng, 0, 1) === 0;
      const svg = pt.renderImg('IMG_228', {
        speakers: [
          { name: n1, color: '#2e9e5b', lines: firstRight ? ['두 점을 곧게 이은', '선이야.'] : ['양쪽으로 끝없이 늘인', '곧은 선이야.'] },
          { name: n2, color: '#8e44ad', lines: firstRight ? ['양쪽으로 끝없이 늘인', '곧은 선이야.'] : ['두 점을 곧게 이은', '선이야.'] },
        ],
      });
      const ans = firstRight ? n1 : n2;
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '선분에 대하여 바르게 이야기한 사람의 이름을 쓰세요.',
        answer: ensureShort(ans),
        solution: `선분은 두 점을 곧게 이은 선이므로 바르게 말한 사람은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q05': (rng) => {
      const svg = pt.renderVariation('IMG_229');
      const mc = makeMC(rng, '㉠', ['㉡', '㉢', '㉣', '㉤']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '주어진 선분과 연결하여 직각삼각형을 만들 수 있는 점의 기호를 고르세요.',
        solution: `선분의 끝점과 수직을 이루는 점은 ㉠입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q06': (rng) => {
      const side = randInt(rng, 3, 12);
      const ans = side * 4;
      const svg = pt.renderImg('IMG_230', { side, unit: 'cm' });
      const mc = makeMC(rng, `${ans} cm`, [`${side * 2} cm`, `${side * 3} cm`, `${ans + 4} cm`, `${ans - 4} cm`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림의 정사각형에서 네 변의 길이의 합은 몇 cm인가요?',
        solution: `한 변이 ${side} cm인 정사각형이므로 네 변의 길이의 합은 ${side} × 4 = ${ans} (cm)입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q07': (rng) => {
      const svg = pt.renderImg('IMG_231', { w: 168, h: 144, ratio: pick(rng, [0.32, 0.42]), mirror: randInt(rng, 0, 1) === 1 });
      const mc = makeMC(rng, '6개', ['4개', '5개', '7개', '8개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에서 찾을 수 있는 크고 작은 직사각형은 모두 몇 개인가요?',
        solution: '작은 직사각형 3개, 2칸 합친 것 2개, 전체 1개를 합하여 모두 6개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q08': (rng) => {
      const rows = randInt(rng, 3, 4), cols = randInt(rng, 4, 6);
      const total = rows * cols;
      const svg = pt.renderImg('IMG_232', {
        rows, cols, colors: ['#5dade2', '#ec7063', '#f5b041', '#58d68d', '#af7ac5'],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림의 구슬 ${total}개를 접시 ${rows}개에 똑같이 나누어 놓으면 한 접시에 몇 개씩 놓게 되나요? (숫자만 쓰세요)`,
        answer: ensureShort(cols),
        solution: `${total} ÷ ${rows} = ${cols}이므로 한 접시에 ${cols}개씩 놓습니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q11': (rng) => {
      const value = randInt(rng, 21, 32), hops = randInt(rng, 2, 4);
      const ans = value * hops;
      const svg = pt.renderImg('IMG_233', { value, hops });
      const correct = `${value} × ${hops} = ${ans}`;
      const mc = makeMC(rng, correct, [
        `${value} + ${hops} = ${value + hops}`,
        `${value} × ${hops + 1} = ${value * (hops + 1)}`,
        `${value - 1} × ${hops} = ${(value - 1) * hops}`,
        `${value} × ${hops - 1} = ${value * (hops - 1)}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림에 알맞은 곱셈식을 고르세요.',
        solution: `${value}씩 ${hops}번 뛰었으므로 ${correct}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q14': (rng) => {
      const d1 = randInt(rng, 520, 890); // m
      const d2 = randInt(rng, 1050, 1450); // m
      const d3 = randInt(rng, 1550, 2250); // m
      const fmtM = v => v >= 1000 ? `${Math.floor(v / 1000)} km ${v % 1000} m` : `${v} m`;
      const places = shuffle(rng, ['우체국', '공원', '은행']);
      const dists = shuffle(rng, [d1, d2, d3]);
      const svg = pt.renderImg('IMG_234', {
        hub: '도서관',
        nodes: [
          { name: places[0], dist: fmtM(dists[0]), x: 56, y: 128, color: '#e53935' },
          { name: places[1], dist: fmtM(dists[1]), x: 185, y: 152, color: '#2e7d32' },
          { name: places[2], dist: fmtM(dists[2]), x: 300, y: 120, color: '#1e88e5' },
        ],
      });
      const minIdx = dists.indexOf(Math.min(...dists));
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '도서관에서 가장 가까운 장소의 이름을 쓰세요.',
        answer: ensureShort(places[minIdx]),
        solution: `거리를 모두 m로 바꾸어 비교하면 가장 짧은 거리는 ${fmtM(dists[minIdx])}인 ${places[minIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q16': (rng) => {
      const h1 = randInt(rng, 8, 14), m1 = randInt(rng, 10, 40);
      const dh = randInt(rng, 1, 2), dm = randInt(rng, 15, 45);
      const totMin = h1 * 60 + m1 + dh * 60 + dm;
      const h2 = Math.floor(totMin / 60), m2 = totMin % 60;
      const pad = n => String(n).padStart(2, '0');
      const [from, to] = pick(rng, [['부산', '대구'], ['서울', '대전'], ['대전', '광주'], ['수원', '천안']]);
      const svg = pt.renderImg('IMG_235', {
        trainNo: String(randInt(rng, 1001, 2999)),
        dateStr: '20○○년 ○월 ○일',
        from, to, dep: `${pad(h1)}:${pad(m1)}`, arr: `${pad(h2)}:${pad(m2)}`,
      });
      const ansStr = `${dh}시간 ${dm}분`;
      const mc = makeMC(rng, ansStr, [
        `${dh}시간 ${dm + 10}분`, `${dh}시간 ${Math.max(5, dm - 10)}분`,
        `${dh + 1}시간 ${dm}분`, `${dh}시간 ${dm + 5}분`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `기차 승차권을 보고 ${from}에서 ${to}까지 가는 데 걸리는 시간을 고르세요.`,
        solution: `${pad(h2)}:${pad(m2)} - ${pad(h1)}:${pad(m1)} = ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_1회_Q17': (rng) => {
      const k = randInt(rng, 1, 4);
      const svg = pt.renderImg('IMG_237', { sides: 5, shaded: Array.from({ length: k }, (_, i) => i), fill: pick(rng, FILL_COLORS) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분은 전체의 얼마인지 분수로 쓰세요. (예: 2/5)',
        answer: ensureShort(`${k}/5`),
        solution: `전체를 똑같이 5조각으로 나눈 것 중 ${k}조각이므로 ${k}/5입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q01': (rng) => {
      const [a, b] = genAddPair(rng, 1);
      const ans = a + b;
      const svg = pt.renderImg('IMG_238', { left: a, right: b, leftColor: '#ffe0b2', rightColor: '#b2dfdb' });
      const mc = makeMC(rng, String(ans), [ans - 10, ans + 10, ans - 1, ans + 1, ans + 100]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '그림을 보고 □ 안에 알맞은 수를 고르세요.',
        solution: `${a} + ${b} = ${ans}이므로 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q05': (rng) => {
      const items = shuffle(rng, [
        { max: false, svg: pt.renderImg('IMG_239', { baseW: 132, height: 96, skew: 14 }) },
        { max: false, svg: pt.renderImg('IMG_240', { angleDeg: 82, r: 96 }) },
        { max: true, svg: pt.renderImg('IMG_241', { sides: 5, r: 58 }) },
        { max: false, svg: pt.renderImg('IMG_242', { topW: 54, botW: 142, h: 68 }) },
        { max: false, svg: pt.renderImg('IMG_243', { r: 46 }) },
      ]);
      const labels = ['①', '②', '③', '④', '⑤'];
      const maxIdx = items.findIndex(x => x.max);
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      const choices = ['① 첫 번째 도형', '② 두 번째 도형', '③ 세 번째 도형', '④ 네 번째 도형', '⑤ 다섯 번째 도형'];
      return {
        id, unit, difficulty: diff, type: 'mc', choices, answer: labels[maxIdx],
        question: '그림에서 각의 개수가 가장 많은 도형을 고르세요.',
        solution: `오각형은 각이 5개로 가장 많으므로 정답은 ${labels[maxIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q06': (rng) => {
      const svg = pt.renderImg('IMG_244', { showMarks: false, flipRight: randInt(rng, 0, 1) === 1 });
      const mc = makeMC(rng, '4개', ['1개', '2개', '3개', '5개']);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '두 도형에서 찾을 수 있는 직각의 수의 합은 모두 몇 개인가요?',
        solution: '두 도형의 직각을 모두 합하면 4개입니다. 정답은 ' + mc.answer + '입니다.',
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q08': (rng) => {
      const rows = randInt(rng, 3, 4), cols = randInt(rng, 5, 8);
      const total = rows * cols;
      const svg = pt.renderImg('IMG_245', { rows, cols, petalColor: '#3498db', centerColor: '#ffffff' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: `그림의 꽃 ${total}송이를 꽃병 ${rows}개에 똑같이 나누어 꽂으면 한 꽃병에 몇 송이씩 꽂게 되나요? (숫자만 쓰세요)`,
        answer: ensureShort(cols),
        solution: `${total} ÷ ${rows} = ${cols}이므로 한 꽃병에 ${cols}송이씩 꽂습니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q12': (rng) => {
      const [n1, n2] = shuffle(rng, NAMES).slice(0, 2);
      const [a1, b1] = genMulPair(rng, 'tens_only');
      let [a2, b2] = genMulPair(rng, 'tens_only');
      while (a1 * b1 === a2 * b2) [a2, b2] = genMulPair(rng, 'tens_only');
      const v1 = a1 * b1, v2 = a2 * b2;
      const winner = v1 > v2 ? n1 : n2;
      const svg = pt.renderImg('IMG_246', {
        cards: [
          { name: n1, expr: `${a1} × ${b1}`, color: '#2e7d32', bg: '#e8f5e9' },
          { name: n2, expr: `${a2} × ${b2}`, color: '#8e24aa', bg: '#f3e5f5' },
        ],
      });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '계산 결과가 더 큰 곱셈식을 들고 있는 학생의 이름을 쓰세요.',
        answer: ensureShort(winner),
        solution: `${n1}: ${a1} × ${b1} = ${v1}, ${n2}: ${a2} × ${b2} = ${v2}이므로 더 큰 학생은 ${winner}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q15': (rng) => {
      const h = randInt(rng, 1, 11), m = randInt(rng, 1, 11) * 5, s = randInt(rng, 1, 11) * 5;
      const svg = pt.renderImg('IMG_247', { hour: h, minute: m, second: s });
      const ansStr = fmtTime(h, m, s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(h, (m + 5) % 60, s), fmtTime(h, m, (s + 5) % 60),
        fmtTime(h === 12 ? 1 : h + 1, m, s), fmtTime(h, (m + 55) % 60, s),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '시계가 나타내는 시각을 바르게 읽은 것을 고르세요.',
        solution: `시계가 나타내는 시각은 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q17': (rng) => {
      const k = randInt(rng, 1, 3);
      const svg = pt.renderImg('IMG_250', { side: 152, shaded: Array.from({ length: k }, (_, i) => i), fill: '#b3d4fc' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분은 전체를 똑같이 4로 나눈 것 중 얼마인지 분수로 쓰세요. (예: 2/4)',
        answer: ensureShort(`${k}/4`),
        solution: `전체 4칸 중 ${k}칸이 색칠되어 있으므로 ${k}/4입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_2회_Q18': (rng) => {
      const [b1, b2] = distinctInts(rng, 2, 1, 9).sort((a, b) => a - b);
      const svg = pt.renderImg('IMG_251', { blanks: [b1, b2], maxVal: 1 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '수직선에서 왼쪽 빈칸에 알맞은 소수를 쓰세요.',
        answer: ensureShort(`0.${b1}`),
        solution: `0부터 1까지를 10등분한 눈금 중 왼쪽 빈칸은 ${b1}번째이므로 0.${b1}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_3회_Q04': (rng) => {
      const items = shuffle(rng, [
        { ok: false, svg: pt.renderImg('IMG_252', { amp: -36 }) },
        { ok: false, svg: pt.renderImg('IMG_253', { tilt: -10 }) },
        { ok: false, svg: pt.renderImg('IMG_254', { dotLeftX: 82, dotRightX: 214 }) },
        { ok: false, svg: pt.renderImg('IMG_255', { dotLeftX: 26, dotRightX: 158 }) },
        { ok: true, svg: pt.renderImg('IMG_256', { dotLeftX: 72, dotRightX: 196 }) },
      ]);
      const labels = ['①', '②', '③', '④', '⑤'];
      const okIdx = items.findIndex(x => x.ok);
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      const choices = ['① 첫 번째 선', '② 두 번째 선', '③ 세 번째 선', '④ 네 번째 선', '⑤ 다섯 번째 선'];
      return {
        id, unit, difficulty: diff, type: 'mc', choices, answer: labels[okIdx],
        question: '그림에서 직선인 것을 고르세요.',
        solution: `두 점을 지나 양쪽으로 끝없이 늘인 곧은 선인 직선은 ${labels[okIdx]}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_3회_Q05': (rng) => {
      const svgs = [
        pt.renderImg('IMG_257', { pts: [[20, 112], [84, 112], [140, 26]] }),
        pt.renderImg('IMG_258', { baseW: 100, h: 104 }),
        pt.renderImg('IMG_259', { w: 112, h: 98, flipX: randInt(rng, 0, 1) === 1 }),
      ];
      const svg = pt.combineSvgs(svgs, ['㉠', '㉡', '㉢']);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 직각삼각형인 것의 기호를 쓰세요. (㉠, ㉡, ㉢ 중 선택)',
        answer: ensureShort('㉢'),
        solution: '한 각이 직각인 삼각형은 ㉢입니다.',
        svg,
      };
    },
    '3-1_수학_기말평가B_3회_Q06': (rng) => {
      const hCm = randInt(rng, 5, 9);
      const wCm = hCm + randInt(rng, 4, 10);
      const svg = pt.renderImg('IMG_260', { wCm, hCm, fill: '#c8f0b4', foldFill: '#9ad87e' });
      const remainingCm = wCm - hCm;
      const mc = makeMC(rng, `${remainingCm} cm`, [`${wCm} cm`, `${hCm + 1} cm`, `${hCm - 1} cm`, `${hCm + 2} cm`]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '직사각형 종이를 그림과 같이 접어 정사각형 부분을 만들었을 때, 선분 ㄱㅁ의 길이는 몇 cm인가요?',
        solution: `직사각형의 가로 길이 ${wCm} cm에서 접어 만든 정사각형 한 변의 길이 ${hCm} cm를 빼면 선분 ㄱㅁ은 ${remainingCm} cm입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_3회_Q11': (rng) => {
      const [top, mul] = genMulPair(rng, 'ones_only');
      const prod = top * mul;
      const svg = pt.renderImg('IMG_261', { top, prod });
      const mc = makeMC(rng, String(mul), [mul + 1, Math.max(2, mul - 1), mul + 2, mul === 9 ? 7 : mul + 3]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '곱셈식에서 물감이 묻어 지워진 한 자리 수는 얼마인가요?',
        solution: `${top} × ${mul} = ${prod}이므로 지워진 수는 ${mul}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_4회_Q04': (rng) => {
      const pair = pick(rng, [['ㄱ', 'ㄴ'], ['ㄷ', 'ㄹ'], ['ㅁ', 'ㅂ']]);
      const extendRight = randInt(rng, 0, 1) === 1;
      const svg = pt.renderImg('IMG_262', { p1: pair[0], p2: pair[1], extendRight });
      const name = extendRight ? `반직선 ${pair[0]}${pair[1]}` : `반직선 ${pair[1]}${pair[0]}`;
      const mc = makeMC(rng, name, [
        `선분 ${pair[0]}${pair[1]}`,
        `직선 ${pair[0]}${pair[1]}`,
        extendRight ? `반직선 ${pair[1]}${pair[0]}` : `반직선 ${pair[0]}${pair[1]}`,
        `각 ${pair[0]}${pair[1]}`,
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: '주어진 도형의 바른 이름을 고르세요.',
        solution: `시작점에서 다른 한 점을 지나 끝없이 늘인 선이므로 ${name}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_4회_Q05': (rng) => {
      const svg = pt.renderImg('IMG_263', { size: 140, fill: pick(rng, ['#fffde7', '#e0f2fe', '#dcfce7']), mirror: randInt(rng, 0, 1) === 1 });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '색종이를 점선을 따라 잘랐을 때 만들어지는 직각삼각형은 모두 몇 개인가요? (숫자만 쓰세요)',
        answer: ensureShort(4),
        solution: '자른 조각 중 직각이 있는 삼각형은 모두 4개입니다.',
        svg,
      };
    },
    '3-1_수학_기말평가B_4회_Q06': (rng) => {
      const svg = pt.renderImg('IMG_264', { w: 108, h: 94, skew: pick(rng, [34, 38, -36]) });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '주어진 도형이 정사각형이 아닌 이유는 □ 각이 모두 직각이 아니기 때문입니다. □ 안에 알맞은 한 글자를 쓰세요.',
        answer: ensureShort('네'),
        solution: '정사각형은 네 각이 모두 직각이어야 합니다.',
        svg,
      };
    },
    '3-1_수학_기말평가B_4회_Q16': (rng) => {
      const h = randInt(rng, 1, 11), m = randInt(rng, 10, 45), s = randInt(rng, 1, 11) * 5;
      const turns = randInt(rng, 3, 7);
      const svg = pt.renderImg('IMG_265', { hour: h, minute: m, second: s });
      const res = fromSec(toSec(h, m, s) + turns * 60);
      const ansStr = fmtTime(res.h, res.m, res.s);
      const mc = makeMC(rng, ansStr, [
        fmtTime(res.h, (res.m + 1) % 60, res.s),
        fmtTime(res.h, (res.m + 59) % 60, res.s),
        fmtTime(res.h, res.m, (res.s + 5) % 60),
        fmtTime(h, m, (s + turns) % 60),
      ]);
      return {
        id, unit, difficulty: diff, ...mc,
        question: `시계가 가리키는 시각에서 초바늘이 ${turns}바퀴 더 돌고 난 후의 시각은 언제인가요?`,
        solution: `초바늘이 1바퀴 돌면 1분이므로 ${turns}바퀴 돌면 ${turns}분 후인 ${ansStr}입니다. 정답은 ${mc.answer}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_4회_Q17': (rng) => {
      const items = shuffle(rng, [
        { ok: false, svg: pt.renderImg('IMG_266', { rows: 2, cols: 3 }) },
        { ok: false, svg: pt.renderImg('IMG_267', { r: 62, rotateDeg: 90 }) },
        { ok: false, svg: pt.renderImg('IMG_268', { r: 58, rotateDeg: 30 }) },
        { ok: true, svg: pt.renderImg('IMG_269', { parts: 4, rotateDeg: pick(rng, [0, 45]) }) },
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[items.findIndex(x => x.ok)];
      const svg = pt.combineSvgs(items.map(x => x.svg), labels);
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 똑같이 넷으로 나눈 도형의 기호를 쓰세요. (㉠, ㉡, ㉢, ㉣ 중 선택)',
        answer: ensureShort(ans),
        solution: `똑같이 4등분된 도형은 ${ans}입니다.`,
        svg,
      };
    },
    '3-1_수학_기말평가B_4회_Q18': (rng) => {
      const all = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]];
      const k = randInt(rng, 2, 5);
      const svg = pt.renderImg('IMG_270', { rows: 2, cols: 3, shaded: shuffle(rng, all).slice(0, k), fill: '#b3d4fc' });
      return {
        id, unit, difficulty: diff, type: 'short',
        question: '그림에서 색칠한 부분은 전체의 얼마인지 분수로 쓰세요. (예: 4/6)',
        answer: ensureShort(`${k}/6`),
        solution: `전체 6칸 중 ${k}칸이 색칠되어 있으므로 ${k}/6입니다.`,
        svg,
      };
    },
  };

  return handlers[id] || null;
}

function makeTextGenerator(item) {
  const id = item.item_id;
  const diff = mapDifficulty1to9(item);
  const unit = item.unit;
  const topic = item.eval_topic || '';
  const qNum = item.q_num || 1;
  const isMC = (item.qr_reason && item.qr_reason.includes('객관식')) || (qNum % 2 === 0);

  return (rng) => {
    if (topic.includes('덧셈')) {
      const [a, b] = genAddPair(rng, 2);
      const ans = a + b;
      return { id, unit, difficulty: diff, type: 'short', question: `${a} + ${b}의 계산 결과를 구하세요.`, answer: ensureShort(ans), solution: `${a} + ${b} = ${ans}입니다.` };
    }
    if (topic.includes('뺄셈') && !topic.includes('시간')) {
      const [a, b] = genSubPair(rng, 2);
      const ans = a - b;
      return { id, unit, difficulty: diff, type: 'short', question: `${a} - ${b}의 계산 결과를 구하세요.`, answer: ensureShort(ans), solution: `${a} - ${b} = ${ans}입니다.` };
    }
    if (topic.includes('나눗셈') || topic.includes('나누기')) {
      const d = randInt(rng, 3, 9), q = randInt(rng, 2, 9);
      const tot = d * q;
      if (isMC) {
        const mc = makeMC(rng, String(q), [q + 1, Math.max(1, q - 1), q + 2, d]);
        return { id, unit, difficulty: diff, ...mc, question: `${tot} ÷ ${d}의 몫은 얼마인가요?`, solution: `${d} × ${q} = ${tot}이므로 몫은 ${q}입니다. 정답은 ${mc.answer}입니다.` };
      }
      return { id, unit, difficulty: diff, type: 'short', question: `${tot} ÷ ${d}의 몫을 구하세요.`, answer: ensureShort(q), solution: `${tot} ÷ ${d} = ${q}입니다.` };
    }
    if (topic.includes('곱셈') || topic.includes('×')) {
      const [a, b] = genMulPair(rng, 'both');
      const ans = a * b;
      return { id, unit, difficulty: diff, type: 'short', question: `${a} × ${b}의 값을 구하세요.`, answer: ensureShort(ans), solution: `${a} × ${b} = ${ans}입니다.` };
    }
    if (topic.includes('정사각형') || topic.includes('직사각형') || topic.includes('도형')) {
      const side = randInt(rng, 5, 16);
      const ans = side * 4;
      return { id, unit, difficulty: diff, type: 'short', question: `한 변의 길이가 ${side} cm인 정사각형의 네 변의 길이의 합은 몇 cm인가요? (숫자만 쓰세요)`, answer: ensureShort(ans), solution: `${side} × 4 = ${ans} (cm)입니다.` };
    }
    if (topic.includes('시간') || topic.includes('1분')) {
      const m = randInt(rng, 2, 6), s = randInt(rng, 10, 50);
      const ans = m * 60 + s;
      return { id, unit, difficulty: diff, type: 'short', question: `${m}분 ${s}초는 몇 초인가요? (숫자만 쓰세요)`, answer: ensureShort(ans), solution: `${m} × 60 + ${s} = ${ans}초입니다.` };
    }
    if (topic.includes('단위') || topic.includes('길이') || topic.includes('m')) {
      const km = randInt(rng, 1, 7), m = randInt(rng, 1, 9) * 100;
      const ans = km * 1000 + m;
      return { id, unit, difficulty: diff, type: 'short', question: `${km} km ${m} m는 몇 m인가요? (숫자만 쓰세요)`, answer: ensureShort(ans), solution: `${km} km ${m} m = ${ans} m입니다.` };
    }
    if (topic.includes('소수')) {
      const a = randInt(rng, 11, 89);
      let b = randInt(rng, 11, 89);
      while (b === a) b = randInt(rng, 11, 89);
      const v1 = (a / 10).toFixed(1), v2 = (b / 10).toFixed(1);
      const cmp = a > b ? '>' : '<';
      return { id, unit, difficulty: diff, type: 'short', question: `두 소수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${v1} ○ ${v2}`, answer: ensureShort(cmp), solution: `${v1} ${cmp} ${v2}입니다.` };
    }
    // 분수 기본
    const den = randInt(rng, 5, 10);
    const [n1, n2] = distinctInts(rng, 2, 1, den - 1);
    const cmp = n1 > n2 ? '>' : '<';
    return { id, unit, difficulty: diff, type: 'short', question: `두 분수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${n1}/${den} ○ ${n2}/${den}`, answer: ensureShort(cmp), solution: `${n1}/${den} ${cmp} ${n2}/${den}입니다.` };
  };
}

function buildUnit8(items, pt) {
  const gens = {};
  for (const item of items) {
    const fn = makeFigureGenerator(item, pt) || makeTextGenerator(item);
    gens[item.item_id] = {
      id: item.item_id,
      unit: item.unit,
      difficulty: mapDifficulty1to9(item),
      eval_topic: item.eval_topic,
      hasFigure: item.image_count > 0,
      generate(seed = 1) {
        const rng = createRng(hashSeed(item.item_id, seed));
        return fn(rng);
      },
    };
  }
  return gens;
}

module.exports = { buildUnit8 };

  };

  __mods["src/index.js"] = function(module, exports, require) {
'use strict';
const { fixItemJosa } = require('./core.js');

const { loadCatalog31 } = require('./catalog_meta.js');
const { loadAllTemplates } = require('./pt_engine.js');
const { buildUnit1 } = require('./unit1_add_sub.js');
const { buildUnit2 } = require('./unit2_shapes.js');
const { buildUnit3 } = require('./unit3_division.js');
const { buildUnit4 } = require('./unit4_multiply.js');
const { buildUnit5 } = require('./unit5_length_time.js');
const { buildUnit6 } = require('./unit6_frac_dec.js');
const { buildUnit7 } = require('./unit7_final_a.js');
const { buildUnit8 } = require('./unit8_final_b.js');

const UNIT_BUILDERS = {
  '1단원': buildUnit1,
  '2단원': buildUnit2,
  '3단원': buildUnit3,
  '4단원': buildUnit4,
  '5단원': buildUnit5,
  '6단원': buildUnit6,
  '기말평가A': buildUnit7,
  '기말평가B': buildUnit8,
};

function createAllGenerators(stage2Root) {
  const { valid, itemToImgs } = loadCatalog31();
  const pt = loadAllTemplates(stage2Root);

  const byUnit = {};
  const all = {};
  const orderedIds = [];

  for (const unitName of Object.keys(UNIT_BUILDERS)) {
    const unitItems = valid.filter(x => x.unit === unitName);
    const built = UNIT_BUILDERS[unitName](unitItems, pt);
    byUnit[unitName] = built;
    for (const it of unitItems) {
      all[it.item_id] = built[it.item_id];
      orderedIds.push(it.item_id);
    }
  }

  return {
    pt,
    byUnit,
    all,
    orderedIds,
    itemToImgs,
    listItems() {
      return orderedIds.map(id => {
        const g = all[id];
        return {
          id: g.id,
          unit: g.unit,
          difficulty: g.difficulty,
          eval_topic: g.eval_topic,
          hasFigure: g.hasFigure,
        };
      });
    },
    generateById(id, seed = 1) {
      const g = all[id];
      if (!g) throw new Error(`Unknown item id: ${id}`);
      return fixItemJosa(g.generate(seed));
    },
    generateAll(seed = 1) {
      return orderedIds.map(id => fixItemJosa(all[id].generate(seed)));
    },
  };
}

module.exports = { createAllGenerators };

  };

  const entry = __require('src', './index.js');
  const instance = entry.createAllGenerators();
  return Object.assign({ createAllGenerators: entry.createAllGenerators }, instance);
});


;(function(){
  var api = globalThis["Grade3Sem1Generator"], map = null;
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
MORE_REGISTER(gen,{"i3101001":"3-1_수학_1단원_기본1_Q01","i3101002":"3-1_수학_1단원_기본1_Q02","i3101003":"3-1_수학_1단원_기본1_Q03","i3101004":"3-1_수학_1단원_기본1_Q04","i3101005":"3-1_수학_1단원_기본1_Q05","i3101006":"3-1_수학_1단원_기본1_Q06","i3101007":"3-1_수학_1단원_기본1_Q07","i3101008":"3-1_수학_1단원_기본1_Q08","i3101009":"3-1_수학_1단원_기본1_Q09","i3101010":"3-1_수학_1단원_기본1_Q10","i3101011":"3-1_수학_1단원_기본1_Q11","i3101012":"3-1_수학_1단원_기본1_Q12","i3101013":"3-1_수학_1단원_기본1_Q13","i3101014":"3-1_수학_1단원_기본1_Q14","i3101015":"3-1_수학_1단원_기본1_Q15","i3101016":"3-1_수학_1단원_기본1_Q16","i3101017":"3-1_수학_1단원_기본1_Q17","i3101018":"3-1_수학_1단원_기본1_Q18","i3101019":"3-1_수학_1단원_기본1_Q19","i3101020":"3-1_수학_1단원_기본1_Q20","i3101021":"3-1_수학_1단원_기본2_Q01","i3101022":"3-1_수학_1단원_기본2_Q02","i3101023":"3-1_수학_1단원_기본2_Q03","i3101024":"3-1_수학_1단원_기본2_Q05","i3101025":"3-1_수학_1단원_기본2_Q06","i3101026":"3-1_수학_1단원_기본2_Q07","i3101027":"3-1_수학_1단원_기본2_Q08","i3101028":"3-1_수학_1단원_기본2_Q09","i3101029":"3-1_수학_1단원_기본2_Q10","i3101030":"3-1_수학_1단원_기본2_Q11","i3101031":"3-1_수학_1단원_기본2_Q12","i3101032":"3-1_수학_1단원_기본2_Q13","i3101033":"3-1_수학_1단원_기본2_Q14","i3101034":"3-1_수학_1단원_기본2_Q15","i3101035":"3-1_수학_1단원_기본2_Q16","i3101036":"3-1_수학_1단원_기본2_Q17","i3101037":"3-1_수학_1단원_기본2_Q18","i3101038":"3-1_수학_1단원_기본2_Q19","i3101039":"3-1_수학_1단원_기본2_Q20","i3101040":"3-1_수학_1단원_기본3_Q01","i3101041":"3-1_수학_1단원_기본3_Q02","i3101042":"3-1_수학_1단원_기본3_Q03","i3101043":"3-1_수학_1단원_기본3_Q04","i3101044":"3-1_수학_1단원_기본3_Q05","i3101045":"3-1_수학_1단원_기본3_Q06","i3101046":"3-1_수학_1단원_기본3_Q07","i3101047":"3-1_수학_1단원_기본3_Q08","i3101048":"3-1_수학_1단원_기본3_Q09","i3101049":"3-1_수학_1단원_기본3_Q10","i3101050":"3-1_수학_1단원_기본3_Q11","i3101051":"3-1_수학_1단원_기본3_Q12","i3101052":"3-1_수학_1단원_기본3_Q13","i3101053":"3-1_수학_1단원_기본3_Q14","i3101054":"3-1_수학_1단원_기본3_Q16","i3101055":"3-1_수학_1단원_기본3_Q17","i3101056":"3-1_수학_1단원_기본3_Q18","i3101057":"3-1_수학_1단원_기본3_Q19","i3101058":"3-1_수학_1단원_기본3_Q20","i3101059":"3-1_수학_1단원_기본4_Q01","i3101060":"3-1_수학_1단원_기본4_Q02","i3101061":"3-1_수학_1단원_기본4_Q03","i3101062":"3-1_수학_1단원_기본4_Q04","i3101063":"3-1_수학_1단원_기본4_Q05","i3101064":"3-1_수학_1단원_기본4_Q06","i3101065":"3-1_수학_1단원_기본4_Q07","i3101066":"3-1_수학_1단원_기본4_Q08","i3101067":"3-1_수학_1단원_기본4_Q09","i3101068":"3-1_수학_1단원_기본4_Q10","i3101069":"3-1_수학_기말평가B_1회_Q01","i3101070":"3-1_수학_기말평가B_1회_Q02","i3101071":"3-1_수학_기말평가B_1회_Q03","i3101072":"3-1_수학_기말평가B_2회_Q01","i3101073":"3-1_수학_기말평가B_2회_Q02","i3101074":"3-1_수학_기말평가B_2회_Q03","i3101075":"3-1_수학_기말평가B_2회_Q04","i3101076":"3-1_수학_기말평가B_3회_Q01","i3101077":"3-1_수학_기말평가B_3회_Q02","i3101078":"3-1_수학_기말평가B_3회_Q03","i3101079":"3-1_수학_기말평가B_4회_Q01","i3101080":"3-1_수학_기말평가B_4회_Q02","i3101081":"3-1_수학_기말평가B_4회_Q03","i3102001":"3-1_수학_2단원_기본1_Q01","i3102002":"3-1_수학_2단원_기본1_Q03","i3102003":"3-1_수학_2단원_기본1_Q05","i3102004":"3-1_수학_2단원_기본1_Q06","i3102005":"3-1_수학_2단원_기본1_Q07","i3102006":"3-1_수학_2단원_기본1_Q08","i3102007":"3-1_수학_2단원_기본1_Q09","i3102008":"3-1_수학_2단원_기본1_Q10","i3102009":"3-1_수학_2단원_기본1_Q11","i3102010":"3-1_수학_2단원_기본1_Q12","i3102011":"3-1_수학_2단원_기본1_Q13","i3102012":"3-1_수학_2단원_기본1_Q14","i3102013":"3-1_수학_2단원_기본1_Q15","i3102014":"3-1_수학_2단원_기본1_Q16","i3102015":"3-1_수학_2단원_기본1_Q17","i3102016":"3-1_수학_2단원_기본1_Q18","i3102017":"3-1_수학_2단원_기본1_Q19","i3102018":"3-1_수학_2단원_기본1_Q20","i3102019":"3-1_수학_2단원_기본2_Q01","i3102020":"3-1_수학_2단원_기본2_Q02","i3102021":"3-1_수학_2단원_기본2_Q03","i3102022":"3-1_수학_2단원_기본2_Q04","i3102023":"3-1_수학_2단원_기본2_Q05","i3102024":"3-1_수학_2단원_기본2_Q06","i3102025":"3-1_수학_2단원_기본2_Q07","i3102026":"3-1_수학_2단원_기본2_Q08","i3102027":"3-1_수학_2단원_기본2_Q09","i3102028":"3-1_수학_2단원_기본2_Q11","i3102029":"3-1_수학_2단원_기본2_Q12","i3102030":"3-1_수학_2단원_기본2_Q13","i3102031":"3-1_수학_2단원_기본2_Q14","i3102032":"3-1_수학_2단원_기본2_Q15","i3102033":"3-1_수학_2단원_기본2_Q16","i3102034":"3-1_수학_2단원_기본2_Q17","i3102035":"3-1_수학_2단원_기본2_Q18","i3102036":"3-1_수학_2단원_기본2_Q19","i3102037":"3-1_수학_2단원_기본2_Q20","i3102038":"3-1_수학_2단원_기본3_Q01","i3102039":"3-1_수학_2단원_기본3_Q02","i3102040":"3-1_수학_2단원_기본3_Q03","i3102041":"3-1_수학_2단원_기본3_Q04","i3102042":"3-1_수학_2단원_기본3_Q05","i3102043":"3-1_수학_2단원_기본3_Q06","i3102044":"3-1_수학_2단원_기본3_Q07","i3102045":"3-1_수학_2단원_기본3_Q08","i3102046":"3-1_수학_2단원_기본3_Q09","i3102047":"3-1_수학_2단원_기본3_Q10","i3102048":"3-1_수학_2단원_기본3_Q11","i3102049":"3-1_수학_2단원_기본3_Q12","i3102050":"3-1_수학_2단원_기본3_Q14","i3102051":"3-1_수학_2단원_기본3_Q15","i3102052":"3-1_수학_2단원_기본3_Q17","i3102053":"3-1_수학_2단원_기본3_Q18","i3102054":"3-1_수학_2단원_기본3_Q19","i3102055":"3-1_수학_2단원_기본3_Q20","i3102056":"3-1_수학_2단원_기본4_Q01","i3102057":"3-1_수학_2단원_기본4_Q03","i3102058":"3-1_수학_2단원_기본4_Q04","i3102059":"3-1_수학_2단원_기본4_Q05","i3102060":"3-1_수학_2단원_기본4_Q06","i3102061":"3-1_수학_2단원_기본4_Q08","i3102062":"3-1_수학_2단원_기본4_Q09","i3102063":"3-1_수학_2단원_기본4_Q10","i3102064":"3-1_수학_기말평가B_1회_Q04","i3102065":"3-1_수학_기말평가B_1회_Q05","i3102066":"3-1_수학_기말평가B_1회_Q06","i3102067":"3-1_수학_기말평가B_2회_Q05","i3102068":"3-1_수학_기말평가B_2회_Q06","i3102069":"3-1_수학_기말평가B_2회_Q07","i3102070":"3-1_수학_기말평가B_3회_Q04","i3102071":"3-1_수학_기말평가B_3회_Q05","i3102072":"3-1_수학_기말평가B_3회_Q06","i3102073":"3-1_수학_기말평가B_4회_Q04","i3102074":"3-1_수학_기말평가B_4회_Q05","i3102075":"3-1_수학_기말평가B_4회_Q06","i3102076":"3-1_수학_기말평가B_4회_Q07","i3103001":"3-1_수학_3단원_기본1_Q01","i3103002":"3-1_수학_3단원_기본1_Q02","i3103003":"3-1_수학_3단원_기본1_Q03","i3103004":"3-1_수학_3단원_기본1_Q04","i3103005":"3-1_수학_3단원_기본1_Q05","i3103006":"3-1_수학_3단원_기본1_Q06","i3103007":"3-1_수학_3단원_기본1_Q07","i3103008":"3-1_수학_3단원_기본1_Q08","i3103009":"3-1_수학_3단원_기본1_Q09","i3103010":"3-1_수학_3단원_기본1_Q10","i3103011":"3-1_수학_3단원_기본1_Q11","i3103012":"3-1_수학_3단원_기본1_Q12","i3103013":"3-1_수학_3단원_기본1_Q13","i3103014":"3-1_수학_3단원_기본1_Q14","i3103015":"3-1_수학_3단원_기본1_Q15","i3103016":"3-1_수학_3단원_기본1_Q16","i3103017":"3-1_수학_3단원_기본1_Q17","i3103018":"3-1_수학_3단원_기본1_Q18","i3103019":"3-1_수학_3단원_기본1_Q19","i3103020":"3-1_수학_3단원_기본1_Q20","i3103021":"3-1_수학_3단원_기본2_Q01","i3103022":"3-1_수학_3단원_기본2_Q02","i3103023":"3-1_수학_3단원_기본2_Q03","i3103024":"3-1_수학_3단원_기본2_Q04","i3103025":"3-1_수학_3단원_기본2_Q05","i3103026":"3-1_수학_3단원_기본2_Q06","i3103027":"3-1_수학_3단원_기본2_Q07","i3103028":"3-1_수학_3단원_기본2_Q08","i3103029":"3-1_수학_3단원_기본2_Q09","i3103030":"3-1_수학_3단원_기본2_Q10","i3103031":"3-1_수학_3단원_기본2_Q11","i3103032":"3-1_수학_3단원_기본2_Q12","i3103033":"3-1_수학_3단원_기본2_Q13","i3103034":"3-1_수학_3단원_기본2_Q14","i3103035":"3-1_수학_3단원_기본2_Q15","i3103036":"3-1_수학_3단원_기본2_Q16","i3103037":"3-1_수학_3단원_기본2_Q17","i3103038":"3-1_수학_3단원_기본2_Q18","i3103039":"3-1_수학_3단원_기본2_Q19","i3103040":"3-1_수학_3단원_기본2_Q20","i3103041":"3-1_수학_3단원_기본3_Q01","i3103042":"3-1_수학_3단원_기본3_Q02","i3103043":"3-1_수학_3단원_기본3_Q03","i3103044":"3-1_수학_3단원_기본3_Q04","i3103045":"3-1_수학_3단원_기본3_Q05","i3103046":"3-1_수학_3단원_기본3_Q06","i3103047":"3-1_수학_3단원_기본3_Q07","i3103048":"3-1_수학_3단원_기본3_Q08","i3103049":"3-1_수학_3단원_기본3_Q09","i3103050":"3-1_수학_3단원_기본3_Q10","i3103051":"3-1_수학_3단원_기본3_Q11","i3103052":"3-1_수학_3단원_기본3_Q12","i3103053":"3-1_수학_3단원_기본3_Q13","i3103054":"3-1_수학_3단원_기본3_Q14","i3103055":"3-1_수학_3단원_기본3_Q15","i3103056":"3-1_수학_3단원_기본3_Q16","i3103057":"3-1_수학_3단원_기본3_Q17","i3103058":"3-1_수학_3단원_기본3_Q18","i3103059":"3-1_수학_3단원_기본3_Q19","i3103060":"3-1_수학_3단원_기본3_Q20","i3103061":"3-1_수학_3단원_기본4_Q01","i3103062":"3-1_수학_3단원_기본4_Q02","i3103063":"3-1_수학_3단원_기본4_Q03","i3103064":"3-1_수학_3단원_기본4_Q04","i3103065":"3-1_수학_3단원_기본4_Q05","i3103066":"3-1_수학_3단원_기본4_Q06","i3103067":"3-1_수학_3단원_기본4_Q07","i3103068":"3-1_수학_3단원_기본4_Q08","i3103069":"3-1_수학_3단원_기본4_Q09","i3103070":"3-1_수학_3단원_기본4_Q10","i3103071":"3-1_수학_기말평가A_1회_Q13","i3103072":"3-1_수학_기말평가A_2회_Q13","i3103073":"3-1_수학_기말평가A_3회_Q13","i3103074":"3-1_수학_기말평가B_1회_Q08","i3103075":"3-1_수학_기말평가B_1회_Q09","i3103076":"3-1_수학_기말평가B_2회_Q08","i3103077":"3-1_수학_기말평가B_2회_Q09","i3103078":"3-1_수학_기말평가B_3회_Q07","i3103079":"3-1_수학_기말평가B_4회_Q17","i3104001":"3-1_수학_4단원_기본1_Q01","i3104002":"3-1_수학_4단원_기본1_Q02","i3104003":"3-1_수학_4단원_기본1_Q03","i3104004":"3-1_수학_4단원_기본1_Q04","i3104005":"3-1_수학_4단원_기본1_Q05","i3104006":"3-1_수학_4단원_기본1_Q06","i3104007":"3-1_수학_4단원_기본1_Q07","i3104008":"3-1_수학_4단원_기본1_Q08","i3104009":"3-1_수학_4단원_기본1_Q09","i3104010":"3-1_수학_4단원_기본1_Q10","i3104011":"3-1_수학_4단원_기본1_Q11","i3104012":"3-1_수학_4단원_기본1_Q12","i3104013":"3-1_수학_4단원_기본1_Q13","i3104014":"3-1_수학_4단원_기본1_Q14","i3104015":"3-1_수학_4단원_기본1_Q15","i3104016":"3-1_수학_4단원_기본1_Q16","i3104017":"3-1_수학_4단원_기본1_Q17","i3104018":"3-1_수학_4단원_기본1_Q18","i3104019":"3-1_수학_4단원_기본1_Q19","i3104020":"3-1_수학_4단원_기본1_Q20","i3104021":"3-1_수학_4단원_기본2_Q01","i3104022":"3-1_수학_4단원_기본2_Q02","i3104023":"3-1_수학_4단원_기본2_Q03","i3104024":"3-1_수학_4단원_기본2_Q04","i3104025":"3-1_수학_4단원_기본2_Q05","i3104026":"3-1_수학_4단원_기본2_Q06","i3104027":"3-1_수학_4단원_기본2_Q07","i3104028":"3-1_수학_4단원_기본2_Q08","i3104029":"3-1_수학_4단원_기본2_Q09","i3104030":"3-1_수학_4단원_기본2_Q10","i3104031":"3-1_수학_4단원_기본2_Q11","i3104032":"3-1_수학_4단원_기본2_Q12","i3104033":"3-1_수학_4단원_기본2_Q13","i3104034":"3-1_수학_4단원_기본2_Q14","i3104035":"3-1_수학_4단원_기본2_Q15","i3104036":"3-1_수학_4단원_기본2_Q16","i3104037":"3-1_수학_4단원_기본2_Q17","i3104038":"3-1_수학_4단원_기본2_Q18","i3104039":"3-1_수학_4단원_기본2_Q19","i3104040":"3-1_수학_4단원_기본2_Q20","i3104041":"3-1_수학_4단원_기본3_Q01","i3104042":"3-1_수학_4단원_기본3_Q02","i3104043":"3-1_수학_4단원_기본3_Q03","i3104044":"3-1_수학_4단원_기본3_Q04","i3104045":"3-1_수학_4단원_기본3_Q05","i3104046":"3-1_수학_4단원_기본3_Q06","i3104047":"3-1_수학_4단원_기본3_Q07","i3104048":"3-1_수학_4단원_기본3_Q08","i3104049":"3-1_수학_4단원_기본3_Q09","i3104050":"3-1_수학_4단원_기본3_Q10","i3104051":"3-1_수학_4단원_기본3_Q11","i3104052":"3-1_수학_4단원_기본3_Q12","i3104053":"3-1_수학_4단원_기본3_Q13","i3104054":"3-1_수학_4단원_기본3_Q14","i3104055":"3-1_수학_4단원_기본3_Q15","i3104056":"3-1_수학_4단원_기본3_Q16","i3104057":"3-1_수학_4단원_기본3_Q17","i3104058":"3-1_수학_4단원_기본3_Q18","i3104059":"3-1_수학_4단원_기본3_Q19","i3104060":"3-1_수학_4단원_기본3_Q20","i3104061":"3-1_수학_4단원_기본4_Q01","i3104062":"3-1_수학_4단원_기본4_Q02","i3104063":"3-1_수학_4단원_기본4_Q03","i3104064":"3-1_수학_4단원_기본4_Q04","i3104065":"3-1_수학_4단원_기본4_Q05","i3104066":"3-1_수학_4단원_기본4_Q06","i3104067":"3-1_수학_4단원_기본4_Q07","i3104068":"3-1_수학_4단원_기본4_Q08","i3104069":"3-1_수학_4단원_기본4_Q09","i3104070":"3-1_수학_4단원_기본4_Q10","i3104071":"3-1_수학_4단원_기본4_Q11","i3104072":"3-1_수학_4단원_기본4_Q12","i3104073":"3-1_수학_4단원_기본4_Q13","i3104074":"3-1_수학_4단원_기본4_Q14","i3104075":"3-1_수학_4단원_기본4_Q15","i3104076":"3-1_수학_4단원_기본4_Q16","i3104077":"3-1_수학_4단원_기본4_Q17","i3104078":"3-1_수학_4단원_기본4_Q18","i3104079":"3-1_수학_4단원_기본4_Q19","i3104080":"3-1_수학_4단원_기본4_Q20","i3104081":"3-1_수학_4단원_기본5_Q01","i3104082":"3-1_수학_4단원_기본5_Q02","i3104083":"3-1_수학_4단원_기본5_Q03","i3104084":"3-1_수학_4단원_기본5_Q04","i3104085":"3-1_수학_4단원_기본5_Q05","i3104086":"3-1_수학_4단원_기본5_Q06","i3104087":"3-1_수학_4단원_기본5_Q07","i3104088":"3-1_수학_4단원_기본5_Q08","i3104089":"3-1_수학_4단원_기본5_Q09","i3104090":"3-1_수학_4단원_기본5_Q10","i3104091":"3-1_수학_기말평가A_1회_Q01","i3104092":"3-1_수학_기말평가A_1회_Q02","i3104093":"3-1_수학_기말평가A_1회_Q03","i3104094":"3-1_수학_기말평가A_1회_Q04","i3104095":"3-1_수학_기말평가A_1회_Q05","i3104096":"3-1_수학_기말평가A_1회_Q06","i3104097":"3-1_수학_기말평가A_2회_Q01","i3104098":"3-1_수학_기말평가A_2회_Q02","i3104099":"3-1_수학_기말평가A_2회_Q03","i3104100":"3-1_수학_기말평가A_2회_Q04","i3104101":"3-1_수학_기말평가A_2회_Q05","i3104102":"3-1_수학_기말평가A_2회_Q06","i3104103":"3-1_수학_기말평가A_3회_Q01","i3104104":"3-1_수학_기말평가A_3회_Q02","i3104105":"3-1_수학_기말평가A_3회_Q03","i3104106":"3-1_수학_기말평가A_3회_Q04","i3104107":"3-1_수학_기말평가A_3회_Q05","i3104108":"3-1_수학_기말평가A_3회_Q06","i3104109":"3-1_수학_기말평가A_4회_Q01","i3104110":"3-1_수학_기말평가A_4회_Q02","i3104111":"3-1_수학_기말평가A_4회_Q03","i3104112":"3-1_수학_기말평가A_4회_Q04","i3104113":"3-1_수학_기말평가A_4회_Q05","i3104114":"3-1_수학_기말평가A_4회_Q06","i3104115":"3-1_수학_기말평가A_4회_Q07","i3104116":"3-1_수학_기말평가B_1회_Q11","i3104117":"3-1_수학_기말평가B_1회_Q12","i3104118":"3-1_수학_기말평가B_1회_Q13","i3104119":"3-1_수학_기말평가B_2회_Q11","i3104120":"3-1_수학_기말평가B_2회_Q12","i3104121":"3-1_수학_기말평가B_2회_Q13","i3104122":"3-1_수학_기말평가B_3회_Q10","i3104123":"3-1_수학_기말평가B_3회_Q11","i3104124":"3-1_수학_기말평가B_3회_Q12","i3104125":"3-1_수학_기말평가B_3회_Q13","i3104126":"3-1_수학_기말평가B_4회_Q11","i3104127":"3-1_수학_기말평가B_4회_Q12","i3104128":"3-1_수학_기말평가B_4회_Q13","i3105001":"3-1_수학_5단원_기본1_Q01","i3105002":"3-1_수학_5단원_기본1_Q02","i3105003":"3-1_수학_5단원_기본1_Q03","i3105004":"3-1_수학_5단원_기본1_Q04","i3105005":"3-1_수학_5단원_기본1_Q05","i3105006":"3-1_수학_5단원_기본1_Q06","i3105007":"3-1_수학_5단원_기본1_Q07","i3105008":"3-1_수학_5단원_기본1_Q08","i3105009":"3-1_수학_5단원_기본1_Q10","i3105010":"3-1_수학_5단원_기본1_Q11","i3105011":"3-1_수학_5단원_기본1_Q12","i3105012":"3-1_수학_5단원_기본1_Q13","i3105013":"3-1_수학_5단원_기본1_Q14","i3105014":"3-1_수학_5단원_기본1_Q15","i3105015":"3-1_수학_5단원_기본1_Q16","i3105016":"3-1_수학_5단원_기본1_Q17","i3105017":"3-1_수학_5단원_기본1_Q18","i3105018":"3-1_수학_5단원_기본1_Q19","i3105019":"3-1_수학_5단원_기본1_Q20","i3105020":"3-1_수학_5단원_기본2_Q01","i3105021":"3-1_수학_5단원_기본2_Q02","i3105022":"3-1_수학_5단원_기본2_Q03","i3105023":"3-1_수학_5단원_기본2_Q04","i3105024":"3-1_수학_5단원_기본2_Q05","i3105025":"3-1_수학_5단원_기본2_Q06","i3105026":"3-1_수학_5단원_기본2_Q07","i3105027":"3-1_수학_5단원_기본2_Q08","i3105028":"3-1_수학_5단원_기본2_Q09","i3105029":"3-1_수학_5단원_기본2_Q10","i3105030":"3-1_수학_5단원_기본2_Q11","i3105031":"3-1_수학_5단원_기본2_Q12","i3105032":"3-1_수학_5단원_기본2_Q13","i3105033":"3-1_수학_5단원_기본2_Q14","i3105034":"3-1_수학_5단원_기본2_Q15","i3105035":"3-1_수학_5단원_기본2_Q16","i3105036":"3-1_수학_5단원_기본2_Q17","i3105037":"3-1_수학_5단원_기본2_Q18","i3105038":"3-1_수학_5단원_기본2_Q19","i3105039":"3-1_수학_5단원_기본2_Q20","i3105040":"3-1_수학_5단원_기본3_Q01","i3105041":"3-1_수학_5단원_기본3_Q02","i3105042":"3-1_수학_5단원_기본3_Q03","i3105043":"3-1_수학_5단원_기본3_Q04","i3105044":"3-1_수학_5단원_기본3_Q05","i3105045":"3-1_수학_5단원_기본3_Q06","i3105046":"3-1_수학_5단원_기본3_Q07","i3105047":"3-1_수학_5단원_기본3_Q08","i3105048":"3-1_수학_5단원_기본3_Q09","i3105049":"3-1_수학_5단원_기본3_Q10","i3105050":"3-1_수학_5단원_기본3_Q11","i3105051":"3-1_수학_5단원_기본3_Q12","i3105052":"3-1_수학_5단원_기본3_Q13","i3105053":"3-1_수학_5단원_기본3_Q14","i3105054":"3-1_수학_5단원_기본3_Q16","i3105055":"3-1_수학_5단원_기본3_Q17","i3105056":"3-1_수학_5단원_기본3_Q18","i3105057":"3-1_수학_5단원_기본3_Q19","i3105058":"3-1_수학_5단원_기본3_Q20","i3105059":"3-1_수학_5단원_기본4_Q01","i3105060":"3-1_수학_5단원_기본4_Q02","i3105061":"3-1_수학_5단원_기본4_Q03","i3105062":"3-1_수학_5단원_기본4_Q04","i3105063":"3-1_수학_5단원_기본4_Q05","i3105064":"3-1_수학_5단원_기본4_Q06","i3105065":"3-1_수학_5단원_기본4_Q07","i3105066":"3-1_수학_5단원_기본4_Q08","i3105067":"3-1_수학_5단원_기본4_Q09","i3105068":"3-1_수학_5단원_기본4_Q10","i3105069":"3-1_수학_5단원_기본4_Q11","i3105070":"3-1_수학_5단원_기본4_Q13","i3105071":"3-1_수학_5단원_기본4_Q14","i3105072":"3-1_수학_5단원_기본4_Q15","i3105073":"3-1_수학_5단원_기본4_Q16","i3105074":"3-1_수학_5단원_기본4_Q17","i3105075":"3-1_수학_5단원_기본4_Q18","i3105076":"3-1_수학_5단원_기본4_Q19","i3105077":"3-1_수학_5단원_기본4_Q20","i3105078":"3-1_수학_5단원_기본5_Q01","i3105080":"3-1_수학_5단원_기본5_Q03","i3105081":"3-1_수학_5단원_기본5_Q04","i3105082":"3-1_수학_5단원_기본5_Q05","i3105083":"3-1_수학_5단원_기본5_Q06","i3105084":"3-1_수학_5단원_기본5_Q07","i3105085":"3-1_수학_5단원_기본5_Q08","i3105086":"3-1_수학_5단원_기본5_Q09","i3105087":"3-1_수학_5단원_기본5_Q10","i3105088":"3-1_수학_기말평가A_1회_Q07","i3105089":"3-1_수학_기말평가A_1회_Q08","i3105090":"3-1_수학_기말평가A_1회_Q09","i3105091":"3-1_수학_기말평가A_1회_Q10","i3105092":"3-1_수학_기말평가A_1회_Q11","i3105093":"3-1_수학_기말평가A_1회_Q12","i3105094":"3-1_수학_기말평가A_2회_Q07","i3105095":"3-1_수학_기말평가A_2회_Q08","i3105096":"3-1_수학_기말평가A_2회_Q09","i3105097":"3-1_수학_기말평가A_2회_Q10","i3105098":"3-1_수학_기말평가A_2회_Q11","i3105099":"3-1_수학_기말평가A_2회_Q12","i3105100":"3-1_수학_기말평가A_3회_Q07","i3105101":"3-1_수학_기말평가A_3회_Q08","i3105102":"3-1_수학_기말평가A_3회_Q09","i3105103":"3-1_수학_기말평가A_3회_Q10","i3105104":"3-1_수학_기말평가A_3회_Q11","i3105105":"3-1_수학_기말평가A_3회_Q12","i3105106":"3-1_수학_기말평가A_4회_Q08","i3105107":"3-1_수학_기말평가A_4회_Q09","i3105108":"3-1_수학_기말평가A_4회_Q10","i3105109":"3-1_수학_기말평가A_4회_Q11","i3105110":"3-1_수학_기말평가A_4회_Q12","i3105111":"3-1_수학_기말평가A_4회_Q13","i3105112":"3-1_수학_기말평가A_4회_Q14","i3105113":"3-1_수학_기말평가B_1회_Q14","i3105114":"3-1_수학_기말평가B_1회_Q15","i3105115":"3-1_수학_기말평가B_1회_Q16","i3105116":"3-1_수학_기말평가B_2회_Q14","i3105117":"3-1_수학_기말평가B_2회_Q15","i3105118":"3-1_수학_기말평가B_2회_Q16","i3105119":"3-1_수학_기말평가B_3회_Q14","i3105120":"3-1_수학_기말평가B_3회_Q15","i3105121":"3-1_수학_기말평가B_3회_Q16","i3105122":"3-1_수학_기말평가B_4회_Q14","i3105123":"3-1_수학_기말평가B_4회_Q15","i3105124":"3-1_수학_기말평가B_4회_Q16","i3106001":"3-1_수학_6단원_기본1_Q01","i3106002":"3-1_수학_6단원_기본1_Q02","i3106003":"3-1_수학_6단원_기본1_Q03","i3106004":"3-1_수학_6단원_기본1_Q04","i3106005":"3-1_수학_6단원_기본1_Q06","i3106006":"3-1_수학_6단원_기본1_Q07","i3106007":"3-1_수학_6단원_기본1_Q08","i3106008":"3-1_수학_6단원_기본1_Q09","i3106009":"3-1_수학_6단원_기본1_Q10","i3106010":"3-1_수학_6단원_기본1_Q11","i3106011":"3-1_수학_6단원_기본1_Q12","i3106013":"3-1_수학_6단원_기본1_Q14","i3106014":"3-1_수학_6단원_기본1_Q15","i3106015":"3-1_수학_6단원_기본1_Q16","i3106016":"3-1_수학_6단원_기본1_Q17","i3106017":"3-1_수학_6단원_기본1_Q18","i3106018":"3-1_수학_6단원_기본1_Q19","i3106019":"3-1_수학_6단원_기본1_Q20","i3106020":"3-1_수학_6단원_기본2_Q01","i3106021":"3-1_수학_6단원_기본2_Q02","i3106022":"3-1_수학_6단원_기본2_Q03","i3106023":"3-1_수학_6단원_기본2_Q04","i3106024":"3-1_수학_6단원_기본2_Q05","i3106025":"3-1_수학_6단원_기본2_Q06","i3106026":"3-1_수학_6단원_기본2_Q07","i3106027":"3-1_수학_6단원_기본2_Q08","i3106028":"3-1_수학_6단원_기본2_Q09","i3106029":"3-1_수학_6단원_기본2_Q10","i3106030":"3-1_수학_6단원_기본2_Q11","i3106031":"3-1_수학_6단원_기본2_Q12","i3106032":"3-1_수학_6단원_기본2_Q13","i3106033":"3-1_수학_6단원_기본2_Q14","i3106034":"3-1_수학_6단원_기본2_Q15","i3106035":"3-1_수학_6단원_기본2_Q16","i3106036":"3-1_수학_6단원_기본2_Q17","i3106037":"3-1_수학_6단원_기본2_Q18","i3106038":"3-1_수학_6단원_기본2_Q19","i3106039":"3-1_수학_6단원_기본2_Q20","i3106040":"3-1_수학_6단원_기본3_Q01","i3106041":"3-1_수학_6단원_기본3_Q02","i3106042":"3-1_수학_6단원_기본3_Q03","i3106043":"3-1_수학_6단원_기본3_Q04","i3106044":"3-1_수학_6단원_기본3_Q06","i3106045":"3-1_수학_6단원_기본3_Q07","i3106046":"3-1_수학_6단원_기본3_Q08","i3106047":"3-1_수학_6단원_기본3_Q09","i3106048":"3-1_수학_6단원_기본3_Q10","i3106049":"3-1_수학_6단원_기본3_Q11","i3106050":"3-1_수학_6단원_기본3_Q12","i3106051":"3-1_수학_6단원_기본3_Q13","i3106052":"3-1_수학_6단원_기본3_Q14","i3106053":"3-1_수학_6단원_기본3_Q15","i3106054":"3-1_수학_6단원_기본3_Q16","i3106055":"3-1_수학_6단원_기본3_Q17","i3106056":"3-1_수학_6단원_기본3_Q18","i3106057":"3-1_수학_6단원_기본3_Q19","i3106058":"3-1_수학_6단원_기본3_Q20","i3106059":"3-1_수학_6단원_기본4_Q01","i3106060":"3-1_수학_6단원_기본4_Q02","i3106061":"3-1_수학_6단원_기본4_Q03","i3106062":"3-1_수학_6단원_기본4_Q04","i3106063":"3-1_수학_6단원_기본4_Q06","i3106064":"3-1_수학_6단원_기본4_Q07","i3106065":"3-1_수학_6단원_기본4_Q08","i3106066":"3-1_수학_6단원_기본4_Q09","i3106067":"3-1_수학_6단원_기본4_Q10","i3106068":"3-1_수학_6단원_기본4_Q11","i3106069":"3-1_수학_6단원_기본4_Q12","i3106072":"3-1_수학_6단원_기본4_Q15","i3106073":"3-1_수학_6단원_기본4_Q16","i3106074":"3-1_수학_6단원_기본4_Q17","i3106075":"3-1_수학_6단원_기본4_Q18","i3106076":"3-1_수학_6단원_기본4_Q19","i3106077":"3-1_수학_6단원_기본4_Q20","i3106078":"3-1_수학_6단원_기본5_Q01","i3106079":"3-1_수학_6단원_기본5_Q02","i3106080":"3-1_수학_6단원_기본5_Q03","i3106081":"3-1_수학_6단원_기본5_Q04","i3106082":"3-1_수학_6단원_기본5_Q05","i3106083":"3-1_수학_6단원_기본5_Q06","i3106084":"3-1_수학_6단원_기본5_Q07","i3106085":"3-1_수학_6단원_기본5_Q08","i3106086":"3-1_수학_6단원_기본5_Q09","i3106087":"3-1_수학_6단원_기본5_Q10","i3106088":"3-1_수학_기말평가A_1회_Q14","i3106089":"3-1_수학_기말평가A_1회_Q15","i3106090":"3-1_수학_기말평가A_1회_Q16","i3106091":"3-1_수학_기말평가A_1회_Q17","i3106092":"3-1_수학_기말평가A_1회_Q18","i3106093":"3-1_수학_기말평가A_1회_Q19","i3106094":"3-1_수학_기말평가A_1회_Q20","i3106095":"3-1_수학_기말평가A_2회_Q14","i3106096":"3-1_수학_기말평가A_2회_Q15","i3106097":"3-1_수학_기말평가A_2회_Q16","i3106098":"3-1_수학_기말평가A_2회_Q17","i3106099":"3-1_수학_기말평가A_2회_Q18","i3106100":"3-1_수학_기말평가A_2회_Q19","i3106101":"3-1_수학_기말평가A_2회_Q20","i3106102":"3-1_수학_기말평가A_3회_Q14","i3106103":"3-1_수학_기말평가A_3회_Q16","i3106104":"3-1_수학_기말평가A_3회_Q17","i3106105":"3-1_수학_기말평가A_3회_Q18","i3106106":"3-1_수학_기말평가A_3회_Q19","i3106107":"3-1_수학_기말평가A_3회_Q20","i3106108":"3-1_수학_기말평가A_4회_Q15","i3106109":"3-1_수학_기말평가A_4회_Q16","i3106110":"3-1_수학_기말평가A_4회_Q17","i3106111":"3-1_수학_기말평가A_4회_Q18","i3106112":"3-1_수학_기말평가A_4회_Q19","i3106113":"3-1_수학_기말평가A_4회_Q20","i3106114":"3-1_수학_기말평가B_1회_Q17","i3106115":"3-1_수학_기말평가B_1회_Q19","i3106116":"3-1_수학_기말평가B_1회_Q20","i3106117":"3-1_수학_기말평가B_2회_Q17","i3106118":"3-1_수학_기말평가B_2회_Q18","i3106119":"3-1_수학_기말평가B_2회_Q19","i3106120":"3-1_수학_기말평가B_2회_Q20","i3106121":"3-1_수학_기말평가B_3회_Q17","i3106122":"3-1_수학_기말평가B_3회_Q18","i3106123":"3-1_수학_기말평가B_3회_Q19","i3106124":"3-1_수학_기말평가B_3회_Q20","i3106125":"3-1_수학_기말평가B_4회_Q18","i3106126":"3-1_수학_기말평가B_4회_Q20"});}
