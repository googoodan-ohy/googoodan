// ---- add_51
if(!CALLS['add_51']){CALLS['add_51']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

/* 초등 5학년 1학기(5-1) 수학 QR 자동채점 동적 문제 생성기 통합 번들 (407문항) */

(function (global) {
  'use strict';

  const FONT_FAMILY = "'Noto Sans CJK KR', 'Malgun Gothic', 'Apple SD Gothic Neo', sans-serif";

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(n) {
    if (typeof n !== 'number' || !Number.isFinite(n)) {
      throw new Error('Invalid numeric coordinate: ' + n);
    }
    return Number(n.toFixed(2));
  }

  function deg2rad(deg) {
    return (deg * Math.PI) / 180;
  }

  function polar(cx, cy, r, angleDeg) {
    const rad = deg2rad(angleDeg);
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  }

  function svgWrap(w, h, body, extraStyle) {
    const bg = extraStyle && extraStyle.bg
      ? `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${extraStyle.bg}"/>`
      : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}" style="font-family:${FONT_FAMILY};">${bg}${body}</svg>`;
  }

  // WeasyPrint-compatible 2-layer halo text (never uses SVG stroke-order attributes)
  function haloText(x, y, text, opts) {
    const o = opts || {};
    const size = o.size || 15;
    const fill = o.fill || '#111827';
    const anchor = o.anchor || 'middle';
    const weight = o.weight || '600';
    const dy = o.dy !== undefined ? o.dy : '0.35em';
    const haloColor = o.haloColor || '#ffffff';
    const haloWidth = o.haloWidth !== undefined ? o.haloWidth : 3.5;
    const rotate = o.rotate ? ` transform="rotate(${fmt(o.rotate)} ${fmt(x)} ${fmt(y)})"` : '';
    const common = `x="${fmt(x)}" y="${fmt(y)}" dy="${dy}" text-anchor="${anchor}" font-size="${fmt(size)}" font-weight="${weight}" font-family="${FONT_FAMILY}"${rotate}`;
    const safe = esc(text);
    if (haloWidth <= 0) {
      return `<text ${common} fill="${fill}">${safe}</text>`;
    }
    return (
      `<text ${common} fill="none" stroke="${haloColor}" stroke-width="${fmt(haloWidth)}" stroke-linejoin="round">${safe}</text>` +
      `<text ${common} fill="${fill}">${safe}</text>`
    );
  }

  function line(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.8;
    const cap = o.lineCap || 'round';
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    return `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linecap="${cap}"${dash}/>`;
  }

  function circle(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : 'none';
    const stroke = o.stroke || 'none';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.5;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"${dash}/>`;
  }

  function ellipse(cx, cy, rx, ry, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : '#ffffff';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.5;
    return `<ellipse cx="${fmt(cx)}" cy="${fmt(cy)}" rx="${fmt(rx)}" ry="${fmt(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"/>`;
  }

  function rect(x, y, w, h, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : '#ffffff';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.5;
    const rx = o.rx !== undefined ? o.rx : 0;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    return `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" rx="${fmt(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"${dash}/>`;
  }

  function polygon(pts, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : 'none';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.8;
    const join = o.lineJoin || 'round';
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    const pstr = pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' ');
    return `<polygon points="${pstr}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linejoin="${join}"${dash}/>`;
  }

  function polyline(pts, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : 'none';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.8;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    const pstr = pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' ');
    return `<polyline points="${pstr}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linejoin="round" stroke-linecap="round"${dash}/>`;
  }

  function path(d, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : 'none';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.8;
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    const cap = o.lineCap || 'round';
    const join = o.lineJoin || 'round';
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linecap="${cap}" stroke-linejoin="${join}"${dash}/>`;
  }

  // Right angle mark between two ray directions (deg1, deg2 in math coords)
  function rightAngleMark(cx, cy, deg1, deg2, size, opts) {
    const o = opts || {};
    const s = size || 10;
    const u1 = polar(0, 0, s, deg1);
    const u2 = polar(0, 0, s, deg2);
    const p1 = [cx + u1[0], cy + u1[1]];
    const p2 = [cx + u1[0] + u2[0], cy + u1[1] + u2[1]];
    const p3 = [cx + u2[0], cy + u2[1]];
    return polyline([p1, p2, p3], {
      stroke: o.stroke || '#dc2626',
      strokeWidth: o.strokeWidth || 1.4,
      fill: 'none'
    });
  }

  // Right angle mark given two unit/non-unit direction vectors [vx1,vy1], [vx2,vy2] in SVG coords
  function rightAngleVec(cx, cy, v1, v2, size, opts) {
    const o = opts || {};
    const s = size || 10;
    const l1 = Math.hypot(v1[0], v1[1]) || 1;
    const l2 = Math.hypot(v2[0], v2[1]) || 1;
    const u1 = [(v1[0] / l1) * s, (v1[1] / l1) * s];
    const u2 = [(v2[0] / l2) * s, (v2[1] / l2) * s];
    return polyline(
      [
        [cx + u1[0], cy + u1[1]],
        [cx + u1[0] + u2[0], cy + u1[1] + u2[1]],
        [cx + u2[0], cy + u2[1]]
      ],
      { stroke: o.stroke || '#dc2626', strokeWidth: o.strokeWidth || 1.4, fill: 'none' }
    );
  }

  function arrowHead(tx, ty, angleDeg, size, fill) {
    const s = size || 8;
    const p1 = polar(tx, ty, s, angleDeg + 150);
    const p2 = polar(tx, ty, s, angleDeg - 150);
    return polygon([[tx, ty], p1, p2], { fill: fill || '#111827', stroke: 'none', strokeWidth: 0 });
  }

  function curvedArrow(x1, y1, qx, qy, x2, y2, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth || 1.6;
    const p = `<path d="M ${fmt(x1)} ${fmt(y1)} Q ${fmt(qx)} ${fmt(qy)} ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linecap="round"/>`;
    const ang = (Math.atan2(-(y2 - qy), x2 - qx) * 180) / Math.PI;
    return p + arrowHead(x2, y2, ang, o.headSize || 7, stroke);
  }

  // Stacked fraction centered at (cx, cy). Supports optional whole part.
  function fraction(cx, cy, num, den, opts) {
    const o = opts || {};
    const size = o.size || 13;
    const fill = o.fill || '#111827';
    const weight = o.weight || '600';
    const haloWidth = o.haloWidth !== undefined ? o.haloWidth : 3;
    const whole = o.whole !== undefined && o.whole !== null && o.whole !== '' ? String(o.whole) : '';
    const numStr = String(num);
    const denStr = String(den);
    const barW = Math.max(numStr.length, denStr.length) * (size * 0.62) + 6;
    let out = '';
    let fx = cx;
    if (whole) {
      const wholeW = whole.length * (size * 0.72) + 4;
      const totalW = wholeW + barW;
      const wx = cx - totalW / 2 + wholeW / 2 - 1;
      fx = cx + totalW / 2 - barW / 2 + 1;
      out += haloText(wx, cy, whole, { size: size * 1.15, fill, weight, haloWidth });
    }
    out += haloText(fx, cy - size * 0.62, numStr, { size, fill, weight, haloWidth });
    out += line(fx - barW / 2, cy, fx + barW / 2, cy, { stroke: fill, strokeWidth: 1.3 });
    out += haloText(fx, cy + size * 0.68, denStr, { size, fill, weight, haloWidth });
    return out;
  }

  // Blank box □ centered at (cx, cy)
  function blankBox(cx, cy, w, h, opts) {
    const o = opts || {};
    return rect(cx - w / 2, cy - h / 2, w, h, {
      fill: o.fill || '#ffffff',
      stroke: o.stroke || '#334155',
      strokeWidth: o.strokeWidth || 1.3,
      rx: o.rx || 2
    });
  }

  // Dashed curved dimension arc between (x1, y1) and (x2, y2) with perpendicular bulge
  // Positive bulge bends to the left of vector (x1->x2) in SVG coords (i.e. outward for CW or upward for L->R)
  function dimArc(x1, y1, x2, y2, bulge, label, opts) {
    const o = opts || {};
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Left-hand normal in SVG coords: (dy/len, -dx/len) -> for L->R (dx>0, dy=0), normal is (0, -1) UP
    const nx = dy / len;
    const ny = -dx / len;
    const cx = mx + nx * bulge * 2;
    const cy = my + ny * bulge * 2;
    const apexX = mx + nx * bulge;
    const apexY = my + ny * bulge;

    let out = `<path d="M ${fmt(x1)} ${fmt(y1)} Q ${fmt(cx)} ${fmt(cy)} ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${o.stroke || '#475569'}" stroke-width="${fmt(o.strokeWidth || 1.2)}" stroke-dasharray="${o.dash || '4,3'}"/>`;

    if (label !== null && label !== undefined && label !== '') {
      const lx = apexX + (o.labelDx || 0);
      const ly = apexY + (o.labelDy || 0);
      if (typeof label === 'object' && label.type === 'blank') {
        const bw = label.w || 28;
        const bh = label.h || 22;
        out += blankBox(lx, ly, bw, bh);
        if (label.unit) {
          out += haloText(lx + bw / 2 + 4, ly, label.unit, {
            size: o.size || 13,
            anchor: 'start',
            weight: '600',
            haloWidth: 3.5
          });
        }
      } else if (typeof label === 'object' && label.type === 'frac') {
        const u = label.unit || '';
        const shift = u ? -10 : 0;
        out += fraction(lx + shift, ly, label.num, label.den, {
          whole: label.whole,
          size: o.size || 12,
          haloWidth: 3.5
        });
        if (u) {
          out += haloText(lx + shift + (label.whole ? 24 : 14), ly, u, {
            size: o.size || 13,
            anchor: 'start',
            haloWidth: 3.5
          });
        }
      } else {
        out += haloText(lx, ly, String(label), {
          size: o.size || 13,
          fill: o.fill || '#111827',
          weight: o.weight || '600',
          haloWidth: o.haloWidth !== undefined ? o.haloWidth : 4
        });
      }
    }
    return out;
  }

  // Unit grid (1 cm² blue grid)
  function unitGrid(x, y, cols, rows, cell, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#93c5fd';
    const border = o.border || '#60a5fa';
    const w = cols * cell;
    const h = rows * cell;
    let out = rect(x, y, w, h, { fill: '#f8fbff', stroke: border, strokeWidth: 1 });
    for (let c = 1; c < cols; c++) {
      out += line(x + c * cell, y, x + c * cell, y + h, { stroke, strokeWidth: 0.8, dash: '2,2' });
    }
    for (let r = 1; r < rows; r++) {
      out += line(x, y + r * cell, x + w, y + r * cell, { stroke, strokeWidth: 0.8, dash: '2,2' });
    }
    if (o.showUnit) {
      out += rect(x, y, cell, cell, { fill: '#dbeafe', stroke: border, strokeWidth: 1 });
      out += haloText(x + cell / 2, y + cell / 2, '1 cm²', {
        size: Math.max(7.5, cell * 0.34),
        fill: '#1e3a8a',
        weight: '700',
        haloWidth: 0
      });
    }
    return out;
  }

  // Neutral geometric speaker badge (Strategy A copyright-safe replacement for cartoon characters)
  function avatarBadge(cx, cy, r, name, color) {
    const palette = {
      blue:   { bg: '#dbeafe', border: '#2563eb', text: '#1e40af' },
      teal:   { bg: '#ccfbf1', border: '#0d9488', text: '#115e59' },
      amber:  { bg: '#fef3c7', border: '#d97706', text: '#92400e' },
      rose:   { bg: '#ffe4e6', border: '#e11d48', text: '#9f1239' },
      violet: { bg: '#ede9fe', border: '#7c3aed', text: '#5b21b6' },
      slate:  { bg: '#f1f5f9', border: '#475569', text: '#1e293b' }
    };
    const p = palette[color] || palette.blue;
    const initial = name ? String(name).trim().charAt(0) : 'A';
    let out = '';
    out += circle(cx, cy, r, { fill: p.bg, stroke: p.border, strokeWidth: 2 });
    // Minimal geometric head-and-shoulders silhouette OR crisp monogram
    out += haloText(cx, cy, initial, { size: r * 0.9, fill: p.text, weight: '700', haloWidth: 0 });
    if (name) {
      out += haloText(cx, cy + r + 13, name, { size: 12, fill: '#1e293b', weight: '700', haloWidth: 2.5 });
    }
    return out;
  }

  // Measure and render a single rich line containing strings and {frac:[w,n,d]} tokens
  function measureRichToken(tok, size) {
    if (typeof tok === 'string') {
      let w = 0;
      for (const ch of tok) {
        if (/[가-힣]/.test(ch)) w += size * 0.96;
        else if (ch === ' ') w += size * 0.34;
        else if (/[0-9]/.test(ch)) w += size * 0.62;
        else w += size * 0.56;
      }
      return w;
    }
    if (tok && tok.frac) {
      const [whole, n, d] = tok.frac;
      const barW = Math.max(String(n).length, String(d).length) * (size * 0.55) + 8;
      const wholeW = whole !== '' && whole !== null && whole !== undefined ? String(whole).length * (size * 0.68) + 3 : 0;
      return wholeW + barW + 6;
    }
    return 0;
  }

  function renderRichLine(cx, cy, tokens, opts) {
    const o = opts || {};
    const size = o.size || 13;
    const fill = o.fill || '#111827';
    const align = o.align || 'center';
    const widths = tokens.map((t) => measureRichToken(t, size));
    const totalW = widths.reduce((a, b) => a + b, 0);
    let curX = align === 'left' ? cx : align === 'right' ? cx - totalW : cx - totalW / 2;
    let out = '';
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const tw = widths[i];
      if (typeof tok === 'string') {
        out += haloText(curX + tw / 2, cy, tok, { size, fill, weight: o.weight || '500', haloWidth: 0 });
      } else if (tok && tok.frac) {
        const [whole, n, d] = tok.frac;
        out += fraction(curX + tw / 2, cy, n, d, { whole, size: size * 0.85, fill, haloWidth: 0 });
      }
      curX += tw;
    }
    return out;
  }

  const PT = {
    FONT_FAMILY,
    esc,
    fmt,
    deg2rad,
    polar,
    svgWrap,
    haloText,
    line,
    circle,
    ellipse,
    rect,
    polygon,
    polyline,
    path,
    rightAngleMark,
    rightAngleVec,
    arrowHead,
    curvedArrow,
    fraction,
    blankBox,
    dimArc,
    unitGrid,
    avatarBadge,
    renderRichLine
  };

  global.PT = PT;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_01_PROB_LINE.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_01_PROB_LINE',
    img_ids: ['IMG_0357', 'IMG_0358', 'IMG_0360'],
    strategy: 'STD',
    defaultParams: { mode: 'basic', midNum: 1, midDen: 2, showWords: false },
    variationParams: { mode: 'basic', midNum: 1, midDen: 2, showWords: false, ticks: 4 },
    perImageParams: {
      IMG_0357: {
        defaultParams: { mode: 'basic', midNum: 1, midDen: 2, ticks: 2 },
        variationParams: { mode: 'basic', midNum: 1, midDen: 2, ticks: 4 }
      },
      IMG_0358: {
        defaultParams: { mode: 'basic', midNum: 1, midDen: 2, ticks: 2 },
        variationParams: { mode: 'basic', midNum: 1, midDen: 2, ticks: 4, markerAt: 0.75 }
      },
      IMG_0360: {
        defaultParams: {
          mode: 'blanks',
          topLabels: ['불가능하다', null, '확실하다'],
          bottomLabels: [null, { num: 1, den: 2 }, '1']
        },
        variationParams: {
          mode: 'blanks',
          topLabels: ['불가능하다', '반반이다', null],
          bottomLabels: ['0', null, '1']
        }
      }
    },
    render(params, PT) {
      const p = params || {};
      const w = 440;
      const h = p.mode === 'blanks' ? 148 : 96;
      const x1 = 56, x2 = 384;
      const y = p.mode === 'blanks' ? 80 : 34;
      let body = '';

      body += PT.line(x1, y, x2, y, { stroke: '#111827', strokeWidth: 2 });

      if (p.mode === 'blanks') {
        const xs = [x1, (x1 + x2) / 2, x2];
        const tops = p.topLabels || ['불가능하다', null, '확실하다'];
        const bots = p.bottomLabels || [null, { num: 1, den: 2 }, '1'];
        for (let i = 0; i < 3; i++) {
          body += PT.line(xs[i], y - 8, xs[i], y + 8, { stroke: '#111827', strokeWidth: 1.8 });
          if (tops[i] === null) {
            body += PT.blankBox(xs[i], y - 34, 86, 30, { rx: 4 });
          } else {
            body += PT.haloText(xs[i], y - 28, tops[i], { size: 15, weight: '600', haloWidth: 0 });
          }
          if (bots[i] === null) {
            body += PT.blankBox(xs[i], y + 32, 34, 34, { rx: 3 });
          } else if (typeof bots[i] === 'object') {
            body += PT.fraction(xs[i], y + 32, bots[i].num, bots[i].den, { size: 14, haloWidth: 0 });
          } else {
            body += PT.haloText(xs[i], y + 28, String(bots[i]), { size: 16, weight: '600', haloWidth: 0 });
          }
        }
      } else {
        const ticks = p.ticks || 2;
        for (let i = 0; i <= ticks; i++) {
          const tx = x1 + ((x2 - x1) * i) / ticks;
          const isMajor = i === 0 || i === ticks || i * 2 === ticks;
          body += PT.line(tx, y - (isMajor ? 9 : 5), tx, y + (isMajor ? 9 : 5), {
            stroke: '#111827',
            strokeWidth: isMajor ? 1.8 : 1.2
          });
        }
        body += PT.haloText(x1, y + 26, '0', { size: 16, weight: '600', haloWidth: 0 });
        body += PT.fraction((x1 + x2) / 2, y + 32, p.midNum || 1, p.midDen || 2, { size: 14, haloWidth: 0 });
        body += PT.haloText(x2, y + 26, '1', { size: 16, weight: '600', haloWidth: 0 });
        if (typeof p.markerAt === 'number') {
          const mx = x1 + (x2 - x1) * p.markerAt;
          body += PT.line(mx, y - 24, mx, y - 10, { stroke: '#2563eb', strokeWidth: 2 });
          body += PT.arrowHead(mx, y - 7, 270, 7, '#2563eb');
        }
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_02_SPINNERS.js ---
(function (global) {
  'use strict';

  function drawSpinner(cx, cy, r, shadedFrac, label, PT) {
    let out = '';
    out += PT.haloText(cx - r - 14, cy - r + 10, label, { size: 16, weight: '700', haloWidth: 0 });
    out += PT.circle(cx, cy, r, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.8 });

    if (shadedFrac >= 0.999) {
      out += PT.circle(cx, cy, r, { fill: '#1e293b', stroke: '#111827', strokeWidth: 1.8 });
    } else if (shadedFrac > 0.001) {
      // Shaded clockwise starting from 12 o'clock (90 deg math)
      // In SVG coords: 12 o'clock is (cx, cy - r), clockwise by sweepDeg
      const sweepDeg = shadedFrac * 360;
      const startDeg = 90;
      const endDeg = 90 - sweepDeg;
      const p1 = PT.polar(cx, cy, r, startDeg);
      const p2 = PT.polar(cx, cy, r, endDeg);
      const largeArc = sweepDeg > 180 ? 1 : 0;
      // SVG sweep-flag=1 is clockwise
      const d = `M ${PT.fmt(cx)} ${PT.fmt(cy)} L ${PT.fmt(p1[0])} ${PT.fmt(p1[1])} A ${PT.fmt(r)} ${PT.fmt(r)} 0 ${largeArc} 1 ${PT.fmt(p2[0])} ${PT.fmt(p2[1])} Z`;
      out += PT.path(d, { fill: '#1e293b', stroke: '#111827', strokeWidth: 1.4 });
    }

    // Center pointer arrow pointing up
    const arrowH = r * 0.72;
    const pts = [
      [cx, cy - arrowH],
      [cx + 7, cy - arrowH + 12],
      [cx + 3, cy - arrowH + 12],
      [cx + 3, cy],
      [cx - 3, cy],
      [cx - 3, cy - arrowH + 12],
      [cx - 7, cy - arrowH + 12]
    ];
    out += PT.polygon(pts, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.3 });
    out += PT.circle(cx, cy, 4.5, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5 });
    return out;
  }

  const tpl = {
    id: 'TPL_G5_B4_02_SPINNERS',
    img_ids: ['IMG_0359'],
    strategy: 'B',
    defaultParams: {
      items: [
        { label: '가', shaded: 0 },
        { label: '나', shaded: 0.75 },
        { label: '다', shaded: 0.5 }
      ]
    },
    variationParams: {
      items: [
        { label: '가', shaded: 0.25 },
        { label: '나', shaded: 0.5 },
        { label: '다', shaded: 1.0 }
      ]
    },
    perImageParams: {
      IMG_0359: {
        defaultParams: {
          items: [
            { label: '가', shaded: 0 },
            { label: '나', shaded: 0.75 },
            { label: '다', shaded: 0.5 }
          ]
        },
        variationParams: {
          items: [
            { label: '가', shaded: 0.25 },
            { label: '나', shaded: 0.5 },
            { label: '다', shaded: 1.0 }
          ]
        }
      }
    },
    render(params, PT) {
      const items = (params && params.items) || tpl.defaultParams.items;
      const r = 46;
      const gap = 148;
      const w = 70 + (items.length - 1) * gap + 70;
      const h = 124;
      const cy = 64;
      let body = '';
      for (let i = 0; i < items.length; i++) {
        const cx = 74 + i * gap;
        body += drawSpinner(cx, cy, r, items[i].shaded, items[i].label, PT);
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_03_CALC_CHAIN.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_03_CALC_CHAIN',
    img_ids: ['IMG_0361', 'IMG_0405'],
    strategy: 'STD',
    defaultParams: { mode: 'arcChain', start: '62', ops: ['-15', '+7'], end: '' },
    variationParams: { mode: 'arcChain', start: '84', ops: ['-26', '+13'], end: '' },
    perImageParams: {
      IMG_0361: {
        defaultParams: { mode: 'arcChain', start: '62', ops: ['-15', '+7'], end: '' },
        variationParams: { mode: 'arcChain', start: '75', ops: ['-18', '+9'], end: '' }
      },
      IMG_0405: {
        defaultParams: {
          mode: 'machine',
          left: { whole: 3, num: 1, den: 9 },
          op: '-',
          right: { whole: '', num: 8, den: 15 }
        },
        variationParams: {
          mode: 'machine',
          left: { whole: 4, num: 1, den: 6 },
          op: '-',
          right: { whole: '', num: 7, den: 12 }
        }
      }
    },
    render(params, PT) {
      const p = params || {};
      if (p.mode === 'machine') {
        const w = 320, h = 116;
        let body = '';
        // Left fraction
        body += PT.fraction(42, 58, p.left.num, p.left.den, { whole: p.left.whole, size: 15, haloWidth: 0 });
        // Left arrow into machine
        body += PT.line(74, 58, 100, 58, { stroke: '#111827', strokeWidth: 2.2 });
        body += PT.arrowHead(104, 58, 0, 8, '#111827');

        // Machine box with flared entrance/exit
        const bx1 = 112, bx2 = 208, by1 = 18, by2 = 98;
        body += PT.polyline([[bx1 - 12, by1 + 14], [bx1, by1 + 22], [bx1, by1], [bx2, by1], [bx2, by1 + 22], [bx2 + 12, by1 + 14]], { strokeWidth: 1.6 });
        body += PT.polyline([[bx1 - 12, by2 - 14], [bx1, by2 - 22], [bx1, by2], [bx2, by2], [bx2, by2 - 22], [bx2 + 12, by2 - 14]], { strokeWidth: 1.6 });

        // Inside: op + blank box
        body += PT.haloText(134, 58, p.op || '-', { size: 22, weight: '700', haloWidth: 0 });
        body += PT.blankBox(172, 58, 42, 42, { rx: 2 });
        body += PT.haloText(172, 58, '?', { size: 20, weight: '600', haloWidth: 0 });

        // Right arrow out of machine
        body += PT.line(216, 58, 242, 58, { stroke: '#111827', strokeWidth: 2.2 });
        body += PT.arrowHead(246, 58, 0, 8, '#111827');
        // Right fraction
        body += PT.fraction(278, 58, p.right.num, p.right.den, { whole: p.right.whole, size: 15, haloWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      // Arc chain mode (IMG_0361)
      const w = 360, h = 104;
      let body = '';
      // Start box
      body += PT.rect(18, 60, 62, 28, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5, rx: 2 });
      body += PT.haloText(49, 74, String(p.start), { size: 16, weight: '600', haloWidth: 0 });

      // End box
      body += PT.rect(280, 60, 62, 28, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5, rx: 2 });
      if (p.end) {
        body += PT.haloText(311, 74, String(p.end), { size: 16, weight: '600', haloWidth: 0 });
      }

      // Smooth arch from start box top to end box top
      body += PT.curvedArrow(49, 58, 180, -4, 306, 55, { stroke: '#111827', strokeWidth: 1.5, headSize: 7 });

      // Two oval badges along the arch
      const ops = p.ops || ['-15', '+7'];
      const centers = [[126, 32], [234, 32]];
      for (let i = 0; i < Math.min(2, ops.length); i++) {
        body += PT.ellipse(centers[i][0], centers[i][1], 32, 16, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.4 });
        body += PT.haloText(centers[i][0], centers[i][1], ops[i], { size: 15, weight: '600', haloWidth: 0 });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_04_SPEECH_CARDS.js ---
(function (global) {
  'use strict';

  function drawBubble(x, y, w, h, tailSide, lines, PT) {
    let out = '';
    const r = 10;
    const ty = y + h / 2;
    let d;
    if (tailSide === 'left') {
      d = `M ${PT.fmt(x + r)} ${PT.fmt(y)} H ${PT.fmt(x + w - r)} Q ${PT.fmt(x + w)} ${PT.fmt(y)} ${PT.fmt(x + w)} ${PT.fmt(y + r)} V ${PT.fmt(y + h - r)} Q ${PT.fmt(x + w)} ${PT.fmt(y + h)} ${PT.fmt(x + w - r)} ${PT.fmt(y + h)} H ${PT.fmt(x + r)} Q ${PT.fmt(x)} ${PT.fmt(y + h)} ${PT.fmt(x)} ${PT.fmt(y + h - r)} V ${PT.fmt(ty + 6)} L ${PT.fmt(x - 10)} ${PT.fmt(ty)} L ${PT.fmt(x)} ${PT.fmt(ty - 6)} V ${PT.fmt(y + r)} Q ${PT.fmt(x)} ${PT.fmt(y)} ${PT.fmt(x + r)} ${PT.fmt(y)} Z`;
    } else {
      d = `M ${PT.fmt(x + r)} ${PT.fmt(y)} H ${PT.fmt(x + w - r)} Q ${PT.fmt(x + w)} ${PT.fmt(y)} ${PT.fmt(x + w)} ${PT.fmt(y + r)} V ${PT.fmt(ty - 6)} L ${PT.fmt(x + w + 10)} ${PT.fmt(ty)} L ${PT.fmt(x + w)} ${PT.fmt(ty + 6)} V ${PT.fmt(y + h - r)} Q ${PT.fmt(x + w)} ${PT.fmt(y + h)} ${PT.fmt(x + w - r)} ${PT.fmt(y + h)} H ${PT.fmt(x + r)} Q ${PT.fmt(x)} ${PT.fmt(y + h)} ${PT.fmt(x)} ${PT.fmt(y + h - r)} V ${PT.fmt(y + r)} Q ${PT.fmt(x)} ${PT.fmt(y)} ${PT.fmt(x + r)} ${PT.fmt(y)} Z`;
    }
    out += PT.path(d, { fill: '#ffffff', stroke: '#334155', strokeWidth: 1.5 });

    const n = lines.length;
    const hasFrac = lines.some((ln) => Array.isArray(ln) && ln.some((t) => t && t.frac));
    const lineH = hasFrac ? 32 : 21;
    const startY = y + h / 2 - ((n - 1) * lineH) / 2;
    for (let i = 0; i < n; i++) {
      const tokens = Array.isArray(lines[i]) ? lines[i] : [lines[i]];
      out += PT.renderRichLine(x + w / 2, startY + i * lineH, tokens, { size: 13.5, weight: '500' });
    }
    return out;
  }

  const tpl = {
    id: 'TPL_G5_B4_04_SPEECH_CARDS',
    img_ids: [
      'IMG_0362', 'IMG_0363', 'IMG_0365', 'IMG_0368', 'IMG_0370', 'IMG_0371',
      'IMG_0383', 'IMG_0395', 'IMG_0399', 'IMG_0404', 'IMG_0412', 'IMG_0451', 'IMG_0471'
    ],
    strategy: 'A',
    defaultParams: {
      speakers: [
        { name: '호연', side: 'left', color: 'amber', lines: ['120을 15로 나눈 몫에', '3을 곱한 수'] }
      ]
    },
    variationParams: {
      speakers: [
        { name: '지우', side: 'left', color: 'teal', lines: ['144를 12로 나눈 몫에', '4를 곱한 수'] }
      ]
    },
    perImageParams: {
      IMG_0362: {
        defaultParams: {
          speakers: [{ name: '호연', side: 'left', color: 'amber', lines: ['120을 15로 나눈 몫에', '3을 곱한 수'] }]
        },
        variationParams: {
          speakers: [{ name: '지우', side: 'left', color: 'teal', lines: ['144를 12로 나눈 몫에', '4를 곱한 수'] }]
        }
      },
      IMG_0363: {
        defaultParams: {
          speakers: [
            { name: '학생 가', side: 'left', color: 'blue', lines: ['껌이 30개씩', '6봉지가 있어.'] },
            { name: '학생 나', side: 'right', color: 'rose', lines: ['사탕은 22개씩', '8봉지가 있어.'] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '학생 가', side: 'left', color: 'teal', lines: ['초콜릿이 25개씩', '7봉지가 있어.'] },
            { name: '학생 나', side: 'right', color: 'violet', lines: ['젤리는 18개씩', '9봉지가 있어.'] }
          ]
        }
      },
      IMG_0365: {
        defaultParams: {
          speakers: [{ name: '학생', side: 'left', color: 'blue', lines: ['과자는 3개에 2700원이고', '아이스크림은 5개에', '3500원이야.'] }]
        },
        variationParams: {
          speakers: [{ name: '학생', side: 'left', color: 'teal', lines: ['빵은 4개에 3600원이고', '우유는 6개에', '4200원이야.'] }]
        }
      },
      IMG_0368: {
        defaultParams: {
          speakers: [
            { name: '동건', side: 'left', color: 'amber', lines: ['30에서 15와 9의 합을', '뺀 후 6을 더한 수가 좋아.'] },
            { name: '소연', side: 'right', color: 'rose', lines: ['난 동건이가 말한 수보다', '9만큼 더 큰 수가 좋아.'] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '서준', side: 'left', color: 'blue', lines: ['40에서 12와 8의 합을', '뺀 후 5를 더한 수가 좋아.'] },
            { name: '하린', side: 'right', color: 'violet', lines: ['난 서준이가 말한 수보다', '7만큼 더 큰 수가 좋아.'] }
          ]
        }
      },
      IMG_0370: {
        defaultParams: {
          speakers: [
            { name: '민정', side: 'left', color: 'rose', lines: ['이 수는 36의 약수야.'] },
            { name: '형철', side: 'right', color: 'blue', lines: ['이 수는 45의 약수도 돼.'] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '수아', side: 'left', color: 'teal', lines: ['이 수는 24의 약수야.'] },
            { name: '도윤', side: 'right', color: 'amber', lines: ['이 수는 40의 약수도 돼.'] }
          ]
        }
      },
      IMG_0371: {
        defaultParams: {
          speakers: [{ name: '남학생', side: 'left', color: 'blue', lines: ['16과 24의 공배수이면서', '100보다 크고 150보다', '작은 수야.'] }]
        },
        variationParams: {
          speakers: [{ name: '학생', side: 'left', color: 'violet', lines: ['12와 18의 공배수이면서', '80보다 크고 120보다', '작은 수야.'] }]
        }
      },
      IMG_0383: {
        defaultParams: {
          speakers: [
            { name: '세윤', side: 'left', color: 'blue', lines: ['내 키는 1.47 m야. 너는?'] },
            { name: '민정', side: 'right', color: 'amber', lines: [['내 키는 ', { frac: [1, 11, 25] }, ' m야.']] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '유진', side: 'left', color: 'teal', lines: ['내 키는 1.52 m야. 너는?'] },
            { name: '서현', side: 'right', color: 'rose', lines: [['내 키는 ', { frac: [1, 13, 25] }, ' m야.']] }
          ]
        }
      },
      IMG_0395: {
        defaultParams: {
          speakers: [
            { name: '윤정', side: 'left', color: 'rose', lines: [[{ frac: ['', 8, 14] }, ' 을 약분하면 ', { frac: ['', 4, 7] }, ' 가 돼.']] },
            { name: '재민', side: 'right', color: 'blue', lines: [[{ frac: ['', 20, 36] }, ' 을 약분하면 ', { frac: ['', 5, 6] }, ' 야.']] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '예린', side: 'left', color: 'teal', lines: [[{ frac: ['', 6, 15] }, ' 을 약분하면 ', { frac: ['', 2, 5] }, ' 가 돼.']] },
            { name: '시우', side: 'right', color: 'amber', lines: [[{ frac: ['', 18, 24] }, ' 을 약분하면 ', { frac: ['', 3, 5] }, ' 야.']] }
          ]
        }
      },
      IMG_0399: {
        defaultParams: {
          speakers: [
            { name: '민우', side: 'left', color: 'blue', lines: [['난 ', { frac: [3, 11, 24] }, ' 을 뽑았어!']] },
            { name: '지영', side: 'right', color: 'rose', lines: ['내가 뽑은 수는 너보다', [{ frac: [1, 1, 4] }, ' 만큼 작아.']] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '현우', side: 'left', color: 'teal', lines: [['난 ', { frac: [4, 7, 18] }, ' 을 뽑았어!']] },
            { name: '다은', side: 'right', color: 'violet', lines: ['내가 뽑은 수는 너보다', [{ frac: [1, 1, 6] }, ' 만큼 작아.']] }
          ]
        }
      },
      IMG_0404: {
        defaultParams: {
          speakers: [
            { name: '태준', side: 'left', color: 'blue', lines: [['난 ', { frac: ['', 11, 12] }, ' 에서 ', { frac: ['', 1, 4] }, ' 을 뺀 수를 구했어.']] },
            { name: '진영', side: 'right', color: 'teal', lines: [['난 태준이가 구한 수보다 ', { frac: ['', 1, 6] }, ' 만큼'], '작은 수를 구했어.'] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '준서', side: 'left', color: 'amber', lines: [['난 ', { frac: ['', 7, 8] }, ' 에서 ', { frac: ['', 1, 3] }, ' 을 뺀 수를 구했어.']] },
            { name: '채원', side: 'right', color: 'rose', lines: [['난 준서가 구한 수보다 ', { frac: ['', 1, 4] }, ' 만큼'], '작은 수를 구했어.'] }
          ]
        }
      },
      IMG_0412: {
        defaultParams: {
          speakers: [
            { name: '진호', side: 'left', color: 'teal', lines: [[{ frac: [1, 1, 2] }, ' 보다 ', { frac: ['', 2, 3] }, ' 만큼 더 작은 수.']] },
            { name: '경희', side: 'right', color: 'blue', lines: [[{ frac: [3, 1, 3] }, ' 보다 ', { frac: [2, 5, 6] }, ' 만큼 더 작은 수.']] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '지훈', side: 'left', color: 'amber', lines: [[{ frac: [2, 1, 4] }, ' 보다 ', { frac: ['', 3, 5] }, ' 만큼 더 작은 수.']] },
            { name: '유나', side: 'right', color: 'violet', lines: [[{ frac: [4, 1, 2] }, ' 보다 ', { frac: [2, 7, 8] }, ' 만큼 더 작은 수.']] }
          ]
        }
      },
      IMG_0451: {
        defaultParams: {
          speakers: [{ name: '민우', side: 'left', color: 'teal', lines: ['내가 가진 색종이는 넓이가', '64 cm²인 정사각형 모양이야.'] }]
        },
        variationParams: {
          speakers: [{ name: '도현', side: 'left', color: 'blue', lines: ['내가 가진 색종이는 넓이가', '81 cm²인 정사각형 모양이야.'] }]
        }
      },
      IMG_0471: {
        defaultParams: {
          speakers: [
            { name: '진희', side: 'left', color: 'blue', lines: ['넓이가 48 cm²이고 높이가', '12 cm인 삼각형이 있어.'] },
            { name: '재호', side: 'right', color: 'amber', lines: ['넓이가 60 cm²이고 높이가', '20 cm인 삼각형이 있어.'] }
          ]
        },
        variationParams: {
          speakers: [
            { name: '소윤', side: 'left', color: 'teal', lines: ['넓이가 54 cm²이고 높이가', '9 cm인 삼각형이 있어.'] },
            { name: '은우', side: 'right', color: 'rose', lines: ['넓이가 72 cm²이고 높이가', '16 cm인 삼각형이 있어.'] }
          ]
        }
      }
    },
    render(params, PT) {
      const speakers = (params && params.speakers) || tpl.defaultParams.speakers;
      const w = 390;
      let yCur = 14;
      let body = '';

      for (let i = 0; i < speakers.length; i++) {
        const sp = speakers[i];
        const hasFrac = sp.lines.some((ln) => Array.isArray(ln) && ln.some((t) => t && t.frac));
        const bh = Math.max(58, sp.lines.length * (hasFrac ? 33 : 22) + 22);
        const bw = 276;
        const avatarR = 22;
        const centerY = yCur + bh / 2;

        if (sp.side === 'left') {
          body += PT.avatarBadge(38, centerY - 6, avatarR, sp.name, sp.color);
          body += drawBubble(84, yCur, bw, bh, 'left', sp.lines, PT);
        } else {
          body += drawBubble(30, yCur, bw, bh, 'right', sp.lines, PT);
          body += PT.avatarBadge(352, centerY - 6, avatarR, sp.name, sp.color);
        }
        yCur += bh + 18;
      }

      const h = yCur + 4;
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_05_NUM_CARDS.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_05_NUM_CARDS',
    img_ids: ['IMG_0366', 'IMG_0367', 'IMG_0372', 'IMG_0373', 'IMG_0378', 'IMG_0393', 'IMG_0394'],
    strategy: 'STD',
    defaultParams: { mode: 'single', text: '3' },
    variationParams: { mode: 'single', text: '5' },
    perImageParams: {
      IMG_0366: { defaultParams: { mode: 'single', text: '3' }, variationParams: { mode: 'single', text: '5' } },
      IMG_0367: { defaultParams: { mode: 'single', text: '6' }, variationParams: { mode: 'single', text: '7' } },
      IMG_0372: { defaultParams: { mode: 'single', text: '' }, variationParams: { mode: 'single', text: '' } },
      IMG_0373: { defaultParams: { mode: 'single', text: '51' }, variationParams: { mode: 'single', text: '68' } },
      IMG_0393: { defaultParams: { mode: 'single', text: '4' }, variationParams: { mode: 'single', text: '5' } },
      IMG_0394: { defaultParams: { mode: 'single', text: '8' }, variationParams: { mode: 'single', text: '9' } },
      IMG_0378: {
        defaultParams: {
          mode: 'chips',
          chips: [
            { text: '연필의 수', bg: '#facc15', border: '#ca8a04' },
            { text: '연필 타수', bg: '#facc15', border: '#ca8a04' },
            { text: '12', bg: '#f9a8d4', border: '#db2777' }
          ]
        },
        variationParams: {
          mode: 'chips',
          chips: [
            { text: '공책의 수', bg: '#93c5fd', border: '#2563eb' },
            { text: '묶음의 수', bg: '#93c5fd', border: '#2563eb' },
            { text: '10', bg: '#fde047', border: '#ca8a04' }
          ]
        }
      }
    },
    render(params, PT) {
      const p = params || {};
      if (p.mode === 'chips') {
        const chips = p.chips || [];
        const padX = 14, gap = 16, ch = 36, y = 14;
        const widths = chips.map((c) => Math.max(46, c.text.length * 14 + 22));
        const w = padX * 2 + widths.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
        const h = ch + 28;
        let x = padX;
        let body = '';
        for (let i = 0; i < chips.length; i++) {
          const c = chips[i];
          const cw = widths[i];
          body += PT.rect(x + 2, y + 3, cw, ch, { fill: '#cbd5e1', stroke: 'none', strokeWidth: 0, rx: 4 });
          body += PT.rect(x, y, cw, ch, { fill: c.bg, stroke: c.border, strokeWidth: 1.5, rx: 4 });
          body += PT.haloText(x + cw / 2, y + ch / 2, c.text, { size: 15, weight: '700', haloWidth: 0 });
          x += cw + gap;
        }
        return PT.svgWrap(w, h, body);
      }

      const txtStr = String(p.text || '');
      const w = txtStr.length > 2 ? Math.max(108, txtStr.length * 16 + 34) : 78;
      const h = 102;
      let body = '';
      body += PT.rect(8, 8, w - 16, 86, { fill: '#ffffff', stroke: '#15803d', strokeWidth: 2.4, rx: 6 });
      body += PT.rect(12, 12, w - 24, 78, { fill: 'none', stroke: '#86efac', strokeWidth: 1, rx: 4 });
      if (p.text) {
        const sz = txtStr.length > 2 ? 18 : (txtStr.length === 2 ? 30 : 40);
        body += PT.haloText(w / 2, 52, txtStr, { size: sz, weight: '700', haloWidth: 0 });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_06_OVERLAP_TAPE.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_06_OVERLAP_TAPE',
    img_ids: ['IMG_0364'],
    strategy: 'B',
    defaultParams: { leftLen: 19, rightLen: 24, overlap: 8, unit: 'cm', leftLabel: '㉠', rightLabel: '㉡' },
    variationParams: { leftLen: 22, rightLen: 27, overlap: 6, unit: 'cm', leftLabel: '㉠', rightLabel: '㉡' },
    perImageParams: {
      IMG_0364: {
        defaultParams: { leftLen: 19, rightLen: 24, overlap: 8, unit: 'cm', leftLabel: '㉠', rightLabel: '㉡' },
        variationParams: { leftLen: 22, rightLen: 27, overlap: 6, unit: 'cm', leftLabel: '㉠', rightLabel: '㉡' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const total = p.leftLen + p.rightLen - p.overlap;
      const w = 380, h = 104;
      const x0 = 32, span = 316, y = 52;
      const scale = span / total;
      const xOv1 = x0 + (p.leftLen - p.overlap) * scale;
      const xOv2 = x0 + p.leftLen * scale;
      const xEnd = x0 + span;

      let body = '';
      // Base line + overlap highlight
      body += PT.line(x0, y, xEnd, y, { stroke: '#111827', strokeWidth: 2 });
      body += PT.line(xOv1, y, xOv2, y, { stroke: '#2563eb', strokeWidth: 3.5 });
      for (const tx of [x0, xOv1, xOv2, xEnd]) {
        body += PT.line(tx, y - 6, tx, y + 6, { stroke: '#111827', strokeWidth: 1.5 });
      }

      // Top dimension arcs (bulge > 0 curves UP for L->R)
      body += PT.dimArc(x0, y - 4, xOv2, y - 4, 24, `${p.leftLen} ${p.unit}`, { size: 13 });
      body += PT.dimArc(xOv1, y - 4, xEnd, y - 4, 24, `${p.rightLen} ${p.unit}`, { size: 13 });
      // Bottom overlap arc (bulge < 0 curves DOWN for L->R)
      body += PT.dimArc(xOv1, y + 4, xOv2, y + 4, -22, `${p.overlap} ${p.unit}`, { size: 13 });

      body += PT.haloText(x0, y + 22, p.leftLabel || '㉠', { size: 14, weight: '600', haloWidth: 0 });
      body += PT.haloText(xEnd, y + 22, p.rightLabel || '㉡', { size: 14, weight: '600', haloWidth: 0 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_07_SEQ_PATTERNS.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_07_SEQ_PATTERNS',
    img_ids: ['IMG_0374', 'IMG_0375', 'IMG_0379', 'IMG_0380'],
    strategy: 'B',
    defaultParams: { mode: 'lTiles', steps: 4 },
    variationParams: { mode: 'lTiles', steps: 3 },
    perImageParams: {
      IMG_0374: {
        defaultParams: { mode: 'lTiles', steps: 4, colors: ['#a855f7', '#f472b6', '#34d399', '#38bdf8'] },
        variationParams: { mode: 'lTiles', steps: 4, colors: ['#fb923c', '#facc15', '#4ade80', '#60a5fa'], tileFill: '#fde047' }
      },
      IMG_0375: {
        defaultParams: { mode: 'triSticks', count: 4 },
        variationParams: { mode: 'triSticks', count: 5, stickColor: '#3b82f6' }
      },
      IMG_0379: {
        defaultParams: { mode: 'sqGrids', steps: 4 },
        variationParams: { mode: 'sqGrids', steps: 4, fill: '#93c5fd' }
      },
      IMG_0380: {
        defaultParams: { mode: 'dotSquares', steps: 3 },
        variationParams: { mode: 'dotSquares', steps: 4 }
      }
    },
    render(params, PT) {
      const p = params || {};
      let body = '';

      if (p.mode === 'lTiles') {
        const steps = p.steps || 4;
        const colors = p.colors || ['#a855f7', '#f472b6', '#34d399', '#38bdf8'];
        const tileFill = p.tileFill || '#38bdf8';
        const cell = 14;
        const w = 360, h = 152;
        // L-shape steps below: step k (1..4) has vertical height k+1 and horizontal width k+1
        let gx = 20;
        const baseY = 136;
        for (let k = 1; k <= steps; k++) {
          const arm = k + 1;
          const cxCard = gx + (arm * cell) / 2 - 15;
          body += PT.rect(cxCard, 12, 30, 30, { fill: colors[(k - 1) % colors.length], stroke: '#1e293b', strokeWidth: 1.4, rx: 3 });
          body += PT.haloText(cxCard + 15, 27, String(k), { size: 16, weight: '700', haloWidth: 0 });
          for (let r = 0; r < arm; r++) {
            body += PT.rect(gx, baseY - (r + 1) * cell, cell, cell, { fill: tileFill, stroke: '#1e293b', strokeWidth: 1 });
          }
          for (let c = 1; c < arm; c++) {
            body += PT.rect(gx + c * cell, baseY - cell, cell, cell, { fill: tileFill, stroke: '#1e293b', strokeWidth: 1 });
          }
          gx += arm * cell + 20;
        }
        body += PT.haloText(gx + 10, baseY - 12, '……', { size: 18, weight: '700', haloWidth: 0 });
        return PT.svgWrap(Math.max(w, gx + 36), h, body);
      }

      if (p.mode === 'triSticks') {
        const count = p.count || 4;
        const s = 44;
        const triH = s * Math.sqrt(3) / 2;
        const gap = 18;
        const w = 24 + count * (s + gap) + 34;
        const h = 72;
        const sc = p.stickColor || '#d97706';
        for (let i = 0; i < count; i++) {
          const x = 18 + i * (s + gap);
          const yBot = 56;
          const top = [x + s / 2, yBot - triH];
          const bl = [x, yBot];
          const br = [x + s, yBot];
          body += PT.line(top[0], top[1], bl[0], bl[1], { stroke: sc, strokeWidth: 3.5 });
          body += PT.line(top[0], top[1], br[0], br[1], { stroke: sc, strokeWidth: 3.5 });
          body += PT.line(bl[0], bl[1], br[0], br[1], { stroke: sc, strokeWidth: 3.5 });
          for (const pt of [top, bl, br]) {
            body += PT.circle(pt[0], pt[1], 3.5, { fill: '#dc2626', stroke: '#7f1d1d', strokeWidth: 0.8 });
          }
        }
        body += PT.haloText(18 + count * (s + gap) + 12, 40, '……', { size: 18, weight: '700', haloWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'sqGrids') {
        const steps = p.steps || 4;
        const cell = 16;
        const fill = p.fill || '#94a3b8';
        let x = 14;
        const maxH = steps * cell;
        const h = maxH + 28;
        const cy = h / 2;
        for (let k = 1; k <= steps; k++) {
          const sz = k * cell;
          const y0 = cy - sz / 2;
          for (let r = 0; r < k; r++) {
            for (let c = 0; c < k; c++) {
              body += PT.rect(x + c * cell, y0 + r * cell, cell, cell, { fill, stroke: '#1e293b', strokeWidth: 1.1 });
            }
          }
          x += sz + 10;
          body += PT.line(x, cy, x + 12, cy, { stroke: '#111827', strokeWidth: 2 });
          body += PT.arrowHead(x + 16, cy, 0, 6, '#111827');
          x += 24;
        }
        body += PT.haloText(x + 14, cy, '……', { size: 18, weight: '700', haloWidth: 0 });
        return PT.svgWrap(x + 38, h, body);
      }

      // dotSquares (IMG_0380)
      const steps = p.steps || 3;
      const sz = 62;
      const h = 92;
      const y0 = 15;
      let x = 16;
      for (let k = 1; k <= steps; k++) {
        body += PT.rect(x, y0, sz, sz, { fill: '#ffffff', stroke: '#334155', strokeWidth: 1.4 });
        // k divisions per side -> 4*k dots along perimeter
        for (let i = 0; i < k; i++) {
          const t = i / k;
          body += PT.circle(x + t * sz, y0, 3.2, { fill: '#111827' });
          body += PT.circle(x + sz, y0 + t * sz, 3.2, { fill: '#111827' });
          body += PT.circle(x + sz - t * sz, y0 + sz, 3.2, { fill: '#111827' });
          body += PT.circle(x, y0 + sz - t * sz, 3.2, { fill: '#111827' });
        }
        x += sz + 12;
        body += PT.line(x, y0 + sz / 2, x + 12, y0 + sz / 2, { stroke: '#111827', strokeWidth: 2 });
        body += PT.arrowHead(x + 16, y0 + sz / 2, 0, 6, '#111827');
        x += 24;
      }
      body += PT.haloText(x + 14, y0 + sz / 2, '……', { size: 18, weight: '700', haloWidth: 0 });
      return PT.svgWrap(x + 38, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_08_ANALOG_CLOCK.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_08_ANALOG_CLOCK',
    img_ids: ['IMG_0376', 'IMG_0377'],
    strategy: 'A',
    defaultParams: { hour: 7, minute: 0, accent: '#0f766e' },
    variationParams: { hour: 9, minute: 30, accent: '#2563eb' },
    perImageParams: {
      IMG_0376: {
        defaultParams: { hour: 7, minute: 0, accent: '#0f766e' },
        variationParams: { hour: 8, minute: 0, accent: '#2563eb' }
      },
      IMG_0377: {
        defaultParams: { hour: 1, minute: 0, accent: '#0f766e' },
        variationParams: { hour: 2, minute: 0, accent: '#2563eb' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const hour = p.hour % 12;
      const minute = p.minute || 0;
      const accent = p.accent || '#0f766e';
      const w = 152, h = 152;
      const cx = 76, cy = 76, r = 64;
      let body = '';

      // Minimalist geometric clock rim (Strategy A redesign — no green glossy cartoon bezel)
      body += PT.circle(cx, cy, r, { fill: '#f8fafc', stroke: accent, strokeWidth: 5 });
      body += PT.circle(cx, cy, r - 4, { fill: '#ffffff', stroke: '#cbd5e1', strokeWidth: 1 });

      // 60 minute ticks
      for (let i = 0; i < 60; i++) {
        const deg = 90 - i * 6;
        const isMajor = i % 5 === 0;
        const p1 = PT.polar(cx, cy, r - (isMajor ? 13 : 9), deg);
        const p2 = PT.polar(cx, cy, r - 5, deg);
        body += PT.line(p1[0], p1[1], p2[0], p2[1], {
          stroke: isMajor ? '#0f172a' : '#94a3b8',
          strokeWidth: isMajor ? 1.8 : 0.9
        });
      }

      // 1..12 numbers
      for (let n = 1; n <= 12; n++) {
        const deg = 90 - n * 30;
        const pt = PT.polar(cx, cy, r - 23, deg);
        body += PT.haloText(pt[0], pt[1], String(n), { size: 11.5, weight: '700', fill: '#0f172a', haloWidth: 0 });
      }

      // Hands
      const minDeg = 90 - minute * 6;
      const hourDeg = 90 - (hour + minute / 60) * 30;
      const pMin = PT.polar(cx, cy, r - 30, minDeg);
      const pHour = PT.polar(cx, cy, r - 38, hourDeg);

      body += PT.line(cx, cy, pMin[0], pMin[1], { stroke: '#dc2626', strokeWidth: 2.4 });
      body += PT.line(cx, cy, pHour[0], pHour[1], { stroke: '#0f172a', strokeWidth: 3.6 });
      body += PT.circle(cx, cy, 4, { fill: accent, stroke: '#ffffff', strokeWidth: 1.2 });

      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_09_OBJECT_ICONS.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_09_OBJECT_ICONS',
    img_ids: [
      'IMG_0369', 'IMG_0381', 'IMG_0382', 'IMG_0392',
      'IMG_0400', 'IMG_0401', 'IMG_0407', 'IMG_0408', 'IMG_0410', 'IMG_0411'
    ],
    strategy: 'A',
    defaultParams: { mode: 'flavorCups', items: [{ val: 4, label: '딸기맛', color: '#fda4af' }, { val: 10, label: '초콜릿맛', color: '#d6a47a' }, { val: 16, label: '바닐라맛', color: '#fef08a' }] },
    variationParams: { mode: 'flavorCups', items: [{ val: 6, label: '딸기맛', color: '#fda4af' }, { val: 12, label: '초콜릿맛', color: '#d6a47a' }, { val: 18, label: '바닐라맛', color: '#fef08a' }] },
    perImageParams: {
      IMG_0369: {
        defaultParams: {
          mode: 'flavorCups',
          items: [
            { val: 4, label: '딸기맛', color: '#fecdd3', border: '#e11d48' },
            { val: 10, label: '초콜릿맛', color: '#e7d3c1', border: '#78350f' },
            { val: 16, label: '바닐라맛', color: '#fef9c3', border: '#ca8a04' }
          ]
        },
        variationParams: {
          mode: 'flavorCups',
          items: [
            { val: 6, label: '딸기맛', color: '#fecdd3', border: '#e11d48' },
            { val: 12, label: '초콜릿맛', color: '#e7d3c1', border: '#78350f' },
            { val: 18, label: '바닐라맛', color: '#fef9c3', border: '#ca8a04' }
          ]
        }
      },
      IMG_0381: {
        defaultParams: { mode: 'itemBadge', kind: 'pineapple', label: '파인애플', accent: '#d97706', bg: '#fef3c7' },
        variationParams: { mode: 'itemBadge', kind: 'melon', label: '멜론', accent: '#16a34a', bg: '#dcfce7' }
      },
      IMG_0382: {
        defaultParams: { mode: 'itemBadge', kind: 'banana', label: '바나나', accent: '#ca8a04', bg: '#fef9c3' },
        variationParams: { mode: 'itemBadge', kind: 'mango', label: '망고', accent: '#ea580c', bg: '#ffedd5' }
      },
      IMG_0392: {
        defaultParams: {
          mode: 'beakers',
          cups: [
            { ticks: 6, fill: 4, color: '#93c5fd' },
            { ticks: 3, fill: 2, color: '#93c5fd' },
            { ticks: 4, fill: 3, color: '#93c5fd' }
          ]
        },
        variationParams: {
          mode: 'beakers',
          cups: [
            { ticks: 4, fill: 2, color: '#86efac' },
            { ticks: 6, fill: 3, color: '#86efac' },
            { ticks: 5, fill: 3, color: '#86efac' }
          ]
        }
      },
      IMG_0400: {
        defaultParams: { mode: 'pencilBar', lenPx: 320, color: '#6366f1', accent: '#4338ca' },
        variationParams: { mode: 'pencilBar', lenPx: 290, color: '#0d9488', accent: '#115e59' }
      },
      IMG_0401: {
        defaultParams: { mode: 'pencilBar', lenPx: 256, color: '#6366f1', accent: '#4338ca' },
        variationParams: { mode: 'pencilBar', lenPx: 224, color: '#0d9488', accent: '#115e59' }
      },
      IMG_0407: {
        defaultParams: { mode: 'itemBadge', kind: 'carrot', label: '당근', accent: '#ea580c', bg: '#ffedd5' },
        variationParams: { mode: 'itemBadge', kind: 'radish', label: '무', accent: '#15803d', bg: '#dcfce7' }
      },
      IMG_0408: {
        defaultParams: { mode: 'itemBadge', kind: 'onion', label: '양파', accent: '#65a30d', bg: '#ecfccb' },
        variationParams: { mode: 'itemBadge', kind: 'potato', label: '감자', accent: '#a16207', bg: '#fef3c7' }
      },
      IMG_0410: {
        defaultParams: { mode: 'eraserBar', lenPx: 146, color: '#facc15', border: '#a16207' },
        variationParams: { mode: 'eraserBar', lenPx: 132, color: '#38bdf8', border: '#0369a1' }
      },
      IMG_0411: {
        defaultParams: { mode: 'eraserBar', lenPx: 204, color: '#facc15', border: '#a16207' },
        variationParams: { mode: 'eraserBar', lenPx: 186, color: '#38bdf8', border: '#0369a1' }
      }
    },
    render(params, PT) {
      const p = params || {};
      let body = '';

      if (p.mode === 'flavorCups') {
        const items = p.items || [];
        const w = 360, h = 112;
        const gap = 116;
        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          const cx = 62 + i * gap;
          // Clean geometric dessert cup icon (Strategy A swap from original popsicle clip art)
          body += PT.polygon([[cx - 24, 24], [cx + 24, 24], [cx + 18, 76], [cx - 18, 76]], {
            fill: it.color || '#fef3c7',
            stroke: it.border || '#334155',
            strokeWidth: 1.6
          });
          body += PT.rect(cx - 28, 16, 56, 10, { fill: '#ffffff', stroke: it.border || '#334155', strokeWidth: 1.4, rx: 3 });
          body += PT.haloText(cx, 51, String(it.val), { size: 19, weight: '700', fill: '#0f172a', haloWidth: 0 });
          body += PT.haloText(cx, 96, it.label, { size: 13, weight: '600', fill: '#1e293b', haloWidth: 0 });
        }
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'beakers') {
        const cups = p.cups || [];
        const w = 340, h = 104;
        const bw = 58, bh = 74, gap = 106;
        for (let i = 0; i < cups.length; i++) {
          const c = cups[i];
          const x = 34 + i * gap;
          const y = 16;
          const fillH = (bh * c.fill) / c.ticks;
          // Liquid
          body += PT.rect(x + 2, y + bh - fillH, bw - 4, fillH - 1, { fill: c.color || '#93c5fd', stroke: 'none', strokeWidth: 0, rx: 2 });
          // Beaker body
          body += PT.rect(x, y, bw, bh, { fill: 'none', stroke: '#334155', strokeWidth: 1.8, rx: 5 });
          // Spout lip
          body += PT.line(x - 4, y, x + bw + 4, y, { stroke: '#334155', strokeWidth: 2 });
          // Graduated ticks
          for (let t = 1; t < c.ticks; t++) {
            const ty = y + bh - (bh * t) / c.ticks;
            body += PT.line(x + 4, ty, x + 15, ty, { stroke: '#1e3a8a', strokeWidth: 1.2 });
          }
        }
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'pencilBar') {
        const lenPx = p.lenPx || 280;
        const h = 44;
        const w = lenPx + 36;
        const x0 = 16, y0 = 13, bh = 18;
        const tipW = 28, eraserW = 20, ferruleW = 10;
        const shaftW = lenPx - tipW - eraserW - ferruleW;
        // Eraser + ferrule
        body += PT.rect(x0, y0, eraserW, bh, { fill: '#f1f5f9', stroke: '#334155', strokeWidth: 1.4, rx: 3 });
        body += PT.rect(x0 + eraserW - 2, y0, ferruleW, bh, { fill: '#cbd5e1', stroke: '#334155', strokeWidth: 1.4 });
        // Shaft
        const sx = x0 + eraserW + ferruleW - 2;
        body += PT.rect(sx, y0, shaftW, bh, { fill: p.color || '#6366f1', stroke: '#1e293b', strokeWidth: 1.4 });
        body += PT.line(sx, y0 + bh / 2, sx + shaftW, y0 + bh / 2, { stroke: p.accent || '#4338ca', strokeWidth: 1.1 });
        // Tip
        const tx = sx + shaftW;
        body += PT.polygon([[tx, y0], [tx + tipW, y0 + bh / 2], [tx, y0 + bh]], { fill: '#fde68a', stroke: '#1e293b', strokeWidth: 1.4 });
        body += PT.polygon([[tx + tipW * 0.65, y0 + bh * 0.32], [tx + tipW, y0 + bh / 2], [tx + tipW * 0.65, y0 + bh * 0.68]], { fill: '#1e293b', stroke: 'none', strokeWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'eraserBar') {
        const lenPx = p.lenPx || 160;
        const h = 64;
        const w = lenPx + 32;
        const x0 = 16, y0 = 12, bh = 40;
        const sleeveW = Math.round(lenPx * 0.78);
        body += PT.rect(x0, y0, lenPx, bh, { fill: '#ffffff', stroke: '#334155', strokeWidth: 1.5, rx: 5 });
        body += PT.rect(x0, y0, sleeveW, bh, { fill: p.color || '#facc15', stroke: p.border || '#a16207', strokeWidth: 1.5, rx: 4 });
        body += PT.line(x0 + 8, y0 + 10, x0 + sleeveW - 8, y0 + 10, { stroke: '#ffffff', strokeWidth: 1.5, dash: '4,3' });
        body += PT.line(x0 + 8, y0 + bh - 10, x0 + sleeveW - 8, y0 + bh - 10, { stroke: '#ffffff', strokeWidth: 1.5, dash: '4,3' });
        return PT.svgWrap(w, h, body);
      }

      // itemBadge (clean geometric fruit/vegetable tag icon — Strategy A copyright-safe)
      const w = 132, h = 112;
      const cx = 66, cy = 48;
      body += PT.rect(14, 10, 104, 92, { fill: p.bg || '#fef3c7', stroke: p.accent || '#d97706', strokeWidth: 1.8, rx: 12 });
      // Minimalist geometric emblem per kind
      if (p.kind === 'pineapple' || p.kind === 'melon') {
        body += PT.ellipse(cx, cy + 4, 20, 24, { fill: '#fde047', stroke: p.accent, strokeWidth: 1.6 });
        body += PT.polygon([[cx - 10, cy - 18], [cx, cy - 30], [cx + 10, cy - 18]], { fill: '#22c55e', stroke: '#15803d', strokeWidth: 1.3 });
      } else if (p.kind === 'banana' || p.kind === 'mango') {
        body += PT.path(`M ${cx - 22} ${cy - 4} Q ${cx - 6} ${cy + 22} ${cx + 22} ${cy + 8} Q ${cx + 4} ${cy + 4} ${cx - 12} ${cy - 14} Z`, { fill: '#facc15', stroke: p.accent, strokeWidth: 1.6 });
      } else if (p.kind === 'carrot' || p.kind === 'radish') {
        body += PT.polygon([[cx - 26, cy + 4], [cx + 16, cy - 12], [cx + 16, cy + 12]], { fill: '#fb923c', stroke: p.accent, strokeWidth: 1.6 });
        body += PT.line(cx + 16, cy, cx + 26, cy - 8, { stroke: '#16a34a', strokeWidth: 2.5 });
        body += PT.line(cx + 16, cy, cx + 26, cy + 6, { stroke: '#16a34a', strokeWidth: 2.5 });
      } else {
        body += PT.circle(cx, cy + 2, 20, { fill: '#ecfccb', stroke: p.accent, strokeWidth: 1.6 });
        body += PT.line(cx, cy - 18, cx, cy - 26, { stroke: p.accent, strokeWidth: 2 });
      }
      body += PT.haloText(cx, 88, p.label || '', { size: 13.5, weight: '700', fill: '#0f172a', haloWidth: 0 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_10_FRAC_GRID.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_10_FRAC_GRID',
    img_ids: ['IMG_0384', 'IMG_0385', 'IMG_0386'],
    strategy: 'STD',
    defaultParams: { rows: 5, cols: 1, shadedRows: 2 },
    variationParams: { rows: 4, cols: 1, shadedRows: 3 },
    perImageParams: {
      IMG_0384: { defaultParams: { rows: 5, cols: 1, shadedRows: 2 }, variationParams: { rows: 4, cols: 1, shadedRows: 3 } },
      IMG_0385: { defaultParams: { rows: 5, cols: 2, shadedRows: 2 }, variationParams: { rows: 4, cols: 2, shadedRows: 3 } },
      IMG_0386: { defaultParams: { rows: 5, cols: 3, shadedRows: 2 }, variationParams: { rows: 4, cols: 3, shadedRows: 3 } }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const rows = p.rows || 5;
      const cols = p.cols || 1;
      const shadedRows = p.shadedRows || 2;
      const w = 152, h = 168;
      const x0 = 16, y0 = 14, bw = 120, bh = 140;
      const rh = bh / rows;
      const cw = bw / cols;
      let body = '';

      // Shaded bottom region
      const shH = shadedRows * rh;
      body += PT.rect(x0, y0 + bh - shH, bw, shH, { fill: '#cbd5e1', stroke: 'none', strokeWidth: 0 });
      // Outer border
      body += PT.rect(x0, y0, bw, bh, { fill: 'none', stroke: '#111827', strokeWidth: 1.8 });
      // Dashed horizontal lines
      for (let r = 1; r < rows; r++) {
        body += PT.line(x0, y0 + r * rh, x0 + bw, y0 + r * rh, { stroke: '#334155', strokeWidth: 1.1, dash: '4,3' });
      }
      // Dashed vertical lines
      for (let c = 1; c < cols; c++) {
        body += PT.line(x0 + c * cw, y0, x0 + c * cw, y0 + bh, { stroke: '#334155', strokeWidth: 1.1, dash: '4,3' });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_11_FRAC_NUM_LINE.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_11_FRAC_NUM_LINE',
    img_ids: ['IMG_0387', 'IMG_0388', 'IMG_0389', 'IMG_0391', 'IMG_0396'],
    strategy: 'STD',
    defaultParams: { mode: 'line', divisions: 4 },
    variationParams: { mode: 'line', divisions: 5 },
    perImageParams: {
      IMG_0387: { defaultParams: { mode: 'line', divisions: 4 }, variationParams: { mode: 'line', divisions: 5 } },
      IMG_0388: { defaultParams: { mode: 'line', divisions: 8 }, variationParams: { mode: 'line', divisions: 10 } },
      IMG_0389: { defaultParams: { mode: 'line', divisions: 12 }, variationParams: { mode: 'line', divisions: 15 } },
      IMG_0391: {
        defaultParams: {
          mode: 'dualBar',
          divisions: 10,
          topItems: [
            { pos: 0, text: '0' },
            { pos: 1, frac: [1, 10] },
            { pos: 4, blank: true },
            { pos: 6, frac: [6, 10] },
            { pos: 9, blank: true },
            { pos: 10, text: '1' }
          ],
          botItems: [
            { pos: 0, text: '0' },
            { pos: 1, text: '0.1' },
            { pos: 4, text: '0.4' },
            { pos: 6, blank: true },
            { pos: 9, blank: true },
            { pos: 10, text: '1' }
          ]
        },
        variationParams: {
          mode: 'dualBar',
          divisions: 10,
          topItems: [
            { pos: 0, text: '0' },
            { pos: 2, frac: [2, 10] },
            { pos: 4, blank: true },
            { pos: 7, frac: [7, 10] },
            { pos: 9, blank: true },
            { pos: 10, text: '1' }
          ],
          botItems: [
            { pos: 0, text: '0' },
            { pos: 2, text: '0.2' },
            { pos: 4, text: '0.4' },
            { pos: 7, blank: true },
            { pos: 9, blank: true },
            { pos: 10, text: '1' }
          ]
        }
      },
      IMG_0396: {
        defaultParams: { mode: 'line', divisions: 8, markerTick: 6, markerLabel: '㉠' },
        variationParams: { mode: 'line', divisions: 10, markerTick: 4, markerLabel: '㉠' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'dualBar') {
        const w = 420, h = 132;
        const x1 = 30, x2 = 390, span = x2 - x1;
        const yTop = 52, barH = 26;
        const divs = p.divisions || 10;

        body += PT.rect(x1, yTop, span, barH, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.6 });
        for (let i = 1; i < divs; i++) {
          const tx = x1 + (span * i) / divs;
          body += PT.line(tx, yTop, tx, yTop + barH, { stroke: '#334155', strokeWidth: 1, dash: '3,2' });
        }

        for (const it of p.topItems || []) {
          const tx = x1 + (span * it.pos) / divs;
          if (it.blank) {
            body += PT.blankBox(tx, yTop - 24, 24, 30, { rx: 2 });
          } else if (it.frac) {
            body += PT.fraction(tx, yTop - 24, it.frac[0], it.frac[1], { size: 12, haloWidth: 0 });
          } else {
            body += PT.haloText(tx, yTop - 16, it.text, { size: 13.5, weight: '600', haloWidth: 0 });
          }
        }
        for (const it of p.botItems || []) {
          const tx = x1 + (span * it.pos) / divs;
          if (it.blank) {
            body += PT.blankBox(tx, yTop + barH + 22, 28, 22, { rx: 2 });
          } else {
            body += PT.haloText(tx, yTop + barH + 20, it.text, { size: 13.5, weight: '600', haloWidth: 0 });
          }
        }
        return PT.svgWrap(w, h, body);
      }

      // Standard fraction number line 0..1
      const divs = p.divisions || 4;
      const hasMarker = typeof p.markerTick === 'number';
      const w = 440, h = hasMarker ? 86 : 62;
      const x1 = 30, x2 = 410, y = 26;
      body += PT.line(x1, y, x2, y, { stroke: '#111827', strokeWidth: 1.8 });
      for (let i = 0; i <= divs; i++) {
        const tx = x1 + ((x2 - x1) * i) / divs;
        const isEnd = i === 0 || i === divs;
        body += PT.line(tx, y - (isEnd ? 8 : 5), tx, y + (isEnd ? 8 : 5), {
          stroke: '#111827',
          strokeWidth: isEnd ? 1.8 : 1.2
        });
      }
      body += PT.haloText(x1, y + 22, '0', { size: 14, weight: '600', haloWidth: 0 });
      body += PT.haloText(x2, y + 22, '1', { size: 14, weight: '600', haloWidth: 0 });

      if (hasMarker) {
        const mx = x1 + ((x2 - x1) * p.markerTick) / divs;
        body += PT.line(mx, y + 32, mx, y + 11, { stroke: '#111827', strokeWidth: 1.5 });
        body += PT.arrowHead(mx, y + 8, 90, 6, '#111827');
        body += PT.haloText(mx, y + 46, p.markerLabel || '㉠', { size: 14, weight: '700', haloWidth: 0 });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_12_FRAC_BARS.js ---
(function (global) {
  'use strict';

  function drawBar(x, y, bw, bh, total, shaded, PT) {
    let out = '';
    const cw = bw / total;
    if (shaded > 0) {
      out += PT.rect(x, y, cw * shaded, bh, { fill: '#cbd5e1', stroke: 'none', strokeWidth: 0 });
    }
    out += PT.rect(x, y, bw, bh, { fill: 'none', stroke: '#111827', strokeWidth: 1.6 });
    for (let i = 1; i < total; i++) {
      out += PT.line(x + i * cw, y, x + i * cw, y + bh, { stroke: '#334155', strokeWidth: 1, dash: '3,2' });
    }
    return out;
  }

  const tpl = {
    id: 'TPL_G5_B4_12_FRAC_BARS',
    img_ids: ['IMG_0390', 'IMG_0397', 'IMG_0398', 'IMG_0402', 'IMG_0403'],
    strategy: 'STD',
    defaultParams: { mode: 'single', total: 10, shaded: 5 },
    variationParams: { mode: 'single', total: 10, shaded: 7 },
    perImageParams: {
      IMG_0390: {
        defaultParams: { mode: 'pair', bars: [{ total: 6, shaded: 3 }, { total: 6, shaded: 4 }] },
        variationParams: { mode: 'pair', bars: [{ total: 8, shaded: 5 }, { total: 8, shaded: 6 }] }
      },
      IMG_0397: {
        defaultParams: { mode: 'single', total: 10, shaded: 5 },
        variationParams: { mode: 'single', total: 10, shaded: 6 }
      },
      IMG_0398: {
        defaultParams: { mode: 'single', total: 10, shaded: 2 },
        variationParams: { mode: 'single', total: 10, shaded: 3 }
      },
      IMG_0402: {
        defaultParams: { mode: 'joined', left: { num: 7, den: 9 }, right: { num: 1, den: 3 }, unit: 'm' },
        variationParams: { mode: 'joined', left: { num: 5, den: 8 }, right: { num: 1, den: 4 }, unit: 'm' }
      },
      IMG_0403: {
        defaultParams: { mode: 'diff', left: { total: 6, shaded: 5 }, right: { total: 6, shaded: 4 } },
        variationParams: { mode: 'diff', left: { total: 8, shaded: 7 }, right: { total: 8, shaded: 3 } }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'pair') {
        const w = 260, h = 104;
        body += drawBar(20, 16, 220, 26, p.bars[0].total, p.bars[0].shaded, PT);
        body += drawBar(20, 62, 220, 26, p.bars[1].total, p.bars[1].shaded, PT);
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'joined') {
        const w = 400, h = 104;
        const lv = p.left.num / p.left.den;
        const rv = p.right.num / p.right.den;
        const total = lv + rv;
        const span = 356, x0 = 22, y0 = 16, bh = 24;
        const lw = (span * lv) / total;
        const rw = span - lw;
        body += PT.rect(x0, y0, lw, bh, { fill: '#d1d5db', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.rect(x0 + lw, y0, rw, bh, { fill: '#e5e7eb', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.dimArc(x0, y0 + bh + 2, x0 + lw, y0 + bh + 2, -26, { type: 'frac', num: p.left.num, den: p.left.den, unit: p.unit || 'm' }, { size: 13 });
        body += PT.dimArc(x0 + lw, y0 + bh + 2, x0 + span, y0 + bh + 2, -26, { type: 'frac', num: p.right.num, den: p.right.den, unit: p.unit || 'm' }, { size: 13 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'diff') {
        const w = 400, h = 60;
        body += drawBar(16, 16, 166, 28, p.left.total, p.left.shaded, PT);
        body += PT.haloText(200, 30, '−', { size: 22, weight: '700', haloWidth: 0 });
        body += drawBar(218, 16, 166, 28, p.right.total, p.right.shaded, PT);
        return PT.svgWrap(w, h, body);
      }

      const w = 340, h = 48;
      body += drawBar(14, 11, 312, 26, p.total || 10, p.shaded || 5, PT);
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_13_FRAC_CIRCLES.js ---
(function (global) {
  'use strict';

  function drawFracCircle(cx, cy, r, total, shaded, PT) {
    let out = '';
    out += PT.circle(cx, cy, r, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5 });
    for (let i = 0; i < shaded; i++) {
      const a1 = 90 + (i * 360) / total;
      const a2 = 90 + ((i + 1) * 360) / total;
      const p1 = PT.polar(cx, cy, r, a1);
      const p2 = PT.polar(cx, cy, r, a2);
      const largeArc = 360 / total > 180 ? 1 : 0;
      const d = `M ${PT.fmt(cx)} ${PT.fmt(cy)} L ${PT.fmt(p1[0])} ${PT.fmt(p1[1])} A ${PT.fmt(r)} ${PT.fmt(r)} 0 ${largeArc} 0 ${PT.fmt(p2[0])} ${PT.fmt(p2[1])} Z`;
      out += PT.path(d, { fill: '#cbd5e1', stroke: 'none', strokeWidth: 0 });
    }
    for (let i = 0; i < total; i++) {
      const pt = PT.polar(cx, cy, r, 90 + (i * 360) / total);
      out += PT.line(cx, cy, pt[0], pt[1], { stroke: '#334155', strokeWidth: 1, dash: '3,2' });
    }
    out += PT.circle(cx, cy, r, { fill: 'none', stroke: '#111827', strokeWidth: 1.5 });
    return out;
  }

  const tpl = {
    id: 'TPL_G5_B4_13_FRAC_CIRCLES',
    img_ids: ['IMG_0409'],
    strategy: 'STD',
    defaultParams: { den: 4, a: 3, b: 2 },
    variationParams: { den: 6, a: 5, b: 4 },
    perImageParams: {
      IMG_0409: {
        defaultParams: { den: 4, a: 3, b: 2 },
        variationParams: { den: 6, a: 5, b: 4 }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const den = p.den || 4;
      const a = p.a || 3;
      const b = p.b || 2;
      const sum = a + b;
      const full = Math.floor(sum / den);
      const rem = sum % den;
      const r = 34;
      const cy = 48;
      let x = 48;
      let body = '';

      body += drawFracCircle(x, cy, r, den, a, PT);
      x += r + 18;
      body += PT.haloText(x, cy, '+', { size: 22, weight: '700', haloWidth: 0 });
      x += 18 + r;
      body += drawFracCircle(x, cy, r, den, b, PT);
      x += r + 22;
      body += PT.haloText(x, cy, '=', { size: 22, weight: '700', haloWidth: 0 });
      x += 22 + r;
      for (let i = 0; i < full; i++) {
        body += drawFracCircle(x, cy, r, den, den, PT);
        x += r * 2 + 12;
      }
      if (rem > 0) {
        body += drawFracCircle(x, cy, r, den, rem, PT);
        x += r + 20;
      } else {
        x -= r - 8;
      }
      return PT.svgWrap(x + 12, 96, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_14_RECT_SQUARE.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_14_RECT_SQUARE',
    img_ids: [
      'IMG_0406', 'IMG_0414', 'IMG_0416', 'IMG_0417', 'IMG_0433', 'IMG_0434',
      'IMG_0449', 'IMG_0450', 'IMG_0452', 'IMG_0465', 'IMG_0467', 'IMG_0469'
    ],
    strategy: 'STD',
    defaultParams: { mode: 'single', wPx: 140, hPx: 95, bottom: '8 cm', right: '4 cm', fill: '#d1d5db' },
    variationParams: { mode: 'single', wPx: 150, hPx: 90, bottom: '10 cm', right: '6 cm', fill: '#dbeafe' },
    perImageParams: {
      IMG_0406: {
        defaultParams: {
          mode: 'single', wPx: 156, hPx: 102, fill: '#d1d5db',
          bottom: { type: 'frac', whole: 8, num: 1, den: 6, unit: 'cm' },
          right: { type: 'frac', whole: 3, num: 5, den: 8, unit: 'cm' }
        },
        variationParams: {
          mode: 'single', wPx: 156, hPx: 102, fill: '#d1d5db',
          bottom: { type: 'frac', whole: 6, num: 3, den: 4, unit: 'cm' },
          right: { type: 'frac', whole: 2, num: 5, den: 6, unit: 'cm' }
        }
      },
      IMG_0414: {
        defaultParams: {
          mode: 'pair',
          left: { wPx: 120, hPx: 84, bottom: '10 cm', right: '7 cm', fill: '#ffffff', rightAngles: true },
          right: { wPx: 96, hPx: 96, bottom: '9 cm', right: '9 cm', fill: '#ffffff', rightAngles: true }
        },
        variationParams: {
          mode: 'pair',
          left: { wPx: 124, hPx: 78, bottom: '12 cm', right: '6 cm', fill: '#ffffff', rightAngles: true },
          right: { wPx: 96, hPx: 96, bottom: '8 cm', right: '8 cm', fill: '#ffffff', rightAngles: true }
        }
      },
      IMG_0416: {
        defaultParams: { mode: 'single', wPx: 112, hPx: 112, bottom: '7 cm', fill: '#d1d5db' },
        variationParams: { mode: 'single', wPx: 112, hPx: 112, bottom: '9 cm', fill: '#d1d5db' }
      },
      IMG_0417: {
        defaultParams: {
          mode: 'pair',
          left: { wPx: 124, hPx: 82, top: '12 cm', right: '8 cm', fill: '#d1d5db' },
          right: { wPx: 92, hPx: 92, right: '9 cm', fill: '#d1d5db' }
        },
        variationParams: {
          mode: 'pair',
          left: { wPx: 124, hPx: 82, top: '14 cm', right: '6 cm', fill: '#d1d5db' },
          right: { wPx: 92, hPx: 92, right: '8 cm', fill: '#d1d5db' }
        }
      },
      IMG_0433: {
        defaultParams: { mode: 'single', wPx: 64, hPx: 148, top: '3 cm', right: '7 cm', fill: '#d1d5db' },
        variationParams: { mode: 'single', wPx: 68, hPx: 148, top: '4 cm', right: '9 cm', fill: '#d1d5db' }
      },
      IMG_0434: {
        defaultParams: { mode: 'single', wPx: 120, hPx: 96, bottom: '5 cm', right: '4 cm', fill: '#d1d5db' },
        variationParams: { mode: 'single', wPx: 126, hPx: 92, bottom: '7 cm', right: '5 cm', fill: '#d1d5db' }
      },
      IMG_0449: {
        defaultParams: { mode: 'gridRect', cols: 4, rows: 2, bottom: '4 cm', right: '2 cm', fill: '#d1d5db' },
        variationParams: { mode: 'gridRect', cols: 5, rows: 3, bottom: '5 cm', right: '3 cm', fill: '#d1d5db' }
      },
      IMG_0450: {
        defaultParams: { mode: 'unitSq', label: '1 cm²' },
        variationParams: { mode: 'unitSq', label: '1 m²' }
      },
      IMG_0452: {
        defaultParams: { mode: 'single', wPx: 180, hPx: 102, bottom: '13 cm', fill: '#9ca3af' },
        variationParams: { mode: 'single', wPx: 180, hPx: 102, bottom: '15 cm', fill: '#9ca3af' }
      },
      IMG_0465: {
        defaultParams: { mode: 'single', wPx: 112, hPx: 112, fill: '#ffffff' },
        variationParams: { mode: 'single', wPx: 118, hPx: 118, fill: '#f8fafc' }
      },
      IMG_0467: {
        defaultParams: {
          mode: 'single', wPx: 210, hPx: 94, top: '11 cm',
          right: { type: 'blank', unit: 'cm', w: 28, h: 24 }, fill: '#ffffff'
        },
        variationParams: {
          mode: 'single', wPx: 210, hPx: 94, top: '13 cm',
          right: { type: 'blank', unit: 'cm', w: 28, h: 24 }, fill: '#ffffff'
        }
      },
      IMG_0469: {
        defaultParams: { mode: 'rotPair', s1: 7, s2: 9 },
        variationParams: { mode: 'rotPair', s1: 6, s2: 8 }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'unitSq') {
        const w = 72, h = 72;
        body += PT.rect(14, 14, 44, 44, { fill: '#d1d5db', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.haloText(36, 36, p.label || '1 cm²', { size: 12, weight: '700', haloWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'gridRect') {
        const cols = p.cols || 4, rows = p.rows || 2;
        const cell = 36;
        const bw = cols * cell, bh = rows * cell;
        const x0 = 24, y0 = 18;
        body += PT.rect(x0, y0, bw, bh, { fill: p.fill || '#d1d5db', stroke: '#111827', strokeWidth: 1.6 });
        for (let c = 1; c < cols; c++) body += PT.line(x0 + c * cell, y0, x0 + c * cell, y0 + bh, { stroke: '#475569', strokeWidth: 1, dash: '3,2' });
        for (let r = 1; r < rows; r++) body += PT.line(x0, y0 + r * cell, x0 + bw, y0 + r * cell, { stroke: '#475569', strokeWidth: 1, dash: '3,2' });
        if (p.bottom) body += PT.dimArc(x0, y0 + bh, x0 + bw, y0 + bh, -20, p.bottom, { size: 13 });
        if (p.right) body += PT.dimArc(x0 + bw, y0, x0 + bw, y0 + bh, 20, p.right, { size: 13 });
        return PT.svgWrap(x0 + bw + 66, y0 + bh + 44, body);
      }

      if (p.mode === 'rotPair') {
        const w = 320, h = 136;
        // Left rotated square (diamond orientation)
        const cx = 74, cy = 66, halfD = 42;
        const pts = [[cx, cy - halfD], [cx + halfD, cy], [cx, cy + halfD], [cx - halfD, cy]];
        body += PT.polygon(pts, { fill: '#d1d5db', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.dimArc(pts[1][0], pts[1][1], pts[2][0], pts[2][1], 16, `${p.s1} cm`, { size: 13, labelDx: 12, labelDy: 8 });

        // Right upright square
        const rx = 186, ry = 22, rsz = 88;
        body += PT.rect(rx, ry, rsz, rsz, { fill: '#d1d5db', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.dimArc(rx + rsz, ry, rx + rsz, ry + rsz, 18, `${p.s2} cm`, { size: 13, labelDx: 8 });
        return PT.svgWrap(w, h, body);
      }

      function drawOne(x, y, cfg) {
        let s = '';
        s += PT.rect(x, y, cfg.wPx, cfg.hPx, { fill: cfg.fill || '#d1d5db', stroke: '#111827', strokeWidth: 1.6 });
        if (cfg.rightAngles) {
          s += PT.rightAngleMark(x, y, 0, 270, 9, { stroke: '#db2777' });
          s += PT.rightAngleMark(x + cfg.wPx, y, 180, 270, 9, { stroke: '#db2777' });
          s += PT.rightAngleMark(x, y + cfg.hPx, 0, 90, 9, { stroke: '#db2777' });
          s += PT.rightAngleMark(x + cfg.wPx, y + cfg.hPx, 180, 90, 9, { stroke: '#db2777' });
        }
        if (cfg.top) s += PT.dimArc(x, y, x + cfg.wPx, y, 18, cfg.top, { size: 13 });
        if (cfg.bottom) s += PT.dimArc(x, y + cfg.hPx, x + cfg.wPx, y + cfg.hPx, -20, cfg.bottom, { size: 13, labelDy: cfg.bottomLabelDy || 0 });
        if (cfg.right) s += PT.dimArc(x + cfg.wPx, y, x + cfg.wPx, y + cfg.hPx, 20, cfg.right, { size: 13, labelDx: 8 });
        return s;
      }

      if (p.mode === 'pair') {
        const y0 = 32;
        const maxH = Math.max(p.left.hPx, p.right.hPx);
        body += drawOne(22, y0 + (maxH - p.left.hPx) / 2, p.left);
        const rx = 22 + p.left.wPx + 74;
        body += drawOne(rx, y0 + (maxH - p.right.hPx) / 2, p.right);
        return PT.svgWrap(rx + p.right.wPx + 70, y0 + maxH + 46, body);
      }

      const x0 = 26, y0 = p.top ? 36 : 20;
      body += drawOne(x0, y0, p);
      const padR = p.right ? (typeof p.right === 'object' ? 88 : 68) : 26;
      const padB = p.bottom ? (typeof p.bottom === 'object' ? 54 : 42) : 22;
      return PT.svgWrap(x0 + p.wPx + padR, y0 + p.hPx + padB, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_15_REGULAR_POLY.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_15_REGULAR_POLY',
    img_ids: ['IMG_0413', 'IMG_0430', 'IMG_0466'],
    strategy: 'STD',
    defaultParams: { sides: 6, sideLabel: '4 cm', labelEdge: 2 },
    variationParams: { sides: 5, sideLabel: '6 cm', labelEdge: 2 },
    perImageParams: {
      IMG_0413: {
        defaultParams: { sides: 6, sideLabel: '4 cm', labelEdge: 2, startDeg: 0 },
        variationParams: { sides: 6, sideLabel: '7 cm', labelEdge: 2, startDeg: 0 }
      },
      IMG_0430: {
        defaultParams: { sides: 7, sideLabel: { type: 'blank', unit: 'cm', w: 26, h: 22 }, labelEdge: 6, startDeg: 90 },
        variationParams: { sides: 8, sideLabel: { type: 'blank', unit: 'cm', w: 26, h: 22 }, labelEdge: 7, startDeg: 67.5 }
      },
      IMG_0466: {
        defaultParams: { sides: 6, sideLabel: null, startDeg: 0 },
        variationParams: { sides: 5, sideLabel: null, startDeg: 90 }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const n = p.sides || 6;
      const startDeg = p.startDeg !== undefined ? p.startDeg : 0;
      const r = 64;
      const w = 250, h = 168;
      const cx = 96, cy = 84;
      const pts = [];
      for (let i = 0; i < n; i++) {
        // CCW in math coords
        pts.push(PT.polar(cx, cy, r, startDeg + (i * 360) / n));
      }
      let body = PT.polygon(pts, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.7 });

      if (p.sideLabel) {
        const ei = p.labelEdge !== undefined ? p.labelEdge : 0;
        const p1 = pts[ei];
        const p2 = pts[(ei + 1) % n];
        // Since pts are CCW in math coords, vector p1->p2 has outward normal to the RIGHT (bulge < 0)
        // Wait: in SVG coords, CCW in math coords is CCW in SVG (y down flips), so left of p1->p2 is INSIDE, right is OUTSIDE!
        // Let's compute outward normal explicitly from polygon center (cx, cy) so it ALWAYS curves outward!
        const mx = (p1[0] + p2[0]) / 2;
        const my = (p1[1] + p2[1]) / 2;
        const dx = p2[0] - p1[0];
        const dy = p2[1] - p1[1];
        // Left normal of p1->p2 in dimArc is (dy, -dx)
        const dot = dy * (mx - cx) + -dx * (my - cy);
        const bulge = dot >= 0 ? 20 : -20;
        body += PT.dimArc(p1[0], p1[1], p2[0], p2[1], bulge, p.sideLabel, { size: 13.5, labelDx: typeof p.sideLabel === 'object' ? 14 : 0 });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_16_GRID_SHAPES.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_16_GRID_SHAPES',
    img_ids: ['IMG_0415', 'IMG_0432', 'IMG_0438', 'IMG_0455', 'IMG_0468', 'IMG_0470'],
    strategy: 'B',
    defaultParams: { cols: 8, rows: 5, shapes: [] },
    variationParams: { cols: 8, rows: 5, shapes: [] },
    perImageParams: {
      IMG_0415: {
        defaultParams: {
          cols: 8, rows: 5, cell: 28, showUnit: true,
          shapes: [
            { pts: [[2, 1], [5, 1], [5, 2], [4, 2], [4, 3], [6, 3], [6, 2], [7, 2], [7, 4], [2, 4]] }
          ]
        },
        variationParams: {
          cols: 8, rows: 5, cell: 28, showUnit: true,
          shapes: [
            { pts: [[1, 1], [4, 1], [4, 2], [6, 2], [6, 1], [7, 1], [7, 4], [1, 4]] }
          ]
        }
      },
      IMG_0432: {
        defaultParams: {
          cols: 15, rows: 5, cell: 24, showUnit: true,
          shapes: [
            { label: '가', labelPos: [4.5, 0.55], pts: [[3, 1], [4, 1], [4, 2], [5, 2], [5, 3], [6, 3], [6, 4], [3, 4]] },
            { label: '나', labelPos: [8.5, 0.55], pts: [[7, 1], [10, 1], [10, 2], [8, 2], [8, 3], [10, 3], [10, 4], [7, 4]] },
            { label: '다', labelPos: [12.5, 0.55], pts: [[12, 1], [14, 1], [14, 4], [11, 4], [11, 2], [12, 2]] }
          ]
        },
        variationParams: {
          cols: 15, rows: 5, cell: 24, showUnit: true,
          shapes: [
            { label: '가', labelPos: [4.5, 0.55], pts: [[3, 1], [5, 1], [5, 2], [6, 2], [6, 4], [3, 4]] },
            { label: '나', labelPos: [8.5, 0.55], pts: [[7, 1], [10, 1], [10, 3], [9, 3], [9, 4], [7, 4]] },
            { label: '다', labelPos: [12.5, 0.55], pts: [[11, 1], [14, 1], [14, 2], [13, 2], [13, 4], [11, 4]] }
          ]
        }
      },
      IMG_0438: {
        defaultParams: {
          cols: 15, rows: 5, cell: 24, showUnit: false,
          shapes: [
            { label: '가', labelPos: [3.2, 3.2], pts: [[1, 4], [5, 1], [4, 4]] },
            { label: '나', labelPos: [6.8, 3.2], pts: [[6, 1], [8, 4], [6, 4]] },
            { label: '다', labelPos: [11.2, 3.2], pts: [[9, 1], [14, 4], [11, 4]] }
          ]
        },
        variationParams: {
          cols: 15, rows: 5, cell: 24, showUnit: false,
          shapes: [
            { label: '가', labelPos: [2.8, 3.2], pts: [[1, 4], [4, 1], [4, 4]] },
            { label: '나', labelPos: [7.0, 3.2], pts: [[6, 1], [8, 4], [6, 4]] },
            { label: '다', labelPos: [11.5, 3.2], pts: [[10, 1], [14, 4], [11, 4]] }
          ]
        }
      },
      IMG_0455: {
        defaultParams: {
          cols: 15, rows: 5, cell: 24, showUnit: true,
          shapes: [
            { label: '가', labelPos: [3.0, 2.5], pts: [[3, 1], [5, 1], [3, 4], [1, 4]] },
            { label: '나', labelPos: [7.5, 2.5], pts: [[6, 1], [9, 1], [9, 4], [6, 4]] },
            { label: '다', labelPos: [11.5, 2.5], pts: [[10, 1], [12, 1], [13, 4], [11, 4]] }
          ]
        },
        variationParams: {
          cols: 15, rows: 5, cell: 24, showUnit: true,
          shapes: [
            { label: '가', labelPos: [3.0, 2.5], pts: [[2, 1], [4, 1], [3, 4], [1, 4]] },
            { label: '나', labelPos: [7.5, 2.5], pts: [[6, 1], [9, 1], [9, 4], [6, 4]] },
            { label: '다', labelPos: [12.0, 2.5], pts: [[11, 1], [13, 1], [14, 4], [12, 4]] }
          ]
        }
      },
      IMG_0468: {
        defaultParams: {
          cols: 16, rows: 5, cell: 23, showUnit: true,
          shapes: [
            { label: '가', labelPos: [5.0, 3.0], pts: [[3, 2], [7, 2], [7, 4], [3, 4]] },
            { label: '나', labelPos: [11.5, 2.5], pts: [[11, 1], [12, 1], [12, 2], [13, 2], [13, 3], [12, 3], [12, 4], [11, 4]] }
          ]
        },
        variationParams: {
          cols: 16, rows: 5, cell: 23, showUnit: true,
          shapes: [
            { label: '가', labelPos: [4.5, 3.0], pts: [[2, 2], [7, 2], [7, 4], [2, 4]] },
            { label: '나', labelPos: [11.5, 2.5], pts: [[11, 1], [12, 1], [12, 2], [14, 2], [14, 3], [12, 3], [12, 4], [11, 4]] }
          ]
        }
      },
      IMG_0470: {
        defaultParams: {
          cols: 9, rows: 5, cell: 28, showUnit: true,
          shapes: [
            { pts: [[4, 1], [6, 1], [4, 4], [2, 4]] }
          ]
        },
        variationParams: {
          cols: 9, rows: 5, cell: 28, showUnit: true,
          shapes: [
            { pts: [[3, 1], [6, 1], [5, 4], [2, 4]] }
          ]
        }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const cols = p.cols || 8;
      const rows = p.rows || 5;
      const cell = p.cell || 26;
      const pad = 12;
      const w = cols * cell + pad * 2;
      const h = rows * cell + pad * 2;
      let body = PT.unitGrid(pad, pad, cols, rows, cell, { showUnit: p.showUnit });

      for (const sh of p.shapes || []) {
        const pts = sh.pts.map(([c, r]) => [pad + c * cell, pad + r * cell]);
        body += PT.polygon(pts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        if (sh.label && sh.labelPos) {
          body += PT.haloText(pad + sh.labelPos[0] * cell, pad + sh.labelPos[1] * cell, sh.label, {
            size: 13.5,
            weight: '700',
            fill: '#0f172a',
            haloWidth: 3
          });
        }
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_17_GRID_PARALLELOGRAM.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_17_GRID_PARALLELOGRAM',
    img_ids: ['IMG_0418'],
    strategy: 'STD',
    defaultParams: { cols: 11, rows: 5, cell: 28, baseCols: 5, heightRows: 3, slantCols: 2 },
    variationParams: { cols: 11, rows: 5, cell: 28, baseCols: 4, heightRows: 4, slantCols: 2 },
    perImageParams: {
      IMG_0418: {
        defaultParams: { cols: 11, rows: 5, cell: 28, baseCols: 5, heightRows: 3, slantCols: 2 },
        variationParams: { cols: 11, rows: 5, cell: 28, baseCols: 4, heightRows: 3, slantCols: 3 }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const cols = p.cols || 11, rows = p.rows || 5, cell = p.cell || 28;
      const pad = 12;
      const w = cols * cell + pad * 2;
      const h = rows * cell + pad * 2 + 16;
      let body = PT.unitGrid(pad, pad, cols, rows, cell, { showUnit: true });

      const c0 = 2, r0 = 1;
      const p1 = [pad + c0 * cell, pad + r0 * cell];
      const p2 = [pad + (c0 + p.baseCols) * cell, pad + r0 * cell];
      const p3 = [pad + (c0 + p.baseCols + p.slantCols) * cell, pad + (r0 + p.heightRows) * cell];
      const p4 = [pad + (c0 + p.slantCols) * cell, pad + (r0 + p.heightRows) * cell];

      body += PT.polygon([p1, p2, p3, p4], { fill: 'none', stroke: '#111827', strokeWidth: 2 });
      body += PT.dimArc(p4[0], p4[1], p3[0], p3[1], -18, '밑변', { size: 13.5, weight: '700' });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_18_PARALLELOGRAM_STD.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_18_PARALLELOGRAM_STD',
    img_ids: ['IMG_0419', 'IMG_0435', 'IMG_0437', 'IMG_0448', 'IMG_0453', 'IMG_0454'],
    strategy: 'STD',
    defaultParams: { mode: 'internalRight', base: '8 cm', height: '6 cm' },
    variationParams: { mode: 'internalRight', base: '10 cm', height: '7 cm' },
    perImageParams: {
      IMG_0419: {
        defaultParams: { mode: 'internalRight', base: '8 cm', height: '6 cm' },
        variationParams: { mode: 'internalRight', base: '10 cm', height: '7 cm' }
      },
      IMG_0435: {
        defaultParams: { mode: 'leanLeft', base: '6 m', height: '3 m', slant: '5 m' },
        variationParams: { mode: 'leanLeft', base: '8 m', height: '4 m', slant: '5 m' }
      },
      IMG_0437: {
        defaultParams: { mode: 'verticalSide', height: '13 cm', baseBlank: true, unit: 'cm' },
        variationParams: { mode: 'verticalSide', height: '15 cm', baseBlank: true, unit: 'cm' }
      },
      IMG_0448: {
        defaultParams: {
          mode: 'pairPerim',
          left: { base: '8 cm', slant: '5 cm', lean: 1 },
          right: { base: '7 cm', slant: '6 cm', lean: -1 }
        },
        variationParams: {
          mode: 'pairPerim',
          left: { base: '9 cm', slant: '4 cm', lean: 1 },
          right: { base: '6 cm', slant: '7 cm', lean: -1 }
        }
      },
      IMG_0453: {
        defaultParams: { mode: 'extRight', base: '12 cm', height: '9 cm' },
        variationParams: { mode: 'extRight', base: '14 cm', height: '8 cm' }
      },
      IMG_0454: {
        defaultParams: { mode: 'extLeftArea', base: '14 cm', area: '84 cm²', unit: 'cm' },
        variationParams: { mode: 'extLeftArea', base: '12 cm', area: '96 cm²', unit: 'cm' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'internalRight') {
        const w = 290, h = 196;
        const bl = [26, 152], br = [182, 152], tr = [254, 24], tl = [98, 24];
        body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        // Internal vertical altitude from top edge down to br
        const topFoot = [br[0], tl[1]];
        body += PT.line(topFoot[0], topFoot[1], br[0], br[1], { stroke: '#111827', strokeWidth: 1.3, dash: '4,3' });
        body += PT.rightAngleMark(br[0], br[1], 180, 90, 11);
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.base, { size: 14 });
        body += PT.dimArc(topFoot[0], topFoot[1], br[0], br[1], -18, p.height, { size: 14, labelDx: -10 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'leanLeft') {
        const w = 310, h = 132;
        const tl = [28, 20], tr = [166, 20], br = [264, 92], bl = [126, 92];
        body += PT.polygon([tl, tr, br, bl], { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.7 });
        // Internal height from bl straight up to top edge
        body += PT.line(bl[0], tl[1], bl[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(bl[0], bl[1], 0, 90, 10);
        body += PT.dimArc(bl[0], tl[1], bl[0], bl[1], 16, p.height, { size: 13.5, labelDx: 6 });
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.base, { size: 13.5 });
        body += PT.dimArc(tr[0], tr[1], br[0], br[1], 22, p.slant, { size: 13.5, labelDx: 8, labelDy: -4 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'verticalSide') {
        // Horizontal-leaning parallelogram with vertical sides (IMG_0437)
        const w = 360, h = 156;
        const tl = [26, 20], bl = [26, 118], br = [256, 138], tr = [256, 40];
        body += PT.polygon([tl, tr, br, bl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        // Horizontal dashed altitude from tr across to left vertical side
        body += PT.line(tl[0], tr[1], tr[0], tr[1], { stroke: '#111827', strokeWidth: 1.3, dash: '4,3' });
        body += PT.rightAngleMark(tl[0], tr[1], 0, 270, 10);
        body += PT.dimArc(tl[0], tr[1], tr[0], tr[1], -18, p.height, { size: 14 });
        body += PT.dimArc(tr[0], tr[1], br[0], br[1], 22, { type: 'blank', unit: p.unit || 'cm', w: 26, h: 24 }, { size: 13.5, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'pairPerim') {
        const w = 420, h = 132;
        // Left leaning right
        const a1 = [24, 96], a2 = [132, 96], a3 = [160, 34], a4 = [52, 34];
        body += PT.polygon([a1, a2, a3, a4], { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.dimArc(a1[0], a1[1], a2[0], a2[1], -18, p.left.base, { size: 13 });
        body += PT.dimArc(a2[0], a2[1], a3[0], a3[1], -18, p.left.slant, { size: 13, labelDx: 12 });

        // Right leaning left
        const b1 = [226, 26], b2 = [322, 26], b3 = [354, 96], b4 = [258, 96];
        body += PT.polygon([b1, b2, b3, b4], { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.dimArc(b4[0], b4[1], b3[0], b3[1], -18, p.right.base, { size: 13 });
        body += PT.dimArc(b2[0], b2[1], b3[0], b3[1], 18, p.right.slant, { size: 13, labelDx: 12 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'extRight') {
        const w = 340, h = 192;
        const bl = [26, 150], br = [194, 150], tr = [254, 24], tl = [86, 24];
        body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        // External height on right
        body += PT.line(br[0], br[1], tr[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.line(tr[0], tr[1], tr[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(tr[0], br[1], 180, 90, 11);
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.base, { size: 14 });
        body += PT.dimArc(tr[0], tr[1], tr[0], br[1], 22, p.height, { size: 14, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      // extLeftArea (IMG_0454)
      const w = 380, h = 166;
      const tl = [110, 22], tr = [292, 22], br = [346, 126], bl = [164, 126];
      body += PT.polygon([tl, tr, br, bl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
      // External height on left
      body += PT.line(tl[0], tl[1], tl[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.line(tl[0], bl[1], bl[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.rightAngleMark(tl[0], bl[1], 0, 90, 10);
      body += PT.dimArc(tl[0], tl[1], tl[0], bl[1], -22, { type: 'blank', unit: p.unit || 'cm', w: 28, h: 24 }, { size: 13.5, labelDx: -38 });
      body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.base, { size: 14 });
      body += PT.haloText(228, 74, p.area || '84 cm²', { size: 15, weight: '700', haloWidth: 3 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_19_PARALLELOGRAM_EXT.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_19_PARALLELOGRAM_EXT',
    img_ids: ['IMG_0436'],
    strategy: 'B',
    defaultParams: { base: 7, ext: 3, height: 4, slant: 5, unit: 'cm' },
    variationParams: { base: 9, ext: 3, height: 4, slant: 5, unit: 'cm' },
    perImageParams: {
      IMG_0436: {
        defaultParams: { base: 7, ext: 3, height: 4, slant: 5, unit: 'cm' },
        variationParams: { base: 9, ext: 3, height: 4, slant: 5, unit: 'cm' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      const w = 340, h = 152;
      const bl = [22, 114], br = [184, 114], tr = [252, 22], tl = [90, 22];
      let body = '';
      body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
      body += PT.line(br[0], br[1], tr[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.line(tr[0], tr[1], tr[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.rightAngleMark(tr[0], br[1], 180, 90, 10);

      body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, `${p.base} ${p.unit}`, { size: 13.5 });
      body += PT.dimArc(br[0], br[1], tr[0], br[1], -18, `${p.ext} ${p.unit}`, { size: 13.5 });
      body += PT.dimArc(tr[0], tr[1], tr[0], br[1], 22, `${p.height} ${p.unit}`, { size: 13.5, labelDx: 10 });
      body += PT.dimArc(br[0], br[1], tr[0], tr[1], 18, `${p.slant} ${p.unit}`, { size: 13.5, labelDx: -8, labelDy: -6 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_20_TRIANGLE_STD.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_20_TRIANGLE_STD',
    img_ids: ['IMG_0420', 'IMG_0422', 'IMG_0457'],
    strategy: 'STD',
    defaultParams: { mode: 'acute', base: '8 cm', height: '3 cm' },
    variationParams: { mode: 'acute', base: '10 cm', height: '5 cm' },
    perImageParams: {
      IMG_0420: {
        defaultParams: { mode: 'acute', base: '8 cm', height: '3 cm' },
        variationParams: { mode: 'acute', base: '12 cm', height: '5 cm' }
      },
      IMG_0422: {
        defaultParams: { mode: 'rightTall', base: '8 cm', height: '16 cm' },
        variationParams: { mode: 'rightTall', base: '10 cm', height: '14 cm' }
      },
      IMG_0457: {
        defaultParams: {
          mode: 'pairRight',
          left: { base: '4 cm', height: '3 cm', rightAt: 'left' },
          right: { base: '6 cm', height: '3 cm', rightAt: 'right' }
        },
        variationParams: {
          mode: 'pairRight',
          left: { base: '5 cm', height: '4 cm', rightAt: 'left' },
          right: { base: '7 cm', height: '4 cm', rightAt: 'right' }
        }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'acute') {
        const w = 280, h = 132;
        const bl = [24, 96], br = [226, 96], top = [174, 24];
        body += PT.polygon([bl, br, top], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.line(top[0], top[1], top[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(top[0], bl[1], 180, 90, 10);
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.base, { size: 13.5 });
        body += PT.dimArc(top[0], top[1], top[0], bl[1], 22, p.height, { size: 13.5, labelDx: 18, labelDy: -14 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'rightTall') {
        const w = 186, h = 236;
        const bl = [28, 200], br = [122, 200], tr = [122, 20];
        body += PT.polygon([bl, br, tr], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.rightAngleMark(br[0], br[1], 180, 90, 11);
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.base, { size: 13.5 });
        body += PT.dimArc(tr[0], tr[1], br[0], br[1], 22, p.height, { size: 13.5, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      // pairRight (IMG_0457)
      const w = 390, h = 114;
      // Left right triangle
      const a1 = [54, 80], a2 = [132, 80], a3 = [54, 24];
      body += PT.polygon([a1, a2, a3], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
      body += PT.rightAngleMark(a1[0], a1[1], 0, 90, 9);
      body += PT.dimArc(a1[0], a1[1], a2[0], a2[1], -16, p.left.base, { size: 12.5 });
      body += PT.dimArc(a3[0], a3[1], a1[0], a1[1], -18, p.left.height, { size: 12.5, labelDx: -10 });

      // Right right triangle
      const b1 = [204, 80], b2 = [328, 80], b3 = [328, 24];
      body += PT.polygon([b1, b2, b3], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
      body += PT.rightAngleMark(b2[0], b2[1], 180, 90, 9);
      body += PT.dimArc(b1[0], b1[1], b2[0], b2[1], -16, p.right.base, { size: 12.5 });
      body += PT.dimArc(b3[0], b3[1], b2[0], b2[1], 18, p.right.height, { size: 12.5, labelDx: 10 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_21_TRIANGLE_COMPLEX.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_21_TRIANGLE_COMPLEX',
    img_ids: ['IMG_0421', 'IMG_0423', 'IMG_0439', 'IMG_0456'],
    strategy: 'B',
    defaultParams: { mode: 'tilted', base: '18 cm', height: '6 cm' },
    variationParams: { mode: 'tilted', base: '16 cm', height: '8 cm' },
    perImageParams: {
      IMG_0421: {
        defaultParams: { mode: 'tilted', base: '18 cm', height: '6 cm' },
        variationParams: { mode: 'tilted', base: '16 cm', height: '7 cm' }
      },
      IMG_0423: {
        defaultParams: { mode: 'pairEqual', a: '20 cm', b: '15 cm', h2: '12 cm', unit: 'cm' },
        variationParams: { mode: 'pairEqual', a: '16 cm', b: '12 cm', h2: '8 cm', unit: 'cm' }
      },
      IMG_0439: {
        defaultParams: { mode: 'perimTri', left: '15 cm', right: '12 cm', height: '10 cm' },
        variationParams: { mode: 'perimTri', left: '13 cm', right: '14 cm', height: '12 cm' }
      },
      IMG_0456: {
        defaultParams: { mode: 'findHeight', baseText: '밑변' },
        variationParams: { mode: 'findHeight', baseText: '밑변', flip: false }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'tilted') {
        const w = 260, h = 152;
        const pTop = [46, 20], pBotR = [226, 132], pBotL = [100, 132];
        // Foot of perpendicular from pBotL to segment (pTop -> pBotR)
        const dx = pBotR[0] - pTop[0], dy = pBotR[1] - pTop[1];
        const t = ((pBotL[0] - pTop[0]) * dx + (pBotL[1] - pTop[1]) * dy) / (dx * dx + dy * dy);
        const foot = [pTop[0] + t * dx, pTop[1] + t * dy];
        body += PT.polygon([pTop, pBotR, pBotL], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.line(pBotL[0], pBotL[1], foot[0], foot[1], { stroke: '#111827', strokeWidth: 1.3, dash: '4,3' });
        body += PT.rightAngleVec(foot[0], foot[1], [pBotR[0] - foot[0], pBotR[1] - foot[1]], [pBotL[0] - foot[0], pBotL[1] - foot[1]], 10);
        body += PT.dimArc(pTop[0], pTop[1], pBotR[0], pBotR[1], 22, p.base, { size: 13.5, labelDx: 6, labelDy: -6 });
        body += PT.dimArc(pBotL[0], pBotL[1], foot[0], foot[1], 18, p.height, { size: 13.5, labelDx: -40, labelDy: 12 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'pairEqual') {
        const w = 440, h = 148;
        // Left right-angled triangle (right angle at top vertex!)
        const a1 = [24, 96], a2 = [184, 96], a3 = [120, 26];
        // Wait: make exact right angle at a3: circle with diameter a1..a2 -> center (104, 96), r=80. Angle 120 deg -> (104 - 40, 96 - 69.3) or 60 deg -> (144, 26.7)
        const l1 = [24, 98], l2 = [184, 98], l3 = [128, 22]; // exact dot: (24-128)*(184-128)+(98-22)^2 = -104*56 + 76^2 = -5824+5776 ~ 0
        body += PT.polygon([l1, l2, l3], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.rightAngleVec(l3[0], l3[1], [l1[0] - l3[0], l1[1] - l3[1]], [l2[0] - l3[0], l2[1] - l3[1]], 10);
        body += PT.dimArc(l1[0], l1[1], l3[0], l3[1], 18, p.a, { size: 13, labelDx: -10, labelDy: -4 });
        body += PT.dimArc(l3[0], l3[1], l2[0], l2[1], 18, p.b, { size: 13, labelDx: 14, labelDy: -2 });

        // Right acute triangle with internal height
        const r1 = [234, 98], r2 = [414, 98], r3 = [288, 24];
        body += PT.polygon([r1, r2, r3], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.line(r3[0], r3[1], r3[0], r1[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(r3[0], r1[1], 0, 90, 9);
        body += PT.dimArc(r3[0], r3[1], r3[0], r1[1], 16, p.h2, { size: 13, labelDx: 12 });
        body += PT.dimArc(r1[0], r1[1], r2[0], r2[1], -22, { type: 'blank', unit: p.unit || 'cm', w: 26, h: 22 }, { size: 13 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'perimTri') {
        const w = 320, h = 204;
        const top = [206, 28], bl = [38, 174], br = [284, 174];
        body += PT.polygon([bl, br, top], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.line(top[0], top[1], top[0], bl[1], { stroke: '#111827', strokeWidth: 1.3, dash: '4,3' });
        body += PT.rightAngleMark(top[0], bl[1], 0, 90, 11);
        body += PT.dimArc(bl[0], bl[1], top[0], top[1], 22, p.left, { size: 13.5, labelDx: -12, labelDy: -6 });
        body += PT.dimArc(top[0], top[1], br[0], br[1], 22, p.right, { size: 13.5, labelDx: 14, labelDy: -2 });
        body += PT.dimArc(top[0], top[1], top[0], bl[1], -18, p.height, { size: 13.5, labelDx: -10 });
        body += PT.haloText(top[0], top[1] - 14, 'ㄱ', { size: 14, weight: '700', haloWidth: 0 });
        body += PT.haloText(bl[0] - 14, bl[1] + 4, 'ㄴ', { size: 14, weight: '700', haloWidth: 0 });
        body += PT.haloText(br[0] + 14, br[1] + 4, 'ㄷ', { size: 14, weight: '700', haloWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      // findHeight (IMG_0456)
      const w = 240, h = 210;
      const bl = [26, 162], br = [132, 162], top = [174, 24];
      body += PT.polygon([bl, br, top], { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.8 });
      // Extended base line to foot of altitude (174, 162)
      body += PT.line(br[0], br[1], top[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      // True vertical altitude (㉤)
      body += PT.line(top[0], top[1], top[0], br[1], { stroke: '#111827', strokeWidth: 1.3, dash: '4,3' });
      body += PT.rightAngleMark(top[0], br[1], 180, 90, 10);
      // Perpendicular from br to side (bl -> top) (㉡)
      const dx = top[0] - bl[0], dy = top[1] - bl[1];
      const t = ((br[0] - bl[0]) * dx + (br[1] - bl[1]) * dy) / (dx * dx + dy * dy);
      const footL = [bl[0] + t * dx, bl[1] + t * dy];
      body += PT.line(br[0], br[1], footL[0], footL[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.rightAngleVec(footL[0], footL[1], [top[0] - footL[0], top[1] - footL[1]], [br[0] - footL[0], br[1] - footL[1]], 9);

      // Labels ㉠..㉤ + 밑변
      body += PT.dimArc(bl[0], bl[1], top[0], top[1], 22, '㉠', { size: 14 });
      body += PT.haloText((br[0] + footL[0]) / 2 + 10, (br[1] + footL[1]) / 2 - 4, '㉡', { size: 14, weight: '600', haloWidth: 3 });
      body += PT.haloText((br[0] + top[0]) / 2 + 6, (br[1] + top[1]) / 2 + 8, '㉢', { size: 14, weight: '600', haloWidth: 3 });
      body += PT.dimArc(br[0], br[1], top[0], br[1], -16, '㉣', { size: 14 });
      body += PT.dimArc(top[0], top[1], top[0], br[1], 22, '㉤', { size: 14 });
      body += PT.haloText((bl[0] + br[0]) / 2, bl[1] + 20, p.baseText || '밑변', { size: 14, weight: '700', haloWidth: 0 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_22_RHOMBUS_STD.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_22_RHOMBUS_STD',
    img_ids: ['IMG_0431', 'IMG_0440', 'IMG_0442', 'IMG_0458', 'IMG_0459', 'IMG_0460'],
    strategy: 'STD',
    defaultParams: { mode: 'diags', d1: '22 m', d2: '15 m', rx: 112, ry: 74 },
    variationParams: { mode: 'diags', d1: '24 m', d2: '16 m', rx: 112, ry: 74 },
    perImageParams: {
      IMG_0431: {
        defaultParams: { mode: 'pairSide', s1: '5 cm', s2: '7 cm' },
        variationParams: { mode: 'pairSide', s1: '6 cm', s2: '9 cm' }
      },
      IMG_0440: {
        defaultParams: { mode: 'diags', d1: '22 m', d2: '15 m', rx: 112, ry: 74 },
        variationParams: { mode: 'diags', d1: '24 m', d2: '16 m', rx: 112, ry: 74 }
      },
      IMG_0442: {
        defaultParams: { mode: 'diagBlankArrow', dHoriz: '18 cm', unit: 'cm', rx: 86, ry: 82 },
        variationParams: { mode: 'diagBlankArrow', dHoriz: '14 cm', unit: 'cm', rx: 86, ry: 82 }
      },
      IMG_0458: {
        defaultParams: { mode: 'diags', d1: '10 cm', d2: '5 cm', rx: 112, ry: 52 },
        variationParams: { mode: 'diags', d1: '12 cm', d2: '6 cm', rx: 112, ry: 52 }
      },
      IMG_0459: {
        defaultParams: { mode: 'squareDiags', d1: '8 cm', d2: '8 cm' },
        variationParams: { mode: 'squareDiags', d1: '10 cm', d2: '10 cm' }
      },
      IMG_0460: {
        defaultParams: { mode: 'diagBlankInside', dHoriz: '5 cm', unit: 'cm', rx: 102, ry: 74 },
        variationParams: { mode: 'diagBlankInside', dHoriz: '7 cm', unit: 'cm', rx: 102, ry: 74 }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'pairSide') {
        const w = 360, h = 148;
        // Left tall rhombus
        const c1 = [66, 76], rx1 = 30, ry1 = 52;
        const p1 = [[c1[0], c1[1] - ry1], [c1[0] + rx1, c1[1]], [c1[0], c1[1] + ry1], [c1[0] - rx1, c1[1]]];
        body += PT.polygon(p1, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.dimArc(p1[0][0], p1[0][1], p1[1][0], p1[1][1], 16, p.s1, { size: 13, labelDx: 12, labelDy: -6 });

        // Right wide rhombus
        const c2 = [252, 76], rx2 = 66, ry2 = 38;
        const p2 = [[c2[0], c2[1] - ry2], [c2[0] + rx2, c2[1]], [c2[0], c2[1] + ry2], [c2[0] - rx2, c2[1]]];
        body += PT.polygon(p2, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.dimArc(p2[0][0], p2[0][1], p2[1][0], p2[1][1], 16, p.s2, { size: 13, labelDx: 12, labelDy: -6 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'squareDiags') {
        const w = 172, h = 172;
        const x0 = 24, y0 = 24, s = 124;
        body += PT.rect(x0, y0, s, s, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.line(x0, y0, x0 + s, y0 + s, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.line(x0 + s, y0, x0, y0 + s, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.haloText(x0 + s / 2, y0 + s * 0.28, p.d1, { size: 13.5, weight: '600', haloWidth: 3.5 });
        body += PT.haloText(x0 + s / 2, y0 + s * 0.72, p.d2, { size: 13.5, weight: '600', haloWidth: 3.5 });
        return PT.svgWrap(w, h, body);
      }

      const rx = p.rx || 108, ry = p.ry || 72;
      const w = p.mode === 'diagBlankArrow' ? rx * 2 + 104 : rx * 2 + 48;
      const h = ry * 2 + 44;
      const cx = rx + 24, cy = ry + 22;
      const pts = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
      body += PT.polygon(pts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
      body += PT.line(cx - rx, cy, cx + rx, cy, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.line(cx, cy - ry, cx, cy + ry, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });

      if (p.mode === 'diagBlankArrow') {
        body += PT.rightAngleMark(cx, cy, 0, 90, 10);
        body += PT.dimArc(cx - rx, cy, cx + rx, cy, -18, p.dHoriz, { size: 13.5, labelDx: -18 });
        // Curved arrow from vertical diagonal arc to blank box top-right
        body += PT.dimArc(cx, cy - ry, cx, cy + ry, 18, null, {});
        const bx = cx + rx - 4, by = cy - ry + 20;
        body += PT.curvedArrow(bx - 4, by + 16, cx + 42, cy - 30, cx + 18, cy - 28, { stroke: '#111827', strokeWidth: 1.3, headSize: 6 });
        body += PT.blankBox(bx + 12, by, 28, 24);
        body += PT.haloText(bx + 30, by, p.unit || 'cm', { size: 13.5, anchor: 'start', weight: '600', haloWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'diagBlankInside') {
        body += PT.rightAngleMark(cx, cy, 180, 90, 10);
        body += PT.dimArc(cx - rx, cy, cx + rx, cy, -16, p.dHoriz, { size: 13.5, labelDx: -24 });
        body += PT.dimArc(cx, cy - ry, cx, cy + ry, 18, { type: 'blank', unit: p.unit || 'cm', w: 26, h: 24 }, { size: 13.5, labelDx: 10, labelDy: -14 });
        return PT.svgWrap(w, h, body);
      }

      // Standard diags (IMG_0440, IMG_0458)
      body += PT.rightAngleMark(cx, cy, 0, 90, 10);
      body += PT.dimArc(cx - rx, cy, cx + rx, cy, -18, p.d1, { size: 13.5, labelDx: 22 });
      body += PT.dimArc(cx, cy - ry, cx, cy + ry, -16, p.d2, { size: 13.5, labelDx: -18, labelDy: -10 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_23_RHOMBUS_COMPLEX.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_23_RHOMBUS_COMPLEX',
    img_ids: ['IMG_0424', 'IMG_0425', 'IMG_0441', 'IMG_0472'],
    strategy: 'B',
    defaultParams: { mode: 'labeled' },
    variationParams: { mode: 'labeled', labels: ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ'] },
    perImageParams: {
      IMG_0424: {
        defaultParams: { mode: 'labeled', labels: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅇ'] },
        variationParams: { mode: 'labeled', labels: ['ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ'] }
      },
      IMG_0425: {
        defaultParams: { mode: 'diagArrowBot', dHoriz: '7 cm', unit: 'cm' },
        variationParams: { mode: 'diagArrowBot', dHoriz: '9 cm', unit: 'cm' }
      },
      IMG_0441: {
        defaultParams: { mode: 'inCircle', diam: '12 cm' },
        variationParams: { mode: 'inCircle', diam: '16 cm' }
      },
      IMG_0472: {
        defaultParams: { mode: 'inSquare', side: '20 cm' },
        variationParams: { mode: 'inSquare', side: '16 cm' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'labeled') {
        const w = 310, h = 210;
        const cx = 155, cy = 105, rx = 112, ry = 74;
        const pts = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        body += PT.polygon(pts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.line(cx - rx, cy, cx + rx, cy, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.line(cx, cy - ry, cx, cy + ry, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(cx, cy, 0, 90, 11, { stroke: '#db2777' });
        const L = p.labels || ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅇ'];
        body += PT.haloText(cx, cy - ry - 14, L[0], { size: 15, weight: '700', haloWidth: 0 });
        body += PT.haloText(cx - rx - 16, cy, L[1], { size: 15, weight: '700', haloWidth: 0 });
        body += PT.haloText(cx, cy + ry + 16, L[2], { size: 15, weight: '700', haloWidth: 0 });
        body += PT.haloText(cx + rx + 16, cy, L[3], { size: 15, weight: '700', haloWidth: 0 });
        body += PT.haloText(cx + 12, cy + 14, L[4], { size: 14, weight: '700', haloWidth: 3 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'diagArrowBot') {
        const w = 300, h = 196;
        const cx = 114, cy = 98, rx = 90, ry = 76;
        const pts = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        body += PT.polygon(pts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.line(cx - rx, cy, cx + rx, cy, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.line(cx, cy - ry, cx, cy + ry, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(cx, cy, 0, 90, 10);
        body += PT.dimArc(cx - rx, cy, cx + rx, cy, 18, p.dHoriz, { size: 13.5, labelDx: -18 });
        body += PT.dimArc(cx, cy - ry, cx, cy + ry, 18, null, {});
        const bx = cx + rx + 20, by = cy + ry - 26;
        body += PT.curvedArrow(bx - 16, by - 4, cx + 52, cy + 44, cx + 18, cy + 32, { stroke: '#111827', strokeWidth: 1.3, headSize: 6 });
        body += PT.blankBox(bx, by, 28, 24);
        body += PT.haloText(bx + 18, by, p.unit || 'cm', { size: 13.5, anchor: 'start', weight: '600', haloWidth: 0 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'inCircle') {
        const w = 188, h = 188;
        const cx = 94, cy = 94, r = 74;
        body += PT.circle(cx, cy, r, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.6 });
        const pts = [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]];
        body += PT.polygon(pts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.5 });
        body += PT.line(cx - r, cy, cx + r, cy, { stroke: '#111827', strokeWidth: 1.2 });
        body += PT.dimArc(cx - r, cy, cx + r, cy, -20, p.diam, { size: 14 });
        return PT.svgWrap(w, h, body);
      }

      // inSquare (IMG_0472)
      const w = 196, h = 216;
      const x0 = 26, y0 = 18, s = 144;
      const midT = [x0 + s / 2, y0], midR = [x0 + s, y0 + s / 2], midB = [x0 + s / 2, y0 + s], midL = [x0, y0 + s / 2];
      body += PT.rect(x0, y0, s, s, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.6 });
      body += PT.polygon([midT, midR, midB, midL], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.5 });
      body += PT.dimArc(x0, y0 + s, x0 + s, y0 + s, -22, p.side, { size: 14 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_24_TRAPEZOID_STD.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_24_TRAPEZOID_STD',
    img_ids: ['IMG_0426', 'IMG_0427', 'IMG_0428', 'IMG_0443', 'IMG_0444', 'IMG_0446', 'IMG_0463', 'IMG_0473'],
    strategy: 'STD',
    defaultParams: { mode: 'isosceles', top: '6 cm', bottom: '10 cm', height: '5 cm' },
    variationParams: { mode: 'isosceles', top: '8 cm', bottom: '14 cm', height: '6 cm' },
    perImageParams: {
      IMG_0426: {
        defaultParams: { mode: 'rightTerms' },
        variationParams: { mode: 'rightTerms', swapKnown: true }
      },
      IMG_0427: {
        defaultParams: { mode: 'isosceles', top: '6 cm', bottom: '10 cm', height: '5 cm' },
        variationParams: { mode: 'isosceles', top: '8 cm', bottom: '14 cm', height: '6 cm' }
      },
      IMG_0428: {
        defaultParams: { mode: 'leftRightTopWord', top: '윗변', bottom: '8 cm', height: '8 cm' },
        variationParams: { mode: 'leftRightTopWord', top: '윗변', bottom: '10 cm', height: '6 cm' }
      },
      IMG_0443: {
        defaultParams: { mode: 'rightTrap', top: '5 cm', bottom: '8 cm', height: '12 cm' },
        variationParams: { mode: 'rightTrap', top: '6 cm', bottom: '10 cm', height: '10 cm' }
      },
      IMG_0444: {
        defaultParams: { mode: 'isosceles', top: '17 cm', bottom: '23 cm', height: '15 cm' },
        variationParams: { mode: 'isosceles', top: '14 cm', bottom: '22 cm', height: '12 cm' }
      },
      IMG_0446: {
        defaultParams: { mode: 'isoscelesBlankH', top: '5 cm', unit: 'cm' },
        variationParams: { mode: 'isoscelesBlankH', top: '7 cm', unit: 'cm' }
      },
      IMG_0463: {
        defaultParams: { mode: 'pairParaTrap', pBase: '6 cm', pHeight: '7 cm', tTop: '5 cm', tBot: '7 cm' },
        variationParams: { mode: 'pairParaTrap', pBase: '8 cm', pHeight: '6 cm', tTop: '4 cm', tBot: '8 cm' }
      },
      IMG_0473: {
        defaultParams: { mode: 'pairTrapSq', tTop: '7 cm', tBot: '11 cm', tH: '9 cm', unit: 'cm' },
        variationParams: { mode: 'pairTrapSq', tTop: '5 cm', tBot: '11 cm', tH: '8 cm', unit: 'cm' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'rightTerms') {
        const w = 312, h = 196;
        const bl = [22, 154], br = [204, 154], tr = [204, 52], tl = [92, 52];
        body += PT.polygon([bl, br, tr, tl], { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.rightAngleMark(br[0], br[1], 180, 90, 11);
        body += PT.rightAngleMark(tr[0], tr[1], 180, 270, 11);
        if (p.swapKnown) {
          body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 22, '윗변', { size: 14, weight: '700' });
          body += PT.dimArc(bl[0], bl[1], br[0], br[1], -22, { type: 'blank', w: 54, h: 24 }, {});
          body += PT.dimArc(tr[0], tr[1], br[0], br[1], 24, { type: 'blank', w: 48, h: 24 }, { labelDx: 28 });
        } else {
          body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 22, { type: 'blank', w: 54, h: 24 }, {});
          body += PT.dimArc(bl[0], bl[1], br[0], br[1], -22, '아랫변', { size: 14, weight: '700' });
          body += PT.dimArc(tr[0], tr[1], br[0], br[1], 24, { type: 'blank', w: 48, h: 24 }, { labelDx: 28 });
        }
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'leftRightTopWord') {
        const w = 280, h = 192;
        const tl = [62, 40], tr = [248, 40], br = [174, 148], bl = [62, 148];
        body += PT.polygon([tl, tr, br, bl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.rightAngleMark(tl[0], tl[1], 0, 270, 11);
        body += PT.rightAngleMark(bl[0], bl[1], 0, 90, 11);
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 20, p.top || '윗변', { size: 14, weight: '700' });
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.bottom, { size: 14 });
        body += PT.dimArc(tl[0], tl[1], bl[0], bl[1], -22, p.height, { size: 14, labelDx: -10 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'rightTrap') {
        const w = 210, h = 216;
        const bl = [26, 178], br = [132, 178], tr = [132, 34], tl = [66, 34];
        body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.rightAngleMark(br[0], br[1], 180, 90, 10);
        body += PT.rightAngleMark(tr[0], tr[1], 180, 270, 10);
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 18, p.top, { size: 13.5 });
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.bottom, { size: 13.5 });
        body += PT.dimArc(tr[0], tr[1], br[0], br[1], 22, p.height, { size: 13.5, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'isoscelesBlankH') {
        const w = 220, h = 196;
        const bl = [24, 172], br = [196, 172], tr = [164, 38], tl = [56, 38];
        body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.line(tl[0], tl[1], tl[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(tl[0], bl[1], 0, 90, 10);
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 18, p.top, { size: 14 });
        body += PT.dimArc(tl[0], tl[1], tl[0], bl[1], 18, { type: 'blank', unit: p.unit || 'cm', w: 28, h: 24 }, { size: 13.5, labelDx: 14 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'pairParaTrap') {
        const w = 390, h = 188;
        // Left parallelogram leaning left
        const a1 = [24, 32], a2 = [112, 32], a3 = [146, 148], a4 = [58, 148];
        body += PT.polygon([a1, a2, a3, a4], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.line(a4[0], a1[1], a4[0], a4[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(a4[0], a1[1], 0, 270, 9);
        body += PT.dimArc(a4[0], a1[1], a4[0], a4[1], 16, p.pHeight, { size: 13, labelDx: 8 });
        body += PT.dimArc(a4[0], a4[1], a3[0], a3[1], -18, p.pBase, { size: 13 });

        // Right right-trapezoid
        const b1 = [212, 32], b2 = [286, 32], b3 = [334, 148], b4 = [212, 148];
        body += PT.polygon([b1, b2, b3, b4], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.rightAngleMark(b1[0], b1[1], 0, 270, 9);
        body += PT.rightAngleMark(b4[0], b4[1], 0, 90, 9);
        body += PT.dimArc(b1[0], b1[1], b2[0], b2[1], 18, p.tTop, { size: 13 });
        body += PT.dimArc(b4[0], b4[1], b3[0], b3[1], -18, p.tBot, { size: 13 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'pairTrapSq') {
        const w = 420, h = 186;
        // Left isosceles trapezoid
        const tl = [42, 36], tr = [132, 36], br = [164, 146], bl = [22, 146];
        body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.line(tl[0], tl[1], tl[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(tl[0], bl[1], 0, 90, 9);
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 18, p.tTop, { size: 13 });
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -18, p.tBot, { size: 13 });
        body += PT.dimArc(tl[0], tl[1], tl[0], bl[1], 16, p.tH, { size: 13, labelDx: 8 });

        // Right square with blank side
        const sx = 236, sy = 36, s = 110;
        body += PT.rect(sx, sy, s, s, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.dimArc(sx + s, sy, sx + s, sy + s, 18, { type: 'blank', unit: p.unit || 'cm', w: 26, h: 22 }, { size: 13, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      // Default isosceles trapezoid (IMG_0427, IMG_0444)
      const w = 264, h = 196;
      const bl = [24, 154], br = [240, 154], tr = [200, 36], tl = [64, 36];
      body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
      body += PT.line(tl[0], tl[1], tl[0], bl[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.rightAngleMark(tl[0], bl[1], 0, 90, 10);
      body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 18, p.top, { size: 14 });
      body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.bottom, { size: 14 });
      body += PT.dimArc(tl[0], tl[1], tl[0], bl[1], 18, p.height, { size: 14, labelDx: 10 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_25_TRAPEZOID_COMPLEX.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_25_TRAPEZOID_COMPLEX',
    img_ids: ['IMG_0429', 'IMG_0445', 'IMG_0461', 'IMG_0462', 'IMG_0464'],
    strategy: 'B',
    defaultParams: { mode: 'splitTriTrap', top: '13 cm', triBot: '10 cm', height: '6 cm', unit: 'cm' },
    variationParams: { mode: 'splitTriTrap', top: '15 cm', triBot: '8 cm', height: '8 cm', unit: 'cm' },
    perImageParams: {
      IMG_0429: {
        defaultParams: { mode: 'splitTriTrap', top: '13 cm', triBot: '10 cm', height: '6 cm', unit: 'cm' },
        variationParams: { mode: 'splitTriTrap', top: '15 cm', triBot: '8 cm', height: '8 cm', unit: 'cm' }
      },
      IMG_0445: {
        defaultParams: { mode: 'rhomAndTrap', rHalfV: '3 cm', rHalfH: '4 cm', tTop: '3 cm', tH: '5 cm', tBot: '7 cm' },
        variationParams: { mode: 'rhomAndTrap', rHalfV: '4 cm', rHalfH: '5 cm', tTop: '4 cm', tH: '6 cm', tBot: '8 cm' }
      },
      IMG_0461: {
        defaultParams: { mode: 'doubleTrap', a: '3 cm', b: '5 cm', h: '6 cm' },
        variationParams: { mode: 'doubleTrap', a: '4 cm', b: '6 cm', h: '7 cm' }
      },
      IMG_0462: {
        defaultParams: { mode: 'slantRightTrap', top: '8 cm', bot: '12 cm', h: '3 cm', slant: '5 cm' },
        variationParams: { mode: 'slantRightTrap', top: '9 cm', bot: '15 cm', h: '8 cm', slant: '10 cm' }
      },
      IMG_0464: {
        defaultParams: { mode: 'diagTrap', top: '9 m', bot: '15 m' },
        variationParams: { mode: 'diagTrap', top: '8 m', bot: '14 m' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'splitTriTrap') {
        const w = 400, h = 186;
        const bl = [24, 134], splitB = [190, 134], br = [318, 134], tr = [318, 40], tl = [92, 40];
        body += PT.polygon([bl, splitB, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.polygon([tl, tr, br, splitB], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.rightAngleMark(br[0], br[1], 180, 90, 10, { stroke: '#db2777' });
        body += PT.haloText(104, 102, '㉠', { size: 15, weight: '700', haloWidth: 3 });
        body += PT.haloText(224, 80, '㉡', { size: 15, weight: '700', haloWidth: 3 });
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 20, p.top, { size: 13.5 });
        body += PT.dimArc(bl[0], bl[1], splitB[0], splitB[1], -18, p.triBot, { size: 13.5 });
        body += PT.dimArc(splitB[0], splitB[1], br[0], br[1], -20, { type: 'blank', unit: p.unit || 'cm', w: 26, h: 22 }, { size: 13.5 });
        body += PT.dimArc(tr[0], tr[1], br[0], br[1], 20, p.height, { size: 13.5, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'rhomAndTrap') {
        const w = 420, h = 176;
        // Left rhombus with half-diagonals labeled (3 cm top half, 4 cm right half)
        const cx = 92, cy = 88, rx = 68, ry = 54;
        const rPts = [[cx, cy - ry], [cx + rx, cy], [cx, cy + ry], [cx - rx, cy]];
        body += PT.polygon(rPts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.line(cx - rx, cy, cx + rx, cy, { stroke: '#111827', strokeWidth: 1.2, dash: '3,2' });
        body += PT.line(cx, cy - ry, cx, cy + ry, { stroke: '#111827', strokeWidth: 1.2, dash: '3,2' });
        body += PT.rightAngleMark(cx, cy, 0, 90, 9);
        body += PT.dimArc(cx, cy - ry, cx, cy, -12, p.rHalfV, { size: 12.5, labelDx: -12 });
        body += PT.dimArc(cx, cy, cx + rx, cy, -12, p.rHalfH, { size: 12.5, labelDy: 6 });

        // Right trapezoid
        const tl = [258, 36], tr = [312, 36], br = [386, 138], bl = [258, 138];
        body += PT.polygon([tl, tr, br, bl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        body += PT.rightAngleMark(tl[0], tl[1], 0, 270, 9);
        body += PT.rightAngleMark(bl[0], bl[1], 0, 90, 9);
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 16, p.tTop, { size: 12.5 });
        body += PT.dimArc(tl[0], tl[1], bl[0], bl[1], -18, p.tH, { size: 12.5, labelDx: -10 });
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -18, p.tBot, { size: 12.5 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'doubleTrap') {
        const w = 320, h = 198;
        const bl = [24, 160], midB = [132, 160], br = [204, 160];
        const tr = [246, 36], midT = [132, 36], tl = [66, 36];
        // Left white trapezoid
        body += PT.polygon([bl, midB, midT, tl], { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.6 });
        // Right shaded trapezoid
        body += PT.polygon([midB, br, tr, midT], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.6 });
        // External height on right
        body += PT.line(br[0], br[1], tr[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.line(tr[0], tr[1], tr[0], br[1], { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
        body += PT.rightAngleMark(tr[0], br[1], 180, 90, 10);

        body += PT.dimArc(tl[0], tl[1], midT[0], midT[1], 16, p.a, { size: 13.5 });
        body += PT.dimArc(midT[0], midT[1], tr[0], tr[1], 18, p.b, { size: 13.5 });
        body += PT.dimArc(bl[0], bl[1], midB[0], midB[1], -18, p.b, { size: 13.5 });
        body += PT.dimArc(midB[0], midB[1], br[0], br[1], -16, p.a, { size: 13.5 });
        body += PT.dimArc(tr[0], tr[1], tr[0], br[1], 22, p.h, { size: 13.5, labelDx: 10 });
        return PT.svgWrap(w, h, body);
      }

      if (p.mode === 'slantRightTrap') {
        const w = 360, h = 148;
        const bl = [30, 108], br = [300, 108], tr = [300, 44], tl = [120, 44];
        body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.rightAngleMark(tr[0], tr[1], 180, 270, 9);
        body += PT.rightAngleMark(br[0], br[1], 180, 90, 9);
        body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 18, p.top, { size: 13.5 });
        body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.bot, { size: 13.5 });
        body += PT.dimArc(tr[0], tr[1], br[0], br[1], 18, p.h, { size: 13.5, labelDx: 10 });
        body += PT.dimArc(bl[0], bl[1], tl[0], tl[1], 18, p.slant, { size: 13.5, labelDx: -12, labelDy: -8 });
        return PT.svgWrap(w, h, body);
      }

      // diagTrap (IMG_0464)
      const w = 360, h = 156;
      const bl = [36, 118], br = [324, 118], tr = [270, 40], tl = [90, 40];
      body += PT.polygon([bl, br, tr, tl], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
      body += PT.line(tl[0], tl[1], br[0], br[1], { stroke: '#111827', strokeWidth: 1.3, dash: '4,3' });
      body += PT.dimArc(tl[0], tl[1], tr[0], tr[1], 18, p.top, { size: 13.5 });
      body += PT.dimArc(bl[0], bl[1], br[0], br[1], -20, p.bot, { size: 13.5 });
      body += PT.haloText(tl[0] - 14, tl[1] - 4, 'ㄱ', { size: 14, weight: '700', haloWidth: 0 });
      body += PT.haloText(bl[0] - 14, bl[1] + 4, 'ㄴ', { size: 14, weight: '700', haloWidth: 0 });
      body += PT.haloText(br[0] + 14, br[1] + 4, 'ㄷ', { size: 14, weight: '700', haloWidth: 0 });
      body += PT.haloText(tr[0] + 14, tr[1] - 4, 'ㄹ', { size: 14, weight: '700', haloWidth: 0 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


// --- TPL_G5_B4_26_COMPOSITE_POLY.js ---
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G5_B4_26_COMPOSITE_POLY',
    img_ids: ['IMG_0447', 'IMG_0474'],
    strategy: 'B',
    defaultParams: { mode: 'arrow', shaftW: '7 m', shaftH: '5 m', tipSide: '6 m' },
    variationParams: { mode: 'arrow', shaftW: '9 m', shaftH: '6 m', tipSide: '8 m' },
    perImageParams: {
      IMG_0447: {
        defaultParams: { mode: 'arrow', shaftW: '7 m', shaftH: '5 m', tipSide: '6 m' },
        variationParams: { mode: 'arrow', shaftW: '9 m', shaftH: '6 m', tipSide: '8 m' }
      },
      IMG_0474: {
        defaultParams: { mode: 'house', width: '12 cm', wallH: '4 cm', roofH: '3 cm' },
        variationParams: { mode: 'house', width: '14 cm', wallH: '5 cm', roofH: '4 cm' }
      }
    },
    render(params, PT) {
      const p = params || tpl.defaultParams;
      let body = '';

      if (p.mode === 'arrow') {
        const w = 310, h = 196;
        // Arrow pointing right: shaft rectangle (52..182, 54..142) + right-angled triangle head (182,22)-(260,98)-(182,174)
        const p1 = [52, 54], p2 = [182, 54], p3 = [182, 22], p4 = [258, 98], p5 = [182, 174], p6 = [182, 142], p7 = [52, 142];
        body += PT.polygon([p1, p2, p3, p4, p5, p6, p7], { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
        body += PT.rightAngleVec(p4[0], p4[1], [p3[0] - p4[0], p3[1] - p4[1]], [p5[0] - p4[0], p5[1] - p4[1]], 11);
        body += PT.dimArc(p1[0], p1[1], p7[0], p7[1], -20, p.shaftH, { size: 13.5, labelDx: -8 });
        body += PT.dimArc(p7[0], p7[1], p6[0], p6[1], -20, p.shaftW, { size: 13.5 });
        body += PT.dimArc(p3[0], p3[1], p4[0], p4[1], 20, p.tipSide, { size: 13.5, labelDx: 10, labelDy: -6 });
        body += PT.dimArc(p4[0], p4[1], p5[0], p5[1], 20, p.tipSide, { size: 13.5, labelDx: 10, labelDy: 6 });
        return PT.svgWrap(w, h, body);
      }

      // house pentagon (IMG_0474)
      const w = 350, h = 186;
      const x1 = 62, x2 = 278, yBot = 148, yMid = 84, yTop = 26, xPeak = 170;
      const pts = [[x1, yBot], [x2, yBot], [x2, yMid], [xPeak, yTop], [x1, yMid]];
      body += PT.polygon(pts, { fill: '#cbd5e1', stroke: '#111827', strokeWidth: 1.7 });
      body += PT.line(x1, yMid, x2, yMid, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      // External roof height on right
      body += PT.line(xPeak, yTop, x2, yTop, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.line(x2, yTop, x2, yMid, { stroke: '#111827', strokeWidth: 1.2, dash: '4,3' });
      body += PT.rightAngleMark(x2, yTop, 180, 270, 10);
      body += PT.rightAngleMark(x1, yBot, 0, 90, 10);
      body += PT.rightAngleMark(x2, yBot, 180, 90, 10);

      body += PT.dimArc(x1, yBot, x2, yBot, -20, p.width, { size: 14 });
      body += PT.dimArc(x1, yMid, x1, yBot, -20, p.wallH, { size: 14, labelDx: -10 });
      body += PT.dimArc(x2, yTop, x2, yMid, 20, p.roofH, { size: 14, labelDx: 10 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G5_B4_TEMPLATES = global.G5_B4_TEMPLATES || {};
  global.G5_B4_TEMPLATES[tpl.id] = tpl;
  
})(typeof window !== 'undefined' ? window : globalThis);


(function (global) {
  'use strict';

  const CIRCLED = ['①', '②', '③', '④', '⑤'];

  function createRng(seed) {
    let s = (Number(seed) | 0) || 1;
    // Mix seed thoroughly so consecutive seeds 1,2,3... diverge cleanly
    s = Math.imul(s ^ (s >>> 16), 0x45d9f3b);
    s = Math.imul(s ^ (s >>> 16), 0x45d9f3b);
    s = (s ^ (s >>> 16)) >>> 0;
    let a = s || 0x9e3779b9;
    return function next() {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function itemRng(itemId, seed) {
    const h = hashStr(String(itemId));
    return createRng(((h ^ Math.imul(Number(seed) || 1, 2654435761)) >>> 0) || 1);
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

  function gcd(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y !== 0) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x || 1;
  }

  function lcm(a, b) {
    return Math.abs(Math.round(a) * Math.round(b)) / gcd(a, b);
  }

  function reduceFrac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d);
    return [n / g, d / g];
  }

  function fmtFrac(n, d) {
    if (d === 1) return String(n);
    if (n === 0) return '0';
    return `${n}/${d}`;
  }

  function fmtMixed(n, d) {
    const [rn, rd] = reduceFrac(n, d);
    if (rd === 1) return String(rn);
    if (rn < rd) return `${rn}/${rd}`;
    const w = Math.floor(rn / rd);
    const rem = rn % rd;
    return rem === 0 ? String(w) : `${w} ${rem}/${rd}`;
  }

  function hasBatchim(word) {
    const s = String(word).trim();
    if (!s) return false;
    const ch = s[s.length - 1];
    const code = ch.charCodeAt(0);
    // Hangul syllable
    if (code >= 0xac00 && code <= 0xd7a3) {
      return ((code - 0xac00) % 28) !== 0;
    }
    // Digits: 0(영),1(일),3(삼),6(육),7(칠),8(팔) have batchim; 2(이),4(사),5(오),9(구) do not
    if (ch >= '0' && ch <= '9') {
      return '013678'.includes(ch);
    }
    return false;
  }

  function josa(word, pair) {
    const [withB, withoutB] = pair.split('/');
    return String(word) + (hasBatchim(word) ? withB : withoutB);
  }

  function makeMc(rng, correctStr, distractorList, opts) {
    const options = opts || {};
    const cStr = String(correctStr).trim();
    const seen = new Set([cStr]);
    const pool = [cStr];
    for (const d of distractorList) {
      if (d === null || d === undefined) continue;
      const ds = String(d).trim();
      if (!ds || seen.has(ds)) continue;
      seen.add(ds);
      pool.push(ds);
      if (pool.length === 5) break;
    }
    // Fallback numeric fillers if fewer than 5 unique choices
    let bump = 1;
    while (pool.length < 5) {
      const numMatch = cStr.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
      let cand;
      if (numMatch) {
        const val = Number(numMatch[1]) + (bump % 2 === 1 ? Math.ceil(bump / 2) : -Math.ceil(bump / 2));
        if (val > 0 || numMatch[1].startsWith('-')) {
          cand = `${val}${numMatch[2]}`;
        } else {
          cand = `${Number(numMatch[1]) + bump + 3}${numMatch[2]}`;
        }
      } else {
        cand = `${cStr} (${bump})`;
      }
      bump++;
      if (!seen.has(cand)) {
        seen.add(cand);
        pool.push(cand);
      }
    }
    const ordered = options.keepOrder ? pool : shuffle(rng, pool);
    const ansIdx = ordered.indexOf(cStr);
    return {
      choices: ordered.map((txt, idx) => `${CIRCLED[idx]} ${txt}`),
      answer: CIRCLED[ansIdx]
    };
  }

  function mapDifficulty(level, diff, behavior) {
    // 1..9 balanced difficulty mapping
    if (diff === '하') {
      if (behavior === '계산') return (level === '기본1' || level === '기본2') ? 1 : 2;
      if (behavior === '이해') return (level === '기본1') ? 1 : 2;
      return 3;
    }
    if (diff === '중') {
      if (behavior === '계산') return 4;
      if (behavior === '이해') return 5;
      return (level === '기본4') ? 6 : (behavior === '문제해결' ? 6 : 5);
    }
    // diff === '상'
    if (behavior === '계산' || behavior === '이해' || level === '기본1') return 7;
    if (level === '기본2') return 8;
    return 9;
  }

  const MathUtil = {
    CIRCLED,
    createRng,
    itemRng,
    randInt,
    pick,
    shuffle,
    gcd,
    lcm,
    reduceFrac,
    fmtFrac,
    fmtMixed,
    hasBatchim,
    josa,
    makeMc,
    mapDifficulty
  };

  global.G5_MATH_UTIL = MathUtil;
  
})(typeof window !== 'undefined' ? window : globalThis);



(function (global) {
  'use strict';
  const PT = global.PT;
  const B4 = global.G5_B4_TEMPLATES || {};

  function renderTemplate(tplId, params) {
    const t = B4[tplId];
    if (!t) throw new Error('Unknown template: ' + tplId);
    return t.render(params, PT);
  }

  function combineSideBySide(svgList, gap) {
    gap = gap == null ? 16 : gap;
    const parsed = svgList.map(s => {
      const m = String(s).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
      const w = m ? parseFloat(m[1]) : 200;
      const h = m ? parseFloat(m[2]) : 140;
      const inner = String(s).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
      return { w, h, inner };
    });
    const totalW = parsed.reduce((a, b) => a + b.w, 0) + gap * Math.max(0, parsed.length - 1);
    const maxH = Math.max(...parsed.map(p => p.h), 60);
    let x = 0;
    let body = '';
    for (const p of parsed) {
      const dy = (maxH - p.h) / 2;
      body += '<g transform="translate(' + x.toFixed(1) + ',' + dy.toFixed(1) + ')">' + p.inner + '</g>';
      x += p.w + gap;
    }
    return PT.svgWrap(Math.ceil(totalW), Math.ceil(maxH), body);
  }

  global.G5_PT_ADAPTER = { PT, B4, renderTemplate, combineSideBySide };
})(typeof window !== 'undefined' ? window : globalThis);


// === unit1_자연수의_혼합_계산.js ===
(function (global) {
  'use strict';

  const U = global.G5_MATH_UTIL;
  const PT = global.G5_PT_ADAPTER;

  const UNIT = 1;
  const UNIT_NAME = '자연수의 혼합 계산';
  const NAMES = ['민수', '지호', '서연', '하준', '예린', '도윤', '지우', '시우', '수빈', '현우', '유진', '태오'];

  function def(id, level, diff, behavior, fn) {
    return {
      id,
      unit: UNIT,
      unit_name: UNIT_NAME,
      difficulty: U.mapDifficulty(level, diff, behavior),
      generate: function (seed) {
        const rng = U.itemRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          unit_name: UNIT_NAME,
          difficulty: U.mapDifficulty(level, diff, behavior),
          type: res.type,
          question: res.question,
          choices: res.type === 'mc' ? res.choices : undefined,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const items = [
    // 01. 5-1__5-1_수학_1단원_기본1__Q01
    def('5-1__5-1_수학_1단원_기본1__Q01', '기본1', '하', '계산', (rng) => {
      const a = U.randInt(rng, 12, 38);
      const b = U.randInt(rng, 14, 35);
      const c = U.randInt(rng, 10, a + b - 5);
      const ans = a + b - c;
      return {
        type: 'short',
        question: `다음 식을 계산한 결과를 구하세요.\n${a} + ${b} - ${c}`,
        answer: String(ans),
        solution: `덧셈과 뺄셈이 섞여 있는 식은 앞에서부터 차례대로 계산합니다.\n${a} + ${b} = ${a + b}, ${a + b} - ${c} = ${ans}입니다.`
      };
    }),

    // 02. 5-1__5-1_수학_1단원_기본1__Q02 (IMG_0361: CALC_CHAIN)
    def('5-1__5-1_수학_1단원_기본1__Q02', '기본1', '하', '계산', (rng) => {
      const start = U.randInt(rng, 45, 92);
      const sub = U.randInt(rng, 11, 34);
      const add = U.randInt(rng, 6, 25);
      const ans = start - sub + add;
      const svg = PT.renderTemplate('TPL_G5_B4_03_CALC_CHAIN', {
        mode: 'arcChain',
        start: String(start),
        ops: [`-${sub}`, `+${add}`],
        end: ''
      });
      return {
        type: 'short',
        question: '그림의 빈 곳에 알맞은 수를 써넣으세요.',
        answer: String(ans),
        solution: `${start} - ${sub} + ${add} = ${start - sub} + ${add} = ${ans}입니다.`,
        svg
      };
    }),

    // 03. 5-1__5-1_수학_1단원_기본1__Q03
    def('5-1__5-1_수학_1단원_기본1__Q03', '기본1', '중', '추론', (rng) => {
      const init = U.randInt(rng, 18, 42);
      const off = U.randInt(rng, 5, init - 6);
      const on = U.randInt(rng, 6, 20);
      const ans = init - off + on;
      const mc = U.makeMc(rng, `${ans}명`, [`${ans - 4}명`, `${ans - 2}명`, `${ans + 2}명`, `${ans + 5}명`]);
      return {
        type: 'mc',
        question: `버스에 승객이 ${init}명 있었습니다. 이번 정류장에서 ${off}명이 내리고 ${on}명이 더 탔다면 지금 버스에 있는 승객은 몇 명인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${init} - ${off} + ${on} = ${init - off} + ${on} = ${ans}(명)입니다.`
      };
    }),

    // 04. 5-1__5-1_수학_1단원_기본1__Q04
    def('5-1__5-1_수학_1단원_기본1__Q04', '기본1', '하', '계산', (rng) => {
      const b = U.randInt(rng, 3, 9);
      const c = U.randInt(rng, 2, 6);
      const k = U.randInt(rng, 2, 5);
      const a = b * c * k;
      const useParen = U.randInt(rng, 0, 1) === 1;
      const ans = useParen ? k : (a / b) * c;
      const expr = useParen ? `${a} ÷ (${b} × ${c})` : `${a} ÷ ${b} × ${c}`;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${expr}`,
        answer: String(ans),
        solution: useParen
          ? `괄호 안을 먼저 계산하면 ${b} × ${c} = ${b * c}이고, ${a} ÷ ${b * c} = ${ans}입니다.`
          : `앞에서부터 차례대로 계산하면 ${a} ÷ ${b} = ${a / b}, ${a / b} × ${c} = ${ans}입니다.`
      };
    }),

    // 05. 5-1__5-1_수학_1단원_기본1__Q05
    def('5-1__5-1_수학_1단원_기본1__Q05', '기본1', '중', '추론', (rng) => {
      const d1 = U.randInt(rng, 3, 8);
      const q1 = U.randInt(rng, 5, 11);
      const m1 = U.randInt(rng, 4, 8);
      const r1 = q1 * m1;
      const d2 = U.randInt(rng, 3, 8);
      const q2 = U.randInt(rng, 2, 5);
      const m2 = U.randInt(rng, 2, 6);
      const p2 = d2 * q2; // a2 * b2 = p2
      const a2 = d2;
      const b2 = q2 * m2;
      const r2 = (a2 * b2) / d2; // q2 * m2
      const diff = Math.abs(r1 - r2);
      const mc = U.makeMc(rng, String(diff), [String(diff + 1), String(diff + 2), String(Math.max(1, diff - 1)), String(diff + 4)]);
      return {
        type: 'mc',
        question: `두 식의 계산 결과의 차는 얼마인가요?\n[식 1] ${d1 * q1} ÷ ${d1} × ${m1}\n[식 2] ${a2} × ${b2} ÷ ${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `[식 1] ${d1 * q1} ÷ ${d1} × ${m1} = ${q1} × ${m1} = ${r1}\n[식 2] ${a2} × ${b2} ÷ ${d2} = ${a2 * b2} ÷ ${d2} = ${r2}\n두 결과의 차는 ${Math.max(r1, r2)} - ${Math.min(r1, r2)} = ${diff}입니다.`
      };
    }),

    // 06. 5-1__5-1_수학_1단원_기본1__Q06 (IMG_0362 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_1단원_기본1__Q06', '기본1', '중', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const d = U.randInt(rng, 6, 16);
      const q = U.randInt(rng, 4, 12);
      const m = U.randInt(rng, 2, 6);
      const n = d * q;
      const ans = q * m;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [{
          name,
          side: 'left',
          color: 'amber',
          lines: [`${U.josa(n, '을/를')} ${U.josa(d, '으로/로')} 나눈 몫에`, `${U.josa(m, '을/를')} 곱한 수야.`]
        }]
      });
      const mc = U.makeMc(rng, String(ans), [String(ans - 3), String(ans + 3), String(ans + 6), String(Math.max(2, ans - 6))]);
      return {
        type: 'mc',
        question: `${U.josa(name, '이/가')} 설명하고 있는 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `설명을 식으로 나타내면 ${n} ÷ ${d} × ${m} = ${q} × ${m} = ${ans}입니다.`,
        svg
      };
    }),

    // 07. 5-1__5-1_수학_1단원_기본1__Q07
    def('5-1__5-1_수학_1단원_기본1__Q07', '기본1', '상', '문제해결', (rng) => {
      const name = U.pick(rng, NAMES);
      const perGroup = U.randInt(rng, 4, 8);
      const groups = U.randInt(rng, 4, 9);
      const total = perGroup * groups;
      const bags = U.randInt(rng, 2, 5);
      const ans = groups * bags;
      return {
        type: 'short',
        question: `${name}네 반 ${total}명의 학생들은 ${perGroup}명씩 모둠을 만들어 환경 정리를 하였습니다. 한 모둠당 봉투를 ${bags}장씩 받았을 때 나누어 준 봉투는 모두 몇 장인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `모둠 수는 ${total} ÷ ${perGroup} = ${groups}(모둠)이고, 나누어 준 봉투는 ${groups} × ${bags} = ${ans}(장)입니다.`
      };
    }),

    // 08. 5-1__5-1_수학_1단원_기본1__Q08
    def('5-1__5-1_수학_1단원_기본1__Q08', '기본1', '중', '계산', (rng) => {
      const m = U.randInt(rng, 5, 12);
      const p = U.randInt(rng, 2, 5);
      const q = U.randInt(rng, 2, 5);
      const target = U.randInt(rng, 3, 18);
      const start = m * (p + q) + target;
      const valA = start - m * (p + q); // target
      const valB = start - m * p + q;
      const swap = U.randInt(rng, 0, 1) === 1;
      const expr1 = swap ? `${start} - ${m} × ${p} + ${q}` : `${start} - ${m} × (${p} + ${q})`;
      const expr2 = swap ? `${start} - ${m} × (${p} + ${q})` : `${start} - ${m} × ${p} + ${q}`;
      const ans = swap ? '㉡' : '㉠';
      return {
        type: 'short',
        question: `계산 결과가 ${target}인 식을 찾아 기호를 쓰세요.\n㉠ ${expr1}\n㉡ ${expr2}`,
        answer: ans,
        solution: `㉠과 ㉡을 각각 계산하면 ${start} - ${m} × (${p} + ${q}) = ${start} - ${m * (p + q)} = ${valA}, ${start} - ${m} × ${p} + ${q} = ${valB}이므로 결과가 ${target}인 식은 ${ans}입니다.`
      };
    }),

    // 09. 5-1__5-1_수학_1단원_기본1__Q09
    def('5-1__5-1_수학_1단원_기본1__Q09', '기본1', '중', '계산', (rng) => {
      const a = U.randInt(rng, 5, 14);
      const b = U.randInt(rng, 2, 6);
      const c = U.randInt(rng, 4, 9);
      const d = U.randInt(rng, 2, c - 1);
      const mode = U.randInt(rng, 0, 2);
      const v0 = a + b * c - d;
      const v1 = (a + b) * c - d;
      const v2 = a + b * (c - d);
      const exprs = [`${a} + ${b} × ${c} - ${d}`, `(${a} + ${b}) × ${c} - ${d}`, `${a} + ${b} × (${c} - ${d})`];
      const vals = [v0, v1, v2];
      const ans = vals[mode];
      const mc = U.makeMc(rng, String(ans), [String(vals[(mode + 1) % 3]), String(vals[(mode + 2) % 3]), String(ans + 3), String(Math.max(1, ans - 2))]);
      return {
        type: 'mc',
        question: `다음 식의 계산 결과로 알맞은 것은 어느 것인가요?\n${exprs[mode]}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `곱셈과 괄호를 먼저 계산하면 ${exprs[mode]} = ${ans}입니다.`
      };
    }),

    // 10. 5-1__5-1_수학_1단원_기본1__Q10
    def('5-1__5-1_수학_1단원_기본1__Q10', '기본1', '중', '이해', (rng) => {
      const g1 = U.randInt(rng, 2, 5);
      const g2 = U.randInt(rng, 2, 5);
      const each = U.randInt(rng, 2, 4);
      const total = (g1 + g2) * each + U.randInt(rng, 5, 18);
      const correct = `${total} - (${g1} + ${g2}) × ${each}`;
      const mc = U.makeMc(rng, correct, [
        `${total} - ${g1} × ${g2} × ${each}`,
        `${total} × ${g1} + ${g2} × ${each}`,
        `${total} - ${g1} × ${each} + ${g2} × ${each}`,
        `(${total} - ${g1} + ${g2}) × ${each}`
      ]);
      return {
        type: 'mc',
        question: `다음 문제를 하나의 식으로 바르게 나타낸 것은 어느 것인가요?\n"귤 ${total}개 중에서 민수네 가족 ${g1}명과 지호네 가족 ${g2}명에게 각각 ${each}개씩 나누어 주고 남은 귤은 몇 개인가요?"`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `전체 인원은 (${g1} + ${g2})명이고 ${each}개씩 나누어 주었으므로 남은 귤은 ${correct}입니다.`
      };
    }),

    // 11. 5-1__5-1_수학_1단원_기본1__Q11 (IMG_0363 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_1단원_기본1__Q11', '기본1', '중', '추론', (rng) => {
      const packs = U.randInt(rng, 3, 6);
      const perPack = U.randInt(rng, 4, 8);
      const extra = U.randInt(rng, 2, 7);
      const gum = packs * perPack + extra;
      const candy = gum - U.randInt(rng, 4, 14);
      const diff = gum - candy;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [
          { name: '민아', side: 'left', color: 'amber', lines: [`나는 사탕을 ${candy}개`, '가지고 있어.'] },
          { name: '현수', side: 'right', color: 'sky', lines: [`나는 껌을 ${perPack}개씩 ${packs}통과`, `${extra}개 더 가지고 있어.`] }
        ]
      });
      const mc = U.makeMc(rng, `${diff}개`, [`${diff + 2}개`, `${diff + 4}개`, `${Math.max(1, diff - 2)}개`, `${diff + 6}개`]);
      return {
        type: 'mc',
        question: '껌은 사탕보다 몇 개 더 많은가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `껌의 수는 ${perPack} × ${packs} + ${extra} = ${gum}(개)이므로 사탕보다 ${gum} - ${candy} = ${diff}(개) 더 많습니다.`,
        svg
      };
    }),

    // 12. 5-1__5-1_수학_1단원_기본1__Q12
    def('5-1__5-1_수학_1단원_기본1__Q12', '기본1', '하', '이해', (rng) => {
      const a = U.randInt(rng, 25, 65);
      const b = U.randInt(rng, 3, 12);
      const d = U.randInt(rng, 2, 7);
      const q = U.randInt(rng, 3, 8);
      const c = d * q;
      const mc = U.makeMc(rng, '나눗셈 → 덧셈 → 뺄셈', [
        '덧셈 → 뺄셈 → 나눗셈',
        '덧셈 → 나눗셈 → 뺄셈',
        '뺄셈 → 나눗셈 → 덧셈',
        '나눗셈 → 뺄셈 → 덧셈'
      ]);
      return {
        type: 'mc',
        question: `다음 식의 계산 순서를 바르게 나타낸 것은 어느 것인가요?\n${a} + ${b} - ${c} ÷ ${d}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `덧셈, 뺄셈, 나눗셈이 섞여 있는 식에서는 나눗셈(${c} ÷ ${d})을 가장 먼저 계산하고, 덧셈과 뺄셈을 앞에서부터 차례대로 계산합니다.`
      };
    }),

    // 13. 5-1__5-1_수학_1단원_기본1__Q13
    def('5-1__5-1_수학_1단원_기본1__Q13', '기본1', '중', '계산', (rng) => {
      const d = U.randInt(rng, 4, 9);
      const b = U.randInt(rng, 3, 9);
      const a = b + d;
      const q = U.randInt(rng, 4, 12);
      const n = d * q;
      const c = U.randInt(rng, 6, 25);
      const ans = q + c;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${n} ÷ (${a} - ${b}) + ${c}`,
        answer: String(ans),
        solution: `괄호 안을 먼저 계산하면 ${a} - ${b} = ${d}, ${n} ÷ ${d} = ${q}, ${q} + ${c} = ${ans}입니다.`
      };
    }),

    // 14. 5-1__5-1_수학_1단원_기본1__Q14
    def('5-1__5-1_수학_1단원_기본1__Q14', '기본1', '상', '문제해결', (rng) => {
      const d = U.randInt(rng, 4, 9);
      const q = U.randInt(rng, 6, 12);
      const p1 = U.randInt(rng, 10, d * q - 10);
      const p2 = d * q - p1;
      const a = U.randInt(rng, 8, 20);
      const c = U.randInt(rng, 3, a + q - 4);
      const val = a + q - c;
      const ans = val + 1;
      return {
        type: 'short',
        question: `□ 안에 들어갈 수 있는 가장 작은 자연수는 얼마인가요?\n${a} + (${p1} + ${p2}) ÷ ${d} - ${c} < □`,
        answer: String(ans),
        solution: `좌변을 계산하면 ${a} + ${p1 + p2} ÷ ${d} - ${c} = ${a} + ${q} - ${c} = ${val}입니다. ${val} < □이므로 가장 작은 자연수는 ${ans}입니다.`
      };
    }),

    // 15. 5-1__5-1_수학_1단원_기본1__Q15
    def('5-1__5-1_수학_1단원_기본1__Q15', '기본1', '중', '문제해결', (rng) => {
      const sw = U.randInt(rng, 55, 95);
      const pw = U.randInt(rng, 50, 85);
      const cw = U.randInt(rng, 60, sw + pw - 20);
      const ans = sw + pw - cw;
      const mc = U.makeMc(rng, `${ans} g`, [`${ans - 2} g`, `${ans - 1} g`, `${ans + 1} g`, `${ans + 2} g`]);
      return {
        type: 'mc',
        question: `무게가 같은 고구마 2개의 무게는 ${sw * 2} g, 감자 1개의 무게는 ${pw} g, 무게가 같은 당근 3개의 무게는 ${cw * 3} g입니다. 고구마 한 개와 감자 한 개의 무게의 합은 당근 한 개의 무게보다 몇 g 더 무거운가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${sw * 2} ÷ 2 + ${pw} - ${cw * 3} ÷ 3 = ${sw} + ${pw} - ${cw} = ${ans}(g)입니다.`
      };
    }),

    // 16. 5-1__5-1_수학_1단원_기본1__Q16
    def('5-1__5-1_수학_1단원_기본1__Q16', '기본1', '하', '이해', (rng) => {
      const d = U.randInt(rng, 3, 7);
      const q = U.randInt(rng, 6, 15);
      const a = d * q;
      const b = U.randInt(rng, 12, 22);
      const c = U.randInt(rng, 3, 9);
      const m = U.randInt(rng, 4, 9);
      const mc = U.makeMc(rng, `${b} - ${c}`, [`${a} ÷ ${d}`, `${d} + ${b}`, `${c} × ${m}`, `${a} + ${m}`]);
      return {
        type: 'mc',
        question: `다음 식에서 가장 먼저 계산해야 하는 부분은 어느 것인가요?\n${a} ÷ ${d} + (${b} - ${c}) × ${m}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `괄호가 있는 혼합 계산에서는 괄호 안의 (${b} - ${c})를 가장 먼저 계산합니다.`
      };
    }),

    // 17. 5-1__5-1_수학_1단원_기본1__Q17
    def('5-1__5-1_수학_1단원_기본1__Q17', '기본1', '중', '계산', (rng) => {
      const a = U.randInt(rng, 3, 8);
      const b = U.randInt(rng, 3, 8);
      const c = U.randInt(rng, 4, 8);
      const start = (a + b) * c + U.randInt(rng, 10, 40);
      const ans = start - (a + b) * c;
      const mc = U.makeMc(rng, String(ans), [String(ans + 5), String(ans + 9), String(Math.max(1, ans - 4)), String(start - a + b * c)]);
      return {
        type: 'mc',
        question: `다음 식의 계산 결과는 얼마인가요?\n${start} - (${a} + ${b}) × ${c}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${start} - ${a + b} × ${c} = ${start} - ${(a + b) * c} = ${ans}입니다.`
      };
    }),

    // 18. 5-1__5-1_수학_1단원_기본1__Q18
    def('5-1__5-1_수학_1단원_기본1__Q18', '기본1', '상', '문제해결', (rng) => {
      const v1 = U.randInt(rng, 10, 22);
      const v2 = v1 + U.randInt(rng, 4, 12);
      const v3 = v2 + U.randInt(rng, 4, 12);
      const rows = U.shuffle(rng, [
        { expr: `5 × (${(v1 + 8)} ÷ 5 × 1) - 8`.replace(`(${(v1 + 8)} ÷ 5 × 1)`, `(${3 * (v1 + 8)} ÷ 3)`), val: 5 * (v1 + 8) - 8 },
        { expr: `${v2 + 12} + (15 - 9) × 2 - 24`, val: v2 },
        { expr: `${v3 - 5} + 10 × 3 ÷ 6`, val: v3 }
      ]);
      // Clean distinct expressions with known values
      const k1 = U.randInt(rng, 4, 8);
      const r1 = 5 * k1 - 7;
      const k2 = U.randInt(rng, 6, 12);
      const r2 = 18 + k2 * 2 - 11;
      const k3 = U.randInt(rng, 20, 38);
      const r3 = k3 + 12 * 3 / 6; // wait, JS uses /
      const cands = [
        { expr: `5 × (${k1 * 4} ÷ 4) - 7`, val: r1 },
        { expr: `18 + (${k2 + 5} - 5) × 2 - 11`, val: r2 },
        { expr: `${k3} + 12 × 3 ÷ 6`, val: k3 + 6 }
      ];
      // Ensure unique max
      if (cands[2].val === cands[0].val || cands[2].val === cands[1].val) cands[2].val += 10;
      const e3 = `${cands[2].val - 6} + 12 × 3 ÷ 6`;
      cands[2].expr = e3;
      const ord = U.shuffle(rng, cands);
      const labels = ['㉠', '㉡', '㉢'];
      let maxIdx = 0;
      for (let i = 1; i < 3; i++) if (ord[i].val > ord[maxIdx].val) maxIdx = i;
      return {
        type: 'short',
        question: `계산 결과가 가장 큰 식의 기호를 쓰세요.\n㉠ ${ord[0].expr}\n㉡ ${ord[1].expr}\n㉢ ${ord[2].expr}`,
        answer: labels[maxIdx],
        solution: `㉠ = ${ord[0].val}, ㉡ = ${ord[1].val}, ㉢ = ${ord[2].val}이므로 가장 큰 식은 ${labels[maxIdx]}입니다.`
      };
    }),

    // 19. 5-1__5-1_수학_1단원_기본1__Q19
    def('5-1__5-1_수학_1단원_기본1__Q19', '기본1', '상', '추론', (rng) => {
      const a = U.randInt(rng, 6, 14);
      const b = U.randInt(rng, 8, 16);
      const c = U.randInt(rng, 2, 5) * 2;
      const d = 2;
      const e = U.randInt(rng, 2, 7);
      const maxVal = (a + b) * c / d - e;
      const vNo = a + b * c / d - e;
      const vSub = a + b * (c / d - 1);
      const mc = U.makeMc(rng, String(maxVal), [String(vNo), String(maxVal - a), String(maxVal + e), String(Math.max(1, vSub))]);
      return {
        type: 'mc',
        question: `다음 식에 괄호 ( )를 한 번 사용하여 계산 결과가 가장 크게 되도록 만들었을 때, 그 계산 결과는 얼마인가요?\n${a} + ${b} × ${c} ÷ ${d} - ${e}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${a} + ${b}) × ${c} ÷ ${d} - ${e} = ${a + b} × ${c} ÷ ${d} - ${e} = ${(a + b) * c / d} - ${e} = ${maxVal}일 때 가장 큽니다.`
      };
    }),

    // 20. 5-1__5-1_수학_1단원_기본1__Q20
    def('5-1__5-1_수학_1단원_기본1__Q20', '기본1', '중', '문제해결', (rng) => {
      const name = U.pick(rng, NAMES);
      const friends = U.randInt(rng, 2, 5);
      const each = U.randInt(rng, 4, 8);
      const ans = U.randInt(rng, 4, 12);
      const total = friends * each + ans * 2;
      const mc = U.makeMc(rng, `${ans}개`, [`${ans - 2}개`, `${ans - 1}개`, `${ans + 1}개`, `${ans + 2}개`]);
      return {
        type: 'mc',
        question: `${U.josa(name, '은/는')} 초콜릿 ${total}개를 가지고 있었습니다. 친구 ${friends}명에게 ${each}개씩 나누어 주고, 나머지는 동생과 똑같이 나누어 먹었다면 ${U.josa(name, '이/가')} 먹은 초콜릿은 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${total} - ${friends} × ${each}) ÷ 2 = (${total} - ${friends * each}) ÷ 2 = ${ans * 2} ÷ 2 = ${ans}(개)입니다.`
      };
    }),

    // 21. 5-1__5-1_수학_1단원_기본2__Q01
    def('5-1__5-1_수학_1단원_기본2__Q01', '기본2', '하', '이해', (rng) => {
      const a = U.randInt(rng, 30, 75);
      const b = U.randInt(rng, 6, 18);
      const c = U.randInt(rng, 4, 15);
      const mc = U.makeMc(rng, `${a} - ${b}를 먼저 계산한 뒤 ${c}를 더한다`, [
        `${b} + ${c}를 먼저 계산한 뒤 ${a}에서 뺀다`,
        `${a} + ${c}를 먼저 계산한 뒤 ${b}를 더한다`,
        `${b} - ${c}를 먼저 계산한 뒤 ${a}에 더한다`,
        `어느 쪽을 먼저 계산해도 항상 같다`
      ]);
      return {
        type: 'mc',
        question: `식 ${a} - ${b} + ${c}의 계산 순서로 알맞은 설명은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `괄호가 없는 덧셈과 뺄셈의 혼합 계산은 앞에서부터 차례대로 계산하므로 ${a} - ${b}를 먼저 계산합니다.`
      };
    }),

    // 22. 5-1__5-1_수학_1단원_기본2__Q02
    def('5-1__5-1_수학_1단원_기본2__Q02', '기본2', '하', '계산', (rng) => {
      const a1 = U.randInt(rng, 25, 45), b1 = U.randInt(rng, 5, 10), c1 = U.randInt(rng, 4, 9);
      const a2 = U.randInt(rng, 10, 25), b2 = U.randInt(rng, 12, 22), c2 = U.randInt(rng, 4, 10);
      const a3 = U.randInt(rng, 22, 40), b3 = U.randInt(rng, 4, 9), c3 = U.randInt(rng, 3, 8);
      const list = U.shuffle(rng, [
        { expr: `${a1} - (${b1} + ${c1})`, ok: false },
        { expr: `${a2} + (${b2} - ${c2})`, ok: true },
        { expr: `${a3} - (${b3} - ${c3})`, ok: false }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[list.findIndex(x => x.ok)];
      return {
        type: 'short',
        question: `괄호가 없어도 계산 결과가 같은 식을 찾아 기호를 쓰세요.\n㉠ ${list[0].expr}\n㉡ ${list[1].expr}\n㉢ ${list[2].expr}`,
        answer: ans,
        solution: `덧셈 기호 뒤의 괄호 ${a2} + (${b2} - ${c2})는 괄호를 없애도 앞에서부터 계산한 결과(${a2 + b2 - c2})와 같으므로 정답은 ${ans}입니다.`
      };
    }),

    // 23. 5-1__5-1_수학_1단원_기본2__Q03 (IMG_0364 UNIQUE/B: OVERLAP_TAPE)
    def('5-1__5-1_수학_1단원_기본2__Q03', '기본2', '중', '추론', (rng) => {
      const leftLen = U.randInt(rng, 14, 28);
      const rightLen = U.randInt(rng, 16, 32);
      const overlap = U.randInt(rng, 4, Math.min(leftLen, rightLen) - 5);
      const ans = leftLen + rightLen - overlap;
      const svg = PT.renderTemplate('TPL_G5_B4_06_OVERLAP_TAPE', {
        leftLen, rightLen, overlap, unit: 'cm', leftLabel: '㉠', rightLabel: '㉡'
      });
      const mc = U.makeMc(rng, `${ans} cm`, [`${ans - 2} cm`, `${ans - 1} cm`, `${ans + 1} cm`, `${ans + 2} cm`]);
      return {
        type: 'mc',
        question: '두 색테이프를 그림과 같이 겹쳐서 이었습니다. ㉠부터 ㉡까지의 길이는 몇 cm인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `전체 길이는 ${leftLen} + ${rightLen} - ${overlap} = ${ans}(cm)입니다.`,
        svg
      };
    }),

    // 24. 5-1__5-1_수학_1단원_기본2__Q04
    def('5-1__5-1_수학_1단원_기본2__Q04', '기본2', '하', '계산', (rng) => {
      const b = U.randInt(rng, 4, 9);
      const q = U.randInt(rng, 4, 11);
      const c = U.randInt(rng, 3, 9);
      const ans = q * c;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${b * q} ÷ ${b} × ${c}`,
        answer: String(ans),
        solution: `앞에서부터 계산하면 ${b * q} ÷ ${b} = ${q}, ${q} × ${c} = ${ans}입니다.`
      };
    }),

    // 25. 5-1__5-1_수학_1단원_기본2__Q05
    def('5-1__5-1_수학_1단원_기본2__Q05', '기본2', '중', '계산', (rng) => {
      const a = U.randInt(rng, 2, 5);
      const b = U.randInt(rng, 4, 9);
      const q = U.randInt(rng, 3, 9);
      const total = a * b * q;
      const mc = U.makeMc(rng, String(q), [String(q + 2), String(q + 4), String(Math.max(1, q - 1)), String(q * a)]);
      return {
        type: 'mc',
        question: `다음 식의 계산 결과는 얼마인가요?\n${total} ÷ (${a} × ${b})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `괄호 안을 먼저 계산하면 ${a} × ${b} = ${a * b}이고, ${total} ÷ ${a * b} = ${q}입니다.`
      };
    }),

    // 26. 5-1__5-1_수학_1단원_기본2__Q06
    def('5-1__5-1_수학_1단원_기본2__Q06', '기본2', '중', '이해', (rng) => {
      const a = U.randInt(rng, 3, 8);
      const b = U.randInt(rng, 2, 6);
      const q = U.randInt(rng, 2, 6);
      const p = a * b;
      const n = p * q;
      const correct = `${n} ÷ (${a} × ${b}) = ${q}`;
      const mc = U.makeMc(rng, correct, [
        `${n} ÷ ${a} × ${b} = ${q}`,
        `(${n} ÷ ${a}) × ${b} = ${q}`,
        `${a} × ${b} ÷ ${n} = ${q}`,
        `${n} × (${a} ÷ ${b}) = ${q}`
      ]);
      return {
        type: 'mc',
        question: `두 식을 하나의 식으로 바르게 합쳐 나타낸 것은 어느 것인가요?\n${a} × ${b} = ${p},  ${n} ÷ ${p} = ${q}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a} × ${b}를 먼저 계산해야 하므로 괄호로 묶어 ${correct}로 나타냅니다.`
      };
    }),

    // 27. 5-1__5-1_수학_1단원_기본2__Q07
    def('5-1__5-1_수학_1단원_기본2__Q07', '기본2', '상', '문제해결', (rng) => {
      const perRow = U.randInt(rng, 5, 9);
      const rows = U.randInt(rng, 6, 10);
      const total = perRow * rows;
      // Find a divisor of total between 4 and 15 different from perRow
      const divs = [];
      for (let d = 4; d <= 15; d++) if (total % d === 0 && d !== perRow && total / d >= 2) divs.push(d);
      const groupSize = divs.length ? U.pick(rng, divs) : perRow;
      const ans = total / groupSize;
      return {
        type: 'short',
        question: `${perRow}명씩 ${rows}줄로 학생들이 줄을 서 있습니다. ${groupSize}명씩 모둠을 만들어 단체 줄넘기를 한다면 모두 몇 모둠이 되나요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `전체 학생 수는 ${perRow} × ${rows} = ${total}(명)이므로 모둠 수는 ${total} ÷ ${groupSize} = ${ans}(모둠)입니다.`
      };
    }),

    // 28. 5-1__5-1_수학_1단원_기본2__Q08
    def('5-1__5-1_수학_1단원_기본2__Q08', '기본2', '중', '계산', (rng) => {
      const a = U.randInt(rng, 6, 15), b = U.randInt(rng, 3, 6), c = U.randInt(rng, 5, 12), d = U.randInt(rng, 3, 9);
      const correct = `${a} × ${b} - ${c} + ${d}`;
      const mc = U.makeMc(rng, correct, [
        `${a + 10} - ${c} + ${b} × ${d}`,
        `${a} × ${b} - (${c} + ${d})`,
        `${c} + ${a} × ${b} - ${d}`,
        `${a + 15} - (${c} - ${d}) × ${b}`
      ]);
      return {
        type: 'mc',
        question: '다음 중 앞에서부터 차례대로 계산해야 하는 식은 어느 것인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `곱셈이 가장 앞에 있고 뒤에 괄호가 없는 ${correct}만 앞에서부터 차례대로 계산합니다.`
      };
    }),

    // 29. 5-1__5-1_수학_1단원_기본2__Q09
    def('5-1__5-1_수학_1단원_기본2__Q09', '기본2', '중', '계산', (rng) => {
      const b = U.randInt(rng, 2, 5), c = U.randInt(rng, 4, 7), d = U.randInt(rng, 3, 9);
      const a = b * c + U.randInt(rng, 3, 18);
      const v1 = a - b * c + d;
      const e = U.randInt(rng, 2, 4), f = U.randInt(rng, 3, 6), g = U.randInt(rng, 3, 6);
      const h = U.randInt(rng, 5, e * (f + g) - 1);
      const v2 = e * (f + g) - h;
      const ans = v1 < v2 ? '㉠' : (v2 < v1 ? '㉡' : '같다');
      if (v1 === v2) {
        return {
          type: 'short',
          question: `계산 결과가 더 작은 식의 기호를 쓰세요.\n㉠ ${a + 3} - ${b} × ${c} + ${d}\n㉡ ${e} × (${f} + ${g}) - ${h}`,
          answer: '㉡',
          solution: `㉠ = ${v1 + 3}, ㉡ = ${v2}이므로 더 작은 식은 ㉡입니다.`
        };
      }
      return {
        type: 'short',
        question: `계산 결과가 더 작은 식의 기호를 쓰세요.\n㉠ ${a} - ${b} × ${c} + ${d}\n㉡ ${e} × (${f} + ${g}) - ${h}`,
        answer: ans,
        solution: `㉠ = ${a} - ${b * c} + ${d} = ${v1}, ㉡ = ${e} × ${f + g} - ${h} = ${v2}이므로 더 작은 식은 ${ans}입니다.`
      };
    }),

    // 30. 5-1__5-1_수학_1단원_기본2__Q10
    def('5-1__5-1_수학_1단원_기본2__Q10', '기본2', '중', '문제해결', (rng) => {
      const a = U.randInt(rng, 10, 25);
      const b = U.randInt(rng, 30, 50);
      const c = U.randInt(rng, 10, 24);
      const m = U.randInt(rng, 2, 5);
      const val = a + (b - c) * m;
      const ans = val - 1;
      return {
        type: 'short',
        question: `□ 안에 들어갈 수 있는 가장 큰 자연수는 얼마인가요?\n${a} + (${b} - ${c}) × ${m} > □`,
        answer: String(ans),
        solution: `좌변을 계산하면 ${a} + ${b - c} × ${m} = ${a} + ${(b - c) * m} = ${val}입니다. ${val} > □이므로 가장 큰 자연수는 ${ans}입니다.`
      };
    }),

    // 31. 5-1__5-1_수학_1단원_기본2__Q11
    def('5-1__5-1_수학_1단원_기본2__Q11', '기본2', '중', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const friends = U.randInt(rng, 3, 6);
      const each = U.randInt(rng, 2, 5);
      const sib = U.randInt(rng, 3, 8);
      const ans = U.randInt(rng, 2, 9);
      const total = friends * each + sib + ans;
      const mc = U.makeMc(rng, `${ans}자루`, [`${ans + 1}자루`, `${ans + 2}자루`, `${ans + 3}자루`, `${ans + 4}자루`]);
      return {
        type: 'mc',
        question: `${U.josa(name, '은/는')} 연필을 ${total}자루 가지고 있었습니다. 친구 ${friends}명에게 ${each}자루씩 나누어 주고 ${sib}자루는 동생에게 주었다면 지금 ${U.josa(name, '이/가')} 가지고 있는 연필은 몇 자루인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${total} - ${friends} × ${each} - ${sib} = ${total} - ${friends * each} - ${sib} = ${ans}(자루)입니다.`
      };
    }),

    // 32. 5-1__5-1_수학_1단원_기본2__Q12
    def('5-1__5-1_수학_1단원_기본2__Q12', '기본2', '하', '이해', (rng) => {
      const b = U.randInt(rng, 4, 9);
      const c = U.randInt(rng, 4, 9);
      const s = b + c;
      const q = U.randInt(rng, 2, 6);
      const n = s * q;
      const start = q + U.randInt(rng, 20, 60);
      const ans = start - q;
      return {
        type: 'short',
        question: `계산 순서에 맞게 다음 식을 계산하세요.\n${start} - ${n} ÷ (${b} + ${c})`,
        answer: String(ans),
        solution: `${start} - ${n} ÷ ${s} = ${start} - ${q} = ${ans}입니다.`
      };
    }),

    // 33. 5-1__5-1_수학_1단원_기본2__Q13
    def('5-1__5-1_수학_1단원_기본2__Q13', '기본2', '중', '계산', (rng) => {
      const d = U.randInt(rng, 4, 9);
      const q1 = U.randInt(rng, 6, 12);
      const q2 = U.randInt(rng, 2, q1 - 2);
      const a = d * q1;
      const b = d * q2;
      const c = U.randInt(rng, 5, 18);
      const v1 = (a - b) / d + c;
      const v2 = a - b / d + c;
      const diff = v2 - v1;
      return {
        type: 'short',
        question: `두 식의 계산 결과의 차는 얼마인가요?\n(1) (${a} - ${b}) ÷ ${d} + ${c}\n(2) ${a} - ${b} ÷ ${d} + ${c}`,
        answer: String(diff),
        solution: `(1) ${a - b} ÷ ${d} + ${c} = ${v1}\n(2) ${a} - ${q2} + ${c} = ${v2}\n두 결과의 차는 ${v2} - ${v1} = ${diff}입니다.`
      };
    }),

    // 34. 5-1__5-1_수학_1단원_기본2__Q14
    def('5-1__5-1_수학_1단원_기본2__Q14', '기본2', '상', '추론', (rng) => {
      const star = U.randInt(rng, 2, 9);
      const add = U.randInt(rng, 4, 10);
      const denom = star + add;
      const q = U.randInt(rng, 4, 9);
      const num = denom * q;
      const start = q + U.randInt(rng, 50, 95);
      const rhs = start - q;
      const mc = U.makeMc(rng, String(star), [String(star + 1), String(star + 2), String(Math.max(1, star - 1)), String(star + 3)]);
      return {
        type: 'mc',
        question: `다음 식에서 ★에 알맞은 수는 얼마인가요?\n${start} - ${num} ÷ (★ + ${add}) = ${rhs}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${num} ÷ (★ + ${add}) = ${start} - ${rhs} = ${q}이므로 ★ + ${add} = ${num} ÷ ${q} = ${denom}, 따라서 ★ = ${denom} - ${add} = ${star}입니다.`
      };
    }),

    // 35. 5-1__5-1_수학_1단원_기본2__Q15 (IMG_0365 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_1단원_기본2__Q15', '기본2', '상', '문제해결', (rng) => {
      const snackN = U.randInt(rng, 3, 6);
      const snackP = U.randInt(rng, 9, 16) * 100;
      const iceN = U.randInt(rng, 3, 6);
      const iceP = U.randInt(rng, 5, Math.floor(snackP / 100) - 2) * 100;
      const diff = snackP - iceP;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [
          { name: '가게 A', side: 'left', color: 'amber', lines: [`과자 ${snackN}봉지에`, `${snackN * snackP}원이에요.`] },
          { name: '가게 B', side: 'right', color: 'sky', lines: [`아이스크림 ${iceN}개에`, `${iceN * iceP}원이에요.`] }
        ]
      });
      return {
        type: 'short',
        question: '과자 한 봉지는 아이스크림 한 개보다 몇 원 더 비싼가요? (숫자만 쓰세요.)',
        answer: String(diff),
        solution: `과자 한 봉지 가격은 ${snackN * snackP} ÷ ${snackN} = ${snackP}(원), 아이스크림 한 개 가격은 ${iceN * iceP} ÷ ${iceN} = ${iceP}(원)이므로 차는 ${snackP} - ${iceP} = ${diff}(원)입니다.`,
        svg
      };
    }),

    // 36. 5-1__5-1_수학_1단원_기본2__Q16
    def('5-1__5-1_수학_1단원_기본2__Q16', '기본2', '하', '이해', (rng) => {
      const a = U.randInt(rng, 50, 95);
      const d = U.randInt(rng, 3, 6);
      const b = d * U.randInt(rng, 3, 7);
      const p = U.randInt(rng, 2, 7);
      const q = U.randInt(rng, 3, 9);
      const m = U.randInt(rng, 2, 6);
      const mc = U.makeMc(rng, `${p} + ${q}`, [`${a} + ${b}`, `${b} ÷ ${d}`, `${d} - ${p}`, `${q} × ${m}`]);
      return {
        type: 'mc',
        question: `다음 식에서 가장 먼저 계산해야 하는 부분을 찾아보세요.\n${a} + ${b} ÷ ${d} - (${p} + ${q}) × ${m}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `괄호 안의 (${p} + ${q})를 가장 먼저 계산합니다.`
      };
    }),

    // 37. 5-1__5-1_수학_1단원_기본2__Q17
    def('5-1__5-1_수학_1단원_기본2__Q17', '기본2', '하', '계산', (rng) => {
      const d = U.randInt(rng, 4, 9);
      const q = U.randInt(rng, 4, 9);
      const a = U.randInt(rng, 6, 14);
      const b = U.randInt(rng, 5, 12);
      const ans = q + a * b;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${d * q} ÷ ${d} + ${a} × ${b}`,
        answer: String(ans),
        solution: `${d * q} ÷ ${d} = ${q}, ${a} × ${b} = ${a * b}이므로 ${q} + ${a * b} = ${ans}입니다.`
      };
    }),

    // 38. 5-1__5-1_수학_1단원_기본2__Q18
    def('5-1__5-1_수학_1단원_기본2__Q18', '기본2', '중', '추론', (rng) => {
      const d = U.randInt(rng, 4, 9);
      const a = d;
      const b = d * U.randInt(rng, 2, 4);
      const m = U.randInt(rng, 2, 5);
      const sub = U.randInt(rng, 4, 10);
      const v1 = ((a + b) * m) / d - sub;
      const v2 = a + (b * m) / d - sub;
      const ans = v1 + v2;
      const mc = U.makeMc(rng, String(ans), [String(ans - 2), String(ans - 1), String(ans + 1), String(ans + 3)]);
      return {
        type: 'mc',
        question: `㉠ + ㉡은 얼마인가요?\n㉠ (${a} + ${b}) × ${m} ÷ ${d} - ${sub}\n㉡ ${a} + ${b} × ${m} ÷ ${d} - ${sub}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠ = ${a + b} × ${m} ÷ ${d} - ${sub} = ${v1}\n㉡ = ${a} + ${(b * m) / d} - ${sub} = ${v2}\n따라서 ㉠ + ㉡ = ${v1} + ${v2} = ${ans}입니다.`
      };
    }),

    // 39. 5-1__5-1_수학_1단원_기본2__Q19
    def('5-1__5-1_수학_1단원_기본2__Q19', '기본2', '중', '계산', (rng) => {
      const m = U.randInt(rng, 3, 8);
      const p = U.randInt(rng, 5, 12);
      const q = U.randInt(rng, 6, 14);
      const d = U.randInt(rng, 3, 7);
      const k = U.randInt(rng, 3, 9);
      const ans = m * (p + q) - k;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${m} × (${p} + ${q}) - ${d * k} ÷ ${d}`,
        answer: String(ans),
        solution: `${m} × ${p + q} - ${k} = ${m * (p + q)} - ${k} = ${ans}입니다.`
      };
    }),

    // 40. 5-1__5-1_수학_1단원_기본2__Q20 (IMG_0366, 0367, 0005: NUM_CARDS)
    def('5-1__5-1_수학_1단원_기본2__Q20', '기본2', '상', '문제해결', (rng) => {
      const m = U.randInt(rng, 7, 14);
      const c1 = U.randInt(rng, 2, 4);
      const c2 = c1 + U.randInt(rng, 1, 3);
      const c3 = c2 + U.randInt(rng, 2, 4);
      const cards = U.shuffle(rng, [c1, c2, c3]);
      // Minimum of m * (a + b) - c occurs when a, b are smallest two and c is largest
      const ans = m * (c1 + c2) - c3;
      const svg = PT.combineSideBySide(
        cards.map((v) => PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: String(v) })),
        10
      );
      return {
        type: 'short',
        question: `그림의 3장의 숫자 카드를 한 번씩 사용하여 계산 결과가 가장 작은 식을 만들려고 합니다. 그 계산 결과는 얼마인가요?\n${m} × (□ + □) - □`,
        answer: String(ans),
        solution: `곱해지는 (□ + □)는 작게, 빼는 수는 크게 놓아야 하므로 ${m} × (${c1} + ${c2}) - ${c3} = ${m * (c1 + c2)} - ${c3} = ${ans}입니다.`,
        svg
      };
    }),

    // 41. 5-1__5-1_수학_1단원_기본3__Q01
    def('5-1__5-1_수학_1단원_기본3__Q01', '기본3', '하', '계산', (rng) => {
      const a = U.randInt(rng, 14, 32);
      const b = U.randInt(rng, 12, 28);
      const c = U.randInt(rng, 4, 12);
      const d = U.randInt(rng, 5, a + b - c - 2);
      const ans = a + b - (c + d);
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${a} + ${b} - (${c} + ${d})`,
        answer: String(ans),
        solution: `괄호 안을 먼저 계산하면 ${c} + ${d} = ${c + d}이고, ${a} + ${b} - ${c + d} = ${a + b} - ${c + d} = ${ans}입니다.`
      };
    }),

    // 42. 5-1__5-1_수학_1단원_기본3__Q02
    def('5-1__5-1_수학_1단원_기본3__Q02', '기본3', '하', '계산', (rng) => {
      const a = U.randInt(rng, 20, 40), b = U.randInt(rng, 10, 20), c = U.randInt(rng, 6, 15);
      const lhs = a + b - c;
      const d = U.randInt(rng, 40, 65), e = U.randInt(rng, 6, 14), f = U.randInt(rng, 4, 12);
      const rhs = d - (e + f);
      const ans = lhs > rhs ? '>' : (lhs < rhs ? '<' : '=');
      return {
        type: 'short',
        question: `두 식의 계산 결과를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${a} + ${b} - ${c}  ○  ${d} - (${e} + ${f})`,
        answer: ans,
        solution: `좌변은 ${lhs}, 우변은 ${rhs}이므로 알맞은 기호는 ${ans}입니다.`
      };
    }),

    // 43. 5-1__5-1_수학_1단원_기본3__Q03 (IMG_0368 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_1단원_기본3__Q03', '기본3', '중', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const a = U.randInt(rng, 25, 55);
      const b = U.randInt(rng, 8, 20);
      const c = U.randInt(rng, 5, 16);
      const ans = a - b + c;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [{
          name,
          side: 'left',
          color: 'rose',
          lines: [`내가 좋아하는 수는 ${a}에서`, `${U.josa(b, '을/를')} 뺀 수에 ${U.josa(c, '을/를')} 더한 수야.`]
        }]
      });
      const mc = U.makeMc(rng, String(ans), [String(ans - 4), String(ans + 4), String(ans + 7), String(Math.max(1, a - (b + c)))]);
      return {
        type: 'mc',
        question: `${U.josa(name, '이/가')} 좋아하는 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a} - ${b} + ${c} = ${a - b} + ${c} = ${ans}입니다.`,
        svg
      };
    }),

    // 44. 5-1__5-1_수학_1단원_기본3__Q04
    def('5-1__5-1_수학_1단원_기본3__Q04', '기본3', '하', '이해', (rng) => {
      const b = U.randInt(rng, 2, 5);
      const c = U.randInt(rng, 2, 5);
      const q = U.randInt(rng, 2, 6);
      const a = b * c * q;
      const d = U.randInt(rng, 3, 9);
      const mc = U.makeMc(rng, '㉡ → ㉠ → ㉢', ['㉠ → ㉡ → ㉢', '㉢ → ㉡ → ㉠', '㉡ → ㉢ → ㉠', '㉠ → ㉢ → ㉡']);
      return {
        type: 'mc',
        question: `다음 식의 계산 순서를 기호로 바르게 나타낸 것은 어느 것인가요?\n${a} ÷(㉠) (${b} ×(㉡) ${c}) ×(㉢) ${d}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `괄호 안의 곱셈(㉡)을 가장 먼저 계산한 뒤, 나눗셈(㉠)과 곱셈(㉢)을 앞에서부터 차례대로 계산하므로 ㉡ → ㉠ → ㉢입니다.`
      };
    }),

    // 45. 5-1__5-1_수학_1단원_기본3__Q05
    def('5-1__5-1_수학_1단원_기본3__Q05', '기본3', '중', '계산', (rng) => {
      const a = U.randInt(rng, 4, 8), b = U.randInt(rng, 3, 7);
      const v1 = 20 * a; // (40*a) ÷ 2 = 20*a -> let's make 3 clean values
      const x1 = U.randInt(rng, 5, 10) * 6;
      const r1 = (x1 / 2) * U.randInt(rng, 3, 6);
      const r2 = U.randInt(rng, 25, 55);
      const r3 = U.randInt(rng, 15, 45);
      const m1 = U.randInt(rng, 4, 8);
      const exprs = [
        { k: '㉠', e: `${m1 * 10} ÷ 2 × ${a}`, v: m1 * 5 * a },
        { k: '㉡', e: `${b * 6} + (${a + 7} - 5) × 3`, v: b * 6 + (a + 2) * 3 },
        { k: '㉢', e: `${r2} + 15 × 2 ÷ 5`, v: r2 + 6 }
      ];
      // Ensure distinct values
      if (exprs[0].v === exprs[1].v) exprs[0].v += 10;
      const sorted = exprs.slice().sort((p, q) => q.v - p.v).map(x => x.k).join(', ');
      const perms = ['㉠, ㉡, ㉢', '㉠, ㉢, ㉡', '㉡, ㉠, ㉢', '㉡, ㉢, ㉠', '㉢, ㉠, ㉡', '㉢, ㉡, ㉠'];
      const mc = U.makeMc(rng, sorted, perms.filter(p => p !== sorted));
      return {
        type: 'mc',
        question: `계산 결과가 가장 큰 식부터 차례대로 기호를 바르게 쓴 것은 어느 것인가요?\n㉠ ${exprs[0].e}\n㉡ ${exprs[1].e}\n㉢ ${exprs[2].e}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠ = ${exprs[0].v}, ㉡ = ${exprs[1].v}, ㉢ = ${exprs[2].v}이므로 큰 것부터 차례대로 쓰면 ${sorted}입니다.`
      };
    }),

    // 46. 5-1__5-1_수학_1단원_기본3__Q06 (IMG_0369 UNIQUE/A: OBJECT_ICONS flavorCups)
    def('5-1__5-1_수학_1단원_기본3__Q06', '기본3', '중', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const b1 = U.randInt(rng, 2, 5);
      const b2 = U.randInt(rng, 2, 4);
      const denom = b1 * b2;
      const ansVal = U.randInt(rng, 3, 9);
      const a1 = b1 * U.randInt(rng, 2, 4);
      const a2 = (denom * ansVal) / a1;
      // Clean integer construction: (k * m) ÷ (p * q) = ansVal
      const p = U.randInt(rng, 2, 5);
      const q = U.randInt(rng, 2, 4);
      const v = U.randInt(rng, 3, 8);
      const f1 = p * v;
      const f2 = q;
      const flavors = [
        { label: '딸기맛', color: '#fda4af' },
        { label: '초콜릿맛', color: '#d6a47a' },
        { label: '바닐라맛', color: '#fef08a' }
      ];
      const idx = U.randInt(rng, 0, 2);
      const vals = [v, v + 4, v + 8];
      const assigned = flavors.map((fl, i) => ({
        val: i === idx ? v : (i === (idx + 1) % 3 ? v + 4 : v + 8),
        label: fl.label,
        color: fl.color
      }));
      const svg = PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', {
        mode: 'flavorCups',
        items: assigned
      });
      return {
        type: 'short',
        question: `${U.josa(name, '은/는')} 다음 식의 계산 결과가 쓰여 있는 아이스크림을 먹으려고 합니다. ${U.josa(name, '이/가')} 먹을 아이스크림은 어떤 맛인가요?\n(${f1} × ${f2}) ÷ (${p} × ${q})`,
        answer: flavors[idx].label,
        solution: `(${f1} × ${f2}) ÷ (${p} × ${q}) = ${f1 * f2} ÷ ${p * q} = ${v}이므로 ${flavors[idx].label}입니다.`,
        svg
      };
    }),

    // 47. 5-1__5-1_수학_1단원_기본3__Q07
    def('5-1__5-1_수학_1단원_기본3__Q07', '기본3', '중', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const days = U.pick(rng, [2, 3, 4, 6]);
      const weeks = days === 2 ? U.pick(rng, [4, 6, 8]) : (days === 3 ? U.pick(rng, [3, 6, 9]) : (days === 4 ? U.pick(rng, [4, 8]) : 6));
      const ans = (7 * weeks) / days;
      const mc = U.makeMc(rng, `${ans}일`, [`${ans - 3}일`, `${ans - 2}일`, `${ans + 2}일`, `${ans + 4}일`]);
      return {
        type: 'mc',
        question: `${U.josa(name, '은/는')} ${days}일에 한 번씩 자전거를 탑니다. ${weeks}주 동안 ${U.josa(name, '이/가')} 자전거를 탄 날은 며칠인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${weeks}주는 7 × ${weeks} = ${7 * weeks}(일)이므로 자전거를 탄 날은 7 × ${weeks} ÷ ${days} = ${ans}(일)입니다.`
      };
    }),

    // 48. 5-1__5-1_수학_1단원_기본3__Q08
    def('5-1__5-1_수학_1단원_기본3__Q08', '기본3', '하', '계산', (rng) => {
      const b = U.randInt(rng, 4, 9);
      const c = U.randInt(rng, 3, 6);
      const a = b * c + U.randInt(rng, 3, 18);
      const d = U.randInt(rng, 8, 24);
      const ans = a - b * c + d;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${a} - ${b} × ${c} + ${d}`,
        answer: String(ans),
        solution: `곱셈을 먼저 계산하면 ${b} × ${c} = ${b * c}이고, ${a} - ${b * c} + ${d} = ${a - b * c} + ${d} = ${ans}입니다.`
      };
    }),

    // 49. 5-1__5-1_수학_1단원_기본3__Q09
    def('5-1__5-1_수학_1단원_기본3__Q09', '기본3', '상', '문제해결', (rng) => {
      const a = U.randInt(rng, 2, 6);
      const b = U.randInt(rng, 3, 7);
      const c = U.randInt(rng, 4, 8);
      const lo = a + b * c;
      const hi = (a + b) * c;
      const ans = hi - lo - 1;
      return {
        type: 'short',
        question: `□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요? (숫자만 쓰세요.)\n${a} + ${b} × ${c} < □ < (${a} + ${b}) × ${c}`,
        answer: String(ans),
        solution: `좌변은 ${lo}, 우변은 ${hi}이므로 ${lo} < □ < ${hi}를 만족하는 자연수는 ${lo + 1}부터 ${hi - 1}까지 모두 ${ans}개입니다.`
      };
    }),

    // 50. 5-1__5-1_수학_1단원_기본3__Q10
    def('5-1__5-1_수학_1단원_기본3__Q10', '기본3', '중', '문제해결', (rng) => {
      const b = U.randInt(rng, 3, 7);
      const c = U.randInt(rng, 2, 5);
      const d = U.randInt(rng, 3, 7);
      const rhs = U.randInt(rng, 2, 12);
      const a = b * (c + d) + rhs;
      const correct = `${a} - ${b} × (${c} + ${d}) = ${rhs}`;
      const mc = U.makeMc(rng, correct, [
        `(${a} - ${b}) × ${c} + ${d} = ${rhs}`,
        `(${a} - ${b} × ${c}) + ${d} = ${rhs}`,
        `${a} - (${b} × ${c}) + ${d} = ${rhs}`,
        `(${a} - ${b}) × (${c} + ${d}) = ${rhs}`
      ]);
      return {
        type: 'mc',
        question: `다음 식이 성립하도록 괄호 ( )를 바르게 묶은 것은 어느 것인가요?\n${a} - ${b} × ${c} + ${d} = ${rhs}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${c} + ${d} = ${c + d}를 먼저 계산하면 ${a} - ${b} × ${c + d} = ${a} - ${b * (c + d)} = ${rhs}가 됩니다.`
      };
    }),

    // 51. 5-1__5-1_수학_1단원_기본3__Q11
    def('5-1__5-1_수학_1단원_기본3__Q11', '기본3', '상', '문제해결', (rng) => {
      const boys = U.randInt(rng, 3, 7);
      const girls = U.randInt(rng, 2, 6);
      const each = U.randInt(rng, 3, 6);
      const rem = U.randInt(rng, 8, 28);
      const total = (boys + girls) * each + rem;
      return {
        type: 'short',
        question: `귤이 ${total}개 있었습니다. 이 귤을 남학생 ${boys}명과 여학생 ${girls}명이 각각 ${each}개씩 먹었다면, 먹고 남은 귤은 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(rem),
        solution: `${total} - (${boys} + ${girls}) × ${each} = ${total} - ${(boys + girls) * each} = ${rem}(개)입니다.`
      };
    }),

    // 52. 5-1__5-1_수학_1단원_기본3__Q12
    def('5-1__5-1_수학_1단원_기본3__Q12', '기본3', '중', '이해', (rng) => {
      const d = U.randInt(rng, 3, 8);
      const q = U.randInt(rng, 3, 9);
      const a = U.randInt(rng, 10, 20);
      const b = U.randInt(rng, 3, 9);
      const correct = `${d * q} ÷ ${d} + ${a} - ${b}`;
      const mc = U.makeMc(rng, correct, [
        `${a + 10} - ${d * q} ÷ ${d}`,
        `${a} + ${d * q} ÷ ${d} + ${b}`,
        `${d * q} ÷ (${b} + ${d}) - 2`,
        `${a + 20} - ${d * q} ÷ ${d} + ${b}`
      ]);
      return {
        type: 'mc',
        question: '다음 중 앞에서부터 차례대로 계산해야 하는 식을 찾아보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `나눗셈이 가장 앞에 있고 괄호가 없는 ${correct}만 앞에서부터 차례대로 계산합니다.`
      };
    }),

    // 53. 5-1__5-1_수학_1단원_기본3__Q13
    def('5-1__5-1_수학_1단원_기본3__Q13', '기본3', '중', '계산', (rng) => {
      const b = U.randInt(rng, 4, 8);
      const c = b / 2 === Math.floor(b / 2) ? b / 2 : 2;
      const d = b % 2 === 0 ? b : b + 1;
      const k1 = U.randInt(rng, 2, 5);
      const k2 = U.randInt(rng, 2, 5);
      const a = d * k1;
      const e = d * k2;
      const sub = d / 2;
      const mode = U.randInt(rng, 0, 2);
      const exprs = [
        { e: `${a} + ${e} ÷ (${d} - ${sub})`, v: a + e / (d - sub) },
        { e: `(${a} + ${e}) ÷ ${d} - ${sub}`, v: (a + e) / d - sub },
        { e: `${a} + ${e} ÷ ${d} - ${sub}`, v: a + e / d - sub }
      ];
      const cur = exprs[mode];
      const mc = U.makeMc(rng, String(cur.v), [String(exprs[(mode + 1) % 3].v), String(exprs[(mode + 2) % 3].v), String(cur.v + 3), String(Math.max(1, cur.v - 2))]);
      return {
        type: 'mc',
        question: `다음 식의 계산 결과는 얼마인가요?\n${cur.e}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `계산 순서에 맞게 계산하면 ${cur.e} = ${cur.v}입니다.`
      };
    }),

    // 54. 5-1__5-1_수학_1단원_기본3__Q14
    def('5-1__5-1_수학_1단원_기본3__Q14', '기본3', '중', '이해', (rng) => {
      const d = U.randInt(rng, 3, 8);
      const q = U.randInt(rng, 4, 9);
      const n = d * q;
      const s = q + U.randInt(rng, 5, 18);
      const ans = s - q;
      const correct = `${s} - ${n} ÷ ${d} = ${ans}`;
      const mc = U.makeMc(rng, correct, [
        `(${s} - ${n}) ÷ ${d} = ${ans}`,
        `${n} ÷ ${d} - ${s} = ${ans}`,
        `${s} + ${n} ÷ ${d} = ${ans}`,
        `(${n} - ${s}) ÷ ${d} = ${ans}`
      ]);
      return {
        type: 'mc',
        question: `두 식을 하나의 식으로 바르게 나타낸 것은 어느 것인가요?\n${n} ÷ ${d} = ${q},  ${s} - ${q} = ${ans}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n} ÷ ${d}를 먼저 계산하여 ${s}에서 빼므로 ${correct}입니다.`
      };
    }),

    // 55. 5-1__5-1_수학_1단원_기본3__Q15
    def('5-1__5-1_수학_1단원_기본3__Q15', '기본3', '중', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const book = U.randInt(rng, 12, 25) * 100;
      const pencilEach = U.randInt(rng, 3, 7) * 50;
      const dozen = pencilEach * 12;
      const pay = 10000;
      const ans = pay - (book + pencilEach);
      const mc = U.makeMc(rng, `${ans}원`, [`${ans - 500}원`, `${ans - 200}원`, `${ans + 200}원`, `${ans + 500}원`]);
      return {
        type: 'mc',
        question: `스케치북은 한 권에 ${book}원, 연필 한 타(12자루)는 ${dozen}원입니다. ${U.josa(name, '이/가')} 스케치북 한 권과 연필 한 자루를 사고 ${pay}원을 냈다면 받아야 하는 거스름돈은 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `연필 한 자루 가격은 ${dozen} ÷ 12 = ${pencilEach}(원)이므로 거스름돈은 ${pay} - (${book} + ${pencilEach}) = ${ans}(원)입니다.`
      };
    }),

    // 56. 5-1__5-1_수학_1단원_기본3__Q16
    def('5-1__5-1_수학_1단원_기본3__Q16', '기본3', '하', '계산', (rng) => {
      const a = U.randInt(rng, 10, 25);
      const b = U.randInt(rng, 3, 7);
      const c = U.randInt(rng, 4, 8);
      const d = U.randInt(rng, 3, 8);
      const q = U.randInt(rng, 2, 7);
      const ans = a + b * c - q;
      return {
        type: 'short',
        question: `계산 순서에 맞게 다음 식을 계산하세요.\n${a} + ${b} × ${c} - ${d * q} ÷ ${d}`,
        answer: String(ans),
        solution: `곱셈과 나눗셈을 먼저 계산하면 ${a} + ${b * c} - ${q} = ${a + b * c} - ${q} = ${ans}입니다.`
      };
    }),

    // 57. 5-1__5-1_수학_1단원_기본3__Q17
    def('5-1__5-1_수학_1단원_기본3__Q17', '기본3', '중', '계산', (rng) => {
      const a = U.randInt(rng, 10, 28);
      const d = U.randInt(rng, 2, 5);
      const m = d * U.randInt(rng, 2, 4);
      const p = U.randInt(rng, 7, 15);
      const q = U.randInt(rng, 2, 5);
      const ans = a + (m * (p - q)) / d;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${a} + ${m} × (${p} - ${q}) ÷ ${d}`,
        answer: String(ans),
        solution: `${a} + ${m} × ${p - q} ÷ ${d} = ${a} + ${(m * (p - q)) / d} = ${ans}입니다.`
      };
    }),

    // 58. 5-1__5-1_수학_1단원_기본3__Q18
    def('5-1__5-1_수학_1단원_기본3__Q18', '기본3', '중', '추론', (rng) => {
      const d = U.randInt(rng, 4, 8);
      const a = d * U.randInt(rng, 4, 8);
      const b = d * U.randInt(rng, 6, 12);
      const m = U.randInt(rng, 3, 7);
      const v1 = a + (b / d) * m;
      const v2 = ((a + b) / d) * m;
      const diff = Math.abs(v1 - v2);
      const mc = U.makeMc(rng, String(diff), [String(diff + 2), String(diff + 4), String(Math.max(1, diff - 2)), String(diff + 6)]);
      return {
        type: 'mc',
        question: `두 식의 계산 결과의 차는 얼마인가요?\n㉠ ${a} + ${b} ÷ ${d} × ${m}\n㉡ (${a} + ${b}) ÷ ${d} × ${m}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠ = ${a} + ${(b / d) * m} = ${v1}, ㉡ = ${a + b} ÷ ${d} × ${m} = ${v2}이므로 차는 ${diff}입니다.`
      };
    }),

    // 59. 5-1__5-1_수학_1단원_기본3__Q19
    def('5-1__5-1_수학_1단원_기본3__Q19', '기본3', '중', '문제해결', (rng) => {
      const perBag = U.randInt(rng, 8, 16);
      const bags = U.randInt(rng, 3, 6);
      const eaten = U.randInt(rng, 2, 6) * 2;
      const total = perBag * bags;
      const rem = total - eaten;
      const ans = rem / 2;
      const mc = U.makeMc(rng, `${ans}개`, [`${ans - 4}개`, `${ans - 2}개`, `${ans + 2}개`, `${ans + 4}개`]);
      return {
        type: 'mc',
        question: `한 봉지에 ${perBag}개씩 들어 있는 젤리를 ${bags}봉지 사서 ${eaten}개를 먹고 남은 젤리를 2묶음으로 똑같이 나누어 1묶음을 동생에게 주었습니다. 동생이 받은 젤리는 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${perBag} × ${bags} - ${eaten}) ÷ 2 = (${total} - ${eaten}) ÷ 2 = ${rem} ÷ 2 = ${ans}(개)입니다.`
      };
    }),

    // 60. 5-1__5-1_수학_1단원_기본3__Q20
    def('5-1__5-1_수학_1단원_기본3__Q20', '기본3', '상', '문제해결', (rng) => {
      const c = U.randInt(rng, 10, 35) * 5 / 5; // multiples of 5 -> clean Fahrenheit
      const k = U.randInt(rng, 2, 8);
      const celsius = k * 5;
      const fahr = (celsius * 18) / 10 + 32;
      return {
        type: 'short',
        question: `화씨온도에서 32를 뺀 수에 10을 곱하고 18로 나누면 섭씨온도가 됩니다. 화씨온도 ${fahr}도를 섭씨온도로 나타내면 몇 도(℃)인가요? (숫자만 쓰세요.)`,
        answer: String(celsius),
        solution: `(${fahr} - 32) × 10 ÷ 18 = ${fahr - 32} × 10 ÷ 18 = ${(fahr - 32) * 10} ÷ 18 = ${celsius}(℃)입니다.`
      };
    }),

    // 61. 5-1__5-1_수학_1단원_기본4__Q01
    def('5-1__5-1_수학_1단원_기본4__Q01', '기본4', '하', '이해', (rng) => {
      const a = U.randInt(rng, 60, 95);
      const b = U.randInt(rng, 12, 22);
      const c = U.randInt(rng, 3, 9);
      const d = U.randInt(rng, 4, 10);
      const e = U.randInt(rng, 10, 20);
      return {
        type: 'short',
        question: `다음 식에서 가장 먼저 계산해야 하는 부분을 찾아 기호를 쓰세요.\n${a} -(㉠) (${b} -(㉡) ${c}) +(㉢) ${d} -(㉣) ${e}`,
        answer: '㉡',
        solution: `괄호 안의 뺄셈(${b} - ${c})인 ㉡을 가장 먼저 계산합니다.`
      };
    }),

    // 62. 5-1__5-1_수학_1단원_기본4__Q02
    def('5-1__5-1_수학_1단원_기본4__Q02', '기본4', '하', '계산', (rng) => {
      const a = U.randInt(rng, 10, 25);
      const b = U.randInt(rng, 2, 4);
      const c = U.pick(rng, [2, 5]);
      const p = a * b;
      const correct = `${p} ÷ ${c}`;
      const mc = U.makeMc(rng, correct, [
        `${a} × ${b + c}`,
        `${a} ÷ (${b} × ${c})`,
        `${p} × ${c}`,
        `${a + b} ÷ ${c}`
      ]);
      return {
        type: 'mc',
        question: `식 ${a} × ${b} ÷ ${c}의 첫 번째 계산을 마친 식으로 알맞은 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `앞에서부터 계산하므로 ${a} × ${b} = ${p}를 먼저 계산하면 ${correct}가 됩니다.`
      };
    }),

    // 63. 5-1__5-1_수학_1단원_기본4__Q03
    def('5-1__5-1_수학_1단원_기본4__Q03', '기본4', '중', '추론', (rng) => {
      const k1 = U.randInt(rng, 15, 25);
      const k2 = U.randInt(rng, 26, 35);
      const a1 = k1 * 4, m1 = 5; // k1*5
      const a2 = k2 * 5, m2 = 6; // k2*6
      const v3 = U.randInt(rng, 40, 65);
      const v4 = U.randInt(rng, 68, 92);
      const list = U.shuffle(rng, [
        { expr: `${a1} ÷ 4 × ${m1}`, val: k1 * m1 },
        { expr: `${a2} ÷ 5 × ${m2}`, val: k2 * m2 },
        { expr: `${v3 - 7} + 15 - 8`, val: v3 },
        { expr: `${v4 + 40} - (24 + 16)`, val: v4 }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      let maxIdx = 0;
      for (let i = 1; i < 4; i++) if (list[i].val > list[maxIdx].val) maxIdx = i;
      return {
        type: 'short',
        question: `다음 중 계산 결과가 가장 큰 식의 기호를 쓰세요.\n㉠ ${list[0].expr}\n㉡ ${list[1].expr}\n㉢ ${list[2].expr}\n㉣ ${list[3].expr}`,
        answer: labels[maxIdx],
        solution: `㉠ = ${list[0].val}, ㉡ = ${list[1].val}, ㉢ = ${list[2].val}, ㉣ = ${list[3].val}이므로 가장 큰 식은 ${labels[maxIdx]}입니다.`
      };
    }),

    // 64. 5-1__5-1_수학_1단원_기본4__Q04
    def('5-1__5-1_수학_1단원_기본4__Q04', '기본4', '하', '계산', (rng) => {
      const a = U.randInt(rng, 4, 12);
      const b = U.randInt(rng, 15, 28);
      const m = U.randInt(rng, 3, 6);
      const sub = U.randInt(rng, 20, 48);
      const ans = (a + b) * m - sub;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n(${a} + ${b}) × ${m} - ${sub}`,
        answer: String(ans),
        solution: `(${a} + ${b}) × ${m} - ${sub} = ${a + b} × ${m} - ${sub} = ${(a + b) * m} - ${sub} = ${ans}입니다.`
      };
    }),

    // 65. 5-1__5-1_수학_1단원_기본4__Q05
    def('5-1__5-1_수학_1단원_기본4__Q05', '기본4', '상', '문제해결', (rng) => {
      const name = U.pick(rng, NAMES);
      const each = U.randInt(rng, 4, 8);
      const init = each * 3 + U.randInt(rng, 4, 15);
      const more = U.randInt(rng, 2, 9);
      const ans = init - 3 * each + more;
      return {
        type: 'short',
        question: `${U.josa(name, '은/는')} 풍선 ${init}개를 받아서 언니, 오빠, 동생에게 각각 ${each}개씩 주었습니다. 그 뒤 풍선을 ${more}개 더 받아왔다면 ${U.josa(name, '이/가')} 지금 가지고 있는 풍선은 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${init} - 3 × ${each} + ${more} = ${init} - ${3 * each} + ${more} = ${ans}(개)입니다.`
      };
    }),

    // 66. 5-1__5-1_수학_1단원_기본4__Q06
    def('5-1__5-1_수학_1단원_기본4__Q06', '기본4', '중', '계산', (rng) => {
      const a = U.randInt(rng, 20, 40);
      const d = U.randInt(rng, 3, 6);
      const q1 = U.randInt(rng, 5, 9);
      const q2 = U.randInt(rng, 2, q1 - 2);
      const b = d * q1;
      const c = d * q2;
      const v1 = a + (b - c) / d;
      const v2 = a + b - c / d;
      const ans = v1 + v2;
      const mc = U.makeMc(rng, String(ans), [String(ans - 2), String(ans - 1), String(ans + 1), String(ans + 2)]);
      return {
        type: 'mc',
        question: `두 식의 계산 결과의 합은 얼마인가요?\n[식 1] ${a} + (${b} - ${c}) ÷ ${d}\n[식 2] ${a} + ${b} - ${c} ÷ ${d}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `[식 1] = ${v1}, [식 2] = ${v2}이므로 두 결과의 합은 ${v1} + ${v2} = ${ans}입니다.`
      };
    }),

    // 67. 5-1__5-1_수학_1단원_기본4__Q07
    def('5-1__5-1_수학_1단원_기본4__Q07', '기본4', '중', '추론', (rng) => {
      const x = U.randInt(rng, 3, 9);
      const q = U.randInt(rng, 2, 7);
      const n = x * q;
      const a = U.randInt(rng, 30, 65);
      const sub = U.randInt(rng, 4, 15);
      const rhs = a + q - sub;
      return {
        type: 'short',
        question: `□ 안에 알맞은 수를 써넣으세요.\n${a} + ${n} ÷ □ - ${sub} = ${rhs}`,
        answer: String(x),
        solution: `${a} + (${n} ÷ □) = ${rhs + sub}이므로 ${n} ÷ □ = ${q}, 따라서 □ = ${n} ÷ ${q} = ${x}입니다.`
      };
    }),

    // 68. 5-1__5-1_수학_1단원_기본4__Q08
    def('5-1__5-1_수학_1단원_기본4__Q08', '기본4', '중', '계산', (rng) => {
      const b = U.randInt(rng, 2, 5);
      const c = U.randInt(rng, 2, 5);
      const q = U.randInt(rng, 3, 7);
      const n = b * c * q;
      const a = q + U.randInt(rng, 6, 22);
      const ans = a - q;
      return {
        type: 'short',
        question: `다음 식을 계산하세요.\n${a} - ${n} ÷ (${b} × ${c})`,
        answer: String(ans),
        solution: `${a} - ${n} ÷ ${b * c} = ${a} - ${q} = ${ans}입니다.`
      };
    }),

    // 69. 5-1__5-1_수학_1단원_기본4__Q09
    def('5-1__5-1_수학_1단원_기본4__Q09', '기본4', '중', '추론', (rng) => {
      const d = U.randInt(rng, 3, 8);
      const m1 = d * U.randInt(rng, 2, 4);
      const m2 = U.randInt(rng, 4, 8);
      const rightVal = (m1 * m2) / d;
      const a = rightVal + U.randInt(rng, 40, 95);
      const ansVal = a - rightVal;
      const wrongVal = Math.round(((a - m1) * m2) / d);
      const swap = U.randInt(rng, 0, 1) === 1;
      const n1 = '철우', n2 = '기영';
      const rightName = swap ? n1 : n2;
      const line1 = swap ? `${n1}: ${a} - ${m1} × ${m2} ÷ ${d} = ${ansVal}` : `${n1}: (${a} - ${m1}) × ${m2} ÷ ${d} = ${wrongVal}`;
      const line2 = swap ? `${n2}: (${a} - ${m1}) × ${m2} ÷ ${d} = ${wrongVal}` : `${n2}: ${a} - ${m1} × ${m2} ÷ ${d} = ${ansVal}`;
      return {
        type: 'short',
        question: `주어진 설명에 알맞은 식을 세우고 바르게 계산한 친구의 이름을 쓰세요.\n"${a}에서 ${m1}과 ${m2}의 곱을 ${d}로 나눈 값을 뺀 수"\n${line1}\n${line2}`,
        answer: rightName,
        solution: `설명을 식으로 나타내면 ${a} - ${m1} × ${m2} ÷ ${d} = ${a} - ${rightVal} = ${ansVal}이므로 바르게 계산한 친구는 ${rightName}입니다.`
      };
    }),

    // 70. 5-1__5-1_수학_1단원_기본4__Q10
    def('5-1__5-1_수학_1단원_기본4__Q10', '기본4', '상', '문제해결', (rng) => {
      const bEach = U.randInt(rng, 3, 6) * 100;
      const bPack = 3;
      const bCnt = U.randInt(rng, 4, 7);
      const oEach = U.randInt(rng, 5, 9) * 100;
      const oCnt = U.randInt(rng, 4, 8);
      const ans = bEach * bCnt + oEach * oCnt;
      return {
        type: 'short',
        question: `친구들이 ${bPack}개에 ${bEach * bPack}원인 붕어빵 ${bCnt}개와 한 개에 ${oEach}원인 어묵 ${oCnt}개를 먹었습니다. 내야 하는 돈은 모두 몇 원인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `붕어빵 한 개는 ${bEach * bPack} ÷ ${bPack} = ${bEach}(원)이므로 전체 금액은 ${bEach} × ${bCnt} + ${oEach} × ${oCnt} = ${bEach * bCnt} + ${oEach * oCnt} = ${ans}(원)입니다.`
      };
    })
  ];

  const mod = { unit: UNIT, unit_name: UNIT_NAME, items };
  global.G5_UNIT1 = mod;
  
})(typeof window !== 'undefined' ? window : globalThis);


// === unit2_약수와_배수.js ===
(function (global) {
  'use strict';

  const U = global.G5_MATH_UTIL;
  const PT = global.G5_PT_ADAPTER;

  const UNIT = 2;
  const UNIT_NAME = '약수와 배수';

  function divisors(n) {
    const out = [];
    for (let i = 1; i <= n; i++) if (n % i === 0) out.push(i);
    return out;
  }

  function primeFactorStr(n) {
    let x = n, d = 2;
    const f = [];
    while (d * d <= x) {
      while (x % d === 0) { f.push(d); x /= d; }
      d++;
    }
    if (x > 1) f.push(x);
    return f.join(' × ');
  }

  function def(id, level, diff, behavior, fn) {
    return {
      id,
      unit: UNIT,
      unit_name: UNIT_NAME,
      difficulty: U.mapDifficulty(level, diff, behavior),
      generate: function (seed) {
        const rng = U.itemRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          unit_name: UNIT_NAME,
          difficulty: U.mapDifficulty(level, diff, behavior),
          type: res.type,
          question: res.question,
          choices: res.type === 'mc' ? res.choices : undefined,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const items = [
    // 01. 기본1__Q01
    def('5-1__5-1_수학_2단원_기본1__Q01', '기본1', '하', '이해', (rng) => {
      const n = U.pick(rng, [12, 14, 15, 16, 18, 20, 21, 24, 25, 28, 30]);
      const divs = divisors(n);
      const correct = divs.join(', ');
      const wrong1 = divs.filter(x => x !== divs[1]).join(', ');
      const wrong2 = [...divs.slice(0, -1), n - 1, n].sort((a, b) => a - b).join(', ');
      const wrong3 = divs.slice(1).join(', ');
      const wrong4 = [1, 2, 3, n].filter((v, i, a) => a.indexOf(v) === i).join(', ');
      const mc = U.makeMc(rng, correct, [wrong1, wrong2, wrong3, wrong4]);
      return {
        type: 'mc',
        question: `${n}의 약수를 모두 바르게 구한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}을 나누어떨어지게 하는 자연수는 ${correct}입니다.`
      };
    }),

    // 02. 기본1__Q02
    def('5-1__5-1_수학_2단원_기본1__Q02', '기본1', '중', '계산', (rng) => {
      const base = U.randInt(rng, 4, 13);
      const k = U.randInt(rng, 6, 12);
      const seq = [1, 2, 3, 4, 5].map(i => base * i).join(', ');
      const ans = base * k;
      return {
        type: 'short',
        question: `어떤 수의 배수를 가장 작은 수부터 차례대로 쓴 것입니다. ${k}번째에 들어갈 수는 얼마인가요?\n${seq}, ……`,
        answer: String(ans),
        solution: `${base}의 배수이므로 ${k}번째 수는 ${base} × ${k} = ${ans}입니다.`
      };
    }),

    // 03. 기본1__Q03
    def('5-1__5-1_수학_2단원_기본1__Q03', '기본1', '하', '추론', (rng) => {
      const n = U.pick(rng, [18, 20, 24, 28, 30, 32, 36, 40, 42, 44, 45, 48, 50, 54, 56, 60]);
      const divs = divisors(n);
      const cnt = divs.length;
      const mc = U.makeMc(rng, `${cnt}개`, [`${cnt - 2}개`, `${cnt - 1}개`, `${cnt + 1}개`, `${cnt + 2}개`]);
      return {
        type: 'mc',
        question: `${n}의 약수는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}의 약수는 ${divs.join(', ')}로 모두 ${cnt}개입니다.`
      };
    }),

    // 04. 기본1__Q05
    def('5-1__5-1_수학_2단원_기본1__Q05', '기본1', '하', '이해', (rng) => {
      const a = U.pick(rng, [3, 4, 5, 6, 7, 8, 9]);
      const b = U.pick(rng, [3, 4, 5, 6, 7, 8, 9].filter(x => x !== a));
      const p = a * b;
      const correct = `${U.josa(b, '은/는')} ${p}의 약수입니다.`;
      const mc = U.makeMc(rng, correct, [
        `${U.josa(a, '은/는')} ${p}의 배수입니다.`,
        `${p}의 약수는 ${a}와 ${b}뿐입니다.`,
        `${b}의 배수는 ${a}입니다.`,
        `${U.josa(p, '은/는')} ${a}의 약수입니다.`
      ]);
      return {
        type: 'mc',
        question: `${a} × ${b} = ${p}를 보고 바르게 설명한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a} × ${b} = ${p}에서 ${a}와 ${b}는 ${p}의 약수이고, ${p}는 ${a}와 ${b}의 배수입니다.`
      };
    }),

    // 05. 기본1__Q06
    def('5-1__5-1_수학_2단원_기본1__Q06', '기본1', '중', '계산', (rng) => {
      const a = U.randInt(rng, 4, 12);
      const mult = a * U.randInt(rng, 3, 8);
      const wrongs = [];
      for (let k = 1; wrongs.length < 4 && k < 50; k++) {
        const x = a * U.randInt(rng, 2, 7) + U.randInt(rng, 1, a - 1);
        if (x % a !== 0 && !wrongs.includes(String(x))) wrongs.push(String(x));
      }
      const mc = U.makeMc(rng, String(mult), wrongs);
      return {
        type: 'mc',
        question: `다음 중 ${U.josa(a, '과/와')} 약수와 배수의 관계인 수는 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${mult} ÷ ${a} = ${mult / a}로 나누어떨어지므로 ${mult}는 ${a}의 배수이자 약수와 배수의 관계입니다.`
      };
    }),

    // 06. 기본1__Q07
    def('5-1__5-1_수학_2단원_기본1__Q07', '기본1', '중', '계산', (rng) => {
      const a = U.randInt(rng, 4, 11);
      const b = a * U.randInt(rng, 3, 7);
      const correct = `(${a}, ${b})`;
      const mc = U.makeMc(rng, correct, [
        `(${a + 1}, ${a + 3})`,
        `(5, ${5 * U.randInt(rng, 3, 6) + 2})`,
        `(6, ${6 * U.randInt(rng, 3, 6) + 4})`,
        `(8, ${8 * U.randInt(rng, 2, 5) + 4})`
      ]);
      return {
        type: 'mc',
        question: '다음 중 왼쪽 수가 오른쪽 수의 약수인 것을 찾아보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `${b} ÷ ${a} = ${b / a}로 나누어떨어지므로 ${correct}에서 왼쪽 수가 오른쪽 수의 약수입니다.`
      };
    }),

    // 07. 기본1__Q08
    def('5-1__5-1_수학_2단원_기본1__Q08', '기본1', '중', '추론', (rng) => {
      const n = U.pick(rng, [12, 15, 16, 18, 20, 24]);
      const d = divisors(n).filter(x => x > 1 && x < n);
      const good = [U.pick(rng, d), n * 2, n * 3];
      const bad = [];
      let cand = 7;
      while (bad.length < 4) {
        if (n % cand !== 0 && cand % n !== 0 && !good.includes(cand)) bad.push(cand);
        cand += 3;
      }
      const pool = U.shuffle(rng, [...good, ...bad]);
      return {
        type: 'short',
        question: `다음 수 중에서 ${U.josa(n, '과/와')} 약수와 배수의 관계인 수는 모두 몇 개인가요? (숫자만 쓰세요.)\n${pool.join(', ')}`,
        answer: String(good.length),
        solution: `${n}의 약수이거나 배수인 수는 ${good.sort((x, y) => x - y).join(', ')}로 모두 ${good.length}개입니다.`
      };
    }),

    // 08. 기본1__Q09
    def('5-1__5-1_수학_2단원_기본1__Q09', '기본1', '하', '계산', (rng) => {
      const g = U.pick(rng, [6, 8, 9, 10, 12, 14, 15, 16, 18]);
      const m1 = U.pick(rng, [2, 3, 5]);
      const m2 = U.pick(rng, [3, 4, 5, 7].filter(x => U.gcd(m1, x) === 1));
      const a = g * m1, b = g * m2;
      const cd = divisors(g);
      const correct = cd.join(', ');
      const mc = U.makeMc(rng, correct, [
        cd.slice(0, -1).join(', ') || '1',
        [...cd, g * 2].join(', '),
        [1, 2, g].filter((v, i, arr) => arr.indexOf(v) === i).join(', '),
        [1, g].join(', ')
      ]);
      return {
        type: 'mc',
        question: `두 수 ${a}와 ${b}의 공약수를 모두 바르게 구한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최대공약수는 ${g}이므로 공약수는 ${g}의 약수인 ${correct}입니다.`
      };
    }),

    // 09. 기본1__Q10 (IMG_0370 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_2단원_기본1__Q10', '기본1', '상', '문제해결', (rng) => {
      const g = U.pick(rng, [6, 8, 9, 12, 14, 15, 18, 21]);
      const k1 = U.pick(rng, [2, 3, 4]);
      const k2 = U.pick(rng, [3, 5, 7].filter(x => U.gcd(k1, x) === 1));
      const a = g * k1, b = g * k2;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [
          { name: '민정', side: 'left', color: 'rose', lines: [`내가 생각하는 수는`, `${a}의 약수야.`] },
          { name: '형철', side: 'right', color: 'sky', lines: [`내가 생각하는 수는`, `${b}의 약수야.`] }
        ]
      });
      return {
        type: 'short',
        question: '민정이와 형철이가 공통으로 말할 수 있는 수 중에서 가장 큰 수는 얼마인가요?',
        answer: String(g),
        solution: `${a}와 ${b}의 공약수 중 가장 큰 수는 최대공약수인 ${g}입니다.`,
        svg
      };
    }),

    // 10. 기본1__Q11
    def('5-1__5-1_수학_2단원_기본1__Q11', '기본1', '중', '추론', (rng) => {
      const g = U.pick(rng, [18, 24, 28, 30, 32, 36, 40, 42, 48]);
      const divs = divisors(g);
      const good = U.shuffle(rng, divs).slice(0, 4);
      let wrong = 5;
      for (let c = 2; c < g; c++) if (g % c !== 0) { wrong = c; break; }
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `어떤 두 수의 최대공약수가 ${g}일 때, 두 수의 공약수가 아닌 수를 찾아보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 수의 공약수는 최대공약수 ${g}의 약수입니다. ${wrong}은 ${g}의 약수가 아니므로 공약수가 아닙니다.`
      };
    }),

    // 11. 기본1__Q12
    def('5-1__5-1_수학_2단원_기본1__Q12', '기본1', '하', '이해', (rng) => {
      const g = U.pick(rng, [8, 12, 14, 16, 18, 20, 24]);
      const k1 = U.pick(rng, [2, 3]);
      const k2 = U.pick(rng, [5, 7].filter(x => U.gcd(k1, x) === 1));
      const a = g * k1, b = g * k2;
      const mc = U.makeMc(rng, String(g), [String(g / 2), String(g * 2), String(g + 2), String(Math.max(2, g - 4))]);
      return {
        type: 'mc',
        question: `공약수로 나누는 방법을 이용하여 ${a}와 ${b}의 최대공약수를 구하면 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a} = ${g} × ${k1}, ${b} = ${g} × ${k2}이고 ${k1}과 ${k2}의 공약수가 1뿐이므로 최대공약수는 ${g}입니다.`
      };
    }),

    // 12. 기본1__Q13
    def('5-1__5-1_수학_2단원_기본1__Q13', '기본1', '중', '계산', (rng) => {
      const g1 = U.pick(rng, [18, 21, 24, 28]);
      const g2 = U.pick(rng, [8, 10, 12]);
      const g3 = U.pick(rng, [14, 15, 16]);
      const pairs = U.shuffle(rng, [
        { a: g1 * 2, b: g1 * 3, g: g1 },
        { a: g2 * 5, b: g2 * 7, g: g2 },
        { a: g3 * 3, b: g3 * 4, g: g3 }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      let maxI = 0;
      for (let i = 1; i < 3; i++) if (pairs[i].g > pairs[maxI].g) maxI = i;
      return {
        type: 'short',
        question: `두 수의 최대공약수가 가장 큰 것을 찾아 기호를 쓰세요.\n㉠ (${pairs[0].a}, ${pairs[0].b})\n㉡ (${pairs[1].a}, ${pairs[1].b})\n㉢ (${pairs[2].a}, ${pairs[2].b})`,
        answer: labels[maxI],
        solution: `최대공약수는 ㉠ ${pairs[0].g}, ㉡ ${pairs[1].g}, ㉢ ${pairs[2].g}이므로 가장 큰 것은 ${labels[maxI]}입니다.`
      };
    }),

    // 13. 기본1__Q14
    def('5-1__5-1_수학_2단원_기본1__Q14', '기본1', '중', '문제해결', (rng) => {
      const g = U.pick(rng, [12, 15, 18, 21, 24, 28, 35]);
      const k1 = U.pick(rng, [5, 7, 8]);
      const k2 = U.pick(rng, [4, 6, 9].filter(x => U.gcd(k1, x) === 1));
      const balloons = g * k1, tickets = g * k2;
      return {
        type: 'short',
        question: `어느 가게에서 개업 기념으로 풍선 ${balloons}개와 행운권 ${tickets}장을 준비하여 최대한 많은 손님들에게 남김없이 똑같이 나누어 주려고 합니다. 풍선과 행운권을 받을 수 있는 손님은 몇 명인가요? (숫자만 쓰세요.)`,
        answer: String(g),
        solution: `${balloons}와 ${tickets}의 최대공약수를 구하면 ${g}이므로 ${g}명에게 나누어 줄 수 있습니다.`
      };
    }),

    // 14. 기본1__Q15
    def('5-1__5-1_수학_2단원_기본1__Q15', '기본1', '중', '이해', (rng) => {
      const a = U.pick(rng, [4, 6, 8, 9, 10, 12]);
      const b = U.pick(rng, [6, 9, 10, 12, 15, 18].filter(x => x !== a));
      const L = U.lcm(a, b);
      const correct = `${L}, ${L * 2}, ${L * 3}`;
      const mc = U.makeMc(rng, correct, [
        `${L}, ${L + a}, ${L + b}`,
        `${a * b}, ${a * b * 2}, ${a * b * 3}`,
        `${L * 2}, ${L * 4}, ${L * 6}`,
        `${U.gcd(a, b)}, ${L}, ${L * 2}`
      ]);
      return {
        type: 'mc',
        question: `${a}와 ${b}의 공배수를 가장 작은 수부터 차례대로 3개 바르게 쓴 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 공배수는 ${correct}, ……입니다.`
      };
    }),

    // 15. 기본1__Q16 (IMG_0371 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_2단원_기본1__Q16', '기본1', '상', '문제해결', (rng) => {
      const a = U.pick(rng, [4, 6, 8, 9]);
      const b = U.pick(rng, [6, 9, 10, 12, 15].filter(x => x !== a && U.lcm(a, x) <= 45));
      const L = U.lcm(a, b);
      const k = U.randInt(rng, 2, 4);
      const ans = L * k;
      const lo = ans - Math.floor(L / 2);
      const hi = ans + Math.floor(L / 2);
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [{
          name: '준호',
          side: 'left',
          color: 'emerald',
          lines: [`${a}와 ${b}의 공배수이면서`, `${lo}보다 크고 ${hi}보다 작은 수야.`]
        }]
      });
      return {
        type: 'short',
        question: '준호의 설명에 알맞은 수는 얼마인가요?',
        answer: String(ans),
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 공배수는 ${L}, ${L * 2}, ${L * 3}, ${L * 4}, …입니다. 이 중 ${lo}보다 크고 ${hi}보다 작은 수는 ${ans}입니다.`,
        svg
      };
    }),

    // 16. 기본1__Q17
    def('5-1__5-1_수학_2단원_기본1__Q17', '기본1', '중', '추론', (rng) => {
      const L = U.randInt(rng, 8, 24);
      const k = U.randInt(rng, 3, 6);
      const ans = L * k;
      const mc = U.makeMc(rng, String(ans), [String(L * (k - 1)), String(L * (k + 1)), String(L * (k + 2)), String(Math.floor(L / 2))]);
      return {
        type: 'mc',
        question: `어떤 두 수의 최소공배수가 ${L}일 때, 이 두 수의 공배수 중 ${k}번째로 작은 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `공배수는 최소공배수의 배수이므로 ${k}번째로 작은 공배수는 ${L} × ${k} = ${ans}입니다.`
      };
    }),

    // 17. 기본1__Q18
    def('5-1__5-1_수학_2단원_기본1__Q18', '기본1', '하', '계산', (rng) => {
      const g = U.pick(rng, [6, 8, 9, 10, 12, 15]);
      const k1 = U.pick(rng, [2, 3]);
      const k2 = U.pick(rng, [3, 5, 7].filter(x => U.gcd(k1, x) === 1));
      const a = g * k1, b = g * k2;
      const ans = g * k1 * k2;
      return {
        type: 'short',
        question: `두 수 ${a}와 ${b}의 최소공배수를 구하세요.`,
        answer: String(ans),
        solution: `최대공약수가 ${g}이고 몫이 ${k1}, ${k2}이므로 최소공배수는 ${g} × ${k1} × ${k2} = ${ans}입니다.`
      };
    }),

    // 18. 기본1__Q19
    def('5-1__5-1_수학_2단원_기본1__Q19', '기본1', '중', '문제해결', (rng) => {
      const p1 = U.pick(rng, [2, 3]);
      const p2 = U.pick(rng, [2, 3, 5]);
      const q1 = U.pick(rng, [3, 5, 7]);
      const q2 = U.pick(rng, [2, 4].filter(x => U.gcd(q1, x) === 1));
      const a = p1 * p2 * q1;
      const b = p1 * p2 * q2;
      const L = p1 * p2 * q1 * q2;
      const ans = a + b;
      const mc = U.makeMc(rng, String(ans), [String(ans + p2), String(ans - p1), String(L), String(a + b + 10)]);
      return {
        type: 'mc',
        question: `두 수 ㉠과 ㉡의 최대공약수가 ${p1 * p2}이고 최소공배수가 ${L}이며, ㉠과 ㉡을 최대공약수로 나눈 몫이 각각 ${q1}과 ${q2}일 때, ㉠ + ㉡은 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠ = ${p1 * p2} × ${q1} = ${a}, ㉡ = ${p1 * p2} × ${q2} = ${b}이므로 ㉠ + ㉡ = ${ans}입니다.`
      };
    }),

    // 19. 기본1__Q20
    def('5-1__5-1_수학_2단원_기본1__Q20', '기본1', '상', '문제해결', (rng) => {
      const pairs = [[6, 8], [8, 12], [8, 18], [10, 15], [12, 16], [12, 18], [9, 12], [10, 14]];
      const [w, h] = U.pick(rng, pairs);
      const side = U.lcm(w, h);
      const ans = (side / w) * (side / h);
      return {
        type: 'short',
        question: `가로가 ${w} cm, 세로가 ${h} cm인 직사각형 모양의 색지를 겹치지 않게 이어 붙여 가장 작은 정사각형을 만들었습니다. 사용한 색지는 모두 몇 장인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `정사각형의 한 변은 ${w}와 ${h}의 최소공배수인 ${side} cm입니다. 가로로 ${side / w}장, 세로로 ${side / h}장 필요하므로 모두 ${side / w} × ${side / h} = ${ans}(장)입니다.`
      };
    }),

    // 20. 기본2__Q01
    def('5-1__5-1_수학_2단원_기본2__Q01', '기본2', '하', '이해', (rng) => {
      const a = U.randInt(rng, 4, 12);
      const k = U.randInt(rng, 3, 9);
      const ans = a * k;
      return {
        type: 'short',
        question: `${a}를 ${k}배 한 수는 얼마인가요?`,
        answer: String(ans),
        solution: `${a} × ${k} = ${ans}입니다.`
      };
    }),

    // 21. 기본2__Q02
    def('5-1__5-1_수학_2단원_기본2__Q02', '기본2', '하', '이해', (rng) => {
      const prime = U.pick(rng, [11, 13, 17, 19, 23, 29]);
      const c1 = U.pick(rng, [12, 16, 18]);
      const c2 = U.pick(rng, [20, 24, 28]);
      const d1 = divisors(c1).filter(x => x !== 2);
      const d2 = divisors(c2).filter(x => x !== 4);
      const list = U.shuffle(rng, [
        { txt: `${c1} ⇨ ${d1.join(', ')}`, ok: false },
        { txt: `${prime} ⇨ 1, ${prime}`, ok: true },
        { txt: `${c2} ⇨ ${d2.join(', ')}`, ok: false }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[list.findIndex(x => x.ok)];
      return {
        type: 'short',
        question: `약수를 빠짐없이 바르게 구한 것을 찾아 기호를 쓰세요.\n㉠ ${list[0].txt}\n㉡ ${list[1].txt}\n㉢ ${list[2].txt}`,
        answer: ans,
        solution: `${prime}의 약수는 1과 ${prime}뿐이므로 바르게 구한 것은 ${ans}입니다.`
      };
    }),

    // 22. 기본2__Q03
    def('5-1__5-1_수학_2단원_기본2__Q03', '기본2', '중', '추론', (rng) => {
      const d = U.pick(rng, [6, 7, 8, 9, 11, 12, 13]);
      const target = U.pick(rng, [80, 90, 100, 120]);
      const lo = Math.floor(target / d) * d;
      const hi = lo + d;
      const ans = (target - lo) <= (hi - target) ? lo : hi;
      return {
        type: 'short',
        question: `${d}의 배수 중에서 ${target}에 가장 가까운 수는 얼마인가요?`,
        answer: String(ans),
        solution: `${target} 근처의 ${d}의 배수는 ${lo}와 ${hi}입니다. ${target}과의 차가 더 작은 수는 ${ans}입니다.`
      };
    }),

    // 23. 기본2__Q04
    def('5-1__5-1_수학_2단원_기본2__Q04', '기본2', '중', '추론', (rng) => {
      const n = U.pick(rng, [18, 20, 21, 24, 28, 30, 32, 36, 40]);
      const divs = divisors(n);
      const ans = divs.length - 1; // excluding 1 person
      const mc = U.makeMc(rng, `${ans}가지`, [`${ans - 1}가지`, `${ans + 1}가지`, `${ans + 2}가지`, `${ans + 3}가지`]);
      return {
        type: 'mc',
        question: `사탕 ${n}개를 학생들에게 남김없이 똑같이 나누어 주려고 합니다. 사탕을 나누어 줄 수 있는 방법은 모두 몇 가지인가요? (단, 한 명에게 모두 주지는 않습니다.)`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}의 약수는 ${divs.join(', ')}로 ${divs.length}개이고, 1명에게 주는 경우를 제외하면 모두 ${ans}가지입니다.`
      };
    }),

    // 24. 기본2__Q05
    def('5-1__5-1_수학_2단원_기본2__Q05', '기본2', '하', '이해', (rng) => {
      const n = U.pick(rng, [16, 20, 24, 28, 32, 36]);
      const divs = divisors(n);
      const idx = U.randInt(rng, 1, divs.length - 2);
      const missing = divs[idx];
      const shown = divs.map((v, i) => (i === idx ? '□' : String(v))).join(', ');
      return {
        type: 'short',
        question: `${n}의 약수를 작은 수부터 차례대로 쓴 것입니다. □ 안에 알맞은 수를 써넣으세요.\n${shown}`,
        answer: String(missing),
        solution: `${n}의 약수는 ${divs.join(', ')}이므로 □ 안에 알맞은 수는 ${missing}입니다.`
      };
    }),

    // 25. 기본2__Q06
    def('5-1__5-1_수학_2단원_기본2__Q06', '기본2', '중', '계산', (rng) => {
      const a = U.randInt(rng, 4, 9);
      const b = a * U.randInt(rng, 4, 8);
      const pairs = U.shuffle(rng, [
        { txt: `${a}, ${b}`, ok: true },
        { txt: `${a + 1}, ${(a + 1) * 3 + 2}`, ok: false },
        { txt: `${a + 2}, ${(a + 2) * 4 + 1}`, ok: false }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[pairs.findIndex(x => x.ok)];
      return {
        type: 'short',
        question: `두 수가 약수와 배수의 관계인 것을 찾아 기호를 쓰세요.\n㉠ (${pairs[0].txt})  ㉡ (${pairs[1].txt})  ㉢ (${pairs[2].txt})`,
        answer: ans,
        solution: `${b} ÷ ${a} = ${b / a}로 나누어떨어지므로 약수와 배수의 관계인 것은 ${ans}입니다.`
      };
    }),

    // 26. 기본2__Q07
    def('5-1__5-1_수학_2단원_기본2__Q07', '기본2', '하', '이해', (rng) => {
      const triples = [[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 5, 7]];
      const [p, q, r] = U.pick(rng, triples);
      const n = p * q * r;
      const wrong = `${q} × ${r}은 ${n}의 배수입니다.`;
      const mc = U.makeMc(rng, wrong, [
        `${p} × ${q}은 ${n}의 약수입니다.`,
        `${n}은 ${p} × ${r}의 배수입니다.`,
        `${q} × ${r}은 ${n}의 약수입니다.`,
        `${n}은 ${p}, ${q}, ${r}의 배수입니다.`
      ]);
      return {
        type: 'mc',
        question: `곱셈식 ${n} = ${p} × ${q} × ${r}에 대한 설명으로 잘못된 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${q} × ${r} = ${q * r}은 ${n}의 약수이지 배수가 아닙니다.`
      };
    }),

    // 27. 기본2__Q08
    def('5-1__5-1_수학_2단원_기본2__Q08', '기본2', '상', '문제해결', (rng) => {
      const n = U.pick(rng, [14, 15, 18, 20, 24, 28, 30, 36, 42]);
      const divs = divisors(n);
      return {
        type: 'short',
        question: `${n}은 어떤 수의 배수입니다. 어떤 수가 될 수 있는 자연수는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(divs.length),
        solution: `${n}이 어떤 수의 배수라는 것은 어떤 수가 ${n}의 약수라는 뜻입니다. ${n}의 약수는 ${divs.join(', ')}로 모두 ${divs.length}개입니다.`
      };
    }),

    // 28. 기본2__Q09
    def('5-1__5-1_수학_2단원_기본2__Q09', '기본2', '중', '계산', (rng) => {
      const g = U.pick(rng, [6, 8, 9, 12, 14, 16, 18]);
      const k1 = U.pick(rng, [3, 5]);
      const k2 = U.pick(rng, [4, 6, 7].filter(x => U.gcd(k1, x) === 1));
      const a = g * k1, b = g * k2;
      return {
        type: 'short',
        question: `${a}와 ${b}의 최대공약수를 구하세요.`,
        answer: String(g),
        solution: `${a} = ${g} × ${k1}, ${b} = ${g} × ${k2}이므로 최대공약수는 ${g}입니다.`
      };
    }),

    // 29. 기본2__Q10
    def('5-1__5-1_수학_2단원_기본2__Q10', '기본2', '중', '추론', (rng) => {
      const gMax = U.pick(rng, [24, 30, 36, 45]);
      const list = U.shuffle(rng, [
        { a: gMax, b: gMax * 2, cnt: divisors(gMax).length, g: gMax },
        { a: 14, b: 25, cnt: 1, g: 1 },
        { a: 18, b: 24, cnt: divisors(6).length, g: 6 },
        { a: 15, b: 35, cnt: divisors(5).length, g: 5 }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[list.findIndex(x => x.g === gMax)];
      return {
        type: 'short',
        question: `다음 중 공약수의 개수가 가장 많은 것을 찾아 기호를 쓰세요.\n㉠ (${list[0].a}, ${list[0].b})  ㉡ (${list[1].a}, ${list[1].b})\n㉢ (${list[2].a}, ${list[2].b})  ㉣ (${list[3].a}, ${list[3].b})`,
        answer: ans,
        solution: `최대공약수가 ${gMax}인 ${ans}의 공약수가 ${divisors(gMax).length}개로 가장 많습니다.`
      };
    }),

    // 30. 기본2__Q11
    def('5-1__5-1_수학_2단원_기본2__Q11', '기본2', '중', '추론', (rng) => {
      const g = U.pick(rng, [16, 18, 20, 24, 28, 32, 36, 40]);
      const cnt = divisors(g).length;
      const mc = U.makeMc(rng, `${cnt}개`, [`${cnt - 2}개`, `${cnt - 1}개`, `${cnt + 2}개`, `${cnt + 4}개`]);
      return {
        type: 'mc',
        question: `어떤 두 수의 최대공약수가 ${g}일 때, 이 두 수의 공약수는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 수의 공약수는 최대공약수 ${g}의 약수와 같으므로 모두 ${cnt}개입니다.`
      };
    }),

    // 31. 기본2__Q12
    def('5-1__5-1_수학_2단원_기본2__Q12', '기본2', '하', '계산', (rng) => {
      const p1 = U.pick(rng, [2, 3]);
      const p2 = U.pick(rng, [2, 3, 5]);
      const g = p1 * p2;
      const q1 = U.pick(rng, [5, 7, 11]);
      const q2 = U.pick(rng, [4, 9, 13].filter(x => U.gcd(q1, x) === 1));
      const a = g * q1, b = g * q2;
      return {
        type: 'short',
        question: `${a}와 ${b}의 최대공약수를 구하세요.`,
        answer: String(g),
        solution: `${a}와 ${b}를 공약수 ${p1}, ${p2}로 차례로 나누면 최대공약수는 ${p1} × ${p2} = ${g}입니다.`
      };
    }),

    // 32. 기본2__Q13
    def('5-1__5-1_수학_2단원_기본2__Q13', '기본2', '중', '계산', (rng) => {
      const g = U.pick(rng, [6, 12, 18, 24]);
      const k1 = U.pick(rng, [2, 3]);
      const k2 = U.pick(rng, [3, 5].filter(x => U.gcd(k1, x) === 1));
      const a = g * k1, b = g * k2;
      const mc = U.makeMc(rng, String(g), [String(g / 2), String(g + 6), String(g * 2), String(Math.max(2, g - 4))]);
      return {
        type: 'mc',
        question: `두 수 ${a}와 ${b}의 최대공약수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a} = ${g} × ${k1}, ${b} = ${g} × ${k2}이므로 최대공약수는 ${g}입니다.`
      };
    }),

    // 33. 기본2__Q14
    def('5-1__5-1_수학_2단원_기본2__Q14', '기본2', '상', '문제해결', (rng) => {
      const people = U.pick(rng, [12, 15, 18, 21, 24]);
      const breadPer = U.pick(rng, [5, 7, 9]);
      const milkPer = U.pick(rng, [2, 3, 4].filter(x => U.gcd(breadPer, x) === 1));
      const bread = people * breadPer;
      const milk = people * milkPer;
      return {
        type: 'short',
        question: `빵 ${bread}개와 우유 ${milk}개를 최대한 많은 사람에게 남김없이 똑같이 나누어 주려고 합니다. 한 사람이 받을 우유는 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(milkPer),
        solution: `최대 인원은 ${bread}와 ${milk}의 최대공약수인 ${people}명이므로 한 사람이 받을 우유는 ${milk} ÷ ${people} = ${milkPer}(개)입니다.`
      };
    }),

    // 34. 기본2__Q15
    def('5-1__5-1_수학_2단원_기본2__Q15', '기본2', '하', '이해', (rng) => {
      const a = U.pick(rng, [4, 6, 8, 9, 10]);
      const b = U.pick(rng, [6, 9, 12, 15].filter(x => x !== a));
      const L = U.lcm(a, b);
      return {
        type: 'short',
        question: `${a}와 ${b}의 최소공배수를 구하세요.`,
        answer: String(L),
        solution: `${a}의 배수와 ${b}의 배수 중 가장 작은 공통 배수는 ${L}입니다.`
      };
    }),

    // 35. 기본2__Q16
    def('5-1__5-1_수학_2단원_기본2__Q16', '기본2', '중', '추론', (rng) => {
      const pairs = [[6, 8], [8, 12], [6, 10], [9, 12], [8, 10], [10, 15], [12, 15]];
      const [a, b] = U.pick(rng, pairs);
      const limit = U.pick(rng, [100, 120, 150, 200]);
      const L = U.lcm(a, b);
      const ans = Math.floor((limit - 1) / L);
      return {
        type: 'short',
        question: `${limit}보다 작은 자연수 중에서 ${a}와 ${b}의 공배수는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 ${limit}보다 작은 ${L}의 배수는 ${ans}개입니다.`
      };
    }),

    // 36. 기본2__Q17
    def('5-1__5-1_수학_2단원_기본2__Q17', '기본2', '중', '추론', (rng) => {
      const L = U.pick(rng, [6, 8, 9, 12, 14, 15]);
      const good = [L, L * 2, L * 4, L * 6];
      const wrong = L * 5 + 2;
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `어떤 두 수의 최소공배수가 ${L}일 때, 이 두 수의 공배수가 아닌 수를 찾아보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `공배수는 ${L}의 배수여야 합니다. ${wrong}은 ${L}로 나누어떨어지지 않으므로 공배수가 아닙니다.`
      };
    }),

    // 37. 기본2__Q18
    def('5-1__5-1_수학_2단원_기본2__Q18', '기본2', '중', '이해', (rng) => {
      const c1 = U.pick(rng, [2, 3]);
      const c2 = U.pick(rng, [5, 7]);
      const extraA = U.pick(rng, [3, 7].filter(x => x !== c2));
      const extraB = U.pick(rng, [2, 4].filter(x => U.gcd(extraA, x) === 1));
      const A = c1 * c2 * extraA;
      const B = c1 * c2 * extraB;
      const L = U.lcm(A, B);
      const mc = U.makeMc(rng, String(L), [String(U.gcd(A, B)), String(A), String(L * 2), String(L / c1)]);
      return {
        type: 'mc',
        question: `두 수 ㉮와 ㉯의 최소공배수는 얼마인가요?\n㉮ = ${primeFactorStr(A)}\n㉯ = ${primeFactorStr(B)}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉮ = ${A}, ㉯ = ${B}이므로 최소공배수는 ${L}입니다.`
      };
    }),

    // 38. 기본2__Q19
    def('5-1__5-1_수학_2단원_기본2__Q19', '기본2', '상', '문제해결', (rng) => {
      const g = U.pick(rng, [6, 8, 9, 12]);
      const minV = g * 2;
      const maxV = g * U.pick(rng, [5, 7]);
      const mid1 = minV + U.randInt(rng, 5, 11);
      const mid2 = mid1 + U.randInt(rng, 5, 11);
      const mid3 = maxV - U.randInt(rng, 4, 9);
      const arr = U.shuffle(rng, [minV, mid1, mid2, mid3, maxV]);
      const G = U.gcd(minV, maxV);
      const L = U.lcm(minV, maxV);
      const ans = L - G;
      return {
        type: 'short',
        question: `다음 수 중에서 가장 큰 수와 가장 작은 수의 최대공약수와 최소공배수의 차는 얼마인가요?\n${arr.join('   ')}`,
        answer: String(ans),
        solution: `가장 작은 수는 ${minV}, 가장 큰 수는 ${maxV}입니다. 최대공약수는 ${G}, 최소공배수는 ${L}이므로 차는 ${L} - ${G} = ${ans}입니다.`
      };
    }),

    // 39. 기본2__Q20
    def('5-1__5-1_수학_2단원_기본2__Q20', '기본2', '중', '추론', (rng) => {
      const pairs = [[6, 8], [8, 10], [10, 12], [9, 12], [6, 15], [12, 15], [8, 14]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      const mc = U.makeMc(rng, `${L}일`, [`${L - 10}일`, `${L + 10}일`, `${L + 20}일`, `${Math.max(4, L - 20)}일`]);
      return {
        type: 'mc',
        question: `수훈이는 ${a}일마다, 지영이는 ${b}일마다 수영교실에 갑니다. 오늘 두 사람이 같이 수업을 들었다면 다음번에 같이 수업을 듣는 날은 며칠 후인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 ${L}일 후에 다시 함께 수업을 듣습니다.`
      };
    }),

    // 40. 기본3__Q01
    def('5-1__5-1_수학_2단원_기본3__Q01', '기본3', '하', '계산', (rng) => {
      const n = U.pick(rng, [36, 42, 48, 54, 56, 60, 64, 72]);
      const divs = divisors(n).filter(x => x > 1 && x < n);
      const good = U.shuffle(rng, divs).slice(0, 4);
      let wrong = 5;
      for (let c = 3; c < n; c++) if (n % c !== 0) { wrong = c; break; }
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `다음 중에서 ${n}의 약수가 아닌 수를 찾아보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}은 ${wrong}로 나누어떨어지지 않으므로 ${wrong}은 ${n}의 약수가 아닙니다.`
      };
    }),

    // 41. 기본3__Q02
    def('5-1__5-1_수학_2단원_기본3__Q02', '기본3', '하', '이해', (rng) => {
      const d = U.randInt(rng, 3, 9);
      const limit = U.pick(rng, [30, 40, 50, 60]);
      const ans = Math.floor(limit / d);
      return {
        type: 'short',
        question: `1부터 ${limit}까지의 자연수 중에서 ${d}의 배수는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${limit} ÷ ${d}의 몫이 ${ans}이므로 ${d}의 배수는 모두 ${ans}개입니다.`
      };
    }),

    // 42. 기본3__Q03
    def('5-1__5-1_수학_2단원_기본3__Q03', '기본3', '중', '추론', (rng) => {
      const a = U.pick(rng, [2, 3, 4, 5]);
      const b = a * 2;
      const list = U.shuffle(rng, [
        { txt: `${b}의 배수는 모두 ${a}의 배수입니다.`, ok: true },
        { txt: `${a * 3}의 배수는 모두 ${a * 6}의 배수입니다.`, ok: false },
        { txt: `${b * 2}의 약수는 모두 ${b}의 약수입니다.`, ok: false }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[list.findIndex(x => x.ok)];
      return {
        type: 'short',
        question: `다음 중 바른 설명을 찾아 기호를 쓰세요.\n㉠ ${list[0].txt}\n㉡ ${list[1].txt}\n㉢ ${list[2].txt}`,
        answer: ans,
        solution: `${b}는 ${a}의 배수이므로 ${b}의 배수는 모두 ${a}의 배수입니다. 따라서 정답은 ${ans}입니다.`
      };
    }),

    // 43. 기본3__Q04
    def('5-1__5-1_수학_2단원_기본3__Q04', '기본3', '중', '추론', (rng) => {
      const interval = U.pick(rng, [10, 12, 15, 20]);
      const hours = U.pick(rng, [1, 2]);
      const ans = (60 * hours) / interval + 1;
      const mc = U.makeMc(rng, `${ans}번`, [`${ans - 2}번`, `${ans - 1}번`, `${ans + 1}번`, `${ans + 2}번`]);
      return {
        type: 'mc',
        question: `미술관에 가는 셔틀버스는 오전 10시부터 ${interval}분 간격으로 출발합니다. ${hours === 1 ? '오전 11시' : '낮 12시'}까지 버스는 모두 몇 번 출발할까요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `전체 시간은 ${60 * hours}분이고 첫 출발을 포함하므로 ${60 * hours} ÷ ${interval} + 1 = ${ans}(번)입니다.`
      };
    }),

    // 44. 기본3__Q05
    def('5-1__5-1_수학_2단원_기본3__Q05', '기본3', '하', '이해', (rng) => {
      const a = U.randInt(rng, 4, 9);
      const b = U.randInt(rng, 6, 13);
      const p = a * b;
      const askBat = U.randInt(rng, 0, 1) === 1;
      return {
        type: 'short',
        question: askBat
          ? `${a} × ${b} = ${p}에서 ${U.josa(p, '은/는')} ${a}와 ${b}의 무엇인가요? (두 글자로 쓰세요.)`
          : `${a} × ${b} = ${p}에서 ${a}와 ${b}는 ${p}의 무엇인가요? (두 글자로 쓰세요.)`,
        answer: askBat ? '배수' : '약수',
        solution: `${a} × ${b} = ${p}에서 ${p}는 ${a}와 ${b}의 배수이고, ${a}와 ${b}는 ${p}의 약수입니다.`
      };
    }),

    // 45. 기본3__Q06 (IMG_0372, 0373: NUM_CARDS)
    def('5-1__5-1_수학_2단원_기본3__Q06', '기본3', '상', '문제해결', (rng) => {
      const left = U.pick(rng, [3, 4, 6, 7, 8, 9]);
      const tens = U.randInt(rng, 2, 8);
      const valid = [];
      for (let d = 0; d <= 9; d++) if ((tens * 10 + d) % left === 0) valid.push(d);
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: String(left) }),
        PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: `${tens}□` })
      ], 20);
      return {
        type: 'short',
        question: '오른쪽 두 자리 수가 왼쪽 수의 배수일 때, □ 안에 들어갈 수 있는 한 자리 수(0~9)는 모두 몇 개인가요? (숫자만 쓰세요.)',
        answer: String(valid.length),
        solution: `${tens}0부터 ${tens}9까지의 수 중 ${left}의 배수는 ${valid.map(d => tens * 10 + d).join(', ')}이므로 □ 안에 들어갈 수 있는 수는 ${valid.join(', ')}로 모두 ${valid.length}개입니다.`,
        svg
      };
    }),

    // 46. 기본3__Q07
    def('5-1__5-1_수학_2단원_기본3__Q07', '기본3', '중', '이해', (rng) => {
      const a = U.randInt(rng, 4, 9);
      const b = U.randInt(rng, 4, 9);
      const p = a * b;
      const correct = `${b}와 ${p}는 약수와 배수의 관계입니다.`;
      const mc = U.makeMc(rng, correct, [
        `${U.josa(a, '은/는')} ${p}의 배수입니다.`,
        `${U.josa(b, '은/는')} ${p}의 배수입니다.`,
        `${U.josa(p, '은/는')} ${a}의 약수입니다.`,
        `${U.josa(p, '은/는')} ${b}의 약수입니다.`
      ]);
      return {
        type: 'mc',
        question: `곱셈식 ${a} × ${b} = ${p}에 대한 설명으로 옳은 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${b}는 ${p}의 약수이고 ${p}는 ${b}의 배수이므로 두 수는 약수와 배수의 관계입니다.`
      };
    }),

    // 47. 기본3__Q08
    def('5-1__5-1_수학_2단원_기본3__Q08', '기본3', '중', '추론', (rng) => {
      const pairs = [[4, 6], [6, 8], [4, 9], [6, 9], [8, 12], [6, 10]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      const ans = L * U.randInt(rng, 2, 5);
      const wrongs = [ans - 10, ans + 10, ans + 20, ans + 4].filter(x => x > 0 && x % L !== 0);
      const mc = U.makeMc(rng, String(ans), wrongs.map(String));
      return {
        type: 'mc',
        question: `□ 안에 공통으로 들어갈 수 있는 수를 찾아보세요.\n· ${a}와 ${b}는 □의 약수입니다.\n· □는 ${a}와 ${b}의 배수입니다.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `□는 ${a}와 ${b}의 공배수인 ${L}의 배수여야 하므로 알맞은 수는 ${ans}입니다.`
      };
    }),

    // 48. 기본3__Q09
    def('5-1__5-1_수학_2단원_기본3__Q09', '기본3', '중', '계산', (rng) => {
      const g = U.pick(rng, [4, 6, 8, 9, 12]);
      const a = g * 2, b = g * 3;
      return {
        type: 'short',
        question: `${a}와 ${b}의 공약수는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(divisors(g).length),
        solution: `${a}와 ${b}의 최대공약수는 ${g}이고 공약수는 ${divisors(g).join(', ')}로 모두 ${divisors(g).length}개입니다.`
      };
    }),

    // 49. 기본3__Q10
    def('5-1__5-1_수학_2단원_기본3__Q10', '기본3', '중', '추론', (rng) => {
      const g = U.pick(rng, [24, 30, 36, 42, 48, 54]);
      const divs = divisors(g).filter(x => x > 1 && x < g);
      const good = U.shuffle(rng, divs).slice(0, 4);
      let wrong = 5;
      for (let c = 4; c < g; c++) if (g % c !== 0) { wrong = c; break; }
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `두 수의 최대공약수가 ${g}일 때, 이 두 수의 공약수가 아닌 수를 찾아보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${wrong}은 최대공약수 ${g}의 약수가 아니므로 공약수가 아닙니다.`
      };
    }),

    // 50. 기본3__Q11
    def('5-1__5-1_수학_2단원_기본3__Q11', '기본3', '상', '문제해결', (rng) => {
      const g = U.pick(rng, [8, 12, 14, 15, 16, 18, 20]);
      const k1 = U.pick(rng, [3, 5]);
      const k2 = U.pick(rng, [4, 6, 7].filter(x => U.gcd(k1, x) === 1));
      const a = g * k1, b = g * k2;
      const divs = divisors(g);
      const sum = divs.reduce((s, v) => s + v, 0);
      return {
        type: 'short',
        question: `${a}와 ${b}의 공약수의 합은 얼마인가요?`,
        answer: String(sum),
        solution: `${a}와 ${b}의 최대공약수는 ${g}이므로 공약수는 ${divs.join(', ')}이고, 합은 ${sum}입니다.`
      };
    }),

    // 51. 기본3__Q12
    def('5-1__5-1_수학_2단원_기본3__Q12', '기본3', '하', '이해', (rng) => {
      const g = U.pick(rng, [12, 15, 18, 20, 24, 30]);
      const a = g * 2, b = g * 3;
      return {
        type: 'short',
        question: `두 수의 곱셈식을 보고 ${a}와 ${b}의 최대공약수를 구하세요.\n${a} = ${primeFactorStr(a)}\n${b} = ${primeFactorStr(b)}`,
        answer: String(g),
        solution: `공통으로 들어 있는 수의 곱은 ${primeFactorStr(g)} = ${g}이므로 최대공약수는 ${g}입니다.`
      };
    }),

    // 52. 기본3__Q13
    def('5-1__5-1_수학_2단원_기본3__Q13', '기본3', '중', '계산', (rng) => {
      const g1 = U.pick(rng, [6, 8, 9, 10]);
      const g2 = g1 + U.pick(rng, [3, 4, 6]);
      const pairs = U.shuffle(rng, [
        { a: g1 * 2, b: g1 * 5, g: g1 },
        { a: g2 * 3, b: g2 * 4, g: g2 }
      ]);
      const ans = pairs[0].g > pairs[1].g ? '㉠' : '㉡';
      return {
        type: 'short',
        question: `두 수의 최대공약수가 더 큰 쪽의 기호를 쓰세요.\n㉠ (${pairs[0].a}, ${pairs[0].b})\n㉡ (${pairs[1].a}, ${pairs[1].b})`,
        answer: ans,
        solution: `㉠의 최대공약수는 ${pairs[0].g}, ㉡의 최대공약수는 ${pairs[1].g}이므로 더 큰 쪽은 ${ans}입니다.`
      };
    }),

    // 53. 기본3__Q14
    def('5-1__5-1_수학_2단원_기본3__Q14', '기본3', '중', '추론', (rng) => {
      const g = U.pick(rng, [6, 7, 8, 9, 12, 14]);
      const k1 = U.pick(rng, [3, 4, 5]);
      const k2 = U.pick(rng, [5, 7, 8].filter(x => U.gcd(k1, x) === 1));
      const w = g * k1, h = g * k2;
      const mc = U.makeMc(rng, `${g} cm`, [`${g - 2} cm`, `${g - 1} cm`, `${g + 1} cm`, `${g + 3} cm`]);
      return {
        type: 'mc',
        question: `가로가 ${w} cm, 세로가 ${h} cm인 직사각형 모양의 종이를 남는 부분 없이 크기가 같은 정사각형 모양으로 자르려고 합니다. 가장 큰 정사각형으로 자르려면 한 변을 몇 cm로 해야 할까요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${w}와 ${h}의 최대공약수가 ${g}이므로 정사각형의 한 변은 ${g} cm입니다.`
      };
    }),

    // 54. 기본3__Q15
    def('5-1__5-1_수학_2단원_기본3__Q15', '기본3', '중', '계산', (rng) => {
      const pairs = [[4, 14], [6, 14], [8, 12], [6, 15], [9, 12], [10, 14]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      const correct = `${L}, ${L * 2}, ${L * 3}`;
      const mc = U.makeMc(rng, correct, [
        `${L}, ${L + a}, ${L + b}`,
        `${L * 2}, ${L * 3}, ${L * 4}`,
        `${a * b}, ${a * b * 2}, ${a * b * 3}`,
        `${L - 2}, ${L * 2 - 2}, ${L * 3 - 2}`
      ]);
      return {
        type: 'mc',
        question: `두 수 ${a}와 ${b}의 공배수를 가장 작은 것부터 3개 바르게 쓴 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 공배수는 ${correct}입니다.`
      };
    }),

    // 55. 기본3__Q16
    def('5-1__5-1_수학_2단원_기본3__Q16', '기본3', '하', '이해', (rng) => {
      const pairs = [[4, 6], [6, 8], [4, 10], [6, 9], [8, 12]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      return {
        type: 'short',
        question: `${a}와 ${b}의 공배수를 작은 수부터 차례대로 쓸 때 3번째 공배수는 얼마인가요?\n${L}, ${L * 2}, □, ……`,
        answer: String(L * 3),
        solution: `공배수는 최소공배수 ${L}의 배수이므로 3번째 공배수는 ${L} × 3 = ${L * 3}입니다.`
      };
    }),

    // 56. 기본3__Q17
    def('5-1__5-1_수학_2단원_기본3__Q17', '기본3', '중', '추론', (rng) => {
      const L = U.pick(rng, [14, 16, 18, 22, 24, 26]);
      const good = [L, L * 2, L * 3, L * 4];
      const wrong = Math.floor(L * 1.5);
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `어떤 두 수의 최소공배수가 ${L}일 때, 이 두 수의 공배수가 아닌 수는 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${wrong}은 ${L}의 배수가 아니므로 두 수의 공배수가 아닙니다.`
      };
    }),

    // 57. 기본3__Q18
    def('5-1__5-1_수학_2단원_기본3__Q18', '기본3', '중', '계산', (rng) => {
      const g = U.pick(rng, [10, 12, 14, 15, 18]);
      const k1 = 2, k2 = U.pick(rng, [3, 5, 7]);
      const a = g * k1, b = g * k2;
      const ans = g * k1 * k2;
      return {
        type: 'short',
        question: `공약수로 나누어 ${a}와 ${b}의 최소공배수를 구하면 얼마인가요?`,
        answer: String(ans),
        solution: `최대공약수가 ${g}, 몫이 ${k1}과 ${k2}이므로 최소공배수는 ${g} × ${k1} × ${k2} = ${ans}입니다.`
      };
    }),

    // 58. 기본3__Q19
    def('5-1__5-1_수학_2단원_기본3__Q19', '기본3', '중', '계산', (rng) => {
      const pairs = [[15, 20], [8, 12], [12, 16], [10, 18], [14, 21], [12, 15]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      const mc = U.makeMc(rng, String(L), [String(L / 2), String(L + 12), String(L * 2), String(U.gcd(a, b))]);
      return {
        type: 'mc',
        question: `두 수 ${a}와 ${b}의 최소공배수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최소공배수는 ${L}입니다.`
      };
    }),

    // 59. 기본3__Q20
    def('5-1__5-1_수학_2단원_기본3__Q20', '기본3', '상', '문제해결', (rng) => {
      const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
      const startIdx = U.randInt(rng, 0, 6);
      const a = U.pick(rng, [3, 4, 5, 6]);
      const b = U.pick(rng, [4, 5, 6, 7, 8].filter(x => x !== a));
      const L = U.lcm(a, b);
      const ansDay = days[(startIdx + L) % 7];
      return {
        type: 'short',
        question: `지연이는 ${a}일마다, 성환이는 ${b}일마다 도서관에 갑니다. ${days[startIdx]}인 오늘 두 사람이 도서관에서 만났다면, 다음번에 두 사람이 만나는 날은 무슨 요일인가요?`,
        answer: ansDay,
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 ${L}일 후에 다시 만납니다. ${L} ÷ 7의 나머지는 ${L % 7}이므로 ${days[startIdx]}에서 ${L % 7}일 뒤인 ${ansDay}입니다.`
      };
    }),

    // 60. 기본4__Q01
    def('5-1__5-1_수학_2단원_기본4__Q01', '기본4', '하', '계산', (rng) => {
      const n = U.pick(rng, [30, 36, 40, 45, 48, 54, 60]);
      const divs = divisors(n);
      const good = U.shuffle(rng, divs).slice(0, 4);
      let wrong = 7;
      for (let c = 3; c < n; c++) if (n % c !== 0) { wrong = c; break; }
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `다음 중 ${n}의 약수가 아닌 수는 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}은 ${wrong}로 나누어떨어지지 않으므로 ${wrong}은 약수가 아닙니다.`
      };
    }),

    // 61. 기본4__Q02
    def('5-1__5-1_수학_2단원_기본4__Q02', '기본4', '중', '추론', (rng) => {
      const d = U.pick(rng, [4, 5, 6, 7, 8]);
      const lo = U.randInt(rng, 40, 75);
      const hi = lo + U.randInt(rng, 22, 42);
      const cnt = Math.floor(hi / d) - Math.floor((lo - 1) / d);
      const mc = U.makeMc(rng, `${cnt}개`, [`${cnt - 1}개`, `${cnt + 1}개`, `${cnt + 2}개`, `${Math.max(1, cnt - 2)}개`]);
      return {
        type: 'mc',
        question: `${lo}부터 ${hi}까지의 자연수 중에서 ${d}의 배수는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${lo}부터 ${hi}까지의 ${d}의 배수는 모두 ${cnt}개입니다.`
      };
    }),

    // 62. 기본4__Q03
    def('5-1__5-1_수학_2단원_기본4__Q03', '기본4', '하', '이해', (rng) => {
      const a = U.pick(rng, [3, 4, 5, 6]);
      const n = a * a * 2;
      const wrong = `${U.josa(n, '은/는')} ${a}의 약수입니다.`;
      const mc = U.makeMc(rng, wrong, [
        `${U.josa(n, '은/는')} ${a}의 배수입니다.`,
        `${U.josa(n, '은/는')} ${n}의 약수입니다.`,
        `1은 ${n}의 약수입니다.`,
        `${a * 2}는 ${n}의 약수입니다.`
      ]);
      return {
        type: 'mc',
        question: `${n}의 약수와 배수에 대한 설명 중 틀린 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}은 ${a}보다 큰 배수이므로 ${a}의 약수가 아닙니다.`
      };
    }),

    // 63. 기본4__Q04
    def('5-1__5-1_수학_2단원_기본4__Q04', '기본4', '중', '이해', (rng) => {
      const a = U.randInt(rng, 4, 9);
      let b = U.randInt(rng, 5, 9);
      if (b === a) b = a === 9 ? 7 : a + 1;
      const p = a * b;
      const swap = U.randInt(rng, 0, 1) === 1;
      const rightName = swap ? '대영' : '연정';
      const s1 = swap
        ? `대영: ${p}는 ${a}의 배수이고 ${b}의 배수입니다.`
        : `대영: ${a}는 ${p}의 약수이고 ${b}는 ${p}의 배수입니다.`;
      const s2 = swap
        ? `연정: ${a}는 ${p}의 약수이고 ${b}는 ${p}의 배수입니다.`
        : `연정: ${p}는 ${a}의 배수이고 ${b}의 배수입니다.`;
      return {
        type: 'short',
        question: `${a} × ${b} = ${p}를 보고 바르게 이야기한 학생의 이름을 쓰세요.\n${s1}\n${s2}`,
        answer: rightName,
        solution: `${p}는 ${a}와 ${b}의 배수이므로 바르게 이야기한 학생은 ${rightName}입니다.`
      };
    }),

    // 64. 기본4__Q05
    def('5-1__5-1_수학_2단원_기본4__Q05', '기본4', '하', '계산', (rng) => {
      const g = U.pick(rng, [8, 12, 16, 18, 20]);
      const a = g * 3, b = g * 5;
      const divs = divisors(g);
      const correct = divs.join(', ');
      const mc = U.makeMc(rng, correct, [
        divs.slice(0, -1).join(', '),
        [...divs, g * 2].join(', '),
        [1, 2, 3, g].filter((v, i, arr) => arr.indexOf(v) === i).join(', '),
        [1, g].join(', ')
      ]);
      return {
        type: 'mc',
        question: `${a}와 ${b}의 공약수를 모두 바르게 구한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최대공약수는 ${g}이므로 공약수는 ${correct}입니다.`
      };
    }),

    // 65. 기본4__Q06
    def('5-1__5-1_수학_2단원_기본4__Q06', '기본4', '상', '문제해결', (rng) => {
      const g = U.pick(rng, [21, 26, 33, 34, 35, 39, 46, 51, 55, 57]);
      const divs = divisors(g);
      const sum = divs.reduce((s, v) => s + v, 0);
      return {
        type: 'short',
        question: `최대공약수가 ${g}인 두 수의 공약수의 합은 얼마인가요?`,
        answer: String(sum),
        solution: `공약수는 최대공약수 ${g}의 약수인 ${divs.join(', ')}이므로 합은 ${sum}입니다.`
      };
    }),

    // 66. 기본4__Q07
    def('5-1__5-1_수학_2단원_기본4__Q07', '기본4', '중', '계산', (rng) => {
      const p1 = U.pick(rng, [2, 3]);
      const p2 = U.pick(rng, [5, 7]);
      const g = p1 * p2;
      const q1 = U.pick(rng, [4, 6]);
      const q2 = U.pick(rng, [5, 7, 9].filter(x => U.gcd(q1, x) === 1));
      const a = g * q1, b = g * q2;
      return {
        type: 'short',
        question: `두 수 ${a}와 ${b}의 최대공약수를 구하세요.`,
        answer: String(g),
        solution: `${a}와 ${b}를 ${p1}과 ${p2}로 차례로 나누면 최대공약수는 ${p1} × ${p2} = ${g}입니다.`
      };
    }),

    // 67. 기본4__Q08
    def('5-1__5-1_수학_2단원_기본4__Q08', '기본4', '중', '계산', (rng) => {
      const pairs = [[6, 15], [14, 42], [8, 20], [10, 25], [12, 18], [9, 15]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      const correct = `${L}, ${L * 2}, ${L * 3}`;
      const mc = U.makeMc(rng, correct, [
        `${L}, ${L + a}, ${L + b}`,
        `${L * 2}, ${L * 4}, ${L * 6}`,
        `${a}, ${b}, ${L}`,
        `${L + 5}, ${L * 2 + 5}, ${L * 3 + 5}`
      ]);
      return {
        type: 'mc',
        question: `${a}와 ${b}의 공배수를 가장 작은 수부터 3개 바르게 구한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 공배수는 ${correct}입니다.`
      };
    }),

    // 68. 기본4__Q09
    def('5-1__5-1_수학_2단원_기본4__Q09', '기본4', '중', '이해', (rng) => {
      const pairs = [[10, 15], [6, 9], [8, 12], [12, 18], [14, 21]];
      const [a, b] = U.pick(rng, pairs);
      const L = U.lcm(a, b);
      const list = U.shuffle(rng, [
        { txt: `${a}와 ${b}의 공배수는 셀 수 없이 많습니다.`, bad: false },
        { txt: `${a}와 ${b}의 공배수 중에서 가장 작은 수는 ${L * 2}입니다.`, bad: true },
        { txt: `${a}와 ${b}의 공배수는 ${L}의 배수와 같습니다.`, bad: false }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[list.findIndex(x => x.bad)];
      return {
        type: 'short',
        question: `${a}와 ${b}의 공배수에 대한 설명으로 잘못된 것을 찾아 기호를 쓰세요.\n㉠ ${list[0].txt}\n㉡ ${list[1].txt}\n㉢ ${list[2].txt}`,
        answer: ans,
        solution: `${a}와 ${b}의 최소공배수는 ${L}이므로 가장 작은 공배수가 ${L * 2}라고 한 ${ans}이 잘못되었습니다.`
      };
    }),

    // 69. 기본4__Q10
    def('5-1__5-1_수학_2단원_기본4__Q10', '기본4', '상', '문제해결', (rng) => {
      const pairs = [[3, 5], [4, 6], [5, 6], [4, 5], [6, 8], [6, 10]];
      const [a, b] = U.pick(rng, pairs);
      const hours = U.pick(rng, [2, 3]);
      const L = U.lcm(a, b);
      const ans = Math.floor((60 * hours) / L) + 1;
      return {
        type: 'short',
        question: `어느 지하철역에서 A 방향으로 ${a}분마다, B 방향으로 ${b}분마다 열차가 출발합니다. 오후 2시에 두 열차가 동시에 출발했다면 오후 2시부터 오후 ${2 + hours}시까지 동시에 출발하는 횟수는 모두 몇 번인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${a}와 ${b}의 최소공배수는 ${L}분입니다. ${hours}시간(${60 * hours}분) 동안 오후 2시 출발을 포함해 ${60 * hours} ÷ ${L}의 몫 ${Math.floor((60 * hours) / L)}에 1을 더해 모두 ${ans}번입니다.`
      };
    })
  ];

  const mod = { unit: UNIT, unit_name: UNIT_NAME, items };
  global.G5_UNIT2 = mod;
  
})(typeof window !== 'undefined' ? window : globalThis);


// === unit3_규칙과_대응.js ===
(function (global) {
  'use strict';

  const U = global.G5_MATH_UTIL;
  const PT = global.G5_PT_ADAPTER;

  const UNIT = 3;
  const UNIT_NAME = '규칙과 대응';

  function def(id, level, diff, behavior, fn) {
    return {
      id,
      unit: UNIT,
      unit_name: UNIT_NAME,
      difficulty: U.mapDifficulty(level, diff, behavior),
      generate: function (seed) {
        const rng = U.itemRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          unit_name: UNIT_NAME,
          difficulty: U.mapDifficulty(level, diff, behavior),
          type: res.type,
          question: res.question,
          choices: res.type === 'mc' ? res.choices : undefined,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const items = [
    // 01. 기본1__Q01
    def('5-1__5-1_수학_3단원_기본1__Q01', '기본1', '하', '이해', (rng) => {
      const legs = U.pick(rng, [6, 8, 10]);
      const animal = legs === 8 ? '문어' : (legs === 6 ? '곤충' : '오징어');
      const k = U.randInt(rng, 3, 7);
      const ans = legs * k;
      return {
        type: 'short',
        question: `${animal} 한 마리의 다리는 ${legs}개입니다. ${animal}가 ${k}마리일 때 다리는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `다리의 수는 ${animal}의 수의 ${legs}배이므로 ${k} × ${legs} = ${ans}(개)입니다.`
      };
    }),

    // 02. 기본1__Q02
    def('5-1__5-1_수학_3단원_기본1__Q02', '기본1', '중', '계산', (rng) => {
      const k = U.randInt(rng, 5, 11);
      const ans = k * 8;
      const mc = U.makeMc(rng, `${ans}개`, [`${ans - 8}개`, `${ans - 4}개`, `${ans + 4}개`, `${ans + 8}개`]);
      return {
        type: 'mc',
        question: `문어 한 마리의 다리는 8개입니다. 문어가 ${k}마리일 때, 다리의 수는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${k} × 8 = ${ans}(개)입니다.`
      };
    }),

    // 03. 기본1__Q03
    def('5-1__5-1_수학_3단원_기본1__Q03', '기본1', '하', '이해', (rng) => {
      const mult = U.pick(rng, [4, 6, 8]);
      const pair = mult === 8 ? ['문어의 수', '다리의 수'] : (mult === 6 ? ['개미의 수', '다리의 수'] : ['자동차의 수', '바퀴의 수']);
      const swap = U.randInt(rng, 0, 1) === 1;
      const right = `${U.josa(pair[1], '은/는')} ${pair[0]}의 ${mult}배입니다.`;
      const wrong = `${U.josa(pair[0], '은/는')} ${pair[1]}의 ${mult}배입니다.`;
      const ans = swap ? '㉠' : '㉡';
      return {
        type: 'short',
        question: `${pair[0]}와 ${pair[1]} 사이의 대응 관계를 바르게 말한 것의 기호를 쓰세요.\n㉠ ${swap ? right : wrong}\n㉡ ${swap ? wrong : right}`,
        answer: ans,
        solution: `${right} 따라서 바르게 말한 것은 ${ans}입니다.`
      };
    }),

    // 04. 기본1__Q04
    def('5-1__5-1_수학_3단원_기본1__Q04', '기본1', '하', '이해', (rng) => {
      const wheels = U.pick(rng, [2, 3, 4]);
      const name = wheels === 2 ? '자전거' : (wheels === 3 ? '세발자전거' : '자동차');
      const n = U.randInt(rng, 4, 12);
      const ans = wheels * n;
      return {
        type: 'short',
        question: `${name} 1대의 바퀴는 ${wheels}개입니다. ${name}가 ${n}대일 때 바퀴는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${n} × ${wheels} = ${ans}(개)입니다.`
      };
    }),

    // 05. 기본1__Q05
    def('5-1__5-1_수학_3단원_기본1__Q05', '기본1', '하', '이해', (rng) => {
      const wheels = U.pick(rng, [2, 3, 4, 6]);
      const obj = wheels === 2 ? '자전거' : (wheels === 3 ? '세발자전거' : (wheels === 4 ? '승용차' : '트럭'));
      return {
        type: 'short',
        question: `${obj} 한 대의 바퀴가 ${wheels}개일 때, □ 안에 알맞은 수를 써넣으세요.\n(${obj}의 수) × □ = (바퀴의 수)`,
        answer: String(wheels),
        solution: `${obj} 1대당 바퀴가 ${wheels}개이므로 □ 안에 알맞은 수는 ${wheels}입니다.`
      };
    }),

    // 06. 기본1__Q07
    def('5-1__5-1_수학_3단원_기본1__Q07', '기본1', '중', '추론', (rng) => {
      const birth = U.randInt(rng, 2005, 2016);
      const y1 = birth + 11;
      const y2 = birth + 12;
      return {
        type: 'short',
        question: `${y1}년에 현수의 나이가 11살, ${y2}년에 12살이었습니다. 연도를 ★, 현수의 나이를 ♡라고 할 때, □ 안에 알맞은 수를 써넣으세요.\n★ - □ = ♡`,
        answer: String(birth),
        solution: `${y1} - 11 = ${birth}이므로 ★ - ${birth} = ♡입니다.`
      };
    }),

    // 07. 기본1__Q08
    def('5-1__5-1_수학_3단원_기본1__Q08', '기본1', '중', '이해', (rng) => {
      const speed = U.randInt(rng, 15, 28);
      const t = U.randInt(rng, 3, 7);
      const ans = speed * t;
      return {
        type: 'short',
        question: `지하철은 1초에 ${speed} m를 이동합니다. ${t}초 동안 이동한 거리는 몇 m인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `이동 거리는 걸린 시간의 ${speed}배이므로 ${speed} × ${t} = ${ans}(m)입니다.`
      };
    }),

    // 08. 기본1__Q09
    def('5-1__5-1_수학_3단원_기본1__Q09', '기본1', '상', '문제해결', (rng) => {
      const speed = U.randInt(rng, 16, 26);
      const sec = U.randInt(rng, 18, 42);
      const dist = speed * sec;
      return {
        type: 'short',
        question: `지하철은 1초에 ${speed} m를 일정하게 이동합니다. 이동 거리가 ${dist} m일 때 걸린 시간은 몇 초인가요? (숫자만 쓰세요.)`,
        answer: String(sec),
        solution: `(걸린 시간) = (이동 거리) ÷ ${speed}이므로 ${dist} ÷ ${speed} = ${sec}(초)입니다.`
      };
    }),

    // 09. 기본1__Q10
    def('5-1__5-1_수학_3단원_기본1__Q10', '기본1', '중', '추론', (rng) => {
      const sides = U.pick(rng, [3, 4, 5, 6]);
      const shape = sides === 3 ? '삼각형' : (sides === 4 ? '사각형' : (sides === 5 ? '오각형' : '육각형'));
      const correct = `★ × ${sides} = ♡`;
      const mc = U.makeMc(rng, correct, [
        `★ + ${sides} = ♡`,
        `♡ - ${sides} = ★`,
        `★ ÷ ${sides} = ♡`,
        `♡ × ${sides} = ★`
      ]);
      return {
        type: 'mc',
        question: `${shape}의 수를 ★, ${shape}의 변의 수를 ♡라고 할 때 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${shape} 1개의 변은 ${sides}개이므로 변의 수(♡)는 ${shape}의 수(★)의 ${sides}배인 ${correct}입니다.`
      };
    }),

    // 10. 기본1__Q11
    def('5-1__5-1_수학_3단원_기본1__Q11', '기본1', '중', '추론', (rng) => {
      const legs = U.pick(rng, [6, 8]);
      const bug = legs === 8 ? '거미' : '무당벌레';
      const correct = `■ ÷ ${legs} = ●`;
      const mc = U.makeMc(rng, correct, [
        `● ÷ ${legs} = ■`,
        `● + ${legs} = ■`,
        `■ - ${legs} = ●`,
        `■ × ${legs} = ●`
      ]);
      return {
        type: 'mc',
        question: `${bug} 한 마리의 다리 수는 ${legs}개입니다. ${bug}의 수를 ●, 다리 수를 ■라고 할 때 두 양 사이의 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `● × ${legs} = ■이므로 나눗셈으로 나타내면 ${correct}입니다.`
      };
    }),

    // 11. 기본1__Q12
    def('5-1__5-1_수학_3단원_기본1__Q12', '기본1', '중', '이해', (rng) => {
      const perBox = U.randInt(rng, 5, 11);
      const boxes = U.randInt(rng, 4, 9);
      const ans = perBox * boxes;
      return {
        type: 'short',
        question: `참외를 한 상자에 ${perBox}개씩 넣어 포장하려고 합니다. 상자가 ${boxes}상자일 때 참외는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `(참외의 수) = (상자의 수) × ${perBox} = ${boxes} × ${perBox} = ${ans}(개)입니다.`
      };
    }),

    // 12. 기본1__Q14
    def('5-1__5-1_수학_3단원_기본1__Q14', '기본1', '중', '추론', (rng) => {
      const perBox = U.randInt(rng, 6, 12);
      const list = U.shuffle(rng, [
        { expr: `■ - ${perBox * 2} = ●`, ok: false },
        { expr: `■ - ${perBox} = ●`, ok: false },
        { expr: `■ ÷ ${perBox * 2} = ●`, ok: false },
        { expr: `■ ÷ ${perBox} = ●`, ok: true }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[list.findIndex(x => x.ok)];
      return {
        type: 'short',
        question: `참외를 한 상자에 ${perBox}개씩 포장할 때, 상자의 수를 ●, 참외의 수를 ■라고 하면 대응 관계를 바르게 나타낸 식의 기호는 무엇인가요?\n㉠ ${list[0].expr}   ㉡ ${list[1].expr}\n㉢ ${list[2].expr}   ㉣ ${list[3].expr}`,
        answer: ans,
        solution: `참외의 수를 ${perBox}로 나누면 상자의 수가 되므로 ■ ÷ ${perBox} = ●인 ${ans}입니다.`
      };
    }),

    // 13. 기본1__Q15 (IMG_0374 UNIQUE/B: SEQ_PATTERNS lTiles)
    def('5-1__5-1_수학_3단원_기본1__Q15', '기본1', '상', '문제해결', (rng) => {
      const steps = U.pick(rng, [3, 4]);
      const target = U.randInt(rng, 8, 22);
      // lTiles: step k has 2*(k+1) - 1 = 2k + 1 tiles
      const ans = 2 * target + 1;
      const palette = U.pick(rng, [
        ['#a855f7', '#f472b6', '#34d399', '#38bdf8'],
        ['#fb923c', '#facc15', '#4ade80', '#60a5fa']
      ]);
      const tileFill = U.pick(rng, ['#38bdf8', '#fde047', '#6ee7b7']);
      const svg = PT.renderTemplate('TPL_G5_B4_07_SEQ_PATTERNS', {
        mode: 'lTiles',
        steps,
        colors: palette,
        tileFill
      });
      return {
        type: 'short',
        question: `그림과 같이 배열 순서에 맞게 사각형 조각을 규칙적으로 놓고 있습니다. 배열 순서가 ${target}일 때 놓인 사각형 조각은 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `배열 순서가 1, 2, 3, …일 때 조각 수는 3, 5, 7, …이므로 (조각 수) = (배열 순서) × 2 + 1입니다. 따라서 ${target} × 2 + 1 = ${ans}(개)입니다.`,
        svg
      };
    }),

    // 14. 기본1__Q16
    def('5-1__5-1_수학_3단원_기본1__Q16', '기본1', '하', '이해', (rng) => {
      const mult = U.randInt(rng, 2, 5);
      const step = U.randInt(rng, 4, 9);
      const ans = mult * step;
      return {
        type: 'short',
        question: `배열 순서가 1, 2, 3, 4일 때 사각형 조각의 수가 ${mult}, ${mult * 2}, ${mult * 3}, ${mult * 4}개입니다. 배열 순서가 ${step}일 때 사각형 조각은 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `조각의 수는 배열 순서의 ${mult}배이므로 ${step} × ${mult} = ${ans}(개)입니다.`
      };
    }),

    // 15. 기본1__Q17
    def('5-1__5-1_수학_3단원_기본1__Q17', '기본1', '중', '추론', (rng) => {
      const mult = U.randInt(rng, 2, 6);
      const correct = `▲ × ${mult} = ☆`;
      const mc = U.makeMc(rng, correct, [
        `▲ + ${mult} = ☆`,
        `▲ - ${mult} = ☆`,
        `☆ × ${mult} = ▲`,
        `▲ ÷ ${mult} = ☆`
      ]);
      return {
        type: 'mc',
        question: `배열 순서(▲)가 1씩 늘어날 때마다 조각의 수(☆)가 ${mult}개씩 늘어나는 정비례 대응 관계(1일 때 ${mult}개)를 식으로 바르게 나타낸 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `배열 순서에 ${mult}를 곱하면 조각의 수가 되므로 ${correct}입니다.`
      };
    }),

    // 16. 기본1__Q18
    def('5-1__5-1_수학_3단원_기본1__Q18', '기본1', '상', '문제해결', (rng) => {
      const mult = U.randInt(rng, 2, 5);
      const step = U.randInt(rng, 18, 36);
      const ans = mult * step;
      return {
        type: 'short',
        question: `배열 순서에 ${mult}를 곱하면 사각형 조각의 수와 같습니다. 배열 순서가 ${step}이면 사각형 조각의 수는 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${step} × ${mult} = ${ans}(개)입니다.`
      };
    }),

    // 17. 기본1__Q19
    def('5-1__5-1_수학_3단원_기본1__Q19', '기본1', '중', '추론', (rng) => {
      const perTable = U.pick(rng, [4, 6]);
      const tables = U.randInt(rng, 10, 22);
      const chairs = perTable * tables;
      const mc = U.makeMc(rng, `${tables}개`, [`${tables - 2}개`, `${tables - 1}개`, `${tables + 1}개`, `${tables + 2}개`]);
      return {
        type: 'mc',
        question: `어느 식당에서 탁자 1개에 의자를 ${perTable}개씩 놓으려고 합니다. 의자 ${chairs}개를 놓으려면 탁자는 몇 개 필요한가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(탁자의 수) = (의자의 수) ÷ ${perTable} = ${chairs} ÷ ${perTable} = ${tables}(개)입니다.`
      };
    }),

    // 18. 기본1__Q20
    def('5-1__5-1_수학_3단원_기본1__Q20', '기본1', '상', '문제해결', (rng) => {
      const pieces = U.randInt(rng, 5, 10);
      const minPerCut = U.randInt(rng, 3, 7);
      const cuts = pieces - 1;
      const ans = cuts * minPerCut;
      const mc = U.makeMc(rng, `${ans}분`, [`${pieces * minPerCut}분`, `${(cuts - 1) * minPerCut}분`, `${ans + 2}분`, `${(pieces + 1) * minPerCut}분`]);
      return {
        type: 'mc',
        question: `긴 통나무를 ${pieces}도막으로 자르려고 합니다. 통나무를 한 번 자르는 데 ${minPerCut}분이 걸린다면 쉬지 않고 ${pieces}도막으로 자르는 데 몇 분이 걸리나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${pieces}도막으로 자르려면 ${pieces} - 1 = ${cuts}번 잘라야 하므로 걸리는 시간은 ${cuts} × ${minPerCut} = ${ans}(분)입니다.`
      };
    }),

    // 19. 기본2__Q01
    def('5-1__5-1_수학_3단원_기본2__Q01', '기본2', '하', '이해', (rng) => {
      const cuts = U.randInt(rng, 1, 5);
      const ans = cuts + 1;
      const mc = U.makeMc(rng, `${ans}도막`, [`${cuts}도막`, `${ans + 1}도막`, `${ans + 2}도막`, `${ans + 3}도막`]);
      return {
        type: 'mc',
        question: `긴 리본을 ${cuts}번 자르면 리본은 모두 몇 도막이 되나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `리본 도막의 수는 자른 횟수보다 1 많으므로 ${cuts} + 1 = ${ans}(도막)입니다.`
      };
    }),

    // 20. 기본2__Q02
    def('5-1__5-1_수학_3단원_기본2__Q02', '기본2', '하', '이해', (rng) => {
      const pieces = U.randInt(rng, 3, 9);
      const ans = pieces - 1;
      const mc = U.makeMc(rng, `${ans}번`, [`${Math.max(1, ans - 1)}번`, `${pieces}번`, `${pieces + 1}번`, `${pieces + 2}번`]);
      return {
        type: 'mc',
        question: `긴 리본을 잘라 ${pieces}도막을 만들었다면 모두 몇 번 잘랐나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(자른 횟수) = (도막의 수) - 1 = ${pieces} - 1 = ${ans}(번)입니다.`
      };
    }),

    // 21. 기본2__Q03
    def('5-1__5-1_수학_3단원_기본2__Q03', '기본2', '하', '이해', (rng) => {
      const cuts = U.randInt(rng, 6, 15);
      return {
        type: 'short',
        question: `리본을 1번 자르면 2도막, 2번 자르면 3도막이 됩니다. ${cuts}번 자르면 몇 도막이 되나요? (숫자만 쓰세요.)`,
        answer: String(cuts + 1),
        solution: `${cuts} + 1 = ${cuts + 1}(도막)입니다.`
      };
    }),

    // 22. 기본2__Q04
    def('5-1__5-1_수학_3단원_기본2__Q04', '기본2', '하', '이해', (rng) => {
      const gap = U.randInt(rng, 1, 4);
      const t1 = U.randInt(rng, 2, 5);
      return {
        type: 'short',
        question: `두 양 사이의 대응 관계를 보고 □ 안에 알맞은 수를 써넣으세요.\n(앞의 수: ${t1}, ${t1 + 1}, ${t1 + 2} → 뒤의 수: ${t1 + gap}, ${t1 + 1 + gap}, ${t1 + 2 + gap})\n(앞의 수) + □ = (뒤의 수)`,
        answer: String(gap),
        solution: `뒤의 수는 앞의 수보다 항상 ${gap}만큼 크므로 □ = ${gap}입니다.`
      };
    }),

    // 23. 기본2__Q05
    def('5-1__5-1_수학_3단원_기본2__Q05', '기본2', '중', '이해', (rng) => {
      const rate = U.randInt(rng, 4, 12);
      return {
        type: 'short',
        question: `1분에 ${rate} L의 물이 나오는 수도가 있습니다. □ 안에 알맞은 수를 써넣으세요.\n(물을 받은 시간) × □ = (받은 물의 양)`,
        answer: String(rate),
        solution: `1분에 ${rate} L씩 나오므로 시간에 ${rate}를 곱하면 물의 양이 됩니다.`
      };
    }),

    // 24. 기본2__Q06
    def('5-1__5-1_수학_3단원_기본2__Q06', '기본2', '하', '이해', (rng) => {
      const speed = U.randInt(rng, 5, 9) * 10;
      const hrs = U.randInt(rng, 3, 7);
      const ans = speed * hrs;
      return {
        type: 'short',
        question: `타조는 1시간에 ${speed} km를 달릴 수 있습니다. 같은 빠르기로 ${hrs}시간 동안 달린 거리는 몇 km인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${speed} × ${hrs} = ${ans}(km)입니다.`
      };
    }),

    // 25. 기본2__Q07
    def('5-1__5-1_수학_3단원_기본2__Q07', '기본2', '중', '추론', (rng) => {
      const speed = U.randInt(rng, 5, 11) * 10;
      const correct = `★ × ${speed} = ♡`;
      const mc = U.makeMc(rng, correct, [
        `★ + ${speed} = ♡`,
        `♡ × ${speed} = ★`,
        `★ ÷ ${speed} = ♡`,
        `♡ - ${speed} = ★`
      ]);
      return {
        type: 'mc',
        question: `1시간에 ${speed} km를 달릴 때, 달린 시간을 ★, 달린 거리를 ♡라고 하면 두 양 사이의 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(달린 거리) = (달린 시간) × ${speed}이므로 ${correct}입니다.`
      };
    }),

    // 26. 기본2__Q08
    def('5-1__5-1_수학_3단원_기본2__Q08', '기본2', '중', '이해', (rng) => {
      const perBag = U.randInt(rng, 12, 24);
      return {
        type: 'short',
        question: `사탕 한 봉지에 사탕이 ${perBag}개씩 들어 있습니다. □ 안에 알맞은 수를 써넣으세요.\n(사탕 봉지의 수) × □ = (사탕의 수)`,
        answer: String(perBag),
        solution: `한 봉지에 ${perBag}개씩 들어 있으므로 □ = ${perBag}입니다.`
      };
    }),

    // 27. 기본2__Q09
    def('5-1__5-1_수학_3단원_기본2__Q09', '기본2', '상', '문제해결', (rng) => {
      const perBag = U.randInt(rng, 12, 18);
      const bags = U.randInt(rng, 6, 14);
      const total = perBag * bags;
      return {
        type: 'short',
        question: `사탕 한 봉지에 사탕이 ${perBag}개씩 들어 있습니다. 사탕이 모두 ${total}개 있을 때 사탕은 몇 봉지인가요? (숫자만 쓰세요.)`,
        answer: String(bags),
        solution: `${total} ÷ ${perBag} = ${bags}(봉지)입니다.`
      };
    }),

    // 28. 기본2__Q10
    def('5-1__5-1_수학_3단원_기본2__Q10', '기본2', '중', '추론', (rng) => {
      const m = U.randInt(rng, 3, 7);
      const correct = `★ × ${m} = ♡`;
      const mc = U.makeMc(rng, correct, [
        `★ + ${m - 1} = ♡`,
        `♡ - ${m - 1} = ★`,
        `★ × ${m - 1} = ♡`,
        `♡ × ${m} = ★`
      ]);
      return {
        type: 'mc',
        question: `두 수 ★과 ♡의 대응 표를 보고 대응 관계를 식으로 바르게 나타낸 것을 고르세요.\n★ : 1, 3, 5, 7, ……\n♡ : ${m}, ${3 * m}, ${5 * m}, ${7 * m}, ……`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `♡는 ★의 ${m}배이므로 ${correct}입니다.`
      };
    }),

    // 29. 기본2__Q11
    def('5-1__5-1_수학_3단원_기본2__Q11', '기본2', '상', '문제해결', (rng) => {
      const price = U.randInt(rng, 6, 12) * 100 + 50;
      const correct = `● × ${price} = ■`;
      const mc = U.makeMc(rng, correct, [
        `● + ${price} = ■`,
        `■ × ${price} = ●`,
        `● ÷ ${price} = ■`,
        `■ - ${price} = ●`
      ]);
      return {
        type: 'mc',
        question: `음료수 1개의 값은 ${price}원입니다. 음료수의 수를 ●, 음료수의 값을 ■라고 할 때 두 양 사이의 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `음료수 값(■)은 음료수의 수(●)에 ${price}를 곱한 값과 같으므로 ${correct}입니다.`
      };
    }),

    // 30. 기본2__Q13
    def('5-1__5-1_수학_3단원_기본2__Q13', '기본2', '중', '계산', (rng) => {
      const perBouquet = U.randInt(rng, 6, 11);
      const bouquets = U.randInt(rng, 6, 12);
      const rem = U.randInt(rng, 1, perBouquet - 1);
      const total = perBouquet * bouquets + rem;
      const mc = U.makeMc(rng, `${bouquets}개`, [`${bouquets - 2}개`, `${bouquets - 1}개`, `${bouquets + 1}개`, `${bouquets + 2}개`]);
      return {
        type: 'mc',
        question: `카네이션을 ${perBouquet}송이씩 포장하여 꽃다발을 만들고 있습니다. 카네이션 ${total}송이가 있을 때 만들 수 있는 꽃다발은 최대 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${total} ÷ ${perBouquet} = ${bouquets}…${rem}이므로 최대 ${bouquets}개의 꽃다발을 만들 수 있습니다.`
      };
    }),

    // 31. 기본2__Q15
    def('5-1__5-1_수학_3단원_기본2__Q15', '기본2', '중', '계산', (rng) => {
      const gap = U.pick(rng, [10, 12, 15, 20]);
      const intervals = U.randInt(rng, 4, 9);
      const roadLen = gap * intervals;
      const trees = intervals + 1;
      const mc = U.makeMc(rng, `${trees}그루`, [`${trees - 2}그루`, `${trees - 1}그루`, `${trees + 1}그루`, `${trees + 2}그루`]);
      return {
        type: 'mc',
        question: `${gap} m 간격으로 도로의 시작부터 끝까지 나무를 심으려고 합니다. 도로의 길이가 ${roadLen} m이면 나무는 모두 몇 그루 심어야 하나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `간격의 수는 ${roadLen} ÷ ${gap} = ${intervals}이고 처음과 끝에 모두 심으므로 나무는 ${intervals} + 1 = ${trees}(그루)입니다.`
      };
    }),

    // 32. 기본2__Q16
    def('5-1__5-1_수학_3단원_기본2__Q16', '기본2', '중', '이해', (rng) => {
      const daily = U.pick(rng, [300, 400, 500, 600, 800]);
      const days = U.randInt(rng, 3, 7);
      const ans = daily * days;
      return {
        type: 'short',
        question: `명근이는 오늘부터, 재경이는 내일부터 매일 ${daily}원씩 저금합니다. 재경이가 저금을 시작한 날부터 ${days}일 동안 저금한 돈은 모두 몇 원인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `재경이는 매일 ${daily}원씩 ${days}일 동안 저금하므로 ${daily} × ${days} = ${ans}(원)입니다.`
      };
    }),

    // 33. 기본2__Q17
    def('5-1__5-1_수학_3단원_기본2__Q17', '기본2', '중', '추론', (rng) => {
      const daily = U.pick(rng, [300, 500, 700, 800, 1000]);
      const correct = `(명근이가 저금한 돈) - ${daily} = (재경이가 저금한 돈)`;
      const mc = U.makeMc(rng, correct, [
        `(명근이가 저금한 돈) + ${daily} = (재경이가 저금한 돈)`,
        `(명근이가 저금한 돈) × ${daily} = (재경이가 저금한 돈)`,
        `(명근이가 저금한 돈) ÷ ${daily} = (재경이가 저금한 돈)`,
        `(재경이가 저금한 돈) - ${daily} = (명근이가 저금한 돈)`
      ]);
      return {
        type: 'mc',
        question: `명근이는 오늘부터, 재경이는 내일부터 매일 ${daily}원씩 저금할 때 두 사람이 저금한 돈 사이의 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `명근이가 항상 ${daily}원 더 많으므로 ${correct}입니다.`
      };
    }),

    // 34. 기본2__Q18
    def('5-1__5-1_수학_3단원_기본2__Q18', '기본2', '상', '문제해결', (rng) => {
      const daily = U.pick(rng, [400, 500, 600, 800]);
      const jaekyung = daily * U.randInt(rng, 10, 20);
      const myeonggeun = jaekyung + daily;
      return {
        type: 'short',
        question: `명근이는 오늘부터, 재경이는 내일부터 매일 ${daily}원씩 저금합니다. 재경이가 ${jaekyung}원을 저금하였을 때 명근이가 저금한 금액은 몇 원인가요? (숫자만 쓰세요.)`,
        answer: String(myeonggeun),
        solution: `명근이는 재경이보다 항상 ${daily}원 더 많이 저금하므로 ${jaekyung} + ${daily} = ${myeonggeun}(원)입니다.`
      };
    }),

    // 35. 기본2__Q19 (IMG_0375 UNIQUE/B: SEQ_PATTERNS triSticks)
    def('5-1__5-1_수학_3단원_기본2__Q19', '기본2', '중', '계산', (rng) => {
      const shown = U.pick(rng, [3, 4, 5]);
      const n = U.randInt(rng, 14, 32);
      const ans = n * 3;
      const stickColor = U.pick(rng, ['#d97706', '#2563eb', '#059669']);
      const svg = PT.renderTemplate('TPL_G5_B4_07_SEQ_PATTERNS', {
        mode: 'triSticks',
        count: shown,
        stickColor
      });
      const mc = U.makeMc(rng, `${ans}개`, [`${n + 1}개`, `${n * 2 + 1}개`, `${ans + 3}개`, `${ans - 3}개`]);
      return {
        type: 'mc',
        question: `그림과 같이 성냥개비로 정삼각형을 떨어뜨려 만들고 있습니다. 정삼각형을 ${n}개 만드는 데 필요한 성냥개비는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정삼각형 1개에 성냥개비가 3개씩 필요하므로 ${n} × 3 = ${ans}(개)입니다.`,
        svg
      };
    }),

    // 36. 기본2__Q20 (IMG_0376, 0377 UNIQUE/A: ANALOG_CLOCK)
    def('5-1__5-1_수학_3단원_기본2__Q20', '기본2', '상', '문제해결', (rng) => {
      const diff = U.pick(rng, [4, 5, 6, 7, 8]);
      const cityB = U.pick(rng, ['도시 A', '도시 B', '가상 도시 K', '서쪽 도시 M']);
      const seoulShow = U.randInt(rng, 7, 10); // 오후 7~10시
      const cityBShow = seoulShow - diff; // 오후 1~6시
      const seoulAskH = U.randInt(rng, 8, 11);
      const seoulAskM = U.pick(rng, [10, 20, 30, 40]);
      const cityBAskH = seoulAskH - diff;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_08_ANALOG_CLOCK', { hour: seoulShow, minute: 0, accent: '#0f766e' }),
        PT.renderTemplate('TPL_G5_B4_08_ANALOG_CLOCK', { hour: cityBShow, minute: 0, accent: '#2563eb' })
      ], 24);
      const ansStr = `오후 ${cityBAskH}시 ${seoulAskM}분`;
      const mc = U.makeMc(rng, ansStr, [
        `오후 ${cityBAskH + 1}시 ${seoulAskM}분`,
        `오후 ${Math.max(1, cityBAskH - 1)}시 ${seoulAskM}분`,
        `오후 ${cityBAskH}시 ${(seoulAskM + 30) % 60 || 15}분`,
        `오전 ${cityBAskH}시 ${seoulAskM}분`
      ]);
      return {
        type: 'mc',
        question: `왼쪽 시계는 서울의 시각(오후 ${seoulShow}시), 오른쪽 시계는 ${cityB}의 시각(오후 ${cityBShow}시)을 나타낸 것입니다. 서울의 시각이 오후 ${seoulAskH}시 ${seoulAskM}분일 때 ${cityB}의 시각은 언제인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${cityB}의 시각은 서울보다 ${diff}시간 느리므로 오후 ${seoulAskH}시 ${seoulAskM}분에서 ${diff}시간을 빼면 ${ansStr}입니다.`,
        svg
      };
    }),

    // 37. 기본3__Q01
    def('5-1__5-1_수학_3단원_기본3__Q01', '기본3', '하', '이해', (rng) => {
      const perTray = U.pick(rng, [10, 15, 20, 30]);
      const trays = U.randInt(rng, 3, 7);
      const ans = perTray * trays;
      return {
        type: 'short',
        question: `달걀 한 판에 달걀이 ${perTray}개씩 들어 있습니다. 달걀판이 ${trays}개일 때 달걀은 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${perTray} × ${trays} = ${ans}(개)입니다.`
      };
    }),

    // 38. 기본3__Q02
    def('5-1__5-1_수학_3단원_기본3__Q02', '기본3', '중', '계산', (rng) => {
      const trays = U.randInt(rng, 6, 12);
      const ans = trays * 30;
      const mc = U.makeMc(rng, `${ans}개`, [`${ans - 60}개`, `${ans - 30}개`, `${ans + 30}개`, `${ans + 60}개`]);
      return {
        type: 'mc',
        question: `달걀 한 판에 달걀이 30개 들어 있습니다. 달걀판이 ${trays}개라면 달걀은 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `30 × ${trays} = ${ans}(개)입니다.`
      };
    }),

    // 39. 기본3__Q03
    def('5-1__5-1_수학_3단원_기본3__Q03', '기본3', '중', '이해', (rng) => {
      const perTray = U.pick(rng, [10, 12, 20, 30]);
      const names = U.shuffle(rng, ['정화', '현우', '채은']);
      const badName = names[2];
      const lines = U.shuffle(rng, [
        `${names[0]}: 달걀의 수는 달걀판의 수의 ${perTray}배입니다.`,
        `${names[1]}: 달걀판의 수는 달걀의 수를 ${perTray}으로 나눈 몫과 같습니다.`,
        `${badName}: 달걀의 수는 달걀판의 수를 ${perTray}으로 나눈 몫과 같습니다.`
      ]);
      return {
        type: 'short',
        question: `달걀 한 판에 ${perTray}개가 들어 있을 때, 대응 관계를 잘못 말한 친구의 이름을 쓰세요.\n${lines.join('\n')}`,
        answer: badName,
        solution: `달걀의 수는 달걀판의 수에 ${perTray}을 곱해야 하므로 잘못 말한 친구는 ${badName}입니다.`
      };
    }),

    // 40. 기본3__Q04
    def('5-1__5-1_수학_3단원_기본3__Q04', '기본3', '하', '이해', (rng) => {
      const k = U.randInt(rng, 3, 9);
      const ans = k * 4;
      return {
        type: 'short',
        question: `잠자리 한 마리의 날개는 4장입니다. 잠자리가 ${k}마리일 때 날개는 모두 몇 장인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${k} × 4 = ${ans}(장)입니다.`
      };
    }),

    // 41. 기본3__Q05
    def('5-1__5-1_수학_3단원_기본3__Q05', '기본3', '중', '추론', (rng) => {
      const n = U.randInt(rng, 4, 10);
      const correct = `(날개의 수) = (잠자리의 수) × 4`;
      const mc = U.makeMc(rng, correct, [
        `(잠자리의 수) = (날개의 수) × 4`,
        `(날개의 수) = (잠자리의 수) + 4`,
        `(날개의 수) = (잠자리의 수) ÷ 4`,
        `(잠자리의 수) = (날개의 수) - 4`
      ]);
      return {
        type: 'mc',
        question: `잠자리 ${n}마리의 날개 수가 ${n * 4}장일 때, 잠자리의 수와 날개의 수 사이의 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `잠자리 1마리에 날개가 4장이므로 ${correct}입니다.`
      };
    }),

    // 42. 기본3__Q07
    def('5-1__5-1_수학_3단원_기본3__Q07', '기본3', '중', '추론', (rng) => {
      const total = U.pick(rng, [24, 30, 60]);
      const ctx = total === 24 ? ['낮의 길이', '밤의 길이', '하루는 24시간'] : (total === 60 ? ['공부한 시간', '남은 시간', '1시간은 60분'] : ['출석한 학생 수', '결석한 학생 수', '전체 학생은 30명']);
      const correct = `${total} - ★ = ♡`;
      const mc = U.makeMc(rng, correct, [
        `★ + ${total} = ♡`,
        `♡ + ${total} = ★`,
        `★ × ${total} = ♡`,
        `♡ ÷ ${total} = ★`
      ]);
      return {
        type: 'mc',
        question: `${ctx[2]}입니다. ${ctx[0]}를 ★, ${ctx[1]}를 ♡라고 할 때 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `★ + ♡ = ${total}이므로 ${correct}입니다.`
      };
    }),

    // 43. 기본3__Q08
    def('5-1__5-1_수학_3단원_기본3__Q08', '기본3', '하', '이해', (rng) => {
      const dozen = U.randInt(rng, 3, 8);
      const ans = dozen * 12;
      return {
        type: 'short',
        question: `연필 1타는 12자루입니다. 연필이 ${dozen}타일 때 연필은 모두 몇 자루인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `12 × ${dozen} = ${ans}(자루)입니다.`
      };
    }),

    // 44. 기본3__Q09 (IMG_0378 STD: NUM_CARDS)
    def('5-1__5-1_수학_3단원_기본3__Q09', '기본3', '중', '추론', (rng) => {
      const perUnit = U.pick(rng, [10, 12, 15, 20]);
      const itemLabel = perUnit === 12 ? '연필의 수' : '사탕의 수';
      const unitLabel = perUnit === 12 ? '연필 타수' : '봉지의 수';
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: itemLabel }),
        PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: String(perUnit) }),
        PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: unitLabel })
      ], 12);
      const correct = `(${itemLabel}) ÷ ${perUnit} = (${unitLabel})`;
      const mc = U.makeMc(rng, correct, [
        `(${unitLabel}) ÷ ${perUnit} = (${itemLabel})`,
        `${perUnit} ÷ (${itemLabel}) = (${unitLabel})`,
        `(${itemLabel}) ÷ (${unitLabel}) = ${perUnit + 1}`,
        `${perUnit} ÷ (${unitLabel}) = (${itemLabel})`
      ]);
      return {
        type: 'mc',
        question: (perUnit === 12 ? '연필 1타는 12자루입니다. ' : `한 봉지에 사탕이 ${perUnit}개씩 들어 있습니다. `) + '그림의 3장의 카드를 모두 한 번씩 사용하여 두 양 사이의 대응 관계를 나눗셈 식으로 바르게 나타낸 것은 어느 것인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `${itemLabel}를 ${perUnit}으로 나누면 ${unitLabel}가 되므로 ${correct}입니다.`,
        svg
      };
    }),

    // 45. 기본3__Q10
    def('5-1__5-1_수학_3단원_기본3__Q10', '기본3', '상', '문제해결', (rng) => {
      const dozen = U.randInt(rng, 15, 35);
      const total = dozen * 12;
      return {
        type: 'short',
        question: `연필 1타는 12자루입니다. 연필 ${total}자루는 몇 타를 만들 수 있나요? (숫자만 쓰세요.)`,
        answer: String(dozen),
        solution: `${total} ÷ 12 = ${dozen}(타)입니다.`
      };
    }),

    // 46. 기본3__Q11
    def('5-1__5-1_수학_3단원_기본3__Q11', '기본3', '중', '추론', (rng) => {
      const birth = U.randInt(rng, 2006, 2015);
      const y1 = birth + 10, y2 = birth + 12, y3 = birth + 14;
      return {
        type: 'short',
        question: `${y1}년에 성모의 나이는 10살, ${y2}년에 12살, ${y3}년에 14살입니다. □ 안에 알맞은 수를 써넣으세요.\n(연도) - □ = (성모의 나이)`,
        answer: String(birth),
        solution: `${y1} - 10 = ${birth}이므로 □ 안에 알맞은 수는 ${birth}입니다.`
      };
    }),

    // 47. 기본3__Q12
    def('5-1__5-1_수학_3단원_기본3__Q12', '기본3', '중', '계산', (rng) => {
      const each = U.pick(rng, [200, 300, 400, 500, 600]);
      const cnt = U.randInt(rng, 3, 6);
      const mc = U.makeMc(rng, `${each}원`, [`${each - 100}원`, `${each + 100}원`, `${each + 200}원`, `${each * 2}원`]);
      return {
        type: 'mc',
        question: `지우개 ${cnt}개의 값이 ${each * cnt}원일 때, 지우개 1개를 사는 데 필요한 돈은 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${each * cnt} ÷ ${cnt} = ${each}(원)입니다.`
      };
    }),

    // 48. 기본3__Q13
    def('5-1__5-1_수학_3단원_기본3__Q13', '기본3', '중', '계산', (rng) => {
      const each = U.pick(rng, [300, 400, 500, 600]);
      const n = U.randInt(rng, 4, 9);
      const ans = each * n;
      return {
        type: 'short',
        question: `지우개 1개의 값이 ${each}원일 때, 지우개 ${n}개를 사는 데 필요한 돈은 몇 원인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${each} × ${n} = ${ans}(원)입니다.`
      };
    }),

    // 49. 기본3__Q14
    def('5-1__5-1_수학_3단원_기본3__Q14', '기본3', '중', '추론', (rng) => {
      const each = U.pick(rng, [250, 300, 400, 500, 600]);
      const correct = `● × ${each} = ■`;
      const mc = U.makeMc(rng, correct, [
        `● + ${each} = ■`,
        `■ × ${each} = ●`,
        `● ÷ ${each} = ■`,
        `■ - ${each} = ●`
      ]);
      return {
        type: 'mc',
        question: `지우개 1개의 값이 ${each}원입니다. 지우개의 수를 ●, 필요한 돈을 ■라고 할 때 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `필요한 돈은 지우개의 수에 ${each}을 곱한 값과 같으므로 ${correct}입니다.`
      };
    }),

    // 50. 기본3__Q15 (IMG_0379 UNIQUE/B: SEQ_PATTERNS sqGrids)
    def('5-1__5-1_수학_3단원_기본3__Q15', '기본3', '상', '문제해결', (rng) => {
      const steps = U.pick(rng, [3, 4]);
      const n = U.randInt(rng, 6, 12);
      const ans = n * n;
      const fill = U.pick(rng, ['#94a3b8', '#93c5fd', '#a7f3d0']);
      const svg = PT.renderTemplate('TPL_G5_B4_07_SEQ_PATTERNS', {
        mode: 'sqGrids',
        steps,
        fill
      });
      return {
        type: 'short',
        question: `그림과 같이 정사각형 모양의 타일을 규칙적으로 놓고 있습니다. ${n}번째 모양에 놓인 타일은 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `한 변에 놓인 타일이 ${n}개이므로 전체 타일은 ${n} × ${n} = ${ans}(개)입니다.`,
        svg
      };
    }),

    // 51. 기본3__Q16
    def('5-1__5-1_수학_3단원_기본3__Q16', '기본3', '하', '이해', (rng) => {
      const side = U.randInt(rng, 4, 9);
      const ans = side * side;
      return {
        type: 'short',
        question: `정사각형 모양으로 타일을 놓을 때 한 변에 놓인 타일이 ${side}개이면 전체 타일은 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `(전체 타일의 수) = (한 변의 타일 수) × (한 변의 타일 수) = ${side} × ${side} = ${ans}(개)입니다.`
      };
    }),

    // 52. 기본3__Q17
    def('5-1__5-1_수학_3단원_기본3__Q17', '기본3', '중', '추론', (rng) => {
      const s1 = U.randInt(rng, 2, 4);
      const correct = '★ × ★ = ▲';
      const mc = U.makeMc(rng, correct, ['★ × 4 = ▲', '▲ × 4 = ★', '★ ÷ 4 = ▲', '★ + ★ = ▲']);
      return {
        type: 'mc',
        question: `정사각형 모양의 타일 배열에서 한 변에 놓인 타일의 수를 ★(${s1}개일 때 ▲=${s1 * s1}개), 전체 타일의 수를 ▲라 할 때 대응 관계를 바르게 나타낸 식을 찾아보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `전체 타일의 수는 한 변에 놓인 타일의 수를 두 번 곱한 값과 같으므로 ${correct}입니다.`
      };
    }),

    // 53. 기본3__Q18
    def('5-1__5-1_수학_3단원_기본3__Q18', '기본3', '중', '계산', (rng) => {
      const side = U.randInt(rng, 6, 12);
      const ans = side * side;
      const mc = U.makeMc(rng, `${ans}개`, [`${side * 4}개`, `${side * (side - 1)}개`, `${side * (side + 1)}개`, `${ans + 10}개`]);
      return {
        type: 'mc',
        question: `정사각형 모양으로 타일을 놓을 때 한 변에 놓인 타일이 ${side}개라면 전체 타일은 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${side} × ${side} = ${ans}(개)입니다.`
      };
    }),

    // 54. 기본3__Q19
    def('5-1__5-1_수학_3단원_기본3__Q19', '기본3', '중', '추론', (rng) => {
      const petals = U.pick(rng, [5, 6, 8]);
      const flowers = U.randInt(rng, 7, 15);
      const ans = petals * flowers;
      return {
        type: 'short',
        question: `꽃 한 송이의 꽃잎이 ${petals}장입니다. 꽃이 ${flowers}송이일 때 꽃잎은 모두 몇 장인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${petals} × ${flowers} = ${ans}(장)입니다.`
      };
    }),

    // 55. 기본3__Q20
    def('5-1__5-1_수학_3단원_기본3__Q20', '기본3', '상', '문제해결', (rng) => {
      const packSize = U.pick(rng, [3, 4]);
      const packs = U.randInt(rng, 5, 9);
      const students = packSize * packs;
      const packPrice = U.randInt(rng, 25, 42) * 100;
      const ans = packs * packPrice;
      return {
        type: 'short',
        question: `어느 가게에서 음료수 ${packSize}캔을 한 묶음으로 ${packPrice}원에 팔고 있습니다. 학생 ${students}명이 음료수를 1캔씩 마시려면 몇 원이 필요한가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `필요한 묶음 수는 ${students} ÷ ${packSize} = ${packs}(묶음)이므로 필요한 돈은 ${packPrice} × ${packs} = ${ans}(원)입니다.`
      };
    }),

    // 56. 기본4__Q01
    def('5-1__5-1_수학_3단원_기본4__Q01', '기본4', '하', '이해', (rng) => {
      const price = U.pick(rng, [300, 400, 500, 600]);
      const cnt = U.randInt(rng, 3, 7);
      const ans = price * cnt;
      return {
        type: 'short',
        question: `막대사탕 1개의 값이 ${price}원입니다. 막대사탕 ${cnt}개를 사려면 몇 원이 필요한가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${price} × ${cnt} = ${ans}(원)입니다.`
      };
    }),

    // 57. 기본4__Q02
    def('5-1__5-1_수학_3단원_기본4__Q02', '기본4', '중', '계산', (rng) => {
      const price = U.pick(rng, [400, 500, 600]);
      const a = U.randInt(rng, 2, 5);
      const b = U.randInt(rng, 3, 6);
      const ans = price * (a + b);
      const mc = U.makeMc(rng, `${ans}원`, [`${ans - price}원`, `${ans - 2 * price}원`, `${ans + price}원`, `${ans + 2 * price}원`]);
      return {
        type: 'mc',
        question: `막대사탕 1개의 값이 ${price}원입니다. 민형이는 ${a}개, 건우는 ${b}개를 샀다면 두 사람이 낸 돈은 모두 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${a} + ${b}) × ${price} = ${a + b} × ${price} = ${ans}(원)입니다.`
      };
    }),

    // 58. 기본4__Q03
    def('5-1__5-1_수학_3단원_기본4__Q03', '기본4', '하', '이해', (rng) => {
      const price = U.pick(rng, [300, 500, 700, 800]);
      const askMul = U.randInt(rng, 0, 1) === 1;
      const ans = askMul ? '곱하면' : '나누면';
      return {
        type: 'short',
        question: askMul
          ? `막대사탕 1개가 ${price}원일 때, 막대사탕의 수에 ${price}을 (곱하면 / 나누면) 필요한 돈입니다. 알맞은 말을 쓰세요.`
          : `막대사탕 1개가 ${price}원일 때, 필요한 돈을 ${price}으로 (곱하면 / 나누면) 막대사탕의 수입니다. 알맞은 말을 쓰세요.`,
        answer: ans,
        solution: `(필요한 돈) = (막대사탕의 수) × ${price}이므로 알맞은 말은 '${ans}'입니다.`
      };
    }),

    // 59. 기본4__Q04
    def('5-1__5-1_수학_3단원_기본4__Q04', '기본4', '하', '이해', (rng) => {
      const chickens = U.randInt(rng, 4, 15);
      const ans = chickens * 2;
      return {
        type: 'short',
        question: `닭 한 마리의 다리는 2개입니다. 닭이 ${chickens}마리일 때 다리는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${chickens} × 2 = ${ans}(개)입니다.`
      };
    }),

    // 60. 기본4__Q05
    def('5-1__5-1_수학_3단원_기본4__Q05', '기본4', '중', '추론', (rng) => {
      const legs = U.pick(rng, [2, 4]);
      const ani = legs === 2 ? '닭' : '강아지';
      const correct = `(${ani}의 다리의 수) ÷ ${legs} = (${ani}의 수)`;
      const mc = U.makeMc(rng, correct, [
        `(${ani}의 다리의 수) × ${legs} = (${ani}의 수)`,
        `(${ani}의 다리의 수) - ${legs} = (${ani}의 수)`,
        `(${ani}의 수) ÷ ${legs} = (${ani}의 다리의 수)`,
        `(${ani}의 다리의 수) + ${legs} = (${ani}의 수)`
      ]);
      return {
        type: 'mc',
        question: `${ani} 한 마리의 다리가 ${legs}개일 때, ${ani}의 수와 다리의 수 사이의 대응 관계를 바르게 나타낸 식은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `다리의 수를 ${legs}로 나누면 ${ani}의 수가 되므로 ${correct}입니다.`
      };
    }),

    // 61. 기본4__Q06
    def('5-1__5-1_수학_3단원_기본4__Q06', '기본4', '중', '이해', (rng) => {
      const slices = U.pick(rng, [6, 8, 10]);
      const pizzas = U.randInt(rng, 4, 9);
      const ans = slices * pizzas;
      return {
        type: 'short',
        question: `피자 한 판은 ${slices}조각입니다. 피자가 ${pizzas}판일 때 피자 조각은 모두 몇 조각인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${slices} × ${pizzas} = ${ans}(조각)입니다.`
      };
    }),

    // 62. 기본4__Q07
    def('5-1__5-1_수학_3단원_기본4__Q07', '기본4', '중', '추론', (rng) => {
      const slices = U.pick(rng, [6, 8, 10, 12]);
      const correct = `★ × ${slices} = ♡`;
      const mc = U.makeMc(rng, correct, [
        `★ + ${slices} = ♡`,
        `♡ - ${slices} = ★`,
        `★ ÷ ${slices} = ♡`,
        `♡ × ${slices} = ★`
      ]);
      return {
        type: 'mc',
        question: `피자 한 판은 ${slices}조각입니다. 피자의 수를 ★, 피자 조각의 수를 ♡라고 할 때 두 양 사이의 대응 관계를 식으로 바르게 나타낸 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `피자 조각의 수는 피자의 수의 ${slices}배이므로 ${correct}입니다.`
      };
    }),

    // 63. 기본4__Q08
    def('5-1__5-1_수학_3단원_기본4__Q08', '기본4', '상', '문제해결', (rng) => {
      const slices = U.pick(rng, [6, 8, 10]);
      const pizzas = U.randInt(rng, 11, 22);
      const ans = slices * pizzas;
      return {
        type: 'short',
        question: `피자 한 판은 ${slices}조각입니다. 피자 ${pizzas}판을 한 사람이 한 조각씩 먹는다면 모두 몇 명이 먹을 수 있나요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `${pizzas} × ${slices} = ${ans}(명)입니다.`
      };
    }),

    // 64. 기본4__Q09
    def('5-1__5-1_수학_3단원_기본4__Q09', '기본4', '중', '계산', (rng) => {
      const perSkewer = U.pick(rng, [4, 5, 6]);
      const skewers = U.randInt(rng, 25, 60);
      const total = perSkewer * skewers;
      const price = U.pick(rng, [500, 600, 700, 800]);
      const ans = skewers * price;
      return {
        type: 'short',
        question: `떡꼬치 한 개에는 떡이 ${perSkewer}개 꽂혀 있습니다. 떡 ${total}개로 떡꼬치를 만들어 한 개에 ${price}원에 모두 판매한다면 판매 금액은 모두 몇 원인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `떡꼬치는 ${total} ÷ ${perSkewer} = ${skewers}(개)이므로 판매 금액은 ${skewers} × ${price} = ${ans}(원)입니다.`
      };
    }),

    // 65. 기본4__Q10 (IMG_0380 UNIQUE/B: SEQ_PATTERNS dotSquares)
    def('5-1__5-1_수학_3단원_기본4__Q10', '기본4', '상', '문제해결', (rng) => {
      const shown = U.pick(rng, [3, 4]);
      const k = U.randInt(rng, 5, 14);
      const ans = 4 * k;
      const svg = PT.renderTemplate('TPL_G5_B4_07_SEQ_PATTERNS', {
        mode: 'dotSquares',
        steps: shown
      });
      return {
        type: 'short',
        question: `정사각형에 그림과 같이 같은 간격으로 점을 찍고 있습니다. ${k}번째 정사각형에 찍은 점은 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `1번째는 4개, 2번째는 8개, 3번째는 12개이므로 ${k}번째 정사각형의 점은 ${k} × 4 = ${ans}(개)입니다.`,
        svg
      };
    })
  ];

  const mod = { unit: UNIT, unit_name: UNIT_NAME, items };
  global.G5_UNIT3 = mod;
  
})(typeof window !== 'undefined' ? window : globalThis);


// === unit4_약분과_통분.js ===
(function (global) {
  'use strict';

  const U = global.G5_MATH_UTIL;
  const PT = global.G5_PT_ADAPTER;

  const UNIT = 4;
  const UNIT_NAME = '약분과 통분';

  const IRR_POOL = [
    [1, 2], [1, 3], [2, 3], [1, 4], [3, 4],
    [1, 5], [2, 5], [3, 5], [4, 5],
    [1, 6], [5, 6], [2, 7], [3, 7], [4, 7], [5, 7],
    [3, 8], [5, 8], [7, 8], [2, 9], [4, 9], [5, 9], [7, 9]
  ];

  // Clean terminating decimals for fraction-decimal comparison
  const DEC_FRACS = [
    [1, 2, 0.5], [1, 4, 0.25], [3, 4, 0.75],
    [1, 5, 0.2], [2, 5, 0.4], [3, 5, 0.6], [4, 5, 0.8],
    [3, 10, 0.3], [7, 10, 0.7], [9, 10, 0.9],
    [3, 20, 0.15], [7, 20, 0.35], [9, 20, 0.45], [11, 20, 0.55], [13, 20, 0.65], [17, 20, 0.85],
    [3, 25, 0.12], [7, 25, 0.28], [9, 25, 0.36], [13, 25, 0.52], [18, 25, 0.72], [21, 25, 0.84],
    [1, 8, 0.125], [3, 8, 0.375], [5, 8, 0.625], [7, 8, 0.875]
  ];

  function def(id, level, diff, behavior, fn) {
    return {
      id,
      unit: UNIT,
      unit_name: UNIT_NAME,
      difficulty: U.mapDifficulty(level, diff, behavior),
      generate: function (seed) {
        const rng = U.itemRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          unit_name: UNIT_NAME,
          difficulty: U.mapDifficulty(level, diff, behavior),
          type: res.type,
          question: res.question,
          choices: res.type === 'mc' ? res.choices : undefined,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const items = [
    // 01. 기본1__Q03
    def('5-1__5-1_수학_4단원_기본1__Q03', '기본1', '하', '이해', (rng) => {
      const [n, d] = U.pick(rng, [[1, 2], [2, 3], [3, 4], [2, 5], [3, 5]]);
      const k = U.randInt(rng, 2, 6);
      const ans = n * k;
      return {
        type: 'short',
        question: `크기가 같은 분수를 만들려고 합니다. □ 안에 알맞은 수를 써넣으세요.\n${n}/${d} = □/${d * k}`,
        answer: String(ans),
        solution: `분모에 ${k}를 곱했으므로 분자에도 ${k}를 곱하면 ${n} × ${k} = ${ans}입니다.`
      };
    }),

    // 02. 기본1__Q04
    def('5-1__5-1_수학_4단원_기본1__Q04', '기본1', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]);
      const k1 = U.randInt(rng, 2, 4);
      const k2 = k1 + U.randInt(rng, 1, 3);
      const a = n * k1; // ㉠
      const b = d * k2; // ㉡
      const ans = a + b;
      const mc = U.makeMc(rng, String(ans), [String(ans - 3), String(ans - 1), String(ans + 2), String(ans + 4)]);
      return {
        type: 'mc',
        question: `크기가 같은 분수를 만들려고 합니다. ㉠과 ㉡의 합은 얼마인가요?\n${n}/${d} = ㉠/${d * k1} = ${n * k2}/㉡`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠ = ${n} × ${k1} = ${a}, ㉡ = ${d} × ${k2} = ${b}이므로 ㉠ + ㉡ = ${a} + ${b} = ${ans}입니다.`
      };
    }),

    // 03. 기본1__Q05
    def('5-1__5-1_수학_4단원_기본1__Q05', '기본1', '중', '추론', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [3, 7], [4, 5]]);
      const k = U.randInt(rng, 2, 5);
      const correct = `${n * k}/${d * k}`;
      const mc = U.makeMc(rng, correct, [
        `${n * k + 1}/${d * k}`,
        `${n * k}/${d * k + 2}`,
        `${n + k}/${d + k}`,
        `${n * (k + 1)}/${d * (k + 1) + 1}`
      ]);
      return {
        type: 'mc',
        question: `${n}/${d}와 크기가 같은 분수는 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `분모와 분자에 각각 ${k}를 곱하면 ${correct}입니다.`
      };
    }),

    // 04. 기본1__Q06
    def('5-1__5-1_수학_4단원_기본1__Q06', '기본1', '상', '문제해결', (rng) => {
      const [n, d] = U.pick(rng, [[2, 5], [2, 7], [3, 5], [3, 7], [3, 8], [4, 7]]);
      const k = U.randInt(rng, 2, 5);
      const targetN = n * k;
      const ansD = d * k;
      return {
        type: 'short',
        question: `${n}/${d}와 크기가 같은 분수 중에서 분자가 ${targetN}인 분수의 분모는 얼마인가요?`,
        answer: String(ansD),
        solution: `분자가 ${n}에서 ${targetN}으로 ${k}배 되었으므로 분모도 ${d} × ${k} = ${ansD}입니다.`
      };
    }),

    // 05. 기본1__Q07
    def('5-1__5-1_수학_4단원_기본1__Q07', '기본1', '하', '이해', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 7]]);
      const k = U.pick(rng, [4, 6, 8, 9, 10]);
      return {
        type: 'short',
        question: `${n * k}/${d * k}를 기약분수로 약분하면 얼마인가요? (예: 2/3)`,
        answer: `${n}/${d}`,
        solution: `분모와 분자를 최대공약수 ${k}로 나누면 ${n}/${d}입니다.`
      };
    }),

    // 06. 기본1__Q08
    def('5-1__5-1_수학_4단원_기본1__Q08', '기본1', '중', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5]]);
      const [wn, wd] = U.pick(rng, [[3, 5], [4, 7], [5, 6]].filter(([a, b]) => a * d !== b * n));
      const list = U.shuffle(rng, [
        { txt: `${n * 2}/${d * 2}`, diff: false },
        { txt: `${n * 3}/${d * 3}`, diff: false },
        { txt: `${n * 4}/${d * 4}`, diff: false },
        { txt: `${wn * 2}/${wd * 2}`, diff: true }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[list.findIndex(x => x.diff)];
      return {
        type: 'short',
        question: `기약분수로 나타내었을 때, 크기가 나머지와 다른 하나를 찾아 기호를 쓰세요.\n㉠ ${list[0].txt}   ㉡ ${list[1].txt}   ㉢ ${list[2].txt}   ㉣ ${list[3].txt}`,
        answer: ans,
        solution: `나머지는 모두 ${n}/${d}로 약분되지만 ${ans}는 ${wn}/${wd}로 약분되므로 정답은 ${ans}입니다.`
      };
    }),

    // 07. 기본1__Q09
    def('5-1__5-1_수학_4단원_기본1__Q09', '기본1', '중', '이해', (rng) => {
      const irrCnt = U.randInt(rng, 2, 4);
      const irr = U.shuffle(rng, [[2, 5], [3, 7], [5, 8], [7, 9], [4, 9]]).slice(0, irrCnt);
      const red = U.shuffle(rng, [[4, 6], [6, 9], [8, 12], [10, 15], [6, 10]]).slice(0, 5 - irrCnt);
      const all = U.shuffle(rng, [...irr, ...red]).map(([a, b]) => `${a}/${b}`);
      const mc = U.makeMc(rng, `${irrCnt}개`, ['1개', '2개', '3개', '4개', '5개'].filter(x => x !== `${irrCnt}개`));
      return {
        type: 'mc',
        question: `다음 분수 중에서 기약분수는 모두 몇 개인가요?\n${all.join('   ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `기약분수는 ${irr.map(([a, b]) => `${a}/${b}`).join(', ')}로 모두 ${irrCnt}개입니다.`
      };
    }),

    // 08. 기본1__Q10
    def('5-1__5-1_수학_4단원_기본1__Q10', '기본1', '중', '추론', (rng) => {
      const d = U.pick(rng, [8, 9, 10, 12, 14, 15]);
      const valid = [];
      for (let n = 1; n < d; n++) if (U.gcd(n, d) === 1) valid.push(n);
      return {
        type: 'short',
        question: `진분수 □/${d}가 기약분수일 때, □ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요? (숫자만 쓰세요.)`,
        answer: String(valid.length),
        solution: `${d}보다 작은 자연수 중 ${d}와의 최대공약수가 1인 수는 ${valid.join(', ')}로 모두 ${valid.length}개입니다.`
      };
    }),

    // 09. 기본1__Q11
    def('5-1__5-1_수학_4단원_기본1__Q11', '기본1', '중', '이해', (rng) => {
      const pairs = [[3, 4], [4, 6], [6, 8], [4, 10], [6, 9], [8, 12], [6, 10]];
      const [d1, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      return {
        type: 'short',
        question: `1/${d1}과 1/${d2}을 통분할 때, 공통분모가 될 수 있는 수 중 가장 작은 수는 얼마인가요?`,
        answer: String(L),
        solution: `가장 작은 공통분모는 두 분모 ${d1}과 ${d2}의 최소공배수인 ${L}입니다.`
      };
    }),

    // 10. 기본1__Q12
    def('5-1__5-1_수학_4단원_기본1__Q12', '기본1', '중', '계산', (rng) => {
      const pairs = [[1, 4, 5, 6], [2, 3, 3, 4], [3, 4, 5, 8], [2, 5, 3, 4], [5, 6, 7, 9], [3, 8, 5, 12]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const m1 = n1 * (L / d1), m2 = n2 * (L / d2);
      const correct = `(${m1}/${L}, ${m2}/${L})`;
      const mc = U.makeMc(rng, correct, [
        `(${n1}/${L}, ${n2}/${L})`,
        `(${m1 + 1}/${L}, ${m2}/${L})`,
        `(${m1}/${L}, ${m2 - 1}/${L})`,
        `(${m2}/${L}, ${m1}/${L})`
      ]);
      return {
        type: 'mc',
        question: `두 분모의 최소공배수를 공통분모로 하여 (${n1}/${d1}, ${n2}/${d2})를 바르게 통분한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `최소공배수는 ${L}이므로 ${n1}/${d1} = ${m1}/${L}, ${n2}/${d2} = ${m2}/${L}입니다.`
      };
    }),

    // 11. 기본1__Q13
    def('5-1__5-1_수학_4단원_기본1__Q13', '기본1', '중', '계산', (rng) => {
      const pairs = [[2, 3, 3, 4], [1, 4, 5, 6], [2, 5, 1, 3], [3, 4, 7, 10]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const m1 = n1 * (L / d1), m2 = n2 * (L / d2);
      const list = U.shuffle(rng, [
        { txt: `(${m1}/${L}, ${m2}/${L})`, ok: true },
        { txt: `(${n1}/${L}, ${n2}/${L})`, ok: false },
        { txt: `(${m1 + 2}/${L}, ${m2}/${L})`, ok: false },
        { txt: `(${m1}/${L * 2}, ${m2}/${L * 2})`, ok: false }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[list.findIndex(x => x.ok)];
      return {
        type: 'short',
        question: `${n1}/${d1}과 ${n2}/${d2}를 바르게 통분한 것을 찾아 기호를 쓰세요.\n㉠ ${list[0].txt}  ㉡ ${list[1].txt}\n㉢ ${list[2].txt}  ㉣ ${list[3].txt}`,
        answer: ans,
        solution: `공통분모를 ${L}로 통분하면 (${m1}/${L}, ${m2}/${L})이므로 정답은 ${ans}입니다.`
      };
    }),

    // 12. 기본1__Q14
    def('5-1__5-1_수학_4단원_기본1__Q14', '기본1', '상', '문제해결', (rng) => {
      const pairs = [[2, 3, 3, 4], [3, 4, 4, 5], [2, 5, 5, 6], [3, 5, 5, 8], [1, 4, 5, 6]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const m1 = n1 * (L / d1), m2 = n2 * (L / d2);
      const mc = U.makeMc(rng, `${n1}/${d1}, ${n2}/${d2}`, [
        `${n1}/${d2}, ${n2}/${d1}`,
        `${n1 + 1}/${d1}, ${n2}/${d2}`,
        `${m1 / 2 === Math.floor(m1 / 2) ? `${m1 / 2}/${L / 2}` : `${n1}/${d1 + 1}`}, ${n2}/${d2}`,
        `${n1}/${d1}, ${Math.max(1, n2 - 1)}/${d2}`
      ]);
      return {
        type: 'mc',
        question: `어떤 두 기약분수를 통분하였더니 ${m1}/${L}과 ${m2}/${L}이 되었습니다. 통분하기 전의 두 기약분수는 무엇인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${m1}/${L}을 기약분수로 약분하면 ${n1}/${d1}, ${m2}/${L}을 약분하면 ${n2}/${d2}입니다.`
      };
    }),

    // 13. 기본1__Q15
    def('5-1__5-1_수학_4단원_기본1__Q15', '기본1', '하', '이해', (rng) => {
      const pairs = [[3, 4, 5, 7], [2, 3, 5, 8], [4, 5, 5, 6], [3, 5, 4, 7], [5, 6, 7, 8]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const swap = U.randInt(rng, 0, 1) === 1;
      const aN = swap ? n2 : n1, aD = swap ? d2 : d1;
      const bN = swap ? n1 : n2, bD = swap ? d1 : d2;
      const ans = aN * bD > bN * aD ? '>' : '<';
      return {
        type: 'short',
        question: `두 분수를 통분하여 크기를 비교하고 ○ 안에 > 또는 <를 써넣으세요.\n${aN}/${aD}  ○  ${bN}/${bD}`,
        answer: ans,
        solution: `공통분모 ${U.lcm(aD, bD)}로 통분하면 ${aN * (U.lcm(aD, bD) / aD)}/${U.lcm(aD, bD)} ${ans} ${bN * (U.lcm(aD, bD) / bD)}/${U.lcm(aD, bD)}이므로 ${ans}입니다.`
      };
    }),

    // 14. 기본1__Q16
    def('5-1__5-1_수학_4단원_기본1__Q16', '기본1', '중', '계산', (rng) => {
      const sets = [
        [[2, 3], [3, 4], [5, 8]],
        [[1, 2], [3, 5], [4, 7]],
        [[3, 4], [4, 5], [7, 10]],
        [[2, 5], [3, 8], [1, 3]],
        [[5, 6], [7, 9], [3, 4]]
      ];
      const chosen = U.shuffle(rng, U.pick(rng, sets));
      const sorted = chosen.slice().sort((a, b) => (b[0] / b[1]) - (a[0] / a[1]));
      const correct = sorted.map(([n, d]) => `${n}/${d}`).join(', ');
      const perms = [
        [0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]
      ].map(idx => idx.map(i => `${chosen[i][0]}/${chosen[i][1]}`).join(', '));
      const mc = U.makeMc(rng, correct, perms.filter(p => p !== correct));
      return {
        type: 'mc',
        question: `세 분수 ${chosen.map(([n, d]) => `${n}/${d}`).join(', ')}의 크기를 비교하여 가장 큰 수부터 차례대로 쓴 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 크기를 비교하면 가장 큰 수부터 ${correct} 순입니다.`
      };
    }),

    // 15. 기본1__Q17 (IMG_0381, 0382 UNIQUE/A: OBJECT_ICONS itemBadge)
    def('5-1__5-1_수학_4단원_기본1__Q17', '기본1', '중', '추론', (rng) => {
      const pairs = [[5, 6, 7, 8], [3, 4, 4, 5], [2, 3, 5, 7], [7, 9, 4, 5], [5, 8, 2, 3]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const swap = U.randInt(rng, 0, 1) === 1;
      const pN = swap ? n2 : n1, pD = swap ? d2 : d1;
      const bN = swap ? n1 : n2, bD = swap ? d1 : d2;
      const ans = pN * bD > bN * pD ? '파인애플' : '바나나';
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'itemBadge', kind: 'pineapple', label: `파인애플 ${pN}/${pD}kg`, accent: '#d97706', bg: '#fef3c7' }),
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'itemBadge', kind: 'banana', label: `바나나 ${bN}/${bD}kg`, accent: '#ca8a04', bg: '#fef9c3' })
      ], 16);
      return {
        type: 'short',
        question: `파인애플의 무게는 ${pN}/${pD} kg이고 바나나의 무게는 ${bN}/${bD} kg입니다. 더 무거운 과일의 이름을 쓰세요.`,
        answer: ans,
        solution: `통분하여 비교하면 ${pN}/${pD} ${pN * bD > bN * pD ? '>' : '<'} ${bN}/${bD}이므로 더 무거운 것은 ${ans}입니다.`,
        svg
      };
    }),

    // 16. 기본1__Q18
    def('5-1__5-1_수학_4단원_기본1__Q18', '기본1', '하', '이해', (rng) => {
      const [n, d, dec] = U.pick(rng, DEC_FRACS);
      const correct = `${n}/${d} = ${dec}`;
      const mc = U.makeMc(rng, correct, [
        `3/10 = 0.03`,
        `1/4 = 0.4`,
        `3/5 = 0.35`,
        `7/20 = 0.7`
      ]);
      return {
        type: 'mc',
        question: '다음 중 분수를 소수로 바르게 나타낸 것은 어느 것인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}/${d}을 분모가 10, 100, 1000인 분수로 고쳐 소수로 나타내면 ${dec}입니다.`
      };
    }),

    // 17. 기본1__Q19
    def('5-1__5-1_수학_4단원_기본1__Q19', '기본1', '하', '계산', (rng) => {
      const [n, d, dec] = U.pick(rng, DEC_FRACS);
      const delta = U.pick(rng, [-0.08, -0.05, 0.05, 0.08]);
      const other = Number(Math.max(0.05, dec + delta).toFixed(2));
      const ans = dec > other ? '>' : (dec < other ? '<' : '=');
      return {
        type: 'short',
        question: `분수와 소수의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${n}/${d}  ○  ${other}`,
        answer: ans,
        solution: `${n}/${d} = ${dec}이고 ${dec} ${ans} ${other}이므로 알맞은 기호는 ${ans}입니다.`
      };
    }),

    // 18. 기본1__Q20 (IMG_0383 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_4단원_기본1__Q20', '기본1', '상', '문제해결', (rng) => {
      const [n, d, dec] = U.pick(rng, [[2, 5, 0.4], [3, 5, 0.6], [3, 4, 0.75], [9, 20, 0.45], [11, 20, 0.55]]);
      const sVal = Number((1 + dec).toFixed(2));
      const delta = U.pick(rng, [-0.06, -0.04, 0.04, 0.06]);
      const mVal = Number((sVal + delta).toFixed(2));
      const ans = sVal > mVal ? '세윤' : '민정';
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [
          { name: '세윤', side: 'left', color: 'amber', lines: [`내 키는`, `1과 ${n}/${d} m야.`] },
          { name: '민정', side: 'right', color: 'sky', lines: [`내 키는`, `${mVal} m야.`] }
        ]
      });
      return {
        type: 'short',
        question: '세윤이와 민정이 중 키가 더 큰 친구의 이름을 쓰세요. (두 글자)',
        answer: ans,
        solution: `세윤이의 키는 1과 ${n}/${d} = ${sVal} m이고 민정이의 키는 ${mVal} m이므로 키가 더 큰 친구는 ${ans}입니다.`,
        svg
      };
    }),

    // 19. 기본2__Q01 (IMG_0384~0386 STD: FRAC_GRID)
    def('5-1__5-1_수학_4단원_기본2__Q01', '기본2', '하', '이해', (rng) => {
      const rows = U.pick(rng, [3, 4, 5]);
      const shadedRows = U.randInt(rng, 1, rows - 1);
      const k = U.pick(rng, [2, 3]);
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_10_FRAC_GRID', { rows, cols: 1, shadedRows }),
        PT.renderTemplate('TPL_G5_B4_10_FRAC_GRID', { rows, cols: k, shadedRows })
      ], 18);
      const ans = shadedRows * k;
      return {
        type: 'short',
        question: `두 그림에서 색칠한 부분의 크기는 같습니다. □ 안에 알맞은 수를 써넣으세요.\n${shadedRows}/${rows} = □/${rows * k}`,
        answer: String(ans),
        solution: `전체 칸 수가 ${rows}칸에서 ${rows * k}칸으로 ${k}배 되었으므로 색칠한 칸 수도 ${shadedRows} × ${k} = ${ans}칸입니다.`,
        svg
      };
    }),

    // 20. 기본2__Q02 (IMG_0387~0389 STD: FRAC_NUM_LINE)
    def('5-1__5-1_수학_4단원_기본2__Q02', '기본2', '하', '이해', (rng) => {
      const baseD = U.pick(rng, [3, 4, 5]);
      const baseN = U.randInt(rng, 1, baseD - 1);
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_11_FRAC_NUM_LINE', { mode: 'line', divisions: baseD, markerTick: baseN, markerLabel: '㉠' }),
        PT.renderTemplate('TPL_G5_B4_11_FRAC_NUM_LINE', { mode: 'line', divisions: baseD * 2, markerTick: baseN * 2, markerLabel: '㉡' })
      ], 14);
      const correct = `${baseN * 2}/${baseD * 2}`;
      const mc = U.makeMc(rng, correct, [
        `${baseN * 2 + 1}/${baseD * 2}`,
        `${baseN}/${baseD * 2}`,
        `${baseN + 1}/${baseD + 2}`,
        `${Math.max(1, baseN * 2 - 1)}/${baseD * 2}`
      ]);
      return {
        type: 'mc',
        question: `수직선에 나타낸 분수 ㉠(${baseN}/${baseD})과 크기가 같은 분수 ㉡은 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `0과 1 사이를 ${baseD * 2}등분한 수직선에서 같은 위치는 ${baseN * 2}번째 눈금이므로 ${correct}입니다.`,
        svg
      };
    }),

    // 21. 기본2__Q03
    def('5-1__5-1_수학_4단원_기본2__Q03', '기본2', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[1, 3], [2, 3], [3, 4], [2, 5], [3, 7]]);
      const k = U.randInt(rng, 3, 7);
      return {
        type: 'short',
        question: `분모와 분자에 같은 수 ${k}를 곱하여 크기가 같은 분수를 만들었습니다. □ 안에 알맞은 수를 써넣으세요.\n${n}/${d} = (${n} × ${k}) / (${d} × ${k}) = □/${d * k}`,
        answer: String(n * k),
        solution: `${n} × ${k} = ${n * k}입니다.`
      };
    }),

    // 22. 기본2__Q04
    def('5-1__5-1_수학_4단원_기본2__Q04', '기본2', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[1, 3], [2, 5], [3, 4], [3, 5], [4, 7]]);
      const k = U.randInt(rng, 3, 6);
      return {
        type: 'short',
        question: `분모와 분자를 같은 수 ${k}로 나누어 크기가 같은 분수를 만들었습니다. □ 안에 알맞은 수를 써넣으세요.\n${n * k}/${d * k} = (${n * k} ÷ ${k}) / (${d * k} ÷ ${k}) = □/${d}`,
        answer: String(n),
        solution: `${n * k} ÷ ${k} = ${n}입니다.`
      };
    }),

    // 23. 기본2__Q05
    def('5-1__5-1_수학_4단원_기본2__Q05', '기본2', '중', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5], [5, 6]]);
      const k = U.randInt(rng, 3, 6);
      const correct = `${n * k}/${d * k}`;
      const mc = U.makeMc(rng, correct, [
        `${n * k + 1}/${d * k}`,
        `${n * k - 1}/${d * k}`,
        `${n + k}/${d + k}`,
        `${n * 2}/${d * 2 + 1}`
      ]);
      return {
        type: 'mc',
        question: `${n}/${d}와 크기가 같은 분수를 찾아보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}/${d}의 분모와 분자에 ${k}를 곱하면 ${correct}입니다.`
      };
    }),

    // 24. 기본2__Q06
    def('5-1__5-1_수학_4단원_기본2__Q06', '기본2', '중', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[1, 3], [2, 3], [3, 4], [2, 5], [3, 5]]);
      const good = [2, 3, 4, 5].map(k => `${n * k}/${d * k}`);
      const wrong = `${n * 3 + 1}/${d * 3}`;
      const mc = U.makeMc(rng, wrong, good);
      return {
        type: 'mc',
        question: `다음 중 ${n}/${d}와 크기가 다른 분수는 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${wrong}은 약분해도 ${n}/${d}가 되지 않으므로 크기가 다릅니다.`
      };
    }),

    // 25. 기본2__Q07
    def('5-1__5-1_수학_4단원_기본2__Q07', '기본2', '하', '이해', (rng) => {
      const [n, d] = U.pick(rng, [[2, 5], [3, 7], [4, 7], [3, 8], [5, 9]]);
      const k = U.randInt(rng, 3, 7);
      return {
        type: 'short',
        question: `${n * k}/${d * k}를 기약분수로 나타내면 ${n}/□입니다. □ 안에 알맞은 수를 써넣으세요.`,
        answer: String(d),
        solution: `분모와 분자를 ${k}로 나누면 ${n}/${d}이므로 □ = ${d}입니다.`
      };
    }),

    // 26. 기본2__Q08
    def('5-1__5-1_수학_4단원_기본2__Q08', '기본2', '상', '문제해결', (rng) => {
      const [n, d] = U.pick(rng, [[3, 7], [5, 7], [3, 8], [5, 8], [4, 9], [5, 9]]);
      const k = U.randInt(rng, 4, 9);
      const ansN = n * k;
      return {
        type: 'short',
        question: `분모가 ${d * k}인 진분수 중에서 약분하면 ${n}/${d}이 되는 분수의 분자는 얼마인가요?`,
        answer: String(ansN),
        solution: `분모 ${d}에 ${k}를 곱하면 ${d * k}이므로 분자도 ${n} × ${k} = ${ansN}입니다.`
      };
    }),

    // 27. 기본2__Q09
    def('5-1__5-1_수학_4단원_기본2__Q09', '기본2', '중', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [4, 5], [5, 6], [3, 7], [5, 8]]);
      const k = U.randInt(rng, 4, 8);
      return {
        type: 'short',
        question: `${n * k}/${d * k}를 기약분수로 나타내세요. (예: 3/4)`,
        answer: `${n}/${d}`,
        solution: `최대공약수 ${k}로 약분하면 ${n}/${d}입니다.`
      };
    }),

    // 28. 기본2__Q10
    def('5-1__5-1_수학_4단원_기본2__Q10', '기본2', '중', '추론', (rng) => {
      const [n, d] = U.pick(rng, [[5, 6], [3, 4], [2, 3], [4, 5], [5, 8], [7, 8]]);
      const k = U.randInt(rng, 2, 5);
      const eaten = n * k, total = d * k;
      const correct = `${n}/${d}`;
      const mc = U.makeMc(rng, correct, [`${n - 1}/${d}`, `${n}/${d + 1}`, `${eaten}/${total}`, `${d - n}/${d}`]);
      return {
        type: 'mc',
        question: `재윤이는 ${total}개의 체리 중에서 ${eaten}개를 먹었습니다. 재윤이가 먹은 체리의 양은 전체의 얼마인지 기약분수로 나타내어 보세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${eaten}/${total}을 최대공약수 ${k}로 약분하면 ${correct}입니다.`
      };
    }),

    // 29. 기본2__Q11
    def('5-1__5-1_수학_4단원_기본2__Q11', '기본2', '하', '이해', (rng) => {
      const pairs = [[5, 8, 5, 12], [2, 3, 3, 5], [3, 4, 2, 7], [4, 5, 3, 8]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const prod = d1 * d2;
      return {
        type: 'short',
        question: `두 분모의 곱을 공통분모로 하여 (${n1}/${d1}, ${n2}/${d2})를 통분할 때 공통분모는 얼마인가요?`,
        answer: String(prod),
        solution: `${d1} × ${d2} = ${prod}입니다.`
      };
    }),

    // 30. 기본2__Q12
    def('5-1__5-1_수학_4단원_기본2__Q12', '기본2', '중', '추론', (rng) => {
      const pairs = [[12, 15], [10, 12], [8, 12], [9, 12], [6, 15]];
      const [d1, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const good = [L, L * 2, L * 3, L * 4];
      const wrong = L * 2 + Math.floor(L / 2);
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `1/${d1}과 1/${d2}을 통분하려고 합니다. 공통분모가 될 수 없는 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `공통분모는 최소공배수 ${L}의 배수여야 하므로 ${wrong}은 공통분모가 될 수 없습니다.`
      };
    }),

    // 31. 기본2__Q13
    def('5-1__5-1_수학_4단원_기본2__Q13', '기본2', '중', '계산', (rng) => {
      const pairs = [[2, 3, 3, 5], [3, 4, 5, 6], [2, 5, 3, 4], [4, 7, 1, 2]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const m1 = n1 * (L / d1), m2 = n2 * (L / d2);
      const swap = U.randInt(rng, 0, 1) === 1;
      const right = `(${m1}/${L}, ${m2}/${L})`;
      const wrong = `(${m1 + 1}/${L}, ${m2}/${L})`;
      const ans = swap ? '㉡' : '㉠';
      return {
        type: 'short',
        question: `${n1}/${d1}과 ${n2}/${d2}를 잘못 통분한 것을 찾아 기호를 쓰세요.\n㉠ ${swap ? right : wrong}\n㉡ ${swap ? wrong : right}`,
        answer: ans,
        solution: `바르게 통분하면 ${right}이므로 잘못 통분한 것은 ${ans}입니다.`
      };
    }),

    // 32. 기본2__Q14
    def('5-1__5-1_수학_4단원_기본2__Q14', '기본2', '상', '문제해결', (rng) => {
      const g1 = U.pick(rng, [[4, 6], [6, 9], [8, 12], [6, 10]]);
      const g2 = U.pick(rng, [[5, 8], [7, 6], [4, 9], [5, 9]]);
      const L1 = U.lcm(g1[0], g1[1]);
      const L2 = U.lcm(g2[0], g2[1]);
      const swap = U.randInt(rng, 0, 1) === 1;
      const pA = swap ? g2 : g1, LA = swap ? L2 : L1;
      const pB = swap ? g1 : g2, LB = swap ? L1 : L2;
      const ans = LA > LB ? '㉠' : '㉡';
      return {
        type: 'short',
        question: `두 분모의 최소공배수를 공통분모로 하여 통분할 때, 공통분모가 더 큰 쪽의 기호를 쓰세요.\n㉠ (1/${pA[0]}, 1/${pA[1]})\n㉡ (1/${pB[0]}, 1/${pB[1]})`,
        answer: ans,
        solution: `㉠의 최소공배수는 ${LA}, ㉡의 최소공배수는 ${LB}이므로 더 큰 쪽은 ${ans}입니다.`
      };
    }),

    // 33. 기본2__Q15 (IMG_0390 STD: FRAC_BARS pair)
    def('5-1__5-1_수학_4단원_기본2__Q15', '기본2', '하', '이해', (rng) => {
      const total = U.pick(rng, [6, 8, 10, 12]);
      const s1 = U.randInt(rng, 2, total - 2);
      let s2 = U.randInt(rng, 2, total - 1);
      if (s2 === s1) s2 = s1 === total - 1 ? s1 - 1 : s1 + 1;
      const svg = PT.renderTemplate('TPL_G5_B4_12_FRAC_BARS', {
        mode: 'pair',
        bars: [{ total, shaded: s1 }, { total, shaded: s2 }]
      });
      const ans = s1 > s2 ? '>' : '<';
      return {
        type: 'short',
        question: `그림의 두 분수 막대를 보고 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${s1}/${total}  ○  ${s2}/${total}`,
        answer: ans,
        solution: `색칠한 부분이 위쪽은 ${s1}칸, 아래쪽은 ${s2}칸이므로 ${s1}/${total} ${ans} ${s2}/${total}입니다.`,
        svg
      };
    }),

    // 34. 기본2__Q16
    def('5-1__5-1_수학_4단원_기본2__Q16', '기본2', '중', '계산', (rng) => {
      const pairs = [[2, 5, 3, 7], [4, 7, 5, 9], [3, 8, 2, 5], [5, 6, 7, 8], [3, 4, 5, 7]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const ans = n1 * d2 > n2 * d1 ? '>' : '<';
      return {
        type: 'short',
        question: `두 분수의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${n1}/${d1}  ○  ${n2}/${d2}`,
        answer: ans,
        solution: `통분하면 ${n1 * d2}/${d1 * d2} ${ans} ${n2 * d1}/${d1 * d2}이므로 ${ans}입니다.`
      };
    }),

    // 35. 기본2__Q17
    def('5-1__5-1_수학_4단원_기본2__Q17', '기본2', '상', '문제해결', (rng) => {
      const sets = [
        [[2, 3], [5, 8], [7, 12]],
        [[3, 4], [7, 10], [4, 5]],
        [[5, 6], [7, 9], [3, 4]],
        [[3, 5], [4, 7], [5, 8]]
      ];
      const vals = U.shuffle(rng, U.pick(rng, sets));
      const names = ['수박', '키위', '오렌지'];
      let maxI = 0;
      for (let i = 1; i < 3; i++) if (vals[i][0] / vals[i][1] > vals[maxI][0] / vals[maxI][1]) maxI = i;
      return {
        type: 'short',
        question: `수박 주스가 ${vals[0][0]}/${vals[0][1]} L, 키위 주스가 ${vals[1][0]}/${vals[1][1]} L, 오렌지 주스가 ${vals[2][0]}/${vals[2][1]} L 있습니다. 양이 가장 많은 주스의 과일 이름을 쓰세요.`,
        answer: names[maxI],
        solution: `세 분수를 통분하여 비교하면 ${vals[maxI][0]}/${vals[maxI][1]} L인 ${names[maxI]} 주스가 가장 많습니다.`
      };
    }),

    // 36. 기본2__Q18 (IMG_0391 STD: FRAC_NUM_LINE dualBar)
    def('5-1__5-1_수학_4단원_기본2__Q18', '기본2', '하', '이해', (rng) => {
      const pos = U.pick(rng, [2, 3, 4, 6, 7, 8, 9]);
      const decStr = (pos / 10).toFixed(1);
      const svg = PT.renderTemplate('TPL_G5_B4_11_FRAC_NUM_LINE', {
        mode: 'dualBar',
        divisions: 10,
        topItems: [{ pos: 0, text: '0' }, { pos: 1, frac: [1, 10] }, { pos, frac: [pos, 10] }, { pos: 10, text: '1' }],
        botItems: [{ pos: 0, text: '0' }, { pos: 1, text: '0.1' }, { pos, blank: true }, { pos: 10, text: '1' }]
      });
      return {
        type: 'short',
        question: `수직선에서 분수 ${pos}/10과 같은 위치의 빈칸(□)에 알맞은 소수를 써넣으세요.`,
        answer: decStr,
        solution: `${pos}/10을 소수로 나타내면 ${decStr}입니다.`,
        svg
      };
    }),

    // 37. 기본2__Q19
    def('5-1__5-1_수학_4단원_기본2__Q19', '기본2', '중', '이해', (rng) => {
      const d = U.pick(rng, [5, 7, 8, 9]);
      const n1 = U.randInt(rng, 2, d - 1);
      const n2 = n1 === d - 1 ? n1 - 1 : n1 + 1;
      const k1 = U.randInt(rng, 2, 4), k2 = U.randInt(rng, 2, 4);
      const ans = n1 > n2 ? '>' : '<';
      return {
        type: 'short',
        question: `두 분수를 약분하여 크기를 비교하고 ○ 안에 > 또는 <를 써넣으세요.\n${n1 * k1}/${d * k1}  ○  ${n2 * k2}/${d * k2}`,
        answer: ans,
        solution: `약분하면 ${n1}/${d}와 ${n2}/${d}이므로 ${ans}입니다.`
      };
    }),

    // 38. 기본2__Q20
    def('5-1__5-1_수학_4단원_기본2__Q20', '기본2', '중', '추론', (rng) => {
      const candidates = [
        { name: '민호', txt: '1.3 m', val: 1.3 },
        { name: '승희', txt: '1과 1/4 m', val: 1.25 },
        { name: '장우', txt: '1과 3/10 m', val: 1.3 }
      ];
      const base = U.pick(rng, [
        [{ name: '민호', txt: '1.4 m', val: 1.4 }, { name: '승희', txt: '1과 1/4 m', val: 1.25 }, { name: '장우', txt: '1과 3/10 m', val: 1.3 }],
        [{ name: '민호', txt: '1.2 m', val: 1.2 }, { name: '승희', txt: '1과 3/5 m', val: 1.6 }, { name: '장우', txt: '1과 2/5 m', val: 1.4 }],
        [{ name: '민호', txt: '1.35 m', val: 1.35 }, { name: '승희', txt: '1과 1/5 m', val: 1.2 }, { name: '장우', txt: '1과 3/4 m', val: 1.75 }],
        [{ name: '민호', txt: '1.65 m', val: 1.65 }, { name: '승희', txt: '1과 1/2 m', val: 1.5 }, { name: '장우', txt: '1과 3/5 m', val: 1.6 }]
      ]);
      const ord = U.shuffle(rng, base);
      let maxI = 0;
      for (let i = 1; i < 3; i++) if (ord[i].val > ord[maxI].val) maxI = i;
      return {
        type: 'short',
        question: `멀리뛰기 기록이 가장 좋은 사람의 이름을 쓰세요.\n${ord.map(x => `${x.name}: ${x.txt}`).join('  |  ')}`,
        answer: ord[maxI].name,
        solution: `소수로 고치면 ${ord.map(x => `${x.name} ${x.val} m`).join(', ')}이므로 가장 기록이 좋은 사람은 ${ord[maxI].name}입니다.`
      };
    }),

    // 39. 기본3__Q01 (IMG_0392 UNIQUE/A: OBJECT_ICONS beakers)
    def('5-1__5-1_수학_4단원_기본3__Q01', '기본3', '하', '이해', (rng) => {
      const base = U.pick(rng, [[1, 2], [2, 3], [1, 3], [3, 4]]);
      const diffIdx = U.randInt(rng, 0, 2);
      const flavors = ['딸기', '초콜릿', '바나나'];
      const cups = [];
      for (let i = 0; i < 3; i++) {
        if (i === diffIdx) {
          const t = base[1] === 3 ? 4 : 3;
          const f = t === 4 ? 3 : 2;
          cups.push({ ticks: t, fill: f, color: '#93c5fd', label: flavors[i] });
        } else {
          const mult = i === 0 ? 1 : 2;
          cups.push({ ticks: base[1] * mult, fill: base[0] * mult, color: '#93c5fd', label: flavors[i] });
        }
      }
      const svg = PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'beakers', cups });
      return {
        type: 'short',
        question: `모양과 크기가 같은 세 컵(왼쪽부터 딸기, 초콜릿, 바나나)에 음료가 담겨 있습니다. 담긴 양이 나머지와 다른 음료의 이름을 쓰세요.`,
        answer: flavors[diffIdx],
        solution: `나머지 두 컵은 전체의 ${base[0]}/${base[1]}만큼 담겨 있지만 ${flavors[diffIdx]} 컵만 다른 양이 담겨 있습니다.`,
        svg
      };
    }),

    // 40. 기본3__Q03
    def('5-1__5-1_수학_4단원_기본3__Q03', '기본3', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [3, 5], [4, 5]]);
      const k = U.randInt(rng, 3, 6);
      return {
        type: 'short',
        question: `크기가 같은 분수가 되도록 □ 안에 알맞은 수를 써넣으세요.\n${n}/${d} = ${n * k}/□`,
        answer: String(d * k),
        solution: `분자에 ${k}를 곱했으므로 분모도 ${d} × ${k} = ${d * k}입니다.`
      };
    }),

    // 41. 기본3__Q04
    def('5-1__5-1_수학_4단원_기본3__Q04', '기본3', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[1, 2], [2, 3], [3, 4], [3, 5]]);
      const k = U.pick(rng, [4, 6, 8]);
      return {
        type: 'short',
        question: `크기가 같은 분수가 되도록 □ 안에 알맞은 수를 써넣으세요.\n${n * k}/${d * k} = ${n * (k / 2)}/□`,
        answer: String(d * (k / 2)),
        solution: `분자와 분모를 2로 나누면 ${n * (k / 2)}/${d * (k / 2)}이므로 □ = ${d * (k / 2)}입니다.`
      };
    }),

    // 42. 기본3__Q05
    def('5-1__5-1_수학_4단원_기본3__Q05', '기본3', '하', '이해', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5]]);
      const names = U.shuffle(rng, ['재상', '진오', '신영']);
      const bad = names[1];
      const rows = U.shuffle(rng, [
        `${names[0]}: ${n * 2}/${d * 2}`,
        `${bad}: ${n + 2}/${d + 2}`,
        `${names[2]}: ${n * 3}/${d * 3}`
      ]);
      return {
        type: 'short',
        question: `${n}/${d}와 크기가 같은 분수를 만들었습니다. 잘못 만든 사람의 이름을 쓰세요.\n${rows.join('  |  ')}`,
        answer: bad,
        solution: `분모와 분자에 같은 수를 더하면 크기가 달라지므로 ${n + 2}/${d + 2}를 만든 ${bad}가 잘못 만들었습니다.`
      };
    }),

    // 43. 기본3__Q06
    def('5-1__5-1_수학_4단원_기본3__Q06', '기본3', '중', '추론', (rng) => {
      const [n, d] = U.pick(rng, [[1, 6], [2, 5], [3, 7], [5, 6], [3, 8], [4, 7]]);
      const minK = Math.ceil(10 / d);
      const maxK = Math.floor(99 / d);
      const cnt = maxK - minK + 1;
      const mc = U.makeMc(rng, `${cnt}개`, [`${cnt - 2}개`, `${cnt - 1}개`, `${cnt + 1}개`, `${cnt + 2}개`]);
      return {
        type: 'mc',
        question: `${n}/${d}와 크기가 같은 분수 중에서 분모가 두 자리 수인 분수는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `분모는 ${d}의 배수 중 10 이상 99 이하인 수이므로 ${minK}배부터 ${maxK}배까지 모두 ${cnt}개입니다.`
      };
    }),

    // 44. 기본3__Q07
    def('5-1__5-1_수학_4단원_기본3__Q07', '기본3', '중', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [3, 5], [4, 5], [5, 7]]);
      const k = U.randInt(rng, 3, 6);
      const ans = n + d;
      const mc = U.makeMc(rng, String(ans), [String(ans - 2), String(ans - 1), String(ans + 1), String(ans + 3)]);
      return {
        type: 'mc',
        question: `${n * k}/${d * k}를 기약분수 ㉠/㉡으로 약분했을 때, ㉠ + ㉡은 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `최대공약수 ${k}로 나누면 ${n}/${d}이므로 ㉠ + ㉡ = ${n} + ${d} = ${ans}입니다.`
      };
    }),

    // 45. 기본3__Q08
    def('5-1__5-1_수학_4단원_기본3__Q08', '기본3', '중', '추론', (rng) => {
      const g = U.pick(rng, [12, 18, 24]);
      const n = g * 2, d = g * 3;
      const good = [2, 3, 6, g === 18 ? 9 : 4];
      const wrong = 5;
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `${n}/${d}를 약분할 때, 분모와 분자를 공통으로 나눌 수 없는 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n}과 ${d}의 최대공약수는 ${g}이고 ${wrong}은 ${g}의 약수가 아니므로 나눌 수 없습니다.`
      };
    }),

    // 46. 기본3__Q09
    def('5-1__5-1_수학_4단원_기본3__Q09', '기본3', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[3, 5], [4, 7], [5, 6], [2, 9], [5, 8]]);
      const g = U.pick(rng, [4, 6, 8, 9, 12]);
      return {
        type: 'short',
        question: `${n * g}/${d * g}를 한 번에 기약분수로 약분하려면 분모와 분자를 어떤 수로 나누어야 하나요?`,
        answer: String(g),
        solution: `한 번에 기약분수로 만들려면 최대공약수인 ${g}로 나누어야 합니다.`
      };
    }),

    // 47. 기본3__Q10 (IMG_0366, 0393, 0367, 0394 STD: NUM_CARDS)
    def('5-1__5-1_수학_4단원_기본3__Q10', '기본3', '상', '문제해결', (rng) => {
      const cardSets = [
        [2, 3, 4, 6], [2, 3, 5, 6], [3, 4, 6, 8], [2, 4, 5, 9], [3, 5, 6, 9], [2, 3, 6, 7]
      ];
      const cards = U.pick(rng, cardSets);
      let cnt = 0;
      const list = [];
      for (let i = 0; i < cards.length; i++) {
        for (let j = i + 1; j < cards.length; j++) {
          if (U.gcd(cards[i], cards[j]) === 1) {
            cnt++;
            list.push(`${cards[i]}/${cards[j]}`);
          }
        }
      }
      const svg = PT.combineSideBySide(
        cards.map(v => PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: String(v) })),
        10
      );
      return {
        type: 'short',
        question: '주어진 4장의 숫자 카드 중에서 2장을 선택하여 진분수를 만들려고 합니다. 만들 수 있는 진분수 중 기약분수는 모두 몇 개인가요? (숫자만 쓰세요.)',
        answer: String(cnt),
        solution: `만들 수 있는 기약분수는 ${list.join(', ')}로 모두 ${cnt}개입니다.`,
        svg
      };
    }),

    // 48. 기본3__Q11
    def('5-1__5-1_수학_4단원_기본3__Q11', '기본3', '하', '이해', (rng) => {
      const pairs = [[5, 8, 7, 12], [3, 4, 5, 6], [2, 9, 5, 6], [3, 10, 7, 15]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      return {
        type: 'short',
        question: `분모의 최소공배수를 공통분모로 하여 (${n1}/${d1}, ${n2}/${d2})를 통분할 때, 공통분모는 얼마인가요?`,
        answer: String(L),
        solution: `${d1}과 ${d2}의 최소공배수는 ${L}입니다.`
      };
    }),

    // 49. 기본3__Q12
    def('5-1__5-1_수학_4단원_기본3__Q12', '기본3', '상', '문제해결', (rng) => {
      const pairs = [[12, 15], [8, 12], [10, 12], [6, 15]];
      const [d1, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const bad = L - 20 > 0 ? L - 20 : L + 10;
      const list = U.shuffle(rng, [
        { v: bad, bad: true },
        { v: L, bad: false },
        { v: L * 2, bad: false },
        { v: L * 4, bad: false }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const ans = labels[list.findIndex(x => x.bad)];
      return {
        type: 'short',
        question: `1/${d1}과 1/${d2}을 통분할 때 공통분모가 될 수 없는 수의 기호를 쓰세요.\n㉠ ${list[0].v}   ㉡ ${list[1].v}   ㉢ ${list[2].v}   ㉣ ${list[3].v}`,
        answer: ans,
        solution: `${d1}과 ${d2}의 최소공배수는 ${L}이므로 ${L}의 배수가 아닌 ${bad}(${ans})은 공통분모가 될 수 없습니다.`
      };
    }),

    // 50. 기본3__Q13
    def('5-1__5-1_수학_4단원_기본3__Q13', '기본3', '중', '계산', (rng) => {
      const pairs = [[2, 3, 3, 5], [3, 4, 2, 5], [1, 6, 3, 8], [5, 6, 7, 10]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const m1 = n1 * (L / d1), m2 = n2 * (L / d2);
      const correct = `(${m1}/${L}, ${m2}/${L})`;
      const mc = U.makeMc(rng, correct, [
        `(${m1 + 1}/${L}, ${m2}/${L})`,
        `(${m1}/${L}, ${m2 + 1}/${L})`,
        `(${n1}/${L}, ${n2}/${L})`,
        `(${m2}/${L}, ${m1}/${L})`
      ]);
      return {
        type: 'mc',
        question: `(${n1}/${d1}, ${n2}/${d2})를 최소공배수로 바르게 통분한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `공통분모 ${L}로 통분하면 ${correct}입니다.`
      };
    }),

    // 51. 기본3__Q14
    def('5-1__5-1_수학_4단원_기본3__Q14', '기본3', '하', '계산', (rng) => {
      const pairs = [[3, 7, 5, 9], [2, 5, 4, 7], [3, 4, 2, 9], [5, 6, 4, 7]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const prod = d1 * d2;
      const ans = n1 * d2;
      return {
        type: 'short',
        question: `두 분모의 곱을 공통분모로 하여 (${n1}/${d1}, ${n2}/${d2})를 (㉠/${prod}, ${n2 * d1}/${prod})으로 통분했습니다. ㉠에 알맞은 수는 얼마인가요?`,
        answer: String(ans),
        solution: `${n1} × ${d2} = ${ans}입니다.`
      };
    }),

    // 52. 기본3__Q15
    def('5-1__5-1_수학_4단원_기본3__Q15', '기본3', '중', '이해', (rng) => {
      const pairs = [[3, 4, 5, 7], [4, 5, 5, 6], [2, 3, 5, 8], [5, 7, 3, 4]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const ans = n1 * d2 > n2 * d1 ? '>' : '<';
      return {
        type: 'short',
        question: `${n1}/${d1}과 ${n2}/${d2}의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${n1}/${d1}  ○  ${n2}/${d2}`,
        answer: ans,
        solution: `통분하면 ${n1 * d2}/${d1 * d2} ${ans} ${n2 * d1}/${d1 * d2}이므로 ${ans}입니다.`
      };
    }),

    // 53. 기본3__Q16
    def('5-1__5-1_수학_4단원_기본3__Q16', '기본3', '중', '계산', (rng) => {
      const pairs = [[3, 5, 4, 7], [5, 8, 2, 3], [4, 9, 3, 7], [5, 6, 7, 8], [2, 5, 3, 8]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const smaller = (n1 * d2 < n2 * d1) ? `${n1}/${d1}` : `${n2}/${d2}`;
      return {
        type: 'short',
        question: `두 분수 ${n1}/${d1}과 ${n2}/${d2} 중에서 더 작은 분수를 쓰세요. (예: 2/5)`,
        answer: smaller,
        solution: `통분하여 비교하면 더 작은 분수는 ${smaller}입니다.`
      };
    }),

    // 54. 기본3__Q17
    def('5-1__5-1_수학_4단원_기본3__Q17', '기본3', '중', '추론', (rng) => {
      const sets = [
        [[3, 4], [5, 8], [7, 10]],
        [[4, 5], [7, 9], [5, 6]],
        [[2, 3], [5, 7], [7, 12]],
        [[3, 5], [5, 8], [7, 12]]
      ];
      const arr = U.shuffle(rng, U.pick(rng, sets));
      const labels = ['가', '나', '다'];
      let maxI = 0;
      for (let i = 1; i < 3; i++) if (arr[i][0] / arr[i][1] > arr[maxI][0] / arr[maxI][1]) maxI = i;
      return {
        type: 'short',
        question: `각 그릇에 들어 있는 물의 양을 보고 물이 가장 많이 들어 있는 그릇의 기호를 쓰세요.\n가: ${arr[0][0]}/${arr[0][1]} L   나: ${arr[1][0]}/${arr[1][1]} L   다: ${arr[2][0]}/${arr[2][1]} L`,
        answer: labels[maxI],
        solution: `세 분수를 통분하여 비교하면 물이 가장 많이 들어 있는 그릇은 ${labels[maxI]}입니다.`
      };
    }),

    // 55. 기본3__Q18
    def('5-1__5-1_수학_4단원_기본3__Q18', '기본3', '하', '이해', (rng) => {
      const [n, d, dec] = U.pick(rng, [[3, 5, 0.6], [2, 5, 0.4], [4, 5, 0.8], [3, 4, 0.75], [1, 4, 0.25]]);
      const other = Number((dec + U.pick(rng, [-0.1, 0.1])).toFixed(2));
      const ans = dec > other ? '>' : '<';
      return {
        type: 'short',
        question: `분수를 소수로 나타내어 두 수의 크기를 비교하고 ○ 안에 > 또는 <를 써넣으세요.\n${n}/${d}  ○  ${other}`,
        answer: ans,
        solution: `${n}/${d} = ${dec}이므로 ${dec} ${ans} ${other}입니다.`
      };
    }),

    // 56. 기본3__Q19
    def('5-1__5-1_수학_4단원_기본3__Q19', '기본3', '중', '계산', (rng) => {
      const [n, d, dec] = U.pick(rng, DEC_FRACS);
      const other = Number(Math.max(0.1, dec + U.pick(rng, [-0.07, 0.07])).toFixed(2));
      const ans = dec > other ? '>' : '<';
      return {
        type: 'short',
        question: `분수와 소수의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${n}/${d}  ○  ${other}`,
        answer: ans,
        solution: `${n}/${d} = ${dec}이므로 ${dec} ${ans} ${other}입니다.`
      };
    }),

    // 57. 기본3__Q20
    def('5-1__5-1_수학_4단원_기본3__Q20', '기본3', '상', '문제해결', (rng) => {
      const baseW = U.randInt(rng, 36, 46);
      const [n, d, dec] = U.pick(rng, [[3, 5, 0.6], [3, 4, 0.75], [7, 20, 0.35], [13, 20, 0.65], [4, 5, 0.8]]);
      const w2 = Number((baseW + dec).toFixed(2));
      const w1 = Number((w2 + U.pick(rng, [-0.15, 0.15])).toFixed(2));
      const ans = w1 > w2 ? '호준' : '희성';
      return {
        type: 'short',
        question: `호준이의 몸무게는 ${w1} kg이고 희성이의 몸무게는 ${baseW}와 ${n}/${d} kg입니다. 두 사람이 시소를 탄다면 아래로 내려가는 사람은 누구인가요? (두 글자)`,
        answer: ans,
        solution: `희성이의 몸무게는 ${w2} kg이고 호준이는 ${w1} kg이므로 더 무거운 ${ans} 쪽이 아래로 내려갑니다.`
      };
    }),

    // 58. 기본4__Q02
    def('5-1__5-1_수학_4단원_기본4__Q02', '기본4', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 5], [3, 5], [3, 4], [4, 7]]);
      const k = U.randInt(rng, 2, 5);
      return {
        type: 'short',
        question: `크기가 같은 분수가 되도록 □ 안에 알맞은 수를 써넣으세요.\n${n}/${d} = ${n * k}/□`,
        answer: String(d * k),
        solution: `${d} × ${k} = ${d * k}입니다.`
      };
    }),

    // 59. 기본4__Q03
    def('5-1__5-1_수학_4단원_기본4__Q03', '기본4', '하', '계산', (rng) => {
      const [n, d] = U.pick(rng, [[2, 3], [3, 4], [2, 5], [3, 5]]);
      const list = U.shuffle(rng, [
        { txt: `${n * 2}/${d * 2}`, match: true },
        { txt: `${n * 3}/${d * 3}`, match: true },
        { txt: `${n * 2 + 1}/${d * 2}`, match: false },
        { txt: `${n * 3}/${d * 3 + 2}`, match: false }
      ]);
      const labels = ['㉠', '㉡', '㉢', '㉣'];
      const idxs = list.map((x, i) => x.match ? labels[i] : null).filter(Boolean);
      const correct = idxs.join(', ');
      const allPairs = ['㉠, ㉡', '㉠, ㉢', '㉠, ㉣', '㉡, ㉢', '㉡, ㉣', '㉢, ㉣'];
      const mc = U.makeMc(rng, correct, allPairs.filter(p => p !== correct));
      return {
        type: 'mc',
        question: `다음 중 크기가 같은 두 분수를 바르게 짝지은 것은 어느 것인가요?\n㉠ ${list[0].txt}   ㉡ ${list[1].txt}   ㉢ ${list[2].txt}   ㉣ ${list[3].txt}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${correct}는 모두 기약분수 ${n}/${d}로 크기가 같습니다.`
      };
    }),

    // 60. 기본4__Q04 (IMG_0395 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_4단원_기본4__Q04', '기본4', '하', '추론', (rng) => {
      const names = U.shuffle(rng, ['재민', '수진', '민기']);
      const bad = names[0];
      const [n1, d1] = U.pick(rng, [[2, 3], [3, 4], [2, 5]]);
      const [n2, d2] = U.pick(rng, [[3, 5], [4, 7], [5, 6]]);
      const speakers = U.shuffle(rng, [
        { name: bad, side: 'left', color: 'rose', lines: [`${n1 * 4}/${d1 * 4}를 약분하면`, `${n1 * 2}/${d1 * 4}야.`] },
        { name: names[1], side: 'right', color: 'sky', lines: [`${n2 * 3}/${d2 * 3}를 약분하면`, `${n2}/${d2}야.`] }
      ]);
      speakers[0].side = 'left';
      speakers[1].side = 'right';
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', { speakers });
      return {
        type: 'short',
        question: '그림을 보고 약분을 잘못한 친구의 이름을 쓰세요. (두 글자)',
        answer: bad,
        solution: `${bad}는 분자만 2로 나누고 분모는 나누지 않았으므로 약분을 잘못했습니다.`,
        svg
      };
    }),

    // 61. 기본4__Q05 (IMG_0396 STD: FRAC_NUM_LINE)
    def('5-1__5-1_수학_4단원_기본4__Q05', '기본4', '상', '문제해결', (rng) => {
      const pairs = [[6, 8], [4, 6], [4, 8], [6, 9], [6, 10], [8, 10], [8, 12], [9, 12], [10, 12]];
      const [tick, divs] = U.pick(rng, pairs);
      const [rn, rd] = U.reduceFrac(tick, divs);
      const svg = PT.renderTemplate('TPL_G5_B4_11_FRAC_NUM_LINE', {
        mode: 'line',
        divisions: divs,
        markerTick: tick,
        markerLabel: '㉠'
      });
      return {
        type: 'short',
        question: '수직선에서 ㉠이 나타내는 분수를 기약분수로 나타내세요. (예: 3/4)',
        answer: `${rn}/${rd}`,
        solution: `0과 1 사이를 ${divs}등분한 ${tick}번째 눈금이므로 ${tick}/${divs}이고, 기약분수로 약분하면 ${rn}/${rd}입니다.`,
        svg
      };
    }),

    // 62. 기본4__Q06
    def('5-1__5-1_수학_4단원_기본4__Q06', '기본4', '중', '계산', (rng) => {
      const pairs = [[2, 5, 3, 7], [3, 4, 2, 9], [4, 5, 3, 8], [2, 7, 5, 9]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const prod = d1 * d2;
      const correct = `(${n1 * d2}/${prod}, ${n2 * d1}/${prod})`;
      const mc = U.makeMc(rng, correct, [
        `(${n1}/${prod}, ${n2}/${prod})`,
        `(${n1 * d1}/${prod}, ${n2 * d2}/${prod})`,
        `(${n2 * d1}/${prod}, ${n1 * d2}/${prod})`,
        `(${n1 * d2 + 1}/${prod}, ${n2 * d1}/${prod})`
      ]);
      return {
        type: 'mc',
        question: `두 분모의 곱을 공통분모로 하여 (${n1}/${d1}, ${n2}/${d2})를 바르게 통분한 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `공통분모는 ${d1} × ${d2} = ${prod}이므로 ${correct}입니다.`
      };
    }),

    // 63. 기본4__Q07
    def('5-1__5-1_수학_4단원_기본4__Q07', '기본4', '중', '추론', (rng) => {
      const pairs = [[6, 8], [8, 12], [6, 10], [9, 12], [10, 15], [12, 15]];
      const [d1, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const cnt = Math.floor(99 / L);
      const mc = U.makeMc(rng, `${cnt}개`, [`${Math.max(1, cnt - 1)}개`, `${cnt + 1}개`, `${cnt + 2}개`, `${cnt + 3}개`]);
      return {
        type: 'mc',
        question: `두 분수 (1/${d1}, 1/${d2})를 통분할 때, 공통분모가 될 수 있는 수 중에서 100보다 작은 수는 모두 몇 개인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `최소공배수는 ${L}이므로 100보다 작은 ${L}의 배수는 모두 ${cnt}개입니다.`
      };
    }),

    // 64. 기본4__Q08
    def('5-1__5-1_수학_4단원_기본4__Q08', '기본4', '중', '계산', (rng) => {
      const pairs = [[3, 7, 4, 9], [5, 8, 7, 12], [4, 7, 5, 8], [2, 3, 7, 10], [3, 5, 5, 8]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const ans = n1 * d2 > n2 * d1 ? '>' : '<';
      return {
        type: 'short',
        question: `두 분수의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${n1}/${d1}  ○  ${n2}/${d2}`,
        answer: ans,
        solution: `통분하면 ${n1 * d2}/${d1 * d2} ${ans} ${n2 * d1}/${d1 * d2}이므로 ${ans}입니다.`
      };
    }),

    // 65. 기본4__Q09
    def('5-1__5-1_수학_4단원_기본4__Q09', '기본4', '상', '문제해결', (rng) => {
      const pairs = [[3, 4, 4, 5], [5, 6, 7, 8], [2, 3, 5, 7], [4, 7, 3, 5], [5, 8, 7, 10]];
      const [n1, d1, n2, d2] = U.pick(rng, pairs);
      const swap = U.randInt(rng, 0, 1) === 1;
      const kN = swap ? n2 : n1, kD = swap ? d2 : d1;
      const sN = swap ? n1 : n2, sD = swap ? d1 : d2;
      const ans = kN * sD > sN * kD ? '국어' : '과학';
      return {
        type: 'short',
        question: `소연이는 오늘 국어 숙제를 ${kN}/${kD}시간, 과학 숙제를 ${sN}/${sD}시간 동안 하였습니다. 숙제를 하는 데 더 오랜 시간이 걸린 과목은 무엇인가요? (두 글자)`,
        answer: ans,
        solution: `${kN}/${kD}와 ${sN}/${sD}를 통분하여 비교하면 ${ans} 숙제 시간이 더 깁니다.`
      };
    }),

    // 66. 기본4__Q10
    def('5-1__5-1_수학_4단원_기본4__Q10', '기본4', '중', '이해', (rng) => {
      const [n, d, dec] = U.pick(rng, [[3, 4, 0.75], [3, 5, 0.6], [17, 25, 0.68], [13, 20, 0.65], [4, 5, 0.8]]);
      const other = Number((dec + U.pick(rng, [-0.03, 0.03])).toFixed(2));
      const ans = other > dec ? '>' : '<';
      return {
        type: 'short',
        question: `${other}와 ${n}/${d}의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${other}  ○  ${n}/${d}`,
        answer: ans,
        solution: `${n}/${d} = ${dec}이므로 ${other} ${ans} ${dec}입니다.`
      };
    })
  ];

  const mod = { unit: UNIT, unit_name: UNIT_NAME, items };
  global.G5_UNIT4 = mod;
  
})(typeof window !== 'undefined' ? window : globalThis);


// === unit5_분수의_덧셈과_뺄셈.js ===
(function (global) {
  'use strict';

  const U = global.G5_MATH_UTIL;
  const PT = global.G5_PT_ADAPTER;

  const UNIT = 5;
  const UNIT_NAME = '분수의 덧셈과 뺄셈';

  function addFrac(n1, d1, n2, d2) {
    return U.reduceFrac(n1 * d2 + n2 * d1, d1 * d2);
  }
  function subFrac(n1, d1, n2, d2) {
    return U.reduceFrac(n1 * d2 - n2 * d1, d1 * d2);
  }
  function fracStr(n, d) {
    return U.fmtMixed(n, d);
  }
  function fracDistractors(n, d, unitSuffix) {
    const suf = unitSuffix ? ` ${unitSuffix}` : '';
    const [rn, rd] = U.reduceFrac(n, d);
    const out = [];
    const deltas = [1, -1, 2, -2, 3, -3, rd, -rd];
    for (const del of deltas) {
      const cn = rn + del;
      if (cn > 0) out.push(U.fmtMixed(cn, rd) + suf);
    }
    out.push(U.fmtMixed(rn, rd + 1) + suf);
    return out;
  }

  // Generators for specific Unit 5 sub-types
  function pickNoCarryProper(rng) {
    const pairs = [
      [1, 4, 1, 3], [1, 5, 1, 4], [1, 6, 1, 4], [2, 5, 1, 3],
      [1, 3, 2, 5], [1, 4, 2, 5], [1, 6, 2, 5], [1, 8, 1, 4],
      [1, 6, 1, 3], [2, 7, 1, 3], [1, 5, 3, 8], [1, 4, 1, 6]
    ];
    return U.pick(rng, pairs);
  }
  function pickCarryProper(rng) {
    const pairs = [
      [3, 4, 2, 3], [4, 5, 1, 2], [5, 6, 3, 4], [2, 3, 4, 5],
      [5, 8, 2, 3], [3, 4, 3, 5], [5, 6, 2, 5], [7, 8, 1, 3],
      [4, 5, 3, 4], [5, 6, 1, 2], [7, 10, 3, 4], [5, 8, 3, 5]
    ];
    return U.pick(rng, pairs);
  }
  function pickSubProper(rng) {
    const pairs = [
      [5, 6, 1, 4], [3, 4, 1, 3], [4, 5, 1, 2], [7, 8, 1, 3],
      [5, 6, 2, 5], [3, 4, 2, 5], [7, 10, 1, 4], [5, 8, 1, 3],
      [4, 5, 1, 3], [5, 6, 3, 8], [7, 9, 1, 2], [3, 5, 1, 4]
    ];
    return U.pick(rng, pairs);
  }

  function def(id, level, diff, behavior, fn) {
    return {
      id,
      unit: UNIT,
      unit_name: UNIT_NAME,
      difficulty: U.mapDifficulty(level, diff, behavior),
      generate: function (seed) {
        const rng = U.itemRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          unit_name: UNIT_NAME,
          difficulty: U.mapDifficulty(level, diff, behavior),
          type: res.type,
          question: res.question,
          choices: res.type === 'mc' ? res.choices : undefined,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const items = [
    // 01. 기본1__Q01 (IMG_0397, 0398 STD: FRAC_BARS single)
    def('5-1__5-1_수학_5단원_기본1__Q01', '기본1', '하', '이해', (rng) => {
      const cfg = U.pick(rng, [
        { total: 10, s1: 5, s2: 2, f1: '1/2', f2: '1/5' },
        { total: 12, s1: 4, s2: 3, f1: '1/3', f2: '1/4' },
        { total: 12, s1: 6, s2: 4, f1: '1/2', f2: '1/3' },
        { total: 10, s1: 4, s2: 3, f1: '2/5', f2: '3/10' },
        { total: 8, s1: 4, s2: 3, f1: '1/2', f2: '3/8' }
      ]);
      const sumN = cfg.s1 + cfg.s2;
      const [rn, rd] = U.reduceFrac(sumN, cfg.total);
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_12_FRAC_BARS', { mode: 'single', total: cfg.total, shaded: cfg.s1 }),
        PT.renderTemplate('TPL_G5_B4_12_FRAC_BARS', { mode: 'single', total: cfg.total, shaded: cfg.s2 })
      ], 16);
      return {
        type: 'short',
        question: `그림의 두 분수 막대를 보고 덧셈을 계산하여 기약분수로 나타내세요.\n${cfg.f1} + ${cfg.f2}`,
        answer: `${rn}/${rd}`,
        solution: `통분하면 ${cfg.s1}/${cfg.total} + ${cfg.s2}/${cfg.total} = ${sumN}/${cfg.total}이고 기약분수로 나타내면 ${rn}/${rd}입니다.`,
        svg
      };
    }),

    // 02. 기본1__Q02
    def('5-1__5-1_수학_5단원_기본1__Q02', '기본1', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 덧셈을 계산한 결과는 얼마인가요?\n${n1}/${d1} + ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 더하면 ${ansStr}입니다.`
      };
    }),

    // 03. 기본1__Q03
    def('5-1__5-1_수학_5단원_기본1__Q03', '기본1', '하', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd} kg`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'kg'));
      return {
        type: 'mc',
        question: `${n1}/${d1} kg짜리 사과 1개와 ${n2}/${d2} kg짜리 참외 1개의 무게의 합은 몇 kg인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${rn}/${rd}(kg)입니다.`
      };
    }),

    // 04. 기본1__Q04
    def('5-1__5-1_수학_5단원_기본1__Q04', '기본1', '하', '이해', (rng) => {
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const L = U.lcm(d1, d2);
      const sumN = n1 * (L / d1) + n2 * (L / d2);
      return {
        type: 'short',
        question: `두 분수를 최소공배수(${L})로 통분하여 더할 때, □ 안에 알맞은 수를 써넣으세요.\n${n1}/${d1} + ${n2}/${d2} = □/${L}`,
        answer: String(sumN),
        solution: `${n1 * (L / d1)}/${L} + ${n2 * (L / d2)}/${L} = ${sumN}/${L}이므로 □ = ${sumN}입니다.`
      };
    }),

    // 05. 기본1__Q05
    def('5-1__5-1_수학_5단원_기본1__Q05', '기본1', '중', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 덧셈의 계산 결과로 알맞은 것은 어느 것인가요?\n${n1}/${d1} + ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 더한 뒤 대분수로 나타내면 ${ansStr}입니다.`
      };
    }),

    // 06. 기본1__Q06
    def('5-1__5-1_수학_5단원_기본1__Q06', '기본1', '중', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${fracStr(rn, rd)} m`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'm'));
      return {
        type: 'mc',
        question: `길이가 ${n1}/${d1} m인 막대와 ${n2}/${d2} m인 막대가 한 개씩 있습니다. 두 막대를 겹치지 않게 이어 붙이면 전체 길이는 몇 m가 될까요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${fracStr(rn, rd)}(m)입니다.`
      };
    }),

    // 07. 기본1__Q07
    def('5-1__5-1_수학_5단원_기본1__Q07', '기본1', '중', '이해', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const L = U.lcm(d1, d2);
      const imp1 = (w1 * d1 + n1) * (L / d1);
      const imp2 = (w2 * d2 + n2) * (L / d2);
      const ans = imp1 + imp2;
      const mc = U.makeMc(rng, String(ans), [String(ans - 4), String(ans - 2), String(ans + 2), String(ans + 5)]);
      return {
        type: 'mc',
        question: `대분수를 가분수로 고쳐 최소공배수(${L})로 통분하여 계산할 때, ㉠ + ㉡은 얼마인가요?\n(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2}) = ㉠/${L} + ㉡/${L}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠ = ${imp1}, ㉡ = ${imp2}이므로 ㉠ + ㉡ = ${ans}입니다.`
      };
    }),

    // 08. 기본1__Q08
    def('5-1__5-1_수학_5단원_기본1__Q08', '기본1', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const rightStr = fracStr(rn, rd);
      const wrongStr = fracStr(rn - rd, rd); // forgot carry
      const swap = U.randInt(rng, 0, 1) === 1;
      const eA = `${w1}와 ${n1}/${d1} + ${w2}와 ${n2}/${d2} = ${swap ? wrongStr : rightStr}`;
      const eB = `${w1}와 ${n1}/${d1} + ${w2}와 ${n2}/${d2} = ${swap ? rightStr : wrongStr}`;
      const ans = swap ? '㉠' : '㉡';
      return {
        type: 'short',
        question: `계산이 잘못된 식의 기호를 쓰세요.\n㉠ ${eA}\n㉡ ${eB}`,
        answer: ans,
        solution: `바른 계산 결과는 ${rightStr}이므로 잘못 계산한 식은 ${ans}입니다.`
      };
    }),

    // 09. 기본1__Q09
    def('5-1__5-1_수학_5단원_기본1__Q09', '기본1', '하', '계산', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 두 대분수의 합을 기약분수(대분수)로 나타내세요.\n(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `자연수 부분과 분수 부분을 각각 더해 정리하면 ${ansStr}입니다.`
      };
    }),

    // 10. 기본1__Q10
    def('5-1__5-1_수학_5단원_기본1__Q10', '기본1', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `□ 안에 알맞은 수는 얼마인가요?\n□ - (${w1}와 ${n1}/${d1}) = ${w2}와 ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `□ = (${w2}와 ${n2}/${d2}) + (${w1}와 ${n1}/${d1}) = ${ansStr}입니다.`
      };
    }),

    // 11. 기본1__Q11
    def('5-1__5-1_수학_5단원_기본1__Q11', '기본1', '하', '이해', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `두 분수를 통분하여 뺄셈을 계산하고 기약분수로 나타내세요.\n${n1}/${d1} - ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 뺀 뒤 약분하면 ${ansStr}입니다.`
      };
    }),

    // 12. 기본1__Q12
    def('5-1__5-1_수학_5단원_기본1__Q12', '기본1', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `빈 곳에 알맞은 수는 얼마인가요?\n${n1}/${d1} - ${n2}/${d2} = □`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} - ${n2}/${d2} = ${ansStr}입니다.`
      };
    }),

    // 13. 기본1__Q13
    def('5-1__5-1_수학_5단원_기본1__Q13', '기본1', '중', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      let [n3, d3, n4, d4] = pickSubProper(rng);
      for (let tries = 0; tries < 8 && n1 === n3 && d1 === d3 && n2 === n4 && d2 === d4; tries++) {
        [n3, d3, n4, d4] = pickSubProper(rng);
      }
      const [r1n, r1d] = subFrac(n1, d1, n2, d2);
      const [r2n, r2d] = subFrac(n3, d3, n4, d4);
      const lhs = r1n / r1d, rhs = r2n / r2d;
      const ans = Math.abs(lhs - rhs) < 1e-9 ? '=' : (lhs > rhs ? '>' : '<');
      return {
        type: 'short',
        question: `계산 결과의 크기를 비교하여 ○ 안에 >, =, < 중 알맞은 기호를 쓰세요.\n${n1}/${d1} - ${n2}/${d2}  ○  ${n3}/${d3} - ${n4}/${d4}`,
        answer: ans,
        solution: `좌변은 ${r1n}/${r1d}, 우변은 ${r2n}/${r2d}이므로 알맞은 기호는 ${ans}입니다.`
      };
    }),

    // 14. 기본1__Q14 (IMG_0399 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_5단원_기본1__Q14', '기본1', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 2);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [{
          name: '지영',
          side: 'left',
          color: 'rose',
          lines: [`내가 뽑은 수는 (${w1}와 ${n1}/${d1})보다`, `(${w2}와 ${n2}/${d2})만큼 작은 수야.`]
        }]
      });
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: '지영이가 뽑은 수 카드는 얼마인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${ansStr}입니다.`,
        svg
      };
    }),

    // 15. 기본1__Q15
    def('5-1__5-1_수학_5단원_기본1__Q15', '기본1', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 5, 8), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const wholeDiff = Math.floor(rn / rd);
      const upper = wholeDiff + U.randInt(rng, 3, 6);
      const cnt = upper - wholeDiff - 1;
      return {
        type: 'short',
        question: `□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요? (숫자만 쓰세요.)\n(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) < □ < ${upper}`,
        answer: String(cnt),
        solution: `좌변은 ${fracStr(rn, rd)}이므로 ${wholeDiff + 1}부터 ${upper - 1}까지 모두 ${cnt}개입니다.`
      };
    }),

    // 16. 기본1__Q16
    def('5-1__5-1_수학_5단원_기본1__Q16', '기본1', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 1);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} L`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'L'));
      return {
        type: 'mc',
        question: `대영이는 ${w1}와 ${n1}/${d1} L의 물이 든 물뿌리개로 꽃밭에 ${w2}와 ${n2}/${d2} L의 물을 뿌렸습니다. 뿌리고 남은 물은 몇 L인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(L)입니다.`
      };
    }),

    // 17. 기본1__Q17
    def('5-1__5-1_수학_5단원_기본1__Q17', '기본1', '하', '이해', (rng) => {
      const w1 = U.randInt(rng, 3, 6), w2 = U.randInt(rng, 1, w1 - 1);
      // Borrow required: f1 < f2
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `받아내림을 이용하여 다음 뺄셈을 계산하세요.\n(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `자연수 부분에서 1을 받아내림하여 계산하면 ${ansStr}입니다.`
      };
    }),

    // 18. 기본1__Q18 (IMG_0400, 0401 UNIQUE/A: OBJECT_ICONS pencilBar)
    def('5-1__5-1_수학_5단원_기본1__Q18', '기본1', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 10, 15), w2 = U.randInt(rng, 6, w1 - 2);
      const [n2, d2, n1, d1] = pickSubProper(rng); // borrow
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} cm`;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'pencilBar', lenPx: 220, color: '#6366f1', accent: '#4338ca' }),
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'pencilBar', lenPx: 165, color: '#0ea5e9', accent: '#0369a1' })
      ], 16);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'cm'));
      return {
        type: 'mc',
        question: `그림의 두 연필의 길이가 각각 ${w1}와 ${n1}/${d1} cm, ${w2}와 ${n2}/${d2} cm입니다. 두 연필의 길이의 차는 몇 cm인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(cm)입니다.`,
        svg
      };
    }),

    // 19. 기본1__Q19
    def('5-1__5-1_수학_5단원_기본1__Q19', '기본1', '중', '계산', (rng) => {
      const [a1, b1, a2, b2] = pickNoCarryProper(rng); // < 1
      const [c1, d1, c2, d2] = pickCarryProper(rng);   // > 1
      const w = U.randInt(rng, 3, 5);
      const list = U.shuffle(rng, [
        { expr: `${a1}/${b1} + ${a2}/${b2}`, lt1: true },
        { expr: `${c1}/${d1} + ${c2}/${d2}`, lt1: false },
        { expr: `(${w}와 ${c1}/${d1}) - (1과 ${a1}/${b1})`, lt1: false }
      ]);
      const labels = ['㉠', '㉡', '㉢'];
      const ans = labels[list.findIndex(x => x.lt1)];
      return {
        type: 'short',
        question: `계산 결과가 1보다 작은 식의 기호를 쓰세요.\n㉠ ${list[0].expr}\n㉡ ${list[1].expr}\n㉢ ${list[2].expr}`,
        answer: ans,
        solution: `${a1}/${b1} + ${a2}/${b2}는 1보다 작고 나머지 두 식은 1보다 크므로 정답은 ${ans}입니다.`
      };
    }),

    // 20. 기본1__Q20
    def('5-1__5-1_수학_5단원_기본1__Q20', '기본1', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 2, 4), w2 = w1 + U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickSubProper(rng); // f1 > f2 so (w2+f2)-(w1+f1) borrows
      const [rn, rd] = subFrac(w2 * d2 + n2, d2, w1 * d1 + n1, d1);
      const ansStr = `${fracStr(rn, rd)} m`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'm'));
      return {
        type: 'mc',
        question: `작년에 잰 나무의 높이는 ${w1}와 ${n1}/${d1} m였습니다. 올해 잰 나무의 높이가 ${w2}와 ${n2}/${d2} m라면 작년에 비해 몇 m 자란 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w2}와 ${n2}/${d2}) - (${w1}와 ${n1}/${d1}) = ${fracStr(rn, rd)}(m)입니다.`
      };
    }),

    // 21. 기본2__Q01
    def('5-1__5-1_수학_5단원_기본2__Q01', '기본2', '하', '이해', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const L = U.lcm(d1, d2);
      const sumN = n1 * (L / d1) + n2 * (L / d2);
      return {
        type: 'short',
        question: `분모의 최소공배수(${L})를 공통분모로 하여 계산할 때, □ 안에 알맞은 수를 써넣으세요.\n${n1}/${d1} + ${n2}/${d2} = □/${L}`,
        answer: String(sumN),
        solution: `${n1 * (L / d1)}/${L} + ${n2 * (L / d2)}/${L} = ${sumN}/${L}이므로 □ = ${sumN}입니다.`
      };
    }),

    // 22. 기본2__Q02
    def('5-1__5-1_수학_5단원_기본2__Q02', '기본2', '하', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `${n1}/${d1}보다 ${n2}/${d2}만큼 더 큰 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${ansStr}입니다.`
      };
    }),

    // 23. 기본2__Q03
    def('5-1__5-1_수학_5단원_기본2__Q03', '기본2', '하', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `아이스크림을 태경이는 전체의 ${n1}/${d1}만큼 먹었고 민우는 전체의 ${n2}/${d2}만큼 먹었습니다. 두 사람이 먹은 양은 전체의 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${ansStr}입니다.`
      };
    }),

    // 24. 기본2__Q05 (IMG_0402 STD: FRAC_BARS joined)
    def('5-1__5-1_수학_5단원_기본2__Q05', '기본2', '중', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${fracStr(rn, rd)} m`;
      const svg = PT.renderTemplate('TPL_G5_B4_12_FRAC_BARS', {
        mode: 'joined',
        left: { num: n1, den: d1 },
        right: { num: n2, den: d2 },
        unit: 'm'
      });
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'm'));
      return {
        type: 'mc',
        question: '그림과 같이 두 막대를 이어 붙였을 때 전체 막대의 길이는 얼마인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${fracStr(rn, rd)}(m)입니다.`,
        svg
      };
    }),

    // 25. 기본2__Q06
    def('5-1__5-1_수학_5단원_기본2__Q06', '기본2', '상', '문제해결', (rng) => {
      const [a1, b1, a2, b2] = pickCarryProper(rng);
      let [c1, d1, c2, d2] = pickCarryProper(rng);
      const [r1n, r1d] = addFrac(a1, b1, a2, b2);
      let [r2n, r2d] = addFrac(c1, d1, c2, d2);
      if (r1n * r2d === r2n * r1d) { c1 = 1; d1 = 2; c2 = 1; d2 = 3; [r2n, r2d] = addFrac(1, 2, 1, 3); }
      const ans = r1n * r2d > r2n * r1d ? '㉠' : '㉡';
      return {
        type: 'short',
        question: `계산 결과가 더 큰 식의 기호를 쓰세요.\n㉠ ${a1}/${b1} + ${a2}/${b2}\n㉡ ${c1}/${d1} + ${c2}/${d2}`,
        answer: ans,
        solution: `㉠ = ${fracStr(r1n, r1d)}, ㉡ = ${fracStr(r2n, r2d)}이므로 더 큰 식은 ${ans}입니다.`
      };
    }),

    // 26. 기본2__Q07
    def('5-1__5-1_수학_5단원_기본2__Q07', '기본2', '하', '이해', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `자연수는 자연수끼리, 분수는 분수끼리 더하여 계산한 결과는 얼마인가요?\n(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1} + ${w2}) + (${n1}/${d1} + ${n2}/${d2}) = ${ansStr}입니다.`
      };
    }),

    // 27. 기본2__Q08
    def('5-1__5-1_수학_5단원_기본2__Q08', '기본2', '하', '계산', (rng) => {
      const w1 = U.randInt(rng, 1, 4), w2 = U.randInt(rng, 1, 4);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 덧셈을 계산하세요.\n(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 더한 뒤 대분수로 정리하면 ${ansStr}입니다.`
      };
    }),

    // 28. 기본2__Q09
    def('5-1__5-1_수학_5단원_기본2__Q09', '기본2', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 2, 4);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const swap = U.randInt(rng, 0, 1) === 1;
      const sameExpr = `(${w2}와 ${n1}/${d1}) + (${w1}와 ${n2}/${d2})`;
      const diffExpr = `(${w2 + 1}와 ${n1}/${d1}) + (${w1}와 ${n2}/${d2})`;
      const ans = swap ? '㉡' : '㉠';
      return {
        type: 'short',
        question: `주어진 식과 계산 결과가 같은 식의 기호를 쓰세요.\n[보기] (${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2})\n㉠ ${swap ? diffExpr : sameExpr}\n㉡ ${swap ? sameExpr : diffExpr}`,
        answer: ans,
        solution: `자연수의 합과 분수의 합이 모두 같은 식은 ${ans}입니다.`
      };
    }),

    // 29. 기본2__Q10
    def('5-1__5-1_수학_5단원_기본2__Q10', '기본2', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const floorVal = Math.floor(rn / rd);
      const hi = floorVal + U.randInt(rng, 3, 6);
      const cnt = hi - floorVal - 1;
      return {
        type: 'short',
        question: `□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요? (숫자만 쓰세요.)\n(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2}) < □ < ${hi}`,
        answer: String(cnt),
        solution: `좌변은 ${fracStr(rn, rd)}이므로 ${floorVal + 1}부터 ${hi - 1}까지 모두 ${cnt}개입니다.`
      };
    }),

    // 30. 기본2__Q11 (IMG_0403 STD: FRAC_BARS diff)
    def('5-1__5-1_수학_5단원_기본2__Q11', '기본2', '하', '이해', (rng) => {
      const cfg = U.pick(rng, [
        { total: 6, s1: 5, s2: 4 },
        { total: 8, s1: 7, s2: 4 },
        { total: 10, s1: 9, s2: 4 },
        { total: 12, s1: 11, s2: 6 },
        { total: 8, s1: 5, s2: 2 }
      ]);
      const diffN = cfg.s1 - cfg.s2;
      const [rn, rd] = U.reduceFrac(diffN, cfg.total);
      const svg = PT.renderTemplate('TPL_G5_B4_12_FRAC_BARS', {
        mode: 'diff',
        left: { total: cfg.total, shaded: cfg.s1 },
        right: { total: cfg.total, shaded: cfg.s2 }
      });
      return {
        type: 'short',
        question: `그림을 보고 두 분수의 차를 기약분수로 나타내세요.\n${cfg.s1}/${cfg.total} - ${cfg.s2}/${cfg.total}`,
        answer: `${rn}/${rd}`,
        solution: `${cfg.s1}/${cfg.total} - ${cfg.s2}/${cfg.total} = ${diffN}/${cfg.total}이고 약분하면 ${rn}/${rd}입니다.`,
        svg
      };
    }),

    // 31. 기본2__Q12
    def('5-1__5-1_수학_5단원_기본2__Q12', '기본2', '중', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 뺄셈을 계산하여 기약분수로 나타내세요.\n${n1}/${d1} - ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 뺀 뒤 약분하면 ${ansStr}입니다.`
      };
    }),

    // 32. 기본2__Q13 (IMG_0404 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_5단원_기본2__Q13', '기본2', '중', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [{
          name: '진영',
          side: 'left',
          color: 'sky',
          lines: [`${n1}/${d1}에서 ${n2}/${d2}를 뺀`, '수를 구했어.']
        }]
      });
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: '진영이가 구한 수는 얼마인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} - ${n2}/${d2} = ${ansStr}입니다.`,
        svg
      };
    }),

    // 33. 기본2__Q14
    def('5-1__5-1_수학_5단원_기본2__Q14', '기본2', '중', '계산', (rng) => {
      const [a1, b1, a2, b2] = pickNoCarryProper(rng);
      const w1 = U.randInt(rng, 3, 5), w2 = U.randInt(rng, 1, 2);
      const [c1, d1, c2, d2] = pickSubProper(rng);
      const [lN, lD] = addFrac(a1, b1, a2, b2);
      const [rN, rD] = subFrac(w1 * d1 + c1, d1, w2 * d2 + c2, d2);
      const ans = lN * rD > rN * lD ? '>' : '<';
      return {
        type: 'short',
        question: `두 식의 계산 결과를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${a1}/${b1} + ${a2}/${b2}  ○  (${w1}와 ${c1}/${d1}) - (${w2}와 ${c2}/${d2})`,
        answer: ans,
        solution: `좌변은 ${fracStr(lN, lD)}, 우변은 ${fracStr(rN, rD)}이므로 ${ans}입니다.`
      };
    }),

    // 34. 기본2__Q15 (IMG_0405 STD: CALC_CHAIN machine)
    def('5-1__5-1_수학_5단원_기본2__Q15', '기본2', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 1);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const svg = PT.renderTemplate('TPL_G5_B4_03_CALC_CHAIN', {
        mode: 'machine',
        left: { whole: w1, num: n1, den: d1 },
        op: '-',
        right: { whole: w2, num: n2, den: d2 }
      });
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: '계산 상자를 통과하여 나오는 빈 곳(?)에 알맞은 수는 얼마인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${ansStr}입니다.`,
        svg
      };
    }),

    // 35. 기본2__Q16
    def('5-1__5-1_수학_5단원_기본2__Q16', '기본2', '상', '문제해결', (rng) => {
      const wMin = U.randInt(rng, 1, 2);
      const wMid = wMin + 1;
      const wMax = wMin + U.randInt(rng, 2, 4);
      const [n1, d1, n2, d2] = pickSubProper(rng); // f1 > f2
      const [rn, rd] = subFrac(wMax * d1 + n1, d1, wMin * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const arr = U.shuffle(rng, [
        `${wMax}와 ${n1}/${d1}`,
        `${wMid}와 1/2`,
        `${wMin}와 ${n2}/${d2}`
      ]);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `주어진 세 수 중에서 가장 큰 분수와 가장 작은 분수의 차는 얼마인가요?\n${arr.join('   ')}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 큰 수는 ${wMax}와 ${n1}/${d1}, 가장 작은 수는 ${wMin}와 ${n2}/${d2}이므로 차는 ${ansStr}입니다.`
      };
    }),

    // 36. 기본2__Q17
    def('5-1__5-1_수학_5단원_기본2__Q17', '기본2', '하', '이해', (rng) => {
      const w1 = U.randInt(rng, 3, 6), w2 = U.randInt(rng, 1, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `대분수를 가분수로 고쳐 계산한 결과로 알맞은 것은 어느 것인가요?\n(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가분수로 고쳐 통분해 빼면 ${ansStr}입니다.`
      };
    }),

    // 37. 기본2__Q18
    def('5-1__5-1_수학_5단원_기본2__Q18', '기본2', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 뺄셈의 계산 결과는 얼마인가요?\n(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `받아내림하여 계산하면 ${ansStr}입니다.`
      };
    }),

    // 38. 기본2__Q19
    def('5-1__5-1_수학_5단원_기본2__Q19', '기본2', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 3, 6), w2 = U.randInt(rng, 1, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} L`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'L'));
      return {
        type: 'mc',
        question: `초콜릿맛 우유가 ${w1}와 ${n1}/${d1} L, 딸기맛 우유가 ${w2}와 ${n2}/${d2} L 있습니다. 초콜릿맛 우유는 딸기맛 우유보다 몇 L 더 많이 있나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(L)입니다.`
      };
    }),

    // 39. 기본2__Q20 (IMG_0406 STD: RECT_SQUARE)
    def('5-1__5-1_수학_5단원_기본2__Q20', '기본2', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 6, 10), w2 = U.randInt(rng, 3, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} cm`;
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'single',
        wPx: 150,
        hPx: 92,
        bottom: `${w1}와 ${n1}/${d1} cm`,
        right: `${w2}와 ${n2}/${d2} cm`,
        bottomLabelDy: 10,
        fill: '#e0f2fe'
      });
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'cm'));
      return {
        type: 'mc',
        question: '그림의 직사각형에서 가로는 세로보다 몇 cm 더 긴가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(cm)입니다.`,
        svg
      };
    }),

    // 40. 기본3__Q01
    def('5-1__5-1_수학_5단원_기본3__Q01', '기본3', '하', '이해', (rng) => {
      const [n1, d1, n2, d2] = U.pick(rng, [[2, 5, 1, 6], [1, 4, 2, 7], [1, 3, 2, 7], [2, 5, 1, 4], [1, 3, 1, 5]]);
      const prod = d1 * d2;
      const sumN = n1 * d2 + n2 * d1;
      return {
        type: 'short',
        question: `두 분모의 곱(${prod})을 공통분모로 하여 더할 때, □ 안에 알맞은 수를 써넣으세요.\n${n1}/${d1} + ${n2}/${d2} = □/${prod}`,
        answer: String(sumN),
        solution: `${n1 * d2}/${prod} + ${n2 * d1}/${prod} = ${sumN}/${prod}이므로 □ = ${sumN}입니다.`
      };
    }),

    // 41. 기본3__Q02
    def('5-1__5-1_수학_5단원_기본3__Q02', '기본3', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 덧셈을 계산하세요.\n${n1}/${d1} + ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 더하면 ${ansStr}입니다.`
      };
    }),

    // 42. 기본3__Q03 (IMG_0407, 0408 UNIQUE/A: OBJECT_ICONS itemBadge)
    def('5-1__5-1_수학_5단원_기본3__Q03', '기본3', '하', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd} kg`;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'itemBadge', kind: 'carrot', label: `당근 ${n1}/${d1}kg`, accent: '#ea580c', bg: '#ffedd5' }),
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'itemBadge', kind: 'onion', label: `양파 ${n2}/${d2}kg`, accent: '#65a30d', bg: '#ecfccb' })
      ], 16);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'kg'));
      return {
        type: 'mc',
        question: `당근(${n1}/${d1} kg)과 양파(${n2}/${d2} kg)의 무게의 합은 몇 kg인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${rn}/${rd}(kg)입니다.`,
        svg
      };
    }),

    // 43. 기본3__Q04 (IMG_0409 STD: FRAC_CIRCLES)
    def('5-1__5-1_수학_5단원_기본3__Q04', '기본3', '하', '이해', (rng) => {
      const cfg = U.pick(rng, [
        { den: 4, a: 3, b: 2 },
        { den: 6, a: 5, b: 4 },
        { den: 6, a: 5, b: 3 },
        { den: 8, a: 7, b: 5 },
        { den: 8, a: 5, b: 4 }
      ]);
      const [rn, rd] = U.reduceFrac(cfg.a + cfg.b, cfg.den);
      const ansStr = fracStr(rn, rd);
      const svg = PT.renderTemplate('TPL_G5_B4_13_FRAC_CIRCLES', cfg);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `그림의 원 조각을 보고 ${cfg.a}/${cfg.den} + ${cfg.b}/${cfg.den}을 계산한 결과는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${cfg.a}/${cfg.den} + ${cfg.b}/${cfg.den} = ${cfg.a + cfg.b}/${cfg.den} = ${ansStr}입니다.`,
        svg
      };
    }),

    // 44. 기본3__Q05
    def('5-1__5-1_수학_5단원_기본3__Q05', '기본3', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `빈 곳에 알맞은 수를 구하세요.\n${n1}/${d1} + ${n2}/${d2} = □`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${ansStr}입니다.`
      };
    }),

    // 45. 기본3__Q06
    def('5-1__5-1_수학_5단원_기본3__Q06', '기본3', '중', '추론', (rng) => {
      // Keep this adjacent word problem from repeating the calculation used by Q05.
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${fracStr(rn, rd)} m`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'm'));
      return {
        type: 'mc',
        question: `동생의 키는 ${n1}/${d1} m입니다. 수지가 동생보다 ${n2}/${d2} m 더 크다면 수지의 키는 몇 m인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${fracStr(rn, rd)}(m)입니다.`
      };
    }),

    // 46. 기본3__Q07
    def('5-1__5-1_수학_5단원_기본3__Q07', '기본3', '하', '계산', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `두 수 (${w1}와 ${n1}/${d1})과 (${w2}와 ${n2}/${d2})의 합은 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 수의 합은 ${ansStr}입니다.`
      };
    }),

    // 47. 기본3__Q08
    def('5-1__5-1_수학_5단원_기본3__Q08', '기본3', '중', '이해', (rng) => {
      const pairs = [[8, 16], [6, 12], [8, 12], [6, 18], [10, 15]];
      const [d1, d2] = U.pick(rng, pairs);
      const L = U.lcm(d1, d2);
      const good = [L, L * 2, L * 3, L * 4];
      const wrong = Math.floor(L / 2);
      const mc = U.makeMc(rng, String(wrong), good.map(String));
      return {
        type: 'mc',
        question: `(1과 5/${d1}) + (2와 7/${d2})을 계산할 때 공통분모가 될 수 없는 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `최소공배수는 ${L}이므로 ${L}보다 작은 ${wrong}은 공통분모가 될 수 없습니다.`
      };
    }),

    // 48. 기본3__Q09
    def('5-1__5-1_수학_5단원_기본3__Q09', '기본3', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [a1, b1, a2, b2] = pickCarryProper(rng);
      const [c1, d1, c2, d2] = pickNoCarryProper(rng);
      const swap = U.randInt(rng, 0, 1) === 1;
      const eL = swap ? `(${w1}와 ${c1}/${d1}) + (${w2}와 ${c2}/${d2})` : `(${w1}와 ${a1}/${b1}) + (${w2}와 ${a2}/${b2})`;
      const eR = swap ? `(${w1}와 ${a1}/${b1}) + (${w2}와 ${a2}/${b2})` : `(${w1}와 ${c1}/${d1}) + (${w2}와 ${c2}/${d2})`;
      const ans = swap ? '<' : '>';
      return {
        type: 'short',
        question: `계산 결과의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${eL}  ○  ${eR}`,
        answer: ans,
        solution: `받아올림이 있는 쪽의 합이 더 크므로 알맞은 기호는 ${ans}입니다.`
      };
    }),

    // 49. 기본3__Q10
    def('5-1__5-1_수학_5단원_기본3__Q10', '기본3', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `어떤 수에 (${w1}와 ${n1}/${d1})을 더해야 할 것을 잘못하여 뺐더니 (${w2}와 ${n2}/${d2})가 되었습니다. 어떤 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `어떤 수는 (${w2}와 ${n2}/${d2}) + (${w1}와 ${n1}/${d1}) = ${ansStr}입니다.`
      };
    }),

    // 50. 기본3__Q11
    def('5-1__5-1_수학_5단원_기본3__Q11', '기본3', '하', '이해', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const L = U.lcm(d1, d2);
      const diffN = n1 * (L / d1) - n2 * (L / d2);
      return {
        type: 'short',
        question: `최소공배수(${L})를 공통분모로 하여 계산할 때, □ 안에 알맞은 수를 써넣으세요.\n${n1}/${d1} - ${n2}/${d2} = □/${L}`,
        answer: String(diffN),
        solution: `${n1 * (L / d1)}/${L} - ${n2 * (L / d2)}/${L} = ${diffN}/${L}이므로 □ = ${diffN}입니다.`
      };
    }),

    // 51. 기본3__Q12
    def('5-1__5-1_수학_5단원_기본3__Q12', '기본3', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 뺄셈의 계산 결과는 얼마인가요?\n${n1}/${d1} - ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} - ${n2}/${d2} = ${ansStr}입니다.`
      };
    }),

    // 52. 기본3__Q13
    def('5-1__5-1_수학_5단원_기본3__Q13', '기본3', '상', '문제해결', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const swap = U.randInt(rng, 0, 1) === 1;
      const hStr = swap ? `${n2}/${d2}` : `${n1}/${d1}`;
      const sStr = swap ? `${n1}/${d1}` : `${n2}/${d2}`;
      const winner = swap ? '석민' : '혜수';
      const ansStr = `${winner}, ${rn}/${rd} m`;
      const mc = U.makeMc(rng, ansStr, [
        `${winner === '혜수' ? '석민' : '혜수'}, ${rn}/${rd} m`,
        `${winner}, ${rn + 1}/${rd} m`,
        `${winner}, ${Math.max(1, rn - 1)}/${rd} m`,
        `${winner}, ${rn}/${rd + 1} m`
      ]);
      return {
        type: 'mc',
        question: `혜수와 석민이가 멀리뛰기를 한 기록이 각각 ${hStr} m, ${sStr} m입니다. 누가 몇 m 더 멀리 뛰었나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${winner}가 ${n1}/${d1} - ${n2}/${d2} = ${rn}/${rd}(m) 더 멀리 뛰었습니다.`
      };
    }),

    // 53. 기본3__Q14 (IMG_0410, 0411 UNIQUE/A: OBJECT_ICONS eraserBar)
    def('5-1__5-1_수학_5단원_기본3__Q14', '기본3', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 5, 8), w2 = U.randInt(rng, 2, w1 - 1);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} cm`;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'eraserBar', lenPx: 190, color: '#facc15', border: '#a16207' }),
        PT.renderTemplate('TPL_G5_B4_09_OBJECT_ICONS', { mode: 'eraserBar', lenPx: 135, color: '#fde047', border: '#a16207' })
      ], 18);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'cm'));
      return {
        type: 'mc',
        question: `두 지우개의 길이가 각각 ${w1}와 ${n1}/${d1} cm, ${w2}와 ${n2}/${d2} cm입니다. 두 지우개의 길이의 차는 몇 cm인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(cm)입니다.`,
        svg
      };
    }),

    // 54. 기본3__Q15
    def('5-1__5-1_수학_5단원_기본3__Q15', '기본3', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 1);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} m`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'm'));
      return {
        type: 'mc',
        question: `재영이는 길이가 ${w1}와 ${n1}/${d1} m인 리본 중에서 ${w2}와 ${n2}/${d2} m만큼 사용하였습니다. 남은 리본은 몇 m인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(m)입니다.`
      };
    }),

    // 55. 기본3__Q16
    def('5-1__5-1_수학_5단원_기본3__Q16', '기본3', '중', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 6, 11), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ans = Math.floor(rn / rd);
      return {
        type: 'short',
        question: `□ 안에 들어갈 수 있는 자연수 중에서 가장 큰 수는 얼마인가요?\n□ < (${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2})`,
        answer: String(ans),
        solution: `우변은 ${fracStr(rn, rd)}이므로 □ 안에 들어갈 수 있는 가장 큰 자연수는 ${ans}입니다.`
      };
    }),

    // 56. 기본3__Q17
    def('5-1__5-1_수학_5단원_기본3__Q17', '기본3', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `두 수 (${w1}와 ${n1}/${d1})과 (${w2}와 ${n2}/${d2})의 차는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `받아내림하여 계산하면 ${ansStr}입니다.`
      };
    }),

    // 57. 기본3__Q18
    def('5-1__5-1_수학_5단원_기본3__Q18', '기본3', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 4, 7), w2 = U.randInt(rng, 1, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const rightStr = fracStr(rn, rd);
      const wrongStr = fracStr(rn + rd, rd);
      const swap = U.randInt(rng, 0, 1) === 1;
      const e1 = `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${swap ? wrongStr : rightStr}`;
      const e2 = `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${swap ? rightStr : wrongStr}`;
      const ans = swap ? '㉡' : '㉠';
      return {
        type: 'short',
        question: `바르게 계산한 식을 찾아 기호를 쓰세요.\n㉠ ${e1}\n㉡ ${e2}`,
        answer: ans,
        solution: `바른 계산 결과는 ${rightStr}이므로 바르게 계산한 식은 ${ans}입니다.`
      };
    }),

    // 58. 기본3__Q19 (IMG_0412 UNIQUE/A: SPEECH_CARDS)
    def('5-1__5-1_수학_5단원_기본3__Q19', '기본3', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 4, 6);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [r1n, r1d] = subFrac(w1 * d1 + n1, d1, 1 * d2 + n2, d2);
      const [r2n, r2d] = subFrac((w1 + 1) * d1 + n1, d1, 2 * d2 + n2, d2);
      // Adjust so they are strictly distinct
      const swap = U.randInt(rng, 0, 1) === 1;
      const jinhoW = swap ? w1 + 1 : w1;
      const kyungW = swap ? w1 : w1 + 1;
      const ans = jinhoW < kyungW ? '진호' : '경희';
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [
          { name: '진호', side: 'left', color: 'amber', lines: [`(${jinhoW}와 ${n1}/${d1}) -`, `(1와 ${n2}/${d2})야.`] },
          { name: '경희', side: 'right', color: 'emerald', lines: [`(${kyungW}와 ${n1}/${d1}) -`, `(1와 ${n2}/${d2})야.`] }
        ]
      });
      return {
        type: 'short',
        question: '진호와 경희 중 더 작은 수를 이야기한 사람의 이름을 쓰세요. (두 글자)',
        answer: ans,
        solution: `빼는 수가 같으므로 빼어지는 수가 더 작은 ${ans}의 계산 결과가 더 작습니다.`,
        svg
      };
    }),

    // 59. 기본3__Q20
    def('5-1__5-1_수학_5단원_기본3__Q20', '기본3', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 5, 9), w2 = U.randInt(rng, 2, w1 - 1);
      const [n2, d2, n1, d1] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} L`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'L'));
      return {
        type: 'mc',
        question: `들이가 ${w1}와 ${n1}/${d1} L인 어항에 물이 ${w2}와 ${n2}/${d2} L만큼 들어 있습니다. 어항에 물을 가득 채우려면 몇 L의 물을 더 부어야 하나요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(L)입니다.`
      };
    }),

    // 60. 기본4__Q01
    def('5-1__5-1_수학_5단원_기본4__Q01', '기본4', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickNoCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd}`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `${n1}/${d1} + ${n2}/${d2}의 계산 결과를 기약분수로 나타내세요.`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} + ${n2}/${d2} = ${ansStr}입니다.`
      };
    }),

    // 61. 기본4__Q02
    def('5-1__5-1_수학_5단원_기본4__Q02', '기본4', '하', '계산', (rng) => {
      const isGt = U.randInt(rng, 0, 1) === 1;
      const [n1, d1, n2, d2] = isGt ? pickCarryProper(rng) : pickNoCarryProper(rng);
      const ans = isGt ? '>' : '<';
      return {
        type: 'short',
        question: `계산 결과의 크기를 비교하여 ○ 안에 > 또는 <를 써넣으세요.\n${n1}/${d1} + ${n2}/${d2}  ○  1`,
        answer: ans,
        solution: `두 분수의 합이 1보다 ${isGt ? '크므로 >' : '작으므로 <'}입니다.`
      };
    }),

    // 62. 기본4__Q03
    def('5-1__5-1_수학_5단원_기본4__Q03', '기본4', '하', '계산', (rng) => {
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(n1, d1, n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `다음 덧셈을 계산하세요.\n${n1}/${d1} + ${n2}/${d2}`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `통분하여 더한 뒤 대분수로 고치면 ${ansStr}입니다.`
      };
    }),

    // 63. 기본4__Q04
    def('5-1__5-1_수학_5단원_기본4__Q04', '기본4', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 1, 3), w2 = U.randInt(rng, 1, 3);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `가분수로 고쳐 계산할 때 다음 식의 값은 얼마인가요?\n(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2})`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가분수로 고쳐 통분해 더하면 ${ansStr}입니다.`
      };
    }),

    // 64. 기본4__Q05
    def('5-1__5-1_수학_5단원_기본4__Q05', '기본4', '상', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 2, 5), w2 = U.randInt(rng, 2, 5);
      const [n1, d1, n2, d2] = pickCarryProper(rng);
      const [rn, rd] = addFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = `${fracStr(rn, rd)} cm`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'cm'));
      return {
        type: 'mc',
        question: `개구리가 첫 번째에는 ${w1}와 ${n1}/${d1} cm를 뛰었고 두 번째에는 ${w2}와 ${n2}/${d2} cm를 뛰었습니다. 개구리가 뛴 거리는 모두 몇 cm인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `(${w1}와 ${n1}/${d1}) + (${w2}와 ${n2}/${d2}) = ${fracStr(rn, rd)}(cm)입니다.`
      };
    }),

    // 65. 기본4__Q06
    def('5-1__5-1_수학_5단원_기본4__Q06', '기본4', '하', '추론', (rng) => {
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(n1, d1, n2, d2);
      const ansStr = `${rn}/${rd} kg`;
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd, 'kg'));
      return {
        type: 'mc',
        question: `가위의 무게는 ${n2}/${d2} kg이고 필통의 무게는 ${n1}/${d1} kg입니다. 가위는 필통보다 몇 kg 더 가벼운가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${n1}/${d1} - ${n2}/${d2} = ${rn}/${rd}(kg)입니다.`
      };
    }),

    // 66. 기본4__Q07
    def('5-1__5-1_수학_5단원_기본4__Q07', '기본4', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 4, 8), w2 = U.randInt(rng, 1, w1 - 1);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `빈 곳에 알맞은 수를 구하세요.\n(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) = □`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `자연수는 자연수끼리, 분수는 분수끼리 빼면 ${ansStr}입니다.`
      };
    }),

    // 67. 기본4__Q08
    def('5-1__5-1_수학_5단원_기본4__Q08', '기본4', '중', '추론', (rng) => {
      const w1 = U.randInt(rng, 1, 3), wSum = w1 + U.randInt(rng, 2, 4);
      const [n1, d1, n2, d2] = pickSubProper(rng);
      const [rn, rd] = subFrac(wSum * d1 + n1, d1, w1 * d2 + n2, d2);
      const ansStr = fracStr(rn, rd);
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: `어떤 수와 (${w1}와 ${n2}/${d2})를 더했더니 (${wSum}와 ${n1}/${d1})이 되었습니다. 어떤 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `어떤 수는 (${wSum}와 ${n1}/${d1}) - (${w1}와 ${n2}/${d2}) = ${ansStr}입니다.`
      };
    }),

    // 68. 기본4__Q09
    def('5-1__5-1_수학_5단원_기본4__Q09', '기본4', '중', '문제해결', (rng) => {
      const w1 = U.randInt(rng, 5, 8), w2 = U.randInt(rng, 1, 2);
      const [n2, d2, n1, d1] = pickSubProper(rng); // borrow
      const [rn, rd] = subFrac(w1 * d1 + n1, d1, w2 * d2 + n2, d2);
      const cnt = Math.floor(rn / rd);
      const mc = U.makeMc(rng, `${cnt}개`, [`${Math.max(1, cnt - 2)}개`, `${Math.max(1, cnt - 1)}개`, `${cnt + 1}개`, `${cnt + 2}개`]);
      return {
        type: 'mc',
        question: `□ 안에 들어갈 수 있는 자연수는 모두 몇 개인가요?\n(${w1}와 ${n1}/${d1}) - (${w2}와 ${n2}/${d2}) > □`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `좌변은 ${fracStr(rn, rd)}이므로 □에 들어갈 수 있는 자연수는 1부터 ${cnt}까지 모두 ${cnt}개입니다.`
      };
    }),

    // 69. 기본4__Q10 (IMG_0393, 0013, 0007 STD: NUM_CARDS)
    def('5-1__5-1_수학_5단원_기본4__Q10', '기본4', '상', '문제해결', (rng) => {
      const sets = [[2, 3, 5], [2, 3, 7], [2, 5, 7], [3, 4, 7], [3, 5, 8], [2, 4, 9]];
      const [a, b, c] = U.pick(rng, sets); // a < b < c
      // Largest mixed: c + b/a? Wait: proper fraction requires num < den, so largest mixed = c + a/b, smallest mixed = a + b/c
      const [rn, rd] = subFrac(c * b + a, b, a * c + b, c);
      const ansStr = fracStr(rn, rd);
      const cards = U.shuffle(rng, [a, b, c]);
      const svg = PT.combineSideBySide(
        cards.map(v => PT.renderTemplate('TPL_G5_B4_05_NUM_CARDS', { mode: 'single', text: String(v) })),
        12
      );
      const mc = U.makeMc(rng, ansStr, fracDistractors(rn, rd));
      return {
        type: 'mc',
        question: '주어진 3장의 숫자 카드를 한 번씩 사용하여 만들 수 있는 가장 큰 대분수와 가장 작은 대분수의 차는 얼마인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `가장 큰 대분수는 ${c}와 ${a}/${b}, 가장 작은 대분수는 ${a}와 ${b}/${c}이므로 차는 ${ansStr}입니다.`,
        svg
      };
    })
  ];

  const mod = { unit: UNIT, unit_name: UNIT_NAME, items };
  global.G5_UNIT5 = mod;
  
})(typeof window !== 'undefined' ? window : globalThis);


// === unit6_다각형의_둘레와_넓이.js ===
(function (global) {
  'use strict';

  const U = global.G5_MATH_UTIL;
  const PT = global.G5_PT_ADAPTER;

  const UNIT = 6;
  const UNIT_NAME = '다각형의 둘레와 넓이';

  const NAMES = ['지민', '서준', '하윤', '도윤', '서연', '예준', '수아', '민재', '지우', '하준', '채원', '시우'];
  const POLY_NAMES = { 3: '정삼각형', 4: '정사각형', 5: '정오각형', 6: '정육각형', 7: '정칠각형', 8: '정팔각형', 9: '정구각형' };

  function numDistractors(ans, step, unitSuffix) {
    const suf = unitSuffix ? ` ${unitSuffix}` : '';
    const out = [];
    const deltas = [step, -step, step * 2, -step * 2, step * 3, -step * 3, 1, -1, 2, -2, 4, -4];
    for (const d of deltas) {
      const v = ans + d;
      if (v > 0 && v !== ans) out.push(`${v}${suf}`);
    }
    return out;
  }

  function polyArea(pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      s += x1 * y2 - x2 * y1;
    }
    return Math.abs(s) / 2;
  }

  function def(id, level, diff, behavior, fn) {
    return {
      id,
      unit: UNIT,
      unit_name: UNIT_NAME,
      difficulty: U.mapDifficulty(level, diff, behavior),
      generate: function (seed) {
        const rng = U.itemRng(id, seed);
        const res = fn(rng);
        return {
          id,
          unit: UNIT,
          unit_name: UNIT_NAME,
          difficulty: U.mapDifficulty(level, diff, behavior),
          type: res.type,
          question: res.question,
          choices: res.type === 'mc' ? res.choices : undefined,
          answer: String(res.answer),
          solution: res.solution,
          svg: res.svg || null
        };
      }
    };
  }

  const items = [
    // 01. 기본1__Q01 [정다각형의 둘레 구하기] IMG_0413
    def('5-1__5-1_수학_6단원_기본1__Q01', '기본1', '하', '계산', (rng) => {
      const sides = U.pick(rng, [5, 6, 7, 8]);
      const side = U.randInt(rng, 3, 9);
      const ans = sides * side;
      const svg = PT.renderTemplate('TPL_G5_B4_15_REGULAR_POLY', {
        sides, sideLabel: `${side} cm`, labelEdge: 2, startDeg: sides === 6 ? 0 : 90
      });
      const mc = U.makeMc(rng, `${ans} cm`, numDistractors(ans, side, 'cm'));
      return {
        type: 'mc',
        question: '그림의 정다각형의 둘레를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `${POLY_NAMES[sides]}은 변이 ${sides}개이고 모든 변의 길이가 같으므로 둘레는 ${side} × ${sides} = ${ans}(cm)입니다.`,
        svg
      };
    }),

    // 02. 기본1__Q02 [사각형의 둘레 구하기] IMG_0414
    def('5-1__5-1_수학_6단원_기본1__Q02', '기본1', '하', '계산', (rng) => {
      const w1 = U.randInt(rng, 6, 13);
      const h1 = U.randInt(rng, 4, 9);
      let s2 = U.randInt(rng, 6, 12);
      const p1 = 2 * (w1 + h1);
      if (4 * s2 === p1) s2 += 1;
      const p2 = 4 * s2;
      const ans = p1 > p2 ? '가' : '나';
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'pair',
        left: { wPx: 120, hPx: 84, bottom: `${w1} cm`, right: `${h1} cm`, fill: '#ffffff', rightAngles: true },
        right: { wPx: 96, hPx: 96, bottom: `${s2} cm`, right: `${s2} cm`, fill: '#ffffff', rightAngles: true }
      });
      return {
        type: 'short',
        question: '왼쪽 직사각형(가)과 오른쪽 정사각형(나) 중에서 둘레가 더 긴 쪽의 기호(가 또는 나)를 쓰세요.',
        answer: ans,
        solution: `가의 둘레는 (${w1} + ${h1}) × 2 = ${p1}(cm)이고, 나의 둘레는 ${s2} × 4 = ${p2}(cm)이므로 둘레가 더 긴 쪽은 ${ans}입니다.`,
        svg
      };
    }),

    // 03. 기본1__Q03 [1㎠ 알아보기] IMG_0415 (UNIQUE:B)
    def('5-1__5-1_수학_6단원_기본1__Q03', '기본1', '하', '이해', (rng) => {
      const shapePool = [
        [[2,1],[5,1],[5,2],[4,2],[4,3],[6,3],[6,2],[7,2],[7,4],[2,4]],
        [[1,1],[4,1],[4,2],[6,2],[6,1],[7,1],[7,4],[1,4]],
        [[2,1],[6,1],[6,2],[5,2],[5,4],[3,4],[3,2],[2,2]],
        [[1,1],[3,1],[3,2],[5,2],[5,1],[7,1],[7,3],[5,3],[5,4],[2,4],[2,3],[1,3]],
        [[2,1],[7,1],[7,2],[4,2],[4,3],[6,3],[6,4],[2,4]]
      ];
      const pts = U.pick(rng, shapePool);
      const ans = polyArea(pts);
      const svg = PT.renderTemplate('TPL_G5_B4_16_GRID_SHAPES', {
        cols: 8, rows: 5, cell: 28, showUnit: true, shapes: [{ pts }]
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 1, 'cm²'));
      return {
        type: 'mc',
        question: '모눈 한 칸의 넓이가 1 cm²일 때, 색칠한 도형의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `1 cm²인 단위넓이가 모두 ${ans}개 들어가므로 도형의 넓이는 ${ans} cm²입니다.`,
        svg
      };
    }),

    // 04. 기본1__Q04 [직사각형의 넓이 구하기] IMG_0416
    def('5-1__5-1_수학_6단원_기본1__Q04', '기본1', '하', '이해', (rng) => {
      const s = U.randInt(rng, 5, 13);
      const ans = s * s;
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'single', wPx: 112, hPx: 112, bottom: `${s} cm`, fill: '#d1d5db'
      });
      return {
        type: 'short',
        question: '그림의 정사각형의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `(정사각형의 넓이) = (한 변의 길이) × (한 변의 길이) = ${s} × ${s} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 05. 기본1__Q05 [직사각형의 넓이 구하기] IMG_0417
    def('5-1__5-1_수학_6단원_기본1__Q05', '기본1', '중', '계산', (rng) => {
      const w = U.randInt(rng, 9, 16);
      const h = U.randInt(rng, 5, 9);
      const s = U.randInt(rng, 6, 12);
      const a1 = w * h;
      const a2 = s * s;
      const ans = a1 + a2;
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'pair',
        left: { wPx: 124, hPx: 82, top: `${w} cm`, right: `${h} cm`, fill: '#d1d5db' },
        right: { wPx: 92, hPx: 92, right: `${s} cm`, fill: '#d1d5db' }
      });
      return {
        type: 'short',
        question: '왼쪽 직사각형과 오른쪽 정사각형의 넓이의 합은 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `직사각형의 넓이는 ${w} × ${h} = ${a1}(cm²), 정사각형의 넓이는 ${s} × ${s} = ${a2}(cm²)이므로 넓이의 합은 ${a1} + ${a2} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 06. 기본1__Q06 [1㎠보다 더 큰 넓이의 단위 알아보기]
    def('5-1__5-1_수학_6단원_기본1__Q06', '기본1', '하', '이해', (rng) => {
      const a = U.randInt(rng, 3, 15);
      const b = U.randInt(rng, 2, 9);
      const askFirst = U.randInt(rng, 0, 1) === 0;
      if (askFirst) {
        const cm2 = a * 10000;
        return {
          type: 'short',
          question: `${cm2} cm²는 몇 m²인가요? (숫자만 쓰세요.)`,
          answer: String(a),
          solution: `1 m² = 10000 cm²이므로 ${cm2} cm² = ${a} m²입니다.`,
          svg: null
        };
      }
      const m2 = b * 1000000;
      const mc = U.makeMc(rng, `${m2} m²`, [
        `${b * 100000} m²`, `${b * 10000} m²`, `${b * 1000} m²`, `${b * 10000000} m²`, `${(b + 1) * 1000000} m²`
      ]);
      return {
        type: 'mc',
        question: `${b} km²를 m² 단위로 바르게 나타낸 것은 어느 것인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `1 km² = 1000000 m²이므로 ${b} km² = ${m2} m²입니다.`,
        svg: null
      };
    }),

    // 07. 기본1__Q07 [평행사변형의 넓이 구하기] IMG_0418
    def('5-1__5-1_수학_6단원_기본1__Q07', '기본1', '하', '이해', (rng) => {
      const baseCols = U.randInt(rng, 4, 6);
      const heightRows = U.randInt(rng, 2, 4);
      const slantCols = U.randInt(rng, 1, 3);
      const svg = PT.renderTemplate('TPL_G5_B4_17_GRID_PARALLELOGRAM', {
        cols: 11, rows: 5, cell: 28, baseCols, heightRows, slantCols
      });
      const mc = U.makeMc(rng, `${heightRows} cm`, ['1 cm', '2 cm', '3 cm', '4 cm', '5 cm', '6 cm']);
      return {
        type: 'mc',
        question: '모눈 한 칸의 길이가 1 cm일 때, 그림의 평행사변형의 높이는 몇 cm인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `평행사변형의 두 밑변 사이의 수직 거리가 모눈 ${heightRows}칸이므로 높이는 ${heightRows} cm입니다.`,
        svg
      };
    }),

    // 08. 기본1__Q08 [평행사변형의 넓이 구하기] IMG_0419
    def('5-1__5-1_수학_6단원_기본1__Q08', '기본1', '중', '계산', (rng) => {
      const base = U.randInt(rng, 6, 14);
      const height = U.randInt(rng, 4, 10);
      const ans = base * height;
      const svg = PT.renderTemplate('TPL_G5_B4_18_PARALLELOGRAM_STD', {
        mode: 'internalRight', base: `${base} cm`, height: `${height} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm²`, [
        `${base + height} cm²`, `${2 * (base + height)} cm²`,
        ...numDistractors(ans, 6, 'cm²')
      ]);
      return {
        type: 'mc',
        question: '그림의 평행사변형의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `(평행사변형의 넓이) = (밑변의 길이) × (높이) = ${base} × ${height} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 09. 기본1__Q09 [평행사변형의 넓이 구하기]
    def('5-1__5-1_수학_6단원_기본1__Q09', '기본1', '상', '문제해결', (rng) => {
      const base = U.randInt(rng, 5, 14);
      const height = U.randInt(rng, 8, 18);
      const area = base * height;
      return {
        type: 'short',
        question: `넓이가 ${area} cm²이고 높이가 ${height} cm인 평행사변형의 밑변의 길이는 몇 cm인가요? (숫자만 쓰세요.)`,
        answer: String(base),
        solution: `(밑변의 길이) × ${height} = ${area}이므로 밑변의 길이는 ${area} ÷ ${height} = ${base}(cm)입니다.`,
        svg: null
      };
    }),

    // 10. 기본1__Q10 [삼각형의 넓이 구하기] IMG_0420
    def('5-1__5-1_수학_6단원_기본1__Q10', '기본1', '하', '이해', (rng) => {
      const base = U.randInt(rng, 3, 9) * 2;
      const height = U.randInt(rng, 3, 11);
      const ans = (base * height) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_20_TRIANGLE_STD', {
        mode: 'acute', base: `${base} cm`, height: `${height} cm`
      });
      return {
        type: 'short',
        question: '그림의 삼각형의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `(삼각형의 넓이) = (밑변의 길이) × (높이) ÷ 2 = ${base} × ${height} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 11. 기본1__Q11 [삼각형의 넓이 구하기] IMG_0421(B) + IMG_0422(STD)
    def('5-1__5-1_수학_6단원_기본1__Q11', '기본1', '중', '계산', (rng) => {
      const b1 = U.randInt(rng, 6, 10) * 2;
      const h1 = U.randInt(rng, 5, 9);
      const a1 = (b1 * h1) / 2;
      const b2 = U.randInt(rng, 4, 8) * 2;
      let h2 = U.randInt(rng, 8, 16);
      if ((b2 * h2) / 2 === a1) h2 += 2;
      const a2 = (b2 * h2) / 2;
      const pickFirst = U.randInt(rng, 0, 1) === 0;
      const targetArea = pickFirst ? a1 : a2;
      const ans = pickFirst ? '가' : '나';
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_21_TRIANGLE_COMPLEX', { mode: 'tilted', base: `${b1} cm`, height: `${h1} cm` }),
        PT.renderTemplate('TPL_G5_B4_20_TRIANGLE_STD', { mode: 'rightTall', base: `${b2} cm`, height: `${h2} cm` })
      ], 16);
      return {
        type: 'short',
        question: `왼쪽 삼각형(가)과 오른쪽 삼각형(나) 중에서 넓이가 ${targetArea} cm²인 삼각형의 기호(가 또는 나)를 쓰세요.`,
        answer: ans,
        solution: `가의 넓이는 ${b1} × ${h1} ÷ 2 = ${a1}(cm²), 나의 넓이는 ${b2} × ${h2} ÷ 2 = ${a2}(cm²)이므로 넓이가 ${targetArea} cm²인 삼각형은 ${ans}입니다.`,
        svg
      };
    }),

    // 12. 기본1__Q12 [삼각형의 넓이 구하기] IMG_0423(B)
    def('5-1__5-1_수학_6단원_기본1__Q12', '기본1', '중', '추론', (rng) => {
      const cfg = U.pick(rng, [
        { a: 20, b: 15, h2: 12 }, { a: 16, b: 12, h2: 8 }, { a: 18, b: 10, h2: 12 },
        { a: 24, b: 15, h2: 18 }, { a: 14, b: 12, h2: 8 }, { a: 20, b: 9, h2: 10 }
      ]);
      const ans = (cfg.a * cfg.b) / cfg.h2;
      const svg = PT.renderTemplate('TPL_G5_B4_21_TRIANGLE_COMPLEX', {
        mode: 'pairEqual', a: `${cfg.a} cm`, b: `${cfg.b} cm`, h2: `${cfg.h2} cm`, unit: 'cm'
      });
      return {
        type: 'short',
        question: '그림의 두 삼각형의 넓이가 같을 때, □ 안에 알맞은 수를 쓰세요.',
        answer: String(ans),
        solution: `왼쪽 직각삼각형의 넓이는 ${cfg.a} × ${cfg.b} ÷ 2 = ${(cfg.a * cfg.b) / 2}(cm²)입니다. 오른쪽 삼각형에서 □ × ${cfg.h2} ÷ 2 = ${(cfg.a * cfg.b) / 2}이므로 □ = ${cfg.a * cfg.b} ÷ ${cfg.h2} = ${ans}입니다.`,
        svg
      };
    }),

    // 13. 기본1__Q13 [마름모의 넓이 구하기] IMG_0424(B)
    def('5-1__5-1_수학_6단원_기본1__Q13', '기본1', '중', '추론', (rng) => {
      const triArea = U.randInt(rng, 7, 19);
      const ans = triArea * 4;
      const svg = PT.renderTemplate('TPL_G5_B4_23_RHOMBUS_COMPLEX', {
        mode: 'labeled', labels: ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅇ']
      });
      const mc = U.makeMc(rng, `${ans} cm²`, [
        `${triArea * 2} cm²`, `${triArea * 3} cm²`, `${triArea * 5} cm²`, `${triArea * 6} cm²`, `${ans + 4} cm²`
      ]);
      return {
        type: 'mc',
        question: `삼각형 ㄱㄴㅇ의 넓이가 ${triArea} cm²일 때, 마름모 ㄱㄴㄷㄹ의 넓이는 몇 cm²인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `마름모는 두 대각선에 의해 합동인 직각삼각형 4개로 나누어지므로 마름모 ㄱㄴㄷㄹ의 넓이는 ${triArea} × 4 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 14. 기본1__Q14 [마름모의 넓이 구하기]
    def('5-1__5-1_수학_6단원_기본1__Q14', '기본1', '중', '문제해결', (rng) => {
      const d1a = U.randInt(rng, 6, 12);
      const d1b = U.randInt(rng, 5, 9) * 2;
      const d2a = U.randInt(rng, 4, 8) * 2;
      let d2b = U.randInt(rng, 7, 15);
      const a1 = (d1a * d1b) / 2;
      if ((d2a * d2b) / 2 === a1) d2b += 1;
      const a2 = (d2a * d2b) / 2;
      const ans = a1 > a2 ? '㉠' : '㉡';
      return {
        type: 'short',
        question: `마름모의 두 대각선의 길이가 다음과 같을 때, 넓이가 더 넓은 마름모의 기호(㉠ 또는 ㉡)를 쓰세요.\n㉠ ${d1a} cm, ${d1b} cm    ㉡ ${d2a} cm, ${d2b} cm`,
        answer: ans,
        solution: `㉠의 넓이는 ${d1a} × ${d1b} ÷ 2 = ${a1}(cm²), ㉡의 넓이는 ${d2a} × ${d2b} ÷ 2 = ${a2}(cm²)이므로 넓이가 더 넓은 도형은 ${ans}입니다.`,
        svg: null
      };
    }),

    // 15. 기본1__Q15 [마름모의 넓이 구하기] IMG_0425(B)
    def('5-1__5-1_수학_6단원_기본1__Q15', '기본1', '중', '추론', (rng) => {
      const d1 = U.randInt(rng, 5, 13);
      const d2 = U.randInt(rng, 3, 9) * 2;
      const area = (d1 * d2) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_23_RHOMBUS_COMPLEX', {
        mode: 'diagArrowBot', dHoriz: `${d1} cm`, unit: 'cm'
      });
      const mc = U.makeMc(rng, String(d2), numDistractors(d2, 1, ''));
      return {
        type: 'mc',
        question: `마름모의 넓이가 ${area} cm²일 때, □ 안에 알맞은 수는 얼마인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `마름모의 넓이는 ${d1} × □ ÷ 2 = ${area}이므로 □ = ${area} × 2 ÷ ${d1} = ${d2}입니다.`,
        svg
      };
    }),

    // 16. 기본1__Q16 [사다리꼴의 넓이 구하기] IMG_0426
    def('5-1__5-1_수학_6단원_기본1__Q16', '기본1', '하', '이해', (rng) => {
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', { mode: 'rightTerms' });
      const askTop = U.randInt(rng, 0, 1) === 0;
      const ans = askTop ? '윗변' : '높이';
      const mc = U.makeMc(rng, ans, ['윗변', '아랫변', '높이', '밑변', '대각선', '둘레']);
      return {
        type: 'mc',
        question: askTop
          ? '사다리꼴에서 아랫변과 평행한 위쪽의 변을 무엇이라고 하나요?'
          : '사다리꼴에서 평행한 두 변 사이의 수직 거리를 무엇이라고 하나요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: '사다리꼴에서 평행한 두 변을 각각 윗변, 아랫변이라 하고 두 평행선 사이의 수직 거리를 높이라고 합니다.',
        svg
      };
    }),

    // 17. 기본1__Q17 [사다리꼴의 넓이 구하기] IMG_0427
    def('5-1__5-1_수학_6단원_기본1__Q17', '기본1', '중', '계산', (rng) => {
      const top = U.randInt(rng, 4, 10);
      const bottom = top + U.randInt(rng, 2, 8);
      let height = U.randInt(rng, 4, 10);
      if (((top + bottom) * height) % 2 !== 0) height += 1;
      const ans = ((top + bottom) * height) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'isosceles', top: `${top} cm`, bottom: `${bottom} cm`, height: `${height} cm`
      });
      return {
        type: 'short',
        question: '그림의 사다리꼴의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `(사다리꼴의 넓이) = (${top} + ${bottom}) × ${height} ÷ 2 = ${top + bottom} × ${height} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 18. 기본1__Q18 [사다리꼴의 넓이 구하기] IMG_0428
    def('5-1__5-1_수학_6단원_기본1__Q18', '기본1', '상', '문제해결', (rng) => {
      const bottom = U.randInt(rng, 6, 12);
      const diff = U.randInt(rng, 3, 7);
      const top = bottom + diff;
      const height = U.randInt(rng, 3, 6) * 2;
      const ans = ((top + bottom) * height) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'leftRightTopWord', top: '윗변', bottom: `${bottom} cm`, height: `${height} cm`
      });
      return {
        type: 'short',
        question: `윗변의 길이가 아랫변의 길이보다 ${diff} cm 더 긴 사다리꼴이 있습니다. 이 사다리꼴의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `윗변의 길이는 ${bottom} + ${diff} = ${top}(cm)이므로 사다리꼴의 넓이는 (${top} + ${bottom}) × ${height} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 19. 기본1__Q19 [사다리꼴의 넓이 구하기] IMG_0429(B)
    def('5-1__5-1_수학_6단원_기본1__Q19', '기본1', '상', '문제해결', (rng) => {
      const triBot = U.randInt(rng, 6, 12);
      const top = U.randInt(rng, triBot + 1, 2 * triBot - 2);
      const ans = 2 * triBot - top;
      const height = U.randInt(rng, 5, 10);
      const svg = PT.renderTemplate('TPL_G5_B4_25_TRAPEZOID_COMPLEX', {
        mode: 'splitTriTrap', top: `${top} cm`, triBot: `${triBot} cm`, height: `${height} cm`, unit: 'cm'
      });
      const mc = U.makeMc(rng, String(ans), numDistractors(ans, 1, ''));
      return {
        type: 'mc',
        question: '삼각형 ㉠과 사다리꼴 ㉡을 이어 붙여 큰 사다리꼴을 만들었습니다. ㉡의 넓이가 ㉠의 넓이의 2배일 때, □ 안에 알맞은 수는 얼마인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `㉠과 ㉡은 높이가 ${height} cm로 같으므로 ㉡의 넓이가 ㉠의 2배이려면 (${top} + □) = ${triBot} × 2 = ${2 * triBot}이어야 합니다. 따라서 □ = ${2 * triBot} - ${top} = ${ans}입니다.`,
        svg
      };
    }),

    // 20. 기본2__Q01 [정다각형의 둘레 구하기] IMG_0430
    def('5-1__5-1_수학_6단원_기본2__Q01', '기본2', '하', '계산', (rng) => {
      const sides = U.pick(rng, [5, 6, 7, 8]);
      const side = U.randInt(rng, 4, 11);
      const perim = sides * side;
      const svg = PT.renderTemplate('TPL_G5_B4_15_REGULAR_POLY', {
        sides, sideLabel: { type: 'blank', unit: 'cm', w: 26, h: 22 }, labelEdge: sides - 1, startDeg: 90
      });
      return {
        type: 'short',
        question: `그림의 정다각형의 둘레가 ${perim} cm일 때, □ 안에 알맞은 수를 쓰세요.`,
        answer: String(side),
        solution: `${POLY_NAMES[sides]}의 변은 ${sides}개이므로 한 변의 길이는 ${perim} ÷ ${sides} = ${side}(cm)입니다.`,
        svg
      };
    }),

    // 21. 기본2__Q02 [사각형의 둘레 구하기] IMG_0431
    def('5-1__5-1_수학_6단원_기본2__Q02', '기본2', '하', '계산', (rng) => {
      const s1 = U.randInt(rng, 4, 9);
      const diff = U.randInt(rng, 2, 5);
      const s2 = s1 + diff;
      const ans = 4 * diff;
      const svg = PT.renderTemplate('TPL_G5_B4_22_RHOMBUS_STD', {
        mode: 'pairSide', s1: `${s1} cm`, s2: `${s2} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm`, numDistractors(ans, 2, 'cm'));
      return {
        type: 'mc',
        question: '그림의 두 마름모의 둘레의 차는 몇 cm인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 마름모의 둘레는 각각 ${s1} × 4 = ${4 * s1}(cm), ${s2} × 4 = ${4 * s2}(cm)이므로 둘레의 차는 ${4 * s2} - ${4 * s1} = ${ans}(cm)입니다.`,
        svg
      };
    }),

    // 22. 기본2__Q03 [1㎠ 알아보기] IMG_0432(B)
    def('5-1__5-1_수학_6단원_기본2__Q03', '기본2', '하', '이해', (rng) => {
      const cfg = U.pick(rng, [
        {
          shapes: [
            { label: '가', labelPos: [4.5, 0.55], pts: [[3,1],[4,1],[4,2],[5,2],[5,3],[6,3],[6,4],[3,4]] },
            { label: '나', labelPos: [8.5, 0.55], pts: [[7,1],[10,1],[10,2],[8,2],[8,3],[10,3],[10,4],[7,4]] },
            { label: '다', labelPos: [12.5, 0.55], pts: [[12,1],[14,1],[14,4],[11,4],[11,2],[12,2]] }
          ]
        },
        {
          shapes: [
            { label: '가', labelPos: [4.5, 0.55], pts: [[2,1],[5,1],[5,3],[4,3],[4,4],[2,4]] },
            { label: '나', labelPos: [8.5, 0.55], pts: [[7,1],[10,1],[10,2],[9,2],[9,4],[7,4]] },
            { label: '다', labelPos: [12.5, 0.55], pts: [[11,1],[14,1],[14,4],[12,4],[12,3],[11,3]] }
          ]
        }
      ]);
      const areas = cfg.shapes.map(s => ({ label: s.label, area: polyArea(s.pts) }));
      const uniqueAreas = areas.filter(a => areas.filter(b => b.area === a.area).length === 1);
      const target = U.pick(rng, uniqueAreas);
      const svg = PT.renderTemplate('TPL_G5_B4_16_GRID_SHAPES', {
        cols: 15, rows: 5, cell: 24, showUnit: true, shapes: cfg.shapes
      });
      return {
        type: 'short',
        question: `모눈 한 칸의 넓이가 1 cm²일 때, 넓이가 ${target.area} cm²인 도형을 찾아 기호(가, 나, 다)를 쓰세요.`,
        answer: target.label,
        solution: `각 도형의 넓이는 가: ${areas[0].area} cm², 나: ${areas[1].area} cm², 다: ${areas[2].area} cm²이므로 넓이가 ${target.area} cm²인 도형은 ${target.label}입니다.`,
        svg
      };
    }),

    // 23. 기본2__Q04 [직사각형의 넓이 구하기]
    def('5-1__5-1_수학_6단원_기본2__Q04', '기본2', '하', '계산', (rng) => {
      const s = U.randInt(rng, 11, 22);
      const ans = s * s;
      return {
        type: 'short',
        question: `한 변의 길이가 ${s} cm인 정사각형 모양의 색종이가 있습니다. 이 색종이의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `(정사각형의 넓이) = ${s} × ${s} = ${ans}(cm²)입니다.`,
        svg: null
      };
    }),

    // 24. 기본2__Q05 [직사각형의 넓이 구하기] IMG_0433 + IMG_0434
    def('5-1__5-1_수학_6단원_기본2__Q05', '기본2', '중', '계산', (rng) => {
      const w1 = U.randInt(rng, 3, 6);
      const h1 = U.randInt(rng, 7, 12);
      const w2 = U.randInt(rng, 5, 9);
      let h2 = U.randInt(rng, 4, 8);
      if (w1 * h1 === w2 * h2) h2 += 1;
      const a1 = w1 * h1, a2 = w2 * h2;
      const ans = a1 > a2 ? '가' : '나';
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', { mode: 'single', wPx: 64, hPx: 148, top: `${w1} cm`, right: `${h1} cm`, fill: '#d1d5db' }),
        PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', { mode: 'single', wPx: 120, hPx: 96, bottom: `${w2} cm`, right: `${h2} cm`, fill: '#d1d5db' })
      ], 20);
      return {
        type: 'short',
        question: '왼쪽 직사각형(가)과 오른쪽 직사각형(나) 중에서 넓이가 더 넓은 것의 기호(가 또는 나)를 쓰세요.',
        answer: ans,
        solution: `가의 넓이는 ${w1} × ${h1} = ${a1}(cm²), 나의 넓이는 ${w2} × ${h2} = ${a2}(cm²)이므로 넓이가 더 넓은 것은 ${ans}입니다.`,
        svg
      };
    }),

    // 25. 기본2__Q06 [1㎠보다 더 큰 넓이의 단위 알아보기]
    def('5-1__5-1_수학_6단원_기본2__Q06', '기본2', '하', '이해', (rng) => {
      const mode = U.randInt(rng, 0, 2);
      let leftStr, rightStr, ans, sol;
      if (mode === 0) {
        const m = U.randInt(rng, 3, 9);
        const cm = m * 100;
        leftStr = `${cm} cm²`; rightStr = `${m} m²`; ans = '<';
        sol = `${m} m² = ${m * 10000} cm²이므로 ${cm} cm² < ${m} m²입니다.`;
      } else if (mode === 1) {
        const km = U.randInt(rng, 4, 12);
        const m2 = km * 1000000;
        leftStr = `${km} km²`; rightStr = `${m2} m²`; ans = '=';
        sol = `1 km² = 1000000 m²이므로 ${km} km² = ${m2} m²입니다.`;
      } else {
        const m = U.randInt(rng, 4, 9);
        const cm = (m + 2) * 10000;
        leftStr = `${cm} cm²`; rightStr = `${m} m²`; ans = '>';
        sol = `${cm} cm² = ${m + 2} m²이므로 ${cm} cm² > ${m} m²입니다.`;
      }
      return {
        type: 'short',
        question: `두 넓이의 크기를 비교하여 ○ 안에 알맞은 부등호 또는 등호(>, =, < 중 하나)를 쓰세요.\n${leftStr} ○ ${rightStr}`,
        answer: ans,
        solution: sol,
        svg: null
      };
    }),

    // 26. 기본2__Q07 [평행사변형의 넓이 구하기] IMG_0435
    def('5-1__5-1_수학_6단원_기본2__Q07', '기본2', '하', '이해', (rng) => {
      const base = U.randInt(rng, 5, 11);
      const height = U.randInt(rng, 3, 6);
      const slant = height + U.randInt(rng, 1, 3);
      const svg = PT.renderTemplate('TPL_G5_B4_18_PARALLELOGRAM_STD', {
        mode: 'leanLeft', base: `${base} m`, height: `${height} m`, slant: `${slant} m`
      });
      return {
        type: 'short',
        question: `그림의 평행사변형에서 높이가 ${height} m일 때, 밑변의 길이는 몇 m인가요? (숫자만 쓰세요.)`,
        answer: String(base),
        solution: `높이(${height} m)와 수직으로 만나는 변이 밑변이므로 밑변의 길이는 ${base} m입니다.`,
        svg
      };
    }),

    // 27. 기본2__Q08 [평행사변형의 넓이 구하기] IMG_0436(B)
    def('5-1__5-1_수학_6단원_기본2__Q08', '기본2', '중', '계산', (rng) => {
      const base = U.randInt(rng, 6, 12);
      const ext = U.randInt(rng, 2, 4);
      const height = U.randInt(rng, 4, 8);
      const slant = height + U.randInt(rng, 1, 3);
      const ans = base * height;
      const svg = PT.renderTemplate('TPL_G5_B4_19_PARALLELOGRAM_EXT', {
        base, ext, height, slant, unit: 'cm'
      });
      const mc = U.makeMc(rng, `${ans} cm²`, [
        `${base * slant} cm²`, `${(base + ext) * height} cm²`, `${ext * height} cm²`,
        `${ans + base} cm²`, `${ans - height} cm²`
      ]);
      return {
        type: 'mc',
        question: '그림의 평행사변형의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `밑변의 길이가 ${base} cm이고 높이가 ${height} cm이므로 평행사변형의 넓이는 ${base} × ${height} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 28. 기본2__Q09 [평행사변형의 넓이 구하기] IMG_0437
    def('5-1__5-1_수학_6단원_기본2__Q09', '기본2', '중', '추론', (rng) => {
      const base = U.randInt(rng, 5, 11);
      const height = U.randInt(rng, 8, 15);
      const area = base * height;
      const svg = PT.renderTemplate('TPL_G5_B4_18_PARALLELOGRAM_STD', {
        mode: 'verticalSide', height: `${height} cm`, baseBlank: true, unit: 'cm'
      });
      return {
        type: 'short',
        question: `평행사변형의 넓이가 ${area} cm²일 때, □ 안에 알맞은 수를 쓰세요.`,
        answer: String(base),
        solution: `□ × ${height} = ${area}이므로 □ = ${area} ÷ ${height} = ${base}입니다.`,
        svg
      };
    }),

    // 29. 기본2__Q10 [삼각형의 넓이 구하기]
    def('5-1__5-1_수학_6단원_기본2__Q10', '기본2', '중', '문제해결', (rng) => {
      const base = U.randInt(rng, 5, 12) * 2;
      const height = U.randInt(rng, 11, 27);
      const ans = (base * height) / 2;
      return {
        type: 'short',
        question: `밑변의 길이가 ${base} m이고 높이가 ${height} m인 삼각형의 넓이는 몇 m²인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `(삼각형의 넓이) = ${base} × ${height} ÷ 2 = ${ans}(m²)입니다.`,
        svg: null
      };
    }),

    // 30. 기본2__Q11 [삼각형의 넓이 구하기] IMG_0438(B)
    def('5-1__5-1_수학_6단원_기본2__Q11', '기본2', '중', '이해', (rng) => {
      const oddIdx = U.randInt(rng, 0, 2);
      const bases = [3, 3, 3];
      bases[oddIdx] = U.pick(rng, [2, 4]);
      const shapes = [
        { label: '가', labelPos: [2.8, 3.2], pts: [[1, 4], [1 + bases[0], 4], [4, 1]] },
        { label: '나', labelPos: [7.2, 3.2], pts: [[6, 4], [6 + bases[1], 4], [6, 1]] },
        { label: '다', labelPos: [12.0, 3.2], pts: [[10, 4], [10 + bases[2], 4], [14, 1]] }
      ];
      const labels = ['가', '나', '다'];
      const ans = labels[oddIdx];
      const svg = PT.renderTemplate('TPL_G5_B4_16_GRID_SHAPES', {
        cols: 15, rows: 5, cell: 24, showUnit: false, shapes
      });
      return {
        type: 'short',
        question: '세 삼각형 가, 나, 다 중에서 넓이가 나머지와 다른 삼각형의 기호(가, 나, 다 중 하나)를 쓰세요.',
        answer: ans,
        solution: `세 삼각형은 높이가 모두 3칸으로 같고, 밑변의 길이는 가: ${bases[0]}칸, 나: ${bases[1]}칸, 다: ${bases[2]}칸이므로 넓이가 나머지와 다른 삼각형은 ${ans}입니다.`,
        svg
      };
    }),

    // 31. 기본2__Q12 [삼각형의 넓이 구하기] IMG_0439(B)
    def('5-1__5-1_수학_6단원_기본2__Q12', '기본2', '중', '추론', (rng) => {
      const left = U.randInt(rng, 11, 18);
      const right = U.randInt(rng, 10, 16);
      const base = U.randInt(rng, 12, 20);
      const perim = left + right + base;
      const maxH = Math.min(left, right) - 2;
      const height = Math.max(4, Math.min(U.randInt(rng, 3, 6) * 2, maxH - (maxH % 2)));
      const ans = (base * height) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_21_TRIANGLE_COMPLEX', {
        mode: 'perimTri', left: `${left} cm`, right: `${right} cm`, height: `${height} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 5, 'cm²'));
      return {
        type: 'mc',
        question: `삼각형 ㄱㄴㄷ의 둘레는 ${perim} cm입니다. 이 삼각형의 넓이는 몇 cm²인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `밑변 ㄴㄷ의 길이는 ${perim} - ${left} - ${right} = ${base}(cm)이므로 삼각형의 넓이는 ${base} × ${height} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 32. 기본2__Q13 [마름모의 넓이 구하기] IMG_0440
    def('5-1__5-1_수학_6단원_기본2__Q13', '기본2', '하', '이해', (rng) => {
      const d1 = U.randInt(rng, 6, 12) * 2;
      const d2 = U.randInt(rng, 9, 19);
      const ans = (d1 * d2) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_22_RHOMBUS_STD', {
        mode: 'diags', d1: `${d1} m`, d2: `${d2} m`, rx: 112, ry: 74
      });
      return {
        type: 'short',
        question: '그림의 마름모의 넓이는 몇 m²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `(마름모의 넓이) = ${d1} × ${d2} ÷ 2 = ${ans}(m²)입니다.`,
        svg
      };
    }),

    // 33. 기본2__Q14 [마름모의 넓이 구하기] IMG_0441(B)
    def('5-1__5-1_수학_6단원_기본2__Q14', '기본2', '중', '추론', (rng) => {
      const diam = U.randInt(rng, 4, 10) * 2;
      const ans = (diam * diam) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_23_RHOMBUS_COMPLEX', {
        mode: 'inCircle', diam: `${diam} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 2, 'cm²'));
      return {
        type: 'mc',
        question: '원 안에 꼭 맞게 그려진 마름모의 넓이는 몇 cm²인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `마름모의 두 대각선의 길이가 모두 원의 지름인 ${diam} cm이므로 마름모의 넓이는 ${diam} × ${diam} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 34. 기본2__Q15 [마름모의 넓이 구하기] IMG_0442
    def('5-1__5-1_수학_6단원_기본2__Q15', '기본2', '상', '문제해결', (rng) => {
      const d1 = U.randInt(rng, 6, 11) * 2;
      const d2 = U.randInt(rng, 9, 21);
      const area = (d1 * d2) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_22_RHOMBUS_STD', {
        mode: 'diagBlankArrow', dHoriz: `${d1} cm`, unit: 'cm', rx: 86, ry: 82
      });
      return {
        type: 'short',
        question: `넓이가 ${area} cm²인 마름모에서 □ 안에 알맞은 수를 쓰세요.`,
        answer: String(d2),
        solution: `${d1} × □ ÷ 2 = ${area}이므로 □ = ${area} × 2 ÷ ${d1} = ${d2}입니다.`,
        svg
      };
    }),

    // 35. 기본2__Q16 [사다리꼴의 넓이 구하기] IMG_0443
    def('5-1__5-1_수학_6단원_기본2__Q16', '기본2', '하', '이해', (rng) => {
      const top = U.randInt(rng, 4, 9);
      const bottom = top + U.randInt(rng, 2, 6);
      const height = U.randInt(rng, 4, 8) * 2;
      const ans = ((top + bottom) * height) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'rightTrap', top: `${top} cm`, bottom: `${bottom} cm`, height: `${height} cm`
      });
      return {
        type: 'short',
        question: '그림의 사다리꼴의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `(사다리꼴의 넓이) = (${top} + ${bottom}) × ${height} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 36. 기본2__Q17 [사다리꼴의 넓이 구하기] IMG_0444
    def('5-1__5-1_수학_6단원_기본2__Q17', '기본2', '중', '계산', (rng) => {
      const top = U.randInt(rng, 11, 21);
      const bottom = top + U.randInt(rng, 4, 10);
      let height = U.randInt(rng, 10, 18);
      if (((top + bottom) * height) % 2 !== 0) height += 1;
      const ans = ((top + bottom) * height) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'isosceles', top: `${top} cm`, bottom: `${bottom} cm`, height: `${height} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 15, 'cm²'));
      return {
        type: 'mc',
        question: '그림의 사다리꼴의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `(사다리꼴의 넓이) = (${top} + ${bottom}) × ${height} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 37. 기본2__Q18 [사다리꼴의 넓이 구하기] IMG_0445(B)
    def('5-1__5-1_수학_6단원_기본2__Q18', '기본2', '중', '계산', (rng) => {
      const rHalfV = U.randInt(rng, 3, 6);
      const rHalfH = U.randInt(rng, 3, 6);
      const rhomArea = (2 * rHalfV) * (2 * rHalfH) / 2; // = 2 * rHalfV * rHalfH
      const tTop = U.randInt(rng, 3, 6);
      const tBot = tTop + U.randInt(rng, 2, 6);
      let tH = U.randInt(rng, 4, 8);
      if (((tTop + tBot) * tH) % 2 !== 0) tH += 1;
      let trapArea = ((tTop + tBot) * tH) / 2;
      if (trapArea === rhomArea) { tH += 2; trapArea = ((tTop + tBot) * tH) / 2; }
      const ans = rhomArea > trapArea ? '마름모' : '사다리꼴';
      const svg = PT.renderTemplate('TPL_G5_B4_25_TRAPEZOID_COMPLEX', {
        mode: 'rhomAndTrap',
        rHalfV: `${rHalfV} cm`, rHalfH: `${rHalfH} cm`,
        tTop: `${tTop} cm`, tH: `${tH} cm`, tBot: `${tBot} cm`
      });
      return {
        type: 'short',
        question: '그림의 마름모와 사다리꼴 중에서 넓이가 더 넓은 쪽의 이름(마름모 또는 사다리꼴)을 쓰세요.',
        answer: ans,
        solution: `마름모의 두 대각선은 ${2 * rHalfV} cm, ${2 * rHalfH} cm이므로 넓이는 ${2 * rHalfV} × ${2 * rHalfH} ÷ 2 = ${rhomArea}(cm²)이고, 사다리꼴의 넓이는 (${tTop} + ${tBot}) × ${tH} ÷ 2 = ${trapArea}(cm²)이므로 넓이가 더 넓은 도형은 ${ans}입니다.`,
        svg
      };
    }),

    // 38. 기본2__Q19 [사다리꼴의 넓이 구하기] IMG_0446
    def('5-1__5-1_수학_6단원_기본2__Q19', '기본2', '상', '문제해결', (rng) => {
      const top = U.randInt(rng, 4, 10);
      const diff = U.randInt(rng, 2, 6) * 2;
      const bottom = top + diff;
      const h = U.randInt(rng, 5, 12);
      const area = ((top + bottom) * h) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'isoscelesBlankH', top: `${top} cm`, unit: 'cm'
      });
      return {
        type: 'short',
        question: `그림의 사다리꼴은 아랫변의 길이가 윗변의 길이보다 ${diff} cm 더 길고, 넓이는 ${area} cm²입니다. □ 안에 알맞은 수를 쓰세요.`,
        answer: String(h),
        solution: `아랫변의 길이는 ${top} + ${diff} = ${bottom}(cm)입니다. (${top} + ${bottom}) × □ ÷ 2 = ${area}이므로 □ = ${area} × 2 ÷ ${top + bottom} = ${h}입니다.`,
        svg
      };
    }),

    // 39. 기본2__Q20 [다각형의 넓이 구하기] IMG_0447(B)
    def('5-1__5-1_수학_6단원_기본2__Q20', '기본2', '상', '추론', (rng) => {
      const shaftW = U.randInt(rng, 6, 12);
      const shaftH = U.randInt(rng, 4, 8);
      const tipSide = U.randInt(rng, 3, 6) * 2;
      const rectA = shaftW * shaftH;
      const triA = (tipSide * tipSide) / 2;
      const ans = rectA + triA;
      const svg = PT.renderTemplate('TPL_G5_B4_26_COMPOSITE_POLY', {
        mode: 'arrow', shaftW: `${shaftW} m`, shaftH: `${shaftH} m`, tipSide: `${tipSide} m`
      });
      const mc = U.makeMc(rng, `${ans} m²`, numDistractors(ans, 5, 'm²'));
      return {
        type: 'mc',
        question: '그림의 도형의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `직사각형 부분의 넓이는 ${shaftW} × ${shaftH} = ${rectA}(m²), 직각삼각형 부분의 넓이는 ${tipSide} × ${tipSide} ÷ 2 = ${triA}(m²)이므로 전체 넓이는 ${rectA} + ${triA} = ${ans}(m²)입니다.`,
        svg
      };
    }),

    // 40. 기본3__Q01 [정다각형의 둘레 구하기]
    def('5-1__5-1_수학_6단원_기본3__Q01', '기본3', '하', '계산', (rng) => {
      const sides = U.pick(rng, [5, 6, 7, 8, 9]);
      const side = U.randInt(rng, 3, 9);
      const ans = sides * side;
      const mc = U.makeMc(rng, `${ans} cm`, numDistractors(ans, 2, 'cm'));
      return {
        type: 'mc',
        question: `한 변의 길이가 ${side} cm인 ${POLY_NAMES[sides]}의 둘레는 몇 cm인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `${POLY_NAMES[sides]}의 둘레는 ${side} × ${sides} = ${ans}(cm)입니다.`,
        svg: null
      };
    }),

    // 41. 기본3__Q02 [사각형의 둘레 구하기] IMG_0448
    def('5-1__5-1_수학_6단원_기본3__Q02', '기본3', '하', '계산', (rng) => {
      const b1 = U.randInt(rng, 6, 11), s1 = U.randInt(rng, 4, 8);
      const b2 = U.randInt(rng, 6, 11), s2 = U.randInt(rng, 4, 8);
      const p1 = 2 * (b1 + s1), p2 = 2 * (b2 + s2);
      const ans = p1 + p2;
      const svg = PT.renderTemplate('TPL_G5_B4_18_PARALLELOGRAM_STD', {
        mode: 'pairPerim',
        left: { base: `${b1} cm`, slant: `${s1} cm`, lean: 1 },
        right: { base: `${b2} cm`, slant: `${s2} cm`, lean: -1 }
      });
      const mc = U.makeMc(rng, `${ans} cm`, numDistractors(ans, 10, 'cm'));
      return {
        type: 'mc',
        question: '그림의 두 평행사변형의 둘레의 합은 몇 cm인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 평행사변형의 둘레는 각각 (${b1} + ${s1}) × 2 = ${p1}(cm), (${b2} + ${s2}) × 2 = ${p2}(cm)이므로 합은 ${p1} + ${p2} = ${ans}(cm)입니다.`,
        svg
      };
    }),

    // 42. 기본3__Q03 [1 cm2 알아보기] IMG_0449 + IMG_0450
    def('5-1__5-1_수학_6단원_기본3__Q03', '기본3', '하', '이해', (rng) => {
      const cols = U.randInt(rng, 3, 6);
      const rows = U.randInt(rng, 2, 4);
      const ans = cols * rows;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
          mode: 'gridRect', cols, rows, bottom: `${cols} cm`, right: `${rows} cm`, fill: '#d1d5db'
        }),
        PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', { mode: 'unitSq', label: '1 cm²' })
      ], 16);
      return {
        type: 'short',
        question: '그림의 직사각형 안에는 넓이가 1 cm²인 정사각형이 모두 몇 번 들어가나요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `가로에 ${cols}개, 세로에 ${rows}개씩 들어가므로 모두 ${cols} × ${rows} = ${ans}번 들어갑니다.`,
        svg
      };
    }),

    // 43. 기본3__Q04 [직사각형의 넓이 구하기] IMG_0451(A)
    def('5-1__5-1_수학_6단원_기본3__Q04', '기본3', '하', '추론', (rng) => {
      const name = U.pick(rng, NAMES);
      const side = U.randInt(rng, 5, 12);
      const area = side * side;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [{
          name, side: 'left', color: 'amber',
          lines: [`내가 가진 정사각형 모양의`, `색종이의 넓이는 ${area} cm²야.`]
        }]
      });
      const mc = U.makeMc(rng, `${side} cm`, numDistractors(side, 2, 'cm'));
      return {
        type: 'mc',
        question: `${U.josa(name, '이/가')} 가진 색종이의 한 변의 길이는 몇 cm인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `정사각형의 넓이가 ${area} cm²이고 ${side} × ${side} = ${area}이므로 한 변의 길이는 ${side} cm입니다.`,
        svg
      };
    }),

    // 44. 기본3__Q05 [직사각형의 넓이 구하기] IMG_0452
    def('5-1__5-1_수학_6단원_기본3__Q05', '기본3', '중', '계산', (rng) => {
      const w = U.randInt(rng, 9, 17);
      const h = U.randInt(rng, 5, 11);
      const area = w * h;
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'single', wPx: 180, hPx: 102, bottom: `${w} cm`, fill: '#9ca3af'
      });
      return {
        type: 'short',
        question: `그림의 직사각형의 넓이는 ${area} cm²입니다. 세로는 몇 cm인가요? (숫자만 쓰세요.)`,
        answer: String(h),
        solution: `(세로) = (넓이) ÷ (가로) = ${area} ÷ ${w} = ${h}(cm)입니다.`,
        svg
      };
    }),

    // 45. 기본3__Q06 [1 cm2보다 더 큰 넓이의 단위 알아보기]
    def('5-1__5-1_수학_6단원_기본3__Q06', '기본3', '하', '이해', (rng) => {
      const km = U.randInt(rng, 11, 45);
      const m2 = km * 1000000;
      return {
        type: 'short',
        question: `${m2} m²는 몇 km²인가요? (숫자만 쓰세요.)`,
        answer: String(km),
        solution: `1000000 m² = 1 km²이므로 ${m2} m² = ${km} km²입니다.`,
        svg: null
      };
    }),

    // 46. 기본3__Q07 [평행사변형의 넓이 구하기] IMG_0453
    def('5-1__5-1_수학_6단원_기본3__Q07', '기본3', '하', '이해', (rng) => {
      const base = U.randInt(rng, 7, 15);
      const height = U.randInt(rng, 5, 11);
      const ans = base * height;
      const svg = PT.renderTemplate('TPL_G5_B4_18_PARALLELOGRAM_STD', {
        mode: 'extRight', base: `${base} cm`, height: `${height} cm`
      });
      return {
        type: 'short',
        question: '그림의 평행사변형의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `(평행사변형의 넓이) = ${base} × ${height} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 47. 기본3__Q08 [평행사변형의 넓이 구하기] IMG_0454
    def('5-1__5-1_수학_6단원_기본3__Q08', '기본3', '상', '문제해결', (rng) => {
      const base = U.randInt(rng, 8, 16);
      const height = U.randInt(rng, 5, 11);
      const area = base * height;
      const svg = PT.renderTemplate('TPL_G5_B4_18_PARALLELOGRAM_STD', {
        mode: 'extLeftArea', base: `${base} cm`, area: `${area} cm²`, unit: 'cm'
      });
      return {
        type: 'short',
        question: `넓이가 ${area} cm²인 그림의 평행사변형의 높이는 몇 cm인가요? (숫자만 쓰세요.)`,
        answer: String(height),
        solution: `${base} × (높이) = ${area}이므로 높이는 ${area} ÷ ${base} = ${height}(cm)입니다.`,
        svg
      };
    }),

    // 48. 기본3__Q09 [평행사변형의 넓이 구하기] IMG_0455(B)
    def('5-1__5-1_수학_6단원_기본3__Q09', '기본3', '중', '이해', (rng) => {
      const oddIdx = U.randInt(rng, 0, 2);
      const bases = [2, 2, 2];
      bases[oddIdx] = 3;
      const shapes = [
        { label: '가', labelPos: [3, 2.5], pts: [[3,1],[3 + bases[0],1],[1 + bases[0],4],[1,4]] },
        { label: '나', labelPos: [7.5, 2.5], pts: [[6,1],[6 + bases[1],1],[6 + bases[1],4],[6,4]] },
        { label: '다', labelPos: [11.5, 2.5], pts: [[10,1],[10 + bases[2],1],[11 + bases[2],4],[11,4]] }
      ];
      const labels = ['가', '나', '다'];
      const ans = labels[oddIdx];
      const svg = PT.renderTemplate('TPL_G5_B4_16_GRID_SHAPES', {
        cols: 15, rows: 5, cell: 24, showUnit: true, shapes
      });
      return {
        type: 'short',
        question: '세 평행사변형 가, 나, 다 중에서 넓이가 나머지와 다른 하나의 기호(가, 나, 다 중 하나)를 쓰세요.',
        answer: ans,
        solution: `세 도형은 높이가 모두 3 cm로 같고 밑변의 길이가 가: ${bases[0]} cm, 나: ${bases[1]} cm, 다: ${bases[2]} cm이므로 넓이가 나머지와 다른 것은 ${ans}입니다.`,
        svg
      };
    }),

    // 49. 기본3__Q10 [삼각형의 넓이 구하기] IMG_0456(B)
    def('5-1__5-1_수학_6단원_기본3__Q10', '기본3', '하', '이해', (rng) => {
      const svg = PT.renderTemplate('TPL_G5_B4_21_TRIANGLE_COMPLEX', {
        mode: 'findHeight', baseText: '밑변'
      });
      const mc = U.makeMc(rng, '㉤', ['㉠', '㉡', '㉢', '㉣']);
      return {
        type: 'mc',
        question: '그림의 삼각형에서 표시된 밑변에 대한 높이를 바르게 나타낸 기호는 어느 것인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: '밑변의 연장선에 마주 보는 꼭짓점에서 수직으로 그은 선분이 높이이므로 ㉤입니다.',
        svg
      };
    }),

    // 50. 기본3__Q11 [삼각형의 넓이 구하기] IMG_0457
    def('5-1__5-1_수학_6단원_기본3__Q11', '기본3', '중', '계산', (rng) => {
      const b1 = U.randInt(rng, 2, 5) * 2;
      const b2 = U.randInt(rng, 3, 6) * 2;
      const h = U.randInt(rng, 3, 7);
      const a1 = (b1 * h) / 2, a2 = (b2 * h) / 2;
      const ans = a1 + a2;
      const svg = PT.renderTemplate('TPL_G5_B4_20_TRIANGLE_STD', {
        mode: 'pairRight',
        left: { base: `${b1} cm`, height: `${h} cm`, rightAt: 'left' },
        right: { base: `${b2} cm`, height: `${h} cm`, rightAt: 'right' }
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 5, 'cm²'));
      return {
        type: 'mc',
        question: '그림의 두 삼각형의 넓이의 합은 몇 cm²인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `두 삼각형의 넓이는 각각 ${b1} × ${h} ÷ 2 = ${a1}(cm²), ${b2} × ${h} ÷ 2 = ${a2}(cm²)이므로 합은 ${a1} + ${a2} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 51. 기본3__Q12 [삼각형의 넓이 구하기]
    def('5-1__5-1_수학_6단원_기본3__Q12', '기본3', '중', '계산', (rng) => {
      const b1 = U.randInt(rng, 5, 11);
      const h1 = U.randInt(rng, 4, 8) * 2;
      const a1 = (b1 * h1) / 2;
      const b2 = U.randInt(rng, 3, 7) * 2;
      const h2 = U.randInt(rng, 10, 22);
      const a2 = (b2 * h2) / 2;
      const askFirst = U.randInt(rng, 0, 1) === 0;
      return {
        type: 'short',
        question: askFirst
          ? `밑변의 길이가 ${b1} cm, 높이가 ${h1} cm인 삼각형의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)`
          : `밑변의 길이가 ${b2} cm이고 넓이가 ${a2} cm²인 삼각형의 높이는 몇 cm인가요? (숫자만 쓰세요.)`,
        answer: String(askFirst ? a1 : h2),
        solution: askFirst
          ? `${b1} × ${h1} ÷ 2 = ${a1}(cm²)입니다.`
          : `${b2} × (높이) ÷ 2 = ${a2}이므로 높이는 ${a2} × 2 ÷ ${b2} = ${h2}(cm)입니다.`,
        svg: null
      };
    }),

    // 52. 기본3__Q13 [마름모의 넓이 구하기] IMG_0458 + IMG_0459
    def('5-1__5-1_수학_6단원_기본3__Q13', '기본3', '중', '계산', (rng) => {
      const d1 = U.randInt(rng, 4, 8) * 2;
      const d2 = U.randInt(rng, 4, 9);
      const d3 = U.randInt(rng, 3, 7) * 2;
      const a1 = (d1 * d2) / 2;
      const a2 = (d3 * d3) / 2;
      const ans = a1 + a2;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_22_RHOMBUS_STD', { mode: 'diags', d1: `${d1} cm`, d2: `${d2} cm`, rx: 112, ry: 52 }),
        PT.renderTemplate('TPL_G5_B4_22_RHOMBUS_STD', { mode: 'squareDiags', d1: `${d3} cm`, d2: `${d3} cm` })
      ], 16);
      return {
        type: 'short',
        question: '그림의 두 마름모의 넓이의 합은 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `왼쪽 마름모의 넓이는 ${d1} × ${d2} ÷ 2 = ${a1}(cm²), 오른쪽 마름모의 넓이는 ${d3} × ${d3} ÷ 2 = ${a2}(cm²)이므로 합은 ${a1} + ${a2} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 53. 기본3__Q14 [마름모의 넓이 구하기]
    def('5-1__5-1_수학_6단원_기본3__Q14', '기본3', '중', '추론', (rng) => {
      const cfg = U.pick(rng, [
        { d1: 120, d2: 250, ans: '1.5' },
        { d1: 160, d2: 200, ans: '1.6' },
        { d1: 140, d2: 200, ans: '1.4' },
        { d1: 150, d2: 240, ans: '1.8' },
        { d1: 200, d2: 250, ans: '2.5' },
        { d1: 120, d2: 200, ans: '1.2' }
      ]);
      const mc = U.makeMc(rng, `${cfg.ans} m²`, ['1.2 m²', '1.4 m²', '1.5 m²', '1.6 m²', '1.8 m²', '2 m²', '2.5 m²']);
      return {
        type: 'mc',
        question: `어느 가게에 있는 마름모 모양의 장식물은 한 대각선의 길이가 ${cfg.d1} cm, 다른 대각선의 길이가 ${cfg.d2} cm입니다. 이 장식물의 넓이는 몇 m²인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `마름모의 넓이는 ${cfg.d1} × ${cfg.d2} ÷ 2 = ${(cfg.d1 * cfg.d2) / 2}(cm²)이고, 1 m² = 10000 cm²이므로 ${cfg.ans} m²입니다.`,
        svg: null
      };
    }),

    // 54. 기본3__Q15 [마름모의 넓이 구하기] IMG_0460
    def('5-1__5-1_수학_6단원_기본3__Q15', '기본3', '상', '문제해결', (rng) => {
      const d1 = U.randInt(rng, 5, 11);
      const d2 = U.randInt(rng, 4, 9) * 2;
      const area = (d1 * d2) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_22_RHOMBUS_STD', {
        mode: 'diagBlankInside', dHoriz: `${d1} cm`, unit: 'cm', rx: 102, ry: 74
      });
      return {
        type: 'short',
        question: `그림의 마름모의 넓이가 ${area} cm²일 때, □ 안에 알맞은 수를 쓰세요.`,
        answer: String(d2),
        solution: `${d1} × □ ÷ 2 = ${area}이므로 □ = ${area} × 2 ÷ ${d1} = ${d2}입니다.`,
        svg
      };
    }),

    // 55. 기본3__Q16 [사다리꼴의 넓이 구하기] IMG_0461(B)
    def('5-1__5-1_수학_6단원_기본3__Q16', '기본3', '하', '이해', (rng) => {
      const a = U.randInt(rng, 3, 6);
      const b = a + U.randInt(rng, 2, 5);
      const h = U.randInt(rng, 3, 6) * 2;
      const ans = ((a + b) * h) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_25_TRAPEZOID_COMPLEX', {
        mode: 'doubleTrap', a: `${a} cm`, b: `${b} cm`, h: `${h} cm`
      });
      return {
        type: 'short',
        question: '합동인 사다리꼴 2개를 이어 붙여 평행사변형을 만들었습니다. 색칠한 사다리꼴 1개의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `평행사변형의 밑변은 ${a} + ${b} = ${a + b}(cm), 높이는 ${h} cm이므로 사다리꼴 1개의 넓이는 (${a} + ${b}) × ${h} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 56. 기본3__Q17 [사다리꼴의 넓이 구하기] IMG_0462(B)
    def('5-1__5-1_수학_6단원_기본3__Q17', '기본3', '중', '계산', (rng) => {
      const top = U.randInt(rng, 6, 12);
      const bot = top + U.randInt(rng, 3, 7);
      let h = U.randInt(rng, 3, 8);
      if (((top + bot) * h) % 2 !== 0) h += 1;
      const slant = h + U.randInt(rng, 2, 4);
      const ans = ((top + bot) * h) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_25_TRAPEZOID_COMPLEX', {
        mode: 'slantRightTrap', top: `${top} cm`, bot: `${bot} cm`, h: `${h} cm`, slant: `${slant} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm²`, [
        `${((top + bot) * slant) / 2} cm²`,
        ...numDistractors(ans, 10, 'cm²')
      ]);
      return {
        type: 'mc',
        question: '그림의 사다리꼴의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `높이는 직각을 이루는 변인 ${h} cm이므로 넓이는 (${top} + ${bot}) × ${h} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 57. 기본3__Q18 [사다리꼴의 넓이 구하기] IMG_0463
    def('5-1__5-1_수학_6단원_기본3__Q18', '기본3', '상', '문제해결', (rng) => {
      const cfg = U.pick(rng, [
        { pBase: 6, pHeight: 7, tTop: 5, tBot: 7 },
        { pBase: 8, pHeight: 6, tTop: 5, tBot: 7 },
        { pBase: 9, pHeight: 6, tTop: 4, tBot: 8 },
        { pBase: 10, pHeight: 7, tTop: 6, tBot: 8 },
        { pBase: 12, pHeight: 5, tTop: 4, tBot: 6 }
      ]);
      const pArea = cfg.pBase * cfg.pHeight;
      const ans = (pArea * 2) / (cfg.tTop + cfg.tBot);
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'pairParaTrap',
        pBase: `${cfg.pBase} cm`, pHeight: `${cfg.pHeight} cm`,
        tTop: `${cfg.tTop} cm`, tBot: `${cfg.tBot} cm`
      });
      return {
        type: 'short',
        question: '그림의 평행사변형과 사다리꼴의 넓이가 같을 때, 사다리꼴의 높이는 몇 cm인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `평행사변형의 넓이는 ${cfg.pBase} × ${cfg.pHeight} = ${pArea}(cm²)입니다. (${cfg.tTop} + ${cfg.tBot}) × (높이) ÷ 2 = ${pArea}이므로 높이는 ${pArea} × 2 ÷ ${cfg.tTop + cfg.tBot} = ${ans}(cm)입니다.`,
        svg
      };
    }),

    // 58. 기본3__Q19 [사다리꼴의 넓이 구하기] IMG_0464(B)
    def('5-1__5-1_수학_6단원_기본3__Q19', '기본3', '중', '문제해결', (rng) => {
      const top = U.randInt(rng, 5, 11);
      const bot = top + U.randInt(rng, 4, 8);
      const h = U.randInt(rng, 2, 5) * 2;
      const triArea = (bot * h) / 2;
      const trapArea = ((top + bot) * h) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_25_TRAPEZOID_COMPLEX', {
        mode: 'diagTrap', top: `${top} m`, bot: `${bot} m`
      });
      const mc = U.makeMc(rng, `${trapArea} m²`, numDistractors(trapArea, 6, 'm²'));
      return {
        type: 'mc',
        question: `삼각형 ㄱㄴㄷ의 넓이가 ${triArea} m²일 때, 사다리꼴 ㄱㄴㄷㄹ의 넓이는 몇 m²인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `삼각형 ㄱㄴㄷ의 높이는 ${triArea} × 2 ÷ ${bot} = ${h}(m)이고, 이는 사다리꼴의 높이와 같습니다. 따라서 사다리꼴의 넓이는 (${top} + ${bot}) × ${h} ÷ 2 = ${trapArea}(m²)입니다.`,
        svg
      };
    }),

    // 59. 기본4__Q01 [정다각형의 둘레 구하기] IMG_0465 + IMG_0466
    def('5-1__5-1_수학_6단원_기본4__Q01', '기본4', '하', '계산', (rng) => {
      const perim = U.pick(rng, [24, 36, 48, 60, 72]);
      const s4 = perim / 4;
      const s6 = perim / 6;
      const askSq = U.randInt(rng, 0, 1) === 0;
      const svg = PT.combineSideBySide([
        PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', { mode: 'single', wPx: 112, hPx: 112, fill: '#ffffff' }),
        PT.renderTemplate('TPL_G5_B4_15_REGULAR_POLY', { sides: 6, sideLabel: null, startDeg: 0 })
      ], 16);
      return {
        type: 'short',
        question: askSq
          ? `그림의 두 정다각형의 둘레가 각각 ${perim} cm일 때, 왼쪽 정사각형의 한 변의 길이는 몇 cm인가요? (숫자만 쓰세요.)`
          : `그림의 두 정다각형의 둘레가 각각 ${perim} cm일 때, 오른쪽 정육각형의 한 변의 길이는 몇 cm인가요? (숫자만 쓰세요.)`,
        answer: String(askSq ? s4 : s6),
        solution: askSq
          ? `정사각형의 한 변의 길이는 ${perim} ÷ 4 = ${s4}(cm)입니다.`
          : `정육각형의 한 변의 길이는 ${perim} ÷ 6 = ${s6}(cm)입니다.`,
        svg
      };
    }),

    // 60. 기본4__Q02 [사각형의 둘레 구하기] IMG_0467
    def('5-1__5-1_수학_6단원_기본4__Q02', '기본4', '중', '계산', (rng) => {
      const w = U.randInt(rng, 8, 16);
      const h = U.randInt(rng, 4, 9);
      const perim = 2 * (w + h);
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'single', wPx: 210, hPx: 94, top: `${w} cm`,
        right: { type: 'blank', unit: 'cm', w: 28, h: 24 }, fill: '#ffffff'
      });
      const mc = U.makeMc(rng, `${h} cm`, numDistractors(h, 1, 'cm'));
      return {
        type: 'mc',
        question: `그림의 직사각형의 둘레가 ${perim} cm일 때, 세로는 몇 cm인가요?`,
        choices: mc.choices,
        answer: mc.answer,
        solution: `가로와 세로의 합은 ${perim} ÷ 2 = ${w + h}(cm)이므로 세로는 ${w + h} - ${w} = ${h}(cm)입니다.`,
        svg
      };
    }),

    // 61. 기본4__Q03 [1 cm2 알아보기] IMG_0468(B)
    def('5-1__5-1_수학_6단원_기본4__Q03', '기본4', '하', '이해', (rng) => {
      const wA = U.randInt(rng, 3, 5);
      const hA = U.randInt(rng, 2, 3);
      const aArea = wA * hA;
      const bPool = [
        [[11,1],[12,1],[12,2],[13,2],[13,3],[12,3],[12,4],[11,4]],
        [[11,1],[13,1],[13,2],[12,2],[12,4],[11,4]],
        [[10,1],[13,1],[13,3],[12,3],[12,2],[10,2]]
      ];
      const bPts = U.pick(rng, bPool);
      const bArea = polyArea(bPts);
      const ans = aArea + bArea;
      const svg = PT.renderTemplate('TPL_G5_B4_16_GRID_SHAPES', {
        cols: 16, rows: 5, cell: 23, showUnit: true,
        shapes: [
          { label: '가', labelPos: [3 + wA / 2, 1.5 + hA / 2], pts: [[3, 1], [3 + wA, 1], [3 + wA, 1 + hA], [3, 1 + hA]] },
          { label: '나', labelPos: [11.5, 2.5], pts: bPts }
        ]
      });
      return {
        type: 'short',
        question: '모눈 한 칸의 넓이가 1 cm²일 때, 도형 가와 도형 나의 넓이의 합은 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `도형 가의 넓이는 ${aArea} cm², 도형 나의 넓이는 ${bArea} cm²이므로 넓이의 합은 ${aArea} + ${bArea} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 62. 기본4__Q04 [직사각형의 넓이 구하기] IMG_0469
    def('5-1__5-1_수학_6단원_기본4__Q04', '기본4', '중', '계산', (rng) => {
      const s1 = U.randInt(rng, 5, 10);
      const s2 = U.randInt(rng, s1 + 1, 13);
      const ans = s1 * s1 + s2 * s2;
      const svg = PT.renderTemplate('TPL_G5_B4_14_RECT_SQUARE', {
        mode: 'rotPair', s1, s2
      });
      return {
        type: 'short',
        question: '그림의 두 정사각형의 넓이의 합은 몇 cm²인가요? (숫자만 쓰세요.)',
        answer: String(ans),
        solution: `두 정사각형의 넓이는 각각 ${s1} × ${s1} = ${s1 * s1}(cm²), ${s2} × ${s2} = ${s2 * s2}(cm²)이므로 합은 ${s1 * s1} + ${s2 * s2} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 63. 기본4__Q05 [1 cm2보다 더 큰 넓이의 단위 알아보기]
    def('5-1__5-1_수학_6단원_기본4__Q05', '기본4', '하', '이해', (rng) => {
      const mode = U.randInt(rng, 0, 2);
      let leftStr, rightStr, ans, sol;
      if (mode === 0) {
        const whole = U.randInt(rng, 2, 9);
        const dec = U.randInt(rng, 1, 9);
        const cm2 = whole * 10000 + dec * 1000;
        leftStr = `${cm2} cm²`; rightStr = `${whole}.${dec} m²`; ans = '=';
        sol = `${whole}.${dec} m² = ${cm2} cm²이므로 두 넓이는 같습니다.`;
      } else if (mode === 1) {
        const km = U.randInt(rng, 3, 9);
        const m2 = km * 100000;
        leftStr = `${m2} m²`; rightStr = `${km} km²`; ans = '<';
        sol = `${km} km² = ${km * 1000000} m²이므로 ${m2} m² < ${km} km²입니다.`;
      } else {
        const km = U.randInt(rng, 2, 8);
        const m2 = (km + 1) * 1000000;
        leftStr = `${m2} m²`; rightStr = `${km} km²`; ans = '>';
        sol = `${m2} m² = ${km + 1} km²이므로 ${m2} m² > ${km} km²입니다.`;
      }
      return {
        type: 'short',
        question: `넓이를 비교하여 ○ 안에 알맞은 기호(>, =, < 중 하나)를 쓰세요.\n${leftStr} ○ ${rightStr}`,
        answer: ans,
        solution: sol,
        svg: null
      };
    }),

    // 64. 기본4__Q06 [평행사변형의 넓이 구하기] IMG_0470(B)
    def('5-1__5-1_수학_6단원_기본4__Q06', '기본4', '하', '이해', (rng) => {
      const b = U.randInt(rng, 2, 4);
      const h = U.randInt(rng, 2, 3);
      const ans = b * h;
      const svg = PT.renderTemplate('TPL_G5_B4_16_GRID_SHAPES', {
        cols: 9, rows: 5, cell: 28, showUnit: true,
        shapes: [{ pts: [[3, 1], [3 + b, 1], [1 + b, 1 + h], [1, 1 + h]] }]
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 1, 'cm²'));
      return {
        type: 'mc',
        question: '모눈 한 칸의 길이가 1 cm일 때, 색칠한 평행사변형의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `밑변이 ${b} cm, 높이가 ${h} cm이므로 평행사변형의 넓이는 ${b} × ${h} = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 65. 기본4__Q07 [삼각형의 넓이 구하기] IMG_0471(A)
    def('5-1__5-1_수학_6단원_기본4__Q07', '기본4', '중', '추론', (rng) => {
      const picked = U.shuffle(rng, NAMES).slice(0, 2);
      const n1 = picked[0], n2 = picked[1];
      const b1 = U.randInt(rng, 6, 13);
      let b2 = U.randInt(rng, 6, 13);
      if (b2 === b1) b2 += 2;
      const h1 = U.randInt(rng, 3, 6) * 2;
      const h2 = U.randInt(rng, 3, 6) * 2;
      const a1 = (b1 * h1) / 2;
      const a2 = (b2 * h2) / 2;
      const ans = b1 > b2 ? n1 : n2;
      const svg = PT.renderTemplate('TPL_G5_B4_04_SPEECH_CARDS', {
        speakers: [
          { name: n1, side: 'left', color: 'amber', lines: [`내가 그린 삼각형은`, `높이가 ${h1} cm이고 넓이는 ${a1} cm²야.`] },
          { name: n2, side: 'right', color: 'teal', lines: [`내가 그린 삼각형은`, `높이가 ${h2} cm이고 넓이는 ${a2} cm²야.`] }
        ]
      });
      return {
        type: 'short',
        question: '두 사람 중에서 밑변의 길이가 더 긴 삼각형을 이야기한 사람의 이름을 쓰세요.',
        answer: ans,
        solution: `${n1}의 삼각형 밑변은 ${a1} × 2 ÷ ${h1} = ${b1}(cm), ${n2}의 삼각형 밑변은 ${a2} × 2 ÷ ${h2} = ${b2}(cm)이므로 밑변이 더 긴 사람은 ${ans}입니다.`,
        svg
      };
    }),

    // 66. 기본4__Q08 [마름모의 넓이 구하기] IMG_0472(B)
    def('5-1__5-1_수학_6단원_기본4__Q08', '기본4', '상', '문제해결', (rng) => {
      const side = U.randInt(rng, 6, 14) * 2;
      const ans = (side * side) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_23_RHOMBUS_COMPLEX', {
        mode: 'inSquare', side: `${side} cm`
      });
      return {
        type: 'short',
        question: `한 변의 길이가 ${side} cm인 정사각형 네 변의 가운데 점을 이어 마름모를 그렸습니다. 이 마름모의 넓이는 몇 cm²인가요? (숫자만 쓰세요.)`,
        answer: String(ans),
        solution: `마름모의 두 대각선의 길이가 모두 ${side} cm이므로 넓이는 ${side} × ${side} ÷ 2 = ${ans}(cm²)입니다.`,
        svg
      };
    }),

    // 67. 기본4__Q09 [사다리꼴의 넓이 구하기] IMG_0473
    def('5-1__5-1_수학_6단원_기본4__Q09', '기본4', '상', '문제해결', (rng) => {
      const cfg = U.pick(rng, [
        { tTop: 7, tBot: 11, tH: 9, sq: 9 },
        { tTop: 5, tBot: 11, tH: 8, sq: 8 },
        { tTop: 4, tBot: 10, tH: 7, sq: 7 },
        { tTop: 4, tBot: 8, tH: 6, sq: 6 },
        { tTop: 6, tBot: 14, tH: 10, sq: 10 },
        { tTop: 8, tBot: 16, tH: 12, sq: 12 }
      ]);
      const area = ((cfg.tTop + cfg.tBot) * cfg.tH) / 2;
      const svg = PT.renderTemplate('TPL_G5_B4_24_TRAPEZOID_STD', {
        mode: 'pairTrapSq', tTop: `${cfg.tTop} cm`, tBot: `${cfg.tBot} cm`, tH: `${cfg.tH} cm`, unit: 'cm'
      });
      const mc = U.makeMc(rng, `${cfg.sq} cm`, numDistractors(cfg.sq, 1, 'cm'));
      return {
        type: 'mc',
        question: '그림의 사다리꼴과 정사각형의 넓이가 같을 때, 정사각형의 한 변의 길이는 몇 cm인가요?',
        choices: mc.choices,
        answer: mc.answer,
        solution: `사다리꼴의 넓이는 (${cfg.tTop} + ${cfg.tBot}) × ${cfg.tH} ÷ 2 = ${area}(cm²)이고, ${cfg.sq} × ${cfg.sq} = ${area}이므로 정사각형의 한 변의 길이는 ${cfg.sq} cm입니다.`,
        svg
      };
    }),

    // 68. 기본4__Q10 [다각형의 넓이 구하기] IMG_0474(B)
    def('5-1__5-1_수학_6단원_기본4__Q10', '기본4', '중', '추론', (rng) => {
      const width = U.randInt(rng, 5, 9) * 2;
      const wallH = U.randInt(rng, 4, 8);
      const roofH = U.randInt(rng, 3, 7);
      const rectA = width * wallH;
      const triA = (width * roofH) / 2;
      const ans = rectA + triA;
      const svg = PT.renderTemplate('TPL_G5_B4_26_COMPOSITE_POLY', {
        mode: 'house', width: `${width} cm`, wallH: `${wallH} cm`, roofH: `${roofH} cm`
      });
      const mc = U.makeMc(rng, `${ans} cm²`, numDistractors(ans, 6, 'cm²'));
      return {
        type: 'mc',
        question: '그림의 다각형의 넓이를 구해 보세요.',
        choices: mc.choices,
        answer: mc.answer,
        solution: `아래 직사각형의 넓이는 ${width} × ${wallH} = ${rectA}(cm²), 위 삼각형의 넓이는 ${width} × ${roofH} ÷ 2 = ${triA}(cm²)이므로 전체 넓이는 ${rectA} + ${triA} = ${ans}(cm²)입니다.`,
        svg
      };
    })
  ];

  const mod = { unit: UNIT, unit_name: UNIT_NAME, items };
  global.G5_UNIT6 = mod;
  
})(typeof window !== 'undefined' ? window : globalThis);



(function (global) {
  'use strict';
  const units = {};
  const allItems = [];
  const byId = {};
  for (let u = 1; u <= 6; u++) {
    const m = global['G5_UNIT' + u];
    const arr = (m && m.items) ? m.items : [];
    units[u] = arr;
    for (const it of arr) {
      allItems.push(it);
      byId[it.id] = it;
    }
  }

  function hasDigitBatchim51(d) {
    return ['0', '1', '3', '6', '7', '8'].indexOf(String(d)) !== -1;
  }
  function hasRieul51(d) {
    return ['1', '7', '8'].indexOf(String(d)) !== -1;
  }
  function hasHangulBatchim51(ch) {
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;
    return null;
  }
  function mapJosa51(b, j) {
    const m = {
      '을': b ? '을' : '를', '를': b ? '을' : '를',
      '이': b ? '이' : '가', '가': b ? '이' : '가',
      '은': b ? '은' : '는', '는': b ? '은' : '는',
      '과': b ? '과' : '와', '와': b ? '과' : '와'
    };
    return m[j] || j;
  }
  function fixKoreanJosa51(str) {
    if (typeof str !== 'string' || !str) return str;
    let s = str;
    // 1. Mixed fraction: N과/와 a/b
    s = s.replace(/(\d+)(과|와)(\s+\d+\/\d+)/g, (_, n, j, rest) => n + (hasDigitBatchim51(n.slice(-1)) ? '과' : '와') + rest);
    // 2. Parenthesized fraction/mixed fraction followed by josa: (1과 5/8)과 -> based on numerator
    s = s.replace(/\(([^()]*?(\d+)\/\d+)\)(을|를|이|가|은|는|과|와)(?![가-힣])/g, (_, inner, num, j) => '(' + inner + ')' + mapJosa51(hasDigitBatchim51(num.slice(-1)), j));
    // 3. Fraction followed by josa: a/b + josa -> based on numerator
    s = s.replace(/(\d+)\/(\d+)(을|를|이|가|은|는|과|와)(?![가-힣])/g, (_, num, den, j) => num + '/' + den + mapJosa51(hasDigitBatchim51(num.slice(-1)), j));
    // 4. Number followed by 으로/로 (1,7,8 -> 로; 0,3,6 -> 으로; 2,4,5,9 -> 로)
    s = s.replace(/(^|[^\/\d])(\d+)(으로|로)(?![가-힣])/g, (_, pre, num, j) => {
      const d = num.slice(-1);
      const useEuro = ['0', '3', '6'].indexOf(d) !== -1;
      return pre + num + (useEuro ? '으로' : '로');
    });
    // 5. Number (int/decimal) followed by josa (not preceded by '/')
    s = s.replace(/(^|[^\/\d])(\d+(?:\.\d+)?)(을|를|이|가|은|는|과|와)(?![가-힣])/g, (_, pre, num, j) => pre + num + mapJosa51(hasDigitBatchim51(num.slice(-1)), j));
    // 6. Common Hangul noun josa
    s = s.replace(/(시간|거리|사탕|연필|봉지|수)(을|를)(?![가-힣])/g, (_, w, j) => w + mapJosa51(hasHangulBatchim51(w.slice(-1)), j));
    return s;
  }
  function fixItem51(it) {
    if (!it) return it;
    if (it.question) it.question = fixKoreanJosa51(it.question);
    if (it.solution) it.solution = fixKoreanJosa51(it.solution);
    if (Array.isArray(it.choices)) it.choices = it.choices.map(fixKoreanJosa51);
    if (typeof it.answer === 'string') it.answer = fixKoreanJosa51(it.answer);
    if (typeof it.svg === 'string') it.svg = fixKoreanJosa51(it.svg);
    return it;
  }
  const api = {
    version: '1.0.0',
    semester: '5-1',
    total_items: allItems.length,
    units,
    items: allItems,
    byId,
    listIds: () => allItems.map(x => x.id),
    generate: (id, seed) => {
      const it = byId[id];
      if (!it) throw new Error('Unknown item id: ' + id);
      return fixItem51(it.generate(seed == null ? 1 : seed));
    },
    generateUnit: (unit, seed) => (units[unit] || []).map(it => fixItem51(it.generate(seed == null ? 1 : seed))),
    generateAll: (seed) => allItems.map(it => fixItem51(it.generate(seed == null ? 1 : seed)))
  };
  global.G5_S1_GENERATOR = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);


;(function(){
  var api = globalThis["G5_S1_GENERATOR"], map = null;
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
    var svg = String(q.svg || ''), at;
    at = svg.indexOf('<svg');
    return { stem: String(q.question || q.stem || '').replace(/^\s*\[\d단계\]\s*/, ''), choices: q.choices || [], answer: String(q.answer), solution: String(q.solution || ''), figure: at >= 0 ? svg.replace(/^\s*<\?xml[^>]*>/, '').trim() : '' };
  };
})();

;return globalThis.__q;})(window,window);})();
MORE_REGISTER(gen,{"i5101001":"5-1__5-1_수학_1단원_기본1__Q01","i5101002":"5-1__5-1_수학_1단원_기본1__Q02","i5101003":"5-1__5-1_수학_1단원_기본1__Q03","i5101004":"5-1__5-1_수학_1단원_기본1__Q04","i5101005":"5-1__5-1_수학_1단원_기본1__Q05","i5101006":"5-1__5-1_수학_1단원_기본1__Q06","i5101007":"5-1__5-1_수학_1단원_기본1__Q07","i5101008":"5-1__5-1_수학_1단원_기본1__Q08","i5101009":"5-1__5-1_수학_1단원_기본1__Q09","i5101010":"5-1__5-1_수학_1단원_기본1__Q10","i5101011":"5-1__5-1_수학_1단원_기본1__Q11","i5101012":"5-1__5-1_수학_1단원_기본1__Q12","i5101013":"5-1__5-1_수학_1단원_기본1__Q13","i5101014":"5-1__5-1_수학_1단원_기본1__Q14","i5101015":"5-1__5-1_수학_1단원_기본1__Q15","i5101016":"5-1__5-1_수학_1단원_기본1__Q16","i5101017":"5-1__5-1_수학_1단원_기본1__Q17","i5101018":"5-1__5-1_수학_1단원_기본1__Q18","i5101019":"5-1__5-1_수학_1단원_기본1__Q19","i5101020":"5-1__5-1_수학_1단원_기본1__Q20","i5101021":"5-1__5-1_수학_1단원_기본2__Q01","i5101022":"5-1__5-1_수학_1단원_기본2__Q02","i5101023":"5-1__5-1_수학_1단원_기본2__Q03","i5101024":"5-1__5-1_수학_1단원_기본2__Q04","i5101025":"5-1__5-1_수학_1단원_기본2__Q05","i5101026":"5-1__5-1_수학_1단원_기본2__Q06","i5101027":"5-1__5-1_수학_1단원_기본2__Q07","i5101028":"5-1__5-1_수학_1단원_기본2__Q08","i5101029":"5-1__5-1_수학_1단원_기본2__Q09","i5101030":"5-1__5-1_수학_1단원_기본2__Q10","i5101031":"5-1__5-1_수학_1단원_기본2__Q11","i5101032":"5-1__5-1_수학_1단원_기본2__Q12","i5101033":"5-1__5-1_수학_1단원_기본2__Q13","i5101034":"5-1__5-1_수학_1단원_기본2__Q14","i5101035":"5-1__5-1_수학_1단원_기본2__Q15","i5101036":"5-1__5-1_수학_1단원_기본2__Q16","i5101037":"5-1__5-1_수학_1단원_기본2__Q17","i5101038":"5-1__5-1_수학_1단원_기본2__Q18","i5101039":"5-1__5-1_수학_1단원_기본2__Q19","i5101040":"5-1__5-1_수학_1단원_기본2__Q20","i5101041":"5-1__5-1_수학_1단원_기본3__Q01","i5101042":"5-1__5-1_수학_1단원_기본3__Q02","i5101043":"5-1__5-1_수학_1단원_기본3__Q03","i5101044":"5-1__5-1_수학_1단원_기본3__Q04","i5101045":"5-1__5-1_수학_1단원_기본3__Q05","i5101046":"5-1__5-1_수학_1단원_기본3__Q06","i5101047":"5-1__5-1_수학_1단원_기본3__Q07","i5101048":"5-1__5-1_수학_1단원_기본3__Q08","i5101049":"5-1__5-1_수학_1단원_기본3__Q09","i5101050":"5-1__5-1_수학_1단원_기본3__Q10","i5101051":"5-1__5-1_수학_1단원_기본3__Q11","i5101052":"5-1__5-1_수학_1단원_기본3__Q12","i5101053":"5-1__5-1_수학_1단원_기본3__Q13","i5101054":"5-1__5-1_수학_1단원_기본3__Q14","i5101055":"5-1__5-1_수학_1단원_기본3__Q15","i5101056":"5-1__5-1_수학_1단원_기본3__Q16","i5101057":"5-1__5-1_수학_1단원_기본3__Q17","i5101058":"5-1__5-1_수학_1단원_기본3__Q18","i5101059":"5-1__5-1_수학_1단원_기본3__Q19","i5101060":"5-1__5-1_수학_1단원_기본3__Q20","i5101061":"5-1__5-1_수학_1단원_기본4__Q01","i5101062":"5-1__5-1_수학_1단원_기본4__Q02","i5101063":"5-1__5-1_수학_1단원_기본4__Q03","i5101064":"5-1__5-1_수학_1단원_기본4__Q04","i5101065":"5-1__5-1_수학_1단원_기본4__Q05","i5101066":"5-1__5-1_수학_1단원_기본4__Q06","i5101067":"5-1__5-1_수학_1단원_기본4__Q07","i5101068":"5-1__5-1_수학_1단원_기본4__Q08","i5101069":"5-1__5-1_수학_1단원_기본4__Q09","i5101070":"5-1__5-1_수학_1단원_기본4__Q10","i5102001":"5-1__5-1_수학_2단원_기본1__Q01","i5102002":"5-1__5-1_수학_2단원_기본1__Q02","i5102003":"5-1__5-1_수학_2단원_기본1__Q03","i5102004":"5-1__5-1_수학_2단원_기본1__Q05","i5102005":"5-1__5-1_수학_2단원_기본1__Q06","i5102006":"5-1__5-1_수학_2단원_기본1__Q07","i5102007":"5-1__5-1_수학_2단원_기본1__Q08","i5102008":"5-1__5-1_수학_2단원_기본1__Q09","i5102009":"5-1__5-1_수학_2단원_기본1__Q10","i5102010":"5-1__5-1_수학_2단원_기본1__Q11","i5102011":"5-1__5-1_수학_2단원_기본1__Q12","i5102012":"5-1__5-1_수학_2단원_기본1__Q13","i5102013":"5-1__5-1_수학_2단원_기본1__Q14","i5102014":"5-1__5-1_수학_2단원_기본1__Q15","i5102015":"5-1__5-1_수학_2단원_기본1__Q16","i5102016":"5-1__5-1_수학_2단원_기본1__Q17","i5102017":"5-1__5-1_수학_2단원_기본1__Q18","i5102018":"5-1__5-1_수학_2단원_기본1__Q19","i5102019":"5-1__5-1_수학_2단원_기본1__Q20","i5102020":"5-1__5-1_수학_2단원_기본2__Q01","i5102021":"5-1__5-1_수학_2단원_기본2__Q02","i5102022":"5-1__5-1_수학_2단원_기본2__Q03","i5102023":"5-1__5-1_수학_2단원_기본2__Q04","i5102024":"5-1__5-1_수학_2단원_기본2__Q05","i5102025":"5-1__5-1_수학_2단원_기본2__Q06","i5102026":"5-1__5-1_수학_2단원_기본2__Q07","i5102027":"5-1__5-1_수학_2단원_기본2__Q08","i5102028":"5-1__5-1_수학_2단원_기본2__Q09","i5102029":"5-1__5-1_수학_2단원_기본2__Q10","i5102030":"5-1__5-1_수학_2단원_기본2__Q11","i5102031":"5-1__5-1_수학_2단원_기본2__Q12","i5102032":"5-1__5-1_수학_2단원_기본2__Q13","i5102033":"5-1__5-1_수학_2단원_기본2__Q14","i5102034":"5-1__5-1_수학_2단원_기본2__Q15","i5102035":"5-1__5-1_수학_2단원_기본2__Q16","i5102036":"5-1__5-1_수학_2단원_기본2__Q17","i5102037":"5-1__5-1_수학_2단원_기본2__Q18","i5102038":"5-1__5-1_수학_2단원_기본2__Q19","i5102039":"5-1__5-1_수학_2단원_기본2__Q20","i5102040":"5-1__5-1_수학_2단원_기본3__Q01","i5102041":"5-1__5-1_수학_2단원_기본3__Q02","i5102042":"5-1__5-1_수학_2단원_기본3__Q03","i5102043":"5-1__5-1_수학_2단원_기본3__Q04","i5102044":"5-1__5-1_수학_2단원_기본3__Q05","i5102045":"5-1__5-1_수학_2단원_기본3__Q06","i5102046":"5-1__5-1_수학_2단원_기본3__Q07","i5102047":"5-1__5-1_수학_2단원_기본3__Q08","i5102048":"5-1__5-1_수학_2단원_기본3__Q09","i5102049":"5-1__5-1_수학_2단원_기본3__Q10","i5102050":"5-1__5-1_수학_2단원_기본3__Q11","i5102051":"5-1__5-1_수학_2단원_기본3__Q12","i5102052":"5-1__5-1_수학_2단원_기본3__Q13","i5102053":"5-1__5-1_수학_2단원_기본3__Q14","i5102054":"5-1__5-1_수학_2단원_기본3__Q15","i5102055":"5-1__5-1_수학_2단원_기본3__Q16","i5102056":"5-1__5-1_수학_2단원_기본3__Q17","i5102057":"5-1__5-1_수학_2단원_기본3__Q18","i5102058":"5-1__5-1_수학_2단원_기본3__Q19","i5102059":"5-1__5-1_수학_2단원_기본3__Q20","i5102060":"5-1__5-1_수학_2단원_기본4__Q01","i5102061":"5-1__5-1_수학_2단원_기본4__Q02","i5102062":"5-1__5-1_수학_2단원_기본4__Q03","i5102063":"5-1__5-1_수학_2단원_기본4__Q04","i5102064":"5-1__5-1_수학_2단원_기본4__Q05","i5102065":"5-1__5-1_수학_2단원_기본4__Q06","i5102066":"5-1__5-1_수학_2단원_기본4__Q07","i5102067":"5-1__5-1_수학_2단원_기본4__Q08","i5102068":"5-1__5-1_수학_2단원_기본4__Q09","i5102069":"5-1__5-1_수학_2단원_기본4__Q10","i5103001":"5-1__5-1_수학_3단원_기본1__Q01","i5103002":"5-1__5-1_수학_3단원_기본1__Q02","i5103003":"5-1__5-1_수학_3단원_기본1__Q03","i5103004":"5-1__5-1_수학_3단원_기본1__Q04","i5103005":"5-1__5-1_수학_3단원_기본1__Q05","i5103006":"5-1__5-1_수학_3단원_기본1__Q07","i5103007":"5-1__5-1_수학_3단원_기본1__Q08","i5103008":"5-1__5-1_수학_3단원_기본1__Q09","i5103009":"5-1__5-1_수학_3단원_기본1__Q10","i5103010":"5-1__5-1_수학_3단원_기본1__Q11","i5103011":"5-1__5-1_수학_3단원_기본1__Q12","i5103012":"5-1__5-1_수학_3단원_기본1__Q14","i5103013":"5-1__5-1_수학_3단원_기본1__Q15","i5103014":"5-1__5-1_수학_3단원_기본1__Q16","i5103015":"5-1__5-1_수학_3단원_기본1__Q17","i5103016":"5-1__5-1_수학_3단원_기본1__Q18","i5103017":"5-1__5-1_수학_3단원_기본1__Q19","i5103018":"5-1__5-1_수학_3단원_기본1__Q20","i5103019":"5-1__5-1_수학_3단원_기본2__Q01","i5103020":"5-1__5-1_수학_3단원_기본2__Q02","i5103021":"5-1__5-1_수학_3단원_기본2__Q03","i5103022":"5-1__5-1_수학_3단원_기본2__Q04","i5103023":"5-1__5-1_수학_3단원_기본2__Q05","i5103024":"5-1__5-1_수학_3단원_기본2__Q06","i5103025":"5-1__5-1_수학_3단원_기본2__Q07","i5103026":"5-1__5-1_수학_3단원_기본2__Q08","i5103027":"5-1__5-1_수학_3단원_기본2__Q09","i5103028":"5-1__5-1_수학_3단원_기본2__Q10","i5103029":"5-1__5-1_수학_3단원_기본2__Q11","i5103030":"5-1__5-1_수학_3단원_기본2__Q13","i5103031":"5-1__5-1_수학_3단원_기본2__Q15","i5103032":"5-1__5-1_수학_3단원_기본2__Q16","i5103033":"5-1__5-1_수학_3단원_기본2__Q17","i5103034":"5-1__5-1_수학_3단원_기본2__Q18","i5103035":"5-1__5-1_수학_3단원_기본2__Q19","i5103036":"5-1__5-1_수학_3단원_기본2__Q20","i5103037":"5-1__5-1_수학_3단원_기본3__Q01","i5103038":"5-1__5-1_수학_3단원_기본3__Q02","i5103039":"5-1__5-1_수학_3단원_기본3__Q03","i5103040":"5-1__5-1_수학_3단원_기본3__Q04","i5103041":"5-1__5-1_수학_3단원_기본3__Q05","i5103042":"5-1__5-1_수학_3단원_기본3__Q07","i5103043":"5-1__5-1_수학_3단원_기본3__Q08","i5103044":"5-1__5-1_수학_3단원_기본3__Q09","i5103045":"5-1__5-1_수학_3단원_기본3__Q10","i5103046":"5-1__5-1_수학_3단원_기본3__Q11","i5103047":"5-1__5-1_수학_3단원_기본3__Q12","i5103048":"5-1__5-1_수학_3단원_기본3__Q13","i5103049":"5-1__5-1_수학_3단원_기본3__Q14","i5103050":"5-1__5-1_수학_3단원_기본3__Q15","i5103051":"5-1__5-1_수학_3단원_기본3__Q16","i5103052":"5-1__5-1_수학_3단원_기본3__Q17","i5103053":"5-1__5-1_수학_3단원_기본3__Q18","i5103054":"5-1__5-1_수학_3단원_기본3__Q19","i5103055":"5-1__5-1_수학_3단원_기본3__Q20","i5103056":"5-1__5-1_수학_3단원_기본4__Q01","i5103057":"5-1__5-1_수학_3단원_기본4__Q02","i5103058":"5-1__5-1_수학_3단원_기본4__Q03","i5103059":"5-1__5-1_수학_3단원_기본4__Q04","i5103060":"5-1__5-1_수학_3단원_기본4__Q05","i5103061":"5-1__5-1_수학_3단원_기본4__Q06","i5103062":"5-1__5-1_수학_3단원_기본4__Q07","i5103063":"5-1__5-1_수학_3단원_기본4__Q08","i5103064":"5-1__5-1_수학_3단원_기본4__Q09","i5103065":"5-1__5-1_수학_3단원_기본4__Q10","i5104001":"5-1__5-1_수학_4단원_기본1__Q03","i5104002":"5-1__5-1_수학_4단원_기본1__Q04","i5104003":"5-1__5-1_수학_4단원_기본1__Q05","i5104004":"5-1__5-1_수학_4단원_기본1__Q06","i5104005":"5-1__5-1_수학_4단원_기본1__Q07","i5104006":"5-1__5-1_수학_4단원_기본1__Q08","i5104007":"5-1__5-1_수학_4단원_기본1__Q09","i5104008":"5-1__5-1_수학_4단원_기본1__Q10","i5104009":"5-1__5-1_수학_4단원_기본1__Q11","i5104010":"5-1__5-1_수학_4단원_기본1__Q12","i5104011":"5-1__5-1_수학_4단원_기본1__Q13","i5104012":"5-1__5-1_수학_4단원_기본1__Q14","i5104013":"5-1__5-1_수학_4단원_기본1__Q15","i5104014":"5-1__5-1_수학_4단원_기본1__Q16","i5104015":"5-1__5-1_수학_4단원_기본1__Q17","i5104016":"5-1__5-1_수학_4단원_기본1__Q18","i5104017":"5-1__5-1_수학_4단원_기본1__Q19","i5104018":"5-1__5-1_수학_4단원_기본1__Q20","i5104019":"5-1__5-1_수학_4단원_기본2__Q01","i5104020":"5-1__5-1_수학_4단원_기본2__Q02","i5104021":"5-1__5-1_수학_4단원_기본2__Q03","i5104022":"5-1__5-1_수학_4단원_기본2__Q04","i5104023":"5-1__5-1_수학_4단원_기본2__Q05","i5104024":"5-1__5-1_수학_4단원_기본2__Q06","i5104025":"5-1__5-1_수학_4단원_기본2__Q07","i5104026":"5-1__5-1_수학_4단원_기본2__Q08","i5104027":"5-1__5-1_수학_4단원_기본2__Q09","i5104028":"5-1__5-1_수학_4단원_기본2__Q10","i5104029":"5-1__5-1_수학_4단원_기본2__Q11","i5104030":"5-1__5-1_수학_4단원_기본2__Q12","i5104031":"5-1__5-1_수학_4단원_기본2__Q13","i5104032":"5-1__5-1_수학_4단원_기본2__Q14","i5104033":"5-1__5-1_수학_4단원_기본2__Q15","i5104034":"5-1__5-1_수학_4단원_기본2__Q16","i5104035":"5-1__5-1_수학_4단원_기본2__Q17","i5104036":"5-1__5-1_수학_4단원_기본2__Q18","i5104037":"5-1__5-1_수학_4단원_기본2__Q19","i5104038":"5-1__5-1_수학_4단원_기본2__Q20","i5104039":"5-1__5-1_수학_4단원_기본3__Q01","i5104040":"5-1__5-1_수학_4단원_기본3__Q03","i5104041":"5-1__5-1_수학_4단원_기본3__Q04","i5104042":"5-1__5-1_수학_4단원_기본3__Q05","i5104043":"5-1__5-1_수학_4단원_기본3__Q06","i5104044":"5-1__5-1_수학_4단원_기본3__Q07","i5104045":"5-1__5-1_수학_4단원_기본3__Q08","i5104046":"5-1__5-1_수학_4단원_기본3__Q09","i5104047":"5-1__5-1_수학_4단원_기본3__Q10","i5104048":"5-1__5-1_수학_4단원_기본3__Q11","i5104049":"5-1__5-1_수학_4단원_기본3__Q12","i5104050":"5-1__5-1_수학_4단원_기본3__Q13","i5104051":"5-1__5-1_수학_4단원_기본3__Q14","i5104052":"5-1__5-1_수학_4단원_기본3__Q15","i5104053":"5-1__5-1_수학_4단원_기본3__Q16","i5104054":"5-1__5-1_수학_4단원_기본3__Q17","i5104055":"5-1__5-1_수학_4단원_기본3__Q18","i5104056":"5-1__5-1_수학_4단원_기본3__Q19","i5104057":"5-1__5-1_수학_4단원_기본3__Q20","i5104058":"5-1__5-1_수학_4단원_기본4__Q02","i5104059":"5-1__5-1_수학_4단원_기본4__Q03","i5104060":"5-1__5-1_수학_4단원_기본4__Q04","i5104061":"5-1__5-1_수학_4단원_기본4__Q05","i5104062":"5-1__5-1_수학_4단원_기본4__Q06","i5104063":"5-1__5-1_수학_4단원_기본4__Q07","i5104064":"5-1__5-1_수학_4단원_기본4__Q08","i5104065":"5-1__5-1_수학_4단원_기본4__Q09","i5104066":"5-1__5-1_수학_4단원_기본4__Q10","i5105001":"5-1__5-1_수학_5단원_기본1__Q01","i5105002":"5-1__5-1_수학_5단원_기본1__Q02","i5105003":"5-1__5-1_수학_5단원_기본1__Q03","i5105004":"5-1__5-1_수학_5단원_기본1__Q04","i5105005":"5-1__5-1_수학_5단원_기본1__Q05","i5105006":"5-1__5-1_수학_5단원_기본1__Q06","i5105007":"5-1__5-1_수학_5단원_기본1__Q07","i5105008":"5-1__5-1_수학_5단원_기본1__Q08","i5105009":"5-1__5-1_수학_5단원_기본1__Q09","i5105010":"5-1__5-1_수학_5단원_기본1__Q10","i5105011":"5-1__5-1_수학_5단원_기본1__Q11","i5105012":"5-1__5-1_수학_5단원_기본1__Q12","i5105013":"5-1__5-1_수학_5단원_기본1__Q13","i5105014":"5-1__5-1_수학_5단원_기본1__Q14","i5105015":"5-1__5-1_수학_5단원_기본1__Q15","i5105016":"5-1__5-1_수학_5단원_기본1__Q16","i5105017":"5-1__5-1_수학_5단원_기본1__Q17","i5105018":"5-1__5-1_수학_5단원_기본1__Q18","i5105019":"5-1__5-1_수학_5단원_기본1__Q19","i5105020":"5-1__5-1_수학_5단원_기본1__Q20","i5105021":"5-1__5-1_수학_5단원_기본2__Q01","i5105022":"5-1__5-1_수학_5단원_기본2__Q02","i5105023":"5-1__5-1_수학_5단원_기본2__Q03","i5105024":"5-1__5-1_수학_5단원_기본2__Q05","i5105025":"5-1__5-1_수학_5단원_기본2__Q06","i5105026":"5-1__5-1_수학_5단원_기본2__Q07","i5105027":"5-1__5-1_수학_5단원_기본2__Q08","i5105028":"5-1__5-1_수학_5단원_기본2__Q09","i5105029":"5-1__5-1_수학_5단원_기본2__Q10","i5105030":"5-1__5-1_수학_5단원_기본2__Q11","i5105031":"5-1__5-1_수학_5단원_기본2__Q12","i5105032":"5-1__5-1_수학_5단원_기본2__Q13","i5105033":"5-1__5-1_수학_5단원_기본2__Q14","i5105034":"5-1__5-1_수학_5단원_기본2__Q15","i5105035":"5-1__5-1_수학_5단원_기본2__Q16","i5105036":"5-1__5-1_수학_5단원_기본2__Q17","i5105037":"5-1__5-1_수학_5단원_기본2__Q18","i5105038":"5-1__5-1_수학_5단원_기본2__Q19","i5105039":"5-1__5-1_수학_5단원_기본2__Q20","i5105040":"5-1__5-1_수학_5단원_기본3__Q01","i5105041":"5-1__5-1_수학_5단원_기본3__Q02","i5105042":"5-1__5-1_수학_5단원_기본3__Q03","i5105043":"5-1__5-1_수학_5단원_기본3__Q04","i5105044":"5-1__5-1_수학_5단원_기본3__Q05","i5105045":"5-1__5-1_수학_5단원_기본3__Q06","i5105046":"5-1__5-1_수학_5단원_기본3__Q07","i5105047":"5-1__5-1_수학_5단원_기본3__Q08","i5105048":"5-1__5-1_수학_5단원_기본3__Q09","i5105049":"5-1__5-1_수학_5단원_기본3__Q10","i5105050":"5-1__5-1_수학_5단원_기본3__Q11","i5105051":"5-1__5-1_수학_5단원_기본3__Q12","i5105052":"5-1__5-1_수학_5단원_기본3__Q13","i5105053":"5-1__5-1_수학_5단원_기본3__Q14","i5105054":"5-1__5-1_수학_5단원_기본3__Q15","i5105055":"5-1__5-1_수학_5단원_기본3__Q16","i5105056":"5-1__5-1_수학_5단원_기본3__Q17","i5105057":"5-1__5-1_수학_5단원_기본3__Q18","i5105058":"5-1__5-1_수학_5단원_기본3__Q19","i5105059":"5-1__5-1_수학_5단원_기본3__Q20","i5105060":"5-1__5-1_수학_5단원_기본4__Q01","i5105061":"5-1__5-1_수학_5단원_기본4__Q02","i5105062":"5-1__5-1_수학_5단원_기본4__Q03","i5105063":"5-1__5-1_수학_5단원_기본4__Q04","i5105064":"5-1__5-1_수학_5단원_기본4__Q05","i5105065":"5-1__5-1_수학_5단원_기본4__Q06","i5105066":"5-1__5-1_수학_5단원_기본4__Q07","i5105067":"5-1__5-1_수학_5단원_기본4__Q08","i5105068":"5-1__5-1_수학_5단원_기본4__Q09","i5105069":"5-1__5-1_수학_5단원_기본4__Q10","i5106001":"5-1__5-1_수학_6단원_기본1__Q01","i5106002":"5-1__5-1_수학_6단원_기본1__Q02","i5106003":"5-1__5-1_수학_6단원_기본1__Q03","i5106004":"5-1__5-1_수학_6단원_기본1__Q04","i5106005":"5-1__5-1_수학_6단원_기본1__Q05","i5106006":"5-1__5-1_수학_6단원_기본1__Q06","i5106007":"5-1__5-1_수학_6단원_기본1__Q07","i5106008":"5-1__5-1_수학_6단원_기본1__Q08","i5106009":"5-1__5-1_수학_6단원_기본1__Q09","i5106010":"5-1__5-1_수학_6단원_기본1__Q10","i5106011":"5-1__5-1_수학_6단원_기본1__Q11","i5106012":"5-1__5-1_수학_6단원_기본1__Q12","i5106013":"5-1__5-1_수학_6단원_기본1__Q13","i5106014":"5-1__5-1_수학_6단원_기본1__Q14","i5106015":"5-1__5-1_수학_6단원_기본1__Q15","i5106016":"5-1__5-1_수학_6단원_기본1__Q16","i5106017":"5-1__5-1_수학_6단원_기본1__Q17","i5106018":"5-1__5-1_수학_6단원_기본1__Q18","i5106019":"5-1__5-1_수학_6단원_기본1__Q19","i5106020":"5-1__5-1_수학_6단원_기본2__Q01","i5106021":"5-1__5-1_수학_6단원_기본2__Q02","i5106022":"5-1__5-1_수학_6단원_기본2__Q03","i5106023":"5-1__5-1_수학_6단원_기본2__Q04","i5106024":"5-1__5-1_수학_6단원_기본2__Q05","i5106025":"5-1__5-1_수학_6단원_기본2__Q06","i5106026":"5-1__5-1_수학_6단원_기본2__Q07","i5106027":"5-1__5-1_수학_6단원_기본2__Q08","i5106028":"5-1__5-1_수학_6단원_기본2__Q09","i5106029":"5-1__5-1_수학_6단원_기본2__Q10","i5106030":"5-1__5-1_수학_6단원_기본2__Q11","i5106031":"5-1__5-1_수학_6단원_기본2__Q12","i5106032":"5-1__5-1_수학_6단원_기본2__Q13","i5106033":"5-1__5-1_수학_6단원_기본2__Q14","i5106034":"5-1__5-1_수학_6단원_기본2__Q15","i5106035":"5-1__5-1_수학_6단원_기본2__Q16","i5106036":"5-1__5-1_수학_6단원_기본2__Q17","i5106037":"5-1__5-1_수학_6단원_기본2__Q18","i5106038":"5-1__5-1_수학_6단원_기본2__Q19","i5106039":"5-1__5-1_수학_6단원_기본2__Q20","i5106040":"5-1__5-1_수학_6단원_기본3__Q01","i5106041":"5-1__5-1_수학_6단원_기본3__Q02","i5106042":"5-1__5-1_수학_6단원_기본3__Q03","i5106043":"5-1__5-1_수학_6단원_기본3__Q04","i5106044":"5-1__5-1_수학_6단원_기본3__Q05","i5106045":"5-1__5-1_수학_6단원_기본3__Q06","i5106046":"5-1__5-1_수학_6단원_기본3__Q07","i5106047":"5-1__5-1_수학_6단원_기본3__Q08","i5106048":"5-1__5-1_수학_6단원_기본3__Q09","i5106049":"5-1__5-1_수학_6단원_기본3__Q10","i5106050":"5-1__5-1_수학_6단원_기본3__Q11","i5106051":"5-1__5-1_수학_6단원_기본3__Q12","i5106052":"5-1__5-1_수학_6단원_기본3__Q13","i5106053":"5-1__5-1_수학_6단원_기본3__Q14","i5106054":"5-1__5-1_수학_6단원_기본3__Q15","i5106055":"5-1__5-1_수학_6단원_기본3__Q16","i5106056":"5-1__5-1_수학_6단원_기본3__Q17","i5106057":"5-1__5-1_수학_6단원_기본3__Q18","i5106058":"5-1__5-1_수학_6단원_기본3__Q19","i5106059":"5-1__5-1_수학_6단원_기본4__Q01","i5106060":"5-1__5-1_수학_6단원_기본4__Q02","i5106061":"5-1__5-1_수학_6단원_기본4__Q03","i5106062":"5-1__5-1_수학_6단원_기본4__Q04","i5106063":"5-1__5-1_수학_6단원_기본4__Q05","i5106064":"5-1__5-1_수학_6단원_기본4__Q06","i5106065":"5-1__5-1_수학_6단원_기본4__Q07","i5106066":"5-1__5-1_수학_6단원_기본4__Q08","i5106067":"5-1__5-1_수학_6단원_기본4__Q09","i5106068":"5-1__5-1_수학_6단원_기본4__Q10"});}
