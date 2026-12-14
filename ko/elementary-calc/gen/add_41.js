// ---- add_41
if(!CALLS['add_41']){CALLS['add_41']=1;
const gen=(function(){var window=Object.create(self),document=undefined;
return (function(globalThis,self){
var window = globalThis, self = globalThis;

/*!
 * 초등학교 4학년 1학기(4-1) QR 자동채점 동적 문제 생성기 통합 번들
 * - 대상: 1~6단원 QR 유효 문항 전체 393문항 (1~9 난이도)
 * - Picture_Tool 2단계 템플릿(IMG_001~IMG_247) 내장 (Node.js / 브라우저 겸용)
 */
(function (root) {
  'use strict';
  var __LOCAL_MODS = {};
  function __exec(name, fn) {
    var module = { exports: {} };
    var exports = module.exports;
    var req = function (p) {
      if (p.indexOf('gen_utils') !== -1) return __LOCAL_MODS['gen_utils.js'];
      if (p.indexOf('pt_runtime') !== -1) return __LOCAL_MODS['pt_runtime_4_1.js'];
      return {};
    };
    fn(module, exports, req, root);
    __LOCAL_MODS[name] = module.exports;
    return module.exports;
  }

  __exec("pt_runtime_4_1.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var PT_B1 = (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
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

  // Polar helper: standard math angle (0 = right, 90 = up, 180 = left, 270 = down)
  function polar(cx, cy, r, angleDeg) {
    const rad = deg2rad(angleDeg);
    return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)];
  }

  function svgWrap(w, h, body, extraStyle) {
    const bg = extraStyle && extraStyle.bg ? `<rect x="0" y="0" width="${fmt(w)}" height="${fmt(h)}" fill="${extraStyle.bg}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(w)} ${fmt(h)}" width="${fmt(w)}" height="${fmt(h)}" style="font-family:${FONT_FAMILY};">${bg}${body}</svg>`;
  }

  // WeasyPrint-compatible 2-layer halo text (NEVER uses paint-order="stroke")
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
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 2;
    const cap = o.lineCap || 'round';
    const dash = o.dash ? ` stroke-dasharray="${o.dash}"` : '';
    return `<line x1="${fmt(x1)}" y1="${fmt(y1)}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linecap="${cap}"${dash}/>`;
  }

  function circle(cx, cy, r, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : 'none';
    const stroke = o.stroke || 'none';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 1.5;
    return `<circle cx="${fmt(cx)}" cy="${fmt(cy)}" r="${fmt(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}"/>`;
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
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 2;
    const join = o.lineJoin || 'round';
    const pstr = pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' ');
    return `<polygon points="${pstr}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linejoin="${join}"/>`;
  }

  function polyline(pts, opts) {
    const o = opts || {};
    const fill = o.fill !== undefined ? o.fill : 'none';
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 2;
    const pstr = pts.map((p) => `${fmt(p[0])},${fmt(p[1])}`).join(' ');
    return `<polyline points="${pstr}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }

  // Angle arc from startDeg to endDeg (CCW in math coords, i.e., sweep=0 in SVG)
  function angleArc(cx, cy, r, startDeg, endDeg, opts) {
    const o = opts || {};
    let sweep = ((endDeg - startDeg) % 360 + 360) % 360;
    if (sweep === 0) return '';
    const p1 = polar(cx, cy, r, startDeg);
    const p2 = polar(cx, cy, r, startDeg + sweep);
    const largeArc = sweep > 180 ? 1 : 0;
    const stroke = o.stroke || '#d91b8a';
    const sw = o.strokeWidth !== undefined ? o.strokeWidth : 2;
    const fill = o.fill || 'none';
    let d;
    if (fill !== 'none') {
      d = `M ${fmt(cx)} ${fmt(cy)} L ${fmt(p1[0])} ${fmt(p1[1])} A ${fmt(r)} ${fmt(r)} 0 ${largeArc} 0 ${fmt(p2[0])} ${fmt(p2[1])} Z`;
    } else {
      d = `M ${fmt(p1[0])} ${fmt(p1[1])} A ${fmt(r)} ${fmt(r)} 0 ${largeArc} 0 ${fmt(p2[0])} ${fmt(p2[1])}`;
    }
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linecap="round"/>`;
  }

  // Right angle mark between two ray directions (deg1, deg2)
  function rightAngleMark(cx, cy, deg1, deg2, size, opts) {
    const o = opts || {};
    const s = size || 12;
    const u1 = polar(0, 0, s, deg1);
    const u2 = polar(0, 0, s, deg2);
    const p1 = [cx + u1[0], cy + u1[1]];
    const p2 = [cx + u1[0] + u2[0], cy + u1[1] + u2[1]];
    const p3 = [cx + u2[0], cy + u2[1]];
    return polyline([p1, p2, p3], {
      stroke: o.stroke || '#111827',
      strokeWidth: o.strokeWidth || 1.5,
      fill: 'none'
    });
  }

  // Arrowhead at tip (tx, ty) pointing in direction angleDeg (math coords)
  function arrowHead(tx, ty, angleDeg, size, fill) {
    const s = size || 8;
    const p1 = polar(tx, ty, s, angleDeg + 150);
    const p2 = polar(tx, ty, s, angleDeg - 150);
    return polygon([[tx, ty], p1, p2], { fill: fill || '#111827', stroke: 'none', strokeWidth: 0 });
  }

  // Curved arrow from (x1,y1) to (x2,y2) via control (qx,qy)
  function curvedArrow(x1, y1, qx, qy, x2, y2, opts) {
    const o = opts || {};
    const stroke = o.stroke || '#111827';
    const sw = o.strokeWidth || 1.6;
    const path = `<path d="M ${fmt(x1)} ${fmt(y1)} Q ${fmt(qx)} ${fmt(qy)} ${fmt(x2)} ${fmt(y2)}" fill="none" stroke="${stroke}" stroke-width="${fmt(sw)}" stroke-linecap="round"/>`;
    const ang = (Math.atan2(-(y2 - qy), x2 - qx) * 180) / Math.PI;
    return path + arrowHead(x2, y2, ang, o.headSize || 7, stroke);
  }

  // Full semi-circular protractor centered at (cx, cy) with outer radius R
  function protractor(cx, cy, R, opts) {
    const o = opts || {};
    const tint = o.tint || '#eef6fc';
    const lineCol = o.lineColor || '#5b9bd5';
    const textCol = o.textColor || '#1e3a5f';
    let out = '';
    if (o.labelsOnly) {
      const rOuterLabel = R * 0.83;
      const rInnerLabel = R * 0.63;
      for (let deg = 0; deg <= 180; deg += 10) {
        const rot = 90 - deg;
        const po = polar(cx, cy, rOuterLabel, deg);
        const pi = polar(cx, cy, rInnerLabel, deg);
        if (deg === 90) out += haloText(po[0], po[1] + 2, '90', { size: 8.5, fill: textCol, haloWidth: 2.2, weight: '700' });
        else {
          out += haloText(po[0], po[1], String(180 - deg), { size: 7.5, fill: textCol, haloWidth: 2.2, weight: '600', rotate: rot });
          out += haloText(pi[0], pi[1], String(deg), { size: 7, fill: '#475569', haloWidth: 2.2, weight: '500', rotate: rot });
        }
      }
      return out;
    }

    // Outer semicircle fill
    out += `<path d="M ${fmt(cx - R)} ${fmt(cy)} A ${fmt(R)} ${fmt(R)} 0 0 1 ${fmt(cx + R)} ${fmt(cy)} L ${fmt(cx + R)} ${fmt(cy + 14)} L ${fmt(cx - R)} ${fmt(cy + 14)} Z" fill="${tint}" fill-opacity="0.65" stroke="${lineCol}" stroke-width="1.3"/>`;

    // Inner cutout semicircle
    const rCut = R * 0.42;
    out += `<path d="M ${fmt(cx - rCut)} ${fmt(cy)} A ${fmt(rCut)} ${fmt(rCut)} 0 0 1 ${fmt(cx + rCut)} ${fmt(cy)} Z" fill="#ffffff" stroke="${lineCol}" stroke-width="1"/>`;

    // Concentric guide arcs
    const rInnerTick = R * 0.72;
    const rOuterTick = R * 0.92;
    out += `<path d="M ${fmt(cx - rInnerTick)} ${fmt(cy)} A ${fmt(rInnerTick)} ${fmt(rInnerTick)} 0 0 1 ${fmt(cx + rInnerTick)} ${fmt(cy)}" fill="none" stroke="${lineCol}" stroke-width="0.7" stroke-opacity="0.6"/>`;

    // Baseline
    out += line(cx - R, cy, cx + R, cy, { stroke: lineCol, strokeWidth: 1.2 });
    // Center tick
    out += line(cx, cy - 6, cx, cy + 6, { stroke: lineCol, strokeWidth: 1.2 });
    out += circle(cx, cy, 2.5, { fill: lineCol, stroke: 'none' });

    // Ticks every 1 deg, medium at 5, major radial at 10
    for (let deg = 0; deg <= 180; deg += 1) {
      let rStart, sw, op;
      if (deg % 10 === 0) {
        rStart = rCut;
        sw = 0.75;
        op = 0.55;
      } else if (deg % 5 === 0) {
        rStart = R * 0.90;
        sw = 0.8;
        op = 0.8;
      } else {
        rStart = R * 0.94;
        sw = 0.5;
        op = 0.65;
      }
      const p1 = polar(cx, cy, rStart, deg);
      const p2 = polar(cx, cy, R, deg);
      out += `<line x1="${fmt(p1[0])}" y1="${fmt(p1[1])}" x2="${fmt(p2[0])}" y2="${fmt(p2[1])}" stroke="${lineCol}" stroke-width="${sw}" stroke-opacity="${op}"/>`;
    }

    // Labels every 10 deg: Outer scale = 180 - deg (0 on left -> 180 on right), Inner scale = deg (0 on right -> 180 on left)
    const rOuterLabel = R * 0.83;
    const rInnerLabel = R * 0.63;
    for (let deg = 0; deg <= 180; deg += 10) {
      const outerVal = 180 - deg;
      const innerVal = deg;
      const rot = 90 - deg;
      const po = polar(cx, cy, rOuterLabel, deg);
      const pi = polar(cx, cy, rInnerLabel, deg);
      if (deg === 90) {
        out += haloText(po[0], po[1] + 2, '90', { size: 8.5, fill: textCol, haloWidth: 2.2, weight: '700' });
      } else {
        out += haloText(po[0], po[1], String(outerVal), { size: 7.5, fill: textCol, haloWidth: 2.2, weight: '600', rotate: rot });
        out += haloText(pi[0], pi[1], String(innerVal), { size: 7, fill: '#475569', haloWidth: 2.2, weight: '500', rotate: rot });
      }
    }
    return out;
  }

  // Neutral geometric money bill (Strategy B copyright-safe)
  function moneyBill(x, y, w, h, amount, opts) {
    const o = opts || {};
    const palette = {
      10000: { bg: '#dcfce7', border: '#15803d', accent: '#bbf7d0', text: '#14532d' },
      5000:  { bg: '#ffedd5', border: '#c2410c', accent: '#fed7aa', text: '#7c2d12' },
      1000:  { bg: '#dbeafe', border: '#1d4ed8', accent: '#bfdbfe', text: '#1e3a8a' }
    };
    const p = palette[amount] || palette[1000];
    let out = '';
    out += rect(x, y, w, h, { fill: p.bg, stroke: p.border, strokeWidth: 1.5, rx: 4 });
    out += rect(x + 3, y + 3, w - 6, h - 6, { fill: 'none', stroke: p.border, strokeWidth: 0.7, rx: 2, dash: '3,2' });
    out += circle(x + w / 2, y + h / 2, Math.min(w, h) * 0.34, { fill: p.accent, stroke: 'none' });
    const label = amount.toLocaleString('en-US') + '원';
    out += haloText(x + w / 2, y + h / 2, label, {
      size: o.fontSize || Math.max(9, Math.min(13, h * 0.34)),
      fill: p.text,
      haloWidth: 2,
      haloColor: p.bg,
      weight: '700'
    });
    return out;
  }

  // Neutral geometric money coin (Strategy B copyright-safe)
  function moneyCoin(cx, cy, r, amount) {
    const palette = {
      500: { bg: '#e2e8f0', border: '#475569', text: '#0f172a' },
      100: { bg: '#f1f5f9', border: '#64748b', text: '#1e293b' },
      50:  { bg: '#fef3c7', border: '#b45309', text: '#78350f' },
      10:  { bg: '#fde68a', border: '#b45309', text: '#78350f' }
    };
    const p = palette[amount] || palette[100];
    let out = '';
    out += circle(cx, cy, r, { fill: p.bg, stroke: p.border, strokeWidth: 1.5 });
    out += circle(cx, cy, r - 2.5, { fill: 'none', stroke: p.border, strokeWidth: 0.6 });
    out += haloText(cx, cy, String(amount), {
      size: Math.max(8, r * 0.72),
      fill: p.text,
      haloWidth: 0,
      weight: '700'
    });
    return out;
  }

  // Isometric 10x10x10 thousand-block cube
  function cubeBlock(x, y, s, gridN, opts) {
    const o = opts || {};
    const dx = s * 0.38;
    const dy = -s * 0.32;
    const cFront = o.front || '#7dd3fc';
    const cTop = o.top || '#bae6fd';
    const cRight = o.right || '#38bdf8';
    const stroke = o.stroke || '#0369a1';
    const n = gridN || 5;
    let out = '';
    // Front face
    out += polygon([[x, y], [x + s, y], [x + s, y + s], [x, y + s]], { fill: cFront, stroke: stroke, strokeWidth: 1 });
    // Top face
    out += polygon([[x, y], [x + dx, y + dy], [x + s + dx, y + dy], [x + s, y]], { fill: cTop, stroke: stroke, strokeWidth: 1 });
    // Right face
    out += polygon([[x + s, y], [x + s + dx, y + dy], [x + s + dx, y + s + dy], [x + s, y + s]], { fill: cRight, stroke: stroke, strokeWidth: 1 });

    // Grid lines
    for (let i = 1; i < n; i++) {
      const t = i / n;
      // Front
      out += line(x + s * t, y, x + s * t, y + s, { stroke: stroke, strokeWidth: 0.45 });
      out += line(x, y + s * t, x + s, y + s * t, { stroke: stroke, strokeWidth: 0.45 });
      // Top
      out += line(x + s * t, y, x + s * t + dx, y + dy, { stroke: stroke, strokeWidth: 0.45 });
      out += line(x + dx * t, y + dy * t, x + s + dx * t, y + dy * t, { stroke: stroke, strokeWidth: 0.45 });
      // Right
      out += line(x + s + dx * t, y + dy * t, x + s + dx * t, y + s + dy * t, { stroke: stroke, strokeWidth: 0.45 });
      out += line(x + s, y + s * t, x + s + dx, y + s * t + dy, { stroke: stroke, strokeWidth: 0.45 });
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
    rect,
    polygon,
    polyline,
    angleArc,
    rightAngleMark,
    arrowHead,
    curvedArrow,
    protractor,
    moneyBill,
    moneyCoin,
    cubeBlock
  };

  global.PT = PT;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PT;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })();
  var PT_B2 = (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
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
      const o = Object.assign({ stroke: '#111111', 'stroke-width': 1.5, 'stroke-dasharray': '4,3', 'stroke-linecap': 'round' }, opts);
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

    // WeasyPrint-safe dual-layer halo text (NEVER uses paint-order="stroke")
    haloText(x, y, str, opts) {
      const o = Object.assign({
        fill: '#111111',
        haloColor: '#ffffff',
        haloWidth: 4.0,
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

    // Transform 2D points around (cx, cy): first flip, then rotate CW by rotDeg
    transformPts(pts, cx, cy, rotDeg, flipX, flipY) {
      const rad = ((rotDeg || 0) * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const sx = flipX ? -1 : 1;
      const sy = flipY ? -1 : 1;
      return pts.map(([px, py]) => {
        const dx = (px - cx) * sx;
        const dy = (py - cy) * sy;
        return [cx + dx * cos - dy * sin, cy + dx * sin + dy * cos];
      });
    },

    // Light-blue dotted coordinate grid (Grade 4 Unit 4 standard)
    dottedGrid(x, y, cols, rows, cell, opts) {
      const o = Object.assign({
        stroke: '#3ba4e8',
        'stroke-width': 1.05,
        'stroke-dasharray': '3,2.5',
      }, opts);
      let s = '';
      const w = cols * cell;
      const h = rows * cell;
      for (let c = 0; c <= cols; c++) {
        s += PT.line(x + c * cell, y, x + c * cell, y + h, o);
      }
      for (let r = 0; r <= rows; r++) {
        s += PT.line(x, y + r * cell, x + w, y + r * cell, o);
      }
      return s;
    },

    // Dotted grid + polygon in grid coordinates (cols x rows)
    gridPoly(x, y, cols, rows, cell, gridPts, opts) {
      const o = Object.assign({
        fill: 'none',
        stroke: '#111111',
        'stroke-width': 2.2,
        rot: 0,
        flipX: false,
        flipY: false,
      }, opts);
      let s = PT.dottedGrid(x, y, cols, rows, cell, o.gridOpts);
      if (gridPts && gridPts.length >= 3) {
        const raw = gridPts.map(([c, r]) => [x + c * cell, y + r * cell]);
        const cx = x + (cols * cell) / 2;
        const cy = y + (rows * cell) / 2;
        const pts = (o.rot || o.flipX || o.flipY) ? PT.transformPts(raw, cx, cy, o.rot, o.flipX, o.flipY) : raw;
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      }
      return s;
    },

    // Yellow rotation direction wheel (Grade 4 Unit 4 standard)
    // dir: 'cw' or 'ccw', angle: 90 | 180 | 270
    rotWheel(cx, cy, r, angle, dir, opts) {
      const o = Object.assign({
        fill: '#ffd65a',
        crossColor: '#3ba4e8',
        armColor: '#111111',
        arrowColor: '#f0187c',
        armWidth: 2.2,
        arrowWidth: 3.0,
      }, opts);
      const isCW = dir !== 'ccw';
      const deg = Number(angle) || 90;
      let s = '';
      // Base yellow circle
      s += PT.circle(cx, cy, r, { fill: o.fill, stroke: 'none' });
      // Dotted crosshairs
      s += PT.dashedLine(cx - r, cy, cx + r, cy, { stroke: o.crossColor, 'stroke-width': 1.2, 'stroke-dasharray': '2.5,2.5' });
      s += PT.dashedLine(cx, cy - r, cx, cy + r, { stroke: o.crossColor, 'stroke-width': 1.2, 'stroke-dasharray': '2.5,2.5' });
      // Start arm: 12 o'clock (-90 deg)
      const startDeg = -90;
      const endDeg = isCW ? startDeg + deg : startDeg - deg;
      const startRad = (startDeg * Math.PI) / 180;
      const endRad = (endDeg * Math.PI) / 180;
      // Draw arms from center to edge
      s += PT.line(cx, cy, cx + r * Math.cos(startRad), cy + r * Math.sin(startRad), { stroke: o.armColor, 'stroke-width': o.armWidth });
      s += PT.line(cx, cy, cx + r * Math.cos(endRad), cy + r * Math.sin(endRad), { stroke: o.armColor, 'stroke-width': o.armWidth });
      // Curved arrow along outer rim (leave small angular margin for arrowhead)
      const headMarginDeg = 12;
      const arcEndDeg = isCW ? endDeg - headMarginDeg : endDeg + headMarginDeg;
      const arcEndRad = (arcEndDeg * Math.PI) / 180;
      const ar = r + 0.5;
      const x1 = cx + ar * Math.cos(startRad);
      const y1 = cy + ar * Math.sin(startRad);
      const x2 = cx + ar * Math.cos(arcEndRad);
      const y2 = cy + ar * Math.sin(arcEndRad);
      const largeArc = deg > 180 ? 1 : 0;
      const sweep = isCW ? 1 : 0;
      s += PT.path(`M ${n(x1)} ${n(y1)} A ${n(ar)} ${n(ar)} 0 ${largeArc} ${sweep} ${n(x2)} ${n(y2)}`, {
        stroke: o.arrowColor,
        'stroke-width': o.arrowWidth,
        fill: 'none',
      });
      // Arrowhead at endRad pointing tangent to sweep
      const tipX = cx + ar * Math.cos(endRad);
      const tipY = cy + ar * Math.sin(endRad);
      const tang = endRad + (isCW ? Math.PI / 2 : -Math.PI / 2);
      const hl = Math.max(7, r * 0.24);
      const ha = (28 * Math.PI) / 180;
      const p1x = tipX - hl * Math.cos(tang - ha);
      const p1y = tipY - hl * Math.sin(tang - ha);
      const p2x = tipX - hl * Math.cos(tang + ha);
      const p2y = tipY - hl * Math.sin(tang + ha);
      s += `<polygon points="${n(tipX)},${n(tipY)} ${n(p1x)},${n(p1y)} ${n(p2x)},${n(p2y)}" fill="${esc(o.arrowColor)}"/>`;
      return s;
    },

    // Flip axis with curved pink arrow (vertical or horizontal)
    flipAxis(cx, cy, len, orientation, opts) {
      const o = Object.assign({
        axisColor: '#222222',
        arrowColor: '#f0187c',
      }, opts);
      let s = '';
      if (orientation === 'horizontal') {
        s += PT.dashedLine(cx - len / 2, cy, cx + len / 2, cy, { stroke: o.axisColor, 'stroke-width': 1.5, 'stroke-dasharray': '5,4' });
        const d = `M ${n(cx - 8)} ${n(cy - 10)} C ${n(cx - 16)} ${n(cy)}, ${n(cx - 16)} ${n(cy + 12)}, ${n(cx)} ${n(cy + 12)} C ${n(cx + 12)} ${n(cy + 12)}, ${n(cx + 14)} ${n(cy + 2)}, ${n(cx + 9)} ${n(cy - 6)}`;
        s += PT.path(d, { stroke: o.arrowColor, 'stroke-width': 2.0 });
        s += `<polygon points="${n(cx + 7)},${n(cy - 10)} ${n(cx + 14)},${n(cy - 4)} ${n(cx + 5)},${n(cy - 2)}" fill="${esc(o.arrowColor)}"/>`;
      } else {
        s += PT.dashedLine(cx, cy - len / 2, cx, cy + len / 2, { stroke: o.axisColor, 'stroke-width': 1.5, 'stroke-dasharray': '5,4' });
        const d = `M ${n(cx - 11)} ${n(cy - 5)} C ${n(cx - 14)} ${n(cy + 6)}, ${n(cx - 4)} ${n(cy + 11)}, ${n(cx + 6)} ${n(cy + 9)} C ${n(cx + 15)} ${n(cy + 7)}, ${n(cx + 15)} ${n(cy - 6)}, ${n(cx + 6)} ${n(cy - 8)}`;
        s += PT.path(d, { stroke: o.arrowColor, 'stroke-width': 2.0 });
        s += `<polygon points="${n(cx + 3)},${n(cy - 9)} ${n(cx + 10)},${n(cy - 13)} ${n(cx + 10)},${n(cy - 4)}" fill="${esc(o.arrowColor)}"/>`;
      }
      return s;
    },

    // 7-segment display digit (0-9)
    sevenSegDigit(x, y, w, h, digit, opts) {
      const o = Object.assign({
        fill: '#111111',
        stroke: 'none',
        'stroke-width': 0,
        thick: Math.min(w, h) * 0.16,
        gap: Math.min(w, h) * 0.03,
        rot: 0,
        flipX: false,
        flipY: false,
      }, opts);
      // Segments: a(top), b(tr), c(br), d(bot), e(bl), f(tl), g(mid)
      const MAP = {
        '0': 'abcdef',
        '1': 'bc',
        '2': 'abged',
        '3': 'abgcd',
        '4': 'fgbc',
        '5': 'afgcd',
        '6': 'afgecd',
        '7': 'abc',
        '8': 'abcdefg',
        '9': 'abfgcd',
      };
      const segs = MAP[String(digit)] || '';
      const t = o.thick;
      const g = o.gap;
      const ht = t / 2;
      const midY = y + h / 2;

      function hSeg(sx, sy, sw) {
        return [
          [sx + g, sy],
          [sx + g + ht, sy - ht],
          [sx + sw - g - ht, sy - ht],
          [sx + sw - g, sy],
          [sx + sw - g - ht, sy + ht],
          [sx + g + ht, sy + ht],
        ];
      }
      function vSeg(sx, sy, sh) {
        return [
          [sx, sy + g],
          [sx + ht, sy + g + ht],
          [sx + ht, sy + sh - g - ht],
          [sx, sy + sh - g],
          [sx - ht, sy + sh - g - ht],
          [sx - ht, sy + g + ht],
        ];
      }

      const defs = {
        a: hSeg(x + ht, y + ht, w - t),
        g: hSeg(x + ht, midY, w - t),
        d: hSeg(x + ht, y + h - ht, w - t),
        f: vSeg(x + ht, y + ht, h / 2 - ht),
        b: vSeg(x + w - ht, y + ht, h / 2 - ht),
        e: vSeg(x + ht, midY, h / 2 - ht),
        c: vSeg(x + w - ht, midY, h / 2 - ht),
      };

      const cx = x + w / 2;
      const cy = y + h / 2;
      let s = '';
      for (const ch of segs) {
        let pts = defs[ch];
        if (o.rot || o.flipX || o.flipY) {
          pts = PT.transformPts(pts, cx, cy, o.rot, o.flipX, o.flipY);
        }
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      }
      return s;
    },

    // Blocky rectangular digital digit (e.g. IMG_206 orange-yellow outlined digits)
    blockDigit(x, y, w, h, digit, opts) {
      const o = Object.assign({
        fill: '#ffd26e',
        stroke: '#111111',
        'stroke-width': 1.5,
      }, opts);
      const t = w * 0.28;
      const mh = h * 0.16;
      const d = String(digit);
      let pts = [];
      if (d === '1') {
        const bx = x + (w - t) / 2;
        return PT.rect(bx, y, t, h, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (d === '5') {
        pts = [
          [x, y], [x + w, y], [x + w, y + mh], [x + t, y + mh],
          [x + t, y + (h - mh) / 2], [x + w, y + (h - mh) / 2],
          [x + w, y + h], [x, y + h], [x, y + h - mh], [x + w - t, y + h - mh],
          [x + w - t, y + (h + mh) / 2], [x, y + (h + mh) / 2],
        ];
        return PT.polygon(pts, o);
      } else if (d === '2') {
        pts = [
          [x, y], [x + w, y], [x + w, y + (h + mh) / 2], [x + t, y + (h + mh) / 2],
          [x + t, y + h - mh], [x + w, y + h - mh], [x + w, y + h], [x, y + h],
          [x, y + (h - mh) / 2], [x + w - t, y + (h - mh) / 2], [x + w - t, y + mh], [x, y + mh],
        ];
        return PT.polygon(pts, o);
      } else if (d === '6' || d === '9') {
        // Outer polygon with inner hole (draw outer fill + inner white rect)
        const outer = [
          [x, y], [x + w, y], [x + w, y + mh], [x + t, y + mh],
          [x + t, y + (h - mh) / 2], [x + w, y + (h - mh) / 2],
          [x + w, y + h], [x, y + h],
        ];
        const hole = [
          [x + t, y + (h + mh) / 2],
          [x + w - t, y + (h + mh) / 2],
          [x + w - t, y + h - mh],
          [x + t, y + h - mh],
        ];
        const cx = x + w / 2, cy = y + h / 2;
        const rot = d === '9' ? 180 : 0;
        const oPts = rot ? PT.transformPts(outer, cx, cy, rot) : outer;
        const hPts = rot ? PT.transformPts(hole, cx, cy, rot) : hole;
        return PT.polygon(oPts, o) + PT.polygon(hPts, { fill: '#ffffff', stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (d === '8') {
        const out = PT.rect(x, y, w, h, o);
        const h1 = PT.rect(x + t, y + mh, w - 2 * t, (h - 3 * mh) / 2, { fill: '#ffffff', stroke: o.stroke, 'stroke-width': o['stroke-width'] });
        const h2 = PT.rect(x + t, y + (h + mh) / 2, w - 2 * t, (h - 3 * mh) / 2, { fill: '#ffffff', stroke: o.stroke, 'stroke-width': o['stroke-width'] });
        return out + h1 + h2;
      } else if (d === '0') {
        return PT.rect(x, y, w, h, o) + PT.rect(x + t, y + mh, w - 2 * t, h - 2 * mh, { fill: '#ffffff', stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      }
      return PT.sevenSegDigit(x, y, w, h, d, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
    },

    // Pattern tile helper for Unit 4 무늬 꾸미기
    tileCell(x, y, size, kind, rotDeg, flipX, flipY, opts) {
      const o = Object.assign({
        fill: '#9074d4',
        stroke: '#111111',
        'stroke-width': 1.4,
        bg: '#ffffff',
      }, opts);
      const cx = x + size / 2;
      const cy = y + size / 2;
      const T = (pts) => PT.transformPts(pts, cx, cy, rotDeg || 0, flipX, flipY);
      let s = PT.rect(x, y, size, size, { fill: o.bg, stroke: o.stroke, 'stroke-width': o['stroke-width'] });

      if (kind === 'tri_left_mid') {
        // Right-pointing pink triangle from right edge to mid-left (IMG_126, IMG_127)
        const pts = T([[x + size, y], [x + size, y + size], [x, y + size / 2]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'tri_asym') {
        // Asymmetric purple triangle (IMG_122): (0.25,0), (1,0.5), (0,1)
        const pts = T([[x + size * 0.28, y], [x + size, y + size * 0.52], [x, y + size]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'tri_corner_diag') {
        // Corner triangle along diagonal (IMG_145): (0,0)-(1,0)-(0.5,0.5) etc.
        const pts = T([[x, y], [x + size, y], [x + size, y + size]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'corner_tri_small') {
        // Small corner triangle in top-right (IMG_145 outer pink)
        const pts = T([[x, y], [x + size * 0.45, y], [x, y + size * 0.45]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'oval_diag') {
        // Diagonal oval inside square (IMG_146)
        const deg = (rotDeg || 0) - 45;
        const sx = flipX ? -1 : 1;
        const sy = flipY ? -1 : 1;
        s += `<g transform="translate(${n(cx)},${n(cy)}) scale(${sx},${sy}) rotate(${n(deg)})">` +
          PT.ellipse(0, 0, size * 0.44, size * 0.16, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] }) +
          '</g>';
      } else if (kind === 'corner_sq') {
        // Quarter square in top-right (IMG_147, IMG_149)
        const pts = T([[x + size / 2, y], [x + size, y], [x + size, y + size / 2], [x + size / 2, y + size / 2]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'semicircle') {
        // Semicircle attached to right edge curving left (IMG_148, IMG_214~217)
        const r = size / 2;
        const sx = flipX ? -1 : 1;
        const sy = flipY ? -1 : 1;
        const d = `M ${n(r)} ${n(-r)} A ${n(r)} ${n(r)} 0 0 0 ${n(r)} ${n(r)} Z`;
        s += `<g transform="translate(${n(cx)},${n(cy)}) rotate(${n(rotDeg || 0)}) scale(${sx},${sy})">` +
          PT.path(d, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] }) +
          '</g>';
      } else if (kind === 'trap_diag') {
        // Trapezoid covering > half of square (IMG_186~190): (0,0)-(1,0)-(1,1)-(0.45,1)
        const pts = T([[x, y], [x + size, y], [x + size, y + size], [x + size * 0.48, y + size]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'green_diag_tri') {
        // Small corner triangle in bottom-right of square with diagonal line (IMG_155/174)
        const p1 = T([[x, y], [x + size, y + size]]);
        s += PT.line(p1[0][0], p1[0][1], p1[1][0], p1[1][1], { stroke: '#666666', 'stroke-width': 0.8 });
        const tri = T([[x + size, y + size * 0.35], [x + size, y + size], [x + size * 0.35, y + size]]);
        s += PT.polygon(tri, { fill: o.fill, stroke: '#2d6a2d', 'stroke-width': 0.9 });
      } else if (kind === 'tri_arrow_left') {
        // Purple left-pointing triangle centered vertically (IMG_208)
        const pts = T([[x + size * 0.12, y + size / 2], [x + size * 0.85, y + size * 0.12], [x + size * 0.85, y + size * 0.88]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: o.stroke, 'stroke-width': o['stroke-width'] });
      } else if (kind === 'rect_bar') {
        // Horizontal green bar in center (IMG_155/174)
        const pts = T([[x + size * 0.15, y + size * 0.3], [x + size * 0.85, y + size * 0.3], [x + size * 0.85, y + size * 0.7], [x + size * 0.15, y + size * 0.7]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: '#2d6a2d', 'stroke-width': 0.9 });
      } else if (kind === 'small_tri') {
        const pts = T([[x + size * 0.5, y + size * 0.18], [x + size * 0.82, y + size * 0.82], [x + size * 0.18, y + size * 0.82]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: '#2d6a2d', 'stroke-width': 0.9 });
      } else if (kind === 'small_sq') {
        const pts = T([[x + size * 0.22, y + size * 0.22], [x + size * 0.78, y + size * 0.22], [x + size * 0.78, y + size * 0.78], [x + size * 0.22, y + size * 0.78]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: '#2d6a2d', 'stroke-width': 0.9 });
      } else if (kind === 'chevron_half') {
        // Angled green parallelogram (IMG_155/174 choice 2)
        const pts = T([[x + size * 0.08, y + size * 0.15], [x + size * 0.92, y + size * 0.42], [x + size * 0.92, y + size * 0.85], [x + size * 0.08, y + size * 0.58]]);
        s += PT.polygon(pts, { fill: o.fill, stroke: '#2d6a2d', 'stroke-width': 0.9 });
      }
      return s;
    },

    // Korean elementary bar graph (vertical single, vertical grouped, or horizontal)
    barGraph(opts) {
      const o = Object.assign({
        x: 10,
        y: 10,
        title: '',
        unit: '(명)',
        yLabel: '학생 수',
        xLabel: '항목',
        categories: [],
        values: [], // single series [v1, v2...] OR grouped [[a1,b1], [a2,b2]...]
        seriesLabels: null, // e.g. ['남학생', '여학생']
        seriesColors: ['#008c00', '#0095ff'],
        barColor: '#008c00',
        maxVal: 12,
        step: 1,
        majorStep: 5,
        horizontal: false,
        colW: 56,
        rowH: 13,
        headerW: 72,
        catH: 38,
        fontSize: 13,
      }, opts);

      let s = '';
      const titleH = o.title ? 26 : 0;
      const gx = o.x;
      const gy = o.y + titleH;

      if (!o.horizontal) {
        const nCols = o.categories.length;
        const nRows = Math.round(o.maxVal / o.step);
        const plotW = nCols * o.colW;
        const plotH = nRows * o.rowH;
        const legendW = o.seriesLabels ? 72 : 0;
        const totalW = o.headerW + plotW;
        const totalH = plotH + o.catH;

        if (o.title) {
          s += PT.text(gx + totalW / 2, o.y + 12, o.title, { 'font-size': o.fontSize + 1, 'font-weight': '600' });
        }

        // Left axis shaded background & bottom category shaded background
        s += PT.rect(gx, gy, o.headerW, plotH, { fill: '#eeeeee', stroke: 'none' });
        s += PT.rect(gx, gy + plotH, totalW, o.catH, { fill: '#eeeeee', stroke: 'none' });

        // Horizontal grid lines
        for (let i = 0; i <= nRows; i++) {
          const val = i * o.step;
          const ly = gy + plotH - i * o.rowH;
          const isMajor = (val % o.majorStep === 0);
          s += PT.line(gx + o.headerW, ly, gx + totalW, ly, {
            stroke: isMajor ? '#555555' : '#aaaaaa',
            'stroke-width': isMajor ? 1.3 : 0.85,
          });
          if (isMajor && val <= o.maxVal - o.step) {
            const labelY = val === 0 ? ly - 7 : ly;
            s += PT.text(gx + o.headerW - 8, labelY, String(val), {
              'font-size': o.fontSize - 1,
              'text-anchor': 'end',
            });
          }
        }

        // Unit label top-left
        s += PT.text(gx + 6, gy + 12, o.unit, { 'font-size': o.fontSize - 1, 'text-anchor': 'start' });

        // Bars (drawn BEFORE vertical dividers and major grid? Actually in Korean textbooks gridlines overlay bars lightly or bars overlay; let's draw bars cleanly then major/minor gridlines subtly on top)
        const isGrouped = Array.isArray(o.values[0]);
        for (let c = 0; c < nCols; c++) {
          const cx0 = gx + o.headerW + c * o.colW;
          if (!isGrouped) {
            const v = o.values[c] || 0;
            if (v > 0) {
              const bh = (v / o.step) * o.rowH;
              const bw = o.colW * 0.44;
              s += PT.rect(cx0 + (o.colW - bw) / 2, gy + plotH - bh, bw, bh, {
                fill: o.barColor,
                stroke: 'none',
              });
            }
          } else {
            const pair = o.values[c] || [];
            const bw = o.colW * 0.30;
            const gap = o.colW * 0.10;
            const startX = cx0 + (o.colW - (bw * pair.length + gap * (pair.length - 1))) / 2;
            pair.forEach((v, si) => {
              if (v > 0) {
                const bh = (v / o.step) * o.rowH;
                s += PT.rect(startX + si * (bw + gap), gy + plotH - bh, bw, bh, {
                  fill: o.seriesColors[si % o.seriesColors.length],
                  stroke: 'none',
                });
              }
            });
          }
        }

        // Subtle gridlines across bars so students can count ticks
        for (let i = 1; i < nRows; i++) {
          const val = i * o.step;
          const ly = gy + plotH - i * o.rowH;
          const isMajor = (val % o.majorStep === 0);
          s += PT.line(gx + o.headerW, ly, gx + totalW, ly, {
            stroke: isMajor ? '#666666' : '#bbbbbb',
            'stroke-width': isMajor ? 1.0 : 0.6,
            opacity: 0.75,
          });
        }

        // Vertical dividers
        for (let c = 0; c <= nCols; c++) {
          const lx = gx + o.headerW + c * o.colW;
          s += PT.line(lx, gy, lx, gy + totalH, { stroke: '#111111', 'stroke-width': c === 0 || c === nCols ? 1.8 : 1.2 });
        }

        // Category labels (support multi-line with '\n')
        for (let c = 0; c < nCols; c++) {
          const cx = gx + o.headerW + (c + 0.5) * o.colW;
          const lines = String(o.categories[c]).split('\n');
          if (lines.length === 1) {
            s += PT.text(cx, gy + plotH + o.catH / 2, lines[0], { 'font-size': o.fontSize });
          } else {
            lines.forEach((ln, idx) => {
              const ly = gy + plotH + o.catH / 2 + (idx - (lines.length - 1) / 2) * (o.fontSize + 1);
              s += PT.text(cx, ly, ln, { 'font-size': o.fontSize - 1.5 });
            });
          }
        }

        // Diagonal corner cell
        s += PT.line(gx, gy + totalH, gx + o.headerW, gy + plotH, { stroke: '#111111', 'stroke-width': 1.2 });
        s += PT.text(gx + o.headerW * 0.34, gy + plotH + o.catH * 0.28, o.yLabel, { 'font-size': Math.max(9.5, o.fontSize - 3.2) });
        s += PT.text(gx + o.headerW - 5, gy + plotH + o.catH * 0.76, o.xLabel, { 'font-size': Math.max(9.0, o.fontSize - 3.6), 'text-anchor': 'end' });

        // Outer border and baseline
        s += PT.line(gx, gy + plotH, gx + totalW, gy + plotH, { stroke: '#111111', 'stroke-width': 1.6 });
        s += PT.rect(gx, gy, totalW, totalH, { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });

        // Legend for grouped bars
        if (o.seriesLabels) {
          const lx = gx + totalW + 10;
          const ly0 = gy + plotH - 40;
          o.seriesLabels.forEach((lbl, idx) => {
            const ly = ly0 + idx * 20;
            s += PT.rect(lx, ly, 11, 11, { fill: o.seriesColors[idx % o.seriesColors.length], stroke: 'none' });
            s += PT.text(lx + 15, ly + 5.5, lbl, { 'font-size': o.fontSize - 2, 'text-anchor': 'start' });
          });
        }

        return { svg: s, width: totalW + legendW, height: titleH + totalH };
      } else {
        // Horizontal bar graph (e.g., IMG_231)
        const nRows = o.categories.length;
        const nCols = Math.round(o.maxVal / o.step);
        const hRowH = o.hRowH || 36;
        const hColW = o.hColW || 30;
        const plotW = nCols * hColW;
        const plotH = nRows * hRowH;
        const totalW = o.headerW + plotW;
        const totalH = plotH + o.catH;

        if (o.title) {
          s += PT.text(gx + totalW / 2, o.y + 12, o.title, { 'font-size': o.fontSize + 1, 'font-weight': '600' });
        }

        s += PT.rect(gx, gy, o.headerW, totalH, { fill: '#eeeeee', stroke: 'none' });
        s += PT.rect(gx + o.headerW, gy + plotH, plotW, o.catH, { fill: '#eeeeee', stroke: 'none' });

        // Vertical grid lines
        for (let c = 0; c <= nCols; c++) {
          const val = c * o.step;
          const lx = gx + o.headerW + c * hColW;
          const isMajor = (val % o.majorStep === 0);
          s += PT.line(lx, gy, lx, gy + plotH, {
            stroke: isMajor ? '#555555' : '#aaaaaa',
            'stroke-width': isMajor ? 1.3 : 0.85,
          });
          if (isMajor && val < o.maxVal) {
            const tx = val === 0 ? lx + 6 : lx;
            s += PT.text(tx, gy + plotH + 12, String(val), { 'font-size': o.fontSize - 1 });
          }
        }
        // Unit bottom-right
        s += PT.text(gx + totalW - 6, gy + totalH - 11, o.unit, { 'font-size': o.fontSize - 1, 'text-anchor': 'end' });

        // Horizontal bars
        for (let r = 0; r < nRows; r++) {
          const ry0 = gy + r * hRowH;
          const v = o.values[r] || 0;
          if (v > 0) {
            const bw = (v / o.step) * hColW;
            const bh = hRowH * 0.52;
            s += PT.rect(gx + o.headerW, ry0 + (hRowH - bh) / 2, bw, bh, { fill: o.barColor, stroke: 'none' });
          }
          // Category label
          s += PT.text(gx + o.headerW / 2, ry0 + hRowH / 2, o.categories[r], { 'font-size': o.fontSize });
          // Row divider
          s += PT.line(gx, ry0 + hRowH, gx + totalW, ry0 + hRowH, { stroke: '#111111', 'stroke-width': r === nRows - 1 ? 1.6 : 1.2 });
        }

        // Subtle vertical gridlines over bars
        for (let c = 1; c < nCols; c++) {
          const val = c * o.step;
          const lx = gx + o.headerW + c * hColW;
          const isMajor = (val % o.majorStep === 0);
          s += PT.line(lx, gy, lx, gy + plotH, {
            stroke: isMajor ? '#666666' : '#bbbbbb',
            'stroke-width': isMajor ? 1.0 : 0.6,
            opacity: 0.75,
          });
        }

        // Diagonal corner cell
        s += PT.line(gx, gy + totalH, gx + o.headerW, gy + plotH, { stroke: '#111111', 'stroke-width': 1.2 });
        s += PT.text(gx + o.headerW * 0.30, gy + plotH + o.catH * 0.28, o.yLabel, { 'font-size': Math.max(9.5, o.fontSize - 3.2) });
        s += PT.text(gx + o.headerW - 5, gy + plotH + o.catH * 0.76, o.xLabel, { 'font-size': Math.max(9.0, o.fontSize - 3.6), 'text-anchor': 'end' });

        s += PT.line(gx + o.headerW, gy, gx + o.headerW, gy + totalH, { stroke: '#111111', 'stroke-width': 1.6 });
        s += PT.rect(gx, gy, totalW, totalH, { fill: 'none', stroke: '#111111', 'stroke-width': 1.9 });

        return { svg: s, width: totalW, height: titleH + totalH };
      }
    },

    // Clean geometric heart path centered at (cx, cy), rotated by rotDeg
    heartPath(cx, cy, size, rotDeg, opts) {
      const o = Object.assign({ fill: '#ffffff', stroke: '#111111', 'stroke-width': 2.0 }, opts);
      const s = size / 24;
      const d = `M 0 ${n(9 * s)} C ${n(-12 * s)} ${n(1 * s)}, ${n(-13 * s)} ${n(-10 * s)}, ${n(-6 * s)} ${n(-11 * s)} C ${n(-2 * s)} ${n(-11.5 * s)}, 0 ${n(-7.5 * s)}, 0 ${n(-6 * s)} C 0 ${n(-7.5 * s)}, ${n(2 * s)} ${n(-11.5 * s)}, ${n(6 * s)} ${n(-11 * s)} C ${n(13 * s)} ${n(-10 * s)}, ${n(12 * s)} ${n(1 * s)}, 0 ${n(9 * s)} Z`;
      return `<g transform="translate(${n(cx)},${n(cy)}) rotate(${n(rotDeg || 0)})">${PT.path(d, o)}</g>`;
    },
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PT;
  }
  if (global) {
    global.PT = PT;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })();
  var PT_B3 = (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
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
      rx: o.rx, ry: o.ry,
      fill: o.fill || 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6,
      'stroke-dasharray': o.dash
    })}/>`;
  }

  function circle(cx, cy, r, opts) {
    const o = opts || {};
    return `<circle${attrs({
      cx: n(cx), cy: n(cy), r: n(r),
      fill: o.fill || 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6,
      'stroke-dasharray': o.dash
    })}/>`;
  }

  function ellipse(cx, cy, rx, ry, opts) {
    const o = opts || {};
    return `<ellipse${attrs({
      cx: n(cx), cy: n(cy), rx: n(rx), ry: n(ry),
      fill: o.fill || 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6
    })}/>`;
  }

  function polygon(pts, opts) {
    const o = opts || {};
    const pstr = pts.map(p => `${n(p[0])},${n(p[1])}`).join(' ');
    return `<polygon${attrs({
      points: pstr,
      fill: o.fill || 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.8,
      'stroke-linejoin': o.join || 'round',
      'stroke-dasharray': o.dash
    })}/>`;
  }

  function path(d, opts) {
    const o = opts || {};
    return `<path${attrs({
      d: d,
      fill: o.fill || 'none',
      stroke: o.stroke !== undefined ? o.stroke : '#111827',
      'stroke-width': o.width !== undefined ? o.width : 1.6,
      'stroke-dasharray': o.dash,
      'stroke-linecap': o.cap || 'round',
      'stroke-linejoin': o.join || 'round'
    })}/>`;
  }

  function arrowHead(x, y, angleRad, size, color) {
    const s = size || 7;
    const a1 = angleRad + Math.PI * 0.82;
    const a2 = angleRad - Math.PI * 0.82;
    const x1 = x + Math.cos(a1) * s;
    const y1 = y + Math.sin(a1) * s;
    const x2 = x + Math.cos(a2) * s;
    const y2 = y + Math.sin(a2) * s;
    return polygon([[x, y], [x1, y1], [x2, y2]], { fill: color || '#111827', stroke: 'none', width: 0 });
  }

  function arrow(x1, y1, x2, y2, opts) {
    const o = opts || {};
    const color = o.stroke || '#111827';
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hs = o.headSize || 7;
    let out = line(x1, y1, x2 - Math.cos(ang) * (hs * 0.5), y2 - Math.sin(ang) * (hs * 0.5), {
      stroke: color, width: o.width || 1.6, dash: o.dash
    });
    out += arrowHead(x2, y2, ang, hs, color);
    if (o.both) {
      out += arrowHead(x1, y1, ang + Math.PI, hs, color);
    }
    return out;
  }

  // Outward-curved dashed dimension arc with dual-layer text label
  function dimArc(x1, y1, x2, y2, bulge, label, opts) {
    const o = opts || {};
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const cx = mx + nx * bulge;
    const cy = my + ny * bulge;
    // Midpoint of quadratic bezier at t=0.5 is 0.25*P0 + 0.5*C + 0.25*P1 = (mx + cx)/2
    const lx = (mx + cx) / 2 + (o.labelDx || 0);
    const ly = (my + cy) / 2 + (o.labelDy || 0);
    let out = path(`M ${n(x1)} ${n(y1)} Q ${n(cx)} ${n(cy)} ${n(x2)} ${n(y2)}`, {
      stroke: o.stroke || '#374151',
      width: o.width || 1.2,
      dash: o.dash !== undefined ? o.dash : '4,3'
    });
    if (label !== undefined && label !== null && label !== '') {
      out += text(lx, ly, label, {
        size: o.size || 13,
        weight: o.weight || '500',
        fill: o.fill || '#111827',
        halo: true,
        haloWidth: o.haloWidth || 5
      });
    }
    return out;
  }

  // Angle arc inside a vertex between ray to p1 and ray to p2
  function angleArc(vx, vy, p1, p2, r, opts) {
    const o = opts || {};
    let a1 = Math.atan2(p1[1] - vy, p1[0] - vx);
    let a2 = Math.atan2(p2[1] - vy, p2[0] - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    if (o.reflex && Math.abs(diff) < Math.PI) {
      diff = diff > 0 ? diff - 2 * Math.PI : diff + 2 * Math.PI;
    }
    const largeArc = Math.abs(diff) > Math.PI ? 1 : 0;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + Math.cos(a1) * r;
    const sy = vy + Math.sin(a1) * r;
    const ex = vx + Math.cos(a1 + diff) * r;
    const ey = vy + Math.sin(a1 + diff) * r;
    const stroke = o.stroke || '#111827';
    let out = '';
    if (o.fill && o.fill !== 'none') {
      out += path(`M ${n(vx)} ${n(vy)} L ${n(sx)} ${n(sy)} A ${n(r)} ${n(r)} 0 ${largeArc} ${sweep} ${n(ex)} ${n(ey)} Z`, {
        fill: o.fill, stroke: 'none', width: 0
      });
    }
    out += path(`M ${n(sx)} ${n(sy)} A ${n(r)} ${n(r)} 0 ${largeArc} ${sweep} ${n(ex)} ${n(ey)}`, {
      stroke: stroke, width: o.width || 1.4
    });
    if (o.label) {
      const midA = a1 + diff / 2;
      const lr = o.labelR || (r + 14);
      out += text(vx + Math.cos(midA) * lr + (o.labelDx || 0), vy + Math.sin(midA) * lr + (o.labelDy || 0), o.label, {
        size: o.labelSize || 13,
        weight: o.labelWeight || '500',
        fill: o.labelFill || '#111827',
        halo: true,
        haloWidth: 4
      });
    }
    if (o.pointer) {
      // Curved arrow pointing from outside to the arc midpoint
      const midA = a1 + diff / 2;
      const tx = vx + Math.cos(midA) * (r + 2);
      const ty = vy + Math.sin(midA) * (r + 2);
      const px = o.pointer[0];
      const py = o.pointer[1];
      const cpx = o.pointerCtrl ? o.pointerCtrl[0] : (px + tx) / 2;
      const cpy = o.pointerCtrl ? o.pointerCtrl[1] : (py + ty) / 2 - 12;
      const pColor = o.pointerColor || stroke;
      out += path(`M ${n(px)} ${n(py)} Q ${n(cpx)} ${n(cpy)} ${n(tx)} ${n(ty)}`, {
        stroke: pColor, width: 1.4
      });
      const tang = Math.atan2(ty - cpy, tx - cpx);
      out += arrowHead(tx, ty, tang, 6.5, pColor);
    }
    return out;
  }

  // Exact right-angle square mark at vertex v between rays to p1 and p2
  function rightAngle(vx, vy, p1, p2, size, opts) {
    const o = opts || {};
    const s = size || 12;
    const d1 = Math.hypot(p1[0] - vx, p1[1] - vy) || 1;
    const d2 = Math.hypot(p2[0] - vx, p2[1] - vy) || 1;
    const u1x = (p1[0] - vx) / d1 * s;
    const u1y = (p1[1] - vy) / d1 * s;
    const u2x = (p2[0] - vx) / d2 * s;
    const u2y = (p2[1] - vy) / d2 * s;
    const q1 = [vx + u1x, vy + u1y];
    const q2 = [vx + u1x + u2x, vy + u1y + u2y];
    const q3 = [vx + u2x, vy + u2y];
    return path(`M ${n(q1[0])} ${n(q1[1])} L ${n(q2[0])} ${n(q2[1])} L ${n(q3[0])} ${n(q3[1])}`, {
      stroke: o.stroke || '#111827', width: o.width || 1.4
    });
  }

  // Stacked vertical fraction (optional whole part)
  function fraction(cx, cy, whole, num, den, opts) {
    const o = opts || {};
    const fSize = o.size || 13;
    const wSize = o.wholeSize || Math.round(fSize * 1.25);
    const fill = o.fill || '#111827';
    const hasWhole = whole !== null && whole !== undefined && whole !== '';
    const barW = o.barW || Math.max(14, Math.max(String(num).length, String(den).length) * fSize * 0.65 + 4);
    const fx = hasWhole ? cx + wSize * 0.45 : cx;
    let out = '';
    if (o.halo) {
      const hw = (hasWhole ? wSize * 0.9 : 0) + barW + 8;
      const hh = fSize * 2.3 + 4;
      out += rect(cx - hw / 2, cy - hh / 2, hw, hh, { fill: '#FFFFFF', stroke: 'none', width: 0, rx: 3 });
    }
    if (hasWhole) {
      out += text(fx - barW / 2 - wSize * 0.42, cy, String(whole), {
        size: wSize, weight: o.weight || '600', fill: fill, halo: o.halo
      });
    }
    out += text(fx, cy - fSize * 0.65, String(num), {
      size: fSize, weight: o.weight || '500', fill: fill
    });
    out += line(fx - barW / 2, cy, fx + barW / 2, cy, {
      stroke: fill, width: o.barWidth || 1.3
    });
    out += text(fx, cy + fSize * 0.68, String(den), {
      size: fSize, weight: o.weight || '500', fill: fill
    });
    return out;
  }

  // Blank square box □
  function blankBox(cx, cy, w, h, opts) {
    const o = opts || {};
    const bw = w || 20;
    const bh = h || bw;
    return rect(cx - bw / 2, cy - bh / 2, bw, bh, {
      fill: o.fill || '#FFFFFF',
      stroke: o.stroke || '#111827',
      width: o.width || 1.4,
      rx: o.rx || 1
    });
  }

  // Isometric 3D unit cube (copyright-safe geometric shading)
  // (gx, gy, gz): gx right-down, gy left-down, gz up
  function isoCube(ox, oy, gx, gy, gz, s, opts) {
    const o = opts || {};
    const dx = s * 0.866;
    const dy = s * 0.5;
    const cx = ox + (gx - gy) * dx;
    const cy = oy + (gx + gy) * dy - gz * s;
    const top = [
      [cx, cy - s],
      [cx + dx, cy - s + dy],
      [cx, cy - s + 2 * dy],
      [cx - dx, cy - s + dy]
    ];
    const left = [
      [cx - dx, cy - s + dy],
      [cx, cy - s + 2 * dy],
      [cx, cy + 2 * dy],
      [cx - dx, cy + dy]
    ];
    const right = [
      [cx, cy - s + 2 * dy],
      [cx + dx, cy - s + dy],
      [cx + dx, cy + dy],
      [cx, cy + 2 * dy]
    ];
    const cTop = o.top || '#FDE68A';
    const cLeft = o.left || '#F59E0B';
    const cRight = o.right || '#D97706';
    const st = o.stroke || '#1F2937';
    return (
      polygon(top, { fill: cTop, stroke: st, width: 1.2 }) +
      polygon(left, { fill: cLeft, stroke: st, width: 1.2 }) +
      polygon(right, { fill: cRight, stroke: st, width: 1.2 })
    );
  }

  // Circular pie fraction model (copyright-safe replacement for pizza/food)
  function pieFraction(cx, cy, r, parts, shadedIdxs, xIdxs, opts) {
    const o = opts || {};
    const fill = o.fill || '#86EFAC';
    const bg = o.bg || '#FFFFFF';
    const st = o.stroke || '#111827';
    const startOffset = o.startAngle !== undefined ? o.startAngle : -Math.PI / 2;
    const shadedSet = new Set(shadedIdxs || []);
    const xSet = new Set(xIdxs || []);
    let out = circle(cx, cy, r, { fill: bg, stroke: 'none', width: 0 });
    for (let i = 0; i < parts; i++) {
      const a0 = startOffset + (2 * Math.PI * i) / parts;
      const a1 = startOffset + (2 * Math.PI * (i + 1)) / parts;
      const x0 = cx + Math.cos(a0) * r;
      const y0 = cy + Math.sin(a0) * r;
      const x1 = cx + Math.cos(a1) * r;
      const y1 = cy + Math.sin(a1) * r;
      if (shadedSet.has(i)) {
        const large = (a1 - a0) > Math.PI ? 1 : 0;
        out += path(`M ${n(cx)} ${n(cy)} L ${n(x0)} ${n(y0)} A ${n(r)} ${n(r)} 0 ${large} 1 ${n(x1)} ${n(y1)} Z`, {
          fill: fill, stroke: 'none', width: 0
        });
      }
    }
    // Dividing spokes
    for (let i = 0; i < parts; i++) {
      const a0 = startOffset + (2 * Math.PI * i) / parts;
      out += line(cx, cy, cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, {
        stroke: st, width: o.spokeWidth || 1.2, dash: o.spokeDash !== undefined ? o.spokeDash : '4,3'
      });
    }
    // Outer circle
    out += circle(cx, cy, r, { fill: 'none', stroke: st, width: o.outerWidth || 2.0 });
    // Red X marks for subtraction
    for (const idx of xSet) {
      const am = startOffset + (2 * Math.PI * (idx + 0.5)) / parts;
      const mx = cx + Math.cos(am) * (r * 0.6);
      const my = cy + Math.sin(am) * (r * 0.6);
      const xs = r * 0.14;
      out += line(mx - xs, my - xs, mx + xs, my + xs, { stroke: '#DC2626', width: 2.0 });
      out += line(mx - xs, my + xs, mx + xs, my - xs, { stroke: '#DC2626', width: 2.0 });
    }
    return out;
  }

  // Dot board (geoboard)
  function dotBoard(x, y, cols, rows, dx, dy, opts) {
    const o = opts || {};
    const padX = o.padX || 14;
    const padY = o.padY || 12;
    const w = (cols - 1) * dx + padX * 2;
    const h = (rows - 1) * dy + padY * 2;
    let out = rect(x, y, w, h, {
      fill: o.fill || '#FFFFFF',
      stroke: o.stroke || '#374151',
      width: 1.4,
      rx: 6
    });
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        out += circle(x + padX + c * dx, y + padY + r * dy, o.dotR || 2.3, {
          fill: o.dotFill || '#111827', stroke: 'none', width: 0
        });
      }
    }
    return out;
  }

  // Number card
  function numberCard(x, y, w, h, content, opts) {
    const o = opts || {};
    let out = rect(x, y, w, h, {
      fill: o.fill || '#FFFFFF',
      stroke: o.stroke || '#111827',
      width: o.width || 1.6,
      rx: o.rx || 0
    });
    if (typeof content === 'object' && content !== null && content.den) {
      out += fraction(x + w / 2, y + h / 2, content.whole, content.num, content.den, {
        size: o.fontSize || 13,
        wholeSize: o.wholeSize || 16,
        fill: o.textFill || '#111827'
      });
    } else {
      out += text(x + w / 2, y + h / 2, String(content), {
        size: o.fontSize || 22,
        weight: o.weight || '700',
        fill: o.textFill || '#111827'
      });
    }
    return out;
  }

  // Decimal number line
  function decimalNumberLine(x, y, w, majorLabels, minorPerMajor, extraLeft, extraRight, arrowPos, opts) {
    const o = opts || {};
    const totalMajors = majorLabels.length - 1;
    const totalTicks = totalMajors * minorPerMajor + extraLeft + extraRight;
    const step = w / totalTicks;
    let out = line(x, y, x + w, y, { stroke: '#111827', width: 1.6 });
    for (let i = 0; i <= totalTicks; i++) {
      const tx = x + i * step;
      const rel = i - extraLeft;
      const isMajor = rel >= 0 && rel % minorPerMajor === 0 && (rel / minorPerMajor) <= totalMajors;
      const isHalf = minorPerMajor === 10 && rel >= 0 && rel % 10 === 5;
      const th = isMajor ? 11 : (isHalf ? 8 : 5);
      out += line(tx, y - th, tx, y + th, { stroke: '#111827', width: isMajor ? 1.5 : 1.0 });
      if (isMajor) {
        const idx = rel / minorPerMajor;
        out += text(tx, y + 23, majorLabels[idx], { size: o.labelSize || 13, weight: '500' });
      }
    }
    if (arrowPos !== null && arrowPos !== undefined) {
      const ax = x + (extraLeft + arrowPos) * step;
      const aColor = o.arrowColor || '#111827';
      if (o.withBox) {
        out += arrow(ax, y + 26, ax, y + 10, { stroke: aColor, width: 1.5, headSize: 6 });
        out += blankBox(ax, y + 40, 26, 20, { stroke: '#111827', width: 1.3 });
      } else {
        out += arrow(ax, y + 36, ax, y + 10, { stroke: aColor, width: 1.5, headSize: 6 });
      }
    }
    return out;
  }

  // Scissors symbol (clean copyright-safe vector icon)
  function scissorsIcon(cx, cy, angleDeg, scale, opts) {
    const o = opts || {};
    const sc = scale || 1;
    const st = o.stroke || '#374151';
    const d = `M -8 4 L 10 -4 M -8 -4 L 10 4`;
    return `<g transform="translate(${n(cx)},${n(cy)}) rotate(${n(angleDeg || 0)}) scale(${n(sc)})">` +
      path(d, { stroke: st, width: 1.6 }) +
      circle(-10, -5, 3.5, { fill: '#FFFFFF', stroke: st, width: 1.5 }) +
      circle(-10, 5, 3.5, { fill: '#FFFFFF', stroke: st, width: 1.5 }) +
      circle(0, 0, 1.3, { fill: st, stroke: 'none', width: 0 }) +
      `</g>`;
  }

  const PT = {
    FONT_FAMILY,
    esc,
    n,
    attrs,
    svg,
    text,
    line,
    rect,
    circle,
    ellipse,
    polygon,
    path,
    arrowHead,
    arrow,
    dimArc,
    angleArc,
    rightAngle,
    fraction,
    blankBox,
    isoCube,
    pieFraction,
    dotBoard,
    numberCard,
    decimalNumberLine,
    scissorsIcon
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = PT;
  if (root) root.PT = PT;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

return module.exports; })();

  var B1_TEMPLATES = [
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_01_MULT_CYCLE',
    img_ids: ['IMG_001'],
    strategy: 'STD',
    defaultParams: {
      boxes: ['500000', '', '', ''],
      labels: ['10배', '10배', '10배']
    },
    variationParams: {
      boxes: ['300000', '', '', ''],
      labels: ['10배', '10배', '10배']
    },
    perImageParams: {
      IMG_001: {
        defaultParams: { boxes: ['500000', '', '', ''], labels: ['10배', '10배', '10배'] },
        variationParams: { boxes: ['300000', '', '', ''], labels: ['10배', '10배', '10배'] }
      }
    },
    render(params, PT) {
      const boxes = params.boxes || ['500000', '', '', ''];
      const labels = params.labels || ['10배', '10배', '10배'];
      const w = 320, h = 210;
      const bw = 96, bh = 38;
      // 4 box positions: TL, TR, BR, BL
      const pos = [
        [24, 52],
        [156, 52],
        [156, 126],
        [24, 126]
      ];
      let body = '';
      for (let i = 0; i < 4; i++) {
        const [x, y] = pos[i];
        body += PT.rect(x, y, bw, bh, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.6, rx: 3 });
        if (boxes[i]) {
          body += PT.haloText(x + bw / 2, y + bh / 2, boxes[i], { size: 15, weight: '600' });
        }
      }

      // Top curved arrow: TL -> TR
      body += PT.curvedArrow(72, 50, 138, 12, 204, 50, { strokeWidth: 1.5 });
      body += `<ellipse cx="138" cy="24" rx="28" ry="13" fill="#ffffff" stroke="#111827" stroke-width="1.3"/>`;
      body += PT.haloText(138, 24, labels[0], { size: 13, haloWidth: 0 });

      // Right curved arrow: TR -> BR
      body += PT.curvedArrow(254, 72, 292, 108, 254, 144, { strokeWidth: 1.5 });
      body += `<ellipse cx="282" cy="108" rx="28" ry="13" fill="#ffffff" stroke="#111827" stroke-width="1.3"/>`;
      body += PT.haloText(282, 108, labels[1], { size: 13, haloWidth: 0 });

      // Bottom curved arrow: BR -> BL
      body += PT.curvedArrow(204, 166, 138, 202, 72, 166, { strokeWidth: 1.5 });
      body += `<ellipse cx="138" cy="188" rx="28" ry="13" fill="#ffffff" stroke="#111827" stroke-width="1.3"/>`;
      body += PT.haloText(138, 188, labels[2], { size: 13, haloWidth: 0 });

      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_02_CUBE_BLOCKS',
    img_ids: ['IMG_002'],
    strategy: 'STD',
    defaultParams: { rows: 2, cols: 5, gridN: 5, theme: 'blue' },
    variationParams: { rows: 2, cols: 4, gridN: 5, theme: 'teal' },
    perImageParams: {
      IMG_002: {
        defaultParams: { rows: 2, cols: 5, gridN: 5, theme: 'blue' },
        variationParams: { rows: 2, cols: 4, gridN: 5, theme: 'teal' }
      }
    },
    render(params, PT) {
      const rows = params.rows || 2;
      const cols = params.cols || 5;
      const gridN = params.gridN || 5;
      const palettes = {
        blue: { front: '#7dd3fc', top: '#bae6fd', right: '#38bdf8', stroke: '#0369a1' },
        teal: { front: '#5eead4', top: '#99f6e4', right: '#2dd4bf', stroke: '#0f766e' }
      };
      const pal = palettes[params.theme] || palettes.blue;
      const s = 44;
      const gapX = 24;
      const gapY = 26;
      const padX = 18;
      const padY = 26;
      const w = padX * 2 + cols * s + (cols - 1) * gapX + s * 0.42;
      const h = padY * 2 + rows * s + (rows - 1) * gapY;
      let body = '';
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = padX + c * (s + gapX);
          const y = padY + r * (s + gapY);
          body += PT.cubeBlock(x, y, s, gridN, pal);
        }
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const COLORS = [
    { fill: '#fecdd3', stroke: '#e11d48' },
    { fill: '#bae6fd', stroke: '#0284c7' },
    { fill: '#fef08a', stroke: '#ca8a04' },
    { fill: '#bbf7d0', stroke: '#16a34a' },
    { fill: '#e9d5ff', stroke: '#9333ea' },
    { fill: '#fed7aa', stroke: '#ea580c' }
  ];

  const tpl = {
    id: 'TPL_G4_B1_03_NUM_CARDS',
    img_ids: ['IMG_003', 'IMG_005', 'IMG_010', 'IMG_112', 'IMG_115'],
    strategy: 'STD',
    defaultParams: { digits: [0, 5, 3, 7, 9], colorOffset: 0 },
    variationParams: { digits: [0, 4, 2, 8, 6], colorOffset: 2 },
    perImageParams: {
      IMG_003: {
        defaultParams: { digits: [0, 5, 3, 7, 9], colorOffset: 0 },
        variationParams: { digits: [0, 4, 2, 8, 6], colorOffset: 1 }
      },
      IMG_005: {
        defaultParams: { digits: [6, 2, 0, 5, 3], colorOffset: 4 },
        variationParams: { digits: [8, 1, 0, 4, 7], colorOffset: 2 }
      },
      IMG_010: {
        defaultParams: { digits: [0, 1, 2, 3, 4, 5, 6, 7], colorOffset: 0 },
        variationParams: { digits: [0, 2, 3, 4, 5, 6, 8, 9], colorOffset: 3 }
      },
      IMG_112: {
        defaultParams: { digits: [5, 3, 6, 9, 1], colorOffset: 4 },
        variationParams: { digits: [4, 2, 7, 8, 1], colorOffset: 1 }
      },
      IMG_115: {
        defaultParams: { digits: [8, 5, 1, 4, 2], colorOffset: 4 },
        variationParams: { digits: [9, 6, 2, 3, 1], colorOffset: 0 }
      }
    },
    render(params, PT) {
      const digits = params.digits || [0, 5, 3, 7, 9];
      const offset = params.colorOffset || 0;
      const n = digits.length;
      const cw = n > 6 ? 34 : 46;
      const ch = n > 6 ? 48 : 62;
      const gap = n > 6 ? 8 : 12;
      const padX = 16, padY = 16;
      const w = padX * 2 + n * cw + (n - 1) * gap;
      const h = padY * 2 + ch;
      let body = '';
      for (let i = 0; i < n; i++) {
        const col = COLORS[(i + offset) % COLORS.length];
        const x = padX + i * (cw + gap);
        const y = padY;
        body += PT.rect(x, y, cw, ch, { fill: col.fill, stroke: col.stroke, strokeWidth: 2, rx: 6 });
        body += PT.haloText(x + cw / 2, y + ch / 2, String(digits[i]), {
          size: n > 6 ? 22 : 28,
          fill: '#111827',
          weight: '700',
          haloWidth: 0
        });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Strategy B: Copyright-safe geometric bill & coin tokens (no banknote portraits/illustrations)
  const tpl = {
    id: 'TPL_G4_B1_04_MONEY_MODEL',
    img_ids: ['IMG_004', 'IMG_007', 'IMG_009', 'IMG_011'],
    strategy: 'B',
    defaultParams: {
      bills: [
        { amount: 10000, count: 3 },
        { amount: 5000, count: 2 },
        { amount: 1000, count: 5 }
      ],
      coins: [{ amount: 500, count: 7 }]
    },
    variationParams: {
      bills: [
        { amount: 10000, count: 4 },
        { amount: 5000, count: 1 },
        { amount: 1000, count: 3 }
      ],
      coins: [{ amount: 500, count: 5 }]
    },
    perImageParams: {
      // 30000 + 10000 + 5000 + 3500 = 48500
      IMG_004: {
        defaultParams: {
          bills: [
            { amount: 10000, count: 3 },
            { amount: 5000, count: 2 },
            { amount: 1000, count: 5 }
          ],
          coins: [{ amount: 500, count: 7 }]
        },
        variationParams: {
          bills: [
            { amount: 10000, count: 4 },
            { amount: 5000, count: 1 },
            { amount: 1000, count: 3 }
          ],
          coins: [{ amount: 500, count: 5 }]
        }
      },
      // 20000 + 1000 + 500 + 80 = 21580
      IMG_007: {
        defaultParams: {
          bills: [
            { amount: 10000, count: 2 },
            { amount: 1000, count: 1 }
          ],
          coins: [
            { amount: 500, count: 1 },
            { amount: 10, count: 8 }
          ]
        },
        variationParams: {
          bills: [
            { amount: 10000, count: 3 },
            { amount: 1000, count: 2 }
          ],
          coins: [
            { amount: 500, count: 1 },
            { amount: 10, count: 6 }
          ]
        }
      },
      // 30000 + 7000 + 600 + 10 = 37610
      IMG_009: {
        defaultParams: {
          bills: [
            { amount: 10000, count: 3 },
            { amount: 1000, count: 7 }
          ],
          coins: [
            { amount: 100, count: 6 },
            { amount: 10, count: 1 }
          ]
        },
        variationParams: {
          bills: [
            { amount: 10000, count: 2 },
            { amount: 1000, count: 6 }
          ],
          coins: [
            { amount: 100, count: 4 },
            { amount: 10, count: 3 }
          ]
        }
      },
      // 8000 (needs 2000 more for 10000)
      IMG_011: {
        defaultParams: {
          bills: [{ amount: 1000, count: 8 }],
          coins: []
        },
        variationParams: {
          bills: [{ amount: 1000, count: 7 }],
          coins: []
        }
      }
    },
    render(params, PT) {
      const bills = params.bills || [];
      const coins = params.coins || [];
      const allBills = [];
      for (const b of bills) {
        for (let i = 0; i < b.count; i++) allBills.push(b.amount);
      }
      const allCoins = [];
      for (const c of coins) {
        for (let i = 0; i < c.count; i++) allCoins.push(c.amount);
      }

      const bw = 72, bh = 36, bgapX = 8, bgapY = 8;
      const maxCols = allBills.length <= 4 ? Math.max(1, allBills.length) : 5;
      const billRows = allBills.length ? Math.ceil(allBills.length / maxCols) : 0;

      const coinR = 14, cgap = 7;
      const maxCoinCols = 9;
      const coinRows = allCoins.length ? Math.ceil(allCoins.length / maxCoinCols) : 0;

      const pad = 14;
      const billsW = Math.min(allBills.length, maxCols) * bw + Math.max(0, Math.min(allBills.length, maxCols) - 1) * bgapX;
      const coinsW = Math.min(allCoins.length, maxCoinCols) * (coinR * 2) + Math.max(0, Math.min(allCoins.length, maxCoinCols) - 1) * cgap;
      const contentW = Math.max(billsW, coinsW, 220);
      const w = pad * 2 + contentW;

      const billsH = billRows ? billRows * bh + (billRows - 1) * bgapY : 0;
      const coinsH = coinRows ? coinRows * (coinR * 2) + (coinRows - 1) * cgap : 0;
      const sep = billsH && coinsH ? 14 : 0;
      const h = pad * 2 + billsH + sep + coinsH;

      let body = '';
      // Draw bills
      for (let i = 0; i < allBills.length; i++) {
        const r = Math.floor(i / maxCols);
        const c = i % maxCols;
        const x = pad + c * (bw + bgapX);
        const y = pad + r * (bh + bgapY);
        body += PT.moneyBill(x, y, bw, bh, allBills[i]);
      }

      // Draw coins
      const coinY0 = pad + billsH + sep;
      for (let i = 0; i < allCoins.length; i++) {
        const r = Math.floor(i / maxCoinCols);
        const c = i % maxCoinCols;
        const cx = pad + coinR + c * (coinR * 2 + cgap);
        const cy = coinY0 + coinR + r * (coinR * 2 + cgap);
        body += PT.moneyCoin(cx, cy, coinR, allCoins[i]);
      }

      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_05_MULT_CHAIN',
    img_ids: ['IMG_006', 'IMG_113', 'IMG_114'],
    strategy: 'STD',
    defaultParams: {
      boxes: ['1억', '㉠', '100억', '1000억', '㉡'],
      ops: ['10배', '10배', '10배', '10배'],
      shadedFirst: false
    },
    variationParams: {
      boxes: ['10억', '㉠', '1000억', '1조', '㉡'],
      ops: ['10배', '10배', '10배', '10배'],
      shadedFirst: false
    },
    perImageParams: {
      IMG_006: {
        defaultParams: { boxes: ['1억', '㉠', '100억', '1000억', '㉡'], ops: ['10배', '10배', '10배', '10배'], shadedFirst: false },
        variationParams: { boxes: ['10억', '㉠', '1000억', '1조', '㉡'], ops: ['10배', '10배', '10배', '10배'], shadedFirst: false }
      },
      IMG_113: {
        defaultParams: { boxes: ['144', ''], ops: ['÷16'], shadedFirst: true },
        variationParams: { boxes: ['168', ''], ops: ['÷14'], shadedFirst: true }
      },
      IMG_114: {
        defaultParams: { boxes: ['492', ''], ops: ['×24'], shadedFirst: true },
        variationParams: { boxes: ['385', ''], ops: ['×32'], shadedFirst: true }
      }
    },
    render(params, PT) {
      const boxes = params.boxes || ['144', ''];
      const ops = params.ops || ['÷16'];
      const shadedFirst = !!params.shadedFirst;
      const n = boxes.length;
      const bw = n > 3 ? 62 : 82;
      const bh = n > 3 ? 32 : 36;
      const gap = n > 3 ? 14 : 64;
      const padX = 16;
      const topY = 58;
      const w = padX * 2 + n * bw + (n - 1) * gap;
      const h = topY + bh + 18;
      let body = '';

      for (let i = 0; i < n; i++) {
        const x = padX + i * (bw + gap);
        const fill = i === 0 && shadedFirst ? '#d1d5db' : '#ffffff';
        body += PT.rect(x, topY, bw, bh, { fill, stroke: '#111827', strokeWidth: 1.5, rx: 3 });
        if (boxes[i]) {
          body += PT.haloText(x + bw / 2, topY + bh / 2, boxes[i], {
            size: n > 3 ? 13 : 16,
            weight: '600',
            haloWidth: 0
          });
        }
      }

      for (let i = 0; i < ops.length && i < n - 1; i++) {
        const x1 = padX + i * (bw + gap) + bw * 0.55;
        const x2 = padX + (i + 1) * (bw + gap) + bw * 0.45;
        const mx = (x1 + x2) / 2;
        const qy = topY - 46;
        body += PT.curvedArrow(x1, topY - 2, mx, qy, x2, topY - 2, { strokeWidth: 1.4, headSize: 6 });
        const rx = n > 3 ? 21 : 28;
        const ry = n > 3 ? 12 : 14;
        const ovalFill = shadedFirst ? '#d1d5db' : '#ffffff';
        body += `<ellipse cx="${PT.fmt(mx)}" cy="${PT.fmt(topY - 28)}" rx="${rx}" ry="${ry}" fill="${ovalFill}" stroke="#111827" stroke-width="1.3"/>`;
        body += PT.haloText(mx, topY - 28, ops[i], { size: n > 3 ? 11.5 : 14, weight: '600', haloWidth: 0 });
      }

      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_06_NUMBER_LINE',
    img_ids: ['IMG_008'],
    strategy: 'STD',
    defaultParams: {
      ticks: ['9500', '9600', '9700', '9800', '9900', '']
    },
    variationParams: {
      ticks: ['9400', '9500', '9600', '9700', '9800', '']
    },
    perImageParams: {
      IMG_008: {
        defaultParams: { ticks: ['9500', '9600', '9700', '9800', '9900', ''] },
        variationParams: { ticks: ['9400', '9500', '9600', '9700', '9800', ''] }
      }
    },
    render(params, PT) {
      const ticks = params.ticks || ['9500', '9600', '9700', '9800', '9900', ''];
      const n = ticks.length;
      const step = 58;
      const padX = 28;
      const w = padX * 2 + (n - 1) * step;
      const h = 84;
      const y = 34;
      let body = '';
      body += PT.line(padX - 14, y, w - padX + 14, y, { strokeWidth: 1.8 });
      for (let i = 0; i < n; i++) {
        const x = padX + i * step;
        body += PT.line(x, y - 9, x, y + 9, { strokeWidth: 1.5 });
        if (ticks[i]) {
          body += PT.haloText(x, y + 26, ticks[i], { size: 13.5, weight: '600', haloWidth: 0 });
        } else {
          body += PT.rect(x - 22, y + 15, 44, 22, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.3, rx: 3 });
        }
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  function angleBetween(curr, other) {
    return (Math.atan2(-(other[1] - curr[1]), other[0] - curr[0]) * 180) / Math.PI;
  }

  function renderPolygonAngles(pts, corners, PT, opts) {
    const o = opts || {};
    const n = pts.length;
    let body = PT.polygon(pts, { fill: o.fill || '#ffffff', stroke: '#111827', strokeWidth: 2 });

    // Compute signed area in math coords (y flipped) to ensure consistent interior direction
    let area2 = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      area2 += a[0] * (-b[1]) - b[0] * (-a[1]);
    }
    const isCCW = area2 > 0;

    for (let i = 0; i < n; i++) {
      const c = corners[i];
      if (!c) continue;
      const curr = pts[i];
      const prev = pts[(i - 1 + n) % n];
      const next = pts[(i + 1) % n];
      const dPrev = angleBetween(curr, prev);
      const dNext = angleBetween(curr, next);
      const startDeg = isCCW ? dNext : dPrev;
      const endDeg = isCCW ? dPrev : dNext;
      const sweep = ((endDeg - startDeg) % 360 + 360) % 360;
      const midDeg = startDeg + sweep / 2;

      if (c.rightAngle) {
        body += PT.rightAngleMark(curr[0], curr[1], startDeg, endDeg, c.markSize || 13, {
          stroke: c.stroke || '#111827',
          strokeWidth: 1.5
        });
      } else if (c.arc !== false) {
        const r = c.arcR || (sweep < 35 ? 26 : sweep < 55 ? 21 : 18);
        body += PT.angleArc(curr[0], curr[1], r, startDeg, endDeg, {
          stroke: c.arcColor || '#111827',
          strokeWidth: c.arcWidth || 1.6
        });
      }

      if (c.label) {
        const defaultDist = sweep < 32 ? 46 : sweep < 50 ? 36 : sweep > 110 ? 27 : 31;
        const dist = c.labelDist || defaultDist;
        const lp = PT.polar(curr[0], curr[1], dist, midDeg);
        body += PT.haloText(lp[0], lp[1], c.label, {
          size: c.fontSize || 14,
          weight: '600',
          fill: '#111827',
          haloWidth: 3.5
        });
      }

      if (c.boxArrow) {
        const dir = c.boxArrow.dir !== undefined ? c.boxArrow.dir : midDeg + 180;
        const rArc = c.arcR || 18;
        const pStart = PT.polar(curr[0], curr[1], rArc * 0.85, midDeg);
        const bx = c.boxArrow.bx;
        const by = c.boxArrow.by;
        const bw = c.boxArrow.bw || 34;
        const bh = c.boxArrow.bh || 24;
        if (c.boxArrow.box !== false) {
          body += PT.rect(bx - bw / 2, by - bh / 2, bw, bh, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.3, rx: 2 });
        }
        const tx = c.boxArrow.tx !== undefined ? c.boxArrow.tx : (bx > pStart[0] ? bx - bw / 2 - 2 : bx + bw / 2 + 2);
        const ty = c.boxArrow.ty !== undefined ? c.boxArrow.ty : by;
        const qx = (pStart[0] + tx) / 2 + (c.boxArrow.qxOff || 0);
        const qy = (pStart[1] + ty) / 2 + (c.boxArrow.qyOff || -10);
        body += PT.curvedArrow(pStart[0], pStart[1], qx, qy, tx, ty, { strokeWidth: 1.3, headSize: 6 });
      }
    }
    return body;
  }

  const perImageParams = {
    IMG_012: {
      defaultParams: {
        w: 280, h: 165,
        pts: [[30, 145], [250, 145], [140, 35]],
        corners: [
          { label: '45°', arcR: 22, labelDist: 42 },
          { label: '45°', arcR: 22, labelDist: 42 },
          { arcR: 18, boxArrow: { bx: 186, by: 46, box: false, tx: 170, ty: 46, qyOff: 8 } }
        ]
      },
      variationParams: {
        w: 280, h: 165,
        pts: [[30, 145], [250, 145], [140, 48]],
        corners: [
          { label: '40°', arcR: 22, labelDist: 42 },
          { label: '40°', arcR: 22, labelDist: 42 },
          { arcR: 18, boxArrow: { bx: 186, by: 56, box: false, tx: 170, ty: 56, qyOff: 8 } }
        ]
      }
    },
    IMG_013: {
      defaultParams: {
        w: 260, h: 185,
        pts: [[35, 165], [225, 165], [68, 22]],
        corners: [
          { label: '80°', arc: false, labelDist: 30 },
          { arcR: 20, boxArrow: { bx: 242, by: 122, box: false, tx: 236, ty: 126, qxOff: -12, qyOff: -8 } },
          { label: '60°', arc: false, labelDist: 34 }
        ]
      },
      variationParams: {
        w: 260, h: 185,
        pts: [[35, 165], [225, 165], [82, 24]],
        corners: [
          { label: '75°', arc: false, labelDist: 30 },
          { arcR: 20, boxArrow: { bx: 242, by: 122, box: false, tx: 236, ty: 126, qxOff: -12, qyOff: -8 } },
          { label: '55°', arc: false, labelDist: 34 }
        ]
      }
    },
    IMG_032: {
      defaultParams: {
        w: 220, h: 185,
        pts: [[30, 165], [190, 165], [110, 26]],
        corners: [
          { label: '60°', arcR: 18, labelDist: 34 },
          { label: '60°', arcR: 18, labelDist: 34 },
          { label: '60°', arcR: 18, labelDist: 34 }
        ]
      },
      variationParams: {
        w: 220, h: 185,
        pts: [[30, 165], [190, 165], [110, 40]],
        corners: [
          { label: '55°', arcR: 18, labelDist: 34 },
          { label: '55°', arcR: 18, labelDist: 34 },
          { label: '70°', arcR: 18, labelDist: 32 }
        ]
      }
    },
    IMG_033: {
      defaultParams: {
        w: 240, h: 155,
        pts: [[30, 138], [216, 138], [30, 30]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { label: '30°', arcR: 26, labelDist: 48 },
          { label: '60°', arc: false, labelDist: 30 }
        ]
      },
      variationParams: {
        w: 240, h: 155,
        pts: [[30, 138], [206, 138], [30, 26]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { label: '35°', arcR: 24, labelDist: 44 },
          { label: '55°', arc: false, labelDist: 30 }
        ]
      }
    },
    IMG_034: {
      // Intentionally wrong sum (80+45+45=170) for "각도가 잘못 쓰여진 삼각형"
      defaultParams: {
        w: 250, h: 145,
        pts: [[25, 128], [225, 128], [125, 28]],
        corners: [
          { label: '45°', arcR: 22, labelDist: 42 },
          { label: '45°', arcR: 22, labelDist: 42 },
          { label: '80°', arcR: 18, labelDist: 34 }
        ]
      },
      variationParams: {
        w: 250, h: 145,
        pts: [[25, 128], [225, 128], [125, 34]],
        corners: [
          { label: '40°', arcR: 22, labelDist: 42 },
          { label: '40°', arcR: 22, labelDist: 42 },
          { label: '90°', arcR: 18, labelDist: 34 }
        ]
      }
    },
    IMG_035: {
      defaultParams: {
        w: 270, h: 115,
        pts: [[20, 96], [250, 96], [135, 30]],
        corners: [
          { label: '30°', arcR: 26, labelDist: 48 },
          { label: '30°', arcR: 26, labelDist: 48 },
          { label: '120°', arcR: 16, labelDist: 30 }
        ]
      },
      variationParams: {
        w: 270, h: 115,
        pts: [[20, 96], [250, 96], [135, 36]],
        corners: [
          { label: '25°', arcR: 28, labelDist: 50 },
          { label: '25°', arcR: 28, labelDist: 50 },
          { label: '130°', arcR: 16, labelDist: 30 }
        ]
      }
    },
    IMG_036: {
      defaultParams: {
        w: 230, h: 170,
        pts: [[24, 152], [206, 152], [126, 22]],
        corners: [
          { label: '50°', arcR: 20, labelDist: 38 },
          { label: '60°', arcR: 18, labelDist: 36 },
          { label: '70°', arcR: 18, labelDist: 34 }
        ]
      },
      variationParams: {
        w: 230, h: 170,
        pts: [[24, 152], [206, 152], [132, 24]],
        corners: [
          { label: '45°', arcR: 20, labelDist: 38 },
          { label: '65°', arcR: 18, labelDist: 36 },
          { label: '70°', arcR: 18, labelDist: 34 }
        ]
      }
    },
    IMG_043: {
      defaultParams: {
        w: 260, h: 145,
        pts: [[24, 128], [238, 128], [86, 22]],
        corners: [
          { label: '㉡', arcR: 20, labelDist: 36 },
          { label: '㉢', arcR: 26, labelDist: 48 },
          { label: '㉠', arcR: 18, labelDist: 34 }
        ]
      },
      variationParams: {
        w: 260, h: 145,
        pts: [[24, 128], [238, 128], [108, 22]],
        corners: [
          { label: '㉡', arcR: 20, labelDist: 36 },
          { label: '㉢', arcR: 24, labelDist: 44 },
          { label: '㉠', arcR: 18, labelDist: 34 }
        ]
      }
    },
    IMG_045: {
      defaultParams: {
        w: 220, h: 190,
        pts: [[28, 22], [192, 22], [122, 168]],
        corners: [
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' }
        ]
      },
      variationParams: {
        w: 220, h: 190,
        pts: [[28, 22], [192, 22], [95, 168]],
        corners: [
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' }
        ]
      }
    },
    IMG_046: {
      defaultParams: {
        w: 210, h: 195,
        pts: [[34, 175], [182, 175], [34, 24]],
        corners: [
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' }
        ]
      },
      variationParams: {
        w: 210, h: 195,
        pts: [[34, 175], [174, 175], [34, 38]],
        corners: [
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' },
          { arcR: 18, arcColor: '#d91b8a' }
        ]
      }
    },
    IMG_055: {
      defaultParams: {
        w: 250, h: 175,
        pts: [[26, 156], [226, 156], [64, 24]],
        corners: [
          { arcR: 18 },
          { arcR: 22 },
          { arcR: 18, boxArrow: { bx: 112, by: 46, box: false, tx: 102, ty: 48, qyOff: 6 } }
        ]
      },
      variationParams: {
        w: 250, h: 175,
        pts: [[26, 156], [226, 156], [84, 24]],
        corners: [
          { arcR: 18 },
          { arcR: 22 },
          { arcR: 18, boxArrow: { bx: 132, by: 46, box: false, tx: 122, ty: 48, qyOff: 6 } }
        ]
      }
    },
    IMG_062: {
      defaultParams: {
        w: 250, h: 165,
        pts: [[68, 146], [232, 146], [30, 22]],
        corners: [
          { label: '㉡', arcR: 18, labelDist: 34 },
          { label: '㉢', arcR: 28, labelDist: 50 },
          { label: '㉠', arcR: 22, labelDist: 40 }
        ]
      },
      variationParams: {
        w: 250, h: 165,
        pts: [[78, 146], [232, 146], [28, 28]],
        corners: [
          { label: '㉡', arcR: 18, labelDist: 34 },
          { label: '㉢', arcR: 28, labelDist: 50 },
          { label: '㉠', arcR: 22, labelDist: 40 }
        ]
      }
    },
    IMG_069: {
      defaultParams: {
        w: 260, h: 130,
        pts: [[22, 108], [238, 108], [186, 24]],
        corners: [
          { label: '25°', arcR: 28, labelDist: 50 },
          { label: '55°', arcR: 20, labelDist: 38 },
          { label: '㉠', arcR: 16, labelDist: 30 }
        ]
      },
      variationParams: {
        w: 260, h: 130,
        pts: [[22, 108], [238, 108], [180, 26]],
        corners: [
          { label: '30°', arcR: 26, labelDist: 48 },
          { label: '50°', arcR: 20, labelDist: 38 },
          { label: '㉠', arcR: 16, labelDist: 30 }
        ]
      }
    },
    IMG_070: {
      defaultParams: {
        w: 250, h: 155,
        pts: [[28, 136], [226, 136], [28, 22]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { label: '㉡', arcR: 26, labelDist: 48 },
          { label: '㉠', arcR: 20, labelDist: 36 }
        ]
      },
      variationParams: {
        w: 250, h: 155,
        pts: [[28, 136], [210, 136], [28, 26]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { label: '㉡', arcR: 24, labelDist: 44 },
          { label: '㉠', arcR: 20, labelDist: 36 }
        ]
      }
    },
    IMG_072: {
      defaultParams: {
        w: 260, h: 175,
        pts: [[26, 156], [208, 156], [208, 28]],
        corners: [
          { label: '35°', arcR: 24, labelDist: 46 },
          { rightAngle: true, markSize: 15 },
          { arcR: 18, boxArrow: { bx: 240, by: 62, box: false, tx: 234, ty: 60, qyOff: 12 } }
        ]
      },
      variationParams: {
        w: 260, h: 175,
        pts: [[26, 156], [208, 156], [208, 38]],
        corners: [
          { label: '40°', arcR: 24, labelDist: 46 },
          { rightAngle: true, markSize: 15 },
          { arcR: 18, boxArrow: { bx: 240, by: 68, box: false, tx: 234, ty: 66, qyOff: 12 } }
        ]
      }
    },
    IMG_090: {
      defaultParams: {
        w: 260, h: 135,
        pts: [[34, 24], [116, 110], [234, 110]],
        corners: [
          { label: '㉠', arcR: 22, labelDist: 42 },
          { label: '130°', arcR: 16, labelDist: 28 },
          { label: '㉡', arcR: 26, labelDist: 48 }
        ]
      },
      variationParams: {
        w: 260, h: 135,
        pts: [[38, 24], [120, 110], [234, 110]],
        corners: [
          { label: '㉠', arcR: 22, labelDist: 42 },
          { label: '125°', arcR: 16, labelDist: 28 },
          { label: '㉡', arcR: 26, labelDist: 48 }
        ]
      }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_07_TRIANGLE_ANGLES',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_012.defaultParams,
    variationParams: perImageParams.IMG_012.variationParams,
    perImageParams,
    render(params, PT) {
      const w = params.w || 260;
      const h = params.h || 165;
      const body = renderPolygonAngles(params.pts, params.corners || [], PT, params);
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  function angleBetween(curr, other) {
    return (Math.atan2(-(other[1] - curr[1]), other[0] - curr[0]) * 180) / Math.PI;
  }

  function renderQuad(pts, corners, PT, opts) {
    const o = opts || {};
    const n = pts.length;
    let body = PT.polygon(pts, { fill: '#ffffff', stroke: '#111827', strokeWidth: 2 });

    let area2 = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      area2 += a[0] * (-b[1]) - b[0] * (-a[1]);
    }
    const isCCW = area2 > 0;

    for (let i = 0; i < n; i++) {
      const c = corners[i];
      if (!c) continue;
      const curr = pts[i];
      const prev = pts[(i - 1 + n) % n];
      const next = pts[(i + 1) % n];
      const dPrev = angleBetween(curr, prev);
      const dNext = angleBetween(curr, next);
      const startDeg = isCCW ? dNext : dPrev;
      const endDeg = isCCW ? dPrev : dNext;
      const sweep = ((endDeg - startDeg) % 360 + 360) % 360;
      const midDeg = startDeg + sweep / 2;

      if (c.rightAngle) {
        body += PT.rightAngleMark(curr[0], curr[1], startDeg, endDeg, c.markSize || 13, { strokeWidth: 1.5 });
      } else if (c.arc !== false) {
        const r = c.arcR || (sweep < 55 ? 20 : 16);
        body += PT.angleArc(curr[0], curr[1], r, startDeg, endDeg, { stroke: '#111827', strokeWidth: 1.5 });
      }

      if (c.label) {
        const dist = c.labelDist || (sweep < 55 ? 36 : 29);
        const lp = PT.polar(curr[0], curr[1], dist, midDeg);
        body += PT.haloText(lp[0], lp[1], c.label, { size: c.fontSize || 13.5, weight: '600', haloWidth: 3.5 });
      }

      if (c.innerBox) {
        body += PT.rect(c.innerBox.x, c.innerBox.y, c.innerBox.w || 38, c.innerBox.h || 24, {
          fill: '#ffffff', stroke: '#111827', strokeWidth: 1.3, rx: 2
        });
      }

      if (c.boxArrow) {
        const rArc = c.arcR || 16;
        const pStart = PT.polar(curr[0], curr[1], rArc * 0.9, midDeg);
        const bx = c.boxArrow.bx, by = c.boxArrow.by;
        const bw = c.boxArrow.bw || 38, bh = c.boxArrow.bh || 24;
        if (c.boxArrow.box !== false) {
          body += PT.rect(bx - bw / 2, by - bh / 2, bw, bh, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.3, rx: 2 });
        }
        const tx = c.boxArrow.tx !== undefined ? c.boxArrow.tx : (bx > pStart[0] ? bx - bw / 2 - 2 : bx + bw / 2 + 2);
        const ty = c.boxArrow.ty !== undefined ? c.boxArrow.ty : by;
        const qx = (pStart[0] + tx) / 2 + (c.boxArrow.qxOff || 0);
        const qy = (pStart[1] + ty) / 2 + (c.boxArrow.qyOff || -12);
        body += PT.curvedArrow(pStart[0], pStart[1], qx, qy, tx, ty, { strokeWidth: 1.3, headSize: 6 });
      }
    }
    return body;
  }

  const perImageParams = {
    IMG_030: {
      defaultParams: {
        w: 290, h: 160,
        pts: [[28, 138], [202, 138], [136, 26], [28, 26]],
        corners: [
          { rightAngle: true, label: '90°', labelDist: 34 },
          { arcR: 18, boxArrow: { bx: 248, by: 102, bw: 44, bh: 28, qyOff: -16 } },
          { arcR: 16, label: '120°', labelDist: 32 },
          { rightAngle: true, label: '90°', labelDist: 34 }
        ]
      },
      variationParams: {
        w: 290, h: 160,
        pts: [[28, 138], [208, 138], [148, 26], [28, 26]],
        corners: [
          { rightAngle: true, label: '90°', labelDist: 34 },
          { arcR: 18, boxArrow: { bx: 252, by: 102, bw: 44, bh: 28, qyOff: -16 } },
          { arcR: 16, label: '115°', labelDist: 32 },
          { rightAngle: true, label: '90°', labelDist: 34 }
        ]
      }
    },
    IMG_031: {
      defaultParams: {
        w: 300, h: 145,
        pts: [[24, 124], [204, 124], [166, 24], [46, 24]],
        corners: [
          { arcR: 16, label: '80°', labelDist: 30 },
          { arcR: 16, boxArrow: { bx: 254, by: 94, bw: 44, bh: 26, qyOff: -14 } },
          { arcR: 16, label: '110°', labelDist: 32 },
          { arcR: 16, label: '100°', labelDist: 32 }
        ]
      },
      variationParams: {
        w: 300, h: 145,
        pts: [[24, 124], [204, 124], [172, 24], [42, 24]],
        corners: [
          { arcR: 16, label: '85°', labelDist: 30 },
          { arcR: 16, boxArrow: { bx: 254, by: 94, bw: 44, bh: 26, qyOff: -14 } },
          { arcR: 16, label: '105°', labelDist: 32 },
          { arcR: 16, label: '95°', labelDist: 32 }
        ]
      }
    },
    IMG_044: {
      defaultParams: {
        w: 270, h: 140,
        pts: [[24, 122], [246, 122], [220, 24], [42, 24]],
        corners: [
          { arcR: 16 },
          { arcR: 16 },
          { arcR: 16 },
          { arcR: 16 }
        ]
      },
      variationParams: {
        w: 270, h: 140,
        pts: [[28, 122], [242, 122], [204, 24], [54, 24]],
        corners: [
          { arcR: 16 },
          { arcR: 16 },
          { arcR: 16 },
          { arcR: 16 }
        ]
      }
    },
    IMG_054: {
      defaultParams: {
        w: 260, h: 175,
        pts: [[30, 156], [220, 156], [176, 24], [30, 24]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { arcR: 18 },
          { arcR: 20, boxArrow: { bx: 228, by: 36, box: false, tx: 218, ty: 36, qyOff: 16 } },
          { rightAngle: true, markSize: 15 }
        ]
      },
      variationParams: {
        w: 260, h: 175,
        pts: [[30, 156], [224, 156], [164, 24], [30, 24]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { arcR: 18 },
          { arcR: 20, boxArrow: { bx: 224, by: 36, box: false, tx: 210, ty: 36, qyOff: 16 } },
          { rightAngle: true, markSize: 15 }
        ]
      }
    },
    IMG_071: {
      defaultParams: {
        w: 260, h: 150,
        pts: [[28, 132], [234, 132], [148, 22], [28, 22]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { arcR: 20, label: '50°', labelDist: 40 },
          { arcR: 16, innerBox: { x: 84, y: 36, w: 46, h: 28 } },
          { rightAngle: true, markSize: 15 }
        ]
      },
      variationParams: {
        w: 260, h: 150,
        pts: [[28, 132], [234, 132], [162, 22], [28, 22]],
        corners: [
          { rightAngle: true, markSize: 15 },
          { arcR: 20, label: '55°', labelDist: 40 },
          { arcR: 16, innerBox: { x: 92, y: 36, w: 46, h: 28 } },
          { rightAngle: true, markSize: 15 }
        ]
      }
    },
    IMG_091: {
      defaultParams: {
        w: 280, h: 150,
        pts: [[94, 128], [236, 128], [164, 34], [108, 62]],
        corners: [
          { arcR: 16, label: '78°', labelDist: 30 },
          { arcR: 20, label: '52°', labelDist: 38 },
          { arcR: 16, label: '105°', labelDist: 30 },
          { arcR: 16, boxArrow: { bx: 48, by: 54, bw: 44, bh: 26, qyOff: 10 } }
        ]
      },
      variationParams: {
        w: 280, h: 150,
        pts: [[94, 128], [236, 128], [168, 34], [108, 60]],
        corners: [
          { arcR: 16, label: '82°', labelDist: 30 },
          { arcR: 20, label: '48°', labelDist: 38 },
          { arcR: 16, label: '110°', labelDist: 30 },
          { arcR: 16, boxArrow: { bx: 48, by: 54, bw: 44, bh: 26, qyOff: 10 } }
        ]
      }
    },
    IMG_107: {
      defaultParams: {
        w: 290, h: 145,
        pts: [[30, 68], [122, 118], [214, 68], [116, 28]],
        corners: [
          { arcR: 18, label: '45°', labelDist: 36 },
          { arcR: 15, label: '120°', labelDist: 28 },
          { arcR: 16, boxArrow: { bx: 254, by: 96, bw: 42, bh: 24, qyOff: 10 } },
          { arcR: 15, label: '150°', labelDist: 26 }
        ]
      },
      variationParams: {
        w: 290, h: 145,
        pts: [[30, 68], [122, 118], [214, 68], [116, 30]],
        corners: [
          { arcR: 18, label: '50°', labelDist: 36 },
          { arcR: 15, label: '115°', labelDist: 28 },
          { arcR: 16, boxArrow: { bx: 254, by: 96, bw: 42, bh: 24, qyOff: 10 } },
          { arcR: 15, label: '140°', labelDist: 26 }
        ]
      }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_08_QUAD_ANGLES',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_030.defaultParams,
    variationParams: perImageParams.IMG_030.variationParams,
    perImageParams,
    render(params, PT) {
      const w = params.w || 280;
      const h = params.h || 150;
      const body = renderQuad(params.pts, params.corners || [], PT, params);
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  function angleBetween(curr, other) {
    return (Math.atan2(-(other[1] - curr[1]), other[0] - curr[0]) * 180) / Math.PI;
  }

  function drawTri(pts, corners, PT) {
    const n = pts.length;
    let body = PT.polygon(pts, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.8 });
    let area2 = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      area2 += a[0] * (-b[1]) - b[0] * (-a[1]);
    }
    const isCCW = area2 > 0;
    for (let i = 0; i < n; i++) {
      const c = corners[i];
      if (!c) continue;
      const curr = pts[i];
      const prev = pts[(i - 1 + n) % n];
      const next = pts[(i + 1) % n];
      const dPrev = angleBetween(curr, prev);
      const dNext = angleBetween(curr, next);
      const startDeg = isCCW ? dNext : dPrev;
      const endDeg = isCCW ? dPrev : dNext;
      const sweep = ((endDeg - startDeg) % 360 + 360) % 360;
      const midDeg = startDeg + sweep / 2;

      if (c.rightAngle) {
        body += PT.rightAngleMark(curr[0], curr[1], startDeg, endDeg, 12, { strokeWidth: 1.4 });
      } else if (c.arc !== false) {
        body += PT.angleArc(curr[0], curr[1], c.arcR || 16, startDeg, endDeg, { stroke: '#111827', strokeWidth: 1.4 });
      }
      if (c.label) {
        const dist = c.labelDist || (sweep < 40 ? 38 : 28);
        const lp = PT.polar(curr[0], curr[1], dist, midDeg);
        body += PT.haloText(lp[0], lp[1], c.label, { size: 12.5, weight: '600', haloWidth: 3 });
      }
      if (c.outLabel) {
        const lp = PT.polar(curr[0], curr[1], c.outLabel.dist || 26, c.outLabel.dir);
        body += PT.haloText(lp[0], lp[1], c.outLabel.text, { size: 13, weight: '600', haloWidth: 3 });
      }
    }
    return body;
  }

  const perImageParams = {
    IMG_096: {
      defaultParams: {
        w: 320, h: 145,
        left: {
          pts: [[56, 126], [156, 126], [22, 24]],
          corners: [
            { label: '115°', arcR: 15, labelDist: 28 },
            { label: '35°', arcR: 20, labelDist: 40 },
            { label: '㉠', arcR: 18, labelDist: 34 }
          ]
        },
        right: {
          pts: [[192, 126], [302, 126], [247, 30]],
          corners: [
            { label: '60°', arcR: 16, labelDist: 32 },
            { label: '㉡', arcR: 16, labelDist: 32 },
            { label: '60°', arcR: 16, labelDist: 32 }
          ]
        }
      },
      variationParams: {
        w: 320, h: 145,
        left: {
          pts: [[56, 126], [156, 126], [24, 28]],
          corners: [
            { label: '110°', arcR: 15, labelDist: 28 },
            { label: '40°', arcR: 20, labelDist: 40 },
            { label: '㉠', arcR: 18, labelDist: 34 }
          ]
        },
        right: {
          pts: [[192, 126], [302, 126], [247, 36]],
          corners: [
            { label: '55°', arcR: 16, labelDist: 32 },
            { label: '㉡', arcR: 16, labelDist: 32 },
            { label: '70°', arcR: 16, labelDist: 30 }
          ]
        }
      }
    },
    IMG_108: {
      defaultParams: {
        w: 330, h: 140,
        left: {
          pts: [[24, 122], [148, 122], [24, 48]],
          corners: [
            { rightAngle: true },
            { arcR: 20, outLabel: { text: '㉠', dir: 35, dist: 24 } },
            { label: '60°', arc: false, labelDist: 28 }
          ]
        },
        right: {
          pts: [[182, 122], [296, 122], [268, 42]],
          corners: [
            { label: '40°', arcR: 20, labelDist: 38 },
            { arcR: 16, outLabel: { text: '㉡', dir: 22, dist: 24 } },
            { label: '70°', arcR: 16, labelDist: 28 }
          ]
        }
      },
      variationParams: {
        w: 330, h: 140,
        left: {
          pts: [[24, 122], [144, 122], [24, 42]],
          corners: [
            { rightAngle: true },
            { arcR: 20, outLabel: { text: '㉠', dir: 35, dist: 24 } },
            { label: '55°', arc: false, labelDist: 28 }
          ]
        },
        right: {
          pts: [[182, 122], [296, 122], [262, 42]],
          corners: [
            { label: '45°', arcR: 20, labelDist: 38 },
            { arcR: 16, outLabel: { text: '㉡', dir: 22, dist: 24 } },
            { label: '65°', arcR: 16, labelDist: 28 }
          ]
        }
      }
    },
    IMG_110: {
      defaultParams: {
        w: 330, h: 130,
        left: {
          pts: [[20, 112], [122, 112], [72, 24]],
          corners: [
            { label: '㉡', arcR: 15, labelDist: 28 },
            { label: '㉢', arcR: 15, labelDist: 28 },
            { label: '㉠', arcR: 15, labelDist: 28 }
          ]
        },
        right: {
          pts: [[176, 112], [314, 112], [150, 48]],
          corners: [
            { label: '㉤', arcR: 14, labelDist: 26 },
            { label: '㉥', arcR: 24, labelDist: 44 },
            { label: '㉣', arcR: 16, labelDist: 30 }
          ]
        }
      },
      variationParams: {
        w: 330, h: 130,
        left: {
          pts: [[20, 112], [122, 112], [58, 26]],
          corners: [
            { label: '㉡', arcR: 15, labelDist: 28 },
            { label: '㉢', arcR: 15, labelDist: 28 },
            { label: '㉠', arcR: 15, labelDist: 28 }
          ]
        },
        right: {
          pts: [[184, 112], [314, 112], [154, 42]],
          corners: [
            { label: '㉤', arcR: 14, labelDist: 26 },
            { label: '㉥', arcR: 24, labelDist: 44 },
            { label: '㉣', arcR: 16, labelDist: 30 }
          ]
        }
      }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_09_DUAL_TRIANGLES',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_096.defaultParams,
    variationParams: perImageParams.IMG_096.variationParams,
    perImageParams,
    render(params, PT) {
      const w = params.w || 320;
      const h = params.h || 145;
      let body = '';
      body += drawTri(params.left.pts, params.left.corners, PT);
      body += drawTri(params.right.pts, params.right.corners, PT);
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Single angle defined by baseDeg (ray 1 direction in math deg) and spreadDeg (CCW sweep to ray 2)
  function renderSingleAngle(params, PT) {
    const baseDeg = params.baseDeg !== undefined ? params.baseDeg : 0;
    const spreadDeg = params.spreadDeg !== undefined ? params.spreadDeg : 60;
    const rayLen = params.rayLen || 110;
    const arcR = params.arcR || (spreadDeg < 35 ? 28 : 22);
    const arcColor = params.arcColor || '#d91b8a';

    const p0 = [0, 0];
    const p1 = PT.polar(0, 0, rayLen, baseDeg);
    const p2 = PT.polar(0, 0, rayLen, baseDeg + spreadDeg);

    const xs = [p0[0], p1[0], p2[0]];
    const ys = [p0[1], p1[1], p2[1]];
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);

    const pad = 22;
    const w = Math.max(150, maxX - minX + pad * 2);
    const h = Math.max(110, maxY - minY + pad * 2);
    const ox = (w - (maxX - minX)) / 2 - minX;
    const oy = (h - (maxY - minY)) / 2 - minY;

    const vx = ox, vy = oy;
    const e1 = [ox + p1[0], oy + p1[1]];
    const e2 = [ox + p2[0], oy + p2[1]];

    let body = '';
    body += PT.angleArc(vx, vy, arcR, baseDeg, baseDeg + spreadDeg, { stroke: arcColor, strokeWidth: 2 });
    body += PT.line(vx, vy, e1[0], e1[1], { stroke: '#111827', strokeWidth: 2.4 });
    body += PT.line(vx, vy, e2[0], e2[1], { stroke: '#111827', strokeWidth: 2.4 });

    if (params.label) {
      const midDeg = baseDeg + spreadDeg / 2;
      const lp = PT.polar(vx, vy, arcR + 18, midDeg);
      body += PT.haloText(lp[0], lp[1], params.label, { size: 14, weight: '600', haloWidth: 3.5 });
    }
    return PT.svgWrap(w, h, body);
  }

  const specs = {
    IMG_015: [42, 75, 42, 65],
    IMG_016: [62, 25, 62, 35],
    IMG_017: [-25, 110, -25, 100],
    IMG_018: [5, 90, 5, 95],
    IMG_019: [15, 35, 15, 45],
    IMG_027: [0, 115, 0, 125],
    IMG_028: [-148, 45, -148, 55],   // Fixed orientation: vertex at top-right, opening down-left
    IMG_047: [0, 95, 0, 105],
    IMG_048: [0, 125, 0, 135],
    IMG_056: [0, 55, 0, 50],
    IMG_057: [0, 80, 0, 75],
    IMG_058: [0, 20, 0, 25],
    IMG_059: [0, 80, 0, 75],
    IMG_060: [0, 100, 0, 105],
    IMG_073: [0, 95, 0, 105],
    IMG_084: [0, 50, 0, 45],
    IMG_085: [180, 15, 180, 20],
    IMG_086: [0, 90, 0, 85],
    IMG_087: [50, 130, 45, 135],
    IMG_088: [-25, 25, -30, 30],
    IMG_089: [0, 60, 0, 65],
    IMG_097: [0, 140, 0, 135],
    IMG_098: [0, 50, 0, 55],
    IMG_099: [180, 85, 180, 80],
    IMG_100: [0, 50, 0, 60],
    IMG_101: [0, 90, 0, 90],
    IMG_102: [-15, 45, -15, 50],
    IMG_103: [0, 100, 0, 105],
    IMG_104: [-115, 50, -115, 55],
    IMG_105: [155, 12, 155, 18],
    IMG_106: [70, 140, 65, 135]
  };

  const perImageParams = {};
  for (const [id, s] of Object.entries(specs)) {
    perImageParams[id] = {
      defaultParams: { baseDeg: s[0], spreadDeg: s[1], rayLen: 112 },
      variationParams: { baseDeg: s[2], spreadDeg: s[3], rayLen: 112, arcColor: '#0284c7' }
    };
  }
  perImageParams.IMG_101.variationParams = { baseDeg: 10, spreadDeg: 90, rayLen: 112, arcColor: '#0284c7' };

  const tpl = {
    id: 'TPL_G4_B1_10_SINGLE_ANGLE',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_015.defaultParams,
    variationParams: perImageParams.IMG_015.variationParams,
    perImageParams,
    render: renderSingleAngle
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const perImageParams = {
    // IMG_061: combined 30° + 90° sharing a vertical ray
    IMG_061: {
      defaultParams: { mode: 'adjacent', leftDeg: 30, rightDeg: 90 },
      variationParams: { mode: 'adjacent', leftDeg: 40, rightDeg: 90 }
    },
    // IMG_095: separate 120° and 50°
    IMG_095: {
      defaultParams: { mode: 'pair', deg1: 120, deg2: 50 },
      variationParams: { mode: 'pair', deg1: 110, deg2: 45 }
    },
    // IMG_109: separate 125° and 30°
    IMG_109: {
      defaultParams: { mode: 'pair', deg1: 125, deg2: 30 },
      variationParams: { mode: 'pair', deg1: 130, deg2: 35 }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_11_DUAL_ANGLES',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_061.defaultParams,
    variationParams: perImageParams.IMG_061.variationParams,
    perImageParams,
    render(params, PT) {
      if (params.mode === 'adjacent') {
        const w = 230, h = 155;
        const vx = 105, vy = 132, L = 92;
        const d1 = params.leftDeg || 30;
        const pRight = PT.polar(vx, vy, L, 0);
        const pUp = PT.polar(vx, vy, L, 90);
        const pLeft = PT.polar(vx, vy, L, 90 + d1);
        let body = '';
        body += PT.rightAngleMark(vx, vy, 0, 90, 14, { strokeWidth: 1.5 });
        body += PT.angleArc(vx, vy, 28, 90, 90 + d1, { stroke: '#111827', strokeWidth: 1.5 });
        body += PT.line(vx, vy, pRight[0], pRight[1], { strokeWidth: 2 });
        body += PT.line(vx, vy, pUp[0], pUp[1], { strokeWidth: 2 });
        body += PT.line(vx, vy, pLeft[0], pLeft[1], { strokeWidth: 2 });
        const lp = PT.polar(vx, vy, 48, 90 + d1 / 2);
        body += PT.haloText(lp[0], lp[1], `${d1}°`, { size: 13.5, weight: '600', haloWidth: 3.5 });
        return PT.svgWrap(w, h, body);
      } else {
        const w = 310, h = 120;
        const d1 = params.deg1 || 120;
        const d2 = params.deg2 || 50;
        const L = 72;
        let body = '';
        // Left angle
        const v1x = 68, v1y = 98;
        const a1 = PT.polar(v1x, v1y, L, 0);
        const a2 = PT.polar(v1x, v1y, L, d1);
        body += PT.angleArc(v1x, v1y, 20, 0, d1, { stroke: '#111827', strokeWidth: 1.5 });
        body += PT.line(v1x, v1y, a1[0], a1[1], { strokeWidth: 2 });
        body += PT.line(v1x, v1y, a2[0], a2[1], { strokeWidth: 2 });
        const lp1 = PT.polar(v1x, v1y, 38, d1 / 2);
        body += PT.haloText(lp1[0], lp1[1], `${d1}°`, { size: 14, weight: '600', haloWidth: 3.5 });

        // Right angle
        const v2x = 198, v2y = 98;
        const b1 = PT.polar(v2x, v2y, L, 0);
        const b2 = PT.polar(v2x, v2y, L, d2);
        body += PT.angleArc(v2x, v2y, 22, 0, d2, { stroke: '#111827', strokeWidth: 1.5 });
        body += PT.line(v2x, v2y, b1[0], b1[1], { strokeWidth: 2 });
        body += PT.line(v2x, v2y, b2[0], b2[1], { strokeWidth: 2 });
        const lp2 = PT.polar(v2x, v2y, 44, d2 / 2);
        body += PT.haloText(lp2[0], lp2[1], `${d2}°`, { size: 14, weight: '600', haloWidth: 3.5 });
        return PT.svgWrap(w, h, body);
      }
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Protractor with angle rays (supports both correct center placement and intentional misalignment distractors)
  function renderProtractorAngle(params, PT) {
    const w = 310, h = 175;
    const cx = 155, cy = 148, R = 122;
    let body = PT.protractor(cx, cy, R);

    const vx = cx + (params.vxOff || 0);
    const vy = cy + (params.vyOff || 0);
    const r1Deg = params.ray1Deg !== undefined ? params.ray1Deg : 0;
    const r2Deg = params.ray2Deg !== undefined ? params.ray2Deg : 45;
    const L1 = params.len1 || 140;
    const L2 = params.len2 || 140;

    const e1 = PT.polar(vx, vy, L1, r1Deg);
    const e2 = PT.polar(vx, vy, L2, r2Deg);

    if (params.showArc !== false) {
      const s = Math.min(r1Deg, r2Deg);
      const e = Math.max(r1Deg, r2Deg);
      const sweep = ((e - s) % 360 + 360) % 360;
      const startA = sweep <= 180 ? s : e;
      const endA = sweep <= 180 ? e : s + 360;
      body += PT.angleArc(vx, vy, params.arcR || 22, startA, endA, { stroke: '#d91b8a', strokeWidth: 2 });
    }

    body += PT.line(vx, vy, e1[0], e1[1], { stroke: '#111827', strokeWidth: 2.3 });
    body += PT.line(vx, vy, e2[0], e2[1], { stroke: '#111827', strokeWidth: 2.3 });
    body += PT.protractor(cx, cy, R, { labelsOnly: true });

    return PT.svgWrap(w, h, body);
  }

  const perImageParams = {
    // Q: 각도기를 이용하여 각을 바르게 잰 것 (ans=① IMG_022)
    IMG_022: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 45, len1: 138, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 55, len1: 138, len2: 142 }
    },
    IMG_023: {
      defaultParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 27, len1: 256, len2: 230 },
      variationParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 32, len1: 256, len2: 225 }
    },
    IMG_024: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 48, ray2Deg: 132, len1: 142, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 40, ray2Deg: 140, len1: 142, len2: 142 }
    },
    IMG_025: {
      defaultParams: { vxOff: 122, vyOff: -120, ray1Deg: 180, ray2Deg: 225, len1: 130, len2: 175, showArc: false },
      variationParams: { vxOff: 118, vyOff: -115, ray1Deg: 180, ray2Deg: 230, len1: 125, len2: 170, showArc: false }
    },
    IMG_026: {
      defaultParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 45, len1: 180, len2: 165 },
      variationParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 50, len1: 180, len2: 160 }
    },
    // IMG_029: 90° right angle on protractor
    IMG_029: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 90, len1: 136, len2: 136 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 80, len1: 136, len2: 136 }
    },
    // Q: 60°를 바르게 그린 것 (IMG_049..053)
    IMG_049: {
      defaultParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 28, len1: 256, len2: 230 },
      variationParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 34, len1: 256, len2: 220 }
    },
    IMG_050: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 50, ray2Deg: 130, len1: 142, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 45, ray2Deg: 135, len1: 142, len2: 142 }
    },
    IMG_051: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 60, len1: 138, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 70, len1: 138, len2: 142 }
    },
    IMG_052: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 180, ray2Deg: 55, len1: 138, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 180, ray2Deg: 50, len1: 138, len2: 142 }
    },
    IMG_053: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 50, ray2Deg: 120, len1: 142, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 45, ray2Deg: 115, len1: 142, len2: 142 }
    },
    // Q: 각도기를 이용하여 각도를 바르게 잰 것에 ○표 (IMG_076..078, ans=3rd IMG_078)
    IMG_076: {
      defaultParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 30, len1: 256, len2: 225 },
      variationParams: { vxOff: -122, vyOff: 0, ray1Deg: 0, ray2Deg: 35, len1: 256, len2: 220 }
    },
    IMG_077: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 30, ray2Deg: 120, len1: 142, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 25, ray2Deg: 115, len1: 142, len2: 142 }
    },
    IMG_078: {
      defaultParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 65, len1: 138, len2: 142 },
      variationParams: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: 75, len1: 138, len2: 142 }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_12_PROTRACTOR_ANGLE',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_022.defaultParams,
    variationParams: perImageParams.IMG_022.variationParams,
    perImageParams,
    render: renderProtractorAngle
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_13_PROTRACTOR_RAYS',
    img_ids: ['IMG_063'],
    strategy: 'STD',
    defaultParams: {
      centerLabel: 'ㅇ',
      rays: [
        { deg: 150, label: 'ㄱ' },
        { deg: 120, label: 'ㄴ' },
        { deg: 90,  label: 'ㄷ' },
        { deg: 60,  label: 'ㄹ' },
        { deg: 30,  label: 'ㅁ' },
        { deg: 0,   label: 'ㅂ' }
      ]
    },
    variationParams: {
      centerLabel: 'ㅇ',
      rays: [
        { deg: 160, label: 'ㄱ' },
        { deg: 130, label: 'ㄴ' },
        { deg: 90,  label: 'ㄷ' },
        { deg: 50,  label: 'ㄹ' },
        { deg: 20,  label: 'ㅁ' },
        { deg: 0,   label: 'ㅂ' }
      ]
    },
    perImageParams: {
      IMG_063: {
        defaultParams: {
          centerLabel: 'ㅇ',
          rays: [
            { deg: 150, label: 'ㄱ' },
            { deg: 120, label: 'ㄴ' },
            { deg: 90,  label: 'ㄷ' },
            { deg: 60,  label: 'ㄹ' },
            { deg: 30,  label: 'ㅁ' },
            { deg: 0,   label: 'ㅂ' }
          ]
        },
        variationParams: {
          centerLabel: 'ㅇ',
          rays: [
            { deg: 160, label: 'ㄱ' },
            { deg: 130, label: 'ㄴ' },
            { deg: 90,  label: 'ㄷ' },
            { deg: 50,  label: 'ㄹ' },
            { deg: 20,  label: 'ㅁ' },
            { deg: 0,   label: 'ㅂ' }
          ]
        }
      }
    },
    render(params, PT) {
      const w = 320, h = 195;
      const cx = 160, cy = 158, R = 114;
      let body = PT.protractor(cx, cy, R);
      const rays = params.rays || [];
      for (const ray of rays) {
        const pEnd = PT.polar(cx, cy, R + 18, ray.deg);
        const pLbl = PT.polar(cx, cy, R + 30, ray.deg);
        body += PT.line(cx, cy, pEnd[0], pEnd[1], { stroke: '#111827', strokeWidth: 1.8 });
        body += PT.haloText(pLbl[0], pLbl[1], ray.label, { size: 13, weight: '700', haloWidth: 3 });
      }
      body += PT.protractor(cx, cy, R, { labelsOnly: true });
      body += PT.haloText(cx, cy + 24, params.centerLabel || 'ㅇ', { size: 13, weight: '700', haloWidth: 3 });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_14_SET_SQUARES',
    img_ids: ['IMG_042'],
    strategy: 'STD',
    defaultParams: { topLeftDeg: 30, topRightDeg: 30, bottomRightDeg: 60 },
    variationParams: { topLeftDeg: 45, topRightDeg: 30, bottomRightDeg: 60 },
    perImageParams: {
      IMG_042: {
        defaultParams: { topLeftDeg: 30, topRightDeg: 30, bottomRightDeg: 60 },
        variationParams: { topLeftDeg: 45, topRightDeg: 30, bottomRightDeg: 60 }
      }
    },
    render(params, PT) {
      const w = 280, h = 200;
      const topLeftDeg = params.topLeftDeg || 30;
      const pivot = [60, 112];
      const aRad = PT.deg2rad(topLeftDeg);
      const bRad = PT.deg2rad(params.topRightDeg);
      const leftHyp = 112;
      const rightBase = 56;
      const rightHyp = rightBase / Math.cos(bRad);
      const tri1 = [pivot, [pivot[0] + leftHyp, pivot[1]], [pivot[0] + leftHyp * Math.cos(aRad), pivot[1] + leftHyp * Math.sin(aRad)]];
      const tri2 = [pivot, [pivot[0] + rightBase, pivot[1]], [pivot[0] + rightHyp * Math.cos(bRad), pivot[1] - rightHyp * Math.sin(bRad)]];

      let body = '';
      // Left set square
      body += PT.polygon(tri1, { fill: '#e0f2fe', stroke: '#334155', strokeWidth: 1.5 });
      // Right set square
      body += PT.polygon(tri2, { fill: '#f1f5f9', stroke: '#334155', strokeWidth: 1.5 });

      // Both marked angles share the same vertex and the same baseline ray.
      body += PT.angleArc(pivot[0], pivot[1], 22, -topLeftDeg, 0, { stroke: '#111827', strokeWidth: 1.4 });
      body += PT.haloText(pivot[0] + 39 * Math.cos(aRad / 2), pivot[1] + 39 * Math.sin(aRad / 2), `${topLeftDeg}°`, { size: 13.5, weight: '600' });

      body += PT.angleArc(pivot[0], pivot[1], 22, 0, params.topRightDeg, { stroke: '#111827', strokeWidth: 1.4 });
      body += PT.haloText(pivot[0] + 34 * Math.cos(bRad / 2), pivot[1] - 34 * Math.sin(bRad / 2), `${params.topRightDeg}°`, { size: 13.5, weight: '600' });

      if (params.askSum) {
        body += PT.angleArc(pivot[0], pivot[1], 25, -topLeftDeg, 0, { stroke: '#d91b8a', strokeWidth: 2.0 });
        body += PT.angleArc(pivot[0], pivot[1], 25, 0, params.topRightDeg, { stroke: '#d91b8a', strokeWidth: 2.0 });
      } else {
        body += PT.angleArc(pivot[0], pivot[1], 25, -topLeftDeg, params.topRightDeg, { stroke: '#d91b8a', strokeWidth: 1.9 });
        body += PT.rect(110, 154, 42, 26, { fill: '#ffffff', stroke: '#111827', strokeWidth: 1.3, rx: 3 });
        body += PT.curvedArrow(160, 148, 142, 156, 138, 168, { strokeWidth: 1.3, headSize: 6 });
      }

      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  function renderClock(params, PT) {
    const w = 180, h = 180;
    const cx = 90, cy = 90, R = 76;
    const rimColor = params.rimColor || '#f97316';
    const hour = params.hour !== undefined ? params.hour : 3;
    const minute = params.minute !== undefined ? params.minute : 0;

    let body = '';
    body += PT.circle(cx, cy, R, { fill: rimColor, stroke: '#c2410c', strokeWidth: 2 });
    body += PT.circle(cx, cy, R - 8, { fill: '#ffffff', stroke: '#fdba74', strokeWidth: 1.5 });

    // 60 minute ticks
    for (let i = 0; i < 60; i++) {
      const deg = 90 - i * 6;
      const isMajor = i % 5 === 0;
      const r1 = R - (isMajor ? 16 : 13);
      const r2 = R - 9;
      const p1 = PT.polar(cx, cy, r1, deg);
      const p2 = PT.polar(cx, cy, r2, deg);
      body += PT.line(p1[0], p1[1], p2[0], p2[1], {
        stroke: isMajor ? '#1e293b' : '#64748b',
        strokeWidth: isMajor ? 1.8 : 0.9
      });
    }

    // Hour numbers 1..12 (placed cleanly at R - 24)
    for (let n = 1; n <= 12; n++) {
      const deg = 90 - n * 30;
      const p = PT.polar(cx, cy, R - 24, deg);
      body += PT.haloText(p[0], p[1], String(n), { size: 12, weight: '700', fill: '#1e293b', haloWidth: 0 });
    }

    // Hands sized cleanly inside number ring (no text overlap)
    const minDeg = 90 - minute * 6;
    const hourDeg = 90 - ((hour % 12) * 30 + (params.exactHourHand ? 0 : minute * 0.5));

    const pMin = PT.polar(cx, cy, R - 34, minDeg);
    const pHour = PT.polar(cx, cy, R - 45, hourDeg);

    body += PT.line(cx, cy, pMin[0], pMin[1], { stroke: '#ef4444', strokeWidth: 3.0 });
    body += PT.line(cx, cy, pHour[0], pHour[1], { stroke: '#16a34a', strokeWidth: 4.2 });
    body += PT.circle(cx, cy, 5, { fill: '#facc15', stroke: '#ca8a04', strokeWidth: 1.2 });

    return PT.svgWrap(w, h, body);
  }

  const perImageParams = {
    IMG_064: { defaultParams: { hour: 6, minute: 0 }, variationParams: { hour: 6, minute: 0, rimColor: '#0284c7' } },
    IMG_065: { defaultParams: { hour: 2, minute: 0 }, variationParams: { hour: 10, minute: 0, rimColor: '#0284c7' } },
    IMG_066: { defaultParams: { hour: 4, minute: 0 }, variationParams: { hour: 8, minute: 0, rimColor: '#0284c7' } },
    IMG_067: { defaultParams: { hour: 1, minute: 0 }, variationParams: { hour: 11, minute: 0, rimColor: '#0284c7' } },
    IMG_068: { defaultParams: { hour: 3, minute: 0 }, variationParams: { hour: 9, minute: 0, rimColor: '#0284c7' } },
    IMG_092: { defaultParams: { hour: 6, minute: 10, exactHourHand: true }, variationParams: { hour: 5, minute: 10, exactHourHand: true, rimColor: '#0284c7' } },
    IMG_093: { defaultParams: { hour: 5, minute: 45 }, variationParams: { hour: 4, minute: 45, rimColor: '#0284c7' } },
    IMG_094: { defaultParams: { hour: 1, minute: 30 }, variationParams: { hour: 2, minute: 30, rimColor: '#0284c7' } }
  };

  const tpl = {
    id: 'TPL_G4_B1_15_ANALOG_CLOCK',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_066.defaultParams,
    variationParams: perImageParams.IMG_066.variationParams,
    perImageParams,
    render: renderClock
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Strategy B: Clean geometric house outline replacing traditional hanok roof illustration (IMG_014)
  const tpl = {
    id: 'TPL_G4_B1_16_ROOF_GEOM',
    img_ids: ['IMG_014'],
    strategy: 'B',
    defaultParams: { roofDeg: 110 },
    variationParams: { roofDeg: 120 },
    perImageParams: {
      IMG_014: {
        defaultParams: { roofDeg: 110 },
        variationParams: { roofDeg: 120 }
      }
    },
    render(params, PT) {
      const w = 270, h = 175;
      const apexX = 135, apexY = 26;
      const halfDeg = (params.roofDeg || 110) / 2;
      const slopeLen = 115;
      const leftEave = PT.polar(apexX, apexY, slopeLen, -90 - halfDeg);
      const rightEave = PT.polar(apexX, apexY, slopeLen, -90 + halfDeg);

      let body = '';
      // Minimalist geometric house base (untextured clean lines)
      const wallL = leftEave[0] + 18;
      const wallR = rightEave[0] - 18;
      const wallTop = leftEave[1];
      const wallBot = 158;
      body += PT.rect(wallL, wallTop, wallR - wallL, wallBot - wallTop, {
        fill: '#f8fafc', stroke: '#94a3b8', strokeWidth: 1.5
      });
      // Simple geometric door & windows
      body += PT.rect(apexX - 16, wallBot - 38, 32, 38, { fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1.2 });

      // Roof triangle fill
      body += PT.polygon([[apexX, apexY], leftEave, rightEave], {
        fill: '#e0f2fe', stroke: '#64748b', strokeWidth: 1.5
      });

      // Bold angle rays & magenta angle arc at roof apex
      body += PT.angleArc(apexX, apexY, 24, -90 - halfDeg, -90 + halfDeg, { stroke: '#d91b8a', strokeWidth: 2.2 });
      body += PT.line(apexX, apexY, leftEave[0], leftEave[1], { stroke: '#111827', strokeWidth: 2.6 });
      body += PT.line(apexX, apexY, rightEave[0], rightEave[1], { stroke: '#111827', strokeWidth: 2.6 });

      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Strategy B: Minimalist geometric support frame (IMG_020 A-frame, IMG_021 inclined beam)
  const perImageParams = {
    IMG_020: {
      defaultParams: { mode: 'aframe', angleDeg: 35 },
      variationParams: { mode: 'aframe', angleDeg: 45 }
    },
    IMG_021: {
      defaultParams: { mode: 'beam', angleDeg: 25 },
      variationParams: { mode: 'beam', angleDeg: 35 }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_17_SUPPORT_FRAME',
    img_ids: ['IMG_020', 'IMG_021'],
    strategy: 'B',
    defaultParams: perImageParams.IMG_020.defaultParams,
    variationParams: perImageParams.IMG_020.variationParams,
    perImageParams,
    render(params, PT) {
      const w = 260, h = 175;
      let body = '';
      if (params.mode === 'aframe') {
        const apexX = 92, apexY = 30;
        const half = (params.angleDeg || 35) / 2;
        const legLen = 124;
        const leftLeg = PT.polar(apexX, apexY, legLen, -90 - half);
        const rightLeg = PT.polar(apexX, apexY, legLen, -90 + half);
        // Subtle geometric top bar & back support
        body += PT.line(apexX, apexY, 212, 36, { stroke: '#94a3b8', strokeWidth: 2 });
        const bL = PT.polar(212, 36, 118, -90 - half);
        const bR = PT.polar(212, 36, 118, -90 + half);
        body += PT.line(212, 36, bL[0], bL[1], { stroke: '#94a3b8', strokeWidth: 1.8 });
        body += PT.line(212, 36, bR[0], bR[1], { stroke: '#94a3b8', strokeWidth: 1.8 });
        body += PT.line(leftLeg[0] + 8, leftLeg[1] - 32, rightLeg[0] - 8, rightLeg[1] - 32, { stroke: '#cbd5e1', strokeWidth: 1.5 });

        // Highlighted angle
        body += PT.angleArc(apexX, apexY, 28, -90 - half, -90 + half, { stroke: '#d91b8a', strokeWidth: 2.2 });
        body += PT.line(apexX, apexY, leftLeg[0], leftLeg[1], { stroke: '#111827', strokeWidth: 2.6 });
        body += PT.line(apexX, apexY, rightLeg[0], rightLeg[1], { stroke: '#111827', strokeWidth: 2.6 });
      } else {
        const vx = 30, vy = 148;
        const deg = params.angleDeg || 25;
        const beamLen = 210;
        const pEnd = PT.polar(vx, vy, beamLen, deg);
        const midX = 132;
        const midY = vy - (midX - vx) * Math.tan(PT.deg2rad(deg));
        // Clean geometric fulcrum triangle + ground line
        body += PT.polygon([[midX, midY], [midX - 14, vy], [midX + 14, vy]], {
          fill: '#e2e8f0', stroke: '#64748b', strokeWidth: 1.5
        });
        body += PT.line(vx, vy, 236, vy, { stroke: '#94a3b8', strokeWidth: 1.5, dash: '4,3' });

        // Highlighted angle rays & arc
        body += PT.angleArc(vx, vy, 34, 0, deg, { stroke: '#d91b8a', strokeWidth: 2.2 });
        body += PT.line(vx, vy, 132, vy, { stroke: '#111827', strokeWidth: 2.6 });
        body += PT.line(vx, vy, pEnd[0], pEnd[1], { stroke: '#111827', strokeWidth: 2.6 });
      }
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Strategy B: Minimalist geometric hinged plates replacing book illustrations (IMG_037..041)
  function renderHingedPlates(params, PT) {
    const w = 180, h = 150;
    const baseDeg = params.baseDeg !== undefined ? params.baseDeg : 0;
    const spreadDeg = params.spreadDeg !== undefined ? params.spreadDeg : 60;
    const len = 82;
    const thick = 8;

    // Auto-center vertex + two plates
    const p1 = PT.polar(0, 0, len, baseDeg);
    const p2 = PT.polar(0, 0, len, baseDeg + spreadDeg);
    const xs = [0, p1[0], p2[0]];
    const ys = [0, p1[1], p2[1]];
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const vx = (w - (maxX - minX)) / 2 - minX;
    const vy = (h - (maxY - minY)) / 2 - minY;

    function platePoly(deg, side) {
      const nDeg = deg + side * 90;
      const e = PT.polar(vx, vy, len, deg);
      const o1 = PT.polar(vx, vy, thick, nDeg);
      const o2 = PT.polar(e[0], e[1], thick, nDeg);
      return [[vx, vy], e, o2, o1];
    }

    const plateColor = params.color || '#fed7aa';
    const plateStroke = params.stroke || '#c2410c';

    let body = '';
    body += PT.polygon(platePoly(baseDeg, -1), { fill: plateColor, stroke: plateStroke, strokeWidth: 1.4 });
    body += PT.polygon(platePoly(baseDeg + spreadDeg, 1), { fill: plateColor, stroke: plateStroke, strokeWidth: 1.4 });
    body += PT.angleArc(vx, vy, 24, baseDeg, baseDeg + spreadDeg, { stroke: '#d91b8a', strokeWidth: 2 });
    const e1 = PT.polar(vx, vy, len, baseDeg);
    const e2 = PT.polar(vx, vy, len, baseDeg + spreadDeg);
    body += PT.line(vx, vy, e1[0], e1[1], { stroke: '#111827', strokeWidth: 2.2 });
    body += PT.line(vx, vy, e2[0], e2[1], { stroke: '#111827', strokeWidth: 2.2 });
    body += PT.circle(vx, vy, 4, { fill: '#111827', stroke: '#ffffff', strokeWidth: 1 });

    return PT.svgWrap(w, h, body);
  }

  const perImageParams = {
    IMG_037: { defaultParams: { baseDeg: 70, spreadDeg: 35 }, variationParams: { baseDeg: 70, spreadDeg: 30, color: '#bae6fd', stroke: '#0369a1' } },
    IMG_038: { defaultParams: { baseDeg: 0, spreadDeg: 45 }, variationParams: { baseDeg: 0, spreadDeg: 50, color: '#bae6fd', stroke: '#0369a1' } },
    IMG_039: { defaultParams: { baseDeg: 0, spreadDeg: 90 }, variationParams: { baseDeg: 0, spreadDeg: 85, color: '#bae6fd', stroke: '#0369a1' } },
    IMG_040: { defaultParams: { baseDeg: 0, spreadDeg: 70 }, variationParams: { baseDeg: 0, spreadDeg: 65, color: '#bae6fd', stroke: '#0369a1' } },
    IMG_041: { defaultParams: { baseDeg: 0, spreadDeg: 135 }, variationParams: { baseDeg: 0, spreadDeg: 145, color: '#bae6fd', stroke: '#0369a1' } }
  };

  const tpl = {
    id: 'TPL_G4_B1_18_HINGED_PLATES',
    img_ids: Object.keys(perImageParams),
    strategy: 'B',
    defaultParams: perImageParams.IMG_038.defaultParams,
    variationParams: perImageParams.IMG_038.variationParams,
    perImageParams,
    render: renderHingedPlates
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Strategy B: Minimalist geometric circular sector replacing umbrella/pizza/fan illustrations
  function renderSector(params, PT) {
    const w = 220, h = 165;
    const baseDeg = params.baseDeg !== undefined ? params.baseDeg : 60;
    const spreadDeg = params.spreadDeg !== undefined ? params.spreadDeg : 60;
    const R = params.radius || 105;
    const ribs = params.ribs || 0;
    const fill = params.fill || '#fef3c7';
    const rimStroke = params.rimStroke || '#b45309';

    // Auto-center sector bounding box
    const pts = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
      pts.push(PT.polar(0, 0, R, baseDeg + (spreadDeg * i) / 12));
    }
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs);
    const minY = Math.min(...ys), maxY = Math.max(...ys);
    const vx = (w - (maxX - minX)) / 2 - minX;
    const vy = (h - (maxY - minY)) / 2 - minY;

    let body = '';
    // Sector wedge
    body += PT.angleArc(vx, vy, R, baseDeg, baseDeg + spreadDeg, {
      fill,
      stroke: rimStroke,
      strokeWidth: 1.4
    });

    // Optional geometric radial ribs (clean vector lines, no decorative illustration)
    if (ribs > 1) {
      for (let i = 1; i < ribs; i++) {
        const d = baseDeg + (spreadDeg * i) / ribs;
        const p = PT.polar(vx, vy, R, d);
        body += PT.line(vx, vy, p[0], p[1], { stroke: rimStroke, strokeWidth: 0.7, dash: '2,2' });
      }
    }

    // Inner angle arc + bold boundary rays
    body += PT.angleArc(vx, vy, 24, baseDeg, baseDeg + spreadDeg, { stroke: '#d91b8a', strokeWidth: 2.2 });
    const e1 = PT.polar(vx, vy, R + 8, baseDeg);
    const e2 = PT.polar(vx, vy, R + 8, baseDeg + spreadDeg);
    body += PT.line(vx, vy, e1[0], e1[1], { stroke: '#111827', strokeWidth: 2.4 });
    body += PT.line(vx, vy, e2[0], e2[1], { stroke: '#111827', strokeWidth: 2.4 });
    body += PT.circle(vx, vy, 3.5, { fill: '#111827', stroke: 'none' });

    return PT.svgWrap(w, h, body);
  }

  const perImageParams = {
    IMG_074: { // Umbrella 40° -> horizontal sector
      defaultParams: { baseDeg: -20, spreadDeg: 40, radius: 118, ribs: 4, fill: '#fef9c3', rimStroke: '#ca8a04' },
      variationParams: { baseDeg: -25, spreadDeg: 50, radius: 118, ribs: 4, fill: '#e0f2fe', rimStroke: '#0284c7' }
    },
    IMG_075: { // Pizza slice 45° -> downward sector
      defaultParams: { baseDeg: -112.5, spreadDeg: 45, radius: 112, ribs: 0, fill: '#ffedd5', rimStroke: '#ea580c' },
      variationParams: { baseDeg: -120, spreadDeg: 60, radius: 112, ribs: 0, fill: '#dcfce7', rimStroke: '#16a34a' }
    },
    IMG_079: { // Fan ① ~55°
      defaultParams: { baseDeg: 62.5, spreadDeg: 55, radius: 108, ribs: 6, fill: '#fef3c7', rimStroke: '#b45309' },
      variationParams: { baseDeg: 65, spreadDeg: 50, radius: 108, ribs: 6, fill: '#e0e7ff', rimStroke: '#4338ca' }
    },
    IMG_080: { // Fan ② ~35°
      defaultParams: { baseDeg: 72.5, spreadDeg: 35, radius: 108, ribs: 5, fill: '#fef3c7', rimStroke: '#b45309' },
      variationParams: { baseDeg: 70, spreadDeg: 40, radius: 108, ribs: 5, fill: '#e0e7ff', rimStroke: '#4338ca' }
    },
    IMG_081: { // Fan ③ ~140° (widest, ans=③)
      defaultParams: { baseDeg: 10, spreadDeg: 140, radius: 96, ribs: 9, fill: '#fef3c7', rimStroke: '#b45309' },
      variationParams: { baseDeg: 15, spreadDeg: 130, radius: 96, ribs: 9, fill: '#e0e7ff', rimStroke: '#4338ca' }
    },
    IMG_082: { // Fan ④ ~85°
      defaultParams: { baseDeg: 42.5, spreadDeg: 85, radius: 105, ribs: 7, fill: '#fef3c7', rimStroke: '#b45309' },
      variationParams: { baseDeg: 45, spreadDeg: 80, radius: 105, ribs: 7, fill: '#e0e7ff', rimStroke: '#4338ca' }
    },
    IMG_083: { // Fan ⑤ ~65°
      defaultParams: { baseDeg: 57.5, spreadDeg: 65, radius: 108, ribs: 6, fill: '#fef3c7', rimStroke: '#b45309' },
      variationParams: { baseDeg: 55, spreadDeg: 70, radius: 108, ribs: 6, fill: '#e0e7ff', rimStroke: '#4338ca' }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_19_SECTOR_ANGLE',
    img_ids: Object.keys(perImageParams),
    strategy: 'B',
    defaultParams: perImageParams.IMG_074.defaultParams,
    variationParams: perImageParams.IMG_074.variationParams,
    perImageParams,
    render: renderSector
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const tpl = {
    id: 'TPL_G4_B1_20_TAPE_LENGTH',
    img_ids: ['IMG_111'],
    strategy: 'STD',
    defaultParams: { lengthLabel: '180 cm', color: '#a7f3d0', stroke: '#047857' },
    variationParams: { lengthLabel: '240 cm', color: '#bae6fd', stroke: '#0369a1' },
    perImageParams: {
      IMG_111: {
        defaultParams: { lengthLabel: '180 cm', color: '#a7f3d0', stroke: '#047857' },
        variationParams: { lengthLabel: '240 cm', color: '#bae6fd', stroke: '#0369a1' }
      }
    },
    render(params, PT) {
      const w = 310, h = 92;
      const x = 24, y = 20, rw = 262, rh = 24;
      let body = '';
      body += PT.rect(x, y, rw, rh, { fill: params.color || '#a7f3d0', stroke: params.stroke || '#047857', strokeWidth: 1.5 });
      // Outward curved dashed dimension arc below tape
      body += `<path d="M ${x} ${y + rh + 4} Q ${x + rw / 2} ${y + rh + 32} ${x + rw} ${y + rh + 4}" fill="none" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,3"/>`;
      body += PT.haloText(x + rw / 2, y + rh + 22, params.lengthLabel || '180 cm', {
        size: 14,
        weight: '600',
        fill: '#111827',
        haloWidth: 4
      });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  const SEG_MAP = {
    '0': [1, 1, 1, 1, 1, 1, 0],
    '1': [0, 1, 1, 0, 0, 0, 0],
    '2': [1, 1, 0, 1, 1, 0, 1],
    '3': [1, 1, 1, 1, 0, 0, 1],
    '4': [0, 1, 1, 0, 0, 1, 1],
    '5': [1, 0, 1, 1, 0, 1, 1],
    '6': [1, 0, 1, 1, 1, 1, 1],
    '7': [1, 1, 1, 0, 0, 0, 0],
    '8': [1, 1, 1, 1, 1, 1, 1],
    '9': [1, 1, 1, 1, 0, 1, 1]
  };

  function drawSevenSeg(x, y, w, h, digit, onColor, PT) {
    const t = 6;
    const g = 2;
    const midY = y + h / 2;
    const segs = [
      [[x + g + t, y], [x + w - g - t, y], [x + w - g - t / 2, y + t / 2], [x + w - g - t, y + t], [x + g + t, y + t], [x + g + t / 2, y + t / 2]],
      [[x + w - t, y + g + t], [x + w - t / 2, y + g + t / 2], [x + w, y + g + t], [x + w, midY - g - t / 2], [x + w - t / 2, midY - g], [x + w - t, midY - g - t / 2]],
      [[x + w - t, midY + g + t / 2], [x + w - t / 2, midY + g], [x + w, midY + g + t / 2], [x + w, y + h - g - t], [x + w - t / 2, y + h - g - t / 2], [x + w - t, y + h - g - t]],
      [[x + g + t, y + h - t], [x + w - g - t, y + h - t], [x + w - g - t / 2, y + h - t / 2], [x + w - g - t, y + h], [x + g + t, y + h], [x + g + t / 2, y + h - t / 2]],
      [[x, midY + g + t / 2], [x + t / 2, midY + g], [x + t, midY + g + t / 2], [x + t, y + h - g - t], [x + t / 2, y + h - g - t / 2], [x, y + h - g - t]],
      [[x, y + g + t], [x + t / 2, y + g + t / 2], [x + t, y + g + t], [x + t, midY - g - t / 2], [x + t / 2, midY - g], [x, midY - g - t / 2]],
      [[x + g + t, midY - t / 2], [x + w - g - t, midY - t / 2], [x + w - g - t / 2, midY], [x + w - g - t, midY + t / 2], [x + g + t, midY + t / 2], [x + g + t / 2, midY]]
    ];
    const mask = SEG_MAP[digit] || SEG_MAP['0'];
    let out = '';
    for (let i = 0; i < 7; i++) {
      if (mask[i]) {
        out += PT.polygon(segs[i], { fill: onColor, stroke: 'none', strokeWidth: 0 });
      }
    }
    return out;
  }

  const tpl = {
    id: 'TPL_G4_B1_21_DIGITAL_CLOCK',
    img_ids: ['IMG_116'],
    strategy: 'B',
    defaultParams: { timeStr: '05:10', bezelColor: '#334155' },
    variationParams: { timeStr: '02:10', bezelColor: '#1e3a8a' },
    perImageParams: {
      IMG_116: {
        defaultParams: { timeStr: '05:10', bezelColor: '#334155' },
        variationParams: { timeStr: '02:10', bezelColor: '#1e3a8a' }
      }
    },
    render(params, PT) {
      const w = 270, h = 128;
      const timeStr = params.timeStr || '05:10';
      const [hh, mm] = timeStr.split(':');
      const digits = [hh[0], hh[1], mm[0], mm[1]];
      let body = '';
      body += PT.rect(14, 14, w - 28, h - 28, { fill: params.bezelColor || '#334155', stroke: '#0f172a', strokeWidth: 2, rx: 12 });
      body += PT.rect(26, 26, w - 52, h - 52, { fill: '#f8fafc', stroke: '#94a3b8', strokeWidth: 1.5, rx: 6 });

      const dw = 36, dh = 56, dy = 36;
      const xs = [40, 86, 148, 194];
      for (let i = 0; i < 4; i++) {
        body += drawSevenSeg(xs[i], dy, dw, dh, digits[i], '#111827', PT);
      }
      body += PT.circle(135, 53, 4, { fill: '#111827', stroke: 'none' });
      body += PT.circle(135, 75, 4, { fill: '#111827', stroke: 'none' });
      return PT.svgWrap(w, h, body);
    }
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';

  // Transform a list of normalized [x, y] points in [0,1]x[0,1] via rotate (deg CW) and flipH/flipV
  function transformPts(pts, rotCW, flipH, flipV) {
    return pts.map(([x, y]) => {
      let nx = x - 0.5;
      let ny = y - 0.5;
      if (flipH) nx = -nx;
      if (flipV) ny = -ny;
      const steps = (((rotCW || 0) / 90) % 4 + 4) % 4;
      for (let s = 0; s < steps; s++) {
        const tmp = nx;
        nx = -ny;
        ny = tmp;
      }
      return [nx + 0.5, ny + 0.5];
    });
  }

  function mapToBox(pts, bx, by, size) {
    return pts.map(([x, y]) => [bx + x * size, by + y * size]);
  }

  function renderGridTransforms(params, PT) {
    const items = params.items || [];
    const cols = params.cols || 3;
    const size = params.cellSize || 62;
    const gapX = params.gapX || 26;
    const gapY = params.gapY || 22;
    const pad = 18;
    const rows = Math.ceil(items.length / cols);
    const w = pad * 2 + cols * size + (cols - 1) * gapX;
    const h = pad * 2 + rows * size + (rows - 1) * gapY;

    let body = '';
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const r = Math.floor(i / cols);
      const c = i % cols;
      const bx = pad + c * (size + gapX);
      const by = pad + r * (size + gapY);

      if (params.showFrame) {
        body += PT.rect(bx, by, size, size, { fill: '#ffffff', stroke: '#334155', strokeWidth: 1.4 });
      }

      const shapes = it.shapes || [{ pts: it.pts, fill: it.fill || params.fill || '#c4b5fd' }];
      for (const sh of shapes) {
        const tPts = transformPts(sh.pts, it.rot || 0, !!it.flipH, !!it.flipV);
        const sPts = mapToBox(tPts, bx, by, size);
        body += PT.polygon(sPts, {
          fill: sh.fill || params.fill || '#c4b5fd',
          stroke: '#111827',
          strokeWidth: 1.4
        });
      }
    }
    return PT.svgWrap(w, h, body);
  }

  // Base normalized shapes
  const TRI_117 = [[0.2, 0.0], [1.0, 0.78], [0.0, 1.0]];
  const TRI_117_BAD = [[0.2, 0.0], [1.0, 0.25], [0.0, 1.0]]; // Distinct non-congruent distractor
  const C_118 = [
    [0.05, 0.05], [0.95, 0.05], [0.95, 0.95], [0.05, 0.95],
    [0.05, 0.68], [0.55, 0.68], [0.55, 0.32], [0.05, 0.32]
  ];
  const MAIN_119 = [[0.08, 0.08], [0.80, 0.08], [0.80, 0.60], [0.08, 0.60]];
  const TAB_119 = [[0.52, 0.60], [0.80, 0.60], [0.80, 0.92], [0.52, 0.92]];
  const TAB_119_ALT = [[0.08, 0.60], [0.36, 0.60], [0.36, 0.92], [0.08, 0.92]];
  const TRAP_120 = [[0.12, 0.05], [0.88, 0.50], [0.88, 0.95], [0.12, 0.95]];
  const QUAD_121 = [[0.20, 0.12], [0.82, 0.12], [0.95, 0.88], [0.05, 0.65]];

  const perImageParams = {
    IMG_117: {
      defaultParams: {
        cols: 3, cellSize: 58, gapX: 24, gapY: 20, showFrame: true, fill: '#9366f5',
        items: [
          { pts: TRI_117, rot: 0 },
          { pts: TRI_117, rot: 90 },
          { pts: TRI_117_BAD, rot: 90 },
          { pts: TRI_117, rot: 180 },
          { pts: TRI_117, rot: 0, flipH: true }
        ]
      },
      variationParams: {
        cols: 3, cellSize: 58, gapX: 24, gapY: 20, showFrame: true, fill: '#38bdf8',
        items: [
          { pts: TRI_117, rot: 90 },
          { pts: TRI_117, rot: 180 },
          { pts: TRI_117_BAD, rot: 180 },
          { pts: TRI_117, rot: 270 },
          { pts: TRI_117, rot: 90, flipV: true }
        ]
      }
    },
    IMG_118: {
      defaultParams: {
        cols: 3, cellSize: 58, gapX: 24, gapY: 18, showFrame: false, fill: '#fdba74',
        items: [
          { pts: C_118, rot: 0 },
          { pts: C_118, rot: 270 },
          { pts: C_118, rot: 90 },
          { pts: C_118, rot: 180 },
          { pts: C_118, rot: 0 },
          { pts: C_118, rot: 180 }
        ]
      },
      variationParams: {
        cols: 3, cellSize: 58, gapX: 24, gapY: 18, showFrame: false, fill: '#86efac',
        items: [
          { pts: C_118, rot: 90 },
          { pts: C_118, rot: 180 },
          { pts: C_118, rot: 0 },
          { pts: C_118, rot: 270 },
          { pts: C_118, rot: 90 },
          { pts: C_118, rot: 270 }
        ]
      }
    },
    IMG_119: {
      defaultParams: {
        cols: 3, cellSize: 60, gapX: 24, gapY: 18, showFrame: false,
        items: [
          { shapes: [{ pts: MAIN_119, fill: '#60a5fa' }, { pts: TAB_119, fill: '#f9a8d4' }], rot: 0 },
          { shapes: [{ pts: MAIN_119, fill: '#60a5fa' }, { pts: TAB_119, fill: '#f9a8d4' }], rot: 90 },
          { shapes: [{ pts: MAIN_119, fill: '#60a5fa' }, { pts: TAB_119, fill: '#f9a8d4' }], rot: 0, flipV: true },
          { shapes: [{ pts: MAIN_119, fill: '#60a5fa' }, { pts: TAB_119, fill: '#f9a8d4' }], rot: 270 },
          { shapes: [{ pts: MAIN_119, fill: '#60a5fa' }, { pts: TAB_119_ALT, fill: '#f9a8d4' }], rot: 0, flipV: true },
          { shapes: [{ pts: MAIN_119, fill: '#60a5fa' }, { pts: TAB_119, fill: '#f9a8d4' }], rot: 0, flipH: true }
        ]
      },
      variationParams: {
        cols: 3, cellSize: 60, gapX: 24, gapY: 18, showFrame: false,
        items: [
          { shapes: [{ pts: MAIN_119, fill: '#34d399' }, { pts: TAB_119, fill: '#fde047' }], rot: 0 },
          { shapes: [{ pts: MAIN_119, fill: '#34d399' }, { pts: TAB_119, fill: '#fde047' }], rot: 270 },
          { shapes: [{ pts: MAIN_119, fill: '#34d399' }, { pts: TAB_119, fill: '#fde047' }], rot: 0, flipH: true },
          { shapes: [{ pts: MAIN_119, fill: '#34d399' }, { pts: TAB_119, fill: '#fde047' }], rot: 90 },
          { shapes: [{ pts: MAIN_119, fill: '#34d399' }, { pts: TAB_119_ALT, fill: '#fde047' }], rot: 0, flipV: true },
          { shapes: [{ pts: MAIN_119, fill: '#34d399' }, { pts: TAB_119, fill: '#fde047' }], rot: 0, flipV: true }
        ]
      }
    },
    IMG_120: {
      defaultParams: {
        cols: 3, cellSize: 58, gapX: 26, gapY: 20, showFrame: false, fill: '#a3e635',
        items: [
          { pts: TRAP_120, rot: 0 },
          { pts: TRAP_120, rot: 0, flipV: true },
          { pts: TRAP_120, rot: 90 },
          { pts: TRAP_120, rot: 270 },
          { pts: TRAP_120, rot: 0, flipH: true }
        ]
      },
      variationParams: {
        cols: 3, cellSize: 58, gapX: 26, gapY: 20, showFrame: false, fill: '#fbbf24',
        items: [
          { pts: TRAP_120, rot: 0, flipH: true },
          { pts: TRAP_120, rot: 180 },
          { pts: TRAP_120, rot: 270 },
          { pts: TRAP_120, rot: 90 },
          { pts: TRAP_120, rot: 0 }
        ]
      }
    },
    IMG_121: {
      defaultParams: {
        cols: 4, cellSize: 56, gapX: 18, gapY: 16, showFrame: false, fill: '#ffffff',
        items: [
          { pts: QUAD_121, rot: 0 },
          { pts: QUAD_121, rot: 0, flipH: true },
          { pts: QUAD_121, rot: 90 },
          { pts: QUAD_121, rot: 270, flipV: true }
        ]
      },
      variationParams: {
        cols: 4, cellSize: 56, gapX: 18, gapY: 16, showFrame: false, fill: '#f8fafc',
        items: [
          { pts: QUAD_121, rot: 0 },
          { pts: QUAD_121, rot: 0, flipH: true },
          { pts: QUAD_121, rot: 90 },
          { pts: QUAD_121, rot: 270, flipV: true }
        ]
      }
    }
  };

  const tpl = {
    id: 'TPL_G4_B1_22_GRID_TRANSFORM_CHOICES',
    img_ids: Object.keys(perImageParams),
    strategy: 'STD',
    defaultParams: perImageParams.IMG_117.defaultParams,
    variationParams: perImageParams.IMG_117.variationParams,
    perImageParams,
    render: renderGridTransforms
  };

  global.G4_B1_TEMPLATES = global.G4_B1_TEMPLATES || {};
  global.G4_B1_TEMPLATES[tpl.id] = tpl;
  if (typeof module !== 'undefined' && module.exports) module.exports = tpl;
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
  ];

  var B2_TEMPLATES = [
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_122",
    img_ids: ["IMG_122"],
    classification: "STD",
    strategy: "STD",
    title: "삼각형 타일 밀기·돌리기·뒤집기 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "tri_asym",
          "fill": "#9074d4",
          "size": 52,
          "gap": 14,
          "cols": 3,
          "items": [
                {
                      "rot": 0,
                      "invert": true
                },
                {
                      "rot": 90
                },
                {
                      "rot": 270,
                      "flipX": true
                },
                {
                      "rot": 0,
                      "flipY": true
                },
                {
                      "rot": 180,
                      "flipX": true
                }
          ]
    },
    variationParams: {
          "kind": "tri_asym",
          "fill": "#4d9de0",
          "size": 52,
          "gap": 14,
          "cols": 3,
          "items": [
                {
                      "rot": 0
                },
                {
                      "rot": 90,
                      "invert": true
                },
                {
                      "rot": 180
                },
                {
                      "rot": 270
                },
                {
                      "rot": 90,
                      "flipY": true
                }
          ]
    },
    render(p, PT) {
      const sz = p.size || 54;
      const gap = p.gap || 16;
      const cols = p.cols || 3;
      const rows = Math.ceil(p.items.length / cols);
      const pad = 12;
      const W = pad * 2 + cols * sz + (cols - 1) * gap;
      const H = pad * 2 + rows * sz + (rows - 1) * gap;
      let s = '';
      p.items.forEach((it, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = pad + c * (sz + gap);
        const y = pad + r * (sz + gap);
        if (it.invert) {
          s += PT.tileCell(x, y, sz, p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: '#ffffff', bg: p.fill || '#9074d4', stroke: '#111111', 'stroke-width': 1.4
          });
        } else {
          s += PT.tileCell(x, y, sz, p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: p.fill || '#9074d4', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.4
          });
        }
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_123",
    img_ids: ["IMG_123"],
    classification: "STD",
    strategy: "STD",
    title: "도형 움직이기 전후 비교 (화살표)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "pts": [
                [
                      1,
                      0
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
                      2.5,
                      1
                ],
                [
                      2.5,
                      2
                ],
                [
                      3,
                      2
                ],
                [
                      3,
                      3
                ],
                [
                      0,
                      3
                ],
                [
                      0,
                      2
                ],
                [
                      1,
                      2
                ]
          ],
          "rightRot": 270,
          "rightFlipX": false,
          "rightFlipY": true,
          "cell": 22
    },
    variationParams: {
          "pts": [
                [
                      1,
                      0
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
                      2.5,
                      1
                ],
                [
                      2.5,
                      2
                ],
                [
                      3,
                      2
                ],
                [
                      3,
                      3
                ],
                [
                      0,
                      3
                ],
                [
                      0,
                      2
                ],
                [
                      1,
                      2
                ]
          ],
          "rightRot": 90,
          "rightFlipX": true,
          "rightFlipY": false,
          "cell": 22
    },
    render(p, PT) {
      const c = p.cell || 22;
      const box = c * 3;
      const pad = 16, gap = 46;
      const W = pad * 2 + box * 2 + gap;
      const H = pad * 2 + box;
      const lRaw = p.pts.map(([x, y]) => [pad + x * c, pad + y * c]);
      const rx0 = pad + box + gap;
      const rRaw = p.pts.map(([x, y]) => [rx0 + x * c, pad + y * c]);
      const rPts = PT.transformPts(rRaw, rx0 + box / 2, pad + box / 2, p.rightRot || 0, !!p.rightFlipX, !!p.rightFlipY);
      let s = PT.polygon(lRaw, { fill: '#f7f7f7', stroke: '#222222', 'stroke-width': 1.8 });
      // Hollow block arrow in center
      const ax = pad + box + 12, ay = H / 2;
      s += PT.polygon([[ax, ay - 5], [ax + 12, ay - 5], [ax + 12, ay - 10], [ax + 22, ay], [ax + 12, ay + 10], [ax + 12, ay + 5], [ax, ay + 5]], { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.4 });
      s += PT.polygon(rPts, { fill: '#f7f7f7', stroke: '#222222', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_124",
    img_ids: ["IMG_124"],
    classification: "STD",
    strategy: "STD",
    title: "알파벳 모양 도형 뒤집기 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "items": [
                {
                      "rot": 0,
                      "flipX": false,
                      "flipY": false
                },
                {
                      "rot": 0,
                      "flipX": false,
                      "flipY": true
                },
                {
                      "rot": 0,
                      "flipX": true,
                      "flipY": false
                },
                {
                      "rot": 180,
                      "flipX": false,
                      "flipY": false
                },
                {
                      "rot": 90,
                      "flipX": false,
                      "flipY": false
                }
          ],
          "stroke": "#111111"
    },
    variationParams: {
          "items": [
                {
                      "rot": 0,
                      "flipX": true,
                      "flipY": false
                },
                {
                      "rot": 0,
                      "flipX": false,
                      "flipY": false
                },
                {
                      "rot": 180,
                      "flipX": false,
                      "flipY": false
                },
                {
                      "rot": 0,
                      "flipX": false,
                      "flipY": true
                },
                {
                      "rot": 270,
                      "flipX": false,
                      "flipY": false
                }
          ],
          "stroke": "#1b4965"
    },
    render(p, PT) {
      const cellW = 70, cellH = 66, pad = 12;
      const cols = 3, rows = 2;
      const W = pad * 2 + cols * cellW;
      const H = pad * 2 + rows * cellH;
      let s = '';
      p.items.forEach((it, idx) => {
        const r = Math.floor(idx / cols), c = idx % cols;
        const cx = pad + (c + 0.5) * cellW;
        const cy = pad + (r + 0.5) * cellH;
        const sx = it.flipX ? -1 : 1;
        const sy = it.flipY ? -1 : 1;
        // Draw crisp vector P centered at (0,0)
        const d = 'M -10 20 L -10 -20 L 2 -20 A 11 11 0 0 1 2 2 L -10 2';
        s += `<g transform="translate(${PT.n(cx)},${PT.n(cy)}) rotate(${PT.n(it.rot || 0)}) scale(${sx},${sy})">` +
          PT.path(d, { stroke: p.stroke || '#111111', 'stroke-width': 4.2, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }) +
          '</g>';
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_125",
    img_ids: ["IMG_125"],
    classification: "STD",
    strategy: "STD",
    title: "회전 대칭 도형 찾기 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "shapes": [
                "square",
                "triangle",
                "circle",
                "rect",
                "trapezoid"
          ],
          "stroke": "#222222"
    },
    variationParams: {
          "shapes": [
                "square",
                "pentagon",
                "circle",
                "rhombus",
                "trapezoid"
          ],
          "stroke": "#1b4965"
    },
    render(p, PT) {
      const cellW = 76, cellH = 68, pad = 12;
      const cols = 3, rows = 2;
      const W = pad * 2 + cols * cellW;
      const H = pad * 2 + rows * cellH;
      let s = '';
      const cLabels = ['①', '②', '③', '④', '⑤'];
      p.shapes.forEach((sh, idx) => {
        const r = Math.floor(idx / cols), c = idx % cols;
        const cx = pad + (c + 0.5) * cellW;
        const cy = pad + (r + 0.5) * cellH;
        const st = { fill: 'none', stroke: p.stroke || '#222222', 'stroke-width': 1.8 };
        if (sh === 'square') {
          s += PT.rect(cx - 20, cy - 20, 40, 40, st);
        } else if (sh === 'triangle') {
          s += PT.polygon([[cx, cy - 22], [cx + 22, cy + 18], [cx - 22, cy + 18]], st);
        } else if (sh === 'circle') {
          s += PT.circle(cx, cy, 21, st);
        } else if (sh === 'rect') {
          s += PT.rect(cx - 25, cy - 14, 50, 28, st);
        } else if (sh === 'trapezoid') {
          s += PT.polygon([[cx - 20, cy - 16], [cx + 4, cy - 16], [cx + 22, cy + 16], [cx - 20, cy + 16]], st);
        } else if (sh === 'pentagon') {
          const pts = [];
          for (let i = 0; i < 5; i++) {
            const a = (-90 + i * 72) * Math.PI / 180;
            pts.push([cx + 21 * Math.cos(a), cy + 21 * Math.sin(a)]);
          }
          s += PT.polygon(pts, st);
        } else if (sh === 'rhombus') {
          s += PT.polygon([[cx, cy - 20], [cx + 24, cy], [cx, cy + 20], [cx - 24, cy]], st);
        }
        if (cLabels[idx]) s += PT.text(pad + c * cellW + 12, pad + r * cellH + 14, cLabels[idx], { 'font-size': 12, 'font-weight': '700', fill: '#1e293b' });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_126",
    img_ids: ["IMG_126"],
    classification: "STD",
    strategy: "STD",
    title: "밀기로 만든 분홍 삼각형 무늬 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "tri_left_mid",
          "fill": "#f58ca8",
          "cellSize": 26,
          "grids": [
                {
                      "cells": [
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 90
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 180
                            }
                      ]
                }
          ]
    },
    variationParams: {
          "kind": "tri_left_mid",
          "fill": "#6ec1e4",
          "cellSize": 26,
          "grids": [
                {
                      "cells": [
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "cells": [
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 270
                            }
                      ]
                }
          ]
    },
    render(p, PT) {
      const csz = p.cellSize || 24;
      const gsz = csz * 2;
      const gapX = 20, gapY = 16, pad = 12;
      const cols = 3;
      const rows = Math.ceil(p.grids.length / cols);
      const W = pad * 2 + cols * gsz + (cols - 1) * gapX;
      const H = pad * 2 + rows * gsz + (rows - 1) * gapY;
      let s = '';
      p.grids.forEach((g, gi) => {
        const gr = Math.floor(gi / cols);
        const gc = gi % cols;
        const gx = pad + gc * (gsz + gapX);
        const gy = pad + gr * (gsz + gapY);
        g.cells.forEach((it, ci) => {
          const r = Math.floor(ci / 2);
          const c = ci % 2;
          s += PT.tileCell(gx + c * csz, gy + r * csz, csz, it.kind || g.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: it.fill || g.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#222222', 'stroke-width': 1.0
          });
        });
        s += PT.rect(gx, gy, gsz, gsz, { fill: 'none', stroke: '#111111', 'stroke-width': 1.3 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_127",
    img_ids: ["IMG_127"],
    classification: "STD",
    strategy: "STD",
    title: "분홍 삼각형 기본 조각",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "tri_left_mid",
          "fill": "#f58ca8",
          "size": 90,
          "rot": 0
    },
    variationParams: {
          "kind": "tri_left_mid",
          "fill": "#6ec1e4",
          "size": 90,
          "rot": 180
    },
    render(p, PT) {
      const sz = p.size || 96;
      const pad = 12;
      const s = PT.tileCell(pad, pad, sz, p.kind, p.rot || 0, !!p.flipX, !!p.flipY, {
        fill: p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 2.0
      });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_128",
    img_ids: ["IMG_128"],
    classification: "STD",
    strategy: "STD",
    title: "시계 반대 방향 90° 돌리기 기호",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "angle": 90,
          "dir": "ccw",
          "r": 38
    },
    variationParams: {
          "angle": 90,
          "dir": "cw",
          "r": 38
    },
    render(p, PT) {
      const r = p.r || 38;
      const pad = 12;
      const cx = pad + r, cy = pad + r;
      const s = PT.rotWheel(cx, cy, r, p.angle, p.dir);
      return PT.svg((pad + r) * 2, (pad + r) * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_129",
    img_ids: ["IMG_129"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 사각형 도형 돌리기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      2,
                      0
                ],
                [
                      6,
                      1
                ],
                [
                      2,
                      6
                ],
                [
                      0,
                      2
                ]
          ]
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      2,
                      0
                ],
                [
                      6,
                      1
                ],
                [
                      2,
                      6
                ],
                [
                      0,
                      2
                ]
          ],
          "rot": 90
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_130",
    img_ids: ["IMG_130"],
    classification: "STD",
    strategy: "STD",
    title: "빈 6×6 모눈종이",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": []
    },
    variationParams: {
          "cols": 5,
          "rows": 5,
          "cell": 30,
          "pts": []
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_131",
    img_ids: ["IMG_131"],
    classification: "STD",
    strategy: "STD",
    title: "두 색 화살표 쌍 돌리기·뒤집기 6개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "c1": "#a2d729",
          "c2": "#8e7cc3",
          "pairs": [
                {
                      "rot": 0,
                      "a1": "down",
                      "a2": "up"
                },
                {
                      "rot": 0,
                      "a1": "down",
                      "a2": "down",
                      "swap": true
                },
                {
                      "rot": 90,
                      "a1": "down",
                      "a2": "down",
                      "swap": true
                },
                {
                      "rot": 90,
                      "a1": "up",
                      "a2": "up"
                },
                {
                      "rot": 0,
                      "a1": "up",
                      "a2": "up",
                      "swap": true
                },
                {
                      "rot": 0,
                      "a1": "up",
                      "a2": "up"
                }
          ]
    },
    variationParams: {
          "c1": "#4ea8de",
          "c2": "#f4a261",
          "pairs": [
                {
                      "rot": 0,
                      "a1": "up",
                      "a2": "down"
                },
                {
                      "rot": 90,
                      "a1": "up",
                      "a2": "down"
                },
                {
                      "rot": 180,
                      "a1": "up",
                      "a2": "up"
                },
                {
                      "rot": 270,
                      "a1": "down",
                      "a2": "down"
                },
                {
                      "rot": 0,
                      "a1": "down",
                      "a2": "up"
                },
                {
                      "rot": 90,
                      "a1": "down",
                      "a2": "down"
                }
          ]
    },
    render(p, PT) {
      const cellW = 76, cellH = 66, pad = 12;
      const cols = 3, rows = 2;
      const W = pad * 2 + cols * cellW;
      const H = pad * 2 + rows * cellH;
      function drawArrow(cx, cy, dir, fill) {
        const upPts = [[cx, cy - 18], [cx + 10, cy - 4], [cx + 5, cy - 4], [cx + 5, cy + 18], [cx - 5, cy + 18], [cx - 5, cy - 4], [cx - 10, cy - 4]];
        const pts = dir === 'down' ? PT.transformPts(upPts, cx, cy, 180) : upPts;
        return PT.polygon(pts, { fill, stroke: '#222222', 'stroke-width': 1.2 });
      }
      let s = '';
      p.pairs.forEach((pr, idx) => {
        const r = Math.floor(idx / cols), c = idx % cols;
        const cx = pad + (c + 0.5) * cellW;
        const cy = pad + (r + 0.5) * cellH;
        s += `<g transform="translate(${PT.n(cx)},${PT.n(cy)}) rotate(${PT.n(pr.rot || 0)})">` +
          drawArrow(-11, 0, pr.a1, pr.swap ? (p.c2 || '#8e7cc3') : (p.c1 || '#a2d729')) +
          drawArrow(11, 0, pr.a2, pr.swap ? (p.c1 || '#a2d729') : (p.c2 || '#8e7cc3')) +
          '</g>';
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_132",
    img_ids: ["IMG_132"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 삼각형 돌리기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      4,
                      0
                ],
                [
                      6,
                      6
                ],
                [
                      0,
                      4
                ]
          ]
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      4,
                      0
                ],
                [
                      6,
                      6
                ],
                [
                      0,
                      4
                ]
          ],
          "rot": 180
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_133",
    img_ids: ["IMG_133"],
    classification: "UNIQUE",
    strategy: "A",
    title: "하트 도형 90° 돌리기 (오류 스크린샷 재구성)",
    replacement_plan: "오류 스크린샷 제거 후 문항 본문·하트 도형 5지선다 텍스트/SVG로 재구성",
    defaultParams: {
          "promptRot": 0,
          "rotAngle": 90,
          "rotDir": "cw",
          "choices": [
                0,
                180,
                270,
                90,
                135
          ],
          "fill": "#ffe0ec"
    },
    variationParams: {
          "promptRot": 0,
          "rotAngle": 270,
          "rotDir": "cw",
          "choices": [
                90,
                180,
                270,
                0,
                45
          ],
          "fill": "#d8f3dc"
    },
    render(p, PT) {
      const W = 420, H = 148;
      let s = '';
      // Left prompt card
      s += PT.rect(10, 14, 96, 120, { fill: '#f8fafc', stroke: '#475569', 'stroke-width': 1.5, rx: 8, ry: 8 });
      s += PT.text(58, 30, '주어진 도형', { 'font-size': 12, 'font-weight': '600', fill: '#334155' });
      s += PT.heartPath(58, 82, 42, p.promptRot || 0, { fill: p.fill || '#ffe0ec', stroke: '#111111', 'stroke-width': 2.0 });
      // Rotation indicator
      s += PT.rotWheel(136, 74, 20, p.rotAngle || 90, p.rotDir || 'cw', { armWidth: 1.6, arrowWidth: 2.2 });
      // 5 choices in 3 + 2 grid on right
      const labels = ['①', '②', '③', '④', '⑤'];
      const sx0 = 174, sy0 = 14, cw = 76, ch = 56, gx = 6, gy = 8;
      p.choices.forEach((deg, i) => {
        const r = Math.floor(i / 3), c = i % 3;
        const x = sx0 + c * (cw + gx);
        const y = sy0 + r * (ch + gy);
        s += PT.rect(x, y, cw, ch, { fill: '#ffffff', stroke: '#cbd5e1', 'stroke-width': 1.2, rx: 6, ry: 6 });
        s += PT.text(x + 13, y + 14, labels[i], { 'font-size': 12, 'font-weight': '600', fill: '#111111' });
        s += PT.heartPath(x + cw * 0.56, y + ch * 0.54, 28, deg, { fill: p.fill || '#ffe0ec', stroke: '#111111', 'stroke-width': 1.7 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_134",
    img_ids: ["IMG_134"],
    classification: "STD",
    strategy: "STD",
    title: "오목 오각형 기본형",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 90,
          "flipX": true,
          "flipY": false,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_135",
    img_ids: ["IMG_135"],
    classification: "STD",
    strategy: "STD",
    title: "오목 오각형 아래로 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": true
    },
    variationParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 90,
          "flipX": true,
          "flipY": true,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_136",
    img_ids: ["IMG_136"],
    classification: "STD",
    strategy: "STD",
    title: "오목 오각형 시계방향 90° 돌리기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 90,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 180,
          "flipX": true,
          "flipY": false,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_137",
    img_ids: ["IMG_137"],
    classification: "STD",
    strategy: "STD",
    title: "오목 오각형 180° 돌리기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 180,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 270,
          "flipX": true,
          "flipY": false,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_138",
    img_ids: ["IMG_138"],
    classification: "STD",
    strategy: "STD",
    title: "오목 오각형 좌우 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false
    },
    variationParams: {
          "w": 110,
          "h": 100,
          "pts": [
                [
                      28,
                      12
                ],
                [
                      96,
                      12
                ],
                [
                      78,
                      88
                ],
                [
                      52,
                      62
                ],
                [
                      12,
                      88
                ]
          ],
          "rot": 90,
          "flipX": false,
          "flipY": false,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_139",
    img_ids: ["IMG_139"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 안 부메랑 도형 (좌하)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false,
          "fill": "#f8c85a"
    },
    variationParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 90,
          "flipX": true,
          "flipY": false,
          "fill": "#8ecae6"
    },
    render(p, PT) {
      const sz = p.size || 108;
      const pad = 10;
      const cx = pad + sz / 2, cy = pad + sz / 2;
      const raw = p.pts.map(([u, v]) => [pad + u * sz, pad + v * sz]);
      const pts = PT.transformPts(raw, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.rect(pad, pad, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      s += PT.polygon(pts, { fill: p.fill || '#f8c85a', stroke: '#111111', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_140",
    img_ids: ["IMG_140"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 안 부메랑 도형 (좌상)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 90,
          "flipX": false,
          "flipY": false,
          "fill": "#f8c85a"
    },
    variationParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 180,
          "flipX": true,
          "flipY": false,
          "fill": "#8ecae6"
    },
    render(p, PT) {
      const sz = p.size || 108;
      const pad = 10;
      const cx = pad + sz / 2, cy = pad + sz / 2;
      const raw = p.pts.map(([u, v]) => [pad + u * sz, pad + v * sz]);
      const pts = PT.transformPts(raw, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.rect(pad, pad, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      s += PT.polygon(pts, { fill: p.fill || '#f8c85a', stroke: '#111111', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_141",
    img_ids: ["IMG_141"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 안 부메랑 도형 (우상)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 180,
          "flipX": false,
          "flipY": false,
          "fill": "#f8c85a"
    },
    variationParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 270,
          "flipX": true,
          "flipY": false,
          "fill": "#8ecae6"
    },
    render(p, PT) {
      const sz = p.size || 108;
      const pad = 10;
      const cx = pad + sz / 2, cy = pad + sz / 2;
      const raw = p.pts.map(([u, v]) => [pad + u * sz, pad + v * sz]);
      const pts = PT.transformPts(raw, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.rect(pad, pad, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      s += PT.polygon(pts, { fill: p.fill || '#f8c85a', stroke: '#111111', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_142",
    img_ids: ["IMG_142"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 안 부메랑 도형 (우하)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 270,
          "flipX": false,
          "flipY": false,
          "fill": "#f8c85a"
    },
    variationParams: {
          "size": 106,
          "pts": [
                [
                      0,
                      1
                ],
                [
                      0.48,
                      0
                ],
                [
                      0.48,
                      0.52
                ],
                [
                      1,
                      0.52
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "fill": "#8ecae6"
    },
    render(p, PT) {
      const sz = p.size || 108;
      const pad = 10;
      const cx = pad + sz / 2, cy = pad + sz / 2;
      const raw = p.pts.map(([u, v]) => [pad + u * sz, pad + v * sz]);
      const pts = PT.transformPts(raw, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.rect(pad, pad, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      s += PT.polygon(pts, { fill: p.fill || '#f8c85a', stroke: '#111111', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_143",
    img_ids: ["IMG_143"],
    classification: "STD",
    strategy: "STD",
    title: "정사각형 안 꺾인 부메랑 도형 (변형 보기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "size": 106,
          "pts": [
                [
                      0.32,
                      0
                ],
                [
                      1,
                      0.54
                ],
                [
                      0.56,
                      0.54
                ],
                [
                      0.32,
                      1
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false,
          "fill": "#f8c85a"
    },
    variationParams: {
          "size": 106,
          "pts": [
                [
                      0.32,
                      0
                ],
                [
                      1,
                      0.54
                ],
                [
                      0.56,
                      0.54
                ],
                [
                      0.32,
                      1
                ]
          ],
          "rot": 90,
          "flipX": true,
          "flipY": false,
          "fill": "#8ecae6"
    },
    render(p, PT) {
      const sz = p.size || 108;
      const pad = 10;
      const cx = pad + sz / 2, cy = pad + sz / 2;
      const raw = p.pts.map(([u, v]) => [pad + u * sz, pad + v * sz]);
      const pts = PT.transformPts(raw, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.rect(pad, pad, sz, sz, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      s += PT.polygon(pts, { fill: p.fill || '#f8c85a', stroke: '#111111', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_144",
    img_ids: ["IMG_144"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 꺾인 사각형 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cell": 14,
          "items": [
                {
                      "rot": 0,
                      "flipX": false
                },
                {
                      "rot": 90,
                      "flipX": false
                },
                {
                      "rot": 180,
                      "flipX": false
                },
                {
                      "rot": 270,
                      "flipX": false
                },
                {
                      "rot": 0,
                      "flipX": true
                }
          ]
    },
    variationParams: {
          "cell": 14,
          "items": [
                {
                      "rot": 90,
                      "flipX": true
                },
                {
                      "rot": 180,
                      "flipX": false
                },
                {
                      "rot": 270,
                      "flipX": false
                },
                {
                      "rot": 0,
                      "flipX": false
                },
                {
                      "rot": 180,
                      "flipX": true
                }
          ]
    },
    render(p, PT) {
      const c = p.cell || 14;
      const gsz = c * 4;
      const gap = 18, pad = 12;
      const cols = 3, rows = 2;
      const W = pad * 2 + cols * gsz + (cols - 1) * gap;
      const H = pad * 2 + rows * gsz + (rows - 1) * gap;
      const basePts = [[0.5, 0.5], [3.5, 0.5], [3.5, 3.5], [2, 3.5], [0.5, 2.3]];
      let s = '';
      p.items.forEach((it, idx) => {
        const r = Math.floor(idx / cols), col = idx % cols;
        const x = pad + col * (gsz + gap);
        const y = pad + r * (gsz + gap);
        s += PT.gridPoly(x, y, 4, 4, c, basePts, {
          stroke: '#222222', 'stroke-width': 1.6, rot: it.rot || 0, flipX: !!it.flipX, flipY: !!it.flipY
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_145",
    img_ids: ["IMG_145"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 마름모·분홍 모서리 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cellSize": 50,
          "fill": "#f58ca8"
    },
    variationParams: {
          "cellSize": 50,
          "fill": "#72c2e8"
    },
    render(p, PT) {
      const sz = p.cellSize || 50, pad = 12;
      const W = pad * 2 + sz * 2, H = pad * 2 + sz * 2;
      const x0 = pad, y0 = pad, mx = pad + sz, my = pad + sz, x1 = pad + sz * 2, y1 = pad + sz * 2;
      let s = PT.rect(x0, y0, sz * 2, sz * 2, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 1.8 });
      // 4 pink corner wedges along the diamond edges
      const k = 0.36;
      s += PT.polygon([[x0, y0], [mx, y0], [x0, my]], { fill: p.fill, stroke: '#111111', 'stroke-width': 1.3 });
      s += PT.polygon([[mx, y0], [x1, y0], [x1, my]], { fill: p.fill, stroke: '#111111', 'stroke-width': 1.3 });
      s += PT.polygon([[x0, my], [x0, y1], [mx, y1]], { fill: p.fill, stroke: '#111111', 'stroke-width': 1.3 });
      s += PT.polygon([[x1, my], [x1, y1], [mx, y1]], { fill: p.fill, stroke: '#111111', 'stroke-width': 1.3 });
      // Clean 4-corner pink triangles framing central white diamond
      // Center cross
      s += PT.line(mx, y0, mx, y1, { stroke: '#111111', 'stroke-width': 1.6 });
      s += PT.line(x0, my, x1, my, { stroke: '#111111', 'stroke-width': 1.6 });
      s += PT.rect(x0, y0, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_146",
    img_ids: ["IMG_146"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 대각선 타원 밀기 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "oval_diag",
          "fill": "#f58ca8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 0
                },
                {
                      "rot": 0
                },
                {
                      "rot": 0
                }
          ]
    },
    variationParams: {
          "kind": "oval_diag",
          "fill": "#72c2e8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 90
                },
                {
                      "rot": 90
                },
                {
                      "rot": 0
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_147",
    img_ids: ["IMG_147"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 규칙 없는 모서리 사각형 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "corner_sq",
          "fill": "#f58ca8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 0
                },
                {
                      "rot": 0
                },
                {
                      "rot": 270
                }
          ]
    },
    variationParams: {
          "kind": "corner_sq",
          "fill": "#72c2e8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 90
                },
                {
                      "rot": 0
                },
                {
                      "rot": 0
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_148",
    img_ids: ["IMG_148"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 분홍 반원 대칭 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "semicircle",
          "fill": "#f58ca8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 180
                },
                {
                      "rot": 0
                },
                {
                      "rot": 180
                }
          ]
    },
    variationParams: {
          "kind": "semicircle",
          "fill": "#72c2e8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 90
                },
                {
                      "rot": 90
                },
                {
                      "rot": 270
                },
                {
                      "rot": 270
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_149",
    img_ids: ["IMG_149"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 모서리 사각형 돌리기 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "corner_sq",
          "fill": "#f58ca8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 90
                },
                {
                      "rot": 270
                },
                {
                      "rot": 180
                }
          ]
    },
    variationParams: {
          "kind": "corner_sq",
          "fill": "#72c2e8",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 180
                },
                {
                      "rot": 270
                },
                {
                      "rot": 90
                },
                {
                      "rot": 0
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_150",
    img_ids: ["IMG_150"],
    classification: "STD",
    strategy: "STD",
    title: "디지털 숫자 5 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digit": "5",
          "w": 72,
          "h": 130,
          "fill": "#111111"
    },
    variationParams: {
          "digit": "2",
          "w": 72,
          "h": 130,
          "fill": "#1d3557"
    },
    render(p, PT) {
      const w = p.w || 72, h = p.h || 130, pad = 14;
      const s = PT.sevenSegDigit(pad, pad, w, h, p.digit, {
        fill: p.fill || '#111111',
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
      });
      return PT.svg(w + pad * 2, h + pad * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_151",
    img_ids: ["IMG_151"],
    classification: "STD",
    strategy: "STD",
    title: "디지털 숫자 9 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digit": "9",
          "w": 72,
          "h": 130,
          "fill": "#111111"
    },
    variationParams: {
          "digit": "6",
          "w": 72,
          "h": 130,
          "fill": "#1d3557"
    },
    render(p, PT) {
      const w = p.w || 72, h = p.h || 130, pad = 14;
      const s = PT.sevenSegDigit(pad, pad, w, h, p.digit, {
        fill: p.fill || '#111111',
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
      });
      return PT.svg(w + pad * 2, h + pad * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_152",
    img_ids: ["IMG_152"],
    classification: "STD",
    strategy: "STD",
    title: "디지털 숫자 8 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digit": "8",
          "w": 72,
          "h": 130,
          "fill": "#111111"
    },
    variationParams: {
          "digit": "0",
          "w": 72,
          "h": 130,
          "fill": "#1d3557"
    },
    render(p, PT) {
      const w = p.w || 72, h = p.h || 130, pad = 14;
      const s = PT.sevenSegDigit(pad, pad, w, h, p.digit, {
        fill: p.fill || '#111111',
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
      });
      return PT.svg(w + pad * 2, h + pad * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_153",
    img_ids: ["IMG_153"],
    classification: "STD",
    strategy: "STD",
    title: "디지털 숫자 6 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digit": "6",
          "w": 72,
          "h": 130,
          "fill": "#111111"
    },
    variationParams: {
          "digit": "9",
          "w": 72,
          "h": 130,
          "fill": "#1d3557"
    },
    render(p, PT) {
      const w = p.w || 72, h = p.h || 130, pad = 14;
      const s = PT.sevenSegDigit(pad, pad, w, h, p.digit, {
        fill: p.fill || '#111111',
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
      });
      return PT.svg(w + pad * 2, h + pad * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_154",
    img_ids: ["IMG_154"],
    classification: "STD",
    strategy: "STD",
    title: "디지털 숫자 7 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digit": "7",
          "w": 72,
          "h": 130,
          "fill": "#111111"
    },
    variationParams: {
          "digit": "3",
          "w": 72,
          "h": 130,
          "fill": "#1d3557"
    },
    render(p, PT) {
      const w = p.w || 72, h = p.h || 130, pad = 14;
      const s = PT.sevenSegDigit(pad, pad, w, h, p.digit, {
        fill: p.fill || '#111111',
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
      });
      return PT.svg(w + pad * 2, h + pad * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_155",
    img_ids: ["IMG_155"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기로 만든 초록 무늬 5개 보기 (삼각형)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "fill": "#9be066",
          "cellSize": 26,
          "grids": [
                {
                      "kind": "green_diag_tri",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "kind": "chevron_half",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            }
                      ]
                },
                {
                      "kind": "rect_bar",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "kind": "tri_left_mid",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "kind": "small_tri",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                }
          ]
    },
    variationParams: {
          "fill": "#72c2e8",
          "cellSize": 26,
          "grids": [
                {
                      "kind": "rect_bar",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "kind": "green_diag_tri",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "kind": "chevron_half",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            }
                      ]
                },
                {
                      "kind": "tri_left_mid",
                      "cells": [
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "kind": "small_tri",
                      "cells": [
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            }
                      ]
                }
          ]
    },
    render(p, PT) {
      const csz = p.cellSize || 24;
      const gsz = csz * 2;
      const gapX = 20, gapY = 16, pad = 12;
      const cols = 3;
      const rows = Math.ceil(p.grids.length / cols);
      const W = pad * 2 + cols * gsz + (cols - 1) * gapX;
      const H = pad * 2 + rows * gsz + (rows - 1) * gapY;
      let s = '';
      p.grids.forEach((g, gi) => {
        const gr = Math.floor(gi / cols);
        const gc = gi % cols;
        const gx = pad + gc * (gsz + gapX);
        const gy = pad + gr * (gsz + gapY);
        g.cells.forEach((it, ci) => {
          const r = Math.floor(ci / 2);
          const c = ci % 2;
          s += PT.tileCell(gx + c * csz, gy + r * csz, csz, it.kind || g.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: it.fill || g.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#222222', 'stroke-width': 1.0
          });
        });
        s += PT.rect(gx, gy, gsz, gsz, { fill: 'none', stroke: '#111111', 'stroke-width': 1.3 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_156",
    img_ids: ["IMG_156"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 오목 오각형 (위 홈)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#e8f4fd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_157",
    img_ids: ["IMG_157"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 오목 오각형 (왼쪽 홈)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 270
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0,
          "fill": "#e8f4fd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_158",
    img_ids: ["IMG_158"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 오목 오각형 (오른쪽 홈)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 180,
          "fill": "#e8f4fd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_159",
    img_ids: ["IMG_159"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 오목 오각형 (아래 홈)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 180
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 270,
          "fill": "#e8f4fd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_160",
    img_ids: ["IMG_160"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 납작 오목 오각형",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      2.5
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      4
                ],
                [
                      1,
                      4
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 24,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      2.5
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      4
                ],
                [
                      1,
                      4
                ]
          ],
          "rot": 90,
          "fill": "#e8f4fd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_161",
    img_ids: ["IMG_161"],
    classification: "STD",
    strategy: "STD",
    title: "파란 사다리꼴 도형 돌리기·뒤집기 6개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "fill": "#5b8def",
          "size": 48,
          "gap": 16,
          "cols": 3,
          "items": [
                {
                      "rot": 0,
                      "flipX": false
                },
                {
                      "rot": 180,
                      "flipX": false
                },
                {
                      "rot": 0,
                      "flipX": true
                },
                {
                      "rot": 90,
                      "flipX": false
                },
                {
                      "rot": 270,
                      "flipX": false
                },
                {
                      "rot": 180,
                      "flipX": true
                }
          ]
    },
    variationParams: {
          "fill": "#52b788",
          "size": 48,
          "gap": 16,
          "cols": 3,
          "items": [
                {
                      "rot": 90,
                      "flipX": false
                },
                {
                      "rot": 0,
                      "flipX": false
                },
                {
                      "rot": 180,
                      "flipX": false
                },
                {
                      "rot": 270,
                      "flipX": false
                },
                {
                      "rot": 90,
                      "flipX": true
                },
                {
                      "rot": 0,
                      "flipX": true
                }
          ]
    },
    render(p, PT) {
      const sz = p.size || 48, gap = p.gap || 16, cols = p.cols || 3, pad = 12;
      const rows = Math.ceil(p.items.length / cols);
      const W = pad * 2 + cols * sz + (cols - 1) * gap;
      const H = pad * 2 + rows * sz + (rows - 1) * gap;
      let s = '';
      p.items.forEach((it, idx) => {
        const r = Math.floor(idx / cols), c = idx % cols;
        const x = pad + c * (sz + gap), y = pad + r * (sz + gap);
        s += PT.rect(x, y, sz, sz, { fill: '#ffffff', stroke: '#333333', 'stroke-width': 1.2 });
        const m = sz * 0.14;
        const base = [[x + m, y + m * 1.1], [x + sz - m, y + m * 2.0], [x + sz - m, y + sz - m], [x + m, y + sz - m]];
        const pts = PT.transformPts(base, x + sz / 2, y + sz / 2, it.rot || 0, !!it.flipX, !!it.flipY);
        s += PT.polygon(pts, { fill: p.fill || '#5b8def', stroke: '#1e3a8a', 'stroke-width': 1.2 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_162",
    img_ids: ["IMG_162"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 직각사다리꼴 (IMG_162)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      2
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      2
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_163",
    img_ids: ["IMG_163"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 삼각형 (IMG_163)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      4,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      4,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_164",
    img_ids: ["IMG_164"],
    classification: "STD",
    strategy: "STD",
    title: "직각삼각형 밀기 (우하 직각)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 122,
          "h": 84,
          "pts": [
                [
                      10,
                      74
                ],
                [
                      112,
                      74
                ],
                [
                      112,
                      10
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 122,
          "h": 84,
          "pts": [
                [
                      10,
                      74
                ],
                [
                      112,
                      74
                ],
                [
                      112,
                      10
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "fill": "#e9f5db"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_165",
    img_ids: ["IMG_165"],
    classification: "STD",
    strategy: "STD",
    title: "직각삼각형 밀기 (좌상 직각)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 122,
          "h": 84,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      112,
                      10
                ],
                [
                      10,
                      74
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 122,
          "h": 84,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      112,
                      10
                ],
                [
                      10,
                      74
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "fill": "#e9f5db"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_166",
    img_ids: ["IMG_166"],
    classification: "STD",
    strategy: "STD",
    title: "직각삼각형 밀기 (우상 직각)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 122,
          "h": 84,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      112,
                      10
                ],
                [
                      112,
                      74
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 122,
          "h": 84,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      112,
                      10
                ],
                [
                      112,
                      74
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "fill": "#e9f5db"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_167",
    img_ids: ["IMG_167"],
    classification: "STD",
    strategy: "STD",
    title: "직각삼각형 밀기 (세로 우상 직각)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 84,
          "h": 122,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      74,
                      10
                ],
                [
                      74,
                      112
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 84,
          "h": 122,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      74,
                      10
                ],
                [
                      74,
                      112
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "fill": "#e9f5db"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_168",
    img_ids: ["IMG_168"],
    classification: "STD",
    strategy: "STD",
    title: "직각삼각형 밀기 (세로 좌하 직각)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 84,
          "h": 122,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      10,
                      112
                ],
                [
                      74,
                      112
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 84,
          "h": 122,
          "pts": [
                [
                      10,
                      10
                ],
                [
                      10,
                      112
                ],
                [
                      74,
                      112
                ]
          ],
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "fill": "#e9f5db"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_169",
    img_ids: ["IMG_169"],
    classification: "STD",
    strategy: "STD",
    title: "좌우 뒤집기 대칭축 기호",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "len": 120,
          "orientation": "vertical"
    },
    variationParams: {
          "len": 120,
          "orientation": "horizontal"
    },
    render(p, PT) {
      const isH = p.orientation === 'horizontal';
      const W = isH ? (p.len || 120) + 24 : 56;
      const H = isH ? 56 : (p.len || 120) + 24;
      const s = PT.flipAxis(W / 2, H / 2, p.len || 120, p.orientation || 'vertical');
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_170",
    img_ids: ["IMG_170"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 삼각형 (IMG_170)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      3,
                      1
                ],
                [
                      5,
                      4
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      3,
                      1
                ],
                [
                      5,
                      4
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_171",
    img_ids: ["IMG_171"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 위 직각사다리꼴 (IMG_171)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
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
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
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
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_172",
    img_ids: ["IMG_172"],
    classification: "STD",
    strategy: "STD",
    title: "세 자리 디지털 수 카드 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cards": [
                "961",
                "196",
                "169",
                "691",
                "916"
          ],
          "fill": "#111111"
    },
    variationParams: {
          "cards": [
                "806",
                "908",
                "608",
                "809",
                "680"
          ],
          "fill": "#1d3557"
    },
    render(p, PT) {
      const cw = 84, ch = 46, gapX = 12, gapY = 12, pad = 12;
      const cols = 3, rows = 2;
      const W = pad * 2 + cols * cw + (cols - 1) * gapX;
      const H = pad * 2 + rows * ch + (rows - 1) * gapY;
      let s = '';
      p.cards.forEach((numStr, idx) => {
        const r = Math.floor(idx / cols), c = idx % cols;
        const x = pad + c * (cw + gapX);
        const y = pad + r * (ch + gapY);
        s += PT.rect(x, y, cw, ch, { fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.4 });
        const dw = 18, dh = 32, dgap = 7;
        const sx0 = x + (cw - (dw * 3 + dgap * 2)) / 2;
        const sy0 = y + (ch - dh) / 2;
        for (let i = 0; i < 3; i++) {
          s += PT.sevenSegDigit(sx0 + i * (dw + dgap), sy0, dw, dh, numStr[i], { fill: p.fill || '#111111', thick: 3.4, gap: 0.7 });
        }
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_173",
    img_ids: ["IMG_173"],
    classification: "STD",
    strategy: "STD",
    title: "시계 방향 90° 돌리기 기호",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "angle": 90,
          "dir": "cw",
          "r": 38
    },
    variationParams: {
          "angle": 180,
          "dir": "cw",
          "r": 38
    },
    render(p, PT) {
      const r = p.r || 38;
      const pad = 12;
      const cx = pad + r, cy = pad + r;
      const s = PT.rotWheel(cx, cy, r, p.angle, p.dir);
      return PT.svg((pad + r) * 2, (pad + r) * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_174",
    img_ids: ["IMG_174"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기로 만든 초록 무늬 5개 보기 (사각형)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "fill": "#9be066",
          "cellSize": 26,
          "grids": [
                {
                      "kind": "green_diag_tri",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "kind": "chevron_half",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            }
                      ]
                },
                {
                      "kind": "rect_bar",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "kind": "tri_left_mid",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "kind": "small_sq",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                }
          ]
    },
    variationParams: {
          "fill": "#72c2e8",
          "cellSize": 26,
          "grids": [
                {
                      "kind": "rect_bar",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 0
                            }
                      ]
                },
                {
                      "kind": "green_diag_tri",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 270
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "kind": "chevron_half",
                      "cells": [
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            },
                            {
                                  "rot": 0
                            },
                            {
                                  "flipX": true
                            }
                      ]
                },
                {
                      "kind": "tri_left_mid",
                      "cells": [
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            },
                            {
                                  "rot": 180
                            }
                      ]
                },
                {
                      "kind": "small_sq",
                      "cells": [
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            },
                            {
                                  "rot": 90
                            }
                      ]
                }
          ]
    },
    render(p, PT) {
      const csz = p.cellSize || 24;
      const gsz = csz * 2;
      const gapX = 20, gapY = 16, pad = 12;
      const cols = 3;
      const rows = Math.ceil(p.grids.length / cols);
      const W = pad * 2 + cols * gsz + (cols - 1) * gapX;
      const H = pad * 2 + rows * gsz + (rows - 1) * gapY;
      let s = '';
      p.grids.forEach((g, gi) => {
        const gr = Math.floor(gi / cols);
        const gc = gi % cols;
        const gx = pad + gc * (gsz + gapX);
        const gy = pad + gr * (gsz + gapY);
        g.cells.forEach((it, ci) => {
          const r = Math.floor(ci / 2);
          const c = ci % 2;
          s += PT.tileCell(gx + c * csz, gy + r * csz, csz, it.kind || g.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: it.fill || g.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#222222', 'stroke-width': 1.0
          });
        });
        s += PT.rect(gx, gy, gsz, gsz, { fill: 'none', stroke: '#111111', 'stroke-width': 1.3 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_175",
    img_ids: ["IMG_175"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 ㄱ자 경사 도형 (기본)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      3,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      3,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_176",
    img_ids: ["IMG_176"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 ㄱ자 경사 도형 (보기1)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      3
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      3
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_177",
    img_ids: ["IMG_177"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 ㄱ자 경사 도형 (보기2)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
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
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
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
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_178",
    img_ids: ["IMG_178"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 ㄱ자 경사 도형 (보기3)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      3
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      3
                ],
                [
                      3,
                      3
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 90,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_179",
    img_ids: ["IMG_179"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 ㄱ자 경사 도형 (보기4)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      3,
                      5
                ],
                [
                      3,
                      3
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      3,
                      5
                ],
                [
                      3,
                      3
                ]
          ],
          "rot": 90,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_180",
    img_ids: ["IMG_180"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 ㄱ자 경사 도형 (보기5)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      3,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ],
                [
                      3,
                      3
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      3,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ],
                [
                      3,
                      3
                ]
          ],
          "rot": 90,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_181",
    img_ids: ["IMG_181"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 모서리 잘린 오각형",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      2,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ],
                [
                      1,
                      3
                ]
          ]
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      2,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      1,
                      5
                ],
                [
                      1,
                      3
                ]
          ],
          "rot": 180,
          "fill": "#e0fbfc"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_182",
    img_ids: ["IMG_182"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 둔각삼각형 (기본)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      4,
                      1
                ],
                [
                      5,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      4,
                      1
                ],
                [
                      5,
                      5
                ]
          ],
          "flipY": true,
          "fill": "#fde2e4"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_183",
    img_ids: ["IMG_183"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 둔각삼각형 (㉠)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      5
                ],
                [
                      5,
                      1
                ],
                [
                      4,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      5
                ],
                [
                      5,
                      1
                ],
                [
                      4,
                      5
                ]
          ],
          "flipY": true,
          "fill": "#fde2e4"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_184",
    img_ids: ["IMG_184"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 둔각삼각형 (㉡)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      2,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      1,
                      1
                ],
                [
                      5,
                      5
                ],
                [
                      2,
                      5
                ]
          ],
          "flipY": true,
          "fill": "#fde2e4"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_185",
    img_ids: ["IMG_185"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 둔각삼각형 (㉢)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      2,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      1,
                      5
                ]
          ],
          "rot": 0
    },
    variationParams: {
          "cols": 6,
          "rows": 6,
          "cell": 26,
          "pts": [
                [
                      2,
                      1
                ],
                [
                      5,
                      1
                ],
                [
                      1,
                      5
                ]
          ],
          "flipY": true,
          "fill": "#fde2e4"
    },
    render(p, PT) {
      const cols = p.cols || 6;
      const rows = p.rows || 6;
      const cell = p.cell || 26;
      const pad = 12;
      const W = pad * 2 + cols * cell;
      const H = pad * 2 + rows * cell;
      const s = PT.gridPoly(pad, pad, cols, rows, cell, p.pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
        rot: p.rot || 0,
        flipX: !!p.flipX,
        flipY: !!p.flipY,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_186",
    img_ids: ["IMG_186"],
    classification: "STD",
    strategy: "STD",
    title: "보라 사다리꼴 타일 돌리기 5개 보기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "trap_diag",
          "fill": "#8e73d6",
          "size": 48,
          "gap": 16,
          "cols": 3,
          "items": [
                {
                      "rot": 0,
                      "flipY": true
                },
                {
                      "rot": 180,
                      "flipX": false
                },
                {
                      "rot": 270,
                      "flipX": false
                },
                {
                      "rot": 90,
                      "flipX": false
                },
                {
                      "rot": 0,
                      "flipX": false
                }
          ]
    },
    variationParams: {
          "kind": "trap_diag",
          "fill": "#4895ef",
          "size": 48,
          "gap": 16,
          "cols": 3,
          "items": [
                {
                      "rot": 0,
                      "flipX": false
                },
                {
                      "rot": 90,
                      "flipX": false
                },
                {
                      "rot": 180,
                      "flipX": false
                },
                {
                      "rot": 270,
                      "flipX": false
                },
                {
                      "rot": 90,
                      "flipX": true
                }
          ]
    },
    render(p, PT) {
      const sz = p.size || 54;
      const gap = p.gap || 16;
      const cols = p.cols || 3;
      const rows = Math.ceil(p.items.length / cols);
      const pad = 12;
      const W = pad * 2 + cols * sz + (cols - 1) * gap;
      const H = pad * 2 + rows * sz + (rows - 1) * gap;
      let s = '';
      p.items.forEach((it, idx) => {
        const r = Math.floor(idx / cols);
        const c = idx % cols;
        const x = pad + c * (sz + gap);
        const y = pad + r * (sz + gap);
        if (it.invert) {
          s += PT.tileCell(x, y, sz, p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: '#ffffff', bg: p.fill || '#9074d4', stroke: '#111111', 'stroke-width': 1.4
          });
        } else {
          s += PT.tileCell(x, y, sz, p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
            fill: p.fill || '#9074d4', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.4
          });
        }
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_187",
    img_ids: ["IMG_187"],
    classification: "STD",
    strategy: "STD",
    title: "보라 사다리꼴 타일 (기본)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "trap_diag",
          "fill": "#8e73d6",
          "size": 92,
          "rot": 0,
          "flipX": false
    },
    variationParams: {
          "kind": "trap_diag",
          "fill": "#4895ef",
          "size": 92,
          "rot": 90,
          "flipX": false
    },
    render(p, PT) {
      const sz = p.size || 96;
      const pad = 12;
      const s = PT.tileCell(pad, pad, sz, p.kind, p.rot || 0, !!p.flipX, !!p.flipY, {
        fill: p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 2.0
      });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_188",
    img_ids: ["IMG_188"],
    classification: "STD",
    strategy: "STD",
    title: "보라 사다리꼴 타일 (180°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "trap_diag",
          "fill": "#8e73d6",
          "size": 92,
          "rot": 180,
          "flipX": false
    },
    variationParams: {
          "kind": "trap_diag",
          "fill": "#4895ef",
          "size": 92,
          "rot": 270,
          "flipX": false
    },
    render(p, PT) {
      const sz = p.size || 96;
      const pad = 12;
      const s = PT.tileCell(pad, pad, sz, p.kind, p.rot || 0, !!p.flipX, !!p.flipY, {
        fill: p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 2.0
      });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_189",
    img_ids: ["IMG_189"],
    classification: "STD",
    strategy: "STD",
    title: "보라 사다리꼴 타일 (270°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "trap_diag",
          "fill": "#8e73d6",
          "size": 92,
          "rot": 270,
          "flipX": false
    },
    variationParams: {
          "kind": "trap_diag",
          "fill": "#4895ef",
          "size": 92,
          "rot": 0,
          "flipX": false
    },
    render(p, PT) {
      const sz = p.size || 96;
      const pad = 12;
      const s = PT.tileCell(pad, pad, sz, p.kind, p.rot || 0, !!p.flipX, !!p.flipY, {
        fill: p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 2.0
      });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_190",
    img_ids: ["IMG_190"],
    classification: "STD",
    strategy: "STD",
    title: "보라 사다리꼴 타일 (90°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "trap_diag",
          "fill": "#8e73d6",
          "size": 92,
          "rot": 90,
          "flipX": false
    },
    variationParams: {
          "kind": "trap_diag",
          "fill": "#4895ef",
          "size": 92,
          "rot": 180,
          "flipX": false
    },
    render(p, PT) {
      const sz = p.size || 96;
      const pad = 12;
      const s = PT.tileCell(pad, pad, sz, p.kind, p.rot || 0, !!p.flipX, !!p.flipY, {
        fill: p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 2.0
      });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_191",
    img_ids: ["IMG_191"],
    classification: "STD",
    strategy: "STD",
    title: "초록 정사각형+분홍 삼각형 (기본)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "sq": 58,
          "triH": 34,
          "rot": 0,
          "flipX": false,
          "flipY": false,
          "sqFill": "#1db978",
          "triFill": "#f7a1c4"
    },
    variationParams: {
          "sq": 58,
          "triH": 34,
          "rot": 90,
          "flipX": true,
          "flipY": false,
          "sqFill": "#4cc9f0",
          "triFill": "#ffd166"
    },
    render(p, PT) {
      const sq = p.sq || 58;
      const triH = p.triH || 34;
      const W = 124, H = 124;
      const cx = W / 2, cy = H / 2;
      // Base: green square at top [x0..x0+sq, y0..y0+sq], pink triangle below [(x0,y0+sq), (x0+sq,y0+sq), (x0,y0+sq+triH)]
      const x0 = cx - sq / 2;
      const y0 = cy - (sq + triH) / 2;
      const sqPts = [[x0, y0], [x0 + sq, y0], [x0 + sq, y0 + sq], [x0, y0 + sq]];
      const triPts = [[x0, y0 + sq], [x0 + sq, y0 + sq], [x0, y0 + sq + triH]];
      const sPts = PT.transformPts(sqPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const tPts = PT.transformPts(triPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.polygon(sPts, { fill: p.sqFill || '#1db978', stroke: '#111111', 'stroke-width': 2.0 });
      s += PT.polygon(tPts, { fill: p.triFill || '#f7a1c4', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_192",
    img_ids: ["IMG_192"],
    classification: "STD",
    strategy: "STD",
    title: "초록 정사각형+분홍 삼각형 (보기1)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "sq": 58,
          "triH": 34,
          "rot": 270,
          "flipX": true,
          "flipY": false,
          "sqFill": "#1db978",
          "triFill": "#f7a1c4"
    },
    variationParams: {
          "sq": 58,
          "triH": 34,
          "rot": 0,
          "flipX": false,
          "flipY": false,
          "sqFill": "#4cc9f0",
          "triFill": "#ffd166"
    },
    render(p, PT) {
      const sq = p.sq || 58;
      const triH = p.triH || 34;
      const W = 124, H = 124;
      const cx = W / 2, cy = H / 2;
      // Base: green square at top [x0..x0+sq, y0..y0+sq], pink triangle below [(x0,y0+sq), (x0+sq,y0+sq), (x0,y0+sq+triH)]
      const x0 = cx - sq / 2;
      const y0 = cy - (sq + triH) / 2;
      const sqPts = [[x0, y0], [x0 + sq, y0], [x0 + sq, y0 + sq], [x0, y0 + sq]];
      const triPts = [[x0, y0 + sq], [x0 + sq, y0 + sq], [x0, y0 + sq + triH]];
      const sPts = PT.transformPts(sqPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const tPts = PT.transformPts(triPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.polygon(sPts, { fill: p.sqFill || '#1db978', stroke: '#111111', 'stroke-width': 2.0 });
      s += PT.polygon(tPts, { fill: p.triFill || '#f7a1c4', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_193",
    img_ids: ["IMG_193"],
    classification: "STD",
    strategy: "STD",
    title: "초록 정사각형+분홍 삼각형 (보기2)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "sq": 58,
          "triH": 34,
          "rot": 180,
          "flipX": false,
          "flipY": false,
          "sqFill": "#1db978",
          "triFill": "#f7a1c4"
    },
    variationParams: {
          "sq": 58,
          "triH": 34,
          "rot": 270,
          "flipX": true,
          "flipY": false,
          "sqFill": "#4cc9f0",
          "triFill": "#ffd166"
    },
    render(p, PT) {
      const sq = p.sq || 58;
      const triH = p.triH || 34;
      const W = 124, H = 124;
      const cx = W / 2, cy = H / 2;
      // Base: green square at top [x0..x0+sq, y0..y0+sq], pink triangle below [(x0,y0+sq), (x0+sq,y0+sq), (x0,y0+sq+triH)]
      const x0 = cx - sq / 2;
      const y0 = cy - (sq + triH) / 2;
      const sqPts = [[x0, y0], [x0 + sq, y0], [x0 + sq, y0 + sq], [x0, y0 + sq]];
      const triPts = [[x0, y0 + sq], [x0 + sq, y0 + sq], [x0, y0 + sq + triH]];
      const sPts = PT.transformPts(sqPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const tPts = PT.transformPts(triPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.polygon(sPts, { fill: p.sqFill || '#1db978', stroke: '#111111', 'stroke-width': 2.0 });
      s += PT.polygon(tPts, { fill: p.triFill || '#f7a1c4', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_194",
    img_ids: ["IMG_194"],
    classification: "STD",
    strategy: "STD",
    title: "초록 정사각형+분홍 삼각형 (보기3)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "sq": 58,
          "triH": 34,
          "rot": 270,
          "flipX": false,
          "flipY": false,
          "sqFill": "#1db978",
          "triFill": "#f7a1c4"
    },
    variationParams: {
          "sq": 58,
          "triH": 34,
          "rot": 0,
          "flipX": true,
          "flipY": false,
          "sqFill": "#4cc9f0",
          "triFill": "#ffd166"
    },
    render(p, PT) {
      const sq = p.sq || 58;
      const triH = p.triH || 34;
      const W = 124, H = 124;
      const cx = W / 2, cy = H / 2;
      // Base: green square at top [x0..x0+sq, y0..y0+sq], pink triangle below [(x0,y0+sq), (x0+sq,y0+sq), (x0,y0+sq+triH)]
      const x0 = cx - sq / 2;
      const y0 = cy - (sq + triH) / 2;
      const sqPts = [[x0, y0], [x0 + sq, y0], [x0 + sq, y0 + sq], [x0, y0 + sq]];
      const triPts = [[x0, y0 + sq], [x0 + sq, y0 + sq], [x0, y0 + sq + triH]];
      const sPts = PT.transformPts(sqPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const tPts = PT.transformPts(triPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.polygon(sPts, { fill: p.sqFill || '#1db978', stroke: '#111111', 'stroke-width': 2.0 });
      s += PT.polygon(tPts, { fill: p.triFill || '#f7a1c4', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_195",
    img_ids: ["IMG_195"],
    classification: "STD",
    strategy: "STD",
    title: "초록 정사각형+분홍 삼각형 (보기4)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "sq": 58,
          "triH": 34,
          "rot": 90,
          "flipX": false,
          "flipY": false,
          "sqFill": "#1db978",
          "triFill": "#f7a1c4"
    },
    variationParams: {
          "sq": 58,
          "triH": 34,
          "rot": 180,
          "flipX": true,
          "flipY": false,
          "sqFill": "#4cc9f0",
          "triFill": "#ffd166"
    },
    render(p, PT) {
      const sq = p.sq || 58;
      const triH = p.triH || 34;
      const W = 124, H = 124;
      const cx = W / 2, cy = H / 2;
      // Base: green square at top [x0..x0+sq, y0..y0+sq], pink triangle below [(x0,y0+sq), (x0+sq,y0+sq), (x0,y0+sq+triH)]
      const x0 = cx - sq / 2;
      const y0 = cy - (sq + triH) / 2;
      const sqPts = [[x0, y0], [x0 + sq, y0], [x0 + sq, y0 + sq], [x0, y0 + sq]];
      const triPts = [[x0, y0 + sq], [x0 + sq, y0 + sq], [x0, y0 + sq + triH]];
      const sPts = PT.transformPts(sqPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const tPts = PT.transformPts(triPts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      let s = PT.polygon(sPts, { fill: p.sqFill || '#1db978', stroke: '#111111', 'stroke-width': 2.0 });
      s += PT.polygon(tPts, { fill: p.triFill || '#f7a1c4', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_196",
    img_ids: ["IMG_196"],
    classification: "STD",
    strategy: "STD",
    title: "모눈종이 조각 밀기 정사각형 완성",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "cols": 15,
          "rows": 6,
          "cell": 20,
          "pieceOffsetCol": 10,
          "pieceOffsetRow": 1,
          "unitLabel": "1 cm"
    },
    variationParams: {
          "cols": 15,
          "rows": 6,
          "cell": 20,
          "pieceOffsetCol": 11,
          "pieceOffsetRow": 2,
          "unitLabel": "1 cm"
    },
    render(p, PT) {
      const cols = p.cols || 15, rows = p.rows || 6, c = p.cell || 20;
      const padL = 32, padT = 22, padR = 12, padB = 12;
      const W = padL + cols * c + padR;
      const H = padT + rows * c + padB;
      let s = PT.dottedGrid(padL, padT, cols, rows, c);
      // 1 cm top and left markers
      s += PT.text(padL + c / 2, padT - 10, p.unitLabel || '1 cm', { 'font-size': 10 });
      s += PT.text(padL - 16, padT + c / 2, p.unitLabel || '1 cm', { 'font-size': 10 });
      // Fixed puzzle pieces inside cols 2..6, rows 1..5 (leaving col 6 rows 1..3 empty for 1x3 green bar)
      const blocks = [
        // [col, row, w, h, color]
        [2, 1, 1, 3, '#5dade2'], // blue 1x3
        [3, 1, 2, 1, '#ec5858'], // red 2x1
        [5, 1, 1, 2, '#f59ab4'], // pink 1x2
        [3, 2, 2, 1, '#5dade2'], // blue 2x1? Actually orange/red/yellow mix
        [3, 3, 1, 1, '#f4a261'], // orange
        [4, 2, 1, 2, '#ec5858'], // red
        [5, 3, 1, 1, '#f7d154'], // yellow
        [2, 4, 2, 2, '#f48c06'], // orange 2x2
        [4, 4, 3, 1, '#f7d154'], // yellow 3x1
        [4, 5, 3, 1, '#a67ce0'], // purple 3x1
      ];
      blocks.forEach(([bc, br, bw, bh, fill]) => {
        s += PT.rect(padL + bc * c, padT + br * c, bw * c, bh * c, { fill, stroke: '#333333', 'stroke-width': 1.2 });
        // internal unit lines
        for (let i = 1; i < bw; i++) s += PT.line(padL + (bc + i) * c, padT + br * c, padL + (bc + i) * c, padT + (br + bh) * c, { stroke: '#555555', 'stroke-width': 0.7 });
        for (let j = 1; j < bh; j++) s += PT.line(padL + bc * c, padT + (br + j) * c, padL + (bc + bw) * c, padT + (br + j) * c, { stroke: '#555555', 'stroke-width': 0.7 });
      });
      // Loose 1x3 green bar
      const pc = p.pieceOffsetCol != null ? p.pieceOffsetCol : 10;
      const pr = p.pieceOffsetRow != null ? p.pieceOffsetRow : 1;
      s += PT.rect(padL + pc * c, padT + pr * c, c, 3 * c, { fill: '#52b738', stroke: '#1b4332', 'stroke-width': 1.4 });
      s += PT.line(padL + pc * c, padT + (pr + 1) * c, padL + (pc + 1) * c, padT + (pr + 1) * c, { stroke: '#1b4332', 'stroke-width': 0.8 });
      s += PT.line(padL + pc * c, padT + (pr + 2) * c, padL + (pc + 1) * c, padT + (pr + 2) * c, { stroke: '#1b4332', 'stroke-width': 0.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_197",
    img_ids: ["IMG_197"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기 방향 쌍 (시계 90°, 시계 270°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "r": 34,
          "left": {
                "angle": 90,
                "dir": "cw"
          },
          "right": {
                "angle": 270,
                "dir": "cw"
          }
    },
    variationParams: {
          "r": 34,
          "left": {
                "angle": 270,
                "dir": "cw"
          },
          "right": {
                "angle": 90,
                "dir": "cw"
          }
    },
    render(p, PT) {
      const r = p.r || 34;
      const gap = 22;
      const pad = 12;
      const W = pad * 2 + r * 4 + gap;
      const H = pad * 2 + r * 2;
      let s = PT.rotWheel(pad + r, pad + r, r, p.left.angle, p.left.dir);
      s += PT.rotWheel(pad + r * 3 + gap, pad + r, r, p.right.angle, p.right.dir);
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_198",
    img_ids: ["IMG_198"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기 방향 쌍 (반시계 180°, 시계 360°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "r": 34,
          "left": {
                "angle": 180,
                "dir": "ccw"
          },
          "right": {
                "angle": 360,
                "dir": "cw"
          }
    },
    variationParams: {
          "r": 34,
          "left": {
                "angle": 360,
                "dir": "cw"
          },
          "right": {
                "angle": 180,
                "dir": "ccw"
          }
    },
    render(p, PT) {
      const r = p.r || 34;
      const gap = 22;
      const pad = 12;
      const W = pad * 2 + r * 4 + gap;
      const H = pad * 2 + r * 2;
      let s = PT.rotWheel(pad + r, pad + r, r, p.left.angle, p.left.dir);
      s += PT.rotWheel(pad + r * 3 + gap, pad + r, r, p.right.angle, p.right.dir);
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_199",
    img_ids: ["IMG_199"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기 방향 쌍 (반시계 90°, 시계 270°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "r": 34,
          "left": {
                "angle": 90,
                "dir": "ccw"
          },
          "right": {
                "angle": 270,
                "dir": "cw"
          }
    },
    variationParams: {
          "r": 34,
          "left": {
                "angle": 270,
                "dir": "cw"
          },
          "right": {
                "angle": 90,
                "dir": "ccw"
          }
    },
    render(p, PT) {
      const r = p.r || 34;
      const gap = 22;
      const pad = 12;
      const W = pad * 2 + r * 4 + gap;
      const H = pad * 2 + r * 2;
      let s = PT.rotWheel(pad + r, pad + r, r, p.left.angle, p.left.dir);
      s += PT.rotWheel(pad + r * 3 + gap, pad + r, r, p.right.angle, p.right.dir);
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_200",
    img_ids: ["IMG_200"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기 방향 쌍 (반시계 270°, 시계 270°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "r": 34,
          "left": {
                "angle": 270,
                "dir": "ccw"
          },
          "right": {
                "angle": 270,
                "dir": "cw"
          }
    },
    variationParams: {
          "r": 34,
          "left": {
                "angle": 270,
                "dir": "cw"
          },
          "right": {
                "angle": 270,
                "dir": "ccw"
          }
    },
    render(p, PT) {
      const r = p.r || 34;
      const gap = 22;
      const pad = 12;
      const W = pad * 2 + r * 4 + gap;
      const H = pad * 2 + r * 2;
      let s = PT.rotWheel(pad + r, pad + r, r, p.left.angle, p.left.dir);
      s += PT.rotWheel(pad + r * 3 + gap, pad + r, r, p.right.angle, p.right.dir);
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_201",
    img_ids: ["IMG_201"],
    classification: "STD",
    strategy: "STD",
    title: "원 (180° 돌리기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "r": 42,
          "stroke": "#111111"
    },
    variationParams: {
          "r": 42,
          "stroke": "#1d3557",
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = 108, H = 108;
      return PT.svg(W, H, PT.circle(W/2, H/2, p.r || 42, { fill: p.fill || 'none', stroke: p.stroke || '#111111', 'stroke-width': 2.3 }), { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_202",
    img_ids: ["IMG_202"],
    classification: "STD",
    strategy: "STD",
    title: "계단형 육각형 (180° 점대칭)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 124,
          "h": 84,
          "pts": [
                [
                      12,
                      12
                ],
                [
                      72,
                      12
                ],
                [
                      72,
                      42
                ],
                [
                      112,
                      42
                ],
                [
                      112,
                      72
                ],
                [
                      52,
                      72
                ],
                [
                      52,
                      42
                ],
                [
                      12,
                      42
                ]
          ]
    },
    variationParams: {
          "w": 124,
          "h": 84,
          "pts": [
                [
                      12,
                      12
                ],
                [
                      72,
                      12
                ],
                [
                      72,
                      42
                ],
                [
                      112,
                      42
                ],
                [
                      112,
                      72
                ],
                [
                      52,
                      72
                ],
                [
                      52,
                      42
                ],
                [
                      12,
                      42
                ]
          ],
          "flipX": true,
          "fill": "#e8f4fd"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_203",
    img_ids: ["IMG_203"],
    classification: "STD",
    strategy: "STD",
    title: "정삼각형 (180° 비대칭)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 112,
          "h": 100,
          "pts": [
                [
                      56,
                      10
                ],
                [
                      102,
                      90
                ],
                [
                      10,
                      90
                ]
          ]
    },
    variationParams: {
          "w": 112,
          "h": 100,
          "pts": [
                [
                      56,
                      10
                ],
                [
                      102,
                      90
                ],
                [
                      10,
                      90
                ]
          ],
          "rot": 180,
          "fill": "#fde2e4"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_204",
    img_ids: ["IMG_204"],
    classification: "STD",
    strategy: "STD",
    title: "십자 도형 (180° 점대칭)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 108,
          "h": 108,
          "pts": [
                [
                      38,
                      10
                ],
                [
                      70,
                      10
                ],
                [
                      70,
                      38
                ],
                [
                      98,
                      38
                ],
                [
                      98,
                      70
                ],
                [
                      70,
                      70
                ],
                [
                      70,
                      98
                ],
                [
                      38,
                      98
                ],
                [
                      38,
                      70
                ],
                [
                      10,
                      70
                ],
                [
                      10,
                      38
                ],
                [
                      38,
                      38
                ]
          ]
    },
    variationParams: {
          "w": 108,
          "h": 108,
          "pts": [
                [
                      38,
                      10
                ],
                [
                      70,
                      10
                ],
                [
                      70,
                      38
                ],
                [
                      98,
                      38
                ],
                [
                      98,
                      70
                ],
                [
                      70,
                      70
                ],
                [
                      70,
                      98
                ],
                [
                      38,
                      98
                ],
                [
                      38,
                      70
                ],
                [
                      10,
                      70
                ],
                [
                      10,
                      38
                ],
                [
                      38,
                      38
                ]
          ],
          "fill": "#e9f5db"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_205",
    img_ids: ["IMG_205"],
    classification: "STD",
    strategy: "STD",
    title: "평행사변형 (180° 점대칭)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 104,
          "pts": [
                [
                      14,
                      44
                ],
                [
                      96,
                      12
                ],
                [
                      96,
                      60
                ],
                [
                      14,
                      92
                ]
          ]
    },
    variationParams: {
          "w": 110,
          "h": 104,
          "pts": [
                [
                      14,
                      44
                ],
                [
                      96,
                      12
                ],
                [
                      96,
                      60
                ],
                [
                      14,
                      92
                ]
          ],
          "flipX": true,
          "fill": "#fff3cd"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_206",
    img_ids: ["IMG_206"],
    classification: "STD",
    strategy: "STD",
    title: "세 자리 수 카드 (651) 180° 돌리기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digits": "651",
          "borderColor": "#45b017",
          "fill": "#ffd26e"
    },
    variationParams: {
          "digits": "928",
          "borderColor": "#2b7de9",
          "fill": "#bde0fe"
    },
    render(p, PT) {
      const W = 216, H = 128;
      let s = PT.rect(8, 8, W - 16, H - 16, { fill: '#ffffff', stroke: p.borderColor || '#45b017', 'stroke-width': 4.0, rx: 10, ry: 10 });
      const dw = 46, dh = 80, gap = 16;
      const sx0 = (W - (dw * 3 + gap * 2)) / 2;
      const sy0 = (H - dh) / 2;
      for (let i = 0; i < 3; i++) {
        s += PT.blockDigit(sx0 + i * (dw + gap), sy0, dw, dh, p.digits[i], { fill: p.fill || '#ffd26e', stroke: '#222222', 'stroke-width': 1.5 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_207",
    img_ids: ["IMG_207"],
    classification: "STD",
    strategy: "STD",
    title: "돌리기 방향 쌍 (시계 180°, 반시계 270°)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "r": 34,
          "left": {
                "angle": 180,
                "dir": "cw"
          },
          "right": {
                "angle": 270,
                "dir": "ccw"
          }
    },
    variationParams: {
          "r": 34,
          "left": {
                "angle": 270,
                "dir": "ccw"
          },
          "right": {
                "angle": 180,
                "dir": "cw"
          }
    },
    render(p, PT) {
      const r = p.r || 34;
      const gap = 22;
      const pad = 12;
      const W = pad * 2 + r * 4 + gap;
      const H = pad * 2 + r * 2;
      let s = PT.rotWheel(pad + r, pad + r, r, p.left.angle, p.left.dir);
      s += PT.rotWheel(pad + r * 3 + gap, pad + r, r, p.right.angle, p.right.dir);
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_208",
    img_ids: ["IMG_208"],
    classification: "STD",
    strategy: "STD",
    title: "보라 삼각형 기본 조각과 2×2 무늬 3개",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "fill": "#8e73d6",
          "grids": [
                [
                      {
                            "rot": 0
                      },
                      {
                            "rot": 180
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 180
                      }
                ],
                [
                      {
                            "rot": 0
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 0
                      }
                ],
                [
                      {
                            "rot": 0
                      },
                      {
                            "rot": 90
                      },
                      {
                            "rot": 270
                      },
                      {
                            "rot": 180
                      }
                ]
          ]
    },
    variationParams: {
          "fill": "#4895ef",
          "grids": [
                [
                      {
                            "rot": 0
                      },
                      {
                            "rot": 180
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 180
                      }
                ],
                [
                      {
                            "rot": 0
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 0
                      }
                ],
                [
                      {
                            "rot": 90
                      },
                      {
                            "rot": 180
                      },
                      {
                            "rot": 0
                      },
                      {
                            "rot": 270
                      }
                ]
          ]
    },
    render(p, PT) {
      const csz = 30, gsz = csz * 2, gap = 16, pad = 12;
      const W = pad * 2 + csz + gap + 3 * gsz + 2 * gap;
      const H = pad * 2 + gsz;
      let s = PT.tileCell(pad, pad + csz / 2, csz, 'tri_arrow_left', 0, false, false, { fill: p.fill || '#8e73d6', stroke: '#222222', 'stroke-width': 1.2 });
      p.grids.forEach((cells, gi) => {
        const gx = pad + csz + gap + gi * (gsz + gap);
        cells.forEach((it, ci) => {
          const r = Math.floor(ci / 2), c = ci % 2;
          s += PT.tileCell(gx + c * csz, pad + r * csz, csz, 'tri_arrow_left', it.rot || 0, !!it.flipX, !!it.flipY, { fill: p.fill || '#8e73d6', stroke: '#222222', 'stroke-width': 1.1 });
        });
        s += PT.rect(gx, pad, gsz, gsz, { fill: 'none', stroke: '#111111', 'stroke-width': 1.5 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_209",
    img_ids: ["IMG_209"],
    classification: "STD",
    strategy: "STD",
    title: "이등변삼각형 (위쪽 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 108,
          "h": 108,
          "pts": [
                [
                      54,
                      10
                ],
                [
                      98,
                      98
                ],
                [
                      10,
                      98
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 108,
          "h": 108,
          "pts": [
                [
                      54,
                      10
                ],
                [
                      98,
                      98
                ],
                [
                      10,
                      98
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": true,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_210",
    img_ids: ["IMG_210"],
    classification: "STD",
    strategy: "STD",
    title: "평행사변형 (위쪽 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 112,
          "h": 104,
          "pts": [
                [
                      30,
                      10
                ],
                [
                      100,
                      10
                ],
                [
                      82,
                      94
                ],
                [
                      12,
                      94
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 112,
          "h": 104,
          "pts": [
                [
                      30,
                      10
                ],
                [
                      100,
                      10
                ],
                [
                      82,
                      94
                ],
                [
                      12,
                      94
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": true,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_211",
    img_ids: ["IMG_211"],
    classification: "STD",
    strategy: "STD",
    title: "정오각형 (위쪽 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 110,
          "h": 106,
          "pts": [
                [
                      55,
                      10
                ],
                [
                      100,
                      44
                ],
                [
                      82,
                      96
                ],
                [
                      28,
                      96
                ],
                [
                      10,
                      44
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 110,
          "h": 106,
          "pts": [
                [
                      55,
                      10
                ],
                [
                      100,
                      44
                ],
                [
                      82,
                      96
                ],
                [
                      28,
                      96
                ],
                [
                      10,
                      44
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": true,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_212",
    img_ids: ["IMG_212"],
    classification: "STD",
    strategy: "STD",
    title: "마름모 (위쪽 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 136,
          "h": 84,
          "pts": [
                [
                      68,
                      10
                ],
                [
                      126,
                      42
                ],
                [
                      68,
                      74
                ],
                [
                      10,
                      42
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 136,
          "h": 84,
          "pts": [
                [
                      68,
                      10
                ],
                [
                      126,
                      42
                ],
                [
                      68,
                      74
                ],
                [
                      10,
                      42
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": true,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_213",
    img_ids: ["IMG_213"],
    classification: "STD",
    strategy: "STD",
    title: "사각형 (위쪽 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 104,
          "h": 114,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      72,
                      44
                ],
                [
                      90,
                      104
                ],
                [
                      16,
                      104
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 104,
          "h": 114,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      72,
                      44
                ],
                [
                      90,
                      104
                ],
                [
                      16,
                      104
                ]
          ],
          "rot": 0,
          "flipX": false,
          "flipY": true,
          "fill": "#f0f7ff"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_214",
    img_ids: ["IMG_214"],
    classification: "STD",
    strategy: "STD",
    title: "노랑 반원 기본 조각",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "semicircle",
          "fill": "#ffc300",
          "size": 92,
          "rot": 0
    },
    variationParams: {
          "kind": "semicircle",
          "fill": "#52b788",
          "size": 92,
          "rot": 180
    },
    render(p, PT) {
      const sz = p.size || 96;
      const pad = 12;
      const s = PT.tileCell(pad, pad, sz, p.kind, p.rot || 0, !!p.flipX, !!p.flipY, {
        fill: p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 2.0
      });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_215",
    img_ids: ["IMG_215"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 노랑 반원 뒤집기 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "semicircle",
          "fill": "#ffc300",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 180
                },
                {
                      "rot": 0
                },
                {
                      "rot": 180
                }
          ]
    },
    variationParams: {
          "kind": "semicircle",
          "fill": "#52b788",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 90
                },
                {
                      "rot": 90
                },
                {
                      "rot": 270
                },
                {
                      "rot": 270
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_216",
    img_ids: ["IMG_216"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 노랑 반원 돌리기(바람개비) 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "semicircle",
          "fill": "#ffc300",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 90
                },
                {
                      "rot": 270
                },
                {
                      "rot": 180
                }
          ]
    },
    variationParams: {
          "kind": "semicircle",
          "fill": "#52b788",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 180
                },
                {
                      "rot": 270
                },
                {
                      "rot": 90
                },
                {
                      "rot": 0
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_217",
    img_ids: ["IMG_217"],
    classification: "STD",
    strategy: "STD",
    title: "2×2 노랑 반원 밀기 무늬",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "kind": "semicircle",
          "fill": "#ffc300",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 0
                },
                {
                      "rot": 0
                },
                {
                      "rot": 0
                },
                {
                      "rot": 0
                }
          ]
    },
    variationParams: {
          "kind": "semicircle",
          "fill": "#52b788",
          "cellSize": 50,
          "cells": [
                {
                      "rot": 180
                },
                {
                      "rot": 180
                },
                {
                      "rot": 180
                },
                {
                      "rot": 180
                }
          ]
    },
    render(p, PT) {
      const sz = p.cellSize || 48;
      const pad = 12;
      const W = pad * 2 + sz * 2;
      const H = pad * 2 + sz * 2;
      let s = '';
      p.cells.forEach((it, idx) => {
        const r = Math.floor(idx / 2);
        const c = idx % 2;
        const x = pad + c * sz;
        const y = pad + r * sz;
        s += PT.tileCell(x, y, sz, it.kind || p.kind, it.rot || 0, !!it.flipX, !!it.flipY, {
          fill: it.fill || p.fill || '#f58ca8', bg: '#ffffff', stroke: '#111111', 'stroke-width': 1.6
        });
      });
      s += PT.rect(pad, pad, sz * 2, sz * 2, { fill: 'none', stroke: '#111111', 'stroke-width': 2.0 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_218",
    img_ids: ["IMG_218"],
    classification: "STD",
    strategy: "STD",
    title: "시계 방향 180° 돌리기 기호",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "angle": 180,
          "dir": "cw",
          "r": 38
    },
    variationParams: {
          "angle": 180,
          "dir": "ccw",
          "r": 38
    },
    render(p, PT) {
      const r = p.r || 38;
      const pad = 12;
      const cx = pad + r, cy = pad + r;
      const s = PT.rotWheel(cx, cy, r, p.angle, p.dir);
      return PT.svg((pad + r) * 2, (pad + r) * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_219",
    img_ids: ["IMG_219"],
    classification: "STD",
    strategy: "STD",
    title: "시계 반대 방향 270° 돌리기 기호",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "angle": 270,
          "dir": "ccw",
          "r": 38
    },
    variationParams: {
          "angle": 270,
          "dir": "cw",
          "r": 38
    },
    render(p, PT) {
      const r = p.r || 38;
      const pad = 12;
      const cx = pad + r, cy = pad + r;
      const s = PT.rotWheel(cx, cy, r, p.angle, p.dir);
      return PT.svg((pad + r) * 2, (pad + r) * 2, s, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_220",
    img_ids: ["IMG_220"],
    classification: "STD",
    strategy: "STD",
    title: "연노랑 ㄷ형 다각형 밀기 (기본)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 122,
          "h": 112,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      48,
                      10
                ],
                [
                      48,
                      66
                ],
                [
                      74,
                      66
                ],
                [
                      74,
                      48
                ],
                [
                      106,
                      48
                ],
                [
                      106,
                      102
                ],
                [
                      16,
                      102
                ]
          ],
          "fill": "#fcfcd2",
          "rot": 0,
          "flipX": false,
          "flipY": false
    },
    variationParams: {
          "w": 122,
          "h": 112,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      48,
                      10
                ],
                [
                      48,
                      66
                ],
                [
                      74,
                      66
                ],
                [
                      74,
                      48
                ],
                [
                      106,
                      48
                ],
                [
                      106,
                      102
                ],
                [
                      16,
                      102
                ]
          ],
          "fill": "#d8f3dc",
          "rot": 90,
          "flipX": false,
          "flipY": false
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_221",
    img_ids: ["IMG_221"],
    classification: "STD",
    strategy: "STD",
    title: "연노랑 ㄷ형 다각형 (상하 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 122,
          "h": 112,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      48,
                      10
                ],
                [
                      48,
                      66
                ],
                [
                      74,
                      66
                ],
                [
                      74,
                      48
                ],
                [
                      106,
                      48
                ],
                [
                      106,
                      102
                ],
                [
                      16,
                      102
                ]
          ],
          "fill": "#fcfcd2",
          "rot": 0,
          "flipX": false,
          "flipY": true
    },
    variationParams: {
          "w": 122,
          "h": 112,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      48,
                      10
                ],
                [
                      48,
                      66
                ],
                [
                      74,
                      66
                ],
                [
                      74,
                      48
                ],
                [
                      106,
                      48
                ],
                [
                      106,
                      102
                ],
                [
                      16,
                      102
                ]
          ],
          "fill": "#d8f3dc",
          "rot": 90,
          "flipX": false,
          "flipY": true
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_222",
    img_ids: ["IMG_222"],
    classification: "STD",
    strategy: "STD",
    title: "연노랑 ㄷ형 다각형 (좌우 뒤집기)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 122,
          "h": 112,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      48,
                      10
                ],
                [
                      48,
                      66
                ],
                [
                      74,
                      66
                ],
                [
                      74,
                      48
                ],
                [
                      106,
                      48
                ],
                [
                      106,
                      102
                ],
                [
                      16,
                      102
                ]
          ],
          "fill": "#fcfcd2",
          "rot": 0,
          "flipX": true,
          "flipY": false
    },
    variationParams: {
          "w": 122,
          "h": 112,
          "pts": [
                [
                      16,
                      10
                ],
                [
                      48,
                      10
                ],
                [
                      48,
                      66
                ],
                [
                      74,
                      66
                ],
                [
                      74,
                      48
                ],
                [
                      106,
                      48
                ],
                [
                      106,
                      102
                ],
                [
                      16,
                      102
                ]
          ],
          "fill": "#d8f3dc",
          "rot": 90,
          "flipX": true,
          "flipY": false
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_223",
    img_ids: ["IMG_223"],
    classification: "STD",
    strategy: "STD",
    title: "세 자리 디지털 수 카드 (802) 뒤집기",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "digits": "802",
          "fill": "#111111"
    },
    variationParams: {
          "digits": "805",
          "fill": "#1d3557"
    },
    render(p, PT) {
      const W = 230, H = 136;
      let s = PT.rect(8, 8, W - 16, H - 16, { fill: '#ffffff', stroke: '#111111', 'stroke-width': 2.2 });
      const dw = 48, dh = 88, gap = 22;
      const sx0 = (W - (dw * 3 + gap * 2)) / 2;
      const sy0 = (H - dh) / 2;
      for (let i = 0; i < 3; i++) {
        s += PT.sevenSegDigit(sx0 + i * (dw + gap), sy0, dw, dh, p.digits[i], { fill: p.fill || '#111111', thick: 9.2, gap: 1.6 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_224",
    img_ids: ["IMG_224"],
    classification: "STD",
    strategy: "STD",
    title: "재원이네 반 학생들의 장래 희망 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "재원이네 반 학생들의 장래 희망",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "장래 희망",
          "categories": [
                "가수",
                "배우",
                "운동\n선수",
                "교사",
                "디자\n이너"
          ],
          "values": [
                6,
                4,
                7,
                3,
                6
          ],
          "maxVal": 13,
          "step": 1,
          "majorStep": 5,
          "barColor": "#008c00",
          "colW": 56,
          "rowH": 12,
          "headerW": 82
    },
    variationParams: {
          "title": "민수네 반 학생들의 장래 희망",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "장래 희망",
          "categories": [
                "과학자",
                "의사",
                "운동\n선수",
                "교사",
                "요리사"
          ],
          "values": [
                8,
                5,
                9,
                4,
                6
          ],
          "maxVal": 13,
          "step": 1,
          "majorStep": 5,
          "barColor": "#1d70b8",
          "colW": 56,
          "rowH": 12,
          "headerW": 82
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_225",
    img_ids: ["IMG_225"],
    classification: "UNIQUE",
    strategy: "B",
    title: "날씨 기하 심볼 4종 카드 (저작권 안전 재설계)",
    replacement_plan: "단순 기하 심볼 또는 텍스트 라벨 카드로 재설계",
    defaultParams: {
          "items": [
                {
                      "kind": "sun",
                      "label": "맑음"
                },
                {
                      "kind": "cloud",
                      "label": "흐림"
                },
                {
                      "kind": "rain",
                      "label": "비"
                },
                {
                      "kind": "shower",
                      "label": "소나기"
                }
          ]
    },
    variationParams: {
          "items": [
                {
                      "kind": "sun",
                      "label": "맑음"
                },
                {
                      "kind": "cloud",
                      "label": "구름"
                },
                {
                      "kind": "rain",
                      "label": "비"
                },
                {
                      "kind": "snow",
                      "label": "눈"
                }
          ]
    },
    render(p, PT) {
      const cw = 72, ch = 76, gap = 12, pad = 12;
      const W = pad * 2 + p.items.length * cw + (p.items.length - 1) * gap;
      const H = pad * 2 + ch;
      let s = '';
      p.items.forEach((it, idx) => {
        const x = pad + idx * (cw + gap);
        const y = pad;
        const cx = x + cw / 2, cy = y + 30;
        s += PT.rect(x, y, cw, ch, { fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.3, rx: 8, ry: 8 });
        if (it.kind === 'sun') {
          s += PT.circle(cx, cy, 10, { fill: '#f59e0b', stroke: '#d97706', 'stroke-width': 1.4 });
          for (let k = 0; k < 8; k++) {
            const a = k * Math.PI / 4;
            s += PT.line(cx + 13 * Math.cos(a), cy + 13 * Math.sin(a), cx + 18 * Math.cos(a), cy + 18 * Math.sin(a), { stroke: '#d97706', 'stroke-width': 1.8 });
          }
        } else if (it.kind === 'cloud') {
          s += PT.rect(cx - 17, cy - 2, 34, 13, { fill: '#93c5fd', stroke: '#2563eb', 'stroke-width': 1.3, rx: 6.5, ry: 6.5 });
          s += PT.circle(cx - 5, cy - 4, 8, { fill: '#93c5fd', stroke: '#2563eb', 'stroke-width': 1.3 });
          s += PT.circle(cx + 6, cy - 2, 6.5, { fill: '#93c5fd', stroke: '#2563eb', 'stroke-width': 1.3 });
          s += PT.rect(cx - 15, cy - 1, 30, 10, { fill: '#93c5fd', stroke: 'none', rx: 4, ry: 4 });
        } else if (it.kind === 'rain') {
          // Geometric umbrella canopy + handle + 2 drops
          s += PT.path(`M ${PT.n(cx - 15)} ${PT.n(cy + 2)} A 15 15 0 0 1 ${PT.n(cx + 15)} ${PT.n(cy + 2)} Z`, { fill: '#fb923c', stroke: '#c2410c', 'stroke-width': 1.4 });
          s += PT.line(cx, cy + 2, cx, cy + 14, { stroke: '#475569', 'stroke-width': 1.8 });
          s += PT.path(`M ${PT.n(cx)} ${PT.n(cy + 14)} A 3.5 3.5 0 0 1 ${PT.n(cx - 7)} ${PT.n(cy + 14)}`, { stroke: '#475569', 'stroke-width': 1.8 });
          s += PT.dot(cx - 10, cy - 11, 2.2, '#2563eb');
          s += PT.dot(cx + 9, cy - 12, 2.2, '#2563eb');
        } else if (it.kind === 'shower') {
          s += PT.circle(cx + 8, cy - 8, 7, { fill: '#f59e0b', stroke: '#d97706', 'stroke-width': 1.2 });
          s += PT.rect(cx - 15, cy - 4, 28, 12, { fill: '#93c5fd', stroke: '#2563eb', 'stroke-width': 1.3, rx: 6, ry: 6 });
          s += PT.line(cx - 8, cy + 11, cx - 10, cy + 16, { stroke: '#2563eb', 'stroke-width': 1.8 });
          s += PT.line(cx, cy + 11, cx - 2, cy + 16, { stroke: '#2563eb', 'stroke-width': 1.8 });
          s += PT.line(cx + 8, cy + 11, cx + 6, cy + 16, { stroke: '#2563eb', 'stroke-width': 1.8 });
        } else if (it.kind === 'snow') {
          for (let k = 0; k < 3; k++) {
            const a = k * Math.PI / 3;
            s += PT.line(cx - 13 * Math.cos(a), cy - 13 * Math.sin(a), cx + 13 * Math.cos(a), cy + 13 * Math.sin(a), { stroke: '#0284c7', 'stroke-width': 1.8 });
          }
          s += PT.circle(cx, cy, 4, { fill: '#e0f2fe', stroke: '#0284c7', 'stroke-width': 1.3 });
        }
        s += PT.text(cx, y + ch - 13, it.label, { 'font-size': 12, 'font-weight': '600', fill: '#1e293b' });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_226",
    img_ids: ["IMG_226"],
    classification: "STD",
    strategy: "STD",
    title: "학생별 일주일 동안 읽은 책의 수 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "학생별 일주일 동안 읽은 책의 수",
          "unit": "(권)",
          "yLabel": "책 수",
          "xLabel": "이름",
          "categories": [
                "혜영",
                "효주",
                "현석",
                "진주",
                "태진",
                "지연"
          ],
          "values": [
                12,
                8,
                4,
                9,
                13,
                9
          ],
          "maxVal": 14,
          "step": 1,
          "majorStep": 5,
          "barColor": "#008c00",
          "colW": 50,
          "rowH": 12
    },
    variationParams: {
          "title": "모둠별 한 달 동안 읽은 책의 수",
          "unit": "(권)",
          "yLabel": "책 수",
          "xLabel": "이름",
          "categories": [
                "수민",
                "도윤",
                "서연",
                "지호",
                "하은",
                "우진"
          ],
          "values": [
                10,
                6,
                11,
                7,
                13,
                5
          ],
          "maxVal": 14,
          "step": 1,
          "majorStep": 5,
          "barColor": "#2a9d8f",
          "colW": 50,
          "rowH": 12
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_227",
    img_ids: ["IMG_227"],
    classification: "STD",
    strategy: "STD",
    title: "두 모둠의 오래달리기 기록 비교 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "left": {
                "title": "지원이네 모둠의 오래달리기 기록",
                "unit": "(분)",
                "yLabel": "시간",
                "xLabel": "이름",
                "categories": [
                      "지원",
                      "혜인",
                      "민정",
                      "윤아",
                      "명원"
                ],
                "values": [
                      8,
                      4,
                      3,
                      6,
                      2
                ],
                "maxVal": 12,
                "step": 1,
                "majorStep": 5,
                "barColor": "#008c00",
                "colW": 44,
                "rowH": 11,
                "headerW": 60,
                "catH": 32,
                "fontSize": 11.5
          },
          "right": {
                "title": "성우네 모둠의 오래달리기 기록",
                "unit": "(분)",
                "yLabel": "시간",
                "xLabel": "이름",
                "categories": [
                      "성우",
                      "성진",
                      "한솔",
                      "연아",
                      "진영"
                ],
                "values": [
                      4,
                      6,
                      3,
                      7,
                      8
                ],
                "maxVal": 12,
                "step": 1,
                "majorStep": 5,
                "barColor": "#008c00",
                "colW": 44,
                "rowH": 11,
                "headerW": 60,
                "catH": 32,
                "fontSize": 11.5
          }
    },
    variationParams: {
          "left": {
                "title": "1모둠의 오래달리기 기록",
                "unit": "(분)",
                "yLabel": "시간",
                "xLabel": "이름",
                "categories": [
                      "민준",
                      "서윤",
                      "하준",
                      "지우",
                      "시우"
                ],
                "values": [
                      7,
                      5,
                      4,
                      8,
                      3
                ],
                "maxVal": 12,
                "step": 1,
                "majorStep": 5,
                "barColor": "#2b7de9",
                "colW": 44,
                "rowH": 11,
                "headerW": 60,
                "catH": 32,
                "fontSize": 11.5
          },
          "right": {
                "title": "2모둠의 오래달리기 기록",
                "unit": "(분)",
                "yLabel": "시간",
                "xLabel": "이름",
                "categories": [
                      "유진",
                      "현우",
                      "소율",
                      "도현",
                      "채원"
                ],
                "values": [
                      5,
                      8,
                      6,
                      4,
                      9
                ],
                "maxVal": 12,
                "step": 1,
                "majorStep": 5,
                "barColor": "#2b7de9",
                "colW": 44,
                "rowH": 11,
                "headerW": 60,
                "catH": 32,
                "fontSize": 11.5
          }
    },
    render(p, PT) {
      const r1 = PT.barGraph(Object.assign({ x: 10, y: 10 }, p.left));
      const gap = 20;
      const r2 = PT.barGraph(Object.assign({ x: 10 + r1.width + gap, y: 10 }, p.right));
      const W = 20 + r1.width + gap + r2.width;
      const H = 20 + Math.max(r1.height, r2.height);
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_228",
    img_ids: ["IMG_228"],
    classification: "STD",
    strategy: "STD",
    title: "발명 대회에 참가한 학생 수 묶은 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "발명 대회에 참가한 학생 수",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "반",
          "categories": [
                "1",
                "2",
                "3",
                "4",
                "5"
          ],
          "values": [
                [
                      5,
                      3
                ],
                [
                      6,
                      2
                ],
                [
                      4,
                      6
                ],
                [
                      3,
                      2
                ],
                [
                      6,
                      4
                ]
          ],
          "seriesLabels": [
                "남학생",
                "여학생"
          ],
          "seriesColors": [
                "#c80000",
                "#0095ff"
          ],
          "maxVal": 8,
          "step": 1,
          "majorStep": 5,
          "colW": 56,
          "rowH": 16,
          "headerW": 68
    },
    variationParams: {
          "title": "과학 탐구 대회에 참가한 학생 수",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "반",
          "categories": [
                "1",
                "2",
                "3",
                "4",
                "5"
          ],
          "values": [
                [
                      4,
                      5
                ],
                [
                      7,
                      3
                ],
                [
                      5,
                      4
                ],
                [
                      2,
                      6
                ],
                [
                      6,
                      5
                ]
          ],
          "seriesLabels": [
                "남학생",
                "여학생"
          ],
          "seriesColors": [
                "#e76f51",
                "#2a9d8f"
          ],
          "maxVal": 8,
          "step": 1,
          "majorStep": 5,
          "colW": 56,
          "rowH": 16,
          "headerW": 68
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_229",
    img_ids: ["IMG_229"],
    classification: "STD",
    strategy: "STD",
    title: "월별 비가 내린 날 수 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "월별 비가 내린 날 수",
          "unit": "(일)",
          "yLabel": "날 수",
          "xLabel": "월",
          "categories": [
                "5",
                "6",
                "7",
                "8"
          ],
          "values": [
                4,
                7,
                10,
                6
          ],
          "maxVal": 14,
          "step": 1,
          "majorStep": 5,
          "barColor": "#008c00",
          "colW": 66,
          "rowH": 11
    },
    variationParams: {
          "title": "월별 맑은 날 수",
          "unit": "(일)",
          "yLabel": "날 수",
          "xLabel": "월",
          "categories": [
                "5",
                "6",
                "7",
                "8"
          ],
          "values": [
                9,
                6,
                4,
                8
          ],
          "maxVal": 14,
          "step": 1,
          "majorStep": 5,
          "barColor": "#2b7de9",
          "colW": 66,
          "rowH": 11
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_230",
    img_ids: ["IMG_230"],
    classification: "UNIQUE",
    strategy: "B",
    title: "마을별 초등학생 수 원형 픽토그램 (저작권 안전 재설계)",
    replacement_plan: "단순 원형 크기 구분 픽토그램(대/소 원)으로 재설계",
    defaultParams: {
          "title": "마을별 초등학생 수",
          "rows": [
                {
                      "label": "가",
                      "value": 34
                },
                {
                      "label": "나",
                      "value": 26
                },
                {
                      "label": "다",
                      "value": 42
                },
                {
                      "label": "라",
                      "value": 39
                }
          ],
          "unit": "명",
          "bigColor": "#2563eb",
          "smallColor": "#60a5fa"
    },
    variationParams: {
          "title": "동네별 도서관 이용자 수",
          "rows": [
                {
                      "label": "가",
                      "value": 25
                },
                {
                      "label": "나",
                      "value": 33
                },
                {
                      "label": "다",
                      "value": 18
                },
                {
                      "label": "라",
                      "value": 41
                }
          ],
          "unit": "명",
          "bigColor": "#059669",
          "smallColor": "#34d399"
    },
    render(p, PT) {
      const rowH = 38, labelW = 58, plotW = 248, legendW = 92;
      const titleH = 26, pad = 12;
      const nRows = p.rows.length;
      const W = pad * 2 + labelW + plotW + legendW;
      const H = pad * 2 + titleH + nRows * rowH;
      const gx = pad, gy = pad + titleH;
      let s = PT.text(gx + (labelW + plotW) / 2, pad + 11, p.title, { 'font-size': 14, 'font-weight': '600' });
      s += PT.rect(gx, gy, labelW, nRows * rowH, { fill: '#eeeeee', stroke: 'none' });
      
      function drawBig(cx, cy) {
        return PT.circle(cx, cy, 13, { fill: '#dbeafe', stroke: p.bigColor || '#2563eb', 'stroke-width': 2.0 }) +
               PT.circle(cx, cy, 5.5, { fill: p.bigColor || '#2563eb', stroke: 'none' });
      }
      function drawSmall(cx, cy) {
        return PT.circle(cx, cy, 6.2, { fill: p.smallColor || '#60a5fa', stroke: p.bigColor || '#2563eb', 'stroke-width': 1.2 });
      }
      
      p.rows.forEach((row, ri) => {
        const ry = gy + ri * rowH;
        const cy = ry + rowH / 2;
        s += PT.text(gx + labelW / 2, cy, row.label, { 'font-size': 13.5, 'font-weight': '600' });
        const tens = Math.floor(row.value / 10);
        const ones = row.value % 10;
        let curX = gx + labelW + 20;
        for (let t = 0; t < tens; t++) {
          s += drawBig(curX, cy);
          curX += 27;
        }
        if (ones > 0) curX -= 4;
        for (let o = 0; o < ones; o++) {
          s += drawSmall(curX, cy + 3);
          curX += 12.5;
        }
        if (ri < nRows - 1) {
          s += PT.line(gx, ry + rowH, gx + labelW + plotW, ry + rowH, { stroke: '#222222', 'stroke-width': 1.2 });
        }
      });
      s += PT.line(gx + labelW, gy, gx + labelW, gy + nRows * rowH, { stroke: '#222222', 'stroke-width': 1.4 });
      s += PT.rect(gx, gy, labelW + plotW, nRows * rowH, { fill: 'none', stroke: '#111111', 'stroke-width': 1.8 });
      
      // Legend on right
      const lx = gx + labelW + plotW + 22;
      const ly = gy + nRows * rowH - 44;
      s += drawBig(lx, ly);
      s += PT.text(lx + 19, ly, ': 10' + (p.unit || '명'), { 'font-size': 13, 'text-anchor': 'start' });
      s += drawSmall(lx, ly + 28);
      s += PT.text(lx + 19, ly + 28, ': 1' + (p.unit || '명'), { 'font-size': 13, 'text-anchor': 'start' });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_231",
    img_ids: ["IMG_231"],
    classification: "STD",
    strategy: "STD",
    title: "마을별 초등학생 수 가로 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "마을별 초등학생 수",
          "unit": "(명)",
          "yLabel": "마을",
          "xLabel": "학생 수",
          "categories": [
                "가",
                "나",
                "다",
                "라"
          ],
          "values": [
                34,
                26,
                42,
                39
          ],
          "maxVal": 50,
          "step": 5,
          "majorStep": 25,
          "horizontal": true,
          "barColor": "#008c00",
          "headerW": 62,
          "hRowH": 34,
          "hColW": 28,
          "catH": 38
    },
    variationParams: {
          "title": "동네별 도서관 이용자 수",
          "unit": "(명)",
          "yLabel": "동네",
          "xLabel": "이용자",
          "categories": [
                "가",
                "나",
                "다",
                "라"
          ],
          "values": [
                25,
                33,
                18,
                41
          ],
          "maxVal": 50,
          "step": 5,
          "majorStep": 25,
          "horizontal": true,
          "barColor": "#2b7de9",
          "headerW": 62,
          "hRowH": 34,
          "hColW": 28,
          "catH": 38
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_232",
    img_ids: ["IMG_232"],
    classification: "STD",
    strategy: "STD",
    title: "요일별 오래 매달리기 시간 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "요일별 오래 매달리기 시간",
          "unit": "(초)",
          "yLabel": "시간",
          "xLabel": "요일",
          "categories": [
                "월",
                "화",
                "수",
                "목",
                "금"
          ],
          "values": [
                16,
                8,
                12,
                0,
                18
          ],
          "maxVal": 26,
          "step": 2,
          "majorStep": 10,
          "barColor": "#008c00",
          "colW": 56,
          "rowH": 12
    },
    variationParams: {
          "title": "요일별 줄넘기 시간",
          "unit": "(초)",
          "yLabel": "시간",
          "xLabel": "요일",
          "categories": [
                "월",
                "화",
                "수",
                "목",
                "금"
          ],
          "values": [
                14,
                10,
                0,
                20,
                12
          ],
          "maxVal": 26,
          "step": 2,
          "majorStep": 10,
          "barColor": "#e76f51",
          "colW": 56,
          "rowH": 12
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_233",
    img_ids: ["IMG_233"],
    classification: "STD",
    strategy: "STD",
    title: "좋아하는 음식별 학생 수 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "좋아하는 음식별 학생 수",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "음식",
          "categories": [
                "피자",
                "자장면",
                "떡볶이",
                "햄버거",
                "김밥"
          ],
          "values": [
                8,
                0,
                7,
                5,
                3
          ],
          "maxVal": 10,
          "step": 1,
          "majorStep": 5,
          "barColor": "#008c00",
          "colW": 58,
          "rowH": 14
    },
    variationParams: {
          "title": "좋아하는 간식별 학생 수",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "간식",
          "categories": [
                "과일",
                "빵",
                "떡볶이",
                "과자",
                "우유"
          ],
          "values": [
                6,
                9,
                0,
                4,
                7
          ],
          "maxVal": 10,
          "step": 1,
          "majorStep": 5,
          "barColor": "#7b2cbf",
          "colW": 58,
          "rowH": 14
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_234",
    img_ids: ["IMG_234"],
    classification: "STD",
    strategy: "STD",
    title: "요일별 학생 수 막대그래프",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "title": "요일별 학생 수",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "요일",
          "categories": [
                "월",
                "화",
                "수",
                "목",
                "금"
          ],
          "values": [
                9,
                5,
                3,
                7,
                3
          ],
          "maxVal": 13,
          "step": 1,
          "majorStep": 5,
          "barColor": "#008c00",
          "colW": 56,
          "rowH": 12,
          "headerW": 82
    },
    variationParams: {
          "title": "요일별 도서관 방문 학생 수",
          "unit": "(명)",
          "yLabel": "학생 수",
          "xLabel": "요일",
          "categories": [
                "월",
                "화",
                "수",
                "목",
                "금"
          ],
          "values": [
                6,
                10,
                4,
                8,
                5
          ],
          "maxVal": 13,
          "step": 1,
          "majorStep": 5,
          "barColor": "#2b7de9",
          "colW": 56,
          "rowH": 12
    },
    render(p, PT) {
      const res = PT.barGraph(Object.assign({ x: 10, y: 10 }, p));
      return PT.svg(res.width + 20, res.height + 20, res.svg, { bg: '#ffffff' });
    }
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = TEMPLATE;
  }
  if (global) {
    global.PT_TEMPLATES = global.PT_TEMPLATES || {};
    global.PT_TEMPLATES[TEMPLATE.id] = TEMPLATE;
  }
})(typeof window !== 'undefined' ? window : globalThis);

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_235",
    img_ids: ["IMG_235"],
    classification: "STD",
    strategy: "STD",
    title: "두 색 원의 배열 규칙 (2×n 체커보드)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "r": 11,
          "c1": "#ffffff",
          "c2": "#8cd3ff"
    },
    variationParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "r": 11,
          "c1": "#ffffff",
          "c2": "#ffd166",
          "invert": true
    },
    render(p, PT) {
      const r = p.r || 11, dx = r * 2 + 3, dy = r * 2 + 4, grpGap = 24, pad = 12;
      const totalCols = p.steps.reduce((a, b) => a + b, 0);
      const W = pad * 2 + totalCols * dx + (p.steps.length - 1) * grpGap;
      const H = pad * 2 + dy + r * 2;
      let s = '', curX = pad + r;
      p.steps.forEach((cols, si) => {
        for (let c = 0; c < cols; c++) {
          for (let row = 0; row < 2; row++) {
            const isAlt = ((c + row) % 2 === 1) !== !!p.invert;
            s += PT.circle(curX + c * dx, pad + r + row * dy, r, {
              fill: isAlt ? (p.c2 || '#8cd3ff') : (p.c1 || '#ffffff'),
              stroke: '#555555', 'stroke-width': 1.2
            });
          }
        }
        curX += cols * dx + grpGap;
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_236",
    img_ids: ["IMG_236"],
    classification: "UNIQUE",
    strategy: "B",
    title: "공연장 좌석 안내도 격자표 (저작권 안전 재설계)",
    replacement_plan: "깔끔한 HTML/SVG 격자 좌석표로 재설계",
    defaultParams: {
          "title": "좌석 안내도",
          "rowPrefixes": [
                "A",
                "B",
                "C",
                "D",
                "E"
          ],
          "colNums": [
                22,
                23,
                24,
                25
          ],
          "blanks": {
                "C24": "㉠",
                "E25": "㉡"
          }
    },
    variationParams: {
          "title": "강당 좌석 안내도",
          "rowPrefixes": [
                "A",
                "B",
                "C",
                "D",
                "E"
          ],
          "colNums": [
                11,
                12,
                13,
                14
          ],
          "blanks": {
                "B13": "㉠",
                "D14": "㉡"
          }
    },
    render(p, PT) {
      const cw = 54, ch = 28, pad = 14, bannerH = 30;
      const nR = p.rowPrefixes.length, nC = p.colNums.length;
      const tableW = nC * cw, tableH = nR * ch;
      const W = pad * 2 + tableW;
      const H = pad * 2 + bannerH + 8 + tableH;
      let s = '';
      // Clean geometric banner
      s += PT.rect(pad, pad, tableW, bannerH, { fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 1.5, rx: 4, ry: 4 });
      s += PT.text(pad + tableW / 2, pad + bannerH / 2, p.title || '좌석 안내도', { 'font-size': 14, 'font-weight': '700', fill: '#0f172a' });
      const ty = pad + bannerH + 8;
      for (let r = 0; r < nR; r++) {
        for (let c = 0; c < nC; c++) {
          const code = p.rowPrefixes[r] + String(p.colNums[c]);
          const isBlank = p.blanks && p.blanks[code];
          const x = pad + c * cw, y = ty + r * ch;
          s += PT.rect(x, y, cw, ch, { fill: isBlank ? '#fef9c3' : '#ffffff', stroke: '#475569', 'stroke-width': 1.2 });
          s += PT.text(x + cw / 2, y + ch / 2, isBlank ? p.blanks[code] : code, {
            'font-size': 13, 'font-weight': isBlank ? '700' : '500', fill: isBlank ? '#b45309' : '#111111'
          });
        }
      }
      s += PT.rect(pad, ty, tableW, tableH, { fill: 'none', stroke: '#1e293b', 'stroke-width': 1.8 });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_237",
    img_ids: ["IMG_237"],
    classification: "STD",
    strategy: "STD",
    title: "ㄱ자 모양 사각형 배열 규칙",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cell": 18,
          "fill": "#ffffff"
    },
    variationParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cell": 18,
          "fill": "#e0f2fe"
    },
    render(p, PT) {
      const c = p.cell || 18, gap = 16, pad = 12;
      const maxS = Math.max(...p.steps);
      const totalCols = p.steps.reduce((a, b) => a + b, 0);
      const W = pad * 2 + totalCols * c + (p.steps.length - 1) * gap;
      const H = pad * 2 + maxS * c;
      let s = '', curX = pad;
      p.steps.forEach((n) => {
        // Top row of n squares
        for (let i = 0; i < n; i++) {
          s += PT.rect(curX + i * c, pad, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.3 });
        }
        // Right column of n-1 squares below top-right
        for (let j = 1; j < n; j++) {
          s += PT.rect(curX + (n - 1) * c, pad + j * c, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.3 });
        }
        curX += n * c + gap;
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_238",
    img_ids: ["IMG_238"],
    classification: "STD",
    strategy: "STD",
    title: "승강기 버튼 수 배열 (1~24)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "rows": 6,
          "cols": 4,
          "hlCols": [
                0,
                1
          ],
          "hlRows": [
                1,
                2
          ]
    },
    variationParams: {
          "rows": 6,
          "cols": 4,
          "hlCols": [
                1,
                2
          ],
          "hlRows": [
                2,
                3
          ]
    },
    render(p, PT) {
      const rows = p.rows || 6, cols = p.cols || 4;
      const bw = 30, bh = 26, gx = 8, gy = 6, pad = 16;
      const W = pad * 2 + cols * bw + (cols - 1) * gx;
      const H = pad * 2 + rows * bh + (rows - 1) * gy;
      let s = '';
      // Highlight box around 2x2 region (row index from bottom: 0=bottom)
      if (p.hlCols && p.hlRows) {
        const c0 = Math.min(...p.hlCols), c1 = Math.max(...p.hlCols);
        const r0 = Math.min(...p.hlRows), r1 = Math.max(...p.hlRows);
        const hx = pad + c0 * (bw + gx) - 4;
        const hy = pad + (rows - 1 - r1) * (bh + gy) - 4;
        const hw = (c1 - c0 + 1) * bw + (c1 - c0) * gx + 8;
        const hh = (r1 - r0 + 1) * bh + (r1 - r0) * gy + 8;
        s += PT.rect(hx, hy, hw, hh, { fill: 'none', stroke: '#111111', 'stroke-width': 2.2, rx: 4, ry: 4 });
      }
      for (let c = 0; c < cols; c++) {
        for (let rFromBot = 0; rFromBot < rows; rFromBot++) {
          const val = c * rows + rFromBot + 1;
          const x = pad + c * (bw + gx);
          const y = pad + (rows - 1 - rFromBot) * (bh + gy);
          s += PT.rect(x, y, bw, bh, { fill: '#f3f4f6', stroke: '#4b5563', 'stroke-width': 1.2, rx: 4, ry: 4 });
          s += PT.text(x + bw / 2, y + bh / 2, String(val), { 'font-size': 13, 'font-weight': '600', fill: '#111111' });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_239",
    img_ids: ["IMG_239"],
    classification: "STD",
    strategy: "STD",
    title: "계단형 피라미드 사각형 배열 규칙",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cell": 14,
          "fill": "#ffffff"
    },
    variationParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cell": 14,
          "fill": "#fef3c7"
    },
    render(p, PT) {
      const c = p.cell || 14, gap = 16, pad = 12;
      const maxH = Math.max(...p.steps);
      // Step n has n rows: row k (0=top..n-1=bot) has (2*k+1) squares centered (actually in IMG_239: step1=1, step2=1+3, step3=1+3+5, step4=1+3+5+7 -> width 2n-1)
      const widths = p.steps.map(n => n * c);
      const W = pad * 2 + widths.reduce((a, b) => a + b, 0) + (p.steps.length - 1) * gap;
      const H = pad * 2 + maxH * c;
      let s = '', curX = pad;
      p.steps.forEach((n, si) => {
        const w = widths[si];
        const cx = curX + w / 2;
        const botY = pad + maxH * c;
        for (let rowFromBot = 0; rowFromBot < n; rowFromBot++) {
          const count = n - rowFromBot;
          const rx0 = cx - (count * c) / 2;
          const ry = botY - (rowFromBot + 1) * c;
          for (let i = 0; i < count; i++) {
            s += PT.rect(rx0 + i * c, ry, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.2 });
          }
        }
        curX += w + gap;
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_240",
    img_ids: ["IMG_240"],
    classification: "STD",
    strategy: "STD",
    title: "달력 십자 모양 틀 (5개 수 합 규칙)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "w": 116,
          "h": 116,
          "pts": [
                [
                      42,
                      10
                ],
                [
                      74,
                      10
                ],
                [
                      74,
                      42
                ],
                [
                      106,
                      42
                ],
                [
                      106,
                      74
                ],
                [
                      74,
                      74
                ],
                [
                      74,
                      106
                ],
                [
                      42,
                      106
                ],
                [
                      42,
                      74
                ],
                [
                      10,
                      74
                ],
                [
                      10,
                      42
                ],
                [
                      42,
                      42
                ]
          ],
          "strokeWidth": 3.0
    },
    variationParams: {
          "w": 116,
          "h": 116,
          "pts": [
                [
                      42,
                      10
                ],
                [
                      74,
                      10
                ],
                [
                      74,
                      42
                ],
                [
                      106,
                      42
                ],
                [
                      106,
                      74
                ],
                [
                      74,
                      74
                ],
                [
                      74,
                      106
                ],
                [
                      42,
                      106
                ],
                [
                      42,
                      74
                ],
                [
                      10,
                      74
                ],
                [
                      10,
                      42
                ],
                [
                      42,
                      42
                ]
          ],
          "strokeWidth": 3.0,
          "fill": "#e0f2fe"
    },
    render(p, PT) {
      const W = p.w || 120;
      const H = p.h || 100;
      const cx = W / 2, cy = H / 2;
      const pts = PT.transformPts(p.pts, cx, cy, p.rot || 0, !!p.flipX, !!p.flipY);
      const s = PT.polygon(pts, {
        fill: p.fill || 'none',
        stroke: p.stroke || '#111111',
        'stroke-width': p.strokeWidth || 2.3,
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_241",
    img_ids: ["IMG_241"],
    classification: "STD",
    strategy: "STD",
    title: "십자 모양 사각형 배열 규칙 (1, 5, 9, 13)",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "arms": [
                0,
                1,
                2,
                3
          ],
          "cell": 13,
          "fill": "#ffffff"
    },
    variationParams: {
          "arms": [
                0,
                1,
                2,
                3
          ],
          "cell": 13,
          "fill": "#d8f3dc"
    },
    render(p, PT) {
      const c = p.cell || 13, gap = 16, pad = 12;
      const maxArm = Math.max(...p.arms);
      const widths = p.arms.map(a => (2 * a + 1) * c);
      const W = pad * 2 + widths.reduce((a, b) => a + b, 0) + (p.arms.length - 1) * gap;
      const H = pad * 2 + (2 * maxArm + 1) * c;
      const midY = H / 2 - c / 2;
      let s = '', curX = pad;
      p.arms.forEach((a, idx) => {
        const w = widths[idx];
        const cx = curX + a * c;
        // Center
        s += PT.rect(cx, midY, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.1 });
        for (let k = 1; k <= a; k++) {
          s += PT.rect(cx - k * c, midY, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.1 });
          s += PT.rect(cx + k * c, midY, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.1 });
          s += PT.rect(cx, midY - k * c, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.1 });
          s += PT.rect(cx, midY + k * c, c, c, { fill: p.fill || '#ffffff', stroke: '#222222', 'stroke-width': 1.1 });
        }
        curX += w + gap;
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (global) {
  'use strict';
  const TEMPLATE = {
    id: "TPL_IMG_242",
    img_ids: ["IMG_242"],
    classification: "STD",
    strategy: "STD",
    title: "2행 색칠 사각형 배열 규칙",
    replacement_plan: "Picture_Tool 파라미터화 템플릿으로 코드 생성 대체",
    defaultParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cell": 18,
          "fill": "#e62e00"
    },
    variationParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cell": 18,
          "fill": "#2563eb"
    },
    render(p, PT) {
      const c = p.cell || 18, gap = 14, pad = 12;
      const totalCols = p.steps.reduce((a, n) => a + (n + 1), 0);
      const W = pad * 2 + totalCols * c + (p.steps.length - 1) * gap;
      const H = pad * 2 + 2 * c;
      let s = '', curX = pad;
      p.steps.forEach((n) => {
        const cols = n + 1;
        for (let col = 0; col < cols; col++) {
          // Top row: first n cells filled, last cell white
          s += PT.rect(curX + col * c, pad, c, c, {
            fill: col < n ? (p.fill || '#e62e00') : '#ffffff',
            stroke: '#222222', 'stroke-width': 1.2
          });
          // Bottom row: all white
          s += PT.rect(curX + col * c, pad + c, c, c, {
            fill: '#ffffff', stroke: '#222222', 'stroke-width': 1.2
          });
        }
        curX += cols * c + gap;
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

return module.exports; })(),
  ];

  var B3_TEMPLATES = [
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (root) {
  'use strict';

  const template = {
    id: "TPL_IMG_243",
    img_ids: ["IMG_243"],
    unit: "4-1 6단원",
    classification: "UNIQUE",
    strategy: "B",
    replacement_plan: "목재 쌓기나무 일러스트 제거 -> 등각투영 3D 기하 정육면체(단색 음영) 코드 재설계",
    defaultParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cubeSize": 13,
          "topColor": "#FDE68A",
          "leftColor": "#F59E0B",
          "rightColor": "#D97706",
          "mirror": false
    },
    variationParams: {
          "steps": [
                1,
                2,
                3,
                4
          ],
          "cubeSize": 13,
          "topColor": "#BAE6FD",
          "leftColor": "#38BDF8",
          "rightColor": "#0284C7",
          "mirror": true
    },
    render: function (params, PT) {
    const p = Object.assign({}, this.defaultParams, params || {});
    const W = 340, H = 130;
    const s = p.cubeSize;
    const offsets = [34, 96, 174, 268];
    const baseY = 104;
    let body = '';
    for (let idx = 0; idx < p.steps.length; idx++) {
      const n = p.steps[idx];
      const ox = offsets[idx] || (34 + idx * 78);
      const cubes = [];
      // L-shape: vertical column (gx=0, gy=0, gz=0..n-1) + horizontal arm
      for (let gz = 0; gz < n; gz++) cubes.push([0, 0, gz]);
      for (let k = 1; k < n; k++) {
        if (p.mirror) cubes.push([0, k, 0]);
        else cubes.push([k, 0, 0]);
      }
      // Painter's algorithm sort: back-to-front (gx+gy ascending, gz ascending)
      cubes.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[2] - b[2]);
      for (const c of cubes) {
        body += PT.isoCube(ox, baseY, c[0], c[1], c[2], s, {
          top: p.topColor, left: p.leftColor, right: p.rightColor, stroke: '#1F2937'
        });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (root) {
  'use strict';

  const template = {
    id: "TPL_IMG_244",
    img_ids: ["IMG_244"],
    unit: "4-1 6단원",
    classification: "STD",
    strategy: "STD",
    replacement_plan: "Picture_Tool 파라미터화 계단형 정사각형 배열 템플릿",
    defaultParams: {
          "n": 1,
          "fill": "#99CC00",
          "stroke": "#111827",
          "flipX": false
    },
    variationParams: {
          "n": 1,
          "fill": "#60A5FA",
          "stroke": "#1E3A8A",
          "flipX": true
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 200, H = 180;
      const cell = Math.min(36, Math.floor(136 / p.n));
      const total = cell * p.n;
      const x0 = (W - total) / 2;
      const y0 = (H - total) / 2;
      let body = '';
      for (let col = 0; col < p.n; col++) {
        const hCount = p.n - col;
        const drawCol = p.flipX ? (p.n - 1 - col) : col;
        for (let r = 0; r < hCount; r++) {
          const drawRow = p.n - 1 - r;
          body += PT.rect(x0 + drawCol * cell, y0 + drawRow * cell, cell, cell, {
            fill: p.fill, stroke: p.stroke, width: 2.0
          });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (root) {
  'use strict';

  const template = {
    id: "TPL_IMG_245",
    img_ids: ["IMG_245"],
    unit: "4-1 6단원",
    classification: "STD",
    strategy: "STD",
    replacement_plan: "Picture_Tool 파라미터화 계단형 정사각형 배열 템플릿",
    defaultParams: {
          "n": 2,
          "fill": "#99CC00",
          "stroke": "#111827",
          "flipX": false
    },
    variationParams: {
          "n": 2,
          "fill": "#60A5FA",
          "stroke": "#1E3A8A",
          "flipX": true
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 200, H = 180;
      const cell = Math.min(36, Math.floor(136 / p.n));
      const total = cell * p.n;
      const x0 = (W - total) / 2;
      const y0 = (H - total) / 2;
      let body = '';
      for (let col = 0; col < p.n; col++) {
        const hCount = p.n - col;
        const drawCol = p.flipX ? (p.n - 1 - col) : col;
        for (let r = 0; r < hCount; r++) {
          const drawRow = p.n - 1 - r;
          body += PT.rect(x0 + drawCol * cell, y0 + drawRow * cell, cell, cell, {
            fill: p.fill, stroke: p.stroke, width: 2.0
          });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (root) {
  'use strict';

  const template = {
    id: "TPL_IMG_246",
    img_ids: ["IMG_246"],
    unit: "4-1 6단원",
    classification: "STD",
    strategy: "STD",
    replacement_plan: "Picture_Tool 파라미터화 계단형 정사각형 배열 템플릿",
    defaultParams: {
          "n": 3,
          "fill": "#99CC00",
          "stroke": "#111827",
          "flipX": false
    },
    variationParams: {
          "n": 3,
          "fill": "#60A5FA",
          "stroke": "#1E3A8A",
          "flipX": true
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 200, H = 180;
      const cell = Math.min(36, Math.floor(136 / p.n));
      const total = cell * p.n;
      const x0 = (W - total) / 2;
      const y0 = (H - total) / 2;
      let body = '';
      for (let col = 0; col < p.n; col++) {
        const hCount = p.n - col;
        const drawCol = p.flipX ? (p.n - 1 - col) : col;
        for (let r = 0; r < hCount; r++) {
          const drawRow = p.n - 1 - r;
          body += PT.rect(x0 + drawCol * cell, y0 + drawRow * cell, cell, cell, {
            fill: p.fill, stroke: p.stroke, width: 2.0
          });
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

return module.exports; })(),
    (function(){ var module={exports:{}}; var exports=module.exports; var global={}; var window=global; var self=global; var root=global; var require=function(){return {};};
(function (root) {
  'use strict';

  const template = {
    id: "TPL_IMG_247",
    img_ids: ["IMG_247"],
    unit: "4-1 6단원",
    classification: "STD",
    strategy: "STD",
    replacement_plan: "Picture_Tool 파라미터화 계단형 정사각형 배열 템플릿",
    defaultParams: {
          "n": 4,
          "fill": "#99CC00",
          "stroke": "#111827",
          "flipX": false
    },
    variationParams: {
          "n": 4,
          "fill": "#60A5FA",
          "stroke": "#1E3A8A",
          "flipX": true
    },
    render: function (params, PT) {
      const p = Object.assign({}, this.defaultParams, params || {});
      const W = 200, H = 180;
      const cell = Math.min(36, Math.floor(136 / p.n));
      const total = cell * p.n;
      const x0 = (W - total) / 2;
      const y0 = (H - total) / 2;
      let body = '';
      for (let col = 0; col < p.n; col++) {
        const hCount = p.n - col;
        const drawCol = p.flipX ? (p.n - 1 - col) : col;
        for (let r = 0; r < hCount; r++) {
          const drawRow = p.n - 1 - r;
          body += PT.rect(x0 + drawCol * cell, y0 + drawRow * cell, cell, cell, {
            fill: p.fill, stroke: p.stroke, width: 2.0
          });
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

return module.exports; })(),
  ];

  var byImgId = {};
  var byTplId = {};

  function registerBatch(list, batchName, ptCore) {
    for (var i = 0; i < list.length; i++) {
      var tpl = list[i];
      if (!tpl || !tpl.id) continue;
      var entry = { batch: batchName, tpl: tpl, PT: ptCore };
      byTplId[tpl.id] = entry;
      var ids = tpl.img_ids || [];
      for (var j = 0; j < ids.length; j++) {
        byImgId[ids[j]] = entry;
      }
    }
  }

  registerBatch(B1_TEMPLATES, 'B1', PT_B1);
  registerBatch(B2_TEMPLATES, 'B2', PT_B2);
  registerBatch(B3_TEMPLATES, 'B3', PT_B3);

  function sanitizeSvg(svg) {
    if (typeof svg !== 'string') return '';
    // Ensure WeasyPrint compatibility: no paint-order="stroke"
    return svg.replace(/paint-order\s*=\s*["']stroke["']/gi, '');
  }

  function getDefaultParams(imgId, useVariation) {
    var entry = byImgId[imgId];
    if (!entry) return {};
    var tpl = entry.tpl;
    if (entry.batch === 'B1' && tpl.perImageParams && tpl.perImageParams[imgId]) {
      var per = tpl.perImageParams[imgId];
      var base = useVariation ? (per.variationParams || tpl.variationParams || per.defaultParams) : (per.defaultParams || tpl.defaultParams);
      return JSON.parse(JSON.stringify(base || {}));
    }
    var base2 = useVariation ? (tpl.variationParams || tpl.defaultParams) : tpl.defaultParams;
    return JSON.parse(JSON.stringify(base2 || {}));
  }

  function renderByImgId(imgId, customParams, useVariation) {
    var entry = byImgId[imgId];
    if (!entry) throw new Error('PT_RUNTIME_4_1: Unknown imgId ' + imgId);
    var base = getDefaultParams(imgId, !!useVariation);
    var merged = customParams ? Object.assign({}, base, customParams) : base;
    return sanitizeSvg(entry.tpl.render(merged, entry.PT));
  }

  function renderByTplId(tplId, params) {
    var entry = byTplId[tplId];
    if (!entry) throw new Error('PT_RUNTIME_4_1: Unknown tplId ' + tplId);
    var merged = params ? Object.assign({}, JSON.parse(JSON.stringify(entry.tpl.defaultParams || {})), params) : JSON.parse(JSON.stringify(entry.tpl.defaultParams || {}));
    return sanitizeSvg(entry.tpl.render(merged, entry.PT));
  }

  function renderMulti(imgIds, customParamsList, useVariation) {
    if (!imgIds || imgIds.length === 0) return '';
    if (imgIds.length === 1) {
      var p0 = Array.isArray(customParamsList) ? customParamsList[0] : customParamsList;
      return renderByImgId(imgIds[0], p0, useVariation);
    }
    var svgs = [];
    for (var i = 0; i < imgIds.length; i++) {
      var p = Array.isArray(customParamsList) ? customParamsList[i] : null;
      svgs.push(renderByImgId(imgIds[i], p, useVariation));
    }
    return '<div class="pt-svg-row" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;">' + svgs.join('') + '</div>';
  }

  var api = {
    PT_B1: PT_B1,
    PT_B2: PT_B2,
    PT_B3: PT_B3,
    byImgId: byImgId,
    byTplId: byTplId,
    getDefaultParams: getDefaultParams,
    renderByImgId: renderByImgId,
    renderByTplId: renderByTplId,
    renderMulti: renderMulti,
    sanitizeSvg: sanitizeSvg
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PT_RUNTIME_4_1 = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("gen_utils.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var CIRCLED = ['①', '②', '③', '④', '⑤'];

  // Deterministic hash + Mulberry32 PRNG
  function hashSeed(idStr, seed) {
    var h = (seed === undefined || seed === null ? 1 : Number(seed)) | 0;
    h = Math.imul(h ^ 0x9e3779b9, 0x85ebca6b);
    var s = String(idStr || '');
    for (var i = 0; i < s.length; i++) {
      h = Math.imul(h ^ s.charCodeAt(i), 0x27d4eb2d);
      h = (h << 13) | (h >>> 19);
    }
    return (h >>> 0) || 1;
  }

  function createRng(idStr, seed) {
    var a = hashSeed(idStr, seed);
    function next() {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function int(min, max) {
      return Math.floor(next() * (max - min + 1)) + min;
    }
    function pick(arr) {
      return arr[Math.floor(next() * arr.length)];
    }
    function shuffle(arr) {
      var copy = arr.slice();
      for (var i = copy.length - 1; i > 0; i--) {
        var j = Math.floor(next() * (i + 1));
        var tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
      return copy;
    }
    function sample(arr, k) {
      return shuffle(arr).slice(0, k);
    }
    function distinctInts(k, min, max, exclude) {
      var ex = {};
      if (exclude) {
        for (var i = 0; i < exclude.length; i++) ex[exclude[i]] = true;
      }
      var pool = [];
      for (var v = min; v <= max; v++) {
        if (!ex[v]) pool.push(v);
      }
      return sample(pool, k);
    }
    return { next: next, int: int, pick: pick, shuffle: shuffle, sample: sample, distinctInts: distinctInts };
  }

  // Korean number reading (up to 조)
  var DIGITS_KR = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
  var SMALL_UNITS = ['', '십', '백', '천'];
  var BIG_UNITS = ['', '만', '억', '조'];

  function read4Digits(n, omitLeadingOne) {
    if (n === 0) return '';
    var d = [Math.floor(n / 1000) % 10, Math.floor(n / 100) % 10, Math.floor(n / 10) % 10, n % 10];
    var out = '';
    for (var i = 0; i < 4; i++) {
      var v = d[i];
      if (v === 0) continue;
      var unit = SMALL_UNITS[3 - i];
      if (v === 1 && unit !== '' && (omitLeadingOne !== false)) {
        out += unit;
      } else {
        out += DIGITS_KR[v] + unit;
      }
    }
    return out;
  }

  function numToKorean(num) {
    var s = String(num).replace(/[^0-9]/g, '');
    if (!s || /^0+$/.test(s)) return '영';
    var groups = [];
    while (s.length > 0) {
      var chunk = s.slice(Math.max(0, s.length - 4));
      groups.push(parseInt(chunk, 10));
      s = s.slice(0, Math.max(0, s.length - 4));
    }
    var parts = [];
    for (var i = groups.length - 1; i >= 0; i--) {
      var g = groups[i];
      if (g === 0) continue;
      var txt = (g === 1 && i > 0) ? (i === 1 ? '만' : (i === 2 ? '일억' : '일조')) : (read4Digits(g, true) + BIG_UNITS[i]);
      parts.push(txt);
    }
    return parts.join(' ');
  }

  function fmtComma(num) {
    return String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  // Build guaranteed-unique 5-choice MC object
  function buildMC(rng, correctText, distractors, fallbackFn) {
    var cStr = String(correctText).trim();
    var seen = {};
    seen[cStr] = true;
    var list = [cStr];
    for (var i = 0; i < distractors.length && list.length < 5; i++) {
      var d = String(distractors[i]).trim();
      if (d && !seen[d] && d.indexOf('NaN') === -1 && d.indexOf('undefined') === -1) {
        seen[d] = true;
        list.push(d);
      }
    }
    var guard = 0;
    while (list.length < 5 && guard < 100) {
      guard++;
      var cand = fallbackFn ? String(fallbackFn(guard, seen)).trim() : (cStr + ' (' + guard + ')');
      if (cand && !seen[cand] && cand.indexOf('NaN') === -1 && cand.indexOf('undefined') === -1) {
        seen[cand] = true;
        list.push(cand);
      }
    }
    var shuffled = rng.shuffle(list);
    var ansIdx = shuffled.indexOf(cStr);
    var choices = [];
    for (var k = 0; k < 5; k++) {
      choices.push(CIRCLED[k] + ' ' + shuffled[k]);
    }
    return {
      choices: choices,
      answer: CIRCLED[ansIdx],
      answerText: cStr,
      answerIndex: ansIdx
    };
  }

  // Build numeric distractors around a number
  function numericDistractors(rng, correct, deltas, minVal) {
    var res = [];
    var lo = minVal === undefined ? 0 : minVal;
    var shuffled = rng.shuffle(deltas);
    for (var i = 0; i < shuffled.length; i++) {
      var v = correct + shuffled[i];
      if (v >= lo && v !== correct) res.push(v);
    }
    return res;
  }

  // Safe names & themes for copyright-safe slight variation
  var NAMES = ['민준', '서연', '지호', '하은', '도윤', '서윤', '시우', '지아', '예준', '수아', '주원', '유진', '건우', '채원', '현우', '소율'];

  function pickName(rng) {
    return rng.pick(NAMES);
  }

  function pickTwoNames(rng) {
    return rng.sample(NAMES, 2);
  }

  // Korean particle helper (은/는, 이/가, 을/를, 과/와)
  function hasBatchim(word) {
    if (!word) return false;
    var s = String(word).trim();
    var ch = s.charCodeAt(s.length - 1);
    if (ch >= 0xac00 && ch <= 0xd7a3) {
      return ((ch - 0xac00) % 28) !== 0;
    }
    // Digits 0,1,3,6,7,8 have batchim in Korean reading
    var last = s[s.length - 1];
    return '013678'.indexOf(last) !== -1;
  }

  function josa(word, pair) {
    var b = hasBatchim(word);
    if (pair === '은/는') return word + (b ? '은' : '는');
    if (pair === '이/가') return word + (b ? '이' : '가');
    if (pair === '을/를') return word + (b ? '을' : '를');
    if (pair === '과/와') return word + (b ? '과' : '와');
    return word;
  }

  var api = {
    CIRCLED: CIRCLED,
    hashSeed: hashSeed,
    createRng: createRng,
    numToKorean: numToKorean,
    fmtComma: fmtComma,
    buildMC: buildMC,
    numericDistractors: numericDistractors,
    NAMES: NAMES,
    pickName: pickName,
    pickTwoNames: pickTwoNames,
    hasBatchim: hasBatchim,
    josa: josa
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.GEN_UTILS_4_1 = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("unit1_큰수.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var U = (typeof require === 'function' && typeof module !== 'undefined') ? require('./gen_utils.js') : root.GEN_UTILS_4_1;
  var PT = (typeof require === 'function' && typeof module !== 'undefined') ? require('./pt_runtime_4_1.js') : root.PT_RUNTIME_4_1;

  var ITEMS_META = [
  {
    "id": "1sem_4-1_1단원_기본1_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "10000 알아보기",
    "arch": "img_cube_10000",
    "img": "IMG_002"
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "10000 알아보기",
    "arch": "u1_10000_odd_one",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "10000 알아보기",
    "arch": "u1_10000_skip",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q04",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "다섯 자리 수 알아보기",
    "arch": "img_cards_5digit",
    "img": "IMG_003"
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_place_max",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_expand",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q10",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q11",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "억에 대해 알아보기",
    "arch": "img_mult_cycle_eok",
    "img": "IMG_001"
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q12",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_zero_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q14",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "억과 조에 대해 알아보기",
    "arch": "u1_jo_10x",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q15",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q17",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q18",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_minmax",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q19",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 9,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_digit_box",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본1_Q20",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 7,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "10000 알아보기",
    "arch": "u1_10000_skip",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q04",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q10",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_place_max",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q11",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_read_write",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q12",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "조에 대해 알아보기",
    "arch": "u1_jo_read_write",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q13",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "억과 조에 대해 알아보기",
    "arch": "u1_jo_10x",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q14",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 8,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q17",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 8,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_digit_box",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q18",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_minmax",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q19",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본2_Q20",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 9,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "10000 알아보기",
    "arch": "u1_10000_odd_one",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q04",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "다섯 자리 수 알아보기",
    "arch": "img_money_5digit",
    "img": "IMG_004"
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q10",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q11",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q12",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 7,
    "eval": "억과 조에 대해 알아보기",
    "arch": "u1_jo_read_write",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q13",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "조에 대해 알아보기",
    "arch": "u1_jo_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q14",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q16",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q17",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q18",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_minmax",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q19",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 8,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본3_Q20",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 9,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "다섯 자리 수 알아보기",
    "arch": "img_cards_5digit",
    "img": "IMG_005"
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q04",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "억과 조에 대해 알아보기",
    "arch": "img_mult_chain_eok_jo",
    "img": "IMG_006"
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본4_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "10000 알아보기",
    "arch": "img_numline_10000",
    "img": "IMG_008"
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "다섯 자리 수 알아보기",
    "arch": "img_money_5digit",
    "img": "IMG_007"
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "조에 대해 알아보기",
    "arch": "u1_jo_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본5_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "10000 알아보기",
    "arch": "u1_10000_odd_one",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "조에 대해 알아보기",
    "arch": "u1_jo_read_write",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본6_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "10000 알아보기",
    "arch": "u1_10000_odd_one",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q04",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "다섯 자리 수 알아보기",
    "arch": "img_money_5digit",
    "img": "IMG_009"
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 1,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 7,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_compose",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "img_cards_8digit_zero",
    "img": "IMG_010"
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q10",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_place_max",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q11",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "억과 조 알아보기",
    "arch": "u1_jo_read_write",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q12",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "억과 조 알아보기",
    "arch": "u1_jo_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q14",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q15",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q16",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q17",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q18",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 8,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본7_Q19",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 6,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_minmax",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q01",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "10000 알아보기",
    "arch": "u1_10000_relation",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q02",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 3,
    "eval": "10000 알아보기",
    "arch": "img_money_need_10000",
    "img": "IMG_011"
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q03",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "다섯 자리 수 알아보기",
    "arch": "u1_5digit_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q04",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_read",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q05",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "십만, 백만, 천만 이해하기",
    "arch": "u1_million_place_max",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q06",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 7,
    "eval": "억에 대해 알아보기",
    "arch": "u1_eok_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q07",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 5,
    "eval": "조에 대해 알아보기",
    "arch": "u1_jo_place",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q08",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 2,
    "eval": "뛰어 세기 해 보기",
    "arch": "u1_skip_count",
    "img": null
  },
  {
    "id": "1sem_4-1_1단원_기본8_Q09",
    "unit": "1단원",
    "unitName": "큰 수",
    "difficulty": 4,
    "eval": "수의 크기 비교하기",
    "arch": "u1_compare_sign",
    "img": null
  }
];

  function generateItem(meta, seed) {
    var rng = U.createRng(meta.id, seed);
    var arch = meta.arch;
    var q = '', ans = '', sol = '', type = 'mc', choices = null, svg = '';

    if (arch === 'img_cube_10000') {
      var cols = 5, rows = 2;
      var less = rng.pick([1000, 2000, 3000, 4000, 5000]);
      var base = 10000 - less;
      var themes = ['blue', 'green', 'orange'];
      svg = PT.renderByImgId('IMG_002', { rows: rows, cols: cols, gridN: 5, theme: rng.pick(themes) });
      type = 'short';
      q = '그림의 천 모형이 모두 10개일 때, 이 수는 ' + base + '보다 얼마만큼 더 큰 수인가요?';
      ans = String(less);
      sol = '1000이 10개인 수는 10000입니다. 10000은 ' + base + '보다 ' + less + '만큼 더 큰 수입니다.';
    } else if (arch === 'img_cards_5digit') {
      var digs = rng.distinctInts(5, 0, 9);
      if (digs.indexOf(0) === -1 && rng.int(0, 1) === 1) digs[0] = 0;
      svg = PT.renderByImgId(meta.img || 'IMG_003', { digits: digs, colorOffset: rng.int(0, 6) });
      var sortedDesc = digs.slice().sort(function (a, b) { return b - a; });
      var biggest = Number(sortedDesc.join(''));
      var askSmallest = (meta.img === 'IMG_005');
      if (askSmallest) {
        var nz = digs.filter(function (d) { return d > 0; }).sort(function (a, b) { return a - b; });
        var zs = digs.filter(function (d) { return d === 0; });
        var smArr = [nz[0]].concat(zs).concat(nz.slice(1));
        var smallest = Number(smArr.join(''));
        type = 'short';
        q = '주어진 5장의 숫자 카드를 한 번씩만 사용하여 만들 수 있는 가장 작은 다섯 자리 수를 써 보세요.';
        ans = String(smallest);
        sol = '만의 자리에는 0이 올 수 없으므로 0이 아닌 가장 작은 숫자 ' + nz[0] + '을 놓고, 나머지 숫자를 작은 순서대로 놓으면 ' + smallest + '입니다.';
      } else {
        type = 'short';
        q = '주어진 5장의 숫자 카드를 한 번씩만 사용하여 만들 수 있는 가장 큰 다섯 자리 수를 써 보세요.';
        ans = String(biggest);
        sol = '가장 큰 다섯 자리 수를 만들려면 큰 숫자부터 차례대로 놓아야 하므로 ' + biggest + '입니다.';
      }
    } else if (arch === 'img_mult_cycle_eok') {
      var lead = rng.int(2, 9);
      var start = lead * 100000;
      svg = PT.renderByImgId('IMG_001', { boxes: [String(start), '', '', ''], labels: ['10배', '10배', '10배'] });
      var c1 = lead + '000000', c2 = lead + '0000000', c3 = lead + '억';
      var correct = c3;
      var mc = U.buildMC(rng, correct, [lead + '0억', lead + '00억', lead + '000만', lead + '00만']);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '그림에서 화살표를 따라 10배씩 세 번 커졌을 때 마지막 빈칸에 들어갈 수는 얼마인가요?';
      sol = start + '의 10배는 ' + c1 + ', 그 10배는 ' + c2 + ', 다시 10배는 ' + (lead * 100000000) + '(' + c3 + ')입니다.';
    } else if (arch === 'img_money_5digit') {
      var b10k = rng.int(1, 5);
      var b5k = rng.int(0, 1);
      var b1k = rng.int(1, 4);
      var c500 = rng.int(1, 3);
      var c100 = rng.int(1, 4);
      var total = b10k * 10000 + b5k * 5000 + b1k * 1000 + c500 * 500 + c100 * 100;
      var bills = [{ amount: 10000, count: b10k }];
      if (b5k > 0) bills.push({ amount: 5000, count: b5k });
      bills.push({ amount: 1000, count: b1k });
      var coins = [{ amount: 500, count: c500 }, { amount: 100, count: c100 }];
      svg = PT.renderByImgId(meta.img || 'IMG_004', { bills: bills, coins: coins });
      var name = U.pickName(rng);
      if (meta.img === 'IMG_004') {
        var mc = U.buildMC(rng, total + '원 (' + U.numToKorean(total) + ' 원)', [
          (total + 1000) + '원 (' + U.numToKorean(total + 1000) + ' 원)',
          (total - 500) + '원 (' + U.numToKorean(total - 500) + ' 원)',
          (total + 500) + '원 (' + U.numToKorean(total + 500) + ' 원)',
          (total - 1000) + '원 (' + U.numToKorean(total - 1000) + ' 원)'
        ]);
        type = 'mc'; choices = mc.choices; ans = mc.answer;
        q = '다음은 ' + name + '의 저금통에 들어 있던 돈입니다. 들어 있던 금액을 바르게 쓰고 읽은 것을 고르세요.';
        sol = '10000원 ' + b10k + '장' + (b5k ? ', 5000원 ' + b5k + '장' : '') + ', 1000원 ' + b1k + '장, 500원 ' + c500 + '개, 100원 ' + c100 + '개를 모두 더하면 ' + total + '원(' + U.numToKorean(total) + ' 원)입니다.';
      } else {
        type = 'short';
        q = '그림의 돈은 모두 얼마인지 숫자로만 써 보세요. (단위 제외)';
        ans = String(total);
        sol = '지폐와 동전의 금액을 모두 더하면 ' + total + '원입니다.';
      }
    } else if (arch === 'img_mult_chain_eok_jo') {
      var lead = rng.int(1, 9);
      var boxes = [lead + '억', '㉠', (lead * 100) + '억', (lead * 1000) + '억', '㉡'];
      svg = PT.renderByImgId('IMG_006', { boxes: boxes, ops: ['10배', '10배', '10배', '10배'], shadedFirst: false });
      var ga = (lead * 10) + '억';
      var na = lead + '조';
      var correct = '㉠ ' + ga + ', ㉡ ' + na;
      var mc = U.buildMC(rng, correct, [
        '㉠ ' + ga + ', ㉡ ' + (lead * 10) + '조',
        '㉠ ' + (lead * 100) + '만, ㉡ ' + na,
        '㉠ ' + na + ', ㉡ ' + ga,
        '㉠ ' + ga + ', ㉡ ' + (lead * 100) + '조'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '그림의 규칙을 보고 ㉠과 ㉡에 들어갈 수를 바르게 짝지은 것을 고르세요.';
      sol = lead + '억의 10배는 ' + ga + '(㉠)이고, ' + (lead * 1000) + '억의 10배는 ' + na + '(㉡)입니다.';
    } else if (arch === 'img_numline_10000') {
      var step = rng.pick([100, 200, 500, 1000]);
      var target = rng.pick([8000, 9000, 10000]);
      var start = target - step * 5;
      var ticks = [];
      for (var ti = 0; ti < 5; ti++) ticks.push(String(start + step * ti));
      ticks.push('');
      svg = PT.renderByImgId('IMG_008', { ticks: ticks });
      type = 'short';
      q = '수직선에서 눈금 한 칸이 ' + step + '씩 커질 때 마지막 빈칸에 알맞은 수를 써넣으세요.';
      ans = String(target);
      sol = '눈금 한 칸이 ' + step + '씩 커지므로 ' + (target - step) + ' 다음 수는 ' + target + '입니다.';
    } else if (arch === 'img_cards_8digit_zero') {
      var digs8 = rng.distinctInts(7, 1, 9);
      digs8.push(0);
      digs8 = rng.shuffle(digs8);
      svg = PT.renderByImgId('IMG_010', { digits: digs8, colorOffset: rng.int(0, 5) });
      var desc = digs8.filter(function (d) { return d > 0; }).sort(function (a, b) { return b - a; });
      // 십만의 자리(index 2 of 8 digits) is 0
      var ansStr = '' + desc[0] + desc[1] + '0' + desc[2] + desc[3] + desc[4] + desc[5] + desc[6];
      var d1 = '' + desc[0] + '0' + desc[1] + desc[2] + desc[3] + desc[4] + desc[5] + desc[6];
      var d2 = '' + desc[0] + desc[1] + desc[2] + '0' + desc[3] + desc[4] + desc[5] + desc[6];
      var d3 = '' + desc[0] + desc[1] + desc[2] + desc[3] + desc[4] + desc[5] + desc[6] + '0';
      var d4 = '' + desc[1] + desc[0] + '0' + desc[2] + desc[3] + desc[4] + desc[5] + desc[6];
      var mc = U.buildMC(rng, ansStr, [d1, d2, d3, d4]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '주어진 8장의 숫자 카드를 모두 한 번씩만 사용하여 십만의 자리 숫자가 0인 가장 큰 여덟 자리 수를 고르세요.';
      sol = '천만·백만의 자리에 가장 큰 두 숫자 ' + desc[0] + ', ' + desc[1] + '을 놓고 십만의 자리에 0, 나머지 자리에 큰 수부터 차례로 놓으면 ' + ansStr + '입니다.';
    } else if (arch === 'img_money_need_10000') {
      var kCnt = rng.int(5, 9);
      var have = kCnt * 1000;
      var need = 10000 - have;
      svg = PT.renderByImgId('IMG_011', { bills: [{ amount: 1000, count: kCnt }], coins: [] });
      type = 'short';
      q = '그림의 돈이 10000원이 되려면 얼마가 더 필요한가요? (숫자만 쓰기)';
      ans = String(need);
      sol = '1000원 지폐가 ' + kCnt + '장 있으므로 ' + have + '원입니다. 10000 - ' + have + ' = ' + need + '(원)이 더 필요합니다.';
    } else if (arch === 'u1_10000_odd_one') {
      var wrongKind = rng.pick([
        { txt: '100이 10개인 수', val: 1000 },
        { txt: '1000이 9개인 수', val: 9000 },
        { txt: '9900보다 10 큰 수', val: 9910 },
        { txt: '10이 100개인 수', val: 1000 }
      ]);
      var okPool = [
        '1이 10000개인 수',
        '1000이 10개인 수',
        '9900보다 100 큰 수',
        '9500보다 500 큰 수',
        '9000보다 1000 큰 수',
        '100이 100개인 수'
      ];
      var pickedOk = rng.sample(okPool, 4);
      var mc = U.buildMC(rng, wrongKind.txt, pickedOk);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 나타내는 수가 나머지와 다른 하나는 어느 것인가요?';
      sol = '나머지는 모두 10000을 나타내지만, "' + wrongKind.txt + '"는 ' + wrongKind.val + '을 나타냅니다.';
    } else if (arch === 'u1_10000_skip') {
      var step = rng.pick([100, 200, 500, 1000]);
      var s0 = 10000 - step * 3;
      var s1 = s0 + step, s2 = s1 + step;
      type = 'short';
      q = '규칙에 따라 뛰어 셀 때 □ 안에 알맞은 수를 써넣으세요.\n' + s0 + ' - ' + s1 + ' - ' + s2 + ' - □';
      ans = '10000';
      sol = step + '씩 뛰어 세기이므로 ' + s2 + '보다 ' + step + ' 큰 수는 10000입니다.';
    } else if (arch === 'u1_10000_relation') {
      var diff = rng.pick([10, 50, 100, 200, 500, 1000, 2000, 3000]);
      var base = 10000 - diff;
      type = 'short';
      q = '10000은 ' + base + '보다 얼마만큼 더 큰 수인가요?';
      ans = String(diff);
      sol = '10000 - ' + base + ' = ' + diff + '입니다.';
    } else if (arch === 'u1_5digit_read') {
      var n = rng.int(1, 9) * 10000 + rng.int(1, 9) * 1000 + rng.int(1, 9) * 100 + rng.int(1, 9) * 10 + rng.int(1, 9);
      var correct = U.numToKorean(n);
      var d1 = U.numToKorean(n + 1000 > 99999 ? n - 1000 : n + 1000);
      var d2 = U.numToKorean(n + 100 > 99999 ? n - 100 : n + 100);
      var d3 = U.numToKorean(n + 10 > 99999 ? n - 10 : n + 10);
      var d4 = U.numToKorean((n % 10000) + Math.floor(n / 10000) * 10000 + (n % 10 === 9 ? -1 : 1));
      var mc = U.buildMC(rng, correct, [d1, d2, d3, d4]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = n + '을 바르게 읽은 것은 어느 것인가요?';
      sol = n + '은 "' + correct + '"이라고 읽습니다.';
    } else if (arch === 'u1_5digit_place') {
      var d = rng.distinctInts(5, 1, 9);
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      var pos = rng.int(0, 3);
      var placeNames = ['만의 자리', '천의 자리', '백의 자리', '십의 자리'];
      var mults = [10000, 1000, 100, 10];
      var val = d[pos] * mults[pos];
      type = 'short';
      q = '다섯 자리 수 ' + num + '에서 숫자 ' + d[pos] + '이(가) 실제로 나타내는 값은 얼마인가요?';
      ans = String(val);
      sol = '숫자 ' + d[pos] + '은(는) ' + placeNames[pos] + ' 숫자이므로 ' + val + '을(를) 나타냅니다.';
    } else if (arch === 'u1_5digit_cards_text') {
      var digs = rng.distinctInts(5, 0, 9);
      var askBig = rng.int(0, 1) === 1;
      var ansNum;
      if (askBig) {
        ansNum = Number(digs.slice().sort(function (a, b) { return b - a; }).join(''));
      } else {
        var nz = digs.filter(function (x) { return x > 0; }).sort(function (a, b) { return a - b; });
        var zs = digs.filter(function (x) { return x === 0; });
        ansNum = Number([nz[0]].concat(zs).concat(nz.slice(1)).join(''));
      }
      type = 'short';
      q = '숫자 카드 ' + digs.join(', ') + '을 한 번씩만 사용하여 만들 수 있는 가장 ' + (askBig ? '큰' : '작은') + ' 다섯 자리 수를 써 보세요.';
      ans = String(ansNum);
      sol = '가장 ' + (askBig ? '큰' : '작은') + ' 다섯 자리 수는 ' + ansNum + '입니다.';
    } else if (arch === 'u1_5digit_compose') {
      var d = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      var d1 = d[0] * 10000 + d[2] * 1000 + d[1] * 100 + d[3] * 10 + d[4];
      var d2 = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[4] * 10 + d[3];
      var d3 = d[1] * 10000 + d[0] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      var d4 = num + 100;
      var mc = U.buildMC(rng, String(num), [String(d1), String(d2), String(d3), String(d4)], function (g) { return String(num + g * 11); });
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '10000이 ' + d[0] + '개, 1000이 ' + d[1] + '개, 100이 ' + d[2] + '개, 10이 ' + d[3] + '개, 1이 ' + d[4] + '개인 수를 고르세요.';
      sol = '각 자리의 숫자를 차례대로 쓰면 ' + num + '입니다.';
    } else if (arch === 'u1_million_place_max') {
      var target = rng.int(2, 9);
      var correctNum = rng.int(1, 9) * 10000000 + target * 1000000 + rng.int(100000, 999999);
      // Ensure target doesn't appear at 10^7 in distractors
      function makeWithTargetAt(pow10) {
        var digs = [];
        for (var p = 7; p >= 0; p--) {
          if (p === pow10) digs.push(target);
          else {
            var v = rng.int(p === 7 ? 1 : 0, 9);
            if (v === target) v = (v % 9) + 1;
            digs.push(v);
          }
        }
        return digs.join('');
      }
      var correct = makeWithTargetAt(6);
      var dists = [makeWithTargetAt(5), makeWithTargetAt(4), makeWithTargetAt(3), makeWithTargetAt(2)];
      var mc = U.buildMC(rng, correct, dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 숫자 ' + target + '이(가) 나타내는 값이 가장 큰 수를 고르세요.';
      sol = correct + '에서 숫자 ' + target + '은(는) 백만의 자리 숫자로 ' + (target * 1000000) + '을(를) 나타내어 가장 큽니다.';
    } else if (arch === 'u1_million_expand') {
      var a = rng.int(1, 9), b = rng.int(1, 9), c = rng.int(1, 9), d = rng.int(1, 9);
      var full = a * 10000000 + b * 1000000 + c * 100000 + d * 10000;
      var correct = String(b * 1000000);
      var mc = U.buildMC(rng, correct, [String(b * 100000), String(b * 10000000), String(c * 1000000), String(b * 10000)]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 식에서 □ 안에 알맞은 수를 고르세요.\n' + full + ' = ' + (a * 10000000) + ' + □ + ' + (c * 100000) + ' + ' + (d * 10000);
      sol = full + '에서 백만의 자리 숫자는 ' + b + '이므로 □ 안에는 ' + correct + '이(가) 들어갑니다.';
    } else if (arch === 'u1_million_read') {
      var m = rng.int(1000, 9999);
      var correct = U.numToKorean(m * 10000);
      var mc = U.buildMC(rng, correct, [
        U.numToKorean((m + 10) * 10000),
        U.numToKorean((m - 10) * 10000),
        U.numToKorean((m + 100) * 10000),
        U.numToKorean((m + 1) * 10000)
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = (m * 10000) + '을 바르게 읽은 것을 고르세요.';
      sol = (m * 10000) + '은 "' + correct + '"이라고 읽습니다.';
    } else if (arch === 'u1_million_compose') {
      var a = rng.int(1, 9), b = rng.int(1, 9), c = rng.int(1, 9);
      var val = a * 10000000 + b * 1000000 + c * 10000;
      var mc = U.buildMC(rng, String(val), [
        String(a * 10000000 + b * 100000 + c * 10000),
        String(a * 10000000 + b * 1000000 + c * 100000),
        String(a * 1000000 + b * 100000 + c * 10000),
        String(a * 10000000 + c * 1000000 + b * 10000)
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '1000만이 ' + a + '개, 100만이 ' + b + '개, 1만이 ' + c + '개인 수를 숫자로 바르게 나타낸 것은 어느 것인가요?';
      sol = '1000만×' + a + ' + 100만×' + b + ' + 1만×' + c + ' = ' + val + '입니다.';
    } else if (arch === 'u1_eok_zero_count') {
      var a = rng.int(2, 9);
      var b = rng.int(2, 9);
      var c = rng.int(2, 9);
      var d = rng.int(2, 9);
      var e = rng.int(2, 9);
      // a천억 has 11 zeros -> max
      var correct = U.numToKorean(a * 1000) + '억';
      var dists = [
        U.numToKorean(b * 10 + 3) + '억',
        U.numToKorean(c * 100) + '억',
        U.numToKorean(d * 1000 + 5) + '억',
        U.numToKorean(e * 1000 + 200) + '억'
      ];
      var mc = U.buildMC(rng, correct, dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 숫자로 나타냈을 때 0의 개수가 가장 많은 것은 어느 것인가요?';
      sol = correct + '은(는) ' + a + '00000000000으로 0이 11개 있어 가장 많습니다.';
    } else if (arch === 'u1_eok_read_write') {
      var eok = rng.int(12, 899);
      var man = rng.int(11, 98);
      var tail = rng.int(101, 989);
      var correct = String(eok) + '00' + String(man) + '0' + String(tail);
      var mc = U.buildMC(rng, correct, [
        String(eok) + String(man) + String(tail),
        String(eok) + '0' + String(man) + '0' + String(tail),
        String(eok) + '00' + String(man) + String(tail),
        String(eok) + '0' + String(man) + '00' + String(tail)
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = eok + '억 ' + man + '만 ' + tail + '을 숫자로 바르게 나타낸 것은 어느 것인가요?';
      sol = '만 단위와 일 단위를 네 자리씩 맞추어 빈 자리에 0을 쓰면 ' + correct + '입니다.';
    } else if (arch === 'u1_eok_place') {
      var d1 = rng.int(2, 8), d2 = rng.int(1, 9), d3 = rng.int(1, 9), d4 = rng.int(1, 9);
      if (d2 === d1) d2 = (d2 % 9) + 1;
      if (d3 === d1) d3 = (d3 % 9) + 1;
      if (d4 === d1) d4 = (d4 % 9) + 1;
      var eokNum = d2 * 1000 + d1 * 100 + d3 * 10 + d4;
      var correct = d1 + '00억';
      var mc = U.buildMC(rng, correct, [d1 + '0억', d1 + '000억', d1 + '억', d1 + '00만']);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '억이 ' + eokNum + '개인 수에서 숫자 ' + d1 + '이(가) 나타내는 값은 얼마인가요?';
      sol = eokNum + '억에서 숫자 ' + d1 + '은(는) 백억의 자리 숫자이므로 ' + correct + '을 나타냅니다.';
    } else if (arch === 'u1_jo_10x') {
      var a = rng.int(2, 9), b = rng.int(1, 9);
      var correct = a + '조 ' + (b * 1000) + '억';
      var mc = U.buildMC(rng, correct, [
        (a * 10 + b) + '조',
        a + '조 ' + (b * 100) + '억',
        (a * 10) + '조 ' + (b * 1000) + '억',
        (a * 100 + b * 10) + '억'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '규칙에 따라 빈칸에 들어갈 수를 고르세요.\n' + a + '억 ' + (b * 1000) + '만 → ' + (a * 10 + b) + '억 → ' + (a * 100 + b * 10) + '억 → ' + (a * 1000 + b * 100) + '억 → □';
      sol = '수가 오른쪽으로 갈수록 10배씩 커지므로 ' + (a * 1000 + b * 100) + '억의 10배는 ' + correct + '입니다.';
    } else if (arch === 'u1_jo_place') {
      var target = rng.pick([2, 3, 5, 6, 7, 8, 9]);
      var jo = rng.int(12, 89);
      while (String(jo).indexOf(String(target)) !== -1) jo = rng.int(12, 89);
      var correct = target + '000억';
      var mc = U.buildMC(rng, correct, [target + '00억', target + '조', target + '0억', target + '000만']);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = jo + '조 ' + target + '410억에서 숫자 ' + target + '이(가) 나타내는 값은 얼마인가요?';
      sol = '숫자 ' + target + '은(는) 천억의 자리 숫자이므로 ' + correct + '을 나타냅니다.';
    } else if (arch === 'u1_jo_read_write') {
      var jo = rng.int(11, 95) * 10;
      var correct = U.numToKorean(jo) + '조';
      var mc = U.buildMC(rng, correct, [
        U.numToKorean(jo + 10) + '조',
        U.numToKorean(jo - 10) + '조',
        U.numToKorean(jo) + '억',
        U.numToKorean(jo * 10) + '조'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '1조가 ' + jo + '개인 수를 바르게 읽은 것은 어느 것인가요?';
      sol = '1조가 ' + jo + '개이면 ' + jo + '조라 쓰고 "' + correct + '"라고 읽습니다.';
    } else if (arch === 'u1_skip_count') {
      var startEok = rng.int(10, 45);
      var stepEok = rng.pick([3, 4, 5, 6, 7]);
      var times = rng.int(3, 5);
      var half = rng.pick([0, 5]);
      var resEok = startEok + stepEok * times;
      var suffix = half ? ' 5천만' : '';
      var correct = resEok + '억' + suffix;
      var mc = U.buildMC(rng, correct, [
        (resEok - stepEok) + '억' + suffix,
        (resEok + stepEok) + '억' + suffix,
        resEok + '억' + (half ? '' : ' 5천만'),
        (resEok - 1) + '억' + suffix
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = startEok + '억' + suffix + '에서 ' + stepEok + '억씩 ' + times + '번 뛰어 센 수는 얼마인가요?';
      sol = startEok + '억' + suffix + ' + ' + (stepEok * times) + '억 = ' + correct + '입니다.';
    } else if (arch === 'u1_compare_minmax') {
      var askMax = rng.int(0, 1) === 1;
      var nums = [
        rng.int(10, 99) * 1000000 + rng.int(1000, 9999),
        rng.int(10, 99) * 10000000 + rng.int(1000, 9999),
        rng.int(10, 99) * 100000000 + rng.int(1000, 9999),
        rng.int(10, 99) * 1000000000 + rng.int(1000, 9999),
        rng.int(10, 99) * 10000000000 + rng.int(1000, 9999)
      ];
      var ansVal = askMax ? Math.max.apply(null, nums) : Math.min.apply(null, nums);
      var others = nums.filter(function (v) { return v !== ansVal; }).map(String);
      var mc = U.buildMC(rng, String(ansVal), others);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 가장 ' + (askMax ? '큰' : '작은') + ' 수는 어느 것인가요?';
      sol = '자리 수가 가장 ' + (askMax ? '많은' : '적은') + ' 수인 ' + ansVal + '이(가) 가장 ' + (askMax ? '큽니다.' : '작습니다.');
    } else if (arch === 'u1_compare_digit_box') {
      var d = rng.int(3, 7);
      var p1 = rng.int(2, 8), tail = rng.int(100, 899);
      type = 'short';
      q = '두 수의 크기를 비교할 때 □ 안에 들어갈 수 있는 가장 작은 자연수를 써 보세요.\n' + p1 + '□' + tail + ' > ' + p1 + d + (tail + 50);
      ans = String(d + 1);
      sol = '만의 자리 숫자가 같고 뒤의 세 자리가 ' + tail + ' < ' + (tail + 50) + '이므로 천의 자리 □는 ' + d + '보다 커야 합니다. 따라서 가장 작은 자연수는 ' + (d + 1) + '입니다.';
    } else {
      // u1_compare_sign
      var a1 = rng.int(12, 85) * 1000000 + rng.int(10000, 99999);
      var b1 = a1 - rng.int(100000, 900000);
      var correct = a1 + ' > ' + b1;
      var w1 = (rng.int(10, 80) * 100000) + ' < ' + (rng.int(10, 80) * 10000);
      var w2 = (a1 + 2000000) + ' < ' + a1;
      var w3 = (b1 - 500000) + ' > ' + a1;
      var w4 = a1 + ' < ' + b1;
      var mc = U.buildMC(rng, correct, [w1, w2, w3, w4]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '두 수의 크기를 바르게 비교한 것은 어느 것인가요?';
      sol = a1 + '이(가) ' + b1 + '보다 크므로 ' + correct + '이(가) 바릅니다.';
    }

    var out = {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      type: type,
      question: q,
      answer: ans,
      solution: sol
    };
    if (type === 'mc') out.choices = choices;
    if (svg) out.svg = svg;
    return out;
  }

  var generators = ITEMS_META.map(function (meta) {
    return {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      evalContent: meta.eval,
      hasSvg: !!meta.img,
      generate: function (seed) { return generateItem(meta, seed); }
    };
  });

  var api = { unit: '1단원', unitName: '큰 수', count: generators.length, items: generators };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.UNIT1_4_1 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("unit2_각도.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var U = (typeof require === 'function' && typeof module !== 'undefined') ? require('./gen_utils.js') : root.GEN_UTILS_4_1;
  var PT = (typeof require === 'function' && typeof module !== 'undefined') ? require('./pt_runtime_4_1.js') : root.PT_RUNTIME_4_1;

  var ITEMS_META = [
  {
    "id": "1sem_4-1_2단원_기본1_Q01",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 2,
    "eval": "각의 크기 비교하기",
    "arch": "img_hinged_compare",
    "imgs": [
      "IMG_037",
      "IMG_038",
      "IMG_039",
      "IMG_040",
      "IMG_041"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q02",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 2,
    "eval": "각도기의 이용법 알기",
    "arch": "img_protractor_valid",
    "imgs": [
      "IMG_022",
      "IMG_023",
      "IMG_024",
      "IMG_025",
      "IMG_026"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q03",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각의 크기 재어보기",
    "arch": "img_single_measure",
    "imgs": [
      "IMG_027",
      "IMG_028"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q04",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각의 크기 재어보기",
    "arch": "img_protractor_read",
    "imgs": [
      "IMG_029"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q05",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "실생활에서의 각의 크기 재기",
    "arch": "img_support_frame",
    "imgs": [
      "IMG_020",
      "IMG_021"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q08",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 1,
    "eval": "예각과 둔각 알아보기",
    "arch": "txt_acute_obtuse",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q09",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "예각과 둔각 알아보기",
    "arch": "txt_acute_obtuse",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q11",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각도 어림하기",
    "arch": "img_single_estimate",
    "imgs": [
      "IMG_015",
      "IMG_016",
      "IMG_017",
      "IMG_018",
      "IMG_019"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q12",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각도를 어림하고 각도기로 재어 확인하기",
    "arch": "img_roof_geom",
    "imgs": [
      "IMG_014"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q13",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "각도의 합과 차 구하기",
    "arch": "txt_angle_add_sub",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q14",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "각도의 합과 차 구하기",
    "arch": "txt_angle_add_sub",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q15",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 7,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_set_squares",
    "imgs": [
      "IMG_042"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q16",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 3,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_043"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q17",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_032",
      "IMG_033",
      "IMG_034",
      "IMG_035",
      "IMG_036"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q18",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_012",
      "IMG_013"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q19",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 3,
    "eval": "사각형의 네 각의 크기의 합 알기",
    "arch": "img_quad_angles",
    "imgs": [
      "IMG_044"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본1_Q20",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 7,
    "eval": "사각형의 네 각의 크기의 합 알기",
    "arch": "img_quad_angles",
    "imgs": [
      "IMG_030",
      "IMG_031"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q01",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 3,
    "eval": "각의 크기 비교하기",
    "arch": "img_single_compare",
    "imgs": [
      "IMG_056",
      "IMG_057",
      "IMG_058"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q02",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 2,
    "eval": "각의 크기 비교하기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_062"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q03",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각의 크기 재어보기",
    "arch": "img_protractor_rays",
    "imgs": [
      "IMG_063"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q04",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각의 크기 재어보기",
    "arch": "img_single_measure",
    "imgs": [
      "IMG_059",
      "IMG_060"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q05",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각의 크기 재어보기",
    "arch": "img_quad_angles",
    "imgs": [
      "IMG_054",
      "IMG_055"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q06",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각도기와 자를 이용하여 각 그리기",
    "arch": "img_protractor_valid",
    "imgs": [
      "IMG_049",
      "IMG_053",
      "IMG_050",
      "IMG_051",
      "IMG_052"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q08",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 1,
    "eval": "예각과 둔각 알아보기",
    "arch": "txt_acute_obtuse",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q09",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 8,
    "eval": "예각과 둔각 알아보기",
    "arch": "img_analog_clock",
    "imgs": [
      "IMG_064",
      "IMG_065",
      "IMG_066",
      "IMG_067",
      "IMG_068"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q11",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각도를 어림하고 각도기로 재어 확인하기",
    "arch": "img_single_estimate",
    "imgs": [
      "IMG_047"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q12",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 8,
    "eval": "각도를 어림하고 각도기로 재어 확인하기",
    "arch": "img_single_estimate",
    "imgs": [
      "IMG_048"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q13",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 1,
    "eval": "각도의 합 구하기",
    "arch": "txt_angle_add_sub",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q14",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "각도의 합과 차 구하기",
    "arch": "txt_angle_add_sub",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q15",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각도의 합과 차 구하기",
    "arch": "img_dual_angles",
    "imgs": [
      "IMG_061"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q16",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_069"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q17",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 3,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_045",
      "IMG_046"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q18",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_070"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본2_Q20",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "사각형의 네 각의 크기의 합 알기",
    "arch": "img_quad_angles",
    "imgs": [
      "IMG_071"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q01",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 3,
    "eval": "각의 크기 비교하기",
    "arch": "img_single_compare",
    "imgs": [
      "IMG_084",
      "IMG_085",
      "IMG_086",
      "IMG_087",
      "IMG_088",
      "IMG_089"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q02",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 2,
    "eval": "각의 크기 비교하기",
    "arch": "img_sector_compare",
    "imgs": [
      "IMG_079",
      "IMG_080",
      "IMG_081",
      "IMG_082",
      "IMG_083"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q04",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 2,
    "eval": "각의 크기 재어보기",
    "arch": "img_protractor_read",
    "imgs": [
      "IMG_076",
      "IMG_077",
      "IMG_078"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q05",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각의 크기 재어보기",
    "arch": "img_sector_compare",
    "imgs": [
      "IMG_075"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q08",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 1,
    "eval": "예각과 둔각 알아보기",
    "arch": "txt_acute_obtuse",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q09",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "예각과 둔각 알아보기",
    "arch": "txt_acute_obtuse",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q10",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 9,
    "eval": "예각과 둔각 알아보기",
    "arch": "img_analog_clock",
    "imgs": [
      "IMG_092",
      "IMG_093",
      "IMG_066",
      "IMG_068",
      "IMG_094"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q11",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각도를 어림하고 각도기로 재어 확인하기",
    "arch": "img_sector_compare",
    "imgs": [
      "IMG_074"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q12",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "각도를 어림하고 각도기로 재어 확인하기",
    "arch": "img_single_estimate",
    "imgs": [
      "IMG_073"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q13",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "각도의 합과 차 구하기",
    "arch": "txt_angle_add_sub",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q14",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "각도의 합 구하기",
    "arch": "txt_angle_add_sub",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q15",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "각도의 차 구하기",
    "arch": "img_dual_angles",
    "imgs": [
      "IMG_095"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q16",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 1,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_090"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q17",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_triangle_angles",
    "imgs": [
      "IMG_072"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q18",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 4,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_dual_triangles",
    "imgs": [
      "IMG_096"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본3_Q19",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 7,
    "eval": "사각형의 네 각의 크기의 합 알기",
    "arch": "img_quad_angles",
    "imgs": [
      "IMG_091"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q01",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 1,
    "eval": "각의 크기 비교하기",
    "arch": "img_single_compare",
    "imgs": [
      "IMG_102",
      "IMG_103",
      "IMG_104",
      "IMG_105",
      "IMG_106"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q02",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 2,
    "eval": "각의 크기 재어보기",
    "arch": "img_single_measure",
    "imgs": [
      "IMG_100",
      "IMG_101"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q05",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "예각과 둔각 알아보기",
    "arch": "txt_acute_obtuse",
    "imgs": []
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q06",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각도를 어림하고 각도기로 재어 확인하기",
    "arch": "img_single_estimate",
    "imgs": [
      "IMG_097",
      "IMG_098",
      "IMG_099"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q07",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 5,
    "eval": "각도의 합과 차 구하기",
    "arch": "img_dual_angles",
    "imgs": [
      "IMG_109"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q08",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 3,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_dual_triangles",
    "imgs": [
      "IMG_110"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q09",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 6,
    "eval": "삼각형의 세 각의 크기의 합 알기",
    "arch": "img_dual_triangles",
    "imgs": [
      "IMG_108"
    ]
  },
  {
    "id": "1sem_4-1_2단원_기본4_Q10",
    "unit": "2단원",
    "unitName": "각도",
    "difficulty": 9,
    "eval": "사각형의 네 각의 크기의 합 알기",
    "arch": "img_quad_angles",
    "imgs": [
      "IMG_107"
    ]
  }
];

  function wrapChoiceGrid(svgs) {
    var html = '<div class="pt-choice-grid" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">';
    for (var i = 0; i < svgs.length; i++) {
      html += '<div style="display:inline-flex;flex-direction:column;align-items:center;border:1px solid #e2e8f0;border-radius:8px;padding:6px;background:#fff;">'
           + '<div style="font-weight:700;font-size:13px;margin-bottom:4px;color:#1e293b;">' + U.CIRCLED[i] + '</div>'
           + svgs[i] + '</div>';
    }
    html += '</div>';
    return html;
  }

  function generateItem(meta, seed) {
    var rng = U.createRng(meta.id, seed);
    var arch = meta.arch;
    var q = '', ans = '', sol = '', type = 'mc', choices = null, svg = '';

    if (arch === 'img_hinged_compare' || arch === 'img_sector_compare' || arch === 'img_single_compare') {
      var askMax = rng.int(0, 1) === 1;
      var degs = rng.shuffle([30, 50, 75, 105, 135]).map(function (d) { return d + rng.pick([-5, 0, 5]); });
      var targetDeg = askMax ? Math.max.apply(null, degs) : Math.min.apply(null, degs);
      var targetIdx = degs.indexOf(targetDeg);
      var svgs = degs.map(function (d) {
        if (arch === 'img_hinged_compare') {
          return PT.renderByTplId('TPL_G4_B1_18_HINGED_PLATES', { baseDeg: rng.int(20, 60), spreadDeg: d });
        } else if (arch === 'img_sector_compare') {
          var fills = ['#fef3c7', '#dbeafe', '#dcfce7', '#fce7f3'];
          return PT.renderByTplId('TPL_G4_B1_19_SECTOR_ANGLE', { baseDeg: (180 - d) / 2, spreadDeg: d, radius: 96, ribs: 6, fill: rng.pick(fills), rimStroke: '#334155' });
        } else {
          return PT.renderByTplId('TPL_G4_B1_10_SINGLE_ANGLE', { baseDeg: rng.int(0, 25), spreadDeg: d, rayLen: 95 });
        }
      });
      svg = wrapChoiceGrid(svgs);
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[targetIdx];
      q = '다음 그림 중 벌어진 각의 크기가 가장 ' + (askMax ? '큰' : '작은') + ' 것은 어느 것인가요?';
      sol = '각 그림의 각도는 차례대로 ' + degs.map(function (d) { return d + '°'; }).join(', ') + '이므로 가장 ' + (askMax ? '큰' : '작은') + ' 것은 ' + ans + '(' + targetDeg + '°)입니다.';
    } else if (arch === 'img_protractor_valid') {
      var deg = rng.pick([40, 50, 60, 70, 80, 110, 120]);
      var configs = [
        { ok: true, p: { vxOff: 0, vyOff: 0, ray1Deg: 0, ray2Deg: deg, len1: 135, len2: 140 } },
        { ok: false, p: { vxOff: 18, vyOff: 0, ray1Deg: 0, ray2Deg: deg, len1: 135, len2: 140 } },
        { ok: false, p: { vxOff: 0, vyOff: -14, ray1Deg: 0, ray2Deg: deg, len1: 135, len2: 140 } },
        { ok: false, p: { vxOff: 0, vyOff: 0, ray1Deg: 15, ray2Deg: deg + 15, len1: 135, len2: 140 } },
        { ok: false, p: { vxOff: -16, vyOff: -10, ray1Deg: 10, ray2Deg: deg + 10, len1: 135, len2: 140 } }
      ];
      var sh = rng.shuffle(configs);
      var okIdx = sh.findIndex(function (c) { return c.ok; });
      svg = wrapChoiceGrid(sh.map(function (c) { return PT.renderByTplId('TPL_G4_B1_12_PROTRACTOR_ANGLE', c.p); }));
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[okIdx];
      q = '다음 중 각도기의 중심과 밑금을 각의 꼭짓점과 한 변에 바르게 맞추어 잰 것을 고르세요.';
      sol = '각도기의 중심을 각의 꼭짓점에, 밑금을 각의 한 변에 정확히 맞춘 것은 ' + ans + '입니다.';
    } else if (arch === 'img_protractor_read') {
      var deg = rng.pick([35, 45, 55, 65, 75, 90, 105, 115, 125, 135, 145]);
      var fromRight = rng.int(0, 1) === 1;
      var r1 = fromRight ? 0 : 180;
      var r2 = fromRight ? deg : 180 - deg;
      svg = PT.renderByTplId('TPL_G4_B1_12_PROTRACTOR_ANGLE', { vxOff: 0, vyOff: 0, ray1Deg: r1, ray2Deg: r2, len1: 138, len2: 142 });
      type = 'short';
      q = '각도기로 잰 각도는 몇 도인가요? (숫자만 쓰기)';
      ans = String(deg);
      sol = '밑금이 0°에 맞춰진 쪽 눈금을 따라 읽으면 각도는 ' + deg + '°입니다.';
    } else if (arch === 'img_protractor_rays') {
      var d1 = rng.pick([20, 30, 40]);
      var d2 = d1 + rng.pick([30, 40]);
      var d3 = 90;
      var d4 = 180 - d2;
      var d5 = 180 - d1;
      svg = PT.renderByTplId('TPL_G4_B1_13_PROTRACTOR_RAYS', {
        centerLabel: 'ㅇ',
        rays: [
          { deg: d5, label: 'ㄱ' },
          { deg: d4, label: 'ㄴ' },
          { deg: d3, label: 'ㄷ' },
          { deg: d2, label: 'ㄹ' },
          { deg: d1, label: 'ㅁ' }
        ]
      });
      var askPairs = [
        { name: '각 ㄱㅇㄷ', val: d5 - d3 },
        { name: '각 ㄴㅇㄹ', val: d4 - d2 },
        { name: '각 ㄷㅇㅁ', val: d3 - d1 },
        { name: '각 ㄱㅇㄹ', val: d5 - d2 }
      ];
      var pickP = rng.pick(askPairs);
      var dists = U.numericDistractors(rng, pickP.val, [-20, -10, 10, 20, 30], 10).map(function (v) { return v + '°'; });
      var mc = U.buildMC(rng, pickP.val + '°', dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '각도기 그림을 보고 ' + pickP.name + '의 크기를 구하세요.';
      sol = '두 변이 가리키는 눈금의 차를 구하면 ' + pickP.name + ' = ' + pickP.val + '°입니다.';
    } else if (arch === 'img_single_estimate' || arch === 'img_single_measure') {
      var deg = rng.pick([30, 40, 45, 50, 60, 70, 80, 100, 110, 120, 130, 140]);
      svg = PT.renderByTplId('TPL_G4_B1_10_SINGLE_ANGLE', { baseDeg: 0, spreadDeg: deg, rayLen: 112 });
      var dists = U.numericDistractors(rng, deg, [-30, -15, 15, 30, 45, -45], 15).map(function (v) { return v + '°'; });
      var mc = U.buildMC(rng, deg + '°', dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = arch === 'img_single_estimate'
        ? '주어진 각의 크기를 가장 알맞게 어림한 것을 고르세요.'
        : '주어진 각의 크기는 몇 도인가요?';
      sol = '직각(90°)과 비교하여 각의 크기를 확인하면 ' + deg + '°입니다.';
    } else if (arch === 'img_single_classify') {
      var isAcute = rng.int(0, 1) === 1;
      var deg = isAcute ? rng.pick([35, 45, 55, 65, 75]) : rng.pick([105, 115, 125, 135, 145]);
      svg = PT.renderByTplId('TPL_G4_B1_10_SINGLE_ANGLE', { baseDeg: rng.int(0, 20), spreadDeg: deg, rayLen: 110 });
      type = 'short';
      q = '주어진 각(' + deg + '°)은 예각과 둔각 중 어느 것인가요?';
      ans = isAcute ? '예각' : '둔각';
      sol = isAcute ? (deg + '°는 0°보다 크고 90°보다 작으므로 예각입니다.') : (deg + '°는 90°보다 크고 180°보다 작으므로 둔각입니다.');
    } else if (arch === 'img_support_frame') {
      var deg = rng.pick([25, 30, 35, 40, 45, 50]);
      svg = PT.renderByTplId('TPL_G4_B1_17_SUPPORT_FRAME', { mode: 'aframe', angleDeg: deg });
      var dists = U.numericDistractors(rng, deg, [-15, -10, 10, 15, 20], 10).map(function (v) { return v + '°'; });
      var mc = U.buildMC(rng, deg + '°', dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '지지대 프레임의 꼭대기가 이루는 각의 크기는 약 몇 도인가요?';
      sol = '그림의 지지대가 벌어진 각도는 ' + deg + '°입니다.';
    } else if (arch === 'img_roof_geom') {
      var deg = rng.pick([100, 110, 120, 130]);
      svg = PT.renderByTplId('TPL_G4_B1_16_ROOF_GEOM', { roofDeg: deg });
      var dists = U.numericDistractors(rng, deg, [-30, -20, -10, 10, 20], 60).map(function (v) { return v + '°'; });
      var mc = U.buildMC(rng, deg + '°', dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '도형으로 나타낸 지붕 꼭대기의 각도는 몇 도인가요?';
      sol = '직각(90°)보다 약간 넓은 둔각으로, 정확한 각도는 ' + deg + '°입니다.';
    } else if (arch === 'img_set_squares') {
      var a = rng.pick([30, 45]), b = rng.pick([30, 45, 60]);
      var sum = a + b;
      svg = PT.renderByTplId('TPL_G4_B1_14_SET_SQUARES', { topLeftDeg: a, topRightDeg: b, bottomRightDeg: 90 - b, askSum: true });
      type = 'short';
      q = '두 삼각자를 맞대어 놓았을 때, 위쪽에 모인 두 각(' + a + '°와 ' + b + '°)의 합은 몇 도인가요? (숫자만 쓰기)';
      ans = String(sum);
      sol = a + '° + ' + b + '° = ' + sum + '°입니다.';
    } else if (arch === 'img_triangle_angles') {
      var a = rng.pick([35, 40, 45, 50, 55, 60, 65, 70]);
      var b = rng.pick([40, 45, 50, 55, 60, 65, 70]);
      var c = 180 - a - b;
      svg = PT.renderByTplId('TPL_G4_B1_07_TRIANGLE_ANGLES', {
        w: 260, h: 145,
        pts: [[24, 128], [238, 128], [95 + rng.int(-20, 30), 22]],
        corners: [
          { label: a + '°', arcR: 20, labelDist: 38 },
          { label: b + '°', arcR: 22, labelDist: 42 },
          { label: '㉠', arcR: 18, labelDist: 34 }
        ]
      });
      type = 'short';
      q = '삼각형에서 ㉠의 각도는 몇 도인가요? (숫자만 쓰기)';
      ans = String(c);
      sol = '삼각형의 세 각의 크기의 합은 180°이므로 ㉠ = 180° - (' + a + '° + ' + b + '°) = ' + c + '°입니다.';
    } else if (arch === 'img_quad_angles') {
      var a = rng.pick([70, 75, 80, 85, 90, 95]);
      var b = rng.pick([80, 85, 90, 95, 100]);
      var c = rng.pick([75, 80, 85, 90, 95, 105]);
      var d = 360 - a - b - c;
      svg = PT.renderByTplId('TPL_G4_B1_08_QUAD_ANGLES', {
        w: 270, h: 145,
        pts: [[26, 124], [244, 124], [216 + rng.int(-12, 12), 24], [46 + rng.int(-10, 10), 28]],
        corners: [
          { label: a + '°', arcR: 16, labelDist: 34 },
          { label: b + '°', arcR: 16, labelDist: 34 },
          { label: c + '°', arcR: 16, labelDist: 34 },
          { label: '㉠', arcR: 16, labelDist: 34 }
        ]
      });
      type = 'short';
      q = '사각형에서 ㉠의 각도는 몇 도인가요? (숫자만 쓰기)';
      ans = String(d);
      sol = '사각형의 네 각의 크기의 합은 360°이므로 ㉠ = 360° - (' + a + '° + ' + b + '° + ' + c + '°) = ' + d + '°입니다.';
    } else if (arch === 'img_dual_triangles') {
      var a1 = rng.pick([100, 105, 110, 115, 120]), b1 = rng.pick([25, 30, 35, 40]);
      var g1 = 180 - a1 - b1;
      var a2 = rng.pick([50, 55, 60, 65]), b2 = rng.pick([45, 50, 55, 60]);
      var g2 = 180 - a2 - b2;
      svg = PT.renderByTplId('TPL_G4_B1_09_DUAL_TRIANGLES', {
        w: 320, h: 145,
        left: {
          pts: [[52, 126], [150, 126], [24, 24]],
          corners: [
            { label: a1 + '°', arcR: 15, labelDist: 30 },
            { label: b1 + '°', arcR: 18, labelDist: 36 },
            { label: '㉠', arcR: 16, labelDist: 30 }
          ]
        },
        right: {
          pts: [[176, 126], [302, 126], [240, 24]],
          corners: [
            { label: a2 + '°', arcR: 16, labelDist: 32 },
            { label: b2 + '°', arcR: 16, labelDist: 32 },
            { label: '㉡', arcR: 16, labelDist: 32 }
          ]
        }
      });
      var correct = '㉠ ' + g1 + '°, ㉡ ' + g2 + '°';
      var mc = U.buildMC(rng, correct, [
        '㉠ ' + (g1 + 10) + '°, ㉡ ' + g2 + '°',
        '㉠ ' + g1 + '°, ㉡ ' + (g2 + 10) + '°',
        '㉠ ' + Math.max(10, g1 - 10) + '°, ㉡ ' + g2 + '°',
        '㉠ ' + g1 + '°, ㉡ ' + Math.max(10, g2 - 10) + '°'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '두 삼각형에서 ㉠과 ㉡의 각도를 각각 바르게 구한 것을 고르세요.';
      sol = '㉠ = 180° - ' + a1 + '° - ' + b1 + '° = ' + g1 + '°, ㉡ = 180° - ' + a2 + '° - ' + b2 + '° = ' + g2 + '°입니다.';
    } else if (arch === 'img_analog_clock') {
      var askObtuse = rng.int(0, 1) === 1;
      var obtuseH = rng.pick([4, 5, 7, 8]);
      var acuteHs = rng.shuffle([1, 2, 10, 11]);
      var itemsH = askObtuse
        ? [obtuseH, acuteHs[0], acuteHs[1], 3, 9]
        : [acuteHs[0], 4, 5, 7, 3];
      var shH = rng.shuffle(itemsH);
      var targetH = askObtuse ? obtuseH : acuteHs[0];
      var ansIdx = shH.indexOf(targetH);
      svg = wrapChoiceGrid(shH.map(function (h) {
        return PT.renderByTplId('TPL_G4_B1_15_ANALOG_CLOCK', { hour: h, minute: 0 });
      }));
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[ansIdx];
      q = '다음 시계 중 긴바늘과 짧은바늘이 이루는 작은 쪽의 각이 ' + (askObtuse ? '둔각' : '예각') + '인 것을 고르세요.';
      var targetDeg = Math.min(targetH * 30, 360 - targetH * 30);
      sol = ans + '은(는) ' + targetH + '시 정각으로 두 바늘이 이루는 작은 쪽 각이 ' + targetDeg + '°이므로 ' + (askObtuse ? '둔각' : '예각') + '입니다.';
    } else if (arch === 'img_dual_angles') {
      var a = rng.pick([35, 40, 45, 50, 55, 60]);
      var b = rng.pick([70, 75, 80, 85, 90, 95, 100]);
      svg = PT.renderByTplId('TPL_G4_B1_11_DUAL_ANGLES', { mode: 'separate', deg1: a, deg2: b });
      var sum = a + b, diff = Math.abs(b - a);
      var correct = '합 ' + sum + '°, 차 ' + diff + '°';
      var mc = U.buildMC(rng, correct, [
        '합 ' + (sum + 10) + '°, 차 ' + diff + '°',
        '합 ' + sum + '°, 차 ' + (diff + 10) + '°',
        '합 ' + (sum - 10) + '°, 차 ' + diff + '°',
        '합 ' + sum + '°, 차 ' + Math.max(5, diff - 10) + '°'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '그림의 두 각(' + a + '°, ' + b + '°)의 합과 차를 바르게 구한 것을 고르세요.';
      sol = '합은 ' + a + '° + ' + b + '° = ' + sum + '°, 차는 ' + b + '° - ' + a + '° = ' + diff + '°입니다.';
    } else if (arch === 'txt_acute_obtuse') {
      var askAcute = rng.int(0, 1) === 1;
      var okDeg = askAcute ? rng.pick([25, 45, 65, 80, 85]) : rng.pick([95, 110, 125, 145, 165]);
      var others = askAcute
        ? [90, 100, 125, 150]
        : [35, 60, 85, 90];
      var mc = U.buildMC(rng, okDeg + '°', others.map(function (v) { return v + '°'; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 각도 중 ' + (askAcute ? '예각' : '둔각') + '인 것은 어느 것인가요?';
      sol = askAcute ? (okDeg + '°는 0°보다 크고 90°보다 작으므로 예각입니다.') : (okDeg + '°는 90°보다 크고 180°보다 작으므로 둔각입니다.');
    } else if (arch === 'txt_angle_add_sub') {
      var a = rng.int(3, 11) * 10 + rng.pick([0, 5]);
      var b = rng.int(2, 6) * 10 + rng.pick([0, 5]);
      var isAdd = rng.int(0, 1) === 1;
      if (!isAdd && a <= b) { var tmp = a; a = b + 25; b = tmp; }
      var res = isAdd ? a + b : a - b;
      type = 'short';
      q = a + '° ' + (isAdd ? '+' : '-') + ' ' + b + '°는 몇 도인가요? (숫자만 쓰기)';
      ans = String(res);
      sol = a + '° ' + (isAdd ? '+' : '-') + ' ' + b + '° = ' + res + '°입니다.';
    } else if (arch === 'txt_tri_sum') {
      var a = rng.pick([35, 40, 45, 50, 55, 60, 70]);
      var b = rng.pick([40, 45, 50, 55, 60, 65]);
      var c = 180 - a - b;
      type = 'short';
      q = '삼각형의 두 각이 ' + a + '°와 ' + b + '°일 때, 나머지 한 각은 몇 도인가요? (숫자만 쓰기)';
      ans = String(c);
      sol = '180° - ' + a + '° - ' + b + '° = ' + c + '°입니다.';
    } else if (arch === 'txt_quad_sum') {
      var a = rng.pick([70, 80, 85, 90, 95]);
      var b = rng.pick([80, 85, 90, 95, 100]);
      var c = rng.pick([75, 85, 90, 105]);
      var d = 360 - a - b - c;
      type = 'short';
      q = '사각형의 세 각이 ' + a + '°, ' + b + '°, ' + c + '°일 때, 나머지 한 각은 몇 도인가요? (숫자만 쓰기)';
      ans = String(d);
      sol = '360° - (' + a + '° + ' + b + '° + ' + c + '°) = ' + d + '°입니다.';
    } else {
      var degs = rng.distinctInts(5, 3, 16).map(function (k) { return k * 10; });
      var maxD = Math.max.apply(null, degs);
      var mc = U.buildMC(rng, maxD + '°', degs.filter(function (v) { return v !== maxD; }).map(function (v) { return v + '°'; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 각도 중 가장 큰 각은 어느 것인가요?';
      sol = '주어진 각도 중 ' + maxD + '°가 가장 큽니다.';
    }

    var out = {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      type: type,
      question: q,
      answer: ans,
      solution: sol
    };
    if (type === 'mc') out.choices = choices;
    if (svg) out.svg = svg;
    return out;
  }

  var generators = ITEMS_META.map(function (meta) {
    return {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      evalContent: meta.eval,
      hasSvg: meta.imgs.length > 0,
      generate: function (seed) { return generateItem(meta, seed); }
    };
  });

  var api = { unit: '2단원', unitName: '각도', count: generators.length, items: generators };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.UNIT2_4_1 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("unit3_곱셈과나눗셈.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var U = (typeof require === 'function' && typeof module !== 'undefined') ? require('./gen_utils.js') : root.GEN_UTILS_4_1;
  var PT = (typeof require === 'function' && typeof module !== 'undefined') ? require('./pt_runtime_4_1.js') : root.PT_RUNTIME_4_1;

  var ITEMS_META = [
  {
    "id": "1sem_4-1_3단원_기본1_Q01",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 3,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q02",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_correct",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q03",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q04",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_word",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q06",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q07",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q08",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q09",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_rem",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q10",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 3,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_word",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q11",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 3,
    "eval": "몇십으로 나누기",
    "arch": "img_ribbon_div",
    "img": "IMG_111"
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q12",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "u3_div1_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q15",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "몇십몇으로 나누기(2)",
    "arch": "u3_div2_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q16",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(2)",
    "arch": "u3_div2_twodigit",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q17",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 9,
    "eval": "실생활 문제 해결하기",
    "arch": "u3_word_div_real",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q18",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q19",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본1_Q20",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 8,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q01",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q02",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q04",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q05",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 7,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q06",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "img_cards_mul32",
    "img": "IMG_112"
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q07",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q08",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 8,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q09",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q10",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q11",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 3,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_rem",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q12",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "u3_div1_needed_mul",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q14",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "u3_div1_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q16",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q17",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "실생활 문제 해결하기",
    "arch": "u3_word_div_real",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q19",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본2_Q20",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 9,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q01",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q02",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q03",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q04",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q05",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q06",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "img_chain_mul32",
    "img": "IMG_114"
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q07",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q09",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q10",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 3,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_word",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q11",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 7,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_rem",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q12",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "img_chain_div",
    "img": "IMG_113"
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q14",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "u3_div1_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q15",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 7,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q16",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 7,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q17",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 3,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_rem_compare",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q18",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 5,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q19",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본3_Q20",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "img_cards_div32",
    "img": "IMG_115"
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q01",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "(세 자리 수)×(몇십)",
    "arch": "u3_mul30_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q02",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "(세 자리 수)×(몇십몇)",
    "arch": "u3_mul32_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q04",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 1,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q05",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "몇십으로 나누기",
    "arch": "u3_div_tens_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q06",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 4,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "u3_div1_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q07",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 9,
    "eval": "몇십몇으로 나누기(1)",
    "arch": "u3_div1_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q08",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 2,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_basic",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q09",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 6,
    "eval": "실생활 문제 해결하기",
    "arch": "u3_word_div_real",
    "img": null
  },
  {
    "id": "1sem_4-1_3단원_기본4_Q10",
    "unit": "3단원",
    "unitName": "곱셈과 나눗셈",
    "difficulty": 8,
    "eval": "몇십몇으로 나누기(3)",
    "arch": "u3_div3_basic",
    "img": null
  }
];

  function generateItem(meta, seed) {
    var rng = U.createRng(meta.id, seed);
    var arch = meta.arch;
    var q = '', ans = '', sol = '', type = 'mc', choices = null, svg = '';

    if (arch === 'img_ribbon_div') {
      var piece = rng.pick([20, 30, 40, 50]);
      var count = rng.int(6, 12);
      var total = piece * count;
      var colors = [
        { color: '#a7f3d0', stroke: '#047857' },
        { color: '#bfdbfe', stroke: '#1d4ed8' },
        { color: '#fde68a', stroke: '#b45309' }
      ];
      var col = rng.pick(colors);
      svg = PT.renderByImgId('IMG_111', { lengthLabel: total + ' cm', color: col.color, stroke: col.stroke });
      var mc = U.buildMC(rng, count + '개', [
        (count - 1) + '개', (count + 1) + '개', (count + 2) + '개', (count + 3) + '개'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '길이가 ' + total + ' cm인 리본을 ' + piece + ' cm씩 똑같이 나누었습니다. 나뉜 리본 조각은 모두 몇 개인가요?';
      sol = total + ' ÷ ' + piece + ' = ' + count + '이므로 모두 ' + count + '개입니다.';
    } else if (arch === 'img_cards_mul32') {
      var digs = rng.distinctInts(5, 1, 9);
      svg = PT.renderByImgId('IMG_112', { digits: digs, colorOffset: rng.int(0, 5) });
      var sorted = digs.slice().sort(function (a, b) { return a - b; });
      // Largest 3-digit from top 3? Wait: classic problem uses 3 cards for largest 3-digit and remaining 2 for smallest 2-digit, OR distinct 5 cards:
      // Largest 3-digit = sorted[4],sorted[3],sorted[2], smallest 2-digit = sorted[0],sorted[1]
      var big3 = sorted[4] * 100 + sorted[3] * 10 + sorted[2];
      var small2 = sorted[0] * 10 + sorted[1];
      var prod = big3 * small2;
      var dists = U.numericDistractors(rng, prod, [-200, -100, -10, 10, 100, 200, 300], 1000).map(String);
      var mc = U.buildMC(rng, String(prod), dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '주어진 5장의 숫자 카드를 한 번씩 모두 사용하여 가장 큰 세 자리 수와 나머지 카드로 만든 가장 작은 두 자리 수의 곱을 구하세요.';
      sol = '가장 큰 세 자리 수는 ' + big3 + ', 나머지 두 카드로 만든 가장 작은 두 자리 수는 ' + small2 + '이므로 ' + big3 + ' × ' + small2 + ' = ' + prod + '입니다.';
    } else if (arch === 'img_chain_mul32') {
      var a = rng.int(123, 689);
      var b = rng.int(12, 48);
      var prod = a * b;
      svg = PT.renderByImgId('IMG_114', { boxes: [String(a), ''], ops: ['×' + b], shadedFirst: true });
      var dists = U.numericDistractors(rng, prod, [-100, -20, 20, 100, 200, -200], 1000).map(String);
      var mc = U.buildMC(rng, String(prod), dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '그림의 빈칸에 들어갈 수는 얼마인가요?';
      sol = a + ' × ' + b + ' = ' + prod + '입니다.';
    } else if (arch === 'img_chain_div') {
      var divisor = rng.int(12, 35);
      var quot = rng.int(4, 9);
      var dividend = divisor * quot;
      svg = PT.renderByImgId('IMG_113', { boxes: [String(dividend), ''], ops: ['÷' + divisor], shadedFirst: true });
      type = 'short';
      q = '그림의 빈칸에 알맞은 수를 써넣으세요.';
      ans = String(quot);
      sol = dividend + ' ÷ ' + divisor + ' = ' + quot + '입니다.';
    } else if (arch === 'img_cards_div32') {
      var digs = rng.distinctInts(5, 1, 9);
      svg = PT.renderByImgId('IMG_115', { digits: digs, colorOffset: rng.int(0, 5) });
      var sorted = digs.slice().sort(function (a, b) { return a - b; });
      var big3 = sorted[4] * 100 + sorted[3] * 10 + sorted[2];
      var small2 = sorted[0] * 10 + sorted[1];
      var qv = Math.floor(big3 / small2);
      var rv = big3 % small2;
      var correct = '몫 ' + qv + ', 나머지 ' + rv;
      var mc = U.buildMC(rng, correct, [
        '몫 ' + (qv + 1) + ', 나머지 ' + rv,
        '몫 ' + (qv - 1) + ', 나머지 ' + (rv + 1),
        '몫 ' + qv + ', 나머지 ' + (rv + 2),
        '몫 ' + qv + ', 나머지 ' + Math.max(0, rv - 1)
      ], function (g) { return '몫 ' + (qv + g) + ', 나머지 ' + (rv + g); });
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '주어진 5장의 숫자 카드를 한 번씩만 사용하여 몫이 가장 큰 (세 자리 수)÷(두 자리 수)를 만들었을 때, 몫과 나머지를 바르게 구한 것을 고르세요.';
      sol = '몫이 가장 크려면 나누어지는 수는 가장 크게(' + big3 + '), 나누는 수는 가장 작게(' + small2 + ') 만들어야 합니다. ' + big3 + ' ÷ ' + small2 + ' = ' + qv + ' … ' + rv + '입니다.';
    } else if (arch === 'u3_mul30_correct') {
      var a = rng.int(121, 495), t = rng.int(2, 6) * 10;
      var okStr = a + ' × ' + t + ' = ' + (a * t);
      var w = [];
      for (var i = 0; i < 4; i++) {
        var x = rng.int(121, 599), y = rng.int(2, 7) * 10;
        var err = rng.pick([100, -100, 1000, -1000]);
        var wrongProd = Math.max(1000, x * y + err);
        if (wrongProd === x * y) wrongProd += 100;
        w.push(x + ' × ' + y + ' = ' + wrongProd);
      }
      var mc = U.buildMC(rng, okStr, w);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 계산을 바르게 한 식을 고르세요.';
      sol = a + ' × ' + (t / 10) + ' = ' + (a * t / 10) + '이므로 ' + okStr + '이(가) 바릅니다.';
    } else if (arch === 'u3_mul30_compare') {
      var askMax = rng.int(0, 1) === 1;
      var pairs = [];
      for (var i = 0; i < 5; i++) {
        var x = rng.int(150 + i * 40, 185 + i * 40);
        var y = rng.int(2, 8) * 10;
        pairs.push({ expr: x + ' × ' + y, val: x * y });
      }
      // Ensure unique max/min
      pairs.sort(function (p1, p2) { return p1.val - p2.val; });
      if (pairs[4].val === pairs[3].val) { pairs[4].val += 100; pairs[4].expr = (Math.floor(pairs[4].val / 10)) + ' × 10'; }
      if (pairs[0].val === pairs[1].val) { pairs[0].val = Math.max(100, pairs[0].val - 100); pairs[0].expr = (Math.floor(pairs[0].val / 10)) + ' × 10'; }
      var target = askMax ? pairs[4] : pairs[0];
      var others = pairs.filter(function (p) { return p !== target; }).map(function (p) { return p.expr; });
      var mc = U.buildMC(rng, target.expr, others);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 계산 결과가 가장 ' + (askMax ? '큰' : '작은') + ' 식을 고르세요.';
      sol = target.expr + ' = ' + target.val + '으로 가장 ' + (askMax ? '큽니다.' : '작습니다.');
    } else if (arch === 'u3_mul30_basic') {
      var a = rng.int(112, 489), d = rng.int(2, 9);
      var prod = a * d * 10;
      if (prod <= 99999 && rng.int(0, 1) === 0) {
        type = 'short';
        q = a + ' × ' + (d * 10) + '을 계산한 값을 써 보세요.';
        ans = String(prod);
        sol = a + ' × ' + d + ' = ' + (a * d) + '이므로 ' + a + ' × ' + (d * 10) + ' = ' + prod + '입니다.';
      } else {
        var dists = U.numericDistractors(rng, prod, [-100, 100, -1000, 1000, 200], 1000).map(String);
        var mc = U.buildMC(rng, String(prod), dists);
        type = 'mc'; choices = mc.choices; ans = mc.answer;
        q = a + ' × ' + (d * 10) + '을 계산한 값은 얼마인가요?';
        sol = a + ' × ' + d + ' = ' + (a * d) + '이므로 0을 하나 붙여 ' + prod + '입니다.';
      }
    } else if (arch === 'u3_mul32_compare') {
      var baseA = rng.int(210, 620);
      var pairs = [];
      for (var i = 0; i < 5; i++) {
        var x = baseA + rng.int(-30, 30);
        var y = 21 + i * 5 + rng.int(0, 3);
        pairs.push({ expr: x + ' × ' + y, val: x * y });
      }
      pairs.sort(function (p1, p2) { return p1.val - p2.val; });
      if (pairs[4].val === pairs[3].val) { pairs[4].val += 500; }
      var target = pairs[4];
      var mc = U.buildMC(rng, target.expr, pairs.slice(0, 4).map(function (p) { return p.expr; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 계산 결과가 가장 큰 식을 고르세요.';
      sol = '각 식을 계산하면 ' + target.expr + ' = ' + target.val + '으로 가장 큽니다.';
    } else if (arch === 'u3_mul32_word') {
      var name = U.pickName(rng);
      var perBox = rng.int(125, 485);
      var boxes = rng.int(12, 38);
      var total = perBox * boxes;
      var scenarios = [
        { q: name + '네 학교 도서관에는 책이 ' + perBox + '권씩 꽂혀 있는 책장이 ' + boxes + '개 있습니다. 책은 모두 몇 권인가요?', unit: '권' },
        { q: '한 상자에 구슬이 ' + perBox + '개씩 들어 있습니다. ' + boxes + '상자에 들어 있는 구슬은 모두 몇 개인가요?', unit: '개' },
        { q: name + '는 매일 줄넘기를 ' + perBox + '번씩 합니다. ' + boxes + '일 동안 줄넘기를 모두 몇 번 하게 되나요?', unit: '번' }
      ];
      var sc = rng.pick(scenarios);
      var dists = U.numericDistractors(rng, total, [-100, -10, 10, 100, 200, -200], 500).map(function (v) { return v + sc.unit; });
      var mc = U.buildMC(rng, total + sc.unit, dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = sc.q;
      sol = perBox + ' × ' + boxes + ' = ' + total + '(' + sc.unit + ')입니다.';
    } else if (arch === 'u3_mul32_basic') {
      var a = rng.int(114, 496), b = rng.int(12, 49);
      if (b % 10 === 0) b += 3;
      var prod = a * b;
      var dists = U.numericDistractors(rng, prod, [-100, -20, 20, 100, 300], 500).map(String);
      var mc = U.buildMC(rng, String(prod), dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = a + ' × ' + b + '을 계산한 결과는 얼마인가요?';
      sol = a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', ' + a + ' × ' + (b - (b % 10)) + ' = ' + (a * (b - (b % 10))) + '이므로 합은 ' + prod + '입니다.';
    } else if (arch === 'u3_div_tens_word') {
      var d = rng.pick([20, 30, 40, 50, 60]);
      var qv = rng.int(4, 12);
      var total = d * qv;
      var mc = U.buildMC(rng, qv + '개', [(qv - 2) + '개', (qv - 1) + '개', (qv + 1) + '개', (qv + 2) + '개']);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '구슬이 ' + total + '개 있습니다. ' + d + '명의 친구들에게 똑같이 나누어 주면 한 사람에게 몇 개씩 돌아가나요?';
      sol = total + ' ÷ ' + d + ' = ' + qv + '(개)입니다.';
    } else if (arch === 'u3_div_tens_rem') {
      var d = rng.pick([30, 40, 50, 60, 70, 80]);
      var qv = rng.int(4, 9);
      var rv = rng.int(1, Math.floor(d / 10) - 1) * 10;
      var total = d * qv + rv;
      var correct = '몫 ' + qv + ', 나머지 ' + rv;
      var mc = U.buildMC(rng, correct, [
        '몫 ' + (qv + 1) + ', 나머지 ' + rv,
        '몫 ' + (qv - 1) + ', 나머지 ' + rv,
        '몫 ' + qv + ', 나머지 ' + (rv + 10),
        '몫 ' + qv + ', 나머지 ' + Math.max(0, rv - 10)
      ], function (g) { return '몫 ' + (qv + g) + ', 나머지 ' + (rv + g); });
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = total + ' ÷ ' + d + '의 몫과 나머지를 바르게 구한 것을 고르세요.';
      sol = d + ' × ' + qv + ' = ' + (d * qv) + '이고, ' + total + ' - ' + (d * qv) + ' = ' + rv + '이므로 몫은 ' + qv + ', 나머지는 ' + rv + '입니다.';
    } else if (arch === 'u3_div_tens_basic') {
      var d = rng.pick([20, 30, 40, 50, 60, 70, 80, 90]);
      var qv = rng.int(3, 9);
      var total = d * qv;
      type = 'short';
      q = total + ' ÷ ' + d + '의 몫을 써 보세요.';
      ans = String(qv);
      sol = d + ' × ' + qv + ' = ' + total + '이므로 몫은 ' + qv + '입니다.';
    } else if (arch === 'u3_div1_needed_mul') {
      var d = rng.int(14, 29);
      var qv = rng.int(5, 8);
      var rv = rng.int(2, d - 2);
      var total = d * qv + rv;
      var correct = d + ' × ' + qv;
      var mc = U.buildMC(rng, correct, [
        d + ' × ' + (qv - 2), d + ' × ' + (qv - 1), d + ' × ' + (qv + 1), d + ' × ' + (qv + 2)
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '나눗셈 ' + total + ' ÷ ' + d + '의 몫을 구할 때 필요한 곱셈식을 고르세요.';
      sol = d + ' × ' + qv + ' = ' + (d * qv) + ' ≤ ' + total + ' < ' + (d * (qv + 1)) + '이므로 ' + correct + '이(가) 필요합니다.';
    } else if (arch === 'u3_div1_compare') {
      var qs = rng.distinctInts(5, 3, 9);
      var maxQ = Math.max.apply(null, qs);
      var list = qs.map(function (qv) {
        var d = rng.int(14, 48);
        return { expr: (d * qv) + ' ÷ ' + d, qv: qv };
      });
      var target = list.find(function (x) { return x.qv === maxQ; });
      var mc = U.buildMC(rng, target.expr, list.filter(function (x) { return x !== target; }).map(function (x) { return x.expr; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 몫이 가장 큰 나눗셈을 고르세요.';
      sol = target.expr + '의 몫이 ' + maxQ + '으로 가장 큽니다.';
    } else if (arch === 'u3_div1_basic') {
      var d = rng.int(13, 46);
      var qv = rng.int(3, 9);
      type = 'short';
      q = (d * qv) + ' ÷ ' + d + '의 몫을 써 보세요.';
      ans = String(qv);
      sol = d + ' × ' + qv + ' = ' + (d * qv) + '이므로 몫은 ' + qv + '입니다.';
    } else if (arch === 'u3_div2_twodigit') {
      var dOk = rng.int(13, 28), qOk = rng.int(11, 24);
      var okExpr = (dOk * qOk) + ' ÷ ' + dOk;
      var dists = [];
      for (var i = 0; i < 4; i++) {
        var dW = rng.int(22, 48), qW = rng.int(4, 9);
        dists.push((dW * qW) + ' ÷ ' + dW);
      }
      var mc = U.buildMC(rng, okExpr, dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 몫이 두 자리 수인 나눗셈을 고르세요.';
      sol = okExpr + ' = ' + qOk + '으로 몫이 두 자리 수입니다. 나머지는 모두 한 자리 수입니다.';
    } else if (arch === 'u3_div2_basic') {
      var d = rng.int(12, 34), qv = rng.int(11, 26);
      type = 'short';
      q = (d * qv) + ' ÷ ' + d + '의 몫을 써 보세요.';
      ans = String(qv);
      sol = d + ' × ' + qv + ' = ' + (d * qv) + '이므로 몫은 ' + qv + '입니다.';
    } else if (arch === 'u3_word_div_real') {
      var name = U.pickName(rng);
      var perDay = rng.int(14, 28);
      var days = rng.int(11, 22);
      var pages = perDay * days;
      var mc = U.buildMC(rng, days + '일', [(days - 2) + '일', (days - 1) + '일', (days + 1) + '일', (days + 2) + '일']);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = U.josa(name, '은/는') + ' ' + pages + '쪽인 동화책을 하루에 ' + perDay + '쪽씩 읽으려고 합니다. 다 읽으려면 모두 며칠이 걸릴까요?';
      sol = pages + ' ÷ ' + perDay + ' = ' + days + '(일)이 걸립니다.';
    } else if (arch === 'u3_div3_rem_compare') {
      var rems = rng.distinctInts(5, 1, 13);
      var minR = Math.min.apply(null, rems);
      var list = rems.map(function (rv) {
        var d = rng.int(15, 36);
        var qv = rng.int(11, 25);
        return { expr: (d * qv + rv) + ' ÷ ' + d, rv: rv };
      });
      var target = list.find(function (x) { return x.rv === minR; });
      var mc = U.buildMC(rng, target.expr, list.filter(function (x) { return x !== target; }).map(function (x) { return x.expr; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 중 나머지가 가장 작은 나눗셈을 고르세요.';
      sol = target.expr + '의 나머지가 ' + minR + '으로 가장 작습니다.';
    } else {
      // u3_div3_basic
      var d = rng.int(13, 38), qv = rng.int(11, 28), rv = rng.int(1, d - 1);
      var total = d * qv + rv;
      var correct = '몫 ' + qv + ', 나머지 ' + rv;
      var mc = U.buildMC(rng, correct, [
        '몫 ' + (qv + 1) + ', 나머지 ' + rv,
        '몫 ' + (qv - 1) + ', 나머지 ' + rv,
        '몫 ' + qv + ', 나머지 ' + ((rv % (d - 1)) + 1),
        '몫 ' + qv + ', 나머지 ' + Math.max(0, rv - 1)
      ], function (g) { return '몫 ' + (qv + g) + ', 나머지 ' + (rv + g); });
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = total + ' ÷ ' + d + '의 몫과 나머지를 바르게 구한 것을 고르세요.';
      sol = d + ' × ' + qv + ' = ' + (d * qv) + '이고, ' + total + ' - ' + (d * qv) + ' = ' + rv + '이므로 몫은 ' + qv + ', 나머지는 ' + rv + '입니다.';
    }

    var out = {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      type: type,
      question: q,
      answer: ans,
      solution: sol
    };
    if (type === 'mc') out.choices = choices;
    if (svg) out.svg = svg;
    return out;
  }

  var generators = ITEMS_META.map(function (meta) {
    return {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      evalContent: meta.eval,
      hasSvg: !!meta.img,
      generate: function (seed) { return generateItem(meta, seed); }
    };
  });

  var api = { unit: '3단원', unitName: '곱셈과 나눗셈', count: generators.length, items: generators };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.UNIT3_4_1 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("unit4_평면도형의이동.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var U = (typeof require === 'function' && typeof module !== 'undefined') ? require('./gen_utils.js') : root.GEN_UTILS_4_1;
  var PT = (typeof require === 'function' && typeof module !== 'undefined') ? require('./pt_runtime_4_1.js') : root.PT_RUNTIME_4_1;

  var ITEMS_META = [
  {
    "id": "1sem_4-1_4단원_기본1_Q01",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 1,
    "eval": "평면도형을 밀기",
    "arch": "img_b1_grid_choices",
    "imgs": [
      "IMG_120"
    ],
    "origAns": "⑤",
    "origQ": "다음 중 주어진 모양 조각을 아래로 밀면 어떤 모양이 될까요? \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q05",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 2,
    "eval": "평면도형을 뒤집기",
    "arch": "img_b2_items_grid",
    "imgs": [
      "IMG_124"
    ],
    "origAns": "③",
    "origQ": "도형을 오른쪽으로 뒤집었을 때의 도형을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q06",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 뒤집기",
    "arch": "img_b1_grid_choices",
    "imgs": [
      "IMG_119"
    ],
    "origAns": "②, ④",
    "origQ": "주어진 도형을 뒤집었을 때 나올 수 없는 도형을 모두 찾아보세요. \t(            ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q08",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 7,
    "eval": "평면도형을 뒤집기",
    "arch": "txt_flip_letter",
    "imgs": [],
    "origAns": "⑤",
    "origQ": "다음 중 아래로 뒤집었을 때 ‘뭉’이 되는 글자를 찾아보세요. \t(       ) ① 옹\t② 몸\t\t③ 몽 ④ 움\t⑤ 옴"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q09",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 돌리기",
    "arch": "img_b1_grid_choices",
    "imgs": [
      "IMG_118"
    ],
    "origAns": "②",
    "origQ": "다음 모양 조각을 시계 방향으로 90°만큼 돌렸을 때의 모양을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q10",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 돌리기",
    "arch": "img_b2_shapes_sym",
    "imgs": [
      "IMG_125"
    ],
    "origAns": "①, ③",
    "origQ": "시계 방향으로 90°, 180°, 270°로 돌려도 처음 도형과 완전히 겹치는 도형을 모두 찾아보세요. (            ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q12",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 돌리기",
    "arch": "img_digital_clock",
    "imgs": [
      "IMG_116"
    ],
    "origAns": "1시 50분",
    "origQ": "시계가 나타내는 시각을 시계 방향으로 180°만큼 돌렸을 때 만들어지는 시각을 구해 보세요. (                        )"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q13",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 7,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_b2_move_desc",
    "imgs": [
      "IMG_123"
    ],
    "origAns": "㉡",
    "origQ": "도형을 움직인 방법을 찾아 기호를 쓰세요. (                        ) [표/도형 텍스트] ㉠ 오른쪽으로 2번 뒤집고 시계 방향으로 180˚만큼 돌리기 | ㉡ 아래쪽으로 뒤집고 시계 방향으로 90"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q15",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 8,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_122",
      "IMG_117"
    ],
    "origAns": "①",
    "origQ": "다음 중 주어진 도형을 밀거나 돌리거나 뒤집어서 만들 수 없는 모양은 어느 것입니까? (      ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q16",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_b1_grid_choices",
    "imgs": [
      "IMG_121"
    ],
    "origAns": "(1) ㉣ (2) ㉠",
    "origQ": "설명에 알맞은 도형을 <보기>에서 찾아보세요. □ (1) ㉡을 오른쪽으로 뒤집고 시계 방향으로 90°만큼 돌립니다. (                        ) (2) ㉢을 아래쪽으로 뒤집고 시계 방향으로 270"
  },
  {
    "id": "1sem_4-1_4단원_기본1_Q17",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 3,
    "eval": "규칙적인 무늬 꾸미기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_127",
      "IMG_126"
    ],
    "origAns": "⑤",
    "origQ": "모양으로 밀기를 이용하여 만든 무늬는 어느 것입니까?\t(      ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q04",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 2,
    "eval": "평면도형을 밀기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_139",
      "IMG_140",
      "IMG_141",
      "IMG_142",
      "IMG_143"
    ],
    "origAns": "②",
    "origQ": "주어진 도형을 밀면 어떻게 될까요? \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q05",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 뒤집기",
    "arch": "txt_flip_letter",
    "imgs": [],
    "origAns": "②",
    "origQ": "다음 중 위쪽으로 뒤집었을 때 모양이 변하는 알파벳을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | O | ② | S | ③ | I | ④ | C | ⑤ | D"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q07",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 뒤집기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_134",
      "IMG_135",
      "IMG_136",
      "IMG_137",
      "IMG_138"
    ],
    "origAns": "①",
    "origQ": "주어진 도형을 아래쪽으로 3번 뒤집으면 어떤 도형이 될까요? \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q08",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 뒤집기",
    "arch": "txt_flip_letter",
    "imgs": [],
    "origAns": "④",
    "origQ": "뒤집기를 했을 때 처음과 달라지는 것은 어느 것입니까? \t(       ) ① 왼쪽으로 4번 뒤집기 ② 오른쪽으로 2번 뒤집기 ③ 오른쪽으로 6번 뒤집기 ④ 아래쪽으로 3번 뒤집기 ⑤ 아래쪽으로 6번 뒤집기"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q09",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 2,
    "eval": "평면도형을 돌리기",
    "arch": "img_unique_rot_133",
    "imgs": [
      "IMG_133"
    ],
    "origAns": "④",
    "origQ": "도형을 시계 방향으로 90°만큼 돌리면 어떤 도형이 될까요? \t(       ) ♡ □ [표/도형 텍스트] ① | ② | ♡ | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q10",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 돌리기",
    "arch": "txt_rot_equiv",
    "imgs": [],
    "origAns": "①, ⑤",
    "origQ": "다음 중 어떤 방향으로 90°, 180°, 270° 돌려도 항상 모양이 같은 도형을 모두 찾아보세요. (            ) ① 정사각형\t② 직사각형\t③ 정삼각형 ④ 평행사변형\t⑤ 원 ※ 도형을 시계 반대 방향으"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q11",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_132",
      "IMG_128",
      "IMG_130"
    ],
    "origAns": "",
    "origQ": "□"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q12",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_129",
      "IMG_128",
      "IMG_130"
    ],
    "origAns": "",
    "origQ": "□"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q14",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 7,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_b2_items_grid",
    "imgs": [
      "IMG_144"
    ],
    "origAns": "②",
    "origQ": "도형을 왼쪽으로 3번 뒤집고 시계 방향으로 90° 돌렸더니 다음과 같은 도형이 되었습니다. 처음 도형은 어느 것입니까? \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q15",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_131"
    ],
    "origAns": "③, ⑤",
    "origQ": "주어진 모양을 돌리거나 뒤집어서 만들 수 있는 모양을 모두 찾아보세요. \t(            ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본2_Q17",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 3,
    "eval": "무늬 꾸미기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_145",
      "IMG_146",
      "IMG_147",
      "IMG_148",
      "IMG_149"
    ],
    "origAns": "③",
    "origQ": "무늬를 만든 규칙이 없는 것을 찾아보세요. (       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q01",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 1,
    "eval": "평면도형을 밀기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_165",
      "IMG_164",
      "IMG_166",
      "IMG_167",
      "IMG_168"
    ],
    "origAns": "②",
    "origQ": "주어진 도형을 위로 밀었을 때의 도형을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q05",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 뒤집기",
    "arch": "txt_flip_letter",
    "imgs": [],
    "origAns": "④, ⑤",
    "origQ": "다음 중 어느 방향으로 뒤집어도 처음과 같은 모양인 것을 모두 찾아보세요.\t(            ) □ [표/도형 텍스트] ① | S | ② | K | ③ | M | ④ | X | ⑤ | O"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q06",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 뒤집기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_150",
      "IMG_151",
      "IMG_152",
      "IMG_153",
      "IMG_154"
    ],
    "origAns": "③",
    "origQ": "다음 중 아래쪽으로 뒤집었을 때, 처음과 같은 숫자가 되는 것은 어느 것입니까?\t(      ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q09",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_170",
      "IMG_128",
      "IMG_130"
    ],
    "origAns": "",
    "origQ": "□"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q10",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_171",
      "IMG_128",
      "IMG_130"
    ],
    "origAns": "",
    "origQ": "□"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q11",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "평면도형을 돌리기",
    "arch": "img_num_card_transform",
    "imgs": [
      "IMG_172"
    ],
    "origAns": "④",
    "origQ": "주어진 수 카드를 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수는 얼마일까요?\t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q13",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 8,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_163",
      "IMG_169",
      "IMG_130",
      "IMG_173"
    ],
    "origAns": ",",
    "origQ": "□"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q14",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 9,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_162",
      "IMG_169",
      "IMG_130",
      "IMG_173"
    ],
    "origAns": ",",
    "origQ": "□"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q15",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_161"
    ],
    "origAns": "③",
    "origQ": "다음 중 주어진 도형을 돌리거나 뒤집어서 만들 수 없는 모양을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q16",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 8,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_156",
      "IMG_157",
      "IMG_158",
      "IMG_159",
      "IMG_160"
    ],
    "origAns": "①",
    "origQ": "주어진 도형을 위로 3번 뒤집고, 시계 반대 방향으로 270° 돌렸을 때 만들어지는 도형을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본3_Q17",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 3,
    "eval": "무늬 꾸미기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_174",
      "IMG_155"
    ],
    "origAns": "①",
    "origQ": "돌리기를 이용하여 만든 무늬를 찾아보세요. (       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q01",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 1,
    "eval": "평면도형을 밀기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_194",
      "IMG_191",
      "IMG_192",
      "IMG_193",
      "IMG_195"
    ],
    "origAns": "④",
    "origQ": "주어진 모양을 아래쪽으로 밀었을 때의 모양은 어느 것입니까? \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q03",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 밀기",
    "arch": "img_b2_square_puzzle",
    "imgs": [
      "IMG_196"
    ],
    "origAns": "현아",
    "origQ": "조각을 움직여 정사각형 모양을 완성하려고 합니다. 바르게 움직인 사람은 누구입니까? (                        ) [표/도형 텍스트] 현아: 조각을 왼쪽으로 4 cm 밀어야 해. | 태진: 조각을 "
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q06",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 뒤집기",
    "arch": "txt_flip_letter",
    "imgs": [],
    "origAns": "⑤",
    "origQ": "도형을 뒤집기 했을 때의 설명으로 옳은 것은 어느 것입니까?\t(      ) ① 도형을 왼쪽으로 한 번 뒤집으면 도형의 위쪽과 아래쪽이 서로 바뀝니다. ② 도형을 오른쪽으로 두 번 뒤집으면 도형의 오른쪽과 왼쪽이 서"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q08",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 뒤집기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_182",
      "IMG_183",
      "IMG_184",
      "IMG_185"
    ],
    "origAns": "㉠",
    "origQ": "도형을 위쪽으로 뒤집은 도형입니다. 처음 도형을 찾아 기호를 쓰세요. □ (                        ) [표/도형 텍스트] ㉠ | ㉡ | ㉢"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q10",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_181",
      "IMG_197",
      "IMG_207",
      "IMG_198",
      "IMG_199",
      "IMG_200"
    ],
    "origAns": "④",
    "origQ": "도형을 주어진 방향으로 돌렸을 때 서로 같은 모양이 되는 것끼리 짝지은 것을 찾아보세요. (       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q11",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_201",
      "IMG_202",
      "IMG_203",
      "IMG_204",
      "IMG_205"
    ],
    "origAns": "③",
    "origQ": "도형을 시계 방향으로 180°만큼 돌렸을 때의 도형이 처음 도형과 다른 것을 찾아보세요. (       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q12",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 9,
    "eval": "평면도형을 돌리기",
    "arch": "img_num_card_transform",
    "imgs": [
      "IMG_206"
    ],
    "origAns": "③",
    "origQ": "세 자리 수가 적힌 카드를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수와 처음 수의 차는 얼마입니까? \t(       ) ① 270\t② 300\t\t③ 492 ④ 495\t⑤ 522"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q16",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 뒤집고 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_176",
      "IMG_175",
      "IMG_177",
      "IMG_178",
      "IMG_179",
      "IMG_180"
    ],
    "origAns": "②",
    "origQ": "주어진 도형을 왼쪽으로 3번 뒤집고 시계 방향으로 90°만큼 돌렸을 때의 도형을 찾아보세요. (       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q18",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "무늬를 꾸미기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_187",
      "IMG_186",
      "IMG_188",
      "IMG_189",
      "IMG_190",
      "IMG_187"
    ],
    "origAns": "①",
    "origQ": "주어진 모양으로 돌리기만을 이용하여 무늬를 만들었을 때 나올 수 없는 모양은 어느 것입니까? \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본4_Q19",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "무늬를 꾸미기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_208",
      "IMG_208"
    ],
    "origAns": "㉠",
    "origQ": "다음 중  모양으로 뒤집기를 이용하여 만든 무늬를 찾아 기호를 쓰세요. □ (                        ) [표/도형 텍스트] ㉠ | ㉡ | ㉢"
  },
  {
    "id": "1sem_4-1_4단원_기본5_Q01",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 1,
    "eval": "평면도형을 밀기",
    "arch": "img_generic_transform",
    "imgs": [
      "IMG_220",
      "IMG_221",
      "IMG_222"
    ],
    "origAns": "㉢",
    "origQ": "을 아래쪽으로 밀었을 때의 모양을 찾아 기호를 쓰세요. (                        ) [표/도형 텍스트] ㉠ | ㉡ | ㉢"
  },
  {
    "id": "1sem_4-1_4단원_기본5_Q03",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 5,
    "eval": "평면도형을 뒤집기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_209",
      "IMG_210",
      "IMG_211",
      "IMG_212",
      "IMG_213"
    ],
    "origAns": "④",
    "origQ": "처음 모양과 위쪽으로 뒤집은 모양이 같은 도형을 찾아보세요. \t(       ) □ [표/도형 텍스트] ① | ② | ③ | ④ | ⑤"
  },
  {
    "id": "1sem_4-1_4단원_기본5_Q04",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 9,
    "eval": "평면도형을 뒤집기",
    "arch": "img_num_card_transform",
    "imgs": [
      "IMG_223"
    ],
    "origAns": "508",
    "origQ": "다음과 같이 세 자리 수가 적힌 카드를 오른쪽으로 뒤집었을 때 만들어지는 수는 얼마인가요? (                        )"
  },
  {
    "id": "1sem_4-1_4단원_기본5_Q05",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 4,
    "eval": "평면도형을 돌리기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_173",
      "IMG_218",
      "IMG_128",
      "IMG_219"
    ],
    "origAns": "㉢",
    "origQ": "도형을 돌렸을 때 생기는 모양이 왼쪽 방법과 같은 것을 찾아 기호를 쓰세요. (                        ) [표/도형 텍스트] ㉠ | ㉡ | ㉢"
  },
  {
    "id": "1sem_4-1_4단원_기본5_Q10",
    "unit": "4단원",
    "unitName": "평면도형의 이동",
    "difficulty": 6,
    "eval": "무늬 꾸미기",
    "arch": "img_multi_choice_svgs",
    "imgs": [
      "IMG_214",
      "IMG_215",
      "IMG_216",
      "IMG_217"
    ],
    "origAns": "㉡",
    "origQ": "다음 중  모양으로 돌리기를 이용하여 만든 무늬를 찾아 기호를 쓰세요. (                        ) [표/도형 텍스트] ㉠ | ㉡ | ㉢"
  }
];

  var PALETTE = ['#60a5fa', '#34d399', '#fbbf24', '#f472b6', '#a78bfa', '#fb923c'];

  function svgTransform(svgStr, kind) {
    var m = svgStr.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    var w = m ? parseFloat(m[1]) : 100, h = m ? parseFloat(m[2]) : 100;
    var cx = w / 2, cy = h / 2;
    var tr = '';
    if (kind === 'flipX') tr = 'translate(' + w + ',0) scale(-1,1)';
    else if (kind === 'flipY') tr = 'translate(0,' + h + ') scale(1,-1)';
    else if (kind === 'rotCW90') tr = 'rotate(-90,' + cx + ',' + cy + ')';
    else if (kind === 'rot180') tr = 'rotate(180,' + cx + ',' + cy + ')';
    else return svgStr;
    return svgStr.replace(/(<svg[^>]*>)/, '$1<g transform="' + tr + '">').replace(/<\/svg>\s*$/, '</g></svg>');
  }
  function wrapChoiceRow(svgs, labels) {
    var html = '<div class="pt-choice-grid" style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;">';
    for (var i = 0; i < svgs.length; i++) {
      html += '<div style="display:inline-flex;flex-direction:column;align-items:center;border:1px solid #e2e8f0;border-radius:8px;padding:6px;background:#fff;">'
           + '<div style="font-weight:700;font-size:13px;margin-bottom:4px;color:#1e293b;">' + labels[i] + '</div>'
           + svgs[i] + '</div>';
    }
    html += '</div>';
    return html;
  }

  function origAnsToIdx(ansStr) {
    var map = { '①': 0, '②': 1, '③': 2, '④': 3, '⑤': 4, '㉠': 0, '㉡': 1, '㉢': 2, '㉣': 3 };
    for (var k in map) {
      if (ansStr && ansStr.indexOf(k) !== -1) return map[k];
    }
    return 0;
  }

  function generateItem(meta, seed) {
    var rng = U.createRng(meta.id, seed);
    var arch = meta.arch;
    var q = '', ans = '', sol = '', type = 'mc', choices = null, svg = '';

    if (arch === 'img_digital_clock') {
      // 180-degree rotatable 7-segment times
      var pairs = [
        { orig: '05:10', rot: '01:50', read: '1시 50분' },
        { orig: '02:10', rot: '01:20', read: '1시 20분' },
        { orig: '05:20', rot: '02:50', read: '2시 50분' },
        { orig: '02:50', rot: '05:20', read: '5시 20분' },
        { orig: '05:50', rot: '05:50', read: '5시 50분' },
        { orig: '08:10', rot: '01:80', read: null }
      ].filter(function (x) { return !!x.read; });
      var p = rng.pick(pairs);
      var bezels = ['#334155', '#1e3a8a', '#065f46', '#7c2d12'];
      svg = PT.renderByImgId('IMG_116', { timeStr: p.orig, bezelColor: rng.pick(bezels) });
      var dists = pairs.filter(function (x) { return x.read !== p.read; }).map(function (x) { return x.read; });
      dists.push('5시 10분', '2시 10분', '10시 50분');
      var mc = U.buildMC(rng, p.read, dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '디지털 시계가 나타내는 시각(' + p.orig + ')을 시계 방향으로 180°만큼 돌렸을 때 나타나는 시각은 무엇인가요?';
      sol = p.orig + '을 시계 방향으로 180° 돌리면 숫자 순서가 거꾸로 바뀌어 ' + p.rot + ', 즉 ' + p.read + '이 됩니다.';
    } else if (arch === 'img_num_card_transform') {
      var im = meta.imgs[0];
      if (im === 'IMG_223') {
        // Horizontal flip of symmetric/flippable digits 0, 8, 2<->5
        var cases = [
          { orig: '802', flip: '508' },
          { orig: '805', flip: '208' },
          { orig: '508', flip: '802' },
          { orig: '208', flip: '805' },
          { orig: '828', flip: '858' }
        ];
        var c = rng.pick(cases);
        svg = PT.renderByImgId('IMG_223', { digits: c.orig.split(''), text: c.orig });
        type = 'short';
        q = '세 자리 수 카드(' + c.orig + ')를 오른쪽으로 뒤집었을 때 만들어지는 세 자리 수를 써 보세요.';
        ans = c.flip;
        sol = '카드를 오른쪽으로 뒤집으면 좌우 위치가 바뀌고 2와 5가 서로 바뀌므로 ' + c.flip + '이 됩니다.';
      } else if (im === 'IMG_206') {
        // 180-deg rotation difference
        var cases = [
          { orig: 609, rot: 609, diff: 0 },
          { orig: 816, rot: 918, diff: 102 },
          { orig: 906, rot: 906, diff: 0 },
          { orig: 618, rot: 819, diff: 201 },
          { orig: 689, rot: 689, diff: 0 },
          { orig: 916, rot: 916, diff: 0 },
          { orig: 806, rot: 908, diff: 102 },
          { orig: 861, rot: 198, diff: 663 },
          { orig: 981, rot: 186, diff: 795 }
        ].filter(function (x) { return x.diff > 0; });
        var c = rng.pick(cases);
        svg = PT.renderByImgId('IMG_206', { text: String(c.orig), digits: String(c.orig).split('') });
        var dists = U.numericDistractors(rng, c.diff, [-100, -10, 10, 100, 200], 10).map(String);
        var mc = U.buildMC(rng, String(c.diff), dists);
        type = 'mc'; choices = mc.choices; ans = mc.answer;
        q = '세 자리 수 카드(' + c.orig + ')를 시계 반대 방향으로 180°만큼 돌렸을 때 만들어지는 수와 처음 수의 차는 얼마인가요?';
        sol = c.orig + '을 180° 돌리면 ' + c.rot + '이 되므로 두 수의 차는 ' + Math.max(c.orig, c.rot) + ' - ' + Math.min(c.orig, c.rot) + ' = ' + c.diff + '입니다.';
      } else {
        // IMG_172: 180-deg rotated number
        var cases = [
          { orig: '608', rot: '809' },
          { orig: '908', rot: '806' },
          { orig: '619', rot: '619' },
          { orig: '816', rot: '918' },
          { orig: '681', rot: '189' }
        ];
        var c = rng.pick(cases);
        svg = PT.renderByImgId('IMG_172', { cards: [c.orig] });
        var dists = ['806', '908', '609', '819', '981', '186'].filter(function (x) { return x !== c.rot; });
        var mc = U.buildMC(rng, c.rot, dists);
        type = 'mc'; choices = mc.choices; ans = mc.answer;
        q = '수 카드(' + c.orig + ')를 시계 방향으로 180°만큼 돌렸을 때 만들어지는 수는 얼마인가요?';
        sol = '6과 9는 180° 돌리면 서로 바뀌고, 0·1·8은 그대로이며 자리 순서가 거꾸로 되므로 ' + c.rot + '입니다.';
      }
    } else if (arch === 'img_unique_rot_133') {
      // UNIQUE Strategy A/B/C: vary angle, color, and shuffle choices
      var rotAngle = rng.pick([90, 180, 270]);
      var rotDir = rng.pick(['cw', 'ccw']);
      var targetRot = rotDir === 'cw' ? rotAngle : (360 - rotAngle) % 360;
      var poolRots = [0, 90, 180, 270, 135];
      var shRots = rng.shuffle(poolRots);
      var ansIdx = shRots.indexOf(targetRot);
      var fills = ['#dbeafe', '#dcfce7', '#fef3c7', '#ede9fe'];
      svg = PT.renderByImgId('IMG_133', {
        promptRot: 0,
        rotAngle: rotAngle,
        rotDir: rotDir,
        choices: shRots,
        fill: rng.pick(fills)
      }, true);
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[ansIdx];
      q = '주어진 도형을 ' + (rotDir === 'cw' ? '시계 방향' : '시계 반대 방향') + '으로 ' + rotAngle + '°만큼 돌렸을 때의 도형을 고르세요.';
      sol = '주어진 도형을 ' + (rotDir === 'cw' ? '시계 방향' : '시계 반대 방향') + '으로 ' + rotAngle + '° 돌린 모양은 ' + ans + '입니다.';
    } else if (arch === 'img_b1_grid_choices') {
      var im = meta.imgs[0];
      var def = PT.getDefaultParams(im, rng.int(0, 1) === 1);
      var items = (def.items || []).slice();
      var origIdx = origAnsToIdx(meta.origAns);
      if (items.length >= 5) {
        var fillCol = rng.pick(PALETTE);
        if (im === 'IMG_120') {
          var pool120 = items.slice(0, 5);
          var refIdx120 = rng.int(0, 4);
          var refIt120 = pool120[refIdx120];
          var tagged120 = pool120.map(function (it, idx) { return { it: it, isAns: idx === refIdx120 }; });
          var sh120 = rng.shuffle(tagged120);
          var newIdx120 = sh120.findIndex(function (x) { return x.isAns; });
          var prompt120 = PT.renderByImgId('IMG_120', Object.assign({}, def, { cols: 1, gapX: 0, gapY: 0, items: [refIt120], fill: fillCol }));
          var grid120 = PT.renderByImgId('IMG_120', Object.assign({}, def, { items: sh120.map(function (x) { return x.it; }), fill: fillCol }));
          svg = '<div style="text-align:center;margin-bottom:6px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:2px;">&lt;주어진 모양 조각&gt;</div>' + prompt120 + '</div>'
              + '<div style="text-align:center;">' + grid120 + '<div style="font-size:11px;color:#475569;margin-top:3px;">(위쪽 왼쪽부터 ①, ②, ③ / 아래쪽 왼쪽부터 ④, ⑤)</div></div>';
          type = 'mc';
          choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
          ans = U.CIRCLED[newIdx120];
          var dir120 = rng.pick(['아래쪽', '위쪽', '오른쪽', '왼쪽']);
          q = '주어진 모양 조각을 ' + dir120 + '으로 밀었을 때의 모양을 고르세요.';
          sol = '도형을 밀면 위치만 바뀌고 모양과 방향은 변하지 않으므로 ' + ans + '입니다.';
        } else if (im === 'IMG_118') {
          var baseRot118 = rng.pick([0, 90, 180, 270]);
          var angle118 = rng.pick([90, 180, 270]);
          var targetRot118 = (baseRot118 + angle118) % 360;
          var basePts118 = def.items[0].pts;
          var altPts118 = [[0.15, 0.15], [0.85, 0.15], [0.85, 0.42], [0.42, 0.42], [0.42, 0.85], [0.15, 0.85]];
          var pool118 = [
            { pts: basePts118, rot: 0, isAns: targetRot118 === 0 },
            { pts: basePts118, rot: 90, isAns: targetRot118 === 90 },
            { pts: basePts118, rot: 180, isAns: targetRot118 === 180 },
            { pts: basePts118, rot: 270, isAns: targetRot118 === 270 },
            { pts: altPts118, rot: rng.pick([0, 90, 180, 270]), isAns: false }
          ];
          var sh118 = rng.shuffle(pool118);
          var newIdx118 = sh118.findIndex(function (x) { return x.isAns; });
          var prompt118 = PT.renderByImgId('IMG_118', Object.assign({}, def, { cols: 1, gapX: 0, gapY: 0, items: [{ pts: basePts118, rot: baseRot118 }], fill: fillCol }));
          var choiceSvgs118 = sh118.map(function (x) {
            return PT.renderByImgId('IMG_118', Object.assign({}, def, { cols: 1, gapX: 0, gapY: 0, items: [{ pts: x.pts, rot: x.rot }], fill: fillCol }));
          });
          svg = '<div style="text-align:center;margin-bottom:6px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:2px;">&lt;주어진 모양 조각&gt;</div>' + prompt118 + '</div>'
              + wrapChoiceRow(choiceSvgs118, U.CIRCLED);
          type = 'mc';
          choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
          ans = U.CIRCLED[newIdx118];
          q = '주어진 모양 조각을 시계 방향으로 ' + angle118 + '°만큼 돌렸을 때의 모양을 고르세요.';
          sol = '주어진 모양 조각을 시계 방향으로 ' + angle118 + '° 돌린 모양과 일치하는 것은 ' + ans + '입니다.';
        } else {
          // IMG_119: flipH or flipV with explicit reference figure
          var baseIt119 = def.items[0];
          var flipChoice119 = rng.pick([
            { key: 'flipH', label: '오른쪽', item: { shapes: baseIt119.shapes, rot: 0, flipH: true } },
            { key: 'flipV', label: '아래쪽', item: { shapes: baseIt119.shapes, rot: 0, flipV: true } }
          ]);
          var altItem119 = def.items[4] || { shapes: baseIt119.shapes, rot: 180 };
          var pool119 = [
            { it: flipChoice119.item, isAns: true },
            { it: { shapes: baseIt119.shapes, rot: 0 }, isAns: false },
            { it: { shapes: baseIt119.shapes, rot: 90 }, isAns: false },
            { it: { shapes: baseIt119.shapes, rot: 270 }, isAns: false },
            { it: altItem119, isAns: false }
          ];
          var sh119 = rng.shuffle(pool119);
          var newIdx119 = sh119.findIndex(function (x) { return x.isAns; });
          var prompt119 = PT.renderByImgId('IMG_119', Object.assign({}, def, { cols: 1, gapX: 0, gapY: 0, items: [baseIt119] }));
          var choiceSvgs119 = sh119.map(function (x) {
            return PT.renderByImgId('IMG_119', Object.assign({}, def, { cols: 1, gapX: 0, gapY: 0, items: [x.it] }));
          });
          svg = '<div style="text-align:center;margin-bottom:6px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:2px;">&lt;주어진 도형&gt;</div>' + prompt119 + '</div>'
              + wrapChoiceRow(choiceSvgs119, U.CIRCLED);
          type = 'mc';
          choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
          ans = U.CIRCLED[newIdx119];
          q = '주어진 도형을 ' + flipChoice119.label + '으로 1번 뒤집었을 때의 도형을 고르세요.';
          sol = '주어진 도형을 ' + flipChoice119.label + '으로 뒤집으면 ' + ans + '과(와) 같습니다.';
        }
      } else {
        var raw4 = PT.renderByImgId(im, Object.assign({}, def, { fill: rng.pick(PALETTE) }));
        svg = '<div style="text-align:center;">' + raw4 + '<div style="font-size:12px;color:#334155;margin-top:4px;font-weight:600;">(왼쪽부터 차례로 ㉠, ㉡, ㉢, ㉣)</div></div>';
        var cases4 = [
          { q: '그림의 도형 ㉠을 오른쪽으로 뒤집었을 때의 도형 기호를 고르세요.', ans: '㉡', sol: '도형 ㉠을 오른쪽으로 뒤집으면 좌우가 바뀌어 ㉡이 됩니다.' },
          { q: '그림의 도형 ㉠을 시계 방향으로 90°만큼 돌렸을 때의 도형 기호를 고르세요.', ans: '㉢', sol: '도형 ㉠을 시계 방향으로 90° 돌리면 ㉢이 됩니다.' },
          { q: '그림의 도형 ㉡을 오른쪽으로 뒤집었을 때의 도형 기호를 고르세요.', ans: '㉠', sol: '도형 ㉡은 ㉠을 오른쪽으로 뒤집은 모양이므로 다시 오른쪽으로 뒤집으면 ㉠이 됩니다.' },
          { q: '그림의 도형 ㉢을 시계 반대 방향으로 90°만큼 돌렸을 때의 도형 기호를 고르세요.', ans: '㉠', sol: '도형 ㉢은 ㉠을 시계 방향으로 90° 돌린 모양이므로 시계 반대 방향으로 90° 돌리면 ㉠이 됩니다.' }
        ];
        var chosen4 = rng.pick(cases4);
        type = 'mc';
        choices = ['① ㉠', '② ㉡', '③ ㉢', '④ ㉣'];
        ans = U.CIRCLED[['㉠', '㉡', '㉢', '㉣'].indexOf(chosen4.ans)];
        q = chosen4.q;
        sol = chosen4.sol;
      }
    } else if (arch === 'img_b2_items_grid') {
      var im = meta.imgs[0];
      var def = PT.getDefaultParams(im, false);
      var origIdx = origAnsToIdx(meta.origAns);
      var items = (def.items || []).slice();
      if (items.length >= 5) {
        if (im === 'IMG_124') {
          var flipDir124 = rng.pick([
            { label: '오른쪽', target: { rot: 0, flipX: true, flipY: false } },
            { label: '아래쪽', target: { rot: 0, flipX: false, flipY: true } }
          ]);
          var pool124 = [
            { rot: 0, flipX: false, flipY: false },
            { rot: 0, flipX: true, flipY: false },
            { rot: 0, flipX: false, flipY: true },
            { rot: 90, flipX: false, flipY: false },
            { rot: 270, flipX: false, flipY: false }
          ].map(function (it) {
            return { it: it, isAns: it.rot === flipDir124.target.rot && !!it.flipX === flipDir124.target.flipX && !!it.flipY === flipDir124.target.flipY };
          });
          var sh124 = rng.shuffle(pool124);
          var newIdx124 = sh124.findIndex(function (x) { return x.isAns; });
          var prompt124 = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 66" width="70" height="66"><rect width="70" height="66" fill="#fff"/><g transform="translate(35,33)"><path d="M -10 20 L -10 -20 L 2 -20 A 11 11 0 0 1 2 2 L -10 2" stroke="#111111" stroke-width="4.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
          var choiceSvgs124 = sh124.map(function (x) {
            var sx = x.it.flipX ? -1 : 1, sy = x.it.flipY ? -1 : 1;
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 66" width="70" height="66"><rect width="70" height="66" fill="#fff"/><g transform="translate(35,33) rotate(' + (x.it.rot || 0) + ') scale(' + sx + ',' + sy + ')"><path d="M -10 20 L -10 -20 L 2 -20 A 11 11 0 0 1 2 2 L -10 2" stroke="#111111" stroke-width="4.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg>';
          });
          svg = '<div style="text-align:center;margin-bottom:6px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:2px;">&lt;주어진 도형&gt;</div>' + prompt124 + '</div>'
              + wrapChoiceRow(choiceSvgs124, U.CIRCLED);
          type = 'mc';
          choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
          ans = U.CIRCLED[newIdx124];
          q = '주어진 도형을 ' + flipDir124.label + '으로 뒤집었을 때의 도형을 고르세요.';
          sol = '주어진 도형을 ' + flipDir124.label + '으로 뒤집으면 ' + ans + '과(와) 같습니다.';
        } else {
          // IMG_144: asymmetric pentagon on 4x4 dotted grid, 5 clearly distinct orientations
          var basePts144 = [[0.5, 0.5], [3.5, 0.5], [3.5, 2.0], [1.5, 3.5], [0.5, 3.5]];
          function txPts144(pts, rot, fx) {
            var cx = 2, cy = 2, rad = rot * Math.PI / 180;
            var cs = Math.round(Math.cos(rad)), sn = Math.round(Math.sin(rad));
            return pts.map(function (pt) {
              var dx = pt[0] - cx, dy = pt[1] - cy;
              if (fx) dx = -dx;
              return [cx + dx * cs - dy * sn, cy + dx * sn + dy * cs];
            });
          }
          function renderGridBox144(pts) {
            var c = 14, pad = 6, W = pad * 2 + c * 4, H = pad * 2 + c * 4, s = '';
            for (var r = 0; r <= 4; r++) s += '<line x1="' + pad + '" y1="' + (pad + r * c) + '" x2="' + (pad + 4 * c) + '" y2="' + (pad + r * c) + '" stroke="#93c5fd" stroke-width="0.9" stroke-dasharray="2,2"/>';
            for (var cl = 0; cl <= 4; cl++) s += '<line x1="' + (pad + cl * c) + '" y1="' + pad + '" x2="' + (pad + cl * c) + '" y2="' + (pad + 4 * c) + '" stroke="#93c5fd" stroke-width="0.9" stroke-dasharray="2,2"/>';
            s += '<polygon points="' + pts.map(function (p) { return (pad + p[0] * c) + ',' + (pad + p[1] * c); }).join(' ') + '" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"/>';
            return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + s + '</svg>';
          }
          var orients144 = [
            { rot: 0, fx: false },
            { rot: 90, fx: false },
            { rot: 180, fx: false },
            { rot: 270, fx: false },
            { rot: 0, fx: true }
          ];
          var ansPick144 = rng.int(0, 4);
          var tagged144 = orients144.map(function (o, idx) { return { o: o, isAns: idx === ansPick144 }; });
          var sh144 = rng.shuffle(tagged144);
          var newIdx144 = sh144.findIndex(function (x) { return x.isAns; });
          var ansOrigPts = txPts144(basePts144, sh144[newIdx144].o.rot, sh144[newIdx144].o.fx);
          // Apply: left 3 times (= flipX) then CW 90 deg
          var afterFlip = txPts144(ansOrigPts, 0, true);
          var resultPts = txPts144(afterFlip, 90, false);
          var prompt144 = renderGridBox144(resultPts);
          var choiceSvgs144 = sh144.map(function (x) {
            return renderGridBox144(txPts144(basePts144, x.o.rot, x.o.fx));
          });
          svg = '<div style="text-align:center;margin-bottom:6px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:2px;">&lt;움직인 결과 도형&gt;</div>' + prompt144 + '</div>'
              + wrapChoiceRow(choiceSvgs144, U.CIRCLED);
          type = 'mc';
          choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
          ans = U.CIRCLED[newIdx144];
          q = '처음 도형을 왼쪽으로 3번 뒤집고 시계 방향으로 90°만큼 돌렸더니 위의 도형이 되었습니다. 처음 도형은 어느 것인가요?';
          sol = '거꾸로 시계 반대 방향으로 90° 돌린 뒤 왼쪽으로 뒤집으면 처음 도형은 ' + ans + '입니다.';
        }
      } else {
        svg = PT.renderByImgId(im, null, rng.int(0, 1) === 1);
        type = 'mc';
        choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
        ans = U.CIRCLED[origIdx];
        q = '주어진 도형을 변환 규칙에 따라 움직였을 때 알맞은 도형을 고르세요.';
        sol = '변환 결과와 일치하는 것은 ' + ans + '입니다.';
      }
    } else if (arch === 'img_b2_shapes_sym') {
      var symShape = rng.pick([{ key: 'square', name: '정사각형' }, { key: 'circle', name: '원' }]);
      var asymPool = ['triangle', 'rect', 'trapezoid', 'pentagon'];
      var chosen = [symShape.key, 'triangle', 'rect', 'trapezoid', 'pentagon'];
      var tagged = chosen.map(function (s, idx) { return { s: s, isAns: idx === 0 }; });
      var sh = rng.shuffle(tagged);
      var ansIdx = sh.findIndex(function (x) { return x.isAns; });
      svg = PT.renderByImgId('IMG_125', { shapes: sh.map(function (x) { return x.s; }), stroke: '#1e293b' });
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[ansIdx];
      q = '시계 방향으로 90°, 180°, 270°만큼 돌려도 처음 도형과 완전히 겹치는 도형을 고르세요.';
      sol = symShape.name + '(' + ans + ')은 90°, 180°, 270°로 돌려도 항상 처음 모양과 완전히 겹칩니다.';
    } else if (arch === 'img_b2_move_desc') {
      var moves = [
        { rot: 90, fx: false, fy: false, desc: '시계 방향으로 90°만큼 돌리기' },
        { rot: 180, fx: false, fy: false, desc: '시계 방향으로 180°만큼 돌리기' },
        { rot: 270, fx: false, fy: false, desc: '시계 방향으로 270°만큼 돌리기' },
        { rot: 0, fx: true, fy: false, desc: '오른쪽으로 1번 뒤집기' },
        { rot: 0, fx: false, fy: true, desc: '아래쪽으로 1번 뒤집기' }
      ];
      var chosen = rng.pick(moves);
      var def = PT.getDefaultParams('IMG_123', false);
      svg = PT.renderByImgId('IMG_123', Object.assign({}, def, { rightRot: chosen.rot, rightFlipX: chosen.fx, rightFlipY: chosen.fy }));
      var mc = U.buildMC(rng, chosen.desc, moves.filter(function (m) { return m !== chosen; }).map(function (m) { return m.desc; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '왼쪽 도형을 오른쪽 도형으로 움직인 방법을 바르게 설명한 것을 고르세요.';
      sol = '왼쪽 도형에 "' + chosen.desc + '"를 적용하면 오른쪽 도형과 정확히 겹칩니다.';
    } else if (arch === 'img_b2_square_puzzle') {
      var names = U.sample ? U.sample(U.NAMES, 5) : rng.sample(U.NAMES, 5);
      svg = PT.renderByImgId('IMG_196', { cols: 15, rows: 6, cell: 20, pieceOffsetCol: 8, pieceOffsetRow: 2, unitLabel: '1 cm' });
      var correctName = names[0];
      var mc = U.buildMC(rng, correctName + ': 왼쪽으로 2칸, 위로 1칸 밀기', [
        names[1] + ': 오른쪽으로 2칸, 아래로 1칸 밀기',
        names[2] + ': 왼쪽으로 1칸, 위로 3칸 밀기',
        names[3] + ': 시계 방향으로 90° 돌리고 위로 2칸 밀기',
        names[4] + ': 아래쪽으로 뒤집고 왼쪽으로 1칸 밀기'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '그림의 조각을 움직여 정사각형 모양을 빈틈없이 완성하려고 합니다. 바르게 설명한 학생을 고르세요.';
      sol = '빈칸의 위치와 조각의 방향을 비교하면 ' + correctName + '의 방법대로 밀었을 때 정사각형이 완성됩니다.';
    } else if (arch === 'img_multi_choice_svgs' && meta.id === '1sem_4-1_4단원_기본4_Q10') {
      var prompt10 = PT.renderByImgId('IMG_181', null, rng.int(0, 1) === 1);
      var eqPool10 = [
        { l: { angle: 90, dir: 'cw' }, r: { angle: 270, dir: 'ccw' }, desc: '시계 방향으로 90° 돌리기와 시계 반대 방향으로 270° 돌리기' },
        { l: { angle: 270, dir: 'cw' }, r: { angle: 90, dir: 'ccw' }, desc: '시계 방향으로 270° 돌리기와 시계 반대 방향으로 90° 돌리기' },
        { l: { angle: 180, dir: 'cw' }, r: { angle: 180, dir: 'ccw' }, desc: '시계 방향으로 180° 돌리기와 시계 반대 방향으로 180° 돌리기' }
      ];
      var eqPick10 = rng.pick(eqPool10);
      var neqPool10 = [
        { l: { angle: 90, dir: 'cw' }, r: { angle: 270, dir: 'cw' } },
        { l: { angle: 90, dir: 'cw' }, r: { angle: 180, dir: 'cw' } },
        { l: { angle: 180, dir: 'cw' }, r: { angle: 270, dir: 'ccw' } },
        { l: { angle: 270, dir: 'cw' }, r: { angle: 270, dir: 'ccw' } }
      ];
      var tagged10 = [{ p: eqPick10, isAns: true }].concat(neqPool10.map(function (x) { return { p: x, isAns: false }; }));
      var sh10 = rng.shuffle(tagged10);
      var newIdx10 = sh10.findIndex(function (x) { return x.isAns; });
      var choiceSvgs10 = sh10.map(function (x) {
        return PT.renderByImgId('IMG_197', { r: 30, left: x.p.l, right: x.p.r });
      });
      svg = '<div style="text-align:center;margin-bottom:8px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:3px;">&lt;주어진 도형&gt;</div>' + prompt10 + '</div>'
          + wrapChoiceRow(choiceSvgs10, U.CIRCLED);
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[newIdx10];
      q = '주어진 도형을 각각의 방향으로 돌렸을 때 서로 같은 모양이 되는 것끼리 짝지은 것을 고르세요.';
      sol = eqPick10.desc + '는 결과 모양이 서로 같으므로 정답은 ' + ans + '입니다.';
    } else if (arch === 'img_multi_choice_svgs' &&
        (meta.id === '1sem_4-1_4단원_기본3_Q13' || meta.id === '1sem_4-1_4단원_기본3_Q14') &&
        (meta.imgs[0] === 'IMG_163' || meta.imgs[0] === 'IMG_162')) {
      // These source rows accidentally register operation glyphs and an empty
      // grid as answer choices. Build every choice from the actual prompt shape.
      var sourceSvg = PT.renderByImgId(meta.imgs[0], null, rng.int(0, 1) === 1);
      var transformKinds = ['rotCW90', 'rot180', 'rot270', 'flipX', 'flipY'];
      var transformChoices = transformKinds.map(function (kind) {
        return { kind: kind, isAns: kind === 'rotCW90' };
      });
      var shuffledTransforms = rng.shuffle(transformChoices);
      var transformAnswerIndex = shuffledTransforms.findIndex(function (x) { return x.isAns; });
      var transformSvgs = shuffledTransforms.map(function (x) {
        return svgTransform(sourceSvg, x.kind);
      });
      svg = '<div style="text-align:center;margin-bottom:8px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:3px;">&lt;주어진 도형&gt;</div>' + sourceSvg + '</div>'
          + wrapChoiceRow(transformSvgs, U.CIRCLED);
      type = 'mc';
      choices = ['그림 ①', '그림 ②', '그림 ③', '그림 ④', '그림 ⑤'];
      ans = U.CIRCLED[transformAnswerIndex];
      q = '주어진 도형을 시계 방향으로 90° 돌린 모양을 고르세요.';
      sol = '시계 방향으로 90° 돌린 모양은 ' + ans + '입니다.';
    } else if (arch === 'img_multi_choice_svgs') {
      // 4~6 separate image_ids: shuffle choice images while keeping prompt if n===6
      var imgs = meta.imgs.slice();
      var useVar = rng.int(0, 1) === 1;
      var origIdx = origAnsToIdx(meta.origAns);
      var choiceImgs = imgs.length === 6 ? imgs.slice(1, 6) : imgs.slice(0, Math.min(5, imgs.length));
      var promptSvg = imgs.length === 6 ? PT.renderByImgId(imgs[0], null, useVar) : '';
      var tagged = choiceImgs.map(function (im, idx) {
        return { im: im, isAns: idx === Math.min(origIdx, choiceImgs.length - 1), rotExtra: '' };
      });
      while (tagged.length < 5) {
        tagged.push({ im: choiceImgs[0], isAns: false, rotExtra: 'rot180' });
      }
      var sh = rng.shuffle(tagged);
      var newIdx = sh.findIndex(function (x) { return x.isAns; });
      var renderedChoices = sh.map(function (x) {
        var s = PT.renderByImgId(x.im, null, useVar);
        return x.rotExtra ? svgTransform(s, x.rotExtra) : s;
      });
      var ev = meta.eval || '평면도형의 이동';
      if (!promptSvg) {
        if (ev.includes('밀기')) {
          promptSvg = renderedChoices[newIdx];
          q = '주어진 도형을 오른쪽으로 밀었을 때의 모양으로 알맞은 것을 고르세요.';
          sol = '도형을 밀면 모양과 방향이 변하지 않으므로 알맞은 보기는 ' + U.CIRCLED[newIdx] + '입니다.';
        } else if (ev.includes('뒤집기')) {
          var fDir = rng.pick([{ k: 'flipX', label: '오른쪽' }, { k: 'flipY', label: '아래쪽' }]);
          promptSvg = svgTransform(renderedChoices[newIdx], fDir.k);
          q = '주어진 도형을 ' + fDir.label + '으로 1번 뒤집었을 때 알맞은 도형을 고르세요.';
          sol = '도형을 ' + fDir.label + '으로 뒤집은 결과와 일치하는 보기는 ' + U.CIRCLED[newIdx] + '입니다.';
        } else {
          promptSvg = svgTransform(renderedChoices[newIdx], 'rotCW90');
          q = '주어진 도형을 시계 방향으로 90°만큼 돌렸을 때 알맞은 도형을 고르세요.';
          sol = '도형을 시계 방향으로 90° 돌리면 ' + U.CIRCLED[newIdx] + '과(와) 정확히 일치합니다.';
        }
      } else {
        if (ev.includes('밀기')) {
          q = '주어진 도형을 오른쪽으로 밀었을 때의 모양으로 알맞은 것을 고르세요.';
          sol = '도형을 밀면 모양과 방향이 변하지 않으므로 알맞은 보기는 ' + U.CIRCLED[newIdx] + '입니다.';
        } else if (ev.includes('뒤집기')) {
          q = '주어진 도형을 오른쪽으로 1번 뒤집었을 때 알맞은 도형을 고르세요.';
          sol = '도형을 뒤집은 결과와 일치하는 보기는 ' + U.CIRCLED[newIdx] + '입니다.';
        } else if (ev.includes('무늬')) {
          q = '주어진 모양 조각으로 시계 방향으로 90°씩 돌려 규칙적인 무늬를 꾸밀 때 알맞은 것을 고르세요.';
          sol = '무늬의 이동 규칙을 확인하면 알맞은 보기는 ' + U.CIRCLED[newIdx] + '입니다.';
        } else {
          q = '주어진 도형을 시계 방향으로 90°만큼 돌렸을 때 알맞은 것을 고르세요.';
          sol = '규칙에 따라 도형을 이동하면 ' + U.CIRCLED[newIdx] + '과(와) 정확히 일치합니다.';
        }
      }
      svg = '<div style="text-align:center;margin-bottom:8px;"><div style="font-size:11px;font-weight:700;color:#475569;margin-bottom:3px;">&lt;주어진 도형&gt;</div>' + promptSvg + '</div>'
          + wrapChoiceRow(renderedChoices, U.CIRCLED);
      type = 'mc';
      choices = ['① 그림 ①', '② 그림 ②', '③ 그림 ③', '④ 그림 ④', '⑤ 그림 ⑤'];
      ans = U.CIRCLED[newIdx];
    } else if (arch === 'img_generic_transform') {
      svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110" width="110" height="110"><rect width="110" height="110" fill="#fff"/><polygon points="24,18 52,18 52,66 88,66 88,92 24,92" fill="#bae6fd" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/></svg>';
      var dirPairs = [
        { q: '주어진 도형을 시계 방향으로 90°만큼 돌린 모양과 같은 움직임은 무엇인가요?', ok: '시계 반대 방향으로 270° 돌리기', ds: ['시계 반대 방향으로 90° 돌리기', '시계 반대 방향으로 180° 돌리기', '오른쪽으로 1번 뒤집기', '아래쪽으로 1번 뒤집기'] },
        { q: '주어진 도형을 시계 방향으로 270°만큼 돌린 모양과 같은 움직임은 무엇인가요?', ok: '시계 반대 방향으로 90° 돌리기', ds: ['시계 반대 방향으로 270° 돌리기', '시계 반대 방향으로 180° 돌리기', '위쪽으로 1번 뒤집기', '왼쪽으로 1번 뒤집기'] },
        { q: '주어진 도형을 오른쪽으로 2번 뒤집은 모양과 같은 움직임은 무엇인가요?', ok: '시계 방향으로 360° 돌리기', ds: ['시계 방향으로 90° 돌리기', '시계 방향으로 180° 돌리기', '오른쪽으로 1번 뒤집기', '아래쪽으로 1번 뒤집기'] }
      ];
      var dp = rng.pick(dirPairs);
      var mc = U.buildMC(rng, dp.ok, dp.ds);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = dp.q;
      sol = '회전과 뒤집기의 성질에 따라 "' + dp.ok + '"가 같은 모양을 만듭니다.';
    } else if (arch === 'txt_flip_letter') {
      var cases = [
        { target: '뭉', ok: '옴', ds: ['옹', '몸', '몽', '움'] },
        { target: '옴', ok: '뭉', ds: ['웅', '몽', '몸', '움'] },
        { target: '웅', ok: '옹', ds: ['옴', '뭉', '몸', '몽'] },
        { target: '옹', ok: '웅', ds: ['옴', '뭉', '몸', '몽'] }
      ];
      var c = rng.pick(cases);
      var mc = U.buildMC(rng, c.ok, c.ds);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '다음 글자 중 아래쪽으로 뒤집었을 때 "' + c.target + '"이 되는 글자는 어느 것인가요?';
      sol = '"' + c.ok + '"을 아래쪽으로 뒤집으면 위아래가 바뀌어 "' + c.target + '"이 됩니다.';
    } else if (arch === 'txt_rot_equiv') {
      var pairs = [
        { a: '시계 방향으로 90° 돌리기', b: '시계 반대 방향으로 270° 돌리기' },
        { a: '시계 방향으로 270° 돌리기', b: '시계 반대 방향으로 90° 돌리기' },
        { a: '시계 방향으로 180° 돌리기', b: '시계 반대 방향으로 180° 돌리기' },
        { a: '오른쪽으로 2번 뒤집기', b: '처음 도형과 같은 모양' }
      ];
      var p = rng.pick(pairs);
      var dists = ['시계 반대 방향으로 180° 돌리기', '시계 반대 방향으로 90° 돌리기', '시계 반대 방향으로 270° 돌리기', '오른쪽으로 1번 뒤집기', '아래쪽으로 1번 뒤집기', '처음 도형과 같은 모양']
        .filter(function (x) { return x !== p.b; });
      var mc = U.buildMC(rng, p.b, dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '평면도형을 "' + p.a + '" 했을 때와 항상 같은 모양이 되는 움직임은 어느 것인가요?';
      sol = '"' + p.a + '"는 "' + p.b + '"와 결과가 항상 같습니다.';
    } else if (arch === 'txt_slide_prop') {
      var dir = rng.pick(['위쪽', '아래쪽', '왼쪽', '오른쪽']);
      var cm = rng.int(3, 8);
      var ok = '위치만 바뀌고 모양과 크기는 변하지 않는다.';
      var mc = U.buildMC(rng, ok, [
        '모양이 좌우로 반대로 바뀐다.',
        '모양이 위아래로 반대로 바뀐다.',
        '도형의 크기가 2배로 커진다.',
        '도형이 시계 방향으로 90° 돌아간다.'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '평면도형을 ' + dir + '으로 ' + cm + ' cm만큼 밀었을 때의 성질로 옳은 것을 고르세요.';
      sol = '도형을 밀기 하면 위치만 이동하고 모양, 크기, 방향은 변하지 않습니다.';
    } else {
      var n = rng.pick([3, 5, 7]);
      var dir = rng.pick(['오른쪽', '왼쪽', '위쪽', '아래쪽']);
      var ok = dir + '으로 1번 뒤집기';
      var mc = U.buildMC(rng, ok, [
        '처음 도형과 같은 모양',
        '시계 방향으로 90° 돌리기',
        '시계 방향으로 270° 돌리기',
        '위쪽으로 밀기'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '도형을 ' + dir + '으로 ' + n + '번 뒤집었을 때와 항상 같은 결과가 나오는 움직임은 무엇인가요?';
      sol = '같은 방향으로 2번 뒤집으면 처음 모양으로 돌아오므로 홀수(' + n + ')번 뒤집으면 ' + ok + '와 같습니다.';
    }

    var out = {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      type: type,
      question: q,
      answer: ans,
      solution: sol
    };
    if (type === 'mc') out.choices = choices;
    if (svg) out.svg = svg;
    return out;
  }

  var generators = ITEMS_META.map(function (meta) {
    return {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      evalContent: meta.eval,
      hasSvg: meta.imgs.length > 0,
      generate: function (seed) { return generateItem(meta, seed); }
    };
  });

  var api = { unit: '4단원', unitName: '평면도형의 이동', count: generators.length, items: generators };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.UNIT4_4_1 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("unit5_막대그래프.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var U = (typeof require === 'function' && typeof module !== 'undefined') ? require('./gen_utils.js') : root.GEN_UTILS_4_1;
  var PT = (typeof require === 'function' && typeof module !== 'undefined') ? require('./pt_runtime_4_1.js') : root.PT_RUNTIME_4_1;

  var ITEMS_META = [
  {
    "id": "1sem_4-1_5단원_기본1_Q01",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프 알아보기",
    "arch": "u5_concept_def",
    "imgs": [
      "IMG_224"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q02",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q03",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q04",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프 알아보기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q06",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q07",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q09",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_diff",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q10",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q11",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q14",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "img_weather_tally",
    "imgs": [
      "IMG_225"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q15",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q16",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q18",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프의 쓰임 알기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q19",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프의 쓰임 알기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본1_Q20",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프의 쓰임 알기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q01",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_concept_def",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q02",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q03",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q04",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프 알아보기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q05",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 9,
    "eval": "막대그래프 알아보기",
    "arch": "img_compare_table_bar",
    "imgs": [
      "IMG_227"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q06",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q07",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q08",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q09",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q11",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q12",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q14",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 8,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q15",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q17",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_minmax",
    "imgs": [
      "IMG_226"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q18",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프의 쓰임 알기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본2_Q19",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프의 쓰임 알기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q01",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프 알아보기",
    "arch": "img_pictograph",
    "imgs": [
      "IMG_230",
      "IMG_231"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q02",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q03",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q04",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q06",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q07",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q08",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q09",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q10",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_scale",
    "imgs": [
      "IMG_229"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q11",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q13",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q14",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 7,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q15",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q17",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "자료를 조사하여 막대그래프로 그리기",
    "arch": "img_grouped_bar",
    "imgs": [
      "IMG_228"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q18",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "두 가지 항목을 한 번에 나타내기",
    "arch": "u5_bar_diff",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본3_Q19",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "두 가지 항목을 한 번에 나타내기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q01",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 2,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q02",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q03",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q04",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q07",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프 알아보기",
    "arch": "u5_table_vs_bar",
    "imgs": [
      "IMG_233"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q08",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q10",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q12",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q13",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q14",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_minmax",
    "imgs": [
      "IMG_232"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q15",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q16",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q18",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 7,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본4_Q19",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q01",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_concept_def",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q02",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 1,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_scale",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q03",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프 알아보기",
    "arch": "u5_bar_minmax",
    "imgs": [
      "IMG_234"
    ]
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q04",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_minmax",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q05",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 4,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q06",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 6,
    "eval": "막대그래프를 보고 내용 알아보기",
    "arch": "u5_bar_total",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q07",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 3,
    "eval": "막대그래프로 나타내기",
    "arch": "u5_bar_read_val",
    "imgs": []
  },
  {
    "id": "1sem_4-1_5단원_기본5_Q09",
    "unit": "5단원",
    "unitName": "막대그래프",
    "difficulty": 5,
    "eval": "막대그래프의 쓰임 알기",
    "arch": "u5_table_vs_bar",
    "imgs": []
  }
];

  var THEMES = [
    { title: '좋아하는 운동별 학생 수', unit: '(명)', yLabel: '학생 수', xLabel: '운동', cats: ['축구', '수영', '농구', '배드민턴', '피구'], color: '#60a5fa' },
    { title: '좋아하는 과일별 학생 수', unit: '(명)', yLabel: '학생 수', xLabel: '과일', cats: ['사과', '딸기', '포도', '수박', '귤'], color: '#34d399' },
    { title: '요일별 도서관 이용 학생 수', unit: '(명)', yLabel: '학생 수', xLabel: '요일', cats: ['월', '화', '수', '목', '금'], color: '#fbbf24' },
    { title: '좋아하는 과목별 학생 수', unit: '(명)', yLabel: '학생 수', xLabel: '과목', cats: ['국어', '수학', '과학', '미술', '체육'], color: '#a78bfa' },
    { title: '월별 비가 내린 날 수', unit: '(일)', yLabel: '날 수', xLabel: '월', cats: ['4월', '5월', '6월', '7월', '8월'], color: '#38bdf8' }
  ];

  function makeBarChart(rng, step) {
    var th = rng.pick(THEMES);
    var st = step || rng.pick([1, 2, 5]);
    var maxCount = th.title === '월별 비가 내린 날 수' ? Math.floor(30 / st) : 9;
    var vals = rng.distinctInts(5, 2, maxCount).map(function (k) { return k * st; });
    var maxV = Math.ceil((Math.max.apply(null, vals) + st * 2) / (st * 5)) * (st * 5);
    var svg = PT.renderByImgId('IMG_224', {
      title: th.title,
      unit: th.unit,
      yLabel: th.yLabel,
      xLabel: th.xLabel,
      categories: th.cats,
      values: vals,
      maxVal: maxV,
      step: st,
      majorStep: st * 5,
      barColor: th.color,
      colW: 54,
      rowH: 15,
      headerW: 52
    });
    return { th: th, step: st, vals: vals, maxVal: maxV, svg: svg };
  }

  function generateItem(meta, seed) {
    var rng = U.createRng(meta.id, seed);
    var arch = meta.arch;
    var q = '', ans = '', sol = '', type = 'mc', choices = null, svg = '';

    if (arch === 'img_weather_tally') {
      var counts = [rng.int(4, 7), rng.int(2, 5), rng.int(2, 4), rng.int(1, 3)];
      var labels = ['맑음', '흐림', '비', '소나기'];
      var kinds = ['sun', 'cloud', 'rain', 'shower'];
      var items = [];
      for (var i = 0; i < 4; i++) {
        for (var c = 0; c < counts[i]; c++) items.push({ kind: kinds[i], label: labels[i] });
      }
      var total = counts[0] + counts[1] + counts[2] + counts[3];
      svg = PT.renderByImgId('IMG_225', { items: rng.shuffle(items) }, true);
      var askIdx = rng.int(0, 3);
      type = 'short';
      q = '날씨 조사 그림을 보고 "' + labels[askIdx] + '"인 날은 모두 며칠인지 써 보세요. (숫자만 쓰기)';
      ans = String(counts[askIdx]);
      sol = '그림에서 ' + labels[askIdx] + ' 기호를 세어 보면 모두 ' + counts[askIdx] + '일입니다. (전체 ' + total + '일)';
    } else if (arch === 'img_grouped_bar') {
      var vals = [];
      var sums = [];
      for (var i = 0; i < 5; i++) {
        var b = rng.int(2, 7), g = rng.int(2, 7);
        vals.push([b, g]);
        sums.push(b + g);
      }
      // Make unique max sum
      var maxS = Math.max.apply(null, sums);
      var maxIdx = sums.indexOf(maxS);
      for (var j = 0; j < 5; j++) {
        if (j !== maxIdx && sums[j] === maxS) {
          vals[maxIdx][0] += 1;
          sums[maxIdx] += 1;
          maxS += 1;
          break;
        }
      }
      svg = PT.renderByImgId('IMG_228', {
        title: '과학 체험에 참가한 학생 수',
        unit: '(명)',
        yLabel: '학생 수',
        xLabel: '반',
        categories: ['1반', '2반', '3반', '4반', '5반'],
        values: vals,
        maxVal: 10,
        step: 1,
        majorStep: 5
      });
      var ansClass = (maxIdx + 1) + '반';
      var mc = U.buildMC(rng, ansClass, ['1반', '2반', '3반', '4반', '5반'].filter(function (c) { return c !== ansClass; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '막대그래프를 보고 남학생과 여학생을 합하여 참가한 학생 수가 가장 많은 반을 고르세요.';
      sol = '각 반의 합계는 ' + sums.map(function (s, idx) { return (idx + 1) + '반 ' + s + '명'; }).join(', ') + '이므로 가장 많은 반은 ' + ansClass + '입니다.';
    } else if (arch === 'img_pictograph') {
      var vals = rng.distinctInts(4, 2, 5).map(function (t) { return t * 10 + rng.int(1, 8); });
      var villages = ['가', '나', '다', '라'];
      var rows = villages.map(function (v, idx) { return { label: v, value: vals[idx] }; });
      svg = PT.renderByImgId('IMG_230', { title: '마을별 초등학생 수', rows: rows, unit: '명', bigColor: '#3b82f6', smallColor: '#93c5fd' }, true);
      var maxV = Math.max.apply(null, vals);
      var ansV = villages[vals.indexOf(maxV)] + ' 마을';
      var mc = U.buildMC(rng, ansV, villages.filter(function (v) { return (v + ' 마을') !== ansV; }).map(function (v) { return v + ' 마을'; }).concat(['모두 같다']));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '그림그래프를 보고 초등학생 수가 가장 많은 마을을 고르세요.';
      sol = '각 마을 학생 수는 ' + rows.map(function (r) { return r.label + ' ' + r.value + '명'; }).join(', ') + '이므로 ' + ansV + '이(가) 가장 많습니다.';
    } else if (arch === 'img_compare_table_bar' || arch === 'u5_table_vs_bar') {
      var askTable = rng.int(0, 1) === 1;
      if (meta.imgs.includes('IMG_227')) {
        svg = PT.renderByImgId('IMG_227', null, rng.int(0, 1) === 1);
      }
      var correct = askTable ? '표' : '막대그래프';
      var mc = U.buildMC(rng, correct, [
        askTable ? '막대그래프' : '표',
        '줄기와 잎 그림',
        '그림 없는 메모',
        '알 수 없다'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = askTable
        ? '조사한 자료의 전체 합계나 각 항목의 정확한 수를 한눈에 알아보기에 더 편리한 것은 무엇인가요?'
        : '각 항목의 수량이 많고 적음을 길이를 통해 한눈에 비교하기에 더 편리한 것은 무엇인가요?';
      sol = askTable
        ? '전체 합계와 정확한 수치는 표로 정리했을 때 알아보기 쉽습니다.'
        : '수량의 크고 작음을 한눈에 비교할 때는 막대그래프가 편리합니다.';
    } else if (arch === 'u5_concept_def') {
      var bar = makeBarChart(rng, 1);
      svg = bar.svg;
      type = 'short';
      q = '조사한 자료의 수량을 막대 모양으로 나타낸 그래프를 무엇이라고 하나요?';
      ans = '막대그래프';
      sol = '조사한 자료를 막대 모양으로 나타낸 그래프를 막대그래프라고 합니다.';
    } else if (arch === 'u5_bar_scale') {
      var st = rng.pick([1, 2, 5, 10]);
      var bar = makeBarChart(rng, st);
      svg = bar.svg;
      var uStr = bar.th.unit.replace(/[()]/g, '');
      type = 'short';
      q = '막대그래프에서 세로 눈금 한 칸은 몇 ' + uStr + '을(를) 나타내나요? (숫자만 쓰기)';
      ans = String(st);
      sol = '세로 눈금 5칸이 ' + (st * 5) + uStr + '을(를) 나타내므로 한 칸은 ' + st + uStr + '입니다.';
    } else if (arch === 'u5_bar_minmax') {
      var bar = makeBarChart(rng);
      svg = bar.svg;
      var askMax = rng.int(0, 1) === 1;
      var targetVal = askMax ? Math.max.apply(null, bar.vals) : Math.min.apply(null, bar.vals);
      var targetCat = bar.th.cats[bar.vals.indexOf(targetVal)];
      var mc = U.buildMC(rng, targetCat, bar.th.cats.filter(function (c) { return c !== targetCat; }));
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '막대그래프를 보고 수량이 가장 ' + (askMax ? '많은' : '적은') + ' 항목을 고르세요.';
      sol = targetCat + '의 막대가 ' + targetVal + '으로 가장 ' + (askMax ? '길므로(많으므로)' : '짧으므로(적으므로)') + ' 정답은 ' + targetCat + '입니다.';
    } else if (arch === 'u5_bar_diff') {
      var bar = makeBarChart(rng);
      svg = bar.svg;
      var maxV = Math.max.apply(null, bar.vals);
      var minV = Math.min.apply(null, bar.vals);
      var diff = maxV - minV;
      var uStr = bar.th.unit.replace(/[()]/g, '');
      type = 'short';
      q = '막대그래프에서 가장 많은 항목과 가장 적은 항목의 차는 얼마인가요? (숫자만 쓰기)';
      ans = String(diff);
      sol = '가장 많은 항목은 ' + maxV + uStr + ', 가장 적은 항목은 ' + minV + uStr + '이므로 차는 ' + maxV + ' - ' + minV + ' = ' + diff + '입니다.';
    } else if (arch === 'u5_bar_total') {
      var bar = makeBarChart(rng, rng.pick([1, 2]));
      svg = bar.svg;
      var total = bar.vals.reduce(function (a, b) { return a + b; }, 0);
      type = 'short';
      q = '막대그래프에 나타난 모든 항목의 수량을 합하면 모두 얼마인가요? (숫자만 쓰기)';
      ans = String(total);
      sol = bar.vals.join(' + ') + ' = ' + total + '입니다.';
    } else if (arch === 'u5_bar_statement') {
      var bar = makeBarChart(rng);
      svg = bar.svg;
      var maxV = Math.max.apply(null, bar.vals);
      var maxCat = bar.th.cats[bar.vals.indexOf(maxV)];
      var minV = Math.min.apply(null, bar.vals);
      var minCat = bar.th.cats[bar.vals.indexOf(minV)];
      var uStr = bar.th.unit.replace(/[()]/g, '');
      var ok = '세로 눈금 한 칸은 ' + bar.step + uStr + '을(를) 나타냅니다.';
      var mc = U.buildMC(rng, ok, [
        '가장 많은 항목은 ' + minCat + '입니다.',
        '가장 적은 항목은 ' + maxCat + '입니다.',
        '세로 눈금 한 칸은 ' + (bar.step * 2) + uStr + '을(를) 나타냅니다.',
        maxCat + '의 수량은 ' + (maxV + bar.step) + uStr + '입니다.'
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '막대그래프를 보고 옳게 설명한 것을 고르세요.';
      sol = '그래프의 세로 눈금을 확인하면 한 칸은 ' + bar.step + uStr + '을(를) 나타냅니다.';
    } else {
      // u5_bar_read_val
      var bar = makeBarChart(rng);
      svg = bar.svg;
      var idx = rng.int(0, bar.th.cats.length - 1);
      var cat = bar.th.cats[idx];
      var val = bar.vals[idx];
      var uStr = bar.th.unit.replace(/[()]/g, '');
      type = 'short';
      q = '막대그래프를 보고 "' + cat + '"의 수량은 얼마인지 써 보세요. (숫자만 쓰기)';
      ans = String(val);
      sol = cat + '의 막대 높이를 세로 눈금으로 읽으면 ' + val + uStr + '입니다.';
    }

    var out = {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      type: type,
      question: q,
      answer: ans,
      solution: sol
    };
    if (type === 'mc') out.choices = choices;
    if (svg) out.svg = svg;
    return out;
  }

  var generators = ITEMS_META.map(function (meta) {
    return {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      evalContent: meta.eval,
      hasSvg: true,
      generate: function (seed) { return generateItem(meta, seed); }
    };
  });

  var api = { unit: '5단원', unitName: '막대그래프', count: generators.length, items: generators };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.UNIT5_4_1 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });
  __exec("unit6_규칙찾기.js", function (module, exports, require, globalThis) {
(function (root) {
  'use strict';

  var U = (typeof require === 'function' && typeof module !== 'undefined') ? require('./gen_utils.js') : root.GEN_UTILS_4_1;
  var PT = (typeof require === 'function' && typeof module !== 'undefined') ? require('./pt_runtime_4_1.js') : root.PT_RUNTIME_4_1;

  var ITEMS_META = [
  {
    "id": "1sem_4-1_6단원_기본1_Q03",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 3,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "img_seat_pattern",
    "imgs": [
      "IMG_236"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q04",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 2,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q05",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q07",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "img_square_stair_pattern",
    "imgs": [
      "IMG_237"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q09",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 9,
    "eval": "도형의 배열에서 규칙 찾기",
    "arch": "img_dot_pattern_2n1",
    "imgs": [
      "IMG_235"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q12",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q13",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q14",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 2,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q16",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 3,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q17",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q18",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 3,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q19",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본1_Q20",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q02",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q03",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 1,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q04",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q05",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q07",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "img_square_stair_pattern",
    "imgs": [
      "IMG_239"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q14",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q15",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 3,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q16",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 3,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "img_grid_mul_pattern",
    "imgs": [
      "IMG_238"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q18",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 8,
    "eval": "규칙적인 계산식 찾기",
    "arch": "img_cal_cross_pattern",
    "imgs": [
      "IMG_240"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본2_Q19",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q02",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q03",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 2,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q04",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q06",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 2,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q07",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "img_cross_pattern",
    "imgs": [
      "IMG_241"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q12",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q13",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q15",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 3,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q16",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q18",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본3_Q20",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 7,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q01",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 1,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q02",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q03",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q04",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q05",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q06",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 1,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q07",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 2,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q09",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "도형의 배열에서 규칙 찾기",
    "arch": "img_square_stair_pattern",
    "imgs": [
      "IMG_243",
      "IMG_242"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q12",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 2,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q13",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q14",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q15",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q16",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 7,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q18",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 5,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본4_Q19",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q01",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 1,
    "eval": "수의 배열에서 규칙 찾기",
    "arch": "u6_num_seq",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q03",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "수의 배열에 있는 규칙 알아보기",
    "arch": "img_poly_grow_pattern",
    "imgs": [
      "IMG_244",
      "IMG_245",
      "IMG_246",
      "IMG_247"
    ]
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q04",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 1,
    "eval": "도형의 배열에서 규칙 찾기",
    "arch": "img_square_stair_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q06",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 1,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q07",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 6,
    "eval": "덧셈식과 뺄셈식에서 규칙 찾기",
    "arch": "u6_add_sub_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q08",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "곱셈식과 나눗셈식에서 규칙 찾기",
    "arch": "u6_mul_div_pattern",
    "imgs": []
  },
  {
    "id": "1sem_4-1_6단원_기본5_Q10",
    "unit": "6단원",
    "unitName": "규칙 찾기",
    "difficulty": 4,
    "eval": "규칙적인 계산식 찾기",
    "arch": "u6_calc_rule",
    "imgs": []
  }
];

  function generateItem(meta, seed) {
    var rng = U.createRng(meta.id, seed);
    var arch = meta.arch;
    var q = '', ans = '', sol = '', type = 'mc', choices = null, svg = '';

    if (arch === 'img_seat_pattern') {
      // UNIQUE Strategy A/B: varied prefixes & col numbers
      var prefixSets = [['A', 'B', 'C', 'D', 'E'], ['F', 'G', 'H', 'J', 'K'], ['P', 'Q', 'R', 'S', 'T']];
      var rows = rng.pick(prefixSets);
      var c0 = rng.int(11, 31);
      var cols = [c0, c0 + 1, c0 + 2, c0 + 3];
      var b1 = rows[2] + cols[2];
      var b2 = rows[4] + cols[3];
      var blanks = {};
      blanks[b1] = '㉠';
      blanks[b2] = '㉡';
      svg = PT.renderByImgId('IMG_236', { title: '공연장 좌석 안내도', rowPrefixes: rows, colNums: cols, blanks: blanks }, true);
      var correct = '㉠ ' + b1 + ', ㉡ ' + b2;
      var mc = U.buildMC(rng, correct, [
        '㉠ ' + rows[2] + cols[1] + ', ㉡ ' + b2,
        '㉠ ' + b1 + ', ㉡ ' + rows[4] + cols[2],
        '㉠ ' + rows[1] + cols[2] + ', ㉡ ' + rows[3] + cols[3],
        '㉠ ' + rows[3] + cols[2] + ', ㉡ ' + rows[4] + cols[1]
      ]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '좌석 안내도의 규칙을 보고 ㉠과 ㉡에 알맞은 좌석 번호를 바르게 짝지은 것을 고르세요.';
      sol = '행 문자는 ' + rows.join('→') + ' 순이고 열 번호는 1씩 커지므로 ㉠=' + b1 + ', ㉡=' + b2 + '입니다.';
    } else if (arch === 'img_dot_pattern_2n1') {
      var k = rng.int(6, 9);
      var cnt = 2 * k;
      svg = PT.renderByImgId('IMG_235', { steps: [1, 2, 3, 4], r: 11, c1: '#ffffff', c2: rng.pick(['#8cd3ff', '#86efac', '#fde047']) });
      var mc = U.buildMC(rng, cnt + '개', [(cnt - 2) + '개', (cnt - 1) + '개', (cnt + 1) + '개', (cnt + 2) + '개']);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '도형의 배열 규칙을 보고 ' + k + '째에 알맞은 도형의 동그라미는 모두 몇 개일까요?';
      sol = '첫째 2개, 둘째 4개, 셋째 6개, 넷째 8개로 2개씩 늘어나므로 ' + k + '째에는 2×' + k + ' = ' + cnt + '개입니다.';
    } else if (arch === 'img_square_stair_pattern') {
      var im = meta.imgs.length ? meta.imgs[0] : 'IMG_237';
      var k = rng.int(5, 8);
      var fill = rng.pick(['#e0f2fe', '#dcfce7', '#fef3c7', '#fce7f3']);
      svg = PT.renderByImgId(im, { steps: [1, 2, 3, 4], cell: 16, fill: fill });
      var val = (im === 'IMG_237' || im === 'IMG_243') ? (2 * k - 1) : (k * (k + 1) / 2);
      type = 'short';
      q = (im === 'IMG_243')
        ? ('쌓기나무의 배열 규칙에 따라 ' + k + '째에 놓일 쌓기나무는 모두 몇 개인가요? (숫자만 쓰기)')
        : ('도형의 배열 규칙에 따라 ' + k + '째에 놓일 작은 정사각형은 모두 몇 개인가요? (숫자만 쓰기)');
      ans = String(val);
      sol = (im === 'IMG_237' || im === 'IMG_243')
        ? ('첫째 1개, 둘째 3개, 셋째 5개, 넷째 7개로 2개씩 늘어나므로 ' + k + '째에는 2×' + k + ' - 1 = ' + val + '개입니다.')
        : ('1, 3, 6, 10, …으로 1부터 n까지의 합이므로 ' + k + '째에는 ' + val + '개입니다.');
    } else if (arch === 'img_cross_pattern') {
      var k = rng.int(5, 8);
      var val = 4 * (k - 1) + 1;
      svg = PT.renderByImgId('IMG_241', { arms: [0, 1, 2, 3], cell: 13, fill: rng.pick(['#dbeafe', '#fde68a', '#bbf7d0']) });
      type = 'short';
      q = '가운데 1개를 중심으로 네 방향으로 1개씩 늘어나는 규칙일 때, ' + k + '째 도형의 사각형은 모두 몇 개인가요? (숫자만 쓰기)';
      ans = String(val);
      sol = '1 + 4×(' + k + ' - 1) = ' + val + '개입니다.';
    } else if (arch === 'img_cube_pattern_unique') {
      // UNIQUE Strategy B: clean 3D isometric cubes
      var k = rng.int(5, 8);
      var val = k * (k + 1) / 2;
      var palettes = [
        { topColor: '#BAE6FD', leftColor: '#38BDF8', rightColor: '#0284C7' },
        { topColor: '#BBF7D0', leftColor: '#4ADE80', rightColor: '#16A34A' },
        { topColor: '#FDE68A', leftColor: '#F59E0B', rightColor: '#D97706' }
      ];
      var pal = rng.pick(palettes);
      svg = PT.renderByImgId('IMG_243', Object.assign({ steps: [1, 2, 3, 4], cubeSize: 13, mirror: rng.int(0, 1) === 1 }, pal), true);
      type = 'short';
      q = '쌓기나무의 배열 규칙에 따라 ' + k + '째 모양을 만드는 데 필요한 쌓기나무는 모두 몇 개인가요? (숫자만 쓰기)';
      ans = String(val);
      sol = '첫째 1개, 둘째 3개, 셋째 6개, 넷째 10개로 계단식으로 늘어나므로 ' + k + '째에는 1+2+…+' + k + ' = ' + val + '개입니다.';
    } else if (arch === 'img_poly_grow_pattern') {
      var k = rng.int(5, 8);
      var val = k * (k + 1) / 2;
      var fill = rng.pick(['#99CC00', '#60A5FA', '#F472B6']);
      svg = PT.renderMulti(['IMG_244', 'IMG_245', 'IMG_246', 'IMG_247'], [
        { n: 1, fill: fill, stroke: '#111827', flipX: false },
        { n: 2, fill: fill, stroke: '#111827', flipX: false },
        { n: 3, fill: fill, stroke: '#111827', flipX: false },
        { n: 4, fill: fill, stroke: '#111827', flipX: false }
      ]);
      type = 'short';
      q = '도형이 차례대로 1개, 3개, 6개, 10개의 조각으로 늘어날 때, ' + k + '째 도형은 몇 개의 조각으로 이루어지나요? (숫자만 쓰기)';
      ans = String(val);
      sol = '조각 수가 1, 1+2, 1+2+3, …으로 늘어나므로 ' + k + '째 도형은 ' + val + '개입니다.';
    } else if (arch === 'img_grid_mul_pattern') {
      var step = rng.pick([10, 20, 30]);
      var mult = rng.pick([111, 222, 101]);
      var k = rng.int(5, 8);
      var left = step * k;
      var res = left * mult;
      svg = '';
      var dists = U.numericDistractors(rng, res, [-mult, mult, -100, 100, 1000], 100).map(String);
      var mc = U.buildMC(rng, String(res), dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '규칙적인 곱셈식에서 빈칸에 알맞은 수를 고르세요.\n' + (step * 1) + ' × ' + mult + ' = ' + (step * 1 * mult) + '\n' + (step * 2) + ' × ' + mult + ' = ' + (step * 2 * mult) + '\n' + (step * 3) + ' × ' + mult + ' = ' + (step * 3 * mult) + '\n…\n' + left + ' × ' + mult + ' = □';
      sol = left + ' × ' + mult + ' = ' + res + '입니다.';
    } else if (arch === 'img_cal_cross_pattern' || arch === 'u6_calendar_rule') {
      var center = rng.int(9, 22);
      var nums = [center - 7, center - 1, center, center + 1, center + 7];
      var sum = center * 5;
      if (meta.imgs.includes('IMG_240')) {
        svg = PT.renderByImgId('IMG_240', null, rng.int(0, 1) === 1);
        var txtTags = '<text x="58" y="29" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">' + nums[0] + '</text>'
          + '<text x="26" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">' + nums[1] + '</text>'
          + '<text x="58" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">' + nums[2] + '</text>'
          + '<text x="90" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">' + nums[3] + '</text>'
          + '<text x="58" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">' + nums[4] + '</text>';
        svg = svg.replace(/<\/svg>\s*$/, txtTags + '</svg>');
      }
      var mc = U.buildMC(rng, String(center), [String(center - 7), String(center - 1), String(center + 1), String(center + 7)]);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '달력에서 십자 모양(+)으로 묶인 5개의 수(' + nums.join(', ') + ')의 합을 5로 나눈 몫과 같은 수는 얼마인가요?';
      sol = '5개 수의 합은 ' + sum + '이고, ' + sum + ' ÷ 5 = ' + center + '로 항상 가운데 수와 같습니다.';
    } else if (arch === 'u6_add_sub_pattern') {
      var base = rng.int(10, 40) * 10;
      var step = rng.pick([10, 20, 50, 100]);
      var k = rng.int(4, 6);
      var a = base + step * k;
      var b = base + step * (k + 1);
      var sum = a + b;
      var dists = U.numericDistractors(rng, sum, [-step, step, -step * 2, step * 2, 100], 10).map(String);
      var mc = U.buildMC(rng, String(sum), dists);
      type = 'mc'; choices = mc.choices; ans = mc.answer;
      q = '규칙에 따라 ' + (k + 1) + '째 덧셈식의 계산 결과를 고르세요.\n'
        + base + ' + ' + (base + step) + ' = ' + (base * 2 + step) + '\n'
        + (base + step) + ' + ' + (base + step * 2) + ' = ' + (base * 2 + step * 3) + '\n'
        + (base + step * 2) + ' + ' + (base + step * 3) + ' = ' + (base * 2 + step * 5);
      sol = (k + 1) + '째 식은 ' + a + ' + ' + b + ' = ' + sum + '입니다.';
    } else if (arch === 'u6_mul_div_pattern') {
      var mode = rng.int(0, 1);
      if (mode === 0) {
        // 9 × 9 = 81, 99 × 9 = 891, ... or 11×11=121
        var d = rng.int(2, 8);
        var k = rng.int(4, 5);
        var left = Number(String(d).repeat(k));
        var prod = left * 10;
        var a1 = d * 10, a2 = d * 11 * 10, a3 = d * 111 * 10;
        var ansVal = d * Number('1'.repeat(k)) * 10;
        var mc = U.buildMC(rng, String(ansVal), [
          String(ansVal * 10),
          String(Math.floor(ansVal / 10)),
          String(ansVal + 10),
          String(ansVal - 10)
        ]);
        type = 'mc'; choices = mc.choices; ans = mc.answer;
        q = '곱셈식의 규칙을 찾아 ' + k + '째 식의 계산 결과를 고르세요.\n'
          + d + ' × 10 = ' + a1 + '\n'
          + (d * 11) + ' × 10 = ' + a2 + '\n'
          + (d * 111) + ' × 10 = ' + a3;
        sol = k + '째 식은 ' + left + ' × 10 = ' + ansVal + '입니다.';
      } else {
        var divisor = rng.int(3, 9);
        var qBase = rng.pick([11, 21, 31, 41]);
        var k = rng.int(4, 6);
        var dividend = divisor * (qBase + (k - 1) * 10);
        var quot = qBase + (k - 1) * 10;
        type = 'short';
        q = '나눗셈식의 규칙을 찾아 □ 안에 알맞은 수를 써넣으세요.\n'
          + (divisor * qBase) + ' ÷ ' + divisor + ' = ' + qBase + '\n'
          + (divisor * (qBase + 10)) + ' ÷ ' + divisor + ' = ' + (qBase + 10) + '\n'
          + dividend + ' ÷ ' + divisor + ' = □';
        ans = String(quot);
        sol = dividend + ' ÷ ' + divisor + ' = ' + quot + '입니다.';
      }
    } else if (arch === 'u6_calc_rule') {
      var start = rng.int(2, 6);
      var k = rng.int(4, 6);
      var n = start + k;
      var val = n * 2;
      type = 'short';
      q = '규칙에 따라 다음 식의 □ 안에 알맞은 수를 써넣으세요.\n'
        + start + ' + ' + start + ' = ' + (start * 2) + '\n'
        + (start + 1) + ' + ' + (start + 1) + ' = ' + ((start + 1) * 2) + '\n'
        + n + ' + ' + n + ' = □';
      ans = String(val);
      sol = '같은 수를 두 번 더하는 규칙이므로 ' + n + ' + ' + n + ' = ' + val + '입니다.';
    } else {
      // u6_num_seq
      var isMul = rng.int(0, 2) === 0;
      if (isMul) {
        var r = rng.pick([2, 3]);
        var a0 = rng.int(2, 5);
        var seq = [a0, a0 * r, a0 * r * r, a0 * r * r * r];
        var nextV = seq[3] * r;
        type = 'short';
        q = '수의 배열에서 규칙을 찾아 □ 안에 알맞은 수를 써넣으세요.\n' + seq.join(', ') + ', □';
        ans = String(nextV);
        sol = '앞 수의 ' + r + '배씩 커지는 규칙이므로 ' + seq[3] + ' × ' + r + ' = ' + nextV + '입니다.';
      } else {
        var d = rng.pick([11, 15, 25, 30, 50, 101, 110]);
        var a0 = rng.int(100, 400);
        var seq = [a0, a0 + d, a0 + d * 2, a0 + d * 3];
        var nextV = a0 + d * 4;
        type = 'short';
        q = '수의 배열에서 규칙을 찾아 □ 안에 알맞은 수를 써넣으세요.\n' + seq.join(', ') + ', □';
        ans = String(nextV);
        sol = d + '씩 커지는 규칙이므로 ' + seq[3] + ' + ' + d + ' = ' + nextV + '입니다.';
      }
    }

    var out = {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      type: type,
      question: q,
      answer: ans,
      solution: sol
    };
    if (type === 'mc') out.choices = choices;
    if (svg) out.svg = svg;
    return out;
  }

  var generators = ITEMS_META.map(function (meta) {
    return {
      id: meta.id,
      unit: meta.unit,
      unitName: meta.unitName,
      difficulty: meta.difficulty,
      evalContent: meta.eval,
      hasSvg: meta.imgs.length > 0,
      generate: function (seed) { return generateItem(meta, seed); }
    };
  });

  var api = { unit: '6단원', unitName: '규칙 찾기', count: generators.length, items: generators };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.UNIT6_4_1 = api;
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));

  });

  var units = [
    __LOCAL_MODS['unit1_큰수.js'],
    __LOCAL_MODS['unit2_각도.js'],
    __LOCAL_MODS['unit3_곱셈과나눗셈.js'],
    __LOCAL_MODS['unit4_평면도형의이동.js'],
    __LOCAL_MODS['unit5_막대그래프.js'],
    __LOCAL_MODS['unit6_규칙찾기.js']
  ];

  var items = [];
  var byId = {};
  for (var i = 0; i < units.length; i++) {
    var list = units[i].items || [];
    for (var j = 0; j < list.length; j++) {
      items.push(list[j]);
      byId[list[j].id] = list[j];
    }
  }

  function _hasBatchimNum41(s) {
    return '013678'.indexOf(s[s.length - 1]) !== -1;
  }
  function _hasBatchimKo41(ch) {
    var c = ch.charCodeAt(0);
    if (c >= 0xac00 && c <= 0xd7a3) return (c - 0xac00) % 28 !== 0;
    return false;
  }
  function _fixJosa41(b, j) {
    if (j === '을' || j === '를' || j === '을(를)') return b ? '을' : '를';
    if (j === '이' || j === '가' || j === '이(가)') return b ? '이' : '가';
    if (j === '은' || j === '는' || j === '은(는)') return b ? '은' : '는';
    if (j === '과' || j === '와' || j === '과(와)') return b ? '과' : '와';
    if (j === '으로' || j === '로' || j === '으로(로)') return b ? '으로' : '로';
    return j;
  }
  function fixKoreanJosa41(str) {
    if (typeof str !== 'string') return str;
    var out = str.replace(/([0-9]+)(이\(가\)|을\(를\)|은\(는\)|과\(와\)|으로\(로\))/g, function (_, num, j) {
      return num + _fixJosa41(_hasBatchimNum41(num), j);
    });
    out = out.replace(/([가-힣])(이\(가\)|을\(를\)|은\(는\)|과\(와\)|으로\(로\))/g, function (_, ch, j) {
      return ch + _fixJosa41(_hasBatchimKo41(ch), j);
    });
    out = out.replace(/(\d+\/\d+)|(\d+(?:\.\d+)?)(을|를|이|가|은|는|과|와|으로|로)(?=[\s.,?!)'"~]|$)/g, function (m, frac, num, j) {
      if (frac) return frac;
      return num + _fixJosa41(_hasBatchimNum41(num), j);
    });
    out = out.replace(/(소율|지우|서준|하은|도윤|수아|시우|지민|예준|서연|유진|현우|다은|주원|채원|명|일|원|개|권|장|병)(을|를|이|가|은|는|과|와|으로|로)(?=[\s.,?!)'"~]|$)/g, function (_, w, j) {
      return w + _fixJosa41(_hasBatchimKo41(w[w.length - 1]), j);
    });
    return out;
  }
  function fixItem41(item) {
    if (!item || typeof item !== 'object') return item;
    if (item.question) item.question = fixKoreanJosa41(item.question);
    if (item.solution) item.solution = fixKoreanJosa41(item.solution);
    if (Array.isArray(item.choices)) item.choices = item.choices.map(fixKoreanJosa41);
    return item;
  }
  function generate(itemId, seed) {
    var entry = byId[itemId];
    if (!entry) throw new Error('Unknown item id: ' + itemId);
    return fixItem41(entry.generate(seed === undefined ? 1 : seed));
  }

  function generateAll(seed) {
    var s = seed === undefined ? 1 : seed;
    return items.map(function (it) { return fixItem41(it.generate(s)); });
  }

  var api = {
    version: '1.0.0',
    semester: '4-1',
    totalCount: items.length,
    units: units.map(function (u) { return { unit: u.unit, unitName: u.unitName, count: u.count }; }),
    items: items,
    byId: byId,
    generate: generate,
    generateAll: generateAll,
    PT: __LOCAL_MODS['pt_runtime_4_1.js'],
    utils: __LOCAL_MODS['gen_utils.js']
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.G4_1_GENERATOR = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof window !== 'undefined' ? window : this));


;(function(){
  var api = globalThis["G4_1_GENERATOR"], map = null;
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
MORE_REGISTER(gen,{"i4101001":"1sem_4-1_1단원_기본1_Q01","i4101002":"1sem_4-1_1단원_기본1_Q02","i4101003":"1sem_4-1_1단원_기본1_Q03","i4101004":"1sem_4-1_1단원_기본1_Q04","i4101005":"1sem_4-1_1단원_기본1_Q05","i4101006":"1sem_4-1_1단원_기본1_Q06","i4101007":"1sem_4-1_1단원_기본1_Q07","i4101008":"1sem_4-1_1단원_기본1_Q08","i4101009":"1sem_4-1_1단원_기본1_Q09","i4101010":"1sem_4-1_1단원_기본1_Q10","i4101011":"1sem_4-1_1단원_기본1_Q11","i4101012":"1sem_4-1_1단원_기본1_Q12","i4101013":"1sem_4-1_1단원_기본1_Q14","i4101014":"1sem_4-1_1단원_기본1_Q15","i4101015":"1sem_4-1_1단원_기본1_Q17","i4101016":"1sem_4-1_1단원_기본1_Q18","i4101017":"1sem_4-1_1단원_기본1_Q19","i4101018":"1sem_4-1_1단원_기본1_Q20","i4101019":"1sem_4-1_1단원_기본2_Q01","i4101020":"1sem_4-1_1단원_기본2_Q03","i4101021":"1sem_4-1_1단원_기본2_Q04","i4101022":"1sem_4-1_1단원_기본2_Q05","i4101023":"1sem_4-1_1단원_기본2_Q06","i4101024":"1sem_4-1_1단원_기본2_Q07","i4101025":"1sem_4-1_1단원_기본2_Q08","i4101026":"1sem_4-1_1단원_기본2_Q10","i4101027":"1sem_4-1_1단원_기본2_Q11","i4101028":"1sem_4-1_1단원_기본2_Q12","i4101029":"1sem_4-1_1단원_기본2_Q13","i4101030":"1sem_4-1_1단원_기본2_Q14","i4101031":"1sem_4-1_1단원_기본2_Q17","i4101032":"1sem_4-1_1단원_기본2_Q18","i4101033":"1sem_4-1_1단원_기본2_Q19","i4101034":"1sem_4-1_1단원_기본2_Q20","i4101035":"1sem_4-1_1단원_기본3_Q01","i4101036":"1sem_4-1_1단원_기본3_Q02","i4101037":"1sem_4-1_1단원_기본3_Q03","i4101038":"1sem_4-1_1단원_기본3_Q04","i4101039":"1sem_4-1_1단원_기본3_Q05","i4101040":"1sem_4-1_1단원_기본3_Q06","i4101041":"1sem_4-1_1단원_기본3_Q07","i4101042":"1sem_4-1_1단원_기본3_Q08","i4101043":"1sem_4-1_1단원_기본3_Q09","i4101044":"1sem_4-1_1단원_기본3_Q10","i4101045":"1sem_4-1_1단원_기본3_Q11","i4101046":"1sem_4-1_1단원_기본3_Q12","i4101047":"1sem_4-1_1단원_기본3_Q13","i4101048":"1sem_4-1_1단원_기본3_Q14","i4101049":"1sem_4-1_1단원_기본3_Q16","i4101050":"1sem_4-1_1단원_기본3_Q17","i4101051":"1sem_4-1_1단원_기본3_Q18","i4101052":"1sem_4-1_1단원_기본3_Q19","i4101053":"1sem_4-1_1단원_기본3_Q20","i4101054":"1sem_4-1_1단원_기본4_Q01","i4101055":"1sem_4-1_1단원_기본4_Q02","i4101056":"1sem_4-1_1단원_기본4_Q03","i4101057":"1sem_4-1_1단원_기본4_Q04","i4101058":"1sem_4-1_1단원_기본4_Q05","i4101059":"1sem_4-1_1단원_기본4_Q06","i4101060":"1sem_4-1_1단원_기본4_Q07","i4101061":"1sem_4-1_1단원_기본4_Q08","i4101062":"1sem_4-1_1단원_기본4_Q09","i4101063":"1sem_4-1_1단원_기본5_Q01","i4101064":"1sem_4-1_1단원_기본5_Q02","i4101065":"1sem_4-1_1단원_기본5_Q03","i4101066":"1sem_4-1_1단원_기본5_Q05","i4101067":"1sem_4-1_1단원_기본5_Q06","i4101068":"1sem_4-1_1단원_기본5_Q07","i4101069":"1sem_4-1_1단원_기본5_Q09","i4101070":"1sem_4-1_1단원_기본6_Q01","i4101071":"1sem_4-1_1단원_기본6_Q02","i4101072":"1sem_4-1_1단원_기본6_Q03","i4101073":"1sem_4-1_1단원_기본6_Q05","i4101074":"1sem_4-1_1단원_기본6_Q07","i4101075":"1sem_4-1_1단원_기본6_Q08","i4101076":"1sem_4-1_1단원_기본6_Q09","i4101077":"1sem_4-1_1단원_기본7_Q01","i4101079":"1sem_4-1_1단원_기본7_Q03","i4101080":"1sem_4-1_1단원_기본7_Q04","i4101081":"1sem_4-1_1단원_기본7_Q05","i4101082":"1sem_4-1_1단원_기본7_Q06","i4101083":"1sem_4-1_1단원_기본7_Q08","i4101084":"1sem_4-1_1단원_기본7_Q09","i4101085":"1sem_4-1_1단원_기본7_Q10","i4101086":"1sem_4-1_1단원_기본7_Q11","i4101087":"1sem_4-1_1단원_기본7_Q12","i4101088":"1sem_4-1_1단원_기본7_Q14","i4101089":"1sem_4-1_1단원_기본7_Q15","i4101090":"1sem_4-1_1단원_기본7_Q16","i4101091":"1sem_4-1_1단원_기본7_Q17","i4101092":"1sem_4-1_1단원_기본7_Q18","i4101093":"1sem_4-1_1단원_기본7_Q19","i4101095":"1sem_4-1_1단원_기본8_Q02","i4101096":"1sem_4-1_1단원_기본8_Q03","i4101097":"1sem_4-1_1단원_기본8_Q04","i4101098":"1sem_4-1_1단원_기본8_Q05","i4101099":"1sem_4-1_1단원_기본8_Q06","i4101100":"1sem_4-1_1단원_기본8_Q07","i4101101":"1sem_4-1_1단원_기본8_Q08","i4101102":"1sem_4-1_1단원_기본8_Q09","i4102001":"1sem_4-1_2단원_기본1_Q01","i4102002":"1sem_4-1_2단원_기본1_Q02","i4102003":"1sem_4-1_2단원_기본1_Q03","i4102004":"1sem_4-1_2단원_기본1_Q04","i4102005":"1sem_4-1_2단원_기본1_Q05","i4102006":"1sem_4-1_2단원_기본1_Q08","i4102007":"1sem_4-1_2단원_기본1_Q09","i4102008":"1sem_4-1_2단원_기본1_Q11","i4102009":"1sem_4-1_2단원_기본1_Q12","i4102010":"1sem_4-1_2단원_기본1_Q13","i4102011":"1sem_4-1_2단원_기본1_Q14","i4102012":"1sem_4-1_2단원_기본1_Q15","i4102013":"1sem_4-1_2단원_기본1_Q16","i4102014":"1sem_4-1_2단원_기본1_Q17","i4102015":"1sem_4-1_2단원_기본1_Q18","i4102016":"1sem_4-1_2단원_기본1_Q19","i4102017":"1sem_4-1_2단원_기본1_Q20","i4102018":"1sem_4-1_2단원_기본2_Q01","i4102019":"1sem_4-1_2단원_기본2_Q02","i4102020":"1sem_4-1_2단원_기본2_Q03","i4102021":"1sem_4-1_2단원_기본2_Q04","i4102022":"1sem_4-1_2단원_기본2_Q05","i4102023":"1sem_4-1_2단원_기본2_Q06","i4102024":"1sem_4-1_2단원_기본2_Q08","i4102025":"1sem_4-1_2단원_기본2_Q09","i4102026":"1sem_4-1_2단원_기본2_Q11","i4102027":"1sem_4-1_2단원_기본2_Q12","i4102028":"1sem_4-1_2단원_기본2_Q13","i4102029":"1sem_4-1_2단원_기본2_Q14","i4102030":"1sem_4-1_2단원_기본2_Q15","i4102031":"1sem_4-1_2단원_기본2_Q16","i4102032":"1sem_4-1_2단원_기본2_Q17","i4102033":"1sem_4-1_2단원_기본2_Q18","i4102034":"1sem_4-1_2단원_기본2_Q20","i4102035":"1sem_4-1_2단원_기본3_Q01","i4102036":"1sem_4-1_2단원_기본3_Q02","i4102038":"1sem_4-1_2단원_기본3_Q05","i4102039":"1sem_4-1_2단원_기본3_Q08","i4102040":"1sem_4-1_2단원_기본3_Q09","i4102041":"1sem_4-1_2단원_기본3_Q10","i4102042":"1sem_4-1_2단원_기본3_Q11","i4102043":"1sem_4-1_2단원_기본3_Q12","i4102044":"1sem_4-1_2단원_기본3_Q13","i4102045":"1sem_4-1_2단원_기본3_Q14","i4102046":"1sem_4-1_2단원_기본3_Q15","i4102047":"1sem_4-1_2단원_기본3_Q16","i4102048":"1sem_4-1_2단원_기본3_Q17","i4102049":"1sem_4-1_2단원_기본3_Q18","i4102050":"1sem_4-1_2단원_기본3_Q19","i4102051":"1sem_4-1_2단원_기본4_Q01","i4102052":"1sem_4-1_2단원_기본4_Q02","i4102053":"1sem_4-1_2단원_기본4_Q05","i4102054":"1sem_4-1_2단원_기본4_Q06","i4102055":"1sem_4-1_2단원_기본4_Q07","i4102056":"1sem_4-1_2단원_기본4_Q08","i4102057":"1sem_4-1_2단원_기본4_Q09","i4102058":"1sem_4-1_2단원_기본4_Q10","i4103001":"1sem_4-1_3단원_기본1_Q01","i4103002":"1sem_4-1_3단원_기본1_Q02","i4103003":"1sem_4-1_3단원_기본1_Q03","i4103004":"1sem_4-1_3단원_기본1_Q04","i4103005":"1sem_4-1_3단원_기본1_Q06","i4103006":"1sem_4-1_3단원_기본1_Q07","i4103007":"1sem_4-1_3단원_기본1_Q08","i4103008":"1sem_4-1_3단원_기본1_Q09","i4103009":"1sem_4-1_3단원_기본1_Q10","i4103010":"1sem_4-1_3단원_기본1_Q11","i4103011":"1sem_4-1_3단원_기본1_Q12","i4103012":"1sem_4-1_3단원_기본1_Q15","i4103013":"1sem_4-1_3단원_기본1_Q16","i4103014":"1sem_4-1_3단원_기본1_Q17","i4103015":"1sem_4-1_3단원_기본1_Q18","i4103016":"1sem_4-1_3단원_기본1_Q19","i4103017":"1sem_4-1_3단원_기본1_Q20","i4103018":"1sem_4-1_3단원_기본2_Q01","i4103019":"1sem_4-1_3단원_기본2_Q02","i4103020":"1sem_4-1_3단원_기본2_Q04","i4103021":"1sem_4-1_3단원_기본2_Q05","i4103022":"1sem_4-1_3단원_기본2_Q06","i4103023":"1sem_4-1_3단원_기본2_Q07","i4103024":"1sem_4-1_3단원_기본2_Q08","i4103025":"1sem_4-1_3단원_기본2_Q09","i4103026":"1sem_4-1_3단원_기본2_Q10","i4103027":"1sem_4-1_3단원_기본2_Q11","i4103028":"1sem_4-1_3단원_기본2_Q12","i4103029":"1sem_4-1_3단원_기본2_Q14","i4103030":"1sem_4-1_3단원_기본2_Q16","i4103031":"1sem_4-1_3단원_기본2_Q17","i4103032":"1sem_4-1_3단원_기본2_Q19","i4103033":"1sem_4-1_3단원_기본2_Q20","i4103034":"1sem_4-1_3단원_기본3_Q01","i4103035":"1sem_4-1_3단원_기본3_Q02","i4103036":"1sem_4-1_3단원_기본3_Q03","i4103037":"1sem_4-1_3단원_기본3_Q04","i4103038":"1sem_4-1_3단원_기본3_Q05","i4103039":"1sem_4-1_3단원_기본3_Q06","i4103040":"1sem_4-1_3단원_기본3_Q07","i4103041":"1sem_4-1_3단원_기본3_Q09","i4103042":"1sem_4-1_3단원_기본3_Q10","i4103043":"1sem_4-1_3단원_기본3_Q11","i4103044":"1sem_4-1_3단원_기본3_Q12","i4103045":"1sem_4-1_3단원_기본3_Q14","i4103046":"1sem_4-1_3단원_기본3_Q15","i4103047":"1sem_4-1_3단원_기본3_Q16","i4103048":"1sem_4-1_3단원_기본3_Q17","i4103049":"1sem_4-1_3단원_기본3_Q18","i4103050":"1sem_4-1_3단원_기본3_Q19","i4103051":"1sem_4-1_3단원_기본3_Q20","i4103052":"1sem_4-1_3단원_기본4_Q01","i4103053":"1sem_4-1_3단원_기본4_Q02","i4103054":"1sem_4-1_3단원_기본4_Q04","i4103055":"1sem_4-1_3단원_기본4_Q05","i4103056":"1sem_4-1_3단원_기본4_Q06","i4103057":"1sem_4-1_3단원_기본4_Q07","i4103058":"1sem_4-1_3단원_기본4_Q08","i4103059":"1sem_4-1_3단원_기본4_Q09","i4103060":"1sem_4-1_3단원_기본4_Q10","i4105001":"1sem_4-1_5단원_기본1_Q01","i4105002":"1sem_4-1_5단원_기본1_Q02","i4105003":"1sem_4-1_5단원_기본1_Q03","i4105004":"1sem_4-1_5단원_기본1_Q04","i4105005":"1sem_4-1_5단원_기본1_Q06","i4105006":"1sem_4-1_5단원_기본1_Q07","i4105007":"1sem_4-1_5단원_기본1_Q09","i4105008":"1sem_4-1_5단원_기본1_Q10","i4105009":"1sem_4-1_5단원_기본1_Q11","i4105010":"1sem_4-1_5단원_기본1_Q14","i4105011":"1sem_4-1_5단원_기본1_Q15","i4105012":"1sem_4-1_5단원_기본1_Q16","i4105013":"1sem_4-1_5단원_기본1_Q18","i4105014":"1sem_4-1_5단원_기본1_Q19","i4105015":"1sem_4-1_5단원_기본1_Q20","i4105016":"1sem_4-1_5단원_기본2_Q01","i4105017":"1sem_4-1_5단원_기본2_Q02","i4105018":"1sem_4-1_5단원_기본2_Q03","i4105019":"1sem_4-1_5단원_기본2_Q04","i4105020":"1sem_4-1_5단원_기본2_Q05","i4105021":"1sem_4-1_5단원_기본2_Q06","i4105022":"1sem_4-1_5단원_기본2_Q07","i4105023":"1sem_4-1_5단원_기본2_Q08","i4105024":"1sem_4-1_5단원_기본2_Q09","i4105025":"1sem_4-1_5단원_기본2_Q11","i4105026":"1sem_4-1_5단원_기본2_Q12","i4105027":"1sem_4-1_5단원_기본2_Q14","i4105028":"1sem_4-1_5단원_기본2_Q15","i4105029":"1sem_4-1_5단원_기본2_Q17","i4105030":"1sem_4-1_5단원_기본2_Q18","i4105031":"1sem_4-1_5단원_기본2_Q19","i4105032":"1sem_4-1_5단원_기본3_Q01","i4105033":"1sem_4-1_5단원_기본3_Q02","i4105034":"1sem_4-1_5단원_기본3_Q03","i4105035":"1sem_4-1_5단원_기본3_Q04","i4105036":"1sem_4-1_5단원_기본3_Q06","i4105037":"1sem_4-1_5단원_기본3_Q07","i4105038":"1sem_4-1_5단원_기본3_Q08","i4105039":"1sem_4-1_5단원_기본3_Q09","i4105040":"1sem_4-1_5단원_기본3_Q10","i4105041":"1sem_4-1_5단원_기본3_Q11","i4105042":"1sem_4-1_5단원_기본3_Q13","i4105043":"1sem_4-1_5단원_기본3_Q14","i4105044":"1sem_4-1_5단원_기본3_Q15","i4105045":"1sem_4-1_5단원_기본3_Q17","i4105046":"1sem_4-1_5단원_기본3_Q18","i4105047":"1sem_4-1_5단원_기본3_Q19","i4105048":"1sem_4-1_5단원_기본4_Q01","i4105049":"1sem_4-1_5단원_기본4_Q02","i4105050":"1sem_4-1_5단원_기본4_Q03","i4105051":"1sem_4-1_5단원_기본4_Q04","i4105052":"1sem_4-1_5단원_기본4_Q07","i4105053":"1sem_4-1_5단원_기본4_Q08","i4105054":"1sem_4-1_5단원_기본4_Q10","i4105055":"1sem_4-1_5단원_기본4_Q12","i4105056":"1sem_4-1_5단원_기본4_Q13","i4105057":"1sem_4-1_5단원_기본4_Q14","i4105058":"1sem_4-1_5단원_기본4_Q15","i4105059":"1sem_4-1_5단원_기본4_Q16","i4105060":"1sem_4-1_5단원_기본4_Q18","i4105061":"1sem_4-1_5단원_기본4_Q19","i4105062":"1sem_4-1_5단원_기본5_Q01","i4105063":"1sem_4-1_5단원_기본5_Q02","i4105064":"1sem_4-1_5단원_기본5_Q03","i4105065":"1sem_4-1_5단원_기본5_Q04","i4105066":"1sem_4-1_5단원_기본5_Q05","i4105067":"1sem_4-1_5단원_기본5_Q06","i4105068":"1sem_4-1_5단원_기본5_Q07","i4105069":"1sem_4-1_5단원_기본5_Q09","i4106001":"1sem_4-1_6단원_기본1_Q03","i4106002":"1sem_4-1_6단원_기본1_Q04","i4106003":"1sem_4-1_6단원_기본1_Q05","i4106004":"1sem_4-1_6단원_기본1_Q07","i4106005":"1sem_4-1_6단원_기본1_Q09","i4106006":"1sem_4-1_6단원_기본1_Q12","i4106007":"1sem_4-1_6단원_기본1_Q13","i4106008":"1sem_4-1_6단원_기본1_Q14","i4106009":"1sem_4-1_6단원_기본1_Q16","i4106010":"1sem_4-1_6단원_기본1_Q17","i4106011":"1sem_4-1_6단원_기본1_Q18","i4106012":"1sem_4-1_6단원_기본1_Q19","i4106013":"1sem_4-1_6단원_기본1_Q20","i4106014":"1sem_4-1_6단원_기본2_Q02","i4106015":"1sem_4-1_6단원_기본2_Q03","i4106016":"1sem_4-1_6단원_기본2_Q04","i4106017":"1sem_4-1_6단원_기본2_Q05","i4106018":"1sem_4-1_6단원_기본2_Q07","i4106019":"1sem_4-1_6단원_기본2_Q14","i4106020":"1sem_4-1_6단원_기본2_Q15","i4106021":"1sem_4-1_6단원_기본2_Q16","i4106022":"1sem_4-1_6단원_기본2_Q18","i4106023":"1sem_4-1_6단원_기본2_Q19","i4106024":"1sem_4-1_6단원_기본3_Q02","i4106025":"1sem_4-1_6단원_기본3_Q03","i4106026":"1sem_4-1_6단원_기본3_Q04","i4106027":"1sem_4-1_6단원_기본3_Q06","i4106028":"1sem_4-1_6단원_기본3_Q07","i4106029":"1sem_4-1_6단원_기본3_Q12","i4106030":"1sem_4-1_6단원_기본3_Q13","i4106031":"1sem_4-1_6단원_기본3_Q15","i4106032":"1sem_4-1_6단원_기본3_Q16","i4106033":"1sem_4-1_6단원_기본3_Q18","i4106034":"1sem_4-1_6단원_기본3_Q20","i4106035":"1sem_4-1_6단원_기본4_Q01","i4106036":"1sem_4-1_6단원_기본4_Q02","i4106038":"1sem_4-1_6단원_기본4_Q04","i4106039":"1sem_4-1_6단원_기본4_Q05","i4106040":"1sem_4-1_6단원_기본4_Q06","i4106041":"1sem_4-1_6단원_기본4_Q07","i4106042":"1sem_4-1_6단원_기본4_Q09","i4106043":"1sem_4-1_6단원_기본4_Q12","i4106044":"1sem_4-1_6단원_기본4_Q13","i4106046":"1sem_4-1_6단원_기본4_Q15","i4106047":"1sem_4-1_6단원_기본4_Q16","i4106048":"1sem_4-1_6단원_기본4_Q18","i4106050":"1sem_4-1_6단원_기본5_Q01","i4106051":"1sem_4-1_6단원_기본5_Q03","i4106052":"1sem_4-1_6단원_기본5_Q04","i4106053":"1sem_4-1_6단원_기본5_Q06","i4106054":"1sem_4-1_6단원_기본5_Q07","i4106055":"1sem_4-1_6단원_기본5_Q08","i4106056":"1sem_4-1_6단원_기본5_Q10","i4107001":"1sem_4-1_4단원_기본1_Q01","i4107002":"1sem_4-1_4단원_기본1_Q05","i4107003":"1sem_4-1_4단원_기본1_Q06","i4107004":"1sem_4-1_4단원_기본1_Q08","i4107005":"1sem_4-1_4단원_기본1_Q09","i4107006":"1sem_4-1_4단원_기본1_Q10","i4107007":"1sem_4-1_4단원_기본1_Q12","i4107008":"1sem_4-1_4단원_기본1_Q13","i4107009":"1sem_4-1_4단원_기본1_Q15","i4107010":"1sem_4-1_4단원_기본1_Q16","i4107011":"1sem_4-1_4단원_기본1_Q17","i4107012":"1sem_4-1_4단원_기본2_Q04","i4107013":"1sem_4-1_4단원_기본2_Q05","i4107014":"1sem_4-1_4단원_기본2_Q07","i4107015":"1sem_4-1_4단원_기본2_Q08","i4107016":"1sem_4-1_4단원_기본2_Q09","i4107017":"1sem_4-1_4단원_기본2_Q10","i4107018":"1sem_4-1_4단원_기본2_Q11","i4107019":"1sem_4-1_4단원_기본2_Q12","i4107020":"1sem_4-1_4단원_기본2_Q14","i4107021":"1sem_4-1_4단원_기본2_Q15","i4107022":"1sem_4-1_4단원_기본2_Q17","i4107023":"1sem_4-1_4단원_기본3_Q01","i4107024":"1sem_4-1_4단원_기본3_Q05","i4107025":"1sem_4-1_4단원_기본3_Q06","i4107026":"1sem_4-1_4단원_기본3_Q09","i4107027":"1sem_4-1_4단원_기본3_Q10","i4107028":"1sem_4-1_4단원_기본3_Q11","i4107029":"1sem_4-1_4단원_기본3_Q13","i4107030":"1sem_4-1_4단원_기본3_Q14","i4107031":"1sem_4-1_4단원_기본3_Q15","i4107032":"1sem_4-1_4단원_기본3_Q16","i4107033":"1sem_4-1_4단원_기본3_Q17","i4107034":"1sem_4-1_4단원_기본4_Q01","i4107035":"1sem_4-1_4단원_기본4_Q03","i4107036":"1sem_4-1_4단원_기본4_Q06","i4107037":"1sem_4-1_4단원_기본4_Q08","i4107038":"1sem_4-1_4단원_기본4_Q10","i4107039":"1sem_4-1_4단원_기본4_Q11","i4107040":"1sem_4-1_4단원_기본4_Q12","i4107041":"1sem_4-1_4단원_기본4_Q16","i4107042":"1sem_4-1_4단원_기본4_Q18","i4107043":"1sem_4-1_4단원_기본4_Q19","i4107044":"1sem_4-1_4단원_기본5_Q01","i4107045":"1sem_4-1_4단원_기본5_Q03","i4107046":"1sem_4-1_4단원_기본5_Q04","i4107047":"1sem_4-1_4단원_기본5_Q05","i4107048":"1sem_4-1_4단원_기본5_Q10"});}
