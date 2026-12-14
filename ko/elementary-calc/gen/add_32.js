// ---- add_32
if(!CALLS['add_32']){CALLS['add_32']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;
/* 초3 2학기(3-2) 수학 QR 자동채점 동적 문제 생성기 통합 번들 (전체 512문항)
 * Node.js (module.exports) 및 Browser (window.G3S2) 모두 지원
 */
(function(globalScope) {
  'use strict';
  function loadMod(fn) { const m = { exports: {} }; fn(m, m.exports); return m.exports; }
  const PT32 = loadMod(function(module, exports) {
/* Unified Picture_Tool Bundle for 초3 2학기 (159 templates + PT cores)
 * Works in both Node.js (module.exports) and Browser (window.PT32).
 * WeasyPrint/Browser compatible: 2-layer <text>, zero paint-order="stroke".
 */
(function(globalScope) {
  'use strict';
  function loadCJS(fn) { const m = { exports: {} }; fn(m, m.exports); return m.exports; }
  const PT_CORES = {};
  PT_CORES.B2 = loadCJS(function(module, exports) {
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

  });
  PT_CORES.B4 = loadCJS(function(module, exports) {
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

  });
  PT_CORES.B5 = loadCJS(function(module, exports) {
/* Picture_Tool Core for Elementary Grade 3 (초3) Batch 5 Parameterized Templates
 * IIFE specification: registers globalThis.PT / window.PT and module.exports
 * WeasyPrint-compatible: NO paint-order="stroke"; uses dual-layer <text> halos.
 */
(function (root, hostModule) {
  'use strict';

  const FONT_SANS = "'Noto Sans CJK KR', 'Noto Sans KR', 'Malgun Gothic', sans-serif";
  const FONT_SERIF = "'Noto Serif CJK KR', 'Noto Serif KR', 'Times New Roman', serif";

  function fmt(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new Error('Invalid numeric coordinate: ' + n);
    }
    return Number(n.toFixed(2));
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function svgWrap(w, h, body, opts) {
    const o = opts || {};
    const bg = o.bg ? `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${o.bg}" />` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${fmt(w)}" height="${fmt(h)}" viewBox="0 0 ${fmt(w)} ${fmt(h)}">${bg}${body}</svg>`;
  }

  function text(x, y, content, opts) {
    const o = opts || {};
    const ff = o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS);
    const fs = o.fontSize || 15;
    const fill = o.fill || '#111827';
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || 'normal';
    const extra = o.transform ? ` transform="${o.transform}"` : '';
    return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="${baseline}"${extra}>${esc(content)}</text>`;
  }

  // WeasyPrint-safe dual-layer halo text (white stroke layer behind black fill layer)
  function haloText(x, y, content, opts) {
    const o = opts || {};
    const ff = o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS);
    const fs = o.fontSize || 15;
    const fill = o.fill || '#111827';
    const halo = o.haloColor || '#ffffff';
    const haloW = o.haloWidth !== undefined ? o.haloWidth : 4.5;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || 'normal';
    const extra = o.transform ? ` transform="${o.transform}"` : '';
    const s = esc(content);
    const attrs = `x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="${baseline}"${extra}`;
    return (
      `<text ${attrs} fill="none" stroke="${halo}" stroke-width="${haloW}" stroke-linejoin="round">${s}</text>` +
      `<text ${attrs} fill="${fill}">${s}</text>`
    );
  }

  function dot(x, y, r, color) {
    return `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${fmt(r !== undefined ? r : 3.2)}" fill="${color || '#111827'}" />`;
  }

  function polar(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }

  function line(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.8;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    const cap = o.lineCap ? ` stroke-linecap="${o.lineCap}"` : '';
    return `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${stroke}" stroke-width="${sw}"${dash}${cap} />`;
  }

  function circle(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill || 'none';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.8;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash} />`;
  }

  // Smooth dashed dimension arc from (x1,y1) to (x2,y2) curving by `bulge` perpendicular to the segment.
  // Positive bulge curves to the left of vector (x1->x2) in SVG coords (i.e. upward for left-to-right horizontal).
  function dimArc(x1, y1, x2, y2, label, opts) {
    const o = opts || {};
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Left-hand normal in screen coords: (dy/len, -dx/len) -> for horizontal L->R (dx>0,dy=0), normal is (0, -1) = UP!
    const nx = dy / len;
    const ny = -dx / len;
    const bulge = o.bulge !== undefined ? o.bulge : Math.max(18, Math.min(34, len * 0.24));
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    // Control point for quadratic Bezier so curve apex at t=0.5 is at bulge distance: Q = M + 2 * bulge * N
    const qx = mx + nx * bulge * 2;
    const qy = my + ny * bulge * 2;
    const ax = mx + nx * bulge;
    const ay = my + ny * bulge;
    const stroke = o.stroke || '#334155';
    const sw = o.strokeWidth || 1.25;
    const dash = o.dash || '4,3';
    let out = `<path d="M${fmt(x1)} ${fmt(y1)} Q${fmt(qx)} ${fmt(qy)} ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-dasharray="${dash}" />`;
    if (label !== undefined && label !== null && label !== '') {
      const lx = ax + (o.labelDx || 0);
      const ly = ay + (o.labelDy || 0);
      out += haloText(lx, ly, String(label), {
        fontSize: o.fontSize || 14,
        weight: o.weight || 'bold',
        fill: o.fill || '#111827',
        haloWidth: o.haloWidth !== undefined ? o.haloWidth : 5
      });
    }
    return out;
  }

  // Blank box □ + optional unit (e.g. "cm") centered around (cx, cy)
  function boxLabel(cx, cy, unit, opts) {
    const o = opts || {};
    const bs = o.boxSize || 18;
    const fs = o.fontSize || 14;
    const hasUnit = unit !== undefined && unit !== null && unit !== '';
    const totalW = hasUnit ? bs + 4 + unit.length * (fs * 0.56) : bs;
    const x0 = cx - totalW / 2;
    const y0 = cy - bs / 2;
    let out = `<rect x="${fmt(x0)}" y="${fmt(y0)}" width="${fmt(bs)}" height="${fmt(bs)}" fill="#ffffff" stroke="#111827" stroke-width="1.5" />`;
    if (hasUnit) {
      out += haloText(x0 + bs + 4, cy, unit, {
        fontSize: fs,
        weight: o.weight || 'bold',
        anchor: 'start',
        haloWidth: 4.5
      });
    }
    return out;
  }

  // Light-blue dashed square grid
  function grid(x0, y0, cols, rows, cell, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#60a5fa';
    const sw = o.strokeWidth || 0.9;
    const dash = o.dash !== undefined ? o.dash : '3,2';
    const w = cols * cell;
    const h = rows * cell;
    let out = '';
    for (let c = 0; c <= cols; c++) {
      const x = x0 + c * cell;
      out += line(x, y0, x, y0 + h, { stroke, strokeWidth: sw, dash });
    }
    for (let r = 0; r <= rows; r++) {
      const y = y0 + r * cell;
      out += line(x0, y, x0 + w, y, { stroke, strokeWidth: sw, dash });
    }
    return out;
  }

  // Straight arrow with explicit filled polygon arrowhead (WeasyPrint-safe)
  function arrow(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const color = o.color || '#111827';
    const sw = o.strokeWidth || 1.6;
    const head = o.headSize || 7;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const bx = x2 - head * Math.cos(ang);
    const by = y2 - head * Math.sin(ang);
    const p1x = bx + (head * 0.48) * Math.sin(ang);
    const p1y = by - (head * 0.48) * Math.cos(ang);
    const p2x = bx - (head * 0.48) * Math.sin(ang);
    const p2y = by + (head * 0.48) * Math.cos(ang);
    return (
      `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(bx)}" y2="${fmt(by)}" stroke="${color}" stroke-width="${sw}" />` +
      `<polygon points="${fmt(x2)},${fmt(y2)} ${fmt(p1x)},${fmt(p1y)} ${fmt(p2x)},${fmt(p2y)}" fill="${color}" />`
    );
  }

  // Curved quadratic arrow with explicit arrowhead
  function curvedArrow(x1, y1, cx, cy, x2, y2, opts) {
    const o = opts || {};
    const color = o.color || '#111827';
    const sw = o.strokeWidth || 1.5;
    const head = o.headSize || 7;
    const ang = Math.atan2(y2 - cy, x2 - cx);
    const bx = x2 - head * Math.cos(ang);
    const by = y2 - head * Math.sin(ang);
    const p1x = bx + (head * 0.48) * Math.sin(ang);
    const p1y = by - (head * 0.48) * Math.cos(ang);
    const p2x = bx - (head * 0.48) * Math.sin(ang);
    const p2y = by + (head * 0.48) * Math.cos(ang);
    return (
      `<path d="M${fmt(x1)} ${fmt(y1)} Q${fmt(cx)} ${fmt(cy)} ${fmt(bx)} ${fmt(by)}" fill="none" stroke="${color}" stroke-width="${sw}" />` +
      `<polygon points="${fmt(x2)},${fmt(y2)} ${fmt(p1x)},${fmt(p1y)} ${fmt(p2x)},${fmt(p2y)}" fill="${color}" />`
    );
  }

  // Circled Korean consonant badge (for IMG_318)
  function circledLabel(cx, cy, ch, opts) {
    const o = opts || {};
    const r = o.r || 10;
    return (
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="#ffffff" stroke="#111827" stroke-width="1.3" />` +
      text(cx, cy, ch, { fontSize: o.fontSize || 12, weight: 'bold', fill: '#111827' })
    );
  }

  // Base-10 ten-rod block (10 stacked unit cubes in clean blue)
  function tenRod(x, y, w, h, opts) {
    const o = opts || {};
    const rw = w || 12;
    const rh = h || 80;
    const dx = 3, dy = -2.5;
    const unitH = rh / 10;
    const fillFront = o.fillFront || '#60a5fa';
    const fillSide = o.fillSide || '#3b82f6';
    const fillTop = o.fillTop || '#93c5fd';
    const stroke = o.stroke || '#1d4ed8';
    let out = '';
    // Top face
    out += `<polygon points="${fmt(x)},${fmt(y)} ${fmt(x + dx)},${fmt(y + dy)} ${fmt(x + rw + dx)},${fmt(y + dy)} ${fmt(x + rw)},${fmt(y)}" fill="${fillTop}" stroke="${stroke}" stroke-width="0.9" />`;
    // Right side face
    out += `<polygon points="${fmt(x + rw)},${fmt(y)} ${fmt(x + rw + dx)},${fmt(y + dy)} ${fmt(x + rw + dx)},${fmt(y + rh + dy)} ${fmt(x + rw)},${fmt(y + rh)}" fill="${fillSide}" stroke="${stroke}" stroke-width="0.9" />`;
    // Front face
    out += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(rw)}" height="${fmt(rh)}" fill="${fillFront}" stroke="${stroke}" stroke-width="1" />`;
    // 10 unit divisions
    for (let i = 1; i < 10; i++) {
      const yy = y + i * unitH;
      out += `<line x1="${fmt(x)}" y1="${fmt(yy)}" x2="${fmt(x + rw)}" y2="${fmt(yy)}" stroke="${stroke}" stroke-width="0.7" />`;
      out += `<line x1="${fmt(x + rw)}" y1="${fmt(yy)}" x2="${fmt(x + rw + dx)}" y2="${fmt(yy + dy)}" stroke="${stroke}" stroke-width="0.6" />`;
    }
    return out;
  }

  // Hollow right arrow ⇨
  function hollowArrow(x, y, w, h) {
    const aw = w || 22;
    const ah = h || 14;
    const sw = aw * 0.55;
    const sh = ah * 0.42;
    const pts = [
      `${fmt(x)},${fmt(y - sh / 2)}`,
      `${fmt(x + sw)},${fmt(y - sh / 2)}`,
      `${fmt(x + sw)},${fmt(y - ah / 2)}`,
      `${fmt(x + aw)},${fmt(y)}`,
      `${fmt(x + sw)},${fmt(y + ah / 2)}`,
      `${fmt(x + sw)},${fmt(y + sh / 2)}`,
      `${fmt(x)},${fmt(y + sh / 2)}`
    ].join(' ');
    return `<polygon points="${pts}" fill="#ffffff" stroke="#475569" stroke-width="1.3" stroke-linejoin="round" />`;
  }

  // Strategy A: Clean copyright-safe technical schematic compass + metric ruler
  function drawCompassRuler(opts) {
    const o = opts || {};
    const needleCm = o.needleCm !== undefined ? o.needleCm : 0;
    const pencilCm = o.pencilCm !== undefined ? o.pencilCm : 3;
    const maxCm = o.maxCm !== undefined ? o.maxCm : 4;
    const accent = o.accent || '#0d9488';
    const pencilColor = o.pencilColor || '#0284c7';

    const pxPerCm = 36;
    const rulerPadL = 26;
    const rulerLeftEdge = 18;
    const zeroX = rulerLeftEdge + 18; // 0.5 cm margin on left of 0 tick (so -0.5 cm = exact left edge)
    const rulerRight = zeroX + (maxCm + 0.6) * pxPerCm;
    const rulerY = 148;
    const rulerH = 44;
    const w = Math.max(220, rulerRight + 16);
    const h = 204;

    const xNeedle = zeroX + needleCm * pxPerCm;
    const xPencil = zeroX + pencilCm * pxPerCm;
    const span = Math.abs(xPencil - xNeedle);

    // Compass hinge apex above midpoint
    const midX = (xNeedle + xPencil) / 2;
    const legLen = Math.max(106, span * 0.65 + 72);
    const halfSpan = span / 2;
    const vertH = Math.sqrt(Math.max(40 * 40, legLen * legLen - halfSpan * halfSpan));
    const hingeY = Math.max(30, rulerY - vertH);

    let body = '';

    // 1. Metric Ruler (clean white/cool-slate schematic style with wavy right break)
    const rr = rulerRight;
    const rulerPath = `M${fmt(rulerLeftEdge)} ${fmt(rulerY)} L${fmt(rr)} ${fmt(rulerY)} Q${fmt(rr - 6)} ${fmt(rulerY + rulerH * 0.35)} ${fmt(rr)} ${fmt(rulerY + rulerH * 0.65)} Q${fmt(rr + 5)} ${fmt(rulerY + rulerH * 0.88)} ${fmt(rr - 2)} ${fmt(rulerY + rulerH)} L${fmt(rulerLeftEdge)} ${fmt(rulerY + rulerH)} Z`;
    body += `<path d="${rulerPath}" fill="#f8fafc" stroke="#334155" stroke-width="1.6" />`;

    // Ruler ticks (every 0.1 cm from 0 to maxCm + 0.4)
    const totalMm = Math.round((maxCm + 0.4) * 10);
    for (let mm = 0; mm <= totalMm; mm++) {
      const tx = zeroX + (mm / 10) * pxPerCm;
      if (tx > rr - 3) break;
      const isCm = mm % 10 === 0;
      const isHalf = mm % 5 === 0 && !isCm;
      const th = isCm ? 14 : (isHalf ? 10 : 6);
      const sw = isCm ? 1.5 : (isHalf ? 1.1 : 0.75);
      const col = isCm ? '#0f172a' : '#475569';
      body += `<line x1="${fmt(tx)}" y1="${fmt(rulerY)}" x2="${fmt(tx)}" y2="${fmt(rulerY + th)}" stroke="${col}" stroke-width="${sw}" />`;
      if (isCm) {
        body += text(tx, rulerY + 28, String(mm / 10), { fontSize: 15, weight: 'bold', fill: '#0f172a' });
      }
    }

    // 2. Compass Legs (clean geometric steel-slate legs)
    // Left leg: from hinge to needle shoulder, then sharp needle to (xNeedle, rulerY)
    const nDx = xNeedle - midX;
    const nDy = rulerY - hingeY;
    const nLen = Math.hypot(nDx, nDy) || 1;
    const nUx = nDx / nLen, nUy = nDy / nLen;
    const nNx = -nUy, nNy = nUx;
    const needleTipLen = 16;
    const nShX = xNeedle - nUx * needleTipLen;
    const nShY = rulerY - nUy * needleTipLen;

    // Steel needle pin
    body += `<polygon points="${fmt(xNeedle)},${fmt(rulerY)} ${fmt(nShX + nNx * 2.2)},${fmt(nShY + nNy * 2.2)} ${fmt(nShX - nNx * 2.2)},${fmt(nShY - nNy * 2.2)}" fill="#64748b" stroke="#1e293b" stroke-width="0.9" />`;
    // Left metal leg body
    body += `<polygon points="${fmt(midX - 5)},${fmt(hingeY + 6)} ${fmt(midX + 1)},${fmt(hingeY + 8)} ${fmt(nShX + nNx * 3.2)},${fmt(nShY + nNy * 3.2)} ${fmt(nShX - nNx * 3.6)},${fmt(nShY - nNy * 3.6)}" fill="#e2e8f0" stroke="#334155" stroke-width="1.3" stroke-linejoin="round" />`;
    // Small knurled needle lock screw on outer (left) side of left leg
    const scX = nShX - nUx * 8 + nNx * 3.5;
    const scY = nShY - nUy * 8 + nNy * 3.5;
    body += `<line x1="${fmt(scX)}" y1="${fmt(scY)}" x2="${fmt(scX + nNx * 6)}" y2="${fmt(scY + nNy * 6)}" stroke="#334155" stroke-width="1.8" />`;
    body += `<line x1="${fmt(scX + nNx * 6 + nUx * 4)}" y1="${fmt(scY + nNy * 6 + nUy * 4)}" x2="${fmt(scX + nNx * 6 - nUx * 4)}" y2="${fmt(scY + nNy * 6 - nUy * 4)}" stroke="#334155" stroke-width="2.2" stroke-linecap="round" />`;

    // Right leg: from hinge down to pencil clamp at (xPencil, rulerY - 22)
    const clampY = rulerY - 22;
    const pDx = xPencil - midX;
    const pDy = clampY - hingeY;
    const pLen = Math.hypot(pDx, pDy) || 1;
    const pUx = pDx / pLen, pUy = pDy / pLen;
    const pNx = -pUy, pNy = pUx;
    body += `<polygon points="${fmt(midX - 1)},${fmt(hingeY + 8)} ${fmt(midX + 5)},${fmt(hingeY + 6)} ${fmt(xPencil + pNx * 3.2)},${fmt(clampY + pNy * 3.2)} ${fmt(xPencil - pNx * 3.2)},${fmt(clampY - pNy * 3.2)}" fill="#e2e8f0" stroke="#334155" stroke-width="1.3" stroke-linejoin="round" />`;

    // 3. Vertical Pencil held by right leg
    const penTopY = Math.max(hingeY + 26, rulerY - 76);
    const penW = 8;
    // Pencil barrel
    body += `<rect x="${fmt(xPencil - penW / 2)}" y="${fmt(penTopY)}" width="${fmt(penW)}" height="${fmt(rulerY - 14 - penTopY)}" rx="1.5" fill="${pencilColor}" stroke="#1e293b" stroke-width="1.2" />`;
    // Pencil wood cone
    body += `<polygon points="${fmt(xPencil - penW / 2)},${fmt(rulerY - 14)} ${fmt(xPencil + penW / 2)},${fmt(rulerY - 14)} ${fmt(xPencil)},${fmt(rulerY)}" fill="#fde68a" stroke="#1e293b" stroke-width="1.1" stroke-linejoin="round" />`;
    // Graphite tip
    body += `<polygon points="${fmt(xPencil - 1.6)},${fmt(rulerY - 5.5)} ${fmt(xPencil + 1.6)},${fmt(rulerY - 5.5)} ${fmt(xPencil)},${fmt(rulerY)}" fill="#0f172a" />`;
    // Pencil clamp ring
    body += `<rect x="${fmt(xPencil - 7)}" y="${fmt(clampY - 3)}" width="14" height="6" rx="1.5" fill="${accent}" stroke="#1e293b" stroke-width="1.1" />`;

    // 4. Compass Top Handle & Circular Hinge
    body += `<rect x="${fmt(midX - 3.5)}" y="${fmt(Math.max(4, hingeY - 24))}" width="7" height="${fmt(Math.min(20, hingeY - 4))}" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.1" />`;
    body += `<rect x="${fmt(midX - 9)}" y="${fmt(hingeY - 7)}" width="18" height="16" rx="4" fill="${accent}" stroke="#0f172a" stroke-width="1.3" />`;
    body += `<circle cx="${fmt(midX)}" cy="${fmt(hingeY + 1)}" r="4.2" fill="#f8fafc" stroke="#0f172a" stroke-width="1.2" />`;

    return svgWrap(w, h, body);
  }

  const PT = {
    FONT_SANS,
    FONT_SERIF,
    fmt,
    esc,
    svgWrap,
    text,
    haloText,
    dot,
    polar,
    line,
    circle,
    dimArc,
    boxLabel,
    grid,
    arrow,
    curvedArrow,
    circledLabel,
    tenRod,
    hollowArrow,
    drawCompassRuler
  };

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  PT_CORES.B6 = loadCJS(function(module, exports) {
/* Picture_Tool Core for Elementary Grade 3 (초3) Parameterized Templates
 * IIFE specification: registers window.PT / globalThis.PT and module.exports
 * WeasyPrint-compatible: NO paint-order="stroke"; uses dual-layer <text> halos.
 */
(function (root, hostModule) {
  'use strict';

  const FONT_SANS = "'Noto Sans CJK KR', 'Noto Sans KR', 'Malgun Gothic', sans-serif";
  const FONT_SERIF = "'Noto Serif CJK KR', 'Noto Serif KR', 'Times New Roman', serif";
  const FONT_MONO = "'DejaVu Sans Mono', 'Consolas', monospace";

  function fmt(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new Error('Invalid numeric coordinate: ' + n);
    }
    return Number(n.toFixed(2));
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function text(x, y, content, opts) {
    const o = opts || {};
    const ff = o.mono ? FONT_MONO : (o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS));
    const fs = o.fontSize || 14;
    const fill = o.fill || '#111827';
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || 'normal';
    const extra = o.transform ? ` transform="${o.transform}"` : '';
    return `<text x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" dominant-baseline="${baseline}"${extra}>${esc(content)}</text>`;
  }

  // WeasyPrint-safe dual-layer halo text (white stroke layer underneath black fill layer)
  function haloText(x, y, content, opts) {
    const o = opts || {};
    const ff = o.mono ? FONT_MONO : (o.serif ? FONT_SERIF : (o.fontFamily || FONT_SANS));
    const fs = o.fontSize || 14;
    const fill = o.fill || '#111827';
    const halo = o.haloColor || '#ffffff';
    const haloW = o.haloWidth || 4.2;
    const anchor = o.anchor || 'middle';
    const baseline = o.baseline || 'central';
    const weight = o.weight || 'normal';
    const extra = o.transform ? ` transform="${o.transform}"` : '';
    const s = esc(content);
    const attrs = `x="${fmt(x)}" y="${fmt(y)}" font-family="${ff}" font-size="${fs}" font-weight="${weight}" text-anchor="${anchor}" dominant-baseline="${baseline}"${extra}`;
    return (
      `<text ${attrs} fill="none" stroke="${halo}" stroke-width="${haloW}" stroke-linejoin="round">${s}</text>` +
      `<text ${attrs} fill="${fill}">${s}</text>`
    );
  }

  function multilineText(x, y, lines, opts) {
    const o = opts || {};
    const arr = Array.isArray(lines) ? lines : String(lines).split('\n');
    const lh = o.lineHeight || ((o.fontSize || 14) * 1.32);
    const startY = y - ((arr.length - 1) * lh) / 2;
    let out = '';
    for (let i = 0; i < arr.length; i++) {
      out += (o.halo ? haloText : text)(x, startY + i * lh, arr[i], o);
    }
    return out;
  }

  function svgWrap(w, h, body, opts) {
    const o = opts || {};
    const bg = o.bg ? `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${o.bg}" />` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${fmt(w)}" height="${fmt(h)}" viewBox="0 0 ${fmt(w)} ${fmt(h)}">${bg}${body}</svg>`;
  }

  // Stacked fraction (with optional whole number and trailing unit)
  function fraction(cx, cy, num, den, opts) {
    const o = opts || {};
    const fs = o.fontSize || 13;
    const barW = o.barWidth || Math.max(18, Math.max(String(num).length, String(den).length) * (fs * 0.65) + 6);
    const whole = o.whole !== undefined && o.whole !== null && o.whole !== '' ? String(o.whole) : '';
    const unit = o.unit ? String(o.unit) : '';
    const fn = o.halo ? haloText : text;
    const fill = o.fill || '#111827';
    const weight = o.weight || 'normal';
    const wholeW = whole ? fs * 0.72 * whole.length + 4 : 0;
    const unitW = unit ? fs * 0.65 * unit.length + 6 : 0;
    const totalW = wholeW + barW + unitW;
    const x0 = cx - totalW / 2;
    let out = '';
    if (whole) {
      out += fn(x0 + wholeW / 2 - 2, cy, whole, { fontSize: fs * 1.15, fill, weight });
    }
    const fcx = x0 + wholeW + barW / 2;
    out += fn(fcx, cy - fs * 0.68, String(num), { fontSize: fs, fill, weight });
    out += `<line x1="${fmt(fcx - barW / 2)}" y1="${fmt(cy)}" x2="${fmt(fcx + barW / 2)}" y2="${fmt(cy)}" stroke="${fill}" stroke-width="1.4" />`;
    out += fn(fcx, cy + fs * 0.72, String(den), { fontSize: fs, fill, weight });
    if (unit) {
      out += fn(x0 + wholeW + barW + unitW / 2 + 2, cy, unit, { fontSize: fs, fill, weight });
    }
    return out;
  }

  function arrow(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const color = o.color || '#2563eb';
    const sw = o.strokeWidth || 3;
    const headLen = o.headLen || 9;
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const lx = x2 - headLen * Math.cos(ang - 0.55);
    const ly = y2 - headLen * Math.sin(ang - 0.55);
    const rx = x2 - headLen * Math.cos(ang + 0.55);
    const ry = y2 - headLen * Math.sin(ang + 0.55);
    const ex = x2 - (headLen * 0.65) * Math.cos(ang);
    const ey = y2 - (headLen * 0.65) * Math.sin(ang);
    return (
      `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(ex)}" y2="${fmt(ey)}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" />` +
      `<polygon points="${fmt(x2)},${fmt(y2)} ${fmt(lx)},${fmt(ly)} ${fmt(rx)},${fmt(ry)}" fill="${color}" />`
    );
  }

  function blockArrow(cx, cy, len, opts) {
    const o = opts || {};
    const dir = o.dir || 'right'; // 'right' | 'left'
    const fill = o.fill || '#3b82f6';
    const h = o.height || 14;
    const hw = o.headW || 9;
    const sh = h * 0.44;
    const s = dir === 'left' ? -1 : 1;
    const x0 = cx - s * (len / 2);
    const xTip = cx + s * (len / 2);
    const xNeck = xTip - s * hw;
    const pts = [
      `${fmt(x0)},${fmt(cy - sh / 2)}`,
      `${fmt(xNeck)},${fmt(cy - sh / 2)}`,
      `${fmt(xNeck)},${fmt(cy - h / 2)}`,
      `${fmt(xTip)},${fmt(cy)}`,
      `${fmt(xNeck)},${fmt(cy + h / 2)}`,
      `${fmt(xNeck)},${fmt(cy + sh / 2)}`,
      `${fmt(x0)},${fmt(cy + sh / 2)}`
    ].join(' ');
    return `<polygon points="${pts}" fill="${fill}" />`;
  }

  function starPoints(cx, cy, outerR, innerR, points, rotDeg) {
    const pts = [];
    const n = points || 5;
    const rot = ((rotDeg !== undefined ? rotDeg : -90) * Math.PI) / 180;
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = rot + (i * Math.PI) / n;
      pts.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
    }
    return pts.join(' ');
  }

  function star(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill || '#facc15';
    const stroke = o.stroke || '#1e293b';
    const sw = o.strokeWidth || 1.2;
    return `<polygon points="${starPoints(cx, cy, r, r * 0.44, 5, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
  }

  function heart(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill || '#ef4444';
    const stroke = o.stroke || '#1e293b';
    const sw = o.strokeWidth || 1.2;
    const s = r / 12;
    const d = `M ${fmt(cx)} ${fmt(cy + 10 * s)} ` +
      `C ${fmt(cx - 12 * s)} ${fmt(cy + 2 * s)}, ${fmt(cx - 14 * s)} ${fmt(cy - 8 * s)}, ${fmt(cx - 6 * s)} ${fmt(cy - 10 * s)} ` +
      `C ${fmt(cx - 2 * s)} ${fmt(cy - 11 * s)}, ${fmt(cx)} ${fmt(cy - 7 * s)}, ${fmt(cx)} ${fmt(cy - 5 * s)} ` +
      `C ${fmt(cx)} ${fmt(cy - 7 * s)}, ${fmt(cx + 2 * s)} ${fmt(cy - 11 * s)}, ${fmt(cx + 6 * s)} ${fmt(cy - 10 * s)} ` +
      `C ${fmt(cx + 14 * s)} ${fmt(cy - 8 * s)}, ${fmt(cx + 12 * s)} ${fmt(cy + 2 * s)}, ${fmt(cx)} ${fmt(cy + 10 * s)} Z`;
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
  }

  function triangle(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill || '#ffffff';
    const stroke = o.stroke || '#1e293b';
    const sw = o.strokeWidth || 1.2;
    const h = r * 1.65;
    const halfW = r * 0.96;
    const pts = `${fmt(cx)},${fmt(cy - h * 0.52)} ${fmt(cx - halfW)},${fmt(cy + h * 0.48)} ${fmt(cx + halfW)},${fmt(cy + h * 0.48)}`;
    return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />`;
  }

  // Clean geometric token icons (copyright-safe replacements for lollipops, apples, etc.)
  function tokenIcon(shape, cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill || '#3b82f6';
    const inner = o.inner || '#dbeafe';
    const stroke = o.stroke || '#1e3a8a';
    const sw = o.strokeWidth || 1.4;
    if (shape === 'diamond') {
      const pts = `${fmt(cx)},${fmt(cy - r)} ${fmt(cx + r)},${fmt(cy)} ${fmt(cx)},${fmt(cy + r)} ${fmt(cx - r)},${fmt(cy)}`;
      return (
        `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />` +
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.36)}" fill="${inner}" />`
      );
    }
    if (shape === 'hexagon') {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const a = (-30 + i * 60) * Math.PI / 180;
        pts.push(`${fmt(cx + r * Math.cos(a))},${fmt(cy + r * Math.sin(a))}`);
      }
      return (
        `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" />` +
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.38)}" fill="${inner}" />`
      );
    }
    if (shape === 'square') {
      return (
        `<rect x="${fmt(cx - r * 0.85)}" y="${fmt(cy - r * 0.85)}" width="${fmt(r * 1.7)}" height="${fmt(r * 1.7)}" rx="${fmt(r * 0.25)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />` +
        `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.34)}" fill="${inner}" />`
      );
    }
    // default circle token
    return (
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />` +
      `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r * 0.56)}" fill="none" stroke="${inner}" stroke-width="${fmt(Math.max(1.2, r * 0.14))}" />`
    );
  }

  // Clean flat-vector book icon
  function bookIcon(cx, cy, w, h, opts) {
    const o = opts || {};
    const fill = o.fill || '#fca5a5';
    const spine = o.spine || '#ef4444';
    const stroke = o.stroke || '#334155';
    const label = o.label !== undefined ? o.label : '책';
    const x = cx - w / 2;
    const y = cy - h / 2;
    const spW = Math.max(4, w * 0.2);
    let out = '';
    out += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="2.5" fill="${fill}" stroke="${stroke}" stroke-width="1.3" />`;
    out += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(spW)}" height="${fmt(h)}" rx="1.5" fill="${spine}" stroke="${stroke}" stroke-width="1.2" />`;
    out += `<line x1="${fmt(x + spW + 3)}" y1="${fmt(y + h - 3.5)}" x2="${fmt(x + w - 2.5)}" y2="${fmt(y + h - 3.5)}" stroke="#ffffff" stroke-width="1.5" />`;
    if (label && w >= 16) {
      out += text(x + spW + (w - spW) / 2, cy - 1, label, { fontSize: Math.max(7, Math.min(18, w * 0.42)), fill: '#1e293b', weight: 'bold' });
    }
    return out;
  }

  // Clean flat-vector schematic milk/water bottle icon
  function bottleIcon(cx, cy, w, h, opts) {
    const o = opts || {};
    const liquid = o.liquid || '#22c55e';
    const cap = o.cap || '#16a34a';
    const stroke = o.stroke || '#1e293b';
    const level = o.level !== undefined ? o.level : 0.45;
    const x = cx - w / 2;
    const y = cy - h / 2;
    const capH = h * 0.12;
    const neckH = h * 0.14;
    const bodyY = y + capH + neckH;
    const bodyH = h - capH - neckH;
    const neckW = w * 0.44;
    const liqH = bodyH * level;
    let out = '';
    // Cap
    out += `<rect x="${fmt(cx - neckW / 2)}" y="${fmt(y)}" width="${fmt(neckW)}" height="${fmt(capH)}" rx="1.5" fill="${cap}" stroke="${stroke}" stroke-width="1.1" />`;
    // Body + shoulder
    const d = `M ${fmt(cx - neckW * 0.46)} ${fmt(y + capH)} ` +
      `L ${fmt(cx + neckW * 0.46)} ${fmt(y + capH)} ` +
      `L ${fmt(x + w)} ${fmt(bodyY)} ` +
      `L ${fmt(x + w)} ${fmt(y + h - 3)} ` +
      `Q ${fmt(x + w)} ${fmt(y + h)} ${fmt(x + w - 3)} ${fmt(y + h)} ` +
      `L ${fmt(x + 3)} ${fmt(y + h)} ` +
      `Q ${fmt(x)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - 3)} ` +
      `L ${fmt(x)} ${fmt(bodyY)} Z`;
    out += `<path d="${d}" fill="#f8fafc" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round" />`;
    if (liqH > 1) {
      out += `<rect x="${fmt(x + 1.2)}" y="${fmt(y + h - liqH)}" width="${fmt(w - 2.4)}" height="${fmt(liqH - 1.2)}" rx="1.5" fill="${liquid}" />`;
    }
    // Label box on upper body
    if (w >= 14 && bodyH >= 22) {
      out += `<rect x="${fmt(x + w * 0.22)}" y="${fmt(bodyY + bodyH * 0.12)}" width="${fmt(w * 0.56)}" height="${fmt(bodyH * 0.28)}" rx="1.5" fill="#ffffff" stroke="#94a3b8" stroke-width="0.9" />`;
    }
    return out;
  }

  // ===== Clean Flat-Vector Schematic Containers (Copyright-Safe) =====
  function beaker(cx, cy, w, h, waterLevel, opts) {
    const o = opts || {};
    const waterColor = o.waterColor || '#bae6fd';
    const waterTop = o.waterTop || '#7dd3fc';
    const stroke = o.stroke || '#334155';
    const x = cx - w / 2;
    const y = cy - h / 2;
    const ry = Math.min(8, w * 0.14);
    let out = '';
    // Back glass
    out += `<path d="M ${fmt(x)} ${fmt(y + ry)} L ${fmt(x)} ${fmt(y + h - ry)} A ${fmt(w / 2)} ${fmt(ry)} 0 0 0 ${fmt(x + w)} ${fmt(y + h - ry)} L ${fmt(x + w)} ${fmt(y + ry)}" fill="#f8fafc" stroke="${stroke}" stroke-width="1.5" />`;
    if (waterLevel > 0) {
      const wh = (h - 2 * ry) * Math.min(0.95, Math.max(0.05, waterLevel));
      const wy = y + h - ry - wh;
      out += `<path d="M ${fmt(x + 1)} ${fmt(wy)} L ${fmt(x + 1)} ${fmt(y + h - ry)} A ${fmt(w / 2 - 1)} ${fmt(ry - 0.5)} 0 0 0 ${fmt(x + w - 1)} ${fmt(y + h - ry)} L ${fmt(x + w - 1)} ${fmt(wy)} Z" fill="${waterColor}" />`;
      out += `<ellipse cx="${fmt(cx)}" cy="${fmt(wy)}" rx="${fmt(w / 2 - 1)}" ry="${fmt(ry * 0.85)}" fill="${waterTop}" stroke="#38bdf8" stroke-width="1" />`;
    }
    // Optional graduation marks
    if (o.ticks) {
      for (let i = 1; i <= o.ticks; i++) {
        const ty = y + h - ry - ((h - 2 * ry) * i) / (o.ticks + 1);
        const tw = i % 2 === 0 ? w * 0.24 : w * 0.14;
        out += `<line x1="${fmt(x + 3)}" y1="${fmt(ty)}" x2="${fmt(x + 3 + tw)}" y2="${fmt(ty)}" stroke="#64748b" stroke-width="1" />`;
      }
    }
    // Top rim
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(y + ry)}" rx="${fmt(w / 2)}" ry="${fmt(ry)}" fill="none" stroke="${stroke}" stroke-width="1.5" />`;
    if (o.dashedBase) {
      out += `<path d="M ${fmt(x)} ${fmt(y + h - ry)} A ${fmt(w / 2)} ${fmt(ry)} 0 0 1 ${fmt(x + w)} ${fmt(y + h - ry)}" fill="none" stroke="${stroke}" stroke-width="1.1" stroke-dasharray="3,3" />`;
    }
    if (o.label) {
      out += text(cx, y + h + 14, o.label, { fontSize: o.labelSize || 12, weight: 'bold' });
    }
    return out;
  }

  function cup(cx, cy, w, h, waterLevel, opts) {
    const o = opts || {};
    const xTopL = cx - w / 2, xTopR = cx + w / 2;
    const bw = w * 0.72;
    const xBotL = cx - bw / 2, xBotR = cx + bw / 2;
    const yTop = cy - h / 2, yBot = cy + h / 2;
    const ry = Math.min(5, w * 0.12);
    const stroke = o.stroke || '#334155';
    const fill = o.fill || '#f8fafc';
    const waterColor = o.waterColor || '#bae6fd';
    let out = '';
    out += `<polygon points="${fmt(xTopL)},${fmt(yTop + ry)} ${fmt(xTopR)},${fmt(yTop + ry)} ${fmt(xBotR)},${fmt(yBot - ry * 0.6)} ${fmt(xBotL)},${fmt(yBot - ry * 0.6)}" fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round" />`;
    if (waterLevel > 0) {
      const t = Math.min(0.92, Math.max(0.1, waterLevel));
      const wy = yBot - ry * 0.6 - t * (h - ry * 1.6);
      const halfAtW = (bw / 2) + ((w - bw) / 2) * t;
      out += `<polygon points="${fmt(cx - halfAtW + 1)},${fmt(wy)} ${fmt(cx + halfAtW - 1)},${fmt(wy)} ${fmt(xBotR - 1)},${fmt(yBot - ry * 0.6)} ${fmt(xBotL + 1)},${fmt(yBot - ry * 0.6)}" fill="${waterColor}" />`;
      out += `<ellipse cx="${fmt(cx)}" cy="${fmt(wy)}" rx="${fmt(halfAtW - 1)}" ry="${fmt(ry * 0.65)}" fill="#7dd3fc" stroke="#38bdf8" stroke-width="0.9" />`;
    }
    out += `<path d="M ${fmt(xBotL)} ${fmt(yBot - ry * 0.6)} A ${fmt(bw / 2)} ${fmt(ry * 0.7)} 0 0 0 ${fmt(xBotR)} ${fmt(yBot - ry * 0.6)}" fill="none" stroke="${stroke}" stroke-width="1.4" />`;
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(yTop + ry)}" rx="${fmt(w / 2)}" ry="${fmt(ry)}" fill="${o.openFill || '#e2e8f0'}" stroke="${stroke}" stroke-width="1.4" />`;
    if (o.rimBand) {
      out += `<line x1="${fmt(xTopL + 1)}" y1="${fmt(yTop + ry + 5)}" x2="${fmt(xTopR - 1)}" y2="${fmt(yTop + ry + 5)}" stroke="${stroke}" stroke-width="1" />`;
    }
    return out;
  }

  function bowl(cx, cy, w, h, opts) {
    const o = opts || {};
    const fill = o.fill || '#fde68a';
    const inner = o.inner || '#fef3c7';
    const stroke = o.stroke || '#78350f';
    const yTop = cy - h * 0.28;
    const ry = h * 0.28;
    let out = '';
    out += `<path d="M ${fmt(cx - w / 2)} ${fmt(yTop)} C ${fmt(cx - w * 0.48)} ${fmt(cy + h * 0.68)}, ${fmt(cx + w * 0.48)} ${fmt(cy + h * 0.68)}, ${fmt(cx + w / 2)} ${fmt(yTop)} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />`;
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(yTop)}" rx="${fmt(w / 2)}" ry="${fmt(ry)}" fill="${inner}" stroke="${stroke}" stroke-width="1.5" />`;
    if (o.water) {
      out += `<ellipse cx="${fmt(cx)}" cy="${fmt(yTop + 2)}" rx="${fmt(w * 0.42)}" ry="${fmt(ry * 0.72)}" fill="#7dd3fc" stroke="#0284c7" stroke-width="0.9" />`;
    }
    return out;
  }

  function bottle(cx, cy, w, h, opts) {
    const o = opts || {};
    const fill = o.fill || '#e0f2fe';
    const cap = o.cap || '#0284c7';
    const stroke = o.stroke || '#334155';
    const x = cx - w / 2, y = cy - h / 2;
    const nw = w * 0.38, capH = h * 0.1, neckH = h * 0.16;
    const by = y + capH + neckH;
    let out = '';
    out += `<rect x="${fmt(cx - nw / 2)}" y="${fmt(y)}" width="${fmt(nw)}" height="${fmt(capH)}" rx="2" fill="${cap}" stroke="${stroke}" stroke-width="1.3" />`;
    const d = `M ${fmt(cx - nw * 0.44)} ${fmt(y + capH)} L ${fmt(cx + nw * 0.44)} ${fmt(y + capH)} ` +
      `L ${fmt(cx + nw * 0.44)} ${fmt(y + capH + neckH * 0.45)} ` +
      `Q ${fmt(x + w)} ${fmt(by)} ${fmt(x + w)} ${fmt(by + 6)} ` +
      `L ${fmt(x + w)} ${fmt(y + h - 5)} Q ${fmt(x + w)} ${fmt(y + h)} ${fmt(x + w - 5)} ${fmt(y + h)} ` +
      `L ${fmt(x + 5)} ${fmt(y + h)} Q ${fmt(x)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - 5)} ` +
      `L ${fmt(x)} ${fmt(by + 6)} Q ${fmt(x)} ${fmt(by)} ${fmt(cx - nw * 0.44)} ${fmt(y + capH + neckH * 0.45)} Z`;
    out += `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" />`;
    if (o.label) {
      out += text(cx, cy + h * 0.16, o.label, { fontSize: 10, fill: '#0f172a', weight: 'bold' });
    }
    return out;
  }

  function kettle(cx, cy, w, h, opts) {
    const o = opts || {};
    const fill = o.fill || '#cbd5e1';
    const accent = o.accent || '#475569';
    const stroke = o.stroke || '#1e293b';
    const bw = w * 0.72, bh = h * 0.62;
    const by = cy + h * 0.14;
    let out = '';
    // Handle arc on top
    out += `<path d="M ${fmt(cx - bw * 0.36)} ${fmt(by - bh * 0.42)} C ${fmt(cx - bw * 0.42)} ${fmt(cy - h * 0.48)}, ${fmt(cx + bw * 0.42)} ${fmt(cy - h * 0.48)}, ${fmt(cx + bw * 0.36)} ${fmt(by - bh * 0.42)}" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round" />`;
    // Spout on left or right
    const s = o.spoutRight ? 1 : -1;
    out += `<path d="M ${fmt(cx + s * bw * 0.44)} ${fmt(by + bh * 0.1)} L ${fmt(cx + s * w * 0.56)} ${fmt(by - bh * 0.36)} L ${fmt(cx + s * bw * 0.46)} ${fmt(by - bh * 0.22)} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round" />`;
    // Body
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(by)}" rx="${fmt(bw / 2)}" ry="${fmt(bh / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />`;
    // Lid
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(by - bh * 0.42)}" rx="${fmt(bw * 0.28)}" ry="${fmt(bh * 0.13)}" fill="#94a3b8" stroke="${stroke}" stroke-width="1.3" />`;
    out += `<circle cx="${fmt(cx)}" cy="${fmt(by - bh * 0.54)}" r="3.5" fill="${accent}" />`;
    return out;
  }

  function pitcher(cx, cy, w, h, opts) {
    const o = opts || {};
    const fill = o.fill || '#e0f2fe';
    const stroke = o.stroke || '#334155';
    const bw = w * 0.68, bh = h * 0.86;
    const x = cx - bw / 2, y = cy - bh / 2;
    let out = '';
    // Handle on left
    out += `<path d="M ${fmt(x + 2)} ${fmt(y + bh * 0.2)} C ${fmt(x - w * 0.26)} ${fmt(y + bh * 0.18)}, ${fmt(x - w * 0.26)} ${fmt(y + bh * 0.72)}, ${fmt(x + 4)} ${fmt(y + bh * 0.74)}" fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" />`;
    // Body
    const d = `M ${fmt(x + 4)} ${fmt(y + 6)} L ${fmt(x + bw - 2)} ${fmt(y + 6)} L ${fmt(x + bw + 5)} ${fmt(y + 12)} L ${fmt(x + bw)} ${fmt(y + 20)} C ${fmt(x + bw + 4)} ${fmt(y + bh * 0.65)}, ${fmt(x + bw - 2)} ${fmt(y + bh)}, ${fmt(cx)} ${fmt(y + bh)} C ${fmt(x + 2)} ${fmt(y + bh)}, ${fmt(x - 4)} ${fmt(y + bh * 0.65)}, ${fmt(x + 2)} ${fmt(y + 20)} Z`;
    out += `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round" />`;
    out += `<ellipse cx="${fmt(cx + 1)}" cy="${fmt(y + 6)}" rx="${fmt(bw * 0.46)}" ry="4.5" fill="#bae6fd" stroke="${stroke}" stroke-width="1.3" />`;
    return out;
  }

  function pot(cx, cy, w, h, opts) {
    const o = opts || {};
    const fill = o.fill || '#c7d2fe';
    const lidFill = o.lidFill || '#e0e7ff';
    const stroke = o.stroke || '#312e81';
    const bw = w * 0.76, bh = h * 0.56;
    const yBody = cy + h * 0.1;
    let out = '';
    // Side handles
    out += `<rect x="${fmt(cx - w / 2)}" y="${fmt(yBody - bh * 0.34)}" width="${fmt(w * 0.14)}" height="7" rx="3.5" fill="none" stroke="${stroke}" stroke-width="2" />`;
    out += `<rect x="${fmt(cx + w / 2 - w * 0.14)}" y="${fmt(yBody - bh * 0.34)}" width="${fmt(w * 0.14)}" height="7" rx="3.5" fill="none" stroke="${stroke}" stroke-width="2" />`;
    // Body
    out += `<path d="M ${fmt(cx - bw / 2)} ${fmt(yBody - bh / 2)} L ${fmt(cx - bw * 0.44)} ${fmt(yBody + bh / 2 - 4)} Q ${fmt(cx)} ${fmt(yBody + bh / 2 + 8)} ${fmt(cx + bw * 0.44)} ${fmt(yBody + bh / 2 - 4)} L ${fmt(cx + bw / 2)} ${fmt(yBody - bh / 2)} Z" fill="${fill}" stroke="${stroke}" stroke-width="1.6" />`;
    // Lid dome
    out += `<path d="M ${fmt(cx - bw / 2 - 2)} ${fmt(yBody - bh / 2)} Q ${fmt(cx)} ${fmt(yBody - bh * 1.05)} ${fmt(cx + bw / 2 + 2)} ${fmt(yBody - bh / 2)} Z" fill="${lidFill}" stroke="${stroke}" stroke-width="1.5" />`;
    out += `<ellipse cx="${fmt(cx)}" cy="${fmt(yBody - bh / 2)}" rx="${fmt(bw / 2 + 2)}" ry="5.5" fill="${lidFill}" stroke="${stroke}" stroke-width="1.4" />`;
    // Knob
    out += `<circle cx="${fmt(cx)}" cy="${fmt(yBody - bh * 0.84)}" r="5" fill="#1e293b" />`;
    return out;
  }

  // ===== Clean Schematic Pan Balance (Copyright-Safe) =====
  // tilt: 0 = level, -1 = left heavier (left down), +1 = right heavier (right down)
  function panBalance(cx, cy, opts) {
    const o = opts || {};
    const tilt = o.tilt || 0;
    const beamLen = o.beamLen || 136;
    const baseColor = o.baseColor || '#38bdf8';
    const stroke = '#1e293b';
    const deg = tilt * 11; // negative tilt = left goes down (counter-clockwise -> negative angle in SVG? Wait: in SVG, +deg rotates clockwise -> right down! So left down = -deg)
    const rad = (deg * Math.PI) / 180;
    const pivotY = cy - 4;
    const lx = cx - (beamLen / 2) * Math.cos(rad);
    const ly = pivotY - (beamLen / 2) * Math.sin(rad);
    const rx = cx + (beamLen / 2) * Math.cos(rad);
    const ry = pivotY + (beamLen / 2) * Math.sin(rad);
    const panW = o.panW || 56;
    let out = '';
    // Base & pillar
    out += `<path d="M ${fmt(cx - 46)} ${fmt(cy + 46)} L ${fmt(cx - 34)} ${fmt(cy + 30)} L ${fmt(cx + 34)} ${fmt(cy + 30)} L ${fmt(cx + 46)} ${fmt(cy + 46)} Z" fill="${baseColor}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round" />`;
    out += `<rect x="${fmt(cx - 5)}" y="${fmt(pivotY)}" width="10" height="${fmt(cy + 30 - pivotY)}" fill="#cbd5e1" stroke="${stroke}" stroke-width="1.4" />`;
    // Beam
    out += `<line x1="${fmt(lx)}" y1="${fmt(ly)}" x2="${fmt(rx)}" y2="${fmt(ry)}" stroke="#334155" stroke-width="4" stroke-linecap="round" />`;
    out += `<circle cx="${fmt(cx)}" cy="${fmt(pivotY)}" r="5.5" fill="#f8fafc" stroke="${stroke}" stroke-width="1.6" />`;
    // Pointer needle at center
    const ptrAng = -Math.PI / 2 + rad;
    out += `<line x1="${fmt(cx)}" y1="${fmt(pivotY)}" x2="${fmt(cx + 18 * Math.cos(ptrAng))}" y2="${fmt(pivotY + 18 * Math.sin(ptrAng))}" stroke="#ef4444" stroke-width="1.8" stroke-linecap="round" />`;

    // Helper to draw a pan + labeled geometric weight block on it
    function drawSide(px, py, side) {
      const s = side || {};
      const panY = py - 8;
      let g = '';
      // Stem supporting pan from beam end
      g += `<line x1="${fmt(px)}" y1="${fmt(py)}" x2="${fmt(px)}" y2="${fmt(panY)}" stroke="${stroke}" stroke-width="2" />`;
      // Pan dish
      g += `<path d="M ${fmt(px - panW / 2)} ${fmt(panY - 4)} L ${fmt(px + panW / 2)} ${fmt(panY - 4)} L ${fmt(px + panW * 0.38)} ${fmt(panY + 3)} L ${fmt(px - panW * 0.38)} ${fmt(panY + 3)} Z" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round" />`;
      // Geometric object / weight representation
      const kind = s.kind || 'block';
      const fill = s.fill || '#fde68a';
      if (kind === 'dots') {
        const cnt = Math.min(18, s.dotCount || 10);
        const cols = Math.min(6, Math.ceil(cnt / 2));
        const rows = Math.ceil(cnt / cols);
        for (let i = 0; i < cnt; i++) {
          const rIdx = Math.floor(i / cols);
          const cIdx = i % cols;
          const rowCnt = Math.min(cols, cnt - rIdx * cols);
          const dx = (cIdx - (rowCnt - 1) / 2) * 8.5;
          const dy = -10 - rIdx * 8.5;
          g += `<circle cx="${fmt(px + dx)}" cy="${fmt(panY + dy)}" r="3.4" fill="${fill}" stroke="#1e293b" stroke-width="0.9" />`;
        }
      } else if (kind === 'coins') {
        // Neat geometric coin stacks
        for (let k = 0; k < 3; k++) {
          const sx = px - 14 + k * 14;
          for (let h = 0; h < 3; h++) {
            g += `<ellipse cx="${fmt(sx)}" cy="${fmt(panY - 7 - h * 4.5)}" rx="6.5" ry="2.6" fill="#cbd5e1" stroke="#475569" stroke-width="1" />`;
          }
        }
      } else if (kind === 'bars') {
        const n = Math.min(5, s.count || 3);
        for (let i = 0; i < n; i++) {
          const bx = px - ((n - 1) * 8) / 2 + i * 8;
          g += `<rect x="${fmt(bx - 3)}" y="${fmt(panY - 24)}" width="6" height="20" rx="1.5" fill="${fill}" stroke="#1e293b" stroke-width="1" />`;
        }
      } else {
        // Clean geometric weight badge/block
        const autoW = s.shortLabel ? Math.min(54, Math.max(38, s.shortLabel.length * 9.5 + 10)) : 38;
        const bw = s.boxW || autoW, bh = s.boxH || 24;
        g += `<rect x="${fmt(px - bw / 2)}" y="${fmt(panY - 4 - bh)}" width="${fmt(bw)}" height="${fmt(bh)}" rx="6" fill="${fill}" stroke="#334155" stroke-width="1.4" />`;
        if (s.shortLabel) {
          g += text(px, panY - 4 - bh / 2, s.shortLabel, { fontSize: 10.5, weight: 'bold', fill: '#0f172a' });
        }
      }
      // Label above pan
      if (s.label) {
        const lines = String(s.label).split('\n');
        g += multilineText(px, panY - 38 - (lines.length - 1) * 7, lines, { fontSize: 11.5, weight: 'bold', fill: '#111827', halo: true });
      }
      return g;
    }

    out += drawSide(lx, ly, o.left);
    out += drawSide(rx, ry, o.right);
    return out;
  }

  // ===== Clean Schematic Spring Dial Scale (+ Optional Zoom Magnifier) =====
  // maxKg: e.g. 2 (2000g), 5 (5000g), 10 (10000g)
  // valueG: reading in grams
  function dialScale(cx, cy, opts) {
    const o = opts || {};
    const maxKg = o.maxKg || 5;
    const maxG = maxKg * 1000;
    const valueG = o.valueG !== undefined ? o.valueG : 2200;
    const minorStepG = o.minorStepG || (maxKg <= 2 ? 100 : (maxKg <= 5 ? 200 : 100));
    const majorStepG = o.majorStepG || (maxKg <= 2 ? 500 : 1000);
    const bodyColor = o.bodyColor || '#38bdf8';
    const dialR = o.dialR || 54;
    const stroke = '#1e293b';
    let out = '';

    // Top pan & stem
    const panY = cy - dialR - 22;
    out += `<rect x="${fmt(cx - 7)}" y="${fmt(panY + 4)}" width="14" height="16" fill="#cbd5e1" stroke="${stroke}" stroke-width="1.3" />`;
    out += `<path d="M ${fmt(cx - 56)} ${fmt(panY - 4)} L ${fmt(cx + 56)} ${fmt(panY - 4)} L ${fmt(cx + 44)} ${fmt(panY + 5)} L ${fmt(cx - 44)} ${fmt(panY + 5)} Z" fill="#e2e8f0" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round" />`;

    // Clean geometric object on pan (copyright-safe badge/shape)
    if (o.itemLabel) {
      const itemFill = o.itemFill || '#fb923c';
      const itemR = o.itemR || 24;
      out += `<ellipse cx="${fmt(cx)}" cy="${fmt(panY - 4 - itemR * 0.85)}" rx="${fmt(itemR * 1.15)}" ry="${fmt(itemR * 0.85)}" fill="${itemFill}" stroke="#334155" stroke-width="1.5" />`;
      out += haloText(cx, panY - 4 - itemR * 0.85, o.itemLabel, { fontSize: 13, weight: 'bold', fill: '#111827' });
    }

    // Scale housing
    const bw = dialR * 2 + 18;
    out += `<path d="M ${fmt(cx - bw * 0.44)} ${fmt(cy - dialR - 6)} L ${fmt(cx + bw * 0.44)} ${fmt(cy - dialR - 6)} L ${fmt(cx + bw * 0.52)} ${fmt(cy + dialR + 18)} L ${fmt(cx - bw * 0.52)} ${fmt(cy + dialR + 18)} Z" fill="${bodyColor}" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round" />`;
    // Dial face
    out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(dialR)}" fill="#ffffff" stroke="${stroke}" stroke-width="1.6" />`;

    // Ticks around 360 deg (0 at top = -90 deg, clockwise)
    const nMinor = Math.round(maxG / minorStepG);
    for (let i = 0; i < nMinor; i++) {
      const g = i * minorStepG;
      const ang = -Math.PI / 2 + (g / maxG) * Math.PI * 2;
      const isMajor = g % majorStepG === 0;
      const isHalf = !isMajor && (g % (majorStepG / 2) === 0);
      const tLen = isMajor ? 9 : (isHalf ? 6.5 : 4);
      const x1 = cx + (dialR - 3) * Math.cos(ang);
      const y1 = cy + (dialR - 3) * Math.sin(ang);
      const x2 = cx + (dialR - 3 - tLen) * Math.cos(ang);
      const y2 = cy + (dialR - 3 - tLen) * Math.sin(ang);
      out += `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="#1e293b" stroke-width="${isMajor ? 1.5 : 0.9}" />`;
    }

    // Needle (drawn before labels so haloText keeps numbers readable)
    const nAng = -Math.PI / 2 + (valueG / maxG) * Math.PI * 2;
    const tipX = cx + (dialR - 7) * Math.cos(nAng);
    const tipY = cy + (dialR - 7) * Math.sin(nAng);
    const tailX = cx - 12 * Math.cos(nAng);
    const tailY = cy - 12 * Math.sin(nAng);
    out += `<line x1="${fmt(tailX)}" y1="${fmt(tailY)}" x2="${fmt(tipX)}" y2="${fmt(tipY)}" stroke="#e11d48" stroke-width="2.6" stroke-linecap="round" />`;
    out += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="4.5" fill="#e11d48" stroke="#ffffff" stroke-width="1.2" />`;

    for (let i = 0; i < nMinor; i++) {
      const g = i * minorStepG;
      if (g % majorStepG === 0) {
        if (maxKg >= 10 && g > 0 && g % 2000 !== 0) {
          // Keep 10 kg dial clean by labeling even kg ticks (0, 2, 4, 6, 8)
        } else {
          const ang = -Math.PI / 2 + (g / maxG) * Math.PI * 2;
          const inset = maxKg <= 2 ? 23 : (maxKg >= 10 ? 20 : 21);
          const lx = cx + (dialR - inset) * Math.cos(ang);
          const ly = cy + (dialR - inset) * Math.sin(ang);
          let lbl = g === 0 ? '0 kg' : (g % 1000 === 0 ? (g / 1000) + ' kg' : g + ' g');
          const fs = lbl.length >= 5 ? 7.8 : (maxKg >= 10 ? 8.8 : 9.8);
          out += haloText(lx, ly, lbl, { fontSize: fs, weight: 'bold', fill: '#111827', haloWidth: 3.5 });
        }
      }
    }

    // Optional zoomed magnifier circle on right
    if (o.zoom) {
      const z = o.zoom;
      const zcx = z.cx || (cx + dialR + 82);
      const zcy = z.cy || (cy - 4);
      const zr = z.r || 46;
      const clipId = z.clipId || ('zclip_' + Math.round(cx) + '_' + valueG);
      // Small pink highlight ring on dial
      const hx = cx + (dialR - 14) * Math.cos(nAng);
      const hy = cy + (dialR - 14) * Math.sin(nAng);
      out += `<circle cx="${fmt(hx)}" cy="${fmt(hy)}" r="13" fill="none" stroke="#ec4899" stroke-width="1.5" />`;
      out += `<line x1="${fmt(hx + 11)}" y1="${fmt(hy - 6)}" x2="${fmt(zcx - zr + 6)}" y2="${fmt(zcy - zr * 0.65)}" stroke="#ec4899" stroke-width="1.2" />`;
      out += `<line x1="${fmt(hx + 11)}" y1="${fmt(hy + 6)}" x2="${fmt(zcx - zr + 6)}" y2="${fmt(zcy + zr * 0.65)}" stroke="#ec4899" stroke-width="1.2" />`;

      // Zoomed linear/curved scale inside magnifier
      const spanG = z.spanG || 300; // +/- spanG around valueG
      const tickStepG = z.tickStepG || 20;
      const labelStepG = z.labelStepG || 100;
      out += `<defs><clipPath id="${clipId}"><circle cx="${fmt(zcx)}" cy="${fmt(zcy)}" r="${fmt(zr)}" /></clipPath></defs>`;
      out += `<circle cx="${fmt(zcx)}" cy="${fmt(zcy)}" r="${fmt(zr)}" fill="#ffffff" stroke="#ec4899" stroke-width="1.8" />`;

      // Draw zoomed arc centered far top-left so arc curves gently across magnifier
      const bigR = zr * 2.4;
      const arcCx = zcx - bigR * 0.72;
      const arcCy = zcy - bigR * 0.35;
      const midAng = Math.atan2(zcy - arcCy, zcx + zr * 0.42 - arcCx);
      const radPerG = 0.00145 * (300 / spanG);

      let zg = '';
      // Green rim arc
      zg += `<circle cx="${fmt(arcCx)}" cy="${fmt(arcCy)}" r="${fmt(bigR + 4)}" fill="none" stroke="${bodyColor}" stroke-width="6" />`;
      zg += `<circle cx="${fmt(arcCx)}" cy="${fmt(arcCy)}" r="${fmt(bigR)}" fill="none" stroke="#1e293b" stroke-width="1.4" />`;

      // Draw red needle first so labels with white halo always stay crisp on top
      const nx1 = arcCx + (bigR - 64) * Math.cos(midAng);
      const ny1 = arcCy + (bigR - 64) * Math.sin(midAng);
      const nx2 = arcCx + (bigR - 2) * Math.cos(midAng);
      const ny2 = arcCy + (bigR - 2) * Math.sin(midAng);
      zg += `<line x1="${fmt(nx1)}" y1="${fmt(ny1)}" x2="${fmt(nx2)}" y2="${fmt(ny2)}" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round" />`;
      const startG = Math.floor((valueG - spanG) / tickStepG) * tickStepG;
      const endG = Math.ceil((valueG + spanG) / tickStepG) * tickStepG;
      let zgLabels = '';
      for (let g = startG; g <= endG; g += tickStepG) {
        if (g < 0 || g > maxG) continue;
        const a = midAng + (g - valueG) * radPerG;
        const isLbl = g % labelStepG === 0;
        const isMid = !isLbl && g % (labelStepG / 2) === 0;
        const tLen = isLbl ? 12 : (isMid ? 8.5 : 5);
        const x1 = arcCx + bigR * Math.cos(a);
        const y1 = arcCy + bigR * Math.sin(a);
        const x2 = arcCx + (bigR - tLen) * Math.cos(a);
        const y2 = arcCy + (bigR - tLen) * Math.sin(a);
        zg += `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="#1e293b" stroke-width="${isLbl ? 1.6 : 0.9}" />`;
        if (isLbl) {
          const lx = arcCx + (bigR - 34) * Math.cos(a);
          const ly = arcCy + (bigR - 34) * Math.sin(a);
          const lbl = g % 1000 === 0 ? (g / 1000) + ' kg' : g + ' g';
          zgLabels += haloText(lx, ly, lbl, { fontSize: 10.5, weight: 'bold', fill: '#111827', haloWidth: 4.8 });
        }
      }
      zg += zgLabels;
      out += `<g clip-path="url(#${clipId})">${zg}</g>`;
      out += `<circle cx="${fmt(zcx)}" cy="${fmt(zcy)}" r="${fmt(zr)}" fill="none" stroke="#ec4899" stroke-width="1.8" />`;
    }
    return out;
  }

  // ===== Picture Graph & Category Box Chart =====
  function pictureGraph(opts) {
    const o = opts || {};
    const title = o.title || '';
    const col1Header = o.col1Header || '이름';
    const col2Header = o.col2Header || '수';
    const rows = o.rows || [];
    const iconType = o.iconType || 'book'; // 'book' | 'bottle' | 'empty'
    const legend = o.legend || []; // [{size:'big'|'small'|'symbol', label:'10권', symbol:'◎'}]
    const col1W = o.col1W || 72;
    const col2W = o.col2W || 245;
    const rowH = o.rowH || 34;
    const headerH = 28;
    const titleH = title ? 26 : 6;
    const legendW = legend.length ? 86 : 12;
    const pad = 10;
    const w = pad * 2 + col1W + col2W + legendW;
    const tableH = headerH + rows.length * rowH;
    const h = pad * 2 + titleH + tableH;

    let body = '';
    if (title) {
      body += text(pad + (col1W + col2W) / 2, pad + 11, title, { fontSize: 13.5, weight: 'bold' });
    }
    const tx = pad, ty = pad + titleH;
    // Header row
    body += `<rect x="${fmt(tx)}" y="${fmt(ty)}" width="${fmt(col1W + col2W)}" height="${fmt(headerH)}" fill="#e2e8f0" stroke="#334155" stroke-width="1.4" />`;
    body += `<line x1="${fmt(tx + col1W)}" y1="${fmt(ty)}" x2="${fmt(tx + col1W)}" y2="${fmt(ty + tableH)}" stroke="#334155" stroke-width="1.4" />`;
    body += text(tx + col1W / 2, ty + headerH / 2, col1Header, { fontSize: 12, weight: 'bold' });
    body += text(tx + col1W + col2W / 2, ty + headerH / 2, col2Header, { fontSize: 12, weight: 'bold' });

    // Data rows
    rows.forEach((r, idx) => {
      const ry = ty + headerH + idx * rowH;
      body += `<rect x="${fmt(tx)}" y="${fmt(ry)}" width="${fmt(col1W)}" height="${fmt(rowH)}" fill="#f8fafc" stroke="#334155" stroke-width="1.2" />`;
      body += `<rect x="${fmt(tx + col1W)}" y="${fmt(ry)}" width="${fmt(col2W)}" height="${fmt(rowH)}" fill="#ffffff" stroke="#334155" stroke-width="1.2" />`;
      body += text(tx + col1W / 2, ry + rowH / 2, r.name, { fontSize: 12, weight: 'bold' });

      const big = r.big || 0;
      const small = r.small || 0;
      let cx = tx + col1W + 16;
      const cy = ry + rowH / 2;
      if (iconType === 'book') {
        for (let i = 0; i < big; i++) {
          body += bookIcon(cx, cy, 18, 24, { fill: o.iconFill || '#fca5a5', spine: o.iconSpine || '#ef4444', label: '책' });
          cx += 23;
        }
        for (let i = 0; i < small; i++) {
          body += bookIcon(cx - 2, cy + 3, 11, 15, { fill: o.iconFill || '#fca5a5', spine: o.iconSpine || '#ef4444', label: '' });
          cx += 15;
        }
      } else if (iconType === 'bottle') {
        for (let i = 0; i < big; i++) {
          body += bottleIcon(cx, cy, 14, 26, { liquid: o.iconFill || '#22c55e', cap: o.iconCap || '#15803d' });
          cx += 19;
        }
        for (let i = 0; i < small; i++) {
          body += bottleIcon(cx - 2, cy + 4, 10, 17, { liquid: o.iconFill || '#22c55e', cap: o.iconCap || '#15803d' });
          cx += 13;
        }
      } else if (iconType === 'circle') {
        const fillC = o.iconFill || '#38bdf8';
        for (let i = 0; i < big; i++) {
          body += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="9.5" fill="${fillC}" stroke="#1e293b" stroke-width="1.3" />`;
          body += `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="4.2" fill="#ffffff" stroke="#1e293b" stroke-width="1" />`;
          cx += 23;
        }
        for (let i = 0; i < small; i++) {
          body += `<circle cx="${fmt(cx - 2)}" cy="${fmt(cy + 2)}" r="5.5" fill="${fillC}" stroke="#1e293b" stroke-width="1.1" />`;
          cx += 15;
        }
      }
    });

    // Legend on right bottom
    if (legend.length) {
      const lx = tx + col1W + col2W + 10;
      const lh = 26;
      const startLy = ty + tableH - legend.length * lh + 8;
      legend.forEach((lg, idx) => {
        const cy = startLy + idx * lh;
        if (lg.size === 'big') {
          if (iconType === 'book') body += bookIcon(lx + 10, cy, 16, 21, { fill: o.iconFill || '#fca5a5', spine: o.iconSpine || '#ef4444', label: '책' });
          else if (iconType === 'bottle') body += bottleIcon(lx + 10, cy, 13, 22, { liquid: o.iconFill || '#22c55e', cap: o.iconCap || '#15803d' });
          else if (iconType === 'circle') {
            const fillC = o.iconFill || '#38bdf8';
            body += `<circle cx="${fmt(lx + 10)}" cy="${fmt(cy)}" r="8.5" fill="${fillC}" stroke="#1e293b" stroke-width="1.2" />`;
            body += `<circle cx="${fmt(lx + 10)}" cy="${fmt(cy)}" r="3.6" fill="#ffffff" stroke="#1e293b" stroke-width="0.9" />`;
          }
        } else if (lg.size === 'small') {
          if (iconType === 'book') body += bookIcon(lx + 10, cy + 2, 10, 14, { fill: o.iconFill || '#fca5a5', spine: o.iconSpine || '#ef4444', label: '' });
          else if (iconType === 'bottle') body += bottleIcon(lx + 10, cy + 2, 9, 15, { liquid: o.iconFill || '#22c55e', cap: o.iconCap || '#15803d' });
          else if (iconType === 'circle') {
            const fillC = o.iconFill || '#38bdf8';
            body += `<circle cx="${fmt(lx + 10)}" cy="${fmt(cy + 1)}" r="5.2" fill="${fillC}" stroke="#1e293b" stroke-width="1.1" />`;
          }
        } else if (lg.symbol) {
          body += text(lx + 10, cy, lg.symbol, { fontSize: 13, weight: 'bold' });
        }
        if (lg.blankBox) {
          body += `<rect x="${fmt(lx + 24)}" y="${fmt(cy - 9)}" width="44" height="18" fill="#ffffff" stroke="#334155" stroke-width="1.2" />`;
        } else if (lg.label) {
          body += text(lx + 26, cy, lg.label, { fontSize: 11.5, anchor: 'start' });
        }
      });
    }

    return svgWrap(w, h, body, { bg: '#ffffff' });
  }

  function categoryBoxChart(opts) {
    const o = opts || {};
    const title = o.title || '';
    const titleBg = o.titleBg || '';
    const layout = o.layout || '2x2'; // '2x2' | '1x4'
    const symbol = o.symbol || 'star'; // 'star' | 'heart' | 'dot'
    const fill = o.fill || (symbol === 'star' ? '#facc15' : (symbol === 'heart' ? '#ef4444' : '#111827'));
    const headerBg = o.headerBg || '#cbd5e1';
    const items = o.items || [];
    const pad = 10;
    const titleH = title ? 28 : 4;

    if (layout === '2x2') {
      const cw = 166, ch = 90;
      const w = pad * 2 + cw * 2;
      const h = pad * 2 + titleH + ch * 2;
      let body = '';
      if (title) {
        body += text(w / 2, pad + 12, title, { fontSize: 14, weight: 'bold' });
      }
      const oy = pad + titleH;
      items.slice(0, 4).forEach((it, idx) => {
        const r = Math.floor(idx / 2), c = idx % 2;
        const x = pad + c * cw, y = oy + r * ch;
        body += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(cw)}" height="${fmt(ch)}" fill="#ffffff" stroke="#334155" stroke-width="1.4" />`;
        body += `<rect x="${fmt(x)}" y="${fmt(y)}" width="64" height="22" fill="${headerBg}" stroke="#334155" stroke-width="1.2" />`;
        body += text(x + 32, y + 11, it.name, { fontSize: 11.5, weight: 'bold' });
        // Place symbols cleanly in a deterministic grid with slight organic stagger
        const cnt = it.count || 0;
        const cols = cnt <= 4 ? 2 : (cnt <= 6 ? 3 : 4);
        const rows = Math.ceil(cnt / cols);
        const areaX = x + 18, areaY = y + 32, areaW = cw - 36, areaH = ch - 42;
        for (let k = 0; k < cnt; k++) {
          const rr = Math.floor(k / cols), cc = k % cols;
          const rowCnt = Math.min(cols, cnt - rr * cols);
          const sx = areaX + ((cc + 0.5) / rowCnt) * areaW;
          const sy = areaY + ((rr + 0.5) / rows) * areaH + ((k % 2 === 0 ? -3 : 3));
          if (symbol === 'star') body += star(sx, sy, 9.5, { fill });
          else if (symbol === 'heart') body += heart(sx, sy, 7.5, { fill });
          else body += `<circle cx="${fmt(sx)}" cy="${fmt(sy)}" r="4.2" fill="${fill}" />`;
        }
      });
      return svgWrap(w, h, body, { bg: '#ffffff' });
    }

    // 1x4 layout
    const cw = 90, ch = 88, gap = 8;
    const n = items.length || 4;
    const w = pad * 2 + n * cw + (n - 1) * gap;
    const h = pad * 2 + titleH + ch + 14;
    let body = '';
    if (title) {
      if (titleBg) {
        const tw = Math.min(w - 40, title.length * 14 + 28);
        body += `<rect x="${fmt(w / 2 - tw / 2)}" y="${fmt(pad)}" width="${fmt(tw)}" height="22" rx="4" fill="${titleBg}" />`;
      }
      body += text(w / 2, pad + 11, title, { fontSize: 13.5, weight: 'bold' });
    }
    const oy = pad + titleH + 8;
    items.forEach((it, idx) => {
      const x = pad + idx * (cw + gap), y = oy;
      body += `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(cw)}" height="${fmt(ch)}" fill="#ffffff" stroke="#334155" stroke-width="1.4" />`;
      const pillW = Math.min(cw - 14, Math.max(44, it.name.length * 13 + 12));
      body += `<rect x="${fmt(x + cw / 2 - pillW / 2)}" y="${fmt(y - 10)}" width="${fmt(pillW)}" height="20" rx="3" fill="${headerBg}" stroke="#334155" stroke-width="1.2" />`;
      body += text(x + cw / 2, y, it.name, { fontSize: 11.5, weight: 'bold' });
      const cnt = it.count || 0;
      const cols = cnt <= 3 ? cnt || 1 : (cnt <= 6 ? 3 : (cnt <= 8 ? 4 : 4));
      const rows = Math.ceil(cnt / cols);
      const areaX = x + 10, areaY = y + 18, areaW = cw - 20, areaH = ch - 26;
      for (let k = 0; k < cnt; k++) {
        const rr = Math.floor(k / cols), cc = k % cols;
        const rowCnt = Math.min(cols, cnt - rr * cols);
        const sx = areaX + ((cc + 0.5) / rowCnt) * areaW;
        const sy = areaY + ((rr + 0.5) / rows) * areaH;
        if (symbol === 'star') body += star(sx, sy, 7.5, { fill });
        else if (symbol === 'heart') body += heart(sx, sy, 6.2, { fill });
        else body += `<circle cx="${fmt(sx)}" cy="${fmt(sy)}" r="4.2" fill="${fill}" />`;
      }
    });
    return svgWrap(w, h, body, { bg: '#ffffff' });
  }

  const PT = {
    FONT_SANS,
    FONT_SERIF,
    FONT_MONO,
    fmt,
    esc,
    text,
    haloText,
    multilineText,
    svgWrap,
    fraction,
    arrow,
    blockArrow,
    starPoints,
    star,
    heart,
    triangle,
    tokenIcon,
    bookIcon,
    bottleIcon,
    beaker,
    cup,
    bowl,
    bottle,
    kettle,
    pitcher,
    pot,
    panBalance,
    dialScale,
    pictureGraph,
    categoryBoxChart
  };

  root.PT = PT;
  if (hostModule) hostModule.exports = PT;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

  });
  const TEMPLATES = {};
  const META = {};
  (function() {
    const tpl = loadCJS(function(module, exports) {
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

    });
    const pt = PT_CORES.B2;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_110'] = {
      img_id: 'IMG_110',
      batch: 'B2',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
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

    });
    const pt = PT_CORES.B2;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_111'] = {
      img_id: 'IMG_111',
      batch: 'B2',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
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

    });
    const pt = PT_CORES.B2;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_112'] = {
      img_id: 'IMG_112',
      batch: 'B2',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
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

    });
    const pt = PT_CORES.B2;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_113'] = {
      img_id: 'IMG_113',
      batch: 'B2',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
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

    });
    const pt = PT_CORES.B2;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_114'] = {
      img_id: 'IMG_114',
      batch: 'B2',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_272",
    img_ids: ["IMG_272"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "세 자리 수 곱셈 수 모형 (134×2)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "h": 1,
      "t": 3,
      "o": 4,
      "groups": 2,
      "cell": 6
    },
    variationParams: {
      "h": 1,
      "t": 2,
      "o": 3,
      "groups": 3,
      "cell": 5.5
    },
    render(p, PT) {
      const c = p.cell || 6;
      const flatS = c * 10;
      const groupW = p.h * (flatS + 8) + (p.t > 0 ? 4 + p.t * (c + 5) : 0) + (p.o > 0 ? 8 + c : 0) + 14;
      const boxW = p.groups * groupW + 16;
      const boxH = flatS + 26;
      const W = boxW + 24, H = boxH + 24;
      let s = PT.rect(12, 12, boxW, boxH, { fill: '#fffdf7', stroke: '#f59f00', 'stroke-width': 1.6, rx: 8, ry: 8 });
      for (let g = 0; g < p.groups; g++) {
        let x = 22 + g * groupW;
        const y = 25;
        if (g > 0) {
          s += PT.dashedLine(x - 8, 16, x - 8, 12 + boxH - 4, { stroke: '#888888', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
        }
        for (let i = 0; i < p.h; i++) {
          s += PT.block100(x, y, c);
          x += flatS + 8;
        }
        if (p.t > 0) x += 4;
        for (let i = 0; i < p.t; i++) {
          s += PT.block10(x, y, c);
          x += c + 5;
        }
        if (p.o > 0) x += 6;
        const oStartY = y + flatS - p.o * (c + 4) + 4;
        for (let i = 0; i < p.o; i++) {
          s += PT.block1(x, oStartY + i * (c + 4), c);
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_272'] = {
      img_id: 'IMG_272',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_273",
    img_ids: ["IMG_273"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "세로 곱셈 부분곱 가리기 (173×3)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "a": 173,
      "b": 3,
      "hideLine": 2
    },
    variationParams: {
      "a": 142,
      "b": 4,
      "hideLine": 2
    },
    render(p, PT) {
      const W = 152, H = 220;
      const ones = (p.a % 10) * p.b;
      const tens = (Math.floor((p.a % 100) / 10) * 10) * p.b;
      const hundreds = (Math.floor(p.a / 100) * 100) * p.b;
      const total = p.a * p.b;
      const rx = 116;
      let s = '';
      s += PT.text(rx, 28, String(p.a), { 'font-size': 26, 'font-weight': '600', 'text-anchor': 'end' });
      s += PT.text(36, 60, '×', { 'font-size': 24, 'font-weight': '600' });
      s += PT.text(rx, 60, String(p.b), { 'font-size': 26, 'font-weight': '600', 'text-anchor': 'end' });
      s += PT.line(24, 76, 128, 76, { stroke: '#111111', 'stroke-width': 2 });

      const rows = [ones, tens, hundreds];
      const ys = [102, 134, 166];
      rows.forEach((val, idx) => {
        if (idx + 1 === p.hideLine) {
          s += PT.ellipse(90, ys[idx], 28, 13, { fill: '#999999', stroke: '#777777', 'stroke-width': 1 });
        } else {
          s += PT.text(rx, ys[idx], String(val), { 'font-size': 25, 'font-weight': '600', 'text-anchor': 'end' });
        }
      });
      s += PT.line(24, 182, 128, 182, { stroke: '#111111', 'stroke-width': 2 });
      s += PT.text(rx, 204, String(total), { 'font-size': 26, 'font-weight': '700', 'text-anchor': 'end' });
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_273'] = {
      img_id: 'IMG_273',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_274",
    img_ids: ["IMG_274"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "대각선 곱셈 도식",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "top": 52,
      "left": 43,
      "right": 19
    },
    variationParams: {
      "top": 38,
      "left": 27,
      "right": 14
    },
    render(p, PT) {
      const W = 280, H = 160;
      const cx = W / 2, topY = 20;
      const d = 38;
      // Diamond cells along two 45-degree arms
      // Top diamond: center (cx, topY+d)
      const pTop = [cx, topY];
      const pL1 = [cx - d, topY + d];
      const pR1 = [cx + d, topY + d];
      const pMid = [cx, topY + 2 * d];
      const pL2 = [cx - 2 * d, topY + 2 * d];
      const pL3 = [cx - d, topY + 3 * d];
      const pR2 = [cx + 2 * d, topY + 2 * d];
      const pR3 = [cx + d, topY + 3 * d];
      // Bottom triangles
      const pLBot1 = [cx - 3 * d, topY + 3 * d];
      const pLBot2 = [cx - d, topY + 3 * d];
      const pRBot1 = [cx + d, topY + 3 * d];
      const pRBot2 = [cx + 3 * d, topY + 3 * d];

      let s = '';
      // Shaded diamonds
      s += PT.polygon([pTop, pR1, pMid, pL1], { fill: '#dcdcdc', stroke: '#222222', 'stroke-width': 1.5 });
      s += PT.polygon([pL1, pMid, pL3, pL2], { fill: '#dcdcdc', stroke: '#222222', 'stroke-width': 1.5 });
      s += PT.polygon([pR1, pR2, pR3, pMid], { fill: '#dcdcdc', stroke: '#222222', 'stroke-width': 1.5 });
      // White answer triangles
      s += PT.polygon([pL2, pL3, pLBot1], { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.5 });
      s += PT.polygon([pR2, pRBot2, pR3], { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.5 });

      // Numbers
      s += PT.text(cx, topY + d, String(p.top), { 'font-size': 16, 'font-weight': '700' });
      s += PT.text(cx - d, topY + 2 * d, String(p.left), { 'font-size': 16, 'font-weight': '700' });
      s += PT.text(cx + d, topY + 2 * d, String(p.right), { 'font-size': 16, 'font-weight': '700' });

      // Side multiplication arrows with circled ×
      s += PT.arrow(cx - d - 10, topY + 12, cx - 2 * d - 24, topY + 2 * d + 12, { stroke: '#333333', 'stroke-width': 1.3, headLen: 6 });
      s += PT.circle(cx - 1.5 * d - 18, topY + d + 10, 10, { fill: '#ffffff', stroke: '#333333', 'stroke-width': 1.2 });
      s += PT.text(cx - 1.5 * d - 18, topY + d + 10, '×', { 'font-size': 13, 'font-weight': '700' });

      s += PT.arrow(cx + d + 10, topY + 12, cx + 2 * d + 24, topY + 2 * d + 12, { stroke: '#333333', 'stroke-width': 1.3, headLen: 6 });
      s += PT.circle(cx + 1.5 * d + 18, topY + d + 10, 10, { fill: '#ffffff', stroke: '#333333', 'stroke-width': 1.2 });
      s += PT.text(cx + 1.5 * d + 18, topY + d + 10, '×', { 'font-size': 13, 'font-weight': '700' });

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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_274'] = {
      img_id: 'IMG_274',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_275",
    img_ids: ["IMG_275"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "모눈 넓이 모델 두 자리 수 곱셈",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "a1": 20,
      "a2": 6,
      "b1": 10,
      "b2": 3
    },
    variationParams: {
      "a1": 20,
      "a2": 4,
      "b1": 10,
      "b2": 5
    },
    render(p, PT) {
      const cell = 7;
      const totalCols = p.b1 + p.b2;
      const totalRows = p.a1 + p.a2;
      const gx = 104, gy = 14;
      const gw = totalCols * cell, gh = totalRows * cell;
      const W = gx * 2 + gw, H = gy * 2 + gh;
      const w1 = p.b1 * cell, w2 = p.b2 * cell;
      const h1 = p.a1 * cell, h2 = p.a2 * cell;
      let s = '';

      // 4 colored sub-regions
      s += PT.rect(gx, gy, w1, h1, { fill: '#90c2f8', stroke: 'none' });
      s += PT.rect(gx + w1, gy, w2, h1, { fill: '#cde4fd', stroke: 'none' });
      s += PT.rect(gx, gy + h1, w1, h2, { fill: '#94a9b8', stroke: 'none' });
      s += PT.rect(gx + w1, gy + h1, w2, h2, { fill: '#fff8e1', stroke: 'none' });

      // Fine unit grid
      for (let c = 1; c < totalCols; c++) {
        s += PT.line(gx + c * cell, gy, gx + c * cell, gy + gh, { stroke: '#6ea8dc', 'stroke-width': 0.45, 'stroke-dasharray': '1.5,1.5' });
      }
      for (let r = 1; r < totalRows; r++) {
        s += PT.line(gx, gy + r * cell, gx + gw, gy + r * cell, { stroke: '#6ea8dc', 'stroke-width': 0.45, 'stroke-dasharray': '1.5,1.5' });
      }
      // Major region borders
      s += PT.rect(gx, gy, gw, gh, { fill: 'none', stroke: '#3a7bc8', 'stroke-width': 1.4 });
      s += PT.line(gx + w1, gy, gx + w1, gy + gh, { stroke: '#e57373', 'stroke-width': 1.3 });
      s += PT.line(gx, gy + h1, gx + gw, gy + h1, { stroke: '#e57373', 'stroke-width': 1.3 });

      // Callout badges (left & right)
      function badge(bx, by, label, borderCol, fillCol, side) {
        const bw = 64, bh = 26;
        let out = PT.rect(bx, by - bh / 2, bw, bh, { fill: fillCol, stroke: borderCol, 'stroke-width': 1.5, rx: 5, ry: 5 });
        out += PT.text(bx + bw / 2, by, label, { 'font-size': 13, 'font-weight': '700' });
        if (side === 'left') {
          out += PT.arrow(bx + bw + 3, by, gx - 5, by, { stroke: borderCol, 'stroke-width': 1.4, headLen: 5.5 });
        } else {
          out += PT.arrow(bx - 3, by, gx + gw + 5, by, { stroke: borderCol, 'stroke-width': 1.4, headLen: 5.5 });
        }
        return out;
      }

      const yTop = gy + h1 / 2;
      const yBot = gy + h1 + h2 / 2;
      s += badge(14, yTop, `${p.b1}×${p.a1}`, '#e57373', '#ffebee', 'left');
      s += badge(14, yBot, `${p.b1}×${p.a2}`, '#66bb6a', '#e8f5e9', 'left');
      s += badge(gx + gw + 26, yTop, `${p.b2}×${p.a1}`, '#9575cd', '#ede7f6', 'right');
      s += badge(gx + gw + 26, yBot, `${p.b2}×${p.a2}`, '#ffb74d', '#fff8e1', 'right');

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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_275'] = {
      img_id: 'IMG_275',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_276",
    img_ids: ["IMG_276"],
    classification: "UNIQUE",
    strategy: "전략 C",
    title: "정오각형 둘레 도형 (캐릭터 제거 재설계)",
    replacement_plan: "수영장 캐릭터 삽화 -> 캐릭터 제거 후 순수 오각형 둘레 도형으로 재설계",
    defaultParams: {
      "sides": 5,
      "sideLen": 856,
      "unit": "cm",
      "fill": "#e1f5fe"
    },
    variationParams: {
      "sides": 5,
      "sideLen": 624,
      "unit": "cm",
      "fill": "#e8f5e9"
    },
    render(p, PT) {
      const W = 246, H = 206, cx = 110, cy = 116, r = 72;
      const pts = PT.regularPolygonPts(cx, cy, r, p.sides, -90);
      let s = PT.polygon(pts, { fill: p.fill, stroke: '#1565c0', 'stroke-width': 2.2 });
      // Equal-side tick marks on every edge
      for (let i = 0; i < p.sides; i++) {
        const a = pts[i], b = pts[(i + 1) % p.sides];
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len, ny = dx / len;
        s += PT.line(mx - nx * 4, my - ny * 4, mx + nx * 4, my + ny * 4, { stroke: '#1565c0', 'stroke-width': 1.5 });
      }
      // Outward dimension arc on upper-right edge (pts[0] -> pts[1])
      s += PT.dimArc(pts[0][0], pts[0][1], pts[1][0], pts[1][1], `${p.sideLen} ${p.unit}`, {
        bulge: -18,
        stroke: '#333333',
        fontSize: 14,
        labelOffset: -12,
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_276'] = {
      img_id: 'IMG_276',
      batch: 'B4',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_277",
    img_ids: ["IMG_277"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "세 자리 수 곱셈 수 모형 (142×2)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "h": 1,
      "t": 4,
      "o": 2,
      "groups": 2,
      "cell": 6
    },
    variationParams: {
      "h": 2,
      "t": 1,
      "o": 3,
      "groups": 2,
      "cell": 5.5
    },
    render(p, PT) {
      const c = p.cell || 6;
      const flatS = c * 10;
      const groupW = p.h * (flatS + 8) + (p.t > 0 ? 4 + p.t * (c + 5) : 0) + (p.o > 0 ? 8 + c : 0) + 14;
      const boxW = p.groups * groupW + 16;
      const boxH = flatS + 26;
      const W = boxW + 24, H = boxH + 24;
      let s = PT.rect(12, 12, boxW, boxH, { fill: '#fffdf7', stroke: '#f59f00', 'stroke-width': 1.6, rx: 8, ry: 8 });
      for (let g = 0; g < p.groups; g++) {
        let x = 22 + g * groupW;
        const y = 25;
        if (g > 0) {
          s += PT.dashedLine(x - 8, 16, x - 8, 12 + boxH - 4, { stroke: '#888888', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
        }
        for (let i = 0; i < p.h; i++) {
          s += PT.block100(x, y, c);
          x += flatS + 8;
        }
        if (p.t > 0) x += 4;
        for (let i = 0; i < p.t; i++) {
          s += PT.block10(x, y, c);
          x += c + 5;
        }
        if (p.o > 0) x += 6;
        const oStartY = y + flatS - p.o * (c + 4) + 4;
        for (let i = 0; i < p.o; i++) {
          s += PT.block1(x, oStartY + i * (c + 4), c);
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_277'] = {
      img_id: 'IMG_277',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_278",
    img_ids: ["IMG_278"],
    classification: "UNIQUE",
    strategy: "전략 B",
    title: "학생별 세 자리 수 곱셈 카드 (캐릭터 제거)",
    replacement_plan: "남녀 캐릭터+수식 -> 캐릭터 제거 후 수식 텍스트화",
    defaultParams: {
      "cards": [
        {
          "name": "소연",
          "expr": "562 × 4",
          "color": "#d81b60",
          "bg": "#fce4ec"
        },
        {
          "name": "중기",
          "expr": "460 × 5",
          "color": "#1e88e5",
          "bg": "#e3f2fd"
        }
      ]
    },
    variationParams: {
      "cards": [
        {
          "name": "하은",
          "expr": "348 × 6",
          "color": "#00897b",
          "bg": "#e0f2f1"
        },
        {
          "name": "도윤",
          "expr": "425 × 5",
          "color": "#6d4c41",
          "bg": "#efebe9"
        }
      ]
    },
    render(p, PT) {
      const W = 320, H = 112;
      const cw = 136, ch = 80;
      let s = '';
      p.cards.forEach((c, i) => {
        const x = 16 + i * (cw + 16);
        const y = 16;
        s += PT.rect(x, y, cw, ch, { fill: c.bg, stroke: c.color, 'stroke-width': 2, rx: 12, ry: 12 });
        s += PT.rect(x + cw / 2 - 30, y - 10, 60, 22, { fill: c.color, stroke: 'none', rx: 11, ry: 11 });
        s += PT.text(x + cw / 2, y + 1, c.name, { 'font-size': 12.5, 'font-weight': '700', fill: '#ffffff' });
        s += PT.text(x + cw / 2, y + 48, c.expr, { 'font-size': 21, 'font-weight': '700', fill: '#111111' });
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_278'] = {
      img_id: 'IMG_278',
      batch: 'B4',
      classification: "UNIQUE",
      strategy: "전략 B",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_279",
    img_ids: ["IMG_279"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "숫자 카드 (4)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "digit": "4",
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "digit": "7",
      "stroke": "#2e8b2e"
    },
    render(p, PT) {
      return PT.svg(96, 122, PT.numberCard(12, 12, 72, 98, p.digit, { stroke: p.stroke, fontSize: 52 }), { bg: '#ffffff' });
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_279'] = {
      img_id: 'IMG_279',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_280",
    img_ids: ["IMG_280"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "숫자 카드 (6)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "digit": "6",
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "digit": "9",
      "stroke": "#2e8b2e"
    },
    render(p, PT) {
      return PT.svg(96, 122, PT.numberCard(12, 12, 72, 98, p.digit, { stroke: p.stroke, fontSize: 52 }), { bg: '#ffffff' });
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_280'] = {
      img_id: 'IMG_280',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_281",
    img_ids: ["IMG_281"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "네 변의 길이가 같은 사각형 (마름모 둘레)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "sideLen": 149,
      "unit": "cm",
      "skew": 54
    },
    variationParams: {
      "sideLen": 235,
      "unit": "cm",
      "skew": 42
    },
    render(p, PT) {
      const W = 282, H = 138;
      const x0 = 20, y0 = 20, w = 112, h = 96;
      const A = [x0 + p.skew, y0];
      const B = [x0 + p.skew + w, y0];
      const C = [x0 + w, y0 + h];
      const D = [x0, y0 + h];
      let s = PT.polygon([A, B, C, D], { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2 });
      s += PT.dimArc(B[0], B[1], C[0], C[1], `${p.sideLen} ${p.unit}`, {
        bulge: -24,
        stroke: '#333333',
        fontSize: 15,
        labelOffset: -18,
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_281'] = {
      img_id: 'IMG_281',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_282",
    img_ids: ["IMG_282"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "숫자 카드 (8)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "digit": "8",
      "stroke": "#2e8b2e"
    },
    variationParams: {
      "digit": "3",
      "stroke": "#2e8b2e"
    },
    render(p, PT) {
      return PT.svg(96, 122, PT.numberCard(12, 12, 72, 98, p.digit, { stroke: p.stroke, fontSize: 52 }), { bg: '#ffffff' });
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_282'] = {
      img_id: 'IMG_282',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_283",
    img_ids: ["IMG_283"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "색 테이프 겹쳐 이어 붙이기",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "stripLen": 25,
      "overlap": 4,
      "unit": "cm",
      "fill": "#8ce68c",
      "overlapFill": "#45b845"
    },
    variationParams: {
      "stripLen": 30,
      "overlap": 5,
      "unit": "cm",
      "fill": "#90caf9",
      "overlapFill": "#42a5f5"
    },
    render(p, PT) {
      const W = 360, H = 114;
      const y = 46, h = 24;
      const x0 = 18;
      const sw = 128, ow = 22;
      const x1 = x0 + sw - ow;
      const x2 = x1 + sw - ow;
      const xEnd = W - 20;
      let s = '';

      // Strip 1
      s += PT.rect(x0, y, sw, h, { fill: p.fill, stroke: '#111111', 'stroke-width': 1.5 });
      // Strip 2
      s += PT.rect(x1, y, sw, h, { fill: p.fill, stroke: '#111111', 'stroke-width': 1.5 });
      // Strip 3 (cut/jagged continuation on right)
      const d3 = `M ${x2} ${y} L ${xEnd} ${y} L ${xEnd - 5} ${y + h * 0.35} L ${xEnd + 2} ${y + h * 0.65} L ${xEnd - 4} ${y + h} L ${x2} ${y + h} Z`;
      s += PT.path(d3, { fill: p.fill, stroke: '#111111', 'stroke-width': 1.5 });

      // Overlap 1 & Overlap 2 darker fills
      s += PT.rect(x1, y, ow, h, { fill: p.overlapFill, stroke: '#111111', 'stroke-width': 1.3 });
      s += PT.rect(x2, y, ow, h, { fill: p.overlapFill, stroke: '#111111', 'stroke-width': 1.3 });

      // Top dashed arcs for strip lengths
      s += PT.dimArc(x0, y - 2, x0 + sw, y - 2, `${p.stripLen} ${p.unit}`, { bulge: -16, stroke: '#333333', fontSize: 13, labelOffset: -4 });
      s += PT.dimArc(x1, y - 2, x1 + sw, y - 2, `${p.stripLen} ${p.unit}`, { bulge: -16, stroke: '#333333', fontSize: 13, labelOffset: -4 });

      // Bottom overlap labels
      s += PT.dimArc(x1, y + h + 2, x1 + ow, y + h + 2, `${p.overlap} ${p.unit}`, { bulge: 12, stroke: '#333333', fontSize: 12.5, labelOffset: 8 });
      s += PT.dimArc(x2, y + h + 2, x2 + ow, y + h + 2, `${p.overlap} ${p.unit}`, { bulge: 12, stroke: '#333333', fontSize: 12.5, labelOffset: 8 });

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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_283'] = {
      img_id: 'IMG_283',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_284",
    img_ids: ["IMG_284"],
    classification: "STD",
    strategy: "STD_REUSE",
    title: "세 자리 수 곱셈 수 모형 (132×2)",
    replacement_plan: "표준 수학 기하/수모형/수직선/시계/도표 -> 코드(SVG/TikZ) 1:1 재현 가능",
    defaultParams: {
      "h": 1,
      "t": 3,
      "o": 2,
      "groups": 2,
      "cell": 6
    },
    variationParams: {
      "h": 2,
      "t": 2,
      "o": 1,
      "groups": 2,
      "cell": 5.5
    },
    render(p, PT) {
      const c = p.cell || 6;
      const flatS = c * 10;
      const groupW = p.h * (flatS + 8) + (p.t > 0 ? 4 + p.t * (c + 5) : 0) + (p.o > 0 ? 8 + c : 0) + 14;
      const boxW = p.groups * groupW + 16;
      const boxH = flatS + 26;
      const W = boxW + 24, H = boxH + 24;
      let s = PT.rect(12, 12, boxW, boxH, { fill: '#fffdf7', stroke: '#f59f00', 'stroke-width': 1.6, rx: 8, ry: 8 });
      for (let g = 0; g < p.groups; g++) {
        let x = 22 + g * groupW;
        const y = 25;
        if (g > 0) {
          s += PT.dashedLine(x - 8, 16, x - 8, 12 + boxH - 4, { stroke: '#888888', 'stroke-width': 1.2, 'stroke-dasharray': '3,3' });
        }
        for (let i = 0; i < p.h; i++) {
          s += PT.block100(x, y, c);
          x += flatS + 8;
        }
        if (p.t > 0) x += 4;
        for (let i = 0; i < p.t; i++) {
          s += PT.block10(x, y, c);
          x += c + 5;
        }
        if (p.o > 0) x += 6;
        const oStartY = y + flatS - p.o * (c + 4) + 4;
        for (let i = 0; i < p.o; i++) {
          s += PT.block1(x, oStartY + i * (c + 4), c);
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

    });
    const pt = PT_CORES.B4;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_284'] = {
      img_id: 'IMG_284',
      batch: 'B4',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_285 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_285",
    img_ids: ["IMG_285"],
    strategy: "STD_REUSE",
    defaultParams: {"totalTens":3,"groups":3},
    variationParams: {"totalTens":4,"groups":4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const total = params.totalTens || 3;
      const groups = params.groups || 3;
      const perGroup = Math.max(1, Math.round(total / groups));
      const rw = 12, rh = 76;
      const leftGap = total <= 4 ? 22 : 16;
      const leftW = total * leftGap + 8;
      const boxInnerGap = perGroup === 1 ? 0 : 16;
      const boxW = Math.max(30, perGroup * 16 + 14);
      const boxGap = 10;
      const rightW = groups * boxW + (groups - 1) * boxGap;
      const pad = 16;
      const arrowW = 24, arrowGap = 14;
      const w = pad * 2 + leftW + arrowGap * 2 + arrowW + rightW;
      const h = 112;
      const rodY = 18;
      let body = '';
      for (let i = 0; i < total; i++) {
        body += PT.tenRod(pad + i * leftGap, rodY, rw, rh);
      }
      const arrowX = pad + leftW + arrowGap;
      body += PT.hollowArrow(arrowX, h / 2, arrowW, 14);
      const rightX0 = arrowX + arrowW + arrowGap;
      for (let g = 0; g < groups; g++) {
        const bx = rightX0 + g * (boxW + boxGap);
        body += '<rect x="' + PT.fmt(bx) + '" y="10" width="' + PT.fmt(boxW) + '" height="92" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />';
        const groupSpan = (perGroup - 1) * 16 + rw + 3;
        const startX = bx + (boxW - groupSpan) / 2;
        for (let k = 0; k < perGroup; k++) {
          body += PT.tenRod(startX + k * 16, rodY, rw, rh);
        }
      }
      return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_285'] = {
      img_id: 'IMG_285',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_286 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_286",
    img_ids: ["IMG_286"],
    strategy: "STD_REUSE",
    defaultParams: {"totalTens":4,"groups":2},
    variationParams: {"totalTens":6,"groups":2},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const total = params.totalTens || 3;
      const groups = params.groups || 3;
      const perGroup = Math.max(1, Math.round(total / groups));
      const rw = 12, rh = 76;
      const leftGap = total <= 4 ? 22 : 16;
      const leftW = total * leftGap + 8;
      const boxInnerGap = perGroup === 1 ? 0 : 16;
      const boxW = Math.max(30, perGroup * 16 + 14);
      const boxGap = 10;
      const rightW = groups * boxW + (groups - 1) * boxGap;
      const pad = 16;
      const arrowW = 24, arrowGap = 14;
      const w = pad * 2 + leftW + arrowGap * 2 + arrowW + rightW;
      const h = 112;
      const rodY = 18;
      let body = '';
      for (let i = 0; i < total; i++) {
        body += PT.tenRod(pad + i * leftGap, rodY, rw, rh);
      }
      const arrowX = pad + leftW + arrowGap;
      body += PT.hollowArrow(arrowX, h / 2, arrowW, 14);
      const rightX0 = arrowX + arrowW + arrowGap;
      for (let g = 0; g < groups; g++) {
        const bx = rightX0 + g * (boxW + boxGap);
        body += '<rect x="' + PT.fmt(bx) + '" y="10" width="' + PT.fmt(boxW) + '" height="92" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />';
        const groupSpan = (perGroup - 1) * 16 + rw + 3;
        const startX = bx + (boxW - groupSpan) / 2;
        for (let k = 0; k < perGroup; k++) {
          body += PT.tenRod(startX + k * 16, rodY, rw, rh);
        }
      }
      return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_286'] = {
      img_id: 'IMG_286',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_287 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_287",
    img_ids: ["IMG_287"],
    strategy: "STD_REUSE",
    defaultParams: {"rows":[{"dividend":74,"divisor":2},{"dividend":81,"divisor":3}]},
    variationParams: {"rows":[{"dividend":68,"divisor":2},{"dividend":96,"divisor":4}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || [{ dividend: 74, divisor: 2 }, { dividend: 81, divisor: 3 }];
      const w = 230, rowH = 68, padY = 14;
      const h = padY * 2 + rows.length * rowH;
      let body = '';
      for (let i = 0; i < rows.length; i++) {
        const r = rows[i];
        const cy = padY + i * rowH + rowH / 2;
        body += PT.text(28, cy, String(r.dividend), { fontSize: 18, weight: 'bold' });
        // Left 3 arrows (top-angled, center, bottom-angled)
        body += PT.arrow(46, cy, 70, cy, { strokeWidth: 1.5, headSize: 6 });
        body += PT.arrow(56, cy - 22, 72, cy - 14, { strokeWidth: 1.3, headSize: 5 });
        body += PT.arrow(56, cy + 22, 72, cy + 14, { strokeWidth: 1.3, headSize: 5 });
        // Operation box
        body += '<rect x="74" y="' + PT.fmt(cy - 18) + '" width="62" height="36" fill="#ffffff" stroke="#111827" stroke-width="1.6" />';
        body += PT.text(105, cy, '÷ ' + r.divisor, { fontSize: 17, weight: 'bold' });
        // Right 3 arrows
        body += PT.arrow(140, cy, 164, cy, { strokeWidth: 1.5, headSize: 6 });
        body += PT.arrow(138, cy - 14, 154, cy - 22, { strokeWidth: 1.3, headSize: 5 });
        body += PT.arrow(138, cy + 14, 154, cy + 22, { strokeWidth: 1.3, headSize: 5 });
        // Blank answer box
        body += '<rect x="170" y="' + PT.fmt(cy - 14) + '" width="44" height="28" fill="#ffffff" stroke="#111827" stroke-width="1.6" />';
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_287'] = {
      img_id: 'IMG_287',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_288 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_288",
    img_ids: ["IMG_288"],
    strategy: "STD_REUSE",
    defaultParams: {"totalTens":9,"groups":3},
    variationParams: {"totalTens":8,"groups":4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const total = params.totalTens || 3;
      const groups = params.groups || 3;
      const perGroup = Math.max(1, Math.round(total / groups));
      const rw = 12, rh = 76;
      const leftGap = total <= 4 ? 22 : 16;
      const leftW = total * leftGap + 8;
      const boxInnerGap = perGroup === 1 ? 0 : 16;
      const boxW = Math.max(30, perGroup * 16 + 14);
      const boxGap = 10;
      const rightW = groups * boxW + (groups - 1) * boxGap;
      const pad = 16;
      const arrowW = 24, arrowGap = 14;
      const w = pad * 2 + leftW + arrowGap * 2 + arrowW + rightW;
      const h = 112;
      const rodY = 18;
      let body = '';
      for (let i = 0; i < total; i++) {
        body += PT.tenRod(pad + i * leftGap, rodY, rw, rh);
      }
      const arrowX = pad + leftW + arrowGap;
      body += PT.hollowArrow(arrowX, h / 2, arrowW, 14);
      const rightX0 = arrowX + arrowW + arrowGap;
      for (let g = 0; g < groups; g++) {
        const bx = rightX0 + g * (boxW + boxGap);
        body += '<rect x="' + PT.fmt(bx) + '" y="10" width="' + PT.fmt(boxW) + '" height="92" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2" />';
        const groupSpan = (perGroup - 1) * 16 + rw + 3;
        const startX = bx + (boxW - groupSpan) / 2;
        for (let k = 0; k < perGroup; k++) {
          body += PT.tenRod(startX + k * 16, rodY, rw, rh);
        }
      }
      return PT.svgWrap(w, h, body);

      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_288'] = {
      img_id: 'IMG_288',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_289 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_289",
    img_ids: ["IMG_289"],
    strategy: "STD_REUSE",
    defaultParams: {"gridN":8,"rCells":3,"points":[{"gx":4,"gy":1,"label":"ㄱ","dx":0,"dy":-13},{"gx":1,"gy":4,"label":"ㄴ","dx":-13,"dy":0},{"gx":4,"gy":4,"label":"ㄷ","dx":0,"dy":-13},{"gx":7,"gy":4,"label":"ㄹ","dx":13,"dy":0},{"gx":4,"gy":6,"label":"ㅁ","dx":0,"dy":-13}]},
    variationParams: {"gridN":8,"rCells":3,"points":[{"gx":4,"gy":1,"label":"ㄱ","dx":0,"dy":-13},{"gx":4,"gy":2,"label":"ㄴ","dx":13,"dy":0},{"gx":4,"gy":4,"label":"ㄷ","dx":0,"dy":-13},{"gx":7,"gy":4,"label":"ㄹ","dx":13,"dy":0},{"gx":4,"gy":7,"label":"ㅁ","dx":0,"dy":14}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.gridN || 8;
      const cell = 22, pad = 22;
      const w = pad * 2 + n * cell, h = pad * 2 + n * cell;
      const cx = pad + (n / 2) * cell, cy = pad + (n / 2) * cell;
      const r = (params.rCells || 3) * cell;
      let body = PT.grid(pad, pad, n, n, cell);
      body += PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      const pts = params.points || [];
      for (let i = 0; i < pts.length; i++) {
        const pt = pts[i];
        const px = pad + pt.gx * cell, py = pad + pt.gy * cell;
        body += PT.dot(px, py, 3.2, '#111827');
        body += PT.haloText(px + (pt.dx || 0), py + (pt.dy || 0), pt.label, { fontSize: 14, weight: 'bold' });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_289'] = {
      img_id: 'IMG_289',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_290 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_290",
    img_ids: ["IMG_290"],
    strategy: "STD_REUSE",
    defaultParams: {"labels":["ㄱ","ㄴ","ㄷ","ㄹ"],"centerLabel":"ㅇ","rotDeg":0},
    variationParams: {"labels":["ㄱ","ㄴ","ㄷ","ㄹ"],"centerLabel":"ㅇ","rotDeg":18},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 210, h = 210, cx = 105, cy = 105, r = 74;
      const rot = params.rotDeg || 0;
      const degs = [-135 + rot, 135 + rot, 45 + rot, -45 + rot];
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      const pts = degs.map(d => PT.polar(cx, cy, r, d));
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Square sides + diagonals
      for (let i = 0; i < 4; i++) {
        const a = pts[i], b = pts[(i + 1) % 4];
        body += PT.line(a.x, a.y, b.x, b.y, { strokeWidth: 1.5 });
      }
      body += PT.line(pts[0].x, pts[0].y, pts[2].x, pts[2].y, { strokeWidth: 1.5 });
      body += PT.line(pts[1].x, pts[1].y, pts[3].x, pts[3].y, { strokeWidth: 1.5 });
      body += PT.dot(cx, cy, 3.2);
      body += PT.haloText(cx - 10, cy - 12, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      for (let i = 0; i < 4; i++) {
        const lp = PT.polar(cx, cy, r + 15, degs[i]);
        body += PT.haloText(lp.x, lp.y, lbls[i], { fontSize: 15, weight: 'bold' });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_290'] = {
      img_id: 'IMG_290',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_291 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_291",
    img_ids: ["IMG_291"],
    strategy: "STD_REUSE",
    defaultParams: {"r":74,"strokeWidth":1.8},
    variationParams: {"r":60,"strokeWidth":1.8},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 190, h = 190, cx = 95, cy = 95, r = params.r || 74;
      let body = PT.circle(cx, cy, r, { strokeWidth: params.strokeWidth || 1.8 });
      body += PT.dot(cx, cy, 3.4);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_291'] = {
      img_id: 'IMG_291',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_292 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_292",
    img_ids: ["IMG_292"],
    strategy: "STD_REUSE",
    defaultParams: {"topChord":"8 cm","rLabel":"5 cm","botChord":"9 cm"},
    variationParams: {"topChord":"10 cm","rLabel":"6 cm","botChord":"11 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 210, h = 210, cx = 105, cy = 105, r = 78;
      // Top chord at y = cy - 44, bottom chord at y = cy + 36
      const yt = cy - 44, dxT = Math.sqrt(r * r - 44 * 44);
      const yb = cy + 36, dxB = Math.sqrt(r * r - 36 * 36);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Top chord
      body += PT.line(cx - dxT, yt, cx + dxT, yt, { strokeWidth: 1.6 });
      body += PT.dimArc(cx - dxT, yt, cx + dxT, yt, params.topChord || '8 cm', { bulge: -18, fontSize: 13.5 });
      // Radius from center to right end of top chord
      body += PT.line(cx, cy, cx + dxT, yt, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, cx + dxT, yt, params.rLabel || '5 cm', { bulge: -20, fontSize: 13.5, labelDx: 6, labelDy: 4 });
      // Bottom chord
      body += PT.line(cx - dxB, yb, cx + dxB, yb, { strokeWidth: 1.6 });
      body += PT.dimArc(cx - dxB, yb, cx + dxB, yb, params.botChord || '9 cm', { bulge: -18, fontSize: 13.5 });
      body += PT.dot(cx, cy, 3.3);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_292'] = {
      img_id: 'IMG_292',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_293 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_293",
    img_ids: ["IMG_293"],
    strategy: "STD_REUSE",
    defaultParams: {"labels":["ㄱ","ㄴ","ㄷ"],"centerLabel":"ㅇ","topHalfAngle":45},
    variationParams: {"labels":["ㄱ","ㄴ","ㄷ"],"centerLabel":"ㅇ","topHalfAngle":58},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 210, h = 216, cx = 105, cy = 106, r = 74;
      const ha = params.topHalfAngle || 45;
      const aG = -90 - ha, aD = -90 + ha, aN = 90;
      const pG = PT.polar(cx, cy, r, aG);
      const pD = PT.polar(cx, cy, r, aD);
      const pN = PT.polar(cx, cy, r, aN);
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ'];
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, pG.x, pG.y, { strokeWidth: 1.5 });
      body += PT.line(cx, cy, pD.x, pD.y, { strokeWidth: 1.5 });
      body += PT.line(cx, cy, pN.x, pN.y, { strokeWidth: 1.5 });
      body += PT.line(pG.x, pG.y, pD.x, pD.y, { strokeWidth: 1.5 });
      body += PT.dot(cx, cy, 3.2);
      body += PT.haloText(cx + 13, cy + 8, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      const lG = PT.polar(cx, cy, r + 15, aG);
      const lD = PT.polar(cx, cy, r + 15, aD);
      const lN = PT.polar(cx, cy, r + 16, aN);
      body += PT.haloText(lG.x, lG.y, lbls[0], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lN.x, lN.y, lbls[1], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lD.x, lD.y, lbls[2], { fontSize: 15, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_293'] = {
      img_id: 'IMG_293',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_294 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_294",
    img_ids: ["IMG_294"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"8 cm","labels":["ㄱ","ㄴ","ㄷ","ㄹ"],"centerLabel":"ㅇ","a1":-145,"a2":-55},
    variationParams: {"dLabel":"12 cm","labels":["ㄱ","ㄴ","ㄷ","ㄹ"],"centerLabel":"ㅇ","a1":-155,"a2":-40},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 216, h = 216, cx = 108, cy = 108, r = 74;
      const a1 = params.a1 !== undefined ? params.a1 : -145;
      const a2 = params.a2 !== undefined ? params.a2 : -55;
      const pG = PT.polar(cx, cy, r, a1), pD = PT.polar(cx, cy, r, a1 + 180);
      const pR = PT.polar(cx, cy, r, a2), pN = PT.polar(cx, cy, r, a2 + 180);
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(pG.x, pG.y, pD.x, pD.y, { strokeWidth: 1.6 });
      body += PT.line(pN.x, pN.y, pR.x, pR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pG.x, pG.y, pD.x, pD.y, params.dLabel || '8 cm', { bulge: 24, fontSize: 14 });
      body += PT.dot(cx, cy, 3.2);
      body += PT.haloText(cx + 3, cy + 16, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      const lG = PT.polar(cx, cy, r + 15, a1);
      const lN = PT.polar(cx, cy, r + 15, a2 + 180);
      const lD = PT.polar(cx, cy, r + 15, a1 + 180);
      const lR = PT.polar(cx, cy, r + 15, a2);
      body += PT.haloText(lG.x, lG.y, lbls[0], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lN.x, lN.y, lbls[1], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lD.x, lD.y, lbls[2], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lR.x, lR.y, lbls[3], { fontSize: 15, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_294'] = {
      img_id: 'IMG_294',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_295 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_295",
    img_ids: ["IMG_295"],
    strategy: "STD_REUSE",
    defaultParams: {"count":2,"heightLabel":"16 cm"},
    variationParams: {"count":3,"heightLabel":"12 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const count = params.count || 2;
      const r = count === 2 ? 48 : 38;
      const d = r * 2;
      const x0 = 18, y0 = 18;
      const rectW = count * d;
      const w = x0 + rectW + 64;
      const h = y0 * 2 + d;
      let body = '<rect x="' + PT.fmt(x0) + '" y="' + PT.fmt(y0) + '" width="' + PT.fmt(rectW) + '" height="' + PT.fmt(d) + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      for (let i = 0; i < count; i++) {
        const cx = x0 + r + i * d, cy = y0 + r;
        body += PT.circle(cx, cy, r, { strokeWidth: 1.6 });
        body += PT.dot(cx, cy, 2.8);
      }
      body += PT.dimArc(x0 + rectW, y0, x0 + rectW, y0 + d, params.heightLabel || '16 cm', { bulge: 24, fontSize: 14, labelDx: 6 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_295'] = {
      img_id: 'IMG_295',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_296 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_296",
    img_ids: ["IMG_296"],
    strategy: "STD_REUSE",
    defaultParams: {"r1":5,"r2":2,"label1":"ㄱ","label2":"ㄴ"},
    variationParams: {"r1":6,"r2":3,"label1":"ㄱ","label2":"ㄴ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r1Val = params.r1 || 5, r2Val = params.r2 || 2;
      const scale = 12.5;
      const R1 = Math.max(36, Math.min(68, r1Val * scale));
      const R2 = Math.max(22, Math.min(48, r2Val * scale));
      const x1 = 20 + R1, x2 = x1 + R1 + R2;
      const cy = 22 + R1;
      const w = x2 + R2 + 24, h = cy + R1 + 20;
      let body = '';
      body += PT.circle(x1, cy, R1, { strokeWidth: 1.7 });
      body += PT.circle(x2, cy, R2, { strokeWidth: 1.7 });
      // Vertical radius up on left circle
      body += PT.line(x1, cy, x1, cy - R1, { strokeWidth: 1.5 });
      body += PT.dimArc(x1, cy - R1, x1, cy, r1Val + ' cm', { bulge: -20, fontSize: 13.5 });
      // Horizontal line from center1 to right edge of circle2
      body += PT.line(x1, cy, x2 + R2, cy, { strokeWidth: 1.5 });
      body += PT.dimArc(x2, cy, x2 + R2, cy, r2Val + ' cm', { bulge: 28, fontSize: 13.5, labelDy: -10 });
      body += PT.dot(x1, cy, 3.1);
      body += PT.dot(x2, cy, 3.1);
      body += PT.haloText(x1, cy + 16, params.label1 || 'ㄱ', { fontSize: 14, weight: 'bold' });
      body += PT.haloText(x2, cy + 16, params.label2 || 'ㄴ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_296'] = {
      img_id: 'IMG_296',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_297 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_297",
    img_ids: ["IMG_297"],
    strategy: "STD_REUSE",
    defaultParams: {"orientation":"vertical","subCount":2},
    variationParams: {"orientation":"horizontal","subCount":2},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, R = 78;
      const n = params.subCount || 2;
      const r = R / n;
      let body = PT.circle(cx, cy, R, { strokeWidth: 1.8 });
      if (params.orientation === 'horizontal') {
        body += PT.line(cx - R, cy, cx + R, cy, { strokeWidth: 1.4 });
        for (let i = 0; i < n; i++) {
          const sx = cx - R + r + i * 2 * r;
          body += PT.circle(sx, cy, r, { strokeWidth: 1.6 });
          body += PT.dot(sx, cy, 3);
        }
      } else {
        body += PT.line(cx, cy - R, cx, cy + R, { strokeWidth: 1.4 });
        for (let i = 0; i < n; i++) {
          const sy = cy - R + r + i * 2 * r;
          body += PT.circle(cx, sy, r, { strokeWidth: 1.6 });
          body += PT.dot(cx, sy, 3);
        }
      }
      body += PT.dot(cx, cy, 2.8);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_297'] = {
      img_id: 'IMG_297',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_298 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_298",
    img_ids: ["IMG_298"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"10 cm","labels":["ㄱ","ㄴ","ㄷ"]},
    variationParams: {"dLabel":"14 cm","labels":["ㄱ","ㄴ","ㄷ"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 40, d = r * 2;
      const pad = 16;
      const w = pad * 2 + 3 * d, h = 114;
      const cy = 54;
      const cxs = [pad + r, pad + r + d, pad + r + 2 * d];
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ'];
      let body = '';
      for (let i = 0; i < 3; i++) {
        body += PT.circle(cxs[i], cy, r, { strokeWidth: 1.6 });
      }
      body += PT.line(cxs[0], cy, cxs[2], cy, { strokeWidth: 1.5 });
      for (let i = 0; i < 3; i++) {
        body += PT.dot(cxs[i], cy, 3);
        body += PT.haloText(cxs[i], cy - 14, lbls[i], { fontSize: 14, weight: 'bold' });
      }
      body += PT.dimArc(cxs[1] - r, cy, cxs[1] + r, cy, params.dLabel || '10 cm', { bulge: -22, fontSize: 13.5 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_298'] = {
      img_id: 'IMG_298',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_299 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_299",
    img_ids: ["IMG_299"],
    strategy: "전략 A",
    defaultParams: {"needleCm":0,"pencilCm":3,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":0,"pencilCm":2.5,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_299'] = {
      img_id: 'IMG_299',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_300 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_300",
    img_ids: ["IMG_300"],
    strategy: "전략 A",
    defaultParams: {"needleCm":0,"pencilCm":4,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":0,"pencilCm":3.5,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_300'] = {
      img_id: 'IMG_300',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_301 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_301",
    img_ids: ["IMG_301"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"16 cm","angleDeg":0},
    variationParams: {"dLabel":"12 cm","angleDeg":-22},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 74;
      const a = params.angleDeg || 0;
      const p1 = PT.polar(cx, cy, r, a + 180), p2 = PT.polar(cx, cy, r, a);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(p1.x, p1.y, p2.x, p2.y, { strokeWidth: 1.6 });
      body += PT.dimArc(p1.x, p1.y, p2.x, p2.y, params.dLabel || '16 cm', { bulge: 24, fontSize: 15 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_301'] = {
      img_id: 'IMG_301',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_302 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_302",
    img_ids: ["IMG_302"],
    strategy: "STD_REUSE",
    defaultParams: {"radii":[25,50,75],"strokeWidth":1.6},
    variationParams: {"radii":[18,37,56,75],"strokeWidth":1.6},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 190, h = 190, cx = 95, cy = 95;
      const radii = params.radii || [25, 50, 75];
      let body = '';
      for (let i = 0; i < radii.length; i++) {
        body += PT.circle(cx, cy, radii[i], { strokeWidth: params.strokeWidth || 1.6 });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_302'] = {
      img_id: 'IMG_302',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_303 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_303",
    img_ids: ["IMG_303"],
    strategy: "STD_REUSE",
    defaultParams: {"radii":[20,32,46]},
    variationParams: {"radii":[16,28,42]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const radii = params.radii || [20, 32, 46];
      const maxR = Math.max.apply(null, radii);
      const pad = 14;
      const totalD = radii.reduce((s, r) => s + 2 * r, 0);
      const w = pad * 2 + totalD, h = pad * 2 + maxR * 2;
      const cy = h / 2;
      let x = pad, body = '';
      for (let i = 0; i < radii.length; i++) {
        const r = radii[i];
        body += PT.circle(x + r, cy, r, { strokeWidth: 2.0 });
        x += 2 * r;
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_303'] = {
      img_id: 'IMG_303',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_304 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_304",
    img_ids: ["IMG_304"],
    strategy: "STD_REUSE",
    defaultParams: {"count":3,"r":40,"stepRatio":1.15},
    variationParams: {"count":4,"r":34,"stepRatio":1},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 3, r = params.r || 40;
      const step = r * (params.stepRatio || 1.15);
      const pad = 14;
      const w = pad * 2 + 2 * r + (n - 1) * step;
      const h = pad * 2 + 2 * r;
      const cy = h / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        body += PT.circle(pad + r + i * step, cy, r, { strokeWidth: 2.0 });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_304'] = {
      img_id: 'IMG_304',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_305 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_305",
    img_ids: ["IMG_305"],
    strategy: "STD_REUSE",
    defaultParams: {"radii":[24,46,70],"strokeWidth":2.4},
    variationParams: {"radii":[18,40,62],"strokeWidth":2.4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 184, h = 184, cx = 92, cy = 92;
      const radii = params.radii || [24, 46, 70];
      let body = '';
      for (let i = 0; i < radii.length; i++) {
        body += PT.circle(cx, cy, radii[i], { strokeWidth: params.strokeWidth || 2.4 });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_305'] = {
      img_id: 'IMG_305',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_306 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_306",
    img_ids: ["IMG_306"],
    strategy: "STD_REUSE",
    defaultParams: {"count":3,"radiusCells":2},
    variationParams: {"count":4,"radiusCells":2},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const count = params.count || 3, rc = params.radiusCells || 2;
      const cols = count * rc * 2 + 4, rows = rc * 2 + 2;
      const cell = 14, pad = 12;
      const w = pad * 2 + cols * cell, h = pad * 2 + rows * cell;
      let body = PT.grid(pad, pad, cols, rows, cell, { strokeWidth: 0.75, dash: '2.5,2' });
      const cy = pad + (rows / 2) * cell;
      const r = rc * cell;
      for (let i = 0; i < count; i++) {
        const cx = pad + (1 + rc + i * 2 * rc) * cell;
        body += PT.circle(cx, cy, r, { strokeWidth: 1.5 });
        body += PT.dot(cx, cy, 2.2);
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_306'] = {
      img_id: 'IMG_306',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_307 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_307",
    img_ids: ["IMG_307"],
    strategy: "STD_REUSE",
    defaultParams: {"angleDeg":0},
    variationParams: {"angleDeg":-20},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 224, h = 196, cx = 96, cy = 98, r = 74;
      const a = params.angleDeg || 0;
      const p1 = PT.polar(cx, cy, r, a + 180), p2 = PT.polar(cx, cy, r, a);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(p1.x, p1.y, p2.x, p2.y, { strokeWidth: 1.6 });
      body += PT.dot(cx, cy, 3.4);
      // Curved arrow 1 pointing to center dot
      body += PT.curvedArrow(196, 42, 128, 38, cx + 4, cy - 5, { strokeWidth: 1.4, headSize: 6.5 });
      // Curved arrow 2 pointing to diameter segment (dashed arc + arrow)
      const midX = cx + r * 0.52 * Math.cos((a * Math.PI) / 180);
      const midY = cy + r * 0.52 * Math.sin((a * Math.PI) / 180);
      body += PT.dimArc(cx, cy, p2.x, p2.y, '', { bulge: -20, strokeWidth: 1.2 });
      body += PT.curvedArrow(196, 138, 166, 148, midX + 6, midY + 20, { strokeWidth: 1.4, headSize: 6.5 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_307'] = {
      img_id: 'IMG_307',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_308 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_308",
    img_ids: ["IMG_308"],
    strategy: "STD_REUSE",
    defaultParams: {"angleDeg":0,"centerLabel":"ㅇ"},
    variationParams: {"angleDeg":-35,"centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 186, h = 186, cx = 93, cy = 93, r = 72;
      const p = PT.polar(cx, cy, r, params.angleDeg || 0);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, p.x, p.y, { strokeWidth: 1.8 });
      body += PT.dot(cx, cy, 3.4);
      body += PT.haloText(cx, cy + 16, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_308'] = {
      img_id: 'IMG_308',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_309 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_309",
    img_ids: ["IMG_309"],
    strategy: "STD_REUSE",
    defaultParams: {"angleDeg":-45,"centerLabel":"ㅇ"},
    variationParams: {"angleDeg":35,"centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 186, h = 186, cx = 93, cy = 93, r = 72;
      const a = params.angleDeg !== undefined ? params.angleDeg : -45;
      const p1 = PT.polar(cx, cy, r, a + 180), p2 = PT.polar(cx, cy, r, a);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(p1.x, p1.y, p2.x, p2.y, { strokeWidth: 1.8 });
      body += PT.dot(cx, cy, 3.4);
      body += PT.haloText(cx + 8, cy + 15, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_309'] = {
      img_id: 'IMG_309',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_310 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_310",
    img_ids: ["IMG_310"],
    strategy: "STD_REUSE",
    defaultParams: {"offsetRatio":-0.42,"centerLabel":"ㅇ"},
    variationParams: {"offsetRatio":0.42,"centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 186, h = 186, cx = 93, cy = 93, r = 72;
      const dy = r * (params.offsetRatio !== undefined ? params.offsetRatio : -0.42);
      const dx = Math.sqrt(Math.max(1, r * r - dy * dy));
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx - dx, cy + dy, cx + dx, cy + dy, { strokeWidth: 1.8 });
      body += PT.dot(cx, cy, 3.4);
      body += PT.haloText(cx, cy + 16, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_310'] = {
      img_id: 'IMG_310',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_311 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_311",
    img_ids: ["IMG_311"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"7 cm","centerLabel":"ㅇ"},
    variationParams: {"rLabel":"9 cm","centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 204, h = 204, cx = 102, cy = 102, r = 78;
      const p1 = PT.polar(cx, cy, r, -58);
      const p2 = PT.polar(cx, cy, r, 0);
      const p3 = PT.polar(cx, cy, r, 102);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, p1.x, p1.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, p2.x, p2.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, p3.x, p3.y, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, p1.x, p1.y, '', { bulge: -18 });
      body += PT.boxLabel(cx + 42, cy - 26, 'cm', { boxSize: 15, fontSize: 12.5 });
      body += PT.dimArc(cx, cy, p2.x, p2.y, params.rLabel || '7 cm', { bulge: -18, fontSize: 13.5 });
      body += PT.dimArc(cx, cy, p3.x, p3.y, '', { bulge: 18 });
      body += PT.boxLabel(cx + 22, cy + 44, 'cm', { boxSize: 16, fontSize: 13 });
      body += PT.dot(cx, cy, 3.2);
      body += PT.haloText(cx - 12, cy - 4, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_311'] = {
      img_id: 'IMG_311',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_312 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_312",
    img_ids: ["IMG_312"],
    strategy: "STD_REUSE",
    defaultParams: {"count":3,"leftLabel":"ㄱ","rightLabel":"ㄴ"},
    variationParams: {"count":4,"leftLabel":"ㄱ","rightLabel":"ㄴ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 3, r = 42;
      const padX = 28, padY = 16;
      const totalW = (n + 1) * r;
      const w = padX * 2 + totalW, h = padY * 2 + 2 * r;
      const cy = h / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        body += PT.circle(padX + (i + 1) * r, cy, r, { strokeWidth: 1.6 });
      }
      body += PT.line(padX, cy, padX + totalW, cy, { strokeWidth: 1.5 });
      for (let i = 0; i < n; i++) {
        body += PT.dot(padX + (i + 1) * r, cy, 3);
      }
      body += PT.haloText(padX - 13, cy, params.leftLabel || 'ㄱ', { fontSize: 14, weight: 'bold' });
      body += PT.haloText(padX + totalW + 13, cy, params.rightLabel || 'ㄴ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_312'] = {
      img_id: 'IMG_312',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_313 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_313",
    img_ids: ["IMG_313"],
    strategy: "STD_REUSE",
    defaultParams: {"subCount":3},
    variationParams: {"subCount":4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 194, h = 194, cx = 97, cy = 97, R = 78;
      const n = params.subCount || 3;
      const r = R / n;
      let body = PT.circle(cx, cy, R, { strokeWidth: 1.8 });
      for (let i = 0; i < n; i++) {
        const sx = cx - R + r + i * 2 * r;
        body += PT.circle(sx, cy, r, { strokeWidth: 1.6 });
        body += PT.dot(sx, cy, 2.8);
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_313'] = {
      img_id: 'IMG_313',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_314 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_314",
    img_ids: ["IMG_314"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"7 cm","dir":"right"},
    variationParams: {"rLabel":"5 cm","dir":"top"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 190, h = 190, pad = 18, s = 154;
      const cx = pad + s / 2, cy = pad + s / 2, r = s / 2;
      let body = '<rect x="' + pad + '" y="' + pad + '" width="' + s + '" height="' + s + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      body += PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      if (params.dir === 'top') {
        body += PT.line(cx, cy, cx, cy - r, { strokeWidth: 1.6 });
        body += PT.dimArc(cx, cy - r, cx, cy, params.rLabel || '7 cm', { bulge: 20, fontSize: 14 });
      } else {
        body += PT.line(cx, cy, cx + r, cy, { strokeWidth: 1.6 });
        body += PT.dimArc(cx, cy, cx + r, cy, params.rLabel || '7 cm', { bulge: -20, fontSize: 14 });
      }
      body += PT.dot(cx, cy, 3.2);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_314'] = {
      img_id: 'IMG_314',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_315 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_315",
    img_ids: ["IMG_315"],
    strategy: "STD_REUSE",
    defaultParams: {"rBig":48,"rSmall":24,"labels":["ㄱ","ㄴ","ㄷ"],"mirror":false},
    variationParams: {"rBig":44,"rSmall":22,"labels":["ㄱ","ㄴ","ㄷ"],"mirror":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const R = params.rBig || 48, r = params.rSmall || 24;
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ'];
      const dir = params.mirror ? -1 : 1;
      const cx = params.mirror ? 14 + R + 2 * r + 10 : 18 + R;
      const cy = 16 + 2 * r + R;
      const w = 36 + 2 * R + 2 * r;
      const h = 32 + 2 * R + 2 * r;
      const c1 = { x: cx, y: cy - R - r };
      const c2 = { x: cx, y: cy };
      const c3 = { x: cx + dir * (R + r), y: cy };
      let body = '';
      body += PT.circle(c1.x, c1.y, r, { strokeWidth: 1.6 });
      body += PT.circle(c2.x, c2.y, R, { strokeWidth: 1.7 });
      body += PT.circle(c3.x, c3.y, r, { strokeWidth: 1.6 });
      body += PT.line(c1.x, c1.y, c2.x, c2.y, { strokeWidth: 1.5 });
      body += PT.line(c2.x, c2.y, c3.x, c3.y, { strokeWidth: 1.5 });
      body += PT.dot(c1.x, c1.y, 3);
      body += PT.dot(c2.x, c2.y, 3);
      body += PT.dot(c3.x, c3.y, 3);
      body += PT.haloText(c1.x - dir * 13, c1.y, lbls[0], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(c2.x - dir * 14, c2.y + 4, lbls[1], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(c3.x, c3.y + 14, lbls[2], { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_315'] = {
      img_id: 'IMG_315',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_316 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_316",
    img_ids: ["IMG_316"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"7 cm","baseLabel":"10 cm","labels":["ㄱ","ㄴ","ㄷ"]},
    variationParams: {"rLabel":"9 cm","baseLabel":"12 cm","labels":["ㄱ","ㄴ","ㄷ"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 216, h = 210, cx = 108, cy = 102, r = 74;
      const aN = 140, aD = 40;
      const pN = PT.polar(cx, cy, r, aN), pD = PT.polar(cx, cy, r, aD);
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ'];
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, pN.x, pN.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, pD.x, pD.y, { strokeWidth: 1.6 });
      body += PT.line(pN.x, pN.y, pD.x, pD.y, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, pD.x, pD.y, params.rLabel || '7 cm', { bulge: 18, fontSize: 13.5 });
      body += PT.dimArc(pN.x, pN.y, pD.x, pD.y, params.baseLabel || '10 cm', { bulge: -18, fontSize: 13.5 });
      body += PT.dot(cx, cy, 3.2);
      body += PT.haloText(cx, cy - 15, lbls[0], { fontSize: 14, weight: 'bold' });
      const lN = PT.polar(cx, cy, r + 15, aN);
      const lD = PT.polar(cx, cy, r + 15, aD);
      body += PT.haloText(lN.x, lN.y, lbls[1], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(lD.x, lD.y, lbls[2], { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_316'] = {
      img_id: 'IMG_316',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_317 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_317",
    img_ids: ["IMG_317"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"6 cm","centerLabel":"ㅇ","dir":"right"},
    variationParams: {"rLabel":"8 cm","centerLabel":"ㅇ","dir":"left"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 74;
      const isLeft = params.dir === 'left';
      const ex = isLeft ? cx - r : cx + r;
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, ex, cy, { strokeWidth: 1.6 });
      body += PT.dimArc(Math.min(cx, ex), cy, Math.max(cx, ex), cy, params.rLabel || '6 cm', { bulge: 22, fontSize: 14.5 });
      body += PT.dot(cx, cy, 3.3);
      body += PT.haloText(cx, cy + 16, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_317'] = {
      img_id: 'IMG_317',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_318 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_318",
    img_ids: ["IMG_318"],
    strategy: "STD_REUSE",
    defaultParams: {"gridN":8,"radiusCells":6,"labels":["ㄱ","ㄴ","ㄷ"]},
    variationParams: {"gridN":8,"radiusCells":5,"labels":["ㄱ","ㄴ","ㄷ"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.gridN || 8, rc = params.radiusCells || 6;
      const cell = 20, pad = 16;
      const w = pad * 2 + n * cell, h = pad * 2 + n * cell;
      const xL = pad + 1 * cell, yT = pad + (n - 1 - rc) * cell;
      const xR = pad + (1 + rc) * cell, yB = pad + (n - 1) * cell;
      const r = rc * cell;
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ'];
      let body = PT.grid(pad, pad, n, n, cell);
      // Arc 1: centered at ㄴ (xL, yB), from (xL, yT) to (xR, yB)
      body += '<path d="M' + PT.fmt(xL) + ' ' + PT.fmt(yT) + ' A' + PT.fmt(r) + ' ' + PT.fmt(r) + ' 0 0 1 ' + PT.fmt(xR) + ' ' + PT.fmt(yB) + '" fill="none" stroke="#111827" stroke-width="2" />';
      // Arc 2: centered at ㄷ (xR, yB), from (xL, yB) to (xR, yT)
      body += '<path d="M' + PT.fmt(xL) + ' ' + PT.fmt(yB) + ' A' + PT.fmt(r) + ' ' + PT.fmt(r) + ' 0 0 1 ' + PT.fmt(xR) + ' ' + PT.fmt(yT) + '" fill="none" stroke="#111827" stroke-width="2" />';
      body += PT.dot(xL, yT, 3);
      body += PT.dot(xL, yB, 3);
      body += PT.dot(xR, yB, 3);
      body += PT.circledLabel(xL - 8, yT - 8, lbls[0], { r: 9.5, fontSize: 11.5 });
      body += PT.circledLabel(xL - 8, yB + 6, lbls[1], { r: 9.5, fontSize: 11.5 });
      body += PT.circledLabel(xR + 8, yB + 6, lbls[2], { r: 9.5, fontSize: 11.5 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_318'] = {
      img_id: 'IMG_318',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_319 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_319",
    img_ids: ["IMG_319"],
    strategy: "STD_REUSE",
    defaultParams: {"r":44,"spread":1.12},
    variationParams: {"r":42,"spread":1.32},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = params.r || 44, sp = params.spread || 0.72;
      const d = r * sp;
      const w = 196, h = 178, cx = 98, cy = 96;
      const p1 = { x: cx, y: cy - d * 0.62 };
      const p2 = { x: cx - d * 0.56, y: cy + d * 0.36 };
      const p3 = { x: cx + d * 0.56, y: cy + d * 0.36 };
      let body = '';
      body += PT.circle(p1.x, p1.y, r, { strokeWidth: 2.2 });
      body += PT.circle(p2.x, p2.y, r, { strokeWidth: 2.2 });
      body += PT.circle(p3.x, p3.y, r, { strokeWidth: 2.2 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_319'] = {
      img_id: 'IMG_319',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_320 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_320",
    img_ids: ["IMG_320"],
    strategy: "STD_REUSE",
    defaultParams: {"count":3,"r":34},
    variationParams: {"count":4,"r":28},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 3, r = params.r || 34;
      const pad = 12;
      const w = pad * 2 + n * 2 * r, h = pad * 2 + 2 * r;
      const cy = h / 2;
      let body = '';
      for (let i = 0; i < n; i++) {
        body += PT.circle(pad + r + i * 2 * r, cy, r, { strokeWidth: 2.1 });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_320'] = {
      img_id: 'IMG_320',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_321 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_321",
    img_ids: ["IMG_321"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"8 cm","labels":["ㄱ","ㄴ","ㄷ","ㄹ"],"angleDeg":45},
    variationParams: {"dLabel":"10 cm","labels":["ㄱ","ㄴ","ㄷ","ㄹ"],"angleDeg":35},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 210, h = 210, cx = 105, cy = 105, r = 74;
      const a = params.angleDeg || 45;
      const pG = PT.polar(cx, cy, r, -180 + a), pD = PT.polar(cx, cy, r, a);
      const pN = PT.polar(cx, cy, r, 180 - a), pR = PT.polar(cx, cy, r, -a);
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(pG.x, pG.y, pD.x, pD.y, { strokeWidth: 1.6 });
      body += PT.line(pN.x, pN.y, pR.x, pR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pN.x, pN.y, pR.x, pR.y, params.dLabel || '8 cm', { bulge: 30, fontSize: 14, labelDx: 6, labelDy: -8 });
      body += PT.dot(cx, cy, 3.2);
      const lG = PT.polar(cx, cy, r + 15, -180 + a);
      const lN = PT.polar(cx, cy, r + 15, 180 - a);
      const lD = PT.polar(cx, cy, r + 15, a);
      const lR = PT.polar(cx, cy, r + 15, -a);
      body += PT.haloText(lG.x, lG.y, lbls[0], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lN.x, lN.y, lbls[1], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lD.x, lD.y, lbls[2], { fontSize: 15, weight: 'bold' });
      body += PT.haloText(lR.x, lR.y, lbls[3], { fontSize: 15, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_321'] = {
      img_id: 'IMG_321',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_322 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_322",
    img_ids: ["IMG_322"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"10 cm","rLabel":"5 cm","chordLabel":"7 cm"},
    variationParams: {"dLabel":"12 cm","rLabel":"6 cm","chordLabel":"8 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 204, h = 204, cx = 102, cy = 102, r = 78;
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Horizontal diameter
      body += PT.line(cx - r, cy, cx + r, cy, { strokeWidth: 1.6 });
      body += PT.dimArc(cx - r, cy, cx + r, cy, params.dLabel || '10 cm', { bulge: 24, fontSize: 14 });
      // Vertical radius down
      body += PT.line(cx, cy, cx, cy + r, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, cx, cy + r, params.rLabel || '5 cm', { bulge: 22, fontSize: 13.5, labelDx: 4 });
      // Chord from left end to bottom
      body += PT.line(cx - r, cy, cx, cy + r, { strokeWidth: 1.6 });
      body += PT.dimArc(cx - r, cy, cx, cy + r, params.chordLabel || '7 cm', { bulge: 18, fontSize: 13.5, labelDx: -6, labelDy: 4 });
      body += PT.dot(cx, cy, 3.2);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_322'] = {
      img_id: 'IMG_322',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_323 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_323",
    img_ids: ["IMG_323"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"3 cm"},
    variationParams: {"rLabel":"5 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 204, h = 204, cx = 102, cy = 102, r = 78;
      const p1 = PT.polar(cx, cy, r, -45), p2 = PT.polar(cx, cy, r, 45);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Vertical diameter
      body += PT.line(cx, cy - r, cx, cy + r, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy - r, cx, cy + r, '', { bulge: -26 });
      body += PT.boxLabel(cx - 38, cy, 'cm', { boxSize: 18, fontSize: 13.5 });
      // Two right radii
      body += PT.line(cx, cy, p1.x, p1.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, p2.x, p2.y, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, p1.x, p1.y, params.rLabel || '3 cm', { bulge: -16, fontSize: 13.5, labelDx: 6, labelDy: 2 });
      body += PT.dimArc(cx, cy, p2.x, p2.y, params.rLabel || '3 cm', { bulge: -16, fontSize: 13.5, labelDx: -6, labelDy: 8 });
      body += PT.dot(cx, cy, 3.2);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_323'] = {
      img_id: 'IMG_323',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_324 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_324",
    img_ids: ["IMG_324"],
    strategy: "STD_REUSE",
    defaultParams: {"labels":["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅈ"],"centerLabel":"ㅇ","vertical":false},
    variationParams: {"labels":["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ","ㅂ","ㅅ","ㅈ"],"centerLabel":"ㅇ","vertical":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 224, h = 204, cx = 112, cy = 102, r = 74;
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅈ'];
      const ratios = [-0.74, -0.38, 0, 0.56];
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      for (let i = 0; i < 4; i++) {
        const off = ratios[i] * r;
        const half = Math.sqrt(Math.max(1, r * r - off * off));
        if (params.vertical) {
          const x = cx + off;
          body += PT.line(x, cy - half, x, cy + half, { strokeWidth: 1.5 });
          body += PT.haloText(x, cy - half - 13, lbls[i * 2], { fontSize: 13.5, weight: 'bold' });
          body += PT.haloText(x, cy + half + 13, lbls[i * 2 + 1], { fontSize: 13.5, weight: 'bold' });
        } else {
          const y = cy + off;
          body += PT.line(cx - half, y, cx + half, y, { strokeWidth: 1.5 });
          body += PT.haloText(cx - half - 15, y, lbls[i * 2], { fontSize: 13.5, weight: 'bold' });
          body += PT.haloText(cx + half + 15, y, lbls[i * 2 + 1], { fontSize: 13.5, weight: 'bold' });
        }
      }
      body += PT.dot(cx, cy, 3.2);
      body += PT.haloText(cx + (params.vertical ? 14 : 0), cy + (params.vertical ? 0 : 14), params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_324'] = {
      img_id: 'IMG_324',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_325 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_325",
    img_ids: ["IMG_325"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"12 cm","labelBig":"ㄱ","labelSmall":"ㄴ","pos":"bottom"},
    variationParams: {"dLabel":"16 cm","labelBig":"ㄱ","labelSmall":"ㄴ","pos":"top"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, R = 76, r = R / 2;
      const isTop = params.pos === 'top';
      const scy = isTop ? cy - r : cy + r;
      let body = PT.circle(cx, cy, R, { strokeWidth: 1.8 });
      body += PT.circle(cx, scy, r, { strokeWidth: 1.6 });
      body += PT.line(cx - R, cy, cx + R, cy, { strokeWidth: 1.5 });
      body += PT.line(cx, cy, cx, scy, { strokeWidth: 1.5 });
      body += PT.dimArc(cx - R, cy, cx + R, cy, params.dLabel || '12 cm', { bulge: isTop ? -26 : 26, fontSize: 14 });
      body += PT.dot(cx, cy, 3.1);
      body += PT.dot(cx, scy, 3.1);
      body += PT.haloText(cx, isTop ? cy + 14 : cy - 13, params.labelBig || 'ㄱ', { fontSize: 14, weight: 'bold' });
      body += PT.haloText(cx, isTop ? scy - 14 : scy + 14, params.labelSmall || 'ㄴ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_325'] = {
      img_id: 'IMG_325',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_326 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_326",
    img_ids: ["IMG_326"],
    strategy: "STD_REUSE",
    defaultParams: {"distLabel":"4 cm"},
    variationParams: {"distLabel":"6 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = 50, d = r * 2, pad = 16;
      const w = pad * 2 + 2 * d, h = pad * 2 + d;
      const cy = pad + r, c1 = pad + r, c2 = pad + r + d;
      let body = '<rect x="' + pad + '" y="' + pad + '" width="' + (2 * d) + '" height="' + d + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      body += PT.circle(c1, cy, r, { strokeWidth: 1.6 });
      body += PT.circle(c2, cy, r, { strokeWidth: 1.6 });
      body += PT.line(c1, cy, c2, cy, { strokeWidth: 1.5 });
      body += PT.dimArc(c1, cy, c2, cy, params.distLabel || '4 cm', { bulge: 24, fontSize: 14 });
      body += PT.dot(c1, cy, 3);
      body += PT.dot(c2, cy, 3);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_326'] = {
      img_id: 'IMG_326',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_327 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_327",
    img_ids: ["IMG_327"],
    strategy: "STD_REUSE",
    defaultParams: {"r":42,"inverted":false},
    variationParams: {"r":38,"inverted":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = params.r || 42;
      const side = 2 * r;
      const triH = side * Math.sqrt(3) / 2;
      const w = 204, h = 192, cx = 102;
      const inv = !!params.inverted;
      const yTop = inv ? (h / 2 - triH / 2) : (h / 2 - triH / 2);
      const yBot = h / 2 + triH / 2;
      const pts = inv
        ? [{ x: cx - r, y: yTop }, { x: cx + r, y: yTop }, { x: cx, y: yBot }]
        : [{ x: cx, y: yTop }, { x: cx - r, y: yBot }, { x: cx + r, y: yBot }];
      let body = '';
      for (let i = 0; i < 3; i++) {
        body += PT.circle(pts[i].x, pts[i].y, r, { strokeWidth: 1.6 });
      }
      body += '<polygon points="' + pts.map(p => PT.fmt(p.x) + ',' + PT.fmt(p.y)).join(' ') + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      for (let i = 0; i < 3; i++) {
        body += PT.dot(pts[i].x, pts[i].y, 2.8);
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_327'] = {
      img_id: 'IMG_327',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_328 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_328",
    img_ids: ["IMG_328"],
    strategy: "STD_REUSE",
    defaultParams: {"sideLabel":"16 cm"},
    variationParams: {"sideLabel":"12 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const s = 148, pad = 16;
      const w = pad + s + 64, h = pad * 2 + s;
      const cx = pad + s / 2, cy = pad + s / 2, r = s / 2;
      let body = '<rect x="' + pad + '" y="' + pad + '" width="' + s + '" height="' + s + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      body += PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.dimArc(pad + s, pad, pad + s, pad + s, params.sideLabel || '16 cm', { bulge: 24, fontSize: 14.5, labelDx: 6 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_328'] = {
      img_id: 'IMG_328',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_329 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_329",
    img_ids: ["IMG_329"],
    strategy: "전략 A",
    defaultParams: {"needleCm":0,"pencilCm":3,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":0,"pencilCm":4,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_329'] = {
      img_id: 'IMG_329',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_330 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_330",
    img_ids: ["IMG_330"],
    strategy: "STD_REUSE",
    defaultParams: {"gridN":8,"sqCells":6,"corner":"BL","labels":["ㄱ","ㄴ","ㄷ","ㄹ"]},
    variationParams: {"gridN":8,"sqCells":6,"corner":"TL","labels":["ㄱ","ㄴ","ㄷ","ㄹ"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.gridN || 8, sq = params.sqCells || 6;
      const cell = 20, pad = 16;
      const w = pad * 2 + n * cell, h = pad * 2 + n * cell;
      const x0 = pad + cell, y0 = pad + cell;
      const s = sq * cell;
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      let body = PT.grid(pad, pad, n, n, cell);
      body += '<rect x="' + x0 + '" y="' + y0 + '" width="' + s + '" height="' + s + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      if (params.corner === 'TL') {
        // Center at ㄱ (x0, y0), arc from ㄴ (x0, y0+s) to ㄹ (x0+s, y0)
        body += '<path d="M' + PT.fmt(x0) + ' ' + PT.fmt(y0 + s) + ' A' + PT.fmt(s) + ' ' + PT.fmt(s) + ' 0 0 0 ' + PT.fmt(x0 + s) + ' ' + PT.fmt(y0) + '" fill="none" stroke="#111827" stroke-width="2" />';
      } else {
        // Center at ㄴ (x0, y0+s), arc from ㄱ (x0, y0) to ㄷ (x0+s, y0+s)
        body += '<path d="M' + PT.fmt(x0) + ' ' + PT.fmt(y0) + ' A' + PT.fmt(s) + ' ' + PT.fmt(s) + ' 0 0 1 ' + PT.fmt(x0 + s) + ' ' + PT.fmt(y0 + s) + '" fill="none" stroke="#111827" stroke-width="2" />';
      }
      body += PT.haloText(x0 - 11, y0 - 10, lbls[0], { fontSize: 13.5, weight: 'bold' });
      body += PT.haloText(x0 - 11, y0 + s + 11, lbls[1], { fontSize: 13.5, weight: 'bold' });
      body += PT.haloText(x0 + s + 11, y0 + s + 11, lbls[2], { fontSize: 13.5, weight: 'bold' });
      body += PT.haloText(x0 + s + 11, y0 - 10, lbls[3], { fontSize: 13.5, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_330'] = {
      img_id: 'IMG_330',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_331 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_331",
    img_ids: ["IMG_331"],
    strategy: "STD_REUSE",
    defaultParams: {"cols":8,"rows":8},
    variationParams: {"cols":6,"rows":6},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cols = params.cols || 8, rows = params.rows || 8;
      const cell = Math.round(160 / Math.max(cols, rows));
      const pad = 16;
      const w = pad * 2 + cols * cell, h = pad * 2 + rows * cell;
      const body = PT.grid(pad, pad, cols, rows, cell);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_331'] = {
      img_id: 'IMG_331',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_332 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_332",
    img_ids: ["IMG_332"],
    strategy: "STD_REUSE",
    defaultParams: {"centerLabel":"ㅇ","arrowColor":"#ec4899","radiusAngle":48},
    variationParams: {"centerLabel":"ㅇ","arrowColor":"#2563eb","radiusAngle":32},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 236, h = 196, cx = 118, cy = 98, r = 74;
      const ac = params.arrowColor || '#ec4899';
      const pR = PT.polar(cx, cy, r, params.radiusAngle || 48);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx - r, cy, cx + r, cy, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, pR.x, pR.y, { strokeWidth: 1.6 });
      // Dashed arc for diameter
      body += PT.dimArc(cx - r, cy, cx + r, cy, '', { bulge: 24, strokeWidth: 1.2 });
      // Dashed arc for radius
      body += PT.dimArc(cx, cy, pR.x, pR.y, '', { bulge: 14, strokeWidth: 1.2 });
      body += PT.dot(cx, cy, 4.2, '#ef4444');
      body += PT.haloText(cx, cy - 15, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      // 3 pointer arrows (top-left -> diameter arc, bottom-left -> center dot, right -> radius arc)
      body += PT.curvedArrow(22, 62, 54, 52, cx - 32, cy - 22, { color: ac, strokeWidth: 1.6, headSize: 7 });
      body += PT.arrow(28, 152, cx - 5, cy + 4, { color: ac, strokeWidth: 1.6, headSize: 7 });
      body += PT.curvedArrow(214, 134, 186, 126, cx + 44, cy + 28, { color: ac, strokeWidth: 1.6, headSize: 7 });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_332'] = {
      img_id: 'IMG_332',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_333 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_333",
    img_ids: ["IMG_333"],
    strategy: "STD_REUSE",
    defaultParams: {"centerLabel":"ㅇ","rotDeg":0},
    variationParams: {"centerLabel":"ㅇ","rotDeg":18},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 214, h = 214, cx = 107, cy = 107, r = 74;
      const rot = params.rotDeg || 0;
      const deg = {
        'ㄱ': -142 + rot, 'ㄹ': -90 + rot, 'ㅅ': -42 + rot,
        'ㄴ': 0 + rot, 'ㅁ': 90 + rot, 'ㅂ': 138 + rot, 'ㄷ': 180 + rot
      };
      const pt = {};
      Object.keys(deg).forEach(k => { pt[k] = PT.polar(cx, cy, r, deg[k]); });
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Diameters ㄹㅁ, ㅂㅅ; Chords ㄱㄴ, ㄴㅁ; Radius ㅇㄷ
      body += PT.line(pt['ㄹ'].x, pt['ㄹ'].y, pt['ㅁ'].x, pt['ㅁ'].y, { strokeWidth: 1.5 });
      body += PT.line(pt['ㅂ'].x, pt['ㅂ'].y, pt['ㅅ'].x, pt['ㅅ'].y, { strokeWidth: 1.5 });
      body += PT.line(pt['ㄱ'].x, pt['ㄱ'].y, pt['ㄴ'].x, pt['ㄴ'].y, { strokeWidth: 1.5 });
      body += PT.line(pt['ㄴ'].x, pt['ㄴ'].y, pt['ㅁ'].x, pt['ㅁ'].y, { strokeWidth: 1.5 });
      body += PT.line(cx, cy, pt['ㄷ'].x, pt['ㄷ'].y, { strokeWidth: 1.5 });
      body += PT.dot(cx, cy, 4, '#ef4444');
      body += PT.haloText(cx + 12, cy + 12, params.centerLabel || 'ㅇ', { fontSize: 13.5, weight: 'bold' });
      Object.keys(deg).forEach(k => {
        const lp = PT.polar(cx, cy, r + 15, deg[k]);
        body += PT.haloText(lp.x, lp.y, k, { fontSize: 14, weight: 'bold' });
      });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_333'] = {
      img_id: 'IMG_333',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_334 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_334",
    img_ids: ["IMG_334"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"5 cm","centerLabel":"ㅇ"},
    variationParams: {"rLabel":"8 cm","centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 264, h = 186, cx = 132, cy = 93, r = 68;
      const pUL = PT.polar(cx, cy, r, -128);
      const pBL = PT.polar(cx, cy, r, 138);
      const pR = PT.polar(cx, cy, r, 0);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, pUL.x, pUL.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, pBL.x, pBL.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, pR.x, pR.y, { strokeWidth: 1.6 });
      // Dashed arc on lower-left radius with label 5 cm
      body += PT.dimArc(cx, cy, pBL.x, pBL.y, params.rLabel || '5 cm', { bulge: 18, fontSize: 13.5, labelDx: 6, labelDy: 6 });
      // Dashed arc on right radius + magenta arrow to right box
      body += PT.dimArc(cx, cy, pR.x, pR.y, '', { bulge: 18 });
      body += PT.curvedArrow(208, 66, 186, 54, cx + 38, cy - 18, { color: '#ec4899', strokeWidth: 1.5, headSize: 6.5 });
      body += PT.boxLabel(232, 66, 'cm', { boxSize: 18, fontSize: 13.5 });
      // Left box + magenta arrow to upper-left radius
      body += PT.boxLabel(32, 74, 'cm', { boxSize: 18, fontSize: 13.5 });
      body += PT.arrow(62, 74, cx - 26, cy - 26, { color: '#ec4899', strokeWidth: 1.5, headSize: 6.5 });
      body += PT.dot(cx, cy, 4, '#ef4444');
      body += PT.haloText(cx + 8, cy + 14, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_334'] = {
      img_id: 'IMG_334',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_335 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_335",
    img_ids: ["IMG_335"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"12 cm","rLabel":"6 cm","chordLabel":"9 cm","centerLabel":"ㅇ"},
    variationParams: {"dLabel":"14 cm","rLabel":"7 cm","chordLabel":"10 cm","centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 204, h = 204, cx = 102, cy = 102, r = 78;
      const pTR = PT.polar(cx, cy, r, -24), pBL = PT.polar(cx, cy, r, 156);
      const pTL = PT.polar(cx, cy, r, -125);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Tilted diameter
      body += PT.line(pBL.x, pBL.y, pTR.x, pTR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pBL.x, pBL.y, pTR.x, pTR.y, params.dLabel || '12 cm', { bulge: 18, fontSize: 14, labelDx: -14, labelDy: -2 });
      // Top chord
      body += PT.line(pTL.x, pTL.y, pTR.x, pTR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pTL.x, pTL.y, pTR.x, pTR.y, params.chordLabel || '9 cm', { bulge: 16, fontSize: 13.5 });
      // Vertical radius down
      body += PT.line(cx, cy, cx, cy + r, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, cx, cy + r, params.rLabel || '6 cm', { bulge: 22, fontSize: 13.5, labelDx: 6 });
      body += PT.dot(cx, cy, 4, '#ef4444');
      body += PT.haloText(cx - 12, cy + 14, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_335'] = {
      img_id: 'IMG_335',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_336 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_336",
    img_ids: ["IMG_336"],
    strategy: "STD_REUSE",
    defaultParams: {"chordLabel":"7 cm","rLabel":"4 cm"},
    variationParams: {"chordLabel":"10 cm","rLabel":"6 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 76;
      const p1 = PT.polar(cx, cy, r, -162), p2 = PT.polar(cx, cy, r, -32);
      const p3 = PT.polar(cx, cy, r, 64);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(p1.x, p1.y, p2.x, p2.y, { strokeWidth: 1.6 });
      body += PT.dimArc(p1.x, p1.y, p2.x, p2.y, params.chordLabel || '7 cm', { bulge: 22, fontSize: 14 });
      body += PT.line(cx, cy, p3.x, p3.y, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, p3.x, p3.y, params.rLabel || '4 cm', { bulge: 16, fontSize: 14, labelDx: 4 });
      body += PT.dot(cx, cy, 4, '#ef4444');
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_336'] = {
      img_id: 'IMG_336',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_337 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_337",
    img_ids: ["IMG_337"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"3 cm","chordLabel":"5 cm"},
    variationParams: {"rLabel":"4 cm","chordLabel":"7 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 76;
      const pR = PT.polar(cx, cy, r, 0), pBL = PT.polar(cx, cy, r, 145);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, pR.x, pR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, pR.x, pR.y, params.rLabel || '3 cm', { bulge: 20, fontSize: 14 });
      body += PT.line(pBL.x, pBL.y, pR.x, pR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pBL.x, pBL.y, pR.x, pR.y, params.chordLabel || '5 cm', { bulge: -20, fontSize: 14 });
      body += PT.dot(cx, cy, 4, '#ef4444');
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_337'] = {
      img_id: 'IMG_337',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_338 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_338",
    img_ids: ["IMG_338"],
    strategy: "STD_REUSE",
    defaultParams: {"r1":7,"r2":9,"labels":["ㄱ","ㄴ","ㄷ","ㄹ"]},
    variationParams: {"r1":5,"r2":8,"labels":["ㄱ","ㄴ","ㄷ","ㄹ"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r1v = params.r1 || 7, r2v = params.r2 || 9;
      const scale = 6.2;
      const R1 = Math.max(30, r1v * scale), R2 = Math.max(38, r2v * scale);
      const padX = 28, padY = 18;
      const cy = padY + Math.max(R1, R2);
      const x1 = padX + R1, x2 = x1 + R1 + R2;
      const w = x2 + R2 + padX, h = cy + Math.max(R1, R2) + 18;
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
      let body = '';
      body += PT.circle(x1, cy, R1, { strokeWidth: 1.7 });
      body += PT.circle(x2, cy, R2, { strokeWidth: 1.7 });
      body += PT.line(x1 - R1, cy, x2 + R2, cy, { strokeWidth: 1.5 });
      body += PT.line(x1, cy, x1, cy - R1, { strokeWidth: 1.5 });
      body += PT.line(x2, cy, x2, cy - R2, { strokeWidth: 1.5 });
      body += PT.dimArc(x1, cy - R1, x1, cy, r1v + ' cm', { bulge: 16, fontSize: 13, labelDx: 4 });
      body += PT.dimArc(x2, cy - R2, x2, cy, r2v + ' cm', { bulge: 16, fontSize: 13, labelDx: 4 });
      body += PT.dot(x1, cy, 3.6, '#ef4444');
      body += PT.dot(x2, cy, 3.6, '#ef4444');
      body += PT.haloText(x1, cy + 15, lbls[0], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(x2, cy + 15, lbls[1], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(x1 - R1 - 13, cy, lbls[2], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(x2 + R2 + 13, cy, lbls[3], { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_338'] = {
      img_id: 'IMG_338',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_339 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_339",
    img_ids: ["IMG_339"],
    strategy: "STD_REUSE",
    defaultParams: {"count":4,"rLabel":"3 cm"},
    variationParams: {"count":5,"rLabel":"4 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 4, r = 34, d = r * 2, pad = 14;
      const w = pad * 2 + n * d, h = pad * 2 + d;
      const cy = pad + r;
      let body = '<rect x="' + pad + '" y="' + pad + '" width="' + (n * d) + '" height="' + d + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      for (let i = 0; i < n; i++) {
        body += PT.circle(pad + r + i * d, cy, r, { strokeWidth: 1.6 });
      }
      const c1 = pad + r;
      body += PT.line(c1, cy, c1 + r, cy, { strokeWidth: 1.5 });
      body += PT.dimArc(c1, cy, c1 + r, cy, params.rLabel || '3 cm', { bulge: 15, fontSize: 12.5 });
      body += PT.dot(c1, cy, 3);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_339'] = {
      img_id: 'IMG_339',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_340 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_340",
    img_ids: ["IMG_340"],
    strategy: "STD_REUSE",
    defaultParams: {"chordLabel":"15 cm","labels":["ㄱ","ㄴ"],"centerLabel":"ㅇ"},
    variationParams: {"chordLabel":"18 cm","labels":["ㄱ","ㄴ"],"centerLabel":"ㅇ"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 240, h = 204, cx = 96, cy = 104, r = 74;
      const aG = -76, aN = 52;
      const pG = PT.polar(cx, cy, r, aG), pN = PT.polar(cx, cy, r, aN);
      const lbls = params.labels || ['ㄱ', 'ㄴ'];
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, pG.x, pG.y, { strokeWidth: 1.6 });
      body += PT.line(cx, cy, pN.x, pN.y, { strokeWidth: 1.6 });
      body += PT.line(pG.x, pG.y, pN.x, pN.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pG.x, pG.y, pN.x, pN.y, '', { bulge: 18 });
      body += PT.arrow(194, 72, cx + 48, cy - 10, { color: '#ec4899', strokeWidth: 1.6, headSize: 7 });
      body += PT.haloText(214, 72, params.chordLabel || '15 cm', { fontSize: 14, weight: 'bold' });
      body += PT.dot(cx, cy, 4, '#ef4444');
      body += PT.haloText(cx - 12, cy + 12, params.centerLabel || 'ㅇ', { fontSize: 14, weight: 'bold' });
      const lG = PT.polar(cx, cy, r + 15, aG);
      const lN = PT.polar(cx, cy, r + 15, aN);
      body += PT.haloText(lG.x, lG.y, lbls[0], { fontSize: 14, weight: 'bold' });
      body += PT.haloText(lN.x, lN.y, lbls[1], { fontSize: 14, weight: 'bold' });
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_340'] = {
      img_id: 'IMG_340',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_341 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_341",
    img_ids: ["IMG_341"],
    strategy: "STD_REUSE",
    defaultParams: {"subCount":7},
    variationParams: {"subCount":5},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, R = 80;
      const n = params.subCount || 7;
      const r = R / n;
      let body = PT.circle(cx, cy, R, { strokeWidth: 1.8 });
      for (let i = 0; i < n; i++) {
        const sx = cx - R + r + i * 2 * r;
        body += PT.circle(sx, cy, r, { strokeWidth: 1.4 });
        body += PT.dot(sx, cy, 2.6, '#ef4444');
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_341'] = {
      img_id: 'IMG_341',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_342 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_342",
    img_ids: ["IMG_342"],
    strategy: "전략 A",
    defaultParams: {"needleCm":-0.5,"pencilCm":1.5,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":-0.5,"pencilCm":2,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_342'] = {
      img_id: 'IMG_342',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_343 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_343",
    img_ids: ["IMG_343"],
    strategy: "전략 A",
    defaultParams: {"needleCm":0,"pencilCm":1.5,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":0,"pencilCm":2,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_343'] = {
      img_id: 'IMG_343',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_344 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_344",
    img_ids: ["IMG_344"],
    strategy: "전략 A",
    defaultParams: {"needleCm":-0.5,"pencilCm":3,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":-0.5,"pencilCm":3.5,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_344'] = {
      img_id: 'IMG_344',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_345 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_345",
    img_ids: ["IMG_345"],
    strategy: "전략 A",
    defaultParams: {"needleCm":0,"pencilCm":3,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":0,"pencilCm":3.5,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_345'] = {
      img_id: 'IMG_345',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_346 (전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_346",
    img_ids: ["IMG_346"],
    strategy: "전략 A",
    defaultParams: {"needleCm":0,"pencilCm":4,"maxCm":4,"accent":"#0d9488","pencilColor":"#0284c7"},
    variationParams: {"needleCm":0,"pencilCm":2.5,"maxCm":4,"accent":"#2563eb","pencilColor":"#0f766e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {
return PT.drawCompassRuler(params);
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_346'] = {
      img_id: 'IMG_346',
      batch: 'B5',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_347 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_347",
    img_ids: ["IMG_347"],
    strategy: "STD_REUSE",
    defaultParams: {"dLabel":"12 cm","angleDeg":45},
    variationParams: {"dLabel":"10 cm","angleDeg":-35},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 76;
      const a = params.angleDeg !== undefined ? params.angleDeg : 45;
      const p1 = PT.polar(cx, cy, r, a + 180), p2 = PT.polar(cx, cy, r, a);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(p1.x, p1.y, p2.x, p2.y, { strokeWidth: 1.6 });
      body += PT.dimArc(p1.x, p1.y, p2.x, p2.y, params.dLabel || '12 cm', { bulge: 24, fontSize: 14.5 });
      body += PT.dot(cx, cy, 4, '#ef4444');
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_347'] = {
      img_id: 'IMG_347',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_348 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_348",
    img_ids: ["IMG_348"],
    strategy: "STD_REUSE",
    defaultParams: {"gridN":8,"flipY":false},
    variationParams: {"gridN":8,"flipY":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.gridN || 8, cell = 20, pad = 16;
      const s = n * cell, half = s / 2;
      const w = pad * 2 + s, h = pad * 2 + s;
      let body = PT.grid(pad, pad, n, n, cell);
      const x0 = pad, y0 = pad, xm = pad + half, ym = pad + half, x1 = pad + s, y1 = pad + s;
      if (!params.flipY) {
        // Bottom semicircle (x0,ym)->(x1,ym) sweeping down, upper-left arc (x0,ym)->(xm,y0) centered at (x0,y0), upper-right arc (xm,y0)->(x1,ym) centered at (x1,y0)
        body += '<path d="M' + x0 + ' ' + ym + ' A' + half + ' ' + half + ' 0 0 0 ' + x1 + ' ' + ym + '" fill="none" stroke="#111827" stroke-width="2" />';
        body += '<path d="M' + x0 + ' ' + ym + ' A' + half + ' ' + half + ' 0 0 0 ' + xm + ' ' + y0 + '" fill="none" stroke="#111827" stroke-width="2" />';
        body += '<path d="M' + xm + ' ' + y0 + ' A' + half + ' ' + half + ' 0 0 0 ' + x1 + ' ' + ym + '" fill="none" stroke="#111827" stroke-width="2" />';
      } else {
        body += '<path d="M' + x0 + ' ' + ym + ' A' + half + ' ' + half + ' 0 0 1 ' + x1 + ' ' + ym + '" fill="none" stroke="#111827" stroke-width="2" />';
        body += '<path d="M' + x0 + ' ' + ym + ' A' + half + ' ' + half + ' 0 0 1 ' + xm + ' ' + y1 + '" fill="none" stroke="#111827" stroke-width="2" />';
        body += '<path d="M' + xm + ' ' + y1 + ' A' + half + ' ' + half + ' 0 0 1 ' + x1 + ' ' + ym + '" fill="none" stroke="#111827" stroke-width="2" />';
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_348'] = {
      img_id: 'IMG_348',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_349 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_349",
    img_ids: ["IMG_349"],
    strategy: "STD_REUSE",
    defaultParams: {"gridN":8,"showSideBorders":true,"showTopBotBorders":false},
    variationParams: {"gridN":8,"showSideBorders":true,"showTopBotBorders":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.gridN || 8, cell = 20, pad = 16;
      const s = n * cell, half = s / 2;
      const w = pad * 2 + s, h = pad * 2 + s;
      const x0 = pad, y0 = pad, x1 = pad + s, y1 = pad + s;
      let body = PT.grid(pad, pad, n, n, cell);
      // 4 semicircles of radius half centered at midpoints of the 4 sides
      body += '<path d="M' + x0 + ' ' + y0 + ' A' + half + ' ' + half + ' 0 0 1 ' + x0 + ' ' + y1 + '" fill="none" stroke="#111827" stroke-width="1.9" />';
      body += '<path d="M' + x1 + ' ' + y0 + ' A' + half + ' ' + half + ' 0 0 0 ' + x1 + ' ' + y1 + '" fill="none" stroke="#111827" stroke-width="1.9" />';
      body += '<path d="M' + x0 + ' ' + y0 + ' A' + half + ' ' + half + ' 0 0 0 ' + x1 + ' ' + y0 + '" fill="none" stroke="#111827" stroke-width="1.9" />';
      body += '<path d="M' + x0 + ' ' + y1 + ' A' + half + ' ' + half + ' 0 0 1 ' + x1 + ' ' + y1 + '" fill="none" stroke="#111827" stroke-width="1.9" />';
      if (params.showSideBorders !== false) {
        body += PT.line(x0, y0, x0, y1, { strokeWidth: 1.9 });
        body += PT.line(x1, y0, x1, y1, { strokeWidth: 1.9 });
      }
      if (params.showTopBotBorders) {
        body += PT.line(x0, y0, x1, y0, { strokeWidth: 1.9 });
        body += PT.line(x0, y1, x1, y1, { strokeWidth: 1.9 });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_349'] = {
      img_id: 'IMG_349',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_350 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_350",
    img_ids: ["IMG_350"],
    strategy: "STD_REUSE",
    defaultParams: {"radiiCells":[1,2,3]},
    variationParams: {"radiiCells":[1.5,2,2.5]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rcs = params.radiiCells || [1, 2, 3];
      const sumD = rcs.reduce((s, r) => s + 2 * r, 0);
      const maxR = Math.max.apply(null, rcs);
      const cols = Math.ceil(sumD) + 2, rows = Math.ceil(maxR * 2) + 2;
      const cell = 15, pad = 12;
      const w = pad * 2 + cols * cell, h = pad * 2 + rows * cell;
      let body = PT.grid(pad, pad, cols, rows, cell, { strokeWidth: 0.75, dash: '2.5,2' });
      const cy = pad + (rows / 2) * cell;
      let x = pad + cell;
      for (let i = 0; i < rcs.length; i++) {
        const r = rcs[i] * cell;
        body += PT.circle(x + r, cy, r, { strokeWidth: 1.5 });
        body += PT.dot(x + r, cy, 2.8, '#ef4444');
        x += 2 * r;
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_350'] = {
      img_id: 'IMG_350',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_351 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_351",
    img_ids: ["IMG_351"],
    strategy: "STD_REUSE",
    defaultParams: {"count":4,"radiusCells":2.5,"stepCells":2.5},
    variationParams: {"count":3,"radiusCells":2.5,"stepCells":2.5},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 4, rc = params.radiusCells || 2.5, st = params.stepCells || 2.5;
      const cols = Math.ceil(rc * 2 + (n - 1) * st) + 2;
      const rows = Math.ceil(rc * 2) + 2;
      const cell = 14, pad = 12;
      const w = pad * 2 + cols * cell, h = pad * 2 + rows * cell;
      let body = PT.grid(pad, pad, cols, rows, cell, { strokeWidth: 0.75, dash: '2.5,2' });
      const cy = pad + (rows / 2) * cell;
      const r = rc * cell;
      for (let i = 0; i < n; i++) {
        const cx = pad + (1 + rc + i * st) * cell;
        body += PT.circle(cx, cy, r, { strokeWidth: 1.5 });
        body += PT.dot(cx, cy, 2.8, '#ef4444');
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_351'] = {
      img_id: 'IMG_351',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_352 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_352",
    img_ids: ["IMG_352"],
    strategy: "STD_REUSE",
    defaultParams: {"showLabels":false},
    variationParams: {"showLabels":true,"labels":["㉠","㉡","㉢","㉣","㉤"]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 68;
      const pts = [
        { x: cx - 64, y: cy - 72 },
        { x: cx + r * Math.cos(-42 * Math.PI / 180), y: cy + r * Math.sin(-42 * Math.PI / 180) },
        { x: cx, y: cy },
        { x: cx - 18, y: cy + 28 },
        { x: cx + 66, y: cy + 72 }
      ];
      let body = PT.circle(cx, cy, r, { strokeWidth: 2.2 });
      const lbls = params.labels || ['㉠', '㉡', '㉢', '㉣', '㉤'];
      for (let i = 0; i < pts.length; i++) {
        body += PT.dot(pts[i].x, pts[i].y, 3.6);
        if (params.showLabels) {
          body += PT.haloText(pts[i].x + 12, pts[i].y - 10, lbls[i], { fontSize: 13, weight: 'bold' });
        }
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_352'] = {
      img_id: 'IMG_352',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_353 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_353",
    img_ids: ["IMG_353"],
    strategy: "STD_REUSE",
    defaultParams: {"r":72,"strokeWidth":2.2},
    variationParams: {"r":58,"strokeWidth":2.2},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 186, h = 186, cx = 93, cy = 93, r = params.r || 72;
      let body = PT.circle(cx, cy, r, { strokeWidth: params.strokeWidth || 2.2 });
      body += PT.dot(cx, cy, 3.6);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_353'] = {
      img_id: 'IMG_353',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_354 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_354",
    img_ids: ["IMG_354"],
    strategy: "STD_REUSE",
    defaultParams: {"rLabel":"3 cm"},
    variationParams: {"rLabel":"5 cm"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 196, h = 196, cx = 98, cy = 98, r = 74;
      const pUL = PT.polar(cx, cy, r, -125);
      const pR = PT.polar(cx, cy, r, 0);
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      body += PT.line(cx, cy, pUL.x, pUL.y, { strokeWidth: 1.6 });
      body += PT.dimArc(pUL.x, pUL.y, cx, cy, params.rLabel || '3 cm', { bulge: 20, fontSize: 14.5 });
      body += PT.line(cx, cy, pR.x, pR.y, { strokeWidth: 1.6 });
      body += PT.dimArc(cx, cy, pR.x, pR.y, '', { bulge: -18 });
      body += PT.boxLabel(cx + 36, cy + 20, 'cm', { boxSize: 16, fontSize: 13.5 });
      body += PT.dot(cx, cy, 3.4);
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_354'] = {
      img_id: 'IMG_354',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_355 (STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_355",
    img_ids: ["IMG_355"],
    strategy: "STD_REUSE",
    defaultParams: {"labels":["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ"],"rotDeg":0},
    variationParams: {"labels":["ㄱ","ㄴ","ㄷ","ㄹ","ㅁ"],"rotDeg":22},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 208, h = 208, cx = 104, cy = 104, r = 74;
      const rot = params.rotDeg || 0;
      const degs = [-84 + rot, 180 + rot, 96 + rot, 52 + rot, -32 + rot];
      const lbls = params.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
      const pts = degs.map(d => PT.polar(cx, cy, r, d));
      let body = PT.circle(cx, cy, r, { strokeWidth: 1.8 });
      // Diameter ㄱㄷ
      body += PT.line(pts[0].x, pts[0].y, pts[2].x, pts[2].y, { strokeWidth: 1.6 });
      // Radius ㄴ-center
      body += PT.line(pts[1].x, pts[1].y, cx, cy, { strokeWidth: 1.6 });
      // Radius center-ㅁ
      body += PT.line(cx, cy, pts[4].x, pts[4].y, { strokeWidth: 1.6 });
      // Chord ㅁㄹ
      body += PT.line(pts[4].x, pts[4].y, pts[3].x, pts[3].y, { strokeWidth: 1.6 });
      body += PT.dot(cx, cy, 3.4);
      for (let i = 0; i < 5; i++) {
        const lp = PT.polar(cx, cy, r + 15, degs[i]);
        body += PT.haloText(lp.x, lp.y, lbls[i], { fontSize: 15, weight: 'bold' });
      }
      return PT.svgWrap(w, h, body);
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B5;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_355'] = {
      img_id: 'IMG_355',
      batch: 'B5',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_356 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_356",
    img_ids: ["IMG_356"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"radiusVal":2,"unit":"cm","showCenterDots":true},
    variationParams: {"radiusVal":3,"unit":"cm","showCenterDots":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rVal = params.radiusVal || 2;
      const unit = params.unit || 'cm';
      const w = 220, h = 220, cx = 110, cy = 110, R = 92, r = R / 2;
      let body = '';
      // Outer circle
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#ffffff" stroke="#111827" stroke-width="1.8" />';
      // Two inner tangent circles
      body += '<circle cx="' + PT.fmt(cx - r) + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      body += '<circle cx="' + PT.fmt(cx + r) + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      // Horizontal diameter across big circle
      body += '<line x1="' + PT.fmt(cx - R) + '" y1="' + cy + '" x2="' + PT.fmt(cx + R) + '" y2="' + cy + '" stroke="#111827" stroke-width="1.4" />';
      // Center dots
      if (params.showCenterDots !== false) {
        body += '<circle cx="' + PT.fmt(cx - r) + '" cy="' + cy + '" r="2.6" fill="#111827" />';
        body += '<circle cx="' + cx + '" cy="' + cy + '" r="2.6" fill="#111827" />';
        body += '<circle cx="' + PT.fmt(cx + r) + '" cy="' + cy + '" r="2.6" fill="#111827" />';
      }
      // Radius label on left half of left small circle
      body += PT.haloText(cx - r * 1.48, cy - 13, rVal + ' ' + unit, { fontSize: 13.5, weight: 'bold' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_356'] = {
      img_id: 'IMG_356',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_357 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_357",
    img_ids: ["IMG_357"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"groups":3,"rows":2,"cols":2,"fill":"#facc15"},
    variationParams: {"groups":4,"rows":2,"cols":2,"fill":"#38bdf8"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const g = params.groups || 3, rows = params.rows || 2, cols = params.cols || 2;
      const fill = params.fill || '#facc15';
      const cell = 32, boxPad = 10, gap = 16, pad = 12;
      const bw = cols * cell + boxPad * 2;
      const bh = rows * cell + boxPad * 2;
      const w = pad * 2 + g * bw + (g - 1) * gap;
      const h = pad * 2 + bh;
      let body = '';
      for (let i = 0; i < g; i++) {
        const bx = pad + i * (bw + gap), by = pad;
        body += '<rect x="' + bx + '" y="' + by + '" width="' + bw + '" height="' + bh + '" rx="9" fill="#ffffff" stroke="#334155" stroke-width="1.4" />';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const sx = bx + boxPad + (c + 0.5) * cell;
            const sy = by + boxPad + (r + 0.5) * cell;
            body += PT.star(sx, sy, 12, { fill: fill });
          }
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_357'] = {
      img_id: 'IMG_357',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_358 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_358",
    img_ids: ["IMG_358"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"parts":8,"shaded":0,"fill":"#fde047"},
    variationParams: {"parts":10,"shaded":3,"fill":"#93c5fd"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const parts = params.parts || 8, shaded = params.shaded || 0;
      const fill = params.fill || '#fde047';
      const pad = 14, bw = 320, bh = 42;
      const w = pad * 2 + bw, h = pad * 2 + bh;
      const cw = bw / parts;
      let body = '';
      if (shaded > 0) {
        body += '<rect x="' + pad + '" y="' + pad + '" width="' + PT.fmt(cw * Math.min(shaded, parts)) + '" height="' + bh + '" fill="' + fill + '" />';
      }
      for (let i = 1; i < parts; i++) {
        const lx = pad + i * cw;
        body += '<line x1="' + PT.fmt(lx) + '" y1="' + pad + '" x2="' + PT.fmt(lx) + '" y2="' + (pad + bh) + '" stroke="#334155" stroke-width="1.2" stroke-dasharray="4,3" />';
      }
      body += '<rect x="' + pad + '" y="' + pad + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_358'] = {
      img_id: 'IMG_358',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_359 (UNIQUE / 전략 B) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_359",
    img_ids: ["IMG_359"],
    classification: "UNIQUE",
    strategy: "전략 B",
    defaultParams: {"badge":"조건","prefix":"내 지우개는 15 cm의","num":2,"den":5,"suffix":"만큼이야!","accent":"#2563eb"},
    variationParams: {"badge":"조건","prefix":"내 색연필은 18 cm의","num":2,"den":3,"suffix":"만큼이야!","accent":"#059669"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const badge = params.badge || '조건';
      const prefix = params.prefix || '내 지우개는 15 cm의';
      const num = params.num || 2, den = params.den || 5;
      const suffix = params.suffix || '만큼이야!';
      const accent = params.accent || '#2563eb';
      const w = 360, h = 92;
      let body = '';
      // Clean question/statement card (no character illustration)
      body += '<rect x="10" y="10" width="' + (w - 20) + '" height="' + (h - 20) + '" rx="14" fill="#f8fafc" stroke="' + accent + '" stroke-width="1.8" />';
      // Badge pill
      body += '<rect x="22" y="33" width="46" height="26" rx="13" fill="' + accent + '" />';
      body += PT.text(45, 46, badge, { fontSize: 12, weight: 'bold', fill: '#ffffff' });
      // Statement text + stacked fraction
      body += PT.text(80, 46, prefix, { fontSize: 14, weight: 'bold', anchor: 'start', fill: '#111827' });
      const fracX = 80 + prefix.length * 10.6 + 18;
      body += PT.fraction(fracX, 46, num, den, { fontSize: 13.5, weight: 'bold', fill: accent });
      body += PT.text(fracX + 18, 46, suffix, { fontSize: 14, weight: 'bold', anchor: 'start', fill: '#111827' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_359'] = {
      img_id: 'IMG_359',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 B",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_360 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_360",
    img_ids: ["IMG_360"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"count":3,"fill":"#facc15"},
    variationParams: {"count":4,"fill":"#fb923c"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 3, fill = params.fill || '#facc15';
      const step = 46, pad = 12, boxPad = 18;
      const bw = n * step + boxPad * 2 - 12, bh = 66;
      const w = pad * 2 + bw, h = pad * 2 + bh;
      let body = '';
      body += '<rect x="' + pad + '" y="' + pad + '" width="' + bw + '" height="' + bh + '" rx="12" fill="#ffffff" stroke="#111827" stroke-width="1.6" />';
      for (let i = 0; i < n; i++) {
        const sx = pad + boxPad + 16 + i * step;
        body += PT.star(sx, h / 2, 18, { fill: fill });
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_360'] = {
      img_id: 'IMG_360',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_361 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_361",
    img_ids: ["IMG_361"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"rows":3,"cols":3,"fill":"#facc15"},
    variationParams: {"rows":3,"cols":4,"fill":"#a3e635"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || 3, cols = params.cols || 3, fill = params.fill || '#facc15';
      const cell = 44, pad = 12, boxPad = 14;
      const bw = cols * cell + boxPad * 2, bh = rows * cell + boxPad * 2;
      const w = pad * 2 + bw, h = pad * 2 + bh;
      let body = '';
      body += '<rect x="' + pad + '" y="' + pad + '" width="' + bw + '" height="' + bh + '" rx="14" fill="#ffffff" stroke="#111827" stroke-width="1.6" />';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          body += PT.star(pad + boxPad + (c + 0.5) * cell, pad + boxPad + (r + 0.5) * cell, 16, { fill: fill });
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_361'] = {
      img_id: 'IMG_361',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_362 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_362",
    img_ids: ["IMG_362"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"rows":2,"cols":9,"shaded":0,"fill":"#93c5fd"},
    variationParams: {"rows":2,"cols":6,"shaded":4,"fill":"#fca5a5"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || 2, cols = params.cols || 9, shaded = params.shaded || 0;
      const fill = params.fill || '#93c5fd';
      const cell = 32, pad = 10, boxPad = 10;
      const bw = cols * cell + boxPad * 2, bh = rows * cell + boxPad * 2;
      const w = pad * 2 + bw, h = pad * 2 + bh;
      let body = '';
      body += '<rect x="' + pad + '" y="' + pad + '" width="' + bw + '" height="' + bh + '" rx="8" fill="#ffffff" stroke="#334155" stroke-width="1.4" />';
      let idx = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isShaded = idx < shaded;
          body += PT.triangle(pad + boxPad + (c + 0.5) * cell, pad + boxPad + (r + 0.5) * cell, 11, { fill: isShaded ? fill : '#ffffff' });
          idx++;
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_362'] = {
      img_id: 'IMG_362',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_363 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_363",
    img_ids: ["IMG_363"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"maxVal":12,"step":1,"unit":"(cm)","barFill":"#93c5fd"},
    variationParams: {"maxVal":15,"step":1,"unit":"(cm)","barFill":"#86efac"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const maxVal = params.maxVal || 12, step = params.step || 1, unit = params.unit || '(cm)';
      const barFill = params.barFill || '#93c5fd';
      const padL = 18, padR = 44, barW = 300;
      const w = padL + barW + padR, h = 76;
      const yLine = 34;
      let body = '';
      body += '<line x1="' + padL + '" y1="' + yLine + '" x2="' + (padL + barW) + '" y2="' + yLine + '" stroke="#111827" stroke-width="1.4" />';
      const n = Math.round(maxVal / step);
      for (let i = 0; i <= n; i++) {
        const x = padL + (i / n) * barW;
        const val = i * step;
        body += '<line x1="' + PT.fmt(x) + '" y1="' + (yLine - 6) + '" x2="' + PT.fmt(x) + '" y2="' + yLine + '" stroke="#111827" stroke-width="1.2" />';
        body += PT.text(x, yLine - 15, String(val), { fontSize: n > 12 ? 9.5 : 10.5 });
      }
      body += PT.text(padL + barW + 22, yLine - 15, unit, { fontSize: 10.5 });
      body += '<rect x="' + padL + '" y="' + (yLine + 6) + '" width="' + barW + '" height="20" fill="' + barFill + '" stroke="#1e293b" stroke-width="1.4" />';
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_363'] = {
      img_id: 'IMG_363',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_364 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_364",
    img_ids: ["IMG_364"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"count":3,"denom":4,"shadedParts":9,"fill":"#9ca3af"},
    variationParams: {"count":3,"denom":4,"shadedParts":7,"fill":"#93c5fd"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const count = params.count || 3, denom = params.denom || 4, shaded = params.shadedParts || 9;
      const fill = params.fill || '#9ca3af';
      const r = 42, gap = 22, pad = 14;
      const w = pad * 2 + count * (r * 2) + (count - 1) * gap;
      const h = pad * 2 + r * 2;
      let body = '';
      for (let k = 0; k < count; k++) {
        const cx = pad + r + k * (r * 2 + gap), cy = h / 2;
        const localShaded = Math.max(0, Math.min(denom, shaded - k * denom));
        // Base white circle
        body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#111827" stroke-width="1.5" />';
        if (localShaded === denom) {
          body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="#111827" stroke-width="1.5" />';
        } else {
          // Shade sectors starting from top-left (-180 deg clockwise)
          for (let s = 0; s < localShaded; s++) {
            const a1 = (-180 + (s * 360) / denom) * Math.PI / 180;
            const a2 = (-180 + ((s + 1) * 360) / denom) * Math.PI / 180;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            body += '<path d="M ' + cx + ' ' + cy + ' L ' + PT.fmt(x1) + ' ' + PT.fmt(y1) + ' A ' + r + ' ' + r + ' 0 0 1 ' + PT.fmt(x2) + ' ' + PT.fmt(y2) + ' Z" fill="' + fill + '" />';
          }
        }
        // Dashed dividing lines
        for (let s = 0; s < denom; s++) {
          const a = (-180 + (s * 360) / denom) * Math.PI / 180;
          body += '<line x1="' + cx + '" y1="' + cy + '" x2="' + PT.fmt(cx + r * Math.cos(a)) + '" y2="' + PT.fmt(cy + r * Math.sin(a)) + '" stroke="#334155" stroke-width="1.1" stroke-dasharray="3,2.5" />';
        }
        body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#111827" stroke-width="1.5" />';
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_364'] = {
      img_id: 'IMG_364',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_365 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_365",
    img_ids: ["IMG_365"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"count":2,"shadedParts":11,"fill":"#9ca3af"},
    variationParams: {"count":2,"shadedParts":8,"fill":"#6ee7b7"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const count = params.count || 2, shaded = params.shadedParts || 11, fill = params.fill || '#9ca3af';
      const r = 48, gap = 22, pad = 14;
      const w = pad * 2 + count * (r * 2) + (count - 1) * gap;
      const h = pad * 2 + r * 2;
      let body = '';
      for (let k = 0; k < count; k++) {
        const cx = pad + r + k * (r * 2 + gap), cy = h / 2;
        const localShaded = Math.max(0, Math.min(6, shaded - k * 6));
        const verts = [];
        for (let i = 0; i < 6; i++) {
          // Flat-top hexagon: angles 0, 60, 120, 180, 240, 300; start shading from top-right going CCW or bottom-right white
          const a = (i * 60) * Math.PI / 180;
          verts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        // Order triangles so 5 shaded leaves bottom-right (sector 0: 0..60 deg) white
        const order = [3, 4, 5, 2, 1, 0];
        for (let s = 0; s < 6; s++) {
          const idx = order[s];
          const p1 = verts[idx], p2 = verts[(idx + 1) % 6];
          const isShaded = s < localShaded;
          body += '<polygon points="' + PT.fmt(cx) + ',' + PT.fmt(cy) + ' ' + PT.fmt(p1[0]) + ',' + PT.fmt(p1[1]) + ' ' + PT.fmt(p2[0]) + ',' + PT.fmt(p2[1]) + '" fill="' + (isShaded ? fill : '#ffffff') + '" />';
        }
        for (let i = 0; i < 6; i++) {
          body += '<line x1="' + PT.fmt(cx) + '" y1="' + PT.fmt(cy) + '" x2="' + PT.fmt(verts[i][0]) + '" y2="' + PT.fmt(verts[i][1]) + '" stroke="#334155" stroke-width="1.1" stroke-dasharray="3.5,2.5" />';
        }
        body += '<polygon points="' + verts.map(v => PT.fmt(v[0]) + ',' + PT.fmt(v[1])).join(' ') + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_365'] = {
      img_id: 'IMG_365',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_366 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_366",
    img_ids: ["IMG_366"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"bars":[4,4,1],"denom":4,"fill":"#f87171"},
    variationParams: {"bars":[4,3,0],"denom":4,"fill":"#60a5fa"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const bars = params.bars || [4, 4, 1], denom = params.denom || 4, fill = params.fill || '#f87171';
      const pad = 12, bw = 240, bh = 32, gap = 14;
      const w = pad * 2 + bw, h = pad * 2 + bars.length * bh + (bars.length - 1) * gap;
      const cw = bw / denom;
      let body = '';
      bars.forEach((sh, idx) => {
        const y = pad + idx * (bh + gap);
        if (sh > 0) {
          body += '<rect x="' + pad + '" y="' + y + '" width="' + PT.fmt(cw * Math.min(sh, denom)) + '" height="' + bh + '" fill="' + fill + '" />';
        }
        for (let i = 1; i < denom; i++) {
          const lx = pad + i * cw;
          body += '<line x1="' + PT.fmt(lx) + '" y1="' + y + '" x2="' + PT.fmt(lx) + '" y2="' + (y + bh) + '" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4,3" />';
        }
        body += '<rect x="' + pad + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_366'] = {
      img_id: 'IMG_366',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_367 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_367",
    img_ids: ["IMG_367"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"bars":[4,4,3],"denom":4,"fill":"#f87171"},
    variationParams: {"bars":[4,4,2],"denom":4,"fill":"#34d399"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const bars = params.bars || [4, 4, 3], denom = params.denom || 4, fill = params.fill || '#f87171';
      const pad = 12, bw = 240, bh = 32, gap = 14;
      const w = pad * 2 + bw, h = pad * 2 + bars.length * bh + (bars.length - 1) * gap;
      const cw = bw / denom;
      let body = '';
      bars.forEach((sh, idx) => {
        const y = pad + idx * (bh + gap);
        if (sh > 0) {
          body += '<rect x="' + pad + '" y="' + y + '" width="' + PT.fmt(cw * Math.min(sh, denom)) + '" height="' + bh + '" fill="' + fill + '" />';
        }
        for (let i = 1; i < denom; i++) {
          const lx = pad + i * cw;
          body += '<line x1="' + PT.fmt(lx) + '" y1="' + y + '" x2="' + PT.fmt(lx) + '" y2="' + (y + bh) + '" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4,3" />';
        }
        body += '<rect x="' + pad + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_367'] = {
      img_id: 'IMG_367',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_368 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_368",
    img_ids: ["IMG_368"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"leftName":"체육관","midName":"진우네 집","rightName":"공원","leftDist":{"whole":1,"num":4,"den":5,"unit":"km"},"rightDist":{"whole":"","num":12,"den":5,"unit":"km"}},
    variationParams: {"leftName":"도서관","midName":"민수네 집","rightName":"학교","leftDist":{"whole":1,"num":3,"den":4,"unit":"km"},"rightDist":{"whole":"","num":9,"den":4,"unit":"km"}},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 360, h = 152;
      const lx = 58, ly = 112;
      const mx = 180, my = 38;
      const rx = 302, ry = 112;
      let body = '';
      // Clean schematic road lines
      body += '<line x1="' + lx + '" y1="' + ly + '" x2="' + mx + '" y2="' + my + '" stroke="#64748b" stroke-width="4" stroke-linecap="round" />';
      body += '<line x1="' + mx + '" y1="' + my + '" x2="' + rx + '" y2="' + ry + '" stroke="#64748b" stroke-width="4" stroke-linecap="round" />';
      body += '<line x1="' + lx + '" y1="' + ly + '" x2="' + mx + '" y2="' + my + '" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="5,4" />';
      body += '<line x1="' + mx + '" y1="' + my + '" x2="' + rx + '" y2="' + ry + '" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="5,4" />';
      // Node markers (clean geometric pills)
      const nodes = [
        { x: lx, y: ly, name: params.leftName, bg: '#fef3c7', bd: '#d97706' },
        { x: mx, y: my, name: params.midName, bg: '#dbeafe', bd: '#2563eb' },
        { x: rx, y: ry, name: params.rightName, bg: '#dcfce7', bd: '#16a34a' }
      ];
      nodes.forEach(nd => {
        const nw = Math.max(66, nd.name.length * 14 + 18);
        body += '<rect x="' + PT.fmt(nd.x - nw / 2) + '" y="' + PT.fmt(nd.y - 14) + '" width="' + nw + '" height="28" rx="14" fill="' + nd.bg + '" stroke="' + nd.bd + '" stroke-width="1.8" />';
        body += PT.text(nd.x, nd.y, nd.name, { fontSize: 12.5, weight: 'bold', fill: '#0f172a' });
      });
      // Distance labels (stacked fractions with white halo)
      const ld = params.leftDist, rd = params.rightDist;
      body += PT.fraction((lx + mx) / 2 - 22, (ly + my) / 2 - 12, ld.num, ld.den, { whole: ld.whole, unit: ld.unit, fontSize: 12.5, weight: 'bold', halo: true });
      body += PT.fraction((mx + rx) / 2 + 22, (my + ry) / 2 - 12, rd.num, rd.den, { whole: rd.whole, unit: rd.unit, fontSize: 12.5, weight: 'bold', halo: true });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_368'] = {
      img_id: 'IMG_368',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_369 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_369",
    img_ids: ["IMG_369"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"groups":6,"perGroup":2,"shadedGroups":2,"fill":"#4b5563"},
    variationParams: {"groups":5,"perGroup":2,"shadedGroups":3,"fill":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const g = params.groups || 6, per = params.perGroup || 2, sh = params.shadedGroups || 2;
      const fill = params.fill || '#4b5563';
      const cw = 36, ch = per * 26 + 22, gap = 12, pad = 12;
      const w = pad * 2 + g * cw + (g - 1) * gap, h = pad * 2 + ch;
      let body = '';
      for (let i = 0; i < g; i++) {
        const x = pad + i * (cw + gap), y = pad;
        body += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="' + (cw / 2) + '" fill="#ffffff" stroke="#334155" stroke-width="1.3" />';
        const isSh = i < sh;
        for (let r = 0; r < per; r++) {
          const sx = x + (cw - 18) / 2;
          const sy = y + 12 + r * 26;
          body += '<rect x="' + PT.fmt(sx) + '" y="' + sy + '" width="18" height="18" fill="' + (isSh ? fill : '#ffffff') + '" stroke="#334155" stroke-width="1.2" />';
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_369'] = {
      img_id: 'IMG_369',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_370 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_370",
    img_ids: ["IMG_370"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"count":10,"shape":"circle","fill":"#3b82f6","inner":"#dbeafe","stroke":"#1d4ed8"},
    variationParams: {"count":8,"shape":"diamond","fill":"#f59e0b","inner":"#fef3c7","stroke":"#b45309"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const n = params.count || 10, shape = params.shape || 'circle';
      const r = 13, gap = 8, pad = 14;
      const w = pad * 2 + n * (r * 2) + (n - 1) * gap;
      const h = pad * 2 + r * 2 + 8;
      let body = '';
      for (let i = 0; i < n; i++) {
        const cx = pad + r + i * (r * 2 + gap);
        body += PT.tokenIcon(shape, cx, h / 2, r, { fill: params.fill, inner: params.inner, stroke: params.stroke });
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_370'] = {
      img_id: 'IMG_370',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_371 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_371",
    img_ids: ["IMG_371"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"arcDivs":2,"totalCm":100,"stepCm":10},
    variationParams: {"arcDivs":4,"totalCm":100,"stepCm":10},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const arcDivs = params.arcDivs || 2, totalCm = params.totalCm || 100, stepCm = params.stepCm || 10;
      const padL = 22, padR = 46, len = 300;
      const w = padL + len + padR, h = 86;
      const y = 52;
      let body = '';
      // Dashed arcs on top
      const arcSpan = len / arcDivs;
      for (let i = 0; i < arcDivs; i++) {
        const x1 = padL + i * arcSpan, x2 = x1 + arcSpan;
        body += '<path d="M ' + PT.fmt(x1) + ' ' + (y - 6) + ' Q ' + PT.fmt((x1 + x2) / 2) + ' ' + (y - 34) + ' ' + PT.fmt(x2) + ' ' + (y - 6) + '" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,3" />';
      }
      // Main line & ticks
      body += '<line x1="' + padL + '" y1="' + y + '" x2="' + (padL + len) + '" y2="' + y + '" stroke="#111827" stroke-width="1.6" />';
      const n = Math.round(totalCm / stepCm);
      for (let i = 0; i <= n; i++) {
        const x = padL + (i / n) * len;
        const isEnd = i === 0 || i === n;
        body += '<line x1="' + PT.fmt(x) + '" y1="' + (y - (isEnd ? 8 : 5)) + '" x2="' + PT.fmt(x) + '" y2="' + (y + (isEnd ? 8 : 5)) + '" stroke="#111827" stroke-width="' + (isEnd ? 1.5 : 1.1) + '" />';
        body += PT.text(x, y + 18, String(i * stepCm), { fontSize: 10 });
      }
      // Top labels 0 and 1 (m)
      body += PT.text(padL, y - 22, '0', { fontSize: 11.5, weight: 'bold' });
      body += PT.text(padL + len + 4, y - 22, '1 (m)', { fontSize: 11.5, weight: 'bold' });
      body += PT.text(padL + len + 25, y + 18, '(cm)', { fontSize: 10 });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_371'] = {
      img_id: 'IMG_371',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_372 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_372",
    img_ids: ["IMG_372"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"bars":[1,6,5],"denom":6,"fill":"#f87171"},
    variationParams: {"bars":[1,5,3],"denom":5,"fill":"#60a5fa"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const bars = params.bars || [1, 6, 5], denom = params.denom || 6, fill = params.fill || '#f87171';
      const pad = 12, bw = 240, bh = 30, gap = 14;
      const w = pad * 2 + bw, h = pad * 2 + bars.length * bh + (bars.length - 1) * gap;
      const cw = bw / denom;
      let body = '';
      bars.forEach((sh, idx) => {
        const y = pad + idx * (bh + gap);
        if (sh > 0) {
          body += '<rect x="' + pad + '" y="' + y + '" width="' + PT.fmt(cw * Math.min(sh, denom)) + '" height="' + bh + '" fill="' + fill + '" />';
        }
        for (let i = 1; i < denom; i++) {
          const lx = pad + i * cw;
          body += '<line x1="' + PT.fmt(lx) + '" y1="' + y + '" x2="' + PT.fmt(lx) + '" y2="' + (y + bh) + '" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4,3" />';
        }
        body += '<rect x="' + pad + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_372'] = {
      img_id: 'IMG_372',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_373 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_373",
    img_ids: ["IMG_373"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"name":"미애","num":15,"den":5,"handleColor":"#65a30d"},
    variationParams: {"name":"수진","num":17,"den":6,"handleColor":"#0284c7"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const name = params.name || '미애', num = params.num || 15, den = params.den || 5;
      const hc = params.handleColor || '#65a30d';
      const w = 360, h = 58, cy = 29;
      let body = '';
      body += PT.text(28, cy, name, { fontSize: 13.5, weight: 'bold' });
      // Left handle
      body += '<rect x="56" y="' + (cy - 5) + '" width="34" height="10" rx="4" fill="' + hc + '" stroke="#1e293b" stroke-width="1.2" />';
      // Cord
      body += '<path d="M 90 ' + cy + ' Q 180 ' + (cy + 3) + ' 270 ' + cy + '" fill="none" stroke="#64748b" stroke-width="2.6" />';
      // Right handle
      body += '<rect x="270" y="' + (cy - 5) + '" width="34" height="10" rx="4" fill="' + hc + '" stroke="#1e293b" stroke-width="1.2" />';
      // Fraction on right
      body += PT.fraction(332, cy, num, den, { fontSize: 13, weight: 'bold' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_373'] = {
      img_id: 'IMG_373',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_374 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_374",
    img_ids: ["IMG_374"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"name":"장훈","num":13,"den":8,"handleColor":"#65a30d"},
    variationParams: {"name":"민호","num":11,"den":6,"handleColor":"#ea580c"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const name = params.name || '장훈', num = params.num || 13, den = params.den || 8;
      const hc = params.handleColor || '#65a30d';
      const w = 360, h = 58, cy = 29;
      let body = '';
      body += PT.text(28, cy, name, { fontSize: 13.5, weight: 'bold' });
      body += '<rect x="56" y="' + (cy - 5) + '" width="34" height="10" rx="4" fill="' + hc + '" stroke="#1e293b" stroke-width="1.2" />';
      body += '<path d="M 90 ' + cy + ' Q 180 ' + (cy + 3) + ' 270 ' + cy + '" fill="none" stroke="#64748b" stroke-width="2.6" />';
      body += '<rect x="270" y="' + (cy - 5) + '" width="34" height="10" rx="4" fill="' + hc + '" stroke="#1e293b" stroke-width="1.2" />';
      body += PT.fraction(332, cy, num, den, { fontSize: 13, weight: 'bold' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_374'] = {
      img_id: 'IMG_374',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_375 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_375",
    img_ids: ["IMG_375"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"groups":7,"perGroup":2,"shadedGroups":3,"fill":"#2563eb"},
    variationParams: {"groups":6,"perGroup":2,"shadedGroups":4,"fill":"#e11d48"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const g = params.groups || 7, per = params.perGroup || 2, sh = params.shadedGroups || 3;
      const fill = params.fill || '#2563eb';
      const cw = 36, ch = per * 28 + 22, gap = 10, pad = 12;
      const w = pad * 2 + g * cw + (g - 1) * gap, h = pad * 2 + ch;
      let body = '';
      for (let i = 0; i < g; i++) {
        const x = pad + i * (cw + gap), y = pad;
        body += '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" rx="' + (cw / 2) + '" fill="#ffffff" stroke="#334155" stroke-width="1.3" />';
        const isSh = i < sh;
        for (let r = 0; r < per; r++) {
          body += PT.heart(x + cw / 2, y + 22 + r * 28, 10, { fill: isSh ? fill : '#ffffff' });
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_375'] = {
      img_id: 'IMG_375',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_376 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_376",
    img_ids: ["IMG_376"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"maxVal":36,"step":6,"unit":"(cm)","barFill":"#fcd34d"},
    variationParams: {"maxVal":24,"step":4,"unit":"(cm)","barFill":"#fda4af"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const maxVal = params.maxVal || 36, step = params.step || 6, unit = params.unit || '(cm)';
      const barFill = params.barFill || '#fcd34d';
      const padL = 18, padR = 46, barW = 296;
      const w = padL + barW + padR, h = 76, yLine = 34;
      let body = '';
      body += '<line x1="' + padL + '" y1="' + yLine + '" x2="' + (padL + barW) + '" y2="' + yLine + '" stroke="#111827" stroke-width="1.4" />';
      const n = Math.round(maxVal / step);
      for (let i = 0; i <= n; i++) {
        const x = padL + (i / n) * barW;
        body += '<line x1="' + PT.fmt(x) + '" y1="' + (yLine - 6) + '" x2="' + PT.fmt(x) + '" y2="' + yLine + '" stroke="#111827" stroke-width="1.2" />';
        body += PT.text(x, yLine - 15, String(i * step), { fontSize: 11 });
      }
      body += PT.text(padL + barW + 24, yLine - 15, unit, { fontSize: 10.5 });
      body += '<rect x="' + padL + '" y="' + (yLine + 6) + '" width="' + barW + '" height="20" fill="' + barFill + '" stroke="#1e293b" stroke-width="1.4" />';
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_376'] = {
      img_id: 'IMG_376',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_377 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_377",
    img_ids: ["IMG_377"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"maxInt":2,"denom":5,"arrows":[1,4,6,7,9],"arrowColor":"#ef4444"},
    variationParams: {"maxInt":2,"denom":4,"arrows":[1,3,5,6,7],"arrowColor":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const maxInt = params.maxInt || 2, denom = params.denom || 5;
      const arrows = params.arrows || [1, 4, 6, 7, 9];
      const ac = params.arrowColor || '#ef4444';
      const padL = 22, padR = 22, len = 300;
      const w = padL + len + padR, h = 94, y = 24;
      const total = maxInt * denom;
      const labels = params.labels || ['㉠', '㉡', '㉢', '㉣', '㉤'];
      let body = '';
      body += '<line x1="' + (padL - 8) + '" y1="' + y + '" x2="' + (padL + len + 8) + '" y2="' + y + '" stroke="#111827" stroke-width="1.6" />';
      for (let i = 0; i <= total; i++) {
        const x = padL + (i / total) * len;
        const isInt = i % denom === 0;
        body += '<line x1="' + PT.fmt(x) + '" y1="' + (y - (isInt ? 9 : 5)) + '" x2="' + PT.fmt(x) + '" y2="' + (y + (isInt ? 9 : 5)) + '" stroke="#111827" stroke-width="' + (isInt ? 1.6 : 1.1) + '" />';
        if (isInt) {
          body += PT.text(x, y + 20, String(i / denom), { fontSize: 13, weight: 'bold' });
        }
      }
      arrows.forEach((idx, i) => {
        const x = padL + (idx / total) * len;
        body += PT.arrow(x, y + 38, x, y + 11, { color: ac, strokeWidth: 1.8, headLen: 6 });
        if (labels[i]) {
          body += PT.text(x, y + 52, labels[i], { fontSize: 13, weight: 'bold', fill: ac });
        }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_377'] = {
      img_id: 'IMG_377',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_378 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_378",
    img_ids: ["IMG_378"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"count":2,"shadedParts":7,"fill":"#facc15"},
    variationParams: {"count":2,"shadedParts":5,"fill":"#38bdf8"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const count = params.count || 2, shaded = params.shadedParts || 7, fill = params.fill || '#facc15';
      const s = 92, gap = 24, pad = 14;
      const w = pad * 2 + count * s + (count - 1) * gap, h = pad * 2 + s;
      const hs = s / 2;
      // Quadrant order: TL, TR, BL, BR
      const quads = [[0, 0], [hs, 0], [0, hs], [hs, hs]];
      let body = '';
      for (let k = 0; k < count; k++) {
        const x = pad + k * (s + gap), y = pad;
        const loc = Math.max(0, Math.min(4, shaded - k * 4));
        body += '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="#ffffff" stroke="#111827" stroke-width="1.6" />';
        for (let q = 0; q < loc; q++) {
          body += '<rect x="' + PT.fmt(x + quads[q][0]) + '" y="' + PT.fmt(y + quads[q][1]) + '" width="' + hs + '" height="' + hs + '" fill="' + fill + '" />';
        }
        body += '<line x1="' + PT.fmt(x + hs) + '" y1="' + y + '" x2="' + PT.fmt(x + hs) + '" y2="' + (y + s) + '" stroke="#334155" stroke-width="1.2" stroke-dasharray="4,3" />';
        body += '<line x1="' + x + '" y1="' + PT.fmt(y + hs) + '" x2="' + (x + s) + '" y2="' + PT.fmt(y + hs) + '" stroke="#334155" stroke-width="1.2" stroke-dasharray="4,3" />';
        body += '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_378'] = {
      img_id: 'IMG_378',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_379 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_379",
    img_ids: ["IMG_379"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"bars":[3,2],"denom":3,"fill":"#f87171"},
    variationParams: {"bars":[5,3],"denom":5,"fill":"#60a5fa"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const bars = params.bars || [3, 2], denom = params.denom || 3, fill = params.fill || '#f87171';
      const pad = 12, bw = 220, bh = 38, gap = 22;
      const w = pad * 2 + bw, h = pad * 2 + bars.length * bh + (bars.length - 1) * gap;
      const cw = bw / denom;
      let body = '';
      bars.forEach((sh, idx) => {
        const y = pad + idx * (bh + gap);
        if (sh > 0) body += '<rect x="' + pad + '" y="' + y + '" width="' + PT.fmt(cw * Math.min(sh, denom)) + '" height="' + bh + '" fill="' + fill + '" />';
        for (let i = 1; i < denom; i++) {
          const lx = pad + i * cw;
          body += '<line x1="' + PT.fmt(lx) + '" y1="' + y + '" x2="' + PT.fmt(lx) + '" y2="' + (y + bh) + '" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4,3" />';
        }
        body += '<rect x="' + pad + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_379'] = {
      img_id: 'IMG_379',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_380 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_380",
    img_ids: ["IMG_380"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"bars":[3,1],"denom":3,"fill":"#f87171"},
    variationParams: {"bars":[4,2],"denom":4,"fill":"#34d399"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const bars = params.bars || [3, 1], denom = params.denom || 3, fill = params.fill || '#f87171';
      const pad = 12, bw = 220, bh = 38, gap = 22;
      const w = pad * 2 + bw, h = pad * 2 + bars.length * bh + (bars.length - 1) * gap;
      const cw = bw / denom;
      let body = '';
      bars.forEach((sh, idx) => {
        const y = pad + idx * (bh + gap);
        if (sh > 0) body += '<rect x="' + pad + '" y="' + y + '" width="' + PT.fmt(cw * Math.min(sh, denom)) + '" height="' + bh + '" fill="' + fill + '" />';
        for (let i = 1; i < denom; i++) {
          const lx = pad + i * cw;
          body += '<line x1="' + PT.fmt(lx) + '" y1="' + y + '" x2="' + PT.fmt(lx) + '" y2="' + (y + bh) + '" stroke="#1e293b" stroke-width="1.2" stroke-dasharray="4,3" />';
        }
        body += '<rect x="' + pad + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_380'] = {
      img_id: 'IMG_380',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_381 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_381",
    img_ids: ["IMG_381"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"cols":5,"rows":3,"shadedCols":3,"fill":"#22c55e"},
    variationParams: {"cols":6,"rows":2,"shadedCols":4,"fill":"#3b82f6"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cols = params.cols || 5, rows = params.rows || 3, sh = params.shadedCols || 3;
      const fill = params.fill || '#22c55e';
      const cw = 38, ch = rows * 34 + 14, pad = 12;
      const w = pad * 2 + cols * cw, h = pad * 2 + ch;
      let body = '';
      for (let c = 0; c < cols; c++) {
        const x = pad + c * cw;
        body += '<rect x="' + x + '" y="' + pad + '" width="' + cw + '" height="' + ch + '" fill="#ffffff" stroke="#111827" stroke-width="1.5" />';
        const isSh = c < sh;
        for (let r = 0; r < rows; r++) {
          body += '<circle cx="' + PT.fmt(x + cw / 2) + '" cy="' + PT.fmt(pad + 24 + r * 34) + '" r="12.5" fill="' + (isSh ? fill : '#ffffff') + '" stroke="#111827" stroke-width="1.5" />';
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_381'] = {
      img_id: 'IMG_381',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_382 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_382",
    img_ids: ["IMG_382"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"rows":2,"cols":6,"shape":"hexagon","fill":"#ef4444","inner":"#fee2e2","stroke":"#991b1b"},
    variationParams: {"rows":3,"cols":5,"shape":"circle","fill":"#0ea5e9","inner":"#e0f2fe","stroke":"#0369a1"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const rows = params.rows || 2, cols = params.cols || 6, shape = params.shape || 'hexagon';
      const cell = 38, pad = 12;
      const w = pad * 2 + cols * cell, h = pad * 2 + rows * cell;
      let body = '';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          body += PT.tokenIcon(shape, pad + (c + 0.5) * cell, pad + (r + 0.5) * cell, 13.5, { fill: params.fill, inner: params.inner, stroke: params.stroke });
        }
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_382'] = {
      img_id: 'IMG_382',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_383 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_383",
    img_ids: ["IMG_383"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"denom":9,"arrows":[2,6],"arrowColor":"#1e293b"},
    variationParams: {"denom":8,"arrows":[3,5],"arrowColor":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const denom = params.denom || 9, arrows = params.arrows || [2, 6], ac = params.arrowColor || '#1e293b';
      const padL = 20, padR = 24, len = 300;
      const w = padL + len + padR, h = 68, y = 24;
      let body = '';
      body += '<line x1="' + padL + '" y1="' + y + '" x2="' + (padL + len + 12) + '" y2="' + y + '" stroke="#111827" stroke-width="1.5" />';
      for (let i = 0; i <= denom; i++) {
        const x = padL + (i / denom) * len;
        const isEnd = i === 0 || i === denom;
        body += '<line x1="' + PT.fmt(x) + '" y1="' + (y - (isEnd ? 8 : 5)) + '" x2="' + PT.fmt(x) + '" y2="' + (y + (isEnd ? 8 : 5)) + '" stroke="#111827" stroke-width="' + (isEnd ? 1.5 : 1.1) + '" />';
      }
      body += PT.text(padL, y + 20, '0', { fontSize: 12, weight: 'bold' });
      body += PT.text(padL + len, y + 20, '1', { fontSize: 12, weight: 'bold' });
      arrows.forEach(idx => {
        const x = padL + (idx / denom) * len;
        body += PT.arrow(x, y + 34, x, y + 10, { color: ac, strokeWidth: 1.6, headLen: 5.5 });
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_383'] = {
      img_id: 'IMG_383',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_384 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_384",
    img_ids: ["IMG_384"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"leftLevel":0.42,"rightLevel":0.72},
    variationParams: {"leftLevel":0.65,"rightLevel":0.35},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 360, h = 112, cy = 58;
      let body = '';
      body += PT.bottle(38, cy, 34, 68, { fill: '#e0f2fe', cap: '#0284c7' });
      body += PT.blockArrow(78, cy, 22, { dir: 'right', fill: '#3b82f6', height: 12, headW: 7 });
      body += PT.beaker(130, cy + 4, 52, 62, params.leftLevel);
      body += PT.beaker(214, cy + 4, 52, 62, params.rightLevel);
      body += PT.blockArrow(266, cy, 22, { dir: 'left', fill: '#3b82f6', height: 12, headW: 7 });
      body += PT.kettle(318, cy + 4, 60, 62, { spoutRight: false });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_384'] = {
      img_id: 'IMG_384',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_385 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_385",
    img_ids: ["IMG_385"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"cups":4,"cols":3,"waterLevel":0.7},
    variationParams: {"cups":5,"cols":3,"waterLevel":0.75},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 4, cols = params.cols || 3, wl = params.waterLevel || 0.7;
      const w = 270, h = 128;
      let body = '';
      body += PT.bottle(44, 64, 42, 92, { fill: '#e0f2fe', cap: '#0284c7' });
      body += PT.blockArrow(94, 64, 26, { dir: 'right', fill: '#3b82f6' });
      for (let i = 0; i < cups; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        body += PT.cup(144 + c * 42, 42 + r * 48, 30, 38, wl);
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_385'] = {
      img_id: 'IMG_385',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_386 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_386",
    img_ids: ["IMG_386"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"cups":5,"cols":3,"waterLevel":0.7},
    variationParams: {"cups":6,"cols":3,"waterLevel":0.75},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 5, cols = params.cols || 3, wl = params.waterLevel || 0.7;
      const w = 280, h = 124;
      let body = '';
      body += PT.pitcher(52, 62, 64, 78, { fill: '#e0f2fe' });
      body += PT.blockArrow(108, 62, 26, { dir: 'right', fill: '#3b82f6' });
      for (let i = 0; i < cups; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        body += PT.cup(156 + c * 40, 40 + r * 46, 28, 36, wl);
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_386'] = {
      img_id: 'IMG_386',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_387 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_387",
    img_ids: ["IMG_387"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"label":"귤","fill":"#fb923c","stroke":"#c2410c","r":28},
    variationParams: {"label":"자두","fill":"#f472b6","stroke":"#be185d","r":28},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = params.r || 28, w = 96, h = 96, cx = 48, cy = 48;
      let body = '';
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + params.fill + '" stroke="' + params.stroke + '" stroke-width="2" />';
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + PT.fmt(r - 5) + '" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-dasharray="3,2.5" />';
      body += PT.haloText(cx, cy, params.label, { fontSize: 15, weight: 'bold', fill: '#111827' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_387'] = {
      img_id: 'IMG_387',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_388 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_388",
    img_ids: ["IMG_388"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"label":"수박","fill":"#22c55e","stroke":"#15803d","r":46},
    variationParams: {"label":"멜론","fill":"#84cc16","stroke":"#4d7c0f","r":46},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const r = params.r || 46, w = 128, h = 128, cx = 64, cy = 64;
      let body = '';
      body += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + params.fill + '" stroke="' + params.stroke + '" stroke-width="2.2" />';
      body += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + PT.fmt(r * 0.56) + '" ry="' + PT.fmt(r - 1) + '" fill="none" stroke="' + params.stroke + '" stroke-width="1.6" stroke-opacity="0.55" />';
      body += '<line x1="' + cx + '" y1="' + (cy - r + 1) + '" x2="' + cx + '" y2="' + (cy + r - 1) + '" stroke="' + params.stroke + '" stroke-width="1.4" stroke-opacity="0.45" />';
      body += PT.haloText(cx, cy, params.label, { fontSize: 18, weight: 'bold', fill: '#111827' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_388'] = {
      img_id: 'IMG_388',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_389 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_389",
    img_ids: ["IMG_389"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"item1":"배","coins1":22,"item2":"복숭아","coins2":15},
    variationParams: {"item1":"사과","coins1":25,"item2":"자두","coins2":14},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 380, h = 152;
      let body = '';
      body += PT.panBalance(96, 98, {
        tilt: 0, beamLen: 112, panW: 50, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#fde68a', shortLabel: params.item1, label: params.item1 },
        right: { kind: 'coins', label: '500원짜리\n' + params.coins1 + '개' }
      });
      body += PT.panBalance(284, 98, {
        tilt: 0, beamLen: 112, panW: 50, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#fecdd3', shortLabel: params.item2, label: params.item2 },
        right: { kind: 'coins', label: '500원짜리\n' + params.coins2 + '개' }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_389'] = {
      img_id: 'IMG_389',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_390 (UNIQUE / 전략 B) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_390",
    img_ids: ["IMG_390"],
    classification: "UNIQUE",
    strategy: "전략 B",
    defaultParams: {"speaker1":"진호","msg1":"난 밤을 4 kg 800 g 주웠어.","speaker2":"세진","msg2":"난 너보다 600 g 더 주웠어."},
    variationParams: {"speaker1":"민재","msg1":"난 밤을 3 kg 700 g 주웠어.","speaker2":"하윤","msg2":"난 너보다 800 g 더 주웠어."},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 360, h = 132;
      let body = '';
      // Row 1 (left speaker)
      body += '<circle cx="34" cy="36" r="20" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6" />';
      body += PT.text(34, 36, params.speaker1, { fontSize: 12.5, weight: 'bold', fill: '#1e3a8a' });
      body += '<rect x="64" y="16" width="234" height="40" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5" />';
      body += PT.text(181, 36, params.msg1, { fontSize: 13, weight: 'bold', fill: '#111827' });
      // Row 2 (right speaker)
      body += '<rect x="62" y="74" width="234" height="40" rx="12" fill="#fdf2f8" stroke="#ec4899" stroke-width="1.5" />';
      body += PT.text(179, 94, params.msg2, { fontSize: 13, weight: 'bold', fill: '#111827' });
      body += '<circle cx="326" cy="94" r="20" fill="#fce7f3" stroke="#db2777" stroke-width="1.6" />';
      body += PT.text(326, 94, params.speaker2, { fontSize: 12.5, weight: 'bold', fill: '#831843' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_390'] = {
      img_id: 'IMG_390',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 B",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_391 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_391",
    img_ids: ["IMG_391"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"topLabel":"그릇","botLabel":"비커","fillLevel":0.45},
    variationParams: {"topLabel":"컵","botLabel":"비커","fillLevel":0.65},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 176, h = 186;
      let body = '';
      // Tilted bowl on top-left
      body += '<g transform="translate(56,42) rotate(32)">' + PT.bowl(0, 0, 56, 30, { fill: '#fde68a', inner: '#fef3c7', water: true }) + '</g>';
      body += PT.text(36, 86, params.topLabel, { fontSize: 12.5, weight: 'bold' });
      // Water pouring stream
      body += '<path d="M 76 54 Q 94 74 96 126" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round" />';
      // Beaker at bottom-right
      body += PT.beaker(104, 128, 62, 68, params.fillLevel, { ticks: 5, label: params.botLabel });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_391'] = {
      img_id: 'IMG_391',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_392 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_392",
    img_ids: ["IMG_392"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"label":"쌀통","bodyColor":"#86efac","borderColor":"#166534"},
    variationParams: {"label":"곡물통","bodyColor":"#bae6fd","borderColor":"#075985"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 180, h = 152;
      let body = '';
      // Top open rim (trapezoid perspective)
      body += '<polygon points="24,44 36,18 144,18 156,44" fill="#f8fafc" stroke="' + params.borderColor + '" stroke-width="1.6" stroke-linejoin="round" />';
      // Subtle geometric grain dots inside top opening
      for (let i = 0; i < 14; i++) {
        const gx = 42 + (i % 7) * 16 + (Math.floor(i / 7) * 5);
        const gy = 26 + Math.floor(i / 7) * 9;
        body += '<circle cx="' + gx + '" cy="' + gy + '" r="1.5" fill="#94a3b8" />';
      }
      // Front container body
      body += '<rect x="24" y="44" width="132" height="92" rx="4" fill="' + params.bodyColor + '" stroke="' + params.borderColor + '" stroke-width="1.8" />';
      // White label card
      body += '<rect x="52" y="70" width="76" height="40" rx="4" fill="#ffffff" stroke="' + params.borderColor + '" stroke-width="1.4" />';
      body += PT.text(90, 90, params.label, { fontSize: 18, weight: 'bold', fill: '#111827' });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_392'] = {
      img_id: 'IMG_392',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_393 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_393",
    img_ids: ["IMG_393"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"a":"가위 3개","b":"연필 5자루","c":"풀 2개","aShort":"가위×3","bShort":"연필×5","cShort":"풀×2"},
    variationParams: {"a":"지우개 4개","b":"자 3개","c":"풀 2개","aShort":"지우개×4","bShort":"자×3","cShort":"풀×2"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 380, h = 148;
      let body = '';
      body += PT.panBalance(96, 94, {
        tilt: 0, beamLen: 112, panW: 52, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#bae6fd', shortLabel: params.aShort, label: params.a },
        right: { kind: 'block', fill: '#bbf7d0', shortLabel: params.bShort, label: params.b }
      });
      body += PT.panBalance(284, 94, {
        tilt: 0, beamLen: 112, panW: 52, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#bbf7d0', shortLabel: params.bShort, label: params.b },
        right: { kind: 'block', fill: '#fde68a', shortLabel: params.cShort, label: params.c }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_393'] = {
      img_id: 'IMG_393',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_394 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_394",
    img_ids: ["IMG_394"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"valueG":3200,"minG":2900,"maxG":3600,"rimColor":"#86efac"},
    variationParams: {"valueG":3400,"minG":2900,"maxG":3600,"rimColor":"#93c5fd"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const val = params.valueG || 3200, minG = params.minG || 2900, maxG = params.maxG || 3600;
      const w = 160, h = 160, zcx = 80, zcy = 80, zr = 62;
      const clipId = 'c394_' + val;
      // Center of large dial is up-right so bottom-left arc appears cleanly
      const bigR = 135, arcCx = 128, arcCy = -8;
      // Center (minG + maxG)/2 at ~118 deg so any weight range appears inside the magnifier
      const degPer100g = 7.2;
      const midG = (minG + maxG) / 2;
      const angForG = (g) => (118 + ((g - midG) / 100) * degPer100g) * Math.PI / 180;
      let zg = '';
      zg += '<circle cx="' + arcCx + '" cy="' + arcCy + '" r="' + (bigR + 4) + '" fill="none" stroke="' + params.rimColor + '" stroke-width="7" />';
      zg += '<circle cx="' + arcCx + '" cy="' + arcCy + '" r="' + bigR + '" fill="none" stroke="#111827" stroke-width="1.5" />';
      const na = angForG(val);
      const nx1 = arcCx + (bigR - 86) * Math.cos(na), ny1 = arcCy + (bigR - 86) * Math.sin(na);
      const nx2 = arcCx + (bigR - 4) * Math.cos(na), ny2 = arcCy + (bigR - 4) * Math.sin(na);
      zg += '<line x1="' + PT.fmt(nx1) + '" y1="' + PT.fmt(ny1) + '" x2="' + PT.fmt(nx2) + '" y2="' + PT.fmt(ny2) + '" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round" />';
      let lbls = '';
      for (let g = minG; g <= maxG; g += 100) {
        const a = angForG(g);
        const isMaj = g % 500 === 0;
        const tLen = isMaj ? 14 : 9;
        const x1 = arcCx + bigR * Math.cos(a), y1 = arcCy + bigR * Math.sin(a);
        const x2 = arcCx + (bigR - tLen) * Math.cos(a), y2 = arcCy + (bigR - tLen) * Math.sin(a);
        zg += '<line x1="' + PT.fmt(x1) + '" y1="' + PT.fmt(y1) + '" x2="' + PT.fmt(x2) + '" y2="' + PT.fmt(y2) + '" stroke="#111827" stroke-width="' + (isMaj ? 1.8 : 1.1) + '" />';
        if (isMaj) {
          const lx = arcCx + (bigR - 32) * Math.cos(a), ly = arcCy + (bigR - 32) * Math.sin(a);
          const lbl = g % 1000 === 0 ? (g / 1000) + ' kg' : g + ' g';
          lbls += PT.haloText(lx, ly, lbl, { fontSize: 12, weight: 'bold', haloWidth: 5 });
        }
      }
      zg += lbls;
      let body = '<defs><clipPath id="' + clipId + '"><circle cx="' + zcx + '" cy="' + zcy + '" r="' + zr + '" /></clipPath></defs>';
      body += '<circle cx="' + zcx + '" cy="' + zcy + '" r="' + zr + '" fill="#ffffff" stroke="#111827" stroke-width="1.6" />';
      body += '<g clip-path="url(#' + clipId + ')">' + zg + '</g>';
      body += '<circle cx="' + zcx + '" cy="' + zcy + '" r="' + zr + '" fill="none" stroke="#111827" stroke-width="1.6" />';
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_394'] = {
      img_id: 'IMG_394',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_395 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_395",
    img_ids: ["IMG_395"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"fill":"#f8fafc","openFill":"#e2e8f0","rimBand":true},
    variationParams: {"fill":"#fef3c7","openFill":"#fde68a","rimBand":true},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 110, h = 124;
      const body = PT.cup(55, 62, 62, 84, 0, { fill: params.fill, openFill: params.openFill, rimBand: params.rimBand });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_395'] = {
      img_id: 'IMG_395',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_396 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_396",
    img_ids: ["IMG_396"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"fill":"#bae6fd","cap":"#38bdf8"},
    variationParams: {"fill":"#bbf7d0","cap":"#22c55e"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 110, h = 152;
      const body = PT.bottle(55, 76, 56, 124, { fill: params.fill, cap: params.cap });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_396'] = {
      img_id: 'IMG_396',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_397 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_397",
    img_ids: ["IMG_397"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"fill":"#c7d2fe","lidFill":"#e0e7ff","stroke":"#312e81"},
    variationParams: {"fill":"#fed7aa","lidFill":"#ffedd5","stroke":"#9a3412"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 166, h = 126;
      const body = PT.pot(83, 66, 134, 92, { fill: params.fill, lidFill: params.lidFill, stroke: params.stroke });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_397'] = {
      img_id: 'IMG_397',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_398 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_398",
    img_ids: ["IMG_398"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"cups":3,"bowlFill":"#fde68a"},
    variationParams: {"cups":4,"bowlFill":"#fed7aa"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 3;
      const w = 160 + cups * 38, h = 92, cy = 46;
      let body = '';
      body += PT.bowl(48, cy + 4, 68, 38, { fill: params.bowlFill });
      body += PT.blockArrow(104, cy, 24, { dir: 'right', fill: '#3b82f6' });
      for (let i = 0; i < cups; i++) {
        body += PT.cup(142 + i * 38, cy, 28, 38, 0.72);
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_398'] = {
      img_id: 'IMG_398',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_399 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_399",
    img_ids: ["IMG_399"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"cups":6,"cols":3,"bowlFill":"#fde68a"},
    variationParams: {"cups":8,"cols":4,"bowlFill":"#bbf7d0"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 6, cols = params.cols || 3;
      const w = 160 + cols * 38, h = 118;
      let body = '';
      body += PT.bowl(54, 64, 82, 46, { fill: params.bowlFill });
      body += PT.blockArrow(116, 59, 24, { dir: 'right', fill: '#3b82f6' });
      for (let i = 0; i < cups; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        body += PT.cup(154 + c * 38, 36 + r * 46, 28, 36, 0.72);
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_399'] = {
      img_id: 'IMG_399',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_400 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_400",
    img_ids: ["IMG_400"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"a":"오이","b":"양파","c":"당근","tilt1":-1,"tilt2":1},
    variationParams: {"a":"감자","b":"고구마","c":"무","tilt1":1,"tilt2":-1},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 380, h = 150;
      let body = '';
      body += PT.panBalance(96, 96, {
        tilt: params.tilt1, beamLen: 112, panW: 50, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#86efac', shortLabel: params.a, label: params.a },
        right: { kind: 'block', fill: '#fde68a', shortLabel: params.b, label: params.b }
      });
      body += PT.panBalance(284, 96, {
        tilt: params.tilt2, beamLen: 112, panW: 50, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#86efac', shortLabel: params.a, label: params.a },
        right: { kind: 'block', fill: '#fdba74', shortLabel: params.c, label: params.c }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_400'] = {
      img_id: 'IMG_400',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_401 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_401",
    img_ids: ["IMG_401"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"item1":"달걀\n2개","s1":"달걀×2","dots1":10,"item2":"귤 2개","s2":"귤×2","dots2":16},
    variationParams: {"item1":"자두\n2개","s1":"자두×2","dots1":12,"item2":"키위 2개","s2":"키위×2","dots2":18},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 380, h = 152;
      let body = '';
      body += PT.panBalance(96, 98, {
        tilt: 0, beamLen: 112, panW: 52, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#fed7aa', shortLabel: params.s1, label: params.item1 },
        right: { kind: 'dots', fill: '#1e293b', dotCount: params.dots1, label: '바둑돌\n' + params.dots1 + '개' }
      });
      body += PT.panBalance(284, 98, {
        tilt: 0, beamLen: 112, panW: 52, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#fb923c', shortLabel: params.s2, label: params.item2 },
        right: { kind: 'dots', fill: '#1e293b', dotCount: params.dots2, label: '바둑돌\n' + params.dots2 + '개' }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_401'] = {
      img_id: 'IMG_401',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_402 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_402",
    img_ids: ["IMG_402"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"itemLabel":"배","itemFill":"#fcd34d","maxKg":2,"valueG":700,"bodyColor":"#86efac"},
    variationParams: {"itemLabel":"사과","itemFill":"#fca5a5","maxKg":2,"valueG":800,"bodyColor":"#93c5fd"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 310, h = 216;
      const body = PT.dialScale(88, 134, {
        maxKg: params.maxKg, valueG: params.valueG, minorStepG: 100, majorStepG: 500,
        bodyColor: params.bodyColor, dialR: 54,
        itemLabel: params.itemLabel, itemFill: params.itemFill, itemR: 22,
        zoom: { cx: 238, cy: 118, r: 52, spanG: 160, tickStepG: 20, labelStepG: 100, clipId: 'c402_' + params.valueG }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_402'] = {
      img_id: 'IMG_402',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_403 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_403",
    img_ids: ["IMG_403"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"waterLevel":0.56,"bowlFill":"#fde68a"},
    variationParams: {"waterLevel":0.72,"bowlFill":"#fed7aa"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 260, h = 114, cy = 58;
      let body = '';
      body += PT.bowl(54, cy + 6, 82, 46, { fill: params.bowlFill });
      body += PT.blockArrow(126, cy, 28, { dir: 'right', fill: '#3b82f6' });
      body += PT.beaker(198, cy, 70, 82, params.waterLevel);
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_403'] = {
      img_id: 'IMG_403',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_404 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_404",
    img_ids: ["IMG_404"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"waterLevel":0.28},
    variationParams: {"waterLevel":0.44},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 248, h = 122, cy = 61;
      let body = '';
      body += PT.bottle(44, cy, 38, 96, { fill: '#e0f2fe', cap: '#0284c7' });
      body += PT.blockArrow(104, cy, 28, { dir: 'right', fill: '#3b82f6' });
      body += PT.beaker(182, cy + 2, 74, 86, params.waterLevel);
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_404'] = {
      img_id: 'IMG_404',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_405 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_405",
    img_ids: ["IMG_405"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"cups":6,"cols":3},
    variationParams: {"cups":5,"cols":3},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 6, cols = params.cols || 3;
      const w = 276, h = 118;
      let body = '';
      body += PT.kettle(52, 62, 70, 68, { spoutRight: true });
      body += PT.blockArrow(110, 59, 24, { dir: 'right', fill: '#3b82f6' });
      for (let i = 0; i < cups; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        body += PT.cup(152 + c * 38, 36 + r * 46, 28, 36, 0.72);
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_405'] = {
      img_id: 'IMG_405',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_406 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_406",
    img_ids: ["IMG_406"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"cups":7,"cols":4},
    variationParams: {"cups":8,"cols":4},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const cups = params.cups || 7, cols = params.cols || 4;
      const w = 312, h = Math.max(118, 72 + 46 * Math.max(1, Math.ceil(cups / cols) - 1));
      let body = '';
      body += PT.pot(54, 62, 82, 64, { fill: '#c7d2fe', lidFill: '#e0e7ff' });
      body += PT.blockArrow(116, 59, 24, { dir: 'right', fill: '#3b82f6' });
      for (let i = 0; i < cups; i++) {
        const r = Math.floor(i / cols), c = i % cols;
        body += PT.cup(154 + c * 38, 36 + r * 46, 28, 36, 0.72);
      }
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_406'] = {
      img_id: 'IMG_406',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_407 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_407",
    img_ids: ["IMG_407"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"a":"배","b":"사과","c":"감","tilt1":-1,"tilt2":1},
    variationParams: {"a":"참외","b":"복숭아","c":"자두","tilt1":-1,"tilt2":1},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 380, h = 150;
      let body = '';
      body += PT.panBalance(96, 96, {
        tilt: params.tilt1, beamLen: 112, panW: 50, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#fde68a', shortLabel: params.a, label: params.a },
        right: { kind: 'block', fill: '#fca5a5', shortLabel: params.b, label: params.b }
      });
      body += PT.panBalance(284, 96, {
        tilt: params.tilt2, beamLen: 112, panW: 50, baseColor: '#38bdf8',
        left: { kind: 'block', fill: '#fdba74', shortLabel: params.c, label: params.c },
        right: { kind: 'block', fill: '#fca5a5', shortLabel: params.b, label: params.b }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_407'] = {
      img_id: 'IMG_407',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_408 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_408",
    img_ids: ["IMG_408"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"itemLabel":"호박","itemFill":"#fb923c","maxKg":5,"valueG":2200,"bodyColor":"#38bdf8"},
    variationParams: {"itemLabel":"배추","itemFill":"#86efac","maxKg":5,"valueG":3400,"bodyColor":"#60a5fa"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 180, h = 224;
      const body = PT.dialScale(90, 140, {
        maxKg: params.maxKg, valueG: params.valueG, minorStepG: 200, majorStepG: 1000,
        bodyColor: params.bodyColor, dialR: 56,
        itemLabel: params.itemLabel, itemFill: params.itemFill, itemR: 26
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_408'] = {
      img_id: 'IMG_408',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_409 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_409",
    img_ids: ["IMG_409"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"width":76,"height":112,"waterLevel":0.72},
    variationParams: {"width":76,"height":112,"waterLevel":0.5},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 120, h = params.label ? 156 : 138;
      const body = PT.beaker(60, 69, params.width, params.height, params.waterLevel, { dashedBase: true, label: params.label, labelSize: 14 });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_409'] = {
      img_id: 'IMG_409',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_410 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_410",
    img_ids: ["IMG_410"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"width":46,"height":112,"waterLevel":0.35},
    variationParams: {"width":46,"height":112,"waterLevel":0.6},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 96, h = params.label ? 156 : 138;
      const body = PT.beaker(48, 69, params.width, params.height, params.waterLevel, { dashedBase: true, label: params.label, labelSize: 14 });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_410'] = {
      img_id: 'IMG_410',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_411 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_411",
    img_ids: ["IMG_411"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"width":96,"height":112,"waterLevel":0.45},
    variationParams: {"width":96,"height":112,"waterLevel":0.78},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 136, h = params.label ? 156 : 138;
      const body = PT.beaker(68, 69, params.width, params.height, params.waterLevel, { dashedBase: true, label: params.label, labelSize: 14 });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_411'] = {
      img_id: 'IMG_411',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_412 (UNIQUE / 전략 C) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_412",
    img_ids: ["IMG_412"],
    classification: "UNIQUE",
    strategy: "전략 C",
    defaultParams: {"itemLabel":"수박","itemFill":"#4ade80","maxKg":10,"valueG":6200,"bodyColor":"#86efac"},
    variationParams: {"itemLabel":"호박","itemFill":"#fb923c","maxKg":10,"valueG":4800,"bodyColor":"#93c5fd"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 310, h = 216;
      const body = PT.dialScale(88, 134, {
        maxKg: params.maxKg, valueG: params.valueG, minorStepG: 200, majorStepG: 1000,
        bodyColor: params.bodyColor, dialR: 54,
        itemLabel: params.itemLabel, itemFill: params.itemFill, itemR: 24,
        zoom: { cx: 238, cy: 118, r: 52, spanG: 650, tickStepG: 100, labelStepG: 500, clipId: 'c412_' + params.valueG }
      });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_412'] = {
      img_id: 'IMG_412',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 C",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_413 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_413",
    img_ids: ["IMG_413"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"items":[{"name":"바다","count":6},{"name":"계곡","count":7},{"name":"산","count":3},{"name":"놀이공원","count":8}]},
    variationParams: {"items":[{"name":"바다","count":5},{"name":"계곡","count":8},{"name":"산","count":4},{"name":"놀이공원","count":6}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.categoryBoxChart({ layout: '2x2', symbol: 'star', fill: '#facc15', headerBg: '#cbd5e1', items: params.items });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_413'] = {
      img_id: 'IMG_413',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_414 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_414",
    img_ids: ["IMG_414"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"title":"< 지난 달 읽은 위인전의 수 >","rows":[{"name":"원교","big":2,"small":3},{"name":"하늘","big":5,"small":1},{"name":"효은","big":3,"small":4},{"name":"유진","big":2,"small":8}]},
    variationParams: {"title":"< 지난 달 읽은 위인전의 수 >","rows":[{"name":"원교","big":3,"small":2},{"name":"하늘","big":4,"small":5},{"name":"효은","big":2,"small":6},{"name":"유진","big":4,"small":1}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.pictureGraph({
        title: params.title, col1Header: '이름', col2Header: '위인전의 수',
        iconType: 'book', iconFill: '#fca5a5', iconSpine: '#ef4444',
        rows: params.rows,
        legend: [{ size: 'big', label: '10권' }, { size: 'small', label: '1권' }]
      });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_414'] = {
      img_id: 'IMG_414',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_415 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_415",
    img_ids: ["IMG_415"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"label":"책","fill":"#fca5a5","spine":"#ef4444"},
    variationParams: {"label":"책","fill":"#93c5fd","spine":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 84, h = 96;
      const body = PT.bookIcon(42, 48, 56, 72, { label: params.label, fill: params.fill, spine: params.spine });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_415'] = {
      img_id: 'IMG_415',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_416 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_416",
    img_ids: ["IMG_416"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"label":"책","fill":"#fca5a5","spine":"#ef4444"},
    variationParams: {"label":"책","fill":"#93c5fd","spine":"#2563eb"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 64, h = 72;
      const body = PT.bookIcon(32, 36, 32, 42, { label: params.label, fill: params.fill, spine: params.spine });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_416'] = {
      img_id: 'IMG_416',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_417 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_417",
    img_ids: ["IMG_417"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"title":"< 좋아하는 동물 >","items":[{"name":"강아지","count":8},{"name":"고양이","count":7},{"name":"새","count":5},{"name":"금붕어","count":3}]},
    variationParams: {"title":"< 좋아하는 동물 >","items":[{"name":"강아지","count":6},{"name":"고양이","count":8},{"name":"새","count":4},{"name":"금붕어","count":5}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.categoryBoxChart({ title: params.title, layout: '2x2', symbol: 'star', fill: '#facc15', headerBg: '#cbd5e1', items: params.items });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_417'] = {
      img_id: 'IMG_417',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_418 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_418",
    img_ids: ["IMG_418"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"title":"< 좋아하는 계절 >","items":[{"name":"봄","count":5},{"name":"여름","count":6},{"name":"가을","count":8},{"name":"겨울","count":3}]},
    variationParams: {"title":"< 좋아하는 계절 >","items":[{"name":"봄","count":7},{"name":"여름","count":4},{"name":"가을","count":6},{"name":"겨울","count":5}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.categoryBoxChart({ title: params.title, layout: '1x4', symbol: 'heart', fill: '#ef4444', headerBg: '#cbd5e1', items: params.items });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_418'] = {
      img_id: 'IMG_418',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_419 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_419",
    img_ids: ["IMG_419"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"title":"학생들의 혈액형","items":[{"name":"A형","count":5},{"name":"B형","count":8},{"name":"AB형","count":5},{"name":"O형","count":7}]},
    variationParams: {"title":"학생들의 혈액형","items":[{"name":"A형","count":7},{"name":"B형","count":6},{"name":"AB형","count":4},{"name":"O형","count":8}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.categoryBoxChart({ title: params.title, layout: '1x4', symbol: 'dot', fill: '#111827', headerBg: '#f1f5f9', items: params.items });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_419'] = {
      img_id: 'IMG_419',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_420 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_420",
    img_ids: ["IMG_420"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"title":"학생들이 빌려간 책의 수","rows":[{"name":"동화책","big":5,"small":2},{"name":"위인전","big":4,"small":0},{"name":"과학책","big":2,"small":1},{"name":"만화책","big":5,"small":3},{"name":"시집","big":3,"small":6}]},
    variationParams: {"title":"학생들이 빌려간 책의 수","rows":[{"name":"동화책","big":4,"small":3},{"name":"위인전","big":3,"small":2},{"name":"과학책","big":5,"small":1},{"name":"만화책","big":4,"small":4},{"name":"시집","big":2,"small":5}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.pictureGraph({
        title: params.title, col1Header: '종류', col2Header: '책의 수',
        iconType: 'book', iconFill: '#fca5a5', iconSpine: '#ef4444',
        rows: params.rows,
        legend: [{ size: 'big', label: '10권' }, { size: 'small', label: '1권' }]
      });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_420'] = {
      img_id: 'IMG_420',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_421 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_421",
    img_ids: ["IMG_421"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"rows":[{"name":"가","big":7,"small":3},{"name":"나","big":4,"small":7},{"name":"다","big":9,"small":0}],"iconFill":"#22c55e","iconCap":"#15803d"},
    variationParams: {"rows":[{"name":"가","big":6,"small":4},{"name":"나","big":5,"small":3},{"name":"다","big":8,"small":2}],"iconFill":"#3b82f6","iconCap":"#1d4ed8"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.pictureGraph({
        title: '', col1Header: '목장', col2Header: '생산량',
        col1W: 54, col2W: 210, rowH: 36,
        iconType: 'bottle', iconFill: params.iconFill, iconCap: params.iconCap,
        rows: params.rows,
        legend: [{ size: 'big', label: '100 L' }, { size: 'small', label: '10 L' }]
      });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_421'] = {
      img_id: 'IMG_421',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_422 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_422",
    img_ids: ["IMG_422"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"liquid":"#22c55e","cap":"#15803d"},
    variationParams: {"liquid":"#3b82f6","cap":"#1d4ed8"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 72, h = 116;
      const body = PT.bottleIcon(36, 58, 42, 92, { liquid: params.liquid, cap: params.cap, level: 0.48 });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_422'] = {
      img_id: 'IMG_422',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_423 (UNIQUE / 전략 A) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_423",
    img_ids: ["IMG_423"],
    classification: "UNIQUE",
    strategy: "전략 A",
    defaultParams: {"liquid":"#22c55e","cap":"#15803d"},
    variationParams: {"liquid":"#3b82f6","cap":"#1d4ed8"},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      const w = 56, h = 84;
      const body = PT.bottleIcon(28, 42, 28, 60, { liquid: params.liquid, cap: params.cap, level: 0.48 });
      return PT.svgWrap(w, h, body, { bg: '#ffffff' });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_423'] = {
      img_id: 'IMG_423',
      batch: 'B6',
      classification: "UNIQUE",
      strategy: "전략 A",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_424 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_424",
    img_ids: ["IMG_424"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"rows":[{"name":"은빛","big":0,"small":0},{"name":"초원","big":0,"small":0},{"name":"무지개","big":0,"small":0},{"name":"샛별","big":0,"small":0}]},
    variationParams: {"rows":[{"name":"푸른","big":0,"small":0},{"name":"하늘","big":0,"small":0},{"name":"햇살","big":0,"small":0},{"name":"별빛","big":0,"small":0}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.pictureGraph({
        title: '', col1Header: '마을', col2Header: '학생 수',
        col1W: 72, col2W: 224, rowH: 34,
        iconType: 'circle', iconFill: '#38bdf8',
        rows: params.rows,
        legend: [
          { size: 'big', label: '10명' },
          { size: 'small', label: '1명' }
        ]
      });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_424'] = {
      img_id: 'IMG_424',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  (function() {
    const tpl = loadCJS(function(module, exports) {
/* Parameterized Picture_Tool Template: TPL_IMG_425 (STD / STD_REUSE) */
(function (root, hostModule) {
  'use strict';

  const tpl = {
    id: "TPL_IMG_425",
    img_ids: ["IMG_425"],
    classification: "STD",
    strategy: "STD_REUSE",
    defaultParams: {"title":"가고 싶어 하는 장소","items":[{"name":"놀이공원","count":10},{"name":"박물관","count":2},{"name":"동물원","count":7},{"name":"미술관","count":5}]},
    variationParams: {"title":"가고 싶어 하는 장소","items":[{"name":"놀이공원","count":8},{"name":"박물관","count":4},{"name":"동물원","count":6},{"name":"미술관","count":7}]},
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      return (function (params, PT) {

      return PT.categoryBoxChart({ title: params.title, titleBg: '#fecdd3', layout: '1x4', symbol: 'dot', fill: '#111827', headerBg: '#fecdd3', items: params.items });
    
      })(p, PT);
    }
  };

  root.PT_TEMPLATES = root.PT_TEMPLATES || {};
  root.PT_TEMPLATES[tpl.id] = tpl;
  if (hostModule) hostModule.exports = tpl;
})(typeof globalThis !== 'undefined' ? globalThis : this,
   typeof module === 'object' && module && module.exports ? module : null);

    });
    const pt = PT_CORES.B6;
    const origRender = tpl.render.bind(tpl);
    TEMPLATES['IMG_425'] = {
      img_id: 'IMG_425',
      batch: 'B6',
      classification: "STD",
      strategy: "STD_REUSE",
      defaultParams: tpl.defaultParams,
      variationParams: tpl.variationParams,
      PT: pt,
      render: function(params, customPT) { return origRender(params || tpl.variationParams || tpl.defaultParams, customPT || pt); }
    };
  })();
  function render(imgId, params) {
    const t = TEMPLATES[imgId];
    if (!t) throw new Error('Unknown PT template: ' + imgId);
    return t.render(params, t.PT);
  }
  function combineSVGs(svgList, gap) {
    const g = gap || 12;
    const parsed = svgList.map(s => {
      const vb = s.match(/viewBox="([^"]+)"/);
      let x = 0, y = 0, w = 120, h = 120;
      if (vb) { const p = vb[1].trim().split(/[\s,]+/).map(Number); x = p[0]; y = p[1]; w = p[2]; h = p[3]; }
      else {
        const wm = s.match(/width="([0-9.]+)"/); const hm = s.match(/height="([0-9.]+)"/);
        if (wm) w = Number(wm[1]); if (hm) h = Number(hm[1]);
      }
      const inner = s.replace(/^<svg[^>]*>/i, '').replace(/<\/svg>\s*$/i, '');
      return { x, y, w, h, inner };
    });
    const totalW = parsed.reduce((acc, p, i) => acc + p.w + (i > 0 ? g : 0), 0);
    const maxH = Math.max(...parsed.map(p => p.h));
    let curX = 0;
    const bodies = parsed.map(p => {
      const dy = (maxH - p.h) / 2;
      const grp = '<g transform="translate(' + Number((curX - p.x).toFixed(2)) + ',' + Number((dy - p.y).toFixed(2)) + ')">' + p.inner + '</g>';
      curX += p.w + g;
      return grp;
    }).join('');
    return '<svg xmlns="http://www.w3.org/2000/svg" width="' + Number(totalW.toFixed(2)) + '" height="' + Number(maxH.toFixed(2)) + '" viewBox="0 0 ' + Number(totalW.toFixed(2)) + ' ' + Number(maxH.toFixed(2)) + '">' + bodies + '</svg>';
  }
  const api = { PT_CORES, templates: TEMPLATES, render, combineSVGs, count: 159 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (globalScope) globalScope.PT32 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));
  });
  const C = loadMod(function(module, exports) {
/* Shared PRNG, Korean Josa, MC/Short Formatting Helpers for 초3 2학기 Dynamic Generators
 * Works in both Node.js (module.exports) and Browser (window.G3S2Common).
 */
(function (globalScope) {
  'use strict';

  const CIRCLED = ['①', '②', '③', '④', '⑤'];

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    const s = String(str);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function createRng(seed, salt) {
    let a = ((Number(seed) || 1) * 2654435761 ^ hashStr(salt || '')) >>> 0;
    if (a === 0) a = 0x9e3779b9;
    return function rng() {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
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
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function pickDistinct(rng, arr, n) {
    return shuffle(rng, arr).slice(0, n);
  }

  // Accurate Korean final-consonant (batchim) check
  function hasBatchim(word) {
    const s = String(word).trim();
    if (!s) return false;
    if (/(?:kg|g|mL|L|cm|mm|km|m)$/i.test(s)) {
      if (/(?:kg|g)$/i.test(s)) return true; // 그램/킬로그램
      return false; // 미터/리터
    }
    const last = s[s.length - 1];
    const code = last.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      return (code - 0xac00) % 28 !== 0;
    }
    // Korean reading of digits 0..9: 영(T), 일(T), 이(F), 삼(T), 사(F), 오(F), 육(T), 칠(T), 팔(T), 구(F)
    if (last >= '0' && last <= '9') {
      return '013678'.includes(last);
    }
    return false;
  }

  function josa(word, pair) {
    const [withB, withoutB] = pair.split('/');
    return word + (hasBatchim(word) ? withB : withoutB);
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) { const t = b; b = a % b; a = t; }
    return a || 1;
  }

  function makeMC(rng, correctStr, distractors) {
    const cleanCorrect = String(correctStr).trim();
    const seen = new Set([cleanCorrect]);
    const pool = [cleanCorrect];
    for (const d of distractors) {
      const s = String(d).trim();
      if (!s || seen.has(s)) continue;
      seen.add(s);
      pool.push(s);
      if (pool.length === 5) break;
    }
    // Safety fallback if fewer than 5 unique items (never append ' (2)')
    let bump = 1;
    while (pool.length < 5 && bump < 200) {
      const candidates = [
        cleanCorrect.replace(/\d+/, m => String(Number(m) + bump)),
        cleanCorrect.replace(/(\d+)(?!.*\d)/, m => String(Number(m) + bump)),
        cleanCorrect.replace(/\d+/, m => String(Math.max(0, Number(m) - bump))),
        cleanCorrect.replace(/(\d+)(?!.*\d)/, m => String(Math.max(0, Number(m) - bump)))
      ];
      let added = false;
      for (const cand of candidates) {
        if (cand !== cleanCorrect && !seen.has(cand)) {
          seen.add(cand);
          pool.push(cand);
          added = true;
          break;
        }
      }
      if (!added && !/\d/.test(cleanCorrect)) {
        const alt = cleanCorrect + ' ' + bump;
        if (!seen.has(alt)) { seen.add(alt); pool.push(alt); }
      }
      bump++;
    }
    const shuffled = shuffle(rng, pool);
    const ansIdx = shuffled.indexOf(cleanCorrect);
    const choices = shuffled.map((text, i) => `${CIRCLED[i]} ${text}`);
    return {
      type: 'mc',
      choices,
      answer: CIRCLED[ansIdx]
    };
  }

  function makeNumMC(rng, correctVal, opts) {
    const o = opts || {};
    const unit = o.unit ? ' ' + o.unit : '';
    const minVal = o.min !== undefined ? o.min : 1;
    const step = o.step || 1;
    const rawDists = (o.distractors || []).filter(v => Number.isFinite(v) && v >= minVal && v !== correctVal);
    const set = new Set([correctVal]);
    const vals = [];
    for (const v of rawDists) {
      if (!set.has(v)) { set.add(v); vals.push(v); }
      if (vals.length === 4) break;
    }
    const offsets = o.offsets || [-2 * step, -step, step, 2 * step, 3 * step, -3 * step, 4 * step, 5 * step, 10 * step];
    for (const off of shuffle(rng, offsets)) {
      const v = correctVal + off;
      if (v >= minVal && !set.has(v)) {
        set.add(v);
        vals.push(v);
        if (vals.length === 4) break;
      }
    }
    let k = 1;
    while (vals.length < 4) {
      const v = correctVal + k * step;
      if (v >= minVal && !set.has(v)) { set.add(v); vals.push(v); }
      k++;
    }
    const fmt = o.fmt || (v => String(v) + unit);
    return makeMC(rng, fmt(correctVal), vals.map(fmt));
  }

  const NAMES_A = ['민수', '지우', '서준', '하은', '도윤', '수아', '시우', '지민', '예준', '서연', '유진', '현우', '다은', '주원', '채원'];
  const NAMES_B = ['하준', '지아', '건우', '소율', '우진', '채린', '은우', '지유', '시윤', '아린', '태윤', '예린', '승우', '나윤', '준서'];

  function pickTwoNames(rng) {
    const a = pick(rng, NAMES_A);
    let b = pick(rng, NAMES_B);
    while (b === a) b = pick(rng, NAMES_B);
    return [a, b];
  }

  const api = {
    CIRCLED,
    hashStr,
    createRng,
    randInt,
    pick,
    shuffle,
    pickDistinct,
    hasBatchim,
    josa,
    gcd,
    makeMC,
    makeNumMC,
    NAMES_A,
    NAMES_B,
    pickTwoNames
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (globalScope) globalScope.G3S2Common = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  const META = [{"id":"3-2_수학_1단원_기본1_Q01","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":1,"question_text":"134×2를 계산하려고 합니다. □ 안에 알맞은 수를 써넣으세요.\n백 모형 <OBJ>개, 십 모형 <OBJ>개, 일 모형 <OBJ>개\n⇨ 134×2 = <OBJ>","img_ids":["IMG_272"]},{"id":"3-2_수학_1단원_기본1_Q02","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":2,"question_text":"계산을 하세요.\n(1)\n4\n0\n2\n×\n2\n(2)\n3\n1\n3\n×\n3","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q03","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":3,"question_text":"두 수의 곱을 계산해 보세요. \t(       )\n<OBJ>     <OBJ>\n217\n4\n① 848\t② 858\t\t③ 868\n④ 878\t⑤ 888","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q04","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":4,"question_text":"탁구공이 한 상자에 125개씩 3상자 있습니다. 탁구공은 모두 몇 개인가요? \t(       )\n① 365개\t② 375개\t③ 385개\n④ 395개\t⑤ 405개","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q05","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":5,"question_text":"색칠한 부분에 들어갈 값은 어떤 식의 계산 결과인지 찾아 기호를 쓰세요.\n<OBJ>     <OBJ>\n㉠ 7×3\t㉡ 73×3\n㉢ 70×3\t㉣ 17×3\n(                        )","img_ids":["IMG_273"]},{"id":"3-2_수학_1단원_기본1_Q06","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":6,"question_text":"계산 결과의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n167 × 5\n214 × 4","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q07","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":7,"question_text":"이모가 진수에게 말레이시아 돈으로 5링깃을 주셨습니다. 1링깃이 294원일 때, 진수가 받은 돈은 얼마일까요? \t(       )\n① 1350원\t② 1390원\t③ 1425원\n④ 1470원\t⑤ 1525원","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q08","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":8,"question_text":"빈 곳에 알맞은 수를 써넣으세요.\n<OBJ>    <OBJ>\n<OBJ>      <OBJ>\n20\n80\n× 40","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q09","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":9,"question_text":"계산 결과가 같은 것끼리 선으로 이어 보세요.\n●\n●\n15×60\n18×50\n●\n●\n15×40\n12×50","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q10","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"(몇)×(몇십몇)","domain":"계산","q_num":10,"question_text":"계산 결과가 8×12와 다른 하나를 찾아 기호를 쓰세요.\n㉠ 4×24\t\t㉡ 9×16\n㉢ 6×16\t\t㉣ 3×32\n(                        )","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q11","unit":"1단원","unit_name":"1. 곱셈","difficulty":7,"eval_topic":"(몇)×(몇십몇)","domain":"문제해결","q_num":11,"question_text":"병국이는 종이학을 하루에 45마리씩 일주일 동안 접었습니다. 접은 종이학은 모두 몇 마리인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n마리","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q12","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":12,"question_text":"계산을 하세요.\n2\n1\n×\n3\n7","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q13","unit":"1단원","unit_name":"1. 곱셈","difficulty":7,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"문제해결","q_num":13,"question_text":"□ 안에 들어갈 수 있는 숫자 중에서 가장 큰 숫자는 얼마인가요?\n<OBJ>8 × 12 < 500\n(                        )","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q14","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"추론","q_num":14,"question_text":"□ 안에 알맞은 숫자를 써넣으세요.\n3\n1\n×\n6\n2\n4\n1\n8\n0\n1\n8\n4","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q15","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":15,"question_text":"빈 곳에 알맞은 수를 써넣으세요.","img_ids":["IMG_274"]},{"id":"3-2_수학_1단원_기본1_Q16","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":16,"question_text":"재상이는 선물 한 개를 포장하는 데 끈을 65 cm씩 사용합니다. 선물 47개를 포장하려면 끈은 몇 cm가 필요할까요? \t(       )\n① 2055 cm\t② 2415 cm\t③ 2655 cm\n④ 3015 cm\t⑤ 3055 cm","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q17","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":17,"question_text":"지혜는 한 자루에 750원인 사인펜 4자루와 한 자루에 400원인 색연필 6자루를 사려고 합니다. 지혜가 내야 하는 돈은 얼마인가요?\t(       )\n① 5000원\t② 5200원\t③ 5400원\n④ 5600원\t⑤ 5800원","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q18","unit":"1단원","unit_name":"1. 곱셈","difficulty":8,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":18,"question_text":"한 망에 20개씩 들어 있는 양파 32망과 1묶음에 8개씩 들어 있는 오이 75묶음이 있습니다. 양파와 오이 중 어느 것이 몇 개 더 많은지 구해 보세요.\n<OBJ> 가 <OBJ> 개 더 많습니다.","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q19","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":19,"question_text":"은민이네 학교 학생들이 현장 체험 학습을 가기 위해 한 대에 38명씩 14대의 버스에 나누어 탔습니다. 버스에 탄 학생은 모두 몇 명인가요?\n(       )\n① 532명\t② 536명\t③ 542명\n④ 546명\t⑤ 552명","img_ids":[]},{"id":"3-2_수학_1단원_기본1_Q20","unit":"1단원","unit_name":"1. 곱셈","difficulty":8,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":20,"question_text":"어떤 수에 26을 곱해야 하는데 잘못하여 더했더니 51이 되었습니다. 바르게 계산하면 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q01","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":1,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n2\n3\n1\n×\n3\n3\n…\n1×3\n…\n30×3\n6\n0\n0\n…\n200×3","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q02","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":2,"question_text":"계산 결과가 700보다 작은 식을 찾아 기호를 쓰세요.\n㉠ 411×2    ㉡ 203×2    ㉢ 111×8\n(                        )","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q03","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n300×3 = <OBJ>\n329×3\n20×3 = <OBJ>\n9×3 = <OBJ>","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q04","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":4,"question_text":"계산을 하세요.\n(1) 417×2\n(2) 128×3","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q05","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":5,"question_text":"덧셈식을 곱셈식으로 나타내고 답을 구하세요.\n512 + 512 + 512 + 512\n<곱셈식>\n<답>","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q06","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":6,"question_text":"㉠에 알맞은 숫자는 얼마인가요? \t(       )\n4\n㉠\n2\n×\n7\n3\n2\n3\n4\n① 2\t② 3\t\t③ 4\n④ 5\t⑤ 6","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q07","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":7,"question_text":"1년을 365일이라고 할 때 3년은 며칠인가요?\n(       )\n① 915일\t② 985일\t③ 1000일\n④ 1095일\t⑤ 1105일","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q08","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":8,"question_text":"계산 결과를 찾아 선으로 이어 보세요.\n●\n72×40\n●\n2680\n●\n48×60\n●\n2880\n●\n36×80","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q09","unit":"1단원","unit_name":"1. 곱셈","difficulty":7,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"문제해결","q_num":9,"question_text":"한 판에 30개씩 들어있는 달걀이 50판 있습니다. 달걀은 모두 몇 개인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n개","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q10","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"(몇)×(몇십몇)","domain":"계산","q_num":10,"question_text":"계산 결과의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n3 × 65\n5 × 38","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q11","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"(몇)×(몇십몇)","domain":"추론","q_num":11,"question_text":"학생들이 한 줄에 7명씩 26줄로 서 있습니다. 줄을 서 있는 학생은 모두 몇 명인가요?\n(       )\n① 142명\t② 152명\t③ 162명\n④ 172명\t⑤ 182명","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q12","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"이해","q_num":12,"question_text":"그림을 보고 곱셈식을 만들어 계산해 보세요.\n<OBJ> × <OBJ> = <OBJ>","img_ids":["IMG_275"]},{"id":"3-2_수학_1단원_기본2_Q13","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":13,"question_text":"곱이 가장 작은 식을 찾아보세요. \t(       )\n① 21×19\t② 13×71\t③ 32×15\n④ 8×93\t⑤ 22×62","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q14","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":14,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n43×65 = 43×60 + 43×5\n= <OBJ> + <OBJ>\n= <OBJ>","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q15","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":15,"question_text":"빈 곳에 알맞은 수를 써넣으세요.\n(1) <OBJ>\n26\n×74\n(2) <OBJ>\n83\n×14","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q16","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"추론","q_num":16,"question_text":"사탕이 한 상자에 25개씩 들어 있다면, 25상자에 들어 있는 사탕은 모두 몇 개인가요?\n(       )\n① 575개\t② 605개\t③ 625개\n④ 650개\t⑤ 675개","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q17","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":17,"question_text":"다음 물놀이장은 모든 변의 길이가 같은 모양입니다. 이 물놀이장의 다섯 변의 길이의 합은 몇 cm인가요? \t(       )\n① 4250 cm\t② 4280 cm\t③ 4300 cm\n④ 4350 cm\t⑤ 4380 cm","img_ids":["IMG_276"]},{"id":"3-2_수학_1단원_기본2_Q18","unit":"1단원","unit_name":"1. 곱셈","difficulty":9,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":18,"question_text":"어느 통신사의 문자 사용 요금은 다음과 같습니다. 재근이네 할머니께서 일반 문자를 62건, 그림 문자를 8건 사용하셨다면, 문자 요금은 얼마인가요? \t(       )\n내역\n건당 요금\n일반 문자\n20원\n그림 문자\n35원\n① 1280원\t② 1400원\t③ 1520원\n④ 1640원\t⑤ 1760원","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q19","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":19,"question_text":"민하는 하루에 윗몸 일으키기를 15번씩 합니다. 민하가 9월 한 달 동안 윗몸 일으키기를 모두 몇 번 했을까요? \t(       )\n① 405번\t② 420번\t③ 435번\n④ 450번\t⑤ 465번","img_ids":[]},{"id":"3-2_수학_1단원_기본2_Q20","unit":"1단원","unit_name":"1. 곱셈","difficulty":8,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":20,"question_text":"한 장의 길이가 30 cm인 색 테이프 12장을 4 cm씩 겹쳐서 이어 붙이려고 합니다. 이어 붙인 전체 길이는 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q01","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":1,"question_text":"그림을 보고 □ 안에 알맞은 수를 써넣으세요.\n142 × <OBJ> = <OBJ>","img_ids":["IMG_277"]},{"id":"3-2_수학_1단원_기본3_Q02","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":2,"question_text":"덧셈식을 곱셈식으로 나타내고 계산해 보세요.\n302 + 302 + 302\n<OBJ> × <OBJ> = <OBJ>","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q03","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":3,"question_text":"<OBJ>와 같이 계산해 보세요.\n보기\n<OBJ>      <OBJ>\n보기\n3\n2\n8\n×\n2\n1\n6\n4\n0\n6\n0\n0\n6\n5\n6\n1\n2\n4\n×\n4","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q04","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":4,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n876\n219×4\n●\n●\n915\n315×3\n●\n●\n945","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q05","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":5,"question_text":"계산 결과가 가장 큰 식을 찾아 기호를 쓰세요.\n㉠ 281×3    ㉡ 121×6    ㉢ 152×4\n(                        )","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q06","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":6,"question_text":"소연이와 중기가 계산한 결과의 합은 얼마인가요? \t(       )\n소연             중기\n① 4548\t② 4558\t③ 4568\n④ 4578\t⑤ 4588","img_ids":["IMG_278"]},{"id":"3-2_수학_1단원_기본3_Q07","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":7,"question_text":"한 변의 길이가 331 cm인 정사각형 모양의 돗자리가 있습니다. 이 돗자리의 네 변의 길이의 합은 몇 cm인가요? \t(       )\n① 1224 cm\t② 1314 cm\t③ 1324 cm\n④ 1334 cm\t⑤ 1364 cm","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q08","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":8,"question_text":"□ 안에 들어갈 수가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n㉠ 40 × 40 = <OBJ>\n㉡ 80 × 20 = <OBJ>\n㉢ 40 × 30 = <OBJ>\n(                        )","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q09","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":9,"question_text":"계산 결과가 2000보다 큰 식을 찾아보세요.\n(       )\n① 48×40\t② 56×40\t③ 37×50\n④ 17×80\t⑤ 29×60","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q10","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"(몇)×(몇십몇)","domain":"계산","q_num":10,"question_text":"계산을 하세요.\n(1)\n4\n×\n6\n6\n(2)\n8\n×\n3\n5","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q11","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"(몇)×(몇십몇)","domain":"추론","q_num":11,"question_text":"윤지는 운동장을 하루에 7바퀴씩 매일 달렸습니다. 8월 한 달 동안 윤지는 운동장을 몇 바퀴 달린 셈인가요?\n(                        )바퀴","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q12","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":12,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n16×41 = 16× <OBJ>+ 16×1\n= <OBJ> + <OBJ>\n= <OBJ>","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q13","unit":"1단원","unit_name":"1. 곱셈","difficulty":7,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"문제해결","q_num":13,"question_text":"한 봉지에 14개씩 들어 있는 호두가 42봉지 있습니다. 호두는 모두 몇 개인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n개","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q14","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"이해","q_num":14,"question_text":"㉡에 알맞은 곱셈식을 찾아보세요. \t(       )\n2\n3\n×\n4\n6\n1\n3\n8\n… ㉠\n9\n2\n0\n… ㉡\n1\n0\n5\n8\n① 23×6\t② 23×4\t③ 46×3\n④ 46×2\t⑤ 23×40","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q15","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":15,"question_text":"계산 결과의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n72×61\n624×7","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q16","unit":"1단원","unit_name":"1. 곱셈","difficulty":8,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"문제해결","q_num":16,"question_text":"<OBJ>, <OBJ>, <OBJ>, <OBJ> 4장의 숫자 카드 중 2장을 골라 만든 가장 큰 두 자리 수와 가장 작은 두 자리 수의 곱은 얼마인가요?\n(                        )","img_ids":["IMG_110","IMG_279","IMG_280","IMG_111"]},{"id":"3-2_수학_1단원_기본3_Q17","unit":"1단원","unit_name":"1. 곱셈","difficulty":8,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":17,"question_text":"준호는 350원짜리 우표 8장과 80원짜리 봉투 8장을 사고 4000원을 냈습니다. 준호가 받을 거스름돈은 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n원","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q18","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":18,"question_text":"태경이는 집에서 275 km 떨어진 할머니 댁에 다녀왔습니다. 집에서 할머니 댁까지 갔다가 온 거리는 모두 몇 km인가요? \t(       )\n① 520 km\t② 530 km\t③ 540 km\n④ 550 km\t⑤ 560 km","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q19","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":19,"question_text":"강당에 학생들이 한 줄에 15명씩 앉아 있습니다. 3학년 학생들은 1번째 줄에서 23번째 줄까지 앉아 있다면, 강당에 앉아 있는 3학년 학생은 모두 몇 명인가요? \t(       )\n① 330명\t② 345명\t③ 360명\n④ 375명\t⑤ 390명","img_ids":[]},{"id":"3-2_수학_1단원_기본3_Q20","unit":"1단원","unit_name":"1. 곱셈","difficulty":9,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":20,"question_text":"한 사람당 색종이가 6장씩 필요합니다. 세 반이 모두 사용하기 위해 필요한 색종이는 몇 장인가요? \t(       )\n반\n1\n2\n3\n학생 수(명)\n27\n25\n26\n① 456장\t② 462장\t③ 468장\n④ 474장\t⑤ 480장","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q01","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":1,"question_text":"계산 결과가 969인 식을 찾아보세요. \t(       )\n① 323×2\t② 332×2\t③ 323×3\n④ 332×3\t⑤ 233×3","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q02","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":2,"question_text":"계산 결과의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n340 × 2\n223 × 3","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q03","unit":"1단원","unit_name":"1. 곱셈","difficulty":1,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":3,"question_text":"계산을 하세요.\n(1)\n1\n1\n6\n×\n5\n(2)\n3\n2\n9\n×\n3","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q04","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":4,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n1\n2\n×\n4\n4\n9\n2","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q05","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"계산","q_num":5,"question_text":"계산 결과가 가장 큰 식을 찾아 ○표 하세요.\n5\n4\n1\n×\n8\n7\n3\n1\n×\n6\n9\n1\n8\n×\n4\n(       )\n(       )\n(       )","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q06","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"추론","q_num":6,"question_text":"길이가 149 cm인 리본 4개를 이어 붙여 그림과 같은 사각형을 만들었습니다. 이 사각형의 네 변의 길이의 합은 몇 cm인가요?  (       )\n① 584 cm\t② 588 cm\t③ 592 cm\n④ 596 cm\t⑤ 600 cm","img_ids":["IMG_281"]},{"id":"3-2_수학_1단원_기본4_Q07","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"문제해결","q_num":7,"question_text":"<OBJ>, <OBJ>, <OBJ>, <OBJ> 4장의 숫자 카드를 모두 사용하여 곱이 가장 작은 (세 자리 수)×(한 자리 수)의 곱셈식을 만들고 계산을 하세요.\n<식> (                        )\n<답> (                        )","img_ids":["IMG_112","IMG_282","IMG_279","IMG_113"]},{"id":"3-2_수학_1단원_기본4_Q08","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"이해","q_num":8,"question_text":"24×50을 계산하려고 합니다. □ 안에 알맞은 수를 써넣으세요.\n․ 24×5 = <OBJ>\n→ 24×5×10 = <OBJ>\n․ 24×10 = <OBJ>\n→ 24×10×5 = <OBJ>","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q09","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":9,"question_text":"계산 결과가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n㉠ 80×60\t㉡ 12×40\n㉢ 24×20\t㉣ 48×10\n(                        )","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q10","unit":"1단원","unit_name":"1. 곱셈","difficulty":4,"eval_topic":"(몇)×(몇십몇)","domain":"계산","q_num":10,"question_text":"빈 곳에 알맞은 수를 써넣으세요.\n<OBJ>    <OBJ>\n<OBJ>     <OBJ>\n3\n8\n×73","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q11","unit":"1단원","unit_name":"1. 곱셈","difficulty":7,"eval_topic":"(몇)×(몇십몇)","domain":"문제해결","q_num":11,"question_text":"색종이가 한 사람당 8장씩 필요할 때, 26명에게 나누어주기 위한 색종이는 몇 장이 필요한지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n장","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q12","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"이해","q_num":12,"question_text":"계산이 잘못된 부분을 찾아 바르게 계산해 보세요.\n3\n7\n×\n2\n6\n2\n2\n2\n6\n4\n0\n8\n6\n2\n⇨\n3\n7\n×\n2\n6","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q13","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"추론","q_num":13,"question_text":"주어진 수 중에서 가장 큰 수와 가장 작은 수의 곱은 얼마인가요? \t(       )\n15     43     50     18     76\n① 1094\t② 1140\t③ 1186\n④ 1285\t⑤ 1368","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q14","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"이해","q_num":14,"question_text":"□ 안의 두 수의 곱이 실제로 나타내는 값은 얼마인가요? \t(       )\n3\n6\n×\n5\n2\n① 3\t② 30\t\t③ 300\n④ 330\t⑤ 3000","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q15","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":15,"question_text":"정환이는 매일 45분씩 수영을 했습니다. 8월과 9월 두 달 동안 정환이가 수영을 한 시간은 몇 분인가요? \t(       )\n① 2610분\t② 2655분\t③ 2700분\n④ 2745분\t⑤ 2790분","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q16","unit":"1단원","unit_name":"1. 곱셈","difficulty":7,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"문제해결","q_num":16,"question_text":"□ 안에 들어갈 수 있는 세 자리 수는 모두 몇 개인가요?\n227 × 4 < <OBJ> < 24 × 38\n(                        )개","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q17","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":17,"question_text":"한 개에 630원인 컵라면 8개의 값은 얼마인가요? \t(       )\n① 5000원\t② 5040원\t③ 5080원\n④ 5120원\t⑤ 5160원","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q18","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"추론","q_num":18,"question_text":"책꽂이 한 칸에 책이 56권씩 꽂혀 있다면, 책꽂이 29칸에 꽂혀 있는 책은 모두 몇 권인가요?\n(       )\n① 1400권\t② 1456권\t③ 1512권\n④ 1568권\t⑤ 1624권","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q19","unit":"1단원","unit_name":"1. 곱셈","difficulty":8,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"문제해결","q_num":19,"question_text":"어떤 수에 14를 곱해야 하는데 잘못하여 41을 더했더니 115가 되었습니다. 바르게 계산하면 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_1단원_기본4_Q20","unit":"1단원","unit_name":"1. 곱셈","difficulty":9,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":20,"question_text":"그림과 같이 길이가 25 cm인 색 테이프 12장을 4 cm씩 겹쳐서 이어 붙였습니다. 이어 붙인 색 테이프 12장의 전체 길이는 몇 cm인가요?\n(       )\n① 248 cm\t② 252 cm\t③ 256 cm\n④ 260 cm\t⑤ 264 cm","img_ids":["IMG_283"]},{"id":"3-2_수학_1단원_기본5_Q01","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 없는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":1,"question_text":"그림을 보고 곱셈을 계산하세요.\n132×2= <OBJ>","img_ids":["IMG_284"]},{"id":"3-2_수학_1단원_기본5_Q02","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 한 번 있는 (세 자리 수)×(한 자리 수)","domain":"이해","q_num":2,"question_text":"□ 안에 알맞은 식을 써넣으세요.\n1\n2\n7\n×\n3\n2\n1\n…\n6\n0\n…\n20×3\n3\n0\n0\n…\n3\n8\n1","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q03","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"올림이 두 번 있는 (세 자리 수)×(한 자리 수)","domain":"문제해결","q_num":3,"question_text":"4장의 숫자 카드 중 3장을 골라 만들 수 있는 가장 큰 세 자리 수와 나머지 숫자 카드의 수의 곱을 구해 보세요.\n<OBJ>  <OBJ>  <OBJ>  <OBJ>\n(                        )","img_ids":["IMG_110","IMG_282","IMG_112","IMG_113"]},{"id":"3-2_수학_1단원_기본5_Q04","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":4,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n40×70\n2400\n●\n●\n50×60\n3000\n●\n●\n30×80\n2800","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q05","unit":"1단원","unit_name":"1. 곱셈","difficulty":2,"eval_topic":"(몇십)×(몇십), (몇십몇)×(몇십)","domain":"계산","q_num":5,"question_text":"계산을 하세요.\n(1) 28×70\n(2) 46×30","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q06","unit":"1단원","unit_name":"1. 곱셈","difficulty":9,"eval_topic":"(몇)×(몇십몇)","domain":"문제해결","q_num":6,"question_text":"현지는 일주일동안 매일 책을 읽으려고 합니다. 하루에 35쪽씩 읽는다면 일주일동안 읽는 책의 양은 몇 쪽이 될지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n쪽","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q07","unit":"1단원","unit_name":"1. 곱셈","difficulty":3,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"이해","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n13×15\n=13×10+13× <OBJ>\n= <OBJ>+<OBJ>\n= <OBJ>","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q08","unit":"1단원","unit_name":"1. 곱셈","difficulty":5,"eval_topic":"올림이 한 번 있는 (몇십몇)×(몇십몇)","domain":"계산","q_num":8,"question_text":"계산 결과의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ> <OBJ> <OBJ>\n17 × 14\n12 × 18","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q09","unit":"1단원","unit_name":"1. 곱셈","difficulty":9,"eval_topic":"올림이 여러 번 있는 (몇십몇)×(몇십몇)","domain":"문제해결","q_num":9,"question_text":"다음 중 가장 큰 수와 가장 작은 수의 곱은 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n28     16     42     21     35\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_1단원_기본5_Q10","unit":"1단원","unit_name":"1. 곱셈","difficulty":6,"eval_topic":"곱셈 활용하기","domain":"문제해결","q_num":10,"question_text":"승현이는 문구점에서 270원짜리 연필 4자루와 450원짜리 지우개 3개를 샀습니다. 승현이가 내야 할 돈은 모두 얼마인가요?\n(                        )원","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q01","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"이해","q_num":1,"question_text":"수 모형을 보고 □ 안에 알맞은 수를 써넣으세요.\n30÷3 = <OBJ>","img_ids":["IMG_285"]},{"id":"3-2_수학_2단원_기본1_Q02","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"계산","q_num":2,"question_text":"몫이 가장 큰 식을 찾아 기호를 쓰세요.\n㉠ 70÷7      ㉡ 60÷3      ㉢ 80÷2\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q03","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":3,"question_text":"빈 곳에 알맞게 써넣으세요.\n÷\n70\n5\n90\n6","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q04","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":4,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n90 ÷ 2\n45\n●\n●\n60 ÷ 5\n12","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q05","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"이해","q_num":5,"question_text":"나눗셈식을 세로로 나타내려고 합니다. 빈 곳에 알맞은 수를 각각 구해 보세요.\n39÷3=13\n⇨\n㉠\n㉡\n)\n㉢\n㉠ (       ) ㉡ (       ) ㉢ (       )","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q06","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"추론","q_num":6,"question_text":"세진이는 자동차로 3초에 63 m를 이동하였습니다. 세진이가 1초 동안 이동한 거리는 몇 m인가요? \t(       )\n① 18 m\t② 21 m\t③ 24 m\n④ 27 m\t⑤ 30 m","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q07","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"계산","q_num":7,"question_text":"몫의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n5\n)\n95\n6\n)\n96","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q08","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"계산","q_num":8,"question_text":"몫이 15보다 큰 식은 모두 몇 개인가요?\n(       )\n48÷3       30÷2       78÷6\n80÷8       56÷8       69÷3\n① 2개\t② 3개\t\t③ 4개\n④ 5개\t⑤ 6개","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q09","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":9,"question_text":"계산이 잘못된 곳을 찾아 바르게 계산하세요.\n6\n5\n) 3\n6\n3\n0\n6\n⇨\n5\n) 3\n6","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q10","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":10,"question_text":"나누어떨어지는 식을 찾아 ○표 하세요.\n45÷4\n81÷3\n69÷6\n(       )\n(       )\n(       )","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q11","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"추론","q_num":11,"question_text":"98÷5를 바르게 설명한 사람의 이름을 쓰세요.\n․ 선우: 몫이 20보다 커.\n․ 시현: 나누어떨어지는 나눗셈이야.\n․ 예나: 나머지가 3이야.\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q12","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":12,"question_text":"나눗셈의 몫과 나머지의 합은 얼마인가요?\n(       )\n67÷4\n① 16\t② 17\t\t③ 18\n④ 19\t⑤ 20","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q13","unit":"2단원","unit_name":"2. 나눗셈","difficulty":8,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"문제해결","q_num":13,"question_text":"<OBJ>, <OBJ>, <OBJ> 3장의 숫자 카드를 한 번씩만 사용하여 (가장 큰 두 자리 수)÷(남은 한 자리 수)를 만들었습니다. 계산 결과를 찾아보세요.\n(       )\n① 4…3\t② 7…3\t\t③ 6…5\n④ 19…1\t⑤ 28…1","img_ids":["IMG_114","IMG_282","IMG_112"]},{"id":"3-2_수학_2단원_기본1_Q14","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":14,"question_text":"빈 곳에 알맞은 수는 얼마인가요? \t(       )\n112\n×4\n① 26\t② 27\t\t③ 28\n④ 29\t⑤ 30","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q15","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":15,"question_text":"몫이 가장 큰 식부터 괄호 안에 차례로 1, 2, 3을 써넣으세요.\n168÷3\n240÷4\n399÷7\n(       )\n(       )\n(       )","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q16","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":16,"question_text":"나머지가 더 큰 식의 기호를 쓰세요.\n㉠ 267÷5\t㉡ 501÷4\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q17","unit":"2단원","unit_name":"2. 나눗셈","difficulty":8,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":17,"question_text":"야구장에서 응원 막대 475개를 한 사람에게 2개씩 나누어 주려고 합니다. 몇 명에게 나누어 줄 수 있고 몇 개가 남는지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q18","unit":"2단원","unit_name":"2. 나눗셈","difficulty":9,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":18,"question_text":"사탕을 8명에게 똑같이 나누어 주려고 합니다. 현재 사탕을 126개 가지고 있다면, 남김 없이 모두 나누어 주기 위해 적어도 몇 개가 더 필요한가요? \t(       )\n① 2개\t② 3개\t\t③ 4개\n④ 5개\t⑤ 6개","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q19","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"계산이 맞는지 확인하기","domain":"이해","q_num":19,"question_text":"나눗셈식을 보고 계산 결과가 맞는지 확인해 보세요.\n1\n8\n3\n) 5\n5\n3\n0\n2\n5\n2\n4\n1\n<확인>\n3× <OBJ> = <OBJ>\n⇨ <OBJ> + 1 = <OBJ>","img_ids":[]},{"id":"3-2_수학_2단원_기본1_Q20","unit":"2단원","unit_name":"2. 나눗셈","difficulty":9,"eval_topic":"계산이 맞는지 확인하기","domain":"문제해결","q_num":20,"question_text":"리본을 9 cm씩 잘랐더니 6조각이 되고 6 cm가 남았습니다. 처음 리본의 길이는 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q01","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"이해","q_num":1,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n8 ÷ 2 = <OBJ> ⇨ 80 ÷ 2 = <OBJ>\n배\n10배","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q02","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"계산","q_num":2,"question_text":"몫의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n70÷7\n40÷2","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q03","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":3,"question_text":"몫이 30보다 큰 식을 찾아보세요. \t(       )\n① 80÷4\t② 60÷3\t③ 90÷5\n④ 60÷5\t⑤ 70÷2","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q04","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"추론","q_num":4,"question_text":"네 변의 길이의 합이 60 cm인 정사각형의 한 변의 길이는 몇 cm인가요? \t(       )\n① 12 cm\t② 13 cm\t③ 14 cm\n④ 15 cm\t⑤ 16 cm","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q05","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"계산","q_num":5,"question_text":"빈 곳에 알맞은 수를 써넣으세요.\n(1) <OBJ>\n93\n÷3\n(2) <OBJ>\n88\n÷4","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q06","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"계산","q_num":6,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n39÷3\n11\n●\n●\n77÷7\n12\n●\n●\n48÷4\n13","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q07","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"추론","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n3\n) 4\n8\n0","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q08","unit":"2단원","unit_name":"2. 나눗셈","difficulty":8,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"문제해결","q_num":8,"question_text":"몫이 가장 작은 식을 찾아 기호를 쓰려고 합니다. 풀이 과정을 쓰고 답을 구하세요.\n㉠ 96÷8     ㉡ 52÷4     ㉢ 30÷2\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q09","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"이해","q_num":9,"question_text":"나눗셈을 보고 몫과 나머지를 각각 구해 보세요.\n8\n4\n) 3\n5\n3\n2\n3\n<OBJ> (       )\n몫\n<OBJ> (       )\n나머지","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q10","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":10,"question_text":"몫이 가장 작은 것을 찾아 기호를 쓰세요.\n㉠ <OBJ>   ㉡ <OBJ>   ㉢ <OBJ>\n3\n)\n34\n8\n)\n82\n5\n)\n59\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q11","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"이해","q_num":11,"question_text":"다음 나눗셈에서 나올 수 없는 나머지는 얼마인가요? \t(       )\n<OBJ> ÷ 5\n① 1\t② 2\t\t③ 3\n④ 4\t⑤ 5","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q12","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":12,"question_text":"계산이 잘못된 곳을 찾아 바르게 계산하세요.\n1\n4\n5\n) 7\n8\n5\n2\n8\n2\n0\n8\n⇨\n5\n) 7\n8","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q13","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":13,"question_text":"주어진 수 중에서 7로 나누었을 때 나머지가 3인 수를 찾아보세요.\n83\t85\t87\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q14","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":14,"question_text":"계산을 하세요.\n(1) 600÷3\n(2) 775÷5","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q15","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"추론","q_num":15,"question_text":"148개의 귤을 4상자에 똑같이 나누어 담으려고 합니다. 한 상자에 몇 개씩 담아야 할까요?\n(       )\n① 36개\t② 37개\t\t③ 38개\n④ 39개\t⑤ 40개","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q16","unit":"2단원","unit_name":"2. 나눗셈","difficulty":7,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"추론","q_num":16,"question_text":"나눗셈식에 대한 바른 설명을 찾아 기호를 쓰세요.\n205÷3\n㉠ 몫이 80보다 큽니다.\n㉡ 나누어 떨어집니다.\n㉢ 나머지는 3보다 작습니다.\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q17","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"추론","q_num":17,"question_text":"세윤이는 대추를 131개 땄습니다. 이 대추를 4명이 똑같이 나누어 가지면 몇 개씩 가질 수 있고 남은 대추는 몇 개일까요? \t(       )\n① 31개, 3개\t② 31개, 7개\t③ 32개, 3개\n④ 32개, 7개\t⑤ 33개, 3개","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q18","unit":"2단원","unit_name":"2. 나눗셈","difficulty":9,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":18,"question_text":"<OBJ>, <OBJ>, <OBJ>, <OBJ> 4장의 숫자 카드를 한 번씩만 사용하여 몫이 가장 작은 (세 자리 수)÷(한 자리 수)의 나눗셈식을 만들려고 합니다. 몫과 나머지는 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":["IMG_114","IMG_112","IMG_282","IMG_280"]},{"id":"3-2_수학_2단원_기본2_Q19","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"계산이 맞는지 확인하기","domain":"계산","q_num":19,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n150 ÷ 4 = <OBJ> … <OBJ>\n4 × <OBJ> = 148 → 148 + <OBJ> = 150","img_ids":[]},{"id":"3-2_수학_2단원_기본2_Q20","unit":"2단원","unit_name":"2. 나눗셈","difficulty":7,"eval_topic":"계산이 맞는지 확인하기","domain":"계산","q_num":20,"question_text":"□ 안에 알맞은 수는 얼마인가요? \t(       )\n<OBJ> ÷ 6 = 31 … 1\n① 187\t② 188\t\t③ 189\n④ 190\t⑤ 191","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q01","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"이해","q_num":1,"question_text":"수 모형을 보고 □ 안에 알맞은 수를 써넣으세요.\n4÷2 = <OBJ> → 40÷2 = <OBJ>","img_ids":["IMG_286"]},{"id":"3-2_수학_2단원_기본3_Q02","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"계산","q_num":2,"question_text":"90÷9와 몫이 다른 식을 찾아 기호를 쓰세요.\n㉠ 20÷2    ㉡ 70÷7    ㉢ 80÷4\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q03","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":3,"question_text":"몫이 가장 큰 식부터 차례로 기호를 쓰세요.\n㉠ 50÷2    ㉡ 90÷3    ㉢ 70÷2\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q04","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":4,"question_text":"몫의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n70÷5\n60÷4","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q05","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"계산","q_num":5,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n3\n) 6\n9\n6\n0","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q06","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"추론","q_num":6,"question_text":"자두 42개를 2개의 바구니에 똑같이 나누어 담으려고 합니다. 바구니 한 개에 자두를 몇 개씩 담으면 될까요? \t(       )\n① 20개\t② 21개\t\t③ 22개\n④ 23개\t⑤ 24개","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q07","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"계산","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) <OBJ>\n(2) <OBJ>","img_ids":["IMG_287","IMG_287"]},{"id":"3-2_수학_2단원_기본3_Q08","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"추론","q_num":8,"question_text":"낙지 한 마리는 다리가 8개입니다. 낙지 다리가 모두 96개일 때 낙지는 몇 마리일까요? \t(       )\n① 10마리\t② 11마리\t③ 12마리\n④ 13마리\t⑤ 14마리","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q09","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"이해","q_num":9,"question_text":"나눗셈식을 보고 □ 안에 알맞은 말을 써넣으세요.\n50÷6=8…2\n50을 6으로 나누면 <OBJ>은 8이고 2가 남습니다. 이때 2를 50÷6의 <OBJ>라고 합니다.","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q10","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":10,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n7\n) 6\n1\n←7× <OBJ>","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q11","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"이해","q_num":11,"question_text":"73÷2의 나눗셈을 할 때 가장 먼저 계산해야 하는 식에 ○표 하세요.\n7÷3\n3÷2\n70÷2\n(       )\n(       )\n(       )","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q12","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":12,"question_text":"계산이 틀린 사람은 누구인가요?\n철우: 55÷2=27…1\n진오: 86÷5=16…6\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q13","unit":"2단원","unit_name":"2. 나눗셈","difficulty":7,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"추론","q_num":13,"question_text":"7명의 학생에게 사탕을 똑같이 나누어 주려고 합니다. 지금 가지고 있는 사탕이 50개라면, 적어도 몇 개가 더 있어야 남지 않게 나누어 줄 수 있을까요? \t(       )\n① 1개\t② 3개\t\t③ 4개\n④ 5개\t⑤ 6개","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q14","unit":"2단원","unit_name":"2. 나눗셈","difficulty":8,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":14,"question_text":"가장 큰 수를 가장 작은 수로 나누어 몫을 구하려고 합니다. 풀이 과정을 쓰고 답을 구하세요.\n380     5     400     7\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q15","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":15,"question_text":"두 나눗셈의 몫의 합을 구해 보세요. \t(       )\n640÷4\t\t468÷6\n① 232\t② 234\t\t③ 236\n④ 238\t⑤ 240","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q16","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":16,"question_text":"나눗셈을 계산하여 몫과 나머지를 각각 구해 보세요.\n8\n) 3\n4\n5\n<OBJ> (       )\n몫\n<OBJ> (       )\n나머지","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q17","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":17,"question_text":"나머지가 가장 큰 식을 찾아 기호를 쓰세요.\n㉠ 265÷3\t\t㉡ 576÷6\n㉢ 739÷4\t\t㉣ 805÷6\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q18","unit":"2단원","unit_name":"2. 나눗셈","difficulty":8,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":18,"question_text":"꽃 한 송이를 만드는 데 색 테이프 9 cm가 필요합니다. 5 m의 색 테이프로는 몇 송이의 꽃을 만들 수 있고, 몇 cm가 남는지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q19","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"계산이 맞는지 확인하기","domain":"이해","q_num":19,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n84÷9\n7×7=49\n→ 49+5=54\n●\n●\n54÷7\n9×9=81\n→81+3=84","img_ids":[]},{"id":"3-2_수학_2단원_기본3_Q20","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"계산이 맞는지 확인하기","domain":"문제해결","q_num":20,"question_text":"어떤 수를 6으로 나누었더니 몫이 13이고 나머지가 5였습니다. 어떤 수는 얼마인가요?\n(       )\n① 80\t② 81\t\t③ 82\n④ 83\t⑤ 84","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q01","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"이해","q_num":1,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 5÷5 = <OBJ> ➡ 50÷5 = <OBJ>\n(2) 8÷2 = <OBJ> ➡ 80÷2 = <OBJ>","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q02","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":2,"question_text":"㉠에 들어갈 수는 얼마인가요?\t(      )\n㉠\n÷5\n60\n① 10\t② 11\t\t③ 12\n④ 13\t⑤ 14","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q03","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"추론","q_num":3,"question_text":"몫이 가장 작은 식을 찾아보세요. \t(       )\n① 40÷2\t② 80÷4\t③ 60÷2\n④ 90÷3\t⑤ 70÷7","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q04","unit":"2단원","unit_name":"2. 나눗셈","difficulty":1,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"계산","q_num":4,"question_text":"계산을 하세요.\n(1)\n4\n)\n8  4\n(2)\n6\n)\n7  2","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q05","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"계산","q_num":5,"question_text":"몫이 나머지와 다른 하나를 찾아보세요.\n(       )\n① 22÷2\t② 36÷3\t③ 55÷5\n④ 88÷8\t⑤ 99÷9","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q06","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"계산","q_num":6,"question_text":"몫이 20보다 큰 식을 찾아보세요. \t(       )\n① 48÷3\t② 96÷4\t③ 34÷2\n④ 65÷5\t⑤ 78÷6","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q07","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"문제해결","q_num":7,"question_text":"사탕 91개를 7명의 학생이 똑같이 나누어 먹으려고 합니다. 한 명이 몇 개씩 먹을 수 있을까요?\n(                        )개","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q08","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"계산","q_num":8,"question_text":"나누어떨어지는 식을 찾아 기호를 쓰세요.\n㉠ 34÷3\t\t㉡ 41÷5\n㉢ 88÷8\t\t㉣ 93÷9\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q09","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"이해","q_num":9,"question_text":"어떤 수를 7로 나누었을 때 나머지가 될 수 없는 수는 얼마인가요?\t(       )\n① 3\t② 4\t\t③ 5\n④ 6\t⑤ 7","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q10","unit":"2단원","unit_name":"2. 나눗셈","difficulty":7,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"문제해결","q_num":10,"question_text":"나머지가 가장 작은 식을 찾아 기호를 쓰려고 합니다. 풀이 과정을 쓰고, 답을 구하세요.\n㉠ 57÷4    ㉡ 88÷7    ㉢ 65÷3\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q11","unit":"2단원","unit_name":"2. 나눗셈","difficulty":7,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"추론","q_num":11,"question_text":"1부터 9까지의 수 중에서 □ 안에 들어갈 수 있는 수는 모두 몇 개인가요?\t(       )\n21÷5 < <OBJ> < 64÷8\n① 1개\t② 2개\t\t③ 3개\n④ 4개\t⑤ 5개","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q12","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":12,"question_text":"계산을 하세요.\n(1) 900÷3\n(2) 395÷5","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q13","unit":"2단원","unit_name":"2. 나눗셈","difficulty":4,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":13,"question_text":"큰 수를 작은 수로 나눈 몫을 □ 안에 써넣으세요.\n504\n8\n3","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q14","unit":"2단원","unit_name":"2. 나눗셈","difficulty":8,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":14,"question_text":"네 변의 길이의 합이 196 cm인 정사각형이 있습니다. 이 정사각형의 한 변의 길이는 몇 cm인지 풀이 과정을 쓰고, 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q15","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":15,"question_text":"남학생 129명과 여학생 127명이 줄을 서려고 합니다. 한 줄에 8명씩 선다면 모두 몇 줄이 될까요?\t(       )\n① 29줄\t② 30줄\t\t③ 31줄\n④ 32줄\t⑤ 33줄","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q16","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":16,"question_text":"□ 안에 몫을 써넣고, ◯ 안에 나머지를 써넣으세요.\n÷\n253\n5\n687\n8","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q17","unit":"2단원","unit_name":"2. 나눗셈","difficulty":7,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"추론","q_num":17,"question_text":"□ 안에 알맞은 수를 구하세요.\n<OBJ> 3\n6\n)\n3 2 <OBJ>\n3 0\n2 <OBJ>\n1 <OBJ>\n3","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q18","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":18,"question_text":"학생 6명에게 색종이를 남김없이 똑같이 나누어 주려고 합니다. 현재 색종이가 118장 있다면 적어도 몇 장 더 필요한가요?\t(       )\n① 1장 \t② 2장 \t\t③ 3장\n④ 4장\t⑤ 5장","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q19","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"계산이 맞는지 확인하기","domain":"이해","q_num":19,"question_text":"나눗셈의 계산 결과가 맞는지 확인하였습니다. 나눗셈식을 만들어 보세요.\n3×25=75 → 75+1=76\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본4_Q20","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"계산이 맞는지 확인하기","domain":"추론","q_num":20,"question_text":"□ 안에 알맞은 수는 얼마인가요?\t(       )\n<OBJ>÷9=63…5\n① 572\t② 573\t\t③ 574\n④ 575\t⑤ 576","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q01","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"내림이 없는 (몇십)÷(몇)","domain":"이해","q_num":1,"question_text":"그림을 보고 나눗셈을 계산해 보세요.\n90÷3 = <OBJ>","img_ids":["IMG_288"]},{"id":"3-2_수학_2단원_기본5_Q02","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 있는 (몇십)÷(몇)","domain":"계산","q_num":2,"question_text":"나눗셈의 몫을 찾아 선으로 이어 보세요.\n●\n●\n70÷5\n40\n●\n●\n80÷2\n15\n●\n●\n60÷4\n14","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q03","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 없는 (몇십몇)÷(몇)","domain":"문제해결","q_num":3,"question_text":"몫이 가장 큰 식을 찾아 기호를 쓰세요.\n㉠ 48÷4         ㉡ 63÷3\n㉢ 55÷5         ㉣ 26÷2\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q04","unit":"2단원","unit_name":"2. 나눗셈","difficulty":2,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"계산","q_num":4,"question_text":"계산을 하세요.\n(1) 68÷4\n(2) 91÷7","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q05","unit":"2단원","unit_name":"2. 나눗셈","difficulty":5,"eval_topic":"내림이 있는 (몇십몇)÷(몇)","domain":"이해","q_num":5,"question_text":"사과 64개를 4봉지에 똑같이 나누어 담으려고 합니다. 한 봉지에 몇 개씩 담으면 될지 식을 만들어 답을 구해 보세요.\n<식>\n<답>\n개","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q06","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"내림이 없고 나머지가 있는 (몇십몇)÷(몇)","domain":"추론","q_num":6,"question_text":"선아와 하준이 중 잘못 계산한 사람은 누구인가요?\n<OBJ> <OBJ>\n선아\n27÷8=4\n하준\n27÷8=3…3\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q07","unit":"2단원","unit_name":"2. 나눗셈","difficulty":9,"eval_topic":"내림이 있고 나머지가 있는 (몇십몇)÷(몇)","domain":"문제해결","q_num":7,"question_text":"나눗셈의 몫과 나머지의 합은 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n75÷4\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q08","unit":"2단원","unit_name":"2. 나눗셈","difficulty":3,"eval_topic":"나머지가 없는 (세 자리 수)÷(한 자리 수)","domain":"계산","q_num":8,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n5\n)\n6\n5\n0\n5\n0","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q09","unit":"2단원","unit_name":"2. 나눗셈","difficulty":9,"eval_topic":"나머지가 있는 (세 자리 수)÷(한 자리 수)","domain":"문제해결","q_num":9,"question_text":"나머지가 2인 식을 찾아 기호를 쓰세요.\n㉠ 427÷3         ㉡ 375÷4\n㉢ 446÷6         ㉣ 615÷5\n(                        )","img_ids":[]},{"id":"3-2_수학_2단원_기본5_Q10","unit":"2단원","unit_name":"2. 나눗셈","difficulty":6,"eval_topic":"계산이 맞는지 확인하기","domain":"이해","q_num":10,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n58÷7 = <OBJ> … <OBJ>\n<OBJ> 7× <OBJ> = <OBJ> → <OBJ> + <OBJ> = 58\n확인","img_ids":[]},{"id":"3-2_수학_3단원_기본1_Q01","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":1,"question_text":"원의 중심은 어느 것인가요? \t(       )\n① 점 ㄱ\t② 점 ㄴ\t③ 점 ㄷ\n④ 점 ㄹ\t⑤ 점 ㅁ","img_ids":["IMG_289"]},{"id":"3-2_수학_3단원_기본1_Q02","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":2,"question_text":"원을 똑같이 둘로 나누는 선분을 찾아보세요.\n(       )\n① 선분 ㄱㄹ\t② 선분 ㄱㄴ\t③ 선분 ㅇㄷ\n④ 선분 ㄴㄹ\t⑤ 선분 ㄷㄹ","img_ids":["IMG_290"]},{"id":"3-2_수학_3단원_기본1_Q03","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"추론","q_num":3,"question_text":"원의 중심과 원 위의 한 점을 잇는 선분을 2개 그어 보세요.","img_ids":["IMG_291"]},{"id":"3-2_수학_3단원_기본1_Q04","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":4,"question_text":"원의 반지름과 지름은 각각 몇 cm인가요?\n반지름 (                     ) cm\n지름 (                     ) cm","img_ids":["IMG_292"]},{"id":"3-2_수학_3단원_기본1_Q05","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":5,"question_text":"점 ㅇ이 원의 중심일 때, 선분의 길이가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n㉠ 선분 ㄱㅇ\t㉡ 선분 ㄴㅇ\n㉢ 선분 ㄷㅇ\t㉣ 선분 ㄱㄷ\n(                        )","img_ids":["IMG_293"]},{"id":"3-2_수학_3단원_기본1_Q06","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":6,"question_text":"선분 ㄴㅇ은 몇 cm인가요? \t(       )\n① 4 cm\t② 5 cm\t③ 6 cm\n④ 7 cm\t⑤ 8 cm","img_ids":["IMG_294"]},{"id":"3-2_수학_3단원_기본1_Q07","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":7,"question_text":"원의 지름을 구하여 □ 안에 알맞게 써넣으세요.\n(1) 반지름 8 cm ⇨ 지름 <OBJ> cm\n(2) 반지름 13 cm ⇨ 지름 <OBJ> cm","img_ids":[]},{"id":"3-2_수학_3단원_기본1_Q08","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":8,"question_text":"한 원의 지름은 몇 cm인가요?\n(                        ) cm","img_ids":["IMG_295"]},{"id":"3-2_수학_3단원_기본1_Q09","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":9,"question_text":"점 ㄱ, 점 ㄴ이 각각 원의 중심일 때, 선분 ㄱㄴ의 길이는 몇 cm인가요? \t(       )\n① 2 cm\t② 4 cm\t③ 5 cm\n④ 7 cm\t⑤ 10 cm","img_ids":["IMG_296"]},{"id":"3-2_수학_3단원_기본1_Q10","unit":"3단원","unit_name":"3. 원","difficulty":8,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":10,"question_text":"큰 원의 지름이 20 cm일 때 작은 원의 반지름은 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":["IMG_297"]},{"id":"3-2_수학_3단원_기본1_Q11","unit":"3단원","unit_name":"3. 원","difficulty":9,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":11,"question_text":"재욱이는 반지름이 6 cm인 원을 그렸고 문영이는 반지름이 7 cm인 원을 그렸습니다. 두 사람 중 누가 그린 원의 지름이 몇 cm 더 길까요?\n(       )\n① 재욱, 1 cm\t\t② 재욱, 2 cm\n③ 재욱, 3 cm\t\t④ 문영, 1 cm\n⑤ 문영, 2 cm","img_ids":[]},{"id":"3-2_수학_3단원_기본1_Q12","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":12,"question_text":"크기가 같은 세 원에서 선분 ㄱㄷ의 길이는 몇 cm인가요? \t(       )\n① 15 cm\t② 20 cm\t③ 25 cm\n④ 30 cm\t⑤ 35 cm","img_ids":["IMG_298"]},{"id":"3-2_수학_3단원_기본1_Q13","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"이해","q_num":13,"question_text":"반지름이 4 cm인 원을 그리기 위해 컴퍼스를 바르게 벌린 쪽에 ○표 하세요.\n(       )\n(       )","img_ids":["IMG_299","IMG_300"]},{"id":"3-2_수학_3단원_기본1_Q14","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"문제해결","q_num":14,"question_text":"컴퍼스를 이용하여 원을 그릴 때 컴퍼스의 침과 연필심 사이의 거리는 몇 cm가 되어야 하는지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":["IMG_301"]},{"id":"3-2_수학_3단원_기본1_Q16","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"이해","q_num":16,"question_text":"그림과 같은 모양을 그릴 때 컴퍼스의 침을 꽂아야 할 곳은 몇 군데인가요? \t(       )\n① 1군데\t② 2군데\t③ 3군데\n④ 4군데\t⑤ 5군데","img_ids":["IMG_302"]},{"id":"3-2_수학_3단원_기본1_Q18","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":18,"question_text":"원의 중심을 옮겨가며 반지름이 같은 원을 그린 모양에 ○표 하세요.\n(       )\n(       )\n(       )\n※ 규칙에 따라 원을 그린 것입니다. 물음에 답하세요. [19~20]","img_ids":["IMG_303","IMG_304","IMG_305","IMG_306"]},{"id":"3-2_수학_3단원_기본1_Q19","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"이해","q_num":19,"question_text":"□ 안에 알맞은 수를 써넣어 규칙을 완성하세요.\n원의 중심이 오른쪽으로 모눈 <OBJ>칸씩 옮겨가고 원의 반지름은 변하지 않습니다.","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q01","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":1,"question_text":"□ 안에 알맞은 말을 써넣으세요.","img_ids":["IMG_307"]},{"id":"3-2_수학_3단원_기본2_Q02","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":2,"question_text":"한 원에는 중심이 몇 개 있나요? \t(       )\n① 1개\t② 2개\t\t③ 3개\n④ 4개\t⑤ 5개","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q03","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":3,"question_text":"원의 반지름을 바르게 나타낸 것에 ○표 하세요.\n(       )\n(       )\n(       )","img_ids":["IMG_308","IMG_309","IMG_310"]},{"id":"3-2_수학_3단원_기본2_Q04","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":4,"question_text":"□ 안에 들어갈 수의 합은 얼마인가요?\n(       )\n① 10\t② 11\t\t③ 12\n④ 13\t⑤ 14","img_ids":["IMG_311"]},{"id":"3-2_수학_3단원_기본2_Q05","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":5,"question_text":"□ 안에 알맞은 말을 써넣으세요.\n원의 <OBJ>은 원을 똑같이 둘로 나눕니다.","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q06","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":6,"question_text":"원에 대한 설명으로 잘못된 것을 찾아 기호를 쓰세요.\n㉠ 한 원에서 지름은 2개입니다.\n㉡ 한 원에서 반지름은 길이가 모두 같습니다.\n㉢ 한 원에서 지름은 길이가 모두 같습니다.\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q07","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":7,"question_text":"크기가 같은 세 원을 다음과 같이 겹쳐서 그렸습니다. 한 원의 반지름이 3 cm일 때 선분 ㄱㄴ의 길이는 몇 cm인가요? \t(       )\n① 6 cm\t② 9 cm\t③ 10 cm\n④ 12 cm\t⑤ 14 cm","img_ids":["IMG_312"]},{"id":"3-2_수학_3단원_기본2_Q08","unit":"3단원","unit_name":"3. 원","difficulty":7,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":8,"question_text":"큰 원의 지름이 36 cm일 때, 작은 원 한 개의 반지름은 몇 cm인가요? \t(       )\n① 6 cm\t② 7 cm\t③ 8 cm\n④ 9 cm\t⑤ 10 cm","img_ids":["IMG_313"]},{"id":"3-2_수학_3단원_기본2_Q09","unit":"3단원","unit_name":"3. 원","difficulty":7,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":9,"question_text":"정사각형의 네 변의 길이의 합은 몇 cm일지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":["IMG_314"]},{"id":"3-2_수학_3단원_기본2_Q10","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":10,"question_text":"점 ㄱ, ㄴ, ㄷ은 각각 원의 중심이고, 큰 원의 지름은 작은 원의 지름의 2배입니다. 작은 원의 지름이 6 cm일 때 선분 ㄱㄴ과 선분 ㄴㄷ의 길이의 합은 몇 cm인가요? \t(       )\n① 14 cm\t② 16 cm\t③ 18 cm\n④ 20 cm\t⑤ 22 cm","img_ids":["IMG_315"]},{"id":"3-2_수학_3단원_기본2_Q11","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":11,"question_text":"크기가 가장 큰 원부터 차례로 기호를 쓰세요.\n㉠ 지름이 16 cm인 원\n㉡ 반지름이 14 cm인 원\n㉢ 지름이 12 cm인 원\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q12","unit":"3단원","unit_name":"3. 원","difficulty":9,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":12,"question_text":"점 ㄱ은 원의 중심입니다. 삼각형 ㄱㄴㄷ의 세 변의 길이의 합은 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":["IMG_316"]},{"id":"3-2_수학_3단원_기본2_Q13","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"이해","q_num":13,"question_text":"컴퍼스를 이용하여 원을 그리는 순서를 보고 □ 안에 알맞은 말을 써넣으세요.\n① 원의 <OBJ>이 되는 점 ㅇ을 정합니다.\n② 컴퍼스를 원의 <OBJ>만큼 벌립니다.\n③ 컴퍼스의 침을 점 ㅇ에 꽂고 원을 그립니다.","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q14","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"이해","q_num":14,"question_text":"컴퍼스를 이용하여 원을 그릴 때, 컴퍼스의 침과 연필심 사이를 몇 cm만큼 벌려야 할까요?\n(       )\n① 3 cm\t② 6 cm\t③ 9 cm\n④ 12 cm\t⑤ 15 cm","img_ids":["IMG_317"]},{"id":"3-2_수학_3단원_기본2_Q15","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"이해","q_num":15,"question_text":"그림과 같은 모양을 그릴 때 컴퍼스의 침이 꽂혔던 곳이 아닌 곳을 찾아 기호를 쓰세요.\n(                        )\n※ 그림을 보고 물음에 답하세요. [16~17]\n㉠\n㉡\n㉢","img_ids":["IMG_318","IMG_319","IMG_320","IMG_303"]},{"id":"3-2_수학_3단원_기본2_Q16","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":16,"question_text":"원의 중심이 오른쪽으로 옮겨 가고 크기는 변하지 않는 모양을 찾아 기호를 쓰세요.\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본2_Q17","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":17,"question_text":"원의 중심이 오른쪽으로 옮겨가고 크기도 변하는 모양을 찾아 기호를 쓰세요.\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q01","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":1,"question_text":"그림과 같이 누름못과 띠 종이를 이용해 그릴 수 있는 도형의 이름을 쓰세요.\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q02","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":2,"question_text":"누름못이 꽂혔던 점을 무엇이라고 하는지 찾아 기호를 쓰세요.\n㉠ 원의 중심\t\t㉡ 원의 반지름\n㉢ 원의 지름\t\t㉣ 원의 둘레\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q03","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":3,"question_text":"선분 ㄴㄹ이 원의 지름일 때, 선분 ㄱㄷ의 길이는 몇 cm인가요? \t(       )\n① 2 cm\t② 4 cm\t③ 6 cm\n④ 8 cm\t⑤ 10 cm","img_ids":["IMG_321"]},{"id":"3-2_수학_3단원_기본3_Q04","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":4,"question_text":"원의 반지름은 몇 cm인가요? \t(       )\n① 5 cm\t② 7 cm\t③ 10 cm\n④ 12 cm\t⑤ 15 cm","img_ids":["IMG_322"]},{"id":"3-2_수학_3단원_기본3_Q05","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":5,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n※ 그림을 보고 물음에 답하세요. [6~7]","img_ids":["IMG_323","IMG_324"]},{"id":"3-2_수학_3단원_기본3_Q06","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":6,"question_text":"점 ㅇ이 원의 중심일 때, 길이가 가장 긴 선분은 어느 것인가요? \t(       )\n① 선분 ㄱㄴ\t\t② 선분 ㄷㄹ\n③ 선분 ㅁㅂ\t\t④ 선분 ㅅㅈ\n⑤ 선분 ㅇㅂ","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q07","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":7,"question_text":"원의 지름을 찾아보세요.\n선분 (                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q08","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":8,"question_text":"점 ㄱ, 점 ㄴ은 각각 원의 중심입니다. 선분 ㄱㄴ의 길이는 몇 cm인가요? \t(       )\n① 2 cm\t② 3 cm\t③ 4 cm\n④ 5 cm\t⑤ 6 cm","img_ids":["IMG_325"]},{"id":"3-2_수학_3단원_기본3_Q09","unit":"3단원","unit_name":"3. 원","difficulty":8,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":9,"question_text":"사각형의 네 변의 길이의 합은 몇 cm인가요?\n(       )\n① 20 cm\t② 21 cm\t③ 22 cm\n④ 23 cm\t⑤ 24 cm","img_ids":["IMG_326"]},{"id":"3-2_수학_3단원_기본3_Q10","unit":"3단원","unit_name":"3. 원","difficulty":8,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":10,"question_text":"민수는 반지름이 4 cm인 원을, 경희는 지름이 6 cm인 원을 그렸습니다. 누가 그린 원이 더 큰지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q11","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질 알아보기","domain":"추론","q_num":11,"question_text":"반지름이 5 cm인 원 3개의 중심을 이어 만든 삼각형의 세 변의 길이의 합은 몇 cm인가요?\n(       )\n① 15 cm\t② 20 cm\t③ 25 cm\n④ 30 cm\t⑤ 35 cm","img_ids":["IMG_327"]},{"id":"3-2_수학_3단원_기본3_Q12","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":12,"question_text":"원의 반지름은 몇 cm인가요?\n(                        ) cm\n※ 컴퍼스를 사용하여 지름이 4 cm인 원을 그리려고 합니다. 물음에 답하세요. [13~14]","img_ids":["IMG_328"]},{"id":"3-2_수학_3단원_기본3_Q13","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"이해","q_num":13,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n① 원의 중심이 되는 점 ㅇ 정하기\n② 컴퍼스를 원의 반지름인 <OBJ> cm만큼 벌리기\n③ 컴퍼스의 침을 점 ㅇ에 꽂고 원 그리기","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q15","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"문제해결","q_num":15,"question_text":"컴퍼스를 그림과 같이 벌려서 그린 원의 반지름은 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm\n※ 왼쪽 모양과 똑같이 그리려고 합니다. 물음에 답하세요. [16~17]\n⇨","img_ids":["IMG_329","IMG_330","IMG_331"]},{"id":"3-2_수학_3단원_기본3_Q16","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"이해","q_num":16,"question_text":"컴퍼스의 침을 꽂아야 하는 점을 쓰세요.\n점 (                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q19","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":19,"question_text":"규칙을 찾아 빈칸에 알맞은 수를 써넣으세요.\n원의 중심이 오른쪽으로 3칸, 5칸씩 옮겨지고, 원의 반지름이 <OBJ>칸씩 늘어납니다.","img_ids":[]},{"id":"3-2_수학_3단원_기본3_Q20","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":20,"question_text":"규칙에 따라 원을 1개 더 그리려고 한다면 원의 중심은 오른쪽으로 몇 칸을 움직여야 하나요? \t(       )\n① 3칸\t② 4칸\t\t③ 5칸\n④ 6칸\t⑤ 7칸","img_ids":[]},{"id":"3-2_수학_3단원_기본4_Q01","unit":"3단원","unit_name":"3. 원","difficulty":1,"eval_topic":"원의 중심, 반지름, 지름","domain":"이해","q_num":1,"question_text":"□ 안에 알맞은 말을 써넣으세요.","img_ids":["IMG_332"]},{"id":"3-2_수학_3단원_기본4_Q02","unit":"3단원","unit_name":"3. 원","difficulty":2,"eval_topic":"원의 중심, 반지름, 지름","domain":"이해","q_num":2,"question_text":"점 ㅇ이 원의 중심일 때 지름을 나타내는 선분을 모두 찾아보세요.\t(             )\n① 선분 ㄱㄴ\t\t② 선분 ㄴㅁ\n③ 선분 ㅇㄷ\t\t④ 선분 ㄹㅁ\n⑤ 선분 ㅂㅅ","img_ids":["IMG_333"]},{"id":"3-2_수학_3단원_기본4_Q03","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 중심, 반지름, 지름","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 수를 써넣으세요.\ncm\ncm","img_ids":["IMG_334"]},{"id":"3-2_수학_3단원_기본4_Q04","unit":"3단원","unit_name":"3. 원","difficulty":4,"eval_topic":"원의 중심, 반지름, 지름","domain":"이해","q_num":4,"question_text":"원의 지름은 몇 cm인가요?\t(       )\n① 3 cm\t② 6 cm\t③ 9 cm\n④ 12 cm\t⑤ 18 cm","img_ids":["IMG_335"]},{"id":"3-2_수학_3단원_기본4_Q05","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"원의 성질","domain":"이해","q_num":5,"question_text":"원의 지름과 반지름의 관계를 바르게 나타낸 것을 찾아보세요.\t(       )\n① (반지름)=(지름)×2\n② (지름)=(반지름)+2\n③ (지름)=(반지름)+(반지름)\n④ (지름)=(반지름)×(반지름)\n⑤ (반지름)=(지름)+(지름)","img_ids":[]},{"id":"3-2_수학_3단원_기본4_Q06","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 성질","domain":"추론","q_num":6,"question_text":"원의 지름은 몇 cm인가요?\n(1)\n(2)\n(          ) cm\n(          ) cm","img_ids":["IMG_336","IMG_337"]},{"id":"3-2_수학_3단원_기본4_Q07","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원의 성질","domain":"문제해결","q_num":7,"question_text":"지름이 20 cm인 원 모양의 접시가 있습니다. 이 접시의 반지름은 몇 cm인가요?\t(       )\n① 10 cm\t② 15 cm\t③ 25 cm\n④ 30 cm\t⑤ 40 cm","img_ids":[]},{"id":"3-2_수학_3단원_기본4_Q08","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원의 성질","domain":"문제해결","q_num":8,"question_text":"더 큰 원의 기호를 쓰려고 합니다. 풀이 과정을 쓰고, 답을 구하세요.\n㉠ 지름이 30 cm인 원\n㉡ 반지름이 17 cm인 원\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_3단원_기본4_Q09","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원의 성질","domain":"문제해결","q_num":9,"question_text":"점 ㄱ과 점 ㄴ은 각각 원의 중심입니다. 선분 ㄷㄹ의 길이는 몇 cm인가요?\t(       )\n① 16 cm\t② 23 cm\t③ 28 cm\n④ 32 cm\t⑤ 36 cm","img_ids":["IMG_338"]},{"id":"3-2_수학_3단원_기본4_Q10","unit":"3단원","unit_name":"3. 원","difficulty":8,"eval_topic":"원의 성질","domain":"문제해결","q_num":10,"question_text":"직사각형 안에 반지름이 3 cm인 원 4개를 겹치지 않게 나란히 그렸습니다. 이 직사각형의 가로는 몇 cm인가요?\t(       )\n① 12 cm\t② 15 cm\t③ 18 cm\n④ 21 cm\t⑤ 24 cm","img_ids":["IMG_339"]},{"id":"3-2_수학_3단원_기본4_Q11","unit":"3단원","unit_name":"3. 원","difficulty":7,"eval_topic":"원의 성질","domain":"문제해결","q_num":11,"question_text":"삼각형 ㄱㅇㄴ의 세 변의 길이의 합은 39 cm입니다. 변 ㅇㄱ의 길이는 몇 cm인지 풀이 과정을 쓰고, 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":["IMG_340"]},{"id":"3-2_수학_3단원_기본4_Q12","unit":"3단원","unit_name":"3. 원","difficulty":7,"eval_topic":"원의 성질","domain":"문제해결","q_num":12,"question_text":"그림과 같이 지름이 70 cm인 큰 원 안에 작은 원을 맞닿게 그렸습니다. 작은 원의 반지름은 몇 cm일까요?\n(                        ) cm","img_ids":["IMG_341"]},{"id":"3-2_수학_3단원_기본4_Q13","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"이해","q_num":13,"question_text":"다음 중 컴퍼스를 3 cm가 되도록 바르게 벌린 것을 찾아보세요. \t(       )\n①\n②\n③\n④\n⑤","img_ids":["IMG_342","IMG_343","IMG_344","IMG_345","IMG_346"]},{"id":"3-2_수학_3단원_기본4_Q14","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"추론","q_num":14,"question_text":"다음과 같은 원을 그리려면 컴퍼스를 몇 cm만큼 벌려야 할까요?\t(       )\n① 2 cm\t② 3 cm\t③ 6 cm\n④ 10 cm\t⑤ 12 cm","img_ids":["IMG_347"]},{"id":"3-2_수학_3단원_기본4_Q16","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":16,"question_text":"주어진 모양을 그리기 위하여 컴퍼스의 침을 꽂아야 할 곳은 모두 몇 군데인가요? \t(       )\n① 1군데\t② 2군데\t③ 3군데\n④ 4군데\t⑤ 5군데\n※ 주어진 모양을 보고 물음에 답하세요. [17~18]\n⇨","img_ids":["IMG_348","IMG_349","IMG_331"]},{"id":"3-2_수학_3단원_기본4_Q18","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":18,"question_text":"그린 방법을 설명한 것입니다. □ 안에 알맞은 수나 말을 써넣으세요.\n한 변이 모눈 <OBJ>칸인 정사각형을 그리고 정사각형의 각 변을 <OBJ>으로 하는 원의 일부분을 <OBJ>개 그립니다.","img_ids":[]},{"id":"3-2_수학_3단원_기본4_Q19","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원을 이용하여 여러 가지 모양 그리기","domain":"추론","q_num":19,"question_text":"원의 중심은 반지름의 길이만큼 옮겨 가고 반지름의 길이는 변하지 않게 그린 모양을 찾아 기호를 쓰세요.\n㉠\n㉡\n(                        )","img_ids":["IMG_350","IMG_351"]},{"id":"3-2_수학_3단원_기본5_Q01","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":1,"question_text":"그림을 보고 원의 중심을 찾아 기호를 쓰세요.\n㉠\n㉡\n㉢\n㉣\n㉤\n(                        )","img_ids":["IMG_352"]},{"id":"3-2_수학_3단원_기본5_Q02","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":2,"question_text":"원의 지름을 2개 그어 보세요.","img_ids":["IMG_353"]},{"id":"3-2_수학_3단원_기본5_Q03","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"추론","q_num":3,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n※ 그림을 보고 물음에 답하세요. (4~5)","img_ids":["IMG_354","IMG_355"]},{"id":"3-2_수학_3단원_기본5_Q04","unit":"3단원","unit_name":"3. 원","difficulty":5,"eval_topic":"원의 중심, 반지름, 지름 알아보기","domain":"이해","q_num":4,"question_text":"원의 반지름이 아닌 것을 찾아보세요. (       )\n① 선분 ㄱㅇ\t② 선분 ㄴㅇ\t③ 선분 ㄷㅇ\n④ 선분 ㄹㅁ\t⑤ 선분 ㅁㅇ","img_ids":[]},{"id":"3-2_수학_3단원_기본5_Q05","unit":"3단원","unit_name":"3. 원","difficulty":3,"eval_topic":"원의 성질 알아보기","domain":"이해","q_num":5,"question_text":"□ 안에 공통으로 들어갈 말을 찾아 써 보세요.\n길이가 가장 긴 선분은 선분 <OBJ>이므로 원의 지름은 선분 <OBJ>입니다.\n(                        )","img_ids":[]},{"id":"3-2_수학_3단원_기본5_Q06","unit":"3단원","unit_name":"3. 원","difficulty":9,"eval_topic":"원의 성질 알아보기","domain":"문제해결","q_num":6,"question_text":"그림을 보고 큰 원의 지름은 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":["IMG_356"]},{"id":"3-2_수학_3단원_기본5_Q07","unit":"3단원","unit_name":"3. 원","difficulty":6,"eval_topic":"컴퍼스를 이용하여 원 그리기","domain":"추론","q_num":7,"question_text":"컴퍼스를 이용하여 지름이 10 cm인 원을 그리려고 합니다. 컴퍼스는 몇 cm만큼 벌려야 할까요?\n(                        ) cm","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q01","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수로 나타내어 볼까요","domain":"이해","q_num":1,"question_text":"그림을 보고 □ 안에 알맞은 수를 써넣으세요.\n12를 4씩 묶으면 <OBJ> 묶음이 됩니다.\n8은 전체의 <OBJ>입니다.","img_ids":["IMG_357"]},{"id":"3-2_수학_4단원_기본1_Q02","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분수로 나타내어 볼까요","domain":"추론","q_num":2,"question_text":"빵 56개를 7개씩 담아 포장하였다면, 빵 35개는 전체의 몇 분의 몇인가요? \t(       )\n① [EQ:{1} over {7}]\t② [EQ:{1} over {8}]\t\t③ [EQ:{5} over {7}]\n④ [EQ:{5} over {8}]\t⑤ [EQ:{7} over {8}]","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q03","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 수는 얼마인가요? (     )[EQ:{3} over {7}]\n■ ■ ■ ■ ■ ■ ■ ■ ■ ■ ■ ■ ■ ■\n14의 <OBJ>은 <OBJ>입니다.\n① 2\t② 3\t\t③ 4\n④ 5\t⑤ 6","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q04","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":4,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 20의 [EQ:{2} over {4}]는 [EQ:{2} over {5}] 입니다.\n(2) 20의 <OBJ>는 <OBJ> 입니다.","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q05","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"추론","q_num":5,"question_text":"윤석이는 사탕 27개의 [EQ:{4} over {9}]만큼 먹었습니다. 윤석이가 먹은 사탕은 몇 개일까요? \t(       )\n① 4개\t② 6개\t\t③ 8개\n④ 10개\t⑤ 12개","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q06","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"이해","q_num":6,"question_text":"색칠한 칸은 몇 칸이 될지 □ 안에 알맞은 수를 써넣으세요.\n8의 [EQ:{3} over {4}]만큼 노란색, 8의 [EQ:{1} over {4}]만큼 파란색이면\n노란색은 <OBJ>칸, 파란색은 <OBJ>칸이 됩니다.","img_ids":["IMG_358"]},{"id":"3-2_수학_4단원_기본1_Q07","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"이해","q_num":7,"question_text":"□ 안에 알맞은 길이를 찾아보세요.\t(       )\n1 m의 [EQ:{1} over {2}]은 <OBJ>입니다.\n① 10 cm\t② 20 cm\t③ 30 cm\n④ 40 cm\t⑤ 50 cm","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q08","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"추론","q_num":8,"question_text":"설명에 알맞은 길이를 찾아보세요. \t(       )\n① 3 cm\t② 6 cm\t③ 9 cm\n④ 12 cm\t⑤ 15 cm","img_ids":["IMG_359"]},{"id":"3-2_수학_4단원_기본1_Q09","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":9,"question_text":"진분수를 모두 찾아 ○표 하세요.\n(     )\n(     )\n(     )\n(     )","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q10","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":10,"question_text":"가분수는 모두 몇 개인가요? \t(       )\n[EQ:{1} over {2}]   [EQ:{9} over {7}]   [EQ:{5} over {3}]   [EQ:{3} over {4}]   [EQ:{9} over {9}]   [EQ:{4} over {5}]\n① 2개\t② 3개\t\t③ 4개\n④ 5개\t⑤ 6개","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q11","unit":"4단원","unit_name":"4. 분수","difficulty":7,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"문제해결","q_num":11,"question_text":"주어진 3장의 숫자 카드 중에서 2장을 사용하여 만들 수 있는 가분수는 모두 몇 개인지 풀이 과정을 쓰고 답을 구하세요.\n<OBJ>  <OBJ>  <OBJ>\n<풀이 과정>\n<답>\n개","img_ids":["IMG_111","IMG_110","IMG_280"]},{"id":"3-2_수학_4단원_기본1_Q12","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"추론","q_num":12,"question_text":"분모와 분자의 합이 17인 진분수에 ○표 하세요.\n(       )\n(       )\n(       )","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q13","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":13,"question_text":"대분수를 읽어 보세요.\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q14","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":14,"question_text":"[EQ:4 {2} over {3}]를 가분수로 나타내려고 합니다. □ 안에 알맞은 수를 써넣으세요.\n[EQ:4 {2} over {3}]에서 4=[EQ:4 {2} over {3}]이므로 [EQ:{1} over {3}]는 [EQ:4 {2} over {3}]이\n3\n<OBJ>개인 수입니다. → <OBJ>=<OBJ>\n3","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q15","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"대분수를 알아볼까요","domain":"계산","q_num":15,"question_text":"크기가 같은 분수끼리 선으로 이어 보세요.\n●\n●\n●\n●\n●\n●","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q16","unit":"4단원","unit_name":"4. 분수","difficulty":8,"eval_topic":"대분수를 알아볼까요","domain":"문제해결","q_num":16,"question_text":"□ 안에 알맞은 수를 써넣어 가장 큰 대분수를 만든 후 가분수로 나타내었습니다. □+■는 얼마인가요? \t(       )\n[EQ:3`□over6] = [EQ:■over6]\n① 22\t② 24\t\t③ 26\n④ 28\t⑤ 30","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q17","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":17,"question_text":"두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n(1) [EQ:{7} over {5}] [EQ:{10} over {5}] [EQ:{12} over {7}]\n(2) [EQ:{7} over {7}] <OBJ> <OBJ>","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q18","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":18,"question_text":"두 수의 크기를 비교하여 알맞은 말에 ○표 하세요.\n[EQ:{43} over {7}]  [EQ:4 {5} over {7}]  [EQ:{43} over {7}]\n가분수를 대분수로 나타낸 후 분수의 크기를 비교하면 [EQ:4 {5} over {7}]이 <OBJ>보다 ( 큽니다 , 작습니다 ).","img_ids":[]},{"id":"3-2_수학_4단원_기본1_Q19","unit":"4단원","unit_name":"4. 분수","difficulty":9,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"문제해결","q_num":19,"question_text":"4장의 숫자 카드 중에서 한 장을 사용하여 분모가 5인 가장 큰 가분수를 만들고 대분수로 나타내세요.\n<OBJ>  <OBJ>  <OBJ>  <OBJ>\n<OBJ>=<OBJ>\n5\n5","img_ids":["IMG_112","IMG_282","IMG_114","IMG_111"]},{"id":"3-2_수학_4단원_기본1_Q20","unit":"4단원","unit_name":"4. 분수","difficulty":9,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"문제해결","q_num":20,"question_text":"양파 [EQ:5 {2} over {6}] kg과 오이 [EQ:{34} over {6}] kg이 있습니다. 양파와 오이 중에서 더 무거운 쪽은 어느 것인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q01","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"분수로 나타내어 볼까요","domain":"이해","q_num":1,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n부분 <OBJ>은 전체 <OBJ>를 3부분으로 똑같이 나눈 것 중의 <OBJ>이므로 전체의 <OBJ>입니다.","img_ids":["IMG_360","IMG_361"]},{"id":"3-2_수학_4단원_기본2_Q02","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분수로 나타내어 볼까요","domain":"추론","q_num":2,"question_text":"□ 안에 알맞은 분수는 얼마인가요?  (       )\n35를 7씩 묶으면 21은 35의 [EQ:{1} over {5}]입니다.\n① [EQ:{1} over {7}]\t② [EQ:{3} over {5}]\t\t③ [EQ:{3} over {7}]\n④ [EQ:{5} over {7}]\t⑤ <OBJ>","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q03","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":3,"question_text":"18의 [EQ:{2} over {9}]만큼 색칠하세요.","img_ids":["IMG_362"]},{"id":"3-2_수학_4단원_기본2_Q04","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"계산","q_num":4,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n15의 [EQ:4over5]\n8\n●\n●\n14의 [EQ:4over7]\n12","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q05","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"추론","q_num":5,"question_text":"유광이는 사탕 28개 중 [EQ:{2} over {7}]를 먹었습니다. 유광이가 먹고 남은 사탕은 몇 개인가요? \t(       )\n① 18개\t② 20개\t\t③ 22개\n④ 24개\t⑤ 26개","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q06","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"이해","q_num":6,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 12 cm의 [EQ:{1} over {3`}]은 [EQ:{4} over {6}] cm입니다.\n(2) 12 cm의 <OBJ>는 <OBJ> cm입니다.","img_ids":["IMG_363"]},{"id":"3-2_수학_4단원_기본2_Q07","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"추론","q_num":7,"question_text":"시은이는 길이가 72 cm인 리본의 [EQ:{7} over {8}]을 사용하여 상자를 포장하였습니다. 시은이가 사용한 리본의 길이는 몇 cm인가요? \t(       )\n① 35 cm\t② 42 cm\t③ 49 cm\n④ 56 cm\t⑤ 63 cm","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q08","unit":"4단원","unit_name":"4. 분수","difficulty":7,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"문제해결","q_num":8,"question_text":"지연이는 길이가 1 m인 리본의 [EQ:{1} over {2}]은 선물 포장을 하고, [EQ:{1} over {4}]은 리본 장식을 만들었습니다. 지연이가 사용한 리본의 길이는 모두 몇 cm인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\ncm","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q09","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":9,"question_text":"진분수가 되기 위해 □ 안에 들어갈 수 없는 수는 얼마인가요? \t(       )\n10\n① 1\t② 5\t\t③ 6\n④ 9\t⑤ 10","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q10","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":10,"question_text":"가분수는 모두 몇 개인가요? \t(       )\n[EQ:{1} over {7}]    [EQ:{2} over {3}]    [EQ:{3} over {5}]    [EQ:{4} over {4}]    [EQ:{5} over {6}]\n① 1개\t② 2개\t\t③ 3개\n④ 4개\t⑤ 5개","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q11","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"추론","q_num":11,"question_text":"㉠+㉡은 얼마인가요? \t(       )\n• 분모가 7인 진분수 중 가장 큰 수는 <OBJ>입니다.\n㉠\n7\n• 분모가 4인 가분수 중 가장 작은 수는 <OBJ>입니다.\n㉡\n4\n① 8\t② 9\t\t③ 10\n④ 11\t⑤ 12","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q12","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"문제해결","q_num":12,"question_text":"3장의 숫자 카드 중 2장을 사용하여 만들 수 있는 가분수를 모두 찾아보세요.\n<OBJ>  <OBJ>  <OBJ>\n(                        )","img_ids":["IMG_113","IMG_110","IMG_114"]},{"id":"3-2_수학_4단원_기본2_Q13","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":13,"question_text":"그림을 보고 대분수로 나타내어 보세요.\n(1)\n(2)","img_ids":["IMG_364","IMG_365"]},{"id":"3-2_수학_4단원_기본2_Q14","unit":"4단원","unit_name":"4. 분수","difficulty":8,"eval_topic":"대분수를 알아볼까요","domain":"문제해결","q_num":14,"question_text":"□ 안에 들어갈 수 있는 자연수 중에서 가장 작은 수는 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n[EQ:3 {2} over {6}] < <OBJ>\n6\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q15","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"대분수를 알아볼까요","domain":"추론","q_num":15,"question_text":"주어진 대분수를 가분수로 나타내었을 때 분자가 가장 작은 것을 찾아 기호를 쓰세요.\n㉠ [EQ:2 {3} over {4}]   ㉡ [EQ:1 {4} over {9}]   ㉢ [EQ:2 {2} over {5}]\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q16","unit":"4단원","unit_name":"4. 분수","difficulty":7,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":16,"question_text":"준희는 오전에 [EQ:{3} over {6}]시간, 오후에 1시간 동안 책을 읽었습니다. 준희가 책을 읽은 시간은 모두 몇 시간 몇 분인지 구해 보세요.\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q17","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":17,"question_text":"그림을 보고 분수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.","img_ids":["IMG_366","IMG_367"]},{"id":"3-2_수학_4단원_기본2_Q18","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"계산","q_num":18,"question_text":"대분수를 가분수로 나타낸 후 두 분수 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n[EQ:2 {3} over {8}] = [EQ:2 {3} over {8}] → [EQ:{20} over {8}] <OBJ> <OBJ>\n8","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q19","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"계산","q_num":19,"question_text":"가장 큰 분수부터 차례로 기호를 쓰세요.\n㉠ [EQ:1 {7} over {9}]   ㉡ [EQ:{15} over {9}]   ㉢ [EQ:2 {1} over {9}]\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본2_Q20","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"추론","q_num":20,"question_text":"그림을 보고 체육관과 공원 중 진우네 집에서 더 가까운 곳을 찾아보세요.\n(                        )","img_ids":["IMG_368"]},{"id":"3-2_수학_4단원_기본3_Q01","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"분수로 나타내어 볼까요","domain":"이해","q_num":1,"question_text":"색칠한 부분을 분수로 바르게 나타내어 보세요.\n(       )\n① [EQ:{1} over {6}]\t② [EQ:{2} over {6}]\t\t③ [EQ:{3} over {6}]\n④ [EQ:{4} over {6}]\t⑤ [EQ:{5} over {6}]","img_ids":["IMG_369"]},{"id":"3-2_수학_4단원_기본3_Q02","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수로 나타내어 볼까요","domain":"추론","q_num":2,"question_text":"혜지는 색연필 28자루를 4자루씩 나누고, 그중 8자루를 동생에게 주었습니다. 혜지가 동생에게 준 색연필은 28자루의 몇 분의 몇일까요?\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q03","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":3,"question_text":"그림을 보고 □ 안에 알맞은 수를 써넣으세요.\n(1) 8의 [EQ:{1} over {2}]은 [EQ:{3} over {4}]입니다.\n(2) 8의 <OBJ>은 <OBJ>입니다.","img_ids":["IMG_370"]},{"id":"3-2_수학_4단원_기본3_Q04","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"계산","q_num":4,"question_text":"두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n20의 [EQ:{3} over {5}]\n16의 [EQ:{6} over {8}]","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q05","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"추론","q_num":5,"question_text":"재준이는 색종이 72장의 [EQ:{5} over {8}]를 사용하여 종이학을 만들었습니다. 종이학을 만드는 데 사용한 색종이는 몇 장인가요? \t(       )\n① 35장\t② 40장\t\t③ 45장\n④ 50장\t⑤ 55장","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q06","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"추론","q_num":6,"question_text":"그림을 보고 ㉠과 ㉡의 합은 얼마인지 구해 보세요. \t(       )\n[EQ:{1} over {2}] m는 [EQ:{2} over {5}] cm이고, <OBJ> m는 <OBJ> cm입니다.\n㉠\n㉡\n① 50\t② 60\t\t③ 70\n④ 80\t⑤ 90","img_ids":["IMG_371"]},{"id":"3-2_수학_4단원_기본3_Q07","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"추론","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n60 cm의 [EQ:5over6]는 <OBJ> cm입니다.","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q08","unit":"4단원","unit_name":"4. 분수","difficulty":7,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"문제해결","q_num":8,"question_text":"길이가 21 m인 색 테이프의 [EQ:{5} over {7}]만큼을 사용하여 리본 장식을 만들었습니다. 리본 장식을 만들고 남은 색 테이프의 길이는 몇 m인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\nm","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q09","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":9,"question_text":"□ 안에 진분수는 ‘진’, 가분수는 ‘가’를 써 보세요.","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q10","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":10,"question_text":"그림을 보고 알맞은 가분수를 써넣으세요.\n→ [EQ:{1} over {6}]\n→ <OBJ>","img_ids":["IMG_372","IMG_372"]},{"id":"3-2_수학_4단원_기본3_Q11","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"추론","q_num":11,"question_text":"조건을 모두 만족하는 분수를 찾아 기호를 쓰세요.\n<조건>\n• 가분수입니다.\n• 분모와 분자의 합이 16입니다.\n㉠ [EQ:{6} over {10}]   ㉡ [EQ:{1} over {15}]   ㉢ [EQ:{8} over {8}]   ㉣ [EQ:7over9]\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q12","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"문제해결","q_num":12,"question_text":"4장의 숫자 카드 중에서 2장을 사용하여 만들 수 있는 진분수는 모두 몇 개인가요?  (       )\n<OBJ>  <OBJ>  <OBJ>  <OBJ>\n① 3개\t② 4개\t\t③ 5개\n④ 6개\t⑤ 7개","img_ids":["IMG_112","IMG_279","IMG_282","IMG_280"]},{"id":"3-2_수학_4단원_기본3_Q13","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":13,"question_text":"대분수를 말한 학생의 이름을 모두 써 보세요.\n세윤: [EQ:1 {3} over {4}]   진수: [EQ:15over2]\n윤아: [EQ:2 {1} over {5}]   태준: [EQ:{6} over {11}]\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q14","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":14,"question_text":"가분수 [EQ:{10} over {3}]을 대분수로 나타내려고 합니다. □ 안에 알맞은 수를 써넣으세요.\n[EQ:{10} over {3}]에서 [EQ:{10} over {3}]는 자연수 3으로 나타내고 나머지 <OBJ>은 진분수로 하여 대분수로 나타냅니다. → <OBJ> =<OBJ>\n3\n3\n3","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q15","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"대분수를 알아볼까요","domain":"계산","q_num":15,"question_text":"대분수를 가분수로 잘못 나타낸 것은 어느 것인가요? \t(       )\n① [EQ:2 {3} over {4}]=[EQ:{10} over {4}]\t② [EQ:1 {6} over {10}]=[EQ:{16} over {10}]\t③ [EQ:1 {1} over {9}]=[EQ:{10} over {9}]\n④ [EQ:3 {2} over {5}]=[EQ:{17} over {5}]\t⑤ [EQ:2 {1} over {7}]=[EQ:{15} over {7}]","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q16","unit":"4단원","unit_name":"4. 분수","difficulty":8,"eval_topic":"대분수를 알아볼까요","domain":"문제해결","q_num":16,"question_text":"창문의 세로는 길이가 [EQ:{1} over {4}] m인 리본으로 7번입니다. 창문의 세로는 몇 m인지 대분수로 나타내어 보세요.\n(                        ) m","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q17","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":17,"question_text":"가지고 있는 줄넘기의 길이가 더 긴 사람은 누구인가요?\n미애\n[EQ:{15} over {8}] m\n장훈\n[EQ:{13} over {8}] m\n(                        )","img_ids":["IMG_373","IMG_374"]},{"id":"3-2_수학_4단원_기본3_Q18","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":18,"question_text":"[EQ:{19} over {5}]와 [EQ:4 {1} over {5}] 중에서 어느 분수가 더 큰지 알아보세요.\n(1) [EQ:{19} over {5}]를 대분수로 나타내세요.\n(                        )\n(2) [EQ:{19} over {5}]와 [EQ:4 {1} over {5}] 중에서 더 큰 분수는 얼마인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q19","unit":"4단원","unit_name":"4. 분수","difficulty":8,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"문제해결","q_num":19,"question_text":"□ 안에 들어갈 수 있는 자연수는 모두 몇 개인지 풀이 과정을 쓰고 답을 구하세요.\n[EQ:17over13] ><OBJ>\n1\n13\n<풀이 과정>\n<답>\n개","img_ids":[]},{"id":"3-2_수학_4단원_기본3_Q20","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"추론","q_num":20,"question_text":"책가방의 무게를 재었더니 준호는 [EQ:3 {2} over {5}] kg, 희수는 [EQ:{16} over {5}] kg이었습니다. 두 사람 중 책가방이 더 무거운 사람은 누구인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q01","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"분수로 나타내어 볼까요","domain":"이해","q_num":1,"question_text":"색칠한 부분을 분수로 나타내세요.","img_ids":["IMG_375"]},{"id":"3-2_수학_4단원_기본4_Q02","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수로 나타내어 볼까요","domain":"이해","q_num":2,"question_text":"㉠+㉡은 얼마인가요? \t(       )\n32를 4씩 묶으면 8은 32의 <OBJ>이고, 28은 32의 <OBJ>입니다.\n㉠\n8\n㉡\n8\n① 6\t② 7\t\t③ 8\n④ 9\t⑤ 10","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q03","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 28의 [EQ:{1} over {7}]은 [EQ:{4} over {7}]입니다.\n(2) 28의 <OBJ>는 <OBJ>입니다.","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q04","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":4,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n14의 [EQ:{4} over {7}]\n8\n●\n●\n30의 [EQ:{2} over {6}]\n10","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q05","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"추론","q_num":5,"question_text":"태준이는 붙임 딱지 15장을 가지고 있었습니다. 그중 [EQ:{2} over {5}]를 동생에게 주었다면 남은 붙임 딱지는 몇 장인가요? \t(       )\n① 3장\t② 6장\t\t③ 9장\n④ 10장\t⑤ 13장","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q06","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"이해","q_num":6,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n36 cm의 [EQ:{2} over {6}]는 <OBJ> cm입니다.","img_ids":["IMG_376"]},{"id":"3-2_수학_4단원_기본4_Q07","unit":"4단원","unit_name":"4. 분수","difficulty":7,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"추론","q_num":7,"question_text":"보람이는 리본 60 cm의 [EQ:2over3]를 사용하였고 장미는 리본 60 cm의 [EQ:3over4]을 사용하였습니다. 사용한 리본의 길이가 더 긴 사람은 누구인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q08","unit":"4단원","unit_name":"4. 분수","difficulty":8,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"문제해결","q_num":8,"question_text":"유정이는 리본 4 m를 가지고 있었습니다. 그중 전체의 [EQ:{1} over {2}]은 선물을 포장하고, 전체의 [EQ:{1} over {4}]은 미술시간에 사용하였습니다. 사용하고 남은 리본은 몇 m인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\nm","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q09","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":9,"question_text":"수직선에서 주어진 분수의 위치로 알맞은 곳을 찾아 기호를 쓰세요.\n[EQ:9over5]  <OBJ>\n㉠\n㉡\n㉢\n㉣\n㉤\n(                        )","img_ids":["IMG_377"]},{"id":"3-2_수학_4단원_기본4_Q10","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":10,"question_text":"(  ) 안에 진분수는 ‘진’, 가분수는 ‘가’를 써넣으세요.\n(1)\n(2)\n(     )\n(     )","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q11","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"추론","q_num":11,"question_text":"다음 분수가 가분수일 때 □ 안에 들어갈 수 있는 수는 모두 몇 개인가요? \t(       )\n① 1개\t② 2개\t\t③ 3개\n④ 4개\t⑤ 5개","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q12","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"문제해결","q_num":12,"question_text":"조건을 모두 만족하는 진분수를 구해 보세요.\n․ 분자와 분모의 합이 10입니다.\n․ 분자와 분모의 차가 4입니다.\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q13","unit":"4단원","unit_name":"4. 분수","difficulty":1,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":13,"question_text":"그림을 보고, 대분수로 나타내어 보세요.","img_ids":["IMG_378"]},{"id":"3-2_수학_4단원_기본4_Q14","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":14,"question_text":"가분수를 대분수로 나타내려고 합니다. <보기>에서 알맞은 대분수를 찾아 기호를 쓰세요.\n<보기>\n㉠ [EQ:1 {5} over {8}] ㉡ [EQ:1 {7} over {8}] ㉢ [EQ:2 {1} over {8}] ㉣ [EQ:2 {3} over {8}]\n(1) [EQ:{15} over {8}] → (                        )\n(2) [EQ:{19} over {8}] → (                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q15","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"대분수를 알아볼까요","domain":"추론","q_num":15,"question_text":"세윤이는 지점토 [EQ:2 {3} over {5}] kg을 가지고 있습니다. 세윤이가 가지고 있는 지점토의 무게를 가분수로 나타내면 몇 kg인가요? \t(       )\n① [EQ:{13} over {5}] kg\t② [EQ:{16} over {5}] kg\t③ [EQ:{19} over {5}] kg\n④ [EQ:{21} over {5}] kg\t⑤ [EQ:{23} over {5}] kg","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q16","unit":"4단원","unit_name":"4. 분수","difficulty":7,"eval_topic":"대분수를 알아볼까요","domain":"문제해결","q_num":16,"question_text":"4장의 숫자 카드 중 3장을 사용하여 만들 수 있는 분수 중 분모가 5인 대분수는 모두 몇 개인가요? \t(       )\n<OBJ>  <OBJ>  <OBJ>  <OBJ>\n① 2개\t② 3개\t\t③ 4개\n④ 5개\t⑤ 6개","img_ids":["IMG_280","IMG_114","IMG_110","IMG_282"]},{"id":"3-2_수학_4단원_기본4_Q17","unit":"4단원","unit_name":"4. 분수","difficulty":2,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":17,"question_text":"그림을 보고 ○ 안에 >, =, <를 알맞게 써넣으세요.","img_ids":["IMG_379","IMG_380"]},{"id":"3-2_수학_4단원_기본4_Q18","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":18,"question_text":"두 수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n(1) [EQ:{11} over {9}] [EQ:{15} over {9}] [EQ:7`3over10]\n(2) [EQ:7 {7} over {10}] <OBJ> <OBJ>","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q19","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"추론","q_num":19,"question_text":"□ 안에 들어갈 수 있는 자연수 중 가장 큰 수는 얼마인가요?\n[EQ:{15} over {6}] ><OBJ>\n2\n6\n(                        )","img_ids":[]},{"id":"3-2_수학_4단원_기본4_Q20","unit":"4단원","unit_name":"4. 분수","difficulty":9,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"문제해결","q_num":20,"question_text":"분모가 11인 가분수 중에서 [EQ:3 {5} over {11}]보다 크고 [EQ:{47} over {11}]보다 작은 분수는 모두 몇 개인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n개","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q01","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"분수로 나타내어 볼까요","domain":"이해","q_num":1,"question_text":"색칠한 부분을 분수로 나타내어 보세요.\n<OBJ>     <OBJ>","img_ids":["IMG_381"]},{"id":"3-2_수학_4단원_기본5_Q02","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"이해","q_num":2,"question_text":"그림을 보고 사과 12개의 [EQ:1over4]은 몇 개인지 구해 보세요.\n(                        )개","img_ids":["IMG_382"]},{"id":"3-2_수학_4단원_기본5_Q03","unit":"4단원","unit_name":"4. 분수","difficulty":4,"eval_topic":"분수만큼은 얼마일까요(1)","domain":"계산","q_num":3,"question_text":"관계있는 것끼리 선으로 이어 보세요.\n●\n●\n24의 [EQ:2over3]\n9\n●\n●\n15의 [EQ:3over5]\n16\n●\n●\n36의 [EQ:1over6]\n6","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q04","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분수만큼은 얼마일까요(2)","domain":"문제해결","q_num":4,"question_text":"정우는 25 cm짜리 리본의 [EQ:2over5]를 사용하여 선물을 포장하였습니다. 정우가 선물을 포장하는 데 사용한 리본의 길이는 몇 cm인가요?\n(                        ) cm","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q05","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"이해","q_num":5,"question_text":"□ 안에 알맞은 분수를 써넣으세요.","img_ids":["IMG_383"]},{"id":"3-2_수학_4단원_기본5_Q06","unit":"4단원","unit_name":"4. 분수","difficulty":9,"eval_topic":"진분수와 가분수를 알아볼까요","domain":"문제해결","q_num":6,"question_text":"다음 중 가분수는 모두 몇 개인지 풀이 과정을 쓰고 답을 구하세요.\n[EQ:4over7]   [EQ:9over7]   [EQ:2over7]   [EQ:7over7]   [EQ:5over7]   [EQ:10over7]\n<풀이 과정>\n<답>\n개","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q07","unit":"4단원","unit_name":"4. 분수","difficulty":5,"eval_topic":"대분수를 알아볼까요","domain":"이해","q_num":7,"question_text":"□ 안에 진분수는 ‘진’, 가분수는 ‘가’, 대분수는 ‘대’라고 써넣으세요.","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q08","unit":"4단원","unit_name":"4. 분수","difficulty":9,"eval_topic":"대분수를 알아볼까요","domain":"문제해결","q_num":8,"question_text":"㉠+㉡은 얼마인지 풀이 과정을 쓰고 답을 구하세요.\n․ [EQ:2`3over8]을 가분수로 나타내면 [EQ:㉠over8]입니다.\n․ [EQ:12over7]를 대분수로 나타내면 [EQ:㉡`5over7]입니다.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q09","unit":"4단원","unit_name":"4. 분수","difficulty":3,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"이해","q_num":9,"question_text":"분수의 크기를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n(1) [EQ:8over5] [EQ:9over5] [EQ:1`3over4]\t(2) [EQ:7over4] <OBJ> <OBJ>","img_ids":[]},{"id":"3-2_수학_4단원_기본5_Q10","unit":"4단원","unit_name":"4. 분수","difficulty":6,"eval_topic":"분모가 같은 분수의 크기를 비교해 볼까요","domain":"문제해결","q_num":10,"question_text":"귤따기 체험에서 지아는 [EQ:1`4over9] kg을 땄고, 현우는 [EQ:10over9] kg을 땄습니다. 지아와 현우 중에서 귤을 더 많이 딴 사람은 누구인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q01","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":1,"question_text":"물병과 주전자에 물을 가득 채운 후, 그릇에 옮겨 담았습니다. 알맞은 말에 ○표 하세요.\n물의 높이를 비교하면 물병의 들이가 더\n( 많습니다 , 적습니다 ).","img_ids":["IMG_384"]},{"id":"3-2_수학_5단원_기본1_Q02","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":2,"question_text":"그림을 보고 □ 안에 알맞은 수나 말을 써넣으세요.\n우유병\n주스병\n<OBJ>이 <OBJ>보다 컵 <OBJ>개 만큼 물이 더 많이 들어갑니다.","img_ids":["IMG_385","IMG_386"]},{"id":"3-2_수학_5단원_기본1_Q03","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 3 L = <OBJ> mL\n(2) 2510 mL = <OBJ> L <OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q04","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":4,"question_text":"들이를 잘못 나타낸 것을 찾아보세요. \t(       )\n① 2500 mL = 2 L 500 mL\n② 3 L 70 mL = 3700 mL\n③ 7800 mL = 7 L 800 mL\n④ 1 L 340 mL = 1340 mL\n⑤ 9060 mL = 9 L 60 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q05","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"들이를 어림하고 재어 볼까요","domain":"이해","q_num":5,"question_text":"<OBJ>에서 알맞은 단위를 찾아 □ 안에 써넣으세요.\n보기\n보기\nL       mL\n(1) 종이컵의 들이는 약 170 <OBJ>입니다.\n(2) 어항의 들이는 약 10 <OBJ>입니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q06","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":6,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n5400 mL\n<OBJ> L <OBJ> mL\n+3800 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q07","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n8 L\n420 mL\n-\n<OBJ> L\n<OBJ> mL\n2 L\n250 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q08","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":8,"question_text":"들이를 비교하여 ○ 안에 >, =, <를 알맞게 써 넣으세요.\n5 L 800 mL\n- 2 L 300 mL\n3 L 150 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q09","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":9,"question_text":"(가) 욕조의 들이는 20600 mL이고, (나) 욕조의 들이는 25 L 100 mL입니다. (가) 욕조와 (나) 욕조의 들이의 합은 몇 L 몇 mL일까요? \t(       )\n① 40 L 700 mL\t② 45 L 100 mL\n③ 45 L 700 mL\t④ 46 L 100 mL\n⑤ 51 L 100 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q10","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":8,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":10,"question_text":"1 L 500 mL가 들어 있는 음료수 한 병이 있습니다. 수진이와 언니가 각각 400 mL씩 마셨다면, 마시고 남은 음료수는 몇 mL인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\nmL","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q11","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":11,"question_text":"더 무거운 것에 ○표 하세요.\n귤\n수박\n(       )\n(       )","img_ids":["IMG_387","IMG_388"]},{"id":"3-2_수학_5단원_기본1_Q12","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":12,"question_text":"그림을 보고 배는 복숭아보다 500원짜리 동전 몇 개만큼 더 무거운지 구하세요. \t(       )\n① 7개\t② 9개\t\t③ 11개\n④ 13개\t⑤ 15개","img_ids":["IMG_389"]},{"id":"3-2_수학_5단원_기본1_Q13","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":13,"question_text":"다음 중 무게를 나타내는 단위를 모두 찾아보세요. \t(            )\n① mL\t② g\t\t③ L\n④ t\t⑤ km","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q14","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":14,"question_text":"무게가 같은 것끼리 선으로 이어 보세요.\n●\n●\n5 kg 40 g\n5040 g\n●\n●\n5 kg 400 g\n5004 g\n●\n●\n5 kg 4 g\n5400 g","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q15","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게를 어림하고 재어 볼까요","domain":"이해","q_num":15,"question_text":"어림한 무게가 1 t보다 더 무거운 것을 찾아 기호를 쓰세요.\n㉠ 의자 20개\n㉡ 컴퓨터 10대\n㉢ 버스 1대\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q16","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":16,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n2 kg\n400 g\n+\n4 kg\n200 g\n<OBJ> kg\n<OBJ> g","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q17","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":17,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 7 kg 750 g - 3 kg 200 g\n= <OBJ> kg <OBJ> g\n(2) 5200g - 1900g\n= <OBJ> kg <OBJ> g","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q18","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":18,"question_text":"세진이가 주운 밤의 무게는 얼마인가요?\n(       )\n① 5 kg 200 g\t\t② 5 kg 300 g\n③ 5 kg 400 g\t\t④ 5 kg 500 g\n⑤ 5 kg 600 g","img_ids":["IMG_390"]},{"id":"3-2_수학_5단원_기본1_Q19","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":9,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":19,"question_text":"어머니께서 시루떡 2100 g과 송편 1 kg을 사 오셨습니다. 어머니께서 사 오신 떡은 모두 몇 kg 몇 g인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_5단원_기본1_Q20","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":20,"question_text":"정육점에 삼겹살이 75 kg 460 g 있었습니다. 그중에서 46 kg 820 g을 팔았을 때, 남은 삼겹살은 얼마인가요? \t(       )\n① 29 kg 880 g\t② 29 kg 680 g\n③ 29 kg 640 g\t④ 28 kg 680 g\n⑤ 28 kg 640 g","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q01","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":1,"question_text":"그릇에 물을 가득 채운 후 비커에 전부 옮겨 담았습니다. 그릇과 비커 중에서 들이가 더 적은 것은 어느 것인가요?\n(                        )","img_ids":["IMG_391"]},{"id":"3-2_수학_5단원_기본2_Q02","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":2,"question_text":"쌀통에 쌀을 가득 채우려면 각각 ㉠ 컵과 ㉡ 컵을 이용하여 표와 같이 부어야 합니다. 들이가 더 많은 쪽은 어느 컵인가요?\n<OBJ>  <OBJ>\n㉠ 컵\n㉡ 컵\n부은 횟수\n17번\n15번\n(                        ) 컵","img_ids":["IMG_392"]},{"id":"3-2_수학_5단원_기본2_Q03","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 단위나 말을 써넣으세요.\n1 L보다 200 mL 더 많은 들이를 l L 200 <OBJ> 라 쓰고, 1 <OBJ> 200 밀리리터라고 읽습니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q04","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":4,"question_text":"들이를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ>  <OBJ>  <OBJ>\n3 L 800 mL\n3090 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q05","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"들이를 어림하고 재어 볼까요","domain":"이해","q_num":5,"question_text":"어느 양동이의 실제 들이가 4 L 700 mL일 때, 실제 들이에 더 가깝게 어림한 사람은 누구인가요?\n민주\n진수\n약 4 L 800 mL\n약 4 L 500 mL\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q06","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":6,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n3 L\n500 mL\n-\n2 L\n250 mL\n<OBJ> L\n<OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q07","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 6 L 800 mL - 1 L 700 mL\n= <OBJ> L <OBJ> mL\n(2) 5600 mL - 2900 mL\n= <OBJ> L <OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q08","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":8,"question_text":"들이의 합은 몇 L 몇 mL인가요?\n6 L 750 mL      7 L 540 mL\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q09","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":8,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":9,"question_text":"재영이는 물을 어제는 1 L 310 mL, 오늘은 1140 mL 마셨습니다. 재영이가 어제와 오늘 마신 물은 모두 몇 L 몇 mL인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q10","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":8,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":10,"question_text":"오렌지 주스 2 L를 들이가 300 mL인 컵 4개에 가득 따랐습니다. 컵에 따르고 남은 오렌지 주스의 양은 얼마인가요? \t(       )\n① 500 mL\t\t② 800 mL\n③ 1 L 100 mL\t④ 1 L 400 mL\n⑤ 1 L 700 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q11","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":11,"question_text":"쌓기나무를 이용하여 무게를 재었더니 지우개는 쌓기나무 2개와 무게가 같고, 수학책은 쌓기나무 7개와 무게가 같았습니다. 지우개와 수학책 중 더 가벼운 것은 무엇인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q12","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":12,"question_text":"가위와 풀 중 한 개의 무게가 더 무거운 것은 무엇인가요?\n(                        )","img_ids":["IMG_393"]},{"id":"3-2_수학_5단원_기본2_Q13","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":13,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 8 t = <OBJ> kg\n(2) 5 kg 300 g = <OBJ> g","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q14","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 단위는 무엇일까요","domain":"추론","q_num":14,"question_text":"한 송이의 무게가 800 g인 포도 몇 송이를 저울에 올려놓았더니 다음과 같았습니다. 저울에 올려놓은 포도는 몇 송이인가요? \t(       )\n① 1송이\t② 2송이\t③ 3송이\n④ 4송이\t⑤ 5송이","img_ids":["IMG_394"]},{"id":"3-2_수학_5단원_기본2_Q15","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"무게를 어림하고 재어 볼까요","domain":"이해","q_num":15,"question_text":"<OBJ>에서 알맞은 말을 찾아 □ 안에 써넣으세요.\n보기\n보기\n책가방, 자동차, 종이컵\n(1) <OBJ>의 무게는 약 1 kg입니다.\n(2) <OBJ>의 무게는 약 1 t입니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q16","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":16,"question_text":"무게를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n5 kg 200 g\n+ 6 kg 400 g\n11 kg 500 g","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q17","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":17,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n<OBJ> kg\n300 g\n-\n7 kg\n<OBJ> g\n1 kg\n500 g","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q18","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":18,"question_text":"계산 결과가 가장 큰 식을 찾아 기호를 쓰세요.\n㉠ 4 kg 600 g - 2 kg 100 g\n㉡ 8 kg 50 g - 5 kg 400 g\n㉢ 1 kg 300 g + 1 kg 700 g\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q19","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":19,"question_text":"헌 종이를 은민이는 3 kg 470 g을 모았고, 재상이는 5 kg 570 g을 모았습니다. 두 사람이 모은 헌 종이는 모두 몇 kg 몇 g인가요?\n(       )\n① 8 kg 40 g\t\t② 8 kg 940 g\n③ 9 kg 40 g\t\t④ 9 kg 140 g\n⑤ 9 kg 400 g","img_ids":[]},{"id":"3-2_수학_5단원_기본2_Q20","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":9,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":20,"question_text":"명근이네 강아지의 무게는 7 kg 220 g이고, 준하네 강아지의 무게는 6600 g입니다. 누구네 강아지가 몇 g 더 무거운지 풀이과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q01","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":1,"question_text":"들이가 가장 많은 것을 찾아 기호를 쓰세요.\n㉠\n㉡\n㉢\n(                        )","img_ids":["IMG_395","IMG_396","IMG_397"]},{"id":"3-2_수학_5단원_기본3_Q02","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":2,"question_text":"㉠ 그릇과 ㉡ 그릇에 물을 가득 담아 종이컵에 옮겨 담았더니 다음과 같았습니다. ㉡ 그릇의 들이는 ㉠ 그릇의 들이의 몇 배인가요?\n㉠\n㉡\n(                        )배","img_ids":["IMG_398","IMG_399"]},{"id":"3-2_수학_5단원_기본3_Q03","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":3,"question_text":"다음 들이를 읽어 보세요.\n8 L 600 mL\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q04","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":4,"question_text":"들이가 같은 것끼리 선으로 이어 보세요.\n●\n●\n3 L 400 mL\n4030 mL\n●\n●\n4 L 30 mL\n3400 mL\n●\n●\n3 L 40 mL\n3040 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q05","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이를 어림하고 재어 볼까요","domain":"이해","q_num":5,"question_text":"<OBJ>에 있는 말을 알맞게 사용하여 문장을 완성하세요.\n보기\n보기\n물병     어항     수영장\n(1) <OBJ>의 들이는 약 5 L입니다.\n(2) <OBJ>의 들이는 약 500 mL입니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q06","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":6,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 4100 mL + 3500 mL\n= <OBJ> L <OBJ> mL\n(2) 5 L 200 mL + 2 L 300 mL\n= <OBJ> L <OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q07","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":7,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n12 L\n<OBJ> mL\n-\n<OBJ> L\n700 mL\n4 L\n550 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q08","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":8,"question_text":"들이의 합과 차를 구해 보세요.\n2 L 650 mL     4 L 590 mL\n합 (                        )\n차 (                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q09","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":9,"question_text":"자동차에 휘발유 40 L 250 mL가 들어 있었는데, 여행을 하면서 29 L 430 mL를 사용하였습니다. 남은 휘발유는 얼마인가요? \t(       )\n① 10 L 680 mL\t② 10 L 820 mL\n③ 11 L 220 mL\t④ 11 L 680 mL\n⑤ 11 L 820 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q10","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":8,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":10,"question_text":"준호는 1 L 200 mL짜리 주스 2병을 샀고 영미는 700 mL짜리 주스 3병을 샀습니다. 준호는 영미보다 주스를 몇 mL 더 샀는지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\nmL","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q11","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":11,"question_text":"무게가 가장 무거운 것의 이름을 쓰세요.\n(                        )","img_ids":["IMG_400"]},{"id":"3-2_수학_5단원_기본3_Q12","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":12,"question_text":"그림을 보고 □ 안에 알맞은 수는 얼마인가요?\n(       )\n귤 한 개는 달걀 한 개보다 바둑돌 <OBJ>개만큼 더 무겁습니다.\n① 2\t② 3\t\t③ 4\n④ 5\t⑤ 6","img_ids":["IMG_401"]},{"id":"3-2_수학_5단원_기본3_Q13","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":13,"question_text":"□ 안에 알맞게 써넣으세요.\n900 kg보다 100 kg 더 무거운 무게를 1 <OBJ>이라 하고 1 <OBJ>이라고 읽습니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q14","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":14,"question_text":"무게를 잘못 나타낸 것을 찾아 기호를 쓰세요.\n㉠ 5 t = 500 kg\n㉡ 3570 g = 3 kg 570 g\n㉢ 10680 g = 10 kg 680 g\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q15","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게를 어림하고 재어 볼까요","domain":"이해","q_num":15,"question_text":"무게를 재는데 g 단위를 사용하기에 적당하지 않은 것을 찾아보세요. \t(       )\n① 사과 1개\t\t② 연필 10자루\n③ 지우개 5개\t\t④ 색종이 20장\n⑤ 냉장고 1대","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q16","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":16,"question_text":"두 무게의 합을 구하여 빈칸에 써넣으세요.\n2 kg 800 g\n4 kg 800 g","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q17","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":17,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n3 kg 420 g\n<OBJ> kg <OBJ> g\n-1 kg 770 g","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q18","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":18,"question_text":"배 한 개의 무게가 다음과 같을 때, 배 3개의 무게는 얼마인가요? \t(       )\n① 700 g\t\t② 1 kg 400 g\n③ 1 kg 800 g\t\t④ 2 kg 100 g\n⑤ 2 kg 400 g","img_ids":["IMG_402"]},{"id":"3-2_수학_5단원_기본3_Q19","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":19,"question_text":"민성이는 주말 농장에서 고구마를 2 kg 840 g, 감자를 3 kg 260 g 캤습니다. 민성이가 캔 고구마와 감자의 무게는 모두 얼마인가요?\n(       )\n① 5 kg\t\t② 5 kg 100 g\n③ 5 kg 900 g\t\t④ 6 kg\n⑤ 6 kg 100 g","img_ids":[]},{"id":"3-2_수학_5단원_기본3_Q20","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":9,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":20,"question_text":"어느 공사장에 시멘트 1 t이 있었습니다. 그중에서 370 kg을 사용하였다면, 남은 시멘트는 몇 kg인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\nkg","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q01","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":1,"question_text":"물을 가득 채운 후 크기와 모양이 같은 그릇에 옮겨 담았습니다. 들이가 더 많은 것의 기호를 쓰세요.\n㉠\n㉡\n(                        )","img_ids":["IMG_403","IMG_404"]},{"id":"3-2_수학_5단원_기본4_Q02","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":2,"question_text":"두 그릇에 물을 가득 채워 종이컵에 옮겨 담았습니다. 들이가 더 적은 것에 ○표 하세요.\n(       )\n(       )","img_ids":["IMG_405","IMG_406"]},{"id":"3-2_수학_5단원_기본4_Q03","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":3,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n4100 mL\n= <OBJ> mL + 100 mL\n= <OBJ> L + 100 mL\n= <OBJ> L <OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q04","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이를 어림하고 재어 볼까요","domain":"이해","q_num":4,"question_text":"단위가 잘못된 것을 찾아 기호를 쓰세요.\n㉠ 주전자의 들이는 약 1 L입니다.\n㉡ 종이컵의 들이는 약 200 L입니다.\n㉢ 음료수 캔의 들이는 약 350 mL입니다.\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q05","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"들이를 어림하고 재어 볼까요","domain":"이해","q_num":5,"question_text":"□ 안에 알맞은 단위를 써넣으세요.\n(1) 보온병의 들이는 약 500 <OBJ> 입니다.\n(2) 물컵의 들이는 약 250 <OBJ> 입니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q06","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":1,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":6,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 1400 mL + 2200 mL = <OBJ> mL\n(2)\n4 L\n800 mL\n-\n2 L\n150 mL\n<OBJ> L\n<OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q07","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":7,"question_text":"들이가 더 많은 쪽의 기호를 쓰세요.\n㉠ 6 L 500 mL + 3 L 870 mL\n㉡ 12 L - 1 L 750 mL\n(                        )","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q08","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":8,"question_text":"재성이가 어제는 3 L 300 mL, 오늘은 4 L 250 mL만큼 물을 떠왔습니다. 오늘은 어제보다 물을 몇 mL 더 많이 떴나요? \t(       )\n① 650 mL\t② 750 mL\t③ 850 mL\n④ 950 mL\t⑤ 1050 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q09","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":8,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":9,"question_text":"음료수를 미희네 모둠은 1 L 550 mL 마셨고, 승호네 모둠은 미희네 모둠보다 200 mL 더 적게 마셨습니다. 두 모둠이 마신 음료수는 몇 L 몇 mL인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q10","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":8,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":10,"question_text":"수조에 물이 6 L 있었습니다. 들이가 350 mL인 컵에 물을 가득 담아 4번 더 부었다면 수조에 있는 물의 양은 얼마인가요? \t(       )\n① 6 L 350 mL\t② 6 L 700 mL\n③ 7 L 50 mL\t\t④ 7 L 400 mL\n⑤ 7 L 750 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q11","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":2,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":11,"question_text":"배, 감, 사과 중에서 가장 가벼운 과일은 무엇인가요?\n(                        )","img_ids":["IMG_407"]},{"id":"3-2_수학_5단원_기본4_Q12","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게를 비교해 볼까요","domain":"이해","q_num":12,"question_text":"양파는 바둑돌 17개의 무게와 같고 오이는 바둑돌 26개의 무게와 같습니다. 어느 것이 바둑돌 몇 개만큼 더 무거운가요? \t(       )\n① 양파, 9개\t\t② 양파, 11개\n③ 오이, 9개\t\t④ 오이, 11개\n⑤ 무게가 같습니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q13","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":13,"question_text":"무게가 같은 것끼리 선으로 이어 보세요.\n●\n●\n7 kg 40 g\n7400 g\n●\n●\n7 t\n7000 kg\n●\n●\n7 kg 400 g\n7040 g","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q14","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":14,"question_text":"호박의 무게는 얼마인가요? \t(       )\n① 2 kg 100 g\t\t② 2 kg 200 g\n③ 2 kg 300 g\t\t④ 2 kg 400 g\n⑤ 2 kg 500 g","img_ids":["IMG_408"]},{"id":"3-2_수학_5단원_기본4_Q15","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"무게를 어림하고 재어 볼까요","domain":"이해","q_num":15,"question_text":"□ 안에 알맞은 물건을 찾아 쓰세요.\n자동차    컴퓨터    치약\n<OBJ>의 무게는 약 200 g입니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q16","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":16,"question_text":"계산 결과를 빈 곳에 써넣으세요.\n7 kg 400 g\n+2 kg 300 g","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q17","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":4,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":17,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n12 kg\n<OBJ> g\n-\n<OBJ> kg\n650 g\n6 kg\n500 g","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q18","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":18,"question_text":"서연이네 가족은 고구마 2 kg 700 g과 당근 1 kg 600 g을 샀습니다. 서연이네 가족이 산 고구마와 당근의 무게는 모두 얼마인가요? \t(       )\n① 3 kg 300 g\t\t② 3 kg 800 g\n③ 4 kg 300 g\t\t④ 4 kg 800 g\n⑤ 5 kg 300 g","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q19","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":9,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":19,"question_text":"무게가 가장 무거운 것과 가장 가벼운 것의 차는 몇 kg 몇 g인지 풀이 과정을 쓰고 답을 구하세요.\n7 kg 800 g    12 kg 200 g    6400 g\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_5단원_기본4_Q20","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":7,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"추론","q_num":20,"question_text":"개와 고양이의 무게의 합은 15 kg이고 개가 고양이보다 3 kg 더 무겁습니다. 개의 무게는 몇 kg인가요? \t(       )\n① 5 kg\t② 6 kg\t\t③ 7 kg\n④ 8 kg\t⑤ 9 kg","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q01","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"들이를 비교해 볼까요","domain":"이해","q_num":1,"question_text":"들이가 가장 많은 것의 기호를 쓰세요.\n㉠\n㉡\n㉢\n(                        )","img_ids":["IMG_409","IMG_410","IMG_411"]},{"id":"3-2_수학_5단원_기본5_Q02","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"들이의 단위는 무엇일까요","domain":"이해","q_num":2,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n(1) 3 L = <OBJ> mL\n(2) 4700 mL = <OBJ> L <OBJ> mL","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q03","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"들이를 어림하고 재어 볼까요","domain":"추론","q_num":3,"question_text":"물건의 들이를 알맞게 어림한 것을 찾아 선으로 이어 보세요.\n●\n●\n생수병\n약 70 mL\n●\n●\n요구르트병\n약 2 L","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q04","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":4,"question_text":"계산을 하세요.\n(1)\n2 L\n300 mL\n+\n1 L\n420 mL\n(2)\n1 L\n800 mL\n+\n1 L\n500 mL","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q05","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":9,"eval_topic":"들이의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":5,"question_text":"사과 주스는 오렌지 주스보다 몇 L 몇 mL 더 많은지 풀이 과정을 쓰고 답을 구하세요.\n사과 주스\n2 L 450 mL\n오렌지 주스\n1 L 140 mL\n<풀이 과정>\n<답>","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q06","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":6,"question_text":"무게를 비교하여 ○ 안에 >, =, <를 알맞게 써넣으세요.\n<OBJ> <OBJ> <OBJ>\n3 kg 50 g\n3100 g","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q07","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":6,"eval_topic":"무게의 단위는 무엇일까요","domain":"이해","q_num":7,"question_text":"그림을 보고 무게를 쓰고 읽어 보세요.\n<OBJ> (        ) kg (        ) g\n쓰기\n<OBJ> (                        )\n읽기","img_ids":["IMG_412"]},{"id":"3-2_수학_5단원_기본5_Q08","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":3,"eval_topic":"무게를 어림하고 재어 볼까요","domain":"추론","q_num":8,"question_text":"<OBJ>에서 알맞은 단위를 찾아 □ 안에 써넣으세요.\n보기\n보기\ng     kg     t\n(1) 책가방의 무게는 약 2 <OBJ>입니다.\n(2) 코끼리의 몸무게는 약 3 <OBJ>입니다.","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q09","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":5,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"계산","q_num":9,"question_text":"빈 곳에 알맞게 써넣으세요.\n1 kg 580 g\n+1 kg 200 g","img_ids":[]},{"id":"3-2_수학_5단원_기본5_Q10","unit":"5단원","unit_name":"5. 들이와 무게","difficulty":9,"eval_topic":"무게의 덧셈과 뺄셈을 해 볼까요","domain":"문제해결","q_num":10,"question_text":"㉠-㉡은 몇 kg 몇 g인가요?\n㉠ 7 kg 200 g\n㉡ 3 kg 400 g\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q01","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":1,"question_text":"피아노를 배우고 싶은 학생은 몇 명인가요?\n(       )\n① 3명\t② 4명\t\t③ 5명\n④ 6명\t⑤ 7명","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q02","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"이해","q_num":2,"question_text":"기타와 바이올린 중에서 배우고 싶은 학생 수가 더 많은 것은 무엇인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q03","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":3,"question_text":"플루트를 배우고 싶은 학생은 피아노를 배우고 싶은 학생보다 몇 명 더 많은가요? \t(       )\n① 1명\t② 2명\t\t③ 3명\n④ 4명\t⑤ 5명","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q04","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"추론","q_num":4,"question_text":"배우고 싶은 학생이 가장 많은 악기부터 차례로 쓰세요.\n(                                  )","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q05","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"문제해결","q_num":5,"question_text":"지호네 반 학생들이 좋아하는 민속놀이를 조사하여 표로 나타내었습니다. 잘못된 내용을 찾아 기호를 쓰세요.\n좋아하는 민속놀이\n민속놀이\n연날리기\n윷놀이\n제기차기\n합계\n학생 수(명)\n7\n10\n4\n㉠ 연날리기를 좋아하는 학생이 제기차기를 좋아하는 학생보다 더 많습니다.\n㉡ 모두 20명의 학생을 조사하였습니다.\n㉢ 지호네 반에서 민속놀이를 한다면 윷놀이가 가장 좋겠습니다.\n(                        )\n※ 도윤이네 반 학생들이 방학 때 가고 싶은 장소를 조사하였습니다. 물음에 답하세요. (6~10)\n방학 때 가고 싶은 장소","img_ids":["IMG_413"]},{"id":"3-2_수학_6단원_기본1_Q06","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":6,"question_text":"바다에 가고 싶은 학생은 몇 명인가요?\n(       )\n① 3명\t② 4명\t\t③ 5명\n④ 6명\t⑤ 7명","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q07","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"문제해결","q_num":7,"question_text":"자료를 보고 표로 나타내어 보세요.\n방학 때 가고 싶은 장소별 학생 수\n장소\n바다\n계곡\n산\n놀이\n공원\n합계\n학생 수(명)","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q08","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":8,"question_text":"가장 많은 학생들이 가고 싶은 장소는 어디 인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q09","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":7,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"문제해결","q_num":9,"question_text":"이번 방학에 도윤이네 반 학생들이 나들이를 간다면 어느 곳으로 가는 것이 가장 좋을지 표와 자료를 보고 답해 보세요.\n<장소>\n<이유>","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q10","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":10,"question_text":"방학 때 가고 싶은 장소별 학생 수를 알아보려고 할 때 자료와 표 중 어느 것이 더 편리한가요?\n(                        )\n※ 원교네 모둠에서 작년에 읽은 위인전의 수를 조사하여 그래프로 나타내었습니다. 물음에 답하세요. (11~15)\n작년에 읽은 위인전의 수","img_ids":["IMG_414"]},{"id":"3-2_수학_6단원_기본1_Q11","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":11,"question_text":"그림 <OBJ>과 <OBJ>은 각각 몇 권을 나타내고 있나요?\n<OBJ>: <OBJ> 권\n<OBJ>: <OBJ> 권","img_ids":["IMG_415","IMG_416","IMG_415","IMG_416"]},{"id":"3-2_수학_6단원_기본1_Q12","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":12,"question_text":"원교가 작년에 읽은 위인전은 몇 권인가요?\n(       )\n① 5권\t② 10권\t\t③ 13권\n④ 20권\t⑤ 23권","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q13","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":13,"question_text":"작년에 위인전을 가장 많이 읽은 사람은 누구인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q14","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":8,"eval_topic":"그림그래프를 알아볼까요","domain":"문제해결","q_num":14,"question_text":"작년에 4명이 읽은 위인전 수의 합은 모두 몇 권인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n권","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q15","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"그림그래프를 알아볼까요","domain":"계산","q_num":15,"question_text":"효은이는 유진이보다 위인전을 몇 권 더 많이 읽었나요? \t(       )\n① 3권\t② 4권\t\t③ 5권\n④ 6권\t⑤ 7권\n※ 준서네 학교 학생들의 혈액형을 조사하여 표로 나타내었습니다. 물음에 답하세요. (16~18)\n혈액형 별 학생 수\n혈액형\nA형\nB형\nO형\nAB형\n합계\n학생 수(명)\n31\n25\n28\n16\n100","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q17","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"이해","q_num":17,"question_text":"10명을 ◎으로, 1명을 ○으로 나타내려고 합니다. O형은 ◎ 몇 개와 ○ 몇 개로 나탸내야 하나요?\n◎ : <OBJ> 개, ○ : <OBJ> 개","img_ids":[]},{"id":"3-2_수학_6단원_기본1_Q19","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"계산","q_num":19,"question_text":"사랑 편의점의 삼각 김밥 판매량은 몇 개인가요? \t(       )\n① 13개\t② 14개\t\t③ 15개\n④ 16개\t⑤ 17개","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q01","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"이해","q_num":1,"question_text":"102동에 사는 남학생은 몇 명인가요? \t(       )\n① 15명\t② 16명\t\t③ 17명\n④ 19명\t⑤ 20명","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q02","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":2,"question_text":"104동에 사는 남학생은 여학생보다 몇 명 더 많은가요? \t(       )\n① 1명\t② 2명\t\t③ 3명\n④ 4명\t⑤ 5명","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q03","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":3,"question_text":"이 아파트에 살고 있는 여학생은 모두 몇 명인가요?\n(                        )명","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q04","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"추론","q_num":4,"question_text":"학생 수가 가장 적은 동은 몇 동인가요?\n(       )\n① 101동\t② 102동\t③ 103동\n④ 104동\t⑤ 알 수 없습니다.","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q05","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":5,"question_text":"영어를 좋아하는 학생은 몇 명인가요? \t(       )\n좋아하는 과목별 학생 수\n과목\n국어\n영어\n수학\n체육\n합계\n학생수(명)\n3\n5\n12\n24\n① 3명\t② 4명\t\t③ 5명\n④ 6명\t⑤ 7명\n※ 세윤이네 반 학생들이 좋아하는 동물을 조사하였습니다. 물음에 답하세요. (6~10)\n좋아하는 동물","img_ids":["IMG_417"]},{"id":"3-2_수학_6단원_기본2_Q06","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":6,"question_text":"조사한 것은 무엇인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q07","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":7,"question_text":"누구를 대상으로 조사하였나요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q08","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"문제해결","q_num":8,"question_text":"조사한 자료를 보고 표로 나타내어 보세요.\n좋아하는 동물별 학생 수\n동물\n강아지\n고양이\n새\n금붕어\n합계\n학생수(명)","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q09","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":9,"question_text":"가장 많은 학생들이 좋아하는 동물은 무엇인가요? \t(       )\n① 강아지\t② 고양이\t③ 새\n④ 금붕어\t⑤ 호랑이","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q11","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":11,"question_text":"닭을 가장 많이 기르는 마을은 어느 마을인가요?\n(                        ) 마을","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q12","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프를 알아볼까요","domain":"계산","q_num":12,"question_text":"닭을 가장 많이 기르는 마을은 가장 적게 기르는 마을보다 몇 마리 더 많은가요? \t(       )\n① 180마리\t② 190마리\t③ 200마리\n④ 210마리\t⑤ 220마리","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q13","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프를 알아볼까요","domain":"계산","q_num":13,"question_text":"네 마을에서 기르는 닭은 모두 몇 마리인가요?\n(       )\n① 1520마리\t② 1530마리\t③ 1540마리\n④ 1550마리\t⑤ 1560마리","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q14","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프를 알아볼까요","domain":"추론","q_num":14,"question_text":"네 마을에서 닭 한 마리가 매일 달걀을 한 개씩 낳는다면 토요일과 일요일동안 낳는 달걀은 모두 몇 개인가요?\n(                        )개","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q15","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":9,"eval_topic":"그림그래프를 알아볼까요","domain":"문제해결","q_num":15,"question_text":"닭 한 마리가 달걀을 한 개씩 낳았습니다. 다 마을의 닭이 낳은 달걀을 한 판에 30개씩 담으면 모두 몇 판이 되는지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n판\n※ 담윤이네 마을의 목장에서 일주일 동안 생산한 우유의 양을 조사하여 표로 나타내었습니다. 물음에 답하세요. (16~17)\n목장별 우유 생산량\n목장\n가\n나\n다\n라\n합계\n생산량(L)\n56\n70\n41\n62\n229","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q16","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"이해","q_num":16,"question_text":"□ 안에 알맞은 수를 써넣으세요.\n그림그래프를 그릴 때 <OBJ> L와 1 L인 그림 <OBJ>가지로 나타내는 것이 좋을 것 같습니다.","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q18","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"계산","q_num":18,"question_text":"10월에는 몇 마리를 판매했을까요?\t(       )\n① 300마리\t② 310마리\t③ 320마리\n④ 330마리\t⑤ 340마리","img_ids":[]},{"id":"3-2_수학_6단원_기본2_Q20","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"계산","q_num":20,"question_text":"11월은 9월보다 생선 판매량이 몇 마리 줄었나요? \t(       )\n① 90마리\t② 100마리\t③ 110마리\n④ 120마리\t⑤ 130마리","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q01","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"이해","q_num":1,"question_text":"비빔밥을 좋아하는 학생은 몇 명인가요?\n(                        )명","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q02","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"이해","q_num":2,"question_text":"가장 많은 학생이 좋아하는 음식은 무엇인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q03","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":3,"question_text":"불고기를 좋아하는 학생의 수와 국수를 좋아하는 학생 수의 차는 몇 명인가요? \t(       )\n① 3명\t② 5명\t\t③ 7명\n④ 9명\t⑤ 11명","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q04","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"추론","q_num":4,"question_text":"표를 보고 알 수 있는 내용을 쓴 것입니다. □ 안에 알맞은 수를 써넣으세요.\n• 돈가스를 좋아하는 학생은 비빔밥을 좋아하는 학생보다 <OBJ>명 더 많습니다.\n• 모두 <OBJ>명의 학생을 조사하였습니다.","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q05","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":7,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"문제해결","q_num":5,"question_text":"조사한 다음날 학교 급식에 무엇이 나왔을 때 학생들이 가장 많이 좋아할지 표를 보고 답해 보세요.\n<음식>\n<이유>\n※ 나경이네 반 친구들이 좋아하는 계절을 조사하였습니다. 물음에 답하세요. (6~9)\n좋아하는 계절","img_ids":["IMG_418"]},{"id":"3-2_수학_6단원_기본3_Q06","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":6,"question_text":"여름을 좋아하는 학생은 몇 명인가요?\n(       )\n① 6명\t② 7명\t\t③ 8명\n④ 9명\t⑤ 10명","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q07","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"문제해결","q_num":7,"question_text":"자료를 보고 표로 나타내어 보세요.\n좋아하는 계절별 학생 수\n계절\n여름\n가을\n겨울\n합계\n학생 수(명)\n3","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q08","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"계산","q_num":8,"question_text":"조사한 학생은 모두 몇 명인가요? \t(       )\n① 23명\t② 24명\t\t③ 25명\n④ 26명\t⑤ 27명","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q09","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":9,"question_text":"가장 많은 학생들이 좋아하는 계절은 무엇인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q11","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":2,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":11,"question_text":"다 마을의 자동차 수는 몇 대인가요? \t(       )\n① 6대\t② 20대\t\t③ 24대\n④ 26대\t⑤ 42대","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q12","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"그림그래프를 알아볼까요","domain":"추론","q_num":12,"question_text":"자동차 수가 가장 많은 곳은 어느 마을인가요?\n(                        ) 마을","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q13","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프를 알아볼까요","domain":"추론","q_num":13,"question_text":"은호가 사는 마을은 자동차 수가 가장 적은 마을입니다. 은호가 사는 마을은 어디인가요?\n(                        ) 마을","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q14","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프를 알아볼까요","domain":"계산","q_num":14,"question_text":"네 마을에 있는 자동차는 모두 몇 대인가요?\n(                        )대","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q16","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"계산","q_num":16,"question_text":"세연이가 1년 동안 읽은 동화책은 몇 권인가요? \t(       )\n① 260권\t② 270권\t③ 280권\n④ 290권\t⑤ 300권","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q17","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"이해","q_num":17,"question_text":"예지는 <OBJ> 그림과 <OBJ> 그림을 각각 몇 개씩 그려야 할까요? \t(       )\n① 1개, 2개\t② 2개, 1개\t③ 1개, 3개\n④ 3개, 1개\t⑤ 21개, 0개","img_ids":["IMG_415","IMG_416"]},{"id":"3-2_수학_6단원_기본3_Q18","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":8,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"문제해결","q_num":18,"question_text":"그림그래프를 완성해 보세요","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q19","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"이해","q_num":19,"question_text":"동화책을 가장 많이 읽은 학생은 누구인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본3_Q20","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":9,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"문제해결","q_num":20,"question_text":"소연이네 모둠은 890권을 읽었다면 준호네 모둠의 학생들이 몇 권을 더 읽어야 소연이네 모둠이 읽은 책의 수와 같아질까요? \t(       )\n① 2권\t② 5권\t\t③ 10권\n④ 15권\t⑤ 20권","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q01","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":1,"question_text":"조사한 학생은 모두 몇 명인가요? \t(       )\n① 23명\t② 24명\t\t③ 25명\n④ 26명\t⑤ 27명","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q02","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":2,"question_text":"호주에 가고 싶은 학생의 수는 중국에 가고 싶은 학생 수보다 몇 명 더 많은가요?  (       )\n① 1명 \t② 2명 \t\t③ 3명\n④ 4명\t⑤ 5명","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q03","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"이해","q_num":3,"question_text":"가고 싶은 학생이 가장 많은 나라부터 차례로 써 보세요.\n(                        )\n※ 진호네 반 학생들이 좋아하는 꽃을 조사하여 표로 나타내었습니다. 물음에 답하세요. (4~5)\n좋아하는 꽃\n꽃\n장미\n튤립\n국화\n무궁화\n수국\n합계\n학생 수(명)\n3\n5\n6\n4\n25","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q04","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":7,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"문제해결","q_num":4,"question_text":"튤립을 좋아하는 학생은 몇 명인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n명","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q05","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":1,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":5,"question_text":"튤립을 좋아하는 학생의 수는 수국을 좋아하는 학생 수보다 몇 명 더 많은가요?\n(                        )명","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q06","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":6,"question_text":"유진이네 반 학생들의 혈액형을 조사하였습니다. 조사한 자료를 보고 표로 나타내어 보세요.\n학생들의 혈액형\n혈액형\nA형\nB형\nAB형\nO형\n합계\n학생 수(명)\n※ 희수네 모둠 학생들이 좋아하는 운동을 조사하였습니다. 물음에 답하세요. (7~9)\n학생들이 좋아하는 운동\n이름\n운동\n이름\n운동\n이름\n운동\n희수\n야구\n재민\n배구\n희재\n야구\n태영\n축구\n규현\n농구\n윤호\n농구\n의진\n농구\n수영\n축구\n민규\n야구\n찬우\n야구\n지원\n농구\n호준\n야구","img_ids":["IMG_419"]},{"id":"3-2_수학_6단원_기본4_Q07","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":7,"question_text":"자료를 보고 표로 나타내어 보세요.\n학생들이 좋아하는 운동\n운동\n야구\n축구\n농구\n배구\n합계\n학생 수(명)","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q08","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":8,"question_text":"농구를 좋아하는 학생은 몇 명인가요? (       )\n① 2명 \t② 3명\t\t③ 4명\n④ 5명\t⑤ 6명","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q09","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":4,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"계산","q_num":9,"question_text":"좋아하는 학생의 수가 가장 많은 운동과 가장 적은 운동의 학생 수의 차는 몇 명인가요?\n(       )\n① 1명 \t② 2명 \t\t③ 3명\n④ 4명\t⑤ 5명\n※ 아영이네 학교 도서관에서 학생들이 빌려간 책의 수를 조사하여 나타낸 그림그래프입니다. 물음에 답하세요. (10~12)\n학생들이 빌려간 책의 수","img_ids":["IMG_420"]},{"id":"3-2_수학_6단원_기본4_Q10","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":10,"question_text":"그림 <OBJ>과 <OBJ>는 각각 몇 권을 나타내나요?\n<OBJ> (                        )권\n<OBJ> (                        )권","img_ids":["IMG_415","IMG_416","IMG_415","IMG_416"]},{"id":"3-2_수학_6단원_기본4_Q11","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":11,"question_text":"그림그래프를 보고 표를 완성해 보세요.\n학생들이 빌려간 책의 수\n종류\n동화책\n위인전\n과학책\n만화책\n시집\n합계\n책의 수(권)","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q12","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프를 알아볼까요","domain":"문제해결","q_num":12,"question_text":"학생들이 가장 많이 빌려간 책은 어느 것인가요?\t(       )\n① 동화책\t② 위인전\t③ 과학책\n④ 만화책\t⑤ 시집\n※ 목장별 우유 생산량을 그림그래프로 나타내었습니다. 물음에 답하세요. (13~14)\n목장별 우유 생산량","img_ids":["IMG_421"]},{"id":"3-2_수학_6단원_기본4_Q13","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프를 알아볼까요","domain":"추론","q_num":13,"question_text":"가 목장의 우유 생산량이 730 L일 때, <OBJ>과 <OBJ>는 각각 몇 L를 나타내나요?\n<OBJ> (                        ) L\n<OBJ> (                        ) L","img_ids":["IMG_422","IMG_423","IMG_422","IMG_423"]},{"id":"3-2_수학_6단원_기본4_Q14","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"그림그래프를 알아볼까요","domain":"계산","q_num":14,"question_text":"세 목장에서 생산한 우유는 모두 몇 L인가요?\n\t(       )\n① 2000 L\t② 2020 L\t③ 2090 L\n④ 2100 L\t⑤ 2130 L\n※ 마을별 학생 수를 조사하여 표로 나타내었습니다. 물음에 답하세요. (15~17)\n마을별 학생 수\n마을\n은빛\n초원\n무지개\n샛별\n합계\n학생 수(명)\n361\n450\n396\n413\n1620","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q16","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":7,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"이해","q_num":16,"question_text":"그림그래프를 완성해 보세요.\n마을별 학생 수","img_ids":["IMG_424"]},{"id":"3-2_수학_6단원_기본4_Q17","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"이해","q_num":17,"question_text":"학생 수가 가장 적은 마을부터 순서대로 써 보세요.\n(                        )\n※ 진수네 학교 3학년 학생들이 가고 싶은 산을 조사하여 표로 나타내었습니다. 물음에 답하세요.\n(18~20)\n가고 싶은 산\n산\n설악산\n한라산\n지리산\n백두산\n합계\n학생 수(명)\n37\n14\n105","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q18","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":8,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"문제해결","q_num":18,"question_text":"한라산에 가고 싶은 학생이 백두산에 가고 싶은 학생보다 4명 더 많을 때, 표를 완성해 보세요.","img_ids":[]},{"id":"3-2_수학_6단원_기본4_Q20","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":8,"eval_topic":"그림그래프로 나타내어 볼까요","domain":"문제해결","q_num":20,"question_text":"가고 싶은 학생의 수가 가장 많은 산과 가장 적은 산의 학생 수의 합은 몇 명인지 풀이 과정을 쓰고, 답을 구하세요.\n<풀이 과정>\n<답>\n명","img_ids":[]},{"id":"3-2_수학_6단원_기본5_Q01","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":5,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"계산","q_num":1,"question_text":"사회를 좋아하는 학생은 몇 명인가요?\n(                        )명","img_ids":[]},{"id":"3-2_수학_6단원_기본5_Q02","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"이해","q_num":2,"question_text":"가장 많은 학생들이 좋아하는 과목은 무엇인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본5_Q03","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":9,"eval_topic":"표에서 무엇을 알 수 있을까요","domain":"문제해결","q_num":3,"question_text":"과학을 좋아하는 학생의 수는 수학을 좋아하는 학생의 수보다 몇 명이 더 많은지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n명\n※ 소현이네 반 학생들이 가고 싶어 하는 현장 체험 학습 장소를 조사하였습니다. 물음에 답하세요. (4~5)","img_ids":["IMG_425"]},{"id":"3-2_수학_6단원_기본5_Q04","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":3,"eval_topic":"자료를 수집하여 표로 나타내어 볼까요","domain":"이해","q_num":4,"question_text":"조사한 자료를 보고 표로 나타내어 보세요.\n가고 싶어 하는 장소별 학생 수\n장소\n놀이공원\n박물관\n동물원\n미술관\n합계\n학생 수(명)","img_ids":[]},{"id":"3-2_수학_6단원_기본5_Q06","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":9,"eval_topic":"그림그래프를 알아볼까요","domain":"문제해결","q_num":6,"question_text":"팔린 주스는 모두 몇 병인지 풀이 과정을 쓰고 답을 구하세요.\n<풀이 과정>\n<답>\n병","img_ids":[]},{"id":"3-2_수학_6단원_기본5_Q07","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프를 알아볼까요","domain":"이해","q_num":7,"question_text":"판매량이 38병인 주스는 무슨 맛인가요?\n(                        )","img_ids":[]},{"id":"3-2_수학_6단원_기본5_Q08","unit":"6단원","unit_name":"6. 자료의 정리","difficulty":6,"eval_topic":"그림그래프를 알아볼까요","domain":"추론","q_num":8,"question_text":"가게 주인은 어떤 맛 주스를 가장 많이 준비하는 것이 좋을까요?\n(                        )\n※ 도현이네 학교 3학년 학생들의 혈액형을 조사하여 표로 나타내었습니다. 물음에 답하세요.\n(9~10)\n혈액형별 학생 수\n혈액형\nA\nB\nO\nAB\n합계\n학생 수(명)\n32\n29\n33\n26\n120","img_ids":[]}];
  const buildUnit1 = loadMod(function(module, exports) {
/* 초3 2학기 1단원(곱셈) 동적 문제 생성기 — 전체 90문항 (그림 13문항 + 비그림 77문항)
 * QR 자동채점 규격: mc(①~⑤) 또는 short(5글자 이하)
 */
(function (globalScope) {
  'use strict';

  function buildUnit1(C, PT32, metaList) {
    const u1Meta = metaList.filter(m => m.unit === '1단원');

    function renderDigitCards(digits, rng) {
      const colors = ['#16A34A', '#2563EB', '#D97706', '#7C3AED'];
      const col = C.pick(rng, colors);
      const svgs = digits.map((d, i) => {
        if (i % 2 === 0) return PT32.render('IMG_110', { value: d, borderColor: col });
        return PT32.render('IMG_279', { digit: String(d), stroke: col });
      });
      return PT32.combineSVGs(svgs, 10);
    }

    // Exact handlers for the 13 image items in 1단원
    const IMG_HANDLERS = {
      '3-2_수학_1단원_기본1_Q01': (m, rng) => {
        const g = C.randInt(rng, 2, 3);
        const h = C.randInt(rng, 1, Math.floor(9 / g));
        const t = C.randInt(rng, 1, Math.floor(9 / g));
        const o = C.randInt(rng, 1, Math.floor(9 / g));
        const num = h * 100 + t * 10 + o;
        const ans = num * g;
        const svg = PT32.render('IMG_272', { h, t, o, groups: g, cell: g === 3 ? 5.5 : 6 });
        return {
          type: 'short',
          question: `수 모형을 보고 ${num}×${g}을 계산한 값을 구하세요.\n(백 모형 ${h * g}개, 십 모형 ${t * g}개, 일 모형 ${o * g}개)`,
          answer: String(ans),
          solution: `백 모형 ${h}×${g}=${h * g}개(${h * g * 100}), 십 모형 ${t}×${g}=${t * g}개(${t * g * 10}), 일 모형 ${o}×${g}=${o * g}개이므로 ${num}×${g} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본1_Q05': (m, rng) => {
        const h = C.randInt(rng, 1, 2);
        const t = C.randInt(rng, 4, 8);
        const o = C.randInt(rng, 1, 3);
        const b = C.randInt(rng, 2, 4);
        const a = h * 100 + t * 10 + o;
        const svg = PT32.render('IMG_273', { a, b, hideLine: 2 });
        const correct = `${t * 10}×${b}`;
        const mc = C.makeMC(rng, correct, [
          `${t}×${b}`,
          `${t * 10 + o}×${b}`,
          `${h * 10 + t}×${b}`,
          `${h * 100}×${b}`
        ]);
        return {
          ...mc,
          question: `세로셈에서 색칠한 부분에 들어갈 값은 어떤 식의 계산 결과인가요?`,
          solution: `${a}에서 십의 자리 숫자 ${t}는 실제로 ${t * 10}을 나타내므로, 둘째 줄의 색칠한 부분은 ${t * 10}×${b} = ${t * 10 * b}의 계산 결과입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본1_Q15': (m, rng) => {
        const top = C.randInt(rng, 23, 68);
        const left = C.randInt(rng, 14, 49);
        const right = C.randInt(rng, 13, 39);
        const askLeft = C.randInt(rng, 0, 1) === 0;
        const ans = askLeft ? top * left : top * right;
        const svg = PT32.render('IMG_274', { top, left, right });
        return {
          type: 'short',
          question: `그림에서 화살표를 따라 곱셈을 할 때, ${askLeft ? '왼쪽' : '오른쪽'} 빈 곳에 들어갈 수를 구하세요.`,
          answer: String(ans),
          solution: `${askLeft ? '왼쪽' : '오른쪽'} 빈 곳은 ${top}×${askLeft ? left : right} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본2_Q12': (m, rng) => {
        const a1 = C.pick(rng, [10, 20, 30]);
        const a2 = C.randInt(rng, 2, 8);
        const b1 = C.pick(rng, [10, 20]);
        const b2 = C.randInt(rng, 2, 6);
        const A = a1 + a2, B = b1 + b2;
        const ans = A * B;
        const svg = PT32.render('IMG_275', { a1, a2, b1, b2 });
        return {
          type: 'short',
          question: `모눈 그림이 나타내는 곱셈식 (${A}×${B})의 계산 결과를 구하세요.`,
          answer: String(ans),
          solution: `가로가 ${a1}+${a2}=${A}, 세로가 ${b1}+${b2}=${B}이므로 ${A}×${B} = (${a1}×${b1})+(${a2}×${b1})+(${a1}×${b2})+(${a2}×${b2}) = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본2_Q17': (m, rng) => {
        // UNIQUE/전략 C -> copyright-safe theme swap (정다각형 화단/공원 울타리) + varied sideLen & fill
        const sides = C.pick(rng, [5, 6]);
        const sideLen = C.randInt(rng, 312, 845);
        const fills = ['#e8f5e9', '#fff3e0', '#f3e5f5', '#e0f2f1'];
        const themes = ['정원 울타리', '꽃밭 테두리', '공원 산책로', '전시장 둘레'];
        const theme = C.pick(rng, themes);
        const ans = sides * sideLen;
        const svg = PT32.render('IMG_276', { sides, sideLen, unit: 'cm', fill: C.pick(rng, fills) });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: 10, distractors: [ans - 20, ans - 10, ans + 10, ans + 30] });
        return {
          ...mc,
          question: `모든 변의 길이가 같은 모양의 ${theme}가 있습니다. 이 ${theme}의 ${sides === 5 ? '다섯' : '여섯'} 변의 길이의 합은 몇 cm인가요?`,
          solution: `한 변의 길이가 ${sideLen} cm이고 변이 ${sides}개이므로 전체 길이의 합은 ${sideLen}×${sides} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본3_Q01': (m, rng) => {
        const g = C.randInt(rng, 2, 3);
        const h = C.randInt(rng, 1, Math.floor(9 / g));
        const t = C.randInt(rng, 1, Math.floor(9 / g));
        const o = C.randInt(rng, 1, Math.floor(9 / g));
        const num = h * 100 + t * 10 + o;
        const ans = num * g;
        const svg = PT32.render('IMG_277', { h, t, o, groups: g, cell: g === 3 ? 5.5 : 6 });
        return {
          type: 'short',
          question: `수 모형 그림이 나타내는 곱셈식 ${num}×${g}의 계산 결과를 구하세요.`,
          answer: String(ans),
          solution: `${num}이 ${g}묶음 있으므로 ${num}×${g} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본3_Q06': (m, rng) => {
        // UNIQUE/전략 B -> new names, colors, expressions
        const [n1, n2] = C.pickTwoNames(rng);
        const a1 = C.randInt(rng, 234, 689), b1 = C.randInt(rng, 3, 7);
        const a2 = C.randInt(rng, 215, 595), b2 = C.randInt(rng, 3, 7);
        const v1 = a1 * b1, v2 = a2 * b2;
        const ans = v1 + v2;
        const svg = PT32.render('IMG_278', {
          cards: [
            { name: n1, expr: `${a1} × ${b1}`, color: '#00897b', bg: '#e0f2f1' },
            { name: n2, expr: `${a2} × ${b2}`, color: '#6d4c41', bg: '#efebe9' }
          ]
        });
        const mc = C.makeNumMC(rng, ans, { step: 10, distractors: [ans - 20, ans - 10, ans + 10, ans + 20] });
        return {
          ...mc,
          question: `${C.josa(n1, '이와/와')} ${C.josa(n2, '이가/가')} 계산한 결과의 합은 얼마인가요?`,
          solution: `${n1}: ${a1}×${b1} = ${v1}, ${n2}: ${a2}×${b2} = ${v2}이므로 두 결과의 합은 ${v1}+${v2} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본3_Q16': (m, rng) => {
        const digits = C.pickDistinct(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9], 4);
        const sorted = digits.slice().sort((a, b) => a - b);
        const biggest = sorted[3] * 10 + sorted[2];
        const smallest = sorted[0] * 10 + sorted[1];
        const ans = biggest * smallest;
        const svg = renderDigitCards(digits, rng);
        return {
          type: 'short',
          question: `4장의 숫자 카드 중 2장을 골라 만든 가장 큰 두 자리 수와 가장 작은 두 자리 수의 곱은 얼마인가요?`,
          answer: String(ans),
          solution: `가장 큰 두 자리 수는 ${biggest}, 가장 작은 두 자리 수는 ${smallest}이므로 곱은 ${biggest}×${smallest} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본4_Q06': (m, rng) => {
        const sideLen = C.randInt(rng, 126, 389);
        const ans = sideLen * 4;
        const skew = C.randInt(rng, 36, 56);
        const svg = PT32.render('IMG_281', { sideLen, unit: 'cm', skew });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: 4, distractors: [ans - 8, ans - 4, ans + 4, ans + 8] });
        return {
          ...mc,
          question: `길이가 ${sideLen} cm인 끈 4개를 이어 붙여 그림과 같은 사각형을 만들었습니다. 이 사각형의 네 변의 길이의 합은 몇 cm인가요?`,
          solution: `네 변의 길이가 모두 ${sideLen} cm이므로 길이의 합은 ${sideLen}×4 = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본4_Q07': (m, rng) => {
        const digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9], 4);
        const s = digits.slice().sort((a, b) => a - b);
        // Min product of (3-digit) x (1-digit): compare s[0] as multiplier vs s[1] as multiplier
        const p1 = (s[1] * 100 + s[2] * 10 + s[3]) * s[0];
        const p2 = (s[0] * 100 + s[2] * 10 + s[3]) * s[1];
        const ans = Math.min(p1, p2);
        const expr = p1 <= p2 ? `${s[1]}${s[2]}${s[3]}×${s[0]}` : `${s[0]}${s[2]}${s[3]}×${s[1]}`;
        const svg = renderDigitCards(digits, rng);
        return {
          type: 'short',
          question: `4장의 숫자 카드를 모두 한 번씩 사용하여 곱이 가장 작은 (세 자리 수)×(한 자리 수)를 만들었을 때, 그 계산 결과는 얼마인가요?`,
          answer: String(ans),
          solution: `작은 수를 곱하는 수와 백의 자리에 놓아 비교하면 ${s[1]}${s[2]}${s[3]}×${s[0]}=${p1}, ${s[0]}${s[2]}${s[3]}×${s[1]}=${p2}이므로 가장 작은 곱은 ${expr} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본4_Q20': (m, rng) => {
        const stripLen = C.randInt(rng, 18, 35);
        const overlap = C.randInt(rng, 3, 6);
        const count = C.randInt(rng, 8, 15);
        const ans = stripLen * count - overlap * (count - 1);
        const palettes = [
          { fill: '#8ce68c', overlapFill: '#45b845' },
          { fill: '#90caf9', overlapFill: '#42a5f5' },
          { fill: '#ffcc80', overlapFill: '#fb8c00' }
        ];
        const pal = C.pick(rng, palettes);
        const svg = PT32.render('IMG_283', { stripLen, overlap, unit: 'cm', fill: pal.fill, overlapFill: pal.overlapFill });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: overlap, distractors: [stripLen * count, stripLen * count - overlap * count, ans - overlap, ans + overlap] });
        return {
          ...mc,
          question: `그림과 같이 길이가 ${stripLen} cm인 색 테이프 ${count}장을 ${overlap} cm씩 겹쳐서 길게 이어 붙였습니다. 이어 붙인 색 테이프의 전체 길이는 몇 cm인가요?`,
          solution: `겹치는 부분은 모두 ${count}-1 = ${count - 1}곳입니다. 전체 길이는 (${stripLen}×${count}) - (${overlap}×${count - 1}) = ${stripLen * count} - ${overlap * (count - 1)} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본5_Q01': (m, rng) => {
        const g = C.randInt(rng, 2, 3);
        const h = C.randInt(rng, 1, Math.floor(9 / g));
        const t = C.randInt(rng, 1, Math.floor(9 / g));
        const o = C.randInt(rng, 1, Math.floor(9 / g));
        const num = h * 100 + t * 10 + o;
        const ans = num * g;
        const svg = PT32.render('IMG_284', { h, t, o, groups: g, cell: g === 3 ? 5.5 : 6 });
        return {
          type: 'short',
          question: `그림을 보고 곱셈식 ${num}×${g}의 값을 구하세요.`,
          answer: String(ans),
          solution: `백 모형 ${h * g}개, 십 모형 ${t * g}개, 일 모형 ${o * g}개이므로 ${num}×${g} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_1단원_기본5_Q03': (m, rng) => {
        const digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9], 4);
        const s = digits.slice().sort((a, b) => a - b);
        const big3 = s[3] * 100 + s[2] * 10 + s[1];
        const rem = s[0];
        const ans = big3 * rem;
        const svg = renderDigitCards(digits, rng);
        return {
          type: 'short',
          question: `4장의 숫자 카드 중 3장을 골라 만들 수 있는 가장 큰 세 자리 수와 나머지 숫자 카드의 수의 곱을 구하세요.`,
          answer: String(ans),
          solution: `가장 큰 세 자리 수는 ${big3}이고 나머지 카드는 ${rem}이므로 ${big3}×${rem} = ${ans}입니다.`,
          svg
        };
      }
    };

    // Helper: generate operand pair matching each 1단원 eval_topic
    function genPairByTopic(topic, rng) {
      if (topic.includes('올림이 없는 (세 자리 수)')) {
        const b = C.randInt(rng, 2, 4);
        const h = C.randInt(rng, 1, Math.floor(9 / b));
        const t = C.randInt(rng, 0, Math.floor(9 / b));
        const o = C.randInt(rng, 1, Math.floor(9 / b));
        return [h * 100 + t * 10 + o, b];
      }
      if (topic.includes('올림이 한 번 있는 (세 자리 수)')) {
        const b = C.randInt(rng, 2, 4);
        const h = C.randInt(rng, 1, Math.floor(8 / b));
        const t = C.randInt(rng, 0, Math.floor(8 / b));
        const o = C.randInt(rng, Math.ceil(10 / b), 9);
        return [h * 100 + t * 10 + o, b];
      }
      if (topic.includes('올림이 두 번 있는 (세 자리 수)')) {
        const b = C.randInt(rng, 3, 9);
        const h = C.randInt(rng, 2, 8);
        const t = C.randInt(rng, 4, 9);
        const o = C.randInt(rng, 4, 9);
        return [h * 100 + t * 10 + o, b];
      }
      if (topic.includes('(몇십)×(몇십)')) {
        if (C.randInt(rng, 0, 1) === 0) {
          return [C.randInt(rng, 2, 9) * 10, C.randInt(rng, 2, 9) * 10];
        }
        return [C.randInt(rng, 12, 89), C.randInt(rng, 2, 9) * 10];
      }
      if (topic.includes('(몇)×(몇십몇)')) {
        return [C.randInt(rng, 2, 9), C.randInt(rng, 13, 89)];
      }
      if (topic.includes('올림이 한 번 있는 (몇십몇)×(몇십몇)')) {
        const a1 = C.randInt(rng, 1, 3), a2 = C.randInt(rng, 2, 4);
        const b1 = C.randInt(rng, 1, 2), b2 = C.randInt(rng, 3, 5);
        return [a1 * 10 + a2, b1 * 10 + b2];
      }
      if (topic.includes('올림이 여러 번 있는 (몇십몇)×(몇십몇)')) {
        return [C.randInt(rng, 26, 89), C.randInt(rng, 24, 79)];
      }
      // 곱셈 활용하기
      return [C.randInt(rng, 18, 65), C.randInt(rng, 12, 45)];
    }

    // Archetype-based generator for the 77 non-image items in 1단원
    function generateNonImage(m, rng, idx) {
      const q = m.question_text || '';
      const [a, b] = genPairByTopic(m.eval_topic, rng);
      const prod = a * b;

      // 1. Comparison (<, >, =)
      if (q.includes('크기를 비교') || q.includes('○ 안에') || q.includes('더 큰')) {
        const [c, d] = genPairByTopic(m.eval_topic, rng);
        const p1 = a * b, p2 = c * d;
        const sym = p1 > p2 ? '>' : (p1 < p2 ? '<' : '=');
        return {
          type: 'short',
          question: `두 곱셈식의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <, =)를 써넣으세요.\n${a} × ${b}  ○  ${c} × ${d}`,
          answer: sym,
          solution: `${a}×${b} = ${p1}, ${c}×${d} = ${p2}이므로 ${p1} ${sym} ${p2}입니다.`
        };
      }

      // 2. Largest/Smallest among expressions (MC)
      if (q.includes('가장 큰 것') || q.includes('가장 작은 것') || q.includes('계산 결과가 다른')) {
        const askMax = !q.includes('가장 작은');
        const pairs = [];
        const vals = new Set();
        let tries = 0;
        while (pairs.length < 5 && tries < 80) {
          tries++;
          const [x, y] = tries <= 40 ? genPairByTopic(m.eval_topic, rng) : [C.randInt(rng, 12, 89), C.randInt(rng, 2, 9)];
          const v = x * y;
          if (!vals.has(v)) {
            vals.add(v);
            pairs.push({ expr: `${x} × ${y}`, val: v });
          }
        }
        const target = askMax
          ? pairs.reduce((best, p) => p.val > best.val ? p : best, pairs[0])
          : pairs.reduce((best, p) => p.val < best.val ? p : best, pairs[0]);
        const mc = C.makeMC(rng, target.expr, pairs.filter(p => p !== target).map(p => p.expr));
        return {
          ...mc,
          question: `다음 곱셈식 중 계산 결과가 가장 ${askMax ? '큰' : '작은'} 것은 어느 것인가요?`,
          solution: pairs.map(p => `${p.expr}=${p.val}`).join(', ') + `이므로 가장 ${askMax ? '큰' : '작은'} 것은 ${target.expr}(${target.val})입니다.`
        };
      }

      // 3. Word problem / 활용
      if (m.eval_topic.includes('활용') || m.domain === '문제해결' || q.includes('모두 몇') || q.includes('얼마')) {
        const scenarios = [
          () => {
            const perBox = C.randInt(rng, 14, 48);
            const boxes = C.randInt(rng, 12, 36);
            const ans = perBox * boxes;
            const item = C.pick(rng, ['사과', '귤', '연필', '공책', '색연필', '초콜릿']);
            const unit = item === '연필' || item === '색연필' ? '자루' : (item === '공책' ? '권' : '개');
            return {
              q: `한 상자에 ${item}가 ${perBox}${unit}씩 들어 있습니다. ${boxes}상자에 들어 있는 ${item}는 모두 몇 ${unit}인가요?`,
              ans,
              unit,
              sol: `한 상자에 ${perBox}${unit}씩 ${boxes}상자이므로 ${perBox}×${boxes} = ${ans}(${unit})입니다.`
            };
          },
          () => {
            const perDay = C.randInt(rng, 125, 345);
            const days = C.randInt(rng, 3, 8);
            const ans = perDay * days;
            const [name] = C.pickTwoNames(rng);
            return {
              q: `${C.josa(name, '이는/는')} 하루에 동화책을 ${perDay}쪽씩 읽습니다. ${days}일 동안 읽은 동화책은 모두 몇 쪽인가요?`,
              ans,
              unit: '쪽',
              sol: `하루에 ${perDay}쪽씩 ${days}일 동안 읽었으므로 ${perDay}×${days} = ${ans}쪽입니다.`
            };
          },
          () => {
            const price = C.randInt(rng, 12, 45) * 10;
            const cnt = C.randInt(rng, 3, 9);
            const ans = price * cnt;
            const item = C.pick(rng, ['지우개', '볼펜', '도화지', '스티커', '빵']);
            return {
              q: `한 개에 ${price}원인 ${item}를 ${cnt}개 샀습니다. 내야 할 돈은 모두 얼마인가요?`,
              ans,
              unit: '원',
              sol: `${price}×${cnt} = ${ans}원입니다.`
            };
          },
          () => {
            const rows = C.randInt(rng, 14, 32);
            const cols = C.randInt(rng, 13, 28);
            const ans = rows * cols;
            return {
              q: `강당에 의자가 한 줄에 ${cols}개씩 ${rows}줄 놓여 있습니다. 강당에 놓여 있는 의자는 모두 몇 개인가요?`,
              ans,
              unit: '개',
              sol: `${cols}×${rows} = ${ans}개입니다.`
            };
          },
          () => {
            const a1 = C.randInt(rng, 14, 28), b1 = C.randInt(rng, 12, 24);
            const extra = C.randInt(rng, 15, 60);
            const ans = a1 * b1 + extra;
            const [name] = C.pickTwoNames(rng);
            return {
              q: `${C.josa(name, '이는/는')} 구슬을 한 봉지에 ${a1}개씩 ${b1}봉지 담았더니 ${extra}개가 남았습니다. 처음에 가지고 있던 구슬은 모두 몇 개인가요?`,
              ans,
              unit: '개',
              sol: `봉지에 담은 구슬은 ${a1}×${b1} = ${a1 * b1}개이고 ${extra}개가 남았으므로 모두 ${a1 * b1}+${extra} = ${ans}개입니다.`
            };
          }
        ];
        const sc = scenarios[(idx + m.q_num) % scenarios.length]();
        if (m.difficulty >= 5 || String(sc.ans).length > 5) {
          const mc = C.makeNumMC(rng, sc.ans, { unit: sc.unit, step: 10 });
          return { ...mc, question: sc.q, solution: sc.sol };
        }
        return { type: 'short', question: sc.q + ` (숫자만 입력)`, answer: String(sc.ans), solution: sc.sol };
      }

      // 4. Reasoning / missing digit or wrong calculation correction
      if (m.domain === '추론' || q.includes('잘못') || q.includes('바르게') || q.includes('어떤 수')) {
        if ((idx % 2) === 0) {
          const x = C.randInt(rng, 12, 38);
          const k = C.randInt(rng, 3, 9);
          const wrong = x + k;
          const ans = x * k;
          return {
            type: 'short',
            question: `어떤 수에 ${k}을 곱해야 할 것을 잘못하여 더했더니 ${wrong}이 되었습니다. 바르게 계산한 값은 얼마인가요?`,
            answer: String(ans),
            solution: `어떤 수는 ${wrong}-${k} = ${x}입니다. 따라서 바르게 계산하면 ${x}×${k} = ${ans}입니다.`
          };
        } else {
          // Missing digit in 1-digit multiplier or tens digit
          const d = C.randInt(rng, 2, 8);
          const h = C.randInt(rng, 1, 3);
          const o = C.randInt(rng, 2, 7);
          const mult = C.randInt(rng, 2, 5);
          const full = h * 100 + d * 10 + o;
          const res = full * mult;
          return {
            type: 'short',
            question: `곱셈식 ${h}□${o} × ${mult} = ${res}에서 □ 안에 알맞은 한 자리 숫자를 구하세요.`,
            answer: String(d),
            solution: `${res} ÷ ${mult} = ${full}이므로 □ 안에 알맞은 숫자는 ${d}입니다.`
          };
        }
      }

      // 5. Standard computation (alternating short & MC for variety)
      if (idx % 3 === 0 || String(prod).length > 5) {
        const mc = C.makeNumMC(rng, prod, {
          step: 10,
          distractors: [prod - 10, prod + 10, prod - 100, prod + 100, prod + b]
        });
        return {
          ...mc,
          question: `${a} × ${b}의 계산 결과로 알맞은 것은 어느 것인가요?`,
          solution: `${a} × ${b} = ${prod}입니다.`
        };
      }
      return {
        type: 'short',
        question: `다음을 계산하세요.\n${a} × ${b} = □`,
        answer: String(prod),
        solution: `${a} × ${b} = ${prod}입니다.`
      };
    }

    const generators = u1Meta.map((m, idx) => ({
      id: m.id,
      unit: m.unit,
      unit_name: m.unit_name,
      difficulty: m.difficulty,
      eval_topic: m.eval_topic,
      has_svg: m.img_ids.length > 0,
      img_ids: m.img_ids,
      generate(seed) {
        const rng = C.createRng(seed, m.id);
        const body = IMG_HANDLERS[m.id] ? IMG_HANDLERS[m.id](m, rng) : generateNonImage(m, rng, idx);
        const out = {
          id: m.id,
          unit: m.unit,
          difficulty: m.difficulty,
          type: body.type,
          question: body.question,
          answer: String(body.answer),
          solution: body.solution
        };
        if (body.type === 'mc') out.choices = body.choices;
        if (body.svg) out.svg = body.svg;
        return out;
      }
    }));

    return generators;
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = buildUnit1;
  if (globalScope) globalScope.buildUnit1 = buildUnit1;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  const buildUnit2 = loadMod(function(module, exports) {
/* 초3 2학기 2단원(나눗셈) 동적 문제 생성기 — 전체 90문항 (그림 6문항 + 비그림 84문항)
 * QR 자동채점 규격: mc(①~⑤) 또는 short(5글자 이하)
 */
(function (globalScope) {
  'use strict';

  function buildUnit2(C, PT32, metaList) {
    const u2Meta = metaList.filter(m => m.unit === '2단원');

    function renderDigitCards(digits, rng) {
      const col = C.pick(rng, ['#16A34A', '#2563EB', '#D97706', '#7C3AED']);
      const svgs = digits.map((d, i) =>
        i % 2 === 0
          ? PT32.render('IMG_114', { value: d, borderColor: col })
          : PT32.render('IMG_282', { digit: String(d), stroke: col })
      );
      return PT32.combineSVGs(svgs, 10);
    }

    const IMG_HANDLERS = {
      '3-2_수학_2단원_기본1_Q01': (m, rng) => {
        const groups = C.randInt(rng, 2, 4);
        const per = C.randInt(rng, 1, Math.floor(9 / groups));
        const totalTens = groups * per;
        const ans = per * 10;
        const svg = PT32.render('IMG_285', { totalTens, groups });
        return {
          type: 'short',
          question: `수 모형을 보고 ${totalTens * 10} ÷ ${groups}의 몫을 구하세요.`,
          answer: String(ans),
          solution: `십 모형 ${totalTens}개를 ${groups}묶음으로 똑같이 나누면 한 묶음에 십 모형이 ${per}개이므로 ${totalTens * 10} ÷ ${groups} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_2단원_기본1_Q13': (m, rng) => {
        // 3 digit cards: (largest 2-digit) ÷ (remaining 1-digit), ensure remainder > 0
        let digits, big2, rem1, q, r;
        for (let tries = 0; tries < 30; tries++) {
          digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9], 3);
          const s = digits.slice().sort((a, b) => a - b);
          big2 = s[2] * 10 + s[1];
          rem1 = s[0];
          q = Math.floor(big2 / rem1);
          r = big2 % rem1;
          if (r > 0) break;
        }
        const svg = renderDigitCards(digits, rng);
        const correct = `${q}…${r}`;
        const dists = [
          `${q - 1}…${r}`,
          `${q + 1}…${r}`,
          `${q}…${(r % (rem1 - 1)) + 1 === r ? r + 1 : (r % (rem1 - 1)) + 1}`,
          `${Math.max(1, q - 2)}…${r}`
        ];
        const mc = C.makeMC(rng, correct, dists);
        return {
          ...mc,
          question: `3장의 숫자 카드를 한 번씩만 사용하여 (가장 큰 두 자리 수)÷(남은 한 자리 수)를 만들었습니다. 계산 결과로 알맞은 것은 어느 것인가요?`,
          solution: `가장 큰 두 자리 수는 ${big2}, 남은 한 자리 수는 ${rem1}이므로 ${big2} ÷ ${rem1} = ${q}…${r}입니다.`,
          svg
        };
      },
      '3-2_수학_2단원_기본2_Q18': (m, rng) => {
        // 4 digit cards: smallest quotient of (3-digit) ÷ (1-digit)
        let digits, small3, big1, q, r;
        for (let tries = 0; tries < 30; tries++) {
          digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9], 4);
          const s = digits.slice().sort((a, b) => a - b);
          small3 = s[0] * 100 + s[1] * 10 + s[2];
          big1 = s[3];
          q = Math.floor(small3 / big1);
          r = small3 % big1;
          if (r > 0) break;
        }
        const svg = renderDigitCards(digits, rng);
        const correct = `몫 ${q}, 나머지 ${r}`;
        const mc = C.makeMC(rng, correct, [
          `몫 ${q + 1}, 나머지 ${r}`,
          `몫 ${q - 1}, 나머지 ${r}`,
          `몫 ${q}, 나머지 ${r === 1 ? 2 : r - 1}`,
          `몫 ${q + 2}, 나머지 ${r === 1 ? 2 : r - 1}`
        ]);
        return {
          ...mc,
          question: `4장의 숫자 카드를 한 번씩만 사용하여 몫이 가장 작은 (세 자리 수)÷(한 자리 수)의 나눗셈식을 만들었습니다. 이 식의 몫과 나머지로 알맞은 것은 어느 것인가요?`,
          solution: `몫이 가장 작으려면 나누어지는 수는 가장 작은 세 자리 수 ${small3}, 나누는 수는 가장 큰 한 자리 수 ${big1}이어야 합니다. ${small3} ÷ ${big1} = ${q}…${r}입니다.`,
          svg
        };
      },
      '3-2_수학_2단원_기본3_Q01': (m, rng) => {
        const groups = C.pick(rng, [2, 3, 4]);
        const per = C.randInt(rng, 2, Math.floor(9 / groups));
        const totalTens = groups * per;
        const ans = per * 10;
        const svg = PT32.render('IMG_286', { totalTens, groups });
        return {
          type: 'short',
          question: `수 모형을 보고 ${totalTens}÷${groups}=${per}을 이용하여 ${totalTens * 10}÷${groups}의 값을 구하세요.`,
          answer: String(ans),
          solution: `${totalTens}÷${groups} = ${per}이므로 십 모형 ${totalTens}개를 ${groups}묶음으로 나누면 ${totalTens * 10}÷${groups} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_2단원_기본3_Q07': (m, rng) => {
        // Two vertical division rows with borrow and no remainder
        const pairs = [
          [74, 2], [78, 2], [92, 2], [56, 2], [81, 3], [72, 3], [84, 3], [54, 3],
          [96, 4], [76, 4], [68, 4], [75, 5], [85, 5], [95, 5], [78, 6], [96, 6]
        ];
        const chosen = C.pickDistinct(rng, pairs, 2);
        const rows = chosen.map(([dividend, divisor]) => ({ dividend, divisor }));
        const q1 = rows[0].dividend / rows[0].divisor;
        const q2 = rows[1].dividend / rows[1].divisor;
        const askSum = C.randInt(rng, 0, 1) === 0;
        const ans = askSum ? q1 + q2 : Math.abs(q1 - q2);
        const svg = PT32.render('IMG_287', { rows });
        return {
          type: 'short',
          question: `그림의 두 나눗셈을 각각 계산하여 두 몫의 ${askSum ? '합' : '차'}을 구하세요.`,
          answer: String(ans),
          solution: `${rows[0].dividend}÷${rows[0].divisor} = ${q1}, ${rows[1].dividend}÷${rows[1].divisor} = ${q2}이므로 두 몫의 ${askSum ? '합' : '차'}은 ${askSum ? `${q1}+${q2}=${ans}` : `${Math.max(q1, q2)}-${Math.min(q1, q2)}=${ans}`}입니다.`,
          svg
        };
      },
      '3-2_수학_2단원_기본5_Q01': (m, rng) => {
        const groups = C.pick(rng, [2, 3, 4]);
        const per = C.randInt(rng, 2, Math.floor(9 / groups));
        const totalTens = groups * per;
        const ans = per * 10;
        const svg = PT32.render('IMG_288', { totalTens, groups });
        return {
          type: 'short',
          question: `수 모형 그림을 보고 ${totalTens * 10} ÷ ${groups}을 계산하세요.`,
          answer: String(ans),
          solution: `십 모형 ${totalTens}개를 ${groups}묶음으로 나누면 한 묶음에 ${per}개씩이므로 ${totalTens * 10} ÷ ${groups} = ${ans}입니다.`,
          svg
        };
      }
    };

    // Generate (dividend, divisor, q, r) strictly matching each 2단원 eval_topic
    function genDivByTopic(topic, rng) {
      if (topic.includes('내림이 없는 (몇십)÷(몇)')) {
        const d = C.randInt(rng, 2, 4);
        const qT = C.randInt(rng, 1, Math.floor(9 / d));
        const a = qT * d * 10;
        return { a, b: d, q: qT * 10, r: 0 };
      }
      if (topic.includes('내림이 있는 (몇십)÷(몇)')) {
        const pool = [[30, 2], [50, 2], [70, 2], [90, 2], [60, 4], [70, 5], [80, 5], [90, 5], [90, 6], [60, 5]];
        const [a, b] = C.pick(rng, pool);
        return { a, b, q: a / b, r: 0 };
      }
      if (topic.includes('내림이 없는 (몇십몇)÷(몇)')) {
        const b = C.randInt(rng, 2, 4);
        const qt = C.randInt(rng, 1, Math.floor(9 / b));
        const qo = C.randInt(rng, 1, Math.floor(9 / b));
        const a = (qt * 10 + qo) * b;
        return { a, b, q: qt * 10 + qo, r: 0 };
      }
      if (topic.includes('내림이 없고 나머지가 있는 (몇십몇)÷(몇)')) {
        const b = C.randInt(rng, 2, 4);
        const qt = C.randInt(rng, 1, Math.floor(9 / b));
        const qo = C.randInt(rng, 1, Math.floor(8 / b));
        const r = C.randInt(rng, 1, b - 1);
        const a = (qt * 10 + qo) * b + r;
        if (Math.floor(a / 10) % b === 0) return { a, b, q: qt * 10 + qo, r };
        return { a: qt * b * 10 + qo * b + r, b, q: qt * 10 + qo, r };
      }
      if (topic.includes('내림이 있는 (몇십몇)÷(몇)')) {
        const b = C.randInt(rng, 2, 6);
        let q = C.randInt(rng, 12, Math.floor(99 / b));
        let a = q * b;
        // Ensure borrow in tens digit
        for (let k = 0; k < 20 && Math.floor(a / 10) % b === 0; k++) {
          q = C.randInt(rng, 12, Math.floor(99 / b));
          a = q * b;
        }
        return { a, b, q, r: 0 };
      }
      if (topic.includes('내림이 있고 나머지가 있는 (몇십몇)÷(몇)')) {
        const b = C.randInt(rng, 3, 7);
        const q = C.randInt(rng, 12, Math.floor(95 / b));
        const r = C.randInt(rng, 1, b - 1);
        return { a: q * b + r, b, q, r };
      }
      if (topic.includes('나머지가 없는 (세 자리 수)÷(한 자리 수)')) {
        const b = C.randInt(rng, 2, 9);
        const q = C.randInt(rng, Math.ceil(105 / b), Math.floor(990 / b));
        return { a: q * b, b, q, r: 0 };
      }
      // 나머지가 있는 (세 자리 수)÷(한 자리 수) or 계산이 맞는지 확인하기
      const b = C.randInt(rng, 3, 9);
      const q = C.randInt(rng, Math.ceil(110 / b), Math.floor(950 / b));
      const r = C.randInt(rng, 1, b - 1);
      return { a: q * b + r, b, q, r };
    }

    function generateNonImage(m, rng, idx) {
      const qText = m.question_text || '';
      const d = genDivByTopic(m.eval_topic, rng);

      // 1. 계산이 맞는지 확인하기 (verification)
      if (m.eval_topic.includes('확인')) {
        const b = C.randInt(rng, 3, 9);
        const q = C.randInt(rng, 12, 35);
        const r = C.randInt(rng, 1, b - 1);
        const a = b * q + r;
        if (idx % 2 === 0) {
          const correct = `${b}×${q}=${b * q}, ${b * q}+${r}=${a}`;
          const mc = C.makeMC(rng, correct, [
            `${b}×${r}=${b * r}, ${b * r}+${q}=${b * r + q}`,
            `${q}×${r}=${q * r}, ${q * r}+${b}=${q * r + b}`,
            `${b}×${q + 1}=${b * (q + 1)}, ${b * (q + 1)}-${r}=${b * (q + 1) - r}`,
            `${b}×${q}=${b * q}, ${b * q}-${r}=${b * q - r}`
          ]);
          return {
            ...mc,
            question: `나눗셈 ${a} ÷ ${b} = ${q}…${r}의 계산이 맞는지 확인하는 식으로 알맞은 것은 어느 것인가요?`,
            solution: `나눗셈의 확인식은 (나누는 수)×(몫)+(나머지)=(나누어지는 수)이므로 ${b}×${q}=${b * q}, ${b * q}+${r}=${a}입니다.`
          };
        } else {
          return {
            type: 'short',
            question: `어떤 수를 ${b}로 나누었더니 몫이 ${q}이고 나머지가 ${r}이었습니다. 어떤 수는 얼마인가요?`,
            answer: String(a),
            solution: `어떤 수는 ${b}×${q}+${r} = ${b * q}+${r} = ${a}입니다.`
          };
        }
      }

      // 2. Remainder property / largest possible remainder
      if (qText.includes('나머지가 될 수') || qText.includes('가장 큰 나머지')) {
        const b = C.randInt(rng, 4, 9);
        const aBase = C.randInt(rng, 12, 85);
        return {
          type: 'short',
          question: `나눗셈 □ ÷ ${b}에서 나머지가 될 수 있는 수 중 가장 큰 수는 얼마인가요?`,
          answer: String(b - 1),
          solution: `나머지는 나누는 수(${b})보다 항상 작아야 하므로 가장 큰 나머지는 ${b - 1}입니다.`
        };
      }

      // 3. Word problem / 활용
      if (m.domain === '문제해결' || qText.includes('몇 명') || qText.includes('몇 봉지') || qText.includes('몇 개')) {
        const item = C.pick(rng, ['사탕', '구슬', '연필', '쿠키', '귤', '공책']);
        const unit = item === '연필' ? '자루' : (item === '공책' ? '권' : '개');
        if (d.r === 0) {
          return {
            type: 'short',
            question: `${item} ${d.a}${unit}를 ${d.b}명에게 똑같이 나누어 주려고 합니다. 한 사람에게 몇 ${unit}씩 줄 수 있나요? (숫자만 입력)`,
            answer: String(d.q),
            solution: `${d.a} ÷ ${d.b} = ${d.q}이므로 한 사람에게 ${d.q}${unit}씩 줄 수 있습니다.`
          };
        } else {
          const askNeedAll = (idx % 3 === 0);
          if (askNeedAll) {
            const ans = d.q + 1;
            return {
              type: 'short',
              question: `${item} ${d.a}${unit}를 한 상자에 ${d.b}${unit}씩 모두 담으려면 상자는 최소 몇 개 필요한가요? (숫자만 입력)`,
              answer: String(ans),
              solution: `${d.a} ÷ ${d.b} = ${d.q}…${d.r}이므로 남은 ${d.r}${unit}를 담을 상자 1개가 더 필요하여 모두 ${d.q}+1 = ${ans}개 필요합니다.`
            };
          } else {
            const mc = C.makeMC(rng, `${d.q}봉지, 남는 것 ${d.r}${unit}`, [
              `${d.q - 1}봉지, 남는 것 ${d.r}${unit}`,
              `${d.q + 1}봉지, 남는 것 ${d.r}${unit}`,
              `${d.q}봉지, 남는 것 ${d.r === 1 ? 2 : d.r - 1}${unit}`,
              `${d.q}봉지, 남는 것 ${d.b - d.r === d.r ? d.r + 1 : d.b - d.r}${unit}`
            ]);
            return {
              ...mc,
              question: `${item} ${d.a}${unit}를 한 봉지에 ${d.b}${unit}씩 담으면 몇 봉지가 되고 몇 ${unit}가 남나요?`,
              solution: `${d.a} ÷ ${d.b} = ${d.q}…${d.r}이므로 ${d.q}봉지가 되고 ${d.r}${unit}가 남습니다.`
            };
          }
        }
      }

      // 4. Comparison of quotients or remainders
      if (qText.includes('몫이 가장') || qText.includes('나머지가 가장') || qText.includes('나누어떨어지는')) {
        if (qText.includes('나누어떨어지는')) {
          const b0 = C.randInt(rng, 3, 8);
          const q0 = C.randInt(rng, 14, 45);
          const correct = `${q0 * b0} ÷ ${b0}`;
          const dists = [];
          for (let k = 1; dists.length < 4; k++) {
            const bk = C.randInt(rng, 3, 8);
            const qk = C.randInt(rng, 14, 45);
            const rk = C.randInt(rng, 1, bk - 1);
            const expr = `${qk * bk + rk} ÷ ${bk}`;
            if (expr !== correct && !dists.includes(expr)) dists.push(expr);
          }
          const mc = C.makeMC(rng, correct, dists);
          return {
            ...mc,
            question: `다음 나눗셈 중 나누어떨어지는 것은 어느 것인가요?`,
            solution: `${q0 * b0} ÷ ${b0} = ${q0}으로 나머지가 0이므로 나누어떨어집니다.`
          };
        }
        const pairs = [];
        const qs = new Set();
        let tries = 0;
        while (pairs.length < 5 && tries < 60) {
          tries++;
          const x = tries <= 30 ? genDivByTopic(m.eval_topic, rng) : (() => {
            const b = C.randInt(rng, 2, 9);
            const q = C.randInt(rng, 11, 45);
            return { a: q * b, b, q, r: 0 };
          })();
          if (!qs.has(x.q)) {
            qs.add(x.q);
            pairs.push(x);
          }
        }
        const askMax = !qText.includes('작은');
        const target = askMax
          ? pairs.reduce((best, p) => p.q > best.q ? p : best, pairs[0])
          : pairs.reduce((best, p) => p.q < best.q ? p : best, pairs[0]);
        const mc = C.makeMC(rng, `${target.a} ÷ ${target.b}`, pairs.filter(p => p !== target).map(p => `${p.a} ÷ ${p.b}`));
        return {
          ...mc,
          question: `다음 중 몫이 가장 ${askMax ? '큰' : '작은'} 나눗셈은 어느 것인가요?`,
          solution: pairs.map(p => `${p.a}÷${p.b}=${p.q}${p.r ? '…' + p.r : ''}`).join(', ') + `이므로 몫이 가장 ${askMax ? '큰' : '작은'} 것은 ${target.a} ÷ ${target.b}입니다.`
        };
      }

      // 5. Reasoning / wrong calculation
      if (m.domain === '추론' && idx % 2 === 0) {
        const b = C.randInt(rng, 3, 8);
        const q = C.randInt(rng, 12, 30);
        const a = b * q;
        const wrong = a * b;
        return {
          type: 'short',
          question: `어떤 수를 ${b}로 나누어야 할 것을 잘못하여 ${b}를 곱했더니 ${wrong}이 되었습니다. 바르게 계산한 몫은 얼마인가요?`,
          answer: String(q),
          solution: `어떤 수는 ${wrong} ÷ ${b} = ${a}입니다. 따라서 바르게 계산하면 ${a} ÷ ${b} = ${q}입니다.`
        };
      }

      // 6. Standard division (short for exact or MC for quotient+remainder)
      if (d.r === 0) {
        if (idx % 3 === 0) {
          const mc = C.makeNumMC(rng, d.q, { step: 1 });
          return {
            ...mc,
            question: `${d.a} ÷ ${d.b}의 몫으로 알맞은 것은 어느 것인가요?`,
            solution: `${d.a} ÷ ${d.b} = ${d.q}입니다.`
          };
        }
        return {
          type: 'short',
          question: `다음을 계산하세요.\n${d.a} ÷ ${d.b} = □`,
          answer: String(d.q),
          solution: `${d.a} ÷ ${d.b} = ${d.q}입니다.`
        };
      } else {
        if (idx % 2 === 0) {
          const correct = `${d.q}…${d.r}`;
          const mc = C.makeMC(rng, correct, [
            `${d.q + 1}…${d.r}`,
            `${Math.max(1, d.q - 1)}…${d.r}`,
            `${d.q}…${d.r === 1 ? 2 : d.r - 1}`,
            `${d.q + 1}…${d.r === 1 ? 2 : d.r - 1}`
          ]);
          return {
            ...mc,
            question: `${d.a} ÷ ${d.b}의 계산 결과로 알맞은 것은 어느 것인가요?`,
            solution: `${d.a} ÷ ${d.b} = ${d.q}…${d.r}입니다. (${d.b}×${d.q}+${d.r}=${d.a})`
          };
        } else {
          const askRem = (idx % 4 === 1);
          return {
            type: 'short',
            question: `(${d.a} ÷ ${d.b})를 계산했을 때, ${askRem ? '나머지는' : '몫은'} 얼마인가요?`,
            answer: String(askRem ? d.r : d.q),
            solution: `${d.a} ÷ ${d.b} = ${d.q}…${d.r}이므로 ${askRem ? '나머지는' : '몫은'} ${askRem ? d.r : d.q}입니다.`
          };
        }
      }
    }

    return u2Meta.map((m, idx) => ({
      id: m.id,
      unit: m.unit,
      unit_name: m.unit_name,
      difficulty: m.difficulty,
      eval_topic: m.eval_topic,
      has_svg: m.img_ids.length > 0,
      img_ids: m.img_ids,
      generate(seed) {
        const rng = C.createRng(seed, m.id);
        const body = IMG_HANDLERS[m.id] ? IMG_HANDLERS[m.id](m, rng) : generateNonImage(m, rng, idx);
        const out = {
          id: m.id,
          unit: m.unit,
          difficulty: m.difficulty,
          type: body.type,
          question: body.question,
          answer: String(body.answer),
          solution: body.solution
        };
        if (body.type === 'mc') out.choices = body.choices;
        if (body.svg) out.svg = body.svg;
        return out;
      }
    }));
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = buildUnit2;
  if (globalScope) globalScope.buildUnit2 = buildUnit2;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  const buildUnit3 = loadMod(function(module, exports) {
/* 초3 2학기 3단원(원) 동적 문제 생성기 — 전체 75문항 (그림 49문항 + 비그림 26문항)
 * QR 자동채점 규격: mc(①~⑤) 또는 short(5글자 이하)
 */
(function (globalScope) {
  'use strict';

  function buildUnit3(C, PT32, metaList) {
    const u3Meta = metaList.filter(m => m.unit === '3단원');

    const IMG_HANDLERS = {
      '3-2_수학_3단원_기본1_Q01': (m, rng) => {
        const labels = C.shuffle(rng, ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ']);
        const centerLabel = labels[2];
        const points = [
          { gx: 4, gy: 1, label: labels[0], dx: 0, dy: -13 },
          { gx: 1, gy: 4, label: labels[1], dx: -13, dy: 0 },
          { gx: 4, gy: 4, label: labels[2], dx: 0, dy: -13 },
          { gx: 7, gy: 4, label: labels[3], dx: 13, dy: 0 },
          { gx: 4, gy: 6, label: labels[4], dx: 0, dy: -13 }
        ];
        const svg = PT32.render('IMG_289', { gridN: 8, rCells: 3, points });
        const mc = C.makeMC(rng, `점 ${centerLabel}`, labels.filter(l => l !== centerLabel).map(l => `점 ${l}`));
        return {
          ...mc,
          question: `그림에서 원의 중심은 어느 점인가요?`,
          solution: `원의 한가운데에 있는 점인 점 ${centerLabel}이 원의 중심입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q02': (m, rng) => {
        const rotDeg = C.pick(rng, [0, 30, 60, 90]);
        const svg = PT32.render('IMG_290', { labels: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], centerLabel: 'ㅇ', rotDeg });
        const mc = C.makeMC(rng, '선분 ㄴㄹ', ['선분 ㄱㄹ', '선분 ㄱㄴ', '선분 ㅇㄷ', '선분 ㄷㄹ']);
        return {
          ...mc,
          question: `원을 똑같이 둘로 나누는 선분(지름)을 찾아보세요.`,
          solution: `원의 중심 ㅇ을 지나며 원 위의 두 점을 잇는 선분 ㄴㄹ이 원의 지름으로, 원을 똑같이 둘로 나눕니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q03': (m, rng) => {
        const r = C.randInt(rng, 62, 76);
        const svg = PT32.render('IMG_291', { r, strokeWidth: 1.8 });
        const mc = C.makeMC(rng, '반지름', ['지름', '원의 중심', '둘레', '직각']);
        return {
          ...mc,
          question: `그림의 원에서 원의 중심과 원 위의 한 점을 이은 선분을 무엇이라고 하나요?`,
          solution: `원의 중심과 원 위의 한 점을 이은 선분을 원의 반지름이라고 합니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q04': (m, rng) => {
        const r = C.randInt(rng, 4, 12);
        const d = r * 2;
        const c1 = d - 2, c2 = d - 1;
        const askDiam = C.randInt(rng, 0, 1) === 1;
        const svg = PT32.render('IMG_292', { topChord: `${c1} cm`, rLabel: `${r} cm`, botChord: `${c2} cm` });
        return {
          type: 'short',
          question: `그림을 보고 원의 ${askDiam ? '지름' : '반지름'}은 몇 cm인지 구하세요. (숫자만 입력)`,
          answer: String(askDiam ? d : r),
          solution: `원의 중심과 원 위의 점을 이은 반지름은 ${r} cm이고, 지름은 반지름의 2배이므로 ${r}×2 = ${d} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q05': (m, rng) => {
        const angle = C.pick(rng, [35, 45, 55]);
        const svg = PT32.render('IMG_293', { labels: ['ㄱ', 'ㄴ', 'ㄷ'], centerLabel: 'ㅇ', topHalfAngle: angle });
        const mc = C.makeMC(rng, '선분 ㄱㄷ', ['선분 ㄱㅇ', '선분 ㄴㅇ', '선분 ㄷㅇ', '선분 ㅇㄱ']);
        return {
          ...mc,
          question: `점 ㅇ이 원의 중심일 때, 선분의 길이가 나머지와 다른 하나는 어느 것인가요?`,
          solution: `선분 ㄱㅇ, 선분 ㄴㅇ, 선분 ㄷㅇ은 모두 원의 반지름으로 길이가 같지만, 선분 ㄱㄷ은 원의 중심을 지나지 않는 선분으로 길이가 다릅니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q06': (m, rng) => {
        const r = C.randInt(rng, 3, 12);
        const d = r * 2;
        const svg = PT32.render('IMG_294', { dLabel: `${d} cm`, labels: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], centerLabel: 'ㅇ', a1: -145, a2: -55 });
        const mc = C.makeNumMC(rng, r, { unit: 'cm', step: 1, distractors: [d, r + 1, r + 2, Math.max(1, r - 1)] });
        return {
          ...mc,
          question: `원의 지름이 ${d} cm일 때, 선분 ㄴㅇ의 길이는 몇 cm인가요?`,
          solution: `선분 ㄴㅇ은 원의 반지름이므로 지름의 반인 ${d} ÷ 2 = ${r} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q08': (m, rng) => {
        const count = C.pick(rng, [2, 3]);
        const d = C.randInt(rng, 6, 18) * 2;
        const svg = PT32.render('IMG_295', { count, heightLabel: `${d} cm` });
        return {
          type: 'short',
          question: `크기가 같은 원 ${count}개를 직사각형 안에 꼭 맞게 그렸습니다. 한 원의 반지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(d / 2),
          solution: `직사각형의 세로 길이 ${d} cm가 한 원의 지름과 같으므로 반지름은 ${d} ÷ 2 = ${d / 2} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q09': (m, rng) => {
        const r1 = C.randInt(rng, 4, 9);
        const r2 = C.randInt(rng, 2, r1 - 1);
        const ans = r1 + r2;
        const svg = PT32.render('IMG_296', { r1, r2, label1: 'ㄱ', label2: 'ㄴ' });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: 1, distractors: [r1, r2, r1 - r2, ans + 2] });
        return {
          ...mc,
          question: `점 ㄱ과 점 ㄴ이 각각 원의 중심이고 두 원이 맞닿아 있을 때, 선분 ㄱㄴ의 길이는 몇 cm인가요?`,
          solution: `선분 ㄱㄴ은 두 원의 반지름을 합한 길이이므로 ${r1} + ${r2} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q10': (m, rng) => {
        const subCount = C.pick(rng, [2, 3]);
        const smallR = C.randInt(rng, 3, 9);
        const bigD = smallR * 2 * subCount;
        const svg = PT32.render('IMG_297', { orientation: C.pick(rng, ['vertical', 'horizontal']), subCount });
        return {
          type: 'short',
          question: `큰 원의 지름이 ${bigD} cm이고 그 안에 크기가 같은 작은 원 ${subCount}개가 꼭 맞게 들어 있습니다. 작은 원 한 개의 반지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(smallR),
          solution: `작은 원 한 개의 지름은 ${bigD} ÷ ${subCount} = ${smallR * 2} cm이므로 반지름은 ${smallR * 2} ÷ 2 = ${smallR} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q12': (m, rng) => {
        const d = C.randInt(rng, 4, 12) * 2;
        const ans = d * 2; // center ㄱ to center ㄷ across 3 tangent equal circles = r + d + r = 2d
        const svg = PT32.render('IMG_298', { dLabel: `${d} cm`, labels: ['ㄱ', 'ㄴ', 'ㄷ'] });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: 2, distractors: [d, d + d / 2, d * 3, ans + 4] });
        return {
          ...mc,
          question: `지름이 ${d} cm인 크기가 같은 세 원이 나란히 맞닿아 있을 때, 선분 ㄱㄷ의 길이는 몇 cm인가요?`,
          solution: `한 원의 반지름은 ${d / 2} cm입니다. 선분 ㄱㄷ은 (반지름)+(지름)+(반지름) = ${d / 2}+${d}+${d / 2} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q13': (m, rng) => {
        // UNIQUE/전략 A -> varied target radius & palette
        const targetR = C.randInt(rng, 2, 4);
        const wrongR = targetR === 4 ? 3 : targetR + 1;
        const correctFirst = C.randInt(rng, 0, 1) === 0;
        const rA = correctFirst ? targetR : wrongR;
        const rB = correctFirst ? wrongR : targetR;
        const svgA = PT32.render('IMG_299', { needleCm: 0, pencilCm: rA, maxCm: 5, accent: '#2563eb', pencilColor: '#ea580c' });
        const svgB = PT32.render('IMG_300', { needleCm: 0, pencilCm: rB, maxCm: 5, accent: '#2563eb', pencilColor: '#ea580c' });
        const svg = PT32.combineSVGs([svgA, svgB], 16);
        const ans = correctFirst ? '가' : '나';
        const mc = C.makeMC(rng, ans === '가' ? '왼쪽 그림' : '오른쪽 그림', [
          ans === '가' ? '오른쪽 그림' : '왼쪽 그림',
          '둘 다 맞음',
          '둘 다 틀림',
          '알 수 없음'
        ]);
        return {
          ...mc,
          question: `반지름이 ${targetR} cm인 원을 그리기 위해 컴퍼스를 바르게 벌린 그림은 어느 쪽인가요?`,
          solution: `컴퍼스의 침을 0에 맞추고 연필심을 ${targetR} cm 눈금에 맞춘 ${correctFirst ? '왼쪽' : '오른쪽'} 그림이 바르게 벌린 것입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q14': (m, rng) => {
        const r = C.randInt(rng, 4, 14);
        const d = r * 2;
        const svg = PT32.render('IMG_301', { dLabel: `${d} cm`, angleDeg: C.pick(rng, [0, 30, 45]) });
        return {
          type: 'short',
          question: `지름이 ${d} cm인 그림과 같은 원을 컴퍼스로 그릴 때, 컴퍼스의 침과 연필심 사이의 거리는 몇 cm로 벌려야 하나요? (숫자만 입력)`,
          answer: String(r),
          solution: `컴퍼스는 원의 반지름만큼 벌려야 하므로 ${d} ÷ 2 = ${r} cm만큼 벌려야 합니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q16': (m, rng) => {
        const radii = C.pick(rng, [[25, 50, 75], [20, 40, 60, 80]]);
        const svg = PT32.render('IMG_302', { radii, strokeWidth: 1.6 });
        const mc = C.makeNumMC(rng, 1, { unit: '군데', min: 1, step: 1, distractors: [2, 3, 4, 5] });
        return {
          ...mc,
          question: `그림과 같이 중심이 같은 동심원 모양을 그릴 때, 컴퍼스의 침을 꽂아야 할 곳은 모두 몇 군데인가요?`,
          solution: `모든 원의 중심이 한 점으로 같으므로 컴퍼스의 침은 1군데에만 꽂으면 됩니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본1_Q18': (m, rng) => {
        const s1 = PT32.render('IMG_303', { radii: [20, 32, 46] });
        const s2 = PT32.render('IMG_304', { count: 3, r: 38, stepRatio: 1.15 });
        const s3 = PT32.render('IMG_305', { radii: [24, 46, 70], strokeWidth: 2.2 });
        const svg = PT32.combineSVGs([s1, s2, s3], 14);
        const mc = C.makeMC(rng, '가운데 그림', ['왼쪽 그림', '오른쪽 그림', '왼쪽과 오른쪽', '세 그림 모두']);
        return {
          ...mc,
          question: `원의 중심을 옮겨 가며 반지름이 같은 원을 그린 모양은 어느 것인가요?`,
          solution: `왼쪽과 오른쪽 그림은 중심이 같고 반지름이 커지는 원이며, 가운데 그림이 원의 중심을 옮겨 가며 반지름이 같은 원을 그린 모양입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q01': (m, rng) => {
        const svg = PT32.render('IMG_307', { angleDeg: C.pick(rng, [0, 30, -30]) });
        const mc = C.makeMC(rng, '원의 중심, 원의 반지름', [
          '원의 중심, 원의 지름',
          '원의 반지름, 원의 지름',
          '원의 지름, 원의 중심',
          '원의 꼭짓점, 원의 변'
        ]);
        return {
          ...mc,
          question: `그림의 원에서 가운데 점과, 그 점에서 원 위의 한 점을 이은 선분을 차례대로 알맞게 말한 것은 어느 것인가요?`,
          solution: `가운데 점은 원의 중심, 원의 중심과 원 위의 한 점을 이은 선분은 원의 반지름입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q03': (m, rng) => {
        const s1 = PT32.render('IMG_308', { angleDeg: C.pick(rng, [0, 20, -20]), centerLabel: 'ㅇ' });
        const s2 = PT32.render('IMG_309', { angleDeg: -45, centerLabel: 'ㅇ' });
        const s3 = PT32.render('IMG_310', { offsetRatio: -0.42, centerLabel: 'ㅇ' });
        const svg = PT32.combineSVGs([s1, s2, s3], 14);
        const mc = C.makeMC(rng, '첫 번째 그림', ['두 번째 그림', '세 번째 그림', '첫 번째와 두 번째', '두 번째와 세 번째']);
        return {
          ...mc,
          question: `점 ㅇ이 원의 중심일 때, 원의 반지름을 바르게 나타낸 그림은 어느 것인가요?`,
          solution: `원의 반지름은 원의 중심 ㅇ과 원 위의 한 점을 이은 선분이므로 첫 번째 그림이 바르게 나타낸 것입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q04': (m, rng) => {
        const r = C.randInt(rng, 4, 11);
        const ans = r * 2;
        const svg = PT32.render('IMG_311', { rLabel: `${r} cm`, centerLabel: 'ㅇ' });
        const mc = C.makeNumMC(rng, ans, { step: 1, distractors: [r, ans - 2, ans - 1, ans + 1] });
        return {
          ...mc,
          question: `한 원에서 반지름의 길이가 ${r} cm일 때, 그림의 두 빈칸(반지름)에 들어갈 수의 합은 얼마인가요?`,
          solution: `한 원에서 반지름은 모두 ${r} cm로 같으므로 두 빈칸에 들어갈 수의 합은 ${r} + ${r} = ${ans}입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q07': (m, rng) => {
        const count = C.pick(rng, [3, 4]);
        const r = C.randInt(rng, 3, 8);
        // Overlapping equal circles where each next center is on the previous circle's edge: total width = (count + 1) * r
        const ans = (count + 1) * r;
        const svg = PT32.render('IMG_312', { count, leftLabel: 'ㄱ', rightLabel: 'ㄴ' });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: r, distractors: [count * r, (count + 2) * r, count * 2 * r, ans + 2] });
        return {
          ...mc,
          question: `반지름이 ${r} cm인 크기가 같은 원 ${count}개를 이웃한 원의 중심을 지나도록 겹쳐 그렸습니다. 선분 ㄱㄴ의 길이는 몇 cm인가요?`,
          solution: `선분 ㄱㄴ은 반지름이 모두 ${count + 1}번 이어진 길이이므로 ${r} × ${count + 1} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q08': (m, rng) => {
        const subCount = C.pick(rng, [2, 3, 4]);
        const smallR = C.randInt(rng, 3, 8);
        const bigD = smallR * 2 * subCount;
        const svg = PT32.render('IMG_313', { subCount });
        const mc = C.makeNumMC(rng, smallR, { unit: 'cm', step: 1, distractors: [smallR * 2, smallR + 1, smallR + 2, Math.max(1, smallR - 1)] });
        return {
          ...mc,
          question: `큰 원의 지름이 ${bigD} cm이고 그 안에 크기가 같은 작은 원 ${subCount}개가 일렬로 맞닿아 있을 때, 작은 원 한 개의 반지름은 몇 cm인가요?`,
          solution: `작은 원 한 개의 지름은 ${bigD} ÷ ${subCount} = ${smallR * 2} cm이므로 반지름은 ${smallR * 2} ÷ 2 = ${smallR} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q09': (m, rng) => {
        const r = C.randInt(rng, 4, 12);
        const side = r * 2;
        const perim = side * 4;
        const svg = PT32.render('IMG_314', { rLabel: `${r} cm`, dir: C.pick(rng, ['right', 'left']) });
        return {
          type: 'short',
          question: `정사각형 안에 반지름이 ${r} cm인 원이 꼭 맞게 들어 있습니다. 정사각형의 네 변의 길이의 합은 몇 cm인가요? (숫자만 입력)`,
          answer: String(perim),
          solution: `정사각형의 한 변의 길이는 원의 지름과 같으므로 ${r}×2 = ${side} cm입니다. 네 변의 길이의 합은 ${side}×4 = ${perim} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q10': (m, rng) => {
        const smallD = C.randInt(rng, 3, 8) * 2;
        const smallR = smallD / 2;
        const bigR = smallR * 2;
        // ㄱ-ㄴ = smallR + bigR, ㄴ-ㄷ = bigR + smallR (or sum = 2*(bigR + smallR) or bigR + 2*smallR depending on layout)
        // In IMG_315: 3 circles (small-big-small or big-small-small): let's check ㄱㄴ + ㄴㄷ = (rBig + rSmall) + (rSmall + rSmall)?
        // Original: smallD=6 (smallR=3, bigR=6), answer is ③. Let's compute exact center-to-center: rBig+rSmall = 9, plus rBig+rSmall = 18 or rBig+rSmall = 9
        const ans = bigR + smallR * 2; // smallR + bigR = 3+6=9, wait let's state explicitly in question!
        const sumAns = (bigR + smallR) + (bigR + smallR);
        const svg = PT32.render('IMG_315', { rBig: 48, rSmall: 24, labels: ['ㄱ', 'ㄴ', 'ㄷ'], mirror: false });
        const mc = C.makeNumMC(rng, bigR + smallR, { unit: 'cm', step: 1, distractors: [smallD, bigR * 2, smallR + bigR * 2, bigR] });
        return {
          ...mc,
          question: `점 ㄱ, ㄴ, ㄷ은 각각 원의 중심이고 큰 원의 지름은 작은 원의 지름의 2배입니다. 작은 원의 지름이 ${smallD} cm일 때, 큰 원과 작은 원의 중심 사이의 거리는 몇 cm인가요?`,
          solution: `작은 원의 반지름은 ${smallR} cm, 큰 원의 반지름은 ${bigR} cm이므로 두 원의 중심 사이의 거리는 ${bigR} + ${smallR} = ${bigR + smallR} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q12': (m, rng) => {
        const r = C.randInt(rng, 5, 13);
        const base = C.randInt(rng, r + 1, r * 2 - 2);
        const ans = r + r + base;
        const svg = PT32.render('IMG_316', { rLabel: `${r} cm`, baseLabel: `${base} cm`, labels: ['ㄱ', 'ㄴ', 'ㄷ'] });
        return {
          type: 'short',
          question: `점 ㄱ이 원의 중심일 때, 삼각형 ㄱㄴㄷ의 세 변의 길이의 합은 몇 cm인가요? (숫자만 입력)`,
          answer: String(ans),
          solution: `변 ㄱㄴ과 변 ㄱㄷ은 모두 원의 반지름이므로 ${r} cm입니다. 따라서 삼각형 ㄱㄴㄷ의 세 변의 길이의 합은 ${r}+${r}+${base} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q14': (m, rng) => {
        const r = C.randInt(rng, 3, 12);
        const svg = PT32.render('IMG_317', { rLabel: `${r} cm`, centerLabel: 'ㅇ', dir: 'right' });
        const mc = C.makeNumMC(rng, r, { unit: 'cm', step: 1, distractors: [r * 2, r + 2, Math.max(1, r - 2), r * 3] });
        return {
          ...mc,
          question: `그림과 같은 원을 컴퍼스로 그릴 때, 컴퍼스의 침과 연필심 사이를 몇 cm만큼 벌려야 하나요?`,
          solution: `컴퍼스의 벌린 길이는 원의 반지름과 같으므로 ${r} cm만큼 벌려야 합니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본2_Q15': (m, rng) => {
        const svg = PT32.render('IMG_318', { gridN: 8, radiusCells: 6, labels: ['ㄱ', 'ㄴ', 'ㄷ'] });
        const mc = C.makeMC(rng, '점 ㄱ', ['점 ㄴ', '점 ㄷ', '점 ㄴ과 점 ㄷ', '모두 맞음']);
        return {
          ...mc,
          question: `모눈종이 위의 곡선 모양을 컴퍼스로 그릴 때, 컴퍼스의 침이 꽂혔던 곳이 아닌 점은 어느 것인가요?`,
          solution: `곡선 위의 점인 점 ㄱ은 컴퍼스의 연필심이 지나간 곳이고, 중심 역할을 한 점 ㄴ, ㄷ에 컴퍼스의 침이 꽂혔습니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q03': (m, rng) => {
        const d = C.randInt(rng, 4, 15) * 2;
        const svg = PT32.render('IMG_321', { dLabel: `${d} cm`, labels: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'], angleDeg: 45 });
        const mc = C.makeNumMC(rng, d, { unit: 'cm', step: 2, distractors: [d / 2, d - 2, d + 2, d + 4] });
        return {
          ...mc,
          question: `선분 ㄴㄹ이 원의 지름이고 길이가 ${d} cm일 때, 또 다른 지름인 선분 ㄱㄷ의 길이는 몇 cm인가요?`,
          solution: `한 원에서 지름의 길이는 모두 같으므로 선분 ㄱㄷ의 길이도 ${d} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q04': (m, rng) => {
        const r = C.randInt(rng, 4, 11);
        const d = r * 2;
        const chord = r + 2;
        const svg = PT32.render('IMG_322', { dLabel: `${d} cm`, rLabel: `${r} cm`, chordLabel: `${chord} cm` });
        const mc = C.makeNumMC(rng, r, { unit: 'cm', step: 1, distractors: [chord, d, d + 2, r + 3] });
        return {
          ...mc,
          question: `그림에서 이 원의 반지름은 몇 cm인가요?`,
          solution: `원의 중심과 원 위의 한 점을 이은 선분인 반지름의 길이는 ${r} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q05': (m, rng) => {
        const r = C.randInt(rng, 3, 12);
        const d = r * 2;
        const svg = PT32.render('IMG_323', { rLabel: `${r} cm` });
        return {
          type: 'short',
          question: `반지름이 ${r} cm인 원에서 지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(d),
          solution: `원의 지름은 반지름의 2배이므로 ${r} × 2 = ${d} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q08': (m, rng) => {
        const smallR = C.randInt(rng, 2, 7);
        const bigD = smallR * 4;
        const svg = PT32.render('IMG_325', { dLabel: `${bigD} cm`, labelBig: 'ㄱ', labelSmall: 'ㄴ', pos: C.pick(rng, ['bottom', 'top']) });
        const mc = C.makeNumMC(rng, smallR, { unit: 'cm', step: 1, distractors: [smallR * 2, smallR + 1, smallR + 2, Math.max(1, smallR - 1)] });
        return {
          ...mc,
          question: `큰 원의 지름이 ${bigD} cm이고 작은 원이 큰 원의 중심 ㄱ과 원 위에 꼭 맞게 그려져 있습니다. 선분 ㄱㄴ의 길이는 몇 cm인가요?`,
          solution: `큰 원의 반지름은 ${bigD} ÷ 2 = ${smallR * 2} cm이고 이것이 작은 원의 지름이므로, 선분 ㄱㄴ(작은 원의 반지름)은 ${smallR * 2} ÷ 2 = ${smallR} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q09': (m, rng) => {
        const r = C.randInt(rng, 3, 9);
        const side = r * 2;
        const perim = side * 4; // wait: in IMG_326 distLabel is center-to-center or r; let's sync with distLabel!
        // Original: distLabel='4 cm', answer ⑤ 24 cm -> 6 * 4 = 24 cm (2x1 rectangle or 2 circles: width=2*4=8, height=4 -> (8+4)*2 = 24!)
        const dist = C.randInt(rng, 3, 9);
        const rectPerim = dist * 6;
        const svg = PT32.render('IMG_326', { distLabel: `${dist} cm` });
        const mc = C.makeNumMC(rng, rectPerim, { unit: 'cm', step: 2, distractors: [dist * 4, dist * 5, rectPerim - 2, rectPerim + 2] });
        return {
          ...mc,
          question: `크기가 같은 두 원이 직사각형 안에 꼭 맞게 들어 있고, 두 원의 중심 사이의 거리가 ${dist} cm입니다. 이 직사각형의 네 변의 길이의 합은 몇 cm인가요?`,
          solution: `한 원의 지름이 ${dist} cm이므로 직사각형의 세로는 ${dist} cm, 가로는 ${dist}×2 = ${dist * 2} cm입니다. 네 변의 길이의 합은 (${dist * 2}+${dist})×2 = ${rectPerim} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q11': (m, rng) => {
        const r = C.randInt(rng, 3, 10);
        const ans = r * 6;
        const svg = PT32.render('IMG_327', { r: 42, inverted: C.randInt(rng, 0, 1) === 1 });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: r, distractors: [r * 3, r * 4, r * 5, r * 7] });
        return {
          ...mc,
          question: `반지름이 ${r} cm인 크기가 같은 원 3개가 서로 맞닿아 있습니다. 세 원의 중심을 이어 만든 삼각형의 세 변의 길이의 합은 몇 cm인가요?`,
          solution: `삼각형의 한 변의 길이는 반지름의 2배인 ${r * 2} cm이므로, 세 변의 길이의 합은 ${r * 2} × 3 = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q12': (m, rng) => {
        const r = C.randInt(rng, 4, 14);
        const side = r * 2;
        const svg = PT32.render('IMG_328', { sideLabel: `${side} cm` });
        return {
          type: 'short',
          question: `한 변의 길이가 ${side} cm인 정사각형 안에 꼭 맞게 들어 있는 원의 반지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(r),
          solution: `원의 지름이 정사각형의 한 변의 길이인 ${side} cm와 같으므로 원의 반지름은 ${side} ÷ 2 = ${r} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본3_Q15': (m, rng) => {
        // UNIQUE/전략 A -> varied pencilCm & colors
        const r = C.randInt(rng, 2, 4);
        const svg = PT32.render('IMG_329', { needleCm: 0, pencilCm: r, maxCm: 5, accent: '#059669', pencilColor: '#7c3aed' });
        return {
          type: 'short',
          question: `컴퍼스를 그림과 같이 벌려서 원을 그렸습니다. 그려진 원의 지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(r * 2),
          solution: `컴퍼스를 벌린 길이(반지름)가 ${r} cm이므로 그려진 원의 지름은 ${r} × 2 = ${r * 2} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q01': (m, rng) => {
        const svg = PT32.render('IMG_332', { centerLabel: 'ㅇ', arrowColor: '#2563eb', radiusAngle: C.pick(rng, [35, 48, 60]) });
        const mc = C.makeMC(rng, '지름', ['반지름', '원의 중심', '삼각형', '직선']);
        return {
          ...mc,
          question: `원의 중심 ㅇ을 지나며 원 위의 두 점을 이은 가장 긴 선분을 무엇이라고 하나요?`,
          solution: `원의 중심을 지나며 원 위의 두 점을 이은 선분은 원의 지름입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q02': (m, rng) => {
        const svg = PT32.render('IMG_333', { centerLabel: 'ㅇ', rotDeg: C.pick(rng, [0, 30]) });
        const mc = C.makeMC(rng, '선분 ㄹㅁ과 선분 ㅂㅅ', ['선분 ㄱㄴ', '선분 ㄴㅁ', '선분 ㅇㄷ', '선분 ㄱㄹ']);
        return {
          ...mc,
          question: `점 ㅇ이 원의 중심일 때, 원의 지름을 나타내는 선분을 바르게 짝지은 것은 어느 것인가요?`,
          solution: `원의 중심 ㅇ을 지나면서 원 위의 두 점을 이은 선분이 지름입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q03': (m, rng) => {
        const r = C.randInt(rng, 3, 12);
        const svg = PT32.render('IMG_334', { rLabel: `${r} cm`, centerLabel: 'ㅇ' });
        return {
          type: 'short',
          question: `점 ㅇ이 원의 중심이고 반지름이 ${r} cm일 때, 다른 반지름의 길이는 몇 cm인가요? (숫자만 입력)`,
          answer: String(r),
          solution: `한 원에서 반지름의 길이는 모두 같으므로 ${r} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q04': (m, rng) => {
        const r = C.randInt(rng, 4, 11);
        const d = r * 2;
        const chord = d - 3;
        const svg = PT32.render('IMG_335', { dLabel: `${d} cm`, rLabel: `${r} cm`, chordLabel: `${chord} cm`, centerLabel: 'ㅇ' });
        const mc = C.makeNumMC(rng, d, { unit: 'cm', step: 1, distractors: [r, chord, d + 2, d + 4] });
        return {
          ...mc,
          question: `그림에서 원의 지름은 몇 cm인가요?`,
          solution: `원의 중심 ㅇ을 지나는 선분인 지름의 길이는 ${d} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q06': (m, rng) => {
        const r1 = C.randInt(rng, 3, 8);
        const r2 = C.randInt(rng, 3, 8);
        const s1 = PT32.render('IMG_336', { chordLabel: `${Math.max(3, r1 * 2 - 3)} cm`, rLabel: `${r1} cm` });
        const s2 = PT32.render('IMG_337', { rLabel: `${r2} cm`, chordLabel: `${Math.max(3, r2 * 2 - 3)} cm` });
        const svg = PT32.combineSVGs([s1, s2], 16);
        const ans = r1 * 2 + r2 * 2;
        return {
          type: 'short',
          question: `왼쪽 원과 오른쪽 원의 지름의 합은 몇 cm인가요? (숫자만 입력)`,
          answer: String(ans),
          solution: `왼쪽 원의 지름은 ${r1}×2 = ${r1 * 2} cm, 오른쪽 원의 지름은 ${r2}×2 = ${r2 * 2} cm이므로 합은 ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q09': (m, rng) => {
        const r1 = C.randInt(rng, 4, 9);
        const r2 = C.randInt(rng, 5, 11);
        const ans = (r1 + r2) * 2;
        const svg = PT32.render('IMG_338', { r1, r2, labels: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'] });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: 2, distractors: [r1 + r2, r1 * 2, r2 * 2, ans + 4] });
        return {
          ...mc,
          question: `점 ㄱ과 점 ㄴ은 각각 반지름이 ${r1} cm, ${r2} cm인 두 원의 중심입니다. 선분 ㄷㄹ의 길이는 몇 cm인가요?`,
          solution: `선분 ㄷㄹ은 두 원의 지름의 합과 같으므로 (${r1}×2) + (${r2}×2) = ${r1 * 2} + ${r2 * 2} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q10': (m, rng) => {
        const count = C.pick(rng, [3, 4, 5]);
        const r = C.randInt(rng, 2, 7);
        const ans = count * r * 2;
        const svg = PT32.render('IMG_339', { count, rLabel: `${r} cm` });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', step: 2, distractors: [count * r, ans - r, ans + r, ans + 2 * r] });
        return {
          ...mc,
          question: `직사각형 안에 반지름이 ${r} cm인 원 ${count}개를 겹치지 않게 나란히 그렸습니다. 이 직사각형의 가로는 몇 cm인가요?`,
          solution: `한 원의 지름은 ${r}×2 = ${r * 2} cm이고 ${count}개가 나란히 있으므로 가로는 ${r * 2}×${count} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q11': (m, rng) => {
        const r = C.randInt(rng, 6, 15);
        const chord = C.randInt(rng, r + 1, r * 2 - 2);
        const perim = r * 2 + chord;
        const svg = PT32.render('IMG_340', { chordLabel: `${chord} cm`, labels: ['ㄱ', 'ㄴ'], centerLabel: 'ㅇ' });
        return {
          type: 'short',
          question: `점 ㅇ이 원의 중심이고 삼각형 ㄱㅇㄴ의 세 변의 길이의 합이 ${perim} cm입니다. 변 ㅇㄱ의 길이는 몇 cm인가요? (숫자만 입력)`,
          answer: String(r),
          solution: `변 ㅇㄱ과 변 ㅇㄴ은 모두 원의 반지름으로 길이가 같습니다. 따라서 변 ㅇㄱ의 길이는 (${perim} - ${chord}) ÷ 2 = ${r} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q12': (m, rng) => {
        const subCount = C.pick(rng, [5, 6, 7]);
        const smallR = C.randInt(rng, 2, 6);
        const bigD = smallR * 2 * subCount;
        const svg = PT32.render('IMG_341', { subCount });
        return {
          type: 'short',
          question: `지름이 ${bigD} cm인 큰 원 안에 크기가 같은 작은 원 ${subCount}개를 나란히 맞닿게 그렸습니다. 작은 원 한 개의 반지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(smallR),
          solution: `작은 원 한 개의 지름은 ${bigD} ÷ ${subCount} = ${smallR * 2} cm이므로 반지름은 ${smallR * 2} ÷ 2 = ${smallR} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q13': (m, rng) => {
        // UNIQUE/전략 A -> varied target cm
        const target = C.pick(rng, [2, 3]);
        const svg = PT32.render('IMG_345', { needleCm: 0, pencilCm: target, maxCm: 4, accent: '#0284c7', pencilColor: '#dc2626' });
        const mc = C.makeNumMC(rng, target * 2, { unit: 'cm', step: 1, distractors: [target, target * 2 + 1, target * 2 - 1, target + 2] });
        return {
          ...mc,
          question: `그림과 같이 컴퍼스를 벌려 그린 원의 지름은 몇 cm인가요?`,
          solution: `컴퍼스의 침이 0, 연필심이 ${target} cm 눈금에 있으므로 반지름은 ${target} cm이고 지름은 ${target}×2 = ${target * 2} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q14': (m, rng) => {
        const r = C.randInt(rng, 3, 12);
        const d = r * 2;
        const svg = PT32.render('IMG_347', { dLabel: `${d} cm`, angleDeg: C.pick(rng, [30, 45, 60]) });
        const mc = C.makeNumMC(rng, r, { unit: 'cm', step: 1, distractors: [d, r + 2, Math.max(1, r - 2), r + 4] });
        return {
          ...mc,
          question: `그림과 같은 원을 그리려면 컴퍼스를 몇 cm만큼 벌려야 하나요?`,
          solution: `원의 지름이 ${d} cm이므로 반지름인 ${d} ÷ 2 = ${r} cm만큼 벌려야 합니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q16': (m, rng) => {
        const svg = PT32.render('IMG_348', { gridN: 8, flipY: C.randInt(rng, 0, 1) === 1 });
        const mc = C.makeNumMC(rng, 3, { unit: '군데', min: 1, step: 1, distractors: [1, 2, 4, 5] });
        return {
          ...mc,
          question: `그림의 모양을 컴퍼스로 그리기 위하여 컴퍼스의 침을 꽂아야 할 곳은 모두 몇 군데인가요?`,
          solution: `서로 다른 중심을 가진 원(또는 호)이 3개이므로 컴퍼스의 침을 꽂아야 할 곳은 3군데입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본4_Q19': (m, rng) => {
        const s1 = PT32.render('IMG_350', { radiiCells: [1, 2, 3] });
        const s2 = PT32.render('IMG_351', { count: 4, radiusCells: 2.5, stepCells: 2.5 });
        const svg = PT32.combineSVGs([s1, s2], 14);
        const mc = C.makeMC(rng, '오른쪽 그림', ['왼쪽 그림', '둘 다 맞음', '둘 다 틀림', '알 수 없음']);
        return {
          ...mc,
          question: `원의 중심을 반지름만큼 옮겨 가고 반지름의 길이는 변하지 않게 그린 모양은 어느 쪽인가요?`,
          solution: `왼쪽은 중심이 같고 반지름이 커지는 모양이고, 오른쪽이 중심을 반지름만큼 옮겨 가며 같은 크기의 원을 그린 모양입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본5_Q01': (m, rng) => {
        const svg = PT32.render('IMG_352', { showLabels: true });
        const mc = C.makeMC(rng, '㉢', ['㉠', '㉡', '㉣', '㉤']);
        return {
          ...mc,
          question: `그림에서 원의 중심을 찾아 기호를 고르세요.`,
          solution: `원의 정가운데에 위치한 점 ㉢이 원의 중심입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본5_Q02': (m, rng) => {
        const svg = PT32.render('IMG_353', { r: C.randInt(rng, 64, 76), strokeWidth: 2.2 });
        const mc = C.makeMC(rng, '무수히 많이 그을 수 있습니다.', [
          '1개만 그을 수 있습니다.',
          '2개만 그을 수 있습니다.',
          '4개만 그을 수 있습니다.',
          '10개만 그을 수 있습니다.'
        ]);
        return {
          ...mc,
          question: `그림과 같은 한 원에서 지름은 모두 몇 개 그을 수 있나요?`,
          solution: `한 원에서 원의 중심을 지나는 지름은 무수히 많이 그을 수 있습니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본5_Q03': (m, rng) => {
        const r = C.randInt(rng, 3, 12);
        const svg = PT32.render('IMG_354', { rLabel: `${r} cm` });
        return {
          type: 'short',
          question: `그림의 원에서 한 반지름이 ${r} cm일 때, 다른 반지름의 길이는 몇 cm인가요? (숫자만 입력)`,
          answer: String(r),
          solution: `한 원에서 모든 반지름의 길이는 같으므로 ${r} cm입니다.`,
          svg
        };
      },
      '3-2_수학_3단원_기본5_Q06': (m, rng) => {
        const r = C.randInt(rng, 2, 7);
        // IMG_356: nested/tangent circles with radiusVal -> big diameter = r * 4 (2 small circles across)
        const bigD = r * 4;
        const svg = PT32.render('IMG_356', { radiusVal: r, unit: 'cm', showCenterDots: true });
        return {
          type: 'short',
          question: `작은 원의 반지름이 ${r} cm일 때, 큰 원의 지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(bigD),
          solution: `작은 원의 지름은 ${r}×2 = ${r * 2} cm이고, 큰 원의 지름은 작은 원 지름의 2배이므로 ${r * 2}×2 = ${bigD} cm입니다.`,
          svg
        };
      }
    };

    // Non-image items in 3단원 (26 items): circle properties, radius/diameter conversions, compass, comparisons
    function generateNonImage(m, rng, idx) {
      const topic = m.eval_topic;
      const q = m.question_text || '';

      if (q.includes('컴퍼스') || topic.includes('컴퍼스')) {
        const r = C.randInt(rng, 3, 12);
        const d = r * 2;
        if (idx % 2 === 0) {
          return {
            type: 'short',
            question: `컴퍼스를 사용하여 지름이 ${d} cm인 원을 그리려고 합니다. 컴퍼스의 침과 연필심 사이를 몇 cm로 벌려야 하나요? (숫자만 입력)`,
            answer: String(r),
            solution: `컴퍼스는 원의 반지름만큼 벌려야 하므로 ${d} ÷ 2 = ${r} cm만큼 벌려야 합니다.`
          };
        }
        return {
          type: 'short',
          question: `컴퍼스를 ${r} cm만큼 벌려 원을 그렸습니다. 이 원의 지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(d),
          solution: `반지름이 ${r} cm이므로 지름은 ${r} × 2 = ${d} cm입니다.`
        };
      }

      if (q.includes('가장 큰 원') || q.includes('가장 작은 원') || q.includes('크기를 비교')) {
        const askBig = !q.includes('작은');
        const specs = [
          { text: `반지름이 ${C.randInt(rng, 4, 8)} cm인 원` },
          { text: `지름이 ${C.randInt(rng, 5, 10) * 2} cm인 원` },
          { text: `반지름이 ${C.randInt(rng, 9, 13)} cm인 원` },
          { text: `지름이 ${C.randInt(rng, 11, 14) * 2} cm인 원` },
          { text: `컴퍼스를 ${C.randInt(rng, 3, 7)} cm 벌려 그린 원` }
        ];
        // Compute distinct diameters cleanly
        const radii = C.pickDistinct(rng, [4, 5, 6, 7, 8, 9, 10, 11, 12, 13], 5);
        const items = [
          { r: radii[0], label: `반지름이 ${radii[0]} cm인 원` },
          { r: radii[1], label: `지름이 ${radii[1] * 2} cm인 원` },
          { r: radii[2], label: `반지름이 ${radii[2]} cm인 원` },
          { r: radii[3], label: `지름이 ${radii[3] * 2} cm인 원` },
          { r: radii[4], label: `컴퍼스를 ${radii[4]} cm 벌려 그린 원` }
        ];
        const target = askBig
          ? items.reduce((a, b) => a.r > b.r ? a : b)
          : items.reduce((a, b) => a.r < b.r ? a : b);
        const mc = C.makeMC(rng, target.label, items.filter(x => x !== target).map(x => x.label));
        return {
          ...mc,
          question: `다음 중 크기가 가장 ${askBig ? '큰' : '작은'} 원은 어느 것인가요?`,
          solution: `반지름을 비교하면 각각 ${items.map(x => `${x.r} cm`).join(', ')}이므로 가장 ${askBig ? '큰' : '작은'} 원은 ${target.label}(반지름 ${target.r} cm)입니다.`
        };
      }

      if (q.includes('바르게 설명') || q.includes('잘못 설명') || q.includes('성질')) {
        const askWrong = idx % 2 === 0;
        if (askWrong) {
          const mc = C.makeMC(rng, '한 원에서 지름은 1개뿐입니다.', [
            '한 원에서 반지름의 길이는 모두 같습니다.',
            '한 원에서 지름은 반지름의 2배입니다.',
            '지름은 원을 똑같이 둘로 나눕니다.',
            '지름은 원 안에 그을 수 있는 가장 긴 선분입니다.'
          ]);
          return {
            ...mc,
            question: `원의 성질에 대한 설명으로 잘못된 것은 어느 것인가요?`,
            solution: `한 원에서 지름은 원의 중심을 지나도록 무수히 많이 그을 수 있습니다.`
          };
        } else {
          const mc = C.makeMC(rng, '지름은 원 안에 그을 수 있는 가장 긴 선분입니다.', [
            '반지름은 지름의 2배입니다.',
            '한 원의 반지름은 길이가 서로 다를 수 있습니다.',
            '한 원에서 원의 중심은 여러 개입니다.',
            '컴퍼스를 지름만큼 벌려서 원을 그립니다.'
          ]);
          return {
            ...mc,
            question: `원에 대한 설명으로 옳은 것은 어느 것인가요?`,
            solution: `지름은 원의 중심을 지나며 원 안에 그을 수 있는 가장 긴 선분입니다.`
          };
        }
      }

      // Radius <-> Diameter calculation or square/rectangle paper cutting
      if (idx % 3 === 0) {
        const w = C.randInt(rng, 10, 24) * 2;
        const h = C.randInt(rng, 5, w / 2 - 1) * 2;
        return {
          type: 'short',
          question: `가로가 ${w} cm, 세로가 ${h} cm인 직사각형 모양의 종이에서 가장 큰 원을 오려 내려고 합니다. 이 원의 반지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(h / 2),
          solution: `가장 큰 원의 지름은 짧은 변인 ${h} cm와 같으므로 반지름은 ${h} ÷ 2 = ${h / 2} cm입니다.`
        };
      } else {
        const r = C.randInt(rng, 4, 25);
        const askR = idx % 2 === 0;
        return {
          type: 'short',
          question: askR
            ? `지름이 ${r * 2} cm인 원의 반지름은 몇 cm인가요? (숫자만 입력)`
            : `반지름이 ${r} cm인 원의 지름은 몇 cm인가요? (숫자만 입력)`,
          answer: String(askR ? r : r * 2),
          solution: askR
            ? `반지름은 지름의 반이므로 ${r * 2} ÷ 2 = ${r} cm입니다.`
            : `지름은 반지름의 2배이므로 ${r} × 2 = ${r * 2} cm입니다.`
        };
      }
    }

    return u3Meta.map((m, idx) => ({
      id: m.id,
      unit: m.unit,
      unit_name: m.unit_name,
      difficulty: m.difficulty,
      eval_topic: m.eval_topic,
      has_svg: m.img_ids.length > 0,
      img_ids: m.img_ids,
      generate(seed) {
        const rng = C.createRng(seed, m.id);
        const body = IMG_HANDLERS[m.id] ? IMG_HANDLERS[m.id](m, rng) : generateNonImage(m, rng, idx);
        const out = {
          id: m.id,
          unit: m.unit,
          difficulty: m.difficulty,
          type: body.type,
          question: body.question,
          answer: String(body.answer),
          solution: body.solution
        };
        if (body.type === 'mc') out.choices = body.choices;
        if (body.svg) out.svg = body.svg;
        return out;
      }
    }));
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = buildUnit3;
  if (globalScope) globalScope.buildUnit3 = buildUnit3;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  const buildUnit4 = loadMod(function(module, exports) {
/* 초3 2학기 4단원(분수) 동적 문제 생성기 — 전체 90문항 (그림 27문항 + 비그림 63문항)
 * QR 자동채점 규격: mc(①~⑤) 또는 short(5글자 이하)
 */
(function (globalScope) {
  'use strict';

  function buildUnit4(C, PT32, metaList) {
    const u4Meta = metaList.filter(m => m.unit === '4단원');

    function renderDigitCards(digits, rng) {
      const col = C.pick(rng, ['#16A34A', '#2563EB', '#D97706', '#7C3AED']);
      const svgs = digits.map((d, i) =>
        i % 2 === 0
          ? PT32.render('IMG_110', { value: d, borderColor: col })
          : PT32.render('IMG_280', { digit: String(d), stroke: col })
      );
      return PT32.combineSVGs(svgs, 10);
    }

    const IMG_HANDLERS = {
      '3-2_수학_4단원_기본1_Q01': (m, rng) => {
        const groups = C.pick(rng, [3, 4, 5]);
        const per = 4; // rows=2, cols=2
        const total = groups * per;
        const k = C.randInt(rng, 1, groups - 1);
        const svg = PT32.render('IMG_357', { groups, rows: 2, cols: 2, fill: C.pick(rng, ['#facc15', '#93c5fd', '#86efac']) });
        return {
          type: 'short',
          question: `${total}개를 ${per}개씩 묶으면 모두 ${groups}묶음이 됩니다. ${k * per}개는 전체의 얼마인지 분수로 나타내세요. (예: 2/3)`,
          answer: `${k}/${groups}`,
          solution: `전체 ${total}개를 ${per}개씩 묶은 ${groups}묶음 중 ${k * per}개는 ${k}묶음이므로 전체의 ${k}/${groups}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본1_Q06': (m, rng) => {
        const parts = C.pick(rng, [8, 12]);
        const den = 4;
        const num = C.randInt(rng, 1, 3);
        const ans = (parts / den) * num;
        const svg = PT32.render('IMG_358', { parts, shaded: 0, fill: '#fde047' });
        return {
          type: 'short',
          question: `전체 ${parts}칸의 ${num}/${den}만큼 색칠하려고 합니다. 색칠해야 하는 칸은 몇 칸인가요? (숫자만 입력)`,
          answer: String(ans),
          solution: `${parts}칸을 ${den}묶음으로 똑같이 나누면 1묶음은 ${parts / den}칸이므로 ${num}/${den}만큼은 ${parts / den}×${num} = ${ans}칸입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본1_Q08': (m, rng) => {
        // UNIQUE/전략 B -> varied object, total length, fraction, accent color
        const den = C.pick(rng, [3, 4, 5, 6]);
        const unitLen = C.randInt(rng, 2, 5);
        const total = den * unitLen;
        const num = C.randInt(rng, 1, den - 1);
        const ans = unitLen * num;
        const obj = C.pick(rng, ['색연필', '리본', '종이띠', '끈']);
        const svg = PT32.render('IMG_359', {
          badge: '조건',
          prefix: `내 ${obj}은 ${total} cm의`,
          num,
          den,
          suffix: '만큼이야!',
          accent: C.pick(rng, ['#059669', '#7c3aed', '#0284c7'])
        });
        const mc = C.makeNumMC(rng, ans, { unit: 'cm', min: 1, step: unitLen, distractors: [unitLen, total, ans + unitLen, Math.max(1, ans - unitLen)] });
        return {
          ...mc,
          question: `그림의 설명에 알맞은 ${obj}의 길이는 몇 cm인가요?`,
          solution: `${total} cm를 ${den}등분하면 한 부분은 ${unitLen} cm이므로 ${num}/${den}만큼은 ${unitLen}×${num} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본1_Q11': (m, rng) => {
        const digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9], 3);
        // Any 3 distinct digits a<b<c form 3 improper fractions: b/a, c/a, c/b (numerator > denominator)
        const s = digits.slice().sort((a, b) => a - b);
        const svg = renderDigitCards(digits, rng);
        const mc = C.makeNumMC(rng, 3, { unit: '개', min: 1, step: 1, distractors: [1, 2, 4, 6] });
        return {
          ...mc,
          question: `주어진 3장의 숫자 카드 중에서 2장을 골라 만들 수 있는 가분수는 모두 몇 개인가요?`,
          solution: `분자가 분모보다 큰 가분수는 ${s[1]}/${s[0]}, ${s[2]}/${s[0]}, ${s[2]}/${s[1]}로 모두 3개입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본1_Q19': (m, rng) => {
        const den = C.pick(rng, [4, 5, 6]);
        const digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== den), 4);
        const maxD = Math.max(...digits);
        const finalMax = maxD > den ? maxD : den + 2;
        const usedDigits = digits.map(d => d === maxD ? finalMax : d);
        const big = Math.max(...usedDigits);
        const whole = Math.floor(big / den);
        const rem = big % den;
        const svg = renderDigitCards(usedDigits, rng);
        const ansStr = rem === 0 ? `${whole}` : `${whole}과 ${rem}/${den}`;
        const mc = C.makeMC(rng, ansStr, [
          `${whole}과 ${(rem + 1) % den || 1}/${den}`,
          `${whole + 1}과 ${rem || 1}/${den}`,
          `${big}/${den}`,
          `${Math.max(1, whole - 1)}과 ${rem || 1}/${den}`
        ]);
        return {
          ...mc,
          question: `4장의 숫자 카드 중에서 한 장을 분자로 사용하여 분모가 ${den}인 가장 큰 가분수를 만들고 대분수(또는 자연수)로 나타내었을 때 알맞은 것은 어느 것인가요?`,
          solution: `가장 큰 수 ${big}을 분자로 하면 ${big}/${den}이고, 이를 대분수로 나타내면 ${ansStr}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q01': (m, rng) => {
        const count = C.pick(rng, [3, 4, 5]);
        const s1 = PT32.render('IMG_360', { count, fill: '#facc15' });
        const s2 = PT32.render('IMG_361', { rows: count, cols: count, fill: '#facc15' });
        const svg = PT32.combineSVGs([s1, s2], 14);
        return {
          type: 'short',
          question: `부분(왼쪽)은 전체(오른쪽)를 똑같이 ${count}부분으로 나눈 것 중의 1부분입니다. 부분은 전체의 얼마인지 분수로 나타내세요. (예: 1/3)`,
          answer: `1/${count}`,
          solution: `전체를 똑같이 ${count}부분으로 나눈 것 중 1부분이므로 전체의 1/${count}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q03': (m, rng) => {
        const cols = C.pick(rng, [6, 8, 9]);
        const rows = 2;
        const total = rows * cols;
        const num = C.randInt(rng, 2, cols - 2);
        const ans = rows * num;
        const svg = PT32.render('IMG_362', { rows, cols, shaded: 0, fill: '#93c5fd' });
        return {
          type: 'short',
          question: `전체 ${total}칸 중 ${num}/${cols}만큼 색칠하려면 모두 몇 칸을 색칠해야 하나요? (숫자만 입력)`,
          answer: String(ans),
          solution: `${total}을 똑같이 ${cols}묶음으로 나누면 1묶음은 ${rows}칸이므로 ${num}/${cols}만큼은 ${rows}×${num} = ${ans}칸입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q06': (m, rng) => {
        const maxVal = C.pick(rng, [12, 15, 18]);
        const den = 3;
        const num = C.pick(rng, [1, 2]);
        const ans = (maxVal / den) * num;
        const svg = PT32.render('IMG_363', { maxVal, step: 1, unit: '(cm)', barFill: '#93c5fd' });
        return {
          type: 'short',
          question: `수직선을 보고 ${maxVal} cm의 ${num}/${den}은 몇 cm인지 구하세요. (숫자만 입력)`,
          answer: String(ans),
          solution: `${maxVal} cm를 똑같이 ${den}부분으로 나누면 1부분은 ${maxVal / den} cm이므로 ${num}/${den}은 ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q12': (m, rng) => {
        const digits = C.pickDistinct(rng, [2, 3, 5, 7, 8, 9], 3);
        const s = digits.slice().sort((a, b) => a - b);
        const svg = renderDigitCards(digits, rng);
        const correct = `${s[2]}/${s[0]}`;
        const mc = C.makeMC(rng, correct, [
          `${s[0]}/${s[2]}`,
          `${s[1]}/${s[2]}`,
          `${s[0]}/${s[1]}`,
          `${s[1]}/${s[0]}`
        ]);
        return {
          ...mc,
          question: `3장의 숫자 카드 중 2장을 사용하여 만들 수 있는 가장 큰 가분수는 어느 것인가요?`,
          solution: `분자가 가장 크고 분모가 가장 작을 때 가장 큰 가분수가 되므로 ${s[2]}/${s[0]}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q13': (m, rng) => {
        const denom = C.pick(rng, [4, 5, 6]);
        const whole = C.randInt(rng, 1, 2);
        const rem = C.randInt(rng, 1, denom - 1);
        const shadedParts = whole * denom + rem;
        const svg = PT32.render('IMG_364', { count: whole + 1, denom, shadedParts, fill: '#9ca3af' });
        const correct = `${whole}과 ${rem}/${denom}`;
        const mc = C.makeMC(rng, correct, [
          `${whole}과 ${(rem % (denom - 1)) + 1 === rem ? rem - 1 || denom - 1 : (rem % (denom - 1)) + 1}/${denom}`,
          `${whole + 1}과 ${rem}/${denom}`,
          `${rem}과 ${whole}/${denom}`,
          `${shadedParts}/${denom + 1}`
        ]);
        return {
          ...mc,
          question: `색칠한 부분을 대분수로 바르게 나타낸 것은 어느 것인가요?`,
          solution: `완전히 색칠된 도형이 ${whole}개이고, 나머지가 ${denom}등분 중 ${rem}칸이므로 대분수로 ${correct}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q17': (m, rng) => {
        const denom = C.pick(rng, [4, 5]);
        const r1 = C.randInt(rng, 1, denom - 1);
        const r2 = C.randInt(rng, 1, denom - 1);
        const s1 = PT32.render('IMG_366', { bars: [denom, denom, r1], denom, fill: '#f87171' });
        const s2 = PT32.render('IMG_367', { bars: [denom, denom, r2], denom, fill: '#60a5fa' });
        const svg = PT32.combineSVGs([s1, s2], 16);
        const ans = r1 > r2 ? '>' : (r1 < r2 ? '<' : '=');
        return {
          type: 'short',
          question: `왼쪽 그림과 오른쪽 그림이 나타내는 분수의 크기를 비교하여 알맞은 부등호(>, <, =)를 쓰세요.`,
          answer: ans,
          solution: `왼쪽은 2와 ${r1}/${denom}, 오른쪽은 2와 ${r2}/${denom}이므로 왼쪽 ${ans} 오른쪽입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본2_Q20': (m, rng) => {
        // UNIQUE/전략 C -> theme swap places & names
        const den = C.pick(rng, [4, 5, 6]);
        const places = C.pickDistinct(rng, ['도서관', '미술관', '박물관', '서점', '수영장', '식물원'], 2);
        const [name] = C.pickTwoNames(rng);
        const lNum = C.randInt(rng, 1, den - 1);
        const rTotal = den + C.randInt(rng, 1, den - 1);
        const lTotal = den + lNum;
        const rFinal = rTotal === lTotal ? rTotal + 1 : rTotal;
        const svg = PT32.render('IMG_368', {
          leftName: places[0],
          midName: `${name}네 집`,
          rightName: places[1],
          leftDist: { whole: 1, num: lNum, den, unit: 'km' },
          rightDist: { whole: '', num: rFinal, den, unit: 'km' }
        });
        const closer = lTotal < rFinal ? places[0] : places[1];
        return {
          type: 'short',
          question: `그림을 보고 ${places[0]}과 ${places[1]} 중 ${name}네 집에서 더 가까운 곳의 이름을 쓰세요.`,
          answer: closer,
          solution: `${places[0]}까지의 거리는 1과 ${lNum}/${den} = ${lTotal}/${den} km이고, ${places[1]}까지의 거리는 ${rFinal}/${den} km이므로 더 가까운 곳은 ${closer}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본3_Q01': (m, rng) => {
        const groups = C.pick(rng, [5, 6, 7, 8]);
        const shadedGroups = C.randInt(rng, 1, groups - 1);
        const svg = PT32.render('IMG_369', { groups, perGroup: 2, shadedGroups, fill: '#4b5563' });
        const correct = `${shadedGroups}/${groups}`;
        const mc = C.makeMC(rng, correct, [
          `${(shadedGroups % (groups - 1)) + 1 === shadedGroups ? groups - shadedGroups : (shadedGroups % (groups - 1)) + 1}/${groups}`,
          `${groups - shadedGroups}/${groups}`,
          `${shadedGroups}/${groups + 1}`,
          `${shadedGroups}/${groups - 1}`
        ]);
        return {
          ...mc,
          question: `그림에서 색칠한 부분은 전체의 얼마인지 분수로 바르게 나타낸 것은 어느 것인가요?`,
          solution: `전체를 똑같이 ${groups}묶음으로 나눈 것 중 ${shadedGroups}묶음이 색칠되어 있으므로 ${correct}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본3_Q03': (m, rng) => {
        // UNIQUE/전략 A -> varied count, shape, color
        const count = C.pick(rng, [8, 10, 12]);
        const den = count === 10 ? 5 : 4;
        const num = C.randInt(rng, 1, den - 1);
        const ans = (count / den) * num;
        const svg = PT32.render('IMG_370', {
          count,
          shape: C.pick(rng, ['circle', 'square', 'diamond']),
          fill: '#059669',
          inner: '#d1fae5',
          stroke: '#065f46'
        });
        return {
          type: 'short',
          question: `그림의 도형 ${count}개의 ${num}/${den}은 몇 개인가요? (숫자만 입력)`,
          answer: String(ans),
          solution: `${count}개를 ${den}묶음으로 똑같이 나누면 1묶음에 ${count / den}개이므로 ${num}/${den}은 ${count / den}×${num} = ${ans}개입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본3_Q06': (m, rng) => {
        const arcDivs = C.pick(rng, [2, 4, 5]);
        const unitCm = 100 / arcDivs;
        const svg = PT32.render('IMG_371', { arcDivs, totalCm: 100, stepCm: 10 });
        const mc = C.makeNumMC(rng, unitCm, { unit: 'cm', step: 5, distractors: [unitCm * 2, unitCm + 10, Math.max(5, unitCm - 10), 100] });
        return {
          ...mc,
          question: `1 m(100 cm)를 똑같이 ${arcDivs}부분으로 나누었습니다. 1/${arcDivs} m는 몇 cm인가요?`,
          solution: `1 m = 100 cm이므로 1/${arcDivs} m는 100 ÷ ${arcDivs} = ${unitCm} cm입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본3_Q10': (m, rng) => {
        const denom = C.pick(rng, [5, 6, 7]);
        const rem = C.randInt(rng, 1, denom - 1);
        const totalNum = denom + rem;
        const svg = PT32.render('IMG_372', { bars: [denom, rem], denom, fill: '#f87171' });
        return {
          type: 'short',
          question: `색칠한 부분이 나타내는 가분수를 쓰세요. (예: 11/6)`,
          answer: `${totalNum}/${denom}`,
          solution: `1/${denom}이 ${denom}+${rem} = ${totalNum}개 있으므로 가분수로 ${totalNum}/${denom}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본3_Q12': (m, rng) => {
        const digits = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9], 4);
        // 4 distinct digits -> C(4,2) = 6 proper fractions
        const svg = renderDigitCards(digits, rng);
        const mc = C.makeNumMC(rng, 6, { unit: '개', min: 1, step: 1, distractors: [3, 4, 5, 8] });
        return {
          ...mc,
          question: `4장의 숫자 카드 중에서 2장을 사용하여 만들 수 있는 진분수는 모두 몇 개인가요?`,
          solution: `서로 다른 4장의 카드 중 2장을 뽑아 작은 수를 분자, 큰 수를 분모로 놓으면 모두 3+2+1 = 6개의 진분수를 만들 수 있습니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본3_Q17': (m, rng) => {
        const [n1, n2] = C.pickTwoNames(rng);
        const den = C.pick(rng, [6, 7, 8]);
        const num1 = C.randInt(rng, den + 2, den * 2 - 1);
        let num2 = C.randInt(rng, den + 2, den * 2 - 1);
        if (num2 === num1) num2 = num1 + 1;
        const s1 = PT32.render('IMG_373', { name: n1, num: num1, den, handleColor: '#65a30d' });
        const s2 = PT32.render('IMG_374', { name: n2, num: num2, den, handleColor: '#0284c7' });
        const svg = PT32.combineSVGs([s1, s2], 16);
        const winner = num1 > num2 ? n1 : n2;
        return {
          type: 'short',
          question: `두 친구 중 가지고 있는 줄넘기의 길이가 더 긴 사람의 이름을 쓰세요.`,
          answer: winner,
          solution: `${n1}는 ${num1}/${den} m, ${n2}는 ${num2}/${den} m입니다. 분모가 같으므로 분자가 더 큰 ${winner}의 줄넘기가 더 깁니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본4_Q01': (m, rng) => {
        const groups = C.pick(rng, [5, 6, 7, 8]);
        const shadedGroups = C.randInt(rng, 1, groups - 1);
        const svg = PT32.render('IMG_375', { groups, perGroup: 2, shadedGroups, fill: '#2563eb' });
        return {
          type: 'short',
          question: `그림에서 색칠한 부분을 분수로 나타내세요. (예: 3/7)`,
          answer: `${shadedGroups}/${groups}`,
          solution: `전체 ${groups}묶음 중 ${shadedGroups}묶음이 색칠되어 있으므로 ${shadedGroups}/${groups}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본4_Q06': (m, rng) => {
        const den = 6;
        const step = C.pick(rng, [4, 5, 6]);
        const maxVal = den * step;
        const num = C.randInt(rng, 1, den - 1);
        const ans = step * num;
        const svg = PT32.render('IMG_376', { maxVal, step, unit: '(cm)', barFill: '#fcd34d' });
        return {
          type: 'short',
          question: `그림을 보고 ${maxVal} cm의 ${num}/${den}은 몇 cm인지 구하세요. (숫자만 입력)`,
          answer: String(ans),
          solution: `${maxVal} cm를 똑같이 ${den}등분하면 한 칸이 ${step} cm이므로 ${num}/${den}은 ${step}×${num} = ${ans} cm입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본4_Q09': (m, rng) => {
        const denom = 5;
        const arrows = [1, 4, 6, 7, 9];
        const labels = ['㉠', '㉡', '㉢', '㉣', '㉤'];
        const pickIdx = C.randInt(rng, 0, 4);
        const targetNum = arrows[pickIdx];
        const svg = PT32.render('IMG_377', { maxInt: 2, denom, arrows, arrowColor: '#ef4444' });
        const mc = C.makeMC(rng, labels[pickIdx], labels.filter((_, i) => i !== pickIdx));
        return {
          ...mc,
          question: `수직선에서 가분수(또는 진분수) ${targetNum}/${denom}의 위치로 알맞은 기호는 어느 것인가요?`,
          solution: `0에서 1 사이가 ${denom}칸으로 나뉘어 있으므로 작은 눈금 한 칸은 1/${denom}입니다. 0에서 ${targetNum}칸째인 ${labels[pickIdx]}이 알맞습니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본4_Q13': (m, rng) => {
        const rem = C.randInt(rng, 1, 3);
        const shadedParts = 4 + rem;
        const svg = PT32.render('IMG_378', { count: 2, shadedParts, fill: '#facc15' });
        const correct = `1과 ${rem}/4`;
        const mc = C.makeMC(rng, correct, [
          `1과 ${(rem % 3) + 1}/4`,
          `2와 ${rem}/4`,
          `${C.josa(String(rem), '과/와')} 1/4`,
          `1과 ${rem}/5`,
          `1과 ${rem}/6`,
          `3과 ${rem}/4`
        ]);
        return {
          ...mc,
          question: `그림에서 색칠한 부분을 대분수로 바르게 나타낸 것은 어느 것인가요?`,
          solution: `전체 1개와 4등분 중 ${rem}칸이 색칠되어 있으므로 대분수로 1과 ${rem}/4입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본4_Q16': (m, rng) => {
        // 4 cards including 5: e.g. [2, 5, 6, 8] -> denom=5, numerator must be < 5 (only 2), whole can be 6 or 8 -> 2 mixed numbers
        const small = C.pick(rng, [1, 2, 3, 4]);
        const bigs = C.pickDistinct(rng, [6, 7, 8, 9], 2);
        const digits = C.shuffle(rng, [small, 5, bigs[0], bigs[1]]);
        const svg = renderDigitCards(digits, rng);
        const mc = C.makeNumMC(rng, 2, { unit: '개', min: 1, step: 1, distractors: [1, 3, 4, 6] });
        return {
          ...mc,
          question: `4장의 숫자 카드 중 3장을 사용하여 만들 수 있는 분모가 5인 대분수는 모두 몇 개인가요?`,
          solution: `분모가 5인 대분수는 분자가 5보다 작아야 하므로 분자는 ${small}만 가능합니다. 자연수 자리에 ${bigs[0]} 또는 ${bigs[1]}을 놓을 수 있으므로 ${bigs[0]}과 ${small}/5, ${bigs[1]}과 ${small}/5로 모두 2개입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본4_Q17': (m, rng) => {
        const denom = 3;
        const r1 = C.pick(rng, [1, 2]);
        const r2 = r1 === 1 ? 2 : 1;
        const s1 = PT32.render('IMG_379', { bars: [denom, r1], denom, fill: '#f87171' });
        const s2 = PT32.render('IMG_380', { bars: [denom, r2], denom, fill: '#60a5fa' });
        const svg = PT32.combineSVGs([s1, s2], 16);
        const ans = r1 > r2 ? '>' : '<';
        return {
          type: 'short',
          question: `왼쪽 그림과 오른쪽 그림이 나타내는 분수의 크기를 비교하여 알맞은 부등호(>, <, =)를 쓰세요.`,
          answer: ans,
          solution: `왼쪽은 1과 ${r1}/${denom}, 오른쪽은 1과 ${r2}/${denom}이므로 왼쪽 ${ans} 오른쪽입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본5_Q01': (m, rng) => {
        const cols = C.pick(rng, [4, 5, 6]);
        const shadedCols = C.randInt(rng, 1, cols - 1);
        const svg = PT32.render('IMG_381', { cols, rows: 3, shadedCols, fill: '#22c55e' });
        return {
          type: 'short',
          question: `그림에서 색칠한 부분을 분수로 나타내세요. (예: 3/5)`,
          answer: `${shadedCols}/${cols}`,
          solution: `전체를 세로로 똑같이 ${cols}묶음으로 나눈 것 중 ${shadedCols}묶음이 색칠되어 있으므로 ${shadedCols}/${cols}입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본5_Q02': (m, rng) => {
        // UNIQUE/전략 A -> varied total, shape, color
        const cols = C.pick(rng, [4, 6]);
        const rows = 2;
        const total = rows * cols;
        const den = 4;
        const num = C.randInt(rng, 1, 3);
        const ans = (total / den) * num;
        const svg = PT32.render('IMG_382', {
          rows,
          cols,
          shape: C.pick(rng, ['hexagon', 'circle', 'diamond']),
          fill: '#2563eb',
          inner: '#dbeafe',
          stroke: '#1e40af'
        });
        return {
          type: 'short',
          question: `그림의 도형 ${total}개의 ${num}/${den}은 몇 개인가요? (숫자만 입력)`,
          answer: String(ans),
          solution: `${total}개를 똑같이 ${den}묶음으로 나누면 1묶음은 ${total / den}개이므로 ${num}/${den}은 ${ans}개입니다.`,
          svg
        };
      },
      '3-2_수학_4단원_기본5_Q05': (m, rng) => {
        const denom = C.pick(rng, [7, 8, 9]);
        const a1 = C.randInt(rng, 1, Math.floor(denom / 2));
        const a2 = C.randInt(rng, a1 + 2, denom - 1);
        const askSecond = C.randInt(rng, 0, 1) === 1;
        const svg = PT32.render('IMG_383', { denom, arrows: [a1, a2], arrowColor: '#1e293b' });
        const target = askSecond ? a2 : a1;
        return {
          type: 'short',
          question: `수직선에서 ${askSecond ? '두 번째(오른쪽)' : '첫 번째(왼쪽)'} 화살표가 가리키는 분수를 쓰세요. (예: 2/9)`,
          answer: `${target}/${denom}`,
          solution: `0에서 1 사이가 ${denom}등분되어 있으므로 작은 눈금 1칸은 1/${denom}입니다. 따라서 ${target}/${denom}입니다.`,
          svg
        };
      }
    };

    // Non-image items in 4단원 (63 items)
    function generateNonImage(m, rng, idx) {
      const topic = m.eval_topic;

      if (topic.includes('분수로 나타내어 볼까요') || topic.includes('분수만큼은 얼마일까요')) {
        const den = C.pick(rng, [3, 4, 5, 6, 7, 8]);
        const unit = C.randInt(rng, 2, 6);
        const total = den * unit;
        const num = C.randInt(rng, 1, den - 1);
        const ans = unit * num;
        if (idx % 3 === 0) {
          const item = C.pick(rng, ['구슬', '사탕', '연필', '스티커', '초콜릿']);
          const uStr = item === '연필' ? '자루' : '개';
          return {
            type: 'short',
            question: `${item} ${total}${uStr}의 ${num}/${den}은 몇 ${uStr}인가요? (숫자만 입력)`,
            answer: String(ans),
            solution: `${total}을 ${den}묶음으로 똑같이 나누면 1묶음이 ${unit}${uStr}이므로 ${num}/${den}은 ${unit}×${num} = ${ans}${uStr}입니다.`
          };
        }
        return {
          type: 'short',
          question: `${total}의 ${num}/${den}은 얼마인가요?`,
          answer: String(ans),
          solution: `${total} ÷ ${den} = ${unit}, ${unit} × ${num} = ${ans}입니다.`
        };
      }

      if (topic.includes('진분수와 가분수')) {
        const den = C.randInt(rng, 4, 9);
        if (idx % 3 === 0) {
          // Pick proper fraction among improper ones
          const numP = C.randInt(rng, 1, den - 1);
          const correct = `${numP}/${den}`;
          const mc = C.makeMC(rng, correct, [
            `${den}/${den}`,
            `${den + 1}/${den}`,
            `${den + 2}/${den}`,
            `${den + 3}/${den}`
          ]);
          return {
            ...mc,
            question: `다음 분수 중 진분수는 어느 것인가요?`,
            solution: `진분수는 분자가 분모보다 작은 분수이므로 ${correct}입니다.`
          };
        } else if (idx % 3 === 1) {
          const mc = C.makeMC(rng, `${den}/${den}`, [
            `${den - 1}/${den}`,
            `${den - 2}/${den}`,
            `1/${den + 1}`,
            `2/${den + 1}`
          ]);
          return {
            ...mc,
            question: `다음 분수 중 가분수는 어느 것인가요?`,
            solution: `가분수는 분자가 분모와 같거나 분모보다 큰 분수이므로 ${den}/${den}입니다.`
          };
        } else {
          // Count natural numbers in □/den proper fraction
          return {
            type: 'short',
            question: `□/${den}이 진분수일 때, □ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요? (숫자만 입력)`,
            answer: String(den - 1),
            solution: `분자가 분모(${den})보다 작아야 하므로 1부터 ${den - 1}까지 모두 ${den - 1}개입니다.`
          };
        }
      }

      if (topic.includes('대분수')) {
        const den = C.randInt(rng, 3, 8);
        const whole = C.randInt(rng, 1, 4);
        const rem = C.randInt(rng, 1, den - 1);
        const imp = whole * den + rem;
        if (idx % 2 === 0) {
          // Improper -> Mixed (MC)
          const correct = `${whole}과 ${rem}/${den}`;
          const mc = C.makeMC(rng, correct, [
            `${whole + 1}과 ${rem}/${den}`,
            `${whole}과 ${(rem % (den - 1)) + 1 === rem ? (rem === 1 ? 2 : 1) : (rem % (den - 1)) + 1}/${den}`,
            `${Math.max(1, whole - 1)}과 ${rem}/${den}`,
            `${rem}과 ${whole}/${den}`
          ]);
          return {
            ...mc,
            question: `가분수 ${imp}/${den}을 대분수로 바르게 나타낸 것은 어느 것인가요?`,
            solution: `${imp} ÷ ${den} = ${whole}…${rem}이므로 대분수로 ${correct}입니다.`
          };
        } else {
          // Mixed -> Improper numerator (short)
          return {
            type: 'short',
            question: `대분수 ${whole}과 ${rem}/${den}을 가분수로 나타낼 때, 분자는 얼마인가요?`,
            answer: String(imp),
            solution: `${whole}×${den} + ${rem} = ${imp}이므로 가분수는 ${imp}/${den}이고 분자는 ${imp}입니다.`
          };
        }
      }

      // 분모가 같은 분수의 크기 비교
      const den = C.randInt(rng, 4, 9);
      const w1 = C.randInt(rng, 1, 3), r1 = C.randInt(rng, 1, den - 1);
      const n1 = w1 * den + r1;
      const n2 = C.randInt(rng, den + 1, 3 * den + den - 1);
      if (idx % 2 === 0) {
        const sym = n1 > n2 ? '>' : (n1 < n2 ? '<' : '=');
        return {
          type: 'short',
          question: `두 분수의 크기를 비교하여 ○ 안에 알맞은 부등호(>, <, =)를 써넣으세요.\n${w1}과 ${r1}/${den}  ○  ${n2}/${den}`,
          answer: sym,
          solution: `${w1}과 ${r1}/${den} = ${n1}/${den}이므로 ${n1}/${den} ${sym} ${n2}/${den}입니다.`
        };
      } else {
        // Largest among 5 fractions with same denominator
        const nums = C.pickDistinct(rng, Array.from({ length: den * 3 }, (_, i) => i + 2), 5);
        const maxN = Math.max(...nums);
        const fmt = n => n > den && n % den !== 0 && n % 2 === 0 ? `${Math.floor(n / den)}과 ${n % den}/${den}` : `${n}/${den}`;
        const mc = C.makeMC(rng, fmt(maxN), nums.filter(x => x !== maxN).map(fmt));
        return {
          ...mc,
          question: `다음 중 가장 큰 분수는 어느 것인가요?`,
          solution: `모두 가분수로 고쳐 분자를 비교하면 가장 큰 분자는 ${maxN}/${den} (${fmt(maxN)})입니다.`
        };
      }
    }

    return u4Meta.map((m, idx) => ({
      id: m.id,
      unit: m.unit,
      unit_name: m.unit_name,
      difficulty: m.difficulty,
      eval_topic: m.eval_topic,
      has_svg: m.img_ids.length > 0,
      img_ids: m.img_ids,
      generate(seed) {
        const rng = C.createRng(seed, m.id);
        const body = IMG_HANDLERS[m.id] ? IMG_HANDLERS[m.id](m, rng) : generateNonImage(m, rng, idx);
        const out = {
          id: m.id,
          unit: m.unit,
          difficulty: m.difficulty,
          type: body.type,
          question: body.question,
          answer: String(body.answer),
          solution: body.solution
        };
        if (body.type === 'mc') out.choices = body.choices;
        if (body.svg) out.svg = body.svg;
        return out;
      }
    }));
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = buildUnit4;
  if (globalScope) globalScope.buildUnit4 = buildUnit4;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  const buildUnit5 = loadMod(function(module, exports) {
/* 초3 2학기 5단원(들이와 무게) 동적 문제 생성기 — 전체 90문항 (그림 20문항 + 비그림 70문항)
 * QR 자동채점 규격: mc(①~⑤) 또는 short(5글자 이하)
 */
(function (globalScope) {
  'use strict';

  function buildUnit5(C, PT32, metaList) {
    const u5Meta = metaList.filter(m => m.unit === '5단원');

    function fmtL(totalMl) {
      const L = Math.floor(totalMl / 1000);
      const mL = totalMl % 1000;
      if (L === 0) return `${mL} mL`;
      if (mL === 0) return `${L} L`;
      return `${L} L ${mL} mL`;
    }
    function fmtKg(totalG) {
      const kg = Math.floor(totalG / 1000);
      const g = totalG % 1000;
      if (kg === 0) return `${g} g`;
      if (g === 0) return `${kg} kg`;
      return `${kg} kg ${g} g`;
    }

    const IMG_HANDLERS = {
      '3-2_수학_5단원_기본1_Q01': (m, rng) => {
        // UNIQUE/전략 C -> varied levels & container names
        const leftHigh = C.randInt(rng, 0, 1) === 1;
        const hi = C.pick(rng, [0.72, 0.78, 0.84]);
        const lo = C.pick(rng, [0.34, 0.40, 0.46]);
        const svg = PT32.render('IMG_384', { leftLevel: leftHigh ? hi : lo, rightLevel: leftHigh ? lo : hi });
        const ans = leftHigh ? '가' : '나';
        const mc = C.makeMC(rng, leftHigh ? '가 통이 더 많습니다.' : '나 통이 더 많습니다.', [
          leftHigh ? '나 통이 더 많습니다.' : '가 통이 더 많습니다.',
          '두 통의 들이가 같습니다.',
          '비교할 수 없습니다.',
          '물이 들어 있지 않습니다.'
        ]);
        return {
          ...mc,
          question: `가 통(왼쪽)과 나 통(오른쪽)에 물을 가득 채운 후 같은 모양의 그릇에 옮겨 담았습니다. 들이를 비교한 설명으로 알맞은 것은 어느 것인가요?`,
          solution: `물의 높이가 더 높은 ${ans} 통의 들이가 더 많습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본1_Q02': (m, rng) => {
        // UNIQUE/전략 C -> varied cup counts
        const c1 = C.randInt(rng, 3, 5);
        const diff = C.randInt(rng, 1, 3);
        const c2 = c1 + diff;
        const s1 = PT32.render('IMG_385', { cups: c1, cols: 3, waterLevel: 0.7 });
        const s2 = PT32.render('IMG_386', { cups: c2, cols: 3, waterLevel: 0.7 });
        const svg = PT32.combineSVGs([s1, s2], 16);
        return {
          type: 'short',
          question: `보리차 병(왼쪽)은 컵 ${c1}개, 식혜 병(오른쪽)은 컵 ${c2}개만큼 물이 들어갑니다. 식혜 병은 보리차 병보다 컵 몇 개만큼 더 많이 들어가나요? (숫자만 입력)`,
          answer: String(diff),
          solution: `${c2} - ${c1} = ${diff}이므로 컵 ${diff}개만큼 더 많이 들어갑니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본1_Q11': (m, rng) => {
        // UNIQUE/전략 A -> theme-swapped fruit pairs
        const pairs = [
          { light: { label: '자두', fill: '#c084fc', stroke: '#7e22ce', r: 24 }, heavy: { label: '멜론', fill: '#86efac', stroke: '#15803d', r: 44 } },
          { light: { label: '체리', fill: '#f87171', stroke: '#b91c1c', r: 22 }, heavy: { label: '호박', fill: '#fb923c', stroke: '#c2410c', r: 46 } },
          { light: { label: '키위', fill: '#a3e635', stroke: '#4d7c0f', r: 26 }, heavy: { label: '파인애플', fill: '#facc15', stroke: '#a16207', r: 45 } }
        ];
        const p = C.pick(rng, pairs);
        const swap = C.randInt(rng, 0, 1) === 1;
        const left = swap ? p.heavy : p.light;
        const right = swap ? p.light : p.heavy;
        const s1 = PT32.render('IMG_387', left);
        const s2 = PT32.render('IMG_388', right);
        const svg = PT32.combineSVGs([s1, s2], 16);
        return {
          type: 'short',
          question: `그림의 두 과일 중에서 더 무거운 것의 이름을 쓰세요.`,
          answer: p.heavy.label,
          solution: `${p.heavy.label}이 ${p.light.label}보다 더 무겁습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본1_Q12': (m, rng) => {
        // UNIQUE/전략 C -> varied items and coin counts
        const [i1, i2] = C.pick(rng, [['사과', '자두'], ['참외', '키위'], ['망고', '귤'], ['감', '살구']]);
        const c2 = C.randInt(rng, 10, 18);
        const diff = C.randInt(rng, 4, 12);
        const c1 = c2 + diff;
        const svg = PT32.render('IMG_389', { item1: i1, coins1: c1, item2: i2, coins2: c2 });
        const mc = C.makeNumMC(rng, diff, { unit: '개', min: 1, step: 1, distractors: [diff + 2, diff + 4, Math.max(1, diff - 2), c1 + c2] });
        return {
          ...mc,
          question: `그림을 보고 ${C.josa(i1, '은/는')} ${i2}보다 500원짜리 동전 몇 개만큼 더 무거운지 구하세요.`,
          solution: `${i1}는 동전 ${c1}개, ${i2}는 동전 ${c2}개와 무게가 같으므로 ${c1} - ${c2} = ${diff}개만큼 더 무겁습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본1_Q18': (m, rng) => {
        // UNIQUE/전략 B -> new names, item, weights
        const [n1, n2] = C.pickTwoNames(rng);
        const item = C.pick(rng, ['고구마', '감자', '사과', '배']);
        const w1 = C.randInt(rng, 25, 55) * 100;
        const add = C.randInt(rng, 3, 9) * 100;
        const ansG = w1 + add;
        const svg = PT32.render('IMG_390', {
          speaker1: n1,
          msg1: `난 ${item}를 ${fmtKg(w1)} 캤어.`,
          speaker2: n2,
          msg2: `난 너보다 ${add} g 더 많이 캤어.`
        });
        const mc = C.makeNumMC(rng, ansG, {
          step: 100,
          fmt: fmtKg,
          distractors: [ansG - 200, ansG - 100, ansG + 100, ansG + 200]
        });
        return {
          ...mc,
          question: `${C.josa(n2, '이가/가')} 캔 ${item}의 무게는 얼마인가요?`,
          solution: `${fmtKg(w1)} + ${add} g = ${fmtKg(ansG)}입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본2_Q01': (m, rng) => {
        // UNIQUE/전략 C
        const [a, b] = C.pick(rng, [['컵', '주전자'], ['대접', '냄비'], ['국자', '비커']]);
        const svg = PT32.render('IMG_391', { topLabel: a, botLabel: b, fillLevel: C.pick(rng, [0.38, 0.45, 0.52]) });
        return {
          type: 'short',
          question: `${a}에 물을 가득 채운 후 ${b}에 전부 옮겨 담았더니 남는 공간이 있었습니다. 들이가 더 적은 것은 무엇인가요?`,
          answer: a,
          solution: `${a}의 물을 모두 옮겨 담아도 ${b}가 가득 차지 않았으므로 들이가 더 적은 것은 ${a}입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본2_Q02': (m, rng) => {
        // UNIQUE/전략 C
        const cntA = C.randInt(rng, 14, 22);
        const cntB = C.randInt(rng, 7, 12);
        const container = C.pick(rng, ['물통', '어항', '수조']);
        const svg = PT32.render('IMG_392', { label: container, bodyColor: '#bae6fd', borderColor: '#0369a1' });
        const mc = C.makeMC(rng, '㉡ 컵', ['㉠ 컵', '둘의 들이가 같다', '비교할 수 없다', '알 수 없다']);
        return {
          ...mc,
          question: `${container}에 물을 가득 채우려면 ㉠ 컵으로 ${cntA}번, ㉡ 컵으로 ${cntB}번 부어야 합니다. 들이가 더 많은 쪽은 어느 컵인가요?`,
          solution: `같은 ${container}을 채우는 데 더 적은 횟수(${cntB}번)로 채운 ㉡ 컵의 들이가 더 많습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본2_Q12': (m, rng) => {
        // UNIQUE/전략 C
        const [i1, i2, i3] = C.pick(rng, [['지우개', '클립', '풀'], ['연필', '단추', '가위'], ['크레파스', '구슬', '자']]);
        const svg = PT32.render('IMG_393', {
          a: `${i1} 3개`, b: `${i2} 5개`, c: `${i3} 2개`,
          aShort: `${i1}×3`, bShort: `${i2}×5`, cShort: `${i3}×2`
        });
        return {
          type: 'short',
          question: `${i1} 3개와 ${i2} 5개의 무게가 같고, ${i3} 2개와 ${i2} 5개의 무게가 같습니다. ${i1}와 ${i3} 중 한 개의 무게가 더 무거운 것은 무엇인가요?`,
          answer: i3,
          solution: `같은 무게(${i2} 5개)를 이루는 개수가 더 적은 ${i3} 1개가 ${i1} 1개보다 더 무겁습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본2_Q14': (m, rng) => {
        const per = C.pick(rng, [600, 700, 800]);
        const cnt = C.randInt(rng, 3, 5);
        const valueG = per * cnt;
        const svg = PT32.render('IMG_394', { valueG, minG: valueG - 400, maxG: valueG + 400, rimColor: '#86efac' });
        const mc = C.makeNumMC(rng, cnt, { unit: '송이', min: 1, step: 1, distractors: [1, 2, 3, 4, 5, 6].filter(x => x !== cnt) });
        return {
          ...mc,
          question: `한 송이의 무게가 ${per} g인 포도를 저울에 올려놓았더니 눈금이 ${valueG} g을 가리켰습니다. 저울에 올려놓은 포도는 모두 몇 송이인가요?`,
          solution: `${valueG} ÷ ${per} = ${cnt}이므로 포도는 모두 ${cnt}송이입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본3_Q01': (m, rng) => {
        // UNIQUE/전략 C
        const s1 = PT32.render('IMG_395', { fill: '#f8fafc', openFill: '#e2e8f0', rimBand: true });
        const s2 = PT32.render('IMG_396', { fill: '#bae6fd', cap: '#38bdf8' });
        const s3 = PT32.render('IMG_397', { fill: '#c7d2fe', lidFill: '#e0e7ff', stroke: '#312e81' });
        const svg = PT32.combineSVGs([s1, s2, s3], 14);
        const mc = C.makeMC(rng, '㉢ (큰 통)', ['㉠ (종이컵)', '㉡ (작은 병)', '㉠과 ㉡', '모두 같다']);
        return {
          ...mc,
          question: `왼쪽부터 ㉠, ㉡, ㉢ 용기 중에서 들이가 가장 많은 것은 어느 것인가요?`,
          solution: `크기가 가장 큰 용기인 ㉢의 들이가 가장 많습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본3_Q02': (m, rng) => {
        // UNIQUE/전략 C
        const c1 = C.pick(rng, [2, 3]);
        const mult = C.pick(rng, [2, 3]);
        const c2 = c1 * mult;
        const s1 = PT32.render('IMG_398', { cups: c1, bowlFill: '#fde68a' });
        const s2 = PT32.render('IMG_399', { cups: c2, cols: 3, bowlFill: '#fde68a' });
        const svg = PT32.combineSVGs([s1, s2], 16);
        return {
          type: 'short',
          question: `㉠ 그릇(왼쪽)은 컵 ${c1}개, ㉡ 그릇(오른쪽)은 컵 ${c2}개만큼 물이 들어갑니다. ㉡ 그릇의 들이는 ㉠ 그릇의 들이의 몇 배인가요? (숫자만 입력)`,
          answer: String(mult),
          solution: `${c2} ÷ ${c1} = ${mult}이므로 ${mult}배입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본3_Q11': (m, rng) => {
        // UNIQUE/전략 C
        const items = C.pick(rng, [['고추', '감자', '무'], ['오이', '토마토', '가지'], ['마늘', '양파', '고구마']]);
        const svg = PT32.render('IMG_400', { a: items[0], b: items[1], c: items[2], tilt1: -1, tilt2: 1 });
        return {
          type: 'short',
          question: `양팔저울 그림을 보고 무게가 가장 무거운 채소의 이름을 쓰세요.`,
          answer: items[2],
          solution: `${items[1]} > ${items[0]}이고 ${items[2]} > ${items[1]}이므로 가장 무거운 것은 ${items[2]}입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본3_Q12': (m, rng) => {
        // UNIQUE/전략 C
        const d1 = C.pick(rng, [4, 5, 6]) * 2;
        const diffPerOne = C.randInt(rng, 2, 5);
        const d2 = d1 + diffPerOne * 2;
        const svg = PT32.render('IMG_401', { item1: '자두\n2개', s1: '자두×2', dots1: d1, item2: '사과 2개', s2: '사과×2', dots2: d2 });
        const mc = C.makeNumMC(rng, diffPerOne, { unit: '개', min: 1, step: 1, distractors: [diffPerOne * 2, diffPerOne + 1, Math.max(1, diffPerOne - 1), diffPerOne + 2] });
        return {
          ...mc,
          question: `그림을 보고 사과 한 개는 자두 한 개보다 바둑돌 몇 개만큼 더 무거운지 구하세요.`,
          solution: `자두 1개는 바둑돌 ${d1 / 2}개, 사과 1개는 바둑돌 ${d2 / 2}개와 무게가 같으므로 ${d2 / 2} - ${d1 / 2} = ${diffPerOne}개만큼 더 무겁습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본3_Q18': (m, rng) => {
        // UNIQUE/전략 C
        const per = C.pick(rng, [500, 600, 700, 800]);
        const cnt = C.pick(rng, [3, 4]);
        const ans = per * cnt;
        const fruit = C.pick(rng, ['참외', '망고', '사과']);
        const svg = PT32.render('IMG_402', { itemLabel: fruit, itemFill: '#fcd34d', maxKg: 2, valueG: per, bodyColor: '#93c5fd' });
        const mc = C.makeNumMC(rng, ans, { step: 200, fmt: fmtKg, distractors: [ans - 400, ans - 200, ans + 200, ans + 400] });
        return {
          ...mc,
          question: `${fruit} 한 개의 무게가 저울에 나타난 것과 같을 때, 같은 무게의 ${fruit} ${cnt}개의 무게는 얼마인가요?`,
          solution: `${fruit} 한 개의 무게는 ${per} g이므로 ${cnt}개의 무게는 ${per}×${cnt} = ${ans} g = ${fmtKg(ans)}입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본4_Q01': (m, rng) => {
        // UNIQUE/전략 C
        const leftMore = C.randInt(rng, 0, 1) === 0;
        const s1 = PT32.render('IMG_403', { waterLevel: leftMore ? 0.62 : 0.28, bowlFill: '#fde68a' });
        const s2 = PT32.render('IMG_404', { waterLevel: leftMore ? 0.28 : 0.62 });
        const svg = PT32.combineSVGs([s1, s2], 16);
        return {
          type: 'short',
          question: `㉠(왼쪽)과 ㉡(오른쪽) 그릇에 물을 가득 채운 후 같은 모양의 용기에 옮겨 담았습니다. 들이가 더 많은 것의 기호(㉠ 또는 ㉡)를 쓰세요.`,
          answer: leftMore ? '㉠' : '㉡',
          solution: `물의 높이가 더 높은 ${leftMore ? '㉠' : '㉡'}의 들이가 더 많습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본4_Q02': (m, rng) => {
        // UNIQUE/전략 C
        const c1 = C.randInt(rng, 4, 6);
        const c2 = c1 + C.randInt(rng, 1, 3);
        const s1 = PT32.render('IMG_405', { cups: c1, cols: 3 });
        const s2 = PT32.render('IMG_406', { cups: c2, cols: 4 });
        const svg = PT32.combineSVGs([s1, s2], 16);
        const mc = C.makeMC(rng, '왼쪽 그릇', ['오른쪽 그릇', '두 그릇이 같다', '비교할 수 없다', '알 수 없다']);
        return {
          ...mc,
          question: `두 그릇에 물을 가득 채워 같은 종이컵에 옮겨 담았습니다. 들이가 더 적은 그릇은 어느 쪽인가요?`,
          solution: `왼쪽 그릇은 ${c1}컵, 오른쪽 그릇은 ${c2}컵이므로 들이가 더 적은 것은 왼쪽 그릇입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본4_Q11': (m, rng) => {
        // UNIQUE/전략 C
        const items = C.pick(rng, [['배', '사과', '자두'], ['복숭아', '참외', '귤'], ['망고', '키위', '살구']]);
        const svg = PT32.render('IMG_407', { a: items[0], b: items[1], c: items[2], tilt1: -1, tilt2: 1 });
        return {
          type: 'short',
          question: `세 과일 ${items.join(', ')} 중에서 무게가 가장 가벼운 과일의 이름을 쓰세요.`,
          answer: items[2],
          solution: `저울의 기울기를 비교하면 ${items[0]} > ${items[1]} > ${items[2]}이므로 가장 가벼운 과일은 ${items[2]}입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본4_Q14': (m, rng) => {
        // UNIQUE/전략 C
        const valueG = C.randInt(rng, 6, 19) * 200;
        const item = C.pick(rng, ['단호박', '배추', '무']);
        const svg = PT32.render('IMG_408', { itemLabel: item, itemFill: '#fb923c', maxKg: 5, valueG, bodyColor: '#38bdf8' });
        const mc = C.makeNumMC(rng, valueG, { step: 200, fmt: fmtKg, distractors: [valueG - 400, valueG - 200, valueG + 200, valueG + 400] });
        return {
          ...mc,
          question: `저울에 올려놓은 ${item}의 무게는 얼마인가요?`,
          solution: `저울의 바늘이 가리키는 눈금을 읽으면 ${fmtKg(valueG)}입니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본5_Q01': (m, rng) => {
        const s1 = PT32.render('IMG_409', { width: 90, height: 112, waterLevel: 0.78, label: '㉠' });
        const s2 = PT32.render('IMG_410', { width: 46, height: 112, waterLevel: 0.35, label: '㉡' });
        const s3 = PT32.render('IMG_411', { width: 72, height: 112, waterLevel: 0.42, label: '㉢' });
        const svg = PT32.combineSVGs([s1, s2, s3], 14);
        const mc = C.makeMC(rng, '㉠', ['㉡', '㉢', '㉠과 ㉡', '모두 같다']);
        return {
          ...mc,
          question: `왼쪽부터 ㉠, ㉡, ㉢ 통 중에서 현재 들어 있는 물의 양이 가장 많은 것은 어느 것인가요?`,
          solution: `밑면의 넓이와 물의 높이를 함께 비교하면 ㉠에 들어 있는 물의 양이 가장 많습니다.`,
          svg
        };
      },
      '3-2_수학_5단원_기본5_Q07': (m, rng) => {
        // UNIQUE/전략 C
        const valueG = C.randInt(rng, 32, 78) * 100;
        const item = C.pick(rng, ['수박', '쌀포대', '과일상자']);
        const svg = PT32.render('IMG_412', { itemLabel: item, itemFill: '#4ade80', maxKg: 10, valueG, bodyColor: '#86efac' });
        const mc = C.makeNumMC(rng, valueG, { step: 100, fmt: fmtKg, distractors: [valueG - 200, valueG - 100, valueG + 100, valueG + 200] });
        return {
          ...mc,
          question: `저울에 나타난 ${item}의 무게로 알맞은 것은 어느 것인가요?`,
          solution: `저울의 눈금을 읽으면 ${fmtKg(valueG)}입니다.`,
          svg
        };
      }
    };

    // Non-image items in 5단원 (70 items)
    function generateNonImage(m, rng, idx) {
      const topic = m.eval_topic;

      if (topic.includes('들이의 덧셈과 뺄셈')) {
        const isAdd = idx % 2 === 0;
        const aL = C.randInt(rng, 2, 6), aMl = C.randInt(rng, 2, 9) * 100;
        const bL = C.randInt(rng, 1, isAdd ? 5 : aL - 1), bMl = C.randInt(rng, 1, 8) * 100;
        const totA = aL * 1000 + aMl;
        const totB = bL * 1000 + bMl;
        const res = isAdd ? totA + totB : totA - totB;
        const mc = C.makeNumMC(rng, res, { step: 100, fmt: fmtL, distractors: [res - 200, res - 100, res + 100, res + 1000] });
        return {
          ...mc,
          question: `다음을 계산한 결과로 알맞은 것은 어느 것인가요?\n${fmtL(totA)} ${isAdd ? '+' : '-'} ${fmtL(totB)}`,
          solution: `${fmtL(totA)} ${isAdd ? '+' : '-'} ${fmtL(totB)} = ${fmtL(res)}입니다.`
        };
      }

      if (topic.includes('무게의 덧셈과 뺄셈')) {
        const isAdd = idx % 2 === 0;
        const aKg = C.randInt(rng, 2, 7), aG = C.randInt(rng, 2, 9) * 100;
        const bKg = C.randInt(rng, 1, isAdd ? 5 : aKg - 1), bG = C.randInt(rng, 1, 8) * 100;
        const totA = aKg * 1000 + aG;
        const totB = bKg * 1000 + bG;
        const res = isAdd ? totA + totB : totA - totB;
        const mc = C.makeNumMC(rng, res, { step: 100, fmt: fmtKg, distractors: [res - 200, res - 100, res + 100, res + 1000] });
        return {
          ...mc,
          question: `다음을 계산한 결과로 알맞은 것은 어느 것인가요?\n${fmtKg(totA)} ${isAdd ? '+' : '-'} ${fmtKg(totB)}`,
          solution: `${fmtKg(totA)} ${isAdd ? '+' : '-'} ${fmtKg(totB)} = ${fmtKg(res)}입니다.`
        };
      }

      if (topic.includes('들이의 단위') || topic.includes('들이를 비교')) {
        const L = C.randInt(rng, 1, 8);
        const mL = C.randInt(rng, 1, 9) * 100;
        const total = L * 1000 + mL;
        if (idx % 2 === 0) {
          return {
            type: 'short',
            question: `${L} L ${mL} mL는 몇 mL인가요? (숫자만 입력)`,
            answer: String(total),
            solution: `1 L = 1000 mL이므로 ${L} L ${mL} mL = ${L * 1000} + ${mL} = ${total} mL입니다.`
          };
        } else {
          const other = C.randInt(rng, 11, 89) * 100;
          const sym = total > other ? '>' : (total < other ? '<' : '=');
          return {
            type: 'short',
            question: `들이를 비교하여 ○ 안에 알맞은 부등호(>, <, =)를 써넣으세요.\n${L} L ${mL} mL  ○  ${other} mL`,
            answer: sym,
            solution: `${L} L ${mL} mL = ${total} mL이므로 ${total} mL ${sym} ${other} mL입니다.`
          };
        }
      }

      if (topic.includes('무게의 단위') || topic.includes('무게를 비교')) {
        if (idx % 3 === 0) {
          const t = C.randInt(rng, 2, 9);
          return {
            type: 'short',
            question: `${t} t(톤)은 몇 kg인가요? (숫자만 입력)`,
            answer: String(t * 1000),
            solution: `1 t = 1000 kg이므로 ${t} t = ${t * 1000} kg입니다.`
          };
        }
        const kg = C.randInt(rng, 1, 8);
        const g = C.randInt(rng, 1, 9) * 100;
        const total = kg * 1000 + g;
        return {
          type: 'short',
          question: `${kg} kg ${g} g은 몇 g인가요? (숫자만 입력)`,
          answer: String(total),
          solution: `1 kg = 1000 g이므로 ${kg} kg ${g} g = ${total} g입니다.`
        };
      }

      if (topic.includes('들이를 어림')) {
        const items = [
          { name: '종이컵 한 컵의 들이', ans: '약 200 mL', dists: ['약 20 L', '약 2 mL', '약 200 L', '약 50 L'] },
          { name: '큰 생수병 한 병의 들이', ans: '약 2 L', dists: ['약 2 mL', '약 20 mL', '약 200 L', '약 500 L'] },
          { name: '작은 우유 한 팩의 들이', ans: '약 200 mL', dists: ['약 200 L', '약 2 mL', '약 50 L', '약 20 L'] }
        ];
        const it = C.pick(rng, items);
        const mc = C.makeMC(rng, it.ans, it.dists);
        return {
          ...mc,
          question: `${it.name}로 가장 알맞은 것은 어느 것인가요?`,
          solution: `생활 속 물건의 들이를 어림하면 ${it.name}는 ${it.ans} 정도가 알맞습니다.`
        };
      }

      // 무게를 어림
      const wItems = [
        { name: '지우개 한 개의 무게', ans: '약 20 g', dists: ['약 20 kg', '약 2 t', '약 5 kg', '약 100 kg'] },
        { name: '초등학교 3학년 학생의 몸무게', ans: '약 30 kg', dists: ['약 30 g', '약 30 t', '약 300 g', '약 300 kg'] },
        { name: '큰 트럭 한 대의 무게', ans: '약 5 t', dists: ['약 5 g', '약 50 g', '약 5 kg', '약 500 g'] }
      ];
      const wit = C.pick(rng, wItems);
      const mc = C.makeMC(rng, wit.ans, wit.dists);
      return {
        ...mc,
        question: `${wit.name}로 가장 알맞은 것은 어느 것인가요?`,
        solution: `생활 속 물건의 무게를 어림하면 ${wit.name}는 ${wit.ans} 정도가 알맞습니다.`
      };
    }

    return u5Meta.map((m, idx) => ({
      id: m.id,
      unit: m.unit,
      unit_name: m.unit_name,
      difficulty: m.difficulty,
      eval_topic: m.eval_topic,
      has_svg: m.img_ids.length > 0,
      img_ids: m.img_ids,
      generate(seed) {
        const rng = C.createRng(seed, m.id);
        const body = IMG_HANDLERS[m.id] ? IMG_HANDLERS[m.id](m, rng) : generateNonImage(m, rng, idx);
        const out = {
          id: m.id,
          unit: m.unit,
          difficulty: m.difficulty,
          type: body.type,
          question: body.question,
          answer: String(body.answer),
          solution: body.solution
        };
        if (body.type === 'mc') out.choices = body.choices;
        if (body.svg) out.svg = body.svg;
        return out;
      }
    }));
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = buildUnit5;
  if (globalScope) globalScope.buildUnit5 = buildUnit5;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  const buildUnit6 = loadMod(function(module, exports) {
/* 초3 2학기 6단원(자료의 정리) 동적 문제 생성기 — 전체 77문항 (그림 13문항 + 비그림 64문항)
 * QR 자동채점 규격: mc(①~⑤) 또는 short(5글자 이하)
 */
(function (globalScope) {
  'use strict';

  function buildUnit6(C, PT32, metaList) {
    const u6Meta = metaList.filter(m => m.unit === '6단원');

    const IMG_HANDLERS = {
      '3-2_수학_6단원_기본1_Q05': (m, rng) => {
        const names = ['바다', '계곡', '산', '놀이공원'];
        const counts = C.pickDistinct(rng, [3, 4, 5, 6, 7, 8, 9, 10], 4);
        const items = names.map((name, i) => ({ name, count: counts[i] }));
        const total = counts.reduce((a, b) => a + b, 0);
        const maxItem = items.reduce((a, b) => a.count > b.count ? a : b);
        const minItem = items.reduce((a, b) => a.count < b.count ? a : b);
        const svg = PT32.render('IMG_413', { items });
        const mc = C.makeMC(rng, `조사한 학생은 모두 ${total + 2}명입니다.`, [
          `가장 많은 학생이 선택한 곳은 ${maxItem.name}입니다.`,
          `가장 적은 학생이 선택한 곳은 ${minItem.name}입니다.`,
          `${items[0].name}을 선택한 학생은 ${items[0].count}명입니다.`,
          `${maxItem.name}과 ${minItem.name}의 학생 수 차는 ${maxItem.count - minItem.count}명입니다.`
        ]);
        return {
          ...mc,
          question: `표를 보고 잘못 설명한 내용을 찾아보세요.`,
          solution: `조사한 학생 수의 합계는 ${counts.join('+')} = ${total}명이므로 '${total + 2}명'이라는 설명이 잘못되었습니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본1_Q10': (m, rng) => {
        const names = C.pickDistinct(rng, C.NAMES_A, 4);
        const rows = names.map(name => ({ name, big: C.randInt(rng, 1, 5), small: C.randInt(rng, 1, 8) }));
        const totals = rows.map(r => r.big * 10 + r.small);
        const maxIdx = totals.indexOf(Math.max(...totals));
        const svg = PT32.render('IMG_414', { title: '< 지난 달 읽은 책의 수 >', rows });
        return {
          type: 'short',
          question: `큰 그림은 10권, 작은 그림은 1권을 나타냅니다. 그림그래프를 보고 지난 달 책을 가장 많이 읽은 학생의 이름을 쓰세요.`,
          answer: rows[maxIdx].name,
          solution: rows.map((r, i) => `${r.name} ${totals[i]}권`).join(', ') + `이므로 가장 많이 읽은 학생은 ${rows[maxIdx].name}입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본1_Q11': (m, rng) => {
        // UNIQUE/전략 A -> varied color & label
        const bigVal = C.pick(rng, [10, 100]);
        const smallVal = bigVal / 10;
        const s1 = PT32.render('IMG_415', { label: '도서', fill: '#93c5fd', spine: '#2563eb' });
        const s2 = PT32.render('IMG_416', { label: '도서', fill: '#93c5fd', spine: '#2563eb' });
        const svg = PT32.combineSVGs([s1, s2], 14);
        const total = bigVal * 2 + smallVal * 3;
        const mc = C.makeMC(rng, `큰 그림 ${bigVal}권, 작은 그림 ${smallVal}권`, [
          `큰 그림 ${smallVal}권, 작은 그림 ${bigVal}권`,
          `큰 그림 ${bigVal * 2}권, 작은 그림 ${smallVal}권`,
          `큰 그림 ${bigVal}권, 작은 그림 ${smallVal * 2}권`,
          `큰 그림 5권, 작은 그림 1권`
        ]);
        return {
          ...mc,
          question: `큰 그림 2개와 작은 그림 3개로 ${total}권을 나타냈습니다. 큰 그림과 작은 그림은 각각 몇 권을 나타내나요?`,
          solution: `${total} = ${bigVal}×2 + ${smallVal}×3이므로 큰 그림은 ${bigVal}권, 작은 그림은 ${smallVal}권입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본2_Q05': (m, rng) => {
        const animals = ['강아지', '고양이', '토끼', '햄스터'];
        const counts = C.pickDistinct(rng, [3, 4, 5, 6, 7, 8, 9, 10], 4);
        const items = animals.map((name, i) => ({ name, count: counts[i] }));
        const total = counts.reduce((a, b) => a + b, 0);
        const targetIdx = C.randInt(rng, 0, 3);
        const svg = PT32.render('IMG_417', { title: '< 좋아하는 동물 >', items });
        const mc = C.makeNumMC(rng, total, { unit: '명', min: 10, step: 1, distractors: [total - 2, total - 1, total + 1, total + 2] });
        return {
          ...mc,
          question: `표를 보고 조사한 학생은 모두 몇 명인지 구하세요.`,
          solution: `조사한 학생은 모두 ${counts.join(' + ')} = ${total}명입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본3_Q05': (m, rng) => {
        const seasons = ['봄', '여름', '가을', '겨울'];
        const counts = C.pickDistinct(rng, [3, 4, 5, 6, 7, 8, 9, 10], 4);
        const items = seasons.map((name, i) => ({ name, count: counts[i] }));
        const maxItem = items.reduce((a, b) => a.count > b.count ? a : b);
        const svg = PT32.render('IMG_418', { title: '< 좋아하는 계절 >', items });
        return {
          type: 'short',
          question: `표를 보고 학생들이 가장 좋아하는 계절의 이름을 쓰세요.`,
          answer: maxItem.name,
          solution: `${maxItem.name}이 ${maxItem.count}명으로 가장 많습니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본3_Q17': (m, rng) => {
        // UNIQUE/전략 A
        const tens = C.randInt(rng, 1, 4);
        const ones = C.randInt(rng, 1, 6);
        const total = tens * 10 + ones;
        const s1 = PT32.render('IMG_415', { label: '노트', fill: '#86efac', spine: '#16a34a' });
        const s2 = PT32.render('IMG_416', { label: '노트', fill: '#86efac', spine: '#16a34a' });
        const svg = PT32.combineSVGs([s1, s2], 14);
        const correct = `큰 그림 ${tens}개, 작은 그림 ${ones}개`;
        const mc = C.makeMC(rng, correct, [
          `큰 그림 ${ones}개, 작은 그림 ${tens}개`,
          `큰 그림 ${tens + 1}개, 작은 그림 ${ones}개`,
          `큰 그림 ${tens}개, 작은 그림 ${ones + 1}개`,
          `큰 그림 ${total}개, 작은 그림 0개`
        ]);
        return {
          ...mc,
          question: `큰 그림은 10권, 작은 그림은 1권을 나타냅니다. ${total}권을 그림그래프로 나타내려면 큰 그림과 작은 그림을 각각 몇 개씩 그려야 하나요?`,
          solution: `${total}은 10이 ${tens}개, 1이 ${ones}개이므로 큰 그림 ${tens}개, 작은 그림 ${ones}개를 그려야 합니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본4_Q06': (m, rng) => {
        const types = ['A형', 'B형', 'AB형', 'O형'];
        const counts = C.pickDistinct(rng, [3, 4, 5, 6, 7, 8, 9, 10], 4);
        const items = types.map((name, i) => ({ name, count: counts[i] }));
        const total = counts.reduce((a, b) => a + b, 0);
        const svg = PT32.render('IMG_419', { title: '학생들의 혈액형', items });
        return {
          type: 'short',
          question: `우리 반 학생들의 혈액형을 조사한 표입니다. 조사한 학생은 모두 몇 명인가요? (숫자만 입력)`,
          answer: String(total),
          solution: `${counts.join(' + ')} = ${total}명입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본4_Q09': (m, rng) => {
        const books = ['동화책', '위인전', '과학책', '만화책', '시집'];
        const vals = C.pickDistinct(rng, [21, 28, 34, 42, 47, 53, 58, 62], 5);
        const rows = books.map((name, i) => ({ name, big: Math.floor(vals[i] / 10), small: vals[i] % 10 }));
        const diff = Math.max(...vals) - Math.min(...vals);
        const svg = PT32.render('IMG_420', { title: '학생들이 빌려간 책의 수', rows });
        const mc = C.makeNumMC(rng, diff, { unit: '권', min: 1, step: 1, distractors: [diff - 2, diff - 1, diff + 1, diff + 2] });
        return {
          ...mc,
          question: `큰 그림은 10권, 작은 그림은 1권을 나타냅니다. 가장 많이 빌려간 책과 가장 적게 빌려간 책의 수의 차는 몇 권인가요?`,
          solution: `가장 많은 책은 ${Math.max(...vals)}권, 가장 적은 책은 ${Math.min(...vals)}권이므로 차는 ${Math.max(...vals)} - ${Math.min(...vals)} = ${diff}권입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본4_Q10': (m, rng) => {
        // UNIQUE/전략 A
        const s1 = PT32.render('IMG_415', { label: '책', fill: '#fde047', spine: '#ca8a04' });
        const s2 = PT32.render('IMG_416', { label: '책', fill: '#fde047', spine: '#ca8a04' });
        const svg = PT32.combineSVGs([s1, s2], 14);
        const big = C.randInt(rng, 2, 5);
        const small = C.randInt(rng, 1, 8);
        const total = big * 10 + small;
        return {
          type: 'short',
          question: `큰 그림이 10권, 작은 그림이 1권을 나타낼 때, 큰 그림 ${big}개와 작은 그림 ${small}개는 모두 몇 권을 나타내나요? (숫자만 입력)`,
          answer: String(total),
          solution: `10×${big} + 1×${small} = ${total}권입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본4_Q12': (m, rng) => {
        // UNIQUE/전략 A -> varied farm values & liquid color
        const vals = C.pickDistinct(rng, [34, 47, 52, 65, 73, 81, 90], 3);
        const rows = ['가', '나', '다'].map((name, i) => ({ name, big: Math.floor(vals[i] / 10), small: vals[i] % 10 }));
        const maxIdx = vals.indexOf(Math.max(...vals));
        const svg = PT32.render('IMG_421', { rows, iconFill: '#38bdf8', iconCap: '#0369a1' });
        const mc = C.makeMC(rng, `${rows[maxIdx].name} 목장`, [
          `${rows[(maxIdx + 1) % 3].name} 목장`,
          `${rows[(maxIdx + 2) % 3].name} 목장`,
          '가, 나 목장이 같다',
          '세 목장이 모두 같다'
        ]);
        return {
          ...mc,
          question: `목장별 우유 생산량을 나타낸 그림그래프입니다. 우유를 가장 많이 생산한 목장은 어디인가요?`,
          solution: `가 ${vals[0] * 10} L, 나 ${vals[1] * 10} L, 다 ${vals[2] * 10} L이므로 가장 많이 생산한 곳은 ${rows[maxIdx].name} 목장입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본4_Q13': (m, rng) => {
        // UNIQUE/전략 A
        const big = C.randInt(rng, 3, 8);
        const small = C.randInt(rng, 1, 7);
        const total = big * 100 + small * 10;
        const s1 = PT32.render('IMG_422', { liquid: '#38bdf8', cap: '#0369a1' });
        const s2 = PT32.render('IMG_423', { liquid: '#38bdf8', cap: '#0369a1' });
        const svg = PT32.combineSVGs([s1, s2], 14);
        const mc = C.makeMC(rng, '큰 병 100 L, 작은 병 10 L', [
          '큰 병 10 L, 작은 병 1 L',
          '큰 병 100 L, 작은 병 1 L',
          '큰 병 50 L, 작은 병 10 L',
          '큰 병 1000 L, 작은 병 100 L'
        ]);
        return {
          ...mc,
          question: `우유 생산량 ${total} L를 큰 병 ${big}개와 작은 병 ${small}개로 나타내었습니다. 큰 병과 작은 병은 각각 몇 L를 나타내나요?`,
          solution: `${total} = 100×${big} + 10×${small}이므로 큰 병은 100 L, 작은 병은 10 L를 나타냅니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본4_Q16': (m, rng) => {
        const towns = ['은빛', '초원', '무지개', '샛별'];
        const vals = C.pickDistinct(rng, [23, 31, 45, 52, 64, 71], 4);
        const rows = towns.map((name, i) => ({ name, big: Math.floor(vals[i] / 10), small: vals[i] % 10 }));
        const pickI = C.randInt(rng, 0, 3);
        const svg = PT32.render('IMG_424', { rows });
        return {
          type: 'short',
          question: `큰 그림이 10명, 작은 그림이 1명을 나타낼 때, ${towns[pickI]} 마을의 학생 수는 모두 몇 명인가요? (숫자만 입력)`,
          answer: String(vals[pickI]),
          solution: `${towns[pickI]} 마을은 큰 그림 ${rows[pickI].big}개(${rows[pickI].big * 10}명)와 작은 그림 ${rows[pickI].small}개(${rows[pickI].small}명)이므로 모두 ${vals[pickI]}명입니다.`,
          svg
        };
      },
      '3-2_수학_6단원_기본5_Q03': (m, rng) => {
        const places = ['놀이공원', '박물관', '동물원', '미술관'];
        const counts = C.pickDistinct(rng, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 4);
        const items = places.map((name, i) => ({ name, count: counts[i] }));
        const maxItem = items.reduce((a, b) => a.count > b.count ? a : b);
        const minItem = items.reduce((a, b) => a.count < b.count ? a : b);
        const diff = maxItem.count - minItem.count;
        const svg = PT32.render('IMG_425', { title: '가고 싶어 하는 장소', items });
        return {
          type: 'short',
          question: `표를 보고 가고 싶어 하는 학생이 가장 많은 장소(${maxItem.name})는 가장 적은 장소(${minItem.name})보다 몇 명 더 많은지 구하세요. (숫자만 입력)`,
          answer: String(diff),
          solution: `${maxItem.name} ${maxItem.count}명 - ${minItem.name} ${minItem.count}명 = ${diff}명 더 많습니다.`,
          svg
        };
      }
    };

    // Non-image items in 6단원 (64 items)
    function generateNonImage(m, rng, idx) {
      const topic = m.eval_topic;

      const themes = [
        { title: '좋아하는 과일', cats: ['사과', '딸기', '포도', '수박'], unit: '명' },
        { title: '좋아하는 운동', cats: ['축구', '피구', '줄넘기', '수영'], unit: '명' },
        { title: '좋아하는 과목', cats: ['국어', '수학', '과학', '체육'], unit: '명' },
        { title: '좋아하는 간식', cats: ['떡볶이', '김밥', '만두', '빵'], unit: '명' }
      ];
      const th = themes[idx % themes.length];
      const counts = C.pickDistinct(rng, [3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 4);
      const total = counts.reduce((a, b) => a + b, 0);
      const tableStr = th.cats.map((c, i) => `${c}: ${counts[i]}${th.unit}`).join(' | ');

      if (topic.includes('자료를 수집하여 표로')) {
        if (idx % 3 === 0) {
          // Missing cell in table given total
          const miss = C.randInt(rng, 0, 3);
          const shown = th.cats.map((c, i) => i === miss ? `${c}: □${th.unit}` : `${c}: ${counts[i]}${th.unit}`).join(' | ');
          return {
            type: 'short',
            question: `[${th.title}] 조사한 학생이 모두 ${total}명일 때, ${th.cats[miss]}를 좋아하는 학생은 몇 명인가요? (숫자만 입력)\n(${shown})`,
            answer: String(counts[miss]),
            solution: `전체 ${total}명에서 나머지 항목의 합(${total - counts[miss]}명)을 빼면 ${counts[miss]}명입니다.`
          };
        }
        return {
          type: 'short',
          question: `[${th.title}] 다음 표에서 조사한 학생은 모두 몇 명인가요? (숫자만 입력)\n(${tableStr})`,
          answer: String(total),
          solution: `${counts.join(' + ')} = ${total}명입니다.`
        };
      }

      if (topic.includes('표에서 무엇을 알 수 있을까요')) {
        const maxVal = Math.max(...counts);
        const minVal = Math.min(...counts);
        const maxCat = th.cats[counts.indexOf(maxVal)];
        const minCat = th.cats[counts.indexOf(minVal)];
        if (idx % 3 === 0) {
          return {
            type: 'short',
            question: `[${th.title}] 표를 보고 가장 많은 학생이 선택한 항목의 이름을 쓰세요.\n(${tableStr})`,
            answer: maxCat,
            solution: `${maxCat}이 ${maxVal}명으로 가장 많습니다.`
          };
        } else if (idx % 3 === 1) {
          return {
            type: 'short',
            question: `[${th.title}] 가장 많은 학생이 선택한 항목과 가장 적은 학생이 선택한 항목의 학생 수 차는 몇 명인가요? (숫자만 입력)\n(${tableStr})`,
            answer: String(maxVal - minVal),
            solution: `${maxCat}(${maxVal}명) - ${minCat}(${minVal}명) = ${maxVal - minVal}명입니다.`
          };
        } else {
          const mc = C.makeMC(rng, `항목별 수량과 전체 합계를 한눈에 알아보기 쉽습니다.`, [
            `개별 학생의 이름을 모두 알 수 있습니다.`,
            `조사를 하지 않아도 수를 알 수 있습니다.`,
            `항상 그림을 그려야 합니다.`,
            `합계는 구할 수 없습니다.`
          ]);
          return {
            ...mc,
            question: `자료를 표로 정리했을 때의 장점으로 가장 알맞은 것은 어느 것인가요?`,
            solution: `자료를 표로 정리하면 항목별 수량과 전체 합계를 한눈에 알아보기 쉽습니다.`
          };
        }
      }

      // 그림그래프 알아보기 / 나타내기
      const big = C.randInt(rng, 2, 7);
      const small = C.randInt(rng, 1, 8);
      if (idx % 2 === 0) {
        const unitBig = C.pick(rng, [10, 100]);
        const unitSmall = unitBig / 10;
        const val = big * unitBig + small * unitSmall;
        return {
          type: 'short',
          question: `큰 그림은 ${unitBig}개, 작은 그림은 ${unitSmall}개를 나타내는 그림그래프에서 큰 그림 ${big}개와 작은 그림 ${small}개가 나타내는 수는 얼마인가요?`,
          answer: String(val),
          solution: `${unitBig}×${big} + ${unitSmall}×${small} = ${val}입니다.`
        };
      } else {
        const val = big * 10 + small;
        const mc = C.makeMC(rng, `큰 그림 ${big}개, 작은 그림 ${small}개`, [
          `큰 그림 ${small}개, 작은 그림 ${big}개`,
          `큰 그림 ${big + 1}개, 작은 그림 ${small}개`,
          `큰 그림 ${big}개, 작은 그림 ${small + 1}개`,
          `큰 그림 ${big - 1}개, 작은 그림 ${small + 1}개`,
          `큰 그림 ${big + 1}개, 작은 그림 ${small + 1}개`,
          `큰 그림 ${Math.max(1, big - 1)}개, 작은 그림 ${small}개`
        ]);
        return {
          ...mc,
          question: `큰 그림이 10명, 작은 그림이 1명을 나타낼 때, ${val}명을 그림그래프로 바르게 나타낸 것은 어느 것인가요?`,
          solution: `${val} = 10×${big} + 1×${small}이므로 큰 그림 ${big}개, 작은 그림 ${small}개로 나타냅니다.`
        };
      }
    }

    return u6Meta.map((m, idx) => ({
      id: m.id,
      unit: m.unit,
      unit_name: m.unit_name,
      difficulty: m.difficulty,
      eval_topic: m.eval_topic,
      has_svg: m.img_ids.length > 0,
      img_ids: m.img_ids,
      generate(seed) {
        const rng = C.createRng(seed, m.id);
        const body = IMG_HANDLERS[m.id] ? IMG_HANDLERS[m.id](m, rng) : generateNonImage(m, rng, idx);
        const out = {
          id: m.id,
          unit: m.unit,
          difficulty: m.difficulty,
          type: body.type,
          question: body.question,
          answer: String(body.answer),
          solution: body.solution
        };
        if (body.type === 'mc') out.choices = body.choices;
        if (body.svg) out.svg = body.svg;
        return out;
      }
    }));
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = buildUnit6;
  if (globalScope) globalScope.buildUnit6 = buildUnit6;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });

  const generators = [
    ...buildUnit1(C, PT32, META),
    ...buildUnit2(C, PT32, META),
    ...buildUnit3(C, PT32, META),
    ...buildUnit4(C, PT32, META),
    ...buildUnit5(C, PT32, META),
    ...buildUnit6(C, PT32, META),
  ];
  const byId = Object.fromEntries(generators.map(g => [g.id, g]));

  function _hasBatchimNumStr(s) {
    const last = s[s.length - 1];
    return '013678'.includes(last);
  }
  function _hasBatchimKoChar(ch) {
    const c = ch.charCodeAt(0);
    if (c >= 0xac00 && c <= 0xd7a3) return (c - 0xac00) % 28 !== 0;
    return false;
  }
  function _fixJosaPair(b, j) {
    if (j === '을' || j === '를') return b ? '을' : '를';
    if (j === '이' || j === '가') return b ? '이' : '가';
    if (j === '은' || j === '는') return b ? '은' : '는';
    if (j === '과' || j === '와') return b ? '과' : '와';
    if (j === '으로' || j === '로') return b ? '으로' : '로';
    if (j === '이었' || j === '였') return b ? '이었' : '였';
    return j;
  }
  function fixKoreanJosa(str) {
    if (typeof str !== 'string') return str;
    // 1) Fractions A/B followed by josa (pronounced "<B>분의 <A>")
    let out = str.replace(/(\d+\/\d+)(을|를|이|가|은|는|과|와|으로|로|이었|였)(?=[\s.,?!)'"~]|$)/g, (_, frac, j) => {
      const num = frac.split('/')[0];
      return frac + _fixJosaPair(_hasBatchimNumStr(num), j);
    });
    // 2) Numbers (integers/decimals, not preceded by '/') followed by josa
    out = out.replace(/(\d+\/\d+)|(\d+(?:\.\d+)?)(을|를|이|가|은|는|과|와|으로|로|이었|였)(?=[\s.,?!)'"~]|$)/g, (m, frac, num, j) => {
      if (frac) return frac;
      return num + _fixJosaPair(_hasBatchimNumStr(num), j);
    });
    // 3) Known Korean nouns/units followed by josa
    out = out.replace(/(귤|연필|볼펜|공책|빵|몫|권|수학|바다|책|사탕|구슬|지우개|리본|종이띠|끈|포도|수박|무|배추|단호박|쌀포대|과일상자|봉지|자루|송이|명|개|원)(을|를|이|가|은|는|과|와|으로|로)(?=[\s.,?!)'"~]|$)/g, (_, w, j) => {
      return w + _fixJosaPair(_hasBatchimKoChar(w[w.length - 1]), j);
    });
    return out;
  }
  function fixItemJosa(item) {
    if (!item || typeof item !== 'object') return item;
    if (item.question) item.question = fixKoreanJosa(item.question);
    if (item.solution) item.solution = fixKoreanJosa(item.solution);
    if (Array.isArray(item.choices)) {
      item.choices = item.choices.map(c => fixKoreanJosa(c));
    }
    return item;
  }

  const api = {
    semester: '3-2',
    totalCount: generators.length,
    generators,
    byId,
    PT32,
    generate(id, seed) {
      const g = byId[id];
      if (!g) throw new Error('Unknown generator id: ' + id);
      return fixItemJosa(g.generate(seed === undefined ? 1 : seed));
    },
    generateAll(seed) {
      const s = seed === undefined ? 1 : seed;
      return generators.map(g => fixItemJosa(g.generate(s)));
    }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (globalScope) globalScope.G3S2 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

;(function(){
  var api = globalThis["G3S2"], map = null;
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
MORE_REGISTER(gen,{"i3201001":"3-2_수학_1단원_기본1_Q01","i3201002":"3-2_수학_1단원_기본1_Q02","i3201003":"3-2_수학_1단원_기본1_Q03","i3201004":"3-2_수학_1단원_기본1_Q04","i3201005":"3-2_수학_1단원_기본1_Q05","i3201006":"3-2_수학_1단원_기본1_Q06","i3201007":"3-2_수학_1단원_기본1_Q07","i3201008":"3-2_수학_1단원_기본1_Q08","i3201009":"3-2_수학_1단원_기본1_Q09","i3201010":"3-2_수학_1단원_기본1_Q10","i3201011":"3-2_수학_1단원_기본1_Q11","i3201012":"3-2_수학_1단원_기본1_Q12","i3201013":"3-2_수학_1단원_기본1_Q13","i3201014":"3-2_수학_1단원_기본1_Q14","i3201015":"3-2_수학_1단원_기본1_Q15","i3201016":"3-2_수학_1단원_기본1_Q16","i3201017":"3-2_수학_1단원_기본1_Q17","i3201018":"3-2_수학_1단원_기본1_Q18","i3201019":"3-2_수학_1단원_기본1_Q19","i3201020":"3-2_수학_1단원_기본1_Q20","i3201021":"3-2_수학_1단원_기본2_Q01","i3201022":"3-2_수학_1단원_기본2_Q02","i3201023":"3-2_수학_1단원_기본2_Q03","i3201024":"3-2_수학_1단원_기본2_Q04","i3201025":"3-2_수학_1단원_기본2_Q05","i3201026":"3-2_수학_1단원_기본2_Q06","i3201027":"3-2_수학_1단원_기본2_Q07","i3201028":"3-2_수학_1단원_기본2_Q08","i3201029":"3-2_수학_1단원_기본2_Q09","i3201030":"3-2_수학_1단원_기본2_Q10","i3201031":"3-2_수학_1단원_기본2_Q11","i3201032":"3-2_수학_1단원_기본2_Q12","i3201033":"3-2_수학_1단원_기본2_Q13","i3201034":"3-2_수학_1단원_기본2_Q14","i3201035":"3-2_수학_1단원_기본2_Q15","i3201036":"3-2_수학_1단원_기본2_Q16","i3201037":"3-2_수학_1단원_기본2_Q17","i3201038":"3-2_수학_1단원_기본2_Q18","i3201039":"3-2_수학_1단원_기본2_Q19","i3201040":"3-2_수학_1단원_기본2_Q20","i3201041":"3-2_수학_1단원_기본3_Q01","i3201043":"3-2_수학_1단원_기본3_Q03","i3201044":"3-2_수학_1단원_기본3_Q04","i3201045":"3-2_수학_1단원_기본3_Q05","i3201046":"3-2_수학_1단원_기본3_Q06","i3201047":"3-2_수학_1단원_기본3_Q07","i3201048":"3-2_수학_1단원_기본3_Q08","i3201049":"3-2_수학_1단원_기본3_Q09","i3201050":"3-2_수학_1단원_기본3_Q10","i3201051":"3-2_수학_1단원_기본3_Q11","i3201052":"3-2_수학_1단원_기본3_Q12","i3201053":"3-2_수학_1단원_기본3_Q13","i3201054":"3-2_수학_1단원_기본3_Q14","i3201055":"3-2_수학_1단원_기본3_Q15","i3201056":"3-2_수학_1단원_기본3_Q16","i3201057":"3-2_수학_1단원_기본3_Q17","i3201058":"3-2_수학_1단원_기본3_Q18","i3201059":"3-2_수학_1단원_기본3_Q19","i3201060":"3-2_수학_1단원_기본3_Q20","i3201061":"3-2_수학_1단원_기본4_Q01","i3201062":"3-2_수학_1단원_기본4_Q02","i3201063":"3-2_수학_1단원_기본4_Q03","i3201064":"3-2_수학_1단원_기본4_Q04","i3201065":"3-2_수학_1단원_기본4_Q05","i3201066":"3-2_수학_1단원_기본4_Q06","i3201067":"3-2_수학_1단원_기본4_Q07","i3201068":"3-2_수학_1단원_기본4_Q08","i3201069":"3-2_수학_1단원_기본4_Q09","i3201070":"3-2_수학_1단원_기본4_Q10","i3201071":"3-2_수학_1단원_기본4_Q11","i3201072":"3-2_수학_1단원_기본4_Q12","i3201073":"3-2_수학_1단원_기본4_Q13","i3201074":"3-2_수학_1단원_기본4_Q14","i3201075":"3-2_수학_1단원_기본4_Q15","i3201076":"3-2_수학_1단원_기본4_Q16","i3201077":"3-2_수학_1단원_기본4_Q17","i3201078":"3-2_수학_1단원_기본4_Q18","i3201079":"3-2_수학_1단원_기본4_Q19","i3201080":"3-2_수학_1단원_기본4_Q20","i3201081":"3-2_수학_1단원_기본5_Q01","i3201082":"3-2_수학_1단원_기본5_Q02","i3201083":"3-2_수학_1단원_기본5_Q03","i3201084":"3-2_수학_1단원_기본5_Q04","i3201085":"3-2_수학_1단원_기본5_Q05","i3201086":"3-2_수학_1단원_기본5_Q06","i3201087":"3-2_수학_1단원_기본5_Q07","i3201088":"3-2_수학_1단원_기본5_Q08","i3201089":"3-2_수학_1단원_기본5_Q09","i3201090":"3-2_수학_1단원_기본5_Q10","i3202001":"3-2_수학_2단원_기본1_Q01","i3202002":"3-2_수학_2단원_기본1_Q02","i3202003":"3-2_수학_2단원_기본1_Q03","i3202004":"3-2_수학_2단원_기본1_Q04","i3202005":"3-2_수학_2단원_기본1_Q05","i3202006":"3-2_수학_2단원_기본1_Q06","i3202007":"3-2_수학_2단원_기본1_Q07","i3202008":"3-2_수학_2단원_기본1_Q08","i3202009":"3-2_수학_2단원_기본1_Q09","i3202010":"3-2_수학_2단원_기본1_Q10","i3202011":"3-2_수학_2단원_기본1_Q11","i3202012":"3-2_수학_2단원_기본1_Q12","i3202013":"3-2_수학_2단원_기본1_Q13","i3202014":"3-2_수학_2단원_기본1_Q14","i3202015":"3-2_수학_2단원_기본1_Q15","i3202016":"3-2_수학_2단원_기본1_Q16","i3202017":"3-2_수학_2단원_기본1_Q17","i3202018":"3-2_수학_2단원_기본1_Q18","i3202019":"3-2_수학_2단원_기본1_Q19","i3202020":"3-2_수학_2단원_기본1_Q20","i3202021":"3-2_수학_2단원_기본2_Q01","i3202022":"3-2_수학_2단원_기본2_Q02","i3202023":"3-2_수학_2단원_기본2_Q03","i3202024":"3-2_수학_2단원_기본2_Q04","i3202025":"3-2_수학_2단원_기본2_Q05","i3202026":"3-2_수학_2단원_기본2_Q06","i3202027":"3-2_수학_2단원_기본2_Q07","i3202028":"3-2_수학_2단원_기본2_Q08","i3202029":"3-2_수학_2단원_기본2_Q09","i3202030":"3-2_수학_2단원_기본2_Q10","i3202031":"3-2_수학_2단원_기본2_Q11","i3202032":"3-2_수학_2단원_기본2_Q12","i3202033":"3-2_수학_2단원_기본2_Q13","i3202034":"3-2_수학_2단원_기본2_Q14","i3202035":"3-2_수학_2단원_기본2_Q15","i3202036":"3-2_수학_2단원_기본2_Q16","i3202037":"3-2_수학_2단원_기본2_Q17","i3202038":"3-2_수학_2단원_기본2_Q18","i3202039":"3-2_수학_2단원_기본2_Q19","i3202040":"3-2_수학_2단원_기본2_Q20","i3202041":"3-2_수학_2단원_기본3_Q01","i3202042":"3-2_수학_2단원_기본3_Q02","i3202043":"3-2_수학_2단원_기본3_Q03","i3202044":"3-2_수학_2단원_기본3_Q04","i3202045":"3-2_수학_2단원_기본3_Q05","i3202046":"3-2_수학_2단원_기본3_Q06","i3202047":"3-2_수학_2단원_기본3_Q07","i3202048":"3-2_수학_2단원_기본3_Q08","i3202049":"3-2_수학_2단원_기본3_Q09","i3202050":"3-2_수학_2단원_기본3_Q10","i3202051":"3-2_수학_2단원_기본3_Q11","i3202052":"3-2_수학_2단원_기본3_Q12","i3202053":"3-2_수학_2단원_기본3_Q13","i3202054":"3-2_수학_2단원_기본3_Q14","i3202055":"3-2_수학_2단원_기본3_Q15","i3202056":"3-2_수학_2단원_기본3_Q16","i3202057":"3-2_수학_2단원_기본3_Q17","i3202058":"3-2_수학_2단원_기본3_Q18","i3202059":"3-2_수학_2단원_기본3_Q19","i3202060":"3-2_수학_2단원_기본3_Q20","i3202061":"3-2_수학_2단원_기본4_Q01","i3202063":"3-2_수학_2단원_기본4_Q03","i3202064":"3-2_수학_2단원_기본4_Q04","i3202066":"3-2_수학_2단원_기본4_Q06","i3202067":"3-2_수학_2단원_기본4_Q07","i3202068":"3-2_수학_2단원_기본4_Q08","i3202069":"3-2_수학_2단원_기본4_Q09","i3202070":"3-2_수학_2단원_기본4_Q10","i3202071":"3-2_수학_2단원_기본4_Q11","i3202072":"3-2_수학_2단원_기본4_Q12","i3202073":"3-2_수학_2단원_기본4_Q13","i3202074":"3-2_수학_2단원_기본4_Q14","i3202075":"3-2_수학_2단원_기본4_Q15","i3202076":"3-2_수학_2단원_기본4_Q16","i3202077":"3-2_수학_2단원_기본4_Q17","i3202078":"3-2_수학_2단원_기본4_Q18","i3202079":"3-2_수학_2단원_기본4_Q19","i3202080":"3-2_수학_2단원_기본4_Q20","i3202081":"3-2_수학_2단원_기본5_Q01","i3202082":"3-2_수학_2단원_기본5_Q02","i3202083":"3-2_수학_2단원_기본5_Q03","i3202084":"3-2_수학_2단원_기본5_Q04","i3202085":"3-2_수학_2단원_기본5_Q05","i3202086":"3-2_수학_2단원_기본5_Q06","i3202087":"3-2_수학_2단원_기본5_Q07","i3202088":"3-2_수학_2단원_기본5_Q08","i3202089":"3-2_수학_2단원_기본5_Q09","i3202090":"3-2_수학_2단원_기본5_Q10","i3203001":"3-2_수학_3단원_기본1_Q01","i3203002":"3-2_수학_3단원_기본1_Q02","i3203003":"3-2_수학_3단원_기본1_Q03","i3203004":"3-2_수학_3단원_기본1_Q04","i3203005":"3-2_수학_3단원_기본1_Q05","i3203006":"3-2_수학_3단원_기본1_Q06","i3203007":"3-2_수학_3단원_기본1_Q07","i3203008":"3-2_수학_3단원_기본1_Q08","i3203009":"3-2_수학_3단원_기본1_Q09","i3203010":"3-2_수학_3단원_기본1_Q10","i3203011":"3-2_수학_3단원_기본1_Q11","i3203012":"3-2_수학_3단원_기본1_Q12","i3203013":"3-2_수학_3단원_기본1_Q13","i3203014":"3-2_수학_3단원_기본1_Q14","i3203015":"3-2_수학_3단원_기본1_Q16","i3203016":"3-2_수학_3단원_기본1_Q18","i3203017":"3-2_수학_3단원_기본1_Q19","i3203018":"3-2_수학_3단원_기본2_Q01","i3203019":"3-2_수학_3단원_기본2_Q02","i3203020":"3-2_수학_3단원_기본2_Q03","i3203021":"3-2_수학_3단원_기본2_Q04","i3203022":"3-2_수학_3단원_기본2_Q05","i3203023":"3-2_수학_3단원_기본2_Q06","i3203024":"3-2_수학_3단원_기본2_Q07","i3203025":"3-2_수학_3단원_기본2_Q08","i3203026":"3-2_수학_3단원_기본2_Q09","i3203027":"3-2_수학_3단원_기본2_Q10","i3203028":"3-2_수학_3단원_기본2_Q11","i3203029":"3-2_수학_3단원_기본2_Q12","i3203030":"3-2_수학_3단원_기본2_Q13","i3203031":"3-2_수학_3단원_기본2_Q14","i3203032":"3-2_수학_3단원_기본2_Q15","i3203033":"3-2_수학_3단원_기본2_Q16","i3203034":"3-2_수학_3단원_기본2_Q17","i3203036":"3-2_수학_3단원_기본3_Q02","i3203037":"3-2_수학_3단원_기본3_Q03","i3203038":"3-2_수학_3단원_기본3_Q04","i3203039":"3-2_수학_3단원_기본3_Q05","i3203040":"3-2_수학_3단원_기본3_Q06","i3203041":"3-2_수학_3단원_기본3_Q07","i3203042":"3-2_수학_3단원_기본3_Q08","i3203043":"3-2_수학_3단원_기본3_Q09","i3203044":"3-2_수학_3단원_기본3_Q10","i3203045":"3-2_수학_3단원_기본3_Q11","i3203046":"3-2_수학_3단원_기본3_Q12","i3203047":"3-2_수학_3단원_기본3_Q13","i3203048":"3-2_수학_3단원_기본3_Q15","i3203049":"3-2_수학_3단원_기본3_Q16","i3203050":"3-2_수학_3단원_기본3_Q19","i3203052":"3-2_수학_3단원_기본4_Q01","i3203053":"3-2_수학_3단원_기본4_Q02","i3203054":"3-2_수학_3단원_기본4_Q03","i3203055":"3-2_수학_3단원_기본4_Q04","i3203056":"3-2_수학_3단원_기본4_Q05","i3203057":"3-2_수학_3단원_기본4_Q06","i3203058":"3-2_수학_3단원_기본4_Q07","i3203059":"3-2_수학_3단원_기본4_Q08","i3203060":"3-2_수학_3단원_기본4_Q09","i3203061":"3-2_수학_3단원_기본4_Q10","i3203062":"3-2_수학_3단원_기본4_Q11","i3203063":"3-2_수학_3단원_기본4_Q12","i3203064":"3-2_수학_3단원_기본4_Q13","i3203065":"3-2_수학_3단원_기본4_Q14","i3203066":"3-2_수학_3단원_기본4_Q16","i3203067":"3-2_수학_3단원_기본4_Q18","i3203068":"3-2_수학_3단원_기본4_Q19","i3203069":"3-2_수학_3단원_기본5_Q01","i3203070":"3-2_수학_3단원_기본5_Q02","i3203071":"3-2_수학_3단원_기본5_Q03","i3203072":"3-2_수학_3단원_기본5_Q04","i3203073":"3-2_수학_3단원_기본5_Q05","i3203074":"3-2_수학_3단원_기본5_Q06","i3203075":"3-2_수학_3단원_기본5_Q07","i3204001":"3-2_수학_4단원_기본1_Q01","i3204002":"3-2_수학_4단원_기본1_Q02","i3204003":"3-2_수학_4단원_기본1_Q03","i3204004":"3-2_수학_4단원_기본1_Q04","i3204005":"3-2_수학_4단원_기본1_Q05","i3204006":"3-2_수학_4단원_기본1_Q06","i3204007":"3-2_수학_4단원_기본1_Q07","i3204008":"3-2_수학_4단원_기본1_Q08","i3204009":"3-2_수학_4단원_기본1_Q09","i3204010":"3-2_수학_4단원_기본1_Q10","i3204011":"3-2_수학_4단원_기본1_Q11","i3204012":"3-2_수학_4단원_기본1_Q12","i3204013":"3-2_수학_4단원_기본1_Q13","i3204014":"3-2_수학_4단원_기본1_Q14","i3204015":"3-2_수학_4단원_기본1_Q15","i3204016":"3-2_수학_4단원_기본1_Q16","i3204017":"3-2_수학_4단원_기본1_Q17","i3204018":"3-2_수학_4단원_기본1_Q18","i3204019":"3-2_수학_4단원_기본1_Q19","i3204020":"3-2_수학_4단원_기본1_Q20","i3204021":"3-2_수학_4단원_기본2_Q01","i3204022":"3-2_수학_4단원_기본2_Q02","i3204023":"3-2_수학_4단원_기본2_Q03","i3204024":"3-2_수학_4단원_기본2_Q04","i3204025":"3-2_수학_4단원_기본2_Q05","i3204026":"3-2_수학_4단원_기본2_Q06","i3204027":"3-2_수학_4단원_기본2_Q07","i3204028":"3-2_수학_4단원_기본2_Q08","i3204029":"3-2_수학_4단원_기본2_Q09","i3204031":"3-2_수학_4단원_기본2_Q11","i3204032":"3-2_수학_4단원_기본2_Q12","i3204033":"3-2_수학_4단원_기본2_Q13","i3204034":"3-2_수학_4단원_기본2_Q14","i3204035":"3-2_수학_4단원_기본2_Q15","i3204036":"3-2_수학_4단원_기본2_Q16","i3204037":"3-2_수학_4단원_기본2_Q17","i3204038":"3-2_수학_4단원_기본2_Q18","i3204039":"3-2_수학_4단원_기본2_Q19","i3204040":"3-2_수학_4단원_기본2_Q20","i3204041":"3-2_수학_4단원_기본3_Q01","i3204042":"3-2_수학_4단원_기본3_Q02","i3204043":"3-2_수학_4단원_기본3_Q03","i3204044":"3-2_수학_4단원_기본3_Q04","i3204045":"3-2_수학_4단원_기본3_Q05","i3204046":"3-2_수학_4단원_기본3_Q06","i3204047":"3-2_수학_4단원_기본3_Q07","i3204048":"3-2_수학_4단원_기본3_Q08","i3204049":"3-2_수학_4단원_기본3_Q09","i3204050":"3-2_수학_4단원_기본3_Q10","i3204052":"3-2_수학_4단원_기본3_Q12","i3204053":"3-2_수학_4단원_기본3_Q13","i3204054":"3-2_수학_4단원_기본3_Q14","i3204055":"3-2_수학_4단원_기본3_Q15","i3204056":"3-2_수학_4단원_기본3_Q16","i3204057":"3-2_수학_4단원_기본3_Q17","i3204058":"3-2_수학_4단원_기본3_Q18","i3204059":"3-2_수학_4단원_기본3_Q19","i3204060":"3-2_수학_4단원_기본3_Q20","i3204061":"3-2_수학_4단원_기본4_Q01","i3204062":"3-2_수학_4단원_기본4_Q02","i3204063":"3-2_수학_4단원_기본4_Q03","i3204064":"3-2_수학_4단원_기본4_Q04","i3204065":"3-2_수학_4단원_기본4_Q05","i3204066":"3-2_수학_4단원_기본4_Q06","i3204067":"3-2_수학_4단원_기본4_Q07","i3204068":"3-2_수학_4단원_기본4_Q08","i3204069":"3-2_수학_4단원_기본4_Q09","i3204070":"3-2_수학_4단원_기본4_Q10","i3204071":"3-2_수학_4단원_기본4_Q11","i3204072":"3-2_수학_4단원_기본4_Q12","i3204073":"3-2_수학_4단원_기본4_Q13","i3204074":"3-2_수학_4단원_기본4_Q14","i3204075":"3-2_수학_4단원_기본4_Q15","i3204076":"3-2_수학_4단원_기본4_Q16","i3204077":"3-2_수학_4단원_기본4_Q17","i3204078":"3-2_수학_4단원_기본4_Q18","i3204079":"3-2_수학_4단원_기본4_Q19","i3204080":"3-2_수학_4단원_기본4_Q20","i3204081":"3-2_수학_4단원_기본5_Q01","i3204082":"3-2_수학_4단원_기본5_Q02","i3204083":"3-2_수학_4단원_기본5_Q03","i3204084":"3-2_수학_4단원_기본5_Q04","i3204085":"3-2_수학_4단원_기본5_Q05","i3204086":"3-2_수학_4단원_기본5_Q06","i3204087":"3-2_수학_4단원_기본5_Q07","i3204088":"3-2_수학_4단원_기본5_Q08","i3204089":"3-2_수학_4단원_기본5_Q09","i3204090":"3-2_수학_4단원_기본5_Q10","i3205001":"3-2_수학_5단원_기본1_Q01","i3205002":"3-2_수학_5단원_기본1_Q02","i3205003":"3-2_수학_5단원_기본1_Q03","i3205004":"3-2_수학_5단원_기본1_Q04","i3205005":"3-2_수학_5단원_기본1_Q05","i3205006":"3-2_수학_5단원_기본1_Q06","i3205007":"3-2_수학_5단원_기본1_Q07","i3205008":"3-2_수학_5단원_기본1_Q08","i3205009":"3-2_수학_5단원_기본1_Q09","i3205010":"3-2_수학_5단원_기본1_Q10","i3205011":"3-2_수학_5단원_기본1_Q11","i3205012":"3-2_수학_5단원_기본1_Q12","i3205013":"3-2_수학_5단원_기본1_Q13","i3205014":"3-2_수학_5단원_기본1_Q14","i3205015":"3-2_수학_5단원_기본1_Q15","i3205016":"3-2_수학_5단원_기본1_Q16","i3205017":"3-2_수학_5단원_기본1_Q17","i3205018":"3-2_수학_5단원_기본1_Q18","i3205019":"3-2_수학_5단원_기본1_Q19","i3205020":"3-2_수학_5단원_기본1_Q20","i3205021":"3-2_수학_5단원_기본2_Q01","i3205022":"3-2_수학_5단원_기본2_Q02","i3205023":"3-2_수학_5단원_기본2_Q03","i3205024":"3-2_수학_5단원_기본2_Q04","i3205025":"3-2_수학_5단원_기본2_Q05","i3205026":"3-2_수학_5단원_기본2_Q06","i3205027":"3-2_수학_5단원_기본2_Q07","i3205028":"3-2_수학_5단원_기본2_Q08","i3205029":"3-2_수학_5단원_기본2_Q09","i3205030":"3-2_수학_5단원_기본2_Q10","i3205031":"3-2_수학_5단원_기본2_Q11","i3205032":"3-2_수학_5단원_기본2_Q12","i3205033":"3-2_수학_5단원_기본2_Q13","i3205034":"3-2_수학_5단원_기본2_Q14","i3205035":"3-2_수학_5단원_기본2_Q15","i3205036":"3-2_수학_5단원_기본2_Q16","i3205037":"3-2_수학_5단원_기본2_Q17","i3205038":"3-2_수학_5단원_기본2_Q18","i3205039":"3-2_수학_5단원_기본2_Q19","i3205040":"3-2_수학_5단원_기본2_Q20","i3205041":"3-2_수학_5단원_기본3_Q01","i3205042":"3-2_수학_5단원_기본3_Q02","i3205043":"3-2_수학_5단원_기본3_Q03","i3205044":"3-2_수학_5단원_기본3_Q04","i3205045":"3-2_수학_5단원_기본3_Q05","i3205046":"3-2_수학_5단원_기본3_Q06","i3205047":"3-2_수학_5단원_기본3_Q07","i3205048":"3-2_수학_5단원_기본3_Q08","i3205049":"3-2_수학_5단원_기본3_Q09","i3205050":"3-2_수학_5단원_기본3_Q10","i3205051":"3-2_수학_5단원_기본3_Q11","i3205052":"3-2_수학_5단원_기본3_Q12","i3205053":"3-2_수학_5단원_기본3_Q13","i3205054":"3-2_수학_5단원_기본3_Q14","i3205055":"3-2_수학_5단원_기본3_Q15","i3205056":"3-2_수학_5단원_기본3_Q16","i3205057":"3-2_수학_5단원_기본3_Q17","i3205058":"3-2_수학_5단원_기본3_Q18","i3205059":"3-2_수학_5단원_기본3_Q19","i3205060":"3-2_수학_5단원_기본3_Q20","i3205061":"3-2_수학_5단원_기본4_Q01","i3205062":"3-2_수학_5단원_기본4_Q02","i3205063":"3-2_수학_5단원_기본4_Q03","i3205064":"3-2_수학_5단원_기본4_Q04","i3205065":"3-2_수학_5단원_기본4_Q05","i3205066":"3-2_수학_5단원_기본4_Q06","i3205067":"3-2_수학_5단원_기본4_Q07","i3205068":"3-2_수학_5단원_기본4_Q08","i3205069":"3-2_수학_5단원_기본4_Q09","i3205070":"3-2_수학_5단원_기본4_Q10","i3205071":"3-2_수학_5단원_기본4_Q11","i3205072":"3-2_수학_5단원_기본4_Q12","i3205073":"3-2_수학_5단원_기본4_Q13","i3205074":"3-2_수학_5단원_기본4_Q14","i3205075":"3-2_수학_5단원_기본4_Q15","i3205076":"3-2_수학_5단원_기본4_Q16","i3205077":"3-2_수학_5단원_기본4_Q17","i3205078":"3-2_수학_5단원_기본4_Q18","i3205079":"3-2_수학_5단원_기본4_Q19","i3205080":"3-2_수학_5단원_기본4_Q20","i3205081":"3-2_수학_5단원_기본5_Q01","i3205082":"3-2_수학_5단원_기본5_Q02","i3205083":"3-2_수학_5단원_기본5_Q03","i3205084":"3-2_수학_5단원_기본5_Q04","i3205085":"3-2_수학_5단원_기본5_Q05","i3205086":"3-2_수학_5단원_기본5_Q06","i3205087":"3-2_수학_5단원_기본5_Q07","i3205088":"3-2_수학_5단원_기본5_Q08","i3205089":"3-2_수학_5단원_기본5_Q09","i3205090":"3-2_수학_5단원_기본5_Q10","i3206001":"3-2_수학_6단원_기본1_Q01","i3206002":"3-2_수학_6단원_기본1_Q02","i3206003":"3-2_수학_6단원_기본1_Q03","i3206004":"3-2_수학_6단원_기본1_Q04","i3206005":"3-2_수학_6단원_기본1_Q05","i3206006":"3-2_수학_6단원_기본1_Q06","i3206007":"3-2_수학_6단원_기본1_Q07","i3206008":"3-2_수학_6단원_기본1_Q08","i3206009":"3-2_수학_6단원_기본1_Q09","i3206010":"3-2_수학_6단원_기본1_Q10","i3206011":"3-2_수학_6단원_기본1_Q11","i3206012":"3-2_수학_6단원_기본1_Q12","i3206013":"3-2_수학_6단원_기본1_Q13","i3206014":"3-2_수학_6단원_기본1_Q14","i3206015":"3-2_수학_6단원_기본1_Q15","i3206016":"3-2_수학_6단원_기본1_Q17","i3206017":"3-2_수학_6단원_기본1_Q19","i3206018":"3-2_수학_6단원_기본2_Q01","i3206019":"3-2_수학_6단원_기본2_Q02","i3206020":"3-2_수학_6단원_기본2_Q03","i3206021":"3-2_수학_6단원_기본2_Q04","i3206022":"3-2_수학_6단원_기본2_Q05","i3206023":"3-2_수학_6단원_기본2_Q06","i3206024":"3-2_수학_6단원_기본2_Q07","i3206025":"3-2_수학_6단원_기본2_Q08","i3206026":"3-2_수학_6단원_기본2_Q09","i3206027":"3-2_수학_6단원_기본2_Q11","i3206028":"3-2_수학_6단원_기본2_Q12","i3206029":"3-2_수학_6단원_기본2_Q13","i3206030":"3-2_수학_6단원_기본2_Q14","i3206031":"3-2_수학_6단원_기본2_Q15","i3206032":"3-2_수학_6단원_기본2_Q16","i3206033":"3-2_수학_6단원_기본2_Q18","i3206034":"3-2_수학_6단원_기본2_Q20","i3206035":"3-2_수학_6단원_기본3_Q01","i3206036":"3-2_수학_6단원_기본3_Q02","i3206037":"3-2_수학_6단원_기본3_Q03","i3206038":"3-2_수학_6단원_기본3_Q04","i3206039":"3-2_수학_6단원_기본3_Q05","i3206040":"3-2_수학_6단원_기본3_Q06","i3206041":"3-2_수학_6단원_기본3_Q07","i3206042":"3-2_수학_6단원_기본3_Q08","i3206043":"3-2_수학_6단원_기본3_Q09","i3206044":"3-2_수학_6단원_기본3_Q11","i3206045":"3-2_수학_6단원_기본3_Q12","i3206046":"3-2_수학_6단원_기본3_Q13","i3206047":"3-2_수학_6단원_기본3_Q14","i3206048":"3-2_수학_6단원_기본3_Q16","i3206049":"3-2_수학_6단원_기본3_Q17","i3206050":"3-2_수학_6단원_기본3_Q18","i3206051":"3-2_수학_6단원_기본3_Q19","i3206052":"3-2_수학_6단원_기본3_Q20","i3206053":"3-2_수학_6단원_기본4_Q01","i3206054":"3-2_수학_6단원_기본4_Q02","i3206055":"3-2_수학_6단원_기본4_Q03","i3206056":"3-2_수학_6단원_기본4_Q04","i3206057":"3-2_수학_6단원_기본4_Q05","i3206058":"3-2_수학_6단원_기본4_Q06","i3206059":"3-2_수학_6단원_기본4_Q07","i3206060":"3-2_수학_6단원_기본4_Q08","i3206061":"3-2_수학_6단원_기본4_Q09","i3206062":"3-2_수학_6단원_기본4_Q10","i3206063":"3-2_수학_6단원_기본4_Q11","i3206064":"3-2_수학_6단원_기본4_Q12","i3206065":"3-2_수학_6단원_기본4_Q13","i3206066":"3-2_수학_6단원_기본4_Q14","i3206067":"3-2_수학_6단원_기본4_Q16","i3206068":"3-2_수학_6단원_기본4_Q17","i3206069":"3-2_수학_6단원_기본4_Q18","i3206070":"3-2_수학_6단원_기본4_Q20","i3206071":"3-2_수학_6단원_기본5_Q01","i3206072":"3-2_수학_6단원_기본5_Q02","i3206073":"3-2_수학_6단원_기본5_Q03","i3206074":"3-2_수학_6단원_기본5_Q04","i3206075":"3-2_수학_6단원_기본5_Q06","i3206076":"3-2_수학_6단원_기본5_Q07","i3206077":"3-2_수학_6단원_기본5_Q08"});}
